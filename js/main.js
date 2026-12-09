/**
 * main.js —— 主控层（胶水）
 *
 * 微信约束：不依赖 document/window；画布 wx.createCanvas()；环境 wx.getWindowInfo()；
 * 触摸 wx.onTouchStart/Move/End；胶囊避让 wx.getMenuButtonBoundingClientRect()。
 *
 * 玩法逻辑全部在 logic.js（原样保留，未改一行）。
 *
 * 触摸优先级 A-E 仍然生效，命中检测改为“视觉顶层→底层逆序”：
 *   覆盖层 > HUD(顶部/任务/标签/出售区) > 场景物体 > 棋盘格
 * 但拖拽一旦锁定（标签/棋盘），全程保持锁定，出售判定只在 touchend 按矩形做。
 */
var CFG = require('./config');
var LOGIC = require('./logic');
var STORAGE = require('./storage');
var ENV = require('./render/env');
var RENDERER = require('./render/index');

var canvas, ctx, state, ui, L, renderer, dpr = 1;
var gesture = null; // {lock:'title'|'tab'|'ui'|'board'|'none', ...}

// ---------- 布局（含胶囊/安全区避让） ----------
function computeLayout(W, H, info) {
  var pad = 20; // 整体左右留白，避免体力条/按钮贴边
  var cap = ENV.getCapsuleRect();
  var safeTop = 0, safeBottom = 0;
  if (info.safeArea) {
    safeTop = Math.max(0, info.safeArea.top || 0);
    safeBottom = Math.max(0, H - (info.safeArea.bottom || H));
  }
  // 顶部信息起点避开状态栏；若胶囊很高，整体下移一点
  var top = Math.max(20, safeTop + 8);
  if (cap && cap.bottom && cap.bottom + 8 > top) top = cap.bottom + 8;
  var infoTop = top;

  // 首屏元素统一基于 titleTop 排布，避免文字与按钮错位
  var titleTop = top + 120;
  var title = {
    male: { x: W / 2 - 130, y: titleTop, w: 120, h: 46 },
    female: { x: W / 2 + 10, y: titleTop, w: 120, h: 46 },
    // 取名框：一个大的输入感矩形，浅灰占位文字画在框内
    rename: { x: W / 2 - 120, y: titleTop + 74, w: 240, h: 46 },
    start: { x: W / 2 - 80, y: titleTop + 178, w: 160, h: 48 },
  };

  var upgradeBtn = { x: W - pad - 62, y: top, w: 62, h: 24 };
  var affinity = { x: pad, y: top, w: W - pad * 2 - 62 - 6, h: 24 };
  var stamina = { x: pad, y: top + 30, w: (W - pad * 2) * 0.62, h: 24 };
  var claimBtn = { x: W - pad - 92, y: stamina.y, w: 92, h: 24 };
  var ingot = { x: pad, y: top + 60, w: W - pad * 2, h: 20 };
  var info = { affinity: affinity, upgradeBtn: upgradeBtn, stamina: stamina, claimBtn: claimBtn, ingot: ingot };
  var infoBottom = top + 84;

  // 任务栏只在「采集」页绘制；「家」页独立，不显示任何采集内容
  var taskTitleY = infoBottom + 10;
  var taskY = taskTitleY + 12;
  var cardW = (W - pad * 2 - 16) / 3;
  var tasks = [0, 1, 2].map(function (i) {
    return { x: pad + i * (cardW + 8), y: taskY, w: cardW, h: 86 };
  });
  var fieldContentTop = taskY + 86 + 10; // 采集页棋盘起点
  var homeContentTop = infoBottom + 10;  // 家页场景直接从信息栏下方开始

  // 底部标签栏（避开安全区底部）
  var tabH = 52, tabY = H - tabH - safeBottom;
  var tabW = (W - pad * 2 - 12) / 2;
  var tabs = [
    { key: 'home', label: '家', x: pad, y: tabY + 6, w: tabW, h: tabH - 12 },
    { key: 'field', label: '采集', x: pad + tabW + 12, y: tabY + 6, w: tabW, h: tabH - 12 },
  ];
  var tabBar = { x: pad, y: tabY, w: W - pad * 2, h: tabH, tabs: tabs };

  // 采集页：棋盘 → 出售区(40px) → 标签栏
  var sellH = CFG.SELL_ZONE_H;
  var hintY = fieldContentTop + 4;
  var boardY = hintY + 16;
  var availH = tabY - boardY - sellH - 10;
  var boardSize = Math.max(160, Math.min(W - pad * 2, availH));
  var board = { x: (W - boardSize) / 2, y: boardY, size: boardSize, cell: boardSize / CFG.BOARD_SIZE };
  var sellZone = { x: pad, y: board.y + board.size + 8, w: W - pad * 2, h: sellH };

  var homeRect = { x: pad, y: homeContentTop, w: W - pad * 2, h: Math.max(120, tabY - homeContentTop - 10) };
  var villageBtn = { x: pad + homeRect.w - 132, y: homeRect.y + 8, w: 128, h: 28 };
  var storyBtn = { x: W / 2 - 50, y: homeRect.y + homeRect.h - 48, w: 100, h: 36 };

  return {
    W: W, H: H, pad: pad, capsule: cap, infoTop: infoTop,
    title: title, info: info, taskTitleY: taskTitleY, tasks: tasks, tabBar: tabBar,
    field: { board: board, sellZone: sellZone, hintY: hintY },
    home: { scene: homeRect, villageBtn: villageBtn, storyBtn: storyBtn },
  };
}

// ---------- 启动 ----------
function start() {
  var required = ['migrateSave', 'setScene', 'merge', 'sellItem', 'deliverTask',
    'regenStamina', 'claimStamina', 'canUpgrade', 'upgrade', 'recipeOf',
    'createInitialState', 'createTitleState', 'ensurePlayableCount'];
  for (var i = 0; i < required.length; i++) {
    if (typeof LOGIC[required[i]] !== 'function') throw new Error('logic.js 缺少函数：' + required[i]);
  }

  canvas = wx.createCanvas();
  ctx = canvas.getContext('2d');
  var info = ENV.getWindowInfo();
  dpr = Math.min(2, info.pixelRatio || 1); // 限制 dpr，控制移动端开销
  canvas.width = Math.round(info.windowWidth * dpr);
  canvas.height = Math.round(info.windowHeight * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  L = computeLayout(info.windowWidth, info.windowHeight, info);

  renderer = RENDERER.createRenderer(canvas, ENV, dpr);

  var saved = STORAGE.load();
  if (saved && saved.version === 4) {
    state = LOGIC.migrateSave(saved);
    if (state.phase === 'game') {
      state = LOGIC.regenStamina(state, Date.now());
      state = LOGIC.ensurePlayableCount(state, 10);
    }
  } else {
    state = LOGIC.createTitleState(Date.now());
  }

  ui = {
    gender: null, name: '', modal: null, toast: null, dragging: null,
    stickyTip: null, bubble: null, path: null, usedNames: STORAGE.loadUsedNames(),
  };
  gesture = null;
  ENV.bindTouch(handleDown, handleMove, handleUp);
  requestAnimationFrame(loop); // rAF 驱动轻量微动效与倒计时
}

// ---------- 命中辅助（逆序，由 renderer 提供） ----------
function hit(x, y) { return renderer.hitTest(x, y); }
function hitId(x, y) { var h = hit(x, y); return h ? h.id : ''; }

function boardIndexAt(x, y) {
  var b = L.field.board;
  if (x < b.x || x > b.x + b.size || y < b.y || y > b.y + b.size) return -1;
  var col = Math.floor((x - b.x) / b.cell), row = Math.floor((y - b.y) / b.cell);
  if (row < 0 || row >= CFG.BOARD_SIZE || col < 0 || col >= CFG.BOARD_SIZE) return -1;
  return row * CFG.BOARD_SIZE + col;
}

// ---------- 触摸 ----------
function handleDown(x, y) {
  // 覆盖层：逆序命中里它们是第一优先级
  var topId = hitId(x, y);
  if (ui.stickyTip || ui.path || ui.modal) {
    if (topId === 'stickyTip' || topId === 'path' || topId === 'modalClose' ||
        topId === 'modal' || topId === 'toast') {
      ui.stickyTip = null; ui.path = null; ui.modal = null; ui.toast = null;
    }
    gesture = null;
    return;
  }

  if (state.phase === 'title') { gesture = { lock: 'title', startX: x, startY: y, time: Date.now() }; return; }

  var id = topId;

  // A. 标签栏：锁定标签点击，全程不处理棋盘
  if (id.indexOf('tab:') === 0) {
    gesture = { lock: 'tab', scene: hit(x, y).data.scene, startX: x, startY: y, moved: false };
    return;
  }

  // E. UI（顶部信息/任务卡/家页入口）：锁定 UI 点击
  if (id === 'upgradeBtn' || id === 'claimBtn' || id.indexOf('task:') === 0 ||
      id === 'storyBtn' || id === 'villageBtn' || id.indexOf('entry:') === 0) {
    gesture = { lock: 'ui', id: id, startX: x, startY: y, moved: false };
    handleUIClick(id, hit(x, y).data);
    ENV.vibrate();
    return;
  }

  // 场景物体点击（2.5D 家人等）：轻量反馈
  if (id.indexOf('family:') === 0) {
    showToast((hit(x, y).data.name || '家人') + '在等你');
    ENV.vibrate();
    gesture = { lock: 'none', startX: x, startY: y };
    return;
  }

  // B. 棋盘锁定（采集页）
  if (state.scene === 'field') {
    var idx = boardIndexAt(x, y);
    if (idx >= 0 && state.board[idx]) {
      gesture = { lock: 'board', index: idx, startX: x, startY: y, moved: false };
      ui.dragging = { kind: 'board', index: idx, item: state.board[idx], x: x, y: y };
      return;
    }
  }
  gesture = { lock: 'none', startX: x, startY: y };
}

function handleMove(x, y) {
  if (!gesture) return;
  if (gesture.lock === 'board') {
    if (ui.dragging) { ui.dragging.x = x; ui.dragging.y = y; }
    if (Math.abs(x - gesture.startX) > 8 || Math.abs(y - gesture.startY) > 8) gesture.moved = true;
  } else if (gesture.lock === 'tab') {
    if (Math.abs(x - gesture.startX) > 10 || Math.abs(y - gesture.startY) > 10) gesture.moved = true;
  }
}

function handleUp(x, y) {
  if (ui.modal || ui.stickyTip || ui.path) { gesture = null; return; }
  if (!gesture) return;
  var g = gesture; gesture = null;

  if (state.phase === 'title') {
    var dur = Date.now() - g.time;
    var moved = Math.abs(x - g.startX) > 10 || Math.abs(y - g.startY) > 10;
    if (!moved && dur < 800) handleTitleTap(hitId(x, y));
    return;
  }

  // A. 标签：start/end 同一标签 + 位移<10px 才切页
  if (g.lock === 'tab') {
    var endId = hitId(x, y);
    if (!g.moved && endId === 'tab:' + g.scene && g.scene !== state.scene) {
      state = LOGIC.setScene(state, g.scene); // 只切渲染，不重建数据
      STORAGE.save(state);
      renderer.invalidateAll(); // 场景切换后缓存失效（可选优化：按 key 失效）
    }
    ui.dragging = null;
    return;
  }
  if (g.lock === 'ui') return; // 已在 handleDown 处理

  // B. 棋盘拖拽：全程不切页；结束位置决定出售/合成/看路径
  if (g.lock === 'board') {
    var drag = ui.dragging;
    ui.dragging = null;
    if (!drag) return;

    // C. 出售区独立于标签栏；标签栏永不参与出售判定
    if (inRectManual(x, y, L.field.sellZone)) {
      var sres = LOGIC.sellItem(state, drag.index);
      if (sres.ok) { state = sres.state; STORAGE.save(state); ui.stickyTip = sres.text; }
      else showToast(sres.reason || '出售失败');
      ENV.vibrate();
      return;
    }
    var dest = boardIndexAt(x, y);
    if (dest >= 0 && dest !== drag.index) {
      var mres = LOGIC.merge(state, drag.index, dest);
      if (!mres.ok && mres.reason) showToast(mres.reason);
      else if (mres.ok) { state = mres.state; STORAGE.save(state); if (mres.text) showToast(mres.text); }
      ENV.vibrate();
      return;
    }
    if (dest === drag.index && !g.moved) {
      var it = state.board[drag.index];
      if (it) ui.path = { chain: it.chain, level: it.level };
    }
    // end 落标签栏：什么都不做（不切页、不出售）
    return;
  }
}

function inRectManual(px, py, r) {
  return !!r && px >= r.x && px <= r.x + r.w && py >= r.y && py <= r.y + r.h;
}

// ---------- UI 点击 ----------
function handleUIClick(id, data) {
  if (id === 'claimBtn') { commit(LOGIC.claimStamina(state, Date.now())); return; }
  if (id === 'upgradeBtn') { doUpgrade(); return; }
  if (id.indexOf('task:') === 0) { deliverByTask(state.tasks[parseInt(id.slice(5), 10)]); return; }
  if (id === 'storyBtn') {
    ui.modal = { type: 'story', title: '开篇', lines: CFG.INTRO_LINES.slice(0, 1), button: '继续' };
    return;
  }
  if (id === 'villageBtn') { showToast('庄户即将开放'); return; }
  if (id.indexOf('entry:') === 0) {
    showToast((data && data.label ? data.label : '功能') + ' · 即将开放');
    return;
  }
}

function handleTitleTap(id) {
  if (id === 'title:male') { ui.gender = 'male'; return; }
  if (id === 'title:female') { ui.gender = 'female'; return; }
  if (id === 'title:rename') {
    wx.showModal({
      title: '设置昵称',
      // content 不能放提示文字（会被当成已输入内容）；留空，让 placeholderText 显示浅灰提示
      content: ui.name || '',
      editable: true,
      placeholderText: '仅限1-5个汉字，留空随机',
      success: function (res) {
        if (!res.confirm) return;
        var raw = (res.content || '').trim();
        if (!raw) { ui.name = ''; showToast('留空将随机生成昵称'); return; }
        var chk = CFG.checkNickname(raw);
        if (!chk.ok) { showToast(chk.reason); return; }
        if (LOGIC.isNameUsed(chk.name, ui.usedNames)) { showToast('这名字有人用了，换一个'); return; }
        ui.name = chk.name; showToast('昵称：' + ui.name);
      },
    });
    return;
  }
  if (id === 'title:start') {
    if (!ui.gender) { showToast('请先选男或女'); return; }
    var finalName = ui.name;
    if (!finalName) finalName = LOGIC.makeUniqueNickname(ui.usedNames);
    else {
      var chk2 = CFG.checkNickname(finalName);
      if (!chk2.ok) { showToast(chk2.reason); return; }
      if (LOGIC.isNameUsed(finalName, ui.usedNames)) {
        showToast('这名字有人用了，已随机生成');
        finalName = LOGIC.makeUniqueNickname(ui.usedNames);
      }
    }
    state = LOGIC.createInitialState(ui.gender, finalName, Date.now(), ui.usedNames);
    STORAGE.save(state); STORAGE.saveUsedNames(state.usedNames);
    ui.usedNames = state.usedNames; ui.gender = state.gender; ui.name = state.name;
    ui.modal = { type: 'story', title: '开篇', lines: CFG.INTRO_LINES, button: '开始穿越' };
    renderer.invalidateAll();
  }
}

function deliverByTask(task) {
  var res = LOGIC.deliverTask(state, task.id);
  if (res.ok) {
    commit(res);
    if (res.events) res.events.forEach(function (e) {
      if (e.type === 'family') showBubble(e.text, L.tasks[e.taskIdx || 0], 1000);
      else if (e.type === 'level2') ui.modal = { type: 'story', title: '家人愿意跟你一起上山了', lines: CFG.LEVEL2_LINES, button: '知道了' };
      else if (e.type === 'seed') showBubble('得种子', L.tasks[e.taskIdx || 0], 1000);
    });
  } else {
    var recipe = LOGIC.recipeOf(task.want);
    showToast(recipe.length ? ('「' + task.want + '」要 2 个' + recipe[0] + '合成') : (res.reason || '暂时交不了'));
  }
}
function doUpgrade() {
  var res = LOGIC.upgrade(state);
  if (!res.ok) { showToast(res.reason || '好感度不够'); return; }
  commit(res);
}
function showToast(text) { ui.toast = { text: text, until: Date.now() + 2200 }; }
function showBubble(text, anchor, duration) {
  var r = anchor || { x: L.W / 2, y: L.H / 2, w: 0, h: 0 };
  ui.bubble = { text: text, x: r.x + r.w / 2, y: r.y - 8, until: Date.now() + (duration || 1000) };
}
function commit(result) {
  if (!result || !result.ok) { if (result && result.reason) showToast(result.reason); return; }
  state = result.state; STORAGE.save(state);
  if (result.text) showToast(result.text);
}

// ---------- 主循环（rAF 轻量微动效 + 倒计时） ----------
function loop() {
  var now = Date.now();
  if (state.phase === 'game') {
    var next = LOGIC.regenStamina(state, now);
    if (next !== state) { state = next; STORAGE.save(state); }
  }
  if (ui.toast && now > ui.toast.until) ui.toast = null;
  if (ui.bubble && now > ui.bubble.until) ui.bubble = null;

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  renderer.render(ctx, state, ui, L, now);
  requestAnimationFrame(loop);
}

module.exports = { start: start };

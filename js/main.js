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
var lastAnimAt = 0;

var CHAR_HOME_POS = {
  player:  { x: 0.50, y: 0.67, phase: 0.35, facing: 1 },
  father:  { x: 0.15, y: 0.74, phase: 0.0,  facing: 1 },
  mother:  { x: 0.34, y: 0.80, phase: 0.85, facing: 1 },
  brother: { x: 0.66, y: 0.74, phase: 1.55, facing: -1 },
  sister:  { x: 0.85, y: 0.80, phase: 2.25, facing: -1 },
};

function createCharAnims(now) {
  var map = {};
  Object.keys(CHAR_HOME_POS).forEach(function (k) {
    var b = CHAR_HOME_POS[k];
    map[k] = {
      x: b.x, y: b.y,
      homeX: b.x, homeY: b.y,
      targetX: b.x, targetY: b.y,
      mode: 'idle',
      walkBlend: 0, walkPhase: b.phase,
      targetFacing: b.facing, facingBlend: b.facing,
      interactBlend: 0, interactUntil: 0,
      expr: 'normal', exprBlend: 0,
      blinkBlend: 0, speakBlend: 0,
      phase: b.phase,
      nextDecisionAt: now + 1800 + Math.round(b.phase * 1400),
      manualTarget: false,
    };
  });
  return map;
}

function dampValue(cur, target, speed, dt) {
  return cur + (target - cur) * (1 - Math.exp(-speed * dt));
}

function clampValue(v, minV, maxV) {
  return Math.max(minV, Math.min(maxV, v));
}

function triggerCharInteract(key, expr, duration) {
  if (!ui || !ui.charAnims || !ui.charAnims[key]) return;
  var a = ui.charAnims[key];
  var now = Date.now();
  a.mode = 'interact';
  a.manualTarget = false;
  a.targetX = a.x;
  a.targetY = a.y;
  a.expr = expr || 'happy';
  a.interactUntil = now + (duration || 1800);
  a.targetFacing = a.facingBlend >= 0 ? 0.35 : -0.35;
}

function updateCharAnims(now) {
  if (!ui || !ui.charAnims) return;
  if (!lastAnimAt) lastAnimAt = now;
  var dt = clampValue((now - lastAnimAt) * 0.001, 0.001, 0.05);
  lastAnimAt = now;
  var activeHome = state && state.phase === 'game' && state.scene === 'home' && !ui.modal;

  Object.keys(ui.charAnims).forEach(function (k) {
    var a = ui.charAnims[k];

    // 自然眨眼过渡（余弦平缓开关）
    var bCycle = (now + Math.round(a.phase * 1900)) % 4100;
    var blinkTarget = bCycle < 190 ? Math.sin((bCycle / 190) * Math.PI) : 0;
    a.blinkBlend = dampValue(a.blinkBlend, blinkTarget, 28, dt);

    // 说话嘴型律动（气泡匹配该角色时激活）
    var isSpeaking = !!(ui.bubble && ui.bubble.speakerKey === k && now < ui.bubble.until);
    a.speakBlend = dampValue(a.speakBlend, isSpeaking ? 1 : 0, isSpeaking ? 16 : 9, dt);

    if (a.mode === 'interact') {
      a.interactBlend = dampValue(a.interactBlend, 1, 12, dt);
      a.exprBlend = dampValue(a.exprBlend, 1, 11, dt);
      a.walkBlend = dampValue(a.walkBlend, 0, 10, dt);
      if (now >= a.interactUntil) {
        a.mode = 'idle';
        a.nextDecisionAt = now + 2600 + Math.random() * 2800;
      }
    } else {
      a.interactBlend = dampValue(a.interactBlend, 0, 7.5, dt);
      var keepCalmExpr = (a.mode === 'idle' && a.expr !== 'normal' && now < a.nextDecisionAt);
      a.exprBlend = dampValue(a.exprBlend, keepCalmExpr ? 0.85 : 0, 5.5, dt);
      if (!keepCalmExpr && a.exprBlend < 0.05 && a.interactBlend < 0.05) a.expr = 'normal';

      if (a.mode === 'walk') {
        var dx = a.targetX - a.x;
        var dy = a.targetY - a.y;
        var dist = Math.sqrt(dx * dx + dy * dy * 1.9);
        if (dist < 0.008) {
          a.x = a.targetX;
          a.y = a.targetY;
          a.mode = 'idle';
          a.manualTarget = false;
          a.nextDecisionAt = now + (k === 'player' ? 4200 : 2800) + Math.random() * 3000;
        } else {
          var speed = (k === 'player' && a.manualTarget) ? 0.165 : 0.048;
          var step = Math.min(dist, speed * dt);
          a.x += (dx / dist) * step;
          a.y += (dy / dist) * step;
          a.walkPhase += dt * ((k === 'player' && a.manualTarget) ? 11.5 : 8.2);
          if (Math.abs(dx) > 0.003) a.targetFacing = dx >= 0 ? 1 : -1;
        }
        a.walkBlend = dampValue(a.walkBlend, 1, 10, dt);
      } else {
        a.walkBlend = dampValue(a.walkBlend, 0, 8.5, dt);
        if (activeHome && now >= a.nextDecisionAt) {
          var roll = Math.random();
          if (roll < 0.56) {
            var spanX = k === 'player' ? 0.06 : 0.036;
            var spanY = k === 'player' ? 0.022 : 0.015;
            a.targetX = clampValue(a.homeX + (Math.random() * 2 - 1) * spanX, 0.10, 0.90);
            a.targetY = clampValue(a.homeY + (Math.random() * 2 - 1) * spanY, 0.58, 0.81);
            a.mode = 'walk';
            a.expr = 'normal';
            if (Math.abs(a.targetX - a.x) > 0.004) a.targetFacing = a.targetX >= a.x ? 1 : -1;
          } else if (roll < 0.80) {
            a.targetFacing = a.targetFacing >= 0 ? -0.9 : 0.9;
            a.expr = 'normal';
            a.nextDecisionAt = now + 2200 + Math.random() * 2400;
          } else {
            a.expr = Math.random() < 0.65 ? 'happy' : 'surprise';
            a.nextDecisionAt = now + 1800 + Math.random() * 1400;
          }
        }
      }
    }

    a.facingBlend = dampValue(a.facingBlend, a.targetFacing, 5.5, dt);
  });
}

// ---------- 布局（含胶囊/安全区避让） ----------
function computeLayout(W, H, info) {
  var pad = Math.max(12, Math.min(18, Math.round(W * 0.038))); // 自适应左右留白
  var cap = ENV.getCapsuleRect();
  var safeTop = 0, safeBottom = 0;
  if (info.safeArea) {
    safeTop = Math.max(0, info.safeArea.top || 0);
    safeBottom = Math.max(0, H - (info.safeArea.bottom || H));
  }

  // Row 1 与右上角胶囊同水平对齐，主动避让胶囊左侧，消除顶部空白
  var row1Y = (cap && cap.top) ? cap.top : Math.max(12, safeTop + 4);
  var row1H = (cap && cap.height) ? Math.max(30, cap.height) : 32;
  var row1Right = (cap && cap.left) ? (cap.left - 10) : (W - pad);
  var infoTop = row1Y;

  // Row 2 位于胶囊下方全宽展开
  var row2Y = Math.max(row1Y + row1H + 6, (cap && cap.bottom ? cap.bottom + 8 : row1Y + 38));
  var row2H = 30;

  // 首屏元素基于垂直居中且避开顶部胶囊的卡片基准排布
  var cardTop = Math.max(row2Y + 8, Math.round((H - 382) / 2));
  var titleTop = cardTop + 134;
  var title = {
    male: { x: W / 2 - 130, y: titleTop, w: 122, h: 46 },
    female: { x: W / 2 + 8, y: titleTop, w: 122, h: 46 },
    rename: { x: W / 2 - 130, y: titleTop + 72, w: 186, h: 46 },
    randomBtn: { x: W / 2 + 64, y: titleTop + 72, w: 66, h: 46 },
    start: { x: W / 2 - 110, y: titleTop + 174, w: 220, h: 48 },
  };

  var upW = 54;
  var upgradeBtn = { x: row1Right - upW, y: row1Y + 2, w: upW, h: row1H - 4 };
  var affinity = { x: pad, y: row1Y, w: Math.max(80, row1Right - pad - upW - 6), h: row1H };
  var staminaW = Math.round((W - pad * 2) * 0.60);
  var stamina = { x: pad, y: row2Y, w: staminaW, h: row2H };
  var claimW = 66;
  var claimBtn = { x: pad + staminaW - claimW - 4, y: row2Y + 3, w: claimW, h: row2H - 6 };
  var ingot = { x: pad + staminaW + 8, y: row2Y, w: Math.max(70, W - pad * 2 - staminaW - 8), h: row2H };
  var infoLayout = {
    row1Y: row1Y, row1H: row1H, row1Right: row1Right,
    row2Y: row2Y, row2H: row2H,
    affinity: affinity, upgradeBtn: upgradeBtn,
    stamina: stamina, claimBtn: claimBtn, ingot: ingot,
  };
  var infoBottom = row2Y + row2H + 4;

  // 任务栏只在「采集」页绘制；「家」页独立，不显示任何采集内容
  var taskTitleY = infoBottom + 10;
  var taskY = taskTitleY + 12;
  var cardW = (W - pad * 2 - 16) / 3;
  var tasks = [0, 1, 2].map(function (i) {
    return { x: pad + i * (cardW + 8), y: taskY, w: cardW, h: 86 };
  });
  var fieldContentTop = taskY + 86 + 10; // 采集页棋盘起点
  var homeContentTop = infoBottom + 4;   // 家页场景直接从信息栏下方开始

  // 底部标签栏（预留足够底部安全距，防止阴影和木框被裁切）
  var tabH = 54;
  var bottomGap = Math.max(14, safeBottom + 6);
  var tabY = H - tabH - bottomGap;
  var tabInnerPad = 7;
  var tabW = (W - pad * 2 - tabInnerPad * 2 - 10) / 2;
  var tabs = [
    { key: 'home', label: '家', x: pad + tabInnerPad, y: tabY + 7, w: tabW, h: tabH - 14 },
    { key: 'field', label: '采集', x: pad + tabInnerPad + tabW + 10, y: tabY + 7, w: tabW, h: tabH - 14 },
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

  var homeRect = { x: pad, y: homeContentTop, w: W - pad * 2, h: Math.max(160, tabY - homeContentTop - 8) };
  var villageBtn = { x: W - pad - 122, y: homeRect.y + 4, w: 122, h: 28 };
  var storyBtn = { x: W / 2 - 64, y: homeRect.y + homeRect.h - 42, w: 128, h: 36 };

  return {
    W: W, H: H, pad: pad, capsule: cap, infoTop: infoTop,
    title: title, info: infoLayout, taskTitleY: taskTitleY, tasks: tasks, tabBar: tabBar,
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

  var initNow = Date.now();
  lastAnimAt = initNow;
  ui = {
    gender: null, name: '', modal: null, toast: null, dragging: null,
    stickyTip: null, bubble: null, path: null, usedNames: STORAGE.loadUsedNames(),
    charAnims: createCharAnims(initNow),
  };
  gesture = null;
  ENV.bindTouch(handleDown, handleMove, handleUp);

  if (typeof window !== 'undefined') {
    window.addEventListener('resize', function () {
      if (!canvas) return;
      var info2 = ENV.getWindowInfo();
      dpr = Math.min(2, info2.pixelRatio || 1);
      canvas.width = Math.round(info2.windowWidth * dpr);
      canvas.height = Math.round(info2.windowHeight * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      L = computeLayout(info2.windowWidth, info2.windowHeight, info2);
      if (renderer && renderer.invalidateAll) renderer.invalidateAll();
    });
  }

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

  // 场景物体点击（2.5D 主角与家人）：生动互动、表情渐变与台词
  if (id.indexOf('family:') === 0) {
    var hData = hit(x, y).data;
    var fKey = hData ? hData.key : '';
    var pName = (state && state.name) ? state.name : '我';
    var quotes = {
      player: [
        pName + '：「岭南山野虽僻，既来之，必能携家人开出一片天地！」',
        pName + '：「今日春风正好，再去山林里寻些野菜与猎物吧！」',
        pName + '：「只要步履不停，这破屋定能变成安稳好庄园。」',
      ],
      father: ['苏正言：「只要全家齐心，破屋亦可辟良田。」', '苏正言：「今日辛苦我儿了，做事切莫操之过急。」', '苏正言：「虽遭贬流放，为父定护全家平安。」'],
      mother: ['何婉：「我熬了热野菜汤，我儿快趁热暖暖身。」', '何婉：「有你这般懂事周全，娘心里踏实多了。」', '何婉：「岭南夜里山风大，切记莫受了寒。」'],
      brother: ['苏石：「阿兄/阿姊！看我抓到什么野味了！」', '苏石：「等我再长高些，我也随你上山挖野菜！」', '苏石：「嘿嘿，我今天帮忙搬了好多干柴火！」'],
      sister: ['苏苗：「阿兄/阿姊~ 苗苗采了一朵小花送你！」', '苏苗：「苗苗乖乖的，苗苗不添乱~」', '苏苗：「阿兄/阿姊，苗苗今天长高了嘛~」'],
    };
    var exprPick = (fKey === 'mother' || fKey === 'sister') ? 'love' : 'happy';
    triggerCharInteract(fKey, exprPick, 1850);
    var list = quotes[fKey] || ['家人：「一家人在一起，便是好光景。」'];
    var text = list[Math.floor(Math.random() * list.length)];
    showToast(text);
    showBubble(fKey === 'player' ? '✨ 元气满满' : '💖 好感 +1', { x: x - 24, y: y - 42, w: 48, h: 0 }, 1550, fKey);
    ENV.vibrate();
    gesture = { lock: 'none', startX: x, startY: y };
    return;
  }

  // 家页院落点地行走：轻点院落地面区域，引导主角平滑漫步过去
  if (state.scene === 'home' && !id && inRectManual(x, y, L.home.scene) && ui.charAnims && ui.charAnims.player) {
    var hs = L.home.scene;
    var rawNy = (y - hs.y) / hs.h;
    if (rawNy >= 0.52 && rawNy <= 0.86) {
      var nx = clampValue((x - hs.x) / hs.w, 0.12, 0.88);
      var ny = clampValue(rawNy, 0.56, 0.81);
      var pa = ui.charAnims.player;
      pa.targetX = nx;
      pa.targetY = ny;
      pa.mode = 'walk';
      pa.manualTarget = true;
      pa.expr = 'happy';
      if (Math.abs(nx - pa.x) > 0.004) pa.targetFacing = nx >= pa.x ? 1 : -1;
    }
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
  if (id === 'title:random') {
    var rnd = LOGIC.makeUniqueNickname(ui.usedNames);
    ui.name = rnd;
    showToast('已随机起名：' + rnd);
    ENV.vibrate();
    return;
  }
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
    if (task && task.type === 'main' && task.giverId && ui.charAnims[task.giverId]) {
      triggerCharInteract(task.giverId, 'love', 2000);
    }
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
function showBubble(text, anchor, duration, speakerKey) {
  var r = anchor || { x: L.W / 2, y: L.H / 2, w: 0, h: 0 };
  ui.bubble = { text: text, x: r.x + r.w / 2, y: r.y - 8, until: Date.now() + (duration || 1000), speakerKey: speakerKey || '' };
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
  updateCharAnims(now);

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  renderer.render(ctx, state, ui, L, now);
  requestAnimationFrame(loop);
}

module.exports = { start: start };

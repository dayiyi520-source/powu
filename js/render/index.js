/**
 * render/index.js —— 渲染总入口（图层合成 + 命中区域注册）
 *
 * 图层顺序（从底到顶）：
 *   L0 背景/远景（离屏缓存）
 *   L1 地形/水体（离屏缓存）
 *   L2 2.5D 场景物体（按深度排序，每帧轻量绘制）
 *   L3 前景动效（离屏缓存 + 微动）
 *   L4 HUD 与功能入口（顶部信息/任务栏/标签栏/出售区）
 *   L5 覆盖层（toast / 气泡 / 路径 / 弹窗）
 *
 * 命中区域按“视觉顶层 → 底层”注册，hitTest 从数组头部起返回第一个命中，
 * 即实现逆序检测（顶层优先）。
 */
var CFG = require('../config');
var LOGIC = require('../logic');
var P = require('./painter');
var SCENE = require('./scene');
var HUD = require('./hud');

function createRenderer(mainCanvas, env, dpr) {
  var cache = require('./cache').createLayerCache();
  var loader = env.createImageLoader(mainCanvas);
  var hits = []; // 每次 render 重建：视觉顶层→底层

  // 背景图（A1=家页、A2=采集页）：异步加载一次，铺满全屏。
  // 未就绪/失败时 loader.get 返回 null，下面走程序化场景兜底。
  loader.load('bg_home', 'assets/bg_home.jpg', function () {});
  loader.load('bg_field', 'assets/bg_field.jpg', function () {});

  /** 用背景图铺满全屏（cover 裁切，保持比例不拉伸） */
  function drawFullBg(ctx, key, L) {
    var img = loader.get(key);
    if (!img || !img.width) return false;
    var iw = img.width, ih = img.height;
    var scale = Math.max(L.W / iw, L.H / ih); // cover
    var dw = iw * scale, dh = ih * scale;
    var dx = (L.W - dw) / 2, dy = (L.H - dh) / 2;
    ctx.drawImage(img, dx, dy, dw, dh);
    return true;
  }

  function cellCenter(L, index) {
    var b = L.field.board;
    return {
      x: b.x + ((index % CFG.BOARD_SIZE) + 0.5) * b.cell,
      y: b.y + (Math.floor(index / CFG.BOARD_SIZE) + 0.5) * b.cell,
    };
  }

  function drawItem(ctx, cx, cy, r, it) {
    if (!it || !Number.isInteger(it.chain) || !Number.isInteger(it.level) ||
        it.chain < 0 || it.chain >= CFG.CHAINS.length || it.level < 1 || it.level > CFG.MAX_LEVEL) return;
    // 立体道具：底面阴影 + 圆 + 高光 + 数字
    ctx.fillStyle = 'rgba(60,45,30,0.18)';
    ctx.beginPath(); ctx.ellipse(cx, cy + r * 0.5, r * 0.9, r * 0.35, 0, 0, Math.PI * 2); ctx.fill();
    var base = [[201, 226, 184], [214, 198, 168]][it.chain] || [220, 220, 220];
    var step = (it.level - 1) * 0.16;
    var col = 'rgb(' + Math.round(base[0] * (1 - step)) + ',' + Math.round(base[1] * (1 - step * 0.8)) + ',' + Math.round(base[2] * (1 - step * 0.9)) + ')';
    ctx.fillStyle = col;
    ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.35)';
    ctx.beginPath(); ctx.arc(cx - r * 0.25, cy - r * 0.3, r * 0.32, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = CFG.COLORS.white; ctx.font = 'bold 14px sans-serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(String(it.level), cx, cy - 2);
    ctx.font = '9px sans-serif';
    var name = CFG.itemName(it.chain, it.level);
    ctx.fillText(name.length > 3 ? name.slice(0, 3) : name, cx, cy + 11);
  }

  /** 首屏（选性别/取名/开始穿越）——文字全部基于元素坐标，避免错位 */
  function drawTitle(ctx, ui, L, t) {
    // 首屏也用村庄背景图铺满，失败走程序化兜底
    if (!drawFullBg(ctx, 'bg_home', L)) {
      SCENE.drawFieldScene(ctx, { x: 0, y: 0, w: L.W, h: L.H }, cache, dpr);
    }
    var C = CFG.COLORS;
    var cardTop = L.title.male.y - 118;
    ctx.fillStyle = 'rgba(247,243,232,0.86)';
    P.roundRect(ctx, L.pad, cardTop, L.W - L.pad * 2, L.title.start.y + L.title.start.h - cardTop + 16, 16); ctx.fill();

    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillStyle = C.text; ctx.font = 'bold 24px sans-serif';
    ctx.fillText('岭南荒野 · 破屋求生', L.W / 2, cardTop + 40);
    ctx.fillStyle = C.textLight; ctx.font = '12px sans-serif';
    ctx.fillText('现代人穿越流放岭南，带家人荒野求生', L.W / 2, cardTop + 74);
    ctx.fillStyle = C.text; ctx.font = '13px sans-serif';
    ctx.fillText('选身份（影响家人称呼）', L.W / 2, L.title.male.y - 28);
    HUD.drawButton(ctx, L.title.male, ui.gender === 'male' ? C.greenDark : C.card,
      ui.gender === 'male' ? C.white : C.text, '男 · 公子', 14);
    HUD.drawButton(ctx, L.title.female, ui.gender === 'female' ? C.greenDark : C.card,
      ui.gender === 'female' ? C.white : C.text, '女 · 姑娘', 14);

    // 取名框：立体输入框样式；有名字显示深色，无名字显示浅灰占位文字
    var nb = L.title.rename;
    ctx.fillStyle = '#E8E2D4'; P.roundRect(ctx, nb.x, nb.y + 3, nb.w, nb.h, 10); ctx.fill();
    ctx.fillStyle = C.white; P.roundRect(ctx, nb.x, nb.y, nb.w, nb.h, 10); ctx.fill();
    ctx.strokeStyle = C.line; ctx.lineWidth = 1.5; ctx.stroke();
    ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    ctx.font = '14px sans-serif';
    if (ui.name) {
      ctx.fillStyle = C.text;
      ctx.fillText(ui.name, nb.x + 14, nb.y + nb.h / 2);
    } else {
      // 浅灰占位文字：点框输入时会被原生输入框的 placeholder 取代，输入后消失
      ctx.fillStyle = '#B8AEA0';
      ctx.fillText('仅限1-5个汉字', nb.x + 14, nb.y + nb.h / 2);
    }
    // 右侧铅笔提示“点此输入”
    ctx.fillStyle = C.textLight; ctx.font = '10px sans-serif'; ctx.textAlign = 'right';
    ctx.fillText('点此输入 ›', nb.x + nb.w - 12, nb.y + nb.h / 2);

    // 随机生成文案：放在取名框下方，确保可见
    ctx.textAlign = 'center'; ctx.font = '11px sans-serif'; ctx.fillStyle = C.textLight;
    ctx.fillText('不填则随机生成名字', L.W / 2, nb.y + nb.h + 18);

    HUD.drawButton(ctx, L.title.start, C.greenDark, C.white, '开始穿越', 16);

    hits.push({ id: 'title:male', rect: L.title.male });
    hits.push({ id: 'title:female', rect: L.title.female });
    hits.push({ id: 'title:rename', rect: nb });
    hits.push({ id: 'title:start', rect: L.title.start });
  }

  function drawBoard(ctx, state, ui, L, t) {
    var b = L.field.board;
    ctx.fillStyle = 'rgba(255,253,246,0.82)';
    P.roundRect(ctx, b.x - 5, b.y - 5, b.size + 10, b.size + 10, 14); ctx.fill();
    for (var i = 0; i < CFG.BOARD_SIZE * CFG.BOARD_SIZE; i++) {
      var p = cellCenter(L, i);
      ctx.fillStyle = (i % 2 === 0) ? '#EFE9DC' : '#E6DFCE';
      P.roundRect(ctx, p.x - b.cell / 2 + 2, p.y - b.cell / 2 + 2, b.cell - 4, b.cell - 4, 8); ctx.fill();
      var dragging = ui.dragging && ui.dragging.kind === 'board' && ui.dragging.index === i;
      var it = state.board[i];
      if (it && !dragging) drawItem(ctx, p.x, p.y, b.cell * 0.36, it);
      // 棋盘格命中（低层，标签栏/出售区优先）
      hits.push({ id: 'board:' + i, rect: { x: p.x - b.cell / 2, y: p.y - b.cell / 2, w: b.cell, h: b.cell }, lowPriority: true });
    }
    if (ui.dragging && ui.dragging.item) drawItem(ctx, ui.dragging.x, ui.dragging.y, b.cell * 0.38, ui.dragging.item);
  }

  function drawOverlays(ctx, ui, L) {
    if (ui.toast) {
      var tw = Math.min(L.W - 60, 330), tx = (L.W - tw) / 2, ty = L.H - 118;
      ctx.fillStyle = 'rgba(74,65,55,0.92)'; P.roundRect(ctx, tx, ty, tw, 38, 10); ctx.fill();
      ctx.fillStyle = CFG.COLORS.white; ctx.font = '13px sans-serif';
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      P.wrapText(ctx, ui.toast.text, L.W / 2, ty + 12, tw - 16, 16, 2);
      hits.push({ id: 'toast', rect: { x: tx, y: ty, w: tw, h: 38 } });
    }
    if (ui.stickyTip) {
      var sw = Math.min(L.W - 60, 340), sx = (L.W - sw) / 2, sy = L.H - 156;
      ctx.fillStyle = 'rgba(74,65,55,0.95)'; P.roundRect(ctx, sx, sy, sw, 50, 10); ctx.fill();
      ctx.fillStyle = CFG.COLORS.white; ctx.font = '12px sans-serif';
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      P.wrapText(ctx, ui.stickyTip, L.W / 2, sy + 14, sw - 20, 15, 2);
      ctx.fillStyle = 'rgba(255,255,255,0.7)'; ctx.font = '10px sans-serif';
      ctx.fillText('点屏幕关闭', L.W / 2, sy + 40);
      hits.push({ id: 'stickyTip', rect: { x: sx, y: sy, w: sw, h: 50 } });
    }
    if (ui.bubble) {
      var b = ui.bubble;
      ctx.font = 'bold 12px sans-serif';
      var bw = Math.max(56, ctx.measureText(b.text).width + 24), bh = 30;
      var bx = Math.max(6, Math.min(L.W - bw - 6, b.x - bw / 2)), by = Math.max(4, b.y - bh);
      ctx.fillStyle = 'rgba(111,143,106,0.96)'; P.roundRect(ctx, bx, by, bw, bh, 10); ctx.fill();
      ctx.beginPath(); ctx.moveTo(b.x - 6, by + bh); ctx.lineTo(b.x + 6, by + bh); ctx.lineTo(b.x, by + bh + 8); ctx.closePath(); ctx.fill();
      ctx.fillStyle = CFG.COLORS.white; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(b.text, bx + bw / 2, by + bh / 2);
    }
    if (ui.path) drawPathPanel(ctx, ui.path, L);
    if (ui.modal) drawModal(ctx, ui.modal, L);
  }

  function modalLayout(L) {
    var w = Math.min(L.W - 40, 380), h = Math.min(L.H - 100, 340);
    var x = (L.W - w) / 2, y = (L.H - h) / 2, bw = 100, bh = 36;
    return { x: x, y: y, w: w, h: h, close: { x: x + (w - bw) / 2, y: y + h - bh - 18, w: bw, h: bh } };
  }

  function drawPathPanel(ctx, path, L) {
    var C = CFG.COLORS;
    ctx.fillStyle = 'rgba(40,35,28,0.35)'; ctx.fillRect(0, 0, L.W, L.H);
    var w = Math.min(L.W - 40, 360), h = 230, x = (L.W - w) / 2, y = (L.H - h) / 2 - 30;
    ctx.fillStyle = C.card; P.roundRect(ctx, x, y, w, h, 14); ctx.fill();
    ctx.fillStyle = C.text; ctx.font = 'bold 15px sans-serif';
    ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    ctx.fillText('合成路径', x + 20, y + 24);
    var chain = CFG.CHAINS[path.chain];
    for (var i = 0; i < chain.items.length; i++) {
      var cur = i + 1 === path.level;
      ctx.fillStyle = cur ? C.accent : C.text; ctx.font = '13px sans-serif';
      ctx.fillText((i + 1) + '级  ' + chain.items[i] + (cur ? '   ← 当前' : ''), x + 24, y + 56 + i * 22);
    }
    ctx.fillStyle = C.brownDark; ctx.font = 'bold 12px sans-serif';
    ctx.fillText('价值 1 银元宝（拖到出售区）', x + 20, y + h - 40);
    ctx.fillStyle = C.textLight; ctx.font = '10px sans-serif'; ctx.fillText('点屏幕关闭', x + 20, y + h - 16);
    hits.push({ id: 'path', rect: { x: 0, y: 0, w: L.W, h: L.H } });
  }

  function drawModal(ctx, modal, L) {
    var C = CFG.COLORS, m = modalLayout(L);
    ctx.fillStyle = 'rgba(40,35,28,0.42)'; ctx.fillRect(0, 0, L.W, L.H);
    ctx.fillStyle = C.card; P.roundRect(ctx, m.x, m.y, m.w, m.h, 16); ctx.fill();
    var ty = m.y + 24;
    if (modal.type === 'story') {
      ctx.fillStyle = C.green; P.roundRect(ctx, m.x + 20, m.y + 20, 60, 60, 12); ctx.fill();
      ctx.fillStyle = C.white; ctx.font = '13px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText('你', m.x + 50, m.y + 50);
      ctx.fillStyle = C.text; ctx.font = '12px sans-serif'; ctx.textAlign = 'left'; ctx.fillText('开篇', m.x + 92, m.y + 50);
      ty = m.y + 96;
    }
    ctx.fillStyle = C.text; ctx.font = 'bold 16px sans-serif'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    ctx.fillText(modal.title || '', m.x + 20, ty); ty += 30;
    ctx.font = '13px sans-serif';
    (modal.lines || []).forEach(function (line) {
      P.wrapText(ctx, line, m.x + 20, ty, m.w - 40, 20, 6);
      ty += Math.max(1, Math.ceil(ctx.measureText(line).width / (m.w - 40))) * 20 + 8;
    });
    HUD.drawButton(ctx, m.close, C.brownDark, C.white, modal.button || '知道了');
    hits.push({ id: 'modalClose', rect: m.close });
    hits.push({ id: 'modal', rect: { x: 0, y: 0, w: L.W, h: L.H } });
  }

  /** 主渲染 */
  function render(ctx, state, ui, L, t) {
    hits.length = 0; // 每帧重建命中区域

    // 关键：每帧先清屏。否则从采集页切到家页时，采集页任务栏的像素会残留在画布上
    // （家页场景不覆盖那一带），形成“半截任务文字”。这是切页残影的根因。
    ctx.clearRect(0, 0, L.W, L.H);
    ctx.fillStyle = CFG.COLORS.bg;
    ctx.fillRect(0, 0, L.W, L.H);

    // L0-L3：场景（缓存 + 深度排序 + 前景）
    if (state.phase === 'title') {
      drawTitle(ctx, ui, L, t);
      return; // 首屏命中已注册，直接返回
    }

    if (state.scene === 'field') {
      // A2 采集页：背景图铺满全屏，失败则程序化兜底
      if (!drawFullBg(ctx, 'bg_field', L)) {
        SCENE.drawFieldScene(ctx, { x: 0, y: 0, w: L.W, h: L.H }, cache, dpr);
      }
    } else {
      // A1 家页：背景图铺满全屏，失败则程序化兜底大场景
      var bgOK = drawFullBg(ctx, 'bg_home', L);
      if (!bgOK) {
        SCENE.drawHomeScene(ctx, L.home.scene, state, ui, cache, dpr, t, loader, hits);
      } else {
        // 背景图上仍画可微动的家人（注册命中），但不再画程序化山水建筑
        SCENE.drawPeopleOnBg(ctx, L.home.scene, state, t, hits);
      }
    }

    // L4：HUD（顶层优先注册：覆盖层 > HUD > 场景物体 > 棋盘）
    // 每个标签页独立：家页只有 2.5D 场景 + 入口；采集页才有棋盘/出售区/任务栏
    if (state.scene === 'field') {
      drawBoard(ctx, state, ui, L, t);
      HUD.drawSellZone(ctx, L, !!ui.dragging, hits);
      HUD.drawTaskBar(ctx, state, L, hits); // 任务栏仅采集页显示
    } else {
      HUD.drawHomeEntries(ctx, state, L, t, hits);
    }
    HUD.drawTopInfo(ctx, state, L, t, hits);
    HUD.drawTabBar(ctx, state, L, hits);

    // L5：覆盖层（视觉最顶，命中注册最前 → 逆序检测时优先）
    drawOverlays(ctx, ui, L);
  }

  /** 逆序命中：数组按视觉顶层→底层注册，从头找第一个命中 */
  function hitTest(x, y) {
    for (var i = 0; i < hits.length; i++) {
      if (HUD.inRect(x, y, hits[i].rect)) return hits[i];
    }
    return null;
  }

  function invalidateAll() { cache.invalidateAll(); }

  return {
    render: render, hitTest: hitTest, invalidateAll: invalidateAll,
    modalLayout: modalLayout, loader: loader,
  };
}

module.exports = { createRenderer: createRenderer };

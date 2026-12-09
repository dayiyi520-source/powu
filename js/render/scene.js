/**
 * render/scene.js —— 2.5D 大场景渲染（图2风格）
 *
 * 图层：背景/远景（缓存）→ 地形/水体（缓存）→ 2.5D 场景物体（深度排序）→ 前景（缓存/微动）。
 * 静态大山/瀑布/水池/樱花树/房屋/花草全部在离屏画布一次成型，主循环只 drawImage + 画微动角色。
 */
var CFG = require('../config');
var P = require('./painter');

/** 家页大场景静态层（离屏缓存 drawFn）：瀑布 → 山 → 水池 → 樱花树 → 石台 → 小屋 → 花草 */
function drawRichHome(ctx, w, h) {
  // 天空（更亮的薄荷绿，图2基调）
  P.sky(ctx, 0, 0, w, h, 'day');

  // 远景山林（三层贝塞尔）
  P.hills(ctx, 0, h * 0.18, w, h * 0.26, '#B7D6B0');
  P.hills(ctx, 0, h * 0.26, w, h * 0.24, '#9CC79A');

  // 瀑布（右上，落到水池）
  var wfX = w * 0.72, wfY = h * 0.12, wfW = w * 0.07, wfH = h * 0.26;
  P.waterfall(ctx, wfX, wfY, wfW, wfH);

  // 中景草坡（大面积浅绿）
  ctx.fillStyle = '#A9D19E';
  ctx.beginPath();
  ctx.moveTo(0, h * 0.46);
  ctx.bezierCurveTo(w * 0.3, h * 0.40, w * 0.7, h * 0.48, w, h * 0.42);
  ctx.lineTo(w, h); ctx.lineTo(0, h); ctx.closePath(); ctx.fill();

  // 水池（中偏下，樱花树旁）
  P.pond(ctx, w * 0.58, h * 0.62, w * 0.20, h * 0.075);

  // 石径（从底部通向小屋）
  P.path(ctx, w * 0.42, h * 0.78, w * 0.22, h * 0.18);

  // 中央樱花树（主视觉，图2核心）
  P.sakura(ctx, w * 0.50, h * 0.60, Math.min(1.15, w / 340));

  // 左侧岩石 + 右侧小石
  ctx.fillStyle = '#AEB8B0';
  ctx.beginPath(); ctx.ellipse(w * 0.12, h * 0.50, w * 0.09, h * 0.035, -0.2, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#C3CBC2';
  ctx.beginPath(); ctx.ellipse(w * 0.11, h * 0.485, w * 0.05, h * 0.02, -0.2, 0, Math.PI * 2); ctx.fill();

  // 小屋（左下，图2建筑感）
  P.house(ctx, w * 0.22, h * 0.66, Math.min(0.9, w / 380), 'day');

  // 草丛花簇（分布）
  P.flowers(ctx, w * 0.30, h * 0.80, 8, '#F7C8D8');
  P.flowers(ctx, w * 0.74, h * 0.76, 8, '#FBE3A8');
  P.flowers(ctx, w * 0.10, h * 0.74, 6, '#F7C8D8');

  // 前景草地纹理
  ctx.strokeStyle = 'rgba(90,140,80,0.5)'; ctx.lineWidth = 2;
  for (var i = 0; i < 22; i++) {
    var gx = (i * 47 % 100) / 100 * w;
    var gy = h - 8 - (i * 17 % 26);
    ctx.beginPath(); ctx.moveTo(gx, gy);
    ctx.quadraticCurveTo(gx + 3, gy - 9, gx + 7, gy - 12);
    ctx.stroke();
  }
}

/** 采集页背景（复用山水基调，色调偏冷） */
function drawFieldCache(ctx, w, h) {
  P.sky(ctx, 0, 0, w, h, 'day');
  P.hills(ctx, 0, h * 0.2, w, h * 0.28, '#B7D6B0');
  P.hills(ctx, 0, h * 0.3, w, h * 0.26, '#9CC79A');
  ctx.fillStyle = '#CDE0B8';
  ctx.beginPath(); ctx.moveTo(0, h * 0.5);
  ctx.bezierCurveTo(w * 0.3, h * 0.44, w * 0.7, h * 0.52, w, h * 0.46);
  ctx.lineTo(w, h); ctx.lineTo(0, h); ctx.closePath(); ctx.fill();
}

/** 家页大场景：缓存背景 + 深度排序的可微动角色 + 命中注册 */
function drawHomeScene(ctx, rect, state, ui, cache, dpr, t, imgLoader, hits) {
  var x = rect.x, y = rect.y, w = rect.w, h = rect.h;

  // 静态大场景（离屏缓存，一次成型）
  var bg = cache.get('rich_home_' + Math.round(w) + 'x' + Math.round(h), w, h, dpr, function (c, cw, ch) {
    drawRichHome(c, cw, ch);
  });
  ctx.drawImage(bg, x, y, w, h);

  // 动态角色（深度排序，轻微上下浮动）
  var bob = Math.sin(t / 520) * 2;
  var people = P.depthSort([
    { y: 0.72, color: CFG.FAMILY[0].color, key: 'father', label: '父亲' },
    { y: 0.75, color: CFG.FAMILY[1].color, key: 'mother', label: '母亲' },
    { y: 0.79, color: CFG.FAMILY[2].color, key: 'brother', label: '苏石' },
    { y: 0.83, color: CFG.FAMILY[3].color, key: 'sister', label: '苏苗' },
  ]);
  people.forEach(function (o, i) {
    var px = x + w * (0.24 + i * 0.13);
    var py = y + h * o.y;
    P.person(ctx, px, py, o.color, bob);
    hits.push({ id: 'family:' + o.key, rect: { x: px - 16, y: py - 50, w: 32, h: 50 }, data: { name: o.label } });
  });
}

/** 采集页背景 */
function drawFieldScene(ctx, rect, cache, dpr) {
  var bg = cache.get('field_bg_' + Math.round(rect.w) + 'x' + Math.round(rect.h), rect.w, rect.h, dpr, function (c, cw, ch) {
    drawFieldCache(c, cw, ch);
  });
  ctx.drawImage(bg, rect.x, rect.y, rect.w, rect.h);
}

/** 背景图模式下，只画可微动的家人角色（图片里没有人物）+ 命中注册 */
function drawPeopleOnBg(ctx, rect, state, t, hits) {
  var bob = Math.sin(t / 520) * 2;
  var people = P.depthSort([
    { y: 0.72, color: CFG.FAMILY[0].color, key: 'father', label: '父亲' },
    { y: 0.75, color: CFG.FAMILY[1].color, key: 'mother', label: '母亲' },
    { y: 0.79, color: CFG.FAMILY[2].color, key: 'brother', label: '苏石' },
    { y: 0.83, color: CFG.FAMILY[3].color, key: 'sister', label: '苏苗' },
  ]);
  people.forEach(function (o, i) {
    var px = rect.x + rect.w * (0.24 + i * 0.13);
    var py = rect.y + rect.h * o.y;
    P.person(ctx, px, py, o.color, bob);
    hits.push({ id: 'family:' + o.key, rect: { x: px - 16, y: py - 50, w: 32, h: 50 }, data: { name: o.label } });
  });
}

module.exports = {
  drawRichHome: drawRichHome, drawFieldCache: drawFieldCache,
  drawHomeScene: drawHomeScene, drawFieldScene: drawFieldScene,
  drawPeopleOnBg: drawPeopleOnBg,
};

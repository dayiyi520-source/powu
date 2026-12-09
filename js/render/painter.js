/**
 * render/painter.js —— 2.5D 程序化绘制原语
 *
 * 美术图未到位时，用多层渐变 + 贝塞尔 + 圆角 + 描边 + 阴影绘制 2.5D 立体占位场景。
 * 注意：渐变/阴影对象是“重”对象，只应在离屏缓存的 drawFn 里创建，不要每帧新建。
 */

var CFG = require('../config');

function roundRect(ctx, x, y, w, h, r) {
  if (w <= 0 || h <= 0) return;
  r = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function linearGradient(ctx, x0, y0, x1, y1, stops) {
  var g = ctx.createLinearGradient(x0, y0, x1, y1);
  for (var i = 0; i < stops.length; i++) g.addColorStop(stops[i][0], stops[i][1]);
  return g;
}

/** 天空：多层渐变缓存（在离屏里调用） */
function sky(ctx, x, y, w, h, theme) {
  theme = theme || 'day';
  var palettes = {
    day: [[0, '#BFE3D6'], [0.5, '#DCEBD8'], [1, '#F7F1E2']],
    dusk: [[0, '#E8C9A0'], [0.55, '#F2DCC0'], [1, '#FAF0E2']],
  };
  ctx.fillStyle = linearGradient(ctx, x, y, x, y + h, palettes[theme] || palettes.day);
  ctx.fillRect(x, y, w, h);
  // 太阳/月亮
  ctx.fillStyle = theme === 'dusk' ? 'rgba(255,236,200,0.85)' : 'rgba(255,250,225,0.9)';
  ctx.beginPath();
  ctx.arc(x + w * 0.78, y + h * 0.22, Math.min(w, h) * 0.075, 0, Math.PI * 2);
  ctx.fill();
}

/** 远山：贝塞尔起伏（离屏缓存） */
function hills(ctx, x, y, w, h, color) {
  ctx.fillStyle = color || '#A8C3A0';
  ctx.beginPath();
  ctx.moveTo(x, y + h);
  ctx.lineTo(x, y + h * 0.55);
  ctx.bezierCurveTo(x + w * 0.18, y + h * 0.12, x + w * 0.32, y + h * 0.7, x + w * 0.5, y + h * 0.4);
  ctx.bezierCurveTo(x + w * 0.68, y + h * 0.1, x + w * 0.85, y + h * 0.6, x + w, y + h * 0.3);
  ctx.lineTo(x + w, y + h);
  ctx.closePath();
  ctx.fill();
}

/** 地面：2.5D 梯形地块 + 顶部高光（离屏缓存） */
function ground(ctx, x, y, w, h, topColor, sideColor) {
  ctx.fillStyle = sideColor || '#C8A882';
  ctx.beginPath();
  ctx.moveTo(x, y + h * 0.28);
  ctx.lineTo(x + w, y + h * 0.28);
  ctx.lineTo(x + w, y + h);
  ctx.lineTo(x, y + h);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = topColor || '#D9C6A0';
  ctx.beginPath();
  ctx.ellipse(x + w / 2, y + h * 0.28, w / 2, h * 0.2, 0, 0, Math.PI * 2);
  ctx.fill();
}

/** 等距立方体：top / left / right 三面，构成立体感 */
function isoBlock(ctx, cx, cy, w, d, h, colors) {
  var c = colors || {};
  var top = c.top || '#D9C6A0', left = c.left || '#B99A70', right = c.right || '#A8875E';
  var hw = w / 2, hd = d / 2;
  // 右面
  ctx.fillStyle = right;
  ctx.beginPath();
  ctx.moveTo(cx, cy + hd);
  ctx.lineTo(cx + hw, cy);
  ctx.lineTo(cx + hw, cy - h);
  ctx.lineTo(cx, cy + hd - h);
  ctx.closePath();
  ctx.fill();
  // 左面
  ctx.fillStyle = left;
  ctx.beginPath();
  ctx.moveTo(cx - hw, cy);
  ctx.lineTo(cx, cy + hd);
  ctx.lineTo(cx, cy + hd - h);
  ctx.lineTo(cx - hw, cy - h);
  ctx.closePath();
  ctx.fill();
  // 顶面
  ctx.fillStyle = top;
  ctx.beginPath();
  ctx.moveTo(cx, cy - d);
  ctx.lineTo(cx + hw, cy - hd);
  ctx.lineTo(cx, cy);
  ctx.lineTo(cx - hw, cy - hd);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(90,70,50,0.18)';
  ctx.lineWidth = 1;
  ctx.stroke();
}

/** 立体小屋：墙体 + 屋顶 + 门 + 窗（程序化占位） */
function house(ctx, cx, cy, scale, theme) {
  scale = scale || 1;
  var w = 96 * scale, h = 66 * scale, d = 30 * scale;
  // 阴影
  ctx.fillStyle = 'rgba(60,45,30,0.18)';
  ctx.beginPath();
  ctx.ellipse(cx, cy + d * 0.5, w * 0.6, d * 0.5, 0, 0, Math.PI * 2);
  ctx.fill();
  // 墙体
  isoBlock(ctx, cx, cy, w, d, h, {
    top: '#EAD9B6', left: '#C9A97E', right: '#B48F63',
  });
  // 屋顶（三角斜面）
  ctx.fillStyle = theme === 'dusk' ? '#8C6F52' : '#7E8F6A';
  ctx.beginPath();
  ctx.moveTo(cx - w / 2 - 6, cy - d / 2 - h + 4);
  ctx.lineTo(cx, cy - d - h - 22 * scale);
  ctx.lineTo(cx + w / 2 + 6, cy - d / 2 - h + 4);
  ctx.lineTo(cx, cy + d / 2 - h + 4);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(50,40,30,0.25)';
  ctx.lineWidth = 1;
  ctx.stroke();
  // 门
  ctx.fillStyle = '#8B6F47';
  roundRect(ctx, cx - 10 * scale, cy - h + 8 * scale, 20 * scale, 34 * scale, 3);
  ctx.fill();
  // 窗
  ctx.fillStyle = '#F3E3C0';
  roundRect(ctx, cx + 20 * scale, cy - h + 12 * scale, 16 * scale, 14 * scale, 2);
  ctx.fill();
}

/** 立体树：树干 + 多层树冠 */
function tree(ctx, cx, cy, scale) {
  scale = scale || 1;
  ctx.fillStyle = 'rgba(60,45,30,0.15)';
  ctx.beginPath(); ctx.ellipse(cx, cy, 18 * scale, 6 * scale, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#8B6F47';
  roundRect(ctx, cx - 4 * scale, cy - 34 * scale, 8 * scale, 34 * scale, 2); ctx.fill();
  var greens = ['#7C9A6E', '#8FB07C', '#A8C48F'];
  for (var i = 0; i < 3; i++) {
    ctx.fillStyle = greens[i];
    ctx.beginPath();
    ctx.arc(cx, cy - (40 + i * 12) * scale, (24 - i * 4) * scale, 0, Math.PI * 2);
    ctx.fill();
  }
}

/** 角色：色块立绘占位（头 + 身体 + 影子），bob 为上下微动 */
function person(ctx, cx, cy, color, bob) {
  bob = bob || 0;
  ctx.fillStyle = 'rgba(60,45,30,0.16)';
  ctx.beginPath(); ctx.ellipse(cx, cy, 13, 4, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = color || '#C99A8A';
  roundRect(ctx, cx - 10, cy - 30 + bob, 20, 26, 8); ctx.fill(); // 身体
  ctx.fillStyle = '#F0D9B8';
  ctx.beginPath(); ctx.arc(cx, cy - 38 + bob, 9, 0, Math.PI * 2); ctx.fill(); // 头
  ctx.fillStyle = '#5A4A3A';
  ctx.beginPath(); ctx.arc(cx, cy - 42 + bob, 9, Math.PI, Math.PI * 2); ctx.fill(); // 头发
}

/** 倒计时胶囊：圆角药丸 + 高光 + 文字 */
function capsule(ctx, x, y, w, h, text, color) {
  ctx.fillStyle = 'rgba(60,45,30,0.18)';
  roundRect(ctx, x, y + 2, w, h, h / 2); ctx.fill();
  ctx.fillStyle = color || '#8B6F47';
  roundRect(ctx, x, y, w, h, h / 2); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.22)';
  roundRect(ctx, x + 3, y + 2, w - 6, h * 0.4, h * 0.2); ctx.fill();
  if (text) {
    ctx.fillStyle = '#FFFDF6';
    ctx.font = 'bold 11px sans-serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(text, x + w / 2, y + h / 2 + 1);
  }
}

/** 红点角标 */
function badge(ctx, x, y, r) {
  r = r || 4;
  ctx.fillStyle = '#D9534F';
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#FFFDF6'; ctx.lineWidth = 1; ctx.stroke();
}

/** 文字换行 */
function wrapText(ctx, text, x, y, maxWidth, lineHeight, maxLines) {
  var chars = String(text).split(''), line = '', n = 0;
  for (var i = 0; i < chars.length; i++) {
    var test = line + chars[i];
    if (ctx.measureText(test).width > maxWidth && line) {
      ctx.fillText(line, x, y + n * lineHeight); n++;
      if (maxLines && n >= maxLines) return;
      line = chars[i];
    } else line = test;
  }
  if (line) ctx.fillText(line, x, y + n * lineHeight);
}

function drawBar(ctx, r, ratio, color, label) {
  ctx.fillStyle = '#E8E2D4'; roundRect(ctx, r.x, r.y, r.w, r.h, r.h / 2); ctx.fill();
  var fw = Math.max(0, Math.min(r.w, r.w * ratio));
  if (fw > 0) { ctx.fillStyle = color; roundRect(ctx, r.x, r.y, fw, r.h, Math.min(r.h / 2, fw / 2)); ctx.fill(); }
  if (label) {
    ctx.fillStyle = CFG.COLORS.text; ctx.font = '10px sans-serif';
    ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
    ctx.fillText(label, r.x + r.w - 6, r.y + r.h / 2);
  }
}

/** 深度排序：按 y 从远到近 */
function depthSort(items) {
  return items.slice().sort(function (a, b) { return (a.y || 0) - (b.y || 0); });
}

/** 樱花树：粉色多层蓬松树冠 + 树干 + 飘落花瓣（图2风格主视觉） */
function sakura(ctx, cx, cy, scale) {
  scale = scale || 1;
  // 影子
  ctx.fillStyle = 'rgba(80,60,70,0.14)';
  ctx.beginPath(); ctx.ellipse(cx, cy, 42 * scale, 12 * scale, 0, 0, Math.PI * 2); ctx.fill();
  // 树干
  ctx.fillStyle = '#8B6F5A';
  roundRect(ctx, cx - 7 * scale, cy - 78 * scale, 14 * scale, 78 * scale, 4); ctx.fill();
  ctx.fillStyle = '#9C7E68';
  roundRect(ctx, cx - 3 * scale, cy - 70 * scale, 4 * scale, 60 * scale, 2); ctx.fill();
  // 树冠：三层粉色渐变圆团 + 白色描边光晕
  var blobs = [
    { dx: 0, dy: -104, r: 44 }, { dx: -34, dy: -88, r: 32 },
    { dx: 34, dy: -88, r: 32 }, { dx: -20, dy: -126, r: 28 }, { dx: 22, dy: -124, r: 28 },
  ];
  var pg = ctx.createRadialGradient(cx - 12 * scale, cy - 120 * scale, 4 * scale, cx, cy - 100 * scale, 60 * scale);
  pg.addColorStop(0, '#FFE0EC'); pg.addColorStop(0.6, '#F7B8D2'); pg.addColorStop(1, '#E89BBE');
  blobs.forEach(function (b) {
    ctx.fillStyle = pg;
    ctx.beginPath();
    ctx.arc(cx + b.dx * scale, cy + b.dy * scale, b.r * scale, 0, Math.PI * 2);
    ctx.fill();
  });
  // 树冠高光小白点（花簇）
  ctx.fillStyle = 'rgba(255,255,255,0.6)';
  for (var i = 0; i < 9; i++) {
    var a = i * 0.7, rr = (18 + (i * 13 % 30)) * scale;
    ctx.beginPath();
    ctx.arc(cx + Math.cos(a) * rr, cy - 102 * scale + Math.sin(a) * rr * 0.6, 2.2 * scale, 0, Math.PI * 2);
    ctx.fill();
  }
}

/** 瀑布：竖直渐变水流 + 白色水花（图2水景） */
function waterfall(ctx, x, y, w, h) {
  var g = ctx.createLinearGradient(x, y, x, y + h);
  g.addColorStop(0, '#BFE8F0'); g.addColorStop(0.5, '#8FD0E4'); g.addColorStop(1, '#D8F2F6');
  ctx.fillStyle = g;
  roundRect(ctx, x, y, w, h, w * 0.3); ctx.fill();
  // 水流条纹
  ctx.strokeStyle = 'rgba(255,255,255,0.55)'; ctx.lineWidth = 2;
  for (var i = 0; i < 4; i++) {
    var sx = x + (i + 0.6) * w / 5;
    ctx.beginPath(); ctx.moveTo(sx, y + 6); ctx.lineTo(sx + (i % 2 ? 3 : -3), y + h - 6); ctx.stroke();
  }
  // 底部水花
  ctx.fillStyle = 'rgba(255,255,255,0.7)';
  ctx.beginPath(); ctx.ellipse(x + w / 2, y + h, w * 0.7, h * 0.1, 0, 0, Math.PI * 2); ctx.fill();
}

/** 水池：椭圆渐变水面 + 涟漪 + 高光 */
function pond(ctx, cx, cy, rx, ry) {
  ctx.fillStyle = '#C8A882';
  ctx.beginPath(); ctx.ellipse(cx, cy + ry * 0.18, rx * 1.05, ry * 1.05, 0, 0, Math.PI * 2); ctx.fill();
  var g = ctx.createRadialGradient(cx - rx * 0.3, cy - ry * 0.3, 2, cx, cy, rx);
  g.addColorStop(0, '#CFF0F2'); g.addColorStop(0.7, '#94D9E0'); g.addColorStop(1, '#6FB8C8');
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.55)'; ctx.lineWidth = 1.5;
  for (var i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.ellipse(cx, cy, rx * (0.3 + i * 0.2), ry * (0.3 + i * 0.2), 0, 0, Math.PI * 2);
    ctx.stroke();
  }
}

/** 花丛：一簇小花（程序化装饰） */
function flowers(ctx, cx, cy, n, color) {
  color = color || '#F7C8D8';
  for (var i = 0; i < (n || 6); i++) {
    var a = i * 1.1, r = (i * 7 % 14);
    var fx = cx + Math.cos(a) * r, fy = cy + Math.sin(a) * r * 0.5;
    ctx.fillStyle = i % 2 ? color : '#FFF3D8';
    for (var p = 0; p < 5; p++) {
      var pa = p * Math.PI * 2 / 5;
      ctx.beginPath(); ctx.arc(fx + Math.cos(pa) * 2.5, fy + Math.sin(pa) * 2.5, 2, 0, Math.PI * 2); ctx.fill();
    }
    ctx.fillStyle = '#F2C94C';
    ctx.beginPath(); ctx.arc(fx, fy, 1.6, 0, Math.PI * 2); ctx.fill();
  }
}

/** 石径：弯曲石板路 */
function path(ctx, cx, cy, w, h) {
  ctx.fillStyle = '#E4DAC6';
  for (var i = 0; i < 6; i++) {
    var sx = cx - w / 2 + (i * w / 6) + ((i * 7) % 5);
    var sy = cy + (i * h / 6);
    ctx.beginPath(); ctx.ellipse(sx, sy, w / 7, h / 14, 0, 0, Math.PI * 2); ctx.fill();
  }
}

/** 圆形功能图标底座（图2环绕入口）：立体圆钮 + 高光 + 描边 */
function roundIcon(ctx, cx, cy, r, color, emoji) {
  ctx.fillStyle = 'rgba(60,45,30,0.2)';
  ctx.beginPath(); ctx.arc(cx, cy + 3, r, 0, Math.PI * 2); ctx.fill();
  var g = ctx.createLinearGradient(cx, cy - r, cx, cy + r);
  g.addColorStop(0, '#FFFDF6'); g.addColorStop(1, '#F0E6D2');
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = color || '#C8A882'; ctx.lineWidth = 3; ctx.stroke();
  ctx.fillStyle = color || '#8B6F47';
  ctx.beginPath(); ctx.arc(cx, cy, r * 0.66, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#FFFDF6'; ctx.font = 'bold ' + Math.round(r * 0.8) + 'px sans-serif';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(emoji || '·', cx, cy + 1);
}

/** 等级圆章（图2左上角等级徽章） */
function levelBadge(ctx, cx, cy, r, lv) {
  ctx.fillStyle = '#6F8F6A';
  ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#FFFDF6'; ctx.lineWidth = 3; ctx.stroke();
  ctx.fillStyle = '#FFFDF6'; ctx.font = 'bold ' + Math.round(r * 0.9) + 'px sans-serif';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(String(lv), cx, cy);
  ctx.font = Math.round(r * 0.32) + 'px sans-serif';
  ctx.fillText('级', cx, cy + r * 0.55);
}

module.exports = {
  roundRect: roundRect, linearGradient: linearGradient, sky: sky, hills: hills,
  ground: ground, isoBlock: isoBlock, house: house, tree: tree, person: person,
  capsule: capsule, badge: badge, wrapText: wrapText, drawBar: drawBar, depthSort: depthSort,
  sakura: sakura, waterfall: waterfall, pond: pond, flowers: flowers,
  path: path, roundIcon: roundIcon, levelBadge: levelBadge,
};

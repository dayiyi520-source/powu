/**
 * render/cache.js —— 离屏图层缓存管理器
 *
 * 静态/低频变化的图层（天空、远山、地形、房屋等）在离屏 wx.createCanvas() 上预渲染一次，
 * 主循环只做 drawImage 合成，避免每帧重复创建渐变/阴影/大量路径。
 * 尺寸或场景变化时才重建（invalidate）。
 */
var ENV = require('./env');

function createLayerCache() {
  var layers = {}; // key -> {off: {canvas,ctx,dpr}, w, h, dpr, dirty}

  /**
   * 取图层：不存在/尺寸变/dirty 时调用 drawFn(离屏ctx, w, h) 重建，返回离屏 canvas。
   * drawFn 里用逻辑坐标绘制（ctx 已 setTransform(dpr)）。
   */
  function get(key, w, h, dpr, drawFn) {
    var rec = layers[key];
    var pw = Math.round(w), ph = Math.round(h);
    if (!rec || rec.dirty || rec.w !== pw || rec.h !== ph || rec.dpr !== dpr) {
      if (!rec) rec = layers[key] = { off: null, w: 0, h: 0, dpr: 0, dirty: true };
      rec.off = ENV.createOffscreen(pw, ph, dpr);
      rec.w = pw; rec.h = ph; rec.dpr = dpr; rec.dirty = false;
      drawFn(rec.off.ctx, pw, ph);
    }
    return rec.off.canvas;
  }

  function invalidate(key) {
    if (layers[key]) layers[key].dirty = true;
  }

  function invalidateAll() {
    for (var k in layers) if (layers.hasOwnProperty(k)) layers[k].dirty = true;
  }

  /** 图层是否可用（用于首帧判断） */
  function has(key) { return !!layers[key] && !layers[key].dirty; }

  return { get: get, invalidate: invalidate, invalidateAll: invalidateAll, has: has };
}

module.exports = { createLayerCache: createLayerCache };

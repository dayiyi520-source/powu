/**
 * render/env.js —— 微信小游戏环境适配层
 *
 * 严禁 document / window / 标准浏览器事件。
 * 画布：wx.createCanvas()（主屏 + 离屏）；环境信息：wx.getWindowInfo()（带兼容回退）；
 * 图片：canvas.createImage() 加载，加载失败/未就绪时上层用程序化绘制兜底。
 */

/** 获取窗口信息（优先 getWindowInfo，回退 getSystemInfoSync） */
function getWindowInfo() {
  var w = {};
  try {
    if (typeof wx.getWindowInfo === 'function') w = wx.getWindowInfo();
    else w = wx.getSystemInfoSync();
  } catch (e) {
    w = {};
  }
  return {
    windowWidth: w.windowWidth || w.screenWidth || 375,
    windowHeight: w.windowHeight || w.screenHeight || 667,
    pixelRatio: w.pixelRatio || 1,
    safeArea: w.safeArea || null,
  };
}

/** 获取右上角胶囊按钮矩形（避让用）；拿不到返回 null */
function getCapsuleRect() {
  try {
    if (typeof wx.getMenuButtonBoundingClientRect === 'function') {
      return wx.getMenuButtonBoundingClientRect();
    }
  } catch (e) {}
  return null;
}

/** 创建离屏画布（用于静态图层缓存，尺寸按dpr放大） */
function createOffscreen(width, height, dpr) {
  var c = wx.createCanvas();
  var r = dpr || 1;
  c.width = Math.max(1, Math.round(width * r));
  c.height = Math.max(1, Math.round(height * r));
  var g = c.getContext('2d');
  g.setTransform(r, 0, 0, r, 0, 0); // 之后绘制用逻辑坐标
  return { canvas: c, ctx: g, dpr: r };
}

/**
 * 图片加载器：通过 canvas.createImage() 加载本地/远程图片。
 * - load(key, src, cb)：异步加载，成功后 cb(img)，失败/未就绪 cb(null)
 * - get(key)：取已就绪的 image，未就绪返回 null（上层走兜底绘制）
 * - 全局只创建一个 loader，避免重复请求；同一 key 只加载一次
 */
function createImageLoader(mainCanvas) {
  var store = {}; // key -> {img, ready, failed, pending, callbacks:[]}

  function load(key, src, cb) {
    var rec = store[key];
    if (!rec) rec = store[key] = { img: null, ready: false, failed: false, pending: false, callbacks: [] };
    if (cb) rec.callbacks.push(cb);
    if (rec.ready) { fire(rec, rec.img); return; }
    if (rec.failed) { fire(rec, null); return; }
    if (rec.pending) return;
    if (!src) { rec.failed = true; fire(rec, null); return; }

    rec.pending = true;
    try {
      var img = mainCanvas.createImage();
      rec.img = img;
      img.onload = function () {
        rec.ready = true; rec.pending = false;
        fire(rec, img);
      };
      img.onerror = function () {
        rec.failed = true; rec.pending = false;
        fire(rec, null);
      };
      img.src = src;
    } catch (e) {
      rec.failed = true; rec.pending = false;
      fire(rec, null);
    }
  }

  function fire(rec, img) {
    var cbs = rec.callbacks.slice();
    rec.callbacks.length = 0;
    for (var i = 0; i < cbs.length; i++) cbs[i](img);
  }

  function get(key) {
    var rec = store[key];
    return rec && rec.ready ? rec.img : null;
  }

  return { load: load, get: get, has: function (k) { return !!get(k); } };
}

/** 触摸事件绑定（唯一入口） */
function bindTouch(onStart, onMove, onEnd) {
  wx.onTouchStart(function (e) { var t = e.touches && e.touches[0]; if (t) onStart(t.clientX, t.clientY); });
  wx.onTouchMove(function (e) { var t = e.touches && e.touches[0]; if (t) onMove(t.clientX, t.clientY); });
  wx.onTouchEnd(function (e) { var t = e.changedTouches && e.changedTouches[0]; if (t) onEnd(t.clientX, t.clientY); });
}

/** 轻量反馈（不依赖 DOM） */
function vibrate() {
  try { if (wx.vibrateShort) wx.vibrateShort({ type: 'light' }); } catch (e) {}
}

module.exports = {
  getWindowInfo: getWindowInfo,
  getCapsuleRect: getCapsuleRect,
  createOffscreen: createOffscreen,
  createImageLoader: createImageLoader,
  bindTouch: bindTouch,
  vibrate: vibrate,
};

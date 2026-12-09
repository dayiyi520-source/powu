/**
 * storage.js —— 存档层（唯一碰 wx.setStorageSync / wx.getStorageSync 的文件）
 */
var KEY = 'powu_save_v4';
var NAMES_KEY = 'powu_used_names_v1'; // 已用昵称（独立 key，清游戏存档仍保留）

function load() {
  try {
    var raw = wx.getStorageSync(KEY);
    if (!raw) return null;
    return (typeof raw === 'string') ? JSON.parse(raw) : raw;
  } catch (e) { return null; }
}
function save(state) {
  try { wx.setStorageSync(KEY, JSON.stringify(state)); } catch (e) {}
}
function loadUsedNames() {
  try {
    var raw = wx.getStorageSync(NAMES_KEY);
    if (!raw) return [];
    var arr = (typeof raw === 'string') ? JSON.parse(raw) : raw;
    return Array.isArray(arr) ? arr : [];
  } catch (e) { return []; }
}
function saveUsedNames(names) {
  try { wx.setStorageSync(NAMES_KEY, JSON.stringify(names || [])); } catch (e) {}
}
function clear() {
  try { wx.removeStorageSync(KEY); wx.removeStorageSync(NAMES_KEY); } catch (e) {}
}
module.exports = { KEY: KEY, load: load, save: save, clear: clear, loadUsedNames: loadUsedNames, saveUsedNames: saveUsedNames };

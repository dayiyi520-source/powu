// 小游戏入口：微信开发者工具从这个文件开始执行
var main = require('./js/main');
if (typeof window !== 'undefined' && window.__MANUAL_START__) {
  window.__START_GAME__ = main.start;
} else {
  main.start();
}

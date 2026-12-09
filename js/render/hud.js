/**
 * render/hud.js —— HUD 与功能入口层
 *
 * 顶部全局信息（6项）主动避让右上角微信胶囊；任务栏常驻；底部标签栏 + 出售区；
 * 所有可点击元素在绘制时注册命中区域，供主控按“视觉顶层→底层逆序”检测。
 */
var CFG = require('../config');
var LOGIC = require('../logic');
var P = require('./painter');

function inRect(px, py, r) { return !!r && px >= r.x && px <= r.x + r.w && py >= r.y && py <= r.y + r.h; }

/** 计算胶囊避让后的内容右边界 */
function contentRight(L) {
  var cap = L.capsule;
  if (cap && cap.top < L.infoTop + 60) {
    return Math.min(L.W - L.pad, cap.left - 10);
  }
  return L.W - L.pad;
}

function drawButton(ctx, r, bg, fg, label, size) {
  ctx.fillStyle = bg; P.roundRect(ctx, r.x, r.y, r.w, r.h, 10); ctx.fill();
  ctx.fillStyle = fg; ctx.font = (size || 14) + 'px sans-serif';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(label, r.x + r.w / 2, r.y + r.h / 2);
}

/** 顶部全局信息 6 项：好感度 / 体力 / 领体力 / 升级 / 银元宝 / 种子（避让胶囊） */
function drawTopInfo(ctx, state, L, t, hits) {
  var C = CFG.COLORS;
  var right = contentRight(L);
  var lv = state.level || 1, inti = state.intimacy || 0;
  var curCost = lv <= 1 ? 0 : CFG.levelUpCost(lv);
  var nextCost = CFG.levelUpCost(lv + 1);
  var span = Math.max(1, nextCost - curCost);

  ctx.fillStyle = C.text; ctx.font = '12px sans-serif';
  ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
  ctx.fillText('好感度', L.pad, L.info.affinity.y + L.info.affinity.h / 2);
  var affBar = { x: L.pad + 44, y: L.info.affinity.y + 4,
    w: Math.max(40, right - 62 - (L.pad + 44)), h: L.info.affinity.h - 8 };
  affBar.w = Math.min(affBar.w, right - 62 - affBar.x);
  P.drawBar(ctx, affBar, Math.max(0, inti - curCost) / span, C.greenDark, 'Lv.' + lv + ' ' + inti + '/' + nextCost);

  // 升级按钮（胶囊化，命中注册）
  var up = L.info.upgradeBtn;
  up.x = right - up.w;
  if (LOGIC.canUpgrade(state)) drawButton(ctx, up, C.accent, C.white, '升级', 12);
  else drawButton(ctx, up, '#E0D8C8', C.textLight, '未满', 12);
  hits.push({ id: 'upgradeBtn', rect: up });

  // 体力条 + 倒计时胶囊
  ctx.fillStyle = C.text; ctx.font = '12px sans-serif'; ctx.fillText('体力', L.pad, L.info.stamina.y + L.info.stamina.h / 2);
  var st = state.stamina || 0;
  var stBar = { x: L.pad + 34, y: L.info.stamina.y + 4,
    w: Math.max(40, (right - L.pad) * 0.55 - 34), h: L.info.stamina.h - 8 };
  P.drawBar(ctx, stBar, Math.min(1, st / CFG.STAMINA_SOFT_MAX), C.brownDark, st + '/' + CFG.STAMINA_SOFT_MAX);
  if (st < CFG.STAMINA_SOFT_MAX) {
    var remain = CFG.REGEN_MS - ((Date.now() - state.lastRegen) % CFG.REGEN_MS);
    if (!(remain >= 0) || remain > CFG.REGEN_MS) remain = CFG.REGEN_MS;
    var mm = Math.floor(remain / 60000), ss = Math.floor((remain % 60000) / 1000);
    var capText = (mm < 10 ? '0' : '') + mm + ':' + (ss < 10 ? '0' : '') + ss;
    P.capsule(ctx, stBar.x + stBar.w + 6, L.info.stamina.y + 2, 52, 20, capText, '#8B6F47');
  }

  // 领体力按钮（命中注册）
  var claim = L.info.claimBtn;
  claim.x = right - claim.w;
  claim.w = Math.max(72, claim.w);
  drawButton(ctx, claim, C.brown, C.white, '领体力 +' + CFG.CLAIM_AMOUNT, 12);
  hits.push({ id: 'claimBtn', rect: claim });

  // 银元宝 / 种子（一行，胶囊徽章）
  ctx.fillStyle = C.brownDark; ctx.font = 'bold 12px sans-serif'; ctx.textAlign = 'left';
  var line = '银元宝 ' + (state.ingots || 0);
  ctx.fillText(line, L.pad, L.info.ingot.y + L.info.ingot.h / 2);
  var ix = L.pad + ctx.measureText(line).width + 14;
  if (state.seeds) {
    P.capsule(ctx, ix, L.info.ingot.y - 2, 78, 20, '种子 ' + state.seeds, '#6F8F6A');
  }
}

/** 全局任务栏（3 张卡，标注来源，角标） */
function drawTaskBar(ctx, state, L, hits) {
  var C = CFG.COLORS;
  ctx.fillStyle = C.text; ctx.font = '12px sans-serif';
  ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
  ctx.fillText('任务 · 交一单刷一单（点卡片交付）', L.pad, L.taskTitleY);

  state.tasks.forEach(function (task, i) {
    var r = L.tasks[i];
    // 卡片立体底：阴影 + 圆角 + 浅色描边
    ctx.fillStyle = 'rgba(60,45,30,0.14)';
    P.roundRect(ctx, r.x, r.y + 3, r.w, r.h, 10); ctx.fill();
    ctx.fillStyle = C.card;
    P.roundRect(ctx, r.x, r.y, r.w, r.h, 10); ctx.fill();
    ctx.strokeStyle = C.line; ctx.lineWidth = 1; ctx.stroke();

    var isMain = task.type === 'main';
    var giver = isMain ? LOGIC.familyById(task.giverId) : LOGIC.travelerById(task.giverId);
    ctx.fillStyle = giver.color;
    ctx.beginPath(); ctx.arc(r.x + 14, r.y + 14, 9, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = C.text; ctx.font = 'bold 9px sans-serif'; ctx.textAlign = 'left';
    ctx.fillText(giver.name, r.x + 26, r.y + 14);
    ctx.fillStyle = isMain ? C.greenDark : C.brownDark; ctx.font = 'bold 8px sans-serif';
    ctx.textAlign = 'right'; ctx.fillText(isMain ? '主线' : '差旅', r.x + r.w - 6, r.y + 14);

    // 任务卡不标注来源（用户要求：每个标签页独立，家页不显示采集内容）
    ctx.fillStyle = C.text; ctx.font = 'bold 12px sans-serif'; ctx.textAlign = 'left';
    ctx.fillText(task.want + ' Lv' + task.level, r.x + 7, r.y + 38);

    var has = state.board.some(function (it) {
      return it && LOGIC.isChainItem(it) && LOGIC.itemDisplayName(it) === task.want;
    });
    ctx.fillStyle = has ? C.greenDark : C.textLight; ctx.font = 'bold 9px sans-serif';
    ctx.fillText(has ? '点此交付' : '还差' + task.want, r.x + 7, r.y + r.h - 10);
    if (has) P.badge(ctx, r.x + r.w - 9, r.y + r.h - 9, 4); // 红点角标

    hits.push({ id: 'task:' + i, rect: r, data: { taskId: task.id } });
  });
}

/** 出售区：棋盘下方 40px 空白带（标签栏之上，互不重叠） */
function drawSellZone(ctx, L, dragging, hits) {
  var s = L.field.sellZone;
  ctx.fillStyle = dragging ? '#E4D2B8' : '#F0ECE0';
  P.roundRect(ctx, s.x, s.y, s.w, s.h, 8); ctx.fill();
  ctx.strokeStyle = dragging ? '#8B6F47' : C_LINE; ctx.lineWidth = dragging ? 2 : 1; ctx.stroke();
  ctx.fillStyle = C_BROWN; ctx.font = '12px sans-serif';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(dragging ? '松手出售 · +1 银元宝' : '出售区 · 拖到这里 +1 银元宝', s.x + s.w / 2, s.y + s.h / 2);
  hits.push({ id: 'sellZone', rect: s, lowPriority: true }); // 低优先级：标签栏之上独立
}
var C_LINE = '#E4DCCB';
var C_BROWN = '#8B6F47';

/** 是否有可交付任务（供采集标签感叹号提示） */
function hasDeliverable(state) {
  return state.tasks.some(function (task) {
    return state.board.some(function (it) {
      return it && LOGIC.isChainItem(it) && LOGIC.itemDisplayName(it) === task.want;
    });
  });
}

/** 底部标签栏（命中注册，视觉上在出售区之下但几何不重叠）
 *  有可交付任务时，在「采集」标签右上角画感叹号角标。 */
/** 卡通标签图案：家=小房子，采集=野菜篮（程序化绘制，不依赖 emoji 字体） */
function drawTabIcon(ctx, key, cx, cy, color) {
  ctx.save();
  if (key === 'home') {
    // 小房子：屋顶 + 墙 + 门
    ctx.fillStyle = color;
    ctx.beginPath(); ctx.moveTo(cx - 11, cy - 2); ctx.lineTo(cx, cy - 11); ctx.lineTo(cx + 11, cy - 2); ctx.closePath(); ctx.fill();
    ctx.fillStyle = color; P.roundRect(ctx, cx - 8, cy - 2, 16, 11, 2); ctx.fill();
    ctx.fillStyle = '#FFFDF6'; P.roundRect(ctx, cx - 2.5, cy + 2, 5, 7, 1); ctx.fill();
  } else {
    // 野菜篮：篮身 + 提手 + 菜叶
    ctx.fillStyle = color;
    ctx.beginPath(); ctx.ellipse(cx, cy + 5, 9, 6, 0, 0, Math.PI); ctx.fill();
    ctx.strokeStyle = color; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(cx, cy + 2, 7, Math.PI, 0); ctx.stroke();
    ctx.fillStyle = '#8FBF85';
    ctx.beginPath(); ctx.ellipse(cx - 3, cy - 4, 4, 3, -0.4, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(cx + 4, cy - 5, 4, 3, 0.4, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
}

function drawTabBar(ctx, state, L, hits) {
  var C = CFG.COLORS;
  ctx.fillStyle = C.card; P.roundRect(ctx, L.tabBar.x, L.tabBar.y, L.tabBar.w, L.tabBar.h, 12); ctx.fill();
  var pending = hasDeliverable(state);
  L.tabBar.tabs.forEach(function (t) {
    var active = state.scene === t.key;
    if (active) { ctx.fillStyle = C.greenDark; P.roundRect(ctx, t.x, t.y, t.w, t.h, 8); ctx.fill(); }
    var fg = active ? C.white : C.greenDark;
    var showBang = (t.key === 'field' && pending);
    var cy = t.y + t.h / 2;
    // 卡通图案 + 文字，整体居中；感叹号时略左移
    var shift = showBang ? 10 : 0;
    drawTabIcon(ctx, t.key, t.x + t.w / 2 - 26 - shift, cy, fg);
    ctx.fillStyle = fg;
    ctx.font = 'bold 14px sans-serif'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    ctx.fillText(t.label, t.x + t.w / 2 - 12 - shift, cy);
    if (showBang) {
      P.badge(ctx, t.x + t.w / 2 + 30, t.y + 10, 7); // 红底角标
      ctx.fillStyle = C.white; ctx.font = 'bold 10px sans-serif';
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText('!', t.x + t.w / 2 + 30, t.y + 10);
    }
    hits.push({ id: 'tab:' + t.key, rect: t, data: { scene: t.key } });
  });
}

/** 家页功能入口：图2风格环绕圆形图标（带倒计时胶囊 + 红点角标）+ 剧情/庄户
 *  这些是占位入口，点击给轻提示；正式功能在后续阶段接入。 */
function drawHomeEntries(ctx, state, L, t, hits) {
  var C = CFG.COLORS;
  var s = L.home.scene;
  var r = Math.max(18, Math.min(28, s.w * 0.075)); // 图标半径随屏宽自适应

  // 四周环绕入口（图2布局）：左侧3个 + 右侧3个
  var entries = [
    { id: 'game', label: '玩法', emoji: '玩', color: '#D98A7A', x: s.x + r + 6, y: s.y + s.h * 0.16, cd: '17时26分', dot: true },
    { id: 'feast', label: '宴席', emoji: '宴', color: '#E0A25C', x: s.x + r + 6, y: s.y + s.h * 0.32, cd: '2时26分', dot: false },
    { id: 'trade', label: '游商', emoji: '商', color: '#8B6F47', x: s.x + r + 6, y: s.y + s.h * 0.48, cd: '3天16时', dot: true },
    { id: 'gift', label: '好礼', emoji: '礼', color: '#C99A8A', x: s.x + s.w - r - 6, y: s.y + s.h * 0.16, cd: '27时14分', dot: true },
    { id: 'build', label: '营造', emoji: '建', color: '#9FB8A0', x: s.x + s.w - r - 6, y: s.y + s.h * 0.32, cd: '3天16时', dot: false },
    { id: 'daily', label: '日常', emoji: '日', color: '#7FA8C8', x: s.x + s.w - r - 6, y: s.y + s.h * 0.48, cd: '16时26分', dot: true },
  ];
  entries.forEach(function (e) {
    P.roundIcon(ctx, e.x, e.y, r, e.color, e.emoji);
    // 倒计时胶囊（图2每个图标下方的时间条）
    P.capsule(ctx, e.x - r * 0.95, e.y + r + 3, r * 1.9, 14, e.cd, '#8B6F47');
    // 红点角标
    if (e.dot) P.badge(ctx, e.x + r * 0.82, e.y - r * 0.82, Math.max(5, r * 0.22));
    hits.push({ id: 'entry:' + e.id, rect: { x: e.x - r, y: e.y - r, w: r * 2, h: r * 2 }, data: { label: e.label } });
  });

  // 底部原本的剧情 / 庄户入口保留（图2底部功能条）
  drawButton(ctx, L.home.storyBtn, C.green, C.text, '剧情', 13);
  hits.push({ id: 'storyBtn', rect: L.home.storyBtn });
  if (state.level2Shown) {
    drawButton(ctx, L.home.villageBtn, C.line, C.textLight, '庄户（即将开放）', 11);
    hits.push({ id: 'villageBtn', rect: L.home.villageBtn });
  }
}

module.exports = {
  inRect: inRect, contentRight: contentRight, drawButton: drawButton,
  hasDeliverable: hasDeliverable,
  drawTopInfo: drawTopInfo, drawTaskBar: drawTaskBar,
  drawSellZone: drawSellZone, drawTabBar: drawTabBar, drawHomeEntries: drawHomeEntries,
};

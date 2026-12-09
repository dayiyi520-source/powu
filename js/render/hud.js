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

/** 顶部全局信息（紧凑双行古风木韵勋章条：首行避让胶囊，次行体力与元宝种子） */
function drawTopInfo(ctx, state, L, t, hits, cache, dpr) {
  var C = CFG.COLORS;
  var info = L.info;
  var lv = state.level || 1, inti = state.intimacy || 0;
  var curCost = lv <= 1 ? 0 : CFG.levelUpCost(lv);
  var nextCost = CFG.levelUpCost(lv + 1);
  var span = Math.max(1, nextCost - curCost);
  var affRatio = Math.max(0, Math.min(1, (inti - curCost) / span));

  // ---- Row 1: 家门等级圆徽章 + 好感度条 + 升级按钮（与右上角胶囊平齐） ----
  var r1x = info.affinity.x, r1y = info.row1Y, r1h = info.row1H;
  var r1w = Math.max(120, info.row1Right - r1x);

  // 离屏缓存Row1木框胶囊底
  if (cache) {
    var row1Bg = cache.get('hud_r1_' + r1w + 'x' + r1h, r1w + 6, r1h + 6, dpr || 1, function (c) {
      P.woodFrame(c, 0, 0, r1w, r1h, 15, {
        borderW: 3.5,
        innerFill: 'rgba(252,248,239,0.93)',
        brassCorners: false,
      });
    });
    ctx.drawImage(row1Bg, r1x, r1y, r1w + 6, r1h + 6);
  }

  // 左侧翠玉等级圆章
  var badgeR = r1h * 0.52;
  var bx = r1x + badgeR - 1, by = r1y + r1h / 2;
  ctx.save();
  ctx.fillStyle = '#4A7C59';
  ctx.beginPath(); ctx.arc(bx, by, badgeR, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#E5BE6A'; ctx.lineWidth = 1.8; ctx.stroke();
  ctx.fillStyle = '#FFFDF6';
  ctx.font = 'bold 10px sans-serif';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(lv + '级', bx, by + 0.5);
  ctx.restore();

  // 好感度进度条
  var up = info.upgradeBtn;
  var affX = bx + badgeR + 6;
  var affW = Math.max(48, up.x - affX - 6);
  P.drawBar(ctx, { x: affX, y: r1y + 6, w: affW, h: r1h - 12 }, affRatio, '#558E63', '好感 ' + inti + '/' + nextCost);

  // 升级 / 未满雕刻按钮
  if (LOGIC.canUpgrade(state)) {
    P.woodButton(ctx, up, '#D35444', '#A83226', '#611912', C.white, '升级', 11);
  } else {
    P.woodButton(ctx, up, '#EAE0CF', '#D5C7B0', '#A89476', '#6E5A44', '未满', 10.5);
  }
  hits.push({ id: 'upgradeBtn', rect: up });

  // ---- Row 2: 体力槽 + 领体力按钮 | 银元宝 + 种子 ----
  var r2y = info.row2Y, r2h = info.row2H;
  var stR = info.stamina;
  var stW = Math.round(stR.w);

  // 左侧体力木框条
  if (cache) {
    var stBg = cache.get('hud_st_' + stW + 'x' + r2h, stW + 6, r2h + 6, dpr || 1, function (c) {
      P.woodFrame(c, 0, 0, stW, r2h, 14, {
        borderW: 3,
        innerFill: 'rgba(252,248,239,0.93)',
        brassCorners: false,
      });
    });
    ctx.drawImage(stBg, stR.x, r2y, stW + 6, r2h + 6);
  }

  // 体力图标
  P.drawStaminaIcon(ctx, stR.x + 15, r2y + r2h / 2, 0.9);
  var st = state.stamina || 0;
  var claim = info.claimBtn;
  var stBarX = stR.x + 26;
  var stBarW = Math.max(44, claim.x - stBarX - 5);
  P.drawBar(ctx, { x: stBarX, y: r2y + 6, w: stBarW, h: r2h - 12 }, Math.min(1, st / CFG.STAMINA_SOFT_MAX), '#B57D43', st + '/' + CFG.STAMINA_SOFT_MAX);

  // 倒计时小气泡（若体力未满，浮在体力条下方边缘）
  if (st < CFG.STAMINA_SOFT_MAX) {
    var remain = CFG.REGEN_MS - ((Date.now() - state.lastRegen) % CFG.REGEN_MS);
    if (!(remain >= 0) || remain > CFG.REGEN_MS) remain = CFG.REGEN_MS;
    var mm = Math.floor(remain / 60000), ss = Math.floor((remain % 60000) / 1000);
    var capText = (mm < 10 ? '0' : '') + mm + ':' + (ss < 10 ? '0' : '') + ss;
    P.capsule(ctx, stBarX, r2y + r2h + 2, 42, 14, capText, '#7A512D');
  }

  // 领体力雕刻小按钮
  P.woodButton(ctx, claim, '#9E7346', '#7A542F', '#4A2F15', C.white, '领+' + CFG.CLAIM_AMOUNT, 10.5);
  hits.push({ id: 'claimBtn', rect: claim });

  // 右侧银元宝 + 种子木框条
  var ingR = info.ingot;
  var ingW = Math.round(ingR.w);
  if (cache) {
    var ingBg = cache.get('hud_ing_' + ingW + 'x' + r2h, ingW + 6, r2h + 6, dpr || 1, function (c) {
      P.woodFrame(c, 0, 0, ingW, r2h, 14, {
        borderW: 3,
        innerFill: 'rgba(252,248,239,0.93)',
        brassCorners: false,
      });
    });
    ctx.drawImage(ingBg, ingR.x, r2y, ingW + 6, r2h + 6);
  }

  // 绘制元宝图标与数值
  var hasSeeds = !!state.seeds;
  P.drawIngotIcon(ctx, ingR.x + 17, r2y + r2h / 2, 0.85);
  ctx.fillStyle = '#4A3420';
  ctx.font = 'bold 12px sans-serif';
  ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
  ctx.fillText(String(state.ingots || 0), ingR.x + 30, r2y + r2h / 2 + 0.5);

  if (hasSeeds) {
    var sx = ingR.x + ingW * 0.52;
    P.drawSeedIcon(ctx, sx, r2y + r2h / 2, 0.9);
    ctx.fillStyle = '#2E6B40';
    ctx.fillText(String(state.seeds), sx + 10, r2y + r2h / 2 + 0.5);
  }
}

/** 全局任务栏（3 张卡，标注来源，角标） */
function drawTaskBar(ctx, state, L, hits) {
  var C = CFG.COLORS;
  // 任务栏标题加半透明浅底条保证对比度
  ctx.fillStyle = 'rgba(252,248,240,0.82)';
  P.roundRect(ctx, L.pad - 4, L.taskTitleY - 10, 210, 20, 6); ctx.fill();
  ctx.fillStyle = '#4A3B2C'; ctx.font = 'bold 11px sans-serif';
  ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
  ctx.fillText('任务栏 · 交一单刷一单（点卡片交付）', L.pad + 2, L.taskTitleY);

  state.tasks.forEach(function (task, i) {
    var r = L.tasks[i];
    var has = state.board.some(function (it) {
      return it && LOGIC.isChainItem(it) && LOGIC.itemDisplayName(it) === task.want;
    });

    // 卡片立体底：可交付时淡翠绿高亮
    ctx.fillStyle = 'rgba(50,40,30,0.16)';
    P.roundRect(ctx, r.x, r.y + 3, r.w, r.h, 11); ctx.fill();
    ctx.fillStyle = has ? '#F1F8F3' : 'rgba(252,249,242,0.94)';
    P.roundRect(ctx, r.x, r.y, r.w, r.h, 11); ctx.fill();
    ctx.strokeStyle = has ? '#4A7C59' : '#D8CEBE'; ctx.lineWidth = has ? 1.8 : 1; ctx.stroke();

    var isMain = task.type === 'main';
    var giver = isMain ? LOGIC.familyById(task.giverId) : LOGIC.travelerById(task.giverId);

    // 迷你头像圆徽章
    ctx.fillStyle = giver.color;
    ctx.beginPath(); ctx.arc(r.x + 15, r.y + 16, 9, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#FFFDF6'; ctx.lineWidth = 1.2; ctx.stroke();
    ctx.fillStyle = '#FFFDF6'; ctx.font = 'bold 9px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText(giver.name.slice(0, 1), r.x + 15, r.y + 16.5);

    ctx.fillStyle = C.text; ctx.font = 'bold 10px sans-serif'; ctx.textAlign = 'left';
    ctx.fillText(giver.name, r.x + 28, r.y + 16);
    ctx.fillStyle = isMain ? '#4A7C59' : '#8B5A2B'; ctx.font = 'bold 8px sans-serif';
    ctx.textAlign = 'right'; ctx.fillText(isMain ? '家人' : '访客', r.x + r.w - 7, r.y + 16);

    // 需求物品名称
    ctx.fillStyle = '#3E2F20'; ctx.font = 'bold 12px sans-serif'; ctx.textAlign = 'left';
    ctx.fillText(task.want + ' ' + task.level + '阶', r.x + 8, r.y + 43);

    // 底部交付按钮感标签
    if (has) {
      ctx.fillStyle = '#4A7C59';
      P.roundRect(ctx, r.x + 7, r.y + r.h - 23, r.w - 14, 17, 5); ctx.fill();
      ctx.fillStyle = '#FFFDF6'; ctx.font = 'bold 9px sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('点此交付', r.x + r.w / 2, r.y + r.h - 14.5);
      P.badge(ctx, r.x + r.w - 6, r.y + 6, 4.5);
    } else {
      ctx.fillStyle = '#8C7D6B'; ctx.font = '10px sans-serif'; ctx.textAlign = 'left';
      ctx.fillText('缺 ' + task.want, r.x + 8, r.y + r.h - 13);
    }

    hits.push({ id: 'task:' + i, rect: r, data: { taskId: task.id } });
  });
}

/** 出售区：棋盘下方 40px 空白带（标签栏之上，互不重叠） */
function drawSellZone(ctx, L, dragging, hits) {
  var s = L.field.sellZone;
  ctx.fillStyle = dragging ? '#6E4726' : '#7A512D';
  P.roundRect(ctx, s.x - 1, s.y - 1, s.w + 2, s.h + 2, 11); ctx.fill();
  ctx.fillStyle = dragging ? 'rgba(236,214,180,0.96)' : 'rgba(250,245,233,0.94)';
  P.roundRect(ctx, s.x + 3, s.y + 3, s.w - 6, s.h - 6, 8); ctx.fill();
  ctx.strokeStyle = dragging ? '#B88446' : '#D4C3A3'; ctx.lineWidth = dragging ? 1.6 : 1; ctx.stroke();
  ctx.fillStyle = dragging ? '#6E4720' : '#7A512D'; ctx.font = 'bold 12px sans-serif';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(dragging ? '松手即可出售 · +1 银元宝' : '出售区 · 拖至此处换取 +1 银元宝', s.x + s.w / 2, s.y + s.h / 2);
  hits.push({ id: 'sellZone', rect: s, lowPriority: true });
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
/** 精致多色卡通标签图案：家=岭南青瓦小院，采集=满载鲜蔬竹篮 */
function drawTabIcon(ctx, key, cx, cy, active) {
  ctx.save();
  if (key === 'home') {
    // 屋檐 + 墙体 + 暖灯门
    ctx.fillStyle = active ? '#FCE8BA' : '#8B6239';
    P.roundRect(ctx, cx - 8, cy - 2, 16, 10, 2); ctx.fill();
    ctx.fillStyle = active ? '#FFFDF6' : '#588157';
    ctx.beginPath();
    ctx.moveTo(cx - 11.5, cy - 1); ctx.lineTo(cx, cy - 10.5); ctx.lineTo(cx + 11.5, cy - 1);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = active ? '#4A7C59' : '#FFFDF6';
    P.roundRect(ctx, cx - 2.5, cy + 1.5, 5, 6.5, 1); ctx.fill();
  } else {
    // 满载绿叶菜的编织竹篮
    ctx.fillStyle = active ? '#A3E4A8' : '#58945C';
    ctx.beginPath(); ctx.ellipse(cx - 3.5, cy - 3.5, 4.5, 3, -0.4, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(cx + 3.5, cy - 4, 4.5, 3, 0.4, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(cx, cy - 5, 3.5, 2.8, 0, 0, Math.PI * 2); ctx.fill();
    // 提手
    ctx.strokeStyle = active ? '#FCE8BA' : '#7A512D'; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.arc(cx, cy + 0.5, 7, Math.PI, 0); ctx.stroke();
    // 竹篮身
    ctx.fillStyle = active ? '#F5D49B' : '#B5844C';
    ctx.beginPath(); ctx.ellipse(cx, cy + 1, 9.5, 7, 0, 0, Math.PI); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = active ? '#8B5A2B' : '#6E4726'; ctx.lineWidth = 1; ctx.stroke();
  }
  ctx.restore();
}

function drawTabBar(ctx, state, L, hits, cache, dpr) {
  var C = CFG.COLORS;
  var tw = Math.round(L.tabBar.w), th = Math.round(L.tabBar.h);
  if (cache) {
    var tabBg = cache.get('hud_tab_wood_' + tw + 'x' + th, tw + 6, th + 8, dpr || 1, function (c) {
      P.woodFrame(c, 0, 0, tw, th, 14, {
        borderW: 5,
        innerFill: 'rgba(252,248,239,0.96)',
        brassCorners: true,
      });
    });
    ctx.drawImage(tabBg, L.tabBar.x, L.tabBar.y, tw + 6, th + 8);
  } else {
    P.woodFrame(ctx, L.tabBar.x, L.tabBar.y, tw, th, 14, { borderW: 5, innerFill: 'rgba(252,248,239,0.96)' });
  }

  var pending = hasDeliverable(state);
  L.tabBar.tabs.forEach(function (t) {
    var active = state.scene === t.key;
    var padTab = { x: t.x + 2, y: t.y + 1, w: t.w - 4, h: t.h - 2 };
    if (active) {
      P.woodButton(ctx, padTab, '#5E926E', '#3E6B4C', '#294A33', '#FFFDF6', '', 13);
    }
    var fg = active ? '#FFFDF6' : '#4A7C59';
    var showBang = (t.key === 'field' && pending);
    var cy = t.y + t.h / 2;

    ctx.font = 'bold 13px sans-serif';
    var labelW = ctx.measureText(t.label).width;
    var iconSpace = 24;
    var totalW = iconSpace + labelW;
    var startX = t.x + (t.w - totalW) / 2 - (showBang ? 6 : 0);

    drawTabIcon(ctx, t.key, startX + 10, cy, active);
    ctx.fillStyle = fg;
    ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    ctx.fillText(t.label, startX + iconSpace, cy);

    if (showBang) {
      var bx = Math.min(t.x + t.w - 12, startX + totalW + 10);
      P.badge(ctx, bx, t.y + 10, 7);
      ctx.fillStyle = C.white; ctx.font = 'bold 10px sans-serif';
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText('!', bx, t.y + 10);
    }
    hits.push({ id: 'tab:' + t.key, rect: t, data: { scene: t.key } });
  });
}

/** 家页功能入口：定制矢量古风圆形徽章（含标签缎带+不溢出倒计时+红点）与底栏剧情按钮 */
function drawHomeEntries(ctx, state, L, t, hits) {
  var s = L.home.scene;
  var r = Math.max(18, Math.min(22, Math.round(s.w * 0.062))); // 精巧徽章尺寸，留出中央大片风景
  var leftX = s.x + r + 8;
  var rightX = s.x + s.w - r - 8;

  var entries = [
    { id: 'game', label: '玩法', x: leftX, y: s.y + s.h * 0.14, cd: '17时26分', dot: true },
    { id: 'feast', label: '宴席', x: leftX, y: s.y + s.h * 0.30, cd: '2时26分', dot: false },
    { id: 'trade', label: '游商', x: leftX, y: s.y + s.h * 0.46, cd: '3天16时', dot: true },
    { id: 'gift', label: '好礼', x: rightX, y: s.y + s.h * 0.14, cd: '27时14分', dot: true },
    { id: 'build', label: '营造', x: rightX, y: s.y + s.h * 0.30, cd: '3天16时', dot: false },
    { id: 'daily', label: '日常', x: rightX, y: s.y + s.h * 0.46, cd: '16时26分', dot: true },
  ];
  entries.forEach(function (e) {
    P.drawEntryIcon(ctx, e.id, e.x, e.y, r, e.cd, e.label, e.dot);
    hits.push({ id: 'entry:' + e.id, rect: { x: e.x - r - 6, y: e.y - r - 4, w: (r + 6) * 2, h: r * 2 + 22 }, data: { label: e.label } });
  });

  // 底部开篇剧情雕刻木牌按钮（矢量古风卷轴图标，告别模糊emoji）
  var sb = L.home.storyBtn;
  P.woodButton(ctx, sb, '#649672', '#437352', '#264731', '#FFFDF6', '', 12);
  P.drawScrollIcon(ctx, sb.x + 26, sb.y + sb.h / 2, 0.95);
  ctx.fillStyle = '#FFFDF6';
  ctx.font = 'bold 12.5px sans-serif';
  ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
  ctx.fillText('开篇剧情', sb.x + 41, sb.y + sb.h / 2 + 0.5);
  hits.push({ id: 'storyBtn', rect: sb });

  if (state.level2Shown) {
    var vb = L.home.villageBtn;
    P.woodButton(ctx, vb, '#EFE6D5', '#DFD3BC', '#8B6F47', '#5A4634', '', 11);
    P.drawHutIcon(ctx, vb.x + 17, vb.y + vb.h / 2, 0.85);
    ctx.fillStyle = '#5A4634';
    ctx.font = 'bold 11px sans-serif';
    ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    ctx.fillText('庄户(将开放)', vb.x + 30, vb.y + vb.h / 2 + 0.5);
    hits.push({ id: 'villageBtn', rect: vb });
  }
}

module.exports = {
  inRect: inRect, contentRight: contentRight, drawButton: drawButton,
  hasDeliverable: hasDeliverable,
  drawTopInfo: drawTopInfo, drawTaskBar: drawTaskBar,
  drawSellZone: drawSellZone, drawTabBar: drawTabBar, drawHomeEntries: drawHomeEntries,
};

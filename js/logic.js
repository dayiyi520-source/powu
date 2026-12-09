/**
 * logic.js —— 纯逻辑层
 * 不调用 wx.*、不碰 canvas、不读写存档；时间一律通过 nowMs 传入。
 * 场景：home（家门）/ field（采集棋盘）；切场景只改 scene，绝不重建数据。
 */
const CFG = require('./config');

// ---------- 工具 ----------
function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const t = a[i]; a[i] = a[j]; a[j] = t;
  }
  return a;
}
function dateKey(ms) {
  const d = new Date(ms);
  return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate();
}
function itemDisplayName(it) { return it ? CFG.itemName(it.chain, it.level) : ''; }
function isChainItem(it) { return !!it && it.chain !== undefined && it.level !== undefined; }
function recipeOf(name) {
  const hit = CFG.findByName(name);
  if (!hit || hit.level <= 1) return [];
  return [CFG.itemName(hit.chain, hit.level - 1)];
}
function familyById(id) { return CFG.FAMILY.find(f => f.id === id) || CFG.FAMILY[0]; }
function travelerById(id) { return CFG.TRAVELERS.find(t => t.id === id) || CFG.TRAVELERS[0]; }

function randomBasic() { return { chain: Math.floor(Math.random() * CFG.CHAINS.length), level: 1 }; }

/** 补货：随机挑 1 个空格补 1 个 1 级基础物，免费；始终只刷 1 级 */
function refillBoard(state) {
  if (state.phase !== 'game') return { state: state, filled: 0 };
  const empties = [];
  state.board.forEach((v, i) => { if (!v) empties.push(i); });
  if (empties.length === 0) return { state: state, filled: 0 };
  const board = state.board.slice();
  board[empties[Math.floor(Math.random() * empties.length)]] = randomBasic();
  return { state: Object.assign({}, state, { board: board }), filled: 1 };
}

/** 保底：棋盘物品 < min 时免费补到 min（旧档急救） */
function ensurePlayableCount(state, min) {
  if (state.phase !== 'game' || !state.board) return state;
  const target = min || 10;
  const cur = state.board.filter(v => !!v).length;
  if (cur >= target) return state;
  const board = state.board.slice();
  const empties = [];
  board.forEach((v, i) => { if (!v) empties.push(i); });
  const need = Math.min(empties.length, target - cur);
  for (let i = 0; i < need; i++) {
    const pick = Math.floor(Math.random() * empties.length);
    board[empties[pick]] = randomBasic();
    empties.splice(pick, 1);
  }
  return Object.assign({}, state, { board: board });
}

/** 按阶梯概率抽订单等级：2级40%/3级30%/4级20%/5级10%，再钳制到上限 */
function rollOrderLevel(cap) {
  const r = Math.random();
  let lv = 2;
  if (r < 0.40) lv = 2;
  else if (r < 0.70) lv = 3;
  else if (r < 0.90) lv = 4;
  else lv = 5;
  return Math.min(lv, Math.max(2, cap || 2));
}

/**
 * 生成新任务：主线(家人订单)给好感度 / 差旅链(路人游商官差)给银元宝。
 * 破屋阶段来源都标「棋盘」；等级按阶梯；优先棋盘已有物品。
 */
function newTask(state, excludeWants) {
  const cap = Math.min(CFG.MAX_LEVEL, state.orderLevel || 2);
  const level = rollOrderLevel(cap);
  const exclude = excludeWants || [];
  const onBoard = [];
  (state.board || []).forEach(it => {
    if (isChainItem(it) && it.level >= 2) onBoard.push(itemDisplayName(it));
  });
  const pool = onBoard.filter(n => exclude.indexOf(n) < 0);
  let want;
  if (pool.length > 0 && Math.random() < 0.6) {
    want = pool[Math.floor(Math.random() * pool.length)];
  } else {
    let c = Math.floor(Math.random() * CFG.CHAINS.length);
    let tries = 0;
    const target = CFG.itemName(c, level);
    while (exclude.indexOf(target) >= 0 && tries < 8) {
      c = Math.floor(Math.random() * CFG.CHAINS.length);
      tries++;
    }
    want = CFG.itemName(c, level);
  }

  // 约 2/3 主线、1/3 差旅链
  const type = Math.random() < 0.66 ? 'main' : 'travel';
  const giver = type === 'main'
    ? CFG.FAMILY[(state.nextFamilyIndex || 0) % CFG.FAMILY.length]
    : CFG.TRAVELERS[(state.nextTravelerIndex || 0) % CFG.TRAVELERS.length];
  return {
    id: 'o' + (state.nextOrderId || 0),
    type: type,
    giverId: giver.id,
    giverName: giver.name,
    want: want,
    level: (CFG.findByName(want) || { level: level }).level,
    source: '棋盘', // 破屋阶段全部棋盘来源
  };
}

// ---------- 开局 ----------
function createTitleState(nowMs) {
  return {
    version: 4, phase: 'title', gender: null, name: '',
    scene: 'home', board: [], tasks: [],
    stamina: CFG.STAMINA_SOFT_MAX, lastRegen: nowMs,
    intimacy: 0, level: 1, level2Shown: false, ingots: 0, seeds: 0,
    orderLevel: 2, nextOrderId: 0, nextFamilyIndex: 0, nextTravelerIndex: 0,
    totalOrders: 0, claimCount: 0, claimDate: '', usedNames: [],
  };
}
function isNameUsed(name, usedNames) { return (usedNames || []).indexOf(name) >= 0; }
function makeUniqueNickname(usedNames) {
  const used = usedNames || [];
  for (let i = 0; i < 100; i++) {
    const n = CFG.randomNickname();
    if (used.indexOf(n) < 0) return n;
  }
  return CFG.randomNickname() + String(Date.now()).slice(-3);
}

/** 开局：棋盘 10 个基础物 + 3 张任务卡；默认停在「家」页 */
function createInitialState(gender, name, nowMs, usedNames) {
  const board = new Array(CFG.BOARD_SIZE * CFG.BOARD_SIZE).fill(null);
  shuffle(board.map((_, i) => i)).slice(0, CFG.INITIAL_ITEMS).forEach(i => { board[i] = randomBasic(); });
  const used = (usedNames || []).slice();
  if (used.indexOf(name) < 0) used.push(name);

  const state = {
    version: 4, phase: 'game', gender: gender, name: name,
    scene: 'home', board: board, tasks: [], usedNames: used,
    stamina: CFG.STAMINA_SOFT_MAX, lastRegen: nowMs,
    intimacy: 0, level: 1, level2Shown: false, ingots: 0, seeds: 0,
    orderLevel: 2, nextOrderId: 0, nextFamilyIndex: 0, nextTravelerIndex: 0,
    totalOrders: 0, claimCount: 0, claimDate: dateKey(nowMs),
  };
  const tasks = [];
  for (let i = 0; i < 3; i++) {
    tasks.push(newTask(state, tasks.map(t => t.want)));
    state.nextOrderId += 1;
    state.nextFamilyIndex += 1;
    state.nextTravelerIndex += 1;
  }
  state.tasks = tasks;
  return state;
}

/** 存档迁移：兼容旧档，补齐字段；切页相关只保留 scene */
function migrateSave(state) {
  if (!state || state.version !== 4) return state;
  let next = Object.assign({}, state);
  if (!Array.isArray(next.board)) next.board = new Array(CFG.BOARD_SIZE * CFG.BOARD_SIZE).fill(null);
  const CELLS = CFG.BOARD_SIZE * CFG.BOARD_SIZE;
  const board = new Array(CELLS).fill(null);
  for (let i = 0; i < CELLS; i++) {
    const it = next.board[i];
    if (it && Number.isInteger(it.chain) && Number.isInteger(it.level) &&
        it.chain >= 0 && it.chain < CFG.CHAINS.length && it.level >= 1 && it.level <= CFG.MAX_LEVEL) {
      board[i] = { chain: it.chain, level: it.level };
    }
  }
  next.board = board;
  if (!Array.isArray(next.tasks) || next.tasks.length !== 3) {
    const tmp = Object.assign({}, next);
    const fresh = [];
    for (let i = 0; i < 3; i++) {
      fresh.push(newTask(tmp, fresh.map(t => t.want)));
      tmp.nextOrderId += 1; tmp.nextFamilyIndex += 1; tmp.nextTravelerIndex += 1;
    }
    next.tasks = fresh; next.nextOrderId = tmp.nextOrderId;
    next.nextFamilyIndex = tmp.nextFamilyIndex; next.nextTravelerIndex = tmp.nextTravelerIndex;
  }
  if (!next.scene) next.scene = 'home';
  if (next.intimacy === undefined) next.intimacy = 0;
  if (next.level === undefined) next.level = 1;
  if (next.level2Shown === undefined) next.level2Shown = next.level >= 2;
  if (next.orderLevel === undefined) next.orderLevel = 2;
  if (next.ingots === undefined) next.ingots = 0;
  if (next.seeds === undefined) next.seeds = 0;
  if (!Array.isArray(next.usedNames)) next.usedNames = next.name ? [next.name] : [];
  if (next.nextOrderId === undefined) next.nextOrderId = 100;
  if (next.nextFamilyIndex === undefined) next.nextFamilyIndex = 0;
  if (next.nextTravelerIndex === undefined) next.nextTravelerIndex = 0;
  if (next.totalOrders === undefined) next.totalOrders = 0;
  return next;
}

/** 切场景：只改渲染目标，绝不动棋盘/任务/数值 */
function setScene(state, scene) {
  if (['home', 'field'].indexOf(scene) < 0) return state;
  return Object.assign({}, state, { scene: scene });
}

// ---------- 棋盘操作 ----------
/** 合成：同名同级耗 1 体力，补 1 格免费 */
function merge(state, from, to) {
  if (state.phase !== 'game') return { state: state, ok: false };
  if (from === to || from < 0 || to < 0 || from >= state.board.length || to >= state.board.length) return { state: state, ok: false };
  if (state.stamina < CFG.MERGE_COST) return { state: state, ok: false, reason: '体力不足，等一会儿或点「领体力」' };
  const a = state.board[from], b = state.board[to];
  if (!a || !b) return { state: state, ok: false };
  if (itemDisplayName(a) !== itemDisplayName(b) || a.level !== b.level) {
    return { state: state, ok: false, reason: '只能把同名、同数字的物品合在一起' };
  }
  if (a.level >= CFG.MAX_LEVEL) return { state: state, ok: false, reason: '已经是最高级了' };
  const board = state.board.slice();
  board[from] = null;
  board[to] = { chain: a.chain, level: a.level + 1 };
  const merged = Object.assign({}, state, { board: board, stamina: state.stamina - CFG.MERGE_COST });
  const refill = refillBoard(merged);
  return { state: refill.state, ok: true, text: '合成：' + CFG.itemName(a.chain, a.level + 1) };
}

/** 出售：拖到出售区，得 1 银元宝，补 1 格 */
function sellItem(state, idx) {
  if (state.phase !== 'game') return { state: state, ok: false };
  if (idx < 0 || idx >= state.board.length || !state.board[idx]) return { state: state, ok: false, reason: '这里没有东西' };
  const name = itemDisplayName(state.board[idx]);
  const board = state.board.slice();
  board[idx] = null;
  const refill = refillBoard(Object.assign({}, state, { board: board }));
  return {
    state: Object.assign({}, refill.state, { ingots: (state.ingots || 0) + CFG.SELL_INGOT }),
    ok: true,
    text: '出售「' + name + '」· 银元宝 +' + CFG.SELL_INGOT + (refill.filled ? '，空位补了 1 个新道具' : ''),
  };
}

// ---------- 交付（点击任务卡） ----------
/** 按任务来源「棋盘」检查并交付；主线给好感度，差旅给银元宝 */
function deliverTask(state, taskId) {
  if (state.phase !== 'game') return { state: state, ok: false };
  const idx = state.tasks.findIndex(t => t.id === taskId);
  if (idx < 0) return { state: state, ok: false };
  const task = state.tasks[idx];
  if (task.source !== '棋盘') {
    return { state: state, ok: false, reason: '还差 ' + task.want + '，去仓库-食物获取' };
  }
  const boardIdx = state.board.findIndex(it => isChainItem(it) && itemDisplayName(it) === task.want);
  if (boardIdx < 0) {
    return { state: state, ok: false, reason: '还差 ' + task.want + '，去采集棋盘获取', recipe: recipeOf(task.want) };
  }
  return applyDelivery(state, task, idx, boardIdx);
}

function applyDelivery(state, task, taskIdx, boardIdx) {
  const board = state.board.slice();
  board[boardIdx] = null;
  const totalOrders = (state.totalOrders || 0) + 1;
  const isMain = task.type === 'main';
  const gain = CFG.intimacyGain(task.level);
  const intimacy = (state.intimacy || 0) + (isMain ? gain : 0);
  const ingots = (state.ingots || 0) + (isMain ? 0 : gain * 2); // 差旅链给银元宝

  // 每 5 单上限 +1（封顶 5）
  const orderLevel = Math.min(CFG.MAX_LEVEL, 2 + Math.floor(totalOrders / CFG.ORDER_LEVEL_STEP));

  const base = Object.assign({}, state, {
    board: board, totalOrders: totalOrders, orderLevel: orderLevel,
    nextOrderId: (state.nextOrderId || 0) + 1,
    nextFamilyIndex: (state.nextFamilyIndex || 0) + 1,
    nextTravelerIndex: (state.nextTravelerIndex || 0) + 1,
  });
  const fresh = newTask(base, state.tasks.filter((t, i) => i !== taskIdx).map(t => t.want));
  const tasks = state.tasks.slice();
  tasks[taskIdx] = fresh;
  const merged = Object.assign({}, base, { tasks: tasks, intimacy: intimacy, ingots: ingots });
  const refill = refillBoard(merged);

  // 种子占位（基线）
  let seeds = state.seeds || 0, seedGot = false;
  if ((state.level || 1) >= CFG.SEED_MIN_LEVEL && task.level >= CFG.SEED_MIN_ORDER && Math.random() < CFG.SEED_CHANCE) {
    seeds += 1; seedGot = true;
  }
  const events = [];
  if (totalOrders % 3 === 0) {
    events.push({ type: 'family', text: CFG.FAMILY_EVENTS[(totalOrders / 3) % CFG.FAMILY_EVENTS.length], taskIdx: taskIdx });
  }
  if (!state.level2Shown && intimacy >= CFG.levelUpCost(2)) events.push({ type: 'level2' });
  if (seedGot) events.push({ type: 'seed', text: '得种子', taskIdx: taskIdx });

  const canUp = intimacy >= CFG.levelUpCost((state.level || 1) + 1);
  return {
    state: Object.assign({}, refill.state, {
      seeds: seeds,
      level2Shown: state.level2Shown || intimacy >= CFG.levelUpCost(2),
    }),
    ok: true,
    text: (isMain ? '交付「' : '差事「') + task.want + '」· ' + (isMain ? '好感度 +' + gain : '银元宝 +' + gain * 2) + (seedGot ? ' · 种子 +1' : ''),
    intimacyGain: gain,
    canUpgrade: canUp,
    events: events,
  };
}

// ---------- 体力 / 升级 ----------
function regenStamina(state, nowMs) {
  if (state.phase !== 'game') return state;
  if (state.stamina >= CFG.STAMINA_SOFT_MAX) {
    if (nowMs - state.lastRegen > 1000) return Object.assign({}, state, { lastRegen: nowMs });
    return state;
  }
  const ticks = Math.floor(Math.max(0, nowMs - state.lastRegen) / CFG.REGEN_MS);
  if (ticks <= 0) return state;
  return Object.assign({}, state, {
    stamina: Math.min(CFG.STAMINA_SOFT_MAX, state.stamina + ticks),
    lastRegen: state.lastRegen + ticks * CFG.REGEN_MS,
  });
}
function claimStamina(state, nowMs) {
  if (state.phase !== 'game') return { state: state, ok: false, reason: '还没开始游戏' };
  const today = dateKey(nowMs);
  const count = today === state.claimDate ? state.claimCount : 0;
  if (count >= CFG.CLAIM_PER_DAY) return { state: state, ok: false, reason: '今天已经领满 3 次了，明天再来' };
  return {
    state: Object.assign({}, state, {
      stamina: (state.stamina || 0) + CFG.CLAIM_AMOUNT, claimCount: count + 1, claimDate: today,
    }),
    ok: true, text: '领到 ' + CFG.CLAIM_AMOUNT + ' 点体力（今日 ' + (count + 1) + '/3 次）',
  };
}
function canUpgrade(state) { return (state.intimacy || 0) >= CFG.levelUpCost((state.level || 1) + 1); }
function upgrade(state) {
  if (state.phase !== 'game') return { state: state, ok: false };
  const cur = state.level || 1;
  if ((state.intimacy || 0) < CFG.levelUpCost(cur + 1)) return { state: state, ok: false, reason: '好感度还没到 ' + CFG.levelUpCost(cur + 1) };
  const next = cur + 1, reward = CFG.levelReward(next);
  return {
    state: Object.assign({}, state, { level: next, stamina: (state.stamina || 0) + reward }),
    ok: true, text: '升到 Lv.' + next + '，获得 ' + reward + ' 点体力！',
  };
}

module.exports = {
  shuffle, dateKey, itemDisplayName, isChainItem, recipeOf, familyById, travelerById,
  randomBasic, refillBoard, ensurePlayableCount, rollOrderLevel, newTask,
  createTitleState, createInitialState, migrateSave, isNameUsed, makeUniqueNickname,
  setScene, merge, sellItem, deliverTask, regenStamina, claimStamina, canUpgrade, upgrade,
};

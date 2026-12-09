var __getOwnPropNames = Object.getOwnPropertyNames;
var __commonJS = (cb, mod) => function __require() {
  return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
};

// js/config.js
var require_config = __commonJS({
  "js/config.js"(exports, module) {
    var BOARD_SIZE = 5;
    var MAX_LEVEL = 5;
    var CHAINS = [
      { id: "vegetable", name: "\u91CE\u83DC\u94FE", items: ["\u91CE\u83DC", "\u91CE\u83DC\u5305", "\u91CE\u83DC\u6C64", "\u814C\u83DC", "\u5BB6\u5BB4\u83DC"] },
      { id: "meat", name: "\u91CE\u5473\u94FE", items: ["\u91CE\u5473", "\u5364\u8089", "\u718F\u8089", "\u7096\u8089", "\u5BB4\u5E2D\u8089"] }
    ];
    var STAMINA_SOFT_MAX = 100;
    var REGEN_MS = 2 * 60 * 1e3;
    var CLAIM_PER_DAY = 3;
    var CLAIM_AMOUNT = 20;
    var MERGE_COST = 1;
    var INITIAL_ITEMS = 10;
    var SELL_INGOT = 1;
    var SELL_ZONE_H = 40;
    var ORDER_PROBS = { 2: 0.4, 3: 0.3, 4: 0.2, 5: 0.1 };
    var ORDER_LEVEL_STEP = 5;
    var SEED_MIN_LEVEL = 2;
    var SEED_MIN_ORDER = 4;
    var SEED_CHANCE = 0.05;
    function intimacyGain(level) {
      return 2 * level + 3;
    }
    var LEVEL_UP_COST = { 2: 100, 3: 500, 4: 800, 5: 1500, 6: 2e3 };
    function levelUpCost(level) {
      if (LEVEL_UP_COST[level] !== void 0) return LEVEL_UP_COST[level];
      if (level <= 1) return 0;
      return 2e3 + (level - 6) * 500;
    }
    var LEVEL_REWARD = { 2: 20, 3: 50, 4: 80, 5: 150, 6: 200 };
    function levelReward(level) {
      if (LEVEL_REWARD[level] !== void 0) return LEVEL_REWARD[level];
      return 200 + (level - 6) * 100;
    }
    var FAMILY = [
      { id: "father", name: "\u82CF\u6B63\u8A00", title: "\u7236\u4EB2", color: "#8B7355" },
      { id: "mother", name: "\u4F55\u5A49", title: "\u6BCD\u4EB2", color: "#C99A8A" },
      { id: "brother", name: "\u82CF\u77F3", title: "\u5F1F\u5F1F\xB78\u5C81", color: "#9FB8A0" },
      { id: "sister", name: "\u82CF\u82D7", title: "\u59B9\u59B9\xB75\u5C81", color: "#D9B382" }
    ];
    var TRAVELERS = [
      { id: "passerby", name: "\u8DEF\u4EBA", color: "#B8A9A0" },
      { id: "merchant", name: "\u6E38\u5546", color: "#C8A882" },
      { id: "official", name: "\u5B98\u5DEE", color: "#9FA8B8" }
    ];
    function termsOf(gender) {
      return gender === "female" ? { elder: "\u59D1\u5A18", young: "\u59D0\u59D0" } : { elder: "\u516C\u5B50", young: "\u54E5\u54E5" };
    }
    var INTRO_LINES = [
      "\u4E00\u89C9\u9192\u6765\uFF0C\u6211\u7ADF\u7A7F\u8D8A\u5230\u88AB\u6D41\u653E\u7684\u82CF\u5BB6\u3002",
      "\u6BCD\u4EB2\u5C06\u6700\u540E\u4E00\u70B9\u5E72\u7CAE\u5151\u6C34\u5316\u5F00\uFF0C\u6551\u4E0B\u4E86\u6211\u3002",
      "\u4E00\u5BB6\u4EBA\u9965\u5BD2\u4EA4\u8FEB\uFF0C\u6324\u5728\u7834\u8305\u8349\u5C4B\u91CC\u3002",
      "\u6211\u5FC5\u987B\u6551\u4ED6\u4EEC\uFF01"
    ];
    var LEVEL2_LINES = ["\u5BB6\u4EBA\u613F\u610F\u8DDF\u4F60\u4E00\u8D77\u4E0A\u5C71\u4E86\u3002", "\uFF08\u5E84\u6237\u5F62\u6001\u5373\u5C06\u5F00\u653E\uFF0C\u672C\u9636\u6BB5\u5148\u505A\u7834\u5C4B\u3002\uFF09"];
    var FAMILY_EVENTS = ["\u771F\u597D\u5403", "\u70B9\u5934\u79F0\u8D5E", "\u6536\u597D\u4E86", "\u7B11\u5F2F\u4E86\u773C"];
    var NICK_MAX_LEN = 5;
    var NICK_SURNAMES = ["\u82CF", "\u6797", "\u6C88", "\u53F6", "\u987E", "\u6E29", "\u6C5F", "\u767D", "\u9646", "\u7A0B"];
    var NICK_GIVEN = ["\u79BE", "\u665A", "\u5B81", "\u5B89", "\u8A00", "\u821F", "\u6E05", "\u548C", "\u7720", "\u521D", "\u91CE", "\u68E0"];
    var NICK_BANNED = [
      "\u50BB",
      "\u8822",
      "\u7B28",
      "\u6B7B",
      "\u6740",
      "\u5988\u7684",
      "\u64CD",
      "\u5C3C\u739B",
      "\u6EDA",
      "\u8272",
      "\u6DEB",
      "\u88F8",
      "\u8D4C",
      "\u8D4C\u535A",
      "\u8BC8\u9A97",
      "\u6BD2\u54C1",
      "\u67AA",
      "\u81EA\u6740",
      "\u4E60\u8FD1\u5E73",
      "\u5171\u4EA7\u515A",
      "gov",
      "\u5B98\u65B9",
      "\u7BA1\u7406\u5458",
      "\u7CFB\u7EDF"
    ];
    function checkNickname(name) {
      if (!name) return { ok: false, reason: "\u8BF7\u8F93\u5165\u6635\u79F0" };
      var s = String(name).trim();
      if (!/^[\u4e00-\u9fa5]+$/.test(s)) return { ok: false, reason: "\u6635\u79F0\u53EA\u80FD\u662F\u6C49\u5B57" };
      if (s.length > NICK_MAX_LEN) return { ok: false, reason: "\u6700\u591A " + NICK_MAX_LEN + " \u4E2A\u6C49\u5B57" };
      for (var i = 0; i < NICK_BANNED.length; i++) {
        if (s.indexOf(NICK_BANNED[i]) >= 0) return { ok: false, reason: "\u6635\u79F0\u542B\u654F\u611F\u8BCD\uFF0C\u6362\u4E00\u4E2A\u5427" };
      }
      return { ok: true, name: s };
    }
    function randomNickname() {
      var s = NICK_SURNAMES[Math.floor(Math.random() * NICK_SURNAMES.length)];
      var g = NICK_GIVEN[Math.floor(Math.random() * NICK_GIVEN.length)];
      if (Math.random() < 0.3) g += NICK_GIVEN[Math.floor(Math.random() * NICK_GIVEN.length)];
      return s + g;
    }
    var COLORS = {
      bg: "#F7F3E8",
      card: "#FFFDF6",
      green: "#A8C3A0",
      greenDark: "#6F8F6A",
      brown: "#C8A882",
      brownDark: "#8B6F47",
      text: "#4A4137",
      textLight: "#8A8074",
      line: "#E4DCCB",
      accent: "#D98A7A",
      white: "#FFFFFF",
      field: "#E7F0DC"
    };
    function findByName(name) {
      for (let c = 0; c < CHAINS.length; c++) {
        const idx = CHAINS[c].items.indexOf(name);
        if (idx >= 0) return { chain: c, level: idx + 1 };
      }
      return null;
    }
    function itemName(chainIdx, level) {
      var chain = CHAINS[chainIdx];
      if (!chain || !chain.items) return "?";
      return chain.items[level - 1] || "?";
    }
    module.exports = {
      BOARD_SIZE,
      MAX_LEVEL,
      CHAINS,
      STAMINA_SOFT_MAX,
      REGEN_MS,
      CLAIM_PER_DAY,
      CLAIM_AMOUNT,
      MERGE_COST,
      INITIAL_ITEMS,
      SELL_INGOT,
      SELL_ZONE_H,
      ORDER_PROBS,
      ORDER_LEVEL_STEP,
      SEED_MIN_LEVEL,
      SEED_MIN_ORDER,
      SEED_CHANCE,
      intimacyGain,
      LEVEL_UP_COST,
      levelUpCost,
      LEVEL_REWARD,
      levelReward,
      FAMILY,
      TRAVELERS,
      termsOf,
      INTRO_LINES,
      LEVEL2_LINES,
      FAMILY_EVENTS,
      COLORS,
      NICK_MAX_LEN,
      checkNickname,
      randomNickname,
      findByName,
      itemName
    };
  }
});

// js/logic.js
var require_logic = __commonJS({
  "js/logic.js"(exports, module) {
    var CFG = require_config();
    function shuffle(arr) {
      const a = arr.slice();
      for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        const t = a[i];
        a[i] = a[j];
        a[j] = t;
      }
      return a;
    }
    function dateKey(ms) {
      const d = new Date(ms);
      return d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate();
    }
    function itemDisplayName(it) {
      return it ? CFG.itemName(it.chain, it.level) : "";
    }
    function isChainItem(it) {
      return !!it && it.chain !== void 0 && it.level !== void 0;
    }
    function recipeOf(name) {
      const hit = CFG.findByName(name);
      if (!hit || hit.level <= 1) return [];
      return [CFG.itemName(hit.chain, hit.level - 1)];
    }
    function familyById(id) {
      return CFG.FAMILY.find((f) => f.id === id) || CFG.FAMILY[0];
    }
    function travelerById(id) {
      return CFG.TRAVELERS.find((t) => t.id === id) || CFG.TRAVELERS[0];
    }
    function randomBasic() {
      return { chain: Math.floor(Math.random() * CFG.CHAINS.length), level: 1 };
    }
    function refillBoard(state) {
      if (state.phase !== "game") return { state, filled: 0 };
      const empties = [];
      state.board.forEach((v, i) => {
        if (!v) empties.push(i);
      });
      if (empties.length === 0) return { state, filled: 0 };
      const board = state.board.slice();
      board[empties[Math.floor(Math.random() * empties.length)]] = randomBasic();
      return { state: Object.assign({}, state, { board }), filled: 1 };
    }
    function ensurePlayableCount(state, min) {
      if (state.phase !== "game" || !state.board) return state;
      const target = min || 10;
      const cur = state.board.filter((v) => !!v).length;
      if (cur >= target) return state;
      const board = state.board.slice();
      const empties = [];
      board.forEach((v, i) => {
        if (!v) empties.push(i);
      });
      const need = Math.min(empties.length, target - cur);
      for (let i = 0; i < need; i++) {
        const pick = Math.floor(Math.random() * empties.length);
        board[empties[pick]] = randomBasic();
        empties.splice(pick, 1);
      }
      return Object.assign({}, state, { board });
    }
    function rollOrderLevel(cap) {
      const r = Math.random();
      let lv = 2;
      if (r < 0.4) lv = 2;
      else if (r < 0.7) lv = 3;
      else if (r < 0.9) lv = 4;
      else lv = 5;
      return Math.min(lv, Math.max(2, cap || 2));
    }
    function newTask(state, excludeWants) {
      const cap = Math.min(CFG.MAX_LEVEL, state.orderLevel || 2);
      const level = rollOrderLevel(cap);
      const exclude = excludeWants || [];
      const onBoard = [];
      (state.board || []).forEach((it) => {
        if (isChainItem(it) && it.level >= 2) onBoard.push(itemDisplayName(it));
      });
      const pool = onBoard.filter((n) => exclude.indexOf(n) < 0);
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
      const type = Math.random() < 0.66 ? "main" : "travel";
      const giver = type === "main" ? CFG.FAMILY[(state.nextFamilyIndex || 0) % CFG.FAMILY.length] : CFG.TRAVELERS[(state.nextTravelerIndex || 0) % CFG.TRAVELERS.length];
      return {
        id: "o" + (state.nextOrderId || 0),
        type,
        giverId: giver.id,
        giverName: giver.name,
        want,
        level: (CFG.findByName(want) || { level }).level,
        source: "\u68CB\u76D8"
        // 破屋阶段全部棋盘来源
      };
    }
    function createTitleState(nowMs) {
      return {
        version: 4,
        phase: "title",
        gender: null,
        name: "",
        scene: "home",
        board: [],
        tasks: [],
        stamina: CFG.STAMINA_SOFT_MAX,
        lastRegen: nowMs,
        intimacy: 0,
        level: 1,
        level2Shown: false,
        ingots: 0,
        seeds: 0,
        orderLevel: 2,
        nextOrderId: 0,
        nextFamilyIndex: 0,
        nextTravelerIndex: 0,
        totalOrders: 0,
        claimCount: 0,
        claimDate: "",
        usedNames: []
      };
    }
    function isNameUsed(name, usedNames) {
      return (usedNames || []).indexOf(name) >= 0;
    }
    function makeUniqueNickname(usedNames) {
      const used = usedNames || [];
      for (let i = 0; i < 100; i++) {
        const n = CFG.randomNickname();
        if (used.indexOf(n) < 0) return n;
      }
      return CFG.randomNickname() + String(Date.now()).slice(-3);
    }
    function createInitialState(gender, name, nowMs, usedNames) {
      const board = new Array(CFG.BOARD_SIZE * CFG.BOARD_SIZE).fill(null);
      shuffle(board.map((_, i) => i)).slice(0, CFG.INITIAL_ITEMS).forEach((i) => {
        board[i] = randomBasic();
      });
      const used = (usedNames || []).slice();
      if (used.indexOf(name) < 0) used.push(name);
      const state = {
        version: 4,
        phase: "game",
        gender,
        name,
        scene: "home",
        board,
        tasks: [],
        usedNames: used,
        stamina: CFG.STAMINA_SOFT_MAX,
        lastRegen: nowMs,
        intimacy: 0,
        level: 1,
        level2Shown: false,
        ingots: 0,
        seeds: 0,
        orderLevel: 2,
        nextOrderId: 0,
        nextFamilyIndex: 0,
        nextTravelerIndex: 0,
        totalOrders: 0,
        claimCount: 0,
        claimDate: dateKey(nowMs)
      };
      const tasks = [];
      for (let i = 0; i < 3; i++) {
        tasks.push(newTask(state, tasks.map((t) => t.want)));
        state.nextOrderId += 1;
        state.nextFamilyIndex += 1;
        state.nextTravelerIndex += 1;
      }
      state.tasks = tasks;
      return state;
    }
    function migrateSave(state) {
      if (!state || state.version !== 4) return state;
      let next = Object.assign({}, state);
      if (!Array.isArray(next.board)) next.board = new Array(CFG.BOARD_SIZE * CFG.BOARD_SIZE).fill(null);
      const CELLS = CFG.BOARD_SIZE * CFG.BOARD_SIZE;
      const board = new Array(CELLS).fill(null);
      for (let i = 0; i < CELLS; i++) {
        const it = next.board[i];
        if (it && Number.isInteger(it.chain) && Number.isInteger(it.level) && it.chain >= 0 && it.chain < CFG.CHAINS.length && it.level >= 1 && it.level <= CFG.MAX_LEVEL) {
          board[i] = { chain: it.chain, level: it.level };
        }
      }
      next.board = board;
      if (!Array.isArray(next.tasks) || next.tasks.length !== 3) {
        const tmp = Object.assign({}, next);
        const fresh = [];
        for (let i = 0; i < 3; i++) {
          fresh.push(newTask(tmp, fresh.map((t) => t.want)));
          tmp.nextOrderId += 1;
          tmp.nextFamilyIndex += 1;
          tmp.nextTravelerIndex += 1;
        }
        next.tasks = fresh;
        next.nextOrderId = tmp.nextOrderId;
        next.nextFamilyIndex = tmp.nextFamilyIndex;
        next.nextTravelerIndex = tmp.nextTravelerIndex;
      }
      if (!next.scene) next.scene = "home";
      if (next.intimacy === void 0) next.intimacy = 0;
      if (next.level === void 0) next.level = 1;
      if (next.level2Shown === void 0) next.level2Shown = next.level >= 2;
      if (next.orderLevel === void 0) next.orderLevel = 2;
      if (next.ingots === void 0) next.ingots = 0;
      if (next.seeds === void 0) next.seeds = 0;
      if (!Array.isArray(next.usedNames)) next.usedNames = next.name ? [next.name] : [];
      if (next.nextOrderId === void 0) next.nextOrderId = 100;
      if (next.nextFamilyIndex === void 0) next.nextFamilyIndex = 0;
      if (next.nextTravelerIndex === void 0) next.nextTravelerIndex = 0;
      if (next.totalOrders === void 0) next.totalOrders = 0;
      return next;
    }
    function setScene(state, scene) {
      if (["home", "field"].indexOf(scene) < 0) return state;
      return Object.assign({}, state, { scene });
    }
    function merge(state, from, to) {
      if (state.phase !== "game") return { state, ok: false };
      if (from === to || from < 0 || to < 0 || from >= state.board.length || to >= state.board.length) return { state, ok: false };
      if (state.stamina < CFG.MERGE_COST) return { state, ok: false, reason: "\u4F53\u529B\u4E0D\u8DB3\uFF0C\u7B49\u4E00\u4F1A\u513F\u6216\u70B9\u300C\u9886\u4F53\u529B\u300D" };
      const a = state.board[from], b = state.board[to];
      if (!a || !b) return { state, ok: false };
      if (itemDisplayName(a) !== itemDisplayName(b) || a.level !== b.level) {
        return { state, ok: false, reason: "\u53EA\u80FD\u628A\u540C\u540D\u3001\u540C\u6570\u5B57\u7684\u7269\u54C1\u5408\u5728\u4E00\u8D77" };
      }
      if (a.level >= CFG.MAX_LEVEL) return { state, ok: false, reason: "\u5DF2\u7ECF\u662F\u6700\u9AD8\u7EA7\u4E86" };
      const board = state.board.slice();
      board[from] = null;
      board[to] = { chain: a.chain, level: a.level + 1 };
      const merged = Object.assign({}, state, { board, stamina: state.stamina - CFG.MERGE_COST });
      const refill = refillBoard(merged);
      return { state: refill.state, ok: true, text: "\u5408\u6210\uFF1A" + CFG.itemName(a.chain, a.level + 1) };
    }
    function sellItem(state, idx) {
      if (state.phase !== "game") return { state, ok: false };
      if (idx < 0 || idx >= state.board.length || !state.board[idx]) return { state, ok: false, reason: "\u8FD9\u91CC\u6CA1\u6709\u4E1C\u897F" };
      const name = itemDisplayName(state.board[idx]);
      const board = state.board.slice();
      board[idx] = null;
      const refill = refillBoard(Object.assign({}, state, { board }));
      return {
        state: Object.assign({}, refill.state, { ingots: (state.ingots || 0) + CFG.SELL_INGOT }),
        ok: true,
        text: "\u51FA\u552E\u300C" + name + "\u300D\xB7 \u94F6\u5143\u5B9D +" + CFG.SELL_INGOT + (refill.filled ? "\uFF0C\u7A7A\u4F4D\u8865\u4E86 1 \u4E2A\u65B0\u9053\u5177" : "")
      };
    }
    function deliverTask(state, taskId) {
      if (state.phase !== "game") return { state, ok: false };
      const idx = state.tasks.findIndex((t) => t.id === taskId);
      if (idx < 0) return { state, ok: false };
      const task = state.tasks[idx];
      if (task.source !== "\u68CB\u76D8") {
        return { state, ok: false, reason: "\u8FD8\u5DEE " + task.want + "\uFF0C\u53BB\u4ED3\u5E93-\u98DF\u7269\u83B7\u53D6" };
      }
      const boardIdx = state.board.findIndex((it) => isChainItem(it) && itemDisplayName(it) === task.want);
      if (boardIdx < 0) {
        return { state, ok: false, reason: "\u8FD8\u5DEE " + task.want + "\uFF0C\u53BB\u91C7\u96C6\u68CB\u76D8\u83B7\u53D6", recipe: recipeOf(task.want) };
      }
      return applyDelivery(state, task, idx, boardIdx);
    }
    function applyDelivery(state, task, taskIdx, boardIdx) {
      const board = state.board.slice();
      board[boardIdx] = null;
      const totalOrders = (state.totalOrders || 0) + 1;
      const isMain = task.type === "main";
      const gain = CFG.intimacyGain(task.level);
      const intimacy = (state.intimacy || 0) + (isMain ? gain : 0);
      const ingots = (state.ingots || 0) + (isMain ? 0 : gain * 2);
      const orderLevel = Math.min(CFG.MAX_LEVEL, 2 + Math.floor(totalOrders / CFG.ORDER_LEVEL_STEP));
      const base = Object.assign({}, state, {
        board,
        totalOrders,
        orderLevel,
        nextOrderId: (state.nextOrderId || 0) + 1,
        nextFamilyIndex: (state.nextFamilyIndex || 0) + 1,
        nextTravelerIndex: (state.nextTravelerIndex || 0) + 1
      });
      const fresh = newTask(base, state.tasks.filter((t, i) => i !== taskIdx).map((t) => t.want));
      const tasks = state.tasks.slice();
      tasks[taskIdx] = fresh;
      const merged = Object.assign({}, base, { tasks, intimacy, ingots });
      const refill = refillBoard(merged);
      let seeds = state.seeds || 0, seedGot = false;
      if ((state.level || 1) >= CFG.SEED_MIN_LEVEL && task.level >= CFG.SEED_MIN_ORDER && Math.random() < CFG.SEED_CHANCE) {
        seeds += 1;
        seedGot = true;
      }
      const events = [];
      if (totalOrders % 3 === 0) {
        events.push({ type: "family", text: CFG.FAMILY_EVENTS[totalOrders / 3 % CFG.FAMILY_EVENTS.length], taskIdx });
      }
      if (!state.level2Shown && intimacy >= CFG.levelUpCost(2)) events.push({ type: "level2" });
      if (seedGot) events.push({ type: "seed", text: "\u5F97\u79CD\u5B50", taskIdx });
      const canUp = intimacy >= CFG.levelUpCost((state.level || 1) + 1);
      return {
        state: Object.assign({}, refill.state, {
          seeds,
          level2Shown: state.level2Shown || intimacy >= CFG.levelUpCost(2)
        }),
        ok: true,
        text: (isMain ? "\u4EA4\u4ED8\u300C" : "\u5DEE\u4E8B\u300C") + task.want + "\u300D\xB7 " + (isMain ? "\u597D\u611F\u5EA6 +" + gain : "\u94F6\u5143\u5B9D +" + gain * 2) + (seedGot ? " \xB7 \u79CD\u5B50 +1" : ""),
        intimacyGain: gain,
        canUpgrade: canUp,
        events
      };
    }
    function regenStamina(state, nowMs) {
      if (state.phase !== "game") return state;
      if (state.stamina >= CFG.STAMINA_SOFT_MAX) {
        if (nowMs - state.lastRegen > 1e3) return Object.assign({}, state, { lastRegen: nowMs });
        return state;
      }
      const ticks = Math.floor(Math.max(0, nowMs - state.lastRegen) / CFG.REGEN_MS);
      if (ticks <= 0) return state;
      return Object.assign({}, state, {
        stamina: Math.min(CFG.STAMINA_SOFT_MAX, state.stamina + ticks),
        lastRegen: state.lastRegen + ticks * CFG.REGEN_MS
      });
    }
    function claimStamina(state, nowMs) {
      if (state.phase !== "game") return { state, ok: false, reason: "\u8FD8\u6CA1\u5F00\u59CB\u6E38\u620F" };
      const today = dateKey(nowMs);
      const count = today === state.claimDate ? state.claimCount : 0;
      if (count >= CFG.CLAIM_PER_DAY) return { state, ok: false, reason: "\u4ECA\u5929\u5DF2\u7ECF\u9886\u6EE1 3 \u6B21\u4E86\uFF0C\u660E\u5929\u518D\u6765" };
      return {
        state: Object.assign({}, state, {
          stamina: (state.stamina || 0) + CFG.CLAIM_AMOUNT,
          claimCount: count + 1,
          claimDate: today
        }),
        ok: true,
        text: "\u9886\u5230 " + CFG.CLAIM_AMOUNT + " \u70B9\u4F53\u529B\uFF08\u4ECA\u65E5 " + (count + 1) + "/3 \u6B21\uFF09"
      };
    }
    function canUpgrade(state) {
      return (state.intimacy || 0) >= CFG.levelUpCost((state.level || 1) + 1);
    }
    function upgrade(state) {
      if (state.phase !== "game") return { state, ok: false };
      const cur = state.level || 1;
      if ((state.intimacy || 0) < CFG.levelUpCost(cur + 1)) return { state, ok: false, reason: "\u597D\u611F\u5EA6\u8FD8\u6CA1\u5230 " + CFG.levelUpCost(cur + 1) };
      const next = cur + 1, reward = CFG.levelReward(next);
      return {
        state: Object.assign({}, state, { level: next, stamina: (state.stamina || 0) + reward }),
        ok: true,
        text: "\u5347\u5230 Lv." + next + "\uFF0C\u83B7\u5F97 " + reward + " \u70B9\u4F53\u529B\uFF01"
      };
    }
    module.exports = {
      shuffle,
      dateKey,
      itemDisplayName,
      isChainItem,
      recipeOf,
      familyById,
      travelerById,
      randomBasic,
      refillBoard,
      ensurePlayableCount,
      rollOrderLevel,
      newTask,
      createTitleState,
      createInitialState,
      migrateSave,
      isNameUsed,
      makeUniqueNickname,
      setScene,
      merge,
      sellItem,
      deliverTask,
      regenStamina,
      claimStamina,
      canUpgrade,
      upgrade
    };
  }
});

// js/storage.js
var require_storage = __commonJS({
  "js/storage.js"(exports, module) {
    var KEY = "powu_save_v4";
    var NAMES_KEY = "powu_used_names_v1";
    function load() {
      try {
        var raw = wx.getStorageSync(KEY);
        if (!raw) return null;
        return typeof raw === "string" ? JSON.parse(raw) : raw;
      } catch (e) {
        return null;
      }
    }
    function save(state) {
      try {
        wx.setStorageSync(KEY, JSON.stringify(state));
      } catch (e) {
      }
    }
    function loadUsedNames() {
      try {
        var raw = wx.getStorageSync(NAMES_KEY);
        if (!raw) return [];
        var arr = typeof raw === "string" ? JSON.parse(raw) : raw;
        return Array.isArray(arr) ? arr : [];
      } catch (e) {
        return [];
      }
    }
    function saveUsedNames(names) {
      try {
        wx.setStorageSync(NAMES_KEY, JSON.stringify(names || []));
      } catch (e) {
      }
    }
    function clear() {
      try {
        wx.removeStorageSync(KEY);
        wx.removeStorageSync(NAMES_KEY);
      } catch (e) {
      }
    }
    module.exports = { KEY, load, save, clear, loadUsedNames, saveUsedNames };
  }
});

// js/render/env.js
var require_env = __commonJS({
  "js/render/env.js"(exports, module) {
    function getWindowInfo() {
      var w = {};
      try {
        if (typeof wx.getWindowInfo === "function") w = wx.getWindowInfo();
        else w = wx.getSystemInfoSync();
      } catch (e) {
        w = {};
      }
      return {
        windowWidth: w.windowWidth || w.screenWidth || 375,
        windowHeight: w.windowHeight || w.screenHeight || 667,
        pixelRatio: w.pixelRatio || 1,
        safeArea: w.safeArea || null
      };
    }
    function getCapsuleRect() {
      try {
        if (typeof wx.getMenuButtonBoundingClientRect === "function") {
          return wx.getMenuButtonBoundingClientRect();
        }
      } catch (e) {
      }
      return null;
    }
    function createOffscreen(width, height, dpr) {
      var c = wx.createCanvas();
      var r = dpr || 1;
      c.width = Math.max(1, Math.round(width * r));
      c.height = Math.max(1, Math.round(height * r));
      var g = c.getContext("2d");
      g.setTransform(r, 0, 0, r, 0, 0);
      return { canvas: c, ctx: g, dpr: r };
    }
    function createImageLoader(mainCanvas) {
      var store = {};
      function load(key, src, cb) {
        var rec = store[key];
        if (!rec) rec = store[key] = { img: null, ready: false, failed: false, pending: false, callbacks: [] };
        if (cb) rec.callbacks.push(cb);
        if (rec.ready) {
          fire(rec, rec.img);
          return;
        }
        if (rec.failed) {
          fire(rec, null);
          return;
        }
        if (rec.pending) return;
        if (!src) {
          rec.failed = true;
          fire(rec, null);
          return;
        }
        rec.pending = true;
        try {
          var img = mainCanvas.createImage();
          rec.img = img;
          img.onload = function() {
            rec.ready = true;
            rec.pending = false;
            fire(rec, img);
          };
          img.onerror = function() {
            rec.failed = true;
            rec.pending = false;
            fire(rec, null);
          };
          img.src = src;
        } catch (e) {
          rec.failed = true;
          rec.pending = false;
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
      return { load, get, has: function(k) {
        return !!get(k);
      } };
    }
    function bindTouch(onStart, onMove, onEnd) {
      wx.onTouchStart(function(e) {
        var t = e.touches && e.touches[0];
        if (t) onStart(t.clientX, t.clientY);
      });
      wx.onTouchMove(function(e) {
        var t = e.touches && e.touches[0];
        if (t) onMove(t.clientX, t.clientY);
      });
      wx.onTouchEnd(function(e) {
        var t = e.changedTouches && e.changedTouches[0];
        if (t) onEnd(t.clientX, t.clientY);
      });
    }
    function vibrate() {
      try {
        if (wx.vibrateShort) wx.vibrateShort({ type: "light" });
      } catch (e) {
      }
    }
    module.exports = {
      getWindowInfo,
      getCapsuleRect,
      createOffscreen,
      createImageLoader,
      bindTouch,
      vibrate
    };
  }
});

// js/render/painter.js
var require_painter = __commonJS({
  "js/render/painter.js"(exports, module) {
    var CFG = require_config();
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
    function sky(ctx, x, y, w, h, theme) {
      theme = theme || "day";
      var palettes = {
        day: [[0, "#BFE3D6"], [0.5, "#DCEBD8"], [1, "#F7F1E2"]],
        dusk: [[0, "#E8C9A0"], [0.55, "#F2DCC0"], [1, "#FAF0E2"]]
      };
      ctx.fillStyle = linearGradient(ctx, x, y, x, y + h, palettes[theme] || palettes.day);
      ctx.fillRect(x, y, w, h);
      ctx.fillStyle = theme === "dusk" ? "rgba(255,236,200,0.85)" : "rgba(255,250,225,0.9)";
      ctx.beginPath();
      ctx.arc(x + w * 0.78, y + h * 0.22, Math.min(w, h) * 0.075, 0, Math.PI * 2);
      ctx.fill();
    }
    function hills(ctx, x, y, w, h, color) {
      ctx.fillStyle = color || "#A8C3A0";
      ctx.beginPath();
      ctx.moveTo(x, y + h);
      ctx.lineTo(x, y + h * 0.55);
      ctx.bezierCurveTo(x + w * 0.18, y + h * 0.12, x + w * 0.32, y + h * 0.7, x + w * 0.5, y + h * 0.4);
      ctx.bezierCurveTo(x + w * 0.68, y + h * 0.1, x + w * 0.85, y + h * 0.6, x + w, y + h * 0.3);
      ctx.lineTo(x + w, y + h);
      ctx.closePath();
      ctx.fill();
    }
    function ground(ctx, x, y, w, h, topColor, sideColor) {
      ctx.fillStyle = sideColor || "#C8A882";
      ctx.beginPath();
      ctx.moveTo(x, y + h * 0.28);
      ctx.lineTo(x + w, y + h * 0.28);
      ctx.lineTo(x + w, y + h);
      ctx.lineTo(x, y + h);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = topColor || "#D9C6A0";
      ctx.beginPath();
      ctx.ellipse(x + w / 2, y + h * 0.28, w / 2, h * 0.2, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    function isoBlock(ctx, cx, cy, w, d, h, colors) {
      var c = colors || {};
      var top = c.top || "#D9C6A0", left = c.left || "#B99A70", right = c.right || "#A8875E";
      var hw = w / 2, hd = d / 2;
      ctx.fillStyle = right;
      ctx.beginPath();
      ctx.moveTo(cx, cy + hd);
      ctx.lineTo(cx + hw, cy);
      ctx.lineTo(cx + hw, cy - h);
      ctx.lineTo(cx, cy + hd - h);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = left;
      ctx.beginPath();
      ctx.moveTo(cx - hw, cy);
      ctx.lineTo(cx, cy + hd);
      ctx.lineTo(cx, cy + hd - h);
      ctx.lineTo(cx - hw, cy - h);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = top;
      ctx.beginPath();
      ctx.moveTo(cx, cy - d);
      ctx.lineTo(cx + hw, cy - hd);
      ctx.lineTo(cx, cy);
      ctx.lineTo(cx - hw, cy - hd);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = "rgba(90,70,50,0.18)";
      ctx.lineWidth = 1;
      ctx.stroke();
    }
    function house(ctx, cx, cy, scale, theme) {
      scale = scale || 1;
      var w = 96 * scale, h = 66 * scale, d = 30 * scale;
      ctx.fillStyle = "rgba(60,45,30,0.18)";
      ctx.beginPath();
      ctx.ellipse(cx, cy + d * 0.5, w * 0.6, d * 0.5, 0, 0, Math.PI * 2);
      ctx.fill();
      isoBlock(ctx, cx, cy, w, d, h, {
        top: "#EAD9B6",
        left: "#C9A97E",
        right: "#B48F63"
      });
      ctx.fillStyle = theme === "dusk" ? "#8C6F52" : "#7E8F6A";
      ctx.beginPath();
      ctx.moveTo(cx - w / 2 - 6, cy - d / 2 - h + 4);
      ctx.lineTo(cx, cy - d - h - 22 * scale);
      ctx.lineTo(cx + w / 2 + 6, cy - d / 2 - h + 4);
      ctx.lineTo(cx, cy + d / 2 - h + 4);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = "rgba(50,40,30,0.25)";
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.fillStyle = "#8B6F47";
      roundRect(ctx, cx - 10 * scale, cy - h + 8 * scale, 20 * scale, 34 * scale, 3);
      ctx.fill();
      ctx.fillStyle = "#F3E3C0";
      roundRect(ctx, cx + 20 * scale, cy - h + 12 * scale, 16 * scale, 14 * scale, 2);
      ctx.fill();
    }
    function tree(ctx, cx, cy, scale) {
      scale = scale || 1;
      ctx.fillStyle = "rgba(60,45,30,0.15)";
      ctx.beginPath();
      ctx.ellipse(cx, cy, 18 * scale, 6 * scale, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#8B6F47";
      roundRect(ctx, cx - 4 * scale, cy - 34 * scale, 8 * scale, 34 * scale, 2);
      ctx.fill();
      var greens = ["#7C9A6E", "#8FB07C", "#A8C48F"];
      for (var i = 0; i < 3; i++) {
        ctx.fillStyle = greens[i];
        ctx.beginPath();
        ctx.arc(cx, cy - (40 + i * 12) * scale, (24 - i * 4) * scale, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    var CHAR_SPECS = {
      father: {
        neckY: -31,
        faceCy: -39.4,
        faceR: 12.6,
        shoulderY: -29.8,
        shoulderW: 8.2,
        waistY: -18.8,
        upperArmLen: 8,
        foreArmLen: 7.4,
        shoeType: "boot",
        shoeCol: "#423125",
        blush: "rgba(235,126,112,0.34)",
        defaultSmile: false,
        hasBeard: true,
        longHair: true,
        robeTint: "#846951",
        innerCol: "#FBF5E6",
        collarCol: "#6D543F",
        collarTrim: "#EAD7B2",
        beltCol: "#4B3627",
        skinSide: "#E5B494"
      },
      mother: {
        neckY: -30.5,
        faceCy: -38.8,
        faceR: 12.4,
        shoulderY: -29.2,
        shoulderW: 7.5,
        waistY: -19.2,
        upperArmLen: 7.8,
        foreArmLen: 7.2,
        shoeType: "embroidered",
        shoeCol: "#CC625B",
        blush: "rgba(246,126,138,0.48)",
        defaultSmile: true,
        hasBeard: false,
        longHair: true,
        robeTint: "#DD8D7D",
        innerCol: "#FFF9EC",
        collarCol: "#C97767",
        collarTrim: "#FBF0D6",
        beltCol: "#CE5D53",
        skinSide: "#E8B899"
      },
      brother: {
        neckY: -26.8,
        faceCy: -34.8,
        faceR: 12,
        shoulderY: -25.6,
        shoulderW: 7.6,
        waistY: -14.8,
        upperArmLen: 7,
        foreArmLen: 6.6,
        shoeType: "sandal",
        shoeCol: "#8F683A",
        blush: "rgba(246,128,118,0.46)",
        defaultSmile: false,
        hasBeard: false,
        longHair: false,
        robeTint: "#6B9C70",
        innerCol: "#FAF2E1",
        collarCol: "#56825A",
        collarTrim: "#F2E7CF",
        beltCol: "#533B27",
        skinSide: "#E4B191"
      },
      sister: {
        neckY: -24.2,
        faceCy: -31.8,
        faceR: 11.6,
        shoulderY: -23,
        shoulderW: 7,
        waistY: -15,
        upperArmLen: 6.4,
        foreArmLen: 6,
        shoeType: "petal",
        shoeCol: "#DF7A8A",
        blush: "rgba(248,124,142,0.52)",
        defaultSmile: false,
        hasBeard: false,
        longHair: false,
        robeTint: "#EE9EAE",
        innerCol: "#FFF8EE",
        collarCol: "#DF8698",
        collarTrim: "#FFF3DF",
        beltCol: "#D85E54",
        skinSide: "#EABBA0"
      },
      player_male: {
        neckY: -30.6,
        faceCy: -39,
        faceR: 12.6,
        shoulderY: -29.4,
        shoulderW: 8.2,
        waistY: -17.6,
        upperArmLen: 7.8,
        foreArmLen: 7.4,
        shoeType: "sandal",
        shoeCol: "#9C7242",
        blush: "rgba(242,124,112,0.42)",
        defaultSmile: false,
        hasBeard: false,
        longHair: false,
        robeTint: "#6CA2A9",
        innerCol: "#FBF4E2",
        collarCol: "#578B92",
        collarTrim: "#F5E9CE",
        beltCol: "#38464E",
        skinSide: "#E6B695"
      },
      player_female: {
        neckY: -30.2,
        faceCy: -38.5,
        faceR: 12.4,
        shoulderY: -29,
        shoulderW: 7.4,
        waistY: -19,
        upperArmLen: 7.6,
        foreArmLen: 7.2,
        shoeType: "embroidered",
        shoeCol: "#54825F",
        blush: "rgba(246,126,138,0.48)",
        defaultSmile: false,
        hasBeard: false,
        longHair: true,
        robeTint: "#73A781",
        innerCol: "#FBF5E5",
        collarCol: "#5D8F6B",
        collarTrim: "#F7EBD1",
        beltCol: "#D46258",
        skinSide: "#E8B899"
      }
    };
    var INK_COL = "#3D261A";
    function person(ctx, cx, cy, color, bob, key, label, scale, cache, dpr, t, anim) {
      scale = scale || 1.15;
      var sec = (t || 0) * 1e-3;
      var a = anim || {};
      var phase = a.phase || cx * 0.03;
      var walkB = a.walkBlend || 0;
      var walkP = a.walkPhase || 0;
      var interB = a.interactBlend || 0;
      var expr = a.expr || "normal";
      var exprB = a.exprBlend || 0;
      var blinkB = a.blinkBlend !== void 0 ? a.blinkBlend : computeSmoothBlink(t || 0, cx);
      var speakB = a.speakBlend || 0;
      var rawFacing = a.facingBlend !== void 0 ? a.facingBlend : 0.72;
      var yaw = Math.max(-1, Math.min(1, rawFacing)) * 0.78;
      var isRightFace = yaw >= 0;
      var spec = CHAR_SPECS[key] || CHAR_SPECS.father;
      var s = scale;
      var sTag = Math.round(s * 100);
      var ssDpr = Math.min(3, Math.max(2.6, dpr || 1));
      var breathWave = Math.sin(sec * 2.15 + phase);
      var lagWave = Math.sin(sec * 2.15 + phase - 0.85);
      var idleSway = Math.sin(sec * 1.15 + phase) * (1 - walkB * 0.75);
      var walkBounce = Math.abs(Math.sin(walkP)) * 2 * walkB;
      var interArc = Math.sin(Math.min(1, interB) * Math.PI);
      var interactJump = interArc * 4.8;
      var hipShiftX = idleSway * 0.75 * s + yaw * 0.55 * s;
      var hipYaw = Math.sin(walkP) * 0.13 * walkB;
      var hipTilt = Math.cos(walkP) * 0.03 * walkB + idleSway * 0.01;
      var idleRelaxY = (1 - Math.cos(sec * 2.15 + phase)) * 0.22 * s * (1 - walkB);
      var squashX = 1 - interArc * 0.024;
      var stretchY = 1 + interArc * 0.034;
      var spineYaw = Math.max(-0.82, Math.min(0.82, yaw - hipYaw * 0.5));
      var torsoTilt = Math.sin(walkP) * 0.032 * walkB + idleSway * 0.012 - hipTilt * 0.35;
      var torsoBreathY = -breathWave * 0.38 * s;
      var waistPivotY = spec.waistY * s;
      var torsoShiftX = hipShiftX * 0.6 + spineYaw * 0.85 * s;
      var bodyScaleX = 1 - Math.abs(spineYaw) * 0.06;
      var shLiftY = -breathWave * 0.34 * s + Math.sin(walkP) * 0.38 * walkB;
      var headYawOffset = Math.sin(sec * 0.68 + phase * 1.37) * 0.11 * (1 - walkB * 0.65) * (1 - interB * 0.5);
      var headYaw = Math.max(-0.85, Math.min(0.85, spineYaw + headYawOffset));
      var neckSocketX = torsoShiftX + spineYaw * 0.85 * s;
      var neckSocketY = spec.neckY * s + shLiftY * 0.45;
      var headBobAlongNeck = lagWave * 0.26 * s;
      var headTilt = Math.sin(sec * 1.35 + phase) * 0.022 + (interB > 0 ? interArc * 0.07 * (isRightFace ? -1 : 1) : 0) + (speakB > 0.1 ? Math.sin(sec * 6.5) * 0.022 * speakB : 0);
      var shOff = spec.shoulderW * 0.86 * bodyScaleX * s;
      var leftShX = torsoShiftX - shOff;
      var rightShX = torsoShiftX + shOff;
      var shY = spec.shoulderY * s + shLiftY;
      var armPose = computeCharArmRig(key, sec, phase, walkP, walkB, interB, interArc, isRightFace);
      var uLen = (spec.upperArmLen || 7.6) * s;
      var elLX = leftShX - Math.sin(armPose.upperL) * uLen;
      var elLY = shY + Math.cos(armPose.upperL) * uLen;
      var elRX = rightShX - Math.sin(armPose.upperR) * uLen;
      var elRY = shY + Math.cos(armPose.upperR) * uLen;
      ctx.save();
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      ctx.translate(cx, cy);
      var shadowScale = Math.max(0.75, 1 - interactJump * 0.03 - walkBounce * 0.015);
      drawCompressedShadow25D(ctx, 1.2 * s + hipShiftX * 0.25, 1 * s, 19.5 * s * shadowScale, 13.5 * s * shadowScale);
      ctx.save();
      ctx.translate(0, -interactJump - walkBounce + idleRelaxY);
      ctx.scale(squashX, stretchY);
      ctx.save();
      ctx.translate(0, waistPivotY + torsoBreathY);
      ctx.rotate(torsoTilt);
      ctx.translate(0, -waistPivotY);
      if (spec.longHair) {
        drawBackHairDrape25D(ctx, s, key, spec, neckSocketX, neckSocketY + headBobAlongNeck, headYaw, sec, phase, walkP, walkB, lagWave);
      }
      if (key === "mother" || key === "player_female") {
        drawBackShawlLoop25D(ctx, s, key, spec, torsoShiftX, bodyScaleX, shLiftY);
      }
      if (key === "brother") {
        drawBrotherBackpackLive(ctx, s, spineYaw, lagWave, walkP, walkB);
      }
      ctx.restore();
      drawCharFeet25D(ctx, s, spec, walkP, walkB, yaw + hipYaw, hipShiftX);
      var lowerSway = Math.sin(walkP - 0.45) * 0.026 * walkB + hipTilt * 0.42;
      ctx.save();
      ctx.rotate(lowerSway);
      ctx.translate(hipShiftX * 0.4 + yaw * 0.35 * s, 0);
      ctx.scale(1 - Math.abs(yaw + hipYaw * 0.3) * 0.05, 1);
      drawCachedBodyPart(ctx, cache, "lower", key, s, sTag, ssDpr, color);
      drawLowerDynamicShade25D(ctx, s, key, yaw + hipYaw * 0.4);
      ctx.restore();
      ctx.save();
      ctx.translate(0, waistPivotY + torsoBreathY);
      ctx.rotate(torsoTilt);
      ctx.translate(0, -waistPivotY);
      if (isRightFace) {
        drawArticulatedArm2Bone(ctx, cache, key, "right", rightShX, shY, armPose.upperR, armPose.elbowR, s, sTag, ssDpr, true);
      } else {
        drawArticulatedArm2Bone(ctx, cache, key, "left", leftShX, shY, armPose.upperL, armPose.elbowL, s, sTag, ssDpr, true);
      }
      ctx.save();
      ctx.translate(torsoShiftX, 0);
      ctx.scale(bodyScaleX, 1);
      drawCachedBodyPart(ctx, cache, "upper", key, s, sTag, ssDpr, color);
      drawUpperDynamicShade25D(ctx, s, spec, spineYaw);
      ctx.restore();
      drawTuckedNeck25D(ctx, neckSocketX, neckSocketY, headBobAlongNeck, s, spec, headYaw);
      ctx.save();
      ctx.translate(torsoShiftX, 0);
      drawLayeredCollarAndAccessories(ctx, s, key, spec, spineYaw, bodyScaleX, sec, phase, walkP, walkB, lagWave);
      ctx.restore();
      if (key === "player_male") {
        drawMaleShoulderHoeShaft(ctx, s, leftShX, rightShX, shY, isRightFace, armPose, breathWave, walkP, walkB);
      }
      if (isRightFace) {
        drawArticulatedArm2Bone(ctx, cache, key, "left", leftShX, shY, armPose.upperL, armPose.elbowL, s, sTag, ssDpr, false);
      } else {
        drawArticulatedArm2Bone(ctx, cache, key, "right", rightShX, shY, armPose.upperR, armPose.elbowR, s, sTag, ssDpr, false);
      }
      if (key === "mother" || key === "player_female") {
        drawUnifiedSilkShawl25D(ctx, s, key, spec, torsoShiftX, leftShX, rightShX, shY, elLX, elLY, elRX, elRY, spineYaw, sec, phase, walkP, walkB, lagWave);
      }
      var localFaceCy = (spec.faceCy - spec.neckY) * s;
      var fr = spec.faceR * s;
      ctx.save();
      ctx.translate(neckSocketX, neckSocketY + headBobAlongNeck);
      ctx.rotate(headTilt);
      ctx.save();
      ctx.translate(-headYaw * 0.9 * s, 0);
      ctx.rotate(lagWave * 0.015 + walkB * Math.sin(walkP) * 0.022);
      drawCachedHeadPart(ctx, cache, "hback", key, s, sTag, ssDpr, spec);
      ctx.restore();
      var isHeadRight = headYaw >= 0;
      var absHeadYaw = Math.abs(headYaw);
      var farSide = isHeadRight ? 1 : -1;
      var farEarAlpha = Math.max(0.26, 1 - absHeadYaw * 0.7);
      ctx.save();
      ctx.globalAlpha = farEarAlpha;
      drawEar25D(ctx, farSide * (fr * (0.94 - absHeadYaw * 0.25)) + headYaw * 0.34 * s, localFaceCy + fr * 0.14, fr, farSide, true, spec);
      ctx.restore();
      ctx.save();
      ctx.translate(headYaw * 0.48 * s, 0);
      drawCachedHeadPart(ctx, cache, "fdome", key, s, sTag, ssDpr, spec);
      ctx.restore();
      drawLiveFaceExpr25D(ctx, localFaceCy, fr, spec, headYaw, blinkB, expr, exprB, speakB, sec);
      ctx.save();
      ctx.translate(headYaw * 0.62 * s, 0);
      drawCachedHeadPart(ctx, cache, "hfront", key, s, sTag, ssDpr, spec);
      drawLiveHairTassels25D(ctx, s, key, localFaceCy, fr, lagWave, walkB);
      ctx.restore();
      var nearSide = isHeadRight ? -1 : 1;
      drawEar25D(ctx, nearSide * (fr * (0.96 + absHeadYaw * 0.03)) + headYaw * 0.42 * s, localFaceCy + fr * 0.14, fr, nearSide, false, spec);
      ctx.restore();
      ctx.restore();
      ctx.restore();
      if (interB > 0.04) {
        drawInteractParticles(ctx, s, spec, interB, expr, sec, phase);
      }
      if (label) {
        ctx.font = "bold 9px sans-serif";
        var tw = Math.max(38, Math.ceil(ctx.measureText(label).width) + 12);
        var th = 14;
        var ty = 6 * s;
        ctx.fillStyle = "rgba(48,30,15,0.22)";
        roundRect(ctx, -tw / 2, ty + 1.5, tw, th, 4);
        ctx.fill();
        ctx.fillStyle = "rgba(252,247,235,0.96)";
        roundRect(ctx, -tw / 2, ty, tw, th, 4);
        ctx.fill();
        ctx.strokeStyle = "#7E5A35";
        ctx.lineWidth = 1;
        ctx.stroke();
        ctx.fillStyle = "#422B18";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(label, 0, ty + th / 2 + 0.5);
      }
      ctx.restore();
    }
    function computeCharArmRig(key, sec, phase, walkP, walkB, interB, interArc, isRightFace) {
      var breath = Math.sin(sec * 2.15 + phase - 0.35);
      var walkArm = Math.sin(walkP) * 0.34 * walkB;
      var walkElb = Math.max(0, Math.sin(walkP + 0.6)) * 0.22 * walkB;
      var upperL = 0.14 + breath * 0.025 + walkArm;
      var upperR = -0.14 - breath * 0.025 - walkArm;
      var elbowL = -0.26 - walkElb;
      var elbowR = 0.26 + walkElb;
      if (key === "mother") {
        var fanWave = Math.sin(sec * 2.7 + phase) * 0.12;
        upperL = 0.18 + breath * 0.03 + walkArm * 0.6;
        elbowL = -0.84 + fanWave - walkElb * 0.4;
        upperR = -0.16 - breath * 0.02 - walkArm;
        elbowR = 0.28 + walkElb;
      } else if (key === "father") {
        upperL = 0.14 + breath * 0.02 + walkArm * 0.55;
        elbowL = -0.86 + breath * 0.04;
        upperR = -0.14 - walkArm;
        elbowR = 0.26 + walkElb;
      } else if (key === "player_male") {
        var hoeBreath = breath * 0.035;
        if (isRightFace) {
          upperL = 0.42 + hoeBreath + walkArm * 0.35;
          elbowL = -1.78 - hoeBreath * 0.8;
          upperR = -0.18 - breath * 0.02 - walkArm * 0.55;
          elbowR = 0.42 + walkElb * 0.5;
        } else {
          upperR = -0.42 - hoeBreath - walkArm * 0.35;
          elbowR = 1.78 + hoeBreath * 0.8;
          upperL = 0.18 + breath * 0.02 + walkArm * 0.55;
          elbowL = -0.42 - walkElb * 0.5;
        }
      } else if (key === "player_female") {
        upperR = -0.18 - breath * 0.025 - walkArm * 0.65;
        elbowR = 0.72 - breath * 0.04 + walkElb * 0.4;
        upperL = 0.18 + breath * 0.03 + walkArm;
        elbowL = -0.34 - walkElb;
      } else if (key === "brother") {
        upperL = 0.2 + Math.sin(sec * 2.5 + phase) * 0.05 + walkArm * 1.1;
        upperR = -0.2 - Math.sin(sec * 2.5 + phase) * 0.05 - walkArm * 1.1;
        elbowL = -0.4 - Math.sin(sec * 2.5 + phase) * 0.06 - walkElb * 1.1;
        elbowR = 0.4 + Math.sin(sec * 2.5 + phase) * 0.06 + walkElb * 1.1;
      } else if (key === "sister") {
        var flowerSway = Math.sin(sec * 2.8 + phase) * 0.09;
        upperR = -0.22 - flowerSway - walkArm * 0.8;
        elbowR = 0.58 + flowerSway * 0.8 + walkElb;
        upperL = 0.2 + breath * 0.04 + walkArm * 0.9;
        elbowL = -0.36 - walkElb;
      }
      if (interB > 0.01) {
        if (isRightFace) {
          upperL -= interArc * 0.42;
          elbowL -= interArc * 0.38;
          upperR += interArc * 0.14;
        } else {
          upperR += interArc * 0.42;
          elbowR += interArc * 0.38;
          upperL -= interArc * 0.14;
        }
      }
      return { upperL, upperR, elbowL, elbowR };
    }
    function computeSmoothBlink(t, seed) {
      var cycle = (t + Math.round((seed || 0) * 19)) % 3900;
      if (cycle > 180) return 0;
      return Math.sin(cycle / 180 * Math.PI);
    }
    function drawCachedBodyPart(ctx, cache, part, key, s, sTag, ssDpr, color) {
      var sprW = 132, sprH = 148, ox = 66, oy = 122;
      if (cache) {
        var spr = cache.get("char25d_" + part + "_v10_" + (key || "gen") + "_" + sTag, sprW, sprH, ssDpr, function(c) {
          c.save();
          c.imageSmoothingEnabled = true;
          c.imageSmoothingQuality = "high";
          c.lineJoin = "round";
          c.lineCap = "round";
          c.translate(ox, oy);
          if (part === "lower") drawLowerRobe25D(c, s, key, color);
          else drawUpperTorso25D(c, s, key, color);
          c.restore();
        });
        ctx.drawImage(spr, -ox, -oy, sprW, sprH);
      } else {
        if (part === "lower") drawLowerRobe25D(ctx, s, key, color);
        else drawUpperTorso25D(ctx, s, key, color);
      }
    }
    function drawCachedHeadPart(ctx, cache, part, key, s, sTag, ssDpr, spec) {
      var sprW = 144, sprH = 144, ox = 72, oy = 92;
      if (cache) {
        var spr = cache.get("char25d_" + part + "_v10_" + (key || "gen") + "_" + sTag, sprW, sprH, ssDpr, function(c) {
          c.save();
          c.imageSmoothingEnabled = true;
          c.imageSmoothingQuality = "high";
          c.lineJoin = "round";
          c.lineCap = "round";
          c.translate(ox, oy);
          if (part === "hback") drawBackHair25D(c, s, key, spec);
          else if (part === "fdome") drawFaceDome25D(c, s, spec);
          else drawFrontHair25D(c, s, key, spec);
          c.restore();
        });
        ctx.drawImage(spr, -ox, -oy, sprW, sprH);
      } else {
        if (part === "hback") drawBackHair25D(ctx, s, key, spec);
        else if (part === "fdome") drawFaceDome25D(ctx, s, spec);
        else drawFrontHair25D(ctx, s, key, spec);
      }
    }
    function drawArticulatedArm2Bone(ctx, cache, key, side, shX, shY, upperAngle, elbowBend, s, sTag, ssDpr, isFar) {
      var spec = CHAR_SPECS[key] || CHAR_SPECS.father;
      var uLen = (spec.upperArmLen || 7.6) * s;
      var sprW = 96, sprH = 96, ox = 48, oy = 40;
      ctx.save();
      ctx.translate(shX, shY);
      ctx.rotate(upperAngle);
      if (isFar) ctx.globalAlpha = 0.92;
      if (cache) {
        var uSpr = cache.get("char25d_uarm_v10_" + (key || "gen") + "_" + side + "_" + (isFar ? "f" : "n") + "_" + sTag, sprW, sprH, ssDpr, function(c) {
          c.save();
          c.imageSmoothingEnabled = true;
          c.imageSmoothingQuality = "high";
          c.lineJoin = "round";
          c.lineCap = "round";
          c.translate(ox, oy);
          drawUpperArmPart25D(c, s, key, side, uLen);
          c.restore();
        });
        ctx.drawImage(uSpr, -ox, -oy, sprW, sprH);
      } else {
        drawUpperArmPart25D(ctx, s, key, side, uLen);
      }
      ctx.translate(0, uLen);
      ctx.rotate(elbowBend);
      if (cache) {
        var fSpr = cache.get("char25d_farm_v10_" + (key || "gen") + "_" + side + "_" + (isFar ? "f" : "n") + "_" + sTag, sprW, sprH, ssDpr, function(c) {
          c.save();
          c.imageSmoothingEnabled = true;
          c.imageSmoothingQuality = "high";
          c.lineJoin = "round";
          c.lineCap = "round";
          c.translate(ox, oy);
          drawForeArmPart25D(c, s, key, side, isFar);
          c.restore();
        });
        ctx.drawImage(fSpr, -ox, -oy, sprW, sprH);
      } else {
        drawForeArmPart25D(ctx, s, key, side, isFar);
      }
      ctx.restore();
    }
    function makeWarmHairGrad(ctx, x1, y1, x2, y2) {
      var hg = ctx.createLinearGradient(x1, y1, x2, y2);
      hg.addColorStop(0, "#6B4935");
      hg.addColorStop(0.55, "#4F3424");
      hg.addColorStop(1, "#392317");
      return hg;
    }
    function makeSleeveGrad(ctx, key, x1, y1, x2, y2) {
      var ag = ctx.createLinearGradient(x1, y1, x2, y2);
      if (key === "father") {
        ag.addColorStop(0, "#9E8268");
        ag.addColorStop(0.55, "#846951");
        ag.addColorStop(1, "#614B38");
      } else if (key === "mother") {
        ag.addColorStop(0, "#F0B6AA");
        ag.addColorStop(0.55, "#DD8D7D");
        ag.addColorStop(1, "#B56B5C");
      } else if (key === "brother") {
        ag.addColorStop(0, "#8EBE93");
        ag.addColorStop(0.55, "#6B9C70");
        ag.addColorStop(1, "#4C7650");
      } else if (key === "sister") {
        ag.addColorStop(0, "#FBC8D3");
        ag.addColorStop(0.55, "#EE9EAE");
        ag.addColorStop(1, "#C97586");
      } else if (key === "player_male") {
        ag.addColorStop(0, "#8EC2C8");
        ag.addColorStop(0.55, "#6CA2A9");
        ag.addColorStop(1, "#4B7B84");
      } else {
        ag.addColorStop(0, "#98C4A3");
        ag.addColorStop(0.55, "#73A781");
        ag.addColorStop(1, "#507F5C");
      }
      return ag;
    }
    function drawBackHairDrape25D(ctx, s, key, spec, nx, ny, yaw, sec, phase, walkP, walkB, lagWave) {
      var r = spec.faceR * s;
      var topY = ny + (spec.faceCy - spec.neckY) * s + r * 0.25;
      var sway = lagWave * (0.9 + walkB * 1.4) + Math.sin(walkP - 0.5) * 1.1 * walkB;
      var shiftX = nx - yaw * 1.4 * s;
      ctx.save();
      ctx.fillStyle = makeWarmHairGrad(ctx, shiftX - r, topY, shiftX + r, topY + 14 * s);
      ctx.strokeStyle = INK_COL;
      ctx.lineWidth = 0.95 * s;
      if (key === "mother" || key === "player_female") {
        var botY = spec.waistY * s + (key === "player_female" ? 3.5 * s : 1 * s);
        [-1, 1].forEach(function(side) {
          var bx = shiftX + side * r * 0.72;
          ctx.beginPath();
          ctx.moveTo(bx - side * 1.1 * s, topY);
          ctx.quadraticCurveTo(bx + side * 1.6 * s + sway * 0.4 * s, (topY + botY) * 0.5, bx + side * 0.8 * s + sway * 0.75 * s, botY);
          ctx.quadraticCurveTo(bx - side * 0.4 * s + sway * 0.65 * s, botY - 1.2 * s, bx - side * 1.8 * s, topY + 1.5 * s);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
        });
      } else if (key === "father") {
        ctx.fillStyle = "#4B6B5A";
        [-1, 1].forEach(function(side) {
          var rx = shiftX + side * 3.2 * s;
          ctx.beginPath();
          ctx.moveTo(rx, topY - 4 * s);
          ctx.quadraticCurveTo(rx + side * 1.8 * s + sway * 0.4 * s, topY + 2 * s, rx + side * 2.2 * s + sway * 0.8 * s, topY + 7 * s);
          ctx.lineTo(rx + side * 0.6 * s + sway * 0.75 * s, topY + 7.2 * s);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
        });
      }
      ctx.restore();
    }
    function drawBackShawlLoop25D(ctx, s, key, spec, torsoShiftX, bodyScaleX, shLiftY) {
      var ny = spec.neckY * s + shLiftY * 0.4;
      var shW = spec.shoulderW * 0.86 * bodyScaleX * s;
      ctx.save();
      ctx.strokeStyle = key === "mother" ? "rgba(252,238,214,0.85)" : "rgba(248,229,188,0.85)";
      ctx.lineWidth = 1.9 * s;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(torsoShiftX - shW, spec.shoulderY * s + shLiftY + 0.8 * s);
      ctx.quadraticCurveTo(torsoShiftX, ny + 0.2 * s, torsoShiftX + shW, spec.shoulderY * s + shLiftY + 0.8 * s);
      ctx.stroke();
      ctx.restore();
    }
    function drawLowerDynamicShade25D(ctx, s, key, yaw) {
      var isTunic = key === "brother" || key === "player_male";
      var topY = isTunic ? -18 * s : key === "sister" ? -16.2 * s : -19.5 * s;
      var botY = isTunic ? -10.5 * s : -1.8 * s;
      var botW = isTunic ? 9.8 * s : key === "sister" ? 12.6 * s : 14.2 * s;
      var shift = yaw * 1.8 * s;
      ctx.save();
      ctx.fillStyle = "rgba(255,252,240,0.14)";
      ctx.beginPath();
      ctx.ellipse(-botW * 0.22 + shift * 0.4, (topY + botY) * 0.5, botW * 0.24, (botY - topY) * 0.36, 0.08, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    function drawUpperDynamicShade25D(ctx, s, spec, yaw) {
      var topY = spec.neckY * s + 1 * s;
      var botY = spec.waistY * s + 2.2 * s;
      var sw = spec.shoulderW * s;
      ctx.save();
      ctx.fillStyle = "rgba(255,252,240,0.15)";
      ctx.beginPath();
      ctx.ellipse(-sw * 0.22 + yaw * 1.2 * s, (topY + botY) * 0.48, sw * 0.28, (botY - topY) * 0.3, 0.12, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    function drawTuckedNeck25D(ctx, nx, ny, headBob, s, spec, yaw) {
      ctx.save();
      ctx.translate(nx, ny);
      var w = 2.5 * s;
      var topY = headBob - 1.4 * s;
      var botY = 2.6 * s;
      ctx.fillStyle = "#E8BA9B";
      ctx.beginPath();
      ctx.ellipse(0, (topY + botY) * 0.4, w, 2.3 * s, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "rgba(148,84,56,0.34)";
      ctx.beginPath();
      ctx.ellipse(0, topY + 0.6 * s, w * 0.96, 1.35 * s, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    function drawEar25D(ctx, ex, ey, r, side, isFar, spec) {
      ctx.save();
      ctx.translate(ex, ey);
      ctx.fillStyle = isFar ? spec.skinSide || "#E5B494" : "#FAD7BD";
      ctx.beginPath();
      ctx.ellipse(0, 0, r * 0.145, r * 0.22, side * -0.14, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = INK_COL;
      ctx.lineWidth = 0.92;
      ctx.stroke();
      if (!isFar) {
        ctx.strokeStyle = "rgba(166,96,68,0.55)";
        ctx.lineWidth = 0.72;
        ctx.beginPath();
        ctx.arc(side * r * 0.01, 0, r * 0.085, side > 0 ? -1.1 : 2, side > 0 ? 1.1 : 4.2);
        ctx.stroke();
      }
      ctx.restore();
    }
    function drawCharFeet25D(ctx, s, spec, walkP, walkB, yaw, hipShiftX) {
      var strideX = Math.sin(walkP) * 4.2 * walkB;
      var strideY = Math.cos(walkP) * 1.2 * walkB;
      var liftL = Math.pow(Math.max(0, Math.cos(walkP)), 0.85) * 2.9 * walkB;
      var liftR = Math.pow(Math.max(0, -Math.cos(walkP)), 0.85) * 2.9 * walkB;
      var pitchL = -Math.sin(walkP) * 0.18 * walkB;
      var pitchR = Math.sin(walkP) * 0.18 * walkB;
      var yawShift = yaw * 0.85 * s + hipShiftX * 0.25;
      if (spec.shoeType === "sandal") {
        var isHero = spec.robeTint === "#6CA2A9";
        var lx = (-6 + strideX * 0.65) * s + yawShift;
        var rxLeg = (1.3 - strideX * 0.65) * s + yawShift;
        var legs = [
          { x: lx, lift: liftL, patchCol: isHero ? "#C28B6B" : "#C8AC83", isLeft: true },
          { x: rxLeg, lift: liftR, patchCol: isHero ? "#7498A3" : null, isLeft: false }
        ];
        legs.forEach(function(lg) {
          var topY = (-13.5 - lg.lift * 0.5) * s;
          ctx.fillStyle = "#F7CFB4";
          roundRect(ctx, lg.x + 1 * s, topY + 6.2 * s, 2.7 * s, 6.2 * s, 1.2 * s);
          ctx.fill();
          ctx.strokeStyle = INK_COL;
          ctx.lineWidth = 0.85 * s;
          ctx.stroke();
          ctx.strokeStyle = "#8F6538";
          ctx.lineWidth = 0.82 * s;
          ctx.beginPath();
          ctx.moveTo(lg.x + 1 * s, topY + 9.2 * s);
          ctx.lineTo(lg.x + 3.6 * s, topY + 11.4 * s);
          ctx.moveTo(lg.x + 3.6 * s, topY + 9.2 * s);
          ctx.lineTo(lg.x + 1 * s, topY + 11.4 * s);
          ctx.stroke();
          var pg = ctx.createLinearGradient(lg.x, topY, lg.x + 4.8 * s, topY + 7.5 * s);
          pg.addColorStop(0, isHero ? "#8E9E6E" : "#715D47");
          pg.addColorStop(1, isHero ? "#6B7950" : "#534332");
          ctx.fillStyle = pg;
          roundRect(ctx, lg.x, topY, 4.8 * s, 7.2 * s, 1.4 * s);
          ctx.fill();
          ctx.strokeStyle = INK_COL;
          ctx.lineWidth = 0.95 * s;
          ctx.stroke();
          ctx.fillStyle = isHero ? "#66744B" : "#4A3B2B";
          roundRect(ctx, lg.x - 0.3 * s, topY + 6 * s, 5.4 * s, 1.7 * s, 0.8 * s);
          ctx.fill();
          ctx.stroke();
          if (lg.patchCol) {
            ctx.fillStyle = lg.patchCol;
            roundRect(ctx, lg.x + 1.1 * s, topY + 2 * s, 2.5 * s, 2.5 * s, 0.4 * s);
            ctx.fill();
            ctx.strokeStyle = "rgba(61,38,26,0.72)";
            ctx.lineWidth = 0.65 * s;
            ctx.stroke();
          }
        });
      }
      var rx = (spec.shoeType === "boot" ? 3.8 : spec.shoeType === "sandal" ? 3.4 : 3.2) * s;
      var ry = (spec.shoeType === "boot" ? 2 : 1.75) * s;
      var lxFoot = (-3.7 + strideX) * s + yawShift, lyFoot = (-0.2 + strideY - liftL) * s;
      var rxFoot = (3.9 - strideX) * s + yawShift, ryFoot = (0.5 - strideY - liftR) * s;
      [{ x: lxFoot, y: lyFoot, ang: -0.05 + pitchL }, { x: rxFoot, y: ryFoot, ang: 0.05 + pitchR }].forEach(function(ft) {
        ctx.save();
        ctx.translate(ft.x, ft.y);
        ctx.rotate(ft.ang);
        if (spec.shoeType === "sandal") {
          ctx.fillStyle = "#C49456";
          ctx.beginPath();
          ctx.ellipse(0, 0.3 * s, rx, ry, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = INK_COL;
          ctx.lineWidth = 0.9 * s;
          ctx.stroke();
          ctx.fillStyle = "#F7CFB4";
          ctx.beginPath();
          ctx.ellipse(0, -0.35 * s, rx * 0.72, ry * 0.68, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = "#7E542B";
          ctx.lineWidth = 0.95 * s;
          ctx.beginPath();
          ctx.moveTo(-rx * 0.62, -ry * 0.25);
          ctx.lineTo(0, ry * 0.32);
          ctx.lineTo(rx * 0.62, -ry * 0.25);
          ctx.stroke();
        } else {
          ctx.fillStyle = spec.shoeCol || "#3D2E24";
          ctx.beginPath();
          ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = INK_COL;
          ctx.lineWidth = 0.9 * s;
          ctx.stroke();
          if (spec.shoeType === "boot") {
            ctx.fillStyle = "#F5EDE0";
            roundRect(ctx, -rx * 0.85, ry * 0.3, rx * 1.7, 0.95 * s, 0.45 * s);
            ctx.fill();
            ctx.strokeStyle = INK_COL;
            ctx.lineWidth = 0.6 * s;
            ctx.stroke();
          } else {
            ctx.fillStyle = "#FFF9EE";
            ctx.beginPath();
            ctx.arc(rx * 0.34, -ry * 0.1, 0.75 * s, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = "rgba(255,226,138,0.92)";
            ctx.beginPath();
            ctx.arc(0, -ry * 0.22, 0.5 * s, 0, Math.PI * 2);
            ctx.fill();
          }
        }
        ctx.restore();
      });
    }
    function drawBrotherBackpackLive(ctx, s, yaw, lagWave, walkP, walkB) {
      ctx.save();
      ctx.translate(-yaw * 4 * s, -20 * s);
      ctx.rotate(lagWave * 0.03 + Math.sin(walkP) * 0.05 * walkB);
      var bg = ctx.createLinearGradient(-6 * s, -8.5 * s, 6 * s, 4.5 * s);
      bg.addColorStop(0, "#D7A866");
      bg.addColorStop(1, "#A47236");
      ctx.fillStyle = bg;
      roundRect(ctx, -5.8 * s, -8.2 * s, 11.6 * s, 12.2 * s, 2.8 * s);
      ctx.fill();
      ctx.strokeStyle = INK_COL;
      ctx.lineWidth = 0.95 * s;
      ctx.stroke();
      ctx.strokeStyle = "rgba(84,48,18,0.34)";
      ctx.lineWidth = 0.6 * s;
      for (var row = -5.2; row <= 1.8; row += 2.4) {
        ctx.beginPath();
        ctx.moveTo(-5 * s, row * s);
        ctx.lineTo(5 * s, row * s);
        ctx.stroke();
      }
      for (var col = -3.2; col <= 3.2; col += 2.1) {
        ctx.beginPath();
        ctx.moveTo(col * s, -7.6 * s);
        ctx.lineTo(col * s, 3.4 * s);
        ctx.stroke();
      }
      ctx.fillStyle = "#E4BA7B";
      roundRect(ctx, -6.2 * s, -8.8 * s, 12.4 * s, 1.8 * s, 0.9 * s);
      ctx.fill();
      ctx.strokeStyle = INK_COL;
      ctx.lineWidth = 0.78 * s;
      ctx.stroke();
      ctx.fillStyle = "#6FA962";
      ctx.beginPath();
      ctx.moveTo(-3.6 * s, -8.6 * s);
      ctx.quadraticCurveTo(-2.4 * s, -12.2 * s, -0.8 * s + lagWave * 0.7 * s, -14 * s);
      ctx.quadraticCurveTo(0.6 * s, -11.5 * s, 1.6 * s, -8.6 * s);
      ctx.fill();
      ctx.strokeStyle = "#3E6536";
      ctx.lineWidth = 0.65 * s;
      ctx.stroke();
      ctx.fillStyle = "#FFFDF5";
      ctx.beginPath();
      ctx.arc(2.6 * s + lagWave * 0.75 * s, -12.6 * s, 0.95 * s, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    function drawLayeredCollarAndAccessories(ctx, s, key, spec, yaw, bodyScaleX, sec, phase, walkP, walkB, lagWave) {
      var shiftX = yaw * 1.45 * s;
      var sway = lagWave * (1.1 + walkB * 2) + Math.sin(walkP - 0.6) * 1.6 * walkB;
      var ny = spec.neckY * s;
      var cw = bodyScaleX;
      ctx.save();
      ctx.fillStyle = spec.innerCol || "#FFF9EE";
      ctx.beginPath();
      ctx.moveTo(-4.8 * cw * s + shiftX * 0.35, ny - 0.2 * s);
      ctx.quadraticCurveTo(shiftX * 0.55, ny + 3 * s, 4.8 * cw * s + shiftX * 0.35, ny - 0.2 * s);
      ctx.quadraticCurveTo(shiftX + 2.4 * s, ny + 5.8 * s, shiftX + 0.2 * s, ny + 8.6 * s);
      ctx.quadraticCurveTo(shiftX - 2.4 * s, ny + 5.8 * s, -4.8 * cw * s + shiftX * 0.35, ny - 0.2 * s);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = INK_COL;
      ctx.lineWidth = 0.85 * s;
      ctx.stroke();
      ctx.fillStyle = spec.collarTrim || "#F5E9CE";
      ctx.beginPath();
      ctx.moveTo(5.2 * cw * s + shiftX * 0.3, ny + 0.2 * s);
      ctx.quadraticCurveTo(3.4 * cw * s + shiftX * 0.35, ny - 0.3 * s, 2.8 * cw * s + shiftX * 0.35, ny + 0.3 * s);
      ctx.quadraticCurveTo(shiftX + 1 * s, ny + 5.2 * s, shiftX - 1.4 * s, ny + 8.4 * s);
      ctx.lineTo(shiftX + 0.7 * s, ny + 9.4 * s);
      ctx.quadraticCurveTo(shiftX + 3 * s, ny + 5.6 * s, 5.2 * cw * s + shiftX * 0.3, ny + 0.2 * s);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = INK_COL;
      ctx.lineWidth = 0.85 * s;
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(-5.2 * cw * s + shiftX * 0.3, ny + 0.2 * s);
      ctx.quadraticCurveTo(-3.4 * cw * s + shiftX * 0.35, ny - 0.3 * s, -2.8 * cw * s + shiftX * 0.35, ny + 0.3 * s);
      ctx.quadraticCurveTo(shiftX - 0.6 * s, ny + 5.2 * s, shiftX + 1.8 * s, ny + 8.8 * s);
      ctx.lineTo(shiftX - 0.3 * s, ny + 9.8 * s);
      ctx.quadraticCurveTo(shiftX - 2.8 * s, ny + 5.8 * s, -5.2 * cw * s + shiftX * 0.3, ny + 0.2 * s);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = INK_COL;
      ctx.lineWidth = 0.88 * s;
      ctx.stroke();
      if (key === "player_male" || key === "brother") {
        var kx = shiftX + 0.2 * s, ky = ny + 1.4 * s;
        ctx.fillStyle = "#EBD2A9";
        ctx.strokeStyle = INK_COL;
        ctx.lineWidth = 0.72 * s;
        ctx.beginPath();
        ctx.ellipse(kx - 1.1 * s, ky, 1.05 * s, 0.55 * s, -0.35, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.beginPath();
        ctx.ellipse(kx + 1.1 * s, ky, 1.05 * s, 0.55 * s, 0.35, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(kx - 0.4 * s, ky + 0.3 * s);
        ctx.lineTo(kx - 1 * s, ky + 2.4 * s);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(kx + 0.4 * s, ky + 0.3 * s);
        ctx.lineTo(kx + 1 * s, ky + 2.4 * s);
        ctx.stroke();
      }
      var wy = spec.waistY * s;
      if (key === "player_male") {
        ctx.strokeStyle = INK_COL;
        ctx.lineWidth = 2 * s;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(-4.4 * cw * s + shiftX * 0.3, ny + 0.6 * s);
        ctx.lineTo(shiftX + 7.2 * s, wy + 5 * s);
        ctx.stroke();
        ctx.strokeStyle = "#C49A64";
        ctx.lineWidth = 1.25 * s;
        ctx.beginPath();
        ctx.moveTo(-4.4 * cw * s + shiftX * 0.3, ny + 0.6 * s);
        ctx.lineTo(shiftX + 7.2 * s, wy + 5 * s);
        ctx.stroke();
        var bx = shiftX + 7.8 * s - sway * 0.25 * s, by = wy + 5.8 * s;
        ctx.save();
        ctx.translate(bx, by);
        ctx.rotate(lagWave * 0.04);
        var bsk = ctx.createLinearGradient(-4 * s, -3 * s, 4 * s, 4 * s);
        bsk.addColorStop(0, "#DFB371");
        bsk.addColorStop(1, "#A6753A");
        ctx.fillStyle = bsk;
        ctx.beginPath();
        ctx.moveTo(-3.8 * s, -2.2 * s);
        ctx.quadraticCurveTo(-3.8 * s, 3.8 * s, 0, 4.2 * s);
        ctx.quadraticCurveTo(3.8 * s, 3.8 * s, 3.8 * s, -2.2 * s);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = INK_COL;
        ctx.lineWidth = 0.9 * s;
        ctx.stroke();
        ctx.strokeStyle = "rgba(92,54,22,0.38)";
        ctx.lineWidth = 0.55 * s;
        ctx.beginPath();
        ctx.moveTo(-3.2 * s, 0.2 * s);
        ctx.quadraticCurveTo(0, 1.4 * s, 3.2 * s, 0.2 * s);
        ctx.moveTo(-2.6 * s, 2.2 * s);
        ctx.quadraticCurveTo(0, 3.1 * s, 2.6 * s, 2.2 * s);
        ctx.stroke();
        ctx.fillStyle = "#5B391B";
        ctx.beginPath();
        ctx.ellipse(0, -2.2 * s, 3.9 * s, 1.35 * s, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = INK_COL;
        ctx.lineWidth = 0.85 * s;
        ctx.stroke();
        ctx.restore();
        var kx2 = shiftX - 0.4 * s;
        ctx.fillStyle = spec.beltCol || "#38464E";
        ctx.strokeStyle = INK_COL;
        ctx.lineWidth = 0.85 * s;
        ctx.beginPath();
        ctx.moveTo(kx2 - 0.6 * s, wy + 1.4 * s);
        ctx.quadraticCurveTo(kx2 - (1.8 + sway * 0.4) * s, wy + 5.2 * s, kx2 - (2.4 + sway * 0.7) * s, wy + 8.6 * s);
        ctx.lineTo(kx2 - (0.8 + sway * 0.7) * s, wy + 9 * s);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(kx2 + 0.6 * s, wy + 1.4 * s);
        ctx.quadraticCurveTo(kx2 + (1.6 - sway * 0.4) * s, wy + 5 * s, kx2 + (2 - sway * 0.7) * s, wy + 8.2 * s);
        ctx.lineTo(kx2 + (0.4 - sway * 0.7) * s, wy + 8.6 * s);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(kx2, wy + 1.2 * s, 1.45 * s, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      } else if (key === "father") {
        var jx = shiftX + 2.8 * s;
        ctx.fillStyle = "#70B298";
        ctx.beginPath();
        ctx.arc(jx, wy + 4.4 * s, 1.95 * s, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = INK_COL;
        ctx.lineWidth = 0.75 * s;
        ctx.stroke();
        ctx.strokeStyle = "#C95449";
        ctx.lineWidth = 1.1 * s;
        ctx.beginPath();
        ctx.moveTo(jx, wy + 6.4 * s);
        ctx.quadraticCurveTo(jx - sway * 0.45 * s, wy + 9.8 * s, jx - sway * 0.8 * s, wy + 12.6 * s);
        ctx.stroke();
      } else if (key === "mother" || key === "player_female" || key === "sister") {
        var rx = shiftX;
        ctx.fillStyle = spec.beltCol || "#CE5D53";
        ctx.strokeStyle = INK_COL;
        ctx.lineWidth = 0.78 * s;
        ctx.beginPath();
        ctx.ellipse(rx - 1.5 * s, wy + 0.9 * s, 1.65 * s, 1 * s, -0.25, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.beginPath();
        ctx.ellipse(rx + 1.5 * s, wy + 0.9 * s, 1.65 * s, 1 * s, 0.25, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(rx, wy + 1 * s, 1.3 * s, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.strokeStyle = spec.beltCol || "#CE5D53";
        ctx.lineWidth = 1.4 * s;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(rx - 0.6 * s, wy + 2 * s);
        ctx.quadraticCurveTo(rx - (1.8 + sway * 0.45) * s, wy + 7.2 * s, rx - (2.4 + sway * 0.85) * s, wy + 12.4 * s);
        ctx.moveTo(rx + 0.6 * s, wy + 2 * s);
        ctx.quadraticCurveTo(rx + (1.8 - sway * 0.45) * s, wy + 7.2 * s, rx + (2.2 - sway * 0.85) * s, wy + 11.8 * s);
        ctx.stroke();
      }
      ctx.restore();
    }
    function drawMaleShoulderHoeShaft(ctx, s, shLX, shRX, shY, isRightFace, armPose, breathWave, walkP, walkB) {
      var nearShX = isRightFace ? shLX : shRX;
      var dir = isRightFace ? 1 : -1;
      var tilt = breathWave * 0.02 + Math.sin(walkP) * 0.03 * walkB;
      ctx.save();
      ctx.translate(nearShX + dir * 2.5 * s, shY - 1.8 * s);
      ctx.rotate(dir * -0.44 + tilt);
      var bladeX = dir * 26.5 * s, bladeY = -1.6 * s;
      ctx.fillStyle = "#6A7177";
      ctx.strokeStyle = INK_COL;
      ctx.lineWidth = 0.95 * s;
      roundRect(ctx, bladeX - 1.9 * s, bladeY - 1.6 * s, 3.8 * s, 4.4 * s, 0.7 * s);
      ctx.fill();
      ctx.stroke();
      var hg = ctx.createLinearGradient(bladeX, bladeY + 1.5 * s, bladeX, bladeY + 13.5 * s);
      hg.addColorStop(0, "#9DA6AD");
      hg.addColorStop(0.6, "#7C858C");
      hg.addColorStop(1, "#CBD2D8");
      ctx.fillStyle = hg;
      ctx.beginPath();
      ctx.moveTo(bladeX - 1.6 * s, bladeY + 1.8 * s);
      ctx.lineTo(bladeX + 2.3 * s, bladeY + 1.8 * s);
      ctx.quadraticCurveTo(bladeX + 3.6 * s, bladeY + 8.2 * s, bladeX + 4.7 * s, bladeY + 12.6 * s);
      ctx.lineTo(bladeX - 1 * s, bladeY + 12.4 * s);
      ctx.quadraticCurveTo(bladeX - 1.7 * s, bladeY + 7.4 * s, bladeX - 1.6 * s, bladeY + 1.8 * s);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      var wg = ctx.createLinearGradient(0, -1.6 * s, 0, 1.6 * s);
      wg.addColorStop(0, "#B8844E");
      wg.addColorStop(1, "#7D5128");
      ctx.fillStyle = wg;
      var xStart = dir > 0 ? -12 * s : -29.5 * s;
      var xLen = 41.5 * s;
      roundRect(ctx, xStart, -1.45 * s, xLen, 2.9 * s, 1.1 * s);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }
    function drawUnifiedSilkShawl25D(ctx, s, key, spec, torsoShiftX, shLX, shRX, shY, elLX, elLY, elRX, elRY, yaw, sec, phase, walkP, walkB, lagWave) {
      var sway = lagWave * (1.2 + walkB * 2) + Math.sin(walkP - 0.7) * 1.6 * walkB;
      var wy = spec.waistY * s;
      var bellyY = wy + 5.5 * s;
      var cx = torsoShiftX + yaw * 1.1 * s;
      ctx.save();
      var sg = ctx.createLinearGradient(elLX - 4 * s, shY, elRX + 4 * s, -3 * s);
      if (key === "mother") {
        sg.addColorStop(0, "rgba(255,250,238,0.88)");
        sg.addColorStop(0.5, "rgba(252,238,210,0.78)");
        sg.addColorStop(1, "rgba(246,222,182,0.84)");
      } else {
        sg.addColorStop(0, "rgba(255,245,214,0.88)");
        sg.addColorStop(0.5, "rgba(250,226,174,0.78)");
        sg.addColorStop(1, "rgba(238,202,142,0.84)");
      }
      ctx.fillStyle = sg;
      var lTipX = elLX - (1.6 + sway * 0.85) * s, lTipY = -3.2 * s;
      ctx.beginPath();
      ctx.moveTo(shLX - 0.8 * s, shY + 0.5 * s);
      ctx.bezierCurveTo(elLX - 1.5 * s, elLY - 1 * s, elLX - (2.8 + sway * 0.4) * s, wy + 8.5 * s, lTipX, lTipY);
      ctx.quadraticCurveTo(lTipX + 0.7 * s, lTipY + 0.6 * s, lTipX + 0.9 * s, lTipY - 0.4 * s);
      ctx.bezierCurveTo(elLX - (1.3 + sway * 0.4) * s, wy + 8.5 * s, elLX + 0.2 * s, elLY - 0.6 * s, shLX + 0.5 * s, shY + 0.7 * s);
      ctx.closePath();
      ctx.fill();
      var rTipX = elRX + (1.6 - sway * 0.85) * s, rTipY = -3.2 * s;
      ctx.beginPath();
      ctx.moveTo(shRX + 0.8 * s, shY + 0.5 * s);
      ctx.bezierCurveTo(elRX + 1.5 * s, elRY - 1 * s, elRX + (2.8 - sway * 0.4) * s, wy + 8.5 * s, rTipX, rTipY);
      ctx.quadraticCurveTo(rTipX - 0.7 * s, rTipY + 0.6 * s, rTipX - 0.9 * s, rTipY - 0.4 * s);
      ctx.bezierCurveTo(elRX + (1.3 - sway * 0.4) * s, wy + 8.5 * s, elRX - 0.2 * s, elRY - 0.6 * s, shRX - 0.5 * s, shY + 0.7 * s);
      ctx.closePath();
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(elLX - 0.4 * s, elLY - 0.3 * s);
      ctx.bezierCurveTo(elLX + 1.4 * s, bellyY + 1.6 * s, cx - 3 * s, bellyY + 2 * s, cx, bellyY + 1.8 * s);
      ctx.bezierCurveTo(cx + 3 * s, bellyY + 2 * s, elRX - 1.4 * s, bellyY + 1.6 * s, elRX + 0.4 * s, elRY - 0.3 * s);
      ctx.lineTo(elRX + 0.1 * s, elRY + 1 * s);
      ctx.bezierCurveTo(elRX - 1.5 * s, bellyY + 3 * s, cx + 3 * s, bellyY + 3.4 * s, cx, bellyY + 3.2 * s);
      ctx.bezierCurveTo(cx - 3 * s, bellyY + 3.4 * s, elLX + 1.5 * s, bellyY + 3 * s, elLX - 0.1 * s, elLY + 1 * s);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }
    function drawLowerRobe25D(ctx, s, key, mainColor) {
      if (key === "brother" || key === "player_male") {
        var isHero = key === "player_male";
        var topY = isHero ? -17.8 * s : -15.6 * s;
        var botY = isHero ? -10.8 * s : -9.2 * s;
        var bBot = ctx.createLinearGradient(-10 * s, topY, 10 * s, botY);
        if (isHero) {
          bBot.addColorStop(0, "#85B7BE");
          bBot.addColorStop(0.55, "#6CA2A9");
          bBot.addColorStop(1, "#4C7A82");
        } else {
          bBot.addColorStop(0, "#88B88C");
          bBot.addColorStop(0.55, "#6B9C70");
          bBot.addColorStop(1, "#4C7450");
        }
        ctx.fillStyle = bBot;
        ctx.beginPath();
        ctx.moveTo(-7.8 * s, topY);
        ctx.lineTo(7.8 * s, topY);
        ctx.lineTo(10.2 * s, botY);
        ctx.quadraticCurveTo(0, botY + 1.6 * s, -10.2 * s, botY);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = INK_COL;
        ctx.lineWidth = 1.05 * s;
        ctx.stroke();
        ctx.strokeStyle = "rgba(42,30,20,0.45)";
        ctx.lineWidth = 0.8 * s;
        ctx.beginPath();
        ctx.moveTo(-0.5 * s, topY + 1.5 * s);
        ctx.lineTo(-0.8 * s, botY + 0.6 * s);
        ctx.stroke();
        ctx.strokeStyle = "rgba(255,248,230,0.35)";
        ctx.lineWidth = 0.75 * s;
        ctx.beginPath();
        ctx.moveTo(-9.5 * s, botY - 1.1 * s);
        ctx.quadraticCurveTo(0, botY + 0.5 * s, 9.5 * s, botY - 1.1 * s);
        ctx.stroke();
        return;
      }
      var topY2 = key === "sister" ? -16.2 * s : -19.5 * s;
      var topW = key === "sister" ? 7.2 * s : 8.4 * s;
      var botW = key === "sister" ? 12.6 * s : 14.4 * s;
      ctx.fillStyle = "rgba(42,26,16,0.22)";
      ctx.beginPath();
      ctx.ellipse(0, -1.2 * s, botW * 0.92, 2.8 * s, 0, 0, Math.PI * 2);
      ctx.fill();
      var g = ctx.createLinearGradient(-botW, topY2, botW, 0);
      if (key === "father") {
        g.addColorStop(0, "#9E8268");
        g.addColorStop(0.5, "#846951");
        g.addColorStop(1, "#5B4635");
      } else if (key === "mother") {
        g.addColorStop(0, "#FFF8EE");
        g.addColorStop(0.55, "#F2DFCE");
        g.addColorStop(1, "#D1B3A2");
      } else if (key === "sister") {
        g.addColorStop(0, "#FDD5DE");
        g.addColorStop(0.55, "#EE9EAE");
        g.addColorStop(1, "#C77384");
      } else {
        g.addColorStop(0, "#FAF0DC");
        g.addColorStop(0.55, "#EAD5B4");
        g.addColorStop(1, "#C9AF89");
      }
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.moveTo(-topW, topY2);
      ctx.lineTo(topW, topY2);
      ctx.bezierCurveTo(botW * 0.84, topY2 * 0.54, botW * 1.02, -5 * s, botW, -1.8 * s);
      ctx.quadraticCurveTo(0, 2 * s, -botW, -1.8 * s);
      ctx.bezierCurveTo(-botW * 1.02, -5 * s, -botW * 0.84, topY2 * 0.54, -topW, topY2);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = INK_COL;
      ctx.lineWidth = 1.08 * s;
      ctx.stroke();
      if (key === "mother") {
        ctx.fillStyle = "#AFC2A8";
        ctx.beginPath();
        ctx.moveTo(-4.4 * s, topY2 + 0.5 * s);
        ctx.lineTo(4.4 * s, topY2 + 0.5 * s);
        ctx.lineTo(6 * s, -3.5 * s);
        ctx.quadraticCurveTo(0, -1.5 * s, -6 * s, -3.5 * s);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = INK_COL;
        ctx.lineWidth = 0.85 * s;
        ctx.stroke();
      }
      var pleatDark = key === "mother" || key === "player_female" ? "rgba(138,90,72,0.26)" : "rgba(38,26,18,0.20)";
      [-5.2, -2.5, 0, 2.5, 5.2].forEach(function(dx) {
        ctx.strokeStyle = pleatDark;
        ctx.lineWidth = 0.82 * s;
        ctx.beginPath();
        ctx.moveTo(dx * 0.76 * s, topY2 + 1.8 * s);
        ctx.quadraticCurveTo(dx * 1.22 * s, topY2 * 0.46, dx * 1.5 * s, -0.8 * s);
        ctx.stroke();
      });
      if (key === "father" || key === "player_female") {
        ctx.fillStyle = key === "father" ? "#657C6E" : "#96B89A";
        roundRect(ctx, 4.2 * s, -8.2 * s, 3.2 * s, 2.8 * s, 0.5 * s);
        ctx.fill();
        ctx.strokeStyle = INK_COL;
        ctx.lineWidth = 0.68 * s;
        ctx.stroke();
      }
      ctx.strokeStyle = key === "mother" || key === "father" ? "rgba(226,188,112,0.72)" : "rgba(255,249,235,0.78)";
      ctx.lineWidth = 1.05 * s;
      ctx.beginPath();
      ctx.moveTo(-botW * 0.92, -3.4 * s);
      ctx.quadraticCurveTo(0, 0.2 * s, botW * 0.92, -3.4 * s);
      ctx.stroke();
    }
    function drawUpperTorso25D(ctx, s, key, mainColor) {
      var spec = CHAR_SPECS[key] || CHAR_SPECS.father;
      var topY = spec.neckY * s + 0.5 * s;
      var botY = spec.waistY * s + 2.8 * s;
      var sw = spec.shoulderW * s;
      var ww = sw + 1.5 * s;
      var ug = ctx.createLinearGradient(-ww, topY, ww, botY);
      if (key === "father") {
        ug.addColorStop(0, "#9E8268");
        ug.addColorStop(0.55, "#846951");
        ug.addColorStop(1, "#5E4936");
      } else if (key === "mother") {
        ug.addColorStop(0, "#F1B9AE");
        ug.addColorStop(0.55, "#DD8D7D");
        ug.addColorStop(1, "#B3695B");
      } else if (key === "brother") {
        ug.addColorStop(0, "#90C095");
        ug.addColorStop(0.55, "#6B9C70");
        ug.addColorStop(1, "#4C7650");
      } else if (key === "sister") {
        ug.addColorStop(0, "#FDD0DA");
        ug.addColorStop(0.58, "#EE9EAE");
        ug.addColorStop(1, "#C77384");
      } else if (key === "player_male") {
        ug.addColorStop(0, "#8EC2C8");
        ug.addColorStop(0.55, "#6CA2A9");
        ug.addColorStop(1, "#4A7982");
      } else {
        ug.addColorStop(0, "#99C5A4");
        ug.addColorStop(0.55, "#73A781");
        ug.addColorStop(1, "#4F7E5C");
      }
      ctx.fillStyle = ug;
      ctx.beginPath();
      ctx.moveTo(-sw * 0.65, topY);
      ctx.bezierCurveTo(-sw * 1.05, topY + 1 * s, -sw * 1.1, topY + 4.2 * s, -ww, botY - 1.5 * s);
      ctx.quadraticCurveTo(0, botY + 1.8 * s, ww, botY - 1.5 * s);
      ctx.bezierCurveTo(sw * 1.1, topY + 4.2 * s, sw * 1.05, topY + 1 * s, sw * 0.65, topY);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = INK_COL;
      ctx.lineWidth = 1.05 * s;
      ctx.stroke();
      var beltY = spec.waistY * s;
      ctx.strokeStyle = "rgba(54,32,18,0.34)";
      ctx.lineWidth = 0.72 * s;
      [-3.2, -1.1, 1.3, 3.3].forEach(function(wx2) {
        ctx.beginPath();
        ctx.moveTo(wx2 * s, beltY - 3.4 * s);
        ctx.lineTo(wx2 * 0.85 * s, beltY - 0.8 * s);
        ctx.stroke();
      });
      ctx.fillStyle = spec.beltCol || "#38464E";
      ctx.beginPath();
      ctx.moveTo(-ww * 0.96, beltY - 1 * s);
      ctx.quadraticCurveTo(0, beltY + 1.2 * s, ww * 0.96, beltY - 1 * s);
      ctx.lineTo(ww * 0.98, beltY + 2.2 * s);
      ctx.quadraticCurveTo(0, beltY + 4.2 * s, -ww * 0.98, beltY + 2.2 * s);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = INK_COL;
      ctx.lineWidth = 0.92 * s;
      ctx.stroke();
      if (key === "brother") {
        ctx.strokeStyle = INK_COL;
        ctx.lineWidth = 2.2 * s;
        ctx.beginPath();
        ctx.moveTo(-4.8 * s, topY + 1.5 * s);
        ctx.lineTo(5.8 * s, beltY);
        ctx.stroke();
        ctx.strokeStyle = "#B8844A";
        ctx.lineWidth = 1.45 * s;
        ctx.beginPath();
        ctx.moveTo(-4.8 * s, topY + 1.5 * s);
        ctx.lineTo(5.8 * s, beltY);
        ctx.stroke();
        ctx.fillStyle = "#E6C272";
        ctx.beginPath();
        ctx.arc(1.1 * s, topY + 5.8 * s, 0.85 * s, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = INK_COL;
        ctx.lineWidth = 0.65 * s;
        ctx.stroke();
      }
    }
    function drawUpperArmPart25D(ctx, s, key, side, uLen) {
      var sign = side === "left" ? -1 : 1;
      var capR = 2.4 * s;
      var elbR = 2.3 * s;
      ctx.fillStyle = makeSleeveGrad(ctx, key, -3 * s, -capR, 4 * s, uLen);
      ctx.beginPath();
      ctx.arc(0, 0, capR, Math.PI, 0, false);
      if (sign > 0) {
        ctx.bezierCurveTo(capR + 1.5 * s, uLen * 0.45, elbR + 1.3 * s, uLen * 0.85, elbR, uLen);
        ctx.arc(0, uLen, elbR, 0, Math.PI, false);
        ctx.bezierCurveTo(-elbR * 0.95, uLen * 0.65, -capR, 1.5 * s, -capR, 0);
      } else {
        ctx.bezierCurveTo(capR, 1.5 * s, elbR * 0.95, uLen * 0.65, elbR, uLen);
        ctx.arc(0, uLen, elbR, 0, Math.PI, false);
        ctx.bezierCurveTo(-elbR - 1.3 * s, uLen * 0.85, -capR - 1.5 * s, uLen * 0.45, -capR, 0);
      }
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = INK_COL;
      ctx.lineWidth = 0.95 * s;
      ctx.stroke();
      ctx.fillStyle = "rgba(255,250,238,0.18)";
      ctx.beginPath();
      ctx.ellipse(sign * 0.4 * s, uLen * 0.45, 1.1 * s, uLen * 0.34, sign * 0.08, 0, Math.PI * 2);
      ctx.fill();
    }
    function drawForeArmPart25D(ctx, s, key, side, isFar) {
      var spec = CHAR_SPECS[key] || CHAR_SPECS.father;
      var sign = side === "left" ? -1 : 1;
      var fLen = (spec.foreArmLen || 7.2) * s;
      var elbR = 2.25 * s;
      var isRolledCuff = key === "player_male" || key === "brother" || key === "father" || key === "player_female";
      ctx.fillStyle = makeSleeveGrad(ctx, key, -3 * s, -elbR, 4 * s, fLen);
      ctx.beginPath();
      ctx.arc(0, 0, elbR, Math.PI, 0, false);
      if (sign > 0) {
        ctx.bezierCurveTo(elbR + 1.4 * s, fLen * 0.42, 3.8 * s, fLen * 0.82, 2.9 * s, fLen - 0.6 * s);
        ctx.lineTo(-1.7 * s, fLen - 1.2 * s);
        ctx.bezierCurveTo(-2.1 * s, fLen * 0.55, -elbR, 1 * s, -elbR, 0);
      } else {
        ctx.bezierCurveTo(elbR, 1 * s, 2.1 * s, fLen * 0.55, 1.7 * s, fLen - 1.2 * s);
        ctx.lineTo(-2.9 * s, fLen - 0.6 * s);
        ctx.bezierCurveTo(-3.8 * s, fLen * 0.82, -elbR - 1.4 * s, fLen * 0.42, -elbR, 0);
      }
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = INK_COL;
      ctx.lineWidth = 0.95 * s;
      ctx.stroke();
      if (isRolledCuff) {
        ctx.fillStyle = spec.innerCol || "#FBF4E2";
        ctx.beginPath();
        ctx.ellipse(sign * 0.65 * s, fLen - 0.8 * s, 2.55 * s, 1.25 * s, sign * 0.14, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = INK_COL;
        ctx.lineWidth = 0.88 * s;
        ctx.stroke();
      } else {
        ctx.fillStyle = spec.innerCol || "#FFF9EE";
        ctx.beginPath();
        ctx.moveTo(sign * 2.4 * s, fLen - 0.6 * s);
        ctx.lineTo(sign * 1.9 * s, fLen + 0.5 * s);
        ctx.lineTo(-sign * 1.1 * s, fLen - 0.6 * s);
        ctx.lineTo(-sign * 1.3 * s, fLen - 1.5 * s);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = INK_COL;
        ctx.lineWidth = 0.82 * s;
        ctx.stroke();
      }
      var hx = sign * 0.65 * s, hy = fLen + 0.85 * s;
      ctx.fillStyle = isFar ? "#E5B799" : "#FAD7BD";
      ctx.beginPath();
      ctx.arc(hx, hy, 1.75 * s, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = INK_COL;
      ctx.lineWidth = 0.88 * s;
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(hx - sign * 1.1 * s, hy - 0.5 * s, 0.72 * s, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      if (key === "father" && side === "left") {
        ctx.save();
        ctx.translate(hx + 1.4 * s, hy - 0.5 * s);
        ctx.rotate(0.42);
        var sg = ctx.createLinearGradient(-4.5 * s, -2.6 * s, 4.5 * s, 2.6 * s);
        sg.addColorStop(0, "#F9E8C4");
        sg.addColorStop(1, "#CCA268");
        ctx.fillStyle = sg;
        roundRect(ctx, -4.5 * s, -2.6 * s, 9 * s, 5.2 * s, 1 * s);
        ctx.fill();
        ctx.strokeStyle = INK_COL;
        ctx.lineWidth = 0.85 * s;
        ctx.stroke();
        ctx.fillStyle = "#4B6E57";
        roundRect(ctx, -4.5 * s, -2.6 * s, 2 * s, 5.2 * s, 0.6 * s);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = "#FFFDF5";
        ctx.fillRect(-0.8 * s, -1.8 * s, 4 * s, 1.2 * s);
        ctx.restore();
      } else if (key === "player_female" && side === "right") {
        ctx.save();
        ctx.translate(hx, hy + 2.8 * s);
        ctx.strokeStyle = INK_COL;
        ctx.lineWidth = 1.4 * s;
        ctx.beginPath();
        ctx.arc(0, -1.5 * s, 2.8 * s, Math.PI, 0, false);
        ctx.stroke();
        ctx.strokeStyle = "#C99555";
        ctx.lineWidth = 0.85 * s;
        ctx.beginPath();
        ctx.arc(0, -1.5 * s, 2.8 * s, Math.PI, 0, false);
        ctx.stroke();
        var bk = ctx.createLinearGradient(-3.8 * s, -1 * s, 3.8 * s, 4 * s);
        bk.addColorStop(0, "#DFB371");
        bk.addColorStop(1, "#A47238");
        ctx.fillStyle = bk;
        ctx.beginPath();
        ctx.moveTo(-4 * s, -1 * s);
        ctx.quadraticCurveTo(-3.4 * s, 4 * s, 0, 4.2 * s);
        ctx.quadraticCurveTo(3.4 * s, 4 * s, 4 * s, -1 * s);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = INK_COL;
        ctx.lineWidth = 0.85 * s;
        ctx.stroke();
        ctx.fillStyle = "#73AD64";
        ctx.beginPath();
        ctx.ellipse(-1.2 * s, -1.6 * s, 1.8 * s, 1.1 * s, -0.3, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.beginPath();
        ctx.ellipse(1.4 * s, -1.5 * s, 1.7 * s, 1 * s, 0.3, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = "#FFFDF5";
        ctx.beginPath();
        ctx.arc(0.2 * s, -2 * s, 0.85 * s, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      } else if (key === "mother" && side === "left") {
        ctx.save();
        ctx.translate(hx - 1.1 * s, hy - 3.4 * s);
        ctx.rotate(0.52);
        ctx.strokeStyle = INK_COL;
        ctx.lineWidth = 1 * s;
        ctx.beginPath();
        ctx.moveTo(0, 4 * s);
        ctx.lineTo(0, 7.2 * s);
        ctx.stroke();
        ctx.strokeStyle = "#D95D59";
        ctx.lineWidth = 1 * s;
        ctx.beginPath();
        ctx.moveTo(0, 7.2 * s);
        ctx.quadraticCurveTo(0.8 * s, 8.8 * s, 0.4 * s, 10.2 * s);
        ctx.stroke();
        ctx.fillStyle = "#FFF9EE";
        ctx.beginPath();
        ctx.arc(0, 0, 4.5 * s, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = INK_COL;
        ctx.lineWidth = 0.9 * s;
        ctx.stroke();
        ctx.strokeStyle = "#C99052";
        ctx.lineWidth = 0.65 * s;
        ctx.beginPath();
        ctx.arc(0, 0, 3.8 * s, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = "#6E4C34";
        ctx.lineWidth = 0.6 * s;
        ctx.beginPath();
        ctx.moveTo(-2.2 * s, 2 * s);
        ctx.quadraticCurveTo(0, 0.2 * s, 1.9 * s, -1.5 * s);
        ctx.stroke();
        ctx.fillStyle = "#E8838F";
        ctx.beginPath();
        ctx.arc(0.9 * s, -0.8 * s, 1 * s, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(1.9 * s, -1.4 * s, 0.7 * s, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      } else if (key === "sister" && side === "right") {
        ctx.save();
        ctx.translate(hx, hy);
        ctx.rotate(-0.22);
        ctx.strokeStyle = "#4B7D44";
        ctx.lineWidth = 1.15 * s;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(1.5 * s, -5.4 * s);
        ctx.stroke();
        ctx.fillStyle = "#7BB76E";
        ctx.strokeStyle = INK_COL;
        ctx.lineWidth = 0.65 * s;
        ctx.beginPath();
        ctx.ellipse(0.1 * s, -2.4 * s, 1.3 * s, 0.55 * s, -0.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.beginPath();
        ctx.ellipse(1.5 * s, -3 * s, 1.2 * s, 0.5 * s, 0.45, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        for (var p = 0; p < 5; p++) {
          var pa = p * Math.PI * 2 / 5;
          ctx.fillStyle = "#FCE076";
          ctx.beginPath();
          ctx.arc(1.5 * s + Math.cos(pa) * 1.75 * s, -5.8 * s + Math.sin(pa) * 1.75 * s, 1.18 * s, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        }
        ctx.fillStyle = "#EC8236";
        ctx.beginPath();
        ctx.arc(1.5 * s, -5.8 * s, 0.9 * s, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }
    function drawFaceDome25D(ctx, s, spec) {
      var cy = (spec.faceCy - spec.neckY) * s;
      var r = spec.faceR * s;
      var fg = ctx.createRadialGradient(-r * 0.22, cy - r * 0.16, r * 0.14, 0, cy, r * 1.12);
      fg.addColorStop(0, "#FFF8F2");
      fg.addColorStop(0.58, "#FDE2CC");
      fg.addColorStop(0.88, "#F4C8AA");
      fg.addColorStop(1, "#E2AE8E");
      ctx.fillStyle = fg;
      ctx.beginPath();
      ctx.moveTo(0, cy - r * 0.92);
      ctx.bezierCurveTo(r * 0.94, cy - r * 0.88, r * 1.07, cy - r * 0.06, r * 1, cy + r * 0.46);
      ctx.bezierCurveTo(r * 0.84, cy + r * 0.86, r * 0.34, cy + r * 0.94, 0, cy + r * 0.92);
      ctx.bezierCurveTo(-r * 0.34, cy + r * 0.94, -r * 0.84, cy + r * 0.86, -r * 1, cy + r * 0.46);
      ctx.bezierCurveTo(-r * 1.07, cy - r * 0.06, -r * 0.94, cy - r * 0.88, 0, cy - r * 0.92);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "rgba(255,248,238,0.28)";
      ctx.beginPath();
      ctx.ellipse(0, cy + r * 0.72, r * 0.42, r * 0.12, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = INK_COL;
      ctx.lineWidth = 1.05 * s;
      ctx.stroke();
      ctx.fillStyle = "rgba(165,105,78,0.12)";
      ctx.beginPath();
      ctx.ellipse(0, cy - r * 0.56, r * 0.72, r * 0.16, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    function drawBackHair25D(ctx, s, key, spec) {
      var cy = (spec.faceCy - spec.neckY) * s;
      var r = spec.faceR * s;
      if (key === "player_male") {
        var hatRx = r * 1.92;
        var ug = ctx.createLinearGradient(0, cy - r * 0.85, 0, cy - r * 0.05);
        ug.addColorStop(0, "#5A3D20");
        ug.addColorStop(0.58, "#885F36");
        ug.addColorStop(1, "#AE824F");
        ctx.fillStyle = ug;
        ctx.beginPath();
        ctx.moveTo(-hatRx, cy - r * 0.14);
        ctx.quadraticCurveTo(0, cy - r * 1.1, hatRx, cy - r * 0.14);
        ctx.quadraticCurveTo(0, cy + r * 0.1, -hatRx, cy - r * 0.14);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = INK_COL;
        ctx.lineWidth = Math.max(0.95, 1.05 * s);
        ctx.stroke();
        ctx.strokeStyle = "rgba(61,38,26,0.34)";
        ctx.lineWidth = Math.max(0.55, 0.55 * s);
        for (var ri = -5; ri <= 5; ri++) {
          var bx = ri * hatRx * 0.175;
          ctx.beginPath();
          ctx.moveTo(ri * r * 0.18, cy - r * 0.56);
          ctx.lineTo(bx, cy - r * 0.12);
          ctx.stroke();
        }
        ctx.fillStyle = makeWarmHairGrad(ctx, 0, cy - r * 0.4, 0, cy + r * 0.68);
        [-1, 1].forEach(function(side) {
          ctx.beginPath();
          ctx.moveTo(side * r * 0.78, cy + r * 0.12);
          ctx.quadraticCurveTo(side * r * 1.04, cy + r * 0.34, side * r * 0.9, cy + r * 0.56);
          ctx.quadraticCurveTo(side * r * 0.76, cy + r * 0.42, side * r * 0.68, cy + r * 0.24);
          ctx.closePath();
          ctx.fill();
          ctx.strokeStyle = INK_COL;
          ctx.lineWidth = Math.max(0.75, 0.8 * s);
          ctx.stroke();
        });
        return;
      }
      ctx.fillStyle = makeWarmHairGrad(ctx, 0, cy - r * 1.25, 0, cy + r * 0.45);
      if (key === "father") {
        ctx.beginPath();
        ctx.ellipse(0, cy - r * 0.72, r * 0.96, r * 0.52, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = INK_COL;
        ctx.lineWidth = Math.max(0.75, 0.82 * s);
        ctx.stroke();
      } else if (key === "mother" || key === "player_female") {
        ctx.beginPath();
        ctx.ellipse(0, cy - r * 0.4, r * 1.04, r * 0.68, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = INK_COL;
        ctx.lineWidth = Math.max(0.78, 0.85 * s);
        ctx.stroke();
        [-1, 1].forEach(function(side) {
          ctx.beginPath();
          ctx.moveTo(side * r * 0.86, cy + r * 0.05);
          ctx.quadraticCurveTo(side * r * 1.12, cy + r * 0.36, side * r * 0.88, cy + r * 0.62);
          ctx.quadraticCurveTo(side * r * 0.78, cy + r * 0.38, side * r * 0.74, cy + r * 0.14);
          ctx.closePath();
          ctx.fill();
          ctx.strokeStyle = INK_COL;
          ctx.lineWidth = Math.max(0.75, 0.8 * s);
          ctx.stroke();
        });
      } else if (key === "brother" || key === "sister") {
        [-1, 1].forEach(function(side) {
          ctx.beginPath();
          ctx.arc(side * r * 0.72, cy - r * 0.84, r * 0.42, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = INK_COL;
          ctx.lineWidth = Math.max(0.78, 0.85 * s);
          ctx.stroke();
        });
      }
    }
    function drawFrontHair25D(ctx, s, key, spec) {
      var cy = (spec.faceCy - spec.neckY) * s;
      var r = spec.faceR * s;
      var inkW = Math.max(0.85, 0.95 * s);
      ctx.fillStyle = makeWarmHairGrad(ctx, -r, cy - r * 1.18, r, cy - r * 0.1);
      ctx.strokeStyle = INK_COL;
      ctx.lineWidth = inkW;
      ctx.beginPath();
      ctx.arc(0, cy - r * 0.12, r * 1.03, Math.PI * 1.03, Math.PI * 1.97, false);
      if (key === "player_male") {
        ctx.quadraticCurveTo(r * 0.78, cy - r * 0.24, r * 0.56, cy - r * 0.4);
        ctx.quadraticCurveTo(r * 0.36, cy - r * 0.36, r * 0.18, cy - r * 0.48);
        ctx.quadraticCurveTo(r * 0.04, cy - r * 0.56, -r * 0.14, cy - r * 0.42);
        ctx.quadraticCurveTo(-r * 0.38, cy - r * 0.3, -r * 0.56, cy - r * 0.42);
        ctx.quadraticCurveTo(-r * 0.82, cy - r * 0.22, -r * 1.03, cy - r * 0.12);
      } else if (key === "father") {
        ctx.quadraticCurveTo(r * 0.58, cy - r * 0.42, 0, cy - r * 0.62);
        ctx.quadraticCurveTo(-r * 0.58, cy - r * 0.42, -r * 1.03, cy - r * 0.12);
      } else if (key === "mother") {
        ctx.quadraticCurveTo(r * 0.66, cy - r * 0.26, r * 0.2, cy - r * 0.48);
        ctx.quadraticCurveTo(-r * 0.28, cy - r * 0.36, -r * 1.03, cy - r * 0.12);
      } else if (key === "brother") {
        ctx.lineTo(r * 0.72, cy - r * 0.32);
        ctx.lineTo(r * 0.46, cy - r * 0.48);
        ctx.lineTo(r * 0.22, cy - r * 0.33);
        ctx.lineTo(0, cy - r * 0.5);
        ctx.lineTo(-r * 0.24, cy - r * 0.33);
        ctx.lineTo(-r * 0.48, cy - r * 0.48);
        ctx.lineTo(-r * 0.72, cy - r * 0.32);
        ctx.lineTo(-r * 1.03, cy - r * 0.12);
      } else if (key === "sister") {
        ctx.quadraticCurveTo(r * 0.62, cy - r * 0.26, r * 0.28, cy - r * 0.42);
        ctx.quadraticCurveTo(r * 0.12, cy - r * 0.34, 0, cy - r * 0.46);
        ctx.quadraticCurveTo(-r * 0.12, cy - r * 0.34, -r * 0.28, cy - r * 0.42);
        ctx.quadraticCurveTo(-r * 0.62, cy - r * 0.26, -r * 1.03, cy - r * 0.12);
      } else {
        ctx.quadraticCurveTo(r * 0.6, cy - r * 0.28, r * 0.14, cy - r * 0.5);
        ctx.quadraticCurveTo(-r * 0.2, cy - r * 0.36, -r * 1.03, cy - r * 0.12);
      }
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      [-1, 1].forEach(function(side) {
        ctx.beginPath();
        ctx.moveTo(side * r * 1.02, cy - r * 0.14);
        ctx.quadraticCurveTo(side * r * 1.04, cy + r * 0.22, side * r * 0.8, cy + r * 0.44);
        ctx.quadraticCurveTo(side * r * 0.86, cy + r * 0.16, side * r * 0.88, cy - r * 0.12);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      });
      if (key !== "player_male") {
        drawHairSheen(ctx, 0, cy - r * 0.15, r * 0.98);
      }
      if (key === "player_male") {
        var hbGrad = ctx.createLinearGradient(0, cy - r * 0.64, 0, cy - r * 0.36);
        hbGrad.addColorStop(0, "#FBF6EA");
        hbGrad.addColorStop(1, "#DED5BF");
        ctx.fillStyle = hbGrad;
        ctx.beginPath();
        ctx.moveTo(-r * 1, cy - r * 0.28);
        ctx.quadraticCurveTo(0, cy - r * 0.56, r * 1, cy - r * 0.28);
        ctx.lineTo(r * 1.03, cy - r * 0.48);
        ctx.quadraticCurveTo(0, cy - r * 0.78, -r * 1.03, cy - r * 0.48);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = INK_COL;
        ctx.lineWidth = Math.max(0.8, 0.88 * s);
        ctx.stroke();
        ctx.fillStyle = "#4B3122";
        [
          { x: -r * 0.54, dx: -r * 0.1, dy: r * 0.24 },
          { x: -r * 0.24, dx: r * 0.06, dy: r * 0.2 },
          { x: r * 0.44, dx: r * 0.12, dy: r * 0.23 }
        ].forEach(function(lock) {
          ctx.beginPath();
          ctx.moveTo(lock.x - r * 0.08, cy - r * 0.52);
          ctx.quadraticCurveTo(lock.x + lock.dx * 0.4, cy - r * 0.44, lock.x + lock.dx, cy - r * 0.46 + lock.dy);
          ctx.quadraticCurveTo(lock.x + lock.dx * 0.2, cy - r * 0.38, lock.x + r * 0.08, cy - r * 0.5);
          ctx.closePath();
          ctx.fill();
          ctx.strokeStyle = INK_COL;
          ctx.lineWidth = Math.max(0.65, 0.7 * s);
          ctx.stroke();
        });
        var hatRx = r * 1.92;
        var hatPeakY = cy - r * 1.54;
        var hatGrad = ctx.createLinearGradient(-hatRx * 0.7, hatPeakY, hatRx * 0.7, cy - r * 0.15);
        hatGrad.addColorStop(0, "#F3D999");
        hatGrad.addColorStop(0.48, "#DFB86B");
        hatGrad.addColorStop(1, "#B48440");
        ctx.fillStyle = hatGrad;
        ctx.beginPath();
        ctx.moveTo(-hatRx, cy - r * 0.14);
        ctx.quadraticCurveTo(-hatRx * 0.46, cy - r * 1.24, 0, hatPeakY);
        ctx.quadraticCurveTo(hatRx * 0.46, cy - r * 1.24, hatRx, cy - r * 0.14);
        ctx.quadraticCurveTo(0, cy - r * 0.88, -hatRx, cy - r * 0.14);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = INK_COL;
        ctx.lineWidth = Math.max(1, 1.1 * s);
        ctx.stroke();
        ctx.strokeStyle = "rgba(116,76,34,0.48)";
        ctx.lineWidth = Math.max(0.58, 0.62 * s);
        for (var hi = -6; hi <= 6; hi++) {
          var hx = hi * hatRx * 0.148;
          var hy = cy - r * 0.5 + Math.pow(Math.abs(hi) / 6, 1.5) * r * 0.34;
          ctx.beginPath();
          ctx.moveTo(hi * r * 0.05, hatPeakY + r * 0.06);
          ctx.quadraticCurveTo(hx * 0.52, (hatPeakY + hy) * 0.5 - r * 0.06, hx, hy);
          ctx.stroke();
        }
        [0.34, 0.62, 0.86].forEach(function(tRing) {
          var rxRing = hatRx * tRing;
          var yEnd = hatPeakY + (cy - r * 0.2 - hatPeakY) * Math.pow(tRing, 0.88);
          var yMid = hatPeakY + (cy - r * 0.72 - hatPeakY) * Math.pow(tRing, 0.92);
          ctx.beginPath();
          ctx.moveTo(-rxRing, yEnd);
          ctx.quadraticCurveTo(0, yMid, rxRing, yEnd);
          ctx.stroke();
        });
        ctx.fillStyle = "#4B3122";
        ctx.beginPath();
        ctx.ellipse(r * 0.04, hatPeakY - r * 0.18, r * 0.34, r * 0.26, 0.12, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = INK_COL;
        ctx.lineWidth = inkW;
        ctx.stroke();
        ctx.strokeStyle = "rgba(246,214,174,0.34)";
        ctx.lineWidth = Math.max(0.8, 0.85 * s);
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.arc(r * 0.04, hatPeakY - r * 0.19, r * 0.18, Math.PI * 1.15, Math.PI * 1.75);
        ctx.stroke();
        ctx.strokeStyle = "#7B542A";
        ctx.lineWidth = Math.max(0.95, 1 * s);
        ctx.beginPath();
        ctx.moveTo(-r * 0.36, hatPeakY - r * 0.04);
        ctx.lineTo(r * 0.44, hatPeakY - r * 0.14);
        ctx.stroke();
        ctx.fillStyle = "#EDE2C5";
        roundRect(ctx, -r * 0.28, hatPeakY - r * 0.07, r * 0.6, r * 0.13, r * 0.06);
        ctx.fill();
        ctx.strokeStyle = INK_COL;
        ctx.lineWidth = Math.max(0.68, 0.72 * s);
        ctx.stroke();
      } else if (key === "father") {
        var capGrad = ctx.createLinearGradient(0, cy - r * 1.48, 0, cy - r * 0.95);
        capGrad.addColorStop(0, "#537665");
        capGrad.addColorStop(1, "#344E42");
        ctx.fillStyle = capGrad;
        roundRect(ctx, -4.6 * s, cy - r * 1.46, 9.2 * s, 5.8 * s, 2.2 * s);
        ctx.fill();
        ctx.strokeStyle = INK_COL;
        ctx.lineWidth = inkW;
        ctx.stroke();
        ctx.fillStyle = "#EBDDC0";
        roundRect(ctx, -5 * s, cy - r * 1.08, 10 * s, 1.4 * s, 0.7 * s);
        ctx.fill();
        ctx.strokeStyle = INK_COL;
        ctx.lineWidth = Math.max(0.68, 0.72 * s);
        ctx.stroke();
        ctx.fillStyle = "#B88950";
        roundRect(ctx, -7.8 * s, cy - r * 1.24, 15.6 * s, 1.25 * s, 0.6 * s);
        ctx.fill();
        ctx.stroke();
      } else if (key === "mother") {
        ctx.fillStyle = "#452C1F";
        ctx.beginPath();
        ctx.ellipse(r * 0.6, cy - r * 0.9, r * 0.5, r * 0.39, 0.28, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = INK_COL;
        ctx.lineWidth = inkW;
        ctx.stroke();
        ctx.strokeStyle = "rgba(235,196,158,0.28)";
        ctx.lineWidth = 0.75 * s;
        ctx.beginPath();
        ctx.arc(r * 0.6, cy - r * 0.9, r * 0.28, Math.PI * 0.85, Math.PI * 1.9);
        ctx.stroke();
        ctx.fillStyle = "#D9A754";
        roundRect(ctx, r * 0.28, cy - r * 1.18, 4.3 * s, 1.4 * s, 0.6 * s);
        ctx.fill();
        ctx.strokeStyle = INK_COL;
        ctx.lineWidth = Math.max(0.65, 0.7 * s);
        ctx.stroke();
        ctx.fillStyle = "#F7B4C4";
        for (var m = 0; m < 5; m++) {
          var ma = m * Math.PI * 2 / 5;
          ctx.beginPath();
          ctx.arc(r * 0.56 + Math.cos(ma) * 1.28 * s, cy - r * 1.04 + Math.sin(ma) * 1.28 * s, 0.92 * s, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.fillStyle = "#FFE38A";
        ctx.beginPath();
        ctx.arc(r * 0.56, cy - r * 1.04, 0.72 * s, 0, Math.PI * 2);
        ctx.fill();
      } else if (key === "brother") {
        ctx.fillStyle = "#452C1F";
        [-1, 1].forEach(function(side) {
          ctx.beginPath();
          ctx.arc(side * r * 0.7, cy - r * 0.86, r * 0.39, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = INK_COL;
          ctx.lineWidth = inkW;
          ctx.stroke();
          ctx.strokeStyle = "rgba(235,196,158,0.26)";
          ctx.lineWidth = 0.65 * s;
          ctx.beginPath();
          ctx.arc(side * r * 0.7, cy - r * 0.86, r * 0.23, Math.PI, Math.PI * 1.9);
          ctx.stroke();
          ctx.fillStyle = "#DF554E";
          roundRect(ctx, side * r * 0.7 - 1.8 * s, cy - r * 0.65, 3.6 * s, 1.85 * s, 0.9 * s);
          ctx.fill();
          ctx.strokeStyle = INK_COL;
          ctx.lineWidth = Math.max(0.65, 0.7 * s);
          ctx.stroke();
          ctx.fillStyle = "#452C1F";
        });
      } else if (key === "sister") {
        [-1, 1].forEach(function(sideS) {
          ctx.fillStyle = "#452C1F";
          ctx.beginPath();
          ctx.arc(sideS * r * 0.72, cy - r * 0.86, r * 0.4, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = INK_COL;
          ctx.lineWidth = inkW;
          ctx.stroke();
          ctx.strokeStyle = "rgba(235,196,158,0.26)";
          ctx.lineWidth = 0.65 * s;
          ctx.beginPath();
          ctx.arc(sideS * r * 0.72, cy - r * 0.86, r * 0.24, Math.PI, Math.PI * 1.9);
          ctx.stroke();
          var fx = sideS * r * 0.73, fy = cy - r * 0.64;
          ctx.fillStyle = "#F7AAB9";
          for (var fp = 0; fp < 5; fp++) {
            var fa = fp * Math.PI * 2 / 5;
            ctx.beginPath();
            ctx.arc(fx + Math.cos(fa) * 1.18 * s, fy + Math.sin(fa) * 1.18 * s, 0.85 * s, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.fillStyle = "#FFE28A";
          ctx.beginPath();
          ctx.arc(fx, fy, 0.7 * s, 0, Math.PI * 2);
          ctx.fill();
        });
      } else {
        [-1, 1].forEach(function(sideF) {
          ctx.fillStyle = "#452C1F";
          ctx.beginPath();
          ctx.arc(sideF * r * 0.62, cy - r * 0.94, r * 0.38, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = INK_COL;
          ctx.lineWidth = inkW;
          ctx.stroke();
          ctx.fillStyle = "#7DC9A4";
          roundRect(ctx, sideF * r * 0.62 - 2 * s, cy - r * 0.72, 4 * s, 1.7 * s, 0.8 * s);
          ctx.fill();
          ctx.strokeStyle = INK_COL;
          ctx.lineWidth = Math.max(0.65, 0.7 * s);
          ctx.stroke();
          var ffx = sideF * r * 0.66, ffy = cy - r * 0.82;
          ctx.fillStyle = "#FFFDF5";
          for (var p = 0; p < 5; p++) {
            var pa = p * Math.PI * 2 / 5;
            ctx.beginPath();
            ctx.arc(ffx + Math.cos(pa) * 1.15 * s, ffy + Math.sin(pa) * 1.15 * s, 0.82 * s, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.fillStyle = "#F7CA5E";
          ctx.beginPath();
          ctx.arc(ffx, ffy, 0.62 * s, 0, Math.PI * 2);
          ctx.fill();
        });
      }
    }
    function drawLiveHairTassels25D(ctx, s, key, cy, r, lagWave, walkB) {
      var sway = lagWave * (0.95 + walkB * 1.7);
      if (key === "mother") {
        ctx.save();
        ctx.strokeStyle = "rgba(222,184,110,0.92)";
        ctx.lineWidth = Math.max(0.8, 0.8 * s);
        ctx.beginPath();
        ctx.moveTo(r * 0.88, cy - r * 0.7);
        ctx.quadraticCurveTo(r * 0.96 + sway * 0.5 * s, cy - r * 0.44, r * 0.94 + sway * s, cy - r * 0.22);
        ctx.stroke();
        ctx.fillStyle = "#FFFDF7";
        ctx.beginPath();
        ctx.arc(r * 0.94 + sway * 0.45 * s, cy - r * 0.46, 0.95 * s, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = INK_COL;
        ctx.lineWidth = 0.55 * s;
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(r * 0.94 + sway * s, cy - r * 0.22, 1.15 * s, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      } else if (key === "player_female") {
        ctx.save();
        ctx.strokeStyle = "#6FB591";
        ctx.lineWidth = Math.max(1, 1.1 * s);
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(r * 0.8, cy - r * 0.66);
        ctx.quadraticCurveTo(r * 0.92 + sway * 0.4 * s, cy - r * 0.36, r * 0.86 + sway * 0.8 * s, cy - r * 0.12);
        ctx.stroke();
        ctx.restore();
      } else if (key === "sister" || key === "brother") {
        ctx.save();
        ctx.strokeStyle = key === "sister" ? "#F293A6" : "#DF554E";
        ctx.lineWidth = Math.max(1, 1.1 * s);
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(-r * 0.86, cy - r * 0.6);
        ctx.quadraticCurveTo(-r * 0.98 + sway * 0.4 * s, cy - r * 0.3, -r * 0.92 + sway * 0.8 * s, cy - r * 0.08);
        ctx.moveTo(r * 0.86, cy - r * 0.6);
        ctx.quadraticCurveTo(r * 0.98 + sway * 0.4 * s, cy - r * 0.3, r * 0.92 + sway * 0.8 * s, cy - r * 0.08);
        ctx.stroke();
        ctx.restore();
      } else if (key === "player_male") {
        ctx.save();
        ctx.fillStyle = "#EAE2CE";
        ctx.strokeStyle = INK_COL;
        ctx.lineWidth = Math.max(0.75, 0.8 * s);
        ctx.beginPath();
        ctx.moveTo(r * 0.88, cy - r * 0.24);
        ctx.quadraticCurveTo(r * 1.16 + sway * 0.5 * s, cy + r * 0.08, r * 1.06 + sway * s, cy + r * 0.44);
        ctx.lineTo(r * 0.86 + sway * s, cy + r * 0.4);
        ctx.quadraticCurveTo(r * 0.94 + sway * 0.4 * s, cy + r * 0.08, r * 0.78, cy - r * 0.2);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }
    }
    function drawLiveFaceExpr25D(ctx, cy, r, spec, yaw, blinkB, expr, exprB, speakB, sec) {
      var ox = yaw * r * 0.27;
      var isHappy = expr === "happy" || expr === "love";
      var isSurprise = expr === "surprise";
      var happyAmt = spec.defaultSmile ? isSurprise ? Math.max(0, 1 - exprB) : 1 : isHappy ? exprB : 0;
      var browLift = (isHappy ? 0.04 * exprB : 0) + (isSurprise ? 0.09 * exprB : 0);
      var eyeLx = -r * (0.33 - Math.max(0, -yaw) * 0.08) + ox;
      var eyeRx = r * (0.33 - Math.max(0, yaw) * 0.08) + ox;
      var scaleL = 1 - Math.max(0, -yaw) * 0.22;
      var scaleR = 1 - Math.max(0, yaw) * 0.22;
      var blushBoost = 1 + (isHappy ? exprB * 0.45 : 0);
      var blushRgb = expr === "love" ? "245,102,125" : "240,128,128";
      ctx.save();
      [{ x: -r * (0.47 - Math.max(0, -yaw) * 0.08) + ox, sc: scaleL }, { x: r * (0.47 - Math.max(0, yaw) * 0.08) + ox, sc: scaleR }].forEach(function(bl) {
        var bR = r * 0.23 * bl.sc;
        var by = cy + r * 0.28;
        var bg = ctx.createRadialGradient(bl.x, by, bR * 0.08, bl.x, by, bR);
        bg.addColorStop(0, "rgba(" + blushRgb + "," + Math.min(0.62, 0.38 * blushBoost).toFixed(2) + ")");
        bg.addColorStop(1, "rgba(" + blushRgb + ",0)");
        ctx.fillStyle = bg;
        ctx.beginPath();
        ctx.ellipse(bl.x, by, bR, bR * 0.56, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "rgba(222,96,96,0.34)";
        ctx.lineWidth = Math.max(0.55, r * 0.045);
        ctx.lineCap = "round";
        [-0.045, 0.035].forEach(function(dx) {
          ctx.beginPath();
          ctx.moveTo(bl.x + r * dx * bl.sc, by + r * 0.03);
          ctx.lineTo(bl.x + r * (dx - 0.04) * bl.sc, by - r * 0.04);
          ctx.stroke();
        });
      });
      ctx.restore();
      ctx.strokeStyle = "#3B2214";
      ctx.lineWidth = Math.max(0.95, r * 0.084);
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(eyeLx - r * 0.14 * scaleL, cy - r * (0.21 + browLift));
      ctx.quadraticCurveTo(eyeLx, cy - r * (0.29 + browLift), eyeLx + r * 0.13 * scaleL, cy - r * (0.22 + browLift));
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(eyeRx - r * 0.13 * scaleR, cy - r * (0.22 + browLift));
      ctx.quadraticCurveTo(eyeRx, cy - r * (0.29 + browLift), eyeRx + r * 0.14 * scaleR, cy - r * (0.21 + browLift));
      ctx.stroke();
      var noseX = ox + yaw * r * 0.06;
      ctx.strokeStyle = "rgba(135,78,52,0.58)";
      ctx.lineWidth = Math.max(0.65, r * 0.052);
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.arc(noseX, cy + r * 0.18, r * 0.038, yaw >= 0 ? -0.35 : Math.PI * 0.65, yaw >= 0 ? 1.15 : Math.PI * 1.15);
      ctx.stroke();
      var openOpacity = Math.max(0, 1 - happyAmt);
      var lidScale = Math.max(0.12, 1 - blinkB * 0.92);
      var surpriseScale = isSurprise ? 1 + exprB * 0.14 : 1;
      if (openOpacity > 0.06) {
        ctx.save();
        ctx.globalAlpha = openOpacity;
        [{ x: eyeLx, sc: scaleL, side: -1 }, { x: eyeRx, sc: scaleR, side: 1 }].forEach(function(eye) {
          var cxE = eye.x;
          var cyE = cy + r * 0.03;
          var erx = r * 0.165 * eye.sc * surpriseScale;
          var ery = r * 0.205 * lidScale * surpriseScale;
          if (blinkB > 0.72) {
            ctx.strokeStyle = INK_COL;
            ctx.lineWidth = Math.max(1, r * 0.088);
            ctx.lineCap = "round";
            ctx.beginPath();
            ctx.moveTo(cxE - erx, cyE);
            ctx.quadraticCurveTo(cxE, cyE + r * 0.05, cxE + erx, cyE);
            ctx.stroke();
          } else {
            ctx.fillStyle = "#FFFDF9";
            ctx.beginPath();
            ctx.ellipse(cxE, cyE, erx * 1.12, ery * 0.95, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = "rgba(165,120,92,0.20)";
            ctx.beginPath();
            ctx.ellipse(cxE, cyE - ery * 0.42, erx * 1.04, ery * 0.44, 0, Math.PI, Math.PI * 2);
            ctx.fill();
            var ig = ctx.createLinearGradient(cxE, cyE - ery, cxE, cyE + ery);
            ig.addColorStop(0, "#2B170C");
            ig.addColorStop(0.55, "#643A21");
            ig.addColorStop(1, "#B87E48");
            ctx.fillStyle = ig;
            ctx.beginPath();
            ctx.ellipse(cxE, cyE, erx * 0.96, ery * 0.96, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = "#2B170C";
            ctx.lineWidth = Math.max(0.65, r * 0.048);
            ctx.stroke();
            ctx.fillStyle = "#211108";
            ctx.beginPath();
            ctx.ellipse(cxE, cyE - ery * 0.04, erx * 0.42, ery * 0.45, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = "#2C170C";
            ctx.lineWidth = Math.max(1.2, r * 0.115);
            ctx.lineCap = "round";
            ctx.beginPath();
            ctx.ellipse(cxE, cyE - r * 0.015, erx * 1.15, ery * 0.98, 0, Math.PI * 1.03, Math.PI * 1.97);
            ctx.stroke();
            if (!spec.hasBeard && spec.shoeType !== "sandal") {
              ctx.beginPath();
              ctx.moveTo(cxE + eye.side * erx * 1.06, cyE - r * 0.02);
              ctx.lineTo(cxE + eye.side * erx * 1.24, cyE - r * 0.07);
              ctx.stroke();
            }
            ctx.strokeStyle = "rgba(130,82,54,0.38)";
            ctx.lineWidth = Math.max(0.55, r * 0.042);
            ctx.beginPath();
            ctx.ellipse(cxE, cyE - r * 0.075, erx * 0.88, ery * 0.82, 0, Math.PI * 1.16, Math.PI * 1.84);
            ctx.stroke();
            ctx.fillStyle = "#FFFFFF";
            ctx.beginPath();
            ctx.arc(cxE - erx * 0.28, cyE - ery * 0.3, erx * 0.35, 0, Math.PI * 2);
            ctx.fill();
            ctx.beginPath();
            ctx.arc(cxE + erx * 0.26, cyE + ery * 0.3, erx * 0.16, 0, Math.PI * 2);
            ctx.fill();
          }
        });
        ctx.restore();
      }
      if (happyAmt > 0.06) {
        ctx.save();
        ctx.globalAlpha = happyAmt;
        [{ x: eyeLx, sc: scaleL, side: -1 }, { x: eyeRx, sc: scaleR, side: 1 }].forEach(function(eye) {
          var ex = eye.x, ey = cy + r * 0.06;
          var hw = r * 0.165 * eye.sc;
          ctx.fillStyle = "rgba(244,158,154,0.22)";
          ctx.beginPath();
          ctx.ellipse(ex, ey + r * 0.04, hw * 0.85, r * 0.045, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = "#331C0F";
          ctx.beginPath();
          ctx.moveTo(ex - hw, ey);
          ctx.quadraticCurveTo(ex, ey - r * 0.14, ex + hw, ey);
          ctx.quadraticCurveTo(ex, ey - r * 0.055, ex - hw, ey);
          ctx.closePath();
          ctx.fill();
          if (!spec.hasBeard && spec.shoeType !== "sandal") {
            ctx.strokeStyle = "#331C0F";
            ctx.lineWidth = Math.max(0.68, r * 0.052);
            ctx.lineCap = "round";
            ctx.beginPath();
            ctx.moveTo(ex + eye.side * hw * 0.85, ey - r * 0.01);
            ctx.lineTo(ex + eye.side * hw * 1.12, ey - r * 0.05);
            ctx.stroke();
          }
        });
        ctx.restore();
      }
      var mouthOpen = (isHappy ? exprB * 0.55 : 0) + speakB * (0.35 + 0.38 * Math.abs(Math.sin(sec * 10)));
      if (mouthOpen > 0.22) {
        ctx.fillStyle = "#DF7B74";
        ctx.beginPath();
        ctx.ellipse(ox, cy + r * 0.43, r * (0.115 + mouthOpen * 0.03), r * (0.045 + mouthOpen * 0.06), 0, 0, Math.PI);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = INK_COL;
        ctx.lineWidth = Math.max(0.65, r * 0.05);
        ctx.stroke();
      }
      ctx.strokeStyle = "#6E352A";
      ctx.lineWidth = Math.max(0.84, r * 0.068);
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.arc(ox, cy + r * 0.37, r * (0.13 + happyAmt * 0.03), 0.19 * Math.PI, 0.81 * Math.PI);
      ctx.stroke();
      if (spec.hasBeard) {
        ctx.strokeStyle = "#4B3122";
        ctx.lineWidth = Math.max(0.75, r * 0.06);
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(ox - r * 0.2, cy + r * 0.36);
        ctx.quadraticCurveTo(ox, cy + r * 0.44, ox + r * 0.2, cy + r * 0.36);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(ox, cy + r * 0.68);
        ctx.lineTo(ox, cy + r * 0.86);
        ctx.stroke();
      }
    }
    function drawInteractParticles(ctx, s, spec, interB, expr, sec, phase) {
      var alpha = Math.min(1, Math.sin(Math.min(1, interB) * Math.PI) * 1.3);
      var topY = (spec.faceCy - spec.faceR - 14) * s;
      ctx.save();
      ctx.globalAlpha = alpha;
      for (var i = 0; i < 2; i++) {
        var lift = ((1 - interB) * 14 + i * 6) * s;
        var px = (i === 0 ? -11 : 12) * s + Math.sin(sec * 4 + i * 2 + phase) * 2.5 * s;
        var py = topY - lift;
        if (expr === "love" || i === 0) {
          var hs = (i === 0 ? 3.2 : 2.3) * s;
          ctx.fillStyle = i === 0 ? "#E85A6B" : "#F68D9C";
          ctx.beginPath();
          ctx.moveTo(px, py + hs * 0.7);
          ctx.bezierCurveTo(px - hs, py - hs * 0.2, px - hs * 0.4, py - hs * 1.1, px, py - hs * 0.35);
          ctx.bezierCurveTo(px + hs * 0.4, py - hs * 1.1, px + hs, py - hs * 0.2, px, py + hs * 0.7);
          ctx.fill();
        } else {
          var ss = 3.6 * s;
          ctx.fillStyle = "#F7C948";
          ctx.beginPath();
          ctx.moveTo(px, py - ss);
          ctx.lineTo(px + ss * 0.3, py - ss * 0.3);
          ctx.lineTo(px + ss, py);
          ctx.lineTo(px + ss * 0.3, py + ss * 0.3);
          ctx.lineTo(px, py + ss);
          ctx.lineTo(px - ss * 0.3, py + ss * 0.3);
          ctx.lineTo(px - ss, py);
          ctx.lineTo(px - ss * 0.3, py - ss * 0.3);
          ctx.closePath();
          ctx.fill();
        }
      }
      ctx.restore();
    }
    function drawHairSheen(ctx, cx, cy, r) {
      ctx.save();
      ctx.strokeStyle = "rgba(255,244,226,0.28)";
      ctx.lineWidth = Math.max(1.1, r * 0.11);
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.arc(cx, cy, r * 0.74, Math.PI * 1.18, Math.PI * 1.54);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(cx, cy, r * 0.74, Math.PI * 1.66, Math.PI * 1.82);
      ctx.stroke();
      ctx.restore();
    }
    function capsule(ctx, x, y, w, h, text, color) {
      ctx.fillStyle = "rgba(60,45,30,0.18)";
      roundRect(ctx, x, y + 2, w, h, h / 2);
      ctx.fill();
      ctx.fillStyle = color || "#8B6F47";
      roundRect(ctx, x, y, w, h, h / 2);
      ctx.fill();
      ctx.fillStyle = "rgba(255,255,255,0.22)";
      roundRect(ctx, x + 3, y + 2, w - 6, h * 0.4, h * 0.2);
      ctx.fill();
      if (text) {
        ctx.fillStyle = "#FFFDF6";
        ctx.font = "bold 11px sans-serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(text, x + w / 2, y + h / 2 + 1);
      }
    }
    function badge(ctx, x, y, r) {
      r = r || 4;
      ctx.fillStyle = "#D9534F";
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#FFFDF6";
      ctx.lineWidth = 1;
      ctx.stroke();
    }
    function wrapText(ctx, text, x, y, maxWidth, lineHeight, maxLines) {
      var chars = String(text).split(""), line = "", n = 0;
      for (var i = 0; i < chars.length; i++) {
        var test = line + chars[i];
        if (ctx.measureText(test).width > maxWidth && line) {
          ctx.fillText(line, x, y + n * lineHeight);
          n++;
          if (maxLines && n >= maxLines) return;
          line = chars[i];
        } else line = test;
      }
      if (line) ctx.fillText(line, x, y + n * lineHeight);
    }
    function drawBar(ctx, r, ratio, color, label) {
      ctx.save();
      ctx.fillStyle = "#EAE0CC";
      roundRect(ctx, r.x, r.y, r.w, r.h, r.h / 2);
      ctx.fill();
      ctx.strokeStyle = "rgba(110,75,40,0.28)";
      ctx.lineWidth = 1;
      ctx.stroke();
      var fw = Math.max(0, Math.min(r.w, r.w * ratio));
      if (fw > 2) {
        ctx.fillStyle = color;
        roundRect(ctx, r.x, r.y, fw, r.h, Math.min(r.h / 2, fw / 2));
        ctx.fill();
        ctx.fillStyle = "rgba(255,255,255,0.24)";
        roundRect(ctx, r.x + 2, r.y + 1.5, Math.max(2, fw - 4), r.h * 0.36, r.h * 0.2);
        ctx.fill();
      }
      if (label) {
        ctx.font = "bold 10px sans-serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.strokeStyle = "rgba(255,252,244,0.85)";
        ctx.lineWidth = 2.5;
        if (ratio > 0.55) {
          ctx.strokeStyle = "rgba(35,22,10,0.65)";
          ctx.strokeText(label, r.x + r.w / 2, r.y + r.h / 2 + 0.5);
          ctx.fillStyle = "#FFFDF6";
        } else {
          ctx.strokeText(label, r.x + r.w / 2, r.y + r.h / 2 + 0.5);
          ctx.fillStyle = "#4A3420";
        }
        ctx.fillText(label, r.x + r.w / 2, r.y + r.h / 2 + 0.5);
      }
      ctx.restore();
    }
    function drawCompressedShadow25D(ctx, cx, cy, outerR, innerR) {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(1, 0.45);
      ctx.fillStyle = "rgba(34,20,8,0.13)";
      ctx.beginPath();
      ctx.arc(1.8, 1.2, outerR, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "rgba(34,20,8,0.32)";
      ctx.beginPath();
      ctx.arc(0, 0, innerR, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    function project25D(wx2, wz, rect, cam) {
      var yaw = cam && cam.yaw || 0;
      var cosA = Math.cos(yaw);
      var sinA = Math.sin(yaw);
      var rx = wx2 * cosA - wz * sinA;
      var rz = wx2 * sinA + wz * cosA;
      var camDist = 3.6;
      var persp = camDist / Math.max(1.5, camDist - rz * 0.56);
      var depthScale = Math.max(0.84, Math.min(1.22, persp));
      var sx = rect.x + rect.w * (0.5 + rx * 0.44 * depthScale);
      var sy = rect.y + rect.h * (0.695 + rz * 0.125 * (0.94 + rz * 0.06));
      return { sx, sy, rx, rz, scale: depthScale };
    }
    function drawCourtyardProp25D(ctx, propKey, cx, cy, scale, cache, dpr, t) {
      scale = scale || 1;
      var sTag = Math.round(scale * 100);
      var ssDpr = Math.max(2, dpr || 1);
      var sprW = 76, sprH = 84, ox = 38, oy = 68;
      ctx.save();
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      ctx.translate(cx, cy);
      drawCompressedShadow25D(ctx, 1.5 * scale, 1 * scale, 15 * scale, 11 * scale);
      if (cache) {
        var spr = cache.get("prop25d_v1_" + propKey + "_" + sTag, sprW, sprH, ssDpr, function(c) {
          c.save();
          c.imageSmoothingEnabled = true;
          c.imageSmoothingQuality = "high";
          c.translate(ox, oy);
          renderPropSprite25D(c, propKey, scale);
          c.restore();
        });
        ctx.drawImage(spr, -ox, -oy, sprW, sprH);
      } else {
        renderPropSprite25D(ctx, propKey, scale);
      }
      if (propKey === "lantern") {
        var glow = 0.45 + 0.35 * Math.sin((t || 0) * 32e-4);
        ctx.fillStyle = "rgba(255,214,118," + (glow * 0.32).toFixed(2) + ")";
        ctx.beginPath();
        ctx.arc(0, -29 * scale, 11 * scale, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
    function renderPropSprite25D(ctx, propKey, s) {
      if (propKey === "basket") {
        var bg = ctx.createLinearGradient(-10 * s, -16 * s, 10 * s, 0);
        bg.addColorStop(0, "#D4A564");
        bg.addColorStop(0.55, "#B27F41");
        bg.addColorStop(1, "#7B5224");
        ctx.fillStyle = bg;
        ctx.beginPath();
        ctx.moveTo(-10 * s, -14 * s);
        ctx.quadraticCurveTo(-9.5 * s, -2 * s, -7 * s, 0);
        ctx.quadraticCurveTo(0, 3 * s, 7 * s, 0);
        ctx.quadraticCurveTo(9.5 * s, -2 * s, 10 * s, -14 * s);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = "rgba(68,40,16,0.45)";
        ctx.lineWidth = 0.8;
        ctx.stroke();
        ctx.strokeStyle = "rgba(72,42,16,0.28)";
        ctx.lineWidth = 0.7;
        [-9.5, -5.5].forEach(function(yy) {
          ctx.beginPath();
          ctx.moveTo(-8.6 * s, yy * s);
          ctx.quadraticCurveTo(0, (yy + 2.2) * s, 8.6 * s, yy * s);
          ctx.stroke();
        });
        ctx.save();
        ctx.translate(0, -14 * s);
        ctx.scale(1, 0.45);
        ctx.fillStyle = "#5C3B19";
        ctx.beginPath();
        ctx.arc(0, 0, 10 * s, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "#E6C285";
        ctx.lineWidth = 2.2 * s;
        ctx.stroke();
        ctx.restore();
        ctx.fillStyle = "#6FA664";
        ctx.beginPath();
        ctx.ellipse(-3 * s, -15.5 * s, 4.5 * s, 3 * s, -0.3, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#8BC47A";
        ctx.beginPath();
        ctx.ellipse(2.5 * s, -16 * s, 4.2 * s, 3 * s, 0.35, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#D96459";
        ctx.beginPath();
        ctx.arc(-0.5 * s, -17 * s, 2.2 * s, 0, Math.PI * 2);
        ctx.fill();
      } else if (propKey === "stoneTea") {
        var sg = ctx.createLinearGradient(-11 * s, -13 * s, 11 * s, 0);
        sg.addColorStop(0, "#D4DBD2");
        sg.addColorStop(0.5, "#A9B5A8");
        sg.addColorStop(1, "#798778");
        ctx.fillStyle = sg;
        ctx.beginPath();
        ctx.moveTo(-10.5 * s, -12 * s);
        ctx.lineTo(-9.5 * s, -1 * s);
        ctx.quadraticCurveTo(0, 2.5 * s, 9.5 * s, -1 * s);
        ctx.lineTo(10.5 * s, -12 * s);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = "rgba(54,64,52,0.42)";
        ctx.lineWidth = 0.8;
        ctx.stroke();
        ctx.save();
        ctx.translate(0, -12 * s);
        ctx.scale(1, 0.45);
        ctx.fillStyle = "#E3E8DF";
        ctx.beginPath();
        ctx.arc(0, 0, 11 * s, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "rgba(72,84,70,0.45)";
        ctx.lineWidth = 1.2 * s;
        ctx.stroke();
        ctx.restore();
        ctx.fillStyle = "#73A694";
        ctx.beginPath();
        ctx.ellipse(-2 * s, -14.8 * s, 3.4 * s, 2.7 * s, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "#3C6658";
        ctx.lineWidth = 0.7;
        ctx.stroke();
        ctx.fillStyle = "#F7F3E6";
        ctx.beginPath();
        ctx.arc(-2 * s, -17.3 * s, 1.3 * s, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#DCECE4";
        ctx.beginPath();
        ctx.ellipse(4.2 * s, -13.2 * s, 1.8 * s, 1.2 * s, 0, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.fillStyle = "#6D492A";
        roundRect(ctx, -2.5 * s, -25 * s, 5 * s, 25 * s, 1.5 * s);
        ctx.fill();
        ctx.strokeStyle = "rgba(42,24,10,0.45)";
        ctx.lineWidth = 0.75;
        ctx.stroke();
        ctx.fillStyle = "#7D5533";
        roundRect(ctx, -5 * s, -36 * s, 10 * s, 2.5 * s, 1);
        ctx.fill();
        var lg = ctx.createRadialGradient(-1 * s, -29 * s, 1, 0, -29 * s, 6 * s);
        lg.addColorStop(0, "#FFF6CC");
        lg.addColorStop(1, "#E6A74E");
        ctx.fillStyle = lg;
        ctx.beginPath();
        ctx.ellipse(0, -29 * s, 4.6 * s, 5.8 * s, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "#6E451F";
        ctx.lineWidth = 0.8;
        ctx.stroke();
        ctx.fillStyle = "#4A311B";
        ctx.beginPath();
        ctx.moveTo(-6 * s, -34.5 * s);
        ctx.lineTo(0, -39.5 * s);
        ctx.lineTo(6 * s, -34.5 * s);
        ctx.closePath();
        ctx.fill();
      }
    }
    function depthSort(items) {
      return items.slice().sort(function(a, b) {
        var ay = a.footY !== void 0 ? a.footY : a.y || 0;
        var by = b.footY !== void 0 ? b.footY : b.y || 0;
        return ay - by;
      });
    }
    function sakura(ctx, cx, cy, scale) {
      scale = scale || 1;
      ctx.fillStyle = "rgba(80,60,70,0.14)";
      ctx.beginPath();
      ctx.ellipse(cx, cy, 42 * scale, 12 * scale, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#8B6F5A";
      roundRect(ctx, cx - 7 * scale, cy - 78 * scale, 14 * scale, 78 * scale, 4);
      ctx.fill();
      ctx.fillStyle = "#9C7E68";
      roundRect(ctx, cx - 3 * scale, cy - 70 * scale, 4 * scale, 60 * scale, 2);
      ctx.fill();
      var blobs = [
        { dx: 0, dy: -104, r: 44 },
        { dx: -34, dy: -88, r: 32 },
        { dx: 34, dy: -88, r: 32 },
        { dx: -20, dy: -126, r: 28 },
        { dx: 22, dy: -124, r: 28 }
      ];
      var pg = ctx.createRadialGradient(cx - 12 * scale, cy - 120 * scale, 4 * scale, cx, cy - 100 * scale, 60 * scale);
      pg.addColorStop(0, "#FFE0EC");
      pg.addColorStop(0.6, "#F7B8D2");
      pg.addColorStop(1, "#E89BBE");
      blobs.forEach(function(b) {
        ctx.fillStyle = pg;
        ctx.beginPath();
        ctx.arc(cx + b.dx * scale, cy + b.dy * scale, b.r * scale, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.fillStyle = "rgba(255,255,255,0.6)";
      for (var i = 0; i < 9; i++) {
        var a = i * 0.7, rr = (18 + i * 13 % 30) * scale;
        ctx.beginPath();
        ctx.arc(cx + Math.cos(a) * rr, cy - 102 * scale + Math.sin(a) * rr * 0.6, 2.2 * scale, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    function waterfall(ctx, x, y, w, h) {
      var g = ctx.createLinearGradient(x, y, x, y + h);
      g.addColorStop(0, "#BFE8F0");
      g.addColorStop(0.5, "#8FD0E4");
      g.addColorStop(1, "#D8F2F6");
      ctx.fillStyle = g;
      roundRect(ctx, x, y, w, h, w * 0.3);
      ctx.fill();
      ctx.strokeStyle = "rgba(255,255,255,0.55)";
      ctx.lineWidth = 2;
      for (var i = 0; i < 4; i++) {
        var sx = x + (i + 0.6) * w / 5;
        ctx.beginPath();
        ctx.moveTo(sx, y + 6);
        ctx.lineTo(sx + (i % 2 ? 3 : -3), y + h - 6);
        ctx.stroke();
      }
      ctx.fillStyle = "rgba(255,255,255,0.7)";
      ctx.beginPath();
      ctx.ellipse(x + w / 2, y + h, w * 0.7, h * 0.1, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    function pond(ctx, cx, cy, rx, ry) {
      ctx.fillStyle = "#C8A882";
      ctx.beginPath();
      ctx.ellipse(cx, cy + ry * 0.18, rx * 1.05, ry * 1.05, 0, 0, Math.PI * 2);
      ctx.fill();
      var g = ctx.createRadialGradient(cx - rx * 0.3, cy - ry * 0.3, 2, cx, cy, rx);
      g.addColorStop(0, "#CFF0F2");
      g.addColorStop(0.7, "#94D9E0");
      g.addColorStop(1, "#6FB8C8");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "rgba(255,255,255,0.55)";
      ctx.lineWidth = 1.5;
      for (var i = 0; i < 3; i++) {
        ctx.beginPath();
        ctx.ellipse(cx, cy, rx * (0.3 + i * 0.2), ry * (0.3 + i * 0.2), 0, 0, Math.PI * 2);
        ctx.stroke();
      }
    }
    function flowers(ctx, cx, cy, n, color) {
      color = color || "#F7C8D8";
      for (var i = 0; i < (n || 6); i++) {
        var a = i * 1.1, r = i * 7 % 14;
        var fx = cx + Math.cos(a) * r, fy = cy + Math.sin(a) * r * 0.5;
        ctx.fillStyle = i % 2 ? color : "#FFF3D8";
        for (var p = 0; p < 5; p++) {
          var pa = p * Math.PI * 2 / 5;
          ctx.beginPath();
          ctx.arc(fx + Math.cos(pa) * 2.5, fy + Math.sin(pa) * 2.5, 2, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.fillStyle = "#F2C94C";
        ctx.beginPath();
        ctx.arc(fx, fy, 1.6, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    function path(ctx, cx, cy, w, h) {
      ctx.fillStyle = "#E4DAC6";
      for (var i = 0; i < 6; i++) {
        var sx = cx - w / 2 + i * w / 6 + i * 7 % 5;
        var sy = cy + i * h / 6;
        ctx.beginPath();
        ctx.ellipse(sx, sy, w / 7, h / 14, 0, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    function roundIcon(ctx, cx, cy, r, color, emoji) {
      ctx.fillStyle = "rgba(60,45,30,0.2)";
      ctx.beginPath();
      ctx.arc(cx, cy + 3, r, 0, Math.PI * 2);
      ctx.fill();
      var g = ctx.createLinearGradient(cx, cy - r, cx, cy + r);
      g.addColorStop(0, "#FFFDF6");
      g.addColorStop(1, "#F0E6D2");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = color || "#C8A882";
      ctx.lineWidth = 3;
      ctx.stroke();
      ctx.fillStyle = color || "#8B6F47";
      ctx.beginPath();
      ctx.arc(cx, cy, r * 0.66, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#FFFDF6";
      ctx.font = "bold " + Math.round(r * 0.8) + "px sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(emoji || "\xB7", cx, cy + 1);
    }
    function levelBadge(ctx, cx, cy, r, lv) {
      ctx.fillStyle = "#6F8F6A";
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#FFFDF6";
      ctx.lineWidth = 3;
      ctx.stroke();
      ctx.fillStyle = "#FFFDF6";
      ctx.font = "bold " + Math.round(r * 0.9) + "px sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(String(lv), cx, cy);
      ctx.font = Math.round(r * 0.32) + "px sans-serif";
      ctx.fillText("\u7EA7", cx, cy + r * 0.55);
    }
    function drawWoodGrain(ctx, x, y, w, h, vertical, seed) {
      ctx.save();
      seed = seed || 1;
      var count = Math.max(4, Math.floor((vertical ? w : h) / 7));
      ctx.lineWidth = 1;
      for (var i = 0; i < count; i++) {
        var ratio = (i + 0.5) / count;
        ctx.strokeStyle = i % 2 === 0 ? "rgba(58,34,16,0.22)" : "rgba(235,198,145,0.14)";
        ctx.beginPath();
        if (vertical) {
          var lx = x + ratio * w;
          var wave = Math.sin(i * 1.7 + seed) * 3.5;
          ctx.moveTo(lx, y);
          ctx.bezierCurveTo(lx + wave, y + h * 0.33, lx - wave, y + h * 0.66, lx + wave * 0.4, y + h);
        } else {
          var ly = y + ratio * h;
          var waveH = Math.sin(i * 1.9 + seed) * 3.2;
          ctx.moveTo(x, ly);
          ctx.bezierCurveTo(x + w * 0.33, ly + waveH, x + w * 0.66, ly - waveH, x + w, ly + waveH * 0.4);
        }
        ctx.stroke();
      }
      ctx.restore();
    }
    function woodFrame(ctx, x, y, w, h, r, opts) {
      opts = opts || {};
      var bw = opts.borderW !== void 0 ? opts.borderW : 8;
      var rad = r !== void 0 ? r : 16;
      var innerFill = opts.innerFill || "rgba(252,248,239,0.94)";
      var showShadow = opts.shadow !== false;
      var showCorners = opts.brassCorners !== false;
      ctx.save();
      if (showShadow) {
        ctx.fillStyle = "rgba(32,20,10,0.28)";
        roundRect(ctx, x + 2, y + 5, w, h, rad);
        ctx.fill();
      }
      var wg = ctx.createLinearGradient(x, y, x + w, y + h);
      wg.addColorStop(0, "#8A5D36");
      wg.addColorStop(0.35, "#6F4726");
      wg.addColorStop(0.7, "#7D512C");
      wg.addColorStop(1, "#583519");
      ctx.fillStyle = wg;
      roundRect(ctx, x, y, w, h, rad);
      ctx.fill();
      ctx.save();
      roundRect(ctx, x, y, w, h, rad);
      ctx.clip();
      drawWoodGrain(ctx, x, y, w, h, false, 3.1);
      ctx.strokeStyle = "rgba(255,228,184,0.38)";
      ctx.lineWidth = 2;
      roundRect(ctx, x + 1, y + 1, w - 2, h - 2, Math.max(2, rad - 1));
      ctx.stroke();
      ctx.strokeStyle = "rgba(36,18,6,0.45)";
      ctx.lineWidth = 2;
      roundRect(ctx, x - 1, y - 1, w, h, rad);
      ctx.stroke();
      ctx.restore();
      ctx.strokeStyle = "#3E2411";
      ctx.lineWidth = 1.2;
      roundRect(ctx, x, y, w, h, rad);
      ctx.stroke();
      var ix = x + bw, iy = y + bw, iw = Math.max(4, w - bw * 2), ih = Math.max(4, h - bw * 2);
      var ir = Math.max(4, rad - bw * 0.5);
      ctx.fillStyle = "#3D2512";
      roundRect(ctx, ix - 1.5, iy - 1.5, iw + 3, ih + 3, ir + 1);
      ctx.fill();
      ctx.fillStyle = innerFill;
      roundRect(ctx, ix, iy, iw, ih, ir);
      ctx.fill();
      ctx.strokeStyle = "rgba(196,154,75,0.65)";
      ctx.lineWidth = 1;
      roundRect(ctx, ix + 4, iy + 4, Math.max(2, iw - 8), Math.max(2, ih - 8), Math.max(2, ir - 3));
      ctx.stroke();
      if (showCorners && bw >= 5) {
        var cl = Math.min(18, iw * 0.12, ih * 0.12);
        var corners = [
          { cx: ix + 4, cy: iy + 4, sx: 1, sy: 1 },
          { cx: ix + iw - 4, cy: iy + 4, sx: -1, sy: 1 },
          { cx: ix + 4, cy: iy + ih - 4, sx: 1, sy: -1 },
          { cx: ix + iw - 4, cy: iy + ih - 4, sx: -1, sy: -1 }
        ];
        corners.forEach(function(c) {
          ctx.strokeStyle = "#C99E48";
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(c.cx, c.cy + c.sy * cl);
          ctx.lineTo(c.cx, c.cy);
          ctx.lineTo(c.cx + c.sx * cl, c.cy);
          ctx.stroke();
          ctx.beginPath();
          ctx.moveTo(c.cx + c.sx * 4, c.cy + c.sy * (cl * 0.55));
          ctx.lineTo(c.cx + c.sx * 4, c.cy + c.sy * 4);
          ctx.lineTo(c.cx + c.sx * (cl * 0.55), c.cy + c.sy * 4);
          ctx.stroke();
          var rx = c.cx - c.sx * (bw * 0.5 + 3.5);
          var ry = c.cy - c.sy * (bw * 0.5 + 3.5);
          ctx.fillStyle = "#E0B96B";
          ctx.beginPath();
          ctx.arc(rx, ry, 2.3, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = "#4A2C12";
          ctx.lineWidth = 0.7;
          ctx.stroke();
        });
      }
      ctx.restore();
    }
    function woodPlaque(ctx, x, y, w, h, text) {
      ctx.save();
      ctx.fillStyle = "rgba(35,20,10,0.32)";
      roundRect(ctx, x + 2, y + 4, w, h, 10);
      ctx.fill();
      var g = ctx.createLinearGradient(x, y, x, y + h);
      g.addColorStop(0, "#9B6B40");
      g.addColorStop(0.5, "#7A4F2B");
      g.addColorStop(1, "#5B371B");
      ctx.fillStyle = g;
      roundRect(ctx, x, y, w, h, 10);
      ctx.fill();
      ctx.save();
      roundRect(ctx, x, y, w, h, 10);
      ctx.clip();
      drawWoodGrain(ctx, x, y, w, h, false, 7.2);
      ctx.restore();
      ctx.strokeStyle = "#3C220E";
      ctx.lineWidth = 1.4;
      roundRect(ctx, x, y, w, h, 10);
      ctx.stroke();
      ctx.strokeStyle = "#E5BE6A";
      ctx.lineWidth = 1.2;
      roundRect(ctx, x + 3, y + 3, w - 6, h - 6, 7);
      ctx.stroke();
      [x + 12, x + w - 12].forEach(function(nx) {
        ctx.fillStyle = "#E5BE6A";
        ctx.beginPath();
        ctx.arc(nx, y + h / 2, 2.8, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "#4E2E14";
        ctx.lineWidth = 0.8;
        ctx.stroke();
      });
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillStyle = "rgba(30,15,5,0.55)";
      ctx.font = "bold 18px serif, sans-serif";
      ctx.fillText(text, x + w / 2, y + h / 2 + 1.5);
      ctx.fillStyle = "#FFF7E2";
      ctx.fillText(text, x + w / 2, y + h / 2);
      ctx.restore();
    }
    function woodButton(ctx, r, bgTop, bgBot, borderCol, fg, label, size) {
      ctx.save();
      var rad = Math.min(12, r.h / 3);
      ctx.fillStyle = "rgba(35,22,10,0.28)";
      roundRect(ctx, r.x, r.y + 3.5, r.w, r.h, rad);
      ctx.fill();
      var g = ctx.createLinearGradient(r.x, r.y, r.x, r.y + r.h);
      g.addColorStop(0, bgTop);
      g.addColorStop(1, bgBot);
      ctx.fillStyle = g;
      roundRect(ctx, r.x, r.y, r.w, r.h, rad);
      ctx.fill();
      ctx.save();
      roundRect(ctx, r.x, r.y, r.w, r.h, rad);
      ctx.clip();
      ctx.strokeStyle = "rgba(255,255,255,0.09)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(r.x, r.y + r.h * 0.35);
      ctx.bezierCurveTo(r.x + r.w * 0.35, r.y + r.h * 0.25, r.x + r.w * 0.65, r.y + r.h * 0.45, r.x + r.w, r.y + r.h * 0.33);
      ctx.stroke();
      ctx.fillStyle = "rgba(255,255,255,0.18)";
      roundRect(ctx, r.x + 2, r.y + 1.5, r.w - 4, r.h * 0.34, Math.max(2, rad - 2));
      ctx.fill();
      ctx.restore();
      ctx.strokeStyle = borderCol || "#5C3A1E";
      ctx.lineWidth = 1.4;
      roundRect(ctx, r.x, r.y, r.w, r.h, rad);
      ctx.stroke();
      ctx.fillStyle = fg;
      ctx.font = "bold " + (size || 14) + "px sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(label, r.x + r.w / 2, r.y + r.h / 2 + 0.5);
      ctx.restore();
    }
    function createWildernessParticles(count) {
      var list = [];
      var total = count || 36;
      for (var i = 0; i < total; i++) {
        var roll = i / total;
        var kind = roll < 0.36 ? "petal" : roll < 0.62 ? "leaf" : roll < 0.9 ? "firefly" : "mist";
        list.push({
          kind,
          rx: Math.sin(i * 12.9898) * 43758.5453 % 1,
          ry: Math.sin(i * 78.233) * 43758.5453 % 1,
          size: kind === "mist" ? 50 + i % 5 * 18 : kind === "firefly" ? 1.8 + i % 3 * 0.9 : 4 + i % 4 * 1.4,
          speedX: kind === "mist" ? 8 + i % 4 * 4 : kind === "firefly" ? (i % 2 ? 1 : -1) * (4 + i % 3 * 3) : 10 + i % 5 * 4,
          speedY: kind === "mist" ? 0 : kind === "firefly" ? -(6 + i % 4 * 3) : 16 + i % 6 * 4.5,
          phase: i * 1.37,
          spin: (i % 2 ? 1 : -1) * (0.8 + i % 4 * 0.35),
          colorIdx: i % 3
        });
      }
      list.forEach(function(p) {
        p.rx = Math.abs(p.rx);
        p.ry = Math.abs(p.ry);
      });
      return list;
    }
    function drawWildernessParticles(ctx, particles, w, h, t) {
      if (!particles || !particles.length) return;
      var sec = t * 1e-3;
      var petalCols = ["#F9CBD8", "#FADADD", "#F49D98"];
      var leafCols = ["#7BAE72", "#95C388", "#5E8E58"];
      ctx.save();
      for (var i = 0; i < particles.length; i++) {
        var p = particles[i];
        if (p.kind === "mist") {
          var mx = (p.rx * w + sec * p.speedX) % (w + p.size * 2) - p.size;
          var my = h * (0.18 + p.ry * 0.32);
          var ma = 0.08 + 0.04 * Math.sin(sec * 0.6 + p.phase);
          ctx.globalAlpha = ma;
          ctx.fillStyle = "#FFFDF7";
          ctx.beginPath();
          ctx.ellipse(mx, my, p.size * 1.6, p.size * 0.34, 0, 0, Math.PI * 2);
          ctx.fill();
        } else if (p.kind === "firefly") {
          var fx = ((p.rx * w + sec * p.speedX + Math.sin(sec * 0.9 + p.phase) * 18) % w + w) % w;
          var fy = ((p.ry * h + sec * p.speedY) % h + h) % h;
          var pulse = 0.35 + 0.55 * (0.5 + 0.5 * Math.sin(sec * 2.2 + p.phase));
          ctx.globalAlpha = pulse * 0.4;
          ctx.fillStyle = p.colorIdx === 0 ? "#FFE885" : "#D9F7BE";
          ctx.beginPath();
          ctx.arc(fx, fy, p.size * 2.4, 0, Math.PI * 2);
          ctx.fill();
          ctx.globalAlpha = pulse * 0.95;
          ctx.fillStyle = "#FFFBE6";
          ctx.beginPath();
          ctx.arc(fx, fy, p.size, 0, Math.PI * 2);
          ctx.fill();
        } else {
          var px = ((p.rx * w + sec * p.speedX + Math.sin(sec * 1.3 + p.phase) * 22) % (w + 30) + (w + 30)) % (w + 30) - 15;
          var py = (p.ry * h + sec * p.speedY) % (h + 30) - 15;
          var rot = p.phase + sec * p.spin + Math.sin(sec * 1.8 + p.phase) * 0.4;
          ctx.save();
          ctx.translate(px, py);
          ctx.rotate(rot);
          ctx.globalAlpha = 0.78;
          if (p.kind === "petal") {
            ctx.fillStyle = petalCols[p.colorIdx];
            ctx.beginPath();
            ctx.ellipse(0, 0, p.size * 0.72, p.size * 0.42, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = "rgba(255,255,255,0.45)";
            ctx.beginPath();
            ctx.ellipse(-p.size * 0.15, -p.size * 0.1, p.size * 0.25, p.size * 0.14, 0, 0, Math.PI * 2);
            ctx.fill();
          } else {
            ctx.fillStyle = leafCols[p.colorIdx];
            ctx.beginPath();
            ctx.moveTo(-p.size * 1.1, 0);
            ctx.quadraticCurveTo(0, -p.size * 0.45, p.size * 1.1, 0);
            ctx.quadraticCurveTo(0, p.size * 0.45, -p.size * 1.1, 0);
            ctx.fill();
          }
          ctx.restore();
        }
      }
      ctx.restore();
    }
    function drawIngotIcon(ctx, cx, cy, s) {
      s = s || 1;
      ctx.save();
      ctx.translate(cx, cy);
      var g = ctx.createLinearGradient(-9 * s, -4 * s, 9 * s, 6 * s);
      g.addColorStop(0, "#F7FAFC");
      g.addColorStop(0.55, "#CBD5E1");
      g.addColorStop(1, "#94A3B8");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.moveTo(-10 * s, -2 * s);
      ctx.quadraticCurveTo(-5 * s, 2 * s, 0, 2 * s);
      ctx.quadraticCurveTo(5 * s, 2 * s, 10 * s, -2 * s);
      ctx.quadraticCurveTo(7 * s, 6 * s, 0, 6 * s);
      ctx.quadraticCurveTo(-7 * s, 6 * s, -10 * s, -2 * s);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = "#475569";
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.fillStyle = "#FFFFFF";
      ctx.beginPath();
      ctx.ellipse(0, -1.5 * s, 4.5 * s, 3 * s, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#64748B";
      ctx.lineWidth = 0.8;
      ctx.stroke();
      ctx.restore();
    }
    function drawSeedIcon(ctx, cx, cy, s) {
      s = s || 1;
      ctx.save();
      ctx.translate(cx, cy);
      ctx.fillStyle = "#8B5A2B";
      ctx.beginPath();
      ctx.ellipse(0, 2.5 * s, 4.5 * s, 3.2 * s, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#58A55C";
      ctx.beginPath();
      ctx.ellipse(-3 * s, -2.5 * s, 3.5 * s, 2 * s, -0.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(3 * s, -3 * s, 3.5 * s, 2 * s, 0.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    function drawStaminaIcon(ctx, cx, cy, s) {
      s = s || 1;
      ctx.save();
      ctx.translate(cx, cy);
      ctx.fillStyle = "#F59E0B";
      ctx.beginPath();
      ctx.moveTo(1 * s, -7 * s);
      ctx.lineTo(-4.5 * s, 0.5 * s);
      ctx.lineTo(-0.2 * s, 0.5 * s);
      ctx.lineTo(-1.5 * s, 7 * s);
      ctx.lineTo(4.5 * s, -1 * s);
      ctx.lineTo(0.3 * s, -1 * s);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = "#78350F";
      ctx.lineWidth = 0.9;
      ctx.stroke();
      ctx.restore();
    }
    function drawScrollIcon(ctx, cx, cy, s) {
      s = s || 1;
      ctx.save();
      ctx.translate(cx, cy);
      ctx.fillStyle = "#F6E8C8";
      roundRect(ctx, -7 * s, -5 * s, 14 * s, 10 * s, 1.5);
      ctx.fill();
      ctx.strokeStyle = "#6E4726";
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.fillStyle = "#8B5A2B";
      roundRect(ctx, -8.5 * s, -6.5 * s, 2.5 * s, 13 * s, 1);
      ctx.fill();
      roundRect(ctx, 6 * s, -6.5 * s, 2.5 * s, 13 * s, 1);
      ctx.fill();
      ctx.strokeStyle = "#A67C52";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(-4 * s, -2 * s);
      ctx.lineTo(4 * s, -2 * s);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(-4 * s, 1.5 * s);
      ctx.lineTo(2.5 * s, 1.5 * s);
      ctx.stroke();
      ctx.restore();
    }
    function drawHutIcon(ctx, cx, cy, s) {
      s = s || 1;
      ctx.save();
      ctx.translate(cx, cy);
      ctx.fillStyle = "#F3E3C3";
      roundRect(ctx, -6 * s, -1 * s, 12 * s, 7 * s, 1.2);
      ctx.fill();
      ctx.fillStyle = "#8B5A2B";
      roundRect(ctx, -2 * s, 1.5 * s, 4 * s, 4.5 * s, 0.8);
      ctx.fill();
      ctx.fillStyle = "#C89B54";
      ctx.beginPath();
      ctx.moveTo(-8.5 * s, 0);
      ctx.lineTo(0, -7 * s);
      ctx.lineTo(8.5 * s, 0);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = "#6E4726";
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.restore();
    }
    function drawEntryIcon(ctx, id, cx, cy, r, cd, label, dot) {
      ctx.save();
      ctx.fillStyle = "rgba(32,20,10,0.28)";
      ctx.beginPath();
      ctx.arc(cx, cy + 3, r + 1.5, 0, Math.PI * 2);
      ctx.fill();
      var ringGrad = ctx.createLinearGradient(cx - r, cy - r, cx + r, cy + r);
      ringGrad.addColorStop(0, "#9A6B3F");
      ringGrad.addColorStop(0.5, "#6B4220");
      ringGrad.addColorStop(1, "#4B2B11");
      ctx.fillStyle = ringGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, r + 2.5, 0, Math.PI * 2);
      ctx.fill();
      var bgGrad = ctx.createRadialGradient(cx - r * 0.25, cy - r * 0.3, 2, cx, cy, r);
      bgGrad.addColorStop(0, "#FFFDF7");
      bgGrad.addColorStop(1, "#EFE3CB");
      ctx.fillStyle = bgGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, r - 1.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "rgba(201,158,72,0.75)";
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(cx, cy, r - 3, 0, Math.PI * 2);
      ctx.stroke();
      var s = r / 22;
      ctx.save();
      ctx.translate(cx, cy - 1 * s);
      if (id === "game") {
        ctx.save();
        ctx.rotate(-0.18);
        ctx.fillStyle = "#D9EFE0";
        roundRect(ctx, -9 * s, -7 * s, 9.5 * s, 12 * s, 2.5 * s);
        ctx.fill();
        ctx.strokeStyle = "#3E7351";
        ctx.lineWidth = 1.2;
        ctx.stroke();
        ctx.restore();
        ctx.save();
        ctx.rotate(0.14);
        ctx.fillStyle = "#5CA070";
        roundRect(ctx, -1 * s, -5 * s, 10 * s, 12.5 * s, 2.5 * s);
        ctx.fill();
        ctx.strokeStyle = "#2A4F35";
        ctx.lineWidth = 1.2;
        ctx.stroke();
        ctx.fillStyle = "#FFF7D6";
        ctx.beginPath();
        ctx.arc(4 * s, 1 * s, 2.2 * s, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      } else if (id === "feast") {
        ctx.strokeStyle = "#9E6230";
        ctx.lineWidth = 1.6 * s;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(-7 * s, -7 * s);
        ctx.lineTo(8 * s, -2 * s);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(-4 * s, -9 * s);
        ctx.lineTo(9 * s, -4 * s);
        ctx.stroke();
        ctx.fillStyle = "#E08E45";
        ctx.beginPath();
        ctx.ellipse(0, 0, 7.5 * s, 3.2 * s, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#F7FBFC";
        ctx.beginPath();
        ctx.arc(0, 0, 9 * s, 0, Math.PI);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = "#4A7FA8";
        ctx.lineWidth = 1.4;
        ctx.stroke();
        ctx.strokeStyle = "#5E93BA";
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.arc(0, 2.2 * s, 5.2 * s, 0.25 * Math.PI, 0.75 * Math.PI);
        ctx.stroke();
      } else if (id === "trade") {
        ctx.fillStyle = "#C98A36";
        roundRect(ctx, -4 * s, -10 * s, 8 * s, 2.5 * s, 1);
        ctx.fill();
        var lg = ctx.createRadialGradient(-2 * s, -2 * s, 1, 0, 0, 8 * s);
        lg.addColorStop(0, "#FF8A65");
        lg.addColorStop(1, "#C63D2D");
        ctx.fillStyle = lg;
        ctx.beginPath();
        ctx.ellipse(0, -1 * s, 8 * s, 7.2 * s, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "#F2C94C";
        ctx.lineWidth = 1.2;
        ctx.stroke();
        ctx.fillStyle = "#FCE38A";
        ctx.beginPath();
        ctx.arc(0, -1 * s, 3.2 * s, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#C63D2D";
        ctx.fillRect(-1.1 * s, -2.1 * s, 2.2 * s, 2.2 * s);
        ctx.strokeStyle = "#D94336";
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(0, 6.5 * s);
        ctx.lineTo(0, 10.5 * s);
        ctx.stroke();
      } else if (id === "gift") {
        ctx.fillStyle = "#D94848";
        roundRect(ctx, -8 * s, -4 * s, 16 * s, 11 * s, 2 * s);
        ctx.fill();
        ctx.fillStyle = "#B83232";
        roundRect(ctx, -9 * s, -6.5 * s, 18 * s, 4 * s, 1.5 * s);
        ctx.fill();
        ctx.fillStyle = "#F4C95D";
        ctx.fillRect(-1.5 * s, -6.5 * s, 3 * s, 13.5 * s);
        ctx.fillRect(-8 * s, 0, 16 * s, 2.5 * s);
        ctx.strokeStyle = "#F4C95D";
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.ellipse(-3 * s, -8.5 * s, 3 * s, 1.8 * s, -0.4, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.ellipse(3 * s, -8.5 * s, 3 * s, 1.8 * s, 0.4, 0, Math.PI * 2);
        ctx.stroke();
      } else if (id === "build") {
        ctx.fillStyle = "#E8D5B5";
        roundRect(ctx, -6 * s, 0, 12 * s, 7.5 * s, 1);
        ctx.fill();
        ctx.fillStyle = "#6FA076";
        ctx.beginPath();
        ctx.moveTo(-9 * s, 1 * s);
        ctx.lineTo(0, -7 * s);
        ctx.lineTo(9 * s, 1 * s);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = "#3E5E42";
        ctx.lineWidth = 1.2;
        ctx.stroke();
        ctx.save();
        ctx.translate(5 * s, 2 * s);
        ctx.rotate(-0.6);
        ctx.fillStyle = "#7A4F2B";
        ctx.fillRect(-1 * s, -3 * s, 2 * s, 9 * s);
        ctx.fillStyle = "#A67549";
        roundRect(ctx, -3.5 * s, -5 * s, 7 * s, 3.5 * s, 1);
        ctx.fill();
        ctx.restore();
      } else if (id === "daily") {
        ctx.fillStyle = "#FCF4DF";
        roundRect(ctx, -7 * s, -8 * s, 14 * s, 16 * s, 2 * s);
        ctx.fill();
        ctx.strokeStyle = "#8B6239";
        ctx.lineWidth = 1.2;
        ctx.stroke();
        ctx.fillStyle = "#C94A3D";
        roundRect(ctx, -7 * s, -8 * s, 14 * s, 4.5 * s, 1.5 * s);
        ctx.fill();
        ctx.fillStyle = "#D14338";
        roundRect(ctx, -3.2 * s, -0.5 * s, 6.4 * s, 6.4 * s, 1);
        ctx.fill();
        ctx.fillStyle = "#FFF7E6";
        ctx.font = "bold " + Math.round(6 * s) + "px sans-serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText("\u5409", 0, 2.8 * s);
      }
      ctx.restore();
      if (label) {
        var lw = Math.max(36, r * 1.68);
        var lh = 14;
        var ly = cy + r - 8;
        ctx.fillStyle = "#6D4321";
        roundRect(ctx, cx - lw / 2, ly, lw, lh, lh / 2);
        ctx.fill();
        ctx.strokeStyle = "#E5BE6A";
        ctx.lineWidth = 1;
        ctx.stroke();
        ctx.fillStyle = "#FFF8E6";
        ctx.font = "bold 9.5px sans-serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(label, cx, ly + lh / 2 + 0.5);
      }
      if (cd) {
        ctx.font = "bold 8.5px sans-serif";
        var cw = Math.max(48, Math.ceil(ctx.measureText(cd).width) + 12);
        var ch = 13;
        var cdy = cy + r + 8;
        ctx.fillStyle = "rgba(48,30,15,0.84)";
        roundRect(ctx, cx - cw / 2, cdy, cw, ch, ch / 2);
        ctx.fill();
        ctx.strokeStyle = "rgba(229,190,106,0.5)";
        ctx.lineWidth = 0.8;
        ctx.stroke();
        ctx.fillStyle = "#FBE8BD";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(cd, cx, cdy + ch / 2 + 0.5);
      }
      if (dot) {
        badge(ctx, cx + r * 0.78, cy - r * 0.78, Math.max(4.5, r * 0.21));
      }
      ctx.restore();
    }
    module.exports = {
      roundRect,
      linearGradient,
      sky,
      hills,
      ground,
      isoBlock,
      house,
      tree,
      person,
      capsule,
      badge,
      wrapText,
      drawBar,
      depthSort,
      sakura,
      waterfall,
      pond,
      flowers,
      path,
      roundIcon,
      levelBadge,
      drawWoodGrain,
      woodFrame,
      woodPlaque,
      woodButton,
      createWildernessParticles,
      drawWildernessParticles,
      drawIngotIcon,
      drawSeedIcon,
      drawStaminaIcon,
      drawScrollIcon,
      drawHutIcon,
      drawEntryIcon,
      drawCompressedShadow25D,
      project25D,
      drawCourtyardProp25D
    };
  }
});

// js/render/scene.js
var require_scene = __commonJS({
  "js/render/scene.js"(exports, module) {
    var CFG = require_config();
    var P = require_painter();
    function drawRichHome(ctx, w, h) {
      P.sky(ctx, 0, 0, w, h, "day");
      P.hills(ctx, 0, h * 0.18, w, h * 0.26, "#B7D6B0");
      P.hills(ctx, 0, h * 0.26, w, h * 0.24, "#9CC79A");
      var wfX = w * 0.72, wfY = h * 0.12, wfW = w * 0.07, wfH = h * 0.26;
      P.waterfall(ctx, wfX, wfY, wfW, wfH);
      ctx.fillStyle = "#A9D19E";
      ctx.beginPath();
      ctx.moveTo(0, h * 0.46);
      ctx.bezierCurveTo(w * 0.3, h * 0.4, w * 0.7, h * 0.48, w, h * 0.42);
      ctx.lineTo(w, h);
      ctx.lineTo(0, h);
      ctx.closePath();
      ctx.fill();
      P.pond(ctx, w * 0.58, h * 0.62, w * 0.2, h * 0.075);
      P.path(ctx, w * 0.42, h * 0.78, w * 0.22, h * 0.18);
      P.sakura(ctx, w * 0.5, h * 0.6, Math.min(1.15, w / 340));
      ctx.fillStyle = "#AEB8B0";
      ctx.beginPath();
      ctx.ellipse(w * 0.12, h * 0.5, w * 0.09, h * 0.035, -0.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#C3CBC2";
      ctx.beginPath();
      ctx.ellipse(w * 0.11, h * 0.485, w * 0.05, h * 0.02, -0.2, 0, Math.PI * 2);
      ctx.fill();
      P.house(ctx, w * 0.22, h * 0.66, Math.min(0.9, w / 380), "day");
      P.flowers(ctx, w * 0.3, h * 0.8, 8, "#F7C8D8");
      P.flowers(ctx, w * 0.74, h * 0.76, 8, "#FBE3A8");
      P.flowers(ctx, w * 0.1, h * 0.74, 6, "#F7C8D8");
      ctx.strokeStyle = "rgba(90,140,80,0.5)";
      ctx.lineWidth = 2;
      for (var i = 0; i < 22; i++) {
        var gx = i * 47 % 100 / 100 * w;
        var gy = h - 8 - i * 17 % 26;
        ctx.beginPath();
        ctx.moveTo(gx, gy);
        ctx.quadraticCurveTo(gx + 3, gy - 9, gx + 7, gy - 12);
        ctx.stroke();
      }
    }
    function drawFieldCache(ctx, w, h) {
      P.sky(ctx, 0, 0, w, h, "day");
      P.hills(ctx, 0, h * 0.2, w, h * 0.28, "#B7D6B0");
      P.hills(ctx, 0, h * 0.3, w, h * 0.26, "#9CC79A");
      ctx.fillStyle = "#CDE0B8";
      ctx.beginPath();
      ctx.moveTo(0, h * 0.5);
      ctx.bezierCurveTo(w * 0.3, h * 0.44, w * 0.7, h * 0.52, w, h * 0.46);
      ctx.lineTo(w, h);
      ctx.lineTo(0, h);
      ctx.closePath();
      ctx.fill();
    }
    function computeCourtyardCamera(ui, t) {
      var pAnim = ui && ui.charAnims && ui.charAnims.player;
      var px = pAnim ? pAnim.x : 0.5;
      var camYaw = Math.sin((t || 0) * 42e-5) * 0.032 - (px - 0.5) * 0.14;
      return { yaw: Math.max(-0.1, Math.min(0.1, camYaw)) };
    }
    function drawCourtyardCharacters(ctx, rect, state, ui, cache, dpr, t, hits) {
      var w = rect.w;
      var baseScale = Math.max(1.04, Math.min(1.18, w / 320));
      var anims = ui && ui.charAnims ? ui.charAnims : null;
      var playerKey = state && state.gender === "female" ? "player_female" : "player_male";
      var playerLabel = state && state.name ? state.name : "\u4E3B\u89D2";
      var cam = computeCourtyardCamera(ui, t);
      function toWorld(xr, yr) {
        return { wx: (xr - 0.5) / 0.44, wz: (yr - 0.695) / 0.125 };
      }
      var pAnim = anims && anims.player;
      if (pAnim && pAnim.mode === "walk" && pAnim.manualTarget && pAnim.walkBlend > 0.05) {
        var tw = toWorld(pAnim.targetX, pAnim.targetY);
        var tp = P.project25D(tw.wx, tw.wz, rect, cam);
        var pulse = 0.5 + 0.5 * Math.sin((t || 0) / 130);
        ctx.save();
        ctx.translate(tp.sx, tp.sy);
        ctx.scale(1, 0.45);
        ctx.strokeStyle = "rgba(255,244,196," + (0.48 + pulse * 0.34).toFixed(2) + ")";
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.arc(0, 0, (12 + pulse * 5) * tp.scale, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = "rgba(115,180,128,0.24)";
        ctx.beginPath();
        ctx.arc(0, 0, (6.5 + pulse * 2.5) * tp.scale, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      var charDefs = [
        { kind: "char", hitKey: "player", key: playerKey, label: playerLabel, color: "#4A7C59", xRatio: 0.5, y: 0.67, phase: 0.35 },
        { kind: "char", hitKey: "father", key: "father", label: "\u7236\u4EB2\xB7\u82CF\u6B63\u8A00", color: CFG.FAMILY[0].color, xRatio: 0.15, y: 0.74, phase: 0 },
        { kind: "char", hitKey: "mother", key: "mother", label: "\u6BCD\u4EB2\xB7\u4F55\u5A49", color: CFG.FAMILY[1].color, xRatio: 0.34, y: 0.8, phase: 0.85 },
        { kind: "char", hitKey: "brother", key: "brother", label: "\u82CF\u77F3\xB7\u5F1F", color: CFG.FAMILY[2].color, xRatio: 0.66, y: 0.74, phase: 1.55 },
        { kind: "char", hitKey: "sister", key: "sister", label: "\u82CF\u82D7\xB7\u59B9", color: CFG.FAMILY[3].color, xRatio: 0.85, y: 0.8, phase: 2.25 }
      ];
      var propDefs = [
        { kind: "prop", propKey: "lantern", xRatio: 0.76, y: 0.61 },
        { kind: "prop", propKey: "basket", xRatio: 0.25, y: 0.65 },
        { kind: "prop", propKey: "stoneTea", xRatio: 0.56, y: 0.75 }
      ];
      var entities = [];
      charDefs.forEach(function(d) {
        var a = anims && anims[d.hitKey];
        var xr = a ? a.x : d.xRatio;
        var yr = a ? a.y : d.y;
        var wp = toWorld(xr, yr);
        var proj = P.project25D(wp.wx, wp.wz, rect, cam);
        var baseAnim = a || { phase: d.phase };
        var camRelFacing = (baseAnim.facingBlend !== void 0 ? baseAnim.facingBlend : 0.72) - cam.yaw * 1.8;
        var viewAnim = {
          phase: baseAnim.phase,
          walkBlend: baseAnim.walkBlend,
          walkPhase: baseAnim.walkPhase,
          interactBlend: baseAnim.interactBlend,
          expr: baseAnim.expr,
          exprBlend: baseAnim.exprBlend,
          blinkBlend: baseAnim.blinkBlend,
          speakBlend: baseAnim.speakBlend,
          facingBlend: Math.max(-1, Math.min(1, camRelFacing))
        };
        entities.push({
          kind: "char",
          hitKey: d.hitKey,
          key: d.key,
          label: d.label,
          color: d.color,
          footY: proj.sy,
          sx: proj.sx,
          sy: proj.sy,
          scale: baseScale * proj.scale,
          anim: viewAnim
        });
      });
      propDefs.forEach(function(pd) {
        var wp = toWorld(pd.xRatio, pd.y);
        var proj = P.project25D(wp.wx, wp.wz, rect, cam);
        entities.push({
          kind: "prop",
          propKey: pd.propKey,
          footY: proj.sy,
          sx: proj.sx,
          sy: proj.sy,
          scale: baseScale * proj.scale
        });
      });
      var sorted = P.depthSort(entities);
      sorted.forEach(function(ent) {
        if (ent.kind === "prop") {
          P.drawCourtyardProp25D(ctx, ent.propKey, ent.sx, ent.sy, ent.scale, cache, dpr, t);
        } else {
          P.person(ctx, ent.sx, ent.sy, ent.color, 0, ent.key, ent.label, ent.scale, cache, dpr, t, ent.anim);
        }
      });
      if (hits) {
        for (var i = sorted.length - 1; i >= 0; i--) {
          var po = sorted[i];
          if (po.kind !== "char") continue;
          hits.push({
            id: "family:" + po.hitKey,
            rect: { x: po.sx - 24 * po.scale, y: po.sy - 72 * po.scale, w: 48 * po.scale, h: 86 * po.scale },
            data: { name: po.label, key: po.hitKey }
          });
        }
      }
    }
    function drawHomeScene(ctx, rect, state, ui, cache, dpr, t, imgLoader, hits) {
      var x = rect.x, y = rect.y, w = rect.w, h = rect.h;
      var bg = cache.get("rich_home_" + Math.round(w) + "x" + Math.round(h), w, h, dpr, function(c, cw, ch) {
        drawRichHome(c, cw, ch);
      });
      ctx.drawImage(bg, x, y, w, h);
      drawCourtyardCharacters(ctx, rect, state, ui, cache, dpr, t, hits);
    }
    function drawFieldScene(ctx, rect, cache, dpr) {
      var bg = cache.get("field_bg_" + Math.round(rect.w) + "x" + Math.round(rect.h), rect.w, rect.h, dpr, function(c, cw, ch) {
        drawFieldCache(c, cw, ch);
      });
      ctx.drawImage(bg, rect.x, rect.y, rect.w, rect.h);
    }
    function drawPeopleOnBg(ctx, rect, state, ui, cache, dpr, t, hits) {
      drawCourtyardCharacters(ctx, rect, state, ui, cache, dpr, t, hits);
    }
    module.exports = {
      drawRichHome,
      drawFieldCache,
      drawHomeScene,
      drawFieldScene,
      drawPeopleOnBg
    };
  }
});

// js/render/hud.js
var require_hud = __commonJS({
  "js/render/hud.js"(exports, module) {
    var CFG = require_config();
    var LOGIC = require_logic();
    var P = require_painter();
    function inRect(px, py, r) {
      return !!r && px >= r.x && px <= r.x + r.w && py >= r.y && py <= r.y + r.h;
    }
    function contentRight(L) {
      var cap = L.capsule;
      if (cap && cap.top < L.infoTop + 60) {
        return Math.min(L.W - L.pad, cap.left - 10);
      }
      return L.W - L.pad;
    }
    function drawButton(ctx, r, bg, fg, label, size) {
      ctx.fillStyle = bg;
      P.roundRect(ctx, r.x, r.y, r.w, r.h, 10);
      ctx.fill();
      ctx.fillStyle = fg;
      ctx.font = (size || 14) + "px sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(label, r.x + r.w / 2, r.y + r.h / 2);
    }
    function drawTopInfo(ctx, state, L, t, hits, cache, dpr) {
      var C = CFG.COLORS;
      var info = L.info;
      var lv = state.level || 1, inti = state.intimacy || 0;
      var curCost = lv <= 1 ? 0 : CFG.levelUpCost(lv);
      var nextCost = CFG.levelUpCost(lv + 1);
      var span = Math.max(1, nextCost - curCost);
      var affRatio = Math.max(0, Math.min(1, (inti - curCost) / span));
      var r1x = info.affinity.x, r1y = info.row1Y, r1h = info.row1H;
      var r1w = Math.max(120, info.row1Right - r1x);
      if (cache) {
        var row1Bg = cache.get("hud_r1_" + r1w + "x" + r1h, r1w + 6, r1h + 6, dpr || 1, function(c) {
          P.woodFrame(c, 0, 0, r1w, r1h, 15, {
            borderW: 3.5,
            innerFill: "rgba(252,248,239,0.93)",
            brassCorners: false
          });
        });
        ctx.drawImage(row1Bg, r1x, r1y, r1w + 6, r1h + 6);
      }
      var badgeR = r1h * 0.52;
      var bx = r1x + badgeR - 1, by = r1y + r1h / 2;
      ctx.save();
      ctx.fillStyle = "#4A7C59";
      ctx.beginPath();
      ctx.arc(bx, by, badgeR, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#E5BE6A";
      ctx.lineWidth = 1.8;
      ctx.stroke();
      ctx.fillStyle = "#FFFDF6";
      ctx.font = "bold 10px sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(lv + "\u7EA7", bx, by + 0.5);
      ctx.restore();
      var up = info.upgradeBtn;
      var affX = bx + badgeR + 6;
      var affW = Math.max(48, up.x - affX - 6);
      P.drawBar(ctx, { x: affX, y: r1y + 6, w: affW, h: r1h - 12 }, affRatio, "#558E63", "\u597D\u611F " + inti + "/" + nextCost);
      if (LOGIC.canUpgrade(state)) {
        P.woodButton(ctx, up, "#D35444", "#A83226", "#611912", C.white, "\u5347\u7EA7", 11);
      } else {
        P.woodButton(ctx, up, "#EAE0CF", "#D5C7B0", "#A89476", "#6E5A44", "\u672A\u6EE1", 10.5);
      }
      hits.push({ id: "upgradeBtn", rect: up });
      var r2y = info.row2Y, r2h = info.row2H;
      var stR = info.stamina;
      var stW = Math.round(stR.w);
      if (cache) {
        var stBg = cache.get("hud_st_" + stW + "x" + r2h, stW + 6, r2h + 6, dpr || 1, function(c) {
          P.woodFrame(c, 0, 0, stW, r2h, 14, {
            borderW: 3,
            innerFill: "rgba(252,248,239,0.93)",
            brassCorners: false
          });
        });
        ctx.drawImage(stBg, stR.x, r2y, stW + 6, r2h + 6);
      }
      P.drawStaminaIcon(ctx, stR.x + 15, r2y + r2h / 2, 0.9);
      var st = state.stamina || 0;
      var claim = info.claimBtn;
      var stBarX = stR.x + 26;
      var stBarW = Math.max(44, claim.x - stBarX - 5);
      P.drawBar(ctx, { x: stBarX, y: r2y + 6, w: stBarW, h: r2h - 12 }, Math.min(1, st / CFG.STAMINA_SOFT_MAX), "#B57D43", st + "/" + CFG.STAMINA_SOFT_MAX);
      if (st < CFG.STAMINA_SOFT_MAX) {
        var remain = CFG.REGEN_MS - (Date.now() - state.lastRegen) % CFG.REGEN_MS;
        if (!(remain >= 0) || remain > CFG.REGEN_MS) remain = CFG.REGEN_MS;
        var mm = Math.floor(remain / 6e4), ss = Math.floor(remain % 6e4 / 1e3);
        var capText = (mm < 10 ? "0" : "") + mm + ":" + (ss < 10 ? "0" : "") + ss;
        P.capsule(ctx, stBarX, r2y + r2h + 2, 42, 14, capText, "#7A512D");
      }
      P.woodButton(ctx, claim, "#9E7346", "#7A542F", "#4A2F15", C.white, "\u9886+" + CFG.CLAIM_AMOUNT, 10.5);
      hits.push({ id: "claimBtn", rect: claim });
      var ingR = info.ingot;
      var ingW = Math.round(ingR.w);
      if (cache) {
        var ingBg = cache.get("hud_ing_" + ingW + "x" + r2h, ingW + 6, r2h + 6, dpr || 1, function(c) {
          P.woodFrame(c, 0, 0, ingW, r2h, 14, {
            borderW: 3,
            innerFill: "rgba(252,248,239,0.93)",
            brassCorners: false
          });
        });
        ctx.drawImage(ingBg, ingR.x, r2y, ingW + 6, r2h + 6);
      }
      var hasSeeds = !!state.seeds;
      P.drawIngotIcon(ctx, ingR.x + 17, r2y + r2h / 2, 0.85);
      ctx.fillStyle = "#4A3420";
      ctx.font = "bold 12px sans-serif";
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      ctx.fillText(String(state.ingots || 0), ingR.x + 30, r2y + r2h / 2 + 0.5);
      if (hasSeeds) {
        var sx = ingR.x + ingW * 0.52;
        P.drawSeedIcon(ctx, sx, r2y + r2h / 2, 0.9);
        ctx.fillStyle = "#2E6B40";
        ctx.fillText(String(state.seeds), sx + 10, r2y + r2h / 2 + 0.5);
      }
    }
    function drawTaskBar(ctx, state, L, hits) {
      var C = CFG.COLORS;
      ctx.fillStyle = "rgba(252,248,240,0.82)";
      P.roundRect(ctx, L.pad - 4, L.taskTitleY - 10, 210, 20, 6);
      ctx.fill();
      ctx.fillStyle = "#4A3B2C";
      ctx.font = "bold 11px sans-serif";
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      ctx.fillText("\u4EFB\u52A1\u680F \xB7 \u4EA4\u4E00\u5355\u5237\u4E00\u5355\uFF08\u70B9\u5361\u7247\u4EA4\u4ED8\uFF09", L.pad + 2, L.taskTitleY);
      state.tasks.forEach(function(task, i) {
        var r = L.tasks[i];
        var has = state.board.some(function(it) {
          return it && LOGIC.isChainItem(it) && LOGIC.itemDisplayName(it) === task.want;
        });
        ctx.fillStyle = "rgba(50,40,30,0.16)";
        P.roundRect(ctx, r.x, r.y + 3, r.w, r.h, 11);
        ctx.fill();
        ctx.fillStyle = has ? "#F1F8F3" : "rgba(252,249,242,0.94)";
        P.roundRect(ctx, r.x, r.y, r.w, r.h, 11);
        ctx.fill();
        ctx.strokeStyle = has ? "#4A7C59" : "#D8CEBE";
        ctx.lineWidth = has ? 1.8 : 1;
        ctx.stroke();
        var isMain = task.type === "main";
        var giver = isMain ? LOGIC.familyById(task.giverId) : LOGIC.travelerById(task.giverId);
        ctx.fillStyle = giver.color;
        ctx.beginPath();
        ctx.arc(r.x + 15, r.y + 16, 9, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "#FFFDF6";
        ctx.lineWidth = 1.2;
        ctx.stroke();
        ctx.fillStyle = "#FFFDF6";
        ctx.font = "bold 9px sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(giver.name.slice(0, 1), r.x + 15, r.y + 16.5);
        ctx.fillStyle = C.text;
        ctx.font = "bold 10px sans-serif";
        ctx.textAlign = "left";
        ctx.fillText(giver.name, r.x + 28, r.y + 16);
        ctx.fillStyle = isMain ? "#4A7C59" : "#8B5A2B";
        ctx.font = "bold 8px sans-serif";
        ctx.textAlign = "right";
        ctx.fillText(isMain ? "\u5BB6\u4EBA" : "\u8BBF\u5BA2", r.x + r.w - 7, r.y + 16);
        ctx.fillStyle = "#3E2F20";
        ctx.font = "bold 12px sans-serif";
        ctx.textAlign = "left";
        ctx.fillText(task.want + " " + task.level + "\u9636", r.x + 8, r.y + 43);
        if (has) {
          ctx.fillStyle = "#4A7C59";
          P.roundRect(ctx, r.x + 7, r.y + r.h - 23, r.w - 14, 17, 5);
          ctx.fill();
          ctx.fillStyle = "#FFFDF6";
          ctx.font = "bold 9px sans-serif";
          ctx.textAlign = "center";
          ctx.fillText("\u70B9\u6B64\u4EA4\u4ED8", r.x + r.w / 2, r.y + r.h - 14.5);
          P.badge(ctx, r.x + r.w - 6, r.y + 6, 4.5);
        } else {
          ctx.fillStyle = "#8C7D6B";
          ctx.font = "10px sans-serif";
          ctx.textAlign = "left";
          ctx.fillText("\u7F3A " + task.want, r.x + 8, r.y + r.h - 13);
        }
        hits.push({ id: "task:" + i, rect: r, data: { taskId: task.id } });
      });
    }
    function drawSellZone(ctx, L, dragging, hits) {
      var s = L.field.sellZone;
      ctx.fillStyle = dragging ? "#6E4726" : "#7A512D";
      P.roundRect(ctx, s.x - 1, s.y - 1, s.w + 2, s.h + 2, 11);
      ctx.fill();
      ctx.fillStyle = dragging ? "rgba(236,214,180,0.96)" : "rgba(250,245,233,0.94)";
      P.roundRect(ctx, s.x + 3, s.y + 3, s.w - 6, s.h - 6, 8);
      ctx.fill();
      ctx.strokeStyle = dragging ? "#B88446" : "#D4C3A3";
      ctx.lineWidth = dragging ? 1.6 : 1;
      ctx.stroke();
      ctx.fillStyle = dragging ? "#6E4720" : "#7A512D";
      ctx.font = "bold 12px sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(dragging ? "\u677E\u624B\u5373\u53EF\u51FA\u552E \xB7 +1 \u94F6\u5143\u5B9D" : "\u51FA\u552E\u533A \xB7 \u62D6\u81F3\u6B64\u5904\u6362\u53D6 +1 \u94F6\u5143\u5B9D", s.x + s.w / 2, s.y + s.h / 2);
      hits.push({ id: "sellZone", rect: s, lowPriority: true });
    }
    function hasDeliverable(state) {
      return state.tasks.some(function(task) {
        return state.board.some(function(it) {
          return it && LOGIC.isChainItem(it) && LOGIC.itemDisplayName(it) === task.want;
        });
      });
    }
    function drawTabIcon(ctx, key, cx, cy, active) {
      ctx.save();
      if (key === "home") {
        ctx.fillStyle = active ? "#FCE8BA" : "#8B6239";
        P.roundRect(ctx, cx - 8, cy - 2, 16, 10, 2);
        ctx.fill();
        ctx.fillStyle = active ? "#FFFDF6" : "#588157";
        ctx.beginPath();
        ctx.moveTo(cx - 11.5, cy - 1);
        ctx.lineTo(cx, cy - 10.5);
        ctx.lineTo(cx + 11.5, cy - 1);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = active ? "#4A7C59" : "#FFFDF6";
        P.roundRect(ctx, cx - 2.5, cy + 1.5, 5, 6.5, 1);
        ctx.fill();
      } else {
        ctx.fillStyle = active ? "#A3E4A8" : "#58945C";
        ctx.beginPath();
        ctx.ellipse(cx - 3.5, cy - 3.5, 4.5, 3, -0.4, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.ellipse(cx + 3.5, cy - 4, 4.5, 3, 0.4, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.ellipse(cx, cy - 5, 3.5, 2.8, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = active ? "#FCE8BA" : "#7A512D";
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.arc(cx, cy + 0.5, 7, Math.PI, 0);
        ctx.stroke();
        ctx.fillStyle = active ? "#F5D49B" : "#B5844C";
        ctx.beginPath();
        ctx.ellipse(cx, cy + 1, 9.5, 7, 0, 0, Math.PI);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = active ? "#8B5A2B" : "#6E4726";
        ctx.lineWidth = 1;
        ctx.stroke();
      }
      ctx.restore();
    }
    function drawTabBar(ctx, state, L, hits, cache, dpr) {
      var C = CFG.COLORS;
      var tw = Math.round(L.tabBar.w), th = Math.round(L.tabBar.h);
      if (cache) {
        var tabBg = cache.get("hud_tab_wood_" + tw + "x" + th, tw + 6, th + 8, dpr || 1, function(c) {
          P.woodFrame(c, 0, 0, tw, th, 14, {
            borderW: 5,
            innerFill: "rgba(252,248,239,0.96)",
            brassCorners: true
          });
        });
        ctx.drawImage(tabBg, L.tabBar.x, L.tabBar.y, tw + 6, th + 8);
      } else {
        P.woodFrame(ctx, L.tabBar.x, L.tabBar.y, tw, th, 14, { borderW: 5, innerFill: "rgba(252,248,239,0.96)" });
      }
      var pending = hasDeliverable(state);
      L.tabBar.tabs.forEach(function(t) {
        var active = state.scene === t.key;
        var padTab = { x: t.x + 2, y: t.y + 1, w: t.w - 4, h: t.h - 2 };
        if (active) {
          P.woodButton(ctx, padTab, "#5E926E", "#3E6B4C", "#294A33", "#FFFDF6", "", 13);
        }
        var fg = active ? "#FFFDF6" : "#4A7C59";
        var showBang = t.key === "field" && pending;
        var cy = t.y + t.h / 2;
        ctx.font = "bold 13px sans-serif";
        var labelW = ctx.measureText(t.label).width;
        var iconSpace = 24;
        var totalW = iconSpace + labelW;
        var startX = t.x + (t.w - totalW) / 2 - (showBang ? 6 : 0);
        drawTabIcon(ctx, t.key, startX + 10, cy, active);
        ctx.fillStyle = fg;
        ctx.textAlign = "left";
        ctx.textBaseline = "middle";
        ctx.fillText(t.label, startX + iconSpace, cy);
        if (showBang) {
          var bx = Math.min(t.x + t.w - 12, startX + totalW + 10);
          P.badge(ctx, bx, t.y + 10, 7);
          ctx.fillStyle = C.white;
          ctx.font = "bold 10px sans-serif";
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText("!", bx, t.y + 10);
        }
        hits.push({ id: "tab:" + t.key, rect: t, data: { scene: t.key } });
      });
    }
    function drawHomeEntries(ctx, state, L, t, hits) {
      var s = L.home.scene;
      var r = Math.max(18, Math.min(22, Math.round(s.w * 0.062)));
      var leftX = s.x + r + 8;
      var rightX = s.x + s.w - r - 8;
      var entries = [
        { id: "game", label: "\u73A9\u6CD5", x: leftX, y: s.y + s.h * 0.14, cd: "17\u65F626\u5206", dot: true },
        { id: "feast", label: "\u5BB4\u5E2D", x: leftX, y: s.y + s.h * 0.3, cd: "2\u65F626\u5206", dot: false },
        { id: "trade", label: "\u6E38\u5546", x: leftX, y: s.y + s.h * 0.46, cd: "3\u592916\u65F6", dot: true },
        { id: "gift", label: "\u597D\u793C", x: rightX, y: s.y + s.h * 0.14, cd: "27\u65F614\u5206", dot: true },
        { id: "build", label: "\u8425\u9020", x: rightX, y: s.y + s.h * 0.3, cd: "3\u592916\u65F6", dot: false },
        { id: "daily", label: "\u65E5\u5E38", x: rightX, y: s.y + s.h * 0.46, cd: "16\u65F626\u5206", dot: true }
      ];
      entries.forEach(function(e) {
        P.drawEntryIcon(ctx, e.id, e.x, e.y, r, e.cd, e.label, e.dot);
        hits.push({ id: "entry:" + e.id, rect: { x: e.x - r - 6, y: e.y - r - 4, w: (r + 6) * 2, h: r * 2 + 22 }, data: { label: e.label } });
      });
      var sb = L.home.storyBtn;
      P.woodButton(ctx, sb, "#649672", "#437352", "#264731", "#FFFDF6", "", 12);
      P.drawScrollIcon(ctx, sb.x + 26, sb.y + sb.h / 2, 0.95);
      ctx.fillStyle = "#FFFDF6";
      ctx.font = "bold 12.5px sans-serif";
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      ctx.fillText("\u5F00\u7BC7\u5267\u60C5", sb.x + 41, sb.y + sb.h / 2 + 0.5);
      hits.push({ id: "storyBtn", rect: sb });
      if (state.level2Shown) {
        var vb = L.home.villageBtn;
        P.woodButton(ctx, vb, "#EFE6D5", "#DFD3BC", "#8B6F47", "#5A4634", "", 11);
        P.drawHutIcon(ctx, vb.x + 17, vb.y + vb.h / 2, 0.85);
        ctx.fillStyle = "#5A4634";
        ctx.font = "bold 11px sans-serif";
        ctx.textAlign = "left";
        ctx.textBaseline = "middle";
        ctx.fillText("\u5E84\u6237(\u5C06\u5F00\u653E)", vb.x + 30, vb.y + vb.h / 2 + 0.5);
        hits.push({ id: "villageBtn", rect: vb });
      }
    }
    module.exports = {
      inRect,
      contentRight,
      drawButton,
      hasDeliverable,
      drawTopInfo,
      drawTaskBar,
      drawSellZone,
      drawTabBar,
      drawHomeEntries
    };
  }
});

// js/render/cache.js
var require_cache = __commonJS({
  "js/render/cache.js"(exports, module) {
    var ENV = require_env();
    function createLayerCache() {
      var layers = {};
      function get(key, w, h, dpr, drawFn) {
        var rec = layers[key];
        var pw = Math.round(w), ph = Math.round(h);
        if (!rec || rec.dirty || rec.w !== pw || rec.h !== ph || rec.dpr !== dpr) {
          if (!rec) rec = layers[key] = { off: null, w: 0, h: 0, dpr: 0, dirty: true };
          rec.off = ENV.createOffscreen(pw, ph, dpr);
          rec.w = pw;
          rec.h = ph;
          rec.dpr = dpr;
          rec.dirty = false;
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
      function has(key) {
        return !!layers[key] && !layers[key].dirty;
      }
      return { get, invalidate, invalidateAll, has };
    }
    module.exports = { createLayerCache };
  }
});

// js/render/index.js
var require_render = __commonJS({
  "js/render/index.js"(exports, module) {
    var CFG = require_config();
    var LOGIC = require_logic();
    var P = require_painter();
    var SCENE = require_scene();
    var HUD = require_hud();
    function createRenderer(mainCanvas, env, dpr) {
      var cache = require_cache().createLayerCache();
      var loader = env.createImageLoader(mainCanvas);
      var hits = [];
      var wildernessParticles = P.createWildernessParticles(38);
      var fgParticles = P.createWildernessParticles(10);
      var entityLayer = { off: null, w: 0, h: 0, dpr: 0, dirty: true, lastAt: 0, sig: "", hits: [] };
      var fxLayer = { off: null, w: 0, h: 0, dpr: 0, dirty: true };
      function ensureLayer(layer, w, h) {
        var pw = Math.max(1, Math.round(w)), ph = Math.max(1, Math.round(h));
        if (!layer.off || layer.w !== pw || layer.h !== ph || layer.dpr !== dpr) {
          layer.off = env.createOffscreen(pw, ph, dpr);
          layer.w = pw;
          layer.h = ph;
          layer.dpr = dpr;
          layer.dirty = true;
        }
        return layer.off;
      }
      loader.load("bg_home", "assets/bg_home.jpg", function() {
        cache.invalidateAll();
        entityLayer.dirty = true;
      });
      loader.load("bg_field", "assets/bg_field.jpg", function() {
        cache.invalidateAll();
      });
      function drawFullBg(ctx, key, L) {
        var img = loader.get(key);
        if (!img || !img.width) return false;
        var iw = img.width, ih = img.height;
        var scale = Math.max(L.W / iw, L.H / ih);
        var dw = iw * scale, dh = ih * scale;
        var dx = (L.W - dw) / 2, dy = (L.H - dh) / 2;
        ctx.drawImage(img, dx, dy, dw, dh);
        return true;
      }
      function drawBgLayer(ctx, key, L, isHomeFallback) {
        var img = loader.get(key);
        var readyTag = img && img.width ? "img" : "proc";
        var cw = Math.max(1, Math.round(L.W)), ch = Math.max(1, Math.round(L.H));
        var bgCanvas = cache.get("bg_comp_" + key + "_" + cw + "x" + ch + "_" + readyTag, cw, ch, dpr, function(c, w, h) {
          if (img && img.width) {
            drawFullBg(c, key, { W: w, H: h });
          } else if (isHomeFallback) {
            SCENE.drawRichHome(c, w, h);
          } else {
            SCENE.drawFieldScene(c, { x: 0, y: 0, w, h }, cache, dpr);
          }
          var haze = c.createLinearGradient(0, 0, 0, h);
          haze.addColorStop(0, "rgba(255,248,228,0.10)");
          haze.addColorStop(0.55, "rgba(255,250,238,0.03)");
          haze.addColorStop(1, "rgba(42,32,18,0.06)");
          c.fillStyle = haze;
          c.fillRect(0, 0, w, h);
        });
        ctx.drawImage(bgCanvas, 0, 0, L.W, L.H);
      }
      function drawEntityLayer(ctx, state, ui, L, t) {
        var off = ensureLayer(entityLayer, L.W, L.H);
        var sig = (state.gender || "") + "|" + (state.name || "") + "|" + state.scene + "|" + Math.round(L.W) + "x" + Math.round(L.H);
        var hasActiveAnim = false;
        if (ui && ui.charAnims) {
          var keys = Object.keys(ui.charAnims);
          for (var i = 0; i < keys.length; i++) {
            var ca = ui.charAnims[keys[i]];
            if (ca && (ca.walkBlend > 0.01 || ca.interactBlend > 0.01 || ca.speakBlend > 0.01 || ca.blinkBlend > 0.01)) {
              hasActiveAnim = true;
              break;
            }
          }
        }
        var minInterval = hasActiveAnim ? 14 : 22;
        var needRedraw = entityLayer.dirty || entityLayer.sig !== sig || !ui.modal && t - entityLayer.lastAt >= minInterval;
        if (needRedraw) {
          var ectx = off.ctx;
          ectx.setTransform(dpr, 0, 0, dpr, 0, 0);
          ectx.clearRect(0, 0, L.W, L.H);
          var localHits = [];
          SCENE.drawPeopleOnBg(ectx, L.home.scene, state, ui, cache, dpr, t, localHits);
          entityLayer.hits = localHits;
          entityLayer.lastAt = t;
          entityLayer.sig = sig;
          entityLayer.dirty = false;
        }
        for (var j = 0; j < entityLayer.hits.length; j++) hits.push(entityLayer.hits[j]);
        ctx.drawImage(off.canvas, 0, 0, L.W, L.H);
      }
      function drawFxLayer(ctx, L, t, withFg) {
        var off = ensureLayer(fxLayer, L.W, L.H);
        var fctx = off.ctx;
        fctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        fctx.clearRect(0, 0, L.W, L.H);
        P.drawWildernessParticles(fctx, wildernessParticles, L.W, L.H, t);
        if (withFg) P.drawWildernessParticles(fctx, fgParticles, L.W, L.H, t + 2800);
        ctx.drawImage(off.canvas, 0, 0, L.W, L.H);
      }
      function cellCenter(L, index) {
        var b = L.field.board;
        return {
          x: b.x + (index % CFG.BOARD_SIZE + 0.5) * b.cell,
          y: b.y + (Math.floor(index / CFG.BOARD_SIZE) + 0.5) * b.cell
        };
      }
      function drawItem(ctx, cx, cy, r, it) {
        if (!it || !Number.isInteger(it.chain) || !Number.isInteger(it.level) || it.chain < 0 || it.chain >= CFG.CHAINS.length || it.level < 1 || it.level > CFG.MAX_LEVEL) return;
        ctx.fillStyle = "rgba(50,40,30,0.24)";
        ctx.beginPath();
        ctx.ellipse(cx, cy + r * 0.52, r * 0.95, r * 0.38, 0, 0, Math.PI * 2);
        ctx.fill();
        var isVeg = it.chain === 0;
        var outerBorder = isVeg ? "#8BA888" : "#C49A70";
        ctx.fillStyle = outerBorder;
        ctx.beginPath();
        ctx.arc(cx, cy, r + 2.5, 0, Math.PI * 2);
        ctx.fill();
        var g = ctx.createRadialGradient(cx - r * 0.3, cy - r * 0.3, 2, cx, cy, r);
        if (isVeg) {
          var vegStops = [
            ["#CDEAC0", "#88BC7E"],
            ["#BFE3B0", "#74A86A"],
            ["#A8D696", "#5C9452"],
            ["#8FC77B", "#48803E"],
            ["#75B360", "#346A2A"]
          ];
          var vs = vegStops[it.level - 1] || vegStops[0];
          g.addColorStop(0, vs[0]);
          g.addColorStop(1, vs[1]);
        } else {
          var meatStops = [
            ["#F9D3B4", "#DF9D74"],
            ["#F4BE9B", "#CC835A"],
            ["#ECA680", "#B56A43"],
            ["#DF8F66", "#9B512C"],
            ["#CE764E", "#803B19"]
          ];
          var ms = meatStops[it.level - 1] || meatStops[0];
          g.addColorStop(0, ms[0]);
          g.addColorStop(1, ms[1]);
        }
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "rgba(255,255,255,0.45)";
        ctx.beginPath();
        ctx.ellipse(cx - r * 0.25, cy - r * 0.32, r * 0.45, r * 0.22, -0.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "rgba(0,0,0,0.28)";
        ctx.beginPath();
        ctx.arc(cx - r * 0.46, cy - r * 0.46, 6.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#FFFDF6";
        ctx.font = "bold 8px sans-serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(it.level + "\u9636", cx - r * 0.46, cy - r * 0.46);
        var name = CFG.itemName(it.chain, it.level);
        ctx.fillStyle = "#FFFDF6";
        ctx.font = "bold " + Math.max(10, Math.round(r * 0.36)) + "px sans-serif";
        ctx.shadowColor = "rgba(0,0,0,0.4)";
        ctx.shadowBlur = 3;
        ctx.fillText(name.length > 3 ? name.slice(0, 3) : name, cx, cy + 2);
        ctx.shadowBlur = 0;
      }
      function drawTitle(ctx, ui, L, t) {
        if (!drawFullBg(ctx, "bg_home", L)) {
          SCENE.drawFieldScene(ctx, { x: 0, y: 0, w: L.W, h: L.H }, cache, dpr);
        }
        ctx.fillStyle = "rgba(255,248,230,0.10)";
        ctx.fillRect(0, 0, L.W, L.H);
        P.drawWildernessParticles(ctx, wildernessParticles, L.W, L.H, t);
        var cardTop = L.title.male.y - 134;
        var cardH = L.title.start.y + L.title.start.h - cardTop + 26;
        var cardW = Math.round(L.W - L.pad * 2);
        var titleBoxW = Math.min(cardW - 44, 276);
        var titleBoxH = 40;
        var tbx = Math.round(L.W / 2 - titleBoxW / 2), tby = Math.round(cardTop + 20);
        var cardBg = cache.get("title_wood_card_" + cardW + "x" + Math.round(cardH), cardW + 8, Math.round(cardH) + 10, dpr, function(c) {
          P.woodFrame(c, 0, 0, cardW, Math.round(cardH), 18, {
            borderW: 9,
            innerFill: "rgba(252,248,239,0.95)",
            brassCorners: true
          });
          P.woodPlaque(c, tbx - L.pad, tby - cardTop, titleBoxW, titleBoxH, "\u5CAD\u5357\u8352\u91CE \xB7 \u7834\u5C4B\u6C42\u751F");
        });
        ctx.drawImage(cardBg, L.pad, cardTop, cardW + 8, Math.round(cardH) + 10);
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillStyle = "#6E5D4F";
        ctx.font = "12px sans-serif";
        ctx.fillText("\u7A7F\u8D8A\u6D41\u653E\u5CAD\u5357 \xB7 \u5E26\u5168\u5BB6\u8001\u5C0F\u5F00\u8352\u6C42\u5B58", L.W / 2, cardTop + 78);
        ctx.fillStyle = "#7A4F2B";
        ctx.font = "bold 13px sans-serif";
        ctx.fillText("\u2014 \u9009\u62E9\u4E3B\u89D2\u8EAB\u4EFD \u2014", L.W / 2, L.title.male.y - 18);
        var isMale = ui.gender === "male";
        var isFemale = ui.gender === "female";
        P.woodButton(
          ctx,
          L.title.male,
          isMale ? "#5D926C" : "#EFE7D8",
          isMale ? "#3D6B4A" : "#DFD3BE",
          isMale ? "#284A32" : "#B8A58B",
          isMale ? "#FFFDF6" : "#5A4634",
          "\u7537 \xB7 \u8C26\u8C26\u516C\u5B50",
          13
        );
        P.woodButton(
          ctx,
          L.title.female,
          isFemale ? "#C77889" : "#EFE7D8",
          isFemale ? "#9F5263" : "#DFD3BE",
          isFemale ? "#6B303D" : "#B8A58B",
          isFemale ? "#FFFDF6" : "#5A4634",
          "\u5973 \xB7 \u806A\u6167\u59D1\u5A18",
          13
        );
        var nb = L.title.rename;
        var rb = L.title.randomBtn;
        ctx.fillStyle = "#8B6F47";
        P.roundRect(ctx, nb.x - 1.5, nb.y - 1.5, nb.w + 3, nb.h + 3, 11);
        ctx.fill();
        ctx.fillStyle = "#FFFDF9";
        P.roundRect(ctx, nb.x, nb.y, nb.w, nb.h, 10);
        ctx.fill();
        ctx.strokeStyle = "#D4C3A3";
        ctx.lineWidth = 1;
        ctx.stroke();
        ctx.textAlign = "left";
        ctx.textBaseline = "middle";
        ctx.font = "14px sans-serif";
        if (ui.name) {
          ctx.fillStyle = "#3E2F20";
          ctx.fillText(ui.name, nb.x + 12, nb.y + nb.h / 2);
        } else {
          ctx.fillStyle = "#9C8E7D";
          ctx.fillText("\u70B9\u6B64\u8BBE\u7F6E\u6635\u79F0", nb.x + 12, nb.y + nb.h / 2);
        }
        if (rb) {
          P.woodButton(ctx, rb, "#9B754B", "#7A5632", "#4D3319", "#FFFDF6", "\u968F\u673A", 13);
        }
        ctx.textAlign = "center";
        ctx.font = "11px sans-serif";
        ctx.fillStyle = "#8C7D6B";
        ctx.fillText("\u7559\u7A7A\u5F00\u59CB\u5C06\u81EA\u52A8\u751F\u6210\u8BD7\u610F\u56FD\u98CE\u540D\u5B57", L.W / 2, nb.y + nb.h + 18);
        P.woodButton(ctx, L.title.start, "#D34836", "#A62D20", "#63160E", "#FFFDF6", "\u5F00\u59CB\u7A7F\u8D8A \xB7 \u7834\u5C4B\u6C42\u751F", 15);
        P.drawWildernessParticles(ctx, fgParticles, L.W, L.H, t + 4500);
        hits.push({ id: "title:male", rect: L.title.male });
        hits.push({ id: "title:female", rect: L.title.female });
        hits.push({ id: "title:rename", rect: nb });
        if (rb) hits.push({ id: "title:random", rect: rb });
        hits.push({ id: "title:start", rect: L.title.start });
      }
      function drawBoard(ctx, state, ui, L, t) {
        var b = L.field.board;
        var bw = Math.round(b.size + 14);
        var boardBg = cache.get("board_wood_" + bw, bw + 8, bw + 8, dpr, function(c) {
          P.woodFrame(c, 0, 0, bw, bw, 16, {
            borderW: 6,
            innerFill: "rgba(255,253,246,0.92)",
            brassCorners: false
          });
        });
        ctx.drawImage(boardBg, b.x - 7, b.y - 7, bw + 8, bw + 8);
        for (var i = 0; i < CFG.BOARD_SIZE * CFG.BOARD_SIZE; i++) {
          var p = cellCenter(L, i);
          ctx.fillStyle = i % 2 === 0 ? "#F3EEE3" : "#EAE2D2";
          P.roundRect(ctx, p.x - b.cell / 2 + 2.5, p.y - b.cell / 2 + 2.5, b.cell - 5, b.cell - 5, 9);
          ctx.fill();
          var dragging = ui.dragging && ui.dragging.kind === "board" && ui.dragging.index === i;
          var it = state.board[i];
          if (it && !dragging) drawItem(ctx, p.x, p.y, b.cell * 0.36, it);
          hits.push({ id: "board:" + i, rect: { x: p.x - b.cell / 2, y: p.y - b.cell / 2, w: b.cell, h: b.cell }, lowPriority: true });
        }
        if (ui.dragging && ui.dragging.item) drawItem(ctx, ui.dragging.x, ui.dragging.y, b.cell * 0.4, ui.dragging.item);
      }
      function drawOverlays(ctx, ui, L) {
        if (ui.toast) {
          var tw = Math.min(L.W - 60, 330), tx = (L.W - tw) / 2, ty = L.H - 118;
          ctx.fillStyle = "rgba(74,65,55,0.92)";
          P.roundRect(ctx, tx, ty, tw, 38, 10);
          ctx.fill();
          ctx.fillStyle = CFG.COLORS.white;
          ctx.font = "13px sans-serif";
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          P.wrapText(ctx, ui.toast.text, L.W / 2, ty + 12, tw - 16, 16, 2);
          hits.push({ id: "toast", rect: { x: tx, y: ty, w: tw, h: 38 } });
        }
        if (ui.stickyTip) {
          var sw = Math.min(L.W - 60, 340), sx = (L.W - sw) / 2, sy = L.H - 156;
          ctx.fillStyle = "rgba(74,65,55,0.95)";
          P.roundRect(ctx, sx, sy, sw, 50, 10);
          ctx.fill();
          ctx.fillStyle = CFG.COLORS.white;
          ctx.font = "12px sans-serif";
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          P.wrapText(ctx, ui.stickyTip, L.W / 2, sy + 14, sw - 20, 15, 2);
          ctx.fillStyle = "rgba(255,255,255,0.7)";
          ctx.font = "10px sans-serif";
          ctx.fillText("\u70B9\u5C4F\u5E55\u5173\u95ED", L.W / 2, sy + 40);
          hits.push({ id: "stickyTip", rect: { x: sx, y: sy, w: sw, h: 50 } });
        }
        if (ui.bubble) {
          var b = ui.bubble;
          ctx.font = "bold 12px sans-serif";
          var bw = Math.max(56, ctx.measureText(b.text).width + 24), bh = 30;
          var bx = Math.max(6, Math.min(L.W - bw - 6, b.x - bw / 2)), by = Math.max(4, b.y - bh);
          ctx.fillStyle = "rgba(111,143,106,0.96)";
          P.roundRect(ctx, bx, by, bw, bh, 10);
          ctx.fill();
          ctx.beginPath();
          ctx.moveTo(b.x - 6, by + bh);
          ctx.lineTo(b.x + 6, by + bh);
          ctx.lineTo(b.x, by + bh + 8);
          ctx.closePath();
          ctx.fill();
          ctx.fillStyle = CFG.COLORS.white;
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText(b.text, bx + bw / 2, by + bh / 2);
        }
        if (ui.path) drawPathPanel(ctx, ui.path, L);
        if (ui.modal) drawModal(ctx, ui.modal, L);
      }
      function modalLayout(L) {
        var w = Math.min(L.W - 40, 380), h = Math.min(L.H - 100, 340);
        var x = (L.W - w) / 2, y = (L.H - h) / 2, bw = 100, bh = 36;
        return { x, y, w, h, close: { x: x + (w - bw) / 2, y: y + h - bh - 18, w: bw, h: bh } };
      }
      function drawPathPanel(ctx, path, L) {
        var C = CFG.COLORS;
        ctx.fillStyle = "rgba(30,22,15,0.48)";
        ctx.fillRect(0, 0, L.W, L.H);
        var w = Math.round(Math.min(L.W - 40, 360)), h = 236, x = Math.round((L.W - w) / 2), y = Math.round((L.H - h) / 2 - 30);
        var panelBg = cache.get("path_wood_" + w + "x" + h, w + 8, h + 8, dpr, function(c) {
          P.woodFrame(c, 0, 0, w, h, 14, { borderW: 7, innerFill: "#FCF8EF", brassCorners: true });
        });
        ctx.drawImage(panelBg, x, y, w + 8, h + 8);
        ctx.fillStyle = "#5A371B";
        ctx.font = "bold 15px sans-serif";
        ctx.textAlign = "left";
        ctx.textBaseline = "middle";
        ctx.fillText("\u5408\u6210\u8DEF\u5F84", x + 22, y + 26);
        var chain = CFG.CHAINS[path.chain];
        for (var i = 0; i < chain.items.length; i++) {
          var cur = i + 1 === path.level;
          ctx.fillStyle = cur ? "#C0392B" : C.text;
          ctx.font = (cur ? "bold " : "") + "13px sans-serif";
          ctx.fillText(i + 1 + "\u7EA7  " + chain.items[i] + (cur ? "   \u2190 \u5F53\u524D" : ""), x + 26, y + 58 + i * 22);
        }
        ctx.fillStyle = C.brownDark;
        ctx.font = "bold 12px sans-serif";
        ctx.fillText("\u4EF7\u503C 1 \u94F6\u5143\u5B9D\uFF08\u62D6\u5230\u51FA\u552E\u533A\uFF09", x + 22, y + h - 42);
        ctx.fillStyle = C.textLight;
        ctx.font = "10px sans-serif";
        ctx.fillText("\u70B9\u5C4F\u5E55\u5173\u95ED", x + 22, y + h - 20);
        hits.push({ id: "path", rect: { x: 0, y: 0, w: L.W, h: L.H } });
      }
      function drawModal(ctx, modal, L) {
        var C = CFG.COLORS, m = modalLayout(L);
        ctx.fillStyle = "rgba(30,22,15,0.52)";
        ctx.fillRect(0, 0, L.W, L.H);
        var mw = Math.round(m.w), mh = Math.round(m.h);
        var modalBg = cache.get("modal_wood_" + mw + "x" + mh, mw + 8, mh + 8, dpr, function(c) {
          P.woodFrame(c, 0, 0, mw, mh, 16, { borderW: 8, innerFill: "#FCF8EF", brassCorners: true });
        });
        ctx.drawImage(modalBg, m.x, m.y, mw + 8, mh + 8);
        var ty = m.y + 28;
        if (modal.type === "story") {
          P.woodButton(ctx, { x: m.x + 22, y: m.y + 22, w: 56, h: 56 }, "#6B9976", "#4A7C59", "#2E543A", C.white, "\u4F60", 16);
          ctx.fillStyle = "#5A371B";
          ctx.font = "bold 13px sans-serif";
          ctx.textAlign = "left";
          ctx.fillText("\u5F00\u7BC7\u624B\u672D", m.x + 90, m.y + 50);
          ty = m.y + 98;
        }
        ctx.fillStyle = "#5A371B";
        ctx.font = "bold 16px sans-serif";
        ctx.textAlign = "left";
        ctx.textBaseline = "middle";
        ctx.fillText(modal.title || "", m.x + 22, ty);
        ty += 30;
        ctx.fillStyle = C.text;
        ctx.font = "13px sans-serif";
        (modal.lines || []).forEach(function(line) {
          P.wrapText(ctx, line, m.x + 22, ty, m.w - 44, 20, 6);
          ty += Math.max(1, Math.ceil(ctx.measureText(line).width / (m.w - 44))) * 20 + 8;
        });
        P.woodButton(ctx, m.close, "#9B754B", "#7A5632", "#4D3319", C.white, modal.button || "\u77E5\u9053\u4E86", 14);
        hits.push({ id: "modalClose", rect: m.close });
        hits.push({ id: "modal", rect: { x: 0, y: 0, w: L.W, h: L.H } });
      }
      function render(ctx, state, ui, L, t) {
        hits.length = 0;
        ctx.clearRect(0, 0, L.W, L.H);
        ctx.fillStyle = CFG.COLORS.bg;
        ctx.fillRect(0, 0, L.W, L.H);
        if (state.phase === "title") {
          drawTitle(ctx, ui, L, t);
          drawOverlays(ctx, ui, L);
          return;
        }
        if (state.scene === "field") {
          drawBgLayer(ctx, "bg_field", L, false);
        } else {
          drawBgLayer(ctx, "bg_home", L, true);
          drawEntityLayer(ctx, state, ui, L, t);
          drawFxLayer(ctx, L, t, true);
        }
        if (state.scene === "field") {
          drawBoard(ctx, state, ui, L, t);
          HUD.drawSellZone(ctx, L, !!ui.dragging, hits);
          HUD.drawTaskBar(ctx, state, L, hits);
        } else {
          HUD.drawHomeEntries(ctx, state, L, t, hits);
        }
        HUD.drawTopInfo(ctx, state, L, t, hits, cache, dpr);
        HUD.drawTabBar(ctx, state, L, hits, cache, dpr);
        drawOverlays(ctx, ui, L);
      }
      function hitTest(x, y) {
        for (var i = 0; i < hits.length; i++) {
          if (HUD.inRect(x, y, hits[i].rect)) return hits[i];
        }
        return null;
      }
      function invalidateAll() {
        cache.invalidateAll();
        entityLayer.dirty = true;
        fxLayer.dirty = true;
      }
      return {
        render,
        hitTest,
        invalidateAll,
        modalLayout,
        loader
      };
    }
    module.exports = { createRenderer };
  }
});

// js/main.js
var require_main = __commonJS({
  "js/main.js"(exports, module) {
    var CFG = require_config();
    var LOGIC = require_logic();
    var STORAGE = require_storage();
    var ENV = require_env();
    var RENDERER = require_render();
    var canvas;
    var ctx;
    var state;
    var ui;
    var L;
    var renderer;
    var dpr = 1;
    var gesture = null;
    var lastAnimAt = 0;
    var CHAR_HOME_POS = {
      player: { x: 0.5, y: 0.67, phase: 0.35, facing: 1 },
      father: { x: 0.15, y: 0.74, phase: 0, facing: 1 },
      mother: { x: 0.34, y: 0.8, phase: 0.85, facing: 1 },
      brother: { x: 0.66, y: 0.74, phase: 1.55, facing: -1 },
      sister: { x: 0.85, y: 0.8, phase: 2.25, facing: -1 }
    };
    function createCharAnims(now) {
      var map = {};
      Object.keys(CHAR_HOME_POS).forEach(function(k) {
        var b = CHAR_HOME_POS[k];
        map[k] = {
          x: b.x,
          y: b.y,
          homeX: b.x,
          homeY: b.y,
          targetX: b.x,
          targetY: b.y,
          mode: "idle",
          walkBlend: 0,
          walkPhase: b.phase,
          targetFacing: b.facing,
          facingBlend: b.facing,
          interactBlend: 0,
          interactUntil: 0,
          expr: "normal",
          exprBlend: 0,
          blinkBlend: 0,
          speakBlend: 0,
          phase: b.phase,
          nextDecisionAt: now + 1800 + Math.round(b.phase * 1400),
          manualTarget: false
        };
      });
      return map;
    }
    function dampValue(cur, target, speed, dt) {
      return cur + (target - cur) * (1 - Math.exp(-speed * dt));
    }
    function clampValue(v, minV, maxV) {
      return Math.max(minV, Math.min(maxV, v));
    }
    function triggerCharInteract(key, expr, duration) {
      if (!ui || !ui.charAnims || !ui.charAnims[key]) return;
      var a = ui.charAnims[key];
      var now = Date.now();
      a.mode = "interact";
      a.manualTarget = false;
      a.targetX = a.x;
      a.targetY = a.y;
      a.expr = expr || "happy";
      a.interactUntil = now + (duration || 1800);
      a.targetFacing = a.facingBlend >= 0 ? 0.35 : -0.35;
    }
    function updateCharAnims(now) {
      if (!ui || !ui.charAnims) return;
      if (!lastAnimAt) lastAnimAt = now;
      var dt = clampValue((now - lastAnimAt) * 1e-3, 1e-3, 0.05);
      lastAnimAt = now;
      var activeHome = state && state.phase === "game" && state.scene === "home" && !ui.modal;
      Object.keys(ui.charAnims).forEach(function(k) {
        var a = ui.charAnims[k];
        var bCycle = (now + Math.round(a.phase * 1900)) % 4100;
        var blinkTarget = bCycle < 190 ? Math.sin(bCycle / 190 * Math.PI) : 0;
        a.blinkBlend = dampValue(a.blinkBlend, blinkTarget, 28, dt);
        var isSpeaking = !!(ui.bubble && ui.bubble.speakerKey === k && now < ui.bubble.until);
        a.speakBlend = dampValue(a.speakBlend, isSpeaking ? 1 : 0, isSpeaking ? 16 : 9, dt);
        if (a.mode === "interact") {
          a.interactBlend = dampValue(a.interactBlend, 1, 12, dt);
          a.exprBlend = dampValue(a.exprBlend, 1, 11, dt);
          a.walkBlend = dampValue(a.walkBlend, 0, 10, dt);
          if (now >= a.interactUntil) {
            a.mode = "idle";
            a.nextDecisionAt = now + 2600 + Math.random() * 2800;
          }
        } else {
          a.interactBlend = dampValue(a.interactBlend, 0, 7.5, dt);
          var keepCalmExpr = a.mode === "idle" && a.expr !== "normal" && now < a.nextDecisionAt;
          a.exprBlend = dampValue(a.exprBlend, keepCalmExpr ? 0.85 : 0, 5.5, dt);
          if (!keepCalmExpr && a.exprBlend < 0.05 && a.interactBlend < 0.05) a.expr = "normal";
          if (a.mode === "walk") {
            var dx = a.targetX - a.x;
            var dy = a.targetY - a.y;
            var dist = Math.sqrt(dx * dx + dy * dy * 1.9);
            if (dist < 8e-3) {
              a.x = a.targetX;
              a.y = a.targetY;
              a.mode = "idle";
              a.manualTarget = false;
              a.nextDecisionAt = now + (k === "player" ? 4200 : 2800) + Math.random() * 3e3;
            } else {
              var speed = k === "player" && a.manualTarget ? 0.165 : 0.048;
              var step = Math.min(dist, speed * dt);
              a.x += dx / dist * step;
              a.y += dy / dist * step;
              a.walkPhase += dt * (k === "player" && a.manualTarget ? 11.5 : 8.2);
              if (Math.abs(dx) > 3e-3) a.targetFacing = dx >= 0 ? 1 : -1;
            }
            a.walkBlend = dampValue(a.walkBlend, 1, 10, dt);
          } else {
            a.walkBlend = dampValue(a.walkBlend, 0, 8.5, dt);
            if (activeHome && now >= a.nextDecisionAt) {
              var roll = Math.random();
              if (roll < 0.56) {
                var spanX = k === "player" ? 0.06 : 0.036;
                var spanY = k === "player" ? 0.022 : 0.015;
                a.targetX = clampValue(a.homeX + (Math.random() * 2 - 1) * spanX, 0.1, 0.9);
                a.targetY = clampValue(a.homeY + (Math.random() * 2 - 1) * spanY, 0.58, 0.81);
                a.mode = "walk";
                a.expr = "normal";
                if (Math.abs(a.targetX - a.x) > 4e-3) a.targetFacing = a.targetX >= a.x ? 1 : -1;
              } else if (roll < 0.8) {
                a.targetFacing = a.targetFacing >= 0 ? -0.9 : 0.9;
                a.expr = "normal";
                a.nextDecisionAt = now + 2200 + Math.random() * 2400;
              } else {
                a.expr = Math.random() < 0.65 ? "happy" : "surprise";
                a.nextDecisionAt = now + 1800 + Math.random() * 1400;
              }
            }
          }
        }
        a.facingBlend = dampValue(a.facingBlend, a.targetFacing, 5.5, dt);
      });
    }
    function computeLayout(W, H, info) {
      var pad = Math.max(12, Math.min(18, Math.round(W * 0.038)));
      var cap = ENV.getCapsuleRect();
      var safeTop = 0, safeBottom = 0;
      if (info.safeArea) {
        safeTop = Math.max(0, info.safeArea.top || 0);
        safeBottom = Math.max(0, H - (info.safeArea.bottom || H));
      }
      var row1Y = cap && cap.top ? cap.top : Math.max(12, safeTop + 4);
      var row1H = cap && cap.height ? Math.max(30, cap.height) : 32;
      var row1Right = cap && cap.left ? cap.left - 10 : W - pad;
      var infoTop = row1Y;
      var row2Y = Math.max(row1Y + row1H + 6, cap && cap.bottom ? cap.bottom + 8 : row1Y + 38);
      var row2H = 30;
      var cardTop = Math.max(row2Y + 8, Math.round((H - 382) / 2));
      var titleTop = cardTop + 134;
      var title = {
        male: { x: W / 2 - 130, y: titleTop, w: 122, h: 46 },
        female: { x: W / 2 + 8, y: titleTop, w: 122, h: 46 },
        rename: { x: W / 2 - 130, y: titleTop + 72, w: 186, h: 46 },
        randomBtn: { x: W / 2 + 64, y: titleTop + 72, w: 66, h: 46 },
        start: { x: W / 2 - 110, y: titleTop + 174, w: 220, h: 48 }
      };
      var upW = 54;
      var upgradeBtn = { x: row1Right - upW, y: row1Y + 2, w: upW, h: row1H - 4 };
      var affinity = { x: pad, y: row1Y, w: Math.max(80, row1Right - pad - upW - 6), h: row1H };
      var staminaW = Math.round((W - pad * 2) * 0.6);
      var stamina = { x: pad, y: row2Y, w: staminaW, h: row2H };
      var claimW = 66;
      var claimBtn = { x: pad + staminaW - claimW - 4, y: row2Y + 3, w: claimW, h: row2H - 6 };
      var ingot = { x: pad + staminaW + 8, y: row2Y, w: Math.max(70, W - pad * 2 - staminaW - 8), h: row2H };
      var infoLayout = {
        row1Y,
        row1H,
        row1Right,
        row2Y,
        row2H,
        affinity,
        upgradeBtn,
        stamina,
        claimBtn,
        ingot
      };
      var infoBottom = row2Y + row2H + 4;
      var taskTitleY = infoBottom + 10;
      var taskY = taskTitleY + 12;
      var cardW = (W - pad * 2 - 16) / 3;
      var tasks = [0, 1, 2].map(function(i) {
        return { x: pad + i * (cardW + 8), y: taskY, w: cardW, h: 86 };
      });
      var fieldContentTop = taskY + 86 + 10;
      var homeContentTop = infoBottom + 4;
      var tabH = 54;
      var bottomGap = Math.max(14, safeBottom + 6);
      var tabY = H - tabH - bottomGap;
      var tabInnerPad = 7;
      var tabW = (W - pad * 2 - tabInnerPad * 2 - 10) / 2;
      var tabs = [
        { key: "home", label: "\u5BB6", x: pad + tabInnerPad, y: tabY + 7, w: tabW, h: tabH - 14 },
        { key: "field", label: "\u91C7\u96C6", x: pad + tabInnerPad + tabW + 10, y: tabY + 7, w: tabW, h: tabH - 14 }
      ];
      var tabBar = { x: pad, y: tabY, w: W - pad * 2, h: tabH, tabs };
      var sellH = CFG.SELL_ZONE_H;
      var hintY = fieldContentTop + 4;
      var boardY = hintY + 16;
      var availH = tabY - boardY - sellH - 10;
      var boardSize = Math.max(160, Math.min(W - pad * 2, availH));
      var board = { x: (W - boardSize) / 2, y: boardY, size: boardSize, cell: boardSize / CFG.BOARD_SIZE };
      var sellZone = { x: pad, y: board.y + board.size + 8, w: W - pad * 2, h: sellH };
      var homeRect = { x: pad, y: homeContentTop, w: W - pad * 2, h: Math.max(160, tabY - homeContentTop - 8) };
      var villageBtn = { x: W - pad - 122, y: homeRect.y + 4, w: 122, h: 28 };
      var storyBtn = { x: W / 2 - 64, y: homeRect.y + homeRect.h - 42, w: 128, h: 36 };
      return {
        W,
        H,
        pad,
        capsule: cap,
        infoTop,
        title,
        info: infoLayout,
        taskTitleY,
        tasks,
        tabBar,
        field: { board, sellZone, hintY },
        home: { scene: homeRect, villageBtn, storyBtn }
      };
    }
    function start() {
      var required = [
        "migrateSave",
        "setScene",
        "merge",
        "sellItem",
        "deliverTask",
        "regenStamina",
        "claimStamina",
        "canUpgrade",
        "upgrade",
        "recipeOf",
        "createInitialState",
        "createTitleState",
        "ensurePlayableCount"
      ];
      for (var i = 0; i < required.length; i++) {
        if (typeof LOGIC[required[i]] !== "function") throw new Error("logic.js \u7F3A\u5C11\u51FD\u6570\uFF1A" + required[i]);
      }
      canvas = wx.createCanvas();
      ctx = canvas.getContext("2d");
      var info = ENV.getWindowInfo();
      dpr = Math.min(2, info.pixelRatio || 1);
      canvas.width = Math.round(info.windowWidth * dpr);
      canvas.height = Math.round(info.windowHeight * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      L = computeLayout(info.windowWidth, info.windowHeight, info);
      renderer = RENDERER.createRenderer(canvas, ENV, dpr);
      var saved = STORAGE.load();
      if (saved && saved.version === 4) {
        state = LOGIC.migrateSave(saved);
        if (state.phase === "game") {
          state = LOGIC.regenStamina(state, Date.now());
          state = LOGIC.ensurePlayableCount(state, 10);
        }
      } else {
        state = LOGIC.createTitleState(Date.now());
      }
      var initNow = Date.now();
      lastAnimAt = initNow;
      ui = {
        gender: null,
        name: "",
        modal: null,
        toast: null,
        dragging: null,
        stickyTip: null,
        bubble: null,
        path: null,
        usedNames: STORAGE.loadUsedNames(),
        charAnims: createCharAnims(initNow)
      };
      gesture = null;
      ENV.bindTouch(handleDown, handleMove, handleUp);
      if (typeof window !== "undefined") {
        window.addEventListener("resize", function() {
          if (!canvas) return;
          var info2 = ENV.getWindowInfo();
          dpr = Math.min(2, info2.pixelRatio || 1);
          canvas.width = Math.round(info2.windowWidth * dpr);
          canvas.height = Math.round(info2.windowHeight * dpr);
          ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
          L = computeLayout(info2.windowWidth, info2.windowHeight, info2);
          if (renderer && renderer.invalidateAll) renderer.invalidateAll();
        });
      }
      requestAnimationFrame(loop);
    }
    function hit(x, y) {
      return renderer.hitTest(x, y);
    }
    function hitId(x, y) {
      var h = hit(x, y);
      return h ? h.id : "";
    }
    function boardIndexAt(x, y) {
      var b = L.field.board;
      if (x < b.x || x > b.x + b.size || y < b.y || y > b.y + b.size) return -1;
      var col = Math.floor((x - b.x) / b.cell), row = Math.floor((y - b.y) / b.cell);
      if (row < 0 || row >= CFG.BOARD_SIZE || col < 0 || col >= CFG.BOARD_SIZE) return -1;
      return row * CFG.BOARD_SIZE + col;
    }
    function handleDown(x, y) {
      var topId = hitId(x, y);
      if (ui.stickyTip || ui.path || ui.modal) {
        if (topId === "stickyTip" || topId === "path" || topId === "modalClose" || topId === "modal" || topId === "toast") {
          ui.stickyTip = null;
          ui.path = null;
          ui.modal = null;
          ui.toast = null;
        }
        gesture = null;
        return;
      }
      if (state.phase === "title") {
        gesture = { lock: "title", startX: x, startY: y, time: Date.now() };
        return;
      }
      var id = topId;
      if (id.indexOf("tab:") === 0) {
        gesture = { lock: "tab", scene: hit(x, y).data.scene, startX: x, startY: y, moved: false };
        return;
      }
      if (id === "upgradeBtn" || id === "claimBtn" || id.indexOf("task:") === 0 || id === "storyBtn" || id === "villageBtn" || id.indexOf("entry:") === 0) {
        gesture = { lock: "ui", id, startX: x, startY: y, moved: false };
        handleUIClick(id, hit(x, y).data);
        ENV.vibrate();
        return;
      }
      if (id.indexOf("family:") === 0) {
        var hData = hit(x, y).data;
        var fKey = hData ? hData.key : "";
        var pName = state && state.name ? state.name : "\u6211";
        var quotes = {
          player: [
            pName + "\uFF1A\u300C\u5CAD\u5357\u5C71\u91CE\u867D\u50FB\uFF0C\u65E2\u6765\u4E4B\uFF0C\u5FC5\u80FD\u643A\u5BB6\u4EBA\u5F00\u51FA\u4E00\u7247\u5929\u5730\uFF01\u300D",
            pName + "\uFF1A\u300C\u4ECA\u65E5\u6625\u98CE\u6B63\u597D\uFF0C\u518D\u53BB\u5C71\u6797\u91CC\u5BFB\u4E9B\u91CE\u83DC\u4E0E\u730E\u7269\u5427\uFF01\u300D",
            pName + "\uFF1A\u300C\u53EA\u8981\u6B65\u5C65\u4E0D\u505C\uFF0C\u8FD9\u7834\u5C4B\u5B9A\u80FD\u53D8\u6210\u5B89\u7A33\u597D\u5E84\u56ED\u3002\u300D"
          ],
          father: ["\u82CF\u6B63\u8A00\uFF1A\u300C\u53EA\u8981\u5168\u5BB6\u9F50\u5FC3\uFF0C\u7834\u5C4B\u4EA6\u53EF\u8F9F\u826F\u7530\u3002\u300D", "\u82CF\u6B63\u8A00\uFF1A\u300C\u4ECA\u65E5\u8F9B\u82E6\u6211\u513F\u4E86\uFF0C\u505A\u4E8B\u5207\u83AB\u64CD\u4E4B\u8FC7\u6025\u3002\u300D", "\u82CF\u6B63\u8A00\uFF1A\u300C\u867D\u906D\u8D2C\u6D41\u653E\uFF0C\u4E3A\u7236\u5B9A\u62A4\u5168\u5BB6\u5E73\u5B89\u3002\u300D"],
          mother: ["\u4F55\u5A49\uFF1A\u300C\u6211\u71AC\u4E86\u70ED\u91CE\u83DC\u6C64\uFF0C\u6211\u513F\u5FEB\u8D81\u70ED\u6696\u6696\u8EAB\u3002\u300D", "\u4F55\u5A49\uFF1A\u300C\u6709\u4F60\u8FD9\u822C\u61C2\u4E8B\u5468\u5168\uFF0C\u5A18\u5FC3\u91CC\u8E0F\u5B9E\u591A\u4E86\u3002\u300D", "\u4F55\u5A49\uFF1A\u300C\u5CAD\u5357\u591C\u91CC\u5C71\u98CE\u5927\uFF0C\u5207\u8BB0\u83AB\u53D7\u4E86\u5BD2\u3002\u300D"],
          brother: ["\u82CF\u77F3\uFF1A\u300C\u963F\u5144/\u963F\u59CA\uFF01\u770B\u6211\u6293\u5230\u4EC0\u4E48\u91CE\u5473\u4E86\uFF01\u300D", "\u82CF\u77F3\uFF1A\u300C\u7B49\u6211\u518D\u957F\u9AD8\u4E9B\uFF0C\u6211\u4E5F\u968F\u4F60\u4E0A\u5C71\u6316\u91CE\u83DC\uFF01\u300D", "\u82CF\u77F3\uFF1A\u300C\u563F\u563F\uFF0C\u6211\u4ECA\u5929\u5E2E\u5FD9\u642C\u4E86\u597D\u591A\u5E72\u67F4\u706B\uFF01\u300D"],
          sister: ["\u82CF\u82D7\uFF1A\u300C\u963F\u5144/\u963F\u59CA~ \u82D7\u82D7\u91C7\u4E86\u4E00\u6735\u5C0F\u82B1\u9001\u4F60\uFF01\u300D", "\u82CF\u82D7\uFF1A\u300C\u82D7\u82D7\u4E56\u4E56\u7684\uFF0C\u82D7\u82D7\u4E0D\u6DFB\u4E71~\u300D", "\u82CF\u82D7\uFF1A\u300C\u963F\u5144/\u963F\u59CA\uFF0C\u82D7\u82D7\u4ECA\u5929\u957F\u9AD8\u4E86\u561B~\u300D"]
        };
        var exprPick = fKey === "mother" || fKey === "sister" ? "love" : "happy";
        triggerCharInteract(fKey, exprPick, 1850);
        var list = quotes[fKey] || ["\u5BB6\u4EBA\uFF1A\u300C\u4E00\u5BB6\u4EBA\u5728\u4E00\u8D77\uFF0C\u4FBF\u662F\u597D\u5149\u666F\u3002\u300D"];
        var text = list[Math.floor(Math.random() * list.length)];
        showToast(text);
        showBubble(fKey === "player" ? "\u2728 \u5143\u6C14\u6EE1\u6EE1" : "\u{1F496} \u597D\u611F +1", { x: x - 24, y: y - 42, w: 48, h: 0 }, 1550, fKey);
        ENV.vibrate();
        gesture = { lock: "none", startX: x, startY: y };
        return;
      }
      if (state.scene === "home" && !id && inRectManual(x, y, L.home.scene) && ui.charAnims && ui.charAnims.player) {
        var hs = L.home.scene;
        var rawNy = (y - hs.y) / hs.h;
        if (rawNy >= 0.52 && rawNy <= 0.86) {
          var nx = clampValue((x - hs.x) / hs.w, 0.12, 0.88);
          var ny = clampValue(rawNy, 0.56, 0.81);
          var pa = ui.charAnims.player;
          pa.targetX = nx;
          pa.targetY = ny;
          pa.mode = "walk";
          pa.manualTarget = true;
          pa.expr = "happy";
          if (Math.abs(nx - pa.x) > 4e-3) pa.targetFacing = nx >= pa.x ? 1 : -1;
        }
        gesture = { lock: "none", startX: x, startY: y };
        return;
      }
      if (state.scene === "field") {
        var idx = boardIndexAt(x, y);
        if (idx >= 0 && state.board[idx]) {
          gesture = { lock: "board", index: idx, startX: x, startY: y, moved: false };
          ui.dragging = { kind: "board", index: idx, item: state.board[idx], x, y };
          return;
        }
      }
      gesture = { lock: "none", startX: x, startY: y };
    }
    function handleMove(x, y) {
      if (!gesture) return;
      if (gesture.lock === "board") {
        if (ui.dragging) {
          ui.dragging.x = x;
          ui.dragging.y = y;
        }
        if (Math.abs(x - gesture.startX) > 8 || Math.abs(y - gesture.startY) > 8) gesture.moved = true;
      } else if (gesture.lock === "tab") {
        if (Math.abs(x - gesture.startX) > 10 || Math.abs(y - gesture.startY) > 10) gesture.moved = true;
      }
    }
    function handleUp(x, y) {
      if (ui.modal || ui.stickyTip || ui.path) {
        gesture = null;
        return;
      }
      if (!gesture) return;
      var g = gesture;
      gesture = null;
      if (state.phase === "title") {
        var dur = Date.now() - g.time;
        var moved = Math.abs(x - g.startX) > 10 || Math.abs(y - g.startY) > 10;
        if (!moved && dur < 800) handleTitleTap(hitId(x, y));
        return;
      }
      if (g.lock === "tab") {
        var endId = hitId(x, y);
        if (!g.moved && endId === "tab:" + g.scene && g.scene !== state.scene) {
          state = LOGIC.setScene(state, g.scene);
          STORAGE.save(state);
          renderer.invalidateAll();
        }
        ui.dragging = null;
        return;
      }
      if (g.lock === "ui") return;
      if (g.lock === "board") {
        var drag = ui.dragging;
        ui.dragging = null;
        if (!drag) return;
        if (inRectManual(x, y, L.field.sellZone)) {
          var sres = LOGIC.sellItem(state, drag.index);
          if (sres.ok) {
            state = sres.state;
            STORAGE.save(state);
            ui.stickyTip = sres.text;
          } else showToast(sres.reason || "\u51FA\u552E\u5931\u8D25");
          ENV.vibrate();
          return;
        }
        var dest = boardIndexAt(x, y);
        if (dest >= 0 && dest !== drag.index) {
          var mres = LOGIC.merge(state, drag.index, dest);
          if (!mres.ok && mres.reason) showToast(mres.reason);
          else if (mres.ok) {
            state = mres.state;
            STORAGE.save(state);
            if (mres.text) showToast(mres.text);
          }
          ENV.vibrate();
          return;
        }
        if (dest === drag.index && !g.moved) {
          var it = state.board[drag.index];
          if (it) ui.path = { chain: it.chain, level: it.level };
        }
        return;
      }
    }
    function inRectManual(px, py, r) {
      return !!r && px >= r.x && px <= r.x + r.w && py >= r.y && py <= r.y + r.h;
    }
    function handleUIClick(id, data) {
      if (id === "claimBtn") {
        commit(LOGIC.claimStamina(state, Date.now()));
        return;
      }
      if (id === "upgradeBtn") {
        doUpgrade();
        return;
      }
      if (id.indexOf("task:") === 0) {
        deliverByTask(state.tasks[parseInt(id.slice(5), 10)]);
        return;
      }
      if (id === "storyBtn") {
        ui.modal = { type: "story", title: "\u5F00\u7BC7", lines: CFG.INTRO_LINES.slice(0, 1), button: "\u7EE7\u7EED" };
        return;
      }
      if (id === "villageBtn") {
        showToast("\u5E84\u6237\u5373\u5C06\u5F00\u653E");
        return;
      }
      if (id.indexOf("entry:") === 0) {
        showToast((data && data.label ? data.label : "\u529F\u80FD") + " \xB7 \u5373\u5C06\u5F00\u653E");
        return;
      }
    }
    function handleTitleTap(id) {
      if (id === "title:male") {
        ui.gender = "male";
        return;
      }
      if (id === "title:female") {
        ui.gender = "female";
        return;
      }
      if (id === "title:random") {
        var rnd = LOGIC.makeUniqueNickname(ui.usedNames);
        ui.name = rnd;
        showToast("\u5DF2\u968F\u673A\u8D77\u540D\uFF1A" + rnd);
        ENV.vibrate();
        return;
      }
      if (id === "title:rename") {
        wx.showModal({
          title: "\u8BBE\u7F6E\u6635\u79F0",
          // content 不能放提示文字（会被当成已输入内容）；留空，让 placeholderText 显示浅灰提示
          content: ui.name || "",
          editable: true,
          placeholderText: "\u4EC5\u96501-5\u4E2A\u6C49\u5B57\uFF0C\u7559\u7A7A\u968F\u673A",
          success: function(res) {
            if (!res.confirm) return;
            var raw = (res.content || "").trim();
            if (!raw) {
              ui.name = "";
              showToast("\u7559\u7A7A\u5C06\u968F\u673A\u751F\u6210\u6635\u79F0");
              return;
            }
            var chk = CFG.checkNickname(raw);
            if (!chk.ok) {
              showToast(chk.reason);
              return;
            }
            if (LOGIC.isNameUsed(chk.name, ui.usedNames)) {
              showToast("\u8FD9\u540D\u5B57\u6709\u4EBA\u7528\u4E86\uFF0C\u6362\u4E00\u4E2A");
              return;
            }
            ui.name = chk.name;
            showToast("\u6635\u79F0\uFF1A" + ui.name);
          }
        });
        return;
      }
      if (id === "title:start") {
        if (!ui.gender) {
          showToast("\u8BF7\u5148\u9009\u7537\u6216\u5973");
          return;
        }
        var finalName = ui.name;
        if (!finalName) finalName = LOGIC.makeUniqueNickname(ui.usedNames);
        else {
          var chk2 = CFG.checkNickname(finalName);
          if (!chk2.ok) {
            showToast(chk2.reason);
            return;
          }
          if (LOGIC.isNameUsed(finalName, ui.usedNames)) {
            showToast("\u8FD9\u540D\u5B57\u6709\u4EBA\u7528\u4E86\uFF0C\u5DF2\u968F\u673A\u751F\u6210");
            finalName = LOGIC.makeUniqueNickname(ui.usedNames);
          }
        }
        state = LOGIC.createInitialState(ui.gender, finalName, Date.now(), ui.usedNames);
        STORAGE.save(state);
        STORAGE.saveUsedNames(state.usedNames);
        ui.usedNames = state.usedNames;
        ui.gender = state.gender;
        ui.name = state.name;
        ui.modal = { type: "story", title: "\u5F00\u7BC7", lines: CFG.INTRO_LINES, button: "\u5F00\u59CB\u7A7F\u8D8A" };
        renderer.invalidateAll();
      }
    }
    function deliverByTask(task) {
      var res = LOGIC.deliverTask(state, task.id);
      if (res.ok) {
        commit(res);
        if (task && task.type === "main" && task.giverId && ui.charAnims[task.giverId]) {
          triggerCharInteract(task.giverId, "love", 2e3);
        }
        if (res.events) res.events.forEach(function(e) {
          if (e.type === "family") showBubble(e.text, L.tasks[e.taskIdx || 0], 1e3);
          else if (e.type === "level2") ui.modal = { type: "story", title: "\u5BB6\u4EBA\u613F\u610F\u8DDF\u4F60\u4E00\u8D77\u4E0A\u5C71\u4E86", lines: CFG.LEVEL2_LINES, button: "\u77E5\u9053\u4E86" };
          else if (e.type === "seed") showBubble("\u5F97\u79CD\u5B50", L.tasks[e.taskIdx || 0], 1e3);
        });
      } else {
        var recipe = LOGIC.recipeOf(task.want);
        showToast(recipe.length ? "\u300C" + task.want + "\u300D\u8981 2 \u4E2A" + recipe[0] + "\u5408\u6210" : res.reason || "\u6682\u65F6\u4EA4\u4E0D\u4E86");
      }
    }
    function doUpgrade() {
      var res = LOGIC.upgrade(state);
      if (!res.ok) {
        showToast(res.reason || "\u597D\u611F\u5EA6\u4E0D\u591F");
        return;
      }
      commit(res);
    }
    function showToast(text) {
      ui.toast = { text, until: Date.now() + 2200 };
    }
    function showBubble(text, anchor, duration, speakerKey) {
      var r = anchor || { x: L.W / 2, y: L.H / 2, w: 0, h: 0 };
      ui.bubble = { text, x: r.x + r.w / 2, y: r.y - 8, until: Date.now() + (duration || 1e3), speakerKey: speakerKey || "" };
    }
    function commit(result) {
      if (!result || !result.ok) {
        if (result && result.reason) showToast(result.reason);
        return;
      }
      state = result.state;
      STORAGE.save(state);
      if (result.text) showToast(result.text);
    }
    function loop() {
      var now = Date.now();
      if (state.phase === "game") {
        var next = LOGIC.regenStamina(state, now);
        if (next !== state) {
          state = next;
          STORAGE.save(state);
        }
      }
      if (ui.toast && now > ui.toast.until) ui.toast = null;
      if (ui.bubble && now > ui.bubble.until) ui.bubble = null;
      updateCharAnims(now);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      renderer.render(ctx, state, ui, L, now);
      requestAnimationFrame(loop);
    }
    module.exports = { start };
  }
});

// game.js
var main = require_main();
if (typeof window !== "undefined" && window.__MANUAL_START__) {
  window.__START_GAME__ = main.start;
} else {
  main.start();
}

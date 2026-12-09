/**
 * config.js —— 配置层（只放死数据，不依赖任何 API，不写逻辑）
 * 物品链做成配置数组：每条链 = “起点 + 4 个加工品”，共 5 级。新增链只改这里。
 */
const BOARD_SIZE = 5;
const MAX_LEVEL = 5;

// 物品链：破屋阶段两条食物链（木材链留到庄户阶段）
const CHAINS = [
  { id: 'vegetable', name: '野菜链', items: ['野菜', '野菜包', '野菜汤', '腌菜', '家宴菜'] },
  { id: 'meat', name: '野味链', items: ['野味', '卤肉', '熏肉', '炖肉', '宴席肉'] },
];

// 体力（基线口径，数值不改）
const STAMINA_SOFT_MAX = 100;
const REGEN_MS = 2 * 60 * 1000;
const CLAIM_PER_DAY = 3;
const CLAIM_AMOUNT = 20;
const MERGE_COST = 1;
const INITIAL_ITEMS = 10;

// 出售：棋盘下方 40px 出售区，每件 +1 银元宝；提示手动点关
const SELL_INGOT = 1;
const SELL_ZONE_H = 40;

// 订单等级阶梯概率（不是均匀随机）：2级40% / 3级30% / 4级20% / 5级10%
const ORDER_PROBS = { 2: 0.40, 3: 0.30, 4: 0.20, 5: 0.10 };
const ORDER_LEVEL_STEP = 5; // 每 5 单上限 +1（封顶 5）

// 种子占位（基线不改）
const SEED_MIN_LEVEL = 2;
const SEED_MIN_ORDER = 4;
const SEED_CHANCE = 0.05;

// 好感度：每单 = 等级×2+3
function intimacyGain(level) { return 2 * level + 3; }

// 升级阈值 / 奖励（基线不改）
const LEVEL_UP_COST = { 2: 100, 3: 500, 4: 800, 5: 1500, 6: 2000 };
function levelUpCost(level) {
  if (LEVEL_UP_COST[level] !== undefined) return LEVEL_UP_COST[level];
  if (level <= 1) return 0;
  return 2000 + (level - 6) * 500;
}
const LEVEL_REWARD = { 2: 20, 3: 50, 4: 80, 5: 150, 6: 200 };
function levelReward(level) {
  if (LEVEL_REWARD[level] !== undefined) return LEVEL_REWARD[level];
  return 200 + (level - 6) * 100;
}

// 家人（破屋阶段主线 = 家人订单）
const FAMILY = [
  { id: 'father', name: '苏正言', title: '父亲', color: '#8B7355' },
  { id: 'mother', name: '何婉', title: '母亲', color: '#C99A8A' },
  { id: 'brother', name: '苏石', title: '弟弟·8岁', color: '#9FB8A0' },
  { id: 'sister', name: '苏苗', title: '妹妹·5岁', color: '#D9B382' },
];

// 差旅链来客（奖励银元宝）
const TRAVELERS = [
  { id: 'passerby', name: '路人', color: '#B8A9A0' },
  { id: 'merchant', name: '游商', color: '#C8A882' },
  { id: 'official', name: '官差', color: '#9FA8B8' },
];

// 性别称呼
function termsOf(gender) {
  return gender === 'female'
    ? { elder: '姑娘', young: '姐姐' }
    : { elder: '公子', young: '哥哥' };
}

// 开篇剧情（用户指定，第一人称，不改写）
const INTRO_LINES = [
  '一觉醒来，我竟穿越到被流放的苏家。',
  '母亲将最后一点干粮兑水化开，救下了我。',
  '一家人饥寒交迫，挤在破茅草屋里。',
  '我必须救他们！',
];
const LEVEL2_LINES = ['家人愿意跟你一起上山了。', '（庄户形态即将开放，本阶段先做破屋。）'];

// 家人事件话术 1-5 字（基线 4 条）
const FAMILY_EVENTS = ['真好吃', '点头称赞', '收好了', '笑弯了眼'];

// 昵称规则（基线不改）
const NICK_MAX_LEN = 5;
const NICK_SURNAMES = ['苏', '林', '沈', '叶', '顾', '温', '江', '白', '陆', '程'];
const NICK_GIVEN = ['禾', '晚', '宁', '安', '言', '舟', '清', '和', '眠', '初', '野', '棠'];
const NICK_BANNED = [
  '傻', '蠢', '笨', '死', '杀', '妈的', '操', '尼玛', '滚',
  '色', '淫', '裸', '赌', '赌博', '诈骗', '毒品', '枪', '自杀',
  '习近平', '共产党', 'gov', '官方', '管理员', '系统',
];
function checkNickname(name) {
  if (!name) return { ok: false, reason: '请输入昵称' };
  var s = String(name).trim();
  if (!/^[\u4e00-\u9fa5]+$/.test(s)) return { ok: false, reason: '昵称只能是汉字' };
  if (s.length > NICK_MAX_LEN) return { ok: false, reason: '最多 ' + NICK_MAX_LEN + ' 个汉字' };
  for (var i = 0; i < NICK_BANNED.length; i++) {
    if (s.indexOf(NICK_BANNED[i]) >= 0) return { ok: false, reason: '昵称含敏感词，换一个吧' };
  }
  return { ok: true, name: s };
}
function randomNickname() {
  var s = NICK_SURNAMES[Math.floor(Math.random() * NICK_SURNAMES.length)];
  var g = NICK_GIVEN[Math.floor(Math.random() * NICK_GIVEN.length)];
  if (Math.random() < 0.3) g += NICK_GIVEN[Math.floor(Math.random() * NICK_GIVEN.length)];
  return s + g;
}

// 配色：清新大地色系
const COLORS = {
  bg: '#F7F3E8', card: '#FFFDF6', green: '#A8C3A0', greenDark: '#6F8F6A',
  brown: '#C8A882', brownDark: '#8B6F47', text: '#4A4137', textLight: '#8A8074',
  line: '#E4DCCB', accent: '#D98A7A', white: '#FFFFFF', field: '#E7F0DC',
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
  if (!chain || !chain.items) return '?';
  return chain.items[level - 1] || '?';
}

module.exports = {
  BOARD_SIZE, MAX_LEVEL, CHAINS,
  STAMINA_SOFT_MAX, REGEN_MS, CLAIM_PER_DAY, CLAIM_AMOUNT, MERGE_COST, INITIAL_ITEMS,
  SELL_INGOT, SELL_ZONE_H, ORDER_PROBS, ORDER_LEVEL_STEP,
  SEED_MIN_LEVEL, SEED_MIN_ORDER, SEED_CHANCE,
  intimacyGain, LEVEL_UP_COST, levelUpCost, LEVEL_REWARD, levelReward,
  FAMILY, TRAVELERS, termsOf, INTRO_LINES, LEVEL2_LINES, FAMILY_EVENTS, COLORS,
  NICK_MAX_LEN, checkNickname, randomNickname, findByName, itemName,
};

// 夜光菜园 · 数据表（纯数据，node 与浏览器共用）
export const COLS = 14, ROWS = 9;
export const cx = c => c - (COLS - 1) / 2;
export const cz = r => r - (ROWS - 1) / 2;
export const HERO_HP = 10;

/* ---------- 关卡 ---------- */
export const LEVELS = [
  {
    id: 'firefly', name: '萤火菜畦', theme: 'garden', waves: 15, gold: 240, hpMul: 1,
    desc: '夏夜的菜畦，萤火虫刚醒。一条长路，适合练手。',
    paths: [[[0, 1], [4, 1], [4, 4], [1, 4], [1, 7], [7, 7], [7, 2], [11, 2], [11, 6]]],
    hero: [11, 6],
    ley: [[3, 2], [5, 5], [8, 4], [10, 4]],
    props: [[0, 3, 'tree'], [13, 0, 'tree'], [9, 0, 'big'], [13, 8, 'rock'], [0, 8, 'rock'], [9, 8, 'rock'], [6, 0, 'rock']],
    pond: [13, 3.6],
  },
  {
    id: 'coral', name: '落霞珊瑚洲', theme: 'coral', waves: 18, gold: 260, hpMul: 1.1,
    desc: '退潮后浮上天空的珊瑚礁。长蛇形弯道，火力要铺得开。',
    paths: [[[0, 7], [3, 7], [3, 2], [6, 2], [6, 6], [9, 6], [9, 1], [12, 1], [12, 6]]],
    hero: [12, 6],
    ley: [[4, 4], [5, 4], [8, 3], [10, 3], [7, 7]],
    props: [[0, 0, 'big'], [1, 3, 'tree'], [13, 8, 'rock'], [5, 8, 'tree'], [11, 8, 'tree'], [0, 4, 'rock'], [7, 0, 'rock']],
    pond: [0.4, 5.4],
  },
  {
    id: 'aurora', name: '极光雪原', theme: 'aurora', waves: 20, gold: 360, hpMul: 0.84,
    desc: '两道裂隙同时张开，南边那条是近路。',
    paths: [
      [[0, 1], [4, 1], [4, 5], [7, 5], [7, 2], [12, 2], [12, 4]],
      [[0, 7], [9, 7], [9, 4], [12, 4]],
    ],
    hero: [12, 4],
    ley: [[5, 6], [8, 6], [8, 3], [10, 3], [5, 4]],
    props: [[13, 0, 'big'], [0, 4, 'tree'], [1, 3, 'rock'], [13, 8, 'tree'], [9, 0, 'tree'], [0, 8, 'rock'], [6, 0, 'rock']],
    pond: [12.2, 7.4],
  },
  {
    id: 'ember', name: '熔星火口', theme: 'ember', waves: 22, gold: 320, hpMul: 1.25,
    desc: '一颗陨星砸出的火山口。道路在此交叉，同一座塔能打两遍。',
    paths: [[[0, 4], [7, 4], [7, 1], [11, 1], [11, 7], [4, 7], [4, 1], [1, 1]]],
    hero: [1, 1],
    ley: [[5, 5], [3, 5], [5, 3], [8, 5], [9, 3]],
    props: [[13, 0, 'tree'], [13, 8, 'big'], [0, 8, 'tree'], [1, 6, 'rock'], [13, 4, 'rock'], [9, 5, 'rock']],
    pond: [1.6, 7.2],
  },
];

export const DIFFS = {
  easy:   { name: '悠闲', hp: 0.72, speed: 0.92, gold: 1.15 },
  normal: { name: '标准', hp: 1.0,  speed: 1.0,  gold: 1.0 },
  hard:   { name: '艰难', hp: 1.38, speed: 1.07, gold: 0.95 },
  abyss:  { name: '永夜', hp: 1.85, speed: 1.14, gold: 0.9 },
};

/* ---------- 炮塔（夜光植物） ---------- */
export const TOWERS = {
  bow:     { name: '叶弓',   tag: '单体 · 速射', el: 'light', color: '#9dff6a', cost: 70,  dmg: [13, 24, 43],   range: [2.7, 2.9, 3.2], cd: [0.55, 0.5, 0.42], air: true,
             desc: '两片大叶子拉成的弓，射出发光的草籽。', up3: '一次射出三支' },
  bell:    { name: '霜铃',   tag: '群体 · 减速', el: 'frost', color: '#7fe3ff', cost: 90,  dmg: [8, 15, 27],    range: [1.9, 2.1, 2.35], cd: [1.6, 1.5, 1.35], slow: [0.35, 0.45, 0.55], air: true,
             desc: '风铃花一响，周围结霜。寒冷的敌人更怕火和电。', up3: '有几率直接冻住' },
  shroom:  { name: '雷菇',   tag: '连锁 · 闪电', el: 'shock', color: '#b68cff', cost: 120, dmg: [25, 47, 86],   range: [2.4, 2.55, 2.75], cd: [1.15, 1.05, 0.95], chain: [3, 4, 6], air: true,
             desc: '菌盖攒满静电，劈向一串敌人。', up3: '连锁 6 个目标' },
  dande:   { name: '绒球',   tag: '追踪 · 蜂群', el: 'light', color: '#ffe9a8', cost: 130, dmg: [10, 18, 31],    range: [3.3, 3.5, 3.8], cd: [1.8, 1.7, 1.55], seeds: [4, 6, 9], air: true,
             desc: '蒲公英放出会自己找目标的种子。', up3: '每次 9 颗种子' },
  pumpkin: { name: '南瓜炉', tag: '范围 · 灼烧', el: 'fire',  color: '#ff9a3d', cost: 140, dmg: [42, 80, 145],  range: [3.1, 3.3, 3.6], cd: [1.9, 1.8, 1.65], splash: [1.0, 1.15, 1.35], air: false,
             desc: '肚子里烧着火的南瓜，抛出熔浆弹。打不到飞行的。', up3: '落点留下火海' },
  prism:   { name: '棱光兰', tag: '持续 · 激光', el: 'light', color: '#ff7ad9', cost: 180, dmg: [36, 70, 130],  range: [2.6, 2.8, 3.0], cd: [0, 0, 0], air: true, beam: true,
             desc: '水晶花瓣聚光成束，照得越久越疼，最高三倍。', up3: '分光命中第二个目标' },
  star:    { name: '召星花', tag: '超远 · 天罚', el: 'light', color: '#8fb4ff', cost: 240, dmg: [180, 340, 630], range: [5.4, 5.9, 6.5], cd: [3.6, 3.4, 3.0], splash: [0.55, 0.6, 0.75], air: true,
             desc: '盯住最壮的敌人，从天上拉下一道星光。', up3: '有几率双重落星' },
  hive:    { name: '萤巢',   tag: '产出 · 辅助', el: 'none',  color: '#ffd84a', cost: 110, gold: [16, 28, 46],  range: [1.5, 1.5, 1.5], cd: [7, 7, 7], haste: [0.08, 0.13, 0.2],
             desc: '养一窝萤火虫：定时产出光尘，还让紧挨着的塔打得更快。', up3: '周围攻速 +20%' },
};
export const TOWER_KEYS = Object.keys(TOWERS);
export const upCost = (k, lv) => Math.round(TOWERS[k].cost * [1, 1.15, 2.0][lv] / 5) * 5; // lv: 目标等级索引
export const SELL = 0.7;

/* ---------- 噬光族 ---------- */
export const ENEMIES = {
  blob:    { name: '墨团',   hp: 48,  sp: 0.78, gold: 8,  r: 0.30, color: '#7b6bff' },
  runner:  { name: '疾影',   hp: 40,  sp: 1.35, gold: 9,  r: 0.26, color: '#ff5f9e' },
  moth:    { name: '蛀光蛾', hp: 46,  sp: 1.0,  gold: 10, r: 0.28, color: '#ffb35c', fly: true },
  beetle:  { name: '晶壳虫', hp: 130, sp: 0.52, gold: 15, r: 0.34, color: '#41e0c8', armor: 6 },
  jelly:   { name: '胶胶',   hp: 115, sp: 0.62, gold: 10, r: 0.34, color: '#6dff9c', split: ['jellet', 3] },
  jellet:  { name: '小胶',   hp: 32,  sp: 0.92, gold: 3,  r: 0.19, color: '#6dff9c' },
  angler:  { name: '提灯鮟', hp: 130, sp: 0.55, gold: 18, r: 0.34, color: '#ff8a5c', heal: 0.12 },
  wraith:  { name: '幽纱',   hp: 105, sp: 0.72, gold: 16, r: 0.30, color: '#a9c8ff', phase: true, noSlow: true, fly: true },
  golem:   { name: '黯岩',   hp: 480, sp: 0.38, gold: 34, r: 0.44, color: '#ff4f5e', armor: 4, bite: 2 },
  eclipse: { name: '蚀月兽', hp: 1150, sp: 0.38, gold: 140, r: 0.62, color: '#ff6a3d', boss: true, bite: 4, silence: true },
  serpent: { name: '长夜龙', hp: 2100, sp: 0.55, gold: 220, r: 0.5, color: '#4fd8ff', boss: true, bite: 5, fly: true },
  king:    { name: '无光之王', hp: 3300, sp: 0.3, gold: 500, r: 0.75, color: '#c45cff', boss: true, bite: 10, armor: 5, summon: true, silence: true },
};

export const SKILLS = {
  meteor: { name: '流星雨', key: 'Q', cd: 28, r: 1.7, desc: '点一处地面，七颗流星连续砸落' },
  still:  { name: '永夜凝霜', key: 'W', cd: 46, dur: 3.6, desc: '全场定格 3.6 秒，并附上寒冷' },
  bloom:  { name: '小灯绽放', key: 'E', need: 60, desc: '收集光能充满后：强光横扫全场并击退' },
};

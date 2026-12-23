// 机器人自动打全部关卡，用来看数值是否合理： node tools/balance.mjs [关卡序号]（不带参数＝四关并行）
import { LEVELS, TOWERS, COLS, ROWS, cx, cz, upCost } from '../src/config.js';
import { Sim } from '../src/sim.js';
function rng(a) { return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const ORDER = ['bow', 'bell', 'bow', 'shroom', 'pumpkin', 'dande', 'prism', 'bell', 'star', 'shroom', 'pumpkin', 'prism', 'dande', 'star', 'prism', 'shroom'];
function cover(sim, c, r, R) { let n = 0; for (const p of sim.paths) for (let i = 0; i < p.len; i += 0.25) { let j = 0; while (p.acc[j + 1] < i) j++; const x = p.pts[j][0], z = p.pts[j][1]; if (Math.hypot(x - cx(c), z - cz(r)) < R) n++; } return n * (sim.ley.has(c + ',' + r) ? 1.2 : 1); }
export function run(level, diff, seed, smart, only) {
  const s = new Sim(level, diff, false, () => {}, rng(seed)), order = only ? [only] : ORDER; let i = 0, want = 0, hist = [];
  while (!s.over && s.t < 3000) {
    if ((want -= 1 / 30) <= 0) {
      want = 0.5; const up = s.towers.filter(t => t.lv < 2).sort((a, b) => upCost(a.kind, a.lv + 1) - upCost(b.kind, b.lv + 1))[0];
      const k = order[i % order.length], full = s.towers.length >= (smart ? 16 : 11);
      const wantUp = up && (full || s.towers.length > 5 + i * 0 && s.towers.filter(t => t.lv > 0).length < s.towers.length * 0.5);
      if (wantUp) { if (s.gold >= upCost(up.kind, up.lv + 1)) s.upgrade(up); }
      else if (!full && s.gold >= TOWERS[k].cost) { let b = null, bv = -1; for (let c = 0; c < COLS; c++) for (let r = 0; r < ROWS; r++) if (s.canBuild(c, r)) { const v = cover(s, c, r, TOWERS[k].range[0]) + s.rnd() * 3; if (v > bv) { bv = v; b = [c, r]; } } if (b) { s.build(k, ...b); i++; } }
      if (smart && s.enemies.length > 5) { const e = s.enemies.reduce((a, b) => a.d > b.d ? a : b); if (e.d > s.paths[e.p].len * 0.5) { s.skill('meteor', e.x, e.z); if (e.d > s.paths[e.p].len * 0.7) { s.skill('still'); s.skill('bloom'); } } }
      if (s.phase === 'prep' && s.wave === 0 && s.gold < 141) s.callWave();
    }
    const w = s.wave; s.step(1 / 30); if (s.wave !== w) hist.push(s.hp);
  }
  return { r: s.over, w: s.wave, hp: s.hp, gold: s.gold, t: Math.round(s.t), towers: s.towers, hist };
}
const SEEDS = [1, 2, 3, 4];
if (process.argv[2] === undefined) {
  const { spawn } = await import('node:child_process');
  await Promise.all(LEVELS.map((_, i) => new Promise(ok => { let o = ''; const p = spawn(process.execPath, [process.argv[1], String(i)]); p.stdout.on('data', d => o += d); p.stderr.on('data', d => o += d); p.on('close', () => { console.log(o.trimEnd()); ok(); }); })));
} else {
  const L = LEVELS[+process.argv[2]], dl = {};
  for (const d of ['easy', 'normal', 'hard', 'abyss']) {
    const f = sm => { const R = SEEDS.map(x => run(L, d, x, sm)); if (d === 'normal' && sm) for (const r of R) for (const t of r.towers) { const q = dl[t.kind] ||= [0, 0]; q[0] += t.dealt; q[1] += t.spent; } return `胜${R.filter(x => x.r === 'win').length}/${SEEDS.length} 波${R.map(x => x.w)} 血${R.map(x => x.hp)} 余${R[0].gold} ${R[0].t}s`; };
    console.log(L.name, d, '| 新手:', f(false), '| 会玩:', f(true));
  }
  console.log('  伤害/花费', Object.entries(dl).map(([k, v]) => k + ' ' + (v[0] / v[1]).toFixed(0)).join('  '));
}

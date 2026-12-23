// 纯逻辑战斗模拟：不碰 DOM / three，通过 emit(事件) 通知表现层
import { COLS, ROWS, cx, cz, HERO_HP, TOWERS, ENEMIES, DIFFS, SKILLS, upCost, SELL } from './config.js';

export function buildPath(cells) {
  // 折线 → 圆角采样，带累计长度
  const R = 0.48, pts = [];
  const P = cells.map(([c, r]) => [cx(c), cz(r)]);
  pts.push(P[0]);
  for (let i = 1; i < P.length - 1; i++) {
    const [ax, az] = P[i - 1], [bx, bz] = P[i], [dx, dz] = P[i + 1];
    const l1 = Math.hypot(bx - ax, bz - az), l2 = Math.hypot(dx - bx, dz - bz);
    const u1 = [(ax - bx) / l1, (az - bz) / l1], u2 = [(dx - bx) / l2, (dz - bz) / l2];
    const s = [bx + u1[0] * R, bz + u1[1] * R], e = [bx + u2[0] * R, bz + u2[1] * R];
    for (let k = 0; k <= 10; k++) {
      const t = k / 10, a = (1 - t) * (1 - t), b = 2 * t * (1 - t), c = t * t;
      pts.push([a * s[0] + b * bx + c * e[0], a * s[1] + b * bz + c * e[1]]);
    }
  }
  pts.push(P[P.length - 1]);
  const acc = [0];
  for (let i = 1; i < pts.length; i++) acc.push(acc[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  return { pts, acc, len: acc[acc.length - 1] };
}
export function pathAt(path, d, out) {
  const { pts, acc, len } = path;
  d = Math.max(0, Math.min(len, d));
  let lo = 0, hi = acc.length - 1;
  while (hi - lo > 1) { const m = (lo + hi) >> 1; acc[m] <= d ? lo = m : hi = m; }
  const seg = acc[hi] - acc[lo] || 1, t = (d - acc[lo]) / seg;
  out.x = pts[lo][0] + (pts[hi][0] - pts[lo][0]) * t;
  out.z = pts[lo][1] + (pts[hi][1] - pts[lo][1]) * t;
  out.a = Math.atan2(pts[hi][0] - pts[lo][0], pts[hi][1] - pts[lo][1]);
  return out;
}
export function pathCells(level) {
  const set = new Set();
  for (const p of level.paths) for (let i = 1; i < p.length; i++) {
    let [c, r] = p[i - 1]; const [c2, r2] = p[i], dc = Math.sign(c2 - c), dr = Math.sign(r2 - r);
    set.add(c + ',' + r);
    while (c !== c2 || r !== r2) { c += dc; r += dr; set.add(c + ',' + r); }
  }
  return set;
}

let UID = 1;
export class Sim {
  constructor(level, diffKey, endless, emit = () => {}, rnd = Math.random) {
    this.level = level; this.diff = DIFFS[diffKey]; this.endless = endless; this.emit = emit; this.rnd = rnd;
    this.paths = level.paths.map(buildPath);
    this.blocked = pathCells(level);
    this.blocked.add(level.hero.join(','));
    for (const [c, r] of level.props) this.blocked.add(c + ',' + r);
    if (level.pond) for (let c = 0; c < COLS; c++) for (let r = 0; r < ROWS; r++)
      if (Math.hypot(c - level.pond[0], r - level.pond[1]) < 0.95) this.blocked.add(c + ',' + r);
    this.ley = new Set(level.ley.map(l => l.join(',')).filter(k => !this.blocked.has(k)));
    this.t = 0; this.gold = level.gold; this.hp = HERO_HP; this.wave = 0; this.phase = 'prep'; this.prep = 20;
    this.enemies = []; this.towers = []; this.byCell = new Map(); this.shots = []; this.fires = []; this.queue = []; this.pending = [];
    this.cd = { meteor: 0, still: 0 }; this.energy = 0; this.stillT = 0; this.kills = 0; this.over = null; this.focus = null; this.drops = [];
  }
  canBuild(c, r) { return c >= 0 && r >= 0 && c < COLS && r < ROWS && !this.blocked.has(c + ',' + r) && !this.byCell.has(c + ',' + r); }
  build(kind, c, r) {
    const cost = TOWERS[kind].cost;
    if (!this.canBuild(c, r) || this.gold < cost) return null;
    this.gold -= cost;
    const t = { id: UID++, kind, c, r, x: cx(c), z: cz(r), lv: 0, cd: 0.4, spent: cost, target: null, ramp: 0, silence: 0, ley: this.ley.has(c + ',' + r), dealt: 0, aim: 0, mode: kind === 'star' ? 'strong' : 'first', fireN: 0 };
    this.towers.push(t); this.byCell.set(c + ',' + r, t); this.relink();
    this.emit({ e: 'build', t }); return t;
  }
  upgrade(t) {
    if (t.lv >= 2) return false; const cost = upCost(t.kind, t.lv + 1);
    if (this.gold < cost) return false;
    this.gold -= cost; t.spent += cost; t.lv++; this.relink(); this.emit({ e: 'upgrade', t }); return true;
  }
  sell(t) {
    const g = Math.round(t.spent * SELL); this.gold += g;
    this.towers.splice(this.towers.indexOf(t), 1); this.byCell.delete(t.c + ',' + t.r); this.relink();
    this.emit({ e: 'sell', t, g });
  }
  relink() { // 共鸣：相邻的不同种炮塔互相增伤
    this.links = [];
    for (const t of this.towers) {
      const kinds = new Set(); t.haste = 0;
      for (const o of this.towers) if (o !== t && Math.abs(o.c - t.c) <= 1 && Math.abs(o.r - t.r) <= 1) {
        if (o.kind === 'hive') t.haste = Math.max(t.haste, TOWERS.hive.haste[o.lv]);
        if (o.kind !== t.kind) { kinds.add(o.kind); if (o.id > t.id) this.links.push([t, o]); }
      }
      t.reso = Math.min(4, kinds.size);
      t.mul = 1 + t.reso * 0.06 + (t.ley ? 0.25 : 0);
      t.range = TOWERS[t.kind].range[t.lv] * (t.ley && t.kind !== 'hive' ? 1.12 : 1);
    }
    this.emit({ e: 'links', links: this.links });
  }
  /* ---- 波次 ---- */
  waveList(w) {
    const g = [], n = x => Math.max(1, Math.round(x)), L = this.level.waves, np = this.paths.length;
    const add = (k, c, gap, delay = 0) => g.push({ k, n: n(c), gap, delay });
    add('blob', 5 + w * 0.75, Math.max(0.42, 1.0 - w * 0.03));
    if (w >= 2 && w % 2 === 0) add('runner', 2 + w * 0.6, 0.5, 3);
    if (w >= 3 && w % 3 !== 1) add('moth', 2 + w * 0.45, 0.65, 4);
    if (w >= 4 && w % 2 === 1) add('beetle', 1 + w * 0.35, 1.2, 2);
    if (w >= 6 && w % 3 !== 2) add('jelly', 1 + w * 0.3, 1.2, 5);
    if (w >= 7 && w % 2 === 1) add('wraith', w * 0.35, 0.9, 6);
    if (w >= 8 && w % 3 !== 0) add('angler', 1 + w * 0.12, 2, 4);
    if (w >= 9 && w % 2 === 1) add('golem', w * 0.18, 2.6, 3);
    if (w === L || (w > L && (w - L) % 10 === 0)) add('king', 1 + Math.floor((w - L) / 20), 6, 4);
    else if (w % 10 === 0) add('serpent', Math.ceil(w / 20), 6, 3);
    else if (w % 5 === 0) add('eclipse', Math.ceil(w / 15), 5, 3);
    if (np > 1) for (const x of g) if (!ENEMIES[x.k].boss) x.n = n(x.n * 0.8);
    return g;
  }
  hpMul(w) { return Math.pow(1.148, w - 1) * this.diff.hp * this.level.hpMul * (w > this.level.waves ? 1 + (w - this.level.waves) * 0.08 : 1); }
  callWave() {
    if (this.phase !== 'prep' || this.over) return;
    if (this.prep > 0.5 && this.wave > 0) { const b = Math.round(this.prep * 1.5); this.gold += b; this.emit({ e: 'early', g: b }); }
    this.wave++; this.phase = 'wave'; this.queue = [];
    let i = 0;
    for (const g of this.waveList(this.wave)) for (let k = 0; k < g.n; k++) {
      this.queue.push({ k: g.k, at: this.t + 0.4 + g.delay + k * g.gap, p: (i++) % this.paths.length });
    }
    this.queue.sort((a, b) => a.at - b.at);
    this.emit({ e: 'wave', w: this.wave, boss: this.queue.find(q => ENEMIES[q.k].boss)?.k });
  }
  spawn(k, p, d = 0, opt = {}) {
    const D = ENEMIES[k], hp = Math.round(D.hp * this.hpMul(this.wave));
    const e = { id: UID++, k, D, p, d, hp, max: hp, x: 0, z: 0, a: 0, off: D.boss ? 0 : (this.rnd() - 0.5) * 0.3, slow: 0, slowT: 0, frozen: 0, burn: 0, burnT: 0, phaseT: this.rnd() * 3, ghost: false, healT: 2, skillT: 4, push: 0, dead: false, born: this.t, wob: this.rnd() * 9, mark: 0, ...opt };
    this.place(e); this.enemies.push(e); this.emit({ e: 'spawn', en: e }); return e;
  }
  place(e) {
    const o = pathAt(this.paths[e.p], e.d, e); // 写入 x z a
    if (e.off) { o.x += Math.cos(e.a) * e.off; o.z -= Math.sin(e.a) * e.off; }
  }
  /* ---- 伤害 ---- */
  hit(e, dmg, el, src, opt = {}) {
    if (e.dead) return;
    if (e.ghost && !opt.force) { return; }
    let combo = null;
    if (e.slowT > 0 || e.frozen > 0) {
      if (el === 'fire') { dmg *= 1.5; combo = '碎冰'; }
      else if (el === 'shock') { dmg *= 1.4; combo = '超导'; }
    }
    const armor = (e.D.armor || 0) * (opt.pierce ? 0 : 1) * (opt.dt || 1);
    dmg = Math.max(dmg * 0.25, dmg - armor);
    e.hp -= dmg; if (src) src.dealt += dmg;
    this.emit({ e: 'hit', en: e, dmg, el, combo, tick: opt.dt });
    if (e.hp <= 0) this.kill(e, el);
  }
  kill(e, el) {
    e.dead = true; this.kills++;
    const g = Math.round(e.D.gold * this.diff.gold); this.gold += g;
    this.energy = Math.min(SKILLS.bloom.need, this.energy + (e.D.boss ? 15 : e.k === 'jellet' ? 0.4 : 1));
    this.emit({ e: 'kill', en: e, g, el });
    if (e.D.split) for (let i = 0; i < e.D.split[1]; i++) this.spawn(e.D.split[0], e.p, Math.max(0, e.d - 0.25 + i * 0.25), { off: (i - 1) * 0.2, born: this.t - 1 });
    if (this.rnd() < 0.07 && !e.D.boss) { const d = { id: UID++, x: e.x, z: e.z, t: 9 }; this.drops.push(d); this.emit({ e: 'drop', d }); }
  }
  collect(d) { const i = this.drops.indexOf(d); if (i < 0) return; this.drops.splice(i, 1); const g = 15 + this.wave * 2; this.gold += g; this.energy = Math.min(SKILLS.bloom.need, this.energy + 2); this.emit({ e: 'collect', d, g }); }
  area(x, z, r, fn) { for (const e of [...this.enemies]) if (!e.dead && Math.hypot(e.x - x, e.z - z) <= r + e.D.r * 0.5) fn(e, Math.hypot(e.x - x, e.z - z)); }
  /* ---- 技能 ---- */
  skill(k, x, z) {
    if (this.over) return false;
    if (k === 'meteor') {
      if (this.cd.meteor > 0) return false; this.cd.meteor = SKILLS.meteor.cd;
      for (let i = 0; i < 7; i++) {
        const a = i * 2.4, r = i === 0 ? 0 : 0.35 + 0.9 * Math.sqrt(i / 7), px = x + Math.cos(a) * r, pz = z + Math.sin(a) * r, at = this.t + 0.65 + i * 0.13;
        this.emit({ e: 'meteor', x: px, z: pz, delay: at - this.t, i });
        this.pending.push({ at, fn: () => { this.emit({ e: 'meteorHit', x: px, z: pz, i }); this.area(px, pz, 0.95, e => this.hit(e, 34 * (1 + this.wave * 0.24), 'fire', null, { force: true })); } });
      }
    } else if (k === 'still') {
      if (this.cd.still > 0) return false; this.cd.still = SKILLS.still.cd; this.stillT = SKILLS.still.dur;
      for (const e of this.enemies) { e.slow = Math.max(e.slow, 0.4); e.slowT = SKILLS.still.dur + 2; }
      this.emit({ e: 'still' });
    } else if (k === 'bloom') {
      if (this.energy < SKILLS.bloom.need) return false; this.energy = 0;
      const h = this.level.hero, hx = cx(h[0]), hz = cz(h[1]);
      this.emit({ e: 'bloom', x: hx, z: hz });
      for (const e of this.enemies) { const D = Math.hypot(e.x - hx, e.z - hz);
        this.pending.push({ at: this.t + 0.5 + D * 0.07, fn: () => { if (e.dead) return; e.push = e.D.boss ? 0.8 : 2.6; this.hit(e, 60 * (1 + this.wave * 0.28), 'light', null, { force: true, pierce: true }); } }); }
    }
    return true;
  }
  /* ---- 主循环 ---- */
  step(dt) {
    if (this.over) return;
    this.t += dt;
    for (const k in this.cd) this.cd[k] = Math.max(0, this.cd[k] - dt);
    if (this.phase === 'prep') { if (this.wave > 0) { this.prep -= dt; if (this.prep <= 0) { this.prep = 0; this.callWave(); } } }
    else {
      while (this.queue.length && this.queue[0].at <= this.t) { const q = this.queue.shift(); this.spawn(q.k, q.p); }
      if (!this.queue.length && !this.enemies.length && !this.pending.length) this.endWave();
    }
    for (let i = this.pending.length - 1; i >= 0; i--) if (this.pending[i].at <= this.t) { const p = this.pending[i]; this.pending.splice(i, 1); p.fn(); }
    for (let i = this.drops.length - 1; i >= 0; i--) if ((this.drops[i].t -= dt) <= 0) { this.emit({ e: 'dropEnd', d: this.drops[i] }); this.drops.splice(i, 1); }
    this.stillT = Math.max(0, this.stillT - dt);
    this.stepEnemies(dt); if (this.over) return;
    for (const t of this.towers) this.stepTower(t, dt);
    this.stepShots(dt);
    for (let i = this.fires.length - 1; i >= 0; i--) { const f = this.fires[i]; f.t -= dt; f.tick -= dt; if (f.tick <= 0) { f.tick = 0.3; this.area(f.x, f.z, f.r, e => { if (!e.D.fly) this.hit(e, f.dps * 0.3, 'fire', f.src, { dt: 0.3 }); }); } if (f.t <= 0) this.fires.splice(i, 1); }
    this.enemies = this.enemies.filter(e => !e.dead);
    if (this.focus && this.focus.dead) this.focus = null;
  }
  endWave() {
    const g = 22 + this.wave * 4; this.gold += g; this.phase = 'prep'; this.prep = 14;
    this.emit({ e: 'waveEnd', w: this.wave, g });
    if (!this.endless && this.wave >= this.level.waves) { this.over = 'win'; this.emit({ e: 'over', win: true }); }
  }
  stepEnemies(dt) {
    const still = this.stillT > 0;
    for (const e of [...this.enemies]) {
      if (e.dead) continue;
      if (e.slowT > 0) { e.slowT -= dt; if (e.slowT <= 0) e.slow = 0; }
      if (e.frozen > 0) e.frozen -= dt;
      if (e.burnT > 0) { e.burnT -= dt; e.burnA = (e.burnA || 0) + dt; if (e.burnA > 0.4) { e.burnA = 0; this.hit(e, e.burn * 0.4, 'fire', e.burnSrc, { dt: 0.4, pierce: true }); if (e.dead) continue; } }
      if (e.push > 0) { const k = Math.min(e.push, dt * 6); e.push -= k; e.d = Math.max(0, e.d - k); this.place(e); continue; }
      if (still) continue;
      if (e.D.phase) { e.phaseT += dt; const g = (e.phaseT % 4.2) > 2.9; if (g !== e.ghost) { e.ghost = g; this.emit({ e: 'phase', en: e, on: g }); } }
      if (e.D.heal) { e.healT -= dt; if (e.healT <= 0) { e.healT = 3; this.emit({ e: 'heal', en: e }); this.area(e.x, e.z, 1.7, o => { if (o !== e) o.hp = Math.min(o.max, o.hp + o.max * e.D.heal * (o.D.boss ? 0.15 : 1)); }); } }
      if (e.D.silence) { e.skillT -= dt; if (e.skillT <= 0) { e.skillT = 7; this.emit({ e: 'silence', en: e }); for (const t of this.towers) if (Math.hypot(t.x - e.x, t.z - e.z) < 2.1) t.silence = 2; } }
      if (e.D.summon) { e.sumT = (e.sumT ?? 5) - dt; if (e.sumT <= 0) { e.sumT = 8; this.emit({ e: 'summon', en: e }); for (let i = 0; i < 3; i++) this.spawn(i ? 'runner' : 'golem', e.p, Math.max(0, e.d - 0.4 - i * 0.4)); } }
      const rage = e.k === 'king' && e.hp < e.max * 0.4 ? 1.45 : 1;
      if (rage > 1 && !e.raged) { e.raged = true; this.emit({ e: 'rage', en: e }); }
      const v = e.frozen > 0 ? 0 : e.D.sp * this.diff.speed * rage * (1 - (e.D.noSlow ? 0 : e.slow * (e.D.boss ? 0.5 : 1))) * Math.min(1, (this.t - e.born) / 0.5 + 0.3);
      e.d += v * dt; e.v = v; this.place(e);
      if (e.d >= this.paths[e.p].len - 0.45) {
        e.dead = true; const b = e.D.bite || 1; this.hp = Math.max(0, this.hp - b); this.emit({ e: 'bite', en: e, b });
        if (this.hp <= 0) { this.over = 'lose'; this.emit({ e: 'over', win: false }); return; }
      }
    }
  }
  pick(t, air = true, exclude) {
    let best = null, bv = -1e9;
    for (const e of this.enemies) {
      if (e.dead || e.ghost || e === exclude || (!air && e.D.fly)) continue;
      const D = Math.hypot(e.x - t.x, e.z - t.z); if (D > t.range) continue;
      if (e === this.focus) return e;
      const prog = e.d - this.paths[e.p].len;
      const v = t.mode === 'strong' ? e.hp : t.mode === 'near' ? -D : prog;
      if (v > bv) { bv = v; best = e; }
    }
    return best;
  }
  stepTower(t, dt) {
    const T = TOWERS[t.kind], lv = t.lv;
    if (t.silence > 0) { t.silence -= dt; t.target = null; t.ramp = 0; return; }
    if (t.kind === 'hive') { if (this.phase === 'wave') { t.cd -= dt; if (t.cd <= 0) { t.cd = T.cd[lv]; const g = Math.round(T.gold[lv] * (t.ley ? 1.25 : 1)); this.gold += g; t.dealt += g; this.emit({ e: 'honey', t, g }); } } return; }
    const D = T.dmg[lv] * t.mul, hs = 1 + (t.haste || 0);
    if (T.beam) {
      const ok = t.target && !t.target.dead && !t.target.ghost && Math.hypot(t.target.x - t.x, t.target.z - t.z) <= t.range + 0.15 && (!this.focus || t.target === this.focus || Math.hypot(this.focus.x - t.x, this.focus.z - t.z) > t.range);
      if (!ok) { t.target = this.pick(t); t.ramp = 0; }
      t.target2 = null;
      if (t.target) {
        t.ramp = Math.min(1, t.ramp + dt / 2.6 * hs); t.tick = (t.tick || 0) + dt;
        if (lv === 2) t.target2 = this.pick(t, true, t.target);
        if (t.tick >= 0.1) { const q = t.tick; t.tick = 0; const m = 1 + 2 * t.ramp; this.hit(t.target, D * m * q * hs, 'light', t, { dt: q }); if (t.target2) this.hit(t.target2, D * m * q * 0.6, 'light', t, { dt: q }); }
      }
      return;
    }
    t.cd -= dt * hs; if (t.cd > 0) { if (t.kind === 'bow') { const e = this.pick(t); if (e) t.aim = Math.atan2(e.x - t.x, e.z - t.z); } return; }
    const e = this.pick(t, T.air); if (!e) { t.cd = 0; return; }
    t.cd = T.cd[lv]; t.aim = Math.atan2(e.x - t.x, e.z - t.z); t.fireN++;
    switch (t.kind) {
      case 'bow': { const n = lv === 2 ? 3 : 1; for (let i = 0; i < n; i++) this.shoot(t, { type: 'arrow', target: e, sp: 11, dmg: D * (n > 1 ? 0.45 : 1), spread: (i - (n - 1) / 2) * 0.35 }); break; }
      case 'bell': this.emit({ e: 'fire', t }); this.area(t.x, t.z, t.range, o => { if (o.ghost) return; this.hit(o, D, 'frost', t); if (o.dead || o.D.noSlow) return; o.slow = Math.max(o.slow, T.slow[lv]); o.slowT = 2.2; if (lv === 2 && !o.D.boss && this.rnd() < 0.22) { o.frozen = 0.9; this.emit({ e: 'freeze', en: o }); } }); return;
      case 'shroom': {
        const hit = [e]; let cur = e;
        while (hit.length < T.chain[lv]) { let n = null, nd = 1.9; for (const o of this.enemies) { if (o.dead || o.ghost || hit.includes(o)) continue; const d = Math.hypot(o.x - cur.x, o.z - cur.z); if (d < nd) { nd = d; n = o; } } if (!n) break; hit.push(n); cur = n; }
        this.emit({ e: 'fire', t, chain: hit.map(o => ({ en: o, x: o.x, z: o.z })) }); hit.forEach((o, i) => this.hit(o, D * Math.pow(0.86, i), 'shock', t)); return;
      }
      case 'pumpkin': { // 预判落点
        const p = { x: 0, z: 0, a: 0 }, T2 = 0.75; pathAt(this.paths[e.p], e.d + (this.stillT > 0 ? 0 : (e.v || 0) * T2), p);
        this.shoot(t, { type: 'bomb', tx: p.x, tz: p.z, dur: T2, dmg: D, r: T.splash[lv] }); break;
      }
      case 'dande': for (let i = 0; i < T.seeds[lv]; i++) this.shoot(t, { type: 'seed', target: e, sp: 5.2, dmg: D, ang: i / T.seeds[lv] * Math.PI * 2, delay: i * 0.05 }); break;
      case 'star': {
        const n = lv === 2 && this.rnd() < 0.3 ? 2 : 1;
        for (let i = 0; i < n; i++) { const dl = 0.55 + i * 0.35; this.emit({ e: 'starMark', en: e, delay: dl, t });
          this.pending.push({ at: this.t + dl, fn: () => { const x = e.x, z = e.z; this.emit({ e: 'starHit', x, z, r: T.splash[lv], lv }); this.area(x, z, T.splash[lv], o => this.hit(o, o === e ? D : D * 0.5, 'light', t)); } }); }
        break;
      }
    }
    this.emit({ e: 'fire', t, en: e });
  }
  shoot(t, o) {
    const s = { id: UID++, src: t, x: t.x, y: 0.8, z: t.z, t: 0, dead: false, ...o }; this.shots.push(s); this.emit({ e: 'shot', s });
  }
  stepShots(dt) {
    for (const s of this.shots) {
      s.t += dt;
      if (s.type === 'bomb') {
        const k = Math.min(1, s.t / s.dur); s.x = s.src.x + (s.tx - s.src.x) * k; s.z = s.src.z + (s.tz - s.src.z) * k; s.y = 1.0 * (1 - k) + Math.sin(k * Math.PI) * 1.9;
        if (k >= 1) { s.dead = true; this.emit({ e: 'boom', x: s.tx, z: s.tz, r: s.r, lv: s.src.lv });
          this.area(s.tx, s.tz, s.r, e => { if (e.D.fly) return; this.hit(e, s.dmg, 'fire', s.src); e.burn = s.dmg * 0.14; e.burnT = 2.4; e.burnSrc = s.src; });
          if (s.src.lv === 2) { this.fires.push({ x: s.tx, z: s.tz, r: 0.9, t: 2.2, tick: 0.3, dps: s.dmg * 0.22, src: s.src }); } }
        continue;
      }
      if (s.delay > 0) { s.delay -= dt; continue; }
      let T = s.target;
      if (!T || T.dead) { // 重新找目标
        T = null; let bd = 3; for (const e of this.enemies) if (!e.dead && !e.ghost) { const d = Math.hypot(e.x - s.x, e.z - s.z); if (d < bd) { bd = d; T = e; } }
        s.target = T; if (!T) { s.dead = true; this.emit({ e: 'fizzle', s }); continue; }
      }
      const ty = T.D.fly ? 1.0 : 0.4, dx = T.x - s.x, dz = T.z - s.z, dy = ty - s.y, d = Math.hypot(dx, dz) || 1e-4;
      if (s.type === 'arrow') {
        const k = Math.min(1, s.sp * dt / d), n = s.spread * Math.min(1, d) * dt * 5; s.x += dx * k - dz / d * n; s.z += dz * k + dx / d * n; s.y += dy * k;
      } else { // 种子：先散开，再转向加速
        if (s.vx === undefined) { s.vx = Math.cos(s.ang) * 1.8; s.vz = Math.sin(s.ang) * 1.8; s.vy = 1.8; }
        const pull = 6 + s.t * 16, L = Math.hypot(dx, dy, dz) || 1; s.vx += dx / L * pull * dt * 2.2; s.vy += dy / L * pull * dt * 2.2; s.vz += dz / L * pull * dt * 2.2;
        const v = Math.hypot(s.vx, s.vy, s.vz), m = Math.min(v, s.sp + s.t * 3), q = m / v; s.vx *= q * (1 - dt * 1.6); s.vy *= q * (1 - dt * 1.6); s.vz *= q * (1 - dt * 1.6);
        s.x += s.vx * dt; s.y = Math.max(0.15, s.y + s.vy * dt); s.z += s.vz * dt;
      }
      if (Math.hypot(T.x - s.x, T.z - s.z) < 0.24 || (s.type === 'seed' && s.t > 4)) { s.dead = true; if (T.ghost) { this.emit({ e: 'fizzle', s }); continue; } this.emit({ e: 'impact', s }); this.hit(T, s.dmg, 'light', s.src); }
    }
    this.shots = this.shots.filter(s => !s.dead);
  }
}

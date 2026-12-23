// 全部声音实时合成：随机游走的梦幻配乐 + 带混响的音效
const mt = m => 440 * Math.pow(2, (m - 69) / 12);
export class Audio2 {
  constructor() { this.on = localStorage.getItem('ng_mute') !== '1'; this.mood = 0; this.scale = [0, 2, 4, 7, 9]; this.root = 57; this.last = {}; }
  init() {
    if (this.c) { if (this.c.state === 'suspended') this.c.resume(); return; } const A = window.AudioContext || window.webkitAudioContext; if (!A) return; const c = this.c = new A(); this.out = c.createGain(); this.out.gain.value = this.on ? 0.85 : 0; const cp = c.createDynamicsCompressor(); cp.threshold.value = -16; cp.ratio.value = 5; this.out.connect(cp).connect(c.destination);
    const len = c.sampleRate * 2.8, ir = c.createBuffer(2, len, c.sampleRate); for (let k = 0; k < 2; k++) { const d = ir.getChannelData(k); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3.2); } this.rev = c.createConvolver(); this.rev.buffer = ir; const rg = c.createGain(); rg.gain.value = 0.5; this.rev.connect(rg).connect(this.out);
    this.mus = c.createGain(); this.mus.gain.value = 0.55; this.mus.connect(this.out); const ms = c.createGain(); ms.gain.value = 0.7; this.mus.connect(ms).connect(this.rev); this.sfx = c.createGain(); this.sfx.gain.value = 0.7; this.sfx.connect(this.out); const ss = c.createGain(); ss.gain.value = 0.28; this.sfx.connect(ss).connect(this.rev);
    const n = c.createBuffer(1, c.sampleRate, c.sampleRate), d = n.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; this.nb = n; this.next = c.currentTime + 0.1; this.step = 0; this.mel = 3; setInterval(() => this.tick(), 90);
  }
  toggle() { this.on = !this.on; localStorage.setItem('ng_mute', this.on ? '0' : '1'); if (this.out) this.out.gain.setTargetAtTime(this.on ? 0.85 : 0, this.c.currentTime, 0.05); return this.on; }
  osc(f, t, d, v, type = 'sine', o = {}) { const c = this.c, a = c.createOscillator(), g = c.createGain(); a.type = type; a.frequency.setValueAtTime(f, t); if (o.to) a.frequency.exponentialRampToValueAtTime(Math.max(20, o.to), t + (o.td || d)); if (o.det) a.detune.value = o.det; g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(v, t + (o.at || 0.005)); g.gain.exponentialRampToValueAtTime(0.0001, t + d); let n = a; if (o.lp) { const f = c.createBiquadFilter(); f.type = 'lowpass'; f.frequency.setValueAtTime(o.lp, t); if (o.lp2) f.frequency.exponentialRampToValueAtTime(o.lp2, t + d); a.connect(f); n = f; } n.connect(g).connect(o.bus || this.sfx); a.start(t); a.stop(t + d + 0.05); }
  noise(t, d, v, f0, f1, type = 'bandpass', q = 1, bus) { const c = this.c, s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(); s.buffer = this.nb; s.loop = true; f.type = type; f.Q.value = q; f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(Math.max(30, f1), t + d); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(0.0001, t + d); s.connect(f).connect(g).connect(bus || this.sfx); s.start(t, Math.random() * 0.5); s.stop(t + d + 0.02); }
  deg(i) { const n = this.scale.length; return this.root + this.scale[((i % n) + n) % n] + 12 * Math.floor(i / n); }
  tick() { // mood: 0 菜单/备战 1 战斗 2 Boss
    const c = this.c; if (!c || !this.on || document.hidden) { if (c) this.next = c.currentTime + 0.1; return; } if (this.next < c.currentTime) this.next = c.currentTime + 0.05; const sp = [0.27, 0.225, 0.18][this.mood], m = this.mus;
    while (this.next < c.currentTime + 0.3) { const t = this.next, s = this.step++, bar = Math.floor(s / 16), b = s % 16, ch = [0, 3, 1, 4, 0, 2, 3, 1][bar % 8];
      if (b === 0) for (const k of [0, 2, 4]) for (const d of [-7, 6]) this.osc(mt(this.deg(ch + k) - 12), t, sp * 17, 0.028, 'sawtooth', { det: d, at: sp * 5, lp: 420 + this.mood * 260, lp2: 900, bus: m });
      if (b % 8 === 0) this.osc(mt(this.deg(ch) - 24), t, sp * 7, 0.12, 'triangle', { bus: m, at: 0.02 });
      if ((b % 2 === 0 && Math.random() < 0.62) || b === 0) { this.mel += Math.floor(Math.random() * 5) - 2; if (this.mel > 11) this.mel -= 4; if (this.mel < 2) this.mel += 3; const f = mt(this.deg(b % 8 === 0 ? ch + 5 + [0, 2, 4][s % 3] : this.mel) + 12); this.osc(f, t, 1.1, 0.045, 'sine', { bus: m }); this.osc(f * 2.01, t, 0.35, 0.013, 'triangle', { bus: m }); this.osc(f, t + sp * 3, 0.8, 0.016, 'sine', { bus: m }); }
      if (this.mood > 0) { if (b % 4 === 0) this.osc(120, t, 0.22, 0.17, 'sine', { to: 42, bus: m }); if (b % 4 === 2) this.noise(t, 0.05, 0.035, 7000, 5000, 'highpass', 1, m); if (b % 2 === 1) this.noise(t, 0.025, 0.016, 9000, 8000, 'highpass', 1, m); if (b % 8 === 4) this.noise(t, 0.13, 0.05, 1800, 900, 'bandpass', 0.8, m); }
      if (this.mood > 1) { this.osc(mt(this.deg(ch) - 24 + (b % 4 === 3 ? 12 : 0)), t, sp * 0.9, 0.05, 'sawtooth', { lp: 700, bus: m }); if (b === 0 || b === 6 || b === 11) this.osc(90, t, 0.35, 0.2, 'triangle', { to: 38, bus: m }); }
      this.next += sp; }
  }
  play(n, gap = 0.045) {
    const c = this.c; if (!c || !this.on) return; const t = c.currentTime; if (t - (this.last[n] || -1) < gap) return; this.last[n] = t; const R = 0.94 + Math.random() * 0.12, note = i => mt(this.deg(i) + 12);
    switch (n) {
      case 'bow': this.osc(620 * R, t, 0.12, 0.06, 'triangle', { to: 1500 }); this.noise(t, 0.07, 0.05, 3000, 6000); break;
      case 'bell': [0, 2, 4].forEach((k, i) => { this.osc(note(k + 7), t + i * 0.03, 1.3, 0.045); this.osc(note(k + 7) * 2.76, t + i * 0.03, 0.5, 0.012); }); break;
      case 'shroom': this.noise(t, 0.16, 0.16, 5200, 700, 'bandpass', 2); this.osc(1700 * R, t, 0.12, 0.05, 'sawtooth', { to: 180 }); this.osc(90, t, 0.12, 0.09, 'square', { to: 50, lp: 500 }); break;
      case 'dande': this.noise(t, 0.35, 0.05, 900, 3800, 'bandpass', 1.4); this.osc(note(9), t, 0.3, 0.02); break;
      case 'pumpkin': this.osc(190 * R, t, 0.2, 0.2, 'sine', { to: 60 }); this.noise(t, 0.12, 0.12, 900, 200, 'lowpass'); break;
      case 'boom': this.osc(130 * R, t, 0.45, 0.28, 'sine', { to: 34 }); this.noise(t, 0.42, 0.24, 2400, 110, 'lowpass'); break;
      case 'star': [0, 1, 2, 3].forEach(i => this.osc(note(10 - i), t + i * 0.09, 0.35, 0.035)); break;
      case 'starHit': this.osc(1900, t, 0.5, 0.06, 'sine', { to: 160 }); this.osc(80, t, 0.55, 0.28, 'sine', { to: 32 }); this.noise(t, 0.6, 0.15, 6000, 300); [0, 2, 4, 7].forEach((k, i) => this.osc(note(k + 5), t + 0.05 + i * 0.04, 0.9, 0.025)); break;
      case 'hit': this.osc(420 * R, t, 0.06, 0.03, 'triangle', { to: 200 }); break;
      case 'kill': this.osc(520 * R, t, 0.14, 0.07, 'sine', { to: 1250 }); this.noise(t, 0.12, 0.05, 2600, 5200); break;
      case 'orb': this.osc(note(7 + Math.floor(Math.random() * 6)), t, 0.35, 0.025); break;
      case 'build': this.osc(180, t, 0.16, 0.18, 'sine', { to: 70 }); [0, 2, 4].forEach((k, i) => this.osc(note(k + 3), t + 0.05 + i * 0.05, 0.4, 0.05, 'triangle')); break;
      case 'up': [0, 2, 4, 5, 7].forEach((k, i) => this.osc(note(k + 3), t + i * 0.055, 0.55, 0.05, 'triangle')); this.noise(t, 0.5, 0.05, 1500, 7000); break;
      case 'sell': [4, 2, 0].forEach((k, i) => this.osc(note(k + 4), t + i * 0.06, 0.25, 0.05, 'triangle')); break;
      case 'coin': this.osc(note(9), t, 0.12, 0.05); this.osc(note(12), t + 0.07, 0.3, 0.05); break;
      case 'ui': this.osc(880, t, 0.06, 0.04, 'sine', { to: 1200 }); break;
      case 'no': this.osc(200, t, 0.14, 0.07, 'square', { to: 140, lp: 700 }); break;
      case 'bite': this.osc(320, t, 0.5, 0.2, 'sawtooth', { to: 50, lp: 1400 }); this.noise(t, 0.3, 0.2, 1200, 200, 'lowpass'); break;
      case 'wave': [0, 4, 7].forEach((k, i) => this.osc(note(k) / 2, t + i * 0.12, 1.2, 0.07, 'sawtooth', { lp: 900, at: 0.05 })); break;
      case 'boss': this.osc(55, t, 2.4, 0.35, 'sawtooth', { to: 38, lp: 320, at: 0.15 }); this.osc(58, t, 2.4, 0.3, 'sawtooth', { to: 36, lp: 260, at: 0.2 }); this.noise(t, 1.8, 0.16, 180, 700, 'lowpass'); break;
      case 'still': [12, 11, 9, 7, 5].forEach((k, i) => this.osc(note(k), t + i * 0.05, 1.6, 0.05)); this.osc(900, t, 1.1, 0.07, 'sine', { to: 70 }); this.noise(t, 0.9, 0.1, 8000, 900); break;
      case 'meteor': this.noise(t, 0.75, 0.13, 3600, 260, 'bandpass', 0.8); break;
      case 'bloom': this.osc(60, t, 1.4, 0.3, 'sine', { to: 170 }); [0, 2, 4, 7, 9, 12].forEach((k, i) => { this.osc(note(k), t + i * 0.06, 1.8, 0.05, 'triangle'); }); this.noise(t + 0.2, 1.3, 0.12, 500, 7000); break;
      case 'silence': this.osc(260, t, 0.7, 0.12, 'sawtooth', { to: 45, lp: 700 }); break;
      case 'heal': [2, 4, 7].forEach((k, i) => this.osc(note(k + 2), t + i * 0.05, 0.4, 0.02)); break;
      case 'win': [0, 2, 4, 5, 7, 9, 12].forEach((k, i) => { this.osc(note(k), t + i * 0.13, 1.5, 0.08, 'triangle'); this.osc(note(k) / 2, t + i * 0.13, 1.2, 0.04, 'sawtooth', { lp: 1200 }); }); break;
      case 'lose': [7, 5, 4, 2, 0].forEach((k, i) => this.osc(note(k) / 2, t + i * 0.26, 1.3, 0.09, 'triangle')); break;
    }
  }
}

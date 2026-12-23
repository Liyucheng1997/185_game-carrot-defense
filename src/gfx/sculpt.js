// 雕刻台：SDF 平滑融合建模（surface nets 出网格）+ 常规几何拼装，统一输出 position/normal/color/aFx
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

const C = new THREE.Color();
export const lin = h => { C.set(h); return [C.r, C.g, C.b]; };
const clamp01 = v => v < 0 ? 0 : v > 1 ? 1 : v;

/* 噪声（JS 端） */
const hash3 = (x, y, z) => { let n = Math.sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453; return n - Math.floor(n); };
export function noise3(x, y, z) {
  const ix = Math.floor(x), iy = Math.floor(y), iz = Math.floor(z); let fx = x - ix, fy = y - iy, fz = z - iz;
  fx = fx * fx * (3 - 2 * fx); fy = fy * fy * (3 - 2 * fy); fz = fz * fz * (3 - 2 * fz);
  const L = (a, b, t) => a + (b - a) * t, h = (i, j, k) => hash3(ix + i, iy + j, iz + k);
  return L(L(L(h(0, 0, 0), h(1, 0, 0), fx), L(h(0, 1, 0), h(1, 1, 0), fx), fy), L(L(h(0, 0, 1), h(1, 0, 1), fx), L(h(0, 1, 1), h(1, 1, 1), fx), fy), fz) * 2 - 1;
}
export const fbm3 = (x, y, z) => noise3(x, y, z) * 0.55 + noise3(x * 2.1, y * 2.1, z * 2.1) * 0.28 + noise3(x * 4.3, y * 4.3, z * 4.3) * 0.14;

const len3 = (a, b, c = 0) => Math.sqrt(a * a + b * b + c * c); // 比 Math.hypot 快一个量级
/* ---- SDF ---- */
function prep(p) {
  const q = { k: 0.06, op: '+', c: '#ffffff', g: 0, ro: 0.6, me: 0, p: [0, 0, 0], ...p };
  q.col = lin(q.c); if (q.c2) q.col2 = lin(q.c2);
  if (q.rot) { const m = new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(...q.rot)).invert(); q.m3 = m.elements; }
  return q;
}
function dist(q, x, y, z) {
  if (q.m) x = Math.abs(x);
  if (q.t === 'cap') {
    const [ax, ay, az] = q.a, [bx, by, bz] = q.b, px = x - ax, py = y - ay, pz = z - az, ux = bx - ax, uy = by - ay, uz = bz - az;
    const h = clamp01((px * ux + py * uy + pz * uz) / (ux * ux + uy * uy + uz * uz)), r = q.r1 + ((q.r2 ?? q.r1) - q.r1) * h;
    return len3(px - ux * h, py - uy * h, pz - uz * h) - r;
  }
  x -= q.p[0]; y -= q.p[1]; z -= q.p[2];
  if (q.m3) { const e = q.m3, a = e[0] * x + e[4] * y + e[8] * z, b = e[1] * x + e[5] * y + e[9] * z, c = e[2] * x + e[6] * y + e[10] * z; x = a; y = b; z = c; }
  switch (q.t) {
    case 'sph': return len3(x, y, z) - q.r;
    case 'ell': { const [a, b, c] = q.r, k0 = len3(x / a, y / b, z / c), k1 = len3(x / (a * a), y / (b * b), z / (c * c)); return k1 < 1e-6 ? -Math.min(a, b, c) : k0 * (k0 - 1) / k1; }
    case 'tor': return len3(len3(x, z) - q.r, y) - q.r2;
    case 'box': { const e = q.e || 0.04, a = Math.abs(x) - q.r[0] + e, b = Math.abs(y) - q.r[1] + e, c = Math.abs(z) - q.r[2] + e; return len3(Math.max(a, 0), Math.max(b, 0), Math.max(c, 0)) + Math.min(Math.max(a, b, c), 0) - e; }
    case 'cyl': { const e = q.e || 0.03, s = q.taper || 0, R = q.r + s * y, a = len3(x, z) - R + e, b = Math.abs(y) - q.h + e; return Math.min(Math.max(a, b), 0) + len3(Math.max(a, 0), Math.max(b, 0)) - e; }
  }
}
function bound(q) {
  if (q.t === 'cap') { const r = Math.max(q.r1, q.r2 ?? q.r1); return [0, 1, 2].map(i => [Math.min(q.a[i], q.b[i]) - r, Math.max(q.a[i], q.b[i]) + r]); }
  const R = q.t === 'sph' ? [q.r, q.r, q.r] : q.t === 'tor' ? [q.r + q.r2, q.rot ? q.r + q.r2 : q.r2, q.r + q.r2] : q.t === 'cyl' ? [q.r + Math.abs(q.taper || 0) * q.h, q.h, q.r + Math.abs(q.taper || 0) * q.h] : q.r;
  const s = q.rot ? Math.hypot (...R) : 0; return [0, 1, 2].map(i => [q.p[i] - (s || R[i]), q.p[i] + (s || R[i])]);
}
/** 把一组 SDF 图元雕成一个网格。opt: n 最长边格数, disp(x,y,z) 位移 */
export const prof = { ms: 0, n: 0 };
export function sculpt(prims, opt) { const a = performance.now(), g = sculpt0(prims, opt); prof.ms += performance.now() - a; prof.n++; return g; }
function sculpt0(prims, opt = {}) {
  const Q = prims.map(prep), lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9];
  for (const q of Q) if (q.op === '+') { const b = bound(q); for (let i = 0; i < 3; i++) { lo[i] = Math.min(lo[i], b[i][0]); hi[i] = Math.max(hi[i], b[i][1]); if (q.m && i === 0) lo[0] = Math.min(lo[0], -b[0][1]); } }
  const pad = 0.06 + (opt.pad || 0); for (let i = 0; i < 3; i++) { lo[i] -= pad; hi[i] += pad; }
  const h = Math.max(hi[0] - lo[0], hi[1] - lo[1], hi[2] - lo[2]) / (opt.n || 52);
  const nx = Math.ceil((hi[0] - lo[0]) / h) + 1, ny = Math.ceil((hi[1] - lo[1]) / h) + 1, nz = Math.ceil((hi[2] - lo[2]) / h) + 1;
  const disp = opt.disp;
  const F = (x, y, z) => {
    let d = 1e9;
    for (const q of Q) { const e = dist(q, x, y, z), k = q.k;
      if (q.op === '+') { if (k > 0 && d < 1e8) { const m = Math.max(k - Math.abs(d - e), 0) / k; d = Math.min(d, e) - m * m * k * 0.25; } else d = Math.min(d, e); }
      else { const n = -e, m = Math.max(k - Math.abs(d - n), 0) / (k || 1); d = Math.max(d, n) + m * m * k * 0.25; } }
    return disp ? d + disp(x, y, z) : d;
  };
  const f = new Float32Array(nx * ny * nz), id = (i, j, k) => i + nx * (j + ny * k);
  // 分块：块心离表面足够远就整块跳过，只精算表面附近
  const B = 5, far = h * B * 0.87 * 1.7 + 0.03;
  for (let K = 0; K < nz; K += B) for (let J = 0; J < ny; J += B) for (let I0 = 0; I0 < nx; I0 += B) {
    const c = F(lo[0] + (I0 + 2) * h, lo[1] + (J + 2) * h, lo[2] + (K + 2) * h), skip = Math.abs(c) > far;
    for (let k = K; k < Math.min(nz, K + B); k++) for (let j = J; j < Math.min(ny, J + B); j++) for (let i = I0; i < Math.min(nx, I0 + B); i++) f[id(i, j, k)] = skip ? c : F(lo[0] + i * h, lo[1] + j * h, lo[2] + k * h);
  }
  const vi = new Int32Array(nx * ny * nz).fill(-1), P = [], I = [], v = new Float32Array(8);
  const E = [[0, 1], [0, 2], [0, 4], [1, 3], [1, 5], [2, 3], [2, 6], [3, 7], [4, 5], [4, 6], [5, 7], [6, 7]];
  for (let k = 0; k < nz - 1; k++) for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) {
    let neg = 0; const o = i + nx * (j + ny * k); for (let c = 0; c < 8; c++) { const w = v[c] = f[o + (c & 1) + (c >> 1 & 1) * nx + (c >> 2) * nx * ny]; if (w < 0) neg++; }
    if (neg === 0 || neg === 8) continue;
    let sx = 0, sy = 0, sz = 0, n = 0;
    for (const [a, b] of E) if ((v[a] < 0) !== (v[b] < 0)) { const t = v[a] / (v[a] - v[b]); sx += (a & 1) + ((b & 1) - (a & 1)) * t; sy += (a >> 1 & 1) + ((b >> 1 & 1) - (a >> 1 & 1)) * t; sz += (a >> 2) + ((b >> 2) - (a >> 2)) * t; n++; }
    vi[id(i, j, k)] = P.length / 3; P.push(lo[0] + (i + sx / n) * h, lo[1] + (j + sy / n) * h, lo[2] + (k + sz / n) * h);
  }
  const quad = (a, b, c, d, flip) => { if (a < 0 || b < 0 || c < 0 || d < 0) return; flip ? I.push(a, c, b, a, d, c) : I.push(a, b, c, a, c, d); };
  for (let k = 1; k < nz - 1; k++) for (let j = 1; j < ny - 1; j++) for (let i = 1; i < nx - 1; i++) {
    const a = f[id(i, j, k)] < 0;
    if (a !== f[id(i + 1, j, k)] < 0) quad(vi[id(i, j - 1, k - 1)], vi[id(i, j, k - 1)], vi[id(i, j, k)], vi[id(i, j - 1, k)], !a);
    if (a !== f[id(i, j + 1, k)] < 0) quad(vi[id(i - 1, j, k - 1)], vi[id(i - 1, j, k)], vi[id(i, j, k)], vi[id(i, j, k - 1)], !a);
    if (a !== f[id(i, j, k + 1)] < 0) quad(vi[id(i - 1, j - 1, k)], vi[id(i, j - 1, k)], vi[id(i, j, k)], vi[id(i - 1, j, k)], !a);
  }
  const N = new Float32Array(P.length), col = new Float32Array(P.length), fx = new Float32Array(P.length), e = h * 0.35;
  for (let i = 0; i < P.length; i += 3) {
    let gx, gy, gz;
    for (let it = 0; it < 2; it++) {
      const x = P[i], y = P[i + 1], z = P[i + 2];
      gx = F(x + e, y, z) - F(x - e, y, z); gy = F(x, y + e, z) - F(x, y - e, z); gz = F(x, y, z + e) - F(x, y, z - e);
      const l = len3(gx, gy, gz) || 1; gx /= l; gy /= l; gz /= l;
      if (it < 1) { const d = Math.max(-h * 0.5, Math.min(h * 0.5, F(x, y, z))); P[i] -= gx * d; P[i + 1] -= gy * d; P[i + 2] -= gz * d; }
    }
    N[i] = gx; N[i + 1] = gy; N[i + 2] = gz;
    // 颜色：按距离权重软混合
    const x = P[i], y = P[i + 1], z = P[i + 2]; let W = 0, r = 0, g = 0, b = 0, gl = 0, ro = 0, me = 0;
    for (const q of Q) {
      if (q.op !== '+' && !q.paint) continue; const D = dist(q, x, y, z); if (D > 0.6) continue; const s = q.op === '+' ? Math.max(D, 0) : Math.abs(D), w = 1 / Math.pow(s + 0.004, q.sharp || 3.2) * (q.w || 1);
      let cc = q.col, gg = q.g;
      if (q.col2) { let t = clamp01((y - q.y0) / (q.y1 - q.y0)); t = t * t * (3 - 2 * t); cc = [cc[0] + (q.col2[0] - cc[0]) * t, cc[1] + (q.col2[1] - cc[1]) * t, cc[2] + (q.col2[2] - cc[2]) * t]; if (q.g2 !== undefined) gg += (q.g2 - gg) * t; }
      W += w; r += cc[0] * w; g += cc[1] * w; b += cc[2] * w; gl += gg * w; ro += q.ro * w; me += q.me * w;
    }
    const m = opt.tint ? opt.tint(x, y, z, gx, gy, gz) : 1;
    col[i] = r / W * m; col[i + 1] = g / W * m; col[i + 2] = b / W * m; fx[i] = gl / W; fx[i + 1] = ro / W; fx[i + 2] = me / W;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(P), 3)); geo.setAttribute('normal', new THREE.BufferAttribute(N, 3));
  geo.setAttribute('color', new THREE.BufferAttribute(col, 3)); geo.setAttribute('aFx', new THREE.BufferAttribute(fx, 3));
  geo.setIndex(I); return geo;
}
/* ---- 常规几何 → 统一属性 ---- */
export function part(geo, o = {}) {
  let g = geo; if (o.flat) { g = g.index ? g.toNonIndexed() : g; g.computeVertexNormals(); }
  g = g.clone(); for (const k of Object.keys(g.attributes)) if (!['position', 'normal', 'color', 'aFx'].includes(k)) g.deleteAttribute(k);
  const m = new THREE.Matrix4(), s = o.s ?? 1;
  m.compose(new THREE.Vector3(...(o.p || [0, 0, 0])), new THREE.Quaternion().setFromEuler(new THREE.Euler(...(o.r || [0, 0, 0]))), Array.isArray(s) ? new THREE.Vector3(...s) : new THREE.Vector3(s, s, s));
  const n = g.attributes.position.count;
  if (o.c || !g.attributes.color) {
    const a = lin(o.c || '#fff'), b = o.c2 ? lin(o.c2) : a, col = new Float32Array(n * 3), fx = new Float32Array(n * 3), P = g.attributes.position; g.computeBoundingBox(); const { min, max } = g.boundingBox;
    for (let i = 0; i < n; i++) { const t = o.c2 ? clamp01((P.getY(i) - min.y) / (max.y - min.y || 1)) : 0; for (let k = 0; k < 3; k++) col[i * 3 + k] = a[k] + (b[k] - a[k]) * t; fx[i * 3] = (o.g || 0) + ((o.g2 ?? o.g ?? 0) - (o.g || 0)) * t; fx[i * 3 + 1] = o.ro ?? 0.5; fx[i * 3 + 2] = o.me || 0; }
    g.setAttribute('color', new THREE.BufferAttribute(col, 3)); g.setAttribute('aFx', new THREE.BufferAttribute(fx, 3));
  }
  g.applyMatrix4(m); if (!g.index) { g.setIndex([...Array(n).keys()]); } return g;
}
export const fuse = list => mergeGeometries(list.flat(), false);

/* ---- 常用形体 ---- */
export function crystal(h = 1, r = 0.2, sides = 6, tip = 0.35) {
  const pts = [[0, 0], [r * 0.72, 0.001], [r, h * (1 - tip) * 0.55], [r * 0.82, h * (1 - tip)], [0, h]].map(p => new THREE.Vector2(...p));
  const g = new THREE.LatheGeometry(pts, sides).toNonIndexed(); g.computeVertexNormals(); return g;
}
/** 叶片：沿 +y 长出并向 +z 弯，有中脉折痕。glow 沿中脉 */
export function leaf({ len = 1, w = 0.2, bend = 0.5, fold = 0.25, c = '#3a9d4d', c2 = '#b6ff7a', g = 0, vein = 0.8, prof, ro = 0.45, seg = 14, wave = 0 } = {}) {
  const P = [], I = [], col = [], fx = [], A = lin(c), B = lin(c2), WN = 6; prof = prof || (t => Math.pow(Math.sin(Math.PI * Math.pow(t, 0.72)), 0.9));
  let y = 0, z = 0; for (let i = 0; i <= seg; i++) {
    const t = i / seg, a = bend * t * 1.6; if (i) { y += Math.cos(a) * len / seg; z += Math.sin(a) * len / seg; } const ww = w * prof(t) + 0.002;
    for (let j = 0; j <= WN; j++) { const s = j / WN * 2 - 1, k = Math.abs(s), lift = k * k * fold * ww * 2 + Math.sin(t * 14 + s * 2) * wave * k * ww; P.push(s * ww, y - Math.sin(a) * -0 + Math.sin(a) * -lift * -1, z - Math.cos(a) * lift);
      const m = Math.pow(1 - k, 5), q = clamp01(t * 0.8 + m * 0.6); for (let n = 0; n < 3; n++) col.push(A[n] + (B[n] - A[n]) * q); fx.push(g * (0.25 + t * 0.75) + vein * m, ro, 0); }
  }
  for (let i = 0; i < seg; i++) for (let j = 0; j < WN; j++) { const a = i * (WN + 1) + j, b = a + WN + 1; I.push(a, a + 1, b, b, a + 1, b + 1); }
  const G = new THREE.BufferGeometry(); G.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); G.setIndex(I); G.computeVertexNormals();
  G.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); G.setAttribute('aFx', new THREE.Float32BufferAttribute(fx, 3)); return G;
}
/** 沿折线的变径管（藤、茎、触手） */
export function tube(pts, r0, r1, o = {}) {
  const cv = new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(...p))), seg = o.seg || 24, g = new THREE.TubeGeometry(cv, seg, 1, 8, !!o.closed), P = g.attributes.position, N = g.attributes.normal, c = new THREE.Vector3();
  for (let i = 0; i <= seg; i++) { cv.getPointAt(i / seg, c); const r = r0 + (r1 - r0) * i / seg; for (let j = 0; j <= 8; j++) { const k = i * 9 + j; P.setXYZ(k, c.x + N.getX(k) * r, c.y + N.getY(k) * r, c.z + N.getZ(k) * r); } }
  return part(g, o);
}
export const S = { sph: new THREE.SphereGeometry(1, 24, 18), sphL: new THREE.SphereGeometry(1, 12, 9), cone: new THREE.ConeGeometry(1, 1, 16), cone6: new THREE.ConeGeometry(1, 1, 6), oct: new THREE.OctahedronGeometry(1, 0), cyl: new THREE.CylinderGeometry(1, 1, 1, 24) };

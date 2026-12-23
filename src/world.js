import * as THREE from 'three';
import { COLS, ROWS, cx, cz } from './config.js';
import { G, NOISE, clay, glow } from './gfx/material.js';
import { sculpt, part, fuse, crystal, leaf, tube, noise3, fbm3, S } from './gfx/sculpt.js';
import { THEMES } from './themes.js';

const V = (h, k = 1) => new THREE.Color(h).multiplyScalar(k);
const rng = a => () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const sst = (a, b, x) => { x = Math.min(1, Math.max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x); };
const SX = 18, SZ = 13; // 地面贴图覆盖范围

/* ---------- 天空 + 云海（跨关卡常驻，参数渐变） ---------- */
export class Sky {
  constructor(stage) {
    this.stage = stage; const T = THEMES.garden, u = this.u = { uTime: G.time };
    for (const k of ['top', 'mid', 'hor', 'moon', 'auA', 'auB', 'cloudA', 'cloudB', 'cloudD']) u[k] = { value: V(T[k]) };
    u.moonS = { value: T.moonS }; u.aurora = { value: T.aurora }; u.md = { value: new THREE.Vector3(-0.42, 0.20, -1).normalize() };
    const vs = 'varying vec3 vD; void main(){ vD=position; vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.); gl_Position=p.xyww; }';
    const fs = `varying vec3 vD; uniform float uTime,moonS,aurora; uniform vec3 top,mid,hor,moon,auA,auB,md; ${NOISE}
      void main(){ vec3 d=normalize(vD); float y=d.y; vec3 c=mix(hor,mid,smoothstep(-.02,.22,y)); c=mix(c,top,smoothstep(.12,.75,y)); 
        float sd=dot(d,md); c+=moon*pow(max(sd,0.),18.)*.35+moon*pow(max(sd,0.),160.)*.5;
        vec2 sp=vec2(atan(d.x,-d.z),asin(d.y)); 
        float neb=fbm(sp*3.+fbm(sp*5.)*1.5); c+=mix(mid,auB,.5)*pow(neb,3.)*1.6*smoothstep(.0,.4,y);
        for(int i=0;i<3;i++){ vec2 q=sp*(26.+float(i)*22.); vec2 g=floor(q); float r=h21(g+float(i)*7.); if(r>.86){ vec2 o=fract(q)-.5-(vec2(h21(g+3.),h21(g+9.))-.5)*.7; float tw=.6+.4*sin(uTime*(1.+r*3.)+r*50.); c+=vec3(1.,.95,.9)*exp(-dot(o,o)*(260.-float(i)*60.))*tw*3.*(r-.8)*5.*smoothstep(-.02,.2,y); } }
        if(aurora>0.){ for(int i=0;i<3;i++){ float fi=float(i), w=fbm(vec2(sp.x*1.6+fi*4.+uTime*.025,uTime*.03+fi)); float b=.20+fi*.13+(w-.5)*.42; float a=smoothstep(b-.012,b+.02,y)*exp(-(y-b)*(6.5-fi)); a*=.55+.45*sin(sp.x*60.+w*30.+uTime*.6)*.5+.35*vn(vec2(sp.x*22.+uTime*.3,fi)); c+=mix(auA,auB,smoothstep(b,b+.35,y))*max(a,0.)*aurora*.85; } }
        float r=acos(clamp(sd,-1.,1.))/moonS; if(r<1.){ vec3 rt=normalize(cross(vec3(0,1,0),md)),up=cross(md,rt); vec2 m=vec2(dot(d,rt),dot(d,up))/moonS; float cr=fbm(m*3.4)*.5+fbm(m*8.)*.25; float lim=sqrt(max(0.,1.-r*r)); vec3 mc=moon*(1.7-cr*1.35)*(.55+.45*lim); c=mix(c,mc,smoothstep(1.,.965,r)); }
        c+=moon*exp(-max(r-1.,0.)*2.6)*.26*step(1.,r); gl_FragColor=vec4(c,1.); }`;
    this.dome = new THREE.Mesh(new THREE.SphereGeometry(10, 48, 32), new THREE.ShaderMaterial({ uniforms: u, vertexShader: vs, fragmentShader: fs, side: THREE.BackSide, depthWrite: false })); this.dome.frustumCulled = false; this.dome.renderOrder = -10; stage.scene.add(this.dome);
    const cfs = `varying vec3 vP; uniform float uTime,uL; uniform vec3 cloudA,cloudB,cloudD,hor,moon,md; ${NOISE}
      float den(vec2 p){ vec2 q=p*.075+vec2(uTime*.010,uTime*.004)*(1.+uL)+uL*9.; float f=fbm(q+fbm(q*1.7+uTime*.006)*.9); return f; }
      void main(){ float d=den(vP.xz), e=den(vP.xz+vec2(-1.2,-2.2)); float lit=clamp((d-e)*3.2+.42,0.,1.); float a=mix(1.,smoothstep(.42,.62,d),uL);
        vec3 c=mix(cloudD,cloudA,smoothstep(.28,.62,d)); c=mix(c,cloudB,lit*smoothstep(.36,.75,d)*1.15); float R=length(vP.xz); float g=exp(-sq(length(vP.xz-vec2(0.,1.))/9.)); c+=cloudB*g*.10;
        float f=smoothstep(26.,120.,R); c=mix(c,hor,f); a*=1.-smoothstep(45.,150.,R); gl_FragColor=vec4(c,a*(uL>.5?.75*(1.-g*.6):1.)); }`;
    this.clouds = [0, 1].map(L => { const m = new THREE.Mesh(new THREE.CircleGeometry(190, 48).rotateX(-Math.PI / 2), new THREE.ShaderMaterial({ uniforms: { ...u, uL: { value: L } }, vertexShader: 'varying vec3 vP; void main(){ vP=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }', fragmentShader: cfs, transparent: true, depthWrite: false })); m.position.y = L ? -7.2 : -10.5; m.renderOrder = -9 + L; stage.scene.add(m); return m; });
    this.pm = new THREE.PMREMGenerator(stage.r);
  }
  apply(T) {
    const u = this.u; for (const k of ['top', 'mid', 'hor', 'moon', 'auA', 'auB', 'cloudA', 'cloudB', 'cloudD']) u[k].value.set(T[k]); u.moonS.value = T.moonS; u.aurora.value = T.aurora;
    const s = this.stage; s.sun.color.set(T.sun); s.sun.intensity = T.sunI; s.hemi.color.set(T.sky); s.hemi.groundColor.set(T.gnd); s.hemi.intensity = T.hemi; s.back.color.set(T.back); s.back.intensity = T.backI; s.u.uShadow.value.set(T.shadow); s.u.uHi.value.set(T.hi); s.u.uExp.value = T.exp;
    const es = new THREE.Scene(), d = this.dome.clone(); d.material = this.dome.material.clone(); d.material.vertexShader = 'varying vec3 vD; void main(){ vD=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }'; es.add(d);
    const fl = new THREE.Mesh(new THREE.CircleGeometry(9, 32).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: V(T.cloudA, 0.7) })); fl.position.y = -1.2; es.add(fl);
    this.env?.dispose(); this.env = this.pm.fromScene(es, 0.02, 0.1, 50); s.scene.environment = this.env.texture; s.scene.environmentIntensity = 0.55; fl.geometry.dispose(); fl.material.dispose(); d.material.dispose();
  }
}

/* ---------- 地形着色 ---------- */
const VORO = `vec3 voro(vec2 p){ vec2 i=floor(p),f=fract(p); float a=9.,b=9.,id=0.; for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){ vec2 g=vec2(x,y); vec2 o=vec2(h21(i+g),h21(i+g+17.3))*.72+.14; float d=length(g+o-f); if(d<a){ b=a; a=d; id=h21(i+g+5.1);} else if(d<b) b=d; } return vec3(a,b-a,id); }`;
function groundMat(T, tex, cells, U) {
  const m = new THREE.MeshStandardMaterial({ roughness: 0.9, metalness: 0, envMapIntensity: 0.5 });
  const c = k => ({ value: V(T[k]) });
  Object.assign(U, { uTime: G.time, tPath: { value: tex }, tCell: { value: cells }, ga: c('ga'), gb: c('gb'), gc: c('gc'), pa: c('pa'), pb: c('pb'), seam: c('seam'), ra: c('ra'), rb: c('rb'), vein: c('vein'), uGrid: { value: 0 }, uHov: { value: new THREE.Vector4(0, 0, 0, 0) }, uSnow: { value: T === THEMES.aurora ? 1 : 0 }, uLava: { value: T === THEMES.ember ? 1 : 0 }, uSand: { value: T === THEMES.coral ? 1 : 0 }, uPulse: { value: 0 } });
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, U);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vW; varying vec3 vWN;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvW=position; vWN=normal;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vW,vWN; uniform sampler2D tPath,tCell; uniform float uTime,uGrid,uSnow,uLava,uSand,uPulse; uniform vec4 uHov; uniform vec3 ga,gb,gc,pa,pb,seam,ra,rb,vein; ${NOISE} ${VORO}
      vec3 gEm; float gH,gR; float rbox(vec2 p,float b,float r){ vec2 q=abs(p)-b+r; return length(max(q,0.))+min(max(q.x,q.y),0.)-r; }
      vec3 bumpN(vec3 N,float h,float k){ vec3 px=dFdx(-vViewPosition),py=dFdy(-vViewPosition); vec3 r1=cross(py,N),r2=cross(N,px); float det=dot(px,r1); vec3 g=sign(det)*(dFdx(h)*r1+dFdy(h)*r2)*k; return normalize(abs(det)*N-g); }`)
      .replace('#include <color_fragment>', `gEm=vec3(0.); gR=.92; gH=0.; { vec2 wp=vW.xz; vec2 pt=texture2D(tPath,wp/vec2(${SX}.,${SZ}.)+.5).rg; float pd=pt.r, al=pt.g; float up=smoothstep(.42,.72,vWN.y+(vn(wp*3.)-.5)*.25);
        float n1=fbm(wp*.55+3.), n2=vn(wp*7.), n3=vn(wp*23.);
        vec3 g=mix(ga,gb,smoothstep(.25,.72,n1)); g=mix(g,gc,smoothstep(.55,.8,fbm(wp*1.3+20.))*.55); g*=.84+.32*n2*n3+.06; gH=n2*.012+n3*.006;
        if(uSand>0.){ float rip=sin(wp.y*9.+fbm(wp*1.2)*9.); g*=.94+.08*rip; gH+=rip*.006; }
        if(uSnow>0.){ float sp=pow(h21(floor(wp*60.)),60.); gEm+=vec3(.7,.9,1.)*sp*1.4; g*=.9+.15*n1; }
        if(uLava>0.){ vec3 cv=voro(wp*.9+fbm(wp*1.5)*.9); float ck=1.-smoothstep(.0,.05,cv.y); float hot=ck*smoothstep(.46,.72,fbm(wp*.6+uTime*.03)); gEm+=vec3(1.,.28,.05)*hot*2.6; g*=1.-ck*.5; }
        float ed=pd+(n2-.5)*.09; float pm=1.-smoothstep(.43,.475,ed);
        vec3 v=voro(wp*3.1); float st=smoothstep(.03,.17,v.y); vec3 sc=mix(pa,pb,v.z)*(.72+.4*n2)*(.9+.2*n3); 
        float flow=pow(.5+.5*sin(al*1.35-uTime*2.6),8.); vec3 pe=seam*(1.-st)*(.32+flow*2.4+uPulse*2.5);
        float hg=st*.05+smoothstep(.0,.35,v.y)*.02; 
        g*=1.-.42*smoothstep(.62,.44,pd); g=mix(g,mix(sc*.35,sc,st),pm); gH=mix(gH,hg,pm); gEm=mix(gEm,pe*pm,pm); gR=mix(.92,mix(.8,.42,st),pm);
        gEm+=seam*exp(-sq((pd-.475)*26.))*.16;
        // 格子
        vec2 gc2=wp+vec2(${COLS / 2}.,${ROWS / 2}); vec2 ci=floor(gc2), cf=fract(gc2)-.5; if(ci.x>=0.&&ci.y>=0.&&ci.x<${COLS}.&&ci.y<${ROWS}.){ vec4 ce=texture2D(tCell,(ci+.5)/vec2(${COLS}.,${ROWS}.));
          float bx=rbox(cf,.44,.12), ln=exp(-abs(bx)*46.), free=ce.r; float fill=smoothstep(.0,-.08,bx);
          gEm+=vec3(.55,.9,1.)*free*uGrid*(ln*.55+fill*.05); gEm+=vec3(.8,.9,1.)*free*(1.-uGrid)*exp(-sq(length(abs(cf)-.5)*17.))*.05;
          if(ce.g>.5){ float R=length(cf),A=atan(cf.y,cf.x); float r1=exp(-abs(R-.36)*60.), r2=exp(-abs(R-.27-.02*sin(A*6.+uTime*1.5))*70.), sp=step(.5,fract(A*1.9099+uTime*.12))*smoothstep(.02,.0,abs(R-.315)-.018); float p=.6+.4*sin(uTime*2.+ci.x); gEm+=vein*(r1+r2*.8+sp*.5+exp(-R*R*26.)*.35)*p*(ce.b>.5?.45:1.15); } 
          if(uHov.w!=0.&&ci==uHov.xy){ vec3 hc=uHov.z>.5?vec3(.35,1.,.65):vec3(1.,.2,.3); gEm+=hc*(ln*1.9+fill*(.22+.1*sin(uTime*6.)))*uHov.w; } }
        vec3 rk=mix(ra,rb,smoothstep(-1.,-6.,vW.y)); float str=sin(vW.y*7.+fbm(vW.xz*1.3+vW.y)*5.); rk*=.78+.24*str*.5+.35*vn3(vW*2.6); float rh=str*.05+vn3(vW*5.)*.08;
        float vv=1.-abs(vn3(vW*vec3(.9,.7,.9)+4.)*2.-1.); vv=sq(smoothstep(.93,1.,vv))*smoothstep(-.4,-1.6,vW.y); gEm=mix(vein*vv*(1.6+sin(uTime*1.3+vW.y*2.)),gEm,up);
        diffuseColor.rgb=mix(rk,g,up); gH=mix(rh,gH,up); gR=mix(.85,gR,up); }`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=gR;').replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\nnormal=bumpN(normal,gH,1.);')
      .replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance+=gEm;');
  };
  m.customProgramCacheKey = () => 'ground'; return m;
}

/* ---------- 场景物件（SDF） ---------- */
const PC = {}; const memo = (k, f) => PC[k] ||= f();
function props(theme) {
  return memo(theme, () => {
    const R = {};
    if (theme === 'garden') {
      const canopy = (seed, n) => { const r = rng(seed), P = [{ t: 'cap', a: [0, -0.1, 0], b: [0.06, 0.55, 0], r1: 0.15, r2: 0.08, c: '#6b4a7a', k: 0.1, ro: 0.8 }, { t: 'cap', a: [0.05, 0.45, 0], b: [-0.18, 0.8, 0.05], r1: 0.07, r2: 0.04, c: '#6b4a7a' }];
        for (let i = 0; i < n; i++) { const a = i / n * 6.28 + r(), q = i ? 0.26 + r() * 0.1 : 0; P.push({ t: 'sph', p: [Math.cos(a) * q, 0.92 + (i ? r() * 0.22 - 0.05 : 0.28), Math.sin(a) * q], r: 0.24 + r() * 0.07, c: '#127a62', c2: '#a4f26c', y0: 0.7, y1: 1.35, k: 0.07, ro: 0.75 }); }
        const g = [sculpt(P, { n: 54, disp: (x, y, z) => y > 0.66 ? noise3(x * 13, y * 13, z * 13) * 0.018 : 0 })]; for (let i = 0; i < 6; i++) { const a = r() * 6.28; g.push(part(S.sphL, { p: [Math.cos(a) * 0.42, 0.78 + r() * 0.3, Math.sin(a) * 0.42], s: 0.036, c: '#ffd45a', g: 3.2 })); } return fuse(g); };
      R.tree = canopy(3, 6);
      const bg = [sculpt([{ t: 'cap', a: [0, -0.2, 0], b: [0.12, 0.75, 0], r1: 0.26, r2: 0.15, c: '#7a5490', ro: 0.8, k: 0.15 }, { t: 'cap', a: [0.12, 0.7, 0], b: [-0.42, 1.35, 0.1], r1: 0.13, r2: 0.07, c: '#7a5490', k: 0.12 }, { t: 'cap', a: [0.12, 0.7, 0], b: [0.55, 1.3, -0.1], r1: 0.12, r2: 0.06, c: '#7a5490', k: 0.12 }, { t: 'cap', a: [0.1, 0.6, 0], b: [0.1, 1.5, 0.2], r1: 0.12, r2: 0.06, c: '#7a5490', k: 0.12 },
        ...[[-0.5, 1.55, 0.1, 0.4], [0.62, 1.5, -0.1, 0.42], [0.1, 1.85, 0.12, 0.48], [0.1, 1.5, 0.5, 0.3], [0.05, 1.5, -0.45, 0.32]].map(([x, y, z, r]) => ({ t: 'ell', p: [x, y, z], r: [r, r * 0.78, r], c: '#5a3aa8', c2: '#ff9adf', y0: 1.2, y1: 2.2, k: 0.1, ro: 0.7 }))], { n: 72, disp: (x, y, z) => y > 1.1 ? noise3(x * 11, y * 11, z * 11) * 0.025 : noise3(x * 8, y * 3, z * 8) * 0.012 })];
      const r = rng(8); for (let i = 0; i < 11; i++) { const a = r() * 6.28, q = 0.35 + r() * 0.5, y = 0.72 + r() * 0.42; bg.push(tube([[Math.cos(a) * q, 1.45, Math.sin(a) * q], [Math.cos(a) * q * 1.04, y, Math.sin(a) * q]], 0.006, 0.006, { c: '#8a6ab0', seg: 3 }), part(S.oct, { p: [Math.cos(a) * q * 1.04, y - 0.05, Math.sin(a) * q], s: [0.05, 0.08, 0.05], c: '#ffbf5a', g: 3.4, flat: true })); } R.big = fuse(bg);
      R.rock = fuse([sculpt([{ t: 'ell', p: [0, 0.12, 0], r: [0.36, 0.26, 0.3], c: '#6a5aa0', c2: '#79c46a', y0: 0.2, y1: 0.36, ro: 0.9 }, { t: 'ell', p: [0.24, 0.07, 0.18], r: [0.17, 0.14, 0.16], c: '#5a4a90', ro: 0.9 }], { n: 34, disp: (x, y, z) => noise3(x * 6, y * 6, z * 6) * 0.04 }), part(crystal(0.42, 0.07), { p: [-0.12, 0.3, 0.05], r: [0.1, 0, 0.3], c: '#2f9c8a', c2: '#8affdc', g: 0.6, g2: 2.2, ro: 0.15 }), part(crystal(0.28, 0.05), { p: [0.02, 0.32, 0.1], r: [0.3, 0, -0.35], c: '#2f9c8a', c2: '#8affdc', g: 0.6, g2: 2.2, ro: 0.15 })]);
      const mush = (h, r, c, c2) => sculpt([{ t: 'cap', a: [0, 0, 0], b: [0.02, h, 0], r1: r * 0.3, r2: r * 0.2, c: '#e8dcff', k: 0.02, g: 0.35 }, { t: 'ell', p: [0.02, h, 0], r: [r, r * 0.72, r], c: c2, c2: c, y0: h, y1: h + r * 0.4, g: 1.2, g2: 0.4, k: 0.02, ro: 0.35 }, { t: 'ell', p: [0.02, h - r * 0.45, 0], r: [r * 1.1, r * 0.62, r * 1.1], op: '-', k: 0.02 }], { n: 26 });
      R.s1 = fuse([mush(0.17, 0.09, '#28b8ff', '#9af4ff'), part(mush(0.1, 0.06, '#28b8ff', '#9af4ff'), { p: [0.1, 0, 0.05] })]);
      R.s2 = fuse([0, 1, 2, 3, 4].map(i => part(leaf({ len: 0.2, w: 0.045, bend: 0.9, c: '#1a8a5a', c2: '#c8ff7a', vein: 0.6 }), { r: [0.35, i * 1.256, 0], p: [0, 0, 0] })));
      R.s3 = fuse([tube([[0, 0, 0], [0.01, 0.1, 0], [0.03, 0.18, 0]], 0.008, 0.006, { c: '#3aa06a', seg: 5 }), ...[0, 1, 2, 3, 4].map(i => part(S.sphL, { p: [0.03 + Math.cos(i * 1.256) * 0.035, 0.19, Math.sin(i * 1.256) * 0.035], s: [0.03, 0.016, 0.03], c: '#ff9ad8', g: 0.7 })), part(S.sphL, { p: [0.03, 0.2, 0], s: 0.02, c: '#fff0a0', g: 2.5 })]);
    } else if (theme === 'coral') {
      const br = (seed, n, H, c, c2, g) => { const r = rng(seed), P = []; const grow = (x, y, z, a, t, h, w, d) => { const X = x + Math.cos(a) * Math.sin(t) * h, Y = y + Math.cos(t) * h, Z = z + Math.sin(a) * Math.sin(t) * h; P.push({ t: 'cap', a: [x, y, z], b: [X, Y, Z], r1: w, r2: w * 0.78, c, c2, y0: 0, y1: H, k: 0.05, ro: 0.5, g: 0, g2: g }); if (d > 0) for (let i = 0; i < n; i++) grow(X, Y, Z, a + i / n * 6.28 + r(), 0.35 + r() * 0.45, h * 0.72, w * 0.72, d - 1); else P.push({ t: 'sph', p: [X, Y, Z], r: w * 1.05, c: c2, g: 1.4, k: 0.03 }); }; grow(0, -0.05, 0, 0, 0.05, H * 0.36, H * 0.085, 2); return sculpt(P, { n: 58 }); };
      R.tree = br(5, 3, 1.25, '#d8386a', '#ffb0a0', 0.5);
      R.big = fuse([br(11, 3, 2.0, '#8a3ad0', '#ff9af0', 0.7), part(br(2, 2, 1.0, '#ff7a3a', '#ffe08a', 0.8), { p: [0.55, 0, 0.35] })]);
      const shell = []; for (let i = 0; i < 20; i++) { const t = i / 19, a = t * 11, q = 0.24 * Math.pow(1 - t, 1.1); shell.push({ t: 'sph', p: [Math.cos(a) * q, 0.14 + t * 0.34, Math.sin(a) * q], r: 0.15 * (1 - t) + 0.02, c: '#fff0dc', c2: '#ff8aa8', y0: 0.1, y1: 0.45, k: 0.03, ro: 0.22 }); } R.rock = sculpt(shell, { n: 46 });
      R.s1 = fuse([br(21, 3, 0.32, '#ff7a4a', '#ffe28a', 1.2)]);
      const star = []; for (let i = 0; i < 5; i++) star.push({ t: 'cap', a: [0, 0.02, 0], b: [Math.cos(i * 1.2566) * 0.11, 0.012, Math.sin(i * 1.2566) * 0.11], r1: 0.035, r2: 0.012, c: '#ff6a5a', k: 0.03, g: 0.2 }); R.s2 = sculpt(star, { n: 30 });
      R.s3 = fuse([0, 1, 2, 3, 4, 5].map(i => tube([[0, 0, 0], [Math.cos(i) * 0.04, 0.12, Math.sin(i) * 0.04], [Math.cos(i * 1.1) * 0.1, 0.22, Math.sin(i * 1.1) * 0.1]], 0.014, 0.008, { c: '#2a7a90', c2: '#5adfd0', g: 0.05, g2: 0.9, seg: 7 })));
    } else if (theme === 'aurora') {
      const pine = (H, L) => { const P = [{ t: 'cap', a: [0, -0.05, 0], b: [0, H * 0.3, 0], r1: 0.09, r2: 0.07, c: '#4a3a5a' }]; for (let i = 0; i < L; i++) { const t = i / L, w = 0.44 * (1 - t * 0.78) * H; P.push({ t: 'cyl', p: [0, H * (0.3 + t * 0.62), 0], r: w * 0.52, h: H * 0.13, taper: -w * 0.42 / (H * 0.13), c: '#1f6a80', c2: '#f4fbff', y0: H * (0.21 + t * 0.62), y1: H * (0.33 + t * 0.62), k: 0.05, ro: 0.6, e: 0.02 }); } return sculpt(P, { n: 60, disp: (x, y, z) => y > H * 0.2 ? Math.cos(Math.atan2(z, x) * 9 + y * 5) * 0.018 : 0 }); };
      R.tree = pine(1.45, 4);
      const ice = (list) => fuse(list.map(([x, z, h, r, rx, rz]) => part(crystal(h, r, 6, 0.4), { p: [x, -0.05, z], r: [rx, h * 7, rz], c: '#2f6ad0', c2: '#c8fbff', g: 0.18, g2: 1.1, ro: 0.08, me: 0.1 })));
      R.big = ice([[0, 0, 2.1, 0.3, 0, 0.06], [0.34, 0.1, 1.4, 0.21, 0.1, -0.32], [-0.33, 0.05, 1.5, 0.2, 0.05, 0.3], [0.05, 0.36, 1.1, 0.17, 0.4, 0], [-0.1, -0.34, 1.2, 0.18, -0.35, 0.1], [0.4, 0.4, 0.7, 0.12, 0.5, -0.5]]);
      R.rock = fuse([sculpt([{ t: 'ell', p: [0, 0.1, 0], r: [0.38, 0.26, 0.32], c: '#5a78c0', c2: '#ffffff', y0: 0.16, y1: 0.3, ro: 0.8 }], { n: 32, disp: (x, y, z) => noise3(x * 6, y * 6, z * 6) * 0.04 }), ice([[0.2, 0.1, 0.55, 0.08, 0.1, -0.4], [-0.15, 0.1, 0.45, 0.07, 0.3, 0.3]])]);
      R.s1 = ice([[0, 0, 0.26, 0.035, 0.1, 0.1], [0.05, 0.02, 0.18, 0.028, 0.2, -0.4], [-0.05, 0, 0.15, 0.025, 0, 0.5]]);
      R.s2 = sculpt([{ t: 'ell', p: [0, 0, 0], r: [0.16, 0.07, 0.12], c: '#eaf5ff', ro: 0.7 }], { n: 16 });
      R.s3 = fuse([tube([[0, 0, 0], [0.01, 0.14, 0]], 0.008, 0.006, { c: '#7ab0e0', seg: 4 }), ...[0, 1, 2, 3, 4, 5].map(i => part(S.oct, { p: [0.01 + Math.cos(i * 1.047) * 0.04, 0.15, Math.sin(i * 1.047) * 0.04], s: [0.034, 0.012, 0.012], r: [0, -i * 1.047, 0], c: '#b8a0ff', g: 1.4 }))]);
    } else {
      const spike = l => fuse(l.map(([x, z, h, r, rx, rz]) => part(crystal(h, r, 5, 0.5), { p: [x, -0.08, z], r: [rx, h * 5, rz], c: '#ff5a1a', c2: '#2a1830', g: 1.5, g2: 0, ro: 0.2, me: 0.4 })));
      R.tree = spike([[0, 0, 1.5, 0.2, 0, 0.1], [0.24, 0.1, 1.0, 0.15, 0.15, -0.35], [-0.24, 0, 0.85, 0.14, 0, 0.42], [0, 0.26, 0.7, 0.12, 0.5, 0]]);
      const vol = sculpt([{ t: 'cyl', p: [0, 0.6, 0], r: 0.6, h: 0.75, taper: -0.42, c: '#ff5a1a', c2: '#3a2438', y0: -0.1, y1: 0.5, g: 0.6, g2: 0, ro: 0.8, e: 0.1 }, { t: 'sph', p: [0, 1.42, 0], r: 0.26, op: '-', k: 0.1 }], { n: 58, disp: (x, y, z) => fbm3(x * 4, y * 3, z * 4) * 0.12 }); R.big = fuse([vol, part(S.sph, { p: [0, 1.12, 0], s: [0.25, 0.1, 0.25], c: '#ffb02a', g: 4 }), ...[0.4, 2.3, 4.4].map(a => tube([[Math.cos(a) * 0.24, 1.3, Math.sin(a) * 0.24], [Math.cos(a) * 0.42, 0.95, Math.sin(a) * 0.42], [Math.cos(a + 0.15) * 0.66, 0.45, Math.sin(a + 0.15) * 0.66], [Math.cos(a) * 0.95, 0.0, Math.sin(a) * 0.95]], 0.05, 0.09, { c: '#ff6a10', g: 3, seg: 14 }))]);
      R.rock = sculpt([{ t: 'ell', p: [0, 0.14, 0], r: [0.4, 0.3, 0.34], c: '#ff5a14', c2: '#33203a', y0: 0.0, y1: 0.2, g: 1.8, g2: 0, ro: 0.7 }], { n: 38, disp: (x, y, z) => fbm3(x * 5, y * 5, z * 5) * 0.12 });
      R.s1 = spike([[0, 0, 0.26, 0.04, 0.1, 0.1], [0.05, 0.02, 0.17, 0.03, 0.2, -0.5]]);
      R.s2 = sculpt([{ t: 'ell', p: [0, 0.01, 0], r: [0.1, 0.06, 0.08], c: '#2e1c30', ro: 0.6 }], { n: 16, disp: (x, y, z) => noise3(x * 20, y * 20, z * 20) * 0.02 });
      R.s3 = fuse([tube([[0, 0, 0], [0.02, 0.14, 0]], 0.01, 0.006, { c: '#5a2a3a', seg: 4 }), ...[0, 1, 2, 3, 4].map(i => part(leaf({ len: 0.09, w: 0.028, bend: 0.8, c: '#ff4a1a', c2: '#ffd24a', g: 1.6 }), { p: [0.02, 0.13, 0], r: [0.7, i * 1.256, 0] }))]);
    }
    return R;
  });
}

/* ---------- 关卡世界 ---------- */
export class World {
  constructor(stage, level, sim) {
    this.stage = stage; this.level = level; this.T = THEMES[level.theme]; this.g = new THREE.Group(); stage.scene.add(this.g); this.kill = []; this.sim = sim; this.th = level.theme;
    this.pond = [cx(level.pond[0]), cz(level.pond[1])]; const L = Math.hypot(...this.pond) || 1;
    // 瀑布朝最近的岛边流
    const ex = Math.abs(this.pond[0]) / (COLS / 2), ez = Math.abs(this.pond[1]) / (ROWS / 2); this.fd = ex > ez ? [Math.sign(this.pond[0]), this.pond[1] / L * 0.3] : [this.pond[0] / L * 0.3, Math.sign(this.pond[1])];
    this.pathTex(); this.cellTex(); this.terrain(); this.water(); this.grass(); this.scatter(level); this.portals(); this.dais(); this.motes();
  }
  add(m, sh = true) { m.castShadow = sh; m.receiveShadow = sh; this.g.add(m); this.kill.push(m); return m; }
  pathDist(x, z) { let b = 1e9, al = 0; for (const p of this.sim.paths) for (let i = 1; i < p.pts.length; i++) { const [ax, az] = p.pts[i - 1], [bx, bz] = p.pts[i], ux = bx - ax, uz = bz - az, t = Math.min(1, Math.max(0, ((x - ax) * ux + (z - az) * uz) / (ux * ux + uz * uz || 1))), d = Math.hypot(x - ax - ux * t, z - az - uz * t); if (d < b) { b = d; al = p.acc[i - 1] + (p.acc[i] - p.acc[i - 1]) * t; } } return [b, al]; }
  pathTex() {
    const W = 360, H = 260, a = new Float32Array(W * H * 4); for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) { const [d, l] = this.pathDist(((i + 0.5) / W - 0.5) * SX, ((j + 0.5) / H - 0.5) * SZ), k = (j * W + i) * 4; a[k] = d; a[k + 1] = l; }
    this.pt = { W, H, a }; const t = this.ptex = new THREE.DataTexture(a, W, H, THREE.RGBAFormat, THREE.FloatType); t.magFilter = t.minFilter = THREE.LinearFilter; t.needsUpdate = true;
  }
  pd(x, z) { const { W, H, a } = this.pt, i = Math.floor((x / SX + 0.5) * W), j = Math.floor((z / SZ + 0.5) * H); return i < 0 || j < 0 || i >= W || j >= H ? 9 : a[(j * W + i) * 4]; }
  cellTex() { this.cd = new Uint8Array(COLS * ROWS * 4); this.ctex = new THREE.DataTexture(this.cd, COLS, ROWS, THREE.RGBAFormat); this.ctex.magFilter = this.ctex.minFilter = THREE.NearestFilter; this.syncCells(); }
  syncCells() { for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) { const k = (r * COLS + c) * 4, key = c + ',' + r; this.cd[k] = this.sim.canBuild(c, r) ? 255 : 0; this.cd[k + 1] = this.sim.ley.has(key) ? 255 : 0; this.cd[k + 2] = this.sim.byCell.has(key) ? 255 : 0; this.cd[k + 3] = 255; } this.ctex.needsUpdate = true; }
  outline(a) { const A = COLS / 2 + 1.05, B = ROWS / 2 + 0.95, n = 4, c = Math.abs(Math.cos(a)), s = Math.abs(Math.sin(a)); return Math.pow(Math.pow(c / A, n) + Math.pow(s / B, n), -1 / n) * (1 + noise3(Math.cos(a) * 2.2 + 5, Math.sin(a) * 2.2, 3) * 0.045 + noise3(Math.cos(a) * 7, Math.sin(a) * 7, 8) * 0.018); }
  stream(x, z) { const dx = x - this.pond[0], dz = z - this.pond[1], t = Math.max(0, dx * this.fd[0] + dz * this.fd[1]) / (this.fd[0] ** 2 + this.fd[1] ** 2), d = Math.hypot(dx - this.fd[0] * t, dz - this.fd[1] * t); return Math.min(Math.hypot(dx, dz) - 0.62, d - 0.27); }
  height(x, z) { const p = this.pd(x, z), out = Math.max(Math.abs(x) - COLS / 2, Math.abs(z) - ROWS / 2); return noise3(x * 0.6, 1, z * 0.6) * 0.03 - 0.10 * (1 - sst(0.34, 0.54, p)) - 0.24 * (1 - sst(-0.12, 0.16, this.stream(x, z))) + sst(0, 0.9, out) * (noise3(x * 0.9, 4, z * 0.9) * 0.22 + 0.05) * sst(0.4, 0.9, p); }
  terrain() {
    const A = 420, RT = 96, RU = 44, P = [], I = [];
    for (let i = 0; i <= RT + RU; i++) for (let j = 0; j < A; j++) {
      const a = j / A * Math.PI * 2, R = this.outline(a), ca = Math.cos(a), sa = Math.sin(a);
      if (i <= RT) { const t = Math.pow(i / RT, 0.85), r = R * t, x = ca * r, z = sa * r; P.push(x, this.height(x, z) - Math.pow(sst(0.9, 1, t), 2) * 0.16, z); }
      else { const s = (i - RT) / RU, dp = 6.2, y0 = -Math.pow(s, 0.8) * dp, w = Math.pow(1 - Math.pow(s, 1.15), 0.75), n = fbm3(ca * 2.2 + 3, y0 * 0.55, sa * 2.2) * 1.5 + noise3(ca * 7, y0 * 1.6, sa * 7) * 0.35, k = sst(0, 0.12, s), r = Math.max(0, R * w * (1 + n * 0.30 * k) + Math.sin(y0 * 5) * 0.06 * k); P.push(ca * r, y0 - 0.16 - Math.max(0, n) * s * 1.4, sa * r); }
    }
    for (let i = 0; i < RT + RU; i++) for (let j = 0; j < A; j++) { const a = i * A + j, b = i * A + (j + 1) % A, c = a + A, d = b + A; I.push(a, b, c, b, d, c); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); this.U = {}; this.ground = this.add(new THREE.Mesh(g, groundMat(this.T, this.ptex, this.ctex, this.U)));
    // 岛底悬挂的晶体 + 远处小浮岛
    const r = rng(5), cr = []; for (let i = 0; i < 26; i++) { const a = r() * 6.28, q = this.outline(a) * (0.35 + r() * 0.55), h = 0.8 + r() * 1.6; cr.push(part(crystal(h, 0.12 + r() * 0.12, 6), { p: [Math.cos(a) * q, -1.6 - (1 - q / 8) * 4 - r(), Math.sin(a) * q], r: [Math.PI + (r() - 0.5) * 0.7, 0, (r() - 0.5) * 0.7], c: this.T.ra, c2: this.T.vein, g: 0.2, g2: 2.4, ro: 0.12 })); }
    this.mat = clay({ rim: this.T.hor, rimK: 0.3, glow: 0.8, sss: 0.05 }); this.add(new THREE.Mesh(fuse(cr), this.mat), false);
    const isl = sculpt([{ t: 'ell', p: [0, 0, 0], r: [1.1, 0.28, 1], c: this.T.ra, c2: this.T.gb, y0: 0.02, y1: 0.16, ro: 0.9 }, { t: 'cap', a: [0, -0.1, 0], b: [0.1, -1.2, 0], r1: 0.7, r2: 0.12, c: this.T.ra, k: 0.3 }], { n: 40, disp: (x, y, z) => fbm3(x * 3, y * 3, z * 3) * 0.16 }), pr = props(this.th);
    const far = fuse([isl, part(pr.tree, { p: [0.1, 0.15, 0], s: 0.8 }), part(pr.rock, { p: [-0.6, 0.12, 0.3], s: 0.7 })]); this.far = []; for (const [x, y, z, s] of [[-17, 1.5, -16, 1.9], [15, 3.5, -22, 2.4], [-26, 5, -34, 3.6], [22, -3, -9, 1.3], [-13.5, -4, 5, 1.1], [30, 6, -45, 4], [2, 5, -40, 2.6]]) { const m = this.add(new THREE.Mesh(far, this.mat), false); m.position.set(x, y, z); m.scale.setScalar(s); m.rotation.y = x; m.userData = { y, p: x }; this.far.push(m); }
  }
  water() {
    const P = [], uv = [], I = [], [px, pz] = this.pond, [dx, dz] = this.fd, l = Math.hypot(dx, dz), ux = dx / l, uz = dz / l, D = []; let e = 0; while (e < 9 && Math.hypot(px + ux * e, pz + uz * e) < this.outline(Math.atan2(pz + uz * e, px + ux * e))) e += 0.05;
    for (let i = 0; i <= 12; i++) D.push([i / 12 * (e + 0.05), -0.1]); for (let i = 1; i <= 26; i++) { const t = i / 26; D.push([e + 0.05 + Math.sqrt(t) * 0.75, -0.12 - t * t * 10.5 - t * 0.4]); }
    let len = 0; D.forEach(([d, y], i) => { if (i) len += Math.hypot(d - D[i - 1][0], y - D[i - 1][1]); const w = 0.3 + (i > 12 ? (i - 12) / 26 * 0.25 : 0); for (const s of [-1, -0.33, 0.33, 1]) { P.push(px + ux * d - uz * s * w, y + (i > 12 ? (1 - s * s) * 0.06 : 0), pz + uz * d + ux * s * w); uv.push(s * 0.5 + 0.5, len); } }); for (let i = 0; i < D.length - 1; i++) for (let j = 0; j < 3; j++) { const a = i * 4 + j; I.push(a, a + 4, a + 1, a + 1, a + 4, a + 5); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(I);
    const mk = (geo, fall) => { const m = new THREE.Mesh(geo, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: { uTime: G.time, c: { value: V(this.T.water, this.T.waterG) }, h: { value: V(this.T.hor) }, uFall: { value: fall } }, vertexShader: 'varying vec2 vUv; varying vec3 vP; void main(){ vUv=uv; vP=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
      fragmentShader: `varying vec2 vUv; varying vec3 vP; uniform float uTime,uFall; uniform vec3 c,h; ${NOISE} void main(){ float a,f; if(uFall>.5){ f=vn(vec2(vUv.x*9.,vUv.y*1.6-uTime*3.2))*.6+vn(vec2(vUv.x*22.,vUv.y*3.-uTime*5.))*.4; float e=smoothstep(0.,.16,vUv.x)*smoothstep(1.,.84,vUv.x); float dn=smoothstep(-.3,-9.5,vP.y); a=e*mix(.82,.0,dn*dn); vec3 k=mix(c*.5,vec3(1.)*max(c.r,1.),smoothstep(.55,.85,f))+c*.25; gl_FragColor=vec4(k,a*(.6+.4*f)); }
        else { vec2 p=vP.xz; f=vn(p*5.+uTime*.6)+vn(p*7.-uTime*.5); float s=pow(1.-abs(f-1.),14.); vec3 k=mix(c*.32,h*.6+c*.3,.35)+c*s*1.3; gl_FragColor=vec4(k,.86); } }` })); m.renderOrder = 2; this.add(m, false); return m; };
    mk(g, 1); const po = new THREE.CircleGeometry(0.72, 40).rotateX(-Math.PI / 2); po.translate(px, -0.09, pz); mk(po, 0); this.fallTop = [px + ux * (e + 0.5), pz + uz * (e + 0.5)];
  }
  grass() {
    const r = rng(77), N = Math.round(52000 * this.T.dens), off = [], sc = []; let k = 0, tries = 0;
    while (k < N && tries++ < N * 4) { const a = r() * 6.2832, R = this.outline(a) * Math.sqrt(r()) * 0.985, x = Math.cos(a) * R, z = Math.sin(a) * R, p = this.pd(x, z); if (p < 0.5 || this.stream(x, z) < 0.05) continue; const cl = noise3(x * 1.4, 7, z * 1.4); if (this.T.dens < 0.9 && cl < 0.05) continue; off.push(x, this.height(x, z) - 0.01, z); const s = (0.55 + r() * 0.6) * (0.75 + cl * 0.55) * sst(0.46, 0.8, p) * this.T.blade; sc.push(s, r() * 6.28, r(), r()); k++; }
    const g = new THREE.InstancedBufferGeometry(), P = [], I = []; const seg = 3; for (let i = 0; i <= seg; i++) { const t = i / seg, w = 0.017 * (1 - t * t); if (i < seg) P.push(-w, t, 0, w, t, 0); else P.push(0, 1, 0); } for (let i = 0; i < seg - 1; i++) { const a = i * 2; I.push(a, a + 1, a + 2, a + 2, a + 1, a + 3); } I.push(seg * 2 - 2, seg * 2 - 1, seg * 2);
    g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(P.map((_, i) => i % 3 === 1 ? 1 : 0), 3)); g.setIndex(I); g.setAttribute('aO', new THREE.InstancedBufferAttribute(new Float32Array(off), 3)); g.setAttribute('aS', new THREE.InstancedBufferAttribute(new Float32Array(sc), 4)); g.instanceCount = k;
    const m = new THREE.MeshStandardMaterial({ roughness: 0.75, side: THREE.DoubleSide, envMapIntensity: 0.4 }), U = this.gU = { uTime: G.time, tCell: { value: this.ctex }, c1: { value: V(this.T.grass[0]) }, c2: { value: V(this.T.grass[1]) }, c3: { value: V(this.T.tuft) }, uB: { value: [0, 1, 2, 3].map(() => new THREE.Vector4(0, 0, 0, 0)) }, uGl: { value: this.th === 'ember' ? 0.5 : 0.1 } };
    m.onBeforeCompile = s => { Object.assign(s.uniforms, U);
      s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\nattribute vec3 aO; attribute vec4 aS; varying float vT; varying float vR; varying float vH; uniform float uTime; uniform sampler2D tCell; uniform vec4 uB[4]; ${NOISE}`).replace('#include <beginnormal_vertex>', 'vec3 objectNormal=normalize(vec3(sin(aS.y)*.35,1.,cos(aS.y)*.35));')
        .replace('#include <begin_vertex>', `float t=position.y; vT=t; vR=aS.z; vH=smoothstep(.48,.78,vn(aO.xz*.42+7.)+(aS.w-.5)*.22); vec2 cl=aO.xz+vec2(${COLS / 2}.,${ROWS / 2}); float oc=0.; if(cl.x>0.&&cl.y>0.&&cl.x<${COLS}.&&cl.y<${ROWS}.) oc=texture2D(tCell,(floor(cl)+.5)/vec2(${COLS}.,${ROWS}.)).b*smoothstep(.56,.4,max(abs(fract(cl.x)-.5),abs(fract(cl.y)-.5)));
          float hh=.24*aS.x*(1.-oc*.85); vec2 fc=vec2(cos(aS.y),sin(aS.y)); float w=vn(aO.xz*.55+vec2(uTime*.9,uTime*.35))*1.1-.35+sin(uTime*2.6+aS.w*6.3+aO.x)*.10; vec2 lean=vec2(.8,.35)*w+vec2(-fc.y,fc.x)*(aS.z-.3)*.55;
          for(int i=0;i<4;i++){ vec4 b=uB[i]; if(b.w<=0.) continue; vec2 d=aO.xz-b.xy; float l=length(d)+.01; lean+=d/l*exp(-sq((l-b.z)*2.6))*b.w*2.2; }
          vec3 transformed=aO+vec3(fc.x*position.x*(1.+aS.w),t*hh*(1.-min(.6,dot(lean,lean)*.12)*t),fc.y*position.x*(1.+aS.w)); transformed.xz+=lean*t*t*hh;`);
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vT,vR,vH; uniform vec3 c1,c2,c3; uniform float uGl;').replace('#include <color_fragment>', 'diffuseColor.rgb=mix(c1*.5,mix(mix(c1,c2,.35+.65*vR),c3*(.75+.4*vR),vH),vT);').replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance+=diffuseColor.rgb*uGl*vT*vT*2.+c3*vH*vT*vT*vT*.22;').replace('#include <normal_fragment_begin>', 'float faceDirection=1.; vec3 normal=normalize(vNormal); vec3 nonPerturbedNormal=normal;'); };
    m.customProgramCacheKey = () => 'grass'; const me = this.add(new THREE.Mesh(g, m), false); me.receiveShadow = true; me.frustumCulled = false;
  }
  blast(x, z, k = 1, r = 4, dur = 0.9) { (this.bl ||= []).push({ x, z, k, r, dur, t: 0 }); if (this.bl.length > 4) this.bl.shift(); }
  scatter(level) {
    const pr = props(this.th), r = rng(31), o = new THREE.Object3D(), put = (geo, list, sh = true) => { const m = new THREE.InstancedMesh(geo, this.mat, list.length); list.forEach(([x, z, s, ry, y], i) => { o.position.set(x, y ?? this.height(x, z), z); o.rotation.set(0, ry, 0); o.scale.setScalar(s); o.updateMatrix(); m.setMatrixAt(i, o.matrix); }); m.frustumCulled = false; this.add(m, sh); };
    for (const k of ['tree', 'big', 'rock']) { const l = level.props.filter(p => p[2] === k).map(([c, w]) => [cx(c), cz(w), (k === 'big' ? 1.05 : 0.95) + r() * 0.15, r() * 6]);
      if (k !== 'big') for (let i = 0; i < (k === 'tree' ? 9 : 8); i++) { const a = r() * 6.28, R = this.outline(a) * 0.945, x = Math.cos(a) * R, z = Math.sin(a) * R; if (this.pd(x, z) > 0.9 && this.stream(x, z) > 0.45 && (Math.abs(x) > COLS / 2 || Math.abs(z) > ROWS / 2) && (z < 3.8 || k === 'rock')) l.push([x, z, 0.5 + r() * 0.35, r() * 6]); }
      if (l.length) put(pr[k], l); }
    for (const [k, n] of [['s1', 34], ['s2', 54], ['s3', 46]]) { const l = []; let t = 0; while (l.length < n && t++ < 900) { const a = r() * 6.28, R = this.outline(a) * Math.sqrt(r()) * 0.97, x = Math.cos(a) * R, z = Math.sin(a) * R, p = this.pd(x, z); if (p < 0.52 || this.stream(x, z) < 0.1) continue; const gx = Math.abs(((x + COLS / 2) % 1 + 1) % 1 - 0.5), gz = Math.abs(((z + ROWS / 2) % 1 + 1) % 1 - 0.5); if (Math.max(gx, gz) < 0.4 && p > 0.62 && Math.abs(x) < COLS / 2 && Math.abs(z) < ROWS / 2) continue; l.push([x, z, 0.7 + r() * 0.6, r() * 6]); } put(pr[k], l); }
  }
  portals() {
    this.ports = this.sim.paths.map(p => {
      const [x, z] = p.pts[0], a = Math.atan2(p.pts[1][0] - x, p.pts[1][1] - z), g = new THREE.Group(); g.position.set(x - Math.sin(a) * 0.1, 0.62, z - Math.cos(a) * 0.1); g.rotation.y = a * 0.52; const st = []; for (let i = 0; i < 11; i++) { const t = i / 11 * 6.283; st.push(part(S.oct, { p: [Math.cos(t) * 0.66, Math.sin(t) * 0.66, 0], r: [i, 0, t], s: [0.17, 0.1, 0.12], c: '#2a1c44', c2: '#6a4ab0', ro: 0.35, flat: true }), part(S.oct, { p: [Math.cos(t + 0.28) * 0.67, Math.sin(t + 0.28) * 0.67, 0.02], s: 0.045, c: '#c06aff', g: 3, flat: true })); }
      const ring = new THREE.Mesh(fuse(st), this.mat); ring.castShadow = true; const disc = new THREE.Mesh(new THREE.CircleGeometry(0.64, 48), new THREE.ShaderMaterial({ transparent: true, side: THREE.DoubleSide, depthWrite: false, uniforms: { uTime: G.time, uO: { value: 0 } }, vertexShader: 'varying vec2 vUv; void main(){ vUv=uv*2.-1.; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }', fragmentShader: `varying vec2 vUv; uniform float uTime,uO; ${NOISE} void main(){ float r=length(vUv),a=atan(vUv.y,vUv.x); float s=fbm(vec2(a*1.27+log(r+.05)*2.4+uTime*.7,r*3.-uTime*.5)); float arms=pow(.5+.5*sin(a*3.+log(r+.03)*5.+uTime*2.5),3.); vec3 c=mix(vec3(.02,.0,.06),vec3(.5,.12,1.),s*r*1.3)+vec3(1.,.45,1.)*arms*r*r*(.6+uO*2.)+vec3(.9,.5,1.)*pow(r,9.)*2.2; gl_FragColor=vec4(c,smoothstep(1.,.92,r)*.97); }` })); disc.renderOrder = 3; g.add(ring, disc); this.g.add(g); this.kill.push(ring, disc); return { g, ring, disc, x, z, o: 0 };
    });
  }
  dais() {
    const [c, r] = this.level.hero; this.hx = cx(c); this.hz = cz(r); const g = [sculpt([{ t: 'cyl', p: [0, 0.03, 0], r: 0.6, h: 0.09, c: this.T.pa, c2: this.T.pb, y0: -0.05, y1: 0.12, e: 0.04, ro: 0.6, k: 0 }, { t: 'cyl', p: [0, 0.17, 0], r: 0.46, h: 0.06, c: this.T.pb, e: 0.03, ro: 0.45, k: 0 }, { t: 'tor', p: [0, 0.12, 0], r: 0.53, r2: 0.014, c: this.T.seam, g: 3, k: 0 }], { n: 60, disp: (x, y, z) => noise3(x * 9, y * 9, z * 9) * 0.008 })];
    for (let i = 0; i < 4; i++) { const a = i * 1.5708 + 0.785; g.push(part(crystal(0.42, 0.055, 6), { p: [Math.cos(a) * 0.62, -0.02, Math.sin(a) * 0.62], r: [Math.sin(a) * 0.35, 0, -Math.cos(a) * 0.35], c: this.T.ra, c2: this.T.seam, g: 0.3, g2: 2.6, ro: 0.12 })); } const m = this.add(new THREE.Mesh(fuse(g), this.mat)); m.position.set(this.hx, 0, this.hz);
  }
  motes() {
    const r = rng(9), n = 170, a = new Float32Array(n * 3), b = new Float32Array(n * 4); for (let i = 0; i < n; i++) { a.set([(r() - 0.5) * 19, r() * 3.4 + 0.1, (r() - 0.5) * 13], i * 3); b.set([r() * 6.28, r(), r(), 0.5 + r()], i * 4); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(a, 3)); g.setAttribute('aS', new THREE.BufferAttribute(b, 4)); this.mU = { uTime: G.time, c: { value: V(this.T.fly, 3) }, uF: { value: this.T.fall }, uPx: { value: 1 } };
    const m = this.add(new THREE.Points(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: this.mU, vertexShader: 'attribute vec4 aS; varying float vA; uniform float uTime,uF,uPx; void main(){ vec3 p=position; float t=uTime*(.25+aS.y*.35); if(uF==0.){ p+=vec3(sin(t*1.3+aS.x)*1.1,sin(t*1.9+aS.x*2.)*.45,cos(t+aS.x)*1.1); vA=pow(.5+.5*sin(uTime*(1.+aS.z*2.)+aS.x*3.),3.); } else { p.y=mod(p.y*1.5-uF*uTime*(.35+aS.y*.5),5.)-.1; p.x+=sin(t+aS.x)*.8; p.z+=cos(t*.8+aS.x)*.6; vA=smoothstep(-.1,.4,p.y)*smoothstep(5.,3.4,p.y)*.75; } vec4 v=modelViewMatrix*vec4(p,1.); gl_PointSize=(uF==0.?92.:58.)*aS.w*uPx*18./-v.z*.2; gl_Position=projectionMatrix*v; }', fragmentShader: 'varying float vA; uniform vec3 c; void main(){ float d=length(gl_PointCoord-.5)*2.; float a=exp(-d*d*7.)*vA; gl_FragColor=vec4(c*a,a); }' })), false); m.frustumCulled = false;
  }
  update(dt, t) {
    for (const f of this.far) { f.position.y = f.userData.y + Math.sin(t * 0.35 + f.userData.p) * 0.35; f.rotation.y += dt * 0.02; }
    for (const p of this.ports) { p.ring.rotation.z += dt * (0.25 + p.o * 2); p.o = Math.max(0, p.o - dt * 1.5); p.disc.material.uniforms.uO.value = p.o; p.g.position.y = 0.66 + Math.sin(t * 1.4) * 0.03; p.g.scale.setScalar(1 + p.o * 0.12); }
    this.U.uPulse.value = Math.max(0, this.U.uPulse.value - dt * 1.4); this.mU.uPx.value = this.stage.r.getPixelRatio() * this.stage.h / 900;
    const b = this.gU.uB.value; for (let i = 0; i < 4; i++) { const q = this.bl?.[i]; if (!q) { b[i].w = 0; continue; } q.t += dt; const k = q.t / q.dur; b[i].set(q.x, q.z, k * q.r, Math.max(0, 1 - k) * q.k); }
    if (this.bl) this.bl = this.bl.filter(q => q.t < q.dur);
  }
  dispose() { this.stage.scene.remove(this.g); for (const m of this.kill) { if (!Object.values(PC).some(p => Object.values(p).includes(m.geometry))) m.geometry.dispose(); m.material.dispose(); } this.ptex.dispose(); this.ctex.dispose(); }
}

// 舞台：渲染器、HDR 泛光、最终调色（色散/冲击波扭曲/移轴/暗角）、镜头
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { G, NOISE } from './material.js';

const FINAL = {
  uniforms: { tDiffuse: { value: null }, uTime: G.time, uAsp: { value: 1.6 }, uWave: { value: [0, 1, 2, 3].map(() => new THREE.Vector4(0, 0, 0, 0)) }, uCA: { value: 0 }, uHurt: { value: 0 }, uStill: G.still, uShadow: { value: new THREE.Color('#1a1030') }, uHi: { value: new THREE.Color('#fff2dd') }, uExp: { value: 1 }, uTilt: { value: 1 }, uFade: { value: 1 }, uFlash: { value: new THREE.Color(0, 0, 0) }, uRes: { value: new THREE.Vector2(1, 1) } },
  vertexShader: 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }',
  fragmentShader: /* glsl */`varying vec2 vUv; uniform sampler2D tDiffuse; uniform float uTime,uAsp,uCA,uHurt,uStill,uExp,uTilt,uFade; uniform vec4 uWave[4]; uniform vec3 uShadow,uHi,uFlash; uniform vec2 uRes;
  ${NOISE}
  vec3 aces(vec3 c){ const mat3 a=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777); const mat3 b=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602);
    c=a*c; vec3 x=c*(c+.0245786)-.000090537, y=c*(.983729*c+.4329510)+.238081; return clamp(b*(x/y),0.,1.); }
  void main(){ vec2 uv=vUv; float ring=0.;
    for(int i=0;i<4;i++){ vec4 w=uWave[i]; if(w.w<=0.) continue; vec2 d=(uv-w.xy)*vec2(uAsp,1.); float l=length(d)+1e-4, k=exp(-sq((l-w.z)*(16.)))*w.w; uv-=d/l/vec2(uAsp,1.)*k*.045; ring+=k; }
    vec2 c=uv-.5; float r2=dot(c,c); float ca=(.0009+uCA*.0022+ring*.0025)*(.3+r2*5.);
    vec3 col=vec3(texture2D(tDiffuse,uv+c*ca*2.).r,texture2D(tDiffuse,uv).g,texture2D(tDiffuse,uv-c*ca*2.).b);
    float tb=smoothstep(.30,.56,abs(uv.y-.5))*uTilt; if(tb>.01){ vec3 s=col; float n=1.; for(int i=0;i<10;i++){ float a=float(i)*2.4, q=sqrt(float(i)+.5)*tb*1.5; s+=texture2D(tDiffuse,uv+vec2(cos(a),sin(a))*q/uRes*2.2).rgb; n++; } col=s/n; }
    col*=uExp; col+=uFlash;
    if(uStill>0.){ float g=dot(col,vec3(.3,.6,.1)); col=mix(col,vec3(.55,.85,1.35)*g*1.25,uStill*.72); float fr=smoothstep(.12,.42,r2*1.4+fbm(uv*vec2(uAsp,1.)*7.)*.16-.04); col+=vec3(.35,.7,1.)*fr*uStill*(.25+.6*pow(vn(uv*vec2(uAsp,1.)*46.),3.)); }
    col=aces(col*1.12); float l=dot(col,vec3(.299,.587,.114)); col=mix(vec3(l),col,1.14); col=mix(col+uShadow*(1.-l)*.10,col*uHi,l);
    col*=1.-smoothstep(.18,.85,r2*1.5)*.62; col=mix(col,vec3(.9,.06,.16)*(.4+l),uHurt*smoothstep(.06,.42,r2));
    col=pow(max(col,0.),vec3(1./2.2)); col+=(h21(uv*uRes+fract(uTime)*91.)-.5)*.018; gl_FragColor=vec4(col*uFade,1.); }`,
};
export class Stage {
  constructor(canvas) {
    const r = this.r = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: true, powerPreference: 'high-performance' });
    r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFShadowMap; r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = 1.25; r.setClearColor(0, 0);
    this.scene = new THREE.Scene(); this.cam = new THREE.PerspectiveCamera(30, 1.6, 0.5, 400);
    this.rt = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: 4 });
    this.comp = new EffectComposer(r, this.rt); this.comp.addPass(new RenderPass(this.scene, this.cam));
    this.bloom = new UnrealBloomPass(new THREE.Vector2(4, 4), 0.30, 0.55, 1.15); this.comp.addPass(this.bloom);
    this.fin = new ShaderPass(FINAL); this.comp.addPass(this.fin); this.u = this.fin.uniforms;
    this.waves = [0, 1, 2, 3].map(() => ({ t: 9, dur: 1, k: 0, p: new THREE.Vector3() })); this.wi = 0;
    // 镜头：目标值 + 平滑值
    this.want = { yaw: 0, pitch: 0.95, dist: 26, x: 0, y: 0, z: 0 }; this.now = { yaw: 0.6, pitch: 0.2, dist: 40, x: 0, y: 2, z: 0 }; this.lag = 2.2;
    this.shake = 0; this.punch = 0; this.mouse = { x: 0, y: 0 }; this.quality = 2;
    addEventListener('resize', () => this.resize()); this.resize();
    // 灯
    const sun = this.sun = new THREE.DirectionalLight('#fff', 2.6); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, { left: -10.5, right: 10.5, top: 8.5, bottom: -8.5, near: 1, far: 40 }); sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.03; sun.shadow.radius = 3;
    sun.position.set(-7, 13, 5); this.scene.add(sun, sun.target); this.hemi = new THREE.HemisphereLight('#aac4ff', '#334', 1.1); this.scene.add(this.hemi);
    this.back = new THREE.DirectionalLight('#8fa', 1.1); this.back.position.set(5, 5, -12); this.scene.add(this.back);
  }
  setQuality(q) { this.quality = q; this.bloom.enabled = q > 0; this.u.uTilt.value = q > 1 ? 1 : 0; const s = q > 1 ? 4 : q > 0 ? 2 : 0; for (const t of [this.comp.renderTarget1, this.comp.renderTarget2]) { t.samples = s; t.dispose(); } this.sun.shadow.mapSize.setScalar(q > 1 ? 2048 : 1024); this.sun.shadow.map?.dispose(); this.sun.shadow.map = null; this.resize(); }
  resize() {
    const w = innerWidth || 1280, h = innerHeight || 720, pr = Math.min(devicePixelRatio || 1, this.quality > 1 ? 2 : this.quality > 0 ? 1.25 : 0.85);
    this.w = w; this.h = h; this.r.setPixelRatio(pr); this.r.setSize(w, h, false); this.comp.setPixelRatio(pr); this.comp.setSize(w, h); this.cam.aspect = w / h; this.cam.updateProjectionMatrix(); this.u.uAsp.value = w / h; this.u.uRes.value.set(w * pr, h * pr);
  }
  /** 让整块棋盘恰好放进画面所需的距离 */
  fitDist() { const v = Math.tan(this.cam.fov * Math.PI / 360), a = this.w / this.h; return Math.max(8.5 / (v * a) + 2.2, 5.5 / v + 0.6); }
  wave(x, y, z, k = 1, dur = 0.7) { const w = this.waves[this.wi++ % 4]; w.t = 0; w.k = k; w.dur = dur; w.p.set(x, y, z); }
  render(dt, rdt) {
    const n = this.now, w = this.want, k = 1 - Math.exp(-this.lag * rdt); for (const i in w) n[i] += (w[i] - n[i]) * k;
    this.shake = Math.max(0, this.shake - rdt * 2.2); this.punch *= Math.exp(-rdt * 6);
    const s = Math.min(1, this.shake) ** 2 * 0.5, t = performance.now() / 1000, yaw = n.yaw + this.mouse.x * 0.035, pit = n.pitch - this.mouse.y * 0.02, d = n.dist * (1 - this.punch * 0.05);
    const sx = (Math.sin(t * 47) + Math.sin(t * 31)) * s * 0.4, sy = (Math.sin(t * 41 + 2) + Math.sin(t * 53)) * s * 0.4;
    this.cam.position.set(n.x + Math.sin(yaw) * Math.cos(pit) * d + sx, n.y + Math.sin(pit) * d + sy, n.z + Math.cos(yaw) * Math.cos(pit) * d); this.cam.lookAt(n.x + sx * 0.6, n.y + sy * 0.6, n.z);
    this.cam.updateMatrixWorld(); const v = new THREE.Vector3();
    this.waves.forEach((o, i) => { o.t += rdt; const q = o.t / o.dur, u = this.u.uWave.value[i]; if (q >= 1) { u.w = 0; return; } v.copy(o.p).project(this.cam); u.set(v.x * 0.5 + 0.5, v.y * 0.5 + 0.5, (1 - (1 - q) * (1 - q)) * 0.42 * (0.6 + o.k * 0.5), o.k * (1 - q) * (1 - q)); });
    this.u.uCA.value = Math.min(1, this.shake); this.comp.render(rdt);
  }
  project(x, y, z, out) { this._v = this._v || new THREE.Vector3(); this._v.set(x, y, z).project(this.cam); out.x = (this._v.x * 0.5 + 0.5) * this.w; out.y = (0.5 - this._v.y * 0.5) * this.h; return out; }
}

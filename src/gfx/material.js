// 黏土材质：顶点色 + 顶点级自发光/粗糙/金属 + 菲涅尔描边 + 受击闪白 + 结霜 + 溶解
import * as THREE from 'three';
export const G = { time: { value: 0 }, still: { value: 0 } };
export const NOISE = /* glsl */`
#define sq(x) ((x)*(x))
float h21(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float h31(vec3 p){ p=fract(p*.1031); p+=dot(p,p.zyx+31.32); return fract((p.x+p.y)*p.z); }
float vn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y); }
float vn3(vec3 p){ vec3 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z); }
float fbm(vec2 p){ float a=.5,s=0.; for(int i=0;i<5;i++){ s+=a*vn(p); p=mat2(1.6,1.2,-1.2,1.6)*p; a*=.5; } return s; }
`;
export function clay(o = {}) {
  const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, metalness: 1, side: o.side ?? THREE.DoubleSide, transparent: !!o.opacity, opacity: o.opacity || 1, envMapIntensity: o.env ?? 0.9 });
  const u = m.userData.u = {
    uTime: G.time, uGlow: { value: o.glow ?? 1.6 }, uRim: { value: new THREE.Color(o.rim || '#8fa8ff').multiplyScalar(o.rimK ?? 0.7) }, uRimP: { value: o.rimP ?? 2.6 },
    uFlash: { value: 0 }, uFrost: { value: 0 }, uDis: { value: 0 }, uDisC: { value: new THREE.Color(o.dis || '#ffd27a').multiplyScalar(5) }, uSss: { value: o.sss ?? 0.18 }, uTint: { value: new THREE.Color(1, 1, 1) },
  };
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, u);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec3 aFx; varying vec3 vFx; varying vec3 vOb;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvFx=aFx; vOb=position;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vFx; varying vec3 vOb; uniform float uTime,uGlow,uRimP,uFlash,uFrost,uDis,uSss; uniform vec3 uRim,uDisC,uTint;\n${NOISE}`)
      .replace('#include <color_fragment>', `#include <color_fragment>
        diffuseColor.rgb*=uTint; float dn=0.; if(uDis>0.){ dn=vn3(vOb*9.)*.7+vn3(vOb*22.)*.3; if(dn<uDis) discard; }
        float ice=uFrost*(.45+.55*vn3(vOb*14.)); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.55,.85,1.),ice*.75);`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=mix(vFx.y,.12,uFrost*.7);').replace('#include <metalnessmap_fragment>', 'float metalnessFactor=vFx.z;')
      .replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance+=diffuseColor.rgb*vFx.x*uGlow;')
      .replace('#include <opaque_fragment>', `{ float fr=pow(1.-saturate(abs(dot(normal,normalize(vViewPosition)))),uRimP);
        outgoingLight+=uRim*fr+diffuseColor.rgb*uSss*(.35+.65*fr)+vec3(.3,.7,1.)*uFrost*fr*1.2;
        outgoingLight=mix(outgoingLight,vec3(1.7,1.55,1.4),uFlash*(.35+.65*fr));
        if(uDis>0.) outgoingLight+=uDisC*smoothstep(uDis+.12,uDis,dn);
        ${o.opacity ? 'diffuseColor.a=mix(diffuseColor.a,1.,fr);' : ''} }
        #include <opaque_fragment>`);
  };
  m.customProgramCacheKey = () => 'clay' + (o.opacity ? 1 : 0); return m;
}
export function glow(color, k = 2, o = {}) { return new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(k), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, ...o }); }
/** 柔光球：中心亮、边缘自然消失 */
export function soft(color, k = 1, p = 2.4) { return new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { c: { value: new THREE.Color(color).multiplyScalar(k) }, p: { value: p } }, vertexShader: 'varying vec3 n,v; void main(){ vec4 q=modelViewMatrix*vec4(position,1.); n=normalize(normalMatrix*normal); v=normalize(-q.xyz); gl_Position=projectionMatrix*q; }', fragmentShader: 'varying vec3 n,v; uniform vec3 c; uniform float p; void main(){ gl_FragColor=vec4(c*pow(max(dot(normalize(n),normalize(v)),0.),p),1.); }' }); }

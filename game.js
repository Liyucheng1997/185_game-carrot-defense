(()=>{var Xf=0,Dh=1,qf=2;var Os=1,Yf=2,Pr=3,ls=0,gn=1,We=2,Wi=0,ri=1,Ye=2,Nh=3,Uh=4,$f=5;var Bs=100,Zf=101,Jf=102,Kf=103,jf=104,Qf=200,td=201,ed=202,nd=203,Fh=204,Oh=205,id=206,sd=207,rd=208,ad=209,od=210,ld=211,cd=212,hd=213,ud=214,ko=0,Ho=1,Go=2,pr=3,Vo=4,Wo=5,Xo=6,qo=7,Bh=0,fd=1,dd=2,Si=0,zh=1,kh=2,Hh=3,Da=4,Gh=5,Vh=6,Wh=7;var Xh=300,Xi=301,cs=302,Na=303,Ua=304,Yo=1e3,gi=1001,$o=1002,He=1003,bl=1004;var qh=1005;var pn=1006,pd=1007;var zs=1008;var Ln=1009,Yh=1010,$h=1011,Ir=1012,Sl=1013,ai=1014,xn=1015,rn=1016,wl=1017,Tl=1018,ks=1020,Zh=35902,Jh=35899,Kh=1021,jh=1022,Dn=1023,_i=1026,wi=1027,El=1028,Al=1029,hs=1030,Rl=1031;var Cl=1033,Fa=33776,Oa=33777,Ba=33778,za=33779,Pl=35840,Il=35841,Ll=35842,Dl=35843,Nl=36196,Ul=37492,Fl=37496,Ol=37488,Bl=37489,ka=37490,zl=37491,kl=37808,Hl=37809,Gl=37810,Vl=37811,Wl=37812,Xl=37813,ql=37814,Yl=37815,$l=37816,Zl=37817,Jl=37818,Kl=37819,jl=37820,Ql=37821,tc=36492,ec=36494,nc=36495,ic=36283,sc=36284,Ha=36285,rc=36286;var na=2300,Zo=2301,Bo=2302,yh=2303,Mh=2400,bh=2401,Sh=2402;var md=3200;var ac=0,gd=1,qi="",Bn="srgb",ia="srgb-linear",sa="linear",Le="srgb";var zo=7680;var xd=519,_d=512,vd=513,yd=514,Qh=515,Md=516,bd=517,tu=518,eu=519,Sd=35044,nu=35048;var iu="300 es",qn=2e3,mr=2001;function zp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var kp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(kp.Float16Array=Float16Array);function Hp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ra(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function wd(){let i=ra("canvas");return i.style.display="block",i}var of={},gr=null;function su(...i){let t="THREE."+i.shift();gr?gr("log",t,...i):console.log(t,...i)}function Td(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function jt(...i){i=Td(i);let t="THREE."+i.shift();if(gr)gr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Jt(...i){i=Td(i);let t="THREE."+i.shift();if(gr)gr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function xi(...i){let t=i.join(" ");t in of||(of[t]=!0,jt(...i))}function Ed(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Ad={[ko]:ko,[Go]:Xo,[Vo]:Vo,[pr]:Wo,[Ho]:Ho,[Xo]:Go,[qo]:qo,[Wo]:pr},vi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},bn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Yc=Math.PI/180,Jo=180/Math.PI;function Lr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(bn[i&255]+bn[i>>8&255]+bn[i>>16&255]+bn[i>>24&255]+"-"+bn[t&255]+bn[t>>8&255]+"-"+bn[t>>16&15|64]+bn[t>>24&255]+"-"+bn[e&63|128]+bn[e>>8&255]+"-"+bn[e>>16&255]+bn[e>>24&255]+bn[n&255]+bn[n>>8&255]+bn[n>>16&255]+bn[n>>24&255]).toLowerCase()}function ue(i,t,e){return Math.max(t,Math.min(e,i))}function Gp(i,t){return(i%t+t)%t}function $c(i,t,e){return(1-e)*i+e*t}function oc(i){return Math.pow(2,Math.floor(Math.log2(i)))}function ru(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Vp(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=ru(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Wp(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=ru(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var uu=class uu{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ue(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};uu.prototype.isVector2=!0;var et=uu,Cn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[a+0],d=r[a+1],p=r[a+2],_=r[a+3];if(u!==_||l!==f||c!==d||h!==p){let g=l*f+c*d+h*p+u*_;g<0&&(f=-f,d=-d,p=-p,_=-_,g=-g);let m=1-o;if(g<.9995){let v=Math.acos(g),S=Math.sin(v);m=Math.sin(m*v)/S,o=Math.sin(o*v)/S,l=l*m+f*o,c=c*m+d*o,h=h*m+p*o,u=u*m+_*o}else{l=l*m+f*o,c=c*m+d*o,h=h*m+p*o,u=u*m+_*o;let v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],f=r[a+1],d=r[a+2],p=r[a+3];return t[e]=o*p+h*u+l*d-c*f,t[e+1]=l*p+h*f+c*u-o*d,t[e+2]=c*p+h*d+o*f-l*u,t[e+3]=h*p-o*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),f=l(n/2),d=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"YZX":this._x=f*h*u+c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u-f*d*p;break;case"XZY":this._x=f*h*u-c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u+f*d*p;break;default:jt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ue(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},fu=class fu{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(lf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(lf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this.z=ue(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this.z=ue(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Zc.copy(this).projectOnVector(t),this.sub(Zc)}reflect(t){return this.sub(Zc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ue(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};fu.prototype.isVector3=!0;var D=fu,Zc=new D,lf=new Cn,du=class du{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],p=n[8],_=s[0],g=s[3],m=s[6],v=s[1],S=s[4],y=s[7],E=s[2],w=s[5],x=s[8];return r[0]=a*_+o*v+l*E,r[3]=a*g+o*S+l*w,r[6]=a*m+o*y+l*x,r[1]=c*_+h*v+u*E,r[4]=c*g+h*S+u*w,r[7]=c*m+h*y+u*x,r[2]=f*_+d*v+p*E,r[5]=f*g+d*S+p*w,r[8]=f*m+d*y+p*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,f=o*l-h*r,d=c*r-a*l,p=e*u+n*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return t[0]=u*_,t[1]=(s*c-h*n)*_,t[2]=(o*n-s*a)*_,t[3]=f*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-o*e)*_,t[6]=d*_,t[7]=(n*l-c*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return xi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Jc.makeScale(t,e)),this}rotate(t){return xi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Jc.makeRotation(-t)),this}translate(t,e){return xi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Jc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};du.prototype.isMatrix3=!0;var ie=du,Jc=new ie,cf=new ie().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),hf=new ie().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Xp(){let i={enabled:!0,workingColorSpace:ia,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Le&&(s.r=Oi(s.r),s.g=Oi(s.g),s.b=Oi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Le&&(s.r=dr(s.r),s.g=dr(s.g),s.b=dr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===qi?sa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ia]:{primaries:t,whitePoint:n,transfer:sa,toXYZ:cf,fromXYZ:hf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Bn},outputColorSpaceConfig:{drawingBufferColorSpace:Bn}},[Bn]:{primaries:t,whitePoint:n,transfer:Le,toXYZ:cf,fromXYZ:hf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Bn}}}),i}var ye=Xp();function Oi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function dr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Qs,Ko=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Qs===void 0&&(Qs=ra("canvas")),Qs.width=t.width,Qs.height=t.height;let s=Qs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Qs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ra("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Oi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Oi(e[n]/255)*255):e[n]=Oi(e[n]);return{data:e,width:t.width,height:t.height}}else return jt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},qp=0,xr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:qp++}),this.uuid=Lr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Kc(s[a].image)):r.push(Kc(s[a]))}else r=Kc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Kc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ko.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(jt("Texture: Unable to serialize Texture."),{})}var Yp=0,jc=new D,Pn=class i extends vi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=gi,s=gi,r=pn,a=zs,o=Dn,l=Ln,c=i.DEFAULT_ANISOTROPY,h=qi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Yp++}),this.uuid=Lr(),this.name="",this.source=new xr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new et(0,0),this.repeat=new et(1,1),this.center=new et(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ie,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(jc).x}get height(){return this.source.getSize(jc).y}get depth(){return this.source.getSize(jc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){jt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){jt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Xh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Yo:t.x=t.x-Math.floor(t.x);break;case gi:t.x=t.x<0?0:1;break;case $o:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Yo:t.y=t.y-Math.floor(t.y);break;case gi:t.y=t.y<0?0:1;break;case $o:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Pn.DEFAULT_IMAGE=null;Pn.DEFAULT_MAPPING=Xh;Pn.DEFAULT_ANISOTROPY=1;var pu=class pu{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ue(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],p=l[9],_=l[2],g=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(p+g)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(c+1)/2,y=(d+1)/2,E=(m+1)/2,w=(h+f)/4,x=(u+_)/4,b=(p+g)/4;return S>y&&S>E?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=w/n,r=x/n):y>E?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=w/s,r=b/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=x/r,s=b/r),this.set(n,s,r,e),this}let v=Math.sqrt((g-p)*(g-p)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(g-p)/v,this.y=(u-_)/v,this.z=(f-h)/v,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this.z=ue(this.z,t.z,e.z),this.w=ue(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this.z=ue(this.z,t,e),this.w=ue(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};pu.prototype.isVector4=!0;var Ae=pu,jo=class extends vi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:pn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ae(0,0,t,e),this.scissorTest=!1,this.viewport=new Ae(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Pn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:pn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new xr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ze=class extends jo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},aa=class extends Pn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=He,this.minFilter=He,this.wrapR=gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Qo=class extends Pn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=He,this.minFilter=He,this.wrapR=gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ml=class Ml{constructor(t,e,n,s,r,a,o,l,c,h,u,f,d,p,_,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,f,d,p,_,g)}set(t,e,n,s,r,a,o,l,c,h,u,f,d,p,_,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=p,m[11]=_,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ml().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/tr.setFromMatrixColumn(t,0).length(),r=1/tr.setFromMatrixColumn(t,1).length(),a=1/tr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=a*h,d=a*u,p=o*h,_=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+p*c,e[5]=f-_*c,e[9]=-o*l,e[2]=_-f*c,e[6]=p+d*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,p=c*h,_=c*u;e[0]=f+_*o,e[4]=p*o-d,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-p,e[6]=_+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,p=c*h,_=c*u;e[0]=f-_*o,e[4]=-a*u,e[8]=p+d*o,e[1]=d+p*o,e[5]=a*h,e[9]=_-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*h,d=a*u,p=o*h,_=o*u;e[0]=l*h,e[4]=p*c-d,e[8]=f*c+_,e[1]=l*u,e[5]=_*c+f,e[9]=d*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,d=a*c,p=o*l,_=o*c;e[0]=l*h,e[4]=_-f*u,e[8]=p*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*u+p,e[10]=f-_*u}else if(t.order==="XZY"){let f=a*l,d=a*c,p=o*l,_=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+_,e[5]=a*h,e[9]=d*u-p,e[2]=p*u-d,e[6]=o*h,e[10]=_*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose($p,t,Zp)}lookAt(t,e,n){let s=this.elements;return Fn.subVectors(t,e),Fn.lengthSq()===0&&(Fn.z=1),Fn.normalize(),Ki.crossVectors(n,Fn),Ki.lengthSq()===0&&(Math.abs(n.z)===1?Fn.x+=1e-4:Fn.z+=1e-4,Fn.normalize(),Ki.crossVectors(n,Fn)),Ki.normalize(),oo.crossVectors(Fn,Ki),s[0]=Ki.x,s[4]=oo.x,s[8]=Fn.x,s[1]=Ki.y,s[5]=oo.y,s[9]=Fn.y,s[2]=Ki.z,s[6]=oo.z,s[10]=Fn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],p=n[2],_=n[6],g=n[10],m=n[14],v=n[3],S=n[7],y=n[11],E=n[15],w=s[0],x=s[4],b=s[8],I=s[12],R=s[1],C=s[5],N=s[9],P=s[13],U=s[2],z=s[6],V=s[10],B=s[14],Y=s[3],W=s[7],q=s[11],at=s[15];return r[0]=a*w+o*R+l*U+c*Y,r[4]=a*x+o*C+l*z+c*W,r[8]=a*b+o*N+l*V+c*q,r[12]=a*I+o*P+l*B+c*at,r[1]=h*w+u*R+f*U+d*Y,r[5]=h*x+u*C+f*z+d*W,r[9]=h*b+u*N+f*V+d*q,r[13]=h*I+u*P+f*B+d*at,r[2]=p*w+_*R+g*U+m*Y,r[6]=p*x+_*C+g*z+m*W,r[10]=p*b+_*N+g*V+m*q,r[14]=p*I+_*P+g*B+m*at,r[3]=v*w+S*R+y*U+E*Y,r[7]=v*x+S*C+y*z+E*W,r[11]=v*b+S*N+y*V+E*q,r[15]=v*I+S*P+y*B+E*at,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],p=t[3],_=t[7],g=t[11],m=t[15],v=l*d-c*f,S=o*d-c*u,y=o*f-l*u,E=a*d-c*h,w=a*f-l*h,x=a*u-o*h;return e*(_*v-g*S+m*y)-n*(p*v-g*E+m*w)+s*(p*S-_*E+m*x)-r*(p*y-_*w+g*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],p=t[12],_=t[13],g=t[14],m=t[15],v=e*o-n*a,S=e*l-s*a,y=e*c-r*a,E=n*l-s*o,w=n*c-r*o,x=s*c-r*l,b=h*_-u*p,I=h*g-f*p,R=h*m-d*p,C=u*g-f*_,N=u*m-d*_,P=f*m-d*g,U=v*P-S*N+y*C+E*R-w*I+x*b;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/U;return t[0]=(o*P-l*N+c*C)*z,t[1]=(s*N-n*P-r*C)*z,t[2]=(_*x-g*w+m*E)*z,t[3]=(f*w-u*x-d*E)*z,t[4]=(l*R-a*P-c*I)*z,t[5]=(e*P-s*R+r*I)*z,t[6]=(g*y-p*x-m*S)*z,t[7]=(h*x-f*y+d*S)*z,t[8]=(a*N-o*R+c*b)*z,t[9]=(n*R-e*N-r*b)*z,t[10]=(p*w-_*y+m*v)*z,t[11]=(u*y-h*w-d*v)*z,t[12]=(o*I-a*C-l*b)*z,t[13]=(e*C-n*I+s*b)*z,t[14]=(_*S-p*E-g*v)*z,t[15]=(h*E-u*S+f*v)*z,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,f=r*c,d=r*h,p=r*u,_=a*h,g=a*u,m=o*u,v=l*c,S=l*h,y=l*u,E=n.x,w=n.y,x=n.z;return s[0]=(1-(_+m))*E,s[1]=(d+y)*E,s[2]=(p-S)*E,s[3]=0,s[4]=(d-y)*w,s[5]=(1-(f+m))*w,s[6]=(g+v)*w,s[7]=0,s[8]=(p+S)*x,s[9]=(g-v)*x,s[10]=(1-(f+_))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=tr.set(s[0],s[1],s[2]).length(),o=tr.set(s[4],s[5],s[6]).length(),l=tr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),ti.copy(this);let c=1/a,h=1/o,u=1/l;return ti.elements[0]*=c,ti.elements[1]*=c,ti.elements[2]*=c,ti.elements[4]*=h,ti.elements[5]*=h,ti.elements[6]*=h,ti.elements[8]*=u,ti.elements[9]*=u,ti.elements[10]*=u,e.setFromRotationMatrix(ti),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=qn,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s),p,_;if(l)p=r/(a-r),_=a*r/(a-r);else if(o===qn)p=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===mr)p=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=qn,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s),p,_;if(l)p=1/(a-r),_=a/(a-r);else if(o===qn)p=-2/(a-r),_=-(a+r)/(a-r);else if(o===mr)p=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Ml.prototype.isMatrix4=!0;var Te=Ml,tr=new D,ti=new Te,$p=new D(0,0,0),Zp=new D(1,1,1),Ki=new D,oo=new D,Fn=new D,uf=new Te,ff=new Cn,In=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(ue(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ue(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ue(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ue(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ue(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-ue(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:jt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return uf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(uf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ff.setFromEuler(this),this.setFromQuaternion(ff,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};In.DEFAULT_ORDER="XYZ";var _r=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Jp=0,df=new D,er=new Cn,Li=new Te,lo=new D,Yr=new D,Kp=new D,jp=new Cn,pf=new D(1,0,0),mf=new D(0,1,0),gf=new D(0,0,1),xf={type:"added"},Qp={type:"removed"},nr={type:"childadded",child:null},Qc={type:"childremoved",child:null},th=!0,eh=!0,mn=class i extends vi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Jp++}),this.uuid=Lr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new D,e=new In,n=new Cn,s=new D(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Te},normalMatrix:{value:new ie}}),this.matrix=new Te,this.matrixWorld=new Te,this.matrixAutoUpdate=th,this.matrixWorldAutoUpdate=eh,this.matrixWorldNeedsUpdate=!1,this.layers=new _r,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return er.setFromAxisAngle(t,e),this.quaternion.multiply(er),this}rotateOnWorldAxis(t,e){return er.setFromAxisAngle(t,e),this.quaternion.premultiply(er),this}rotateX(t){return this.rotateOnAxis(pf,t)}rotateY(t){return this.rotateOnAxis(mf,t)}rotateZ(t){return this.rotateOnAxis(gf,t)}translateOnAxis(t,e){return df.copy(t).applyQuaternion(this.quaternion),this.position.add(df.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(pf,t)}translateY(t){return this.translateOnAxis(mf,t)}translateZ(t){return this.translateOnAxis(gf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Li.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?lo.copy(t):lo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Yr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Li.lookAt(Yr,lo,this.up):Li.lookAt(lo,Yr,this.up),this.quaternion.setFromRotationMatrix(Li),s&&(Li.extractRotation(s.matrixWorld),er.setFromRotationMatrix(Li),this.quaternion.premultiply(er.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Jt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(xf),nr.child=t,this.dispatchEvent(nr),nr.child=null):Jt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Qp),Qc.child=t,this.dispatchEvent(Qc),Qc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Li.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Li.multiply(t.parent.matrixWorld)),t.applyMatrix4(Li),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(xf),nr.child=t,this.dispatchEvent(nr),nr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yr,t,Kp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yr,jp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return xi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),th}static set DEFAULT_MATRIX_AUTO_UPDATE(t){xi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),th=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return xi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),eh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){xi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),eh=t}};mn.DEFAULT_UP=new D(0,1,0);var dn=class extends mn{constructor(){super(),this.isGroup=!0,this.type="Group"}},t0={type:"move"},vr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new dn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new dn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new dn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let _ of t.hand.values()){let g=e.getJointPose(_,n),m=this._getHandJoint(c,_);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(t0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new dn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Rd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ei={h:0,s:0,l:0},Ts={h:0,s:0,l:0};function nh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Nt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Bn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ye.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ye.workingColorSpace){return this.r=t,this.g=e,this.b=n,ye.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ye.workingColorSpace){if(t=Gp(t,1),e=ue(e,0,1),n=ue(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=nh(a,r,t+1/3),this.g=nh(a,r,t),this.b=nh(a,r,t-1/3)}return ye.colorSpaceToWorking(this,s),this}setStyle(t,e=Bn){function n(r){r!==void 0&&parseFloat(r)<1&&jt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:jt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);jt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Bn){let n=Rd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):jt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Oi(t.r),this.g=Oi(t.g),this.b=Oi(t.b),this}copyLinearToSRGB(t){return this.r=dr(t.r),this.g=dr(t.g),this.b=dr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Bn){return ye.workingToColorSpace(Sn.copy(this),t),Math.round(ue(Sn.r*255,0,255))*65536+Math.round(ue(Sn.g*255,0,255))*256+Math.round(ue(Sn.b*255,0,255))}getHexString(t=Bn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ye.workingColorSpace){ye.workingToColorSpace(Sn.copy(this),e);let n=Sn.r,s=Sn.g,r=Sn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ye.workingColorSpace){return ye.workingToColorSpace(Sn.copy(this),e),t.r=Sn.r,t.g=Sn.g,t.b=Sn.b,t}getStyle(t=Bn){ye.workingToColorSpace(Sn.copy(this),t);let e=Sn.r,n=Sn.g,s=Sn.b;return t!==Bn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ei),this.setHSL(ei.h+t,ei.s+e,ei.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ei),t.getHSL(Ts),ei.s===0&&(ei.h=Ts.h),Ts.s===0&&(Ts.h=ei.h);let n=$c(ei.h,Ts.h,e),s=$c(ei.s,Ts.s,e),r=$c(ei.l,Ts.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Sn=new Nt;Nt.NAMES=Rd;var Bi=class extends mn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new In,this.environmentIntensity=1,this.environmentRotation=new In,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ni=new D,Di=new D,ih=new D,Ni=new D,ir=new D,sr=new D,_f=new D,sh=new D,rh=new D,ah=new D,oh=new Ae,lh=new Ae,ch=new Ae,oa=class i{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ni.subVectors(t,e),s.cross(ni);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ni.subVectors(s,e),Di.subVectors(n,e),ih.subVectors(t,e);let a=ni.dot(ni),o=ni.dot(Di),l=ni.dot(ih),c=Di.dot(Di),h=Di.dot(ih),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-o*h)*f,p=(a*h-o*l)*f;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ni)===null?!1:Ni.x>=0&&Ni.y>=0&&Ni.x+Ni.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Ni)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ni.x),l.addScaledVector(a,Ni.y),l.addScaledVector(o,Ni.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return oh.setScalar(0),lh.setScalar(0),ch.setScalar(0),oh.fromBufferAttribute(t,e),lh.fromBufferAttribute(t,n),ch.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(oh,r.x),a.addScaledVector(lh,r.y),a.addScaledVector(ch,r.z),a}static isFrontFacing(t,e,n,s){return ni.subVectors(n,e),Di.subVectors(t,e),ni.cross(Di).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ni.subVectors(this.c,this.b),Di.subVectors(this.a,this.b),ni.cross(Di).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;ir.subVectors(s,n),sr.subVectors(r,n),sh.subVectors(t,n);let l=ir.dot(sh),c=sr.dot(sh);if(l<=0&&c<=0)return e.copy(n);rh.subVectors(t,s);let h=ir.dot(rh),u=sr.dot(rh);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(ir,a);ah.subVectors(t,r);let d=ir.dot(ah),p=sr.dot(ah);if(p>=0&&d<=p)return e.copy(r);let _=d*c-l*p;if(_<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(sr,o);let g=h*p-d*u;if(g<=0&&u-h>=0&&d-p>=0)return _f.subVectors(r,s),o=(u-h)/(u-h+(d-p)),e.copy(s).addScaledVector(_f,o);let m=1/(g+_+f);return a=_*m,o=f*m,e.copy(n).addScaledVector(ir,a).addScaledVector(sr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},yi=class{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ii.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ii.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ii.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ii):ii.fromBufferAttribute(r,a),ii.applyMatrix4(t.matrixWorld),this.expandByPoint(ii);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),co.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),co.copy(n.boundingBox)),co.applyMatrix4(t.matrixWorld),this.union(co)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,ii),ii.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter($r),ho.subVectors(this.max,$r),rr.subVectors(t.a,$r),ar.subVectors(t.b,$r),or.subVectors(t.c,$r),!hh(e0,rr,ar,or,ho)))return!1;ji.subVectors(ar,rr),Qi.subVectors(or,ar),Es.subVectors(rr,or);let e=[0,-ji.z,ji.y,0,-Qi.z,Qi.y,0,-Es.z,Es.y,ji.z,0,-ji.x,Qi.z,0,-Qi.x,Es.z,0,-Es.x,-ji.y,ji.x,0,-Qi.y,Qi.x,0,-Es.y,Es.x,0];return hh(e,rr,ar,or,ho)?(uo.crossVectors(ji,Qi),e=[uo.x,uo.y,uo.z],hh(e,rr,ar,or,ho)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ii).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ii).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ui),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ui=[new D,new D,new D,new D,new D,new D,new D,new D],ii=new D,co=new yi,rr=new D,ar=new D,or=new D,ji=new D,Qi=new D,Es=new D,$r=new D,ho=new D,uo=new D,As=new D,e0=[1,0,0,0,1,0,0,0,1];function hh(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){As.fromArray(i,r);let o=s.x*Math.abs(As.x)+s.y*Math.abs(As.y)+s.z*Math.abs(As.z),l=t.dot(As),c=e.dot(As),h=n.dot(As);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var tn=new D,fo=new et,n0=0,De=class extends vi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:n0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Sd,this.updateRanges=[],this.gpuType=xn,this.version=0,this._normalizationScale=t!==void 0?ru(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)fo.fromBufferAttribute(this,e),fo.applyMatrix3(t),this.setXY(e,fo.x,fo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.applyMatrix3(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.applyMatrix4(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.applyNormalMatrix(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.transformDirection(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Vp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Wp(t,this.array)}};var yr=class extends De{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Mr=class extends De{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var qt=class extends De{constructor(t,e,n){super(new Float32Array(t),e,n)}},i0=new yi,Zr=new D,uh=new D,zi=class{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):i0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Zr.subVectors(t,this.center);let e=Zr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Zr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(uh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Zr.copy(t.center).add(uh)),this.expandByPoint(Zr.copy(t.center).sub(uh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},s0=0,Xn=new Te,fh=new mn,lr=new D,On=new yi,Jr=new yi,pi=new D,po=new D,mo=new D,Re=class i extends vi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:s0++}),this.uuid=Lr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(zp(t)?Mr:yr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ie().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Xn.makeRotationFromQuaternion(t),this.applyMatrix4(Xn),this}rotateX(t){return Xn.makeRotationX(t),this.applyMatrix4(Xn),this}rotateY(t){return Xn.makeRotationY(t),this.applyMatrix4(Xn),this}rotateZ(t){return Xn.makeRotationZ(t),this.applyMatrix4(Xn),this}translate(t,e,n){return Xn.makeTranslation(t,e,n),this.applyMatrix4(Xn),this}scale(t,e,n){return Xn.makeScale(t,e,n),this.applyMatrix4(Xn),this}lookAt(t){return fh.lookAt(t),fh.updateMatrix(),this.applyMatrix4(fh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(lr).negate(),this.translate(lr.x,lr.y,lr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new qt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&jt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new yi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Jt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];On.setFromBufferAttribute(r),this.morphTargetsRelative?(po.addVectors(this.boundingBox.min,On.min),mo.addVectors(this.boundingBox.max,On.max),this.boundingBox.expandByPoint(po),this.boundingBox.expandByPoint(mo)):(this.boundingBox.expandByPoint(On.min),this.boundingBox.expandByPoint(On.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Jt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Jt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){let n=this.boundingSphere.center;if(On.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Jr.setFromBufferAttribute(o),this.morphTargetsRelative?(po.addVectors(On.min,Jr.min),mo.addVectors(On.max,Jr.max),On.expandByPoint(po),On.expandByPoint(mo)):(On.expandByPoint(Jr.min),On.expandByPoint(Jr.max))}On.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)pi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(pi));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)pi.fromBufferAttribute(o,c),l&&(lr.fromBufferAttribute(t,c),pi.add(lr)),s=Math.max(s,n.distanceToSquared(pi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Jt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Jt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new De(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let I=0;I<n.count;I++)o[I]=new D,l[I]=new D;let h=new D,u=new D,f=new D,d=new et,p=new et,_=new et,g=new D,m=new D;function v(I,R,C){c[I]=c[R]=c[C]=1,h.fromBufferAttribute(n,I),u.fromBufferAttribute(n,R),f.fromBufferAttribute(n,C),d.fromBufferAttribute(r,I),p.fromBufferAttribute(r,R),_.fromBufferAttribute(r,C),u.sub(h),f.sub(h),p.sub(d),_.sub(d);let N=1/(p.x*_.y-_.x*p.y);isFinite(N)&&(g.copy(u).multiplyScalar(_.y).addScaledVector(f,-p.y).multiplyScalar(N),m.copy(f).multiplyScalar(p.x).addScaledVector(u,-_.x).multiplyScalar(N),o[I].add(g),o[R].add(g),o[C].add(g),l[I].add(m),l[R].add(m),l[C].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let I=0,R=S.length;I<R;++I){let C=S[I],N=C.start,P=C.count;for(let U=N,z=Math.min(t.count,N+P);U<z;U+=3)v(t.getX(U+0),t.getX(U+1),t.getX(U+2))}let y=new D,E=new D,w=new D,x=new D;function b(I){w.fromBufferAttribute(s,I),x.copy(w);let R=o[I];y.copy(R),y.sub(w.multiplyScalar(w.dot(R))).normalize(),y.lengthSq()===0&&(Math.abs(x.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(x,y).normalize()),E.crossVectors(x,R);let N=E.dot(l[I])<0?-1:1;a.setXYZW(I,y.x,y.y,y.z,N)}for(let I=0,R=n.count;I<R;++I)c[I]&&b(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new De(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new D,r=new D,a=new D,o=new D,l=new D,c=new D,h=new D,u=new D;if(t)for(let f=0,d=t.count;f<d;f+=3){let p=t.getX(f+0),_=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,g),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)pi.fromBufferAttribute(t,e),pi.normalize(),t.setXYZ(e,pi.x,pi.y,pi.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),d=0,p=0;for(let _=0,g=l.length;_<g;_++){o.isInterleavedBufferAttribute?d=l[_]*o.data.stride+o.offset:d=l[_]*h;for(let m=0;m<h;m++)f[p++]=c[d++]}return new De(f,h,u)}if(this.index===null)return jt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var dh=new D,r0=new D,a0=new ie,zn=class{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=dh.subVectors(n,e).cross(r0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(dh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||a0.getNormalMatrix(t),s=this.coplanarPoint(dh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},o0=0,ki=class extends vi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:o0++}),this.uuid=Lr(),this.name="",this.type="Material",this.blending=ri,this.side=ls,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Fh,this.blendDst=Oh,this.blendEquation=Bs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Nt(0,0,0),this.blendAlpha=0,this.depthFunc=pr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=zo,this.stencilZFail=zo,this.stencilZPass=zo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){jt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){jt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Nt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new zn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new et().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new et().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Fi=new D,ph=new D,go=new D,xo=new D,br=class{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Fi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Fi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Fi.copy(this.origin).addScaledVector(this.direction,e),Fi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){ph.copy(t).add(e).multiplyScalar(.5),go.copy(e).sub(t).normalize(),xo.copy(this.origin).sub(ph);let r=t.distanceTo(e)*.5,a=-this.direction.dot(go),o=xo.dot(this.direction),l=-xo.dot(go),c=xo.lengthSq(),h=Math.abs(1-a*a),u,f,d,p;if(h>0)if(u=a*l-o,f=a*o-l,p=r*h,u>=0)if(f>=-p)if(f<=p){let _=1/h;u*=_,f*=_,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-p?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=p?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ph).addScaledVector(go,f),d}intersectSphere(t,e){if(t.radius<0)return null;Fi.subVectors(t.center,this.origin);let n=Fi.dot(this.direction),s=Fi.dot(Fi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Fi)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,f=t.y-a.y,d=t.z-a.z,p=e.x-a.x,_=e.y-a.y,g=e.z-a.z,m=n.x-a.x,v=n.y-a.y,S=n.z-a.z,y=Math.abs(l),E=Math.abs(c),w=Math.abs(h),x,b,I,R,C,N,P,U,z,V,B,Y;if(y>=E&&y>=w?(I=l,N=u,z=p,Y=m,l>=0?(x=c,b=h,R=f,C=d,P=_,U=g,V=v,B=S):(x=h,b=c,R=d,C=f,P=g,U=_,V=S,B=v)):E>=w?(I=c,N=f,z=_,Y=v,c>=0?(x=h,b=l,R=d,C=u,P=g,U=p,V=S,B=m):(x=l,b=h,R=u,C=d,P=p,U=g,V=m,B=S)):(I=h,N=d,z=g,Y=S,h>=0?(x=l,b=c,R=u,C=f,P=p,U=_,V=m,B=v):(x=c,b=l,R=f,C=u,P=_,U=p,V=v,B=m)),I===0)return null;let W=x/I,q=b/I,at=1/I,mt=R-W*N,Yt=C-q*N,Z=P-W*z,_t=U-q*z,lt=V-W*Y,Ut=B-q*Y,ht=lt*_t-Ut*Z,It=mt*Ut-Yt*lt,le=Z*Yt-_t*mt;if(s){if(ht<0||It<0||le<0)return null}else if((ht<0||It<0||le<0)&&(ht>0||It>0||le>0))return null;let Ht=ht+It+le;if(Ht===0)return null;let te=at*(ht*N+It*z+le*Y);return(Ht>0?te<0:te>0)?null:this.at(te/Ht,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Mi=class extends ki{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.combine=Bh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},vf=new Te,Rs=new br,_o=new zi,yf=new D,vo=new D,yo=new D,Mo=new D,Mf=new D,bf=new D,Sf=new D,bo=new et,So=new et,wo=new et,mh=new Ae,To=new Ae,wf=new D,Eo=new D,fe=class extends mn{constructor(t=new Re,e=new Mi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){To.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(mh.fromBufferAttribute(a[c],e),o?To.addScaledVector(mh,u):To.addScaledVector(mh.sub(n),u))}n.add(To)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),_o.copy(n.boundingSphere),_o.applyMatrix4(r),Rs.copy(t.ray).recast(t.near),!(_o.containsPoint(Rs.origin)===!1&&(Rs.intersectSphere(_o,yf)===null||Rs.origin.distanceToSquared(yf)>(t.far-t.near)**2))&&(vf.copy(r).invert(),Rs.copy(t.ray).applyMatrix4(vf),!(n.boundingBox!==null&&Rs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Rs)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,_=f.length;p<_;p++){let g=f[p],m=a[g.materialIndex],v=Math.max(g.start,d.start),S=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let y=v,E=S;y<E;y+=3){let w=o.getX(y),x=o.getX(y+1),b=o.getX(y+2);s=Ao(this,m,t,n,c,h,u,w,x,b),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),_=Math.min(o.count,d.start+d.count);for(let g=p,m=_;g<m;g+=3){let v=o.getX(g),S=o.getX(g+1),y=o.getX(g+2);s=Ao(this,a,t,n,c,h,u,v,S,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,_=f.length;p<_;p++){let g=f[p],m=a[g.materialIndex],v=Math.max(g.start,d.start),S=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let y=v,E=S;y<E;y+=3){let w=y,x=y+1,b=y+2;s=Ao(this,m,t,n,c,h,u,w,x,b),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let g=p,m=_;g<m;g+=3){let v=g,S=g+1,y=g+2;s=Ao(this,a,t,n,c,h,u,v,S,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function l0(i,t,e,n,s,r,a,o){let l;if(t.side===gn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===ls,o),l===null)return null;Eo.copy(o),Eo.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Eo);return c<e.near||c>e.far?null:{distance:c,point:Eo.clone(),object:i}}function Ao(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,vo),i.getVertexAttribute("position",l,yo),i.getVertexAttribute("position",c,Mo);let h=l0(i,t,e,n,vo,yo,Mo,wf);if(h){let u=new D;oa.getBarycoord(wf,vo,yo,Mo,u),s&&(i.getVertexAttribute("uv",o,bo),i.getVertexAttribute("uv",l,So),i.getVertexAttribute("uv",c,wo),h.uv=new et().addScaledVector(bo,u.x).addScaledVector(So,u.y).addScaledVector(wo,u.z)),r&&(i.getVertexAttribute("uv1",o,bo),i.getVertexAttribute("uv1",l,So),i.getVertexAttribute("uv1",c,wo),h.uv1=new et().addScaledVector(bo,u.x).addScaledVector(So,u.y).addScaledVector(wo,u.z)),a&&(i.getVertexAttribute("normal",o,Mf),i.getVertexAttribute("normal",l,bf),i.getVertexAttribute("normal",c,Sf),h.normal=new D().addScaledVector(Mf,u.x).addScaledVector(bf,u.y).addScaledVector(Sf,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new D,materialIndex:0};oa.getNormal(vo,yo,Mo,f.normal),h.face=f,h.barycoord=u}return h}var es=class extends Pn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=He,h=He,u,f){super(null,a,o,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var si=class extends De{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},cr=new Te,Tf=new Te,Ro=[],Ef=new yi,c0=new Te,Kr=new fe,jr=new zi,la=class extends fe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new si(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,c0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new yi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,cr),Ef.copy(t.boundingBox).applyMatrix4(cr),this.boundingBox.union(Ef)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new zi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,cr),jr.copy(t.boundingSphere).applyMatrix4(cr),this.boundingSphere.union(jr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Kr.geometry=this.geometry,Kr.material=this.material,Kr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),jr.copy(this.boundingSphere),jr.applyMatrix4(n),t.ray.intersectsSphere(jr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,cr),Tf.multiplyMatrices(n,cr),Kr.matrixWorld=Tf,Kr.raycast(t,Ro);for(let a=0,o=Ro.length;a<o;a++){let l=Ro[a];l.instanceId=r,l.object=this,e.push(l)}Ro.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new si(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new es(new Float32Array(s*this.count),s,this.count,El,xn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Cs=new zi,h0=new et(.5,.5),Co=new D,ns=class{constructor(t=new zn,e=new zn,n=new zn,s=new zn,r=new zn,a=new zn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=qn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],p=r[8],_=r[9],g=r[10],m=r[11],v=r[12],S=r[13],y=r[14],E=r[15];if(s[0].setComponents(c-a,d-h,m-p,E-v).normalize(),s[1].setComponents(c+a,d+h,m+p,E+v).normalize(),s[2].setComponents(c+o,d+u,m+_,E+S).normalize(),s[3].setComponents(c-o,d-u,m-_,E-S).normalize(),n)s[4].setComponents(l,f,g,y).normalize(),s[5].setComponents(c-l,d-f,m-g,E-y).normalize();else if(s[4].setComponents(c-l,d-f,m-g,E-y).normalize(),e===qn)s[5].setComponents(c+l,d+f,m+g,E+y).normalize();else if(e===mr)s[5].setComponents(l,f,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Cs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Cs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Cs)}intersectsSprite(t){Cs.center.set(0,0,0);let e=h0.distanceTo(t.center);return Cs.radius=.7071067811865476+e,Cs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Cs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Co.x=s.normal.x>0?t.max.x:t.min.x,Co.y=s.normal.y>0?t.max.y:t.min.y,Co.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Co)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Af=new Te,tl=class i{constructor(){this.coordinateSystem=qn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Af.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ns),n[s].setFromProjectionMatrix(Af,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ns),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var el=class extends ki{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Nt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Rf=new Te,wh=new br,Po=new zi,Io=new D,ca=class extends mn{constructor(t=new Re,e=new el){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Po.copy(n.boundingSphere),Po.applyMatrix4(s),Po.radius+=r,t.ray.intersectsSphere(Po)===!1)return;Rf.copy(s).invert(),wh.copy(t.ray).applyMatrix4(Rf);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let p=f,_=d;p<_;p++){let g=c.getX(p);Io.fromBufferAttribute(u,g),Cf(Io,g,l,s,t,e,this)}}else{let f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let p=f,_=d;p<_;p++)Io.fromBufferAttribute(u,p),Cf(Io,p,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Cf(i,t,e,n,s,r,a){let o=wh.distanceSqToPoint(i);if(o<e){let l=new D;wh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var ha=class extends Pn{constructor(t=[],e=Xi,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var Hi=class extends Pn{constructor(t,e,n=ai,s,r,a,o=He,l=He,c,h=_i,u=1){if(h!==_i&&h!==wi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new xr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ua=class extends Hi{constructor(t,e=ai,n=Xi,s,r,a=He,o=He,l,c=_i){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},fa=class extends Pn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Sr=class i extends Re{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,d=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,s,a,2),p("x","z","y",1,-1,t,n,-e,s,a,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new qt(c,3)),this.setAttribute("normal",new qt(h,3)),this.setAttribute("uv",new qt(u,2));function p(_,g,m,v,S,y,E,w,x,b,I){let R=y/x,C=E/b,N=y/2,P=E/2,U=w/2,z=x+1,V=b+1,B=0,Y=0,W=new D;for(let q=0;q<V;q++){let at=q*C-P;for(let mt=0;mt<z;mt++){let Yt=mt*R-N;W[_]=Yt*v,W[g]=at*S,W[m]=U,c.push(W.x,W.y,W.z),W[_]=0,W[g]=0,W[m]=w>0?1:-1,h.push(W.x,W.y,W.z),u.push(mt/x),u.push(1-q/b),B+=1}}for(let q=0;q<b;q++)for(let at=0;at<x;at++){let mt=f+at+z*q,Yt=f+at+z*(q+1),Z=f+(at+1)+z*(q+1),_t=f+(at+1)+z*q;l.push(mt,Yt,_t),l.push(Yt,Z,_t),Y+=6}o.addGroup(d,Y,I),d+=Y,f+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var kn=class i extends Re{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new D,h=new et;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=n+u/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new qt(a,3)),this.setAttribute("normal",new qt(o,3)),this.setAttribute("uv",new qt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Yn=class i extends Re{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],p=0,_=[],g=n/2,m=0;v(),a===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new qt(u,3)),this.setAttribute("normal",new qt(f,3)),this.setAttribute("uv",new qt(d,2));function v(){let y=new D,E=new D,w=0,x=(e-t)/n;for(let b=0;b<=r;b++){let I=[],R=b/r,C=R*(e-t)+t;for(let N=0;N<=s;N++){let P=N/s,U=P*l+o,z=Math.sin(U),V=Math.cos(U);E.x=C*z,E.y=-R*n+g,E.z=C*V,u.push(E.x,E.y,E.z),y.set(z,x,V).normalize(),f.push(y.x,y.y,y.z),d.push(P,1-R),I.push(p++)}_.push(I)}for(let b=0;b<s;b++)for(let I=0;I<r;I++){let R=_[I][b],C=_[I+1][b],N=_[I+1][b+1],P=_[I][b+1];(t>0||I!==0)&&(h.push(R,C,P),w+=3),(e>0||I!==r-1)&&(h.push(C,N,P),w+=3)}c.addGroup(m,w,0),m+=w}function S(y){let E=p,w=new et,x=new D,b=0,I=y===!0?t:e,R=y===!0?1:-1;for(let N=1;N<=s;N++)u.push(0,g*R,0),f.push(0,R,0),d.push(.5,.5),p++;let C=p;for(let N=0;N<=s;N++){let U=N/s*l+o,z=Math.cos(U),V=Math.sin(U);x.x=I*V,x.y=g*R,x.z=I*z,u.push(x.x,x.y,x.z),f.push(0,R,0),w.x=z*.5+.5,w.y=V*.5*R+.5,d.push(w.x,w.y),p++}for(let N=0;N<s;N++){let P=E+N,U=C+N;y===!0?h.push(U,U+1,P):h.push(U+1,U,P),b+=3}c.addGroup(m,b,y===!0?1:2),m+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},is=class i extends Yn{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},da=class i extends Re{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new qt(r,3)),this.setAttribute("normal",new qt(r.slice(),3)),this.setAttribute("uv",new qt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let S=new D,y=new D,E=new D;for(let w=0;w<e.length;w+=3)d(e[w+0],S),d(e[w+1],y),d(e[w+2],E),l(S,y,E,v)}function l(v,S,y,E){let w=E+1,x=[];for(let b=0;b<=w;b++){x[b]=[];let I=v.clone().lerp(y,b/w),R=S.clone().lerp(y,b/w),C=w-b;for(let N=0;N<=C;N++)N===0&&b===w?x[b][N]=I:x[b][N]=I.clone().lerp(R,N/C)}for(let b=0;b<w;b++)for(let I=0;I<2*(w-b)-1;I++){let R=Math.floor(I/2);I%2===0?(f(x[b][R+1]),f(x[b+1][R]),f(x[b][R])):(f(x[b][R+1]),f(x[b+1][R+1]),f(x[b+1][R]))}}function c(v){let S=new D;for(let y=0;y<r.length;y+=3)S.x=r[y+0],S.y=r[y+1],S.z=r[y+2],S.normalize().multiplyScalar(v),r[y+0]=S.x,r[y+1]=S.y,r[y+2]=S.z}function h(){let v=new D;for(let S=0;S<r.length;S+=3){v.x=r[S+0],v.y=r[S+1],v.z=r[S+2];let y=g(v)/2/Math.PI+.5,E=m(v)/Math.PI+.5;a.push(y,1-E)}p(),u()}function u(){for(let v=0;v<a.length;v+=6){let S=a[v+0],y=a[v+2],E=a[v+4],w=Math.max(S,y,E),x=Math.min(S,y,E);w>.9&&x<.1&&(S<.2&&(a[v+0]+=1),y<.2&&(a[v+2]+=1),E<.2&&(a[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function d(v,S){let y=v*3;S.x=t[y+0],S.y=t[y+1],S.z=t[y+2]}function p(){let v=new D,S=new D,y=new D,E=new D,w=new et,x=new et,b=new et;for(let I=0,R=0;I<r.length;I+=9,R+=6){v.set(r[I+0],r[I+1],r[I+2]),S.set(r[I+3],r[I+4],r[I+5]),y.set(r[I+6],r[I+7],r[I+8]),w.set(a[R+0],a[R+1]),x.set(a[R+2],a[R+3]),b.set(a[R+4],a[R+5]),E.copy(v).add(S).add(y).divideScalar(3);let C=g(E);_(w,R+0,v,C),_(x,R+2,S,C),_(b,R+4,y,C)}}function _(v,S,y,E){E<0&&v.x===1&&(a[S]=v.x-1),y.x===0&&y.z===0&&(a[S]=E/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Hn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){jt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(a-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new et:new D);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new D,s=[],r=[],a=[],o=new D,l=new Te;for(let d=0;d<=t;d++){let p=d/t;s[d]=this.getTangentAt(p,new D)}r[0]=new D,a[0]=new D;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(ue(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,p))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(ue(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},wr=class extends Hn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new et){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},nl=class extends wr{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function au(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,d*=h,s(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Pf=new D,If=new D,gh=new au,xh=new au,_h=new au,Tr=class extends Hn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new D){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(If.subVectors(s[0],s[1]).add(s[0]),c=If);let u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Pf.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Pf),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),d),_=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);_<1e-4&&(_=1),p<1e-4&&(p=_),g<1e-4&&(g=_),gh.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,p,_,g),xh.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,p,_,g),_h.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,p,_,g)}else this.curveType==="catmullrom"&&(gh.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),xh.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),_h.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(gh.calc(l),xh.calc(l),_h.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new D().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Lf(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function u0(i,t){let e=1-i;return e*e*t}function f0(i,t){return 2*(1-i)*i*t}function d0(i,t){return i*i*t}function ta(i,t,e,n){return u0(i,t)+f0(i,e)+d0(i,n)}function p0(i,t){let e=1-i;return e*e*e*t}function m0(i,t){let e=1-i;return 3*e*e*i*t}function g0(i,t){return 3*(1-i)*i*i*t}function x0(i,t){return i*i*i*t}function ea(i,t,e,n,s){return p0(i,t)+m0(i,e)+g0(i,n)+x0(i,s)}var pa=class extends Hn{constructor(t=new et,e=new et,n=new et,s=new et){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new et){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ea(t,s.x,r.x,a.x,o.x),ea(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},il=class extends Hn{constructor(t=new D,e=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new D){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ea(t,s.x,r.x,a.x,o.x),ea(t,s.y,r.y,a.y,o.y),ea(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ma=class extends Hn{constructor(t=new et,e=new et){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new et){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new et){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},sl=class extends Hn{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ga=class extends Hn{constructor(t=new et,e=new et,n=new et){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new et){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(ta(t,s.x,r.x,a.x),ta(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},xa=class extends Hn{constructor(t=new D,e=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new D){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(ta(t,s.x,r.x,a.x),ta(t,s.y,r.y,a.y),ta(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Is=class extends Hn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new et){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Lf(o,l.x,c.x,h.x,u.x),Lf(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new et().fromArray(s))}return this}},rl=Object.freeze({__proto__:null,ArcCurve:nl,CatmullRomCurve3:Tr,CubicBezierCurve:pa,CubicBezierCurve3:il,EllipseCurve:wr,LineCurve:ma,LineCurve3:sl,QuadraticBezierCurve:ga,QuadraticBezierCurve3:xa,SplineCurve:Is}),al=class extends Hn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new rl[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new rl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},_a=class extends al{constructor(t){super(),this.type="Path",this.currentPoint=new et,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new ma(this.currentPoint.clone(),new et(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new ga(this.currentPoint.clone(),new et(t,e),new et(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new pa(this.currentPoint.clone(),new et(t,e),new et(n,s),new et(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Is(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new wr(t,e,n,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Er=class extends _a{constructor(t){super(t),this.uuid=Lr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new _a().fromJSON(s))}return this}};function _0(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Cd(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=S0(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let h=o,u=l;for(let f=e;f<s;f+=e){let d=i[f],p=i[f+1];d<o&&(o=d),p<l&&(l=p),d>h&&(h=d),p>u&&(u=p)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return va(r,a,e,o,l,c,0),a}function Cd(i,t,e,n,s){let r;if(s===N0(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=Df(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Df(a/n|0,i[a],i[a+1],r);return r&&Ar(r,r.next)&&(Ma(r),r=r.next),r}function Ls(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Ar(e,e.next)||Ve(e.prev,e,e.next)===0)){if(Ma(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function va(i,t,e,n,s,r,a){if(!i)return;!a&&r&&R0(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?y0(i,n,s,r):v0(i)){t.push(l.i,i.i,c.i),Ma(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=M0(Ls(i),t),va(i,t,e,n,s,r,2)):a===2&&b0(i,t,e,n,s,r):va(Ls(i),t,e,n,s,r,1);break}}}function v0(i){let t=i.prev,e=i,n=i.next;if(Ve(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),u=Math.min(o,l,c),f=Math.max(s,r,a),d=Math.max(o,l,c),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&Qr(s,o,r,l,a,c,p.x,p.y)&&Ve(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function y0(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Ve(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,f=a.y,d=Math.min(o,l,c),p=Math.min(h,u,f),_=Math.max(o,l,c),g=Math.max(h,u,f),m=Th(d,p,t,e,n),v=Th(_,g,t,e,n),S=i.prevZ,y=i.nextZ;for(;S&&S.z>=m&&y&&y.z<=v;){if(S.x>=d&&S.x<=_&&S.y>=p&&S.y<=g&&S!==s&&S!==a&&Qr(o,h,l,u,c,f,S.x,S.y)&&Ve(S.prev,S,S.next)>=0||(S=S.prevZ,y.x>=d&&y.x<=_&&y.y>=p&&y.y<=g&&y!==s&&y!==a&&Qr(o,h,l,u,c,f,y.x,y.y)&&Ve(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;S&&S.z>=m;){if(S.x>=d&&S.x<=_&&S.y>=p&&S.y<=g&&S!==s&&S!==a&&Qr(o,h,l,u,c,f,S.x,S.y)&&Ve(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;y&&y.z<=v;){if(y.x>=d&&y.x<=_&&y.y>=p&&y.y<=g&&y!==s&&y!==a&&Qr(o,h,l,u,c,f,y.x,y.y)&&Ve(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function M0(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Ar(n,s)&&Id(n,e,e.next,s)&&ya(n,s)&&ya(s,n)&&(t.push(n.i,e.i,s.i),Ma(e),Ma(e.next),e=i=s),e=e.next}while(e!==i);return Ls(e)}function b0(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&I0(a,o)){let l=Ld(a,o);a=Ls(a,a.next),l=Ls(l,l.next),va(a,t,e,n,s,r,0),va(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function S0(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=Cd(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(P0(c))}s.sort(w0);for(let r=0;r<s.length;r++)e=T0(s[r],e);return e}function w0(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function T0(i,t){let e=E0(i,t);if(!e)return t;let n=Ld(e,i);return Ls(n,n.next),Ls(e,e.next)}function E0(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(Ar(i,e))return e;do{if(Ar(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Pd(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);ya(e,i)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&A0(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function A0(i,t){return Ve(i.prev,i,t.prev)<0&&Ve(t.next,i,i.next)<0}function R0(i,t,e,n){let s=i;do s.z===0&&(s.z=Th(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,C0(s)}function C0(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Th(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function P0(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Pd(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Qr(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&Pd(i,t,e,n,s,r,a,o)}function I0(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!L0(i,t)&&(ya(i,t)&&ya(t,i)&&D0(i,t)&&(Ve(i.prev,i,t.prev)||Ve(i,t.prev,t))||Ar(i,t)&&Ve(i.prev,i,i.next)>0&&Ve(t.prev,t,t.next)>0)}function Ve(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Ar(i,t){return i.x===t.x&&i.y===t.y}function Id(i,t,e,n){let s=Do(Ve(i,t,e)),r=Do(Ve(i,t,n)),a=Do(Ve(e,n,i)),o=Do(Ve(e,n,t));return!!(s!==r&&a!==o||s===0&&Lo(i,e,t)||r===0&&Lo(i,n,t)||a===0&&Lo(e,i,n)||o===0&&Lo(e,t,n))}function Lo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Do(i){return i>0?1:i<0?-1:0}function L0(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Id(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ya(i,t){return Ve(i.prev,i,i.next)<0?Ve(i,t,i.next)>=0&&Ve(i,i.prev,t)>=0:Ve(i,t,i.prev)<0||Ve(i,i.next,t)<0}function D0(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Ld(i,t){let e=Eh(i.i,i.x,i.y),n=Eh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Df(i,t,e,n){let s=Eh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ma(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Eh(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function N0(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Ah=class{static triangulate(t,e,n=2){return _0(t,e,n)}},Ps=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Nf(t),Uf(n,t);let a=t.length;e.forEach(Nf);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Uf(n,e[l]);let o=Ah.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Nf(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Uf(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var ba=class i extends Re{constructor(t=new Er([new et(.5,.5),new et(-.5,.5),new et(-.5,-.5),new et(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new qt(s,3)),this.setAttribute("uv",new qt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:U0,S,y=!1,E,w,x,b;if(m){S=m.getSpacedPoints(h),y=!0,f=!1;let tt=m.isCatmullRomCurve3?m.closed:!1;E=m.computeFrenetFrames(h,tt),w=new D,x=new D,b=new D}f||(g=0,d=0,p=0,_=0);let I=o.extractPoints(c),R=I.shape,C=I.holes;!Ps.isClockWise(R)&&(R=R.reverse());for(let tt=0,gt=C.length;tt<gt;tt++){let ut=C[tt];Ps.isClockWise(ut)&&(C[tt]=ut.reverse())}function P(tt){let ut=10000000000000001e-36,Dt=tt[0];for(let St=1;St<=tt.length;St++){let se=St%tt.length,Wt=tt[se],pe=Wt.x-Dt.x,_e=Wt.y-Dt.y,Ee=pe*pe+_e*_e,O=Math.max(Math.abs(Wt.x),Math.abs(Wt.y),Math.abs(Dt.x),Math.abs(Dt.y)),je=ut*O*O;if(Ee<=je){tt.splice(se,1),St--;continue}Dt=Wt}}P(R),C.forEach(P);let U=C.length,z=R;for(let tt=0;tt<U;tt++){let gt=C[tt];R=R.concat(gt)}function V(tt,gt,ut){return gt||Jt("ExtrudeGeometry: vec does not exist"),tt.clone().addScaledVector(gt,ut)}let B=R.length;function Y(tt,gt,ut){let Dt,St,se,Wt=tt.x-gt.x,pe=tt.y-gt.y,_e=ut.x-tt.x,Ee=ut.y-tt.y,O=Wt*Wt+pe*pe,je=Wt*Ee-pe*_e;if(Math.abs(je)>Number.EPSILON){let me=Math.sqrt(O),Ue=Math.sqrt(_e*_e+Ee*Ee),dt=gt.x-pe/me,Xe=gt.y+Wt/me,Zt=ut.x-Ee/Ue,ne=ut.y+_e/Ue,A=((Zt-dt)*Ee-(ne-Xe)*_e)/(Wt*Ee-pe*_e);Dt=dt+Wt*A-tt.x,St=Xe+pe*A-tt.y;let M=Dt*Dt+St*St;if(M<=2)return new et(Dt,St);se=Math.sqrt(M/2)}else{let me=!1;Wt>Number.EPSILON?_e>Number.EPSILON&&(me=!0):Wt<-Number.EPSILON?_e<-Number.EPSILON&&(me=!0):Math.sign(pe)===Math.sign(Ee)&&(me=!0),me?(Dt=-pe,St=Wt,se=Math.sqrt(O)):(Dt=Wt,St=pe,se=Math.sqrt(O/2))}return new et(Dt/se,St/se)}let W=[];for(let tt=0,gt=z.length,ut=gt-1,Dt=tt+1;tt<gt;tt++,ut++,Dt++)ut===gt&&(ut=0),Dt===gt&&(Dt=0),W[tt]=Y(z[tt],z[ut],z[Dt]);let q=[],at,mt=W.concat();for(let tt=0,gt=U;tt<gt;tt++){let ut=C[tt];at=[];for(let Dt=0,St=ut.length,se=St-1,Wt=Dt+1;Dt<St;Dt++,se++,Wt++)se===St&&(se=0),Wt===St&&(Wt=0),at[Dt]=Y(ut[Dt],ut[se],ut[Wt]);q.push(at),mt=mt.concat(at)}let Yt;if(g===0)Yt=Ps.triangulateShape(z,C);else{let tt=[],gt=[];for(let ut=0;ut<g;ut++){let Dt=ut/g,St=d*Math.cos(Dt*Math.PI/2),se=p*Math.sin(Dt*Math.PI/2)+_;for(let Wt=0,pe=z.length;Wt<pe;Wt++){let _e=V(z[Wt],W[Wt],se);It(_e.x,_e.y,-St),Dt===0&&tt.push(_e)}for(let Wt=0,pe=U;Wt<pe;Wt++){let _e=C[Wt];at=q[Wt];let Ee=[];for(let O=0,je=_e.length;O<je;O++){let me=V(_e[O],at[O],se);It(me.x,me.y,-St),Dt===0&&Ee.push(me)}Dt===0&&gt.push(Ee)}}Yt=Ps.triangulateShape(tt,gt)}let Z=Yt.length,_t=p+_;for(let tt=0;tt<B;tt++){let gt=f?V(R[tt],mt[tt],_t):R[tt];y?(x.copy(E.normals[0]).multiplyScalar(gt.x),w.copy(E.binormals[0]).multiplyScalar(gt.y),b.copy(S[0]).add(x).add(w),It(b.x,b.y,b.z)):It(gt.x,gt.y,0)}for(let tt=1;tt<=h;tt++)for(let gt=0;gt<B;gt++){let ut=f?V(R[gt],mt[gt],_t):R[gt];y?(x.copy(E.normals[tt]).multiplyScalar(ut.x),w.copy(E.binormals[tt]).multiplyScalar(ut.y),b.copy(S[tt]).add(x).add(w),It(b.x,b.y,b.z)):It(ut.x,ut.y,u/h*tt)}for(let tt=g-1;tt>=0;tt--){let gt=tt/g,ut=d*Math.cos(gt*Math.PI/2),Dt=p*Math.sin(gt*Math.PI/2)+_;for(let St=0,se=z.length;St<se;St++){let Wt=V(z[St],W[St],Dt);It(Wt.x,Wt.y,u+ut)}for(let St=0,se=C.length;St<se;St++){let Wt=C[St];at=q[St];for(let pe=0,_e=Wt.length;pe<_e;pe++){let Ee=V(Wt[pe],at[pe],Dt);y?It(Ee.x,Ee.y+S[h-1].y,S[h-1].x+ut):It(Ee.x,Ee.y,u+ut)}}}lt(),Ut();function lt(){let tt=s.length/3;if(f){let gt=0,ut=B*gt;for(let Dt=0;Dt<Z;Dt++){let St=Yt[Dt];le(St[2]+ut,St[1]+ut,St[0]+ut)}gt=h+g*2,ut=B*gt;for(let Dt=0;Dt<Z;Dt++){let St=Yt[Dt];le(St[0]+ut,St[1]+ut,St[2]+ut)}}else{for(let gt=0;gt<Z;gt++){let ut=Yt[gt];le(ut[2],ut[1],ut[0])}for(let gt=0;gt<Z;gt++){let ut=Yt[gt];le(ut[0]+B*h,ut[1]+B*h,ut[2]+B*h)}}n.addGroup(tt,s.length/3-tt,0)}function Ut(){let tt=s.length/3,gt=0;ht(z,gt),gt+=z.length;for(let ut=0,Dt=C.length;ut<Dt;ut++){let St=C[ut];ht(St,gt),gt+=St.length}n.addGroup(tt,s.length/3-tt,1)}function ht(tt,gt){let ut=tt.length;for(;--ut>=0;){let Dt=ut,St=ut-1;St<0&&(St=tt.length-1);for(let se=0,Wt=h+g*2;se<Wt;se++){let pe=B*se,_e=B*(se+1),Ee=gt+Dt+pe,O=gt+St+pe,je=gt+St+_e,me=gt+Dt+_e;Ht(Ee,O,je,me)}}}function It(tt,gt,ut){l.push(tt),l.push(gt),l.push(ut)}function le(tt,gt,ut){te(tt),te(gt),te(ut);let Dt=s.length/3,St=v.generateTopUV(n,s,Dt-3,Dt-2,Dt-1);Se(St[0]),Se(St[1]),Se(St[2])}function Ht(tt,gt,ut,Dt){te(tt),te(gt),te(Dt),te(gt),te(ut),te(Dt);let St=s.length/3,se=v.generateSideWallUV(n,s,St-6,St-3,St-2,St-1);Se(se[0]),Se(se[1]),Se(se[3]),Se(se[1]),Se(se[2]),Se(se[3])}function te(tt){s.push(l[tt*3+0]),s.push(l[tt*3+1]),s.push(l[tt*3+2])}function Se(tt){r.push(tt.x),r.push(tt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return F0(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new rl[s.type]().fromJSON(s)),new i(n,t.options)}},U0={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new et(r,a),new et(o,l),new et(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[s*3],d=t[s*3+1],p=t[s*3+2],_=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new et(a,1-l),new et(c,1-u),new et(f,1-p),new et(_,1-m)]:[new et(o,1-l),new et(h,1-u),new et(d,1-p),new et(g,1-m)]}};function F0(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Sa=class i extends da{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Gi=class i extends Re{constructor(t=[new et(0,-.5),new et(.5,0),new et(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ue(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,u=new D,f=new et,d=new D,p=new D,_=new D,g=0,m=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:g=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,d.x=m*1,d.y=-g,d.z=m*0,_.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:g=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,d.x=m*1,d.y=-g,d.z=m*0,p.copy(d),d.x+=_.x,d.y+=_.y,d.z+=_.z,d.normalize(),l.push(d.x,d.y,d.z),_.copy(p)}for(let v=0;v<=e;v++){let S=n+v*h*s,y=Math.sin(S),E=Math.cos(S);for(let w=0;w<=t.length-1;w++){u.x=t[w].x*y,u.y=t[w].y,u.z=t[w].x*E,a.push(u.x,u.y,u.z),f.x=v/e,f.y=w/(t.length-1),o.push(f.x,f.y);let x=l[3*w+0]*y,b=l[3*w+1],I=l[3*w+0]*E;c.push(x,b,I)}}for(let v=0;v<e;v++)for(let S=0;S<t.length-1;S++){let y=S+v*t.length,E=y,w=y+t.length,x=y+t.length+1,b=y+1;r.push(E,w,b),r.push(x,b,w)}this.setIndex(r),this.setAttribute("position",new qt(a,3)),this.setAttribute("uv",new qt(o,2)),this.setAttribute("normal",new qt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},wa=class i extends da{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Ta=class i extends Re{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,f=e/l,d=[],p=[],_=[],g=[];for(let m=0;m<h;m++){let v=m*f-a;for(let S=0;S<c;S++){let y=S*u-r;p.push(y,-v,0),_.push(0,0,1),g.push(S/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<o;v++){let S=v+c*m,y=v+c*(m+1),E=v+1+c*(m+1),w=v+1+c*m;d.push(S,y,w),d.push(y,E,w)}this.setIndex(d),this.setAttribute("position",new qt(p,3)),this.setAttribute("normal",new qt(_,3)),this.setAttribute("uv",new qt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Ea=class i extends Re{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],u=t,f=(e-t)/s,d=new D,p=new et;for(let _=0;_<=s;_++){for(let g=0;g<=n;g++){let m=r+g/n*a;d.x=u*Math.cos(m),d.y=u*Math.sin(m),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/e+1)/2,p.y=(d.y/e+1)/2,h.push(p.x,p.y)}u+=f}for(let _=0;_<s;_++){let g=_*(n+1);for(let m=0;m<n;m++){let v=m+g,S=v,y=v+n+1,E=v+n+2,w=v+1;o.push(S,y,w),o.push(y,E,w)}}this.setIndex(o),this.setAttribute("position",new qt(l,3)),this.setAttribute("normal",new qt(c,3)),this.setAttribute("uv",new qt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var bi=class i extends Re{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new D,f=new D,d=[],p=[],_=[],g=[];for(let m=0;m<=n;m++){let v=[],S=m/n,y=a+S*o,E=t*Math.cos(y),w=Math.sqrt(t*t-E*E),x=0;m===0&&a===0?x=.5/e:m===n&&l===Math.PI&&(x=-.5/e);for(let b=0;b<=e;b++){let I=b/e,R=s+I*r;u.x=-w*Math.cos(R),u.y=E,u.z=w*Math.sin(R),p.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),g.push(I+x,1-S),v.push(c++)}h.push(v)}for(let m=0;m<n;m++)for(let v=0;v<e;v++){let S=h[m][v+1],y=h[m][v],E=h[m+1][v],w=h[m+1][v+1];(m!==0||a>0)&&d.push(S,y,w),(m!==n-1||l<Math.PI)&&d.push(y,E,w)}this.setIndex(d),this.setAttribute("position",new qt(p,3)),this.setAttribute("normal",new qt(_,3)),this.setAttribute("uv",new qt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var $n=class i extends Re{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],f=new D,d=new D,p=new D;for(let _=0;_<=n;_++){let g=a+_/n*o;for(let m=0;m<=s;m++){let v=m/s*r;d.x=(t+e*Math.cos(g))*Math.cos(v),d.y=(t+e*Math.cos(g))*Math.sin(v),d.z=e*Math.sin(g),c.push(d.x,d.y,d.z),f.x=t*Math.cos(v),f.y=t*Math.sin(v),p.subVectors(d,f).normalize(),h.push(p.x,p.y,p.z),u.push(m/s),u.push(_/n)}}for(let _=1;_<=n;_++)for(let g=1;g<=s;g++){let m=(s+1)*_+g-1,v=(s+1)*(_-1)+g-1,S=(s+1)*(_-1)+g,y=(s+1)*_+g;l.push(m,v,y),l.push(v,S,y)}this.setIndex(l),this.setAttribute("position",new qt(c,3)),this.setAttribute("normal",new qt(h,3)),this.setAttribute("uv",new qt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Aa=class i extends Re{constructor(t=new xa(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new D,l=new D,c=new et,h=new D,u=[],f=[],d=[],p=[];_(),this.setIndex(p),this.setAttribute("position",new qt(u,3)),this.setAttribute("normal",new qt(f,3)),this.setAttribute("uv",new qt(d,2));function _(){for(let S=0;S<e;S++)g(S);g(r===!1?e:0),v(),m()}function g(S){h=t.getPointAt(S/e,h);let y=a.normals[S],E=a.binormals[S];for(let w=0;w<=s;w++){let x=w/s*Math.PI*2,b=Math.sin(x),I=-Math.cos(x);l.x=I*y.x+b*E.x,l.y=I*y.y+b*E.y,l.z=I*y.z+b*E.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function m(){for(let S=1;S<=e;S++)for(let y=1;y<=s;y++){let E=(s+1)*(S-1)+(y-1),w=(s+1)*S+(y-1),x=(s+1)*S+y,b=(s+1)*(S-1)+y;p.push(E,w,b),p.push(w,x,b)}}function v(){for(let S=0;S<=e;S++)for(let y=0;y<=s;y++)c.x=S/e,c.y=y/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new rl[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Hs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Ff(s))s.isRenderTargetTexture?(jt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Ff(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function wn(i){let t={};for(let e=0;e<i.length;e++){let n=Hs(i[e]);for(let s in n)t[s]=n[s]}return t}function Ff(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function O0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function ou(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ye.workingColorSpace}var Gs={clone:Hs,merge:wn},B0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,z0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Me=class extends ki{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=B0,this.fragmentShader=z0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Hs(t.uniforms),this.uniformsGroups=O0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Nt().setHex(s.value);break;case"v2":this.uniforms[n].value=new et().fromArray(s.value);break;case"v3":this.uniforms[n].value=new D().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ae().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ie().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Te().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ol=class extends Me{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ss=class extends ki{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Nt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ac,this.normalScale=new et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var ll=class extends ki{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=md,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},cl=class extends ki{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function hr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function No(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var rs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},hl=class extends rs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Mh,endingEnd:Mh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case bh:r=t,o=2*e-n;break;case Sh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case bh:a=t,l=2*n-e;break;case Sh:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-e)/(s-e),_=p*p,g=_*p,m=-f*g+2*f*_-f*p,v=(1+f)*g+(-1.5-2*f)*_+(-.5+f)*p+1,S=(-1-d)*g+(1.5+d)*_+.5*p,y=d*g-d*_;for(let E=0;E!==o;++E)r[E]=m*a[h+E]+v*a[c+E]+S*a[l+E]+y*a[u+E];return r}},ul=class extends rs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}},fl=class extends rs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},dl=class extends rs{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-e)/(s-e),_=1-p;for(let g=0;g!==o;++g)r[g]=a[c+g]*_+a[l+g]*p;return r}let f=o*2,d=t-1;for(let p=0;p!==o;++p){let _=a[c+p],g=a[l+p],m=d*f+p*2,v=u[m],S=u[m+1],y=t*f+p*2,E=h[y],w=h[y+1],x=H0(n,e,v,E,s);r[p]=Dd(x,_,S,w,g)}return r}};function Dd(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function k0(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function H0(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Dd(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=k0(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Gn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=hr(e,this.TimeBufferType),this.values=hr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:hr(t.times,Array),values:hr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),No(t.settings)&&(n.settings={inTangents:hr(t.settings.inTangents,Array),outTangents:hr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new fl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ul(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new hl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new dl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case na:e=this.InterpolantFactoryMethodDiscrete;break;case Zo:e=this.InterpolantFactoryMethodLinear;break;case Bo:e=this.InterpolantFactoryMethodSmooth;break;case yh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return jt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return na;case this.InterpolantFactoryMethodLinear:return Zo;case this.InterpolantFactoryMethodSmooth:return Bo;case this.InterpolantFactoryMethodBezier:return yh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;No(this.settings)&&(Of(this.settings.inTangents,t),Of(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;No(this.settings)&&(Bf(this.settings.inTangents,t),Bf(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Jt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Jt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Jt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Jt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Hp(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Jt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Bo,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*n,f=u-n,d=u+n;for(let p=0;p!==n;++p){let _=e[u+p];if(_!==e[f+p]||_!==e[d+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,f=a*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,No(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Of(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Bf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Gn.prototype.ValueTypeName="";Gn.prototype.TimeBufferType=Float32Array;Gn.prototype.ValueBufferType=Float32Array;Gn.prototype.DefaultInterpolation=Zo;var as=class extends Gn{constructor(t,e,n){super(t,e,n)}};as.prototype.ValueTypeName="bool";as.prototype.ValueBufferType=Array;as.prototype.DefaultInterpolation=na;as.prototype.InterpolantFactoryMethodLinear=void 0;as.prototype.InterpolantFactoryMethodSmooth=void 0;var pl=class extends Gn{constructor(t,e,n,s){super(t,e,n,s)}};pl.prototype.ValueTypeName="color";var ml=class extends Gn{constructor(t,e,n,s){super(t,e,n,s)}};ml.prototype.ValueTypeName="number";var gl=class extends rs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Cn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ra=class extends Gn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new gl(this.times,this.values,this.getValueSize(),t)}};Ra.prototype.ValueTypeName="quaternion";Ra.prototype.InterpolantFactoryMethodSmooth=void 0;var os=class extends Gn{constructor(t,e,n){super(t,e,n)}};os.prototype.ValueTypeName="string";os.prototype.ValueBufferType=Array;os.prototype.DefaultInterpolation=na;os.prototype.InterpolantFactoryMethodLinear=void 0;os.prototype.InterpolantFactoryMethodSmooth=void 0;var xl=class extends Gn{constructor(t,e,n,s){super(t,e,n,s)}};xl.prototype.ValueTypeName="vector";var _l=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],p=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Nd=new _l,vl=class{constructor(t){this.manager=t!==void 0?t:Nd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};vl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Rr=class extends mn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Nt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ds=class extends Rr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(mn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Nt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},vh=new Te,zf=new D,kf=new D,Ca=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new et(512,512),this.mapType=Ln,this.map=null,this.mapPass=null,this.matrix=new Te,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ns,this._frameExtents=new et(1,1),this._viewportCount=1,this._viewports=[new Ae(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;zf.setFromMatrixPosition(t.matrixWorld),e.position.copy(zf),kf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(kf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){vh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(vh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===mr||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(vh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Uo=new D,Fo=new Cn,mi=new D,Pa=class extends mn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Te,this.projectionMatrix=new Te,this.projectionMatrixInverse=new Te,this.coordinateSystem=qn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Uo,Fo,mi),mi.x===1&&mi.y===1&&mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Uo,Fo,mi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Uo,Fo,mi),mi.x===1&&mi.y===1&&mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Uo,Fo,mi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ts=new D,Hf=new et,Gf=new et,hn=class extends Pa{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Jo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Yc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Jo*2*Math.atan(Math.tan(Yc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ts.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ts.x,ts.y).multiplyScalar(-t/ts.z),ts.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ts.x,ts.y).multiplyScalar(-t/ts.z)}getViewSize(t,e){return this.getViewBounds(t,Hf,Gf),e.subVectors(Gf,Hf)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Yc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Rh=class extends Ca{constructor(){super(new hn(90,1,.5,500)),this.isPointLightShadow=!0}},Ns=class extends Rr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Rh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Us=class extends Pa{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ch=class extends Ca{constructor(){super(new Us(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Vi=class extends Rr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(mn.DEFAULT_UP),this.updateMatrix(),this.target=new mn,this.shadow=new Ch}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Fs=class extends Re{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var ur=-90,fr=1,Cr=class extends mn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new hn(ur,fr,t,e);s.layers=this.layers,this.add(s);let r=new hn(ur,fr,t,e);r.layers=this.layers,this.add(r);let a=new hn(ur,fr,t,e);a.layers=this.layers,this.add(a);let o=new hn(ur,fr,t,e);o.layers=this.layers,this.add(o);let l=new hn(ur,fr,t,e);l.layers=this.layers,this.add(l);let c=new hn(ur,fr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===qn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===mr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},yl=class extends hn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},Ia=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=G0.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function G0(){this._document.hidden===!1&&this.reset()}var lu="\\[\\]\\.:\\/",V0=new RegExp("["+lu+"]","g"),cu="[^"+lu+"]",W0="[^"+lu.replace("\\.","")+"]",X0=/((?:WC+[\/:])*)/.source.replace("WC",cu),q0=/(WCOD+)?/.source.replace("WCOD",W0),Y0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",cu),$0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",cu),Z0=new RegExp("^"+X0+q0+Y0+$0+"$"),J0=["material","materials","bones","map"],Oo=["__proto__","constructor","prototype"],Ph=class{constructor(t,e,n){let s=n||ke.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ke=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(V0,"")}static parseTrackName(t){let e=Z0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);J0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){jt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Oo.includes(n)||Oo.includes(e.objectIndex)||Oo.includes(s)||Oo.includes(r)){Jt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Jt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Jt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Jt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Jt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Jt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Jt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Jt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ke.Composite=Ph;ke.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ke.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ke.prototype.GetterByBindingType=[ke.prototype._getValue_direct,ke.prototype._getValue_array,ke.prototype._getValue_arrayElement,ke.prototype._getValue_toArray];ke.prototype.SetterByBindingTypeAndVersioning=[[ke.prototype._setValue_direct,ke.prototype._setValue_direct_setNeedsUpdate,ke.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_array,ke.prototype._setValue_array_setNeedsUpdate,ke.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_arrayElement,ke.prototype._setValue_arrayElement_setNeedsUpdate,ke.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_fromArray,ke.prototype._setValue_fromArray_setNeedsUpdate,ke.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var M1=new Float32Array(1);var Vf=new Te,La=class{constructor(t,e,n=0,s=1/0){this.ray=new br(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new _r,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Jt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Vf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Vf),this}intersectObject(t,e=!0,n=[]){return Ih(t,this,n,e),n.sort(Wf),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Ih(t[s],this,n,e);return n.sort(Wf),n}};function Wf(i,t){return i.distance-t.distance}function Ih(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Ih(r[a],t,e,!0)}}var mu=class mu{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};mu.prototype.isMatrix2=!0;var Lh=mu;function hu(i,t,e,n){let s=K0(n);switch(e){case Kh:return i*t;case El:return i*t/s.components*s.byteLength;case Al:return i*t/s.components*s.byteLength;case hs:return i*t*2/s.components*s.byteLength;case Rl:return i*t*2/s.components*s.byteLength;case jh:return i*t*3/s.components*s.byteLength;case Dn:return i*t*4/s.components*s.byteLength;case Cl:return i*t*4/s.components*s.byteLength;case Fa:case Oa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ba:case za:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Il:case Dl:return Math.max(i,16)*Math.max(t,8)/4;case Pl:case Ll:return Math.max(i,8)*Math.max(t,8)/2;case Nl:case Ul:case Ol:case Bl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Fl:case ka:case zl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case kl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Hl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Gl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Vl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Wl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Xl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ql:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Yl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case $l:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Zl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Jl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Kl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case jl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ql:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case tc:case ec:case nc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case ic:case sc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ha:case rc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function K0(i){switch(i){case Ln:case Yh:return{byteLength:1,components:1};case Ir:case $h:case rn:return{byteLength:2,components:1};case wl:case Tl:return{byteLength:2,components:4};case ai:case Sl:case xn:return{byteLength:4,components:1};case Zh:case Jh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?jt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function np(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function rm(i){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,f=h.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,h,u),l.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,c,h){let u=c.array,f=c.updateRanges;if(i.bindBuffer(h,l),f.length===0)i.bufferSubData(h,0,u);else{f.sort(s);let d=0;for(let p=1;p<f.length;p++){let _=f[d],g=f[p];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++d,f[d]=g)}f.length=d+1;for(let p=0,_=f.length;p<_;p++){let g=f[p];i.bufferSubData(h,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var am=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,om=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,lm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,cm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,hm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,um=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,fm=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,dm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,pm=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,mm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,gm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,xm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,_m=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,vm=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,ym=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Mm=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,bm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Sm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,wm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Tm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Em=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Am=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Rm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Cm=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Pm=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Im=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Lm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Dm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Nm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Um="gl_FragColor = linearToOutputTexel( gl_FragColor );",Fm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Om=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Bm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,zm=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,km=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Hm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Gm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Vm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Wm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Xm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,qm=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Ym=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$m=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Zm=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Jm=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,Km=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,jm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Qm=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,tg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,eg=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ng=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,ig=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,sg=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,rg=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,ag=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,og=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,lg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,cg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ug=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,fg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,dg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,pg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,mg=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,gg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,xg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,_g=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,vg=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,yg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mg=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,bg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,wg=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Tg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Eg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ag=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Rg=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Cg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Pg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ig=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Lg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Dg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ng=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Ug=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Fg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Og=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Bg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,zg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,kg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Hg=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Gg=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Vg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Wg=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Xg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,qg=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Yg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,$g=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Zg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Jg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Kg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,jg=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Qg=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,tx=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,ex=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,nx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,ix=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,sx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,rx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ax=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ox=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lx=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ux=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,fx=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,dx=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,px=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,mx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,gx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xx=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,_x=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,vx=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,yx=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Mx=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,bx=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Sx=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,wx=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Tx=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Ex=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Ax=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Rx=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Cx=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Px=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ix=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Lx=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Dx=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Nx=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Ux=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Fx=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Ox=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Bx=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,he={alphahash_fragment:am,alphahash_pars_fragment:om,alphamap_fragment:lm,alphamap_pars_fragment:cm,alphatest_fragment:hm,alphatest_pars_fragment:um,aomap_fragment:fm,aomap_pars_fragment:dm,batching_pars_vertex:pm,batching_vertex:mm,begin_vertex:gm,beginnormal_vertex:xm,bsdfs:_m,iridescence_fragment:vm,bumpmap_pars_fragment:ym,clipping_planes_fragment:Mm,clipping_planes_pars_fragment:bm,clipping_planes_pars_vertex:Sm,clipping_planes_vertex:wm,color_fragment:Tm,color_pars_fragment:Em,color_pars_vertex:Am,color_vertex:Rm,common:Cm,defaultnormal_vertex:Pm,displacementmap_pars_vertex:Im,displacementmap_vertex:Lm,emissivemap_fragment:Dm,emissivemap_pars_fragment:Nm,colorspace_fragment:Um,colorspace_pars_fragment:Fm,envmap_fragment:Om,envmap_common_pars_fragment:Bm,envmap_pars_fragment:zm,envmap_pars_vertex:km,envmap_physical_pars_fragment:Km,envmap_vertex:Hm,fog_vertex:Gm,fog_pars_vertex:Vm,fog_fragment:Wm,fog_pars_fragment:Xm,gradientmap_pars_fragment:qm,lightmap_pars_fragment:Ym,lights_lambert_fragment:$m,lights_lambert_pars_fragment:Zm,lights_pars_begin:Jm,lights_toon_fragment:jm,lights_toon_pars_fragment:Qm,lights_phong_fragment:tg,lights_phong_pars_fragment:eg,lights_physical_fragment:ng,lights_physical_pars_fragment:ig,lights_fragment_begin:sg,lights_fragment_maps:rg,lights_fragment_end:ag,lightprobes_pars_fragment:og,logdepthbuf_fragment:lg,logdepthbuf_pars_fragment:cg,logdepthbuf_pars_vertex:hg,logdepthbuf_vertex:ug,map_fragment:fg,map_pars_fragment:dg,map_particle_fragment:pg,map_particle_pars_fragment:mg,metalnessmap_fragment:gg,metalnessmap_pars_fragment:xg,morphinstance_vertex:_g,morphcolor_vertex:vg,morphnormal_vertex:yg,morphtarget_pars_vertex:Mg,morphtarget_vertex:bg,normal_fragment_begin:Sg,normal_fragment_maps:wg,normal_pars_fragment:Tg,normal_pars_vertex:Eg,normal_vertex:Ag,normalmap_pars_fragment:Rg,clearcoat_normal_fragment_begin:Cg,clearcoat_normal_fragment_maps:Pg,clearcoat_pars_fragment:Ig,iridescence_pars_fragment:Lg,opaque_fragment:Dg,packing:Ng,premultiplied_alpha_fragment:Ug,project_vertex:Fg,dithering_fragment:Og,dithering_pars_fragment:Bg,roughnessmap_fragment:zg,roughnessmap_pars_fragment:kg,shadowmap_pars_fragment:Hg,shadowmap_pars_vertex:Gg,shadowmap_vertex:Vg,shadowmask_pars_fragment:Wg,skinbase_vertex:Xg,skinning_pars_vertex:qg,skinning_vertex:Yg,skinnormal_vertex:$g,specularmap_fragment:Zg,specularmap_pars_fragment:Jg,tonemapping_fragment:Kg,tonemapping_pars_fragment:jg,transmission_fragment:Qg,transmission_pars_fragment:tx,uv_pars_fragment:ex,uv_pars_vertex:nx,uv_vertex:ix,worldpos_vertex:sx,background_vert:rx,background_frag:ax,backgroundCube_vert:ox,backgroundCube_frag:lx,cube_vert:cx,cube_frag:hx,depth_vert:ux,depth_frag:fx,distance_vert:dx,distance_frag:px,equirect_vert:mx,equirect_frag:gx,linedashed_vert:xx,linedashed_frag:_x,meshbasic_vert:vx,meshbasic_frag:yx,meshlambert_vert:Mx,meshlambert_frag:bx,meshmatcap_vert:Sx,meshmatcap_frag:wx,meshnormal_vert:Tx,meshnormal_frag:Ex,meshphong_vert:Ax,meshphong_frag:Rx,meshphysical_vert:Cx,meshphysical_frag:Px,meshtoon_vert:Ix,meshtoon_frag:Lx,points_vert:Dx,points_frag:Nx,shadow_vert:Ux,shadow_frag:Fx,sprite_vert:Ox,sprite_frag:Bx},Wa=class extends Ze{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ha(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Sr(5,5,5),r=new Me({name:"CubemapFromEquirect",uniforms:Hs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:gn,blending:Wi});r.uniforms.tEquirect.value=e;let a=new fe(s,r),o=e.minFilter;return e.minFilter===zs&&(e.minFilter=pn),new Cr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},hc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Cr(1,10,null),this._boxMesh=new fe(new Sr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Xi||t.mapping===cs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Fd(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ud(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Fd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ud(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function uc(i,t,e){return new Wa(i,{minFilter:zs,generateMipmaps:t,type:rn,colorSpace:ia,depthBuffer:e})}function Ur(i,t,e){return new Me({name:i,uniforms:t,vertexShader:he.cube_vert,fragmentShader:e,side:gn,blending:Wi,depthTest:!1,depthWrite:!1})}function Ud(i){return Ur(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Fd(i){return Ur(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var zx=256,Od=256,kx=512,_u=class{constructor(t){this._cubeMapGenerator=new hc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(oc(6/r),16),zx),o=Math.min(2*a,Od),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=uc(a,!1,!1),n.texture.minFilter=pn);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Hx());let f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(u.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Xi||t.mapping===cs?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(oc(s),Od),kx);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=uc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Hx(){return Ur("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var At={common:{diffuse:{value:new Nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ie}},envmap:{envMap:{value:null},envMapRotation:{value:new ie},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ie}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ie}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ie},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ie},normalScale:{value:new et(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ie},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ie}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ie}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ie}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Nt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0},uvTransform:{value:new ie}},sprite:{diffuse:{value:new Nt(16777215)},opacity:{value:1},center:{value:new et(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}}},Ei={basic:{uniforms:wn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.fog]),vertexShader:he.meshbasic_vert,fragmentShader:he.meshbasic_frag},lambert:{uniforms:wn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new Nt(0)},envMapIntensity:{value:1}}]),vertexShader:he.meshlambert_vert,fragmentShader:he.meshlambert_frag},phong:{uniforms:wn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new Nt(0)},specular:{value:new Nt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:he.meshphong_vert,fragmentShader:he.meshphong_frag},standard:{uniforms:wn([At.common,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.roughnessmap,At.metalnessmap,At.fog,At.lights,{emissive:{value:new Nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag},toon:{uniforms:wn([At.common,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.gradientmap,At.fog,At.lights,{emissive:{value:new Nt(0)}}]),vertexShader:he.meshtoon_vert,fragmentShader:he.meshtoon_frag},matcap:{uniforms:wn([At.common,At.bumpmap,At.normalmap,At.displacementmap,At.fog,{matcap:{value:null}}]),vertexShader:he.meshmatcap_vert,fragmentShader:he.meshmatcap_frag},points:{uniforms:wn([At.points,At.fog]),vertexShader:he.points_vert,fragmentShader:he.points_frag},dashed:{uniforms:wn([At.common,At.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:he.linedashed_vert,fragmentShader:he.linedashed_frag},depth:{uniforms:wn([At.common,At.displacementmap]),vertexShader:he.depth_vert,fragmentShader:he.depth_frag},normal:{uniforms:wn([At.common,At.bumpmap,At.normalmap,At.displacementmap,{opacity:{value:1}}]),vertexShader:he.meshnormal_vert,fragmentShader:he.meshnormal_frag},sprite:{uniforms:wn([At.sprite,At.fog]),vertexShader:he.sprite_vert,fragmentShader:he.sprite_frag},background:{uniforms:{uvTransform:{value:new ie},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:he.background_vert,fragmentShader:he.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ie}},vertexShader:he.backgroundCube_vert,fragmentShader:he.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:he.cube_vert,fragmentShader:he.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:he.equirect_vert,fragmentShader:he.equirect_frag},distance:{uniforms:wn([At.common,At.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:he.distance_vert,fragmentShader:he.distance_frag},shadow:{uniforms:wn([At.lights,At.fog,{color:{value:new Nt(0)},opacity:{value:1}}]),vertexShader:he.shadow_vert,fragmentShader:he.shadow_frag}};Ei.physical={uniforms:wn([Ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ie},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ie},clearcoatNormalScale:{value:new et(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ie},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ie},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ie},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ie},sheen:{value:0},sheenColor:{value:new Nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ie},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ie},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ie},transmissionSamplerSize:{value:new et},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ie},attenuationDistance:{value:0},attenuationColor:{value:new Nt(0)},specularColor:{value:new Nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ie},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ie},anisotropyVector:{value:new et},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ie}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag};var lc={r:0,b:0,g:0},Gx=new Te,ip=new ie;ip.set(-1,0,0,0,1,0,0,0,1);function Vx(i,t,e,n,s,r){let a=new Nt(0),o=s===!0?0:1,l,c,h=null,u=0,f=null,d=new WeakMap,p=null;function _(E){let w=E.isScene===!0?E.background:null;if(w&&w.isTexture){let x=w.mapping;(x===Xi||x===cs||x===Na||x===Ua)&&E.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=g(E):w=t.get(w)}return w}function g(E){let w=E.background,x=d.get(E);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},d.set(E,x));let b=E.backgroundBlurriness;if(x.texture!==w||x.version!==w.pmremVersion||x.blurriness!==b){let I=w.image;if(!(I&&(w.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;p===null&&(p=new _u(i)),x.renderTarget=p.fromTexture(w,b,x.renderTarget),x.texture!==w&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),w.addEventListener("dispose",x.onTextureDispose),x.texture=w),x.version=w.pmremVersion,x.blurriness=b}return x.renderTarget.texture}function m(E){let w=!1,x=_(E);x===null?S(a,o):x&&x.isColor&&(S(x,1),w=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(E,w){let x=_(w);x&&x.isCubeTexture?(c===void 0&&(c=new fe(new Sr(1,1,1),new Me({name:"BackgroundCubeMaterial",uniforms:Hs(Ei.backgroundCube.uniforms),vertexShader:Ei.backgroundCube.vertexShader,fragmentShader:Ei.backgroundCube.fragmentShader,side:gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,I,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Gx.makeRotationFromEuler(w.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(ip),c.material.toneMapped=ye.getTransfer(x.colorSpace)!==Le,(h!==x||u!==x.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,u=x.version,f=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new fe(new Ta(2,2),new Me({name:"BackgroundMaterial",uniforms:Hs(Ei.background.uniforms),vertexShader:Ei.background.vertexShader,fragmentShader:Ei.background.fragmentShader,side:ls,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=ye.getTransfer(x.colorSpace)!==Le,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||u!==x.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,u=x.version,f=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function S(E,w){E.getRGB(lc,ou(i)),e.buffers.color.setClear(lc.r,lc.g,lc.b,w,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(E,w=1){a.set(E),o=w,S(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,S(a,o)},render:m,addToRenderList:v,dispose:y}}function Wx(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(C,N,P,U,z){let V=!1,B=u(C,U,P,N);r!==B&&(r=B,c(r.object)),V=d(C,U,P,z),V&&p(C,U,P,z),z!==null&&t.update(z,i.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,y(C,N,P,U),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function l(){return i.createVertexArray()}function c(C){return i.bindVertexArray(C)}function h(C){return i.deleteVertexArray(C)}function u(C,N,P,U){let z=U.wireframe===!0,V=n[N.id];V===void 0&&(V={},n[N.id]=V);let B=C.isInstancedMesh===!0?C.id:0,Y=V[B];Y===void 0&&(Y={},V[B]=Y);let W=Y[P.id];W===void 0&&(W={},Y[P.id]=W);let q=W[z];return q===void 0&&(q=f(l()),W[z]=q),q}function f(C){let N=[],P=[],U=[];for(let z=0;z<e;z++)N[z]=0,P[z]=0,U[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:P,attributeDivisors:U,object:C,attributes:{},index:null}}function d(C,N,P,U){let z=r.attributes,V=N.attributes,B=0,Y=P.getAttributes();for(let W in Y)if(Y[W].location>=0){let at=z[W],mt=V[W];if(mt===void 0&&(W==="instanceMatrix"&&C.instanceMatrix&&(mt=C.instanceMatrix),W==="instanceColor"&&C.instanceColor&&(mt=C.instanceColor)),at===void 0||at.attribute!==mt||mt&&at.data!==mt.data)return!0;B++}return r.attributesNum!==B||r.index!==U}function p(C,N,P,U){let z={},V=N.attributes,B=0,Y=P.getAttributes();for(let W in Y)if(Y[W].location>=0){let at=V[W];at===void 0&&(W==="instanceMatrix"&&C.instanceMatrix&&(at=C.instanceMatrix),W==="instanceColor"&&C.instanceColor&&(at=C.instanceColor));let mt={};mt.attribute=at,at&&at.data&&(mt.data=at.data),z[W]=mt,B++}r.attributes=z,r.attributesNum=B,r.index=U}function _(){let C=r.newAttributes;for(let N=0,P=C.length;N<P;N++)C[N]=0}function g(C){m(C,0)}function m(C,N){let P=r.newAttributes,U=r.enabledAttributes,z=r.attributeDivisors;P[C]=1,U[C]===0&&(i.enableVertexAttribArray(C),U[C]=1),z[C]!==N&&(i.vertexAttribDivisor(C,N),z[C]=N)}function v(){let C=r.newAttributes,N=r.enabledAttributes;for(let P=0,U=N.length;P<U;P++)N[P]!==C[P]&&(i.disableVertexAttribArray(P),N[P]=0)}function S(C,N,P,U,z,V,B){B===!0?i.vertexAttribIPointer(C,N,P,z,V):i.vertexAttribPointer(C,N,P,U,z,V)}function y(C,N,P,U){_();let z=U.attributes,V=P.getAttributes(),B=N.defaultAttributeValues;for(let Y in V){let W=V[Y];if(W.location>=0){let q=z[Y];if(q===void 0&&(Y==="instanceMatrix"&&C.instanceMatrix&&(q=C.instanceMatrix),Y==="instanceColor"&&C.instanceColor&&(q=C.instanceColor)),q!==void 0){let at=q.normalized,mt=q.itemSize,Yt=t.get(q);if(Yt===void 0)continue;let Z=Yt.buffer,_t=Yt.type,lt=Yt.bytesPerElement,Ut=_t===i.INT||_t===i.UNSIGNED_INT||q.gpuType===Sl;if(q.isInterleavedBufferAttribute){let ht=q.data,It=ht.isInterleavedBuffer===!0?ht.stride:ht.itemSize,le=q.offset;if(ht.isInstancedInterleavedBuffer||ht.isInstancedBufferAttribute){for(let Ht=0;Ht<W.locationSize;Ht++)m(W.location+Ht,ht.meshPerAttribute);C.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let Ht=0;Ht<W.locationSize;Ht++)g(W.location+Ht);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let Ht=0;Ht<W.locationSize;Ht++)S(W.location+Ht,mt/W.locationSize,_t,at,It*lt,(le+mt/W.locationSize*Ht)*lt,Ut)}else{if(q.isInstancedBufferAttribute){for(let ht=0;ht<W.locationSize;ht++)m(W.location+ht,q.meshPerAttribute);C.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let ht=0;ht<W.locationSize;ht++)g(W.location+ht);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let ht=0;ht<W.locationSize;ht++)S(W.location+ht,mt/W.locationSize,_t,at,mt*lt,mt/W.locationSize*ht*lt,Ut)}}else if(B!==void 0){let at=B[Y];if(at!==void 0)switch(at.length){case 2:i.vertexAttrib2fv(W.location,at);break;case 3:i.vertexAttrib3fv(W.location,at);break;case 4:i.vertexAttrib4fv(W.location,at);break;default:i.vertexAttrib1fv(W.location,at)}}}}v()}function E(){I();for(let C in n){let N=n[C];for(let P in N){let U=N[P];for(let z in U){let V=U[z];for(let B in V)h(V[B].object),delete V[B];delete U[z]}}delete n[C]}}function w(C){if(n[C.id]===void 0)return;let N=n[C.id];for(let P in N){let U=N[P];for(let z in U){let V=U[z];for(let B in V)h(V[B].object),delete V[B];delete U[z]}}delete n[C.id]}function x(C){for(let N in n){let P=n[N];for(let U in P){let z=P[U];if(z[C.id]===void 0)continue;let V=z[C.id];for(let B in V)h(V[B].object),delete V[B];delete z[C.id]}}}function b(C){for(let N in n){let P=n[N],U=C.isInstancedMesh===!0?C.id:0,z=P[U];if(z!==void 0){for(let V in z){let B=z[V];for(let Y in B)h(B[Y].object),delete B[Y];delete z[V]}delete P[U],Object.keys(P).length===0&&delete n[N]}}}function I(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:R,dispose:E,releaseStatesOfGeometry:w,releaseStatesOfObject:b,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:g,disableUnusedAttributes:v}}function Xx(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function qx(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==Dn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let b=x===rn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==Ln&&x!==xn&&!b&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(jt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&jt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&jt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:v,maxVaryings:S,maxFragmentUniforms:y,maxSamples:E,samples:w}}function Yx(i){let t=this,e=null,n=0,s=!1,r=!1,a=new zn,o=new ie,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let p=u.clippingPlanes,_=u.clipIntersection,g=u.clipShadows,m=i.get(u);if(!s||p===null||p.length===0||r&&!g)r?h(null):c();else{let v=r?0:n,S=v*4,y=m.clippingState||null;l.value=y,y=h(p,f,S,d);for(let E=0;E!==S;++E)y[E]=e[E];m.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,p){let _=u!==null?u.length:0,g=null;if(_!==0){if(g=l.value,p!==!0||g===null){let m=d+_*4,v=f.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<m)&&(g=new Float32Array(m));for(let S=0,y=d;S!==_;++S,y+=4)a.copy(u[S]).applyMatrix4(v,o),a.normal.toArray(g,y),g[y+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}var Bd=256,$x=3,Zx=20,sp=256,rp=16,Jx=3,Kx=new D,jx=new Nt,Nr=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new hc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=Kx}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(jx));let g=new Cr(n,s,h);return g.position.copy(o),g.update(l,t),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=p,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Bd,oc(t))}_fromTexture(t,e){t.mapping===Xi||t.mapping===cs?this._setSize(t.image.length===0?Bd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=uc(t,!1,!1),n=Math.log2(t)-$x;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=uc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Qx(),this._integrationMaterial=t_());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/rp);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Jx)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(sp*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=e_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function Qx(){return Ur("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${sp}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function t_(){return Ur("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:rp}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function e_(){return Ur("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Zx}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function n_(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===Na||d===Ua)if(t.has(f)){let p=t.get(f).texture;return o(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let _=new Wa(p.height);return _.fromEquirectangularTexture(i,f),t.set(f,_),f.addEventListener("dispose",c),o(_.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,p=d===Na||d===Ua,_=d===Xi||d===cs;if(p||_){let g=e.get(f),m=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return n===null&&(n=new Nr(i)),g=p?n.fromEquirectangular(f,g):n.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),g.texture;if(g!==void 0)return g.texture;{let v=f.image;return p&&v&&v.height>0||_&&v&&l(v)?(n===null&&(n=new Nr(i)),g=p?n.fromEquirectangular(f):n.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),f.addEventListener("dispose",h),g.texture):null}}}return f}function o(f,d){return d===Na?f.mapping=Xi:d===Ua&&(f.mapping=cs),f}function l(f){let d=0,p=6;for(let _=0;_<p;_++)f[_]!==void 0&&d++;return d===p}function c(f){let d=f.target;d.removeEventListener("dispose",c);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function i_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&xi("WebGLRenderer: "+n+" extension not supported."),s}}}function s_(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let _=r.get(p);_&&(t.remove(_),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),e.memory.geometries++),_}function h(p){let _=p.attributes;for(let g in _)t.update(_[g],i.ARRAY_BUFFER)}function u(p){let _=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let v=_!==null?_.count:g.count-1,S=g.count>=65535?Mr:yr,y=new S(Math.ceil(v/3)*6,1),E=y.array;if(_!==null){let x=_.array;m=_.version;for(let b=0,I=0;b<v;b+=3){let R=x[b+0],C=x[b+1],N=x[b+2];E[I++]=R,E[I++]=C,E[I++]=C,E[I++]=N,E[I++]=N,E[I++]=R}}else{m=g.version;for(let x=0,b=0;x<v;x+=3){let I=x+0,R=x+1,C=x+2;E[b++]=I,E[b++]=R,E[b++]=R,E[b++]=C,E[b++]=C,E[b++]=I}}y.version=m;let w=r.get(p);w&&t.remove(w),r.set(p,y)}function f(p){let _=r.get(p);if(_){let g=p.index;g!==null&&_.version<g.version&&u(p)}else u(p);return r.get(p)}function d(){for(let p in s){let _=s[p].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function r_(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,f){i.drawElements(n,f,r,u*a),e.update(f,n,1)}function c(u,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,u*a,d),e.update(f,n,d))}function h(u,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let _=0;for(let g=0;g<d;g++)_+=f[g];e.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function a_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Jt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function o_(i,t,e){let n=new WeakMap,s=new Ae;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==u){let I=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",I)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],S=0;d===!0&&(S=1),p===!0&&(S=2),_===!0&&(S=3);let y=o.attributes.position.count*S,E=1;y>t.maxTextureSize&&(E=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let w=new Float32Array(y*E*4*u),x=new aa(w,y,E,u);x.type=xn,x.needsUpdate=!0;let b=S*4;for(let R=0;R<u;R++){let C=g[R],N=m[R],P=v[R],U=y*E*4*R;for(let z=0;z<C.count;z++){let V=z*b;d===!0&&(s.fromBufferAttribute(C,z),w[U+V+0]=s.x,w[U+V+1]=s.y,w[U+V+2]=s.z,w[U+V+3]=0),p===!0&&(s.fromBufferAttribute(N,z),w[U+V+4]=s.x,w[U+V+5]=s.y,w[U+V+6]=s.z,w[U+V+7]=0),_===!0&&(s.fromBufferAttribute(P,z),w[U+V+8]=s.x,w[U+V+9]=s.y,w[U+V+10]=s.z,w[U+V+11]=P.itemSize===4?s.w:1)}}f={count:u,texture:x,size:new et(y,E)},n.set(o,f),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let _=0;_<c.length;_++)d+=c[_];let p=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function l_(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,f=t.get(c,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var c_={[zh]:"LINEAR_TONE_MAPPING",[kh]:"REINHARD_TONE_MAPPING",[Hh]:"CINEON_TONE_MAPPING",[Da]:"ACES_FILMIC_TONE_MAPPING",[Vh]:"AGX_TONE_MAPPING",[Wh]:"NEUTRAL_TONE_MAPPING",[Gh]:"CUSTOM_TONE_MAPPING"};function h_(i,t,e,n,s,r){let a=new Ze(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Re;h.setAttribute("position",new qt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new qt([0,2,0,0,2,0],2));let u=new ol({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new fe(h,u),d=new Us(-1,1,1,-1,0,1),p=null,_=null,g=!1,m,v=null,S=[],y=!1,E=performance.now();this.setSize=function(w,x){a.setSize(w,x),o!==null&&o.setSize(w,x),l!==null&&l.setSize(w,x);for(let b=0;b<S.length;b++){let I=S[b];I.setSize&&I.setSize(w,x)}},this.setEffects=function(w){S=w,y=S.length>0&&S[0].isRenderPass===!0;let x=a.width,b=a.height;S.length>0&&o===null&&(o=new Ze(x,b,{type:rn,depthBuffer:!1,stencilBuffer:!1}),l=new Ze(x,b,{type:rn,depthBuffer:!1,stencilBuffer:!1}));let I=s===!0&&S.some(R=>R.needsDepthTexture===!0);I!==(a.depthTexture!==null)&&(I===!0&&c===null&&(c=new Hi(x,b),r===!0&&(c.format=wi,c.type=ks)),a.dispose(),a.depthTexture=I?c:null,a.resolveDepthBuffer=I,a.storeMultisampledDepthBuffer=I);for(let R=0;R<S.length;R++){let C=S[R];C.setSize&&C.setSize(x,b),I&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(w,x){if(g||w.toneMapping===Si&&S.length===0)return!1;if(v=x,x!==null){let b=x.width,I=x.height;(a.width!==b||a.height!==I)&&this.setSize(b,I)}return y===!1&&w.setRenderTarget(a),m=w.toneMapping,w.toneMapping=Si,!0},this.hasRenderPass=function(){return y},this.end=function(w){w.toneMapping=m,g=!0;let x=performance.now(),b=(x-E)/1e3;E=x;let I=a,R=o;for(let C=0;C<S.length;C++){let N=S[C];N.enabled!==!1&&(N.render(w,R,I,b),N.needsSwap!==!1&&(I=R,R=R===o?l:o))}if(p!==w.outputColorSpace||_!==w.toneMapping){p=w.outputColorSpace,_=w.toneMapping,u.defines={},ye.getTransfer(p)===Le&&(u.defines.SRGB_TRANSFER="");let C=c_[_];C&&(u.defines[C]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=I.texture,w.setRenderTarget(v),w.render(f,d),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var ap=new Pn,op=new Hi(1,1),lp=new ua(1),cp=new aa,hp=new Qo,up=new ha,zd=[],kd=[],Hd=new Float32Array(16),Gd=new Float32Array(9),Vd=new Float32Array(4);function Fr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=zd[s];if(r===void 0&&(r=new Float32Array(s),zd[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function an(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function on(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function dc(i,t){let e=kd[t];e===void 0&&(e=new Int32Array(t),kd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function u_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function f_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(an(e,t))return;i.uniform2fv(this.addr,t),on(e,t)}}function d_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(an(e,t))return;i.uniform3fv(this.addr,t),on(e,t)}}function p_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(an(e,t))return;i.uniform4fv(this.addr,t),on(e,t)}}function m_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(an(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),on(e,t)}else{if(an(e,n))return;Vd.set(n),i.uniformMatrix2fv(this.addr,!1,Vd),on(e,n)}}function g_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(an(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),on(e,t)}else{if(an(e,n))return;Gd.set(n),i.uniformMatrix3fv(this.addr,!1,Gd),on(e,n)}}function x_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(an(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),on(e,t)}else{if(an(e,n))return;Hd.set(n),i.uniformMatrix4fv(this.addr,!1,Hd),on(e,n)}}function __(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function v_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(an(e,t))return;i.uniform2iv(this.addr,t),on(e,t)}}function y_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(an(e,t))return;i.uniform3iv(this.addr,t),on(e,t)}}function M_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(an(e,t))return;i.uniform4iv(this.addr,t),on(e,t)}}function b_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function S_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(an(e,t))return;i.uniform2uiv(this.addr,t),on(e,t)}}function w_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(an(e,t))return;i.uniform3uiv(this.addr,t),on(e,t)}}function T_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(an(e,t))return;i.uniform4uiv(this.addr,t),on(e,t)}}function pc(i){return i.version===0&&(i.compareFunction=eu,i.needsUpdate=!0),i}function E_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=pc(op):r=ap,e.setTexture2D(t||r,s)}function A_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||hp,s)}function R_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=pc(lp):r=up,e.setTextureCube(t||r,s)}function C_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||cp,s)}function P_(i){switch(i){case 5126:return u_;case 35664:return f_;case 35665:return d_;case 35666:return p_;case 35674:return m_;case 35675:return g_;case 35676:return x_;case 5124:case 35670:return __;case 35667:case 35671:return v_;case 35668:case 35672:return y_;case 35669:case 35673:return M_;case 5125:return b_;case 36294:return S_;case 36295:return w_;case 36296:return T_;case 35678:case 36198:case 36298:case 36306:case 35682:return E_;case 35679:case 36299:case 36307:return A_;case 35680:case 36300:case 36308:case 36293:return R_;case 36289:case 36303:case 36311:case 36292:return C_}}function I_(i,t){i.uniform1fv(this.addr,t)}function L_(i,t){let e=Fr(t,this.size,2);i.uniform2fv(this.addr,e)}function D_(i,t){let e=Fr(t,this.size,3);i.uniform3fv(this.addr,e)}function N_(i,t){let e=Fr(t,this.size,4);i.uniform4fv(this.addr,e)}function U_(i,t){let e=Fr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function F_(i,t){let e=Fr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function O_(i,t){let e=Fr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function B_(i,t){i.uniform1iv(this.addr,t)}function z_(i,t){i.uniform2iv(this.addr,t)}function k_(i,t){i.uniform3iv(this.addr,t)}function H_(i,t){i.uniform4iv(this.addr,t)}function G_(i,t){i.uniform1uiv(this.addr,t)}function V_(i,t){i.uniform2uiv(this.addr,t)}function W_(i,t){i.uniform3uiv(this.addr,t)}function X_(i,t){i.uniform4uiv(this.addr,t)}function q_(i,t,e){let n=this.cache,s=t.length,r=dc(e,s);an(n,r)||(i.uniform1iv(this.addr,r),on(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=pc(op):a=ap;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Y_(i,t,e){let n=this.cache,s=t.length,r=dc(e,s);an(n,r)||(i.uniform1iv(this.addr,r),on(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||hp,r[a])}function $_(i,t,e){let n=this.cache,s=t.length,r=dc(e,s);an(n,r)||(i.uniform1iv(this.addr,r),on(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=pc(lp):a=up;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Z_(i,t,e){let n=this.cache,s=t.length,r=dc(e,s);an(n,r)||(i.uniform1iv(this.addr,r),on(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||cp,r[a])}function J_(i){switch(i){case 5126:return I_;case 35664:return L_;case 35665:return D_;case 35666:return N_;case 35674:return U_;case 35675:return F_;case 35676:return O_;case 5124:case 35670:return B_;case 35667:case 35671:return z_;case 35668:case 35672:return k_;case 35669:case 35673:return H_;case 5125:return G_;case 36294:return V_;case 36295:return W_;case 36296:return X_;case 35678:case 36198:case 36298:case 36306:case 35682:return q_;case 35679:case 36299:case 36307:return Y_;case 35680:case 36300:case 36308:case 36293:return $_;case 36289:case 36303:case 36311:case 36292:return Z_}}var vu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=P_(e.type)}},yu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=J_(e.type)}},Mu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},gu=/(\w+)(\])?(\[|\.)?/g;function Wd(i,t){i.seq.push(t),i.map[t.id]=t}function K_(i,t,e){let n=i.name,s=n.length;for(gu.lastIndex=0;;){let r=gu.exec(n),a=gu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Wd(e,c===void 0?new vu(o,i,t):new yu(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new Mu(o),Wd(e,u)),e=u}}}var Dr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);K_(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Xd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var j_=37297,Q_=0;function tv(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var qd=new ie;function ev(i){ye._getMatrix(qd,ye.workingColorSpace,i);let t=`mat3( ${qd.elements.map(e=>e.toFixed(4))} )`;switch(ye.getTransfer(i)){case sa:return[t,"LinearTransferOETF"];case Le:return[t,"sRGBTransferOETF"];default:return jt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Yd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+tv(i.getShaderSource(t),o)}else return r}function nv(i,t){let e=ev(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var iv={[zh]:"Linear",[kh]:"Reinhard",[Hh]:"Cineon",[Da]:"ACESFilmic",[Vh]:"AgX",[Wh]:"Neutral",[Gh]:"Custom"};function sv(i,t){let e=iv[t];return e===void 0?(jt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var cc=new D;function rv(){ye.getLuminanceCoefficients(cc);let i=cc.x.toFixed(4),t=cc.y.toFixed(4),e=cc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function av(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Va).join(`
`)}function ov(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function lv(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Va(i){return i!==""}function $d(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Zd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var cv=/^[ \t]*#include +<([\w\d./]+)>/gm;function bu(i){return i.replace(cv,hv)}function hv(i,t){let e=he[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return bu(e)}var uv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Jd(i){return i.replace(uv,fv)}function fv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Kd(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var dv={[Os]:"SHADOWMAP_TYPE_PCF",[Pr]:"SHADOWMAP_TYPE_VSM"};function pv(i){return dv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var mv={[cs]:"ENVMAP_MODE_REFRACTION"};function gv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":mv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var xv={[Bh]:"ENVMAP_BLENDING_MULTIPLY",[fd]:"ENVMAP_BLENDING_MIX",[dd]:"ENVMAP_BLENDING_ADD"};function _v(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":xv[i.combine]||"ENVMAP_BLENDING_NONE"}function vv(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=pv(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=gv(e),u=_v(e),f=av(e),d=ov(r),p=s.createProgram(),_,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Va).join(`
`),_.length>0&&(_+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Va).join(`
`),g.length>0&&(g+=`
`)):(_=[Kd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Va).join(`
`),g=[Kd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Si?"#define TONE_MAPPING":"",e.toneMapping!==Si?he.tonemapping_pars_fragment:"",e.toneMapping!==Si?sv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",he.colorspace_pars_fragment,nv("linearToOutputTexel",e.outputColorSpace),rv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Va).join(`
`)),a=bu(a),a=$d(a,e),a=Zd(a,e),o=bu(o),o=$d(o,e),o=Zd(o,e),a=Jd(a),o=Jd(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,g=["#define varying in",e.glslVersion===iu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===iu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let v=m+_+a,S=m+g+o,y=Xd(s,s.VERTEX_SHADER,v),E=Xd(s,s.FRAGMENT_SHADER,S);s.attachShader(p,y),s.attachShader(p,E),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function w(R){if(i.debug.checkShaderErrors){let C=s.getProgramInfoLog(p)||"",N=s.getShaderInfoLog(y)||"",P=s.getShaderInfoLog(E)||"",U=C.trim(),z=N.trim(),V=P.trim(),B=!0,Y=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,y,E);else{let W=Yd(s,y,"vertex"),q=Yd(s,E,"fragment");Jt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+U+`
`+W+`
`+q)}else U!==""?jt("WebGLProgram: Program Info Log:",U):(z===""||V==="")&&(Y=!1);Y&&(R.diagnostics={runnable:B,programLog:U,vertexShader:{log:z,prefix:_},fragmentShader:{log:V,prefix:g}})}s.deleteShader(y),s.deleteShader(E),x=new Dr(s,p),b=lv(s,p)}let x;this.getUniforms=function(){return x===void 0&&w(this),x};let b;this.getAttributes=function(){return b===void 0&&w(this),b};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(p,j_)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Q_++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=E,this}var yv=0,Su=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new wu(t),e.set(t,n)),n}},wu=class{constructor(t){this.id=yv++,this.code=t,this.usedTimes=0}};function Mv(i){return i===hs||i===ka||i===Ha}function bv(i,t,e,n,s,r){let a=new _r,o=new Su,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,b,I,R,C,N){let P=R.fog,U=C.geometry,z=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?R.environment:null,V=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,B=t.get(x.envMap||z,V),Y=f[x.type],W=n.precision;x.precision!==null&&(W=n.getMaxPrecision(x.precision),W!==x.precision&&jt("WebGLProgram.getParameters:",x.precision,"not supported, using",W,"instead."));let q=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,at=q!==void 0?q.length:0,mt=0;U.morphAttributes.position!==void 0&&(mt=1),U.morphAttributes.normal!==void 0&&(mt=2),U.morphAttributes.color!==void 0&&(mt=3);let Yt,Z,_t,lt;if(Y){let Et=Ei[Y];Yt=Et.vertexShader,Z=Et.fragmentShader}else{Yt=x.vertexShader,Z=x.fragmentShader;let Et=o.getVertexShaderStage(x),ce=o.getFragmentShaderStage(x);o.update(x,Et,ce),_t=Et.id,lt=ce.id}let Ut=i.getRenderTarget(),ht=i.state.buffers.depth.getReversed(),It=C.isInstancedMesh===!0,le=C.isBatchedMesh===!0,Ht=!!x.map,te=!!x.matcap,Se=!!B,tt=Se&&B.isPMREMTexture===!0,gt=!!x.aoMap,ut=!!x.lightMap,Dt=!!x.bumpMap&&x.wireframe===!1,St=!!x.normalMap,se=!!x.displacementMap,Wt=!!x.emissiveMap,pe=!!x.metalnessMap,_e=!!x.roughnessMap,Ee=x.anisotropy>0,O=x.clearcoat>0,je=x.diffuseRoughness>0,me=x.dispersion>0,Ue=x.retroreflectivity>0,dt=x.iridescence>0,Xe=x.sheen>0,Zt=x.transmission>0,ne=Ee&&!!x.anisotropyMap,A=O&&!!x.clearcoatMap,M=O&&!!x.clearcoatNormalMap,k=O&&!!x.clearcoatRoughnessMap,it=je&&!!x.diffuseRoughnessMap,j=dt&&!!x.iridescenceMap,pt=dt&&!!x.iridescenceThicknessMap,vt=Xe&&!!x.sheenColorMap,J=Xe&&!!x.sheenRoughnessMap,K=!!x.specularMap,xt=!!x.specularColorMap,Ft=!!x.specularIntensityMap,L=Zt&&!!x.transmissionMap,$=Zt&&!!x.thicknessMap,st=!!x.gradientMap,ct=!!x.alphaMap,wt=x.alphaTest>0,Tt=!!x.alphaHash,Kt=!!x.extensions,rt=Si;x.toneMapped&&(Ut===null||Ut.isXRRenderTarget===!0)&&(rt=i.toneMapping);let re=tt?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,Gt={shaderID:Y,shaderType:x.type,shaderName:x.name,vertexShader:Yt,fragmentShader:Z,defines:x.defines,customVertexShaderID:_t,customFragmentShaderID:lt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:W,batching:le,batchingColor:le&&C._colorsTexture!==null,instancing:It,instancingColor:It&&C.instanceColor!==null,instancingMorph:It&&C.morphTexture!==null,outputColorSpace:Ut===null?i.outputColorSpace:Ut.isXRRenderTarget===!0?Ut.texture.colorSpace:ye.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ht,matcap:te,envMap:Se,envMapMode:Se&&B.mapping,envMapPMREM:tt,envMapMaxLod:tt?re.length-1:null,envMapSize:tt?re[0].width:null,aoMap:gt,lightMap:ut,bumpMap:Dt,normalMap:St,displacementMap:se,emissiveMap:Wt,normalMapObjectSpace:St&&x.normalMapType===gd,normalMapTangentSpace:St&&x.normalMapType===ac,packedNormalMap:St&&x.normalMapType===ac&&Mv(x.normalMap.format),metalnessMap:pe,roughnessMap:_e,anisotropy:Ee,anisotropyMap:ne,clearcoat:O,clearcoatMap:A,clearcoatNormalMap:M,clearcoatRoughnessMap:k,diffuseRoughness:je,diffuseRoughnessMap:it,dispersion:me,retroreflection:Ue,iridescence:dt,iridescenceMap:j,iridescenceThicknessMap:pt,sheen:Xe,sheenColorMap:vt,sheenRoughnessMap:J,specularMap:K,specularColorMap:xt,specularIntensityMap:Ft,transmission:Zt,transmissionMap:L,thicknessMap:$,gradientMap:st,opaque:x.transparent===!1&&x.blending===ri&&x.alphaToCoverage===!1,alphaMap:ct,alphaTest:wt,alphaHash:Tt,combine:x.combine,mapUv:Ht&&d(x.map.channel),aoMapUv:gt&&d(x.aoMap.channel),lightMapUv:ut&&d(x.lightMap.channel),bumpMapUv:Dt&&d(x.bumpMap.channel),normalMapUv:St&&d(x.normalMap.channel),displacementMapUv:se&&d(x.displacementMap.channel),emissiveMapUv:Wt&&d(x.emissiveMap.channel),metalnessMapUv:pe&&d(x.metalnessMap.channel),roughnessMapUv:_e&&d(x.roughnessMap.channel),anisotropyMapUv:ne&&d(x.anisotropyMap.channel),clearcoatMapUv:A&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:M&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:it&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:j&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:pt&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:vt&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:J&&d(x.sheenRoughnessMap.channel),specularMapUv:K&&d(x.specularMap.channel),specularColorMapUv:xt&&d(x.specularColorMap.channel),specularIntensityMapUv:Ft&&d(x.specularIntensityMap.channel),transmissionMapUv:L&&d(x.transmissionMap.channel),thicknessMapUv:$&&d(x.thicknessMap.channel),alphaMapUv:ct&&d(x.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(St||Ee),vertexNormals:!!U.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!U.attributes.uv&&(Ht||ct),fog:!!P,useFog:x.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||U.attributes.normal===void 0&&St===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ht,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:at,morphTextureStride:mt,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:N.filter(Et=>Et.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:rt,decodeVideoTexture:Ht&&x.map.isVideoTexture===!0&&ye.getTransfer(x.map.colorSpace)===Le,decodeVideoTextureEmissive:Wt&&x.emissiveMap.isVideoTexture===!0&&ye.getTransfer(x.emissiveMap.colorSpace)===Le,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===We,flipSided:x.side===gn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Kt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Kt&&x.extensions.multiDraw===!0||le)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Gt.vertexUv1s=l.has(1),Gt.vertexUv2s=l.has(2),Gt.vertexUv3s=l.has(3),l.clear(),Gt}function _(x){let b=[];if(x.shaderID?b.push(x.shaderID):(b.push(x.customVertexShaderID),b.push(x.customFragmentShaderID)),x.defines!==void 0)for(let I in x.defines)b.push(I),b.push(x.defines[I]);return x.isRawShaderMaterial===!1&&(g(b,x),m(b,x)),b.push(x.customProgramCacheKey),b.join()}function g(x,b){x.push(b.precision),x.push(b.outputColorSpace),x.push(b.envMapMode),x.push(b.envMapPMREM),x.push(b.envMapMaxLod),x.push(b.envMapSize),x.push(b.mapUv),x.push(b.alphaMapUv),x.push(b.lightMapUv),x.push(b.aoMapUv),x.push(b.bumpMapUv),x.push(b.normalMapUv),x.push(b.displacementMapUv),x.push(b.emissiveMapUv),x.push(b.metalnessMapUv),x.push(b.roughnessMapUv),x.push(b.anisotropyMapUv),x.push(b.clearcoatMapUv),x.push(b.clearcoatNormalMapUv),x.push(b.clearcoatRoughnessMapUv),x.push(b.diffuseRoughnessMapUv),x.push(b.iridescenceMapUv),x.push(b.iridescenceThicknessMapUv),x.push(b.sheenColorMapUv),x.push(b.sheenRoughnessMapUv),x.push(b.specularMapUv),x.push(b.specularColorMapUv),x.push(b.specularIntensityMapUv),x.push(b.transmissionMapUv),x.push(b.thicknessMapUv),x.push(b.combine),x.push(b.fogExp2),x.push(b.sizeAttenuation),x.push(b.morphTargetsCount),x.push(b.numSunLights),x.push(b.numDirLights),x.push(b.numPointLights),x.push(b.numSpotLights),x.push(b.numSpotLightMaps),x.push(b.numHemiLights),x.push(b.numRectAreaLights),x.push(b.numSunLightShadows),x.push(b.numDirLightShadows),x.push(b.numPointLightShadows),x.push(b.numSpotLightShadows),x.push(b.numSpotLightShadowsWithMaps),x.push(b.numLightProbeGrids),x.push(b.shadowMapType),x.push(b.toneMapping),x.push(b.numClippingPlanes),x.push(b.numClipIntersection),x.push(b.depthPacking)}function m(x,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function v(x){let b=f[x.type],I;if(b){let R=Ei[b];I=Gs.clone(R.uniforms)}else I=x.uniforms;return I}function S(x,b){let I=h.get(b);return I!==void 0?++I.usedTimes:(I=new vv(i,b,x,s),c.push(I),h.set(b,I)),I}function y(x){if(--x.usedTimes===0){let b=c.indexOf(x);c[b]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function E(x){o.remove(x)}function w(){o.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:v,acquireProgram:S,releaseProgram:y,releaseShaderCache:E,programs:c,dispose:w}}function Sv(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function wv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function jd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Qd(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,p,_,g,m){let v=i[t];return v===void 0?(v={id:f.id,object:f,geometry:d,material:p,materialVariant:a(f),groupOrder:_,renderOrder:f.renderOrder,z:g,group:m},i[t]=v):(v.id=f.id,v.object=f,v.geometry=d,v.material=p,v.materialVariant=a(f),v.groupOrder=_,v.renderOrder=f.renderOrder,v.z=g,v.group=m),t++,v}function l(f,d,p,_,g,m,v){v.reversedDepth===!0&&(g=-g);let S=o(f,d,p,_,g,m);p.transmission>0?n.push(S):p.transparent===!0?s.push(S):e.push(S)}function c(f,d,p,_,g,m){let v=o(f,d,p,_,g,m);p.transmission>0?n.unshift(v):p.transparent===!0?s.unshift(v):e.unshift(v)}function h(f,d){e.length>1&&e.sort(f||wv),n.length>1&&n.sort(d||jd),s.length>1&&s.sort(d||jd)}function u(){for(let f=t,d=i.length;f<d;f++){let p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function Tv(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Qd,i.set(n,[a])):s>=r.length?(a=new Qd,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Ev(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new D,color:new Nt};break;case"SpotLight":e={position:new D,direction:new D,color:new Nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new Nt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new Nt,groundColor:new Nt};break;case"RectAreaLight":e={color:new Nt,position:new D,halfWidth:new D,halfHeight:new D};break}return i[t.id]=e,e}}}function Av(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Rv=0;function Cv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Pv(i){let t=new Ev,e=Av(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new D,r=new Te,a=new Te;function o(c){let h=0,u=0,f=0,d=0,p=0,_=0,g=0,m=0,v=0,S=0,y=0,E=0,w=0,x=0,b=0,I=0;c.sort(Cv);for(let C=0,N=c.length;C<N;C++){let P=c[C],U=P.color,z=P.intensity,V=P.distance,B=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===hs?B=P.shadow.map.texture:B=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=U.r*z,u+=U.g*z,f+=U.b*z;else if(P.isSunLight){let Y=t.get(P);if(Y.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let W=P.shadow,q=e.get(P);q.shadowIntensity=W.intensity,q.shadowBias=W.bias,q.shadowNormalBias=W.normalBias,q.shadowRadius=W.radius,q.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[p]=q,n.sunShadowMap[p]=B;let at=W.getViewportCount();for(let mt=0;mt<at;mt++)n.sunShadowMatrix[_+mt]=W.getMatrix(mt),n.sunShadowCascade[_+mt]=W._cascadeData[mt];_+=at,p++}n.sun[d]=Y,d++}else if(P.isDirectionalLight){let Y=t.get(P);if(Y.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let W=P.shadow,q=e.get(P);q.shadowIntensity=W.intensity,q.shadowBias=W.bias,q.shadowNormalBias=W.normalBias,q.shadowRadius=W.radius,q.shadowMapSize=W.mapSize,n.directionalShadow[g]=q,n.directionalShadowMap[g]=B,n.directionalShadowMatrix[g]=P.shadow.matrix,E++}n.directional[g]=Y,g++}else if(P.isSpotLight){let Y=t.get(P);Y.position.setFromMatrixPosition(P.matrixWorld),Y.color.copy(U).multiplyScalar(z),Y.distance=V,Y.coneCos=Math.cos(P.angle),Y.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),Y.decay=P.decay,n.spot[v]=Y;let W=P.shadow;if(P.map&&(n.spotLightMap[b]=P.map,b++,W.updateMatrices(P),P.castShadow&&I++),n.spotLightMatrix[v]=W.matrix,P.castShadow){let q=e.get(P);q.shadowIntensity=W.intensity,q.shadowBias=W.bias,q.shadowNormalBias=W.normalBias,q.shadowRadius=W.radius,q.shadowMapSize=W.mapSize,n.spotShadow[v]=q,n.spotShadowMap[v]=B,x++}v++}else if(P.isRectAreaLight){let Y=t.get(P);Y.color.copy(U).multiplyScalar(z),Y.halfWidth.set(P.width*.5,0,0),Y.halfHeight.set(0,P.height*.5,0),n.rectArea[S]=Y,S++}else if(P.isPointLight){let Y=t.get(P);if(Y.color.copy(P.color).multiplyScalar(P.intensity),Y.distance=P.distance,Y.decay=P.decay,P.castShadow){let W=P.shadow,q=e.get(P);q.shadowIntensity=W.intensity,q.shadowBias=W.bias,q.shadowNormalBias=W.normalBias,q.shadowRadius=W.radius,q.shadowMapSize=W.mapSize,q.shadowCameraNear=W.camera.near,q.shadowCameraFar=W.camera.far,n.pointShadow[m]=q,n.pointShadowMap[m]=B,n.pointShadowMatrix[m]=P.shadow.matrix,w++}n.point[m]=Y,m++}else if(P.isHemisphereLight){let Y=t.get(P);Y.skyColor.copy(P.color).multiplyScalar(z),Y.groundColor.copy(P.groundColor).multiplyScalar(z),n.hemi[y]=Y,y++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=At.LTC_FLOAT_1,n.rectAreaLTC2=At.LTC_FLOAT_2):(n.rectAreaLTC1=At.LTC_HALF_1,n.rectAreaLTC2=At.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let R=n.hash;(R.sunLength!==d||R.directionalLength!==g||R.pointLength!==m||R.spotLength!==v||R.rectAreaLength!==S||R.hemiLength!==y||R.numSunShadows!==p||R.numDirectionalShadows!==E||R.numPointShadows!==w||R.numSpotShadows!==x||R.numSpotMaps!==b)&&(n.sun.length=d,n.directional.length=g,n.spot.length=v,n.rectArea.length=S,n.point.length=m,n.hemi.length=y,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+b-I,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=I,R.sunLength=d,R.directionalLength=g,R.pointLength=m,R.spotLength=v,R.rectAreaLength=S,R.hemiLength=y,R.numSunShadows=p,R.numDirectionalShadows=E,R.numPointShadows=w,R.numSpotShadows=x,R.numSpotMaps=b,n.version=Rv++)}function l(c,h){let u=0,f=0,d=0,p=0,_=0,g=0,m=h.matrixWorldInverse;for(let v=0,S=c.length;v<S;v++){let y=c[v];if(y.isSunLight){let E=n.sun[u];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(m),u++}else if(y.isDirectionalLight){let E=n.directional[f];E.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(m),f++}else if(y.isSpotLight){let E=n.spot[p];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(m),E.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(m),p++}else if(y.isRectAreaLight){let E=n.rectArea[_];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(m),a.identity(),r.copy(y.matrixWorld),r.premultiply(m),a.extractRotation(r),E.halfWidth.set(y.width*.5,0,0),E.halfHeight.set(0,y.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),_++}else if(y.isPointLight){let E=n.point[d];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(m),d++}else if(y.isHemisphereLight){let E=n.hemi[g];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:n}}function tp(i){let t=new Pv(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){n.push(u)}function l(){t.setup(e),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Iv(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new tp(i),t.set(s,[o])):r>=a.length?(o=new tp(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Lv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Dv=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Nv=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],Uv=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],ep=new Te,Ga=new D,xu=new D;function Fv(i,t,e){let n=new ns,s=new et,r=new et,a=new Ae,o=new ll,l=new cl,c={},h=e.maxTextureSize,u={[ls]:gn,[gn]:ls,[We]:We},f=new Me({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new et},radius:{value:4}},vertexShader:Lv,fragmentShader:Dv}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new Re;p.setAttribute("position",new De(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new fe(p,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Os;let m=this.type;this.render=function(w,x,b){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;this.type===Yf&&(jt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Os);let I=i.getRenderTarget(),R=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),N=i.state;N.setBlending(Wi),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let P=m!==this.type;P&&x.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(z=>z.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,z=w.length;U<z;U++){let V=w[U],B=V.shadow;if(B===void 0){jt("WebGLShadowMap:",V,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let Y=B.getFrameExtents();s.multiply(Y),r.copy(B.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Y.x),s.x=r.x*Y.x,B.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Y.y),s.y=r.y*Y.y,B.mapSize.y=r.y));let W=i.state.buffers.depth.getReversed();if(B.camera._reversedDepth=W,B.map===null||P===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===Pr){if(V.isPointLight){jt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new Ze(s.x,s.y,{format:hs,type:rn,minFilter:pn,magFilter:pn,generateMipmaps:!1}),B.map.texture.name=V.name+".shadowMap",B.map.depthTexture=new Hi(s.x,s.y,xn),B.map.depthTexture.name=V.name+".shadowMapDepth",B.map.depthTexture.format=_i,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=He,B.map.depthTexture.magFilter=He}else V.isPointLight?(B.map=new Wa(s.x),B.map.depthTexture=new ua(s.x,ai)):(B.map=new Ze(s.x,s.y),B.map.depthTexture=new Hi(s.x,s.y,ai)),B.map.depthTexture.name=V.name+".shadowMap",B.map.depthTexture.format=_i,this.type===Os?(B.map.depthTexture.compareFunction=W?tu:Qh,B.map.depthTexture.minFilter=pn,B.map.depthTexture.magFilter=pn):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=He,B.map.depthTexture.magFilter=He);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);let q=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();V.isPointLight!==!0&&B.updateMatrices(V,b);let at=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:b.layers;for(let mt=0;mt<q;mt++){let Yt=B.getCamera(mt);if(V.isPointLight){let Z=B.camera,_t=B.matrix,lt=V.distance||Z.far;lt!==Z.far&&(Z.far=lt,Z.updateProjectionMatrix()),Ga.setFromMatrixPosition(V.matrixWorld),Z.position.copy(Ga),xu.copy(Z.position),xu.add(Nv[mt]),Z.up.copy(Uv[mt]),Z.lookAt(xu),Z.updateMatrixWorld(),_t.makeTranslation(-Ga.x,-Ga.y,-Ga.z),ep.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),B._frustum.setFromProjectionMatrix(ep,Z.coordinateSystem,Z.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)i.setRenderTarget(B.map,mt),i.clear();else{mt===0&&(i.setRenderTarget(B.map),i.clear());let Z=B.getViewport(mt);a.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),N.viewport(a)}n=B.getFrustum(mt),y(x,b,Yt,V,at,this.type)}B.isPointLightShadow!==!0&&this.type===Pr&&v(B,b),B.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(I,R,C)};function v(w,x){let b=t.update(_);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null?w.mapPass=new Ze(s.x,s.y,{format:hs,type:rn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),f.uniforms.shadow_pass.value=w.map.depthTexture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(x,null,b,f,_,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(x,null,b,d,_,null)}function S(w,x,b,I){let R=null,C=b.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(C!==void 0)R=C;else if(R=b.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let N=R.uuid,P=x.uuid,U=c[N];U===void 0&&(U={},c[N]=U);let z=U[P];z===void 0&&(z=R.clone(),U[P]=z,x.addEventListener("dispose",E)),R=z}if(R.visible=x.visible,R.wireframe=x.wireframe,I===Pr?R.side=x.shadowSide!==null?x.shadowSide:x.side:R.side=x.shadowSide!==null?x.shadowSide:u[x.side],R.alphaMap=x.alphaMap,R.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,R.map=x.map,R.clipShadows=x.clipShadows,R.clippingPlanes=x.clippingPlanes,R.clipIntersection=x.clipIntersection,R.displacementMap=x.displacementMap,R.displacementScale=x.displacementScale,R.displacementBias=x.displacementBias,R.wireframeLinewidth=x.wireframeLinewidth,R.linewidth=x.linewidth,b.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let N=i.properties.get(R);N.light=b}return R}function y(w,x,b,I,R,C){if(w.visible===!1)return;if(w.layers.test(R)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&C===Pr)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,w.matrixWorld);let U=t.update(w),z=w.material;if(Array.isArray(z)){let V=U.groups;for(let B=0,Y=V.length;B<Y;B++){let W=V[B],q=z[W.materialIndex];if(q&&q.visible){let at=S(w,q,I,C);w.onBeforeShadow(i,w,x,b,U,at,W),i.renderBufferDirect(b,null,U,at,w,W),w.onAfterShadow(i,w,x,b,U,at,W)}}}else if(z.visible){let V=S(w,z,I,C);w.onBeforeShadow(i,w,x,b,U,V,null),i.renderBufferDirect(b,null,U,V,w,null),w.onAfterShadow(i,w,x,b,U,V,null)}}let P=w.children;for(let U=0,z=P.length;U<z;U++)y(P[U],x,b,I,R,C)}function E(w){w.target.removeEventListener("dispose",E);for(let b in c){let I=c[b],R=w.target.uuid;R in I&&(I[R].dispose(),delete I[R])}}}function Ov(i,t){function e(){let L=!1,$=new Ae,st=null,ct=new Ae(0,0,0,0);return{setMask:function(wt){st!==wt&&!L&&(i.colorMask(wt,wt,wt,wt),st=wt)},setLocked:function(wt){L=wt},setClear:function(wt,Tt,Kt,rt,re){re===!0&&(wt*=rt,Tt*=rt,Kt*=rt),$.set(wt,Tt,Kt,rt),ct.equals($)===!1&&(i.clearColor(wt,Tt,Kt,rt),ct.copy($))},reset:function(){L=!1,st=null,ct.set(-1,0,0,0)}}}function n(){let L=!1,$=!1,st=null,ct=null,wt=null;return{setReversed:function(Tt){if($!==Tt){let Kt=t.get("EXT_clip_control");Tt?Kt.clipControlEXT(Kt.LOWER_LEFT_EXT,Kt.ZERO_TO_ONE_EXT):Kt.clipControlEXT(Kt.LOWER_LEFT_EXT,Kt.NEGATIVE_ONE_TO_ONE_EXT),$=Tt;let rt=wt;wt=null,this.setClear(rt)}},getReversed:function(){return $},setTest:function(Tt){Tt?ht(i.DEPTH_TEST):It(i.DEPTH_TEST)},setMask:function(Tt){st!==Tt&&!L&&(i.depthMask(Tt),st=Tt)},setFunc:function(Tt){if($&&(Tt=Ad[Tt]),ct!==Tt){switch(Tt){case ko:i.depthFunc(i.NEVER);break;case Ho:i.depthFunc(i.ALWAYS);break;case Go:i.depthFunc(i.LESS);break;case pr:i.depthFunc(i.LEQUAL);break;case Vo:i.depthFunc(i.EQUAL);break;case Wo:i.depthFunc(i.GEQUAL);break;case Xo:i.depthFunc(i.GREATER);break;case qo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ct=Tt}},setLocked:function(Tt){L=Tt},setClear:function(Tt){wt!==Tt&&(wt=Tt,$&&(Tt=1-Tt),i.clearDepth(Tt))},reset:function(){L=!1,st=null,ct=null,wt=null,$=!1}}}function s(){let L=!1,$=null,st=null,ct=null,wt=null,Tt=null,Kt=null,rt=null,re=null;return{setTest:function(Gt){L||(Gt?ht(i.STENCIL_TEST):It(i.STENCIL_TEST))},setMask:function(Gt){$!==Gt&&!L&&(i.stencilMask(Gt),$=Gt)},setFunc:function(Gt,Et,ce){(st!==Gt||ct!==Et||wt!==ce)&&(i.stencilFunc(Gt,Et,ce),st=Gt,ct=Et,wt=ce)},setOp:function(Gt,Et,ce){(Tt!==Gt||Kt!==Et||rt!==ce)&&(i.stencilOp(Gt,Et,ce),Tt=Gt,Kt=Et,rt=ce)},setLocked:function(Gt){L=Gt},setClear:function(Gt){re!==Gt&&(i.clearStencil(Gt),re=Gt)},reset:function(){L=!1,$=null,st=null,ct=null,wt=null,Tt=null,Kt=null,rt=null,re=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},u={},f={},d=new WeakMap,p=[],_=null,g=!1,m=null,v=null,S=null,y=null,E=null,w=null,x=null,b=new Nt(0,0,0),I=0,R=!1,C=null,N=null,P=null,U=null,z=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,Y=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(W)[1]),B=Y>=1):W.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),B=Y>=2);let q=null,at={},mt=i.getParameter(i.SCISSOR_BOX),Yt=i.getParameter(i.VIEWPORT),Z=new Ae().fromArray(mt),_t=new Ae().fromArray(Yt);function lt(L,$,st,ct){let wt=new Uint8Array(4),Tt=i.createTexture();i.bindTexture(L,Tt),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Kt=0;Kt<st;Kt++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D($,0,i.RGBA,1,1,ct,0,i.RGBA,i.UNSIGNED_BYTE,wt):i.texImage2D($+Kt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,wt);return Tt}let Ut={};Ut[i.TEXTURE_2D]=lt(i.TEXTURE_2D,i.TEXTURE_2D,1),Ut[i.TEXTURE_CUBE_MAP]=lt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ut[i.TEXTURE_2D_ARRAY]=lt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ut[i.TEXTURE_3D]=lt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ht(i.DEPTH_TEST),a.setFunc(pr),St(!1),se(Dh),ht(i.CULL_FACE),ut(Wi);function ht(L){h[L]!==!0&&(i.enable(L),h[L]=!0)}function It(L){h[L]!==!1&&(i.disable(L),h[L]=!1)}function le(L,$){return L===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===$&&f[i.READ_FRAMEBUFFER]===$?!1:(i.bindFramebuffer(i.FRAMEBUFFER,$),f[i.DRAW_FRAMEBUFFER]=$,f[i.READ_FRAMEBUFFER]=$,!0):f[L]===$?!1:(i.bindFramebuffer(L,$),f[L]=$,!0)}function Ht(L){return L===i.FRAMEBUFFER&&(L=i.DRAW_FRAMEBUFFER),f[L]||null}function te(L,$){let st=p,ct=!1;if(L){st=d.get($),st===void 0&&(st=[],d.set($,st));let wt=L.textures;if(st.length!==wt.length||st[0]!==i.COLOR_ATTACHMENT0){for(let Tt=0,Kt=wt.length;Tt<Kt;Tt++)st[Tt]=i.COLOR_ATTACHMENT0+Tt;st.length=wt.length,ct=!0}}else st[0]!==i.BACK&&(st[0]=i.BACK,ct=!0);ct&&i.drawBuffers(st)}function Se(L){return _!==L?(i.useProgram(L),_=L,!0):!1}let tt={[Bs]:i.FUNC_ADD,[Zf]:i.FUNC_SUBTRACT,[Jf]:i.FUNC_REVERSE_SUBTRACT};tt[Kf]=i.MIN,tt[jf]=i.MAX;let gt={[Qf]:i.ZERO,[td]:i.ONE,[ed]:i.SRC_COLOR,[Fh]:i.SRC_ALPHA,[od]:i.SRC_ALPHA_SATURATE,[rd]:i.DST_COLOR,[id]:i.DST_ALPHA,[nd]:i.ONE_MINUS_SRC_COLOR,[Oh]:i.ONE_MINUS_SRC_ALPHA,[ad]:i.ONE_MINUS_DST_COLOR,[sd]:i.ONE_MINUS_DST_ALPHA,[ld]:i.CONSTANT_COLOR,[cd]:i.ONE_MINUS_CONSTANT_COLOR,[hd]:i.CONSTANT_ALPHA,[ud]:i.ONE_MINUS_CONSTANT_ALPHA};function ut(L,$,st,ct,wt,Tt,Kt,rt,re,Gt){if(L===Wi){g===!0&&(It(i.BLEND),g=!1);return}if(g===!1&&(ht(i.BLEND),g=!0),L!==$f){if(L!==m||Gt!==R){if((v!==Bs||E!==Bs)&&(i.blendEquation(i.FUNC_ADD),v=Bs,E=Bs),Gt)switch(L){case ri:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ye:i.blendFunc(i.ONE,i.ONE);break;case Nh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Uh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Jt("WebGLState: Invalid blending: ",L);break}else switch(L){case ri:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ye:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Nh:Jt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Uh:Jt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Jt("WebGLState: Invalid blending: ",L);break}S=null,y=null,w=null,x=null,b.set(0,0,0),I=0,m=L,R=Gt}return}wt=wt||$,Tt=Tt||st,Kt=Kt||ct,($!==v||wt!==E)&&(i.blendEquationSeparate(tt[$],tt[wt]),v=$,E=wt),(st!==S||ct!==y||Tt!==w||Kt!==x)&&(i.blendFuncSeparate(gt[st],gt[ct],gt[Tt],gt[Kt]),S=st,y=ct,w=Tt,x=Kt),(rt.equals(b)===!1||re!==I)&&(i.blendColor(rt.r,rt.g,rt.b,re),b.copy(rt),I=re),m=L,R=!1}function Dt(L,$){L.side===We?It(i.CULL_FACE):ht(i.CULL_FACE);let st=L.side===gn;$&&(st=!st),St(st),L.blending===ri&&L.transparent===!1?ut(Wi):ut(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);let ct=L.stencilWrite;o.setTest(ct),ct&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),pe(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?ht(i.SAMPLE_ALPHA_TO_COVERAGE):It(i.SAMPLE_ALPHA_TO_COVERAGE)}function St(L){C!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),C=L)}function se(L){L!==Xf?(ht(i.CULL_FACE),L!==N&&(L===Dh?i.cullFace(i.BACK):L===qf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):It(i.CULL_FACE),N=L}function Wt(L){L!==P&&(B&&i.lineWidth(L),P=L)}function pe(L,$,st){L?(ht(i.POLYGON_OFFSET_FILL),(U!==$||z!==st)&&(U=$,z=st,a.getReversed()&&($=-$,st=-st),i.polygonOffset($,st))):It(i.POLYGON_OFFSET_FILL)}function _e(L){L?ht(i.SCISSOR_TEST):It(i.SCISSOR_TEST)}function Ee(L){L===void 0&&(L=i.TEXTURE0+V-1),q!==L&&(i.activeTexture(L),q=L)}function O(L,$,st){st===void 0&&(q===null?st=i.TEXTURE0+V-1:st=q);let ct=at[st];ct===void 0&&(ct={type:void 0,texture:void 0},at[st]=ct),(ct.type!==L||ct.texture!==$)&&(q!==st&&(i.activeTexture(st),q=st),i.bindTexture(L,$||Ut[L]),ct.type=L,ct.texture=$)}function je(){let L=at[q];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function me(){try{i.compressedTexImage2D(...arguments)}catch(L){Jt("WebGLState:",L)}}function Ue(){try{i.compressedTexImage3D(...arguments)}catch(L){Jt("WebGLState:",L)}}function dt(){try{i.texSubImage2D(...arguments)}catch(L){Jt("WebGLState:",L)}}function Xe(){try{i.texSubImage3D(...arguments)}catch(L){Jt("WebGLState:",L)}}function Zt(){try{i.compressedTexSubImage2D(...arguments)}catch(L){Jt("WebGLState:",L)}}function ne(){try{i.compressedTexSubImage3D(...arguments)}catch(L){Jt("WebGLState:",L)}}function A(){try{i.texStorage2D(...arguments)}catch(L){Jt("WebGLState:",L)}}function M(){try{i.texStorage3D(...arguments)}catch(L){Jt("WebGLState:",L)}}function k(){try{i.texImage2D(...arguments)}catch(L){Jt("WebGLState:",L)}}function it(){try{i.texImage3D(...arguments)}catch(L){Jt("WebGLState:",L)}}function j(L){return u[L]!==void 0?u[L]:i.getParameter(L)}function pt(L,$){u[L]!==$&&(i.pixelStorei(L,$),u[L]=$)}function vt(L){Z.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),Z.copy(L))}function J(L){_t.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),_t.copy(L))}function K(L,$){let st=c.get($);st===void 0&&(st=new WeakMap,c.set($,st));let ct=st.get(L);ct===void 0&&(ct=i.getUniformBlockIndex($,L.name),i.uniformBlockBinding($,ct,ct),st.set(L,ct))}function xt(L,$,st){let wt=c.get($).get(L);l[wt]!==st&&(i.bindBufferBase(i.UNIFORM_BUFFER,wt,st),l[wt]=st)}function Ft(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},q=null,at={},f={},l={},d=new WeakMap,p=[],_=null,g=!1,m=null,v=null,S=null,y=null,E=null,w=null,x=null,b=new Nt(0,0,0),I=0,R=!1,C=null,N=null,P=null,U=null,z=null,Z.set(0,0,i.canvas.width,i.canvas.height),_t.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ht,disable:It,bindFramebuffer:le,getBoundFramebuffer:Ht,drawBuffers:te,useProgram:Se,setBlending:ut,setMaterial:Dt,setFlipSided:St,setCullFace:se,setLineWidth:Wt,setPolygonOffset:pe,setScissorTest:_e,activeTexture:Ee,bindTexture:O,unbindTexture:je,compressedTexImage2D:me,compressedTexImage3D:Ue,texImage2D:k,texImage3D:it,pixelStorei:pt,getParameter:j,updateUBOMapping:K,uniformBlockBinding:xt,texStorage2D:A,texStorage3D:M,texSubImage2D:dt,texSubImage3D:Xe,compressedTexSubImage2D:Zt,compressedTexSubImage3D:ne,scissor:vt,viewport:J,reset:Ft}}function Bv(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new et,h=new WeakMap,u=new Set,f,d=new WeakMap,p=new Set,_=new FinalizationRegistry(A=>p.delete(A)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(A,M){return g?new OffscreenCanvas(A,M):ra("canvas")}function v(A,M,k){let it=1,j=ne(A);if((j.width>k||j.height>k)&&(it=k/Math.max(j.width,j.height)),it<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let pt=Math.floor(it*j.width),vt=Math.floor(it*j.height);f===void 0&&(f=m(pt,vt));let J=M?m(pt,vt):f;return J.width=pt,J.height=vt,J.getContext("2d").drawImage(A,0,0,pt,vt),jt("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+pt+"x"+vt+")."),J}else return"data"in A&&jt("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),A;return A}function S(A){return A.type===xn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:A.generateMipmaps}function y(A){i.generateMipmap(A)}function E(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(A,M,k,it,j,pt=!1){if(A!==null){if(i[A]!==void 0)return i[A];jt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let vt;it&&(vt=t.get("EXT_texture_norm16"),vt||jt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=M;if(M===i.RED&&(k===i.FLOAT&&(J=i.R32F),k===i.HALF_FLOAT&&(J=i.R16F),k===i.UNSIGNED_BYTE&&(J=i.R8),k===i.UNSIGNED_SHORT&&vt&&(J=vt.R16_EXT),k===i.SHORT&&vt&&(J=vt.R16_SNORM_EXT)),M===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(J=i.R8UI),k===i.UNSIGNED_SHORT&&(J=i.R16UI),k===i.UNSIGNED_INT&&(J=i.R32UI),k===i.BYTE&&(J=i.R8I),k===i.SHORT&&(J=i.R16I),k===i.INT&&(J=i.R32I)),M===i.RG&&(k===i.FLOAT&&(J=i.RG32F),k===i.HALF_FLOAT&&(J=i.RG16F),k===i.UNSIGNED_BYTE&&(J=i.RG8),k===i.UNSIGNED_SHORT&&vt&&(J=vt.RG16_EXT),k===i.SHORT&&vt&&(J=vt.RG16_SNORM_EXT)),M===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(J=i.RG8UI),k===i.UNSIGNED_SHORT&&(J=i.RG16UI),k===i.UNSIGNED_INT&&(J=i.RG32UI),k===i.BYTE&&(J=i.RG8I),k===i.SHORT&&(J=i.RG16I),k===i.INT&&(J=i.RG32I)),M===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(J=i.RGB8UI),k===i.UNSIGNED_SHORT&&(J=i.RGB16UI),k===i.UNSIGNED_INT&&(J=i.RGB32UI),k===i.BYTE&&(J=i.RGB8I),k===i.SHORT&&(J=i.RGB16I),k===i.INT&&(J=i.RGB32I)),M===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),k===i.UNSIGNED_INT&&(J=i.RGBA32UI),k===i.BYTE&&(J=i.RGBA8I),k===i.SHORT&&(J=i.RGBA16I),k===i.INT&&(J=i.RGBA32I)),M===i.RGB&&(k===i.UNSIGNED_SHORT&&vt&&(J=vt.RGB16_EXT),k===i.SHORT&&vt&&(J=vt.RGB16_SNORM_EXT),k===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),k===i.UNSIGNED_INT_10F_11F_11F_REV&&(J=i.R11F_G11F_B10F)),M===i.RGBA){let K=pt?sa:ye.getTransfer(j);k===i.FLOAT&&(J=i.RGBA32F),k===i.HALF_FLOAT&&(J=i.RGBA16F),k===i.UNSIGNED_BYTE&&(J=K===Le?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT&&vt&&(J=vt.RGBA16_EXT),k===i.SHORT&&vt&&(J=vt.RGBA16_SNORM_EXT),k===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function x(A,M){let k;return A?M===null||M===ai||M===ks?k=i.DEPTH24_STENCIL8:M===xn?k=i.DEPTH32F_STENCIL8:M===Ir&&(k=i.DEPTH24_STENCIL8,jt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===ai||M===ks?k=i.DEPTH_COMPONENT24:M===xn?k=i.DEPTH_COMPONENT32F:M===Ir&&(k=i.DEPTH_COMPONENT16),k}function b(A,M){return S(A)===!0||A.isFramebufferTexture&&A.minFilter!==He&&A.minFilter!==pn?Math.log2(Math.max(M.width,M.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?M.mipmaps.length:1}function I(A){let M=new WeakRef(A);n.get(A).__ref=M,p.add(M),_.register(A,M,M)}function R(A){let M=n.get(A).__ref;M!==void 0&&(p.delete(M),_.unregister(M))}function C(A){P(A.target)}function N(A){U(A.target)}function P(A){A.removeEventListener("dispose",C),R(A),V(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&u.delete(A)}function U(A){A.removeEventListener("dispose",N),R(A),Y(A)}function z(){for(let A of p){let M=A.deref();M!==void 0&&(M.isRenderTarget===!0?U(M):P(M))}p.clear(),u.clear()}function V(A){let M=n.get(A);if(M.__webglInit===void 0)return;let k=A.source,it=d.get(k);if(it){let j=it[M.__cacheKey];j.usedTimes--,j.usedTimes===0&&B(A),Object.keys(it).length===0&&d.delete(k)}n.remove(A)}function B(A){let M=n.get(A);i.deleteTexture(M.__webglTexture);let k=A.source,it=d.get(k);delete it[M.__cacheKey],a.memory.textures--}function Y(A){let M=n.get(A);M.__depthDisposeCallback&&M.__depthDisposeCallback();let k=A.depthTexture;if(k&&k.renderTarget===A&&P(k),A.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(M.__webglFramebuffer[j]))for(let pt=0;pt<M.__webglFramebuffer[j].length;pt++)i.deleteFramebuffer(M.__webglFramebuffer[j][pt]);else i.deleteFramebuffer(M.__webglFramebuffer[j]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[j])}else{if(Array.isArray(M.__webglFramebuffer))for(let j=0;j<M.__webglFramebuffer.length;j++)i.deleteFramebuffer(M.__webglFramebuffer[j]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let j=0;j<M.__webglColorRenderbuffer.length;j++)M.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[j]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let it=A.textures;for(let j=0,pt=it.length;j<pt;j++){let vt=n.get(it[j]);vt.__webglTexture&&(i.deleteTexture(vt.__webglTexture),a.memory.textures--),n.remove(it[j])}n.remove(A)}let W=0;function q(){W=0}function at(){return W}function mt(A){W=A}function Yt(){let A=W;return A>=s.maxTextures&&jt("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,A}function Z(A){let M=[];return M.push(A.wrapS),M.push(A.wrapT),M.push(A.wrapR||0),M.push(A.magFilter),M.push(A.minFilter),M.push(A.anisotropy),M.push(A.internalFormat),M.push(A.format),M.push(A.type),M.push(A.generateMipmaps),M.push(A.mipmapsAutoUpdate),M.push(A.premultiplyAlpha),M.push(A.flipY),M.push(A.unpackAlignment),M.push(A.colorSpace),M.join()}function _t(A,M){let k=n.get(A);if(A.isVideoTexture&&Xe(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&k.__version!==A.version){let it=A.image;if(it===null)jt("WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)jt("WebGLRenderer: Texture marked for update but image is incomplete");else{ut(k,A,M);return}}else A.isExternalTexture&&(k.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+M)}function lt(A,M){let k=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&k.__version!==A.version){ut(k,A,M);return}else A.isExternalTexture&&(k.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+M)}function Ut(A,M){let k=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&k.__version!==A.version){ut(k,A,M);return}e.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+M)}function ht(A,M){let k=n.get(A);if(A.version>0&&k.__version!==A.version){Dt(k,A,M);return}e.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+M)}let It={[Yo]:i.REPEAT,[gi]:i.CLAMP_TO_EDGE,[$o]:i.MIRRORED_REPEAT},le={[He]:i.NEAREST,[bl]:i.NEAREST_MIPMAP_NEAREST,[qh]:i.NEAREST_MIPMAP_LINEAR,[pn]:i.LINEAR,[pd]:i.LINEAR_MIPMAP_NEAREST,[zs]:i.LINEAR_MIPMAP_LINEAR},Ht={[_d]:i.NEVER,[eu]:i.ALWAYS,[vd]:i.LESS,[Qh]:i.LEQUAL,[yd]:i.EQUAL,[tu]:i.GEQUAL,[Md]:i.GREATER,[bd]:i.NOTEQUAL};function te(A,M){let k=M.magFilter,it=M.minFilter;if(M.type===xn&&M.format!==_i&&M.format!==wi&&t.has("OES_texture_float_linear")===!1&&((k!==He||it!==He&&it!==bl)&&xi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),k=He,it=it!==He&&it!==pn&&M.mipmaps.length>0?bl:He),i.texParameteri(A,i.TEXTURE_WRAP_S,It[M.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,It[M.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,It[M.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,le[k]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,le[it]),M.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,Ht[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===He||M.minFilter!==qh&&M.minFilter!==zs||M.type===xn&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let j=t.get("EXT_texture_filter_anisotropic");i.texParameterf(A,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function Se(A,M){let k=!1;A.__webglInit===void 0&&(A.__webglInit=!0,M.addEventListener("dispose",C),I(M));let it=M.source,j=d.get(it);j===void 0&&(j={},d.set(it,j));let pt=Z(M);if(pt!==A.__cacheKey){j[pt]===void 0&&(j[pt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,k=!0),j[pt].usedTimes++;let vt=j[A.__cacheKey];vt!==void 0&&(j[A.__cacheKey].usedTimes--,vt.usedTimes===0&&B(M)),A.__cacheKey=pt,A.__webglTexture=j[pt].texture}return k}function tt(A,M,k){return Math.floor(Math.floor(A/k)/M)}function gt(A,M,k,it){let pt=A.updateRanges;if(pt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,k,it,M.data);else{pt.sort((Ft,L)=>Ft.start-L.start);let vt=0;for(let Ft=1;Ft<pt.length;Ft++){let L=pt[vt],$=pt[Ft],st=L.start+L.count,ct=tt($.start,M.width,4),wt=tt(L.start,M.width,4);$.start<=st+1&&ct===wt&&tt($.start+$.count-1,M.width,4)===ct?L.count=Math.max(L.count,$.start+$.count-L.start):(++vt,pt[vt]=$)}pt.length=vt+1;let J=e.getParameter(i.UNPACK_ROW_LENGTH),K=e.getParameter(i.UNPACK_SKIP_PIXELS),xt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let Ft=0,L=pt.length;Ft<L;Ft++){let $=pt[Ft],st=Math.floor($.start/4),ct=Math.ceil($.count/4),wt=st%M.width,Tt=Math.floor(st/M.width),Kt=ct,rt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,wt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Tt),e.texSubImage2D(i.TEXTURE_2D,0,wt,Tt,Kt,rt,k,it,M.data)}A.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,J),e.pixelStorei(i.UNPACK_SKIP_PIXELS,K),e.pixelStorei(i.UNPACK_SKIP_ROWS,xt)}}function ut(A,M,k){let it=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(it=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(it=i.TEXTURE_3D);let j=Se(A,M),pt=M.source;e.bindTexture(it,A.__webglTexture,i.TEXTURE0+k);let vt=n.get(pt);if(pt.version!==vt.__version||j===!0){if(e.activeTexture(i.TEXTURE0+k),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let rt=ye.getPrimaries(ye.workingColorSpace),re=M.colorSpace===qi?null:ye.getPrimaries(M.colorSpace),Gt=M.colorSpace===qi||rt===re?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Gt)}e.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment);let K=v(M.image,!1,s.maxTextureSize);K=Zt(M,K);let xt=r.convert(M.format,M.colorSpace),Ft=r.convert(M.type),L=w(M.internalFormat,xt,Ft,M.normalized,M.colorSpace,M.isVideoTexture);te(it,M);let $,st=M.mipmaps,ct=M.isVideoTexture!==!0,wt=vt.__version===void 0||j===!0,Tt=pt.dataReady,Kt=b(M,K);if(M.isDepthTexture)L=x(M.format===wi,M.type),wt&&(ct?e.texStorage2D(i.TEXTURE_2D,1,L,K.width,K.height):e.texImage2D(i.TEXTURE_2D,0,L,K.width,K.height,0,xt,Ft,null));else if(M.isDataTexture)if(st.length>0){ct&&wt&&e.texStorage2D(i.TEXTURE_2D,Kt,L,st[0].width,st[0].height);for(let rt=0,re=st.length;rt<re;rt++)$=st[rt],ct?Tt&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,$.width,$.height,xt,Ft,$.data):e.texImage2D(i.TEXTURE_2D,rt,L,$.width,$.height,0,xt,Ft,$.data);M.generateMipmaps=!1}else ct?(wt&&e.texStorage2D(i.TEXTURE_2D,Kt,L,K.width,K.height),Tt&&gt(M,K,xt,Ft)):e.texImage2D(i.TEXTURE_2D,0,L,K.width,K.height,0,xt,Ft,K.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){ct&&wt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Kt,L,st[0].width,st[0].height,K.depth);for(let rt=0,re=st.length;rt<re;rt++)if($=st[rt],M.format!==Dn)if(xt!==null)if(ct){if(Tt)if(M.layerUpdates.size>0){let Gt=hu($.width,$.height,M.format,M.type);for(let Et of M.layerUpdates){let ce=$.data.subarray(Et*Gt/$.data.BYTES_PER_ELEMENT,(Et+1)*Gt/$.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,Et,$.width,$.height,1,xt,ce)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,0,$.width,$.height,K.depth,xt,$.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,rt,L,$.width,$.height,K.depth,0,$.data,0,0);else jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ct?Tt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,0,$.width,$.height,K.depth,xt,Ft,$.data):e.texImage3D(i.TEXTURE_2D_ARRAY,rt,L,$.width,$.height,K.depth,0,xt,Ft,$.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{ct&&wt&&e.texStorage2D(i.TEXTURE_2D,Kt,L,st[0].width,st[0].height);for(let rt=0,re=st.length;rt<re;rt++)$=st[rt],M.format!==Dn?xt!==null?ct?Tt&&e.compressedTexSubImage2D(i.TEXTURE_2D,rt,0,0,$.width,$.height,xt,$.data):e.compressedTexImage2D(i.TEXTURE_2D,rt,L,$.width,$.height,0,$.data):jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ct?Tt&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,$.width,$.height,xt,Ft,$.data):e.texImage2D(i.TEXTURE_2D,rt,L,$.width,$.height,0,xt,Ft,$.data)}else if(M.isDataArrayTexture)if(ct){if(wt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Kt,L,K.width,K.height,K.depth),Tt)if(M.layerUpdates.size>0){let rt=hu(K.width,K.height,M.format,M.type);for(let re of M.layerUpdates){let Gt=K.data.subarray(re*rt/K.data.BYTES_PER_ELEMENT,(re+1)*rt/K.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,re,K.width,K.height,1,xt,Ft,Gt)}M.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,xt,Ft,K.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,L,K.width,K.height,K.depth,0,xt,Ft,K.data);else if(M.isData3DTexture)ct?(wt&&e.texStorage3D(i.TEXTURE_3D,Kt,L,K.width,K.height,K.depth),Tt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,xt,Ft,K.data)):e.texImage3D(i.TEXTURE_3D,0,L,K.width,K.height,K.depth,0,xt,Ft,K.data);else if(M.isFramebufferTexture){if(wt)if(ct)e.texStorage2D(i.TEXTURE_2D,Kt,L,K.width,K.height);else{let rt=K.width,re=K.height;for(let Gt=0;Gt<Kt;Gt++)e.texImage2D(i.TEXTURE_2D,Gt,L,rt,re,0,xt,Ft,null),rt>>=1,re>>=1}}else if(M.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let rt=i.canvas;if(rt.getAttribute("content")!=="drawable"&&rt.setAttribute("content","drawable"),K.hasAttribute("drawable")||K.setAttribute("drawable",""),K.parentNode!==rt){rt.appendChild(K),u.add(M),rt.onpaint=ce=>{let Qe=ce.changedElements;for(let jn of u)Qe.includes(jn.image)&&(jn.needsUpdate=!0)},rt.requestPaint();return}let re;try{re=rt.getElementImageDefaultSize(K)}catch(ce){if(ce.name!=="InvalidStateError")throw ce;rt.requestPaint();return}let Gt=Math.ceil(re.width),Et=Math.ceil(re.height);if(Gt===0||Et===0)return;(wt||A.__width!==Gt||A.__height!==Et)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Gt,Et,0,i.RGBA,i.UNSIGNED_BYTE,null),A.__width=Gt,A.__height=Et),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,K,{width:Gt,height:Et}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(st.length>0){if(ct&&wt){let rt=ne(st[0]);e.texStorage2D(i.TEXTURE_2D,Kt,L,rt.width,rt.height)}for(let rt=0,re=st.length;rt<re;rt++)$=st[rt],ct?Tt&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,xt,Ft,$):e.texImage2D(i.TEXTURE_2D,rt,L,xt,Ft,$);M.generateMipmaps=!1}else if(ct){if(wt){let rt=ne(K);e.texStorage2D(i.TEXTURE_2D,Kt,L,rt.width,rt.height)}Tt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,xt,Ft,K)}else e.texImage2D(i.TEXTURE_2D,0,L,xt,Ft,K);S(M)&&M.mipmapsAutoUpdate===!0&&y(it),vt.__version=pt.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function Dt(A,M,k){if(M.image.length!==6)return;let it=Se(A,M),j=M.source;e.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+k);let pt=n.get(j);if(j.version!==pt.__version||it===!0){e.activeTexture(i.TEXTURE0+k);let vt=ye.getPrimaries(ye.workingColorSpace),J=M.colorSpace===qi?null:ye.getPrimaries(M.colorSpace),K=M.colorSpace===qi||vt===J?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let xt=M.isCompressedTexture||M.image[0].isCompressedTexture,Ft=M.image[0]&&M.image[0].isDataTexture,L=[];for(let Et=0;Et<6;Et++)!xt&&!Ft?L[Et]=v(M.image[Et],!0,s.maxCubemapSize):L[Et]=Ft?M.image[Et].image:M.image[Et],L[Et]=Zt(M,L[Et]);let $=L[0],st=r.convert(M.format,M.colorSpace),ct=r.convert(M.type),wt=w(M.internalFormat,st,ct,M.normalized,M.colorSpace),Tt=M.isVideoTexture!==!0,Kt=pt.__version===void 0||it===!0,rt=j.dataReady,re=b(M,$);te(i.TEXTURE_CUBE_MAP,M);let Gt;if(M.isDepthTexture){if(wt=x(M.format===wi,M.type),Kt)if(Tt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,wt,$.width,$.height);else for(let Et=0;Et<6;Et++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,wt,$.width,$.height,0,st,ct,null)}else if(xt){Tt&&Kt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,re,wt,$.width,$.height);for(let Et=0;Et<6;Et++){Gt=L[Et].mipmaps;for(let ce=0;ce<Gt.length;ce++){let Qe=Gt[ce];M.format!==Dn?st!==null?Tt?rt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,ce,0,0,Qe.width,Qe.height,st,Qe.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,ce,wt,Qe.width,Qe.height,0,Qe.data):jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Tt?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,ce,0,0,Qe.width,Qe.height,st,ct,Qe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,ce,wt,Qe.width,Qe.height,0,st,ct,Qe.data)}}}else{if(Gt=M.mipmaps,Tt&&Kt){Gt.length>0&&re++;let Et=ne(L[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,re,wt,Et.width,Et.height)}for(let Et=0;Et<6;Et++)if(Ft){Tt?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,0,0,L[Et].width,L[Et].height,st,ct,L[Et].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,wt,L[Et].width,L[Et].height,0,st,ct,L[Et].data);for(let ce=0;ce<Gt.length;ce++){let jn=Gt[ce].image[Et].image;Tt?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,ce+1,0,0,jn.width,jn.height,st,ct,jn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,ce+1,wt,jn.width,jn.height,0,st,ct,jn.data)}}else{Tt?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,0,0,st,ct,L[Et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,wt,st,ct,L[Et]);for(let ce=0;ce<Gt.length;ce++){let Qe=Gt[ce];Tt?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,ce+1,0,0,st,ct,Qe.image[Et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,ce+1,wt,st,ct,Qe.image[Et])}}}S(M)&&M.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),pt.__version=j.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function St(A,M,k,it,j,pt){let vt=r.convert(k.format,k.colorSpace),J=r.convert(k.type),K=w(k.internalFormat,vt,J,k.normalized,k.colorSpace),xt=n.get(M),Ft=n.get(k);if(Ft.__renderTarget=M,!xt.__hasExternalTextures){let L=Math.max(1,M.width>>pt),$=Math.max(1,M.height>>pt);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?e.texImage3D(j,pt,K,L,$,M.depth,0,vt,J,null):e.texImage2D(j,pt,K,L,$,0,vt,J,null)}e.bindFramebuffer(i.FRAMEBUFFER,A),dt(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,it,j,Ft.__webglTexture,0,Ue(M)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,it,j,Ft.__webglTexture,pt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function se(A,M,k){if(i.bindRenderbuffer(i.RENDERBUFFER,A),M.depthBuffer){let it=M.depthTexture,j=it&&it.isDepthTexture?it.type:null,pt=x(M.stencilBuffer,j),vt=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;dt(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ue(M),pt,M.width,M.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ue(M),pt,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,pt,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,vt,i.RENDERBUFFER,A)}else{let it=M.textures;for(let j=0;j<it.length;j++){let pt=it[j],vt=r.convert(pt.format,pt.colorSpace),J=r.convert(pt.type),K=w(pt.internalFormat,vt,J,pt.normalized,pt.colorSpace);dt(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ue(M),K,M.width,M.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ue(M),K,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,K,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Wt(A,M,k){let it=M.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,A),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=n.get(M.depthTexture);j.__renderTarget=M;let pt=it?M.depthTexture.image[0]:M.depthTexture.image;(!j.__webglTexture||pt.width!==M.width||pt.height!==M.height)&&(pt.width=M.width,pt.height=M.height,M.depthTexture.needsUpdate=!0),it?ht(M.depthTexture,0):_t(M.depthTexture,0);let vt=j.__webglTexture,J=Ue(M),K=it?i.TEXTURE_CUBE_MAP_POSITIVE_X+k:i.TEXTURE_2D,xt=M.depthTexture.format===wi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(M.depthTexture.format===_i)dt(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xt,K,vt,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,xt,K,vt,0);else if(M.depthTexture.format===wi)dt(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xt,K,vt,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,xt,K,vt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function pe(A){let M=n.get(A),k=A.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==A.depthTexture){let it=A.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),it){let j=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,it.removeEventListener("dispose",j)};it.addEventListener("dispose",j),M.__depthDisposeCallback=j}M.__boundDepthTexture=it}if(A.depthTexture&&!M.__autoAllocateDepthBuffer)if(k)for(let it=0;it<6;it++)Wt(M.__webglFramebuffer[it],A,it);else A.texture.mipmaps.length>0?Wt(M.__webglFramebuffer[0],A,0):Wt(M.__webglFramebuffer,A,0);else if(k){M.__webglDepthbuffer=[];for(let it=0;it<6;it++)if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[it]),M.__webglDepthbuffer[it]===void 0)M.__webglDepthbuffer[it]=i.createRenderbuffer(),se(M.__webglDepthbuffer[it],A,!1);else{let j=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=M.__webglDepthbuffer[it];i.bindRenderbuffer(i.RENDERBUFFER,pt),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,pt)}}else if(A.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),se(M.__webglDepthbuffer,A,!1);else{let j=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,pt),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,pt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function _e(A,M,k){let it=n.get(A);M!==void 0&&St(it.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&pe(A)}function Ee(A){let M=A.texture,k=n.get(A),it=n.get(M);A.addEventListener("dispose",N),I(A);let j=A.textures,pt=A.isWebGLCubeRenderTarget===!0,vt=j.length>1;if(vt||(it.__webglTexture===void 0&&(it.__webglTexture=i.createTexture()),it.__version=M.version,a.memory.textures++),pt){k.__webglFramebuffer=[];for(let J=0;J<6;J++)if(M.mipmaps.length>0){k.__webglFramebuffer[J]=[];for(let K=0;K<M.mipmaps.length;K++)k.__webglFramebuffer[J][K]=i.createFramebuffer()}else k.__webglFramebuffer[J]=i.createFramebuffer()}else{if(M.mipmaps.length>0){k.__webglFramebuffer=[];for(let J=0;J<M.mipmaps.length;J++)k.__webglFramebuffer[J]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(vt)for(let J=0,K=j.length;J<K;J++){let xt=n.get(j[J]);xt.__webglTexture===void 0&&(xt.__webglTexture=i.createTexture(),a.memory.textures++)}if(A.samples>0&&dt(A)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let J=0;J<j.length;J++){let K=j[J];k.__webglColorRenderbuffer[J]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[J]);let xt=r.convert(K.format,K.colorSpace),Ft=r.convert(K.type),L=w(K.internalFormat,xt,Ft,K.normalized,K.colorSpace,A.isXRRenderTarget===!0),$=Ue(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,$,L,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.RENDERBUFFER,k.__webglColorRenderbuffer[J])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),se(k.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(pt){e.bindTexture(i.TEXTURE_CUBE_MAP,it.__webglTexture),te(i.TEXTURE_CUBE_MAP,M);for(let J=0;J<6;J++)if(M.mipmaps.length>0)for(let K=0;K<M.mipmaps.length;K++)St(k.__webglFramebuffer[J][K],A,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,K);else St(k.__webglFramebuffer[J],A,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);S(M)?y(i.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}else if(vt){for(let J=0,K=j.length;J<K;J++){let xt=j[J],Ft=n.get(xt),L=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(L=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(L,Ft.__webglTexture),te(L,xt),St(k.__webglFramebuffer,A,xt,i.COLOR_ATTACHMENT0+J,L,0),S(xt)&&y(L)}e.unbindTexture()}else{let J=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(J=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(J,it.__webglTexture),te(J,M),M.mipmaps.length>0)for(let K=0;K<M.mipmaps.length;K++)St(k.__webglFramebuffer[K],A,M,i.COLOR_ATTACHMENT0,J,K);else St(k.__webglFramebuffer,A,M,i.COLOR_ATTACHMENT0,J,0);S(M)?y(J):M.mipmaps.length>0&&i.texParameteri(J,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}A.depthBuffer&&pe(A)}function O(A){let M=A.textures;for(let k=0,it=M.length;k<it;k++){let j=M[k];if(S(j)&&j.mipmapsAutoUpdate===!0){let pt=E(A),vt=n.get(j).__webglTexture;e.bindTexture(pt,vt),y(pt),e.unbindTexture()}}}let je=[];function me(A){if(A.samples>0){if(dt(A)===!1){let M=A.textures,k=A.width,it=A.height,j=i.COLOR_BUFFER_BIT,pt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=n.get(A),J=M.length>1;if(J)for(let xt=0;xt<M.length;xt++)e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,vt.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,vt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,vt.__webglFramebuffer);for(let xt=0;xt<M.length;xt++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),J){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,vt.__webglColorRenderbuffer[xt]);let Ft=n.get(M[xt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ft,0)}i.blitFramebuffer(0,0,k,it,0,0,k,it,j,i.NEAREST),l===!0&&(je.length=0,je.push(i.COLOR_ATTACHMENT0+xt),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&je.push(pt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,je))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),J)for(let xt=0;xt<M.length;xt++){e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,vt.__webglColorRenderbuffer[xt]);let Ft=n.get(M[xt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,Ft,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,vt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let M=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function Ue(A){return Math.min(s.maxSamples,A.samples)}function dt(A){let M=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Xe(A){let M=a.render.frame;h.get(A)!==M&&(h.set(A,M),A.update())}function Zt(A,M){let k=A.colorSpace,it=A.format,j=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||k!==ia&&k!==qi&&(ye.getTransfer(k)===Le?(it!==Dn||j!==Ln)&&jt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Jt("WebGLTextures: Unsupported texture color space:",k)),M}function ne(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=Yt,this.resetTextureUnits=q,this.getTextureUnits=at,this.setTextureUnits=mt,this.setTexture2D=_t,this.setTexture2DArray=lt,this.setTexture3D=Ut,this.setTextureCube=ht,this.rebindTextures=_e,this.setupRenderTarget=Ee,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=me,this.setupDepthRenderbuffer=pe,this.setupFrameBufferTexture=St,this.useMultisampledRTT=dt,this.dispose=z}function zv(i,t){function e(n,s=qi){let r,a=ye.getTransfer(s);if(n===Ln)return i.UNSIGNED_BYTE;if(n===wl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Tl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Zh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Jh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Yh)return i.BYTE;if(n===$h)return i.SHORT;if(n===Ir)return i.UNSIGNED_SHORT;if(n===Sl)return i.INT;if(n===ai)return i.UNSIGNED_INT;if(n===xn)return i.FLOAT;if(n===rn)return i.HALF_FLOAT;if(n===Kh)return i.ALPHA;if(n===jh)return i.RGB;if(n===Dn)return i.RGBA;if(n===_i)return i.DEPTH_COMPONENT;if(n===wi)return i.DEPTH_STENCIL;if(n===El)return i.RED;if(n===Al)return i.RED_INTEGER;if(n===hs)return i.RG;if(n===Rl)return i.RG_INTEGER;if(n===Cl)return i.RGBA_INTEGER;if(n===Fa||n===Oa||n===Ba||n===za)if(a===Le)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Fa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===za)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Fa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Oa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ba)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===za)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Pl||n===Il||n===Ll||n===Dl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Pl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Il)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ll)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Dl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Nl||n===Ul||n===Fl||n===Ol||n===Bl||n===ka||n===zl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Nl||n===Ul)return a===Le?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Fl)return a===Le?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ol)return r.COMPRESSED_R11_EAC;if(n===Bl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ka)return r.COMPRESSED_RG11_EAC;if(n===zl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===kl||n===Hl||n===Gl||n===Vl||n===Wl||n===Xl||n===ql||n===Yl||n===$l||n===Zl||n===Jl||n===Kl||n===jl||n===Ql)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===kl)return a===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Hl)return a===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Gl)return a===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Vl)return a===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Wl)return a===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Xl)return a===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ql)return a===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Yl)return a===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===$l)return a===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Zl)return a===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Jl)return a===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Kl)return a===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===jl)return a===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ql)return a===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===tc||n===ec||n===nc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===tc)return a===Le?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ec)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===nc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ic||n===sc||n===Ha||n===rc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ic)return r.COMPRESSED_RED_RGTC1_EXT;if(n===sc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ha)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===rc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ks?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var kv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Hv=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Tu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new fa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Me({vertexShader:kv,fragmentShader:Hv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new fe(new Ta(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Eu=class extends vi{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,p=null,_=typeof XRWebGLBinding<"u",g=new Tu,m={},v=e.getContextAttributes(),S=null,y=null,E=[],w=[],x=new et,b=null,I=null,R=new hn;R.viewport=new Ae;let C=new hn;C.viewport=new Ae;let N=[R,C],P=new yl,U=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let _t=E[Z];return _t===void 0&&(_t=new vr,E[Z]=_t),_t.getTargetRaySpace()},this.getControllerGrip=function(Z){let _t=E[Z];return _t===void 0&&(_t=new vr,E[Z]=_t),_t.getGripSpace()},this.getHand=function(Z){let _t=E[Z];return _t===void 0&&(_t=new vr,E[Z]=_t),_t.getHandSpace()};function V(Z){let _t=w.indexOf(Z.inputSource);if(_t===-1)return;let lt=E[_t];lt!==void 0&&(lt.update(Z.inputSource,Z.frame,c||a),lt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function B(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",Y);for(let Z=0;Z<E.length;Z++){let _t=w[Z];_t!==null&&(w[Z]=null,E[Z].disconnect(_t))}U=null,z=null,g.reset();for(let Z in m)delete m[Z];if(t.setRenderTarget(S),d=null,f=null,u=null,s=null,y=null,Yt.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(x.width,x.height,!1),I!==null){let Z=I.camera;Z.fov=I.fov,Z.zoom=I.zoom,Z.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&jt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&jt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",B),s.addEventListener("inputsourceschange",Y),v.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let lt=null,Ut=null,ht=null;v.depth&&(ht=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,lt=v.stencil?wi:_i,Ut=v.stencil?ks:ai);let It={colorFormat:e.RGBA8,depthFormat:ht,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(It),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),y=new Ze(f.textureWidth,f.textureHeight,{format:Dn,type:Ln,depthTexture:new Hi(f.textureWidth,f.textureHeight,Ut,void 0,void 0,void 0,void 0,void 0,void 0,lt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let lt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,lt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new Ze(d.framebufferWidth,d.framebufferHeight,{format:Dn,type:Ln,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Yt.setContext(s),Yt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Y(Z){for(let _t=0;_t<Z.removed.length;_t++){let lt=Z.removed[_t],Ut=w.indexOf(lt);Ut>=0&&(w[Ut]=null,E[Ut].disconnect(lt))}for(let _t=0;_t<Z.added.length;_t++){let lt=Z.added[_t],Ut=w.indexOf(lt);if(Ut===-1){for(let It=0;It<E.length;It++)if(It>=w.length){w.push(lt),Ut=It;break}else if(w[It]===null){w[It]=lt,Ut=It;break}if(Ut===-1)break}let ht=E[Ut];ht&&ht.connect(lt)}}function W(Z,_t){_t===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(_t.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let _t=Z.near,lt=Z.far;g.texture!==null&&(g.depthNear>0&&(_t=g.depthNear),g.depthFar>0&&(lt=g.depthFar)),P.near=C.near=R.near=_t,P.far=C.far=R.far=lt,(U!==P.near||z!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),U=P.near,z=P.far),P.layers.mask=Z.layers.mask|6,R.layers.mask=P.layers.mask&-5,C.layers.mask=P.layers.mask&-3;let Ut=Z.parent,ht=P.cameras;W(P,Ut);for(let It=0;It<ht.length;It++)W(ht[It],Ut);P.projectionMatrix.copy(R.projectionMatrix),P.projectionMatrixInverse.copy(R.projectionMatrixInverse),I===null&&Z.isPerspectiveCamera&&(I={camera:Z,fov:Z.fov,zoom:Z.zoom}),q(Z,P,Ut)};function q(Z,_t,lt){lt===null?Z.matrix.copy(_t.matrixWorld):(Z.matrix.copy(lt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(_t.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(_t.projectionMatrix),Z.projectionMatrixInverse.copy(_t.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Jo*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(Z){l=Z,f!==null&&(f.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(P)},this.getCameraTexture=function(Z){return m[Z]};let at=null;function mt(Z,_t){if(h=_t.getViewerPose(c||a),p=_t,h!==null){let lt=h.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let Ut=!1;lt.length!==P.cameras.length&&(P.cameras.length=0,Ut=!0);for(let Ht=0;Ht<lt.length;Ht++){let te=lt[Ht],Se=null;if(d!==null)Se=d.getViewport(te);else{let gt=u.getViewSubImage(f,te);Se=gt.viewport,Ht===0&&(t.setRenderTargetTextures(y,gt.colorTexture,gt.depthStencilTexture),t.setRenderTarget(y))}let tt=N[Ht];tt===void 0&&(tt=new hn,tt.layers.enable(Ht),tt.viewport=new Ae,N[Ht]=tt),tt.matrix.fromArray(te.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(te.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set(Se.x,Se.y,Se.width,Se.height),Ht===0&&(P.matrix.copy(tt.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Ut===!0&&P.cameras.push(tt)}let ht=s.enabledFeatures;if(ht&&ht.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let Ht=u.getDepthInformation(lt[0]);Ht&&Ht.isValid&&Ht.texture&&g.init(Ht,s.renderState)}if(ht&&ht.includes("camera-access")&&_){t.state.unbindTexture(),u=n.getBinding();for(let Ht=0;Ht<lt.length;Ht++){let te=lt[Ht].camera;if(te){let Se=m[te];Se||(Se=new fa,m[te]=Se);let tt=u.getCameraImage(te);Se.sourceTexture=tt}}}}for(let lt=0;lt<E.length;lt++){let Ut=w[lt],ht=E[lt];Ut!==null&&ht!==void 0&&ht.update(Ut,_t,c||a)}at&&at(Z,_t),_t.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:_t}),p=null}let Yt=new np;Yt.setAnimationLoop(mt),this.setAnimationLoop=function(Z){at=Z},this.dispose=function(){}}},Gv=new Te,fp=new ie;fp.set(-1,0,0,0,1,0,0,0,1);function Vv(i,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,ou(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,v,S,y){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),f(g,m),m.isMeshPhysicalMaterial&&d(g,m,y)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),_(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,v,S):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===gn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===gn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let v=t.get(m),S=v.envMap,y=v.envMapRotation;S&&(g.envMap.value=S,g.envMapRotation.value.setFromMatrix4(Gv.makeRotationFromEuler(y)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(fp),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,v,S){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*v,g.scale.value=S*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,v){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===gn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function _(g,m){let v=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Wv(i,t,e,n){let s={},r={};function a(v,S){let y=S.program;n.uniformBlockBinding(v,y,s[v.id])}function o(v,S){let y=s[v.id];y===void 0&&(p(v),y=l(v),s[v.id]=y,v.addEventListener("dispose",g));let E=S.program;n.updateUBOMapping(v,E);let w=t.render.frame;r[v.id]!==w&&(c(v),r[v.id]=w)}function l(v){let S=i.createBuffer(),y=v.__size,E=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,y,E),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function c(v){let S=s[v.id],y=v.uniforms,E=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let w=0,x=y.length;w<x;w++){let b=y[w];if(Array.isArray(b))for(let I=0,R=b.length;I<R;I++)h(b[I],w,I,E);else h(b,w,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,S,y,E){if(f(v,S,y,E)===!0){let w=v.__offset,x=v.value;if(Array.isArray(x)){let b=0;for(let I=0;I<x.length;I++){let R=x[I],C=_(R,!0);u(R,v.__data,b),b+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,v.__data)}}function u(v,S,y){typeof v=="number"||typeof v=="boolean"?S[y]=v:v.isMatrix3?(S[y]=v.elements[0],S[y+1]=v.elements[1],S[y+2]=v.elements[2],S[y+3]=0,S[y+4]=v.elements[3],S[y+5]=v.elements[4],S[y+6]=v.elements[5],S[y+7]=0,S[y+8]=v.elements[6],S[y+9]=v.elements[7],S[y+10]=v.elements[8],S[y+11]=0):ArrayBuffer.isView(v)?S.set(v.subarray(0,S.length-y),y):v.toArray(S,y)}function f(v,S,y,E){let w=v.value,x=S+"_"+y;if(Array.isArray(w)){E[x]===void 0&&(E[x]=[]);let b=E[x],I=!1;for(let R=0;R<w.length;R++)d(w[R],b,R)===!0&&(I=!0);return I}return d(w,E,x)}function d(v,S,y){if(S[y]===void 0)return typeof v=="number"||typeof v=="boolean"?S[y]=v:ArrayBuffer.isView(v)?S[y]=v.slice():S[y]=v.clone(),!0;{let E=S[y];if(typeof v=="number"||typeof v=="boolean"){if(E!==v)return S[y]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(E.equals(v)===!1)return E.copy(v),!0}}return!1}function p(v){let S=v.uniforms,y=0,E=16;for(let x=0,b=S.length;x<b;x++){let I=Array.isArray(S[x])?S[x]:[S[x]];for(let R=0,C=I.length;R<C;R++){let N=I[R],P=Array.isArray(N.value)?N.value:[N.value],U=Array.isArray(S[x])||Array.isArray(N.value),z=y;for(let B=0,Y=P.length;B<Y;B++){let W=P[B],q=_(W,U),at=y%E,mt=at%q.boundary,Yt=at+mt;y+=mt,Yt!==0&&E-Yt<q.storage&&(y+=E-Yt),B===0&&(z=y),y+=q.storage}let V=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new V((y-z)/Float32Array.BYTES_PER_ELEMENT),N.__offset=z}}let w=y%E;return w>0&&(y+=E-w),v.__size=y,v.__cache={},this}function _(v,S){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=16,y.storage=48):v.isMatrix4?(y.boundary=16,y.storage=64):v.isTexture?jt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(y.boundary=16,y.storage=v.byteLength):jt("WebGLRenderer: Unsupported uniform value type.",v),S===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function g(v){let S=v.target;S.removeEventListener("dispose",g),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function m(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:m}}var Xv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ti=null;function qv(){return Ti===null&&(Ti=new es(Xv,16,16,hs,rn),Ti.name="DFG_LUT",Ti.minFilter=pn,Ti.magFilter=pn,Ti.wrapS=gi,Ti.wrapT=gi,Ti.generateMipmaps=!1,Ti.needsUpdate=!0),Ti}var fc=class{constructor(t={}){let{canvas:e=wd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Ln}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let _=d,g=new Set([Cl,Rl,Al]),m=new Set([Ln,ai,Ir,ks,wl,Tl]),v=new Uint32Array(4),S=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,w=null,x=[],b=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Si,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,C=!1,N=null,P=null,U=null,z=null;this._outputColorSpace=Bn;let V=0,B=0,Y=null,W=-1,q=null,at=new Ae,mt=new Ae,Yt=null,Z=new Nt(0),_t=0,lt=e.width,Ut=e.height,ht=1,It=null,le=null,Ht=new Ae(0,0,lt,Ut),te=new Ae(0,0,lt,Ut),Se=!1,tt=new ns,gt=new tl,ut=!1,Dt=!1,St=new Te,se=new D,Wt=new Ae,pe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},_e=!1;function Ee(){return Y===null?ht:1}let O=n;function je(T,F){return e.getContext(T,F)}let me,Ue,dt,Xe,Zt,ne,A,M,k,it,j,pt,vt,J,K,xt,Ft,L,$,st,ct,wt,Tt;try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",re,!1),e.addEventListener("webglcontextrestored",Gt,!1),e.addEventListener("webglcontextcreationerror",Et,!1),O===null){let F="webgl2";if(O=je(F,T),O===null)throw je(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Kt()}catch(T){throw e.removeEventListener("webglcontextlost",re,!1),e.removeEventListener("webglcontextrestored",Gt,!1),e.removeEventListener("webglcontextcreationerror",Et,!1),Jt("WebGLRenderer: "+T.message),T}function Kt(){me=new i_(O),me.init(),ct=new zv(O,me),Ue=new qx(O,me,t,ct),dt=new Ov(O,me),Ue.reversedDepthBuffer&&f&&dt.buffers.depth.setReversed(!0),P=O.createFramebuffer(),U=O.createFramebuffer(),z=O.createFramebuffer(),Xe=new a_(O),Zt=new Sv,ne=new Bv(O,me,dt,Zt,Ue,ct,Xe),A=new n_(R),M=new rm(O),wt=new Wx(O,M),k=new s_(O,M,Xe,wt),it=new l_(O,k,M,wt,Xe),L=new o_(O,Ue,ne),K=new Yx(Zt),j=new bv(R,A,me,Ue,wt,K),pt=new Vv(R,Zt),vt=new Tv,J=new Iv(me),Ft=new Vx(R,A,dt,it,p,l),xt=new Fv(R,it,Ue),Tt=new Wv(O,Xe,Ue,dt),$=new Xx(O,me,Xe),st=new r_(O,me,Xe),Xe.programs=j.programs,R.capabilities=Ue,R.extensions=me,R.properties=Zt,R.renderLists=vt,R.shadowMap=xt,R.state=dt,R.info=Xe}_!==Ln&&(I=new h_(_,e.width,e.height,o,s,r));let rt=new Eu(R,O);this.xr=rt,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let T=me.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=me.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return ht},this.setPixelRatio=function(T){T===void 0||T===ht||(ht=T,this.setSize(lt,Ut,!1))},this.getSize=function(T){return T.set(lt,Ut)},this.setSize=function(T,F,X=!0){if(rt.isPresenting){jt("WebGLRenderer: Can't change size while VR device is presenting.");return}lt=T,Ut=F,e.width=Math.floor(T*ht),e.height=Math.floor(F*ht),X===!0&&(e.style.width=T+"px",e.style.height=F+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,T,F)},this.getDrawingBufferSize=function(T){return T.set(lt*ht,Ut*ht).floor()},this.setDrawingBufferSize=function(T,F,X){lt=T,Ut=F,ht=X,e.width=Math.floor(T*X),e.height=Math.floor(F*X),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,T,F)},this.setEffects=function(T){if(_===Ln){Jt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let F=0;F<T.length;F++)if(T[F].isOutputPass===!0){jt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(at)},this.getViewport=function(T){return T.copy(Ht)},this.setViewport=function(T,F,X,H){T.isVector4?Ht.set(T.x,T.y,T.z,T.w):Ht.set(T,F,X,H),dt.viewport(at.copy(Ht).multiplyScalar(Ee()).round())},this.getScissor=function(T){return T.copy(te)},this.setScissor=function(T,F,X,H){T.isVector4?te.set(T.x,T.y,T.z,T.w):te.set(T,F,X,H),dt.scissor(mt.copy(te).multiplyScalar(Ee()).round())},this.getScissorTest=function(){return Se},this.setScissorTest=function(T){dt.setScissorTest(Se=T)},this.setOpaqueSort=function(T){It=T},this.setTransparentSort=function(T){le=T},this.getClearColor=function(T){return T.copy(Ft.getClearColor())},this.setClearColor=function(){Ft.setClearColor(...arguments)},this.getClearAlpha=function(){return Ft.getClearAlpha()},this.setClearAlpha=function(){Ft.setClearAlpha(...arguments)},this.clear=function(T=!0,F=!0,X=!0){let H=0;if(T){let G=!1;if(Y!==null){let yt=Y.texture.format;G=g.has(yt)}if(G){let yt=Y.texture.type,Ot=m.has(yt),Mt=Ft.getClearColor(),Pt=Ft.getClearAlpha(),Xt=Mt.r,ee=Mt.g,ve=Mt.b;Ot?(v[0]=Xt,v[1]=ee,v[2]=ve,v[3]=Pt,O.clearBufferuiv(O.COLOR,0,v)):(S[0]=Xt,S[1]=ee,S[2]=ve,S[3]=Pt,O.clearBufferiv(O.COLOR,0,S))}else H|=O.COLOR_BUFFER_BIT}F&&(H|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(H|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&O.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),N=T},this.dispose=function(){e.removeEventListener("webglcontextlost",re,!1),e.removeEventListener("webglcontextrestored",Gt,!1),e.removeEventListener("webglcontextcreationerror",Et,!1),I!==null&&I.dispose(),Ft.dispose(),vt.dispose(),J.dispose(),ne.dispose(),Zt.dispose(),A.dispose(),it.dispose(),k.dispose(),wt.dispose(),Tt.dispose(),j.dispose(),rt.dispose(),rt.removeEventListener("sessionstart",Ju),rt.removeEventListener("sessionend",Ku),bs.stop()};function re(T){T.preventDefault(),su("WebGLRenderer: Context Lost."),C=!0}function Gt(){su("WebGLRenderer: Context Restored."),C=!1;let T=Xe.autoReset,F=xt.enabled,X=xt.autoUpdate,H=xt.needsUpdate,G=xt.type;Kt(),Xe.autoReset=T,xt.enabled=F,xt.autoUpdate=X,xt.needsUpdate=H,xt.type=G}function Et(T){Jt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function ce(T){let F=T.target;F.removeEventListener("dispose",ce),Qe(F)}function Qe(T){jn(T),Zt.remove(T)}function jn(T){let F=Zt.get(T).programs;F!==void 0&&(F.forEach(function(X){j.releaseProgram(X)}),(T.isShaderMaterial||T.isNodeMaterial)&&j.releaseShaderCache(T))}this.renderBufferDirect=function(T,F,X,H,G,yt){F===null&&(F=pe);let Ot=G.isMesh&&G.matrixWorld.determinantAffine()<0,Mt=Fp(T,F,X,H,G);dt.setMaterial(H,Ot);let Pt=X.index,Xt=1;if(H.wireframe===!0){if(Pt=k.getWireframeAttribute(X),Pt===void 0)return;Xt=2}let ee=X.drawRange,ve=X.attributes.position,zt=ee.start*Xt,ge=(ee.start+ee.count)*Xt;yt!==null&&(zt=Math.max(zt,yt.start*Xt),ge=Math.min(ge,(yt.start+yt.count)*Xt)),Pt!==null?(zt=Math.max(zt,0),ge=Math.min(ge,Pt.count)):ve!=null&&(zt=Math.max(zt,0),ge=Math.min(ge,ve.count));let qe=ge-zt;if(qe<0||qe===1/0)return;wt.setup(G,H,Mt,X,Pt);let Be,Fe=$;if(Pt!==null&&(Be=M.get(Pt),Fe=st,Fe.setIndex(Be)),G.isMesh)H.wireframe===!0?(dt.setLineWidth(H.wireframeLinewidth*Ee()),Fe.setMode(O.LINES)):Fe.setMode(O.TRIANGLES);else if(G.isLine){let yn=H.linewidth;yn===void 0&&(yn=1),dt.setLineWidth(yn*Ee()),G.isLineSegments?Fe.setMode(O.LINES):G.isLineLoop?Fe.setMode(O.LINE_LOOP):Fe.setMode(O.LINE_STRIP)}else G.isPoints?Fe.setMode(O.POINTS):G.isSprite&&Fe.setMode(O.TRIANGLES);if(G.isBatchedMesh)if(me.get("WEBGL_multi_draw"))Fe.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let yn=G._multiDrawStarts,Bt=G._multiDrawCounts,Tn=G._multiDrawCount,Pe=Pt?M.get(Pt).bytesPerElement:1,Ss=Zt.get(H).currentProgram.getUniforms();for(let Mn=0;Mn<Tn;Mn++)Ss.setValue(O,"_gl_DrawID",Mn),Fe.render(yn[Mn]/Pe,Bt[Mn])}else if(G.isInstancedMesh)Fe.renderInstances(zt,qe,G.count);else if(X.isInstancedBufferGeometry){let yn=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Bt=Math.min(X.instanceCount,yn);Fe.renderInstances(zt,qe,Bt)}else Fe.render(zt,qe)};function Zu(T,F,X,H){N!==null&&T.isNodeMaterial&&N.setObject(H,T),ut===!0&&K.setState(T,X,!1),T.transparent===!0&&T.side===We&&T.forceSinglePass===!1?(T.side=gn,T.needsUpdate=!0,qr(T,F,H),T.side=ls,T.needsUpdate=!0,qr(T,F,H),T.side=We):qr(T,F,H)}this.compile=function(T,F,X=null){X===null&&(X=T),N!==null&&N.renderStart(T,F,X),w=J.get(X),w.init(F),b.push(w),X.traverseVisible(function(G){G.isLight&&G.layers.test(F.layers)&&(w.pushLight(G),G.castShadow&&w.pushShadow(G))}),T!==X&&T.traverseVisible(function(G){G.isLight&&G.layers.test(F.layers)&&(w.pushLight(G),G.castShadow&&w.pushShadow(G))}),w.setupLights(),N!==null&&N.updateLights(w.state.lightsArray),Dt=this.localClippingEnabled,ut=K.init(this.clippingPlanes,Dt),ut===!0&&K.setGlobalState(this.clippingPlanes,F),N!==null&&xt.render(w.state.shadowsArray,X,F);let H=new Set;return T.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let yt=G.material;if(yt)if(Array.isArray(yt))for(let Ot=0;Ot<yt.length;Ot++){let Mt=yt[Ot];Zu(Mt,X,F,G),H.add(Mt)}else Zu(yt,X,F,G),H.add(yt)}),w=b.pop(),N!==null&&N.renderEnd(),H},this.compileAsync=function(T,F,X=null){let H=this.compile(T,F,X);return new Promise(G=>{function yt(){if(H.forEach(function(Ot){let Pt=Zt.get(Ot).currentProgram;(Pt===void 0||Pt.isReady())&&H.delete(Ot)}),H.size===0){G(T);return}setTimeout(yt,10)}me.get("KHR_parallel_shader_compile")!==null?yt():setTimeout(yt,10)})};let Xc=null;function Np(T){Xc&&Xc(T)}function Ju(){bs.stop()}function Ku(){bs.start()}let bs=new np;bs.setAnimationLoop(Np),typeof self<"u"&&bs.setContext(self),this.setAnimationLoop=function(T){Xc=T,rt.setAnimationLoop(T),T===null?bs.stop():bs.start()},rt.addEventListener("sessionstart",Ju),rt.addEventListener("sessionend",Ku),this.render=function(T,F){if(F!==void 0&&F.isCamera!==!0){Jt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;N!==null&&N.renderStart(T,F);let X=rt.enabled===!0&&rt.isPresenting===!0,H=I!==null&&(Y===null||X)&&I.begin(R,Y);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),rt.enabled===!0&&rt.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(rt.cameraAutoUpdate===!0&&rt.updateCamera(F),F=rt.getCamera()),T.isScene===!0&&T.onBeforeRender(R,T,F,Y),w=J.get(T,b.length),w.init(F),w.state.textureUnits=ne.getTextureUnits(),b.push(w),St.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?gt.setFromArrayCamera(F):tt.setFromProjectionMatrix(St,qn,F.reversedDepth),Dt=this.localClippingEnabled,ut=K.init(this.clippingPlanes,Dt),E=vt.get(T,x.length),E.init(),x.push(E),this.info.render.frame++,rt.enabled===!0&&rt.isPresenting===!0){let Ot=R.xr.getDepthSensingMesh();Ot!==null&&qc(Ot,F,-1/0,R.sortObjects)}qc(T,F,0,R.sortObjects),E.finish(),N!==null&&N.updateLights(w.state.lightsArray),R.sortObjects===!0&&E.sort(It,le),_e=rt.enabled===!1||rt.isPresenting===!1||rt.hasDepthSensing()===!1,_e&&Ft.addToRenderList(E,T),this.info.autoReset===!0&&this.info.reset(),ut===!0&&K.beginShadows();let G=w.state.shadowsArray;if(xt.render(G,T,F),ut===!0&&K.endShadows(),(H&&I.hasRenderPass())===!1){let Ot=E.opaque,Mt=E.transmissive;if(w.setupLights(),F.isArrayCamera){let Pt=F.cameras;if(Mt.length>0)for(let Xt=0,ee=Pt.length;Xt<ee;Xt++){let ve=Pt[Xt];Qu(Ot,Mt,T,ve)}_e&&Ft.render(T);for(let Xt=0,ee=Pt.length;Xt<ee;Xt++){let ve=Pt[Xt];ju(E,T,ve,ve.viewport)}}else Mt.length>0&&Qu(Ot,Mt,T,F),_e&&Ft.render(T),ju(E,T,F)}Y!==null&&B===0&&(ne.updateMultisampleRenderTarget(Y),ne.updateRenderTargetMipmap(Y)),H&&I.end(R),T.isScene===!0&&T.onAfterRender(R,T,F),wt.resetDefaultState(),W=-1,q=null,b.pop(),b.length>0?(w=b[b.length-1],ne.setTextureUnits(w.state.textureUnits),ut===!0&&K.setGlobalState(R.clippingPlanes,w.state.camera)):w=null,x.pop(),x.length>0?E=x[x.length-1]:E=null,N!==null&&N.renderEnd()};function qc(T,F,X,H){if(T.visible===!1)return;if(T.layers.test(F.layers)){if(T.isGroup)X=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(F);else if(T.isLight)w.pushLight(T),T.castShadow&&w.pushShadow(T);else if(T.isSprite){let Ot=F.isArrayCamera?gt:tt;if(!T.frustumCulled||T.intersectsFrustum(Ot)){H&&Wt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(St);let Mt=it.update(T),Pt=T.material;Pt.visible&&E.push(T,Mt,Pt,X,Wt.z,null,F)}}else if(T.isMesh||T.isLine||T.isPoints){let Ot=F.isArrayCamera?gt:tt;if(!T.frustumCulled||T.intersectsFrustum(Ot)){let Mt=it.update(T),Pt=T.material;if(H&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Wt.copy(T.boundingSphere.center)):(Mt.boundingSphere===null&&Mt.computeBoundingSphere(),Wt.copy(Mt.boundingSphere.center)),Wt.applyMatrix4(T.matrixWorld).applyMatrix4(St)),Array.isArray(Pt)){let Xt=Mt.groups;for(let ee=0,ve=Xt.length;ee<ve;ee++){let zt=Xt[ee],ge=Pt[zt.materialIndex];ge&&ge.visible&&E.push(T,Mt,ge,X,Wt.z,zt,F)}}else Pt.visible&&E.push(T,Mt,Pt,X,Wt.z,null,F)}}}let yt=T.children;for(let Ot=0,Mt=yt.length;Ot<Mt;Ot++)qc(yt[Ot],F,X,H)}function ju(T,F,X,H){let{opaque:G,transmissive:yt,transparent:Ot}=T;w.setupLightsView(X),ut===!0&&K.setGlobalState(R.clippingPlanes,X),H&&dt.viewport(at.copy(H)),G.length>0&&ro(G,F,X),yt.length>0&&ro(yt,F,X),Ot.length>0&&ro(Ot,F,X),dt.buffers.depth.setTest(!0),dt.buffers.depth.setMask(!0),dt.buffers.color.setMask(!0),dt.setPolygonOffset(!1)}function Qu(T,F,X,H){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[H.id]===void 0){let zt=me.has("EXT_color_buffer_half_float")||me.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[H.id]=new Ze(1,1,{generateMipmaps:!0,type:zt?rn:Ln,minFilter:zs,samples:Math.max(4,Ue.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ye.workingColorSpace})}let yt=w.state.transmissionRenderTarget[H.id],Ot=H.viewport||at;yt.setSize(Ot.z*R.transmissionResolutionScale,Ot.w*R.transmissionResolutionScale);let Mt=R.getRenderTarget(),Pt=R.getActiveCubeFace(),Xt=R.getActiveMipmapLevel();R.setRenderTarget(yt),R.getClearColor(Z),_t=R.getClearAlpha(),_t<1&&R.setClearColor(16777215,.5),R.clear(),_e&&Ft.render(X);let ee=R.toneMapping;R.toneMapping=Si;let ve=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),w.setupLightsView(H),ut===!0&&K.setGlobalState(R.clippingPlanes,H),ro(T,X,H),ne.updateMultisampleRenderTarget(yt),ne.updateRenderTargetMipmap(yt),me.has("WEBGL_multisampled_render_to_texture")===!1){let zt=!1;for(let ge=0,qe=F.length;ge<qe;ge++){let Be=F[ge],{object:Fe,geometry:yn,material:Bt,group:Tn}=Be;if(Bt.side===We&&Fe.layers.test(H.layers)){let Pe=Bt.side;Bt.side=gn,Bt.needsUpdate=!0,tf(Fe,X,H,yn,Bt,Tn),Bt.side=Pe,Bt.needsUpdate=!0,zt=!0}}zt===!0&&(ne.updateMultisampleRenderTarget(yt),ne.updateRenderTargetMipmap(yt))}R.setRenderTarget(Mt,Pt,Xt),R.setClearColor(Z,_t),ve!==void 0&&(H.viewport=ve),R.toneMapping=ee}function ro(T,F,X){let H=F.isScene===!0?F.overrideMaterial:null;for(let G=0,yt=T.length;G<yt;G++){let Ot=T[G],{object:Mt,geometry:Pt,group:Xt}=Ot,ee=Ot.material;ee.allowOverride===!0&&H!==null&&(ee=H),Mt.layers.test(X.layers)&&tf(Mt,F,X,Pt,ee,Xt)}}function tf(T,F,X,H,G,yt){N!==null&&G.isNodeMaterial&&N.setObject(T,G),T.onBeforeRender(R,F,X,H,G,yt),T.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),G.onBeforeRender(R,F,X,H,T,yt),G.transparent===!0&&G.side===We&&G.forceSinglePass===!1?(G.side=gn,G.needsUpdate=!0,R.renderBufferDirect(X,F,H,G,T,yt),G.side=ls,G.needsUpdate=!0,R.renderBufferDirect(X,F,H,G,T,yt),G.side=We):R.renderBufferDirect(X,F,H,G,T,yt),T.onAfterRender(R,F,X,H,G,yt)}function ef(T){let F=0;for(let X of T)X.texture!==null&&F++;return F}function qr(T,F,X){F.isScene!==!0&&(F=pe);let H=Zt.get(T),G=w.state.lights,yt=w.state.shadowsArray,Ot=G.state.version,Mt=j.getParameters(T,G.state,yt,F,X,w.state.lightProbeGridArray),Pt=j.getProgramCacheKey(Mt),Xt=H.programs;H.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?F.environment:null,H.fog=F.fog;let ee=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;H.envMap=A.get(T.envMap||H.environment,ee),H.envMapRotation=H.environment!==null&&T.envMap===null?F.environmentRotation:T.envMapRotation,Xt===void 0&&(T.addEventListener("dispose",ce),Xt=new Map,H.programs=Xt,H.programVariants=new Map);let ve=Xt.get(Pt);if(ve!==void 0){if(H.currentProgram===ve&&H.lightsStateVersion===Ot)return sf(T,Mt),ve}else Mt.uniforms=j.getUniforms(T),N!==null&&T.isNodeMaterial&&N.build(T,X,Mt),T.onBeforeCompile(Mt,R),ve=j.acquireProgram(Mt,Pt),Xt.set(Pt,ve),H.uniforms=Mt.uniforms;let zt=H.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(zt.clippingPlanes=K.uniform),sf(T,Mt),H.needsLights=Bp(T),H.lightsStateVersion=Ot,H.needsLights&&(zt.ambientLightColor.value=G.state.ambient,zt.sunLights.value=G.state.sun,zt.sunLightShadows.value=G.state.sunShadow,zt.directionalLights.value=G.state.directional,zt.directionalLightShadows.value=G.state.directionalShadow,zt.spotLights.value=G.state.spot,zt.spotLightShadows.value=G.state.spotShadow,zt.rectAreaLights.value=G.state.rectArea,zt.ltc_1.value=G.state.rectAreaLTC1,zt.ltc_2.value=G.state.rectAreaLTC2,zt.pointLights.value=G.state.point,zt.pointLightShadows.value=G.state.pointShadow,zt.hemisphereLights.value=G.state.hemi,zt.sunShadowMatrix.value=G.state.sunShadowMatrix,zt.sunShadowCascade.value=G.state.sunShadowCascade,zt.directionalShadowMatrix.value=G.state.directionalShadowMatrix,zt.spotLightMatrix.value=G.state.spotLightMatrix,zt.spotLightMap.value=G.state.spotLightMap,zt.pointShadowMatrix.value=G.state.pointShadowMatrix),H.numLightProbeGrids=ef(w.state.lightProbeGridArray),H.currentProgram=ve,H.uniformsList=null,ve}function Up(T,F,X,H,G){let yt=Zt.get(T),Ot=yt.currentProgram.id+","+H+","+G,Mt=yt.programVariants.get(Ot);return Mt===void 0?(Mt=qr(T,F,X),yt.programVariants.set(Ot,Mt)):(yt.currentProgram=Mt,yt.uniformsList=null,yt.outputColorSpace=H,yt.toneMapping=G),Mt}function nf(T){if(T.uniformsList===null){let F=T.currentProgram.getUniforms();T.uniformsList=Dr.seqWithValue(F.seq,T.uniforms)}return T.uniformsList}function sf(T,F){let X=Zt.get(T);X.outputColorSpace=F.outputColorSpace,X.batching=F.batching,X.batchingColor=F.batchingColor,X.instancing=F.instancing,X.instancingColor=F.instancingColor,X.instancingMorph=F.instancingMorph,X.skinning=F.skinning,X.morphTargets=F.morphTargets,X.morphNormals=F.morphNormals,X.morphColors=F.morphColors,X.morphTargetsCount=F.morphTargetsCount,X.numClippingPlanes=F.numClippingPlanes,X.numIntersection=F.numClipIntersection,X.vertexAlphas=F.vertexAlphas,X.vertexTangents=F.vertexTangents,X.toneMapping=F.toneMapping}function Fp(T,F,X,H,G){F.isScene!==!0&&(F=pe),ne.resetTextureUnits();let yt=F.fog,Ot=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?F.environment:null,Mt=Y===null?R.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:ye.workingColorSpace,Pt=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Xt=A.get(H.envMap||Ot,Pt),ee=H.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,ve=!!X.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),zt=!!X.morphAttributes.position,ge=!!X.morphAttributes.normal,qe=!!X.morphAttributes.color,Be=Si;H.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(Be=R.toneMapping);let Fe=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,yn=Fe!==void 0?Fe.length:0,Bt=Zt.get(H),Tn=w.state.lights;if(ut===!0&&(Dt===!0||T!==q)){let ze=T===q&&H.id===W;K.setState(H,T,ze)}let Pe=!1,Ss=!1;H.version===Bt.__version?Bt.needsLights&&Bt.lightsStateVersion!==Tn.state.version||G.isBatchedMesh&&Bt.batching===!1||!G.isBatchedMesh&&Bt.batching===!0||G.isBatchedMesh&&Bt.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&Bt.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&Bt.instancing===!1||!G.isInstancedMesh&&Bt.instancing===!0||G.isSkinnedMesh&&Bt.skinning===!1||!G.isSkinnedMesh&&Bt.skinning===!0||G.isInstancedMesh&&Bt.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Bt.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Bt.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Bt.instancingMorph===!1&&G.morphTexture!==null||Bt.envMap!==Xt||H.fog===!0&&Bt.fog!==yt||Bt.numClippingPlanes!==void 0&&(Bt.numClippingPlanes!==K.numPlanes||Bt.numIntersection!==K.numIntersection)||Bt.vertexAlphas!==ee||Bt.vertexTangents!==ve||Bt.morphTargets!==zt||Bt.morphNormals!==ge||Bt.morphColors!==qe||Bt.morphTargetsCount!==yn||Bt.numLightProbeGrids!==ef(w.state.lightProbeGridArray)?Pe=!0:(Bt.outputColorSpace!==Mt||Bt.toneMapping!==Be)&&(Ss=!0):(Pe=!0,Bt.__version=H.version);let Mn=Bt.currentProgram;(Pe===!0||Ss===!0)&&(Mn=Ss===!0?Up(H,F,G,Mt,Be):qr(H,F,G),N&&H.isNodeMaterial&&N.onUpdateProgram(H,Mn,Bt));let ao=!1,Ji=!1,ws=!1,we=Mn.getUniforms(),cn=Bt.uniforms;if(dt.useProgram(Mn.program)&&(ao=!0,Ji=!0,ws=!0),H.id!==W&&(W=H.id,Ji=!0),ao||q!==T){dt.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),we.setValue(O,"projectionMatrix",T.projectionMatrix),we.setValue(O,"viewMatrix",T.matrixWorldInverse);let sn=we.map.cameraPosition;sn!==void 0&&sn.setValue(O,se.setFromMatrixPosition(T.matrixWorld)),Ue.logarithmicDepthBuffer&&we.setValue(O,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&we.setValue(O,"isOrthographic",T.isOrthographicCamera===!0),q!==T&&(q=T,Ji=!0,ws=!0)}if(Bt.needsLights&&(Tn.state.sunShadowMap.length>0&&we.setValue(O,"sunShadowMap",Tn.state.sunShadowMap,ne),Tn.state.directionalShadowMap.length>0&&we.setValue(O,"directionalShadowMap",Tn.state.directionalShadowMap,ne),Tn.state.spotShadowMap.length>0&&we.setValue(O,"spotShadowMap",Tn.state.spotShadowMap,ne),Tn.state.pointShadowMap.length>0&&we.setValue(O,"pointShadowMap",Tn.state.pointShadowMap,ne)),G.isSkinnedMesh){we.setOptional(O,G,"bindMatrix"),we.setOptional(O,G,"bindMatrixInverse");let ze=G.skeleton;ze&&(ze.boneTexture===null&&ze.computeBoneTexture(),we.setValue(O,"boneTexture",ze.boneTexture,ne))}G.isBatchedMesh&&(we.setOptional(O,G,"batchingTexture"),we.setValue(O,"batchingTexture",G._matricesTexture,ne),we.setOptional(O,G,"batchingIdTexture"),we.setValue(O,"batchingIdTexture",G._indirectTexture,ne),we.setOptional(O,G,"batchingColorTexture"),G._colorsTexture!==null&&we.setValue(O,"batchingColorTexture",G._colorsTexture,ne));let Qn=X.morphAttributes;if((Qn.position!==void 0||Qn.normal!==void 0||Qn.color!==void 0)&&L.update(G,X,Mn),(Ji||Bt.receiveShadow!==G.receiveShadow)&&(Bt.receiveShadow=G.receiveShadow,we.setValue(O,"receiveShadow",G.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&F.environment!==null&&(cn.envMapIntensity.value=F.environmentIntensity),cn.dfgLUT!==void 0&&(cn.dfgLUT.value=qv()),Ji){if(we.setValue(O,"toneMappingExposure",R.toneMappingExposure),Bt.needsLights&&Op(cn,ws),yt&&H.fog===!0&&pt.refreshFogUniforms(cn,yt),pt.refreshMaterialUniforms(cn,H,ht,Ut,w.state.transmissionRenderTarget[T.id]),Bt.needsLights&&Bt.numLightProbeGrids>0){let ze=y,sn=0;for(let di of w.state.lightProbeGridArray)di.texture!==null&&(ze.textures[sn]=di.texture,ze.min[sn]=di.boundingBox.min,ze.max[sn]=di.boundingBox.max,ze.resolution[sn]=di.resolution,ze.intensity[sn]=di.intensity,sn++);for(let di in ze)ze[di].length=sn;cn.probesSH.value=ze.textures,cn.probesMin.value=ze.min,cn.probesMax.value=ze.max,cn.probesResolution.value=ze.resolution,cn.probesIntensity.value=ze.intensity}Dr.upload(O,nf(Bt),cn,ne)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(Dr.upload(O,nf(Bt),cn,ne),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&we.setValue(O,"center",G.center),we.setValue(O,"modelViewMatrix",G.modelViewMatrix),we.setValue(O,"normalMatrix",G.normalMatrix),we.setValue(O,"modelMatrix",G.matrixWorld),H.uniformsGroups!==void 0){let ze=H.uniformsGroups;for(let sn=0,di=ze.length;sn<di;sn++){let af=ze[sn];Tt.update(af,Mn),Tt.bind(af,Mn)}}return Mn}function Op(T,F){T.ambientLightColor.needsUpdate=F,T.sunLights.needsUpdate=F,T.sunLightShadows.needsUpdate=F,T.directionalLights.needsUpdate=F,T.directionalLightShadows.needsUpdate=F,T.pointLights.needsUpdate=F,T.pointLightShadows.needsUpdate=F,T.spotLights.needsUpdate=F,T.spotLightShadows.needsUpdate=F,T.rectAreaLights.needsUpdate=F,T.hemisphereLights.needsUpdate=F}function Bp(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return Y},this.setRenderTargetTextures=function(T,F,X){let H=Zt.get(T);H.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),Zt.get(T.texture).__webglTexture=F,Zt.get(T.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:X,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,F){let X=Zt.get(T);X.__webglFramebuffer=F,X.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(T,F=0,X=0){Y=T,V=F,B=X;let H=null,G=!1,yt=!1;if(T){let Mt=Zt.get(T);if(Mt.__useDefaultFramebuffer!==void 0){dt.bindFramebuffer(O.FRAMEBUFFER,Mt.__webglFramebuffer),at.copy(T.viewport),mt.copy(T.scissor),Yt=T.scissorTest,dt.viewport(at),dt.scissor(mt),dt.setScissorTest(Yt),W=-1;return}else if(Mt.__webglFramebuffer===void 0)ne.setupRenderTarget(T);else if(Mt.__hasExternalTextures)ne.rebindTextures(T,Zt.get(T.texture).__webglTexture,Zt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let ee=T.depthTexture;if(Mt.__boundDepthTexture!==ee){if(ee!==null&&Zt.has(ee)&&(T.width!==ee.image.width||T.height!==ee.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ne.setupDepthRenderbuffer(T)}}let Pt=T.texture;(Pt.isData3DTexture||Pt.isDataArrayTexture||Pt.isCompressedArrayTexture)&&(yt=!0);let Xt=Zt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Xt[F])?H=Xt[F][X]:H=Xt[F],G=!0):T.samples>0&&ne.useMultisampledRTT(T)===!1?H=Zt.get(T).__webglMultisampledFramebuffer:Array.isArray(Xt)?H=Xt[X]:H=Xt,at.copy(T.viewport),mt.copy(T.scissor),Yt=T.scissorTest}else at.copy(Ht).multiplyScalar(ht).round(),mt.copy(te).multiplyScalar(ht).round(),Yt=Se;if(X!==0&&(H=P),dt.bindFramebuffer(O.FRAMEBUFFER,H)&&dt.drawBuffers(T,H),dt.viewport(at),dt.scissor(mt),dt.setScissorTest(Yt),G){let Mt=Zt.get(T.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+F,Mt.__webglTexture,X)}else if(yt){let Mt=F;for(let Pt=0;Pt<T.textures.length;Pt++){let Xt=Zt.get(T.textures[Pt]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Pt,Xt.__webglTexture,X,Mt)}}else if(T!==null&&X!==0){let Mt=Zt.get(T.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Mt.__webglTexture,X)}W=-1};function rf(T){let F=Zt.get(T);return(F.__readFormat!==T.format||F.__readType!==T.type)&&(F.__readFormat=T.format,F.__readType=T.type,F.__formatReadable=Ue.textureFormatReadable(T.format),F.__typeReadable=Ue.textureTypeReadable(T.type)),F}this.readRenderTargetPixels=function(T,F,X,H,G,yt,Ot,Mt=0){if(!(T&&T.isWebGLRenderTarget)){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pt=Zt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ot!==void 0&&(Pt=Pt[Ot]),Array.isArray(Pt)&&(Pt=Pt[0]),Pt){let Xt=dt.getBoundFramebuffer(O.READ_FRAMEBUFFER);dt.bindFramebuffer(O.READ_FRAMEBUFFER,Pt);try{let ee=T.textures[Mt],ve=ee.format,zt=ee.type;T.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Mt);let ge=rf(ee);if(ge.__formatReadable===!1){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ge.__typeReadable===!1){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=T.width-H&&X>=0&&X<=T.height-G&&O.readPixels(F,X,H,G,ct.convert(ve),ct.convert(zt),yt)}finally{dt.bindFramebuffer(O.READ_FRAMEBUFFER,Xt)}}},this.readRenderTargetPixelsAsync=async function(T,F,X,H,G,yt,Ot,Mt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pt=Zt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ot!==void 0&&(Pt=Pt[Ot]),Array.isArray(Pt)&&(Pt=Pt[0]),Pt)if(F>=0&&F<=T.width-H&&X>=0&&X<=T.height-G){let Xt=dt.getBoundFramebuffer(O.READ_FRAMEBUFFER);dt.bindFramebuffer(O.READ_FRAMEBUFFER,Pt);let ee=T.textures[Mt],ve=ee.format,zt=ee.type;T.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Mt);let ge=rf(ee);if(ge.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ge.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let qe=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,qe),O.bufferData(O.PIXEL_PACK_BUFFER,yt.byteLength,O.STREAM_READ),O.readPixels(F,X,H,G,ct.convert(ve),ct.convert(zt),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),dt.bindFramebuffer(O.READ_FRAMEBUFFER,Xt);let Be=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Ed(O,Be,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,qe),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,yt),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(qe),O.deleteSync(Be),yt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,F=null,X=0){let H=Math.pow(2,-X),G=Math.floor(T.image.width*H),yt=Math.floor(T.image.height*H),Ot=F!==null?F.x:0,Mt=F!==null?F.y:0;ne.setTexture2D(T,0),dt.activeTexture(O.TEXTURE0),O.copyTexSubImage2D(O.TEXTURE_2D,X,0,0,Ot,Mt,G,yt),dt.unbindTexture()},this.copyTextureToTexture=function(T,F,X=null,H=null,G=0,yt=0){let Ot,Mt,Pt,Xt,ee,ve,zt,ge,qe,Be=T.isCompressedTexture?T.mipmaps[yt]:T.image;if(X!==null)Ot=X.max.x-X.min.x,Mt=X.max.y-X.min.y,Pt=X.isBox3?X.max.z-X.min.z:1,Xt=X.min.x,ee=X.min.y,ve=X.isBox3?X.min.z:0;else{let we=Math.pow(2,-G);Ot=Math.floor(T.width*we),Mt=Math.floor(T.height*we),T.isDataArrayTexture?Pt=Be.depth:T.isData3DTexture?Pt=Math.floor(Be.depth*we):Pt=1,Xt=0,ee=0,ve=0}H!==null?(zt=H.x,ge=H.y,qe=H.z):(zt=0,ge=0,qe=0);let Fe=ct.convert(F.format),yn=ct.convert(F.type),Bt;F.isData3DTexture?(ne.setTexture3D(F,0),Bt=O.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(ne.setTexture2DArray(F,0),Bt=O.TEXTURE_2D_ARRAY):(ne.setTexture2D(F,0),Bt=O.TEXTURE_2D),dt.activeTexture(O.TEXTURE0),dt.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,F.flipY),dt.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),dt.pixelStorei(O.UNPACK_ALIGNMENT,F.unpackAlignment);let Tn=dt.getParameter(O.UNPACK_ROW_LENGTH),Pe=dt.getParameter(O.UNPACK_IMAGE_HEIGHT),Ss=dt.getParameter(O.UNPACK_SKIP_PIXELS),Mn=dt.getParameter(O.UNPACK_SKIP_ROWS),ao=dt.getParameter(O.UNPACK_SKIP_IMAGES);dt.pixelStorei(O.UNPACK_ROW_LENGTH,Be.width),dt.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Be.height),dt.pixelStorei(O.UNPACK_SKIP_PIXELS,Xt),dt.pixelStorei(O.UNPACK_SKIP_ROWS,ee),dt.pixelStorei(O.UNPACK_SKIP_IMAGES,ve);let Ji=T.isDataArrayTexture||T.isData3DTexture,ws=F.isDataArrayTexture||F.isData3DTexture;if(T.isDepthTexture){let we=Zt.get(T),cn=Zt.get(F),Qn=Zt.get(we.__renderTarget),ze=Zt.get(cn.__renderTarget);dt.bindFramebuffer(O.READ_FRAMEBUFFER,Qn.__webglFramebuffer),dt.bindFramebuffer(O.DRAW_FRAMEBUFFER,ze.__webglFramebuffer);for(let sn=0;sn<Pt;sn++)Ji&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Zt.get(T).__webglTexture,G,ve+sn),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Zt.get(F).__webglTexture,yt,qe+sn)),O.blitFramebuffer(Xt,ee,Xt+Ot,ee+Mt,zt,ge,zt+Ot,ge+Mt,O.DEPTH_BUFFER_BIT,O.NEAREST);dt.bindFramebuffer(O.READ_FRAMEBUFFER,null),dt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(G!==0||T.isRenderTargetTexture||Zt.has(T)){let we=Zt.get(T),cn=Zt.get(F);dt.bindFramebuffer(O.READ_FRAMEBUFFER,U),dt.bindFramebuffer(O.DRAW_FRAMEBUFFER,z);for(let Qn=0;Qn<Pt;Qn++)Ji?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,we.__webglTexture,G,ve+Qn):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,we.__webglTexture,G),ws?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,cn.__webglTexture,yt,qe+Qn):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,cn.__webglTexture,yt),G!==0?O.blitFramebuffer(Xt,ee,Xt+Ot,ee+Mt,zt,ge,zt+Ot,ge+Mt,O.COLOR_BUFFER_BIT,O.NEAREST):ws?O.copyTexSubImage3D(Bt,yt,zt,ge,qe+Qn,Xt,ee,Ot,Mt):O.copyTexSubImage2D(Bt,yt,zt,ge,Xt,ee,Ot,Mt);dt.bindFramebuffer(O.READ_FRAMEBUFFER,null),dt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else ws?T.isDataTexture||T.isData3DTexture?O.texSubImage3D(Bt,yt,zt,ge,qe,Ot,Mt,Pt,Fe,yn,Be.data):F.isCompressedArrayTexture?O.compressedTexSubImage3D(Bt,yt,zt,ge,qe,Be.width,Be.height,Pt,Fe,Be.data):O.texSubImage3D(Bt,yt,zt,ge,qe,Ot,Mt,Pt,Fe,yn,Be):T.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,yt,zt,ge,Ot,Mt,Fe,yn,Be.data):T.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,yt,zt,ge,Be.width,Be.height,Fe,Be.data):O.texSubImage2D(O.TEXTURE_2D,yt,zt,ge,Ot,Mt,Fe,yn,Be);dt.pixelStorei(O.UNPACK_ROW_LENGTH,Tn),dt.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Pe),dt.pixelStorei(O.UNPACK_SKIP_PIXELS,Ss),dt.pixelStorei(O.UNPACK_SKIP_ROWS,Mn),dt.pixelStorei(O.UNPACK_SKIP_IMAGES,ao),yt===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&O.generateMipmap(Bt),dt.unbindTexture()},this.initRenderTarget=function(T){Zt.get(T).__webglFramebuffer===void 0&&ne.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?ne.setTextureCube(T,0):T.isData3DTexture?ne.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?ne.setTexture2DArray(T,0):ne.setTexture2D(T,0),dt.unbindTexture()},this.resetState=function(){V=0,B=0,Y=null,dt.reset(),wt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ye._getDrawingBufferColorSpace(t),e.unpackColorSpace=ye._getUnpackColorSpace()}};var Ai=i=>i-6.5,Ri=i=>i-4;var Ci=[{id:"firefly",name:"萤火菜畦",theme:"garden",waves:15,gold:240,hpMul:1,desc:"夏夜的菜畦，萤火虫刚醒。一条长路，适合练手。",paths:[[[0,1],[4,1],[4,4],[1,4],[1,7],[7,7],[7,2],[11,2],[11,6]]],hero:[11,6],ley:[[3,2],[5,5],[8,4],[10,4]],props:[[0,3,"tree"],[13,0,"tree"],[9,0,"big"],[13,8,"rock"],[0,8,"rock"],[9,8,"rock"],[6,0,"rock"]],pond:[13,3.6]},{id:"coral",name:"落霞珊瑚洲",theme:"coral",waves:18,gold:260,hpMul:1.1,desc:"退潮后浮上天空的珊瑚礁。长蛇形弯道，火力要铺得开。",paths:[[[0,7],[3,7],[3,2],[6,2],[6,6],[9,6],[9,1],[12,1],[12,6]]],hero:[12,6],ley:[[4,4],[5,4],[8,3],[10,3],[7,7]],props:[[0,0,"big"],[1,3,"tree"],[13,8,"rock"],[5,8,"tree"],[11,8,"tree"],[0,4,"rock"],[7,0,"rock"]],pond:[.4,5.4]},{id:"aurora",name:"极光雪原",theme:"aurora",waves:20,gold:360,hpMul:.84,desc:"两道裂隙同时张开，南边那条是近路。",paths:[[[0,1],[4,1],[4,5],[7,5],[7,2],[12,2],[12,4]],[[0,7],[9,7],[9,4],[12,4]]],hero:[12,4],ley:[[5,6],[8,6],[8,3],[10,3],[5,4]],props:[[13,0,"big"],[0,4,"tree"],[1,3,"rock"],[13,8,"tree"],[9,0,"tree"],[0,8,"rock"],[6,0,"rock"]],pond:[12.2,7.4]},{id:"ember",name:"熔星火口",theme:"ember",waves:22,gold:320,hpMul:1.25,desc:"一颗陨星砸出的火山口。道路在此交叉，同一座塔能打两遍。",paths:[[[0,4],[7,4],[7,1],[11,1],[11,7],[4,7],[4,1],[1,1]]],hero:[1,1],ley:[[5,5],[3,5],[5,3],[8,5],[9,3]],props:[[13,0,"tree"],[13,8,"big"],[0,8,"tree"],[1,6,"rock"],[13,4,"rock"],[9,5,"rock"]],pond:[1.6,7.2]}],Or={easy:{name:"悠闲",hp:.72,speed:.92,gold:1.15},normal:{name:"标准",hp:1,speed:1,gold:1},hard:{name:"艰难",hp:1.38,speed:1.07,gold:.95},abyss:{name:"永夜",hp:1.85,speed:1.14,gold:.9}},be={bow:{name:"叶弓",tag:"单体 · 速射",el:"light",color:"#9dff6a",cost:70,dmg:[13,24,43],range:[2.7,2.9,3.2],cd:[.55,.5,.42],air:!0,desc:"两片大叶子拉成的弓，射出发光的草籽。",up3:"一次射出三支"},bell:{name:"霜铃",tag:"群体 · 减速",el:"frost",color:"#7fe3ff",cost:90,dmg:[8,15,27],range:[1.9,2.1,2.35],cd:[1.6,1.5,1.35],slow:[.35,.45,.55],air:!0,desc:"风铃花一响，周围结霜。寒冷的敌人更怕火和电。",up3:"有几率直接冻住"},shroom:{name:"雷菇",tag:"连锁 · 闪电",el:"shock",color:"#b68cff",cost:120,dmg:[25,47,86],range:[2.4,2.55,2.75],cd:[1.15,1.05,.95],chain:[3,4,6],air:!0,desc:"菌盖攒满静电，劈向一串敌人。",up3:"连锁 6 个目标"},dande:{name:"绒球",tag:"追踪 · 蜂群",el:"light",color:"#ffe9a8",cost:130,dmg:[10,18,31],range:[3.3,3.5,3.8],cd:[1.8,1.7,1.55],seeds:[4,6,9],air:!0,desc:"蒲公英放出会自己找目标的种子。",up3:"每次 9 颗种子"},pumpkin:{name:"南瓜炉",tag:"范围 · 灼烧",el:"fire",color:"#ff9a3d",cost:140,dmg:[42,80,145],range:[3.1,3.3,3.6],cd:[1.9,1.8,1.65],splash:[1,1.15,1.35],air:!1,desc:"肚子里烧着火的南瓜，抛出熔浆弹。打不到飞行的。",up3:"落点留下火海"},prism:{name:"棱光兰",tag:"持续 · 激光",el:"light",color:"#ff7ad9",cost:180,dmg:[36,70,130],range:[2.6,2.8,3],cd:[0,0,0],air:!0,beam:!0,desc:"水晶花瓣聚光成束，照得越久越疼，最高三倍。",up3:"分光命中第二个目标"},star:{name:"召星花",tag:"超远 · 天罚",el:"light",color:"#8fb4ff",cost:240,dmg:[180,340,630],range:[5.4,5.9,6.5],cd:[3.6,3.4,3],splash:[.55,.6,.75],air:!0,desc:"盯住最壮的敌人，从天上拉下一道星光。",up3:"有几率双重落星"},hive:{name:"萤巢",tag:"产出 · 辅助",el:"none",color:"#ffd84a",cost:110,gold:[16,28,46],range:[1.5,1.5,1.5],cd:[7,7,7],haste:[.08,.13,.2],desc:"养一窝萤火虫：定时产出光尘，还让紧挨着的塔打得更快。",up3:"周围攻速 +20%"}},Xa=Object.keys(be),qa=(i,t)=>Math.round(be[i].cost*[1,1.15,2][t]/5)*5,mc=.7,Nn={blob:{name:"墨团",hp:48,sp:.78,gold:8,r:.3,color:"#7b6bff"},runner:{name:"疾影",hp:40,sp:1.35,gold:9,r:.26,color:"#ff5f9e"},moth:{name:"蛀光蛾",hp:46,sp:1,gold:10,r:.28,color:"#ffb35c",fly:!0},beetle:{name:"晶壳虫",hp:130,sp:.52,gold:15,r:.34,color:"#41e0c8",armor:6},jelly:{name:"胶胶",hp:115,sp:.62,gold:10,r:.34,color:"#6dff9c",split:["jellet",3]},jellet:{name:"小胶",hp:32,sp:.92,gold:3,r:.19,color:"#6dff9c"},angler:{name:"提灯鮟",hp:130,sp:.55,gold:18,r:.34,color:"#ff8a5c",heal:.12},wraith:{name:"幽纱",hp:105,sp:.72,gold:16,r:.3,color:"#a9c8ff",phase:!0,noSlow:!0,fly:!0},golem:{name:"黯岩",hp:480,sp:.38,gold:34,r:.44,color:"#ff4f5e",armor:4,bite:2},eclipse:{name:"蚀月兽",hp:1150,sp:.38,gold:140,r:.62,color:"#ff6a3d",boss:!0,bite:4,silence:!0},serpent:{name:"长夜龙",hp:2100,sp:.55,gold:220,r:.5,color:"#4fd8ff",boss:!0,bite:5,fly:!0},king:{name:"无光之王",hp:3300,sp:.3,gold:500,r:.75,color:"#c45cff",boss:!0,bite:10,armor:5,summon:!0,silence:!0}},un={meteor:{name:"流星雨",key:"Q",cd:28,r:1.7,desc:"点一处地面，七颗流星连续砸落"},still:{name:"永夜凝霜",key:"W",cd:46,dur:3.6,desc:"全场定格 3.6 秒，并附上寒冷"},bloom:{name:"小灯绽放",key:"E",need:60,desc:"收集光能充满后：强光横扫全场并击退"}};function Yv(i){let e=[],n=i.map(([r,a])=>[Ai(r),Ri(a)]);e.push(n[0]);for(let r=1;r<n.length-1;r++){let[a,o]=n[r-1],[l,c]=n[r],[h,u]=n[r+1],f=Math.hypot(l-a,c-o),d=Math.hypot(h-l,u-c),p=[(a-l)/f,(o-c)/f],_=[(h-l)/d,(u-c)/d],g=[l+p[0]*.48,c+p[1]*.48],m=[l+_[0]*.48,c+_[1]*.48];for(let v=0;v<=10;v++){let S=v/10,y=(1-S)*(1-S),E=2*S*(1-S),w=S*S;e.push([y*g[0]+E*l+w*m[0],y*g[1]+E*c+w*m[1]])}}e.push(n[n.length-1]);let s=[0];for(let r=1;r<e.length;r++)s.push(s[r-1]+Math.hypot(e[r][0]-e[r-1][0],e[r][1]-e[r-1][1]));return{pts:e,acc:s,len:s[s.length-1]}}function xc(i,t,e){let{pts:n,acc:s,len:r}=i;t=Math.max(0,Math.min(r,t));let a=0,o=s.length-1;for(;o-a>1;){let h=a+o>>1;s[h]<=t?a=h:o=h}let l=s[o]-s[a]||1,c=(t-s[a])/l;return e.x=n[a][0]+(n[o][0]-n[a][0])*c,e.z=n[a][1]+(n[o][1]-n[a][1])*c,e.a=Math.atan2(n[o][0]-n[a][0],n[o][1]-n[a][1]),e}function $v(i){let t=new Set;for(let e of i.paths)for(let n=1;n<e.length;n++){let[s,r]=e[n-1],[a,o]=e[n],l=Math.sign(a-s),c=Math.sign(o-r);for(t.add(s+","+r);s!==a||r!==o;)s+=l,r+=c,t.add(s+","+r)}return t}var gc=1,_c=class{constructor(t,e,n,s=()=>{},r=Math.random){this.level=t,this.diff=Or[e],this.endless=n,this.emit=s,this.rnd=r,this.paths=t.paths.map(Yv),this.blocked=$v(t),this.blocked.add(t.hero.join(","));for(let[a,o]of t.props)this.blocked.add(a+","+o);if(t.pond)for(let a=0;a<14;a++)for(let o=0;o<9;o++)Math.hypot(a-t.pond[0],o-t.pond[1])<.95&&this.blocked.add(a+","+o);this.ley=new Set(t.ley.map(a=>a.join(",")).filter(a=>!this.blocked.has(a))),this.t=0,this.gold=t.gold,this.hp=10,this.wave=0,this.phase="prep",this.prep=20,this.enemies=[],this.towers=[],this.byCell=new Map,this.shots=[],this.fires=[],this.queue=[],this.pending=[],this.cd={meteor:0,still:0},this.energy=0,this.stillT=0,this.kills=0,this.over=null,this.focus=null,this.drops=[]}canBuild(t,e){return t>=0&&e>=0&&t<14&&e<9&&!this.blocked.has(t+","+e)&&!this.byCell.has(t+","+e)}build(t,e,n){let s=be[t].cost;if(!this.canBuild(e,n)||this.gold<s)return null;this.gold-=s;let r={id:gc++,kind:t,c:e,r:n,x:Ai(e),z:Ri(n),lv:0,cd:.4,spent:s,target:null,ramp:0,silence:0,ley:this.ley.has(e+","+n),dealt:0,aim:0,mode:t==="star"?"strong":"first",fireN:0};return this.towers.push(r),this.byCell.set(e+","+n,r),this.relink(),this.emit({e:"build",t:r}),r}upgrade(t){if(t.lv>=2)return!1;let e=qa(t.kind,t.lv+1);return this.gold<e?!1:(this.gold-=e,t.spent+=e,t.lv++,this.relink(),this.emit({e:"upgrade",t}),!0)}sell(t){let e=Math.round(t.spent*mc);this.gold+=e,this.towers.splice(this.towers.indexOf(t),1),this.byCell.delete(t.c+","+t.r),this.relink(),this.emit({e:"sell",t,g:e})}relink(){this.links=[];for(let t of this.towers){let e=new Set;t.haste=0;for(let n of this.towers)n!==t&&Math.abs(n.c-t.c)<=1&&Math.abs(n.r-t.r)<=1&&(n.kind==="hive"&&(t.haste=Math.max(t.haste,be.hive.haste[n.lv])),n.kind!==t.kind&&(e.add(n.kind),n.id>t.id&&this.links.push([t,n])));t.reso=Math.min(4,e.size),t.mul=1+t.reso*.06+(t.ley?.25:0),t.range=be[t.kind].range[t.lv]*(t.ley&&t.kind!=="hive"?1.12:1)}this.emit({e:"links",links:this.links})}waveList(t){let e=[],n=o=>Math.max(1,Math.round(o)),s=this.level.waves,r=this.paths.length,a=(o,l,c,h=0)=>e.push({k:o,n:n(l),gap:c,delay:h});if(a("blob",5+t*.75,Math.max(.42,1-t*.03)),t>=2&&t%2===0&&a("runner",2+t*.6,.5,3),t>=3&&t%3!==1&&a("moth",2+t*.45,.65,4),t>=4&&t%2===1&&a("beetle",1+t*.35,1.2,2),t>=6&&t%3!==2&&a("jelly",1+t*.3,1.2,5),t>=7&&t%2===1&&a("wraith",t*.35,.9,6),t>=8&&t%3!==0&&a("angler",1+t*.12,2,4),t>=9&&t%2===1&&a("golem",t*.18,2.6,3),t===s||t>s&&(t-s)%10===0?a("king",1+Math.floor((t-s)/20),6,4):t%10===0?a("serpent",Math.ceil(t/20),6,3):t%5===0&&a("eclipse",Math.ceil(t/15),5,3),r>1)for(let o of e)Nn[o.k].boss||(o.n=n(o.n*.8));return e}hpMul(t){return Math.pow(1.148,t-1)*this.diff.hp*this.level.hpMul*(t>this.level.waves?1+(t-this.level.waves)*.08:1)}callWave(){if(this.phase!=="prep"||this.over)return;if(this.prep>.5&&this.wave>0){let e=Math.round(this.prep*1.5);this.gold+=e,this.emit({e:"early",g:e})}this.wave++,this.phase="wave",this.queue=[];let t=0;for(let e of this.waveList(this.wave))for(let n=0;n<e.n;n++)this.queue.push({k:e.k,at:this.t+.4+e.delay+n*e.gap,p:t++%this.paths.length});this.queue.sort((e,n)=>e.at-n.at),this.emit({e:"wave",w:this.wave,boss:this.queue.find(e=>Nn[e.k].boss)?.k})}spawn(t,e,n=0,s={}){let r=Nn[t],a=Math.round(r.hp*this.hpMul(this.wave)),o={id:gc++,k:t,D:r,p:e,d:n,hp:a,max:a,x:0,z:0,a:0,off:r.boss?0:(this.rnd()-.5)*.3,slow:0,slowT:0,frozen:0,burn:0,burnT:0,phaseT:this.rnd()*3,ghost:!1,healT:2,skillT:4,push:0,dead:!1,born:this.t,wob:this.rnd()*9,mark:0,...s};return this.place(o),this.enemies.push(o),this.emit({e:"spawn",en:o}),o}place(t){let e=xc(this.paths[t.p],t.d,t);t.off&&(e.x+=Math.cos(t.a)*t.off,e.z-=Math.sin(t.a)*t.off)}hit(t,e,n,s,r={}){if(t.dead||t.ghost&&!r.force)return;let a=null;(t.slowT>0||t.frozen>0)&&(n==="fire"?(e*=1.5,a="碎冰"):n==="shock"&&(e*=1.4,a="超导"));let o=(t.D.armor||0)*(r.pierce?0:1)*(r.dt||1);e=Math.max(e*.25,e-o),t.hp-=e,s&&(s.dealt+=e),this.emit({e:"hit",en:t,dmg:e,el:n,combo:a,tick:r.dt}),t.hp<=0&&this.kill(t,n)}kill(t,e){t.dead=!0,this.kills++;let n=Math.round(t.D.gold*this.diff.gold);if(this.gold+=n,this.energy=Math.min(un.bloom.need,this.energy+(t.D.boss?15:t.k==="jellet"?.4:1)),this.emit({e:"kill",en:t,g:n,el:e}),t.D.split)for(let s=0;s<t.D.split[1];s++)this.spawn(t.D.split[0],t.p,Math.max(0,t.d-.25+s*.25),{off:(s-1)*.2,born:this.t-1});if(this.rnd()<.07&&!t.D.boss){let s={id:gc++,x:t.x,z:t.z,t:9};this.drops.push(s),this.emit({e:"drop",d:s})}}collect(t){let e=this.drops.indexOf(t);if(e<0)return;this.drops.splice(e,1);let n=15+this.wave*2;this.gold+=n,this.energy=Math.min(un.bloom.need,this.energy+2),this.emit({e:"collect",d:t,g:n})}area(t,e,n,s){for(let r of[...this.enemies])!r.dead&&Math.hypot(r.x-t,r.z-e)<=n+r.D.r*.5&&s(r,Math.hypot(r.x-t,r.z-e))}skill(t,e,n){if(this.over)return!1;if(t==="meteor"){if(this.cd.meteor>0)return!1;this.cd.meteor=un.meteor.cd;for(let s=0;s<7;s++){let r=s*2.4,a=s===0?0:.35+.9*Math.sqrt(s/7),o=e+Math.cos(r)*a,l=n+Math.sin(r)*a,c=this.t+.65+s*.13;this.emit({e:"meteor",x:o,z:l,delay:c-this.t,i:s}),this.pending.push({at:c,fn:()=>{this.emit({e:"meteorHit",x:o,z:l,i:s}),this.area(o,l,.95,h=>this.hit(h,34*(1+this.wave*.24),"fire",null,{force:!0}))}})}}else if(t==="still"){if(this.cd.still>0)return!1;this.cd.still=un.still.cd,this.stillT=un.still.dur;for(let s of this.enemies)s.slow=Math.max(s.slow,.4),s.slowT=un.still.dur+2;this.emit({e:"still"})}else if(t==="bloom"){if(this.energy<un.bloom.need)return!1;this.energy=0;let s=this.level.hero,r=Ai(s[0]),a=Ri(s[1]);this.emit({e:"bloom",x:r,z:a});for(let o of this.enemies){let l=Math.hypot(o.x-r,o.z-a);this.pending.push({at:this.t+.5+l*.07,fn:()=>{o.dead||(o.push=o.D.boss?.8:2.6,this.hit(o,60*(1+this.wave*.28),"light",null,{force:!0,pierce:!0}))}})}}return!0}step(t){if(!this.over){this.t+=t;for(let e in this.cd)this.cd[e]=Math.max(0,this.cd[e]-t);if(this.phase==="prep")this.wave>0&&(this.prep-=t,this.prep<=0&&(this.prep=0,this.callWave()));else{for(;this.queue.length&&this.queue[0].at<=this.t;){let e=this.queue.shift();this.spawn(e.k,e.p)}!this.queue.length&&!this.enemies.length&&!this.pending.length&&this.endWave()}for(let e=this.pending.length-1;e>=0;e--)if(this.pending[e].at<=this.t){let n=this.pending[e];this.pending.splice(e,1),n.fn()}for(let e=this.drops.length-1;e>=0;e--)(this.drops[e].t-=t)<=0&&(this.emit({e:"dropEnd",d:this.drops[e]}),this.drops.splice(e,1));if(this.stillT=Math.max(0,this.stillT-t),this.stepEnemies(t),!this.over){for(let e of this.towers)this.stepTower(e,t);this.stepShots(t);for(let e=this.fires.length-1;e>=0;e--){let n=this.fires[e];n.t-=t,n.tick-=t,n.tick<=0&&(n.tick=.3,this.area(n.x,n.z,n.r,s=>{s.D.fly||this.hit(s,n.dps*.3,"fire",n.src,{dt:.3})})),n.t<=0&&this.fires.splice(e,1)}this.enemies=this.enemies.filter(e=>!e.dead),this.focus&&this.focus.dead&&(this.focus=null)}}}endWave(){let t=22+this.wave*4;this.gold+=t,this.phase="prep",this.prep=14,this.emit({e:"waveEnd",w:this.wave,g:t}),!this.endless&&this.wave>=this.level.waves&&(this.over="win",this.emit({e:"over",win:!0}))}stepEnemies(t){let e=this.stillT>0;for(let n of[...this.enemies]){if(n.dead||(n.slowT>0&&(n.slowT-=t,n.slowT<=0&&(n.slow=0)),n.frozen>0&&(n.frozen-=t),n.burnT>0&&(n.burnT-=t,n.burnA=(n.burnA||0)+t,n.burnA>.4&&(n.burnA=0,this.hit(n,n.burn*.4,"fire",n.burnSrc,{dt:.4,pierce:!0}),n.dead))))continue;if(n.push>0){let a=Math.min(n.push,t*6);n.push-=a,n.d=Math.max(0,n.d-a),this.place(n);continue}if(e)continue;if(n.D.phase){n.phaseT+=t;let a=n.phaseT%4.2>2.9;a!==n.ghost&&(n.ghost=a,this.emit({e:"phase",en:n,on:a}))}if(n.D.heal&&(n.healT-=t,n.healT<=0&&(n.healT=3,this.emit({e:"heal",en:n}),this.area(n.x,n.z,1.7,a=>{a!==n&&(a.hp=Math.min(a.max,a.hp+a.max*n.D.heal*(a.D.boss?.15:1)))}))),n.D.silence&&(n.skillT-=t,n.skillT<=0)){n.skillT=7,this.emit({e:"silence",en:n});for(let a of this.towers)Math.hypot(a.x-n.x,a.z-n.z)<2.1&&(a.silence=2)}if(n.D.summon&&(n.sumT=(n.sumT??5)-t,n.sumT<=0)){n.sumT=8,this.emit({e:"summon",en:n});for(let a=0;a<3;a++)this.spawn(a?"runner":"golem",n.p,Math.max(0,n.d-.4-a*.4))}let s=n.k==="king"&&n.hp<n.max*.4?1.45:1;s>1&&!n.raged&&(n.raged=!0,this.emit({e:"rage",en:n}));let r=n.frozen>0?0:n.D.sp*this.diff.speed*s*(1-(n.D.noSlow?0:n.slow*(n.D.boss?.5:1)))*Math.min(1,(this.t-n.born)/.5+.3);if(n.d+=r*t,n.v=r,this.place(n),n.d>=this.paths[n.p].len-.45){n.dead=!0;let a=n.D.bite||1;if(this.hp=Math.max(0,this.hp-a),this.emit({e:"bite",en:n,b:a}),this.hp<=0){this.over="lose",this.emit({e:"over",win:!1});return}}}}pick(t,e=!0,n){let s=null,r=-1e9;for(let a of this.enemies){if(a.dead||a.ghost||a===n||!e&&a.D.fly)continue;let o=Math.hypot(a.x-t.x,a.z-t.z);if(o>t.range)continue;if(a===this.focus)return a;let l=a.d-this.paths[a.p].len,c=t.mode==="strong"?a.hp:t.mode==="near"?-o:l;c>r&&(r=c,s=a)}return s}stepTower(t,e){let n=be[t.kind],s=t.lv;if(t.silence>0){t.silence-=e,t.target=null,t.ramp=0;return}if(t.kind==="hive"){if(this.phase==="wave"&&(t.cd-=e,t.cd<=0)){t.cd=n.cd[s];let l=Math.round(n.gold[s]*(t.ley?1.25:1));this.gold+=l,t.dealt+=l,this.emit({e:"honey",t,g:l})}return}let r=n.dmg[s]*t.mul,a=1+(t.haste||0);if(n.beam){if(t.target&&!t.target.dead&&!t.target.ghost&&Math.hypot(t.target.x-t.x,t.target.z-t.z)<=t.range+.15&&(!this.focus||t.target===this.focus||Math.hypot(this.focus.x-t.x,this.focus.z-t.z)>t.range)||(t.target=this.pick(t),t.ramp=0),t.target2=null,t.target&&(t.ramp=Math.min(1,t.ramp+e/2.6*a),t.tick=(t.tick||0)+e,s===2&&(t.target2=this.pick(t,!0,t.target)),t.tick>=.1)){let c=t.tick;t.tick=0;let h=1+2*t.ramp;this.hit(t.target,r*h*c*a,"light",t,{dt:c}),t.target2&&this.hit(t.target2,r*h*c*.6,"light",t,{dt:c})}return}if(t.cd-=e*a,t.cd>0){if(t.kind==="bow"){let l=this.pick(t);l&&(t.aim=Math.atan2(l.x-t.x,l.z-t.z))}return}let o=this.pick(t,n.air);if(!o){t.cd=0;return}switch(t.cd=n.cd[s],t.aim=Math.atan2(o.x-t.x,o.z-t.z),t.fireN++,t.kind){case"bow":{let l=s===2?3:1;for(let c=0;c<l;c++)this.shoot(t,{type:"arrow",target:o,sp:11,dmg:r*(l>1?.45:1),spread:(c-(l-1)/2)*.35});break}case"bell":this.emit({e:"fire",t}),this.area(t.x,t.z,t.range,l=>{l.ghost||(this.hit(l,r,"frost",t),!(l.dead||l.D.noSlow)&&(l.slow=Math.max(l.slow,n.slow[s]),l.slowT=2.2,s===2&&!l.D.boss&&this.rnd()<.22&&(l.frozen=.9,this.emit({e:"freeze",en:l}))))});return;case"shroom":{let l=[o],c=o;for(;l.length<n.chain[s];){let h=null,u=1.9;for(let f of this.enemies){if(f.dead||f.ghost||l.includes(f))continue;let d=Math.hypot(f.x-c.x,f.z-c.z);d<u&&(u=d,h=f)}if(!h)break;l.push(h),c=h}this.emit({e:"fire",t,chain:l.map(h=>({en:h,x:h.x,z:h.z}))}),l.forEach((h,u)=>this.hit(h,r*Math.pow(.86,u),"shock",t));return}case"pumpkin":{let l={x:0,z:0,a:0},c=.75;xc(this.paths[o.p],o.d+(this.stillT>0?0:(o.v||0)*c),l),this.shoot(t,{type:"bomb",tx:l.x,tz:l.z,dur:c,dmg:r,r:n.splash[s]});break}case"dande":for(let l=0;l<n.seeds[s];l++)this.shoot(t,{type:"seed",target:o,sp:5.2,dmg:r,ang:l/n.seeds[s]*Math.PI*2,delay:l*.05});break;case"star":{let l=s===2&&this.rnd()<.3?2:1;for(let c=0;c<l;c++){let h=.55+c*.35;this.emit({e:"starMark",en:o,delay:h,t}),this.pending.push({at:this.t+h,fn:()=>{let u=o.x,f=o.z;this.emit({e:"starHit",x:u,z:f,r:n.splash[s],lv:s}),this.area(u,f,n.splash[s],d=>this.hit(d,d===o?r:r*.5,"light",t))}})}break}}this.emit({e:"fire",t,en:o})}shoot(t,e){let n={id:gc++,src:t,x:t.x,y:.8,z:t.z,t:0,dead:!1,...e};this.shots.push(n),this.emit({e:"shot",s:n})}stepShots(t){for(let e of this.shots){if(e.t+=t,e.type==="bomb"){let c=Math.min(1,e.t/e.dur);e.x=e.src.x+(e.tx-e.src.x)*c,e.z=e.src.z+(e.tz-e.src.z)*c,e.y=1*(1-c)+Math.sin(c*Math.PI)*1.9,c>=1&&(e.dead=!0,this.emit({e:"boom",x:e.tx,z:e.tz,r:e.r,lv:e.src.lv}),this.area(e.tx,e.tz,e.r,h=>{h.D.fly||(this.hit(h,e.dmg,"fire",e.src),h.burn=e.dmg*.14,h.burnT=2.4,h.burnSrc=e.src)}),e.src.lv===2&&this.fires.push({x:e.tx,z:e.tz,r:.9,t:2.2,tick:.3,dps:e.dmg*.22,src:e.src}));continue}if(e.delay>0){e.delay-=t;continue}let n=e.target;if(!n||n.dead){n=null;let c=3;for(let h of this.enemies)if(!h.dead&&!h.ghost){let u=Math.hypot(h.x-e.x,h.z-e.z);u<c&&(c=u,n=h)}if(e.target=n,!n){e.dead=!0,this.emit({e:"fizzle",s:e});continue}}let s=n.D.fly?1:.4,r=n.x-e.x,a=n.z-e.z,o=s-e.y,l=Math.hypot(r,a)||1e-4;if(e.type==="arrow"){let c=Math.min(1,e.sp*t/l),h=e.spread*Math.min(1,l)*t*5;e.x+=r*c-a/l*h,e.z+=a*c+r/l*h,e.y+=o*c}else{e.vx===void 0&&(e.vx=Math.cos(e.ang)*1.8,e.vz=Math.sin(e.ang)*1.8,e.vy=1.8);let c=6+e.t*16,h=Math.hypot(r,o,a)||1;e.vx+=r/h*c*t*2.2,e.vy+=o/h*c*t*2.2,e.vz+=a/h*c*t*2.2;let u=Math.hypot(e.vx,e.vy,e.vz),f=Math.min(u,e.sp+e.t*3),d=f/u;e.vx*=d*(1-t*1.6),e.vy*=d*(1-t*1.6),e.vz*=d*(1-t*1.6),e.x+=e.vx*t,e.y=Math.max(.15,e.y+e.vy*t),e.z+=e.vz*t}if(Math.hypot(n.x-e.x,n.z-e.z)<.24||e.type==="seed"&&e.t>4){if(e.dead=!0,n.ghost){this.emit({e:"fizzle",s:e});continue}this.emit({e:"impact",s:e}),this.hit(n,e.dmg,"light",e.src)}}this.shots=this.shots.filter(e=>!e.dead)}};var oi={garden:{ga:"#124a3c",gb:"#2f7d44",gc:"#0b3038",pa:"#6f5f93",pb:"#a893c4",seam:"#ffcf5a",ra:"#4d3b78",rb:"#2a2150",vein:"#4fffc0",top:"#070a2c",mid:"#28348a",hor:"#7a6ad8",cloudA:"#2c348a",cloudB:"#8a7ae0",cloudD:"#0a0e38",moon:"#fff0c4",moonS:.1,aurora:.35,auA:"#3dffc0",auB:"#6a6bff",sun:"#ffe9c2",sunI:2.5,sky:"#7f9cff",gnd:"#1e3a5a",hemi:1,back:"#6affd8",backI:1.6,grass:["#0f5a42","#6fc24e"],dens:1,tuft:"#2f9fd0",blade:1,water:"#3fd8ff",waterG:1,fly:"#ffe27a",fall:0,shadow:"#160f38",hi:"#fff3da",exp:1,scale:[0,2,4,7,9],root:57},coral:{ga:"#b98a86",gb:"#ecd0b4",gc:"#8a5a8a",pa:"#3f6f96",pb:"#6fa6c0",seam:"#58f4ff",ra:"#a2496c",rb:"#4a2352",vein:"#ff8fd0",top:"#2a1a5c",mid:"#c0508e",hor:"#ffb07a",cloudA:"#a84a86",cloudB:"#ffb088",cloudD:"#3e1a5e",moon:"#ffdc9a",moonS:.17,aurora:0,auA:"#ff9ad0",auB:"#ffd08a",sun:"#ffe0c0",sunI:2.7,sky:"#ff9fc0",gnd:"#6a3a7a",hemi:1,back:"#ff7ab8",backI:1.9,grass:["#a03a80","#ff8ac0"],dens:.22,tuft:"#ff9a5a",blade:1.15,water:"#4af0e8",waterG:1.1,fly:"#8ffff0",fall:0,shadow:"#2c1040",hi:"#fff0d8",exp:.92,scale:[0,2,5,7,10],root:60},aurora:{ga:"#6f96da",gb:"#c6dcf8",gc:"#4468b8",pa:"#2c4686",pb:"#5674b8",seam:"#7affd8",ra:"#3f62b0",rb:"#1a2a68",vein:"#8ae8ff",top:"#03061f",mid:"#0f2c6a",hor:"#2f8fa8",cloudA:"#1c3f86",cloudB:"#6fc0e0",cloudD:"#060f34",moon:"#dff2ff",moonS:.07,aurora:1.25,auA:"#4dffb0",auB:"#a45cff",sun:"#d8e8ff",sunI:2.3,sky:"#7fb8ff",gnd:"#30508a",hemi:.95,back:"#5affc8",backI:2.2,grass:["#6f9ae0","#f2fbff"],dens:.3,tuft:"#8a7af0",blade:.75,water:"#8ae0ff",waterG:1.2,fly:"#d0f4ff",fall:1,shadow:"#0a1640",hi:"#f2faff",exp:.9,scale:[0,3,5,7,10],root:55},ember:{ga:"#3c2a42",gb:"#74484e",gc:"#241a34",pa:"#2a2138",pb:"#4a3850",seam:"#ff6418",ra:"#3a2236",rb:"#1a0f20",vein:"#ff5a1e",top:"#12061c",mid:"#5a1830",hor:"#ff7034",cloudA:"#54182e",cloudB:"#e0703a",cloudD:"#1a0820",moon:"#ff9a5a",moonS:.13,aurora:0,auA:"#ff6a3a",auB:"#ff3a6a",sun:"#ffc09a",sunI:2.7,sky:"#c080b0",gnd:"#5a2030",hemi:1.15,back:"#ff6a3a",backI:2.4,grass:["#3a1c3a","#b04a3a"],dens:.2,tuft:"#ff5a2a",blade:.9,water:"#ff7a20",waterG:3.2,fly:"#ff9a4a",fall:-1,shadow:"#2a0a20",hi:"#ffeedd",exp:1.05,scale:[0,1,5,7,8],root:52}};var Br={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var li=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Zv=new Us(-1,1,1,-1,0,1),Au=class extends Re{constructor(){super(),this.setAttribute("position",new qt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new qt([0,2,0,0,2,0],2))}},Jv=new Au,zr=class{constructor(t){this._mesh=new fe(Jv,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Zv)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var kr=class extends li{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof Me?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Gs.clone(t.uniforms),this.material=new Me({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new zr(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Ya=class extends li{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},yc=class extends li{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var Mc=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new et);this._width=n.width,this._height=n.height,e=new Ze(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:rn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new kr(Br),this.copyPass.material.blending=Wi,this.timer=new Ia}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Ya!==void 0&&(a instanceof Ya?n=!0:a instanceof yc&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new et);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var bc=class extends li{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Nt}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=s}};var dp={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Nt(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = clamp( texture2D( tDiffuse, vUv ), 0.0, 65504.0 ); // clamp to the half float range to prevent NaN, negative and infinite values from propagating

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var Hr=class i extends li{constructor(t,e=1,n,s){super(),this.strength=e,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new et(t.x,t.y):new et(256,256),this.clearColor=new Nt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Ze(r,a,{type:rn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new Ze(r,a,{type:rn,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let f=new Ze(r,a,{type:rn,depthBuffer:!1});f.texture.name="UnrealBloomPass.v"+h,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),a=Math.round(a/2)}let o=dp;this.highPassUniforms=Gs.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Me({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new et(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Gs.clone(Br.uniforms),this.blendMaterial=new Me({uniforms:this.copyUniforms,vertexShader:Br.vertexShader,fragmentShader:Br.fragmentShader,premultipliedAlpha:!0,blending:Ye,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Nt,this._oldClearAlpha=1,this._basic=new Mi,this._fsQuad=new zr(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new et(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=a}_getSeparableBlurMaterial(t){let e=[],n=t/3;for(let a=0;a<t;a++)e.push(.39894*Math.exp(-.5*a*a/(n*n))/n);let s=[],r=[];for(let a=1;a<t;a+=2){let o=e[a],l=a+1<t?e[a+1]:0,c=o+l;s.push((a*o+(a+1)*l)/c),r.push(c)}return new Me({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new et(.5,.5)},direction:{value:new et(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(t){return new Me({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};Hr.BlurDirectionX=new et(1,0);Hr.BlurDirectionY=new et(0,1);var Ie={time:{value:0},still:{value:0}},_n=`
#define sq(x) ((x)*(x))
float h21(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float h31(vec3 p){ p=fract(p*.1031); p+=dot(p,p.zyx+31.32); return fract((p.x+p.y)*p.z); }
float vn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y); }
float vn3(vec3 p){ vec3 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z); }
float fbm(vec2 p){ float a=.5,s=0.; for(int i=0;i<5;i++){ s+=a*vn(p); p=mat2(1.6,1.2,-1.2,1.6)*p; a*=.5; } return s; }
`;function Pi(i={}){let t=new ss({vertexColors:!0,roughness:1,metalness:1,side:i.side??We,transparent:!!i.opacity,opacity:i.opacity||1,envMapIntensity:i.env??.9}),e=t.userData.u={uTime:Ie.time,uGlow:{value:i.glow??1.6},uRim:{value:new Nt(i.rim||"#8fa8ff").multiplyScalar(i.rimK??.7)},uRimP:{value:i.rimP??2.6},uFlash:{value:0},uFrost:{value:0},uDis:{value:0},uDisC:{value:new Nt(i.dis||"#ffd27a").multiplyScalar(5)},uSss:{value:i.sss??.18},uTint:{value:new Nt(1,1,1)}};return t.onBeforeCompile=n=>{Object.assign(n.uniforms,e),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 aFx; varying vec3 vFx; varying vec3 vOb;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vFx=aFx; vOb=position;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vFx; varying vec3 vOb; uniform float uTime,uGlow,uRimP,uFlash,uFrost,uDis,uSss; uniform vec3 uRim,uDisC,uTint;
${_n}`).replace("#include <color_fragment>",`#include <color_fragment>
        diffuseColor.rgb*=uTint; float dn=0.; if(uDis>0.){ dn=vn3(vOb*9.)*.7+vn3(vOb*22.)*.3; if(dn<uDis) discard; }
        float ice=uFrost*(.45+.55*vn3(vOb*14.)); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.55,.85,1.),ice*.75);`).replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(vFx.y,.12,uFrost*.7);").replace("#include <metalnessmap_fragment>","float metalnessFactor=vFx.z;").replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=diffuseColor.rgb*vFx.x*uGlow;").replace("#include <opaque_fragment>",`{ float fr=pow(1.-saturate(abs(dot(normal,normalize(vViewPosition)))),uRimP);
        outgoingLight+=uRim*fr+diffuseColor.rgb*uSss*(.35+.65*fr)+vec3(.3,.7,1.)*uFrost*fr*1.2;
        outgoingLight=mix(outgoingLight,vec3(1.7,1.55,1.4),uFlash*(.35+.65*fr));
        if(uDis>0.) outgoingLight+=uDisC*smoothstep(uDis+.12,uDis,dn);
        ${i.opacity?"diffuseColor.a=mix(diffuseColor.a,1.,fr);":""} }
        #include <opaque_fragment>`)},t.customProgramCacheKey=()=>"clay"+(i.opacity?1:0),t}function ci(i,t=2,e={}){return new Mi({color:new Nt(i).multiplyScalar(t),transparent:!0,blending:Ye,depthWrite:!1,side:We,...e})}function Yi(i,t=1,e=2.4){return new Me({transparent:!0,depthWrite:!1,blending:Ye,uniforms:{c:{value:new Nt(i).multiplyScalar(t)},p:{value:e}},vertexShader:"varying vec3 n,v; void main(){ vec4 q=modelViewMatrix*vec4(position,1.); n=normalize(normalMatrix*normal); v=normalize(-q.xyz); gl_Position=projectionMatrix*q; }",fragmentShader:"varying vec3 n,v; uniform vec3 c; uniform float p; void main(){ gl_FragColor=vec4(c*pow(max(dot(normalize(n),normalize(v)),0.),p),1.); }"})}var Kv={uniforms:{tDiffuse:{value:null},uTime:Ie.time,uAsp:{value:1.6},uWave:{value:[0,1,2,3].map(()=>new Ae(0,0,0,0))},uCA:{value:0},uHurt:{value:0},uStill:Ie.still,uShadow:{value:new Nt("#1a1030")},uHi:{value:new Nt("#fff2dd")},uExp:{value:1},uTilt:{value:1},uFade:{value:1},uFlash:{value:new Nt(0,0,0)},uRes:{value:new et(1,1)}},vertexShader:"varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:`varying vec2 vUv; uniform sampler2D tDiffuse; uniform float uTime,uAsp,uCA,uHurt,uStill,uExp,uTilt,uFade; uniform vec4 uWave[4]; uniform vec3 uShadow,uHi,uFlash; uniform vec2 uRes;
  ${_n}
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
    col=pow(max(col,0.),vec3(1./2.2)); col+=(h21(uv*uRes+fract(uTime)*91.)-.5)*.018; gl_FragColor=vec4(col*uFade,1.); }`},Sc=class{constructor(t){let e=this.r=new fc({canvas:t,antialias:!1,alpha:!0,powerPreference:"high-performance"});e.shadowMap.enabled=!0,e.shadowMap.type=Os,e.toneMapping=Da,e.toneMappingExposure=1.25,e.setClearColor(0,0),this.scene=new Bi,this.cam=new hn(30,1.6,.5,400),this.rt=new Ze(4,4,{type:rn,samples:4}),this.comp=new Mc(e,this.rt),this.comp.addPass(new bc(this.scene,this.cam)),this.bloom=new Hr(new et(4,4),.3,.55,1.15),this.comp.addPass(this.bloom),this.fin=new kr(Kv),this.comp.addPass(this.fin),this.u=this.fin.uniforms,this.waves=[0,1,2,3].map(()=>({t:9,dur:1,k:0,p:new D})),this.wi=0,this.want={yaw:0,pitch:.95,dist:26,x:0,y:0,z:0},this.now={yaw:.6,pitch:.2,dist:40,x:0,y:2,z:0},this.lag=2.2,this.shake=0,this.punch=0,this.mouse={x:0,y:0},this.quality=2,addEventListener("resize",()=>this.resize()),this.resize();let n=this.sun=new Vi("#fff",2.6);n.castShadow=!0,n.shadow.mapSize.set(2048,2048),Object.assign(n.shadow.camera,{left:-10.5,right:10.5,top:8.5,bottom:-8.5,near:1,far:40}),n.shadow.bias=-6e-4,n.shadow.normalBias=.03,n.shadow.radius=3,n.position.set(-7,13,5),this.scene.add(n,n.target),this.hemi=new Ds("#aac4ff","#334",1.1),this.scene.add(this.hemi),this.back=new Vi("#8fa",1.1),this.back.position.set(5,5,-12),this.scene.add(this.back)}setQuality(t){this.quality=t,this.bloom.enabled=t>0,this.u.uTilt.value=t>1?1:0;let e=t>1?4:t>0?2:0;for(let n of[this.comp.renderTarget1,this.comp.renderTarget2])n.samples=e,n.dispose();this.sun.shadow.mapSize.setScalar(t>1?2048:1024),this.sun.shadow.map?.dispose(),this.sun.shadow.map=null,this.resize()}resize(){let t=innerWidth||1280,e=innerHeight||720,n=Math.min(devicePixelRatio||1,this.quality>1?2:this.quality>0?1.25:.85);this.w=t,this.h=e,this.r.setPixelRatio(n),this.r.setSize(t,e,!1),this.comp.setPixelRatio(n),this.comp.setSize(t,e),this.cam.aspect=t/e,this.cam.updateProjectionMatrix(),this.u.uAsp.value=t/e,this.u.uRes.value.set(t*n,e*n)}fitDist(){let t=Math.tan(this.cam.fov*Math.PI/360),e=this.w/this.h;return Math.max(8.5/(t*e)+2.2,5.5/t+.6)}wave(t,e,n,s=1,r=.7){let a=this.waves[this.wi++%4];a.t=0,a.k=s,a.dur=r,a.p.set(t,e,n)}render(t,e){let n=this.now,s=this.want,r=1-Math.exp(-this.lag*e);for(let p in s)n[p]+=(s[p]-n[p])*r;this.shake=Math.max(0,this.shake-e*2.2),this.punch*=Math.exp(-e*6);let a=Math.min(1,this.shake)**2*.5,o=performance.now()/1e3,l=n.yaw+this.mouse.x*.035,c=n.pitch-this.mouse.y*.02,h=n.dist*(1-this.punch*.05),u=(Math.sin(o*47)+Math.sin(o*31))*a*.4,f=(Math.sin(o*41+2)+Math.sin(o*53))*a*.4;this.cam.position.set(n.x+Math.sin(l)*Math.cos(c)*h+u,n.y+Math.sin(c)*h+f,n.z+Math.cos(l)*Math.cos(c)*h),this.cam.lookAt(n.x+u*.6,n.y+f*.6,n.z),this.cam.updateMatrixWorld();let d=new D;this.waves.forEach((p,_)=>{p.t+=e;let g=p.t/p.dur,m=this.u.uWave.value[_];if(g>=1){m.w=0;return}d.copy(p.p).project(this.cam),m.set(d.x*.5+.5,d.y*.5+.5,(1-(1-g)*(1-g))*.42*(.6+p.k*.5),p.k*(1-g)*(1-g))}),this.u.uCA.value=Math.min(1,this.shake),this.comp.render(e)}project(t,e,n,s){return this._v=this._v||new D,this._v.set(t,e,n).project(this.cam),s.x=(this._v.x*.5+.5)*this.w,s.y=(.5-this._v.y*.5)*this.h,s}};function mp(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new Re;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){let u=i[h],f=0,d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.morphAttributes[p]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0,u=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let p=0;p<d.count;++p)u.push(d.getX(p)+h);h+=i[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=pp(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let _=0;_<a[h].length;++_)d.push(a[h][_][f]);let p=pp(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function pp(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?xn:h.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new De(a,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let f=0,d=h.count;f<d;f++)for(let p=0;p<e;p++){let _=h.getComponent(f,p);o.setComponent(f+u,p,_)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var jv=new Float64Array(1),Qb=new Int32Array(jv.buffer);var wc=new Nt,Gr=i=>(wc.set(i),[wc.r,wc.g,wc.b]),Tc=i=>i<0?0:i>1?1:i,Qv=(i,t,e)=>{let n=Math.sin(i*127.1+t*311.7+e*74.7)*43758.5453;return n-Math.floor(n)};function Ne(i,t,e){let n=Math.floor(i),s=Math.floor(t),r=Math.floor(e),a=i-n,o=t-s,l=e-r;a=a*a*(3-2*a),o=o*o*(3-2*o),l=l*l*(3-2*l);let c=(u,f,d)=>u+(f-u)*d,h=(u,f,d)=>Qv(n+u,s+f,r+d);return c(c(c(h(0,0,0),h(1,0,0),a),c(h(0,1,0),h(1,1,0),a),o),c(c(h(0,0,1),h(1,0,1),a),c(h(0,1,1),h(1,1,1),a),o),l)*2-1}var $a=(i,t,e)=>Ne(i,t,e)*.55+Ne(i*2.1,t*2.1,e*2.1)*.28+Ne(i*4.3,t*4.3,e*4.3)*.14,Ii=(i,t,e=0)=>Math.sqrt(i*i+t*t+e*e);function t1(i){let t={k:.06,op:"+",c:"#ffffff",g:0,ro:.6,me:0,p:[0,0,0],...i};if(t.col=Gr(t.c),t.c2&&(t.col2=Gr(t.c2)),t.rot){let e=new Te().makeRotationFromEuler(new In(...t.rot)).invert();t.m3=e.elements}return t}function gp(i,t,e,n){if(i.m&&(t=Math.abs(t)),i.t==="cap"){let[s,r,a]=i.a,[o,l,c]=i.b,h=t-s,u=e-r,f=n-a,d=o-s,p=l-r,_=c-a,g=Tc((h*d+u*p+f*_)/(d*d+p*p+_*_)),m=i.r1+((i.r2??i.r1)-i.r1)*g;return Ii(h-d*g,u-p*g,f-_*g)-m}if(t-=i.p[0],e-=i.p[1],n-=i.p[2],i.m3){let s=i.m3,r=s[0]*t+s[4]*e+s[8]*n,a=s[1]*t+s[5]*e+s[9]*n,o=s[2]*t+s[6]*e+s[10]*n;t=r,e=a,n=o}switch(i.t){case"sph":return Ii(t,e,n)-i.r;case"ell":{let[s,r,a]=i.r,o=Ii(t/s,e/r,n/a),l=Ii(t/(s*s),e/(r*r),n/(a*a));return l<1e-6?-Math.min(s,r,a):o*(o-1)/l}case"tor":return Ii(Ii(t,n)-i.r,e)-i.r2;case"box":{let s=i.e||.04,r=Math.abs(t)-i.r[0]+s,a=Math.abs(e)-i.r[1]+s,o=Math.abs(n)-i.r[2]+s;return Ii(Math.max(r,0),Math.max(a,0),Math.max(o,0))+Math.min(Math.max(r,a,o),0)-s}case"cyl":{let s=i.e||.03,r=i.taper||0,a=i.r+r*e,o=Ii(t,n)-a+s,l=Math.abs(e)-i.h+s;return Math.min(Math.max(o,l),0)+Ii(Math.max(o,0),Math.max(l,0))-s}}}function e1(i){if(i.t==="cap"){let n=Math.max(i.r1,i.r2??i.r1);return[0,1,2].map(s=>[Math.min(i.a[s],i.b[s])-n,Math.max(i.a[s],i.b[s])+n])}let t=i.t==="sph"?[i.r,i.r,i.r]:i.t==="tor"?[i.r+i.r2,i.rot?i.r+i.r2:i.r2,i.r+i.r2]:i.t==="cyl"?[i.r+Math.abs(i.taper||0)*i.h,i.h,i.r+Math.abs(i.taper||0)*i.h]:i.r,e=i.rot?Math.hypot(...t):0;return[0,1,2].map(n=>[i.p[n]-(e||t[n]),i.p[n]+(e||t[n])])}var Ws={ms:0,n:0};function ae(i,t){let e=performance.now(),n=n1(i,t);return Ws.ms+=performance.now()-e,Ws.n++,n}function n1(i,t={}){let e=i.map(t1),n=[1e9,1e9,1e9],s=[-1e9,-1e9,-1e9];for(let C of e)if(C.op==="+"){let N=e1(C);for(let P=0;P<3;P++)n[P]=Math.min(n[P],N[P][0]),s[P]=Math.max(s[P],N[P][1]),C.m&&P===0&&(n[0]=Math.min(n[0],-N[0][1]))}let r=.06+(t.pad||0);for(let C=0;C<3;C++)n[C]-=r,s[C]+=r;let a=Math.max(s[0]-n[0],s[1]-n[1],s[2]-n[2])/(t.n||52),o=Math.ceil((s[0]-n[0])/a)+1,l=Math.ceil((s[1]-n[1])/a)+1,c=Math.ceil((s[2]-n[2])/a)+1,h=t.disp,u=(C,N,P)=>{let U=1e9;for(let z of e){let V=gp(z,C,N,P),B=z.k;if(z.op==="+")if(B>0&&U<1e8){let Y=Math.max(B-Math.abs(U-V),0)/B;U=Math.min(U,V)-Y*Y*B*.25}else U=Math.min(U,V);else{let Y=-V,W=Math.max(B-Math.abs(U-Y),0)/(B||1);U=Math.max(U,Y)+W*W*B*.25}}return h?U+h(C,N,P):U},f=new Float32Array(o*l*c),d=(C,N,P)=>C+o*(N+l*P),p=5,_=a*p*.87*1.7+.03;for(let C=0;C<c;C+=p)for(let N=0;N<l;N+=p)for(let P=0;P<o;P+=p){let U=u(n[0]+(P+2)*a,n[1]+(N+2)*a,n[2]+(C+2)*a),z=Math.abs(U)>_;for(let V=C;V<Math.min(c,C+p);V++)for(let B=N;B<Math.min(l,N+p);B++)for(let Y=P;Y<Math.min(o,P+p);Y++)f[d(Y,B,V)]=z?U:u(n[0]+Y*a,n[1]+B*a,n[2]+V*a)}let g=new Int32Array(o*l*c).fill(-1),m=[],v=[],S=new Float32Array(8),y=[[0,1],[0,2],[0,4],[1,3],[1,5],[2,3],[2,6],[3,7],[4,5],[4,6],[5,7],[6,7]];for(let C=0;C<c-1;C++)for(let N=0;N<l-1;N++)for(let P=0;P<o-1;P++){let U=0,z=P+o*(N+l*C);for(let q=0;q<8;q++)(S[q]=f[z+(q&1)+(q>>1&1)*o+(q>>2)*o*l])<0&&U++;if(U===0||U===8)continue;let V=0,B=0,Y=0,W=0;for(let[q,at]of y)if(S[q]<0!=S[at]<0){let mt=S[q]/(S[q]-S[at]);V+=(q&1)+((at&1)-(q&1))*mt,B+=(q>>1&1)+((at>>1&1)-(q>>1&1))*mt,Y+=(q>>2)+((at>>2)-(q>>2))*mt,W++}g[d(P,N,C)]=m.length/3,m.push(n[0]+(P+V/W)*a,n[1]+(N+B/W)*a,n[2]+(C+Y/W)*a)}let E=(C,N,P,U,z)=>{C<0||N<0||P<0||U<0||(z?v.push(C,P,N,C,U,P):v.push(C,N,P,C,P,U))};for(let C=1;C<c-1;C++)for(let N=1;N<l-1;N++)for(let P=1;P<o-1;P++){let U=f[d(P,N,C)]<0;U!==f[d(P+1,N,C)]<0&&E(g[d(P,N-1,C-1)],g[d(P,N,C-1)],g[d(P,N,C)],g[d(P,N-1,C)],!U),U!==f[d(P,N+1,C)]<0&&E(g[d(P-1,N,C-1)],g[d(P-1,N,C)],g[d(P,N,C)],g[d(P,N,C-1)],!U),U!==f[d(P,N,C+1)]<0&&E(g[d(P-1,N-1,C)],g[d(P,N-1,C)],g[d(P,N,C)],g[d(P-1,N,C)],!U)}let w=new Float32Array(m.length),x=new Float32Array(m.length),b=new Float32Array(m.length),I=a*.35;for(let C=0;C<m.length;C+=3){let N,P,U;for(let lt=0;lt<2;lt++){let Ut=m[C],ht=m[C+1],It=m[C+2];N=u(Ut+I,ht,It)-u(Ut-I,ht,It),P=u(Ut,ht+I,It)-u(Ut,ht-I,It),U=u(Ut,ht,It+I)-u(Ut,ht,It-I);let le=Ii(N,P,U)||1;if(N/=le,P/=le,U/=le,lt<1){let Ht=Math.max(-a*.5,Math.min(a*.5,u(Ut,ht,It)));m[C]-=N*Ht,m[C+1]-=P*Ht,m[C+2]-=U*Ht}}w[C]=N,w[C+1]=P,w[C+2]=U;let z=m[C],V=m[C+1],B=m[C+2],Y=0,W=0,q=0,at=0,mt=0,Yt=0,Z=0;for(let lt of e){if(lt.op!=="+"&&!lt.paint)continue;let Ut=gp(lt,z,V,B);if(Ut>.6)continue;let ht=lt.op==="+"?Math.max(Ut,0):Math.abs(Ut),It=1/Math.pow(ht+.004,lt.sharp||3.2)*(lt.w||1),le=lt.col,Ht=lt.g;if(lt.col2){let te=Tc((V-lt.y0)/(lt.y1-lt.y0));te=te*te*(3-2*te),le=[le[0]+(lt.col2[0]-le[0])*te,le[1]+(lt.col2[1]-le[1])*te,le[2]+(lt.col2[2]-le[2])*te],lt.g2!==void 0&&(Ht+=(lt.g2-Ht)*te)}Y+=It,W+=le[0]*It,q+=le[1]*It,at+=le[2]*It,mt+=Ht*It,Yt+=lt.ro*It,Z+=lt.me*It}let _t=t.tint?t.tint(z,V,B,N,P,U):1;x[C]=W/Y*_t,x[C+1]=q/Y*_t,x[C+2]=at/Y*_t,b[C]=mt/Y,b[C+1]=Yt/Y,b[C+2]=Z/Y}let R=new Re;return R.setAttribute("position",new De(new Float32Array(m),3)),R.setAttribute("normal",new De(w,3)),R.setAttribute("color",new De(x,3)),R.setAttribute("aFx",new De(b,3)),R.setIndex(v),R}function nt(i,t={}){let e=i;t.flat&&(e=e.index?e.toNonIndexed():e,e.computeVertexNormals()),e=e.clone();for(let a of Object.keys(e.attributes))["position","normal","color","aFx"].includes(a)||e.deleteAttribute(a);let n=new Te,s=t.s??1;n.compose(new D(...t.p||[0,0,0]),new Cn().setFromEuler(new In(...t.r||[0,0,0])),Array.isArray(s)?new D(...s):new D(s,s,s));let r=e.attributes.position.count;if(t.c||!e.attributes.color){let a=Gr(t.c||"#fff"),o=t.c2?Gr(t.c2):a,l=new Float32Array(r*3),c=new Float32Array(r*3),h=e.attributes.position;e.computeBoundingBox();let{min:u,max:f}=e.boundingBox;for(let d=0;d<r;d++){let p=t.c2?Tc((h.getY(d)-u.y)/(f.y-u.y||1)):0;for(let _=0;_<3;_++)l[d*3+_]=a[_]+(o[_]-a[_])*p;c[d*3]=(t.g||0)+((t.g2??t.g??0)-(t.g||0))*p,c[d*3+1]=t.ro??.5,c[d*3+2]=t.me||0}e.setAttribute("color",new De(l,3)),e.setAttribute("aFx",new De(c,3))}return e.applyMatrix4(n),e.index||e.setIndex([...Array(r).keys()]),e}var kt=i=>mp(i.flat(),!1);function En(i=1,t=.2,e=6,n=.35){let s=[[0,0],[t*.72,.001],[t,i*(1-n)*.55],[t*.82,i*(1-n)],[0,i]].map(a=>new et(...a)),r=new Gi(s,e).toNonIndexed();return r.computeVertexNormals(),r}function Ge({len:i=1,w:t=.2,bend:e=.5,fold:n=.25,c:s="#3a9d4d",c2:r="#b6ff7a",g:a=0,vein:o=.8,prof:l,ro:c=.45,seg:h=14,wave:u=0}={}){let f=[],d=[],p=[],_=[],g=Gr(s),m=Gr(r),v=6;l=l||(w=>Math.pow(Math.sin(Math.PI*Math.pow(w,.72)),.9));let S=0,y=0;for(let w=0;w<=h;w++){let x=w/h,b=e*x*1.6;w&&(S+=Math.cos(b)*i/h,y+=Math.sin(b)*i/h);let I=t*l(x)+.002;for(let R=0;R<=v;R++){let C=R/v*2-1,N=Math.abs(C),P=N*N*n*I*2+Math.sin(x*14+C*2)*u*N*I;f.push(C*I,S-Math.sin(b)*-0+Math.sin(b)*-P*-1,y-Math.cos(b)*P);let U=Math.pow(1-N,5),z=Tc(x*.8+U*.6);for(let V=0;V<3;V++)p.push(g[V]+(m[V]-g[V])*z);_.push(a*(.25+x*.75)+o*U,c,0)}}for(let w=0;w<h;w++)for(let x=0;x<v;x++){let b=w*(v+1)+x,I=b+v+1;d.push(b,b+1,I,I,b+1,I+1)}let E=new Re;return E.setAttribute("position",new qt(f,3)),E.setIndex(d),E.computeVertexNormals(),E.setAttribute("color",new qt(p,3)),E.setAttribute("aFx",new qt(_,3)),E}function en(i,t,e,n={}){let s=new Tr(i.map(h=>new D(...h))),r=n.seg||24,a=new Aa(s,r,1,8,!!n.closed),o=a.attributes.position,l=a.attributes.normal,c=new D;for(let h=0;h<=r;h++){s.getPointAt(h/r,c);let u=t+(e-t)*h/r;for(let f=0;f<=8;f++){let d=h*9+f;o.setXYZ(d,c.x+l.getX(d)*u,c.y+l.getY(d)*u,c.z+l.getZ(d)*u)}}return nt(a,n)}var Lt={sph:new bi(1,24,18),sphL:new bi(1,12,9),cone:new is(1,1,16),cone6:new is(1,1,6),oct:new wa(1,0),cyl:new Yn(1,1,1,24)};var $i=(i,t=1)=>new Nt(i).multiplyScalar(t),qs=i=>()=>{i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},Xs=(i,t,e)=>(e=Math.min(1,Math.max(0,(e-i)/(t-i))),e*e*(3-2*e)),Ru=18,Cu=13,Ac=class{constructor(t){this.stage=t;let e=oi.garden,n=this.u={uTime:Ie.time};for(let o of["top","mid","hor","moon","auA","auB","cloudA","cloudB","cloudD"])n[o]={value:$i(e[o])};n.moonS={value:e.moonS},n.aurora={value:e.aurora},n.md={value:new D(-.42,.2,-1).normalize()};let s="varying vec3 vD; void main(){ vD=position; vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.); gl_Position=p.xyww; }",r=`varying vec3 vD; uniform float uTime,moonS,aurora; uniform vec3 top,mid,hor,moon,auA,auB,md; ${_n}
      void main(){ vec3 d=normalize(vD); float y=d.y; vec3 c=mix(hor,mid,smoothstep(-.02,.22,y)); c=mix(c,top,smoothstep(.12,.75,y)); 
        float sd=dot(d,md); c+=moon*pow(max(sd,0.),18.)*.35+moon*pow(max(sd,0.),160.)*.5;
        vec2 sp=vec2(atan(d.x,-d.z),asin(d.y)); 
        float neb=fbm(sp*3.+fbm(sp*5.)*1.5); c+=mix(mid,auB,.5)*pow(neb,3.)*1.6*smoothstep(.0,.4,y);
        for(int i=0;i<3;i++){ vec2 q=sp*(26.+float(i)*22.); vec2 g=floor(q); float r=h21(g+float(i)*7.); if(r>.86){ vec2 o=fract(q)-.5-(vec2(h21(g+3.),h21(g+9.))-.5)*.7; float tw=.6+.4*sin(uTime*(1.+r*3.)+r*50.); c+=vec3(1.,.95,.9)*exp(-dot(o,o)*(260.-float(i)*60.))*tw*3.*(r-.8)*5.*smoothstep(-.02,.2,y); } }
        if(aurora>0.){ for(int i=0;i<3;i++){ float fi=float(i), w=fbm(vec2(sp.x*1.6+fi*4.+uTime*.025,uTime*.03+fi)); float b=.20+fi*.13+(w-.5)*.42; float a=smoothstep(b-.012,b+.02,y)*exp(-(y-b)*(6.5-fi)); a*=.55+.45*sin(sp.x*60.+w*30.+uTime*.6)*.5+.35*vn(vec2(sp.x*22.+uTime*.3,fi)); c+=mix(auA,auB,smoothstep(b,b+.35,y))*max(a,0.)*aurora*.85; } }
        float r=acos(clamp(sd,-1.,1.))/moonS; if(r<1.){ vec3 rt=normalize(cross(vec3(0,1,0),md)),up=cross(md,rt); vec2 m=vec2(dot(d,rt),dot(d,up))/moonS; float cr=fbm(m*3.4)*.5+fbm(m*8.)*.25; float lim=sqrt(max(0.,1.-r*r)); vec3 mc=moon*(1.7-cr*1.35)*(.55+.45*lim); c=mix(c,mc,smoothstep(1.,.965,r)); }
        c+=moon*exp(-max(r-1.,0.)*2.6)*.26*step(1.,r); gl_FragColor=vec4(c,1.); }`;this.dome=new fe(new bi(10,48,32),new Me({uniforms:n,vertexShader:s,fragmentShader:r,side:gn,depthWrite:!1})),this.dome.frustumCulled=!1,this.dome.renderOrder=-10,t.scene.add(this.dome);let a=`varying vec3 vP; uniform float uTime,uL; uniform vec3 cloudA,cloudB,cloudD,hor,moon,md; ${_n}
      float den(vec2 p){ vec2 q=p*.075+vec2(uTime*.010,uTime*.004)*(1.+uL)+uL*9.; float f=fbm(q+fbm(q*1.7+uTime*.006)*.9); return f; }
      void main(){ float d=den(vP.xz), e=den(vP.xz+vec2(-1.2,-2.2)); float lit=clamp((d-e)*3.2+.42,0.,1.); float a=mix(1.,smoothstep(.42,.62,d),uL);
        vec3 c=mix(cloudD,cloudA,smoothstep(.28,.62,d)); c=mix(c,cloudB,lit*smoothstep(.36,.75,d)*1.15); float R=length(vP.xz); float g=exp(-sq(length(vP.xz-vec2(0.,1.))/9.)); c+=cloudB*g*.10;
        float f=smoothstep(26.,120.,R); c=mix(c,hor,f); a*=1.-smoothstep(45.,150.,R); gl_FragColor=vec4(c,a*(uL>.5?.75*(1.-g*.6):1.)); }`;this.clouds=[0,1].map(o=>{let l=new fe(new kn(190,48).rotateX(-Math.PI/2),new Me({uniforms:{...n,uL:{value:o}},vertexShader:"varying vec3 vP; void main(){ vP=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:a,transparent:!0,depthWrite:!1}));return l.position.y=o?-7.2:-10.5,l.renderOrder=-9+o,t.scene.add(l),l}),this.pm=new Nr(t.r)}apply(t){let e=this.u;for(let o of["top","mid","hor","moon","auA","auB","cloudA","cloudB","cloudD"])e[o].value.set(t[o]);e.moonS.value=t.moonS,e.aurora.value=t.aurora;let n=this.stage;n.sun.color.set(t.sun),n.sun.intensity=t.sunI,n.hemi.color.set(t.sky),n.hemi.groundColor.set(t.gnd),n.hemi.intensity=t.hemi,n.back.color.set(t.back),n.back.intensity=t.backI,n.u.uShadow.value.set(t.shadow),n.u.uHi.value.set(t.hi),n.u.uExp.value=t.exp;let s=new Bi,r=this.dome.clone();r.material=this.dome.material.clone(),r.material.vertexShader="varying vec3 vD; void main(){ vD=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",s.add(r);let a=new fe(new kn(9,32).rotateX(-Math.PI/2),new Mi({color:$i(t.cloudA,.7)}));a.position.y=-1.2,s.add(a),this.env?.dispose(),this.env=this.pm.fromScene(s,.02,.1,50),n.scene.environment=this.env.texture,n.scene.environmentIntensity=.55,a.geometry.dispose(),a.material.dispose(),r.material.dispose()}},i1="vec3 voro(vec2 p){ vec2 i=floor(p),f=fract(p); float a=9.,b=9.,id=0.; for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){ vec2 g=vec2(x,y); vec2 o=vec2(h21(i+g),h21(i+g+17.3))*.72+.14; float d=length(g+o-f); if(d<a){ b=a; a=d; id=h21(i+g+5.1);} else if(d<b) b=d; } return vec3(a,b-a,id); }";function s1(i,t,e,n){let s=new ss({roughness:.9,metalness:0,envMapIntensity:.5}),r=a=>({value:$i(i[a])});return Object.assign(n,{uTime:Ie.time,tPath:{value:t},tCell:{value:e},ga:r("ga"),gb:r("gb"),gc:r("gc"),pa:r("pa"),pb:r("pb"),seam:r("seam"),ra:r("ra"),rb:r("rb"),vein:r("vein"),uGrid:{value:0},uHov:{value:new Ae(0,0,0,0)},uSnow:{value:i===oi.aurora?1:0},uLava:{value:i===oi.ember?1:0},uSand:{value:i===oi.coral?1:0},uPulse:{value:0}}),s.onBeforeCompile=a=>{Object.assign(a.uniforms,n),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW; varying vec3 vWN;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW=position; vWN=normal;`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW,vWN; uniform sampler2D tPath,tCell; uniform float uTime,uGrid,uSnow,uLava,uSand,uPulse; uniform vec4 uHov; uniform vec3 ga,gb,gc,pa,pb,seam,ra,rb,vein; ${_n} ${i1}
      vec3 gEm; float gH,gR; float rbox(vec2 p,float b,float r){ vec2 q=abs(p)-b+r; return length(max(q,0.))+min(max(q.x,q.y),0.)-r; }
      vec3 bumpN(vec3 N,float h,float k){ vec3 px=dFdx(-vViewPosition),py=dFdy(-vViewPosition); vec3 r1=cross(py,N),r2=cross(N,px); float det=dot(px,r1); vec3 g=sign(det)*(dFdx(h)*r1+dFdy(h)*r2)*k; return normalize(abs(det)*N-g); }`).replace("#include <color_fragment>",`gEm=vec3(0.); gR=.92; gH=0.; { vec2 wp=vW.xz; vec2 pt=texture2D(tPath,wp/vec2(${Ru}.,${Cu}.)+.5).rg; float pd=pt.r, al=pt.g; float up=smoothstep(.42,.72,vWN.y+(vn(wp*3.)-.5)*.25);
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
        vec2 gc2=wp+vec2(${14/2}.,${9/2}); vec2 ci=floor(gc2), cf=fract(gc2)-.5; if(ci.x>=0.&&ci.y>=0.&&ci.x<${14}.&&ci.y<${9}.){ vec4 ce=texture2D(tCell,(ci+.5)/vec2(${14}.,${9}.));
          float bx=rbox(cf,.44,.12), ln=exp(-abs(bx)*46.), free=ce.r; float fill=smoothstep(.0,-.08,bx);
          gEm+=vec3(.55,.9,1.)*free*uGrid*(ln*.55+fill*.05); gEm+=vec3(.8,.9,1.)*free*(1.-uGrid)*exp(-sq(length(abs(cf)-.5)*17.))*.05;
          if(ce.g>.5){ float R=length(cf),A=atan(cf.y,cf.x); float r1=exp(-abs(R-.36)*60.), r2=exp(-abs(R-.27-.02*sin(A*6.+uTime*1.5))*70.), sp=step(.5,fract(A*1.9099+uTime*.12))*smoothstep(.02,.0,abs(R-.315)-.018); float p=.6+.4*sin(uTime*2.+ci.x); gEm+=vein*(r1+r2*.8+sp*.5+exp(-R*R*26.)*.35)*p*(ce.b>.5?.45:1.15); } 
          if(uHov.w!=0.&&ci==uHov.xy){ vec3 hc=uHov.z>.5?vec3(.35,1.,.65):vec3(1.,.2,.3); gEm+=hc*(ln*1.9+fill*(.22+.1*sin(uTime*6.)))*uHov.w; } }
        vec3 rk=mix(ra,rb,smoothstep(-1.,-6.,vW.y)); float str=sin(vW.y*7.+fbm(vW.xz*1.3+vW.y)*5.); rk*=.78+.24*str*.5+.35*vn3(vW*2.6); float rh=str*.05+vn3(vW*5.)*.08;
        float vv=1.-abs(vn3(vW*vec3(.9,.7,.9)+4.)*2.-1.); vv=sq(smoothstep(.93,1.,vv))*smoothstep(-.4,-1.6,vW.y); gEm=mix(vein*vv*(1.6+sin(uTime*1.3+vW.y*2.)),gEm,up);
        diffuseColor.rgb=mix(rk,g,up); gH=mix(rh,gH,up); gR=mix(.85,gR,up); }`).replace("#include <roughnessmap_fragment>","float roughnessFactor=gR;").replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
normal=bumpN(normal,gH,1.);`).replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=gEm;")},s.customProgramCacheKey=()=>"ground",s}var Ec={},r1=(i,t)=>Ec[i]||(Ec[i]=t());function xp(i){return r1(i,()=>{let t={};if(i==="garden"){let e=(a,o)=>{let l=qs(a),c=[{t:"cap",a:[0,-.1,0],b:[.06,.55,0],r1:.15,r2:.08,c:"#6b4a7a",k:.1,ro:.8},{t:"cap",a:[.05,.45,0],b:[-.18,.8,.05],r1:.07,r2:.04,c:"#6b4a7a"}];for(let u=0;u<o;u++){let f=u/o*6.28+l(),d=u?.26+l()*.1:0;c.push({t:"sph",p:[Math.cos(f)*d,.92+(u?l()*.22-.05:.28),Math.sin(f)*d],r:.24+l()*.07,c:"#127a62",c2:"#a4f26c",y0:.7,y1:1.35,k:.07,ro:.75})}let h=[ae(c,{n:54,disp:(u,f,d)=>f>.66?Ne(u*13,f*13,d*13)*.018:0})];for(let u=0;u<6;u++){let f=l()*6.28;h.push(nt(Lt.sphL,{p:[Math.cos(f)*.42,.78+l()*.3,Math.sin(f)*.42],s:.036,c:"#ffd45a",g:3.2}))}return kt(h)};t.tree=e(3,6);let n=[ae([{t:"cap",a:[0,-.2,0],b:[.12,.75,0],r1:.26,r2:.15,c:"#7a5490",ro:.8,k:.15},{t:"cap",a:[.12,.7,0],b:[-.42,1.35,.1],r1:.13,r2:.07,c:"#7a5490",k:.12},{t:"cap",a:[.12,.7,0],b:[.55,1.3,-.1],r1:.12,r2:.06,c:"#7a5490",k:.12},{t:"cap",a:[.1,.6,0],b:[.1,1.5,.2],r1:.12,r2:.06,c:"#7a5490",k:.12},...[[-.5,1.55,.1,.4],[.62,1.5,-.1,.42],[.1,1.85,.12,.48],[.1,1.5,.5,.3],[.05,1.5,-.45,.32]].map(([a,o,l,c])=>({t:"ell",p:[a,o,l],r:[c,c*.78,c],c:"#5a3aa8",c2:"#ff9adf",y0:1.2,y1:2.2,k:.1,ro:.7}))],{n:72,disp:(a,o,l)=>o>1.1?Ne(a*11,o*11,l*11)*.025:Ne(a*8,o*3,l*8)*.012})],s=qs(8);for(let a=0;a<11;a++){let o=s()*6.28,l=.35+s()*.5,c=.72+s()*.42;n.push(en([[Math.cos(o)*l,1.45,Math.sin(o)*l],[Math.cos(o)*l*1.04,c,Math.sin(o)*l]],.006,.006,{c:"#8a6ab0",seg:3}),nt(Lt.oct,{p:[Math.cos(o)*l*1.04,c-.05,Math.sin(o)*l],s:[.05,.08,.05],c:"#ffbf5a",g:3.4,flat:!0}))}t.big=kt(n),t.rock=kt([ae([{t:"ell",p:[0,.12,0],r:[.36,.26,.3],c:"#6a5aa0",c2:"#79c46a",y0:.2,y1:.36,ro:.9},{t:"ell",p:[.24,.07,.18],r:[.17,.14,.16],c:"#5a4a90",ro:.9}],{n:34,disp:(a,o,l)=>Ne(a*6,o*6,l*6)*.04}),nt(En(.42,.07),{p:[-.12,.3,.05],r:[.1,0,.3],c:"#2f9c8a",c2:"#8affdc",g:.6,g2:2.2,ro:.15}),nt(En(.28,.05),{p:[.02,.32,.1],r:[.3,0,-.35],c:"#2f9c8a",c2:"#8affdc",g:.6,g2:2.2,ro:.15})]);let r=(a,o,l,c)=>ae([{t:"cap",a:[0,0,0],b:[.02,a,0],r1:o*.3,r2:o*.2,c:"#e8dcff",k:.02,g:.35},{t:"ell",p:[.02,a,0],r:[o,o*.72,o],c,c2:l,y0:a,y1:a+o*.4,g:1.2,g2:.4,k:.02,ro:.35},{t:"ell",p:[.02,a-o*.45,0],r:[o*1.1,o*.62,o*1.1],op:"-",k:.02}],{n:26});t.s1=kt([r(.17,.09,"#28b8ff","#9af4ff"),nt(r(.1,.06,"#28b8ff","#9af4ff"),{p:[.1,0,.05]})]),t.s2=kt([0,1,2,3,4].map(a=>nt(Ge({len:.2,w:.045,bend:.9,c:"#1a8a5a",c2:"#c8ff7a",vein:.6}),{r:[.35,a*1.256,0],p:[0,0,0]}))),t.s3=kt([en([[0,0,0],[.01,.1,0],[.03,.18,0]],.008,.006,{c:"#3aa06a",seg:5}),...[0,1,2,3,4].map(a=>nt(Lt.sphL,{p:[.03+Math.cos(a*1.256)*.035,.19,Math.sin(a*1.256)*.035],s:[.03,.016,.03],c:"#ff9ad8",g:.7})),nt(Lt.sphL,{p:[.03,.2,0],s:.02,c:"#fff0a0",g:2.5})])}else if(i==="coral"){let e=(r,a,o,l,c,h)=>{let u=qs(r),f=[],d=(p,_,g,m,v,S,y,E)=>{let w=p+Math.cos(m)*Math.sin(v)*S,x=_+Math.cos(v)*S,b=g+Math.sin(m)*Math.sin(v)*S;if(f.push({t:"cap",a:[p,_,g],b:[w,x,b],r1:y,r2:y*.78,c:l,c2:c,y0:0,y1:o,k:.05,ro:.5,g:0,g2:h}),E>0)for(let I=0;I<a;I++)d(w,x,b,m+I/a*6.28+u(),.35+u()*.45,S*.72,y*.72,E-1);else f.push({t:"sph",p:[w,x,b],r:y*1.05,c,g:1.4,k:.03})};return d(0,-.05,0,0,.05,o*.36,o*.085,2),ae(f,{n:58})};t.tree=e(5,3,1.25,"#d8386a","#ffb0a0",.5),t.big=kt([e(11,3,2,"#8a3ad0","#ff9af0",.7),nt(e(2,2,1,"#ff7a3a","#ffe08a",.8),{p:[.55,0,.35]})]);let n=[];for(let r=0;r<20;r++){let a=r/19,o=a*11,l=.24*Math.pow(1-a,1.1);n.push({t:"sph",p:[Math.cos(o)*l,.14+a*.34,Math.sin(o)*l],r:.15*(1-a)+.02,c:"#fff0dc",c2:"#ff8aa8",y0:.1,y1:.45,k:.03,ro:.22})}t.rock=ae(n,{n:46}),t.s1=kt([e(21,3,.32,"#ff7a4a","#ffe28a",1.2)]);let s=[];for(let r=0;r<5;r++)s.push({t:"cap",a:[0,.02,0],b:[Math.cos(r*1.2566)*.11,.012,Math.sin(r*1.2566)*.11],r1:.035,r2:.012,c:"#ff6a5a",k:.03,g:.2});t.s2=ae(s,{n:30}),t.s3=kt([0,1,2,3,4,5].map(r=>en([[0,0,0],[Math.cos(r)*.04,.12,Math.sin(r)*.04],[Math.cos(r*1.1)*.1,.22,Math.sin(r*1.1)*.1]],.014,.008,{c:"#2a7a90",c2:"#5adfd0",g:.05,g2:.9,seg:7})))}else if(i==="aurora"){let e=(s,r)=>{let a=[{t:"cap",a:[0,-.05,0],b:[0,s*.3,0],r1:.09,r2:.07,c:"#4a3a5a"}];for(let o=0;o<r;o++){let l=o/r,c=.44*(1-l*.78)*s;a.push({t:"cyl",p:[0,s*(.3+l*.62),0],r:c*.52,h:s*.13,taper:-c*.42/(s*.13),c:"#1f6a80",c2:"#f4fbff",y0:s*(.21+l*.62),y1:s*(.33+l*.62),k:.05,ro:.6,e:.02})}return ae(a,{n:60,disp:(o,l,c)=>l>s*.2?Math.cos(Math.atan2(c,o)*9+l*5)*.018:0})};t.tree=e(1.45,4);let n=s=>kt(s.map(([r,a,o,l,c,h])=>nt(En(o,l,6,.4),{p:[r,-.05,a],r:[c,o*7,h],c:"#2f6ad0",c2:"#c8fbff",g:.18,g2:1.1,ro:.08,me:.1})));t.big=n([[0,0,2.1,.3,0,.06],[.34,.1,1.4,.21,.1,-.32],[-.33,.05,1.5,.2,.05,.3],[.05,.36,1.1,.17,.4,0],[-.1,-.34,1.2,.18,-.35,.1],[.4,.4,.7,.12,.5,-.5]]),t.rock=kt([ae([{t:"ell",p:[0,.1,0],r:[.38,.26,.32],c:"#5a78c0",c2:"#ffffff",y0:.16,y1:.3,ro:.8}],{n:32,disp:(s,r,a)=>Ne(s*6,r*6,a*6)*.04}),n([[.2,.1,.55,.08,.1,-.4],[-.15,.1,.45,.07,.3,.3]])]),t.s1=n([[0,0,.26,.035,.1,.1],[.05,.02,.18,.028,.2,-.4],[-.05,0,.15,.025,0,.5]]),t.s2=ae([{t:"ell",p:[0,0,0],r:[.16,.07,.12],c:"#eaf5ff",ro:.7}],{n:16}),t.s3=kt([en([[0,0,0],[.01,.14,0]],.008,.006,{c:"#7ab0e0",seg:4}),...[0,1,2,3,4,5].map(s=>nt(Lt.oct,{p:[.01+Math.cos(s*1.047)*.04,.15,Math.sin(s*1.047)*.04],s:[.034,.012,.012],r:[0,-s*1.047,0],c:"#b8a0ff",g:1.4}))])}else{let e=s=>kt(s.map(([r,a,o,l,c,h])=>nt(En(o,l,5,.5),{p:[r,-.08,a],r:[c,o*5,h],c:"#ff5a1a",c2:"#2a1830",g:1.5,g2:0,ro:.2,me:.4})));t.tree=e([[0,0,1.5,.2,0,.1],[.24,.1,1,.15,.15,-.35],[-.24,0,.85,.14,0,.42],[0,.26,.7,.12,.5,0]]);let n=ae([{t:"cyl",p:[0,.6,0],r:.6,h:.75,taper:-.42,c:"#ff5a1a",c2:"#3a2438",y0:-.1,y1:.5,g:.6,g2:0,ro:.8,e:.1},{t:"sph",p:[0,1.42,0],r:.26,op:"-",k:.1}],{n:58,disp:(s,r,a)=>$a(s*4,r*3,a*4)*.12});t.big=kt([n,nt(Lt.sph,{p:[0,1.12,0],s:[.25,.1,.25],c:"#ffb02a",g:4}),...[.4,2.3,4.4].map(s=>en([[Math.cos(s)*.24,1.3,Math.sin(s)*.24],[Math.cos(s)*.42,.95,Math.sin(s)*.42],[Math.cos(s+.15)*.66,.45,Math.sin(s+.15)*.66],[Math.cos(s)*.95,0,Math.sin(s)*.95]],.05,.09,{c:"#ff6a10",g:3,seg:14}))]),t.rock=ae([{t:"ell",p:[0,.14,0],r:[.4,.3,.34],c:"#ff5a14",c2:"#33203a",y0:0,y1:.2,g:1.8,g2:0,ro:.7}],{n:38,disp:(s,r,a)=>$a(s*5,r*5,a*5)*.12}),t.s1=e([[0,0,.26,.04,.1,.1],[.05,.02,.17,.03,.2,-.5]]),t.s2=ae([{t:"ell",p:[0,.01,0],r:[.1,.06,.08],c:"#2e1c30",ro:.6}],{n:16,disp:(s,r,a)=>Ne(s*20,r*20,a*20)*.02}),t.s3=kt([en([[0,0,0],[.02,.14,0]],.01,.006,{c:"#5a2a3a",seg:4}),...[0,1,2,3,4].map(s=>nt(Ge({len:.09,w:.028,bend:.8,c:"#ff4a1a",c2:"#ffd24a",g:1.6}),{p:[.02,.13,0],r:[.7,s*1.256,0]}))])}return t})}var Rc=class{constructor(t,e,n){this.stage=t,this.level=e,this.T=oi[e.theme],this.g=new dn,t.scene.add(this.g),this.kill=[],this.sim=n,this.th=e.theme,this.pond=[Ai(e.pond[0]),Ri(e.pond[1])];let s=Math.hypot(...this.pond)||1,r=Math.abs(this.pond[0])/(14/2),a=Math.abs(this.pond[1])/(9/2);this.fd=r>a?[Math.sign(this.pond[0]),this.pond[1]/s*.3]:[this.pond[0]/s*.3,Math.sign(this.pond[1])],this.pathTex(),this.cellTex(),this.terrain(),this.water(),this.grass(),this.scatter(e),this.portals(),this.dais(),this.motes()}add(t,e=!0){return t.castShadow=e,t.receiveShadow=e,this.g.add(t),this.kill.push(t),t}pathDist(t,e){let n=1e9,s=0;for(let r of this.sim.paths)for(let a=1;a<r.pts.length;a++){let[o,l]=r.pts[a-1],[c,h]=r.pts[a],u=c-o,f=h-l,d=Math.min(1,Math.max(0,((t-o)*u+(e-l)*f)/(u*u+f*f||1))),p=Math.hypot(t-o-u*d,e-l-f*d);p<n&&(n=p,s=r.acc[a-1]+(r.acc[a]-r.acc[a-1])*d)}return[n,s]}pathTex(){let n=new Float32Array(374400);for(let r=0;r<260;r++)for(let a=0;a<360;a++){let[o,l]=this.pathDist(((a+.5)/360-.5)*Ru,((r+.5)/260-.5)*Cu),c=(r*360+a)*4;n[c]=o,n[c+1]=l}this.pt={W:360,H:260,a:n};let s=this.ptex=new es(n,360,260,Dn,xn);s.magFilter=s.minFilter=pn,s.needsUpdate=!0}pd(t,e){let{W:n,H:s,a:r}=this.pt,a=Math.floor((t/Ru+.5)*n),o=Math.floor((e/Cu+.5)*s);return a<0||o<0||a>=n||o>=s?9:r[(o*n+a)*4]}cellTex(){this.cd=new Uint8Array(504),this.ctex=new es(this.cd,14,9,Dn),this.ctex.magFilter=this.ctex.minFilter=He,this.syncCells()}syncCells(){for(let t=0;t<9;t++)for(let e=0;e<14;e++){let n=(t*14+e)*4,s=e+","+t;this.cd[n]=this.sim.canBuild(e,t)?255:0,this.cd[n+1]=this.sim.ley.has(s)?255:0,this.cd[n+2]=this.sim.byCell.has(s)?255:0,this.cd[n+3]=255}this.ctex.needsUpdate=!0}outline(t){let e=14/2+1.05,n=9/2+.95,s=4,r=Math.abs(Math.cos(t)),a=Math.abs(Math.sin(t));return Math.pow(Math.pow(r/e,s)+Math.pow(a/n,s),-1/s)*(1+Ne(Math.cos(t)*2.2+5,Math.sin(t)*2.2,3)*.045+Ne(Math.cos(t)*7,Math.sin(t)*7,8)*.018)}stream(t,e){let n=t-this.pond[0],s=e-this.pond[1],r=Math.max(0,n*this.fd[0]+s*this.fd[1])/(this.fd[0]**2+this.fd[1]**2),a=Math.hypot(n-this.fd[0]*r,s-this.fd[1]*r);return Math.min(Math.hypot(n,s)-.62,a-.27)}height(t,e){let n=this.pd(t,e),s=Math.max(Math.abs(t)-14/2,Math.abs(e)-9/2);return Ne(t*.6,1,e*.6)*.03-.1*(1-Xs(.34,.54,n))-.24*(1-Xs(-.12,.16,this.stream(t,e)))+Xs(0,.9,s)*(Ne(t*.9,4,e*.9)*.22+.05)*Xs(.4,.9,n)}terrain(){let s=[],r=[];for(let f=0;f<=140;f++)for(let d=0;d<420;d++){let p=d/420*Math.PI*2,_=this.outline(p),g=Math.cos(p),m=Math.sin(p);if(f<=96){let v=Math.pow(f/96,.85),S=_*v,y=g*S,E=m*S;s.push(y,this.height(y,E)-Math.pow(Xs(.9,1,v),2)*.16,E)}else{let v=(f-96)/44,S=6.2,y=-Math.pow(v,.8)*S,E=Math.pow(1-Math.pow(v,1.15),.75),w=$a(g*2.2+3,y*.55,m*2.2)*1.5+Ne(g*7,y*1.6,m*7)*.35,x=Xs(0,.12,v),b=Math.max(0,_*E*(1+w*.3*x)+Math.sin(y*5)*.06*x);s.push(g*b,y-.16-Math.max(0,w)*v*1.4,m*b)}}for(let f=0;f<140;f++)for(let d=0;d<420;d++){let p=f*420+d,_=f*420+(d+1)%420,g=p+420,m=_+420;r.push(p,_,g,_,m,g)}let a=new Re;a.setAttribute("position",new qt(s,3)),a.setIndex(r),a.computeVertexNormals(),this.U={},this.ground=this.add(new fe(a,s1(this.T,this.ptex,this.ctex,this.U)));let o=qs(5),l=[];for(let f=0;f<26;f++){let d=o()*6.28,p=this.outline(d)*(.35+o()*.55),_=.8+o()*1.6;l.push(nt(En(_,.12+o()*.12,6),{p:[Math.cos(d)*p,-1.6-(1-p/8)*4-o(),Math.sin(d)*p],r:[Math.PI+(o()-.5)*.7,0,(o()-.5)*.7],c:this.T.ra,c2:this.T.vein,g:.2,g2:2.4,ro:.12}))}this.mat=Pi({rim:this.T.hor,rimK:.3,glow:.8,sss:.05}),this.add(new fe(kt(l),this.mat),!1);let c=ae([{t:"ell",p:[0,0,0],r:[1.1,.28,1],c:this.T.ra,c2:this.T.gb,y0:.02,y1:.16,ro:.9},{t:"cap",a:[0,-.1,0],b:[.1,-1.2,0],r1:.7,r2:.12,c:this.T.ra,k:.3}],{n:40,disp:(f,d,p)=>$a(f*3,d*3,p*3)*.16}),h=xp(this.th),u=kt([c,nt(h.tree,{p:[.1,.15,0],s:.8}),nt(h.rock,{p:[-.6,.12,.3],s:.7})]);this.far=[];for(let[f,d,p,_]of[[-17,1.5,-16,1.9],[15,3.5,-22,2.4],[-26,5,-34,3.6],[22,-3,-9,1.3],[-13.5,-4,5,1.1],[30,6,-45,4],[2,5,-40,2.6]]){let g=this.add(new fe(u,this.mat),!1);g.position.set(f,d,p),g.scale.setScalar(_),g.rotation.y=f,g.userData={y:d,p:f},this.far.push(g)}}water(){let t=[],e=[],n=[],[s,r]=this.pond,[a,o]=this.fd,l=Math.hypot(a,o),c=a/l,h=o/l,u=[],f=0;for(;f<9&&Math.hypot(s+c*f,r+h*f)<this.outline(Math.atan2(r+h*f,s+c*f));)f+=.05;for(let m=0;m<=12;m++)u.push([m/12*(f+.05),-.1]);for(let m=1;m<=26;m++){let v=m/26;u.push([f+.05+Math.sqrt(v)*.75,-.12-v*v*10.5-v*.4])}let d=0;u.forEach(([m,v],S)=>{S&&(d+=Math.hypot(m-u[S-1][0],v-u[S-1][1]));let y=.3+(S>12?(S-12)/26*.25:0);for(let E of[-1,-.33,.33,1])t.push(s+c*m-h*E*y,v+(S>12?(1-E*E)*.06:0),r+h*m+c*E*y),e.push(E*.5+.5,d)});for(let m=0;m<u.length-1;m++)for(let v=0;v<3;v++){let S=m*4+v;n.push(S,S+4,S+1,S+1,S+4,S+5)}let p=new Re;p.setAttribute("position",new qt(t,3)),p.setAttribute("uv",new qt(e,2)),p.setIndex(n);let _=(m,v)=>{let S=new fe(m,new Me({transparent:!0,depthWrite:!1,side:We,uniforms:{uTime:Ie.time,c:{value:$i(this.T.water,this.T.waterG)},h:{value:$i(this.T.hor)},uFall:{value:v}},vertexShader:"varying vec2 vUv; varying vec3 vP; void main(){ vUv=uv; vP=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`varying vec2 vUv; varying vec3 vP; uniform float uTime,uFall; uniform vec3 c,h; ${_n} void main(){ float a,f; if(uFall>.5){ f=vn(vec2(vUv.x*9.,vUv.y*1.6-uTime*3.2))*.6+vn(vec2(vUv.x*22.,vUv.y*3.-uTime*5.))*.4; float e=smoothstep(0.,.16,vUv.x)*smoothstep(1.,.84,vUv.x); float dn=smoothstep(-.3,-9.5,vP.y); a=e*mix(.82,.0,dn*dn); vec3 k=mix(c*.5,vec3(1.)*max(c.r,1.),smoothstep(.55,.85,f))+c*.25; gl_FragColor=vec4(k,a*(.6+.4*f)); }
        else { vec2 p=vP.xz; f=vn(p*5.+uTime*.6)+vn(p*7.-uTime*.5); float s=pow(1.-abs(f-1.),14.); vec3 k=mix(c*.32,h*.6+c*.3,.35)+c*s*1.3; gl_FragColor=vec4(k,.86); } }`}));return S.renderOrder=2,this.add(S,!1),S};_(p,1);let g=new kn(.72,40).rotateX(-Math.PI/2);g.translate(s,-.09,r),_(g,0),this.fallTop=[s+c*(f+.5),r+h*(f+.5)]}grass(){let t=qs(77),e=Math.round(52e3*this.T.dens),n=[],s=[],r=0,a=0;for(;r<e&&a++<e*4;){let p=t()*6.2832,_=this.outline(p)*Math.sqrt(t())*.985,g=Math.cos(p)*_,m=Math.sin(p)*_,v=this.pd(g,m);if(v<.5||this.stream(g,m)<.05)continue;let S=Ne(g*1.4,7,m*1.4);if(this.T.dens<.9&&S<.05)continue;n.push(g,this.height(g,m)-.01,m);let y=(.55+t()*.6)*(.75+S*.55)*Xs(.46,.8,v)*this.T.blade;s.push(y,t()*6.28,t(),t()),r++}let o=new Fs,l=[],c=[],h=3;for(let p=0;p<=h;p++){let _=p/h,g=.017*(1-_*_);p<h?l.push(-g,_,0,g,_,0):l.push(0,1,0)}for(let p=0;p<h-1;p++){let _=p*2;c.push(_,_+1,_+2,_+2,_+1,_+3)}c.push(h*2-2,h*2-1,h*2),o.setAttribute("position",new qt(l,3)),o.setAttribute("normal",new qt(l.map((p,_)=>_%3===1?1:0),3)),o.setIndex(c),o.setAttribute("aO",new si(new Float32Array(n),3)),o.setAttribute("aS",new si(new Float32Array(s),4)),o.instanceCount=r;let u=new ss({roughness:.75,side:We,envMapIntensity:.4}),f=this.gU={uTime:Ie.time,tCell:{value:this.ctex},c1:{value:$i(this.T.grass[0])},c2:{value:$i(this.T.grass[1])},c3:{value:$i(this.T.tuft)},uB:{value:[0,1,2,3].map(()=>new Ae(0,0,0,0))},uGl:{value:this.th==="ember"?.5:.1}};u.onBeforeCompile=p=>{Object.assign(p.uniforms,f),p.vertexShader=p.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 aO; attribute vec4 aS; varying float vT; varying float vR; varying float vH; uniform float uTime; uniform sampler2D tCell; uniform vec4 uB[4]; ${_n}`).replace("#include <beginnormal_vertex>","vec3 objectNormal=normalize(vec3(sin(aS.y)*.35,1.,cos(aS.y)*.35));").replace("#include <begin_vertex>",`float t=position.y; vT=t; vR=aS.z; vH=smoothstep(.48,.78,vn(aO.xz*.42+7.)+(aS.w-.5)*.22); vec2 cl=aO.xz+vec2(${14/2}.,${9/2}); float oc=0.; if(cl.x>0.&&cl.y>0.&&cl.x<${14}.&&cl.y<${9}.) oc=texture2D(tCell,(floor(cl)+.5)/vec2(${14}.,${9}.)).b*smoothstep(.56,.4,max(abs(fract(cl.x)-.5),abs(fract(cl.y)-.5)));
          float hh=.24*aS.x*(1.-oc*.85); vec2 fc=vec2(cos(aS.y),sin(aS.y)); float w=vn(aO.xz*.55+vec2(uTime*.9,uTime*.35))*1.1-.35+sin(uTime*2.6+aS.w*6.3+aO.x)*.10; vec2 lean=vec2(.8,.35)*w+vec2(-fc.y,fc.x)*(aS.z-.3)*.55;
          for(int i=0;i<4;i++){ vec4 b=uB[i]; if(b.w<=0.) continue; vec2 d=aO.xz-b.xy; float l=length(d)+.01; lean+=d/l*exp(-sq((l-b.z)*2.6))*b.w*2.2; }
          vec3 transformed=aO+vec3(fc.x*position.x*(1.+aS.w),t*hh*(1.-min(.6,dot(lean,lean)*.12)*t),fc.y*position.x*(1.+aS.w)); transformed.xz+=lean*t*t*hh;`),p.fragmentShader=p.fragmentShader.replace("#include <common>",`#include <common>
varying float vT,vR,vH; uniform vec3 c1,c2,c3; uniform float uGl;`).replace("#include <color_fragment>","diffuseColor.rgb=mix(c1*.5,mix(mix(c1,c2,.35+.65*vR),c3*(.75+.4*vR),vH),vT);").replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=diffuseColor.rgb*uGl*vT*vT*2.+c3*vH*vT*vT*vT*.22;").replace("#include <normal_fragment_begin>","float faceDirection=1.; vec3 normal=normalize(vNormal); vec3 nonPerturbedNormal=normal;")},u.customProgramCacheKey=()=>"grass";let d=this.add(new fe(o,u),!1);d.receiveShadow=!0,d.frustumCulled=!1}blast(t,e,n=1,s=4,r=.9){(this.bl||(this.bl=[])).push({x:t,z:e,k:n,r:s,dur:r,t:0}),this.bl.length>4&&this.bl.shift()}scatter(t){let e=xp(this.th),n=qs(31),s=new mn,r=(a,o,l=!0)=>{let c=new la(a,this.mat,o.length);o.forEach(([h,u,f,d,p],_)=>{s.position.set(h,p??this.height(h,u),u),s.rotation.set(0,d,0),s.scale.setScalar(f),s.updateMatrix(),c.setMatrixAt(_,s.matrix)}),c.frustumCulled=!1,this.add(c,l)};for(let a of["tree","big","rock"]){let o=t.props.filter(l=>l[2]===a).map(([l,c])=>[Ai(l),Ri(c),(a==="big"?1.05:.95)+n()*.15,n()*6]);if(a!=="big")for(let l=0;l<(a==="tree"?9:8);l++){let c=n()*6.28,h=this.outline(c)*.945,u=Math.cos(c)*h,f=Math.sin(c)*h;this.pd(u,f)>.9&&this.stream(u,f)>.45&&(Math.abs(u)>14/2||Math.abs(f)>9/2)&&(f<3.8||a==="rock")&&o.push([u,f,.5+n()*.35,n()*6])}o.length&&r(e[a],o)}for(let[a,o]of[["s1",34],["s2",54],["s3",46]]){let l=[],c=0;for(;l.length<o&&c++<900;){let h=n()*6.28,u=this.outline(h)*Math.sqrt(n())*.97,f=Math.cos(h)*u,d=Math.sin(h)*u,p=this.pd(f,d);if(p<.52||this.stream(f,d)<.1)continue;let _=Math.abs(((f+14/2)%1+1)%1-.5),g=Math.abs(((d+9/2)%1+1)%1-.5);Math.max(_,g)<.4&&p>.62&&Math.abs(f)<14/2&&Math.abs(d)<9/2||l.push([f,d,.7+n()*.6,n()*6])}r(e[a],l)}}portals(){this.ports=this.sim.paths.map(t=>{let[e,n]=t.pts[0],s=Math.atan2(t.pts[1][0]-e,t.pts[1][1]-n),r=new dn;r.position.set(e-Math.sin(s)*.1,.62,n-Math.cos(s)*.1),r.rotation.y=s*.52;let a=[];for(let c=0;c<11;c++){let h=c/11*6.283;a.push(nt(Lt.oct,{p:[Math.cos(h)*.66,Math.sin(h)*.66,0],r:[c,0,h],s:[.17,.1,.12],c:"#2a1c44",c2:"#6a4ab0",ro:.35,flat:!0}),nt(Lt.oct,{p:[Math.cos(h+.28)*.67,Math.sin(h+.28)*.67,.02],s:.045,c:"#c06aff",g:3,flat:!0}))}let o=new fe(kt(a),this.mat);o.castShadow=!0;let l=new fe(new kn(.64,48),new Me({transparent:!0,side:We,depthWrite:!1,uniforms:{uTime:Ie.time,uO:{value:0}},vertexShader:"varying vec2 vUv; void main(){ vUv=uv*2.-1.; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`varying vec2 vUv; uniform float uTime,uO; ${_n} void main(){ float r=length(vUv),a=atan(vUv.y,vUv.x); float s=fbm(vec2(a*1.27+log(r+.05)*2.4+uTime*.7,r*3.-uTime*.5)); float arms=pow(.5+.5*sin(a*3.+log(r+.03)*5.+uTime*2.5),3.); vec3 c=mix(vec3(.02,.0,.06),vec3(.5,.12,1.),s*r*1.3)+vec3(1.,.45,1.)*arms*r*r*(.6+uO*2.)+vec3(.9,.5,1.)*pow(r,9.)*2.2; gl_FragColor=vec4(c,smoothstep(1.,.92,r)*.97); }`}));return l.renderOrder=3,r.add(o,l),this.g.add(r),this.kill.push(o,l),{g:r,ring:o,disc:l,x:e,z:n,o:0}})}dais(){let[t,e]=this.level.hero;this.hx=Ai(t),this.hz=Ri(e);let n=[ae([{t:"cyl",p:[0,.03,0],r:.6,h:.09,c:this.T.pa,c2:this.T.pb,y0:-.05,y1:.12,e:.04,ro:.6,k:0},{t:"cyl",p:[0,.17,0],r:.46,h:.06,c:this.T.pb,e:.03,ro:.45,k:0},{t:"tor",p:[0,.12,0],r:.53,r2:.014,c:this.T.seam,g:3,k:0}],{n:60,disp:(r,a,o)=>Ne(r*9,a*9,o*9)*.008})];for(let r=0;r<4;r++){let a=r*1.5708+.785;n.push(nt(En(.42,.055,6),{p:[Math.cos(a)*.62,-.02,Math.sin(a)*.62],r:[Math.sin(a)*.35,0,-Math.cos(a)*.35],c:this.T.ra,c2:this.T.seam,g:.3,g2:2.6,ro:.12}))}this.add(new fe(kt(n),this.mat)).position.set(this.hx,0,this.hz)}motes(){let t=qs(9),e=170,n=new Float32Array(e*3),s=new Float32Array(e*4);for(let o=0;o<e;o++)n.set([(t()-.5)*19,t()*3.4+.1,(t()-.5)*13],o*3),s.set([t()*6.28,t(),t(),.5+t()],o*4);let r=new Re;r.setAttribute("position",new De(n,3)),r.setAttribute("aS",new De(s,4)),this.mU={uTime:Ie.time,c:{value:$i(this.T.fly,3)},uF:{value:this.T.fall},uPx:{value:1}};let a=this.add(new ca(r,new Me({transparent:!0,depthWrite:!1,blending:Ye,uniforms:this.mU,vertexShader:"attribute vec4 aS; varying float vA; uniform float uTime,uF,uPx; void main(){ vec3 p=position; float t=uTime*(.25+aS.y*.35); if(uF==0.){ p+=vec3(sin(t*1.3+aS.x)*1.1,sin(t*1.9+aS.x*2.)*.45,cos(t+aS.x)*1.1); vA=pow(.5+.5*sin(uTime*(1.+aS.z*2.)+aS.x*3.),3.); } else { p.y=mod(p.y*1.5-uF*uTime*(.35+aS.y*.5),5.)-.1; p.x+=sin(t+aS.x)*.8; p.z+=cos(t*.8+aS.x)*.6; vA=smoothstep(-.1,.4,p.y)*smoothstep(5.,3.4,p.y)*.75; } vec4 v=modelViewMatrix*vec4(p,1.); gl_PointSize=(uF==0.?92.:58.)*aS.w*uPx*18./-v.z*.2; gl_Position=projectionMatrix*v; }",fragmentShader:"varying float vA; uniform vec3 c; void main(){ float d=length(gl_PointCoord-.5)*2.; float a=exp(-d*d*7.)*vA; gl_FragColor=vec4(c*a,a); }"})),!1);a.frustumCulled=!1}update(t,e){for(let s of this.far)s.position.y=s.userData.y+Math.sin(e*.35+s.userData.p)*.35,s.rotation.y+=t*.02;for(let s of this.ports)s.ring.rotation.z+=t*(.25+s.o*2),s.o=Math.max(0,s.o-t*1.5),s.disc.material.uniforms.uO.value=s.o,s.g.position.y=.66+Math.sin(e*1.4)*.03,s.g.scale.setScalar(1+s.o*.12);this.U.uPulse.value=Math.max(0,this.U.uPulse.value-t*1.4),this.mU.uPx.value=this.stage.r.getPixelRatio()*this.stage.h/900;let n=this.gU.uB.value;for(let s=0;s<4;s++){let r=this.bl?.[s];if(!r){n[s].w=0;continue}r.t+=t;let a=r.t/r.dur;n[s].set(r.x,r.z,a*r.r,Math.max(0,1-a)*r.k)}this.bl&&(this.bl=this.bl.filter(s=>s.t<s.dur))}dispose(){this.stage.scene.remove(this.g);for(let t of this.kill)Object.values(Ec).some(e=>Object.values(e).includes(t.geometry))||t.geometry.dispose(),t.material.dispose();this.ptex.dispose(),this.ctex.dispose()}};var Zn=Math.PI*2,Za={},Ct=(i,t)=>Za[i]||(Za[i]=t()),bt=(i,t,e,n)=>{let s=new fe(i,t);return s.castShadow=!0,s.receiveShadow=!0,e&&s.position.set(...e),n?.add(s),s},xe=(i,t)=>{let e=new dn;return t&&e.position.set(...t),i?.add(e),e},An=(i,t)=>Array.from({length:i},(e,n)=>t(n/i*Zn,n)),a1=()=>Ct("heroEye",()=>kt([nt(Lt.sph,{s:[.066,.086,.04],c:"#1a0f2c",ro:.08}),nt(Lt.sph,{p:[0,-.03,.02],s:[.044,.04,.026],c:"#7a3a8a",ro:.1,g:.35}),nt(Lt.sphL,{p:[-.02,.034,.034],s:[.024,.028,.012],c:"#fff",g:1.4}),nt(Lt.sphL,{p:[.024,-.026,.036],s:.011,c:"#fff",g:1.2})])),us=(i,t=.06,e=.08,n=0)=>kt([nt(Lt.sph,{s:[t,e,t*.5],r:[0,0,n],c:"#fffbe0",g:1.5}),nt(Lt.sph,{p:[0,-e*.08,t*.34],s:[t*.42,e*.55,t*.25],c:"#1a0a28",ro:.1}),nt(Lt.sphL,{p:[-t*.18,e*.24,t*.56],s:t*.17,c:"#fff",g:1.5})]),Un=(i,t,e,n,s,r,a=.25)=>{let o=xe(i,[0,s,r]);for(let l of[-1,1]){let c=bt(e,t,[l*n,0,0],o);c.rotation.y=l*a,c.scale.x=l,c.castShadow=!1}return o},Pc=class{constructor(){let t=this.g=new dn,e=this.body=xe(t,[0,0,0]);this.mat=Pi({rim:"#ffd0e8",rimK:.35,glow:1,sss:.1});let n=(r,a,o)=>-Math.pow(Math.abs(Math.cos(Math.atan2(o,r)*5)),.6)*.02*Math.max(0,1-Math.abs(a-.5)*1.5)+.01;bt(Ct("heroBody",()=>ae([{t:"ell",p:[0,.5,0],r:[.43,.42,.41],c:"#fff6f2",c2:"#f0409a",y0:.48,y1:.97,ro:.32,g:.55,g2:.12,k:.1},{t:"cap",a:[0,.16,0],b:[0,.05,0],r1:.16,r2:.06,c:"#fff4ea",g:.6,k:.14,ro:.35},{t:"ell",p:[.15,.075,.08],r:[.1,.075,.13],c:"#ffe2d4",m:1,k:.03,g:.3},{t:"tor",p:[0,.89,0],r:.1,r2:.035,c:"#a02a8a",k:.06}],{n:64,disp:n})),this.mat,null,e),bt(Ct("blush",()=>kt([-1,1].map(r=>nt(Lt.sph,{p:[r*.275,.44,.285],r:[0,r*.75,0],s:[.062,.036,.016],c:"#ff5a8a",g:.5})))),this.mat,null,e),this.eyes=Un(e,this.mat,a1(),.145,.545,.375,.34);let s=r=>Ct("mouth"+r,()=>kt([nt(new $n(.045,.013,8,16,Math.PI),{r:[0,0,r?0:Math.PI],c:"#8a1f4a",ro:.3})]));this.smile=bt(s(0),this.mat,[0,.45,.405],e),this.sad=bt(s(1),this.mat,[0,.415,.402],e),this.open=bt(Ct("mOpen",()=>kt([nt(Lt.sph,{s:[.052,.062,.022],c:"#7a1440",ro:.3}),nt(Lt.sph,{p:[0,-.026,.012],s:[.034,.026,.014],c:"#ff7a9a"})])),this.mat,[0,.43,.402],e),this.arms=[-1,1].map(r=>{let a=xe(e,[r*.4,.42,.06]);return bt(Ct("arm",()=>ae([{t:"cap",a:[0,0,0],b:[.12,-.05,.03],r1:.05,r2:.066,c:"#ffd8d0",g:.25,ro:.35}],{n:20})),this.mat,null,a).scale.x=r,a}),this.leaves=xe(e,[0,.9,0]),this.lf=An(6,(r,a)=>{let o=xe(this.leaves);o.rotation.y=r;let l=bt(Ct("hl"+a%2,()=>Ge({len:a%2?.46:.58,w:.12,bend:.75,fold:.35,c:"#0f8a5a",c2:"#b4ff74",vein:1.3,g:.22,wave:.18,prof:c=>Math.pow(Math.sin(Math.PI*Math.pow(c,.62)),.75)*(.35+.65*c)+.12*(1-c)})),this.mat,null,o);return l.rotation.x=a%2?.62:.2,l}),this.wick=xe(e,[0,1.22,0]),this.core=bt(Lt.sph,ci("#ffd070",1.7),null,this.wick),this.core.scale.setScalar(.052),this.core.castShadow=!1,this.halo=bt(Lt.sph,Yi("#ffb050",.45),null,this.wick),this.halo.scale.setScalar(.12),this.halo.castShadow=!1,this.orbit=xe(t,[0,.62,0]),this.rings=[0,1].map(r=>{let a=bt(new $n(.72+r*.09,.006,6,80),ci(r?"#ff9ad0":"#ffd070",1.8),null,this.orbit);return a.castShadow=!1,a.rotation.x=1.35+r*.35,a}),this.light=new Ns("#ffb860",5,6.5,1.6),this.light.position.set(0,2.1,.5),t.add(this.light),this.hp=1,this.hurt=0,this.joy=0,this.bl=2,this.look={x:0,y:0},this.pulse=0}update(t,e){this.hurt=Math.max(0,this.hurt-t*1.4),this.joy=Math.max(0,this.joy-t),this.pulse=Math.max(0,this.pulse-t*2.5),this.bl-=t,this.bl<-.12&&(this.bl=1.6+Math.random()*3);let n=this.joy>0?Math.abs(Math.sin(e*9)):0,s=Math.sin(e*2.1)*.018,r=this.hurt;this.body.position.y=n*.2,this.body.scale.set(1+s-n*.06+r*Math.sin(e*40)*.08,1-s*1.4+n*.1-r*.12,1+s-n*.06),this.body.rotation.z=Math.sin(e*1.05)*.035+r*Math.sin(e*34)*.14,this.body.rotation.y+=(this.look.x*.75-this.body.rotation.y)*Math.min(1,t*5),this.body.rotation.x=this.look.y*.12,this.lf.forEach((l,c)=>{l.rotation.z=Math.sin(e*1.7+c)*.07+r*Math.sin(e*30+c)*.2,l.rotation.x=(c%2?.62:.2)+Math.sin(e*1.3+c*2)*.05+(1-this.hp)*.55-n*.15}),this.eyes.scale.y=r>.2?.25:this.bl<0?.08:1,this.eyes.position.x=this.look.x*.03,this.eyes.position.y=.545+this.look.y*-.02;let a=this.hp<.45;this.open.visible=r>.2||this.joy>0,this.smile.visible=!this.open.visible&&!a,this.sad.visible=!this.open.visible&&a,this.arms.forEach((l,c)=>{let h=c?1:-1;l.rotation.z=h*(Math.sin(e*2.1+c)*.1+(this.joy>0?1.1+Math.sin(e*18)*.3:a?-.35:0))});let o=(.35+.65*this.hp)*(1+Math.sin(e*3.1)*.06+(a?Ne(e*6,0,0)*.35:0))+this.pulse;this.light.intensity=6.5*o,this.core.scale.setScalar(.046+.016*o),this.halo.scale.setScalar(.17+.09*o),this.mat.userData.u.uGlow.value=.06+.22*o,this.mat.userData.u.uFlash.value=r*.7,this.orbit.rotation.y=e*.5,this.rings.forEach((l,c)=>{l.rotation.z=e*(c?-.4:.3),l.material.opacity=.25+.5*this.hp}),this.wick.position.y=1.2+Math.sin(e*2.4)*.03}},o1=(i,t)=>Ct("base"+i+t,()=>{let e=[Ct("baseRock",()=>ae([{t:"cyl",p:[0,.03,0],r:.4,h:.08,taper:-.4,c:"#5a4a86",c2:"#8f7fc0",y0:-.03,y1:.12,e:.035,ro:.55,k:0},{t:"cyl",p:[0,.11,0],r:.3,h:.035,c:"#3f7a52",e:.03,ro:.9,k:.02}],{n:44,disp:(n,s,r)=>Ne(n*11,s*11,r*11)*.008-Math.pow(Math.abs(Math.cos(Math.atan2(r,n)*4)),40)*-.014})),nt(new $n(.335,.011,8,56),{p:[0,.108,0],r:[Math.PI/2,0,0],c:i,g:2.4})];for(let n=0;n<=t;n++){let s=Math.PI/2+(n-t/2)*.42;e.push(nt(Lt.oct,{p:[Math.cos(s)*.415,.05,Math.sin(s)*.415],s:[.036,.05,.03],c:i,g:2.8,flat:!0}))}return t>1&&e.push(...An(6,n=>nt(En(.17,.026),{p:[Math.cos(n+.5)*.4,.02,Math.sin(n+.5)*.4],r:[Math.sin(n+.5)*.5,0,-Math.cos(n+.5)*.5],c:"#4a3a86",c2:i,g:.2,g2:2,ro:.15}))),kt(e)}),Vr="#1f8a5c",Pu="#5fce7a",l1={bow(i,t){i.head=xe(i.g,[0,.52,0]),bt(Ct("bowStem",()=>kt([en([[0,.1,0],[.05,.25,.02],[-.03,.38,0],[0,.52,0]],.06,.042,{c:Vr,c2:Pu}),...An(4,e=>nt(Ge({len:.24,w:.07,bend:.9,c:"#137050",c2:"#8ae86a",vein:.5}),{p:[0,.12,0],r:[.9,e,0]}))])),i.mat,null,i.g),bt(Ct("bowHead",()=>ae([{t:"ell",p:[0,.03,.02],r:[.12,.1,.19],c:"#2a9a5c",c2:"#c8ff7a",y0:-.05,y1:.14,k:.06,ro:.4},{t:"cap",a:[0,.03,.12],b:[0,.035,.27],r1:.05,r2:.058,c:"#8ae05a",k:.05},{t:"cap",a:[0,.035,.24],b:[0,.035,.36],r1:.036,op:"-",k:.01}],{n:36})),i.mat,null,i.head),Un(i.head,i.mat,Ct("tEye",()=>kt([nt(Lt.sph,{s:[.026,.034,.02],c:"#12241c",ro:.1}),nt(Lt.sphL,{p:[-.008,.013,.015],s:.009,c:"#fff",g:1.5})])),.058,.105,.125,.3),i.limbs=[-1,1].map(e=>{let n=xe(i.head,[e*.05,.03,.08]),s=1+(t>0)+(t>1);for(let r=0;r<s;r++)bt(Ct("limb"+r,()=>Ge({len:.52-r*.09,w:.085,bend:-.55,fold:.5,c:"#118a58",c2:"#c4ff6a",vein:1.6,g:.25})),i.mat,[0,r*.055,-r*.04],n).rotation.set(0,0,-e*(1.42-r*.24));return n}),i.str=bt(new Yn(.0055,.0055,1,5).rotateZ(Math.PI/2),ci("#d8ff9a",2.4),[0,.04,-.07],i.head),i.str.scale.x=.9,i.str.castShadow=!1,i.ar=bt(Ct("arrow",()=>kt([nt(Lt.cone6,{p:[0,0,.14],r:[Math.PI/2,0,0],s:[.032,.1,.032],c:"#eaffb0",g:3}),nt(Lt.cyl,{r:[Math.PI/2,0,0],s:[.01,.26,.01],c:"#b8ff6a",g:1.8})])),i.mat,[0,.045,.12],i.head),i.muz=[0,.56,.3],i.up=(e,n,s)=>{i.turn(i.head,s.aim,e*12),i.kick*=Math.exp(-e*9),i.limbs.forEach((r,a)=>r.rotation.y=(a?1:-1)*(.12-i.kick*.5+Math.sin(n*2)*.02)),i.str.position.z=-.07+i.kick*.14,i.ar.visible=i.kick<.25,i.head.position.z=-i.kick*.03,i.head.rotation.x=Math.sin(n*1.6)*.03}},bell(i,t){bt(Ct("bellStem",()=>kt([en([[.16,.1,-.05],[.24,.4,-.05],[.18,.78,-.02],[0,.93,0],[-.12,.84,.01]],.05,.022,{c:"#1a6a7a",c2:"#6ad0c0",seg:30}),nt(Ge({len:.3,w:.08,bend:.8,c:"#1a6a7a",c2:"#a0fff0",vein:.8}),{p:[.22,.3,-.05],r:[.6,1.9,0]}),nt(Ge({len:.26,w:.07,bend:.9,c:"#1a6a7a",c2:"#a0fff0",vein:.8}),{p:[.2,.18,-.05],r:[.8,-2.2,0]})])),i.mat,null,i.g);let e=[[.012,0],[.05,-.012],[.085,-.05],[.1,-.12],[.105,-.19],[.13,-.25],[.175,-.29],[.165,-.292],[.12,-.245],[.092,-.18],[.08,-.06],[.01,-.02]].map(s=>new et(...s)),n=Ct("bellG",()=>{let s=new Gi(e,40),r=s.attributes.position;for(let a=0;a<r.count;a++){let o=r.getY(a),l=Math.atan2(r.getZ(a),r.getX(a)),c=1+Math.cos(l*6)*.14*Math.max(0,(-o-.16)/.13);r.setX(a,r.getX(a)*c),r.setZ(a,r.getZ(a)*c),r.setY(a,o-Math.cos(l*6)*.03*Math.max(0,(-o-.2)/.1))}return s.computeVertexNormals(),kt([nt(s,{c:"#d8fbff",c2:"#2f7ae0",g:.9,g2:.15,ro:.18}),nt(Lt.sph,{p:[0,-.25,0],s:.042,c:"#f0ffff",g:3}),nt(Lt.cyl,{p:[0,-.14,0],s:[.006,.2,.006],c:"#9ff"})])});i.bells=[[-.12,.84,.01,1.35],...t>0?[[.1,.9,.06,.72]]:[],...t>1?[[.2,.72,.1,.62],[.02,.93,-.12,.6]]:[]].map(([s,r,a,o])=>{let l=xe(i.g,[s,r,a]);return bt(n,i.mat,null,l),l.scale.setScalar(o),l}),bt(Ct("bellIce",()=>kt(An(5,(s,r)=>nt(En(.16+r%2*.09,.035),{p:[Math.cos(s)*.24,.1,Math.sin(s)*.24],r:[Math.sin(s)*.4,0,-Math.cos(s)*.4],c:"#2f7ad8",c2:"#d8fcff",g:.2,g2:1.2,ro:.08})))),i.mat,null,i.g),i.muz=[0,.5,0],i.up=(s,r)=>{i.kick*=Math.exp(-s*2.2),i.bells.forEach((a,o)=>{a.rotation.z=Math.sin(r*9+o)*i.kick*.55+Math.sin(r*1.4+o*2)*.07,a.rotation.x=Math.cos(r*7+o)*i.kick*.25})}},shroom(i,t){bt(Ct("shStem"+t,()=>ae([{t:"cap",a:[0,.1,0],b:[0,.42,0],r1:.15,r2:.09,c:"#c8b4f0",c2:"#efe6ff",y0:.1,y1:.4,k:.05,ro:.5},{t:"tor",p:[0,.4,0],r:.12,r2:.025,c:"#efe6ff",k:.04},...t>0?[{t:"cap",a:[.24,.1,.12],b:[.27,.24,.13],r1:.035,r2:.025,c:"#e0d2ff",k:0},{t:"ell",p:[.27,.26,.13],r:[.09,.06,.09],c:"#6a3ae0",c2:"#c09aff",y0:.24,y1:.32,g2:.6,k:.01}]:[],...t>1?[{t:"cap",a:[-.24,.1,.1],b:[-.28,.3,.1],r1:.04,r2:.028,c:"#e0d2ff",k:0},{t:"ell",p:[-.28,.32,.1],r:[.105,.07,.105],c:"#6a3ae0",c2:"#c09aff",y0:.3,y1:.39,g2:.6,k:.01}]:[]],{n:42})),i.mat,null,i.g),Un(i.g,i.mat,Ct("shEye",()=>kt([nt(Lt.sph,{s:[.022,.032,.014],c:"#241440",ro:.1}),nt(Lt.sphL,{p:[-.007,.012,.011],s:.008,c:"#fff",g:1.5})])),.05,.27,.12,.35),i.cap=xe(i.g,[0,.42,0]),bt(Ct("shCap",()=>{let e=[[0,.24,.02,.055],[.16,.17,.13,.05],[-.18,.16,.12,.055],[.03,.14,.25,.045],[-.14,.18,-.16,.05],[.2,.14,-.12,.055],[.29,.06,.08,.035],[-.29,.06,-.02,.04]];return kt([ae([{t:"ell",p:[0,.02,0],r:[.36,.235,.36],c:"#4a1fb8",c2:"#a070ff",y0:0,y1:.25,ro:.28,k:.05},{t:"ell",p:[0,-.12,0],r:[.38,.14,.38],op:"-",k:.04}],{n:54}),...e.map(([n,s,r,a])=>nt(Lt.sph,{p:[n,s,r],s:a,c:"#d8c4ff",g:1.7,ro:.2})),nt(new $n(.315,.012,8,48),{p:[0,.012,0],r:[Math.PI/2,0,0],c:"#b68cff",g:2.2})])}),i.mat,null,i.cap),i.coil=xe(i.cap,[0,.27,0]),bt(Ct("coil",()=>kt([nt(Lt.cyl,{p:[0,.05,0],s:[.022,.18,.022],c:"#ffcf8a",me:.9,ro:.25}),...[0,1,2].map(e=>nt(new $n(.052-e*.012,.01,8,24),{p:[0,.02+e*.045,0],r:[Math.PI/2,0,0],c:"#ffb86a",me:.95,ro:.2}))])),i.mat,null,i.coil),i.orb=bt(Lt.sph,ci("#c8a0ff",3.4),[0,.2,0],i.coil),i.orb.scale.setScalar(.05),i.orb.castShadow=!1,i.orb2=bt(Lt.sph,Yi("#8a5aff",1.2),[0,.2,0],i.coil),i.orb2.castShadow=!1,i.muz=[0,.95,0],i.up=(e,n,s)=>{i.kick*=Math.exp(-e*6);let r=s.cd!==void 0?1-Math.min(1,Math.max(0,s.cd)):.5;i.cap.scale.set(1+i.kick*.14+Math.sin(n*2.3)*.012,1-i.kick*.2,1+i.kick*.14),i.orb.scale.setScalar(.03+r*.035+Math.random()*.008),i.orb2.scale.setScalar(.11+r*.06+i.kick*.1)}},dande(i,t){bt(Ct("dStem",()=>kt([en([[0,.1,0],[.04,.3,.02],[-.02,.5,0],[0,.72,0]],.036,.024,{c:Vr,c2:"#c8f08a"}),...An(7,(n,s)=>nt(Ge({len:.34,w:.07,bend:.75,wave:.7,c:"#157a4a",c2:"#a8f070",vein:.6}),{p:[0,.11,0],r:[1+s%2*.2,n,0]}))])),i.mat,null,i.g),i.puff=xe(i.g,[0,.8,0]);let e=Ct("puff"+t,()=>{let n=[70,100,140][t],s=[nt(Lt.sph,{s:.055,c:"#c89a4a",c2:"#ffe0a0",g:.8})],r=[.21,.235,.27][t];for(let a=0;a<n;a++){let o=1-2*(a+.5)/n,l=Math.sqrt(1-o*o),c=a*2.39996,h=new D(Math.cos(c)*l,o,Math.sin(c)*l),u=new In().setFromQuaternion(new Cn().setFromUnitVectors(new D(0,1,0),h));s.push(nt(new Yn(.0022,.0022,r,3),{p:h.clone().multiplyScalar(r/2).toArray(),r:[u.x,u.y,u.z],c:"#fff0c0",g:.5}),nt(new is(.026,.024,6,1,!0),{p:h.clone().multiplyScalar(r).toArray(),r:[u.x+Math.PI*0,u.y,u.z],c:"#fff6d8",g:1.15}))}return kt(s)});bt(e,i.mat,null,i.puff),i.halo=bt(Lt.sph,Yi("#ffdf90",.35),null,i.puff),i.halo.scale.setScalar(.3),i.halo.castShadow=!1,i.grow=1,i.muz=[0,.85,0],t>0&&bt(Ct("dBud"+t,()=>kt([[.2,.36,.1],...t>1?[[-.2,.44,.06]]:[]].map(([n,s,r])=>[en([[0,.1,0],[n*.7,.24,r],[n,s,r]],.018,.013,{c:Vr,c2:Pu}),...An(9,a=>nt(Ge({len:.1,w:.022,bend:.4,c:"#ffb020",c2:"#fff08a",g:.6}),{p:[n,s,r],r:[.8,a,0]})),nt(Lt.sphL,{p:[n,s+.015,r],s:.035,c:"#ffd040",g:.9})]).flat())),i.mat,null,i.g),i.up=(n,s)=>{i.grow=Math.min(1,i.grow+n*.75),i.kick>.9&&(i.grow=.45,i.kick=0);let r=i.grow,a=1-Math.pow(1-r,3);i.puff.scale.setScalar(a),i.puff.rotation.y=s*.25,i.puff.position.x=Math.sin(s*1.1)*.03,i.puff.rotation.z=Math.sin(s*1.1)*.08}},pumpkin(i,t){i.head=xe(i.g,[0,.12,0]),i.sq=xe(i.head),bt(Ct("pkBody",()=>{let n=(a,o,l)=>{let c=Math.atan2(l,a);return Math.pow(Math.abs(Math.sin(c*4.5)),.7)*-.032+.02},s=[{t:"ell",p:[0,.25,0],r:[.355,.265,.335],c:"#e85a14",c2:"#ffb03a",y0:.02,y1:.5,ro:.35,k:.05}],r=a=>s.push({k:.012,op:"-",c:"#fff09a",g:3.2,...a,paint:1,sharp:3});for(let a of[-1,1])r({t:"box",p:[a*.12,.31,.32],r:[.05,.034,.13],rot:[0,a*.3,a*-.4],e:.02});r({t:"box",p:[0,.17,.32],r:[.135,.028,.14],e:.02});for(let a of[-1,0,1])r({t:"box",p:[a*.08,.145,.31],r:[.018,.034,.14],e:.01});return ae(s,{n:60,disp:(a,o,l)=>l>.2&&Math.abs(a)<.2?n(a,o,l)*.4:n(a,o,l)})}),i.mat,null,i.sq),bt(Ct("pkIn",()=>kt([nt(Lt.sph,{p:[0,.23,0],s:[.24,.17,.245],c:"#ffb52a",g:2.6})])),i.mat,null,i.sq),i.brl=xe(i.sq,[0,.42,-.02]),bt(Ct("pkBar"+t,()=>ae([{t:"cyl",p:[0,.12,0],r:.115,h:.16,taper:.12,c:"#2a7a44",c2:"#7ad05a",y0:0,y1:.26,e:.03,ro:.45,k:.02},{t:"tor",p:[0,.27,0],r:.125,r2:.03,c:"#c8ff8a",k:.02,g:.15},{t:"cyl",p:[0,.24,0],r:.085,h:.12,op:"-",k:.01},...t>0?[{t:"tor",p:[0,.1,0],r:.112,r2:.02,c:"#ffb84a",me:.8,ro:.25,k:0}]:[],...t>1?[{t:"tor",p:[0,.18,0],r:.122,r2:.02,c:"#ffb84a",me:.8,ro:.25,k:0}]:[]],{n:44})),i.mat,null,i.brl),i.brl.rotation.x=.55;let e=bt(Lt.sph,ci("#ff8a2a",2.2),[0,.2,0],i.brl);e.scale.set(.08,.03,.08),e.castShadow=!1,bt(Ct("pkVine",()=>kt([en([[.2,.46,-.1],[.36,.42,-.16],[.42,.24,-.1],[.36,.04,-.02],[.42,-.02,.12]],.02,.01,{c:Vr,c2:Pu}),nt(Ge({len:.24,w:.11,bend:.5,wave:.4,c:"#1a7a44",c2:"#a0f060",vein:.5}),{p:[.14,.46,-.12],r:[.9,2,0]}),nt(Ge({len:.2,w:.09,bend:.6,wave:.4,c:"#1a7a44",c2:"#a0f060",vein:.5}),{p:[-.12,.47,-.13],r:[.95,-2.3,0]})])),i.mat,null,i.sq),i.muz=[0,.95,.15],i.up=(n,s,r)=>{i.turn(i.head,r.aim,n*7),i.kick*=Math.exp(-n*5);let a=Math.sin(s*18)*i.kick*.1;i.sq.scale.set(1+i.kick*.16+a+Math.sin(s*2.6)*.012,1-i.kick*.26-a,1+i.kick*.16+a),i.mat.userData.u.uGlow.value=.75+Math.sin(s*7)*.08+Ne(s*5,i.seed,0)*.15+i.kick*.6,i.fx&&Math.random()<n*3&&i.fx.smoke(i.x,1,i.z,"#6a5a80",.13)}},prism(i,t){bt(Ct("prStem",()=>kt([en([[0,.1,0],[-.05,.25,0],[.03,.38,0],[0,.5,0]],.05,.034,{c:"#7a2a7a",c2:"#ffa0e0"}),...An(5,s=>nt(Ge({len:.28,w:.055,bend:.85,c:"#6a2470",c2:"#ff9ae8",vein:1.1}),{p:[0,.11,0],r:[.95,s,0]}))])),i.mat,null,i.g),i.head=xe(i.g,[0,.68,0]);let e=["#ff5ac8","#a86aff","#5ab4ff","#5affd0","#ffe06a","#ff8a6a"];i.pet=xe(i.head);let n=[6,6,8][t];i.ps=An(n,(s,r)=>{let a=xe(i.pet);return a.rotation.y=s,bt(Ct("pet"+r%6,()=>nt(En(.36,.062,4,.55),{c:e[r%6],c2:e[(r+1)%6],g:.5,g2:1.3,ro:.04})),i.mat,null,a)}),t>0&&(i.pet2=xe(i.head),i.ps2=An(5,(s,r)=>{let a=xe(i.pet2);return a.rotation.y=s,bt(Ct("petb"+r%6,()=>nt(En(.22,.042,4,.55),{c:e[(r+3)%6],c2:e[(r+4)%6],g:.5,g2:1.5,ro:.04})),i.mat,null,a)})),i.core=bt(new Sa(.085,0),ci("#ffd8f8",2.6),null,i.head),i.core.castShadow=!1,i.halo=bt(Lt.sph,Yi("#ff6ad8",.9),null,i.head),i.halo.castShadow=!1,t>1&&(i.rg=bt(new $n(.36,.008,6,64),ci("#ff9ae8",2),null,i.head),i.rg.castShadow=!1),i.muz=[0,.72,0],i.open=0,i.up=(s,r,a)=>{let o=a.target?1:0,l=a.ramp||0;i.open+=((o?.55+l*.45:0)-i.open)*Math.min(1,s*5),i.sp=(i.sp||0)+s*(.5+i.open*9),i.pet.rotation.y=i.sp,i.ps.forEach(c=>c.rotation.x=.42+i.open*.85),i.pet2&&(i.pet2.rotation.y=-i.sp*1.4,i.ps2.forEach(c=>c.rotation.x=.2+i.open*.5)),i.core.rotation.set(r,r*1.3,0),i.core.scale.setScalar(1+i.open*.5+(o?Math.random()*.2:0)),i.halo.scale.setScalar(.2+i.open*.14),i.head.position.y=.68+Math.sin(r*1.8)*.025,i.rg&&i.rg.rotation.set(1.2+Math.sin(r)*.3,r,0)}},star(i,t){bt(Ct("stStem",()=>kt([en([[0,.1,0],[.06,.32,.03],[-.05,.56,0],[0,.82,0]],.062,.036,{c:"#24408a",c2:"#8ac0ff"}),...An(3,n=>nt(Ge({len:.36,w:.08,bend:.7,c:"#1f3c8a",c2:"#a0d8ff",vein:1}),{p:[.02,.2+n*.05,0],r:[.7,n,0]}))])),i.mat,null,i.g),i.head=xe(i.g,[0,.86,0]),bt(Ct("stPet"+t,()=>kt([...An(5,n=>nt(Ge({len:.4,w:.15,bend:.32,fold:.6,c:"#2a4ad0",c2:"#d8ecff",vein:1.5,g:.3,prof:s=>Math.pow(1-s,.8)*(.55+s)}),{r:[1.02,n,0]})),...t>0?An(5,n=>nt(Ge({len:.26,w:.1,bend:.3,fold:.6,c:"#5a3ad8",c2:"#f0e0ff",vein:1.5,g:.4,prof:s=>Math.pow(1-s,.8)*(.55+s)}),{p:[0,.03,0],r:[.72,n+.63,0]})):[],nt(Lt.sph,{s:[.09,.05,.09],c:"#1c2a7a",ro:.2})])),i.mat,null,i.head),i.star=xe(i.head,[0,.26,0]);let e=Ct("starG",()=>{let n=new Er;for(let s=0;s<10;s++){let r=s/10*Zn+Math.PI/2,a=s%2?.05:.115;n[s?"lineTo":"moveTo"](Math.cos(r)*a,Math.sin(r)*a)}return new ba(n,{depth:.03,bevelEnabled:!0,bevelSize:.012,bevelThickness:.02,bevelSegments:2}).translate(0,0,-.015)});i.sm=bt(kt([nt(e,{c:"#fff4c0",g:2,ro:.2})]),i.mat,null,i.star),i.rs=[0,1,2].slice(0,1+t+(t?0:1)).map(n=>bt(Ct("stR"+n,()=>kt([nt(new $n(.2+n*.055,.0095,8,64),{c:"#ffd890",me:1,ro:.18,g:.15}),nt(Lt.sph,{p:[.2+n*.055,0,0],s:.022,c:"#a0d0ff",g:2.8})])),i.mat,null,i.star)),i.halo=bt(Lt.sph,Yi("#6a9aff",.8),null,i.star),i.halo.scale.setScalar(.17),i.halo.castShadow=!1,i.muz=[0,1.15,0],i.up=(n,s)=>{i.kick*=Math.exp(-n*2.4),i.sp=(i.sp||0)+n*(.8+i.kick*14),i.sm.rotation.y=i.sp,i.rs.forEach((r,a)=>r.rotation.set(i.sp*(.6+a*.2)+a,i.sp*(.8-a*.25),a)),i.star.position.y=.26+Math.sin(s*1.7)*.03+i.kick*.12,i.halo.scale.setScalar(.27+i.kick*.22),i.head.rotation.y=s*.15}},hive(i,t){bt(Ct("hvPost",()=>kt([en([[-.2,.08,0],[-.25,.45,0],[-.16,.86,0],[.02,.95,0]],.055,.03,{c:"#6a4668",c2:"#a87a90",seg:26,ro:.8}),nt(Ge({len:.22,w:.07,bend:.8,c:Vr,c2:"#b8ff7a",vein:.6}),{p:[-.17,.85,0],r:[.4,2.5,0]}),nt(Ge({len:.2,w:.06,bend:.8,c:Vr,c2:"#b8ff7a",vein:.6}),{p:[-.24,.5,0],r:[.8,-1.2,0]})])),i.mat,null,i.g),i.hv=xe(i.g,[.03,.95,0]),bt(Ct("hive"+t,()=>{let n=[];for(let s=0;s<5;s++){let r=-.12-s*.092,a=[.1,.165,.195,.17,.1][s];n.push({t:"ell",p:[0,r,0],r:[a,.062,a],c:s%2?"#e08a1a":"#ffbe3a",ro:.4,k:.018,g:.25})}n.push({t:"cap",a:[0,0,0],b:[0,-.1,0],r1:.014,c:"#8a5a6a",k:.03});for(let[s,r]of[[0,-.3],[2.1,-.24],[4.2,-.36]])n.push({t:"sph",p:[Math.sin(s)*.19,r,Math.cos(s)*.19],r:.052,op:"-",k:.012,paint:1,c:"#fff2a0",g:3});return ae(n,{n:44})}),i.mat,null,i.hv),bt(Lt.sphL,ci("#ffd040",1.4),[0,-.3,0],i.hv).scale.setScalar(.14),i.halo=bt(Lt.sph,Yi("#ffc040",.5),[0,-.3,0],i.hv),i.halo.castShadow=!1;let e=Ct("bee",()=>kt([nt(Lt.sphL,{s:[.02,.018,.028],c:"#3a2440"}),nt(Lt.sphL,{p:[0,0,-.026],s:.021,c:"#fff08a",g:4}),nt(Lt.sphL,{p:[.02,.016,0],s:[.022,.004,.012],c:"#dff",g:.8}),nt(Lt.sphL,{p:[-.02,.016,0],s:[.022,.004,.012],c:"#dff",g:.8})]));i.bees=Array.from({length:4+t*3},()=>{let n=bt(e,i.mat,null,i.g);return n.castShadow=!1,n.userData={a:Math.random()*6.28,r:.24+Math.random()*.2,s:1.4+Math.random()*1.6,y:.5+Math.random()*.4},n}),i.muz=[0,.7,0],i.up=(n,s)=>{i.kick*=Math.exp(-n*3),i.hv.rotation.z=Math.sin(s*1.3)*.05+Math.sin(s*14)*i.kick*.2,i.hv.scale.setScalar(1+i.kick*.12),i.halo.scale.setScalar(.26+Math.sin(s*2.4)*.03+i.kick*.15),i.bees.forEach(r=>{let a=r.userData,o=a.a+s*a.s;r.position.set(Math.cos(o)*a.r,a.y+Math.sin(o*1.7)*.12,Math.sin(o)*a.r),r.rotation.y=-o})}}},Wr=class{constructor(t,e){this.d=t,this.fx=e,this.kind=t.kind,this.root=new dn,this.root.position.set(t.x,0,t.z),this.x=t.x,this.z=t.z,this.seed=Math.random()*99,this.make(t.lv)}make(t){this.g&&this.root.remove(this.g),this.mat?.dispose(),this.g=xe(this.root),this.kick=0,this.lv=t;let e=be[this.kind].color;this.mat=Pi({rim:e,rimK:.28,glow:.62,sss:.05,dis:e}),bt(o1(e,t),this.mat,null,this.g),l1[this.kind](this,t),this.sc=[1,1.1,1.22][t],this.pop=0,this.sil=0}turn(t,e,n){if(!e&&e!==0)return;let s=((e-t.rotation.y)%Zn+Zn*1.5)%Zn-Math.PI;t.rotation.y+=s*Math.min(1,n)}update(t,e){this.pop=Math.min(1,this.pop+t*2.4);let n=this.pop,s=n>=1?1:1+Math.pow(2,-9*n)*Math.sin((n*9-.75)*Zn/3)*-1;this.g.scale.set(this.sc*(2-s)**.5,this.sc*Math.max(.02,s),this.sc*(2-s)**.5),this.mat.userData.u.uFlash.value=Math.max(0,1-n*2.2)*.9,this.sil+=((this.d.silence>0?1:0)-this.sil)*Math.min(1,t*6),this.mat.userData.u.uTint.value.setScalar(1-this.sil*.72),this.sil>.5&&(t*=.15),this.up(t,e+this.seed,this.d),this.sil>.05?this.mat.userData.u.uGlow.value=.62*(1-this.sil):this.kind!=="pumpkin"&&(this.mat.userData.u.uGlow.value=.62+this.kick*.6)}muzzle(t){let[e,n,s]=this.muz,r=this.head?this.head.rotation.y:0,a=this.sc;return t.x=this.x+(Math.sin(r)*s+Math.cos(r)*e)*a,t.y=n*a,t.z=this.z+(Math.cos(r)*s-Math.sin(r)*e)*a,t}dispose(){this.mat.dispose()}},Lu={blob(i){bt(Ct("blob",()=>ae([{t:"ell",p:[0,.29,0],r:[.3,.27,.28],c:"#2e2378",c2:"#7a66f0",y0:.08,y1:.6,ro:.3,k:.1},{t:"cap",a:[0,.48,0],b:[.05,.68,-.05],r1:.09,r2:.028,c:"#8f7cff",k:.12,g:.25},{t:"cap",a:[.1,.46,-.02],b:[.18,.58,-.05],r1:.06,r2:.02,c:"#8f7cff",k:.08,m:1,g:.2},{t:"ell",p:[0,.2,.18],r:[.17,.13,.12],c:"#6a5ad8",k:.08}],{n:50})),i.mat,null,i.b),Un(i.b,i.mat,Ct("blobE",()=>us("",.07,.092)),.105,.37,.235),bt(Ct("blobM",()=>kt([nt(Lt.sph,{s:[.05,.02,.016],c:"#14082c"}),nt(Lt.cone6,{p:[.024,-.008,.012],r:[Math.PI,0,0],s:[.012,.028,.01],c:"#fff"})])),i.mat,[0,.245,.29],i.b),i.feet=Iu(i,.12,.055,"#241a5c"),i.up=(t,e)=>{let n=Math.abs(Math.sin(e*6));i.b.position.y=n*.1,i.b.scale.set(1.07-n*.1,.92+n*.14,1.07-n*.1),Cc(i,e*6,.09)}},runner(i){bt(Ct("runner",()=>ae([{t:"ell",p:[0,.27,.02],r:[.17,.16,.24],c:"#4a1444",c2:"#e04a8c",y0:.12,y1:.42,ro:.3,k:.1},{t:"sph",p:[0,.34,.17],r:.15,c:"#e8558f",k:.09},{t:"cap",a:[.08,.43,.12],b:[.15,.6,-.2],r1:.045,r2:.014,c:"#ff8ab8",k:.05,m:1,g:.5},{t:"cap",a:[0,.27,-.18],b:[0,.36,-.4],r1:.07,r2:.012,c:"#ff6aa0",k:.08,g:.6}],{n:52})),i.mat,null,i.b),Un(i.b,i.mat,Ct("runE",()=>us("",.05,.05,-.45)),.07,.36,.285),i.feet=Iu(i,.08,.04,"#3a1038",.06),i.trail="#ff5f9e",i.up=(t,e)=>{i.b.rotation.x=.16+Math.sin(e*18)*.06,i.b.position.y=Math.abs(Math.sin(e*9))*.07,i.b.rotation.z=Math.sin(e*9)*.08,Cc(i,e*15,.14)}},moth(i){i.alt=.75,bt(Ct("moth",()=>ae([{t:"ell",p:[0,.3,.05],r:[.13,.13,.14],c:"#c87a3a",c2:"#ffe0b0",y0:.2,y1:.42,k:.05,ro:.8},{t:"ell",p:[0,.26,-.14],r:[.095,.09,.19],c:"#7a3a3a",c2:"#ffb870",y0:.18,y1:.34,k:.04,ro:.8,g:.1},{t:"cap",a:[.05,.4,.1],b:[.13,.56,.16],r1:.014,r2:.022,c:"#ffcf80",k:.02,m:1,g:.8}],{n:50,disp:(e,n,s)=>Ne(e*34,n*34,s*34)*.008})),i.mat,null,i.b),Un(i.b,i.mat,Ct("mothE",()=>us("",.052,.058)),.062,.33,.165);let t=Ct("wing",()=>{let e=(n,s,r)=>{let a=Ge({len:n,w:s,bend:.12,fold:.1,c:"#8a3a4a",c2:"#ffc070",vein:0,seg:18,prof:h=>Math.pow(Math.sin(Math.PI*Math.pow(h,.8)),.6)}),o=a.attributes.position,l=a.attributes.color,c=a.attributes.aFx;for(let h=0;h<o.count;h++){let u=o.getX(h),f=o.getY(h),d=Math.hypot(u,f-n*.62),p=Math.exp(-Math.pow((d-s*.42)*38,2)),_=d<s*.22?1:0;l.setXYZ(h,l.getX(h)*(1-_)+_*1,l.getY(h)*(1-_)+_*.75,l.getZ(h)*(1-_)+_*.3),c.setX(h,.12+p*1.5+_*1.8)}return nt(a,{r:[0,0,-Math.PI/2+r]})};return kt([e(.46,.17,.32),nt(e(.32,.13,-.5),{p:[0,0,-.01]})])});i.w=[-1,1].map(e=>{let n=xe(i.b,[e*.06,.34,-.04]),s=bt(t,i.mat,null,n);s.rotation.x=-Math.PI/2+.2;let r=xe(n);return n.scale.x=e,n}),i.up=(e,n)=>{let s=Math.sin(n*17);i.w[0].rotation.z=-s*.85-.1,i.w[1].rotation.z=s*.85+.1,i.b.position.y=-s*.05+Math.sin(n*2)*.07,i.b.rotation.z=Math.sin(n*1.7)*.12}},beetle(i){bt(Ct("beetle",()=>kt([ae([{t:"ell",p:[0,.24,-.02],r:[.31,.27,.34],c:"#0f4a5a",c2:"#2fc0b0",y0:.1,y1:.5,ro:.16,me:.45,k:.02},{t:"box",p:[0,.02,0],r:[.5,.1,.5],op:"-",k:.05},{t:"ell",p:[0,.19,.3],r:[.16,.13,.13],c:"#2a1f4c",k:.03,ro:.4},{t:"cap",a:[0,.27,.36],b:[0,.42,.5],r1:.045,r2:.014,c:"#7affe8",k:.03,g:1}],{n:58,disp:(t,e,n)=>n<.2?Math.exp(-Math.pow(t*40,2))*.02:0}),...[[0,.42,-.02,.34,.06,-.25,0],[.13,.36,.06,.25,.05,-.1,-.5],[-.14,.36,.02,.28,.052,-.2,.5],[.12,.34,-.18,.22,.045,-.6,-.4],[-.1,.35,-.2,.24,.045,-.7,.3]].map(([t,e,n,s,r,a,o])=>nt(En(s,r),{p:[t,e,n],r:[a,0,o],c:"#1a8a90",c2:"#a0fff0",g:.4,g2:1.8,ro:.08}))])),i.mat,null,i.b),Un(i.b,i.mat,Ct("beE",()=>us("",.042,.04,-.3)),.07,.22,.42),i.legs=[];for(let t of[-1,1])for(let e=0;e<3;e++){let n=xe(i.g,[t*.22,.14,.18-e*.18]);bt(Ct("bLeg",()=>en([[0,0,0],[.12,.05,0],[.19,-.13,0]],.026,.012,{c:"#2a1f4c",seg:8})),i.mat,null,n),n.scale.x=t,n.userData.i=e+(t>0?1.5:0),i.legs.push(n)}i.up=(t,e)=>{i.b.rotation.z=Math.sin(e*7)*.035,i.b.position.y=Math.abs(Math.sin(e*7))*.02,i.legs.forEach(n=>{n.rotation.y=Math.sin(e*9+n.userData.i*2.1)*.4,n.position.y=.14+Math.max(0,Math.cos(e*9+n.userData.i*2.1))*.04})}},jelly(i,t){i.jm=Pi({rim:"#c0ffd0",rimK:1.1,rimP:1.8,glow:1.2,opacity:.5,sss:.5}),i.mats.push(i.jm);let e=bt(Ct("jelly",()=>ae([{t:"ell",p:[0,.28,0],r:[.31,.29,.31],c:"#14a45c",c2:"#a0ffb8",y0:0,y1:.55,ro:.08,k:.1},{t:"cyl",p:[0,.05,0],r:.33,h:.05,e:.05,c:"#14a45c",k:.12,ro:.1}],{n:46})),i.jm,null,i.b);e.renderOrder=1,t||(i.cores=[0,1,2].map(n=>{let s=bt(Lt.sph,ci("#c8ff9a",1.6),null,i.b);return s.scale.setScalar(.062),s.castShadow=!1,s.userData.a=n*2.1,s})),Un(i.b,i.mat,Ct("jeE",()=>us("",.06,.07)),.1,.33,.255),bt(Ct("blobM",()=>null)||Za.blobM,i.mat,[0,.2,.3],i.b).visible=!!Za.blobM,t&&i.g.scale.setScalar(.58),i.up=(n,s)=>{let r=Math.sin(s*5.5),a=Math.max(0,r);i.b.position.y=a*.13,i.b.scale.set(1-r*.12,1+r*.16,1-r*.12),i.cores?.forEach(o=>{let l=o.userData.a+s*1.6;o.position.set(Math.cos(l)*.12,.27+Math.sin(l*1.4)*.07,Math.sin(l)*.1-.04)})}},angler(i){i.lift=.22,bt(Ct("angler",()=>kt([ae([{t:"ell",p:[0,.32,-.02],r:[.28,.27,.31],c:"#2a1a5a",c2:"#a04a8a",y0:.15,y1:.6,ro:.35,k:.08},{t:"ell",p:[0,.2,.16],r:[.23,.12,.2],c:"#5a2a7a",k:.06},{t:"ell",p:[0,.285,.31],r:[.19,.055,.14],op:"-",k:.03,paint:1,c:"#ff5a4a",g:.8},{t:"cap",a:[0,.32,-.28],b:[0,.34,-.42],r1:.09,r2:.05,c:"#4a2a7a",k:.06},{t:"ell",p:[0,.38,-.5],r:[.02,.15,.11],c:"#ff8a6a",k:.05,g:.5}],{n:58}),...[-.14,-.08,0,.08,.14].map((e,n)=>nt(Lt.cone6,{p:[e,.265+n%2*.01,.31-Math.abs(e)*.4],s:[.022,.09,.02],c:"#fff6e0",g:.2})),...[-1,1].map(e=>nt(Ge({len:.24,w:.09,bend:.4,c:"#7a3a8a",c2:"#ff9a7a",vein:.6,g:.3}),{p:[e*.26,.28,-.03],r:[-.6,0,-e*1.7]}))])),i.mat,null,i.b),Un(i.b,i.mat,Ct("anE",()=>us("",.055,.055,-.2)),.13,.43,.2),i.lure=xe(i.b,[0,.56,.05]),bt(Ct("lure",()=>en([[0,0,0],[0,.22,.08],[0,.27,.26],[0,.18,.36]],.02,.01,{c:"#7a4a9a",c2:"#ffc0a0"})),i.mat,null,i.lure),i.bulb=bt(Lt.sph,ci("#ffb070",3),[0,.15,.37],i.lure),i.bulb.castShadow=!1,i.bh=bt(Lt.sph,Yi("#ff8a5c",1.2),[0,.15,.37],i.lure),i.bh.castShadow=!1,i.cast=0,i.up=(t,e)=>{i.cast=Math.max(0,i.cast-t),i.b.position.y=Math.sin(e*2.4)*.06,i.b.rotation.y=Math.sin(e*3.4)*.12,i.lure.rotation.x=Math.sin(e*2.4+1)*.12,i.bulb.scale.setScalar(.05+i.cast*.05+Math.sin(e*5)*.004),i.bh.scale.setScalar(.11+i.cast*.2)}},wraith(i){i.alt=.5,i.wm=Pi({rim:"#cfe0ff",rimK:1.3,rimP:1.6,glow:1.2,opacity:.55,sss:.4}),i.mats.push(i.wm);let t=bt(Ct("wraith",()=>{let e=new Gi([[.001,.62],[.1,.6],[.18,.54],[.22,.44],[.225,.32],[.24,.2],[.28,.08],[.33,-.04]].map(s=>new et(...s)),60),n=e.attributes.position;for(let s=0;s<n.count;s++){let r=n.getY(s),a=Math.atan2(n.getZ(s),n.getX(s)),o=Math.max(0,.36-r);n.setX(s,n.getX(s)*(1+Math.cos(a*7)*.34*o)),n.setZ(s,n.getZ(s)*(1+Math.cos(a*7)*.34*o)),n.setY(s,r+Math.sin(a*5)*.12*o)}return e.computeVertexNormals(),nt(e,{c:"#4a5ad0",c2:"#e0ecff",g:.7,g2:.15,ro:.3})}),i.wm,null,i.b);t.renderOrder=1,Un(i.b,i.mat,Ct("wrE",()=>kt([nt(Lt.sph,{s:[.036,.07,.02],c:"#f0fbff",g:2.6})])),.075,.42,.21,.3),i.core=bt(Lt.sph,Yi("#a9c8ff",2),[0,.3,0],i.b),i.core.scale.setScalar(.08),i.core.castShadow=!1,i.tn=[0,1,2,3].map(e=>bt(Ct("wrT",()=>en([[0,0,0],[.03,-.1,-.03],[-.03,-.2,-.08],[.02,-.3,-.16]],.016,.004,{c:"#8aa8ff",c2:"#e8f0ff",g:.8,seg:12})),i.wm,[Math.cos(e*1.57+.78)*.14,.05,Math.sin(e*1.57+.78)*.14],i.b)),i.trail="#a9c8ff",i.up=(e,n,s)=>{i.b.position.y=Math.sin(n*2.6)*.08,i.b.rotation.x=.16+Math.sin(n*2)*.06,i.tn.forEach((a,o)=>{a.rotation.z=Math.sin(n*4+o)*.35,a.rotation.x=Math.cos(n*3.4+o)*.25});let r=s?.ghost?.1:.55;i.wm.opacity+=(r-i.wm.opacity)*Math.min(1,e*6),i.core.visible=!s?.ghost}},golem(i){let t=(e,n=40)=>ae(e.map(s=>({c:"#241a38",c2:"#54406e",y0:.1,y1:.9,ro:.75,k:.05,...s})),{n,disp:(s,r,a)=>{let o=Math.abs(Ne(s*5+3,r*5,a*5));return Ne(s*9,r*9,a*9)*.02+(o<.05?.02:0)}});bt(Ct("golem",()=>kt([t([{t:"box",p:[0,.5,0],r:[.34,.27,.26],e:.14},{t:"box",p:[0,.82,.08],r:[.19,.14,.17],e:.08},{t:"box",p:[.27,.72,0],r:[.16,.13,.17],e:.08,m:1}],62),nt(Lt.oct,{p:[0,.52,.25],s:[.09,.12,.06],c:"#ff6a5a",g:3,flat:!0}),...[[.12,.62,.262,.7],[-.13,.62,.262,-.7],[.12,.42,.262,-.8],[-.12,.42,.262,.8]].map(([e,n,s,r])=>nt(Lt.sphL,{p:[e,n,s],r:[0,0,r],s:[.08,.011,.014],c:"#ff4a4a",g:2.6})),...[[.2,.86,-.06,.2,-.4],[-.22,.84,-.05,.24,.4],[.05,.94,-.03,.17,.1]].map(([e,n,s,r,a])=>nt(En(r,.045),{p:[e,n,s],r:[-.3,0,a],c:"#7a1a3a",c2:"#ff8a8a",g:.3,g2:1.6,ro:.1}))])),i.mat,null,i.b),Un(i.b,i.mat,Ct("goE",()=>nt(Lt.sph,{s:[.045,.024,.02],r:[0,0,-.3],c:"#ffd0a0",g:3})),.075,.83,.245,.1),i.arms=[-1,1].map(e=>{let n=xe(i.b,[e*.42,.66,.02]);return bt(Ct("goA",()=>t([{t:"cap",a:[0,0,0],b:[.05,-.2,.02],r1:.09,r2:.08},{t:"box",p:[.06,-.38,.04],r:[.12,.13,.13],e:.06}],34)),i.mat,null,n).scale.x=e,n}),i.feet=[-1,1].map(e=>bt(Ct("goF",()=>t([{t:"box",p:[0,.1,.02],r:[.12,.13,.15],e:.05}],24)),i.mat,[e*.16,0,0],i.g)),i.up=(e,n)=>{let s=n*3.6;i.b.position.y=Math.abs(Math.sin(s))*.04,i.b.rotation.z=Math.sin(s)*.06,i.arms[0].rotation.x=Math.sin(s)*.5,i.arms[1].rotation.x=-Math.sin(s)*.5,Cc(i,s,.13)}},eclipse(i){bt(Ct("eclipse",()=>kt([ae([{t:"sph",p:[0,.68,0],r:.52,c:"#120a26",c2:"#4a2458",y0:.3,y1:1.2,ro:.28,k:.1},{t:"cap",a:[.28,1.05,0],b:[.62,1.3,.1],r1:.13,r2:.07,c:"#2a1636",m:1,k:.08},{t:"cap",a:[.62,1.3,.1],b:[.6,1.62,.22],r1:.075,r2:.012,c:"#ff8a4a",m:1,k:.04,g:1.2},{t:"ell",p:[0,.47,.38],r:[.3,.12,.2],op:"-",k:.05,paint:1,c:"#ff4a1a",g:1.6},{t:"cap",a:[.34,.92,.3],b:[.1,.84,.47],r1:.05,r2:.04,c:"#2a1636",m:1,k:.05}],{n:62,disp:(t,e,n)=>n<.1?Ne(t*12,e*12,n*12)*.022:0}),...[-.2,-.12,-.04,.04,.12,.2].map(t=>nt(Lt.cone6,{p:[t,.535,.475-t*t*1.6],r:[Math.PI,0,0],s:[.034,.12,.03],c:"#fff0d8",g:.25})),...[-.16,0,.16].map(t=>nt(Lt.cone6,{p:[t,.41,.46-t*t*1.6],s:[.034,.12,.03],c:"#fff0d8",g:.25}))])),i.mat,null,i.b),Un(i.b,i.mat,Ct("ecE",()=>us("",.1,.085,-.35)),.19,.77,.44,.35),i.cor=bt(new Ea(.5,1.15,72),new Me({transparent:!0,depthWrite:!1,side:We,blending:Ye,uniforms:{uTime:Ie.time,uK:{value:1}},vertexShader:"varying vec2 p; void main(){ p=position.xy; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`varying vec2 p; uniform float uTime,uK; ${_n} void main(){ float r=length(p),a=atan(p.y,p.x); vec2 q=vec2(cos(a),sin(a)); float f=fbm(q*3.+vec2(0.,-uTime*.5)+r*2.); float k=exp(-(r-.53)*(9.-f*9.)); gl_FragColor=vec4(mix(vec3(1.,.25,.08),vec3(1.,.85,.5),k)*k*1.3*uK*smoothstep(1.12,.72,r),1.); }`}),[0,.68,-.12],i.b),i.cor.castShadow=!1,i.feet=Iu(i,.24,.13,"#1c1030"),i.arms=[-1,1].map(t=>{let e=xe(i.b,[t*.5,.6,.1]);return bt(Ct("ecA",()=>ae([{t:"cap",a:[0,0,0],b:[.16,-.18,.1],r1:.09,r2:.12,c:"#2a1636",k:.05},...[-1,0,1].map(n=>({t:"cap",a:[.18+n*.06,-.24,.16],b:[.18+n*.09,-.36,.24],r1:.035,r2:.008,c:"#ffb06a",g:.6,k:.02}))],{n:40})),i.mat,null,e).scale.x=t,e}),i.cast=0,i.up=(t,e)=>{i.cast=Math.max(0,i.cast-t);let n=e*3.2;i.b.position.y=.06+Math.abs(Math.sin(n))*.07,i.b.rotation.z=Math.sin(n)*.06,i.arms.forEach((s,r)=>{s.rotation.x=Math.sin(n+r*3.1)*.35-i.cast*1.3}),i.cor.scale.setScalar(1+Math.sin(e*2)*.04+i.cast*.5),i.cor.material.uniforms.uK.value=1+i.cast*2,Cc(i,n,.14)}},serpent(i,t,e){i.alt=.75,i.seg=[];let n=17;i.hd=xe(i.g),bt(Ct("spHead",()=>kt([ae([{t:"ell",p:[0,.02,0],r:[.27,.21,.34],c:"#0c1c4a",c2:"#2a7ad0",y0:-.12,y1:.24,ro:.2,me:.25,k:.08},{t:"ell",p:[0,-.03,.32],r:[.19,.12,.24],c:"#2468b8",k:.09},{t:"box",p:[0,-.07,.42],r:[.2,.014,.2],op:"-",k:.02,paint:1,c:"#7af0ff",g:1.4},{t:"cap",a:[.13,.17,-.1],b:[.3,.42,-.42],r1:.055,r2:.012,c:"#8af0ff",m:1,k:.05,g:.9},{t:"cap",a:[.2,.06,-.15],b:[.42,.12,-.42],r1:.04,r2:.01,c:"#8af0ff",m:1,k:.04,g:.7}],{n:66}),...[-1,1].map(r=>en([[r*.12,-.04,.5],[r*.3,.02,.6],[r*.42,-.06,.4],[r*.6,.02,.2]],.014,.003,{c:"#a0f8ff",g:1.8,seg:18})),...An(9,r=>nt(Ge({len:.34,w:.08,bend:.3,c:"#1a4ab0",c2:"#8af8ff",vein:1.2,g:.4}),{p:[Math.cos(r)*.16,Math.sin(r)*.13,-.2],r:[-1.25,0,r-Math.PI/2]}))])),i.mat,null,i.hd),Un(i.hd,i.mat,Ct("spE",()=>us("",.062,.06,-.45)),.16,.1,.19,.6);for(let r=0;r<n;r++){let a=r/n,o=bt(Ct("spS"+r%2,()=>kt([ae([{t:"ell",p:[0,0,0],r:[.21,.19,.2],c:"#0c1c4a",c2:r%2?"#3a90e0":"#2458b0",y0:-.1,y1:.18,ro:.2,me:.3}],{n:26}),nt(Ge({len:.24,w:.07,bend:.5,c:"#2a7ae0",c2:"#a0fbff",vein:1.5,g:.6}),{p:[0,.14,.04],r:[-.7,0,0]}),...[-1,1].map(l=>nt(Lt.sphL,{p:[l*.19,0,.02],s:[.03,.05,.07],c:"#7af4ff",g:2}))])),i.mat,null,i.g);o.scale.setScalar(1.12-a*.85),i.seg.push(o)}i.free=!0;let s={};i.up=(r,a,o)=>{let l=e?.path,c=(u,f,d)=>{l?(xc(l,Math.max(0,u),s),u<0&&(s.x+=Math.sin(s.a)*u,s.z+=Math.cos(s.a)*u)):(s.x=f?Math.sin(f*.5)*.25:0,s.z=-f*.22+.9,s.a=0);let p=a*3-f*.55;d.position.set(s.x+Math.cos(s.a)*Math.sin(p*.8)*.13,.75+Math.sin(p)*.17,s.z-Math.sin(s.a)*Math.sin(p*.8)*.13);let _=((s.a-d.rotation.y)%Zn+Zn*1.5)%Zn-Math.PI;d.rotation.y+=_*(l?Math.min(1,r*9):1),d.rotation.x=-Math.cos(p)*.35,d.visible=!l||u>-.3},h=o?.d??0;c(h,0,i.hd),i.seg.forEach((u,f)=>c(h-.3-f*.235,f+1,u))}},king(i){i.lift=.12,bt(Ct("kingC",()=>{let t=[[.02,1.62],[.2,1.58],[.3,1.44],[.31,1.28],[.4,1.16],[.46,1.02],[.44,.8],[.48,.5],[.58,.22],[.7,.02]].map(s=>new et(...s)),e=new Gi(new Is(t).getPoints(44),90),n=e.attributes.position;for(let s=0;s<n.count;s++){let r=n.getX(s),a=n.getY(s),o=n.getZ(s),l=Math.atan2(o,r),c=Math.max(0,1-a/1.05),h=1+(Math.cos(l*9+a*2)*.1+Math.cos(l*5)*.05)*c,u=o*h;a>1.2&&o>0&&(u-=Math.exp(-Math.pow(r/.17,2)-Math.pow((a-1.4)/.14,2))*.24),n.setXYZ(s,r*h,a+Math.sin(l*9)*.06*c*c,u)}return e.computeVertexNormals(),kt([nt(e,{c:"#8a3ad8",c2:"#1c0f38",g:.4,g2:0,ro:.55}),nt(new $n(.4,.055,10,60),{p:[0,1.13,0],r:[Math.PI/2,0,0],s:[1.05,1,1],c:"#d8a04a",me:.95,ro:.22}),nt(Lt.oct,{p:[0,1.08,.45],s:[.09,.13,.05],c:"#e09aff",g:3,flat:!0}),nt(Lt.sph,{p:[0,1.4,.06],s:[.2,.18,.12],c:"#050208",ro:1}),...[-1,1].map(s=>nt(Ge({len:.62,w:.2,bend:.5,fold:.5,c:"#2a1450",c2:"#c46aff",vein:.9}),{p:[s*.36,1.1,-.08],r:[-.4,0,-s*.95]}))])}),i.mat,null,i.b),Un(i.b,i.mat,Ct("kiE",()=>nt(Lt.sph,{s:[.062,.03,.02],r:[0,0,-.42],c:"#f0c0ff",g:5})),.088,1.41,.2,.2),i.crown=xe(i.b,[0,1.72,0]),bt(Ct("kiCr",()=>kt(An(7,(t,e)=>nt(En(e%2?.26:.4,.05,4,.6),{p:[Math.cos(t)*.25,0,Math.sin(t)*.25],r:[Math.sin(t)*.3,0,-Math.cos(t)*.3],c:"#ffcf6a",c2:"#e07aff",g:.3,g2:2.4,ro:.1,me:.5})))),i.mat,null,i.crown),i.hands=[-1,1].map(t=>{let e=xe(i.b,[t*.86,.86,.26]);return bt(Ct("kiH",()=>ae([{t:"ell",p:[0,0,0],r:[.12,.09,.13],c:"#3a1f6a",k:.05,ro:.4},...[-1.4,-.45,.45,1.4].map(n=>({t:"cap",a:[n*.06,0,.09],b:[n*.085,-.08,.25],r1:.034,r2:.01,c:"#c47aff",g:.5,k:.03}))],{n:44})),i.mat,null,e).scale.x=t,e}),i.sh=xe(i.b,[0,.75,0]),bt(Ct("kiS",()=>kt(An(9,(t,e)=>nt(Lt.oct,{p:[Math.cos(t)*1,Math.sin(e*2.3)*.32,Math.sin(t)*1],s:[.05,.11,.05],r:[e,e,0],c:"#a04aff",g:1.9,flat:!0})))),i.mat,null,i.sh),i.aura=bt(new Yn(.62,.86,.5,48,1,!0),new Me({transparent:!0,depthWrite:!1,side:We,blending:Ye,uniforms:{uTime:Ie.time},vertexShader:"varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`varying vec2 vUv; uniform float uTime; ${_n} void main(){ float n=vn(vec2(vUv.x*26.,vUv.y*2.-uTime*1.6)); gl_FragColor=vec4(vec3(.65,.2,1.)*n*sq(max(1.-vUv.y,0.))*1.6,1.); }`}),[0,.22,0],i.g),i.aura.castShadow=!1,i.cast=0,i.up=(t,e,n)=>{i.cast=Math.max(0,i.cast-t),i.b.position.y=Math.sin(e*1.5)*.06,i.b.rotation.z=Math.sin(e*1.1)*.03,i.crown.rotation.y=e*.8,i.crown.position.y=1.72+Math.sin(e*2)*.03,i.sh.rotation.y=-e*(n?.raged?2.6:.9),i.hands.forEach((s,r)=>{s.position.y=.86+Math.sin(e*1.9+r*2)*.09+i.cast*.7,s.rotation.x=-i.cast*1.2}),n?.raged&&(i.mat.userData.u.uGlow.value=1.3+Math.sin(e*12)*.5)}}};Lu.jellet=i=>Lu.jelly(i,!0);function Iu(i,t,e,n,s=.02){let r=Ct("foot"+e+n,()=>nt(Lt.sph,{s:[e,e*.8,e*1.35],c:n,ro:.5}));return[-1,1].map(a=>{let o=bt(r,i.mat,[a*t,e*.7,s],i.g);return o.userData.z=s,o.userData.y=e*.7,o})}function Cc(i,t,e){i.feet.forEach((n,s)=>{let r=t+s*Math.PI;n.position.z=(n.userData.z||0)+Math.sin(r)*e,n.position.y=(n.userData.y||0)+Math.max(0,Math.cos(r))*e*.7})}var Ja=class{constructor(t,e,n){this.kind=t,this.e=e,this.root=new dn,this.g=xe(this.root),this.b=xe(this.g);let s=Nn[t];this.mats=[],this.mat=Pi({rim:s.color,rimK:.75,rimP:2.4,glow:.8,sss:.08,dis:s.color}),this.mats.push(this.mat),this.flash=0,this.frost=0,this.t=Math.random()*9,this.alt=0,this.lift=0,Lu[t](this,e,n),this.g.position.y=this.alt+this.lift,this.g.scale.multiplyScalar(Nn[t].boss?1.12:1.28),this.s0=this.g.scale.x,this.dying=-1,this.a=null,this.free&&(this.g.position.y=0)}update(t,e){let n=this.e,s=e?0:n?n.frozen>0?0:1-(n.slow||0)*.6:1;this.t+=t*s;let r=this.t;if(this.dying>=0){this.dying+=t*1.9;for(let o of this.mats)o.userData.u.uDis.value=Math.min(1,this.dying);return this.g.scale.setScalar(this.s0*(1+this.dying*.22)),this.g.position.y+=t*.35,this.dying<1}if(n&&!this.free){this.root.position.set(n.x,0,n.z),this.a===null&&(this.a=n.a);let o=((n.a-this.a)%Zn+Zn*1.5)%Zn-Math.PI;this.a+=o*Math.min(1,t*9),this.root.rotation.y=this.a;let l=Math.min(1,(this.age=(this.age||0)+t)*2.2);this.g.scale.setScalar(this.s0*(.2+.8*(1-(1-l)**3)))}this.up(t*s,r,n),this.flash=Math.max(0,this.flash-t*7);let a=n&&(n.slowT>0||n.frozen>0)?n.frozen>0?1:.55:0;this.frost+=(a-this.frost)*Math.min(1,t*7);for(let o of this.mats)o.userData.u.uFlash.value=Math.min(.85,this.flash),o.userData.u.uFrost.value=this.frost;return!0}die(){this.dying=0,this.root.traverse(t=>{t.castShadow=!1,t.material?.blending===Ye&&(t.visible=!1)})}dispose(){for(let t of this.mats)t.dispose()}};var Ic=new Nt,Ce=(i=1,t)=>t===void 0?Math.random()*i:i+Math.random()*(t-i),Du={},hi=i=>Du[i]||(Du[i]=(Ic.set(i),[Ic.r,Ic.g,Ic.b])),Dc=class{constructor(t,e,n){this.N=e,this.n=0,this.a=Array.from({length:e},()=>({}));let s=this.g=new Fs;s.setAttribute("position",new qt([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),s.setIndex([0,1,2,0,2,3]),this.iP=new Float32Array(e*4),this.iV=new Float32Array(e*4),this.iC=new Float32Array(e*4);for(let[a,o]of[["iP",this.iP],["iV",this.iV],["iC",this.iC]]){let l=new si(o,4);l.setUsage(nu),s.setAttribute(a,l)}let r=this.m=new fe(s,new Me({transparent:!0,depthWrite:!1,blending:n?Ye:ri,uniforms:{uTime:Ie.time},vertexShader:"attribute vec4 iP,iV,iC; varying vec2 vUv; varying vec4 vC; varying float vT; void main(){ vUv=position.xy; vC=iC; vT=iV.w; vec4 p=viewMatrix*vec4(iP.xyz,1.); vec3 v=(viewMatrix*vec4(iV.xyz,0.)).xyz; float l=length(v.xy); vec2 q; if(l>.001&&vT<1.5){ vec2 d=v.xy/l; q=d*position.y*(iP.w+l)+vec2(-d.y,d.x)*position.x*iP.w; } else { float a=iV.x*(vT>1.5?1.:0.); q=mat2(cos(a),-sin(a),sin(a),cos(a))*position.xy*iP.w; } p.xy+=q; gl_Position=projectionMatrix*p; }",fragmentShader:`varying vec2 vUv; varying vec4 vC; varying float vT; ${_n} void main(){ float r=length(vUv),a; if(vT<.5) a=exp(-r*r*4.5)*smoothstep(1.,.7,r); else if(vT<1.5) a=exp(-r*r*3.)*smoothstep(1.,.6,r)+exp(-r*r*22.)*1.5; else if(vT<2.5){ vec2 q=abs(vUv); a=exp(-(q.x*q.y)*70.-r*2.6)*1.6*smoothstep(1.,.5,r); } else if(vT<3.5){ float n=vn(vUv*2.6+vC.rg*40.+vT); a=smoothstep(1.,.1,r+n*.5)*.8; } else { vec2 q=vUv; q.x*=2.3; q.x+=q.y*q.y*.35; a=smoothstep(1.,.86,length(q)); } a*=vC.a; if(a<.003) discard; gl_FragColor=vec4(vC.rgb${n?"*a":""},a); }`}));r.frustumCulled=!1,r.renderOrder=n?8:6,t.add(r)}add(t){if(this.n>=this.N)return;let e=this.a[this.n++];e.x=t.x,e.y=t.y,e.z=t.z,e.vx=t.vx||0,e.vy=t.vy||0,e.vz=t.vz||0,e.s=t.s,e.s1=t.s1??0,e.c=t.c,e.k=t.k??1,e.t=0,e.l=t.l,e.g=t.g||0,e.d=t.d||0,e.ty=t.ty||0,e.st=t.st||0,e.w=t.w||0,e.r=t.r??Ce(6.28),e.al=t.al??1,e.fl=t.fl}update(t){let e=0,{iP:n,iV:s,iC:r,a}=this;for(let o=0;o<this.n;o++){let l=a[o];if(l.t+=t,l.t>=l.l){a[o]=a[this.n-1],a[this.n-1]=l,this.n--,o--;continue}let c=1-l.d*t;l.vx*=c,l.vy=l.vy*c-l.g*t,l.vz*=c,l.w&&(l.vx+=Math.sin(l.t*6+l.r*5)*l.w*t,l.vz+=Math.cos(l.t*5+l.r*7)*l.w*t),l.x+=l.vx*t,l.y+=l.vy*t,l.z+=l.vz*t,l.fl&&l.y<.05&&(l.y=.05,l.vy*=-.45,l.vx*=.7,l.vz*=.7)}for(let o=0;o<this.n;o++){let l=a[o],c=l.t/l.l,h=o*4,u=Math.min(1,l.t*14)*(1-c*c)*l.al;n[h]=l.x,n[h+1]=l.y,n[h+2]=l.z,n[h+3]=l.s+(l.s1-l.s)*c,l.ty>1.5?(s[h]=l.r+l.t*2,s[h+1]=s[h+2]=0):(s[h]=l.vx*l.st,s[h+1]=l.vy*l.st,s[h+2]=l.vz*l.st),s[h+3]=l.ty,r[h]=l.c[0]*l.k,r[h+1]=l.c[1]*l.k,r[h+2]=l.c[2]*l.k,r[h+3]=u}this.g.instanceCount=this.n;for(let o of["iP","iV","iC"]){let l=this.g.attributes[o];l.clearUpdateRanges(),l.addUpdateRange(0,this.n*4),l.needsUpdate=!0}}},Nu=class{constructor(t,e){this.V=e,this.P=new Float32Array(e*3),this.U=new Float32Array(e*3),this.K=new Float32Array(e*4),this.I=new Uint32Array(e*3);let n=this.g=new Re;n.setAttribute("position",new De(this.P,3)),n.setAttribute("aU",new De(this.U,3)),n.setAttribute("aC",new De(this.K,4)),n.setIndex(new De(this.I,1));let s=new fe(n,new Me({transparent:!0,depthWrite:!1,side:We,blending:Ye,uniforms:{uTime:Ie.time},vertexShader:"attribute vec3 aU; attribute vec4 aC; varying vec3 u; varying vec4 c; void main(){ u=aU; c=aC; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }",fragmentShader:`varying vec3 u; varying vec4 c; uniform float uTime; ${_n} void main(){ float s=abs(u.x); float a=exp(-s*s*5.)*(1.-s*s), core=exp(-s*s*40.); vec3 k=c.rgb; if(u.z>1.5){ float f=pow(.5+.5*sin(u.y*5.-uTime*4.),6.); a*=.22+f; } else if(u.z>.5){ float n=vn(vec2(u.y*7.-uTime*16.,u.x*2.)); a*=.7+.6*n; k=mix(k,vec3(2.6),core*.9); } else k=mix(k,vec3(max(k.r,max(k.g,k.b)))*1.1,core*.65); gl_FragColor=vec4(k*a*c.a,1.); }`}));s.frustumCulled=!1,s.renderOrder=7,t.add(s),this.v=this.i=0,this.cam=new D}begin(t){this.v=this.i=0,this.cam.copy(t)}strip(t,e,n,s,r,a,o,l,c=0){if(e<2||this.v+e*2>this.V)return;let{P:h,U:u,K:f,I:d,cam:p}=this,_=0,g=this.v;for(let m=0;m<e;m++){let v=m*3,S=Math.max(0,m-1)*3,y=Math.min(e-1,m+1)*3,E=t[v],w=t[v+1],x=t[v+2],b=t[y]-t[S],I=t[y+1]-t[S+1],R=t[y+2]-t[S+2],C=p.x-E,N=p.y-w,P=p.z-x,U=I*P-R*N,z=R*C-b*P,V=b*N-I*C,B=Math.hypot(U,z,V)||1,Y=m/(e-1),W=(n+(s-n)*Y)/B;U*=W,z*=W,V*=W,m&&(_+=Math.hypot(E-t[v-3],w-t[v-2],x-t[v-1]));for(let q of[-1,1]){let at=this.v++,mt=at*3,Yt=at*4;h[mt]=E+U*q,h[mt+1]=w+z*q,h[mt+2]=x+V*q,u[mt]=q,u[mt+1]=_,u[mt+2]=c,f[Yt]=r[0]*a,f[Yt+1]=r[1]*a,f[Yt+2]=r[2]*a,f[Yt+3]=o+(l-o)*Y}if(m){let q=g+m*2;d[this.i++]=q-2,d[this.i++]=q-1,d[this.i++]=q,d[this.i++]=q,d[this.i++]=q-1,d[this.i++]=q+1}}}end(){this.g.setDrawRange(0,this.i),this.g.attributes.position.needsUpdate=this.g.attributes.aU.needsUpdate=this.g.attributes.aC.needsUpdate=this.g.index.needsUpdate=!0}},Lc=(i,t,e={})=>new Me({transparent:!0,depthWrite:!1,side:We,blending:Ye,uniforms:{uTime:Ie.time,c:{value:new Nt},k:{value:0},s:{value:0},...i},vertexShader:"varying vec2 u; varying vec3 n,v,o; void main(){ u=uv; o=position; vec4 q=modelViewMatrix*vec4(position,1.); n=normalize(normalMatrix*normal); v=normalize(-q.xyz); gl_Position=projectionMatrix*q; }",fragmentShader:`varying vec2 u; varying vec3 n,v,o; uniform float uTime,k,s; uniform vec3 c; ${_n} ${t}`,...e}),Nc=class{constructor(t){this.st=t;let e=this.sc=new dn;t.scene.add(e),this.p=new Dc(e,7e3,!0),this.sm=new Dc(e,900,!1),this.rb=new Nu(e,9e3),this.trails=[],this.bolts=[],this.orbs=[],this.pool={},this.live=[],this.lights=Array.from({length:5},()=>{let n=new Ns("#fff",0,5,1.8);return n.userData={t:1,d:1,i:0},e.add(n),n}),this.li=0,this.q=1,this.bombG=ae([{t:"sph",p:[0,0,0],r:.13,c:"#ff8a1a",c2:"#ffd24a",y0:-.1,y1:.1,g:1.7,ro:.6}],{n:20,disp:(n,s,r)=>Ne(n*18,s*18,r*18)*.03}),this.metG=ae([{t:"sph",p:[0,0,0],r:.22,c:"#ff5a14",c2:"#4a1c2a",y0:-.14,y1:.1,g:2.5,g2:.3,ro:.7}],{n:26,disp:(n,s,r)=>Ne(n*11,s*11,r*11)*.06}),this.bombM=Pi({rim:"#ffb060",rimK:1,glow:1.2})}burst(t,e,n,s){let r=Math.round((s.n||10)*this.q),a=hi(s.c),o=s.c2?hi(s.c2):a;for(let l=0;l<r;l++){let c=Ce(6.283),h=s.flat?Ce(-.1,.35):Math.asin(Ce(-.4,1)),u=(s.v||2)*Ce(.35,1),f=s.sp||0;this.p.add({x:t+Ce(-f,f),y:e+Ce(-f,f)*.6,z:n+Ce(-f,f),vx:Math.cos(c)*Math.cos(h)*u,vy:Math.sin(h)*u+(s.up||0),vz:Math.sin(c)*Math.cos(h)*u,s:(s.s||.05)*Ce(.6,1.4),s1:s.s1??0,c:Math.random()<.5?a:o,k:s.k||2,l:(s.l||.6)*Ce(.6,1.2),g:s.g||0,d:s.d??2.5,ty:s.ty??1,st:s.st??.05,w:s.w,fl:s.fl})}}one(t){this.p.add({l:.03,d:0,...t})}smoke(t,e,n,s="#6a5a80",r=.2,a=1,o=.4){for(let l=0;l<a;l++){let c=Ce(6.28);this.sm.add({x:t+Ce(-r,r)*.5,y:e,z:n+Ce(-r,r)*.5,vx:Math.cos(c)*o*Ce(),vy:Ce(.25,.7),vz:Math.sin(c)*o*Ce(),s:r*Ce(.6,1),s1:r*2.4,c:hi(s),k:1,l:Ce(.7,1.5),d:1.2,ty:3,al:.5})}}light(t,e,n,s,r=20,a=.35,o=4.5){let l=this.lights[this.li++%5];l.position.set(t,e,n),l.color.set(s),l.distance=o,l.userData={t:0,d:a,i:r}}take(t,e){var r;let n=(r=this.pool)[t]||(r[t]=[]),s=n.find(a=>!a.visible);return s||(s=e(),s.renderOrder=5,s.frustumCulled=!1,n.push(s),this.sc.add(s)),s.visible=!0,s}play(t,e,n){this.live.push({m:t,t:0,d:e,f:n}),n(t,0)}ring(t,e,n,s,r={}){let a=this.take("ring",()=>new fe(new kn(1,64).rotateX(-Math.PI/2),Lc({w:{value:.1},ty:{value:0}},"uniform float w,ty; void main(){ float r=length(o.xz),a=atan(o.z,o.x); float e=exp(-sq((r-.9+w*.2)/w))*step(r,1.); if(ty>.5&&ty<1.5) e=e*(.6+.7*vn(vec2(a*5.,r*8.)))+pow(r,5.)*.22*(1.-k); else if(ty>1.5) e=exp(-sq((r-.88)*26.))+exp(-sq((r-.6)*30.))*.7+exp(-sq((r-.88+.1*abs(sin(a*3.+k*4.)))*30.))+exp(-r*r*3.)*.25; gl_FragColor=vec4(c*e*s*smoothstep(1.,.96,r),1.); }")));a.position.set(t,r.y??.07,e);let o=a.material.uniforms;return o.c.value.set(s).multiplyScalar(r.k||2),o.w.value=r.w||.1,o.ty.value=r.ty||0,this.play(a,r.d||.55,(l,c)=>{let h=r.ty===2?1-Math.pow(1-Math.min(1,c*3),3):1-Math.pow(1-c,3);l.scale.setScalar(Math.max(.01,n*(r.r0||0)+n*(1-(r.r0||0))*h)),o.k.value=c,o.s.value=r.ty===2?Math.min(1,(1-c)*4):(1-c)*(1-c)}),a}scorch(t,e,n,s="#1a0a14"){let r=this.take("scorch",()=>new fe(new kn(1,40).rotateX(-Math.PI/2),Lc({h:{value:new Nt("#ff5a14").multiplyScalar(3)}},"uniform vec3 h; void main(){ float r=length(o.xz); float n=vn(o.xz*5.+s*50.); float a=smoothstep(1.,.3,r+n*.45)*(1.-k*k)*.7; float cr=smoothstep(.93,1.,1.-abs(vn(o.xz*4.+s*20.)*2.-1.)); gl_FragColor=vec4(mix(c,h*cr,cr*max(0.,1.-k*2.)*smoothstep(.9,.2,r)),a); }",{blending:ri})));r.position.set(t,.045+Ce(.012),e),r.scale.setScalar(n),r.renderOrder=4;let a=r.material.uniforms;a.c.value.set(s),a.s.value=Ce(),this.play(r,5,(o,l)=>{a.k.value=l})}pillar(t,e,n,s,r=.7,a=14,o=3){let l=this.take("pil",()=>new fe(new Yn(1,1,1,40,1,!0).translate(0,.5,0),Lc({},"void main(){ float f=pow(abs(dot(normalize(n),normalize(v))),1.6); float st=.55+.75*vn(vec2(u.x*22.,u.y*3.+uTime*9.)); float e=1.-pow(clamp(u.y,0.,1.),1.5); gl_FragColor=vec4((c*f*st+vec3(1.,1.,1.)*pow(f,7.)*2.2)*e*s,1.); }")));l.position.set(t,0,e);let c=l.material.uniforms;c.c.value.set(s).multiplyScalar(o),this.play(l,r,(h,u)=>{let f=u<.12?u/.12:1-Math.pow((u-.12)/.88,.7);h.scale.set(n*Math.max(.02,f),a,n*Math.max(.02,f)),c.s.value=Math.min(1,f*1.6)})}dome(t,e,n,s,r,a=1.2,o=1.6){let l=this.take("dome",()=>new fe(new bi(1,64,40),Lc({},"void main(){ float f=pow(1.-abs(dot(normalize(n),normalize(v))),2.4); vec2 q=vec2(atan(o.z,o.x)*7.64,o.y*14.); q.x+=mod(floor(q.y),2.)*.5; vec2 g=abs(fract(q)-.5); float hx=smoothstep(.40,.5,max(g.x,g.y)); gl_FragColor=vec4(c*(f*1.5+hx*.22*f+hx*.05)*s,1.); }")));l.position.set(t,e,n);let c=l.material.uniforms;c.c.value.set(r).multiplyScalar(o),this.play(l,a,(h,u)=>{h.scale.setScalar(Math.max(.01,s*(1-Math.pow(1-u,2.4)))),c.s.value=Math.pow(1-u,1.4)})}trail(t,e=.06,n=14,s=2){let r={p:[],c:hi(t),w:e,max:n,k:s,on:!0};return this.trails.push(r),r}push(t,e,n,s){t.p.push(e,n,s),t.p.length>t.max*3&&t.p.splice(0,3)}bolt(t,e,n,s=.09,r=.26){this.bolts.push({a:t,b:e,c:hi(n),w:s,d:r,t:0,r:0,p:null})}jag(t){let[e,n,s]=t.a,[r,a,o]=t.b,l=Math.hypot(r-e,a-n,o-s),c=Math.max(5,Math.round(l*9)),h=(u,f,d,p)=>{let _=[];for(let g=0;g<=d;g++){let m=g/d,v=Math.sin(m*Math.PI)*p;_.push(u[0]+(f[0]-u[0])*m+Ce(-v,v),u[1]+(f[1]-u[1])*m+Ce(-v,v)+Math.sin(m*Math.PI)*l*.06,u[2]+(f[2]-u[2])*m+Ce(-v,v))}return _};t.p=h(t.a,t.b,c,.17),t.f=[0,1].map(()=>{let u=Math.floor(Ce(1,c-1))*3,f=t.p.slice(u,u+3);return h(f,[f[0]+Ce(-.5,.5),f[1]+Ce(-.35,.3),f[2]+Ce(-.5,.5)],5,.09)})}orb(t,e,n,s,r,a,o,l){if(this.orbs.length>90)return l?.();let c=Ce(6.28),h=Ce(.6,1.5);this.orbs.push({a:[t,e,n],m:[t+Math.cos(c)*h,e+Ce(.8,1.9),n+Math.sin(c)*h],b:[s,r,a],t:-Ce(.25),d:Ce(.8,1.25),c:hi(o),tr:this.trail(o,.035,12,1.6),cb:l})}bomb(t){let e=new fe(this.bombG,this.bombM);return this.sc.add(e),e}meteor(t,e,n){let s=this.take("met",()=>new fe(this.metG,this.bombM)),r=this.trail("#ff7a2a",.34,16,1.7),a=t+4.5,o=12,l=e-5;this.play(s,n,(c,h)=>{let u=Math.max(0,(h*n-(n-.55))/.55);c.visible=!0,c.scale.setScalar(u>0?1.2:.001),c.position.set(a+(t-a)*u,o+(.2-o)*u,l+(e-l)*u),c.rotation.set(h*9,h*7,0),u>0&&r.on&&(this.push(r,c.position.x,c.position.y,c.position.z),this.burst(c.position.x,c.position.y,c.position.z,{n:3,c:"#ff8a2a",c2:"#ffe08a",v:.8,s:.09,l:.5,st:0})),h>=1&&(r.on=!1)})}update(t,e){for(let n of this.lights){let s=n.userData;s.t+=t,n.intensity=s.t<s.d?s.i*(1-s.t/s.d)**1.5:0}for(let n=this.live.length-1;n>=0;n--){let s=this.live[n];s.t+=t;let r=Math.min(1,s.t/s.d);s.f(s.m,r),r>=1&&(s.m.visible=!1,this.live.splice(n,1))}for(let n=this.orbs.length-1;n>=0;n--){let s=this.orbs[n];if(s.t+=t/s.d,s.t<0)continue;let r=Math.min(1,s.t),a=r*r*(3-2*r),o=1-a,l=f=>o*o*s.a[f]+2*o*a*s.m[f]+a*a*s.b[f],c=l(0),h=l(1),u=l(2);this.push(s.tr,c,h,u),this.p.add({x:c,y:h,z:u,s:.11,s1:.1,c:s.c,k:2.2,l:.025,ty:1,t:0}),r>=1&&(s.tr.on=!1,this.orbs.splice(n,1),s.cb?.())}this.rb.begin(e);for(let n=this.trails.length-1;n>=0;n--){let s=this.trails[n];if(!s.on&&(s.p.splice(0,3),s.p.length<6)){this.trails.splice(n,1);continue}this.rb.strip(s.p,s.p.length/3,s.w*.1,s.w,s.c,s.k,0,1)}for(let n=this.bolts.length-1;n>=0;n--){let s=this.bolts[n];if(s.t+=t,s.t>s.d){this.bolts.splice(n,1);continue}(s.r-=t)<=0&&(s.r=.045,this.jag(s));let r=1-(s.t/s.d)**2;this.rb.strip(s.p,s.p.length/3,s.w,s.w*.8,s.c,4,r,r,1),this.rb.strip(s.p,s.p.length/3,s.w*3.2,s.w*3,s.c,.7,r,r,0);for(let a of s.f)this.rb.strip(a,a.length/3,s.w*.5,.004,s.c,2.6,r,0,1)}}flush(t){this.rb.end(),this.p.update(t),this.sm.update(t)}clear(){this.trails.length=this.bolts.length=this.orbs.length=0;for(let t of this.live)t.m.visible=!1;this.live.length=0,this.p.n=this.sm.n=0}};var Ka=i=>440*Math.pow(2,(i-69)/12),Uc=class{constructor(){this.on=localStorage.getItem("ng_mute")!=="1",this.mood=0,this.scale=[0,2,4,7,9],this.root=57,this.last={}}init(){if(this.c){this.c.state==="suspended"&&this.c.resume();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.c=new t;this.out=e.createGain(),this.out.gain.value=this.on?.85:0;let n=e.createDynamicsCompressor();n.threshold.value=-16,n.ratio.value=5,this.out.connect(n).connect(e.destination);let s=e.sampleRate*2.8,r=e.createBuffer(2,s,e.sampleRate);for(let u=0;u<2;u++){let f=r.getChannelData(u);for(let d=0;d<s;d++)f[d]=(Math.random()*2-1)*Math.pow(1-d/s,3.2)}this.rev=e.createConvolver(),this.rev.buffer=r;let a=e.createGain();a.gain.value=.5,this.rev.connect(a).connect(this.out),this.mus=e.createGain(),this.mus.gain.value=.55,this.mus.connect(this.out);let o=e.createGain();o.gain.value=.7,this.mus.connect(o).connect(this.rev),this.sfx=e.createGain(),this.sfx.gain.value=.7,this.sfx.connect(this.out);let l=e.createGain();l.gain.value=.28,this.sfx.connect(l).connect(this.rev);let c=e.createBuffer(1,e.sampleRate,e.sampleRate),h=c.getChannelData(0);for(let u=0;u<h.length;u++)h[u]=Math.random()*2-1;this.nb=c,this.next=e.currentTime+.1,this.step=0,this.mel=3,setInterval(()=>this.tick(),90)}toggle(){return this.on=!this.on,localStorage.setItem("ng_mute",this.on?"0":"1"),this.out&&this.out.gain.setTargetAtTime(this.on?.85:0,this.c.currentTime,.05),this.on}osc(t,e,n,s,r="sine",a={}){let o=this.c,l=o.createOscillator(),c=o.createGain();l.type=r,l.frequency.setValueAtTime(t,e),a.to&&l.frequency.exponentialRampToValueAtTime(Math.max(20,a.to),e+(a.td||n)),a.det&&(l.detune.value=a.det),c.gain.setValueAtTime(1e-4,e),c.gain.linearRampToValueAtTime(s,e+(a.at||.005)),c.gain.exponentialRampToValueAtTime(1e-4,e+n);let h=l;if(a.lp){let u=o.createBiquadFilter();u.type="lowpass",u.frequency.setValueAtTime(a.lp,e),a.lp2&&u.frequency.exponentialRampToValueAtTime(a.lp2,e+n),l.connect(u),h=u}h.connect(c).connect(a.bus||this.sfx),l.start(e),l.stop(e+n+.05)}noise(t,e,n,s,r,a="bandpass",o=1,l){let c=this.c,h=c.createBufferSource(),u=c.createBiquadFilter(),f=c.createGain();h.buffer=this.nb,h.loop=!0,u.type=a,u.Q.value=o,u.frequency.setValueAtTime(s,t),u.frequency.exponentialRampToValueAtTime(Math.max(30,r),t+e),f.gain.setValueAtTime(n,t),f.gain.exponentialRampToValueAtTime(1e-4,t+e),h.connect(u).connect(f).connect(l||this.sfx),h.start(t,Math.random()*.5),h.stop(t+e+.02)}deg(t){let e=this.scale.length;return this.root+this.scale[(t%e+e)%e]+12*Math.floor(t/e)}tick(){let t=this.c;if(!t||!this.on||document.hidden){t&&(this.next=t.currentTime+.1);return}this.next<t.currentTime&&(this.next=t.currentTime+.05);let e=[.27,.225,.18][this.mood],n=this.mus;for(;this.next<t.currentTime+.3;){let s=this.next,r=this.step++,a=Math.floor(r/16),o=r%16,l=[0,3,1,4,0,2,3,1][a%8];if(o===0)for(let c of[0,2,4])for(let h of[-7,6])this.osc(Ka(this.deg(l+c)-12),s,e*17,.028,"sawtooth",{det:h,at:e*5,lp:420+this.mood*260,lp2:900,bus:n});if(o%8===0&&this.osc(Ka(this.deg(l)-24),s,e*7,.12,"triangle",{bus:n,at:.02}),o%2===0&&Math.random()<.62||o===0){this.mel+=Math.floor(Math.random()*5)-2,this.mel>11&&(this.mel-=4),this.mel<2&&(this.mel+=3);let c=Ka(this.deg(o%8===0?l+5+[0,2,4][r%3]:this.mel)+12);this.osc(c,s,1.1,.045,"sine",{bus:n}),this.osc(c*2.01,s,.35,.013,"triangle",{bus:n}),this.osc(c,s+e*3,.8,.016,"sine",{bus:n})}this.mood>0&&(o%4===0&&this.osc(120,s,.22,.17,"sine",{to:42,bus:n}),o%4===2&&this.noise(s,.05,.035,7e3,5e3,"highpass",1,n),o%2===1&&this.noise(s,.025,.016,9e3,8e3,"highpass",1,n),o%8===4&&this.noise(s,.13,.05,1800,900,"bandpass",.8,n)),this.mood>1&&(this.osc(Ka(this.deg(l)-24+(o%4===3?12:0)),s,e*.9,.05,"sawtooth",{lp:700,bus:n}),(o===0||o===6||o===11)&&this.osc(90,s,.35,.2,"triangle",{to:38,bus:n})),this.next+=e}}play(t,e=.045){let n=this.c;if(!n||!this.on)return;let s=n.currentTime;if(s-(this.last[t]||-1)<e)return;this.last[t]=s;let r=.94+Math.random()*.12,a=o=>Ka(this.deg(o)+12);switch(t){case"bow":this.osc(620*r,s,.12,.06,"triangle",{to:1500}),this.noise(s,.07,.05,3e3,6e3);break;case"bell":[0,2,4].forEach((o,l)=>{this.osc(a(o+7),s+l*.03,1.3,.045),this.osc(a(o+7)*2.76,s+l*.03,.5,.012)});break;case"shroom":this.noise(s,.16,.16,5200,700,"bandpass",2),this.osc(1700*r,s,.12,.05,"sawtooth",{to:180}),this.osc(90,s,.12,.09,"square",{to:50,lp:500});break;case"dande":this.noise(s,.35,.05,900,3800,"bandpass",1.4),this.osc(a(9),s,.3,.02);break;case"pumpkin":this.osc(190*r,s,.2,.2,"sine",{to:60}),this.noise(s,.12,.12,900,200,"lowpass");break;case"boom":this.osc(130*r,s,.45,.28,"sine",{to:34}),this.noise(s,.42,.24,2400,110,"lowpass");break;case"star":[0,1,2,3].forEach(o=>this.osc(a(10-o),s+o*.09,.35,.035));break;case"starHit":this.osc(1900,s,.5,.06,"sine",{to:160}),this.osc(80,s,.55,.28,"sine",{to:32}),this.noise(s,.6,.15,6e3,300),[0,2,4,7].forEach((o,l)=>this.osc(a(o+5),s+.05+l*.04,.9,.025));break;case"hit":this.osc(420*r,s,.06,.03,"triangle",{to:200});break;case"kill":this.osc(520*r,s,.14,.07,"sine",{to:1250}),this.noise(s,.12,.05,2600,5200);break;case"orb":this.osc(a(7+Math.floor(Math.random()*6)),s,.35,.025);break;case"build":this.osc(180,s,.16,.18,"sine",{to:70}),[0,2,4].forEach((o,l)=>this.osc(a(o+3),s+.05+l*.05,.4,.05,"triangle"));break;case"up":[0,2,4,5,7].forEach((o,l)=>this.osc(a(o+3),s+l*.055,.55,.05,"triangle")),this.noise(s,.5,.05,1500,7e3);break;case"sell":[4,2,0].forEach((o,l)=>this.osc(a(o+4),s+l*.06,.25,.05,"triangle"));break;case"coin":this.osc(a(9),s,.12,.05),this.osc(a(12),s+.07,.3,.05);break;case"ui":this.osc(880,s,.06,.04,"sine",{to:1200});break;case"no":this.osc(200,s,.14,.07,"square",{to:140,lp:700});break;case"bite":this.osc(320,s,.5,.2,"sawtooth",{to:50,lp:1400}),this.noise(s,.3,.2,1200,200,"lowpass");break;case"wave":[0,4,7].forEach((o,l)=>this.osc(a(o)/2,s+l*.12,1.2,.07,"sawtooth",{lp:900,at:.05}));break;case"boss":this.osc(55,s,2.4,.35,"sawtooth",{to:38,lp:320,at:.15}),this.osc(58,s,2.4,.3,"sawtooth",{to:36,lp:260,at:.2}),this.noise(s,1.8,.16,180,700,"lowpass");break;case"still":[12,11,9,7,5].forEach((o,l)=>this.osc(a(o),s+l*.05,1.6,.05)),this.osc(900,s,1.1,.07,"sine",{to:70}),this.noise(s,.9,.1,8e3,900);break;case"meteor":this.noise(s,.75,.13,3600,260,"bandpass",.8);break;case"bloom":this.osc(60,s,1.4,.3,"sine",{to:170}),[0,2,4,7,9,12].forEach((o,l)=>{this.osc(a(o),s+l*.06,1.8,.05,"triangle")}),this.noise(s+.2,1.3,.12,500,7e3);break;case"silence":this.osc(260,s,.7,.12,"sawtooth",{to:45,lp:700});break;case"heal":[2,4,7].forEach((o,l)=>this.osc(a(o+2),s+l*.05,.4,.02));break;case"win":[0,2,4,5,7,9,12].forEach((o,l)=>{this.osc(a(o),s+l*.13,1.5,.08,"triangle"),this.osc(a(o)/2,s+l*.13,1.2,.04,"sawtooth",{lp:1200})});break;case"lose":[7,5,4,2,0].forEach((o,l)=>this.osc(a(o)/2,s+l*.26,1.3,.09,"triangle"));break}}};var Rt=i=>document.getElementById(i),Jn=(i,t)=>i+Math.random()*(t-i),$t=new Uc,ot=new Sc(Rt("gl")),Sp=new Ac(ot),Q=new Nc(ot),ln=new Pc,to=Rt("ov"),Oe=to.getContext("2d");ot.scene.add(ln.g);var Vt={tw:new Map,en:new Map,dead:[],shots:new Map,beams:new Map,floats:[],drops:new Map,marks:[]},ft=null,oe=null,Kn=0,Ks="normal",fn="menu",Zs=1,Zi=!1,nn=null,ps=null,vn=null,de=null,Rn=null,ja=1,vs=0,Ys=0,Uu=null,ms=1,io=0,Bc=0,Js=0,Gc={},Vn=null,zc=0;var _p=0,fi={};try{fi=JSON.parse(localStorage.getItem("night_garden")||"{}")}catch{}var wp={meteor:'<circle cx="9" cy="15" r="5"/><path d="M13 11l7-7M15 14l5-4M10 9l4-5"/>',still:'<path d="M12 2v20M3.5 7l17 10M20.5 7l-17 10M12 5l-2.500-2M12 5l2.500-2M12 19l-2.500 2M12 19l2.500 2"/>',bloom:'<circle cx="12" cy="12" r="3"/><path d="M12 9c-3-3-2-6 0-7 2 1 3 4 0 7zM12 15c3 3 2 6 0 7-2-1-3-4 0-7zM9 12c-3 3-6 2-7 0 1-2 4-3 7 0zM15 12c3-3 6-2 7 0-1 2-4 3-7 0z"/>',pause:'<path d="M8 5v14M16 5v14"/>',play:'<path d="M7 4l13 8-13 8z"/>',snd:'<path d="M4 9v6h4l5 4V5L8 9zM17 9c1.500 2 1.500 4 0 6"/>',mute:'<path d="M4 9v6h4l5 4V5L8 9zM17 10l4 4M21 10l-4 4"/>',home:'<path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z"/>',star:'<path d="M12 2l3 6.600 7 .8-5.200 4.800 1.400 7L12 17.700 5.800 21.200l1.400-7L2 9.400l7-.8z"/>'},$s=i=>`<svg viewBox="0 0 24 24">${wp[i]}</svg>`;function eo(i,t,e){let n=eo.s||(eo.s=(()=>{let r=new Bi,a=new Vi("#fff0d8",3.2),o=new Vi("#8a9aff",2.4);return a.position.set(-3,5,5),o.position.set(4,3,-5),r.add(a,o,new Ds("#c0ccff","#443366",1.5)),r})()),s=new hn(24,1,.1,50);return n.environment=ot.scene.environment,n.environmentIntensity=.7,n.add(i),i.traverse(r=>{r.material?.isShaderMaterial?r.visible=!1:r.material?.blending===Ye&&(r.material.blending=ri,r.userData.nb=1)}),s.position.set(e*.16,t+e*.36,e),s.lookAt(0,t,0),ot.r.setRenderTarget(null),ot.r.clear(),ot.r.render(n,s),n.remove(i),i.traverse(r=>{r.material?.isShaderMaterial&&(r.visible=!0),r.userData.nb&&(r.material.blending=Ye)}),ot.r.domElement.toDataURL()}var vp=new MessageChannel,yp=()=>new Promise(i=>{vp.port1.onmessage=i,vp.port2.postMessage(0)});async function c1(){Sp.apply(oi.garden);let i=performance.now(),t=Xa.length*3+Object.keys(Nn).length,e=0,n=()=>{Rt("lb").style.width=++e/t*100+"%"};ot.r.setPixelRatio(1),ot.r.setSize(192,192,!1);let s=[];for(let o of Xa)for(let l=0;l<3;l++){let c=new Wr({kind:o,lv:l,x:0,z:0,aim:.35});for(let h=0;h<60;h++)c.update(.05,1);l===1&&(Gc[o]=eo(c.root,.62,4.1)),l===2&&s.push(c),n(),await yp()}for(let o in Nn){let l=new Ja(o);for(let h=0;h<8;h++)l.update(.05);let c=Nn[o].boss;Gc[o]=eo(l.root,(c?.78:.34)+(l.alt||0),c?6.4:2.9),s.push(l),n(),await yp()}let r=performance.now();ot.resize(),so(0);let a=performance.now();Ws.stage=()=>[r-i,a-r,performance.now()-a].map(Math.round),s.forEach((o,l)=>{o.root.position.set(l%7*1.5-5,0,(l/7|0)*1.5-3),ot.scene.add(o.root)}),Q.burst(0,1,0,{n:4,c:"#fff"}),Q.smoke(0,1,0),Q.ring(0,0,1,"#fff"),Q.scorch(0,0,1),Q.pillar(0,0,1,"#fff"),Q.dome(0,0,0,1,"#fff"),Q.bolt([0,1,0],[1,1,0],"#fff"),Ap(.016),ot.render(.016,.016),s.forEach(o=>{ot.scene.remove(o.root),o.dispose()}),Q.clear(),Ws.stage=Ws.stage()}function h1(){for(let i of[Vt.tw,Vt.en]){for(let t of i.values())ot.scene.remove(t.root),t.dispose();i.clear()}for(let i of Vt.dead)ot.scene.remove(i.root),i.dispose();Vt.dead.length=0;for(let i of Vt.shots.values())i.m&&Q.sc.remove(i.m);Vt.shots.clear();for(let i of Vt.beams.values())i.on=!1;Vt.beams.clear(),Vt.floats.length=0,Vt.drops.clear(),Vt.marks.length=0,Q.clear(),Vn=null,Rt("boss").hidden=!0,vn=null,Rt("panel").hidden=!0,ys(null),js(null)}function so(i){Kn=i,h1(),oe?.dispose();let t=Ci[i],e=oi[t.theme];Sp.apply(e),ft=new _c(t,Ks,Rt("endless").checked,zu),oe=new Rc(ot,t,ft),ln.g.position.set(oe.hx,.22,oe.hz),ln.hp=1,ln.joy=0,$t.scale=e.scale,$t.root=e.root,Ie.still.value=zc=0,document.documentElement.style.setProperty("--hor",e.hor)}var Fu=!1;function gs(i){if(Fu)return;Fu=!0;let t=performance.now(),e=!1,n=()=>{let s=(performance.now()-t)/260;s<1?ot.u.uFade.value=1-s:(e||(ot.u.uFade.value=0,e=!0,i(),gs.b=performance.now()),ot.u.uFade.value=Math.min(1,(performance.now()-gs.b)/420)),ot.u.uFade.value<1||!e?setTimeout(n,16):Fu=!1};n()}function Mp(){fn="menu",document.body.className="menu",Rt("end").hidden=!0,Zi=!1,$t.mood=0,io=0,ms=1,$u(),so(Kn)}function Vc(){$t.init(),fn="play",document.body.className="",so(Kn),Zi=!1,Zs=1,Bc=0,Js=0,Ys=0,vs=0,ms=1,io=0,v1(),Rt("end").hidden=!0,$t.play("wave"),ot.lag=1.5,setTimeout(()=>ot.lag=3.2,2600),Hu(Ci[Kn].name,`${Or[Ks].name} · ${ft.endless?"无尽":Ci[Kn].waves+" 波"}`,"#ffd36a"),fi.seen||u1()}function u1(){[[2600,"选一张塔卡，再点亮起来的格子种下去"],[7200,"发光的符文格是光脉，塔种上去更强"],[11800,"准备好了就点上方的「开始」"]].forEach(([t,e])=>setTimeout(()=>fn==="play"&&ft.wave===0&&_s(e),t)),fi.seen=1,Vu()}var Vu=()=>{try{localStorage.setItem("night_garden",JSON.stringify(fi))}catch{}},Qt={x:0,y:0,z:0},Wn=i=>(i.D.fly?1:.38)*(i.D.boss&&!i.D.fly?1.9:1),Tp={light:"#fff0b0",frost:"#9feaff",shock:"#c8a4ff",fire:"#ffa04a"};function zu(i){switch(i.e){case"build":{let t=new Wr(i.t,Q);Vt.tw.set(i.t,t),ot.scene.add(t.root),oe.syncCells();let e=be[i.t.kind].color;Q.ring(i.t.x,i.t.z,1.3,e),Q.burst(i.t.x,.3,i.t.z,{n:34,c:e,c2:"#ffffff",v:3.2,up:1.4,g:5,l:.8,s:.05}),Q.smoke(i.t.x,.15,i.t.z,"#8a7ab0",.3,7,1),Q.light(i.t.x,1,i.t.z,e,16,.6),oe.blast(i.t.x,i.t.z,.7,2.2),i.t.ley&&(Q.pillar(i.t.x,i.t.z,.4,oi[Ci[Kn].theme].vein,1,5,1.2),_s("光脉加持：伤害 +25%，射程 +12%")),$t.play("build"),ot.shake+=.16;break}case"upgrade":{let t=Vt.tw.get(i.t),e=be[i.t.kind].color;t.make(i.t.lv),Q.pillar(i.t.x,i.t.z,.52,e,.9,7,1.6),Q.ring(i.t.x,i.t.z,1.8,e,{d:.8}),Q.burst(i.t.x,.4,i.t.z,{n:50,c:e,c2:"#fff7d0",v:1.6,up:3.6,g:1,l:1.2,s:.05,w:6}),Q.light(i.t.x,1.2,i.t.z,e,26,.7),oe.blast(i.t.x,i.t.z,.8,2.6),ot.wave(i.t.x,.6,i.t.z,.35),$t.play("up");break}case"sell":{let t=Vt.tw.get(i.t);ot.scene.remove(t.root),t.dispose(),Vt.tw.delete(i.t),Vt.beams.delete(i.t),oe.syncCells(),Q.burst(i.t.x,.5,i.t.z,{n:30,c:"#ffd36a",v:2,up:2,g:5}),Q.smoke(i.t.x,.3,i.t.z,"#8a7ab0",.35,8,.8),ds(i.t.x,1,i.t.z,"+"+i.g,"#ffdc80",20),$t.play("sell");break}case"wave":{let t=i.boss&&Nn[i.boss];oe.U.uPulse.value=1,oe.ports.forEach(e=>e.o=1.4),t?($t.play("boss"),Hu(t.name,"来了",t.color),Uu=i.boss):(Hu(`第 ${i.w} 波`,ft.endless?"无尽长夜":i.w===Ci[Kn].waves?"最后一波":"噬光族出动","#b98cff"),$t.play("wave")),$t.mood=t?2:1;break}case"early":_s(`提前迎战，多得 ${i.g} 光尘`),$t.play("coin");break;case"waveEnd":_s(`第 ${i.w} 波守住了，获得 ${i.g} 光尘`),$t.mood=0,ln.joy=1.6,$t.play("coin");break;case"spawn":{let t=i.en,e=new Ja(t.k,t,{path:ft.paths[t.p]});Vt.en.set(t,e),ot.scene.add(e.root);let n=oe.ports[t.p];t.d<.1&&(n.o=1,Q.burst(n.x,.6,n.z,{n:12,c:"#b45aff",c2:"#ff8af0",v:1.8,l:.5})),e.tr=e.trail?Q.trail(e.trail,.12,16,.9):null,e.dot=0,e.dotT=0,t.D.boss&&(Vn=t,Rt("boss").hidden=!1,Rt("bossName").textContent=t.D.name,Uu===t.k&&(Uu=null,Ys=2.4,vs=2.2,ot.shake+=.9,ot.wave(n.x,.8,n.z,1.2,1.1),Q.ring(n.x,n.z,4,t.D.color,{d:1.2}),Q.pillar(n.x-.3,n.z-.5,.45,t.D.color,.6,14,.5),oe.blast(n.x,n.z,1.4,7,1.3),Q.light(n.x,1.2,n.z,t.D.color,40,1.4,8)));break}case"fire":f1(i);break;case"shot":{let t=i.s;Vt.tw.get(t.src).muzzle(Qt),t.x=Qt.x,t.y=Qt.y,t.z=Qt.z;let e=be[t.src.kind].color;Vt.shots.set(t,{tr:Q.trail(t.type==="bomb"?"#ff8a2a":e,t.type==="arrow"?.05:t.type==="seed"?.03:.12,t.type==="seed"?16:10,1.8),c:hi(e),m:t.type==="bomb"?Q.bomb():null});break}case"impact":Q.burst(i.s.x,i.s.y,i.s.z,{n:i.s.type==="arrow"?8:5,c:be[i.s.src.kind].color,c2:"#ffffff",v:2.4,l:.32,s:.04,g:3}),$t.play("hit",.06);break;case"fizzle":Q.burst(i.s.x,i.s.y,i.s.z,{n:3,c:"#fff",v:.7,l:.4,s:.03});break;case"boom":Q.ring(i.x,i.z,i.r*1.25,"#ff8a2a",{d:.45,k:3}),Q.burst(i.x,.25,i.z,{n:34,c:"#ff7a1a",c2:"#ffe28a",v:4.4,up:2,g:9,l:.75,s:.075,k:3,fl:1}),Q.burst(i.x,.25,i.z,{n:9,c:"#ffb050",v:1.1,l:.32,s:.42,st:0,ty:0,k:1.3}),Q.smoke(i.x,.3,i.z,"#4a3850",.42,8,1.3),Q.scorch(i.x,i.z,i.r*.85),Q.light(i.x,.8,i.z,"#ff8a3a",34,.4),oe.blast(i.x,i.z,1,i.r*2.2,.6),ot.wave(i.x,.3,i.z,.28,.45),ot.shake+=.14+i.lv*.05,$t.play("boom");break;case"hit":{let t=Vt.en.get(i.en);if(!t)break;i.tick?(t.flash=Math.max(t.flash,.22),t.dot+=i.dmg):(t.flash=1,t.numD=(t.numD||0)+i.dmg,t.numC=Tp[i.el],t.numT??(t.numT=.16),i.en.hp<=0&&Ep(i.en,t)),i.combo&&Ie.time.value-(zu.ct||0)>.35&&Ie.time.value-(t.comboT||-9)>1.6&&(zu.ct=t.comboT=Ie.time.value,ds(i.en.x,Wn(i.en)+.85,i.en.z,i.combo,i.combo==="碎冰"?"#a8f0ff":"#d8b0ff",22,1),Q.burst(i.en.x,Wn(i.en),i.en.z,{n:12,c:"#bff4ff",c2:"#ffffff",v:3,l:.5,s:.05,ty:2,g:4}));break}case"freeze":Q.burst(i.en.x,Wn(i.en),i.en.z,{n:10,c:"#c8f6ff",v:1.4,ty:2,s:.09,l:.6});break;case"heal":{let t=Vt.en.get(i.en);t&&(t.cast=.8),Q.ring(i.en.x,i.en.z,1.7,"#ff9a6a",{d:.8,k:1.2}),Q.burst(i.en.x,.6,i.en.z,{n:16,c:"#ffb08a",v:1.4,up:1,l:.9}),$t.play("heal");break}case"silence":{let t=Vt.en.get(i.en);t&&(t.cast=1),Q.ring(i.en.x,i.en.z,2.3,"#a02aff",{d:.9,k:2,ty:1,w:.2}),Q.burst(i.en.x,.7,i.en.z,{n:40,c:"#7a2aff",c2:"#ff4a8a",v:5,l:.6,flat:1}),ot.wave(i.en.x,.6,i.en.z,.7,.8),ot.shake+=.35,$t.play("silence"),oe.blast(i.en.x,i.en.z,1,3);break}case"summon":{let t=Vt.en.get(i.en);t&&(t.cast=1),Q.pillar(i.en.x,i.en.z,.9,"#b04aff",.8,6,1);break}case"rage":_s("无光之王暴怒了，加速冲刺！"),ot.shake+=.7,ot.wave(i.en.x,1,i.en.z,1.2,1),Q.ring(i.en.x,i.en.z,4,"#ff4ae0",{d:1}),$t.play("boss");break;case"kill":d1(i);break;case"bite":{let t=Vt.en.get(i.en);t&&(Vt.en.delete(i.en),t.tr&&(t.tr.on=!1),t.die(),Vt.dead.push(t)),ln.hurt=1,ln.hp=ft.hp/10,ot.shake+=.8,ot.wave(oe.hx,.8,oe.hz,1,.8),Q.burst(oe.hx,.8,oe.hz,{n:40,c:"#ff5a8a",c2:"#ffd08a",v:3.6,g:4,up:1}),Q.ring(oe.hx,oe.hz,2.4,"#ff3a6a"),ds(oe.hx,1.7,oe.hz,"-"+i.b,"#ff6a8a",38,1),$t.play("bite");break}case"drop":Vt.drops.set(i.d,{t:0}),Q.pillar(i.d.x,i.d.z,.16,"#ffe07a",.7,3,1.2);break;case"dropEnd":Vt.drops.delete(i.d);break;case"collect":Vt.drops.delete(i.d),ds(i.d.x,.9,i.d.z,"+"+i.g,"#ffe07a",24),Q.burst(i.d.x,.5,i.d.z,{n:26,c:"#ffe07a",c2:"#fff",v:2.4,up:1.5,g:4,ty:2,s:.09}),$t.play("coin");break;case"honey":{let t=Vt.tw.get(i.t);t.kick=1,ds(i.t.x,1.4,i.t.z,"+"+i.g,"#ffdc6a",19),Q.burst(i.t.x,.8,i.t.z,{n:14,c:"#ffd04a",v:1.3,up:1.4,l:.9,w:5});break}case"starMark":{Vt.marks.push({en:i.en,m:Q.ring(i.en.x,i.en.z,.75,"#a8c4ff",{ty:2,d:i.delay,k:1.8}),t:i.delay});break}case"starHit":Q.pillar(i.x,i.z,i.r*.62,"#9ab8ff",.75,20,2.4),Q.ring(i.x,i.z,i.r*3,"#a8c4ff",{d:.7,k:2.6}),Q.burst(i.x,.3,i.z,{n:44,c:"#a8c4ff",c2:"#fff6d0",v:5,up:2.4,g:7,l:.9,s:.1,ty:2}),Q.burst(i.x,.3,i.z,{n:26,c:"#dfe8ff",v:6,l:.4,flat:1,st:.09}),Q.light(i.x,1.2,i.z,"#a8c4ff",50,.55,6),Q.scorch(i.x,i.z,.6,"#10183a"),oe.blast(i.x,i.z,1.2,3.4),ot.wave(i.x,.3,i.z,.6,.6),ot.shake+=.32,$t.play("starHit");break;case"meteor":Q.meteor(i.x,i.z,i.delay),i.i===0&&($t.play("meteor"),Q.ring(i.x,i.z,un.meteor.r,"#ff7a3a",{ty:2,d:1.5,k:1.6}));break;case"meteorHit":Q.ring(i.x,i.z,1.5,"#ff7a2a",{k:3.4,d:.5}),Q.burst(i.x,.3,i.z,{n:44,c:"#ff6a1a",c2:"#ffe89a",v:5.6,up:3,g:10,l:.9,s:.09,k:3.4,fl:1}),Q.burst(i.x,.3,i.z,{n:9,c:"#ffc060",v:1.4,l:.34,s:.6,st:0,ty:0,k:1.5}),Q.smoke(i.x,.4,i.z,"#4a3246",.6,9,1.8),Q.scorch(i.x,i.z,1),Q.light(i.x,1,i.z,"#ff8a3a",60,.45,6),oe.blast(i.x,i.z,1.5,3.6),ot.wave(i.x,.3,i.z,.75,.6),ot.shake+=.42,$t.play("boom",.03);break;case"still":{let t=[oe.hx,oe.hz];Q.ring(...t,15,"#8ae4ff",{d:1.4,k:2.4,w:.05}),Q.dome(t[0],0,t[1],13,"#6ad0ff",1.3,.9),ot.wave(t[0],.5,t[1],1.3,1.1),oe.blast(...t,1,14,1.2);for(let e of ft.enemies)Q.burst(e.x,Wn(e),e.z,{n:14,c:"#d0f8ff",v:1.5,ty:2,s:.1,l:1.2,d:4});$t.play("still");break}case"bloom":Q.pillar(i.x,i.z,.9,"#ffd06a",1.7,22,2),Q.dome(i.x,.2,i.z,15,"#ffc86a",1.9,1.1);for(let t=0;t<4;t++)setTimeout(()=>{Q.ring(i.x,i.z,15,["#ffd36a","#ff8ac0","#a88aff","#6affd0"][t],{d:1.7,k:2.4,w:.045})},t*110);ot.wave(i.x,.6,i.z,1.8,1.3),oe.blast(i.x,i.z,1.6,16,1.6),oe.U.uPulse.value=1.6,Q.light(i.x,2,i.z,"#ffcf7a",90,1.5,14);for(let t=0;t<260;t++){let e=Jn(0,6.28),n=Jn(2,10);Q.p.add({x:i.x,y:Jn(.4,1.2),z:i.z,vx:Math.cos(e)*n,vy:Jn(.3,3),vz:Math.sin(e)*n,s:Jn(.06,.13),s1:.02,c:hi(["#ffd36a","#ff9ac8","#fff2c0","#9affd8"][t%4]),k:1.7,l:Jn(1.2,2.6),g:.7,d:1.1,ty:4,w:5})}ln.joy=2.2,ln.pulse=1.6,ot.shake+=.6,vs=.5,$t.play("bloom");break;case"over":Js=.001,document.body.classList.add("over"),vs=1.6,i.win?(ln.joy=99,$t.play("win")):$t.play("lose"),$t.mood=0,ys(null),js(null),Ms(null);break}}function f1(i){let t=i.t,e=Vt.tw.get(t);if(!e)return;e.kick=1;let n=be[t.kind].color;if(e.muzzle(Qt),t.kind==="bell")Q.ring(t.x,t.z,t.range,"#8ae8ff",{d:.75,k:1.6,ty:1,w:.16}),Q.burst(t.x,.75,t.z,{n:22,c:"#c8f8ff",c2:"#7ad8ff",v:t.range*1.7,l:.75,s:.075,ty:2,flat:1,d:2.8}),oe.blast(t.x,t.z,.35,t.range,.8);else if(t.kind==="shroom"){let s=[Qt.x,Qt.y,Qt.z];i.chain.forEach((a,o)=>{let l=[a.x,Wn(a.en),a.z];Q.bolt(s,l,o?"#a88aff":"#c0a4ff",.085-o*.008),Q.burst(...l,{n:9,c:"#d8c4ff",v:3.2,l:.28,s:.04,st:.08}),s=l}),Q.light(Qt.x,Qt.y,Qt.z,n,20,.22);let r=i.chain[0];Q.light(r.x,.9,r.z,n,16,.22)}else t.kind==="pumpkin"?(Q.burst(Qt.x,Qt.y,Qt.z,{n:14,c:"#ffb050",v:2,up:1.4,l:.35,s:.07,k:3}),Q.smoke(Qt.x,Qt.y,Qt.z,"#6a5a70",.2,4,.6),Q.light(Qt.x,Qt.y,Qt.z,n,14,.2)):t.kind==="dande"?Q.burst(Qt.x,Qt.y,Qt.z,{n:16,c:"#fff2c8",v:1.2,l:1.4,s:.035,g:-.2,w:5}):t.kind==="star"?(Q.burst(Qt.x,Qt.y,Qt.z,{n:16,c:"#c8d8ff",v:.8,up:3.4,l:.8,s:.08,ty:2}),Q.pillar(t.x,t.z,.09,"#8fb4ff",.5,16,2)):t.kind==="bow"&&Q.burst(Qt.x,Qt.y,Qt.z,{n:4,c:n,v:1.2,l:.2,s:.05});$t.play(t.kind,.07)}function d1({en:i,g:t,el:e}){let n=Vt.en.get(i);if(!n)return;Vt.en.delete(i),n.tr&&(n.tr.on=!1),n.die(),Vt.dead.push(n);let s=Wn(i),r=i.D.color,a=i.D.boss,o=i.k==="jellet";Q.burst(i.x,s,i.z,{n:a?150:o?8:24,c:r,c2:Tp[e]||"#fff",v:a?7:3.4,up:1,g:4,l:a?1.5:.75,s:a?.11:.062,k:2.6}),Q.ring(i.x,i.z,a?6:o?.6:1.1,r,{d:a?1.2:.45,k:a?3:1.7}),o||Q.light(i.x,s,i.z,r,a?80:13,a?1.3:.3,a?9:4),ds(i.x,s+.2,i.z,"+"+t,"#ffd97a",a?32:15);for(let l=0;l<(a?26:o?1:3);l++)Q.orb(i.x,s,i.z,oe.hx,1.45,oe.hz,r,()=>{ln.pulse=Math.min(.9,ln.pulse+.22),$t.play("orb",.06)});oe.blast(i.x,i.z,a?1.6:.35,a?8:1.4,a?1.4:.5),a?(vs=1.3,ot.shake+=1,ot.wave(i.x,s,i.z,1.8,1.4),Q.pillar(i.x,i.z,1,r,1.4,20,2.2),Q.dome(i.x,.5,i.z,5,r,1.1,1),$t.play("starHit"),$t.play("boom"),i===Vn&&(Vn=ft.enemies.find(l=>l.D.boss&&!l.dead&&l!==i)||null,Rt("boss").hidden=!Vn,Vn?Rt("bossName").textContent=Vn.D.name:$t.mood=1)):$t.play("kill",.05)}function Ep(i,t){t.numD&&(ds(i.x,Wn(i)+.45,i.z,Math.round(t.numD),t.numC,Math.min(28,13+Math.sqrt(t.numD)*.55)),t.numD=0,t.numT=void 0)}function ds(i,t,e,n,s,r=18,a=0){Vt.floats.length>70&&Vt.floats.shift(),Vt.floats.push({x:i+Jn(-.3,.3),y:t+Jn(0,.3),z:e,s:String(n),c:s,size:r,t:0,d:a?1.1:.75,vx:Jn(-14,14)})}var Ke={x:0,y:0};function Ap(i){let t=Ie.time.value;Q.update(i,ot.cam.position);for(let[e,n]of Vt.shots){if(e.dead){n.tr.on=!1,n.m&&Q.sc.remove(n.m),Vt.shots.delete(e);continue}e.delay>0||(Q.push(n.tr,e.x,e.y,e.z),n.m?(n.m.position.set(e.x,e.y,e.z),n.m.rotation.set(t*7,t*5,0),Math.random()<.7&&Q.burst(e.x,e.y,e.z,{n:1,c:"#ffae4a",v:.5,l:.4,s:.06,st:0})):Q.one({x:e.x,y:e.y,z:e.z,s:e.type==="arrow"?.15:.1,s1:.1,c:n.c,k:2.6,ty:1}))}for(let[e,n]of Vt.tw)if(e.kind==="prism"&&e.target&&!e.target.dead&&!(e.silence>0)){n.muzzle(Qt);let s=(r,a)=>{let o=Wn(r),l=[Qt.x,Qt.y,Qt.z,Qt.x+(r.x-Qt.x)*.5,Qt.y+(o-Qt.y)*.5,Qt.z+(r.z-Qt.z)*.5,r.x,o,r.z],c=t*.35%1,h=e.ramp;fs.setHSL(c,1,.6),Q.rb.strip(l,3,a*2.6,a*2.6,[fs.r,fs.g,fs.b],.4+h*.45,1,1,0),Q.rb.strip(l,3,a*.8,a*.8,[1,.35,.85],1.5+h*1.3,1,1,1);for(let u=0;u<2;u++){let f=[],d=t*9+u*3.14,p=Math.hypot(r.x-Qt.x,r.z-Qt.z),_=-(r.z-Qt.z)/p,g=(r.x-Qt.x)/p;for(let m=0;m<=14;m++){let v=m/14,S=Math.sin(v*9-d)*.1*Math.sin(v*3.14)*(.5+h);f.push(Qt.x+(r.x-Qt.x)*v+_*S,Qt.y+(o-Qt.y)*v+Math.cos(v*9-d)*.1*Math.sin(v*3.14),Qt.z+(r.z-Qt.z)*v+g*S)}fs.setHSL((c+.4+u*.3)%1,1,.6),Q.rb.strip(f,15,a*.5,a*.5,[fs.r,fs.g,fs.b],2,1,1,0)}Math.random()<.7&&Q.burst(r.x,o,r.z,{n:2,c:"#ff9ae8",c2:"#fff0a0",v:3,l:.35,s:.045,g:4,st:.08}),Q.one({x:r.x,y:o,z:r.z,s:.3+h*.25,s1:.3,c:[1,.5,.9],k:1.4,ty:1})};s(e.target,.045+e.ramp*.05),e.target2&&s(e.target2,.035),Math.random()<.12&&Q.light(e.target.x,.9,e.target.z,"#ff7ad9",6+e.ramp*14,.3)}if(fn==="play")for(let[e,n]of ft.links||[]){let s=hi(be[e.kind].color),r=hi(be[n.kind].color);Q.rb.strip([e.x,.14,e.z,(e.x+n.x)/2,.2,(e.z+n.z)/2,n.x,.14,n.z],3,.055,.055,[(s[0]+r[0])/2,(s[1]+r[1])/2,(s[2]+r[2])/2],1.2,.8,.8,2)}for(let e of ft.fires)Math.random()<.6&&Q.burst(e.x,.1,e.z,{n:2,c:"#ff7a1a",c2:"#ffd060",v:.5,up:1.5,sp:e.r*.7,l:.7,s:.13,st:.02,ty:1});for(let[e,n]of Vt.drops){n.t+=i;let s=.45+Math.sin(n.t*3)*.09,r=e.t<2.5?.5+.5*Math.sin(n.t*14):1;Q.one({x:e.x,y:s,z:e.z,s:.26*r,s1:.2,c:[1,.78,.3],k:1.8,ty:2,r:n.t}),Q.one({x:e.x,y:s,z:e.z,s:.17,s1:.1,c:[1,.9,.6],k:1.6*r,ty:1}),Math.random()<.15&&Q.burst(e.x,s,e.z,{n:1,c:"#ffe08a",v:.4,up:.7,l:.9,s:.04})}for(let e=Vt.marks.length-1;e>=0;e--){let n=Vt.marks[e];if((n.t-=i)<=0){Vt.marks.splice(e,1);continue}n.m.position.x=n.en.x,n.m.position.z=n.en.z}Q.flush(i)}var fs=new Nt,ui=new fe(new kn(1,96).rotateX(-Math.PI/2),new Me({transparent:!0,depthWrite:!1,blending:Ye,uniforms:{uTime:Ie.time,c:{value:new Nt},R:{value:1}},vertexShader:"varying vec2 p; void main(){ p=position.xz; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"varying vec2 p; uniform vec3 c; uniform float uTime,R; void main(){ float r=length(p),a=atan(p.y,p.x); float e=exp(-abs(r-.985)*R*42.); float d=step(.45,fract(a*R*1.6+uTime*.5))*exp(-abs(r-.93)*R*60.); float s=pow(fract(r-uTime*.35),9.)*.10; gl_FragColor=vec4(c*(e*1.5+d*.8+r*r*.10+s*r)*smoothstep(1.,.992,r),1.); }"}));ui.visible=!1;ui.renderOrder=4;ui.position.y=.09;ot.scene.add(ui);function Fc(i,t,e,n){ui.visible=!0,ui.position.x=i,ui.position.z=t,ui.scale.setScalar(e),ui.material.uniforms.c.value.set(n),ui.material.uniforms.R.value=e}function Rp(i){let t=Math.min(2,devicePixelRatio||1);if((to.width!==Math.round(ot.w*t)||to.height!==Math.round(ot.h*t))&&(to.width=Math.round(ot.w*t),to.height=Math.round(ot.h*t)),Oe.setTransform(t,0,0,t,0,0),Oe.clearRect(0,0,ot.w,ot.h),fn!=="menu"){for(let e of ft.enemies){if(e.dead||e.D.boss||e.hp>=e.max)continue;ot.project(e.x,Wn(e)+(e.k==="golem"?.85:.5),e.z,Ke);let n=34*(e.k==="golem"?1.4:1),s=Math.max(0,e.hp/e.max),r=Vt.en.get(e);if(r&&(r.hpv=r.hpv===void 0?1:r.hpv+(s-r.hpv)*Math.min(1,i*6)),Oe.fillStyle="rgba(16,8,40,.75)",Ou(Ke.x-n/2-1.5,Ke.y-4,n+3,7,3.5),Oe.fillStyle="rgba(255,255,255,.75)",Ou(Ke.x-n/2,Ke.y-2.5,n*(r?.hpv??s),4,2),Oe.fillStyle=s>.5?"#7dffb0":s>.25?"#ffd05a":"#ff5f7a",Ou(Ke.x-n/2,Ke.y-2.5,n*s,4,2),e===ft.focus){Oe.strokeStyle="#ffe07a",Oe.lineWidth=2;let a=Ie.time.value*2;Oe.beginPath(),Oe.arc(Ke.x,Ke.y+26,23,a,a+1.8),Oe.stroke(),Oe.beginPath(),Oe.arc(Ke.x,Ke.y+26,23,a+3.14,a+4.94),Oe.stroke()}}Oe.textAlign="center",Oe.textBaseline="middle",Oe.lineJoin="round";for(let e=Vt.floats.length-1;e>=0;e--){let n=Vt.floats[e];n.t+=i;let s=n.t/n.d;if(s>=1){Vt.floats.splice(e,1);continue}ot.project(n.x,n.y,n.z,Ke);let r=n.size*(s<.14?.5+s/.14*.75:1.25-Math.min(.25,(s-.14)*1.6))*Math.min(1.25,ot.h/800);Oe.globalAlpha=s>.65?(1-s)/.35:1,Oe.font=`${r}px NG, "Microsoft YaHei"`,Oe.lineWidth=r*.17,Oe.strokeStyle="rgba(28,10,58,.85)";let a=Ke.y-(1-(1-s)**3)*34,o=Ke.x+n.vx*s;Oe.strokeText(n.s,o,a),Oe.fillStyle=n.c,Oe.fillText(n.s,o,a)}Oe.globalAlpha=1}}function Ou(i,t,e,n,s){e<=0||(Oe.beginPath(),Oe.roundRect(i,t,e,n,Math.min(s,e/2)),Oe.fill())}var ku=performance.now();function Cp(){requestAnimationFrame(Cp);let i=performance.now(),t=Math.min(.05,(i-ku)/1e3);ku=i,Zi?(ot.render(0,t),Rp(0)):Pp(t)}function Pp(i){vs=Math.max(0,vs-i),ja+=((vs>0?.22:1)-ja)*Math.min(1,i*9);let t=i*(fn==="play"?Zs:1)*ja;if(Ie.time.value+=i*(.4+.6*ja),fn==="play")for(Bc+=t;Bc>=1/60;)Bc-=1/60,ft.step(1/60);zc+=((ft.stillT>0?1:0)-zc)*Math.min(1,i*6),Ie.still.value=zc;let e=Ie.time.value;for(let n of Vt.tw.values())n.update(t,e);for(let[n,s]of Vt.en)s.update(t,ft.stillT>0),s.dot>0&&(s.dotT+=t)>.36&&(ds(n.x,Wn(n)+.45,n.z,Math.round(s.dot),"#ffb4ee",17),s.dot=0,s.dotT=0),s.numD&&(s.numT-=t)<=0&&Ep(n,s),s.tr&&Q.push(s.tr,n.x,Wn(n),n.z),n.burnT>0&&Math.random()<t*14&&Q.burst(n.x,Wn(n),n.z,{n:1,c:"#ff8a2a",c2:"#ffd060",v:.3,up:1.2,sp:.16,l:.5,s:.09,st:0}),n.D.boss&&Math.random()<t*16&&Q.burst(n.x,.5,n.z,{n:1,c:n.D.color,v:.8,up:1,sp:.5,l:1,s:.05});for(let n=Vt.dead.length-1;n>=0;n--)Vt.dead[n].update(i*Math.max(.35,ja))||(ot.scene.remove(Vt.dead[n].root),Vt.dead[n].dispose(),Vt.dead.splice(n,1));ln.look.x+=((fn==="play"?Math.max(-1,Math.min(1,((de?.x??0)-oe.hx)/5)):ot.mouse.x)-ln.look.x)*Math.min(1,i*4),ln.look.y+=(ot.mouse.y-ln.look.y)*Math.min(1,i*4),ln.update(i,e),oe.update(i,e),ot.u.uHurt.value=Math.max(ln.hurt*.75,fn==="play"&&ft.hp<=3?.18+Math.sin(e*4)*.08:0),g1(i),Ap(t),p1(i),ot.render(t,i),Rp(i),fn==="play"&&Wc(i)}function p1(i){let t=ot.want;if(Ys=Math.max(0,Ys-i),document.body.classList.toggle("cine",Ys>0&&fn==="play"),fn==="menu"){let e=performance.now()/1e3;Object.assign(t,{yaw:.42+Math.sin(e*.07)*.55,pitch:.17+Math.sin(e*.11)*.03,dist:ot.fitDist()*.98,x:.6,y:.4,z:0}),ot.u.uTilt.value=0}else if(Js>0){if(Js+=i,Object.assign(t,{yaw:.25+Js*.12,pitch:.3,dist:9,x:oe.hx,y:1,z:oe.hz}),ot.lag=1.6,ft.over==="win"&&Math.random()<i*5){let e=Jn(0,6.28),n=Jn(1,4),s=["#ffd36a","#ff7ac0","#7affd8","#a88aff"][Math.random()*4|0],r=oe.hx+Math.cos(e)*n,a=oe.hz+Math.sin(e)*n,o=Jn(2,3.6);Q.burst(r,o,a,{n:70,c:s,c2:"#fff",v:4,g:2.4,l:1.4,s:.07,d:1.8}),Q.light(r,o,a,s,20,.5),$t.play("kill")}Js>2.8&&Rt("end").hidden&&y1()}else Ys>0&&Vn?(Object.assign(t,{yaw:.35,pitch:.42,dist:11,x:Vn.x+.6,y:.8,z:Vn.z}),ot.lag=5):(Object.assign(t,{yaw:io,pitch:1-(1-ms)*.35,dist:ot.fitDist()*ms,x:(1-ms)*(de?.x||0)*.9,y:0,z:.55+(1-ms)*(de?.z||0)*.9}),ot.quality>1&&(ot.u.uTilt.value=.55),Ys<=0&&ot.lag===5&&setTimeout(()=>ot.lag=3.2,900))}var bp=new La,m1=new zn(new D(0,1,0),-.05),Qa=new D,Oc=new et;function Wu(i){if(Oc.set(i.clientX/ot.w*2-1,1-i.clientY/ot.h*2),ot.mouse.x=Oc.x,ot.mouse.y=-Oc.y,bp.setFromCamera(Oc,ot.cam),!bp.ray.intersectPlane(m1,Qa))return de=null;de={x:Qa.x,z:Qa.z,c:Math.floor(Qa.x+14/2),r:Math.floor(Qa.z+9/2)}}function g1(i){let t=oe.U;t.uGrid.value+=((nn?1:0)-t.uGrid.value)*Math.min(1,i*8),ui.visible=!1;let e=t.uHov.value;if(fn!=="play"||Js>0){e.w=0,Rn&&(Rn.root.visible=!1);return}if(nn&&de){let n=ft.canBuild(de.c,de.r),s=de.c>=0&&de.r>=0&&de.c<14&&de.r<9;if(e.set(de.c,de.r,n&&ft.gold>=be[nn].cost?1:0,s?1:0),(!Rn||Rn.kind!==nn)&&(Rn&&(ot.scene.remove(Rn.root),Rn.dispose()),Rn=new Wr({kind:nn,lv:0,x:0,z:0,aim:.3}),ot.scene.add(Rn.root)),Rn.root.visible=n,n){let r=Ai(de.c),a=Ri(de.r);Rn.root.position.set(r,.04+Math.sin(Ie.time.value*4)*.03,a),Rn.update(i,Ie.time.value),Rn.mat.userData.u.uTint.value.setScalar(ft.gold>=be[nn].cost?1:.4),Fc(r,a,be[nn].range[0]*(ft.ley.has(de.c+","+de.r)?1.12:1),be[nn].color)}}else if(e.w=0,Rn&&(Rn.root.visible=!1),ps==="meteor"&&de)Fc(de.x,de.z,un.meteor.r,"#ff7a3a");else if(vn)Fc(vn.x,vn.z,vn.range,be[vn.kind].color),Dp();else if(de){let n=ft.byCell.get(de.c+","+de.r);n&&Fc(n.x,n.z,n.range,be[n.kind].color)}if(de)for(let n of[...Vt.drops.keys()])Math.hypot(n.x-de.x,n.z-de.z)<.6&&ft.collect(n);Rt("gl").style.cursor=ps?"crosshair":nn?"cell":"default"}function ys(i){nn=nn===i?null:i,nn&&(Ms(null),js(null)),document.querySelectorAll(".card").forEach(t=>t.classList.toggle("sel",t.dataset.k===nn))}function js(i){ps=ps===i?null:i,ps&&(ys(null),Ms(null)),document.querySelectorAll(".skill").forEach(t=>t.classList.toggle("sel",t.dataset.k===ps))}function Ip(i){if(!(!nn||!de)){if(!ft.canBuild(de.c,de.r))return $t.play("no");if(ft.gold<be[nn].cost)return Xu();ft.build(nn,de.c,de.r),(!i||ft.gold<be[nn].cost)&&ys(null)}}function Xu(){$t.play("no");let i=Rt("dust");i.classList.remove("no"),i.offsetWidth,i.classList.add("no")}function kc(i){if(fn!=="play"||ft.over)return;if(!(i==="bloom"?ft.energy>=un.bloom.need:ft.cd[i]<=0))return $t.play("no");if(i==="meteor")return js(i);ft.skill(i)}var xs=null,qu=Rt("gl");qu.addEventListener("pointerdown",i=>{if($t.init(),Wu(i),i.button===2){xs={x:i.clientX,y:io,m:0};return}if(fn!=="play"||ft.over)return;if(ps)return ft.skill(ps,de.x,de.z),js(null);if(nn)return Ip(i.shiftKey);if(!de)return;let t=null,e=34;for(let s of ft.enemies){ot.project(s.x,Wn(s),s.z,Ke);let r=Math.hypot(Ke.x-i.clientX,Ke.y-i.clientY);r<e*(s.D.boss?2:1)&&(e=r,t=s)}if(t){ft.focus=ft.focus===t?null:t,ft.focus&&_s("集火："+t.D.name);return}let n=ft.byCell.get(de.c+","+de.r);if(n)Ms(n===vn?null:n),$t.play("ui");else{if(vn)return Ms(null);ft.canBuild(de.c,de.r)&&performance.now()-_p>6e3&&(_p=performance.now(),_s("先在下面选一张塔卡"))}});addEventListener("pointermove",i=>{Wu(i),xs&&(xs.m+=Math.abs(i.movementX||0),io=Math.max(-.9,Math.min(.9,xs.y-(i.clientX-xs.x)*.004)))});addEventListener("pointerup",i=>{if(i.button===2&&xs&&(xs.m<5&&(ys(null),js(null),Ms(null)),xs=null),Hc){let t=Hc;Hc=null,i.target===qu&&Math.hypot(i.clientX-t.x,i.clientY-t.y)>24&&(Wu(i),nn&&Ip(!1))}});var Hc=null;addEventListener("contextmenu",i=>i.preventDefault());qu.addEventListener("wheel",i=>{fn==="play"&&(ms=Math.max(.45,Math.min(1,ms+Math.sign(i.deltaY)*.08)))},{passive:!0});addEventListener("keydown",i=>{if(fn!=="play"){i.key==="Enter"&&Rt("load").hidden&&gs(Vc);return}let t=+i.key-1;if(t>=0&&t<8)return ys(Xa[t]);let e=i.key.toLowerCase();e==="q"?kc("meteor"):e==="w"?kc("still"):e==="e"?kc("bloom"):e===" "?(i.preventDefault(),Yu()):e==="escape"?(ys(null),js(null),Ms(null)):e==="n"?ft.callWave():e==="f"?Rt("spd").click():e==="u"&&vn&&Rt("up")?.click()});document.addEventListener("visibilitychange",()=>{document.hidden&&fn==="play"&&!Zi&&ft.wave>0&&!ft.over&&!window.__test&&Yu()});function Hu(i,t,e){Rt("banner").innerHTML=`<div style="--g:${e}"><b>${i}</b><span>${t}</span></div>`}function _s(i){Rt("toast").innerHTML=`<div>${i}</div>`}function Yu(){Zi=!Zi,Rt("pz").innerHTML=$s(Zi?"play":"pause"),Rt("pz").classList.toggle("on",Zi),Zi&&_s("已暂停，按空格继续")}function x1(){Rt("pips").innerHTML="<i></i>".repeat(10),Rt("sys").innerHTML=`<button id="pz" title="暂停（空格）">${$s("pause")}</button><button id="spd" title="倍速（F）">×1</button><button id="ql" title="画质">高</button><button id="mu" title="声音">${$s($t.on?"snd":"mute")}</button><button id="hm" title="返回">${$s("home")}</button>`,Rt("pz").onclick=Yu,Rt("spd").onclick=()=>{Zs=Zs%3+1,Rt("spd").textContent="×"+Zs,Rt("spd").classList.toggle("on",Zs>1)},Rt("mu").onclick=()=>{$t.init(),Rt("mu").innerHTML=$s($t.toggle()?"snd":"mute")},Rt("hm").onclick=()=>gs(Mp);let i=["低","中","高"],t=n=>{ot.setQuality(n),Q.q=[.45,.75,1][n],Rt("ql").textContent=i[n],fi.q=n,Vu()};Rt("ql").onclick=()=>t((ot.quality+2)%3),fi.q!==void 0&&fi.q!==2&&t(fi.q),Rt("cards").innerHTML=Xa.map((n,s)=>`<button class="card" data-k="${n}" style="--c:${be[n].color}"><img src="${Gc[n]}" alt="" draggable="false"><em>${s+1}</em><b>${be[n].name}</b><span>${be[n].cost}</span></button>`).join(""),document.querySelectorAll(".card").forEach(n=>{let s=n.dataset.k;n.onpointerdown=r=>{r.button||($t.init(),ft.gold<be[s].cost?Xu():$t.play("ui"),ys(s),Hc=nn?{x:r.clientX,y:r.clientY}:null,n.releasePointerCapture?.(r.pointerId))},n.onpointerenter=()=>_1(n,s),n.onpointerleave=()=>Rt("tip").hidden=!0});let e={meteor:"#ff8a3a",still:"#7ae0ff",bloom:"#ffcf5a"};Rt("skills").innerHTML=Object.keys(un).map(n=>`<button class="skill" data-k="${n}" style="--c:${e[n]}">${$s(n)}<em>${un[n].key}</em></button>`).join(""),document.querySelectorAll(".skill").forEach(n=>{let s=n.dataset.k;n.onclick=()=>{$t.init(),kc(s)},n.onpointerenter=()=>{let r=n.getBoundingClientRect(),a=Rt("tip");a.innerHTML=`<h4>${un[s].name}</h4><p>${un[s].desc}</p>`,a.hidden=!1,a.style.left=r.left-140+"px",a.style.top=r.bottom+"px"},n.onpointerleave=()=>Rt("tip").hidden=!0}),Rt("call").onclick=()=>{$t.init(),ft.callWave()},Rt("start").onclick=()=>gs(Vc),Rt("again").onclick=()=>gs(Vc),Rt("home").onclick=()=>gs(Mp),$u()}function Lp(i,t,e){let n=be[i],s=e?e.mul:1,r=e?e.range:n.range[t];return i==="hive"?`<span>产出<b>${n.gold[t]}</b></span><span>间隔<b>${n.cd[t]}s</b></span><span>攻速加成<b>+${Math.round(n.haste[t]*100)}%</b></span>`:`<span>${n.beam?"每秒":"伤害"}<b>${Math.round(n.dmg[t]*s)}${n.seeds?"×"+n.seeds[t]:""}</b></span><span>射程<b>${r.toFixed(1)}</b></span><span>${n.beam?"最高":"间隔"}<b>${n.beam?"×3":n.cd[t]+"s"}</b></span>`}function _1(i,t){let e=be[t],n=i.getBoundingClientRect(),s=Rt("tip");s.innerHTML=`<h4>${e.name}</h4><small>${e.tag}${e.air===!1?" · 不打飞行":""}</small><p>${e.desc}</p><div class="st">${Lp(t,0)}</div><small style="color:#6affc8">满级：${e.up3}</small>`,s.hidden=!1,s.style.left=Math.max(140,Math.min(ot.w-140,n.left+n.width/2))+"px",s.style.top=n.top-30+"px"}function Ms(i){vn=i,Rt("panel").hidden=!i,i&&no()}var Bu={first:"优先打最前面的",strong:"优先打最壮的",near:"优先打最近的"};function no(){let i=vn,t=be[i.kind],e=i.lv>=2,n=e?0:qa(i.kind,i.lv+1),s=[];i.ley&&s.push("光脉 +25%"),i.reso&&s.push(`共鸣 +${i.reso*6}%`),i.haste&&s.push(`攻速 +${Math.round(i.haste*100)}%`),Rt("panel").style.setProperty("--c",t.color),Rt("panel").innerHTML=`<div class="hd"><h4>${t.name}</h4><span class="lv">${[0,1,2].map(r=>`<i class="${r<=i.lv?"on":""}"></i>`).join("")}</span></div><div class="st">${Lp(i.kind,i.lv,i)}</div><div class="no">${s.join(" · ")||(e?t.up3:"满级："+t.up3)}</div><div class="bt"><button id="up" ${e||ft.gold<n?"disabled":""}>${e?"已满级":"升级 "+n}</button><button id="sl">卖 ${Math.round(i.spent*mc)}</button></div>${i.kind==="hive"||i.kind==="bell"?"":`<button id="mode">${Bu[i.mode]}</button>`}`,no.g=ft.gold>=n,Rt("up").onclick=()=>{ft.upgrade(i)?no():Xu()},Rt("sl").onclick=()=>{ft.sell(i),Ms(null)},Rt("mode")&&(Rt("mode").onclick=()=>{let r=Object.keys(Bu);i.mode=r[(r.indexOf(i.mode)+1)%3],Rt("mode").textContent=Bu[i.mode],$t.play("ui")}),Dp()}function Dp(){if(!vn)return;let i=vn.lv<2?qa(vn.kind,vn.lv+1):0;if(ft.gold>=i!==no.g)return no();ot.project(vn.x,0,vn.z,Ke);let t=Rt("panel"),e=t.offsetHeight,n=Ke.x>ot.w-330?-1:1;t.style.left=Ke.x+n*180+"px",t.style.top=Math.max(76,Math.min(ot.h-e-142,Ke.y-e/2))+"px"}var Xr=0,Gu="";function v1(){Xr=ft.gold,Gu="",Rt("lvName").textContent=Ci[Kn].name,Rt("spd").textContent="×1",Rt("spd").classList.remove("on"),Rt("pz").innerHTML=$s("pause"),Rt("pz").classList.remove("on"),Wc(0)}function Wc(i){Xr+=(ft.gold-Xr)*Math.min(1,i*12),Math.abs(Xr-ft.gold)<1&&(Xr=ft.gold);let t=String(Math.round(Xr));Rt("gold").textContent!==t&&(Rt("gold").textContent=t),Wc.hp!==ft.hp&&(Wc.hp=ft.hp,[...Rt("pips").children].forEach((o,l)=>o.classList.toggle("off",l>=ft.hp))),Rt("waveNo").textContent=ft.endless?`${ft.wave} / ∞`:`${ft.wave} / ${Ci[Kn].waves}`;let e=ft.phase==="prep",n=ft._tot=ft.phase==="wave"?Math.max(ft._tot||1,ft.queue.length+ft.enemies.length):0;Rt("wbar").style.width=e?"0%":(1-(ft.queue.length+ft.enemies.length)/n)*100+"%";let s=Rt("call"),r=e?ft.wave===0?"开始":`迎战 ${Math.ceil(ft.prep)}`:"战斗中";s.textContent!==r&&(s.innerHTML=`<span>${r}</span>`),s.disabled=!e,s.classList.toggle("go",e&&ft.wave===0);let a=ft.wave+ft.phase;a!==Gu&&(Gu=a,Rt("next").innerHTML=e?ft.waveList(ft.wave+1).map(o=>`<span title="${Nn[o.k].name}"><img src="${Gc[o.k]}" alt="${Nn[o.k].name}"><em>${o.n*1}</em></span>`).join(""):""),document.querySelectorAll(".card").forEach(o=>o.classList.toggle("poor",ft.gold<be[o.dataset.k].cost)),document.querySelectorAll(".skill").forEach(o=>{let l=o.dataset.k,c=l==="bloom"?ft.energy/un.bloom.need:1-ft.cd[l]/un[l].cd;o.style.setProperty("--p",c.toFixed(3)),o.classList.toggle("rdy",c>=1)}),Vn&&(Rt("bossHp").style.width=Math.max(0,Vn.hp/Vn.max*100)+"%")}function $u(){Rt("levels").innerHTML=Ci.map((i,t)=>{let e=oi[i.theme],n=fi[i.id+Ks];return`<button class="lv-c ${t===Kn?"sel":""}" data-i="${t}" style="--a:${e.gb};--b:${e.mid};--h:${e.seam}"><b>${i.name}</b><p>${i.desc}</p><em>${n?"★".repeat(n.s)||`第${n.w}波`:i.waves+"波"}</em></button>`}).join(""),document.querySelectorAll(".lv-c").forEach(i=>i.onclick=()=>{$t.init(),$t.play("ui");let t=+i.dataset.i;t!==Kn&&(document.querySelectorAll(".lv-c").forEach(e=>e.classList.toggle("sel",e===i)),gs(()=>so(t)))}),Rt("diffs").innerHTML=Object.keys(Or).map(i=>`<button data-k="${i}" class="${i===Ks?"sel":""}">${Or[i].name}</button>`).join(""),document.querySelectorAll("#diffs button").forEach(i=>i.onclick=()=>{Ks=i.dataset.k,$t.init(),$t.play("ui"),$u()})}function y1(){let i=ft.over==="win",t=i?ft.hp>=9?3:ft.hp>=5?2:1:0,e=Ci[Kn].id+Ks,n=fi[e]||{s:0,w:0};fi[e]={s:Math.max(n.s,t),w:Math.max(n.w,ft.wave)},Vu(),Rt("endT").textContent=i?"天亮了":"灯灭了",Rt("stars").innerHTML=[0,1,2].map(r=>`<svg viewBox="0 0 24 24" class="${r<t?"on":""}" style="animation-delay:${.25+r*.22}s">${wp.star}</svg>`).join("");let s=[...ft.towers].sort((r,a)=>a.dealt-r.dealt)[0];Rt("stats").innerHTML=`<span>撑过波数<b>${ft.wave}</b></span><span>击退噬光族<b>${ft.kills}</b></span><span>最佳功臣<b>${s?be[s.kind].name:"无"}</b></span>`,Rt("end").hidden=!1}(async()=>{await Promise.race([document.fonts.load("20px NG","夜光菜园"),new Promise(t=>setTimeout(t,1500))]);let i=performance.now();await c1(),x1(),window.__loadMs=Math.round(performance.now()-i),Rt("load").style.opacity=0,Rt("load").style.pointerEvents="none",setTimeout(()=>Rt("load").hidden=!0,800),ku=performance.now(),Cp()})();window.__ng={get sim(){return ft},st:ot,fx:Q,V:Vt,hero:ln,frame:Pp,start:Vc,loadLevel:so,get world(){return oe},set diff(i){Ks=i},set speed(i){Zs=i},prof:Ws,cam(i){Object.assign(ot.want,i),Object.assign(ot.now,ot.want)},TOWERS:be};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

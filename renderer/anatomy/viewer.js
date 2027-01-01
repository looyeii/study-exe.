(()=>{var ri={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},ai={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},hh=0,ul=1,uh=2;var Xs=1,dh=2,ss=3,oi=0,Ht=1,qt=2,bi=0,rs=1,dl=2,fl=3,pl=4,fh=5;var Si=100,ph=101,mh=102,gh=103,_h=104,xh=200,vh=201,yh=202,Mh=203,ml=204,gl=205,bh=206,Sh=207,Th=208,Eh=209,wh=210,Ah=211,Rh=212,Ch=213,Ph=214,qr=0,Yr=1,Zr=2,Xi=3,Jr=4,Kr=5,$r=6,jr=7,_l=0,Ih=1,Lh=2,An=0,xl=1,vl=2,yl=3,Ml=4,bl=5,Sl=6,Tl=7;var El=300,Gn=301,li=302,qs=303,Ys=304,Qr=1e3,Sn=1001,ea=1002,Mt=1003,Ia=1004;var wl=1005;var Vt=1006,Dh=1007;var Ti=1008;var Yt=1009,Al=1010,Rl=1011,as=1012,La=1013,_n=1014,cn=1015,xn=1016,Da=1017,Na=1018,Ei=1020,Cl=35902,Pl=35899,Il=1021,Ll=1022,vn=1023,En=1026,Rn=1027,Dl=1028,Ua=1029,ci=1030,Fa=1031;var Oa=1033,Zs=33776,Js=33777,Ks=33778,$s=33779,Ba=35840,za=35841,ka=35842,Va=35843,Ga=36196,Ha=37492,Wa=37496,Xa=37488,qa=37489,js=37490,Ya=37491,Za=37808,Ja=37809,Ka=37810,$a=37811,ja=37812,Qa=37813,eo=37814,to=37815,no=37816,io=37817,so=37818,ro=37819,ao=37820,oo=37821,lo=36492,co=36494,ho=36495,uo=36283,fo=36284,Qs=36285,po=36286;var ys=2300,ta=2301,Wr=2302,il=2303,sl=2400,rl=2401,al=2402;var Nh=3200;var mo=0,Uh=1,Hn="",$t="srgb",Ms="srgb-linear",bs="linear",ot="srgb";var Xr=7680;var Fh=519,Oh=512,Bh=513,zh=514,Nl=515,kh=516,Vh=517,Ul=518,Fl=519,Gh=35044;var Ol="300 es",on=2e3,qi=2001;function td(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var nd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(nd.Float16Array=Float16Array);function id(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ss(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Hh(){let i=Ss("canvas");return i.style.display="block",i}var Lc={},Yi=null;function Bl(...i){let e="THREE."+i.shift();Yi?Yi("log",e,...i):console.log(e,...i)}function Wh(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ke(...i){i=Wh(i);let e="THREE."+i.shift();if(Yi)Yi("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function ze(...i){i=Wh(i);let e="THREE."+i.shift();if(Yi)Yi("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Tn(...i){let e=i.join(" ");e in Lc||(Lc[e]=!0,ke(...i))}function Xh(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var qh={[qr]:qr,[Zr]:$r,[Jr]:Jr,[Xi]:Kr,[Yr]:Yr,[$r]:Zr,[jr]:jr,[Kr]:Xi},gn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Ot=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Dc=1234567,gs=Math.PI/180,Zi=180/Math.PI;function os(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ot[i&255]+Ot[i>>8&255]+Ot[i>>16&255]+Ot[i>>24&255]+"-"+Ot[e&255]+Ot[e>>8&255]+"-"+Ot[e>>16&15|64]+Ot[e>>24&255]+"-"+Ot[t&63|128]+Ot[t>>8&255]+"-"+Ot[t>>16&255]+Ot[t>>24&255]+Ot[n&255]+Ot[n>>8&255]+Ot[n>>16&255]+Ot[n>>24&255]).toLowerCase()}function Ze(i,e,t){return Math.max(e,Math.min(t,i))}function zl(i,e){return(i%e+e)%e}function sd(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function rd(i,e,t){return i!==e?(t-i)/(e-i):0}function _s(i,e,t){return(1-t)*i+t*e}function ad(i,e,t,n){return _s(i,e,1-Math.exp(-t*n))}function od(i,e=1){return e-Math.abs(zl(i,e*2)-e)}function ld(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function cd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function hd(i,e){return i+Math.floor(Math.random()*(e-i+1))}function ud(i,e){return i+Math.random()*(e-i)}function dd(i){return i*(.5-Math.random())}function fd(i){i!==void 0&&(Dc=i);let e=Dc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function pd(i){return i*gs}function md(i){return i*Zi}function gd(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function _d(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function er(i){return Math.pow(2,Math.floor(Math.log2(i)))}function xd(i,e,t,n,s){let r=Math.cos,a=Math.sin,l=r(t/2),o=a(t/2),h=r((e+n)/2),c=a((e+n)/2),u=r((e-n)/2),d=a((e-n)/2),f=r((n-e)/2),_=a((n-e)/2);switch(s){case"XYX":i.set(l*c,o*u,o*d,l*h);break;case"YZY":i.set(o*d,l*c,o*u,l*h);break;case"ZXZ":i.set(o*u,o*d,l*c,l*h);break;case"XZX":i.set(l*c,o*_,o*f,l*h);break;case"YXY":i.set(o*f,l*c,o*_,l*h);break;case"ZYZ":i.set(o*_,o*f,l*c,l*h);break;default:ke("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function kl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Yh(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=kl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Zh(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=kl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Vl={DEG2RAD:gs,RAD2DEG:Zi,generateUUID:os,clamp:Ze,euclideanModulo:zl,mapLinear:sd,inverseLerp:rd,lerp:_s,damp:ad,pingpong:od,smoothstep:ld,smootherstep:cd,randInt:hd,randFloat:ud,randFloatSpread:dd,seededRandom:fd,degToRad:pd,radToDeg:md,isPowerOfTwo:gd,ceilPowerOfTwo:_d,floorPowerOfTwo:er,setQuaternionFromProperEuler:xd,normalize:Zh,denormalize:Yh},Yl=class Yl{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Yl.prototype.isVector2=!0;var Ae=Yl,en=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,l){let o=n[s+0],h=n[s+1],c=n[s+2],u=n[s+3],d=r[a+0],f=r[a+1],_=r[a+2],x=r[a+3];if(u!==x||o!==d||h!==f||c!==_){let m=o*d+h*f+c*_+u*x;m<0&&(d=-d,f=-f,_=-_,x=-x,m=-m);let g=1-l;if(m<.9995){let S=Math.acos(m),w=Math.sin(S);g=Math.sin(g*S)/w,l=Math.sin(l*S)/w,o=o*g+d*l,h=h*g+f*l,c=c*g+_*l,u=u*g+x*l}else{o=o*g+d*l,h=h*g+f*l,c=c*g+_*l,u=u*g+x*l;let S=1/Math.sqrt(o*o+h*h+c*c+u*u);o*=S,h*=S,c*=S,u*=S}}e[t]=o,e[t+1]=h,e[t+2]=c,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let l=n[s],o=n[s+1],h=n[s+2],c=n[s+3],u=r[a],d=r[a+1],f=r[a+2],_=r[a+3];return e[t]=l*_+c*u+o*f-h*d,e[t+1]=o*_+c*d+h*u-l*f,e[t+2]=h*_+c*f+l*d-o*u,e[t+3]=c*_-l*u-o*d-h*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,l=Math.cos,o=Math.sin,h=l(n/2),c=l(s/2),u=l(r/2),d=o(n/2),f=o(s/2),_=o(r/2);switch(a){case"XYZ":this._x=d*c*u+h*f*_,this._y=h*f*u-d*c*_,this._z=h*c*_+d*f*u,this._w=h*c*u-d*f*_;break;case"YXZ":this._x=d*c*u+h*f*_,this._y=h*f*u-d*c*_,this._z=h*c*_-d*f*u,this._w=h*c*u+d*f*_;break;case"ZXY":this._x=d*c*u-h*f*_,this._y=h*f*u+d*c*_,this._z=h*c*_+d*f*u,this._w=h*c*u-d*f*_;break;case"ZYX":this._x=d*c*u-h*f*_,this._y=h*f*u+d*c*_,this._z=h*c*_-d*f*u,this._w=h*c*u+d*f*_;break;case"YZX":this._x=d*c*u+h*f*_,this._y=h*f*u+d*c*_,this._z=h*c*_-d*f*u,this._w=h*c*u-d*f*_;break;case"XZY":this._x=d*c*u-h*f*_,this._y=h*f*u-d*c*_,this._z=h*c*_+d*f*u,this._w=h*c*u+d*f*_;break;default:ke("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],l=t[5],o=t[9],h=t[2],c=t[6],u=t[10],d=n+l+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(c-o)*f,this._y=(r-h)*f,this._z=(a-s)*f}else if(n>l&&n>u){let f=2*Math.sqrt(1+n-l-u);this._w=(c-o)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+h)/f}else if(l>u){let f=2*Math.sqrt(1+l-n-u);this._w=(r-h)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(o+c)/f}else{let f=2*Math.sqrt(1+u-n-l);this._w=(a-s)/f,this._x=(r+h)/f,this._y=(o+c)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ze(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,l=t._x,o=t._y,h=t._z,c=t._w;return this._x=n*c+a*l+s*h-r*o,this._y=s*c+a*o+r*l-n*h,this._z=r*c+a*h+n*o-s*l,this._w=a*c-n*l-s*o-r*h,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,l=this.dot(e);l<0&&(n=-n,s=-s,r=-r,a=-a,l=-l);let o=1-t;if(l<.9995){let h=Math.acos(l),c=Math.sin(h);o=Math.sin(o*h)/c,t=Math.sin(t*h)/c,this._x=this._x*o+n*t,this._y=this._y*o+s*t,this._z=this._z*o+r*t,this._w=this._w*o+a*t,this._onChangeCallback()}else this._x=this._x*o+n*t,this._y=this._y*o+s*t,this._z=this._z*o+r*t,this._w=this._w*o+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Zl=class Zl{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Nc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Nc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,l=e.z,o=e.w,h=2*(a*s-l*n),c=2*(l*t-r*s),u=2*(r*n-a*t);return this.x=t+o*h+a*u-l*c,this.y=n+o*c+l*h-r*u,this.z=s+o*u+r*c-a*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,l=t.y,o=t.z;return this.x=s*o-r*l,this.y=r*a-n*o,this.z=n*l-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Lo.copy(this).projectOnVector(e),this.sub(Lo)}reflect(e){return this.sub(Lo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Zl.prototype.isVector3=!0;var L=Zl,Lo=new L,Nc=new en,Jl=class Jl{constructor(e,t,n,s,r,a,l,o,h){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,l,o,h)}set(e,t,n,s,r,a,l,o,h){let c=this.elements;return c[0]=e,c[1]=s,c[2]=l,c[3]=t,c[4]=r,c[5]=o,c[6]=n,c[7]=a,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],l=n[3],o=n[6],h=n[1],c=n[4],u=n[7],d=n[2],f=n[5],_=n[8],x=s[0],m=s[3],g=s[6],S=s[1],w=s[4],T=s[7],A=s[2],b=s[5],p=s[8];return r[0]=a*x+l*S+o*A,r[3]=a*m+l*w+o*b,r[6]=a*g+l*T+o*p,r[1]=h*x+c*S+u*A,r[4]=h*m+c*w+u*b,r[7]=h*g+c*T+u*p,r[2]=d*x+f*S+_*A,r[5]=d*m+f*w+_*b,r[8]=d*g+f*T+_*p,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],l=e[5],o=e[6],h=e[7],c=e[8];return t*a*c-t*l*h-n*r*c+n*l*o+s*r*h-s*a*o}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],l=e[5],o=e[6],h=e[7],c=e[8],u=c*a-l*h,d=l*o-c*r,f=h*r-a*o,_=t*u+n*d+s*f;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/_;return e[0]=u*x,e[1]=(s*h-c*n)*x,e[2]=(l*n-s*a)*x,e[3]=d*x,e[4]=(c*t-s*o)*x,e[5]=(s*r-l*t)*x,e[6]=f*x,e[7]=(n*o-h*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,l){let o=Math.cos(r),h=Math.sin(r);return this.set(n*o,n*h,-n*(o*a+h*l)+a+e,-s*h,s*o,-s*(-h*a+o*l)+l+t,0,0,1),this}scale(e,t){return Tn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Do.makeScale(e,t)),this}rotate(e){return Tn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Do.makeRotation(-e)),this}translate(e,t){return Tn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Do.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Jl.prototype.isMatrix3=!0;var Xe=Jl,Do=new Xe,Uc=new Xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Fc=new Xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function vd(){let i={enabled:!0,workingColorSpace:Ms,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ot&&(s.r=zn(s.r),s.g=zn(s.g),s.b=zn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ot&&(s.r=Wi(s.r),s.g=Wi(s.g),s.b=Wi(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Hn?bs:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ms]:{primaries:e,whitePoint:n,transfer:bs,toXYZ:Uc,fromXYZ:Fc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:$t},outputColorSpaceConfig:{drawingBufferColorSpace:$t}},[$t]:{primaries:e,whitePoint:n,transfer:ot,toXYZ:Uc,fromXYZ:Fc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:$t}}}),i}var nt=vd();function zn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Wi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ii,na=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ii===void 0&&(Ii=Ss("canvas")),Ii.width=e.width,Ii.height=e.height;let s=Ii.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ii}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ss("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=zn(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(zn(t[n]/255)*255):t[n]=zn(t[n]);return{data:t,width:e.width,height:e.height}}else return ke("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},yd=0,Ji=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:yd++}),this.uuid=os(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,l=s.length;a<l;a++)s[a].isDataTexture?r.push(No(s[a].image)):r.push(No(s[a]))}else r=No(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function No(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?na.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ke("Texture: Unable to serialize Texture."),{})}var Md=0,Uo=new L,Wt=class i extends gn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Sn,s=Sn,r=Vt,a=Ti,l=vn,o=Yt,h=i.DEFAULT_ANISOTROPY,c=Hn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Md++}),this.uuid=os(),this.name="",this.source=new Ji(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=l,this.internalFormat=null,this.type=o,this.offset=new Ae(0,0),this.repeat=new Ae(1,1),this.center=new Ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Uo).x}get height(){return this.source.getSize(Uo).y}get depth(){return this.source.getSize(Uo).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){ke(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ke(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==El)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Qr:e.x=e.x-Math.floor(e.x);break;case Sn:e.x=e.x<0?0:1;break;case ea:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Qr:e.y=e.y-Math.floor(e.y);break;case Sn:e.y=e.y<0?0:1;break;case ea:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Wt.DEFAULT_IMAGE=null;Wt.DEFAULT_MAPPING=El;Wt.DEFAULT_ANISOTROPY=1;var Kl=class Kl{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Ze(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,o=e.elements,h=o[0],c=o[4],u=o[8],d=o[1],f=o[5],_=o[9],x=o[2],m=o[6],g=o[10];if(Math.abs(c-d)<.01&&Math.abs(u-x)<.01&&Math.abs(_-m)<.01){if(Math.abs(c+d)<.1&&Math.abs(u+x)<.1&&Math.abs(_+m)<.1&&Math.abs(h+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(h+1)/2,T=(f+1)/2,A=(g+1)/2,b=(c+d)/4,p=(u+x)/4,M=(_+m)/4;return w>T&&w>A?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=b/n,r=p/n):T>A?T<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(T),n=b/s,r=M/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=p/r,s=M/r),this.set(n,s,r,t),this}let S=Math.sqrt((m-_)*(m-_)+(u-x)*(u-x)+(d-c)*(d-c));return Math.abs(S)<.001&&(S=1),this.x=(m-_)/S,this.y=(u-x)/S,this.z=(d-c)/S,this.w=Math.acos((h+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this.w=Ze(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this.w=Ze(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Kl.prototype.isVector4=!0;var ft=Kl,ia=class extends gn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Vt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ft(0,0,e,t),this.scissorTest=!1,this.viewport=new ft(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Wt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Vt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let l=this.textures[r],o=l.images?l.images[0]:l.image;o.width=e,o.height=t,o.depth=n,l.isData3DTexture!==!0&&(l.isArrayTexture=o.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ji(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},tn=class extends ia{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ts=class extends Wt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Mt,this.minFilter=Mt,this.wrapR=Sn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var sa=class extends Wt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Mt,this.minFilter=Mt,this.wrapR=Sn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Pa=class Pa{constructor(e,t,n,s,r,a,l,o,h,c,u,d,f,_,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,l,o,h,c,u,d,f,_,x,m)}set(e,t,n,s,r,a,l,o,h,c,u,d,f,_,x,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=l,g[13]=o,g[2]=h,g[6]=c,g[10]=u,g[14]=d,g[3]=f,g[7]=_,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Pa().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Li.setFromMatrixColumn(e,0).length(),r=1/Li.setFromMatrixColumn(e,1).length(),a=1/Li.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),l=Math.sin(n),o=Math.cos(s),h=Math.sin(s),c=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*c,f=a*u,_=l*c,x=l*u;t[0]=o*c,t[4]=-o*u,t[8]=h,t[1]=f+_*h,t[5]=d-x*h,t[9]=-l*o,t[2]=x-d*h,t[6]=_+f*h,t[10]=a*o}else if(e.order==="YXZ"){let d=o*c,f=o*u,_=h*c,x=h*u;t[0]=d+x*l,t[4]=_*l-f,t[8]=a*h,t[1]=a*u,t[5]=a*c,t[9]=-l,t[2]=f*l-_,t[6]=x+d*l,t[10]=a*o}else if(e.order==="ZXY"){let d=o*c,f=o*u,_=h*c,x=h*u;t[0]=d-x*l,t[4]=-a*u,t[8]=_+f*l,t[1]=f+_*l,t[5]=a*c,t[9]=x-d*l,t[2]=-a*h,t[6]=l,t[10]=a*o}else if(e.order==="ZYX"){let d=a*c,f=a*u,_=l*c,x=l*u;t[0]=o*c,t[4]=_*h-f,t[8]=d*h+x,t[1]=o*u,t[5]=x*h+d,t[9]=f*h-_,t[2]=-h,t[6]=l*o,t[10]=a*o}else if(e.order==="YZX"){let d=a*o,f=a*h,_=l*o,x=l*h;t[0]=o*c,t[4]=x-d*u,t[8]=_*u+f,t[1]=u,t[5]=a*c,t[9]=-l*c,t[2]=-h*c,t[6]=f*u+_,t[10]=d-x*u}else if(e.order==="XZY"){let d=a*o,f=a*h,_=l*o,x=l*h;t[0]=o*c,t[4]=-u,t[8]=h*c,t[1]=d*u+x,t[5]=a*c,t[9]=f*u-_,t[2]=_*u-f,t[6]=l*c,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(bd,e,Sd)}lookAt(e,t,n){let s=this.elements;return Jt.subVectors(e,t),Jt.lengthSq()===0&&(Jt.z=1),Jt.normalize(),Zn.crossVectors(n,Jt),Zn.lengthSq()===0&&(Math.abs(n.z)===1?Jt.x+=1e-4:Jt.z+=1e-4,Jt.normalize(),Zn.crossVectors(n,Jt)),Zn.normalize(),vr.crossVectors(Jt,Zn),s[0]=Zn.x,s[4]=vr.x,s[8]=Jt.x,s[1]=Zn.y,s[5]=vr.y,s[9]=Jt.y,s[2]=Zn.z,s[6]=vr.z,s[10]=Jt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],l=n[4],o=n[8],h=n[12],c=n[1],u=n[5],d=n[9],f=n[13],_=n[2],x=n[6],m=n[10],g=n[14],S=n[3],w=n[7],T=n[11],A=n[15],b=s[0],p=s[4],M=s[8],D=s[12],R=s[1],F=s[5],O=s[9],I=s[13],B=s[2],q=s[6],j=s[10],G=s[14],ee=s[3],Y=s[7],te=s[11],Me=s[15];return r[0]=a*b+l*R+o*B+h*ee,r[4]=a*p+l*F+o*q+h*Y,r[8]=a*M+l*O+o*j+h*te,r[12]=a*D+l*I+o*G+h*Me,r[1]=c*b+u*R+d*B+f*ee,r[5]=c*p+u*F+d*q+f*Y,r[9]=c*M+u*O+d*j+f*te,r[13]=c*D+u*I+d*G+f*Me,r[2]=_*b+x*R+m*B+g*ee,r[6]=_*p+x*F+m*q+g*Y,r[10]=_*M+x*O+m*j+g*te,r[14]=_*D+x*I+m*G+g*Me,r[3]=S*b+w*R+T*B+A*ee,r[7]=S*p+w*F+T*q+A*Y,r[11]=S*M+w*O+T*j+A*te,r[15]=S*D+w*I+T*G+A*Me,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],l=e[5],o=e[9],h=e[13],c=e[2],u=e[6],d=e[10],f=e[14],_=e[3],x=e[7],m=e[11],g=e[15],S=o*f-h*d,w=l*f-h*u,T=l*d-o*u,A=a*f-h*c,b=a*d-o*c,p=a*u-l*c;return t*(x*S-m*w+g*T)-n*(_*S-m*A+g*b)+s*(_*w-x*A+g*p)-r*(_*T-x*b+m*p)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],l=e[9],o=e[2],h=e[6],c=e[10];return t*(a*c-l*h)-n*(r*c-l*o)+s*(r*h-a*o)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],l=e[5],o=e[6],h=e[7],c=e[8],u=e[9],d=e[10],f=e[11],_=e[12],x=e[13],m=e[14],g=e[15],S=t*l-n*a,w=t*o-s*a,T=t*h-r*a,A=n*o-s*l,b=n*h-r*l,p=s*h-r*o,M=c*x-u*_,D=c*m-d*_,R=c*g-f*_,F=u*m-d*x,O=u*g-f*x,I=d*g-f*m,B=S*I-w*O+T*F+A*R-b*D+p*M;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let q=1/B;return e[0]=(l*I-o*O+h*F)*q,e[1]=(s*O-n*I-r*F)*q,e[2]=(x*p-m*b+g*A)*q,e[3]=(d*b-u*p-f*A)*q,e[4]=(o*R-a*I-h*D)*q,e[5]=(t*I-s*R+r*D)*q,e[6]=(m*T-_*p-g*w)*q,e[7]=(c*p-d*T+f*w)*q,e[8]=(a*O-l*R+h*M)*q,e[9]=(n*R-t*O-r*M)*q,e[10]=(_*b-x*T+g*S)*q,e[11]=(u*T-c*b-f*S)*q,e[12]=(l*D-a*F-o*M)*q,e[13]=(t*F-n*D+s*M)*q,e[14]=(x*w-_*A-m*S)*q,e[15]=(c*A-u*w+d*S)*q,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,l=e.y,o=e.z,h=r*a,c=r*l;return this.set(h*a+n,h*l-s*o,h*o+s*l,0,h*l+s*o,c*l+n,c*o-s*a,0,h*o-s*l,c*o+s*a,r*o*o+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,l=t._z,o=t._w,h=r+r,c=a+a,u=l+l,d=r*h,f=r*c,_=r*u,x=a*c,m=a*u,g=l*u,S=o*h,w=o*c,T=o*u,A=n.x,b=n.y,p=n.z;return s[0]=(1-(x+g))*A,s[1]=(f+T)*A,s[2]=(_-w)*A,s[3]=0,s[4]=(f-T)*b,s[5]=(1-(d+g))*b,s[6]=(m+S)*b,s[7]=0,s[8]=(_+w)*p,s[9]=(m-S)*p,s[10]=(1-(d+x))*p,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Li.set(s[0],s[1],s[2]).length(),l=Li.set(s[4],s[5],s[6]).length(),o=Li.set(s[8],s[9],s[10]).length();r<0&&(a=-a),dn.copy(this);let h=1/a,c=1/l,u=1/o;return dn.elements[0]*=h,dn.elements[1]*=h,dn.elements[2]*=h,dn.elements[4]*=c,dn.elements[5]*=c,dn.elements[6]*=c,dn.elements[8]*=u,dn.elements[9]*=u,dn.elements[10]*=u,t.setFromRotationMatrix(dn),n.x=a,n.y=l,n.z=o,this}makePerspective(e,t,n,s,r,a,l=on,o=!1){let h=this.elements,c=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),_,x;if(o)_=r/(a-r),x=a*r/(a-r);else if(l===on)_=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(l===qi)_=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return h[0]=c,h[4]=0,h[8]=d,h[12]=0,h[1]=0,h[5]=u,h[9]=f,h[13]=0,h[2]=0,h[6]=0,h[10]=_,h[14]=x,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,t,n,s,r,a,l=on,o=!1){let h=this.elements,c=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),_,x;if(o)_=1/(a-r),x=a/(a-r);else if(l===on)_=-2/(a-r),x=-(a+r)/(a-r);else if(l===qi)_=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return h[0]=c,h[4]=0,h[8]=0,h[12]=d,h[1]=0,h[5]=u,h[9]=0,h[13]=f,h[2]=0,h[6]=0,h[10]=_,h[14]=x,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Pa.prototype.isMatrix4=!0;var dt=Pa,Li=new L,dn=new dt,bd=new L(0,0,0),Sd=new L(1,1,1),Zn=new L,vr=new L,Jt=new L,Oc=new dt,Bc=new en,kn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],l=s[8],o=s[1],h=s[5],c=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Ze(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Ze(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(l,f),this._z=Math.atan2(o,h)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ze(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(o,r));break;case"ZYX":this._y=Math.asin(-Ze(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(o,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(Ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(l,f));break;case"XZY":this._z=Math.asin(-Ze(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,h),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-c,f),this._y=0);break;default:ke("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Oc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Oc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Bc.setFromEuler(this),this.setFromQuaternion(Bc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};kn.DEFAULT_ORDER="XYZ";var Ki=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Td=0,zc=new L,Di=new en,Dn=new dt,yr=new L,ds=new L,Ed=new L,wd=new en,kc=new L(1,0,0),Vc=new L(0,1,0),Gc=new L(0,0,1),Hc={type:"added"},Ad={type:"removed"},Ni={type:"childadded",child:null},Fo={type:"childremoved",child:null},Oo=!0,Bo=!0,Xt=class i extends gn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Td++}),this.uuid=os(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new L,t=new kn,n=new en,s=new L(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new dt},normalMatrix:{value:new Xe}}),this.matrix=new dt,this.matrixWorld=new dt,this.matrixAutoUpdate=Oo,this.matrixWorldAutoUpdate=Bo,this.matrixWorldNeedsUpdate=!1,this.layers=new Ki,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Di.setFromAxisAngle(e,t),this.quaternion.multiply(Di),this}rotateOnWorldAxis(e,t){return Di.setFromAxisAngle(e,t),this.quaternion.premultiply(Di),this}rotateX(e){return this.rotateOnAxis(kc,e)}rotateY(e){return this.rotateOnAxis(Vc,e)}rotateZ(e){return this.rotateOnAxis(Gc,e)}translateOnAxis(e,t){return zc.copy(e).applyQuaternion(this.quaternion),this.position.add(zc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(kc,e)}translateY(e){return this.translateOnAxis(Vc,e)}translateZ(e){return this.translateOnAxis(Gc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Dn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?yr.copy(e):yr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ds.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Dn.lookAt(ds,yr,this.up):Dn.lookAt(yr,ds,this.up),this.quaternion.setFromRotationMatrix(Dn),s&&(Dn.extractRotation(s.matrixWorld),Di.setFromRotationMatrix(Dn),this.quaternion.premultiply(Di.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ze("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Hc),Ni.child=e,this.dispatchEvent(Ni),Ni.child=null):ze("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ad),Fo.child=e,this.dispatchEvent(Fo),Fo.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Dn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Dn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Dn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Hc),Ni.child=e,this.dispatchEvent(Ni),Ni.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ds,e,Ed),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ds,wd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,o){return l[o.uuid]===void 0&&(l[o.uuid]=o.toJSON(e)),o.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let o=l.shapes;if(Array.isArray(o))for(let h=0,c=o.length;h<c;h++){let u=o[h];r(e.shapes,u)}else r(e.shapes,o)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let o=0,h=this.material.length;o<h;o++)l.push(r(e.materials,this.material[o]));s.material=l}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let o=this.animations[l];s.animations.push(r(e.animations,o))}}if(t){let l=a(e.geometries),o=a(e.materials),h=a(e.textures),c=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),_=a(e.nodes);l.length>0&&(n.geometries=l),o.length>0&&(n.materials=o),h.length>0&&(n.textures=h),c.length>0&&(n.images=c),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(l){let o=[];for(let h in l){let c=l[h];delete c.metadata,o.push(c)}return o}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Tn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Oo}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Tn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Oo=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Tn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Bo}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Tn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Bo=e}};Xt.DEFAULT_UP=new L(0,1,0);var Bn=class extends Xt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Rd={type:"move"},$i=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Bn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Bn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Bn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,l=this._targetRay,o=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){a=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),g=this._getHandJoint(h,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let c=h.joints["index-finger-tip"],u=h.joints["thumb-tip"],d=c.position.distanceTo(u.position),f=.02,_=.005;h.inputState.pinching&&d>f+_?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&d<=f-_&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:e,target:this})));l!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(Rd)))}return l!==null&&(l.visible=s!==null),o!==null&&(o.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Bn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Jh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},fn={h:0,s:0,l:0},pi={h:0,s:0,l:0};function zo(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Qe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=$t){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,nt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=nt.workingColorSpace){return this.r=e,this.g=t,this.b=n,nt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=nt.workingColorSpace){if(e=zl(e,1),t=Ze(t,0,1),n=Ze(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=zo(a,r,e+1/3),this.g=zo(a,r,e),this.b=zo(a,r,e-1/3)}return nt.colorSpaceToWorking(this,s),this}setStyle(e,t=$t){function n(r){r!==void 0&&parseFloat(r)<1&&ke("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],l=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:ke("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);ke("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=$t){let n=Jh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):ke("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=zn(e.r),this.g=zn(e.g),this.b=zn(e.b),this}copyLinearToSRGB(e){return this.r=Wi(e.r),this.g=Wi(e.g),this.b=Wi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=$t){return nt.workingToColorSpace(Bt.copy(this),e),Math.round(Ze(Bt.r*255,0,255))*65536+Math.round(Ze(Bt.g*255,0,255))*256+Math.round(Ze(Bt.b*255,0,255))}getHexString(e=$t){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=nt.workingColorSpace){nt.workingToColorSpace(Bt.copy(this),t);let n=Bt.r,s=Bt.g,r=Bt.b,a=Math.max(n,s,r),l=Math.min(n,s,r),o,h,c=(l+a)/2;if(l===a)o=0,h=0;else{let u=a-l;switch(h=c<=.5?u/(a+l):u/(2-a-l),a){case n:o=(s-r)/u+(s<r?6:0);break;case s:o=(r-n)/u+2;break;case r:o=(n-s)/u+4;break}o/=6}return e.h=o,e.s=h,e.l=c,e}getRGB(e,t=nt.workingColorSpace){return nt.workingToColorSpace(Bt.copy(this),t),e.r=Bt.r,e.g=Bt.g,e.b=Bt.b,e}getStyle(e=$t){nt.workingToColorSpace(Bt.copy(this),e);let t=Bt.r,n=Bt.g,s=Bt.b;return e!==$t?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(fn),this.setHSL(fn.h+e,fn.s+t,fn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(fn),e.getHSL(pi),fn.s===0&&(fn.h=pi.h),pi.s===0&&(pi.h=fn.h);let n=_s(fn.h,pi.h,t),s=_s(fn.s,pi.s,t),r=_s(fn.l,pi.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Bt=new Qe;Qe.NAMES=Jh;var Es=class extends Xt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new kn,this.environmentIntensity=1,this.environmentRotation=new kn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},pn=new L,Nn=new L,ko=new L,Un=new L,Ui=new L,Fi=new L,Wc=new L,Vo=new L,Go=new L,Ho=new L,Wo=new ft,Xo=new ft,qo=new ft,ws=class i{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),pn.subVectors(e,t),s.cross(pn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){pn.subVectors(s,t),Nn.subVectors(n,t),ko.subVectors(e,t);let a=pn.dot(pn),l=pn.dot(Nn),o=pn.dot(ko),h=Nn.dot(Nn),c=Nn.dot(ko),u=a*h-l*l;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(h*o-l*c)*d,_=(a*c-l*o)*d;return r.set(1-f-_,_,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Un)===null?!1:Un.x>=0&&Un.y>=0&&Un.x+Un.y<=1}static getInterpolation(e,t,n,s,r,a,l,o){return this.getBarycoord(e,t,n,s,Un)===null?(o.x=0,o.y=0,"z"in o&&(o.z=0),"w"in o&&(o.w=0),null):(o.setScalar(0),o.addScaledVector(r,Un.x),o.addScaledVector(a,Un.y),o.addScaledVector(l,Un.z),o)}static getInterpolatedAttribute(e,t,n,s,r,a){return Wo.setScalar(0),Xo.setScalar(0),qo.setScalar(0),Wo.fromBufferAttribute(e,t),Xo.fromBufferAttribute(e,n),qo.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Wo,r.x),a.addScaledVector(Xo,r.y),a.addScaledVector(qo,r.z),a}static isFrontFacing(e,t,n,s){return pn.subVectors(n,t),Nn.subVectors(e,t),pn.cross(Nn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return pn.subVectors(this.c,this.b),Nn.subVectors(this.a,this.b),pn.cross(Nn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,l;Ui.subVectors(s,n),Fi.subVectors(r,n),Vo.subVectors(e,n);let o=Ui.dot(Vo),h=Fi.dot(Vo);if(o<=0&&h<=0)return t.copy(n);Go.subVectors(e,s);let c=Ui.dot(Go),u=Fi.dot(Go);if(c>=0&&u<=c)return t.copy(s);let d=o*u-c*h;if(d<=0&&o>=0&&c<=0&&o-c>0)return a=o/(o-c),t.copy(n).addScaledVector(Ui,a);Ho.subVectors(e,r);let f=Ui.dot(Ho),_=Fi.dot(Ho);if(_>=0&&f<=_)return t.copy(r);let x=f*h-o*_;if(x<=0&&h>=0&&_<=0)return l=h/(h-_),t.copy(n).addScaledVector(Fi,l);let m=c*_-f*u;if(m<=0&&u-c>=0&&f-_>=0)return Wc.subVectors(r,s),l=(u-c)/(u-c+(f-_)),t.copy(s).addScaledVector(Wc,l);let g=1/(m+x+d);return a=x*g,l=d*g,t.copy(n).addScaledVector(Ui,a).addScaledVector(Fi,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},jn=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(mn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(mn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=mn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,l=r.count;a<l;a++)e.isMesh===!0?e.getVertexPosition(a,mn):mn.fromBufferAttribute(r,a),mn.applyMatrix4(e.matrixWorld),this.expandByPoint(mn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Mr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Mr.copy(n.boundingBox)),Mr.applyMatrix4(e.matrixWorld),this.union(Mr)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,mn),mn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(fs),br.subVectors(this.max,fs),Oi.subVectors(e.a,fs),Bi.subVectors(e.b,fs),zi.subVectors(e.c,fs),!Yo(Cd,Oi,Bi,zi,br)))return!1;Jn.subVectors(Bi,Oi),Kn.subVectors(zi,Bi),mi.subVectors(Oi,zi);let t=[0,-Jn.z,Jn.y,0,-Kn.z,Kn.y,0,-mi.z,mi.y,Jn.z,0,-Jn.x,Kn.z,0,-Kn.x,mi.z,0,-mi.x,-Jn.y,Jn.x,0,-Kn.y,Kn.x,0,-mi.y,mi.x,0];return Yo(t,Oi,Bi,zi,br)?(Sr.crossVectors(Jn,Kn),t=[Sr.x,Sr.y,Sr.z],Yo(t,Oi,Bi,zi,br)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,mn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(mn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Fn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Fn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Fn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Fn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Fn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Fn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Fn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Fn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Fn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Fn=[new L,new L,new L,new L,new L,new L,new L,new L],mn=new L,Mr=new jn,Oi=new L,Bi=new L,zi=new L,Jn=new L,Kn=new L,mi=new L,fs=new L,br=new L,Sr=new L,gi=new L,Cd=[1,0,0,0,1,0,0,0,1];function Yo(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){gi.fromArray(i,r);let l=s.x*Math.abs(gi.x)+s.y*Math.abs(gi.y)+s.z*Math.abs(gi.z),o=e.dot(gi),h=t.dot(gi),c=n.dot(gi);if(Math.max(-Math.max(o,h,c),Math.min(o,h,c))>l)return!1}return!0}var Tt=new L,Tr=new Ae,Pd=0,Dt=class extends gn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Pd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Gh,this.updateRanges=[],this.gpuType=cn,this.version=0,this._normalizationScale=e!==void 0?kl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Tr.fromBufferAttribute(this,t),Tr.applyMatrix3(e),this.setXY(t,Tr.x,Tr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.applyMatrix3(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.applyMatrix4(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.applyNormalMatrix(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.transformDirection(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Yh(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Zh(e,this.array)}};var As=class extends Dt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Rs=class extends Dt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ht=class extends Dt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Id=new jn,ps=new L,Zo=new L,ji=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Id.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ps.subVectors(e,this.center);let t=ps.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(ps,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Zo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ps.copy(e.center).add(Zo)),this.expandByPoint(ps.copy(e.center).sub(Zo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ld=0,an=new dt,Jo=new Xt,ki=new L,Kt=new jn,ms=new jn,Mn=new L,Er=new L,wr=new L,Et=class i extends gn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ld++}),this.uuid=os(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(td(e)?Rs:As)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Xe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return an.makeRotationFromQuaternion(e),this.applyMatrix4(an),this}rotateX(e){return an.makeRotationX(e),this.applyMatrix4(an),this}rotateY(e){return an.makeRotationY(e),this.applyMatrix4(an),this}rotateZ(e){return an.makeRotationZ(e),this.applyMatrix4(an),this}translate(e,t,n){return an.makeTranslation(e,t,n),this.applyMatrix4(an),this}scale(e,t,n){return an.makeScale(e,t,n),this.applyMatrix4(an),this}lookAt(e){return Jo.lookAt(e),Jo.updateMatrix(),this.applyMatrix4(Jo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ki).negate(),this.translate(ki.x,ki.y,ki.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ht(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&ke("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new jn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ze("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Kt.setFromBufferAttribute(r),this.morphTargetsRelative?(Er.addVectors(this.boundingBox.min,Kt.min),wr.addVectors(this.boundingBox.max,Kt.max),this.boundingBox.expandByPoint(Er),this.boundingBox.expandByPoint(wr)):(this.boundingBox.expandByPoint(Kt.min),this.boundingBox.expandByPoint(Kt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ze('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ji);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ze("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){let n=this.boundingSphere.center;if(Kt.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let l=t[r];ms.setFromBufferAttribute(l),this.morphTargetsRelative?(Er.addVectors(Kt.min,ms.min),wr.addVectors(Kt.max,ms.max),Kt.expandByPoint(Er),Kt.expandByPoint(wr)):(Kt.expandByPoint(ms.min),Kt.expandByPoint(ms.max))}Kt.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Mn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Mn));if(t)for(let r=0,a=t.length;r<a;r++){let l=t[r],o=this.morphTargetsRelative;for(let h=0,c=l.count;h<c;h++)Mn.fromBufferAttribute(l,h),o&&(ki.fromBufferAttribute(e,h),Mn.add(ki)),s=Math.max(s,n.distanceToSquared(Mn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ze('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ze("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Dt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let l=[],o=[],h=new Uint8Array(n.count);for(let D=0;D<n.count;D++)l[D]=new L,o[D]=new L;let c=new L,u=new L,d=new L,f=new Ae,_=new Ae,x=new Ae,m=new L,g=new L;function S(D,R,F){h[D]=h[R]=h[F]=1,c.fromBufferAttribute(n,D),u.fromBufferAttribute(n,R),d.fromBufferAttribute(n,F),f.fromBufferAttribute(r,D),_.fromBufferAttribute(r,R),x.fromBufferAttribute(r,F),u.sub(c),d.sub(c),_.sub(f),x.sub(f);let O=1/(_.x*x.y-x.x*_.y);isFinite(O)&&(m.copy(u).multiplyScalar(x.y).addScaledVector(d,-_.y).multiplyScalar(O),g.copy(d).multiplyScalar(_.x).addScaledVector(u,-x.x).multiplyScalar(O),l[D].add(m),l[R].add(m),l[F].add(m),o[D].add(g),o[R].add(g),o[F].add(g))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let D=0,R=w.length;D<R;++D){let F=w[D],O=F.start,I=F.count;for(let B=O,q=Math.min(e.count,O+I);B<q;B+=3)S(e.getX(B+0),e.getX(B+1),e.getX(B+2))}let T=new L,A=new L,b=new L,p=new L;function M(D){b.fromBufferAttribute(s,D),p.copy(b);let R=l[D];T.copy(R),T.sub(b.multiplyScalar(b.dot(R))).normalize(),T.lengthSq()===0&&(Math.abs(p.x)<.9?T.set(1,0,0):T.set(0,1,0),T.crossVectors(p,T).normalize()),A.crossVectors(p,R);let O=A.dot(o[D])<0?-1:1;a.setXYZW(D,T.x,T.y,T.z,O)}for(let D=0,R=n.count;D<R;++D)h[D]&&M(D);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Dt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new L,r=new L,a=new L,l=new L,o=new L,h=new L,c=new L,u=new L;if(e)for(let d=0,f=e.count;d<f;d+=3){let _=e.getX(d+0),x=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,m),c.subVectors(a,r),u.subVectors(s,r),c.cross(u),l.fromBufferAttribute(n,_),o.fromBufferAttribute(n,x),h.fromBufferAttribute(n,m),l.add(c),o.add(c),h.add(c),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(m,h.x,h.y,h.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),c.subVectors(a,r),u.subVectors(s,r),c.cross(u),n.setXYZ(d+0,c.x,c.y,c.z),n.setXYZ(d+1,c.x,c.y,c.z),n.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Mn.fromBufferAttribute(e,t),Mn.normalize(),e.setXYZ(t,Mn.x,Mn.y,Mn.z)}toNonIndexed(){function e(l,o){let h=l.array,c=l.itemSize,u=l.normalized,d=new h.constructor(o.length*c),f=0,_=0;for(let x=0,m=o.length;x<m;x++){l.isInterleavedBufferAttribute?f=o[x]*l.data.stride+l.offset:f=o[x]*c;for(let g=0;g<c;g++)d[_++]=h[f++]}return new Dt(d,c,u)}if(this.index===null)return ke("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let l in s){let o=s[l],h=e(o,n);t.setAttribute(l,h)}let r=this.morphAttributes;for(let l in r){let o=[],h=r[l];for(let c=0,u=h.length;c<u;c++){let d=h[c],f=e(d,n);o.push(f)}t.morphAttributes[l]=o}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let l=0,o=a.length;l<o;l++){let h=a[l];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let h in o)o[h]!==void 0&&(e[h]=o[h]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let o in n){let h=n[o];e.data.attributes[o]=h.toJSON(e.data)}let s={},r=!1;for(let o in this.morphAttributes){let h=this.morphAttributes[o],c=[];for(let u=0,d=h.length;u<d;u++){let f=h[u];c.push(f.toJSON(e.data))}c.length>0&&(s[o]=c,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let l=this.boundingSphere;return l!==null&&(e.data.boundingSphere=l.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let h in s){let c=s[h];this.setAttribute(h,c.clone(t))}let r=e.morphAttributes;for(let h in r){let c=[],u=r[h];for(let d=0,f=u.length;d<f;d++)c.push(u[d].clone(t));this.morphAttributes[h]=c}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let h=0,c=a.length;h<c;h++){let u=a[h];this.addGroup(u.start,u.count,u.materialIndex)}let l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());let o=e.boundingSphere;return o!==null&&(this.boundingSphere=o.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Ko=new L,Dd=new L,Nd=new Xe,jt=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Ko.subVectors(n,t).cross(Dd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Ko),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Nd.getNormalMatrix(e),s=this.coplanarPoint(Ko).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Ud=0,Qn=class extends gn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ud++}),this.uuid=os(),this.name="",this.type="Material",this.blending=rs,this.side=oi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ml,this.blendDst=gl,this.blendEquation=Si,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qe(0,0,0),this.blendAlpha=0,this.depthFunc=Xi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Fh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xr,this.stencilZFail=Xr,this.stencilZPass=Xr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){ke(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ke(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let l in r){let o=r[l];delete o.metadata,a.push(o)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Qe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new jt().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ae().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ae().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var On=new L,$o=new L,Ar=new L,Rr=new L,vi=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,On)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=On.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(On.copy(this.origin).addScaledVector(this.direction,t),On.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){$o.copy(e).add(t).multiplyScalar(.5),Ar.copy(t).sub(e).normalize(),Rr.copy(this.origin).sub($o);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Ar),l=Rr.dot(this.direction),o=-Rr.dot(Ar),h=Rr.lengthSq(),c=Math.abs(1-a*a),u,d,f,_;if(c>0)if(u=a*o-l,d=a*l-o,_=r*c,u>=0)if(d>=-_)if(d<=_){let x=1/c;u*=x,d*=x,f=u*(u+a*d+2*l)+d*(a*u+d+2*o)+h}else d=r,u=Math.max(0,-(a*d+l)),f=-u*u+d*(d+2*o)+h;else d=-r,u=Math.max(0,-(a*d+l)),f=-u*u+d*(d+2*o)+h;else d<=-_?(u=Math.max(0,-(-a*r+l)),d=u>0?-r:Math.min(Math.max(-r,-o),r),f=-u*u+d*(d+2*o)+h):d<=_?(u=0,d=Math.min(Math.max(-r,-o),r),f=d*(d+2*o)+h):(u=Math.max(0,-(a*r+l)),d=u>0?r:Math.min(Math.max(-r,-o),r),f=-u*u+d*(d+2*o)+h);else d=a>0?-r:r,u=Math.max(0,-(a*d+l)),f=-u*u+d*(d+2*o)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy($o).addScaledVector(Ar,d),f}intersectSphere(e,t){if(e.radius<0)return null;On.subVectors(e.center,this.origin);let n=On.dot(this.direction),s=On.dot(On)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),l=n-a,o=n+a;return o<0?null:l<0?this.at(o,t):this.at(l,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,l,o,h=1/this.direction.x,c=1/this.direction.y,u=1/this.direction.z,d=this.origin;return h>=0?(n=(e.min.x-d.x)*h,s=(e.max.x-d.x)*h):(n=(e.max.x-d.x)*h,s=(e.min.x-d.x)*h),c>=0?(r=(e.min.y-d.y)*c,a=(e.max.y-d.y)*c):(r=(e.max.y-d.y)*c,a=(e.min.y-d.y)*c),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(l=(e.min.z-d.z)*u,o=(e.max.z-d.z)*u):(l=(e.max.z-d.z)*u,o=(e.min.z-d.z)*u),n>o||l>s)||((l>n||n!==n)&&(n=l),(o<s||s!==s)&&(s=o),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,On)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,l=this.direction,o=l.x,h=l.y,c=l.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,_=t.x-a.x,x=t.y-a.y,m=t.z-a.z,g=n.x-a.x,S=n.y-a.y,w=n.z-a.z,T=Math.abs(o),A=Math.abs(h),b=Math.abs(c),p,M,D,R,F,O,I,B,q,j,G,ee;if(T>=A&&T>=b?(D=o,O=u,q=_,ee=g,o>=0?(p=h,M=c,R=d,F=f,I=x,B=m,j=S,G=w):(p=c,M=h,R=f,F=d,I=m,B=x,j=w,G=S)):A>=b?(D=h,O=d,q=x,ee=S,h>=0?(p=c,M=o,R=f,F=u,I=m,B=_,j=w,G=g):(p=o,M=c,R=u,F=f,I=_,B=m,j=g,G=w)):(D=c,O=f,q=m,ee=w,c>=0?(p=o,M=h,R=u,F=d,I=_,B=x,j=g,G=S):(p=h,M=o,R=d,F=u,I=x,B=_,j=S,G=g)),D===0)return null;let Y=p/D,te=M/D,Me=1/D,Re=R-Y*O,Je=F-te*O,J=I-Y*q,ue=B-te*q,Ce=j-Y*ee,Oe=G-te*ee,ve=Ce*ue-Oe*J,H=Re*Oe-Je*Ce,ne=J*Je-ue*Re;if(s){if(ve<0||H<0||ne<0)return null}else if((ve<0||H<0||ne<0)&&(ve>0||H>0||ne>0))return null;let ie=ve+H+ne;if(ie===0)return null;let ye=Me*(ve*O+H*q+ne*ee);return(ie>0?ye<0:ye>0)?null:this.at(ye/ie,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ra=class extends Qn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.combine=_l,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Xc=new dt,_i=new vi,Cr=new ji,qc=new L,Pr=new L,Ir=new L,Lr=new L,Yc=new L,Zc=new L,Jc=new L,Dr=new Ae,Nr=new Ae,Ur=new Ae,jo=new ft,Fr=new ft,Kc=new L,Or=new L,Gt=class extends Xt{constructor(e=new Et,t=new ra){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],l=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let o=this.morphTargetInfluences;if(a&&o){Fr.setScalar(0);for(let h=0,c=a.length;h<c;h++){let u=o[h];u!==0&&(jo.fromBufferAttribute(a[h],t),l?Fr.addScaledVector(jo,u):Fr.addScaledVector(jo.sub(n),u))}n.add(Fr)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Cr.copy(n.boundingSphere),Cr.applyMatrix4(r),_i.copy(e.ray).recast(e.near),!(Cr.containsPoint(_i.origin)===!1&&(_i.intersectSphere(Cr,qc)===null||_i.origin.distanceToSquared(qc)>(e.far-e.near)**2))&&(Xc.copy(r).invert(),_i.copy(e.ray).applyMatrix4(Xc),!(n.boundingBox!==null&&_i.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,_i)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,l=r.index,o=r.attributes.position,h=r.attributes.uv,c=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(l!==null)if(Array.isArray(a))for(let _=0,x=d.length;_<x;_++){let m=d[_],g=a[m.materialIndex],S=Math.max(m.start,f.start),w=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let T=S,A=w;T<A;T+=3){let b=l.getX(T),p=l.getX(T+1),M=l.getX(T+2);s=Br(this,g,e,n,h,c,u,b,p,M),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let _=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=_,g=x;m<g;m+=3){let S=l.getX(m),w=l.getX(m+1),T=l.getX(m+2);s=Br(this,a,e,n,h,c,u,S,w,T),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(o!==void 0)if(Array.isArray(a))for(let _=0,x=d.length;_<x;_++){let m=d[_],g=a[m.materialIndex],S=Math.max(m.start,f.start),w=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let T=S,A=w;T<A;T+=3){let b=T,p=T+1,M=T+2;s=Br(this,g,e,n,h,c,u,b,p,M),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let _=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let m=_,g=x;m<g;m+=3){let S=m,w=m+1,T=m+2;s=Br(this,a,e,n,h,c,u,S,w,T),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Fd(i,e,t,n,s,r,a,l){let o;if(e.side===Ht?o=n.intersectTriangle(a,r,s,!0,l):o=n.intersectTriangle(s,r,a,e.side===oi,l),o===null)return null;Or.copy(l),Or.applyMatrix4(i.matrixWorld);let h=t.ray.origin.distanceTo(Or);return h<t.near||h>t.far?null:{distance:h,point:Or.clone(),object:i}}function Br(i,e,t,n,s,r,a,l,o,h){i.getVertexAttribute("position",l,Pr),i.getVertexAttribute("position",o,Ir),i.getVertexAttribute("position",h,Lr);let c=Fd(i,e,t,n,Pr,Ir,Lr,Kc);if(c){let u=new L;ws.getBarycoord(Kc,Pr,Ir,Lr,u),s&&(i.getVertexAttribute("uv",l,Dr),i.getVertexAttribute("uv",o,Nr),i.getVertexAttribute("uv",h,Ur),c.uv=new Ae().addScaledVector(Dr,u.x).addScaledVector(Nr,u.y).addScaledVector(Ur,u.z)),r&&(i.getVertexAttribute("uv1",l,Dr),i.getVertexAttribute("uv1",o,Nr),i.getVertexAttribute("uv1",h,Ur),c.uv1=new Ae().addScaledVector(Dr,u.x).addScaledVector(Nr,u.y).addScaledVector(Ur,u.z)),a&&(i.getVertexAttribute("normal",l,Yc),i.getVertexAttribute("normal",o,Zc),i.getVertexAttribute("normal",h,Jc),c.normal=new L().addScaledVector(Yc,u.x).addScaledVector(Zc,u.y).addScaledVector(Jc,u.z),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));let d={a:l,b:o,c:h,normal:new L,materialIndex:0};ws.getNormal(Pr,Ir,Lr,d.normal),c.face=d,c.barycoord=u}return c}var aa=class extends Wt{constructor(e=null,t=1,n=1,s,r,a,l,o,h=Mt,c=Mt,u,d){super(null,a,l,o,h,c,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var xi=new ji,Od=new Ae(.5,.5),zr=new L,ei=class{constructor(e=new jt,t=new jt,n=new jt,s=new jt,r=new jt,a=new jt){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=on,n=!1){let s=this.planes,r=e.elements,a=r[0],l=r[1],o=r[2],h=r[3],c=r[4],u=r[5],d=r[6],f=r[7],_=r[8],x=r[9],m=r[10],g=r[11],S=r[12],w=r[13],T=r[14],A=r[15];if(s[0].setComponents(h-a,f-c,g-_,A-S).normalize(),s[1].setComponents(h+a,f+c,g+_,A+S).normalize(),s[2].setComponents(h+l,f+u,g+x,A+w).normalize(),s[3].setComponents(h-l,f-u,g-x,A-w).normalize(),n)s[4].setComponents(o,d,m,T).normalize(),s[5].setComponents(h-o,f-d,g-m,A-T).normalize();else if(s[4].setComponents(h-o,f-d,g-m,A-T).normalize(),t===on)s[5].setComponents(h+o,f+d,g+m,A+T).normalize();else if(t===qi)s[5].setComponents(o,d,m,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),xi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),xi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(xi)}intersectsSprite(e){xi.center.set(0,0,0);let t=Od.distanceTo(e.center);return xi.radius=.7071067811865476+t,xi.applyMatrix4(e.matrixWorld),this.intersectsSphere(xi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(zr.x=s.normal.x>0?e.max.x:e.min.x,zr.y=s.normal.y>0?e.max.y:e.min.y,zr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(zr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},$c=new dt,oa=class i{constructor(){this.coordinateSystem=on,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];$c.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ei),n[s].setFromProjectionMatrix($c,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new ei),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Cs=class extends Wt{constructor(e=[],t=Gn,n,s,r,a,l,o,h,c){super(e,t,n,s,r,a,l,o,h,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var Vn=class extends Wt{constructor(e,t,n=_n,s,r,a,l=Mt,o=Mt,h,c=En,u=1){if(c!==En&&c!==Rn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,a,l,o,c,n,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ji(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ps=class extends Vn{constructor(e,t=_n,n=Gn,s,r,a=Mt,l=Mt,o,h=En){let c={width:e,height:e,depth:1},u=[c,c,c,c,c,c];super(e,e,t,n,s,r,a,l,o,h),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Is=class extends Wt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ti=class i extends Et{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let l=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let o=[],h=[],c=[],u=[],d=0,f=0;_("z","y","x",-1,-1,n,t,e,a,r,0),_("z","y","x",1,-1,n,t,-e,a,r,1),_("x","z","y",1,1,e,n,t,s,a,2),_("x","z","y",1,-1,e,n,-t,s,a,3),_("x","y","z",1,-1,e,t,n,s,r,4),_("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(o),this.setAttribute("position",new ht(h,3)),this.setAttribute("normal",new ht(c,3)),this.setAttribute("uv",new ht(u,2));function _(x,m,g,S,w,T,A,b,p,M,D){let R=T/p,F=A/M,O=T/2,I=A/2,B=b/2,q=p+1,j=M+1,G=0,ee=0,Y=new L;for(let te=0;te<j;te++){let Me=te*F-I;for(let Re=0;Re<q;Re++){let Je=Re*R-O;Y[x]=Je*S,Y[m]=Me*w,Y[g]=B,h.push(Y.x,Y.y,Y.z),Y[x]=0,Y[m]=0,Y[g]=b>0?1:-1,c.push(Y.x,Y.y,Y.z),u.push(Re/p),u.push(1-te/M),G+=1}}for(let te=0;te<M;te++)for(let Me=0;Me<p;Me++){let Re=d+Me+q*te,Je=d+Me+q*(te+1),J=d+(Me+1)+q*(te+1),ue=d+(Me+1)+q*te;o.push(Re,Je,ue),o.push(Je,J,ue),ee+=6}l.addGroup(f,ee,D),f+=ee,d+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Qi=class i extends Et{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,l=0,o=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:l,thetaLength:o};let h=this;s=Math.floor(s),r=Math.floor(r);let c=[],u=[],d=[],f=[],_=0,x=[],m=n/2,g=0;S(),a===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(c),this.setAttribute("position",new ht(u,3)),this.setAttribute("normal",new ht(d,3)),this.setAttribute("uv",new ht(f,2));function S(){let T=new L,A=new L,b=0,p=(t-e)/n;for(let M=0;M<=r;M++){let D=[],R=M/r,F=R*(t-e)+e;for(let O=0;O<=s;O++){let I=O/s,B=I*o+l,q=Math.sin(B),j=Math.cos(B);A.x=F*q,A.y=-R*n+m,A.z=F*j,u.push(A.x,A.y,A.z),T.set(q,p,j).normalize(),d.push(T.x,T.y,T.z),f.push(I,1-R),D.push(_++)}x.push(D)}for(let M=0;M<s;M++)for(let D=0;D<r;D++){let R=x[D][M],F=x[D+1][M],O=x[D+1][M+1],I=x[D][M+1];(e>0||D!==0)&&(c.push(R,F,I),b+=3),(t>0||D!==r-1)&&(c.push(F,O,I),b+=3)}h.addGroup(g,b,0),g+=b}function w(T){let A=_,b=new Ae,p=new L,M=0,D=T===!0?e:t,R=T===!0?1:-1;for(let O=1;O<=s;O++)u.push(0,m*R,0),d.push(0,R,0),f.push(.5,.5),_++;let F=_;for(let O=0;O<=s;O++){let B=O/s*o+l,q=Math.cos(B),j=Math.sin(B);p.x=D*j,p.y=m*R,p.z=D*q,u.push(p.x,p.y,p.z),d.push(0,R,0),b.x=q*.5+.5,b.y=j*.5*R+.5,f.push(b.x,b.y),_++}for(let O=0;O<s;O++){let I=A+O,B=F+O;T===!0?c.push(B,B+1,I):c.push(B+1,B,I),M+=3}h.addGroup(g,M,T===!0?1:2),g+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var ln=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ke("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let l=0,o=r-1,h;for(;l<=o;)if(s=Math.floor(l+(o-l)/2),h=n[s]-a,h<0)l=s+1;else if(h>0)o=s-1;else{o=s;break}if(s=o,n[s]===a)return s/(r-1);let c=n[s],d=n[s+1]-c,f=(a-c)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),l=this.getPoint(r),o=t||(a.isVector2?new Ae:new L);return o.copy(l).sub(a).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new L,s=[],r=[],a=[],l=new L,o=new dt;for(let f=0;f<=e;f++){let _=f/e;s[f]=this.getTangentAt(_,new L)}r[0]=new L,a[0]=new L;let h=Number.MAX_VALUE,c=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);c<=h&&(h=c,n.set(1,0,0)),u<=h&&(h=u,n.set(0,1,0)),d<=h&&n.set(0,0,1),l.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],l),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),l.crossVectors(s[f-1],s[f]),l.length()>Number.EPSILON){l.normalize();let _=Math.acos(Ze(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(o.makeRotationAxis(l,_))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(Ze(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(l.crossVectors(r[0],r[e]))>0&&(f=-f);for(let _=1;_<=e;_++)r[_].applyMatrix4(o.makeRotationAxis(s[_],f*_)),a[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Ls=class extends ln{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,l=!1,o=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=l,this.aRotation=o}getPoint(e,t=new Ae){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let l=this.aStartAngle+e*r,o=this.aX+this.xRadius*Math.cos(l),h=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){let c=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=o-this.aX,f=h-this.aY;o=d*c-f*u+this.aX,h=d*u+f*c+this.aY}return n.set(o,h)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},la=class extends Ls{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Gl(){let i=0,e=0,t=0,n=0;function s(r,a,l,o){i=r,e=l,t=-3*r+3*a-2*l-o,n=2*r-2*a+l+o}return{initCatmullRom:function(r,a,l,o,h){s(a,l,h*(l-r),h*(o-a))},initNonuniformCatmullRom:function(r,a,l,o,h,c,u){let d=(a-r)/h-(l-r)/(h+c)+(l-a)/c,f=(l-a)/c-(o-a)/(c+u)+(o-l)/u;d*=c,f*=c,s(a,l,d,f)},calc:function(r){let a=r*r,l=a*r;return i+e*r+t*a+n*l}}}var jc=new L,Qc=new L,Qo=new Gl,el=new Gl,tl=new Gl,es=class extends ln{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new L){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,l=Math.floor(a),o=a-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/r)+1)*r:o===0&&l===r-1&&(l=r-2,o=1);let h,c;this.closed||l>0?h=s[(l-1)%r]:(Qc.subVectors(s[0],s[1]).add(s[0]),h=Qc);let u=s[l%r],d=s[(l+1)%r];if(this.closed||l+2<r?c=s[(l+2)%r]:(jc.subVectors(s[r-1],s[r-2]).add(s[r-1]),c=jc),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,_=Math.pow(h.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(c),f);x<1e-4&&(x=1),_<1e-4&&(_=x),m<1e-4&&(m=x),Qo.initNonuniformCatmullRom(h.x,u.x,d.x,c.x,_,x,m),el.initNonuniformCatmullRom(h.y,u.y,d.y,c.y,_,x,m),tl.initNonuniformCatmullRom(h.z,u.z,d.z,c.z,_,x,m)}else this.curveType==="catmullrom"&&(Qo.initCatmullRom(h.x,u.x,d.x,c.x,this.tension),el.initCatmullRom(h.y,u.y,d.y,c.y,this.tension),tl.initCatmullRom(h.z,u.z,d.z,c.z,this.tension));return n.set(Qo.calc(o),el.calc(o),tl.calc(o)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new L().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function eh(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,l=i*i,o=i*l;return(2*t-2*n+r+a)*o+(-3*t+3*n-2*r-a)*l+r*i+t}function Bd(i,e){let t=1-i;return t*t*e}function zd(i,e){return 2*(1-i)*i*e}function kd(i,e){return i*i*e}function xs(i,e,t,n){return Bd(i,e)+zd(i,t)+kd(i,n)}function Vd(i,e){let t=1-i;return t*t*t*e}function Gd(i,e){let t=1-i;return 3*t*t*i*e}function Hd(i,e){return 3*(1-i)*i*i*e}function Wd(i,e){return i*i*i*e}function vs(i,e,t,n,s){return Vd(i,e)+Gd(i,t)+Hd(i,n)+Wd(i,s)}var ca=class extends ln{constructor(e=new Ae,t=new Ae,n=new Ae,s=new Ae){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Ae){let n=t,s=this.v0,r=this.v1,a=this.v2,l=this.v3;return n.set(vs(e,s.x,r.x,a.x,l.x),vs(e,s.y,r.y,a.y,l.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ha=class extends ln{constructor(e=new L,t=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new L){let n=t,s=this.v0,r=this.v1,a=this.v2,l=this.v3;return n.set(vs(e,s.x,r.x,a.x,l.x),vs(e,s.y,r.y,a.y,l.y),vs(e,s.z,r.z,a.z,l.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ua=class extends ln{constructor(e=new Ae,t=new Ae){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ae){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ae){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},da=class extends ln{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},fa=class extends ln{constructor(e=new Ae,t=new Ae,n=new Ae){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ae){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(xs(e,s.x,r.x,a.x),xs(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ds=class extends ln{constructor(e=new L,t=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new L){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(xs(e,s.x,r.x,a.x),xs(e,s.y,r.y,a.y),xs(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},pa=class extends ln{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ae){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),l=r-a,o=s[a===0?a:a-1],h=s[a],c=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(eh(l,o.x,h.x,c.x,u.x),eh(l,o.y,h.y,c.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Ae().fromArray(s))}return this}},Xd=Object.freeze({__proto__:null,ArcCurve:la,CatmullRomCurve3:es,CubicBezierCurve:ca,CubicBezierCurve3:ha,EllipseCurve:Ls,LineCurve:ua,LineCurve3:da,QuadraticBezierCurve:fa,QuadraticBezierCurve3:Ds,SplineCurve:pa});var Ns=class i extends Et{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,l=Math.floor(n),o=Math.floor(s),h=l+1,c=o+1,u=e/l,d=t/o,f=[],_=[],x=[],m=[];for(let g=0;g<c;g++){let S=g*d-a;for(let w=0;w<h;w++){let T=w*u-r;_.push(T,-S,0),x.push(0,0,1),m.push(w/l),m.push(1-g/o)}}for(let g=0;g<o;g++)for(let S=0;S<l;S++){let w=S+h*g,T=S+h*(g+1),A=S+1+h*(g+1),b=S+1+h*g;f.push(w,T,b),f.push(T,A,b)}this.setIndex(f),this.setAttribute("position",new ht(_,3)),this.setAttribute("normal",new ht(x,3)),this.setAttribute("uv",new ht(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Us=class i extends Et{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let l=[],o=[],h=[],c=[],u=e,d=(t-e)/s,f=new L,_=new Ae;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){let g=r+m/n*a;f.x=u*Math.cos(g),f.y=u*Math.sin(g),o.push(f.x,f.y,f.z),h.push(0,0,1),_.x=(f.x/t+1)/2,_.y=(f.y/t+1)/2,c.push(_.x,_.y)}u+=d}for(let x=0;x<s;x++){let m=x*(n+1);for(let g=0;g<n;g++){let S=g+m,w=S,T=S+n+1,A=S+n+2,b=S+1;l.push(w,T,b),l.push(T,A,b)}}this.setIndex(l),this.setAttribute("position",new ht(o,3)),this.setAttribute("normal",new ht(h,3)),this.setAttribute("uv",new ht(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Fs=class i extends Et{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:l},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let o=Math.min(a+l,Math.PI),h=0,c=[],u=new L,d=new L,f=[],_=[],x=[],m=[];for(let g=0;g<=n;g++){let S=[],w=g/n,T=a+w*l,A=e*Math.cos(T),b=Math.sqrt(e*e-A*A),p=0;g===0&&a===0?p=.5/t:g===n&&o===Math.PI&&(p=-.5/t);for(let M=0;M<=t;M++){let D=M/t,R=s+D*r;u.x=-b*Math.cos(R),u.y=A,u.z=b*Math.sin(R),_.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(D+p,1-w),S.push(h++)}c.push(S)}for(let g=0;g<n;g++)for(let S=0;S<t;S++){let w=c[g][S+1],T=c[g][S],A=c[g+1][S],b=c[g+1][S+1];(g!==0||a>0)&&f.push(w,T,b),(g!==n-1||o<Math.PI)&&f.push(T,A,b)}this.setIndex(f),this.setAttribute("position",new ht(_,3)),this.setAttribute("normal",new ht(x,3)),this.setAttribute("uv",new ht(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Os=class i extends Et{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,l=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:l},n=Math.floor(n),s=Math.floor(s);let o=[],h=[],c=[],u=[],d=new L,f=new L,_=new L;for(let x=0;x<=n;x++){let m=a+x/n*l;for(let g=0;g<=s;g++){let S=g/s*r;f.x=(e+t*Math.cos(m))*Math.cos(S),f.y=(e+t*Math.cos(m))*Math.sin(S),f.z=t*Math.sin(m),h.push(f.x,f.y,f.z),d.x=e*Math.cos(S),d.y=e*Math.sin(S),_.subVectors(f,d).normalize(),c.push(_.x,_.y,_.z),u.push(g/s),u.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=s;m++){let g=(s+1)*x+m-1,S=(s+1)*(x-1)+m-1,w=(s+1)*(x-1)+m,T=(s+1)*x+m;o.push(g,S,T),o.push(S,w,T)}this.setIndex(o),this.setAttribute("position",new ht(h,3)),this.setAttribute("normal",new ht(c,3)),this.setAttribute("uv",new ht(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var Bs=class i extends Et{constructor(e=new Ds(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let l=new L,o=new L,h=new Ae,c=new L,u=[],d=[],f=[],_=[];x(),this.setIndex(_),this.setAttribute("position",new ht(u,3)),this.setAttribute("normal",new ht(d,3)),this.setAttribute("uv",new ht(f,2));function x(){for(let w=0;w<t;w++)m(w);m(r===!1?t:0),S(),g()}function m(w){c=e.getPointAt(w/t,c);let T=a.normals[w],A=a.binormals[w];for(let b=0;b<=s;b++){let p=b/s*Math.PI*2,M=Math.sin(p),D=-Math.cos(p);o.x=D*T.x+M*A.x,o.y=D*T.y+M*A.y,o.z=D*T.z+M*A.z,o.normalize(),d.push(o.x,o.y,o.z),l.x=c.x+n*o.x,l.y=c.y+n*o.y,l.z=c.z+n*o.z,u.push(l.x,l.y,l.z)}}function g(){for(let w=1;w<=t;w++)for(let T=1;T<=s;T++){let A=(s+1)*(w-1)+(T-1),b=(s+1)*w+(T-1),p=(s+1)*w+T,M=(s+1)*(w-1)+T;_.push(A,b,M),_.push(b,p,M)}}function S(){for(let w=0;w<=t;w++)for(let T=0;T<=s;T++)h.x=w/t,h.y=T/s,f.push(h.x,h.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Xd[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function wi(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(th(s))s.isRenderTargetTexture?(ke("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(th(s[0])){let r=[];for(let a=0,l=s.length;a<l;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function zt(i){let e={};for(let t=0;t<i.length;t++){let n=wi(i[t]);for(let s in n)e[s]=n[s]}return e}function th(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function qd(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Hl(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:nt.workingColorSpace}var Kh={clone:wi,merge:zt},Yd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Zd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,wn=class extends Qn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Yd,this.fragmentShader=Zd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=wi(e.uniforms),this.uniformsGroups=qd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Qe().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ae().fromArray(s.value);break;case"v3":this.uniforms[n].value=new L().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ft().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Xe().fromArray(s.value);break;case"m4":this.uniforms[n].value=new dt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ma=class extends wn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},yi=class extends Qn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Qe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=mo,this.normalScale=new Ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var ga=class extends Qn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Nh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},_a=class extends Qn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Vi(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function kr(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ni=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let l=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let l=t[1];e<l&&(n=2,r=l);for(let o=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let l=n+a>>>1;e<t[l]?a=l:n=l+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},xa=class extends ni{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:sl,endingEnd:sl}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,l=s[r],o=s[a];if(l===void 0)switch(this.getSettings_().endingStart){case rl:r=e,l=2*t-n;break;case al:r=s.length-2,l=t+s[r]-s[r+1];break;default:r=e,l=n}if(o===void 0)switch(this.getSettings_().endingEnd){case rl:a=e,o=2*n-t;break;case al:a=1,o=n+s[1]-s[0];break;default:a=e-1,o=t}let h=(n-t)*.5,c=this.valueSize;this._weightPrev=h/(t-l),this._weightNext=h/(o-n),this._offsetPrev=r*c,this._offsetNext=a*c}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=e*l,h=o-l,c=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,_=(n-t)/(s-t),x=_*_,m=x*_,g=-d*m+2*d*x-d*_,S=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*_+1,w=(-1-f)*m+(1.5+f)*x+.5*_,T=f*m-f*x;for(let A=0;A!==l;++A)r[A]=g*a[c+A]+S*a[h+A]+w*a[o+A]+T*a[u+A];return r}},va=class extends ni{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=e*l,h=o-l,c=(n-t)/(s-t),u=1-c;for(let d=0;d!==l;++d)r[d]=a[h+d]*u+a[o+d]*c;return r}},ya=class extends ni{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Ma=class extends ni{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=e*l,h=o-l,c=this.inTangents,u=this.outTangents;if(!c||!u){let _=(n-t)/(s-t),x=1-_;for(let m=0;m!==l;++m)r[m]=a[h+m]*x+a[o+m]*_;return r}let d=l*2,f=e-1;for(let _=0;_!==l;++_){let x=a[h+_],m=a[o+_],g=f*d+_*2,S=u[g],w=u[g+1],T=e*d+_*2,A=c[T],b=c[T+1],p=Kd(n,t,S,A,s);r[_]=$h(p,x,w,b,m)}return r}};function $h(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Jd(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Kd(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let l=$h(r,e,t,n,s)-i;if(Math.abs(l)<1e-10)break;let o=Jd(r,e,t,n,s);if(Math.abs(o)<1e-10)break;r=Math.max(0,Math.min(1,r-l/o))}return r}var nn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Vi(t,this.TimeBufferType),this.values=Vi(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Vi(e.times,Array),values:Vi(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),kr(e.settings)&&(n.settings={inTangents:Vi(e.settings.inTangents,Array),outTangents:Vi(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ya(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new va(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new xa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ma(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ys:t=this.InterpolantFactoryMethodDiscrete;break;case ta:t=this.InterpolantFactoryMethodLinear;break;case Wr:t=this.InterpolantFactoryMethodSmooth;break;case il:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ke("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ys;case this.InterpolantFactoryMethodLinear:return ta;case this.InterpolantFactoryMethodSmooth:return Wr;case this.InterpolantFactoryMethodBezier:return il}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;kr(this.settings)&&(nh(this.settings.inTangents,e),nh(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;kr(this.settings)&&(ih(this.settings.inTangents,e),ih(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let l=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*l,a*l)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ze("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ze("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let l=0;l!==r;l++){let o=n[l];if(typeof o=="number"&&isNaN(o)){ze("KeyframeTrack: Time is not a valid number.",this,l,o),e=!1;break}if(a!==null&&a>o){ze("KeyframeTrack: Out of order keys.",this,l,o,a),e=!1;break}a=o}if(s!==void 0&&id(s))for(let l=0,o=s.length;l!==o;++l){let h=s[l];if(isNaN(h)){ze("KeyframeTrack: Value is not a valid number.",this,l,h),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Wr,r=e.length-1,a=1;for(let l=1;l<r;++l){let o=!1,h=e[l],c=e[l+1];if(h!==c&&(l!==1||h!==e[0]))if(s)o=!0;else{let u=l*n,d=u-n,f=u+n;for(let _=0;_!==n;++_){let x=t[u+_];if(x!==t[d+_]||x!==t[f+_]){o=!0;break}}}if(o){if(l!==a){e[a]=e[l];let u=l*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++a}}if(r>0){e[a]=e[r];for(let l=r*n,o=a*n,h=0;h!==n;++h)t[o+h]=t[l+h];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,kr(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function nh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function ih(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}nn.prototype.ValueTypeName="";nn.prototype.TimeBufferType=Float32Array;nn.prototype.ValueBufferType=Float32Array;nn.prototype.DefaultInterpolation=ta;var ii=class extends nn{constructor(e,t,n){super(e,t,n)}};ii.prototype.ValueTypeName="bool";ii.prototype.ValueBufferType=Array;ii.prototype.DefaultInterpolation=ys;ii.prototype.InterpolantFactoryMethodLinear=void 0;ii.prototype.InterpolantFactoryMethodSmooth=void 0;var ba=class extends nn{constructor(e,t,n,s){super(e,t,n,s)}};ba.prototype.ValueTypeName="color";var Sa=class extends nn{constructor(e,t,n,s){super(e,t,n,s)}};Sa.prototype.ValueTypeName="number";var Ta=class extends ni{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=(n-t)/(s-t),h=e*l;for(let c=h+l;h!==c;h+=4)en.slerpFlat(r,0,a,h-l,a,h,o);return r}},zs=class extends nn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Ta(this.times,this.values,this.getValueSize(),e)}};zs.prototype.ValueTypeName="quaternion";zs.prototype.InterpolantFactoryMethodSmooth=void 0;var si=class extends nn{constructor(e,t,n){super(e,t,n)}};si.prototype.ValueTypeName="string";si.prototype.ValueBufferType=Array;si.prototype.DefaultInterpolation=ys;si.prototype.InterpolantFactoryMethodLinear=void 0;si.prototype.InterpolantFactoryMethodSmooth=void 0;var Ea=class extends nn{constructor(e,t,n,s){super(e,t,n,s)}};Ea.prototype.ValueTypeName="vector";var wa=class{constructor(e,t,n){let s=this,r=!1,a=0,l=0,o,h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(c){l++,r===!1&&s.onStart!==void 0&&s.onStart(c,a,l),r=!0},this.itemEnd=function(c){a++,s.onProgress!==void 0&&s.onProgress(c,a,l),a===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(c){s.onError!==void 0&&s.onError(c)},this.resolveURL=function(c){return c=c.normalize("NFC"),o?o(c):c},this.setURLModifier=function(c){return o=c,this},this.addHandler=function(c,u){return h.push(c,u),this},this.removeHandler=function(c){let u=h.indexOf(c);return u!==-1&&h.splice(u,2),this},this.getHandler=function(c){for(let u=0,d=h.length;u<d;u+=2){let f=h[u],_=h[u+1];if(f.global&&(f.lastIndex=0),f.test(c))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},jh=new wa,Aa=class{constructor(e){this.manager=e!==void 0?e:jh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Aa.DEFAULT_MATERIAL_NAME="__DEFAULT";var ks=class extends Xt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Qe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Vs=class extends ks{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Xt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Qe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},nl=new dt,sh=new L,rh=new L,Ra=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ae(512,512),this.mapType=Yt,this.map=null,this.mapPass=null,this.matrix=new dt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ei,this._frameExtents=new Ae(1,1),this._viewportCount=1,this._viewports=[new ft(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;sh.setFromMatrixPosition(e.matrixWorld),t.position.copy(sh),rh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(rh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){nl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(nl,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,l=s?s.w/r.y:1,o=s?s.x/r.x:0,h=s?s.y/r.y:0;e.coordinateSystem===qi||e.reversedDepth?t.set(.5*a,0,0,.5*a+o,0,.5*l,0,.5*l+h,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+o,0,.5*l,0,.5*l+h,0,0,.5,.5,0,0,0,1),t.multiply(nl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Vr=new L,Gr=new en,bn=new L,Gs=class extends Xt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new dt,this.projectionMatrix=new dt,this.projectionMatrixInverse=new dt,this.coordinateSystem=on,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Vr,Gr,bn),bn.x===1&&bn.y===1&&bn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Vr,Gr,bn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Vr,Gr,bn),bn.x===1&&bn.y===1&&bn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Vr,Gr,bn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},$n=new L,ah=new Ae,oh=new Ae,Qt=class extends Gs{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Zi*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(gs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Zi*2*Math.atan(Math.tan(gs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){$n.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set($n.x,$n.y).multiplyScalar(-e/$n.z),$n.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set($n.x,$n.y).multiplyScalar(-e/$n.z)}getViewSize(e,t){return this.getViewBounds(e,ah,oh),t.subVectors(oh,ah)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(gs*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let o=a.fullWidth,h=a.fullHeight;r+=a.offsetX*s/o,t-=a.offsetY*n/h,s*=a.width/o,n*=a.height/h}let l=this.filmOffset;l!==0&&(r+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Mi=class extends Gs{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,l=s+t,o=s-t;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,l-=c*this.view.offsetY,o=l-c*this.view.height}this.projectionMatrix.makeOrthographic(r,a,l,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ol=class extends Ra{constructor(){super(new Mi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ts=class extends ks{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Xt.DEFAULT_UP),this.updateMatrix(),this.target=new Xt,this.shadow=new ol}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Gi=-90,Hi=1,ns=class extends Xt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Qt(Gi,Hi,e,t);s.layers=this.layers,this.add(s);let r=new Qt(Gi,Hi,e,t);r.layers=this.layers,this.add(r);let a=new Qt(Gi,Hi,e,t);a.layers=this.layers,this.add(a);let l=new Qt(Gi,Hi,e,t);l.layers=this.layers,this.add(l);let o=new Qt(Gi,Hi,e,t);o.layers=this.layers,this.add(o);let h=new Qt(Gi,Hi,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,l,o]=t;for(let h of t)this.remove(h);if(e===on)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===qi)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,l,o,h,c]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(u,d,f),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},Ca=class extends Qt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Wl="\\[\\]\\.:\\/",$d=new RegExp("["+Wl+"]","g"),Xl="[^"+Wl+"]",jd="[^"+Wl.replace("\\.","")+"]",Qd=/((?:WC+[\/:])*)/.source.replace("WC",Xl),ef=/(WCOD+)?/.source.replace("WCOD",jd),tf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Xl),nf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Xl),sf=new RegExp("^"+Qd+ef+tf+nf+"$"),rf=["material","materials","bones","map"],Hr=["__proto__","constructor","prototype"],ll=class{constructor(e,t,n){let s=n||_t.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},_t=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace($d,"")}static parseTrackName(e){let t=sf.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);rf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let l=r[a];if(l.name===t||l.uuid===t)return l;let o=n(l.children);if(o)return o}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ke("PropertyBinding: No target node found for track: "+this.path+".");return}if(Hr.includes(n)||Hr.includes(t.objectIndex)||Hr.includes(s)||Hr.includes(r)){ze("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let h=t.objectIndex;switch(n){case"materials":if(!e.material){ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ze("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ze("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===h){h=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ze("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ze("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(h!==void 0){if(e[h]===void 0){ze("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[h]}}let a=e[s];if(a===void 0){let h=t.nodeName;ze("PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",e);return}let l=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?l=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let o=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){ze("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}o=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(o=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(o=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};_t.Composite=ll;_t.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};_t.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};_t.prototype.GetterByBindingType=[_t.prototype._getValue_direct,_t.prototype._getValue_array,_t.prototype._getValue_arrayElement,_t.prototype._getValue_toArray];_t.prototype.SetterByBindingTypeAndVersioning=[[_t.prototype._setValue_direct,_t.prototype._setValue_direct_setNeedsUpdate,_t.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_array,_t.prototype._setValue_array_setNeedsUpdate,_t.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_arrayElement,_t.prototype._setValue_arrayElement_setNeedsUpdate,_t.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_fromArray,_t.prototype._setValue_fromArray_setNeedsUpdate,_t.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var S_=new Float32Array(1);var lh=new dt,Hs=class{constructor(e,t,n=0,s=1/0){this.ray=new vi(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Ki,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):ze("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return lh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(lh),this}intersectObject(e,t=!0,n=[]){return cl(e,this,n,t),n.sort(ch),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)cl(e[s],this,n,t);return n.sort(ch),n}};function ch(i,e){return i.distance-e.distance}function cl(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,l=r.length;a<l;a++)cl(r[a],e,t,!0)}}var is=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Ze(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Ze(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var $l=class $l{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};$l.prototype.isMatrix2=!0;var hl=$l;var Ws=class extends gn{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function ql(i,e,t,n){let s=af(n);switch(t){case Il:return i*e;case Dl:return i*e/s.components*s.byteLength;case Ua:return i*e/s.components*s.byteLength;case ci:return i*e*2/s.components*s.byteLength;case Fa:return i*e*2/s.components*s.byteLength;case Ll:return i*e*3/s.components*s.byteLength;case vn:return i*e*4/s.components*s.byteLength;case Oa:return i*e*4/s.components*s.byteLength;case Zs:case Js:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ks:case $s:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case za:case Va:return Math.max(i,16)*Math.max(e,8)/4;case Ba:case ka:return Math.max(i,8)*Math.max(e,8)/2;case Ga:case Ha:case Xa:case qa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Wa:case js:case Ya:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Za:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ja:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ka:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case $a:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ja:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Qa:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case eo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case to:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case no:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case io:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case so:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ro:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case ao:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case oo:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case lo:case co:case ho:return Math.ceil(i/4)*Math.ceil(e/4)*16;case uo:case fo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Qs:case po:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function af(i){switch(i){case Yt:case Al:return{byteLength:1,components:1};case as:case Rl:case xn:return{byteLength:2,components:1};case Da:case Na:return{byteLength:2,components:4};case _n:case La:case cn:return{byteLength:4,components:1};case Cl:case Pl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ke("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function yu(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function lf(i){let e=new WeakMap;function t(o,h){let c=o.array,u=o.usage,d=c.byteLength,f=i.createBuffer();i.bindBuffer(h,f),i.bufferData(h,c,u),o.onUploadCallback();let _;if(c instanceof Float32Array)_=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)_=i.HALF_FLOAT;else if(c instanceof Uint16Array)_=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)_=i.SHORT;else if(c instanceof Uint32Array)_=i.UNSIGNED_INT;else if(c instanceof Int32Array)_=i.INT;else if(c instanceof Int8Array)_=i.BYTE;else if(c instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:_,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,h,c){let u=h.array,d=h.updateRanges;if(i.bindBuffer(c,o),d.length===0)i.bufferSubData(c,0,u);else{d.sort(s);let f=0;for(let _=1;_<d.length;_++){let x=d[f],m=d[_];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++f,d[f]=m)}d.length=f+1;for(let _=0,x=d.length;_<x;_++){let m=d[_];i.bufferSubData(c,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(o,h){return o.start-h.start}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let h=e.get(o);h&&(i.deleteBuffer(h.buffer),e.delete(o))}function l(o,h){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,h));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,h),c.version=o.version}}return{get:r,remove:a,update:l}}var cf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,hf=`#ifdef USE_ALPHAHASH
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
#endif`,uf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,df=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ff=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,pf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,mf=`#ifdef USE_AOMAP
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
#endif`,gf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,_f=`#ifdef USE_BATCHING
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
#endif`,xf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,vf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,yf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Mf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,bf=`#ifdef USE_IRIDESCENCE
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
#endif`,Sf=`#ifdef USE_BUMPMAP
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
#endif`,Tf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ef=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,wf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Af=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Rf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Cf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Pf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,If=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Lf=`#define PI 3.141592653589793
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
} // validated`,Df=`vec3 transformedNormal = objectNormal;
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
#endif`,Nf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Uf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ff=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Of=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Bf="gl_FragColor = linearToOutputTexel( gl_FragColor );",zf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,kf=`#ifdef USE_ENVMAP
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
#endif`,Vf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Gf=`#ifdef USE_ENVMAP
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
#endif`,Hf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Wf=`#ifdef USE_ENVMAP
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
#endif`,Xf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,qf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Yf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Zf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Jf=`#ifdef USE_GRADIENTMAP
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
}`,Kf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$f=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,jf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Qf=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,ep=`#ifdef USE_ANISOTROPY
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
#endif`,tp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,np=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ip=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,sp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,rp=`PhysicalMaterial material;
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
#endif`,ap=`uniform sampler2D dfgLUT;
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
}`,op=`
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
#endif`,lp=`#if defined( RE_IndirectDiffuse )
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
#endif`,cp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,hp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,up=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,dp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,mp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,gp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,_p=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,xp=`#if defined( USE_POINTS_UV )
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
#endif`,vp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,yp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Mp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,bp=`#if defined( USE_MORPHCOLORS )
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
#endif`,Sp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tp=`#ifdef USE_MORPHTARGETS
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
#endif`,Ep=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ap=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Rp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Pp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ip=`#ifdef USE_NORMALMAP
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
#endif`,Lp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Dp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Np=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Up=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Fp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Op=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Bp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,zp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,kp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Vp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Gp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Hp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Wp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Xp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Yp=`float getShadowMask() {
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
}`,Zp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Jp=`#ifdef USE_SKINNING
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
#endif`,Kp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,$p=`#ifdef USE_SKINNING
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
#endif`,jp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Qp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,em=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,nm=`#ifdef USE_TRANSMISSION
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
#endif`,im=`#ifdef USE_TRANSMISSION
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
#endif`,sm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,am=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,om=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,lm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,cm=`uniform sampler2D t2D;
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
}`,hm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,um=`uniform float backgroundBlurriness;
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
}`,dm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pm=`#include <common>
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
}`,mm=`#if DEPTH_PACKING == 3200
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
}`,gm=`#define DISTANCE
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
}`,_m=`#define DISTANCE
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
}`,xm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,vm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ym=`uniform float scale;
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
}`,Mm=`uniform vec3 diffuse;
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
}`,bm=`#include <common>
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
}`,Sm=`uniform vec3 diffuse;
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
}`,Tm=`#define LAMBERT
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
}`,Em=`#define LAMBERT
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
}`,wm=`#define MATCAP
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
}`,Am=`#define MATCAP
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
}`,Rm=`#define NORMAL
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
}`,Cm=`#define NORMAL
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
}`,Pm=`#define PHONG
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
}`,Im=`#define PHONG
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
}`,Lm=`#define STANDARD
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
}`,Dm=`#define STANDARD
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
}`,Nm=`#define TOON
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
}`,Um=`#define TOON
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
}`,Fm=`uniform float size;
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
}`,Om=`uniform vec3 diffuse;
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
}`,Bm=`#include <common>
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
}`,zm=`uniform vec3 color;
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
}`,km=`uniform float rotation;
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
}`,Vm=`uniform vec3 diffuse;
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
}`,$e={alphahash_fragment:cf,alphahash_pars_fragment:hf,alphamap_fragment:uf,alphamap_pars_fragment:df,alphatest_fragment:ff,alphatest_pars_fragment:pf,aomap_fragment:mf,aomap_pars_fragment:gf,batching_pars_vertex:_f,batching_vertex:xf,begin_vertex:vf,beginnormal_vertex:yf,bsdfs:Mf,iridescence_fragment:bf,bumpmap_pars_fragment:Sf,clipping_planes_fragment:Tf,clipping_planes_pars_fragment:Ef,clipping_planes_pars_vertex:wf,clipping_planes_vertex:Af,color_fragment:Rf,color_pars_fragment:Cf,color_pars_vertex:Pf,color_vertex:If,common:Lf,defaultnormal_vertex:Df,displacementmap_pars_vertex:Nf,displacementmap_vertex:Uf,emissivemap_fragment:Ff,emissivemap_pars_fragment:Of,colorspace_fragment:Bf,colorspace_pars_fragment:zf,envmap_fragment:kf,envmap_common_pars_fragment:Vf,envmap_pars_fragment:Gf,envmap_pars_vertex:Hf,envmap_physical_pars_fragment:ep,envmap_vertex:Wf,fog_vertex:Xf,fog_pars_vertex:qf,fog_fragment:Yf,fog_pars_fragment:Zf,gradientmap_pars_fragment:Jf,lightmap_pars_fragment:Kf,lights_lambert_fragment:$f,lights_lambert_pars_fragment:jf,lights_pars_begin:Qf,lights_toon_fragment:tp,lights_toon_pars_fragment:np,lights_phong_fragment:ip,lights_phong_pars_fragment:sp,lights_physical_fragment:rp,lights_physical_pars_fragment:ap,lights_fragment_begin:op,lights_fragment_maps:lp,lights_fragment_end:cp,lightprobes_pars_fragment:hp,logdepthbuf_fragment:up,logdepthbuf_pars_fragment:dp,logdepthbuf_pars_vertex:fp,logdepthbuf_vertex:pp,map_fragment:mp,map_pars_fragment:gp,map_particle_fragment:_p,map_particle_pars_fragment:xp,metalnessmap_fragment:vp,metalnessmap_pars_fragment:yp,morphinstance_vertex:Mp,morphcolor_vertex:bp,morphnormal_vertex:Sp,morphtarget_pars_vertex:Tp,morphtarget_vertex:Ep,normal_fragment_begin:wp,normal_fragment_maps:Ap,normal_pars_fragment:Rp,normal_pars_vertex:Cp,normal_vertex:Pp,normalmap_pars_fragment:Ip,clearcoat_normal_fragment_begin:Lp,clearcoat_normal_fragment_maps:Dp,clearcoat_pars_fragment:Np,iridescence_pars_fragment:Up,opaque_fragment:Fp,packing:Op,premultiplied_alpha_fragment:Bp,project_vertex:zp,dithering_fragment:kp,dithering_pars_fragment:Vp,roughnessmap_fragment:Gp,roughnessmap_pars_fragment:Hp,shadowmap_pars_fragment:Wp,shadowmap_pars_vertex:Xp,shadowmap_vertex:qp,shadowmask_pars_fragment:Yp,skinbase_vertex:Zp,skinning_pars_vertex:Jp,skinning_vertex:Kp,skinnormal_vertex:$p,specularmap_fragment:jp,specularmap_pars_fragment:Qp,tonemapping_fragment:em,tonemapping_pars_fragment:tm,transmission_fragment:nm,transmission_pars_fragment:im,uv_pars_fragment:sm,uv_pars_vertex:rm,uv_vertex:am,worldpos_vertex:om,background_vert:lm,background_frag:cm,backgroundCube_vert:hm,backgroundCube_frag:um,cube_vert:dm,cube_frag:fm,depth_vert:pm,depth_frag:mm,distance_vert:gm,distance_frag:_m,equirect_vert:xm,equirect_frag:vm,linedashed_vert:ym,linedashed_frag:Mm,meshbasic_vert:bm,meshbasic_frag:Sm,meshlambert_vert:Tm,meshlambert_frag:Em,meshmatcap_vert:wm,meshmatcap_frag:Am,meshnormal_vert:Rm,meshnormal_frag:Cm,meshphong_vert:Pm,meshphong_frag:Im,meshphysical_vert:Lm,meshphysical_frag:Dm,meshtoon_vert:Nm,meshtoon_frag:Um,points_vert:Fm,points_frag:Om,shadow_vert:Bm,shadow_frag:zm,sprite_vert:km,sprite_frag:Vm},ir=class extends tn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Cs(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ti(5,5,5),r=new wn({name:"CubemapFromEquirect",uniforms:wi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ht,blending:bi});r.uniforms.tEquirect.value=t;let a=new Gt(s,r),l=t.minFilter;return t.minFilter===Ti&&(t.minFilter=Vt),new ns(1,10,this).update(e,a),t.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},xo=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new ns(1,10,null),this._boxMesh=new Gt(new ti(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Gn||e.mapping===li?(this._cubemapMaterial===null&&(this._cubemapMaterial=eu(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Qh(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=eu(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Qh(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function vo(i,e,t){return new ir(i,{minFilter:Ti,generateMipmaps:e,type:xn,colorSpace:Ms,depthBuffer:t})}function cs(i,e,t){return new wn({name:i,uniforms:e,vertexShader:$e.cube_vert,fragmentShader:t,side:Ht,blending:bi,depthTest:!1,depthWrite:!1})}function Qh(i){return cs(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function eu(i){return cs(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Gm=256,tu=256,Hm=512,ec=class{constructor(e){this._cubeMapGenerator=new xo(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(er(6/r),16),Gm),l=Math.min(2*a,tu),o=2/l,h=2/a,c=Math.max(Math.sqrt(Math.max(r*r-h*h/3-o*o/6,0)),.25*h);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=vo(a,!1,!1),n.texture.minFilter=Vt);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Wm());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(c*c),d.level.value=Math.log2(u.width/l),d.sourceSize.value=l,d.radius.value=a>16?Math.ceil(4*c/o):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Gn||e.mapping===li?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(er(s),tu),Hm);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=vo(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Wm(){return cs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ee={common:{diffuse:{value:new Qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xe}},envmap:{envMap:{value:null},envMapRotation:{value:new Xe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xe},normalScale:{value:new Ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0},uvTransform:{value:new Xe}},sprite:{diffuse:{value:new Qe(16777215)},opacity:{value:1},center:{value:new Ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}}},Pn={basic:{uniforms:zt([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.fog]),vertexShader:$e.meshbasic_vert,fragmentShader:$e.meshbasic_frag},lambert:{uniforms:zt([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new Qe(0)},envMapIntensity:{value:1}}]),vertexShader:$e.meshlambert_vert,fragmentShader:$e.meshlambert_frag},phong:{uniforms:zt([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new Qe(0)},specular:{value:new Qe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:$e.meshphong_vert,fragmentShader:$e.meshphong_frag},standard:{uniforms:zt([Ee.common,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.roughnessmap,Ee.metalnessmap,Ee.fog,Ee.lights,{emissive:{value:new Qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag},toon:{uniforms:zt([Ee.common,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.gradientmap,Ee.fog,Ee.lights,{emissive:{value:new Qe(0)}}]),vertexShader:$e.meshtoon_vert,fragmentShader:$e.meshtoon_frag},matcap:{uniforms:zt([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,{matcap:{value:null}}]),vertexShader:$e.meshmatcap_vert,fragmentShader:$e.meshmatcap_frag},points:{uniforms:zt([Ee.points,Ee.fog]),vertexShader:$e.points_vert,fragmentShader:$e.points_frag},dashed:{uniforms:zt([Ee.common,Ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$e.linedashed_vert,fragmentShader:$e.linedashed_frag},depth:{uniforms:zt([Ee.common,Ee.displacementmap]),vertexShader:$e.depth_vert,fragmentShader:$e.depth_frag},normal:{uniforms:zt([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,{opacity:{value:1}}]),vertexShader:$e.meshnormal_vert,fragmentShader:$e.meshnormal_frag},sprite:{uniforms:zt([Ee.sprite,Ee.fog]),vertexShader:$e.sprite_vert,fragmentShader:$e.sprite_frag},background:{uniforms:{uvTransform:{value:new Xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$e.background_vert,fragmentShader:$e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xe}},vertexShader:$e.backgroundCube_vert,fragmentShader:$e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$e.cube_vert,fragmentShader:$e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$e.equirect_vert,fragmentShader:$e.equirect_frag},distance:{uniforms:zt([Ee.common,Ee.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$e.distance_vert,fragmentShader:$e.distance_frag},shadow:{uniforms:zt([Ee.lights,Ee.fog,{color:{value:new Qe(0)},opacity:{value:1}}]),vertexShader:$e.shadow_vert,fragmentShader:$e.shadow_frag}};Pn.physical={uniforms:zt([Pn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xe},clearcoatNormalScale:{value:new Ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Xe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xe},sheen:{value:0},sheenColor:{value:new Qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xe},transmissionSamplerSize:{value:new Ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xe},attenuationDistance:{value:0},attenuationColor:{value:new Qe(0)},specularColor:{value:new Qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xe},anisotropyVector:{value:new Ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xe}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag};var go={r:0,b:0,g:0},Xm=new dt,Mu=new Xe;Mu.set(-1,0,0,0,1,0,0,0,1);function qm(i,e,t,n,s,r){let a=new Qe(0),l=s===!0?0:1,o,h,c=null,u=0,d=null,f=new WeakMap,_=null;function x(A){let b=A.isScene===!0?A.background:null;if(b&&b.isTexture){let p=b.mapping;(p===Gn||p===li||p===qs||p===Ys)&&A.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=m(A):b=e.get(b)}return b}function m(A){let b=A.background,p=f.get(A);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},f.set(A,p));let M=A.backgroundBlurriness;if(p.texture!==b||p.version!==b.pmremVersion||p.blurriness!==M){let D=b.image;if(!(D&&(b.isCubeTexture===!0?D.length===6&&D.includes(void 0)===!1:D.height>0)))return null;_===null&&(_=new ec(i)),p.renderTarget=_.fromTexture(b,M,p.renderTarget),p.texture!==b&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),b.addEventListener("dispose",p.onTextureDispose),p.texture=b),p.version=b.pmremVersion,p.blurriness=M}return p.renderTarget.texture}function g(A){let b=!1,p=x(A);p===null?w(a,l):p&&p.isColor&&(w(p,1),b=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function S(A,b){let p=x(b);p&&p.isCubeTexture?(h===void 0&&(h=new Gt(new ti(1,1,1),new wn({name:"BackgroundCubeMaterial",uniforms:wi(Pn.backgroundCube.uniforms),vertexShader:Pn.backgroundCube.vertexShader,fragmentShader:Pn.backgroundCube.fragmentShader,side:Ht,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(M,D,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),h.material.uniforms.envMap.value=p,h.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Xm.makeRotationFromEuler(b.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(Mu),h.material.toneMapped=nt.getTransfer(p.colorSpace)!==ot,(c!==p||u!==p.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,c=p,u=p.version,d=i.toneMapping),h.layers.enableAll(),A.unshift(h,h.geometry,h.material,0,0,null)):p&&p.isTexture&&(o===void 0&&(o=new Gt(new Ns(2,2),new wn({name:"BackgroundMaterial",uniforms:wi(Pn.background.uniforms),vertexShader:Pn.background.vertexShader,fragmentShader:Pn.background.fragmentShader,side:oi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(o)),o.material.uniforms.t2D.value=p,o.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,o.material.toneMapped=nt.getTransfer(p.colorSpace)!==ot,p.matrixAutoUpdate===!0&&p.updateMatrix(),o.material.uniforms.uvTransform.value.copy(p.matrix),(c!==p||u!==p.version||d!==i.toneMapping)&&(o.material.needsUpdate=!0,c=p,u=p.version,d=i.toneMapping),o.layers.enableAll(),A.unshift(o,o.geometry,o.material,0,0,null))}function w(A,b){A.getRGB(go,Hl(i)),t.buffers.color.setClear(go.r,go.g,go.b,b,r)}function T(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0),f=new WeakMap,_!==null&&(_.dispose(),_=null)}return{getClearColor:function(){return a},setClearColor:function(A,b=1){a.set(A),l=b,w(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(A){l=A,w(a,l)},render:g,addToRenderList:S,dispose:T}}function Ym(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function l(F,O,I,B,q){let j=!1,G=u(F,B,I,O);r!==G&&(r=G,h(r.object)),j=f(F,B,I,q),j&&_(F,B,I,q),q!==null&&e.update(q,i.ELEMENT_ARRAY_BUFFER),(j||a)&&(a=!1,T(F,O,I,B),q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(q).buffer))}function o(){return i.createVertexArray()}function h(F){return i.bindVertexArray(F)}function c(F){return i.deleteVertexArray(F)}function u(F,O,I,B){let q=B.wireframe===!0,j=n[O.id];j===void 0&&(j={},n[O.id]=j);let G=F.isInstancedMesh===!0?F.id:0,ee=j[G];ee===void 0&&(ee={},j[G]=ee);let Y=ee[I.id];Y===void 0&&(Y={},ee[I.id]=Y);let te=Y[q];return te===void 0&&(te=d(o()),Y[q]=te),te}function d(F){let O=[],I=[],B=[];for(let q=0;q<t;q++)O[q]=0,I[q]=0,B[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:I,attributeDivisors:B,object:F,attributes:{},index:null}}function f(F,O,I,B){let q=r.attributes,j=O.attributes,G=0,ee=I.getAttributes();for(let Y in ee)if(ee[Y].location>=0){let Me=q[Y],Re=j[Y];if(Re===void 0&&(Y==="instanceMatrix"&&F.instanceMatrix&&(Re=F.instanceMatrix),Y==="instanceColor"&&F.instanceColor&&(Re=F.instanceColor)),Me===void 0||Me.attribute!==Re||Re&&Me.data!==Re.data)return!0;G++}return r.attributesNum!==G||r.index!==B}function _(F,O,I,B){let q={},j=O.attributes,G=0,ee=I.getAttributes();for(let Y in ee)if(ee[Y].location>=0){let Me=j[Y];Me===void 0&&(Y==="instanceMatrix"&&F.instanceMatrix&&(Me=F.instanceMatrix),Y==="instanceColor"&&F.instanceColor&&(Me=F.instanceColor));let Re={};Re.attribute=Me,Me&&Me.data&&(Re.data=Me.data),q[Y]=Re,G++}r.attributes=q,r.attributesNum=G,r.index=B}function x(){let F=r.newAttributes;for(let O=0,I=F.length;O<I;O++)F[O]=0}function m(F){g(F,0)}function g(F,O){let I=r.newAttributes,B=r.enabledAttributes,q=r.attributeDivisors;I[F]=1,B[F]===0&&(i.enableVertexAttribArray(F),B[F]=1),q[F]!==O&&(i.vertexAttribDivisor(F,O),q[F]=O)}function S(){let F=r.newAttributes,O=r.enabledAttributes;for(let I=0,B=O.length;I<B;I++)O[I]!==F[I]&&(i.disableVertexAttribArray(I),O[I]=0)}function w(F,O,I,B,q,j,G){G===!0?i.vertexAttribIPointer(F,O,I,q,j):i.vertexAttribPointer(F,O,I,B,q,j)}function T(F,O,I,B){x();let q=B.attributes,j=I.getAttributes(),G=O.defaultAttributeValues;for(let ee in j){let Y=j[ee];if(Y.location>=0){let te=q[ee];if(te===void 0&&(ee==="instanceMatrix"&&F.instanceMatrix&&(te=F.instanceMatrix),ee==="instanceColor"&&F.instanceColor&&(te=F.instanceColor)),te!==void 0){let Me=te.normalized,Re=te.itemSize,Je=e.get(te);if(Je===void 0)continue;let J=Je.buffer,ue=Je.type,Ce=Je.bytesPerElement,Oe=ue===i.INT||ue===i.UNSIGNED_INT||te.gpuType===La;if(te.isInterleavedBufferAttribute){let ve=te.data,H=ve.isInterleavedBuffer===!0?ve.stride:ve.itemSize,ne=te.offset;if(ve.isInstancedInterleavedBuffer||ve.isInstancedBufferAttribute){for(let ie=0;ie<Y.locationSize;ie++)g(Y.location+ie,ve.meshPerAttribute);F.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ve.meshPerAttribute*ve.count)}else for(let ie=0;ie<Y.locationSize;ie++)m(Y.location+ie);i.bindBuffer(i.ARRAY_BUFFER,J);for(let ie=0;ie<Y.locationSize;ie++)w(Y.location+ie,Re/Y.locationSize,ue,Me,H*Ce,(ne+Re/Y.locationSize*ie)*Ce,Oe)}else{if(te.isInstancedBufferAttribute){for(let ve=0;ve<Y.locationSize;ve++)g(Y.location+ve,te.meshPerAttribute);F.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let ve=0;ve<Y.locationSize;ve++)m(Y.location+ve);i.bindBuffer(i.ARRAY_BUFFER,J);for(let ve=0;ve<Y.locationSize;ve++)w(Y.location+ve,Re/Y.locationSize,ue,Me,Re*Ce,Re/Y.locationSize*ve*Ce,Oe)}}else if(G!==void 0){let Me=G[ee];if(Me!==void 0)switch(Me.length){case 2:i.vertexAttrib2fv(Y.location,Me);break;case 3:i.vertexAttrib3fv(Y.location,Me);break;case 4:i.vertexAttrib4fv(Y.location,Me);break;default:i.vertexAttrib1fv(Y.location,Me)}}}}S()}function A(){D();for(let F in n){let O=n[F];for(let I in O){let B=O[I];for(let q in B){let j=B[q];for(let G in j)c(j[G].object),delete j[G];delete B[q]}}delete n[F]}}function b(F){if(n[F.id]===void 0)return;let O=n[F.id];for(let I in O){let B=O[I];for(let q in B){let j=B[q];for(let G in j)c(j[G].object),delete j[G];delete B[q]}}delete n[F.id]}function p(F){for(let O in n){let I=n[O];for(let B in I){let q=I[B];if(q[F.id]===void 0)continue;let j=q[F.id];for(let G in j)c(j[G].object),delete j[G];delete q[F.id]}}}function M(F){for(let O in n){let I=n[O],B=F.isInstancedMesh===!0?F.id:0,q=I[B];if(q!==void 0){for(let j in q){let G=q[j];for(let ee in G)c(G[ee].object),delete G[ee];delete q[j]}delete I[B],Object.keys(I).length===0&&delete n[O]}}}function D(){R(),a=!0,r!==s&&(r=s,h(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:D,resetDefaultState:R,dispose:A,releaseStatesOfGeometry:b,releaseStatesOfObject:M,releaseStatesOfProgram:p,initAttributes:x,enableAttribute:m,disableUnusedAttributes:S}}function Zm(i,e,t){let n;function s(o){n=o}function r(o,h){i.drawArrays(n,o,h),t.update(h,n,1)}function a(o,h,c){c!==0&&(i.drawArraysInstanced(n,o,h,c),t.update(h,n,c))}function l(o,h,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,o,0,h,0,c);let d=0;for(let f=0;f<c;f++)d+=h[f];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=l}function Jm(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let p=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(p){return!(p!==vn&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(p){let M=p===xn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(p!==Yt&&p!==cn&&!M&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function o(p){if(p==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp",c=o(h);c!==h&&(ke("WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&ke("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&ke("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),T=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:o,textureFormatReadable:a,textureTypeReadable:l,precision:h,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:_,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:S,maxVaryings:w,maxFragmentUniforms:T,maxSamples:A,samples:b}}function Km(i){let e=this,t=null,n=0,s=!1,r=!1,a=new jt,l=new Xe,o={value:null,needsUpdate:!1};this.uniform=o,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=c(u,d,0)},this.setState=function(u,d,f){let _=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,g=i.get(u);if(!s||_===null||_.length===0||r&&!m)r?c(null):h();else{let S=r?0:n,w=S*4,T=g.clippingState||null;o.value=T,T=c(_,d,w,f);for(let A=0;A!==w;++A)T[A]=t[A];g.clippingState=T,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=S}};function h(){o.value!==t&&(o.value=t,o.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function c(u,d,f,_){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=o.value,_!==!0||m===null){let g=f+x*4,S=d.matrixWorldInverse;l.getNormalMatrix(S),(m===null||m.length<g)&&(m=new Float32Array(g));for(let w=0,T=f;w!==x;++w,T+=4)a.copy(u[w]).applyMatrix4(S,l),a.normal.toArray(m,T),m[T+3]=a.constant}o.value=m,o.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}var nu=256,$m=3,jm=20,bu=256,Su=16,Qm=3,eg=new L,tg=new Qe,yo=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new xo(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:l=eg}=r,o=this._renderer;this._setSize(a);let h=this._allocateTarget(),c=this._getSourceTarget(!0);t>0&&(c.texture.mipmapsAutoUpdate=!1);let u=o.autoClear,d=o.autoClearColor,f=o.autoClearDepth,_=o.autoClearStencil,x=e.background;o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,x===null&&(e.background=o.getClearColor(tg));let m=new ns(n,s,c);return m.position.copy(l),m.update(o,e),o.autoClear=u,o.autoClearColor=d,o.autoClearDepth=f,o.autoClearStencil=_,e.background=x,t>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(h,t)),this._applyPMREM(h),h}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(nu,er(e))}_fromTexture(e,t){e.mapping===Gn||e.mapping===li?this._setSize(e.image.length===0?nu:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=vo(e,!1,!1),n=Math.log2(e)-$m;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=vo(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=ng(),this._integrationMaterial=ig());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Su);for(let a=0;a<=n;a++){let l=i.lodToRoughness(a,n);if(a>n-Qm)r.roughness.value=l,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let o=l>0?Math.log2(t)+.5*Math.log2(6/(bu*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=o,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=sg());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function ng(){return cs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${bu}u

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
	`)}function ig(){return cs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Su}},`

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
	`)}function sg(){return cs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${jm}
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
	`)}function rg(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===qs||f===Ys)if(e.has(d)){let _=e.get(d).texture;return l(_,d.mapping)}else{let _=d.image;if(_&&_.height>0){let x=new ir(_.height);return x.fromEquirectangularTexture(i,d),e.set(d,x),d.addEventListener("dispose",h),l(x.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,_=f===qs||f===Ys,x=f===Gn||f===li;if(_||x){let m=t.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new yo(i)),m=_?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{let S=d.image;return _&&S&&S.height>0||x&&S&&o(S)?(n===null&&(n=new yo(i)),m=_?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",c),m.texture):null}}}return d}function l(d,f){return f===qs?d.mapping=Gn:f===Ys&&(d.mapping=li),d}function o(d){let f=0,_=6;for(let x=0;x<_;x++)d[x]!==void 0&&f++;return f===_}function h(d){let f=d.target;f.removeEventListener("dispose",h);let _=e.get(f);_!==void 0&&(e.delete(f),_.dispose())}function c(d){let f=d.target;f.removeEventListener("dispose",c);let _=t.get(f);_!==void 0&&(t.delete(f),_.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function ag(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Tn("WebGLRenderer: "+n+" extension not supported."),s}}}function og(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(_=>delete s[_]);function l(_){o(_.target)}function o(_){_.index!==null&&e.remove(_.index);for(let m in _.attributes)e.remove(_.attributes[m]);_.removeEventListener("dispose",l),delete s[_.id],a.unregister(_);let x=r.get(_);x&&(e.remove(x),r.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,t.memory.geometries--}function h(_,x){return s[x.id]!==void 0||(x.addEventListener("dispose",l),s[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function c(_){let x=_.attributes;for(let m in x)e.update(x[m],i.ARRAY_BUFFER)}function u(_){let x=_.index,m=_.attributes.position,g=0;if(m===void 0)return;let S=x!==null?x.count:m.count-1,w=m.count>=65535?Rs:As,T=new w(Math.ceil(S/3)*6,1),A=T.array;if(x!==null){let p=x.array;g=x.version;for(let M=0,D=0;M<S;M+=3){let R=p[M+0],F=p[M+1],O=p[M+2];A[D++]=R,A[D++]=F,A[D++]=F,A[D++]=O,A[D++]=O,A[D++]=R}}else{g=m.version;for(let p=0,M=0;p<S;p+=3){let D=p+0,R=p+1,F=p+2;A[M++]=D,A[M++]=R,A[M++]=R,A[M++]=F,A[M++]=F,A[M++]=D}}T.version=g;let b=r.get(_);b&&e.remove(b),r.set(_,T)}function d(_){let x=r.get(_);if(x){let m=_.index;m!==null&&x.version<m.version&&u(_)}else u(_);return r.get(_)}function f(){for(let _ in s){let x=s[_].deref();x!==void 0&&o(x)}}return{get:h,update:c,getWireframeAttribute:d,dispose:f}}function lg(i,e,t){let n;function s(u){n=u}let r,a;function l(u){r=u.type,a=u.bytesPerElement}function o(u,d){i.drawElements(n,d,r,u*a),t.update(d,n,1)}function h(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*a,f),t.update(d,n,f))}function c(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let x=0;for(let m=0;m<f;m++)x+=d[m];t.update(x,n,1)}this.setMode=s,this.setIndex=l,this.render=o,this.renderInstances=h,this.renderMultiDraw=c}function cg(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,l){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=l*(r/3);break;case i.LINES:t.lines+=l*(r/2);break;case i.LINE_STRIP:t.lines+=l*(r-1);break;case i.LINE_LOOP:t.lines+=l*r;break;case i.POINTS:t.points+=l*r;break;default:ze("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function hg(i,e,t){let n=new WeakMap,s=new ft;function r(a,l,o){let h=a.morphTargetInfluences,c=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,u=c!==void 0?c.length:0,d=n.get(l);if(d===void 0||d.count!==u){let D=function(){p.dispose(),n.delete(l),l.removeEventListener("dispose",D)};d!==void 0&&d.texture.dispose();let f=l.morphAttributes.position!==void 0,_=l.morphAttributes.normal!==void 0,x=l.morphAttributes.color!==void 0,m=l.morphAttributes.position||[],g=l.morphAttributes.normal||[],S=l.morphAttributes.color||[],w=0;f===!0&&(w=1),_===!0&&(w=2),x===!0&&(w=3);let T=l.attributes.position.count*w,A=1;T>e.maxTextureSize&&(A=Math.ceil(T/e.maxTextureSize),T=e.maxTextureSize);let b=new Float32Array(T*A*4*u),p=new Ts(b,T,A,u);p.type=cn,p.needsUpdate=!0;let M=w*4;for(let R=0;R<u;R++){let F=m[R],O=g[R],I=S[R],B=T*A*4*R;for(let q=0;q<F.count;q++){let j=q*M;f===!0&&(s.fromBufferAttribute(F,q),b[B+j+0]=s.x,b[B+j+1]=s.y,b[B+j+2]=s.z,b[B+j+3]=0),_===!0&&(s.fromBufferAttribute(O,q),b[B+j+4]=s.x,b[B+j+5]=s.y,b[B+j+6]=s.z,b[B+j+7]=0),x===!0&&(s.fromBufferAttribute(I,q),b[B+j+8]=s.x,b[B+j+9]=s.y,b[B+j+10]=s.z,b[B+j+11]=I.itemSize===4?s.w:1)}}d={count:u,texture:p,size:new Ae(T,A)},n.set(l,d),l.addEventListener("dispose",D)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)o.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let x=0;x<h.length;x++)f+=h[x];let _=l.morphTargetsRelative?1:1-f;o.getUniforms().setValue(i,"morphTargetBaseInfluence",_),o.getUniforms().setValue(i,"morphTargetInfluences",h)}o.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),o.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function ug(i,e,t,n,s){let r=new WeakMap;function a(h){let c=s.render.frame,u=h.geometry,d=e.get(h,u);if(r.get(d)!==c&&(e.update(d),r.set(d,c)),h.isInstancedMesh&&(h.hasEventListener("dispose",o)===!1&&h.addEventListener("dispose",o),r.get(h)!==c&&(t.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,i.ARRAY_BUFFER),r.set(h,c))),h.isSkinnedMesh){let f=h.skeleton;r.get(f)!==c&&(f.update(),r.set(f,c))}return d}function l(){r=new WeakMap}function o(h){let c=h.target;c.removeEventListener("dispose",o),n.releaseStatesOfObject(c),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:a,dispose:l}}var dg={[xl]:"LINEAR_TONE_MAPPING",[vl]:"REINHARD_TONE_MAPPING",[yl]:"CINEON_TONE_MAPPING",[Ml]:"ACES_FILMIC_TONE_MAPPING",[Sl]:"AGX_TONE_MAPPING",[Tl]:"NEUTRAL_TONE_MAPPING",[bl]:"CUSTOM_TONE_MAPPING"};function fg(i,e,t,n,s,r){let a=new tn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,o=null,h=null,c=new Et;c.setAttribute("position",new ht([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new ht([0,2,0,0,2,0],2));let u=new ma({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Gt(c,u),f=new Mi(-1,1,1,-1,0,1),_=null,x=null,m=!1,g,S=null,w=[],T=!1,A=performance.now();this.setSize=function(b,p){a.setSize(b,p),l!==null&&l.setSize(b,p),o!==null&&o.setSize(b,p);for(let M=0;M<w.length;M++){let D=w[M];D.setSize&&D.setSize(b,p)}},this.setEffects=function(b){w=b,T=w.length>0&&w[0].isRenderPass===!0;let p=a.width,M=a.height;w.length>0&&l===null&&(l=new tn(p,M,{type:xn,depthBuffer:!1,stencilBuffer:!1}),o=new tn(p,M,{type:xn,depthBuffer:!1,stencilBuffer:!1}));let D=s===!0&&w.some(R=>R.needsDepthTexture===!0);D!==(a.depthTexture!==null)&&(D===!0&&h===null&&(h=new Vn(p,M),r===!0&&(h.format=Rn,h.type=Ei)),a.dispose(),a.depthTexture=D?h:null,a.resolveDepthBuffer=D,a.storeMultisampledDepthBuffer=D);for(let R=0;R<w.length;R++){let F=w[R];F.setSize&&F.setSize(p,M),D&&F.needsDepthTexture===!0&&F.setDepthTexture&&F.setDepthTexture(h)}},this.begin=function(b,p){if(m||b.toneMapping===An&&w.length===0)return!1;if(S=p,p!==null){let M=p.width,D=p.height;(a.width!==M||a.height!==D)&&this.setSize(M,D)}return T===!1&&b.setRenderTarget(a),g=b.toneMapping,b.toneMapping=An,!0},this.hasRenderPass=function(){return T},this.end=function(b){b.toneMapping=g,m=!0;let p=performance.now(),M=(p-A)/1e3;A=p;let D=a,R=l;for(let F=0;F<w.length;F++){let O=w[F];O.enabled!==!1&&(O.render(b,R,D,M),O.needsSwap!==!1&&(D=R,R=R===l?o:l))}if(_!==b.outputColorSpace||x!==b.toneMapping){_=b.outputColorSpace,x=b.toneMapping,u.defines={},nt.getTransfer(_)===ot&&(u.defines.SRGB_TRANSFER="");let F=dg[x];F&&(u.defines[F]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=D.texture,b.setRenderTarget(S),b.render(d,f),S=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),l!==null&&l.dispose(),o!==null&&o.dispose(),h!==null&&h.dispose(),c.dispose(),u.dispose()}}var Tu=new Wt,Eu=new Vn(1,1),wu=new Ps(1),Au=new Ts,Ru=new sa,Cu=new Cs,iu=[],su=[],ru=new Float32Array(16),au=new Float32Array(9),ou=new Float32Array(4);function hs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=iu[s];if(r===void 0&&(r=new Float32Array(s),iu[s]=r),e!==0){n.toArray(r,0);for(let a=1,l=0;a!==e;++a)l+=t,i[a].toArray(r,l)}return r}function Ct(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Pt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function bo(i,e){let t=su[e];t===void 0&&(t=new Int32Array(e),su[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function pg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function mg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;i.uniform2fv(this.addr,e),Pt(t,e)}}function gg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ct(t,e))return;i.uniform3fv(this.addr,e),Pt(t,e)}}function _g(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;i.uniform4fv(this.addr,e),Pt(t,e)}}function xg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ct(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Pt(t,e)}else{if(Ct(t,n))return;ou.set(n),i.uniformMatrix2fv(this.addr,!1,ou),Pt(t,n)}}function vg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ct(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Pt(t,e)}else{if(Ct(t,n))return;au.set(n),i.uniformMatrix3fv(this.addr,!1,au),Pt(t,n)}}function yg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ct(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Pt(t,e)}else{if(Ct(t,n))return;ru.set(n),i.uniformMatrix4fv(this.addr,!1,ru),Pt(t,n)}}function Mg(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function bg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;i.uniform2iv(this.addr,e),Pt(t,e)}}function Sg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ct(t,e))return;i.uniform3iv(this.addr,e),Pt(t,e)}}function Tg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;i.uniform4iv(this.addr,e),Pt(t,e)}}function Eg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function wg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;i.uniform2uiv(this.addr,e),Pt(t,e)}}function Ag(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ct(t,e))return;i.uniform3uiv(this.addr,e),Pt(t,e)}}function Rg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;i.uniform4uiv(this.addr,e),Pt(t,e)}}function So(i){return i.version===0&&(i.compareFunction=Fl,i.needsUpdate=!0),i}function Cg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=So(Eu):r=Tu,t.setTexture2D(e||r,s)}function Pg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Ru,s)}function Ig(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=So(wu):r=Cu,t.setTextureCube(e||r,s)}function Lg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Au,s)}function Dg(i){switch(i){case 5126:return pg;case 35664:return mg;case 35665:return gg;case 35666:return _g;case 35674:return xg;case 35675:return vg;case 35676:return yg;case 5124:case 35670:return Mg;case 35667:case 35671:return bg;case 35668:case 35672:return Sg;case 35669:case 35673:return Tg;case 5125:return Eg;case 36294:return wg;case 36295:return Ag;case 36296:return Rg;case 35678:case 36198:case 36298:case 36306:case 35682:return Cg;case 35679:case 36299:case 36307:return Pg;case 35680:case 36300:case 36308:case 36293:return Ig;case 36289:case 36303:case 36311:case 36292:return Lg}}function Ng(i,e){i.uniform1fv(this.addr,e)}function Ug(i,e){let t=hs(e,this.size,2);i.uniform2fv(this.addr,t)}function Fg(i,e){let t=hs(e,this.size,3);i.uniform3fv(this.addr,t)}function Og(i,e){let t=hs(e,this.size,4);i.uniform4fv(this.addr,t)}function Bg(i,e){let t=hs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function zg(i,e){let t=hs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function kg(i,e){let t=hs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Vg(i,e){i.uniform1iv(this.addr,e)}function Gg(i,e){i.uniform2iv(this.addr,e)}function Hg(i,e){i.uniform3iv(this.addr,e)}function Wg(i,e){i.uniform4iv(this.addr,e)}function Xg(i,e){i.uniform1uiv(this.addr,e)}function qg(i,e){i.uniform2uiv(this.addr,e)}function Yg(i,e){i.uniform3uiv(this.addr,e)}function Zg(i,e){i.uniform4uiv(this.addr,e)}function Jg(i,e,t){let n=this.cache,s=e.length,r=bo(t,s);Ct(n,r)||(i.uniform1iv(this.addr,r),Pt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=So(Eu):a=Tu;for(let l=0;l!==s;++l)t.setTexture2D(e[l]||a,r[l])}function Kg(i,e,t){let n=this.cache,s=e.length,r=bo(t,s);Ct(n,r)||(i.uniform1iv(this.addr,r),Pt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Ru,r[a])}function $g(i,e,t){let n=this.cache,s=e.length,r=bo(t,s);Ct(n,r)||(i.uniform1iv(this.addr,r),Pt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=So(wu):a=Cu;for(let l=0;l!==s;++l)t.setTextureCube(e[l]||a,r[l])}function jg(i,e,t){let n=this.cache,s=e.length,r=bo(t,s);Ct(n,r)||(i.uniform1iv(this.addr,r),Pt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Au,r[a])}function Qg(i){switch(i){case 5126:return Ng;case 35664:return Ug;case 35665:return Fg;case 35666:return Og;case 35674:return Bg;case 35675:return zg;case 35676:return kg;case 5124:case 35670:return Vg;case 35667:case 35671:return Gg;case 35668:case 35672:return Hg;case 35669:case 35673:return Wg;case 5125:return Xg;case 36294:return qg;case 36295:return Yg;case 36296:return Zg;case 35678:case 36198:case 36298:case 36306:case 35682:return Jg;case 35679:case 36299:case 36307:return Kg;case 35680:case 36300:case 36308:case 36293:return $g;case 36289:case 36303:case 36311:case 36292:return jg}}var tc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Dg(t.type)}},nc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Qg(t.type)}},ic=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let l=s[r];l.setValue(e,t[l.id],n)}}},jl=/(\w+)(\])?(\[|\.)?/g;function lu(i,e){i.seq.push(e),i.map[e.id]=e}function e0(i,e,t){let n=i.name,s=n.length;for(jl.lastIndex=0;;){let r=jl.exec(n),a=jl.lastIndex,l=r[1],o=r[2]==="]",h=r[3];if(o&&(l=l|0),h===void 0||h==="["&&a+2===s){lu(t,h===void 0?new tc(l,i,e):new nc(l,i,e));break}else{let u=t.map[l];u===void 0&&(u=new ic(l),lu(t,u)),t=u}}}var ls=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let l=e.getActiveUniform(t,a),o=e.getUniformLocation(t,l.name);e0(l,o,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let l=t[r],o=n[l.id];o.needsUpdate!==!1&&l.setValue(e,o.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function cu(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var t0=37297,n0=0;function i0(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let l=a+1;n.push(`${l===e?">":" "} ${l}: ${t[a]}`)}return n.join(`
`)}var hu=new Xe;function s0(i){nt._getMatrix(hu,nt.workingColorSpace,i);let e=`mat3( ${hu.elements.map(t=>t.toFixed(4))} )`;switch(nt.getTransfer(i)){case bs:return[e,"LinearTransferOETF"];case ot:return[e,"sRGBTransferOETF"];default:return ke("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function uu(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let l=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+i0(i.getShaderSource(e),l)}else return r}function r0(i,e){let t=s0(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var a0={[xl]:"Linear",[vl]:"Reinhard",[yl]:"Cineon",[Ml]:"ACESFilmic",[Sl]:"AgX",[Tl]:"Neutral",[bl]:"Custom"};function o0(i,e){let t=a0[e];return t===void 0?(ke("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var _o=new L;function l0(){nt.getLuminanceCoefficients(_o);let i=_o.x.toFixed(4),e=_o.y.toFixed(4),t=_o.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function c0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(nr).join(`
`)}function h0(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function u0(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:l}}return t}function nr(i){return i!==""}function du(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function fu(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var d0=/^[ \t]*#include +<([\w\d./]+)>/gm;function sc(i){return i.replace(d0,f0)}function f0(i,e){let t=$e[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return sc(t)}var p0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function pu(i){return i.replace(p0,m0)}function m0(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function mu(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var g0={[Xs]:"SHADOWMAP_TYPE_PCF",[ss]:"SHADOWMAP_TYPE_VSM"};function _0(i){return g0[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var x0={[li]:"ENVMAP_MODE_REFRACTION"};function v0(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":x0[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var y0={[_l]:"ENVMAP_BLENDING_MULTIPLY",[Ih]:"ENVMAP_BLENDING_MIX",[Lh]:"ENVMAP_BLENDING_ADD"};function M0(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":y0[i.combine]||"ENVMAP_BLENDING_NONE"}function b0(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,l=t.fragmentShader,o=_0(t),h=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=v0(t),u=M0(t),d=c0(t),f=h0(r),_=s.createProgram(),x,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(nr).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(nr).join(`
`),m.length>0&&(m+=`
`)):(x=[mu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+o:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(nr).join(`
`),m=[mu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+o:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==An?"#define TONE_MAPPING":"",t.toneMapping!==An?$e.tonemapping_pars_fragment:"",t.toneMapping!==An?o0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",$e.colorspace_pars_fragment,r0("linearToOutputTexel",t.outputColorSpace),l0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(nr).join(`
`)),a=sc(a),a=du(a,t),a=fu(a,t),l=sc(l),l=du(l,t),l=fu(l,t),a=pu(a),l=pu(l),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",t.glslVersion===Ol?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ol?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let S=g+x+a,w=g+m+l,T=cu(s,s.VERTEX_SHADER,S),A=cu(s,s.FRAGMENT_SHADER,w);s.attachShader(_,T),s.attachShader(_,A),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function b(R){if(i.debug.checkShaderErrors){let F=s.getProgramInfoLog(_)||"",O=s.getShaderInfoLog(T)||"",I=s.getShaderInfoLog(A)||"",B=F.trim(),q=O.trim(),j=I.trim(),G=!0,ee=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,T,A);else{let Y=uu(s,T,"vertex"),te=uu(s,A,"fragment");ze("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+B+`
`+Y+`
`+te)}else B!==""?ke("WebGLProgram: Program Info Log:",B):(q===""||j==="")&&(ee=!1);ee&&(R.diagnostics={runnable:G,programLog:B,vertexShader:{log:q,prefix:x},fragmentShader:{log:j,prefix:m}})}s.deleteShader(T),s.deleteShader(A),p=new ls(s,_),M=u0(s,_)}let p;this.getUniforms=function(){return p===void 0&&b(this),p};let M;this.getAttributes=function(){return M===void 0&&b(this),M};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(_,t0)),D},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=n0++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=T,this.fragmentShader=A,this}var S0=0,rc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ac(e),t.set(e,n)),n}},ac=class{constructor(e){this.id=S0++,this.code=e,this.usedTimes=0}};function T0(i){return i===ci||i===js||i===Qs}function E0(i,e,t,n,s,r){let a=new Ki,l=new rc,o=new Set,h=[],c=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(p){return o.add(p),p===0?"uv":`uv${p}`}function _(p,M,D,R,F,O){let I=R.fog,B=F.geometry,q=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?R.environment:null,j=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,G=e.get(p.envMap||q,j),ee=d[p.type],Y=n.precision;p.precision!==null&&(Y=n.getMaxPrecision(p.precision),Y!==p.precision&&ke("WebGLProgram.getParameters:",p.precision,"not supported, using",Y,"instead."));let te=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,Me=te!==void 0?te.length:0,Re=0;B.morphAttributes.position!==void 0&&(Re=1),B.morphAttributes.normal!==void 0&&(Re=2),B.morphAttributes.color!==void 0&&(Re=3);let Je,J,ue,Ce;if(ee){let Te=Pn[ee];Je=Te.vertexShader,J=Te.fragmentShader}else{Je=p.vertexShader,J=p.fragmentShader;let Te=l.getVertexShaderStage(p),Ke=l.getFragmentShaderStage(p);l.update(p,Te,Ke),ue=Te.id,Ce=Ke.id}let Oe=i.getRenderTarget(),ve=i.state.buffers.depth.getReversed(),H=F.isInstancedMesh===!0,ne=F.isBatchedMesh===!0,ie=!!p.map,ye=!!p.matcap,Ne=!!G,W=Ne&&G.isPMREMTexture===!0,Pe=!!p.aoMap,be=!!p.lightMap,se=!!p.bumpMap&&p.wireframe===!1,We=!!p.normalMap,et=!!p.displacementMap,le=!!p.emissiveMap,yt=!!p.metalnessMap,Nt=!!p.roughnessMap,sn=p.anisotropy>0,N=p.clearcoat>0,rn=p.diffuseRoughness>0,xt=p.dispersion>0,vt=p.retroreflectivity>0,pe=p.iridescence>0,At=p.sheen>0,Ve=p.transmission>0,qe=sn&&!!p.anisotropyMap,E=N&&!!p.clearcoatMap,v=N&&!!p.clearcoatNormalMap,z=N&&!!p.clearcoatRoughnessMap,re=rn&&!!p.diffuseRoughnessMap,Q=pe&&!!p.iridescenceMap,de=pe&&!!p.iridescenceThicknessMap,me=At&&!!p.sheenColorMap,K=At&&!!p.sheenRoughnessMap,$=!!p.specularMap,fe=!!p.specularColorMap,Ie=!!p.specularIntensityMap,C=Ve&&!!p.transmissionMap,Z=Ve&&!!p.thicknessMap,ae=!!p.gradientMap,he=!!p.alphaMap,xe=p.alphaTest>0,Se=!!p.alphaHash,Ge=!!p.extensions,oe=An;p.toneMapped&&(Oe===null||Oe.isXRRenderTarget===!0)&&(oe=i.toneMapping);let Ye=W?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,Fe={shaderID:ee,shaderType:p.type,shaderName:p.name,vertexShader:Je,fragmentShader:J,defines:p.defines,customVertexShaderID:ue,customFragmentShaderID:Ce,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:Y,batching:ne,batchingColor:ne&&F._colorsTexture!==null,instancing:H,instancingColor:H&&F.instanceColor!==null,instancingMorph:H&&F.morphTexture!==null,outputColorSpace:Oe===null?i.outputColorSpace:Oe.isXRRenderTarget===!0?Oe.texture.colorSpace:nt.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:ie,matcap:ye,envMap:Ne,envMapMode:Ne&&G.mapping,envMapPMREM:W,envMapMaxLod:W?Ye.length-1:null,envMapSize:W?Ye[0].width:null,aoMap:Pe,lightMap:be,bumpMap:se,normalMap:We,displacementMap:et,emissiveMap:le,normalMapObjectSpace:We&&p.normalMapType===Uh,normalMapTangentSpace:We&&p.normalMapType===mo,packedNormalMap:We&&p.normalMapType===mo&&T0(p.normalMap.format),metalnessMap:yt,roughnessMap:Nt,anisotropy:sn,anisotropyMap:qe,clearcoat:N,clearcoatMap:E,clearcoatNormalMap:v,clearcoatRoughnessMap:z,diffuseRoughness:rn,diffuseRoughnessMap:re,dispersion:xt,retroreflection:vt,iridescence:pe,iridescenceMap:Q,iridescenceThicknessMap:de,sheen:At,sheenColorMap:me,sheenRoughnessMap:K,specularMap:$,specularColorMap:fe,specularIntensityMap:Ie,transmission:Ve,transmissionMap:C,thicknessMap:Z,gradientMap:ae,opaque:p.transparent===!1&&p.blending===rs&&p.alphaToCoverage===!1,alphaMap:he,alphaTest:xe,alphaHash:Se,combine:p.combine,mapUv:ie&&f(p.map.channel),aoMapUv:Pe&&f(p.aoMap.channel),lightMapUv:be&&f(p.lightMap.channel),bumpMapUv:se&&f(p.bumpMap.channel),normalMapUv:We&&f(p.normalMap.channel),displacementMapUv:et&&f(p.displacementMap.channel),emissiveMapUv:le&&f(p.emissiveMap.channel),metalnessMapUv:yt&&f(p.metalnessMap.channel),roughnessMapUv:Nt&&f(p.roughnessMap.channel),anisotropyMapUv:qe&&f(p.anisotropyMap.channel),clearcoatMapUv:E&&f(p.clearcoatMap.channel),clearcoatNormalMapUv:v&&f(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&f(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:re&&f(p.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&f(p.iridescenceMap.channel),iridescenceThicknessMapUv:de&&f(p.iridescenceThicknessMap.channel),sheenColorMapUv:me&&f(p.sheenColorMap.channel),sheenRoughnessMapUv:K&&f(p.sheenRoughnessMap.channel),specularMapUv:$&&f(p.specularMap.channel),specularColorMapUv:fe&&f(p.specularColorMap.channel),specularIntensityMapUv:Ie&&f(p.specularIntensityMap.channel),transmissionMapUv:C&&f(p.transmissionMap.channel),thicknessMapUv:Z&&f(p.thicknessMap.channel),alphaMapUv:he&&f(p.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(We||sn),vertexNormals:!!B.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!B.attributes.uv&&(ie||he),fog:!!I,useFog:p.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||B.attributes.normal===void 0&&We===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ve,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:Me,morphTextureStride:Re,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:O.filter(Te=>Te.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:oe,decodeVideoTexture:ie&&p.map.isVideoTexture===!0&&nt.getTransfer(p.map.colorSpace)===ot,decodeVideoTextureEmissive:le&&p.emissiveMap.isVideoTexture===!0&&nt.getTransfer(p.emissiveMap.colorSpace)===ot,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===qt,flipSided:p.side===Ht,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:Ge&&p.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ge&&p.extensions.multiDraw===!0||ne)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return Fe.vertexUv1s=o.has(1),Fe.vertexUv2s=o.has(2),Fe.vertexUv3s=o.has(3),o.clear(),Fe}function x(p){let M=[];if(p.shaderID?M.push(p.shaderID):(M.push(p.customVertexShaderID),M.push(p.customFragmentShaderID)),p.defines!==void 0)for(let D in p.defines)M.push(D),M.push(p.defines[D]);return p.isRawShaderMaterial===!1&&(m(M,p),g(M,p)),M.push(p.customProgramCacheKey),M.join()}function m(p,M){p.push(M.precision),p.push(M.outputColorSpace),p.push(M.envMapMode),p.push(M.envMapPMREM),p.push(M.envMapMaxLod),p.push(M.envMapSize),p.push(M.mapUv),p.push(M.alphaMapUv),p.push(M.lightMapUv),p.push(M.aoMapUv),p.push(M.bumpMapUv),p.push(M.normalMapUv),p.push(M.displacementMapUv),p.push(M.emissiveMapUv),p.push(M.metalnessMapUv),p.push(M.roughnessMapUv),p.push(M.anisotropyMapUv),p.push(M.clearcoatMapUv),p.push(M.clearcoatNormalMapUv),p.push(M.clearcoatRoughnessMapUv),p.push(M.diffuseRoughnessMapUv),p.push(M.iridescenceMapUv),p.push(M.iridescenceThicknessMapUv),p.push(M.sheenColorMapUv),p.push(M.sheenRoughnessMapUv),p.push(M.specularMapUv),p.push(M.specularColorMapUv),p.push(M.specularIntensityMapUv),p.push(M.transmissionMapUv),p.push(M.thicknessMapUv),p.push(M.combine),p.push(M.fogExp2),p.push(M.sizeAttenuation),p.push(M.morphTargetsCount),p.push(M.numSunLights),p.push(M.numDirLights),p.push(M.numPointLights),p.push(M.numSpotLights),p.push(M.numSpotLightMaps),p.push(M.numHemiLights),p.push(M.numRectAreaLights),p.push(M.numSunLightShadows),p.push(M.numDirLightShadows),p.push(M.numPointLightShadows),p.push(M.numSpotLightShadows),p.push(M.numSpotLightShadowsWithMaps),p.push(M.numLightProbeGrids),p.push(M.shadowMapType),p.push(M.toneMapping),p.push(M.numClippingPlanes),p.push(M.numClipIntersection),p.push(M.depthPacking)}function g(p,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),p.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),p.push(a.mask)}function S(p){let M=d[p.type],D;if(M){let R=Pn[M];D=Kh.clone(R.uniforms)}else D=p.uniforms;return D}function w(p,M){let D=c.get(M);return D!==void 0?++D.usedTimes:(D=new b0(i,M,p,s),h.push(D),c.set(M,D)),D}function T(p){if(--p.usedTimes===0){let M=h.indexOf(p);h[M]=h[h.length-1],h.pop(),c.delete(p.cacheKey),p.destroy()}}function A(p){l.remove(p)}function b(){l.dispose()}return{getParameters:_,getProgramCacheKey:x,getUniforms:S,acquireProgram:w,releaseProgram:T,releaseShaderCache:A,programs:h,dispose:b}}function w0(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let l=i.get(a);return l===void 0&&(l={},i.set(a,l)),l}function n(a){i.delete(a)}function s(a,l,o){i.get(a)[l]=o}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function A0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function gu(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function _u(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function l(d,f,_,x,m,g){let S=i[e];return S===void 0?(S={id:d.id,object:d,geometry:f,material:_,materialVariant:a(d),groupOrder:x,renderOrder:d.renderOrder,z:m,group:g},i[e]=S):(S.id=d.id,S.object=d,S.geometry=f,S.material=_,S.materialVariant=a(d),S.groupOrder=x,S.renderOrder=d.renderOrder,S.z=m,S.group=g),e++,S}function o(d,f,_,x,m,g,S){S.reversedDepth===!0&&(m=-m);let w=l(d,f,_,x,m,g);_.transmission>0?n.push(w):_.transparent===!0?s.push(w):t.push(w)}function h(d,f,_,x,m,g){let S=l(d,f,_,x,m,g);_.transmission>0?n.unshift(S):_.transparent===!0?s.unshift(S):t.unshift(S)}function c(d,f){t.length>1&&t.sort(d||A0),n.length>1&&n.sort(f||gu),s.length>1&&s.sort(f||gu)}function u(){for(let d=e,f=i.length;d<f;d++){let _=i[d];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:h,finish:u,sort:c}}function R0(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new _u,i.set(n,[a])):s>=r.length?(a=new _u,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function C0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new L,color:new Qe};break;case"SpotLight":t={position:new L,direction:new L,color:new Qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new Qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new Qe,groundColor:new Qe};break;case"RectAreaLight":t={color:new Qe,position:new L,halfWidth:new L,halfHeight:new L};break}return i[e.id]=t,t}}}function P0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var I0=0;function L0(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function D0(i){let e=new C0,t=P0(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new L,r=new dt,a=new dt;function l(h){let c=0,u=0,d=0,f=0,_=0,x=0,m=0,g=0,S=0,w=0,T=0,A=0,b=0,p=0,M=0,D=0;h.sort(L0);for(let F=0,O=h.length;F<O;F++){let I=h[F],B=I.color,q=I.intensity,j=I.distance,G=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===ci?G=I.shadow.map.texture:G=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)c+=B.r*q,u+=B.g*q,d+=B.b*q;else if(I.isSunLight){let ee=e.get(I);if(ee.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let Y=I.shadow,te=t.get(I);te.shadowIntensity=Y.intensity,te.shadowBias=Y.bias,te.shadowNormalBias=Y.normalBias,te.shadowRadius=Y.radius,te.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),n.sunShadow[_]=te,n.sunShadowMap[_]=G;let Me=Y.getViewportCount();for(let Re=0;Re<Me;Re++)n.sunShadowMatrix[x+Re]=Y.getMatrix(Re),n.sunShadowCascade[x+Re]=Y._cascadeData[Re];x+=Me,_++}n.sun[f]=ee,f++}else if(I.isDirectionalLight){let ee=e.get(I);if(ee.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let Y=I.shadow,te=t.get(I);te.shadowIntensity=Y.intensity,te.shadowBias=Y.bias,te.shadowNormalBias=Y.normalBias,te.shadowRadius=Y.radius,te.shadowMapSize=Y.mapSize,n.directionalShadow[m]=te,n.directionalShadowMap[m]=G,n.directionalShadowMatrix[m]=I.shadow.matrix,A++}n.directional[m]=ee,m++}else if(I.isSpotLight){let ee=e.get(I);ee.position.setFromMatrixPosition(I.matrixWorld),ee.color.copy(B).multiplyScalar(q),ee.distance=j,ee.coneCos=Math.cos(I.angle),ee.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),ee.decay=I.decay,n.spot[S]=ee;let Y=I.shadow;if(I.map&&(n.spotLightMap[M]=I.map,M++,Y.updateMatrices(I),I.castShadow&&D++),n.spotLightMatrix[S]=Y.matrix,I.castShadow){let te=t.get(I);te.shadowIntensity=Y.intensity,te.shadowBias=Y.bias,te.shadowNormalBias=Y.normalBias,te.shadowRadius=Y.radius,te.shadowMapSize=Y.mapSize,n.spotShadow[S]=te,n.spotShadowMap[S]=G,p++}S++}else if(I.isRectAreaLight){let ee=e.get(I);ee.color.copy(B).multiplyScalar(q),ee.halfWidth.set(I.width*.5,0,0),ee.halfHeight.set(0,I.height*.5,0),n.rectArea[w]=ee,w++}else if(I.isPointLight){let ee=e.get(I);if(ee.color.copy(I.color).multiplyScalar(I.intensity),ee.distance=I.distance,ee.decay=I.decay,I.castShadow){let Y=I.shadow,te=t.get(I);te.shadowIntensity=Y.intensity,te.shadowBias=Y.bias,te.shadowNormalBias=Y.normalBias,te.shadowRadius=Y.radius,te.shadowMapSize=Y.mapSize,te.shadowCameraNear=Y.camera.near,te.shadowCameraFar=Y.camera.far,n.pointShadow[g]=te,n.pointShadowMap[g]=G,n.pointShadowMatrix[g]=I.shadow.matrix,b++}n.point[g]=ee,g++}else if(I.isHemisphereLight){let ee=e.get(I);ee.skyColor.copy(I.color).multiplyScalar(q),ee.groundColor.copy(I.groundColor).multiplyScalar(q),n.hemi[T]=ee,T++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ee.LTC_FLOAT_1,n.rectAreaLTC2=Ee.LTC_FLOAT_2):(n.rectAreaLTC1=Ee.LTC_HALF_1,n.rectAreaLTC2=Ee.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=u,n.ambient[2]=d;let R=n.hash;(R.sunLength!==f||R.directionalLength!==m||R.pointLength!==g||R.spotLength!==S||R.rectAreaLength!==w||R.hemiLength!==T||R.numSunShadows!==_||R.numDirectionalShadows!==A||R.numPointShadows!==b||R.numSpotShadows!==p||R.numSpotMaps!==M)&&(n.sun.length=f,n.directional.length=m,n.spot.length=S,n.rectArea.length=w,n.point.length=g,n.hemi.length=T,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=p,n.spotShadowMap.length=p,n.spotLightMatrix.length=p+M-D,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=D,R.sunLength=f,R.directionalLength=m,R.pointLength=g,R.spotLength=S,R.rectAreaLength=w,R.hemiLength=T,R.numSunShadows=_,R.numDirectionalShadows=A,R.numPointShadows=b,R.numSpotShadows=p,R.numSpotMaps=M,n.version=I0++)}function o(h,c){let u=0,d=0,f=0,_=0,x=0,m=0,g=c.matrixWorldInverse;for(let S=0,w=h.length;S<w;S++){let T=h[S];if(T.isSunLight){let A=n.sun[u];A.direction.setFromMatrixPosition(T.matrixWorld),A.direction.transformDirection(g),u++}else if(T.isDirectionalLight){let A=n.directional[d];A.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),d++}else if(T.isSpotLight){let A=n.spot[_];A.position.setFromMatrixPosition(T.matrixWorld),A.position.applyMatrix4(g),A.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),_++}else if(T.isRectAreaLight){let A=n.rectArea[x];A.position.setFromMatrixPosition(T.matrixWorld),A.position.applyMatrix4(g),a.identity(),r.copy(T.matrixWorld),r.premultiply(g),a.extractRotation(r),A.halfWidth.set(T.width*.5,0,0),A.halfHeight.set(0,T.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),x++}else if(T.isPointLight){let A=n.point[f];A.position.setFromMatrixPosition(T.matrixWorld),A.position.applyMatrix4(g),f++}else if(T.isHemisphereLight){let A=n.hemi[m];A.direction.setFromMatrixPosition(T.matrixWorld),A.direction.transformDirection(g),m++}}}return{setup:l,setupView:o,state:n}}function xu(i){let e=new D0(i),t=[],n=[],s=[];function r(u){c.camera=u,t.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function l(u){n.push(u)}function o(){e.setup(t),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function h(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:c,setupLights:o,setupLightsView:h,pushLight:a,pushShadow:l}}function N0(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),l;return a===void 0?(l=new xu(i),e.set(s,[l])):r>=a.length?(l=new xu(i),a.push(l)):l=a[r],l}function n(){e=new WeakMap}return{get:t,dispose:n}}var U0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,F0=`uniform sampler2D shadow_pass;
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
}`,O0=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],B0=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],vu=new dt,tr=new L,Ql=new L;function z0(i,e,t){let n=new ei,s=new Ae,r=new Ae,a=new ft,l=new ga,o=new _a,h={},c=t.maxTextureSize,u={[oi]:Ht,[Ht]:oi,[qt]:qt},d=new wn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ae},radius:{value:4}},vertexShader:U0,fragmentShader:F0}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let _=new Et;_.setAttribute("position",new Dt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Gt(_,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Xs;let g=this.type;this.render=function(b,p,M){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;this.type===dh&&(ke("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Xs);let D=i.getRenderTarget(),R=i.getActiveCubeFace(),F=i.getActiveMipmapLevel(),O=i.state;O.setBlending(bi),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let I=g!==this.type;I&&p.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(q=>q.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,q=b.length;B<q;B++){let j=b[B],G=j.shadow;if(G===void 0){ke("WebGLShadowMap:",j,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let ee=G.getFrameExtents();s.multiply(ee),r.copy(G.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(r.x=Math.floor(c/ee.x),s.x=r.x*ee.x,G.mapSize.x=r.x),s.y>c&&(r.y=Math.floor(c/ee.y),s.y=r.y*ee.y,G.mapSize.y=r.y));let Y=i.state.buffers.depth.getReversed();if(G.camera._reversedDepth=Y,G.map===null||I===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===ss){if(j.isPointLight){ke("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new tn(s.x,s.y,{format:ci,type:xn,minFilter:Vt,magFilter:Vt,generateMipmaps:!1}),G.map.texture.name=j.name+".shadowMap",G.map.depthTexture=new Vn(s.x,s.y,cn),G.map.depthTexture.name=j.name+".shadowMapDepth",G.map.depthTexture.format=En,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Mt,G.map.depthTexture.magFilter=Mt}else j.isPointLight?(G.map=new ir(s.x),G.map.depthTexture=new Ps(s.x,_n)):(G.map=new tn(s.x,s.y),G.map.depthTexture=new Vn(s.x,s.y,_n)),G.map.depthTexture.name=j.name+".shadowMap",G.map.depthTexture.format=En,this.type===Xs?(G.map.depthTexture.compareFunction=Y?Ul:Nl,G.map.depthTexture.minFilter=Vt,G.map.depthTexture.magFilter=Vt):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Mt,G.map.depthTexture.magFilter=Mt);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==s.x||G.map.height!==s.y)&&G.map.setSize(s.x,s.y);let te=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();j.isPointLight!==!0&&G.updateMatrices(j,M);let Me=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:M.layers;for(let Re=0;Re<te;Re++){let Je=G.getCamera(Re);if(j.isPointLight){let J=G.camera,ue=G.matrix,Ce=j.distance||J.far;Ce!==J.far&&(J.far=Ce,J.updateProjectionMatrix()),tr.setFromMatrixPosition(j.matrixWorld),J.position.copy(tr),Ql.copy(J.position),Ql.add(O0[Re]),J.up.copy(B0[Re]),J.lookAt(Ql),J.updateMatrixWorld(),ue.makeTranslation(-tr.x,-tr.y,-tr.z),vu.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),G._frustum.setFromProjectionMatrix(vu,J.coordinateSystem,J.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)i.setRenderTarget(G.map,Re),i.clear();else{Re===0&&(i.setRenderTarget(G.map),i.clear());let J=G.getViewport(Re);a.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),O.viewport(a)}n=G.getFrustum(Re),T(p,M,Je,j,Me,this.type)}G.isPointLightShadow!==!0&&this.type===ss&&S(G,M),G.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(D,R,F)};function S(b,p){let M=e.update(x);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null?b.mapPass=new tn(s.x,s.y,{format:ci,type:xn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),d.uniforms.shadow_pass.value=b.map.depthTexture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(p,null,M,d,x,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(p,null,M,f,x,null)}function w(b,p,M,D){let R=null,F=M.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(F!==void 0)R=F;else if(R=M.isPointLight===!0?o:l,i.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let O=R.uuid,I=p.uuid,B=h[O];B===void 0&&(B={},h[O]=B);let q=B[I];q===void 0&&(q=R.clone(),B[I]=q,p.addEventListener("dispose",A)),R=q}if(R.visible=p.visible,R.wireframe=p.wireframe,D===ss?R.side=p.shadowSide!==null?p.shadowSide:p.side:R.side=p.shadowSide!==null?p.shadowSide:u[p.side],R.alphaMap=p.alphaMap,R.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,R.map=p.map,R.clipShadows=p.clipShadows,R.clippingPlanes=p.clippingPlanes,R.clipIntersection=p.clipIntersection,R.displacementMap=p.displacementMap,R.displacementScale=p.displacementScale,R.displacementBias=p.displacementBias,R.wireframeLinewidth=p.wireframeLinewidth,R.linewidth=p.linewidth,M.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let O=i.properties.get(R);O.light=M}return R}function T(b,p,M,D,R,F){if(b.visible===!1)return;if(b.layers.test(R)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&F===ss)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,b.matrixWorld);let B=e.update(b),q=b.material;if(Array.isArray(q)){let j=B.groups;for(let G=0,ee=j.length;G<ee;G++){let Y=j[G],te=q[Y.materialIndex];if(te&&te.visible){let Me=w(b,te,D,F);b.onBeforeShadow(i,b,p,M,B,Me,Y),i.renderBufferDirect(M,null,B,Me,b,Y),b.onAfterShadow(i,b,p,M,B,Me,Y)}}}else if(q.visible){let j=w(b,q,D,F);b.onBeforeShadow(i,b,p,M,B,j,null),i.renderBufferDirect(M,null,B,j,b,null),b.onAfterShadow(i,b,p,M,B,j,null)}}let I=b.children;for(let B=0,q=I.length;B<q;B++)T(I[B],p,M,D,R,F)}function A(b){b.target.removeEventListener("dispose",A);for(let M in h){let D=h[M],R=b.target.uuid;R in D&&(D[R].dispose(),delete D[R])}}}function k0(i,e){function t(){let C=!1,Z=new ft,ae=null,he=new ft(0,0,0,0);return{setMask:function(xe){ae!==xe&&!C&&(i.colorMask(xe,xe,xe,xe),ae=xe)},setLocked:function(xe){C=xe},setClear:function(xe,Se,Ge,oe,Ye){Ye===!0&&(xe*=oe,Se*=oe,Ge*=oe),Z.set(xe,Se,Ge,oe),he.equals(Z)===!1&&(i.clearColor(xe,Se,Ge,oe),he.copy(Z))},reset:function(){C=!1,ae=null,he.set(-1,0,0,0)}}}function n(){let C=!1,Z=!1,ae=null,he=null,xe=null;return{setReversed:function(Se){if(Z!==Se){let Ge=e.get("EXT_clip_control");Se?Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.ZERO_TO_ONE_EXT):Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.NEGATIVE_ONE_TO_ONE_EXT),Z=Se;let oe=xe;xe=null,this.setClear(oe)}},getReversed:function(){return Z},setTest:function(Se){Se?ve(i.DEPTH_TEST):H(i.DEPTH_TEST)},setMask:function(Se){ae!==Se&&!C&&(i.depthMask(Se),ae=Se)},setFunc:function(Se){if(Z&&(Se=qh[Se]),he!==Se){switch(Se){case qr:i.depthFunc(i.NEVER);break;case Yr:i.depthFunc(i.ALWAYS);break;case Zr:i.depthFunc(i.LESS);break;case Xi:i.depthFunc(i.LEQUAL);break;case Jr:i.depthFunc(i.EQUAL);break;case Kr:i.depthFunc(i.GEQUAL);break;case $r:i.depthFunc(i.GREATER);break;case jr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}he=Se}},setLocked:function(Se){C=Se},setClear:function(Se){xe!==Se&&(xe=Se,Z&&(Se=1-Se),i.clearDepth(Se))},reset:function(){C=!1,ae=null,he=null,xe=null,Z=!1}}}function s(){let C=!1,Z=null,ae=null,he=null,xe=null,Se=null,Ge=null,oe=null,Ye=null;return{setTest:function(Fe){C||(Fe?ve(i.STENCIL_TEST):H(i.STENCIL_TEST))},setMask:function(Fe){Z!==Fe&&!C&&(i.stencilMask(Fe),Z=Fe)},setFunc:function(Fe,Te,Ke){(ae!==Fe||he!==Te||xe!==Ke)&&(i.stencilFunc(Fe,Te,Ke),ae=Fe,he=Te,xe=Ke)},setOp:function(Fe,Te,Ke){(Se!==Fe||Ge!==Te||oe!==Ke)&&(i.stencilOp(Fe,Te,Ke),Se=Fe,Ge=Te,oe=Ke)},setLocked:function(Fe){C=Fe},setClear:function(Fe){Ye!==Fe&&(i.clearStencil(Fe),Ye=Fe)},reset:function(){C=!1,Z=null,ae=null,he=null,xe=null,Se=null,Ge=null,oe=null,Ye=null}}}let r=new t,a=new n,l=new s,o={},h=new WeakMap,c={},u={},d={},f=new WeakMap,_=[],x=null,m=!1,g=null,S=null,w=null,T=null,A=null,b=null,p=null,M=new Qe(0,0,0),D=0,R=!1,F=null,O=null,I=null,B=null,q=null,j=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,ee=0,Y=i.getParameter(i.VERSION);Y.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec(Y)[1]),G=ee>=1):Y.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),G=ee>=2);let te=null,Me={},Re=i.getParameter(i.SCISSOR_BOX),Je=i.getParameter(i.VIEWPORT),J=new ft().fromArray(Re),ue=new ft().fromArray(Je);function Ce(C,Z,ae,he){let xe=new Uint8Array(4),Se=i.createTexture();i.bindTexture(C,Se),i.texParameteri(C,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(C,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ge=0;Ge<ae;Ge++)C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY?i.texImage3D(Z,0,i.RGBA,1,1,he,0,i.RGBA,i.UNSIGNED_BYTE,xe):i.texImage2D(Z+Ge,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,xe);return Se}let Oe={};Oe[i.TEXTURE_2D]=Ce(i.TEXTURE_2D,i.TEXTURE_2D,1),Oe[i.TEXTURE_CUBE_MAP]=Ce(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Oe[i.TEXTURE_2D_ARRAY]=Ce(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Oe[i.TEXTURE_3D]=Ce(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),l.setClear(0),ve(i.DEPTH_TEST),a.setFunc(Xi),We(!1),et(ul),ve(i.CULL_FACE),be(bi);function ve(C){c[C]!==!0&&(i.enable(C),c[C]=!0)}function H(C){c[C]!==!1&&(i.disable(C),c[C]=!1)}function ne(C,Z){return C===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===Z&&d[i.READ_FRAMEBUFFER]===Z?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Z),d[i.DRAW_FRAMEBUFFER]=Z,d[i.READ_FRAMEBUFFER]=Z,!0):d[C]===Z?!1:(i.bindFramebuffer(C,Z),d[C]=Z,!0)}function ie(C){return C===i.FRAMEBUFFER&&(C=i.DRAW_FRAMEBUFFER),d[C]||null}function ye(C,Z){let ae=_,he=!1;if(C){ae=f.get(Z),ae===void 0&&(ae=[],f.set(Z,ae));let xe=C.textures;if(ae.length!==xe.length||ae[0]!==i.COLOR_ATTACHMENT0){for(let Se=0,Ge=xe.length;Se<Ge;Se++)ae[Se]=i.COLOR_ATTACHMENT0+Se;ae.length=xe.length,he=!0}}else ae[0]!==i.BACK&&(ae[0]=i.BACK,he=!0);he&&i.drawBuffers(ae)}function Ne(C){return x!==C?(i.useProgram(C),x=C,!0):!1}let W={[Si]:i.FUNC_ADD,[ph]:i.FUNC_SUBTRACT,[mh]:i.FUNC_REVERSE_SUBTRACT};W[gh]=i.MIN,W[_h]=i.MAX;let Pe={[xh]:i.ZERO,[vh]:i.ONE,[yh]:i.SRC_COLOR,[ml]:i.SRC_ALPHA,[wh]:i.SRC_ALPHA_SATURATE,[Th]:i.DST_COLOR,[bh]:i.DST_ALPHA,[Mh]:i.ONE_MINUS_SRC_COLOR,[gl]:i.ONE_MINUS_SRC_ALPHA,[Eh]:i.ONE_MINUS_DST_COLOR,[Sh]:i.ONE_MINUS_DST_ALPHA,[Ah]:i.CONSTANT_COLOR,[Rh]:i.ONE_MINUS_CONSTANT_COLOR,[Ch]:i.CONSTANT_ALPHA,[Ph]:i.ONE_MINUS_CONSTANT_ALPHA};function be(C,Z,ae,he,xe,Se,Ge,oe,Ye,Fe){if(C===bi){m===!0&&(H(i.BLEND),m=!1);return}if(m===!1&&(ve(i.BLEND),m=!0),C!==fh){if(C!==g||Fe!==R){if((S!==Si||A!==Si)&&(i.blendEquation(i.FUNC_ADD),S=Si,A=Si),Fe)switch(C){case rs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case dl:i.blendFunc(i.ONE,i.ONE);break;case fl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case pl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ze("WebGLState: Invalid blending: ",C);break}else switch(C){case rs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case dl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case fl:ze("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case pl:ze("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ze("WebGLState: Invalid blending: ",C);break}w=null,T=null,b=null,p=null,M.set(0,0,0),D=0,g=C,R=Fe}return}xe=xe||Z,Se=Se||ae,Ge=Ge||he,(Z!==S||xe!==A)&&(i.blendEquationSeparate(W[Z],W[xe]),S=Z,A=xe),(ae!==w||he!==T||Se!==b||Ge!==p)&&(i.blendFuncSeparate(Pe[ae],Pe[he],Pe[Se],Pe[Ge]),w=ae,T=he,b=Se,p=Ge),(oe.equals(M)===!1||Ye!==D)&&(i.blendColor(oe.r,oe.g,oe.b,Ye),M.copy(oe),D=Ye),g=C,R=!1}function se(C,Z){C.side===qt?H(i.CULL_FACE):ve(i.CULL_FACE);let ae=C.side===Ht;Z&&(ae=!ae),We(ae),C.blending===rs&&C.transparent===!1?be(bi):be(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),a.setFunc(C.depthFunc),a.setTest(C.depthTest),a.setMask(C.depthWrite),r.setMask(C.colorWrite);let he=C.stencilWrite;l.setTest(he),he&&(l.setMask(C.stencilWriteMask),l.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),l.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),yt(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?ve(i.SAMPLE_ALPHA_TO_COVERAGE):H(i.SAMPLE_ALPHA_TO_COVERAGE)}function We(C){F!==C&&(C?i.frontFace(i.CW):i.frontFace(i.CCW),F=C)}function et(C){C!==hh?(ve(i.CULL_FACE),C!==O&&(C===ul?i.cullFace(i.BACK):C===uh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):H(i.CULL_FACE),O=C}function le(C){C!==I&&(G&&i.lineWidth(C),I=C)}function yt(C,Z,ae){C?(ve(i.POLYGON_OFFSET_FILL),(B!==Z||q!==ae)&&(B=Z,q=ae,a.getReversed()&&(Z=-Z,ae=-ae),i.polygonOffset(Z,ae))):H(i.POLYGON_OFFSET_FILL)}function Nt(C){C?ve(i.SCISSOR_TEST):H(i.SCISSOR_TEST)}function sn(C){C===void 0&&(C=i.TEXTURE0+j-1),te!==C&&(i.activeTexture(C),te=C)}function N(C,Z,ae){ae===void 0&&(te===null?ae=i.TEXTURE0+j-1:ae=te);let he=Me[ae];he===void 0&&(he={type:void 0,texture:void 0},Me[ae]=he),(he.type!==C||he.texture!==Z)&&(te!==ae&&(i.activeTexture(ae),te=ae),i.bindTexture(C,Z||Oe[C]),he.type=C,he.texture=Z)}function rn(){let C=Me[te];C!==void 0&&C.type!==void 0&&(i.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function xt(){try{i.compressedTexImage2D(...arguments)}catch(C){ze("WebGLState:",C)}}function vt(){try{i.compressedTexImage3D(...arguments)}catch(C){ze("WebGLState:",C)}}function pe(){try{i.texSubImage2D(...arguments)}catch(C){ze("WebGLState:",C)}}function At(){try{i.texSubImage3D(...arguments)}catch(C){ze("WebGLState:",C)}}function Ve(){try{i.compressedTexSubImage2D(...arguments)}catch(C){ze("WebGLState:",C)}}function qe(){try{i.compressedTexSubImage3D(...arguments)}catch(C){ze("WebGLState:",C)}}function E(){try{i.texStorage2D(...arguments)}catch(C){ze("WebGLState:",C)}}function v(){try{i.texStorage3D(...arguments)}catch(C){ze("WebGLState:",C)}}function z(){try{i.texImage2D(...arguments)}catch(C){ze("WebGLState:",C)}}function re(){try{i.texImage3D(...arguments)}catch(C){ze("WebGLState:",C)}}function Q(C){return u[C]!==void 0?u[C]:i.getParameter(C)}function de(C,Z){u[C]!==Z&&(i.pixelStorei(C,Z),u[C]=Z)}function me(C){J.equals(C)===!1&&(i.scissor(C.x,C.y,C.z,C.w),J.copy(C))}function K(C){ue.equals(C)===!1&&(i.viewport(C.x,C.y,C.z,C.w),ue.copy(C))}function $(C,Z){let ae=h.get(Z);ae===void 0&&(ae=new WeakMap,h.set(Z,ae));let he=ae.get(C);he===void 0&&(he=i.getUniformBlockIndex(Z,C.name),i.uniformBlockBinding(Z,he,he),ae.set(C,he))}function fe(C,Z,ae){let xe=h.get(Z).get(C);o[xe]!==ae&&(i.bindBufferBase(i.UNIFORM_BUFFER,xe,ae),o[xe]=ae)}function Ie(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),c={},u={},te=null,Me={},d={},o={},f=new WeakMap,_=[],x=null,m=!1,g=null,S=null,w=null,T=null,A=null,b=null,p=null,M=new Qe(0,0,0),D=0,R=!1,F=null,O=null,I=null,B=null,q=null,J.set(0,0,i.canvas.width,i.canvas.height),ue.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),l.reset()}return{buffers:{color:r,depth:a,stencil:l},enable:ve,disable:H,bindFramebuffer:ne,getBoundFramebuffer:ie,drawBuffers:ye,useProgram:Ne,setBlending:be,setMaterial:se,setFlipSided:We,setCullFace:et,setLineWidth:le,setPolygonOffset:yt,setScissorTest:Nt,activeTexture:sn,bindTexture:N,unbindTexture:rn,compressedTexImage2D:xt,compressedTexImage3D:vt,texImage2D:z,texImage3D:re,pixelStorei:de,getParameter:Q,updateUBOMapping:$,uniformBlockBinding:fe,texStorage2D:E,texStorage3D:v,texSubImage2D:pe,texSubImage3D:At,compressedTexSubImage2D:Ve,compressedTexSubImage3D:qe,scissor:me,viewport:K,reset:Ie}}function V0(i,e,t,n,s,r,a){let l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,o=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Ae,c=new WeakMap,u=new Set,d,f=new WeakMap,_=new Set,x=new FinalizationRegistry(E=>_.delete(E)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,v){return m?new OffscreenCanvas(E,v):Ss("canvas")}function S(E,v,z){let re=1,Q=qe(E);if((Q.width>z||Q.height>z)&&(re=z/Math.max(Q.width,Q.height)),re<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let de=Math.floor(re*Q.width),me=Math.floor(re*Q.height);d===void 0&&(d=g(de,me));let K=v?g(de,me):d;return K.width=de,K.height=me,K.getContext("2d").drawImage(E,0,0,de,me),ke("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+de+"x"+me+")."),K}else return"data"in E&&ke("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),E;return E}function w(E){return E.type===cn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:E.generateMipmaps}function T(E){i.generateMipmap(E)}function A(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(E,v,z,re,Q,de=!1){if(E!==null){if(i[E]!==void 0)return i[E];ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let me;re&&(me=e.get("EXT_texture_norm16"),me||ke("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=v;if(v===i.RED&&(z===i.FLOAT&&(K=i.R32F),z===i.HALF_FLOAT&&(K=i.R16F),z===i.UNSIGNED_BYTE&&(K=i.R8),z===i.UNSIGNED_SHORT&&me&&(K=me.R16_EXT),z===i.SHORT&&me&&(K=me.R16_SNORM_EXT)),v===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(K=i.R8UI),z===i.UNSIGNED_SHORT&&(K=i.R16UI),z===i.UNSIGNED_INT&&(K=i.R32UI),z===i.BYTE&&(K=i.R8I),z===i.SHORT&&(K=i.R16I),z===i.INT&&(K=i.R32I)),v===i.RG&&(z===i.FLOAT&&(K=i.RG32F),z===i.HALF_FLOAT&&(K=i.RG16F),z===i.UNSIGNED_BYTE&&(K=i.RG8),z===i.UNSIGNED_SHORT&&me&&(K=me.RG16_EXT),z===i.SHORT&&me&&(K=me.RG16_SNORM_EXT)),v===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(K=i.RG8UI),z===i.UNSIGNED_SHORT&&(K=i.RG16UI),z===i.UNSIGNED_INT&&(K=i.RG32UI),z===i.BYTE&&(K=i.RG8I),z===i.SHORT&&(K=i.RG16I),z===i.INT&&(K=i.RG32I)),v===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(K=i.RGB8UI),z===i.UNSIGNED_SHORT&&(K=i.RGB16UI),z===i.UNSIGNED_INT&&(K=i.RGB32UI),z===i.BYTE&&(K=i.RGB8I),z===i.SHORT&&(K=i.RGB16I),z===i.INT&&(K=i.RGB32I)),v===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),z===i.UNSIGNED_INT&&(K=i.RGBA32UI),z===i.BYTE&&(K=i.RGBA8I),z===i.SHORT&&(K=i.RGBA16I),z===i.INT&&(K=i.RGBA32I)),v===i.RGB&&(z===i.UNSIGNED_SHORT&&me&&(K=me.RGB16_EXT),z===i.SHORT&&me&&(K=me.RGB16_SNORM_EXT),z===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),z===i.UNSIGNED_INT_10F_11F_11F_REV&&(K=i.R11F_G11F_B10F)),v===i.RGBA){let $=de?bs:nt.getTransfer(Q);z===i.FLOAT&&(K=i.RGBA32F),z===i.HALF_FLOAT&&(K=i.RGBA16F),z===i.UNSIGNED_BYTE&&(K=$===ot?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT&&me&&(K=me.RGBA16_EXT),z===i.SHORT&&me&&(K=me.RGBA16_SNORM_EXT),z===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function p(E,v){let z;return E?v===null||v===_n||v===Ei?z=i.DEPTH24_STENCIL8:v===cn?z=i.DEPTH32F_STENCIL8:v===as&&(z=i.DEPTH24_STENCIL8,ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===_n||v===Ei?z=i.DEPTH_COMPONENT24:v===cn?z=i.DEPTH_COMPONENT32F:v===as&&(z=i.DEPTH_COMPONENT16),z}function M(E,v){return w(E)===!0||E.isFramebufferTexture&&E.minFilter!==Mt&&E.minFilter!==Vt?Math.log2(Math.max(v.width,v.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?v.mipmaps.length:1}function D(E){let v=new WeakRef(E);n.get(E).__ref=v,_.add(v),x.register(E,v,v)}function R(E){let v=n.get(E).__ref;v!==void 0&&(_.delete(v),x.unregister(v))}function F(E){I(E.target)}function O(E){B(E.target)}function I(E){E.removeEventListener("dispose",F),R(E),j(E),E.isVideoTexture&&c.delete(E),E.isHTMLTexture&&u.delete(E)}function B(E){E.removeEventListener("dispose",O),R(E),ee(E)}function q(){for(let E of _){let v=E.deref();v!==void 0&&(v.isRenderTarget===!0?B(v):I(v))}_.clear(),u.clear()}function j(E){let v=n.get(E);if(v.__webglInit===void 0)return;let z=E.source,re=f.get(z);if(re){let Q=re[v.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&G(E),Object.keys(re).length===0&&f.delete(z)}n.remove(E)}function G(E){let v=n.get(E);i.deleteTexture(v.__webglTexture);let z=E.source,re=f.get(z);delete re[v.__cacheKey],a.memory.textures--}function ee(E){let v=n.get(E);v.__depthDisposeCallback&&v.__depthDisposeCallback();let z=E.depthTexture;if(z&&z.renderTarget===E&&I(z),E.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(v.__webglFramebuffer[Q]))for(let de=0;de<v.__webglFramebuffer[Q].length;de++)i.deleteFramebuffer(v.__webglFramebuffer[Q][de]);else i.deleteFramebuffer(v.__webglFramebuffer[Q]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[Q])}else{if(Array.isArray(v.__webglFramebuffer))for(let Q=0;Q<v.__webglFramebuffer.length;Q++)i.deleteFramebuffer(v.__webglFramebuffer[Q]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let Q=0;Q<v.__webglColorRenderbuffer.length;Q++)v.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[Q]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let re=E.textures;for(let Q=0,de=re.length;Q<de;Q++){let me=n.get(re[Q]);me.__webglTexture&&(i.deleteTexture(me.__webglTexture),a.memory.textures--),n.remove(re[Q])}n.remove(E)}let Y=0;function te(){Y=0}function Me(){return Y}function Re(E){Y=E}function Je(){let E=Y;return E>=s.maxTextures&&ke("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+s.maxTextures),Y+=1,E}function J(E){let v=[];return v.push(E.wrapS),v.push(E.wrapT),v.push(E.wrapR||0),v.push(E.magFilter),v.push(E.minFilter),v.push(E.anisotropy),v.push(E.internalFormat),v.push(E.format),v.push(E.type),v.push(E.generateMipmaps),v.push(E.mipmapsAutoUpdate),v.push(E.premultiplyAlpha),v.push(E.flipY),v.push(E.unpackAlignment),v.push(E.colorSpace),v.join()}function ue(E,v){let z=n.get(E);if(E.isVideoTexture&&At(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&z.__version!==E.version){let re=E.image;if(re===null)ke("WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)ke("WebGLRenderer: Texture marked for update but image is incomplete");else{be(z,E,v);return}}else E.isExternalTexture&&(z.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+v)}function Ce(E,v){let z=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&z.__version!==E.version){be(z,E,v);return}else E.isExternalTexture&&(z.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+v)}function Oe(E,v){let z=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&z.__version!==E.version){be(z,E,v);return}t.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+v)}function ve(E,v){let z=n.get(E);if(E.version>0&&z.__version!==E.version){se(z,E,v);return}t.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+v)}let H={[Qr]:i.REPEAT,[Sn]:i.CLAMP_TO_EDGE,[ea]:i.MIRRORED_REPEAT},ne={[Mt]:i.NEAREST,[Ia]:i.NEAREST_MIPMAP_NEAREST,[wl]:i.NEAREST_MIPMAP_LINEAR,[Vt]:i.LINEAR,[Dh]:i.LINEAR_MIPMAP_NEAREST,[Ti]:i.LINEAR_MIPMAP_LINEAR},ie={[Oh]:i.NEVER,[Fl]:i.ALWAYS,[Bh]:i.LESS,[Nl]:i.LEQUAL,[zh]:i.EQUAL,[Ul]:i.GEQUAL,[kh]:i.GREATER,[Vh]:i.NOTEQUAL};function ye(E,v){let z=v.magFilter,re=v.minFilter;if(v.type===cn&&v.format!==En&&v.format!==Rn&&e.has("OES_texture_float_linear")===!1&&((z!==Mt||re!==Mt&&re!==Ia)&&Tn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),z=Mt,re=re!==Mt&&re!==Vt&&v.mipmaps.length>0?Ia:Mt),i.texParameteri(E,i.TEXTURE_WRAP_S,H[v.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,H[v.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,H[v.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,ne[z]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,ne[re]),v.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,ie[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Mt||v.minFilter!==wl&&v.minFilter!==Ti||v.type===cn&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let Q=e.get("EXT_texture_filter_anisotropic");i.texParameterf(E,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function Ne(E,v){let z=!1;E.__webglInit===void 0&&(E.__webglInit=!0,v.addEventListener("dispose",F),D(v));let re=v.source,Q=f.get(re);Q===void 0&&(Q={},f.set(re,Q));let de=J(v);if(de!==E.__cacheKey){Q[de]===void 0&&(Q[de]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,z=!0),Q[de].usedTimes++;let me=Q[E.__cacheKey];me!==void 0&&(Q[E.__cacheKey].usedTimes--,me.usedTimes===0&&G(v)),E.__cacheKey=de,E.__webglTexture=Q[de].texture}return z}function W(E,v,z){return Math.floor(Math.floor(E/z)/v)}function Pe(E,v,z,re){let de=E.updateRanges;if(de.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,z,re,v.data);else{de.sort((Ie,C)=>Ie.start-C.start);let me=0;for(let Ie=1;Ie<de.length;Ie++){let C=de[me],Z=de[Ie],ae=C.start+C.count,he=W(Z.start,v.width,4),xe=W(C.start,v.width,4);Z.start<=ae+1&&he===xe&&W(Z.start+Z.count-1,v.width,4)===he?C.count=Math.max(C.count,Z.start+Z.count-C.start):(++me,de[me]=Z)}de.length=me+1;let K=t.getParameter(i.UNPACK_ROW_LENGTH),$=t.getParameter(i.UNPACK_SKIP_PIXELS),fe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let Ie=0,C=de.length;Ie<C;Ie++){let Z=de[Ie],ae=Math.floor(Z.start/4),he=Math.ceil(Z.count/4),xe=ae%v.width,Se=Math.floor(ae/v.width),Ge=he,oe=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,xe),t.pixelStorei(i.UNPACK_SKIP_ROWS,Se),t.texSubImage2D(i.TEXTURE_2D,0,xe,Se,Ge,oe,z,re,v.data)}E.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,K),t.pixelStorei(i.UNPACK_SKIP_PIXELS,$),t.pixelStorei(i.UNPACK_SKIP_ROWS,fe)}}function be(E,v,z){let re=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(re=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(re=i.TEXTURE_3D);let Q=Ne(E,v),de=v.source;t.bindTexture(re,E.__webglTexture,i.TEXTURE0+z);let me=n.get(de);if(de.version!==me.__version||Q===!0){if(t.activeTexture(i.TEXTURE0+z),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let oe=nt.getPrimaries(nt.workingColorSpace),Ye=v.colorSpace===Hn?null:nt.getPrimaries(v.colorSpace),Fe=v.colorSpace===Hn||oe===Ye?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Fe)}t.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment);let $=S(v.image,!1,s.maxTextureSize);$=Ve(v,$);let fe=r.convert(v.format,v.colorSpace),Ie=r.convert(v.type),C=b(v.internalFormat,fe,Ie,v.normalized,v.colorSpace,v.isVideoTexture);ye(re,v);let Z,ae=v.mipmaps,he=v.isVideoTexture!==!0,xe=me.__version===void 0||Q===!0,Se=de.dataReady,Ge=M(v,$);if(v.isDepthTexture)C=p(v.format===Rn,v.type),xe&&(he?t.texStorage2D(i.TEXTURE_2D,1,C,$.width,$.height):t.texImage2D(i.TEXTURE_2D,0,C,$.width,$.height,0,fe,Ie,null));else if(v.isDataTexture)if(ae.length>0){he&&xe&&t.texStorage2D(i.TEXTURE_2D,Ge,C,ae[0].width,ae[0].height);for(let oe=0,Ye=ae.length;oe<Ye;oe++)Z=ae[oe],he?Se&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,Z.width,Z.height,fe,Ie,Z.data):t.texImage2D(i.TEXTURE_2D,oe,C,Z.width,Z.height,0,fe,Ie,Z.data);v.generateMipmaps=!1}else he?(xe&&t.texStorage2D(i.TEXTURE_2D,Ge,C,$.width,$.height),Se&&Pe(v,$,fe,Ie)):t.texImage2D(i.TEXTURE_2D,0,C,$.width,$.height,0,fe,Ie,$.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){he&&xe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ge,C,ae[0].width,ae[0].height,$.depth);for(let oe=0,Ye=ae.length;oe<Ye;oe++)if(Z=ae[oe],v.format!==vn)if(fe!==null)if(he){if(Se)if(v.layerUpdates.size>0){let Fe=ql(Z.width,Z.height,v.format,v.type);for(let Te of v.layerUpdates){let Ke=Z.data.subarray(Te*Fe/Z.data.BYTES_PER_ELEMENT,(Te+1)*Fe/Z.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,Te,Z.width,Z.height,1,fe,Ke)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,0,Z.width,Z.height,$.depth,fe,Z.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,oe,C,Z.width,Z.height,$.depth,0,Z.data,0,0);else ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else he?Se&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,0,Z.width,Z.height,$.depth,fe,Ie,Z.data):t.texImage3D(i.TEXTURE_2D_ARRAY,oe,C,Z.width,Z.height,$.depth,0,fe,Ie,Z.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{he&&xe&&t.texStorage2D(i.TEXTURE_2D,Ge,C,ae[0].width,ae[0].height);for(let oe=0,Ye=ae.length;oe<Ye;oe++)Z=ae[oe],v.format!==vn?fe!==null?he?Se&&t.compressedTexSubImage2D(i.TEXTURE_2D,oe,0,0,Z.width,Z.height,fe,Z.data):t.compressedTexImage2D(i.TEXTURE_2D,oe,C,Z.width,Z.height,0,Z.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):he?Se&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,Z.width,Z.height,fe,Ie,Z.data):t.texImage2D(i.TEXTURE_2D,oe,C,Z.width,Z.height,0,fe,Ie,Z.data)}else if(v.isDataArrayTexture)if(he){if(xe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ge,C,$.width,$.height,$.depth),Se)if(v.layerUpdates.size>0){let oe=ql($.width,$.height,v.format,v.type);for(let Ye of v.layerUpdates){let Fe=$.data.subarray(Ye*oe/$.data.BYTES_PER_ELEMENT,(Ye+1)*oe/$.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ye,$.width,$.height,1,fe,Ie,Fe)}v.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,fe,Ie,$.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,C,$.width,$.height,$.depth,0,fe,Ie,$.data);else if(v.isData3DTexture)he?(xe&&t.texStorage3D(i.TEXTURE_3D,Ge,C,$.width,$.height,$.depth),Se&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,fe,Ie,$.data)):t.texImage3D(i.TEXTURE_3D,0,C,$.width,$.height,$.depth,0,fe,Ie,$.data);else if(v.isFramebufferTexture){if(xe)if(he)t.texStorage2D(i.TEXTURE_2D,Ge,C,$.width,$.height);else{let oe=$.width,Ye=$.height;for(let Fe=0;Fe<Ge;Fe++)t.texImage2D(i.TEXTURE_2D,Fe,C,oe,Ye,0,fe,Ie,null),oe>>=1,Ye>>=1}}else if(v.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let oe=i.canvas;if(oe.getAttribute("content")!=="drawable"&&oe.setAttribute("content","drawable"),$.hasAttribute("drawable")||$.setAttribute("drawable",""),$.parentNode!==oe){oe.appendChild($),u.add(v),oe.onpaint=Ke=>{let St=Ke.changedElements;for(let hn of u)St.includes(hn.image)&&(hn.needsUpdate=!0)},oe.requestPaint();return}let Ye;try{Ye=oe.getElementImageDefaultSize($)}catch(Ke){if(Ke.name!=="InvalidStateError")throw Ke;oe.requestPaint();return}let Fe=Math.ceil(Ye.width),Te=Math.ceil(Ye.height);if(Fe===0||Te===0)return;(xe||E.__width!==Fe||E.__height!==Te)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Fe,Te,0,i.RGBA,i.UNSIGNED_BYTE,null),E.__width=Fe,E.__height=Te),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,$,{width:Fe,height:Te}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ae.length>0){if(he&&xe){let oe=qe(ae[0]);t.texStorage2D(i.TEXTURE_2D,Ge,C,oe.width,oe.height)}for(let oe=0,Ye=ae.length;oe<Ye;oe++)Z=ae[oe],he?Se&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,fe,Ie,Z):t.texImage2D(i.TEXTURE_2D,oe,C,fe,Ie,Z);v.generateMipmaps=!1}else if(he){if(xe){let oe=qe($);t.texStorage2D(i.TEXTURE_2D,Ge,C,oe.width,oe.height)}Se&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,fe,Ie,$)}else t.texImage2D(i.TEXTURE_2D,0,C,fe,Ie,$);w(v)&&v.mipmapsAutoUpdate===!0&&T(re),me.__version=de.version,v.onUpdate&&v.onUpdate(v)}E.__version=v.version}function se(E,v,z){if(v.image.length!==6)return;let re=Ne(E,v),Q=v.source;t.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+z);let de=n.get(Q);if(Q.version!==de.__version||re===!0){t.activeTexture(i.TEXTURE0+z);let me=nt.getPrimaries(nt.workingColorSpace),K=v.colorSpace===Hn?null:nt.getPrimaries(v.colorSpace),$=v.colorSpace===Hn||me===K?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);let fe=v.isCompressedTexture||v.image[0].isCompressedTexture,Ie=v.image[0]&&v.image[0].isDataTexture,C=[];for(let Te=0;Te<6;Te++)!fe&&!Ie?C[Te]=S(v.image[Te],!0,s.maxCubemapSize):C[Te]=Ie?v.image[Te].image:v.image[Te],C[Te]=Ve(v,C[Te]);let Z=C[0],ae=r.convert(v.format,v.colorSpace),he=r.convert(v.type),xe=b(v.internalFormat,ae,he,v.normalized,v.colorSpace),Se=v.isVideoTexture!==!0,Ge=de.__version===void 0||re===!0,oe=Q.dataReady,Ye=M(v,Z);ye(i.TEXTURE_CUBE_MAP,v);let Fe;if(v.isDepthTexture){if(xe=p(v.format===Rn,v.type),Ge)if(Se)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,xe,Z.width,Z.height);else for(let Te=0;Te<6;Te++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,xe,Z.width,Z.height,0,ae,he,null)}else if(fe){Se&&Ge&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ye,xe,Z.width,Z.height);for(let Te=0;Te<6;Te++){Fe=C[Te].mipmaps;for(let Ke=0;Ke<Fe.length;Ke++){let St=Fe[Ke];v.format!==vn?ae!==null?Se?oe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Ke,0,0,St.width,St.height,ae,St.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Ke,xe,St.width,St.height,0,St.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Se?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Ke,0,0,St.width,St.height,ae,he,St.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Ke,xe,St.width,St.height,0,ae,he,St.data)}}}else{if(Fe=v.mipmaps,Se&&Ge){Fe.length>0&&Ye++;let Te=qe(C[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ye,xe,Te.width,Te.height)}for(let Te=0;Te<6;Te++)if(Ie){Se?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,C[Te].width,C[Te].height,ae,he,C[Te].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,xe,C[Te].width,C[Te].height,0,ae,he,C[Te].data);for(let Ke=0;Ke<Fe.length;Ke++){let hn=Fe[Ke].image[Te].image;Se?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Ke+1,0,0,hn.width,hn.height,ae,he,hn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Ke+1,xe,hn.width,hn.height,0,ae,he,hn.data)}}else{Se?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,ae,he,C[Te]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,xe,ae,he,C[Te]);for(let Ke=0;Ke<Fe.length;Ke++){let St=Fe[Ke];Se?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Ke+1,0,0,ae,he,St.image[Te]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Ke+1,xe,ae,he,St.image[Te])}}}w(v)&&v.mipmapsAutoUpdate===!0&&T(i.TEXTURE_CUBE_MAP),de.__version=Q.version,v.onUpdate&&v.onUpdate(v)}E.__version=v.version}function We(E,v,z,re,Q,de){let me=r.convert(z.format,z.colorSpace),K=r.convert(z.type),$=b(z.internalFormat,me,K,z.normalized,z.colorSpace),fe=n.get(v),Ie=n.get(z);if(Ie.__renderTarget=v,!fe.__hasExternalTextures){let C=Math.max(1,v.width>>de),Z=Math.max(1,v.height>>de);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?t.texImage3D(Q,de,$,C,Z,v.depth,0,me,K,null):t.texImage2D(Q,de,$,C,Z,0,me,K,null)}t.bindFramebuffer(i.FRAMEBUFFER,E),pe(v)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,re,Q,Ie.__webglTexture,0,vt(v)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,re,Q,Ie.__webglTexture,de),t.bindFramebuffer(i.FRAMEBUFFER,null)}function et(E,v,z){if(i.bindRenderbuffer(i.RENDERBUFFER,E),v.depthBuffer){let re=v.depthTexture,Q=re&&re.isDepthTexture?re.type:null,de=p(v.stencilBuffer,Q),me=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;pe(v)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,vt(v),de,v.width,v.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,vt(v),de,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,de,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,me,i.RENDERBUFFER,E)}else{let re=v.textures;for(let Q=0;Q<re.length;Q++){let de=re[Q],me=r.convert(de.format,de.colorSpace),K=r.convert(de.type),$=b(de.internalFormat,me,K,de.normalized,de.colorSpace);pe(v)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,vt(v),$,v.width,v.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,vt(v),$,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,$,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function le(E,v,z){let re=v.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,E),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=n.get(v.depthTexture);Q.__renderTarget=v;let de=re?v.depthTexture.image[0]:v.depthTexture.image;(!Q.__webglTexture||de.width!==v.width||de.height!==v.height)&&(de.width=v.width,de.height=v.height,v.depthTexture.needsUpdate=!0),re?ve(v.depthTexture,0):ue(v.depthTexture,0);let me=Q.__webglTexture,K=vt(v),$=re?i.TEXTURE_CUBE_MAP_POSITIVE_X+z:i.TEXTURE_2D,fe=v.depthTexture.format===Rn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(v.depthTexture.format===En)pe(v)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,fe,$,me,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,fe,$,me,0);else if(v.depthTexture.format===Rn)pe(v)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,fe,$,me,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,fe,$,me,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function yt(E){let v=n.get(E),z=E.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==E.depthTexture){let re=E.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),re){let Q=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,re.removeEventListener("dispose",Q)};re.addEventListener("dispose",Q),v.__depthDisposeCallback=Q}v.__boundDepthTexture=re}if(E.depthTexture&&!v.__autoAllocateDepthBuffer)if(z)for(let re=0;re<6;re++)le(v.__webglFramebuffer[re],E,re);else E.texture.mipmaps.length>0?le(v.__webglFramebuffer[0],E,0):le(v.__webglFramebuffer,E,0);else if(z){v.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[re]),v.__webglDepthbuffer[re]===void 0)v.__webglDepthbuffer[re]=i.createRenderbuffer(),et(v.__webglDepthbuffer[re],E,!1);else{let Q=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,de=v.__webglDepthbuffer[re];i.bindRenderbuffer(i.RENDERBUFFER,de),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,de)}}else if(E.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),et(v.__webglDepthbuffer,E,!1);else{let Q=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,de=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,de),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,de)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Nt(E,v,z){let re=n.get(E);v!==void 0&&We(re.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&yt(E)}function sn(E){let v=E.texture,z=n.get(E),re=n.get(v);E.addEventListener("dispose",O),D(E);let Q=E.textures,de=E.isWebGLCubeRenderTarget===!0,me=Q.length>1;if(me||(re.__webglTexture===void 0&&(re.__webglTexture=i.createTexture()),re.__version=v.version,a.memory.textures++),de){z.__webglFramebuffer=[];for(let K=0;K<6;K++)if(v.mipmaps.length>0){z.__webglFramebuffer[K]=[];for(let $=0;$<v.mipmaps.length;$++)z.__webglFramebuffer[K][$]=i.createFramebuffer()}else z.__webglFramebuffer[K]=i.createFramebuffer()}else{if(v.mipmaps.length>0){z.__webglFramebuffer=[];for(let K=0;K<v.mipmaps.length;K++)z.__webglFramebuffer[K]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(me)for(let K=0,$=Q.length;K<$;K++){let fe=n.get(Q[K]);fe.__webglTexture===void 0&&(fe.__webglTexture=i.createTexture(),a.memory.textures++)}if(E.samples>0&&pe(E)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let K=0;K<Q.length;K++){let $=Q[K];z.__webglColorRenderbuffer[K]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[K]);let fe=r.convert($.format,$.colorSpace),Ie=r.convert($.type),C=b($.internalFormat,fe,Ie,$.normalized,$.colorSpace,E.isXRRenderTarget===!0),Z=vt(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,Z,C,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+K,i.RENDERBUFFER,z.__webglColorRenderbuffer[K])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),et(z.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(de){t.bindTexture(i.TEXTURE_CUBE_MAP,re.__webglTexture),ye(i.TEXTURE_CUBE_MAP,v);for(let K=0;K<6;K++)if(v.mipmaps.length>0)for(let $=0;$<v.mipmaps.length;$++)We(z.__webglFramebuffer[K][$],E,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,$);else We(z.__webglFramebuffer[K],E,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);w(v)?T(i.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}else if(me){for(let K=0,$=Q.length;K<$;K++){let fe=Q[K],Ie=n.get(fe),C=i.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(C=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(C,Ie.__webglTexture),ye(C,fe),We(z.__webglFramebuffer,E,fe,i.COLOR_ATTACHMENT0+K,C,0),w(fe)&&T(C)}t.unbindTexture()}else{let K=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(K=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(K,re.__webglTexture),ye(K,v),v.mipmaps.length>0)for(let $=0;$<v.mipmaps.length;$++)We(z.__webglFramebuffer[$],E,v,i.COLOR_ATTACHMENT0,K,$);else We(z.__webglFramebuffer,E,v,i.COLOR_ATTACHMENT0,K,0);w(v)?T(K):v.mipmaps.length>0&&i.texParameteri(K,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}E.depthBuffer&&yt(E)}function N(E){let v=E.textures;for(let z=0,re=v.length;z<re;z++){let Q=v[z];if(w(Q)&&Q.mipmapsAutoUpdate===!0){let de=A(E),me=n.get(Q).__webglTexture;t.bindTexture(de,me),T(de),t.unbindTexture()}}}let rn=[];function xt(E){if(E.samples>0){if(pe(E)===!1){let v=E.textures,z=E.width,re=E.height,Q=i.COLOR_BUFFER_BIT,de=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,me=n.get(E),K=v.length>1;if(K)for(let fe=0;fe<v.length;fe++)t.bindFramebuffer(i.FRAMEBUFFER,me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,me.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,me.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,me.__webglFramebuffer);for(let fe=0;fe<v.length;fe++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),K){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,me.__webglColorRenderbuffer[fe]);let Ie=n.get(v[fe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ie,0)}i.blitFramebuffer(0,0,z,re,0,0,z,re,Q,i.NEAREST),o===!0&&(rn.length=0,rn.push(i.COLOR_ATTACHMENT0+fe),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&rn.push(de),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,rn))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),K)for(let fe=0;fe<v.length;fe++){t.bindFramebuffer(i.FRAMEBUFFER,me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.RENDERBUFFER,me.__webglColorRenderbuffer[fe]);let Ie=n.get(v[fe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.TEXTURE_2D,Ie,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,me.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&o){let v=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function vt(E){return Math.min(s.maxSamples,E.samples)}function pe(E){let v=n.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function At(E){let v=a.render.frame;c.get(E)!==v&&(c.set(E,v),E.update())}function Ve(E,v){let z=E.colorSpace,re=E.format,Q=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||z!==Ms&&z!==Hn&&(nt.getTransfer(z)===ot?(re!==vn||Q!==Yt)&&ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ze("WebGLTextures: Unsupported texture color space:",z)),v}function qe(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(h.width=E.naturalWidth||E.width,h.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(h.width=E.displayWidth,h.height=E.displayHeight):(h.width=E.width,h.height=E.height),h}this.allocateTextureUnit=Je,this.resetTextureUnits=te,this.getTextureUnits=Me,this.setTextureUnits=Re,this.setTexture2D=ue,this.setTexture2DArray=Ce,this.setTexture3D=Oe,this.setTextureCube=ve,this.rebindTextures=Nt,this.setupRenderTarget=sn,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=xt,this.setupDepthRenderbuffer=yt,this.setupFrameBufferTexture=We,this.useMultisampledRTT=pe,this.dispose=q}function G0(i,e){function t(n,s=Hn){let r,a=nt.getTransfer(s);if(n===Yt)return i.UNSIGNED_BYTE;if(n===Da)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Na)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Cl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Pl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Al)return i.BYTE;if(n===Rl)return i.SHORT;if(n===as)return i.UNSIGNED_SHORT;if(n===La)return i.INT;if(n===_n)return i.UNSIGNED_INT;if(n===cn)return i.FLOAT;if(n===xn)return i.HALF_FLOAT;if(n===Il)return i.ALPHA;if(n===Ll)return i.RGB;if(n===vn)return i.RGBA;if(n===En)return i.DEPTH_COMPONENT;if(n===Rn)return i.DEPTH_STENCIL;if(n===Dl)return i.RED;if(n===Ua)return i.RED_INTEGER;if(n===ci)return i.RG;if(n===Fa)return i.RG_INTEGER;if(n===Oa)return i.RGBA_INTEGER;if(n===Zs||n===Js||n===Ks||n===$s)if(a===ot)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Zs)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Js)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ks)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===$s)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Zs)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Js)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ks)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===$s)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ba||n===za||n===ka||n===Va)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ba)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===za)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ka)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Va)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ga||n===Ha||n===Wa||n===Xa||n===qa||n===js||n===Ya)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ga||n===Ha)return a===ot?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Wa)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Xa)return r.COMPRESSED_R11_EAC;if(n===qa)return r.COMPRESSED_SIGNED_R11_EAC;if(n===js)return r.COMPRESSED_RG11_EAC;if(n===Ya)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Za||n===Ja||n===Ka||n===$a||n===ja||n===Qa||n===eo||n===to||n===no||n===io||n===so||n===ro||n===ao||n===oo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Za)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ja)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ka)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===$a)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ja)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Qa)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===eo)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===to)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===no)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===io)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===so)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ro)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ao)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===oo)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===lo||n===co||n===ho)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===lo)return a===ot?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===co)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ho)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===uo||n===fo||n===Qs||n===po)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===uo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===fo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Qs)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===po)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ei?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var H0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,W0=`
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

}`,oc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Is(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new wn({vertexShader:H0,fragmentShader:W0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Gt(new Ns(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},lc=class extends gn{constructor(e,t){super();let n=this,s=null,r=1,a=null,l="local-floor",o=1,h=null,c=null,u=null,d=null,f=null,_=null,x=typeof XRWebGLBinding<"u",m=new oc,g={},S=t.getContextAttributes(),w=null,T=null,A=[],b=[],p=new Ae,M=null,D=null,R=new Qt;R.viewport=new ft;let F=new Qt;F.viewport=new ft;let O=[R,F],I=new Ca,B=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let ue=A[J];return ue===void 0&&(ue=new $i,A[J]=ue),ue.getTargetRaySpace()},this.getControllerGrip=function(J){let ue=A[J];return ue===void 0&&(ue=new $i,A[J]=ue),ue.getGripSpace()},this.getHand=function(J){let ue=A[J];return ue===void 0&&(ue=new $i,A[J]=ue),ue.getHandSpace()};function j(J){let ue=b.indexOf(J.inputSource);if(ue===-1)return;let Ce=A[ue];Ce!==void 0&&(Ce.update(J.inputSource,J.frame,h||a),Ce.dispatchEvent({type:J.type,data:J.inputSource}))}function G(){s.removeEventListener("select",j),s.removeEventListener("selectstart",j),s.removeEventListener("selectend",j),s.removeEventListener("squeeze",j),s.removeEventListener("squeezestart",j),s.removeEventListener("squeezeend",j),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",ee);for(let J=0;J<A.length;J++){let ue=b[J];ue!==null&&(b[J]=null,A[J].disconnect(ue))}B=null,q=null,m.reset();for(let J in g)delete g[J];if(e.setRenderTarget(w),f=null,d=null,u=null,s=null,T=null,Je.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(p.width,p.height,!1),D!==null){let J=D.camera;J.fov=D.fov,J.zoom=D.zoom,J.updateProjectionMatrix(),D=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){l=J,n.isPresenting===!0&&ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(J){h=J},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(w=e.getRenderTarget(),s.addEventListener("select",j),s.addEventListener("selectstart",j),s.addEventListener("selectend",j),s.addEventListener("squeeze",j),s.addEventListener("squeezestart",j),s.addEventListener("squeezeend",j),s.addEventListener("end",G),s.addEventListener("inputsourceschange",ee),S.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(p),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ce=null,Oe=null,ve=null;S.depth&&(ve=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ce=S.stencil?Rn:En,Oe=S.stencil?Ei:_n);let H={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(H),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),T=new tn(d.textureWidth,d.textureHeight,{format:vn,type:Yt,depthTexture:new Vn(d.textureWidth,d.textureHeight,Oe,void 0,void 0,void 0,void 0,void 0,void 0,Ce),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Ce={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Ce),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),T=new tn(f.framebufferWidth,f.framebufferHeight,{format:vn,type:Yt,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(o),h=null,a=await s.requestReferenceSpace(l),Je.setContext(s),Je.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ee(J){for(let ue=0;ue<J.removed.length;ue++){let Ce=J.removed[ue],Oe=b.indexOf(Ce);Oe>=0&&(b[Oe]=null,A[Oe].disconnect(Ce))}for(let ue=0;ue<J.added.length;ue++){let Ce=J.added[ue],Oe=b.indexOf(Ce);if(Oe===-1){for(let H=0;H<A.length;H++)if(H>=b.length){b.push(Ce),Oe=H;break}else if(b[H]===null){b[H]=Ce,Oe=H;break}if(Oe===-1)break}let ve=A[Oe];ve&&ve.connect(Ce)}}function Y(J,ue){ue===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(ue.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let ue=J.near,Ce=J.far;m.texture!==null&&(m.depthNear>0&&(ue=m.depthNear),m.depthFar>0&&(Ce=m.depthFar)),I.near=F.near=R.near=ue,I.far=F.far=R.far=Ce,(B!==I.near||q!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),B=I.near,q=I.far),I.layers.mask=J.layers.mask|6,R.layers.mask=I.layers.mask&-5,F.layers.mask=I.layers.mask&-3;let Oe=J.parent,ve=I.cameras;Y(I,Oe);for(let H=0;H<ve.length;H++)Y(ve[H],Oe);I.projectionMatrix.copy(R.projectionMatrix),I.projectionMatrixInverse.copy(R.projectionMatrixInverse),D===null&&J.isPerspectiveCamera&&(D={camera:J,fov:J.fov,zoom:J.zoom}),te(J,I,Oe)};function te(J,ue,Ce){Ce===null?J.matrix.copy(ue.matrixWorld):(J.matrix.copy(Ce.matrixWorld),J.matrix.invert(),J.matrix.multiply(ue.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(ue.projectionMatrix),J.projectionMatrixInverse.copy(ue.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Zi*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(d===null&&f===null))return o},this.setFoveation=function(J){o=J,d!==null&&(d.fixedFoveation=J),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=J)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(I)},this.getCameraTexture=function(J){return g[J]};let Me=null;function Re(J,ue){if(c=ue.getViewerPose(h||a),_=ue,c!==null){let Ce=c.views;f!==null&&(e.setRenderTargetFramebuffer(T,f.framebuffer),e.setRenderTarget(T));let Oe=!1;Ce.length!==I.cameras.length&&(I.cameras.length=0,Oe=!0);for(let ie=0;ie<Ce.length;ie++){let ye=Ce[ie],Ne=null;if(f!==null)Ne=f.getViewport(ye);else{let Pe=u.getViewSubImage(d,ye);Ne=Pe.viewport,ie===0&&(e.setRenderTargetTextures(T,Pe.colorTexture,Pe.depthStencilTexture),e.setRenderTarget(T))}let W=O[ie];W===void 0&&(W=new Qt,W.layers.enable(ie),W.viewport=new ft,O[ie]=W),W.matrix.fromArray(ye.transform.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale),W.projectionMatrix.fromArray(ye.projectionMatrix),W.projectionMatrixInverse.copy(W.projectionMatrix).invert(),W.viewport.set(Ne.x,Ne.y,Ne.width,Ne.height),ie===0&&(I.matrix.copy(W.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Oe===!0&&I.cameras.push(W)}let ve=s.enabledFeatures;if(ve&&ve.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let ie=u.getDepthInformation(Ce[0]);ie&&ie.isValid&&ie.texture&&m.init(ie,s.renderState)}if(ve&&ve.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let ie=0;ie<Ce.length;ie++){let ye=Ce[ie].camera;if(ye){let Ne=g[ye];Ne||(Ne=new Is,g[ye]=Ne);let W=u.getCameraImage(ye);Ne.sourceTexture=W}}}}for(let Ce=0;Ce<A.length;Ce++){let Oe=b[Ce],ve=A[Ce];Oe!==null&&ve!==void 0&&ve.update(Oe,ue,h||a)}Me&&Me(J,ue),ue.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ue}),_=null}let Je=new yu;Je.setAnimationLoop(Re),this.setAnimationLoop=function(J){Me=J},this.dispose=function(){}}},X0=new dt,Pu=new Xe;Pu.set(-1,0,0,0,1,0,0,0,1);function q0(i,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Hl(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,S,w,T){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),c(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),d(m,g),g.isMeshPhysicalMaterial&&f(m,g,T)):g.isMeshMatcapMaterial?(r(m,g),_(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&l(m,g)):g.isPointsMaterial?o(m,g,S,w):g.isSpriteMaterial?h(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Ht&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Ht&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let S=e.get(g),w=S.envMap,T=S.envMapRotation;w&&(m.envMap.value=w,m.envMapRotation.value.setFromMatrix4(X0.makeRotationFromEuler(T)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Pu),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function l(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function o(m,g,S,w){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*S,m.scale.value=w*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,S){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Ht&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let S=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Y0(i,e,t,n){let s={},r={};function a(S,w){let T=w.program;n.uniformBlockBinding(S,T,s[S.id])}function l(S,w){let T=s[S.id];T===void 0&&(_(S),T=o(S),s[S.id]=T,S.addEventListener("dispose",m));let A=w.program;n.updateUBOMapping(S,A);let b=e.render.frame;r[S.id]!==b&&(h(S),r[S.id]=b)}function o(S){let w=i.createBuffer(),T=S.__size,A=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,T,A),i.bindBuffer(i.UNIFORM_BUFFER,null),w}function h(S){let w=s[S.id],T=S.uniforms,A=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let b=0,p=T.length;b<p;b++){let M=T[b];if(Array.isArray(M))for(let D=0,R=M.length;D<R;D++)c(M[D],b,D,A);else c(M,b,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function c(S,w,T,A){if(d(S,w,T,A)===!0){let b=S.__offset,p=S.value;if(Array.isArray(p)){let M=0;for(let D=0;D<p.length;D++){let R=p[D],F=x(R,!0);u(R,S.__data,M),M+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else u(p,S.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,S.__data)}}function u(S,w,T){typeof S=="number"||typeof S=="boolean"?w[T]=S:S.isMatrix3?(w[T]=S.elements[0],w[T+1]=S.elements[1],w[T+2]=S.elements[2],w[T+3]=0,w[T+4]=S.elements[3],w[T+5]=S.elements[4],w[T+6]=S.elements[5],w[T+7]=0,w[T+8]=S.elements[6],w[T+9]=S.elements[7],w[T+10]=S.elements[8],w[T+11]=0):ArrayBuffer.isView(S)?w.set(S.subarray(0,w.length-T),T):S.toArray(w,T)}function d(S,w,T,A){let b=S.value,p=w+"_"+T;if(Array.isArray(b)){A[p]===void 0&&(A[p]=[]);let M=A[p],D=!1;for(let R=0;R<b.length;R++)f(b[R],M,R)===!0&&(D=!0);return D}return f(b,A,p)}function f(S,w,T){if(w[T]===void 0)return typeof S=="number"||typeof S=="boolean"?w[T]=S:ArrayBuffer.isView(S)?w[T]=S.slice():w[T]=S.clone(),!0;{let A=w[T];if(typeof S=="number"||typeof S=="boolean"){if(A!==S)return w[T]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(A.equals(S)===!1)return A.copy(S),!0}}return!1}function _(S){let w=S.uniforms,T=0,A=16;for(let p=0,M=w.length;p<M;p++){let D=Array.isArray(w[p])?w[p]:[w[p]];for(let R=0,F=D.length;R<F;R++){let O=D[R],I=Array.isArray(O.value)?O.value:[O.value],B=Array.isArray(w[p])||Array.isArray(O.value),q=T;for(let G=0,ee=I.length;G<ee;G++){let Y=I[G],te=x(Y,B),Me=T%A,Re=Me%te.boundary,Je=Me+Re;T+=Re,Je!==0&&A-Je<te.storage&&(T+=A-Je),G===0&&(q=T),T+=te.storage}let j=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new j((T-q)/Float32Array.BYTES_PER_ELEMENT),O.__offset=q}}let b=T%A;return b>0&&(T+=A-b),S.__size=T,S.__cache={},this}function x(S,w){let T={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(T.boundary=4,T.storage=4):S.isVector2?(T.boundary=8,T.storage=8):S.isVector3||S.isColor?(T.boundary=16,T.storage=12):S.isVector4?(T.boundary=16,T.storage=16):S.isMatrix3?(T.boundary=16,T.storage=48):S.isMatrix4?(T.boundary=16,T.storage=64):S.isTexture?ke("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(T.boundary=16,T.storage=S.byteLength):ke("WebGLRenderer: Unsupported uniform value type.",S),w===!0&&(T.boundary=16,T.storage=Math.ceil(T.storage/16)*16),T}function m(S){let w=S.target;w.removeEventListener("dispose",m),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function g(){for(let S in s)i.deleteBuffer(s[S]);s={},r={}}return{bind:a,update:l,dispose:g}}var Z0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Cn=null;function J0(){return Cn===null&&(Cn=new aa(Z0,16,16,ci,xn),Cn.name="DFG_LUT",Cn.minFilter=Vt,Cn.magFilter=Vt,Cn.wrapS=Sn,Cn.wrapT=Sn,Cn.generateMipmaps=!1,Cn.needsUpdate=!0),Cn}var Mo=class{constructor(e={}){let{canvas:t=Hh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:h=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Yt}=e;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=a;let x=f,m=new Set([Oa,Fa,Ua]),g=new Set([Yt,_n,as,Ei,Da,Na]),S=new Uint32Array(4),w=new Int32Array(4),T={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,b=null,p=[],M=[],D=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=An,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,F=!1,O=null,I=null,B=null,q=null;this._outputColorSpace=$t;let j=0,G=0,ee=null,Y=-1,te=null,Me=new ft,Re=new ft,Je=null,J=new Qe(0),ue=0,Ce=t.width,Oe=t.height,ve=1,H=null,ne=null,ie=new ft(0,0,Ce,Oe),ye=new ft(0,0,Ce,Oe),Ne=!1,W=new ei,Pe=new oa,be=!1,se=!1,We=new dt,et=new L,le=new ft,yt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Nt=!1;function sn(){return ee===null?ve:1}let N=n;function rn(y,P){return t.getContext(y,P)}let xt,vt,pe,At,Ve,qe,E,v,z,re,Q,de,me,K,$,fe,Ie,C,Z,ae,he,xe,Se;try{let y={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:o,preserveDrawingBuffer:h,powerPreference:c,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Ye,!1),t.addEventListener("webglcontextrestored",Fe,!1),t.addEventListener("webglcontextcreationerror",Te,!1),N===null){let P="webgl2";if(N=rn(P,y),N===null)throw rn(P)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ge()}catch(y){throw t.removeEventListener("webglcontextlost",Ye,!1),t.removeEventListener("webglcontextrestored",Fe,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),ze("WebGLRenderer: "+y.message),y}function Ge(){xt=new ag(N),xt.init(),he=new G0(N,xt),vt=new Jm(N,xt,e,he),pe=new k0(N,xt),vt.reversedDepthBuffer&&d&&pe.buffers.depth.setReversed(!0),I=N.createFramebuffer(),B=N.createFramebuffer(),q=N.createFramebuffer(),At=new cg(N),Ve=new w0,qe=new V0(N,xt,pe,Ve,vt,he,At),E=new rg(R),v=new lf(N),xe=new Ym(N,v),z=new og(N,v,At,xe),re=new ug(N,z,v,xe,At),C=new hg(N,vt,qe),$=new Km(Ve),Q=new E0(R,E,xt,vt,xe,$),de=new q0(R,Ve),me=new R0,K=new N0(xt),Ie=new qm(R,E,pe,re,_,o),fe=new z0(R,re,vt),Se=new Y0(N,At,vt,pe),Z=new Zm(N,xt,At),ae=new lg(N,xt,At),At.programs=Q.programs,R.capabilities=vt,R.extensions=xt,R.properties=Ve,R.renderLists=me,R.shadowMap=fe,R.state=pe,R.info=At}x!==Yt&&(D=new fg(x,t.width,t.height,l,s,r));let oe=new lc(R,N);this.xr=oe,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let y=xt.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=xt.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return ve},this.setPixelRatio=function(y){y===void 0||y===ve||(ve=y,this.setSize(Ce,Oe,!1))},this.getSize=function(y){return y.set(Ce,Oe)},this.setSize=function(y,P,X=!0){if(oe.isPresenting){ke("WebGLRenderer: Can't change size while VR device is presenting.");return}Ce=y,Oe=P,t.width=Math.floor(y*ve),t.height=Math.floor(P*ve),X===!0&&(t.style.width=y+"px",t.style.height=P+"px"),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,y,P)},this.getDrawingBufferSize=function(y){return y.set(Ce*ve,Oe*ve).floor()},this.setDrawingBufferSize=function(y,P,X){Ce=y,Oe=P,ve=X,t.width=Math.floor(y*X),t.height=Math.floor(P*X),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,y,P)},this.setEffects=function(y){if(x===Yt){ze("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let P=0;P<y.length;P++)if(y[P].isOutputPass===!0){ke("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(Me)},this.getViewport=function(y){return y.copy(ie)},this.setViewport=function(y,P,X,k){y.isVector4?ie.set(y.x,y.y,y.z,y.w):ie.set(y,P,X,k),pe.viewport(Me.copy(ie).multiplyScalar(sn()).round())},this.getScissor=function(y){return y.copy(ye)},this.setScissor=function(y,P,X,k){y.isVector4?ye.set(y.x,y.y,y.z,y.w):ye.set(y,P,X,k),pe.scissor(Re.copy(ye).multiplyScalar(sn()).round())},this.getScissorTest=function(){return Ne},this.setScissorTest=function(y){pe.setScissorTest(Ne=y)},this.setOpaqueSort=function(y){H=y},this.setTransparentSort=function(y){ne=y},this.getClearColor=function(y){return y.copy(Ie.getClearColor())},this.setClearColor=function(){Ie.setClearColor(...arguments)},this.getClearAlpha=function(){return Ie.getClearAlpha()},this.setClearAlpha=function(){Ie.setClearAlpha(...arguments)},this.clear=function(y=!0,P=!0,X=!0){let k=0;if(y){let V=!1;if(ee!==null){let ge=ee.texture.format;V=m.has(ge)}if(V){let ge=ee.texture.type,Le=g.has(ge),_e=Ie.getClearColor(),we=Ie.getClearAlpha(),Be=_e.r,He=_e.g,tt=_e.b;Le?(S[0]=Be,S[1]=He,S[2]=tt,S[3]=we,N.clearBufferuiv(N.COLOR,0,S)):(w[0]=Be,w[1]=He,w[2]=tt,w[3]=we,N.clearBufferiv(N.COLOR,0,w))}else k|=N.COLOR_BUFFER_BIT}P&&(k|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(k|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k!==0&&N.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),O=y},this.dispose=function(){t.removeEventListener("webglcontextlost",Ye,!1),t.removeEventListener("webglcontextrestored",Fe,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),D!==null&&D.dispose(),Ie.dispose(),me.dispose(),K.dispose(),qe.dispose(),Ve.dispose(),E.dispose(),re.dispose(),z.dispose(),xe.dispose(),Se.dispose(),Q.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",bc),oe.removeEventListener("sessionend",Sc),ui.stop()};function Ye(y){y.preventDefault(),Bl("WebGLRenderer: Context Lost."),F=!0}function Fe(){Bl("WebGLRenderer: Context Restored."),F=!1;let y=At.autoReset,P=fe.enabled,X=fe.autoUpdate,k=fe.needsUpdate,V=fe.type;Ge(),At.autoReset=y,fe.enabled=P,fe.autoUpdate=X,fe.needsUpdate=k,fe.type=V}function Te(y){ze("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function Ke(y){let P=y.target;P.removeEventListener("dispose",Ke),St(P)}function St(y){hn(y),Ve.remove(y)}function hn(y){let P=Ve.get(y).programs;P!==void 0&&(P.forEach(function(X){Q.releaseProgram(X)}),(y.isShaderMaterial||y.isNodeMaterial)&&Q.releaseShaderCache(y))}this.renderBufferDirect=function(y,P,X,k,V,ge){P===null&&(P=yt);let Le=V.isMesh&&V.matrixWorld.determinantAffine()<0,_e=ju(y,P,X,k,V);pe.setMaterial(k,Le);let we=X.index,Be=1;if(k.wireframe===!0){if(we=z.getWireframeAttribute(X),we===void 0)return;Be=2}let He=X.drawRange,tt=X.attributes.position,Ue=He.start*Be,je=(He.start+He.count)*Be;ge!==null&&(Ue=Math.max(Ue,ge.start*Be),je=Math.min(je,(ge.start+ge.count)*Be)),we!==null?(Ue=Math.max(Ue,0),je=Math.min(je,we.count)):tt!=null&&(Ue=Math.max(Ue,0),je=Math.min(je,tt.count));let bt=je-Ue;if(bt<0||bt===1/0)return;xe.setup(V,k,_e,X,we);let ut,ct=Z;if(we!==null&&(ut=v.get(we),ct=ae,ct.setIndex(ut)),V.isMesh)k.wireframe===!0?(pe.setLineWidth(k.wireframeLinewidth*sn()),ct.setMode(N.LINES)):ct.setMode(N.TRIANGLES);else if(V.isLine){let Ut=k.linewidth;Ut===void 0&&(Ut=1),pe.setLineWidth(Ut*sn()),V.isLineSegments?ct.setMode(N.LINES):V.isLineLoop?ct.setMode(N.LINE_LOOP):ct.setMode(N.LINE_STRIP)}else V.isPoints?ct.setMode(N.POINTS):V.isSprite&&ct.setMode(N.TRIANGLES);if(V.isBatchedMesh)if(xt.get("WEBGL_multi_draw"))ct.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let Ut=V._multiDrawStarts,De=V._multiDrawCounts,kt=V._multiDrawCount,rt=we?v.get(we).bytesPerElement:1,di=Ve.get(k).currentProgram.getUniforms();for(let Ft=0;Ft<kt;Ft++)di.setValue(N,"_gl_DrawID",Ft),ct.render(Ut[Ft]/rt,De[Ft])}else if(V.isInstancedMesh)ct.renderInstances(Ue,bt,V.count);else if(X.isInstancedBufferGeometry){let Ut=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,De=Math.min(X.instanceCount,Ut);ct.renderInstances(Ue,bt,De)}else ct.render(Ue,bt)};function Mc(y,P,X,k){O!==null&&y.isNodeMaterial&&O.setObject(k,y),be===!0&&$.setState(y,X,!1),y.transparent===!0&&y.side===qt&&y.forceSinglePass===!1?(y.side=Ht,y.needsUpdate=!0,us(y,P,k),y.side=oi,y.needsUpdate=!0,us(y,P,k),y.side=qt):us(y,P,k)}this.compile=function(y,P,X=null){X===null&&(X=y),O!==null&&O.renderStart(y,P,X),b=K.get(X),b.init(P),M.push(b),X.traverseVisible(function(V){V.isLight&&V.layers.test(P.layers)&&(b.pushLight(V),V.castShadow&&b.pushShadow(V))}),y!==X&&y.traverseVisible(function(V){V.isLight&&V.layers.test(P.layers)&&(b.pushLight(V),V.castShadow&&b.pushShadow(V))}),b.setupLights(),O!==null&&O.updateLights(b.state.lightsArray),se=this.localClippingEnabled,be=$.init(this.clippingPlanes,se),be===!0&&$.setGlobalState(this.clippingPlanes,P),O!==null&&fe.render(b.state.shadowsArray,X,P);let k=new Set;return y.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let ge=V.material;if(ge)if(Array.isArray(ge))for(let Le=0;Le<ge.length;Le++){let _e=ge[Le];Mc(_e,X,P,V),k.add(_e)}else Mc(ge,X,P,V),k.add(ge)}),b=M.pop(),O!==null&&O.renderEnd(),k},this.compileAsync=function(y,P,X=null){let k=this.compile(y,P,X);return new Promise(V=>{function ge(){if(k.forEach(function(Le){let we=Ve.get(Le).currentProgram;(we===void 0||we.isReady())&&k.delete(Le)}),k.size===0){V(y);return}setTimeout(ge,10)}xt.get("KHR_parallel_shader_compile")!==null?ge():setTimeout(ge,10)})};let Po=null;function Ku(y){Po&&Po(y)}function bc(){ui.stop()}function Sc(){ui.start()}let ui=new yu;ui.setAnimationLoop(Ku),typeof self<"u"&&ui.setContext(self),this.setAnimationLoop=function(y){Po=y,oe.setAnimationLoop(y),y===null?ui.stop():ui.start()},oe.addEventListener("sessionstart",bc),oe.addEventListener("sessionend",Sc),this.render=function(y,P){if(P!==void 0&&P.isCamera!==!0){ze("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;O!==null&&O.renderStart(y,P);let X=oe.enabled===!0&&oe.isPresenting===!0,k=D!==null&&(ee===null||X)&&D.begin(R,ee);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),P.parent===null&&P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(P),P=oe.getCamera()),y.isScene===!0&&y.onBeforeRender(R,y,P,ee),b=K.get(y,M.length),b.init(P),b.state.textureUnits=qe.getTextureUnits(),M.push(b),We.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),P.isArrayCamera?Pe.setFromArrayCamera(P):W.setFromProjectionMatrix(We,on,P.reversedDepth),se=this.localClippingEnabled,be=$.init(this.clippingPlanes,se),A=me.get(y,p.length),A.init(),p.push(A),this.info.render.frame++,oe.enabled===!0&&oe.isPresenting===!0){let Le=R.xr.getDepthSensingMesh();Le!==null&&Io(Le,P,-1/0,R.sortObjects)}Io(y,P,0,R.sortObjects),A.finish(),O!==null&&O.updateLights(b.state.lightsArray),R.sortObjects===!0&&A.sort(H,ne),Nt=oe.enabled===!1||oe.isPresenting===!1||oe.hasDepthSensing()===!1,Nt&&Ie.addToRenderList(A,y),this.info.autoReset===!0&&this.info.reset(),be===!0&&$.beginShadows();let V=b.state.shadowsArray;if(fe.render(V,y,P),be===!0&&$.endShadows(),(k&&D.hasRenderPass())===!1){let Le=A.opaque,_e=A.transmissive;if(b.setupLights(),P.isArrayCamera){let we=P.cameras;if(_e.length>0)for(let Be=0,He=we.length;Be<He;Be++){let tt=we[Be];Ec(Le,_e,y,tt)}Nt&&Ie.render(y);for(let Be=0,He=we.length;Be<He;Be++){let tt=we[Be];Tc(A,y,tt,tt.viewport)}}else _e.length>0&&Ec(Le,_e,y,P),Nt&&Ie.render(y),Tc(A,y,P)}ee!==null&&G===0&&(qe.updateMultisampleRenderTarget(ee),qe.updateRenderTargetMipmap(ee)),k&&D.end(R),y.isScene===!0&&y.onAfterRender(R,y,P),xe.resetDefaultState(),Y=-1,te=null,M.pop(),M.length>0?(b=M[M.length-1],qe.setTextureUnits(b.state.textureUnits),be===!0&&$.setGlobalState(R.clippingPlanes,b.state.camera)):b=null,p.pop(),p.length>0?A=p[p.length-1]:A=null,O!==null&&O.renderEnd()};function Io(y,P,X,k){if(y.visible===!1)return;if(y.layers.test(P.layers)){if(y.isGroup)X=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(P);else if(y.isLight)b.pushLight(y),y.castShadow&&b.pushShadow(y);else if(y.isSprite){let Le=P.isArrayCamera?Pe:W;if(!y.frustumCulled||y.intersectsFrustum(Le)){k&&le.setFromMatrixPosition(y.matrixWorld).applyMatrix4(We);let _e=re.update(y),we=y.material;we.visible&&A.push(y,_e,we,X,le.z,null,P)}}else if(y.isMesh||y.isLine||y.isPoints){let Le=P.isArrayCamera?Pe:W;if(!y.frustumCulled||y.intersectsFrustum(Le)){let _e=re.update(y),we=y.material;if(k&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),le.copy(y.boundingSphere.center)):(_e.boundingSphere===null&&_e.computeBoundingSphere(),le.copy(_e.boundingSphere.center)),le.applyMatrix4(y.matrixWorld).applyMatrix4(We)),Array.isArray(we)){let Be=_e.groups;for(let He=0,tt=Be.length;He<tt;He++){let Ue=Be[He],je=we[Ue.materialIndex];je&&je.visible&&A.push(y,_e,je,X,le.z,Ue,P)}}else we.visible&&A.push(y,_e,we,X,le.z,null,P)}}}let ge=y.children;for(let Le=0,_e=ge.length;Le<_e;Le++)Io(ge[Le],P,X,k)}function Tc(y,P,X,k){let{opaque:V,transmissive:ge,transparent:Le}=y;b.setupLightsView(X),be===!0&&$.setGlobalState(R.clippingPlanes,X),k&&pe.viewport(Me.copy(k)),V.length>0&&_r(V,P,X),ge.length>0&&_r(ge,P,X),Le.length>0&&_r(Le,P,X),pe.buffers.depth.setTest(!0),pe.buffers.depth.setMask(!0),pe.buffers.color.setMask(!0),pe.setPolygonOffset(!1)}function Ec(y,P,X,k){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[k.id]===void 0){let Ue=xt.has("EXT_color_buffer_half_float")||xt.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[k.id]=new tn(1,1,{generateMipmaps:!0,type:Ue?xn:Yt,minFilter:Ti,samples:Math.max(4,vt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:nt.workingColorSpace})}let ge=b.state.transmissionRenderTarget[k.id],Le=k.viewport||Me;ge.setSize(Le.z*R.transmissionResolutionScale,Le.w*R.transmissionResolutionScale);let _e=R.getRenderTarget(),we=R.getActiveCubeFace(),Be=R.getActiveMipmapLevel();R.setRenderTarget(ge),R.getClearColor(J),ue=R.getClearAlpha(),ue<1&&R.setClearColor(16777215,.5),R.clear(),Nt&&Ie.render(X);let He=R.toneMapping;R.toneMapping=An;let tt=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),b.setupLightsView(k),be===!0&&$.setGlobalState(R.clippingPlanes,k),_r(y,X,k),qe.updateMultisampleRenderTarget(ge),qe.updateRenderTargetMipmap(ge),xt.has("WEBGL_multisampled_render_to_texture")===!1){let Ue=!1;for(let je=0,bt=P.length;je<bt;je++){let ut=P[je],{object:ct,geometry:Ut,material:De,group:kt}=ut;if(De.side===qt&&ct.layers.test(k.layers)){let rt=De.side;De.side=Ht,De.needsUpdate=!0,wc(ct,X,k,Ut,De,kt),De.side=rt,De.needsUpdate=!0,Ue=!0}}Ue===!0&&(qe.updateMultisampleRenderTarget(ge),qe.updateRenderTargetMipmap(ge))}R.setRenderTarget(_e,we,Be),R.setClearColor(J,ue),tt!==void 0&&(k.viewport=tt),R.toneMapping=He}function _r(y,P,X){let k=P.isScene===!0?P.overrideMaterial:null;for(let V=0,ge=y.length;V<ge;V++){let Le=y[V],{object:_e,geometry:we,group:Be}=Le,He=Le.material;He.allowOverride===!0&&k!==null&&(He=k),_e.layers.test(X.layers)&&wc(_e,P,X,we,He,Be)}}function wc(y,P,X,k,V,ge){O!==null&&V.isNodeMaterial&&O.setObject(y,V),y.onBeforeRender(R,P,X,k,V,ge),y.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),V.onBeforeRender(R,P,X,k,y,ge),V.transparent===!0&&V.side===qt&&V.forceSinglePass===!1?(V.side=Ht,V.needsUpdate=!0,R.renderBufferDirect(X,P,k,V,y,ge),V.side=oi,V.needsUpdate=!0,R.renderBufferDirect(X,P,k,V,y,ge),V.side=qt):R.renderBufferDirect(X,P,k,V,y,ge),y.onAfterRender(R,P,X,k,V,ge)}function Ac(y){let P=0;for(let X of y)X.texture!==null&&P++;return P}function us(y,P,X){P.isScene!==!0&&(P=yt);let k=Ve.get(y),V=b.state.lights,ge=b.state.shadowsArray,Le=V.state.version,_e=Q.getParameters(y,V.state,ge,P,X,b.state.lightProbeGridArray),we=Q.getProgramCacheKey(_e),Be=k.programs;k.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?P.environment:null,k.fog=P.fog;let He=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;k.envMap=E.get(y.envMap||k.environment,He),k.envMapRotation=k.environment!==null&&y.envMap===null?P.environmentRotation:y.envMapRotation,Be===void 0&&(y.addEventListener("dispose",Ke),Be=new Map,k.programs=Be,k.programVariants=new Map);let tt=Be.get(we);if(tt!==void 0){if(k.currentProgram===tt&&k.lightsStateVersion===Le)return Cc(y,_e),tt}else _e.uniforms=Q.getUniforms(y),O!==null&&y.isNodeMaterial&&O.build(y,X,_e),y.onBeforeCompile(_e,R),tt=Q.acquireProgram(_e,we),Be.set(we,tt),k.uniforms=_e.uniforms;let Ue=k.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(Ue.clippingPlanes=$.uniform),Cc(y,_e),k.needsLights=ed(y),k.lightsStateVersion=Le,k.needsLights&&(Ue.ambientLightColor.value=V.state.ambient,Ue.sunLights.value=V.state.sun,Ue.sunLightShadows.value=V.state.sunShadow,Ue.directionalLights.value=V.state.directional,Ue.directionalLightShadows.value=V.state.directionalShadow,Ue.spotLights.value=V.state.spot,Ue.spotLightShadows.value=V.state.spotShadow,Ue.rectAreaLights.value=V.state.rectArea,Ue.ltc_1.value=V.state.rectAreaLTC1,Ue.ltc_2.value=V.state.rectAreaLTC2,Ue.pointLights.value=V.state.point,Ue.pointLightShadows.value=V.state.pointShadow,Ue.hemisphereLights.value=V.state.hemi,Ue.sunShadowMatrix.value=V.state.sunShadowMatrix,Ue.sunShadowCascade.value=V.state.sunShadowCascade,Ue.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Ue.spotLightMatrix.value=V.state.spotLightMatrix,Ue.spotLightMap.value=V.state.spotLightMap,Ue.pointShadowMatrix.value=V.state.pointShadowMatrix),k.numLightProbeGrids=Ac(b.state.lightProbeGridArray),k.currentProgram=tt,k.uniformsList=null,tt}function $u(y,P,X,k,V){let ge=Ve.get(y),Le=ge.currentProgram.id+","+k+","+V,_e=ge.programVariants.get(Le);return _e===void 0?(_e=us(y,P,X),ge.programVariants.set(Le,_e)):(ge.currentProgram=_e,ge.uniformsList=null,ge.outputColorSpace=k,ge.toneMapping=V),_e}function Rc(y){if(y.uniformsList===null){let P=y.currentProgram.getUniforms();y.uniformsList=ls.seqWithValue(P.seq,y.uniforms)}return y.uniformsList}function Cc(y,P){let X=Ve.get(y);X.outputColorSpace=P.outputColorSpace,X.batching=P.batching,X.batchingColor=P.batchingColor,X.instancing=P.instancing,X.instancingColor=P.instancingColor,X.instancingMorph=P.instancingMorph,X.skinning=P.skinning,X.morphTargets=P.morphTargets,X.morphNormals=P.morphNormals,X.morphColors=P.morphColors,X.morphTargetsCount=P.morphTargetsCount,X.numClippingPlanes=P.numClippingPlanes,X.numIntersection=P.numClipIntersection,X.vertexAlphas=P.vertexAlphas,X.vertexTangents=P.vertexTangents,X.toneMapping=P.toneMapping}function ju(y,P,X,k,V){P.isScene!==!0&&(P=yt),qe.resetTextureUnits();let ge=P.fog,Le=k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial?P.environment:null,_e=ee===null?R.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:nt.workingColorSpace,we=k.isMeshStandardMaterial||k.isMeshLambertMaterial&&!k.envMap||k.isMeshPhongMaterial&&!k.envMap,Be=E.get(k.envMap||Le,we),He=k.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,tt=!!X.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),Ue=!!X.morphAttributes.position,je=!!X.morphAttributes.normal,bt=!!X.morphAttributes.color,ut=An;k.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(ut=R.toneMapping);let ct=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Ut=ct!==void 0?ct.length:0,De=Ve.get(k),kt=b.state.lights;if(be===!0&&(se===!0||y!==te)){let gt=y===te&&k.id===Y;$.setState(k,y,gt)}let rt=!1,di=!1;k.version===De.__version?De.needsLights&&De.lightsStateVersion!==kt.state.version||V.isBatchedMesh&&De.batching===!1||!V.isBatchedMesh&&De.batching===!0||V.isBatchedMesh&&De.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&De.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&De.instancing===!1||!V.isInstancedMesh&&De.instancing===!0||V.isSkinnedMesh&&De.skinning===!1||!V.isSkinnedMesh&&De.skinning===!0||V.isInstancedMesh&&De.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&De.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&De.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&De.instancingMorph===!1&&V.morphTexture!==null||De.envMap!==Be||k.fog===!0&&De.fog!==ge||De.numClippingPlanes!==void 0&&(De.numClippingPlanes!==$.numPlanes||De.numIntersection!==$.numIntersection)||De.vertexAlphas!==He||De.vertexTangents!==tt||De.morphTargets!==Ue||De.morphNormals!==je||De.morphColors!==bt||De.morphTargetsCount!==Ut||De.numLightProbeGrids!==Ac(b.state.lightProbeGridArray)?rt=!0:(De.outputColorSpace!==_e||De.toneMapping!==ut)&&(di=!0):(rt=!0,De.__version=k.version);let Ft=De.currentProgram;(rt===!0||di===!0)&&(Ft=di===!0?$u(k,P,V,_e,ut):us(k,P,V),O&&k.isNodeMaterial&&O.onUpdateProgram(k,Ft,De));let xr=!1,Yn=!1,fi=!1,it=Ft.getUniforms(),Lt=De.uniforms;if(pe.useProgram(Ft.program)&&(xr=!0,Yn=!0,fi=!0),k.id!==Y&&(Y=k.id,Yn=!0),xr||te!==y){pe.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),it.setValue(N,"projectionMatrix",y.projectionMatrix),it.setValue(N,"viewMatrix",y.matrixWorldInverse);let Rt=it.map.cameraPosition;Rt!==void 0&&Rt.setValue(N,et.setFromMatrixPosition(y.matrixWorld)),vt.logarithmicDepthBuffer&&it.setValue(N,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&it.setValue(N,"isOrthographic",y.isOrthographicCamera===!0),te!==y&&(te=y,Yn=!0,fi=!0)}if(De.needsLights&&(kt.state.sunShadowMap.length>0&&it.setValue(N,"sunShadowMap",kt.state.sunShadowMap,qe),kt.state.directionalShadowMap.length>0&&it.setValue(N,"directionalShadowMap",kt.state.directionalShadowMap,qe),kt.state.spotShadowMap.length>0&&it.setValue(N,"spotShadowMap",kt.state.spotShadowMap,qe),kt.state.pointShadowMap.length>0&&it.setValue(N,"pointShadowMap",kt.state.pointShadowMap,qe)),V.isSkinnedMesh){it.setOptional(N,V,"bindMatrix"),it.setOptional(N,V,"bindMatrixInverse");let gt=V.skeleton;gt&&(gt.boneTexture===null&&gt.computeBoneTexture(),it.setValue(N,"boneTexture",gt.boneTexture,qe))}V.isBatchedMesh&&(it.setOptional(N,V,"batchingTexture"),it.setValue(N,"batchingTexture",V._matricesTexture,qe),it.setOptional(N,V,"batchingIdTexture"),it.setValue(N,"batchingIdTexture",V._indirectTexture,qe),it.setOptional(N,V,"batchingColorTexture"),V._colorsTexture!==null&&it.setValue(N,"batchingColorTexture",V._colorsTexture,qe));let un=X.morphAttributes;if((un.position!==void 0||un.normal!==void 0||un.color!==void 0)&&C.update(V,X,Ft),(Yn||De.receiveShadow!==V.receiveShadow)&&(De.receiveShadow=V.receiveShadow,it.setValue(N,"receiveShadow",V.receiveShadow)),(k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial)&&k.envMap===null&&P.environment!==null&&(Lt.envMapIntensity.value=P.environmentIntensity),Lt.dfgLUT!==void 0&&(Lt.dfgLUT.value=J0()),Yn){if(it.setValue(N,"toneMappingExposure",R.toneMappingExposure),De.needsLights&&Qu(Lt,fi),ge&&k.fog===!0&&de.refreshFogUniforms(Lt,ge),de.refreshMaterialUniforms(Lt,k,ve,Oe,b.state.transmissionRenderTarget[y.id]),De.needsLights&&De.numLightProbeGrids>0){let gt=T,Rt=0;for(let yn of b.state.lightProbeGridArray)yn.texture!==null&&(gt.textures[Rt]=yn.texture,gt.min[Rt]=yn.boundingBox.min,gt.max[Rt]=yn.boundingBox.max,gt.resolution[Rt]=yn.resolution,gt.intensity[Rt]=yn.intensity,Rt++);for(let yn in gt)gt[yn].length=Rt;Lt.probesSH.value=gt.textures,Lt.probesMin.value=gt.min,Lt.probesMax.value=gt.max,Lt.probesResolution.value=gt.resolution,Lt.probesIntensity.value=gt.intensity}ls.upload(N,Rc(De),Lt,qe)}if(k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(ls.upload(N,Rc(De),Lt,qe),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&it.setValue(N,"center",V.center),it.setValue(N,"modelViewMatrix",V.modelViewMatrix),it.setValue(N,"normalMatrix",V.normalMatrix),it.setValue(N,"modelMatrix",V.matrixWorld),k.uniformsGroups!==void 0){let gt=k.uniformsGroups;for(let Rt=0,yn=gt.length;Rt<yn;Rt++){let Ic=gt[Rt];Se.update(Ic,Ft),Se.bind(Ic,Ft)}}return Ft}function Qu(y,P){y.ambientLightColor.needsUpdate=P,y.sunLights.needsUpdate=P,y.sunLightShadows.needsUpdate=P,y.directionalLights.needsUpdate=P,y.directionalLightShadows.needsUpdate=P,y.pointLights.needsUpdate=P,y.pointLightShadows.needsUpdate=P,y.spotLights.needsUpdate=P,y.spotLightShadows.needsUpdate=P,y.rectAreaLights.needsUpdate=P,y.hemisphereLights.needsUpdate=P}function ed(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return ee},this.setRenderTargetTextures=function(y,P,X){let k=Ve.get(y);k.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,k.__autoAllocateDepthBuffer===!1&&(k.__useRenderToTexture=!1),Ve.get(y.texture).__webglTexture=P,Ve.get(y.depthTexture).__webglTexture=k.__autoAllocateDepthBuffer?void 0:X,k.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,P){let X=Ve.get(y);X.__webglFramebuffer=P,X.__useDefaultFramebuffer=P===void 0},this.setRenderTarget=function(y,P=0,X=0){ee=y,j=P,G=X;let k=null,V=!1,ge=!1;if(y){let _e=Ve.get(y);if(_e.__useDefaultFramebuffer!==void 0){pe.bindFramebuffer(N.FRAMEBUFFER,_e.__webglFramebuffer),Me.copy(y.viewport),Re.copy(y.scissor),Je=y.scissorTest,pe.viewport(Me),pe.scissor(Re),pe.setScissorTest(Je),Y=-1;return}else if(_e.__webglFramebuffer===void 0)qe.setupRenderTarget(y);else if(_e.__hasExternalTextures)qe.rebindTextures(y,Ve.get(y.texture).__webglTexture,Ve.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let He=y.depthTexture;if(_e.__boundDepthTexture!==He){if(He!==null&&Ve.has(He)&&(y.width!==He.image.width||y.height!==He.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");qe.setupDepthRenderbuffer(y)}}let we=y.texture;(we.isData3DTexture||we.isDataArrayTexture||we.isCompressedArrayTexture)&&(ge=!0);let Be=Ve.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Be[P])?k=Be[P][X]:k=Be[P],V=!0):y.samples>0&&qe.useMultisampledRTT(y)===!1?k=Ve.get(y).__webglMultisampledFramebuffer:Array.isArray(Be)?k=Be[X]:k=Be,Me.copy(y.viewport),Re.copy(y.scissor),Je=y.scissorTest}else Me.copy(ie).multiplyScalar(ve).round(),Re.copy(ye).multiplyScalar(ve).round(),Je=Ne;if(X!==0&&(k=I),pe.bindFramebuffer(N.FRAMEBUFFER,k)&&pe.drawBuffers(y,k),pe.viewport(Me),pe.scissor(Re),pe.setScissorTest(Je),V){let _e=Ve.get(y.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+P,_e.__webglTexture,X)}else if(ge){let _e=P;for(let we=0;we<y.textures.length;we++){let Be=Ve.get(y.textures[we]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+we,Be.__webglTexture,X,_e)}}else if(y!==null&&X!==0){let _e=Ve.get(y.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,_e.__webglTexture,X)}Y=-1};function Pc(y){let P=Ve.get(y);return(P.__readFormat!==y.format||P.__readType!==y.type)&&(P.__readFormat=y.format,P.__readType=y.type,P.__formatReadable=vt.textureFormatReadable(y.format),P.__typeReadable=vt.textureTypeReadable(y.type)),P}this.readRenderTargetPixels=function(y,P,X,k,V,ge,Le,_e=0){if(!(y&&y.isWebGLRenderTarget)){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let we=Ve.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Le!==void 0&&(we=we[Le]),Array.isArray(we)&&(we=we[0]),we){let Be=pe.getBoundFramebuffer(N.READ_FRAMEBUFFER);pe.bindFramebuffer(N.READ_FRAMEBUFFER,we);try{let He=y.textures[_e],tt=He.format,Ue=He.type;y.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+_e);let je=Pc(He);if(je.__formatReadable===!1){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(je.__typeReadable===!1){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}P>=0&&P<=y.width-k&&X>=0&&X<=y.height-V&&N.readPixels(P,X,k,V,he.convert(tt),he.convert(Ue),ge)}finally{pe.bindFramebuffer(N.READ_FRAMEBUFFER,Be)}}},this.readRenderTargetPixelsAsync=async function(y,P,X,k,V,ge,Le,_e=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let we=Ve.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Le!==void 0&&(we=we[Le]),Array.isArray(we)&&(we=we[0]),we)if(P>=0&&P<=y.width-k&&X>=0&&X<=y.height-V){let Be=pe.getBoundFramebuffer(N.READ_FRAMEBUFFER);pe.bindFramebuffer(N.READ_FRAMEBUFFER,we);let He=y.textures[_e],tt=He.format,Ue=He.type;y.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+_e);let je=Pc(He);if(je.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(je.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let bt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,bt),N.bufferData(N.PIXEL_PACK_BUFFER,ge.byteLength,N.STREAM_READ),N.readPixels(P,X,k,V,he.convert(tt),he.convert(Ue),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),pe.bindFramebuffer(N.READ_FRAMEBUFFER,Be);let ut=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Xh(N,ut,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,bt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,ge),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(bt),N.deleteSync(ut),ge}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,P=null,X=0){let k=Math.pow(2,-X),V=Math.floor(y.image.width*k),ge=Math.floor(y.image.height*k),Le=P!==null?P.x:0,_e=P!==null?P.y:0;qe.setTexture2D(y,0),pe.activeTexture(N.TEXTURE0),N.copyTexSubImage2D(N.TEXTURE_2D,X,0,0,Le,_e,V,ge),pe.unbindTexture()},this.copyTextureToTexture=function(y,P,X=null,k=null,V=0,ge=0){let Le,_e,we,Be,He,tt,Ue,je,bt,ut=y.isCompressedTexture?y.mipmaps[ge]:y.image;if(X!==null)Le=X.max.x-X.min.x,_e=X.max.y-X.min.y,we=X.isBox3?X.max.z-X.min.z:1,Be=X.min.x,He=X.min.y,tt=X.isBox3?X.min.z:0;else{let it=Math.pow(2,-V);Le=Math.floor(y.width*it),_e=Math.floor(y.height*it),y.isDataArrayTexture?we=ut.depth:y.isData3DTexture?we=Math.floor(ut.depth*it):we=1,Be=0,He=0,tt=0}k!==null?(Ue=k.x,je=k.y,bt=k.z):(Ue=0,je=0,bt=0);let ct=he.convert(P.format),Ut=he.convert(P.type),De;P.isData3DTexture?(qe.setTexture3D(P,0),De=N.TEXTURE_3D):P.isDataArrayTexture||P.isCompressedArrayTexture?(qe.setTexture2DArray(P,0),De=N.TEXTURE_2D_ARRAY):(qe.setTexture2D(P,0),De=N.TEXTURE_2D),pe.activeTexture(N.TEXTURE0),pe.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,P.flipY),pe.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),pe.pixelStorei(N.UNPACK_ALIGNMENT,P.unpackAlignment);let kt=pe.getParameter(N.UNPACK_ROW_LENGTH),rt=pe.getParameter(N.UNPACK_IMAGE_HEIGHT),di=pe.getParameter(N.UNPACK_SKIP_PIXELS),Ft=pe.getParameter(N.UNPACK_SKIP_ROWS),xr=pe.getParameter(N.UNPACK_SKIP_IMAGES);pe.pixelStorei(N.UNPACK_ROW_LENGTH,ut.width),pe.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ut.height),pe.pixelStorei(N.UNPACK_SKIP_PIXELS,Be),pe.pixelStorei(N.UNPACK_SKIP_ROWS,He),pe.pixelStorei(N.UNPACK_SKIP_IMAGES,tt);let Yn=y.isDataArrayTexture||y.isData3DTexture,fi=P.isDataArrayTexture||P.isData3DTexture;if(y.isDepthTexture){let it=Ve.get(y),Lt=Ve.get(P),un=Ve.get(it.__renderTarget),gt=Ve.get(Lt.__renderTarget);pe.bindFramebuffer(N.READ_FRAMEBUFFER,un.__webglFramebuffer),pe.bindFramebuffer(N.DRAW_FRAMEBUFFER,gt.__webglFramebuffer);for(let Rt=0;Rt<we;Rt++)Yn&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ve.get(y).__webglTexture,V,tt+Rt),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ve.get(P).__webglTexture,ge,bt+Rt)),N.blitFramebuffer(Be,He,Be+Le,He+_e,Ue,je,Ue+Le,je+_e,N.DEPTH_BUFFER_BIT,N.NEAREST);pe.bindFramebuffer(N.READ_FRAMEBUFFER,null),pe.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(V!==0||y.isRenderTargetTexture||Ve.has(y)){let it=Ve.get(y),Lt=Ve.get(P);pe.bindFramebuffer(N.READ_FRAMEBUFFER,B),pe.bindFramebuffer(N.DRAW_FRAMEBUFFER,q);for(let un=0;un<we;un++)Yn?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,it.__webglTexture,V,tt+un):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,it.__webglTexture,V),fi?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Lt.__webglTexture,ge,bt+un):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Lt.__webglTexture,ge),V!==0?N.blitFramebuffer(Be,He,Be+Le,He+_e,Ue,je,Ue+Le,je+_e,N.COLOR_BUFFER_BIT,N.NEAREST):fi?N.copyTexSubImage3D(De,ge,Ue,je,bt+un,Be,He,Le,_e):N.copyTexSubImage2D(De,ge,Ue,je,Be,He,Le,_e);pe.bindFramebuffer(N.READ_FRAMEBUFFER,null),pe.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else fi?y.isDataTexture||y.isData3DTexture?N.texSubImage3D(De,ge,Ue,je,bt,Le,_e,we,ct,Ut,ut.data):P.isCompressedArrayTexture?N.compressedTexSubImage3D(De,ge,Ue,je,bt,ut.width,ut.height,we,ct,ut.data):N.texSubImage3D(De,ge,Ue,je,bt,Le,_e,we,ct,Ut,ut):y.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,ge,Ue,je,Le,_e,ct,Ut,ut.data):y.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,ge,Ue,je,ut.width,ut.height,ct,ut.data):N.texSubImage2D(N.TEXTURE_2D,ge,Ue,je,Le,_e,ct,Ut,ut);pe.pixelStorei(N.UNPACK_ROW_LENGTH,kt),pe.pixelStorei(N.UNPACK_IMAGE_HEIGHT,rt),pe.pixelStorei(N.UNPACK_SKIP_PIXELS,di),pe.pixelStorei(N.UNPACK_SKIP_ROWS,Ft),pe.pixelStorei(N.UNPACK_SKIP_IMAGES,xr),ge===0&&P.generateMipmaps===!0&&P.mipmapsAutoUpdate===!0&&N.generateMipmap(De),pe.unbindTexture()},this.initRenderTarget=function(y){Ve.get(y).__webglFramebuffer===void 0&&qe.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?qe.setTextureCube(y,0):y.isData3DTexture?qe.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?qe.setTexture2DArray(y,0):qe.setTexture2D(y,0),pe.unbindTexture()},this.resetState=function(){j=0,G=0,ee=null,pe.reset(),xe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return on}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=nt._getDrawingBufferColorSpace(e),t.unpackColorSpace=nt._getUnpackColorSpace()}};var Iu={type:"change"},hc={type:"start"},Du={type:"end"},Eo=new vi,Lu=new jt,K0=Math.cos(70*Vl.DEG2RAD),It=new L,Zt=2*Math.PI,at={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},cc=1e-6,wo=class extends Ws{constructor(e,t=null){super(e,t),this.state=at.NONE,this.target=new L,this.cursor=new L,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ri.ROTATE,MIDDLE:ri.DOLLY,RIGHT:ri.PAN},this.touches={ONE:ai.ROTATE,TWO:ai.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new L,this._lastQuaternion=new en,this._lastTargetPosition=new L,this._quat=new en().setFromUnitVectors(e.up,new L(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new is,this._sphericalDelta=new is,this._scale=1,this._panOffset=new L,this._rotateStart=new Ae,this._rotateEnd=new Ae,this._rotateDelta=new Ae,this._panStart=new Ae,this._panEnd=new Ae,this._panDelta=new Ae,this._dollyStart=new Ae,this._dollyEnd=new Ae,this._dollyDelta=new Ae,this._dollyDirection=new L,this._mouse=new Ae,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=j0.bind(this),this._onPointerDown=$0.bind(this),this._onPointerUp=Q0.bind(this),this._onContextMenu=a_.bind(this),this._onMouseWheel=n_.bind(this),this._onKeyDown=i_.bind(this),this._onTouchStart=s_.bind(this),this._onTouchMove=r_.bind(this),this._onMouseDown=e_.bind(this),this._onMouseMove=t_.bind(this),this._interceptControlDown=o_.bind(this),this._interceptControlUp=l_.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=at.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(Iu),this.update(),this.state=at.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;It.copy(t).sub(this.target),It.applyQuaternion(this._quat),this._spherical.setFromVector3(It),this.autoRotate&&this.state===at.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Zt:n>Math.PI&&(n-=Zt),s<-Math.PI?s+=Zt:s>Math.PI&&(s-=Zt),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(It.setFromSpherical(this._spherical),It.applyQuaternion(this._quatInverse),t.copy(this.target).add(It),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let l=It.length();a=this._clampDistance(l*this._scale);let o=l-a;this.object.position.addScaledVector(this._dollyDirection,o),this.object.updateMatrixWorld(),r=!!o}else if(this.object.isOrthographicCamera){let l=new L(this._mouse.x,this._mouse.y,0);l.unproject(this.object);let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=o!==this.object.zoom;let h=new L(this._mouse.x,this._mouse.y,0);h.unproject(this.object),this.object.position.sub(h).add(l),this.object.updateMatrixWorld(),a=It.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Eo.origin.copy(this.object.position),Eo.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Eo.direction))<K0?this.object.lookAt(this.target):(Lu.setFromNormalAndCoplanarPoint(this.object.up,this.target),Eo.intersectPlane(Lu,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>cc||8*(1-this._lastQuaternion.dot(this.object.quaternion))>cc||this._lastTargetPosition.distanceToSquared(this.target)>cc?(this.dispatchEvent(Iu),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Zt/60*this.autoRotateSpeed*e:Zt/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){It.setFromMatrixColumn(t,0),It.multiplyScalar(-e),this._panOffset.add(It)}_panUp(e,t){this.screenSpacePanning===!0?It.setFromMatrixColumn(t,1):(It.setFromMatrixColumn(t,0),It.crossVectors(this.object.up,It)),It.multiplyScalar(e),this._panOffset.add(It)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;It.copy(s).sub(this.target);let r=It.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=e-n.left,r=t-n.top,a=n.width,l=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/l)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Zt*this._rotateDelta.x/t.clientHeight),this._rotateUp(Zt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Zt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Zt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Zt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Zt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Zt*this._rotateDelta.x/t.clientHeight),this._rotateUp(Zt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,l=(e.pageY+t.y)*.5;this._updateZoomParameters(a,l)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Ae,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function $0(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function j0(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Q0(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Du),this.state=at.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function e_(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case ri.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=at.DOLLY;break;case ri.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=at.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=at.ROTATE}break;case ri.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=at.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=at.PAN}break;default:this.state=at.NONE}this.state!==at.NONE&&this.dispatchEvent(hc)}function t_(i){switch(this.state){case at.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case at.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case at.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function n_(i){this.enabled===!1||this.enableZoom===!1||this.state!==at.NONE||(i.preventDefault(),this.dispatchEvent(hc),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Du))}function i_(i){this.enabled!==!1&&this._handleKeyDown(i)}function s_(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case ai.ROTATE:if(this.enableRotate===!1){this.state=at.NONE;break}this._handleTouchStartRotate(i),this.state=at.TOUCH_ROTATE;break;case ai.PAN:if(this.enablePan===!1){this.state=at.NONE;break}this._handleTouchStartPan(i),this.state=at.TOUCH_PAN;break;default:this.state=at.NONE}break;case 2:switch(this.touches.TWO){case ai.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=at.TOUCH_DOLLY_PAN;break;case ai.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=at.TOUCH_DOLLY_ROTATE;break;default:this.state=at.NONE}break;default:this.state=at.NONE}this.state!==at.NONE&&this.dispatchEvent(hc)}function r_(i){switch(this._trackPointer(i),this.state){case at.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case at.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case at.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case at.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=at.NONE}}function a_(i){this.enabled!==!1&&i.preventDefault()}function o_(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function l_(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var c_="http://www.w3.org/2000/svg",Wn=new L,uc=document.querySelector("#labels"),h_=document.createElement("canvas"),Nu=h_.getContext("2d"),sr=document.createElementNS(c_,"svg"),rr=new Map,Ao=new WeakMap;function u_(i){if(!Ao.has(i)){let e=i.geometry.attributes.position,t=Math.max(1,Math.ceil(e.count/420)),n=[];for(let s=0;s<e.count;s+=t)n.push(new L().fromBufferAttribute(e,s));Ao.set(i,n)}return Ao.get(i)}function d_(i,e,t,n){let s=[];for(let[r,a]of i){let l=1/0,o,h=0,c=0,u=0,d=[];for(let x of a)if(x.visible)for(let m of u_(x))Wn.copy(m).applyMatrix4(x.matrixWorld).project(e),!(Math.abs(Wn.x)>1||Math.abs(Wn.y)>1||Math.abs(Wn.z)>1)&&(d.push([Wn.x,Wn.y,Wn.z]),c+=Wn.x,u+=Wn.y,h++);if(!h)continue;let f=c/h*.72,_=u/h*.72;for(let[x,m,g]of d){let S=(x-f)**2+(m-_)**2+g*.36;S<l&&(l=S,o={key:r,name:a[0].userData.name,exam:a[0].userData.exam,x:t*(x+1)/2,y:n*(1-m)/2})}s.push(o)}return s}var ar=document.querySelector("#moreNames"),In=0,Ai=1,hi;ar.onclick=()=>{In=(In+1)%Math.ceil(hi.items.length/Ai),Ou(hi)};function dc(i){Ao.delete(i)}function fc(){uc.replaceChildren(),rr.clear(),ar.hidden=!0,In=0,hi=null}function Uu(i,e,t,n,s){i.sort((r,a)=>r.y-a.y);for(let[r,a]of i.entries()){let l=r?i[r-1].row+s:t+s/2,o=n-(i.length-r-.5)*s;a.row=Math.max(l,Math.min(o,a.y)),a.right=e}}function Fu(i,e,t,n,s,r){let a=d_(i,e,t,n),l=document.querySelector("#status"),o=document.querySelector(".locator"),h=r?o.offsetTop+o.offsetHeight+6:s?l.offsetTop+l.offsetHeight+6:6,c=r&&o.offsetLeft+o.offsetWidth>t/2||!r&&s?h:6,u=!hi||hi.active!==s||hi.items.length!==a.length;u&&(In=0),hi={items:a,w:t,h:n,active:s,reserved:h,topRight:c},Ou(hi,u)}function Ou({items:i,w:e,h:t,active:n,reserved:s,topRight:r},a=!1){let l=e<420?13:e<790?14:16,o=l+10,h=e<400?6:Math.max(10,(e-Math.max(t*1.28,440))*.5),c=e>600&&t<340,u=t-6,d=Math.max(0,Math.floor((u-s)/o)),f=Math.max(0,Math.floor((u-r)/o)),_=i.length>d+f,x=_&&!c?u-36:u,m=Math.max(0,Math.floor((x-s)/o)),g=Math.max(1,Math.floor((x-r)/o));Ai=m+g;let S=Math.ceil(i.length/Ai);if(n&&a){let p=i.findIndex(M=>M.key===n);p>=Ai&&(In=Math.floor(p/Ai))}In=Math.min(In,Math.max(0,S-1)),ar.hidden=!_,ar.classList.toggle("side",c),_&&(ar.textContent="\u6807\u540D "+(In+1)+" / "+S+" \u203A");let w=i.slice(In*Ai,(In+1)*Ai);w.sort((p,M)=>p.x-M.x);let T=Math.max(w.length-g,Math.min(m,Math.ceil(w.length/2)));Uu(w.slice(0,T),!1,s,x,o),Uu(w.slice(T),!0,r,x,o);let A=new Set,b=[];for(let p of w){A.add(p.key);let M=rr.get(p.key);M||(M=document.createElement("span"),M.textContent=p.name,M.className=p.exam?"exam":"",M.dataset.key=p.key,uc.append(M),rr.set(p.key,M));let D=(e-2*h-12)/2,R=Math.max(12,Math.min(l,Math.floor((D-10)/p.name.length)));Nu.font="600 "+R+"px Microsoft YaHei, sans-serif";let F=Math.ceil(Nu.measureText(p.name).width)+8,O=Math.min(h,Math.max(4,(e-2*F-12)/2)),I=p.right?e-O-F:O;M.style.cssText=(p.right?"right:":"left:")+O+"px;top:"+p.row+"px;min-width:"+F+"px;font-size:"+R+"px;line-height:"+(o-3)+"px",M.classList.toggle("current",n===p.key);let B=p.right?I:I+F,q=p.exam?"#ad4c20":"#476773",j=B+(p.right?-1:1)*Math.min(14,Math.abs(p.x-B)*.4);b.push('<polyline points="'+p.x+","+p.y+" "+j+","+p.row+" "+B+","+p.row+'" stroke="'+q+'" stroke-width="'+(p.exam?1.35:1)+'" fill="none"/><circle cx="'+p.x+'" cy="'+p.y+'" r="2.7" fill="'+q+'" stroke="white"/>')}for(let[p,M]of rr)A.has(p)||(M.remove(),rr.delete(p));sr.setAttribute("width",e),sr.setAttribute("height",t),sr.innerHTML=b.join(""),sr.parentNode||uc.prepend(sr)}function Bu(i,e,t){let n=x=>document.getElementById(x),s=n("model"),r=!1,a=n("preview"),l=n("drawer"),o=n("sheet"),h=n("structures"),c=n("choose"),u=n("location");function d(x){l.hidden=!x,h.hidden=!x,c.classList.toggle("active",x),c.setAttribute("aria-expanded",String(x))}c.onclick=()=>d(l.hidden),u.onclick=()=>{e.setPosition(!e.active),t()},n("returnModel").onclick=()=>o.scrollTo({top:0,behavior:"smooth"});let f=null;o.addEventListener("pointerdown",x=>{x.pointerType!=="mouse"||x.button!==0||x.target.closest("canvas,button,select,input,#parts")||(f={y:x.clientY,top:o.scrollTop},o.setPointerCapture(x.pointerId))}),o.addEventListener("pointermove",x=>{f&&(o.scrollTop=f.top+f.y-x.clientY)});for(let x of["pointerup","pointercancel"])o.addEventListener(x,()=>{f=null});function _(){s.open||!n("loading").hidden||(n("scene").append(i),e.setPosition(!0),s.showModal(),o.scrollTop=0,history.pushState({anatomyModel:!0},""),window.DesktopWindow&&document.fullscreenEnabled&&!document.fullscreenElement&&document.documentElement.requestFullscreen().then(()=>{r=!0,s.open||document.exitFullscreen().catch(()=>{})}).catch(()=>{}),t())}return n("expand").onclick=_,n("exit").onclick=()=>s.close(),window.addEventListener("popstate",()=>{var x;s.open&&!n("orig").open&&!((x=history.state)!=null&&x.anatomyModel)&&s.close()}),document.addEventListener("fullscreenchange",()=>{s.open&&r&&!document.fullscreenElement&&s.close()}),s.addEventListener("close",()=>{var x;document.fullscreenElement===document.documentElement&&r&&document.exitFullscreen().catch(()=>{}),r=!1,d(!1),e.setPosition(!1),a.prepend(i),(x=history.state)!=null&&x.anatomyModel&&history.back(),n("expand").focus({preventScroll:!0}),t()}),{reset:()=>d(!1)}}var f_=[["\u62C7\u957F\u5C55\u808C\u8171 \u62C7\u77ED\u4F38\u808C\u8171 \u62C7\u957F\u4F38\u808C\u8171","\u624B\u821F\u9AA8 \u5927\u591A\u89D2\u9AA8 \u6861\u52A8\u8109","\u5934\u9759\u8109 \u6861\u795E\u7ECF\u6D45\u652F"],["\u80F8\u9501\u4E73\u7A81\u808C \u659C\u65B9\u808C","\u9888\u5916\u9759\u8109 \u9888\u5185\u9759\u8109 \u9501\u9AA8","\u795E\u7ECF\u70B9 \u6795\u5C0F\u795E\u7ECF \u8033\u5927\u795E\u7ECF \u9888\u6A2A\u795E\u7ECF \u9501\u9AA8\u4E0A\u795E\u7ECF"],["\u80F8\u9501\u4E73\u7A81\u808C \u659C\u65B9\u808C \u80A9\u80DB\u820C\u9AA8\u808C\u4E0B\u8179","\u80A9\u80DB\u63D0\u808C \u524D\u659C\u89D2\u808C \u4E2D\u659C\u89D2\u808C \u540E\u659C\u89D2\u808C \u81C2\u4E1B"],["\u68A8\u72B6\u808C \u5750\u9AA8\u795E\u7ECF \u9634\u90E8\u795E\u7ECF","\u68A8\u72B6\u808C \u9ACB\u9AA8 \u9AB6\u9AA8 \u5750\u9AA8\u795E\u7ECF \u9634\u90E8\u795E\u7ECF"],["\u6861\u795E\u7ECF \u80B1\u6DF1\u52A8\u8109 \u80B1\u4E09\u5934\u808C","\u6861\u795E\u7ECF\u6C9F \u6861\u795E\u7ECF \u80B1\u6DF1\u52A8\u8109 \u80B1\u9AA8"],["\u80A1\u4E8C\u5934\u808C \u534A\u819C\u808C \u534A\u8171\u808C \u8153\u80A0\u808C","\u80EB\u795E\u7ECF \u8158\u9759\u8109 \u8158\u52A8\u8109 \u8153\u603B\u795E\u7ECF \u8158\u808C"],["\u8153\u80A0\u808C \u6BD4\u76EE\u9C7C\u808C \u8DD6\u808C","\u8158\u808C \u8DBE\u957F\u5C48\u808C \u80EB\u9AA8\u540E\u808C \u62C7\u957F\u5C48\u808C \u80EB\u795E\u7ECF \u80EB\u540E\u52A8\u8109"],["\u5C0F\u5706\u808C \u5927\u5706\u808C \u80B1\u4E09\u5934\u808C\u957F\u5934 \u80B1\u9AA8","\u80A9\u80DB\u4E0B\u808C \u80B1\u4E09\u5934\u808C\u957F\u5934 \u814B\u795E\u7ECF \u80B1\u9AA8"],["\u659C\u65B9\u808C \u80A9\u80DB\u9AA8 \u80CC\u9614\u808C","\u808B\u9AA8 \u808B\u95F4\u808C \u83F1\u5F62\u808C"],["\u80F8\u5C0F\u808C \u524D\u952F\u808C \u80A9\u80DB\u4E0B\u808C \u80CC\u9614\u808C \u5927\u5706\u808C","\u814B\u52A8\u8109 \u81C2\u4E1B \u6B63\u4E2D\u795E\u7ECF \u6861\u795E\u7ECF \u5C3A\u795E\u7ECF \u808C\u76AE\u795E\u7ECF \u814B\u795E\u7ECF"],["\u80EB\u9AA8\u524D\u808C \u8DBE\u957F\u4F38\u808C \u62C7\u957F\u4F38\u808C \u7B2C\u4E09\u8153\u9AA8\u808C","\u80EB\u524D\u52A8\u8109 \u8153\u603B\u795E\u7ECF \u62C7\u957F\u4F38\u808C \u80EB\u9AA8\u524D\u808C"],["\u809D \u8188 \u80C3 \u7ED3\u80A0","\u809D \u813E \u80BE \u80F0 \u8188"],["\u81C2\u4E1B \u814B\u52A8\u8109 \u80F8\u5C0F\u808C","\u6861\u795E\u7ECF \u5C3A\u795E\u7ECF \u6B63\u4E2D\u795E\u7ECF \u808C\u76AE\u795E\u7ECF \u814B\u795E\u7ECF"],["\u80F8\u9501\u4E73\u7A81\u808C \u80A9\u80DB\u820C\u9AA8\u808C\u4E0A\u8179 \u80F8\u9AA8\u820C\u9AA8\u808C \u820C\u9AA8","\u80F8\u9AA8\u7532\u72B6\u808C \u7532\u72B6\u820C\u9AA8\u808C \u7532\u72B6\u817A \u7532\u72B6\u65C1\u817A \u6C14\u7BA1"],["\u6B63\u4E2D\u795E\u7ECF \u62C7\u957F\u5C48\u808C \u6307\u6D45\u5C48\u808C \u6307\u6DF1\u5C48\u808C","\u624B\u821F\u9AA8 \u5927\u591A\u89D2\u9AA8 \u8C4C\u8C46\u9AA8 \u94A9\u9AA8 \u6B63\u4E2D\u795E\u7ECF"],["\u5927\u9690\u9759\u8109 \u80A1\u9759\u8109","\u5927\u9690\u9759\u8109 \u5C0F\u9690\u9759\u8109 \u80EB\u9AA8 \u9ACC\u9AA8"],["\u9501\u9AA8\u4E0B\u808C \u80F8\u5C0F\u808C \u9501\u9AA8 \u5934\u9759\u8109","\u814B\u52A8\u8109 \u9501\u9AA8\u4E0B\u9759\u8109 \u5934\u9759\u8109 \u80F8\u5C0F\u808C"],["\u803B\u9AA8\u808C \u957F\u6536\u808C \u80A1\u8584\u808C","\u77ED\u6536\u808C \u5927\u6536\u808C \u95ED\u5B54\u795E\u7ECF \u80A1\u795E\u7ECF \u5750\u9AA8\u795E\u7ECF"],["\u80B1\u4E8C\u5934\u808C \u80B1\u6861\u808C \u65CB\u524D\u5706\u808C","\u80B1\u52A8\u8109 \u6B63\u4E2D\u795E\u7ECF \u6861\u795E\u7ECF \u6861\u52A8\u8109 \u5C3A\u52A8\u8109"],["\u8179\u80A1\u6C9F\u97E7\u5E26 \u7F1D\u5320\u808C \u957F\u6536\u808C","\u80A1\u52A8\u8109 \u80A1\u9759\u8109 \u80A1\u795E\u7ECF \u803B\u9AA8\u808C \u9AC2\u808C \u8170\u5927\u808C"],["\u7F1D\u5320\u808C \u957F\u6536\u808C \u80A1\u5185\u4FA7\u808C \u5927\u6536\u808C","\u80A1\u52A8\u8109 \u80A1\u9759\u8109 \u80A1\u795E\u7ECF \u9690\u795E\u7ECF \u8158\u52A8\u8109"],["\u8179\u80A1\u6C9F\u97E7\u5E26 \u8179\u76F4\u808C","\u9AC2\u52A8\u8109 \u8179\u5185\u659C\u808C \u8179\u6A2A\u808C"],["\u80C3 \u813E \u6A2A\u7ED3\u80A0","\u80C3 \u813E \u5C0F\u80A0 \u7ED3\u80A0 \u5341\u4E8C\u6307\u80A0","\u80C3 \u813E \u6A2A\u7ED3\u80A0 \u7A7A\u80A0 \u56DE\u80A0"],["\u6C14\u7BA1 \u7532\u72B6\u817A \u7532\u72B6\u817A\u5CE1 \u73AF\u72B6\u8F6F\u9AA8","\u98DF\u7BA1 \u5589\u8FD4\u795E\u7ECF \u9888\u4EA4\u611F\u5E72 \u9888\u52A8\u8109\u7EC4 \u6C14\u7BA1"],["\u4E8C\u8179\u808C\u524D\u8179 \u820C\u9AA8 \u4E0B\u988C\u9AA8","\u4E0B\u988C\u820C\u9AA8\u808C \u820C\u9AA8 \u9888\u90E8\u6DCB\u5DF4\u7ED3"],["\u80F8\u5BFC\u7BA1 \u4E73\u7CDC\u6C60 \u5DE6\u9759\u8109\u89D2","\u5DE6\u9501\u9AA8\u4E0B\u9759\u8109 \u5DE6\u9888\u5185\u9759\u8109 \u5934\u81C2\u9759\u8109 \u8188"],["\u5DE6\u80BA \u5DE6\u652F\u6C14\u7BA1 \u5DE6\u80BA\u52A8\u8109 \u5DE6\u80BA\u9759\u8109","\u5DE6\u8FF7\u8D70\u795E\u7ECF \u4E3B\u52A8\u8109 \u5DE6\u652F\u6C14\u7BA1 \u5DE6\u80BA\u52A8\u8109 \u5DE6\u80BA\u9759\u8109"],["\u5C3A\u4FA7\u8155\u5C48\u808C \u6307\u6DF1\u5C48\u808C \u5C3A\u795E\u7ECF","\u5C3A\u52A8\u8109 \u5C3A\u795E\u7ECF \u6307\u6DF1\u5C48\u808C"],["\u80EB\u9AA8\u540E\u808C \u8DBE\u957F\u5C48\u808C \u62C7\u957F\u5C48\u808C","\u80EB\u540E\u52A8\u8109 \u80EB\u795E\u7ECF \u80EB\u9AA8 \u8DDF\u9AA8"],["\u9EA6\u6C0F\u70B9 \u8110 \u53F3\u9AC2\u524D\u4E0A\u68D8 \u9EA6\u6C0F\u5207\u53E3","\u8179\u5916\u659C\u808C \u8179\u5185\u659C\u808C \u8179\u6A2A\u808C \u9611\u5C3E"],["\u7F51\u819C\u5B54 \u524D\u58C1 \u540E\u58C1 \u4E0A\u58C1 \u4E0B\u58C1","\u809D\u95E8\u9759\u8109 \u4E0B\u8154\u9759\u8109 \u5341\u4E8C\u6307\u80A0 \u809D"],["\u5934\u9759\u8109 \u8D35\u8981\u9759\u8109 \u8098\u6B63\u4E2D\u9759\u8109","\u80B1\u4E8C\u5934\u808C \u80B1\u6861\u808C \u65CB\u524D\u5706\u808C \u8098\u6B63\u4E2D\u9759\u8109"],["\u53F3\u9888\u603B\u52A8\u8109 \u9888\u5185\u9759\u8109 \u53F3\u8FF7\u8D70\u795E\u7ECF","\u9888\u52A8\u8109\u7EC4 \u6C14\u7BA1 \u9888\u90E8\u6DCB\u5DF4\u7ED3 \u7532\u72B6\u817A"],["\u4E3B\u52A8\u8109 \u80BA\u52A8\u8109 \u80BA\u9759\u8109","\u4E0A\u8154\u9759\u8109 \u4E0B\u8154\u9759\u8109 \u80BA\u9759\u8109 \u652F\u6C14\u7BA1"],["\u8179\u76F4\u808C \u8179\u5916\u659C\u808C","\u8179\u76F4\u808C \u8179\u5185\u659C\u808C \u8179\u6A2A\u808C"],["\u53F3\u8FF7\u8D70\u795E\u7ECF \u5DE6\u8FF7\u8D70\u795E\u7ECF \u6C14\u7BA1","\u4E3B\u52A8\u8109 \u9501\u9AA8\u4E0B\u52A8\u8109 \u98DF\u7BA1 \u7532\u72B6\u817A"],["\u524D\u659C\u89D2\u808C \u4E2D\u659C\u89D2\u808C \u7B2C1\u808B","\u81C2\u4E1B \u9501\u9AA8\u4E0B\u52A8\u8109 \u9501\u9AA8\u4E0B\u9759\u8109 \u524D\u659C\u89D2\u808C"],["\u65CB\u524D\u5706\u808C \u65CB\u524D\u65B9\u808C \u65CB\u540E\u808C \u80B1\u4E8C\u5934\u808C","\u6861\u795E\u7ECF \u6B63\u4E2D\u795E\u7ECF \u808C\u76AE\u795E\u7ECF"],["\u53F3\u80BA \u53F3\u652F\u6C14\u7BA1 \u53F3\u80BA\u52A8\u8109 \u53F3\u80BA\u9759\u8109","\u5947\u9759\u8109 \u4E0A\u8154\u9759\u8109 \u53F3\u8FF7\u8D70\u795E\u7ECF \u53F3\u652F\u6C14\u7BA1 \u53F3\u80BA\u52A8\u8109 \u53F3\u80BA\u9759\u8109"]].map(i=>i.map(e=>e.split(" ")));function zu(i,e,t,n){if(n||e===3)return!0;if(i===1&&t.name==="\u6861\u52A8\u8109\u8FDC\u7AEF"||i===17&&e===0&&t.name==="\u53F3\u9501\u9AA8\u4E0B\u9759\u8109")return!1;let s=f_[i-1][e];return s?s.some(r=>t.name.includes(r)):t.kind===2}var p_=["\u62C7\u957F\u5C55\u808C\u8171 \u62C7\u77ED\u4F38\u808C\u8171 \u62C7\u957F\u4F38\u808C\u8171 \u624B\u821F\u9AA8 \u5927\u591A\u89D2\u9AA8 \u6861\u52A8\u8109 \u5934\u9759\u8109 \u6861\u795E\u7ECF\u6D45\u652F \u6861\u9AA8\u830E\u7A81","\u6795\u5C0F\u795E\u7ECF \u8033\u5927\u795E\u7ECF \u9888\u6A2A\u795E\u7ECF \u9501\u9AA8\u4E0A\u795E\u7ECF \u795E\u7ECF\u70B9 \u80F8\u9501\u4E73\u7A81\u808C","\u6795\u4E09\u89D2 \u80F8\u9501\u4E73\u7A81\u808C \u659C\u65B9\u808C \u80A9\u80DB\u820C\u9AA8\u808C \u9888\u7B4B\u819C \u690E\u524D\u7B4B\u819C \u526F\u795E\u7ECF \u80A9\u80DB\u80CC\u795E\u7ECF \u80A9\u80DB\u4E0A\u795E\u7ECF","\u68A8\u72B6\u808C \u5750\u9AA8\u795E\u7ECF \u9634\u90E8\u795E\u7ECF \u81C0\u4E0A \u81C0\u4E0B \u80A1\u540E\u76AE\u795E\u7ECF \u9634\u90E8\u5185","\u6861\u795E\u7ECF \u80B1\u4E09\u5934\u808C \u80B1\u6DF1 \u80B1\u9AA8\u808C\u7BA1","\u8158\u7A9D \u80A1\u4E8C\u5934\u808C \u534A\u819C\u808C \u534A\u8171\u808C \u8153\u80A0\u808C \u8158\u52A8\u8109 \u8158\u9759\u8109 \u80EB\u795E\u7ECF \u8153\u603B\u795E\u7ECF \u8158\u808C \u8158\u659C\u97E7\u5E26 \u8158\u6DF1\u6DCB\u5DF4\u7ED3 \u8158\u7B4B\u819C","\u8153\u80A0\u808C \u6BD4\u76EE\u9C7C\u808C \u8DD6\u808C \u8158\u808C \u8DBE\u957F\u5C48\u808C \u80EB\u9AA8\u540E\u808C \u62C7\u957F\u5C48\u808C \u80EB\u795E\u7ECF","\u4E09\u8FB9\u5B54 \u56DB\u8FB9\u5B54 \u5C0F\u5706\u808C \u5927\u5706\u808C \u80B1\u4E09\u5934\u808C\u957F\u5934 \u80A9\u80DB\u4E0B\u808C \u814B\u795E\u7ECF \u65CB\u80A9\u80DB \u65CB\u80B1\u540E \u80B1\u9AA8\u5916\u79D1\u9888","\u542C\u8BCA\u4E09\u89D2 \u659C\u65B9\u808C \u80CC\u9614\u808C \u80A9\u80DB\u9AA8 \u7B2C6\u808B\u95F4\u9699","\u80F8\u5927\u808C \u80F8\u5C0F\u808C \u9501\u9AA8\u4E0B\u808C \u9501\u80F8\u7B4B\u819C \u80A9\u80DB\u9AA8 \u80A9\u80DB\u4E0B\u808C \u5927\u5706\u808C \u80CC\u9614\u808C \u524D\u952F\u808C \u5599\u80B1\u808C \u80B1\u4E8C\u5934\u808C \u814B\u52A8\u8109 \u814B\u9759\u8109 \u81C2\u4E1B \u795E\u7ECF \u675F \u80F8\u80CC","\u80EB\u9AA8\u524D\u808C \u8DBE\u957F\u4F38\u808C \u62C7\u957F\u4F38\u808C \u7B2C\u4E09\u8153\u9AA8\u808C \u8153\u6DF1\u795E\u7ECF","\u95F4\u9699 \u9570\u72B6\u97E7\u5E26 \u51A0\u72B6\u97E7\u5E26 \u809D\u5706\u97E7\u5E26 \u809D \u8188","\u81C2\u4E1B \u814B\u52A8\u8109 \u6861\u795E\u7ECF \u5C3A\u795E\u7ECF \u6B63\u4E2D\u795E\u7ECF \u808C\u76AE\u795E\u7ECF \u814B\u795E\u7ECF \u5916\u4FA7\u675F \u5185\u4FA7\u675F \u540E\u675F","\u808C\u4E09\u89D2 \u9888\u6B63\u4E2D\u7EBF \u80F8\u9501\u4E73\u7A81\u808C \u80A9\u80DB\u820C\u9AA8\u808C \u80F8\u9AA8\u820C\u9AA8\u808C \u80F8\u9AA8\u7532\u72B6\u808C \u7532\u72B6\u820C\u9AA8\u808C \u7532\u72B6\u817A \u7532\u72B6\u65C1\u817A \u6C14\u7BA1","\u6B63\u4E2D\u795E\u7ECF \u62C7\u957F\u5C48\u808C \u6307\u6D45\u5C48\u808C \u6307\u6DF1\u5C48\u808C \u5C48\u808C\u652F\u6301\u5E26 \u8155\u9AA8\u6C9F \u624B\u821F\u9AA8 \u5927\u591A\u89D2\u9AA8 \u8C4C\u8C46\u9AA8 \u94A9\u9AA8 \u8171\u9798","\u5927\u9690\u9759\u8109 \u8DB3\u80CC\u9759\u8109\u5F13 \u6D45\u9759\u8109 \u9634\u90E8\u5916\u9759\u8109","\u9501\u80F8\u7B4B\u819C \u5934\u9759\u8109 \u80F8\u80A9\u5CF0 \u80F8\u5916\u4FA7\u795E\u7ECF \u80F8\u5185\u4FA7\u795E\u7ECF \u6DCB\u5DF4\u7BA1","\u803B\u9AA8\u808C \u957F\u6536\u808C \u77ED\u6536\u808C \u5927\u6536\u808C \u80A1\u8584\u808C \u95ED\u5B54\u795E\u7ECF \u80A1\u795E\u7ECF \u5750\u9AA8\u795E\u7ECF","\u8098\u7A9D \u80B1\u4E8C\u5934\u808C \u80B1\u6861\u808C \u65CB\u524D\u5706\u808C \u80B1\u52A8\u8109 \u80B1\u9759\u8109 \u6B63\u4E2D\u795E\u7ECF \u6861\u795E\u7ECF \u8098\u6DF1\u6DCB\u5DF4\u7ED3","\u80A1\u4E09\u89D2 \u8179\u80A1\u6C9F\u97E7\u5E26 \u7F1D\u5320\u808C \u957F\u6536\u808C \u80A1\u52A8\u8109 \u80A1\u9759\u8109 \u80A1\u795E\u7ECF \u80A1\u7BA1 \u80A1\u9798","\u6536\u808C \u7F1D\u5320\u808C \u80A1\u5185\u4FA7\u808C \u80A1\u52A8\u8109 \u80A1\u9759\u8109 \u80A1\u5185\u4FA7\u808C\u652F \u9690\u795E\u7ECF \u819D\u964D\u52A8\u8109","\u8179\u80A1\u6C9F\u4E09\u89D2 \u8179\u80A1\u6C9F\u97E7\u5E26 \u8179\u76F4\u808C \u8179\u58C1\u4E0B\u52A8\u8109 \u759D \u6DF1\u73AF","\u80C3 \u813E \u6A2A\u7ED3\u80A0 \u7A7A\u80A0 \u56DE\u80A0","\u6C14\u7BA1 \u7532\u72B6\u817A \u98DF\u7BA1 \u73AF\u72B6\u8F6F\u9AA8 \u5589\u8FD4\u795E\u7ECF \u9888\u4EA4\u611F\u5E72 \u9888\u52A8\u8109\u9798","\u4E8C\u8179\u808C\u524D\u8179 \u820C\u9AA8 \u4E0B\u988C\u820C\u9AA8\u808C \u988F\u4E0B\u6DCB\u5DF4\u7ED3","\u80F8\u5BFC\u7BA1 \u4E73\u7CDC\u6C60 \u5DE6\u9759\u8109\u89D2 \u5DE6\u9888\u5185\u9759\u8109 \u5DE6\u9501\u9AA8\u4E0B\u9759\u8109","\u80BA\u52A8\u8109 \u80BA\u9759\u8109 \u80BA\u4E0A\u9759\u8109 \u80BA\u4E0B\u9759\u8109 \u652F\u6C14\u7BA1 \u80BA\u4E1B \u6DCB\u5DF4\u7ED3","\u5C3A\u795E\u7ECF \u5C3A\u52A8\u8109 \u5C3A\u9759\u8109 \u5C3A\u4FA7\u8155\u5C48\u808C \u6307\u6DF1\u5C48\u808C\u5C3A\u4FA7\u534A","\u80EB\u9AA8\u540E\u808C \u8DBE\u957F\u5C48\u808C \u62C7\u957F\u5C48\u808C \u80EB\u540E\u52A8\u8109 \u80EB\u540E\u9759\u8109 \u80EB\u795E\u7ECF \u5C48\u808C\u652F\u6301\u5E26 \u7EA4\u7EF4\u9694 \u8171\u9798","\u9EA6\u6C0F\u70B9 \u5207\u53E3 \u8110 \u53F3\u9AC2\u524D\u4E0A\u68D8","\u7F51\u819C\u5B54 \u809D\u5341\u4E8C\u6307\u80A0\u97E7\u5E26 \u4E0B\u8154\u9759\u8109 \u809D\u5C3E\u72B6\u53F6 \u5341\u4E8C\u6307\u80A0\u4E0A\u90E8 \u809D\u95E8\u9759\u8109 \u80C6\u603B\u7BA1 \u809D\u56FA\u6709\u52A8\u8109","\u9759\u8109 \u76AE\u795E\u7ECF","\u9888\u52A8\u8109\u9798 \u9888\u603B\u52A8\u8109 \u9888\u5185\u9759\u8109 \u8FF7\u8D70\u795E\u7ECF \u9888\u6DF1\u6DCB\u5DF4\u7ED3 \u7EB5\u9694","\u5FC3\u5305\u6A2A\u7AA6 \u5FC3\u5305\u659C\u7AA6 \u5DE6\u5FC3\u623F \u5FC3\u5305\u540E\u58C1 \u5347\u4E3B\u52A8\u8109 \u80BA\u52A8\u8109\u5E72 \u80BA\u9759\u8109 \u4E0A\u8154\u9759\u8109 \u4E0B\u8154\u9759\u8109","\u8179\u76F4\u808C \u5207\u53E3 \u5F13\u72B6\u7EBF","\u5589\u8FD4\u795E\u7ECF \u8FF7\u8D70\u795E\u7ECF \u4E3B\u52A8\u8109 \u9501\u9AA8\u4E0B\u52A8\u8109 \u7532\u72B6\u817A\u4E0B\u52A8\u8109 \u5165\u5589","\u659C\u89D2\u808C\u95F4\u9699 \u524D\u659C\u89D2\u808C \u4E2D\u659C\u89D2\u808C \u7B2C1\u808B \u9501\u9AA8\u4E0B\u52A8\u8109 \u81C2\u4E1B \u80F8\u819C\u9876","\u65CB\u524D\u5706\u808C \u65CB\u524D\u65B9\u808C \u65CB\u540E\u808C \u80B1\u4E8C\u5934\u808C \u6B63\u4E2D\u795E\u7ECF \u9AA8\u95F4\u524D\u795E\u7ECF \u6861\u795E\u7ECF\u6DF1\u652F \u808C\u76AE\u795E\u7ECF","\u80BA\u52A8\u8109 \u80BA\u9759\u8109 \u80BA\u4E0A\u9759\u8109 \u80BA\u4E0B\u9759\u8109 \u652F\u6C14\u7BA1 \u80BA\u4E1B \u6DCB\u5DF4\u7ED3"].map(i=>i.split(" "));function ku(i,e,t){return t===2&&[24,30,35].includes(i)&&/皮肤|筋膜|肌|腹膜|气管|腱膜/.test(e)||p_[i-1].some(n=>e.includes(n))}var m_=[["\u65CB\u524D\u5706\u808C","\u6B63\u4E2D\u795E\u7ECF"],["\u65CB\u524D\u65B9\u808C","\u9AA8\u95F4\u524D\u795E\u7ECF"],["\u65CB\u540E\u808C","\u6861\u795E\u7ECF\u6DF1\u652F"],["\u80B1\u4E8C\u5934\u808C","\u808C\u76AE\u795E\u7ECF"]];function pc(i,e){return i!==38?[]:m_.find(n=>n.includes(e))||[]}var mc={2:[["skin-occiput","\u6795\u5C0F\u795E\u7ECF\u5206\u5E03\u533A",2263467],["skin-ear","\u8033\u5927\u795E\u7ECF\u5206\u5E03\u533A",13132386],["skin-cervical","\u9888\u6A2A\u795E\u7ECF\u5206\u5E03\u533A",9467327],["skin-supraclavicular","\u9501\u9AA8\u4E0A\u795E\u7ECF\u5206\u5E03\u533A",1742711]],3:[["omohyoid-lower","\u80A9\u80DB\u820C\u9AA8\u808C\u4E0B\u8179",11362377,0]],6:[["gastrocnemius-lateral","\u8153\u80A0\u808C\u5916\u4FA7\u5934",11886919,0],["gastrocnemius-medial","\u8153\u80A0\u808C\u5185\u4FA7\u5934",12941410,0]],9:[["rib-6","\u7B2C6\u808B",15321490],["rib-7","\u7B2C7\u808B",15321490]],14:[["omohyoid-upper","\u80A9\u80DB\u820C\u9AA8\u808C\u4E0A\u8179",11823184,0]],18:[["adductor-ischial","\u5927\u6536\u808C\u5750\u9AA8\u90E8",11564874],["adductor-main","\u5927\u6536\u808C\u6536\u808C\u90E8",11756117]],23:[["transverse-colon","\u6A2A\u7ED3\u80A0",9986888],["jejunum","\u7A7A\u80A0",14056792],["ileum","\u56DE\u80A0",12474468]],25:[["mylohyoid.r","\u53F3\u4E0B\u988C\u820C\u9AA8\u808C",11954775,0],["mylohyoid.l","\u5DE6\u4E0B\u988C\u820C\u9AA8\u808C",11954775,0]],28:[["flexor-ulnar","\u6307\u6DF1\u5C48\u808C\u5C3A\u4FA7\u534A",12607555]],37:[["rib-1","\u7B2C1\u808B",14862230,0]]},gc={3:["infrahyoid-muscles-0"],6:["gastrocnemius.r"],14:["infrahyoid-muscles-0"],25:["suprahyoid-muscles.r","suprahyoid-muscles.l"],37:["ribs.r"]};var Ri=14853153,pt=12992055,st=2717364,lt=1413007,mt=15326655,or=11887699;function _c(i,e){let t=c=>new L(...c);function n(c,u,d=1.5,f=Ri,_=1){let x=new Bs(new es(u.map(t)),Math.max(24,u.length*8),d,12,!1);e(c,x,f,_)}function s(c,u,d,f=lt,_=.75){let x=new Fs(1,36,24).scale(...d).translate(...u);e(c,x,f,_)}function r(c,u,d=lt,f=.42){let _=new Et().setFromPoints(u.map(t)),x=[];for(let m=2;m<u.length;m++)x.push(0,m-1,m);_.setIndex(x),_.computeVertexNormals(),e(c,_,d,f)}function a(c,u,d=1.1,f=lt){n(c,[...u,u[0]],d,f)}function l(c,u,d,f,_=.88){let x=new ti(...d).translate(...u);e(c,x,f,_)}function o(c,u,d,f,_=1){let x=new Os(d,_,12,44).translate(...u);e(c,x,f)}function h(c,u,d,f,_,x="z"){let m=new Qi(d,d,f,48,1,!0),g=new Qi(d*.68,d*.68,f,48,1,!0),S=new Us(d*.68,d,48).rotateX(-Math.PI/2).translate(0,f/2,0),w=S.clone().translate(0,-f,0);for(let T of[m,g,S,w])x==="z"&&T.rotateX(Math.PI/2),x==="x"&&T.rotateZ(-Math.PI/2),e(c,T.translate(...u),_)}if(i===1&&(n("\u6861\u52A8\u8109\u8FDC\u7AEF",[[-286.5,852,17],[-287,848,15],[-286,845,13],[-284,841,10],[-283,837,9],[-283,833,10],[-285,829,14],[-287,826,20],[-285,821,25]],1.35,pt),n("\u6861\u795E\u7ECF\u6D45\u652F",[[-281,895,-7],[-288,877,-4],[-294,864,0],[-298,850,5],[-300,838,9],[-305,825,15],[-311,810,22]],.72),n("\u6861\u795E\u7ECF\u6D45\u652F",[[-298,850,5],[-294,838,0],[-286,825,1],[-279,812,6]],.5)),i===2){let c=[-46,1485,-3];n("\u6795\u5C0F\u795E\u7ECF",[c,[-49,1510,-14],[-56,1530,-25],[-64,1554,-33],[-65,1574,-41]]),n("\u8033\u5927\u795E\u7ECF",[c,[-51,1503,5],[-55,1520,12],[-58,1542,12],[-60,1560,4]]),n("\u9888\u6A2A\u795E\u7ECF",[c,[-47,1486,10],[-42,1486,22],[-28,1487,34],[-13,1498,44]]),s("\u9888\u4E1B\u795E\u7ECF\u70B9",c,[3,3,3],11751710,1),n("\u9888\u6A2A\u795E\u7ECF",[[-28,1487,34],[-14,1480,42],[-8,1463,43]],1);for(let[u,d,f]of[["\u5185\u4FA7\u652F",-18,58],["\u4E2D\u95F4\u652F",-77,33],["\u5916\u4FA7\u652F",-131,-22]])n("\u9501\u9AA8\u4E0A\u795E\u7ECF"+u,[c,[-48,1464,-4],[-52,1441,4],[d,1414,f-5],[d,1383,f]],1.2)}if(i===3){let c=[[-49,1544,-34],[-48,1441,8],[-105,1415,-51]];a("\u6795\u4E09\u89D2\u8303\u56F4",c),r("\u9888\u7B4B\u819C\u6D45\u5C42",c.map(([u,d,f])=>[u-4,d,f]),mt,.23),r("\u690E\u524D\u7B4B\u819C",c.map(([u,d,f])=>[u+7,d,f]),5608868,.35),n("\u80A9\u80DB\u80CC\u795E\u7ECF",[[-41,1461,-12],[-47,1446,-23],[-66,1423,-44],[-78,1410,-67]],1.2),n("\u80A9\u80DB\u4E0A\u795E\u7ECF",[[-48,1454,-13],[-70,1433,-18],[-95,1419,-31],[-121,1408,-48]],1.3),n("\u526F\u795E\u7ECF",[[-49,1510,-13],[-50,1494,-24],[-62,1468,-45],[-84,1438,-65]])}if(i===4){a("\u68A8\u72B6\u808C\u4E0A\u5B54",[[-72,918,-57],[-63,935,-58],[-38,931,-52],[-36,918,-50]],1.3),a("\u68A8\u72B6\u808C\u4E0B\u5B54",[[-66,891,-57],[-48,859,-56],[-18,866,-53],[-26,890,-48]],1.3);for(let[c,u,d,f]of[["\u81C0\u4E0A\u795E\u7ECF",-61,925,Ri],["\u81C0\u4E0A\u52A8\u8109",-54,924,pt],["\u81C0\u4E0A\u9759\u8109",-48,924,st],["\u81C0\u4E0B\u795E\u7ECF",-42,873,Ri],["\u81C0\u4E0B\u52A8\u8109",-37,875,pt],["\u81C0\u4E0B\u9759\u8109",-33,876,st],["\u80A1\u540E\u76AE\u795E\u7ECF",-48,871,Ri],["\u9634\u90E8\u5185\u52A8\u8109",-29,877,pt],["\u9634\u90E8\u5185\u9759\u8109",-25,878,st]])n(c,[[u+7,d+6,-12],[u,d,-36],[u,d,-62],[u-9,d+(d>900?10:-13),-82],[u-18,d+(d>900?20:-25),-96]],2.2,f)}if(i===5){n("\u6861\u795E\u7ECF\u6C9F",[[-182,1271,-34],[-202,1250,-44],[-214,1220,-47],[-224,1200,-43]],3,13205809);for(let[c,u,d,f]of[["\u80B1\u9AA8\u65AD\u9762",[-209,1233,-35],[11,1.2,10],mt],["\u80B1\u4E09\u5934\u808C\u957F\u5934\u65AD\u9762",[-188,1233,-38],[10,1.2,12],or],["\u80B1\u4E09\u5934\u808C\u5185\u4FA7\u5934\u65AD\u9762",[-206,1233,-53],[14,1.2,6],10966083],["\u80B1\u4E09\u5934\u808C\u5916\u4FA7\u5934\u65AD\u9762",[-218,1233,-59],[13,1.2,7],14125669],["\u6861\u795E\u7ECF\u65AD\u9762",[-208,1233,-46],[2.3,1.6,2.3],Ri],["\u80B1\u6DF1\u52A8\u8109\u65AD\u9762",[-201,1233,-45],[1.9,1.6,1.9],pt],["\u80B1\u6DF1\u9759\u8109\u65AD\u9762",[-204,1233,-43],[1.4,1.6,1.4],st],["\u80B1\u6DF1\u9759\u8109\u65AD\u9762",[-205,1233,-47],[1.4,1.6,1.4],st]])s(c,u,d,f,1);for(let c of[-3,3])n("\u80B1\u6DF1\u9759\u8109",[[-173,1255+c,-25],[-182,1239+c,-34],[-190,1225+c,-39],[-203,1192+c,-44]],1.3,st)}if(i===6){r("\u8158\u7B4B\u819C",[[-76,535,-81],[-114,468,-82],[-83,409,-97],[-46,465,-88]],mt,.2),s("\u819D\u5173\u8282\u56CA\u540E\u90E8",[-78,462,-40],[31,18,13],mt,.48),n("\u8158\u659C\u97E7\u5E26",[[-51,448,-55],[-76,462,-58],[-101,481,-51]],3.1,mt);for(let c of[464,479,496])s("\u8158\u6DF1\u6DCB\u5DF4\u7ED3",[-87,c,-56],[4,6,4],lt);a("\u8158\u7A9D\u8303\u56F4",[[-76,535,-67],[-114,468,-64],[-83,409,-88],[-46,465,-73]],1.4),n("\u8158\u9759\u8109",[[-73,530,-36],[-77,500,-44],[-77,470,-56],[-77,450,-63],[-82,421,-68],[-86,395,-60]],2.8,st)}if(i===7)for(let[c,u]of[["\u8153\u80A0\u808C\u652F",[[-78,477,-59],[-89,458,-72],[-102,449,-81]]],["\u6BD4\u76EE\u9C7C\u808C\u652F",[[-79,409,-78],[-86,388,-68],[-96,360,-65]]],["\u8DD6\u808C\u652F",[[-78,477,-59],[-93,480,-56],[-110,470,-48]]],["\u8158\u808C\u652F",[[-77,452,-67],[-71,448,-48],[-72,437,-43]]],["\u8DBE\u957F\u5C48\u808C\u652F",[[-81,337,-82],[-77,326,-64],[-71,308,-49]]],["\u80EB\u9AA8\u540E\u808C\u652F",[[-85,320,-82],[-84,301,-59],[-92,286,-47]]],["\u62C7\u957F\u5C48\u808C\u652F",[[-80,270,-81],[-87,249,-64],[-99,237,-59]]]])n(c,u,1.15);if(i===8){a("\u4E09\u8FB9\u5B54",[[-128,1344,-52],[-151,1346,-54],[-151,1320,-57]],1.15),a("\u56DB\u8FB9\u5B54",[[-155,1345,-55],[-181,1345,-49],[-181,1320,-48],[-155,1320,-58]],1.15);for(let[c,u,d]of[["\u65CB\u80A9\u80DB\u52A8\u8109",-142,pt],["\u65CB\u80A9\u80DB\u9759\u8109",-136,st],["\u65CB\u80B1\u540E\u52A8\u8109",-174,pt],["\u65CB\u80B1\u540E\u9759\u8109",-179,st]])n(c,[[u+6,1350,0],[u,1342,-25],[u,1334,-49],[u-5,1331,-65],[u-9,1323,-79]],2,d)}if(i===9&&(a("\u542C\u8BCA\u4E09\u89D2\u6269\u5927\u533A",[[-77,1308,-113],[-105,1284,-109],[-64,1284,-114]],.85),a("\u542C\u8BCA\u4E09\u89D2",[[-77,1308,-113],[-86,1284,-109],[-64,1284,-114]],.85),r("\u7B2C6\u808B\u95F4\u9699",[[-93,1299,-90],[-67,1308,-96],[-67,1290,-95],[-93,1282,-90]],lt,.8)),i===10){n("\u9501\u9AA8\u4E0B\u808C",[[-135,1399,20],[-108,1415,26],[-74,1410,41]],5,or),r("\u9501\u80F8\u7B4B\u819C",[[-146,1401,26],[-96,1410,54],[-79,1372,69],[-132,1354,40]],lt,.45);for(let[c,u]of[["\u81C2\u4E1B\u5916\u4FA7\u675F",[-122,1381,-5]],["\u81C2\u4E1B\u5185\u4FA7\u675F",[-106,1393,-10]],["\u81C2\u4E1B\u540E\u675F",[-119,1383,-23]]])n(c,[[-95,1408,-19],[-108,1396,-16],u],2.4);n("\u814B\u9759\u8109",[[-78,1411,16],[-103,1394,8],[-118,1370,3],[-132,1344,-4],[-149,1311,-7]],5,st);for(let[c,u,d]of[["\u80F8\u80CC\u52A8\u8109",pt,-4],["\u80F8\u80CC\u9759\u8109",st,4]])n(c,[[-117,1382,-4],[-130,1348,-31+d],[-139,1293,-60+d],[-145,1250,-71+d]],1.7,u);n("\u80F8\u957F\u795E\u7ECF",[[-87,1393,2],[-113,1345,14],[-115,1287,23],[-112,1230,41]]),n("\u80F8\u80CC\u795E\u7ECF",[[-114,1379,-11],[-126,1348,-36],[-139,1290,-63],[-140,1234,-82]])}if(i===11&&n("\u8153\u6DF1\u795E\u7ECF",[[-110,413,-43],[-113,385,-23],[-107,350,-15],[-106,280,-17],[-98,200,-23],[-89,130,-22],[-72,90,-16],[-72,70,-7],[-75,58,18]],1.6),i===11)for(let[c,u]of[["\u80EB\u9AA8\u524D\u808C\u652F",[[-107,350,-15],[-100,340,-9],[-97,330,-4]]],["\u8DBE\u957F\u4F38\u808C\u652F",[[-106,280,-17],[-110,268,-28],[-114,259,-32]]],["\u62C7\u957F\u4F38\u808C\u652F",[[-98,200,-23],[-100,190,-31],[-103,176,-35]]],["\u7B2C\u4E09\u8153\u9AA8\u808C\u652F",[[-89,130,-22],[-95,122,-31],[-98,115,-35]]]])n(c,u,.85);if(i===12&&(r("\u9570\u72B6\u97E7\u5E26",[[0,1244,-5],[0,1267,42],[0,1162,98],[0,1140,67]],mt,.64),r("\u5DE6\u51A0\u72B6\u97E7\u5E26",[[0,1243,-9],[58,1226,-16],[66,1244,22],[0,1261,25]],mt,.6),n("\u809D\u5706\u97E7\u5E26",[[0,1150,74],[-2,1100,85],[0,1040,100]],2,mt),s("\u53F3\u809D\u4E0A\u95F4\u9699",[-54,1253,18],[35,5,30]),s("\u5DE6\u809D\u4E0A\u524D\u95F4\u9699",[28,1240,55],[22,4,18]),s("\u5DE6\u809D\u4E0A\u540E\u95F4\u9699",[37,1232,-9],[18,4,14]),s("\u53F3\u809D\u4E0B\u95F4\u9699",[-58,1131,-13],[24,6,14])),i===13){let c=[-119,1379,-11],u=[-108,1390,-12],d=[-119,1383,-23];n("\u5916\u4FA7\u675F",[[-94,1408,-18],[-107,1396,-14],c],2.6),n("\u5185\u4FA7\u675F",[[-91,1405,-19],[-97,1394,-15],u],2.5),n("\u540E\u675F",[[-95,1406,-26],[-108,1394,-26],d],2.8),n("\u808C\u76AE\u795E\u7ECF\u8FD1\u6BB5",[c,[-134,1360,-5],[-157,1343,-7],[-176,1311,-9]],1.6),n("\u6B63\u4E2D\u795E\u7ECF\u5916\u4FA7\u6839",[c,[-116,1384,-18],[-112,1390,-26]],1.4),n("\u6B63\u4E2D\u795E\u7ECF\u5185\u4FA7\u6839",[u,[-109,1391,-17],[-112,1390,-26]],1.4),n("\u5C3A\u795E\u7ECF\u8FD1\u6BB5",[u,[-105,1393,-9],[-101,1400,-10]],1.6),n("\u6861\u795E\u7ECF\u8FD1\u6BB5",[d,[-122,1380,-26]],1.6),n("\u814B\u795E\u7ECF\u8FD1\u6BB5",[d,[-116,1393,-20],[-111,1400,-14]],1.6)}if(i===14&&(n("\u9888\u6B63\u4E2D\u7EBF",[[0,1509,39],[0,1464,33],[0,1420,48],[0,1393,53]],1.1,lt),a("\u808C\u4E09\u89D2\u8303\u56F4",[[0,1496,37],[-30,1449,18],[0,1393,53]])),i===15){let c=[-282,854,33];n("\u8155\u9AA8\u6C9F",[[-284,849,29],[-279,849,19],[-263,849,16],[-247,849,20],[-244,849,33]],2.6,mt),n("\u62C7\u957F\u5C48\u808C\u8171\u9798",[[-286,872,26],[-282,848,27],[-286,833,28],[-296,816,32]],3.4,4561316,.35),s("\u5C48\u808C\u603B\u8171\u9798",[-265,845,26],[15,20,7],4494502,.23),r("\u5C48\u808C\u652F\u6301\u5E26",[c,[-243,850,37],[-251,835,36],[-286,837,36]],mt,.6);for(let u=0;u<8;u++){let d=-275+u%4*6,f=u<4?29:23;n(u<4?"\u6307\u6D45\u5C48\u808C\u8171\uFF084\u6761\uFF09":"\u6307\u6DF1\u5C48\u808C\u8171\uFF084\u6761\uFF09",[[d,869,f-5],[d,849,f],[d,834,f],[d+1,817,f+3]],2.4,u<4?14463873:13543044)}n("\u62C7\u957F\u5C48\u808C\u8171",[[-286,872,26],[-282,848,27],[-286,833,28],[-296,816,32]],2.6,mt),n("\u6B63\u4E2D\u795E\u7ECF",[[-273,870,33],[-270,842,34],[-271,819,35]],2.15)}if(i===16){n("\u9690\u795E\u7ECF",[[-29,480,-45],[-33,398,-49],[-41,300,-51],[-55,210,-44],[-62,134,-21],[-65,75,20]],1.5),n("\u8DB3\u80CC\u9759\u8109\u5F13",[[-118,27,82],[-96,31,83],[-75,34,77],[-64,38,59],[-68,58,33]],2.1,st);for(let[c,u]of[["\u65CB\u9AC2\u6D45\u9759\u8109",[[-42,850,48],[-60,854,54],[-88,867,63],[-113,886,66]]],["\u8179\u58C1\u6D45\u9759\u8109",[[-41,852,49],[-45,878,58],[-53,911,76],[-54,952,91]]],["\u9634\u90E8\u5916\u9759\u8109",[[-41,851,48],[-29,850,53],[-16,845,55],[-5,840,55]]],["\u80A1\u5185\u4FA7\u6D45\u9759\u8109",[[-40,845,49],[-28,829,52],[-16,806,47],[-16,773,44]]],["\u80A1\u5916\u4FA7\u6D45\u9759\u8109",[[-41,845,49],[-59,833,56],[-83,819,57],[-108,799,49]]]])n(c,u,1.7,st)}if(i===17&&(n("\u80F8\u5185\u4FA7\u795E\u7ECF",[[-111,1383,-13],[-112,1369,20],[-111,1361,43],[-108,1351,67]],1.25),n("\u6DCB\u5DF4\u7BA1",[[-120,1368,20],[-121,1377,43],[-122,1394,60]],.9,lt),r("\u9501\u80F8\u7B4B\u819C",[[-146,1401,26],[-96,1410,54],[-79,1372,69],[-132,1354,40]],lt,.47),n("\u80F8\u80A9\u5CF0\u52A8\u8109",[[-108,1397,15],[-111,1387,31],[-112,1378,53],[-124,1373,65]],2,pt),n("\u80F8\u80A9\u5CF0\u9759\u8109",[[-107,1395,12],[-115,1387,28],[-116,1378,50],[-130,1373,63]],1.8,st),n("\u80F8\u5916\u4FA7\u795E\u7ECF",[[-120,1379,-1],[-110,1377,25],[-107,1375,56],[-103,1362,67]])),i===18&&(n("\u95ED\u5B54\u795E\u7ECF\u524D\u652F",[[-42,850,22],[-35,797,28],[-34,752,25],[-37,701,16]],1.6),n("\u95ED\u5B54\u795E\u7ECF\u540E\u652F",[[-42,850,22],[-51,802,7],[-57,750,-3],[-68,710,-12]],1.6),n("\u5750\u9AA8\u795E\u7ECF\u80EB\u4FA7\u652F",[[-92,809,-55],[-80,760,-46],[-67,720,-41],[-45,654,-27]],1.6)),i===19){r("\u80B1\u4E8C\u5934\u808C\u8171\u819C",[[-231,1102,-5],[-218,1092,2],[-194,1088,12],[-201,1058,11]],mt,.6),s("\u8098\u6DF1\u6DCB\u5DF4\u7ED3",[-202,1101,-6],[5,6,4],lt),a("\u8098\u7A9D\u8303\u56F4",[[-243,1103,-18],[-192,1103,-10],[-231,1054,1]],1.1);for(let c of[-4,4])n("\u80B1\u9759\u8109",[[-198+c,1160,-16],[-205+c,1124,-13],[-216+c,1106,-18],[-224+c,1090,-21]],1.6,st)}if(i===20&&a("\u80A1\u4E09\u89D2\u8303\u56F4",[[-104,918,59],[-24,845,58],[-67,733,45]],1.4),i===20&&(s("\u80A1\u9798\u5916\u4FA7\u8154",[-55,859,44],[6,17,6],pt,.4),s("\u80A1\u9798\u4E2D\u95F4\u8154",[-43,859,44],[6,17,6],st,.4),s("\u80A1\u9798\u5185\u4FA7\u8154 \xB7 \u80A1\u7BA1",[-32,859,42],[4,12,5],lt,.6),r("\u80A1\u9798\u524D\u58C1",[[-59,885,52],[-29,870,53],[-34,835,55],[-60,843,53]],mt,.34)),i===21&&n("\u9690\u795E\u7ECF",[[-64,755,42],[-59,710,42],[-55,670,37],[-48,617,21],[-43,575,5]]),i===21&&(o("\u6536\u808C\u7BA1\u4E0A\u53E3",[-65,744,38],12,lt,1.1),o("\u6536\u808C\u8171\u88C2\u5B54",[-63,565,-13],11,lt,1.1),n("\u80A1\u52A8\u8109\u81F3\u8158\u52A8\u8109",[[-56,590,5],[-63,565,-13],[-69,553,-19],[-72,540,-24]],3.5,pt),r("\u6536\u808C\u8171\u677F",[[-74,731,45],[-50,728,44],[-46,604,24],[-59,594,16]],mt,.42),n("\u80A1\u5185\u4FA7\u808C\u652F",[[-60,753,40],[-62,711,38],[-67,680,35],[-69,652,30]],1.2),n("\u819D\u964D\u52A8\u8109",[[-54,613,16],[-48,592,19],[-44,558,21]],1.3,pt)),i===22&&(o("\u8179\u80A1\u6C9F\u7BA1\u6DF1\u73AF",[-79,891,48],7,lt),n("\u659C\u759D\u759D\u56CA\u9888",[[-79,893,35],[-79,891,48],[-70,881,59],[-53,865,62],[-31,850,63]],3.5,7822503),n("\u76F4\u759D\u759D\u56CA\u9888",[[-43,887,41],[-43,887,51],[-42,883,65]],4,14387016),n("\u8179\u58C1\u4E0B\u52A8\u8109",[[-54,893,29],[-57,888,43],[-61,880,49],[-61,920,65],[-51,953,74],[-38,985,80]],2.7,pt),a("\u8179\u80A1\u6C9F\u4E09\u89D2",[[-24,847,54],[-61,880,49],[-61,920,65],[-51,953,74],[-37,880,52]],1.1)),i===24){s("\u7532\u72B6\u817A\u5CE1",[0,1457,23],[13,5,3],13793093);for(let c of[-1,1]){let u=c<0?"\u53F3":"\u5DE6";n(u+"\u5589\u8FD4\u795E\u7ECF",[[c*13,1390,-13],[c*12,1430,-7],[c*10,1454,0],[c*10,1466,5]],1.25),n(u+"\u9888\u4EA4\u611F\u5E72",[[c*28,1407,-20],[c*30,1445,-17],[c*26,1490,-18]],1.3)}}if(i===25)for(let c of[-7,7])s("\u988F\u4E0B\u6DCB\u5DF4\u7ED3",[c,1515,50],[4,5,3],lt,.94);if(i===26&&(s("\u5DE6\u9759\u8109\u89D2",[29,1412,18],[5,5,5],st),s("\u4E73\u7CDC\u6C60",[-10,1044,-28],[5,17,4],lt),n("\u80F8\u5BFC\u7BA1",[[-10,1055,-28],[-9,1115,-32],[-4,1230,-33],[2,1300,-42],[7,1334,-40],[14,1387,-22],[24,1421,2],[34,1432,15],[29,1412,18]],1.8,lt)),i===27||i===39){let c=i===27,u=c?39:-39,d=c?[["\u80BA\u52A8\u8109",23,-2,10,pt],["\u5DE6\u4E3B\u652F\u6C14\u7BA1",3,-14,9,mt],["\u80BA\u4E0A\u9759\u8109",-5,13,8,st],["\u80BA\u4E0B\u9759\u8109",-24,3,8,st]]:[["\u4E0A\u53F6\u652F\u6C14\u7BA1",30,-16,7,mt],["\u80BA\u52A8\u8109",13,0,9,pt],["\u4E2D\u95F4\u652F\u6C14\u7BA1",-2,-16,8,mt],["\u80BA\u4E0A\u9759\u8109",-5,14,7,st],["\u80BA\u4E0B\u9759\u8109",-23,3,8,st]],f=1323;s("\u80BA\u95E8\u65AD\u9762\u8F6E\u5ED3",[u+(c?10:-10),f,-4],[2,46,34],12749948,.48),s("\u80BA\u95E8\u6DCB\u5DF4\u7ED3",[u,f-15,-12],[5,5,5],lt),n("\u80BA\u4E1B",[[u,f+13,-27],[u,f+1,-25],[u,f-8,-23]],1.2),n("\u652F\u6C14\u7BA1\u52A8\u8109",[[u,f+6,-20],[u,f,-17],[u,f-10,-19]],1.4,pt),n("\u652F\u6C14\u7BA1\u9759\u8109",[[u,f+5,-22],[u,f-5,-20],[u,f-16,-17]],1.2,st);for(let[_,x,m,g,S]of d)h(_,[u,f+x,m],g,19,S,"x")}if(i===28)for(let c of[-3,3])n("\u5C3A\u9759\u8109",[[-226+c,1010,-13],[-228+c,970,-6],[-232+c,932,6],[-239+c,900,18],[-253+c,860,27]],1.3,st);if(i===29){for(let[c,u,d]of[["\u80EB\u9AA8\u540E\u808C\u8171",-36,mt],["\u8DBE\u957F\u5C48\u808C\u8171",-45,mt],["\u80EB\u540E\u52A8\u8109",-53,pt],["\u80EB\u540E\u9759\u8109",-57,st],["\u80EB\u795E\u7ECF",-64,Ri],["\u62C7\u957F\u5C48\u808C\u8171",-73,mt]])n(c,[[-64,105,u],[-53,75,u],[-54,55,u+3],[-57,40,u+12]],d===mt?3.2:1.9,d);for(let[c,u]of[["\u80EB\u9AA8\u540E\u808C",-36],["\u8DBE\u957F\u5C48\u808C",-45],["\u62C7\u957F\u5C48\u808C",-73]])n(c+"\u8171\u9798",[[-64,105,u],[-53,75,u],[-54,55,u+3],[-57,40,u+12]],3.8,6464427,.35);r("\u5C48\u808C\u652F\u6301\u5E26",[[-49,86,-30],[-48,80,-77],[-48,41,-69],[-49,40,-25]],lt,.24);for(let[c,u]of[-40,-49,-68].entries())r("\u7B2C"+(c+1)+"\u7EA4\u7EF4\u9694",[[-49,80,u],[-60,80,u],[-60,44,u+4],[-49,44,u+4]],mt,.64)}if(i===30){let c=[-119,944,51],u=[0,1020,105],d=c.map((f,_)=>f+(u[_]-f)/3);n("\u9EA6\u6C0F\u5207\u53E3",[[d[0]-9,d[1]+14,d[2]+2],d,[d[0]+18,d[1]-28,d[2]-4]],1.65,pt),n("\u8110\u81F3\u53F3\u9AC2\u524D\u4E0A\u68D8\u8FDE\u7EBF",[c,d,u],1.1,lt),s("\u8110",u,[4,4,4],lt,1),s("\u53F3\u9AC2\u524D\u4E0A\u68D8",c,[4,4,4],lt,1),s("\u9EA6\u6C0F\u70B9",d,[4,4,4],pt,1)}if(i===31&&(a("\u7F51\u819C\u5B54",[[-21,1158,30],[-21,1158,17],[-21,1137,17],[-21,1137,30]],.85,lt),r("\u540E\u58C1 \xB7 \u4E0B\u8154\u9759\u8109\u524D\u8179\u819C",[[-36,1131,16],[-6,1131,16],[-6,1162,16],[-36,1162,16]],5667986,.85),s("\u4E0A\u58C1 \xB7 \u809D\u5C3E\u72B6\u53F6",[-19,1165,24],[23,8,15],9585204,.93),n("\u4E0B\u58C1 \xB7 \u5341\u4E8C\u6307\u80A0\u4E0A\u90E8",[[-54,1120,27],[-41,1128,29],[-22,1129,25],[-10,1130,23],[5,1135,35]],8,13604454),n("\u809D\u95E8\u9759\u8109\u4E3B\u5E72",[[-28,1129,28],[-26,1150,29],[-24,1182,31]],5.6,st),n("\u80C6\u603B\u7BA1",[[-36,1182,42],[-32,1150,42],[-30,1129,38]],3.8,5866575),n("\u809D\u56FA\u6709\u52A8\u8109",[[-22,1182,42],[-21,1150,42],[-20,1129,38]],3,pt),r("\u524D\u58C1 \xB7 \u809D\u5341\u4E8C\u6307\u80A0\u97E7\u5E26",[[-42,1177,44],[-12,1177,44],[-10,1126,39],[-41,1126,39]],mt,.45)),i===32&&(n("\u524D\u81C2\u6B63\u4E2D\u9759\u8109",[[-248,948,21],[-230,1004,20],[-221,1044,13],[-217,1073,9]],1.8,st),n("\u5934\u6B63\u4E2D\u9759\u8109",[[-217,1073,9],[-225,1094,4],[-238,1120,-13]],1.6,st),n("\u8D35\u8981\u6B63\u4E2D\u9759\u8109",[[-217,1073,9],[-200,1083,0],[-191,1090,-14]],1.6,st),n("\u81C2\u5916\u4FA7\u4E0A\u76AE\u795E\u7ECF",[[-152,1353,-39],[-186,1336,-41],[-202,1308,-32]],1.3),n("\u524D\u81C2\u5916\u4FA7\u76AE\u795E\u7ECF",[[-214,1182,1],[-230,1104,14],[-238,1050,15],[-260,981,22]]),n("\u524D\u81C2\u5185\u4FA7\u76AE\u795E\u7ECF",[[-173,1212,0],[-192,1132,-4],[-206,1081,-3],[-229,985,12]]),n("\u81C2\u540E\u76AE\u795E\u7ECF",[[-175,1295,-55],[-194,1246,-66],[-201,1184,-63],[-205,1131,-55]]),n("\u524D\u81C2\u540E\u76AE\u795E\u7ECF",[[-231,1151,-50],[-243,1109,-44],[-257,1053,-34],[-269,990,-24]]),n("\u81C2\u5916\u4FA7\u4E0B\u76AE\u795E\u7ECF",[[-216,1220,-41],[-230,1181,-34],[-241,1149,-24]]),n("\u81C2\u5185\u4FA7\u76AE\u795E\u7ECF",[[-139,1320,1],[-164,1266,-7],[-176,1203,-9]])),i===33){for(let[c,u,d,f,_]of[["\u9888\u603B\u52A8\u8109",-18,6,pt,5.5],["\u9888\u5185\u9759\u8109",-34,6,st,7],["\u8FF7\u8D70\u795E\u7ECF",-25,-4,Ri,2]])n(c,[[u,1435,d],[u,1470,d],[u,1507,d]],_,f);r("\u9798\u5185\u7EB5\u9694",[[-26,1435,13],[-26,1507,13],[-26,1507,-2],[-26,1435,-2]],mt,.7),n("\u9888\u4EA4\u611F\u5E72",[[-25,1433,-17],[-27,1470,-17],[-24,1508,-19]],1.6);for(let c of[1458,1473,1490])s("\u9888\u6DF1\u6DCB\u5DF4\u7ED3",[-40,c,-3],[4,5,3],lt,.9);s("\u9888\u52A8\u8109\u9798",[-27,1471,2],[18,42,14],lt,.16)}if(i===34){r("\u5FC3\u5305\u540E\u58C1",[[-48,1322,-29],[63,1322,-29],[63,1249,-29],[-48,1249,-29]],mt,.3),s("\u5DE6\u5FC3\u623F",[11,1296,3],[37,22,19],or,.48),s("\u5FC3\u5305\u6A2A\u7AA6",[9,1320,19],[34,6,5],lt),s("\u5FC3\u5305\u659C\u7AA6",[8,1286,-20],[18,22,5],lt);for(let c of[-22,40])for(let u of[1281,1306])n(c<0?"\u53F3\u80BA\u9759\u8109":"\u5DE6\u80BA\u9759\u8109",[[c,u,-1],[c*1.35,u,-10],[c*1.56,u,-11]],6,st);n("\u5347\u4E3B\u52A8\u8109",[[1,1297,31],[3,1340,35],[13,1356,21]],10,pt),n("\u80BA\u52A8\u8109\u5E72",[[24,1297,38],[28,1337,31],[38,1341,15]],10,pt),n("\u4E0A\u8154\u9759\u8109",[[-17,1297,18],[-19,1350,17]],9,st),n("\u4E0B\u8154\u9759\u8109",[[-17,1262,0],[-21,1237,-4]],8,st)}if(i===36){for(let c of[-1,1]){let u=c<0?"\u53F3":"\u5DE6",d=c<0?-2:6;n(u+"\u7532\u72B6\u817A\u4E0B\u52A8\u8109",[[c*39,1425,-11],[c*22,1440,-5],[c*10,1446,d],[c*13,1460,17]],1.6,pt),s(u+"\u5165\u5589\u5904",[c*10,1466,3],[2.8,2.8,2.8],lt,1)}n("\u53F3\u5589\u8FD4\u795E\u7ECF",[[-17,1420,-3],[-21,1411,4],[-25,1403,12],[-23,1398,11],[-17,1402,4],[-11,1412,-3],[-10,1436,2],[-10,1469,3]],1.7),n("\u5DE6\u5589\u8FD4\u795E\u7ECF",[[18,1384,0],[20,1371,2],[22,1357,7],[17,1352,1],[12,1362,-9],[11,1390,-11],[11,1421,-3],[10,1465,3]],1.7)}if(i===37&&(s("\u80F8\u819C\u9876",[-38,1410,-11],[25,15,24],7378613,.55),n("\u8188\u795E\u7ECF",[[-27,1491,-1],[-36,1463,7],[-41,1447,10],[-46,1429,12],[-50,1413,11],[-42,1388,9]],1.15),a("\u659C\u89D2\u808C\u95F4\u9699\u8303\u56F4",[[-42,1456,-5],[-52,1415,1],[-60,1419,-17]],.85)),i===38&&(n("\u9AA8\u95F4\u524D\u795E\u7ECF",[[-222,1070,-14],[-226,1052,-15],[-232,1016,-18],[-243,961,-14],[-251,914,4],[-251,899,9]],1.25),n("\u6861\u795E\u7ECF\u6DF1\u652F",[[-244,1099,-34],[-249,1071,-29],[-253,1031,-22],[-252,1007,-30],[-244,988,-33]],1.25)),[24,30,35].includes(i)){let c=i===24?"\u76AE\u80A4 \u9888\u6D45\u7B4B\u819C \u9888\u7B4B\u819C\u6D45\u5C42 \u820C\u9AA8\u4E0B\u808C\u7FA4 \u6C14\u7BA1\u524D\u7B4B\u819C \u6C14\u7BA1\u524D\u95F4\u9699 \u6C14\u7BA1\u58C1":i===30?"\u76AE\u80A4 \u6D45\u7B4B\u819C\u8102\u80AA\u5C42 \u6D45\u7B4B\u819C\u819C\u6027\u5C42 \u8179\u5916\u659C\u808C\u8171\u819C \u8179\u5185\u659C\u808C \u8179\u6A2A\u808C \u8179\u6A2A\u7B4B\u819C \u8179\u819C\u5916\u7B4B\u819C \u58C1\u8179\u819C":"\u76AE\u80A4 \u6D45\u7B4B\u819C \u8179\u76F4\u808C\u9798\u524D\u5C42 \u8179\u76F4\u808C \u8179\u76F4\u808C\u9798\u540E\u5C42 \u8179\u6A2A\u7B4B\u819C \u8179\u819C\u5916\u7B4B\u819C \u58C1\u8179\u819C",[u,d,f]=i===24?[0,1450,13]:i===30?[-60,952,45]:[-30,1025,94],_=i===24?.64:1,x=c.split(" ");x.forEach((m,g)=>{let S=m.includes("\u808C")&&!m.includes("\u9798")&&!m.includes("\u8171\u819C")?or:m==="\u76AE\u80A4"?14394247:m.includes("\u8102\u80AA")||m==="\u6D45\u7B4B\u819C"?14860399:m.includes("\u95F4\u9699")?lt:mt,w=[u+(g-x.length/2)*_*6,d-(g-x.length/2)*_*5,f+(x.length/2-g)*_*14];if(l(m,w,[_*73,_*81,_*(S===or?7:3)],S,.91),g===0){let T=w[0]+(i===35?12:0);i===30?n("\u5207\u53E3",[[T-10,w[1]+14,w[2]+2],[T+20,w[1]-28,w[2]+2]],1.3,pt):n("\u5207\u53E3",[[T,w[1]+18*_,w[2]+2*_],[T,w[1]-36*_,w[2]+2*_]],1.3*_,pt)}})}}var Vu={"supinator.r":"muscular","femur.r":"skeletal","gastrocnemius.r":"muscular","femoral-vein-0":"vascular","lumbar-vertebrae":"skeletal",aorta:"vascular","scaphoid-bone.r":"skeletal","pulmonary-arteries":"vascular","transversus-abdominis.r":"muscular","triceps-brachii-2":"muscular","intercostal-muscles.r":"muscular","flexor-digitorum-profundus.r":"muscular","thoracic-vertebrae":"skeletal",colon:"organs","hamate-bone.r":"skeletal",sternum:"skeletal","trapezium-bone.r":"skeletal","brachial-artery-1":"vascular","vastus-medialis.r":"muscular","radial-nerve.r":"nervous","teres-major.r":"muscular","vagus-nerve.l":"nervous","jugular-veins-2":"vascular","psoas-major.r":"muscular","inferior-vena-cava":"vascular","humerus.r":"skeletal",diaphragm:"muscular","infrahyoid-muscles.l":"muscular","pectoralis-major.r":"muscular","scalenes-2":"muscular","hyoid-bone":"skeletal","subclavius.r":"muscular",duodenum:"organs","radius.r":"skeletal",bronchi:"organs","extensor-carpi-radialis-brevis.r":"muscular","brachial-plexus.r":"nervous","small-saphenous-vein.r":"vascular","scapula.r":"skeletal","thyroid-gland":"organs","carotid-arteries":"vascular","talus.r":"skeletal","sartorius.r":"muscular","tibial-arteries-0":"vascular","subclavian-veins-left":"vascular","scalenes-0":"muscular","suprahyoid-muscles.r":"muscular","brachialis.r":"muscular","triceps-brachii-0":"muscular","ulnar-artery.r":"vascular","digastric-anterior-l":"muscular","lymph-nodes-neck.l":"lymphoid","pronator-quadratus.r":"muscular","flexor-pollicis-longus.r":"muscular","triquetrum-bone.r":"skeletal","adductor-brevis.r":"muscular","gracilis.r":"muscular","azygos-vein":"vascular","semitendinosus.r":"muscular","subclavian-arteries":"vascular",oesophagus:"organs","tibial-arteries-1":"vascular","musculocutaneous-nerve.r":"nervous","teres-minor.r":"muscular","gluteus-maximus.r":"muscular","fibula.r":"skeletal","jugular-veins.r":"vascular",liver:"organs","tibia.r":"skeletal","lungs-27":"organs","brachioradialis.r":"muscular","obturator-nerve.r":"nervous","pulmonary-arteries-27":"vascular","ribs.r":"skeletal","lunate-bone.r":"skeletal","extensor-digitorum-longus.r":"muscular","pisiform-bone.r":"skeletal","infrahyoid-muscles.r":"muscular","pulmonary-veins-27":"vascular","digastric-posterior-l":"muscular","infrahyoid-muscles-1":"muscular","sciatic-nerve.r":"nervous","jugular-veins-0":"vascular",omentum:"organs","biceps-femoris.r":"muscular","axillary-nerve.r":"nervous","internal-abdominal-oblique.r":"muscular",pancreas:"organs","lungs-39":"organs","latissimus-dorsi.r":"muscular","rhomboids.r":"muscular","metacarpals.r":"skeletal","trapezius.r":"muscular","clavicle.r":"skeletal","inguinal-ligament.r":"muscular","radial-artery.r":"vascular","digastric-posterior-r":"muscular","tibial-arteries-2":"vascular","adductor-minimus.r":"muscular","suprahyoid-muscles.l":"muscular","pectineus.r":"muscular","ulnar-nerve.r":"nervous","popliteus.r":"muscular",stomach:"organs","vagus-main-r":"nervous","hip-bone.r":"skeletal","sternocleidomastoid.l":"muscular","infrahyoid-muscles-2":"muscular","coracobrachialis.r":"muscular","biceps-brachii.r":"muscular","flexor-digitorum-superficialis.r":"muscular","thyroid-cartilage":"skeletal","digastric-anterior-r":"muscular","femoral-artery-0":"vascular","flexor-digitorum-longus.r":"muscular","trapezoid-bone.r":"skeletal","deltoid.r":"muscular","common-carotid-right":"vascular","pulmonary-arteries-39":"vascular","pulmonary-veins":"vascular","flexor-hallucis-longus.r":"muscular","infrahyoid-muscles-3":"muscular","carotid-arteries.r":"vascular","hepatic-portal-vein":"vascular",mandible:"skeletal","femoral-nerve.r":"nervous","vagus-main-l":"nervous","pulmonary-veins-39":"vascular","median-cubital-vein.r":"vascular","kidney.l":"organs","semimembranosus.r":"muscular","capitate-bone.r":"skeletal",spleen:"lymphoid","extensor-hallucis-longus.r":"muscular","metatarsals.r":"skeletal","infrahyoid-muscles-0":"muscular","levator-scapulae.r":"muscular","plantaris.r":"muscular","brachial-artery-0":"vascular","jugular-veins-1":"vascular","serratus-anterior.r":"muscular","median-nerve.r":"nervous","kidney.r":"organs","parathyroid-glands.r":"organs","brachiocephalic-veins":"vascular","basilic-vein.r":"vascular","pectoralis-minor.r":"muscular","superior-vena-cava":"vascular","gemelli-and-obturators.r":"muscular","vermiform-appendix":"organs","cervical-vertebrae":"skeletal","phalanges-of-hand.r":"skeletal","triceps-brachii-1":"muscular","ulna.r":"skeletal","popliteal-artery.r":"vascular","iliacus.r":"muscular","pudendal-nerve.r":"nervous","calcaneus.r":"skeletal","tibialis-posterior.r":"muscular",heart:"vascular","iliac-arteries.r":"vascular","abductor-pollicis-longus.r":"muscular","extensor-pollicis-longus.r":"muscular","calcaneal-tendon.r":"muscular","adductor-longus.r":"muscular","external-abdominal-oblique.r":"muscular","sternocleidomastoid.r":"muscular","flexor-carpi-radialis.r":"muscular","pronator-teres.r":"muscular","patella.r":"skeletal","extensor-pollicis-brevis.r":"muscular","rectus-abdominis.r":"muscular","vagus-nerve.r":"nervous","bronchi-27":"organs","soleus.r":"muscular","common-fibular-nerve.r":"nervous","small-intestine":"organs","tibial-nerve.r":"nervous","subclavian-arteries-right":"vascular",trachea:"organs","axillary-artery.r":"vascular","adductor-magnus.r":"muscular","cephalic-vein.r":"vascular","tibial-main":"nervous","great-saphenous-vein.r":"vascular","flexor-carpi-ulnaris.r":"muscular","fibularis-tertius.r":"muscular",sacrum:"skeletal","lymph-nodes-neck.r":"lymphoid","subscapularis.r":"muscular","subclavian-veins-right":"vascular","cricoid-cartilage":"skeletal","scalenes-1":"muscular","piriformis.r":"muscular","jugular-veins-0-left":"vascular","bronchi-39":"organs","tibialis-anterior.r":"muscular","extensor-carpi-radialis-longus.r":"muscular","jugular-veins.l":"vascular"};var lr=new Map;async function __(i,e){let t=await fetch("meshes/"+i+".bin",{signal:e});if(!t.ok)throw new Error(i);let n=await t.arrayBuffer(),s=new DataView(n).getUint32(0,!0);if(s%12||s+4>=n.byteLength||(n.byteLength-4-s)%12)throw new Error(i);return{positions:new Float32Array(n,4,s/4),indices:new Uint32Array(n,4+s),category:Vu[i]}}async function Gu(i,e){let t=new Set(i);for(let r of lr.keys())t.has(r)||lr.delete(r);let n=[...t].filter(r=>!lr.has(r));async function s(){for(;n.length&&!e.aborted;){let r=n.shift(),a=await __(r,e);e.aborted||lr.set(r,a)}}await Promise.all(Array.from({length:Math.min(4,n.length)},s))}function cr(i){return lr.get(i)}var Hu=[["\u53F3\u8155 \xB7 \u62C7\u6307\u4FA7","\u53F3\u624B\u80CC\u6861\u4FA7",475,[-257,907,0],[-.64,.12,-.78],"hand"],["\u53F3\u4FA7\u9888\u90E8","\u80F8\u9501\u4E73\u7A81\u808C\u540E\u7F18",402,[-18,1490,0],[-.9,.1,.42],"neck"],["\u53F3\u4FA7\u9888\u90E8","\u80A9\u80DB\u820C\u9AA8\u808C\u4E0B\u8179\u4E0A\u65B9",400,[-28,1483,-20],[-.92,.09,-.38],"neck"],["\u53F3\u81C0\u6DF1\u90E8","\u5750\u9AA8\u5927\u5B54",455,[-36,876,-28],[-.18,.06,-1],"pelvis"],["\u53F3\u4E0A\u81C2\u540E\u4FA7","\u80B1\u9AA8\u4E2D\u6BB5",485,[-173,1255,-23],[-.3,.05,-1],"arm"],["\u53F3\u819D\u540E\u4FA7","\u819D\u5173\u8282\u540E\u65B9",550,[-86,455,-30],[-.1,.05,-1],"knee"],["\u53F3\u5C0F\u817F\u540E\u4FA7","\u819D\u4E0B\u81F3\u8DB3\u8DDF",665,[-88,266,-26],[-.24,.04,-1],"leg"],["\u53F3\u80A9\u540E\u4FA7","\u80A9\u80DB\u9AA8\u5916\u7F18",482,[-117,1305,-24],[-.22,.08,-1],"shoulder"],["\u53F3\u4E0A\u80CC\u90E8","\u80A9\u80DB\u9AA8\u5185\u4FA7\u7F18",420,[-21,1290,-56],[.06,.08,-1],"back"],["\u53F3\u4FA7\u814B\u7A9D","\u80A9\u5173\u8282\u5185\u4E0B\u65B9",468,[-117,1313,-5],[-.84,-.2,.65],"shoulder"],["\u53F3\u5C0F\u817F\u524D\u4FA7","\u80EB\u9AA8\u524D\u7F18\u5916\u4FA7",641,[-88,261,-27],[-.37,.06,1],"leg"],["\u4E0A\u8179\u90E8","\u8188\u4E0E\u809D\u4E4B\u95F4",525,[0,1166,18],[.25,.14,1],"abdomen"],["\u53F3\u80A9\u4E0E\u814B\u7A9D","\u9501\u9AA8\u4E0B\u65B9",512,[-125,1310,-6],[-.55,.13,1],"shoulder"],["\u9888\u524D\u533A","\u53F3\u4FA7\u820C\u9AA8\u4E0B\u65B9",360,[0,1480,12],[-.2,.08,1],"neck"],["\u53F3\u8155 \xB7 \u638C\u4FA7","\u8155\u9AA8\u6C9F",468,[-259,906,0],[-.24,.08,1],"hand"],["\u53F3\u4E0B\u80A2\u5185\u4FA7","\u8DB3\u80CC\u81F3\u8179\u80A1\u6C9F",1160,[-68,467,0],[.76,.06,1],"limb"],["\u53F3\u80F8\u4E0A\u90E8","\u9501\u9AA8\u4E0B\u65B9",396,[-103,1337,19],[-.33,.08,1],"shoulder"],["\u53F3\u5927\u817F\u5185\u4FA7","\u80A1\u9AA8\u5185\u4FA7",600,[-60,708,0],[.52,.07,1],"thigh"],["\u53F3\u8098\u524D\u4FA7","\u8098\u5173\u8282\u524D\u65B9",455,[-219,1095,-14],[-.12,.06,1],"elbow"],["\u53F3\u5927\u817F\u6839\u90E8","\u8179\u80A1\u6C9F\u97E7\u5E26\u4E0B\u65B9",490,[-51,821,15],[.11,.08,1],"pelvis"],["\u53F3\u5927\u817F\u5185\u4FA7","\u80A1\u4E2D\u6BB5",495,[-73,667,6],[.64,.08,1],"thigh"],["\u53F3\u4E0B\u8179\u5185\u9762","\u8179\u80A1\u6C9F\u97E7\u5E26\u4E0A\u65B9",410,[-45,887,14],[.5,.13,-1],"pelvis"],["\u8179\u90E8","\u80C3\u3001\u813E\u548C\u80A0\u88A2",619,[0,1036,11],[.06,.12,1],"abdomen"],["\u9888\u524D\u6B63\u4E2D","\u5589\u4E0B\u65B9\u81F3\u80F8\u9AA8\u4E0A\u7F18",370,[0,1447,2],[.15,.04,1],"neck"],["\u988F\u4E0B\u533A","\u4E0B\u988C\u4E0E\u820C\u9AA8\u4E4B\u95F4",295,[0,1514,22],[.07,-.58,1],"neck"],["\u80F8\u8154\u540E\u90E8","\u810A\u67F1\u524D\u65B9\u81F3\u5DE6\u9888\u6839",572,[0,1242,-26],[-.7,.06,-1],"thorax"],["\u5DE6\u4FA7\u80F8\u8154","\u5DE6\u80BA\u5185\u4FA7\u9762",542,[0,1284,10],[.28,.11,1],"thorax"],["\u53F3\u524D\u81C2","\u8098\u5185\u4FA7\u81F3\u8155\u90E8",516,[-237,984,-11],[.35,.12,1],"forearm"],["\u53F3\u8E1D\u5185\u4FA7","\u5185\u8E1D\u540E\u4E0B\u65B9",370,[-84,134,-11],[1,.1,.25],"ankle"],["\u53F3\u4E0B\u8179","\u53F3\u9AC2\u524D\u4E0A\u68D8\u5185\u4E0A\u65B9",423,[-46,927,18],[-.27,.13,1],"pelvis"],["\u4E0A\u8179\u90E8\u504F\u53F3","\u809D\u4E0B\u65B9\u3001\u5341\u4E8C\u6307\u80A0\u4E0A\u65B9",434,[-21,1148,15],[.38,.08,1],"abdomen"],["\u53F3\u8098\u53CA\u524D\u81C2","\u81C2\u4E2D\u6BB5\u81F3\u524D\u81C2\u4E2D\u6BB5",550,[-208,1090,-13],[-.07,.03,1],"elbow"],["\u53F3\u4FA7\u9888\u90E8","\u6C14\u7BA1\u5916\u4FA7",402,[-12,1481,8],[-.66,.08,1],"neck"],["\u80F8\u8154\u4E2D\u592E","\u5FC3\u810F\u540E\u4E0A\u65B9",542,[0,1284,9],[.14,.08,1],"thorax"],["\u524D\u8179\u58C1","\u8179\u6B63\u4E2D\u7EBF\u65C1",486,[-11,1012,29],[-.14,.08,1],"abdomen"],["\u9888\u6839\u4E0E\u4E0A\u7EB5\u9694","\u6C14\u7BA1\u4E24\u4FA7",433,[0,1399,9],[.09,.02,1],"neck"],["\u53F3\u4FA7\u9888\u6839","\u9501\u9AA8\u4E0A\u65B9\u3001\u7B2C 1 \u808B\u5904",351,[-42,1422,-2],[-.76,.11,1],"neck"],["\u53F3\u524D\u81C2","\u8098\u81F3\u8155\u90E8",490,[-233,1034,-9],[-.45,.08,1],"forearm"],["\u53F3\u4FA7\u80F8\u8154","\u53F3\u80BA\u5185\u4FA7\u9762",542,[0,1284,10],[-.28,.11,1],"thorax"]],x_={hand:"radius.r ulna.r metacarpals.r phalanges-of-hand.r scaphoid-bone.r lunate-bone.r trapezium-bone.r hamate-bone.r triquetrum-bone.r pisiform-bone.r capitate-bone.r trapezoid-bone.r",neck:"mandible hyoid-bone cervical-vertebrae clavicle.r clavicle.l sternum ribs.r ribs.l",pelvis:"hip-bone.r hip-bone.l sacrum lumbar-vertebrae femur.r femur.l",arm:"clavicle.r scapula.r humerus.r radius.r ulna.r ribs.r",knee:"femur.r tibia.r fibula.r patella.r",leg:"femur.r tibia.r fibula.r patella.r talus.r calcaneus.r metatarsals.r",shoulder:"clavicle.r clavicle.l scapula.r humerus.r ribs.r sternum thoracic-vertebrae",back:"scapula.r scapula.l thoracic-vertebrae ribs.r ribs.l clavicle.r clavicle.l",abdomen:"lumbar-vertebrae thoracic-vertebrae ribs.r ribs.l hip-bone.r hip-bone.l sternum sacrum",limb:"hip-bone.r femur.r patella.r tibia.r fibula.r talus.r calcaneus.r metatarsals.r phalanges-of-foot.r",thigh:"hip-bone.r femur.r patella.r tibia.r fibula.r",elbow:"humerus.r radius.r ulna.r",thorax:"thoracic-vertebrae lumbar-vertebrae ribs.r ribs.l sternum clavicle.r clavicle.l scapula.r scapula.l",forearm:"humerus.r radius.r ulna.r metacarpals.r phalanges-of-hand.r",ankle:"tibia.r fibula.r talus.r calcaneus.r metatarsals.r phalanges-of-foot.r navicular-bone.r cuboid-bone.r"};function xc(i){return x_[Hu[i-1][5]].split(" ")}function Wu(i,e,t){let n=new Bn,s=new yi({color:10401206,side:qt,opacity:.26,transparent:!0,depthWrite:!1});i.add(n),n.visible=!1;let r;function a(){r={target:t.target.clone(),position:e.position.clone(),zoom:e.zoom},t.target.fromArray(_[3]),e.position.fromArray(_[4]).normalize().multiplyScalar(1400).add(t.target),e.zoom=1}function l(){t.target.copy(r.target),e.position.copy(r.position),e.zoom=r.zoom}let o;function h(w){if(!n.visible)return;let T=new Set(w.filter(A=>A.visible).map(A=>A.userData.key));for(let A of n.children)A.visible=!T.has(A.name);o&&(o.visible=!o.userData.source.visible)}let c=document.querySelector("#region"),u=document.querySelector("#regionHint"),d=document.querySelector("#location"),f=document.querySelector(".locator"),_;function x(w){u.textContent=w||_[1]}function m(w){_=Hu[w-1],o&&n.remove(o),o=null;for(let T of n.children)T.geometry.dispose();n.clear();for(let T of xc(w)){let{positions:A,indices:b}=cr(T),p=new Et;p.setAttribute("position",new Dt(A,3)),p.setIndex(new Dt(b,1)),p.computeVertexNormals();let M=new Gt(p,s);M.name=T,M.renderOrder=-1,n.add(M)}c.textContent=_[0],x(null)}function g(w){let T=w.find(A=>{var b;return(b=A.userData.id)==null?void 0:b.startsWith("lungs-")});T&&(o=new Gt(T.geometry,s),o.userData.source=T,o.renderOrder=-1,n.add(o))}function S(w){w!==n.visible&&(w?a():l(),n.visible=w,f.hidden=!w,d.classList.toggle("active",w),d.setAttribute("aria-pressed",String(w)),d.textContent=w?"\u5173\u95ED\u5B9A\u4F4D":"\u533A\u57DF\u5B9A\u4F4D",t.update())}return{changeQuestion:m,select:x,setPosition:S,render:h,addOutline:g,resetView(){n.visible&&a()},get active(){return n.visible},get span(){return _[2]}}}var hr=[[[-280,849,12],105,[-.72,.08,-.69],["abductor-pollicis-longus.r","extensor-pollicis-brevis.r","extensor-pollicis-longus.r"],["radius.r","ulna.r","scaphoid-bone.r","trapezium-bone.r","pisiform-bone.r","hamate-bone.r","lunate-bone.r","capitate-bone.r","trapezoid-bone.r","triquetrum-bone.r","metacarpals.r","radial-artery.r","cephalic-vein.r","extensor-carpi-radialis-longus.r","extensor-carpi-radialis-brevis.r","phalanges-of-hand.r"],"\u6CBF\u62C7\u6307\u4FA7\u770B\u4E09\u6761\u808C\u8171\u3002\u5207\u6362\u6DF1\u5C42\u67E5\u770B\u624B\u821F\u9AA8\u3001\u5927\u591A\u89D2\u9AA8\u53CA\u6861\u52A8\u8109\u3002"],[[-48,1494,14],240,[-1,.03,.05],["sternocleidomastoid.r","trapezius.r"],["mandible","clavicle.r","jugular-veins-0","jugular-veins-1","jugular-veins-2","hyoid-bone"],"\u53F3\u9888\u5916\u4FA7\u89C2\u3002\u6CBF\u80F8\u9501\u4E73\u7A81\u808C\u540E\u7F18\u4E2D\u70B9\u8FFD\u8E2A\u56DB\u7EC4\u76AE\u652F\uFF0C\u9888\u5916\u9759\u8109\u4E3A\u8033\u5927\u795E\u7ECF\u7684\u53C2\u7167\u3002"],[[-63,1469,-37],223,[-1,.03,.05],["sternocleidomastoid.r","trapezius.r","levator-scapulae.r","scalenes-0","scalenes-1","scalenes-2","infrahyoid-muscles-0"],["clavicle.r","cervical-vertebrae","brachial-plexus.r"],"\u524D\u540E\u7F18\u7531\u80F8\u9501\u4E73\u7A81\u808C\u548C\u659C\u65B9\u808C\u9650\u5B9A\uFF0C\u80A9\u80DB\u820C\u9AA8\u808C\u4E0B\u8179\u4E3A\u4E0B\u754C\u3002"],[[-63,892,-52],195,[-.17,.03,-1],["piriformis.r","sciatic-nerve.r","pudendal-nerve.r"],["hip-bone.r","femur.r","sacrum","gemelli-and-obturators.r","gluteus-maximus.r"],"\u4ECE\u81C0\u540E\u65B9\u770B\u68A8\u72B6\u808C\uFF0C\u4E0A\u3001\u4E0B\u5B54\u6309\u808C\u8089\u4E0A\u4E0B\u7F18\u5B9A\u4F4D\u3002\u81C0\u5927\u808C\u5728\u5168\u90E8\u7ED3\u6784\u5C42\u663E\u793A\u3002"],[[-193,1242,-48],259,[-.4,.03,-1],["radial-nerve.r","humerus.r","brachial-artery-1"],["triceps-brachii-0","triceps-brachii-1","triceps-brachii-2","brachial-artery-0","biceps-brachii.r"],"\u6CBF\u80B1\u9AA8\u540E\u9762\u8FFD\u8E2A\u6861\u795E\u7ECF\u3002\u80B1\u4E09\u5934\u808C\u6574\u4F53\u663E\u793A\uFF0C\u4E09\u5934\u7684\u5173\u7CFB\u53C2\u7167\u539F\u56FE\u3002"],[[-77,468,-55],210,[0,.04,-1],["biceps-femoris.r","semimembranosus.r","semitendinosus.r","gastrocnemius.r","popliteal-artery.r","common-fibular-nerve.r","tibial-main"],["femur.r","tibia.r","fibula.r","popliteus.r","small-saphenous-vein.r"],"\u53F3\u819D\u540E\u9762\u89C2\u3002\u4E2D\u592E\u7531\u6D45\u81F3\u6DF1\u4E3A\u80EB\u795E\u7ECF\u3001\u8158\u9759\u8109\u4E0E\u8158\u52A8\u8109\u3002\u8158\u9759\u8109\u5728\u793A\u610F\u5C42\u8865\u7ED8\u3002"],[[-90,253,-46],490,[-.24,.04,-1],["gastrocnemius.r","soleus.r","plantaris.r","popliteus.r","tibialis-posterior.r","flexor-digitorum-longus.r","flexor-hallucis-longus.r","tibial-nerve.r"],["femur.r","tibia.r","fibula.r","calcaneal-tendon.r","tibial-arteries-0","tibial-arteries-2"],"\u9009\u62E9\u8153\u80A0\u808C\u9690\u85CF\uFF0C\u4F9D\u6B21\u67E5\u770B\u6BD4\u76EE\u9C7C\u808C\u3001\u6DF1\u7FA4\u53CA\u80EB\u795E\u7ECF\u3002"],[[-156,1334,-50],179,[-.12,.02,-1],["teres-major.r","teres-minor.r","axillary-nerve.r","humerus.r"],["triceps-brachii-0","triceps-brachii-1","triceps-brachii-2","scapula.r","subscapularis.r","deltoid.r"],"\u4ECE\u53F3\u80A9\u540E\u65B9\u770B\u80B1\u4E09\u5934\u808C\u957F\u5934\u3002\u5185\u4FA7\u4E3A\u4E09\u8FB9\u5B54\uFF0C\u5916\u4FA7\u4E3A\u56DB\u8FB9\u5B54\u3002"],[[-69,1280,-103],175,[0,.02,-1],["trapezius.r","latissimus-dorsi.r","scapula.r"],["ribs.r","intercostal-muscles.r","rhomboids.r","thoracic-vertebrae"],"\u53F3\u80A9\u80DB\u9AA8\u5185\u4FA7\u7F18\u4E0B\u4EFD\u3001\u659C\u65B9\u808C\u5916\u4E0B\u7F18\u4E0E\u80CC\u9614\u808C\u4E0A\u7F18\u4E4B\u95F4\u4E3A\u542C\u8BCA\u4E09\u89D2\u3002"],[[-142,1335,-6],258,[-1,-.58,.66],["pectoralis-minor.r","serratus-anterior.r","subscapularis.r","latissimus-dorsi.r","teres-major.r","axillary-artery.r","brachial-plexus.r"],["scapula.r","humerus.r","clavicle.r","pectoralis-major.r","ribs.r","subclavian-veins-right","biceps-brachii.r","coracobrachialis.r","radial-nerve.r","ulnar-nerve.r","median-nerve.r","musculocutaneous-nerve.r","axillary-nerve.r"],"\u4ECE\u814B\u5E95\u659C\u5411\u4E0A\u770B\u3002\u80F8\u5C0F\u808C\u3001\u524D\u952F\u808C\u3001\u80A9\u80DB\u4E0B\u808C\u548C\u80B1\u9AA8\u5206\u522B\u5E2E\u52A9\u5B9A\u4F4D\u5404\u58C1\u3002"],[[-93,233,-21],465,[-.6,.03,1],["tibialis-anterior.r","extensor-digitorum-longus.r","extensor-hallucis-longus.r","fibularis-tertius.r"],["femur.r","tibia.r","fibula.r","common-fibular-nerve.r","tibial-arteries-1"],"\u80EB\u9AA8\u524D\u7F18\u5916\u4FA7\u4E3A\u5C0F\u817F\u524D\u7FA4\u3002\u8153\u6DF1\u795E\u7ECF\u4EE5\u793A\u610F\u7EBF\u8868\u793A\uFF0C\u8153\u603B\u795E\u7ECF\u4E3A\u539F\u6A21\u578B\u3002"],[[0,1154,12],375,[.4,.18,1],["diaphragm","liver","stomach","colon"],["spleen","kidney.r","kidney.l","pancreas","omentum"],"\u8188\u4E0B\u95F4\u9699\u4E3A\u6F5C\u5728\u7A7A\u95F4\u3002\u793A\u610F\u5C42\u7528\u8272\u5757\u5B9A\u4F4D\uFF0C\u5DE6\u809D\u4E0A\u524D\u3001\u540E\u95F4\u9699\u53EF\u5206\u522B\u67E5\u770B\u3002"],[[-153,1340,-20],278,[-.6,.02,1],["brachial-plexus.r","radial-nerve.r","ulnar-nerve.r","median-nerve.r","musculocutaneous-nerve.r","axillary-nerve.r"],["axillary-artery.r","subclavian-arteries-right","scapula.r","humerus.r","clavicle.r","pectoralis-minor.r","coracobrachialis.r"],"\u6CBF\u53F3\u814B\u52A8\u8109\u8FA8\u8BA4\u81C2\u4E1B\u4E94\u4E2A\u7EC8\u652F\u3002\u793A\u610F\u5C42\u8865\u753B\u4E09\u675F\u4E0E\u7EC8\u652F\u7684\u8FDE\u63A5\u5173\u7CFB\u3002"],[[-23,1452,22],167,[-.31,0,1],["sternocleidomastoid.r","infrahyoid-muscles-0","infrahyoid-muscles-1","infrahyoid-muscles-2","infrahyoid-muscles-3","hyoid-bone"],["thyroid-gland","trachea","parathyroid-glands.r","cervical-vertebrae","thyroid-cartilage","carotid-arteries"],"\u6CBF\u9888\u524D\u6B63\u4E2D\u7EBF\u89C2\u5BDF\uFF0C\u820C\u9AA8\u4E0B\u808C\u7FA4\u5728\u6D45\u5C42\u3002\u9690\u85CF\u6D45\u5C42\u808C\u8089\u540E\u770B\u7532\u72B6\u817A\u4E0E\u6C14\u7BA1\u3002"],[[-269,845,25],120,[-.1,.05,1],["median-nerve.r","flexor-pollicis-longus.r","flexor-digitorum-superficialis.r","flexor-digitorum-profundus.r"],["radius.r","ulna.r","scaphoid-bone.r","trapezium-bone.r","pisiform-bone.r","hamate-bone.r","lunate-bone.r","capitate-bone.r","trapezoid-bone.r","triquetrum-bone.r","metacarpals.r","flexor-carpi-radialis.r"],"\u8155\u638C\u4FA7\u89C2\u5BDF\u3002\u539F\u6A21\u578B\u5C06\u6307\u5C48\u808C\u8171\u5408\u5E76\uFF0C\u793A\u610F\u5C42\u5355\u72EC\u753B\u51FA\u4E5D\u6761\u808C\u8171\u548C\u5C48\u808C\u652F\u6301\u5E26\u3002"],[[-51,450,-12],1020,[.83,.03,1],["great-saphenous-vein.r"],["femoral-vein-0","femur.r","tibia.r","patella.r","hip-bone.r","small-saphenous-vein.r","metatarsals.r","calcaneus.r","talus.r"],"\u53F3\u4E0B\u80A2\u5185\u4FA7\u89C2\u3002\u793A\u610F\u5C42\u663E\u793A\u8DB3\u80CC\u9759\u8109\u5F13\u53CA\u5927\u9690\u9759\u8109\u8FD1\u7AEF\u4E94\u5C5E\u652F\u3002"],[[-111,1368,36],196,[-.33,.04,1],["subclavius.r","pectoralis-minor.r","clavicle.r","cephalic-vein.r"],["pectoralis-major.r","scapula.r","axillary-artery.r","subclavian-veins-right"],"\u80F8\u5927\u808C\u6DF1\u9762\uFF0C\u9501\u9AA8\u4E0B\u808C\u4E0E\u80F8\u5C0F\u808C\u4E0A\u7F18\u4E4B\u95F4\u3002\u793A\u610F\u5C42\u6807\u51FA\u7B4B\u819C\u6240\u5728\u533A\u57DF\u3002"],[[-57,716,5],432,[.6,.04,1],["pectineus.r","adductor-longus.r","adductor-brevis.r","adductor-magnus.r","gracilis.r","obturator-nerve.r"],["hip-bone.r","femur.r","adductor-minimus.r","sartorius.r","femoral-nerve.r","sciatic-nerve.r"],"\u4ECE\u5927\u817F\u5185\u4FA7\u89C2\u5BDF\u3002\u9690\u85CF\u957F\u6536\u808C\uFF0C\u6BD4\u8F83\u77ED\u6536\u808C\u3001\u5927\u6536\u808C\u548C\u95ED\u5B54\u795E\u7ECF\u3002"],[[-221,1093,-16],179,[-.12,.03,1],["biceps-brachii.r","brachioradialis.r","pronator-teres.r","brachial-artery-0","median-nerve.r","radial-nerve.r"],["humerus.r","radius.r","ulna.r","brachialis.r","radial-artery.r","ulnar-artery.r","median-cubital-vein.r","supinator.r"],"\u4EE5\u80B1\u4E8C\u5934\u808C\u8171\u4E3A\u6807\u5FD7\uFF0C\u5207\u6362\u6DF1\u5C42\u8FA8\u8BA4\u80B1\u52A8\u8109\u4E0E\u6B63\u4E2D\u795E\u7ECF\u3002"],[[-57,814,33],248,[.48,.12,1],["inguinal-ligament.r","sartorius.r","adductor-longus.r","femoral-artery-0","femoral-vein-0","femoral-nerve.r"],["hip-bone.r","femur.r","pectineus.r","iliacus.r","psoas-major.r","great-saphenous-vein.r"],"\u89C2\u5BDF\u8179\u80A1\u6C9F\u97E7\u5E26\u4E0B\u65B9\u3002\u7531\u5916\u5411\u5185\u8FA8\u8BA4\u80A1\u795E\u7ECF\u3001\u80A1\u52A8\u8109\u548C\u80A1\u9759\u8109\u3002"],[[-65,654,16],266,[.55,.12,1],["sartorius.r","adductor-longus.r","vastus-medialis.r","adductor-magnus.r","femoral-artery-0","femoral-vein-0"],["femur.r","femoral-nerve.r","popliteal-artery.r"],"\u9690\u85CF\u7F1D\u5320\u808C\uFF0C\u6CBF\u80A1\u52A8\u8109\u5411\u4E0B\u89C2\u5BDF\u6536\u808C\u7BA1\u3002\u9690\u795E\u7ECF\u548C\u8171\u677F\u89C1\u539F\u56FE\u3002"],[[-46,891,40],170,[.4,.12,-1],["inguinal-ligament.r","rectus-abdominis.r","iliac-arteries.r"],["hip-bone.r","internal-abdominal-oblique.r","transversus-abdominis.r"],"\u4ECE\u8179\u58C1\u5185\u9762\u89C2\u5BDF\u3002\u8179\u58C1\u4E0B\u52A8\u8109\u53CA\u4E09\u89D2\u8303\u56F4\u4EE5\u793A\u610F\u7EBF\u6807\u8BB0\uFF0C\u5185\u4FA7\u4E3A\u76F4\u759D\u3001\u5916\u4FA7\u4E3A\u659C\u759D\u7684\u5B9A\u4F4D\u53C2\u7167\u3002"],[[0,1078,20],423,[.12,.07,1],["stomach","spleen","small-intestine","colon"],["liver","omentum","pancreas","duodenum"],"\u80C3\u4E0E\u813E\u53EF\u5355\u72EC\u67E5\u770B\u3002\u793A\u610F\u5C42\u6807\u51FA\u6A2A\u7ED3\u80A0\u3001\u7A7A\u80A0\u4E0E\u56DE\u80A0\u5E38\u89C1\u4F4D\u7F6E\uFF0C\u80A0\u88A2\u5206\u5E03\u53EF\u53D8\u3002"],[[0,1450,13],192,[.08,.02,1],["trachea","thyroid-gland","oesophagus","cricoid-cartilage"],["thyroid-cartilage","infrahyoid-muscles.r","infrahyoid-muscles.l","sternocleidomastoid.r","sternocleidomastoid.l","carotid-arteries","jugular-veins.r","jugular-veins.l","cervical-vertebrae","sternum","vagus-nerve.r","vagus-nerve.l"],"\u6CBF\u9888\u6B63\u4E2D\u7EBF\u770B\u7532\u72B6\u817A\u5CE1\u4E0E\u6C14\u7BA1\u3002\u793A\u610F\u5C42\u5C55\u793A\u5207\u5F00\u987A\u5E8F\uFF0C\u539F\u56FE\u63D0\u4F9B\u6A2A\u65AD\u9762\u3002"],[[0,1527,41],131,[0,-.86,.77],["digastric-anterior-r","digastric-anterior-l","hyoid-bone","mandible"],["suprahyoid-muscles.r","suprahyoid-muscles.l","lymph-nodes-neck.r","lymph-nodes-neck.l","digastric-posterior-r","digastric-posterior-l"],"\u4ECE\u4E0B\u988C\u4E0B\u65B9\u770B\u4E8C\u8179\u808C\u524D\u8179\u4E0E\u820C\u9AA8\u3002\u988F\u4E0B\u6DCB\u5DF4\u7ED3\u4F4D\u7F6E\u4F7F\u7528\u793A\u610F\u6A21\u578B\u3002"],[[0,1245,-18],461,[-.5,.08,-1],["aorta","azygos-vein","oesophagus"],["thoracic-vertebrae","diaphragm","subclavian-veins-left","jugular-veins-0-left","brachiocephalic-veins","lumbar-vertebrae"],"\u6CBF\u98DF\u7BA1\u540E\u65B9\u3001\u4E3B\u52A8\u8109\u4E0E\u5947\u9759\u8109\u4E4B\u95F4\u5411\u4E0A\u8FFD\u8E2A\u793A\u610F\u80F8\u5BFC\u7BA1\uFF0C\u7EC8\u70B9\u5728\u5DE6\u9759\u8109\u89D2\u3002"],[[39,1323,-8],265,[-1,.13,.45],["bronchi-27","pulmonary-arteries-27","pulmonary-veins-27"],["lungs-27","aorta","heart","vagus-main-l"],"\u5DE6\u80BA\u5185\u4FA7\u89C2\u3002\u80BA\u95E8\u65AD\u9762\u5C42\u5355\u72EC\u5C55\u793A\u80BA\u52A8\u8109\u3001\u652F\u6C14\u7BA1\u4E0E\u4E24\u6761\u80BA\u9759\u8109\u7684\u6392\u5217\u3002"],[[-232,988,-21],328,[.48,.03,1],["ulnar-nerve.r","ulnar-artery.r","flexor-carpi-ulnaris.r","flexor-digitorum-profundus.r"],["humerus.r","radius.r","ulna.r","flexor-digitorum-superficialis.r","median-nerve.r"],"\u53F3\u524D\u81C2\u638C\u4FA7\u89C2\u3002\u5C3A\u795E\u7ECF\u5728\u524D\u81C2\u4E0B\u534A\u90E8\u4F34\u5C3A\u52A8\u8109\u8D70\u884C\uFF0C\u6307\u6DF1\u5C48\u808C\u4EC5\u5C3A\u4FA7\u534A\u7531\u5C3A\u795E\u7ECF\u652F\u914D\u3002"],[[-65,73,-54],153,[1,.06,.05],["tibialis-posterior.r","flexor-digitorum-longus.r","flexor-hallucis-longus.r","tibial-arteries-0","tibial-nerve.r"],["tibia.r","talus.r","calcaneus.r","fibula.r","calcaneal-tendon.r"],"\u4ECE\u5185\u8E1D\u5185\u4FA7\u770B\uFF0C\u793A\u610F\u5C42\u4F9D\u7167\u524D\u540E\u987A\u5E8F\u91CD\u5EFA\u56DB\u4E2A\u901A\u9053\u3002"],[[-86,925,74],238,[-.45,.02,1],["external-abdominal-oblique.r","internal-abdominal-oblique.r","transversus-abdominis.r"],["rectus-abdominis.r","hip-bone.r","inguinal-ligament.r","vermiform-appendix"],"\u89C2\u5BDF\u53F3\u4E0B\u8179\u808C\u5C42\uFF0C\u5207\u6362\u793A\u610F\u5C42\u67E5\u770B\u9EA6\u6C0F\u5207\u53E3\u65B9\u5411\u548C\u6D45\u6DF1\u987A\u5E8F\u3002"],[[-19,1146,20],197,[.68,.05,1],["liver","duodenum","inferior-vena-cava","hepatic-portal-vein"],["stomach","pancreas","aorta"],"\u7F51\u819C\u5B54\u4F4D\u4E8E\u809D\u5341\u4E8C\u6307\u80A0\u97E7\u5E26\u540E\u65B9\u3002\u793A\u610F\u5C42\u4EE5\u809D\u5C3E\u72B6\u53F6\u3001\u5341\u4E8C\u6307\u80A0\u4E0A\u90E8\u3001\u4E0B\u8154\u9759\u8109\u4E0E\u95E8\u9759\u8109\u4E09\u8054\u5B9A\u4F4D\u3002"],[[-208,1108,-18],357,[-.12,.03,1],["cephalic-vein.r","basilic-vein.r","median-cubital-vein.r"],["biceps-brachii.r","brachioradialis.r","pronator-teres.r","humerus.r","radius.r","ulna.r"],"\u5148\u770B\u8098\u524D\u6D45\u9759\u8109\u4EA4\u901A\u652F\uFF0C\u518D\u5BF9\u7167\u793A\u610F\u5C42\u8FFD\u8E2A\u76AE\u795E\u7ECF\u3002"],[[-27,1470,4],192,[-.75,.14,1],["common-carotid-right","jugular-veins-0","vagus-main-r"],["trachea","thyroid-gland","sternocleidomastoid.r","cervical-vertebrae","lymph-nodes-neck.r","carotid-arteries.r"],"\u53F3\u9888\u52A8\u8109\u9798\u5185\uFF0C\u52A8\u8109\u504F\u5185\u3001\u9759\u8109\u504F\u5916\uFF0C\u8FF7\u8D70\u795E\u7ECF\u5728\u4E24\u8005\u4E4B\u95F4\u7684\u540E\u65B9\u3002"],[[7,1301,18],191,[.45,.2,1],["aorta","pulmonary-arteries","pulmonary-veins","superior-vena-cava","inferior-vena-cava"],["heart","bronchi"],"\u9690\u85CF\u5FC3\u810F\u67E5\u770B\u5927\u8840\u7BA1\u3002\u793A\u610F\u5C42\u5355\u72EC\u5448\u73B0\u6A2A\u7AA6\u3001\u659C\u7AA6\u4E0E\u5DE6\u5FC3\u623F\u7684\u76F8\u5BF9\u4F4D\u7F6E\u3002"],[[-30,1025,94],280,[-.2,.06,1],["rectus-abdominis.r"],["external-abdominal-oblique.r","internal-abdominal-oblique.r","transversus-abdominis.r"],"\u6B63\u4E2D\u7EBF\u65C1\u8FA8\u8BA4\u8179\u76F4\u808C\u3002\u793A\u610F\u5C42\u5C55\u793A\u5F13\u72B6\u7EBF\u4EE5\u4E0A\u7684\u5207\u5F00\u5C42\u6B21\uFF0C\u7EBF\u4EE5\u4E0B\u65E0\u9798\u540E\u5C42\u3002"],[[0,1403,8],258,[.02,.04,1],["aorta","subclavian-arteries","trachea","vagus-main-r","vagus-main-l"],["oesophagus","thyroid-gland","thyroid-cartilage","jugular-veins.r","jugular-veins.l"],"\u6BD4\u8F83\u5DE6\u53F3\u6298\u8FD4\u9AD8\u5EA6\u3002\u793A\u610F\u5C42\u6807\u51FA\u53F3\u9501\u9AA8\u4E0B\u52A8\u8109\u548C\u4E3B\u52A8\u8109\u5F13\u4E0B\u65B9\u7684\u6298\u8FD4\u8DEF\u7EBF\u3002"],[[-51,1434,-8],156,[-1,.2,.44],["scalenes-0","scalenes-1","scalenes-2","brachial-plexus.r","subclavian-arteries-right","ribs.r"],["clavicle.r","subclavian-veins-right","cervical-vertebrae","sternocleidomastoid.r","scapula.r"],"\u53F3\u4FA7\u524D\u3001\u4E2D\u659C\u89D2\u808C\u4E0E\u7B2C1\u808B\u56F4\u6210\u95F4\u9699\u3002\u81C2\u4E1B\u4F4D\u4E8E\u9501\u9AA8\u4E0B\u52A8\u8109\u540E\u4E0A\u65B9\uFF0C\u9501\u9AA8\u4E0B\u9759\u8109\u5728\u524D\u659C\u89D2\u808C\u524D\u65B9\u3002"],[[-224,1052,-14],426,[-.65,.1,1],["pronator-teres.r","pronator-quadratus.r","supinator.r","biceps-brachii.r"],["humerus.r","radius.r","ulna.r","radial-nerve.r","median-nerve.r","musculocutaneous-nerve.r"],"\u53F3\u524D\u81C2\u65CB\u524D\u808C\u548C\u65CB\u540E\u808C\u3002\u793A\u610F\u5C42\u8865\u753B\u9AA8\u95F4\u524D\u795E\u7ECF\u53CA\u6861\u795E\u7ECF\u6DF1\u652F\uFF0C\u808C\u76AE\u795E\u7ECF\u652F\u914D\u80B1\u4E8C\u5934\u808C\u3002"],[[-39,1323,-8],265,[1,.13,.45],["bronchi-39","pulmonary-arteries-39","pulmonary-veins-39"],["lungs-39","azygos-vein","superior-vena-cava","heart","vagus-main-r"],"\u53F3\u80BA\u5185\u4FA7\u89C2\u3002\u80BA\u95E8\u65AD\u9762\u5C42\u5355\u72EC\u5C55\u793A\u4E0A\u53F6\u652F\u6C14\u7BA1\u3001\u80BA\u52A8\u8109\u3001\u4E2D\u95F4\u652F\u6C14\u7BA1\u548C\u4E24\u6761\u80BA\u9759\u8109\u3002"]];var ur=[["\u89E3\u5256\u5B66\u9F3B\u70DF\u58F6","\u6307\u51FA\u89E3\u5256\u5B66\u201C\u9F3B\u70DF\u58F6\u201D\u7684\u5883\u754C\u53CA\u5176\u4E3B\u8981\u5185\u5BB9\u3002","\u8155\u548C\u624B\u80CC\u6861\u4FA7\u3002\u62C7\u6307\u5145\u5206\u5916\u5C55\u3001\u540E\u4F38\u65F6\uFF0C\u4E09\u6761\u808C\u8171\u56F4\u6210\u4E09\u89D2\u5F62\u51F9\u9677\u3002\u524D\u754C\uFF08\u6861\u4FA7\uFF09\u4E3A\u62C7\u957F\u5C55\u808C\u8171\u3001\u62C7\u77ED\u4F38\u808C\u8171\uFF0C\u540E\u754C\uFF08\u5C3A\u4FA7\uFF09\u4E3A\u62C7\u957F\u4F38\u808C\u8171\u3002\u8FD1\u7AEF\u4E3A\u6861\u9AA8\u830E\u7A81\uFF0C\u5C16\u7AEF\u671D\u5411\u62C7\u6307\u3002\u5E95\u4E3A\u624B\u821F\u9AA8\u548C\u5927\u591A\u89D2\u9AA8\u3002\u6861\u52A8\u8109\u8DE8\u8FC7\u9AA8\u9762\uFF0C\u5411\u7B2C1\u638C\u9AA8\u95F4\u9699\u8D70\u884C\u3002\u5934\u9759\u8109\u8D77\u59CB\u90E8\u548C\u6861\u795E\u7ECF\u6D45\u652F\u5728\u6D45\u7B4B\u819C\u5185\u3002"],["\u9888\u4E1B\u7684\u56DB\u4E2A\u76AE\u652F","\u6307\u8BA4\u9888\u4E1B\u76844\u4E2A\u76AE\u652F\u53CA\u5176\u5206\u5E03\u533A\u3002","\u5148\u627E\u80F8\u9501\u4E73\u7A81\u808C\u540E\u7F18\u4E2D\u70B9\u9644\u8FD1\u7684\u795E\u7ECF\u70B9\uFF0C\u518D\u6CBF\u5404\u652F\u8FFD\u5411\u76AE\u80A4\u3002\u6795\u5C0F\u795E\u7ECF\u6CBF\u80F8\u9501\u4E73\u7A81\u808C\u540E\u7F18\u4E0A\u884C\uFF0C\u5206\u5E03\u4E8E\u6795\u90E8\u548C\u8033\u90ED\u80CC\u9762\u3002\u8033\u5927\u795E\u7ECF\u4F34\u9888\u5916\u9759\u8109\u4E0A\u884C\uFF0C\u5206\u5E03\u4E8E\u8033\u90ED\u548C\u816E\u817A\u533A\u3002\u9888\u6A2A\u795E\u7ECF\u6A2A\u8FC7\u80F8\u9501\u4E73\u7A81\u808C\u8868\u9762\u5411\u524D\uFF0C\u5206\u4E0A\u3001\u4E0B\u652F\u81F3\u9888\u524D\u533A\u3002\u9501\u9AA8\u4E0A\u795E\u7ECF\u7684\u5185\u4FA7\u652F\u3001\u4E2D\u95F4\u652F\u3001\u5916\u4FA7\u652F\u5206\u522B\u5230\u9888\u524D\u5916\u4FA7\u53CA\u80F8\u4E0A\u90E8\u3001\u4E0A\u80F8\u90E8\u548C\u80A9\u90E8\u3002"],["\u6795\u4E09\u89D2","\u6307\u51FA\u6795\u4E09\u89D2\u7684\u5883\u754C\u53CA\u5176\u89E3\u5256\u7279\u5F81\u3002","\u80F8\u9501\u4E73\u7A81\u808C\u4E0E\u659C\u65B9\u808C\u4E4B\u95F4\uFF0C\u80A9\u80DB\u820C\u9AA8\u808C\u4E0B\u8179\u4E0A\u65B9\u3002\u524D\u754C\u4E3A\u80F8\u9501\u4E73\u7A81\u808C\u540E\u7F18\uFF0C\u540E\u754C\u4E3A\u659C\u65B9\u808C\u524D\u7F18\uFF0C\u4E0B\u754C\u4E3A\u80A9\u80DB\u820C\u9AA8\u808C\u4E0B\u8179\u4E0A\u7F18\u3002\u9876\u4E3A\u9888\u7B4B\u819C\u6D45\u5C42\uFF0C\u5E95\u4E3A\u690E\u524D\u7B4B\u819C\u53CA\u5176\u6DF1\u9762\u7684\u5934\u5939\u808C\u3001\u80A9\u80DB\u63D0\u808C\u53CA\u524D\u3001\u4E2D\u3001\u540E\u659C\u89D2\u808C\u3002\u526F\u795E\u7ECF\u4F4D\u7F6E\u8868\u6D45\uFF0C\u5468\u56F4\u6709\u6DCB\u5DF4\u7ED3\u3002\u4ECE\u80F8\u9501\u4E73\u7A81\u808C\u540E\u7F18\u4E0A\u3001\u4E2D1/3\u4EA4\u754C\u5904\u7A7F\u51FA\uFF0C\u659C\u5411\u540E\u4E0B\u81F3\u659C\u65B9\u808C\u524D\u7F18\u4E2D\u3001\u4E0B1/3\u4EA4\u754C\u5904\u6DF1\u9762\u3002\u53E6\u6709\u9888\u4E1B\u76AE\u652F\u3001\u80A9\u80DB\u80CC\u795E\u7ECF\u548C\u80A9\u80DB\u4E0A\u795E\u7ECF\u3002"],["\u68A8\u72B6\u808C\u4E0A\u5B54\u4E0E\u4E0B\u5B54","\u6307\u8BA4\u8FDB\u51FA\u68A8\u72B6\u808C\u4E0A\u3001\u4E0B\u5B54\u7684\u4E3B\u8981\u7ED3\u6784\u3002","\u68A8\u72B6\u808C\u7A7F\u5750\u9AA8\u5927\u5B54\uFF0C\u5206\u51FA\u4E0A\u5B54\u548C\u4E0B\u5B54\u3002\u81C0\u90E8\u540E\u9762\u89C2\uFF0C\u5916\u4FA7\u671D\u80A1\u9AA8\u5927\u8F6C\u5B50\u3002\u68A8\u72B6\u808C\u4E0A\u5B54\u81EA\u5916\u5411\u5185\u4F9D\u6B21\u4E3A\u81C0\u4E0A\u795E\u7ECF\u3001\u81C0\u4E0A\u52A8\u8109\u3001\u81C0\u4E0A\u9759\u8109\u3002\u68A8\u72B6\u808C\u4E0B\u5B54\u81EA\u5916\u5411\u5185\u4F9D\u6B21\u4E3A\u5750\u9AA8\u795E\u7ECF\u3001\u80A1\u540E\u76AE\u795E\u7ECF\u3001\u81C0\u4E0B\u795E\u7ECF\u3001\u81C0\u4E0B\u52A8\u9759\u8109\u3001\u9634\u90E8\u5185\u52A8\u9759\u8109\u548C\u9634\u90E8\u795E\u7ECF\u3002"],["\u80B1\u9AA8\u808C\u7BA1\uFF08\u6861\u795E\u7ECF\u7BA1\uFF09","\u6307\u51FA\u80B1\u9AA8\u808C\u7BA1\u7684\u5883\u754C\u53CA\u5176\u4E2D\u901A\u8FC7\u7684\u7ED3\u6784\u3002","\u4ECE\u81C2\u540E\u9762\u627E\u80B1\u9AA8\u540E\u9762\u7684\u6861\u795E\u7ECF\u6C9F\uFF0C\u518D\u627E\u8986\u76D6\u6C9F\u7684\u80B1\u4E09\u5934\u808C\u3002\u80B1\u9AA8\u808C\u7BA1\u53C8\u79F0\u6861\u795E\u7ECF\u7BA1\u3002\u80B1\u9AA8\u540E\u9762\u7684\u6861\u795E\u7ECF\u6C9F\u4E0E\u80B1\u4E09\u5934\u808C\u957F\u5934\u3001\u5916\u4FA7\u5934\u3001\u5185\u4FA7\u5934\u5171\u540C\u56F4\u6210\u7BA1\u9053\u3002\u7BA1\u5185\u6709\u6861\u795E\u7ECF\u3001\u80B1\u6DF1\u52A8\u8109\u53CA\u4E24\u6761\u80B1\u6DF1\u9759\u8109\u3002\u5B83\u4EEC\u7531\u5185\u4E0A\u5411\u5916\u4E0B\u7ED5\u8FC7\u80B1\u9AA8\u540E\u9762\u3002\u6861\u795E\u7ECF\u4E0E\u6861\u4FA7\u526F\u52A8\u8109\u7A7F\u81C2\u5916\u4FA7\u808C\u95F4\u9694\u8FDB\u5165\u81C2\u524D\u533A\u3002"],["\u8158\u7A9D","\u6307\u51FA\u8158\u7A9D\u7684\u4F4D\u7F6E\u3001\u5883\u754C\u53CA\u4E3B\u8981\u5185\u5BB9\u7269\u3002","\u8158\u7A9D\u662F\u819D\u5173\u8282\u540E\u9762\u7684\u83F1\u5F62\u51F9\u9677\u3002\u5916\u4E0A\u754C\u4E3A\u80A1\u4E8C\u5934\u808C\u8171\uFF0C\u5185\u4E0A\u754C\u4E3A\u534A\u8171\u808C\u3001\u534A\u819C\u808C\u3002\u5916\u4E0B\u3001\u5185\u4E0B\u754C\u5206\u522B\u4E3A\u8153\u80A0\u808C\u5916\u4FA7\u5934\u3001\u5185\u4FA7\u5934\u3002\u9876\u4E3A\u8158\u7B4B\u819C\uFF0C\u5E95\u81EA\u4E0A\u800C\u4E0B\u4E3A\u80A1\u9AA8\u8158\u9762\u3001\u819D\u5173\u8282\u56CA\u540E\u90E8\u53CA\u8158\u659C\u97E7\u5E26\u3001\u8158\u808C\u53CA\u5176\u7B4B\u819C\u3002\u4E2D\u592E\u7531\u6D45\u5165\u6DF1\u4E3A\u80EB\u795E\u7ECF\u3001\u8158\u9759\u8109\u3001\u8158\u52A8\u8109\u3002\u8153\u603B\u795E\u7ECF\u8D34\u5916\u4E0A\u754C\u8D70\u5411\u8153\u9AA8\u9888\u3002\u5C0F\u9690\u9759\u8109\u901A\u5E38\u6C47\u5165\u8158\u9759\u8109\uFF0C\u8840\u7BA1\u5468\u56F4\u6709\u8158\u6DF1\u6DCB\u5DF4\u7ED3\uFF0C\u6D45\u7B4B\u819C\u5185\u6709\u8158\u6D45\u6DCB\u5DF4\u7ED3\u3002"],["\u5C0F\u817F\u540E\u7FA4\u808C\u53CA\u795E\u7ECF\u652F\u914D","\u6307\u8BA4\u5C0F\u817F\u540E\u808C\u7FA4\u53CA\u5176\u795E\u7ECF\u652F\u914D\u3002","\u4ECE\u5C0F\u817F\u540E\u9762\u7FFB\u5F00\u8153\u80A0\u808C\uFF0C\u5728\u5176\u6DF1\u9762\u627E\u6BD4\u76EE\u9C7C\u808C\u53CA\u8DD6\u808C\u7684\u7EC6\u957F\u808C\u8171\u3002\u6D45\u5C42\u4E3A\u8153\u80A0\u808C\u3001\u6BD4\u76EE\u9C7C\u808C\u3001\u8DD6\u808C\u3002\u8153\u80A0\u808C\u4E0E\u6BD4\u76EE\u9C7C\u808C\u5408\u79F0\u5C0F\u817F\u4E09\u5934\u808C\u3002\u6DF1\u5C42\u4E0A\u65B9\u4E3A\u8158\u808C\uFF0C\u5176\u4E0B\u7531\u5185\u5411\u5916\u4E3A\u8DBE\u957F\u5C48\u808C\u3001\u80EB\u9AA8\u540E\u808C\u3001\u62C7\u957F\u5C48\u808C\u3002\u540E\u7FA4\u5404\u808C\u5747\u7531\u80EB\u795E\u7ECF\u652F\u914D\uFF0C\u80EB\u795E\u7ECF\u4F34\u80EB\u540E\u8840\u7BA1\u5728\u6D45\u3001\u6DF1\u5C42\u4E4B\u95F4\u4E0B\u884C\u3002"],["\u4E09\u8FB9\u5B54\u4E0E\u56DB\u8FB9\u5B54","\u6307\u51FA\u4E09\u8FB9\u5B54\u3001\u56DB\u8FB9\u5B54\u7684\u5883\u754C\uFF0C\u5E76\u8FA8\u8BA4\u5176\u4E2D\u901A\u8FC7\u7684\u4E3B\u8981\u7ED3\u6784\u3002","\u80A9\u540E\u9762\u627E\u5230\u80B1\u4E09\u5934\u808C\u957F\u5934\uFF0C\u5B83\u5206\u9694\u5185\u4FA7\u7684\u4E09\u8FB9\u5B54\u548C\u5916\u4FA7\u7684\u56DB\u8FB9\u5B54\u3002\u4E24\u5B54\u4E0A\u754C\u5747\u4E3A\u5C0F\u5706\u808C\u3001\u80A9\u80DB\u4E0B\u808C\u3001\u80A9\u80DB\u9AA8\u5916\u7F18\u53CA\u80A9\u5173\u8282\u56CA\uFF0C\u4E0B\u754C\u5747\u4E3A\u5927\u5706\u808C\u3002\u80A9\u540E\u9762\u89C2\u53EF\u76F4\u63A5\u770B\u89C1\u5C0F\u5706\u808C\u548C\u5927\u5706\u808C\u3002\u4E09\u8FB9\u5B54\u7684\u5916\u754C\u4E3A\u80B1\u4E09\u5934\u808C\u957F\u5934\uFF0C\u65CB\u80A9\u80DB\u52A8\u3001\u9759\u8109\u901A\u8FC7\u3002\u56DB\u8FB9\u5B54\u5185\u754C\u4E3A\u80B1\u4E09\u5934\u808C\u957F\u5934\uFF0C\u5916\u754C\u4E3A\u80B1\u9AA8\u5916\u79D1\u9888\uFF0C\u814B\u795E\u7ECF\u53CA\u65CB\u80B1\u540E\u52A8\u3001\u9759\u8109\u901A\u8FC7\u3002"],["\u542C\u8BCA\u4E09\u89D2","\u6307\u51FA\u542C\u8BCA\u4E09\u89D2\u7684\u4F4D\u7F6E\u53CA\u8FB9\u754C\u3002","\u542C\u8BCA\u4E09\u89D2\u5728\u80CC\u90E8\uFF0C\u4F4D\u4E8E\u659C\u65B9\u808C\u5916\u4E0B\u65B9\u4E0E\u80A9\u80DB\u9AA8\u5185\u4FA7\u7F18\u4E0B\u4EFD\u4E4B\u95F4\u3002\u5185\u4E0A\u754C\u4E3A\u659C\u65B9\u808C\u5916\u4E0B\u7F18\uFF0C\u5916\u754C\u4E3A\u80A9\u80DB\u9AA8\u5185\u4FA7\u7F18\u4E0B\u4EFD\uFF0C\u4E0B\u754C\u4E3A\u80CC\u9614\u808C\u4E0A\u7F18\u3002\u5E95\u4E3A\u8584\u5C42\u8102\u80AA\u3001\u6DF1\u7B4B\u819C\u548C\u7B2C6\u808B\u95F4\u9699\u3002\u53CC\u4E0A\u80A2\u5411\u524D\u3001\u80A9\u80DB\u9AA8\u5411\u524D\u5916\u65B9\u79FB\u52A8\u65F6\uFF0C\u4E09\u89D2\u6269\u5927\u3002"],["\u814B\u7A9D\u7684\u56DB\u58C1\u53CA\u4E3B\u8981\u8840\u7BA1\u795E\u7ECF","\u6307\u51FA\u814B\u7A9D\u76844\u4E2A\u58C1\uFF0C\u5E76\u8FA8\u8BA4\u4ECE\u814B\u7A9D\u901A\u8FC7\u7684\u4E3B\u8981\u8840\u7BA1\u548C\u795E\u7ECF\u3002","\u4EE5\u80F8\u5C0F\u808C\u4E3A\u53C2\u7167\u627E\u814B\u52A8\u8109\uFF0C\u7ED3\u5408\u814B\u7A9D\u7684\u6A2A\u65AD\u9762\u9010\u58C1\u6307\u8BA4\u3002\u524D\u58C1\u4E3A\u80F8\u5927\u808C\u3001\u80F8\u5C0F\u808C\u3001\u9501\u9AA8\u4E0B\u808C\u53CA\u9501\u80F8\u7B4B\u819C\u3002\u540E\u58C1\u4E3A\u80A9\u80DB\u9AA8\u3001\u80A9\u80DB\u4E0B\u808C\u3001\u5927\u5706\u808C\u548C\u80CC\u9614\u808C\u3002\u5185\u4FA7\u58C1\u4E3A\u524D\u952F\u808C\u3001\u4E0A4\u808B\u53CA\u808B\u95F4\u808C\u3002\u5916\u4FA7\u58C1\u4E3A\u5599\u80B1\u808C\u3001\u80B1\u4E8C\u5934\u808C\u957F\u77ED\u5934\u53CA\u80B1\u9AA8\u7ED3\u8282\u95F4\u6C9F\u3002\u814B\u9759\u8109\u5728\u814B\u52A8\u8109\u5185\u4FA7\u3002\u80F8\u5C0F\u808C\u540E\u65B9\uFF0C\u81C2\u4E1B\u5916\u4FA7\u675F\u3001\u5185\u4FA7\u675F\u548C\u540E\u675F\u5206\u522B\u4F4D\u4E8E\u814B\u52A8\u8109\u7B2C2\u6BB5\u5916\u4FA7\u3001\u5185\u4FA7\u548C\u540E\u65B9\u3002\u80F8\u957F\u795E\u7ECF\u6CBF\u524D\u952F\u808C\u4E0B\u884C\uFF0C\u80F8\u80CC\u795E\u7ECF\u4F34\u80F8\u80CC\u8840\u7BA1\u8D70\u5411\u80CC\u9614\u808C\u3002"],["\u5C0F\u817F\u524D\u7FA4\u808C\u53CA\u795E\u7ECF\u652F\u914D","\u6307\u8BA4\u5C0F\u817F\u524D\u7FA4\u808C\u7684\u5404\u5757\u808C\u8089\uFF0C\u5E76\u627E\u51FA\u652F\u914D\u8BE5\u808C\u7FA4\u7684\u795E\u7ECF\u3002","\u5148\u627E\u80EB\u9AA8\u524D\u7F18\uFF0C\u4ECE\u5B83\u5916\u4FA7\u5F00\u59CB\u8FA8\u8BA4\u4F38\u808C\uFF0C\u518D\u627E\u6DF1\u9762\u7684\u8840\u7BA1\u795E\u7ECF\u3002\u80EB\u9AA8\u524D\u808C\u7D27\u8D34\u80EB\u9AA8\uFF0C\u8DBE\u957F\u4F38\u808C\u4F4D\u4E8E\u5916\u4FA7\uFF0C\u62C7\u957F\u4F38\u808C\u4F4D\u4E8E\u4E24\u8005\u4E4B\u95F4\u7684\u6DF1\u9762\u3002\u7B2C\u4E09\u8153\u9AA8\u808C\u591A\u5728\u5C0F\u817F\u4E0B\u90E8\u4E0E\u8DBE\u957F\u4F38\u808C\u76F8\u8FDE\u3002\u524D\u7FA4\u56DB\u808C\u5747\u7531\u8153\u6DF1\u795E\u7ECF\u652F\u914D\u3002\u8153\u6DF1\u795E\u7ECF\u4E0E\u80EB\u524D\u8840\u7BA1\u4F34\u884C\uFF0C\u5411\u4E0B\u5230\u8DB3\u80CC\u3002"],["\u8188\u4E0B\u95F4\u9699\u4E2D\u7684\u56DB\u4E2A\u95F4\u9699","\u6307\u51FA\u8188\u4E0B\u95F4\u9699\u4E2D\u7684\u4EFB\u610F4\u4E2A\u95F4\u9699\u3002","\u8188\u4E0B\u95F4\u9699\u4F4D\u4E8E\u8188\u4E0E\u6A2A\u7ED3\u80A0\u53CA\u5176\u7CFB\u819C\u4E4B\u95F4\uFF0C\u4EE5\u809D\u4E3A\u4E2D\u5FC3\u5206\u4E3A\u809D\u4E0A\u548C\u809D\u4E0B\u95F4\u9699\u3002\u53EF\u6307\u8BA4\u53F3\u809D\u4E0A\u95F4\u9699\u3001\u5DE6\u809D\u4E0A\u524D\u95F4\u9699\u3001\u5DE6\u809D\u4E0A\u540E\u95F4\u9699\u3001\u53F3\u809D\u4E0B\u95F4\u9699\u3002\u6309\u6559\u6750\uFF0C\u53F3\u809D\u4E0B\u95F4\u9699\u53C8\u79F0\u809D\u80BE\u9690\u7A9D\u3002\u9570\u72B6\u97E7\u5E26\u5206\u9694\u5DE6\u53F3\u809D\u4E0A\u95F4\u9699\uFF0C\u5DE6\u4FA7\u53C8\u7531\u51A0\u72B6\u97E7\u5E26\u5206\u4E3A\u524D\u3001\u540E\u4E24\u90E8\u3002\u809D\u5706\u97E7\u5E26\u5206\u9694\u5DE6\u53F3\u809D\u4E0B\u95F4\u9699\u3002\u5DE6\u809D\u4E0B\u95F4\u9699\u7531\u80C3\u548C\u5C0F\u7F51\u819C\u5206\u6210\u524D\u3001\u540E\u4E24\u90E8\uFF0C\u540E\u90E8\u4E3A\u7F51\u819C\u56CA\u3002"],["\u81C2\u4E1B\u7684\u4E94\u4E2A\u4E3B\u8981\u7EC8\u652F","\u6307\u51FA\u81C2\u4E1B\u5230\u4E0A\u80A2\u76845\u4E2A\u4E3B\u8981\u5206\u652F\u3002","\u4ECE\u814B\u52A8\u8109\u5468\u56F4\u7684\u81C2\u4E1B\u4E09\u675F\u5411\u8FDC\u7AEF\u8FFD\u8E2A\u4E94\u6761\u7C97\u5927\u795E\u7ECF\u3002\u5916\u4FA7\u675F\u53D1\u51FA\u808C\u76AE\u795E\u7ECF\uFF0C\u7A7F\u5599\u80B1\u808C\u3002\u5185\u4FA7\u675F\u53D1\u51FA\u5C3A\u795E\u7ECF\u3002\u6B63\u4E2D\u795E\u7ECF\u7531\u5916\u4FA7\u675F\u7684\u5916\u4FA7\u6839\u548C\u5185\u4FA7\u675F\u7684\u5185\u4FA7\u6839\u5408\u6210\u3002\u540E\u675F\u53D1\u51FA\u814B\u795E\u7ECF\u548C\u6861\u795E\u7ECF\u3002\u814B\u795E\u7ECF\u7A7F\u56DB\u8FB9\u5B54\uFF0C\u6861\u795E\u7ECF\u8FDB\u5165\u80B1\u9AA8\u808C\u7BA1\u3002"],["\u9888\u524D\u533A\u808C\u4E09\u89D2","\u6307\u8BA4\u9888\u524D\u533A\u808C\u4E09\u89D2\u7684\u5883\u754C\u53CA\u5176\u4E2D\u7684\u4E3B\u8981\u7ED3\u6784\u3002","\u5728\u9888\u524D\u533A\u627E\u820C\u9AA8\u548C\u80A9\u80DB\u820C\u9AA8\u808C\u4E0A\u8179\uFF0C\u6CBF\u9888\u6B63\u4E2D\u7EBF\u5411\u4E0B\u770B\u3002\u5185\u4FA7\u754C\u4E3A\u9888\u6B63\u4E2D\u7EBF\uFF0C\u5916\u4FA7\u754C\u4E3A\u80F8\u9501\u4E73\u7A81\u808C\u524D\u7F18\uFF0C\u5916\u4E0A\u754C\u4E3A\u80A9\u80DB\u820C\u9AA8\u808C\u4E0A\u8179\u3002\u6D45\u90E8\u4E3A\u820C\u9AA8\u4E0B\u808C\u7FA4\uFF0C\u5305\u62EC\u80F8\u9AA8\u820C\u9AA8\u808C\u3001\u80A9\u80DB\u820C\u9AA8\u808C\u3001\u80F8\u9AA8\u7532\u72B6\u808C\u548C\u7532\u72B6\u820C\u9AA8\u808C\u3002\u6DF1\u90E8\u4E3A\u7532\u72B6\u817A\u3001\u7532\u72B6\u65C1\u817A\u3001\u6C14\u7BA1\u9888\u90E8\u53CA\u76F8\u5173\u8840\u7BA1\u548C\u795E\u7ECF\u3002"],["\u8155\u7BA1\u53CA\u5176\u5185\u5BB9","\u6307\u51FA\u8155\u7BA1\u7684\u6784\u6210\u548C\u901A\u8FC7\u7684\u4E3B\u8981\u7ED3\u6784\u3002","\u5728\u8155\u638C\u4FA7\u5148\u8FA8\u8BA4\u5C48\u808C\u652F\u6301\u5E26\uFF0C\u518D\u770B\u652F\u6301\u5E26\u6DF1\u9762\u7684\u7ED3\u6784\u3002\u8155\u9AA8\u6C9F\u548C\u5C48\u808C\u652F\u6301\u5E26\u56F4\u6210\u8155\u7BA1\u3002\u5C48\u808C\u652F\u6301\u5E26\u6861\u4FA7\u9644\u7740\u4E8E\u624B\u821F\u9AA8\u7ED3\u8282\u548C\u5927\u591A\u89D2\u9AA8\u7ED3\u8282\uFF0C\u5C3A\u4FA7\u9644\u7740\u4E8E\u8C4C\u8C46\u9AA8\u548C\u94A9\u9AA8\u94A9\u3002\u7BA1\u5185\u6709\u6B63\u4E2D\u795E\u7ECF\u4E0E9\u6761\u5C48\u808C\u8171\u3002\u62C7\u957F\u5C48\u808C\u81711\u6761\u6709\u72EC\u7ACB\u8171\u9798\uFF0C\u6307\u6D45\u5C48\u808C\u81714\u6761\u4E0E\u6307\u6DF1\u5C48\u808C\u81714\u6761\u5171\u7528\u5C48\u808C\u603B\u8171\u9798\u3002"],["\u5927\u9690\u9759\u8109","\u8BF4\u51FA\u5927\u9690\u9759\u8109\u7684\u8D77\u59CB\u3001\u8D70\u884C\u3001\u4E94\u4E2A\u5C5E\u652F\u548C\u6536\u96C6\u8840\u6DB2\u7684\u8303\u56F4\u3002","\u5927\u9690\u9759\u8109\u8D77\u81EA\u8DB3\u80CC\u9759\u8109\u5F13\u5185\u4FA7\u7AEF\uFF0C\u6CBF\u4E0B\u80A2\u5185\u4FA7\u4E0A\u884C\u3002\u5927\u9690\u9759\u8109\u7ECF\u5185\u8E1D\u524D\u65B9\uFF0C\u6CBF\u5C0F\u817F\u5185\u4FA7\u4E0E\u9690\u795E\u7ECF\u4F34\u884C\uFF0C\u7ECF\u80A1\u9AA8\u5185\u4FA7\u9AC1\u540E\u65B9\u7EA62cm\u5904\u8F6C\u81F3\u5927\u817F\u5185\u4FA7\uFF0C\u4F34\u80A1\u5185\u4FA7\u76AE\u795E\u7ECF\u4E0A\u884C\uFF0C\u5728\u803B\u9AA8\u7ED3\u8282\u5916\u4E0B\u65B9\u7A7F\u9690\u9759\u8109\u88C2\u5B54\uFF0C\u6C47\u5165\u80A1\u9759\u8109\uFF0C\u6C47\u5165\u70B9\u79F0\u9690\u80A1\u70B9\u3002\u6536\u96C6\u4E0B\u80A2\u6D45\u5C42\u9759\u8109\u8840\u3002\u8FD1\u7AEF\u4E94\u5C5E\u652F\u4E3A\u65CB\u9AC2\u6D45\u9759\u8109\u3001\u8179\u58C1\u6D45\u9759\u8109\u3001\u9634\u90E8\u5916\u9759\u8109\u3001\u80A1\u5185\u4FA7\u6D45\u9759\u8109\u3001\u80A1\u5916\u4FA7\u6D45\u9759\u8109\u3002"],["\u9501\u80F8\u7B4B\u819C","\u6307\u51FA\u9501\u80F8\u7B4B\u819C\u7684\u4F4D\u7F6E\u548C\u901A\u8FC7\u5176\u4E2D\u7684\u4E3B\u8981\u7ED3\u6784\u3002","\u5728\u80F8\u5927\u808C\u6DF1\u9762\u627E\u80F8\u5C0F\u808C\u4E0A\u7F18\u3001\u9501\u9AA8\u4E0B\u808C\u548C\u5599\u7A81\u4E4B\u95F4\u7684\u7B4B\u819C\u3002\u9501\u80F8\u7B4B\u819C\u4F4D\u4E8E\u80F8\u5927\u808C\u6DF1\u9762\uFF0C\u5F20\u4E8E\u9501\u9AA8\u4E0B\u808C\u3001\u5599\u7A81\u4E0E\u80F8\u5C0F\u808C\u4E0A\u7F18\u4E4B\u95F4\u3002\u7A7F\u8FC7\u9501\u80F8\u7B4B\u819C\u7684\u7ED3\u6784\u6709\u5934\u9759\u8109\u3001\u80F8\u80A9\u5CF0\u52A8\u8109\u53CA\u9759\u8109\u3001\u80F8\u5916\u4FA7\u795E\u7ECF\u3002\u6559\u6750\u7B2C154\u9875\u8FD8\u5217\u51FA\u80F8\u5185\u4FA7\u795E\u7ECF\u548C\u6DCB\u5DF4\u7BA1\u3002"],["\u5927\u817F\u5185\u6536\u808C\u7FA4\u53CA\u5176\u795E\u7ECF","\u6307\u8BA4\u5927\u817F\u5185\u6536\u808C\u7FA4\u7684\u5404\u5757\u808C\u8089\uFF0C\u5E76\u627E\u51FA\u652F\u914D\u8BE5\u808C\u7FA4\u7684\u795E\u7ECF\u3002","\u80A1\u5185\u4FA7\u533A\u5148\u627E\u957F\u6536\u808C\u548C\u6700\u5185\u4FA7\u7684\u80A1\u8584\u808C\uFF0C\u518D\u9010\u5C42\u6DF1\u5165\u3002\u6D45\u5C42\u7531\u5916\u5411\u5185\u4E3A\u803B\u9AA8\u808C\u3001\u957F\u6536\u808C\u3001\u80A1\u8584\u808C\u3002\u4E2D\u5C42\u4E3A\u77ED\u6536\u808C\uFF0C\u6DF1\u5C42\u4E3A\u5927\u6536\u808C\u3002\u957F\u6536\u808C\u3001\u77ED\u6536\u808C\u3001\u80A1\u8584\u808C\u4E3B\u8981\u7531\u95ED\u5B54\u795E\u7ECF\u524D\u652F\u652F\u914D\u3002\u5927\u6536\u808C\u7684\u6536\u808C\u90E8\u7531\u95ED\u5B54\u795E\u7ECF\u540E\u652F\u652F\u914D\uFF0C\u5750\u9AA8\u90E8\u7531\u5750\u9AA8\u795E\u7ECF\u7684\u80EB\u795E\u7ECF\u6210\u5206\u652F\u914D\u3002\u803B\u9AA8\u808C\u4EE5\u80A1\u795E\u7ECF\u652F\u914D\u4E3A\u4E3B\uFF0C\u6559\u6750\u88681-1\u8FD8\u5217\u51FA\u95ED\u5B54\u795E\u7ECF\u3002"],["\u8098\u7A9D","\u6307\u51FA\u8098\u7A9D\u7684\u5883\u754C\uFF0C\u5E76\u8FA8\u8BA4\u5176\u4E2D\u901A\u8FC7\u7684\u4E3B\u8981\u7ED3\u6784\u53CA\u5176\u4F4D\u7F6E\u5173\u7CFB\u3002","\u8098\u524D\u533A\u5148\u5B9A\u80B1\u9AA8\u5185\u3001\u5916\u4E0A\u9AC1\uFF0C\u627E\u80B1\u4E8C\u5934\u808C\u8171\u4F5C\u4E3A\u4E2D\u592E\u6807\u5FD7\u3002\u4E0A\u754C\u4E3A\u5185\u3001\u5916\u4E0A\u9AC1\u8FDE\u7EBF\uFF0C\u5916\u4E0B\u754C\u4E3A\u80B1\u6861\u808C\uFF0C\u5185\u4E0B\u754C\u4E3A\u65CB\u524D\u5706\u808C\u3002\u9876\u4E3A\u76AE\u80A4\u3001\u6D45\u7B4B\u819C\u3001\u6DF1\u7B4B\u819C\u53CA\u80B1\u4E8C\u5934\u808C\u8171\u819C\uFF0C\u5E95\u4E3A\u80B1\u808C\u3001\u65CB\u540E\u808C\u548C\u8098\u5173\u8282\u56CA\u3002\u7531\u5916\u5411\u5185\u4E3A\u6861\u795E\u7ECF\u3001\u80B1\u4E8C\u5934\u808C\u8171\u3001\u80B1\u52A8\u8109\u53CA\u4E24\u6761\u80B1\u9759\u8109\u3001\u6B63\u4E2D\u795E\u7ECF\u3002\u80B1\u52A8\u8109\u7EA6\u5728\u6861\u9AA8\u9888\u5E73\u9762\u5206\u4E3A\u6861\u3001\u5C3A\u52A8\u8109\uFF0C\u5206\u53C9\u9644\u8FD1\u6709\u8098\u6DF1\u6DCB\u5DF4\u7ED3\u3002"],["\u80A1\u4E09\u89D2","\u6307\u51FA\u80A1\u4E09\u89D2\u7684\u5883\u754C\uFF0C\u8FA8\u8BA4\u5176\u4E2D\u7684\u5927\u8840\u7BA1\u3001\u795E\u7ECF\u53CA\u5176\u4F4D\u7F6E\u5173\u7CFB\u3002","\u80A1\u524D\u533A\u4E0A\u90E8\uFF0C\u5728\u8179\u80A1\u6C9F\u97E7\u5E26\u4E0B\u65B9\u627E\u5012\u4E09\u89D2\u3002\u4E0A\u754C\u4E3A\u8179\u80A1\u6C9F\u97E7\u5E26\uFF0C\u5916\u4E0B\u754C\u4E3A\u7F1D\u5320\u808C\u5185\u4FA7\u7F18\uFF0C\u5185\u4E0B\u754C\u4E3A\u957F\u6536\u808C\u5185\u4FA7\u7F18\u3002\u9876\u4E3A\u9614\u7B4B\u819C\uFF0C\u5E95\u4E3A\u9AC2\u8170\u808C\u3001\u803B\u9AA8\u808C\u3001\u957F\u6536\u808C\u53CA\u5176\u7B4B\u819C\u3002\u4E0A\u754C\u9644\u8FD1\u7531\u5916\u5411\u5185\u4E3A\u80A1\u795E\u7ECF\u3001\u80A1\u52A8\u8109\u3001\u80A1\u9759\u8109\u3001\u80A1\u7BA1\u3002\u80A1\u9798\u5305\u88F9\u540E\u4E09\u8005\uFF0C\u80A1\u795E\u7ECF\u5728\u9798\u5916\u3002\u80A1\u7BA1\u5185\u6709\u758F\u677E\u7ED3\u7F14\u7EC4\u7EC7\u3001\u8102\u80AA\u3001\u6DCB\u5DF4\u7BA1\u548C\u6DF1\u6DCB\u5DF4\u7ED3\u3002"],["\u6536\u808C\u7BA1","\u6307\u51FA\u6536\u808C\u7BA1\u7684\u6784\u6210\uFF0C\u5E76\u8FA8\u8BA4\u5176\u4E2D\u901A\u8FC7\u7684\u4E3B\u8981\u7ED3\u6784\u3002","\u6536\u808C\u7BA1\u4F4D\u4E8E\u80A1\u4E2D1/3\u524D\u5185\u4FA7\uFF0C\u7F1D\u5320\u808C\u6DF1\u9762\u3002\u4E0A\u53E3\u63A5\u80A1\u4E09\u89D2\u5C16\uFF0C\u4E0B\u53E3\u4E3A\u6536\u808C\u8171\u88C2\u5B54\u3002\u524D\u58C1\u4E3A\u6536\u808C\u8171\u677F\uFF0C\u6D45\u9762\u8986\u4EE5\u7F1D\u5320\u808C\u3002\u5916\u4FA7\u58C1\u4E3A\u80A1\u5185\u4FA7\u808C\uFF0C\u540E\u5185\u4FA7\u58C1\u4E3A\u957F\u6536\u808C\u548C\u5927\u6536\u808C\u3002\u4E0A\u53E3\u901A\u80A1\u4E09\u89D2\uFF0C\u4E0B\u53E3\u901A\u8158\u7A9D\u3002\u6309\u6559\u6750\uFF0C\u524D\u65B9\u4E3A\u80A1\u795E\u7ECF\u7684\u80A1\u5185\u4FA7\u808C\u652F\u548C\u9690\u795E\u7ECF\uFF0C\u4E2D\u95F4\u4E3A\u80A1\u52A8\u8109\uFF0C\u540E\u65B9\u4E3A\u80A1\u9759\u8109\u3001\u6DCB\u5DF4\u7BA1\u548C\u758F\u677E\u7ED3\u7F14\u7EC4\u7EC7\u3002\u80A1\u52A8\u8109\u5728\u7BA1\u4E0B\u6BB5\u53D1\u51FA\u819D\u964D\u52A8\u8109\u3002"],["\u8179\u80A1\u6C9F\u4E09\u89D2\u4E0E\u76F4\u759D\u3001\u659C\u759D","\u6307\u51FA\u8179\u80A1\u6C9F\u4E09\u89D2\u7684\u5883\u754C\uFF0C\u627E\u51FA\u53EF\u5728\u672F\u4E2D\u7528\u4EE5\u7504\u522B\u659C\u759D\u548C\u76F4\u759D\u7684\u8840\u7BA1\u3002","\u4ECE\u8179\u524D\u58C1\u5185\u9762\u627E\u8179\u58C1\u4E0B\u8840\u7BA1\u5F62\u6210\u7684\u8179\u819C\u5916\u4FA7\u895E\u3002\u8179\u80A1\u6C9F\u4E09\u89D2\u5916\u4FA7\u754C\u4E3A\u8179\u58C1\u4E0B\u52A8\u8109\uFF0C\u5185\u4FA7\u754C\u4E3A\u8179\u76F4\u808C\u5916\u7F18\uFF0C\u4E0B\u754C\u4E3A\u8179\u80A1\u6C9F\u97E7\u5E26\u5185\u4FA7\u534A\u3002\u9274\u522B\u8840\u7BA1\u4E3A\u8179\u58C1\u4E0B\u52A8\u8109\u3002\u659C\u759D\u7684\u759D\u56CA\u9888\u5728\u52A8\u8109\u5916\u4FA7\uFF0C\u759D\u56CA\u7ECF\u8179\u80A1\u6C9F\u7BA1\u6DF1\u73AF\u8FDB\u5165\u7BA1\u5185\u3002\u76F4\u759D\u7684\u759D\u56CA\u9888\u5728\u52A8\u8109\u5185\u4FA7\uFF0C\u759D\u56CA\u7ECF\u8179\u80A1\u6C9F\u4E09\u89D2\u5411\u524D\u7A81\u51FA\u3002"],["\u8179\u819C\u5185\u4F4D\u5668\u5B98","\u6307\u8BA4\u4EFB\u610F5\u4E2A\u8179\u819C\u5185\u4F4D\u5668\u5B98\u3002","\u5148\u627E\u5230\u80C3\u548C\u6A2A\u7ED3\u80A0\uFF0C\u518D\u770B\u5DE6\u4E0A\u8179\u7684\u813E\u53CA\u6A2A\u7ED3\u80A0\u4E0B\u65B9\u7684\u80A0\u88A2\u3002\u53EF\u6307\u8BA4\u80C3\u3001\u813E\u3001\u7A7A\u80A0\u3001\u56DE\u80A0\u3001\u6A2A\u7ED3\u80A0\u3002\u8179\u819C\u5185\u4F4D\u5668\u5B98\u5404\u9762\u88AB\u810F\u8179\u819C\u8986\u76D6\uFF0C\u5E38\u6709\u7CFB\u819C\u6216\u97E7\u5E26\u4E0E\u5468\u56F4\u76F8\u8FDE\u3002\u80C3\u5728\u809D\u5DE6\u53F6\u4E0B\u65B9\uFF0C\u813E\u4F4D\u4E8E\u80C3\u7684\u5DE6\u540E\u65B9\u3002\u6A2A\u7ED3\u80A0\u6A2A\u884C\u4E8E\u80C3\u4E0B\u65B9\uFF0C\u501F\u6A2A\u7ED3\u80A0\u7CFB\u819C\u8FDE\u4E8E\u8179\u540E\u58C1\u3002\u7A7A\u80A0\u591A\u5728\u5DE6\u4E0A\uFF0C\u56DE\u80A0\u591A\u5728\u53F3\u4E0B\uFF0C\u56DE\u80A0\u672B\u7AEF\u63A5\u76F2\u80A0\u3002"],["\u9888\u90E8\u6C14\u7BA1\u7684\u6BD7\u90BB\u4E0E\u5207\u5F00\u5C42\u6B21","\u6307\u51FA\u6C14\u7BA1\u7684\u4F4D\u7F6E\u3001\u6BD7\u90BB\u53CA\u6C14\u7BA1\u5207\u5F00\u672F\u65F6\u9700\u7ECF\u8FC7\u7684\u5C42\u6B21\u3002","\u6C14\u7BA1\u4F4D\u4E8E\u9888\u524D\u6B63\u4E2D\uFF0C\u5411\u4E0B\u8FDB\u5165\u80F8\u8154\u3002\u6CBF\u73AF\u72B6\u8F6F\u9AA8\u4E0B\u7F18\u8FA8\u8BA4\u6C14\u7BA1\u73AF\u3002\u9888\u6BB5\u4E0A\u63A5\u73AF\u72B6\u8F6F\u9AA8\uFF0C\u5E73\u7B2C6\u9888\u690E\u4E0B\u7F18\uFF0C\u4E0B\u81F3\u80F8\u9AA8\u9888\u9759\u8109\u5207\u8FF9\u3002\u7532\u72B6\u817A\u5CE1\u5728\u524D\u65B9\uFF0C\u901A\u5E38\u8DE8\u7B2C2\u20134\u6C14\u7BA1\u73AF\u3002\u4E24\u4FA7\u4E3A\u7532\u72B6\u817A\u4FA7\u53F6\uFF0C\u540E\u4E3A\u98DF\u7BA1\uFF0C\u6C14\u7BA1\u98DF\u7BA1\u65C1\u6C9F\u5185\u6709\u5589\u8FD4\u795E\u7ECF\uFF0C\u53F3\u4FA7\u5E38\u504F\u524D\u3002\u540E\u5916\u4FA7\u4E3A\u9888\u52A8\u8109\u9798\u548C\u9888\u4EA4\u611F\u5E72\u3002\u6B63\u4E2D\u5207\u5F00\u7531\u6D45\u5165\u6DF1\u4F9D\u6B21\u4E3A\u76AE\u80A4\u3001\u9888\u6D45\u7B4B\u819C\u3001\u9888\u7B4B\u819C\u6D45\u5C42\u3001\u820C\u9AA8\u4E0B\u808C\u7FA4\u3001\u6C14\u7BA1\u524D\u7B4B\u819C\u3001\u6C14\u7BA1\u524D\u95F4\u9699\u3001\u6C14\u7BA1\u58C1\u3002\u4F4E\u4F4D\u53EF\u9047\u80F8\u9AA8\u4E0A\u95F4\u9699\u548C\u9888\u9759\u8109\u5F13\u3002\u6C14\u7BA1\u524D\u95F4\u9699\u5185\u6709\u7532\u72B6\u817A\u4E0B\u9759\u8109\u3001\u7532\u72B6\u817A\u5947\u9759\u8109\u4E1B\uFF0C\u90E8\u5206\u4EBA\u6709\u7532\u72B6\u817A\u6700\u4E0B\u52A8\u8109\u3002"],["\u988F\u4E0B\u4E09\u89D2","\u6307\u51FA\u988F\u4E0B\u4E09\u89D2\u7684\u5883\u754C\u548C\u4E3B\u8981\u5185\u5BB9\u3002","\u4E0B\u988C\u9AA8\u4E0B\u65B9\u6B63\u4E2D\uFF0C\u627E\u4E24\u4FA7\u4E8C\u8179\u808C\u524D\u8179\u548C\u820C\u9AA8\u4F53\u3002\u4E24\u4FA7\u754C\u4E3A\u5DE6\u3001\u53F3\u4E8C\u8179\u808C\u524D\u8179\uFF0C\u4E0B\u754C\u4E3A\u820C\u9AA8\u4F53\u3002\u6D45\u9762\u6709\u76AE\u80A4\u3001\u6D45\u7B4B\u819C\u53CA\u9888\u7B4B\u819C\u6D45\u5C42\uFF0C\u5E95\u4E3A\u4E0B\u988C\u820C\u9AA8\u808C\u53CA\u5176\u7B4B\u819C\u3002\u4E3B\u8981\u5185\u5BB9\u4E3A\u988F\u4E0B\u6DCB\u5DF4\u7ED3\uFF0C\u901A\u5E38\u67091\u20133\u4E2A\uFF0C\u4F4D\u4E8E\u4E0B\u988C\u820C\u9AA8\u808C\u6D45\u9762\u3002"],["\u80F8\u5BFC\u7BA1\u7684\u8D77\u6B62\u4E0E\u884C\u7A0B","\u627E\u51FA\u80F8\u5BFC\u7BA1\uFF0C\u6307\u51FA\u5176\u8D77\u6E90\u548C\u672B\u7AEF\u6C47\u5165\u5904\u3002","\u4ECE\u5DE6\u9759\u8109\u89D2\u56DE\u6EAF\u7EC6\u7BA1\uFF0C\u5728\u80F8\u4E3B\u52A8\u8109\u4E0E\u5947\u9759\u8109\u4E4B\u95F4\u5BFB\u627E\u80F8\u5BFC\u7BA1\u3002\u80F8\u5BFC\u7BA1\u901A\u5E38\u8D77\u81EA\u4E73\u7CDC\u6C60\uFF0C\u4F4D\u4E8E\u7B2C1\u8170\u690E\u4F53\u524D\u65B9\u3001\u8179\u4E3B\u52A8\u8109\u53F3\u540E\u65B9\uFF0C\u6C47\u96C6\u5DE6\u3001\u53F3\u8170\u5E72\u53CA\u80A0\u5E72\u3002\u7ECF\u8188\u4E3B\u52A8\u8109\u88C2\u5B54\u5165\u80F8\u8154\u3002\u80F8\u6BB5\u5728\u98DF\u7BA1\u540E\u3001\u80F8\u4E3B\u52A8\u8109\u4E0E\u5947\u9759\u8109\u4E4B\u95F4\u4E0A\u884C\uFF0C\u7EA6\u7B2C4\u20135\u80F8\u690E\u5E73\u9762\u8F6C\u5411\u5DE6\u4FA7\uFF0C\u7ECF\u4E3B\u52A8\u8109\u5F13\u540E\u65B9\u3001\u98DF\u7BA1\u5DE6\u4FA7\u4E0A\u884C\uFF0C\u672B\u7AEF\u901A\u5E38\u6CE8\u5165\u5DE6\u9759\u8109\u89D2\uFF0C\u5373\u5DE6\u9888\u5185\u9759\u8109\u4E0E\u5DE6\u9501\u9AA8\u4E0B\u9759\u8109\u6C47\u5408\u5904\u3002"],["\u5DE6\u80BA\u6839\u53CA\u80BA\u95E8\u65AD\u9762","\u6307\u8BA4\u5DE6\u80BA\u6839\u7684\u6784\u6210\uFF0C\u5E76\u5728\u80BA\u6839\u65AD\u9762\u4E0A\u8FA8\u8BA4\u5176\u4E2D\u7684\u4E3B\u8981\u7ED3\u6784\u3002","\u5DE6\u80BA\u7EB5\u9694\u9762\u6709\u5FC3\u5207\u8FF9\u548C\u80BA\u5C0F\u820C\u3002\u627E\u80BA\u95E8\uFF0C\u8FA8\u8BA4\u652F\u6C14\u7BA1\u8F6F\u9AA8\u548C\u8840\u7BA1\u65AD\u7AEF\u3002\u80BA\u6839\u7531\u4E3B\u652F\u6C14\u7BA1\u3001\u80BA\u52A8\u8109\u3001\u80BA\u9759\u8109\u3001\u652F\u6C14\u7BA1\u52A8\u9759\u8109\u3001\u80BA\u4E1B\u795E\u7ECF\u3001\u6DCB\u5DF4\u7ED3\u548C\u6DCB\u5DF4\u7BA1\u7EC4\u6210\u3002\u5404\u7ED3\u6784\u7531\u758F\u677E\u7ED3\u7F14\u7EC4\u7EC7\u8FDE\u63A5\uFF0C\u5916\u6709\u80F8\u819C\u5305\u7ED5\u3002\u7531\u524D\u5411\u540E\u4E3A\u80BA\u9759\u8109\u3001\u80BA\u52A8\u8109\u3001\u652F\u6C14\u7BA1\u3002\u5DE6\u80BA\u6839\u81EA\u4E0A\u800C\u4E0B\u4E3A\u80BA\u52A8\u8109\u3001\u652F\u6C14\u7BA1\u3001\u80BA\u4E0A\u9759\u8109\u3001\u80BA\u4E0B\u9759\u8109\u3002\u524D\u6709\u5DE6\u8188\u795E\u7ECF\u548C\u5FC3\u5305\u8188\u8840\u7BA1\uFF0C\u540E\u6709\u5DE6\u8FF7\u8D70\u795E\u7ECF\u548C\u80F8\u4E3B\u52A8\u8109\uFF0C\u4E0A\u6709\u4E3B\u52A8\u8109\u5F13\uFF0C\u4E0B\u6709\u80BA\u97E7\u5E26\u3002"],["\u5C3A\u795E\u7ECF\u53CA\u5176\u4E0E\u5C3A\u52A8\u8109\u7684\u5173\u7CFB","\u6307\u51FA\u5C3A\u795E\u7ECF\u53CA\u5176\u652F\u914D\u7684\u524D\u81C2\u808C\u8089\uFF0C\u6307\u51FA\u5C3A\u795E\u7ECF\u4E0E\u5C3A\u52A8\u8109\u7684\u4F34\u884C\u5173\u7CFB\u3002","\u4ECE\u80B1\u9AA8\u5185\u4E0A\u9AC1\u540E\u65B9\u7684\u5C3A\u795E\u7ECF\u6C9F\u5411\u4E0B\u8FFD\u8E2A\uFF0C\u5C3A\u795E\u7ECF\u7A7F\u5C3A\u4FA7\u8155\u5C48\u808C\u4E24\u5934\u4E4B\u95F4\u8FDB\u5165\u524D\u81C2\u3002\u5C3A\u795E\u7ECF\u652F\u914D\u5C3A\u4FA7\u8155\u5C48\u808C\u548C\u6307\u6DF1\u5C48\u808C\u5C3A\u4FA7\u534A\uFF0C\u540E\u8005\u4E3B\u8981\u5C48\u73AF\u6307\u548C\u5C0F\u6307\u7684\u8FDC\u4FA7\u6307\u95F4\u5173\u8282\u3002\u524D\u81C2\u4E0A\u534A\u90E8\uFF0C\u5C3A\u795E\u7ECF\u88AB\u5C3A\u4FA7\u8155\u5C48\u808C\u906E\u76D6\uFF0C\u4E0E\u5C3A\u52A8\u8109\u76F8\u8DDD\u8F83\u8FDC\u3002\u4E0B\u534A\u90E8\u5728\u5C3A\u4FA7\u8155\u5C48\u808C\u6861\u4FA7\u4E0E\u5C3A\u52A8\u8109\u53CA\u4E24\u6761\u5C3A\u9759\u8109\u4F34\u884C\uFF0C\u795E\u7ECF\u5728\u52A8\u8109\u5C3A\u4FA7\u3002"],["\u8E1D\u7BA1\u53CA\u5176\u5185\u5BB9","\u6307\u8BA4\u8E1D\u7BA1\u7684\u6784\u6210\u548C\u901A\u8FC7\u5176\u4E2D\u7684\u4E3B\u8981\u7ED3\u6784\u3002","\u5728\u5185\u8E1D\u540E\u4E0B\u65B9\u627E\u4ECE\u5185\u8E1D\u5230\u8DDF\u9AA8\u5185\u4FA7\u9762\u7684\u5C48\u808C\u652F\u6301\u5E26\u3002\u8E1D\u7BA1\u7531\u5C48\u808C\u652F\u6301\u5E26\uFF08\u5206\u88C2\u97E7\u5E26\uFF09\u3001\u5185\u8E1D\u4E0E\u8DDF\u9AA8\u5185\u4FA7\u9762\u56F4\u6210\u3002\u652F\u6301\u5E26\u5411\u6DF1\u9762\u53D1\u51FA3\u4E2A\u7EA4\u7EF4\u9694\uFF0C\u5206\u62104\u4E2A\u901A\u9053\u3002\u4ECE\u524D\u5411\u540E\u4E3A\u2460\u80EB\u9AA8\u540E\u808C\u8171\u53CA\u8171\u9798\uFF0C\u2461\u8DBE\u957F\u5C48\u808C\u8171\u53CA\u8171\u9798\uFF0C\u2462\u80EB\u540E\u52A8\u8109\u3001\u9759\u8109\u53CA\u80EB\u795E\u7ECF\uFF0C\u2463\u62C7\u957F\u5C48\u808C\u8171\u53CA\u8171\u9798\u3002"],["\u9611\u5C3E\u5207\u53E3\u7684\u8179\u58C1\u5C42\u6B21","\u6307\u8BA4\u9611\u5C3E\u5207\u53E3\u5904\u8179\u58C1\u7684\u5C42\u6B21\u7ED3\u6784\u3002","\u9611\u5C3E\u5207\u53E3\u53C8\u79F0\u9EA6\u6C0F\u5207\u53E3\uFF0C\u4F4D\u4E8E\u53F3\u9AC2\u524D\u4E0A\u68D8\u81F3\u8110\u8FDE\u7EBF\u7684\u4E2D\u3001\u59161/3\u4EA4\u754C\u5904\u3002\u5207\u53E3\u4E0E\u8FDE\u7EBF\u5782\u76F4\uFF0C\u957F\u5EA6\u76841/3\u5728\u8FDE\u7EBF\u4E0A\u65B9\uFF0C2/3\u5728\u4E0B\u65B9\u3002\u7531\u6D45\u5165\u6DF1\u4E3A\u76AE\u80A4\u3001\u6D45\u7B4B\u819C\uFF08\u8102\u80AA\u5C42\u548C\u819C\u6027\u5C42\uFF09\u3001\u8179\u5916\u659C\u808C\u8171\u819C\u3001\u8179\u5185\u659C\u808C\u3001\u8179\u6A2A\u808C\u3001\u8179\u6A2A\u7B4B\u819C\u3001\u8179\u819C\u5916\u7B4B\u819C\u548C\u58C1\u8179\u819C\u3002\u6DF1\u5C42\u808C\u8089\u6CBF\u7EA4\u7EF4\u65B9\u5411\u5206\u5F00\u3002"],["\u7F51\u819C\u5B54\u7684\u56DB\u58C1","\u6307\u51FA\u7F51\u819C\u5B54\u76844\u4E2A\u58C1\u3002","\u627E\u5C0F\u7F51\u819C\u53F3\u6E38\u79BB\u7F18\uFF0C\u6CBF\u809D\u5341\u4E8C\u6307\u80A0\u97E7\u5E26\u540E\u65B9\u5BFB\u627E\u7F51\u819C\u5B54\u3002\u524D\u58C1\u4E3A\u809D\u5341\u4E8C\u6307\u80A0\u97E7\u5E26\uFF0C\u540E\u58C1\u4E3A\u8986\u76D6\u4E0B\u8154\u9759\u8109\u524D\u9762\u7684\u8179\u819C\uFF0C\u4E0A\u58C1\u4E3A\u809D\u5C3E\u72B6\u53F6\uFF0C\u4E0B\u58C1\u4E3A\u5341\u4E8C\u6307\u80A0\u4E0A\u90E8\u3002\u7F51\u819C\u5B54\u8FDE\u901A\u5927\u8179\u819C\u8154\u4E0E\u7F51\u819C\u56CA\u3002\u809D\u5341\u4E8C\u6307\u80A0\u97E7\u5E26\u5185\uFF0C\u80C6\u603B\u7BA1\u5728\u53F3\u524D\u3001\u809D\u56FA\u6709\u52A8\u8109\u5728\u5DE6\u524D\u3001\u809D\u95E8\u9759\u8109\u5728\u540E\u3002"],["\u81C2\u4E2D\u90E8\u81F3\u524D\u81C2\u4E2D\u90E8\u7684\u6D45\u9759\u8109\u4E0E\u76AE\u795E\u7ECF","\u6307\u51FA\u524D\u81C2\u4E2D\u90E8\u81F3\u81C2\u4E2D\u90E8\u8FD9\u4E00\u6BB5\u7684\u6D45\u9759\u8109\u53CA\u76AE\u795E\u7ECF\u3002","\u4ECE\u8098\u524D\u6D45\u9759\u8109\u7684\u4EA4\u901A\u652F\u5411\u4E0A\u3001\u4E0B\u8FFD\u8E2A\uFF0C\u518D\u770B\u90BB\u8FD1\u7684\u7EC6\u5C0F\u76AE\u795E\u7ECF\u3002\u5934\u9759\u8109\u5728\u5916\u4FA7\uFF0C\u8D35\u8981\u9759\u8109\u5728\u5185\u4FA7\uFF0C\u8098\u6B63\u4E2D\u9759\u8109\u901A\u5E38\u659C\u8FDE\u4E24\u8005\u3002\u524D\u81C2\u6B63\u4E2D\u9759\u8109\u53EF\u5206\u6210\u5934\u6B63\u4E2D\u9759\u8109\u548C\u8D35\u8981\u6B63\u4E2D\u9759\u8109\uFF0C\u5448Y\u5F62\u6C47\u5165\u5934\u9759\u8109\u548C\u8D35\u8981\u9759\u8109\u3002\u81C2\u5185\u4FA7\u627E\u81C2\u5185\u4FA7\u76AE\u795E\u7ECF\uFF0C\u81C2\u540E\u9762\u627E\u81C2\u540E\u76AE\u795E\u7ECF\u3002\u8098\u90E8\u5411\u4E0B\u53EF\u89C1\u524D\u81C2\u5185\u4FA7\u3001\u5916\u4FA7\u548C\u540E\u76AE\u795E\u7ECF\u3002\u81C2\u5916\u4FA7\u4E0A\u76AE\u795E\u7ECF\u4E3B\u8981\u5206\u5E03\u4E8E\u81C2\u5916\u4FA7\u4E0A\u90E8\u3002"],["\u9888\u52A8\u8109\u9798\u5185\u7684\u4E3B\u8981\u7ED3\u6784","\u6307\u51FA\u9888\u52A8\u8109\u9798\u5185\u7684\u4E3B\u8981\u7ED3\u6784\u53CA\u5176\u4F4D\u7F6E\u5173\u7CFB\u3002","\u4EE5\u9888\u603B\u52A8\u8109\u548C\u9888\u5185\u9759\u8109\u4E3A\u6807\u5FD7\uFF0C\u4ECE\u9888\u52A8\u8109\u9798\u5185\u627E\u8FF7\u8D70\u795E\u7ECF\u3002\u9888\u52A8\u8109\u9798\u5185\u4E3B\u8981\u6709\u9888\u603B\u52A8\u8109\u6216\u9888\u5185\u52A8\u8109\u3001\u9888\u5185\u9759\u8109\u548C\u8FF7\u8D70\u795E\u7ECF\u3002\u52A8\u8109\u5728\u5185\u4FA7\uFF0C\u9759\u8109\u5728\u5916\u4FA7\uFF0C\u8FF7\u8D70\u795E\u7ECF\u5728\u4E24\u8005\u4E4B\u95F4\u7684\u540E\u65B9\u3002\u9888\u6DF1\u6DCB\u5DF4\u7ED3\u6CBF\u9888\u5185\u9759\u8109\u6392\u5217\u3002\u9798\u5185\u6709\u7EB5\u884C\u7EA4\u7EF4\u9694\u5206\u9694\u5404\u7ED3\u6784\uFF0C\u9888\u4EA4\u611F\u5E72\u5728\u9798\u540E\u65B9\u3002"],["\u5FC3\u5305\u6A2A\u7AA6\u4E0E\u5FC3\u5305\u659C\u7AA6","\u6307\u51FA\u5FC3\u5305\u6A2A\u7AA6\u548C\u5FC3\u5305\u659C\u7AA6\u7684\u4F4D\u7F6E\u548C\u5883\u754C\u3002","\u5728\u79FB\u53BB\u5FC3\u810F\u7684\u5FC3\u5305\u8154\u5185\uFF0C\u5148\u627E\u52A8\u8109\u5E72\u65AD\u7AEF\uFF0C\u518D\u627E\u80BA\u9759\u8109\u53E3\u3002\u5FC3\u5305\u6A2A\u7AA6\u4F4D\u4E8E\u5347\u4E3B\u52A8\u8109\u3001\u80BA\u52A8\u8109\u5E72\u7684\u540E\u65B9\uFF0C\u5DE6\u5FC3\u623F\u3001\u4E0A\u8154\u9759\u8109\u7684\u524D\u65B9\uFF0C\u5411\u4E24\u4FA7\u4E0E\u5FC3\u5305\u8154\u76F8\u901A\u3002\u5FC3\u5305\u659C\u7AA6\u4F4D\u4E8E\u5DE6\u5FC3\u623F\u540E\u58C1\u548C\u5FC3\u5305\u540E\u58C1\u4E4B\u95F4\u3002\u53F3\u754C\u4E3A\u53F3\u80BA\u9759\u8109\u53CA\u4E0B\u8154\u9759\u8109\uFF0C\u5DE6\u754C\u4E3A\u5DE6\u80BA\u9759\u8109\uFF0C\u4E0A\u7AEF\u4E3A\u76F2\u7AEF\uFF0C\u4E0B\u65B9\u901A\u5FC3\u5305\u8154\u3002"],["\u7ECF\u8179\u76F4\u808C\u5207\u53E3\u7684\u8179\u58C1\u5C42\u6B21","\u6307\u8BA4\u7ECF\u8179\u76F4\u808C\u5207\u53E3\u5904\u8179\u58C1\u7684\u5C42\u6B21\u7ED3\u6784\u3002","\u627E\u767D\u7EBF\u65C1\u7684\u8179\u76F4\u808C\uFF0C\u5728\u808C\u8179\u5185\u4FA71/3\u5904\u7EB5\u884C\u5206\u79BB\u808C\u7EA4\u7EF4\u3002\u7531\u6D45\u5165\u6DF1\u4E3A\u76AE\u80A4\u3001\u6D45\u7B4B\u819C\u3001\u8179\u76F4\u808C\u9798\u524D\u5C42\u3001\u8179\u76F4\u808C\u3001\u8179\u76F4\u808C\u9798\u540E\u5C42\u3001\u8179\u6A2A\u7B4B\u819C\u3001\u8179\u819C\u5916\u7B4B\u819C\u3001\u58C1\u8179\u819C\u3002\u5F13\u72B6\u7EBF\u4EE5\u4E0B\u65E0\u9798\u540E\u5C42\u3002\u808B\u7F18\u4EE5\u4E0B\u81F3\u5F13\u72B6\u7EBF\u4E4B\u95F4\uFF0C\u9798\u524D\u5C42\u7531\u8179\u5916\u659C\u808C\u8171\u819C\u548C\u8179\u5185\u659C\u808C\u8171\u819C\u524D\u5C42\u6784\u6210\uFF0C\u540E\u5C42\u7531\u8179\u5185\u659C\u808C\u8171\u819C\u540E\u5C42\u548C\u8179\u6A2A\u808C\u8171\u819C\u6784\u6210\u3002\u5F13\u72B6\u7EBF\u4E0B\u4E09\u5C42\u8171\u819C\u5747\u5728\u8179\u76F4\u808C\u524D\u65B9\u3002"],["\u5DE6\u3001\u53F3\u5589\u8FD4\u795E\u7ECF","\u627E\u51FA\u5DE6\u3001\u53F3\u5589\u8FD4\u795E\u7ECF\uFF0C\u5E76\u6307\u51FA\u5176\u5728\u884C\u7A0B\u4E0A\u7684\u5F02\u540C\u3002","\u4E24\u4FA7\u5589\u8FD4\u795E\u7ECF\u5747\u8D77\u81EA\u8FF7\u8D70\u795E\u7ECF\uFF0C\u7ED5\u8FC7\u52A8\u8109\u540E\u6298\u8FD4\u4E0A\u884C\uFF0C\u6CBF\u6C14\u7BA1\u4E0E\u98DF\u7BA1\u4E4B\u95F4\u7684\u6C9F\u5165\u5589\u3002\u5DE6\u5589\u8FD4\u795E\u7ECF\u7ED5\u4E3B\u52A8\u8109\u5F13\uFF0C\u4F4D\u7F6E\u6DF1\u3001\u884C\u7A0B\u957F\uFF0C\u591A\u5728\u6C14\u7BA1\u98DF\u7BA1\u65C1\u6C9F\u5185\u4E0A\u884C\uFF0C\u5E38\u4ECE\u7532\u72B6\u817A\u4E0B\u52A8\u8109\u540E\u65B9\u4EA4\u53C9\u3002\u53F3\u5589\u8FD4\u795E\u7ECF\u7ED5\u53F3\u9501\u9AA8\u4E0B\u52A8\u8109\u8D77\u59CB\u90E8\uFF0C\u504F\u5916\u3001\u504F\u6D45\uFF0C\u884C\u7A0B\u8F83\u77ED\uFF0C\u5E38\u7ECF\u7532\u72B6\u817A\u4E0B\u52A8\u8109\u524D\u65B9\u6216\u5206\u652F\u95F4\u4E0A\u884C\u3002\u4E24\u4FA7\u5747\u7ECF\u54BD\u4E0B\u7F29\u808C\u4E0B\u7F18\u3001\u73AF\u7532\u5173\u8282\u540E\u65B9\u5165\u5589\uFF0C\u7EED\u4E3A\u5589\u4E0B\u795E\u7ECF\u3002"],["\u659C\u89D2\u808C\u95F4\u9699","\u6307\u51FA\u659C\u89D2\u808C\u95F4\u9699\u53CA\u5176\u6784\u6210\uFF0C\u8FA8\u8BA4\u5176\u4E2D\u5927\u7684\u8840\u7BA1\u3001\u795E\u7ECF\u53CA\u5176\u4F4D\u7F6E\u5173\u7CFB\u3002","\u9888\u6839\u90E8\u524D\u659C\u89D2\u808C\u540E\u65B9\uFF0C\u6CBF\u7B2C1\u808B\u4E0A\u9762\u8FA8\u8BA4\u808C\u95F4\u9699\u3002\u659C\u89D2\u808C\u95F4\u9699\u7531\u524D\u659C\u89D2\u808C\u3001\u4E2D\u659C\u89D2\u808C\u4E0E\u7B2C1\u808B\u56F4\u6210\u3002\u5185\u6709\u9501\u9AA8\u4E0B\u52A8\u8109\u7B2C2\u6BB5\u3001\u81C2\u4E1B\u3001\u80F8\u819C\u9876\uFF0C\u808B\u9888\u5E72\u53EF\u4ECE\u52A8\u8109\u7B2C1\u6216\u7B2C2\u6BB5\u53D1\u51FA\u3002\u81C2\u4E1B\u7531\u7B2C5\u20138\u9888\u795E\u7ECF\u548C\u7B2C1\u80F8\u795E\u7ECF\u524D\u652F\u7684\u5927\u90E8\u5206\u7EC4\u6210\uFF0C\u4F4D\u4E8E\u52A8\u8109\u540E\u4E0A\u65B9\u3002\u9501\u9AA8\u4E0B\u9759\u8109\u5728\u524D\u659C\u89D2\u808C\u524D\u65B9\uFF0C\u8188\u795E\u7ECF\u6CBF\u524D\u659C\u89D2\u808C\u524D\u9762\u4E0B\u884C\u3002"],["\u524D\u81C2\u65CB\u524D\u3001\u65CB\u540E\u808C\u53CA\u5176\u795E\u7ECF","\u6307\u51FA\u524D\u81C2\u53C2\u4E0E\u65CB\u524D\u3001\u65CB\u540E\u8FD0\u52A8\u7684\u808C\u8089\uFF0C\u5E76\u5206\u522B\u627E\u51FA\u5404\u81EA\u7684\u652F\u914D\u795E\u7ECF\u3002","\u524D\u81C2\u65CB\u524D\u548C\u65CB\u540E\u5404\u6709\u4E24\u5757\u4E3B\u8981\u808C\u8089\u3002\u80B1\u4E8C\u5934\u808C\u4F4D\u4E8E\u81C2\u524D\u533A\uFF0C\u4E5F\u53C2\u4E0E\u524D\u81C2\u65CB\u540E\u3002\u65CB\u524D\u5706\u808C\u7531\u6B63\u4E2D\u795E\u7ECF\u652F\u914D\u3002\u65CB\u524D\u65B9\u808C\u7531\u6B63\u4E2D\u795E\u7ECF\u7684\u9AA8\u95F4\u524D\u795E\u7ECF\u652F\u914D\u3002\u524D\u8005\u5728\u8098\u524D\u659C\u8DE8\u5411\u6861\u9AA8\uFF0C\u540E\u8005\u6A2A\u8DE8\u524D\u81C2\u8FDC\u7AEF\u5C3A\u3001\u6861\u9AA8\u4E4B\u95F4\u3002\u65CB\u540E\u808C\u7531\u6861\u795E\u7ECF\u6DF1\u652F\u652F\u914D\uFF0C\u5305\u7ED5\u6861\u9AA8\u8FD1\u7AEF\u3002\u80B1\u4E8C\u5934\u808C\u7531\u808C\u76AE\u795E\u7ECF\u652F\u914D\uFF0C\u5176\u808C\u8171\u6B62\u4E8E\u6861\u9AA8\u7C97\u9686\u3002"],["\u53F3\u80BA\u6839\u53CA\u80BA\u95E8\u65AD\u9762","\u6307\u51FA\u53F3\u80BA\u6839\u7684\u6784\u6210\uFF0C\u5E76\u5728\u80BA\u6839\u65AD\u9762\u4E0A\u8FA8\u8BA4\u5176\u4E2D\u7684\u4E3B\u8981\u7ED3\u6784\u3002","\u53F3\u80BA\u6709\u6C34\u5E73\u88C2\u3002\u6CBF\u7EB5\u9694\u9762\u4E0A\u65B9\u627E\u5947\u9759\u8109\u5F13\u538B\u8FF9\uFF0C\u518D\u770B\u80BA\u95E8\u3002\u80BA\u6839\u7531\u4E3B\u652F\u6C14\u7BA1\u3001\u80BA\u52A8\u8109\u3001\u80BA\u9759\u8109\u3001\u652F\u6C14\u7BA1\u52A8\u9759\u8109\u3001\u80BA\u4E1B\u795E\u7ECF\u3001\u6DCB\u5DF4\u7ED3\u548C\u6DCB\u5DF4\u7BA1\u7EC4\u6210\u3002\u5404\u7ED3\u6784\u7531\u758F\u677E\u7ED3\u7F14\u7EC4\u7EC7\u8FDE\u63A5\uFF0C\u5916\u6709\u80F8\u819C\u5305\u7ED5\u3002\u7531\u524D\u5411\u540E\u4E3A\u80BA\u9759\u8109\u3001\u80BA\u52A8\u8109\u3001\u652F\u6C14\u7BA1\u3002\u53F3\u80BA\u6839\u81EA\u4E0A\u800C\u4E0B\u4E3A\u4E0A\u53F6\u652F\u6C14\u7BA1\u3001\u80BA\u52A8\u8109\u3001\u4E2D\u95F4\u652F\u6C14\u7BA1\uFF08\u4E2D\u3001\u4E0B\u53F6\u652F\u6C14\u7BA1\u7684\u5171\u540C\u5E72\uFF09\u3001\u80BA\u4E0A\u9759\u8109\u3001\u80BA\u4E0B\u9759\u8109\u3002\u524D\u6709\u53F3\u8188\u795E\u7ECF\u3001\u5FC3\u5305\u8188\u8840\u7BA1\u3001\u4E0A\u8154\u9759\u8109\u3001\u5FC3\u5305\u548C\u53F3\u5FC3\u623F\uFF0C\u540E\u6709\u53F3\u8FF7\u8D70\u795E\u7ECF\u548C\u5947\u9759\u8109\uFF0C\u4E0A\u6709\u5947\u9759\u8109\u5F13\uFF0C\u4E0B\u6709\u80BA\u97E7\u5E26\u3002"]];var Xu={"abductor-pollicis-longus":"\u62C7\u957F\u5C55\u808C","extensor-pollicis-brevis":"\u62C7\u77ED\u4F38\u808C","extensor-pollicis-longus":"\u62C7\u957F\u4F38\u808C",radius:"\u6861\u9AA8",ulna:"\u5C3A\u9AA8","scaphoid-bone":"\u624B\u821F\u9AA8","trapezium-bone":"\u5927\u591A\u89D2\u9AA8","pisiform-bone":"\u8C4C\u8C46\u9AA8","hamate-bone":"\u94A9\u9AA8","lunate-bone":"\u6708\u9AA8","capitate-bone":"\u5934\u72B6\u9AA8","trapezoid-bone":"\u5C0F\u591A\u89D2\u9AA8","triquetrum-bone":"\u4E09\u89D2\u9AA8",metacarpals:"\u638C\u9AA8","phalanges-of-hand":"\u6307\u9AA8","radial-artery":"\u6861\u52A8\u8109","cephalic-vein":"\u5934\u9759\u8109","extensor-carpi-radialis-longus":"\u6861\u4FA7\u8155\u957F\u4F38\u808C","extensor-carpi-radialis-brevis":"\u6861\u4FA7\u8155\u77ED\u4F38\u808C",sternocleidomastoid:"\u80F8\u9501\u4E73\u7A81\u808C",trapezius:"\u659C\u65B9\u808C",mandible:"\u4E0B\u988C\u9AA8",clavicle:"\u9501\u9AA8","jugular-veins":"\u9888\u9759\u8109\u7EC4","hyoid-bone":"\u820C\u9AA8","levator-scapulae":"\u80A9\u80DB\u63D0\u808C",scalenes:"\u659C\u89D2\u808C\u7FA4","cervical-vertebrae":"\u9888\u690E","brachial-plexus":"\u81C2\u4E1B",piriformis:"\u68A8\u72B6\u808C","sciatic-nerve":"\u5750\u9AA8\u795E\u7ECF","pudendal-nerve":"\u9634\u90E8\u795E\u7ECF","hip-bone":"\u9ACB\u9AA8",femur:"\u80A1\u9AA8",sacrum:"\u9AB6\u9AA8","gemelli-and-obturators":"\u5B56\u808C\u4E0E\u95ED\u5B54\u808C","gluteus-maximus":"\u81C0\u5927\u808C","radial-nerve":"\u6861\u795E\u7ECF",humerus:"\u80B1\u9AA8","triceps-brachii":"\u80B1\u4E09\u5934\u808C","brachial-artery":"\u80B1\u52A8\u8109","biceps-brachii":"\u80B1\u4E8C\u5934\u808C","biceps-femoris":"\u80A1\u4E8C\u5934\u808C",semimembranosus:"\u534A\u819C\u808C",semitendinosus:"\u534A\u8171\u808C",gastrocnemius:"\u8153\u80A0\u808C","popliteal-artery":"\u8158\u52A8\u8109","tibial-nerve":"\u80EB\u795E\u7ECF","common-fibular-nerve":"\u8153\u603B\u795E\u7ECF",tibia:"\u80EB\u9AA8",fibula:"\u8153\u9AA8",popliteus:"\u8158\u808C","small-saphenous-vein":"\u5C0F\u9690\u9759\u8109",soleus:"\u6BD4\u76EE\u9C7C\u808C",plantaris:"\u8DD6\u808C","tibialis-posterior":"\u80EB\u9AA8\u540E\u808C","flexor-digitorum-longus":"\u8DBE\u957F\u5C48\u808C","flexor-hallucis-longus":"\u62C7\u957F\u5C48\u808C","calcaneal-tendon":"\u8DDF\u8171","tibial-arteries":"\u80EB\u52A8\u8109\u7EC4","teres-major":"\u5927\u5706\u808C","teres-minor":"\u5C0F\u5706\u808C","axillary-nerve":"\u814B\u795E\u7ECF",scapula:"\u80A9\u80DB\u9AA8",subscapularis:"\u80A9\u80DB\u4E0B\u808C",deltoid:"\u4E09\u89D2\u808C","latissimus-dorsi":"\u80CC\u9614\u808C",ribs:"\u808B\u9AA8","intercostal-muscles":"\u808B\u95F4\u808C",rhomboids:"\u83F1\u5F62\u808C","thoracic-vertebrae":"\u80F8\u690E","pectoralis-minor":"\u80F8\u5C0F\u808C","serratus-anterior":"\u524D\u952F\u808C","axillary-artery":"\u814B\u52A8\u8109","pectoralis-major":"\u80F8\u5927\u808C","subclavian-veins":"\u9501\u9AA8\u4E0B\u9759\u8109",coracobrachialis:"\u5599\u80B1\u808C","median-nerve":"\u6B63\u4E2D\u795E\u7ECF","ulnar-nerve":"\u5C3A\u795E\u7ECF","musculocutaneous-nerve":"\u808C\u76AE\u795E\u7ECF","tibialis-anterior":"\u80EB\u9AA8\u524D\u808C","extensor-digitorum-longus":"\u8DBE\u957F\u4F38\u808C","extensor-hallucis-longus":"\u62C7\u957F\u4F38\u808C","fibularis-tertius":"\u7B2C\u4E09\u8153\u9AA8\u808C",diaphragm:"\u8188",liver:"\u809D",stomach:"\u80C3",colon:"\u7ED3\u80A0",spleen:"\u813E",kidney:"\u80BE",pancreas:"\u80F0",omentum:"\u7F51\u819C","subclavian-arteries":"\u9501\u9AA8\u4E0B\u52A8\u8109","infrahyoid-muscles":"\u820C\u9AA8\u4E0B\u808C\u7FA4","thyroid-gland":"\u7532\u72B6\u817A",trachea:"\u6C14\u7BA1","parathyroid-glands":"\u7532\u72B6\u65C1\u817A","thyroid-cartilage":"\u7532\u72B6\u8F6F\u9AA8","flexor-pollicis-longus":"\u62C7\u957F\u5C48\u808C","flexor-digitorum-superficialis":"\u6307\u6D45\u5C48\u808C","flexor-digitorum-profundus":"\u6307\u6DF1\u5C48\u808C","flexor-carpi-radialis":"\u6861\u4FA7\u8155\u5C48\u808C","great-saphenous-vein":"\u5927\u9690\u9759\u8109","femoral-vein":"\u80A1\u9759\u8109",patella:"\u9ACC\u9AA8",subclavius:"\u9501\u9AA8\u4E0B\u808C",pectineus:"\u803B\u9AA8\u808C","adductor-longus":"\u957F\u6536\u808C","adductor-brevis":"\u77ED\u6536\u808C","adductor-magnus":"\u5927\u6536\u808C",gracilis:"\u80A1\u8584\u808C","obturator-nerve":"\u95ED\u5B54\u795E\u7ECF","adductor-minimus":"\u6700\u5C0F\u6536\u808C",sartorius:"\u7F1D\u5320\u808C","femoral-nerve":"\u80A1\u795E\u7ECF",brachioradialis:"\u80B1\u6861\u808C","pronator-teres":"\u65CB\u524D\u5706\u808C",brachialis:"\u80B1\u808C","ulnar-artery":"\u5C3A\u52A8\u8109","median-cubital-vein":"\u8098\u6B63\u4E2D\u9759\u8109","inguinal-ligament":"\u8179\u80A1\u6C9F\u97E7\u5E26","femoral-artery":"\u80A1\u52A8\u8109",iliacus:"\u9AC2\u808C","psoas-major":"\u8170\u5927\u808C","vastus-medialis":"\u80A1\u5185\u4FA7\u808C","rectus-abdominis":"\u8179\u76F4\u808C","iliac-arteries":"\u9AC2\u52A8\u8109","internal-abdominal-oblique":"\u8179\u5185\u659C\u808C","transversus-abdominis":"\u8179\u6A2A\u808C","small-intestine":"\u5C0F\u80A0",duodenum:"\u5341\u4E8C\u6307\u80A0",oesophagus:"\u98DF\u7BA1","cricoid-cartilage":"\u73AF\u72B6\u8F6F\u9AA8","carotid-arteries":"\u9888\u52A8\u8109\u7EC4",digastric:"\u4E8C\u8179\u808C","suprahyoid-muscles":"\u820C\u9AA8\u4E0A\u808C\u7FA4","lymph-nodes-neck":"\u9888\u90E8\u6DCB\u5DF4\u7ED3",aorta:"\u4E3B\u52A8\u8109","azygos-vein":"\u5947\u9759\u8109","brachiocephalic-veins":"\u5934\u81C2\u9759\u8109",bronchi:"\u652F\u6C14\u7BA1","pulmonary-arteries":"\u80BA\u52A8\u8109","pulmonary-veins":"\u80BA\u9759\u8109",lungs:"\u53CC\u80BA",heart:"\u5FC3\u810F","vagus-nerve":"\u8FF7\u8D70\u795E\u7ECF","flexor-carpi-ulnaris":"\u5C3A\u4FA7\u8155\u5C48\u808C",talus:"\u8DDD\u9AA8",calcaneus:"\u8DDF\u9AA8","external-abdominal-oblique":"\u8179\u5916\u659C\u808C","vermiform-appendix":"\u9611\u5C3E","inferior-vena-cava":"\u4E0B\u8154\u9759\u8109","hepatic-portal-vein":"\u809D\u95E8\u9759\u8109","basilic-vein":"\u8D35\u8981\u9759\u8109","superior-vena-cava":"\u4E0A\u8154\u9759\u8109","pronator-quadratus":"\u65CB\u524D\u65B9\u808C",supinator:"\u65CB\u540E\u808C","tibial-arteries-0":"\u80EB\u540E\u52A8\u8109","tibial-arteries-1":"\u80EB\u524D\u52A8\u8109","tibial-arteries-2":"\u8153\u52A8\u8109","triceps-brachii-0":"\u80B1\u4E09\u5934\u808C\u957F\u5934","triceps-brachii-1":"\u80B1\u4E09\u5934\u808C\u5916\u4FA7\u5934","triceps-brachii-2":"\u80B1\u4E09\u5934\u808C\u5185\u4FA7\u5934","scalenes-0":"\u524D\u659C\u89D2\u808C","scalenes-1":"\u4E2D\u659C\u89D2\u808C","scalenes-2":"\u540E\u659C\u89D2\u808C","infrahyoid-muscles-0":"\u80A9\u80DB\u820C\u9AA8\u808C","infrahyoid-muscles-1":"\u80F8\u9AA8\u820C\u9AA8\u808C","infrahyoid-muscles-2":"\u80F8\u9AA8\u7532\u72B6\u808C","infrahyoid-muscles-3":"\u7532\u72B6\u820C\u9AA8\u808C","brachial-artery-0":"\u80B1\u52A8\u8109","brachial-artery-1":"\u80B1\u6DF1\u52A8\u8109","femoral-vein-0":"\u80A1\u9759\u8109","femoral-vein-1":"\u80A1\u6DF1\u9759\u8109","femoral-artery-0":"\u80A1\u52A8\u8109","femoral-artery-1":"\u80A1\u6DF1\u52A8\u8109","lungs-27":"\u5DE6\u80BA","pulmonary-arteries-27":"\u5DE6\u80BA\u52A8\u8109","pulmonary-veins-27":"\u5DE6\u80BA\u9759\u8109","bronchi-27":"\u5DE6\u652F\u6C14\u7BA1","lungs-39":"\u53F3\u80BA","pulmonary-arteries-39":"\u53F3\u80BA\u52A8\u8109","pulmonary-veins-39":"\u53F3\u80BA\u9759\u8109","bronchi-39":"\u53F3\u652F\u6C14\u7BA1","jugular-veins-0":"\u9888\u5185\u9759\u8109","jugular-veins-1":"\u9888\u5916\u9759\u8109","jugular-veins-2":"\u9888\u524D\u9759\u8109","jugular-veins-0-left":"\u5DE6\u9888\u5185\u9759\u8109","jugular-veins-1-left":"\u5DE6\u9888\u5916\u9759\u8109","jugular-veins-2-left":"\u5DE6\u9888\u524D\u9759\u8109","subclavian-veins-right":"\u53F3\u9501\u9AA8\u4E0B\u9759\u8109","subclavian-arteries-right":"\u53F3\u9501\u9AA8\u4E0B\u52A8\u8109","subclavian-veins-left":"\u5DE6\u9501\u9AA8\u4E0B\u9759\u8109","common-carotid-right":"\u53F3\u9888\u603B\u52A8\u8109","vagus-main-l":"\u5DE6\u8FF7\u8D70\u795E\u7ECF","vagus-main-r":"\u53F3\u8FF7\u8D70\u795E\u7ECF","lumbar-vertebrae":"\u8170\u690E",sternum:"\u80F8\u9AA8","tibial-main":"\u80EB\u795E\u7ECF","digastric-anterior-r":"\u53F3\u4E8C\u8179\u808C\u524D\u8179","digastric-posterior-r":"\u53F3\u4E8C\u8179\u808C\u540E\u8179","digastric-anterior-l":"\u5DE6\u4E8C\u8179\u808C\u524D\u8179","digastric-posterior-l":"\u5DE6\u4E8C\u8179\u808C\u540E\u8179",metatarsals:"\u8DD6\u9AA8"};var ce=i=>document.querySelector(i),Ci=ce("#stage"),dr=new Es,wt=new Mi(-1,1,1,-1,1,4e3),Pi=document.createElement("canvas"),qu=Pi.getContext("webgl2",{alpha:!0,antialias:!0,powerPreference:"high-performance"}),U=1,fr,pr=()=>{};function mr(i){if(i<0||i>2)return;fr=i;let e=i===2;ce("#plate").src=e?"answers/"+U+".png":"plates/"+(U*2-1+i)+".jpg",ce("#plate").alt=e?"\u53C2\u8003\u7B54\u6848":"\u56FE\u89E3 "+(i+1),ce("#reading").scrollTo(0,0),ce("#plate").style.width="100%",ce("#plate").classList.remove("zoomed")}function Zu(i){mr(i),ce("#orig").showModal(),history.pushState({anatomyPlate:!0},"")}ce("#thumbs").querySelectorAll("button").forEach((i,e)=>i.onclick=()=>Zu(e));ce("#answerButton").onclick=ce("#fullAnswerButton").onclick=()=>Zu(2);function Yu(){ce("#thumbs").querySelectorAll("img").forEach((i,e)=>i.src="plates/"+(U*2-1+e)+".jpg"),ce("#answer").src=ce("#answerImage").src="answers/"+U+".png"}window.addEventListener("popstate",()=>{ce("#orig").open&&ce("#orig").close()});ce("#orig").addEventListener("close",()=>{var i;(i=history.state)!=null&&i.anatomyPlate&&history.back()});function b_(){let i=ce("#reading"),e=ce("#plate"),t=e.style.width!=="100%",n=t?1:Math.max(1.6,820/i.clientWidth),s=(i.scrollTop+i.clientHeight/2)/Math.max(1,e.clientHeight);e.style.width=n*100+"%",e.classList.toggle("zoomed",!t),i.scrollTop=Math.max(0,s*e.clientHeight-i.clientHeight/2),i.scrollLeft=0}var Xn=null,gr=!1,Ln=ce("#reading"),yc=ce("#plate");yc.draggable=!1;function Co(){var i;return ce("#orig").open&&yc.style.width==="100%"&&(((i=window.visualViewport)==null?void 0:i.scale)??1)<=1.02}Ln.addEventListener("touchstart",i=>{if(Xn=null,i.touches.length!==1||!Co())return;let e=i.touches[0];Xn={x:e.clientX,y:e.clientY,time:i.timeStamp,top:Ln.scrollTop}},{passive:!0});Ln.addEventListener("touchmove",i=>{if(!Xn)return;let e=i.touches[0];(i.touches.length!==1||Math.abs(e.clientY-Xn.y)>Math.max(18,Math.abs(e.clientX-Xn.x)*.65))&&(Xn=null)},{passive:!0});Ln.addEventListener("touchcancel",()=>{Xn=null},{passive:!0});Ln.addEventListener("touchend",i=>{let e=Xn;if(Xn=null,!e||i.touches.length||i.timeStamp-e.time>850||!Co()||Math.abs(Ln.scrollTop-e.top)>14)return;let t=i.changedTouches[0],n=t.clientX-e.x,s=t.clientY-e.y;Math.abs(n)<Math.max(44,Math.min(88,Ln.clientWidth*.14))||Math.abs(n)<1.6*Math.abs(s)||(i.cancelable&&i.preventDefault(),gr=!0,setTimeout(()=>{gr=!1},320),mr(fr+(n<0?1:-1)))},{passive:!1});var Ro=null;Ln.addEventListener("pointerdown",i=>{i.pointerType!=="mouse"||i.button!==0||!Co()||(Ro={x:i.clientX,y:i.clientY,time:i.timeStamp})});Ln.addEventListener("pointerup",i=>{let e=Ro;if(Ro=null,!e||i.pointerType!=="mouse"||!Co()||i.timeStamp-e.time>850)return;let t=i.clientX-e.x,n=i.clientY-e.y;Math.abs(t)<50||Math.abs(t)<1.6*Math.abs(n)||(gr=!0,setTimeout(()=>{gr=!1},120),mr(fr+(t<0?1:-1)))});Ln.addEventListener("pointercancel",()=>{Ro=null});yc.onclick=()=>{gr||b_()};ce("#close").onclick=()=>ce("#orig").close();var qn=null,vc=!1,Ju=()=>{var i,e;return!!(ce("#model").open||ce("#orig").open||(((i=window.visualViewport)==null?void 0:i.scale)??1)>1.02||((e=window.getSelection())==null?void 0:e.isCollapsed)===!1)};document.addEventListener("touchstart",i=>{if(qn=null,i.touches.length!==1||Ju()||i.target.closest("#stage,canvas,dialog,input,select,textarea,.nav,.preview-tools"))return;for(let t=i.target;t&&t!==document.body;t=t.parentElement)if(t.scrollWidth>t.clientWidth+2&&/auto|scroll/.test(getComputedStyle(t).overflowX))return;let e=i.touches[0];qn={x:e.clientX,y:e.clientY,time:i.timeStamp,scroll:window.scrollY}},{passive:!0});document.addEventListener("touchmove",i=>{if(!qn)return;let e=i.touches[0];(i.touches.length!==1||Math.abs(e.clientY-qn.y)>Math.max(18,Math.abs(e.clientX-qn.x)*.65))&&(qn=null)},{passive:!0});document.addEventListener("touchcancel",()=>{qn=null},{passive:!0});document.addEventListener("touchend",i=>{let e=qn;if(qn=null,!e||i.touches.length||i.timeStamp-e.time>850||Ju()||Math.abs(window.scrollY-e.scroll)>12)return;let t=i.changedTouches[0],n=t.clientX-e.x,s=t.clientY-e.y;if(Math.abs(n)<Math.max(52,Math.min(96,innerWidth*.16))||Math.abs(n)<1.75*Math.abs(s))return;i.cancelable&&i.preventDefault(),vc=!0,setTimeout(()=>{vc=!1},320);let r=U+(n<0?1:-1);r>=1&&r<=39&&pr(r)},{passive:!1});document.addEventListener("click",i=>{vc&&(i.preventDefault(),i.stopImmediatePropagation())},!0);window.addEventListener("keydown",i=>{if(ce("#orig").open){i.key==="ArrowRight"&&(i.preventDefault(),mr(fr+1)),i.key==="ArrowLeft"&&(i.preventDefault(),mr(fr-1));return}!ce("#model").open&&i.target.tagName!=="SELECT"&&(i.key==="ArrowRight"&&U<39&&pr(U+1),i.key==="ArrowLeft"&&U>1&&pr(U-1))});if(qu){let M=function(H,ne,ie,ye,Ne=1){let W=new yi({color:ie,side:qt,roughness:.72,transparent:Ne<1,opacity:Ne});W.color.offsetHSL(0,.045,-.024);let Pe=new Gt(ne,W);Pe.userData={name:H,kind:ye,alpha:Ne,exam:ku(U,H,ye)},h.push(Pe),dr.add(Pe)},D=function(H,ne){let{positions:ie,indices:ye,category:Ne}=cr(H),W=H.split(".")[0],Pe=new Et,be=U===1?ie.slice():ie;if(U===1)for(let et=0;et<be.length;et+=3){let le=be[et+1];if(W==="extensor-pollicis-longus"){let yt=Math.max(0,1-Math.abs(le-846)/28);be[et]+=yt*4,be[et+2]-=yt*4}if(W==="extensor-pollicis-brevis"||W==="abductor-pollicis-longus"){let yt=Math.max(0,1-Math.abs(le-850)/23);be[et]-=yt*2.5,be[et+2]+=yt*1.5}}Pe.setAttribute("position",new Dt(be,3)),Pe.setIndex(new Dt(ye,1)),Pe.computeVertexNormals();let se=Xu[W];U===1&&ne===0&&(se+="\u8171"),U===1&&W.startsWith("extensor-carpi-radialis")&&(se+="\u8171"),U===15&&["flexor-pollicis-longus","flexor-digitorum-superficialis","flexor-digitorum-profundus","flexor-carpi-radialis"].includes(W)&&(se+="\uFF08\u808C\u8171\u6BB5\uFF09"),U===18&&W==="obturator-nerve"&&(se="\u95ED\u5B54\u795E\u7ECF\u53CA\u5206\u652F"),U===28&&W==="flexor-digitorum-profundus"&&(se="\u6307\u6DF1\u5C48\u808C\uFF08\u5168\u808C\uFF09"),U===33&&W==="carotid-arteries"&&(se="\u9888\u52A8\u8109\u7EC4"),U===37&&W==="ribs"&&(se="\u53F3\u4FA7\u808B\u9AA8"),l[3].concat(l[4]).includes(W+".l")&&H.includes(".")&&(se=(H.endsWith(".l")?"\u5DE6":"\u53F3")+se);let We=r[W]||s[Ne];Ne==="vascular"&&/vein|cava/.test(W)&&(We=2911402),Ne==="vascular"&&W==="hepatic-portal-vein"&&(We=3303319),W.startsWith("lungs-")&&(We=r.lungs),W.startsWith("bronchi-")&&(We=r.bronchi),W.startsWith("pulmonary-arteries-")&&(We=11941426),W.startsWith("pulmonary-veins-")&&(We=2779551),Ne==="muscular"&&!r[W]&&(We=[11887188,13400667,11229519,13006952][h.length%4]),Ne==="organs"&&W==="oesophagus"&&(We=11899250),M(se,Pe,We,ne),h.at(-1).userData.key=H,h.at(-1).userData.id=W,h.at(-1).userData.category=Ne},O=function(){let H=Ci.clientWidth,ne=Ci.clientHeight;if(!H||!ne)return;let ie=(R.active?R.span:c)*Math.max(1,ne/H*.95);if(wt.top=ie/2,wt.bottom=-wt.top,wt.right=ie*H/ne/2,wt.left=-wt.right,wt.updateProjectionMatrix(),R.render(h),i.render(dr,wt),!m){fc();return}let ye=ce("#model").open;Fu(ye?w:T,wt,H,ne,d,ye&&R.active)},I=function(){w.clear();for(let[H,ne]of x){let ie=ne[0].userData,ye=S.scope==="all"||(S.scope==="exam"?ie.exam:zu(U,o,ie,ce("#walls").value));(S.pins.get(H)??ye)&&w.set(H,ne)}T=new Map([...w].filter(([,H])=>H[0].userData.exam&&H.some(ne=>ne.visible)).slice(0,4));for(let H of ce("#parts").children){let ne=H.querySelector(".pin");ne.setAttribute("aria-pressed",String(w.has(H.dataset.key))),ne.disabled=!m||!H.querySelector("input").checked}ce("#showLabels").textContent=m?"\u53BB\u9664\u6807\u540D":"\u663E\u793A\u6807\u540D",ce("#showLabels").setAttribute("aria-pressed",String(m));for(let[H,ne]of[["onlyExam","exam"],["allNames","all"]]){let ie=ce("#"+H),ye=ne===S.scope;ie.classList.toggle("active",ye),ie.setAttribute("aria-pressed",String(ye)),ie.disabled=!m,ie.textContent=ye?"\u672C\u5C42\u6807\u540D":ne==="exam"?"\u53EA\u6807\u8003\u70B9":"\u5168\u90E8\u6807\u540D"}O()},B=function(){let H=Ci.clientWidth,ne=Ci.clientHeight;!H||!ne||(i.setSize(H,ne,!1),O())},q=function(){let H=a(l[2]);if(o===2&&[24,30,35].includes(U)&&H.set(1,.5,1),o===2&&U===15&&H.set(.04,.97,.23),o===2&&U===5&&H.set(.12,.97,-.26),o===2&&U===33&&H.set(0,1,.06),o===2&&U===34&&H.set(.6,.25,-1),o===2&&[27,39].includes(U)&&H.set(U===27?-1:1,.05,.13),o===2&&U===37&&H.set(-1,.15,.2),o===2&&U===23&&H.set(.14,.2,1),o===2&&U===13&&H.set(-.8,.3,1),o===2&&U===16&&H.set(.35,.1,1),e.target.copy(a(l[0])),o===2&&U===16&&e.target.set(-55,852,49),o===2&&U===5&&e.target.set(-204,1233,-43),o===2&&U===13&&e.target.set(-128,1376,-17),o===2&&U===9&&e.target.set(-76,1294,-103),o===2&&U===31&&(e.target.set(-21,1147,23),H.set(.95,.15,.48)),o===2&&U===2&&H.set(-1,.04,.35),o===2&&U===24&&H.set(.75,.35,1),o===2&&U===30&&e.target.set(-60,963,80),o===2&&U===35&&_&&e.target.set(-30,942,94),o===2&&U===33&&e.target.set(-27,1470,2),U===10&&A[ce("#walls").value]){let[ne,ie]=A[ce("#walls").value];H.fromArray(ie),e.target.fromArray(ne)}o===2&&U===30&&H.set(.85,.21,1),wt.position.copy(e.target).add(H.normalize().multiplyScalar(1400)),wt.zoom=1,R.resetView(),wt.updateProjectionMatrix(),e.update(),O()},j=function(H,ne){H.material.opacity=ne,H.material.transparent=ne<1,H.material.depthWrite=ne>=1,H.material.needsUpdate=!0},G=function(H){var ye,Ne;R.select(null),o=H,u=null;let ne=o===2,ie=[o,ce("#walls").value,ne&&_,ne&&b].join("/");g.has(ie)||g.set(ie,{scope:"layer",pins:new Map}),S=g.get(ie),c=l[1],ne&&U===16&&(c=241),ne&&U===5&&(c=89),ne&&U===13&&(c=148),ne&&U===9&&(c=120),ne&&p.includes(U)&&(c={12:265,15:82,24:194,27:133,29:108,30:256,31:108,33:85,34:170,35:222,37:154,39:133}[U]);for(let W of h){let{kind:Pe,category:be,id:se,alpha:We}=W.userData,et=["nervous","vascular"].includes(be);W.visible=!0;let le=We;o===0?(Pe===1&&(le=.2),Pe===2&&(W.visible=!1),[5,7,10,13,19,20,21,26,28,33,36].includes(U)&&be==="muscular"&&(le=.36),U===6&&be==="muscular"&&(le=.66),U===1&&Pe===1&&(W.visible=!["cephalic-vein","radial-artery"].includes(se),le=be==="skeletal"?1:.24),[27,39].includes(U)&&(se!=null&&se.startsWith("lungs-"))&&(le=.31),U===5&&se==="brachial-artery-1"&&(le=1),U===6&&W.userData.name==="\u8158\u9759\u8109"&&(W.visible=!0,le=1),U===6&&be==="muscular"&&(le=.52),U===7&&se==="gastrocnemius"&&(le=.42),U===8&&se==="triceps-brachii-0"&&(le=1),U===9&&se==="latissimus-dorsi"&&(le=.84),U===10&&se==="pectoralis-minor"&&(le=.65),U===18&&se==="adductor-longus"&&(le=.46),U===19&&se==="biceps-brachii"&&(le=.72),U===21&&se==="sartorius"&&(le=.37),U===25&&(se!=null&&se.includes("digastric-anterior"))&&(le=1),(U===27||U===39)&&(se!=null&&se.includes("bronchi")&&(le=1),se!=null&&se.includes("pulmonary")&&(le=.84)),U===31&&se==="liver"&&(le=.22),U===33&&se==="carotid-arteries"&&(le=.35),U===37&&se==="scalenes-0"&&(le=.68),U===37&&se==="subclavian-veins-right"&&(le=.75),U===37&&se==="ribs"&&(le=.76),U===23&&se==="liver"&&(le=.18),U===28&&se==="flexor-carpi-ulnaris"&&(le=.46),U===38&&se==="supinator"&&(le=.76),U===38&&se==="pronator-teres"&&(le=.74)):o===1?(be==="muscular"&&(le=.13),be==="skeletal"&&(le=.36),Pe===2&&(W.visible=!1),U===1&&(W.visible=Pe===1&&se!=="cephalic-vein"||W.userData.name==="\u6861\u52A8\u8109\u8FDC\u7AEF",le=be==="muscular"?.46:1),(["liver","lungs","heart","diaphragm","omentum","thyroid-gland"].includes(se)||se!=null&&se.startsWith("lungs-"))&&(le=.16),U===6&&W.userData.name==="\u8158\u9759\u8109"&&(W.visible=!0,le=1),U===9&&be==="muscular"&&(le=.17),U===15&&se==="flexor-carpi-radialis"&&(W.visible=!1),U===17&&se==="pectoralis-major"&&(W.visible=!1),U===18&&["adductor-longus","gracilis","pectineus"].includes(se)&&(le=.09),U===20&&se==="great-saphenous-vein"&&(le=.2),U===21&&W.userData.name==="\u9690\u795E\u7ECF"&&(W.visible=!0,le=1),U===23&&se==="omentum"&&(W.visible=!1),U===33&&se==="sternocleidomastoid"&&(W.visible=!1),U===34&&se==="heart"&&(W.visible=!1),U===38&&se==="biceps-brachii"&&(le=.12),[7,11,18,38].includes(U)&&Pe===0&&be==="muscular"&&(le=se==="gastrocnemius"||se==="adductor-longus"?.1:.65)):ne?Pe!==2&&(p.includes(U)&&![12,29,31].includes(U)?W.visible=!1:U===6&&se==="small-saphenous-vein"?le=.15:U===9&&["trapezius","latissimus-dorsi","scapula"].includes(se)?le=.32:U===37&&["scalenes-0","scalenes-1","subclavian-arteries-right","subclavian-veins-right","brachial-plexus","ribs"].includes(se)?le=se==="scalenes-0"?.58:.9:U===37&&W.userData.key!=="rib-1"?W.visible=!1:U===14&&se==="sternocleidomastoid"?le=.46:U===13&&["brachial-plexus","axillary-artery","ulnar-nerve","radial-nerve","median-nerve","axillary-nerve","musculocutaneous-nerve"].includes(se)?le=.87:U===16&&["great-saphenous-vein","femoral-vein-0"].includes(se)?le=1:U===23&&["stomach","spleen"].includes(se)?le=.85:U===18&&se==="adductor-magnus"||U===28&&se==="flexor-digitorum-profundus"||U===9&&se==="ribs"||U===23?W.visible=!1:U===38&&["pronator-teres","pronator-quadratus","supinator","biceps-brachii"].includes(se)?le=.41:le=et?.34:.16):Pe!==2&&(le=be==="skeletal"?.68:be==="muscular"?.45:be==="organs"?.4:1,U===1&&be==="skeletal"&&(le=1)),U===1&&o===3&&be==="muscular"&&(le=.63),o===2&&U===8&&se==="triceps-brachii-0"&&(le=.88),o===2&&U===8&&se==="axillary-nerve"&&(le=1),o===2&&U===8&&se==="humerus"&&(le=.6),o===2&&U===8&&["teres-minor","teres-major"].includes(se)&&(le=.79),U===1&&o===0&&Pe===0&&(le=.83),U===1&&o===0&&be==="skeletal"&&(le=1),U===1&&o===0&&W.userData.name==="\u6861\u52A8\u8109\u8FDC\u7AEF"&&(W.visible=!0,le=.23),U===1&&o===0&&se==="radial-artery"&&(W.visible=!0,le=.23),U===1&&o===2&&se==="cephalic-vein"&&(le=1),U===1&&o===2&&W.userData.name==="\u6861\u52A8\u8109\u8FDC\u7AEF"&&(le=.26),U===1&&o===2&&be==="skeletal"&&(le=1),U===1&&o===2&&Pe===0&&(le=.28),U===1&&o===2&&se==="radial-artery"&&(le=.26),U===1&&o===2&&["extensor-carpi-radialis-brevis","extensor-carpi-radialis-longus"].includes(se)&&(le=.1),o===1&&[4,5,7,10,11,13,18,19,20,21,26,28,32,33,36,37,38].includes(U)&&be==="muscular"&&(le=.08),U===2&&o===2&&Pe===1&&(le=.13),U===23&&o===0&&["small-intestine","colon"].includes(se)&&(W.visible=!1),U===23&&o===0&&Pe===2&&(W.visible=!0),U===26&&o===0&&Pe===2&&(W.visible=!0),U===31&&o===0&&Pe===2&&(W.visible=!0),U===31&&o===0&&se==="duodenum"&&(le=.25),U===5&&ne&&(W.visible=W.userData.name.endsWith("\u65AD\u9762")),U===5&&o===3&&W.userData.name.endsWith("\u65AD\u9762")&&(le=.36),U===5&&W.userData.name==="\u6861\u795E\u7ECF\u6C9F"&&o===1&&(W.visible=!0),U===9&&W.userData.name==="\u542C\u8BCA\u4E09\u89D2\u6269\u5927\u533A"&&(W.visible=o===2&&b),U===9&&o===2&&W.userData.name==="\u542C\u8BCA\u4E09\u89D2"&&(W.visible=!b),U===10&&A[ce("#walls").value]&&(W.visible=A[ce("#walls").value][2].includes(W.userData.name),le=We),U===9&&ne&&((ye=W.userData.key)!=null&&ye.startsWith("rib-"))&&(le=.65),U===16&&ne&&Pe!==2&&!["great-saphenous-vein","femoral-vein-0"].includes(se)&&(W.visible=!1),U===16&&ne&&["\u8DB3\u80CC\u9759\u8109\u5F13","\u9690\u795E\u7ECF"].includes(W.userData.name)&&(W.visible=!1),U===31&&ne&&Pe!==2&&(W.visible=!1),U===29&&ne&&Pe!==2&&!["tibia","calcaneus","talus"].includes(se)&&(W.visible=!1),(U===24&&/喉返神经|甲状腺峡|颈交感干/.test(W.userData.name)||U===30&&/脐|髂前上棘|麦氏/.test(W.userData.name))&&(W.visible=o!==2),U===23&&o===3&&["small-intestine","colon"].includes(se)&&(le=.12),U===37&&W.userData.key==="rib-1"&&(le=.77),U===6&&((Ne=W.userData.key)!=null&&Ne.startsWith("gastrocnemius-"))&&(le=o===0?.6:.28),U===35&&W.userData.name==="\u8179\u76F4\u808C\u9798\u540E\u5C42"&&_&&(W.visible=!1),j(W,le)}ce("#walls").onchange=()=>G(o),ce("#scapula").onclick=()=>{b=!b;for(let W of h)W.userData.id==="scapula"&&(W.geometry.translate(b?-18:18,0,b?12:-12),dc(W));G(2)},ce("#arcuate").onclick=()=>{_=!_;let W=_?-83:83;for(let Pe of h)Pe.userData.kind===2&&(Pe.geometry.translate(0,W,0),dc(Pe));G(2)},ce("#layers").querySelectorAll("button").forEach((W,Pe)=>W.classList.toggle("active",Pe===o)),ce("#scapula").hidden=U!==9||!ne,ce("#scapula").textContent=b?"\u80A9\u80DB\u9AA8\u590D\u4F4D":"\u80A9\u80DB\u9AA8\u524D\u79FB",ce("#walls").hidden=U!==10,ce("#arcuate").hidden=U!==35||!ne,ce("#arcuate").textContent=_?"\u5207\u6362\u81F3\u5F13\u72B6\u7EBF\u4EE5\u4E0A":"\u5207\u6362\u81F3\u5F13\u72B6\u7EBF\u4EE5\u4E0B",ce("#layers").children[2].textContent=U===35?_?"\u5F13\u72B6\u7EBF\u4EE5\u4E0B":"\u5F13\u72B6\u7EBF\u4EE5\u4E0A":[27,39].includes(U)?"\u80BA\u95E8\u65AD\u9762":[24,30].includes(U)?"\u5207\u5F00\u5C42\u6B21":U===1?"\u6D45\u5C42\u793A\u610F":U===23?"\u80A0\u6BB5":U===5?"\u6861\u795E\u7ECF\u7BA1\u65AD\u9762":U===2?"\u76AE\u652F\u5206\u5E03":U===31?"\u7F51\u819C\u5B54\u56DB\u58C1":"\u793A\u610F\u5C42",ee(null),te(),I(),q()},ee=function(H){var ie;d=H;let ne=pc(U,H?x.get(H)[0].userData.name:"");for(let ye of h){let Ne=ne.includes(ye.userData.name);ye.material.emissive.setHex(Ne?7423762:0)}ce("#status").textContent=H||"",R.select(H);for(let ye of ce("#parts").children){let Ne=(ie=x.get(ye.dataset.key))==null?void 0:ie[0].userData.name;ye.classList.toggle("selected",ye.dataset.key===H||ne.includes(Ne))}},Y=function(H){let ne=new L,ie,ye=1/0;for(let W of H){let Pe=W.geometry.attributes.position;for(let be=0;be<Pe.count;be+=Math.max(1,Math.floor(Pe.count/1e3))){ne.fromBufferAttribute(Pe,be);let se=ne.distanceToSquared(e.target);se<ye&&(ye=se,ie=ne.clone())}}let Ne=ie.clone().project(wt);Math.abs(Ne.x)<.85&&Math.abs(Ne.y)<.85||(wt.position.add(ie.clone().sub(e.target)),e.target.copy(ie),e.update())},te=function(){let H=ce("#parts");H.replaceChildren();let ne=x=new Map;fc();for(let ie of h){let{name:ye,kind:Ne}=ie.userData;if(U===35&&_&&ye==="\u8179\u76F4\u808C\u9798\u540E\u5C42"||U===9&&ye==="\u542C\u8BCA\u4E09\u89D2\u6269\u5927\u533A"&&!(o===2&&b)||U===9&&ye==="\u542C\u8BCA\u4E09\u89D2"&&o===2&&b)continue;let W=ye+(Ne===2?" \xB7 \u793A\u610F":"");ne.has(W)||ne.set(W,[]),ne.get(W).push(ie)}for(let[ie,ye]of[...ne].sort((Ne,W)=>Number(W[1].some(Pe=>Pe.visible))-Number(Ne[1].some(Pe=>Pe.visible)))){let Ne=document.createElement("div");Ne.classList.toggle("exam",ye[0].userData.exam),Ne.dataset.key=ie;let W=document.createElement("input");W.type="checkbox",W.checked=ye.some(We=>We.visible),W.setAttribute("aria-label",ie);let Pe=document.createElement("button");Pe.textContent=ie;let be=document.createElement("i");be.style.background="#"+ye[0].material.color.getHexString();let se=document.createElement("button");se.className="pin",se.textContent="\u6807\u540D",se.setAttribute("aria-label","\u6807\u540D "+ie),se.onclick=()=>{S.pins.set(ie,!w.has(ie)),I()},Ne.append(W,be,Pe,se),H.append(Ne),W.onchange=()=>{ye.forEach(We=>We.visible=W.checked),u=null,ee(W.checked?ie:null),W.checked&&(S.pins.set(ie,!0),Y(ye)),I()},Pe.onclick=()=>{if(u===ie){G(o);return}u=ie,ee(ie);let We=pc(U,ye[0].userData.name);for(let et of h)et.visible=ye.includes(et)||We.includes(et.userData.name),et.visible&&j(et,1);for(let et of H.querySelectorAll("input"))et.checked=x.get(et.parentElement.dataset.key).some(le=>le.visible);for(let[et,le]of x)le.some(yt=>yt.visible)&&S.pins.set(et,!0);Y(ye),I()}}},Je=function(H){wt.zoom=Math.max(.33,Math.min(7,wt.zoom*H)),wt.updateProjectionMatrix(),O()},Oe=function(H){let ne=Pi.getBoundingClientRect(),ie=new Hs;ie.setFromCamera(new Ae((H.clientX-ne.left)/ne.width*2-1,1-(H.clientY-ne.top)/ne.height*2),wt);let ye=ie.intersectObjects(h.filter(Ne=>Ne.visible));return ye.find(Ne=>Ne.object.material.opacity>.35)||ye[0]},i=new Mo({canvas:Pi,context:qu,alpha:!0,antialias:!0});i.setPixelRatio(Math.min(1.75,devicePixelRatio)),Ci.prepend(i.domElement);let e=new wo(wt,i.domElement);e.enablePan=!0,e.minZoom=.33,e.maxZoom=7;let t=new ts(16774889,1.92);t.position.set(-3,5,5);let n=new ts(14085887,1.46);n.position.set(3,1,-4),dr.add(t,n,new Vs(16775405,11782610,1.48));let s={skeletal:14930871,muscular:11888982,nervous:14984486,vascular:12597558,organs:12022634,lymphoid:6002564},r={liver:9521719,lungs:13602181,spleen:8668264,diaphragm:10451870,stomach:14190964,"small-intestine":13472881,colon:9658707,trachea:13021066,bronchi:15061680,"thyroid-gland":13793093,"abductor-pollicis-longus":1478535,"extensor-pollicis-brevis":2404508,"extensor-pollicis-longus":7557538,"scaphoid-bone":12423516,"trapezium-bone":12423516,"inguinal-ligament":14727029},a=H=>new L(...H),l,o,h=[],c,u=null,d=null,f=!1,_=!1,x=new Map,m=!0,g=new Map,S,w=new Map,T=new Map,A={\u524D\u58C1:[[-115,1341,30],[0,.1,1],["\u80F8\u5927\u808C","\u80F8\u5C0F\u808C","\u9501\u9AA8\u4E0B\u808C","\u9501\u80F8\u7B4B\u819C"]],\u540E\u58C1:[[-120,1331,-45],[0,.1,-1],["\u80A9\u80DB\u9AA8","\u80A9\u80DB\u4E0B\u808C","\u5927\u5706\u808C","\u80CC\u9614\u808C"]],\u5185\u4FA7\u58C1:[[-100,1330,0],[-1,.1,0],["\u524D\u952F\u808C","\u808B\u9AA8","\u808B\u95F4\u808C"]],\u5916\u4FA7\u58C1:[[-163,1336,-20],[1,.1,0],["\u5599\u80B1\u808C","\u80B1\u4E8C\u5934\u808C","\u80B1\u9AA8"]]},b=!1,p=[12,15,24,27,29,30,31,33,34,35,39],R=Wu(dr,wt,e),F=Bu(Ci,R,O);ce("#showLabels").onclick=()=>{m=!m,I()};for(let[H,ne]of[["onlyExam","exam"],["allNames","all"]])ce("#"+H).onclick=()=>{S.scope=S.scope===ne?"layer":ne,S.pins.clear(),I()};let Me;async function Re(H){var W,Pe;if(!hr[H-1])return;Me&&Me.abort();let ne=new AbortController;Me=ne;let ie=hr[H-1];ce("#select").value=H,ce("#loading").hidden=!1,ce("#loading").textContent="\u6B63\u5728\u8F7D\u5165\u6A21\u578B\u2026";try{await Gu([...ie[3],...ie[4],...xc(H),...(mc[H]||[]).map(be=>be[0])],ne.signal)}catch{if(ne.signal.aborted)return;ce("#loading").textContent="\u6A21\u578B\u52A0\u8F7D\u5931\u8D25\uFF0C\u70B9\u6B64\u91CD\u8BD5",ce("#loading").onclick=()=>Re(H);return}if(ne.signal.aborted)return;ce("#loading").hidden=!0,ce("#loading").onclick=null,U=H,l=hr[U-1],g.clear(),F.reset(),R.changeQuestion(U);for(let be of h)dr.remove(be),be.geometry.dispose(),be.material.dispose();h=[],_=!1,b=!1,ce("#walls").value="";for(let be of l[3])(W=gc[U])!=null&&W.includes(be)||D(be,0);for(let be of l[4])(Pe=gc[U])!=null&&Pe.includes(be)||D(be,1);for(let[be,se,We,et=2]of mc[U]||[]){let{positions:le,indices:yt}=cr(be),Nt=new Et;Nt.setAttribute("position",new Dt(le,3)),Nt.setIndex(new Dt(yt,1)),Nt.computeVertexNormals(),M(se,Nt,We,et,U===2?.62:1),h.at(-1).userData.key=be}_c(U,(be,se,We,et)=>M(be,se,We,2,et)),R.addOutline(h);let[ye,Ne]=ur[U-1];ce("#title").textContent=ye,ce("#modelTitle").textContent=U+" \xB7 "+ye,ce("#prompt").textContent=Ne,Yu(),ce("#select").value=U,ce("#prev").disabled=U===1,ce("#next").disabled=U===39,ce("#layers").children[2].hidden=!h.some(be=>be.userData.kind===2),ce("#parts").scrollTop=0,window.scrollTo(0,0),G(0),document.title=U+" \xB7 "+ye+" | \u5C40\u90E8\u89E3\u5256\u5B66";try{localStorage.setItem("anatomy-last-question",String(U))}catch{}}ce("#reset").onclick=ce("#previewReset").onclick=()=>G(o),ce("#zoom").onclick=ce("#previewIn").onclick=()=>Je(1.32),ce("#back").onclick=ce("#previewOut").onclick=()=>Je(1/1.32),ce("#select").onchange=H=>Re(+H.target.value),ce("#prev").onclick=()=>Re(U-1),ce("#next").onclick=()=>Re(U+1),ce("#layers").querySelectorAll("button").forEach((H,ne)=>H.onclick=()=>{ce("#walls").value="",G(ne)}),ur.forEach(([H],ne)=>ce("#select").add(new Option(ne+1+"\u3000"+H,ne+1))),e.addEventListener("change",O),new ResizeObserver(B).observe(Ci);let J=new Set,ue=null,Ce=ce("#sheet");Pi.addEventListener("pointerdown",H=>{if(J.add(H.pointerId),f=J.size>1,ue=null,f||!ce("#model").open||H.pointerType!=="touch")return;let ne=Pi.getBoundingClientRect();(H.clientY-ne.top>ne.height*.76||!Oe(H))&&(ue={x:H.clientX,y:H.clientY,top:Ce.scrollTop,scroll:!1})},!0),Pi.addEventListener("pointermove",H=>{if(!J.has(H.pointerId)||(f=!0,!ue))return;let ne=H.clientX-ue.x,ie=H.clientY-ue.y;if(!ue.scroll&&Math.hypot(ne,ie)>7){if(Math.abs(ie)<Math.abs(ne)*1.25){ue=null;return}ue.scroll=!0}ue.scroll&&(Ce.scrollTop=ue.top-ie,H.stopImmediatePropagation())},!0);for(let H of["pointerup","pointercancel"])Pi.addEventListener(H,ne=>{J.delete(ne.pointerId),ue=null},!0);i.domElement.addEventListener("pointerup",H=>{if(f||!ce("#model").open)return;let ne=Oe(H);if(ne){let ie=ne.object.userData.name+(ne.object.userData.kind===2?" \xB7 \u793A\u610F":"");if(!x.has(ie))return;ee(ie),S.pins.set(ie,!0),I()}}),pr=Re;let ve=1;try{ve=Number(localStorage.getItem("anatomy-last-question"))||1}catch{}Re(hr[ve-1]?ve:1)}else{ce("#preview").hidden=!0,ce("#info").style.gridColumn="1/-1";let i=e=>{U=e;let[t,n]=ur[U-1];ce("#title").textContent=t,ce("#prompt").textContent=n,Yu(),ce("#select").value=U,ce("#prev").disabled=U===1,ce("#next").disabled=U===39};pr=i,ur.forEach(([e],t)=>ce("#select").add(new Option(t+1+"\u3000"+e,t+1))),ce("#select").onchange=e=>i(+e.target.value),ce("#prev").onclick=()=>i(U-1),ce("#next").onclick=()=>i(U+1),i(1)}})();

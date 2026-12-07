(()=>{var $p=Object.create;var Cu=Object.defineProperty;var jp=Object.getOwnPropertyDescriptor;var Qp=Object.getOwnPropertyNames;var tm=Object.getPrototypeOf,em=Object.prototype.hasOwnProperty;var fn=(n,t,e)=>()=>{if(e)throw e[0];try{return n&&(t=n(n=0)),t}catch(i){throw e=[i],i}};var Pu=(n,t)=>()=>{try{return t||n((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}};var nm=(n,t,e,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of Qp(t))!em.call(n,s)&&s!==e&&Cu(n,s,{get:()=>t[s],enumerable:!(i=jp(t,s))||i.enumerable});return n};var im=(n,t,e)=>(e=n!=null?$p(tm(n)):{},nm(t||!n||!n.__esModule?Cu(e,"default",{value:n,enumerable:!0}):e,n));function sm(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function rm(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Hs(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Qf(){let n=Hs("canvas");return n.style.display="block",n}function Pr(...n){let t="THREE."+n.shift();Gs?Gs("log",t,...n):console.log(t,...n)}function td(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Bt(...n){n=td(n);let t="THREE."+n.shift();if(Gs)Gs("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Zt(...n){n=td(n);let t="THREE."+n.shift();if(Gs)Gs("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function ji(...n){let t=n.join(" ");t in Iu||(Iu[t]=!0,Bt(...n))}function ed(n,t,e){return new Promise(function(i,s){function o(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:i()}}setTimeout(o,e)})}function Qn(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return($e[n&255]+$e[n>>8&255]+$e[n>>16&255]+$e[n>>24&255]+"-"+$e[t&255]+$e[t>>8&255]+"-"+$e[t>>16&15|64]+$e[t>>24&255]+"-"+$e[e&63|128]+$e[e>>8&255]+"-"+$e[e>>16&255]+$e[e>>24&255]+$e[i&255]+$e[i>>8&255]+$e[i>>16&255]+$e[i>>24&255]).toLowerCase()}function re(n,t,e){return Math.max(t,Math.min(e,n))}function sh(n,t){return(n%t+t)%t}function om(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function am(n,t,e){return n!==t?(e-n)/(t-n):0}function wr(n,t,e){return(1-e)*n+e*t}function lm(n,t,e,i){return wr(n,t,1-Math.exp(-e*i))}function cm(n,t=1){return t-Math.abs(sh(n,t*2)-t)}function hm(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function um(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function fm(n,t){return n+Math.floor(Math.random()*(t-n+1))}function dm(n,t){return n+Math.random()*(t-n)}function pm(n){return n*(.5-Math.random())}function mm(n){n!==void 0&&(Ru=n);let t=Ru+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function gm(n){return n*Ar}function _m(n){return n*es}function xm(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function ym(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function rh(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function vm(n,t,e,i,s){let o=Math.cos,a=Math.sin,c=o(e/2),h=a(e/2),f=o((t+i)/2),p=a((t+i)/2),m=o((t-i)/2),g=a((t-i)/2),x=o((i-t)/2),S=a((i-t)/2);switch(s){case"XYX":n.set(c*p,h*m,h*g,c*f);break;case"YZY":n.set(h*g,c*p,h*m,c*f);break;case"ZXZ":n.set(h*m,h*g,c*p,c*f);break;case"XZX":n.set(c*p,h*S,h*x,c*f);break;case"YXY":n.set(h*x,c*p,h*S,c*f);break;case"ZYZ":n.set(h*S,h*x,c*p,c*f);break;default:Bt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function _l(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function oh(n,t){if(t.constructor===Float32Array)return n;let e=_l(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function ah(n,t){if(t.constructor===Float32Array)return n;let e=_l(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}function Sm(){let n={enabled:!0,workingColorSpace:sn,spaces:{},convert:function(s,o,a){return this.enabled===!1||o===a||!o||!a||(this.spaces[o].transfer===pe&&(s.r=ui(s.r),s.g=ui(s.g),s.b=ui(s.b)),this.spaces[o].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[o].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===pe&&(s.r=Us(s.r),s.g=Us(s.g),s.b=Us(s.b))),s},workingToColorSpace:function(s,o){return this.convert(s,this.workingColorSpace,o)},colorSpaceToWorking:function(s,o){return this.convert(s,o,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ei?Cr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,o=this.workingColorSpace){return s.fromArray(this.spaces[o].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,o,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[o].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[sn]:{primaries:t,whitePoint:i,transfer:Cr,toXYZ:Nu,fromXYZ:Du,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Fe},outputColorSpaceConfig:{drawingBufferColorSpace:Fe}},[Fe]:{primaries:t,whitePoint:i,transfer:pe,toXYZ:Nu,fromXYZ:Du,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Fe}}}),n}function ui(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Us(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}function Zl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?fa.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Bt("Texture: Unable to serialize Texture."),{})}function $l(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}function rc(n,t,e,i,s){for(let o=0,a=n.length-3;o<=a;o+=3){Ji.fromArray(n,o);let c=s.x*Math.abs(Ji.x)+s.y*Math.abs(Ji.y)+s.z*Math.abs(Ji.z),h=t.dot(Ji),f=e.dot(Ji),p=i.dot(Ji);if(Math.max(-Math.max(h,f,p),Math.min(h,f,p))>c)return!1}return!0}function Vu(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Qn()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}function Um(n,t,e,i,s,o,a,c){let h;if(t.side===an?h=i.intersectTriangle(a,o,s,!0,c):h=i.intersectTriangle(s,o,a,t.side===$n,c),h===null)return null;Xo.copy(c),Xo.applyMatrix4(n.matrixWorld);let f=e.ray.origin.distanceTo(Xo);return f<e.near||f>e.far?null:{distance:f,point:Xo.clone(),object:n}}function Wo(n,t,e,i,s,o,a,c,h,f){n.getVertexPosition(c,zo),n.getVertexPosition(h,Ho),n.getVertexPosition(f,Go);let p=Um(n,t,e,i,zo,Ho,Go,Yu);if(p){let m=new G;Oi.getBarycoord(Yu,zo,Ho,Go,m),s&&(p.uv=Oi.getInterpolatedAttribute(s,c,h,f,m,new Ht)),o&&(p.uv1=Oi.getInterpolatedAttribute(o,c,h,f,m,new Ht)),a&&(p.normal=Oi.getInterpolatedAttribute(a,c,h,f,m,new G),p.normal.dot(i.direction)>0&&p.normal.multiplyScalar(-1));let g={a:c,b:h,c:f,normal:new G,materialIndex:0};Oi.getNormal(zo,Ho,Go,g.normal),p.face=g,p.barycoord=m}return p}function Ko(n,t,e,i,s,o,a){let c=n.geometry.attributes.position;if(ga.fromBufferAttribute(c,s),_a.fromBufferAttribute(c,o),e.distanceSqToSegment(ga,_a,dc,nf)>i)return;dc.applyMatrix4(n.matrixWorld);let f=t.ray.origin.distanceTo(dc);if(!(f<t.near||f>t.far))return{distance:f,point:nf.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}function af(n,t,e,i,s,o,a){let c=Sc.distanceSqToPoint(n);if(c<e){let h=new G;Sc.closestPointToPoint(n,h),h.applyMatrix4(i);let f=s.ray.origin.distanceTo(h);if(f<s.near||f>s.far)return;o.push({distance:f,distanceToRay:Math.sqrt(c),point:h,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}function Gm(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,o=sd(n,0,s,e,!0),a=[];if(!o||o.next===o.prev)return a;let c,h,f;if(i&&(o=qm(n,t,o,e)),n.length>80*e){c=n[0],h=n[1];let p=c,m=h;for(let g=e;g<s;g+=e){let x=n[g],S=n[g+1];x<c&&(c=x),S<h&&(h=S),x>p&&(p=x),S>m&&(m=S)}f=Math.max(p-c,m-h),f=f!==0?32767/f:0}return Gr(o,a,e,c,h,f,0),a}function sd(n,t,e,i,s){let o;if(s===sg(n,t,e,i)>0)for(let a=t;a<e;a+=i)o=lf(a/i|0,n[a],n[a+1],o);else for(let a=e-i;a>=t;a-=i)o=lf(a/i|0,n[a],n[a+1],o);return o&&$s(o,o.next)&&(Xr(o),o=o.next),o}function rs(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&($s(e,e.next)||Ee(e.prev,e,e.next)===0)){if(Xr(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Gr(n,t,e,i,s,o,a){if(!n)return;!a&&o&&jm(n,i,s,o);let c=n;for(;n.prev!==n.next;){let h=n.prev,f=n.next;if(o?Xm(n,i,s,o):Vm(n)){t.push(h.i,n.i,f.i),Xr(n),n=f.next,c=f.next;continue}if(n=f,n===c){a?a===1?(n=Wm(rs(n),t),Gr(n,t,e,i,s,o,2)):a===2&&Ym(n,t,e,i,s,o):Gr(rs(n),t,e,i,s,o,1);break}}}function Vm(n){let t=n.prev,e=n,i=n.next;if(Ee(t,e,i)>=0)return!1;let s=t.x,o=e.x,a=i.x,c=t.y,h=e.y,f=i.y,p=Math.min(s,o,a),m=Math.min(c,h,f),g=Math.max(s,o,a),x=Math.max(c,h,f),S=i.next;for(;S!==t;){if(S.x>=p&&S.x<=g&&S.y>=m&&S.y<=x&&Tr(s,c,o,h,a,f,S.x,S.y)&&Ee(S.prev,S,S.next)>=0)return!1;S=S.next}return!0}function Xm(n,t,e,i){let s=n.prev,o=n,a=n.next;if(Ee(s,o,a)>=0)return!1;let c=s.x,h=o.x,f=a.x,p=s.y,m=o.y,g=a.y,x=Math.min(c,h,f),S=Math.min(p,m,g),M=Math.max(c,h,f),y=Math.max(p,m,g),v=Mc(x,S,t,e,i),A=Mc(M,y,t,e,i),P=n.prevZ,E=n.nextZ;for(;P&&P.z>=v&&E&&E.z<=A;){if(P.x>=x&&P.x<=M&&P.y>=S&&P.y<=y&&P!==s&&P!==a&&Tr(c,p,h,m,f,g,P.x,P.y)&&Ee(P.prev,P,P.next)>=0||(P=P.prevZ,E.x>=x&&E.x<=M&&E.y>=S&&E.y<=y&&E!==s&&E!==a&&Tr(c,p,h,m,f,g,E.x,E.y)&&Ee(E.prev,E,E.next)>=0))return!1;E=E.nextZ}for(;P&&P.z>=v;){if(P.x>=x&&P.x<=M&&P.y>=S&&P.y<=y&&P!==s&&P!==a&&Tr(c,p,h,m,f,g,P.x,P.y)&&Ee(P.prev,P,P.next)>=0)return!1;P=P.prevZ}for(;E&&E.z<=A;){if(E.x>=x&&E.x<=M&&E.y>=S&&E.y<=y&&E!==s&&E!==a&&Tr(c,p,h,m,f,g,E.x,E.y)&&Ee(E.prev,E,E.next)>=0)return!1;E=E.nextZ}return!0}function Wm(n,t){let e=n;do{let i=e.prev,s=e.next.next;!$s(i,s)&&od(i,e,e.next,s)&&Vr(i,s)&&Vr(s,i)&&(t.push(i.i,e.i,s.i),Xr(e),Xr(e.next),e=n=s),e=e.next}while(e!==n);return rs(e)}function Ym(n,t,e,i,s,o){let a=n;do{let c=a.next.next;for(;c!==a.prev;){if(a.i!==c.i&&eg(a,c)){let h=ad(a,c);a=rs(a,a.next),h=rs(h,h.next),Gr(a,t,e,i,s,o,0),Gr(h,t,e,i,s,o,0);return}c=c.next}a=a.next}while(a!==n)}function qm(n,t,e,i){let s=[];for(let o=0,a=t.length;o<a;o++){let c=t[o]*i,h=o<a-1?t[o+1]*i:n.length,f=sd(n,c,h,i,!1);f===f.next&&(f.steiner=!0),s.push(tg(f))}s.sort(Zm);for(let o=0;o<s.length;o++)e=Jm(s[o],e);return e}function Zm(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function Jm(n,t){let e=Km(n,t);if(!e)return t;let i=ad(e,n);return rs(i,i.next),rs(e,e.next)}function Km(n,t){let e=t,i=n.x,s=n.y,o=-1/0,a;if($s(n,e))return e;do{if($s(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let m=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(m<=i&&m>o&&(o=m,a=e.x<e.next.x?e:e.next,m===i))return a}e=e.next}while(e!==t);if(!a)return null;let c=a,h=a.x,f=a.y,p=1/0;e=a;do{if(i>=e.x&&e.x>=h&&i!==e.x&&rd(s<f?i:o,s,h,f,s<f?o:i,s,e.x,e.y)){let m=Math.abs(s-e.y)/(i-e.x);Vr(e,n)&&(m<p||m===p&&(e.x>a.x||e.x===a.x&&$m(a,e)))&&(a=e,p=m)}e=e.next}while(e!==c);return a}function $m(n,t){return Ee(n.prev,n,t.prev)<0&&Ee(t.next,n,n.next)<0}function jm(n,t,e,i){let s=n;do s.z===0&&(s.z=Mc(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Qm(s)}function Qm(n){let t,e=1;do{let i=n,s;n=null;let o=null;for(t=0;i;){t++;let a=i,c=0;for(let f=0;f<e&&(c++,a=a.nextZ,!!a);f++);let h=e;for(;c>0||h>0&&a;)c!==0&&(h===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,c--):(s=a,a=a.nextZ,h--),o?o.nextZ=s:n=s,s.prevZ=o,o=s;i=a}o.nextZ=null,e*=2}while(t>1);return n}function Mc(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function tg(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function rd(n,t,e,i,s,o,a,c){return(s-a)*(t-c)>=(n-a)*(o-c)&&(n-a)*(i-c)>=(e-a)*(t-c)&&(e-a)*(o-c)>=(s-a)*(i-c)}function Tr(n,t,e,i,s,o,a,c){return!(n===a&&t===c)&&rd(n,t,e,i,s,o,a,c)}function eg(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!ng(n,t)&&(Vr(n,t)&&Vr(t,n)&&ig(n,t)&&(Ee(n.prev,n,t.prev)||Ee(n,t.prev,t))||$s(n,t)&&Ee(n.prev,n,n.next)>0&&Ee(t.prev,t,t.next)>0)}function Ee(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function $s(n,t){return n.x===t.x&&n.y===t.y}function od(n,t,e,i){let s=ta(Ee(n,t,e)),o=ta(Ee(n,t,i)),a=ta(Ee(e,i,n)),c=ta(Ee(e,i,t));return!!(s!==o&&a!==c||s===0&&Qo(n,e,t)||o===0&&Qo(n,i,t)||a===0&&Qo(e,n,i)||c===0&&Qo(e,t,i))}function Qo(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function ta(n){return n>0?1:n<0?-1:0}function ng(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&od(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Vr(n,t){return Ee(n.prev,n,n.next)<0?Ee(n,t,n.next)>=0&&Ee(n,n.prev,t)>=0:Ee(n,t,n.prev)<0||Ee(n,n.next,t)<0}function ig(n,t){let e=n,i=!1,s=(n.x+t.x)/2,o=(n.y+t.y)/2;do e.y>o!=e.next.y>o&&e.next.y!==e.y&&s<(e.next.x-e.x)*(o-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function ad(n,t){let e=bc(n.i,n.x,n.y),i=bc(t.i,t.x,t.y),s=n.next,o=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,o.next=i,i.prev=o,i}function lf(n,t,e,i){let s=bc(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Xr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function bc(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function sg(n,t,e,i){let s=0;for(let o=t,a=e-i;o<e;o+=i)s+=(n[a]-n[o])*(n[o+1]+n[a+1]),a=o;return s}function cf(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function hf(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}function ps(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(uf(s))s.isRenderTargetTexture?(Bt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(uf(s[0])){let o=[];for(let a=0,c=s.length;a<c;a++)o[a]=s[a].clone();t[e][i]=o}else t[e][i]=s.slice();else t[e][i]=s}}return t}function tn(n){let t={};for(let e=0;e<n.length;e++){let i=ps(n[e]);for(let s in i)t[s]=i[s]}return t}function uf(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function rg(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function lh(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:se.workingColorSpace}function Di(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Er(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}function lg(n){function t(s,o){return n[s]-n[o]}let e=n.length,i=new Array(e);for(let s=0;s!==e;++s)i[s]=s;return i.sort(t),i}function ff(n,t,e){let i=n.length,s=new n.constructor(i);for(let o=0,a=0;a!==i;++o){let c=e[o]*t;for(let h=0;h!==t;++h)s[a++]=n[c+h]}return s}function cg(n,t,e,i){let s=1,o=n[0];for(;o!==void 0&&o[i]===void 0;)o=n[s++];if(o===void 0)return;let a=o[i];if(a!==void 0)if(Array.isArray(a))do a=o[i],a!==void 0&&(t.push(o.time),e.push(...a)),o=n[s++];while(o!==void 0);else if(a.toArray!==void 0)do a=o[i],a!==void 0&&(t.push(o.time),a.toArray(e,e.length)),o=n[s++];while(o!==void 0);else do a=o[i],a!==void 0&&(t.push(o.time),e.push(a)),o=n[s++];while(o!==void 0)}function cd(n,t,e,i,s){let o=1-n;return o*o*o*t+3*o*o*n*e+3*o*n*n*i+n*n*n*s}function hg(n,t,e,i,s){let o=1-n;return 3*o*o*(e-t)+6*o*n*(i-e)+3*n*n*(s-i)}function ug(n,t,e,i,s){let o=(n-t)/(s-t);for(let a=0;a<8;a++){let c=cd(o,t,e,i,s)-n;if(Math.abs(c)<1e-10)break;let h=hg(o,t,e,i,s);if(Math.abs(h)<1e-10)break;o=Math.max(0,Math.min(1,o-c/h))}return o}function df(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function pf(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}function fg(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return vi;case"vector":case"vector2":case"vector3":case"vector4":return Bi;case"color":return Yr;case"quaternion":return Si;case"bool":case"boolean":return yi;case"string":return Mi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function dg(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let t=fg(n.type);if(n.times===void 0){let i=[],s=[];cg(n.keys,i,s,"value"),n.times=i,n.values=s}let e;return t.parse!==void 0?e=t.parse(n):e=new t(n.name,n.times,n.values,n.interpolation),Er(n.settings)&&(e.settings={inTangents:Di(n.settings.inTangents,Float32Array),outTangents:Di(n.settings.outTangents,Float32Array)}),e}function mf(n){try{let t=n.slice(n.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}function uh(n,t,e,i){let s=Mg(i);switch(e){case Kc:return n*t;case Fa:return n*t/s.components*s.byteLength;case Ua:return n*t/s.components*s.byteLength;case Gi:return n*t*2/s.components*s.byteLength;case Ba:return n*t*2/s.components*s.byteLength;case $c:return n*t*3/s.components*s.byteLength;case Nn:return n*t*4/s.components*s.byteLength;case ka:return n*t*4/s.components*s.byteLength;case no:case io:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case so:case ro:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ha:case Va:return Math.max(n,16)*Math.max(t,8)/4;case za:case Ga:return Math.max(n,8)*Math.max(t,8)/2;case Xa:case Wa:case qa:case Za:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ya:case oo:case Ja:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ka:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case $a:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case ja:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Qa:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case tl:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case el:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case nl:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case il:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case sl:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case rl:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case ol:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case al:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case ll:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case cl:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case hl:case ul:case fl:return Math.ceil(n/4)*Math.ceil(t/4)*16;case dl:case pl:return Math.ceil(n/4)*Math.ceil(t/4)*8;case ao:case ml:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Mg(n){switch(n){case _n:case Yc:return{byteLength:1,components:1};case or:case qc:case Vn:return{byteLength:2,components:1};case Da:case Oa:return{byteLength:2,components:4};case Gn:case Na:case En:return{byteLength:4,components:1};case Zc:case Jc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}var zi,Hi,vf,Rc,Sf,eo,Mf,nr,$n,an,Rn,cs,ir,Lc,Nc,Dc,bf,hs,Tf,Ef,Af,wf,Cf,Pf,If,Rf,Oc,Fc,Lf,Nf,Df,Of,Ff,Uf,Bf,kf,zf,ra,oa,aa,Bs,la,ca,ha,ua,Uc,Hf,Gf,jn,Bc,kc,zc,Hc,Gc,Vc,Xc,gc,Vf,Wc,us,sr,Ia,Ra,Fi,Cn,ks,Ie,La,fs,ke,rr,Ln,_n,Yc,qc,or,Na,Gn,En,Vn,Da,Oa,ds,Zc,Jc,Kc,$c,Nn,fi,Ti,Fa,Ua,Gi,Ba,ka,no,io,so,ro,za,Ha,Ga,Va,Xa,Wa,Ya,qa,Za,oo,Ja,Ka,$a,ja,Qa,tl,el,nl,il,sl,rl,ol,al,ll,cl,hl,ul,fl,dl,pl,ao,ml,Qi,ts,ia,_c,xc,yc,vc,Xf,jc,lo,ar,Wf,gl,Yf,Ei,Fe,sn,Cr,pe,sa,qf,Zf,Jf,Kf,Qc,$f,jf,th,eh,nh,ih,Pn,zs,Iu,Gs,nd,Hn,$e,Ru,Ar,es,lr,fh,Ht,Qe,dh,G,Yl,Lu,ph,jt,ql,Nu,Du,se,bs,fa,Mm,Vs,bm,Jl,Xe,mh,_e,da,Tn,Ir,pa,Pa,te,Ts,Bn,Tm,Em,Pi,Io,Sn,Ou,Fu,di,Rr,Am,Uu,Es,ri,Ro,gr,wm,Cm,Bu,ku,zu,Hu,Pm,As,Kl,Te,dn,Im,Xs,id,Ii,Lo,Xt,je,Lr,kn,oi,jl,ai,ws,Cs,Gu,Ql,tc,ec,nc,ic,sc,Oi,rn,li,zn,No,Ps,Is,Rs,Ri,Li,Zi,_r,Do,Oo,Ji,De,Fo,Rm,Be,Nr,Dr,qe,Lm,xr,oc,pn,Nm,wn,ac,Ls,Mn,yr,Ve,We,Ws,nn,Ys,lc,Dm,Om,bn,Fm,mn,ci,cc,Uo,Bo,pi,In,Xu,Ki,ko,Wu,zo,Ho,Go,hc,Vo,Yu,Xo,Ye,vr,qu,Zu,Bm,Ju,Yo,uc,Ku,fc,Or,qs,Zs,$u,km,Fr,mi,Ns,ju,qo,Qu,zm,Sr,Mr,Ur,$i,Hm,Zo,Ui,tf,ma,gi,ga,_a,ef,br,Jo,dc,nf,ns,sf,rf,is,ss,Js,of,Sc,$o,jo,Br,kr,_i,zr,Hr,Ks,Tc,Wr,os,ld,og,ag,Zn,xa,xi,on,ya,va,Jn,Sa,Ma,ba,Ta,gn,yi,Yr,vi,Ea,Si,Mi,Bi,qr,qn,Aa,hd,Kn,hi,Ec,js,Ds,wa,Zr,as,Jr,pc,gf,_f,Qs,ea,na,Yn,Kr,Ni,xf,yf,Ue,Ac,$r,wc,jr,ls,Cc,ki,bi,mc,Qr,Os,Fs,tr,Ca,ch,pg,hh,mg,gg,_g,xg,yg,vg,Sg,Pc,ye,dS,er,gh,Ic,to,_h=fn(()=>{zi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Hi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},vf=0,Rc=1,Sf=2,eo=1,Mf=2,nr=3,$n=0,an=1,Rn=2,cs=0,ir=1,Lc=2,Nc=3,Dc=4,bf=5,hs=100,Tf=101,Ef=102,Af=103,wf=104,Cf=200,Pf=201,If=202,Rf=203,Oc=204,Fc=205,Lf=206,Nf=207,Df=208,Of=209,Ff=210,Uf=211,Bf=212,kf=213,zf=214,ra=0,oa=1,aa=2,Bs=3,la=4,ca=5,ha=6,ua=7,Uc=0,Hf=1,Gf=2,jn=0,Bc=1,kc=2,zc=3,Hc=4,Gc=5,Vc=6,Xc=7,gc="attached",Vf="detached",Wc=300,us=301,sr=302,Ia=303,Ra=304,Fi=1e3,Cn=1001,ks=1002,Ie=1003,La=1004,fs=1005,ke=1006,rr=1007,Ln=1008,_n=1009,Yc=1010,qc=1011,or=1012,Na=1013,Gn=1014,En=1015,Vn=1016,Da=1017,Oa=1018,ds=1020,Zc=35902,Jc=35899,Kc=1021,$c=1022,Nn=1023,fi=1026,Ti=1027,Fa=1028,Ua=1029,Gi=1030,Ba=1031,ka=1033,no=33776,io=33777,so=33778,ro=33779,za=35840,Ha=35841,Ga=35842,Va=35843,Xa=36196,Wa=37492,Ya=37496,qa=37488,Za=37489,oo=37490,Ja=37491,Ka=37808,$a=37809,ja=37810,Qa=37811,tl=37812,el=37813,nl=37814,il=37815,sl=37816,rl=37817,ol=37818,al=37819,ll=37820,cl=37821,hl=36492,ul=36494,fl=36495,dl=36283,pl=36284,ao=36285,ml=36286,Qi=2300,ts=2301,ia=2302,_c=2303,xc=2400,yc=2401,vc=2402,Xf=2500,jc=0,lo=1,ar=2,Wf=3200,gl=0,Yf=1,Ei="",Fe="srgb",sn="srgb-linear",Cr="linear",pe="srgb",sa=7680,qf=519,Zf=512,Jf=513,Kf=514,Qc=515,$f=516,jf=517,th=518,eh=519,nh=35044,ih="300 es",Pn=2e3,zs=2001;Iu={},Gs=null;nd={[ra]:ra,[aa]:ha,[la]:la,[Bs]:ca,[oa]:oa,[ha]:aa,[ua]:ua,[ca]:Bs},Hn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let o=s.indexOf(e);o!==-1&&s.splice(o,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let o=0,a=s.length;o<a;o++)s[o].call(this,t);t.target=null}}},$e=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ru=1234567,Ar=Math.PI/180,es=180/Math.PI;lr={DEG2RAD:Ar,RAD2DEG:es,generateUUID:Qn,clamp:re,euclideanModulo:sh,mapLinear:om,inverseLerp:am,lerp:wr,damp:lm,pingpong:cm,smoothstep:hm,smootherstep:um,randInt:fm,randFloat:dm,randFloatSpread:pm,seededRandom:mm,degToRad:gm,radToDeg:_m,isPowerOfTwo:xm,ceilPowerOfTwo:ym,floorPowerOfTwo:rh,setQuaternionFromProperEuler:vm,normalize:ah,denormalize:oh},fh=class fh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(re(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(re(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),o=this.x-t.x,a=this.y-t.y;return this.x=o*i-a*s+t.x,this.y=o*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};fh.prototype.isVector2=!0;Ht=fh,Qe=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,o,a,c){let h=i[s+0],f=i[s+1],p=i[s+2],m=i[s+3],g=o[a+0],x=o[a+1],S=o[a+2],M=o[a+3];if(m!==M||h!==g||f!==x||p!==S){let y=h*g+f*x+p*S+m*M;y<0&&(g=-g,x=-x,S=-S,M=-M,y=-y);let v=1-c;if(y<.9995){let A=Math.acos(y),P=Math.sin(A);v=Math.sin(v*A)/P,c=Math.sin(c*A)/P,h=h*v+g*c,f=f*v+x*c,p=p*v+S*c,m=m*v+M*c}else{h=h*v+g*c,f=f*v+x*c,p=p*v+S*c,m=m*v+M*c;let A=1/Math.sqrt(h*h+f*f+p*p+m*m);h*=A,f*=A,p*=A,m*=A}}t[e]=h,t[e+1]=f,t[e+2]=p,t[e+3]=m}static multiplyQuaternionsFlat(t,e,i,s,o,a){let c=i[s],h=i[s+1],f=i[s+2],p=i[s+3],m=o[a],g=o[a+1],x=o[a+2],S=o[a+3];return t[e]=c*S+p*m+h*x-f*g,t[e+1]=h*S+p*g+f*m-c*x,t[e+2]=f*S+p*x+c*g-h*m,t[e+3]=p*S-c*m-h*g-f*x,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,o=t._z,a=t._order,c=Math.cos,h=Math.sin,f=c(i/2),p=c(s/2),m=c(o/2),g=h(i/2),x=h(s/2),S=h(o/2);switch(a){case"XYZ":this._x=g*p*m+f*x*S,this._y=f*x*m-g*p*S,this._z=f*p*S+g*x*m,this._w=f*p*m-g*x*S;break;case"YXZ":this._x=g*p*m+f*x*S,this._y=f*x*m-g*p*S,this._z=f*p*S-g*x*m,this._w=f*p*m+g*x*S;break;case"ZXY":this._x=g*p*m-f*x*S,this._y=f*x*m+g*p*S,this._z=f*p*S+g*x*m,this._w=f*p*m-g*x*S;break;case"ZYX":this._x=g*p*m-f*x*S,this._y=f*x*m+g*p*S,this._z=f*p*S-g*x*m,this._w=f*p*m+g*x*S;break;case"YZX":this._x=g*p*m+f*x*S,this._y=f*x*m+g*p*S,this._z=f*p*S-g*x*m,this._w=f*p*m-g*x*S;break;case"XZY":this._x=g*p*m-f*x*S,this._y=f*x*m-g*p*S,this._z=f*p*S+g*x*m,this._w=f*p*m+g*x*S;break;default:Bt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],o=e[8],a=e[1],c=e[5],h=e[9],f=e[2],p=e[6],m=e[10],g=i+c+m;if(g>0){let x=.5/Math.sqrt(g+1);this._w=.25/x,this._x=(p-h)*x,this._y=(o-f)*x,this._z=(a-s)*x}else if(i>c&&i>m){let x=2*Math.sqrt(1+i-c-m);this._w=(p-h)/x,this._x=.25*x,this._y=(s+a)/x,this._z=(o+f)/x}else if(c>m){let x=2*Math.sqrt(1+c-i-m);this._w=(o-f)/x,this._x=(s+a)/x,this._y=.25*x,this._z=(h+p)/x}else{let x=2*Math.sqrt(1+m-i-c);this._w=(a-s)/x,this._x=(o+f)/x,this._y=(h+p)/x,this._z=.25*x}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(re(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,o=t._z,a=t._w,c=e._x,h=e._y,f=e._z,p=e._w;return this._x=i*p+a*c+s*f-o*h,this._y=s*p+a*h+o*c-i*f,this._z=o*p+a*f+i*h-s*c,this._w=a*p-i*c-s*h-o*f,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,o=t._z,a=t._w,c=this.dot(t);c<0&&(i=-i,s=-s,o=-o,a=-a,c=-c);let h=1-e;if(c<.9995){let f=Math.acos(c),p=Math.sin(f);h=Math.sin(h*f)/p,e=Math.sin(e*f)/p,this._x=this._x*h+i*e,this._y=this._y*h+s*e,this._z=this._z*h+o*e,this._w=this._w*h+a*e,this._onChangeCallback()}else this._x=this._x*h+i*e,this._y=this._y*h+s*e,this._z=this._z*h+o*e,this._w=this._w*h+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),o=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},dh=class dh{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Lu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Lu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[3]*i+o[6]*s,this.y=o[1]*e+o[4]*i+o[7]*s,this.z=o[2]*e+o[5]*i+o[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,o=t.elements,a=1/(o[3]*e+o[7]*i+o[11]*s+o[15]);return this.x=(o[0]*e+o[4]*i+o[8]*s+o[12])*a,this.y=(o[1]*e+o[5]*i+o[9]*s+o[13])*a,this.z=(o[2]*e+o[6]*i+o[10]*s+o[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,o=t.x,a=t.y,c=t.z,h=t.w,f=2*(a*s-c*i),p=2*(c*e-o*s),m=2*(o*i-a*e);return this.x=e+h*f+a*m-c*p,this.y=i+h*p+c*f-o*m,this.z=s+h*m+o*p-a*f,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s,this.y=o[1]*e+o[5]*i+o[9]*s,this.z=o[2]*e+o[6]*i+o[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this.z=re(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this.z=re(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(re(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,o=t.z,a=e.x,c=e.y,h=e.z;return this.x=s*h-o*c,this.y=o*a-i*h,this.z=i*c-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Yl.copy(this).projectOnVector(t),this.sub(Yl)}reflect(t){return this.sub(Yl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(re(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};dh.prototype.isVector3=!0;G=dh,Yl=new G,Lu=new Qe,ph=class ph{constructor(t,e,i,s,o,a,c,h,f){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,o,a,c,h,f)}set(t,e,i,s,o,a,c,h,f){let p=this.elements;return p[0]=t,p[1]=s,p[2]=c,p[3]=e,p[4]=o,p[5]=h,p[6]=i,p[7]=a,p[8]=f,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,o=this.elements,a=i[0],c=i[3],h=i[6],f=i[1],p=i[4],m=i[7],g=i[2],x=i[5],S=i[8],M=s[0],y=s[3],v=s[6],A=s[1],P=s[4],E=s[7],N=s[2],L=s[5],b=s[8];return o[0]=a*M+c*A+h*N,o[3]=a*y+c*P+h*L,o[6]=a*v+c*E+h*b,o[1]=f*M+p*A+m*N,o[4]=f*y+p*P+m*L,o[7]=f*v+p*E+m*b,o[2]=g*M+x*A+S*N,o[5]=g*y+x*P+S*L,o[8]=g*v+x*E+S*b,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],o=t[3],a=t[4],c=t[5],h=t[6],f=t[7],p=t[8];return e*a*p-e*c*f-i*o*p+i*c*h+s*o*f-s*a*h}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],o=t[3],a=t[4],c=t[5],h=t[6],f=t[7],p=t[8],m=p*a-c*f,g=c*h-p*o,x=f*o-a*h,S=e*m+i*g+s*x;if(S===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/S;return t[0]=m*M,t[1]=(s*f-p*i)*M,t[2]=(c*i-s*a)*M,t[3]=g*M,t[4]=(p*e-s*h)*M,t[5]=(s*o-c*e)*M,t[6]=x*M,t[7]=(i*h-f*e)*M,t[8]=(a*e-i*o)*M,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,o,a,c){let h=Math.cos(o),f=Math.sin(o);return this.set(i*h,i*f,-i*(h*a+f*c)+a+t,-s*f,s*h,-s*(-f*a+h*c)+c+e,0,0,1),this}scale(t,e){return ji("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ql.makeScale(t,e)),this}rotate(t){return ji("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ql.makeRotation(-t)),this}translate(t,e){return ji("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ql.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};ph.prototype.isMatrix3=!0;jt=ph,ql=new jt,Nu=new jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Du=new jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);se=Sm();fa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{bs===void 0&&(bs=Hs("canvas")),bs.width=t.width,bs.height=t.height;let s=bs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=bs}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Hs("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),o=s.data;for(let a=0;a<o.length;a++)o[a]=ui(o[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(ui(e[i]/255)*255):e[i]=ui(e[i]);return{data:e,width:t.width,height:t.height}}else return Bt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Mm=0,Vs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Mm++}),this.uuid=Qn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let a=0,c=s.length;a<c;a++)s[a].isDataTexture?o.push(Zl(s[a].image)):o.push(Zl(s[a]))}else o=Zl(s);i.url=o}return e||(t.images[this.uuid]=i),i}};bm=0,Jl=new G,Xe=class n extends Hn{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Cn,s=Cn,o=ke,a=Ln,c=Nn,h=_n,f=n.DEFAULT_ANISOTROPY,p=Ei){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:bm++}),this.uuid=Qn(),this.name="",this.source=new Vs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=o,this.minFilter=a,this.anisotropy=f,this.format=c,this.internalFormat=null,this.type=h,this.offset=new Ht(0,0),this.repeat=new Ht(1,1),this.center=new Ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new jt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Jl).x}get height(){return this.source.getSize(Jl).y}get depth(){return this.source.getSize(Jl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Bt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Bt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Wc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Fi:t.x=t.x-Math.floor(t.x);break;case Cn:t.x=t.x<0?0:1;break;case ks:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Fi:t.y=t.y-Math.floor(t.y);break;case Cn:t.y=t.y<0?0:1;break;case ks:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Xe.DEFAULT_IMAGE=null;Xe.DEFAULT_MAPPING=Wc;Xe.DEFAULT_ANISOTROPY=1;mh=class mh{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,o=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*o,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*o,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*o,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,o,h=t.elements,f=h[0],p=h[4],m=h[8],g=h[1],x=h[5],S=h[9],M=h[2],y=h[6],v=h[10];if(Math.abs(p-g)<.01&&Math.abs(m-M)<.01&&Math.abs(S-y)<.01){if(Math.abs(p+g)<.1&&Math.abs(m+M)<.1&&Math.abs(S+y)<.1&&Math.abs(f+x+v-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let P=(f+1)/2,E=(x+1)/2,N=(v+1)/2,L=(p+g)/4,b=(m+M)/4,R=(S+y)/4;return P>E&&P>N?P<.01?(i=0,s=.707106781,o=.707106781):(i=Math.sqrt(P),s=L/i,o=b/i):E>N?E<.01?(i=.707106781,s=0,o=.707106781):(s=Math.sqrt(E),i=L/s,o=R/s):N<.01?(i=.707106781,s=.707106781,o=0):(o=Math.sqrt(N),i=b/o,s=R/o),this.set(i,s,o,e),this}let A=Math.sqrt((y-S)*(y-S)+(m-M)*(m-M)+(g-p)*(g-p));return Math.abs(A)<.001&&(A=1),this.x=(y-S)/A,this.y=(m-M)/A,this.z=(g-p)/A,this.w=Math.acos((f+x+v-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this.z=re(this.z,t.z,e.z),this.w=re(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this.z=re(this.z,t,e),this.w=re(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(re(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};mh.prototype.isVector4=!0;_e=mh,da=class extends Hn{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ke,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new _e(0,0,t,e),this.scissorTest=!1,this.viewport=new _e(0,0,t,e),this.textures=[];let s=i.count;for(let o=0;o<s;o++)this.textures[o]=new Xe({width:t,height:e,depth:i.depth}),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ke,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Vs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Tn=class extends da{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Ir=class extends Xe{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ie,this.minFilter=Ie,this.wrapR=Cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},pa=class extends Xe{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ie,this.minFilter=Ie,this.wrapR=Cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}},Pa=class Pa{constructor(t,e,i,s,o,a,c,h,f,p,m,g,x,S,M,y){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,o,a,c,h,f,p,m,g,x,S,M,y)}set(t,e,i,s,o,a,c,h,f,p,m,g,x,S,M,y){let v=this.elements;return v[0]=t,v[4]=e,v[8]=i,v[12]=s,v[1]=o,v[5]=a,v[9]=c,v[13]=h,v[2]=f,v[6]=p,v[10]=m,v[14]=g,v[3]=x,v[7]=S,v[11]=M,v[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Pa().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Ts.setFromMatrixColumn(t,0).length(),o=1/Ts.setFromMatrixColumn(t,1).length(),a=1/Ts.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*o,e[5]=i[5]*o,e[6]=i[6]*o,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,o=t.z,a=Math.cos(i),c=Math.sin(i),h=Math.cos(s),f=Math.sin(s),p=Math.cos(o),m=Math.sin(o);if(t.order==="XYZ"){let g=a*p,x=a*m,S=c*p,M=c*m;e[0]=h*p,e[4]=-h*m,e[8]=f,e[1]=x+S*f,e[5]=g-M*f,e[9]=-c*h,e[2]=M-g*f,e[6]=S+x*f,e[10]=a*h}else if(t.order==="YXZ"){let g=h*p,x=h*m,S=f*p,M=f*m;e[0]=g+M*c,e[4]=S*c-x,e[8]=a*f,e[1]=a*m,e[5]=a*p,e[9]=-c,e[2]=x*c-S,e[6]=M+g*c,e[10]=a*h}else if(t.order==="ZXY"){let g=h*p,x=h*m,S=f*p,M=f*m;e[0]=g-M*c,e[4]=-a*m,e[8]=S+x*c,e[1]=x+S*c,e[5]=a*p,e[9]=M-g*c,e[2]=-a*f,e[6]=c,e[10]=a*h}else if(t.order==="ZYX"){let g=a*p,x=a*m,S=c*p,M=c*m;e[0]=h*p,e[4]=S*f-x,e[8]=g*f+M,e[1]=h*m,e[5]=M*f+g,e[9]=x*f-S,e[2]=-f,e[6]=c*h,e[10]=a*h}else if(t.order==="YZX"){let g=a*h,x=a*f,S=c*h,M=c*f;e[0]=h*p,e[4]=M-g*m,e[8]=S*m+x,e[1]=m,e[5]=a*p,e[9]=-c*p,e[2]=-f*p,e[6]=x*m+S,e[10]=g-M*m}else if(t.order==="XZY"){let g=a*h,x=a*f,S=c*h,M=c*f;e[0]=h*p,e[4]=-m,e[8]=f*p,e[1]=g*m+M,e[5]=a*p,e[9]=x*m-S,e[2]=S*m-x,e[6]=c*p,e[10]=M*m+g}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Tm,t,Em)}lookAt(t,e,i){let s=this.elements;return Sn.subVectors(t,e),Sn.lengthSq()===0&&(Sn.z=1),Sn.normalize(),Pi.crossVectors(i,Sn),Pi.lengthSq()===0&&(Math.abs(i.z)===1?Sn.x+=1e-4:Sn.z+=1e-4,Sn.normalize(),Pi.crossVectors(i,Sn)),Pi.normalize(),Io.crossVectors(Sn,Pi),s[0]=Pi.x,s[4]=Io.x,s[8]=Sn.x,s[1]=Pi.y,s[5]=Io.y,s[9]=Sn.y,s[2]=Pi.z,s[6]=Io.z,s[10]=Sn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,o=this.elements,a=i[0],c=i[4],h=i[8],f=i[12],p=i[1],m=i[5],g=i[9],x=i[13],S=i[2],M=i[6],y=i[10],v=i[14],A=i[3],P=i[7],E=i[11],N=i[15],L=s[0],b=s[4],R=s[8],W=s[12],z=s[1],V=s[5],K=s[9],et=s[13],k=s[2],tt=s[6],at=s[10],$=s[14],mt=s[3],Q=s[7],ct=s[11],dt=s[15];return o[0]=a*L+c*z+h*k+f*mt,o[4]=a*b+c*V+h*tt+f*Q,o[8]=a*R+c*K+h*at+f*ct,o[12]=a*W+c*et+h*$+f*dt,o[1]=p*L+m*z+g*k+x*mt,o[5]=p*b+m*V+g*tt+x*Q,o[9]=p*R+m*K+g*at+x*ct,o[13]=p*W+m*et+g*$+x*dt,o[2]=S*L+M*z+y*k+v*mt,o[6]=S*b+M*V+y*tt+v*Q,o[10]=S*R+M*K+y*at+v*ct,o[14]=S*W+M*et+y*$+v*dt,o[3]=A*L+P*z+E*k+N*mt,o[7]=A*b+P*V+E*tt+N*Q,o[11]=A*R+P*K+E*at+N*ct,o[15]=A*W+P*et+E*$+N*dt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],o=t[12],a=t[1],c=t[5],h=t[9],f=t[13],p=t[2],m=t[6],g=t[10],x=t[14],S=t[3],M=t[7],y=t[11],v=t[15],A=h*x-f*g,P=c*x-f*m,E=c*g-h*m,N=a*x-f*p,L=a*g-h*p,b=a*m-c*p;return e*(M*A-y*P+v*E)-i*(S*A-y*N+v*L)+s*(S*P-M*N+v*b)-o*(S*E-M*L+y*b)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],o=t[1],a=t[5],c=t[9],h=t[2],f=t[6],p=t[10];return e*(a*p-c*f)-i*(o*p-c*h)+s*(o*f-a*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],o=t[3],a=t[4],c=t[5],h=t[6],f=t[7],p=t[8],m=t[9],g=t[10],x=t[11],S=t[12],M=t[13],y=t[14],v=t[15],A=e*c-i*a,P=e*h-s*a,E=e*f-o*a,N=i*h-s*c,L=i*f-o*c,b=s*f-o*h,R=p*M-m*S,W=p*y-g*S,z=p*v-x*S,V=m*y-g*M,K=m*v-x*M,et=g*v-x*y,k=A*et-P*K+E*V+N*z-L*W+b*R;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let tt=1/k;return t[0]=(c*et-h*K+f*V)*tt,t[1]=(s*K-i*et-o*V)*tt,t[2]=(M*b-y*L+v*N)*tt,t[3]=(g*L-m*b-x*N)*tt,t[4]=(h*z-a*et-f*W)*tt,t[5]=(e*et-s*z+o*W)*tt,t[6]=(y*E-S*b-v*P)*tt,t[7]=(p*b-g*E+x*P)*tt,t[8]=(a*K-c*z+f*R)*tt,t[9]=(i*z-e*K-o*R)*tt,t[10]=(S*L-M*E+v*A)*tt,t[11]=(m*E-p*L-x*A)*tt,t[12]=(c*W-a*V-h*R)*tt,t[13]=(e*V-i*W+s*R)*tt,t[14]=(M*P-S*N-y*A)*tt,t[15]=(p*N-m*P+g*A)*tt,this}scale(t){let e=this.elements,i=t.x,s=t.y,o=t.z;return e[0]*=i,e[4]*=s,e[8]*=o,e[1]*=i,e[5]*=s,e[9]*=o,e[2]*=i,e[6]*=s,e[10]*=o,e[3]*=i,e[7]*=s,e[11]*=o,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),o=1-i,a=t.x,c=t.y,h=t.z,f=o*a,p=o*c;return this.set(f*a+i,f*c-s*h,f*h+s*c,0,f*c+s*h,p*c+i,p*h-s*a,0,f*h-s*c,p*h+s*a,o*h*h+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,o,a){return this.set(1,i,o,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,o=e._x,a=e._y,c=e._z,h=e._w,f=o+o,p=a+a,m=c+c,g=o*f,x=o*p,S=o*m,M=a*p,y=a*m,v=c*m,A=h*f,P=h*p,E=h*m,N=i.x,L=i.y,b=i.z;return s[0]=(1-(M+v))*N,s[1]=(x+E)*N,s[2]=(S-P)*N,s[3]=0,s[4]=(x-E)*L,s[5]=(1-(g+v))*L,s[6]=(y+A)*L,s[7]=0,s[8]=(S+P)*b,s[9]=(y-A)*b,s[10]=(1-(g+M))*b,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let o=this.determinantAffine();if(o===0)return i.set(1,1,1),e.identity(),this;let a=Ts.set(s[0],s[1],s[2]).length(),c=Ts.set(s[4],s[5],s[6]).length(),h=Ts.set(s[8],s[9],s[10]).length();o<0&&(a=-a),Bn.copy(this);let f=1/a,p=1/c,m=1/h;return Bn.elements[0]*=f,Bn.elements[1]*=f,Bn.elements[2]*=f,Bn.elements[4]*=p,Bn.elements[5]*=p,Bn.elements[6]*=p,Bn.elements[8]*=m,Bn.elements[9]*=m,Bn.elements[10]*=m,e.setFromRotationMatrix(Bn),i.x=a,i.y=c,i.z=h,this}makePerspective(t,e,i,s,o,a,c=Pn,h=!1){let f=this.elements,p=2*o/(e-t),m=2*o/(i-s),g=(e+t)/(e-t),x=(i+s)/(i-s),S,M;if(h)S=o/(a-o),M=a*o/(a-o);else if(c===Pn)S=-(a+o)/(a-o),M=-2*a*o/(a-o);else if(c===zs)S=-a/(a-o),M=-a*o/(a-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+c);return f[0]=p,f[4]=0,f[8]=g,f[12]=0,f[1]=0,f[5]=m,f[9]=x,f[13]=0,f[2]=0,f[6]=0,f[10]=S,f[14]=M,f[3]=0,f[7]=0,f[11]=-1,f[15]=0,this}makeOrthographic(t,e,i,s,o,a,c=Pn,h=!1){let f=this.elements,p=2/(e-t),m=2/(i-s),g=-(e+t)/(e-t),x=-(i+s)/(i-s),S,M;if(h)S=1/(a-o),M=a/(a-o);else if(c===Pn)S=-2/(a-o),M=-(a+o)/(a-o);else if(c===zs)S=-1/(a-o),M=-o/(a-o);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+c);return f[0]=p,f[4]=0,f[8]=0,f[12]=g,f[1]=0,f[5]=m,f[9]=0,f[13]=x,f[2]=0,f[6]=0,f[10]=S,f[14]=M,f[3]=0,f[7]=0,f[11]=0,f[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};Pa.prototype.isMatrix4=!0;te=Pa,Ts=new G,Bn=new te,Tm=new G(0,0,0),Em=new G(1,1,1),Pi=new G,Io=new G,Sn=new G,Ou=new te,Fu=new Qe,di=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,o=s[0],a=s[4],c=s[8],h=s[1],f=s[5],p=s[9],m=s[2],g=s[6],x=s[10];switch(e){case"XYZ":this._y=Math.asin(re(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-p,x),this._z=Math.atan2(-a,o)):(this._x=Math.atan2(g,f),this._z=0);break;case"YXZ":this._x=Math.asin(-re(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(c,x),this._z=Math.atan2(h,f)):(this._y=Math.atan2(-m,o),this._z=0);break;case"ZXY":this._x=Math.asin(re(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(-m,x),this._z=Math.atan2(-a,f)):(this._y=0,this._z=Math.atan2(h,o));break;case"ZYX":this._y=Math.asin(-re(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(g,x),this._z=Math.atan2(h,o)):(this._x=0,this._z=Math.atan2(-a,f));break;case"YZX":this._z=Math.asin(re(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-p,f),this._y=Math.atan2(-m,o)):(this._x=0,this._y=Math.atan2(c,x));break;case"XZY":this._z=Math.asin(-re(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(g,f),this._y=Math.atan2(c,o)):(this._x=Math.atan2(-p,x),this._y=0);break;default:Bt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Ou.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ou,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Fu.setFromEuler(this),this.setFromQuaternion(Fu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};di.DEFAULT_ORDER="XYZ";Rr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Am=0,Uu=new G,Es=new Qe,ri=new te,Ro=new G,gr=new G,wm=new G,Cm=new Qe,Bu=new G(1,0,0),ku=new G(0,1,0),zu=new G(0,0,1),Hu={type:"added"},Pm={type:"removed"},As={type:"childadded",child:null},Kl={type:"childremoved",child:null},Te=class n extends Hn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Am++}),this.uuid=Qn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new G,e=new di,i=new Qe,s=new G(1,1,1);function o(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(o),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new te},normalMatrix:{value:new jt}}),this.matrix=new te,this.matrixWorld=new te,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Rr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Es.setFromAxisAngle(t,e),this.quaternion.multiply(Es),this}rotateOnWorldAxis(t,e){return Es.setFromAxisAngle(t,e),this.quaternion.premultiply(Es),this}rotateX(t){return this.rotateOnAxis(Bu,t)}rotateY(t){return this.rotateOnAxis(ku,t)}rotateZ(t){return this.rotateOnAxis(zu,t)}translateOnAxis(t,e){return Uu.copy(t).applyQuaternion(this.quaternion),this.position.add(Uu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Bu,t)}translateY(t){return this.translateOnAxis(ku,t)}translateZ(t){return this.translateOnAxis(zu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ri.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Ro.copy(t):Ro.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),gr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ri.lookAt(gr,Ro,this.up):ri.lookAt(Ro,gr,this.up),this.quaternion.setFromRotationMatrix(ri),s&&(ri.extractRotation(s.matrixWorld),Es.setFromRotationMatrix(ri),this.quaternion.premultiply(Es.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Zt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Hu),As.child=t,this.dispatchEvent(As),As.child=null):Zt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Pm),Kl.child=t,this.dispatchEvent(Kl),Kl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ri.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ri.multiply(t.parent.matrixWorld)),t.applyMatrix4(ri),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Hu),As.child=t,this.dispatchEvent(As),As.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gr,t,wm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gr,Cm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,o=this.matrix.elements;o[12]+=e-o[0]*e-o[4]*i-o[8]*s,o[13]+=i-o[1]*e-o[5]*i-o[9]*s,o[14]+=s-o[2]*e-o[6]*i-o[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let o=this.children;for(let a=0,c=o.length;a<c;a++)o[a].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(c=>({...c,boundingBox:c.boundingBox?c.boundingBox.toJSON():void 0,boundingSphere:c.boundingSphere?c.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(c=>({...c})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function o(c,h){return c[h.uuid]===void 0&&(c[h.uuid]=h.toJSON(t)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(t.geometries,this.geometry);let c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){let h=c.shapes;if(Array.isArray(h))for(let f=0,p=h.length;f<p;f++){let m=h[f];o(t.shapes,m)}else o(t.shapes,h)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let c=[];for(let h=0,f=this.material.length;h<f;h++)c.push(o(t.materials,this.material[h]));s.material=c}else s.material=o(t.materials,this.material);if(this.children.length>0){s.children=[];for(let c=0;c<this.children.length;c++)s.children.push(this.children[c].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let c=0;c<this.animations.length;c++){let h=this.animations[c];s.animations.push(o(t.animations,h))}}if(e){let c=a(t.geometries),h=a(t.materials),f=a(t.textures),p=a(t.images),m=a(t.shapes),g=a(t.skeletons),x=a(t.animations),S=a(t.nodes);c.length>0&&(i.geometries=c),h.length>0&&(i.materials=h),f.length>0&&(i.textures=f),p.length>0&&(i.images=p),m.length>0&&(i.shapes=m),g.length>0&&(i.skeletons=g),x.length>0&&(i.animations=x),S.length>0&&(i.nodes=S)}return i.object=s,i;function a(c){let h=[];for(let f in c){let p=c[f];delete p.metadata,h.push(p)}return h}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Te.DEFAULT_UP=new G(0,1,0);Te.DEFAULT_MATRIX_AUTO_UPDATE=!0;Te.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;dn=class extends Te{constructor(){super(),this.isGroup=!0,this.type="Group"}},Im={type:"move"},Xs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new dn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new dn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new dn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,o=null,a=null,c=this._targetRay,h=this._grip,f=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(f&&t.hand){a=!0;for(let M of t.hand.values()){let y=e.getJointPose(M,i),v=this._getHandJoint(f,M);y!==null&&(v.matrix.fromArray(y.transform.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=y.radius),v.visible=y!==null}let p=f.joints["index-finger-tip"],m=f.joints["thumb-tip"],g=p.position.distanceTo(m.position),x=.02,S=.005;f.inputState.pinching&&g>x+S?(f.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!f.inputState.pinching&&g<=x-S&&(f.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else h!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,i),o!==null&&(h.matrix.fromArray(o.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,o.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(o.linearVelocity)):h.hasLinearVelocity=!1,o.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(o.angularVelocity)):h.hasAngularVelocity=!1,h.eventsEnabled&&h.dispatchEvent({type:"gripUpdated",data:t,target:this})));c!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&o!==null&&(s=o),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,this.dispatchEvent(Im)))}return c!==null&&(c.visible=s!==null),h!==null&&(h.visible=o!==null),f!==null&&(f.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new dn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},id={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ii={h:0,s:0,l:0},Lo={h:0,s:0,l:0};Xt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Fe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,se.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=se.workingColorSpace){return this.r=t,this.g=e,this.b=i,se.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=se.workingColorSpace){if(t=sh(t,1),e=re(e,0,1),i=re(i,0,1),e===0)this.r=this.g=this.b=i;else{let o=i<=.5?i*(1+e):i+e-i*e,a=2*i-o;this.r=$l(a,o,t+1/3),this.g=$l(a,o,t),this.b=$l(a,o,t-1/3)}return se.colorSpaceToWorking(this,s),this}setStyle(t,e=Fe){function i(o){o!==void 0&&parseFloat(o)<1&&Bt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let o,a=s[1],c=s[2];switch(a){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return i(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return i(o[4]),this.setRGB(Math.min(100,parseFloat(o[1]))/100,Math.min(100,parseFloat(o[2]))/100,Math.min(100,parseFloat(o[3]))/100,e);break;case"hsl":case"hsla":if(o=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return i(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:Bt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let o=s[1],a=o.length;if(a===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(o,16),e);Bt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Fe){let i=id[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Bt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ui(t.r),this.g=ui(t.g),this.b=ui(t.b),this}copyLinearToSRGB(t){return this.r=Us(t.r),this.g=Us(t.g),this.b=Us(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Fe){return se.workingToColorSpace(je.copy(this),t),Math.round(re(je.r*255,0,255))*65536+Math.round(re(je.g*255,0,255))*256+Math.round(re(je.b*255,0,255))}getHexString(t=Fe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=se.workingColorSpace){se.workingToColorSpace(je.copy(this),e);let i=je.r,s=je.g,o=je.b,a=Math.max(i,s,o),c=Math.min(i,s,o),h,f,p=(c+a)/2;if(c===a)h=0,f=0;else{let m=a-c;switch(f=p<=.5?m/(a+c):m/(2-a-c),a){case i:h=(s-o)/m+(s<o?6:0);break;case s:h=(o-i)/m+2;break;case o:h=(i-s)/m+4;break}h/=6}return t.h=h,t.s=f,t.l=p,t}getRGB(t,e=se.workingColorSpace){return se.workingToColorSpace(je.copy(this),e),t.r=je.r,t.g=je.g,t.b=je.b,t}getStyle(t=Fe){se.workingToColorSpace(je.copy(this),t);let e=je.r,i=je.g,s=je.b;return t!==Fe?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Ii),this.setHSL(Ii.h+t,Ii.s+e,Ii.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ii),t.getHSL(Lo);let i=wr(Ii.h,Lo.h,e),s=wr(Ii.s,Lo.s,e),o=wr(Ii.l,Lo.l,e);return this.setHSL(i,s,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,o=t.elements;return this.r=o[0]*e+o[3]*i+o[6]*s,this.g=o[1]*e+o[4]*i+o[7]*s,this.b=o[2]*e+o[5]*i+o[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},je=new Xt;Xt.NAMES=id;Lr=class extends Te{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new di,this.environmentIntensity=1,this.environmentRotation=new di,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},kn=new G,oi=new G,jl=new G,ai=new G,ws=new G,Cs=new G,Gu=new G,Ql=new G,tc=new G,ec=new G,nc=new _e,ic=new _e,sc=new _e,Oi=class n{constructor(t=new G,e=new G,i=new G){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),kn.subVectors(t,e),s.cross(kn);let o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(t,e,i,s,o){kn.subVectors(s,e),oi.subVectors(i,e),jl.subVectors(t,e);let a=kn.dot(kn),c=kn.dot(oi),h=kn.dot(jl),f=oi.dot(oi),p=oi.dot(jl),m=a*f-c*c;if(m===0)return o.set(0,0,0),null;let g=1/m,x=(f*h-c*p)*g,S=(a*p-c*h)*g;return o.set(1-x-S,S,x)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,ai)===null?!1:ai.x>=0&&ai.y>=0&&ai.x+ai.y<=1}static getInterpolation(t,e,i,s,o,a,c,h){return this.getBarycoord(t,e,i,s,ai)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(o,ai.x),h.addScaledVector(a,ai.y),h.addScaledVector(c,ai.z),h)}static getInterpolatedAttribute(t,e,i,s,o,a){return nc.setScalar(0),ic.setScalar(0),sc.setScalar(0),nc.fromBufferAttribute(t,e),ic.fromBufferAttribute(t,i),sc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(nc,o.x),a.addScaledVector(ic,o.y),a.addScaledVector(sc,o.z),a}static isFrontFacing(t,e,i,s){return kn.subVectors(i,e),oi.subVectors(t,e),kn.cross(oi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return kn.subVectors(this.c,this.b),oi.subVectors(this.a,this.b),kn.cross(oi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,o){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,o)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,o=this.c,a,c;ws.subVectors(s,i),Cs.subVectors(o,i),Ql.subVectors(t,i);let h=ws.dot(Ql),f=Cs.dot(Ql);if(h<=0&&f<=0)return e.copy(i);tc.subVectors(t,s);let p=ws.dot(tc),m=Cs.dot(tc);if(p>=0&&m<=p)return e.copy(s);let g=h*m-p*f;if(g<=0&&h>=0&&p<=0&&h-p>0)return a=h/(h-p),e.copy(i).addScaledVector(ws,a);ec.subVectors(t,o);let x=ws.dot(ec),S=Cs.dot(ec);if(S>=0&&x<=S)return e.copy(o);let M=x*f-h*S;if(M<=0&&f>=0&&S<=0)return c=f/(f-S),e.copy(i).addScaledVector(Cs,c);let y=p*S-x*m;if(y<=0&&m-p>=0&&x-S>=0)return Gu.subVectors(o,s),c=(m-p)/(m-p+(x-S)),e.copy(s).addScaledVector(Gu,c);let v=1/(y+M+g);return a=M*v,c=g*v,e.copy(i).addScaledVector(ws,a).addScaledVector(Cs,c)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},rn=class{constructor(t=new G(1/0,1/0,1/0),e=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(zn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(zn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=zn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let o=i.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,c=o.count;a<c;a++)t.isMesh===!0?t.getVertexPosition(a,zn):zn.fromBufferAttribute(o,a),zn.applyMatrix4(t.matrixWorld),this.expandByPoint(zn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),No.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),No.copy(i.boundingBox)),No.applyMatrix4(t.matrixWorld),this.union(No)}let s=t.children;for(let o=0,a=s.length;o<a;o++)this.expandByObject(s[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,zn),zn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(_r),Do.subVectors(this.max,_r),Ps.subVectors(t.a,_r),Is.subVectors(t.b,_r),Rs.subVectors(t.c,_r),Ri.subVectors(Is,Ps),Li.subVectors(Rs,Is),Zi.subVectors(Ps,Rs);let e=[0,-Ri.z,Ri.y,0,-Li.z,Li.y,0,-Zi.z,Zi.y,Ri.z,0,-Ri.x,Li.z,0,-Li.x,Zi.z,0,-Zi.x,-Ri.y,Ri.x,0,-Li.y,Li.x,0,-Zi.y,Zi.x,0];return!rc(e,Ps,Is,Rs,Do)||(e=[1,0,0,0,1,0,0,0,1],!rc(e,Ps,Is,Rs,Do))?!1:(Oo.crossVectors(Ri,Li),e=[Oo.x,Oo.y,Oo.z],rc(e,Ps,Is,Rs,Do))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,zn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(zn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(li),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},li=[new G,new G,new G,new G,new G,new G,new G,new G],zn=new G,No=new rn,Ps=new G,Is=new G,Rs=new G,Ri=new G,Li=new G,Zi=new G,_r=new G,Do=new G,Oo=new G,Ji=new G;De=new G,Fo=new Ht,Rm=0,Be=class extends Hn{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Rm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=nh,this.updateRanges=[],this.gpuType=En,this.version=0,this._normalizationScale=t!==void 0?_l(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Fo.fromBufferAttribute(this,e),Fo.applyMatrix3(t),this.setXY(e,Fo.x,Fo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)De.fromBufferAttribute(this,e),De.applyMatrix3(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)De.fromBufferAttribute(this,e),De.applyMatrix4(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)De.fromBufferAttribute(this,e),De.applyNormalMatrix(t),this.setXYZ(e,De.x,De.y,De.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)De.fromBufferAttribute(this,e),De.transformDirection(t),this.setXYZ(e,De.x,De.y,De.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,o){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),o=this._normalize(o)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):oh(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):ah(t,this.array)}},Nr=class extends Be{constructor(t,e,i){super(new Uint16Array(t),e,i)}},Dr=class extends Be{constructor(t,e,i){super(new Uint32Array(t),e,i)}},qe=class extends Be{constructor(t,e,i){super(new Float32Array(t),e,i)}},Lm=new rn,xr=new G,oc=new G,pn=class{constructor(t=new G,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Lm.setFromPoints(t).getCenter(i);let s=0;for(let o=0,a=t.length;o<a;o++)s=Math.max(s,i.distanceToSquared(t[o]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;xr.subVectors(t,this.center);let e=xr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(xr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(oc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(xr.copy(t.center).add(oc)),this.expandByPoint(xr.copy(t.center).sub(oc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Nm=0,wn=new te,ac=new Te,Ls=new G,Mn=new rn,yr=new rn,Ve=new G,We=class n extends Hn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Nm++}),this.uuid=Qn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(sm(t)?Dr:Nr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let o=new jt().getNormalMatrix(t);i.applyNormalMatrix(o),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return wn.makeRotationFromQuaternion(t),this.applyMatrix4(wn),this}rotateX(t){return wn.makeRotationX(t),this.applyMatrix4(wn),this}rotateY(t){return wn.makeRotationY(t),this.applyMatrix4(wn),this}rotateZ(t){return wn.makeRotationZ(t),this.applyMatrix4(wn),this}translate(t,e,i){return wn.makeTranslation(t,e,i),this.applyMatrix4(wn),this}scale(t,e,i){return wn.makeScale(t,e,i),this.applyMatrix4(wn),this}lookAt(t){return ac.lookAt(t),ac.updateMatrix(),this.applyMatrix4(ac.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ls).negate(),this.translate(Ls.x,Ls.y,Ls.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,o=t.length;s<o;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new qe(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let o=t[s];e.setXYZ(s,o.x,o.y,o.z||0)}t.length>e.count&&Bt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new rn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Zt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let o=e[i];Mn.setFromBufferAttribute(o),this.morphTargetsRelative?(Ve.addVectors(this.boundingBox.min,Mn.min),this.boundingBox.expandByPoint(Ve),Ve.addVectors(this.boundingBox.max,Mn.max),this.boundingBox.expandByPoint(Ve)):(this.boundingBox.expandByPoint(Mn.min),this.boundingBox.expandByPoint(Mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Zt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new pn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Zt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(t){let i=this.boundingSphere.center;if(Mn.setFromBufferAttribute(t),e)for(let o=0,a=e.length;o<a;o++){let c=e[o];yr.setFromBufferAttribute(c),this.morphTargetsRelative?(Ve.addVectors(Mn.min,yr.min),Mn.expandByPoint(Ve),Ve.addVectors(Mn.max,yr.max),Mn.expandByPoint(Ve)):(Mn.expandByPoint(yr.min),Mn.expandByPoint(yr.max))}Mn.getCenter(i);let s=0;for(let o=0,a=t.count;o<a;o++)Ve.fromBufferAttribute(t,o),s=Math.max(s,i.distanceToSquared(Ve));if(e)for(let o=0,a=e.length;o<a;o++){let c=e[o],h=this.morphTargetsRelative;for(let f=0,p=c.count;f<p;f++)Ve.fromBufferAttribute(c,f),h&&(Ls.fromBufferAttribute(t,f),Ve.add(Ls)),s=Math.max(s,i.distanceToSquared(Ve))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Zt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Zt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,o=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Be(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let c=[],h=[],f=new Uint8Array(i.count);for(let W=0;W<i.count;W++)c[W]=new G,h[W]=new G;let p=new G,m=new G,g=new G,x=new Ht,S=new Ht,M=new Ht,y=new G,v=new G;function A(W,z,V){f[W]=f[z]=f[V]=1,p.fromBufferAttribute(i,W),m.fromBufferAttribute(i,z),g.fromBufferAttribute(i,V),x.fromBufferAttribute(o,W),S.fromBufferAttribute(o,z),M.fromBufferAttribute(o,V),m.sub(p),g.sub(p),S.sub(x),M.sub(x);let K=1/(S.x*M.y-M.x*S.y);isFinite(K)&&(y.copy(m).multiplyScalar(M.y).addScaledVector(g,-S.y).multiplyScalar(K),v.copy(g).multiplyScalar(S.x).addScaledVector(m,-M.x).multiplyScalar(K),c[W].add(y),c[z].add(y),c[V].add(y),h[W].add(v),h[z].add(v),h[V].add(v))}let P=this.groups;P.length===0&&(P=[{start:0,count:t.count}]);for(let W=0,z=P.length;W<z;++W){let V=P[W],K=V.start,et=V.count;for(let k=K,tt=K+et;k<tt;k+=3)A(t.getX(k+0),t.getX(k+1),t.getX(k+2))}let E=new G,N=new G,L=new G,b=new G;function R(W){L.fromBufferAttribute(s,W),b.copy(L);let z=c[W];E.copy(z),E.sub(L.multiplyScalar(L.dot(z))).normalize(),N.crossVectors(b,z);let K=N.dot(h[W])<0?-1:1;a.setXYZW(W,E.x,E.y,E.z,K)}for(let W=0,z=i.count;W<z;++W)f[W]&&R(W);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Be(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let g=0,x=i.count;g<x;g++)i.setXYZ(g,0,0,0);let s=new G,o=new G,a=new G,c=new G,h=new G,f=new G,p=new G,m=new G;if(t)for(let g=0,x=t.count;g<x;g+=3){let S=t.getX(g+0),M=t.getX(g+1),y=t.getX(g+2);s.fromBufferAttribute(e,S),o.fromBufferAttribute(e,M),a.fromBufferAttribute(e,y),p.subVectors(a,o),m.subVectors(s,o),p.cross(m),c.fromBufferAttribute(i,S),h.fromBufferAttribute(i,M),f.fromBufferAttribute(i,y),c.add(p),h.add(p),f.add(p),i.setXYZ(S,c.x,c.y,c.z),i.setXYZ(M,h.x,h.y,h.z),i.setXYZ(y,f.x,f.y,f.z)}else for(let g=0,x=e.count;g<x;g+=3)s.fromBufferAttribute(e,g+0),o.fromBufferAttribute(e,g+1),a.fromBufferAttribute(e,g+2),p.subVectors(a,o),m.subVectors(s,o),p.cross(m),i.setXYZ(g+0,p.x,p.y,p.z),i.setXYZ(g+1,p.x,p.y,p.z),i.setXYZ(g+2,p.x,p.y,p.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ve.fromBufferAttribute(t,e),Ve.normalize(),t.setXYZ(e,Ve.x,Ve.y,Ve.z)}toNonIndexed(){function t(c,h){let f=c.array,p=c.itemSize,m=c.normalized,g=new f.constructor(h.length*p),x=0,S=0;for(let M=0,y=h.length;M<y;M++){c.isInterleavedBufferAttribute?x=h[M]*c.data.stride+c.offset:x=h[M]*p;for(let v=0;v<p;v++)g[S++]=f[x++]}return new Be(g,p,m)}if(this.index===null)return Bt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let c in s){let h=s[c],f=t(h,i);e.setAttribute(c,f)}let o=this.morphAttributes;for(let c in o){let h=[],f=o[c];for(let p=0,m=f.length;p<m;p++){let g=f[p],x=t(g,i);h.push(x)}e.morphAttributes[c]=h}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];e.addGroup(f.start,f.count,f.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let h=this.parameters;for(let f in h)h[f]!==void 0&&(t[f]=h[f]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let h in i){let f=i[h];t.data.attributes[h]=f.toJSON(t.data)}let s={},o=!1;for(let h in this.morphAttributes){let f=this.morphAttributes[h],p=[];for(let m=0,g=f.length;m<g;m++){let x=f[m];p.push(x.toJSON(t.data))}p.length>0&&(s[h]=p,o=!0)}o&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let c=this.boundingSphere;return c!==null&&(t.data.boundingSphere=c.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let f in s){let p=s[f];this.setAttribute(f,p.clone(e))}let o=t.morphAttributes;for(let f in o){let p=[],m=o[f];for(let g=0,x=m.length;g<x;g++)p.push(m[g].clone(e));this.morphAttributes[f]=p}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let f=0,p=a.length;f<p;f++){let m=a[f];this.addGroup(m.start,m.count,m.materialIndex)}let c=t.boundingBox;c!==null&&(this.boundingBox=c.clone());let h=t.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ws=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=nh,this.updateRanges=[],this.version=0,this.uuid=Qn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,o=this.stride;s<o;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Vu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Vu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};nn=new G,Ys=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s,this._normalizationScale=t!==void 0?_l(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)nn.fromBufferAttribute(this,e),nn.applyMatrix4(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)nn.fromBufferAttribute(this,e),nn.applyNormalMatrix(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)nn.fromBufferAttribute(this,e),nn.transformDirection(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,o){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),o=this._normalize(o)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=o,this}clone(t){if(t===void 0){Pr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return new Be(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Pr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):oh(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):ah(t,this.data.array)}},lc=new G,Dm=new G,Om=new jt,bn=class{constructor(t=new G(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=lc.subVectors(i,e).cross(Dm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(lc),o=this.normal.dot(s);if(o===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/o;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Om.getNormalMatrix(t),s=this.coplanarPoint(lc).applyMatrix4(t),o=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Fm=0,mn=class extends Hn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Fm++}),this.uuid=Qn(),this.name="",this.type="Material",this.blending=ir,this.side=$n,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Oc,this.blendDst=Fc,this.blendEquation=hs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xt(0,0,0),this.blendAlpha=0,this.depthFunc=Bs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=qf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=sa,this.stencilZFail=sa,this.stencilZPass=sa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Bt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Bt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(o=>o.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(o){let a=[];for(let c in o){let h=o[c];delete h.metadata,a.push(h)}return a}if(e){let o=s(t.textures),a=s(t.images);o.length>0&&(i.textures=o),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Xt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new bn().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ht().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ht().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let o=0;o!==s;++o)i[o]=e[o].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},ci=new G,cc=new G,Uo=new G,Bo=new G,pi=class{constructor(t=new G,e=new G(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ci)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ci.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ci.copy(this.origin).addScaledVector(this.direction,e),ci.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){cc.copy(t).add(e).multiplyScalar(.5),Uo.copy(e).sub(t).normalize(),Bo.copy(this.origin).sub(cc);let o=t.distanceTo(e)*.5,a=-this.direction.dot(Uo),c=Bo.dot(this.direction),h=-Bo.dot(Uo),f=Bo.lengthSq(),p=Math.abs(1-a*a),m,g,x,S;if(p>0)if(m=a*h-c,g=a*c-h,S=o*p,m>=0)if(g>=-S)if(g<=S){let M=1/p;m*=M,g*=M,x=m*(m+a*g+2*c)+g*(a*m+g+2*h)+f}else g=o,m=Math.max(0,-(a*g+c)),x=-m*m+g*(g+2*h)+f;else g=-o,m=Math.max(0,-(a*g+c)),x=-m*m+g*(g+2*h)+f;else g<=-S?(m=Math.max(0,-(-a*o+c)),g=m>0?-o:Math.min(Math.max(-o,-h),o),x=-m*m+g*(g+2*h)+f):g<=S?(m=0,g=Math.min(Math.max(-o,-h),o),x=g*(g+2*h)+f):(m=Math.max(0,-(a*o+c)),g=m>0?o:Math.min(Math.max(-o,-h),o),x=-m*m+g*(g+2*h)+f);else g=a>0?-o:o,m=Math.max(0,-(a*g+c)),x=-m*m+g*(g+2*h)+f;return i&&i.copy(this.origin).addScaledVector(this.direction,m),s&&s.copy(cc).addScaledVector(Uo,g),x}intersectSphere(t,e){if(t.radius<0)return null;ci.subVectors(t.center,this.origin);let i=ci.dot(this.direction),s=ci.dot(ci)-i*i,o=t.radius*t.radius;if(s>o)return null;let a=Math.sqrt(o-s),c=i-a,h=i+a;return h<0?null:c<0?this.at(h,e):this.at(c,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,o,a,c,h,f=1/this.direction.x,p=1/this.direction.y,m=1/this.direction.z,g=this.origin;return f>=0?(i=(t.min.x-g.x)*f,s=(t.max.x-g.x)*f):(i=(t.max.x-g.x)*f,s=(t.min.x-g.x)*f),p>=0?(o=(t.min.y-g.y)*p,a=(t.max.y-g.y)*p):(o=(t.max.y-g.y)*p,a=(t.min.y-g.y)*p),i>a||o>s||((o>i||isNaN(i))&&(i=o),(a<s||isNaN(s))&&(s=a),m>=0?(c=(t.min.z-g.z)*m,h=(t.max.z-g.z)*m):(c=(t.max.z-g.z)*m,h=(t.min.z-g.z)*m),i>h||c>s)||((c>i||i!==i)&&(i=c),(h<s||s!==s)&&(s=h),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,ci)!==null}intersectTriangle(t,e,i,s,o){let a=this.origin,c=this.direction,h=c.x,f=c.y,p=c.z,m=t.x-a.x,g=t.y-a.y,x=t.z-a.z,S=e.x-a.x,M=e.y-a.y,y=e.z-a.z,v=i.x-a.x,A=i.y-a.y,P=i.z-a.z,E=Math.abs(h),N=Math.abs(f),L=Math.abs(p),b,R,W,z,V,K,et,k,tt,at,$,mt;if(E>=N&&E>=L?(W=h,K=m,tt=S,mt=v,h>=0?(b=f,R=p,z=g,V=x,et=M,k=y,at=A,$=P):(b=p,R=f,z=x,V=g,et=y,k=M,at=P,$=A)):N>=L?(W=f,K=g,tt=M,mt=A,f>=0?(b=p,R=h,z=x,V=m,et=y,k=S,at=P,$=v):(b=h,R=p,z=m,V=x,et=S,k=y,at=v,$=P)):(W=p,K=x,tt=y,mt=P,p>=0?(b=h,R=f,z=m,V=g,et=S,k=M,at=v,$=A):(b=f,R=h,z=g,V=m,et=M,k=S,at=A,$=v)),W===0)return null;let Q=b/W,ct=R/W,dt=1/W,Ot=z-Q*K,Jt=V-ct*K,nt=et-Q*tt,wt=k-ct*tt,Lt=at-Q*mt,Gt=$-ct*mt,Ct=Lt*wt-Gt*nt,Qt=Ot*Gt-Jt*Lt,we=nt*Jt-wt*Ot;if(s){if(Ct<0||Qt<0||we<0)return null}else if((Ct<0||Qt<0||we<0)&&(Ct>0||Qt>0||we>0))return null;let kt=Ct+Qt+we;if(kt===0)return null;let ue=dt*(Ct*K+Qt*tt+we*mt);return(kt>0?ue<0:ue>0)?null:this.at(ue/kt,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},In=class extends mn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new di,this.combine=Uc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Xu=new te,Ki=new pi,ko=new pn,Wu=new G,zo=new G,Ho=new G,Go=new G,hc=new G,Vo=new G,Yu=new G,Xo=new G,Ye=class extends Te{constructor(t=new We,e=new In){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,a=s.length;o<a;o++){let c=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=o}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,o=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let c=this.morphTargetInfluences;if(o&&c){Vo.set(0,0,0);for(let h=0,f=o.length;h<f;h++){let p=c[h],m=o[h];p!==0&&(hc.fromBufferAttribute(m,t),a?Vo.addScaledVector(hc,p):Vo.addScaledVector(hc.sub(e),p))}e.add(Vo)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ko.copy(i.boundingSphere),ko.applyMatrix4(o),Ki.copy(t.ray).recast(t.near),!(ko.containsPoint(Ki.origin)===!1&&(Ki.intersectSphere(ko,Wu)===null||Ki.origin.distanceToSquared(Wu)>(t.far-t.near)**2))&&(Xu.copy(o).invert(),Ki.copy(t.ray).applyMatrix4(Xu),!(i.boundingBox!==null&&Ki.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Ki)))}_computeIntersections(t,e,i){let s,o=this.geometry,a=this.material,c=o.index,h=o.attributes.position,f=o.attributes.uv,p=o.attributes.uv1,m=o.attributes.normal,g=o.groups,x=o.drawRange;if(c!==null)if(Array.isArray(a))for(let S=0,M=g.length;S<M;S++){let y=g[S],v=a[y.materialIndex],A=Math.max(y.start,x.start),P=Math.min(c.count,Math.min(y.start+y.count,x.start+x.count));for(let E=A,N=P;E<N;E+=3){let L=c.getX(E),b=c.getX(E+1),R=c.getX(E+2);s=Wo(this,v,t,i,f,p,m,L,b,R),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=y.materialIndex,e.push(s))}}else{let S=Math.max(0,x.start),M=Math.min(c.count,x.start+x.count);for(let y=S,v=M;y<v;y+=3){let A=c.getX(y),P=c.getX(y+1),E=c.getX(y+2);s=Wo(this,a,t,i,f,p,m,A,P,E),s&&(s.faceIndex=Math.floor(y/3),e.push(s))}}else if(h!==void 0)if(Array.isArray(a))for(let S=0,M=g.length;S<M;S++){let y=g[S],v=a[y.materialIndex],A=Math.max(y.start,x.start),P=Math.min(h.count,Math.min(y.start+y.count,x.start+x.count));for(let E=A,N=P;E<N;E+=3){let L=E,b=E+1,R=E+2;s=Wo(this,v,t,i,f,p,m,L,b,R),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=y.materialIndex,e.push(s))}}else{let S=Math.max(0,x.start),M=Math.min(h.count,x.start+x.count);for(let y=S,v=M;y<v;y+=3){let A=y,P=y+1,E=y+2;s=Wo(this,a,t,i,f,p,m,A,P,E),s&&(s.faceIndex=Math.floor(y/3),e.push(s))}}}};vr=new _e,qu=new _e,Zu=new _e,Bm=new _e,Ju=new te,Yo=new G,uc=new pn,Ku=new te,fc=new pi,Or=class extends Ye{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=gc,this.bindMatrix=new te,this.bindMatrixInverse=new te,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new rn),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,Yo),this.boundingBox.expandByPoint(Yo)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new pn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,Yo),this.boundingSphere.expandByPoint(Yo)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),uc.copy(this.boundingSphere),uc.applyMatrix4(s),t.ray.intersectsSphere(uc)!==!1&&(Ku.copy(s).invert(),fc.copy(t.ray).applyMatrix4(Ku),!(this.boundingBox!==null&&fc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,fc)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new _e,e=this.geometry.attributes.skinWeight;for(let i=0,s=e.count;i<s;i++){t.fromBufferAttribute(e,i);let o=1/t.manhattanLength();o!==1/0?t.multiplyScalar(o):t.set(1,0,0,0),e.setXYZW(i,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===gc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Vf?this.bindMatrixInverse.copy(this.bindMatrix).invert():Bt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let i=this.skeleton,s=this.geometry;qu.fromBufferAttribute(s.attributes.skinIndex,t),Zu.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(vr.copy(e),e.set(0,0,0,0)):(vr.set(e.x,e.y,e.z,1),e.set(0,0,0)),vr.applyMatrix4(this.bindMatrix);for(let o=0;o<4;o++){let a=Zu.getComponent(o);if(a!==0){let c=qu.getComponent(o);Ju.multiplyMatrices(i.bones[c].matrixWorld,i.boneInverses[c]),e.addScaledVector(Bm.copy(vr).applyMatrix4(Ju),a)}}return e.isVector4&&(e.w=vr.w),e.applyMatrix4(this.bindMatrixInverse)}},qs=class extends Te{constructor(){super(),this.isBone=!0,this.type="Bone"}},Zs=class extends Xe{constructor(t=null,e=1,i=1,s,o,a,c,h,f=Ie,p=Ie,m,g){super(null,a,c,h,f,p,s,o,m,g),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},$u=new te,km=new te,Fr=class n{constructor(t=[],e=[]){this.uuid=Qn(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){Bt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new te)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let i=new te;this.bones[t]&&i.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&i.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let t=this.bones,e=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let o=0,a=t.length;o<a;o++){let c=t[o]?t[o].matrixWorld:km;$u.multiplyMatrices(c,e[o]),$u.toArray(i,o*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let i=new Zs(e,t,t,Nn,En);return i.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=i,this}getBoneByName(t){for(let e=0,i=this.bones.length;e<i;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let i=0,s=t.bones.length;i<s;i++){let o=t.bones[i],a=e[o];a===void 0&&(Bt("Skeleton: No bone found with UUID:",o),a=new qs),this.bones.push(a),this.boneInverses.push(new te().fromArray(t.boneInverses[i]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,i=this.boneInverses;for(let s=0,o=e.length;s<o;s++){let a=e[s];t.bones.push(a.uuid);let c=i[s];t.boneInverses.push(c.toArray())}return t}},mi=class extends Be{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ns=new te,ju=new te,qo=[],Qu=new rn,zm=new te,Sr=new Ye,Mr=new pn,Ur=class extends Ye{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new mi(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,zm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new rn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ns),Qu.copy(t.boundingBox).applyMatrix4(Ns),this.boundingBox.union(Qu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new pn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ns),Mr.copy(t.boundingSphere).applyMatrix4(Ns),this.boundingSphere.union(Mr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,o=i.length+1,a=t*o+1;for(let c=0;c<i.length;c++)i[c]=s[a+c]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Sr.geometry=this.geometry,Sr.material=this.material,Sr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Mr.copy(this.boundingSphere),Mr.applyMatrix4(i),t.ray.intersectsSphere(Mr)!==!1))for(let o=0;o<s;o++){this.getMatrixAt(o,Ns),ju.multiplyMatrices(i,Ns),Sr.matrixWorld=ju,Sr.raycast(t,qo);for(let a=0,c=qo.length;a<c;a++){let h=qo[a];h.instanceId=o,h.object=this,e.push(h)}qo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new mi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Zs(new Float32Array(s*this.count),s,this.count,Fa,En));let o=this.morphTexture.source.data.data,a=0;for(let f=0;f<i.length;f++)a+=i[f];let c=this.geometry.morphTargetsRelative?1:1-a,h=s*t;return o[h]=c,o.set(i,h+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},$i=new pn,Hm=new Ht(.5,.5),Zo=new G,Ui=class{constructor(t=new bn,e=new bn,i=new bn,s=new bn,o=new bn,a=new bn){this.planes=[t,e,i,s,o,a]}set(t,e,i,s,o,a){let c=this.planes;return c[0].copy(t),c[1].copy(e),c[2].copy(i),c[3].copy(s),c[4].copy(o),c[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Pn,i=!1){let s=this.planes,o=t.elements,a=o[0],c=o[1],h=o[2],f=o[3],p=o[4],m=o[5],g=o[6],x=o[7],S=o[8],M=o[9],y=o[10],v=o[11],A=o[12],P=o[13],E=o[14],N=o[15];if(s[0].setComponents(f-a,x-p,v-S,N-A).normalize(),s[1].setComponents(f+a,x+p,v+S,N+A).normalize(),s[2].setComponents(f+c,x+m,v+M,N+P).normalize(),s[3].setComponents(f-c,x-m,v-M,N-P).normalize(),i)s[4].setComponents(h,g,y,E).normalize(),s[5].setComponents(f-h,x-g,v-y,N-E).normalize();else if(s[4].setComponents(f-h,x-g,v-y,N-E).normalize(),e===Pn)s[5].setComponents(f+h,x+g,v+y,N+E).normalize();else if(e===zs)s[5].setComponents(h,g,y,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),$i.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),$i.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere($i)}intersectsSprite(t){$i.center.set(0,0,0);let e=Hm.distanceTo(t.center);return $i.radius=.7071067811865476+e,$i.applyMatrix4(t.matrixWorld),this.intersectsSphere($i)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Zo.x=s.normal.x>0?t.max.x:t.min.x,Zo.y=s.normal.y>0?t.max.y:t.min.y,Zo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Zo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},tf=new te,ma=class n{constructor(){this.coordinateSystem=Pn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let o=e[s];tf.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse),i[s]===void 0&&(i[s]=new Ui),i[s].setFromProjectionMatrix(tf,o.coordinateSystem,o.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ui),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}},gi=class extends mn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Xt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},ga=new G,_a=new G,ef=new te,br=new pi,Jo=new pn,dc=new G,nf=new G,ns=class extends Te{constructor(t=new We,e=new gi){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,o=e.count;s<o;s++)ga.fromBufferAttribute(e,s-1),_a.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=ga.distanceTo(_a);t.setAttribute("lineDistance",new qe(i,1))}else Bt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,o=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Jo.copy(i.boundingSphere),Jo.applyMatrix4(s),Jo.radius+=o,t.ray.intersectsSphere(Jo)===!1)return;ef.copy(s).invert(),br.copy(t.ray).applyMatrix4(ef);let c=o/((this.scale.x+this.scale.y+this.scale.z)/3),h=c*c,f=this.isLineSegments?2:1,p=i.index,g=i.attributes.position;if(p!==null){let x=Math.max(0,a.start),S=Math.min(p.count,a.start+a.count);for(let M=x,y=S-1;M<y;M+=f){let v=p.getX(M),A=p.getX(M+1),P=Ko(this,t,br,h,v,A,M);P&&e.push(P)}if(this.isLineLoop){let M=p.getX(S-1),y=p.getX(x),v=Ko(this,t,br,h,M,y,S-1);v&&e.push(v)}}else{let x=Math.max(0,a.start),S=Math.min(g.count,a.start+a.count);for(let M=x,y=S-1;M<y;M+=f){let v=Ko(this,t,br,h,M,M+1,M);v&&e.push(v)}if(this.isLineLoop){let M=Ko(this,t,br,h,S-1,x,S-1);M&&e.push(M)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,a=s.length;o<a;o++){let c=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=o}}}}};sf=new G,rf=new G,is=class extends ns{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,o=e.count;s<o;s+=2)sf.fromBufferAttribute(e,s),rf.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+sf.distanceTo(rf);t.setAttribute("lineDistance",new qe(i,1))}else Bt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},ss=class extends ns{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},Js=class extends mn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Xt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},of=new te,Sc=new pi,$o=new pn,jo=new G,Br=class extends Te{constructor(t=new We,e=new Js){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,o=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),$o.copy(i.boundingSphere),$o.applyMatrix4(s),$o.radius+=o,t.ray.intersectsSphere($o)===!1)return;of.copy(s).invert(),Sc.copy(t.ray).applyMatrix4(of);let c=o/((this.scale.x+this.scale.y+this.scale.z)/3),h=c*c,f=i.index,m=i.attributes.position;if(f!==null){let g=Math.max(0,a.start),x=Math.min(f.count,a.start+a.count);for(let S=g,M=x;S<M;S++){let y=f.getX(S);jo.fromBufferAttribute(m,y),af(jo,y,h,s,t,e,this)}}else{let g=Math.max(0,a.start),x=Math.min(m.count,a.start+a.count);for(let S=g,M=x;S<M;S++)jo.fromBufferAttribute(m,S),af(jo,S,h,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,a=s.length;o<a;o++){let c=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=o}}}}};kr=class extends Xe{constructor(t=[],e=us,i,s,o,a,c,h,f,p){super(t,e,i,s,o,a,c,h,f,p),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},_i=class extends Xe{constructor(t,e,i=Gn,s,o,a,c=Ie,h=Ie,f,p=fi,m=1){if(p!==fi&&p!==Ti)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let g={width:t,height:e,depth:m};super(g,s,o,a,c,h,p,i,f),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Vs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},zr=class extends _i{constructor(t,e=Gn,i=us,s,o,a=Ie,c=Ie,h,f=fi){let p={width:t,height:t,depth:1},m=[p,p,p,p,p,p];super(t,t,e,i,s,o,a,c,h,f),this.image=m,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Hr=class extends Xe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ks=class n extends We{constructor(t=1,e=1,i=1,s=1,o=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:o,depthSegments:a};let c=this;s=Math.floor(s),o=Math.floor(o),a=Math.floor(a);let h=[],f=[],p=[],m=[],g=0,x=0;S("z","y","x",-1,-1,i,e,t,a,o,0),S("z","y","x",1,-1,i,e,-t,a,o,1),S("x","z","y",1,1,t,i,e,s,a,2),S("x","z","y",1,-1,t,i,-e,s,a,3),S("x","y","z",1,-1,t,e,i,s,o,4),S("x","y","z",-1,-1,t,e,-i,s,o,5),this.setIndex(h),this.setAttribute("position",new qe(f,3)),this.setAttribute("normal",new qe(p,3)),this.setAttribute("uv",new qe(m,2));function S(M,y,v,A,P,E,N,L,b,R,W){let z=E/b,V=N/R,K=E/2,et=N/2,k=L/2,tt=b+1,at=R+1,$=0,mt=0,Q=new G;for(let ct=0;ct<at;ct++){let dt=ct*V-et;for(let Ot=0;Ot<tt;Ot++){let Jt=Ot*z-K;Q[M]=Jt*A,Q[y]=dt*P,Q[v]=k,f.push(Q.x,Q.y,Q.z),Q[M]=0,Q[y]=0,Q[v]=L>0?1:-1,p.push(Q.x,Q.y,Q.z),m.push(Ot/b),m.push(1-ct/R),$+=1}}for(let ct=0;ct<R;ct++)for(let dt=0;dt<b;dt++){let Ot=g+dt+tt*ct,Jt=g+dt+tt*(ct+1),nt=g+(dt+1)+tt*(ct+1),wt=g+(dt+1)+tt*ct;h.push(Ot,Jt,wt),h.push(Jt,nt,wt),mt+=6}c.addGroup(x,mt,W),x+=mt,g+=$}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};Tc=class{static triangulate(t,e,i=2){return Gm(t,e,i)}},Wr=class n{static area(t){let e=t.length,i=0;for(let s=e-1,o=0;o<e;s=o++)i+=t[s].x*t[o].y-t[o].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],o=[];cf(t),hf(i,t);let a=t.length;e.forEach(cf);for(let h=0;h<e.length;h++)s.push(a),a+=e[h].length,hf(i,e[h]);let c=Tc.triangulate(i,s);for(let h=0;h<c.length;h+=3)o.push(c.slice(h,h+3));return o}};os=class n extends We{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let o=t/2,a=e/2,c=Math.floor(i),h=Math.floor(s),f=c+1,p=h+1,m=t/c,g=e/h,x=[],S=[],M=[],y=[];for(let v=0;v<p;v++){let A=v*g-a;for(let P=0;P<f;P++){let E=P*m-o;S.push(E,-A,0),M.push(0,0,1),y.push(P/c),y.push(1-v/h)}}for(let v=0;v<h;v++)for(let A=0;A<c;A++){let P=A+f*v,E=A+f*(v+1),N=A+1+f*(v+1),L=A+1+f*v;x.push(P,E,L),x.push(E,N,L)}this.setIndex(x),this.setAttribute("position",new qe(S,3)),this.setAttribute("normal",new qe(M,3)),this.setAttribute("uv",new qe(y,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};ld={clone:ps,merge:tn},og=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ag=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Zn=class extends mn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=og,this.fragmentShader=ag,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ps(t.uniforms),this.uniformsGroups=rg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Xt().setHex(s.value);break;case"v2":this.uniforms[i].value=new Ht().fromArray(s.value);break;case"v3":this.uniforms[i].value=new G().fromArray(s.value);break;case"v4":this.uniforms[i].value=new _e().fromArray(s.value);break;case"m3":this.uniforms[i].value=new jt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new te().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},xa=class extends Zn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},xi=class extends mn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Xt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=gl,this.normalScale=new Ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new di,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},on=class extends xi{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ht(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return re(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Xt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Xt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Xt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return ji('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){ji('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}},ya=class extends mn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Wf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},va=class extends mn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};Jn=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],o=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let c=i+2;;){if(s===void 0){if(t<o)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===c)break;if(o=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=o)){let c=e[1];t<c&&(i=2,o=c);for(let h=i-2;;){if(o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===h)break;if(s=o,o=e[--i-1],t>=o)break t}a=i,i=0;break e}break n}for(;i<a;){let c=i+a>>>1;t<e[c]?a=c:i=c+1}if(s=e[i],o=e[i-1],o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,o,s)}return this.interpolate_(i,o,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,o=t*s;for(let a=0;a!==s;++a)e[a]=i[o+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Sa=class extends Jn{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:xc,endingEnd:xc}}intervalChanged_(t,e,i){let s=this.parameterPositions,o=t-2,a=t+1,c=s[o],h=s[a];if(c===void 0)switch(this.getSettings_().endingStart){case yc:o=t,c=2*e-i;break;case vc:o=s.length-2,c=e+s[o]-s[o+1];break;default:o=t,c=i}if(h===void 0)switch(this.getSettings_().endingEnd){case yc:a=t,h=2*i-e;break;case vc:a=1,h=i+s[1]-s[0];break;default:a=t-1,h=e}let f=(i-e)*.5,p=this.valueSize;this._weightPrev=f/(e-c),this._weightNext=f/(h-i),this._offsetPrev=o*p,this._offsetNext=a*p}interpolate_(t,e,i,s){let o=this.resultBuffer,a=this.sampleValues,c=this.valueSize,h=t*c,f=h-c,p=this._offsetPrev,m=this._offsetNext,g=this._weightPrev,x=this._weightNext,S=(i-e)/(s-e),M=S*S,y=M*S,v=-g*y+2*g*M-g*S,A=(1+g)*y+(-1.5-2*g)*M+(-.5+g)*S+1,P=(-1-x)*y+(1.5+x)*M+.5*S,E=x*y-x*M;for(let N=0;N!==c;++N)o[N]=v*a[p+N]+A*a[f+N]+P*a[h+N]+E*a[m+N];return o}},Ma=class extends Jn{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let o=this.resultBuffer,a=this.sampleValues,c=this.valueSize,h=t*c,f=h-c,p=(i-e)/(s-e),m=1-p;for(let g=0;g!==c;++g)o[g]=a[f+g]*m+a[h+g]*p;return o}},ba=class extends Jn{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ta=class extends Jn{interpolate_(t,e,i,s){let o=this.resultBuffer,a=this.sampleValues,c=this.valueSize,h=t*c,f=h-c,p=this.inTangents,m=this.outTangents;if(!p||!m){let S=(i-e)/(s-e),M=1-S;for(let y=0;y!==c;++y)o[y]=a[f+y]*M+a[h+y]*S;return o}let g=c*2,x=t-1;for(let S=0;S!==c;++S){let M=a[f+S],y=a[h+S],v=x*g+S*2,A=m[v],P=m[v+1],E=t*g+S*2,N=p[E],L=p[E+1],b=ug(i,e,A,N,s);o[S]=cd(b,M,P,L,y)}return o}};gn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Di(e,this.TimeBufferType),this.values=Di(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Di(t.times,Array),values:Di(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Er(t.settings)&&(i.settings={inTangents:Di(t.settings.inTangents,Array),outTangents:Di(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new ba(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ma(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Sa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ta(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Qi:e=this.InterpolantFactoryMethodDiscrete;break;case ts:e=this.InterpolantFactoryMethodLinear;break;case ia:e=this.InterpolantFactoryMethodSmooth;break;case _c:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Bt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Qi;case this.InterpolantFactoryMethodLinear:return ts;case this.InterpolantFactoryMethodSmooth:return ia;case this.InterpolantFactoryMethodBezier:return _c}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;Er(this.settings)&&(df(this.settings.inTangents,t),df(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Er(this.settings)&&(pf(this.settings.inTangents,t),pf(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,o=0,a=s-1;for(;o!==s&&i[o]<t;)++o;for(;a!==-1&&i[a]>e;)--a;if(++a,o!==0||a!==s){o>=a&&(a=Math.max(a,1),o=a-1);let c=this.getValueSize();this.times=i.slice(o,a),this.values=this.values.slice(o*c,a*c)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Zt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,o=i.length;o===0&&(Zt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let c=0;c!==o;c++){let h=i[c];if(typeof h=="number"&&isNaN(h)){Zt("KeyframeTrack: Time is not a valid number.",this,c,h),t=!1;break}if(a!==null&&a>h){Zt("KeyframeTrack: Out of order keys.",this,c,h,a),t=!1;break}a=h}if(s!==void 0&&rm(s))for(let c=0,h=s.length;c!==h;++c){let f=s[c];if(isNaN(f)){Zt("KeyframeTrack: Value is not a valid number.",this,c,f),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===ia,o=t.length-1,a=1;for(let c=1;c<o;++c){let h=!1,f=t[c],p=t[c+1];if(f!==p&&(c!==1||f!==t[0]))if(s)h=!0;else{let m=c*i,g=m-i,x=m+i;for(let S=0;S!==i;++S){let M=e[m+S];if(M!==e[g+S]||M!==e[x+S]){h=!0;break}}}if(h){if(c!==a){t[a]=t[c];let m=c*i,g=a*i;for(let x=0;x!==i;++x)e[g+x]=e[m+x]}++a}}if(o>0){t[a]=t[o];for(let c=o*i,h=a*i,f=0;f!==i;++f)e[h+f]=e[c+f];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Er(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};gn.prototype.ValueTypeName="";gn.prototype.TimeBufferType=Float32Array;gn.prototype.ValueBufferType=Float32Array;gn.prototype.DefaultInterpolation=ts;yi=class extends gn{constructor(t,e,i){super(t,e,i)}};yi.prototype.ValueTypeName="bool";yi.prototype.ValueBufferType=Array;yi.prototype.DefaultInterpolation=Qi;yi.prototype.InterpolantFactoryMethodLinear=void 0;yi.prototype.InterpolantFactoryMethodSmooth=void 0;Yr=class extends gn{constructor(t,e,i,s){super(t,e,i,s)}};Yr.prototype.ValueTypeName="color";vi=class extends gn{constructor(t,e,i,s){super(t,e,i,s)}};vi.prototype.ValueTypeName="number";Ea=class extends Jn{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let o=this.resultBuffer,a=this.sampleValues,c=this.valueSize,h=(i-e)/(s-e),f=t*c;for(let p=f+c;f!==p;f+=4)Qe.slerpFlat(o,0,a,f-c,a,f,h);return o}},Si=class extends gn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Ea(this.times,this.values,this.getValueSize(),t)}};Si.prototype.ValueTypeName="quaternion";Si.prototype.InterpolantFactoryMethodSmooth=void 0;Mi=class extends gn{constructor(t,e,i){super(t,e,i)}};Mi.prototype.ValueTypeName="string";Mi.prototype.ValueBufferType=Array;Mi.prototype.DefaultInterpolation=Qi;Mi.prototype.InterpolantFactoryMethodLinear=void 0;Mi.prototype.InterpolantFactoryMethodSmooth=void 0;Bi=class extends gn{constructor(t,e,i,s){super(t,e,i,s)}};Bi.prototype.ValueTypeName="vector";qr=class{constructor(t="",e=-1,i=[],s=Xf){this.name=t,this.tracks=i,this.duration=e,this.blendMode=s,this.uuid=Qn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(t){let e=[],i=t.tracks,s=1/(t.fps||1);for(let a=0,c=i.length;a!==c;++a)e.push(dg(i[a]).scale(s));let o=new this(t.name,t.duration,e,t.blendMode);return o.uuid=t.uuid,o.userData=JSON.parse(t.userData||"{}"),o}static toJSON(t){let e=[],i=t.tracks,s={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode,userData:JSON.stringify(t.userData)};for(let o=0,a=i.length;o!==a;++o)e.push(gn.toJSON(i[o]));return s}static CreateFromMorphTargetSequence(t,e,i,s){let o=e.length,a=[];for(let c=0;c<o;c++){let h=[],f=[];h.push((c+o-1)%o,c,(c+1)%o),f.push(0,1,0);let p=lg(h);h=ff(h,1,p),f=ff(f,1,p),!s&&h[0]===0&&(h.push(o),f.push(f[0])),a.push(new vi(".morphTargetInfluences["+e[c].name+"]",h,f).scale(1/i))}return new this(t,-1,a)}static findByName(t,e){let i=t;if(!Array.isArray(t)){let s=t;i=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<i.length;s++)if(i[s].name===e)return i[s];return null}static CreateClipsFromMorphTargetSequences(t,e,i){let s={},o=/^([\w-]*?)([\d]+)$/;for(let c=0,h=t.length;c<h;c++){let f=t[c],p=f.name.match(o);if(p&&p.length>1){let m=p[1],g=s[m];g||(s[m]=g=[]),g.push(f)}}let a=[];for(let c in s)a.push(this.CreateFromMorphTargetSequence(c,s[c],e,i));return a}resetDuration(){let t=this.tracks,e=0;for(let i=0,s=t.length;i!==s;++i){let o=this.tracks[i];e=Math.max(e,o.times[o.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){let t=[];for(let i=0;i<this.tracks.length;i++)t.push(this.tracks[i].clone());let e=new this.constructor(this.name,this.duration,t,this.blendMode);return e.userData=JSON.parse(JSON.stringify(this.userData)),e}toJSON(){return this.constructor.toJSON(this)}};qn={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(mf(n)||(this.files[n]=t))},get:function(n){if(this.enabled!==!1&&!mf(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};Aa=class{constructor(t,e,i){let s=this,o=!1,a=0,c=0,h,f=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(p){c++,o===!1&&s.onStart!==void 0&&s.onStart(p,a,c),o=!0},this.itemEnd=function(p){a++,s.onProgress!==void 0&&s.onProgress(p,a,c),a===c&&(o=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(p){s.onError!==void 0&&s.onError(p)},this.resolveURL=function(p){return p=p.normalize("NFC"),h?h(p):p},this.setURLModifier=function(p){return h=p,this},this.addHandler=function(p,m){return f.push(p,m),this},this.removeHandler=function(p){let m=f.indexOf(p);return m!==-1&&f.splice(m,2),this},this.getHandler=function(p){for(let m=0,g=f.length;m<g;m+=2){let x=f[m],S=f[m+1];if(x.global&&(x.lastIndex=0),x.test(p))return S}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},hd=new Aa,Kn=class{constructor(t){this.manager=t!==void 0?t:hd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,o){i.load(t,s,e,o)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Kn.DEFAULT_MATERIAL_NAME="__DEFAULT";hi={},Ec=class extends Error{constructor(t,e){super(t),this.response=e}},js=class extends Kn{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,i,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let o=qn.get(`file:${t}`);if(o!==void 0){this.manager.itemStart(t),setTimeout(()=>{e&&e(o),this.manager.itemEnd(t)},0);return}if(hi[t]!==void 0){hi[t].push({onLoad:e,onProgress:i,onError:s});return}hi[t]=[],hi[t].push({onLoad:e,onProgress:i,onError:s});let a=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),c=this.mimeType,h=this.responseType;fetch(a).then(f=>{if(f.status===200||f.status===0){if(f.status===0&&Bt("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||f.body===void 0||f.body.getReader===void 0)return f;let p=hi[t],m=f.body.getReader(),g=f.headers.get("X-File-Size")||f.headers.get("Content-Length"),x=g?parseInt(g):0,S=x!==0,M=0,y=new ReadableStream({start(v){A();function A(){m.read().then(({done:P,value:E})=>{if(P)v.close();else{M+=E.byteLength;let N=new ProgressEvent("progress",{lengthComputable:S,loaded:M,total:x});for(let L=0,b=p.length;L<b;L++){let R=p[L];R.onProgress&&R.onProgress(N)}v.enqueue(E),A()}},P=>{v.error(P)})}}});return new Response(y)}else throw new Ec(`fetch for "${f.url}" responded with ${f.status}: ${f.statusText}`,f)}).then(f=>{switch(h){case"arraybuffer":return f.arrayBuffer();case"blob":return f.blob();case"document":return f.text().then(p=>new DOMParser().parseFromString(p,c));case"json":return f.json();default:if(c==="")return f.text();{let m=/charset="?([^;"\s]*)"?/i.exec(c),g=m&&m[1]?m[1].toLowerCase():void 0,x=new TextDecoder(g);return f.arrayBuffer().then(S=>x.decode(S))}}}).then(f=>{qn.add(`file:${t}`,f);let p=hi[t];delete hi[t];for(let m=0,g=p.length;m<g;m++){let x=p[m];x.onLoad&&x.onLoad(f)}}).catch(f=>{let p=hi[t];if(p===void 0)throw this.manager.itemError(t),f;delete hi[t];for(let m=0,g=p.length;m<g;m++){let x=p[m];x.onError&&x.onError(f)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Ds=new WeakMap,wa=class extends Kn{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let o=this,a=qn.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)o.manager.itemStart(t),setTimeout(function(){e&&e(a),o.manager.itemEnd(t)},0);else{let m=Ds.get(a);m===void 0&&(m=[],Ds.set(a,m)),m.push({onLoad:e,onError:s})}return a}let c=Hs("img");function h(){p(),e&&e(this);let m=Ds.get(this)||[];for(let g=0;g<m.length;g++){let x=m[g];x.onLoad&&x.onLoad(this)}Ds.delete(this),o.manager.itemEnd(t)}function f(m){p(),s&&s(m),qn.remove(`image:${t}`);let g=Ds.get(this)||[];for(let x=0;x<g.length;x++){let S=g[x];S.onError&&S.onError(m)}Ds.delete(this),o.manager.itemError(t),o.manager.itemEnd(t)}function p(){c.removeEventListener("load",h,!1),c.removeEventListener("error",f,!1)}return c.addEventListener("load",h,!1),c.addEventListener("error",f,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(c.crossOrigin=this.crossOrigin),qn.add(`image:${t}`,c),o.manager.itemStart(t),c.fetchPriority=this.priority,c.src=t,c}},Zr=class extends Kn{constructor(t){super(t)}load(t,e,i,s){let o=new Xe,a=new wa(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(c){o.image=c,o.needsUpdate=!0,e!==void 0&&e(o)},i,s),o}},as=class extends Te{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Xt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Jr=class extends as{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Te.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Xt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},pc=new te,gf=new G,_f=new G,Qs=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ht(512,512),this.mapType=_n,this.map=null,this.mapPass=null,this.matrix=new te,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ui,this._frameExtents=new Ht(1,1),this._viewportCount=1,this._viewports=[new _e(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;gf.setFromMatrixPosition(t.matrixWorld),e.position.copy(gf),_f.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(_f),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){pc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(pc,t.coordinateSystem,t.reversedDepth);let o=this._frameExtents,a=s?s.z/o.x:1,c=s?s.w/o.y:1,h=s?s.x/o.x:0,f=s?s.y/o.y:0;t.coordinateSystem===zs||t.reversedDepth?e.set(.5*a,0,0,.5*a+h,0,.5*c,0,.5*c+f,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+h,0,.5*c,0,.5*c+f,0,0,.5,.5,0,0,0,1),e.multiply(pc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},ea=new G,na=new Qe,Yn=new G,Kr=class extends Te{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new te,this.projectionMatrix=new te,this.projectionMatrixInverse=new te,this.coordinateSystem=Pn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ea,na,Yn),Yn.x===1&&Yn.y===1&&Yn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ea,na,Yn.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(ea,na,Yn),Yn.x===1&&Yn.y===1&&Yn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ea,na,Yn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ni=new G,xf=new Ht,yf=new Ht,Ue=class extends Kr{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=es*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ar*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return es*2*Math.atan(Math.tan(Ar*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ni.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ni.x,Ni.y).multiplyScalar(-t/Ni.z),Ni.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ni.x,Ni.y).multiplyScalar(-t/Ni.z)}getViewSize(t,e){return this.getViewBounds(t,xf,yf),e.subVectors(yf,xf)}setViewOffset(t,e,i,s,o,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=o,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ar*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,o=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let h=a.fullWidth,f=a.fullHeight;o+=a.offsetX*s/h,e-=a.offsetY*i/f,s*=a.width/h,i*=a.height/f}let c=this.filmOffset;c!==0&&(o+=t*c/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ac=class extends Qs{constructor(){super(new Ue(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,i=es*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,o=t.distance||e.far;(i!==e.fov||s!==e.aspect||o!==e.far)&&(e.fov=i,e.aspect=s,e.far=o,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},$r=class extends as{constructor(t,e,i=0,s=Math.PI/3,o=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Te.DEFAULT_UP),this.updateMatrix(),this.target=new Te,this.distance=i,this.angle=s,this.penumbra=o,this.decay=a,this.map=null,this.shadow=new Ac}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}},wc=class extends Qs{constructor(){super(new Ue(90,1,.5,500)),this.isPointLightShadow=!0}},jr=class extends as{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new wc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},ls=class extends Kr{constructor(t=-1,e=1,i=1,s=-1,o=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=o,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,o,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=o,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,o=i-t,a=i+t,c=s+e,h=s-e;if(this.view!==null&&this.view.enabled){let f=(this.right-this.left)/this.view.fullWidth/this.zoom,p=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=f*this.view.offsetX,a=o+f*this.view.width,c-=p*this.view.offsetY,h=c-p*this.view.height}this.projectionMatrix.makeOrthographic(o,a,c,h,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Cc=class extends Qs{constructor(){super(new ls(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ki=class extends as{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Te.DEFAULT_UP),this.updateMatrix(),this.target=new Te,this.shadow=new Cc}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},bi=class{static extractUrlBase(t){let e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}},mc=new WeakMap,Qr=class extends Kn{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Bt("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Bt("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(t){return this.options=t,this}load(t,e,i,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let o=this,a=qn.get(`image-bitmap:${t}`);if(a!==void 0){if(o.manager.itemStart(t),a.then){a.then(f=>{mc.has(a)===!0?(s&&s(mc.get(a)),o.manager.itemError(t),o.manager.itemEnd(t)):(e&&e(f),o.manager.itemEnd(t))});return}setTimeout(function(){e&&e(a),o.manager.itemEnd(t)},0);return}let c={};c.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",c.headers=this.requestHeader,c.priority=this.priority,c.cache=this.cache,c.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let h=fetch(t,c).then(function(f){return f.blob()}).then(function(f){return createImageBitmap(f,Object.assign({},o.options,{colorSpaceConversion:"none"}))}).then(function(f){return qn.add(`image-bitmap:${t}`,f),e&&e(f),o.manager.itemEnd(t),f}).catch(function(f){s&&s(f),mc.set(h,f),qn.remove(`image-bitmap:${t}`),o.manager.itemError(t),o.manager.itemEnd(t)});qn.add(`image-bitmap:${t}`,h),o.manager.itemStart(t)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Os=-90,Fs=1,tr=class extends Te{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ue(Os,Fs,t,e);s.layers=this.layers,this.add(s);let o=new Ue(Os,Fs,t,e);o.layers=this.layers,this.add(o);let a=new Ue(Os,Fs,t,e);a.layers=this.layers,this.add(a);let c=new Ue(Os,Fs,t,e);c.layers=this.layers,this.add(c);let h=new Ue(Os,Fs,t,e);h.layers=this.layers,this.add(h);let f=new Ue(Os,Fs,t,e);f.layers=this.layers,this.add(f)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,o,a,c,h]=e;for(let f of e)this.remove(f);if(t===Pn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),c.up.set(0,1,0),c.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(t===zs)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),c.up.set(0,-1,0),c.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let f of e)this.add(f),f.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[o,a,c,h,f,p]=this.children,m=t.getRenderTarget(),g=t.getActiveCubeFace(),x=t.getActiveMipmapLevel(),S=t.xr.enabled;t.xr.enabled=!1;let M=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let y=!1;t.isWebGLRenderer===!0?y=t.state.buffers.depth.getReversed():y=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),y&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,1,s),y&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),y&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(i,3,s),y&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(i,4,s),y&&t.autoClear===!1&&t.clearDepth(),t.render(e,f),i.texture.mipmapsAutoUpdate=M,t.setRenderTarget(i,5,s),y&&t.autoClear===!1&&t.clearDepth(),t.render(e,p),t.setRenderTarget(m,g,x),t.xr.enabled=S,i.texture.needsPMREMUpdate=!0}},Ca=class extends Ue{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},ch="\\[\\]\\.:\\/",pg=new RegExp("["+ch+"]","g"),hh="[^"+ch+"]",mg="[^"+ch.replace("\\.","")+"]",gg=/((?:WC+[\/:])*)/.source.replace("WC",hh),_g=/(WCOD+)?/.source.replace("WCOD",mg),xg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",hh),yg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",hh),vg=new RegExp("^"+gg+_g+xg+yg+"$"),Sg=["material","materials","bones","map"],Pc=class{constructor(t,e,i){let s=i||ye.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,o=i.length;s!==o;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},ye=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(pg,"")}static parseTrackName(t){let e=vg.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let o=i.nodeName.substring(s+1);Sg.indexOf(o)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=o)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(o){for(let a=0;a<o.length;a++){let c=o[a];if(c.name===e||c.uuid===e)return c;let h=i(c.children);if(h)return h}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,o=i.length;s!==o;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,o=i.length;s!==o;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,o=i.length;s!==o;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,o=i.length;s!==o;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,o=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Bt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let f=e.objectIndex;switch(i){case"materials":if(!t.material){Zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Zt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Zt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let p=0;p<t.length;p++)if(t[p].name===f){f=p;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Zt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Zt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(f!==void 0){if(t[f]===void 0){Zt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[f]}}let a=t[s];if(a===void 0){let f=e.nodeName;Zt("PropertyBinding: Trying to update property for track: "+f+"."+s+" but it wasn't found.",t);return}let c=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?c=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(c=this.Versioning.MatrixWorldNeedsUpdate);let h=this.BindingType.Direct;if(o!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[o]!==void 0&&(o=t.morphTargetDictionary[o])}h=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=o}else a.fromArray!==void 0&&a.toArray!==void 0?(h=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(h=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[h],this.setValue=this.SetterByBindingTypeAndVersioning[h][c]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ye.Composite=Pc;ye.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ye.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ye.prototype.GetterByBindingType=[ye.prototype._getValue_direct,ye.prototype._getValue_array,ye.prototype._getValue_arrayElement,ye.prototype._getValue_toArray];ye.prototype.SetterByBindingTypeAndVersioning=[[ye.prototype._setValue_direct,ye.prototype._setValue_direct_setNeedsUpdate,ye.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_array,ye.prototype._setValue_array_setNeedsUpdate,ye.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_arrayElement,ye.prototype._setValue_arrayElement_setNeedsUpdate,ye.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_fromArray,ye.prototype._setValue_fromArray_setNeedsUpdate,ye.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];dS=new Float32Array(1),er=class{constructor(t=1,e=0,i=0){this.radius=t,this.phi=e,this.theta=i}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=re(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(re(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},gh=class gh{constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let o=this.elements;return o[0]=t,o[2]=e,o[1]=i,o[3]=s,this}};gh.prototype.isMatrix2=!0;Ic=gh,to=class extends Hn{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Bt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187")});function Ld(){let n=null,t=!1,e=null,i=null;function s(o,a){i=n.requestAnimationFrame(s),e(o,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){n=o}}}function Tg(n){let t=new WeakMap;function e(c,h){let f=c.array,p=c.usage,m=f.byteLength,g=n.createBuffer();n.bindBuffer(h,g),n.bufferData(h,f,p),c.onUploadCallback();let x;if(f instanceof Float32Array)x=n.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)x=n.HALF_FLOAT;else if(f instanceof Uint16Array)c.isFloat16BufferAttribute?x=n.HALF_FLOAT:x=n.UNSIGNED_SHORT;else if(f instanceof Int16Array)x=n.SHORT;else if(f instanceof Uint32Array)x=n.UNSIGNED_INT;else if(f instanceof Int32Array)x=n.INT;else if(f instanceof Int8Array)x=n.BYTE;else if(f instanceof Uint8Array)x=n.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)x=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:g,type:x,bytesPerElement:f.BYTES_PER_ELEMENT,version:c.version,size:m}}function i(c,h,f){let p=h.array,m=h.updateRanges;if(n.bindBuffer(f,c),m.length===0)n.bufferSubData(f,0,p);else{m.sort((x,S)=>x.start-S.start);let g=0;for(let x=1;x<m.length;x++){let S=m[g],M=m[x];M.start<=S.start+S.count+1?S.count=Math.max(S.count,M.start+M.count-S.start):(++g,m[g]=M)}m.length=g+1;for(let x=0,S=m.length;x<S;x++){let M=m[x];n.bufferSubData(f,M.start*p.BYTES_PER_ELEMENT,p,M.start,M.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=t.get(c);h&&(n.deleteBuffer(h.buffer),t.delete(c))}function a(c,h){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let p=t.get(c);(!p||p.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let f=t.get(c);if(f===void 0)t.set(c,e(c,h));else if(f.version<c.version){if(f.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(f.buffer,c,h),f.version=c.version}}return{get:s,remove:o,update:a}}function rx(n,t,e,i,s,o){let a=new Xt(0),c=s===!0?0:1,h,f,p=null,m=0,g=null;function x(A){let P=A.isScene===!0?A.background:null;if(P&&P.isTexture){let E=A.backgroundBlurriness>0;P=t.get(P,E)}return P}function S(A){let P=!1,E=x(A);E===null?y(a,c):E&&E.isColor&&(y(E,1),P=!0);let N=n.xr.getEnvironmentBlendMode();N==="additive"?e.buffers.color.setClear(0,0,0,1,o):N==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,o),(n.autoClear||P)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function M(A,P){let E=x(P);E&&E.isCubeTexture?(f===void 0&&(f=new Ye(new Ks(1,1,1),new Zn({name:"BackgroundCubeMaterial",uniforms:ps(ei.backgroundCube.uniforms),vertexShader:ei.backgroundCube.vertexShader,fragmentShader:ei.backgroundCube.fragmentShader,side:an,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(N,L,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(f)),f.material.uniforms.envMap.value=E,f.material.uniforms.backgroundBlurriness.value=P.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(sx.makeRotationFromEuler(P.backgroundRotation)).transpose(),E.isRenderTargetTexture===!1&&f.material.uniforms.backgroundRotation.value.premultiply(Nd),f.material.toneMapped=se.getTransfer(E.colorSpace)!==pe,(p!==E||m!==E.version||g!==n.toneMapping)&&(f.material.needsUpdate=!0,p=E,m=E.version,g=n.toneMapping),f.layers.enableAll(),A.unshift(f,f.geometry,f.material,0,0,null)):E&&E.isTexture&&(h===void 0&&(h=new Ye(new os(2,2),new Zn({name:"BackgroundMaterial",uniforms:ps(ei.background.uniforms),vertexShader:ei.background.vertexShader,fragmentShader:ei.background.fragmentShader,side:$n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(h)),h.material.uniforms.t2D.value=E,h.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,h.material.toneMapped=se.getTransfer(E.colorSpace)!==pe,E.matrixAutoUpdate===!0&&E.updateMatrix(),h.material.uniforms.uvTransform.value.copy(E.matrix),(p!==E||m!==E.version||g!==n.toneMapping)&&(h.material.needsUpdate=!0,p=E,m=E.version,g=n.toneMapping),h.layers.enableAll(),A.unshift(h,h.geometry,h.material,0,0,null))}function y(A,P){A.getRGB(xl,lh(n)),e.buffers.color.setClear(xl.r,xl.g,xl.b,P,o)}function v(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0)}return{getClearColor:function(){return a},setClearColor:function(A,P=1){a.set(A),c=P,y(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(A){c=A,y(a,c)},render:S,addToRenderList:M,dispose:v}}function ox(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=g(null),o=s,a=!1;function c(V,K,et,k,tt){let at=!1,$=m(V,k,et,K);o!==$&&(o=$,f(o.object)),at=x(V,k,et,tt),at&&S(V,k,et,tt),tt!==null&&t.update(tt,n.ELEMENT_ARRAY_BUFFER),(at||a)&&(a=!1,E(V,K,et,k),tt!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(tt).buffer))}function h(){return n.createVertexArray()}function f(V){return n.bindVertexArray(V)}function p(V){return n.deleteVertexArray(V)}function m(V,K,et,k){let tt=k.wireframe===!0,at=i[K.id];at===void 0&&(at={},i[K.id]=at);let $=V.isInstancedMesh===!0?V.id:0,mt=at[$];mt===void 0&&(mt={},at[$]=mt);let Q=mt[et.id];Q===void 0&&(Q={},mt[et.id]=Q);let ct=Q[tt];return ct===void 0&&(ct=g(h()),Q[tt]=ct),ct}function g(V){let K=[],et=[],k=[];for(let tt=0;tt<e;tt++)K[tt]=0,et[tt]=0,k[tt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:K,enabledAttributes:et,attributeDivisors:k,object:V,attributes:{},index:null}}function x(V,K,et,k){let tt=o.attributes,at=K.attributes,$=0,mt=et.getAttributes();for(let Q in mt)if(mt[Q].location>=0){let dt=tt[Q],Ot=at[Q];if(Ot===void 0&&(Q==="instanceMatrix"&&V.instanceMatrix&&(Ot=V.instanceMatrix),Q==="instanceColor"&&V.instanceColor&&(Ot=V.instanceColor)),dt===void 0||dt.attribute!==Ot||Ot&&dt.data!==Ot.data)return!0;$++}return o.attributesNum!==$||o.index!==k}function S(V,K,et,k){let tt={},at=K.attributes,$=0,mt=et.getAttributes();for(let Q in mt)if(mt[Q].location>=0){let dt=at[Q];dt===void 0&&(Q==="instanceMatrix"&&V.instanceMatrix&&(dt=V.instanceMatrix),Q==="instanceColor"&&V.instanceColor&&(dt=V.instanceColor));let Ot={};Ot.attribute=dt,dt&&dt.data&&(Ot.data=dt.data),tt[Q]=Ot,$++}o.attributes=tt,o.attributesNum=$,o.index=k}function M(){let V=o.newAttributes;for(let K=0,et=V.length;K<et;K++)V[K]=0}function y(V){v(V,0)}function v(V,K){let et=o.newAttributes,k=o.enabledAttributes,tt=o.attributeDivisors;et[V]=1,k[V]===0&&(n.enableVertexAttribArray(V),k[V]=1),tt[V]!==K&&(n.vertexAttribDivisor(V,K),tt[V]=K)}function A(){let V=o.newAttributes,K=o.enabledAttributes;for(let et=0,k=K.length;et<k;et++)K[et]!==V[et]&&(n.disableVertexAttribArray(et),K[et]=0)}function P(V,K,et,k,tt,at,$){$===!0?n.vertexAttribIPointer(V,K,et,tt,at):n.vertexAttribPointer(V,K,et,k,tt,at)}function E(V,K,et,k){M();let tt=k.attributes,at=et.getAttributes(),$=K.defaultAttributeValues;for(let mt in at){let Q=at[mt];if(Q.location>=0){let ct=tt[mt];if(ct===void 0&&(mt==="instanceMatrix"&&V.instanceMatrix&&(ct=V.instanceMatrix),mt==="instanceColor"&&V.instanceColor&&(ct=V.instanceColor)),ct!==void 0){let dt=ct.normalized,Ot=ct.itemSize,Jt=t.get(ct);if(Jt===void 0)continue;let nt=Jt.buffer,wt=Jt.type,Lt=Jt.bytesPerElement,Gt=wt===n.INT||wt===n.UNSIGNED_INT||ct.gpuType===Na;if(ct.isInterleavedBufferAttribute){let Ct=ct.data,Qt=Ct.isInterleavedBuffer===!0?Ct.stride:Ct.itemSize,we=ct.offset;if(Ct.isInstancedInterleavedBuffer||Ct.isInstancedBufferAttribute){for(let kt=0;kt<Q.locationSize;kt++)v(Q.location+kt,Ct.meshPerAttribute);V.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=Ct.meshPerAttribute*Ct.count)}else for(let kt=0;kt<Q.locationSize;kt++)y(Q.location+kt);n.bindBuffer(n.ARRAY_BUFFER,nt);for(let kt=0;kt<Q.locationSize;kt++)P(Q.location+kt,Ot/Q.locationSize,wt,dt,Qt*Lt,(we+Ot/Q.locationSize*kt)*Lt,Gt)}else{if(ct.isInstancedBufferAttribute){for(let Ct=0;Ct<Q.locationSize;Ct++)v(Q.location+Ct,ct.meshPerAttribute);V.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let Ct=0;Ct<Q.locationSize;Ct++)y(Q.location+Ct);n.bindBuffer(n.ARRAY_BUFFER,nt);for(let Ct=0;Ct<Q.locationSize;Ct++)P(Q.location+Ct,Ot/Q.locationSize,wt,dt,Ot*Lt,Ot/Q.locationSize*Ct*Lt,Gt)}}else if($!==void 0){let dt=$[mt];if(dt!==void 0)switch(dt.length){case 2:n.vertexAttrib2fv(Q.location,dt);break;case 3:n.vertexAttrib3fv(Q.location,dt);break;case 4:n.vertexAttrib4fv(Q.location,dt);break;default:n.vertexAttrib1fv(Q.location,dt)}}}}A()}function N(){W();for(let V in i){let K=i[V];for(let et in K){let k=K[et];for(let tt in k){let at=k[tt];for(let $ in at)p(at[$].object),delete at[$];delete k[tt]}}delete i[V]}}function L(V){if(i[V.id]===void 0)return;let K=i[V.id];for(let et in K){let k=K[et];for(let tt in k){let at=k[tt];for(let $ in at)p(at[$].object),delete at[$];delete k[tt]}}delete i[V.id]}function b(V){for(let K in i){let et=i[K];for(let k in et){let tt=et[k];if(tt[V.id]===void 0)continue;let at=tt[V.id];for(let $ in at)p(at[$].object),delete at[$];delete tt[V.id]}}}function R(V){for(let K in i){let et=i[K],k=V.isInstancedMesh===!0?V.id:0,tt=et[k];if(tt!==void 0){for(let at in tt){let $=tt[at];for(let mt in $)p($[mt].object),delete $[mt];delete tt[at]}delete et[k],Object.keys(et).length===0&&delete i[K]}}}function W(){z(),a=!0,o!==s&&(o=s,f(o.object))}function z(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:c,reset:W,resetDefaultState:z,dispose:N,releaseStatesOfGeometry:L,releaseStatesOfObject:R,releaseStatesOfProgram:b,initAttributes:M,enableAttribute:y,disableUnusedAttributes:A}}function ax(n,t,e){let i;function s(h){i=h}function o(h,f){n.drawArrays(i,h,f),e.update(f,i,1)}function a(h,f,p){p!==0&&(n.drawArraysInstanced(i,h,f,p),e.update(f,i,p))}function c(h,f,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,h,0,f,0,p);let g=0;for(let x=0;x<p;x++)g+=f[x];e.update(g,i,1)}this.setMode=s,this.render=o,this.renderInstances=a,this.renderMultiDraw=c}function lx(n,t,e,i){let s;function o(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let b=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(b){return!(b!==Nn&&i.convert(b)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function c(b){let R=b===Vn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(b!==_n&&b!==En&&!R&&i.convert(b)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function h(b){if(b==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let f=e.precision!==void 0?e.precision:"highp",p=h(f);p!==f&&(Bt("WebGLRenderer:",f,"not supported, using",p,"instead."),f=p);let m=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),g=e.logarithmicDepthBuffer===!0&&m===!1;e.reversedDepthBuffer===!0&&m===!1&&Bt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&m===!0&&Bt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let x=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),S=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=n.getParameter(n.MAX_TEXTURE_SIZE),y=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),v=n.getParameter(n.MAX_VERTEX_ATTRIBS),A=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),P=n.getParameter(n.MAX_VARYING_VECTORS),E=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),N=n.getParameter(n.MAX_SAMPLES),L=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:h,textureFormatReadable:a,textureTypeReadable:c,precision:f,logarithmicDepthBuffer:g,reversedDepthBuffer:m,maxTextures:x,maxVertexTextures:S,maxTextureSize:M,maxCubemapSize:y,maxAttributes:v,maxVertexUniforms:A,maxVaryings:P,maxFragmentUniforms:E,maxSamples:N,samples:L}}function cx(n){let t=this,e=null,i=0,s=!1,o=!1,a=new bn,c=new jt,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(m,g){let x=m.length!==0||g||i!==0||s;return s=g,i=m.length,x},this.beginShadows=function(){o=!0,p(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(m,g){e=p(m,g,0)},this.setState=function(m,g,x){let S=m.clippingPlanes,M=m.clipIntersection,y=m.clipShadows,v=n.get(m);if(!s||S===null||S.length===0||o&&!y)o?p(null):f();else{let A=o?0:i,P=A*4,E=v.clippingState||null;h.value=E,E=p(S,g,P,x);for(let N=0;N!==P;++N)E[N]=e[N];v.clippingState=E,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=A}};function f(){h.value!==e&&(h.value=e,h.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function p(m,g,x,S){let M=m!==null?m.length:0,y=null;if(M!==0){if(y=h.value,S!==!0||y===null){let v=x+M*4,A=g.matrixWorldInverse;c.getNormalMatrix(A),(y===null||y.length<v)&&(y=new Float32Array(v));for(let P=0,E=x;P!==M;++P,E+=4)a.copy(m[P]).applyMatrix4(A,c),a.normal.toArray(y,E),y[E+3]=a.constant}h.value=y,h.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,y}}function fd(n,t,e){return new uo(n,{minFilter:Ln,generateMipmaps:t,type:Vn,colorSpace:sn,depthBuffer:e})}function fo(n,t,e){return new Zn({name:n,uniforms:t,vertexShader:ie.cube_vert,fragmentShader:e,side:an,blending:cs,depthTest:!1,depthWrite:!1})}function mx(){return fo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Dd}u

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
	`)}function gx(){return fo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Od}},`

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
	`)}function _x(){return fo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ux}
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
	`)}function dd(){return fo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function pd(){return fo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function xx(n){let t=new WeakMap,e=new WeakMap,i=null;function s(g,x=!1){return g==null?null:x?a(g):o(g)}function o(g){if(g&&g.isTexture){let x=g.mapping;if(x===Ia||x===Ra)if(t.has(g)){let S=t.get(g).texture;return c(S,g.mapping)}else{let S=g.image;if(S&&S.height>0){let M=new uo(S.height);return M.fromEquirectangularTexture(n,g),t.set(g,M),g.addEventListener("dispose",f),c(M.texture,g.mapping)}else return null}}return g}function a(g){if(g&&g.isTexture&&g.isPMREMTexture!==!0){let x=g.mapping,S=x===Ia||x===Ra,M=x===us||x===sr;if(S||M){let y=e.get(g),v=y!==void 0?y.texture.pmremVersion:0;if(g.isRenderTargetTexture&&g.pmremVersion!==v)return i===null&&(i=new vl(n)),y=S?i.fromEquirectangular(g,y):i.fromCubemap(g,y),y.texture.pmremVersion=g.pmremVersion,e.set(g,y),y.texture;if(y!==void 0)return y.texture;{let A=g.image;return S&&A&&A.height>0||M&&A&&h(A)?(i===null&&(i=new vl(n)),y=S?i.fromEquirectangular(g):i.fromCubemap(g),y.texture.pmremVersion=g.pmremVersion,e.set(g,y),g.addEventListener("dispose",p),y.texture):null}}}return g}function c(g,x){return x===Ia?g.mapping=us:x===Ra&&(g.mapping=sr),g}function h(g){let x=0,S=6;for(let M=0;M<S;M++)g[M]!==void 0&&x++;return x===S}function f(g){let x=g.target;x.removeEventListener("dispose",f);let S=t.get(x);S!==void 0&&(t.delete(x),S.dispose())}function p(g){let x=g.target;x.removeEventListener("dispose",p);let S=e.get(x);S!==void 0&&(e.delete(x),S.dispose())}function m(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:m}}function yx(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&ji("WebGLRenderer: "+i+" extension not supported."),s}}}function vx(n,t,e,i){let s={},o=new WeakMap,a=new FinalizationRegistry(S=>delete s[S]);function c(S){h(S.target)}function h(S){S.index!==null&&t.remove(S.index);for(let y in S.attributes)t.remove(S.attributes[y]);S.removeEventListener("dispose",c),delete s[S.id],a.unregister(S);let M=o.get(S);M&&(t.remove(M),o.delete(S)),i.releaseStatesOfGeometry(S),S.isInstancedBufferGeometry===!0&&delete S._maxInstanceCount,e.memory.geometries--}function f(S,M){return s[M.id]!==void 0||(M.addEventListener("dispose",c),s[M.id]=new WeakRef(M),a.register(M,M.id,M),e.memory.geometries++),M}function p(S){let M=S.attributes;for(let y in M)t.update(M[y],n.ARRAY_BUFFER)}function m(S){let M=S.index,y=S.attributes.position,v=0;if(y===void 0)return;let A=M!==null?M.array.length:y.array.length/3-1,P=y.count>=65535?Dr:Nr,E=new P(Math.ceil(A/3)*6,1),N=E.array;if(M!==null){let b=M.array;v=M.version;for(let R=0,W=0;R<A;R+=3){let z=b[R+0],V=b[R+1],K=b[R+2];N[W++]=z,N[W++]=V,N[W++]=V,N[W++]=K,N[W++]=K,N[W++]=z}}else{v=y.version;for(let b=0,R=0;b<A;b+=3){let W=b+0,z=b+1,V=b+2;N[R++]=W,N[R++]=z,N[R++]=z,N[R++]=V,N[R++]=V,N[R++]=W}}E.version=v;let L=o.get(S);L&&t.remove(L),o.set(S,E)}function g(S){let M=o.get(S);if(M){let y=S.index;y!==null&&M.version<y.version&&m(S)}else m(S);return o.get(S)}function x(){for(let S in s){let M=s[S].deref();M!==void 0&&h(M)}}return{get:f,update:p,getWireframeAttribute:g,dispose:x}}function Sx(n,t,e){let i;function s(m){i=m}let o,a;function c(m){o=m.type,a=m.bytesPerElement}function h(m,g){n.drawElements(i,g,o,m*a),e.update(g,i,1)}function f(m,g,x){x!==0&&(n.drawElementsInstanced(i,g,o,m*a,x),e.update(g,i,x))}function p(m,g,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,g,0,o,m,0,x);let M=0;for(let y=0;y<x;y++)M+=g[y];e.update(M,i,1)}this.setMode=s,this.setIndex=c,this.render=h,this.renderInstances=f,this.renderMultiDraw=p}function Mx(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(o,a,c){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=c*(o/3);break;case n.LINES:e.lines+=c*(o/2);break;case n.LINE_STRIP:e.lines+=c*(o-1);break;case n.LINE_LOOP:e.lines+=c*o;break;case n.POINTS:e.points+=c*o;break;default:Zt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function bx(n,t,e){let i=new WeakMap,s=new _e;function o(a,c,h){let f=a.morphTargetInfluences,p=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,m=p!==void 0?p.length:0,g=i.get(c);if(g===void 0||g.count!==m){let W=function(){b.dispose(),i.delete(c),c.removeEventListener("dispose",W)};g!==void 0&&g.texture.dispose();let x=c.morphAttributes.position!==void 0,S=c.morphAttributes.normal!==void 0,M=c.morphAttributes.color!==void 0,y=c.morphAttributes.position||[],v=c.morphAttributes.normal||[],A=c.morphAttributes.color||[],P=0;x===!0&&(P=1),S===!0&&(P=2),M===!0&&(P=3);let E=c.attributes.position.count*P,N=1;E>t.maxTextureSize&&(N=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize);let L=new Float32Array(E*N*4*m),b=new Ir(L,E,N,m);b.type=En,b.needsUpdate=!0;let R=P*4;for(let z=0;z<m;z++){let V=y[z],K=v[z],et=A[z],k=E*N*4*z;for(let tt=0;tt<V.count;tt++){let at=tt*R;x===!0&&(s.fromBufferAttribute(V,tt),L[k+at+0]=s.x,L[k+at+1]=s.y,L[k+at+2]=s.z,L[k+at+3]=0),S===!0&&(s.fromBufferAttribute(K,tt),L[k+at+4]=s.x,L[k+at+5]=s.y,L[k+at+6]=s.z,L[k+at+7]=0),M===!0&&(s.fromBufferAttribute(et,tt),L[k+at+8]=s.x,L[k+at+9]=s.y,L[k+at+10]=s.z,L[k+at+11]=et.itemSize===4?s.w:1)}}g={count:m,texture:b,size:new Ht(E,N)},i.set(c,g),c.addEventListener("dispose",W)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)h.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let x=0;for(let M=0;M<f.length;M++)x+=f[M];let S=c.morphTargetsRelative?1:1-x;h.getUniforms().setValue(n,"morphTargetBaseInfluence",S),h.getUniforms().setValue(n,"morphTargetInfluences",f)}h.getUniforms().setValue(n,"morphTargetsTexture",g.texture,e),h.getUniforms().setValue(n,"morphTargetsTextureSize",g.size)}return{update:o}}function Tx(n,t,e,i,s){let o=new WeakMap;function a(f){let p=s.render.frame,m=f.geometry,g=t.get(f,m);if(o.get(g)!==p&&(t.update(g),o.set(g,p)),f.isInstancedMesh&&(f.hasEventListener("dispose",h)===!1&&f.addEventListener("dispose",h),o.get(f)!==p&&(e.update(f.instanceMatrix,n.ARRAY_BUFFER),f.instanceColor!==null&&e.update(f.instanceColor,n.ARRAY_BUFFER),o.set(f,p))),f.isSkinnedMesh){let x=f.skeleton;o.get(x)!==p&&(x.update(),o.set(x,p))}return g}function c(){o=new WeakMap}function h(f){let p=f.target;p.removeEventListener("dispose",h),i.releaseStatesOfObject(p),e.remove(p.instanceMatrix),p.instanceColor!==null&&e.remove(p.instanceColor)}return{update:a,dispose:c}}function Ax(n,t,e,i,s,o){let a=new Tn(t,e,{type:n,depthBuffer:s,stencilBuffer:o,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),c=null,h=null,f=null,p=new We;p.setAttribute("position",new qe([-1,3,0,-1,-1,0,3,-1,0],3)),p.setAttribute("uv",new qe([0,2,0,0,2,0],2));let m=new xa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),g=new Ye(p,m),x=new ls(-1,1,1,-1,0,1),S=null,M=null,y=!1,v,A=null,P=[],E=!1;this.setSize=function(N,L){a.setSize(N,L),c!==null&&c.setSize(N,L),h!==null&&h.setSize(N,L);for(let b=0;b<P.length;b++){let R=P[b];R.setSize&&R.setSize(N,L)}},this.setEffects=function(N){P=N,E=P.length>0&&P[0].isRenderPass===!0;let L=a.width,b=a.height;P.length>0&&c===null&&(c=new Tn(L,b,{type:Vn,depthBuffer:!1,stencilBuffer:!1}),h=new Tn(L,b,{type:Vn,depthBuffer:!1,stencilBuffer:!1}));let R=s===!0&&P.some(W=>W.needsDepthTexture===!0);R!==(a.depthTexture!==null)&&(R===!0&&f===null&&(f=new _i(L,b),o===!0&&(f.format=Ti,f.type=ds)),a.dispose(),a.depthTexture=R?f:null,a.resolveDepthBuffer=R,a.storeMultisampledDepthBuffer=R);for(let W=0;W<P.length;W++){let z=P[W];z.setSize&&z.setSize(L,b),R&&z.needsDepthTexture===!0&&z.setDepthTexture&&z.setDepthTexture(f)}},this.begin=function(N,L){if(y||N.toneMapping===jn&&P.length===0)return!1;if(A=L,L!==null){let b=L.width,R=L.height;(a.width!==b||a.height!==R)&&this.setSize(b,R)}return E===!1&&N.setRenderTarget(a),v=N.toneMapping,N.toneMapping=jn,!0},this.hasRenderPass=function(){return E},this.end=function(N,L){N.toneMapping=v,y=!0;let b=a,R=c;for(let W=0;W<P.length;W++){let z=P[W];z.enabled!==!1&&(z.render(N,R,b,L),z.needsSwap!==!1&&(b=R,R=R===c?h:c))}if(S!==N.outputColorSpace||M!==N.toneMapping){S=N.outputColorSpace,M=N.toneMapping,m.defines={},se.getTransfer(S)===pe&&(m.defines.SRGB_TRANSFER="");let W=Ex[M];W&&(m.defines[W]=""),m.needsUpdate=!0}m.uniforms.tDiffuse.value=b.texture,N.setRenderTarget(A),N.render(g,x),A=null,y=!1},this.isCompositing=function(){return y},this.dispose=function(){a.dispose(),c!==null&&c.dispose(),h!==null&&h.dispose(),p.dispose(),m.dispose()}}function hr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,o=md[s];if(o===void 0&&(o=new Float32Array(s),md[s]=o),t!==0){i.toArray(o,0);for(let a=1,c=0;a!==t;++a)c+=e,n[a].toArray(o,c)}return o}function ze(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function He(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Ml(n,t){let e=gd[t];e===void 0&&(e=new Int32Array(t),gd[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function wx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Cx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;n.uniform2fv(this.addr,t),He(e,t)}}function Px(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ze(e,t))return;n.uniform3fv(this.addr,t),He(e,t)}}function Ix(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;n.uniform4fv(this.addr,t),He(e,t)}}function Rx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ze(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),He(e,t)}else{if(ze(e,i))return;yd.set(i),n.uniformMatrix2fv(this.addr,!1,yd),He(e,i)}}function Lx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ze(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),He(e,t)}else{if(ze(e,i))return;xd.set(i),n.uniformMatrix3fv(this.addr,!1,xd),He(e,i)}}function Nx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ze(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),He(e,t)}else{if(ze(e,i))return;_d.set(i),n.uniformMatrix4fv(this.addr,!1,_d),He(e,i)}}function Dx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Ox(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;n.uniform2iv(this.addr,t),He(e,t)}}function Fx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ze(e,t))return;n.uniform3iv(this.addr,t),He(e,t)}}function Ux(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;n.uniform4iv(this.addr,t),He(e,t)}}function Bx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function kx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;n.uniform2uiv(this.addr,t),He(e,t)}}function zx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ze(e,t))return;n.uniform3uiv(this.addr,t),He(e,t)}}function Hx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;n.uniform4uiv(this.addr,t),He(e,t)}}function bl(n){return n.version===0&&(n.compareFunction=eh,n.needsUpdate=!0),n}function Gx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let o;this.type===n.SAMPLER_2D_SHADOW?o=bl(Ud):o=Fd,e.setTexture2D(t||o,s)}function Vx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||zd,s)}function Xx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let o;this.type===n.SAMPLER_CUBE_SHADOW?o=bl(Bd):o=Hd,e.setTextureCube(t||o,s)}function Wx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||kd,s)}function Yx(n){switch(n){case 5126:return wx;case 35664:return Cx;case 35665:return Px;case 35666:return Ix;case 35674:return Rx;case 35675:return Lx;case 35676:return Nx;case 5124:case 35670:return Dx;case 35667:case 35671:return Ox;case 35668:case 35672:return Fx;case 35669:case 35673:return Ux;case 5125:return Bx;case 36294:return kx;case 36295:return zx;case 36296:return Hx;case 35678:case 36198:case 36298:case 36306:case 35682:return Gx;case 35679:case 36299:case 36307:return Vx;case 35680:case 36300:case 36308:case 36293:return Xx;case 36289:case 36303:case 36311:case 36292:return Wx}}function qx(n,t){n.uniform1fv(this.addr,t)}function Zx(n,t){let e=hr(t,this.size,2);n.uniform2fv(this.addr,e)}function Jx(n,t){let e=hr(t,this.size,3);n.uniform3fv(this.addr,e)}function Kx(n,t){let e=hr(t,this.size,4);n.uniform4fv(this.addr,e)}function $x(n,t){let e=hr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function jx(n,t){let e=hr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Qx(n,t){let e=hr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function ty(n,t){n.uniform1iv(this.addr,t)}function ey(n,t){n.uniform2iv(this.addr,t)}function ny(n,t){n.uniform3iv(this.addr,t)}function iy(n,t){n.uniform4iv(this.addr,t)}function sy(n,t){n.uniform1uiv(this.addr,t)}function ry(n,t){n.uniform2uiv(this.addr,t)}function oy(n,t){n.uniform3uiv(this.addr,t)}function ay(n,t){n.uniform4uiv(this.addr,t)}function ly(n,t,e){let i=this.cache,s=t.length,o=Ml(e,s);ze(i,o)||(n.uniform1iv(this.addr,o),He(i,o));let a;this.type===n.SAMPLER_2D_SHADOW?a=bl(Ud):a=Fd;for(let c=0;c!==s;++c)e.setTexture2D(t[c]||a,o[c])}function cy(n,t,e){let i=this.cache,s=t.length,o=Ml(e,s);ze(i,o)||(n.uniform1iv(this.addr,o),He(i,o));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||zd,o[a])}function hy(n,t,e){let i=this.cache,s=t.length,o=Ml(e,s);ze(i,o)||(n.uniform1iv(this.addr,o),He(i,o));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=bl(Bd):a=Hd;for(let c=0;c!==s;++c)e.setTextureCube(t[c]||a,o[c])}function uy(n,t,e){let i=this.cache,s=t.length,o=Ml(e,s);ze(i,o)||(n.uniform1iv(this.addr,o),He(i,o));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||kd,o[a])}function fy(n){switch(n){case 5126:return qx;case 35664:return Zx;case 35665:return Jx;case 35666:return Kx;case 35674:return $x;case 35675:return jx;case 35676:return Qx;case 5124:case 35670:return ty;case 35667:case 35671:return ey;case 35668:case 35672:return ny;case 35669:case 35673:return iy;case 5125:return sy;case 36294:return ry;case 36295:return oy;case 36296:return ay;case 35678:case 36198:case 36298:case 36306:case 35682:return ly;case 35679:case 36299:case 36307:return cy;case 35680:case 36300:case 36308:case 36293:return hy;case 36289:case 36303:case 36311:case 36292:return uy}}function vd(n,t){n.seq.push(t),n.map[t.id]=t}function dy(n,t,e){let i=n.name,s=i.length;for(xh.lastIndex=0;;){let o=xh.exec(i),a=xh.lastIndex,c=o[1],h=o[2]==="]",f=o[3];if(h&&(c=c|0),f===void 0||f==="["&&a+2===s){vd(e,f===void 0?new vh(c,n,t):new Sh(c,n,t));break}else{let m=e.map[c];m===void 0&&(m=new Mh(c),vd(e,m)),e=m}}}function Sd(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}function gy(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let a=s;a<o;a++){let c=a+1;i.push(`${c===t?">":" "} ${c}: ${e[a]}`)}return i.join(`
`)}function _y(n){se._getMatrix(Md,se.workingColorSpace,n);let t=`mat3( ${Md.elements.map(e=>e.toFixed(4))} )`;switch(se.getTransfer(n)){case Cr:return[t,"LinearTransferOETF"];case pe:return[t,"sRGBTransferOETF"];default:return Bt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function bd(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),o=(n.getShaderInfoLog(t)||"").trim();if(i&&o==="")return"";let a=/ERROR: 0:(\d+)/.exec(o);if(a){let c=parseInt(a[1]);return e.toUpperCase()+`

`+o+`

`+gy(n.getShaderSource(t),c)}else return o}function xy(n,t){let e=_y(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function vy(n,t){let e=yy[t];return e===void 0?(Bt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function Sy(){se.getLuminanceCoefficients(yl);let n=yl.x.toFixed(4),t=yl.y.toFixed(4),e=yl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function My(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ho).join(`
`)}function by(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Ty(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let o=n.getActiveAttrib(t,s),a=o.name,c=1;o.type===n.FLOAT_MAT2&&(c=2),o.type===n.FLOAT_MAT3&&(c=3),o.type===n.FLOAT_MAT4&&(c=4),e[a]={type:o.type,location:n.getAttribLocation(t,a),locationSize:c}}return e}function ho(n){return n!==""}function Td(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Ed(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function bh(n){return n.replace(Ey,Ay)}function Ay(n,t){let e=ie[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return bh(e)}function Ad(n){return n.replace(wy,Cy)}function Cy(n,t,e,i){let s="";for(let o=parseInt(t);o<parseInt(e);o++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function wd(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Iy(n){return Py[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function Ly(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Ry[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}function Dy(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Ny[n.combine]||"ENVMAP_BLENDING_NONE"}function Oy(n,t,e,i){let s=n.getContext(),o=e.defines,a=e.vertexShader,c=e.fragmentShader,h=Iy(e),f=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",p=Ly(e),m=Dy(e),g=My(e),x=by(o),S=s.createProgram(),M,y,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(M=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(ho).join(`
`),M.length>0&&(M+=`
`),y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(ho).join(`
`),y.length>0&&(y+=`
`)):(M=[wd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+p:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+h:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ho).join(`
`),y=[wd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.envMap?"#define "+p:"",e.envMap?"#define "+m:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+h:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==jn?"#define TONE_MAPPING":"",e.toneMapping!==jn?ie.tonemapping_pars_fragment:"",e.toneMapping!==jn?vy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ie.colorspace_pars_fragment,xy("linearToOutputTexel",e.outputColorSpace),Sy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ho).join(`
`)),a=bh(a),a=Td(a,e),a=Ed(a,e),c=bh(c),c=Td(c,e),c=Ed(c,e),a=Ad(a),c=Ad(c),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,M=[g,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,y=["#define varying in",e.glslVersion===ih?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ih?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);let A=v+M+a,P=v+y+c,E=Sd(s,s.VERTEX_SHADER,A),N=Sd(s,s.FRAGMENT_SHADER,P);s.attachShader(S,E),s.attachShader(S,N),e.index0AttributeName!==void 0?s.bindAttribLocation(S,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(S,0,"position"),s.linkProgram(S);function L(z){if(n.debug.checkShaderErrors){let V=s.getProgramInfoLog(S)||"",K=s.getShaderInfoLog(E)||"",et=s.getShaderInfoLog(N)||"",k=V.trim(),tt=K.trim(),at=et.trim(),$=!0,mt=!0;if(s.getProgramParameter(S,s.LINK_STATUS)===!1)if($=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,S,E,N);else{let Q=bd(s,E,"vertex"),ct=bd(s,N,"fragment");Zt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(S,s.VALIDATE_STATUS)+`

Material Name: `+z.name+`
Material Type: `+z.type+`

Program Info Log: `+k+`
`+Q+`
`+ct)}else k!==""?Bt("WebGLProgram: Program Info Log:",k):(tt===""||at==="")&&(mt=!1);mt&&(z.diagnostics={runnable:$,programLog:k,vertexShader:{log:tt,prefix:M},fragmentShader:{log:at,prefix:y}})}s.deleteShader(E),s.deleteShader(N),b=new cr(s,S),R=Ty(s,S)}let b;this.getUniforms=function(){return b===void 0&&L(this),b};let R;this.getAttributes=function(){return R===void 0&&L(this),R};let W=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return W===!1&&(W=s.getProgramParameter(S,py)),W},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(S),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=my++,this.cacheKey=t,this.usedTimes=1,this.program=S,this.vertexShader=E,this.fragmentShader=N,this}function Uy(n){return n===Gi||n===oo||n===ao}function By(n,t,e,i,s,o){let a=new Rr,c=new Th,h=new Set,f=[],p=new Map,m=i.logarithmicDepthBuffer,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return h.add(b),b===0?"uv":`uv${b}`}function S(b,R,W,z,V,K){let et=z.fog,k=V.geometry,tt=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?z.environment:null,at=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,$=t.get(b.envMap||tt,at),mt=g[b.type],Q=i.precision;b.precision!==null&&(Q=i.getMaxPrecision(b.precision),Q!==b.precision&&Bt("WebGLProgram.getParameters:",b.precision,"not supported, using",Q,"instead."));let ct=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,dt=ct!==void 0?ct.length:0,Ot=0;k.morphAttributes.position!==void 0&&(Ot=1),k.morphAttributes.normal!==void 0&&(Ot=2),k.morphAttributes.color!==void 0&&(Ot=3);let Jt,nt,wt,Lt;if(mt){let At=ei[mt];Jt=At.vertexShader,nt=At.fragmentShader}else{Jt=b.vertexShader,nt=b.fragmentShader;let At=c.getVertexShaderStage(b),fe=c.getFragmentShaderStage(b);c.update(b,At,fe),wt=At.id,Lt=fe.id}let Gt=n.getRenderTarget(),Ct=n.state.buffers.depth.getReversed(),Qt=V.isInstancedMesh===!0,we=V.isBatchedMesh===!0,kt=!!b.map,ue=!!b.matcap,ge=!!$,ae=ge&&$.isPMREMTexture===!0,Oe=!!b.aoMap,Ce=!!b.lightMap,Ke=!!b.bumpMap&&b.wireframe===!1,Me=!!b.normalMap,An=!!b.displacementMap,Le=!!b.emissiveMap,ln=!!b.metalnessMap,cn=!!b.roughnessMap,hn=b.anisotropy>0,H=b.clearcoat>0,un=b.diffuseRoughness>0,ve=b.dispersion>0,Se=b.retroreflectivity>0,Et=b.iridescence>0,Pe=b.sheen>0,Vt=b.transmission>0,qt=hn&&!!b.anisotropyMap,D=H&&!!b.clearcoatMap,w=H&&!!b.clearcoatNormalMap,q=H&&!!b.clearcoatRoughnessMap,pt=un&&!!b.diffuseRoughnessMap,lt=Et&&!!b.iridescenceMap,xt=Et&&!!b.iridescenceThicknessMap,Mt=Pe&&!!b.sheenColorMap,it=Pe&&!!b.sheenRoughnessMap,st=!!b.specularMap,vt=!!b.specularColorMap,U=!!b.specularIntensityMap,ot=Vt&&!!b.transmissionMap,j=Vt&&!!b.thicknessMap,St=!!b.gradientMap,_t=!!b.alphaMap,yt=b.alphaTest>0,Ut=!!b.alphaHash,ne=!!b.extensions,gt=jn;b.toneMapped&&(Gt===null||Gt.isXRRenderTarget===!0)&&(gt=n.toneMapping);let zt=ae?$.isCompressedCubeTexture?$.image[0].mipmaps:$.mipmaps:null,ee={shaderID:mt,shaderType:b.type,shaderName:b.name,vertexShader:Jt,fragmentShader:nt,defines:b.defines,customVertexShaderID:wt,customFragmentShaderID:Lt,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:Q,batching:we,batchingColor:we&&V._colorsTexture!==null,instancing:Qt,instancingColor:Qt&&V.instanceColor!==null,instancingMorph:Qt&&V.morphTexture!==null,outputColorSpace:Gt===null?n.outputColorSpace:Gt.isXRRenderTarget===!0?Gt.texture.colorSpace:se.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:kt,matcap:ue,envMap:ge,envMapMode:ge&&$.mapping,envMapPMREM:ae,envMapMaxLod:ae?zt.length-1:null,envMapSize:ae?zt[0].width:null,aoMap:Oe,lightMap:Ce,bumpMap:Ke,normalMap:Me,displacementMap:An,emissiveMap:Le,normalMapObjectSpace:Me&&b.normalMapType===Yf,normalMapTangentSpace:Me&&b.normalMapType===gl,packedNormalMap:Me&&b.normalMapType===gl&&Uy(b.normalMap.format),metalnessMap:ln,roughnessMap:cn,anisotropy:hn,anisotropyMap:qt,clearcoat:H,clearcoatMap:D,clearcoatNormalMap:w,clearcoatRoughnessMap:q,diffuseRoughness:un,diffuseRoughnessMap:pt,dispersion:ve,retroreflection:Se,iridescence:Et,iridescenceMap:lt,iridescenceThicknessMap:xt,sheen:Pe,sheenColorMap:Mt,sheenRoughnessMap:it,specularMap:st,specularColorMap:vt,specularIntensityMap:U,transmission:Vt,transmissionMap:ot,thicknessMap:j,gradientMap:St,opaque:b.transparent===!1&&b.blending===ir&&b.alphaToCoverage===!1,alphaMap:_t,alphaTest:yt,alphaHash:Ut,combine:b.combine,mapUv:kt&&x(b.map.channel),aoMapUv:Oe&&x(b.aoMap.channel),lightMapUv:Ce&&x(b.lightMap.channel),bumpMapUv:Ke&&x(b.bumpMap.channel),normalMapUv:Me&&x(b.normalMap.channel),displacementMapUv:An&&x(b.displacementMap.channel),emissiveMapUv:Le&&x(b.emissiveMap.channel),metalnessMapUv:ln&&x(b.metalnessMap.channel),roughnessMapUv:cn&&x(b.roughnessMap.channel),anisotropyMapUv:qt&&x(b.anisotropyMap.channel),clearcoatMapUv:D&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:w&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&x(b.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:pt&&x(b.diffuseRoughnessMap.channel),iridescenceMapUv:lt&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:xt&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:Mt&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:it&&x(b.sheenRoughnessMap.channel),specularMapUv:st&&x(b.specularMap.channel),specularColorMapUv:vt&&x(b.specularColorMap.channel),specularIntensityMapUv:U&&x(b.specularIntensityMap.channel),transmissionMapUv:ot&&x(b.transmissionMap.channel),thicknessMapUv:j&&x(b.thicknessMap.channel),alphaMapUv:_t&&x(b.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(Me||hn),vertexNormals:!!k.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!k.attributes.uv&&(kt||_t),fog:!!et,useFog:b.fog===!0,fogExp2:!!et&&et.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||k.attributes.normal===void 0&&Me===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:Ct,skinning:V.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:dt,morphTextureStride:Ot,numSunLights:R.sun.length,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numSunLightShadows:R.sunShadowMap.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbes:R.numLightProbes,numLightProbeGrids:K.filter(At=>At.texture!==null).length,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&W.length>0,shadowMapType:n.shadowMap.type,toneMapping:gt,decodeVideoTexture:kt&&b.map.isVideoTexture===!0&&se.getTransfer(b.map.colorSpace)===pe,decodeVideoTextureEmissive:Le&&b.emissiveMap.isVideoTexture===!0&&se.getTransfer(b.emissiveMap.colorSpace)===pe,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Rn,flipSided:b.side===an,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:ne&&b.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ne&&b.extensions.multiDraw===!0||we)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return ee.vertexUv1s=h.has(1),ee.vertexUv2s=h.has(2),ee.vertexUv3s=h.has(3),h.clear(),ee}function M(b){let R=[];if(b.shaderID?R.push(b.shaderID):(R.push(b.customVertexShaderID),R.push(b.customFragmentShaderID)),b.defines!==void 0)for(let W in b.defines)R.push(W),R.push(b.defines[W]);return b.isRawShaderMaterial===!1&&(y(R,b),v(R,b),R.push(n.outputColorSpace)),R.push(b.customProgramCacheKey),R.join()}function y(b,R){b.push(R.precision),b.push(R.outputColorSpace),b.push(R.envMapMode),b.push(R.envMapPMREM),b.push(R.envMapMaxLod),b.push(R.envMapSize),b.push(R.mapUv),b.push(R.alphaMapUv),b.push(R.lightMapUv),b.push(R.aoMapUv),b.push(R.bumpMapUv),b.push(R.normalMapUv),b.push(R.displacementMapUv),b.push(R.emissiveMapUv),b.push(R.metalnessMapUv),b.push(R.roughnessMapUv),b.push(R.anisotropyMapUv),b.push(R.clearcoatMapUv),b.push(R.clearcoatNormalMapUv),b.push(R.clearcoatRoughnessMapUv),b.push(R.diffuseRoughnessMapUv),b.push(R.iridescenceMapUv),b.push(R.iridescenceThicknessMapUv),b.push(R.sheenColorMapUv),b.push(R.sheenRoughnessMapUv),b.push(R.specularMapUv),b.push(R.specularColorMapUv),b.push(R.specularIntensityMapUv),b.push(R.transmissionMapUv),b.push(R.thicknessMapUv),b.push(R.combine),b.push(R.fogExp2),b.push(R.sizeAttenuation),b.push(R.morphTargetsCount),b.push(R.numSunLights),b.push(R.numDirLights),b.push(R.numPointLights),b.push(R.numSpotLights),b.push(R.numSpotLightMaps),b.push(R.numHemiLights),b.push(R.numRectAreaLights),b.push(R.numSunLightShadows),b.push(R.numDirLightShadows),b.push(R.numPointLightShadows),b.push(R.numSpotLightShadows),b.push(R.numSpotLightShadowsWithMaps),b.push(R.numLightProbes),b.push(R.numLightProbeGrids),b.push(R.shadowMapType),b.push(R.toneMapping),b.push(R.numClippingPlanes),b.push(R.numClipIntersection),b.push(R.depthPacking)}function v(b,R){a.disableAll(),R.instancing&&a.enable(0),R.instancingColor&&a.enable(1),R.instancingMorph&&a.enable(2),R.matcap&&a.enable(3),R.envMap&&a.enable(4),R.normalMapObjectSpace&&a.enable(5),R.normalMapTangentSpace&&a.enable(6),R.clearcoat&&a.enable(7),R.iridescence&&a.enable(8),R.alphaTest&&a.enable(9),R.vertexColors&&a.enable(10),R.vertexAlphas&&a.enable(11),R.vertexUv1s&&a.enable(12),R.vertexUv2s&&a.enable(13),R.vertexUv3s&&a.enable(14),R.vertexTangents&&a.enable(15),R.anisotropy&&a.enable(16),R.alphaHash&&a.enable(17),R.batching&&a.enable(18),R.dispersion&&a.enable(19),R.retroreflection&&a.enable(24),R.diffuseRoughness&&a.enable(25),R.batchingColor&&a.enable(20),R.gradientMap&&a.enable(21),R.packedNormalMap&&a.enable(22),R.vertexNormals&&a.enable(23),b.push(a.mask),a.disableAll(),R.fog&&a.enable(0),R.useFog&&a.enable(1),R.flatShading&&a.enable(2),R.logarithmicDepthBuffer&&a.enable(3),R.reversedDepthBuffer&&a.enable(4),R.skinning&&a.enable(5),R.morphTargets&&a.enable(6),R.morphNormals&&a.enable(7),R.morphColors&&a.enable(8),R.premultipliedAlpha&&a.enable(9),R.shadowMapEnabled&&a.enable(10),R.doubleSided&&a.enable(11),R.flipSided&&a.enable(12),R.useDepthPacking&&a.enable(13),R.dithering&&a.enable(14),R.transmission&&a.enable(15),R.sheen&&a.enable(16),R.opaque&&a.enable(17),R.pointsUvs&&a.enable(18),R.decodeVideoTexture&&a.enable(19),R.decodeVideoTextureEmissive&&a.enable(20),R.alphaToCoverage&&a.enable(21),R.numLightProbeGrids>0&&a.enable(22),R.hasPositionAttribute&&a.enable(23),b.push(a.mask)}function A(b){let R=g[b.type],W;if(R){let z=ei[R];W=ld.clone(z.uniforms)}else W=b.uniforms;return W}function P(b,R){let W=p.get(R);return W!==void 0?++W.usedTimes:(W=new Oy(n,R,b,s),f.push(W),p.set(R,W)),W}function E(b){if(--b.usedTimes===0){let R=f.indexOf(b);f[R]=f[f.length-1],f.pop(),p.delete(b.cacheKey),b.destroy()}}function N(b){c.remove(b)}function L(){c.dispose()}return{getParameters:S,getProgramCacheKey:M,getUniforms:A,acquireProgram:P,releaseProgram:E,releaseShaderCache:N,programs:f,dispose:L}}function ky(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let c=n.get(a);return c===void 0&&(c={},n.set(a,c)),c}function i(a){n.delete(a)}function s(a,c,h){n.get(a)[c]=h}function o(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:o}}function zy(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Cd(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Pd(){let n=[],t=0,e=[],i=[],s=[];function o(){t=0,e.length=0,i.length=0,s.length=0}function a(g){let x=0;return g.isInstancedMesh&&(x+=2),g.isSkinnedMesh&&(x+=1),x}function c(g,x,S,M,y,v){let A=n[t];return A===void 0?(A={id:g.id,object:g,geometry:x,material:S,materialVariant:a(g),groupOrder:M,renderOrder:g.renderOrder,z:y,group:v},n[t]=A):(A.id=g.id,A.object=g,A.geometry=x,A.material=S,A.materialVariant=a(g),A.groupOrder=M,A.renderOrder=g.renderOrder,A.z=y,A.group=v),t++,A}function h(g,x,S,M,y,v,A){A.reversedDepth===!0&&(y=-y);let P=c(g,x,S,M,y,v);S.transmission>0?i.push(P):S.transparent===!0?s.push(P):e.push(P)}function f(g,x,S,M,y,v){let A=c(g,x,S,M,y,v);S.transmission>0?i.unshift(A):S.transparent===!0?s.unshift(A):e.unshift(A)}function p(g,x){e.length>1&&e.sort(g||zy),i.length>1&&i.sort(x||Cd),s.length>1&&s.sort(x||Cd)}function m(){for(let g=t,x=n.length;g<x;g++){let S=n[g];if(S.id===null)break;S.id=null,S.object=null,S.geometry=null,S.material=null,S.group=null}}return{opaque:e,transmissive:i,transparent:s,init:o,push:h,unshift:f,finish:m,sort:p}}function Hy(){let n=new WeakMap;function t(i,s){let o=n.get(i),a;return o===void 0?(a=new Pd,n.set(i,[a])):s>=o.length?(a=new Pd,o.push(a)):a=o[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function Gy(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new G,color:new Xt};break;case"SpotLight":e={position:new G,direction:new G,color:new Xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new G,color:new Xt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new G,skyColor:new Xt,groundColor:new Xt};break;case"RectAreaLight":e={color:new Xt,position:new G,halfWidth:new G,halfHeight:new G};break}return n[t.id]=e,e}}}function Vy(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}function Wy(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Yy(n){let t=new Gy,e=Vy(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let f=0;f<9;f++)i.probe.push(new G);let s=new G,o=new te,a=new te;function c(f){let p=0,m=0,g=0;for(let K=0;K<9;K++)i.probe[K].set(0,0,0);let x=0,S=0,M=0,y=0,v=0,A=0,P=0,E=0,N=0,L=0,b=0,R=0,W=0,z=0;f.sort(Wy);for(let K=0,et=f.length;K<et;K++){let k=f[K],tt=k.color,at=k.intensity,$=k.distance,mt=null;if(k.shadow&&k.shadow.map&&(k.shadow.map.texture.format===Gi?mt=k.shadow.map.texture:mt=k.shadow.map.depthTexture||k.shadow.map.texture),k.isAmbientLight)p+=tt.r*at,m+=tt.g*at,g+=tt.b*at;else if(k.isLightProbe){for(let Q=0;Q<9;Q++)i.probe[Q].addScaledVector(k.sh.coefficients[Q],at);z++}else if(k.isSunLight){let Q=t.get(k);if(Q.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let ct=k.shadow,dt=e.get(k);dt.shadowIntensity=ct.intensity,dt.shadowBias=ct.bias,dt.shadowNormalBias=ct.normalBias,dt.shadowRadius=ct.radius,dt.shadowMapSize.copy(ct.mapSize).multiply(ct.getFrameExtents()),i.sunShadow[S]=dt,i.sunShadowMap[S]=mt;let Ot=ct.getViewportCount();for(let Jt=0;Jt<Ot;Jt++)i.sunShadowMatrix[M+Jt]=ct.getMatrix(Jt),i.sunShadowCascade[M+Jt]=ct._cascadeData[Jt];M+=Ot,S++}i.sun[x]=Q,x++}else if(k.isDirectionalLight){let Q=t.get(k);if(Q.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let ct=k.shadow,dt=e.get(k);dt.shadowIntensity=ct.intensity,dt.shadowBias=ct.bias,dt.shadowNormalBias=ct.normalBias,dt.shadowRadius=ct.radius,dt.shadowMapSize=ct.mapSize,i.directionalShadow[y]=dt,i.directionalShadowMap[y]=mt,i.directionalShadowMatrix[y]=k.shadow.matrix,N++}i.directional[y]=Q,y++}else if(k.isSpotLight){let Q=t.get(k);Q.position.setFromMatrixPosition(k.matrixWorld),Q.color.copy(tt).multiplyScalar(at),Q.distance=$,Q.coneCos=Math.cos(k.angle),Q.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),Q.decay=k.decay,i.spot[A]=Q;let ct=k.shadow;if(k.map&&(i.spotLightMap[R]=k.map,R++,ct.updateMatrices(k),k.castShadow&&W++),i.spotLightMatrix[A]=ct.matrix,k.castShadow){let dt=e.get(k);dt.shadowIntensity=ct.intensity,dt.shadowBias=ct.bias,dt.shadowNormalBias=ct.normalBias,dt.shadowRadius=ct.radius,dt.shadowMapSize=ct.mapSize,i.spotShadow[A]=dt,i.spotShadowMap[A]=mt,b++}A++}else if(k.isRectAreaLight){let Q=t.get(k);Q.color.copy(tt).multiplyScalar(at),Q.halfWidth.set(k.width*.5,0,0),Q.halfHeight.set(0,k.height*.5,0),i.rectArea[P]=Q,P++}else if(k.isPointLight){let Q=t.get(k);if(Q.color.copy(k.color).multiplyScalar(k.intensity),Q.distance=k.distance,Q.decay=k.decay,k.castShadow){let ct=k.shadow,dt=e.get(k);dt.shadowIntensity=ct.intensity,dt.shadowBias=ct.bias,dt.shadowNormalBias=ct.normalBias,dt.shadowRadius=ct.radius,dt.shadowMapSize=ct.mapSize,dt.shadowCameraNear=ct.camera.near,dt.shadowCameraFar=ct.camera.far,i.pointShadow[v]=dt,i.pointShadowMap[v]=mt,i.pointShadowMatrix[v]=k.shadow.matrix,L++}i.point[v]=Q,v++}else if(k.isHemisphereLight){let Q=t.get(k);Q.skyColor.copy(k.color).multiplyScalar(at),Q.groundColor.copy(k.groundColor).multiplyScalar(at),i.hemi[E]=Q,E++}}P>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Pt.LTC_FLOAT_1,i.rectAreaLTC2=Pt.LTC_FLOAT_2):(i.rectAreaLTC1=Pt.LTC_HALF_1,i.rectAreaLTC2=Pt.LTC_HALF_2)),i.ambient[0]=p,i.ambient[1]=m,i.ambient[2]=g;let V=i.hash;(V.sunLength!==x||V.directionalLength!==y||V.pointLength!==v||V.spotLength!==A||V.rectAreaLength!==P||V.hemiLength!==E||V.numSunShadows!==S||V.numDirectionalShadows!==N||V.numPointShadows!==L||V.numSpotShadows!==b||V.numSpotMaps!==R||V.numLightProbes!==z)&&(i.sun.length=x,i.directional.length=y,i.spot.length=A,i.rectArea.length=P,i.point.length=v,i.hemi.length=E,i.sunShadow.length=S,i.sunShadowMap.length=S,i.sunShadowMatrix.length=M,i.sunShadowCascade.length=M,i.directionalShadow.length=N,i.directionalShadowMap.length=N,i.directionalShadowMatrix.length=N,i.pointShadow.length=L,i.pointShadowMap.length=L,i.pointShadowMatrix.length=L,i.spotShadow.length=b,i.spotShadowMap.length=b,i.spotLightMatrix.length=b+R-W,i.spotLightMap.length=R,i.numSpotLightShadowsWithMaps=W,i.numLightProbes=z,V.sunLength=x,V.directionalLength=y,V.pointLength=v,V.spotLength=A,V.rectAreaLength=P,V.hemiLength=E,V.numSunShadows=S,V.numDirectionalShadows=N,V.numPointShadows=L,V.numSpotShadows=b,V.numSpotMaps=R,V.numLightProbes=z,i.version=Xy++)}function h(f,p){let m=0,g=0,x=0,S=0,M=0,y=0,v=p.matrixWorldInverse;for(let A=0,P=f.length;A<P;A++){let E=f[A];if(E.isSunLight){let N=i.sun[m];N.direction.setFromMatrixPosition(E.matrixWorld),N.direction.transformDirection(v),m++}else if(E.isDirectionalLight){let N=i.directional[g];N.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),N.direction.sub(s),N.direction.transformDirection(v),g++}else if(E.isSpotLight){let N=i.spot[S];N.position.setFromMatrixPosition(E.matrixWorld),N.position.applyMatrix4(v),N.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),N.direction.sub(s),N.direction.transformDirection(v),S++}else if(E.isRectAreaLight){let N=i.rectArea[M];N.position.setFromMatrixPosition(E.matrixWorld),N.position.applyMatrix4(v),a.identity(),o.copy(E.matrixWorld),o.premultiply(v),a.extractRotation(o),N.halfWidth.set(E.width*.5,0,0),N.halfHeight.set(0,E.height*.5,0),N.halfWidth.applyMatrix4(a),N.halfHeight.applyMatrix4(a),M++}else if(E.isPointLight){let N=i.point[x];N.position.setFromMatrixPosition(E.matrixWorld),N.position.applyMatrix4(v),x++}else if(E.isHemisphereLight){let N=i.hemi[y];N.direction.setFromMatrixPosition(E.matrixWorld),N.direction.transformDirection(v),y++}}}return{setup:c,setupView:h,state:i}}function Id(n){let t=new Yy(n),e=[],i=[],s=[];function o(m){p.camera=m,e.length=0,i.length=0,s.length=0}function a(m){m.isLightProbeGrid?s.push(m):e.push(m)}function c(m){i.push(m)}function h(){t.setup(e),s.sort((m,g)=>m.priority-g.priority||m.id-g.id)}function f(m){t.setupView(e,m)}let p={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:o,state:p,setupLights:h,setupLightsView:f,pushLight:a,pushShadow:c}}function qy(n){let t=new WeakMap;function e(s,o=0){let a=t.get(s),c;return a===void 0?(c=new Id(n),t.set(s,[c])):o>=a.length?(c=new Id(n),a.push(c)):c=a[o],c}function i(){t=new WeakMap}return{get:e,dispose:i}}function jy(n,t,e){let i=new Ui,s=new Ht,o=new Ht,a=new _e,c=new ya,h=new va,f={},p=e.maxTextureSize,m={[$n]:an,[an]:$n,[Rn]:Rn},g=new Zn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ht},radius:{value:4}},vertexShader:Zy,fragmentShader:Jy}),x=g.clone();x.defines.HORIZONTAL_PASS=1;let S=new We;S.setAttribute("position",new Be(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new Ye(S,g),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=eo;let v=this.type;this.render=function(L,b,R){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||L.length===0)return;this.type===Mf&&(Bt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=eo);let W=n.getRenderTarget(),z=n.getActiveCubeFace(),V=n.getActiveMipmapLevel(),K=n.state;K.setBlending(cs),K.buffers.depth.getReversed()===!0?K.buffers.color.setClear(0,0,0,0):K.buffers.color.setClear(1,1,1,1),K.buffers.depth.setTest(!0),K.setScissorTest(!1);let et=v!==this.type;et&&b.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(tt=>tt.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,tt=L.length;k<tt;k++){let at=L[k],$=at.shadow;if($===void 0){Bt("WebGLShadowMap:",at,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;s.copy($.mapSize);let mt=$.getFrameExtents();s.multiply(mt),o.copy($.mapSize),(s.x>p||s.y>p)&&(s.x>p&&(o.x=Math.floor(p/mt.x),s.x=o.x*mt.x,$.mapSize.x=o.x),s.y>p&&(o.y=Math.floor(p/mt.y),s.y=o.y*mt.y,$.mapSize.y=o.y));let Q=n.state.buffers.depth.getReversed();if($.camera._reversedDepth=Q,$.map===null||et===!0){if($.map!==null&&($.map.depthTexture!==null&&($.map.depthTexture.dispose(),$.map.depthTexture=null),$.map.dispose()),this.type===nr){if(at.isPointLight){Bt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}$.map=new Tn(s.x,s.y,{format:Gi,type:Vn,minFilter:ke,magFilter:ke,generateMipmaps:!1}),$.map.texture.name=at.name+".shadowMap",$.map.depthTexture=new _i(s.x,s.y,En),$.map.depthTexture.name=at.name+".shadowMapDepth",$.map.depthTexture.format=fi,$.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=Ie,$.map.depthTexture.magFilter=Ie}else at.isPointLight?($.map=new uo(s.x),$.map.depthTexture=new zr(s.x,Gn)):($.map=new Tn(s.x,s.y),$.map.depthTexture=new _i(s.x,s.y,Gn)),$.map.depthTexture.name=at.name+".shadowMap",$.map.depthTexture.format=fi,this.type===eo?($.map.depthTexture.compareFunction=Q?th:Qc,$.map.depthTexture.minFilter=ke,$.map.depthTexture.magFilter=ke):($.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=Ie,$.map.depthTexture.magFilter=Ie);$.camera.updateProjectionMatrix()}$.map.isWebGLCubeRenderTarget!==!0&&($.map.width!==s.x||$.map.height!==s.y)&&$.map.setSize(s.x,s.y);let ct=$.map.isWebGLCubeRenderTarget?6:$.getViewportCount();at.isPointLight!==!0&&$.updateMatrices(at,R);let dt=($.camera.layers.mask&4294967294)!==0?$.camera.layers:R.layers;for(let Ot=0;Ot<ct;Ot++){let Jt=$.getCamera(Ot);if(at.isPointLight){let nt=$.camera,wt=$.matrix,Lt=at.distance||nt.far;Lt!==nt.far&&(nt.far=Lt,nt.updateProjectionMatrix()),co.setFromMatrixPosition(at.matrixWorld),nt.position.copy(co),yh.copy(nt.position),yh.add(Ky[Ot]),nt.up.copy($y[Ot]),nt.lookAt(yh),nt.updateMatrixWorld(),wt.makeTranslation(-co.x,-co.y,-co.z),Rd.multiplyMatrices(nt.projectionMatrix,nt.matrixWorldInverse),$._frustum.setFromProjectionMatrix(Rd,nt.coordinateSystem,nt.reversedDepth)}if($.map.isWebGLCubeRenderTarget)n.setRenderTarget($.map,Ot),n.clear();else{Ot===0&&(n.setRenderTarget($.map),n.clear());let nt=$.getViewport(Ot);a.set(o.x*nt.x,o.y*nt.y,o.x*nt.z,o.y*nt.w),K.viewport(a)}i=$.getFrustum(Ot),E(b,R,Jt,at,dt,this.type)}$.isPointLightShadow!==!0&&this.type===nr&&A($,R),$.needsUpdate=!1}v=this.type,y.needsUpdate=!1,n.setRenderTarget(W,z,V)};function A(L,b){let R=t.update(M);g.defines.VSM_SAMPLES!==L.blurSamples&&(g.defines.VSM_SAMPLES=L.blurSamples,x.defines.VSM_SAMPLES=L.blurSamples,g.needsUpdate=!0,x.needsUpdate=!0),L.mapPass===null?L.mapPass=new Tn(s.x,s.y,{format:Gi,type:Vn}):(L.mapPass.width!==L.map.width||L.mapPass.height!==L.map.height)&&L.mapPass.setSize(L.map.width,L.map.height),g.uniforms.shadow_pass.value=L.map.depthTexture,g.uniforms.resolution.value.set(L.map.width,L.map.height),g.uniforms.radius.value=L.radius,n.setRenderTarget(L.mapPass),n.clear(),n.renderBufferDirect(b,null,R,g,M,null),x.uniforms.shadow_pass.value=L.mapPass.texture,x.uniforms.resolution.value.set(L.map.width,L.map.height),x.uniforms.radius.value=L.radius,n.setRenderTarget(L.map),n.clear(),n.renderBufferDirect(b,null,R,x,M,null)}function P(L,b,R,W){let z=null,V=R.isPointLight===!0?L.customDistanceMaterial:L.customDepthMaterial;if(V!==void 0)z=V;else if(z=R.isPointLight===!0?h:c,n.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){let K=z.uuid,et=b.uuid,k=f[K];k===void 0&&(k={},f[K]=k);let tt=k[et];tt===void 0&&(tt=z.clone(),k[et]=tt,b.addEventListener("dispose",N)),z=tt}if(z.visible=b.visible,z.wireframe=b.wireframe,W===nr?z.side=b.shadowSide!==null?b.shadowSide:b.side:z.side=b.shadowSide!==null?b.shadowSide:m[b.side],z.alphaMap=b.alphaMap,z.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,z.map=b.map,z.clipShadows=b.clipShadows,z.clippingPlanes=b.clippingPlanes,z.clipIntersection=b.clipIntersection,z.displacementMap=b.displacementMap,z.displacementScale=b.displacementScale,z.displacementBias=b.displacementBias,z.wireframeLinewidth=b.wireframeLinewidth,z.linewidth=b.linewidth,R.isPointLight===!0&&z.isMeshDistanceMaterial===!0){let K=n.properties.get(z);K.light=R}return z}function E(L,b,R,W,z,V){if(L.visible===!1)return;if(L.layers.test(z)&&(L.isMesh||L.isLine||L.isPoints)&&(L.castShadow||L.receiveShadow&&V===nr)&&(!L.frustumCulled||L.intersectsFrustum(i))){L.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,L.matrixWorld);let k=t.update(L),tt=L.material;if(Array.isArray(tt)){let at=k.groups;for(let $=0,mt=at.length;$<mt;$++){let Q=at[$],ct=tt[Q.materialIndex];if(ct&&ct.visible){let dt=P(L,ct,W,V);L.onBeforeShadow(n,L,b,R,k,dt,Q),n.renderBufferDirect(R,null,k,dt,L,Q),L.onAfterShadow(n,L,b,R,k,dt,Q)}}}else if(tt.visible){let at=P(L,tt,W,V);L.onBeforeShadow(n,L,b,R,k,at,null),n.renderBufferDirect(R,null,k,at,L,null),L.onAfterShadow(n,L,b,R,k,at,null)}}let et=L.children;for(let k=0,tt=et.length;k<tt;k++)E(et[k],b,R,W,z,V)}function N(L){L.target.removeEventListener("dispose",N);for(let R in f){let W=f[R],z=L.target.uuid;z in W&&(W[z].dispose(),delete W[z])}}}function Qy(n,t){function e(){let U=!1,ot=new _e,j=null,St=new _e(0,0,0,0);return{setMask:function(_t){j!==_t&&!U&&(n.colorMask(_t,_t,_t,_t),j=_t)},setLocked:function(_t){U=_t},setClear:function(_t,yt,Ut,ne,gt){gt===!0&&(_t*=ne,yt*=ne,Ut*=ne),ot.set(_t,yt,Ut,ne),St.equals(ot)===!1&&(n.clearColor(_t,yt,Ut,ne),St.copy(ot))},reset:function(){U=!1,j=null,St.set(-1,0,0,0)}}}function i(){let U=!1,ot=!1,j=null,St=null,_t=null;return{setReversed:function(yt){if(ot!==yt){let Ut=t.get("EXT_clip_control");yt?Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.ZERO_TO_ONE_EXT):Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.NEGATIVE_ONE_TO_ONE_EXT),ot=yt;let ne=_t;_t=null,this.setClear(ne)}},getReversed:function(){return ot},setTest:function(yt){yt?Ct(n.DEPTH_TEST):Qt(n.DEPTH_TEST)},setMask:function(yt){j!==yt&&!U&&(n.depthMask(yt),j=yt)},setFunc:function(yt){if(ot&&(yt=nd[yt]),St!==yt){switch(yt){case ra:n.depthFunc(n.NEVER);break;case oa:n.depthFunc(n.ALWAYS);break;case aa:n.depthFunc(n.LESS);break;case Bs:n.depthFunc(n.LEQUAL);break;case la:n.depthFunc(n.EQUAL);break;case ca:n.depthFunc(n.GEQUAL);break;case ha:n.depthFunc(n.GREATER);break;case ua:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}St=yt}},setLocked:function(yt){U=yt},setClear:function(yt){_t!==yt&&(_t=yt,ot&&(yt=1-yt),n.clearDepth(yt))},reset:function(){U=!1,j=null,St=null,_t=null,ot=!1}}}function s(){let U=!1,ot=null,j=null,St=null,_t=null,yt=null,Ut=null,ne=null,gt=null;return{setTest:function(zt){U||(zt?Ct(n.STENCIL_TEST):Qt(n.STENCIL_TEST))},setMask:function(zt){ot!==zt&&!U&&(n.stencilMask(zt),ot=zt)},setFunc:function(zt,ee,At){(j!==zt||St!==ee||_t!==At)&&(n.stencilFunc(zt,ee,At),j=zt,St=ee,_t=At)},setOp:function(zt,ee,At){(yt!==zt||Ut!==ee||ne!==At)&&(n.stencilOp(zt,ee,At),yt=zt,Ut=ee,ne=At)},setLocked:function(zt){U=zt},setClear:function(zt){gt!==zt&&(n.clearStencil(zt),gt=zt)},reset:function(){U=!1,ot=null,j=null,St=null,_t=null,yt=null,Ut=null,ne=null,gt=null}}}let o=new e,a=new i,c=new s,h={},f=new WeakMap,p={},m={},g={},x=new WeakMap,S=[],M=null,y=!1,v=null,A=null,P=null,E=null,N=null,L=null,b=null,R=new Xt(0,0,0),W=0,z=!1,V=null,K=null,et=null,k=null,tt=null,at=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),$=!1,mt=0,Q=n.getParameter(n.VERSION);Q.indexOf("WebGL")!==-1?(mt=parseFloat(/^WebGL (\d)/.exec(Q)[1]),$=mt>=1):Q.indexOf("OpenGL ES")!==-1&&(mt=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),$=mt>=2);let ct=null,dt={},Ot=n.getParameter(n.SCISSOR_BOX),Jt=n.getParameter(n.VIEWPORT),nt=new _e().fromArray(Ot),wt=new _e().fromArray(Jt);function Lt(U,ot,j,St){let _t=new Uint8Array(4),yt=n.createTexture();n.bindTexture(U,yt),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ut=0;Ut<j;Ut++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(ot,0,n.RGBA,1,1,St,0,n.RGBA,n.UNSIGNED_BYTE,_t):n.texImage2D(ot+Ut,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,_t);return yt}let Gt={};Gt[n.TEXTURE_2D]=Lt(n.TEXTURE_2D,n.TEXTURE_2D,1),Gt[n.TEXTURE_CUBE_MAP]=Lt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Gt[n.TEXTURE_2D_ARRAY]=Lt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Gt[n.TEXTURE_3D]=Lt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),o.setClear(0,0,0,1),a.setClear(1),c.setClear(0),Ct(n.DEPTH_TEST),a.setFunc(Bs),Ke(!1),Me(Rc),Ct(n.CULL_FACE),Oe(cs);function Ct(U){p[U]!==!0&&(n.enable(U),p[U]=!0)}function Qt(U){p[U]!==!1&&(n.disable(U),p[U]=!1)}function we(U,ot){return g[U]!==ot?(n.bindFramebuffer(U,ot),g[U]=ot,U===n.DRAW_FRAMEBUFFER&&(g[n.FRAMEBUFFER]=ot),U===n.FRAMEBUFFER&&(g[n.DRAW_FRAMEBUFFER]=ot),!0):!1}function kt(U,ot){let j=S,St=!1;if(U){j=x.get(ot),j===void 0&&(j=[],x.set(ot,j));let _t=U.textures;if(j.length!==_t.length||j[0]!==n.COLOR_ATTACHMENT0){for(let yt=0,Ut=_t.length;yt<Ut;yt++)j[yt]=n.COLOR_ATTACHMENT0+yt;j.length=_t.length,St=!0}}else j[0]!==n.BACK&&(j[0]=n.BACK,St=!0);St&&n.drawBuffers(j)}function ue(U){return M!==U?(n.useProgram(U),M=U,!0):!1}let ge={[hs]:n.FUNC_ADD,[Tf]:n.FUNC_SUBTRACT,[Ef]:n.FUNC_REVERSE_SUBTRACT};ge[Af]=n.MIN,ge[wf]=n.MAX;let ae={[Cf]:n.ZERO,[Pf]:n.ONE,[If]:n.SRC_COLOR,[Oc]:n.SRC_ALPHA,[Ff]:n.SRC_ALPHA_SATURATE,[Df]:n.DST_COLOR,[Lf]:n.DST_ALPHA,[Rf]:n.ONE_MINUS_SRC_COLOR,[Fc]:n.ONE_MINUS_SRC_ALPHA,[Of]:n.ONE_MINUS_DST_COLOR,[Nf]:n.ONE_MINUS_DST_ALPHA,[Uf]:n.CONSTANT_COLOR,[Bf]:n.ONE_MINUS_CONSTANT_COLOR,[kf]:n.CONSTANT_ALPHA,[zf]:n.ONE_MINUS_CONSTANT_ALPHA};function Oe(U,ot,j,St,_t,yt,Ut,ne,gt,zt){if(U===cs){y===!0&&(Qt(n.BLEND),y=!1);return}if(y===!1&&(Ct(n.BLEND),y=!0),U!==bf){if(U!==v||zt!==z){if((A!==hs||N!==hs)&&(n.blendEquation(n.FUNC_ADD),A=hs,N=hs),zt)switch(U){case ir:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Lc:n.blendFunc(n.ONE,n.ONE);break;case Nc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Dc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Zt("WebGLState: Invalid blending: ",U);break}else switch(U){case ir:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Lc:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Nc:Zt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Dc:Zt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Zt("WebGLState: Invalid blending: ",U);break}P=null,E=null,L=null,b=null,R.set(0,0,0),W=0,v=U,z=zt}return}_t=_t||ot,yt=yt||j,Ut=Ut||St,(ot!==A||_t!==N)&&(n.blendEquationSeparate(ge[ot],ge[_t]),A=ot,N=_t),(j!==P||St!==E||yt!==L||Ut!==b)&&(n.blendFuncSeparate(ae[j],ae[St],ae[yt],ae[Ut]),P=j,E=St,L=yt,b=Ut),(ne.equals(R)===!1||gt!==W)&&(n.blendColor(ne.r,ne.g,ne.b,gt),R.copy(ne),W=gt),v=U,z=!1}function Ce(U,ot){U.side===Rn?Qt(n.CULL_FACE):Ct(n.CULL_FACE);let j=U.side===an;ot&&(j=!j),Ke(j),U.blending===ir&&U.transparent===!1?Oe(cs):Oe(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),o.setMask(U.colorWrite);let St=U.stencilWrite;c.setTest(St),St&&(c.setMask(U.stencilWriteMask),c.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),c.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Le(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?Ct(n.SAMPLE_ALPHA_TO_COVERAGE):Qt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ke(U){V!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),V=U)}function Me(U){U!==vf?(Ct(n.CULL_FACE),U!==K&&(U===Rc?n.cullFace(n.BACK):U===Sf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Qt(n.CULL_FACE),K=U}function An(U){U!==et&&($&&n.lineWidth(U),et=U)}function Le(U,ot,j){U?(Ct(n.POLYGON_OFFSET_FILL),(k!==ot||tt!==j)&&(k=ot,tt=j,a.getReversed()&&(ot=-ot,j=-j),n.polygonOffset(ot,j))):Qt(n.POLYGON_OFFSET_FILL)}function ln(U){U?Ct(n.SCISSOR_TEST):Qt(n.SCISSOR_TEST)}function cn(U){U===void 0&&(U=n.TEXTURE0+at-1),ct!==U&&(n.activeTexture(U),ct=U)}function hn(U,ot,j){j===void 0&&(ct===null?j=n.TEXTURE0+at-1:j=ct);let St=dt[j];St===void 0&&(St={type:void 0,texture:void 0},dt[j]=St),(St.type!==U||St.texture!==ot)&&(ct!==j&&(n.activeTexture(j),ct=j),n.bindTexture(U,ot||Gt[U]),St.type=U,St.texture=ot)}function H(){let U=dt[ct];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function un(){try{n.compressedTexImage2D(...arguments)}catch(U){Zt("WebGLState:",U)}}function ve(){try{n.compressedTexImage3D(...arguments)}catch(U){Zt("WebGLState:",U)}}function Se(){try{n.texSubImage2D(...arguments)}catch(U){Zt("WebGLState:",U)}}function Et(){try{n.texSubImage3D(...arguments)}catch(U){Zt("WebGLState:",U)}}function Pe(){try{n.compressedTexSubImage2D(...arguments)}catch(U){Zt("WebGLState:",U)}}function Vt(){try{n.compressedTexSubImage3D(...arguments)}catch(U){Zt("WebGLState:",U)}}function qt(){try{n.texStorage2D(...arguments)}catch(U){Zt("WebGLState:",U)}}function D(){try{n.texStorage3D(...arguments)}catch(U){Zt("WebGLState:",U)}}function w(){try{n.texImage2D(...arguments)}catch(U){Zt("WebGLState:",U)}}function q(){try{n.texImage3D(...arguments)}catch(U){Zt("WebGLState:",U)}}function pt(U){return m[U]!==void 0?m[U]:n.getParameter(U)}function lt(U,ot){m[U]!==ot&&(n.pixelStorei(U,ot),m[U]=ot)}function xt(U){nt.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),nt.copy(U))}function Mt(U){wt.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),wt.copy(U))}function it(U,ot){let j=f.get(ot);j===void 0&&(j=new WeakMap,f.set(ot,j));let St=j.get(U);St===void 0&&(St=n.getUniformBlockIndex(ot,U.name),n.uniformBlockBinding(ot,St,St),j.set(U,St))}function st(U,ot,j){let _t=f.get(ot).get(U);h[_t]!==j&&(n.bindBufferBase(n.UNIFORM_BUFFER,_t,j),h[_t]=j)}function vt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),p={},m={},ct=null,dt={},g={},h={},x=new WeakMap,S=[],M=null,y=!1,v=null,A=null,P=null,E=null,N=null,L=null,b=null,R=new Xt(0,0,0),W=0,z=!1,V=null,K=null,et=null,k=null,tt=null,nt.set(0,0,n.canvas.width,n.canvas.height),wt.set(0,0,n.canvas.width,n.canvas.height),o.reset(),a.reset(),c.reset()}return{buffers:{color:o,depth:a,stencil:c},enable:Ct,disable:Qt,bindFramebuffer:we,drawBuffers:kt,useProgram:ue,setBlending:Oe,setMaterial:Ce,setFlipSided:Ke,setCullFace:Me,setLineWidth:An,setPolygonOffset:Le,setScissorTest:ln,activeTexture:cn,bindTexture:hn,unbindTexture:H,compressedTexImage2D:un,compressedTexImage3D:ve,texImage2D:w,texImage3D:q,pixelStorei:lt,getParameter:pt,updateUBOMapping:it,uniformBlockBinding:st,texStorage2D:qt,texStorage3D:D,texSubImage2D:Se,texSubImage3D:Et,compressedTexSubImage2D:Pe,compressedTexSubImage3D:Vt,scissor:xt,viewport:Mt,reset:vt}}function tv(n,t,e,i,s,o,a){let c=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),f=new Ht,p=new WeakMap,m=new Set,g,x=new WeakMap,S=new Set,M=new FinalizationRegistry(D=>S.delete(D)),y=!1;try{y=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(D,w){return y?new OffscreenCanvas(D,w):Hs("canvas")}function A(D,w,q){let pt=1,lt=qt(D);if((lt.width>q||lt.height>q)&&(pt=q/Math.max(lt.width,lt.height)),pt<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let xt=Math.floor(pt*lt.width),Mt=Math.floor(pt*lt.height);g===void 0&&(g=v(xt,Mt));let it=w?v(xt,Mt):g;return it.width=xt,it.height=Mt,it.getContext("2d").drawImage(D,0,0,xt,Mt),Bt("WebGLRenderer: Texture has been resized from ("+lt.width+"x"+lt.height+") to ("+xt+"x"+Mt+")."),it}else return"data"in D&&Bt("WebGLRenderer: Image in DataTexture is too big ("+lt.width+"x"+lt.height+")."),D;return D}function P(D){return D.generateMipmaps}function E(D){n.generateMipmap(D)}function N(D){return D.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?n.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function L(D,w,q,pt,lt,xt=!1){if(D!==null){if(n[D]!==void 0)return n[D];Bt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let Mt;pt&&(Mt=t.get("EXT_texture_norm16"),Mt||Bt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let it=w;if(w===n.RED&&(q===n.FLOAT&&(it=n.R32F),q===n.HALF_FLOAT&&(it=n.R16F),q===n.UNSIGNED_BYTE&&(it=n.R8),q===n.UNSIGNED_SHORT&&Mt&&(it=Mt.R16_EXT),q===n.SHORT&&Mt&&(it=Mt.R16_SNORM_EXT)),w===n.RED_INTEGER&&(q===n.UNSIGNED_BYTE&&(it=n.R8UI),q===n.UNSIGNED_SHORT&&(it=n.R16UI),q===n.UNSIGNED_INT&&(it=n.R32UI),q===n.BYTE&&(it=n.R8I),q===n.SHORT&&(it=n.R16I),q===n.INT&&(it=n.R32I)),w===n.RG&&(q===n.FLOAT&&(it=n.RG32F),q===n.HALF_FLOAT&&(it=n.RG16F),q===n.UNSIGNED_BYTE&&(it=n.RG8),q===n.UNSIGNED_SHORT&&Mt&&(it=Mt.RG16_EXT),q===n.SHORT&&Mt&&(it=Mt.RG16_SNORM_EXT)),w===n.RG_INTEGER&&(q===n.UNSIGNED_BYTE&&(it=n.RG8UI),q===n.UNSIGNED_SHORT&&(it=n.RG16UI),q===n.UNSIGNED_INT&&(it=n.RG32UI),q===n.BYTE&&(it=n.RG8I),q===n.SHORT&&(it=n.RG16I),q===n.INT&&(it=n.RG32I)),w===n.RGB_INTEGER&&(q===n.UNSIGNED_BYTE&&(it=n.RGB8UI),q===n.UNSIGNED_SHORT&&(it=n.RGB16UI),q===n.UNSIGNED_INT&&(it=n.RGB32UI),q===n.BYTE&&(it=n.RGB8I),q===n.SHORT&&(it=n.RGB16I),q===n.INT&&(it=n.RGB32I)),w===n.RGBA_INTEGER&&(q===n.UNSIGNED_BYTE&&(it=n.RGBA8UI),q===n.UNSIGNED_SHORT&&(it=n.RGBA16UI),q===n.UNSIGNED_INT&&(it=n.RGBA32UI),q===n.BYTE&&(it=n.RGBA8I),q===n.SHORT&&(it=n.RGBA16I),q===n.INT&&(it=n.RGBA32I)),w===n.RGB&&(q===n.UNSIGNED_SHORT&&Mt&&(it=Mt.RGB16_EXT),q===n.SHORT&&Mt&&(it=Mt.RGB16_SNORM_EXT),q===n.UNSIGNED_INT_5_9_9_9_REV&&(it=n.RGB9_E5),q===n.UNSIGNED_INT_10F_11F_11F_REV&&(it=n.R11F_G11F_B10F)),w===n.RGBA){let st=xt?Cr:se.getTransfer(lt);q===n.FLOAT&&(it=n.RGBA32F),q===n.HALF_FLOAT&&(it=n.RGBA16F),q===n.UNSIGNED_BYTE&&(it=st===pe?n.SRGB8_ALPHA8:n.RGBA8),q===n.UNSIGNED_SHORT&&Mt&&(it=Mt.RGBA16_EXT),q===n.SHORT&&Mt&&(it=Mt.RGBA16_SNORM_EXT),q===n.UNSIGNED_SHORT_4_4_4_4&&(it=n.RGBA4),q===n.UNSIGNED_SHORT_5_5_5_1&&(it=n.RGB5_A1)}return(it===n.R16F||it===n.R32F||it===n.RG16F||it===n.RG32F||it===n.RGBA16F||it===n.RGBA32F)&&t.get("EXT_color_buffer_float"),it}function b(D,w){let q;return D?w===null||w===Gn||w===ds?q=n.DEPTH24_STENCIL8:w===En?q=n.DEPTH32F_STENCIL8:w===or&&(q=n.DEPTH24_STENCIL8,Bt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Gn||w===ds?q=n.DEPTH_COMPONENT24:w===En?q=n.DEPTH_COMPONENT32F:w===or&&(q=n.DEPTH_COMPONENT16),q}function R(D,w){return P(D)===!0||D.isFramebufferTexture&&D.minFilter!==Ie&&D.minFilter!==ke?Math.log2(Math.max(w.width,w.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?w.mipmaps.length:1}function W(D){let w=new WeakRef(D);i.get(D).__ref=w,S.add(w),M.register(D,w,w)}function z(D){let w=i.get(D).__ref;w!==void 0&&(S.delete(w),M.unregister(w))}function V(D){et(D.target)}function K(D){k(D.target)}function et(D){D.removeEventListener("dispose",V),z(D),at(D),D.isVideoTexture&&p.delete(D),D.isHTMLTexture&&m.delete(D)}function k(D){D.removeEventListener("dispose",K),z(D),mt(D)}function tt(){for(let D of S){let w=D.deref();w!==void 0&&(w.isRenderTarget===!0?k(w):et(w))}S.clear(),m.clear()}function at(D){let w=i.get(D);if(w.__webglInit===void 0)return;let q=D.source,pt=x.get(q);if(pt){let lt=pt[w.__cacheKey];lt.usedTimes--,lt.usedTimes===0&&$(D),Object.keys(pt).length===0&&x.delete(q)}i.remove(D)}function $(D){let w=i.get(D);n.deleteTexture(w.__webglTexture);let q=D.source,pt=x.get(q);delete pt[w.__cacheKey],a.memory.textures--}function mt(D){let w=i.get(D);w.__depthDisposeCallback&&w.__depthDisposeCallback();let q=D.depthTexture;if(q&&q.renderTarget===D&&et(q),D.isWebGLCubeRenderTarget)for(let lt=0;lt<6;lt++){if(Array.isArray(w.__webglFramebuffer[lt]))for(let xt=0;xt<w.__webglFramebuffer[lt].length;xt++)n.deleteFramebuffer(w.__webglFramebuffer[lt][xt]);else n.deleteFramebuffer(w.__webglFramebuffer[lt]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[lt])}else{if(Array.isArray(w.__webglFramebuffer))for(let lt=0;lt<w.__webglFramebuffer.length;lt++)n.deleteFramebuffer(w.__webglFramebuffer[lt]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let lt=0;lt<w.__webglColorRenderbuffer.length;lt++)w.__webglColorRenderbuffer[lt]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[lt]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let pt=D.textures;for(let lt=0,xt=pt.length;lt<xt;lt++){let Mt=i.get(pt[lt]);Mt.__webglTexture&&(n.deleteTexture(Mt.__webglTexture),a.memory.textures--),i.remove(pt[lt])}i.remove(D)}let Q=0;function ct(){Q=0}function dt(){return Q}function Ot(D){Q=D}function Jt(){let D=Q;return D>=s.maxTextures&&Bt("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+s.maxTextures),Q+=1,D}function nt(D){let w=[];return w.push(D.wrapS),w.push(D.wrapT),w.push(D.wrapR||0),w.push(D.magFilter),w.push(D.minFilter),w.push(D.anisotropy),w.push(D.internalFormat),w.push(D.format),w.push(D.type),w.push(D.generateMipmaps),w.push(D.mipmapsAutoUpdate),w.push(D.premultiplyAlpha),w.push(D.flipY),w.push(D.unpackAlignment),w.push(D.colorSpace),w.join()}function wt(D,w){let q=i.get(D);if(D.isVideoTexture&&Pe(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&q.__version!==D.version){let pt=D.image;if(pt===null)Bt("WebGLRenderer: Texture marked for update but no image data found.");else if(pt.complete===!1)Bt("WebGLRenderer: Texture marked for update but image is incomplete");else{Ce(q,D,w);return}}else D.isExternalTexture&&(q.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,q.__webglTexture,n.TEXTURE0+w)}function Lt(D,w){let q=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&q.__version!==D.version){Ce(q,D,w);return}else D.isExternalTexture&&(q.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,q.__webglTexture,n.TEXTURE0+w)}function Gt(D,w){let q=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&q.__version!==D.version){Ce(q,D,w);return}e.bindTexture(n.TEXTURE_3D,q.__webglTexture,n.TEXTURE0+w)}function Ct(D,w){let q=i.get(D);if(D.version>0&&q.__version!==D.version){Ke(q,D,w);return}e.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture,n.TEXTURE0+w)}let Qt={[Fi]:n.REPEAT,[Cn]:n.CLAMP_TO_EDGE,[ks]:n.MIRRORED_REPEAT},we={[Ie]:n.NEAREST,[La]:n.NEAREST_MIPMAP_NEAREST,[fs]:n.NEAREST_MIPMAP_LINEAR,[ke]:n.LINEAR,[rr]:n.LINEAR_MIPMAP_NEAREST,[Ln]:n.LINEAR_MIPMAP_LINEAR},kt={[Zf]:n.NEVER,[eh]:n.ALWAYS,[Jf]:n.LESS,[Qc]:n.LEQUAL,[Kf]:n.EQUAL,[th]:n.GEQUAL,[$f]:n.GREATER,[jf]:n.NOTEQUAL};function ue(D,w){if(w.type===En&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===ke||w.magFilter===rr||w.magFilter===fs||w.magFilter===Ln||w.minFilter===ke||w.minFilter===rr||w.minFilter===fs||w.minFilter===Ln)&&Bt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(D,n.TEXTURE_WRAP_S,Qt[w.wrapS]),n.texParameteri(D,n.TEXTURE_WRAP_T,Qt[w.wrapT]),(D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY)&&n.texParameteri(D,n.TEXTURE_WRAP_R,Qt[w.wrapR]),n.texParameteri(D,n.TEXTURE_MAG_FILTER,we[w.magFilter]),n.texParameteri(D,n.TEXTURE_MIN_FILTER,we[w.minFilter]),w.compareFunction&&(n.texParameteri(D,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(D,n.TEXTURE_COMPARE_FUNC,kt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Ie||w.minFilter!==fs&&w.minFilter!==Ln||w.type===En&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){let q=t.get("EXT_texture_filter_anisotropic");n.texParameterf(D,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function ge(D,w){let q=!1;D.__webglInit===void 0&&(D.__webglInit=!0,w.addEventListener("dispose",V),W(w));let pt=w.source,lt=x.get(pt);lt===void 0&&(lt={},x.set(pt,lt));let xt=nt(w);if(xt!==D.__cacheKey){lt[xt]===void 0&&(lt[xt]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,q=!0),lt[xt].usedTimes++;let Mt=lt[D.__cacheKey];Mt!==void 0&&(lt[D.__cacheKey].usedTimes--,Mt.usedTimes===0&&$(w)),D.__cacheKey=xt,D.__webglTexture=lt[xt].texture}return q}function ae(D,w,q){return Math.floor(Math.floor(D/q)/w)}function Oe(D,w,q,pt){let xt=D.updateRanges;if(xt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,w.width,w.height,q,pt,w.data);else{xt.sort((U,ot)=>U.start-ot.start);let Mt=0;for(let U=1;U<xt.length;U++){let ot=xt[Mt],j=xt[U],St=ot.start+ot.count,_t=ae(j.start,w.width,4),yt=ae(ot.start,w.width,4);j.start<=St+1&&_t===yt&&ae(j.start+j.count-1,w.width,4)===_t?ot.count=Math.max(ot.count,j.start+j.count-ot.start):(++Mt,xt[Mt]=j)}xt.length=Mt+1;let it=e.getParameter(n.UNPACK_ROW_LENGTH),st=e.getParameter(n.UNPACK_SKIP_PIXELS),vt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,w.width);for(let U=0,ot=xt.length;U<ot;U++){let j=xt[U],St=Math.floor(j.start/4),_t=Math.ceil(j.count/4),yt=St%w.width,Ut=Math.floor(St/w.width),ne=_t,gt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,yt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Ut),e.texSubImage2D(n.TEXTURE_2D,0,yt,Ut,ne,gt,q,pt,w.data)}D.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,it),e.pixelStorei(n.UNPACK_SKIP_PIXELS,st),e.pixelStorei(n.UNPACK_SKIP_ROWS,vt)}}function Ce(D,w,q){let pt=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(pt=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(pt=n.TEXTURE_3D);let lt=ge(D,w),xt=w.source;e.bindTexture(pt,D.__webglTexture,n.TEXTURE0+q);let Mt=i.get(xt);if(xt.version!==Mt.__version||lt===!0){if(e.activeTexture(n.TEXTURE0+q),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let gt=se.getPrimaries(se.workingColorSpace),zt=w.colorSpace===Ei?null:se.getPrimaries(w.colorSpace),ee=w.colorSpace===Ei||gt===zt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee)}e.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment);let st=A(w.image,!1,s.maxTextureSize);st=Vt(w,st);let vt=o.convert(w.format,w.colorSpace),U=o.convert(w.type),ot=L(w.internalFormat,vt,U,w.normalized,w.colorSpace,w.isVideoTexture);ue(pt,w);let j,St=w.mipmaps,_t=w.isVideoTexture!==!0,yt=Mt.__version===void 0||lt===!0,Ut=xt.dataReady,ne=R(w,st);if(w.isDepthTexture)ot=b(w.format===Ti,w.type),yt&&(_t?e.texStorage2D(n.TEXTURE_2D,1,ot,st.width,st.height):e.texImage2D(n.TEXTURE_2D,0,ot,st.width,st.height,0,vt,U,null));else if(w.isDataTexture)if(St.length>0){_t&&yt&&e.texStorage2D(n.TEXTURE_2D,ne,ot,St[0].width,St[0].height);for(let gt=0,zt=St.length;gt<zt;gt++)j=St[gt],_t?Ut&&e.texSubImage2D(n.TEXTURE_2D,gt,0,0,j.width,j.height,vt,U,j.data):e.texImage2D(n.TEXTURE_2D,gt,ot,j.width,j.height,0,vt,U,j.data);w.generateMipmaps=!1}else _t?(yt&&e.texStorage2D(n.TEXTURE_2D,ne,ot,st.width,st.height),Ut&&Oe(w,st,vt,U)):e.texImage2D(n.TEXTURE_2D,0,ot,st.width,st.height,0,vt,U,st.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){_t&&yt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ne,ot,St[0].width,St[0].height,st.depth);for(let gt=0,zt=St.length;gt<zt;gt++)if(j=St[gt],w.format!==Nn)if(vt!==null)if(_t){if(Ut)if(w.layerUpdates.size>0){let ee=uh(j.width,j.height,w.format,w.type);for(let At of w.layerUpdates){let fe=j.data.subarray(At*ee/j.data.BYTES_PER_ELEMENT,(At+1)*ee/j.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,gt,0,0,At,j.width,j.height,1,vt,fe)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,gt,0,0,0,j.width,j.height,st.depth,vt,j.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,gt,ot,j.width,j.height,st.depth,0,j.data,0,0);else Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else _t?Ut&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,gt,0,0,0,j.width,j.height,st.depth,vt,U,j.data):e.texImage3D(n.TEXTURE_2D_ARRAY,gt,ot,j.width,j.height,st.depth,0,vt,U,j.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{_t&&yt&&e.texStorage2D(n.TEXTURE_2D,ne,ot,St[0].width,St[0].height);for(let gt=0,zt=St.length;gt<zt;gt++)j=St[gt],w.format!==Nn?vt!==null?_t?Ut&&e.compressedTexSubImage2D(n.TEXTURE_2D,gt,0,0,j.width,j.height,vt,j.data):e.compressedTexImage2D(n.TEXTURE_2D,gt,ot,j.width,j.height,0,j.data):Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):_t?Ut&&e.texSubImage2D(n.TEXTURE_2D,gt,0,0,j.width,j.height,vt,U,j.data):e.texImage2D(n.TEXTURE_2D,gt,ot,j.width,j.height,0,vt,U,j.data)}else if(w.isDataArrayTexture)if(_t){if(yt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ne,ot,st.width,st.height,st.depth),Ut)if(w.layerUpdates.size>0){let gt=uh(st.width,st.height,w.format,w.type);for(let zt of w.layerUpdates){let ee=st.data.subarray(zt*gt/st.data.BYTES_PER_ELEMENT,(zt+1)*gt/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,zt,st.width,st.height,1,vt,U,ee)}w.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,vt,U,st.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,ot,st.width,st.height,st.depth,0,vt,U,st.data);else if(w.isData3DTexture)_t?(yt&&e.texStorage3D(n.TEXTURE_3D,ne,ot,st.width,st.height,st.depth),Ut&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,vt,U,st.data)):e.texImage3D(n.TEXTURE_3D,0,ot,st.width,st.height,st.depth,0,vt,U,st.data);else if(w.isFramebufferTexture){if(yt)if(_t)e.texStorage2D(n.TEXTURE_2D,ne,ot,st.width,st.height);else{let gt=st.width,zt=st.height;for(let ee=0;ee<ne;ee++)e.texImage2D(n.TEXTURE_2D,ee,ot,gt,zt,0,vt,U,null),gt>>=1,zt>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in n){let gt=n.canvas;if(gt.hasAttribute("layoutsubtree")||gt.setAttribute("layoutsubtree","true"),st.parentNode!==gt){gt.appendChild(st),m.add(w),gt.onpaint=zt=>{let ee=zt.changedElements;for(let At of m)ee.includes(At.image)&&(At.needsUpdate=!0)},gt.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,st);else{let ee=n.RGBA,At=n.RGBA,fe=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,ee,At,fe,st)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(St.length>0){if(_t&&yt){let gt=qt(St[0]);e.texStorage2D(n.TEXTURE_2D,ne,ot,gt.width,gt.height)}for(let gt=0,zt=St.length;gt<zt;gt++)j=St[gt],_t?Ut&&e.texSubImage2D(n.TEXTURE_2D,gt,0,0,vt,U,j):e.texImage2D(n.TEXTURE_2D,gt,ot,vt,U,j);w.generateMipmaps=!1}else if(_t){if(yt){let gt=qt(st);e.texStorage2D(n.TEXTURE_2D,ne,ot,gt.width,gt.height)}Ut&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,vt,U,st)}else e.texImage2D(n.TEXTURE_2D,0,ot,vt,U,st);P(w)&&w.mipmapsAutoUpdate===!0&&E(pt),Mt.__version=xt.version,w.onUpdate&&w.onUpdate(w)}D.__version=w.version}function Ke(D,w,q){if(w.image.length!==6)return;let pt=ge(D,w),lt=w.source;e.bindTexture(n.TEXTURE_CUBE_MAP,D.__webglTexture,n.TEXTURE0+q);let xt=i.get(lt);if(lt.version!==xt.__version||pt===!0){e.activeTexture(n.TEXTURE0+q);let Mt=se.getPrimaries(se.workingColorSpace),it=w.colorSpace===Ei?null:se.getPrimaries(w.colorSpace),st=w.colorSpace===Ei||Mt===it?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,st);let vt=w.isCompressedTexture||w.image[0].isCompressedTexture,U=w.image[0]&&w.image[0].isDataTexture,ot=[];for(let At=0;At<6;At++)!vt&&!U?ot[At]=A(w.image[At],!0,s.maxCubemapSize):ot[At]=U?w.image[At].image:w.image[At],ot[At]=Vt(w,ot[At]);let j=ot[0],St=o.convert(w.format,w.colorSpace),_t=o.convert(w.type),yt=L(w.internalFormat,St,_t,w.normalized,w.colorSpace),Ut=w.isVideoTexture!==!0,ne=xt.__version===void 0||pt===!0,gt=lt.dataReady,zt=R(w,j);ue(n.TEXTURE_CUBE_MAP,w);let ee;if(w.isDepthTexture){if(yt=b(w.format===Ti,w.type),ne)if(Ut)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,yt,j.width,j.height);else for(let At=0;At<6;At++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,yt,j.width,j.height,0,St,_t,null)}else if(vt){Ut&&ne&&e.texStorage2D(n.TEXTURE_CUBE_MAP,zt,yt,j.width,j.height);for(let At=0;At<6;At++){ee=ot[At].mipmaps;for(let fe=0;fe<ee.length;fe++){let Ne=ee[fe];w.format!==Nn?St!==null?Ut?gt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,fe,0,0,Ne.width,Ne.height,St,Ne.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,fe,yt,Ne.width,Ne.height,0,Ne.data):Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ut?gt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,fe,0,0,Ne.width,Ne.height,St,_t,Ne.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,fe,yt,Ne.width,Ne.height,0,St,_t,Ne.data)}}}else{if(ee=w.mipmaps,Ut&&ne){ee.length>0&&zt++;let At=qt(ot[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,zt,yt,At.width,At.height)}for(let At=0;At<6;At++)if(U){Ut?gt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,0,0,ot[At].width,ot[At].height,St,_t,ot[At].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,yt,ot[At].width,ot[At].height,0,St,_t,ot[At].data);for(let fe=0;fe<ee.length;fe++){let Wn=ee[fe].image[At].image;Ut?gt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,fe+1,0,0,Wn.width,Wn.height,St,_t,Wn.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,fe+1,yt,Wn.width,Wn.height,0,St,_t,Wn.data)}}else{Ut?gt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,0,0,St,_t,ot[At]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,yt,St,_t,ot[At]);for(let fe=0;fe<ee.length;fe++){let Ne=ee[fe];Ut?gt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,fe+1,0,0,St,_t,Ne.image[At]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,fe+1,yt,St,_t,Ne.image[At])}}}P(w)&&w.mipmapsAutoUpdate===!0&&E(n.TEXTURE_CUBE_MAP),xt.__version=lt.version,w.onUpdate&&w.onUpdate(w)}D.__version=w.version}function Me(D,w,q,pt,lt,xt){let Mt=o.convert(q.format,q.colorSpace),it=o.convert(q.type),st=L(q.internalFormat,Mt,it,q.normalized,q.colorSpace),vt=i.get(w),U=i.get(q);if(U.__renderTarget=w,!vt.__hasExternalTextures){let ot=Math.max(1,w.width>>xt),j=Math.max(1,w.height>>xt);lt===n.TEXTURE_3D||lt===n.TEXTURE_2D_ARRAY?e.texImage3D(lt,xt,st,ot,j,w.depth,0,Mt,it,null):e.texImage2D(lt,xt,st,ot,j,0,Mt,it,null)}e.bindFramebuffer(n.FRAMEBUFFER,D),Et(w)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,pt,lt,U.__webglTexture,0,Se(w)):(lt===n.TEXTURE_2D||lt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&lt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,pt,lt,U.__webglTexture,xt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function An(D,w,q){if(n.bindRenderbuffer(n.RENDERBUFFER,D),w.depthBuffer){let pt=w.depthTexture,lt=pt&&pt.isDepthTexture?pt.type:null,xt=b(w.stencilBuffer,lt),Mt=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Et(w)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Se(w),xt,w.width,w.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,Se(w),xt,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,xt,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Mt,n.RENDERBUFFER,D)}else{let pt=w.textures;for(let lt=0;lt<pt.length;lt++){let xt=pt[lt],Mt=o.convert(xt.format,xt.colorSpace),it=o.convert(xt.type),st=L(xt.internalFormat,Mt,it,xt.normalized,xt.colorSpace);Et(w)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Se(w),st,w.width,w.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,Se(w),st,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,st,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Le(D,w,q){let pt=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,D),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let lt=i.get(w.depthTexture);lt.__renderTarget=w;let xt=pt?w.depthTexture.image[0]:w.depthTexture.image;(!lt.__webglTexture||xt.width!==w.width||xt.height!==w.height)&&(xt.width=w.width,xt.height=w.height,w.depthTexture.needsUpdate=!0),pt?Ct(w.depthTexture,0):wt(w.depthTexture,0);let Mt=lt.__webglTexture,it=Se(w),st=pt?n.TEXTURE_CUBE_MAP_POSITIVE_X+q:n.TEXTURE_2D,vt=w.depthTexture.format===Ti?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(w.depthTexture.format===fi)Et(w)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,vt,st,Mt,0,it):n.framebufferTexture2D(n.FRAMEBUFFER,vt,st,Mt,0);else if(w.depthTexture.format===Ti)Et(w)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,vt,st,Mt,0,it):n.framebufferTexture2D(n.FRAMEBUFFER,vt,st,Mt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ln(D){let w=i.get(D),q=D.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==D.depthTexture){let pt=D.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),pt){let lt=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,pt.removeEventListener("dispose",lt)};pt.addEventListener("dispose",lt),w.__depthDisposeCallback=lt}w.__boundDepthTexture=pt}if(D.depthTexture&&!w.__autoAllocateDepthBuffer)if(q)for(let pt=0;pt<6;pt++)Le(w.__webglFramebuffer[pt],D,pt);else D.texture.mipmaps.length>0?Le(w.__webglFramebuffer[0],D,0):Le(w.__webglFramebuffer,D,0);else if(q){w.__webglDepthbuffer=[];for(let pt=0;pt<6;pt++)if(e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[pt]),w.__webglDepthbuffer[pt]===void 0)w.__webglDepthbuffer[pt]=n.createRenderbuffer(),An(w.__webglDepthbuffer[pt],D,!1);else{let lt=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xt=w.__webglDepthbuffer[pt];n.bindRenderbuffer(n.RENDERBUFFER,xt),n.framebufferRenderbuffer(n.FRAMEBUFFER,lt,n.RENDERBUFFER,xt)}}else if(D.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),An(w.__webglDepthbuffer,D,!1);else{let lt=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xt=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,xt),n.framebufferRenderbuffer(n.FRAMEBUFFER,lt,n.RENDERBUFFER,xt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function cn(D,w,q){let pt=i.get(D);w!==void 0&&Me(pt.__webglFramebuffer,D,D.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),q!==void 0&&ln(D)}function hn(D){let w=D.texture,q=i.get(D),pt=i.get(w);D.addEventListener("dispose",K),W(D);let lt=D.textures,xt=D.isWebGLCubeRenderTarget===!0,Mt=lt.length>1;if(Mt||(pt.__webglTexture===void 0&&(pt.__webglTexture=n.createTexture()),pt.__version=w.version,a.memory.textures++),xt){q.__webglFramebuffer=[];for(let it=0;it<6;it++)if(w.mipmaps.length>0){q.__webglFramebuffer[it]=[];for(let st=0;st<w.mipmaps.length;st++)q.__webglFramebuffer[it][st]=n.createFramebuffer()}else q.__webglFramebuffer[it]=n.createFramebuffer()}else{if(w.mipmaps.length>0){q.__webglFramebuffer=[];for(let it=0;it<w.mipmaps.length;it++)q.__webglFramebuffer[it]=n.createFramebuffer()}else q.__webglFramebuffer=n.createFramebuffer();if(Mt)for(let it=0,st=lt.length;it<st;it++){let vt=i.get(lt[it]);vt.__webglTexture===void 0&&(vt.__webglTexture=n.createTexture(),a.memory.textures++)}if(D.samples>0&&Et(D)===!1){q.__webglMultisampledFramebuffer=n.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let it=0;it<lt.length;it++){let st=lt[it];q.__webglColorRenderbuffer[it]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,q.__webglColorRenderbuffer[it]);let vt=o.convert(st.format,st.colorSpace),U=o.convert(st.type),ot=L(st.internalFormat,vt,U,st.normalized,st.colorSpace,D.isXRRenderTarget===!0),j=Se(D);n.renderbufferStorageMultisample(n.RENDERBUFFER,j,ot,D.width,D.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+it,n.RENDERBUFFER,q.__webglColorRenderbuffer[it])}n.bindRenderbuffer(n.RENDERBUFFER,null),D.depthBuffer&&(q.__webglDepthRenderbuffer=n.createRenderbuffer(),An(q.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(xt){e.bindTexture(n.TEXTURE_CUBE_MAP,pt.__webglTexture),ue(n.TEXTURE_CUBE_MAP,w);for(let it=0;it<6;it++)if(w.mipmaps.length>0)for(let st=0;st<w.mipmaps.length;st++)Me(q.__webglFramebuffer[it][st],D,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+it,st);else Me(q.__webglFramebuffer[it],D,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+it,0);P(w)?E(n.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}else if(Mt){for(let it=0,st=lt.length;it<st;it++){let vt=lt[it],U=i.get(vt),ot=n.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(ot=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ot,U.__webglTexture),ue(ot,vt),Me(q.__webglFramebuffer,D,vt,n.COLOR_ATTACHMENT0+it,ot,0),P(vt)&&E(ot)}e.unbindTexture()}else{let it=n.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(it=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(it,pt.__webglTexture),ue(it,w),w.mipmaps.length>0)for(let st=0;st<w.mipmaps.length;st++)Me(q.__webglFramebuffer[st],D,w,n.COLOR_ATTACHMENT0,it,st);else Me(q.__webglFramebuffer,D,w,n.COLOR_ATTACHMENT0,it,0);P(w)?E(it):w.mipmaps.length>0&&n.texParameteri(it,n.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}D.depthBuffer&&ln(D)}function H(D){let w=D.textures;for(let q=0,pt=w.length;q<pt;q++){let lt=w[q];if(P(lt)&&lt.mipmapsAutoUpdate===!0){let xt=N(D),Mt=i.get(lt).__webglTexture;e.bindTexture(xt,Mt),E(xt),e.unbindTexture()}}}let un=[];function ve(D){if(D.samples>0){if(Et(D)===!1){let w=D.textures,q=D.width,pt=D.height,lt=n.COLOR_BUFFER_BIT,xt=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Mt=i.get(D),it=w.length>1;if(it)for(let vt=0;vt<w.length;vt++)e.bindFramebuffer(n.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+vt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Mt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+vt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let vt=0;vt<w.length;vt++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(lt|=n.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(lt|=n.STENCIL_BUFFER_BIT)),it){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Mt.__webglColorRenderbuffer[vt]);let U=i.get(w[vt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,U,0)}n.blitFramebuffer(0,0,q,pt,0,0,q,pt,lt,n.NEAREST),h===!0&&(un.length=0,un.push(n.COLOR_ATTACHMENT0+vt),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&un.push(xt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,un))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),it)for(let vt=0;vt<w.length;vt++){e.bindFramebuffer(n.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+vt,n.RENDERBUFFER,Mt.__webglColorRenderbuffer[vt]);let U=i.get(w[vt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Mt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+vt,n.TEXTURE_2D,U,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&h){let w=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}}function Se(D){return Math.min(s.maxSamples,D.samples)}function Et(D){let w=i.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Pe(D){let w=a.render.frame;p.get(D)!==w&&(p.set(D,w),D.update())}function Vt(D,w){let q=D.colorSpace,pt=D.format,lt=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||q!==sn&&q!==Ei&&(se.getTransfer(q)===pe?(pt!==Nn||lt!==_n)&&Bt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Zt("WebGLTextures: Unsupported texture color space:",q)),w}function qt(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(f.width=D.naturalWidth||D.width,f.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(f.width=D.displayWidth,f.height=D.displayHeight):(f.width=D.width,f.height=D.height),f}this.allocateTextureUnit=Jt,this.resetTextureUnits=ct,this.getTextureUnits=dt,this.setTextureUnits=Ot,this.setTexture2D=wt,this.setTexture2DArray=Lt,this.setTexture3D=Gt,this.setTextureCube=Ct,this.rebindTextures=cn,this.setupRenderTarget=hn,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=ve,this.setupDepthRenderbuffer=ln,this.setupFrameBufferTexture=Me,this.useMultisampledRTT=Et,this.dispose=tt}function ev(n,t){function e(i,s=Ei){let o,a=se.getTransfer(s);if(i===_n)return n.UNSIGNED_BYTE;if(i===Da)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Oa)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Zc)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Jc)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Yc)return n.BYTE;if(i===qc)return n.SHORT;if(i===or)return n.UNSIGNED_SHORT;if(i===Na)return n.INT;if(i===Gn)return n.UNSIGNED_INT;if(i===En)return n.FLOAT;if(i===Vn)return n.HALF_FLOAT;if(i===Kc)return n.ALPHA;if(i===$c)return n.RGB;if(i===Nn)return n.RGBA;if(i===fi)return n.DEPTH_COMPONENT;if(i===Ti)return n.DEPTH_STENCIL;if(i===Fa)return n.RED;if(i===Ua)return n.RED_INTEGER;if(i===Gi)return n.RG;if(i===Ba)return n.RG_INTEGER;if(i===ka)return n.RGBA_INTEGER;if(i===no||i===io||i===so||i===ro)if(a===pe)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(i===no)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===io)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===so)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ro)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(i===no)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===io)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===so)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ro)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===za||i===Ha||i===Ga||i===Va)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(i===za)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ha)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ga)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Va)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Xa||i===Wa||i===Ya||i===qa||i===Za||i===oo||i===Ja)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(i===Xa||i===Wa)return a===pe?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(i===Ya)return a===pe?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC;if(i===qa)return o.COMPRESSED_R11_EAC;if(i===Za)return o.COMPRESSED_SIGNED_R11_EAC;if(i===oo)return o.COMPRESSED_RG11_EAC;if(i===Ja)return o.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Ka||i===$a||i===ja||i===Qa||i===tl||i===el||i===nl||i===il||i===sl||i===rl||i===ol||i===al||i===ll||i===cl)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(i===Ka)return a===pe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===$a)return a===pe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ja)return a===pe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Qa)return a===pe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===tl)return a===pe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===el)return a===pe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===nl)return a===pe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===il)return a===pe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===sl)return a===pe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===rl)return a===pe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ol)return a===pe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===al)return a===pe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ll)return a===pe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===cl)return a===pe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===hl||i===ul||i===fl)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(i===hl)return a===pe?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ul)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===fl)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===dl||i===pl||i===ao||i===ml)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(i===dl)return o.COMPRESSED_RED_RGTC1_EXT;if(i===pl)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ao)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ml)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ds?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}function rv(n,t){function e(y,v){y.matrixAutoUpdate===!0&&y.updateMatrix(),v.value.copy(y.matrix)}function i(y,v){v.color.getRGB(y.fogColor.value,lh(n)),v.isFog?(y.fogNear.value=v.near,y.fogFar.value=v.far):v.isFogExp2&&(y.fogDensity.value=v.density)}function s(y,v,A,P,E){v.isNodeMaterial?v.uniformsNeedUpdate=!1:v.isMeshBasicMaterial?o(y,v):v.isMeshLambertMaterial?(o(y,v),v.envMap&&(y.envMapIntensity.value=v.envMapIntensity)):v.isMeshToonMaterial?(o(y,v),m(y,v)):v.isMeshPhongMaterial?(o(y,v),p(y,v),v.envMap&&(y.envMapIntensity.value=v.envMapIntensity)):v.isMeshStandardMaterial?(o(y,v),g(y,v),v.isMeshPhysicalMaterial&&x(y,v,E)):v.isMeshMatcapMaterial?(o(y,v),S(y,v)):v.isMeshDepthMaterial?o(y,v):v.isMeshDistanceMaterial?(o(y,v),M(y,v)):v.isMeshNormalMaterial?o(y,v):v.isLineBasicMaterial?(a(y,v),v.isLineDashedMaterial&&c(y,v)):v.isPointsMaterial?h(y,v,A,P):v.isSpriteMaterial?f(y,v):v.isShadowMaterial?(y.color.value.copy(v.color),y.opacity.value=v.opacity):v.isShaderMaterial&&(v.uniformsNeedUpdate=!1)}function o(y,v){y.opacity.value=v.opacity,v.color&&y.diffuse.value.copy(v.color),v.emissive&&y.emissive.value.copy(v.emissive).multiplyScalar(v.emissiveIntensity),v.map&&(y.map.value=v.map,e(v.map,y.mapTransform)),v.alphaMap&&(y.alphaMap.value=v.alphaMap,e(v.alphaMap,y.alphaMapTransform)),v.bumpMap&&(y.bumpMap.value=v.bumpMap,e(v.bumpMap,y.bumpMapTransform),y.bumpScale.value=v.bumpScale,v.side===an&&(y.bumpScale.value*=-1)),v.normalMap&&(y.normalMap.value=v.normalMap,e(v.normalMap,y.normalMapTransform),y.normalScale.value.copy(v.normalScale),v.side===an&&y.normalScale.value.negate()),v.displacementMap&&(y.displacementMap.value=v.displacementMap,e(v.displacementMap,y.displacementMapTransform),y.displacementScale.value=v.displacementScale,y.displacementBias.value=v.displacementBias),v.emissiveMap&&(y.emissiveMap.value=v.emissiveMap,e(v.emissiveMap,y.emissiveMapTransform)),v.specularMap&&(y.specularMap.value=v.specularMap,e(v.specularMap,y.specularMapTransform)),v.alphaTest>0&&(y.alphaTest.value=v.alphaTest);let A=t.get(v),P=A.envMap,E=A.envMapRotation;P&&(y.envMap.value=P,y.envMapRotation.value.setFromMatrix4(sv.makeRotationFromEuler(E)).transpose(),P.isCubeTexture&&P.isRenderTargetTexture===!1&&y.envMapRotation.value.premultiply(Gd),y.reflectivity.value=v.reflectivity,y.ior.value=v.ior,y.refractionRatio.value=v.refractionRatio),v.lightMap&&(y.lightMap.value=v.lightMap,y.lightMapIntensity.value=v.lightMapIntensity,e(v.lightMap,y.lightMapTransform)),v.aoMap&&(y.aoMap.value=v.aoMap,y.aoMapIntensity.value=v.aoMapIntensity,e(v.aoMap,y.aoMapTransform))}function a(y,v){y.diffuse.value.copy(v.color),y.opacity.value=v.opacity,v.map&&(y.map.value=v.map,e(v.map,y.mapTransform))}function c(y,v){y.dashSize.value=v.dashSize,y.totalSize.value=v.dashSize+v.gapSize,y.scale.value=v.scale}function h(y,v,A,P){y.diffuse.value.copy(v.color),y.opacity.value=v.opacity,y.size.value=v.size*A,y.scale.value=P*.5,v.map&&(y.map.value=v.map,e(v.map,y.uvTransform)),v.alphaMap&&(y.alphaMap.value=v.alphaMap,e(v.alphaMap,y.alphaMapTransform)),v.alphaTest>0&&(y.alphaTest.value=v.alphaTest)}function f(y,v){y.diffuse.value.copy(v.color),y.opacity.value=v.opacity,y.rotation.value=v.rotation,v.map&&(y.map.value=v.map,e(v.map,y.mapTransform)),v.alphaMap&&(y.alphaMap.value=v.alphaMap,e(v.alphaMap,y.alphaMapTransform)),v.alphaTest>0&&(y.alphaTest.value=v.alphaTest)}function p(y,v){y.specular.value.copy(v.specular),y.shininess.value=Math.max(v.shininess,1e-4)}function m(y,v){v.gradientMap&&(y.gradientMap.value=v.gradientMap)}function g(y,v){y.metalness.value=v.metalness,v.metalnessMap&&(y.metalnessMap.value=v.metalnessMap,e(v.metalnessMap,y.metalnessMapTransform)),y.roughness.value=v.roughness,v.roughnessMap&&(y.roughnessMap.value=v.roughnessMap,e(v.roughnessMap,y.roughnessMapTransform)),v.envMap&&(y.envMapIntensity.value=v.envMapIntensity)}function x(y,v,A){y.ior.value=v.ior,v.diffuseRoughness>0&&(y.diffuseRoughness.value=v.diffuseRoughness,v.diffuseRoughnessMap&&(y.diffuseRoughnessMap.value=v.diffuseRoughnessMap,e(v.diffuseRoughnessMap,y.diffuseRoughnessMapTransform))),v.sheen>0&&(y.sheenColor.value.copy(v.sheenColor).multiplyScalar(v.sheen),y.sheenRoughness.value=v.sheenRoughness,v.sheenColorMap&&(y.sheenColorMap.value=v.sheenColorMap,e(v.sheenColorMap,y.sheenColorMapTransform)),v.sheenRoughnessMap&&(y.sheenRoughnessMap.value=v.sheenRoughnessMap,e(v.sheenRoughnessMap,y.sheenRoughnessMapTransform))),v.clearcoat>0&&(y.clearcoat.value=v.clearcoat,y.clearcoatRoughness.value=v.clearcoatRoughness,v.clearcoatMap&&(y.clearcoatMap.value=v.clearcoatMap,e(v.clearcoatMap,y.clearcoatMapTransform)),v.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=v.clearcoatRoughnessMap,e(v.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),v.clearcoatNormalMap&&(y.clearcoatNormalMap.value=v.clearcoatNormalMap,e(v.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(v.clearcoatNormalScale),v.side===an&&y.clearcoatNormalScale.value.negate())),v.dispersion>0&&(y.dispersion.value=v.dispersion),v.retroreflectivity>0&&(y.retroreflectivity.value=v.retroreflectivity),v.iridescence>0&&(y.iridescence.value=v.iridescence,y.iridescenceIOR.value=v.iridescenceIOR,y.iridescenceThicknessMinimum.value=v.iridescenceThicknessMinimum,y.iridescenceThicknessMaximum.value=v.iridescenceThicknessMaximum,v.iridescenceMap&&(y.iridescenceMap.value=v.iridescenceMap,e(v.iridescenceMap,y.iridescenceMapTransform)),v.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=v.iridescenceThicknessMap,e(v.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),v.transmission>0&&(y.transmission.value=v.transmission,y.transmissionSamplerMap.value=A.texture,y.transmissionSamplerSize.value.set(A.width,A.height),v.transmissionMap&&(y.transmissionMap.value=v.transmissionMap,e(v.transmissionMap,y.transmissionMapTransform)),y.thickness.value=v.thickness,v.thicknessMap&&(y.thicknessMap.value=v.thicknessMap,e(v.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=v.attenuationDistance,y.attenuationColor.value.copy(v.attenuationColor)),v.anisotropy>0&&(y.anisotropyVector.value.set(v.anisotropy*Math.cos(v.anisotropyRotation),v.anisotropy*Math.sin(v.anisotropyRotation)),v.anisotropyMap&&(y.anisotropyMap.value=v.anisotropyMap,e(v.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=v.specularIntensity,y.specularColor.value.copy(v.specularColor),v.specularColorMap&&(y.specularColorMap.value=v.specularColorMap,e(v.specularColorMap,y.specularColorMapTransform)),v.specularIntensityMap&&(y.specularIntensityMap.value=v.specularIntensityMap,e(v.specularIntensityMap,y.specularIntensityMapTransform))}function S(y,v){v.matcap&&(y.matcap.value=v.matcap)}function M(y,v){let A=t.get(v).light;y.referencePosition.value.setFromMatrixPosition(A.matrixWorld),y.nearDistance.value=A.shadow.camera.near,y.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function ov(n,t,e,i){let s={},o={};function a(A,P){let E=P.program;i.uniformBlockBinding(A,E,s[A.id])}function c(A,P){let E=s[A.id];E===void 0&&(S(A),E=h(A),s[A.id]=E,A.addEventListener("dispose",y));let N=P.program;i.updateUBOMapping(A,N);let L=t.render.frame;o[A.id]!==L&&(f(A),o[A.id]=L)}function h(A){let P=n.createBuffer(),E=A.__size,N=A.usage;return n.bindBuffer(n.UNIFORM_BUFFER,P),n.bufferData(n.UNIFORM_BUFFER,E,N),n.bindBuffer(n.UNIFORM_BUFFER,null),P}function f(A){let P=s[A.id],E=A.uniforms,N=A.__cache;n.bindBuffer(n.UNIFORM_BUFFER,P);for(let L=0,b=E.length;L<b;L++){let R=E[L];if(Array.isArray(R))for(let W=0,z=R.length;W<z;W++)p(R[W],L,W,N);else p(R,L,0,N)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(A,P,E,N){if(g(A,P,E,N)===!0){let L=A.__offset,b=A.value;if(Array.isArray(b)){let R=0;for(let W=0;W<b.length;W++){let z=b[W],V=M(z,!0);m(z,A.__data,R),R+=V.storage/Float32Array.BYTES_PER_ELEMENT}}else m(b,A.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,L,A.__data)}}function m(A,P,E){typeof A=="number"||typeof A=="boolean"?P[E]=A:A.isMatrix3?(P[E]=A.elements[0],P[E+1]=A.elements[1],P[E+2]=A.elements[2],P[E+3]=0,P[E+4]=A.elements[3],P[E+5]=A.elements[4],P[E+6]=A.elements[5],P[E+7]=0,P[E+8]=A.elements[6],P[E+9]=A.elements[7],P[E+10]=A.elements[8],P[E+11]=0):ArrayBuffer.isView(A)?P.set(A.subarray(0,P.length-E),E):A.toArray(P,E)}function g(A,P,E,N){let L=A.value,b=P+"_"+E;if(Array.isArray(L)){N[b]===void 0&&(N[b]=[]);let R=N[b],W=!1;for(let z=0;z<L.length;z++)x(L[z],R,z)===!0&&(W=!0);return W}return x(L,N,b)}function x(A,P,E){if(P[E]===void 0)return typeof A=="number"||typeof A=="boolean"?P[E]=A:ArrayBuffer.isView(A)?P[E]=A.slice():P[E]=A.clone(),!0;{let N=P[E];if(typeof A=="number"||typeof A=="boolean"){if(N!==A)return P[E]=A,!0}else{if(ArrayBuffer.isView(A))return!0;if(N.equals(A)===!1)return N.copy(A),!0}}return!1}function S(A){let P=A.uniforms,E=0,N=16;for(let b=0,R=P.length;b<R;b++){let W=Array.isArray(P[b])?P[b]:[P[b]];for(let z=0,V=W.length;z<V;z++){let K=W[z],et=Array.isArray(K.value)?K.value:[K.value],k=Array.isArray(P[b])||Array.isArray(K.value),tt=E;for(let $=0,mt=et.length;$<mt;$++){let Q=et[$],ct=M(Q,k),dt=E%N,Ot=dt%ct.boundary,Jt=dt+Ot;E+=Ot,Jt!==0&&N-Jt<ct.storage&&(E+=N-Jt),$===0&&(tt=E),E+=ct.storage}let at=K.type==="int"?Int32Array:K.type==="uint"?Uint32Array:Float32Array;K.__data=new at((E-tt)/Float32Array.BYTES_PER_ELEMENT),K.__offset=tt}}let L=E%N;return L>0&&(E+=N-L),A.__size=E,A.__cache={},this}function M(A,P){let E={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(E.boundary=4,E.storage=4):A.isVector2?(E.boundary=8,E.storage=8):A.isVector3||A.isColor?(E.boundary=16,E.storage=12):A.isVector4?(E.boundary=16,E.storage=16):A.isMatrix3?(E.boundary=16,E.storage=48):A.isMatrix4?(E.boundary=16,E.storage=64):A.isTexture?Bt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(A)?(E.boundary=16,E.storage=A.byteLength):Bt("WebGLRenderer: Unsupported uniform value type.",A),P===!0&&(E.boundary=16,E.storage=Math.ceil(E.storage/16)*16),E}function y(A){let P=A.target;P.removeEventListener("dispose",y),n.deleteBuffer(s[P.id]),delete s[P.id],delete o[P.id]}function v(){for(let A in s)n.deleteBuffer(s[A]);s={},o={}}return{bind:a,update:c,dispose:v}}function lv(){return ti===null&&(ti=new Zs(av,16,16,Gi,Vn),ti.name="DFG_LUT",ti.minFilter=ke,ti.magFilter=ke,ti.wrapS=Cn,ti.wrapT=Cn,ti.generateMipmaps=!1,ti.needsUpdate=!0),ti}var Eg,Ag,wg,Cg,Pg,Ig,Rg,Lg,Ng,Dg,Og,Fg,Ug,Bg,kg,zg,Hg,Gg,Vg,Xg,Wg,Yg,qg,Zg,Jg,Kg,$g,jg,Qg,t0,e0,n0,i0,s0,r0,o0,a0,l0,c0,h0,u0,f0,d0,p0,m0,g0,_0,x0,y0,v0,S0,M0,b0,T0,E0,A0,w0,C0,P0,I0,R0,L0,N0,D0,O0,F0,U0,B0,k0,z0,H0,G0,V0,X0,W0,Y0,q0,Z0,J0,K0,$0,j0,Q0,t_,e_,n_,i_,s_,r_,o_,a_,l_,c_,h_,u_,f_,d_,p_,m_,g_,__,x_,y_,v_,S_,M_,b_,T_,E_,A_,w_,C_,P_,I_,R_,L_,N_,D_,O_,F_,U_,B_,k_,z_,H_,G_,V_,X_,W_,Y_,q_,Z_,J_,K_,$_,j_,Q_,tx,ex,nx,ix,ie,Pt,ei,xl,sx,Nd,uo,ud,hx,ux,Dd,Od,fx,dx,px,vl,Ex,Fd,Ud,Bd,kd,zd,Hd,md,gd,_d,xd,yd,vh,Sh,Mh,xh,cr,py,my,Md,yy,yl,Ey,wy,Py,Ry,Ny,Fy,Th,Eh,Xy,Zy,Jy,Ky,$y,Rd,co,yh,nv,iv,Ah,wh,sv,Gd,av,ti,Sl,ms=fn(()=>{_h();_h();Eg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ag=`#ifdef USE_ALPHAHASH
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
#endif`,wg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Cg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Pg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ig=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Rg=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Lg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ng=`#ifdef USE_BATCHING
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
#endif`,Dg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Og=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Fg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ug=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Bg=`#ifdef USE_IRIDESCENCE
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
#endif`,kg=`#ifdef USE_BUMPMAP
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
#endif`,zg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Hg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Gg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Vg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Xg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Wg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Yg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,qg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Zg=`#define PI 3.141592653589793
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
} // validated`,Jg=`vec3 transformedNormal = objectNormal;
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
#endif`,Kg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,$g=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,jg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Qg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,t0="gl_FragColor = linearToOutputTexel( gl_FragColor );",e0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,n0=`#ifdef USE_ENVMAP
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
#endif`,i0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,s0=`#ifdef USE_ENVMAP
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
#endif`,r0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,o0=`#ifdef USE_ENVMAP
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
#endif`,a0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,l0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,c0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,h0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,u0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,f0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,d0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,p0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,m0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif
#include <lightprobes_pars_fragment>`,g0=`#ifdef USE_ENVMAP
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,_0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,x0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,y0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,v0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,S0=`PhysicalMaterial material;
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
#endif`,M0=`uniform sampler2D dfgLUT;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,b0=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,T0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,E0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,A0=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,w0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,C0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,P0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,I0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,R0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,L0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,N0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,D0=`#if defined( USE_POINTS_UV )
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
#endif`,O0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,F0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,U0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,B0=`#if defined( USE_MORPHCOLORS )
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
#endif`,k0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,z0=`#ifdef USE_MORPHTARGETS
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
#endif`,H0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,G0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,V0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,X0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,W0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Y0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,q0=`#ifdef USE_NORMALMAP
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
#endif`,Z0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,J0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,K0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,$0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,j0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Q0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,t_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,e_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,n_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,i_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,s_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,r_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,o_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,a_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,l_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,c_=`float getShadowMask() {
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
}`,h_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,u_=`#ifdef USE_SKINNING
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
#endif`,f_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,d_=`#ifdef USE_SKINNING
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
#endif`,p_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,m_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,g_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,__=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,x_=`#ifdef USE_TRANSMISSION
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
#endif`,y_=`#ifdef USE_TRANSMISSION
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
#endif`,v_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,S_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,M_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,b_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,T_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,E_=`uniform sampler2D t2D;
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
}`,A_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,w_=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,C_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,P_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,I_=`#include <common>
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
}`,R_=`#if DEPTH_PACKING == 3200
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
}`,L_=`#define DISTANCE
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
}`,N_=`#define DISTANCE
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
}`,D_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,O_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,F_=`uniform float scale;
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
}`,U_=`uniform vec3 diffuse;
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
}`,B_=`#include <common>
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
}`,k_=`uniform vec3 diffuse;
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
}`,z_=`#define LAMBERT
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
}`,H_=`#define LAMBERT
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
}`,G_=`#define MATCAP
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
}`,V_=`#define MATCAP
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
}`,X_=`#define NORMAL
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
}`,W_=`#define NORMAL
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
}`,Y_=`#define PHONG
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
}`,q_=`#define PHONG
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
}`,Z_=`#define STANDARD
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
}`,J_=`#define STANDARD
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
}`,K_=`#define TOON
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
}`,$_=`#define TOON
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
}`,j_=`uniform float size;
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
}`,Q_=`uniform vec3 diffuse;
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
}`,tx=`#include <common>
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
}`,ex=`uniform vec3 color;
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
}`,nx=`uniform float rotation;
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
}`,ix=`uniform vec3 diffuse;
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
}`,ie={alphahash_fragment:Eg,alphahash_pars_fragment:Ag,alphamap_fragment:wg,alphamap_pars_fragment:Cg,alphatest_fragment:Pg,alphatest_pars_fragment:Ig,aomap_fragment:Rg,aomap_pars_fragment:Lg,batching_pars_vertex:Ng,batching_vertex:Dg,begin_vertex:Og,beginnormal_vertex:Fg,bsdfs:Ug,iridescence_fragment:Bg,bumpmap_pars_fragment:kg,clipping_planes_fragment:zg,clipping_planes_pars_fragment:Hg,clipping_planes_pars_vertex:Gg,clipping_planes_vertex:Vg,color_fragment:Xg,color_pars_fragment:Wg,color_pars_vertex:Yg,color_vertex:qg,common:Zg,defaultnormal_vertex:Jg,displacementmap_pars_vertex:Kg,displacementmap_vertex:$g,emissivemap_fragment:jg,emissivemap_pars_fragment:Qg,colorspace_fragment:t0,colorspace_pars_fragment:e0,envmap_fragment:n0,envmap_common_pars_fragment:i0,envmap_pars_fragment:s0,envmap_pars_vertex:r0,envmap_physical_pars_fragment:g0,envmap_vertex:o0,fog_vertex:a0,fog_pars_vertex:l0,fog_fragment:c0,fog_pars_fragment:h0,gradientmap_pars_fragment:u0,lightmap_pars_fragment:f0,lights_lambert_fragment:d0,lights_lambert_pars_fragment:p0,lights_pars_begin:m0,lights_toon_fragment:_0,lights_toon_pars_fragment:x0,lights_phong_fragment:y0,lights_phong_pars_fragment:v0,lights_physical_fragment:S0,lights_physical_pars_fragment:M0,lights_fragment_begin:b0,lights_fragment_maps:T0,lights_fragment_end:E0,lightprobes_pars_fragment:A0,logdepthbuf_fragment:w0,logdepthbuf_pars_fragment:C0,logdepthbuf_pars_vertex:P0,logdepthbuf_vertex:I0,map_fragment:R0,map_pars_fragment:L0,map_particle_fragment:N0,map_particle_pars_fragment:D0,metalnessmap_fragment:O0,metalnessmap_pars_fragment:F0,morphinstance_vertex:U0,morphcolor_vertex:B0,morphnormal_vertex:k0,morphtarget_pars_vertex:z0,morphtarget_vertex:H0,normal_fragment_begin:G0,normal_fragment_maps:V0,normal_pars_fragment:X0,normal_pars_vertex:W0,normal_vertex:Y0,normalmap_pars_fragment:q0,clearcoat_normal_fragment_begin:Z0,clearcoat_normal_fragment_maps:J0,clearcoat_pars_fragment:K0,iridescence_pars_fragment:$0,opaque_fragment:j0,packing:Q0,premultiplied_alpha_fragment:t_,project_vertex:e_,dithering_fragment:n_,dithering_pars_fragment:i_,roughnessmap_fragment:s_,roughnessmap_pars_fragment:r_,shadowmap_pars_fragment:o_,shadowmap_pars_vertex:a_,shadowmap_vertex:l_,shadowmask_pars_fragment:c_,skinbase_vertex:h_,skinning_pars_vertex:u_,skinning_vertex:f_,skinnormal_vertex:d_,specularmap_fragment:p_,specularmap_pars_fragment:m_,tonemapping_fragment:g_,tonemapping_pars_fragment:__,transmission_fragment:x_,transmission_pars_fragment:y_,uv_pars_fragment:v_,uv_pars_vertex:S_,uv_vertex:M_,worldpos_vertex:b_,background_vert:T_,background_frag:E_,backgroundCube_vert:A_,backgroundCube_frag:w_,cube_vert:C_,cube_frag:P_,depth_vert:I_,depth_frag:R_,distance_vert:L_,distance_frag:N_,equirect_vert:D_,equirect_frag:O_,linedashed_vert:F_,linedashed_frag:U_,meshbasic_vert:B_,meshbasic_frag:k_,meshlambert_vert:z_,meshlambert_frag:H_,meshmatcap_vert:G_,meshmatcap_frag:V_,meshnormal_vert:X_,meshnormal_frag:W_,meshphong_vert:Y_,meshphong_frag:q_,meshphysical_vert:Z_,meshphysical_frag:J_,meshtoon_vert:K_,meshtoon_frag:$_,points_vert:j_,points_frag:Q_,shadow_vert:tx,shadow_frag:ex,sprite_vert:nx,sprite_frag:ix},Pt={common:{diffuse:{value:new Xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new jt}},envmap:{envMap:{value:null},envMapRotation:{value:new jt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new jt},normalScale:{value:new Ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0},uvTransform:{value:new jt}},sprite:{diffuse:{value:new Xt(16777215)},opacity:{value:1},center:{value:new Ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}}},ei={basic:{uniforms:tn([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.fog]),vertexShader:ie.meshbasic_vert,fragmentShader:ie.meshbasic_frag},lambert:{uniforms:tn([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new Xt(0)},envMapIntensity:{value:1}}]),vertexShader:ie.meshlambert_vert,fragmentShader:ie.meshlambert_frag},phong:{uniforms:tn([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new Xt(0)},specular:{value:new Xt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ie.meshphong_vert,fragmentShader:ie.meshphong_frag},standard:{uniforms:tn([Pt.common,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.roughnessmap,Pt.metalnessmap,Pt.fog,Pt.lights,{emissive:{value:new Xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag},toon:{uniforms:tn([Pt.common,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.gradientmap,Pt.fog,Pt.lights,{emissive:{value:new Xt(0)}}]),vertexShader:ie.meshtoon_vert,fragmentShader:ie.meshtoon_frag},matcap:{uniforms:tn([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,{matcap:{value:null}}]),vertexShader:ie.meshmatcap_vert,fragmentShader:ie.meshmatcap_frag},points:{uniforms:tn([Pt.points,Pt.fog]),vertexShader:ie.points_vert,fragmentShader:ie.points_frag},dashed:{uniforms:tn([Pt.common,Pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ie.linedashed_vert,fragmentShader:ie.linedashed_frag},depth:{uniforms:tn([Pt.common,Pt.displacementmap]),vertexShader:ie.depth_vert,fragmentShader:ie.depth_frag},normal:{uniforms:tn([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,{opacity:{value:1}}]),vertexShader:ie.meshnormal_vert,fragmentShader:ie.meshnormal_frag},sprite:{uniforms:tn([Pt.sprite,Pt.fog]),vertexShader:ie.sprite_vert,fragmentShader:ie.sprite_frag},background:{uniforms:{uvTransform:{value:new jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ie.background_vert,fragmentShader:ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new jt}},vertexShader:ie.backgroundCube_vert,fragmentShader:ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ie.cube_vert,fragmentShader:ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ie.equirect_vert,fragmentShader:ie.equirect_frag},distance:{uniforms:tn([Pt.common,Pt.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ie.distance_vert,fragmentShader:ie.distance_frag},shadow:{uniforms:tn([Pt.lights,Pt.fog,{color:{value:new Xt(0)},opacity:{value:1}}]),vertexShader:ie.shadow_vert,fragmentShader:ie.shadow_frag}};ei.physical={uniforms:tn([ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new jt},clearcoatNormalScale:{value:new Ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new jt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new jt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new jt},sheen:{value:0},sheenColor:{value:new Xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new jt},transmissionSamplerSize:{value:new Ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new jt},attenuationDistance:{value:0},attenuationColor:{value:new Xt(0)},specularColor:{value:new Xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new jt},anisotropyVector:{value:new Ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new jt}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag};xl={r:0,b:0,g:0},sx=new te,Nd=new jt;Nd.set(-1,0,0,0,1,0,0,0,1);uo=class extends Tn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new kr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ks(5,5,5),o=new Zn({name:"CubemapFromEquirect",uniforms:ps(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:an,blending:cs});o.uniforms.tEquirect.value=e;let a=new Ye(s,o),c=e.minFilter;return e.minFilter===Ln&&(e.minFilter=ke),new tr(1,10,this).update(t,a),e.minFilter=c,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let o=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(o)}},ud=256,hx=3,ux=20,Dd=256,Od=16,fx=3,dx=new G,px=new Xt,vl=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new tr(1,10,null),this._boxMesh=new Ye(new Ks(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,o={}){let{size:a=256,position:c=dx}=o,h=this._renderer;this._setSize(a);let f=this._allocateTarget(),p=this._getSourceTarget(!0);e>0&&(p.texture.mipmapsAutoUpdate=!1);let m=h.autoClear,g=h.autoClearColor,x=h.autoClearDepth,S=h.autoClearStencil,M=t.background;h.autoClear=!0,h.autoClearColor=!0,h.autoClearDepth=!0,h.autoClearStencil=!0,M===null&&(t.background=h.getClearColor(px));let y=new tr(i,s,p);return y.position.copy(c),y.update(h,t),h.autoClear=m,h.autoClearColor=g,h.autoClearDepth=x,h.autoClearStencil=S,t.background=M,e>0&&(p.texture.mipmapsAutoUpdate=!0,this._blur(f,e)),this._applyPMREM(f),f}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=pd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=dd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(ud,rh(t))}_fromTexture(t,e){t.mapping===us||t.mapping===sr?this._setSize(t.image.length===0?ud:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=fd(t,!1,!1),i=Math.log2(t)-hx;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=fd(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){let s=this._boxMesh,o=this._cubeCamera;s.material=i,o.renderTarget=t,o.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),o.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===us||t.mapping===sr?(this._cubemapMaterial===null&&(this._cubemapMaterial=pd()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=dd()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=mx(),this._integrationMaterial=gx());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let o=this._integrationMaterial.uniforms;o.envMap.value=this._sourceTarget.texture,o.sourceLod.value=Math.log2(e/Od);for(let a=0;a<=i;a++){let c=n.lodToRoughness(a,i);if(a>i-fx)o.roughness.value=c,this._renderCube(t,a,this._integrationMaterial);else{let h=c>0?Math.log2(e)+.5*Math.log2(6/(Dd*Math.pow(c,4)))+.5:0;s.roughness.value=c,s.lodBias.value=h,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=_x());let i=this._blurMaterial,s=i.uniforms,o=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=o.texture,this._renderCube(t,0,i),s.envMap.value=t.texture,this._renderCube(o,0,i)}};Ex={[Bc]:"LINEAR_TONE_MAPPING",[kc]:"REINHARD_TONE_MAPPING",[zc]:"CINEON_TONE_MAPPING",[Hc]:"ACES_FILMIC_TONE_MAPPING",[Vc]:"AGX_TONE_MAPPING",[Xc]:"NEUTRAL_TONE_MAPPING",[Gc]:"CUSTOM_TONE_MAPPING"};Fd=new Xe,Ud=new _i(1,1),Bd=new zr(1),kd=new Ir,zd=new pa,Hd=new kr,md=[],gd=[],_d=new Float32Array(16),xd=new Float32Array(9),yd=new Float32Array(4);vh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Yx(e.type)}},Sh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=fy(e.type)}},Mh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let o=0,a=s.length;o!==a;++o){let c=s[o];c.setValue(t,e[c.id],i)}}},xh=/(\w+)(\])?(\[|\.)?/g;cr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let c=t.getActiveUniform(e,a),h=t.getUniformLocation(e,c.name);dy(c,h,this)}let s=[],o=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):o.push(a);s.length>0&&(this.seq=s.concat(o))}setValue(t,e,i,s){let o=this.map[e];o!==void 0&&o.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let o=0,a=e.length;o!==a;++o){let c=e[o],h=i[c.id];h.needsUpdate!==!1&&c.setValue(t,h.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,o=t.length;s!==o;++s){let a=t[s];a.id in e&&i.push(a)}return i}};py=37297,my=0;Md=new jt;yy={[Bc]:"Linear",[kc]:"Reinhard",[zc]:"Cineon",[Hc]:"ACESFilmic",[Vc]:"AgX",[Xc]:"Neutral",[Gc]:"Custom"};yl=new G;Ey=/^[ \t]*#include +<([\w\d./]+)>/gm;wy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;Py={[eo]:"SHADOWMAP_TYPE_PCF",[nr]:"SHADOWMAP_TYPE_VSM"};Ry={[sr]:"ENVMAP_MODE_REFRACTION"};Ny={[Uc]:"ENVMAP_BLENDING_MULTIPLY",[Hf]:"ENVMAP_BLENDING_MIX",[Gf]:"ENVMAP_BLENDING_ADD"};Fy=0,Th=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Eh(t),e.set(t,i)),i}},Eh=class{constructor(t){this.id=Fy++,this.code=t,this.usedTimes=0}};Xy=0;Zy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Jy=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Ky=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],$y=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],Rd=new te,co=new G,yh=new G;nv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,iv=`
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

}`,Ah=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Hr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Zn({vertexShader:nv,fragmentShader:iv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ye(new os(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},wh=class extends Hn{constructor(t,e){super();let i=this,s=null,o=1,a=null,c="local-floor",h=1,f=null,p=null,m=null,g=null,x=null,S=null,M=typeof XRWebGLBinding<"u",y=new Ah,v={},A=e.getContextAttributes(),P=null,E=null,N=[],L=[],b=new Ht,R=null,W=null,z=new Ue;z.viewport=new _e;let V=new Ue;V.viewport=new _e;let K=[z,V],et=new Ca,k=null,tt=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(nt){let wt=N[nt];return wt===void 0&&(wt=new Xs,N[nt]=wt),wt.getTargetRaySpace()},this.getControllerGrip=function(nt){let wt=N[nt];return wt===void 0&&(wt=new Xs,N[nt]=wt),wt.getGripSpace()},this.getHand=function(nt){let wt=N[nt];return wt===void 0&&(wt=new Xs,N[nt]=wt),wt.getHandSpace()};function at(nt){let wt=L.indexOf(nt.inputSource);if(wt===-1)return;let Lt=N[wt];Lt!==void 0&&(Lt.update(nt.inputSource,nt.frame,f||a),Lt.dispatchEvent({type:nt.type,data:nt.inputSource}))}function $(){s.removeEventListener("select",at),s.removeEventListener("selectstart",at),s.removeEventListener("selectend",at),s.removeEventListener("squeeze",at),s.removeEventListener("squeezestart",at),s.removeEventListener("squeezeend",at),s.removeEventListener("end",$),s.removeEventListener("inputsourceschange",mt);for(let nt=0;nt<N.length;nt++){let wt=L[nt];wt!==null&&(L[nt]=null,N[nt].disconnect(wt))}k=null,tt=null,y.reset();for(let nt in v)delete v[nt];if(t.setRenderTarget(P),x=null,g=null,m=null,s=null,E=null,Jt.stop(),i.isPresenting=!1,t.setPixelRatio(R),t.setSize(b.width,b.height,!1),W!==null){let nt=W.camera;nt.fov=W.fov,nt.zoom=W.zoom,nt.updateProjectionMatrix(),W=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(nt){o=nt,i.isPresenting===!0&&Bt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(nt){c=nt,i.isPresenting===!0&&Bt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return f||a},this.setReferenceSpace=function(nt){f=nt},this.getBaseLayer=function(){return g!==null?g:x},this.getBinding=function(){return m===null&&M&&(m=new XRWebGLBinding(s,e)),m},this.getFrame=function(){return S},this.getSession=function(){return s},this.setSession=async function(nt){if(s=nt,s!==null){if(P=t.getRenderTarget(),s.addEventListener("select",at),s.addEventListener("selectstart",at),s.addEventListener("selectend",at),s.addEventListener("squeeze",at),s.addEventListener("squeezestart",at),s.addEventListener("squeezeend",at),s.addEventListener("end",$),s.addEventListener("inputsourceschange",mt),A.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(b),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let Lt=null,Gt=null,Ct=null;A.depth&&(Ct=A.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Lt=A.stencil?Ti:fi,Gt=A.stencil?ds:Gn);let Qt={colorFormat:e.RGBA8,depthFormat:Ct,scaleFactor:o};m=this.getBinding(),g=m.createProjectionLayer(Qt),s.updateRenderState({layers:[g]}),t.setPixelRatio(1),t.setSize(g.textureWidth,g.textureHeight,!1),E=new Tn(g.textureWidth,g.textureHeight,{format:Nn,type:_n,depthTexture:new _i(g.textureWidth,g.textureHeight,Gt,void 0,void 0,void 0,void 0,void 0,void 0,Lt),stencilBuffer:A.stencil,colorSpace:t.outputColorSpace,samples:A.antialias?4:0,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}else{let Lt={antialias:A.antialias,alpha:!0,depth:A.depth,stencil:A.stencil,framebufferScaleFactor:o};x=new XRWebGLLayer(s,e,Lt),s.updateRenderState({baseLayer:x}),t.setPixelRatio(1),t.setSize(x.framebufferWidth,x.framebufferHeight,!1),E=new Tn(x.framebufferWidth,x.framebufferHeight,{format:Nn,type:_n,colorSpace:t.outputColorSpace,stencilBuffer:A.stencil,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1,storeMultisampledDepthBuffer:x.ignoreDepthValues===!1,storeMultisampledStencilBuffer:x.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(h),f=null,a=await s.requestReferenceSpace(c),Jt.setContext(s),Jt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function mt(nt){for(let wt=0;wt<nt.removed.length;wt++){let Lt=nt.removed[wt],Gt=L.indexOf(Lt);Gt>=0&&(L[Gt]=null,N[Gt].disconnect(Lt))}for(let wt=0;wt<nt.added.length;wt++){let Lt=nt.added[wt],Gt=L.indexOf(Lt);if(Gt===-1){for(let Qt=0;Qt<N.length;Qt++)if(Qt>=L.length){L.push(Lt),Gt=Qt;break}else if(L[Qt]===null){L[Qt]=Lt,Gt=Qt;break}if(Gt===-1)break}let Ct=N[Gt];Ct&&Ct.connect(Lt)}}function Q(nt,wt){wt===null?nt.matrixWorld.copy(nt.matrix):nt.matrixWorld.multiplyMatrices(wt.matrixWorld,nt.matrix),nt.matrixWorldInverse.copy(nt.matrixWorld).invert()}this.updateCamera=function(nt){if(s===null)return;let wt=nt.near,Lt=nt.far;y.texture!==null&&(y.depthNear>0&&(wt=y.depthNear),y.depthFar>0&&(Lt=y.depthFar)),et.near=V.near=z.near=wt,et.far=V.far=z.far=Lt,(k!==et.near||tt!==et.far)&&(s.updateRenderState({depthNear:et.near,depthFar:et.far}),k=et.near,tt=et.far),et.layers.mask=nt.layers.mask|6,z.layers.mask=et.layers.mask&-5,V.layers.mask=et.layers.mask&-3;let Gt=nt.parent,Ct=et.cameras;Q(et,Gt);for(let Qt=0;Qt<Ct.length;Qt++)Q(Ct[Qt],Gt);et.projectionMatrix.copy(z.projectionMatrix),et.projectionMatrixInverse.copy(z.projectionMatrixInverse),W===null&&nt.isPerspectiveCamera&&(W={camera:nt,fov:nt.fov,zoom:nt.zoom}),ct(nt,et,Gt)};function ct(nt,wt,Lt){Lt===null?nt.matrix.copy(wt.matrixWorld):(nt.matrix.copy(Lt.matrixWorld),nt.matrix.invert(),nt.matrix.multiply(wt.matrixWorld)),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.updateMatrixWorld(!0),nt.projectionMatrix.copy(wt.projectionMatrix),nt.projectionMatrixInverse.copy(wt.projectionMatrixInverse),nt.isPerspectiveCamera&&(nt.fov=es*2*Math.atan(1/nt.projectionMatrix.elements[5]),nt.zoom=1)}this.getCamera=function(){return et},this.getFoveation=function(){if(!(g===null&&x===null))return h},this.setFoveation=function(nt){h=nt,g!==null&&(g.fixedFoveation=nt),x!==null&&x.fixedFoveation!==void 0&&(x.fixedFoveation=nt)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(et)},this.getCameraTexture=function(nt){return v[nt]};let dt=null;function Ot(nt,wt){if(p=wt.getViewerPose(f||a),S=wt,p!==null){let Lt=p.views;x!==null&&(t.setRenderTargetFramebuffer(E,x.framebuffer),t.setRenderTarget(E));let Gt=!1;Lt.length!==et.cameras.length&&(et.cameras.length=0,Gt=!0);for(let kt=0;kt<Lt.length;kt++){let ue=Lt[kt],ge=null;if(x!==null)ge=x.getViewport(ue);else{let Oe=m.getViewSubImage(g,ue);ge=Oe.viewport,kt===0&&(t.setRenderTargetTextures(E,Oe.colorTexture,Oe.depthStencilTexture),t.setRenderTarget(E))}let ae=K[kt];ae===void 0&&(ae=new Ue,ae.layers.enable(kt),ae.viewport=new _e,K[kt]=ae),ae.matrix.fromArray(ue.transform.matrix),ae.matrix.decompose(ae.position,ae.quaternion,ae.scale),ae.projectionMatrix.fromArray(ue.projectionMatrix),ae.projectionMatrixInverse.copy(ae.projectionMatrix).invert(),ae.viewport.set(ge.x,ge.y,ge.width,ge.height),kt===0&&(et.matrix.copy(ae.matrix),et.matrix.decompose(et.position,et.quaternion,et.scale)),Gt===!0&&et.cameras.push(ae)}let Ct=s.enabledFeatures;if(Ct&&Ct.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){m=i.getBinding();let kt=m.getDepthInformation(Lt[0]);kt&&kt.isValid&&kt.texture&&y.init(kt,s.renderState)}if(Ct&&Ct.includes("camera-access")&&M){t.state.unbindTexture(),m=i.getBinding();for(let kt=0;kt<Lt.length;kt++){let ue=Lt[kt].camera;if(ue){let ge=v[ue];ge||(ge=new Hr,v[ue]=ge);let ae=m.getCameraImage(ue);ge.sourceTexture=ae}}}}for(let Lt=0;Lt<N.length;Lt++){let Gt=L[Lt],Ct=N[Lt];Gt!==null&&Ct!==void 0&&Ct.update(Gt,wt,f||a)}dt&&dt(nt,wt),wt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:wt}),S=null}let Jt=new Ld;Jt.setAnimationLoop(Ot),this.setAnimationLoop=function(nt){dt=nt},this.dispose=function(){}}},sv=new te,Gd=new jt;Gd.set(-1,0,0,0,1,0,0,0,1);av=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ti=null;Sl=class{constructor(t={}){let{canvas:e=Qf(),context:i=null,depth:s=!0,stencil:o=!1,alpha:a=!1,antialias:c=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:f=!1,powerPreference:p="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:g=!1,outputBufferType:x=_n}=t;this.isWebGLRenderer=!0;let S;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");S=i.getContextAttributes().alpha}else S=a;let M=x,y=new Set([ka,Ba,Ua]),v=new Set([_n,Gn,or,ds,Da,Oa]),A=new Uint32Array(4),P=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[]},N=null,L=null,b=[],R=[],W=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=jn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let z=this,V=!1,K=null,et=null,k=null,tt=null;this._outputColorSpace=Fe;let at=0,$=0,mt=null,Q=-1,ct=null,dt=new _e,Ot=new _e,Jt=null,nt=new Xt(0),wt=0,Lt=e.width,Gt=e.height,Ct=1,Qt=null,we=null,kt=new _e(0,0,Lt,Gt),ue=new _e(0,0,Lt,Gt),ge=!1,ae=new Ui,Oe=new ma,Ce=!1,Ke=!1,Me=new te,An=new G,Le=new _e,ln={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},cn=!1;function hn(){return mt===null?Ct:1}let H=i;function un(I,B){return e.getContext(I,B)}let ve,Se,Et,Pe,Vt,qt,D,w,q,pt,lt,xt,Mt,it,st,vt,U,ot,j,St,_t,yt,Ut;try{let I={alpha:!0,depth:s,stencil:o,antialias:c,premultipliedAlpha:h,preserveDrawingBuffer:f,powerPreference:p,failIfMajorPerformanceCaveat:m};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",zt,!1),e.addEventListener("webglcontextrestored",ee,!1),e.addEventListener("webglcontextcreationerror",At,!1),H===null){let B="webgl2";if(H=un(B,I),H===null)throw un(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ne()}catch(I){throw e.removeEventListener("webglcontextlost",zt,!1),e.removeEventListener("webglcontextrestored",ee,!1),e.removeEventListener("webglcontextcreationerror",At,!1),Zt("WebGLRenderer: "+I.message),I}function ne(){ve=new yx(H),ve.init(),_t=new ev(H,ve),Se=new lx(H,ve,t,_t),Et=new Qy(H,ve),Se.reversedDepthBuffer&&g&&Et.buffers.depth.setReversed(!0),et=H.createFramebuffer(),k=H.createFramebuffer(),tt=H.createFramebuffer(),Pe=new Mx(H),Vt=new ky,qt=new tv(H,ve,Et,Vt,Se,_t,Pe),D=new xx(z),w=new Tg(H),yt=new ox(H,w),q=new vx(H,w,Pe,yt),pt=new Tx(H,q,w,yt,Pe),ot=new bx(H,Se,qt),st=new cx(Vt),lt=new By(z,D,ve,Se,yt,st),xt=new rv(z,Vt),Mt=new Hy,it=new qy(ve),U=new rx(z,D,Et,pt,S,h),vt=new jy(z,pt,Se),Ut=new ov(H,Pe,Se,Et),j=new ax(H,ve,Pe),St=new Sx(H,ve,Pe),Pe.programs=lt.programs,z.capabilities=Se,z.extensions=ve,z.properties=Vt,z.renderLists=Mt,z.shadowMap=vt,z.state=Et,z.info=Pe}M!==_n&&(W=new Ax(M,e.width,e.height,c,s,o));let gt=new wh(z,H);this.xr=gt,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let I=ve.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=ve.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return Ct},this.setPixelRatio=function(I){I!==void 0&&(Ct=I,this.setSize(Lt,Gt,!1))},this.getSize=function(I){return I.set(Lt,Gt)},this.setSize=function(I,B,J=!0){if(gt.isPresenting){Bt("WebGLRenderer: Can't change size while VR device is presenting.");return}Lt=I,Gt=B,e.width=Math.floor(I*Ct),e.height=Math.floor(B*Ct),J===!0&&(e.style.width=I+"px",e.style.height=B+"px"),W!==null&&W.setSize(e.width,e.height),this.setViewport(0,0,I,B)},this.getDrawingBufferSize=function(I){return I.set(Lt*Ct,Gt*Ct).floor()},this.setDrawingBufferSize=function(I,B,J){Lt=I,Gt=B,Ct=J,e.width=Math.floor(I*J),e.height=Math.floor(B*J),this.setViewport(0,0,I,B)},this.setEffects=function(I){if(M===_n){Zt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(I){for(let B=0;B<I.length;B++)if(I[B].isOutputPass===!0){Bt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}W.setEffects(I||[])},this.getCurrentViewport=function(I){return I.copy(dt)},this.getViewport=function(I){return I.copy(kt)},this.setViewport=function(I,B,J,Y){I.isVector4?kt.set(I.x,I.y,I.z,I.w):kt.set(I,B,J,Y),Et.viewport(dt.copy(kt).multiplyScalar(hn()).round())},this.getScissor=function(I){return I.copy(ue)},this.setScissor=function(I,B,J,Y){I.isVector4?ue.set(I.x,I.y,I.z,I.w):ue.set(I,B,J,Y),Et.scissor(Ot.copy(ue).multiplyScalar(hn()).round())},this.getScissorTest=function(){return ge},this.setScissorTest=function(I){Et.setScissorTest(ge=I)},this.setOpaqueSort=function(I){Qt=I},this.setTransparentSort=function(I){we=I},this.getClearColor=function(I){return I.copy(U.getClearColor())},this.setClearColor=function(){U.setClearColor(...arguments)},this.getClearAlpha=function(){return U.getClearAlpha()},this.setClearAlpha=function(){U.setClearAlpha(...arguments)},this.clear=function(I=!0,B=!0,J=!0){let Y=0;if(I){let X=!1;if(mt!==null){let Tt=mt.texture.format;X=y.has(Tt)}if(X){let Tt=mt.texture.type,Rt=v.has(Tt),bt=U.getClearColor(),ht=U.getClearAlpha(),Dt=bt.r,Kt=bt.g,le=bt.b;Rt?(A[0]=Dt,A[1]=Kt,A[2]=le,A[3]=ht,H.clearBufferuiv(H.COLOR,0,A)):(P[0]=Dt,P[1]=Kt,P[2]=le,P[3]=ht,H.clearBufferiv(H.COLOR,0,P))}else Y|=H.COLOR_BUFFER_BIT}B&&(Y|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(Y|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&H.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(I){I.setRenderer(this),K=I},this.dispose=function(){e.removeEventListener("webglcontextlost",zt,!1),e.removeEventListener("webglcontextrestored",ee,!1),e.removeEventListener("webglcontextcreationerror",At,!1),U.dispose(),Mt.dispose(),it.dispose(),qt.dispose(),Vt.dispose(),D.dispose(),pt.dispose(),q.dispose(),yt.dispose(),Ut.dispose(),lt.dispose(),gt.dispose(),gt.removeEventListener("sessionstart",To),gt.removeEventListener("sessionend",Eo),ii.stop()};function zt(I){I.preventDefault(),Pr("WebGLRenderer: Context Lost."),V=!0}function ee(){Pr("WebGLRenderer: Context Restored."),V=!1;let I=Pe.autoReset,B=vt.enabled,J=vt.autoUpdate,Y=vt.needsUpdate,X=vt.type;ne(),Pe.autoReset=I,vt.enabled=B,vt.autoUpdate=J,vt.needsUpdate=Y,vt.type=X}function At(I){Zt("WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function fe(I){let B=I.target;B.removeEventListener("dispose",fe),Ne(B)}function Ne(I){Wn(I),Vt.remove(I)}function Wn(I){let B=Vt.get(I).programs;B!==void 0&&(B.forEach(function(J){lt.releaseProgram(J)}),I.isShaderMaterial&&lt.releaseShaderCache(I))}this.renderBufferDirect=function(I,B,J,Y,X,Tt){B===null&&(B=ln);let Rt=X.isMesh&&X.matrixWorld.determinantAffine()<0,bt=Vl(I,B,J,Y,X);Et.setMaterial(Y,Rt);let ht=J.index,Dt=1;if(Y.wireframe===!0){if(ht=q.getWireframeAttribute(J),ht===void 0)return;Dt=2}let Kt=J.drawRange,le=J.attributes.position,Nt=Kt.start*Dt,ce=(Kt.start+Kt.count)*Dt;Tt!==null&&(Nt=Math.max(Nt,Tt.start*Dt),ce=Math.min(ce,(Tt.start+Tt.count)*Dt)),ht!==null?(Nt=Math.max(Nt,0),ce=Math.min(ce,ht.count)):le!=null&&(Nt=Math.max(Nt,0),ce=Math.min(ce,le.count));let r=ce-Nt;if(r<0||r===1/0)return;yt.setup(X,Y,bt,J,ht);let l,u=j;if(ht!==null&&(l=w.get(ht),u=St,u.setIndex(l)),X.isMesh)Y.wireframe===!0?(Et.setLineWidth(Y.wireframeLinewidth*hn()),u.setMode(H.LINES)):u.setMode(H.TRIANGLES);else if(X.isLine){let d=Y.linewidth;d===void 0&&(d=1),Et.setLineWidth(d*hn()),X.isLineSegments?u.setMode(H.LINES):X.isLineLoop?u.setMode(H.LINE_LOOP):u.setMode(H.LINE_STRIP)}else X.isPoints?u.setMode(H.POINTS):X.isSprite&&u.setMode(H.TRIANGLES);if(X.isBatchedMesh)if(ve.get("WEBGL_multi_draw"))u.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let d=X._multiDrawStarts,_=X._multiDrawCounts,T=X._multiDrawCount,C=ht?w.get(ht).bytesPerElement:1,F=Vt.get(Y).currentProgram.getUniforms();for(let O=0;O<T;O++)F.setValue(H,"_gl_DrawID",O),u.render(d[O]/C,_[O])}else if(X.isInstancedMesh)u.renderInstances(Nt,r,X.count);else if(J.isInstancedBufferGeometry){let d=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,_=Math.min(J.instanceCount,d);u.renderInstances(Nt,r,_)}else u.render(Nt,r)};function bo(I,B,J,Y){K!==null&&I.isNodeMaterial&&K.setObject(Y,I),Ce===!0&&st.setState(I,J,!1),I.transparent===!0&&I.side===Rn&&I.forceSinglePass===!1?(I.side=an,I.needsUpdate=!0,qi(I,B,Y),I.side=$n,I.needsUpdate=!0,qi(I,B,Y),I.side=Rn):qi(I,B,Y)}this.compile=function(I,B,J=null){J===null&&(J=I),K!==null&&K.renderStart(I,B,J),L=it.get(J),L.init(B),R.push(L),J.traverseVisible(function(X){X.isLight&&X.layers.test(B.layers)&&(L.pushLight(X),X.castShadow&&L.pushShadow(X))}),I!==J&&I.traverseVisible(function(X){X.isLight&&X.layers.test(B.layers)&&(L.pushLight(X),X.castShadow&&L.pushShadow(X))}),L.setupLights(),K!==null&&K.updateLights(L.state.lightsArray),Ke=this.localClippingEnabled,Ce=st.init(this.clippingPlanes,Ke),Ce===!0&&st.setGlobalState(this.clippingPlanes,B),K!==null&&vt.render(L.state.shadowsArray,J,B);let Y=new Set;return I.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let Tt=X.material;if(Tt)if(Array.isArray(Tt))for(let Rt=0;Rt<Tt.length;Rt++){let bt=Tt[Rt];bo(bt,J,B,X),Y.add(bt)}else bo(Tt,J,B,X),Y.add(Tt)}),L=R.pop(),K!==null&&K.renderEnd(),Y},this.compileAsync=function(I,B,J=null){let Y=this.compile(I,B,J);return new Promise(X=>{function Tt(){if(Y.forEach(function(Rt){let ht=Vt.get(Rt).currentProgram;(ht===void 0||ht.isReady())&&Y.delete(Rt)}),Y.size===0){X(I);return}setTimeout(Tt,10)}ve.get("KHR_parallel_shader_compile")!==null?Tt():setTimeout(Tt,10)})};let dr=null;function Hl(I){dr&&dr(I)}function To(){ii.stop()}function Eo(){ii.start()}let ii=new Ld;ii.setAnimationLoop(Hl),typeof self<"u"&&ii.setContext(self),this.setAnimationLoop=function(I){dr=I,gt.setAnimationLoop(I),I===null?ii.stop():ii.start()},gt.addEventListener("sessionstart",To),gt.addEventListener("sessionend",Eo),this.render=function(I,B){if(B!==void 0&&B.isCamera!==!0){Zt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(V===!0)return;K!==null&&K.renderStart(I,B);let J=gt.enabled===!0&&gt.isPresenting===!0,Y=W!==null&&(mt===null||J)&&W.begin(z,mt);if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),gt.enabled===!0&&gt.isPresenting===!0&&(W===null||W.isCompositing()===!1)&&(gt.cameraAutoUpdate===!0&&gt.updateCamera(B),B=gt.getCamera()),I.isScene===!0&&I.onBeforeRender(z,I,B,mt),L=it.get(I,R.length),L.init(B),L.state.textureUnits=qt.getTextureUnits(),R.push(L),Me.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?Oe.setFromArrayCamera(B):ae.setFromProjectionMatrix(Me,Pn,B.reversedDepth),Ke=this.localClippingEnabled,Ce=st.init(this.clippingPlanes,Ke),N=Mt.get(I,b.length),N.init(),b.push(N),this.info.render.frame++,gt.enabled===!0&&gt.isPresenting===!0){let Rt=z.xr.getDepthSensingMesh();Rt!==null&&pr(Rt,B,-1/0,z.sortObjects)}pr(I,B,0,z.sortObjects),N.finish(),K!==null&&K.updateLights(L.state.lightsArray),z.sortObjects===!0&&N.sort(Qt,we),cn=gt.enabled===!1||gt.isPresenting===!1||gt.hasDepthSensing()===!1,cn&&U.addToRenderList(N,I),this.info.autoReset===!0&&this.info.reset(),Ce===!0&&st.beginShadows();let X=L.state.shadowsArray;if(vt.render(X,I,B),Ce===!0&&st.endShadows(),(Y&&W.hasRenderPass())===!1){let Rt=N.opaque,bt=N.transmissive;if(L.setupLights(),B.isArrayCamera){let ht=B.cameras;if(bt.length>0)for(let Dt=0,Kt=ht.length;Dt<Kt;Dt++){let le=ht[Dt];mr(Rt,bt,I,le)}cn&&U.render(I);for(let Dt=0,Kt=ht.length;Dt<Kt;Dt++){let le=ht[Dt];Ci(N,I,le,le.viewport)}}else bt.length>0&&mr(Rt,bt,I,B),cn&&U.render(I),Ci(N,I,B)}mt!==null&&$===0&&(qt.updateMultisampleRenderTarget(mt),qt.updateRenderTargetMipmap(mt)),Y&&W.end(z),I.isScene===!0&&I.onAfterRender(z,I,B),yt.resetDefaultState(),Q=-1,ct=null,R.pop(),R.length>0?(L=R[R.length-1],qt.setTextureUnits(L.state.textureUnits),Ce===!0&&st.setGlobalState(z.clippingPlanes,L.state.camera)):L=null,b.pop(),b.length>0?N=b[b.length-1]:N=null,K!==null&&K.renderEnd()};function pr(I,B,J,Y){if(I.visible===!1)return;if(I.layers.test(B.layers)){if(I.isGroup)J=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(B);else if(I.isLight)L.pushLight(I),I.castShadow&&L.pushShadow(I);else if(I.isSprite){let Rt=B.isArrayCamera?Oe:ae;if(!I.frustumCulled||I.intersectsFrustum(Rt)){Y&&Le.setFromMatrixPosition(I.matrixWorld).applyMatrix4(Me);let bt=pt.update(I),ht=I.material;ht.visible&&N.push(I,bt,ht,J,Le.z,null,B)}}else if(I.isMesh||I.isLine||I.isPoints){let Rt=B.isArrayCamera?Oe:ae;if(!I.frustumCulled||I.intersectsFrustum(Rt)){let bt=pt.update(I),ht=I.material;if(Y&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),Le.copy(I.boundingSphere.center)):(bt.boundingSphere===null&&bt.computeBoundingSphere(),Le.copy(bt.boundingSphere.center)),Le.applyMatrix4(I.matrixWorld).applyMatrix4(Me)),Array.isArray(ht)){let Dt=bt.groups;for(let Kt=0,le=Dt.length;Kt<le;Kt++){let Nt=Dt[Kt],ce=ht[Nt.materialIndex];ce&&ce.visible&&N.push(I,bt,ce,J,Le.z,Nt,B)}}else ht.visible&&N.push(I,bt,ht,J,Le.z,null,B)}}}let Tt=I.children;for(let Rt=0,bt=Tt.length;Rt<bt;Rt++)pr(Tt[Rt],B,J,Y)}function Ci(I,B,J,Y){let{opaque:X,transmissive:Tt,transparent:Rt}=I;L.setupLightsView(J),Ce===!0&&st.setGlobalState(z.clippingPlanes,J),Y&&Et.viewport(dt.copy(Y)),X.length>0&&vs(X,B,J),Tt.length>0&&vs(Tt,B,J),Rt.length>0&&vs(Rt,B,J),Et.buffers.depth.setTest(!0),Et.buffers.depth.setMask(!0),Et.buffers.color.setMask(!0),Et.setPolygonOffset(!1)}function mr(I,B,J,Y){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(L.state.transmissionRenderTarget[Y.id]===void 0){let Nt=ve.has("EXT_color_buffer_half_float")||ve.has("EXT_color_buffer_float");L.state.transmissionRenderTarget[Y.id]=new Tn(1,1,{generateMipmaps:!0,type:Nt?Vn:_n,minFilter:Ln,samples:Math.max(4,Se.samples),stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:se.workingColorSpace})}let Tt=L.state.transmissionRenderTarget[Y.id],Rt=Y.viewport||dt;Tt.setSize(Rt.z*z.transmissionResolutionScale,Rt.w*z.transmissionResolutionScale);let bt=z.getRenderTarget(),ht=z.getActiveCubeFace(),Dt=z.getActiveMipmapLevel();z.setRenderTarget(Tt),z.getClearColor(nt),wt=z.getClearAlpha(),wt<1&&z.setClearColor(16777215,.5),z.clear(),cn&&U.render(J);let Kt=z.toneMapping;z.toneMapping=jn;let le=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),L.setupLightsView(Y),Ce===!0&&st.setGlobalState(z.clippingPlanes,Y),vs(I,J,Y),qt.updateMultisampleRenderTarget(Tt),qt.updateRenderTargetMipmap(Tt),ve.has("WEBGL_multisampled_render_to_texture")===!1){let Nt=!1;for(let ce=0,r=B.length;ce<r;ce++){let l=B[ce],{object:u,geometry:d,material:_,group:T}=l;if(_.side===Rn&&u.layers.test(Y.layers)){let C=_.side;_.side=an,_.needsUpdate=!0,Ao(u,J,Y,d,_,T),_.side=C,_.needsUpdate=!0,Nt=!0}}Nt===!0&&(qt.updateMultisampleRenderTarget(Tt),qt.updateRenderTargetMipmap(Tt))}z.setRenderTarget(bt,ht,Dt),z.setClearColor(nt,wt),le!==void 0&&(Y.viewport=le),z.toneMapping=Kt}function vs(I,B,J){let Y=B.isScene===!0?B.overrideMaterial:null;for(let X=0,Tt=I.length;X<Tt;X++){let Rt=I[X],{object:bt,geometry:ht,group:Dt}=Rt,Kt=Rt.material;Kt.allowOverride===!0&&Y!==null&&(Kt=Y),bt.layers.test(J.layers)&&Ao(bt,B,J,ht,Kt,Dt)}}function Ao(I,B,J,Y,X,Tt){K!==null&&X.isNodeMaterial&&K.setObject(I,X),I.onBeforeRender(z,B,J,Y,X,Tt),I.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),X.onBeforeRender(z,B,J,Y,I,Tt),X.transparent===!0&&X.side===Rn&&X.forceSinglePass===!1?(X.side=an,X.needsUpdate=!0,z.renderBufferDirect(J,B,Y,X,I,Tt),X.side=$n,X.needsUpdate=!0,z.renderBufferDirect(J,B,Y,X,I,Tt),X.side=Rn):z.renderBufferDirect(J,B,Y,X,I,Tt),I.onAfterRender(z,B,J,Y,X,Tt)}function wo(I){let B=0;for(let J of I)J.texture!==null&&B++;return B}function qi(I,B,J){B.isScene!==!0&&(B=ln);let Y=Vt.get(I),X=L.state.lights,Tt=L.state.shadowsArray,Rt=X.state.version,bt=lt.getParameters(I,X.state,Tt,B,J,L.state.lightProbeGridArray),ht=lt.getProgramCacheKey(bt),Dt=Y.programs;Y.environment=I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial?B.environment:null,Y.fog=B.fog;let Kt=I.isMeshStandardMaterial||I.isMeshLambertMaterial&&!I.envMap||I.isMeshPhongMaterial&&!I.envMap;Y.envMap=D.get(I.envMap||Y.environment,Kt),Y.envMapRotation=Y.environment!==null&&I.envMap===null?B.environmentRotation:I.envMapRotation,Dt===void 0&&(I.addEventListener("dispose",fe),Dt=new Map,Y.programs=Dt,Y.programVariants=new Map);let le=Dt.get(ht);if(le!==void 0){if(Y.currentProgram===le&&Y.lightsStateVersion===Rt)return Co(I,bt),le}else bt.uniforms=lt.getUniforms(I),K!==null&&I.isNodeMaterial&&K.build(I,J,bt),I.onBeforeCompile(bt,z),le=lt.acquireProgram(bt,ht),Dt.set(ht,le),Y.uniforms=bt.uniforms;let Nt=Y.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(Nt.clippingPlanes=st.uniform),Co(I,bt),Y.needsLights=Wl(I),Y.lightsStateVersion=Rt,Y.needsLights&&(Nt.ambientLightColor.value=X.state.ambient,Nt.lightProbe.value=X.state.probe,Nt.sunLights.value=X.state.sun,Nt.sunLightShadows.value=X.state.sunShadow,Nt.directionalLights.value=X.state.directional,Nt.directionalLightShadows.value=X.state.directionalShadow,Nt.spotLights.value=X.state.spot,Nt.spotLightShadows.value=X.state.spotShadow,Nt.rectAreaLights.value=X.state.rectArea,Nt.ltc_1.value=X.state.rectAreaLTC1,Nt.ltc_2.value=X.state.rectAreaLTC2,Nt.pointLights.value=X.state.point,Nt.pointLightShadows.value=X.state.pointShadow,Nt.hemisphereLights.value=X.state.hemi,Nt.sunShadowMatrix.value=X.state.sunShadowMatrix,Nt.sunShadowCascade.value=X.state.sunShadowCascade,Nt.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Nt.spotLightMatrix.value=X.state.spotLightMatrix,Nt.spotLightMap.value=X.state.spotLightMap,Nt.pointShadowMatrix.value=X.state.pointShadowMatrix),Y.numLightProbeGrids=wo(L.state.lightProbeGridArray),Y.currentProgram=le,Y.uniformsList=null,le}function Gl(I,B,J,Y,X){let Tt=Vt.get(I),Rt=Tt.currentProgram.id+","+Y+","+X,bt=Tt.programVariants.get(Rt);return bt===void 0?(bt=qi(I,B,J),Tt.programVariants.set(Rt,bt)):(Tt.currentProgram=bt,Tt.uniformsList=null,Tt.outputColorSpace=Y,Tt.toneMapping=X),bt}function si(I){if(I.uniformsList===null){let B=I.currentProgram.getUniforms();I.uniformsList=cr.seqWithValue(B.seq,I.uniforms)}return I.uniformsList}function Co(I,B){let J=Vt.get(I);J.outputColorSpace=B.outputColorSpace,J.batching=B.batching,J.batchingColor=B.batchingColor,J.instancing=B.instancing,J.instancingColor=B.instancingColor,J.instancingMorph=B.instancingMorph,J.skinning=B.skinning,J.morphTargets=B.morphTargets,J.morphNormals=B.morphNormals,J.morphColors=B.morphColors,J.morphTargetsCount=B.morphTargetsCount,J.numClippingPlanes=B.numClippingPlanes,J.numIntersection=B.numClipIntersection,J.vertexAlphas=B.vertexAlphas,J.vertexTangents=B.vertexTangents,J.toneMapping=B.toneMapping}function Vl(I,B,J,Y,X){B.isScene!==!0&&(B=ln),qt.resetTextureUnits();let Tt=B.fog,Rt=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?B.environment:null,bt=mt===null?z.outputColorSpace:mt.isXRRenderTarget===!0?mt.texture.colorSpace:se.workingColorSpace,ht=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,Dt=D.get(Y.envMap||Rt,ht),Kt=Y.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,le=!!J.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Nt=!!J.morphAttributes.position,ce=!!J.morphAttributes.normal,r=!!J.morphAttributes.color,l=jn;Y.toneMapped&&(mt===null||mt.isXRRenderTarget===!0)&&(l=z.toneMapping);let u=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,d=u!==void 0?u.length:0,_=Vt.get(Y),T=L.state.lights;if(Ce===!0&&(Ke===!0||I!==ct)){let Ft=I===ct&&Y.id===Q;st.setState(Y,I,Ft)}let C=!1,F=!1;Y.version===_.__version?_.needsLights&&_.lightsStateVersion!==T.state.version||X.isBatchedMesh&&_.batching===!1||!X.isBatchedMesh&&_.batching===!0||X.isBatchedMesh&&_.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&_.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&_.instancing===!1||!X.isInstancedMesh&&_.instancing===!0||X.isSkinnedMesh&&_.skinning===!1||!X.isSkinnedMesh&&_.skinning===!0||X.isInstancedMesh&&_.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&_.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&_.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&_.instancingMorph===!1&&X.morphTexture!==null||_.envMap!==Dt||Y.fog===!0&&_.fog!==Tt||_.numClippingPlanes!==void 0&&(_.numClippingPlanes!==st.numPlanes||_.numIntersection!==st.numIntersection)||_.vertexAlphas!==Kt||_.vertexTangents!==le||_.morphTargets!==Nt||_.morphNormals!==ce||_.morphColors!==r||_.morphTargetsCount!==d||_.numLightProbeGrids!==wo(L.state.lightProbeGridArray)?C=!0:(_.outputColorSpace!==bt||_.toneMapping!==l)&&(F=!0):(C=!0,_.__version=Y.version);let O=_.currentProgram;(C===!0||F===!0)&&(O=F===!0?Gl(Y,B,X,bt,l):qi(Y,B,X),K&&Y.isNodeMaterial&&K.onUpdateProgram(Y,O,_));let Z=!1,ft=!1,rt=!1,ut=O.getUniforms(),It=_.uniforms;if(Et.useProgram(O.program)&&(Z=!0,ft=!0,rt=!0),Y.id!==Q&&(Q=Y.id,ft=!0),Z||ct!==I){Et.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),ut.setValue(H,"projectionMatrix",I.projectionMatrix),ut.setValue(H,"viewMatrix",I.matrixWorldInverse);let $t=ut.map.cameraPosition;$t!==void 0&&$t.setValue(H,An.setFromMatrixPosition(I.matrixWorld)),Se.logarithmicDepthBuffer&&ut.setValue(H,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&ut.setValue(H,"isOrthographic",I.isOrthographicCamera===!0),ct!==I&&(ct=I,ft=!0,rt=!0)}if(_.needsLights&&(T.state.sunShadowMap.length>0&&ut.setValue(H,"sunShadowMap",T.state.sunShadowMap,qt),T.state.directionalShadowMap.length>0&&ut.setValue(H,"directionalShadowMap",T.state.directionalShadowMap,qt),T.state.spotShadowMap.length>0&&ut.setValue(H,"spotShadowMap",T.state.spotShadowMap,qt),T.state.pointShadowMap.length>0&&ut.setValue(H,"pointShadowMap",T.state.pointShadowMap,qt)),X.isSkinnedMesh){ut.setOptional(H,X,"bindMatrix"),ut.setOptional(H,X,"bindMatrixInverse");let Ft=X.skeleton;Ft&&(Ft.boneTexture===null&&Ft.computeBoneTexture(),ut.setValue(H,"boneTexture",Ft.boneTexture,qt))}X.isBatchedMesh&&(ut.setOptional(H,X,"batchingTexture"),ut.setValue(H,"batchingTexture",X._matricesTexture,qt),ut.setOptional(H,X,"batchingIdTexture"),ut.setValue(H,"batchingIdTexture",X._indirectTexture,qt),ut.setOptional(H,X,"batchingColorTexture"),X._colorsTexture!==null&&ut.setValue(H,"batchingColorTexture",X._colorsTexture,qt));let Wt=J.morphAttributes;if((Wt.position!==void 0||Wt.normal!==void 0||Wt.color!==void 0)&&ot.update(X,J,O),(ft||_.receiveShadow!==X.receiveShadow)&&(_.receiveShadow=X.receiveShadow,ut.setValue(H,"receiveShadow",X.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&B.environment!==null&&(It.envMapIntensity.value=B.environmentIntensity),It.dfgLUT!==void 0&&(It.dfgLUT.value=lv()),ft){if(ut.setValue(H,"toneMappingExposure",z.toneMappingExposure),_.needsLights&&Xl(It,rt),Tt&&Y.fog===!0&&xt.refreshFogUniforms(It,Tt),xt.refreshMaterialUniforms(It,Y,Ct,Gt,L.state.transmissionRenderTarget[I.id]),_.needsLights&&_.numLightProbeGrids>0){let Ft=E,$t=0;for(let be of L.state.lightProbeGridArray)be.texture!==null&&(Ft.textures[$t]=be.texture,Ft.min[$t]=be.boundingBox.min,Ft.max[$t]=be.boundingBox.max,Ft.resolution[$t]=be.resolution,$t++);for(let be in Ft)Ft[be].length=$t;It.probesSH.value=Ft.textures,It.probesMin.value=Ft.min,It.probesMax.value=Ft.max,It.probesResolution.value=Ft.resolution}cr.upload(H,si(_),It,qt)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(cr.upload(H,si(_),It,qt),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&ut.setValue(H,"center",X.center),ut.setValue(H,"modelViewMatrix",X.modelViewMatrix),ut.setValue(H,"normalMatrix",X.normalMatrix),ut.setValue(H,"modelMatrix",X.matrixWorld),Y.uniformsGroups!==void 0){let Ft=Y.uniformsGroups;for(let $t=0,be=Ft.length;$t<be;$t++){let vn=Ft[$t];Ut.update(vn,O),Ut.bind(vn,O)}}return O}function Xl(I,B){I.ambientLightColor.needsUpdate=B,I.lightProbe.needsUpdate=B,I.sunLights.needsUpdate=B,I.sunLightShadows.needsUpdate=B,I.directionalLights.needsUpdate=B,I.directionalLightShadows.needsUpdate=B,I.pointLights.needsUpdate=B,I.pointLightShadows.needsUpdate=B,I.spotLights.needsUpdate=B,I.spotLightShadows.needsUpdate=B,I.rectAreaLights.needsUpdate=B,I.hemisphereLights.needsUpdate=B}function Wl(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return at},this.getActiveMipmapLevel=function(){return $},this.getRenderTarget=function(){return mt},this.setRenderTargetTextures=function(I,B,J){let Y=Vt.get(I);Y.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),Vt.get(I.texture).__webglTexture=B,Vt.get(I.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:J,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,B){let J=Vt.get(I);J.__webglFramebuffer=B,J.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(I,B=0,J=0){mt=I,at=B,$=J;let Y=null,X=!1,Tt=!1;if(I){let bt=Vt.get(I);if(bt.__useDefaultFramebuffer!==void 0){Et.bindFramebuffer(H.FRAMEBUFFER,bt.__webglFramebuffer),dt.copy(I.viewport),Ot.copy(I.scissor),Jt=I.scissorTest,Et.viewport(dt),Et.scissor(Ot),Et.setScissorTest(Jt),Q=-1;return}else if(bt.__webglFramebuffer===void 0)qt.setupRenderTarget(I);else if(bt.__hasExternalTextures)qt.rebindTextures(I,Vt.get(I.texture).__webglTexture,Vt.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let Kt=I.depthTexture;if(bt.__boundDepthTexture!==Kt){if(Kt!==null&&Vt.has(Kt)&&(I.width!==Kt.image.width||I.height!==Kt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");qt.setupDepthRenderbuffer(I)}}let ht=I.texture;(ht.isData3DTexture||ht.isDataArrayTexture||ht.isCompressedArrayTexture)&&(Tt=!0);let Dt=Vt.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(Dt[B])?Y=Dt[B][J]:Y=Dt[B],X=!0):I.samples>0&&qt.useMultisampledRTT(I)===!1?Y=Vt.get(I).__webglMultisampledFramebuffer:Array.isArray(Dt)?Y=Dt[J]:Y=Dt,dt.copy(I.viewport),Ot.copy(I.scissor),Jt=I.scissorTest}else dt.copy(kt).multiplyScalar(Ct).floor(),Ot.copy(ue).multiplyScalar(Ct).floor(),Jt=ge;if(J!==0&&(Y=et),Et.bindFramebuffer(H.FRAMEBUFFER,Y)&&Et.drawBuffers(I,Y),Et.viewport(dt),Et.scissor(Ot),Et.setScissorTest(Jt),X){let bt=Vt.get(I.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+B,bt.__webglTexture,J)}else if(Tt){let bt=B;for(let ht=0;ht<I.textures.length;ht++){let Dt=Vt.get(I.textures[ht]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+ht,Dt.__webglTexture,J,bt)}}else if(I!==null&&J!==0){let bt=Vt.get(I.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,bt.__webglTexture,J)}Q=-1};function Po(I){let B=Vt.get(I);return(B.__readFormat!==I.format||B.__readType!==I.type)&&(B.__readFormat=I.format,B.__readType=I.type,B.__formatReadable=Se.textureFormatReadable(I.format),B.__typeReadable=Se.textureTypeReadable(I.type)),B}this.readRenderTargetPixels=function(I,B,J,Y,X,Tt,Rt,bt=0){if(!(I&&I.isWebGLRenderTarget)){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ht=Vt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Rt!==void 0&&(ht=ht[Rt],Array.isArray(ht)&&(ht=ht[0])),ht){Et.bindFramebuffer(H.FRAMEBUFFER,ht);try{let Dt=I.textures[bt],Kt=Dt.format,le=Dt.type;I.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+bt);let Nt=Po(Dt);if(Nt.__formatReadable===!1){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Nt.__typeReadable===!1){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=I.width-Y&&J>=0&&J<=I.height-X&&H.readPixels(B,J,Y,X,_t.convert(Kt),_t.convert(le),Tt)}finally{let Dt=mt!==null?Vt.get(mt).__webglFramebuffer:null;Et.bindFramebuffer(H.FRAMEBUFFER,Dt)}}},this.readRenderTargetPixelsAsync=async function(I,B,J,Y,X,Tt,Rt,bt=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ht=Vt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Rt!==void 0&&(ht=ht[Rt],Array.isArray(ht)&&(ht=ht[0])),ht)if(B>=0&&B<=I.width-Y&&J>=0&&J<=I.height-X){Et.bindFramebuffer(H.FRAMEBUFFER,ht);let Dt=I.textures[bt],Kt=Dt.format,le=Dt.type;I.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+bt);let Nt=Po(Dt);if(Nt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Nt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ce=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,ce),H.bufferData(H.PIXEL_PACK_BUFFER,Tt.byteLength,H.STREAM_READ),H.readPixels(B,J,Y,X,_t.convert(Kt),_t.convert(le),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null);let r=mt!==null?Vt.get(mt).__webglFramebuffer:null;Et.bindFramebuffer(H.FRAMEBUFFER,r);let l=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await ed(H,l,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,ce),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,Tt),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(ce),H.deleteSync(l),Tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,B=null,J=0){let Y=Math.pow(2,-J),X=Math.floor(I.image.width*Y),Tt=Math.floor(I.image.height*Y),Rt=B!==null?B.x:0,bt=B!==null?B.y:0;qt.setTexture2D(I,0),H.copyTexSubImage2D(H.TEXTURE_2D,J,0,0,Rt,bt,X,Tt),Et.unbindTexture()},this.copyTextureToTexture=function(I,B,J=null,Y=null,X=0,Tt=0){let Rt,bt,ht,Dt,Kt,le,Nt,ce,r,l=I.isCompressedTexture?I.mipmaps[Tt]:I.image;if(J!==null)Rt=J.max.x-J.min.x,bt=J.max.y-J.min.y,ht=J.isBox3?J.max.z-J.min.z:1,Dt=J.min.x,Kt=J.min.y,le=J.isBox3?J.min.z:0;else{let ut=Math.pow(2,-X);Rt=Math.floor(l.width*ut),bt=Math.floor(l.height*ut),I.isDataArrayTexture?ht=l.depth:I.isData3DTexture?ht=Math.floor(l.depth*ut):ht=1,Dt=0,Kt=0,le=0}Y!==null?(Nt=Y.x,ce=Y.y,r=Y.z):(Nt=0,ce=0,r=0);let u=_t.convert(B.format),d=_t.convert(B.type),_;B.isData3DTexture?(qt.setTexture3D(B,0),_=H.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(qt.setTexture2DArray(B,0),_=H.TEXTURE_2D_ARRAY):(qt.setTexture2D(B,0),_=H.TEXTURE_2D),Et.activeTexture(H.TEXTURE0),Et.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,B.flipY),Et.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),Et.pixelStorei(H.UNPACK_ALIGNMENT,B.unpackAlignment);let T=Et.getParameter(H.UNPACK_ROW_LENGTH),C=Et.getParameter(H.UNPACK_IMAGE_HEIGHT),F=Et.getParameter(H.UNPACK_SKIP_PIXELS),O=Et.getParameter(H.UNPACK_SKIP_ROWS),Z=Et.getParameter(H.UNPACK_SKIP_IMAGES);Et.pixelStorei(H.UNPACK_ROW_LENGTH,l.width),Et.pixelStorei(H.UNPACK_IMAGE_HEIGHT,l.height),Et.pixelStorei(H.UNPACK_SKIP_PIXELS,Dt),Et.pixelStorei(H.UNPACK_SKIP_ROWS,Kt),Et.pixelStorei(H.UNPACK_SKIP_IMAGES,le);let ft=I.isDataArrayTexture||I.isData3DTexture,rt=B.isDataArrayTexture||B.isData3DTexture;if(I.isDepthTexture){let ut=Vt.get(I),It=Vt.get(B),Wt=Vt.get(ut.__renderTarget),Ft=Vt.get(It.__renderTarget);Et.bindFramebuffer(H.READ_FRAMEBUFFER,Wt.__webglFramebuffer),Et.bindFramebuffer(H.DRAW_FRAMEBUFFER,Ft.__webglFramebuffer);for(let $t=0;$t<ht;$t++)ft&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Vt.get(I).__webglTexture,X,le+$t),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Vt.get(B).__webglTexture,Tt,r+$t)),H.blitFramebuffer(Dt,Kt,Dt+Rt,Kt+bt,Nt,ce,Nt+Rt,ce+bt,H.DEPTH_BUFFER_BIT,H.NEAREST);Et.bindFramebuffer(H.READ_FRAMEBUFFER,null),Et.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(X!==0||I.isRenderTargetTexture||Vt.has(I)){let ut=Vt.get(I),It=Vt.get(B);Et.bindFramebuffer(H.READ_FRAMEBUFFER,k),Et.bindFramebuffer(H.DRAW_FRAMEBUFFER,tt);for(let Wt=0;Wt<ht;Wt++)ft?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,ut.__webglTexture,X,le+Wt):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,ut.__webglTexture,X),rt?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,It.__webglTexture,Tt,r+Wt):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,It.__webglTexture,Tt),X!==0?H.blitFramebuffer(Dt,Kt,Dt+Rt,Kt+bt,Nt,ce,Nt+Rt,ce+bt,H.COLOR_BUFFER_BIT,H.NEAREST):rt?H.copyTexSubImage3D(_,Tt,Nt,ce,r+Wt,Dt,Kt,Rt,bt):H.copyTexSubImage2D(_,Tt,Nt,ce,Dt,Kt,Rt,bt);Et.bindFramebuffer(H.READ_FRAMEBUFFER,null),Et.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else rt?I.isDataTexture||I.isData3DTexture?H.texSubImage3D(_,Tt,Nt,ce,r,Rt,bt,ht,u,d,l.data):B.isCompressedArrayTexture?H.compressedTexSubImage3D(_,Tt,Nt,ce,r,Rt,bt,ht,u,l.data):H.texSubImage3D(_,Tt,Nt,ce,r,Rt,bt,ht,u,d,l):I.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,Tt,Nt,ce,Rt,bt,u,d,l.data):I.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,Tt,Nt,ce,l.width,l.height,u,l.data):H.texSubImage2D(H.TEXTURE_2D,Tt,Nt,ce,Rt,bt,u,d,l);Et.pixelStorei(H.UNPACK_ROW_LENGTH,T),Et.pixelStorei(H.UNPACK_IMAGE_HEIGHT,C),Et.pixelStorei(H.UNPACK_SKIP_PIXELS,F),Et.pixelStorei(H.UNPACK_SKIP_ROWS,O),Et.pixelStorei(H.UNPACK_SKIP_IMAGES,Z),Tt===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&H.generateMipmap(_),Et.unbindTexture()},this.initRenderTarget=function(I){Vt.get(I).__webglFramebuffer===void 0&&qt.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?qt.setTextureCube(I,0):I.isData3DTexture?qt.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?qt.setTexture2DArray(I,0):qt.setTexture2D(I,0),Et.unbindTexture()},this.resetState=function(){at=0,$=0,mt=null,Et.reset(),yt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=se._getDrawingBufferColorSpace(t),e.unpackColorSpace=se._getUnpackColorSpace()}}});function uv(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function fv(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function dv(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Wd),this.state=de.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function pv(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case zi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=de.DOLLY;break;case zi.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=de.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=de.ROTATE}break;case zi.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=de.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=de.PAN}break;default:this.state=de.NONE}this.state!==de.NONE&&this.dispatchEvent(Ph)}function mv(n){switch(this.state){case de.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case de.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case de.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function gv(n){this.enabled===!1||this.enableZoom===!1||this.state!==de.NONE||(n.preventDefault(),this.dispatchEvent(Ph),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(Wd))}function _v(n){this.enabled!==!1&&this._handleKeyDown(n)}function xv(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Hi.ROTATE:if(this.enableRotate===!1){this.state=de.NONE;break}this._handleTouchStartRotate(n),this.state=de.TOUCH_ROTATE;break;case Hi.PAN:if(this.enablePan===!1){this.state=de.NONE;break}this._handleTouchStartPan(n),this.state=de.TOUCH_PAN;break;default:this.state=de.NONE}break;case 2:switch(this.touches.TWO){case Hi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=de.TOUCH_DOLLY_PAN;break;case Hi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=de.TOUCH_DOLLY_ROTATE;break;default:this.state=de.NONE}break;default:this.state=de.NONE}this.state!==de.NONE&&this.dispatchEvent(Ph)}function yv(n){switch(this._trackPointer(n),this.state){case de.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case de.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case de.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case de.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=de.NONE}}function vv(n){this.enabled!==!1&&n.preventDefault()}function Sv(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Mv(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Vd,Ph,Wd,Tl,Xd,hv,Ge,xn,de,Ch,El,Yd=fn(()=>{ms();Vd={type:"change"},Ph={type:"start"},Wd={type:"end"},Tl=new pi,Xd=new bn,hv=Math.cos(70*lr.DEG2RAD),Ge=new G,xn=2*Math.PI,de={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Ch=1e-6,El=class extends to{constructor(t,e=null){super(t,e),this.state=de.NONE,this.target=new G,this.cursor=new G,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:zi.ROTATE,MIDDLE:zi.DOLLY,RIGHT:zi.PAN},this.touches={ONE:Hi.ROTATE,TWO:Hi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new G,this._lastQuaternion=new Qe,this._lastTargetPosition=new G,this._quat=new Qe().setFromUnitVectors(t.up,new G(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new er,this._sphericalDelta=new er,this._scale=1,this._panOffset=new G,this._rotateStart=new Ht,this._rotateEnd=new Ht,this._rotateDelta=new Ht,this._panStart=new Ht,this._panEnd=new Ht,this._panDelta=new Ht,this._dollyStart=new Ht,this._dollyEnd=new Ht,this._dollyDelta=new Ht,this._dollyDirection=new G,this._mouse=new Ht,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=fv.bind(this),this._onPointerDown=uv.bind(this),this._onPointerUp=dv.bind(this),this._onContextMenu=vv.bind(this),this._onMouseWheel=gv.bind(this),this._onKeyDown=_v.bind(this),this._onTouchStart=xv.bind(this),this._onTouchMove=yv.bind(this),this._onMouseDown=pv.bind(this),this._onMouseMove=mv.bind(this),this._interceptControlDown=Sv.bind(this),this._interceptControlUp=Mv.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=de.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Vd),this.update(),this.state=de.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;Ge.copy(e).sub(this.target),Ge.applyQuaternion(this._quat),this._spherical.setFromVector3(Ge),this.autoRotate&&this.state===de.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=xn:i>Math.PI&&(i-=xn),s<-Math.PI?s+=xn:s>Math.PI&&(s-=xn),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let o=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),o=a!=this._spherical.radius}if(Ge.setFromSpherical(this._spherical),Ge.applyQuaternion(this._quatInverse),e.copy(this.target).add(Ge),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let c=Ge.length();a=this._clampDistance(c*this._scale);let h=c-a;this.object.position.addScaledVector(this._dollyDirection,h),this.object.updateMatrixWorld(),o=!!h}else if(this.object.isOrthographicCamera){let c=new G(this._mouse.x,this._mouse.y,0);c.unproject(this.object);let h=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),o=h!==this.object.zoom;let f=new G(this._mouse.x,this._mouse.y,0);f.unproject(this.object),this.object.position.sub(f).add(c),this.object.updateMatrixWorld(),a=Ge.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Tl.origin.copy(this.object.position),Tl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Tl.direction))<hv?this.object.lookAt(this.target):(Xd.setFromNormalAndCoplanarPoint(this.object.up,this.target),Tl.intersectPlane(Xd,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),o=!0)}return this._scale=1,this._performCursorZoom=!1,o||this._lastPosition.distanceToSquared(this.object.position)>Ch||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Ch||this._lastTargetPosition.distanceToSquared(this.target)>Ch?(this.dispatchEvent(Vd),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?xn/60*this.autoRotateSpeed*t:xn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Ge.setFromMatrixColumn(e,0),Ge.multiplyScalar(-t),this._panOffset.add(Ge)}_panUp(t,e){this.screenSpacePanning===!0?Ge.setFromMatrixColumn(e,1):(Ge.setFromMatrixColumn(e,0),Ge.crossVectors(this.object.up,Ge)),Ge.multiplyScalar(t),this._panOffset.add(Ge)}_pan(t,e){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Ge.copy(s).sub(this.target);let o=Ge.length();o*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*o/i.clientHeight,this.object.matrix),this._panUp(2*e*o/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=t-i.left,o=e-i.top,a=i.width,c=i.height;this._mouse.x=s/a*2-1,this._mouse.y=-(o/c)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(xn*this._rotateDelta.x/e.clientHeight),this._rotateUp(xn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(xn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-xn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(xn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-xn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,o=Math.sqrt(i*i+s*s);this._dollyStart.set(0,o)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),o=.5*(t.pageY+i.y);this._rotateEnd.set(s,o)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(xn*this._rotateDelta.x/e.clientHeight),this._rotateUp(xn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,o=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,o),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(t.pageX+e.x)*.5,c=(t.pageY+e.y)*.5;this._updateZoomParameters(a,c)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Ht,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}});var en,Al,qd=fn(()=>{ms();Yd();en=256,Al=class{constructor(t){this.el=t,this.renderer=new Sl({antialias:!0}),this.renderer.setPixelRatio(Math.min(2,window.devicePixelRatio||1)),this.renderer.setClearColor(1776671),t.appendChild(this.renderer.domElement),this.cena=new Lr,this.camera=new Ue(35,1,1,5e3),this.camera.up.set(0,0,1),this.camera.position.set(0,-330,260),this.controles=new El(this.camera,this.renderer.domElement),this.controles.enableDamping=!1,this.controles.addEventListener("change",()=>this.desenhar()),this.cena.add(new Jr(16777215,4473936,1.6));let e=new ki(16777215,1.6);e.position.set(-150,-250,400),this.cena.add(e);let i=new ki(16777215,.5);i.position.set(200,250,150),this.cena.add(i),this.cena.add(this.criarMesa()),this.grupo=new dn,this.cena.add(this.grupo),this.caixa=null,new ResizeObserver(()=>{this.redimensionar(),this.caixa||this.vista(this._vista||"3d")}).observe(t),this.redimensionar(),this.vista("3d")}criarMesa(){let t=new dn,e=new Ye(new os(en,en),new In({color:2763825}));e.position.z=-.05,t.add(e);let i=[];for(let a=-en/2;a<=en/2;a+=10)i.push(a,-en/2,0,a,en/2,0,-en/2,a,0,en/2,a,0);let s=new We;s.setAttribute("position",new qe(i,3)),t.add(new is(s,new gi({color:3882308})));let o=new ss(new We().setFromPoints([new G(-en/2,-en/2,.02),new G(en/2,-en/2,.02),new G(en/2,en/2,.02),new G(-en/2,en/2,.02)]),new gi({color:44610}));return t.add(o),t}redimensionar(){let t=this.el.clientWidth||1,e=this.el.clientHeight||1;this.renderer.setSize(t,e,!1),this.renderer.domElement.style.width="100%",this.renderer.domElement.style.height="100%",this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.desenhar()}desenhar(){this._pedido||(this._pedido=requestAnimationFrame(()=>{this._pedido=null,this.renderer.render(this.cena,this.camera)}))}limpar(){for(let t of[...this.grupo.children])this.grupo.remove(t),t.geometry.dispose(),t.material.dispose();this.caixa=null,this.desenhar()}mostrar(t,e=!1){let i=!!this.caixa;this.limpar();let s=new rn;for(let a of t){if(!a.posicoes||!a.posicoes.length)continue;let c=new We;c.setAttribute("position",new Be(a.posicoes,3)),c.computeVertexNormals(),c.computeBoundingBox(),s.union(c.boundingBox);let h=new xi({color:new Xt(a.cor||"#e8e9eb"),roughness:.65,metalness:.05,transparent:a.opacidade!=null,opacity:a.opacidade??1});this.grupo.add(new Ye(c,h))}if(s.isEmpty())return;let o=s.getCenter(new G);this.grupo.position.set(-o.x,-o.y,0),this.caixa=s.clone().translate(new G(-o.x,-o.y,0)),(e||!i)&&this.vista(this._vista||"3d"),this.desenhar()}vista(t){t!=="ajustar"&&(this._vista=t);let e=this.caixa,i=e?e.getSize(new G):new G(120,120,20),s=e?e.getCenter(new G):new G,a=Math.max(40,i.length()/2)/Math.sin(this.camera.fov*Math.PI/180/2)*(this.camera.aspect<1?1.35/Math.max(.5,this.camera.aspect):1.1),c=this._vista||"3d",h=c==="topo"?new G(0,-.001,1):c==="frente"?new G(0,-1,.05):new G(0,-1,.85);h.normalize(),this.controles.target.copy(s),this.camera.position.copy(s).addScaledVector(h,a),this.camera.near=Math.max(.5,a/100),this.camera.far=a*20,this.camera.updateProjectionMatrix(),this.controles.update(),this.desenhar()}}});async function Zd(n,t=1600){let e;try{e=await createImageBitmap(n)}catch{e=await new Promise((c,h)=>{let f=new Image;f.onload=()=>c(f),f.onerror=()=>h(new Error("N\xE3o consegui abrir essa imagem. Use JPG, PNG ou WEBP.")),f.src=URL.createObjectURL(n)})}let i=e.width,s=e.height,o=Math.min(1,t/Math.max(i,s)),a=document.createElement("canvas");return a.width=Math.max(1,Math.round(i*o)),a.height=Math.max(1,Math.round(s*o)),a.getContext("2d").drawImage(e,0,0,a.width,a.height),a}function wl(n,t,e,i=null){let s=document.createElement("canvas");s.width=t,s.height=e;let o=s.getContext("2d",{willReadFrequently:!0});return o.imageSmoothingEnabled=!0,o.imageSmoothingQuality="high",i?o.drawImage(n,i.x,i.y,i.w,i.h,0,0,t,e):o.drawImage(n,0,0,t,e),o.getImageData(0,0,t,e)}function Jd(n,t=1024){let e=Math.min(1,t/Math.max(n.width,n.height)),i=document.createElement("canvas");return i.width=Math.round(n.width*e),i.height=Math.round(n.height*e),i.getContext("2d").drawImage(n,0,0,i.width,i.height),new Promise(s=>i.toBlob(s,"image/png"))}function Cl(n){let{data:t,width:e,height:i}=n,s=new Float32Array(e*i);for(let o=0,a=0;o<s.length;o++,a+=4){let c=t[a+3]/255,h=(.2126*t[a]+.7152*t[a+1]+.0722*t[a+2])/255;s[o]=h*c+(1-c)}return s}function Ih(n){let{data:t}=n,e=new Float32Array(t.length/4);for(let i=0;i<e.length;i++)e[i]=t[i*4+3]/255;return e}function po(n,t,e,i=1,s=1){if(i<1||s<1)return n;let o=Float32Array.from(n),a=new Float32Array(n.length);for(let c=0;c<s;c++){for(let h=0;h<e;h++)for(let f=0;f<t;f++){let p=0,m=0;for(let g=-i;g<=i;g++){let x=Math.min(t-1,Math.max(0,f+g));p+=o[h*t+x],m++}a[h*t+f]=p/m}for(let h=0;h<e;h++)for(let f=0;f<t;f++){let p=0,m=0;for(let g=-i;g<=i;g++){let x=Math.min(e-1,Math.max(0,h+g));p+=a[x*t+f],m++}o[h*t+f]=p/m}}return o}function Kd(n,t){let e=Math.min(1,300/Math.max(n.width,n.height)),i=Math.max(1,Math.round(n.width*e)),s=Math.max(1,Math.round(n.height*e)),o=wl(n,i,s),a=Cl(o),c=Ih(o),h=i,f=s,p=-1,m=-1;for(let A=0;A<s;A++)for(let P=0;P<i;P++){let E=A*i+P;c[E]>.5&&a[E]<t&&(P<h&&(h=P),P>p&&(p=P),A<f&&(f=A),A>m&&(m=A))}if(p<0)return{x:0,y:0,w:n.width,h:n.height,folga:0};let g=2,x=Math.max(0,(h-g)/e),S=Math.max(0,(f-g)/e),M=Math.min(n.width,(p+1+g)/e),y=Math.min(n.height,(m+1+g)/e),v=Math.min(n.width,(p+1)/e)-Math.max(0,h/e);return{x,y:S,w:M-x,h:y-S,util:v}}var Rh=fn(()=>{});function $d(n,t,e,i){let s=2*(t-1)*(e-1)+4*(t-1+e-1)+2*(t-1+e-1),o=new Float32Array(s*9+64),a=0,c=M=>M*i,h=M=>(e-1-M)*i,f=(M,y,v,A,P,E,N,L,b)=>{o[a++]=M,o[a++]=y,o[a++]=v,o[a++]=A,o[a++]=P,o[a++]=E,o[a++]=N,o[a++]=L,o[a++]=b},p=(M,y)=>n[y*t+M];for(let M=0;M<e-1;M++){let y=h(M),v=h(M+1);for(let A=0;A<t-1;A++){let P=c(A),E=c(A+1),N=p(A,M+1),L=p(A+1,M+1),b=p(A+1,M),R=p(A,M);Math.abs(N-b)<=Math.abs(L-R)?(f(P,v,N,E,v,L,E,y,b),f(P,v,N,E,y,b,P,y,R)):(f(P,v,N,E,v,L,P,y,R),f(E,v,L,E,y,b,P,y,R))}}let m=[];for(let M=0;M<t;M++)m.push([c(M),h(e-1),p(M,e-1)]);for(let M=e-2;M>=0;M--)m.push([c(t-1),h(M),p(t-1,M)]);for(let M=t-2;M>=0;M--)m.push([c(M),h(0),p(M,0)]);for(let M=1;M<e-1;M++)m.push([c(0),h(M),p(0,M)]);for(let M=0;M<m.length;M++){let[y,v,A]=m[M],[P,E,N]=m[(M+1)%m.length];f(y,v,0,P,E,0,P,E,N),f(y,v,0,P,E,N,y,v,A)}let g=h(e-1),x=h(0),S=(M,y,v,A,P,E)=>f(M,y,0,P,E,0,v,A,0);for(let M=1;M<t-2;M++){let y=c(M),v=c(M+1);S(y,g,v,g,v,x),S(y,g,v,x,y,x)}{let M=c(0),y=c(1);for(let v=e-1;v>0;v--)S(y,g,M,h(v-1),M,h(v));S(y,g,y,x,M,x)}{let M=c(t-2),y=c(t-1);for(let v=e-1;v>0;v--)S(M,x,y,h(v),y,h(v-1));S(M,x,M,g,y,g)}return o.subarray(0,a)}function Qd(n,t,e,i,s){let o=new Float32Array(t*e),a=s.espMin,c=Math.max(s.espMax,s.espMin+.2);for(let h=0;h<e;h++)for(let f=0;f<t;f++){let p=h*t+f;if(s.borda>0&&jd(f,h,t,e,i)<s.borda){o[p]=c;continue}let m=s.inverter?1-n[p]:n[p];o[p]=c-m*(c-a)}return o}function tp(n,t,e,i,s){let o=new Float32Array(t*e),a=s.base+s.relevo;for(let c=0;c<e;c++)for(let h=0;h<t;h++){let f=c*t+h;if(s.moldura>0&&jd(h,c,t,e,i)<s.moldura){o[f]=a+s.alturaMoldura;continue}let p=s.inverter?n[f]:1-n[f];o[f]=s.base+p*s.relevo}return o}var jd,ep=fn(()=>{jd=(n,t,e,i,s)=>Math.min(n,t,e-1-n,i-1-t)*s});var np=Pu((bT,Pl)=>{(function(){"use strict";var n={};n.version="6.4.2.2",n.use_lines=!0,n.use_xyz=!1;var t=!1;typeof Pl<"u"&&Pl.exports?(Pl.exports=n,t=!0):(typeof define=="function"&&define.amd&&define(n),typeof document<"u"?window.ClipperLib=n:self.ClipperLib=n);var e;if(t){var i="chrome";e="Netscape"}else{var i=navigator.userAgent.toString().toLowerCase();e=navigator.appName}var s={};i.indexOf("chrome")!=-1&&i.indexOf("chromium")==-1?s.chrome=1:s.chrome=0,i.indexOf("chromium")!=-1?s.chromium=1:s.chromium=0,i.indexOf("safari")!=-1&&i.indexOf("chrome")==-1&&i.indexOf("chromium")==-1?s.safari=1:s.safari=0,i.indexOf("firefox")!=-1?s.firefox=1:s.firefox=0,i.indexOf("firefox/17")!=-1?s.firefox17=1:s.firefox17=0,i.indexOf("firefox/15")!=-1?s.firefox15=1:s.firefox15=0,i.indexOf("firefox/3")!=-1?s.firefox3=1:s.firefox3=0,i.indexOf("opera")!=-1?s.opera=1:s.opera=0,i.indexOf("msie 10")!=-1?s.msie10=1:s.msie10=0,i.indexOf("msie 9")!=-1?s.msie9=1:s.msie9=0,i.indexOf("msie 8")!=-1?s.msie8=1:s.msie8=0,i.indexOf("msie 7")!=-1?s.msie7=1:s.msie7=0,i.indexOf("msie ")!=-1?s.msie=1:s.msie=0,n.biginteger_used=null;var o,a=0xdeadbeefcafe,c=(a&16777215)==15715070;function h(r,l,u){n.biginteger_used=1,r!=null&&(typeof r=="number"&&typeof l>"u"?this.fromInt(r):typeof r=="number"?this.fromNumber(r,l,u):l==null&&typeof r!="string"?this.fromString(r,256):this.fromString(r,l))}function f(){return new h(null,void 0,void 0)}function p(r,l,u,d,_,T){for(;--T>=0;){var C=l*this[r++]+u[d]+_;_=Math.floor(C/67108864),u[d++]=C&67108863}return _}function m(r,l,u,d,_,T){for(var C=l&32767,F=l>>15;--T>=0;){var O=this[r]&32767,Z=this[r++]>>15,ft=F*O+Z*C;O=C*O+((ft&32767)<<15)+u[d]+(_&1073741823),_=(O>>>30)+(ft>>>15)+F*Z+(_>>>30),u[d++]=O&1073741823}return _}function g(r,l,u,d,_,T){for(var C=l&16383,F=l>>14;--T>=0;){var O=this[r]&16383,Z=this[r++]>>14,ft=F*O+Z*C;O=C*O+((ft&16383)<<14)+u[d]+_,_=(O>>28)+(ft>>14)+F*Z,u[d++]=O&268435455}return _}c&&e=="Microsoft Internet Explorer"?(h.prototype.am=m,o=30):c&&e!="Netscape"?(h.prototype.am=p,o=26):(h.prototype.am=g,o=28),h.prototype.DB=o,h.prototype.DM=(1<<o)-1,h.prototype.DV=1<<o;var x=52;h.prototype.FV=Math.pow(2,x),h.prototype.F1=x-o,h.prototype.F2=2*o-x;var S="0123456789abcdefghijklmnopqrstuvwxyz",M=new Array,y,v;for(y=48,v=0;v<=9;++v)M[y++]=v;for(y=97,v=10;v<36;++v)M[y++]=v;for(y=65,v=10;v<36;++v)M[y++]=v;function A(r){return S.charAt(r)}function P(r,l){var u=M[r.charCodeAt(l)];return u??-1}function E(r){for(var l=this.t-1;l>=0;--l)r[l]=this[l];r.t=this.t,r.s=this.s}function N(r){this.t=1,this.s=r<0?-1:0,r>0?this[0]=r:r<-1?this[0]=r+this.DV:this.t=0}function L(r){var l=f();return l.fromInt(r),l}function b(r,l){var u;if(l==16)u=4;else if(l==8)u=3;else if(l==256)u=8;else if(l==2)u=1;else if(l==32)u=5;else if(l==4)u=2;else{this.fromRadix(r,l);return}this.t=0,this.s=0;for(var d=r.length,_=!1,T=0;--d>=0;){var C=u==8?r[d]&255:P(r,d);if(C<0){r.charAt(d)=="-"&&(_=!0);continue}_=!1,T==0?this[this.t++]=C:T+u>this.DB?(this[this.t-1]|=(C&(1<<this.DB-T)-1)<<T,this[this.t++]=C>>this.DB-T):this[this.t-1]|=C<<T,T+=u,T>=this.DB&&(T-=this.DB)}u==8&&(r[0]&128)!=0&&(this.s=-1,T>0&&(this[this.t-1]|=(1<<this.DB-T)-1<<T)),this.clamp(),_&&h.ZERO.subTo(this,this)}function R(){for(var r=this.s&this.DM;this.t>0&&this[this.t-1]==r;)--this.t}function W(r){if(this.s<0)return"-"+this.negate().toString(r);var l;if(r==16)l=4;else if(r==8)l=3;else if(r==2)l=1;else if(r==32)l=5;else if(r==4)l=2;else return this.toRadix(r);var u=(1<<l)-1,d,_=!1,T="",C=this.t,F=this.DB-C*this.DB%l;if(C-- >0)for(F<this.DB&&(d=this[C]>>F)>0&&(_=!0,T=A(d));C>=0;)F<l?(d=(this[C]&(1<<F)-1)<<l-F,d|=this[--C]>>(F+=this.DB-l)):(d=this[C]>>(F-=l)&u,F<=0&&(F+=this.DB,--C)),d>0&&(_=!0),_&&(T+=A(d));return _?T:"0"}function z(){var r=f();return h.ZERO.subTo(this,r),r}function V(){return this.s<0?this.negate():this}function K(r){var l=this.s-r.s;if(l!=0)return l;var u=this.t;if(l=u-r.t,l!=0)return this.s<0?-l:l;for(;--u>=0;)if((l=this[u]-r[u])!=0)return l;return 0}function et(r){var l=1,u;return(u=r>>>16)!=0&&(r=u,l+=16),(u=r>>8)!=0&&(r=u,l+=8),(u=r>>4)!=0&&(r=u,l+=4),(u=r>>2)!=0&&(r=u,l+=2),(u=r>>1)!=0&&(r=u,l+=1),l}function k(){return this.t<=0?0:this.DB*(this.t-1)+et(this[this.t-1]^this.s&this.DM)}function tt(r,l){var u;for(u=this.t-1;u>=0;--u)l[u+r]=this[u];for(u=r-1;u>=0;--u)l[u]=0;l.t=this.t+r,l.s=this.s}function at(r,l){for(var u=r;u<this.t;++u)l[u-r]=this[u];l.t=Math.max(this.t-r,0),l.s=this.s}function $(r,l){var u=r%this.DB,d=this.DB-u,_=(1<<d)-1,T=Math.floor(r/this.DB),C=this.s<<u&this.DM,F;for(F=this.t-1;F>=0;--F)l[F+T+1]=this[F]>>d|C,C=(this[F]&_)<<u;for(F=T-1;F>=0;--F)l[F]=0;l[T]=C,l.t=this.t+T+1,l.s=this.s,l.clamp()}function mt(r,l){l.s=this.s;var u=Math.floor(r/this.DB);if(u>=this.t){l.t=0;return}var d=r%this.DB,_=this.DB-d,T=(1<<d)-1;l[0]=this[u]>>d;for(var C=u+1;C<this.t;++C)l[C-u-1]|=(this[C]&T)<<_,l[C-u]=this[C]>>d;d>0&&(l[this.t-u-1]|=(this.s&T)<<_),l.t=this.t-u,l.clamp()}function Q(r,l){for(var u=0,d=0,_=Math.min(r.t,this.t);u<_;)d+=this[u]-r[u],l[u++]=d&this.DM,d>>=this.DB;if(r.t<this.t){for(d-=r.s;u<this.t;)d+=this[u],l[u++]=d&this.DM,d>>=this.DB;d+=this.s}else{for(d+=this.s;u<r.t;)d-=r[u],l[u++]=d&this.DM,d>>=this.DB;d-=r.s}l.s=d<0?-1:0,d<-1?l[u++]=this.DV+d:d>0&&(l[u++]=d),l.t=u,l.clamp()}function ct(r,l){var u=this.abs(),d=r.abs(),_=u.t;for(l.t=_+d.t;--_>=0;)l[_]=0;for(_=0;_<d.t;++_)l[_+u.t]=u.am(0,d[_],l,_,0,u.t);l.s=0,l.clamp(),this.s!=r.s&&h.ZERO.subTo(l,l)}function dt(r){for(var l=this.abs(),u=r.t=2*l.t;--u>=0;)r[u]=0;for(u=0;u<l.t-1;++u){var d=l.am(u,l[u],r,2*u,0,1);(r[u+l.t]+=l.am(u+1,2*l[u],r,2*u+1,d,l.t-u-1))>=l.DV&&(r[u+l.t]-=l.DV,r[u+l.t+1]=1)}r.t>0&&(r[r.t-1]+=l.am(u,l[u],r,2*u,0,1)),r.s=0,r.clamp()}function Ot(r,l,u){var d=r.abs();if(!(d.t<=0)){var _=this.abs();if(_.t<d.t){l?.fromInt(0),u!=null&&this.copyTo(u);return}u==null&&(u=f());var T=f(),C=this.s,F=r.s,O=this.DB-et(d[d.t-1]);O>0?(d.lShiftTo(O,T),_.lShiftTo(O,u)):(d.copyTo(T),_.copyTo(u));var Z=T.t,ft=T[Z-1];if(ft!=0){var rt=ft*(1<<this.F1)+(Z>1?T[Z-2]>>this.F2:0),ut=this.FV/rt,It=(1<<this.F1)/rt,Wt=1<<this.F2,Ft=u.t,$t=Ft-Z,be=l??f();for(T.dlShiftTo($t,be),u.compareTo(be)>=0&&(u[u.t++]=1,u.subTo(be,u)),h.ONE.dlShiftTo(Z,be),be.subTo(T,T);T.t<Z;)T[T.t++]=0;for(;--$t>=0;){var vn=u[--Ft]==ft?this.DM:Math.floor(u[Ft]*ut+(u[Ft-1]+Wt)*It);if((u[Ft]+=T.am(0,vn,u,$t,0,Z))<vn)for(T.dlShiftTo($t,be),u.subTo(be,u);u[Ft]<--vn;)u.subTo(be,u)}l!=null&&(u.drShiftTo(Z,l),C!=F&&h.ZERO.subTo(l,l)),u.t=Z,u.clamp(),O>0&&u.rShiftTo(O,u),C<0&&h.ZERO.subTo(u,u)}}}function Jt(r){var l=f();return this.abs().divRemTo(r,null,l),this.s<0&&l.compareTo(h.ZERO)>0&&r.subTo(l,l),l}function nt(r){this.m=r}function wt(r){return r.s<0||r.compareTo(this.m)>=0?r.mod(this.m):r}function Lt(r){return r}function Gt(r){r.divRemTo(this.m,null,r)}function Ct(r,l,u){r.multiplyTo(l,u),this.reduce(u)}function Qt(r,l){r.squareTo(l),this.reduce(l)}nt.prototype.convert=wt,nt.prototype.revert=Lt,nt.prototype.reduce=Gt,nt.prototype.mulTo=Ct,nt.prototype.sqrTo=Qt;function we(){if(this.t<1)return 0;var r=this[0];if((r&1)==0)return 0;var l=r&3;return l=l*(2-(r&15)*l)&15,l=l*(2-(r&255)*l)&255,l=l*(2-((r&65535)*l&65535))&65535,l=l*(2-r*l%this.DV)%this.DV,l>0?this.DV-l:-l}function kt(r){this.m=r,this.mp=r.invDigit(),this.mpl=this.mp&32767,this.mph=this.mp>>15,this.um=(1<<r.DB-15)-1,this.mt2=2*r.t}function ue(r){var l=f();return r.abs().dlShiftTo(this.m.t,l),l.divRemTo(this.m,null,l),r.s<0&&l.compareTo(h.ZERO)>0&&this.m.subTo(l,l),l}function ge(r){var l=f();return r.copyTo(l),this.reduce(l),l}function ae(r){for(;r.t<=this.mt2;)r[r.t++]=0;for(var l=0;l<this.m.t;++l){var u=r[l]&32767,d=u*this.mpl+((u*this.mph+(r[l]>>15)*this.mpl&this.um)<<15)&r.DM;for(u=l+this.m.t,r[u]+=this.m.am(0,d,r,l,0,this.m.t);r[u]>=r.DV;)r[u]-=r.DV,r[++u]++}r.clamp(),r.drShiftTo(this.m.t,r),r.compareTo(this.m)>=0&&r.subTo(this.m,r)}function Oe(r,l){r.squareTo(l),this.reduce(l)}function Ce(r,l,u){r.multiplyTo(l,u),this.reduce(u)}kt.prototype.convert=ue,kt.prototype.revert=ge,kt.prototype.reduce=ae,kt.prototype.mulTo=Ce,kt.prototype.sqrTo=Oe;function Ke(){return(this.t>0?this[0]&1:this.s)==0}function Me(r,l){if(r>4294967295||r<1)return h.ONE;var u=f(),d=f(),_=l.convert(this),T=et(r)-1;for(_.copyTo(u);--T>=0;)if(l.sqrTo(u,d),(r&1<<T)>0)l.mulTo(d,_,u);else{var C=u;u=d,d=C}return l.revert(u)}function An(r,l){var u;return r<256||l.isEven()?u=new nt(l):u=new kt(l),this.exp(r,u)}h.prototype.copyTo=E,h.prototype.fromInt=N,h.prototype.fromString=b,h.prototype.clamp=R,h.prototype.dlShiftTo=tt,h.prototype.drShiftTo=at,h.prototype.lShiftTo=$,h.prototype.rShiftTo=mt,h.prototype.subTo=Q,h.prototype.multiplyTo=ct,h.prototype.squareTo=dt,h.prototype.divRemTo=Ot,h.prototype.invDigit=we,h.prototype.isEven=Ke,h.prototype.exp=Me,h.prototype.toString=W,h.prototype.negate=z,h.prototype.abs=V,h.prototype.compareTo=K,h.prototype.bitLength=k,h.prototype.mod=Jt,h.prototype.modPowInt=An,h.ZERO=L(0),h.ONE=L(1);function Le(){var r=f();return this.copyTo(r),r}function ln(){if(this.s<0){if(this.t==1)return this[0]-this.DV;if(this.t==0)return-1}else{if(this.t==1)return this[0];if(this.t==0)return 0}return(this[1]&(1<<32-this.DB)-1)<<this.DB|this[0]}function cn(){return this.t==0?this.s:this[0]<<24>>24}function hn(){return this.t==0?this.s:this[0]<<16>>16}function H(r){return Math.floor(Math.LN2*this.DB/Math.log(r))}function un(){return this.s<0?-1:this.t<=0||this.t==1&&this[0]<=0?0:1}function ve(r){if(r==null&&(r=10),this.signum()==0||r<2||r>36)return"0";var l=this.chunkSize(r),u=Math.pow(r,l),d=L(u),_=f(),T=f(),C="";for(this.divRemTo(d,_,T);_.signum()>0;)C=(u+T.intValue()).toString(r).substr(1)+C,_.divRemTo(d,_,T);return T.intValue().toString(r)+C}function Se(r,l){this.fromInt(0),l==null&&(l=10);for(var u=this.chunkSize(l),d=Math.pow(l,u),_=!1,T=0,C=0,F=0;F<r.length;++F){var O=P(r,F);if(O<0){r.charAt(F)=="-"&&this.signum()==0&&(_=!0);continue}C=l*C+O,++T>=u&&(this.dMultiply(d),this.dAddOffset(C,0),T=0,C=0)}T>0&&(this.dMultiply(Math.pow(l,T)),this.dAddOffset(C,0)),_&&h.ZERO.subTo(this,this)}function Et(r,l,u){if(typeof l=="number")if(r<2)this.fromInt(1);else for(this.fromNumber(r,u),this.testBit(r-1)||this.bitwiseTo(h.ONE.shiftLeft(r-1),lt,this),this.isEven()&&this.dAddOffset(1,0);!this.isProbablePrime(l);)this.dAddOffset(2,0),this.bitLength()>r&&this.subTo(h.ONE.shiftLeft(r-1),this);else{var d=new Array,_=r&7;d.length=(r>>3)+1,l.nextBytes(d),_>0?d[0]&=(1<<_)-1:d[0]=0,this.fromString(d,256)}}function Pe(){var r=this.t,l=new Array;l[0]=this.s;var u=this.DB-r*this.DB%8,d,_=0;if(r-- >0)for(u<this.DB&&(d=this[r]>>u)!=(this.s&this.DM)>>u&&(l[_++]=d|this.s<<this.DB-u);r>=0;)u<8?(d=(this[r]&(1<<u)-1)<<8-u,d|=this[--r]>>(u+=this.DB-8)):(d=this[r]>>(u-=8)&255,u<=0&&(u+=this.DB,--r)),(d&128)!=0&&(d|=-256),_==0&&(this.s&128)!=(d&128)&&++_,(_>0||d!=this.s)&&(l[_++]=d);return l}function Vt(r){return this.compareTo(r)==0}function qt(r){return this.compareTo(r)<0?this:r}function D(r){return this.compareTo(r)>0?this:r}function w(r,l,u){var d,_,T=Math.min(r.t,this.t);for(d=0;d<T;++d)u[d]=l(this[d],r[d]);if(r.t<this.t){for(_=r.s&this.DM,d=T;d<this.t;++d)u[d]=l(this[d],_);u.t=this.t}else{for(_=this.s&this.DM,d=T;d<r.t;++d)u[d]=l(_,r[d]);u.t=r.t}u.s=l(this.s,r.s),u.clamp()}function q(r,l){return r&l}function pt(r){var l=f();return this.bitwiseTo(r,q,l),l}function lt(r,l){return r|l}function xt(r){var l=f();return this.bitwiseTo(r,lt,l),l}function Mt(r,l){return r^l}function it(r){var l=f();return this.bitwiseTo(r,Mt,l),l}function st(r,l){return r&~l}function vt(r){var l=f();return this.bitwiseTo(r,st,l),l}function U(){for(var r=f(),l=0;l<this.t;++l)r[l]=this.DM&~this[l];return r.t=this.t,r.s=~this.s,r}function ot(r){var l=f();return r<0?this.rShiftTo(-r,l):this.lShiftTo(r,l),l}function j(r){var l=f();return r<0?this.lShiftTo(-r,l):this.rShiftTo(r,l),l}function St(r){if(r==0)return-1;var l=0;return(r&65535)==0&&(r>>=16,l+=16),(r&255)==0&&(r>>=8,l+=8),(r&15)==0&&(r>>=4,l+=4),(r&3)==0&&(r>>=2,l+=2),(r&1)==0&&++l,l}function _t(){for(var r=0;r<this.t;++r)if(this[r]!=0)return r*this.DB+St(this[r]);return this.s<0?this.t*this.DB:-1}function yt(r){for(var l=0;r!=0;)r&=r-1,++l;return l}function Ut(){for(var r=0,l=this.s&this.DM,u=0;u<this.t;++u)r+=yt(this[u]^l);return r}function ne(r){var l=Math.floor(r/this.DB);return l>=this.t?this.s!=0:(this[l]&1<<r%this.DB)!=0}function gt(r,l){var u=h.ONE.shiftLeft(r);return this.bitwiseTo(u,l,u),u}function zt(r){return this.changeBit(r,lt)}function ee(r){return this.changeBit(r,st)}function At(r){return this.changeBit(r,Mt)}function fe(r,l){for(var u=0,d=0,_=Math.min(r.t,this.t);u<_;)d+=this[u]+r[u],l[u++]=d&this.DM,d>>=this.DB;if(r.t<this.t){for(d+=r.s;u<this.t;)d+=this[u],l[u++]=d&this.DM,d>>=this.DB;d+=this.s}else{for(d+=this.s;u<r.t;)d+=r[u],l[u++]=d&this.DM,d>>=this.DB;d+=r.s}l.s=d<0?-1:0,d>0?l[u++]=d:d<-1&&(l[u++]=this.DV+d),l.t=u,l.clamp()}function Ne(r){var l=f();return this.addTo(r,l),l}function Wn(r){var l=f();return this.subTo(r,l),l}function bo(r){var l=f();return this.multiplyTo(r,l),l}function dr(){var r=f();return this.squareTo(r),r}function Hl(r){var l=f();return this.divRemTo(r,l,null),l}function To(r){var l=f();return this.divRemTo(r,null,l),l}function Eo(r){var l=f(),u=f();return this.divRemTo(r,l,u),new Array(l,u)}function ii(r){this[this.t]=this.am(0,r-1,this,0,0,this.t),++this.t,this.clamp()}function pr(r,l){if(r!=0){for(;this.t<=l;)this[this.t++]=0;for(this[l]+=r;this[l]>=this.DV;)this[l]-=this.DV,++l>=this.t&&(this[this.t++]=0),++this[l]}}function Ci(){}function mr(r){return r}function vs(r,l,u){r.multiplyTo(l,u)}function Ao(r,l){r.squareTo(l)}Ci.prototype.convert=mr,Ci.prototype.revert=mr,Ci.prototype.mulTo=vs,Ci.prototype.sqrTo=Ao;function wo(r){return this.exp(r,new Ci)}function qi(r,l,u){var d=Math.min(this.t+r.t,l);for(u.s=0,u.t=d;d>0;)u[--d]=0;var _;for(_=u.t-this.t;d<_;++d)u[d+this.t]=this.am(0,r[d],u,d,0,this.t);for(_=Math.min(r.t,l);d<_;++d)this.am(0,r[d],u,d,0,l-d);u.clamp()}function Gl(r,l,u){--l;var d=u.t=this.t+r.t-l;for(u.s=0;--d>=0;)u[d]=0;for(d=Math.max(l-this.t,0);d<r.t;++d)u[this.t+d-l]=this.am(l-d,r[d],u,0,0,this.t+d-l);u.clamp(),u.drShiftTo(1,u)}function si(r){this.r2=f(),this.q3=f(),h.ONE.dlShiftTo(2*r.t,this.r2),this.mu=this.r2.divide(r),this.m=r}function Co(r){if(r.s<0||r.t>2*this.m.t)return r.mod(this.m);if(r.compareTo(this.m)<0)return r;var l=f();return r.copyTo(l),this.reduce(l),l}function Vl(r){return r}function Xl(r){for(r.drShiftTo(this.m.t-1,this.r2),r.t>this.m.t+1&&(r.t=this.m.t+1,r.clamp()),this.mu.multiplyUpperTo(this.r2,this.m.t+1,this.q3),this.m.multiplyLowerTo(this.q3,this.m.t+1,this.r2);r.compareTo(this.r2)<0;)r.dAddOffset(1,this.m.t+1);for(r.subTo(this.r2,r);r.compareTo(this.m)>=0;)r.subTo(this.m,r)}function Wl(r,l){r.squareTo(l),this.reduce(l)}function Po(r,l,u){r.multiplyTo(l,u),this.reduce(u)}si.prototype.convert=Co,si.prototype.revert=Vl,si.prototype.reduce=Xl,si.prototype.mulTo=Po,si.prototype.sqrTo=Wl;function I(r,l){var u=r.bitLength(),d,_=L(1),T;if(u<=0)return _;u<18?d=1:u<48?d=3:u<144?d=4:u<768?d=5:d=6,u<8?T=new nt(l):l.isEven()?T=new si(l):T=new kt(l);var C=new Array,F=3,O=d-1,Z=(1<<d)-1;if(C[1]=T.convert(this),d>1){var ft=f();for(T.sqrTo(C[1],ft);F<=Z;)C[F]=f(),T.mulTo(ft,C[F-2],C[F]),F+=2}var rt=r.t-1,ut,It=!0,Wt=f(),Ft;for(u=et(r[rt])-1;rt>=0;){for(u>=O?ut=r[rt]>>u-O&Z:(ut=(r[rt]&(1<<u+1)-1)<<O-u,rt>0&&(ut|=r[rt-1]>>this.DB+u-O)),F=d;(ut&1)==0;)ut>>=1,--F;if((u-=F)<0&&(u+=this.DB,--rt),It)C[ut].copyTo(_),It=!1;else{for(;F>1;)T.sqrTo(_,Wt),T.sqrTo(Wt,_),F-=2;F>0?T.sqrTo(_,Wt):(Ft=_,_=Wt,Wt=Ft),T.mulTo(Wt,C[ut],_)}for(;rt>=0&&(r[rt]&1<<u)==0;)T.sqrTo(_,Wt),Ft=_,_=Wt,Wt=Ft,--u<0&&(u=this.DB-1,--rt)}return T.revert(_)}function B(r){var l=this.s<0?this.negate():this.clone(),u=r.s<0?r.negate():r.clone();if(l.compareTo(u)<0){var d=l;l=u,u=d}var _=l.getLowestSetBit(),T=u.getLowestSetBit();if(T<0)return l;for(_<T&&(T=_),T>0&&(l.rShiftTo(T,l),u.rShiftTo(T,u));l.signum()>0;)(_=l.getLowestSetBit())>0&&l.rShiftTo(_,l),(_=u.getLowestSetBit())>0&&u.rShiftTo(_,u),l.compareTo(u)>=0?(l.subTo(u,l),l.rShiftTo(1,l)):(u.subTo(l,u),u.rShiftTo(1,u));return T>0&&u.lShiftTo(T,u),u}function J(r){if(r<=0)return 0;var l=this.DV%r,u=this.s<0?r-1:0;if(this.t>0)if(l==0)u=this[0]%r;else for(var d=this.t-1;d>=0;--d)u=(l*u+this[d])%r;return u}function Y(r){var l=r.isEven();if(this.isEven()&&l||r.signum()==0)return h.ZERO;for(var u=r.clone(),d=this.clone(),_=L(1),T=L(0),C=L(0),F=L(1);u.signum()!=0;){for(;u.isEven();)u.rShiftTo(1,u),l?((!_.isEven()||!T.isEven())&&(_.addTo(this,_),T.subTo(r,T)),_.rShiftTo(1,_)):T.isEven()||T.subTo(r,T),T.rShiftTo(1,T);for(;d.isEven();)d.rShiftTo(1,d),l?((!C.isEven()||!F.isEven())&&(C.addTo(this,C),F.subTo(r,F)),C.rShiftTo(1,C)):F.isEven()||F.subTo(r,F),F.rShiftTo(1,F);u.compareTo(d)>=0?(u.subTo(d,u),l&&_.subTo(C,_),T.subTo(F,T)):(d.subTo(u,d),l&&C.subTo(_,C),F.subTo(T,F))}if(d.compareTo(h.ONE)!=0)return h.ZERO;if(F.compareTo(r)>=0)return F.subtract(r);if(F.signum()<0)F.addTo(r,F);else return F;return F.signum()<0?F.add(r):F}var X=[2,3,5,7,11,13,17,19,23,29,31,37,41,43,47,53,59,61,67,71,73,79,83,89,97,101,103,107,109,113,127,131,137,139,149,151,157,163,167,173,179,181,191,193,197,199,211,223,227,229,233,239,241,251,257,263,269,271,277,281,283,293,307,311,313,317,331,337,347,349,353,359,367,373,379,383,389,397,401,409,419,421,431,433,439,443,449,457,461,463,467,479,487,491,499,503,509,521,523,541,547,557,563,569,571,577,587,593,599,601,607,613,617,619,631,641,643,647,653,659,661,673,677,683,691,701,709,719,727,733,739,743,751,757,761,769,773,787,797,809,811,821,823,827,829,839,853,857,859,863,877,881,883,887,907,911,919,929,937,941,947,953,967,971,977,983,991,997],Tt=(1<<26)/X[X.length-1];function Rt(r){var l,u=this.abs();if(u.t==1&&u[0]<=X[X.length-1]){for(l=0;l<X.length;++l)if(u[0]==X[l])return!0;return!1}if(u.isEven())return!1;for(l=1;l<X.length;){for(var d=X[l],_=l+1;_<X.length&&d<Tt;)d*=X[_++];for(d=u.modInt(d);l<_;)if(d%X[l++]==0)return!1}return u.millerRabin(r)}function bt(r){var l=this.subtract(h.ONE),u=l.getLowestSetBit();if(u<=0)return!1;var d=l.shiftRight(u);r=r+1>>1,r>X.length&&(r=X.length);for(var _=f(),T=0;T<r;++T){_.fromInt(X[Math.floor(Math.random()*X.length)]);var C=_.modPow(d,this);if(C.compareTo(h.ONE)!=0&&C.compareTo(l)!=0){for(var F=1;F++<u&&C.compareTo(l)!=0;)if(C=C.modPowInt(2,this),C.compareTo(h.ONE)==0)return!1;if(C.compareTo(l)!=0)return!1}}return!0}h.prototype.chunkSize=H,h.prototype.toRadix=ve,h.prototype.fromRadix=Se,h.prototype.fromNumber=Et,h.prototype.bitwiseTo=w,h.prototype.changeBit=gt,h.prototype.addTo=fe,h.prototype.dMultiply=ii,h.prototype.dAddOffset=pr,h.prototype.multiplyLowerTo=qi,h.prototype.multiplyUpperTo=Gl,h.prototype.modInt=J,h.prototype.millerRabin=bt,h.prototype.clone=Le,h.prototype.intValue=ln,h.prototype.byteValue=cn,h.prototype.shortValue=hn,h.prototype.signum=un,h.prototype.toByteArray=Pe,h.prototype.equals=Vt,h.prototype.min=qt,h.prototype.max=D,h.prototype.and=pt,h.prototype.or=xt,h.prototype.xor=it,h.prototype.andNot=vt,h.prototype.not=U,h.prototype.shiftLeft=ot,h.prototype.shiftRight=j,h.prototype.getLowestSetBit=_t,h.prototype.bitCount=Ut,h.prototype.testBit=ne,h.prototype.setBit=zt,h.prototype.clearBit=ee,h.prototype.flipBit=At,h.prototype.add=Ne,h.prototype.subtract=Wn,h.prototype.multiply=bo,h.prototype.divide=Hl,h.prototype.remainder=To,h.prototype.divideAndRemainder=Eo,h.prototype.modPow=I,h.prototype.modInverse=Y,h.prototype.pow=wo,h.prototype.gcd=B,h.prototype.isProbablePrime=Rt,h.prototype.square=dr;var ht=h;ht.prototype.IsNegative=function(){return this.compareTo(ht.ZERO)==-1},ht.op_Equality=function(r,l){return r.compareTo(l)==0},ht.op_Inequality=function(r,l){return r.compareTo(l)!=0},ht.op_GreaterThan=function(r,l){return r.compareTo(l)>0},ht.op_LessThan=function(r,l){return r.compareTo(l)<0},ht.op_Addition=function(r,l){return new ht(r,void 0,void 0).add(new ht(l,void 0,void 0))},ht.op_Subtraction=function(r,l){return new ht(r,void 0,void 0).subtract(new ht(l,void 0,void 0))},ht.Int128Mul=function(r,l){return new ht(r,void 0,void 0).multiply(new ht(l,void 0,void 0))},ht.op_Division=function(r,l){return r.divide(l)},ht.prototype.ToDouble=function(){return parseFloat(this.toString())};var Dt=function(r,l){var u;if(typeof Object.getOwnPropertyNames>"u"){for(u in l.prototype)(typeof r.prototype[u]>"u"||r.prototype[u]===Object.prototype[u])&&(r.prototype[u]=l.prototype[u]);for(u in l)typeof r[u]>"u"&&(r[u]=l[u]);r.$baseCtor=l}else{for(var d=Object.getOwnPropertyNames(l.prototype),_=0;_<d.length;_++)typeof Object.getOwnPropertyDescriptor(r.prototype,d[_])>"u"&&Object.defineProperty(r.prototype,d[_],Object.getOwnPropertyDescriptor(l.prototype,d[_]));for(u in l)typeof r[u]>"u"&&(r[u]=l[u]);r.$baseCtor=l}};n.Path=function(){return[]},n.Path.prototype.push=Array.prototype.push,n.Paths=function(){return[]},n.Paths.prototype.push=Array.prototype.push,n.DoublePoint=function(){var r=arguments;this.X=0,this.Y=0,r.length===1?(this.X=r[0].X,this.Y=r[0].Y):r.length===2&&(this.X=r[0],this.Y=r[1])},n.DoublePoint0=function(){this.X=0,this.Y=0},n.DoublePoint0.prototype=n.DoublePoint.prototype,n.DoublePoint1=function(r){this.X=r.X,this.Y=r.Y},n.DoublePoint1.prototype=n.DoublePoint.prototype,n.DoublePoint2=function(r,l){this.X=r,this.Y=l},n.DoublePoint2.prototype=n.DoublePoint.prototype,n.PolyNode=function(){this.m_Parent=null,this.m_polygon=new n.Path,this.m_Index=0,this.m_jointype=0,this.m_endtype=0,this.m_Childs=[],this.IsOpen=!1},n.PolyNode.prototype.IsHoleNode=function(){for(var r=!0,l=this.m_Parent;l!==null;)r=!r,l=l.m_Parent;return r},n.PolyNode.prototype.ChildCount=function(){return this.m_Childs.length},n.PolyNode.prototype.Contour=function(){return this.m_polygon},n.PolyNode.prototype.AddChild=function(r){var l=this.m_Childs.length;this.m_Childs.push(r),r.m_Parent=this,r.m_Index=l},n.PolyNode.prototype.GetNext=function(){return this.m_Childs.length>0?this.m_Childs[0]:this.GetNextSiblingUp()},n.PolyNode.prototype.GetNextSiblingUp=function(){return this.m_Parent===null?null:this.m_Index===this.m_Parent.m_Childs.length-1?this.m_Parent.GetNextSiblingUp():this.m_Parent.m_Childs[this.m_Index+1]},n.PolyNode.prototype.Childs=function(){return this.m_Childs},n.PolyNode.prototype.Parent=function(){return this.m_Parent},n.PolyNode.prototype.IsHole=function(){return this.IsHoleNode()},n.PolyTree=function(){this.m_AllPolys=[],n.PolyNode.call(this)},n.PolyTree.prototype.Clear=function(){for(var r=0,l=this.m_AllPolys.length;r<l;r++)this.m_AllPolys[r]=null;this.m_AllPolys.length=0,this.m_Childs.length=0},n.PolyTree.prototype.GetFirst=function(){return this.m_Childs.length>0?this.m_Childs[0]:null},n.PolyTree.prototype.Total=function(){var r=this.m_AllPolys.length;return r>0&&this.m_Childs[0]!==this.m_AllPolys[0]&&r--,r},Dt(n.PolyTree,n.PolyNode),n.Math_Abs_Int64=n.Math_Abs_Int32=n.Math_Abs_Double=function(r){return Math.abs(r)},n.Math_Max_Int32_Int32=function(r,l){return Math.max(r,l)},s.msie||s.opera||s.safari?n.Cast_Int32=function(r){return r|0}:n.Cast_Int32=function(r){return~~r},typeof Number.toInteger>"u"&&(Number.toInteger=null),s.chrome?n.Cast_Int64=function(r){return r<-2147483648||r>2147483647?r<0?Math.ceil(r):Math.floor(r):~~r}:s.firefox&&typeof Number.toInteger=="function"?n.Cast_Int64=function(r){return Number.toInteger(r)}:s.msie7||s.msie8?n.Cast_Int64=function(r){return parseInt(r,10)}:s.msie?n.Cast_Int64=function(r){return r<-2147483648||r>2147483647?r<0?Math.ceil(r):Math.floor(r):r|0}:n.Cast_Int64=function(r){return r<0?Math.ceil(r):Math.floor(r)},n.Clear=function(r){r.length=0},n.PI=3.141592653589793,n.PI2=2*3.141592653589793,n.IntPoint=function(){var r=arguments,l=r.length;if(this.X=0,this.Y=0,n.use_xyz)if(this.Z=0,l===3)this.X=r[0],this.Y=r[1],this.Z=r[2];else if(l===2)this.X=r[0],this.Y=r[1],this.Z=0;else if(l===1)if(r[0]instanceof n.DoublePoint){var u=r[0];this.X=n.Clipper.Round(u.X),this.Y=n.Clipper.Round(u.Y),this.Z=0}else{var d=r[0];typeof d.Z>"u"&&(d.Z=0),this.X=d.X,this.Y=d.Y,this.Z=d.Z}else this.X=0,this.Y=0,this.Z=0;else if(l===2)this.X=r[0],this.Y=r[1];else if(l===1)if(r[0]instanceof n.DoublePoint){var u=r[0];this.X=n.Clipper.Round(u.X),this.Y=n.Clipper.Round(u.Y)}else{var d=r[0];this.X=d.X,this.Y=d.Y}else this.X=0,this.Y=0},n.IntPoint.op_Equality=function(r,l){return r.X===l.X&&r.Y===l.Y},n.IntPoint.op_Inequality=function(r,l){return r.X!==l.X||r.Y!==l.Y},n.IntPoint0=function(){this.X=0,this.Y=0,n.use_xyz&&(this.Z=0)},n.IntPoint0.prototype=n.IntPoint.prototype,n.IntPoint1=function(r){this.X=r.X,this.Y=r.Y,n.use_xyz&&(typeof r.Z>"u"?this.Z=0:this.Z=r.Z)},n.IntPoint1.prototype=n.IntPoint.prototype,n.IntPoint1dp=function(r){this.X=n.Clipper.Round(r.X),this.Y=n.Clipper.Round(r.Y),n.use_xyz&&(this.Z=0)},n.IntPoint1dp.prototype=n.IntPoint.prototype,n.IntPoint2=function(r,l,u){this.X=r,this.Y=l,n.use_xyz&&(typeof u>"u"?this.Z=0:this.Z=u)},n.IntPoint2.prototype=n.IntPoint.prototype,n.IntRect=function(){var r=arguments,l=r.length;if(l===4)this.left=r[0],this.top=r[1],this.right=r[2],this.bottom=r[3];else if(l===1){var u=r[0];this.left=u.left,this.top=u.top,this.right=u.right,this.bottom=u.bottom}else this.left=0,this.top=0,this.right=0,this.bottom=0},n.IntRect0=function(){this.left=0,this.top=0,this.right=0,this.bottom=0},n.IntRect0.prototype=n.IntRect.prototype,n.IntRect1=function(r){this.left=r.left,this.top=r.top,this.right=r.right,this.bottom=r.bottom},n.IntRect1.prototype=n.IntRect.prototype,n.IntRect4=function(r,l,u,d){this.left=r,this.top=l,this.right=u,this.bottom=d},n.IntRect4.prototype=n.IntRect.prototype,n.ClipType={ctIntersection:0,ctUnion:1,ctDifference:2,ctXor:3},n.PolyType={ptSubject:0,ptClip:1},n.PolyFillType={pftEvenOdd:0,pftNonZero:1,pftPositive:2,pftNegative:3},n.JoinType={jtSquare:0,jtRound:1,jtMiter:2},n.EndType={etOpenSquare:0,etOpenRound:1,etOpenButt:2,etClosedLine:3,etClosedPolygon:4},n.EdgeSide={esLeft:0,esRight:1},n.Direction={dRightToLeft:0,dLeftToRight:1},n.TEdge=function(){this.Bot=new n.IntPoint0,this.Curr=new n.IntPoint0,this.Top=new n.IntPoint0,this.Delta=new n.IntPoint0,this.Dx=0,this.PolyTyp=n.PolyType.ptSubject,this.Side=n.EdgeSide.esLeft,this.WindDelta=0,this.WindCnt=0,this.WindCnt2=0,this.OutIdx=0,this.Next=null,this.Prev=null,this.NextInLML=null,this.NextInAEL=null,this.PrevInAEL=null,this.NextInSEL=null,this.PrevInSEL=null},n.IntersectNode=function(){this.Edge1=null,this.Edge2=null,this.Pt=new n.IntPoint0},n.MyIntersectNodeSort=function(){},n.MyIntersectNodeSort.Compare=function(r,l){var u=l.Pt.Y-r.Pt.Y;return u>0?1:u<0?-1:0},n.LocalMinima=function(){this.Y=0,this.LeftBound=null,this.RightBound=null,this.Next=null},n.Scanbeam=function(){this.Y=0,this.Next=null},n.Maxima=function(){this.X=0,this.Next=null,this.Prev=null},n.OutRec=function(){this.Idx=0,this.IsHole=!1,this.IsOpen=!1,this.FirstLeft=null,this.Pts=null,this.BottomPt=null,this.PolyNode=null},n.OutPt=function(){this.Idx=0,this.Pt=new n.IntPoint0,this.Next=null,this.Prev=null},n.Join=function(){this.OutPt1=null,this.OutPt2=null,this.OffPt=new n.IntPoint0},n.ClipperBase=function(){this.m_MinimaList=null,this.m_CurrentLM=null,this.m_edges=new Array,this.m_UseFullRange=!1,this.m_HasOpenPaths=!1,this.PreserveCollinear=!1,this.m_Scanbeam=null,this.m_PolyOuts=null,this.m_ActiveEdges=null},n.ClipperBase.horizontal=-9007199254740992,n.ClipperBase.Skip=-2,n.ClipperBase.Unassigned=-1,n.ClipperBase.tolerance=1e-20,n.ClipperBase.loRange=47453132,n.ClipperBase.hiRange=0xfffffffffffff,n.ClipperBase.near_zero=function(r){return r>-n.ClipperBase.tolerance&&r<n.ClipperBase.tolerance},n.ClipperBase.IsHorizontal=function(r){return r.Delta.Y===0},n.ClipperBase.prototype.PointIsVertex=function(r,l){var u=l;do{if(n.IntPoint.op_Equality(u.Pt,r))return!0;u=u.Next}while(u!==l);return!1},n.ClipperBase.prototype.PointOnLineSegment=function(r,l,u,d){return d?r.X===l.X&&r.Y===l.Y||r.X===u.X&&r.Y===u.Y||r.X>l.X==r.X<u.X&&r.Y>l.Y==r.Y<u.Y&&ht.op_Equality(ht.Int128Mul(r.X-l.X,u.Y-l.Y),ht.Int128Mul(u.X-l.X,r.Y-l.Y)):r.X===l.X&&r.Y===l.Y||r.X===u.X&&r.Y===u.Y||r.X>l.X==r.X<u.X&&r.Y>l.Y==r.Y<u.Y&&(r.X-l.X)*(u.Y-l.Y)===(u.X-l.X)*(r.Y-l.Y)},n.ClipperBase.prototype.PointOnPolygon=function(r,l,u){for(var d=l;;){if(this.PointOnLineSegment(r,d.Pt,d.Next.Pt,u))return!0;if(d=d.Next,d===l)break}return!1},n.ClipperBase.prototype.SlopesEqual=n.ClipperBase.SlopesEqual=function(){var r=arguments,l=r.length,u,d,_,T,C,F,O;return l===3?(u=r[0],d=r[1],O=r[2],O?ht.op_Equality(ht.Int128Mul(u.Delta.Y,d.Delta.X),ht.Int128Mul(u.Delta.X,d.Delta.Y)):n.Cast_Int64(u.Delta.Y*d.Delta.X)===n.Cast_Int64(u.Delta.X*d.Delta.Y)):l===4?(_=r[0],T=r[1],C=r[2],O=r[3],O?ht.op_Equality(ht.Int128Mul(_.Y-T.Y,T.X-C.X),ht.Int128Mul(_.X-T.X,T.Y-C.Y)):n.Cast_Int64((_.Y-T.Y)*(T.X-C.X))-n.Cast_Int64((_.X-T.X)*(T.Y-C.Y))===0):(_=r[0],T=r[1],C=r[2],F=r[3],O=r[4],O?ht.op_Equality(ht.Int128Mul(_.Y-T.Y,C.X-F.X),ht.Int128Mul(_.X-T.X,C.Y-F.Y)):n.Cast_Int64((_.Y-T.Y)*(C.X-F.X))-n.Cast_Int64((_.X-T.X)*(C.Y-F.Y))===0)},n.ClipperBase.SlopesEqual3=function(r,l,u){return u?ht.op_Equality(ht.Int128Mul(r.Delta.Y,l.Delta.X),ht.Int128Mul(r.Delta.X,l.Delta.Y)):n.Cast_Int64(r.Delta.Y*l.Delta.X)===n.Cast_Int64(r.Delta.X*l.Delta.Y)},n.ClipperBase.SlopesEqual4=function(r,l,u,d){return d?ht.op_Equality(ht.Int128Mul(r.Y-l.Y,l.X-u.X),ht.Int128Mul(r.X-l.X,l.Y-u.Y)):n.Cast_Int64((r.Y-l.Y)*(l.X-u.X))-n.Cast_Int64((r.X-l.X)*(l.Y-u.Y))===0},n.ClipperBase.SlopesEqual5=function(r,l,u,d,_){return _?ht.op_Equality(ht.Int128Mul(r.Y-l.Y,u.X-d.X),ht.Int128Mul(r.X-l.X,u.Y-d.Y)):n.Cast_Int64((r.Y-l.Y)*(u.X-d.X))-n.Cast_Int64((r.X-l.X)*(u.Y-d.Y))===0},n.ClipperBase.prototype.Clear=function(){this.DisposeLocalMinimaList();for(var r=0,l=this.m_edges.length;r<l;++r){for(var u=0,d=this.m_edges[r].length;u<d;++u)this.m_edges[r][u]=null;n.Clear(this.m_edges[r])}n.Clear(this.m_edges),this.m_UseFullRange=!1,this.m_HasOpenPaths=!1},n.ClipperBase.prototype.DisposeLocalMinimaList=function(){for(;this.m_MinimaList!==null;){var r=this.m_MinimaList.Next;this.m_MinimaList=null,this.m_MinimaList=r}this.m_CurrentLM=null},n.ClipperBase.prototype.RangeTest=function(r,l){l.Value?(r.X>n.ClipperBase.hiRange||r.Y>n.ClipperBase.hiRange||-r.X>n.ClipperBase.hiRange||-r.Y>n.ClipperBase.hiRange)&&n.Error("Coordinate outside allowed range in RangeTest()."):(r.X>n.ClipperBase.loRange||r.Y>n.ClipperBase.loRange||-r.X>n.ClipperBase.loRange||-r.Y>n.ClipperBase.loRange)&&(l.Value=!0,this.RangeTest(r,l))},n.ClipperBase.prototype.InitEdge=function(r,l,u,d){r.Next=l,r.Prev=u,r.Curr.X=d.X,r.Curr.Y=d.Y,n.use_xyz&&(r.Curr.Z=d.Z),r.OutIdx=-1},n.ClipperBase.prototype.InitEdge2=function(r,l){r.Curr.Y>=r.Next.Curr.Y?(r.Bot.X=r.Curr.X,r.Bot.Y=r.Curr.Y,n.use_xyz&&(r.Bot.Z=r.Curr.Z),r.Top.X=r.Next.Curr.X,r.Top.Y=r.Next.Curr.Y,n.use_xyz&&(r.Top.Z=r.Next.Curr.Z)):(r.Top.X=r.Curr.X,r.Top.Y=r.Curr.Y,n.use_xyz&&(r.Top.Z=r.Curr.Z),r.Bot.X=r.Next.Curr.X,r.Bot.Y=r.Next.Curr.Y,n.use_xyz&&(r.Bot.Z=r.Next.Curr.Z)),this.SetDx(r),r.PolyTyp=l},n.ClipperBase.prototype.FindNextLocMin=function(r){for(var l;;){for(;n.IntPoint.op_Inequality(r.Bot,r.Prev.Bot)||n.IntPoint.op_Equality(r.Curr,r.Top);)r=r.Next;if(r.Dx!==n.ClipperBase.horizontal&&r.Prev.Dx!==n.ClipperBase.horizontal)break;for(;r.Prev.Dx===n.ClipperBase.horizontal;)r=r.Prev;for(l=r;r.Dx===n.ClipperBase.horizontal;)r=r.Next;if(r.Top.Y!==r.Prev.Bot.Y){l.Prev.Bot.X<r.Bot.X&&(r=l);break}}return r},n.ClipperBase.prototype.ProcessBound=function(r,l){var u,d=r,_;if(d.OutIdx===n.ClipperBase.Skip){if(r=d,l){for(;r.Top.Y===r.Next.Bot.Y;)r=r.Next;for(;r!==d&&r.Dx===n.ClipperBase.horizontal;)r=r.Prev}else{for(;r.Top.Y===r.Prev.Bot.Y;)r=r.Prev;for(;r!==d&&r.Dx===n.ClipperBase.horizontal;)r=r.Next}if(r===d)l?d=r.Next:d=r.Prev;else{l?r=d.Next:r=d.Prev;var T=new n.LocalMinima;T.Next=null,T.Y=r.Bot.Y,T.LeftBound=null,T.RightBound=r,r.WindDelta=0,d=this.ProcessBound(r,l),this.InsertLocalMinima(T)}return d}if(r.Dx===n.ClipperBase.horizontal&&(l?u=r.Prev:u=r.Next,u.Dx===n.ClipperBase.horizontal?u.Bot.X!==r.Bot.X&&u.Top.X!==r.Bot.X&&this.ReverseHorizontal(r):u.Bot.X!==r.Bot.X&&this.ReverseHorizontal(r)),u=r,l){for(;d.Top.Y===d.Next.Bot.Y&&d.Next.OutIdx!==n.ClipperBase.Skip;)d=d.Next;if(d.Dx===n.ClipperBase.horizontal&&d.Next.OutIdx!==n.ClipperBase.Skip){for(_=d;_.Prev.Dx===n.ClipperBase.horizontal;)_=_.Prev;_.Prev.Top.X>d.Next.Top.X&&(d=_.Prev)}for(;r!==d;)r.NextInLML=r.Next,r.Dx===n.ClipperBase.horizontal&&r!==u&&r.Bot.X!==r.Prev.Top.X&&this.ReverseHorizontal(r),r=r.Next;r.Dx===n.ClipperBase.horizontal&&r!==u&&r.Bot.X!==r.Prev.Top.X&&this.ReverseHorizontal(r),d=d.Next}else{for(;d.Top.Y===d.Prev.Bot.Y&&d.Prev.OutIdx!==n.ClipperBase.Skip;)d=d.Prev;if(d.Dx===n.ClipperBase.horizontal&&d.Prev.OutIdx!==n.ClipperBase.Skip){for(_=d;_.Next.Dx===n.ClipperBase.horizontal;)_=_.Next;(_.Next.Top.X===d.Prev.Top.X||_.Next.Top.X>d.Prev.Top.X)&&(d=_.Next)}for(;r!==d;)r.NextInLML=r.Prev,r.Dx===n.ClipperBase.horizontal&&r!==u&&r.Bot.X!==r.Next.Top.X&&this.ReverseHorizontal(r),r=r.Prev;r.Dx===n.ClipperBase.horizontal&&r!==u&&r.Bot.X!==r.Next.Top.X&&this.ReverseHorizontal(r),d=d.Prev}return d},n.ClipperBase.prototype.AddPath=function(r,l,u){n.use_lines?!u&&l===n.PolyType.ptClip&&n.Error("AddPath: Open paths must be subject."):u||n.Error("AddPath: Open paths have been disabled.");var d=r.length-1;if(u)for(;d>0&&n.IntPoint.op_Equality(r[d],r[0]);)--d;for(;d>0&&n.IntPoint.op_Equality(r[d],r[d-1]);)--d;if(u&&d<2||!u&&d<1)return!1;for(var _=new Array,T=0;T<=d;T++)_.push(new n.TEdge);var C=!0;_[1].Curr.X=r[1].X,_[1].Curr.Y=r[1].Y,n.use_xyz&&(_[1].Curr.Z=r[1].Z);var F={Value:this.m_UseFullRange};this.RangeTest(r[0],F),this.m_UseFullRange=F.Value,F.Value=this.m_UseFullRange,this.RangeTest(r[d],F),this.m_UseFullRange=F.Value,this.InitEdge(_[0],_[1],_[d],r[0]),this.InitEdge(_[d],_[0],_[d-1],r[d]);for(var T=d-1;T>=1;--T)F.Value=this.m_UseFullRange,this.RangeTest(r[T],F),this.m_UseFullRange=F.Value,this.InitEdge(_[T],_[T+1],_[T-1],r[T]);for(var O=_[0],Z=O,ft=O;;){if(Z.Curr===Z.Next.Curr&&(u||Z.Next!==O)){if(Z===Z.Next)break;Z===O&&(O=Z.Next),Z=this.RemoveEdge(Z),ft=Z;continue}if(Z.Prev===Z.Next)break;if(u&&n.ClipperBase.SlopesEqual4(Z.Prev.Curr,Z.Curr,Z.Next.Curr,this.m_UseFullRange)&&(!this.PreserveCollinear||!this.Pt2IsBetweenPt1AndPt3(Z.Prev.Curr,Z.Curr,Z.Next.Curr))){Z===O&&(O=Z.Next),Z=this.RemoveEdge(Z),Z=Z.Prev,ft=Z;continue}if(Z=Z.Next,Z===ft||!u&&Z.Next===O)break}if(!u&&Z===Z.Next||u&&Z.Prev===Z.Next)return!1;u||(this.m_HasOpenPaths=!0,O.Prev.OutIdx=n.ClipperBase.Skip),Z=O;do this.InitEdge2(Z,l),Z=Z.Next,C&&Z.Curr.Y!==O.Curr.Y&&(C=!1);while(Z!==O);if(C){if(u)return!1;Z.Prev.OutIdx=n.ClipperBase.Skip;var rt=new n.LocalMinima;for(rt.Next=null,rt.Y=Z.Bot.Y,rt.LeftBound=null,rt.RightBound=Z,rt.RightBound.Side=n.EdgeSide.esRight,rt.RightBound.WindDelta=0;Z.Bot.X!==Z.Prev.Top.X&&this.ReverseHorizontal(Z),Z.Next.OutIdx!==n.ClipperBase.Skip;)Z.NextInLML=Z.Next,Z=Z.Next;return this.InsertLocalMinima(rt),this.m_edges.push(_),!0}this.m_edges.push(_);var ut,It=null;for(n.IntPoint.op_Equality(Z.Prev.Bot,Z.Prev.Top)&&(Z=Z.Next);Z=this.FindNextLocMin(Z),Z!==It;){It===null&&(It=Z);var rt=new n.LocalMinima;rt.Next=null,rt.Y=Z.Bot.Y,Z.Dx<Z.Prev.Dx?(rt.LeftBound=Z.Prev,rt.RightBound=Z,ut=!1):(rt.LeftBound=Z,rt.RightBound=Z.Prev,ut=!0),rt.LeftBound.Side=n.EdgeSide.esLeft,rt.RightBound.Side=n.EdgeSide.esRight,u?rt.LeftBound.Next===rt.RightBound?rt.LeftBound.WindDelta=-1:rt.LeftBound.WindDelta=1:rt.LeftBound.WindDelta=0,rt.RightBound.WindDelta=-rt.LeftBound.WindDelta,Z=this.ProcessBound(rt.LeftBound,ut),Z.OutIdx===n.ClipperBase.Skip&&(Z=this.ProcessBound(Z,ut));var Wt=this.ProcessBound(rt.RightBound,!ut);Wt.OutIdx===n.ClipperBase.Skip&&(Wt=this.ProcessBound(Wt,!ut)),rt.LeftBound.OutIdx===n.ClipperBase.Skip?rt.LeftBound=null:rt.RightBound.OutIdx===n.ClipperBase.Skip&&(rt.RightBound=null),this.InsertLocalMinima(rt),ut||(Z=Wt)}return!0},n.ClipperBase.prototype.AddPaths=function(r,l,u){for(var d=!1,_=0,T=r.length;_<T;++_)this.AddPath(r[_],l,u)&&(d=!0);return d},n.ClipperBase.prototype.Pt2IsBetweenPt1AndPt3=function(r,l,u){return n.IntPoint.op_Equality(r,u)||n.IntPoint.op_Equality(r,l)||n.IntPoint.op_Equality(u,l)?!1:r.X!==u.X?l.X>r.X==l.X<u.X:l.Y>r.Y==l.Y<u.Y},n.ClipperBase.prototype.RemoveEdge=function(r){r.Prev.Next=r.Next,r.Next.Prev=r.Prev;var l=r.Next;return r.Prev=null,l},n.ClipperBase.prototype.SetDx=function(r){r.Delta.X=r.Top.X-r.Bot.X,r.Delta.Y=r.Top.Y-r.Bot.Y,r.Delta.Y===0?r.Dx=n.ClipperBase.horizontal:r.Dx=r.Delta.X/r.Delta.Y},n.ClipperBase.prototype.InsertLocalMinima=function(r){if(this.m_MinimaList===null)this.m_MinimaList=r;else if(r.Y>=this.m_MinimaList.Y)r.Next=this.m_MinimaList,this.m_MinimaList=r;else{for(var l=this.m_MinimaList;l.Next!==null&&r.Y<l.Next.Y;)l=l.Next;r.Next=l.Next,l.Next=r}},n.ClipperBase.prototype.PopLocalMinima=function(r,l){return l.v=this.m_CurrentLM,this.m_CurrentLM!==null&&this.m_CurrentLM.Y===r?(this.m_CurrentLM=this.m_CurrentLM.Next,!0):!1},n.ClipperBase.prototype.ReverseHorizontal=function(r){var l=r.Top.X;r.Top.X=r.Bot.X,r.Bot.X=l,n.use_xyz&&(l=r.Top.Z,r.Top.Z=r.Bot.Z,r.Bot.Z=l)},n.ClipperBase.prototype.Reset=function(){if(this.m_CurrentLM=this.m_MinimaList,this.m_CurrentLM!==null){this.m_Scanbeam=null;for(var r=this.m_MinimaList;r!==null;){this.InsertScanbeam(r.Y);var l=r.LeftBound;l!==null&&(l.Curr.X=l.Bot.X,l.Curr.Y=l.Bot.Y,n.use_xyz&&(l.Curr.Z=l.Bot.Z),l.OutIdx=n.ClipperBase.Unassigned),l=r.RightBound,l!==null&&(l.Curr.X=l.Bot.X,l.Curr.Y=l.Bot.Y,n.use_xyz&&(l.Curr.Z=l.Bot.Z),l.OutIdx=n.ClipperBase.Unassigned),r=r.Next}this.m_ActiveEdges=null}},n.ClipperBase.prototype.InsertScanbeam=function(r){if(this.m_Scanbeam===null)this.m_Scanbeam=new n.Scanbeam,this.m_Scanbeam.Next=null,this.m_Scanbeam.Y=r;else if(r>this.m_Scanbeam.Y){var l=new n.Scanbeam;l.Y=r,l.Next=this.m_Scanbeam,this.m_Scanbeam=l}else{for(var u=this.m_Scanbeam;u.Next!==null&&r<=u.Next.Y;)u=u.Next;if(r===u.Y)return;var d=new n.Scanbeam;d.Y=r,d.Next=u.Next,u.Next=d}},n.ClipperBase.prototype.PopScanbeam=function(r){return this.m_Scanbeam===null?(r.v=0,!1):(r.v=this.m_Scanbeam.Y,this.m_Scanbeam=this.m_Scanbeam.Next,!0)},n.ClipperBase.prototype.LocalMinimaPending=function(){return this.m_CurrentLM!==null},n.ClipperBase.prototype.CreateOutRec=function(){var r=new n.OutRec;return r.Idx=n.ClipperBase.Unassigned,r.IsHole=!1,r.IsOpen=!1,r.FirstLeft=null,r.Pts=null,r.BottomPt=null,r.PolyNode=null,this.m_PolyOuts.push(r),r.Idx=this.m_PolyOuts.length-1,r},n.ClipperBase.prototype.DisposeOutRec=function(r){var l=this.m_PolyOuts[r];l.Pts=null,l=null,this.m_PolyOuts[r]=null},n.ClipperBase.prototype.UpdateEdgeIntoAEL=function(r){r.NextInLML===null&&n.Error("UpdateEdgeIntoAEL: invalid call");var l=r.PrevInAEL,u=r.NextInAEL;return r.NextInLML.OutIdx=r.OutIdx,l!==null?l.NextInAEL=r.NextInLML:this.m_ActiveEdges=r.NextInLML,u!==null&&(u.PrevInAEL=r.NextInLML),r.NextInLML.Side=r.Side,r.NextInLML.WindDelta=r.WindDelta,r.NextInLML.WindCnt=r.WindCnt,r.NextInLML.WindCnt2=r.WindCnt2,r=r.NextInLML,r.Curr.X=r.Bot.X,r.Curr.Y=r.Bot.Y,r.PrevInAEL=l,r.NextInAEL=u,n.ClipperBase.IsHorizontal(r)||this.InsertScanbeam(r.Top.Y),r},n.ClipperBase.prototype.SwapPositionsInAEL=function(r,l){if(!(r.NextInAEL===r.PrevInAEL||l.NextInAEL===l.PrevInAEL)){if(r.NextInAEL===l){var u=l.NextInAEL;u!==null&&(u.PrevInAEL=r);var d=r.PrevInAEL;d!==null&&(d.NextInAEL=l),l.PrevInAEL=d,l.NextInAEL=r,r.PrevInAEL=l,r.NextInAEL=u}else if(l.NextInAEL===r){var _=r.NextInAEL;_!==null&&(_.PrevInAEL=l);var T=l.PrevInAEL;T!==null&&(T.NextInAEL=r),r.PrevInAEL=T,r.NextInAEL=l,l.PrevInAEL=r,l.NextInAEL=_}else{var C=r.NextInAEL,F=r.PrevInAEL;r.NextInAEL=l.NextInAEL,r.NextInAEL!==null&&(r.NextInAEL.PrevInAEL=r),r.PrevInAEL=l.PrevInAEL,r.PrevInAEL!==null&&(r.PrevInAEL.NextInAEL=r),l.NextInAEL=C,l.NextInAEL!==null&&(l.NextInAEL.PrevInAEL=l),l.PrevInAEL=F,l.PrevInAEL!==null&&(l.PrevInAEL.NextInAEL=l)}r.PrevInAEL===null?this.m_ActiveEdges=r:l.PrevInAEL===null&&(this.m_ActiveEdges=l)}},n.ClipperBase.prototype.DeleteFromAEL=function(r){var l=r.PrevInAEL,u=r.NextInAEL;l===null&&u===null&&r!==this.m_ActiveEdges||(l!==null?l.NextInAEL=u:this.m_ActiveEdges=u,u!==null&&(u.PrevInAEL=l),r.NextInAEL=null,r.PrevInAEL=null)},n.Clipper=function(r){typeof r>"u"&&(r=0),this.m_PolyOuts=null,this.m_ClipType=n.ClipType.ctIntersection,this.m_Scanbeam=null,this.m_Maxima=null,this.m_ActiveEdges=null,this.m_SortedEdges=null,this.m_IntersectList=null,this.m_IntersectNodeComparer=null,this.m_ExecuteLocked=!1,this.m_ClipFillType=n.PolyFillType.pftEvenOdd,this.m_SubjFillType=n.PolyFillType.pftEvenOdd,this.m_Joins=null,this.m_GhostJoins=null,this.m_UsingPolyTree=!1,this.ReverseSolution=!1,this.StrictlySimple=!1,n.ClipperBase.call(this),this.m_Scanbeam=null,this.m_Maxima=null,this.m_ActiveEdges=null,this.m_SortedEdges=null,this.m_IntersectList=new Array,this.m_IntersectNodeComparer=n.MyIntersectNodeSort.Compare,this.m_ExecuteLocked=!1,this.m_UsingPolyTree=!1,this.m_PolyOuts=new Array,this.m_Joins=new Array,this.m_GhostJoins=new Array,this.ReverseSolution=(1&r)!==0,this.StrictlySimple=(2&r)!==0,this.PreserveCollinear=(4&r)!==0,n.use_xyz&&(this.ZFillFunction=null)},n.Clipper.ioReverseSolution=1,n.Clipper.ioStrictlySimple=2,n.Clipper.ioPreserveCollinear=4,n.Clipper.prototype.Clear=function(){this.m_edges.length!==0&&(this.DisposeAllPolyPts(),n.ClipperBase.prototype.Clear.call(this))},n.Clipper.prototype.InsertMaxima=function(r){var l=new n.Maxima;if(l.X=r,this.m_Maxima===null)this.m_Maxima=l,this.m_Maxima.Next=null,this.m_Maxima.Prev=null;else if(r<this.m_Maxima.X)l.Next=this.m_Maxima,l.Prev=null,this.m_Maxima=l;else{for(var u=this.m_Maxima;u.Next!==null&&r>=u.Next.X;)u=u.Next;if(r===u.X)return;l.Next=u.Next,l.Prev=u,u.Next!==null&&(u.Next.Prev=l),u.Next=l}},n.Clipper.prototype.Execute=function(){var r=arguments,l=r.length,u=r[1]instanceof n.PolyTree;if(l===4&&!u){var d=r[0],_=r[1],T=r[2],C=r[3];if(this.m_ExecuteLocked)return!1;this.m_HasOpenPaths&&n.Error("Error: PolyTree struct is needed for open path clipping."),this.m_ExecuteLocked=!0,n.Clear(_),this.m_SubjFillType=T,this.m_ClipFillType=C,this.m_ClipType=d,this.m_UsingPolyTree=!1;try{var F=this.ExecuteInternal();F&&this.BuildResult(_)}finally{this.DisposeAllPolyPts(),this.m_ExecuteLocked=!1}return F}else if(l===4&&u){var d=r[0],O=r[1],T=r[2],C=r[3];if(this.m_ExecuteLocked)return!1;this.m_ExecuteLocked=!0,this.m_SubjFillType=T,this.m_ClipFillType=C,this.m_ClipType=d,this.m_UsingPolyTree=!0;try{var F=this.ExecuteInternal();F&&this.BuildResult2(O)}finally{this.DisposeAllPolyPts(),this.m_ExecuteLocked=!1}return F}else if(l===2&&!u){var d=r[0],_=r[1];return this.Execute(d,_,n.PolyFillType.pftEvenOdd,n.PolyFillType.pftEvenOdd)}else if(l===2&&u){var d=r[0],O=r[1];return this.Execute(d,O,n.PolyFillType.pftEvenOdd,n.PolyFillType.pftEvenOdd)}},n.Clipper.prototype.FixHoleLinkage=function(r){if(!(r.FirstLeft===null||r.IsHole!==r.FirstLeft.IsHole&&r.FirstLeft.Pts!==null)){for(var l=r.FirstLeft;l!==null&&(l.IsHole===r.IsHole||l.Pts===null);)l=l.FirstLeft;r.FirstLeft=l}},n.Clipper.prototype.ExecuteInternal=function(){try{this.Reset(),this.m_SortedEdges=null,this.m_Maxima=null;var r={},l={};if(!this.PopScanbeam(r))return!1;for(this.InsertLocalMinimaIntoAEL(r.v);this.PopScanbeam(l)||this.LocalMinimaPending();){if(this.ProcessHorizontals(),this.m_GhostJoins.length=0,!this.ProcessIntersections(l.v))return!1;this.ProcessEdgesAtTopOfScanbeam(l.v),r.v=l.v,this.InsertLocalMinimaIntoAEL(r.v)}var u,d,_;for(d=0,_=this.m_PolyOuts.length;d<_;d++)u=this.m_PolyOuts[d],!(u.Pts===null||u.IsOpen)&&(u.IsHole^this.ReverseSolution)==this.Area$1(u)>0&&this.ReversePolyPtLinks(u.Pts);for(this.JoinCommonEdges(),d=0,_=this.m_PolyOuts.length;d<_;d++)u=this.m_PolyOuts[d],u.Pts!==null&&(u.IsOpen?this.FixupOutPolyline(u):this.FixupOutPolygon(u));return this.StrictlySimple&&this.DoSimplePolygons(),!0}finally{this.m_Joins.length=0,this.m_GhostJoins.length=0}},n.Clipper.prototype.DisposeAllPolyPts=function(){for(var r=0,l=this.m_PolyOuts.length;r<l;++r)this.DisposeOutRec(r);n.Clear(this.m_PolyOuts)},n.Clipper.prototype.AddJoin=function(r,l,u){var d=new n.Join;d.OutPt1=r,d.OutPt2=l,d.OffPt.X=u.X,d.OffPt.Y=u.Y,n.use_xyz&&(d.OffPt.Z=u.Z),this.m_Joins.push(d)},n.Clipper.prototype.AddGhostJoin=function(r,l){var u=new n.Join;u.OutPt1=r,u.OffPt.X=l.X,u.OffPt.Y=l.Y,n.use_xyz&&(u.OffPt.Z=l.Z),this.m_GhostJoins.push(u)},n.Clipper.prototype.SetZ=function(r,l,u){if(this.ZFillFunction!==null){if(r.Z!==0||this.ZFillFunction===null)return;n.IntPoint.op_Equality(r,l.Bot)?r.Z=l.Bot.Z:n.IntPoint.op_Equality(r,l.Top)?r.Z=l.Top.Z:n.IntPoint.op_Equality(r,u.Bot)?r.Z=u.Bot.Z:n.IntPoint.op_Equality(r,u.Top)?r.Z=u.Top.Z:this.ZFillFunction(l.Bot,l.Top,u.Bot,u.Top,r)}},n.Clipper.prototype.InsertLocalMinimaIntoAEL=function(r){for(var l={},u,d;this.PopLocalMinima(r,l);){u=l.v.LeftBound,d=l.v.RightBound;var _=null;if(u===null?(this.InsertEdgeIntoAEL(d,null),this.SetWindingCount(d),this.IsContributing(d)&&(_=this.AddOutPt(d,d.Bot))):d===null?(this.InsertEdgeIntoAEL(u,null),this.SetWindingCount(u),this.IsContributing(u)&&(_=this.AddOutPt(u,u.Bot)),this.InsertScanbeam(u.Top.Y)):(this.InsertEdgeIntoAEL(u,null),this.InsertEdgeIntoAEL(d,u),this.SetWindingCount(u),d.WindCnt=u.WindCnt,d.WindCnt2=u.WindCnt2,this.IsContributing(u)&&(_=this.AddLocalMinPoly(u,d,u.Bot)),this.InsertScanbeam(u.Top.Y)),d!==null&&(n.ClipperBase.IsHorizontal(d)?(d.NextInLML!==null&&this.InsertScanbeam(d.NextInLML.Top.Y),this.AddEdgeToSEL(d)):this.InsertScanbeam(d.Top.Y)),!(u===null||d===null)){if(_!==null&&n.ClipperBase.IsHorizontal(d)&&this.m_GhostJoins.length>0&&d.WindDelta!==0)for(var T=0,C=this.m_GhostJoins.length;T<C;T++){var F=this.m_GhostJoins[T];this.HorzSegmentsOverlap(F.OutPt1.Pt.X,F.OffPt.X,d.Bot.X,d.Top.X)&&this.AddJoin(F.OutPt1,_,F.OffPt)}if(u.OutIdx>=0&&u.PrevInAEL!==null&&u.PrevInAEL.Curr.X===u.Bot.X&&u.PrevInAEL.OutIdx>=0&&n.ClipperBase.SlopesEqual5(u.PrevInAEL.Curr,u.PrevInAEL.Top,u.Curr,u.Top,this.m_UseFullRange)&&u.WindDelta!==0&&u.PrevInAEL.WindDelta!==0){var O=this.AddOutPt(u.PrevInAEL,u.Bot);this.AddJoin(_,O,u.Top)}if(u.NextInAEL!==d){if(d.OutIdx>=0&&d.PrevInAEL.OutIdx>=0&&n.ClipperBase.SlopesEqual5(d.PrevInAEL.Curr,d.PrevInAEL.Top,d.Curr,d.Top,this.m_UseFullRange)&&d.WindDelta!==0&&d.PrevInAEL.WindDelta!==0){var O=this.AddOutPt(d.PrevInAEL,d.Bot);this.AddJoin(_,O,d.Top)}var Z=u.NextInAEL;if(Z!==null)for(;Z!==d;)this.IntersectEdges(d,Z,u.Curr),Z=Z.NextInAEL}}}},n.Clipper.prototype.InsertEdgeIntoAEL=function(r,l){if(this.m_ActiveEdges===null)r.PrevInAEL=null,r.NextInAEL=null,this.m_ActiveEdges=r;else if(l===null&&this.E2InsertsBeforeE1(this.m_ActiveEdges,r))r.PrevInAEL=null,r.NextInAEL=this.m_ActiveEdges,this.m_ActiveEdges.PrevInAEL=r,this.m_ActiveEdges=r;else{for(l===null&&(l=this.m_ActiveEdges);l.NextInAEL!==null&&!this.E2InsertsBeforeE1(l.NextInAEL,r);)l=l.NextInAEL;r.NextInAEL=l.NextInAEL,l.NextInAEL!==null&&(l.NextInAEL.PrevInAEL=r),r.PrevInAEL=l,l.NextInAEL=r}},n.Clipper.prototype.E2InsertsBeforeE1=function(r,l){return l.Curr.X===r.Curr.X?l.Top.Y>r.Top.Y?l.Top.X<n.Clipper.TopX(r,l.Top.Y):r.Top.X>n.Clipper.TopX(l,r.Top.Y):l.Curr.X<r.Curr.X},n.Clipper.prototype.IsEvenOddFillType=function(r){return r.PolyTyp===n.PolyType.ptSubject?this.m_SubjFillType===n.PolyFillType.pftEvenOdd:this.m_ClipFillType===n.PolyFillType.pftEvenOdd},n.Clipper.prototype.IsEvenOddAltFillType=function(r){return r.PolyTyp===n.PolyType.ptSubject?this.m_ClipFillType===n.PolyFillType.pftEvenOdd:this.m_SubjFillType===n.PolyFillType.pftEvenOdd},n.Clipper.prototype.IsContributing=function(r){var l,u;switch(r.PolyTyp===n.PolyType.ptSubject?(l=this.m_SubjFillType,u=this.m_ClipFillType):(l=this.m_ClipFillType,u=this.m_SubjFillType),l){case n.PolyFillType.pftEvenOdd:if(r.WindDelta===0&&r.WindCnt!==1)return!1;break;case n.PolyFillType.pftNonZero:if(Math.abs(r.WindCnt)!==1)return!1;break;case n.PolyFillType.pftPositive:if(r.WindCnt!==1)return!1;break;default:if(r.WindCnt!==-1)return!1;break}switch(this.m_ClipType){case n.ClipType.ctIntersection:switch(u){case n.PolyFillType.pftEvenOdd:case n.PolyFillType.pftNonZero:return r.WindCnt2!==0;case n.PolyFillType.pftPositive:return r.WindCnt2>0;default:return r.WindCnt2<0}case n.ClipType.ctUnion:switch(u){case n.PolyFillType.pftEvenOdd:case n.PolyFillType.pftNonZero:return r.WindCnt2===0;case n.PolyFillType.pftPositive:return r.WindCnt2<=0;default:return r.WindCnt2>=0}case n.ClipType.ctDifference:if(r.PolyTyp===n.PolyType.ptSubject)switch(u){case n.PolyFillType.pftEvenOdd:case n.PolyFillType.pftNonZero:return r.WindCnt2===0;case n.PolyFillType.pftPositive:return r.WindCnt2<=0;default:return r.WindCnt2>=0}else switch(u){case n.PolyFillType.pftEvenOdd:case n.PolyFillType.pftNonZero:return r.WindCnt2!==0;case n.PolyFillType.pftPositive:return r.WindCnt2>0;default:return r.WindCnt2<0}case n.ClipType.ctXor:if(r.WindDelta===0)switch(u){case n.PolyFillType.pftEvenOdd:case n.PolyFillType.pftNonZero:return r.WindCnt2===0;case n.PolyFillType.pftPositive:return r.WindCnt2<=0;default:return r.WindCnt2>=0}else return!0}return!0},n.Clipper.prototype.SetWindingCount=function(r){for(var l=r.PrevInAEL;l!==null&&(l.PolyTyp!==r.PolyTyp||l.WindDelta===0);)l=l.PrevInAEL;if(l===null){var u=r.PolyTyp===n.PolyType.ptSubject?this.m_SubjFillType:this.m_ClipFillType;r.WindDelta===0?r.WindCnt=u===n.PolyFillType.pftNegative?-1:1:r.WindCnt=r.WindDelta,r.WindCnt2=0,l=this.m_ActiveEdges}else if(r.WindDelta===0&&this.m_ClipType!==n.ClipType.ctUnion)r.WindCnt=1,r.WindCnt2=l.WindCnt2,l=l.NextInAEL;else if(this.IsEvenOddFillType(r)){if(r.WindDelta===0){for(var d=!0,_=l.PrevInAEL;_!==null;)_.PolyTyp===l.PolyTyp&&_.WindDelta!==0&&(d=!d),_=_.PrevInAEL;r.WindCnt=d?0:1}else r.WindCnt=r.WindDelta;r.WindCnt2=l.WindCnt2,l=l.NextInAEL}else l.WindCnt*l.WindDelta<0?Math.abs(l.WindCnt)>1?l.WindDelta*r.WindDelta<0?r.WindCnt=l.WindCnt:r.WindCnt=l.WindCnt+r.WindDelta:r.WindCnt=r.WindDelta===0?1:r.WindDelta:r.WindDelta===0?r.WindCnt=l.WindCnt<0?l.WindCnt-1:l.WindCnt+1:l.WindDelta*r.WindDelta<0?r.WindCnt=l.WindCnt:r.WindCnt=l.WindCnt+r.WindDelta,r.WindCnt2=l.WindCnt2,l=l.NextInAEL;if(this.IsEvenOddAltFillType(r))for(;l!==r;)l.WindDelta!==0&&(r.WindCnt2=r.WindCnt2===0?1:0),l=l.NextInAEL;else for(;l!==r;)r.WindCnt2+=l.WindDelta,l=l.NextInAEL},n.Clipper.prototype.AddEdgeToSEL=function(r){this.m_SortedEdges===null?(this.m_SortedEdges=r,r.PrevInSEL=null,r.NextInSEL=null):(r.NextInSEL=this.m_SortedEdges,r.PrevInSEL=null,this.m_SortedEdges.PrevInSEL=r,this.m_SortedEdges=r)},n.Clipper.prototype.PopEdgeFromSEL=function(r){if(r.v=this.m_SortedEdges,r.v===null)return!1;var l=r.v;return this.m_SortedEdges=r.v.NextInSEL,this.m_SortedEdges!==null&&(this.m_SortedEdges.PrevInSEL=null),l.NextInSEL=null,l.PrevInSEL=null,!0},n.Clipper.prototype.CopyAELToSEL=function(){var r=this.m_ActiveEdges;for(this.m_SortedEdges=r;r!==null;)r.PrevInSEL=r.PrevInAEL,r.NextInSEL=r.NextInAEL,r=r.NextInAEL},n.Clipper.prototype.SwapPositionsInSEL=function(r,l){if(!(r.NextInSEL===null&&r.PrevInSEL===null)&&!(l.NextInSEL===null&&l.PrevInSEL===null)){if(r.NextInSEL===l){var u=l.NextInSEL;u!==null&&(u.PrevInSEL=r);var d=r.PrevInSEL;d!==null&&(d.NextInSEL=l),l.PrevInSEL=d,l.NextInSEL=r,r.PrevInSEL=l,r.NextInSEL=u}else if(l.NextInSEL===r){var u=r.NextInSEL;u!==null&&(u.PrevInSEL=l);var d=l.PrevInSEL;d!==null&&(d.NextInSEL=r),r.PrevInSEL=d,r.NextInSEL=l,l.PrevInSEL=r,l.NextInSEL=u}else{var u=r.NextInSEL,d=r.PrevInSEL;r.NextInSEL=l.NextInSEL,r.NextInSEL!==null&&(r.NextInSEL.PrevInSEL=r),r.PrevInSEL=l.PrevInSEL,r.PrevInSEL!==null&&(r.PrevInSEL.NextInSEL=r),l.NextInSEL=u,l.NextInSEL!==null&&(l.NextInSEL.PrevInSEL=l),l.PrevInSEL=d,l.PrevInSEL!==null&&(l.PrevInSEL.NextInSEL=l)}r.PrevInSEL===null?this.m_SortedEdges=r:l.PrevInSEL===null&&(this.m_SortedEdges=l)}},n.Clipper.prototype.AddLocalMaxPoly=function(r,l,u){this.AddOutPt(r,u),l.WindDelta===0&&this.AddOutPt(l,u),r.OutIdx===l.OutIdx?(r.OutIdx=-1,l.OutIdx=-1):r.OutIdx<l.OutIdx?this.AppendPolygon(r,l):this.AppendPolygon(l,r)},n.Clipper.prototype.AddLocalMinPoly=function(r,l,u){var d,_,T;if(n.ClipperBase.IsHorizontal(l)||r.Dx>l.Dx?(d=this.AddOutPt(r,u),l.OutIdx=r.OutIdx,r.Side=n.EdgeSide.esLeft,l.Side=n.EdgeSide.esRight,_=r,_.PrevInAEL===l?T=l.PrevInAEL:T=_.PrevInAEL):(d=this.AddOutPt(l,u),r.OutIdx=l.OutIdx,r.Side=n.EdgeSide.esRight,l.Side=n.EdgeSide.esLeft,_=l,_.PrevInAEL===r?T=r.PrevInAEL:T=_.PrevInAEL),T!==null&&T.OutIdx>=0&&T.Top.Y<u.Y&&_.Top.Y<u.Y){var C=n.Clipper.TopX(T,u.Y),F=n.Clipper.TopX(_,u.Y);if(C===F&&_.WindDelta!==0&&T.WindDelta!==0&&n.ClipperBase.SlopesEqual5(new n.IntPoint2(C,u.Y),T.Top,new n.IntPoint2(F,u.Y),_.Top,this.m_UseFullRange)){var O=this.AddOutPt(T,u);this.AddJoin(d,O,_.Top)}}return d},n.Clipper.prototype.AddOutPt=function(r,l){if(r.OutIdx<0){var u=this.CreateOutRec();u.IsOpen=r.WindDelta===0;var d=new n.OutPt;return u.Pts=d,d.Idx=u.Idx,d.Pt.X=l.X,d.Pt.Y=l.Y,n.use_xyz&&(d.Pt.Z=l.Z),d.Next=d,d.Prev=d,u.IsOpen||this.SetHoleState(r,u),r.OutIdx=u.Idx,d}else{var u=this.m_PolyOuts[r.OutIdx],_=u.Pts,T=r.Side===n.EdgeSide.esLeft;if(T&&n.IntPoint.op_Equality(l,_.Pt))return _;if(!T&&n.IntPoint.op_Equality(l,_.Prev.Pt))return _.Prev;var d=new n.OutPt;return d.Idx=u.Idx,d.Pt.X=l.X,d.Pt.Y=l.Y,n.use_xyz&&(d.Pt.Z=l.Z),d.Next=_,d.Prev=_.Prev,d.Prev.Next=d,_.Prev=d,T&&(u.Pts=d),d}},n.Clipper.prototype.GetLastOutPt=function(r){var l=this.m_PolyOuts[r.OutIdx];return r.Side===n.EdgeSide.esLeft?l.Pts:l.Pts.Prev},n.Clipper.prototype.SwapPoints=function(r,l){var u=new n.IntPoint1(r.Value);r.Value.X=l.Value.X,r.Value.Y=l.Value.Y,n.use_xyz&&(r.Value.Z=l.Value.Z),l.Value.X=u.X,l.Value.Y=u.Y,n.use_xyz&&(l.Value.Z=u.Z)},n.Clipper.prototype.HorzSegmentsOverlap=function(r,l,u,d){var _;return r>l&&(_=r,r=l,l=_),u>d&&(_=u,u=d,d=_),r<d&&u<l},n.Clipper.prototype.SetHoleState=function(r,l){for(var u=r.PrevInAEL,d=null;u!==null;)u.OutIdx>=0&&u.WindDelta!==0&&(d===null?d=u:d.OutIdx===u.OutIdx&&(d=null)),u=u.PrevInAEL;d===null?(l.FirstLeft=null,l.IsHole=!1):(l.FirstLeft=this.m_PolyOuts[d.OutIdx],l.IsHole=!l.FirstLeft.IsHole)},n.Clipper.prototype.GetDx=function(r,l){return r.Y===l.Y?n.ClipperBase.horizontal:(l.X-r.X)/(l.Y-r.Y)},n.Clipper.prototype.FirstIsBottomPt=function(r,l){for(var u=r.Prev;n.IntPoint.op_Equality(u.Pt,r.Pt)&&u!==r;)u=u.Prev;var d=Math.abs(this.GetDx(r.Pt,u.Pt));for(u=r.Next;n.IntPoint.op_Equality(u.Pt,r.Pt)&&u!==r;)u=u.Next;var _=Math.abs(this.GetDx(r.Pt,u.Pt));for(u=l.Prev;n.IntPoint.op_Equality(u.Pt,l.Pt)&&u!==l;)u=u.Prev;var T=Math.abs(this.GetDx(l.Pt,u.Pt));for(u=l.Next;n.IntPoint.op_Equality(u.Pt,l.Pt)&&u!==l;)u=u.Next;var C=Math.abs(this.GetDx(l.Pt,u.Pt));return Math.max(d,_)===Math.max(T,C)&&Math.min(d,_)===Math.min(T,C)?this.Area(r)>0:d>=T&&d>=C||_>=T&&_>=C},n.Clipper.prototype.GetBottomPt=function(r){for(var l=null,u=r.Next;u!==r;)u.Pt.Y>r.Pt.Y?(r=u,l=null):u.Pt.Y===r.Pt.Y&&u.Pt.X<=r.Pt.X&&(u.Pt.X<r.Pt.X?(l=null,r=u):u.Next!==r&&u.Prev!==r&&(l=u)),u=u.Next;if(l!==null)for(;l!==u;)for(this.FirstIsBottomPt(u,l)||(r=l),l=l.Next;n.IntPoint.op_Inequality(l.Pt,r.Pt);)l=l.Next;return r},n.Clipper.prototype.GetLowermostRec=function(r,l){r.BottomPt===null&&(r.BottomPt=this.GetBottomPt(r.Pts)),l.BottomPt===null&&(l.BottomPt=this.GetBottomPt(l.Pts));var u=r.BottomPt,d=l.BottomPt;return u.Pt.Y>d.Pt.Y?r:u.Pt.Y<d.Pt.Y?l:u.Pt.X<d.Pt.X?r:u.Pt.X>d.Pt.X||u.Next===u?l:d.Next===d||this.FirstIsBottomPt(u,d)?r:l},n.Clipper.prototype.OutRec1RightOfOutRec2=function(r,l){do if(r=r.FirstLeft,r===l)return!0;while(r!==null);return!1},n.Clipper.prototype.GetOutRec=function(r){for(var l=this.m_PolyOuts[r];l!==this.m_PolyOuts[l.Idx];)l=this.m_PolyOuts[l.Idx];return l},n.Clipper.prototype.AppendPolygon=function(r,l){var u=this.m_PolyOuts[r.OutIdx],d=this.m_PolyOuts[l.OutIdx],_;this.OutRec1RightOfOutRec2(u,d)?_=d:this.OutRec1RightOfOutRec2(d,u)?_=u:_=this.GetLowermostRec(u,d);var T=u.Pts,C=T.Prev,F=d.Pts,O=F.Prev;r.Side===n.EdgeSide.esLeft?l.Side===n.EdgeSide.esLeft?(this.ReversePolyPtLinks(F),F.Next=T,T.Prev=F,C.Next=O,O.Prev=C,u.Pts=O):(O.Next=T,T.Prev=O,F.Prev=C,C.Next=F,u.Pts=F):l.Side===n.EdgeSide.esRight?(this.ReversePolyPtLinks(F),C.Next=O,O.Prev=C,F.Next=T,T.Prev=F):(C.Next=F,F.Prev=C,T.Prev=O,O.Next=T),u.BottomPt=null,_===d&&(d.FirstLeft!==u&&(u.FirstLeft=d.FirstLeft),u.IsHole=d.IsHole),d.Pts=null,d.BottomPt=null,d.FirstLeft=u;var Z=r.OutIdx,ft=l.OutIdx;r.OutIdx=-1,l.OutIdx=-1;for(var rt=this.m_ActiveEdges;rt!==null;){if(rt.OutIdx===ft){rt.OutIdx=Z,rt.Side=r.Side;break}rt=rt.NextInAEL}d.Idx=u.Idx},n.Clipper.prototype.ReversePolyPtLinks=function(r){if(r!==null){var l,u;l=r;do u=l.Next,l.Next=l.Prev,l.Prev=u,l=u;while(l!==r)}},n.Clipper.SwapSides=function(r,l){var u=r.Side;r.Side=l.Side,l.Side=u},n.Clipper.SwapPolyIndexes=function(r,l){var u=r.OutIdx;r.OutIdx=l.OutIdx,l.OutIdx=u},n.Clipper.prototype.IntersectEdges=function(r,l,u){var d=r.OutIdx>=0,_=l.OutIdx>=0;if(n.use_xyz&&this.SetZ(u,r,l),n.use_lines&&(r.WindDelta===0||l.WindDelta===0)){if(r.WindDelta===0&&l.WindDelta===0)return;r.PolyTyp===l.PolyTyp&&r.WindDelta!==l.WindDelta&&this.m_ClipType===n.ClipType.ctUnion?r.WindDelta===0?_&&(this.AddOutPt(r,u),d&&(r.OutIdx=-1)):d&&(this.AddOutPt(l,u),_&&(l.OutIdx=-1)):r.PolyTyp!==l.PolyTyp&&(r.WindDelta===0&&Math.abs(l.WindCnt)===1&&(this.m_ClipType!==n.ClipType.ctUnion||l.WindCnt2===0)?(this.AddOutPt(r,u),d&&(r.OutIdx=-1)):l.WindDelta===0&&Math.abs(r.WindCnt)===1&&(this.m_ClipType!==n.ClipType.ctUnion||r.WindCnt2===0)&&(this.AddOutPt(l,u),_&&(l.OutIdx=-1)));return}if(r.PolyTyp===l.PolyTyp)if(this.IsEvenOddFillType(r)){var T=r.WindCnt;r.WindCnt=l.WindCnt,l.WindCnt=T}else r.WindCnt+l.WindDelta===0?r.WindCnt=-r.WindCnt:r.WindCnt+=l.WindDelta,l.WindCnt-r.WindDelta===0?l.WindCnt=-l.WindCnt:l.WindCnt-=r.WindDelta;else this.IsEvenOddFillType(l)?r.WindCnt2=r.WindCnt2===0?1:0:r.WindCnt2+=l.WindDelta,this.IsEvenOddFillType(r)?l.WindCnt2=l.WindCnt2===0?1:0:l.WindCnt2-=r.WindDelta;var C,F,O,Z;r.PolyTyp===n.PolyType.ptSubject?(C=this.m_SubjFillType,O=this.m_ClipFillType):(C=this.m_ClipFillType,O=this.m_SubjFillType),l.PolyTyp===n.PolyType.ptSubject?(F=this.m_SubjFillType,Z=this.m_ClipFillType):(F=this.m_ClipFillType,Z=this.m_SubjFillType);var ft,rt;switch(C){case n.PolyFillType.pftPositive:ft=r.WindCnt;break;case n.PolyFillType.pftNegative:ft=-r.WindCnt;break;default:ft=Math.abs(r.WindCnt);break}switch(F){case n.PolyFillType.pftPositive:rt=l.WindCnt;break;case n.PolyFillType.pftNegative:rt=-l.WindCnt;break;default:rt=Math.abs(l.WindCnt);break}if(d&&_)ft!==0&&ft!==1||rt!==0&&rt!==1||r.PolyTyp!==l.PolyTyp&&this.m_ClipType!==n.ClipType.ctXor?this.AddLocalMaxPoly(r,l,u):(this.AddOutPt(r,u),this.AddOutPt(l,u),n.Clipper.SwapSides(r,l),n.Clipper.SwapPolyIndexes(r,l));else if(d)(rt===0||rt===1)&&(this.AddOutPt(r,u),n.Clipper.SwapSides(r,l),n.Clipper.SwapPolyIndexes(r,l));else if(_)(ft===0||ft===1)&&(this.AddOutPt(l,u),n.Clipper.SwapSides(r,l),n.Clipper.SwapPolyIndexes(r,l));else if((ft===0||ft===1)&&(rt===0||rt===1)){var ut,It;switch(O){case n.PolyFillType.pftPositive:ut=r.WindCnt2;break;case n.PolyFillType.pftNegative:ut=-r.WindCnt2;break;default:ut=Math.abs(r.WindCnt2);break}switch(Z){case n.PolyFillType.pftPositive:It=l.WindCnt2;break;case n.PolyFillType.pftNegative:It=-l.WindCnt2;break;default:It=Math.abs(l.WindCnt2);break}if(r.PolyTyp!==l.PolyTyp)this.AddLocalMinPoly(r,l,u);else if(ft===1&&rt===1)switch(this.m_ClipType){case n.ClipType.ctIntersection:ut>0&&It>0&&this.AddLocalMinPoly(r,l,u);break;case n.ClipType.ctUnion:ut<=0&&It<=0&&this.AddLocalMinPoly(r,l,u);break;case n.ClipType.ctDifference:(r.PolyTyp===n.PolyType.ptClip&&ut>0&&It>0||r.PolyTyp===n.PolyType.ptSubject&&ut<=0&&It<=0)&&this.AddLocalMinPoly(r,l,u);break;case n.ClipType.ctXor:this.AddLocalMinPoly(r,l,u);break}else n.Clipper.SwapSides(r,l)}},n.Clipper.prototype.DeleteFromSEL=function(r){var l=r.PrevInSEL,u=r.NextInSEL;l===null&&u===null&&r!==this.m_SortedEdges||(l!==null?l.NextInSEL=u:this.m_SortedEdges=u,u!==null&&(u.PrevInSEL=l),r.NextInSEL=null,r.PrevInSEL=null)},n.Clipper.prototype.ProcessHorizontals=function(){for(var r={};this.PopEdgeFromSEL(r);)this.ProcessHorizontal(r.v)},n.Clipper.prototype.GetHorzDirection=function(r,l){r.Bot.X<r.Top.X?(l.Left=r.Bot.X,l.Right=r.Top.X,l.Dir=n.Direction.dLeftToRight):(l.Left=r.Top.X,l.Right=r.Bot.X,l.Dir=n.Direction.dRightToLeft)},n.Clipper.prototype.ProcessHorizontal=function(r){var l={Dir:null,Left:null,Right:null};this.GetHorzDirection(r,l);for(var u=l.Dir,d=l.Left,_=l.Right,T=r.WindDelta===0,C=r,F=null;C.NextInLML!==null&&n.ClipperBase.IsHorizontal(C.NextInLML);)C=C.NextInLML;C.NextInLML===null&&(F=this.GetMaximaPair(C));var O=this.m_Maxima;if(O!==null)if(u===n.Direction.dLeftToRight){for(;O!==null&&O.X<=r.Bot.X;)O=O.Next;O!==null&&O.X>=C.Top.X&&(O=null)}else{for(;O.Next!==null&&O.Next.X<r.Bot.X;)O=O.Next;O.X<=C.Top.X&&(O=null)}for(var Z=null;;){for(var ft=r===C,rt=this.GetNextInAEL(r,u);rt!==null;){if(O!==null)if(u===n.Direction.dLeftToRight)for(;O!==null&&O.X<rt.Curr.X;)r.OutIdx>=0&&!T&&this.AddOutPt(r,new n.IntPoint2(O.X,r.Bot.Y)),O=O.Next;else for(;O!==null&&O.X>rt.Curr.X;)r.OutIdx>=0&&!T&&this.AddOutPt(r,new n.IntPoint2(O.X,r.Bot.Y)),O=O.Prev;if(u===n.Direction.dLeftToRight&&rt.Curr.X>_||u===n.Direction.dRightToLeft&&rt.Curr.X<d||rt.Curr.X===r.Top.X&&r.NextInLML!==null&&rt.Dx<r.NextInLML.Dx)break;if(r.OutIdx>=0&&!T){n.use_xyz&&(u===n.Direction.dLeftToRight?this.SetZ(rt.Curr,r,rt):this.SetZ(rt.Curr,rt,r)),Z=this.AddOutPt(r,rt.Curr);for(var ut=this.m_SortedEdges;ut!==null;){if(ut.OutIdx>=0&&this.HorzSegmentsOverlap(r.Bot.X,r.Top.X,ut.Bot.X,ut.Top.X)){var It=this.GetLastOutPt(ut);this.AddJoin(It,Z,ut.Top)}ut=ut.NextInSEL}this.AddGhostJoin(Z,r.Bot)}if(rt===F&&ft){r.OutIdx>=0&&this.AddLocalMaxPoly(r,F,r.Top),this.DeleteFromAEL(r),this.DeleteFromAEL(F);return}if(u===n.Direction.dLeftToRight){var Wt=new n.IntPoint2(rt.Curr.X,r.Curr.Y);this.IntersectEdges(r,rt,Wt)}else{var Wt=new n.IntPoint2(rt.Curr.X,r.Curr.Y);this.IntersectEdges(rt,r,Wt)}var Ft=this.GetNextInAEL(rt,u);this.SwapPositionsInAEL(r,rt),rt=Ft}if(r.NextInLML===null||!n.ClipperBase.IsHorizontal(r.NextInLML))break;r=this.UpdateEdgeIntoAEL(r),r.OutIdx>=0&&this.AddOutPt(r,r.Bot),l={Dir:u,Left:d,Right:_},this.GetHorzDirection(r,l),u=l.Dir,d=l.Left,_=l.Right}if(r.OutIdx>=0&&Z===null){Z=this.GetLastOutPt(r);for(var ut=this.m_SortedEdges;ut!==null;){if(ut.OutIdx>=0&&this.HorzSegmentsOverlap(r.Bot.X,r.Top.X,ut.Bot.X,ut.Top.X)){var It=this.GetLastOutPt(ut);this.AddJoin(It,Z,ut.Top)}ut=ut.NextInSEL}this.AddGhostJoin(Z,r.Top)}if(r.NextInLML!==null)if(r.OutIdx>=0){if(Z=this.AddOutPt(r,r.Top),r=this.UpdateEdgeIntoAEL(r),r.WindDelta===0)return;var $t=r.PrevInAEL,Ft=r.NextInAEL;if($t!==null&&$t.Curr.X===r.Bot.X&&$t.Curr.Y===r.Bot.Y&&$t.WindDelta===0&&$t.OutIdx>=0&&$t.Curr.Y>$t.Top.Y&&n.ClipperBase.SlopesEqual3(r,$t,this.m_UseFullRange)){var It=this.AddOutPt($t,r.Bot);this.AddJoin(Z,It,r.Top)}else if(Ft!==null&&Ft.Curr.X===r.Bot.X&&Ft.Curr.Y===r.Bot.Y&&Ft.WindDelta!==0&&Ft.OutIdx>=0&&Ft.Curr.Y>Ft.Top.Y&&n.ClipperBase.SlopesEqual3(r,Ft,this.m_UseFullRange)){var It=this.AddOutPt(Ft,r.Bot);this.AddJoin(Z,It,r.Top)}}else r=this.UpdateEdgeIntoAEL(r);else r.OutIdx>=0&&this.AddOutPt(r,r.Top),this.DeleteFromAEL(r)},n.Clipper.prototype.GetNextInAEL=function(r,l){return l===n.Direction.dLeftToRight?r.NextInAEL:r.PrevInAEL},n.Clipper.prototype.IsMinima=function(r){return r!==null&&r.Prev.NextInLML!==r&&r.Next.NextInLML!==r},n.Clipper.prototype.IsMaxima=function(r,l){return r!==null&&r.Top.Y===l&&r.NextInLML===null},n.Clipper.prototype.IsIntermediate=function(r,l){return r.Top.Y===l&&r.NextInLML!==null},n.Clipper.prototype.GetMaximaPair=function(r){return n.IntPoint.op_Equality(r.Next.Top,r.Top)&&r.Next.NextInLML===null?r.Next:n.IntPoint.op_Equality(r.Prev.Top,r.Top)&&r.Prev.NextInLML===null?r.Prev:null},n.Clipper.prototype.GetMaximaPairEx=function(r){var l=this.GetMaximaPair(r);return l===null||l.OutIdx===n.ClipperBase.Skip||l.NextInAEL===l.PrevInAEL&&!n.ClipperBase.IsHorizontal(l)?null:l},n.Clipper.prototype.ProcessIntersections=function(r){if(this.m_ActiveEdges===null)return!0;try{if(this.BuildIntersectList(r),this.m_IntersectList.length===0)return!0;if(this.m_IntersectList.length===1||this.FixupIntersectionOrder())this.ProcessIntersectList();else return!1}catch{this.m_SortedEdges=null,this.m_IntersectList.length=0,n.Error("ProcessIntersections error")}return this.m_SortedEdges=null,!0},n.Clipper.prototype.BuildIntersectList=function(r){if(this.m_ActiveEdges!==null){var l=this.m_ActiveEdges;for(this.m_SortedEdges=l;l!==null;)l.PrevInSEL=l.PrevInAEL,l.NextInSEL=l.NextInAEL,l.Curr.X=n.Clipper.TopX(l,r),l=l.NextInAEL;for(var u=!0;u&&this.m_SortedEdges!==null;){for(u=!1,l=this.m_SortedEdges;l.NextInSEL!==null;){var d=l.NextInSEL,_=new n.IntPoint0;if(l.Curr.X>d.Curr.X){this.IntersectPoint(l,d,_),_.Y<r&&(_=new n.IntPoint2(n.Clipper.TopX(l,r),r));var T=new n.IntersectNode;T.Edge1=l,T.Edge2=d,T.Pt.X=_.X,T.Pt.Y=_.Y,n.use_xyz&&(T.Pt.Z=_.Z),this.m_IntersectList.push(T),this.SwapPositionsInSEL(l,d),u=!0}else l=d}if(l.PrevInSEL!==null)l.PrevInSEL.NextInSEL=null;else break}this.m_SortedEdges=null}},n.Clipper.prototype.EdgesAdjacent=function(r){return r.Edge1.NextInSEL===r.Edge2||r.Edge1.PrevInSEL===r.Edge2},n.Clipper.IntersectNodeSort=function(r,l){return l.Pt.Y-r.Pt.Y},n.Clipper.prototype.FixupIntersectionOrder=function(){this.m_IntersectList.sort(this.m_IntersectNodeComparer),this.CopyAELToSEL();for(var r=this.m_IntersectList.length,l=0;l<r;l++){if(!this.EdgesAdjacent(this.m_IntersectList[l])){for(var u=l+1;u<r&&!this.EdgesAdjacent(this.m_IntersectList[u]);)u++;if(u===r)return!1;var d=this.m_IntersectList[l];this.m_IntersectList[l]=this.m_IntersectList[u],this.m_IntersectList[u]=d}this.SwapPositionsInSEL(this.m_IntersectList[l].Edge1,this.m_IntersectList[l].Edge2)}return!0},n.Clipper.prototype.ProcessIntersectList=function(){for(var r=0,l=this.m_IntersectList.length;r<l;r++){var u=this.m_IntersectList[r];this.IntersectEdges(u.Edge1,u.Edge2,u.Pt),this.SwapPositionsInAEL(u.Edge1,u.Edge2)}this.m_IntersectList.length=0};var Kt=function(r){return r<0?Math.ceil(r-.5):Math.round(r)},le=function(r){return r<0?Math.ceil(r-.5):Math.floor(r+.5)},Nt=function(r){return r<0?-Math.round(Math.abs(r)):Math.round(r)},ce=function(r){return r<0?(r-=.5,r<-2147483648?Math.ceil(r):r|0):(r+=.5,r>2147483647?Math.floor(r):r|0)};s.msie?n.Clipper.Round=Kt:s.chromium?n.Clipper.Round=Nt:s.safari?n.Clipper.Round=ce:n.Clipper.Round=le,n.Clipper.TopX=function(r,l){return l===r.Top.Y?r.Top.X:r.Bot.X+n.Clipper.Round(r.Dx*(l-r.Bot.Y))},n.Clipper.prototype.IntersectPoint=function(r,l,u){u.X=0,u.Y=0;var d,_;if(r.Dx===l.Dx){u.Y=r.Curr.Y,u.X=n.Clipper.TopX(r,u.Y);return}if(r.Delta.X===0)u.X=r.Bot.X,n.ClipperBase.IsHorizontal(l)?u.Y=l.Bot.Y:(_=l.Bot.Y-l.Bot.X/l.Dx,u.Y=n.Clipper.Round(u.X/l.Dx+_));else if(l.Delta.X===0)u.X=l.Bot.X,n.ClipperBase.IsHorizontal(r)?u.Y=r.Bot.Y:(d=r.Bot.Y-r.Bot.X/r.Dx,u.Y=n.Clipper.Round(u.X/r.Dx+d));else{d=r.Bot.X-r.Bot.Y*r.Dx,_=l.Bot.X-l.Bot.Y*l.Dx;var T=(_-d)/(r.Dx-l.Dx);u.Y=n.Clipper.Round(T),Math.abs(r.Dx)<Math.abs(l.Dx)?u.X=n.Clipper.Round(r.Dx*T+d):u.X=n.Clipper.Round(l.Dx*T+_)}if(u.Y<r.Top.Y||u.Y<l.Top.Y){if(r.Top.Y>l.Top.Y)return u.Y=r.Top.Y,u.X=n.Clipper.TopX(l,r.Top.Y),u.X<r.Top.X;u.Y=l.Top.Y,Math.abs(r.Dx)<Math.abs(l.Dx)?u.X=n.Clipper.TopX(r,u.Y):u.X=n.Clipper.TopX(l,u.Y)}u.Y>r.Curr.Y&&(u.Y=r.Curr.Y,Math.abs(r.Dx)>Math.abs(l.Dx)?u.X=n.Clipper.TopX(l,u.Y):u.X=n.Clipper.TopX(r,u.Y))},n.Clipper.prototype.ProcessEdgesAtTopOfScanbeam=function(r){for(var l=this.m_ActiveEdges;l!==null;){var u=this.IsMaxima(l,r);if(u){var d=this.GetMaximaPairEx(l);u=d===null||!n.ClipperBase.IsHorizontal(d)}if(u){this.StrictlySimple&&this.InsertMaxima(l.Top.X);var _=l.PrevInAEL;this.DoMaxima(l),_===null?l=this.m_ActiveEdges:l=_.NextInAEL}else{if(this.IsIntermediate(l,r)&&n.ClipperBase.IsHorizontal(l.NextInLML)?(l=this.UpdateEdgeIntoAEL(l),l.OutIdx>=0&&this.AddOutPt(l,l.Bot),this.AddEdgeToSEL(l)):(l.Curr.X=n.Clipper.TopX(l,r),l.Curr.Y=r),n.use_xyz&&(l.Top.Y===r?l.Curr.Z=l.Top.Z:l.Bot.Y===r?l.Curr.Z=l.Bot.Z:l.Curr.Z=0),this.StrictlySimple){var _=l.PrevInAEL;if(l.OutIdx>=0&&l.WindDelta!==0&&_!==null&&_.OutIdx>=0&&_.Curr.X===l.Curr.X&&_.WindDelta!==0){var T=new n.IntPoint1(l.Curr);n.use_xyz&&this.SetZ(T,_,l);var C=this.AddOutPt(_,T),F=this.AddOutPt(l,T);this.AddJoin(C,F,T)}}l=l.NextInAEL}}for(this.ProcessHorizontals(),this.m_Maxima=null,l=this.m_ActiveEdges;l!==null;){if(this.IsIntermediate(l,r)){var C=null;l.OutIdx>=0&&(C=this.AddOutPt(l,l.Top)),l=this.UpdateEdgeIntoAEL(l);var _=l.PrevInAEL,O=l.NextInAEL;if(_!==null&&_.Curr.X===l.Bot.X&&_.Curr.Y===l.Bot.Y&&C!==null&&_.OutIdx>=0&&_.Curr.Y===_.Top.Y&&n.ClipperBase.SlopesEqual5(l.Curr,l.Top,_.Curr,_.Top,this.m_UseFullRange)&&l.WindDelta!==0&&_.WindDelta!==0){var F=this.AddOutPt(ePrev2,l.Bot);this.AddJoin(C,F,l.Top)}else if(O!==null&&O.Curr.X===l.Bot.X&&O.Curr.Y===l.Bot.Y&&C!==null&&O.OutIdx>=0&&O.Curr.Y===O.Top.Y&&n.ClipperBase.SlopesEqual5(l.Curr,l.Top,O.Curr,O.Top,this.m_UseFullRange)&&l.WindDelta!==0&&O.WindDelta!==0){var F=this.AddOutPt(O,l.Bot);this.AddJoin(C,F,l.Top)}}l=l.NextInAEL}},n.Clipper.prototype.DoMaxima=function(r){var l=this.GetMaximaPairEx(r);if(l===null){r.OutIdx>=0&&this.AddOutPt(r,r.Top),this.DeleteFromAEL(r);return}for(var u=r.NextInAEL;u!==null&&u!==l;)this.IntersectEdges(r,u,r.Top),this.SwapPositionsInAEL(r,u),u=r.NextInAEL;r.OutIdx===-1&&l.OutIdx===-1?(this.DeleteFromAEL(r),this.DeleteFromAEL(l)):r.OutIdx>=0&&l.OutIdx>=0?(r.OutIdx>=0&&this.AddLocalMaxPoly(r,l,r.Top),this.DeleteFromAEL(r),this.DeleteFromAEL(l)):n.use_lines&&r.WindDelta===0?(r.OutIdx>=0&&(this.AddOutPt(r,r.Top),r.OutIdx=n.ClipperBase.Unassigned),this.DeleteFromAEL(r),l.OutIdx>=0&&(this.AddOutPt(l,r.Top),l.OutIdx=n.ClipperBase.Unassigned),this.DeleteFromAEL(l)):n.Error("DoMaxima error")},n.Clipper.ReversePaths=function(r){for(var l=0,u=r.length;l<u;l++)r[l].reverse()},n.Clipper.Orientation=function(r){return n.Clipper.Area(r)>=0},n.Clipper.prototype.PointCount=function(r){if(r===null)return 0;var l=0,u=r;do l++,u=u.Next;while(u!==r);return l},n.Clipper.prototype.BuildResult=function(r){n.Clear(r);for(var l=0,u=this.m_PolyOuts.length;l<u;l++){var d=this.m_PolyOuts[l];if(d.Pts!==null){var _=d.Pts.Prev,T=this.PointCount(_);if(!(T<2)){for(var C=new Array(T),F=0;F<T;F++)C[F]=_.Pt,_=_.Prev;r.push(C)}}}},n.Clipper.prototype.BuildResult2=function(r){r.Clear();for(var l=0,u=this.m_PolyOuts.length;l<u;l++){var d=this.m_PolyOuts[l],_=this.PointCount(d.Pts);if(!(d.IsOpen&&_<2||!d.IsOpen&&_<3)){this.FixHoleLinkage(d);var T=new n.PolyNode;r.m_AllPolys.push(T),d.PolyNode=T,T.m_polygon.length=_;for(var C=d.Pts.Prev,F=0;F<_;F++)T.m_polygon[F]=C.Pt,C=C.Prev}}for(var l=0,u=this.m_PolyOuts.length;l<u;l++){var d=this.m_PolyOuts[l];d.PolyNode!==null&&(d.IsOpen?(d.PolyNode.IsOpen=!0,r.AddChild(d.PolyNode)):d.FirstLeft!==null&&d.FirstLeft.PolyNode!==null?d.FirstLeft.PolyNode.AddChild(d.PolyNode):r.AddChild(d.PolyNode))}},n.Clipper.prototype.FixupOutPolyline=function(r){for(var l=r.Pts,u=l.Prev;l!==u;)if(l=l.Next,n.IntPoint.op_Equality(l.Pt,l.Prev.Pt)){l===u&&(u=l.Prev);var d=l.Prev;d.Next=l.Next,l.Next.Prev=d,l=d}l===l.Prev&&(r.Pts=null)},n.Clipper.prototype.FixupOutPolygon=function(r){var l=null;r.BottomPt=null;for(var u=r.Pts,d=this.PreserveCollinear||this.StrictlySimple;;){if(u.Prev===u||u.Prev===u.Next){r.Pts=null;return}if(n.IntPoint.op_Equality(u.Pt,u.Next.Pt)||n.IntPoint.op_Equality(u.Pt,u.Prev.Pt)||n.ClipperBase.SlopesEqual4(u.Prev.Pt,u.Pt,u.Next.Pt,this.m_UseFullRange)&&(!d||!this.Pt2IsBetweenPt1AndPt3(u.Prev.Pt,u.Pt,u.Next.Pt)))l=null,u.Prev.Next=u.Next,u.Next.Prev=u.Prev,u=u.Prev;else{if(u===l)break;l===null&&(l=u),u=u.Next}}r.Pts=u},n.Clipper.prototype.DupOutPt=function(r,l){var u=new n.OutPt;return u.Pt.X=r.Pt.X,u.Pt.Y=r.Pt.Y,n.use_xyz&&(u.Pt.Z=r.Pt.Z),u.Idx=r.Idx,l?(u.Next=r.Next,u.Prev=r,r.Next.Prev=u,r.Next=u):(u.Prev=r.Prev,u.Next=r,r.Prev.Next=u,r.Prev=u),u},n.Clipper.prototype.GetOverlap=function(r,l,u,d,_){return r<l?u<d?(_.Left=Math.max(r,u),_.Right=Math.min(l,d)):(_.Left=Math.max(r,d),_.Right=Math.min(l,u)):u<d?(_.Left=Math.max(l,u),_.Right=Math.min(r,d)):(_.Left=Math.max(l,d),_.Right=Math.min(r,u)),_.Left<_.Right},n.Clipper.prototype.JoinHorz=function(r,l,u,d,_,T){var C=r.Pt.X>l.Pt.X?n.Direction.dRightToLeft:n.Direction.dLeftToRight,F=u.Pt.X>d.Pt.X?n.Direction.dRightToLeft:n.Direction.dLeftToRight;if(C===F)return!1;if(C===n.Direction.dLeftToRight){for(;r.Next.Pt.X<=_.X&&r.Next.Pt.X>=r.Pt.X&&r.Next.Pt.Y===_.Y;)r=r.Next;T&&r.Pt.X!==_.X&&(r=r.Next),l=this.DupOutPt(r,!T),n.IntPoint.op_Inequality(l.Pt,_)&&(r=l,r.Pt.X=_.X,r.Pt.Y=_.Y,n.use_xyz&&(r.Pt.Z=_.Z),l=this.DupOutPt(r,!T))}else{for(;r.Next.Pt.X>=_.X&&r.Next.Pt.X<=r.Pt.X&&r.Next.Pt.Y===_.Y;)r=r.Next;!T&&r.Pt.X!==_.X&&(r=r.Next),l=this.DupOutPt(r,T),n.IntPoint.op_Inequality(l.Pt,_)&&(r=l,r.Pt.X=_.X,r.Pt.Y=_.Y,n.use_xyz&&(r.Pt.Z=_.Z),l=this.DupOutPt(r,T))}if(F===n.Direction.dLeftToRight){for(;u.Next.Pt.X<=_.X&&u.Next.Pt.X>=u.Pt.X&&u.Next.Pt.Y===_.Y;)u=u.Next;T&&u.Pt.X!==_.X&&(u=u.Next),d=this.DupOutPt(u,!T),n.IntPoint.op_Inequality(d.Pt,_)&&(u=d,u.Pt.X=_.X,u.Pt.Y=_.Y,n.use_xyz&&(u.Pt.Z=_.Z),d=this.DupOutPt(u,!T))}else{for(;u.Next.Pt.X>=_.X&&u.Next.Pt.X<=u.Pt.X&&u.Next.Pt.Y===_.Y;)u=u.Next;!T&&u.Pt.X!==_.X&&(u=u.Next),d=this.DupOutPt(u,T),n.IntPoint.op_Inequality(d.Pt,_)&&(u=d,u.Pt.X=_.X,u.Pt.Y=_.Y,n.use_xyz&&(u.Pt.Z=_.Z),d=this.DupOutPt(u,T))}return C===n.Direction.dLeftToRight===T?(r.Prev=u,u.Next=r,l.Next=d,d.Prev=l):(r.Next=u,u.Prev=r,l.Prev=d,d.Next=l),!0},n.Clipper.prototype.JoinPoints=function(r,l,u){var d=r.OutPt1,_=new n.OutPt,T=r.OutPt2,C=new n.OutPt,F=r.OutPt1.Pt.Y===r.OffPt.Y;if(F&&n.IntPoint.op_Equality(r.OffPt,r.OutPt1.Pt)&&n.IntPoint.op_Equality(r.OffPt,r.OutPt2.Pt)){if(l!==u)return!1;for(_=r.OutPt1.Next;_!==d&&n.IntPoint.op_Equality(_.Pt,r.OffPt);)_=_.Next;var O=_.Pt.Y>r.OffPt.Y;for(C=r.OutPt2.Next;C!==T&&n.IntPoint.op_Equality(C.Pt,r.OffPt);)C=C.Next;var Z=C.Pt.Y>r.OffPt.Y;return O===Z?!1:O?(_=this.DupOutPt(d,!1),C=this.DupOutPt(T,!0),d.Prev=T,T.Next=d,_.Next=C,C.Prev=_,r.OutPt1=d,r.OutPt2=_,!0):(_=this.DupOutPt(d,!0),C=this.DupOutPt(T,!1),d.Next=T,T.Prev=d,_.Prev=C,C.Next=_,r.OutPt1=d,r.OutPt2=_,!0)}else if(F){for(_=d;d.Prev.Pt.Y===d.Pt.Y&&d.Prev!==_&&d.Prev!==T;)d=d.Prev;for(;_.Next.Pt.Y===_.Pt.Y&&_.Next!==d&&_.Next!==T;)_=_.Next;if(_.Next===d||_.Next===T)return!1;for(C=T;T.Prev.Pt.Y===T.Pt.Y&&T.Prev!==C&&T.Prev!==_;)T=T.Prev;for(;C.Next.Pt.Y===C.Pt.Y&&C.Next!==T&&C.Next!==d;)C=C.Next;if(C.Next===T||C.Next===d)return!1;var ft={Left:null,Right:null};if(!this.GetOverlap(d.Pt.X,_.Pt.X,T.Pt.X,C.Pt.X,ft))return!1;var rt=ft.Left,ut=ft.Right,It=new n.IntPoint0,Wt;return d.Pt.X>=rt&&d.Pt.X<=ut?(It.X=d.Pt.X,It.Y=d.Pt.Y,n.use_xyz&&(It.Z=d.Pt.Z),Wt=d.Pt.X>_.Pt.X):T.Pt.X>=rt&&T.Pt.X<=ut?(It.X=T.Pt.X,It.Y=T.Pt.Y,n.use_xyz&&(It.Z=T.Pt.Z),Wt=T.Pt.X>C.Pt.X):_.Pt.X>=rt&&_.Pt.X<=ut?(It.X=_.Pt.X,It.Y=_.Pt.Y,n.use_xyz&&(It.Z=_.Pt.Z),Wt=_.Pt.X>d.Pt.X):(It.X=C.Pt.X,It.Y=C.Pt.Y,n.use_xyz&&(It.Z=C.Pt.Z),Wt=C.Pt.X>T.Pt.X),r.OutPt1=d,r.OutPt2=T,this.JoinHorz(d,_,T,C,It,Wt)}else{for(_=d.Next;n.IntPoint.op_Equality(_.Pt,d.Pt)&&_!==d;)_=_.Next;var Ft=_.Pt.Y>d.Pt.Y||!n.ClipperBase.SlopesEqual4(d.Pt,_.Pt,r.OffPt,this.m_UseFullRange);if(Ft){for(_=d.Prev;n.IntPoint.op_Equality(_.Pt,d.Pt)&&_!==d;)_=_.Prev;if(_.Pt.Y>d.Pt.Y||!n.ClipperBase.SlopesEqual4(d.Pt,_.Pt,r.OffPt,this.m_UseFullRange))return!1}for(C=T.Next;n.IntPoint.op_Equality(C.Pt,T.Pt)&&C!==T;)C=C.Next;var $t=C.Pt.Y>T.Pt.Y||!n.ClipperBase.SlopesEqual4(T.Pt,C.Pt,r.OffPt,this.m_UseFullRange);if($t){for(C=T.Prev;n.IntPoint.op_Equality(C.Pt,T.Pt)&&C!==T;)C=C.Prev;if(C.Pt.Y>T.Pt.Y||!n.ClipperBase.SlopesEqual4(T.Pt,C.Pt,r.OffPt,this.m_UseFullRange))return!1}return _===d||C===T||_===C||l===u&&Ft===$t?!1:Ft?(_=this.DupOutPt(d,!1),C=this.DupOutPt(T,!0),d.Prev=T,T.Next=d,_.Next=C,C.Prev=_,r.OutPt1=d,r.OutPt2=_,!0):(_=this.DupOutPt(d,!0),C=this.DupOutPt(T,!1),d.Next=T,T.Prev=d,_.Prev=C,C.Next=_,r.OutPt1=d,r.OutPt2=_,!0)}},n.Clipper.GetBounds=function(r){for(var l=0,u=r.length;l<u&&r[l].length===0;)l++;if(l===u)return new n.IntRect(0,0,0,0);var d=new n.IntRect;for(d.left=r[l][0].X,d.right=d.left,d.top=r[l][0].Y,d.bottom=d.top;l<u;l++)for(var _=0,T=r[l].length;_<T;_++)r[l][_].X<d.left?d.left=r[l][_].X:r[l][_].X>d.right&&(d.right=r[l][_].X),r[l][_].Y<d.top?d.top=r[l][_].Y:r[l][_].Y>d.bottom&&(d.bottom=r[l][_].Y);return d},n.Clipper.prototype.GetBounds2=function(r){var l=r,u=new n.IntRect;for(u.left=r.Pt.X,u.right=r.Pt.X,u.top=r.Pt.Y,u.bottom=r.Pt.Y,r=r.Next;r!==l;)r.Pt.X<u.left&&(u.left=r.Pt.X),r.Pt.X>u.right&&(u.right=r.Pt.X),r.Pt.Y<u.top&&(u.top=r.Pt.Y),r.Pt.Y>u.bottom&&(u.bottom=r.Pt.Y),r=r.Next;return u},n.Clipper.PointInPolygon=function(r,l){var u=0,d=l.length;if(d<3)return 0;for(var _=l[0],T=1;T<=d;++T){var C=T===d?l[0]:l[T];if(C.Y===r.Y&&(C.X===r.X||_.Y===r.Y&&C.X>r.X==_.X<r.X))return-1;if(_.Y<r.Y!=C.Y<r.Y){if(_.X>=r.X)if(C.X>r.X)u=1-u;else{var F=(_.X-r.X)*(C.Y-r.Y)-(C.X-r.X)*(_.Y-r.Y);if(F===0)return-1;F>0==C.Y>_.Y&&(u=1-u)}else if(C.X>r.X){var F=(_.X-r.X)*(C.Y-r.Y)-(C.X-r.X)*(_.Y-r.Y);if(F===0)return-1;F>0==C.Y>_.Y&&(u=1-u)}}_=C}return u},n.Clipper.prototype.PointInPolygon=function(r,l){var u=0,d=l,_=r.X,T=r.Y,C=l.Pt.X,F=l.Pt.Y;do{l=l.Next;var O=l.Pt.X,Z=l.Pt.Y;if(Z===T&&(O===_||F===T&&O>_==C<_))return-1;if(F<T!=Z<T){if(C>=_)if(O>_)u=1-u;else{var ft=(C-_)*(Z-T)-(O-_)*(F-T);if(ft===0)return-1;ft>0==Z>F&&(u=1-u)}else if(O>_){var ft=(C-_)*(Z-T)-(O-_)*(F-T);if(ft===0)return-1;ft>0==Z>F&&(u=1-u)}}C=O,F=Z}while(d!==l);return u},n.Clipper.prototype.Poly2ContainsPoly1=function(r,l){var u=r;do{var d=this.PointInPolygon(u.Pt,l);if(d>=0)return d>0;u=u.Next}while(u!==r);return!0},n.Clipper.prototype.FixupFirstLefts1=function(r,l){for(var u,d,_=0,T=this.m_PolyOuts.length;_<T;_++)u=this.m_PolyOuts[_],d=n.Clipper.ParseFirstLeft(u.FirstLeft),u.Pts!==null&&d===r&&this.Poly2ContainsPoly1(u.Pts,l.Pts)&&(u.FirstLeft=l)},n.Clipper.prototype.FixupFirstLefts2=function(r,l){for(var u=l.FirstLeft,d,_,T=0,C=this.m_PolyOuts.length;T<C;T++)d=this.m_PolyOuts[T],!(d.Pts===null||d===l||d===r)&&(_=n.Clipper.ParseFirstLeft(d.FirstLeft),!(_!==u&&_!==r&&_!==l)&&(this.Poly2ContainsPoly1(d.Pts,r.Pts)?d.FirstLeft=r:this.Poly2ContainsPoly1(d.Pts,l.Pts)?d.FirstLeft=l:(d.FirstLeft===r||d.FirstLeft===l)&&(d.FirstLeft=u)))},n.Clipper.prototype.FixupFirstLefts3=function(r,l){for(var u,d,_=0,T=this.m_PolyOuts.length;_<T;_++)u=this.m_PolyOuts[_],d=n.Clipper.ParseFirstLeft(u.FirstLeft),u.Pts!==null&&d===r&&(u.FirstLeft=l)},n.Clipper.ParseFirstLeft=function(r){for(;r!==null&&r.Pts===null;)r=r.FirstLeft;return r},n.Clipper.prototype.JoinCommonEdges=function(){for(var r=0,l=this.m_Joins.length;r<l;r++){var u=this.m_Joins[r],d=this.GetOutRec(u.OutPt1.Idx),_=this.GetOutRec(u.OutPt2.Idx);if(!(d.Pts===null||_.Pts===null)&&!(d.IsOpen||_.IsOpen)){var T;d===_?T=d:this.OutRec1RightOfOutRec2(d,_)?T=_:this.OutRec1RightOfOutRec2(_,d)?T=d:T=this.GetLowermostRec(d,_),this.JoinPoints(u,d,_)&&(d===_?(d.Pts=u.OutPt1,d.BottomPt=null,_=this.CreateOutRec(),_.Pts=u.OutPt2,this.UpdateOutPtIdxs(_),this.Poly2ContainsPoly1(_.Pts,d.Pts)?(_.IsHole=!d.IsHole,_.FirstLeft=d,this.m_UsingPolyTree&&this.FixupFirstLefts2(_,d),(_.IsHole^this.ReverseSolution)==this.Area$1(_)>0&&this.ReversePolyPtLinks(_.Pts)):this.Poly2ContainsPoly1(d.Pts,_.Pts)?(_.IsHole=d.IsHole,d.IsHole=!_.IsHole,_.FirstLeft=d.FirstLeft,d.FirstLeft=_,this.m_UsingPolyTree&&this.FixupFirstLefts2(d,_),(d.IsHole^this.ReverseSolution)==this.Area$1(d)>0&&this.ReversePolyPtLinks(d.Pts)):(_.IsHole=d.IsHole,_.FirstLeft=d.FirstLeft,this.m_UsingPolyTree&&this.FixupFirstLefts1(d,_))):(_.Pts=null,_.BottomPt=null,_.Idx=d.Idx,d.IsHole=T.IsHole,T===_&&(d.FirstLeft=_.FirstLeft),_.FirstLeft=d,this.m_UsingPolyTree&&this.FixupFirstLefts3(_,d)))}}},n.Clipper.prototype.UpdateOutPtIdxs=function(r){var l=r.Pts;do l.Idx=r.Idx,l=l.Prev;while(l!==r.Pts)},n.Clipper.prototype.DoSimplePolygons=function(){for(var r=0;r<this.m_PolyOuts.length;){var l=this.m_PolyOuts[r++],u=l.Pts;if(!(u===null||l.IsOpen))do{for(var d=u.Next;d!==l.Pts;){if(n.IntPoint.op_Equality(u.Pt,d.Pt)&&d.Next!==u&&d.Prev!==u){var _=u.Prev,T=d.Prev;u.Prev=T,T.Next=u,d.Prev=_,_.Next=d,l.Pts=u;var C=this.CreateOutRec();C.Pts=d,this.UpdateOutPtIdxs(C),this.Poly2ContainsPoly1(C.Pts,l.Pts)?(C.IsHole=!l.IsHole,C.FirstLeft=l,this.m_UsingPolyTree&&this.FixupFirstLefts2(C,l)):this.Poly2ContainsPoly1(l.Pts,C.Pts)?(C.IsHole=l.IsHole,l.IsHole=!C.IsHole,C.FirstLeft=l.FirstLeft,l.FirstLeft=C,this.m_UsingPolyTree&&this.FixupFirstLefts2(l,C)):(C.IsHole=l.IsHole,C.FirstLeft=l.FirstLeft,this.m_UsingPolyTree&&this.FixupFirstLefts1(l,C)),d=u}d=d.Next}u=u.Next}while(u!==l.Pts)}},n.Clipper.Area=function(r){if(!Array.isArray(r))return 0;var l=r.length;if(l<3)return 0;for(var u=0,d=0,_=l-1;d<l;++d)u+=(r[_].X+r[d].X)*(r[_].Y-r[d].Y),_=d;return-u*.5},n.Clipper.prototype.Area=function(r){var l=r;if(r===null)return 0;var u=0;do u=u+(r.Prev.Pt.X+r.Pt.X)*(r.Prev.Pt.Y-r.Pt.Y),r=r.Next;while(r!==l);return u*.5},n.Clipper.prototype.Area$1=function(r){return this.Area(r.Pts)},n.Clipper.SimplifyPolygon=function(r,l){var u=new Array,d=new n.Clipper(0);return d.StrictlySimple=!0,d.AddPath(r,n.PolyType.ptSubject,!0),d.Execute(n.ClipType.ctUnion,u,l,l),u},n.Clipper.SimplifyPolygons=function(r,l){typeof l>"u"&&(l=n.PolyFillType.pftEvenOdd);var u=new Array,d=new n.Clipper(0);return d.StrictlySimple=!0,d.AddPaths(r,n.PolyType.ptSubject,!0),d.Execute(n.ClipType.ctUnion,u,l,l),u},n.Clipper.DistanceSqrd=function(r,l){var u=r.X-l.X,d=r.Y-l.Y;return u*u+d*d},n.Clipper.DistanceFromLineSqrd=function(r,l,u){var d=l.Y-u.Y,_=u.X-l.X,T=d*l.X+_*l.Y;return T=d*r.X+_*r.Y-T,T*T/(d*d+_*_)},n.Clipper.SlopesNearCollinear=function(r,l,u,d){return Math.abs(r.X-l.X)>Math.abs(r.Y-l.Y)?r.X>l.X==r.X<u.X?n.Clipper.DistanceFromLineSqrd(r,l,u)<d:l.X>r.X==l.X<u.X?n.Clipper.DistanceFromLineSqrd(l,r,u)<d:n.Clipper.DistanceFromLineSqrd(u,r,l)<d:r.Y>l.Y==r.Y<u.Y?n.Clipper.DistanceFromLineSqrd(r,l,u)<d:l.Y>r.Y==l.Y<u.Y?n.Clipper.DistanceFromLineSqrd(l,r,u)<d:n.Clipper.DistanceFromLineSqrd(u,r,l)<d},n.Clipper.PointsAreClose=function(r,l,u){var d=r.X-l.X,_=r.Y-l.Y;return d*d+_*_<=u},n.Clipper.ExcludeOp=function(r){var l=r.Prev;return l.Next=r.Next,r.Next.Prev=l,l.Idx=0,l},n.Clipper.CleanPolygon=function(r,l){typeof l>"u"&&(l=1.415);var u=r.length;if(u===0)return new Array;for(var d=new Array(u),_=0;_<u;++_)d[_]=new n.OutPt;for(var _=0;_<u;++_)d[_].Pt=r[_],d[_].Next=d[(_+1)%u],d[_].Next.Prev=d[_],d[_].Idx=0;for(var T=l*l,C=d[0];C.Idx===0&&C.Next!==C.Prev;)n.Clipper.PointsAreClose(C.Pt,C.Prev.Pt,T)?(C=n.Clipper.ExcludeOp(C),u--):n.Clipper.PointsAreClose(C.Prev.Pt,C.Next.Pt,T)?(n.Clipper.ExcludeOp(C.Next),C=n.Clipper.ExcludeOp(C),u-=2):n.Clipper.SlopesNearCollinear(C.Prev.Pt,C.Pt,C.Next.Pt,T)?(C=n.Clipper.ExcludeOp(C),u--):(C.Idx=1,C=C.Next);u<3&&(u=0);for(var F=new Array(u),_=0;_<u;++_)F[_]=new n.IntPoint1(C.Pt),C=C.Next;return d=null,F},n.Clipper.CleanPolygons=function(r,l){for(var u=new Array(r.length),d=0,_=r.length;d<_;d++)u[d]=n.Clipper.CleanPolygon(r[d],l);return u},n.Clipper.Minkowski=function(r,l,u,d){var _=d?1:0,T=r.length,C=l.length,F=new Array;if(u)for(var O=0;O<C;O++){for(var Z=new Array(T),ft=0,rt=r.length,ut=r[ft];ft<rt;ft++,ut=r[ft])Z[ft]=new n.IntPoint2(l[O].X+ut.X,l[O].Y+ut.Y);F.push(Z)}else for(var O=0;O<C;O++){for(var Z=new Array(T),ft=0,rt=r.length,ut=r[ft];ft<rt;ft++,ut=r[ft])Z[ft]=new n.IntPoint2(l[O].X-ut.X,l[O].Y-ut.Y);F.push(Z)}for(var It=new Array,O=0;O<C-1+_;O++)for(var ft=0;ft<T;ft++){var Wt=new Array;Wt.push(F[O%C][ft%T]),Wt.push(F[(O+1)%C][ft%T]),Wt.push(F[(O+1)%C][(ft+1)%T]),Wt.push(F[O%C][(ft+1)%T]),n.Clipper.Orientation(Wt)||Wt.reverse(),It.push(Wt)}return It},n.Clipper.MinkowskiSum=function(r,l,u){if(l[0]instanceof Array){for(var _=l,C=new n.Paths,T=new n.Clipper,F=0;F<_.length;++F){var O=n.Clipper.Minkowski(r,_[F],!0,u);if(T.AddPaths(O,n.PolyType.ptSubject,!0),u){var d=n.Clipper.TranslatePath(_[F],r[0]);T.AddPath(d,n.PolyType.ptClip,!0)}}return T.Execute(n.ClipType.ctUnion,C,n.PolyFillType.pftNonZero,n.PolyFillType.pftNonZero),C}else{var d=l,_=n.Clipper.Minkowski(r,d,!0,u),T=new n.Clipper;return T.AddPaths(_,n.PolyType.ptSubject,!0),T.Execute(n.ClipType.ctUnion,_,n.PolyFillType.pftNonZero,n.PolyFillType.pftNonZero),_}},n.Clipper.TranslatePath=function(r,l){for(var u=new n.Path,d=0;d<r.length;d++)u.push(new n.IntPoint2(r[d].X+l.X,r[d].Y+l.Y));return u},n.Clipper.MinkowskiDiff=function(r,l){var u=n.Clipper.Minkowski(r,l,!1,!0),d=new n.Clipper;return d.AddPaths(u,n.PolyType.ptSubject,!0),d.Execute(n.ClipType.ctUnion,u,n.PolyFillType.pftNonZero,n.PolyFillType.pftNonZero),u},n.Clipper.PolyTreeToPaths=function(r){var l=new Array;return n.Clipper.AddPolyNodeToPaths(r,n.Clipper.NodeType.ntAny,l),l},n.Clipper.AddPolyNodeToPaths=function(r,l,u){var d=!0;switch(l){case n.Clipper.NodeType.ntOpen:return;case n.Clipper.NodeType.ntClosed:d=!r.IsOpen;break;default:break}r.m_polygon.length>0&&d&&u.push(r.m_polygon);for(var _=0,T=r.Childs(),C=T.length,F=T[_];_<C;_++,F=T[_])n.Clipper.AddPolyNodeToPaths(F,l,u)},n.Clipper.OpenPathsFromPolyTree=function(r){for(var l=new n.Paths,u=0,d=r.ChildCount();u<d;u++)r.Childs()[u].IsOpen&&l.push(r.Childs()[u].m_polygon);return l},n.Clipper.ClosedPathsFromPolyTree=function(r){var l=new n.Paths;return n.Clipper.AddPolyNodeToPaths(r,n.Clipper.NodeType.ntClosed,l),l},Dt(n.Clipper,n.ClipperBase),n.Clipper.NodeType={ntAny:0,ntOpen:1,ntClosed:2},n.ClipperOffset=function(r,l){typeof r>"u"&&(r=2),typeof l>"u"&&(l=n.ClipperOffset.def_arc_tolerance),this.m_destPolys=new n.Paths,this.m_srcPoly=new n.Path,this.m_destPoly=new n.Path,this.m_normals=new Array,this.m_delta=0,this.m_sinA=0,this.m_sin=0,this.m_cos=0,this.m_miterLim=0,this.m_StepsPerRad=0,this.m_lowest=new n.IntPoint0,this.m_polyNodes=new n.PolyNode,this.MiterLimit=r,this.ArcTolerance=l,this.m_lowest.X=-1},n.ClipperOffset.two_pi=6.28318530717959,n.ClipperOffset.def_arc_tolerance=.25,n.ClipperOffset.prototype.Clear=function(){n.Clear(this.m_polyNodes.Childs()),this.m_lowest.X=-1},n.ClipperOffset.Round=n.Clipper.Round,n.ClipperOffset.prototype.AddPath=function(r,l,u){var d=r.length-1;if(!(d<0)){var _=new n.PolyNode;if(_.m_jointype=l,_.m_endtype=u,u===n.EndType.etClosedLine||u===n.EndType.etClosedPolygon)for(;d>0&&n.IntPoint.op_Equality(r[0],r[d]);)d--;_.m_polygon.push(r[0]);for(var T=0,C=0,F=1;F<=d;F++)n.IntPoint.op_Inequality(_.m_polygon[T],r[F])&&(T++,_.m_polygon.push(r[F]),(r[F].Y>_.m_polygon[C].Y||r[F].Y===_.m_polygon[C].Y&&r[F].X<_.m_polygon[C].X)&&(C=T));if(!(u===n.EndType.etClosedPolygon&&T<2)&&(this.m_polyNodes.AddChild(_),u===n.EndType.etClosedPolygon))if(this.m_lowest.X<0)this.m_lowest=new n.IntPoint2(this.m_polyNodes.ChildCount()-1,C);else{var O=this.m_polyNodes.Childs()[this.m_lowest.X].m_polygon[this.m_lowest.Y];(_.m_polygon[C].Y>O.Y||_.m_polygon[C].Y===O.Y&&_.m_polygon[C].X<O.X)&&(this.m_lowest=new n.IntPoint2(this.m_polyNodes.ChildCount()-1,C))}}},n.ClipperOffset.prototype.AddPaths=function(r,l,u){for(var d=0,_=r.length;d<_;d++)this.AddPath(r[d],l,u)},n.ClipperOffset.prototype.FixOrientations=function(){if(this.m_lowest.X>=0&&!n.Clipper.Orientation(this.m_polyNodes.Childs()[this.m_lowest.X].m_polygon))for(var r=0;r<this.m_polyNodes.ChildCount();r++){var l=this.m_polyNodes.Childs()[r];(l.m_endtype===n.EndType.etClosedPolygon||l.m_endtype===n.EndType.etClosedLine&&n.Clipper.Orientation(l.m_polygon))&&l.m_polygon.reverse()}else for(var r=0;r<this.m_polyNodes.ChildCount();r++){var l=this.m_polyNodes.Childs()[r];l.m_endtype===n.EndType.etClosedLine&&!n.Clipper.Orientation(l.m_polygon)&&l.m_polygon.reverse()}},n.ClipperOffset.GetUnitNormal=function(r,l){var u=l.X-r.X,d=l.Y-r.Y;if(u===0&&d===0)return new n.DoublePoint2(0,0);var _=1/Math.sqrt(u*u+d*d);return u*=_,d*=_,new n.DoublePoint2(d,-u)},n.ClipperOffset.prototype.DoOffset=function(r){if(this.m_destPolys=new Array,this.m_delta=r,n.ClipperBase.near_zero(r)){for(var l=0;l<this.m_polyNodes.ChildCount();l++){var u=this.m_polyNodes.Childs()[l];u.m_endtype===n.EndType.etClosedPolygon&&this.m_destPolys.push(u.m_polygon)}return}this.MiterLimit>2?this.m_miterLim=2/(this.MiterLimit*this.MiterLimit):this.m_miterLim=.5;var d;this.ArcTolerance<=0?d=n.ClipperOffset.def_arc_tolerance:this.ArcTolerance>Math.abs(r)*n.ClipperOffset.def_arc_tolerance?d=Math.abs(r)*n.ClipperOffset.def_arc_tolerance:d=this.ArcTolerance;var _=3.14159265358979/Math.acos(1-d/Math.abs(r));this.m_sin=Math.sin(n.ClipperOffset.two_pi/_),this.m_cos=Math.cos(n.ClipperOffset.two_pi/_),this.m_StepsPerRad=_/n.ClipperOffset.two_pi,r<0&&(this.m_sin=-this.m_sin);for(var l=0;l<this.m_polyNodes.ChildCount();l++){var u=this.m_polyNodes.Childs()[l];this.m_srcPoly=u.m_polygon;var T=this.m_srcPoly.length;if(!(T===0||r<=0&&(T<3||u.m_endtype!==n.EndType.etClosedPolygon))){if(this.m_destPoly=new Array,T===1){if(u.m_jointype===n.JoinType.jtRound)for(var C=1,F=0,O=1;O<=_;O++){this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[0].X+C*r),n.ClipperOffset.Round(this.m_srcPoly[0].Y+F*r)));var Z=C;C=C*this.m_cos-this.m_sin*F,F=Z*this.m_sin+F*this.m_cos}else for(var C=-1,F=-1,O=0;O<4;++O)this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[0].X+C*r),n.ClipperOffset.Round(this.m_srcPoly[0].Y+F*r))),C<0?C=1:F<0?F=1:C=-1;this.m_destPolys.push(this.m_destPoly);continue}this.m_normals.length=0;for(var O=0;O<T-1;O++)this.m_normals.push(n.ClipperOffset.GetUnitNormal(this.m_srcPoly[O],this.m_srcPoly[O+1]));if(u.m_endtype===n.EndType.etClosedLine||u.m_endtype===n.EndType.etClosedPolygon?this.m_normals.push(n.ClipperOffset.GetUnitNormal(this.m_srcPoly[T-1],this.m_srcPoly[0])):this.m_normals.push(new n.DoublePoint1(this.m_normals[T-2])),u.m_endtype===n.EndType.etClosedPolygon){for(var ft=T-1,O=0;O<T;O++)ft=this.OffsetPoint(O,ft,u.m_jointype);this.m_destPolys.push(this.m_destPoly)}else if(u.m_endtype===n.EndType.etClosedLine){for(var ft=T-1,O=0;O<T;O++)ft=this.OffsetPoint(O,ft,u.m_jointype);this.m_destPolys.push(this.m_destPoly),this.m_destPoly=new Array;for(var rt=this.m_normals[T-1],O=T-1;O>0;O--)this.m_normals[O]=new n.DoublePoint2(-this.m_normals[O-1].X,-this.m_normals[O-1].Y);this.m_normals[0]=new n.DoublePoint2(-rt.X,-rt.Y),ft=0;for(var O=T-1;O>=0;O--)ft=this.OffsetPoint(O,ft,u.m_jointype);this.m_destPolys.push(this.m_destPoly)}else{for(var ft=0,O=1;O<T-1;++O)ft=this.OffsetPoint(O,ft,u.m_jointype);var ut;if(u.m_endtype===n.EndType.etOpenButt){var O=T-1;ut=new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[O].X+this.m_normals[O].X*r),n.ClipperOffset.Round(this.m_srcPoly[O].Y+this.m_normals[O].Y*r)),this.m_destPoly.push(ut),ut=new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[O].X-this.m_normals[O].X*r),n.ClipperOffset.Round(this.m_srcPoly[O].Y-this.m_normals[O].Y*r)),this.m_destPoly.push(ut)}else{var O=T-1;ft=T-2,this.m_sinA=0,this.m_normals[O]=new n.DoublePoint2(-this.m_normals[O].X,-this.m_normals[O].Y),u.m_endtype===n.EndType.etOpenSquare?this.DoSquare(O,ft):this.DoRound(O,ft)}for(var O=T-1;O>0;O--)this.m_normals[O]=new n.DoublePoint2(-this.m_normals[O-1].X,-this.m_normals[O-1].Y);this.m_normals[0]=new n.DoublePoint2(-this.m_normals[1].X,-this.m_normals[1].Y),ft=T-1;for(var O=ft-1;O>0;--O)ft=this.OffsetPoint(O,ft,u.m_jointype);u.m_endtype===n.EndType.etOpenButt?(ut=new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[0].X-this.m_normals[0].X*r),n.ClipperOffset.Round(this.m_srcPoly[0].Y-this.m_normals[0].Y*r)),this.m_destPoly.push(ut),ut=new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[0].X+this.m_normals[0].X*r),n.ClipperOffset.Round(this.m_srcPoly[0].Y+this.m_normals[0].Y*r)),this.m_destPoly.push(ut)):(ft=1,this.m_sinA=0,u.m_endtype===n.EndType.etOpenSquare?this.DoSquare(0,1):this.DoRound(0,1)),this.m_destPolys.push(this.m_destPoly)}}}},n.ClipperOffset.prototype.Execute=function(){var r=arguments,l=r[0]instanceof n.PolyTree;if(l){var u=r[0],d=r[1];u.Clear(),this.FixOrientations(),this.DoOffset(d);var _=new n.Clipper(0);if(_.AddPaths(this.m_destPolys,n.PolyType.ptSubject,!0),d>0)_.Execute(n.ClipType.ctUnion,u,n.PolyFillType.pftPositive,n.PolyFillType.pftPositive);else{var T=n.Clipper.GetBounds(this.m_destPolys),C=new n.Path;if(C.push(new n.IntPoint2(T.left-10,T.bottom+10)),C.push(new n.IntPoint2(T.right+10,T.bottom+10)),C.push(new n.IntPoint2(T.right+10,T.top-10)),C.push(new n.IntPoint2(T.left-10,T.top-10)),_.AddPath(C,n.PolyType.ptSubject,!0),_.ReverseSolution=!0,_.Execute(n.ClipType.ctUnion,u,n.PolyFillType.pftNegative,n.PolyFillType.pftNegative),u.ChildCount()===1&&u.Childs()[0].ChildCount()>0){var F=u.Childs()[0];u.Childs()[0]=F.Childs()[0],u.Childs()[0].m_Parent=u;for(var O=1;O<F.ChildCount();O++)u.AddChild(F.Childs()[O])}else u.Clear()}}else{var u=r[0],d=r[1];n.Clear(u),this.FixOrientations(),this.DoOffset(d);var _=new n.Clipper(0);if(_.AddPaths(this.m_destPolys,n.PolyType.ptSubject,!0),d>0)_.Execute(n.ClipType.ctUnion,u,n.PolyFillType.pftPositive,n.PolyFillType.pftPositive);else{var T=n.Clipper.GetBounds(this.m_destPolys),C=new n.Path;C.push(new n.IntPoint2(T.left-10,T.bottom+10)),C.push(new n.IntPoint2(T.right+10,T.bottom+10)),C.push(new n.IntPoint2(T.right+10,T.top-10)),C.push(new n.IntPoint2(T.left-10,T.top-10)),_.AddPath(C,n.PolyType.ptSubject,!0),_.ReverseSolution=!0,_.Execute(n.ClipType.ctUnion,u,n.PolyFillType.pftNegative,n.PolyFillType.pftNegative),u.length>0&&u.splice(0,1)}}},n.ClipperOffset.prototype.OffsetPoint=function(r,l,u){if(this.m_sinA=this.m_normals[l].X*this.m_normals[r].Y-this.m_normals[r].X*this.m_normals[l].Y,Math.abs(this.m_sinA*this.m_delta)<1){var d=this.m_normals[l].X*this.m_normals[r].X+this.m_normals[r].Y*this.m_normals[l].Y;if(d>0)return this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[r].X+this.m_normals[l].X*this.m_delta),n.ClipperOffset.Round(this.m_srcPoly[r].Y+this.m_normals[l].Y*this.m_delta))),l}else this.m_sinA>1?this.m_sinA=1:this.m_sinA<-1&&(this.m_sinA=-1);if(this.m_sinA*this.m_delta<0)this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[r].X+this.m_normals[l].X*this.m_delta),n.ClipperOffset.Round(this.m_srcPoly[r].Y+this.m_normals[l].Y*this.m_delta))),this.m_destPoly.push(new n.IntPoint1(this.m_srcPoly[r])),this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[r].X+this.m_normals[r].X*this.m_delta),n.ClipperOffset.Round(this.m_srcPoly[r].Y+this.m_normals[r].Y*this.m_delta)));else switch(u){case n.JoinType.jtMiter:{var _=1+(this.m_normals[r].X*this.m_normals[l].X+this.m_normals[r].Y*this.m_normals[l].Y);_>=this.m_miterLim?this.DoMiter(r,l,_):this.DoSquare(r,l);break}case n.JoinType.jtSquare:this.DoSquare(r,l);break;case n.JoinType.jtRound:this.DoRound(r,l);break}return l=r,l},n.ClipperOffset.prototype.DoSquare=function(r,l){var u=Math.tan(Math.atan2(this.m_sinA,this.m_normals[l].X*this.m_normals[r].X+this.m_normals[l].Y*this.m_normals[r].Y)/4);this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[r].X+this.m_delta*(this.m_normals[l].X-this.m_normals[l].Y*u)),n.ClipperOffset.Round(this.m_srcPoly[r].Y+this.m_delta*(this.m_normals[l].Y+this.m_normals[l].X*u)))),this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[r].X+this.m_delta*(this.m_normals[r].X+this.m_normals[r].Y*u)),n.ClipperOffset.Round(this.m_srcPoly[r].Y+this.m_delta*(this.m_normals[r].Y-this.m_normals[r].X*u))))},n.ClipperOffset.prototype.DoMiter=function(r,l,u){var d=this.m_delta/u;this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[r].X+(this.m_normals[l].X+this.m_normals[r].X)*d),n.ClipperOffset.Round(this.m_srcPoly[r].Y+(this.m_normals[l].Y+this.m_normals[r].Y)*d)))},n.ClipperOffset.prototype.DoRound=function(r,l){for(var u=Math.atan2(this.m_sinA,this.m_normals[l].X*this.m_normals[r].X+this.m_normals[l].Y*this.m_normals[r].Y),d=Math.max(n.Cast_Int32(n.ClipperOffset.Round(this.m_StepsPerRad*Math.abs(u))),1),_=this.m_normals[l].X,T=this.m_normals[l].Y,C,F=0;F<d;++F)this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[r].X+_*this.m_delta),n.ClipperOffset.Round(this.m_srcPoly[r].Y+T*this.m_delta))),C=_,_=_*this.m_cos-this.m_sin*T,T=C*this.m_sin+T*this.m_cos;this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[r].X+this.m_normals[r].X*this.m_delta),n.ClipperOffset.Round(this.m_srcPoly[r].Y+this.m_normals[r].Y*this.m_delta)))},n.Error=function(r){try{throw new Error(r)}catch(l){alert(l.message)}},n.JS={},n.JS.AreaOfPolygon=function(r,l){return l||(l=1),n.Clipper.Area(r)/(l*l)},n.JS.AreaOfPolygons=function(r,l){l||(l=1);for(var u=0,d=0;d<r.length;d++)u+=n.Clipper.Area(r[d]);return u/(l*l)},n.JS.BoundsOfPath=function(r,l){return n.JS.BoundsOfPaths([r],l)},n.JS.BoundsOfPaths=function(r,l){l||(l=1);var u=n.Clipper.GetBounds(r);return u.left/=l,u.bottom/=l,u.right/=l,u.top/=l,u},n.JS.Clean=function(d,l){if(!(d instanceof Array))return[];var u=d[0]instanceof Array,d=n.JS.Clone(d);if(typeof l!="number"||l===null)return n.Error("Delta is not a number in Clean()."),d;if(d.length===0||d.length===1&&d[0].length===0||l<0)return d;u||(d=[d]);for(var _=d.length,T,C,F,O,Z,ft,rt,ut=[],It=0;It<_;It++)if(C=d[It],T=C.length,T!==0){if(T<3){F=C,ut.push(F);continue}for(F=C,O=l*l,Z=C[0],ft=1,rt=1;rt<T;rt++)(C[rt].X-Z.X)*(C[rt].X-Z.X)+(C[rt].Y-Z.Y)*(C[rt].Y-Z.Y)<=O||(F[ft]=C[rt],Z=C[rt],ft++);Z=C[ft-1],(C[0].X-Z.X)*(C[0].X-Z.X)+(C[0].Y-Z.Y)*(C[0].Y-Z.Y)<=O&&ft--,ft<T&&F.splice(ft,T-ft),F.length&&ut.push(F)}return!u&&ut.length?ut=ut[0]:!u&&ut.length===0?ut=[]:u&&ut.length===0&&(ut=[[]]),ut},n.JS.Clone=function(r){if(!(r instanceof Array))return[];if(r.length===0)return[];if(r.length===1&&r[0].length===0)return[[]];var l=r[0]instanceof Array;l||(r=[r]);var u=r.length,d,_,T,C,F=new Array(u);for(_=0;_<u;_++){for(d=r[_].length,C=new Array(d),T=0;T<d;T++)C[T]={X:r[_][T].X,Y:r[_][T].Y};F[_]=C}return l||(F=F[0]),F},n.JS.Lighten=function(r,l){if(!(r instanceof Array))return[];if(typeof l!="number"||l===null)return n.Error("Tolerance is not a number in Lighten()."),n.JS.Clone(r);if(r.length===0||r.length===1&&r[0].length===0||l<0)return n.JS.Clone(r);var u=r[0]instanceof Array;u||(r=[r]);var d,_,T,C,F,O,Z,ft,rt,ut,It,Wt,Ft,$t,be,vn,Ss,Jp=r.length,Kp=l*l,Ms=[];for(d=0;d<Jp;d++)if(T=r[d],O=T.length,O!==0){for(C=0;C<1e6;C++){for(F=[],O=T.length,T[O-1].X!==T[0].X||T[O-1].Y!==T[0].Y?(Wt=1,T.push({X:T[0].X,Y:T[0].Y}),O=T.length):Wt=0,It=[],_=0;_<O-2;_++)Z=T[_],rt=T[_+1],ft=T[_+2],vn=Z.X,Ss=Z.Y,Ft=ft.X-vn,$t=ft.Y-Ss,(Ft!==0||$t!==0)&&(be=((rt.X-vn)*Ft+(rt.Y-Ss)*$t)/(Ft*Ft+$t*$t),be>1?(vn=ft.X,Ss=ft.Y):be>0&&(vn+=Ft*be,Ss+=$t*be)),Ft=rt.X-vn,$t=rt.Y-Ss,ut=Ft*Ft+$t*$t,ut<=Kp&&(It[_+1]=1,_++);for(F.push({X:T[0].X,Y:T[0].Y}),_=1;_<O-1;_++)It[_]||F.push({X:T[_].X,Y:T[_].Y});if(F.push({X:T[O-1].X,Y:T[O-1].Y}),Wt&&T.pop(),It.length)T=F;else break}O=F.length,F[O-1].X===F[0].X&&F[O-1].Y===F[0].Y&&F.pop(),F.length>2&&Ms.push(F)}return u||(Ms=Ms[0]),typeof Ms>"u"&&(Ms=[]),Ms},n.JS.PerimeterOfPath=function(r,l,u){if(typeof r>"u")return 0;var d=Math.sqrt,_=0,T,C,F=0,O=0,Z=0,ft=0,rt=r.length;if(rt<2)return 0;for(l&&(r[rt]=r[0],rt++);--rt;)T=r[rt],F=T.X,O=T.Y,C=r[rt-1],Z=C.X,ft=C.Y,_+=d((F-Z)*(F-Z)+(O-ft)*(O-ft));return l&&r.pop(),_/u},n.JS.PerimeterOfPaths=function(r,l,u){u||(u=1);for(var d=0,_=0;_<r.length;_++)d+=n.JS.PerimeterOfPath(r[_],l,u);return d},n.JS.ScaleDownPath=function(r,l){var u,d;for(l||(l=1),u=r.length;u--;)d=r[u],d.X=d.X/l,d.Y=d.Y/l},n.JS.ScaleDownPaths=function(r,l){var u,d,_;for(l||(l=1),u=r.length;u--;)for(d=r[u].length;d--;)_=r[u][d],_.X=_.X/l,_.Y=_.Y/l},n.JS.ScaleUpPath=function(r,l){var u,d,_=Math.round;for(l||(l=1),u=r.length;u--;)d=r[u],d.X=_(d.X*l),d.Y=_(d.Y*l)},n.JS.ScaleUpPaths=function(r,l){var u,d,_,T=Math.round;for(l||(l=1),u=r.length;u--;)for(d=r[u].length;d--;)_=r[u][d],_.X=T(_.X*l),_.Y=T(_.Y*l)},n.ExPolygons=function(){return[]},n.ExPolygon=function(){this.outer=null,this.holes=null},n.JS.AddOuterPolyNodeToExPolygons=function(r,l){var u=new n.ExPolygon;u.outer=r.Contour();var d=r.Childs(),_=d.length;u.holes=new Array(_);var T,C,F,O,Z,ft;for(F=0;F<_;F++)for(T=d[F],u.holes[F]=T.Contour(),O=0,Z=T.Childs(),ft=Z.length;O<ft;O++)C=Z[O],n.JS.AddOuterPolyNodeToExPolygons(C,l);l.push(u)},n.JS.ExPolygonsToPaths=function(r){var l,u,d,_,T=new n.Paths;for(l=0,d=r.length;l<d;l++)for(T.push(r[l].outer),u=0,_=r[l].holes.length;u<_;u++)T.push(r[l].holes[u]);return T},n.JS.PolyTreeToExPolygons=function(r){var l=new n.ExPolygons,u,d,_,T;for(d=0,_=r.Childs(),T=_.length;d<T;d++)u=_[d],n.JS.AddOuterPolyNodeToExPolygons(u,l);return l}})()});function bv(n,t){let e=new Map,i=(s,o)=>s*100003+o;return n.forEach((s,o)=>{let a=i(Math.floor(s[0]/t),Math.floor(s[1]/t));e.has(a)||e.set(a,[]),e.get(a).push(o)}),(s,o,a,c)=>{let h=[];for(let f=Math.floor(Math.min(s,a)/t);f<=Math.floor(Math.max(s,a)/t);f++)for(let p=Math.floor(Math.min(o,c)/t);p<=Math.floor(Math.max(o,c)/t);p++){let m=e.get(i(f,p));m&&h.push(...m)}return h}}function Lh(n,t,e,i){let s=t[0]-n[0],o=t[1]-n[1],a=s*s+o*o;if(!a)return[];let c=[];for(let f of i(n[0],n[1],t[0],t[1])){let p=e[f],m=((p[0]-n[0])*s+(p[1]-n[1])*o)/a;if(m<=1e-9||m>=1-1e-9)continue;let g=(p[0]-n[0])*o-(p[1]-n[1])*s;Math.abs(g)/Math.sqrt(a)>1e-6||c.push([m,p])}c.sort((f,p)=>f[0]-p[0]);let h=[];for(let[,f]of c){let p=h[h.length-1];(!p||p[0]!==f[0]||p[1]!==f[1])&&h.push(f)}return h}function Tv(n,t){let e=[n,...t].flat(),i=Wr.triangulateShape(n.map(([a,c])=>new Ht(a,c)),t.map(a=>a.map(([c,h])=>new Ht(c,h)))),s=bv(e,2),o=[];for(let[a,c,h]of i){let f=e[a],p=e[c],m=e[h],g=(p[0]-f[0])*(m[1]-f[1])-(p[1]-f[1])*(m[0]-f[0]);g!==0&&(g<0&&([p,m]=[m,p]),o.push([f,...Lh(f,p,e,s),p,...Lh(p,m,e,s),m,...Lh(m,f,e,s)]))}return o}function gs(n,t){return t===n.y0?n.x0:t===n.y1?n.x1:n.x0+(n.x1-n.x0)*(t-n.y0)/(n.y1-n.y0)}function Ev(n){let t=[],e=new Set;for(let c of n)for(let h=0;h<c.length;h++){let f=c[h],p=c[(h+1)%c.length];if(e.add(f[1]),f[1]===p[1])continue;let[m,g]=f[1]<p[1]?[f,p]:[p,f];t.push({x0:m[0],y0:m[1],x1:g[0],y1:g[1]})}let i=[...e].sort((c,h)=>c-h),s=new Map(i.map(c=>[c,new Set]));for(let c of n)for(let h of c)s.get(h[1]).add(h[0]);let o=new Map(i.map((c,h)=>[c,h]));for(let c of t)for(let h=o.get(c.y0)+1;h<o.get(c.y1);h++)s.get(i[h]).add(gs(c,i[h]));let a=new Map([...s].map(([c,h])=>[c,[...h].sort((f,p)=>f-p)]));return{arestas:t,niveis:i,quebras:a,indice:o}}function Nh(n,t,e){let i=[],s=Math.min(t,e),o=Math.max(t,e);for(let a of n)a>s&&a<o&&i.push(a);return t<=e?i:i.reverse()}function Av(n){let{arestas:t,niveis:e,quebras:i}=n,s=[],o=t.slice().sort((h,f)=>h.y0-f.y0),a=0,c=[];for(let h=0;h<e.length-1;h++){let f=e[h],p=e[h+1],m=(f+p)/2;for(;a<o.length&&o[a].y0<=f;)c.push(o[a++]);c=c.filter(x=>x.y1>f);let g=c.filter(x=>x.y0<=f&&x.y1>=p).map(x=>({e:x,x:gs(x,m)})).sort((x,S)=>x.x-S.x);for(let x=0;x+1<g.length;x+=2){let S=g[x].e,M=g[x+1].e,y=gs(S,f),v=gs(M,f),A=gs(S,p),P=gs(M,p);if(y===v&&A===P)continue;let E=[[y,f]];for(let N of Nh(i.get(f),y,v))E.push([N,f]);v!==y&&E.push([v,f]),E.push([P,p]);for(let N of Nh(i.get(p),P,A))E.push([N,p]);A!==P&&E.push([A,p]),s.push(E)}}return s}function sp(n,t,e,i,s){for(let o of n)for(let a=0;a<o.length;a++){let c=o[a],h=o[(a+1)%o.length],f=[c,h];if(s)if(c[1]===h[1])f=[c,...Nh(s.quebras.get(c[1]),c[0],h[0]).map(p=>[p,c[1]]),h];else{let p=c[1]<h[1]?{x0:c[0],y0:c[1],x1:h[0],y1:h[1]}:{x0:h[0],y0:h[1],x1:c[0],y1:c[1]},m=s.indice.get(p.y0),g=s.indice.get(p.y1),x=[];for(let S=m+1;S<g;S++)x.push([gs(p,s.niveis[S]),s.niveis[S]]);c[1]>h[1]&&x.reverse(),f=[c,...x,h]}for(let p=0;p+1<f.length;p++){let m=f[p],g=f[p+1];i([m[0],m[1],t],[g[0],g[1],t],[g[0],g[1],e]),i([m[0],m[1],t],[g[0],g[1],e],[m[0],m[1],e])}}}function rp(n,t,e,i){for(let s of n){if(s.length===3){let[c,h,f]=s;i([c[0],c[1],e],[h[0],h[1],e],[f[0],f[1],e]),i([c[0],c[1],t],[f[0],f[1],t],[h[0],h[1],t]);continue}let o=0,a=0;for(let c of s)o+=c[0],a+=c[1];o/=s.length,a/=s.length;for(let c=0;c<s.length;c++){let h=s[c],f=s[(c+1)%s.length];h[0]===f[0]&&h[1]===f[1]||(i([o,a,e],[h[0],h[1],e],[f[0],f[1],e]),i([o,a,t],[f[0],f[1],t],[h[0],h[1],t]))}}}function wv(n){let t=new Map,e=i=>n[i]+","+n[i+1]+","+n[i+2];for(let i=0;i<n.length;i+=9){let s=e(i),o=e(i+3),a=e(i+6);for(let c of[s+">"+o,o+">"+a,a+">"+s])t.set(c,(t.get(c)||0)+1)}for(let[i,s]of t){if(s!==1)return!1;let[o,a]=i.split(">");if(t.get(a+">"+o)!==1)return!1}return!0}function op(n,t,e,i=null){let s=[];for(let o of n){let a=o.contorno;if(a.length<3)continue;ip(a)<0&&(a=a.slice().reverse());let c=o.buracos.filter(g=>g.length>=3).map(g=>ip(g)>0?g.slice().reverse():g),h=[a,...c],f=[],p=(g,x,S)=>f.push(g[0],g[1],g[2],x[0],x[1],x[2],S[0],S[1],S[2]),m=!1;try{rp(Tv(a,c),t,e,p),sp(h,t,e,p,null),m=wv(f)}catch{m=!1}if(!m){f=[];let g=Ev(h);rp(Av(g),t,e,p),sp(h,t,e,p,g)}for(let g=0;g<f.length;g++)s.push(f[g])}if(i){let o=Math.cos(i.ang),a=Math.sin(i.ang);for(let c=0;c<s.length;c+=3){let h=s[c],f=s[c+1];s[c]=h*o-f*a+i.mx,s[c+1]=h*a+f*o+i.my}}return new Float32Array(s)}var ip,ap=fn(()=>{ms();ip=n=>{let t=0;for(let e=0,i=n.length;e<i;e++){let[s,o]=n[e],[a,c]=n[(e+1)%i];t+=s*c-a*o}return t/2}});function hp(n,t,e,i=.5){let s=t+2,o=e+2,a=(y,v)=>y<1||v<1||y>t||v>e?0:n[(v-1)*t+(y-1)],c=(y,v)=>a(y,v)>=i,h=new Map,f=new Map,p=(y,v)=>(v*s+y)*2,m=(y,v)=>(v*s+y)*2+1,g=(y,v,A,P,E)=>{if(h.has(y))return;let N=a(v,A),L=a(P,E),b=Math.abs(L-N)<1e-9?.5:Math.min(1,Math.max(0,(i-N)/(L-N))),R=v+(P-v)*b-1,W=A+(E-A)*b-1;h.set(y,[R,e-1-W])},x=(y,v)=>{(f.get(y)||f.set(y,[]).get(y)).push(v),(f.get(v)||f.set(v,[]).get(v)).push(y)};for(let y=0;y<o-1;y++)for(let v=0;v<s-1;v++){let A=c(v,y),P=c(v+1,y),E=c(v+1,y+1),N=c(v,y+1),L=(A?8:0)|(P?4:0)|(E?2:0)|(N?1:0);if(L===0||L===15)continue;let b=p(v,y),R=p(v,y+1),W=m(v,y),z=m(v+1,y);g(b,v,y,v+1,y),g(R,v,y+1,v+1,y+1),g(W,v,y,v,y+1),g(z,v+1,y,v+1,y+1);let V=(a(v,y)+a(v+1,y)+a(v+1,y+1)+a(v,y+1))/4>=i;switch(L){case 1:case 14:x(W,R);break;case 2:case 13:x(R,z);break;case 3:case 12:x(W,z);break;case 4:case 11:x(b,z);break;case 6:case 9:x(b,R);break;case 7:case 8:x(W,b);break;case 5:V?(x(W,b),x(R,z)):(x(b,z),x(W,R));break;case 10:V?(x(b,z),x(W,R)):(x(W,b),x(R,z));break}}let S=[],M=new Set;for(let y of f.keys()){if(M.has(y))continue;let v=[],A=null,P=y;for(;P!=null&&!M.has(P);){M.add(P),v.push(h.get(P));let[E,N]=f.get(P),L=E!==A?E:N;A=P,P=L}v.length>=3&&S.push(v)}return S}function Rl(n,t,e=[],i=Re.PolyFillType.pftNonZero,s=!1){let o=new Re.Clipper;o.AddPaths(t,Re.PolyType.ptSubject,!0),e.length&&o.AddPaths(e,Re.PolyType.ptClip,!0);let a=s?new Re.PolyTree:new Re.Paths;return o.Execute(n,a,i,i),a}function Dn(n,t,e=Re.JoinType.jtRound){if(!t||!n.length)return n;let i=new Re.ClipperOffset(2,.02*xe);i.AddPaths(n,e,Re.EndType.etClosedPolygon);let s=new Re.Paths;return i.Execute(s,t*xe),s}function Il(n,t,e,i=72){let s=[];for(let o=0;o<i;o++){let a=o/i*Math.PI*2;s.push({X:Math.round((n+e*Math.cos(a))*xe),Y:Math.round((t+e*Math.sin(a))*xe)})}return s}function Oh(n){let t=1/0,e=1/0,i=-1/0,s=-1/0;for(let o of n)for(let a of o)t=Math.min(t,a.X/xe),i=Math.max(i,a.X/xe),e=Math.min(e,a.Y/xe),s=Math.max(s,a.Y/xe);return{x0:t,y0:e,x1:i,y1:s}}function lp(n){return n.map(t=>t.map(e=>({X:-e.X,Y:e.Y})).reverse())}function Cv(n){if(!n.length)return[];let t=Rl(Re.ClipType.ctUnion,n,[],Re.PolyFillType.pftNonZero,!0),e=[],i=o=>o.map(a=>[a.X/xe,a.Y/xe]),s=o=>{for(let a of o.Childs()){e.push({contorno:i(a.Contour()),buracos:a.Childs().map(c=>i(c.Contour()))});for(let c of a.Childs())s(c)}};return s(t),e}function Pv(n,t){let e=-1/0;for(let i of n)for(let s=0;s<i.length;s++){let o=i[s],a=i[(s+1)%i.length],c=o.X/xe,h=a.X/xe;if(c<=t&&h>=t||h<=t&&c>=t){let f=h===c?0:(t-c)/(h-c),p=(o.Y+(a.Y-o.Y)*f)/xe;p>e&&(e=p)}}return e}function Dh(n,t,e,i,s,o,a=72){let c=[],h=(S,M,y)=>c.push(...S,...M,...y),f=(S,M)=>Array.from({length:a},(y,v)=>{let A=v/a*Math.PI*2;return[n+S*Math.cos(A),t+S*Math.sin(A),M]}),p=f(e,s),m=f(i,o),g=[n,t,s],x=[n,t,o];for(let S=0;S<a;S++){let M=(S+1)%a;h(p[S],p[M],m[M]),h(p[S],m[M],m[S]),h(x,m[S],m[M]),h(g,p[M],p[S])}return new Float32Array(c)}function Uh(n,t,e){let{L:i,A:s,w:o,h:a}=n,c=new Float32Array(o*a);for(let f=0;f<c.length;f++)c[f]=s[f]>.5&&i[f]<e?1:0;let h=_s(up(hp(po(c,o,a,1,2),o,a,.5),t),Re.PolyFillType.pftEvenOdd);if(h=_s(h.filter(Ll).filter(f=>fp(f)>1)),!h.length)throw new Error("N\xE3o achei o desenho. Use uma imagem com fundo branco ou transparente.");return h}function Bh(n,t,e,i){let{L:s,A:o,w:a,h:c}=n,h=new Float32Array(a*c);for(let p=0;p<h.length;p++)h[p]=o[p]>.5&&s[p]<e?1:0;let f=_s(up(hp(po(h,a,c,1,1),a,c,.5),t),Re.PolyFillType.pftEvenOdd);return Dn(f,i)}function pp(n,t,e){let i=Uh(n,t,e.limiarFundo),s=Vi(Dn(i,e.borda),2),o=null;if(e.furo!=="nenhum"){let{x0:f,x1:p}=Oh(s),m=e.furo==="esquerda"?.22:e.furo==="direita"?.78:.5,g=f+(p-f)*m,x=e.diametroFuro/2,S=x+e.paredeFuro,M=Pv(s,g)+x+.6;s=_s([...s,Il(g,M,S)]),o=[Il(g,M,x)],s=ur(s,o)}let a=[];e.alturaDesenho>0&&(a=Fh(Bh(n,t,e.limiarLinhas,e.engrossar),Dn(s,-.05)),o&&(a=ur(a,Dn(o,.6))),a=Vi(a,.2));let c=[{nome:"Base",cor:"base",posicoes:On(s,0,e.espessura)}];a.length&&c.push({nome:"Desenho",cor:"desenho",posicoes:On(a,e.espessura,e.espessura+e.alturaDesenho)});let h=[];return dp(s)>1&&h.push('O desenho tem partes soltas: aumente a "Borda ao redor" para juntar tudo numa pe\xE7a s\xF3.'),{objetos:[{nome:"Chaveiro",partes:c}],avisos:h}}function mp(n,t,e){let i=Uh(n,t,e.limiarFundo),s=e.altura,o=e.espAba,a=Math.max(o+1,s-e.alturaLamina),c=Vi(ur(Dn(i,e.parede+e.aba),i),.5),h=Vi(ur(Dn(i,e.parede),i),.2),f=Vi(ur(Dn(i,e.lamina),i),.1),p=[{nome:"Aba",cor:"base",posicoes:On(c,0,o)},{nome:"Parede",cor:"base",posicoes:On(h,o,a)},{nome:"L\xE2mina",cor:"base",posicoes:On(f,a,s)}],m=[];if(e.detalhes){let g=Dn(i,.01),x=s-e.massa+e.profMarca,S=Fh(Bh(n,t,e.limiarLinhas,e.engrossar),Dn(i,-e.afastarMarcas));S=Vi(S,.3),p.push({nome:"Tampa",cor:"base",posicoes:On(g,0,o)}),S.length&&x>o+.4?p.push({nome:"Marcas",cor:"desenho",posicoes:On(S,o,x)}):S.length||m.push("N\xE3o achei linhas escuras dentro do desenho para marcar a massa.")}return dp(Dn(i,e.parede+e.aba))>1&&m.push("O desenho tem partes soltas: cada uma vira um cortador separado."),{objetos:[{nome:"Cortador",partes:p}],avisos:m}}function gp(n,t,e){let i=lp(Uh(n,t,e.limiarFundo)),s=e.relevoTipo==="inteiro"?i:lp(Bh(n,t,e.limiarLinhas,e.engrossar));if(s=Vi(s,.2),!s.length)throw new Error('N\xE3o achei linhas escuras no desenho. Troque "O que fica em relevo" para "Desenho inteiro".');let o,a=Oh(s),c=(a.x0+a.x1)/2,h=(a.y0+a.y1)/2;if(e.formatoBase==="retangulo"){let x=e.margem,S=Math.min(4,x+2),M=[[{X:(a.x0-x+S)*xe,Y:(a.y0-x+S)*xe},{X:(a.x1+x-S)*xe,Y:(a.y0-x+S)*xe},{X:(a.x1+x-S)*xe,Y:(a.y1+x-S)*xe},{X:(a.x0-x+S)*xe,Y:(a.y1+x-S)*xe}].map(y=>({X:Math.round(y.X),Y:Math.round(y.Y)}))];o=Dn(M,S)}else if(e.formatoBase==="circulo"){let x=0;for(let S of s)for(let M of S)x=Math.max(x,Math.hypot(M.X/xe-c,M.Y/xe-h));o=[Il(c,h,x+e.margem,120)]}else o=Vi(Dn(_s([...i,...s]),e.margem),2),o=_s(o.filter(Ll));s=Fh(s,o);let f=[],p=[],m=e.diametroCabo*.22,g=Math.min(e.espBase-1.2,4);if(e.cabo==="separado"){let x=[Il(c,h,m+e.folga)],S=[{nome:"Base (com encaixe)",cor:"base",posicoes:On(ur(o,x),0,g)},{nome:"Base",cor:"base",posicoes:On(o,g,e.espBase)},{nome:"Relevo",cor:"desenho",posicoes:On(s,e.espBase,e.espBase+e.alturaRelevo)}];f.push({nome:"Carimbo",partes:S});let M=Oh(o),y=e.diametroCabo/2,v=y*.75,A=M.x1+y+10,P=h,E=Dh(A,P,y,v,0,e.alturaCabo),N=Dh(A,P,m,m,e.alturaCabo,e.alturaCabo+g-.4);f.push({nome:"Cabo",partes:[{nome:"Cabo",cor:"cabo",posicoes:E},{nome:"Pino",cor:"cabo",posicoes:N}]}),g<2&&p.push('Base fina demais para o encaixe: aumente a "Espessura da base".')}else{let x=e.alturaCabo,S=e.diametroCabo/2;f.push({nome:"Carimbo",partes:[{nome:"Cabo",cor:"cabo",posicoes:Dh(c,h,S*.75,S,0,x)},{nome:"Base",cor:"base",posicoes:On(o,x,x+e.espBase)},{nome:"Relevo",cor:"desenho",posicoes:On(s,x+e.espBase,x+e.espBase+e.alturaRelevo)}]}),p.push("Com o cabo junto, a base fica no ar: ative os suportes no Bambu Studio.")}return{objetos:f,avisos:p}}var cp,xe,Re,up,_s,ur,Fh,Ll,fp,On,Vi,dp,_p=fn(()=>{cp=im(np());ap();Rh();xe=1e3,Re=cp.default;up=(n,t)=>Re.Clipper.CleanPolygons(n.map(e=>e.map(([i,s])=>({X:Math.round(i*t*xe),Y:Math.round(s*t*xe)}))),.03*xe);_s=(n,t=Re.PolyFillType.pftNonZero)=>Rl(Re.ClipType.ctUnion,n,[],t),ur=(n,t)=>Rl(Re.ClipType.ctDifference,n,t),Fh=(n,t)=>Rl(Re.ClipType.ctIntersection,n,t),Ll=n=>Re.Clipper.Orientation(n),fp=n=>Math.abs(Re.Clipper.Area(n))/(xe*xe);On=(n,t,e)=>e-t>.001?op(Cv(n),t,e):new Float32Array(0);Vi=(n,t)=>_s(n.filter(e=>!Ll(e)||fp(e)>t)),dp=n=>n.filter(Ll).length});function kh(n,t){let e=n.base/2,i=n.boca/2,s=e+(i-e)*t,o=Math.max(e,i)*n.bojo;switch(n.perfil){case"bojudo":return s+o*Math.sin(Math.PI*t);case"tulipa":return e+(i-e)*t*t+o*.6*Math.sin(Math.PI*t*.9);case"garrafa":return s+(t<.75?o*Math.sin(Math.PI*t/.75):0);case"ampulheta":return Math.max(s*.25,s-o*Math.sin(Math.PI*t));default:return s}}function Iv(n,t,e){if(n.lateral==="ondas")return t+n.ampOndas*Math.cos(n.nOndas*e);if(n.lateral==="facetas"){let i=n.nFacetas,s=2*Math.PI/i,o=(e%s+s)%s-s/2;return t*Math.cos(Math.PI/i)/Math.cos(o)}return t}function xp(n){let t=n.altura,e=n.lateral==="ondas"?Math.max(180,n.nOndas*12):192,i=n.lateral==="facetas"?n.nFacetas*Math.ceil(e/n.nFacetas):e,s=Math.max(40,Math.min(300,Math.round(t/.8))),o=n.torcao*Math.PI/180,a=(y,v)=>{let A=y/t,P=kh(n,A),E=o*A,N=new Array(i);for(let L=0;L<i;L++){let b=L/i*Math.PI*2,R=Math.max(.5,Iv(n,P,b-E)-v);N[L]=[R*Math.cos(b),R*Math.sin(b),y]}return N},c=[],h=(y,v,A)=>c.push(y[0],y[1],y[2],v[0],v[1],v[2],A[0],A[1],A[2]),f=(y,v)=>{for(let A=0;A<y.length-1;A++){let P=y[A],E=y[A+1];for(let N=0;N<i;N++){let L=(N+1)%i;v?(h(P[N],P[L],E[L]),h(P[N],E[L],E[N])):(h(P[N],E[L],P[L]),h(P[N],E[N],E[L]))}}},p=(y,v,A)=>{for(let P=0;P<i;P++){let E=(P+1)%i;A?h(y,v[P],v[E]):h(y,v[E],v[P])}},m=[];for(let y=0;y<=s;y++)m.push(a(t*y/s,0));f(m,!0),p([0,0,0],m[0],!1);let g=1/0;if(n.espiral)p([0,0,t],m[s],!0);else{let y=Math.min(n.fundo,t-1),v=[],A=Math.max(10,Math.round(s*(t-y)/t));for(let N=0;N<=A;N++)v.push(a(y+(t-y)*N/A,n.parede));f(v,!1),p([0,0,y],v[0],!0);let P=m[s],E=v[A];for(let N=0;N<i;N++){let L=(N+1)%i;h(E[N],P[N],P[L]),h(E[N],P[L],E[L])}for(let N of v)for(let L of N)g=Math.min(g,Math.hypot(L[0],L[1]))}let x=0;for(let y of m)for(let v of y)x=Math.max(x,Math.hypot(v[0],v[1]));let S=[];!n.espiral&&g<2&&S.push("A parede \xE9 grossa demais para este formato: o vaso fecha por dentro. Diminua a parede ou aumente as larguras.");let M=0;for(let y=0;y<s;y++){let v=y/s,A=(y+1)/s,P=kh(n,A)-kh(n,v),E=t/s;M=Math.max(M,Math.atan2(P,E)*180/Math.PI)}return M>55&&S.push(`A lateral abre muito r\xE1pido (${M.toFixed(0)}\xB0): pode precisar de suporte ou ficar ca\xEDda. Reduza o "Bojo" ou a diferen\xE7a entre boca e base.`),n.espiral&&S.push('No Bambu Studio: Outros \u2192 ative "Modo vaso espiral". A parede sai com 1 linha.'),{objetos:[{nome:"Vaso",partes:[{nome:"Vaso",cor:"base",posicoes:new Float32Array(c)}]}],avisos:S,diametroMax:x*2}}var yp=fn(()=>{});function zh(n,t){if(t===jc)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),n;if(t===ar||t===lo){let e=n.getIndex();if(e===null){let o=[],a=n.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);n.setIndex(o),e=n.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),n}let i=e.count-2,s=[];if(t===ar)for(let o=1;o<=i;o++)s.push(e.getX(0)),s.push(e.getX(o)),s.push(e.getX(o+1));else for(let o=0;o<i;o++)o%2===0?(s.push(e.getX(o)),s.push(e.getX(o+1)),s.push(e.getX(o+2))):(s.push(e.getX(o+2)),s.push(e.getX(o+1)),s.push(e.getX(o)));return s.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),n.setIndex(s),n.clearGroups(),n}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),n}var vp=fn(()=>{ms()});function Sp(n){let t=new Map,e=new Map,i=n.clone();return Mp(n,i,function(s,o){t.set(o,s),e.set(s,o)}),i.traverse(function(s){if(!s.isSkinnedMesh)return;let o=s,a=t.get(s),c=a.skeleton.bones;o.skeleton=a.skeleton.clone(),o.bindMatrix.copy(a.bindMatrix),o.skeleton.bones=c.map(function(h){return e.get(h)}),o.bind(o.skeleton,o.bindMatrix)}),i}function Mp(n,t,e){e(n,t);for(let i=0;i<n.children.length;i++)Mp(n.children[i],t.children[i],e)}var bp=fn(()=>{});function Rv(){let n={};return{get:function(t){return n[t]},add:function(t,e){n[t]=e},remove:function(t){delete n[t]},removeAll:function(){n={}}}}function Ae(n,t,e){let i=n.json.materials[t];return i.extensions&&i.extensions[e]?i.extensions[e]:null}function Dv(n){return n.DefaultMaterial===void 0&&(n.DefaultMaterial=new xi({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:$n})),n.DefaultMaterial}function xs(n,t,e){for(let i in e.extensions)n[i]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[i]=e.extensions[i])}function ni(n,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(n.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function Ov(n,t,e){let i=!1,s=!1,o=!1;for(let f=0,p=t.length;f<p;f++){let m=t[f];if(m.POSITION!==void 0&&(i=!0),m.NORMAL!==void 0&&(s=!0),m.COLOR_0!==void 0&&(o=!0),i&&s&&o)break}if(!i&&!s&&!o)return Promise.resolve(n);let a=[],c=[],h=[];for(let f=0,p=t.length;f<p;f++){let m=t[f];if(i){let g=m.POSITION!==void 0?e.getDependency("accessor",m.POSITION):n.attributes.position;a.push(g)}if(s){let g=m.NORMAL!==void 0?e.getDependency("accessor",m.NORMAL):n.attributes.normal;c.push(g)}if(o){let g=m.COLOR_0!==void 0?e.getDependency("accessor",m.COLOR_0):n.attributes.color;h.push(g)}}return Promise.all([Promise.all(a),Promise.all(c),Promise.all(h)]).then(function(f){let p=f[0],m=f[1],g=f[2];return i&&(n.morphAttributes.position=p),s&&(n.morphAttributes.normal=m),o&&(n.morphAttributes.color=g),n.morphTargetsRelative=!0,n})}function Fv(n,t){if(n.updateMorphTargets(),t.weights!==void 0)for(let e=0,i=t.weights.length;e<i;e++)n.morphTargetInfluences[e]=t.weights[e];if(t.extras&&Array.isArray(t.extras.targetNames)){let e=t.extras.targetNames;if(n.morphTargetInfluences.length===e.length){n.morphTargetDictionary={};for(let i=0,s=e.length;i<s;i++)n.morphTargetDictionary[e[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Uv(n){let t,e=n.extensions&&n.extensions[oe.KHR_DRACO_MESH_COMPRESSION];if(e?t="draco:"+e.bufferView+":"+e.indices+":"+Vh(e.attributes):t=n.indices+":"+Vh(n.attributes)+":"+n.mode,n.targets!==void 0)for(let i=0,s=n.targets.length;i<s;i++)t+=":"+Vh(n.targets[i]);return t}function Vh(n){let t="",e=Object.keys(n).sort();for(let i=0,s=e.length;i<s;i++)t+=e[i]+":"+n[e[i]]+";";return t}function pu(n){switch(n){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Bv(n){return n.search(/\.jpe?g($|\?)/i)>0||n.search(/^data\:image\/jpeg/)===0?"image/jpeg":n.search(/\.webp($|\?)/i)>0||n.search(/^data\:image\/webp/)===0?"image/webp":n.search(/\.ktx2($|\?)/i)>0||n.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}function zv(n,t,e){let i=t.attributes,s=new rn;if(i.POSITION!==void 0){let c=e.json.accessors[i.POSITION],h=c.min,f=c.max;if(h!==void 0&&f!==void 0){if(s.set(new G(h[0],h[1],h[2]),new G(f[0],f[1],f[2])),c.normalized){let p=pu(fr[c.componentType]);s.min.multiplyScalar(p),s.max.multiplyScalar(p)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let o=t.targets;if(o!==void 0){let c=new G,h=new G;for(let f=0,p=o.length;f<p;f++){let m=o[f];if(m.POSITION!==void 0){let g=e.json.accessors[m.POSITION],x=g.min,S=g.max;if(x!==void 0&&S!==void 0){if(h.setX(Math.max(Math.abs(x[0]),Math.abs(S[0]))),h.setY(Math.max(Math.abs(x[1]),Math.abs(S[1]))),h.setZ(Math.max(Math.abs(x[2]),Math.abs(S[2]))),g.normalized){let M=pu(fr[g.componentType]);h.multiplyScalar(M)}c.max(h)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(c)}n.boundingBox=s;let a=new pn;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,n.boundingSphere=a}function wp(n,t,e){let i=t.attributes,s=[];function o(a,c){return e.getDependency("accessor",a).then(function(h){n.setAttribute(c,h)})}for(let a in i){let c=du[a]||a.toLowerCase();c in n.attributes||s.push(o(i[a],c))}if(t.indices!==void 0&&!n.index){let a=e.getDependency("accessor",t.indices).then(function(c){n.setIndex(c)});s.push(a)}return se.workingColorSpace!==sn&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${se.workingColorSpace}" not supported.`),ni(n,t),zv(n,t,e),Promise.all(s).then(function(){return t.targets!==void 0?Ov(n,t.targets,e):n})}var Nl,oe,Xh,Wh,Yh,qh,Zh,Jh,Kh,$h,jh,Qh,tu,eu,nu,iu,su,ru,ou,Dl,au,Cp,mo,Tp,lu,cu,hu,uu,Ol,Lv,fu,Fn,fr,Ep,Ap,Hh,du,Xi,Nv,Gh,kv,mu,Pp=fn(()=>{ms();vp();bp();Nl=class extends Kn{constructor(t){super(t),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new qh(e)}),this.register(function(e){return new Zh(e)}),this.register(function(e){return new Jh(e)}),this.register(function(e){return new su(e)}),this.register(function(e){return new ru(e)}),this.register(function(e){return new ou(e)}),this.register(function(e){return new $h(e)}),this.register(function(e){return new jh(e)}),this.register(function(e){return new Qh(e)}),this.register(function(e){return new tu(e)}),this.register(function(e){return new Yh(e)}),this.register(function(e){return new eu(e)}),this.register(function(e){return new Kh(e)}),this.register(function(e){return new iu(e)}),this.register(function(e){return new nu(e)}),this.register(function(e){return new Xh(e)}),this.register(function(e){return new Dl(e,oe.EXT_MESHOPT_COMPRESSION)}),this.register(function(e){return new Dl(e,oe.KHR_MESHOPT_COMPRESSION)}),this.register(function(e){return new au(e)})}load(t,e,i,s){let o=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let f=bi.extractUrlBase(t);a=bi.resolveURL(f,this.path)}else a=bi.extractUrlBase(t);this.manager.itemStart(t);let c=function(f){s?s(f):console.error(f),o.manager.itemError(t),o.manager.itemEnd(t)},h=new js(this.manager);h.setPriority(this.priority),h.setCache(this.cache),h.setPath(this.path),h.setResponseType("arraybuffer"),h.setRequestHeader(this.requestHeader),h.setWithCredentials(this.withCredentials),h.load(t,function(f){try{o.parse(f,a,function(p){e(p),o.manager.itemEnd(t)},c)}catch(p){c(p)}},i,c)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}parse(t,e,i,s){let o,a={},c={},h=new TextDecoder;if(typeof t=="string")o=JSON.parse(t);else if(t instanceof ArrayBuffer)if(h.decode(new Uint8Array(t,0,4))===Cp){try{a[oe.KHR_BINARY_GLTF]=new lu(t)}catch(m){s&&s(m);return}o=JSON.parse(a[oe.KHR_BINARY_GLTF].content)}else o=JSON.parse(h.decode(t));else o=t;if(o.asset===void 0||o.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let f=new mu(o,{path:e||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});f.fileLoader.setRequestHeader(this.requestHeader);for(let p=0;p<this.pluginCallbacks.length;p++){let m=this.pluginCallbacks[p](f);m.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),c[m.name]=m,a[m.name]=!0}if(o.extensionsUsed)for(let p=0;p<o.extensionsUsed.length;++p){let m=o.extensionsUsed[p],g=o.extensionsRequired||[];switch(m){case oe.KHR_MATERIALS_UNLIT:a[m]=new Wh;break;case oe.KHR_DRACO_MESH_COMPRESSION:a[m]=new cu(o,this.dracoLoader);break;case oe.KHR_TEXTURE_TRANSFORM:a[m]=new hu;break;case oe.KHR_MESH_QUANTIZATION:a[m]=new uu;break;default:g.indexOf(m)>=0&&c[m]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+m+'".')}}f.setExtensions(a),f.setPlugins(c),f.parse(i,s)}parseAsync(t,e){let i=this;return new Promise(function(s,o){i.parse(t,e,s,o)})}};oe={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Xh=class{constructor(t){this.parser=t,this.name=oe.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let t=this.parser,e=this.parser.json.nodes||[];for(let i=0,s=e.length;i<s;i++){let o=e[i];o.extensions&&o.extensions[this.name]&&o.extensions[this.name].light!==void 0&&t._addNodeRef(this.cache,o.extensions[this.name].light)}}_loadLight(t){let e=this.parser,i="light:"+t,s=e.cache.get(i);if(s)return s;let o=e.json,h=((o.extensions&&o.extensions[this.name]||{}).lights||[])[t],f,p=new Xt(16777215);h.color!==void 0&&p.setRGB(h.color[0],h.color[1],h.color[2],sn);let m=h.range!==void 0?h.range:0;switch(h.type){case"directional":f=new ki(p),f.target.position.set(0,0,-1),f.add(f.target);break;case"point":f=new jr(p),f.distance=m;break;case"spot":f=new $r(p),f.distance=m,h.spot=h.spot||{},h.spot.innerConeAngle=h.spot.innerConeAngle!==void 0?h.spot.innerConeAngle:0,h.spot.outerConeAngle=h.spot.outerConeAngle!==void 0?h.spot.outerConeAngle:Math.PI/4,f.angle=h.spot.outerConeAngle,f.penumbra=1-h.spot.innerConeAngle/h.spot.outerConeAngle,f.target.position.set(0,0,-1),f.add(f.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+h.type)}return f.position.set(0,0,0),ni(f,h),h.intensity!==void 0&&(f.intensity=h.intensity),f.name=e.createUniqueName(h.name||"light_"+t),s=Promise.resolve(f),e.cache.add(i,s),s}getDependency(t,e){if(t==="light")return this._loadLight(e)}createNodeAttachment(t){let e=this,i=this.parser,o=i.json.nodes[t],c=(o.extensions&&o.extensions[this.name]||{}).light;return c===void 0?null:this._loadLight(c).then(function(h){return i._getNodeRef(e.cache,c,h)})}},Wh=class{constructor(){this.name=oe.KHR_MATERIALS_UNLIT}getMaterialType(){return In}extendParams(t,e,i){let s=[];t.color=new Xt(1,1,1),t.opacity=1;let o=e.pbrMetallicRoughness;if(o){if(Array.isArray(o.baseColorFactor)){let a=o.baseColorFactor;t.color.setRGB(a[0],a[1],a[2],sn),t.opacity=a[3]}o.baseColorTexture!==void 0&&s.push(i.assignTexture(t,"map",o.baseColorTexture,Fe))}return Promise.all(s)}},Yh=class{constructor(t){this.parser=t,this.name=oe.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,e){let i=Ae(this.parser,t,this.name);return i===null||i.emissiveStrength!==void 0&&(e.emissiveIntensity=i.emissiveStrength),Promise.resolve()}},qh=class{constructor(t){this.parser=t,this.name=oe.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){return Ae(this.parser,t,this.name)!==null?on:null}extendMaterialParams(t,e){let i=Ae(this.parser,t,this.name);if(i===null)return Promise.resolve();let s=[];if(i.clearcoatFactor!==void 0&&(e.clearcoat=i.clearcoatFactor),i.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(e,"clearcoatMap",i.clearcoatTexture)),i.clearcoatRoughnessFactor!==void 0&&(e.clearcoatRoughness=i.clearcoatRoughnessFactor),i.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(e,"clearcoatRoughnessMap",i.clearcoatRoughnessTexture)),i.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(e,"clearcoatNormalMap",i.clearcoatNormalTexture)),i.clearcoatNormalTexture.scale!==void 0)){let o=i.clearcoatNormalTexture.scale;e.clearcoatNormalScale=new Ht(o,o)}return Promise.all(s)}},Zh=class{constructor(t){this.parser=t,this.name=oe.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(t){return Ae(this.parser,t,this.name)!==null?on:null}extendMaterialParams(t,e){let i=Ae(this.parser,t,this.name);if(i===null)return Promise.resolve();let s=[];return e.diffuseRoughness=i.diffuseRoughnessFactor!==void 0?i.diffuseRoughnessFactor:0,i.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(e,"diffuseRoughnessMap",i.diffuseRoughnessTexture)),Promise.all(s)}},Jh=class{constructor(t){this.parser=t,this.name=oe.KHR_MATERIALS_DISPERSION}getMaterialType(t){return Ae(this.parser,t,this.name)!==null?on:null}extendMaterialParams(t,e){let i=Ae(this.parser,t,this.name);return i===null||(e.dispersion=i.dispersion!==void 0?i.dispersion:0),Promise.resolve()}},Kh=class{constructor(t){this.parser=t,this.name=oe.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){return Ae(this.parser,t,this.name)!==null?on:null}extendMaterialParams(t,e){let i=Ae(this.parser,t,this.name);if(i===null)return Promise.resolve();let s=[];return i.iridescenceFactor!==void 0&&(e.iridescence=i.iridescenceFactor),i.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(e,"iridescenceMap",i.iridescenceTexture)),i.iridescenceIor!==void 0&&(e.iridescenceIOR=i.iridescenceIor),i.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessMinimum=i.iridescenceThicknessMinimum),i.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessMaximum=i.iridescenceThicknessMaximum),i.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(e,"iridescenceThicknessMap",i.iridescenceThicknessTexture)),Promise.all(s)}},$h=class{constructor(t){this.parser=t,this.name=oe.KHR_MATERIALS_SHEEN}getMaterialType(t){return Ae(this.parser,t,this.name)!==null?on:null}extendMaterialParams(t,e){let i=Ae(this.parser,t,this.name);if(i===null)return Promise.resolve();let s=[];if(e.sheenColor=new Xt(0,0,0),e.sheenRoughness=0,e.sheen=1,i.sheenColorFactor!==void 0){let o=i.sheenColorFactor;e.sheenColor.setRGB(o[0],o[1],o[2],sn)}return i.sheenRoughnessFactor!==void 0&&(e.sheenRoughness=i.sheenRoughnessFactor),i.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(e,"sheenColorMap",i.sheenColorTexture,Fe)),i.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(e,"sheenRoughnessMap",i.sheenRoughnessTexture)),Promise.all(s)}},jh=class{constructor(t){this.parser=t,this.name=oe.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){return Ae(this.parser,t,this.name)!==null?on:null}extendMaterialParams(t,e){let i=Ae(this.parser,t,this.name);if(i===null)return Promise.resolve();let s=[];return i.transmissionFactor!==void 0&&(e.transmission=i.transmissionFactor),i.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(e,"transmissionMap",i.transmissionTexture)),Promise.all(s)}},Qh=class{constructor(t){this.parser=t,this.name=oe.KHR_MATERIALS_VOLUME}getMaterialType(t){return Ae(this.parser,t,this.name)!==null?on:null}extendMaterialParams(t,e){let i=Ae(this.parser,t,this.name);if(i===null)return Promise.resolve();let s=[];e.thickness=i.thicknessFactor!==void 0?i.thicknessFactor:0,i.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(e,"thicknessMap",i.thicknessTexture)),e.attenuationDistance=i.attenuationDistance||1/0;let o=i.attenuationColor||[1,1,1];return e.attenuationColor=new Xt().setRGB(o[0],o[1],o[2],sn),Promise.all(s)}},tu=class{constructor(t){this.parser=t,this.name=oe.KHR_MATERIALS_IOR}getMaterialType(t){return Ae(this.parser,t,this.name)!==null?on:null}extendMaterialParams(t,e){let i=Ae(this.parser,t,this.name);return i===null||(e.ior=i.ior!==void 0?i.ior:1.5,e.ior===0&&(e.ior=1e3)),Promise.resolve()}},eu=class{constructor(t){this.parser=t,this.name=oe.KHR_MATERIALS_SPECULAR}getMaterialType(t){return Ae(this.parser,t,this.name)!==null?on:null}extendMaterialParams(t,e){let i=Ae(this.parser,t,this.name);if(i===null)return Promise.resolve();let s=[];e.specularIntensity=i.specularFactor!==void 0?i.specularFactor:1,i.specularTexture!==void 0&&s.push(this.parser.assignTexture(e,"specularIntensityMap",i.specularTexture));let o=i.specularColorFactor||[1,1,1];return e.specularColor=new Xt().setRGB(o[0],o[1],o[2],sn),i.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(e,"specularColorMap",i.specularColorTexture,Fe)),Promise.all(s)}},nu=class{constructor(t){this.parser=t,this.name=oe.EXT_MATERIALS_BUMP}getMaterialType(t){return Ae(this.parser,t,this.name)!==null?on:null}extendMaterialParams(t,e){let i=Ae(this.parser,t,this.name);if(i===null)return Promise.resolve();let s=[];return e.bumpScale=i.bumpFactor!==void 0?i.bumpFactor:1,i.bumpTexture!==void 0&&s.push(this.parser.assignTexture(e,"bumpMap",i.bumpTexture)),Promise.all(s)}},iu=class{constructor(t){this.parser=t,this.name=oe.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){return Ae(this.parser,t,this.name)!==null?on:null}extendMaterialParams(t,e){let i=Ae(this.parser,t,this.name);if(i===null)return Promise.resolve();let s=[];return i.anisotropyStrength!==void 0&&(e.anisotropy=i.anisotropyStrength),i.anisotropyRotation!==void 0&&(e.anisotropyRotation=i.anisotropyRotation),i.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(e,"anisotropyMap",i.anisotropyTexture)),Promise.all(s)}},su=class{constructor(t){this.parser=t,this.name=oe.KHR_TEXTURE_BASISU}loadTexture(t){let e=this.parser,i=e.json,s=i.textures[t];if(!s.extensions||!s.extensions[this.name])return null;let o=s.extensions[this.name],a=e.options.ktx2Loader;if(!a){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return e.loadTextureImage(t,o.source,a)}},ru=class{constructor(t){this.parser=t,this.name=oe.EXT_TEXTURE_WEBP}loadTexture(t){let e=this.name,i=this.parser,s=i.json,o=s.textures[t];if(!o.extensions||!o.extensions[e])return null;let a=o.extensions[e],c=s.images[a.source],h=i.textureLoader;if(c.uri){let f=i.options.manager.getHandler(c.uri);f!==null&&(h=f)}return i.loadTextureImage(t,a.source,h)}},ou=class{constructor(t){this.parser=t,this.name=oe.EXT_TEXTURE_AVIF}loadTexture(t){let e=this.name,i=this.parser,s=i.json,o=s.textures[t];if(!o.extensions||!o.extensions[e])return null;let a=o.extensions[e],c=s.images[a.source],h=i.textureLoader;if(c.uri){let f=i.options.manager.getHandler(c.uri);f!==null&&(h=f)}return i.loadTextureImage(t,a.source,h)}},Dl=class{constructor(t,e){this.name=e,this.parser=t}loadBufferView(t){let e=this.parser.json,i=e.bufferViews[t];if(i.extensions&&i.extensions[this.name]){let s=i.extensions[this.name],o=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(e.extensionsRequired&&e.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return o.then(function(c){let h=s.byteOffset||0,f=s.byteLength||0,p=s.count,m=s.byteStride,g=new Uint8Array(c,h,f);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(p,m,g,s.mode,s.filter).then(function(x){return x.buffer}):a.ready.then(function(){let x=new ArrayBuffer(p*m);return a.decodeGltfBuffer(new Uint8Array(x),p,m,g,s.mode,s.filter),x})})}else return null}},au=class{constructor(t){this.name=oe.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){let e=this.parser.json,i=e.nodes[t];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;let s=e.meshes[i.mesh];for(let f of s.primitives)if(f.mode!==Fn.TRIANGLES&&f.mode!==Fn.TRIANGLE_STRIP&&f.mode!==Fn.TRIANGLE_FAN&&f.mode!==void 0)return null;let a=i.extensions[this.name].attributes,c=[],h={};for(let f in a)c.push(this.parser.getDependency("accessor",a[f]).then(p=>(h[f]=p,h[f])));return c.length<1?null:(c.push(this.parser.createNodeMesh(t)),Promise.all(c).then(f=>{let p=f.pop(),m=p.isGroup?p.children:[p],g=f[0].count,x=[];for(let S of m){let M=new te,y=new G,v=new Qe,A=new G(1,1,1),P=new Ur(S.geometry,S.material,g);for(let N=0;N<g;N++)h.TRANSLATION&&y.fromBufferAttribute(h.TRANSLATION,N),h.ROTATION&&v.fromBufferAttribute(h.ROTATION,N),h.SCALE&&A.fromBufferAttribute(h.SCALE,N),P.setMatrixAt(N,M.compose(y,v,A));let E=null;for(let N in h)if(N==="_COLOR_0"){let L=h[N];P.instanceColor=new mi(L.array,L.itemSize,L.normalized)}else if(N!=="TRANSLATION"&&N!=="ROTATION"&&N!=="SCALE"){if(E===null){let b=P.geometry;E=new We,E.name=b.name;for(let R in b.attributes)E.setAttribute(R,b.attributes[R]);for(let R in b.morphAttributes)E.morphAttributes[R]=b.morphAttributes[R];b.index!==null&&E.setIndex(b.index),E.morphTargetsRelative=b.morphTargetsRelative;for(let R of b.groups)E.addGroup(R.start,R.count,R.materialIndex);b.boundingBox!==null&&(E.boundingBox=b.boundingBox.clone()),b.boundingSphere!==null&&(E.boundingSphere=b.boundingSphere.clone()),E.drawRange.start=b.drawRange.start,E.drawRange.count=b.drawRange.count,E.userData=Object.assign({},b.userData),P.geometry=E}let L=h[N];E.setAttribute(N,new mi(L.array,L.itemSize,L.normalized))}Te.prototype.copy.call(P,S),this.parser.assignFinalMaterial(P),x.push(P)}return p.isGroup?(p.clear(),p.add(...x),p):x[0]}))}},Cp="glTF",mo=12,Tp={JSON:1313821514,BIN:5130562},lu=class{constructor(t){this.name=oe.KHR_BINARY_GLTF,this.content=null,this.body=null;let e=new DataView(t,0,mo),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(t.slice(0,4))),version:e.getUint32(4,!0),length:e.getUint32(8,!0)},this.header.magic!==Cp)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-mo,o=new DataView(t,mo),a=0;for(;a<s;){let c=o.getUint32(a,!0);a+=4;let h=o.getUint32(a,!0);if(a+=4,h===Tp.JSON){let f=new Uint8Array(t,mo+a,c);this.content=i.decode(f)}else if(h===Tp.BIN){let f=mo+a;this.body=t.slice(f,f+c)}a+=c}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},cu=class{constructor(t,e){if(!e)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=oe.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=e,this.dracoLoader.preload()}decodePrimitive(t,e){let i=this.json,s=this.dracoLoader,o=t.extensions[this.name].bufferView,a=t.extensions[this.name].attributes,c={},h={},f={};for(let p in a){let m=du[p]||p.toLowerCase();c[m]=a[p]}for(let p in t.attributes){let m=du[p]||p.toLowerCase();if(a[p]!==void 0){let g=i.accessors[t.attributes[p]],x=fr[g.componentType];f[m]=x.name,h[m]=g.normalized===!0}}return e.getDependency("bufferView",o).then(function(p){return new Promise(function(m,g){s.decodeDracoFile(p,function(x){for(let S in x.attributes){let M=x.attributes[S],y=h[S];y!==void 0&&(M.normalized=y)}m(x)},c,f,sn,g)})})}},hu=class{constructor(){this.name=oe.KHR_TEXTURE_TRANSFORM}extendTexture(t,e){if((e.texCoord===void 0||e.texCoord===t.channel)&&e.offset===void 0&&e.rotation===void 0&&e.scale===void 0)return t;if(t=t.clone(),e.texCoord!==void 0&&(t.channel=e.texCoord),e.offset!==void 0&&t.offset.fromArray(e.offset),e.rotation!==void 0&&(t.rotation=e.rotation),e.scale!==void 0&&t.repeat.fromArray(e.scale),e.rotation!==void 0){let i=Math.cos(t.rotation),s=Math.sin(t.rotation);t.matrix.set(t.repeat.x*i,t.repeat.y*s,t.offset.x,-t.repeat.x*s,t.repeat.y*i,t.offset.y,0,0,1),t.matrixAutoUpdate=!1}return t.needsUpdate=!0,t}},uu=class{constructor(){this.name=oe.KHR_MESH_QUANTIZATION}},Ol=class extends Jn{constructor(t,e,i,s){super(t,e,i,s)}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,o=t*s*3+s;for(let a=0;a!==s;a++)e[a]=i[o+a];return e}interpolate_(t,e,i,s){let o=this.resultBuffer,a=this.sampleValues,c=this.valueSize,h=c*2,f=c*3,p=s-e,m=(i-e)/p,g=m*m,x=g*m,S=t*f,M=S-f,y=-2*x+3*g,v=x-g,A=1-y,P=v-g+m;for(let E=0;E!==c;E++){let N=a[M+E+c],L=a[M+E+h]*p,b=a[S+E+c],R=a[S+E]*p;o[E]=A*N+P*L+y*b+v*R}return o}},Lv=new Qe,fu=class extends Ol{interpolate_(t,e,i,s){let o=super.interpolate_(t,e,i,s);return Lv.fromArray(o).normalize().toArray(o),o}},Fn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},fr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Ep={9728:Ie,9729:ke,9984:La,9985:rr,9986:fs,9987:Ln},Ap={33071:Cn,33648:ks,10497:Fi},Hh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},du={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Xi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Nv={CUBICSPLINE:void 0,LINEAR:ts,STEP:Qi},Gh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};kv=new te,mu=class{constructor(t={},e={}){this.json=t,this.extensions={},this.plugins={},this.options=e,this.cache=new Rv,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,s=-1,o=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let c=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(c)===!0;let h=c.match(/Version\/(\d+)/);s=i&&h?parseInt(h[1],10):-1,o=c.indexOf("Firefox")>-1,a=o?c.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&s<17||o&&a<98?(this.textureLoader=new Zr(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Qr(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new js(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,e){let i=this,s=this.json,o=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(a){let c={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:i,userData:{}};return xs(o,c,s),ni(c,s),Promise.all(i._invokeAll(function(h){return h.afterRoot&&h.afterRoot(c)})).then(function(){for(let h of c.scenes)h.updateMatrixWorld();t(c)})}).catch(e)}_markDefs(){let t=this.json.nodes||[],e=this.json.skins||[],i=this.json.meshes||[];for(let s=0,o=e.length;s<o;s++){let a=e[s].joints;for(let c=0,h=a.length;c<h;c++)t[a[c]].isBone=!0}for(let s=0,o=t.length;s<o;s++){let a=t[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(i[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(t,e){e!==void 0&&(t.refs[e]===void 0&&(t.refs[e]=t.uses[e]=0),t.refs[e]++)}_getNodeRef(t,e,i){if(t.refs[e]<=1)return i;let s=i.clone(),o=(a,c)=>{let h=this.associations.get(a);h!=null&&this.associations.set(c,h);for(let[f,p]of a.children.entries())o(p,c.children[f])};return o(i,s),s.name+="_instance_"+t.uses[e]++,s}_invokeOne(t){let e=Object.values(this.plugins);e.push(this);for(let i=0;i<e.length;i++){let s=t(e[i]);if(s)return s}return null}_invokeAll(t){let e=Object.values(this.plugins);e.unshift(this);let i=[];for(let s=0;s<e.length;s++){let o=t(e[s]);o&&i.push(o)}return i}getDependency(t,e){let i=t+":"+e,s=this.cache.get(i);if(!s){switch(t){case"scene":s=this.loadScene(e);break;case"node":s=this._invokeOne(function(o){return o.loadNode&&o.loadNode(e)});break;case"mesh":s=this._invokeOne(function(o){return o.loadMesh&&o.loadMesh(e)});break;case"accessor":s=this.loadAccessor(e);break;case"bufferView":s=this._invokeOne(function(o){return o.loadBufferView&&o.loadBufferView(e)});break;case"buffer":s=this.loadBuffer(e);break;case"material":s=this._invokeOne(function(o){return o.loadMaterial&&o.loadMaterial(e)});break;case"texture":s=this._invokeOne(function(o){return o.loadTexture&&o.loadTexture(e)});break;case"skin":s=this.loadSkin(e);break;case"animation":s=this._invokeOne(function(o){return o.loadAnimation&&o.loadAnimation(e)});break;case"camera":s=this.loadCamera(e);break;default:if(s=this._invokeOne(function(o){return o!=this&&o.getDependency&&o.getDependency(t,e)}),!s)throw new Error("Unknown type: "+t);break}this.cache.add(i,s)}return s}getDependencies(t){let e=this.cache.get(t);if(!e){let i=this,s=this.json[t+(t==="mesh"?"es":"s")]||[];e=Promise.all(s.map(function(o,a){return i.getDependency(t,a)})),this.cache.add(t,e)}return e}loadBuffer(t){let e=this.json.buffers[t],i=this.fileLoader;if(e.type&&e.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+e.type+" buffer type is not supported.");if(e.uri===void 0&&t===0)return Promise.resolve(this.extensions[oe.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(o,a){i.load(bi.resolveURL(e.uri,s.path),o,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+e.uri+'".'))})})}loadBufferView(t){let e=this.json.bufferViews[t];return this.getDependency("buffer",e.buffer).then(function(i){let s=e.byteLength||0,o=e.byteOffset||0;return i.slice(o,o+s)})}loadAccessor(t){let e=this,i=this.json,s=this.json.accessors[t];if(s.bufferView===void 0&&s.sparse===void 0){let a=Hh[s.type],c=fr[s.componentType],h=s.normalized===!0,f=new c(s.count*a);return Promise.resolve(new Be(f,a,h))}let o=[];return s.bufferView!==void 0?o.push(this.getDependency("bufferView",s.bufferView)):o.push(null),s.sparse!==void 0&&(o.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),o.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(o).then(function(a){let c=a[0],h=Hh[s.type],f=fr[s.componentType],p=f.BYTES_PER_ELEMENT,m=p*h,g=s.byteOffset||0,x=s.bufferView!==void 0?i.bufferViews[s.bufferView].byteStride:void 0,S=s.normalized===!0,M,y;if(x&&x!==m){let v=Math.floor(g/x),A="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+v+":"+s.count,P=e.cache.get(A);P||(M=new f(c,v*x,s.count*x/p),P=new Ws(M,x/p),e.cache.add(A,P)),y=new Ys(P,h,g%x/p,S)}else c===null?M=new f(s.count*h):M=new f(c,g,s.count*h),y=new Be(M,h,S);if(s.sparse!==void 0){let v=Hh.SCALAR,A=fr[s.sparse.indices.componentType],P=s.sparse.indices.byteOffset||0,E=s.sparse.values.byteOffset||0,N=new A(a[1],P,s.sparse.count*v),L=new f(a[2],E,s.sparse.count*h);c!==null&&(y=new Be(y.array.slice(),y.itemSize,y.normalized)),y.normalized=!1;for(let b=0,R=N.length;b<R;b++){let W=N[b];if(y.setX(W,L[b*h]),h>=2&&y.setY(W,L[b*h+1]),h>=3&&y.setZ(W,L[b*h+2]),h>=4&&y.setW(W,L[b*h+3]),h>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}y.normalized=S}return y})}loadTexture(t){let e=this.json,i=this.options,o=e.textures[t].source,a=e.images[o],c=this.textureLoader;if(a.uri){let h=i.manager.getHandler(a.uri);h!==null&&(c=h)}return this.loadTextureImage(t,o,c)}loadTextureImage(t,e,i){let s=this,o=this.json,a=o.textures[t],c=o.images[e],h=(c.uri||c.bufferView)+":"+a.sampler;if(this.textureCache[h])return this.textureCache[h];let f=this.loadImageSource(e,i).then(function(p){p.flipY=!1,p.name=a.name||c.name||"",p.name===""&&typeof c.uri=="string"&&c.uri.startsWith("data:image/")===!1&&(p.name=c.uri);let g=(o.samplers||{})[a.sampler]||{};return p.magFilter=Ep[g.magFilter]||ke,p.minFilter=Ep[g.minFilter]||Ln,p.wrapS=Ap[g.wrapS]||Fi,p.wrapT=Ap[g.wrapT]||Fi,p.generateMipmaps=!p.isCompressedTexture&&p.minFilter!==Ie&&p.minFilter!==ke,s.associations.set(p,{textures:t}),p}).catch(function(){return null});return this.textureCache[h]=f,f}loadImageSource(t,e){let i=this,s=this.json,o=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then(g=>g.clone());let a=s.images[t],c=self.URL||self.webkitURL,h=a.uri||"",f=!1,p;if(e.isKTX2Loader===!0&&a.bufferView!==void 0)p=i.getDependency("bufferView",a.bufferView).then(function(g){return new Promise(function(x,S){e.parse(g,x,S)})});else{if(a.bufferView!==void 0)h=i.getDependency("bufferView",a.bufferView).then(function(g){f=!0;let x=new Blob([g],{type:a.mimeType});return h=c.createObjectURL(x),h});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");p=Promise.resolve(h).then(function(g){return new Promise(function(x,S){let M=x;e.isImageBitmapLoader===!0&&(M=function(y){let v=new Xe(y);v.needsUpdate=!0,x(v)}),e.load(bi.resolveURL(g,o.path),M,void 0,S)})})}let m=p.then(function(g){return f===!0&&c.revokeObjectURL(h),ni(g,a),g.userData.mimeType=a.mimeType||Bv(a.uri),g}).catch(function(g){throw console.error("THREE.GLTFLoader: Couldn't load texture",h),g});return this.sourceCache[t]=m,m}assignTexture(t,e,i,s){let o=this;return this.getDependency("texture",i.index).then(function(a){if(!a)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(a=a.clone(),a.channel=i.texCoord),o.extensions[oe.KHR_TEXTURE_TRANSFORM]){let c=i.extensions!==void 0?i.extensions[oe.KHR_TEXTURE_TRANSFORM]:void 0;if(c){let h=o.associations.get(a);a=o.extensions[oe.KHR_TEXTURE_TRANSFORM].extendTexture(a,c),o.associations.set(a,h)}}return s!==void 0&&(a.colorSpace=s),t[e]=a,a})}assignFinalMaterial(t){let e=t.geometry,i=t.material,s=e.attributes.tangent===void 0,o=e.attributes.color!==void 0,a=e.attributes.normal===void 0;if(t.isPoints){let c="PointsMaterial:"+i.uuid,h=this.cache.get(c);h||(h=new Js,mn.prototype.copy.call(h,i),h.color.copy(i.color),h.map=i.map,h.sizeAttenuation=!1,this.cache.add(c,h)),i=h}else if(t.isLine){let c="LineBasicMaterial:"+i.uuid,h=this.cache.get(c);h||(h=new gi,mn.prototype.copy.call(h,i),h.color.copy(i.color),h.map=i.map,this.cache.add(c,h)),i=h}if(s||o||a){let c="ClonedMaterial:"+i.uuid+":";s&&(c+="derivative-tangents:"),o&&(c+="vertex-colors:"),a&&(c+="flat-shading:");let h=this.cache.get(c);h||(h=i.clone(),o&&(h.vertexColors=!0),a&&(h.flatShading=!0),s&&(h.normalScale&&(h.normalScale.y*=-1),h.clearcoatNormalScale&&(h.clearcoatNormalScale.y*=-1)),this.cache.add(c,h),this.associations.set(h,this.associations.get(i))),i=h}t.material=i}getMaterialType(){return xi}loadMaterial(t){let e=this,i=this.json,s=this.extensions,o=i.materials[t],a,c={},h=o.extensions||{},f=[];if(h[oe.KHR_MATERIALS_UNLIT]){let m=s[oe.KHR_MATERIALS_UNLIT];a=m.getMaterialType(),f.push(m.extendParams(c,o,e))}else{let m=o.pbrMetallicRoughness||{};if(c.color=new Xt(1,1,1),c.opacity=1,Array.isArray(m.baseColorFactor)){let g=m.baseColorFactor;c.color.setRGB(g[0],g[1],g[2],sn),c.opacity=g[3]}m.baseColorTexture!==void 0&&f.push(e.assignTexture(c,"map",m.baseColorTexture,Fe)),c.metalness=m.metallicFactor!==void 0?m.metallicFactor:1,c.roughness=m.roughnessFactor!==void 0?m.roughnessFactor:1,m.metallicRoughnessTexture!==void 0&&(f.push(e.assignTexture(c,"metalnessMap",m.metallicRoughnessTexture)),f.push(e.assignTexture(c,"roughnessMap",m.metallicRoughnessTexture))),a=this._invokeOne(function(g){return g.getMaterialType&&g.getMaterialType(t)}),f.push(Promise.all(this._invokeAll(function(g){return g.extendMaterialParams&&g.extendMaterialParams(t,c)})))}o.doubleSided===!0&&(c.side=Rn);let p=o.alphaMode||Gh.OPAQUE;if(p===Gh.BLEND?(c.transparent=!0,c.depthWrite=!1):(c.transparent=!1,p===Gh.MASK&&(c.alphaTest=o.alphaCutoff!==void 0?o.alphaCutoff:.5)),o.normalTexture!==void 0&&a!==In&&(f.push(e.assignTexture(c,"normalMap",o.normalTexture)),c.normalScale=new Ht(1,1),o.normalTexture.scale!==void 0)){let m=o.normalTexture.scale;c.normalScale.set(m,m)}if(o.occlusionTexture!==void 0&&a!==In&&(f.push(e.assignTexture(c,"aoMap",o.occlusionTexture)),o.occlusionTexture.strength!==void 0&&(c.aoMapIntensity=o.occlusionTexture.strength)),o.emissiveFactor!==void 0&&a!==In){let m=o.emissiveFactor;c.emissive=new Xt().setRGB(m[0],m[1],m[2],sn)}return o.emissiveTexture!==void 0&&a!==In&&f.push(e.assignTexture(c,"emissiveMap",o.emissiveTexture,Fe)),Promise.all(f).then(function(){let m=new a(c);return o.name&&(m.name=o.name),ni(m,o),e.associations.set(m,{materials:t}),o.extensions&&xs(s,m,o),m})}createUniqueName(t){let e=ye.sanitizeNodeName(t||"");return e in this.nodeNamesUsed?e+"_"+ ++this.nodeNamesUsed[e]:(this.nodeNamesUsed[e]=0,e)}loadGeometries(t){let e=this,i=this.extensions,s=this.primitiveCache;function o(c){return i[oe.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(c,e).then(function(h){return wp(h,c,e)})}let a=[];for(let c=0,h=t.length;c<h;c++){let f=t[c],p=Uv(f),m=s[p];if(m)a.push(m.promise);else{let g;f.extensions&&f.extensions[oe.KHR_DRACO_MESH_COMPRESSION]?g=o(f):g=wp(new We,f,e),f.mode===Fn.TRIANGLE_STRIP?g=g.then(x=>zh(x,lo)):f.mode===Fn.TRIANGLE_FAN&&(g=g.then(x=>zh(x,ar))),s[p]={primitive:f,promise:g},a.push(g)}}return Promise.all(a)}loadMesh(t){let e=this,i=this.json,s=this.extensions,o=i.meshes[t],a=o.primitives,c=[];for(let h=0,f=a.length;h<f;h++){let p=a[h].material===void 0?Dv(this.cache):this.getDependency("material",a[h].material);c.push(p)}return c.push(e.loadGeometries(a)),Promise.all(c).then(async function(h){let f=h.slice(0,h.length-1),p=h[h.length-1],m=[];for(let x=0,S=p.length;x<S;x++){let M=p[x],y=a[x],v,A=f[x];if(y.mode===Fn.TRIANGLES||y.mode===Fn.TRIANGLE_STRIP||y.mode===Fn.TRIANGLE_FAN||y.mode===void 0){let P=o.isSkinnedMesh===!0,E=M.hasAttribute("skinIndex")&&M.hasAttribute("skinWeight");P&&E===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),v=P&&E?new Or(M,A):new Ye(M,A),v.isSkinnedMesh===!0&&v.normalizeSkinWeights()}else if(y.mode===Fn.LINES)v=new is(M,A);else if(y.mode===Fn.LINE_STRIP)v=new ns(M,A);else if(y.mode===Fn.LINE_LOOP)v=new ss(M,A);else if(y.mode===Fn.POINTS)v=new Br(M,A);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+y.mode);Object.keys(v.geometry.morphAttributes).length>0&&Fv(v,o),v.name=e.createUniqueName(o.name||"mesh_"+t),ni(v,o),y.extensions&&xs(s,v,y),e.assignFinalMaterial(v),m.push(v)}for(let x=0,S=m.length;x<S;x++)e.associations.set(m[x],{meshes:t,primitives:x});if(m.length===1)return o.extensions&&xs(s,m[0],o),m[0];let g=new dn;o.extensions&&xs(s,g,o),e.associations.set(g,{meshes:t});for(let x=0,S=m.length;x<S;x++)g.add(m[x]);return g})}loadCamera(t){let e,i=this.json.cameras[t],s=i[i.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?e=new Ue(lr.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):i.type==="orthographic"&&(e=new ls(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),i.name&&(e.name=this.createUniqueName(i.name)),ni(e,i),Promise.resolve(e)}loadSkin(t){let e=this.json.skins[t],i=[];for(let s=0,o=e.joints.length;s<o;s++)i.push(this._loadNodeShallow(e.joints[s]));return e.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",e.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(s){let o=s.pop(),a=s,c=[],h=[];for(let f=0,p=a.length;f<p;f++){let m=a[f];if(m){c.push(m);let g=new te;o!==null&&g.fromArray(o.array,f*16),h.push(g)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',e.joints[f])}return new Fr(c,h)})}loadAnimation(t){let e=this.json,i=this,s=e.animations[t],o=s.name?s.name:"animation_"+t,a=[],c=[],h=[],f=[],p=[];for(let m=0,g=s.channels.length;m<g;m++){let x=s.channels[m],S=s.samplers[x.sampler],M=x.target,y=M.node,v=s.parameters!==void 0?s.parameters[S.input]:S.input,A=s.parameters!==void 0?s.parameters[S.output]:S.output;M.node!==void 0&&(a.push(this.getDependency("node",y)),c.push(this.getDependency("accessor",v)),h.push(this.getDependency("accessor",A)),f.push(S),p.push(M))}return Promise.all([Promise.all(a),Promise.all(c),Promise.all(h),Promise.all(f),Promise.all(p)]).then(function(m){let g=m[0],x=m[1],S=m[2],M=m[3],y=m[4],v=[];for(let P=0,E=g.length;P<E;P++){let N=g[P],L=x[P],b=S[P],R=M[P],W=y[P];if(N===void 0)continue;N.updateMatrix&&N.updateMatrix();let z=i._createAnimationTracks(N,L,b,R,W);if(z)for(let V=0;V<z.length;V++)v.push(z[V])}let A=new qr(o,void 0,v);return ni(A,s),A})}createNodeMesh(t){let e=this.json,i=this,s=e.nodes[t];return s.mesh===void 0?null:i.getDependency("mesh",s.mesh).then(function(o){let a=i._getNodeRef(i.meshCache,s.mesh,o);return s.weights!==void 0&&a.traverse(function(c){if(c.isMesh)for(let h=0,f=s.weights.length;h<f;h++)c.morphTargetInfluences[h]=s.weights[h]}),a})}loadNode(t){let e=this.json,i=this,s=e.nodes[t],o=i._loadNodeShallow(t),a=[],c=s.children||[];for(let f=0,p=c.length;f<p;f++)a.push(i.getDependency("node",c[f]));let h=s.skin===void 0?Promise.resolve(null):i.getDependency("skin",s.skin);return Promise.all([o,Promise.all(a),h]).then(function(f){let p=f[0],m=f[1],g=f[2];g!==null&&p.traverse(function(x){x.isSkinnedMesh&&x.bind(g,kv)});for(let x=0,S=m.length;x<S;x++)p.add(m[x]);if(p.userData.pivot!==void 0&&m.length>0){let x=p.userData.pivot,S=m[0];p.pivot=new G().fromArray(x),p.position.x-=x[0],p.position.y-=x[1],p.position.z-=x[2],S.position.set(0,0,0),delete p.userData.pivot}return p})}_loadNodeShallow(t){let e=this.json,i=this.extensions,s=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];let o=e.nodes[t],a=o.name?s.createUniqueName(o.name):"",c=[],h=s._invokeOne(function(f){return f.createNodeMesh&&f.createNodeMesh(t)});return h&&c.push(h),o.camera!==void 0&&c.push(s.getDependency("camera",o.camera).then(function(f){return s._getNodeRef(s.cameraCache,o.camera,f)})),s._invokeAll(function(f){return f.createNodeAttachment&&f.createNodeAttachment(t)}).forEach(function(f){c.push(f)}),this.nodeCache[t]=Promise.all(c).then(function(f){let p;if(o.isBone===!0?p=new qs:f.length>1?p=new dn:f.length===1?p=f[0]:p=new Te,p!==f[0])for(let m=0,g=f.length;m<g;m++)p.add(f[m]);if(o.name&&(p.userData.name=o.name,p.name=a),ni(p,o),o.extensions&&xs(i,p,o),o.matrix!==void 0){let m=new te;m.fromArray(o.matrix),p.applyMatrix4(m)}else o.translation!==void 0&&p.position.fromArray(o.translation),o.rotation!==void 0&&p.quaternion.fromArray(o.rotation),o.scale!==void 0&&p.scale.fromArray(o.scale);if(!s.associations.has(p))s.associations.set(p,{});else if(o.mesh!==void 0&&s.meshCache.refs[o.mesh]>1){let m=s.associations.get(p);s.associations.set(p,{...m})}return s.associations.get(p).nodes=t,p}),this.nodeCache[t]}loadScene(t){let e=this.extensions,i=this.json.scenes[t],s=this,o=new dn;i.name&&(o.name=s.createUniqueName(i.name)),ni(o,i),i.extensions&&xs(e,o,i);let a=i.nodes||[],c=[];for(let h=0,f=a.length;h<f;h++)c.push(s.getDependency("node",a[h]));return Promise.all(c).then(function(h){for(let p=0,m=h.length;p<m;p++){let g=h[p];g.parent!==null?o.add(Sp(g)):o.add(g)}let f=p=>{let m=new Map;for(let[g,x]of s.associations)(g instanceof mn||g instanceof Xe)&&m.set(g,x);return p.traverse(g=>{let x=s.associations.get(g);x!=null&&m.set(g,x)}),m};return s.associations=f(o),o})}_createAnimationTracks(t,e,i,s,o){let a=[],c=t.name?t.name:t.uuid,h=[];function f(x){x.morphTargetInfluences&&h.push(x.name?x.name:x.uuid)}Xi[o.path]===Xi.weights?(f(t),t.isGroup&&t.children.forEach(f)):h.push(c);let p;switch(Xi[o.path]){case Xi.weights:p=vi;break;case Xi.rotation:p=Si;break;case Xi.translation:case Xi.scale:p=Bi;break;default:i.itemSize===1?p=vi:p=Bi;break}let m=s.interpolation!==void 0?Nv[s.interpolation]:ts,g=this._getArrayFromAccessor(i);for(let x=0,S=h.length;x<S;x++){let M=new p(h[x]+"."+Xi[o.path],e.array,g,m);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(M),a.push(M)}return a}_getArrayFromAccessor(t){let e=t.array;if(t.normalized){let i=pu(e.constructor),s=new Float32Array(e.length);for(let o=0,a=e.length;o<a;o++)s[o]=e[o]*i;e=s}return e}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(i){let s=this instanceof Si?fu:Ol;return new s(this.times,this.values,this.getValueSize()/3,i)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}});function Ip(n){let t=String(n||"");return/ZeroGPU|quota|GPU task aborted/i.test(t)?new Ze("cota","A cota gr\xE1tis do Hugging Face acabou por enquanto. Coloque sua chave do Hugging Face (\xE9 gr\xE1tis) ou tente mais tarde."):/token/i.test(t)&&/invalid|unauthor/i.test(t)?new Ze("chave","A chave do Hugging Face n\xE3o foi aceita. Confira se copiou inteira."):new Ze("falha",t?"O servi\xE7o deu erro: "+t.slice(0,160):"O servi\xE7o deu um erro ao gerar o modelo.")}async function Rp(n,t,e,i){let s=Vv[n],o=null;for(let a of s)try{i("Conectando ao "+a.nome+"\u2026");let c=new gu(a.host,e);await c.iniciar(),i("Enviando a imagem\u2026");let h=await c.enviarArquivo(t,"desenho.png"),f=await a.gerar(c,h,i);if(!f||!f.url)throw new Ze("falha","O servi\xE7o n\xE3o devolveu o modelo.");i("Baixando o modelo\u2026");let p=await fetch(f.url);if(!p.ok)throw new Ze("fora",`N\xE3o consegui baixar o modelo (c\xF3digo ${p.status}).`);return{buffer:await p.arrayBuffer(),espaco:a.nome,eixos:a.eixos||null}}catch(c){if(o=c instanceof Ze?c:new Ze("fora",c.message||String(c)),o.tipo==="cota"||o.tipo==="chave")throw o}throw o||new Ze("fora","Nenhum endere\xE7o respondeu.")}function Lp(n,t=null){return new Promise((e,i)=>{new Nl().parse(n,"",s=>{let o=s.scene;o.updateMatrixWorld(!0);let a=[];if(o.traverse(p=>{if(!p.isMesh||!p.geometry||!p.geometry.attributes.position)return;let m=p.geometry.clone();m.applyMatrix4(p.matrixWorld),m.index&&(m=m.toNonIndexed()),a.push(m.attributes.position.array)}),!a.length)return i(new Error("O modelo veio vazio."));let c=a.reduce((p,m)=>p+m.length,0),h=new Float32Array(c),f=0;for(let p of a)h.set(p,f),f+=p.length;for(let p=0;p<h.length;p+=3){let m=h[p+1],g=h[p+2];h[p+1]=-g,h[p+2]=m}if(t)for(let p=0;p<h.length;p+=3){let[m,g,x]=t(h[p],h[p+1],h[p+2]);h[p]=m,h[p+1]=g,h[p+2]=x}e(h)},s=>i(new Error("N\xE3o consegui ler o modelo 3D: "+(s&&s.message||s))))})}function Np(n,t,e=0,i=0){let s=Float32Array.from(n);if(i){let S=i*Math.PI/180,M=Math.cos(S),y=Math.sin(S);for(let v=0;v<s.length;v+=3){let A=s[v+1],P=s[v+2];s[v+1]=A*M-P*y,s[v+2]=A*y+P*M}}if(e){let S=new te().makeRotationZ(e*Math.PI/180).elements;for(let M=0;M<s.length;M+=3){let y=s[M],v=s[M+1];s[M]=S[0]*y+S[4]*v,s[M+1]=S[1]*y+S[5]*v}}let o=1/0,a=1/0,c=1/0,h=-1/0,f=-1/0,p=-1/0;for(let S=0;S<s.length;S+=3){let M=s[S],y=s[S+1],v=s[S+2];M<o&&(o=M),M>h&&(h=M),y<a&&(a=y),y>f&&(f=y),v<c&&(c=v),v>p&&(p=v)}let m=t/Math.max(1e-9,p-c),g=(o+h)/2,x=(a+f)/2;for(let S=0;S<s.length;S+=3)s[S]=(s[S]-g)*m,s[S+1]=(s[S+1]-x)*m,s[S+2]=(s[S+2]-c)*m;return{posicoes:s,medidas:[(h-o)*m,(f-a)*m,t]}}var gu,Ze,Hv,Gv,Vv,Dp=fn(()=>{Pp();ms();gu=class{constructor(t,e){this.host=t.replace(/\/$/,""),this.token=(e||"").trim(),this.sessao=Math.random().toString(36).slice(2,13)}cab(t){let e={};return t&&(e["Content-Type"]="application/json"),this.token&&(e.Authorization="Bearer "+this.token),e}async iniciar(){let t;try{t=await fetch(this.host+"/config",{cache:"no-store"})}catch{throw new Ze("fora","N\xE3o consegui falar com o servi\xE7o.")}if(!t.ok)throw new Ze("fora",`O servi\xE7o est\xE1 indispon\xEDvel agora (c\xF3digo ${t.status}).`);this.config=await t.json(),this.prefixo=this.config.api_prefix||""}url(t){return this.host+this.prefixo+t}fn(t){let e=this.config.dependencies||[];for(let i=0;i<e.length;i++)if(e[i].api_name===t)return e[i].id??i;throw new Ze("fora","O servi\xE7o mudou e n\xE3o tem mais a fun\xE7\xE3o esperada.")}async enviarArquivo(t,e){let i=new FormData;i.append("files",t,e);let s=await fetch(this.url("/upload"),{method:"POST",body:i,headers:this.cab(!1)});if(!s.ok)throw new Ze("fora",`Falha ao enviar a imagem (c\xF3digo ${s.status}).`);let[o]=await s.json();return{path:o,orig_name:e,meta:{_type:"gradio.FileData"}}}async chamar(t,e,i,s=480*1e3){let o=this.fn(t),a=await fetch(this.url("/queue/join"),{method:"POST",headers:this.cab(!0),body:JSON.stringify({data:e,fn_index:o,session_hash:this.sessao,event_data:null,trigger_id:null})});if(!a.ok)throw new Ze("fora",`O servi\xE7o recusou o pedido (c\xF3digo ${a.status}).`);let{event_id:c}=await a.json(),h=new AbortController,f=setTimeout(()=>h.abort(),s);try{let m=(await fetch(this.url("/queue/data?session_hash="+this.sessao),{signal:h.signal,cache:"no-store"})).body.getReader(),g=new TextDecoder,x="";for(;;){let{value:S,done:M}=await m.read();if(M)break;x+=g.decode(S,{stream:!0});let y=x.split(/\r?\n\r?\n/);x=y.pop();for(let v of y){let A=v.split(/\r?\n/).find(E=>E.startsWith("data:"));if(!A)continue;let P;try{P=JSON.parse(A.slice(5))}catch{continue}if(!(P.event_id&&P.event_id!==c)){if(P.msg==="estimation"){let E=(P.rank??0)+1;i(E>1?`Na fila: posi\xE7\xE3o ${E} de ${P.queue_size}\u2026`:"Come\xE7ando\u2026")}else if(P.msg==="process_starts")i("Gerando o modelo\u2026");else if(P.msg==="process_completed"){if(m.cancel().catch(()=>{}),P.success&&P.output&&P.output.data)return P.output.data;throw Ip(P.output&&P.output.error)}else if(P.msg==="unexpected_error")throw Ip(P.message)}}}throw new Ze("fora","O servi\xE7o fechou a conex\xE3o sem responder.")}catch(p){throw p.name==="AbortError"?new Ze("demora","O servi\xE7o demorou demais para responder."):p}finally{clearTimeout(f)}}},Ze=class extends Error{constructor(t,e){super(e),this.tipo=t}};Hv=[{nome:"tencent/Hunyuan3D-2",host:"https://tencent-hunyuan3d-2.hf.space",async gerar(n,t,e){return(await n.chamar("shape_generation",["",t,null,null,null,null,30,5,1234,256,!0,8e3,!0],e))[0]}}],Gv=[{nome:"Jose16062007/TripoSR",host:"https://jose16062007-triposr.hf.space",eixos:(n,t,e)=>[-e,t,n],async gerar(n,t,e){return(await n.chamar("professor",[t,256,.85],e))[0]}},{nome:"Pheerakarn/TripoSR",host:"https://pheerakarn-triposr.hf.space",async gerar(n,t,e){let i=await n.chamar("preprocess",[t,!0,.85],e);return(await n.chamar("generate",[i[0],256],e))[1]}},{nome:"stabilityai/TripoSR",host:"https://stabilityai-triposr.hf.space",async gerar(n,t,e){let i=await n.chamar("preprocess",[t,!0,.85],e);return(await n.chamar("generate",[i[0],256],e))[1]}}],Vv={hunyuan:Hv,tripo:Gv}});function _u(n){let t=n.reduce((a,c)=>a+c.posicoes.length/9,0),e=new ArrayBuffer(84+t*50),i=new DataView(e),s="Imagem para 3D - cellconsertos";for(let a=0;a<80;a++)i.setUint8(a,a<s.length?s.charCodeAt(a):32);i.setUint32(80,t,!0);let o=84;for(let{posicoes:a}of n)for(let c=0;c<a.length;c+=9){let h=a[c+3]-a[c],f=a[c+4]-a[c+1],p=a[c+5]-a[c+2],m=a[c+6]-a[c],g=a[c+7]-a[c+1],x=a[c+8]-a[c+2],S=f*x-p*g,M=p*m-h*x,y=h*g-f*m,v=Math.hypot(S,M,y)||1;i.setFloat32(o,S/v,!0),i.setFloat32(o+4,M/v,!0),i.setFloat32(o+8,y/v,!0),o+=12;for(let A=0;A<9;A++)i.setFloat32(o,a[c+A],!0),o+=4;i.setUint16(o,0,!0),o+=2}return new Blob([e],{type:"model/stl"})}function Xv(n,t,e){let i=new Map,s=[],o=[],a=(c,h,f)=>{let p=Wi(c)+","+Wi(h)+","+Wi(f),m=i.get(p);return m===void 0&&(m=s.length,i.set(p,m),s.push(`<vertex x="${Wi(c)}" y="${Wi(h)}" z="${Wi(f)}"/>`)),m};for(let c=0;c<e.length;c+=9){let h=a(e[c],e[c+1],e[c+2]),f=a(e[c+3],e[c+4],e[c+5]),p=a(e[c+6],e[c+7],e[c+8]);h!==f&&f!==p&&h!==p&&o.push(`<triangle v1="${h}" v2="${f}" v3="${p}"/>`)}return`<object id="${n}" name="${Op(t)}" type="model"><mesh><vertices>${s.join("")}</vertices><triangles>${o.join("")}</triangles></mesh></object>`}function xu(n){let t=1/0,e=1/0,i=-1/0,s=-1/0;for(let x of n)for(let S of x.partes){let M=S.posicoes;for(let y=0;y<M.length;y+=3)M[y]<t&&(t=M[y]),M[y]>i&&(i=M[y]),M[y+1]<e&&(e=M[y+1]),M[y+1]>s&&(s=M[y+1])}let o=128-(t+i)/2,a=128-(e+s)/2,c=[],h=[],f=1;for(let x of n){let S=[];for(let M of x.partes)M.posicoes.length&&(c.push(Xv(f,M.nome,M.posicoes)),S.push(`<component objectid="${f}"/>`),f++);S.length&&(c.push(`<object id="${f}" name="${Op(x.nome)}" type="model"><components>${S.join("")}</components></object>`),h.push(`<item objectid="${f}" transform="1 0 0 0 1 0 0 0 1 ${Wi(o)} ${Wi(a)} 0"/>`),f++)}let p=`<?xml version="1.0" encoding="UTF-8"?>
<model unit="millimeter" xml:lang="pt-BR" xmlns="http://schemas.microsoft.com/3dmanufacturing/core/2015/02"><metadata name="Application">Gerador Imagem para 3D</metadata><resources>`+c.join("")+"</resources><build>"+h.join("")+"</build></model>";return qv([["[Content_Types].xml",`<?xml version="1.0" encoding="UTF-8"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="model" ContentType="application/vnd.ms-package.3dmanufacturing-3dmodel+xml"/></Types>`],["_rels/.rels",`<?xml version="1.0" encoding="UTF-8"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Target="/3D/3dmodel.model" Id="rel0" Type="http://schemas.microsoft.com/3dmanufacturing/2013/01/3dmodel"/></Relationships>`],["3D/3dmodel.model",p]],"model/3mf")}function Yv(n){let t=4294967295;for(let e=0;e<n.length;e++)t=Wv[(t^n[e])&255]^t>>>8;return(t^4294967295)>>>0}function qv(n,t){let e=new TextEncoder,i=[],s=[],o=0;for(let[h,f]of n){let p=e.encode(h),m=e.encode(f),g=Yv(m),x=new DataView(new ArrayBuffer(30));x.setUint32(0,67324752,!0),x.setUint16(4,20,!0),x.setUint16(6,2048,!0),x.setUint16(8,0,!0),x.setUint32(14,g,!0),x.setUint32(18,m.length,!0),x.setUint32(22,m.length,!0),x.setUint16(26,p.length,!0),i.push(x,p,m);let S=new DataView(new ArrayBuffer(46));S.setUint32(0,33639248,!0),S.setUint16(4,20,!0),S.setUint16(6,20,!0),S.setUint16(8,2048,!0),S.setUint32(16,g,!0),S.setUint32(20,m.length,!0),S.setUint32(24,m.length,!0),S.setUint16(28,p.length,!0),S.setUint32(42,o,!0),s.push(S,p),o+=30+p.length+m.length}let a=s.reduce((h,f)=>h+f.byteLength,0),c=new DataView(new ArrayBuffer(22));return c.setUint32(0,101010256,!0),c.setUint16(8,n.length,!0),c.setUint16(10,n.length,!0),c.setUint32(12,a,!0),c.setUint32(16,o,!0),new Blob([...i,...s,c],{type:t})}function go(n,t){let e=URL.createObjectURL(n),i=document.createElement("a");i.href=e,i.download=t,document.body.appendChild(i),i.click(),i.remove(),setTimeout(()=>URL.revokeObjectURL(e),5e3)}var Op,Wi,Wv,Fp=fn(()=>{Op=n=>String(n).replace(/[<>&"]/g,t=>({"<":"&lt;",">":"&gt;","&":"&amp;",'"':"&quot;"})[t]),Wi=n=>(Math.round(n*1e4)/1e4).toString();Wv=(()=>{let n=new Uint32Array(256);for(let t=0;t<256;t++){let e=t;for(let i=0;i<8;i++)e=e&1?3988292384^e>>>1:e>>>1;n[t]=e>>>0}return n})()});var uS=Pu(()=>{qd();Rh();ep();_p();yp();Dp();Fp();var he=n=>document.querySelector(n),Vp="imagem3d.v1",Su="imagem3d.chaveHF",yu=256,Zv={modo:"boneco",boneco:{altura:80,giro:0,tombar:0},litofania:{largura:100,espMin:.8,espMax:3,borda:3,inverter:!1,detalhe:.25},relevo:{largura:120,base:2,relevo:3,moldura:6,alturaMoldura:1,inverter:!1,suavizar:1,detalhe:.3},chaveiro:{largura:45,espessura:3,alturaDesenho:1,borda:2,furo:"centro",diametroFuro:4.5,paredeFuro:2.5,engrossar:.15},cortador:{largura:70,altura:15,parede:1.6,lamina:.8,alturaLamina:3,aba:4,espAba:2,detalhes:!1,massa:6,profMarca:2,afastarMarcas:1.5,engrossar:.3},carimbo:{largura:50,relevoTipo:"linhas",formatoBase:"contorno",margem:3,espBase:6,alturaRelevo:2.5,cabo:"separado",diametroCabo:30,alturaCabo:30,folga:.2,engrossar:.25},vaso:{altura:150,boca:80,base:60,perfil:"bojudo",bojo:25,torcao:0,lateral:"ondas",nOndas:8,ampOndas:3,nFacetas:6,espiral:!1,parede:1.6,fundo:2},deteccao:{fundo:90,linhas:40},cores:{base:"#e8e9eb",desenho:"#00ae42",cabo:"#f0a030",boneco:"#d9d9d9"}};function Jv(){let n=structuredClone(Zv);try{let t=JSON.parse(localStorage.getItem(Vp)||"{}");for(let e of Object.keys(n))t[e]!=null&&(typeof n[e]=="object"?Object.assign(n[e],t[e]):n[e]=t[e])}catch{}return So.find(t=>t.id===n.modo)||(n.modo="boneco"),n}var zl=()=>{try{localStorage.setItem(Vp,JSON.stringify(me))}catch{}},Un=n=>`<svg viewBox="0 0 24 24">${n}</svg>`,So=[{id:"boneco",nome:"Boneco 3D",icone:Un('<circle cx="12" cy="6" r="3.2"/><path d="M6 21v-4a6 6 0 0 1 12 0v4M9 13l-3 3M15 13l3 3"/>')},{id:"litofania",nome:"Litofania",icone:Un('<rect x="4" y="3" width="16" height="18" rx="1.5"/><path d="M4 16l5-5 4 4 3-3 4 4"/><circle cx="15.5" cy="8" r="1.6"/>')},{id:"chaveiro",nome:"Chaveiro",icone:Un('<circle cx="12" cy="5" r="2.3"/><path d="M12 7.3c-5 0-7 3.5-7 7s3 6.7 7 6.7 7-3.2 7-6.7-2-7-7-7z"/><path d="M9.5 14.5h5"/>')},{id:"relevo",nome:"Relevo",icone:Un('<rect x="3" y="4" width="18" height="16" rx="1.5"/><rect x="6.5" y="7.5" width="11" height="9"/><path d="M8 15l3-3 2 2 3-3"/>')},{id:"cortador",nome:"Cortador",icone:Un('<path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8-4.3-4.1 5.9-.9z"/>')},{id:"carimbo",nome:"Carimbo",icone:Un('<path d="M9 3h6v4a3 3 0 0 1-1 2.2V12h5a1 1 0 0 1 1 1v3H4v-3a1 1 0 0 1 1-1h5V9.2A3 3 0 0 1 9 7z"/><path d="M5 20h14"/>')},{id:"vaso",nome:"Vaso",icone:Un('<path d="M8.5 3h7M9.5 3v3c-3 2-4.5 4.5-4.5 8 0 4 2.5 7 7 7s7-3 7-7c0-3.5-1.5-6-4.5-8V3"/>')}],Eu=n=>n!=="vaso",Kv=n=>["chaveiro","cortador","carimbo"].includes(n),Yt=(n,t,e,i,s,o="mm",a={})=>({t:"n",id:n,rot:t,min:e,max:i,passo:s,un:o,...a}),Yi=(n,t,e,i={})=>({t:"o",id:n,rot:t,ops:e,...i}),Fl=(n,t,e={})=>({t:"l",id:n,rot:t,...e}),Up=[[.4,"Normal"],[.25,"Alto"],[.18,"M\xE1ximo"]],$v={boneco:[Yt("altura","Altura do boneco",20,250,1),Yt("giro","Girar (de frente para a c\xE2mera)",-180,180,15,"\xB0"),Yt("tombar","Tombar (se vier deitado)",-180,180,90,"\xB0"),{t:"nota",txt:'Os modelos de IA n\xE3o t\xEAm a base reta: no Bambu Studio, use "Cortar" para aplainar os p\xE9s, ou ative os suportes.'}],litofania:[Yt("largura","Largura",30,250,1),Yt("espMin","Espessura m\xEDnima (partes claras)",.4,3,.1),Yt("espMax","Espessura m\xE1xima (partes escuras)",1,8,.1),Yt("borda","Borda",0,15,.5),Yi("detalhe","Detalhe",Up),Fl("inverter","Inverter (negativo)"),{t:"nota",txt:"Imprima em p\xE9, com filamento branco, 100% de preenchimento e camada de 0,12 mm. A foto aparece quando h\xE1 luz atr\xE1s."}],relevo:[Yt("largura","Largura",30,250,1),Yt("base","Espessura da base",1,10,.2),Yt("relevo","Altura do relevo",.5,10,.1),Yt("suavizar","Suavizar",0,4,1,""),Yt("moldura","Largura da moldura (0 = sem)",0,20,.5),Yt("alturaMoldura","Moldura acima do relevo",0,5,.2,"mm",{se:n=>n.moldura>0}),Yi("detalhe","Detalhe",Up),Fl("inverter","Partes claras ficam altas")],chaveiro:[Yt("largura","Largura do desenho",20,120,1),Yt("espessura","Espessura da base",1.5,8,.1),Yt("alturaDesenho","Altura das linhas (0 = sem)",0,3,.1),Yt("borda","Borda ao redor",0,8,.1),Yi("furo","Furo",[["centro","Em cima"],["esquerda","Esquerda"],["direita","Direita"],["nenhum","Sem furo"]],{n:4}),Yt("diametroFuro","Di\xE2metro do furo",2,10,.1,"mm",{se:n=>n.furo!=="nenhum"}),Yt("engrossar","Engrossar linhas",0,1,.05),{t:"nota",txt:"Base e linhas saem como partes separadas no 3MF: d\xE1 para usar duas cores no AMS."}],cortador:[Yt("largura","Largura do desenho",30,200,1),Yt("altura","Altura total",8,30,.5),Yt("parede","Espessura da parede",.8,4,.1),Yt("lamina","Espessura da l\xE2mina (corte)",.4,2,.1),Yt("alturaLamina","Altura da l\xE2mina",1,8,.5),Yt("aba","Largura da aba",0,12,.5),Yt("espAba","Espessura da aba",1,5,.2),Fl("detalhes","Marcar os detalhes de dentro na massa"),Yt("massa","Espessura da massa",2,15,.5,"mm",{se:n=>n.detalhes}),Yt("profMarca","Profundidade da marca",.5,5,.1,"mm",{se:n=>n.detalhes}),Yt("engrossar","Engrossar linhas",0,1.5,.05,"mm",{se:n=>n.detalhes}),{t:"nota",txt:"Sai com a aba na mesa e a l\xE2mina para cima: imprime sem suporte. Para usar, vire: a aba fica por cima."}],carimbo:[Yt("largura","Largura do desenho",20,150,1),Yi("relevoTipo","O que fica em relevo",[["linhas","Linhas escuras"],["inteiro","Desenho inteiro"]],{n:2}),Yi("formatoBase","Formato da base",[["contorno","Contorno"],["retangulo","Ret\xE2ngulo"],["circulo","C\xEDrculo"]]),Yt("margem","Margem da base",0,15,.5),Yt("espBase","Espessura da base",3,15,.5),Yt("alturaRelevo","Altura do relevo",.5,6,.1),Yt("engrossar","Engrossar linhas",0,1.5,.05),Yi("cabo","Cabo",[["separado","Separado (encaixa)"],["junto","Junto (com suporte)"]],{n:2}),Yt("diametroCabo","Di\xE2metro do cabo",15,60,1),Yt("alturaCabo","Altura do cabo",10,80,1),Yt("folga","Folga do encaixe",0,.6,.05,"mm",{se:n=>n.cabo==="separado"}),{t:"nota",txt:"O desenho sai espelhado, para o carimbo ficar do jeito certo no papel."}],vaso:[Yt("altura","Altura",20,250,1),Yt("boca","Largura da boca",10,250,1),Yt("base","Largura da base",10,250,1),Yi("perfil","Formato do perfil",[["reto","Reto"],["bojudo","Bojudo"],["tulipa","Tulipa"],["garrafa","Garrafa"],["ampulheta","Ampulheta"]],{n:3}),Yt("bojo","Bojo (quanto o perfil curva)",0,60,1,"%",{se:n=>n.perfil!=="reto"}),Yt("torcao","Tor\xE7\xE3o",-360,360,5,"\xB0"),Yi("lateral","Lateral",[["liso","Lisa"],["ondas","Ondas"],["facetas","Facetas"]]),Yt("nOndas","N\xFAmero de ondas",2,40,1,"",{se:n=>n.lateral==="ondas"}),Yt("ampOndas","Altura das ondas",.5,10,.1,"mm",{se:n=>n.lateral==="ondas"}),Yt("nFacetas","N\xFAmero de facetas",3,24,1,"",{se:n=>n.lateral==="facetas"}),Fl("espiral","Pronto para o modo vaso (espiral)"),Yt("parede","Espessura da parede",.8,6,.1,"mm",{se:n=>!n.espiral}),Yt("fundo","Espessura do fundo",.8,6,.1,"mm",{se:n=>!n.espiral})]},me=Jv(),yn=null,Mu="",Je=null,Bl={},Xn={hunyuan:null,tripo:null},vo=!1;function _o(n,t,e,i=!0){let s=document.createElement("section");return s.className="grupo"+(i?" aberto":""),s.id="grupo-"+n,s.innerHTML=`<button class="grupo-cab"><span class="icone">${e}</span>${t}<span class="seta">\u25BE</span></button><div class="grupo-corpo"></div>`,s.querySelector(".grupo-cab").onclick=()=>s.classList.toggle("aberto"),he("#painel").appendChild(s),s.querySelector(".grupo-corpo")}function jv(n,t,e){let i=document.createElement("div");i.className="campo",i.innerHTML=`<div class="rotulo"><b>${t.rot}</b></div>
        <div class="deslizante"><input type="range" min="${t.min}" max="${t.max}" step="${t.passo}">
        <label class="valor"><input type="number" inputmode="decimal" min="${t.min}" max="${t.max}" step="${t.passo}"><span>${t.un}</span></label></div>`;let s=i.querySelector("input[type=range]"),o=i.querySelector("input[type=number]"),a=()=>s.style.setProperty("--pct",(s.value-t.min)/(t.max-t.min)*100+"%"),c=()=>{s.value=n[t.id],o.value=n[t.id],a()};return c(),s.oninput=()=>{n[t.id]=+s.value,o.value=s.value,a(),e()},o.onchange=()=>{let h=parseFloat(String(o.value).replace(",","."));isFinite(h)||(h=n[t.id]),h=Math.min(t.max,Math.max(t.min,h)),n[t.id]=h,c(),e()},i}function Qv(n,t,e){let i=document.createElement("div");i.className="campo",i.innerHTML=`<div class="rotulo"><b>${t.rot}</b></div><div class="opcoes" style="--n:${t.n||t.ops.length}"></div>`;let s=i.querySelector(".opcoes");for(let[o,a]of t.ops){let c=document.createElement("button");c.className="opcao"+(n[t.id]===o?" ativo":""),c.textContent=a,c.onclick=()=>{n[t.id]=o,s.querySelectorAll(".opcao").forEach(h=>h.classList.toggle("ativo",h===c)),e()},s.appendChild(c)}return i}function tS(n,t,e){let i=document.createElement("div");i.className="campo",i.innerHTML=`<label class="interruptor"><b style="font-weight:500">${t.rot}</b><input type="checkbox"><span class="trilho"></span></label>`;let s=i.querySelector("input");return s.checked=!!n[t.id],s.onchange=()=>{n[t.id]=s.checked,e()},i}function Xp(n,t,e,i){n.innerHTML="";let s=[],o=()=>s.forEach(([c,h])=>h.classList.toggle("oculto",!!(c.se&&!c.se(e)))),a=()=>{o(),i()};for(let c of t){let h;c.t==="n"?h=jv(e,c,a):c.t==="o"?h=Qv(e,c,a):c.t==="l"?h=tS(e,c,a):(h=document.createElement("p"),h.className="nota",h.textContent=c.txt),s.push([c,h]),n.appendChild(h)}o()}var xo={modo:Un('<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>'),imagem:Un('<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-9 9"/>'),ajustes:Un('<path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0"/><circle cx="16" cy="6" r="2"/><circle cx="10" cy="12" r="2"/><circle cx="18" cy="18" r="2"/>'),deteccao:Un('<circle cx="11" cy="11" r="6"/><path d="M20 20l-4.5-4.5"/>'),ia:Un('<path d="M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8z"/><path d="M18 15l.9 2.1 2.1.9-2.1.9L18 21l-.9-2.1-2.1-.9 2.1-.9z"/>')},Wp,Bp,Ul;function eS(){let n=_o("modo","O que fazer",xo.modo),t=document.createElement("div");t.className="opcoes modos";for(let a of So){let c=document.createElement("button");c.className="opcao"+(me.modo===a.id?" ativo":""),c.dataset.modo=a.id,c.innerHTML=a.icone+a.nome,c.onclick=()=>Yp(a.id),t.appendChild(c)}n.appendChild(t);let e=_o("imagem","Imagem",xo.imagem);e.innerHTML=`
        <label class="soltar" id="soltar"><b>Escolher imagem</b>Toque aqui ou arraste um desenho/foto (JPG, PNG, WEBP)
            <input type="file" id="arquivo" accept="image/*" hidden></label>
        <div class="miniatura" id="miniatura" hidden><img alt=""><div class="info"><b></b><span></span></div></div>
        <div class="rodape-painel"><button class="btn-texto" id="exemplo">Usar o desenho de exemplo</button></div>`;let i=e.querySelector("#arquivo");i.onchange=()=>i.files[0]&&vu(i.files[0]);let s=e.querySelector("#soltar");s.ondragover=a=>{a.preventDefault(),s.classList.add("arrastando")},s.ondragleave=()=>s.classList.remove("arrastando"),s.ondrop=a=>{a.preventDefault(),s.classList.remove("arrastando"),a.dataTransfer.files[0]&&vu(a.dataTransfer.files[0])},e.querySelector("#exemplo").onclick=async()=>{let a=await fetch("exemplo.png");vu(new File([await a.blob()],"exemplo.png",{type:"image/png"}))},Ul=_o("ia","Gerar com IA gr\xE1tis",xo.ia),Ul.innerHTML=`
        <button class="btn btn-verde btn-largo" id="gerar-bonecos">Gerar os 2 bonecos</button>
        <p class="nota">A imagem \xE9 enviada para os servidores gratuitos do Hugging Face (Hunyuan3D-2 e TripoSR). Leva de 10 segundos a alguns minutos, conforme a fila. Funciona melhor com um personagem inteiro, de frente, sobre fundo liso.</p>
        <div class="campo"><div class="rotulo"><b>Chave do Hugging Face (opcional)</b></div>
            <input class="entrada chave" id="chave-hf" type="password" autocomplete="off" spellcheck="false" placeholder="hf_\u2026"></div>
        <p class="nota">Sem a chave, o uso gr\xE1tis acaba r\xE1pido. Com a chave (gr\xE1tis), a cota \xE9 da sua conta. Ela fica guardada s\xF3 neste aparelho.</p>
        <ol class="passos">
            <li>Crie uma conta gr\xE1tis em <a href="https://huggingface.co/join" target="_blank" rel="noopener">huggingface.co</a></li>
            <li>Abra <a href="https://huggingface.co/settings/tokens" target="_blank" rel="noopener">Settings \u2192 Access Tokens</a></li>
            <li>Create new token \u2192 tipo <b>Read</b> \u2192 copie e cole aqui</li>
        </ol>`;let o=Ul.querySelector("#chave-hf");o.value=localStorage.getItem(Su)||"",o.onchange=()=>{localStorage.setItem(Su,o.value.trim())},Ul.querySelector("#gerar-bonecos").onclick=aS,Wp=_o("ajustes","Ajustes",xo.ajustes),Bp=_o("deteccao","Leitura do desenho",xo.deteccao,!1),Xp(Bp,[Yt("fundo","Fundo: o que conta como branco",50,99,1,"%"),Yt("linhas","Linhas: o que conta como escuro",5,80,1,"%"),{t:"nota",txt:'Se o contorno pegar o fundo, diminua "Fundo". Se faltarem linhas, aumente "Linhas".'}],me.deteccao,()=>{zl(),Mo()})}function Yp(n){me.modo=n,zl(),document.querySelectorAll(".opcoes.modos .opcao").forEach(t=>t.classList.toggle("ativo",t.dataset.modo===n)),qp(),Mo(!0)}function qp(){let n=me.modo;document.body.className="modo-"+n,he("#grupo-imagem").hidden=!Eu(n),he("#grupo-ia").hidden=n!=="boneco",he("#grupo-deteccao").hidden=!Kv(n),he("#grupo-ajustes .grupo-cab").childNodes[1].textContent="Ajustes \xB7 "+So.find(e=>e.id===n).nome,Xp(Wp,$v[n],me[n],()=>{zl(),Mo()});let t=n==="boneco";he("#tela-unica").classList.toggle("visivel",!t),he("#tela-hunyuan").classList.toggle("visivel",t),he("#tela-tripo").classList.toggle("visivel",t),he("#acoes-topo").style.display=t?"none":"",t?(Ai("hunyuan"),Ai("tripo")):Ai("unica")}function Ai(n){return Bl[n]||(Bl[n]=new Al(he("#tela-"+n+" .tela-3d"))),Bl[n]}async function vu(n){try{yn=await Zd(n),Mu=n.name||"imagem";let t=he("#miniatura");if(t.hidden=!1,t.querySelector("img").src=yn.toDataURL("image/png"),t.querySelector("b").textContent=Mu,t.querySelector("span").textContent=`${yn.width} \xD7 ${yn.height} px`,me.modo==="boneco"){Xn.hunyuan=Xn.tripo=null;for(let e of["hunyuan","tripo"])Ai(e).limpar(),ys(e,'Imagem pronta. Toque em "Gerar os 2 bonecos".');Au()}Mo(!0)}catch(t){wu(t.message||"N\xE3o consegui abrir essa imagem.")}}var kp=null;function Mo(n=!1){if(clearTimeout(kp),me.modo==="boneco"){Tu();return}he("#carregando").classList.add("visivel"),kp=setTimeout(()=>{try{sS(n)}catch(t){console.error(t),Je=null,bu(),wi(t.message||"Erro ao gerar","alerta")}he("#carregando").classList.remove("visivel")},30)}function nS(n,t,e=45e4){let i=yn.height/yn.width,s=t,o=Math.round(n/s)+1,a=Math.round(n*i/s)+1;return o*a>e&&(s*=Math.sqrt(o*a/e),o=Math.round(n/s)+1,a=Math.round(n*i/s)+1),{nx:Math.max(3,o),ny:Math.max(3,a),passo:n/(Math.max(3,o)-1)}}function iS(n){let t=Kd(yn,me.deteccao.fundo/100),e=n/Math.max(1,t.util||t.w),i=t.w*e,s=Math.max(.12,i/700),o=Math.max(8,Math.round(i/s)),a=Math.max(8,Math.round(o*t.h/t.w)),c=wl(yn,o,a,t);return{img:{L:Cl(c),A:Ih(c),w:o,h:a},mmPorPx:i/o}}function sS(n){let t=me.modo,e=me[t];if(Eu(t)&&!yn){Je=null,bu(),wi("Escolha uma imagem",""),Ai("unica").limpar();return}let i={limiarFundo:me.deteccao.fundo/100,limiarLinhas:me.deteccao.linhas/100};if(t==="litofania"||t==="relevo"){let{nx:s,ny:o,passo:a}=nS(e.largura,e.detalhe),c=Cl(wl(yn,s,o));t==="relevo"&&e.suavizar>0&&(c=po(c,s,o,1,e.suavizar));let h=t==="litofania"?Qd(c,s,o,a,e):tp(c,s,o,a,e),f=t==="litofania"?"Litofania":"Relevo";Je={objetos:[{nome:f,partes:[{nome:f,cor:"base",posicoes:$d(h,s,o,a)}]}],avisos:[]}}else if(t==="chaveiro"||t==="cortador"||t==="carimbo"){let{img:s,mmPorPx:o}=iS(e.largura),a={chaveiro:pp,cortador:mp,carimbo:gp}[t];Je=a(s,o,{...e,...i})}else t==="vaso"&&(Je=xp({...e,bojo:e.bojo/100}));bu(n)}function yo(n){return n.flatMap(t=>t.partes).filter(t=>t.posicoes&&t.posicoes.length)}function rS(n){let t=1/0,e=1/0,i=1/0,s=-1/0,o=-1/0,a=-1/0;for(let{posicoes:c}of n)for(let h=0;h<c.length;h+=3)c[h]<t&&(t=c[h]),c[h]>s&&(s=c[h]),c[h+1]<e&&(e=c[h+1]),c[h+1]>o&&(o=c[h+1]),c[h+2]<i&&(i=c[h+2]),c[h+2]>a&&(a=c[h+2]);return[s-t,o-e,a-i]}var kl=n=>(Math.round(n*10)/10).toString().replace(".",",");function bu(n=!1){let t=!!(Je&&yo(Je.objetos).length);if(he("#btn-stl").disabled=he("#btn-3mf").disabled=!t,oS(t?yo(Je.objetos):[]),!t){he("#medidas").textContent="";return}let e=yo(Je.objetos);Ai("unica").mostrar(e.map(c=>({posicoes:c.posicoes,cor:me.cores[c.cor]||me.cores.base})),n);let[i,s,o]=rS(e),a=i>yu||s>yu||o>yu;he("#medidas").textContent=`${kl(i)} \xD7 ${kl(s)} \xD7 ${kl(o)} mm`,he("#medidas").classList.toggle("grande",a),a?wi("Maior que a mesa (256 mm)","alerta"):Je.avisos.length?wi("Aten\xE7\xE3o","alerta"):wi("\u2713 Pronto para imprimir","ok"),he("#selo").title=Je.avisos.join(`
`),Je.avisos.length&&wu(Je.avisos.join(" "),!1,6e3)}function oS(n){let t=[...new Set(n.map(s=>s.cor))],e={base:me.modo==="cortador"?"Cortador":me.modo==="vaso"?"Vaso":"Base",desenho:me.modo==="cortador"?"Marcas":"Desenho",cabo:"Cabo"},i=he("#legenda");if(t.length<2){i.hidden=!0;return}i.hidden=!1,i.innerHTML='<div class="titulo-legenda">Cores da pr\xE9via</div>'+t.map(s=>`<label><input type="color" data-cor="${s}" value="${me.cores[s]}">${e[s]||s}</label>`).join(""),i.querySelectorAll("input").forEach(s=>s.oninput=()=>{me.cores[s.dataset.cor]=s.value,zl(),Ai("unica").mostrar(yo(Je.objetos).map(o=>({posicoes:o.posicoes,cor:me.cores[o.cor]})))})}function ys(n,t,e=""){let i=he("#tela-"+n+" .tela-estado");i.className="tela-estado"+(e?" "+e:""),i.innerHTML=e==="girando"?`<span class="girando"></span>${t}`:t}function Tu(){for(let t of["hunyuan","tripo"]){let e=Xn[t];if(!e)continue;let{posicoes:i,medidas:s}=Np(e.orig,me.boneco.altura,me.boneco.giro,me.boneco.tombar);e.posicoes=i,Ai(t).mostrar([{posicoes:i,cor:me.cores.boneco}]),e.medidas=s}let n=Xn.hunyuan||Xn.tripo;if(n){let t=n.medidas;he("#medidas").textContent=`Altura ${kl(t[2])} mm`,wi("\u2713 Pronto para baixar","ok")}else if(!vo){he("#medidas").textContent="",wi(yn?'Toque em "Gerar os 2 bonecos"':"Escolha uma imagem","");for(let t of["hunyuan","tripo"])yn||ys(t,'Escolha uma imagem no painel e toque em "Gerar os 2 bonecos".')}Au()}function Au(){for(let t of["hunyuan","tripo"])document.querySelectorAll(`#tela-${t} [data-baixar]`).forEach(e=>e.disabled=!Xn[t]);let n=he("#gerar-bonecos");n&&(n.disabled=vo,n.textContent=vo?"Gerando\u2026":"Gerar os 2 bonecos")}async function aS(){if(!yn){wu("Escolha uma imagem primeiro.");return}vo=!0,Au(),matchMedia("(max-width: 860px)").matches&&window.scrollTo({top:0,behavior:"smooth"}),wi("Gerando\u2026","");let n=(he("#chave-hf").value||"").trim();localStorage.setItem(Su,n);let t=await Jd(yn,1024),e=async i=>{Xn[i]=null,Ai(i).limpar(),ys(i,"Come\xE7ando\u2026","girando");try{let s=await Rp(i,t,n,o=>ys(i,o,"girando"));ys(i,"Lendo o modelo\u2026","girando"),Xn[i]={orig:await Lp(s.buffer,s.eixos),espaco:s.espaco},ys(i,""),Tu()}catch(s){console.error(i,s),ys(i,s.message||"Falhou.","erro")}};await Promise.all([e("hunyuan"),e("tripo")]),vo=!1,Tu(),!Xn.hunyuan&&!Xn.tripo&&wi("N\xE3o deu certo","alerta")}var Zp=()=>(Mu||"").replace(/\.[^.]+$/,"").replace(/[^\w\-]+/g,"_").slice(0,40)||me.modo;function zp(n){if(!Je)return;let t=`${So.find(e=>e.id===me.modo).nome.toLowerCase().replace(/\s+/g,"-")}${Eu(me.modo)?"-"+Zp():""}`;n==="stl"?go(_u(yo(Je.objetos)),t+".stl"):go(xu(Je.objetos.map(e=>({nome:e.nome,partes:e.partes.filter(i=>i.posicoes.length)}))),t+".3mf")}function lS(n,t){let e=Xn[n];if(!e)return;let i=`boneco-${n==="hunyuan"?"hunyuan3d":"triposr"}-${Zp()}`,s={nome:"Boneco",posicoes:e.posicoes};t==="stl"?go(_u([s]),i+".stl"):go(xu([{nome:"Boneco "+(n==="hunyuan"?"Hunyuan3D":"TripoSR"),partes:[s]}]),i+".3mf")}function wi(n,t){let e=he("#selo");e.textContent=n,e.className="selo"+(t?" "+t:"")}var Hp;function wu(n,t=!1,e=4500){let i=he("#aviso");i.textContent=n,i.className="aviso visivel"+(t?" ok":""),clearTimeout(Hp),Hp=setTimeout(()=>i.classList.remove("visivel"),e)}var cS=new URLSearchParams(location.search).has("embutido"),Gp=()=>{let n=decodeURIComponent(location.hash.slice(1));return So.find(t=>t.id===n)?n:null};function hS(){let n=Gp();n&&(me.modo=n),eS(),cS&&(he("#grupo-modo").hidden=!0),addEventListener("hashchange",()=>{let t=Gp();t&&t!==me.modo&&(Yp(t),window.scrollTo(0,0))}),he("#btn-stl").dataset.curto="STL",he("#btn-3mf").dataset.curto="3MF",he("#btn-stl").onclick=()=>zp("stl"),he("#btn-3mf").onclick=()=>zp("3mf");for(let t of["hunyuan","tripo"])document.querySelectorAll(`#tela-${t} [data-baixar]`).forEach(e=>e.onclick=()=>lS(t,e.dataset.baixar));document.querySelectorAll(".vistas button").forEach(t=>t.onclick=()=>{t.dataset.vista!=="ajustar"&&document.querySelectorAll(".vistas button").forEach(e=>e.classList.toggle("ativo",e===t));for(let e of Object.values(Bl))e.vista(t.dataset.vista)}),matchMedia("(pointer: coarse)").matches&&(he("#ajuda").textContent="Um dedo gira \xB7 Dois dedos: zoom e mover"),qp(),Mo(!0)}hS()});uS();})();

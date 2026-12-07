(()=>{var jp=Object.create;var Pu=Object.defineProperty;var Qp=Object.getOwnPropertyDescriptor;var tm=Object.getOwnPropertyNames;var em=Object.getPrototypeOf,nm=Object.prototype.hasOwnProperty;var dn=(n,t,e)=>()=>{if(e)throw e[0];try{return n&&(t=n(n=0)),t}catch(i){throw e=[i],i}};var Iu=(n,t)=>()=>{try{return t||n((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}};var im=(n,t,e,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of tm(t))!nm.call(n,s)&&s!==e&&Pu(n,s,{get:()=>t[s],enumerable:!(i=Qp(t,s))||i.enumerable});return n};var sm=(n,t,e)=>(e=n!=null?jp(em(n)):{},im(t||!n||!n.__esModule?Pu(e,"default",{value:n,enumerable:!0}):e,n));function rm(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function om(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Vs(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function td(){let n=Vs("canvas");return n.style.display="block",n}function Rr(...n){let t="THREE."+n.shift();Xs?Xs("log",t,...n):console.log(t,...n)}function ed(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Bt(...n){n=ed(n);let t="THREE."+n.shift();if(Xs)Xs("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Zt(...n){n=ed(n);let t="THREE."+n.shift();if(Xs)Xs("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function ts(...n){let t=n.join(" ");t in Ru||(Ru[t]=!0,Bt(...n))}function nd(n,t,e){return new Promise(function(i,s){function o(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:i()}}setTimeout(o,e)})}function Qn(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(je[n&255]+je[n>>8&255]+je[n>>16&255]+je[n>>24&255]+"-"+je[t&255]+je[t>>8&255]+"-"+je[t>>16&15|64]+je[t>>24&255]+"-"+je[e&63|128]+je[e>>8&255]+"-"+je[e>>16&255]+je[e>>24&255]+je[i&255]+je[i>>8&255]+je[i>>16&255]+je[i>>24&255]).toLowerCase()}function re(n,t,e){return Math.max(t,Math.min(e,n))}function ah(n,t){return(n%t+t)%t}function am(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function lm(n,t,e){return n!==t?(e-n)/(t-n):0}function Pr(n,t,e){return(1-e)*n+e*t}function cm(n,t,e,i){return Pr(n,t,1-Math.exp(-e*i))}function hm(n,t=1){return t-Math.abs(ah(n,t*2)-t)}function um(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function fm(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function dm(n,t){return n+Math.floor(Math.random()*(t-n+1))}function pm(n,t){return n+Math.random()*(t-n)}function mm(n){return n*(.5-Math.random())}function gm(n){n!==void 0&&(Lu=n);let t=Lu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function _m(n){return n*Cr}function xm(n){return n*is}function ym(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function vm(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function lh(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Mm(n,t,e,i,s){let o=Math.cos,a=Math.sin,c=o(e/2),h=a(e/2),f=o((t+i)/2),d=a((t+i)/2),m=o((t-i)/2),g=a((t-i)/2),x=o((i-t)/2),M=a((i-t)/2);switch(s){case"XYX":n.set(c*d,h*m,h*g,c*f);break;case"YZY":n.set(h*g,c*d,h*m,c*f);break;case"ZXZ":n.set(h*m,h*g,c*d,c*f);break;case"XZX":n.set(c*d,h*M,h*x,c*f);break;case"YXY":n.set(h*x,c*d,h*M,c*f);break;case"ZYZ":n.set(h*M,h*x,c*d,c*f);break;default:Bt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function vl(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ch(n,t){if(t.constructor===Float32Array)return n;let e=vl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function hh(n,t){if(t.constructor===Float32Array)return n;let e=vl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}function Sm(){let n={enabled:!0,workingColorSpace:rn,spaces:{},convert:function(s,o,a){return this.enabled===!1||o===a||!o||!a||(this.spaces[o].transfer===pe&&(s.r=ui(s.r),s.g=ui(s.g),s.b=ui(s.b)),this.spaces[o].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[o].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===pe&&(s.r=ks(s.r),s.g=ks(s.g),s.b=ks(s.b))),s},workingToColorSpace:function(s,o){return this.convert(s,this.workingColorSpace,o)},colorSpaceToWorking:function(s,o){return this.convert(s,o,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ei?Ir:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,o=this.workingColorSpace){return s.fromArray(this.spaces[o].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,o,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[o].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[rn]:{primaries:t,whitePoint:i,transfer:Ir,toXYZ:Du,fromXYZ:Ou,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ue},outputColorSpaceConfig:{drawingBufferColorSpace:Ue}},[Ue]:{primaries:t,whitePoint:i,transfer:pe,toXYZ:Du,fromXYZ:Ou,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ue}}}),n}function ui(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ks(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}function $l(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ma.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Bt("Texture: Unable to serialize Texture."),{})}function tc(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}function lc(n,t,e,i,s){for(let o=0,a=n.length-3;o<=a;o+=3){$i.fromArray(n,o);let c=s.x*Math.abs($i.x)+s.y*Math.abs($i.y)+s.z*Math.abs($i.z),h=t.dot($i),f=e.dot($i),d=i.dot($i);if(Math.max(-Math.max(h,f,d),Math.min(h,f,d))>c)return!1}return!0}function Xu(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Qn()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}function Bm(n,t,e,i,s,o,a,c){let h;if(t.side===ln?h=i.intersectTriangle(a,o,s,!0,c):h=i.intersectTriangle(s,o,a,t.side===$n,c),h===null)return null;qo.copy(c),qo.applyMatrix4(n.matrixWorld);let f=e.ray.origin.distanceTo(qo);return f<e.near||f>e.far?null:{distance:f,point:qo.clone(),object:n}}function Zo(n,t,e,i,s,o,a,c,h,f){n.getVertexPosition(c,Vo),n.getVertexPosition(h,Xo),n.getVertexPosition(f,Wo);let d=Bm(n,t,e,i,Vo,Xo,Wo,qu);if(d){let m=new G;Fi.getBarycoord(qu,Vo,Xo,Wo,m),s&&(d.uv=Fi.getInterpolatedAttribute(s,c,h,f,m,new Ht)),o&&(d.uv1=Fi.getInterpolatedAttribute(o,c,h,f,m,new Ht)),a&&(d.normal=Fi.getInterpolatedAttribute(a,c,h,f,m,new G),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));let g={a:c,b:h,c:f,normal:new G,materialIndex:0};Fi.getNormal(Vo,Xo,Wo,g.normal),d.face=g,d.barycoord=m}return d}function Qo(n,t,e,i,s,o,a){let c=n.geometry.attributes.position;if(ya.fromBufferAttribute(c,s),va.fromBufferAttribute(c,o),e.distanceSqToSegment(ya,va,gc,sf)>i)return;gc.applyMatrix4(n.matrixWorld);let f=t.ray.origin.distanceTo(gc);if(!(f<t.near||f>t.far))return{distance:f,point:sf.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}function lf(n,t,e,i,s,o,a){let c=Tc.distanceSqToPoint(n);if(c<e){let h=new G;Tc.closestPointToPoint(n,h),h.applyMatrix4(i);let f=s.ray.origin.distanceTo(h);if(f<s.near||f>s.far)return;o.push({distance:f,distanceToRay:Math.sqrt(c),point:h,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}function Vm(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,o=rd(n,0,s,e,!0),a=[];if(!o||o.next===o.prev)return a;let c,h,f;if(i&&(o=Zm(n,t,o,e)),n.length>80*e){c=n[0],h=n[1];let d=c,m=h;for(let g=e;g<s;g+=e){let x=n[g],M=n[g+1];x<c&&(c=x),M<h&&(h=M),x>d&&(d=x),M>m&&(m=M)}f=Math.max(d-c,m-h),f=f!==0?32767/f:0}return Xr(o,a,e,c,h,f,0),a}function rd(n,t,e,i,s){let o;if(s===rg(n,t,e,i)>0)for(let a=t;a<e;a+=i)o=cf(a/i|0,n[a],n[a+1],o);else for(let a=e-i;a>=t;a-=i)o=cf(a/i|0,n[a],n[a+1],o);return o&&Qs(o,o.next)&&(Yr(o),o=o.next),o}function as(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Qs(e,e.next)||Ee(e.prev,e,e.next)===0)){if(Yr(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Xr(n,t,e,i,s,o,a){if(!n)return;!a&&o&&Qm(n,i,s,o);let c=n;for(;n.prev!==n.next;){let h=n.prev,f=n.next;if(o?Wm(n,i,s,o):Xm(n)){t.push(h.i,n.i,f.i),Yr(n),n=f.next,c=f.next;continue}if(n=f,n===c){a?a===1?(n=Ym(as(n),t),Xr(n,t,e,i,s,o,2)):a===2&&qm(n,t,e,i,s,o):Xr(as(n),t,e,i,s,o,1);break}}}function Xm(n){let t=n.prev,e=n,i=n.next;if(Ee(t,e,i)>=0)return!1;let s=t.x,o=e.x,a=i.x,c=t.y,h=e.y,f=i.y,d=Math.min(s,o,a),m=Math.min(c,h,f),g=Math.max(s,o,a),x=Math.max(c,h,f),M=i.next;for(;M!==t;){if(M.x>=d&&M.x<=g&&M.y>=m&&M.y<=x&&Ar(s,c,o,h,a,f,M.x,M.y)&&Ee(M.prev,M,M.next)>=0)return!1;M=M.next}return!0}function Wm(n,t,e,i){let s=n.prev,o=n,a=n.next;if(Ee(s,o,a)>=0)return!1;let c=s.x,h=o.x,f=a.x,d=s.y,m=o.y,g=a.y,x=Math.min(c,h,f),M=Math.min(d,m,g),S=Math.max(c,h,f),y=Math.max(d,m,g),v=Ec(x,M,t,e,i),w=Ec(S,y,t,e,i),P=n.prevZ,E=n.nextZ;for(;P&&P.z>=v&&E&&E.z<=w;){if(P.x>=x&&P.x<=S&&P.y>=M&&P.y<=y&&P!==s&&P!==a&&Ar(c,d,h,m,f,g,P.x,P.y)&&Ee(P.prev,P,P.next)>=0||(P=P.prevZ,E.x>=x&&E.x<=S&&E.y>=M&&E.y<=y&&E!==s&&E!==a&&Ar(c,d,h,m,f,g,E.x,E.y)&&Ee(E.prev,E,E.next)>=0))return!1;E=E.nextZ}for(;P&&P.z>=v;){if(P.x>=x&&P.x<=S&&P.y>=M&&P.y<=y&&P!==s&&P!==a&&Ar(c,d,h,m,f,g,P.x,P.y)&&Ee(P.prev,P,P.next)>=0)return!1;P=P.prevZ}for(;E&&E.z<=w;){if(E.x>=x&&E.x<=S&&E.y>=M&&E.y<=y&&E!==s&&E!==a&&Ar(c,d,h,m,f,g,E.x,E.y)&&Ee(E.prev,E,E.next)>=0)return!1;E=E.nextZ}return!0}function Ym(n,t){let e=n;do{let i=e.prev,s=e.next.next;!Qs(i,s)&&ad(i,e,e.next,s)&&Wr(i,s)&&Wr(s,i)&&(t.push(i.i,e.i,s.i),Yr(e),Yr(e.next),e=n=s),e=e.next}while(e!==n);return as(e)}function qm(n,t,e,i,s,o){let a=n;do{let c=a.next.next;for(;c!==a.prev;){if(a.i!==c.i&&ng(a,c)){let h=ld(a,c);a=as(a,a.next),h=as(h,h.next),Xr(a,t,e,i,s,o,0),Xr(h,t,e,i,s,o,0);return}c=c.next}a=a.next}while(a!==n)}function Zm(n,t,e,i){let s=[];for(let o=0,a=t.length;o<a;o++){let c=t[o]*i,h=o<a-1?t[o+1]*i:n.length,f=rd(n,c,h,i,!1);f===f.next&&(f.steiner=!0),s.push(eg(f))}s.sort(Jm);for(let o=0;o<s.length;o++)e=Km(s[o],e);return e}function Jm(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function Km(n,t){let e=$m(n,t);if(!e)return t;let i=ld(e,n);return as(i,i.next),as(e,e.next)}function $m(n,t){let e=t,i=n.x,s=n.y,o=-1/0,a;if(Qs(n,e))return e;do{if(Qs(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let m=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(m<=i&&m>o&&(o=m,a=e.x<e.next.x?e:e.next,m===i))return a}e=e.next}while(e!==t);if(!a)return null;let c=a,h=a.x,f=a.y,d=1/0;e=a;do{if(i>=e.x&&e.x>=h&&i!==e.x&&od(s<f?i:o,s,h,f,s<f?o:i,s,e.x,e.y)){let m=Math.abs(s-e.y)/(i-e.x);Wr(e,n)&&(m<d||m===d&&(e.x>a.x||e.x===a.x&&jm(a,e)))&&(a=e,d=m)}e=e.next}while(e!==c);return a}function jm(n,t){return Ee(n.prev,n,t.prev)<0&&Ee(t.next,n,n.next)<0}function Qm(n,t,e,i){let s=n;do s.z===0&&(s.z=Ec(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,tg(s)}function tg(n){let t,e=1;do{let i=n,s;n=null;let o=null;for(t=0;i;){t++;let a=i,c=0;for(let f=0;f<e&&(c++,a=a.nextZ,!!a);f++);let h=e;for(;c>0||h>0&&a;)c!==0&&(h===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,c--):(s=a,a=a.nextZ,h--),o?o.nextZ=s:n=s,s.prevZ=o,o=s;i=a}o.nextZ=null,e*=2}while(t>1);return n}function Ec(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function eg(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function od(n,t,e,i,s,o,a,c){return(s-a)*(t-c)>=(n-a)*(o-c)&&(n-a)*(i-c)>=(e-a)*(t-c)&&(e-a)*(o-c)>=(s-a)*(i-c)}function Ar(n,t,e,i,s,o,a,c){return!(n===a&&t===c)&&od(n,t,e,i,s,o,a,c)}function ng(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!ig(n,t)&&(Wr(n,t)&&Wr(t,n)&&sg(n,t)&&(Ee(n.prev,n,t.prev)||Ee(n,t.prev,t))||Qs(n,t)&&Ee(n.prev,n,n.next)>0&&Ee(t.prev,t,t.next)>0)}function Ee(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Qs(n,t){return n.x===t.x&&n.y===t.y}function ad(n,t,e,i){let s=ia(Ee(n,t,e)),o=ia(Ee(n,t,i)),a=ia(Ee(e,i,n)),c=ia(Ee(e,i,t));return!!(s!==o&&a!==c||s===0&&na(n,e,t)||o===0&&na(n,i,t)||a===0&&na(e,n,i)||c===0&&na(e,t,i))}function na(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function ia(n){return n>0?1:n<0?-1:0}function ig(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&ad(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Wr(n,t){return Ee(n.prev,n,n.next)<0?Ee(n,t,n.next)>=0&&Ee(n,n.prev,t)>=0:Ee(n,t,n.prev)<0||Ee(n,n.next,t)<0}function sg(n,t){let e=n,i=!1,s=(n.x+t.x)/2,o=(n.y+t.y)/2;do e.y>o!=e.next.y>o&&e.next.y!==e.y&&s<(e.next.x-e.x)*(o-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function ld(n,t){let e=Ac(n.i,n.x,n.y),i=Ac(t.i,t.x,t.y),s=n.next,o=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,o.next=i,i.prev=o,i}function cf(n,t,e,i){let s=Ac(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Yr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Ac(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function rg(n,t,e,i){let s=0;for(let o=t,a=e-i;o<e;o+=i)s+=(n[a]-n[o])*(n[o+1]+n[a+1]),a=o;return s}function hf(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function uf(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}function gs(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(ff(s))s.isRenderTargetTexture?(Bt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(ff(s[0])){let o=[];for(let a=0,c=s.length;a<c;a++)o[a]=s[a].clone();t[e][i]=o}else t[e][i]=s.slice();else t[e][i]=s}}return t}function en(n){let t={};for(let e=0;e<n.length;e++){let i=gs(n[e]);for(let s in i)t[s]=i[s]}return t}function ff(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function og(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function uh(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:se.workingColorSpace}function Oi(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function wr(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}function cg(n){function t(s,o){return n[s]-n[o]}let e=n.length,i=new Array(e);for(let s=0;s!==e;++s)i[s]=s;return i.sort(t),i}function df(n,t,e){let i=n.length,s=new n.constructor(i);for(let o=0,a=0;a!==i;++o){let c=e[o]*t;for(let h=0;h!==t;++h)s[a++]=n[c+h]}return s}function hg(n,t,e,i){let s=1,o=n[0];for(;o!==void 0&&o[i]===void 0;)o=n[s++];if(o===void 0)return;let a=o[i];if(a!==void 0)if(Array.isArray(a))do a=o[i],a!==void 0&&(t.push(o.time),e.push(...a)),o=n[s++];while(o!==void 0);else if(a.toArray!==void 0)do a=o[i],a!==void 0&&(t.push(o.time),a.toArray(e,e.length)),o=n[s++];while(o!==void 0);else do a=o[i],a!==void 0&&(t.push(o.time),e.push(a)),o=n[s++];while(o!==void 0)}function hd(n,t,e,i,s){let o=1-n;return o*o*o*t+3*o*o*n*e+3*o*n*n*i+n*n*n*s}function ug(n,t,e,i,s){let o=1-n;return 3*o*o*(e-t)+6*o*n*(i-e)+3*n*n*(s-i)}function fg(n,t,e,i,s){let o=(n-t)/(s-t);for(let a=0;a<8;a++){let c=hd(o,t,e,i,s)-n;if(Math.abs(c)<1e-10)break;let h=ug(o,t,e,i,s);if(Math.abs(h)<1e-10)break;o=Math.max(0,Math.min(1,o-c/h))}return o}function pf(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function mf(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}function dg(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return vi;case"vector":case"vector2":case"vector3":case"vector4":return ki;case"color":return Zr;case"quaternion":return Mi;case"bool":case"boolean":return yi;case"string":return Si}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function pg(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let t=dg(n.type);if(n.times===void 0){let i=[],s=[];hg(n.keys,i,s,"value"),n.times=i,n.values=s}let e;return t.parse!==void 0?e=t.parse(n):e=new t(n.name,n.times,n.values,n.interpolation),wr(n.settings)&&(e.settings={inTangents:Oi(n.settings.inTangents,Float32Array),outTangents:Oi(n.settings.outTangents,Float32Array)}),e}function gf(n){try{let t=n.slice(n.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}function ph(n,t,e,i){let s=bg(i);switch(e){case Qc:return n*t;case ka:return n*t/s.components*s.byteLength;case za:return n*t/s.components*s.byteLength;case Vi:return n*t*2/s.components*s.byteLength;case Ha:return n*t*2/s.components*s.byteLength;case th:return n*t*3/s.components*s.byteLength;case Dn:return n*t*4/s.components*s.byteLength;case Ga:return n*t*4/s.components*s.byteLength;case so:case ro:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case oo:case ao:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Xa:case Ya:return Math.max(n,16)*Math.max(t,8)/4;case Va:case Wa:return Math.max(n,8)*Math.max(t,8)/2;case qa:case Za:case Ka:case $a:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ja:case lo:case ja:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Qa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case tl:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case el:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case nl:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case il:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case sl:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case rl:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case ol:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case al:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case ll:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case cl:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case hl:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case ul:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case fl:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case dl:case pl:case ml:return Math.ceil(n/4)*Math.ceil(t/4)*16;case gl:case _l:return Math.ceil(n/4)*Math.ceil(t/4)*8;case co:case xl:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function bg(n){switch(n){case xn:case Jc:return{byteLength:1,components:1};case lr:case Kc:case Vn:return{byteLength:2,components:1};case Ua:case Ba:return{byteLength:2,components:4};case Gn:case Fa:case An:return{byteLength:4,components:1};case $c:case jc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}var Hi,Gi,Mf,Dc,Sf,io,bf,sr,$n,ln,Ln,us,rr,Oc,Fc,Uc,Tf,fs,Ef,Af,wf,Cf,Pf,If,Rf,Lf,Bc,kc,Nf,Df,Of,Ff,Uf,Bf,kf,zf,Hf,la,ca,ha,zs,ua,fa,da,pa,zc,Gf,Vf,jn,Hc,Gc,Vc,Xc,Wc,Yc,qc,yc,Xf,Zc,ds,or,Na,Da,Ui,Pn,Hs,Ie,Oa,ps,ze,ar,Nn,xn,Jc,Kc,lr,Fa,Gn,An,Vn,Ua,Ba,ms,$c,jc,Qc,th,Dn,fi,Ti,ka,za,Vi,Ha,Ga,so,ro,oo,ao,Va,Xa,Wa,Ya,qa,Za,Ja,Ka,$a,lo,ja,Qa,tl,el,nl,il,sl,rl,ol,al,ll,cl,hl,ul,fl,dl,pl,ml,gl,_l,co,xl,es,ns,oa,vc,Mc,Sc,bc,Wf,eh,ho,cr,Yf,yl,qf,Ei,Ue,rn,Ir,pe,aa,Zf,Jf,Kf,$f,nh,jf,Qf,ih,sh,rh,oh,In,Gs,Ru,Xs,id,Hn,je,Lu,Cr,is,hr,mh,Ht,tn,gh,G,Jl,Nu,_h,jt,Kl,Du,Ou,se,Es,ma,bm,Ws,Tm,jl,We,xh,_e,ga,En,Lr,_a,La,te,As,Bn,Em,Am,Ii,No,Sn,Fu,Uu,di,Nr,wm,Bu,ws,ri,Do,xr,Cm,Pm,ku,zu,Hu,Gu,Im,Cs,Ql,Te,pn,Rm,Ys,sd,Ri,Oo,Xt,Qe,Dr,kn,oi,ec,ai,Ps,Is,Vu,nc,ic,sc,rc,oc,ac,Fi,on,li,zn,Fo,Rs,Ls,Ns,Li,Ni,Ki,yr,Uo,Bo,$i,Oe,ko,Lm,ke,Or,Fr,Ze,Nm,vr,cc,mn,Dm,Cn,hc,Ds,bn,Mr,Xe,Ye,qs,sn,Zs,uc,Om,Fm,Tn,Um,gn,ci,fc,zo,Ho,pi,Rn,Wu,ji,Go,Yu,Vo,Xo,Wo,dc,Yo,qu,qo,qe,Sr,Zu,Ju,km,Ku,Jo,pc,$u,mc,Ur,Js,Ks,ju,zm,Br,mi,Os,Qu,Ko,tf,Hm,br,Tr,kr,Qi,Gm,$o,Bi,ef,xa,gi,ya,va,nf,Er,jo,gc,sf,ss,rf,of,rs,os,$s,af,Tc,ta,ea,zr,Hr,_i,Gr,Vr,js,wc,qr,ls,cd,ag,lg,Zn,Ma,xi,an,Sa,ba,Jn,Ta,Ea,Aa,wa,_n,yi,Zr,vi,Ca,Mi,Si,ki,Jr,qn,Pa,ud,Kn,hi,Cc,tr,Fs,Ia,Kr,cs,$r,_c,_f,xf,er,sa,ra,Yn,jr,Di,yf,vf,Be,Pc,Qr,Ic,to,hs,Rc,zi,bi,xc,eo,Us,Bs,nr,Ra,fh,mg,dh,gg,_g,xg,yg,vg,Mg,Sg,Lc,ye,pM,ir,yh,Nc,no,vh=dn(()=>{Hi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Gi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Mf=0,Dc=1,Sf=2,io=1,bf=2,sr=3,$n=0,ln=1,Ln=2,us=0,rr=1,Oc=2,Fc=3,Uc=4,Tf=5,fs=100,Ef=101,Af=102,wf=103,Cf=104,Pf=200,If=201,Rf=202,Lf=203,Bc=204,kc=205,Nf=206,Df=207,Of=208,Ff=209,Uf=210,Bf=211,kf=212,zf=213,Hf=214,la=0,ca=1,ha=2,zs=3,ua=4,fa=5,da=6,pa=7,zc=0,Gf=1,Vf=2,jn=0,Hc=1,Gc=2,Vc=3,Xc=4,Wc=5,Yc=6,qc=7,yc="attached",Xf="detached",Zc=300,ds=301,or=302,Na=303,Da=304,Ui=1e3,Pn=1001,Hs=1002,Ie=1003,Oa=1004,ps=1005,ze=1006,ar=1007,Nn=1008,xn=1009,Jc=1010,Kc=1011,lr=1012,Fa=1013,Gn=1014,An=1015,Vn=1016,Ua=1017,Ba=1018,ms=1020,$c=35902,jc=35899,Qc=1021,th=1022,Dn=1023,fi=1026,Ti=1027,ka=1028,za=1029,Vi=1030,Ha=1031,Ga=1033,so=33776,ro=33777,oo=33778,ao=33779,Va=35840,Xa=35841,Wa=35842,Ya=35843,qa=36196,Za=37492,Ja=37496,Ka=37488,$a=37489,lo=37490,ja=37491,Qa=37808,tl=37809,el=37810,nl=37811,il=37812,sl=37813,rl=37814,ol=37815,al=37816,ll=37817,cl=37818,hl=37819,ul=37820,fl=37821,dl=36492,pl=36494,ml=36495,gl=36283,_l=36284,co=36285,xl=36286,es=2300,ns=2301,oa=2302,vc=2303,Mc=2400,Sc=2401,bc=2402,Wf=2500,eh=0,ho=1,cr=2,Yf=3200,yl=0,qf=1,Ei="",Ue="srgb",rn="srgb-linear",Ir="linear",pe="srgb",aa=7680,Zf=519,Jf=512,Kf=513,$f=514,nh=515,jf=516,Qf=517,ih=518,sh=519,rh=35044,oh="300 es",In=2e3,Gs=2001;Ru={},Xs=null;id={[la]:la,[ha]:da,[ua]:ua,[zs]:fa,[ca]:ca,[da]:ha,[pa]:pa,[fa]:zs},Hn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let o=s.indexOf(e);o!==-1&&s.splice(o,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let o=0,a=s.length;o<a;o++)s[o].call(this,t);t.target=null}}},je=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Lu=1234567,Cr=Math.PI/180,is=180/Math.PI;hr={DEG2RAD:Cr,RAD2DEG:is,generateUUID:Qn,clamp:re,euclideanModulo:ah,mapLinear:am,inverseLerp:lm,lerp:Pr,damp:cm,pingpong:hm,smoothstep:um,smootherstep:fm,randInt:dm,randFloat:pm,randFloatSpread:mm,seededRandom:gm,degToRad:_m,radToDeg:xm,isPowerOfTwo:ym,ceilPowerOfTwo:vm,floorPowerOfTwo:lh,setQuaternionFromProperEuler:Mm,normalize:hh,denormalize:ch},mh=class mh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(re(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(re(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),o=this.x-t.x,a=this.y-t.y;return this.x=o*i-a*s+t.x,this.y=o*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};mh.prototype.isVector2=!0;Ht=mh,tn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,o,a,c){let h=i[s+0],f=i[s+1],d=i[s+2],m=i[s+3],g=o[a+0],x=o[a+1],M=o[a+2],S=o[a+3];if(m!==S||h!==g||f!==x||d!==M){let y=h*g+f*x+d*M+m*S;y<0&&(g=-g,x=-x,M=-M,S=-S,y=-y);let v=1-c;if(y<.9995){let w=Math.acos(y),P=Math.sin(w);v=Math.sin(v*w)/P,c=Math.sin(c*w)/P,h=h*v+g*c,f=f*v+x*c,d=d*v+M*c,m=m*v+S*c}else{h=h*v+g*c,f=f*v+x*c,d=d*v+M*c,m=m*v+S*c;let w=1/Math.sqrt(h*h+f*f+d*d+m*m);h*=w,f*=w,d*=w,m*=w}}t[e]=h,t[e+1]=f,t[e+2]=d,t[e+3]=m}static multiplyQuaternionsFlat(t,e,i,s,o,a){let c=i[s],h=i[s+1],f=i[s+2],d=i[s+3],m=o[a],g=o[a+1],x=o[a+2],M=o[a+3];return t[e]=c*M+d*m+h*x-f*g,t[e+1]=h*M+d*g+f*m-c*x,t[e+2]=f*M+d*x+c*g-h*m,t[e+3]=d*M-c*m-h*g-f*x,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,o=t._z,a=t._order,c=Math.cos,h=Math.sin,f=c(i/2),d=c(s/2),m=c(o/2),g=h(i/2),x=h(s/2),M=h(o/2);switch(a){case"XYZ":this._x=g*d*m+f*x*M,this._y=f*x*m-g*d*M,this._z=f*d*M+g*x*m,this._w=f*d*m-g*x*M;break;case"YXZ":this._x=g*d*m+f*x*M,this._y=f*x*m-g*d*M,this._z=f*d*M-g*x*m,this._w=f*d*m+g*x*M;break;case"ZXY":this._x=g*d*m-f*x*M,this._y=f*x*m+g*d*M,this._z=f*d*M+g*x*m,this._w=f*d*m-g*x*M;break;case"ZYX":this._x=g*d*m-f*x*M,this._y=f*x*m+g*d*M,this._z=f*d*M-g*x*m,this._w=f*d*m+g*x*M;break;case"YZX":this._x=g*d*m+f*x*M,this._y=f*x*m+g*d*M,this._z=f*d*M-g*x*m,this._w=f*d*m-g*x*M;break;case"XZY":this._x=g*d*m-f*x*M,this._y=f*x*m-g*d*M,this._z=f*d*M+g*x*m,this._w=f*d*m+g*x*M;break;default:Bt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],o=e[8],a=e[1],c=e[5],h=e[9],f=e[2],d=e[6],m=e[10],g=i+c+m;if(g>0){let x=.5/Math.sqrt(g+1);this._w=.25/x,this._x=(d-h)*x,this._y=(o-f)*x,this._z=(a-s)*x}else if(i>c&&i>m){let x=2*Math.sqrt(1+i-c-m);this._w=(d-h)/x,this._x=.25*x,this._y=(s+a)/x,this._z=(o+f)/x}else if(c>m){let x=2*Math.sqrt(1+c-i-m);this._w=(o-f)/x,this._x=(s+a)/x,this._y=.25*x,this._z=(h+d)/x}else{let x=2*Math.sqrt(1+m-i-c);this._w=(a-s)/x,this._x=(o+f)/x,this._y=(h+d)/x,this._z=.25*x}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(re(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,o=t._z,a=t._w,c=e._x,h=e._y,f=e._z,d=e._w;return this._x=i*d+a*c+s*f-o*h,this._y=s*d+a*h+o*c-i*f,this._z=o*d+a*f+i*h-s*c,this._w=a*d-i*c-s*h-o*f,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,o=t._z,a=t._w,c=this.dot(t);c<0&&(i=-i,s=-s,o=-o,a=-a,c=-c);let h=1-e;if(c<.9995){let f=Math.acos(c),d=Math.sin(f);h=Math.sin(h*f)/d,e=Math.sin(e*f)/d,this._x=this._x*h+i*e,this._y=this._y*h+s*e,this._z=this._z*h+o*e,this._w=this._w*h+a*e,this._onChangeCallback()}else this._x=this._x*h+i*e,this._y=this._y*h+s*e,this._z=this._z*h+o*e,this._w=this._w*h+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),o=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},gh=class gh{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Nu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Nu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[3]*i+o[6]*s,this.y=o[1]*e+o[4]*i+o[7]*s,this.z=o[2]*e+o[5]*i+o[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,o=t.elements,a=1/(o[3]*e+o[7]*i+o[11]*s+o[15]);return this.x=(o[0]*e+o[4]*i+o[8]*s+o[12])*a,this.y=(o[1]*e+o[5]*i+o[9]*s+o[13])*a,this.z=(o[2]*e+o[6]*i+o[10]*s+o[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,o=t.x,a=t.y,c=t.z,h=t.w,f=2*(a*s-c*i),d=2*(c*e-o*s),m=2*(o*i-a*e);return this.x=e+h*f+a*m-c*d,this.y=i+h*d+c*f-o*m,this.z=s+h*m+o*d-a*f,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s,this.y=o[1]*e+o[5]*i+o[9]*s,this.z=o[2]*e+o[6]*i+o[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this.z=re(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this.z=re(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(re(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,o=t.z,a=e.x,c=e.y,h=e.z;return this.x=s*h-o*c,this.y=o*a-i*h,this.z=i*c-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Jl.copy(this).projectOnVector(t),this.sub(Jl)}reflect(t){return this.sub(Jl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(re(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};gh.prototype.isVector3=!0;G=gh,Jl=new G,Nu=new tn,_h=class _h{constructor(t,e,i,s,o,a,c,h,f){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,o,a,c,h,f)}set(t,e,i,s,o,a,c,h,f){let d=this.elements;return d[0]=t,d[1]=s,d[2]=c,d[3]=e,d[4]=o,d[5]=h,d[6]=i,d[7]=a,d[8]=f,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,o=this.elements,a=i[0],c=i[3],h=i[6],f=i[1],d=i[4],m=i[7],g=i[2],x=i[5],M=i[8],S=s[0],y=s[3],v=s[6],w=s[1],P=s[4],E=s[7],L=s[2],N=s[5],b=s[8];return o[0]=a*S+c*w+h*L,o[3]=a*y+c*P+h*N,o[6]=a*v+c*E+h*b,o[1]=f*S+d*w+m*L,o[4]=f*y+d*P+m*N,o[7]=f*v+d*E+m*b,o[2]=g*S+x*w+M*L,o[5]=g*y+x*P+M*N,o[8]=g*v+x*E+M*b,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],o=t[3],a=t[4],c=t[5],h=t[6],f=t[7],d=t[8];return e*a*d-e*c*f-i*o*d+i*c*h+s*o*f-s*a*h}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],o=t[3],a=t[4],c=t[5],h=t[6],f=t[7],d=t[8],m=d*a-c*f,g=c*h-d*o,x=f*o-a*h,M=e*m+i*g+s*x;if(M===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/M;return t[0]=m*S,t[1]=(s*f-d*i)*S,t[2]=(c*i-s*a)*S,t[3]=g*S,t[4]=(d*e-s*h)*S,t[5]=(s*o-c*e)*S,t[6]=x*S,t[7]=(i*h-f*e)*S,t[8]=(a*e-i*o)*S,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,o,a,c){let h=Math.cos(o),f=Math.sin(o);return this.set(i*h,i*f,-i*(h*a+f*c)+a+t,-s*f,s*h,-s*(-f*a+h*c)+c+e,0,0,1),this}scale(t,e){return ts("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Kl.makeScale(t,e)),this}rotate(t){return ts("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Kl.makeRotation(-t)),this}translate(t,e){return ts("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Kl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};_h.prototype.isMatrix3=!0;jt=_h,Kl=new jt,Du=new jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ou=new jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);se=Sm();ma=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Es===void 0&&(Es=Vs("canvas")),Es.width=t.width,Es.height=t.height;let s=Es.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Es}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Vs("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),o=s.data;for(let a=0;a<o.length;a++)o[a]=ui(o[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(ui(e[i]/255)*255):e[i]=ui(e[i]);return{data:e,width:t.width,height:t.height}}else return Bt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},bm=0,Ws=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:bm++}),this.uuid=Qn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let a=0,c=s.length;a<c;a++)s[a].isDataTexture?o.push($l(s[a].image)):o.push($l(s[a]))}else o=$l(s);i.url=o}return e||(t.images[this.uuid]=i),i}};Tm=0,jl=new G,We=class n extends Hn{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Pn,s=Pn,o=ze,a=Nn,c=Dn,h=xn,f=n.DEFAULT_ANISOTROPY,d=Ei){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Tm++}),this.uuid=Qn(),this.name="",this.source=new Ws(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=o,this.minFilter=a,this.anisotropy=f,this.format=c,this.internalFormat=null,this.type=h,this.offset=new Ht(0,0),this.repeat=new Ht(1,1),this.center=new Ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new jt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(jl).x}get height(){return this.source.getSize(jl).y}get depth(){return this.source.getSize(jl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Bt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Bt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Zc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ui:t.x=t.x-Math.floor(t.x);break;case Pn:t.x=t.x<0?0:1;break;case Hs:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ui:t.y=t.y-Math.floor(t.y);break;case Pn:t.y=t.y<0?0:1;break;case Hs:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};We.DEFAULT_IMAGE=null;We.DEFAULT_MAPPING=Zc;We.DEFAULT_ANISOTROPY=1;xh=class xh{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,o=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*o,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*o,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*o,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,o,h=t.elements,f=h[0],d=h[4],m=h[8],g=h[1],x=h[5],M=h[9],S=h[2],y=h[6],v=h[10];if(Math.abs(d-g)<.01&&Math.abs(m-S)<.01&&Math.abs(M-y)<.01){if(Math.abs(d+g)<.1&&Math.abs(m+S)<.1&&Math.abs(M+y)<.1&&Math.abs(f+x+v-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let P=(f+1)/2,E=(x+1)/2,L=(v+1)/2,N=(d+g)/4,b=(m+S)/4,R=(M+y)/4;return P>E&&P>L?P<.01?(i=0,s=.707106781,o=.707106781):(i=Math.sqrt(P),s=N/i,o=b/i):E>L?E<.01?(i=.707106781,s=0,o=.707106781):(s=Math.sqrt(E),i=N/s,o=R/s):L<.01?(i=.707106781,s=.707106781,o=0):(o=Math.sqrt(L),i=b/o,s=R/o),this.set(i,s,o,e),this}let w=Math.sqrt((y-M)*(y-M)+(m-S)*(m-S)+(g-d)*(g-d));return Math.abs(w)<.001&&(w=1),this.x=(y-M)/w,this.y=(m-S)/w,this.z=(g-d)/w,this.w=Math.acos((f+x+v-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this.z=re(this.z,t.z,e.z),this.w=re(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this.z=re(this.z,t,e),this.w=re(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(re(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};xh.prototype.isVector4=!0;_e=xh,ga=class extends Hn{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ze,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new _e(0,0,t,e),this.scissorTest=!1,this.viewport=new _e(0,0,t,e),this.textures=[];let s=i.count;for(let o=0;o<s;o++)this.textures[o]=new We({width:t,height:e,depth:i.depth}),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ze,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ws(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},En=class extends ga{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Lr=class extends We{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ie,this.minFilter=Ie,this.wrapR=Pn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},_a=class extends We{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ie,this.minFilter=Ie,this.wrapR=Pn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}},La=class La{constructor(t,e,i,s,o,a,c,h,f,d,m,g,x,M,S,y){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,o,a,c,h,f,d,m,g,x,M,S,y)}set(t,e,i,s,o,a,c,h,f,d,m,g,x,M,S,y){let v=this.elements;return v[0]=t,v[4]=e,v[8]=i,v[12]=s,v[1]=o,v[5]=a,v[9]=c,v[13]=h,v[2]=f,v[6]=d,v[10]=m,v[14]=g,v[3]=x,v[7]=M,v[11]=S,v[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new La().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/As.setFromMatrixColumn(t,0).length(),o=1/As.setFromMatrixColumn(t,1).length(),a=1/As.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*o,e[5]=i[5]*o,e[6]=i[6]*o,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,o=t.z,a=Math.cos(i),c=Math.sin(i),h=Math.cos(s),f=Math.sin(s),d=Math.cos(o),m=Math.sin(o);if(t.order==="XYZ"){let g=a*d,x=a*m,M=c*d,S=c*m;e[0]=h*d,e[4]=-h*m,e[8]=f,e[1]=x+M*f,e[5]=g-S*f,e[9]=-c*h,e[2]=S-g*f,e[6]=M+x*f,e[10]=a*h}else if(t.order==="YXZ"){let g=h*d,x=h*m,M=f*d,S=f*m;e[0]=g+S*c,e[4]=M*c-x,e[8]=a*f,e[1]=a*m,e[5]=a*d,e[9]=-c,e[2]=x*c-M,e[6]=S+g*c,e[10]=a*h}else if(t.order==="ZXY"){let g=h*d,x=h*m,M=f*d,S=f*m;e[0]=g-S*c,e[4]=-a*m,e[8]=M+x*c,e[1]=x+M*c,e[5]=a*d,e[9]=S-g*c,e[2]=-a*f,e[6]=c,e[10]=a*h}else if(t.order==="ZYX"){let g=a*d,x=a*m,M=c*d,S=c*m;e[0]=h*d,e[4]=M*f-x,e[8]=g*f+S,e[1]=h*m,e[5]=S*f+g,e[9]=x*f-M,e[2]=-f,e[6]=c*h,e[10]=a*h}else if(t.order==="YZX"){let g=a*h,x=a*f,M=c*h,S=c*f;e[0]=h*d,e[4]=S-g*m,e[8]=M*m+x,e[1]=m,e[5]=a*d,e[9]=-c*d,e[2]=-f*d,e[6]=x*m+M,e[10]=g-S*m}else if(t.order==="XZY"){let g=a*h,x=a*f,M=c*h,S=c*f;e[0]=h*d,e[4]=-m,e[8]=f*d,e[1]=g*m+S,e[5]=a*d,e[9]=x*m-M,e[2]=M*m-x,e[6]=c*d,e[10]=S*m+g}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Em,t,Am)}lookAt(t,e,i){let s=this.elements;return Sn.subVectors(t,e),Sn.lengthSq()===0&&(Sn.z=1),Sn.normalize(),Ii.crossVectors(i,Sn),Ii.lengthSq()===0&&(Math.abs(i.z)===1?Sn.x+=1e-4:Sn.z+=1e-4,Sn.normalize(),Ii.crossVectors(i,Sn)),Ii.normalize(),No.crossVectors(Sn,Ii),s[0]=Ii.x,s[4]=No.x,s[8]=Sn.x,s[1]=Ii.y,s[5]=No.y,s[9]=Sn.y,s[2]=Ii.z,s[6]=No.z,s[10]=Sn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,o=this.elements,a=i[0],c=i[4],h=i[8],f=i[12],d=i[1],m=i[5],g=i[9],x=i[13],M=i[2],S=i[6],y=i[10],v=i[14],w=i[3],P=i[7],E=i[11],L=i[15],N=s[0],b=s[4],R=s[8],X=s[12],z=s[1],V=s[5],K=s[9],et=s[13],k=s[2],tt=s[6],at=s[10],$=s[14],mt=s[3],Q=s[7],ct=s[11],dt=s[15];return o[0]=a*N+c*z+h*k+f*mt,o[4]=a*b+c*V+h*tt+f*Q,o[8]=a*R+c*K+h*at+f*ct,o[12]=a*X+c*et+h*$+f*dt,o[1]=d*N+m*z+g*k+x*mt,o[5]=d*b+m*V+g*tt+x*Q,o[9]=d*R+m*K+g*at+x*ct,o[13]=d*X+m*et+g*$+x*dt,o[2]=M*N+S*z+y*k+v*mt,o[6]=M*b+S*V+y*tt+v*Q,o[10]=M*R+S*K+y*at+v*ct,o[14]=M*X+S*et+y*$+v*dt,o[3]=w*N+P*z+E*k+L*mt,o[7]=w*b+P*V+E*tt+L*Q,o[11]=w*R+P*K+E*at+L*ct,o[15]=w*X+P*et+E*$+L*dt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],o=t[12],a=t[1],c=t[5],h=t[9],f=t[13],d=t[2],m=t[6],g=t[10],x=t[14],M=t[3],S=t[7],y=t[11],v=t[15],w=h*x-f*g,P=c*x-f*m,E=c*g-h*m,L=a*x-f*d,N=a*g-h*d,b=a*m-c*d;return e*(S*w-y*P+v*E)-i*(M*w-y*L+v*N)+s*(M*P-S*L+v*b)-o*(M*E-S*N+y*b)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],o=t[1],a=t[5],c=t[9],h=t[2],f=t[6],d=t[10];return e*(a*d-c*f)-i*(o*d-c*h)+s*(o*f-a*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],o=t[3],a=t[4],c=t[5],h=t[6],f=t[7],d=t[8],m=t[9],g=t[10],x=t[11],M=t[12],S=t[13],y=t[14],v=t[15],w=e*c-i*a,P=e*h-s*a,E=e*f-o*a,L=i*h-s*c,N=i*f-o*c,b=s*f-o*h,R=d*S-m*M,X=d*y-g*M,z=d*v-x*M,V=m*y-g*S,K=m*v-x*S,et=g*v-x*y,k=w*et-P*K+E*V+L*z-N*X+b*R;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let tt=1/k;return t[0]=(c*et-h*K+f*V)*tt,t[1]=(s*K-i*et-o*V)*tt,t[2]=(S*b-y*N+v*L)*tt,t[3]=(g*N-m*b-x*L)*tt,t[4]=(h*z-a*et-f*X)*tt,t[5]=(e*et-s*z+o*X)*tt,t[6]=(y*E-M*b-v*P)*tt,t[7]=(d*b-g*E+x*P)*tt,t[8]=(a*K-c*z+f*R)*tt,t[9]=(i*z-e*K-o*R)*tt,t[10]=(M*N-S*E+v*w)*tt,t[11]=(m*E-d*N-x*w)*tt,t[12]=(c*X-a*V-h*R)*tt,t[13]=(e*V-i*X+s*R)*tt,t[14]=(S*P-M*L-y*w)*tt,t[15]=(d*L-m*P+g*w)*tt,this}scale(t){let e=this.elements,i=t.x,s=t.y,o=t.z;return e[0]*=i,e[4]*=s,e[8]*=o,e[1]*=i,e[5]*=s,e[9]*=o,e[2]*=i,e[6]*=s,e[10]*=o,e[3]*=i,e[7]*=s,e[11]*=o,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),o=1-i,a=t.x,c=t.y,h=t.z,f=o*a,d=o*c;return this.set(f*a+i,f*c-s*h,f*h+s*c,0,f*c+s*h,d*c+i,d*h-s*a,0,f*h-s*c,d*h+s*a,o*h*h+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,o,a){return this.set(1,i,o,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,o=e._x,a=e._y,c=e._z,h=e._w,f=o+o,d=a+a,m=c+c,g=o*f,x=o*d,M=o*m,S=a*d,y=a*m,v=c*m,w=h*f,P=h*d,E=h*m,L=i.x,N=i.y,b=i.z;return s[0]=(1-(S+v))*L,s[1]=(x+E)*L,s[2]=(M-P)*L,s[3]=0,s[4]=(x-E)*N,s[5]=(1-(g+v))*N,s[6]=(y+w)*N,s[7]=0,s[8]=(M+P)*b,s[9]=(y-w)*b,s[10]=(1-(g+S))*b,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let o=this.determinantAffine();if(o===0)return i.set(1,1,1),e.identity(),this;let a=As.set(s[0],s[1],s[2]).length(),c=As.set(s[4],s[5],s[6]).length(),h=As.set(s[8],s[9],s[10]).length();o<0&&(a=-a),Bn.copy(this);let f=1/a,d=1/c,m=1/h;return Bn.elements[0]*=f,Bn.elements[1]*=f,Bn.elements[2]*=f,Bn.elements[4]*=d,Bn.elements[5]*=d,Bn.elements[6]*=d,Bn.elements[8]*=m,Bn.elements[9]*=m,Bn.elements[10]*=m,e.setFromRotationMatrix(Bn),i.x=a,i.y=c,i.z=h,this}makePerspective(t,e,i,s,o,a,c=In,h=!1){let f=this.elements,d=2*o/(e-t),m=2*o/(i-s),g=(e+t)/(e-t),x=(i+s)/(i-s),M,S;if(h)M=o/(a-o),S=a*o/(a-o);else if(c===In)M=-(a+o)/(a-o),S=-2*a*o/(a-o);else if(c===Gs)M=-a/(a-o),S=-a*o/(a-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+c);return f[0]=d,f[4]=0,f[8]=g,f[12]=0,f[1]=0,f[5]=m,f[9]=x,f[13]=0,f[2]=0,f[6]=0,f[10]=M,f[14]=S,f[3]=0,f[7]=0,f[11]=-1,f[15]=0,this}makeOrthographic(t,e,i,s,o,a,c=In,h=!1){let f=this.elements,d=2/(e-t),m=2/(i-s),g=-(e+t)/(e-t),x=-(i+s)/(i-s),M,S;if(h)M=1/(a-o),S=a/(a-o);else if(c===In)M=-2/(a-o),S=-(a+o)/(a-o);else if(c===Gs)M=-1/(a-o),S=-o/(a-o);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+c);return f[0]=d,f[4]=0,f[8]=0,f[12]=g,f[1]=0,f[5]=m,f[9]=0,f[13]=x,f[2]=0,f[6]=0,f[10]=M,f[14]=S,f[3]=0,f[7]=0,f[11]=0,f[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};La.prototype.isMatrix4=!0;te=La,As=new G,Bn=new te,Em=new G(0,0,0),Am=new G(1,1,1),Ii=new G,No=new G,Sn=new G,Fu=new te,Uu=new tn,di=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,o=s[0],a=s[4],c=s[8],h=s[1],f=s[5],d=s[9],m=s[2],g=s[6],x=s[10];switch(e){case"XYZ":this._y=Math.asin(re(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,x),this._z=Math.atan2(-a,o)):(this._x=Math.atan2(g,f),this._z=0);break;case"YXZ":this._x=Math.asin(-re(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(c,x),this._z=Math.atan2(h,f)):(this._y=Math.atan2(-m,o),this._z=0);break;case"ZXY":this._x=Math.asin(re(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(-m,x),this._z=Math.atan2(-a,f)):(this._y=0,this._z=Math.atan2(h,o));break;case"ZYX":this._y=Math.asin(-re(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(g,x),this._z=Math.atan2(h,o)):(this._x=0,this._z=Math.atan2(-a,f));break;case"YZX":this._z=Math.asin(re(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-d,f),this._y=Math.atan2(-m,o)):(this._x=0,this._y=Math.atan2(c,x));break;case"XZY":this._z=Math.asin(-re(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(g,f),this._y=Math.atan2(c,o)):(this._x=Math.atan2(-d,x),this._y=0);break;default:Bt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Fu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Fu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Uu.setFromEuler(this),this.setFromQuaternion(Uu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};di.DEFAULT_ORDER="XYZ";Nr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},wm=0,Bu=new G,ws=new tn,ri=new te,Do=new G,xr=new G,Cm=new G,Pm=new tn,ku=new G(1,0,0),zu=new G(0,1,0),Hu=new G(0,0,1),Gu={type:"added"},Im={type:"removed"},Cs={type:"childadded",child:null},Ql={type:"childremoved",child:null},Te=class n extends Hn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:wm++}),this.uuid=Qn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new G,e=new di,i=new tn,s=new G(1,1,1);function o(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(o),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new te},normalMatrix:{value:new jt}}),this.matrix=new te,this.matrixWorld=new te,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Nr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ws.setFromAxisAngle(t,e),this.quaternion.multiply(ws),this}rotateOnWorldAxis(t,e){return ws.setFromAxisAngle(t,e),this.quaternion.premultiply(ws),this}rotateX(t){return this.rotateOnAxis(ku,t)}rotateY(t){return this.rotateOnAxis(zu,t)}rotateZ(t){return this.rotateOnAxis(Hu,t)}translateOnAxis(t,e){return Bu.copy(t).applyQuaternion(this.quaternion),this.position.add(Bu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ku,t)}translateY(t){return this.translateOnAxis(zu,t)}translateZ(t){return this.translateOnAxis(Hu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ri.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Do.copy(t):Do.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),xr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ri.lookAt(xr,Do,this.up):ri.lookAt(Do,xr,this.up),this.quaternion.setFromRotationMatrix(ri),s&&(ri.extractRotation(s.matrixWorld),ws.setFromRotationMatrix(ri),this.quaternion.premultiply(ws.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Zt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Gu),Cs.child=t,this.dispatchEvent(Cs),Cs.child=null):Zt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Im),Ql.child=t,this.dispatchEvent(Ql),Ql.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ri.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ri.multiply(t.parent.matrixWorld)),t.applyMatrix4(ri),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Gu),Cs.child=t,this.dispatchEvent(Cs),Cs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xr,t,Cm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xr,Pm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,o=this.matrix.elements;o[12]+=e-o[0]*e-o[4]*i-o[8]*s,o[13]+=i-o[1]*e-o[5]*i-o[9]*s,o[14]+=s-o[2]*e-o[6]*i-o[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let o=this.children;for(let a=0,c=o.length;a<c;a++)o[a].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(c=>({...c,boundingBox:c.boundingBox?c.boundingBox.toJSON():void 0,boundingSphere:c.boundingSphere?c.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(c=>({...c})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function o(c,h){return c[h.uuid]===void 0&&(c[h.uuid]=h.toJSON(t)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(t.geometries,this.geometry);let c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){let h=c.shapes;if(Array.isArray(h))for(let f=0,d=h.length;f<d;f++){let m=h[f];o(t.shapes,m)}else o(t.shapes,h)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let c=[];for(let h=0,f=this.material.length;h<f;h++)c.push(o(t.materials,this.material[h]));s.material=c}else s.material=o(t.materials,this.material);if(this.children.length>0){s.children=[];for(let c=0;c<this.children.length;c++)s.children.push(this.children[c].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let c=0;c<this.animations.length;c++){let h=this.animations[c];s.animations.push(o(t.animations,h))}}if(e){let c=a(t.geometries),h=a(t.materials),f=a(t.textures),d=a(t.images),m=a(t.shapes),g=a(t.skeletons),x=a(t.animations),M=a(t.nodes);c.length>0&&(i.geometries=c),h.length>0&&(i.materials=h),f.length>0&&(i.textures=f),d.length>0&&(i.images=d),m.length>0&&(i.shapes=m),g.length>0&&(i.skeletons=g),x.length>0&&(i.animations=x),M.length>0&&(i.nodes=M)}return i.object=s,i;function a(c){let h=[];for(let f in c){let d=c[f];delete d.metadata,h.push(d)}return h}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Te.DEFAULT_UP=new G(0,1,0);Te.DEFAULT_MATRIX_AUTO_UPDATE=!0;Te.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;pn=class extends Te{constructor(){super(),this.isGroup=!0,this.type="Group"}},Rm={type:"move"},Ys=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,o=null,a=null,c=this._targetRay,h=this._grip,f=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(f&&t.hand){a=!0;for(let S of t.hand.values()){let y=e.getJointPose(S,i),v=this._getHandJoint(f,S);y!==null&&(v.matrix.fromArray(y.transform.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=y.radius),v.visible=y!==null}let d=f.joints["index-finger-tip"],m=f.joints["thumb-tip"],g=d.position.distanceTo(m.position),x=.02,M=.005;f.inputState.pinching&&g>x+M?(f.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!f.inputState.pinching&&g<=x-M&&(f.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else h!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,i),o!==null&&(h.matrix.fromArray(o.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,o.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(o.linearVelocity)):h.hasLinearVelocity=!1,o.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(o.angularVelocity)):h.hasAngularVelocity=!1,h.eventsEnabled&&h.dispatchEvent({type:"gripUpdated",data:t,target:this})));c!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&o!==null&&(s=o),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,this.dispatchEvent(Rm)))}return c!==null&&(c.visible=s!==null),h!==null&&(h.visible=o!==null),f!==null&&(f.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new pn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},sd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ri={h:0,s:0,l:0},Oo={h:0,s:0,l:0};Xt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ue){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,se.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=se.workingColorSpace){return this.r=t,this.g=e,this.b=i,se.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=se.workingColorSpace){if(t=ah(t,1),e=re(e,0,1),i=re(i,0,1),e===0)this.r=this.g=this.b=i;else{let o=i<=.5?i*(1+e):i+e-i*e,a=2*i-o;this.r=tc(a,o,t+1/3),this.g=tc(a,o,t),this.b=tc(a,o,t-1/3)}return se.colorSpaceToWorking(this,s),this}setStyle(t,e=Ue){function i(o){o!==void 0&&parseFloat(o)<1&&Bt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let o,a=s[1],c=s[2];switch(a){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return i(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return i(o[4]),this.setRGB(Math.min(100,parseFloat(o[1]))/100,Math.min(100,parseFloat(o[2]))/100,Math.min(100,parseFloat(o[3]))/100,e);break;case"hsl":case"hsla":if(o=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return i(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:Bt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let o=s[1],a=o.length;if(a===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(o,16),e);Bt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ue){let i=sd[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Bt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ui(t.r),this.g=ui(t.g),this.b=ui(t.b),this}copyLinearToSRGB(t){return this.r=ks(t.r),this.g=ks(t.g),this.b=ks(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ue){return se.workingToColorSpace(Qe.copy(this),t),Math.round(re(Qe.r*255,0,255))*65536+Math.round(re(Qe.g*255,0,255))*256+Math.round(re(Qe.b*255,0,255))}getHexString(t=Ue){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=se.workingColorSpace){se.workingToColorSpace(Qe.copy(this),e);let i=Qe.r,s=Qe.g,o=Qe.b,a=Math.max(i,s,o),c=Math.min(i,s,o),h,f,d=(c+a)/2;if(c===a)h=0,f=0;else{let m=a-c;switch(f=d<=.5?m/(a+c):m/(2-a-c),a){case i:h=(s-o)/m+(s<o?6:0);break;case s:h=(o-i)/m+2;break;case o:h=(i-s)/m+4;break}h/=6}return t.h=h,t.s=f,t.l=d,t}getRGB(t,e=se.workingColorSpace){return se.workingToColorSpace(Qe.copy(this),e),t.r=Qe.r,t.g=Qe.g,t.b=Qe.b,t}getStyle(t=Ue){se.workingToColorSpace(Qe.copy(this),t);let e=Qe.r,i=Qe.g,s=Qe.b;return t!==Ue?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Ri),this.setHSL(Ri.h+t,Ri.s+e,Ri.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ri),t.getHSL(Oo);let i=Pr(Ri.h,Oo.h,e),s=Pr(Ri.s,Oo.s,e),o=Pr(Ri.l,Oo.l,e);return this.setHSL(i,s,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,o=t.elements;return this.r=o[0]*e+o[3]*i+o[6]*s,this.g=o[1]*e+o[4]*i+o[7]*s,this.b=o[2]*e+o[5]*i+o[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Qe=new Xt;Xt.NAMES=sd;Dr=class extends Te{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new di,this.environmentIntensity=1,this.environmentRotation=new di,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},kn=new G,oi=new G,ec=new G,ai=new G,Ps=new G,Is=new G,Vu=new G,nc=new G,ic=new G,sc=new G,rc=new _e,oc=new _e,ac=new _e,Fi=class n{constructor(t=new G,e=new G,i=new G){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),kn.subVectors(t,e),s.cross(kn);let o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(t,e,i,s,o){kn.subVectors(s,e),oi.subVectors(i,e),ec.subVectors(t,e);let a=kn.dot(kn),c=kn.dot(oi),h=kn.dot(ec),f=oi.dot(oi),d=oi.dot(ec),m=a*f-c*c;if(m===0)return o.set(0,0,0),null;let g=1/m,x=(f*h-c*d)*g,M=(a*d-c*h)*g;return o.set(1-x-M,M,x)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,ai)===null?!1:ai.x>=0&&ai.y>=0&&ai.x+ai.y<=1}static getInterpolation(t,e,i,s,o,a,c,h){return this.getBarycoord(t,e,i,s,ai)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(o,ai.x),h.addScaledVector(a,ai.y),h.addScaledVector(c,ai.z),h)}static getInterpolatedAttribute(t,e,i,s,o,a){return rc.setScalar(0),oc.setScalar(0),ac.setScalar(0),rc.fromBufferAttribute(t,e),oc.fromBufferAttribute(t,i),ac.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(rc,o.x),a.addScaledVector(oc,o.y),a.addScaledVector(ac,o.z),a}static isFrontFacing(t,e,i,s){return kn.subVectors(i,e),oi.subVectors(t,e),kn.cross(oi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return kn.subVectors(this.c,this.b),oi.subVectors(this.a,this.b),kn.cross(oi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,o){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,o)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,o=this.c,a,c;Ps.subVectors(s,i),Is.subVectors(o,i),nc.subVectors(t,i);let h=Ps.dot(nc),f=Is.dot(nc);if(h<=0&&f<=0)return e.copy(i);ic.subVectors(t,s);let d=Ps.dot(ic),m=Is.dot(ic);if(d>=0&&m<=d)return e.copy(s);let g=h*m-d*f;if(g<=0&&h>=0&&d<=0&&h-d>0)return a=h/(h-d),e.copy(i).addScaledVector(Ps,a);sc.subVectors(t,o);let x=Ps.dot(sc),M=Is.dot(sc);if(M>=0&&x<=M)return e.copy(o);let S=x*f-h*M;if(S<=0&&f>=0&&M<=0)return c=f/(f-M),e.copy(i).addScaledVector(Is,c);let y=d*M-x*m;if(y<=0&&m-d>=0&&x-M>=0)return Vu.subVectors(o,s),c=(m-d)/(m-d+(x-M)),e.copy(s).addScaledVector(Vu,c);let v=1/(y+S+g);return a=S*v,c=g*v,e.copy(i).addScaledVector(Ps,a).addScaledVector(Is,c)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},on=class{constructor(t=new G(1/0,1/0,1/0),e=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(zn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(zn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=zn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let o=i.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,c=o.count;a<c;a++)t.isMesh===!0?t.getVertexPosition(a,zn):zn.fromBufferAttribute(o,a),zn.applyMatrix4(t.matrixWorld),this.expandByPoint(zn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Fo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Fo.copy(i.boundingBox)),Fo.applyMatrix4(t.matrixWorld),this.union(Fo)}let s=t.children;for(let o=0,a=s.length;o<a;o++)this.expandByObject(s[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,zn),zn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(yr),Uo.subVectors(this.max,yr),Rs.subVectors(t.a,yr),Ls.subVectors(t.b,yr),Ns.subVectors(t.c,yr),Li.subVectors(Ls,Rs),Ni.subVectors(Ns,Ls),Ki.subVectors(Rs,Ns);let e=[0,-Li.z,Li.y,0,-Ni.z,Ni.y,0,-Ki.z,Ki.y,Li.z,0,-Li.x,Ni.z,0,-Ni.x,Ki.z,0,-Ki.x,-Li.y,Li.x,0,-Ni.y,Ni.x,0,-Ki.y,Ki.x,0];return!lc(e,Rs,Ls,Ns,Uo)||(e=[1,0,0,0,1,0,0,0,1],!lc(e,Rs,Ls,Ns,Uo))?!1:(Bo.crossVectors(Li,Ni),e=[Bo.x,Bo.y,Bo.z],lc(e,Rs,Ls,Ns,Uo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,zn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(zn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(li),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},li=[new G,new G,new G,new G,new G,new G,new G,new G],zn=new G,Fo=new on,Rs=new G,Ls=new G,Ns=new G,Li=new G,Ni=new G,Ki=new G,yr=new G,Uo=new G,Bo=new G,$i=new G;Oe=new G,ko=new Ht,Lm=0,ke=class extends Hn{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Lm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=rh,this.updateRanges=[],this.gpuType=An,this.version=0,this._normalizationScale=t!==void 0?vl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)ko.fromBufferAttribute(this,e),ko.applyMatrix3(t),this.setXY(e,ko.x,ko.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix3(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix4(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Oe.fromBufferAttribute(this,e),Oe.applyNormalMatrix(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Oe.fromBufferAttribute(this,e),Oe.transformDirection(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,o){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),o=this._normalize(o)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):ch(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):hh(t,this.array)}},Or=class extends ke{constructor(t,e,i){super(new Uint16Array(t),e,i)}},Fr=class extends ke{constructor(t,e,i){super(new Uint32Array(t),e,i)}},Ze=class extends ke{constructor(t,e,i){super(new Float32Array(t),e,i)}},Nm=new on,vr=new G,cc=new G,mn=class{constructor(t=new G,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Nm.setFromPoints(t).getCenter(i);let s=0;for(let o=0,a=t.length;o<a;o++)s=Math.max(s,i.distanceToSquared(t[o]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;vr.subVectors(t,this.center);let e=vr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(vr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(cc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(vr.copy(t.center).add(cc)),this.expandByPoint(vr.copy(t.center).sub(cc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Dm=0,Cn=new te,hc=new Te,Ds=new G,bn=new on,Mr=new on,Xe=new G,Ye=class n extends Hn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Dm++}),this.uuid=Qn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(rm(t)?Fr:Or)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let o=new jt().getNormalMatrix(t);i.applyNormalMatrix(o),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Cn.makeRotationFromQuaternion(t),this.applyMatrix4(Cn),this}rotateX(t){return Cn.makeRotationX(t),this.applyMatrix4(Cn),this}rotateY(t){return Cn.makeRotationY(t),this.applyMatrix4(Cn),this}rotateZ(t){return Cn.makeRotationZ(t),this.applyMatrix4(Cn),this}translate(t,e,i){return Cn.makeTranslation(t,e,i),this.applyMatrix4(Cn),this}scale(t,e,i){return Cn.makeScale(t,e,i),this.applyMatrix4(Cn),this}lookAt(t){return hc.lookAt(t),hc.updateMatrix(),this.applyMatrix4(hc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ds).negate(),this.translate(Ds.x,Ds.y,Ds.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,o=t.length;s<o;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ze(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let o=t[s];e.setXYZ(s,o.x,o.y,o.z||0)}t.length>e.count&&Bt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new on);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Zt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let o=e[i];bn.setFromBufferAttribute(o),this.morphTargetsRelative?(Xe.addVectors(this.boundingBox.min,bn.min),this.boundingBox.expandByPoint(Xe),Xe.addVectors(this.boundingBox.max,bn.max),this.boundingBox.expandByPoint(Xe)):(this.boundingBox.expandByPoint(bn.min),this.boundingBox.expandByPoint(bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Zt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new mn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Zt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(t){let i=this.boundingSphere.center;if(bn.setFromBufferAttribute(t),e)for(let o=0,a=e.length;o<a;o++){let c=e[o];Mr.setFromBufferAttribute(c),this.morphTargetsRelative?(Xe.addVectors(bn.min,Mr.min),bn.expandByPoint(Xe),Xe.addVectors(bn.max,Mr.max),bn.expandByPoint(Xe)):(bn.expandByPoint(Mr.min),bn.expandByPoint(Mr.max))}bn.getCenter(i);let s=0;for(let o=0,a=t.count;o<a;o++)Xe.fromBufferAttribute(t,o),s=Math.max(s,i.distanceToSquared(Xe));if(e)for(let o=0,a=e.length;o<a;o++){let c=e[o],h=this.morphTargetsRelative;for(let f=0,d=c.count;f<d;f++)Xe.fromBufferAttribute(c,f),h&&(Ds.fromBufferAttribute(t,f),Xe.add(Ds)),s=Math.max(s,i.distanceToSquared(Xe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Zt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Zt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,o=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new ke(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let c=[],h=[],f=new Uint8Array(i.count);for(let X=0;X<i.count;X++)c[X]=new G,h[X]=new G;let d=new G,m=new G,g=new G,x=new Ht,M=new Ht,S=new Ht,y=new G,v=new G;function w(X,z,V){f[X]=f[z]=f[V]=1,d.fromBufferAttribute(i,X),m.fromBufferAttribute(i,z),g.fromBufferAttribute(i,V),x.fromBufferAttribute(o,X),M.fromBufferAttribute(o,z),S.fromBufferAttribute(o,V),m.sub(d),g.sub(d),M.sub(x),S.sub(x);let K=1/(M.x*S.y-S.x*M.y);isFinite(K)&&(y.copy(m).multiplyScalar(S.y).addScaledVector(g,-M.y).multiplyScalar(K),v.copy(g).multiplyScalar(M.x).addScaledVector(m,-S.x).multiplyScalar(K),c[X].add(y),c[z].add(y),c[V].add(y),h[X].add(v),h[z].add(v),h[V].add(v))}let P=this.groups;P.length===0&&(P=[{start:0,count:t.count}]);for(let X=0,z=P.length;X<z;++X){let V=P[X],K=V.start,et=V.count;for(let k=K,tt=K+et;k<tt;k+=3)w(t.getX(k+0),t.getX(k+1),t.getX(k+2))}let E=new G,L=new G,N=new G,b=new G;function R(X){N.fromBufferAttribute(s,X),b.copy(N);let z=c[X];E.copy(z),E.sub(N.multiplyScalar(N.dot(z))).normalize(),L.crossVectors(b,z);let K=L.dot(h[X])<0?-1:1;a.setXYZW(X,E.x,E.y,E.z,K)}for(let X=0,z=i.count;X<z;++X)f[X]&&R(X);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new ke(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let g=0,x=i.count;g<x;g++)i.setXYZ(g,0,0,0);let s=new G,o=new G,a=new G,c=new G,h=new G,f=new G,d=new G,m=new G;if(t)for(let g=0,x=t.count;g<x;g+=3){let M=t.getX(g+0),S=t.getX(g+1),y=t.getX(g+2);s.fromBufferAttribute(e,M),o.fromBufferAttribute(e,S),a.fromBufferAttribute(e,y),d.subVectors(a,o),m.subVectors(s,o),d.cross(m),c.fromBufferAttribute(i,M),h.fromBufferAttribute(i,S),f.fromBufferAttribute(i,y),c.add(d),h.add(d),f.add(d),i.setXYZ(M,c.x,c.y,c.z),i.setXYZ(S,h.x,h.y,h.z),i.setXYZ(y,f.x,f.y,f.z)}else for(let g=0,x=e.count;g<x;g+=3)s.fromBufferAttribute(e,g+0),o.fromBufferAttribute(e,g+1),a.fromBufferAttribute(e,g+2),d.subVectors(a,o),m.subVectors(s,o),d.cross(m),i.setXYZ(g+0,d.x,d.y,d.z),i.setXYZ(g+1,d.x,d.y,d.z),i.setXYZ(g+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Xe.fromBufferAttribute(t,e),Xe.normalize(),t.setXYZ(e,Xe.x,Xe.y,Xe.z)}toNonIndexed(){function t(c,h){let f=c.array,d=c.itemSize,m=c.normalized,g=new f.constructor(h.length*d),x=0,M=0;for(let S=0,y=h.length;S<y;S++){c.isInterleavedBufferAttribute?x=h[S]*c.data.stride+c.offset:x=h[S]*d;for(let v=0;v<d;v++)g[M++]=f[x++]}return new ke(g,d,m)}if(this.index===null)return Bt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let c in s){let h=s[c],f=t(h,i);e.setAttribute(c,f)}let o=this.morphAttributes;for(let c in o){let h=[],f=o[c];for(let d=0,m=f.length;d<m;d++){let g=f[d],x=t(g,i);h.push(x)}e.morphAttributes[c]=h}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];e.addGroup(f.start,f.count,f.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let h=this.parameters;for(let f in h)h[f]!==void 0&&(t[f]=h[f]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let h in i){let f=i[h];t.data.attributes[h]=f.toJSON(t.data)}let s={},o=!1;for(let h in this.morphAttributes){let f=this.morphAttributes[h],d=[];for(let m=0,g=f.length;m<g;m++){let x=f[m];d.push(x.toJSON(t.data))}d.length>0&&(s[h]=d,o=!0)}o&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let c=this.boundingSphere;return c!==null&&(t.data.boundingSphere=c.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let f in s){let d=s[f];this.setAttribute(f,d.clone(e))}let o=t.morphAttributes;for(let f in o){let d=[],m=o[f];for(let g=0,x=m.length;g<x;g++)d.push(m[g].clone(e));this.morphAttributes[f]=d}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let f=0,d=a.length;f<d;f++){let m=a[f];this.addGroup(m.start,m.count,m.materialIndex)}let c=t.boundingBox;c!==null&&(this.boundingBox=c.clone());let h=t.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},qs=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=rh,this.updateRanges=[],this.version=0,this.uuid=Qn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,o=this.stride;s<o;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Xu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Xu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};sn=new G,Zs=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s,this._normalizationScale=t!==void 0?vl(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)sn.fromBufferAttribute(this,e),sn.applyMatrix4(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)sn.fromBufferAttribute(this,e),sn.applyNormalMatrix(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)sn.fromBufferAttribute(this,e),sn.transformDirection(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,o){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),o=this._normalize(o)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=o,this}clone(t){if(t===void 0){Rr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return new ke(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Rr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):ch(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):hh(t,this.data.array)}},uc=new G,Om=new G,Fm=new jt,Tn=class{constructor(t=new G(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=uc.subVectors(i,e).cross(Om.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(uc),o=this.normal.dot(s);if(o===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/o;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Fm.getNormalMatrix(t),s=this.coplanarPoint(uc).applyMatrix4(t),o=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Um=0,gn=class extends Hn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Um++}),this.uuid=Qn(),this.name="",this.type="Material",this.blending=rr,this.side=$n,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Bc,this.blendDst=kc,this.blendEquation=fs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xt(0,0,0),this.blendAlpha=0,this.depthFunc=zs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Zf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=aa,this.stencilZFail=aa,this.stencilZPass=aa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Bt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Bt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(o=>o.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(o){let a=[];for(let c in o){let h=o[c];delete h.metadata,a.push(h)}return a}if(e){let o=s(t.textures),a=s(t.images);o.length>0&&(i.textures=o),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Xt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Tn().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ht().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ht().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let o=0;o!==s;++o)i[o]=e[o].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},ci=new G,fc=new G,zo=new G,Ho=new G,pi=class{constructor(t=new G,e=new G(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ci)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ci.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ci.copy(this.origin).addScaledVector(this.direction,e),ci.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){fc.copy(t).add(e).multiplyScalar(.5),zo.copy(e).sub(t).normalize(),Ho.copy(this.origin).sub(fc);let o=t.distanceTo(e)*.5,a=-this.direction.dot(zo),c=Ho.dot(this.direction),h=-Ho.dot(zo),f=Ho.lengthSq(),d=Math.abs(1-a*a),m,g,x,M;if(d>0)if(m=a*h-c,g=a*c-h,M=o*d,m>=0)if(g>=-M)if(g<=M){let S=1/d;m*=S,g*=S,x=m*(m+a*g+2*c)+g*(a*m+g+2*h)+f}else g=o,m=Math.max(0,-(a*g+c)),x=-m*m+g*(g+2*h)+f;else g=-o,m=Math.max(0,-(a*g+c)),x=-m*m+g*(g+2*h)+f;else g<=-M?(m=Math.max(0,-(-a*o+c)),g=m>0?-o:Math.min(Math.max(-o,-h),o),x=-m*m+g*(g+2*h)+f):g<=M?(m=0,g=Math.min(Math.max(-o,-h),o),x=g*(g+2*h)+f):(m=Math.max(0,-(a*o+c)),g=m>0?o:Math.min(Math.max(-o,-h),o),x=-m*m+g*(g+2*h)+f);else g=a>0?-o:o,m=Math.max(0,-(a*g+c)),x=-m*m+g*(g+2*h)+f;return i&&i.copy(this.origin).addScaledVector(this.direction,m),s&&s.copy(fc).addScaledVector(zo,g),x}intersectSphere(t,e){if(t.radius<0)return null;ci.subVectors(t.center,this.origin);let i=ci.dot(this.direction),s=ci.dot(ci)-i*i,o=t.radius*t.radius;if(s>o)return null;let a=Math.sqrt(o-s),c=i-a,h=i+a;return h<0?null:c<0?this.at(h,e):this.at(c,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,o,a,c,h,f=1/this.direction.x,d=1/this.direction.y,m=1/this.direction.z,g=this.origin;return f>=0?(i=(t.min.x-g.x)*f,s=(t.max.x-g.x)*f):(i=(t.max.x-g.x)*f,s=(t.min.x-g.x)*f),d>=0?(o=(t.min.y-g.y)*d,a=(t.max.y-g.y)*d):(o=(t.max.y-g.y)*d,a=(t.min.y-g.y)*d),i>a||o>s||((o>i||isNaN(i))&&(i=o),(a<s||isNaN(s))&&(s=a),m>=0?(c=(t.min.z-g.z)*m,h=(t.max.z-g.z)*m):(c=(t.max.z-g.z)*m,h=(t.min.z-g.z)*m),i>h||c>s)||((c>i||i!==i)&&(i=c),(h<s||s!==s)&&(s=h),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,ci)!==null}intersectTriangle(t,e,i,s,o){let a=this.origin,c=this.direction,h=c.x,f=c.y,d=c.z,m=t.x-a.x,g=t.y-a.y,x=t.z-a.z,M=e.x-a.x,S=e.y-a.y,y=e.z-a.z,v=i.x-a.x,w=i.y-a.y,P=i.z-a.z,E=Math.abs(h),L=Math.abs(f),N=Math.abs(d),b,R,X,z,V,K,et,k,tt,at,$,mt;if(E>=L&&E>=N?(X=h,K=m,tt=M,mt=v,h>=0?(b=f,R=d,z=g,V=x,et=S,k=y,at=w,$=P):(b=d,R=f,z=x,V=g,et=y,k=S,at=P,$=w)):L>=N?(X=f,K=g,tt=S,mt=w,f>=0?(b=d,R=h,z=x,V=m,et=y,k=M,at=P,$=v):(b=h,R=d,z=m,V=x,et=M,k=y,at=v,$=P)):(X=d,K=x,tt=y,mt=P,d>=0?(b=h,R=f,z=m,V=g,et=M,k=S,at=v,$=w):(b=f,R=h,z=g,V=m,et=S,k=M,at=w,$=v)),X===0)return null;let Q=b/X,ct=R/X,dt=1/X,Ot=z-Q*K,Jt=V-ct*K,nt=et-Q*tt,wt=k-ct*tt,Lt=at-Q*mt,Gt=$-ct*mt,Ct=Lt*wt-Gt*nt,Qt=Ot*Gt-Jt*Lt,we=nt*Jt-wt*Ot;if(s){if(Ct<0||Qt<0||we<0)return null}else if((Ct<0||Qt<0||we<0)&&(Ct>0||Qt>0||we>0))return null;let kt=Ct+Qt+we;if(kt===0)return null;let ue=dt*(Ct*K+Qt*tt+we*mt);return(kt>0?ue<0:ue>0)?null:this.at(ue/kt,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Rn=class extends gn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new di,this.combine=zc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Wu=new te,ji=new pi,Go=new mn,Yu=new G,Vo=new G,Xo=new G,Wo=new G,dc=new G,Yo=new G,qu=new G,qo=new G,qe=class extends Te{constructor(t=new Ye,e=new Rn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,a=s.length;o<a;o++){let c=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=o}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,o=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let c=this.morphTargetInfluences;if(o&&c){Yo.set(0,0,0);for(let h=0,f=o.length;h<f;h++){let d=c[h],m=o[h];d!==0&&(dc.fromBufferAttribute(m,t),a?Yo.addScaledVector(dc,d):Yo.addScaledVector(dc.sub(e),d))}e.add(Yo)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Go.copy(i.boundingSphere),Go.applyMatrix4(o),ji.copy(t.ray).recast(t.near),!(Go.containsPoint(ji.origin)===!1&&(ji.intersectSphere(Go,Yu)===null||ji.origin.distanceToSquared(Yu)>(t.far-t.near)**2))&&(Wu.copy(o).invert(),ji.copy(t.ray).applyMatrix4(Wu),!(i.boundingBox!==null&&ji.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,ji)))}_computeIntersections(t,e,i){let s,o=this.geometry,a=this.material,c=o.index,h=o.attributes.position,f=o.attributes.uv,d=o.attributes.uv1,m=o.attributes.normal,g=o.groups,x=o.drawRange;if(c!==null)if(Array.isArray(a))for(let M=0,S=g.length;M<S;M++){let y=g[M],v=a[y.materialIndex],w=Math.max(y.start,x.start),P=Math.min(c.count,Math.min(y.start+y.count,x.start+x.count));for(let E=w,L=P;E<L;E+=3){let N=c.getX(E),b=c.getX(E+1),R=c.getX(E+2);s=Zo(this,v,t,i,f,d,m,N,b,R),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=y.materialIndex,e.push(s))}}else{let M=Math.max(0,x.start),S=Math.min(c.count,x.start+x.count);for(let y=M,v=S;y<v;y+=3){let w=c.getX(y),P=c.getX(y+1),E=c.getX(y+2);s=Zo(this,a,t,i,f,d,m,w,P,E),s&&(s.faceIndex=Math.floor(y/3),e.push(s))}}else if(h!==void 0)if(Array.isArray(a))for(let M=0,S=g.length;M<S;M++){let y=g[M],v=a[y.materialIndex],w=Math.max(y.start,x.start),P=Math.min(h.count,Math.min(y.start+y.count,x.start+x.count));for(let E=w,L=P;E<L;E+=3){let N=E,b=E+1,R=E+2;s=Zo(this,v,t,i,f,d,m,N,b,R),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=y.materialIndex,e.push(s))}}else{let M=Math.max(0,x.start),S=Math.min(h.count,x.start+x.count);for(let y=M,v=S;y<v;y+=3){let w=y,P=y+1,E=y+2;s=Zo(this,a,t,i,f,d,m,w,P,E),s&&(s.faceIndex=Math.floor(y/3),e.push(s))}}}};Sr=new _e,Zu=new _e,Ju=new _e,km=new _e,Ku=new te,Jo=new G,pc=new mn,$u=new te,mc=new pi,Ur=class extends qe{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=yc,this.bindMatrix=new te,this.bindMatrixInverse=new te,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new on),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,Jo),this.boundingBox.expandByPoint(Jo)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new mn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,Jo),this.boundingSphere.expandByPoint(Jo)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),pc.copy(this.boundingSphere),pc.applyMatrix4(s),t.ray.intersectsSphere(pc)!==!1&&($u.copy(s).invert(),mc.copy(t.ray).applyMatrix4($u),!(this.boundingBox!==null&&mc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,mc)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new _e,e=this.geometry.attributes.skinWeight;for(let i=0,s=e.count;i<s;i++){t.fromBufferAttribute(e,i);let o=1/t.manhattanLength();o!==1/0?t.multiplyScalar(o):t.set(1,0,0,0),e.setXYZW(i,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===yc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Xf?this.bindMatrixInverse.copy(this.bindMatrix).invert():Bt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let i=this.skeleton,s=this.geometry;Zu.fromBufferAttribute(s.attributes.skinIndex,t),Ju.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(Sr.copy(e),e.set(0,0,0,0)):(Sr.set(e.x,e.y,e.z,1),e.set(0,0,0)),Sr.applyMatrix4(this.bindMatrix);for(let o=0;o<4;o++){let a=Ju.getComponent(o);if(a!==0){let c=Zu.getComponent(o);Ku.multiplyMatrices(i.bones[c].matrixWorld,i.boneInverses[c]),e.addScaledVector(km.copy(Sr).applyMatrix4(Ku),a)}}return e.isVector4&&(e.w=Sr.w),e.applyMatrix4(this.bindMatrixInverse)}},Js=class extends Te{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ks=class extends We{constructor(t=null,e=1,i=1,s,o,a,c,h,f=Ie,d=Ie,m,g){super(null,a,c,h,f,d,s,o,m,g),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ju=new te,zm=new te,Br=class n{constructor(t=[],e=[]){this.uuid=Qn(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){Bt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new te)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let i=new te;this.bones[t]&&i.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&i.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let t=this.bones,e=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let o=0,a=t.length;o<a;o++){let c=t[o]?t[o].matrixWorld:zm;ju.multiplyMatrices(c,e[o]),ju.toArray(i,o*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let i=new Ks(e,t,t,Dn,An);return i.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=i,this}getBoneByName(t){for(let e=0,i=this.bones.length;e<i;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let i=0,s=t.bones.length;i<s;i++){let o=t.bones[i],a=e[o];a===void 0&&(Bt("Skeleton: No bone found with UUID:",o),a=new Js),this.bones.push(a),this.boneInverses.push(new te().fromArray(t.boneInverses[i]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,i=this.boneInverses;for(let s=0,o=e.length;s<o;s++){let a=e[s];t.bones.push(a.uuid);let c=i[s];t.boneInverses.push(c.toArray())}return t}},mi=class extends ke{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Os=new te,Qu=new te,Ko=[],tf=new on,Hm=new te,br=new qe,Tr=new mn,kr=class extends qe{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new mi(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Hm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new on),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Os),tf.copy(t.boundingBox).applyMatrix4(Os),this.boundingBox.union(tf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new mn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Os),Tr.copy(t.boundingSphere).applyMatrix4(Os),this.boundingSphere.union(Tr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,o=i.length+1,a=t*o+1;for(let c=0;c<i.length;c++)i[c]=s[a+c]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(br.geometry=this.geometry,br.material=this.material,br.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Tr.copy(this.boundingSphere),Tr.applyMatrix4(i),t.ray.intersectsSphere(Tr)!==!1))for(let o=0;o<s;o++){this.getMatrixAt(o,Os),Qu.multiplyMatrices(i,Os),br.matrixWorld=Qu,br.raycast(t,Ko);for(let a=0,c=Ko.length;a<c;a++){let h=Ko[a];h.instanceId=o,h.object=this,e.push(h)}Ko.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new mi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ks(new Float32Array(s*this.count),s,this.count,ka,An));let o=this.morphTexture.source.data.data,a=0;for(let f=0;f<i.length;f++)a+=i[f];let c=this.geometry.morphTargetsRelative?1:1-a,h=s*t;return o[h]=c,o.set(i,h+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Qi=new mn,Gm=new Ht(.5,.5),$o=new G,Bi=class{constructor(t=new Tn,e=new Tn,i=new Tn,s=new Tn,o=new Tn,a=new Tn){this.planes=[t,e,i,s,o,a]}set(t,e,i,s,o,a){let c=this.planes;return c[0].copy(t),c[1].copy(e),c[2].copy(i),c[3].copy(s),c[4].copy(o),c[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=In,i=!1){let s=this.planes,o=t.elements,a=o[0],c=o[1],h=o[2],f=o[3],d=o[4],m=o[5],g=o[6],x=o[7],M=o[8],S=o[9],y=o[10],v=o[11],w=o[12],P=o[13],E=o[14],L=o[15];if(s[0].setComponents(f-a,x-d,v-M,L-w).normalize(),s[1].setComponents(f+a,x+d,v+M,L+w).normalize(),s[2].setComponents(f+c,x+m,v+S,L+P).normalize(),s[3].setComponents(f-c,x-m,v-S,L-P).normalize(),i)s[4].setComponents(h,g,y,E).normalize(),s[5].setComponents(f-h,x-g,v-y,L-E).normalize();else if(s[4].setComponents(f-h,x-g,v-y,L-E).normalize(),e===In)s[5].setComponents(f+h,x+g,v+y,L+E).normalize();else if(e===Gs)s[5].setComponents(h,g,y,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Qi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Qi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Qi)}intersectsSprite(t){Qi.center.set(0,0,0);let e=Gm.distanceTo(t.center);return Qi.radius=.7071067811865476+e,Qi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Qi)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if($o.x=s.normal.x>0?t.max.x:t.min.x,$o.y=s.normal.y>0?t.max.y:t.min.y,$o.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint($o)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ef=new te,xa=class n{constructor(){this.coordinateSystem=In,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let o=e[s];ef.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse),i[s]===void 0&&(i[s]=new Bi),i[s].setFromProjectionMatrix(ef,o.coordinateSystem,o.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Bi),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}},gi=class extends gn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Xt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},ya=new G,va=new G,nf=new te,Er=new pi,jo=new mn,gc=new G,sf=new G,ss=class extends Te{constructor(t=new Ye,e=new gi){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,o=e.count;s<o;s++)ya.fromBufferAttribute(e,s-1),va.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=ya.distanceTo(va);t.setAttribute("lineDistance",new Ze(i,1))}else Bt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,o=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),jo.copy(i.boundingSphere),jo.applyMatrix4(s),jo.radius+=o,t.ray.intersectsSphere(jo)===!1)return;nf.copy(s).invert(),Er.copy(t.ray).applyMatrix4(nf);let c=o/((this.scale.x+this.scale.y+this.scale.z)/3),h=c*c,f=this.isLineSegments?2:1,d=i.index,g=i.attributes.position;if(d!==null){let x=Math.max(0,a.start),M=Math.min(d.count,a.start+a.count);for(let S=x,y=M-1;S<y;S+=f){let v=d.getX(S),w=d.getX(S+1),P=Qo(this,t,Er,h,v,w,S);P&&e.push(P)}if(this.isLineLoop){let S=d.getX(M-1),y=d.getX(x),v=Qo(this,t,Er,h,S,y,M-1);v&&e.push(v)}}else{let x=Math.max(0,a.start),M=Math.min(g.count,a.start+a.count);for(let S=x,y=M-1;S<y;S+=f){let v=Qo(this,t,Er,h,S,S+1,S);v&&e.push(v)}if(this.isLineLoop){let S=Qo(this,t,Er,h,M-1,x,M-1);S&&e.push(S)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,a=s.length;o<a;o++){let c=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=o}}}}};rf=new G,of=new G,rs=class extends ss{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,o=e.count;s<o;s+=2)rf.fromBufferAttribute(e,s),of.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+rf.distanceTo(of);t.setAttribute("lineDistance",new Ze(i,1))}else Bt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},os=class extends ss{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},$s=class extends gn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Xt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},af=new te,Tc=new pi,ta=new mn,ea=new G,zr=class extends Te{constructor(t=new Ye,e=new $s){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,o=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ta.copy(i.boundingSphere),ta.applyMatrix4(s),ta.radius+=o,t.ray.intersectsSphere(ta)===!1)return;af.copy(s).invert(),Tc.copy(t.ray).applyMatrix4(af);let c=o/((this.scale.x+this.scale.y+this.scale.z)/3),h=c*c,f=i.index,m=i.attributes.position;if(f!==null){let g=Math.max(0,a.start),x=Math.min(f.count,a.start+a.count);for(let M=g,S=x;M<S;M++){let y=f.getX(M);ea.fromBufferAttribute(m,y),lf(ea,y,h,s,t,e,this)}}else{let g=Math.max(0,a.start),x=Math.min(m.count,a.start+a.count);for(let M=g,S=x;M<S;M++)ea.fromBufferAttribute(m,M),lf(ea,M,h,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,a=s.length;o<a;o++){let c=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=o}}}}};Hr=class extends We{constructor(t=[],e=ds,i,s,o,a,c,h,f,d){super(t,e,i,s,o,a,c,h,f,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},_i=class extends We{constructor(t,e,i=Gn,s,o,a,c=Ie,h=Ie,f,d=fi,m=1){if(d!==fi&&d!==Ti)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let g={width:t,height:e,depth:m};super(g,s,o,a,c,h,d,i,f),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ws(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Gr=class extends _i{constructor(t,e=Gn,i=ds,s,o,a=Ie,c=Ie,h,f=fi){let d={width:t,height:t,depth:1},m=[d,d,d,d,d,d];super(t,t,e,i,s,o,a,c,h,f),this.image=m,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Vr=class extends We{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},js=class n extends Ye{constructor(t=1,e=1,i=1,s=1,o=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:o,depthSegments:a};let c=this;s=Math.floor(s),o=Math.floor(o),a=Math.floor(a);let h=[],f=[],d=[],m=[],g=0,x=0;M("z","y","x",-1,-1,i,e,t,a,o,0),M("z","y","x",1,-1,i,e,-t,a,o,1),M("x","z","y",1,1,t,i,e,s,a,2),M("x","z","y",1,-1,t,i,-e,s,a,3),M("x","y","z",1,-1,t,e,i,s,o,4),M("x","y","z",-1,-1,t,e,-i,s,o,5),this.setIndex(h),this.setAttribute("position",new Ze(f,3)),this.setAttribute("normal",new Ze(d,3)),this.setAttribute("uv",new Ze(m,2));function M(S,y,v,w,P,E,L,N,b,R,X){let z=E/b,V=L/R,K=E/2,et=L/2,k=N/2,tt=b+1,at=R+1,$=0,mt=0,Q=new G;for(let ct=0;ct<at;ct++){let dt=ct*V-et;for(let Ot=0;Ot<tt;Ot++){let Jt=Ot*z-K;Q[S]=Jt*w,Q[y]=dt*P,Q[v]=k,f.push(Q.x,Q.y,Q.z),Q[S]=0,Q[y]=0,Q[v]=N>0?1:-1,d.push(Q.x,Q.y,Q.z),m.push(Ot/b),m.push(1-ct/R),$+=1}}for(let ct=0;ct<R;ct++)for(let dt=0;dt<b;dt++){let Ot=g+dt+tt*ct,Jt=g+dt+tt*(ct+1),nt=g+(dt+1)+tt*(ct+1),wt=g+(dt+1)+tt*ct;h.push(Ot,Jt,wt),h.push(Jt,nt,wt),mt+=6}c.addGroup(x,mt,X),x+=mt,g+=$}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};wc=class{static triangulate(t,e,i=2){return Vm(t,e,i)}},qr=class n{static area(t){let e=t.length,i=0;for(let s=e-1,o=0;o<e;s=o++)i+=t[s].x*t[o].y-t[o].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],o=[];hf(t),uf(i,t);let a=t.length;e.forEach(hf);for(let h=0;h<e.length;h++)s.push(a),a+=e[h].length,uf(i,e[h]);let c=wc.triangulate(i,s);for(let h=0;h<c.length;h+=3)o.push(c.slice(h,h+3));return o}};ls=class n extends Ye{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let o=t/2,a=e/2,c=Math.floor(i),h=Math.floor(s),f=c+1,d=h+1,m=t/c,g=e/h,x=[],M=[],S=[],y=[];for(let v=0;v<d;v++){let w=v*g-a;for(let P=0;P<f;P++){let E=P*m-o;M.push(E,-w,0),S.push(0,0,1),y.push(P/c),y.push(1-v/h)}}for(let v=0;v<h;v++)for(let w=0;w<c;w++){let P=w+f*v,E=w+f*(v+1),L=w+1+f*(v+1),N=w+1+f*v;x.push(P,E,N),x.push(E,L,N)}this.setIndex(x),this.setAttribute("position",new Ze(M,3)),this.setAttribute("normal",new Ze(S,3)),this.setAttribute("uv",new Ze(y,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};cd={clone:gs,merge:en},ag=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,lg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Zn=class extends gn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ag,this.fragmentShader=lg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=gs(t.uniforms),this.uniformsGroups=og(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Xt().setHex(s.value);break;case"v2":this.uniforms[i].value=new Ht().fromArray(s.value);break;case"v3":this.uniforms[i].value=new G().fromArray(s.value);break;case"v4":this.uniforms[i].value=new _e().fromArray(s.value);break;case"m3":this.uniforms[i].value=new jt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new te().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ma=class extends Zn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},xi=class extends gn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Xt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=yl,this.normalScale=new Ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new di,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},an=class extends xi{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ht(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return re(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Xt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Xt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Xt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return ts('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){ts('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}},Sa=class extends gn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Yf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ba=class extends gn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};Jn=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],o=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let c=i+2;;){if(s===void 0){if(t<o)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===c)break;if(o=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=o)){let c=e[1];t<c&&(i=2,o=c);for(let h=i-2;;){if(o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===h)break;if(s=o,o=e[--i-1],t>=o)break t}a=i,i=0;break e}break n}for(;i<a;){let c=i+a>>>1;t<e[c]?a=c:i=c+1}if(s=e[i],o=e[i-1],o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,o,s)}return this.interpolate_(i,o,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,o=t*s;for(let a=0;a!==s;++a)e[a]=i[o+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ta=class extends Jn{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Mc,endingEnd:Mc}}intervalChanged_(t,e,i){let s=this.parameterPositions,o=t-2,a=t+1,c=s[o],h=s[a];if(c===void 0)switch(this.getSettings_().endingStart){case Sc:o=t,c=2*e-i;break;case bc:o=s.length-2,c=e+s[o]-s[o+1];break;default:o=t,c=i}if(h===void 0)switch(this.getSettings_().endingEnd){case Sc:a=t,h=2*i-e;break;case bc:a=1,h=i+s[1]-s[0];break;default:a=t-1,h=e}let f=(i-e)*.5,d=this.valueSize;this._weightPrev=f/(e-c),this._weightNext=f/(h-i),this._offsetPrev=o*d,this._offsetNext=a*d}interpolate_(t,e,i,s){let o=this.resultBuffer,a=this.sampleValues,c=this.valueSize,h=t*c,f=h-c,d=this._offsetPrev,m=this._offsetNext,g=this._weightPrev,x=this._weightNext,M=(i-e)/(s-e),S=M*M,y=S*M,v=-g*y+2*g*S-g*M,w=(1+g)*y+(-1.5-2*g)*S+(-.5+g)*M+1,P=(-1-x)*y+(1.5+x)*S+.5*M,E=x*y-x*S;for(let L=0;L!==c;++L)o[L]=v*a[d+L]+w*a[f+L]+P*a[h+L]+E*a[m+L];return o}},Ea=class extends Jn{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let o=this.resultBuffer,a=this.sampleValues,c=this.valueSize,h=t*c,f=h-c,d=(i-e)/(s-e),m=1-d;for(let g=0;g!==c;++g)o[g]=a[f+g]*m+a[h+g]*d;return o}},Aa=class extends Jn{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},wa=class extends Jn{interpolate_(t,e,i,s){let o=this.resultBuffer,a=this.sampleValues,c=this.valueSize,h=t*c,f=h-c,d=this.inTangents,m=this.outTangents;if(!d||!m){let M=(i-e)/(s-e),S=1-M;for(let y=0;y!==c;++y)o[y]=a[f+y]*S+a[h+y]*M;return o}let g=c*2,x=t-1;for(let M=0;M!==c;++M){let S=a[f+M],y=a[h+M],v=x*g+M*2,w=m[v],P=m[v+1],E=t*g+M*2,L=d[E],N=d[E+1],b=fg(i,e,w,L,s);o[M]=hd(b,S,P,N,y)}return o}};_n=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Oi(e,this.TimeBufferType),this.values=Oi(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Oi(t.times,Array),values:Oi(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),wr(t.settings)&&(i.settings={inTangents:Oi(t.settings.inTangents,Array),outTangents:Oi(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Aa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ea(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ta(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new wa(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case es:e=this.InterpolantFactoryMethodDiscrete;break;case ns:e=this.InterpolantFactoryMethodLinear;break;case oa:e=this.InterpolantFactoryMethodSmooth;break;case vc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Bt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return es;case this.InterpolantFactoryMethodLinear:return ns;case this.InterpolantFactoryMethodSmooth:return oa;case this.InterpolantFactoryMethodBezier:return vc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;wr(this.settings)&&(pf(this.settings.inTangents,t),pf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;wr(this.settings)&&(mf(this.settings.inTangents,t),mf(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,o=0,a=s-1;for(;o!==s&&i[o]<t;)++o;for(;a!==-1&&i[a]>e;)--a;if(++a,o!==0||a!==s){o>=a&&(a=Math.max(a,1),o=a-1);let c=this.getValueSize();this.times=i.slice(o,a),this.values=this.values.slice(o*c,a*c)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Zt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,o=i.length;o===0&&(Zt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let c=0;c!==o;c++){let h=i[c];if(typeof h=="number"&&isNaN(h)){Zt("KeyframeTrack: Time is not a valid number.",this,c,h),t=!1;break}if(a!==null&&a>h){Zt("KeyframeTrack: Out of order keys.",this,c,h,a),t=!1;break}a=h}if(s!==void 0&&om(s))for(let c=0,h=s.length;c!==h;++c){let f=s[c];if(isNaN(f)){Zt("KeyframeTrack: Value is not a valid number.",this,c,f),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===oa,o=t.length-1,a=1;for(let c=1;c<o;++c){let h=!1,f=t[c],d=t[c+1];if(f!==d&&(c!==1||f!==t[0]))if(s)h=!0;else{let m=c*i,g=m-i,x=m+i;for(let M=0;M!==i;++M){let S=e[m+M];if(S!==e[g+M]||S!==e[x+M]){h=!0;break}}}if(h){if(c!==a){t[a]=t[c];let m=c*i,g=a*i;for(let x=0;x!==i;++x)e[g+x]=e[m+x]}++a}}if(o>0){t[a]=t[o];for(let c=o*i,h=a*i,f=0;f!==i;++f)e[h+f]=e[c+f];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,wr(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};_n.prototype.ValueTypeName="";_n.prototype.TimeBufferType=Float32Array;_n.prototype.ValueBufferType=Float32Array;_n.prototype.DefaultInterpolation=ns;yi=class extends _n{constructor(t,e,i){super(t,e,i)}};yi.prototype.ValueTypeName="bool";yi.prototype.ValueBufferType=Array;yi.prototype.DefaultInterpolation=es;yi.prototype.InterpolantFactoryMethodLinear=void 0;yi.prototype.InterpolantFactoryMethodSmooth=void 0;Zr=class extends _n{constructor(t,e,i,s){super(t,e,i,s)}};Zr.prototype.ValueTypeName="color";vi=class extends _n{constructor(t,e,i,s){super(t,e,i,s)}};vi.prototype.ValueTypeName="number";Ca=class extends Jn{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let o=this.resultBuffer,a=this.sampleValues,c=this.valueSize,h=(i-e)/(s-e),f=t*c;for(let d=f+c;f!==d;f+=4)tn.slerpFlat(o,0,a,f-c,a,f,h);return o}},Mi=class extends _n{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Ca(this.times,this.values,this.getValueSize(),t)}};Mi.prototype.ValueTypeName="quaternion";Mi.prototype.InterpolantFactoryMethodSmooth=void 0;Si=class extends _n{constructor(t,e,i){super(t,e,i)}};Si.prototype.ValueTypeName="string";Si.prototype.ValueBufferType=Array;Si.prototype.DefaultInterpolation=es;Si.prototype.InterpolantFactoryMethodLinear=void 0;Si.prototype.InterpolantFactoryMethodSmooth=void 0;ki=class extends _n{constructor(t,e,i,s){super(t,e,i,s)}};ki.prototype.ValueTypeName="vector";Jr=class{constructor(t="",e=-1,i=[],s=Wf){this.name=t,this.tracks=i,this.duration=e,this.blendMode=s,this.uuid=Qn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(t){let e=[],i=t.tracks,s=1/(t.fps||1);for(let a=0,c=i.length;a!==c;++a)e.push(pg(i[a]).scale(s));let o=new this(t.name,t.duration,e,t.blendMode);return o.uuid=t.uuid,o.userData=JSON.parse(t.userData||"{}"),o}static toJSON(t){let e=[],i=t.tracks,s={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode,userData:JSON.stringify(t.userData)};for(let o=0,a=i.length;o!==a;++o)e.push(_n.toJSON(i[o]));return s}static CreateFromMorphTargetSequence(t,e,i,s){let o=e.length,a=[];for(let c=0;c<o;c++){let h=[],f=[];h.push((c+o-1)%o,c,(c+1)%o),f.push(0,1,0);let d=cg(h);h=df(h,1,d),f=df(f,1,d),!s&&h[0]===0&&(h.push(o),f.push(f[0])),a.push(new vi(".morphTargetInfluences["+e[c].name+"]",h,f).scale(1/i))}return new this(t,-1,a)}static findByName(t,e){let i=t;if(!Array.isArray(t)){let s=t;i=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<i.length;s++)if(i[s].name===e)return i[s];return null}static CreateClipsFromMorphTargetSequences(t,e,i){let s={},o=/^([\w-]*?)([\d]+)$/;for(let c=0,h=t.length;c<h;c++){let f=t[c],d=f.name.match(o);if(d&&d.length>1){let m=d[1],g=s[m];g||(s[m]=g=[]),g.push(f)}}let a=[];for(let c in s)a.push(this.CreateFromMorphTargetSequence(c,s[c],e,i));return a}resetDuration(){let t=this.tracks,e=0;for(let i=0,s=t.length;i!==s;++i){let o=this.tracks[i];e=Math.max(e,o.times[o.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){let t=[];for(let i=0;i<this.tracks.length;i++)t.push(this.tracks[i].clone());let e=new this.constructor(this.name,this.duration,t,this.blendMode);return e.userData=JSON.parse(JSON.stringify(this.userData)),e}toJSON(){return this.constructor.toJSON(this)}};qn={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(gf(n)||(this.files[n]=t))},get:function(n){if(this.enabled!==!1&&!gf(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};Pa=class{constructor(t,e,i){let s=this,o=!1,a=0,c=0,h,f=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(d){c++,o===!1&&s.onStart!==void 0&&s.onStart(d,a,c),o=!0},this.itemEnd=function(d){a++,s.onProgress!==void 0&&s.onProgress(d,a,c),a===c&&(o=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),h?h(d):d},this.setURLModifier=function(d){return h=d,this},this.addHandler=function(d,m){return f.push(d,m),this},this.removeHandler=function(d){let m=f.indexOf(d);return m!==-1&&f.splice(m,2),this},this.getHandler=function(d){for(let m=0,g=f.length;m<g;m+=2){let x=f[m],M=f[m+1];if(x.global&&(x.lastIndex=0),x.test(d))return M}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ud=new Pa,Kn=class{constructor(t){this.manager=t!==void 0?t:ud,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,o){i.load(t,s,e,o)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Kn.DEFAULT_MATERIAL_NAME="__DEFAULT";hi={},Cc=class extends Error{constructor(t,e){super(t),this.response=e}},tr=class extends Kn{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,i,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let o=qn.get(`file:${t}`);if(o!==void 0){this.manager.itemStart(t),setTimeout(()=>{e&&e(o),this.manager.itemEnd(t)},0);return}if(hi[t]!==void 0){hi[t].push({onLoad:e,onProgress:i,onError:s});return}hi[t]=[],hi[t].push({onLoad:e,onProgress:i,onError:s});let a=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),c=this.mimeType,h=this.responseType;fetch(a).then(f=>{if(f.status===200||f.status===0){if(f.status===0&&Bt("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||f.body===void 0||f.body.getReader===void 0)return f;let d=hi[t],m=f.body.getReader(),g=f.headers.get("X-File-Size")||f.headers.get("Content-Length"),x=g?parseInt(g):0,M=x!==0,S=0,y=new ReadableStream({start(v){w();function w(){m.read().then(({done:P,value:E})=>{if(P)v.close();else{S+=E.byteLength;let L=new ProgressEvent("progress",{lengthComputable:M,loaded:S,total:x});for(let N=0,b=d.length;N<b;N++){let R=d[N];R.onProgress&&R.onProgress(L)}v.enqueue(E),w()}},P=>{v.error(P)})}}});return new Response(y)}else throw new Cc(`fetch for "${f.url}" responded with ${f.status}: ${f.statusText}`,f)}).then(f=>{switch(h){case"arraybuffer":return f.arrayBuffer();case"blob":return f.blob();case"document":return f.text().then(d=>new DOMParser().parseFromString(d,c));case"json":return f.json();default:if(c==="")return f.text();{let m=/charset="?([^;"\s]*)"?/i.exec(c),g=m&&m[1]?m[1].toLowerCase():void 0,x=new TextDecoder(g);return f.arrayBuffer().then(M=>x.decode(M))}}}).then(f=>{qn.add(`file:${t}`,f);let d=hi[t];delete hi[t];for(let m=0,g=d.length;m<g;m++){let x=d[m];x.onLoad&&x.onLoad(f)}}).catch(f=>{let d=hi[t];if(d===void 0)throw this.manager.itemError(t),f;delete hi[t];for(let m=0,g=d.length;m<g;m++){let x=d[m];x.onError&&x.onError(f)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Fs=new WeakMap,Ia=class extends Kn{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let o=this,a=qn.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)o.manager.itemStart(t),setTimeout(function(){e&&e(a),o.manager.itemEnd(t)},0);else{let m=Fs.get(a);m===void 0&&(m=[],Fs.set(a,m)),m.push({onLoad:e,onError:s})}return a}let c=Vs("img");function h(){d(),e&&e(this);let m=Fs.get(this)||[];for(let g=0;g<m.length;g++){let x=m[g];x.onLoad&&x.onLoad(this)}Fs.delete(this),o.manager.itemEnd(t)}function f(m){d(),s&&s(m),qn.remove(`image:${t}`);let g=Fs.get(this)||[];for(let x=0;x<g.length;x++){let M=g[x];M.onError&&M.onError(m)}Fs.delete(this),o.manager.itemError(t),o.manager.itemEnd(t)}function d(){c.removeEventListener("load",h,!1),c.removeEventListener("error",f,!1)}return c.addEventListener("load",h,!1),c.addEventListener("error",f,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(c.crossOrigin=this.crossOrigin),qn.add(`image:${t}`,c),o.manager.itemStart(t),c.fetchPriority=this.priority,c.src=t,c}},Kr=class extends Kn{constructor(t){super(t)}load(t,e,i,s){let o=new We,a=new Ia(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(c){o.image=c,o.needsUpdate=!0,e!==void 0&&e(o)},i,s),o}},cs=class extends Te{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Xt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},$r=class extends cs{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Te.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Xt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},_c=new te,_f=new G,xf=new G,er=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ht(512,512),this.mapType=xn,this.map=null,this.mapPass=null,this.matrix=new te,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Bi,this._frameExtents=new Ht(1,1),this._viewportCount=1,this._viewports=[new _e(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;_f.setFromMatrixPosition(t.matrixWorld),e.position.copy(_f),xf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(xf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){_c.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(_c,t.coordinateSystem,t.reversedDepth);let o=this._frameExtents,a=s?s.z/o.x:1,c=s?s.w/o.y:1,h=s?s.x/o.x:0,f=s?s.y/o.y:0;t.coordinateSystem===Gs||t.reversedDepth?e.set(.5*a,0,0,.5*a+h,0,.5*c,0,.5*c+f,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+h,0,.5*c,0,.5*c+f,0,0,.5,.5,0,0,0,1),e.multiply(_c)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},sa=new G,ra=new tn,Yn=new G,jr=class extends Te{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new te,this.projectionMatrix=new te,this.projectionMatrixInverse=new te,this.coordinateSystem=In,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(sa,ra,Yn),Yn.x===1&&Yn.y===1&&Yn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(sa,ra,Yn.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(sa,ra,Yn),Yn.x===1&&Yn.y===1&&Yn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(sa,ra,Yn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Di=new G,yf=new Ht,vf=new Ht,Be=class extends jr{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=is*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Cr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return is*2*Math.atan(Math.tan(Cr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Di.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Di.x,Di.y).multiplyScalar(-t/Di.z),Di.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Di.x,Di.y).multiplyScalar(-t/Di.z)}getViewSize(t,e){return this.getViewBounds(t,yf,vf),e.subVectors(vf,yf)}setViewOffset(t,e,i,s,o,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=o,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Cr*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,o=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let h=a.fullWidth,f=a.fullHeight;o+=a.offsetX*s/h,e-=a.offsetY*i/f,s*=a.width/h,i*=a.height/f}let c=this.filmOffset;c!==0&&(o+=t*c/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Pc=class extends er{constructor(){super(new Be(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,i=is*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,o=t.distance||e.far;(i!==e.fov||s!==e.aspect||o!==e.far)&&(e.fov=i,e.aspect=s,e.far=o,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},Qr=class extends cs{constructor(t,e,i=0,s=Math.PI/3,o=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Te.DEFAULT_UP),this.updateMatrix(),this.target=new Te,this.distance=i,this.angle=s,this.penumbra=o,this.decay=a,this.map=null,this.shadow=new Pc}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}},Ic=class extends er{constructor(){super(new Be(90,1,.5,500)),this.isPointLightShadow=!0}},to=class extends cs{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Ic}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},hs=class extends jr{constructor(t=-1,e=1,i=1,s=-1,o=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=o,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,o,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=o,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,o=i-t,a=i+t,c=s+e,h=s-e;if(this.view!==null&&this.view.enabled){let f=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=f*this.view.offsetX,a=o+f*this.view.width,c-=d*this.view.offsetY,h=c-d*this.view.height}this.projectionMatrix.makeOrthographic(o,a,c,h,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Rc=class extends er{constructor(){super(new hs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},zi=class extends cs{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Te.DEFAULT_UP),this.updateMatrix(),this.target=new Te,this.shadow=new Rc}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},bi=class{static extractUrlBase(t){let e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}},xc=new WeakMap,eo=class extends Kn{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Bt("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Bt("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(t){return this.options=t,this}load(t,e,i,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let o=this,a=qn.get(`image-bitmap:${t}`);if(a!==void 0){if(o.manager.itemStart(t),a.then){a.then(f=>{xc.has(a)===!0?(s&&s(xc.get(a)),o.manager.itemError(t),o.manager.itemEnd(t)):(e&&e(f),o.manager.itemEnd(t))});return}setTimeout(function(){e&&e(a),o.manager.itemEnd(t)},0);return}let c={};c.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",c.headers=this.requestHeader,c.priority=this.priority,c.cache=this.cache,c.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let h=fetch(t,c).then(function(f){return f.blob()}).then(function(f){return createImageBitmap(f,Object.assign({},o.options,{colorSpaceConversion:"none"}))}).then(function(f){return qn.add(`image-bitmap:${t}`,f),e&&e(f),o.manager.itemEnd(t),f}).catch(function(f){s&&s(f),xc.set(h,f),qn.remove(`image-bitmap:${t}`),o.manager.itemError(t),o.manager.itemEnd(t)});qn.add(`image-bitmap:${t}`,h),o.manager.itemStart(t)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Us=-90,Bs=1,nr=class extends Te{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Be(Us,Bs,t,e);s.layers=this.layers,this.add(s);let o=new Be(Us,Bs,t,e);o.layers=this.layers,this.add(o);let a=new Be(Us,Bs,t,e);a.layers=this.layers,this.add(a);let c=new Be(Us,Bs,t,e);c.layers=this.layers,this.add(c);let h=new Be(Us,Bs,t,e);h.layers=this.layers,this.add(h);let f=new Be(Us,Bs,t,e);f.layers=this.layers,this.add(f)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,o,a,c,h]=e;for(let f of e)this.remove(f);if(t===In)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),c.up.set(0,1,0),c.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(t===Gs)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),c.up.set(0,-1,0),c.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let f of e)this.add(f),f.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[o,a,c,h,f,d]=this.children,m=t.getRenderTarget(),g=t.getActiveCubeFace(),x=t.getActiveMipmapLevel(),M=t.xr.enabled;t.xr.enabled=!1;let S=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let y=!1;t.isWebGLRenderer===!0?y=t.state.buffers.depth.getReversed():y=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),y&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,1,s),y&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),y&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(i,3,s),y&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(i,4,s),y&&t.autoClear===!1&&t.clearDepth(),t.render(e,f),i.texture.mipmapsAutoUpdate=S,t.setRenderTarget(i,5,s),y&&t.autoClear===!1&&t.clearDepth(),t.render(e,d),t.setRenderTarget(m,g,x),t.xr.enabled=M,i.texture.needsPMREMUpdate=!0}},Ra=class extends Be{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},fh="\\[\\]\\.:\\/",mg=new RegExp("["+fh+"]","g"),dh="[^"+fh+"]",gg="[^"+fh.replace("\\.","")+"]",_g=/((?:WC+[\/:])*)/.source.replace("WC",dh),xg=/(WCOD+)?/.source.replace("WCOD",gg),yg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",dh),vg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",dh),Mg=new RegExp("^"+_g+xg+yg+vg+"$"),Sg=["material","materials","bones","map"],Lc=class{constructor(t,e,i){let s=i||ye.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,o=i.length;s!==o;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},ye=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(mg,"")}static parseTrackName(t){let e=Mg.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let o=i.nodeName.substring(s+1);Sg.indexOf(o)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=o)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(o){for(let a=0;a<o.length;a++){let c=o[a];if(c.name===e||c.uuid===e)return c;let h=i(c.children);if(h)return h}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,o=i.length;s!==o;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,o=i.length;s!==o;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,o=i.length;s!==o;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,o=i.length;s!==o;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,o=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Bt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let f=e.objectIndex;switch(i){case"materials":if(!t.material){Zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Zt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Zt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let d=0;d<t.length;d++)if(t[d].name===f){f=d;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Zt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Zt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(f!==void 0){if(t[f]===void 0){Zt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[f]}}let a=t[s];if(a===void 0){let f=e.nodeName;Zt("PropertyBinding: Trying to update property for track: "+f+"."+s+" but it wasn't found.",t);return}let c=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?c=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(c=this.Versioning.MatrixWorldNeedsUpdate);let h=this.BindingType.Direct;if(o!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[o]!==void 0&&(o=t.morphTargetDictionary[o])}h=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=o}else a.fromArray!==void 0&&a.toArray!==void 0?(h=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(h=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[h],this.setValue=this.SetterByBindingTypeAndVersioning[h][c]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ye.Composite=Lc;ye.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ye.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ye.prototype.GetterByBindingType=[ye.prototype._getValue_direct,ye.prototype._getValue_array,ye.prototype._getValue_arrayElement,ye.prototype._getValue_toArray];ye.prototype.SetterByBindingTypeAndVersioning=[[ye.prototype._setValue_direct,ye.prototype._setValue_direct_setNeedsUpdate,ye.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_array,ye.prototype._setValue_array_setNeedsUpdate,ye.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_arrayElement,ye.prototype._setValue_arrayElement_setNeedsUpdate,ye.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_fromArray,ye.prototype._setValue_fromArray_setNeedsUpdate,ye.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];pM=new Float32Array(1),ir=class{constructor(t=1,e=0,i=0){this.radius=t,this.phi=e,this.theta=i}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=re(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(re(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},yh=class yh{constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let o=this.elements;return o[0]=t,o[2]=e,o[1]=i,o[3]=s,this}};yh.prototype.isMatrix2=!0;Nc=yh,no=class extends Hn{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Bt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187")});function Nd(){let n=null,t=!1,e=null,i=null;function s(o,a){i=n.requestAnimationFrame(s),e(o,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){n=o}}}function Eg(n){let t=new WeakMap;function e(c,h){let f=c.array,d=c.usage,m=f.byteLength,g=n.createBuffer();n.bindBuffer(h,g),n.bufferData(h,f,d),c.onUploadCallback();let x;if(f instanceof Float32Array)x=n.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)x=n.HALF_FLOAT;else if(f instanceof Uint16Array)c.isFloat16BufferAttribute?x=n.HALF_FLOAT:x=n.UNSIGNED_SHORT;else if(f instanceof Int16Array)x=n.SHORT;else if(f instanceof Uint32Array)x=n.UNSIGNED_INT;else if(f instanceof Int32Array)x=n.INT;else if(f instanceof Int8Array)x=n.BYTE;else if(f instanceof Uint8Array)x=n.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)x=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:g,type:x,bytesPerElement:f.BYTES_PER_ELEMENT,version:c.version,size:m}}function i(c,h,f){let d=h.array,m=h.updateRanges;if(n.bindBuffer(f,c),m.length===0)n.bufferSubData(f,0,d);else{m.sort((x,M)=>x.start-M.start);let g=0;for(let x=1;x<m.length;x++){let M=m[g],S=m[x];S.start<=M.start+M.count+1?M.count=Math.max(M.count,S.start+S.count-M.start):(++g,m[g]=S)}m.length=g+1;for(let x=0,M=m.length;x<M;x++){let S=m[x];n.bufferSubData(f,S.start*d.BYTES_PER_ELEMENT,d,S.start,S.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=t.get(c);h&&(n.deleteBuffer(h.buffer),t.delete(c))}function a(c,h){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let d=t.get(c);(!d||d.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let f=t.get(c);if(f===void 0)t.set(c,e(c,h));else if(f.version<c.version){if(f.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(f.buffer,c,h),f.version=c.version}}return{get:s,remove:o,update:a}}function ox(n,t,e,i,s,o){let a=new Xt(0),c=s===!0?0:1,h,f,d=null,m=0,g=null;function x(w){let P=w.isScene===!0?w.background:null;if(P&&P.isTexture){let E=w.backgroundBlurriness>0;P=t.get(P,E)}return P}function M(w){let P=!1,E=x(w);E===null?y(a,c):E&&E.isColor&&(y(E,1),P=!0);let L=n.xr.getEnvironmentBlendMode();L==="additive"?e.buffers.color.setClear(0,0,0,1,o):L==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,o),(n.autoClear||P)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function S(w,P){let E=x(P);E&&E.isCubeTexture?(f===void 0&&(f=new qe(new js(1,1,1),new Zn({name:"BackgroundCubeMaterial",uniforms:gs(ei.backgroundCube.uniforms),vertexShader:ei.backgroundCube.vertexShader,fragmentShader:ei.backgroundCube.fragmentShader,side:ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(L,N,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(f)),f.material.uniforms.envMap.value=E,f.material.uniforms.backgroundBlurriness.value=P.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(rx.makeRotationFromEuler(P.backgroundRotation)).transpose(),E.isRenderTargetTexture===!1&&f.material.uniforms.backgroundRotation.value.premultiply(Dd),f.material.toneMapped=se.getTransfer(E.colorSpace)!==pe,(d!==E||m!==E.version||g!==n.toneMapping)&&(f.material.needsUpdate=!0,d=E,m=E.version,g=n.toneMapping),f.layers.enableAll(),w.unshift(f,f.geometry,f.material,0,0,null)):E&&E.isTexture&&(h===void 0&&(h=new qe(new ls(2,2),new Zn({name:"BackgroundMaterial",uniforms:gs(ei.background.uniforms),vertexShader:ei.background.vertexShader,fragmentShader:ei.background.fragmentShader,side:$n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(h)),h.material.uniforms.t2D.value=E,h.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,h.material.toneMapped=se.getTransfer(E.colorSpace)!==pe,E.matrixAutoUpdate===!0&&E.updateMatrix(),h.material.uniforms.uvTransform.value.copy(E.matrix),(d!==E||m!==E.version||g!==n.toneMapping)&&(h.material.needsUpdate=!0,d=E,m=E.version,g=n.toneMapping),h.layers.enableAll(),w.unshift(h,h.geometry,h.material,0,0,null))}function y(w,P){w.getRGB(Ml,uh(n)),e.buffers.color.setClear(Ml.r,Ml.g,Ml.b,P,o)}function v(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0)}return{getClearColor:function(){return a},setClearColor:function(w,P=1){a.set(w),c=P,y(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(w){c=w,y(a,c)},render:M,addToRenderList:S,dispose:v}}function ax(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=g(null),o=s,a=!1;function c(V,K,et,k,tt){let at=!1,$=m(V,k,et,K);o!==$&&(o=$,f(o.object)),at=x(V,k,et,tt),at&&M(V,k,et,tt),tt!==null&&t.update(tt,n.ELEMENT_ARRAY_BUFFER),(at||a)&&(a=!1,E(V,K,et,k),tt!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(tt).buffer))}function h(){return n.createVertexArray()}function f(V){return n.bindVertexArray(V)}function d(V){return n.deleteVertexArray(V)}function m(V,K,et,k){let tt=k.wireframe===!0,at=i[K.id];at===void 0&&(at={},i[K.id]=at);let $=V.isInstancedMesh===!0?V.id:0,mt=at[$];mt===void 0&&(mt={},at[$]=mt);let Q=mt[et.id];Q===void 0&&(Q={},mt[et.id]=Q);let ct=Q[tt];return ct===void 0&&(ct=g(h()),Q[tt]=ct),ct}function g(V){let K=[],et=[],k=[];for(let tt=0;tt<e;tt++)K[tt]=0,et[tt]=0,k[tt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:K,enabledAttributes:et,attributeDivisors:k,object:V,attributes:{},index:null}}function x(V,K,et,k){let tt=o.attributes,at=K.attributes,$=0,mt=et.getAttributes();for(let Q in mt)if(mt[Q].location>=0){let dt=tt[Q],Ot=at[Q];if(Ot===void 0&&(Q==="instanceMatrix"&&V.instanceMatrix&&(Ot=V.instanceMatrix),Q==="instanceColor"&&V.instanceColor&&(Ot=V.instanceColor)),dt===void 0||dt.attribute!==Ot||Ot&&dt.data!==Ot.data)return!0;$++}return o.attributesNum!==$||o.index!==k}function M(V,K,et,k){let tt={},at=K.attributes,$=0,mt=et.getAttributes();for(let Q in mt)if(mt[Q].location>=0){let dt=at[Q];dt===void 0&&(Q==="instanceMatrix"&&V.instanceMatrix&&(dt=V.instanceMatrix),Q==="instanceColor"&&V.instanceColor&&(dt=V.instanceColor));let Ot={};Ot.attribute=dt,dt&&dt.data&&(Ot.data=dt.data),tt[Q]=Ot,$++}o.attributes=tt,o.attributesNum=$,o.index=k}function S(){let V=o.newAttributes;for(let K=0,et=V.length;K<et;K++)V[K]=0}function y(V){v(V,0)}function v(V,K){let et=o.newAttributes,k=o.enabledAttributes,tt=o.attributeDivisors;et[V]=1,k[V]===0&&(n.enableVertexAttribArray(V),k[V]=1),tt[V]!==K&&(n.vertexAttribDivisor(V,K),tt[V]=K)}function w(){let V=o.newAttributes,K=o.enabledAttributes;for(let et=0,k=K.length;et<k;et++)K[et]!==V[et]&&(n.disableVertexAttribArray(et),K[et]=0)}function P(V,K,et,k,tt,at,$){$===!0?n.vertexAttribIPointer(V,K,et,tt,at):n.vertexAttribPointer(V,K,et,k,tt,at)}function E(V,K,et,k){S();let tt=k.attributes,at=et.getAttributes(),$=K.defaultAttributeValues;for(let mt in at){let Q=at[mt];if(Q.location>=0){let ct=tt[mt];if(ct===void 0&&(mt==="instanceMatrix"&&V.instanceMatrix&&(ct=V.instanceMatrix),mt==="instanceColor"&&V.instanceColor&&(ct=V.instanceColor)),ct!==void 0){let dt=ct.normalized,Ot=ct.itemSize,Jt=t.get(ct);if(Jt===void 0)continue;let nt=Jt.buffer,wt=Jt.type,Lt=Jt.bytesPerElement,Gt=wt===n.INT||wt===n.UNSIGNED_INT||ct.gpuType===Fa;if(ct.isInterleavedBufferAttribute){let Ct=ct.data,Qt=Ct.isInterleavedBuffer===!0?Ct.stride:Ct.itemSize,we=ct.offset;if(Ct.isInstancedInterleavedBuffer||Ct.isInstancedBufferAttribute){for(let kt=0;kt<Q.locationSize;kt++)v(Q.location+kt,Ct.meshPerAttribute);V.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=Ct.meshPerAttribute*Ct.count)}else for(let kt=0;kt<Q.locationSize;kt++)y(Q.location+kt);n.bindBuffer(n.ARRAY_BUFFER,nt);for(let kt=0;kt<Q.locationSize;kt++)P(Q.location+kt,Ot/Q.locationSize,wt,dt,Qt*Lt,(we+Ot/Q.locationSize*kt)*Lt,Gt)}else{if(ct.isInstancedBufferAttribute){for(let Ct=0;Ct<Q.locationSize;Ct++)v(Q.location+Ct,ct.meshPerAttribute);V.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let Ct=0;Ct<Q.locationSize;Ct++)y(Q.location+Ct);n.bindBuffer(n.ARRAY_BUFFER,nt);for(let Ct=0;Ct<Q.locationSize;Ct++)P(Q.location+Ct,Ot/Q.locationSize,wt,dt,Ot*Lt,Ot/Q.locationSize*Ct*Lt,Gt)}}else if($!==void 0){let dt=$[mt];if(dt!==void 0)switch(dt.length){case 2:n.vertexAttrib2fv(Q.location,dt);break;case 3:n.vertexAttrib3fv(Q.location,dt);break;case 4:n.vertexAttrib4fv(Q.location,dt);break;default:n.vertexAttrib1fv(Q.location,dt)}}}}w()}function L(){X();for(let V in i){let K=i[V];for(let et in K){let k=K[et];for(let tt in k){let at=k[tt];for(let $ in at)d(at[$].object),delete at[$];delete k[tt]}}delete i[V]}}function N(V){if(i[V.id]===void 0)return;let K=i[V.id];for(let et in K){let k=K[et];for(let tt in k){let at=k[tt];for(let $ in at)d(at[$].object),delete at[$];delete k[tt]}}delete i[V.id]}function b(V){for(let K in i){let et=i[K];for(let k in et){let tt=et[k];if(tt[V.id]===void 0)continue;let at=tt[V.id];for(let $ in at)d(at[$].object),delete at[$];delete tt[V.id]}}}function R(V){for(let K in i){let et=i[K],k=V.isInstancedMesh===!0?V.id:0,tt=et[k];if(tt!==void 0){for(let at in tt){let $=tt[at];for(let mt in $)d($[mt].object),delete $[mt];delete tt[at]}delete et[k],Object.keys(et).length===0&&delete i[K]}}}function X(){z(),a=!0,o!==s&&(o=s,f(o.object))}function z(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:c,reset:X,resetDefaultState:z,dispose:L,releaseStatesOfGeometry:N,releaseStatesOfObject:R,releaseStatesOfProgram:b,initAttributes:S,enableAttribute:y,disableUnusedAttributes:w}}function lx(n,t,e){let i;function s(h){i=h}function o(h,f){n.drawArrays(i,h,f),e.update(f,i,1)}function a(h,f,d){d!==0&&(n.drawArraysInstanced(i,h,f,d),e.update(f,i,d))}function c(h,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,h,0,f,0,d);let g=0;for(let x=0;x<d;x++)g+=f[x];e.update(g,i,1)}this.setMode=s,this.render=o,this.renderInstances=a,this.renderMultiDraw=c}function cx(n,t,e,i){let s;function o(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let b=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(b){return!(b!==Dn&&i.convert(b)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function c(b){let R=b===Vn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(b!==xn&&b!==An&&!R&&i.convert(b)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function h(b){if(b==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let f=e.precision!==void 0?e.precision:"highp",d=h(f);d!==f&&(Bt("WebGLRenderer:",f,"not supported, using",d,"instead."),f=d);let m=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),g=e.logarithmicDepthBuffer===!0&&m===!1;e.reversedDepthBuffer===!0&&m===!1&&Bt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&m===!0&&Bt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let x=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),M=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=n.getParameter(n.MAX_TEXTURE_SIZE),y=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),v=n.getParameter(n.MAX_VERTEX_ATTRIBS),w=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),P=n.getParameter(n.MAX_VARYING_VECTORS),E=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),L=n.getParameter(n.MAX_SAMPLES),N=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:h,textureFormatReadable:a,textureTypeReadable:c,precision:f,logarithmicDepthBuffer:g,reversedDepthBuffer:m,maxTextures:x,maxVertexTextures:M,maxTextureSize:S,maxCubemapSize:y,maxAttributes:v,maxVertexUniforms:w,maxVaryings:P,maxFragmentUniforms:E,maxSamples:L,samples:N}}function hx(n){let t=this,e=null,i=0,s=!1,o=!1,a=new Tn,c=new jt,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(m,g){let x=m.length!==0||g||i!==0||s;return s=g,i=m.length,x},this.beginShadows=function(){o=!0,d(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(m,g){e=d(m,g,0)},this.setState=function(m,g,x){let M=m.clippingPlanes,S=m.clipIntersection,y=m.clipShadows,v=n.get(m);if(!s||M===null||M.length===0||o&&!y)o?d(null):f();else{let w=o?0:i,P=w*4,E=v.clippingState||null;h.value=E,E=d(M,g,P,x);for(let L=0;L!==P;++L)E[L]=e[L];v.clippingState=E,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=w}};function f(){h.value!==e&&(h.value=e,h.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function d(m,g,x,M){let S=m!==null?m.length:0,y=null;if(S!==0){if(y=h.value,M!==!0||y===null){let v=x+S*4,w=g.matrixWorldInverse;c.getNormalMatrix(w),(y===null||y.length<v)&&(y=new Float32Array(v));for(let P=0,E=x;P!==S;++P,E+=4)a.copy(m[P]).applyMatrix4(w,c),a.normal.toArray(y,E),y[E+3]=a.constant}h.value=y,h.needsUpdate=!0}return t.numPlanes=S,t.numIntersection=0,y}}function dd(n,t,e){return new po(n,{minFilter:Nn,generateMipmaps:t,type:Vn,colorSpace:rn,depthBuffer:e})}function mo(n,t,e){return new Zn({name:n,uniforms:t,vertexShader:ie.cube_vert,fragmentShader:e,side:ln,blending:us,depthTest:!1,depthWrite:!1})}function gx(){return mo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Od}u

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
	`)}function _x(){return mo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Fd}},`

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
	`)}function xx(){return mo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${fx}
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
	`)}function pd(){return mo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function md(){return mo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function yx(n){let t=new WeakMap,e=new WeakMap,i=null;function s(g,x=!1){return g==null?null:x?a(g):o(g)}function o(g){if(g&&g.isTexture){let x=g.mapping;if(x===Na||x===Da)if(t.has(g)){let M=t.get(g).texture;return c(M,g.mapping)}else{let M=g.image;if(M&&M.height>0){let S=new po(M.height);return S.fromEquirectangularTexture(n,g),t.set(g,S),g.addEventListener("dispose",f),c(S.texture,g.mapping)}else return null}}return g}function a(g){if(g&&g.isTexture&&g.isPMREMTexture!==!0){let x=g.mapping,M=x===Na||x===Da,S=x===ds||x===or;if(M||S){let y=e.get(g),v=y!==void 0?y.texture.pmremVersion:0;if(g.isRenderTargetTexture&&g.pmremVersion!==v)return i===null&&(i=new bl(n)),y=M?i.fromEquirectangular(g,y):i.fromCubemap(g,y),y.texture.pmremVersion=g.pmremVersion,e.set(g,y),y.texture;if(y!==void 0)return y.texture;{let w=g.image;return M&&w&&w.height>0||S&&w&&h(w)?(i===null&&(i=new bl(n)),y=M?i.fromEquirectangular(g):i.fromCubemap(g),y.texture.pmremVersion=g.pmremVersion,e.set(g,y),g.addEventListener("dispose",d),y.texture):null}}}return g}function c(g,x){return x===Na?g.mapping=ds:x===Da&&(g.mapping=or),g}function h(g){let x=0,M=6;for(let S=0;S<M;S++)g[S]!==void 0&&x++;return x===M}function f(g){let x=g.target;x.removeEventListener("dispose",f);let M=t.get(x);M!==void 0&&(t.delete(x),M.dispose())}function d(g){let x=g.target;x.removeEventListener("dispose",d);let M=e.get(x);M!==void 0&&(e.delete(x),M.dispose())}function m(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:m}}function vx(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&ts("WebGLRenderer: "+i+" extension not supported."),s}}}function Mx(n,t,e,i){let s={},o=new WeakMap,a=new FinalizationRegistry(M=>delete s[M]);function c(M){h(M.target)}function h(M){M.index!==null&&t.remove(M.index);for(let y in M.attributes)t.remove(M.attributes[y]);M.removeEventListener("dispose",c),delete s[M.id],a.unregister(M);let S=o.get(M);S&&(t.remove(S),o.delete(M)),i.releaseStatesOfGeometry(M),M.isInstancedBufferGeometry===!0&&delete M._maxInstanceCount,e.memory.geometries--}function f(M,S){return s[S.id]!==void 0||(S.addEventListener("dispose",c),s[S.id]=new WeakRef(S),a.register(S,S.id,S),e.memory.geometries++),S}function d(M){let S=M.attributes;for(let y in S)t.update(S[y],n.ARRAY_BUFFER)}function m(M){let S=M.index,y=M.attributes.position,v=0;if(y===void 0)return;let w=S!==null?S.array.length:y.array.length/3-1,P=y.count>=65535?Fr:Or,E=new P(Math.ceil(w/3)*6,1),L=E.array;if(S!==null){let b=S.array;v=S.version;for(let R=0,X=0;R<w;R+=3){let z=b[R+0],V=b[R+1],K=b[R+2];L[X++]=z,L[X++]=V,L[X++]=V,L[X++]=K,L[X++]=K,L[X++]=z}}else{v=y.version;for(let b=0,R=0;b<w;b+=3){let X=b+0,z=b+1,V=b+2;L[R++]=X,L[R++]=z,L[R++]=z,L[R++]=V,L[R++]=V,L[R++]=X}}E.version=v;let N=o.get(M);N&&t.remove(N),o.set(M,E)}function g(M){let S=o.get(M);if(S){let y=M.index;y!==null&&S.version<y.version&&m(M)}else m(M);return o.get(M)}function x(){for(let M in s){let S=s[M].deref();S!==void 0&&h(S)}}return{get:f,update:d,getWireframeAttribute:g,dispose:x}}function Sx(n,t,e){let i;function s(m){i=m}let o,a;function c(m){o=m.type,a=m.bytesPerElement}function h(m,g){n.drawElements(i,g,o,m*a),e.update(g,i,1)}function f(m,g,x){x!==0&&(n.drawElementsInstanced(i,g,o,m*a,x),e.update(g,i,x))}function d(m,g,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,g,0,o,m,0,x);let S=0;for(let y=0;y<x;y++)S+=g[y];e.update(S,i,1)}this.setMode=s,this.setIndex=c,this.render=h,this.renderInstances=f,this.renderMultiDraw=d}function bx(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(o,a,c){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=c*(o/3);break;case n.LINES:e.lines+=c*(o/2);break;case n.LINE_STRIP:e.lines+=c*(o-1);break;case n.LINE_LOOP:e.lines+=c*o;break;case n.POINTS:e.points+=c*o;break;default:Zt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Tx(n,t,e){let i=new WeakMap,s=new _e;function o(a,c,h){let f=a.morphTargetInfluences,d=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,m=d!==void 0?d.length:0,g=i.get(c);if(g===void 0||g.count!==m){let X=function(){b.dispose(),i.delete(c),c.removeEventListener("dispose",X)};g!==void 0&&g.texture.dispose();let x=c.morphAttributes.position!==void 0,M=c.morphAttributes.normal!==void 0,S=c.morphAttributes.color!==void 0,y=c.morphAttributes.position||[],v=c.morphAttributes.normal||[],w=c.morphAttributes.color||[],P=0;x===!0&&(P=1),M===!0&&(P=2),S===!0&&(P=3);let E=c.attributes.position.count*P,L=1;E>t.maxTextureSize&&(L=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize);let N=new Float32Array(E*L*4*m),b=new Lr(N,E,L,m);b.type=An,b.needsUpdate=!0;let R=P*4;for(let z=0;z<m;z++){let V=y[z],K=v[z],et=w[z],k=E*L*4*z;for(let tt=0;tt<V.count;tt++){let at=tt*R;x===!0&&(s.fromBufferAttribute(V,tt),N[k+at+0]=s.x,N[k+at+1]=s.y,N[k+at+2]=s.z,N[k+at+3]=0),M===!0&&(s.fromBufferAttribute(K,tt),N[k+at+4]=s.x,N[k+at+5]=s.y,N[k+at+6]=s.z,N[k+at+7]=0),S===!0&&(s.fromBufferAttribute(et,tt),N[k+at+8]=s.x,N[k+at+9]=s.y,N[k+at+10]=s.z,N[k+at+11]=et.itemSize===4?s.w:1)}}g={count:m,texture:b,size:new Ht(E,L)},i.set(c,g),c.addEventListener("dispose",X)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)h.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let x=0;for(let S=0;S<f.length;S++)x+=f[S];let M=c.morphTargetsRelative?1:1-x;h.getUniforms().setValue(n,"morphTargetBaseInfluence",M),h.getUniforms().setValue(n,"morphTargetInfluences",f)}h.getUniforms().setValue(n,"morphTargetsTexture",g.texture,e),h.getUniforms().setValue(n,"morphTargetsTextureSize",g.size)}return{update:o}}function Ex(n,t,e,i,s){let o=new WeakMap;function a(f){let d=s.render.frame,m=f.geometry,g=t.get(f,m);if(o.get(g)!==d&&(t.update(g),o.set(g,d)),f.isInstancedMesh&&(f.hasEventListener("dispose",h)===!1&&f.addEventListener("dispose",h),o.get(f)!==d&&(e.update(f.instanceMatrix,n.ARRAY_BUFFER),f.instanceColor!==null&&e.update(f.instanceColor,n.ARRAY_BUFFER),o.set(f,d))),f.isSkinnedMesh){let x=f.skeleton;o.get(x)!==d&&(x.update(),o.set(x,d))}return g}function c(){o=new WeakMap}function h(f){let d=f.target;d.removeEventListener("dispose",h),i.releaseStatesOfObject(d),e.remove(d.instanceMatrix),d.instanceColor!==null&&e.remove(d.instanceColor)}return{update:a,dispose:c}}function wx(n,t,e,i,s,o){let a=new En(t,e,{type:n,depthBuffer:s,stencilBuffer:o,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),c=null,h=null,f=null,d=new Ye;d.setAttribute("position",new Ze([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new Ze([0,2,0,0,2,0],2));let m=new Ma({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),g=new qe(d,m),x=new hs(-1,1,1,-1,0,1),M=null,S=null,y=!1,v,w=null,P=[],E=!1;this.setSize=function(L,N){a.setSize(L,N),c!==null&&c.setSize(L,N),h!==null&&h.setSize(L,N);for(let b=0;b<P.length;b++){let R=P[b];R.setSize&&R.setSize(L,N)}},this.setEffects=function(L){P=L,E=P.length>0&&P[0].isRenderPass===!0;let N=a.width,b=a.height;P.length>0&&c===null&&(c=new En(N,b,{type:Vn,depthBuffer:!1,stencilBuffer:!1}),h=new En(N,b,{type:Vn,depthBuffer:!1,stencilBuffer:!1}));let R=s===!0&&P.some(X=>X.needsDepthTexture===!0);R!==(a.depthTexture!==null)&&(R===!0&&f===null&&(f=new _i(N,b),o===!0&&(f.format=Ti,f.type=ms)),a.dispose(),a.depthTexture=R?f:null,a.resolveDepthBuffer=R,a.storeMultisampledDepthBuffer=R);for(let X=0;X<P.length;X++){let z=P[X];z.setSize&&z.setSize(N,b),R&&z.needsDepthTexture===!0&&z.setDepthTexture&&z.setDepthTexture(f)}},this.begin=function(L,N){if(y||L.toneMapping===jn&&P.length===0)return!1;if(w=N,N!==null){let b=N.width,R=N.height;(a.width!==b||a.height!==R)&&this.setSize(b,R)}return E===!1&&L.setRenderTarget(a),v=L.toneMapping,L.toneMapping=jn,!0},this.hasRenderPass=function(){return E},this.end=function(L,N){L.toneMapping=v,y=!0;let b=a,R=c;for(let X=0;X<P.length;X++){let z=P[X];z.enabled!==!1&&(z.render(L,R,b,N),z.needsSwap!==!1&&(b=R,R=R===c?h:c))}if(M!==L.outputColorSpace||S!==L.toneMapping){M=L.outputColorSpace,S=L.toneMapping,m.defines={},se.getTransfer(M)===pe&&(m.defines.SRGB_TRANSFER="");let X=Ax[S];X&&(m.defines[X]=""),m.needsUpdate=!0}m.uniforms.tDiffuse.value=b.texture,L.setRenderTarget(w),L.render(g,x),w=null,y=!1},this.isCompositing=function(){return y},this.dispose=function(){a.dispose(),c!==null&&c.dispose(),h!==null&&h.dispose(),d.dispose(),m.dispose()}}function fr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,o=gd[s];if(o===void 0&&(o=new Float32Array(s),gd[s]=o),t!==0){i.toArray(o,0);for(let a=1,c=0;a!==t;++a)c+=e,n[a].toArray(o,c)}return o}function He(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ge(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function El(n,t){let e=_d[t];e===void 0&&(e=new Int32Array(t),_d[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Cx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Px(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;n.uniform2fv(this.addr,t),Ge(e,t)}}function Ix(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(He(e,t))return;n.uniform3fv(this.addr,t),Ge(e,t)}}function Rx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;n.uniform4fv(this.addr,t),Ge(e,t)}}function Lx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(He(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ge(e,t)}else{if(He(e,i))return;vd.set(i),n.uniformMatrix2fv(this.addr,!1,vd),Ge(e,i)}}function Nx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(He(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ge(e,t)}else{if(He(e,i))return;yd.set(i),n.uniformMatrix3fv(this.addr,!1,yd),Ge(e,i)}}function Dx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(He(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ge(e,t)}else{if(He(e,i))return;xd.set(i),n.uniformMatrix4fv(this.addr,!1,xd),Ge(e,i)}}function Ox(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Fx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;n.uniform2iv(this.addr,t),Ge(e,t)}}function Ux(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(He(e,t))return;n.uniform3iv(this.addr,t),Ge(e,t)}}function Bx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;n.uniform4iv(this.addr,t),Ge(e,t)}}function kx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function zx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;n.uniform2uiv(this.addr,t),Ge(e,t)}}function Hx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(He(e,t))return;n.uniform3uiv(this.addr,t),Ge(e,t)}}function Gx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;n.uniform4uiv(this.addr,t),Ge(e,t)}}function Al(n){return n.version===0&&(n.compareFunction=sh,n.needsUpdate=!0),n}function Vx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let o;this.type===n.SAMPLER_2D_SHADOW?o=Al(Bd):o=Ud,e.setTexture2D(t||o,s)}function Xx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Hd,s)}function Wx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let o;this.type===n.SAMPLER_CUBE_SHADOW?o=Al(kd):o=Gd,e.setTextureCube(t||o,s)}function Yx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||zd,s)}function qx(n){switch(n){case 5126:return Cx;case 35664:return Px;case 35665:return Ix;case 35666:return Rx;case 35674:return Lx;case 35675:return Nx;case 35676:return Dx;case 5124:case 35670:return Ox;case 35667:case 35671:return Fx;case 35668:case 35672:return Ux;case 35669:case 35673:return Bx;case 5125:return kx;case 36294:return zx;case 36295:return Hx;case 36296:return Gx;case 35678:case 36198:case 36298:case 36306:case 35682:return Vx;case 35679:case 36299:case 36307:return Xx;case 35680:case 36300:case 36308:case 36293:return Wx;case 36289:case 36303:case 36311:case 36292:return Yx}}function Zx(n,t){n.uniform1fv(this.addr,t)}function Jx(n,t){let e=fr(t,this.size,2);n.uniform2fv(this.addr,e)}function Kx(n,t){let e=fr(t,this.size,3);n.uniform3fv(this.addr,e)}function $x(n,t){let e=fr(t,this.size,4);n.uniform4fv(this.addr,e)}function jx(n,t){let e=fr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Qx(n,t){let e=fr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function ty(n,t){let e=fr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function ey(n,t){n.uniform1iv(this.addr,t)}function ny(n,t){n.uniform2iv(this.addr,t)}function iy(n,t){n.uniform3iv(this.addr,t)}function sy(n,t){n.uniform4iv(this.addr,t)}function ry(n,t){n.uniform1uiv(this.addr,t)}function oy(n,t){n.uniform2uiv(this.addr,t)}function ay(n,t){n.uniform3uiv(this.addr,t)}function ly(n,t){n.uniform4uiv(this.addr,t)}function cy(n,t,e){let i=this.cache,s=t.length,o=El(e,s);He(i,o)||(n.uniform1iv(this.addr,o),Ge(i,o));let a;this.type===n.SAMPLER_2D_SHADOW?a=Al(Bd):a=Ud;for(let c=0;c!==s;++c)e.setTexture2D(t[c]||a,o[c])}function hy(n,t,e){let i=this.cache,s=t.length,o=El(e,s);He(i,o)||(n.uniform1iv(this.addr,o),Ge(i,o));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Hd,o[a])}function uy(n,t,e){let i=this.cache,s=t.length,o=El(e,s);He(i,o)||(n.uniform1iv(this.addr,o),Ge(i,o));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Al(kd):a=Gd;for(let c=0;c!==s;++c)e.setTextureCube(t[c]||a,o[c])}function fy(n,t,e){let i=this.cache,s=t.length,o=El(e,s);He(i,o)||(n.uniform1iv(this.addr,o),Ge(i,o));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||zd,o[a])}function dy(n){switch(n){case 5126:return Zx;case 35664:return Jx;case 35665:return Kx;case 35666:return $x;case 35674:return jx;case 35675:return Qx;case 35676:return ty;case 5124:case 35670:return ey;case 35667:case 35671:return ny;case 35668:case 35672:return iy;case 35669:case 35673:return sy;case 5125:return ry;case 36294:return oy;case 36295:return ay;case 36296:return ly;case 35678:case 36198:case 36298:case 36306:case 35682:return cy;case 35679:case 36299:case 36307:return hy;case 35680:case 36300:case 36308:case 36293:return uy;case 36289:case 36303:case 36311:case 36292:return fy}}function Md(n,t){n.seq.push(t),n.map[t.id]=t}function py(n,t,e){let i=n.name,s=i.length;for(Mh.lastIndex=0;;){let o=Mh.exec(i),a=Mh.lastIndex,c=o[1],h=o[2]==="]",f=o[3];if(h&&(c=c|0),f===void 0||f==="["&&a+2===s){Md(e,f===void 0?new bh(c,n,t):new Th(c,n,t));break}else{let m=e.map[c];m===void 0&&(m=new Eh(c),Md(e,m)),e=m}}}function Sd(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}function _y(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let a=s;a<o;a++){let c=a+1;i.push(`${c===t?">":" "} ${c}: ${e[a]}`)}return i.join(`
`)}function xy(n){se._getMatrix(bd,se.workingColorSpace,n);let t=`mat3( ${bd.elements.map(e=>e.toFixed(4))} )`;switch(se.getTransfer(n)){case Ir:return[t,"LinearTransferOETF"];case pe:return[t,"sRGBTransferOETF"];default:return Bt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Td(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),o=(n.getShaderInfoLog(t)||"").trim();if(i&&o==="")return"";let a=/ERROR: 0:(\d+)/.exec(o);if(a){let c=parseInt(a[1]);return e.toUpperCase()+`

`+o+`

`+_y(n.getShaderSource(t),c)}else return o}function yy(n,t){let e=xy(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function My(n,t){let e=vy[t];return e===void 0?(Bt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function Sy(){se.getLuminanceCoefficients(Sl);let n=Sl.x.toFixed(4),t=Sl.y.toFixed(4),e=Sl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function by(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fo).join(`
`)}function Ty(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Ey(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let o=n.getActiveAttrib(t,s),a=o.name,c=1;o.type===n.FLOAT_MAT2&&(c=2),o.type===n.FLOAT_MAT3&&(c=3),o.type===n.FLOAT_MAT4&&(c=4),e[a]={type:o.type,location:n.getAttribLocation(t,a),locationSize:c}}return e}function fo(n){return n!==""}function Ed(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Ad(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function Ah(n){return n.replace(Ay,wy)}function wy(n,t){let e=ie[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Ah(e)}function wd(n){return n.replace(Cy,Py)}function Py(n,t,e,i){let s="";for(let o=parseInt(t);o<parseInt(e);o++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function Cd(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function Ry(n){return Iy[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function Ny(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Ly[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}function Oy(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Dy[n.combine]||"ENVMAP_BLENDING_NONE"}function Fy(n,t,e,i){let s=n.getContext(),o=e.defines,a=e.vertexShader,c=e.fragmentShader,h=Ry(e),f=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=Ny(e),m=Oy(e),g=by(e),x=Ty(o),M=s.createProgram(),S,y,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(S=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(fo).join(`
`),S.length>0&&(S+=`
`),y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(fo).join(`
`),y.length>0&&(y+=`
`)):(S=[Cd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+h:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fo).join(`
`),y=[Cd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.envMap?"#define "+d:"",e.envMap?"#define "+m:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+h:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==jn?"#define TONE_MAPPING":"",e.toneMapping!==jn?ie.tonemapping_pars_fragment:"",e.toneMapping!==jn?My("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ie.colorspace_pars_fragment,yy("linearToOutputTexel",e.outputColorSpace),Sy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(fo).join(`
`)),a=Ah(a),a=Ed(a,e),a=Ad(a,e),c=Ah(c),c=Ed(c,e),c=Ad(c,e),a=wd(a),c=wd(c),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,S=[g,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,y=["#define varying in",e.glslVersion===oh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===oh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);let w=v+S+a,P=v+y+c,E=Sd(s,s.VERTEX_SHADER,w),L=Sd(s,s.FRAGMENT_SHADER,P);s.attachShader(M,E),s.attachShader(M,L),e.index0AttributeName!==void 0?s.bindAttribLocation(M,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(M,0,"position"),s.linkProgram(M);function N(z){if(n.debug.checkShaderErrors){let V=s.getProgramInfoLog(M)||"",K=s.getShaderInfoLog(E)||"",et=s.getShaderInfoLog(L)||"",k=V.trim(),tt=K.trim(),at=et.trim(),$=!0,mt=!0;if(s.getProgramParameter(M,s.LINK_STATUS)===!1)if($=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,M,E,L);else{let Q=Td(s,E,"vertex"),ct=Td(s,L,"fragment");Zt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(M,s.VALIDATE_STATUS)+`

Material Name: `+z.name+`
Material Type: `+z.type+`

Program Info Log: `+k+`
`+Q+`
`+ct)}else k!==""?Bt("WebGLProgram: Program Info Log:",k):(tt===""||at==="")&&(mt=!1);mt&&(z.diagnostics={runnable:$,programLog:k,vertexShader:{log:tt,prefix:S},fragmentShader:{log:at,prefix:y}})}s.deleteShader(E),s.deleteShader(L),b=new ur(s,M),R=Ey(s,M)}let b;this.getUniforms=function(){return b===void 0&&N(this),b};let R;this.getAttributes=function(){return R===void 0&&N(this),R};let X=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return X===!1&&(X=s.getProgramParameter(M,my)),X},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(M),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=gy++,this.cacheKey=t,this.usedTimes=1,this.program=M,this.vertexShader=E,this.fragmentShader=L,this}function By(n){return n===Vi||n===lo||n===co}function ky(n,t,e,i,s,o){let a=new Nr,c=new wh,h=new Set,f=[],d=new Map,m=i.logarithmicDepthBuffer,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return h.add(b),b===0?"uv":`uv${b}`}function M(b,R,X,z,V,K){let et=z.fog,k=V.geometry,tt=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?z.environment:null,at=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,$=t.get(b.envMap||tt,at),mt=g[b.type],Q=i.precision;b.precision!==null&&(Q=i.getMaxPrecision(b.precision),Q!==b.precision&&Bt("WebGLProgram.getParameters:",b.precision,"not supported, using",Q,"instead."));let ct=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,dt=ct!==void 0?ct.length:0,Ot=0;k.morphAttributes.position!==void 0&&(Ot=1),k.morphAttributes.normal!==void 0&&(Ot=2),k.morphAttributes.color!==void 0&&(Ot=3);let Jt,nt,wt,Lt;if(mt){let At=ei[mt];Jt=At.vertexShader,nt=At.fragmentShader}else{Jt=b.vertexShader,nt=b.fragmentShader;let At=c.getVertexShaderStage(b),fe=c.getFragmentShaderStage(b);c.update(b,At,fe),wt=At.id,Lt=fe.id}let Gt=n.getRenderTarget(),Ct=n.state.buffers.depth.getReversed(),Qt=V.isInstancedMesh===!0,we=V.isBatchedMesh===!0,kt=!!b.map,ue=!!b.matcap,ge=!!$,ae=ge&&$.isPMREMTexture===!0,Fe=!!b.aoMap,Ce=!!b.lightMap,$e=!!b.bumpMap&&b.wireframe===!1,Se=!!b.normalMap,wn=!!b.displacementMap,Ne=!!b.emissiveMap,cn=!!b.metalnessMap,hn=!!b.roughnessMap,un=b.anisotropy>0,H=b.clearcoat>0,fn=b.diffuseRoughness>0,ve=b.dispersion>0,Me=b.retroreflectivity>0,Et=b.iridescence>0,Pe=b.sheen>0,Vt=b.transmission>0,qt=un&&!!b.anisotropyMap,D=H&&!!b.clearcoatMap,A=H&&!!b.clearcoatNormalMap,q=H&&!!b.clearcoatRoughnessMap,pt=fn&&!!b.diffuseRoughnessMap,lt=Et&&!!b.iridescenceMap,xt=Et&&!!b.iridescenceThicknessMap,St=Pe&&!!b.sheenColorMap,it=Pe&&!!b.sheenRoughnessMap,st=!!b.specularMap,vt=!!b.specularColorMap,U=!!b.specularIntensityMap,ot=Vt&&!!b.transmissionMap,j=Vt&&!!b.thicknessMap,Mt=!!b.gradientMap,_t=!!b.alphaMap,yt=b.alphaTest>0,Ut=!!b.alphaHash,ne=!!b.extensions,gt=jn;b.toneMapped&&(Gt===null||Gt.isXRRenderTarget===!0)&&(gt=n.toneMapping);let zt=ae?$.isCompressedCubeTexture?$.image[0].mipmaps:$.mipmaps:null,ee={shaderID:mt,shaderType:b.type,shaderName:b.name,vertexShader:Jt,fragmentShader:nt,defines:b.defines,customVertexShaderID:wt,customFragmentShaderID:Lt,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:Q,batching:we,batchingColor:we&&V._colorsTexture!==null,instancing:Qt,instancingColor:Qt&&V.instanceColor!==null,instancingMorph:Qt&&V.morphTexture!==null,outputColorSpace:Gt===null?n.outputColorSpace:Gt.isXRRenderTarget===!0?Gt.texture.colorSpace:se.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:kt,matcap:ue,envMap:ge,envMapMode:ge&&$.mapping,envMapPMREM:ae,envMapMaxLod:ae?zt.length-1:null,envMapSize:ae?zt[0].width:null,aoMap:Fe,lightMap:Ce,bumpMap:$e,normalMap:Se,displacementMap:wn,emissiveMap:Ne,normalMapObjectSpace:Se&&b.normalMapType===qf,normalMapTangentSpace:Se&&b.normalMapType===yl,packedNormalMap:Se&&b.normalMapType===yl&&By(b.normalMap.format),metalnessMap:cn,roughnessMap:hn,anisotropy:un,anisotropyMap:qt,clearcoat:H,clearcoatMap:D,clearcoatNormalMap:A,clearcoatRoughnessMap:q,diffuseRoughness:fn,diffuseRoughnessMap:pt,dispersion:ve,retroreflection:Me,iridescence:Et,iridescenceMap:lt,iridescenceThicknessMap:xt,sheen:Pe,sheenColorMap:St,sheenRoughnessMap:it,specularMap:st,specularColorMap:vt,specularIntensityMap:U,transmission:Vt,transmissionMap:ot,thicknessMap:j,gradientMap:Mt,opaque:b.transparent===!1&&b.blending===rr&&b.alphaToCoverage===!1,alphaMap:_t,alphaTest:yt,alphaHash:Ut,combine:b.combine,mapUv:kt&&x(b.map.channel),aoMapUv:Fe&&x(b.aoMap.channel),lightMapUv:Ce&&x(b.lightMap.channel),bumpMapUv:$e&&x(b.bumpMap.channel),normalMapUv:Se&&x(b.normalMap.channel),displacementMapUv:wn&&x(b.displacementMap.channel),emissiveMapUv:Ne&&x(b.emissiveMap.channel),metalnessMapUv:cn&&x(b.metalnessMap.channel),roughnessMapUv:hn&&x(b.roughnessMap.channel),anisotropyMapUv:qt&&x(b.anisotropyMap.channel),clearcoatMapUv:D&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:A&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&x(b.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:pt&&x(b.diffuseRoughnessMap.channel),iridescenceMapUv:lt&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:xt&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:St&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:it&&x(b.sheenRoughnessMap.channel),specularMapUv:st&&x(b.specularMap.channel),specularColorMapUv:vt&&x(b.specularColorMap.channel),specularIntensityMapUv:U&&x(b.specularIntensityMap.channel),transmissionMapUv:ot&&x(b.transmissionMap.channel),thicknessMapUv:j&&x(b.thicknessMap.channel),alphaMapUv:_t&&x(b.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(Se||un),vertexNormals:!!k.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!k.attributes.uv&&(kt||_t),fog:!!et,useFog:b.fog===!0,fogExp2:!!et&&et.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||k.attributes.normal===void 0&&Se===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:Ct,skinning:V.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:dt,morphTextureStride:Ot,numSunLights:R.sun.length,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numSunLightShadows:R.sunShadowMap.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbes:R.numLightProbes,numLightProbeGrids:K.filter(At=>At.texture!==null).length,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&X.length>0,shadowMapType:n.shadowMap.type,toneMapping:gt,decodeVideoTexture:kt&&b.map.isVideoTexture===!0&&se.getTransfer(b.map.colorSpace)===pe,decodeVideoTextureEmissive:Ne&&b.emissiveMap.isVideoTexture===!0&&se.getTransfer(b.emissiveMap.colorSpace)===pe,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Ln,flipSided:b.side===ln,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:ne&&b.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ne&&b.extensions.multiDraw===!0||we)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return ee.vertexUv1s=h.has(1),ee.vertexUv2s=h.has(2),ee.vertexUv3s=h.has(3),h.clear(),ee}function S(b){let R=[];if(b.shaderID?R.push(b.shaderID):(R.push(b.customVertexShaderID),R.push(b.customFragmentShaderID)),b.defines!==void 0)for(let X in b.defines)R.push(X),R.push(b.defines[X]);return b.isRawShaderMaterial===!1&&(y(R,b),v(R,b),R.push(n.outputColorSpace)),R.push(b.customProgramCacheKey),R.join()}function y(b,R){b.push(R.precision),b.push(R.outputColorSpace),b.push(R.envMapMode),b.push(R.envMapPMREM),b.push(R.envMapMaxLod),b.push(R.envMapSize),b.push(R.mapUv),b.push(R.alphaMapUv),b.push(R.lightMapUv),b.push(R.aoMapUv),b.push(R.bumpMapUv),b.push(R.normalMapUv),b.push(R.displacementMapUv),b.push(R.emissiveMapUv),b.push(R.metalnessMapUv),b.push(R.roughnessMapUv),b.push(R.anisotropyMapUv),b.push(R.clearcoatMapUv),b.push(R.clearcoatNormalMapUv),b.push(R.clearcoatRoughnessMapUv),b.push(R.diffuseRoughnessMapUv),b.push(R.iridescenceMapUv),b.push(R.iridescenceThicknessMapUv),b.push(R.sheenColorMapUv),b.push(R.sheenRoughnessMapUv),b.push(R.specularMapUv),b.push(R.specularColorMapUv),b.push(R.specularIntensityMapUv),b.push(R.transmissionMapUv),b.push(R.thicknessMapUv),b.push(R.combine),b.push(R.fogExp2),b.push(R.sizeAttenuation),b.push(R.morphTargetsCount),b.push(R.numSunLights),b.push(R.numDirLights),b.push(R.numPointLights),b.push(R.numSpotLights),b.push(R.numSpotLightMaps),b.push(R.numHemiLights),b.push(R.numRectAreaLights),b.push(R.numSunLightShadows),b.push(R.numDirLightShadows),b.push(R.numPointLightShadows),b.push(R.numSpotLightShadows),b.push(R.numSpotLightShadowsWithMaps),b.push(R.numLightProbes),b.push(R.numLightProbeGrids),b.push(R.shadowMapType),b.push(R.toneMapping),b.push(R.numClippingPlanes),b.push(R.numClipIntersection),b.push(R.depthPacking)}function v(b,R){a.disableAll(),R.instancing&&a.enable(0),R.instancingColor&&a.enable(1),R.instancingMorph&&a.enable(2),R.matcap&&a.enable(3),R.envMap&&a.enable(4),R.normalMapObjectSpace&&a.enable(5),R.normalMapTangentSpace&&a.enable(6),R.clearcoat&&a.enable(7),R.iridescence&&a.enable(8),R.alphaTest&&a.enable(9),R.vertexColors&&a.enable(10),R.vertexAlphas&&a.enable(11),R.vertexUv1s&&a.enable(12),R.vertexUv2s&&a.enable(13),R.vertexUv3s&&a.enable(14),R.vertexTangents&&a.enable(15),R.anisotropy&&a.enable(16),R.alphaHash&&a.enable(17),R.batching&&a.enable(18),R.dispersion&&a.enable(19),R.retroreflection&&a.enable(24),R.diffuseRoughness&&a.enable(25),R.batchingColor&&a.enable(20),R.gradientMap&&a.enable(21),R.packedNormalMap&&a.enable(22),R.vertexNormals&&a.enable(23),b.push(a.mask),a.disableAll(),R.fog&&a.enable(0),R.useFog&&a.enable(1),R.flatShading&&a.enable(2),R.logarithmicDepthBuffer&&a.enable(3),R.reversedDepthBuffer&&a.enable(4),R.skinning&&a.enable(5),R.morphTargets&&a.enable(6),R.morphNormals&&a.enable(7),R.morphColors&&a.enable(8),R.premultipliedAlpha&&a.enable(9),R.shadowMapEnabled&&a.enable(10),R.doubleSided&&a.enable(11),R.flipSided&&a.enable(12),R.useDepthPacking&&a.enable(13),R.dithering&&a.enable(14),R.transmission&&a.enable(15),R.sheen&&a.enable(16),R.opaque&&a.enable(17),R.pointsUvs&&a.enable(18),R.decodeVideoTexture&&a.enable(19),R.decodeVideoTextureEmissive&&a.enable(20),R.alphaToCoverage&&a.enable(21),R.numLightProbeGrids>0&&a.enable(22),R.hasPositionAttribute&&a.enable(23),b.push(a.mask)}function w(b){let R=g[b.type],X;if(R){let z=ei[R];X=cd.clone(z.uniforms)}else X=b.uniforms;return X}function P(b,R){let X=d.get(R);return X!==void 0?++X.usedTimes:(X=new Fy(n,R,b,s),f.push(X),d.set(R,X)),X}function E(b){if(--b.usedTimes===0){let R=f.indexOf(b);f[R]=f[f.length-1],f.pop(),d.delete(b.cacheKey),b.destroy()}}function L(b){c.remove(b)}function N(){c.dispose()}return{getParameters:M,getProgramCacheKey:S,getUniforms:w,acquireProgram:P,releaseProgram:E,releaseShaderCache:L,programs:f,dispose:N}}function zy(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let c=n.get(a);return c===void 0&&(c={},n.set(a,c)),c}function i(a){n.delete(a)}function s(a,c,h){n.get(a)[c]=h}function o(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:o}}function Hy(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Pd(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Id(){let n=[],t=0,e=[],i=[],s=[];function o(){t=0,e.length=0,i.length=0,s.length=0}function a(g){let x=0;return g.isInstancedMesh&&(x+=2),g.isSkinnedMesh&&(x+=1),x}function c(g,x,M,S,y,v){let w=n[t];return w===void 0?(w={id:g.id,object:g,geometry:x,material:M,materialVariant:a(g),groupOrder:S,renderOrder:g.renderOrder,z:y,group:v},n[t]=w):(w.id=g.id,w.object=g,w.geometry=x,w.material=M,w.materialVariant=a(g),w.groupOrder=S,w.renderOrder=g.renderOrder,w.z=y,w.group=v),t++,w}function h(g,x,M,S,y,v,w){w.reversedDepth===!0&&(y=-y);let P=c(g,x,M,S,y,v);M.transmission>0?i.push(P):M.transparent===!0?s.push(P):e.push(P)}function f(g,x,M,S,y,v){let w=c(g,x,M,S,y,v);M.transmission>0?i.unshift(w):M.transparent===!0?s.unshift(w):e.unshift(w)}function d(g,x){e.length>1&&e.sort(g||Hy),i.length>1&&i.sort(x||Pd),s.length>1&&s.sort(x||Pd)}function m(){for(let g=t,x=n.length;g<x;g++){let M=n[g];if(M.id===null)break;M.id=null,M.object=null,M.geometry=null,M.material=null,M.group=null}}return{opaque:e,transmissive:i,transparent:s,init:o,push:h,unshift:f,finish:m,sort:d}}function Gy(){let n=new WeakMap;function t(i,s){let o=n.get(i),a;return o===void 0?(a=new Id,n.set(i,[a])):s>=o.length?(a=new Id,o.push(a)):a=o[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function Vy(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new G,color:new Xt};break;case"SpotLight":e={position:new G,direction:new G,color:new Xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new G,color:new Xt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new G,skyColor:new Xt,groundColor:new Xt};break;case"RectAreaLight":e={color:new Xt,position:new G,halfWidth:new G,halfHeight:new G};break}return n[t.id]=e,e}}}function Xy(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}function Yy(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function qy(n){let t=new Vy,e=Xy(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let f=0;f<9;f++)i.probe.push(new G);let s=new G,o=new te,a=new te;function c(f){let d=0,m=0,g=0;for(let K=0;K<9;K++)i.probe[K].set(0,0,0);let x=0,M=0,S=0,y=0,v=0,w=0,P=0,E=0,L=0,N=0,b=0,R=0,X=0,z=0;f.sort(Yy);for(let K=0,et=f.length;K<et;K++){let k=f[K],tt=k.color,at=k.intensity,$=k.distance,mt=null;if(k.shadow&&k.shadow.map&&(k.shadow.map.texture.format===Vi?mt=k.shadow.map.texture:mt=k.shadow.map.depthTexture||k.shadow.map.texture),k.isAmbientLight)d+=tt.r*at,m+=tt.g*at,g+=tt.b*at;else if(k.isLightProbe){for(let Q=0;Q<9;Q++)i.probe[Q].addScaledVector(k.sh.coefficients[Q],at);z++}else if(k.isSunLight){let Q=t.get(k);if(Q.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let ct=k.shadow,dt=e.get(k);dt.shadowIntensity=ct.intensity,dt.shadowBias=ct.bias,dt.shadowNormalBias=ct.normalBias,dt.shadowRadius=ct.radius,dt.shadowMapSize.copy(ct.mapSize).multiply(ct.getFrameExtents()),i.sunShadow[M]=dt,i.sunShadowMap[M]=mt;let Ot=ct.getViewportCount();for(let Jt=0;Jt<Ot;Jt++)i.sunShadowMatrix[S+Jt]=ct.getMatrix(Jt),i.sunShadowCascade[S+Jt]=ct._cascadeData[Jt];S+=Ot,M++}i.sun[x]=Q,x++}else if(k.isDirectionalLight){let Q=t.get(k);if(Q.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let ct=k.shadow,dt=e.get(k);dt.shadowIntensity=ct.intensity,dt.shadowBias=ct.bias,dt.shadowNormalBias=ct.normalBias,dt.shadowRadius=ct.radius,dt.shadowMapSize=ct.mapSize,i.directionalShadow[y]=dt,i.directionalShadowMap[y]=mt,i.directionalShadowMatrix[y]=k.shadow.matrix,L++}i.directional[y]=Q,y++}else if(k.isSpotLight){let Q=t.get(k);Q.position.setFromMatrixPosition(k.matrixWorld),Q.color.copy(tt).multiplyScalar(at),Q.distance=$,Q.coneCos=Math.cos(k.angle),Q.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),Q.decay=k.decay,i.spot[w]=Q;let ct=k.shadow;if(k.map&&(i.spotLightMap[R]=k.map,R++,ct.updateMatrices(k),k.castShadow&&X++),i.spotLightMatrix[w]=ct.matrix,k.castShadow){let dt=e.get(k);dt.shadowIntensity=ct.intensity,dt.shadowBias=ct.bias,dt.shadowNormalBias=ct.normalBias,dt.shadowRadius=ct.radius,dt.shadowMapSize=ct.mapSize,i.spotShadow[w]=dt,i.spotShadowMap[w]=mt,b++}w++}else if(k.isRectAreaLight){let Q=t.get(k);Q.color.copy(tt).multiplyScalar(at),Q.halfWidth.set(k.width*.5,0,0),Q.halfHeight.set(0,k.height*.5,0),i.rectArea[P]=Q,P++}else if(k.isPointLight){let Q=t.get(k);if(Q.color.copy(k.color).multiplyScalar(k.intensity),Q.distance=k.distance,Q.decay=k.decay,k.castShadow){let ct=k.shadow,dt=e.get(k);dt.shadowIntensity=ct.intensity,dt.shadowBias=ct.bias,dt.shadowNormalBias=ct.normalBias,dt.shadowRadius=ct.radius,dt.shadowMapSize=ct.mapSize,dt.shadowCameraNear=ct.camera.near,dt.shadowCameraFar=ct.camera.far,i.pointShadow[v]=dt,i.pointShadowMap[v]=mt,i.pointShadowMatrix[v]=k.shadow.matrix,N++}i.point[v]=Q,v++}else if(k.isHemisphereLight){let Q=t.get(k);Q.skyColor.copy(k.color).multiplyScalar(at),Q.groundColor.copy(k.groundColor).multiplyScalar(at),i.hemi[E]=Q,E++}}P>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Pt.LTC_FLOAT_1,i.rectAreaLTC2=Pt.LTC_FLOAT_2):(i.rectAreaLTC1=Pt.LTC_HALF_1,i.rectAreaLTC2=Pt.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=m,i.ambient[2]=g;let V=i.hash;(V.sunLength!==x||V.directionalLength!==y||V.pointLength!==v||V.spotLength!==w||V.rectAreaLength!==P||V.hemiLength!==E||V.numSunShadows!==M||V.numDirectionalShadows!==L||V.numPointShadows!==N||V.numSpotShadows!==b||V.numSpotMaps!==R||V.numLightProbes!==z)&&(i.sun.length=x,i.directional.length=y,i.spot.length=w,i.rectArea.length=P,i.point.length=v,i.hemi.length=E,i.sunShadow.length=M,i.sunShadowMap.length=M,i.sunShadowMatrix.length=S,i.sunShadowCascade.length=S,i.directionalShadow.length=L,i.directionalShadowMap.length=L,i.directionalShadowMatrix.length=L,i.pointShadow.length=N,i.pointShadowMap.length=N,i.pointShadowMatrix.length=N,i.spotShadow.length=b,i.spotShadowMap.length=b,i.spotLightMatrix.length=b+R-X,i.spotLightMap.length=R,i.numSpotLightShadowsWithMaps=X,i.numLightProbes=z,V.sunLength=x,V.directionalLength=y,V.pointLength=v,V.spotLength=w,V.rectAreaLength=P,V.hemiLength=E,V.numSunShadows=M,V.numDirectionalShadows=L,V.numPointShadows=N,V.numSpotShadows=b,V.numSpotMaps=R,V.numLightProbes=z,i.version=Wy++)}function h(f,d){let m=0,g=0,x=0,M=0,S=0,y=0,v=d.matrixWorldInverse;for(let w=0,P=f.length;w<P;w++){let E=f[w];if(E.isSunLight){let L=i.sun[m];L.direction.setFromMatrixPosition(E.matrixWorld),L.direction.transformDirection(v),m++}else if(E.isDirectionalLight){let L=i.directional[g];L.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),L.direction.sub(s),L.direction.transformDirection(v),g++}else if(E.isSpotLight){let L=i.spot[M];L.position.setFromMatrixPosition(E.matrixWorld),L.position.applyMatrix4(v),L.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),L.direction.sub(s),L.direction.transformDirection(v),M++}else if(E.isRectAreaLight){let L=i.rectArea[S];L.position.setFromMatrixPosition(E.matrixWorld),L.position.applyMatrix4(v),a.identity(),o.copy(E.matrixWorld),o.premultiply(v),a.extractRotation(o),L.halfWidth.set(E.width*.5,0,0),L.halfHeight.set(0,E.height*.5,0),L.halfWidth.applyMatrix4(a),L.halfHeight.applyMatrix4(a),S++}else if(E.isPointLight){let L=i.point[x];L.position.setFromMatrixPosition(E.matrixWorld),L.position.applyMatrix4(v),x++}else if(E.isHemisphereLight){let L=i.hemi[y];L.direction.setFromMatrixPosition(E.matrixWorld),L.direction.transformDirection(v),y++}}}return{setup:c,setupView:h,state:i}}function Rd(n){let t=new qy(n),e=[],i=[],s=[];function o(m){d.camera=m,e.length=0,i.length=0,s.length=0}function a(m){m.isLightProbeGrid?s.push(m):e.push(m)}function c(m){i.push(m)}function h(){t.setup(e),s.sort((m,g)=>m.priority-g.priority||m.id-g.id)}function f(m){t.setupView(e,m)}let d={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:o,state:d,setupLights:h,setupLightsView:f,pushLight:a,pushShadow:c}}function Zy(n){let t=new WeakMap;function e(s,o=0){let a=t.get(s),c;return a===void 0?(c=new Rd(n),t.set(s,[c])):o>=a.length?(c=new Rd(n),a.push(c)):c=a[o],c}function i(){t=new WeakMap}return{get:e,dispose:i}}function Qy(n,t,e){let i=new Bi,s=new Ht,o=new Ht,a=new _e,c=new Sa,h=new ba,f={},d=e.maxTextureSize,m={[$n]:ln,[ln]:$n,[Ln]:Ln},g=new Zn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ht},radius:{value:4}},vertexShader:Jy,fragmentShader:Ky}),x=g.clone();x.defines.HORIZONTAL_PASS=1;let M=new Ye;M.setAttribute("position",new ke(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new qe(M,g),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=io;let v=this.type;this.render=function(N,b,R){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||N.length===0)return;this.type===bf&&(Bt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=io);let X=n.getRenderTarget(),z=n.getActiveCubeFace(),V=n.getActiveMipmapLevel(),K=n.state;K.setBlending(us),K.buffers.depth.getReversed()===!0?K.buffers.color.setClear(0,0,0,0):K.buffers.color.setClear(1,1,1,1),K.buffers.depth.setTest(!0),K.setScissorTest(!1);let et=v!==this.type;et&&b.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(tt=>tt.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,tt=N.length;k<tt;k++){let at=N[k],$=at.shadow;if($===void 0){Bt("WebGLShadowMap:",at,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;s.copy($.mapSize);let mt=$.getFrameExtents();s.multiply(mt),o.copy($.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(o.x=Math.floor(d/mt.x),s.x=o.x*mt.x,$.mapSize.x=o.x),s.y>d&&(o.y=Math.floor(d/mt.y),s.y=o.y*mt.y,$.mapSize.y=o.y));let Q=n.state.buffers.depth.getReversed();if($.camera._reversedDepth=Q,$.map===null||et===!0){if($.map!==null&&($.map.depthTexture!==null&&($.map.depthTexture.dispose(),$.map.depthTexture=null),$.map.dispose()),this.type===sr){if(at.isPointLight){Bt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}$.map=new En(s.x,s.y,{format:Vi,type:Vn,minFilter:ze,magFilter:ze,generateMipmaps:!1}),$.map.texture.name=at.name+".shadowMap",$.map.depthTexture=new _i(s.x,s.y,An),$.map.depthTexture.name=at.name+".shadowMapDepth",$.map.depthTexture.format=fi,$.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=Ie,$.map.depthTexture.magFilter=Ie}else at.isPointLight?($.map=new po(s.x),$.map.depthTexture=new Gr(s.x,Gn)):($.map=new En(s.x,s.y),$.map.depthTexture=new _i(s.x,s.y,Gn)),$.map.depthTexture.name=at.name+".shadowMap",$.map.depthTexture.format=fi,this.type===io?($.map.depthTexture.compareFunction=Q?ih:nh,$.map.depthTexture.minFilter=ze,$.map.depthTexture.magFilter=ze):($.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=Ie,$.map.depthTexture.magFilter=Ie);$.camera.updateProjectionMatrix()}$.map.isWebGLCubeRenderTarget!==!0&&($.map.width!==s.x||$.map.height!==s.y)&&$.map.setSize(s.x,s.y);let ct=$.map.isWebGLCubeRenderTarget?6:$.getViewportCount();at.isPointLight!==!0&&$.updateMatrices(at,R);let dt=($.camera.layers.mask&4294967294)!==0?$.camera.layers:R.layers;for(let Ot=0;Ot<ct;Ot++){let Jt=$.getCamera(Ot);if(at.isPointLight){let nt=$.camera,wt=$.matrix,Lt=at.distance||nt.far;Lt!==nt.far&&(nt.far=Lt,nt.updateProjectionMatrix()),uo.setFromMatrixPosition(at.matrixWorld),nt.position.copy(uo),Sh.copy(nt.position),Sh.add($y[Ot]),nt.up.copy(jy[Ot]),nt.lookAt(Sh),nt.updateMatrixWorld(),wt.makeTranslation(-uo.x,-uo.y,-uo.z),Ld.multiplyMatrices(nt.projectionMatrix,nt.matrixWorldInverse),$._frustum.setFromProjectionMatrix(Ld,nt.coordinateSystem,nt.reversedDepth)}if($.map.isWebGLCubeRenderTarget)n.setRenderTarget($.map,Ot),n.clear();else{Ot===0&&(n.setRenderTarget($.map),n.clear());let nt=$.getViewport(Ot);a.set(o.x*nt.x,o.y*nt.y,o.x*nt.z,o.y*nt.w),K.viewport(a)}i=$.getFrustum(Ot),E(b,R,Jt,at,dt,this.type)}$.isPointLightShadow!==!0&&this.type===sr&&w($,R),$.needsUpdate=!1}v=this.type,y.needsUpdate=!1,n.setRenderTarget(X,z,V)};function w(N,b){let R=t.update(S);g.defines.VSM_SAMPLES!==N.blurSamples&&(g.defines.VSM_SAMPLES=N.blurSamples,x.defines.VSM_SAMPLES=N.blurSamples,g.needsUpdate=!0,x.needsUpdate=!0),N.mapPass===null?N.mapPass=new En(s.x,s.y,{format:Vi,type:Vn}):(N.mapPass.width!==N.map.width||N.mapPass.height!==N.map.height)&&N.mapPass.setSize(N.map.width,N.map.height),g.uniforms.shadow_pass.value=N.map.depthTexture,g.uniforms.resolution.value.set(N.map.width,N.map.height),g.uniforms.radius.value=N.radius,n.setRenderTarget(N.mapPass),n.clear(),n.renderBufferDirect(b,null,R,g,S,null),x.uniforms.shadow_pass.value=N.mapPass.texture,x.uniforms.resolution.value.set(N.map.width,N.map.height),x.uniforms.radius.value=N.radius,n.setRenderTarget(N.map),n.clear(),n.renderBufferDirect(b,null,R,x,S,null)}function P(N,b,R,X){let z=null,V=R.isPointLight===!0?N.customDistanceMaterial:N.customDepthMaterial;if(V!==void 0)z=V;else if(z=R.isPointLight===!0?h:c,n.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){let K=z.uuid,et=b.uuid,k=f[K];k===void 0&&(k={},f[K]=k);let tt=k[et];tt===void 0&&(tt=z.clone(),k[et]=tt,b.addEventListener("dispose",L)),z=tt}if(z.visible=b.visible,z.wireframe=b.wireframe,X===sr?z.side=b.shadowSide!==null?b.shadowSide:b.side:z.side=b.shadowSide!==null?b.shadowSide:m[b.side],z.alphaMap=b.alphaMap,z.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,z.map=b.map,z.clipShadows=b.clipShadows,z.clippingPlanes=b.clippingPlanes,z.clipIntersection=b.clipIntersection,z.displacementMap=b.displacementMap,z.displacementScale=b.displacementScale,z.displacementBias=b.displacementBias,z.wireframeLinewidth=b.wireframeLinewidth,z.linewidth=b.linewidth,R.isPointLight===!0&&z.isMeshDistanceMaterial===!0){let K=n.properties.get(z);K.light=R}return z}function E(N,b,R,X,z,V){if(N.visible===!1)return;if(N.layers.test(z)&&(N.isMesh||N.isLine||N.isPoints)&&(N.castShadow||N.receiveShadow&&V===sr)&&(!N.frustumCulled||N.intersectsFrustum(i))){N.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,N.matrixWorld);let k=t.update(N),tt=N.material;if(Array.isArray(tt)){let at=k.groups;for(let $=0,mt=at.length;$<mt;$++){let Q=at[$],ct=tt[Q.materialIndex];if(ct&&ct.visible){let dt=P(N,ct,X,V);N.onBeforeShadow(n,N,b,R,k,dt,Q),n.renderBufferDirect(R,null,k,dt,N,Q),N.onAfterShadow(n,N,b,R,k,dt,Q)}}}else if(tt.visible){let at=P(N,tt,X,V);N.onBeforeShadow(n,N,b,R,k,at,null),n.renderBufferDirect(R,null,k,at,N,null),N.onAfterShadow(n,N,b,R,k,at,null)}}let et=N.children;for(let k=0,tt=et.length;k<tt;k++)E(et[k],b,R,X,z,V)}function L(N){N.target.removeEventListener("dispose",L);for(let R in f){let X=f[R],z=N.target.uuid;z in X&&(X[z].dispose(),delete X[z])}}}function tv(n,t){function e(){let U=!1,ot=new _e,j=null,Mt=new _e(0,0,0,0);return{setMask:function(_t){j!==_t&&!U&&(n.colorMask(_t,_t,_t,_t),j=_t)},setLocked:function(_t){U=_t},setClear:function(_t,yt,Ut,ne,gt){gt===!0&&(_t*=ne,yt*=ne,Ut*=ne),ot.set(_t,yt,Ut,ne),Mt.equals(ot)===!1&&(n.clearColor(_t,yt,Ut,ne),Mt.copy(ot))},reset:function(){U=!1,j=null,Mt.set(-1,0,0,0)}}}function i(){let U=!1,ot=!1,j=null,Mt=null,_t=null;return{setReversed:function(yt){if(ot!==yt){let Ut=t.get("EXT_clip_control");yt?Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.ZERO_TO_ONE_EXT):Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.NEGATIVE_ONE_TO_ONE_EXT),ot=yt;let ne=_t;_t=null,this.setClear(ne)}},getReversed:function(){return ot},setTest:function(yt){yt?Ct(n.DEPTH_TEST):Qt(n.DEPTH_TEST)},setMask:function(yt){j!==yt&&!U&&(n.depthMask(yt),j=yt)},setFunc:function(yt){if(ot&&(yt=id[yt]),Mt!==yt){switch(yt){case la:n.depthFunc(n.NEVER);break;case ca:n.depthFunc(n.ALWAYS);break;case ha:n.depthFunc(n.LESS);break;case zs:n.depthFunc(n.LEQUAL);break;case ua:n.depthFunc(n.EQUAL);break;case fa:n.depthFunc(n.GEQUAL);break;case da:n.depthFunc(n.GREATER);break;case pa:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Mt=yt}},setLocked:function(yt){U=yt},setClear:function(yt){_t!==yt&&(_t=yt,ot&&(yt=1-yt),n.clearDepth(yt))},reset:function(){U=!1,j=null,Mt=null,_t=null,ot=!1}}}function s(){let U=!1,ot=null,j=null,Mt=null,_t=null,yt=null,Ut=null,ne=null,gt=null;return{setTest:function(zt){U||(zt?Ct(n.STENCIL_TEST):Qt(n.STENCIL_TEST))},setMask:function(zt){ot!==zt&&!U&&(n.stencilMask(zt),ot=zt)},setFunc:function(zt,ee,At){(j!==zt||Mt!==ee||_t!==At)&&(n.stencilFunc(zt,ee,At),j=zt,Mt=ee,_t=At)},setOp:function(zt,ee,At){(yt!==zt||Ut!==ee||ne!==At)&&(n.stencilOp(zt,ee,At),yt=zt,Ut=ee,ne=At)},setLocked:function(zt){U=zt},setClear:function(zt){gt!==zt&&(n.clearStencil(zt),gt=zt)},reset:function(){U=!1,ot=null,j=null,Mt=null,_t=null,yt=null,Ut=null,ne=null,gt=null}}}let o=new e,a=new i,c=new s,h={},f=new WeakMap,d={},m={},g={},x=new WeakMap,M=[],S=null,y=!1,v=null,w=null,P=null,E=null,L=null,N=null,b=null,R=new Xt(0,0,0),X=0,z=!1,V=null,K=null,et=null,k=null,tt=null,at=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),$=!1,mt=0,Q=n.getParameter(n.VERSION);Q.indexOf("WebGL")!==-1?(mt=parseFloat(/^WebGL (\d)/.exec(Q)[1]),$=mt>=1):Q.indexOf("OpenGL ES")!==-1&&(mt=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),$=mt>=2);let ct=null,dt={},Ot=n.getParameter(n.SCISSOR_BOX),Jt=n.getParameter(n.VIEWPORT),nt=new _e().fromArray(Ot),wt=new _e().fromArray(Jt);function Lt(U,ot,j,Mt){let _t=new Uint8Array(4),yt=n.createTexture();n.bindTexture(U,yt),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ut=0;Ut<j;Ut++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(ot,0,n.RGBA,1,1,Mt,0,n.RGBA,n.UNSIGNED_BYTE,_t):n.texImage2D(ot+Ut,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,_t);return yt}let Gt={};Gt[n.TEXTURE_2D]=Lt(n.TEXTURE_2D,n.TEXTURE_2D,1),Gt[n.TEXTURE_CUBE_MAP]=Lt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Gt[n.TEXTURE_2D_ARRAY]=Lt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Gt[n.TEXTURE_3D]=Lt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),o.setClear(0,0,0,1),a.setClear(1),c.setClear(0),Ct(n.DEPTH_TEST),a.setFunc(zs),$e(!1),Se(Dc),Ct(n.CULL_FACE),Fe(us);function Ct(U){d[U]!==!0&&(n.enable(U),d[U]=!0)}function Qt(U){d[U]!==!1&&(n.disable(U),d[U]=!1)}function we(U,ot){return g[U]!==ot?(n.bindFramebuffer(U,ot),g[U]=ot,U===n.DRAW_FRAMEBUFFER&&(g[n.FRAMEBUFFER]=ot),U===n.FRAMEBUFFER&&(g[n.DRAW_FRAMEBUFFER]=ot),!0):!1}function kt(U,ot){let j=M,Mt=!1;if(U){j=x.get(ot),j===void 0&&(j=[],x.set(ot,j));let _t=U.textures;if(j.length!==_t.length||j[0]!==n.COLOR_ATTACHMENT0){for(let yt=0,Ut=_t.length;yt<Ut;yt++)j[yt]=n.COLOR_ATTACHMENT0+yt;j.length=_t.length,Mt=!0}}else j[0]!==n.BACK&&(j[0]=n.BACK,Mt=!0);Mt&&n.drawBuffers(j)}function ue(U){return S!==U?(n.useProgram(U),S=U,!0):!1}let ge={[fs]:n.FUNC_ADD,[Ef]:n.FUNC_SUBTRACT,[Af]:n.FUNC_REVERSE_SUBTRACT};ge[wf]=n.MIN,ge[Cf]=n.MAX;let ae={[Pf]:n.ZERO,[If]:n.ONE,[Rf]:n.SRC_COLOR,[Bc]:n.SRC_ALPHA,[Uf]:n.SRC_ALPHA_SATURATE,[Of]:n.DST_COLOR,[Nf]:n.DST_ALPHA,[Lf]:n.ONE_MINUS_SRC_COLOR,[kc]:n.ONE_MINUS_SRC_ALPHA,[Ff]:n.ONE_MINUS_DST_COLOR,[Df]:n.ONE_MINUS_DST_ALPHA,[Bf]:n.CONSTANT_COLOR,[kf]:n.ONE_MINUS_CONSTANT_COLOR,[zf]:n.CONSTANT_ALPHA,[Hf]:n.ONE_MINUS_CONSTANT_ALPHA};function Fe(U,ot,j,Mt,_t,yt,Ut,ne,gt,zt){if(U===us){y===!0&&(Qt(n.BLEND),y=!1);return}if(y===!1&&(Ct(n.BLEND),y=!0),U!==Tf){if(U!==v||zt!==z){if((w!==fs||L!==fs)&&(n.blendEquation(n.FUNC_ADD),w=fs,L=fs),zt)switch(U){case rr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Oc:n.blendFunc(n.ONE,n.ONE);break;case Fc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Uc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Zt("WebGLState: Invalid blending: ",U);break}else switch(U){case rr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Oc:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Fc:Zt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Uc:Zt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Zt("WebGLState: Invalid blending: ",U);break}P=null,E=null,N=null,b=null,R.set(0,0,0),X=0,v=U,z=zt}return}_t=_t||ot,yt=yt||j,Ut=Ut||Mt,(ot!==w||_t!==L)&&(n.blendEquationSeparate(ge[ot],ge[_t]),w=ot,L=_t),(j!==P||Mt!==E||yt!==N||Ut!==b)&&(n.blendFuncSeparate(ae[j],ae[Mt],ae[yt],ae[Ut]),P=j,E=Mt,N=yt,b=Ut),(ne.equals(R)===!1||gt!==X)&&(n.blendColor(ne.r,ne.g,ne.b,gt),R.copy(ne),X=gt),v=U,z=!1}function Ce(U,ot){U.side===Ln?Qt(n.CULL_FACE):Ct(n.CULL_FACE);let j=U.side===ln;ot&&(j=!j),$e(j),U.blending===rr&&U.transparent===!1?Fe(us):Fe(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),o.setMask(U.colorWrite);let Mt=U.stencilWrite;c.setTest(Mt),Mt&&(c.setMask(U.stencilWriteMask),c.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),c.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Ne(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?Ct(n.SAMPLE_ALPHA_TO_COVERAGE):Qt(n.SAMPLE_ALPHA_TO_COVERAGE)}function $e(U){V!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),V=U)}function Se(U){U!==Mf?(Ct(n.CULL_FACE),U!==K&&(U===Dc?n.cullFace(n.BACK):U===Sf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Qt(n.CULL_FACE),K=U}function wn(U){U!==et&&($&&n.lineWidth(U),et=U)}function Ne(U,ot,j){U?(Ct(n.POLYGON_OFFSET_FILL),(k!==ot||tt!==j)&&(k=ot,tt=j,a.getReversed()&&(ot=-ot,j=-j),n.polygonOffset(ot,j))):Qt(n.POLYGON_OFFSET_FILL)}function cn(U){U?Ct(n.SCISSOR_TEST):Qt(n.SCISSOR_TEST)}function hn(U){U===void 0&&(U=n.TEXTURE0+at-1),ct!==U&&(n.activeTexture(U),ct=U)}function un(U,ot,j){j===void 0&&(ct===null?j=n.TEXTURE0+at-1:j=ct);let Mt=dt[j];Mt===void 0&&(Mt={type:void 0,texture:void 0},dt[j]=Mt),(Mt.type!==U||Mt.texture!==ot)&&(ct!==j&&(n.activeTexture(j),ct=j),n.bindTexture(U,ot||Gt[U]),Mt.type=U,Mt.texture=ot)}function H(){let U=dt[ct];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function fn(){try{n.compressedTexImage2D(...arguments)}catch(U){Zt("WebGLState:",U)}}function ve(){try{n.compressedTexImage3D(...arguments)}catch(U){Zt("WebGLState:",U)}}function Me(){try{n.texSubImage2D(...arguments)}catch(U){Zt("WebGLState:",U)}}function Et(){try{n.texSubImage3D(...arguments)}catch(U){Zt("WebGLState:",U)}}function Pe(){try{n.compressedTexSubImage2D(...arguments)}catch(U){Zt("WebGLState:",U)}}function Vt(){try{n.compressedTexSubImage3D(...arguments)}catch(U){Zt("WebGLState:",U)}}function qt(){try{n.texStorage2D(...arguments)}catch(U){Zt("WebGLState:",U)}}function D(){try{n.texStorage3D(...arguments)}catch(U){Zt("WebGLState:",U)}}function A(){try{n.texImage2D(...arguments)}catch(U){Zt("WebGLState:",U)}}function q(){try{n.texImage3D(...arguments)}catch(U){Zt("WebGLState:",U)}}function pt(U){return m[U]!==void 0?m[U]:n.getParameter(U)}function lt(U,ot){m[U]!==ot&&(n.pixelStorei(U,ot),m[U]=ot)}function xt(U){nt.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),nt.copy(U))}function St(U){wt.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),wt.copy(U))}function it(U,ot){let j=f.get(ot);j===void 0&&(j=new WeakMap,f.set(ot,j));let Mt=j.get(U);Mt===void 0&&(Mt=n.getUniformBlockIndex(ot,U.name),n.uniformBlockBinding(ot,Mt,Mt),j.set(U,Mt))}function st(U,ot,j){let _t=f.get(ot).get(U);h[_t]!==j&&(n.bindBufferBase(n.UNIFORM_BUFFER,_t,j),h[_t]=j)}function vt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),d={},m={},ct=null,dt={},g={},h={},x=new WeakMap,M=[],S=null,y=!1,v=null,w=null,P=null,E=null,L=null,N=null,b=null,R=new Xt(0,0,0),X=0,z=!1,V=null,K=null,et=null,k=null,tt=null,nt.set(0,0,n.canvas.width,n.canvas.height),wt.set(0,0,n.canvas.width,n.canvas.height),o.reset(),a.reset(),c.reset()}return{buffers:{color:o,depth:a,stencil:c},enable:Ct,disable:Qt,bindFramebuffer:we,drawBuffers:kt,useProgram:ue,setBlending:Fe,setMaterial:Ce,setFlipSided:$e,setCullFace:Se,setLineWidth:wn,setPolygonOffset:Ne,setScissorTest:cn,activeTexture:hn,bindTexture:un,unbindTexture:H,compressedTexImage2D:fn,compressedTexImage3D:ve,texImage2D:A,texImage3D:q,pixelStorei:lt,getParameter:pt,updateUBOMapping:it,uniformBlockBinding:st,texStorage2D:qt,texStorage3D:D,texSubImage2D:Me,texSubImage3D:Et,compressedTexSubImage2D:Pe,compressedTexSubImage3D:Vt,scissor:xt,viewport:St,reset:vt}}function ev(n,t,e,i,s,o,a){let c=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),f=new Ht,d=new WeakMap,m=new Set,g,x=new WeakMap,M=new Set,S=new FinalizationRegistry(D=>M.delete(D)),y=!1;try{y=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(D,A){return y?new OffscreenCanvas(D,A):Vs("canvas")}function w(D,A,q){let pt=1,lt=qt(D);if((lt.width>q||lt.height>q)&&(pt=q/Math.max(lt.width,lt.height)),pt<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let xt=Math.floor(pt*lt.width),St=Math.floor(pt*lt.height);g===void 0&&(g=v(xt,St));let it=A?v(xt,St):g;return it.width=xt,it.height=St,it.getContext("2d").drawImage(D,0,0,xt,St),Bt("WebGLRenderer: Texture has been resized from ("+lt.width+"x"+lt.height+") to ("+xt+"x"+St+")."),it}else return"data"in D&&Bt("WebGLRenderer: Image in DataTexture is too big ("+lt.width+"x"+lt.height+")."),D;return D}function P(D){return D.generateMipmaps}function E(D){n.generateMipmap(D)}function L(D){return D.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?n.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function N(D,A,q,pt,lt,xt=!1){if(D!==null){if(n[D]!==void 0)return n[D];Bt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let St;pt&&(St=t.get("EXT_texture_norm16"),St||Bt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let it=A;if(A===n.RED&&(q===n.FLOAT&&(it=n.R32F),q===n.HALF_FLOAT&&(it=n.R16F),q===n.UNSIGNED_BYTE&&(it=n.R8),q===n.UNSIGNED_SHORT&&St&&(it=St.R16_EXT),q===n.SHORT&&St&&(it=St.R16_SNORM_EXT)),A===n.RED_INTEGER&&(q===n.UNSIGNED_BYTE&&(it=n.R8UI),q===n.UNSIGNED_SHORT&&(it=n.R16UI),q===n.UNSIGNED_INT&&(it=n.R32UI),q===n.BYTE&&(it=n.R8I),q===n.SHORT&&(it=n.R16I),q===n.INT&&(it=n.R32I)),A===n.RG&&(q===n.FLOAT&&(it=n.RG32F),q===n.HALF_FLOAT&&(it=n.RG16F),q===n.UNSIGNED_BYTE&&(it=n.RG8),q===n.UNSIGNED_SHORT&&St&&(it=St.RG16_EXT),q===n.SHORT&&St&&(it=St.RG16_SNORM_EXT)),A===n.RG_INTEGER&&(q===n.UNSIGNED_BYTE&&(it=n.RG8UI),q===n.UNSIGNED_SHORT&&(it=n.RG16UI),q===n.UNSIGNED_INT&&(it=n.RG32UI),q===n.BYTE&&(it=n.RG8I),q===n.SHORT&&(it=n.RG16I),q===n.INT&&(it=n.RG32I)),A===n.RGB_INTEGER&&(q===n.UNSIGNED_BYTE&&(it=n.RGB8UI),q===n.UNSIGNED_SHORT&&(it=n.RGB16UI),q===n.UNSIGNED_INT&&(it=n.RGB32UI),q===n.BYTE&&(it=n.RGB8I),q===n.SHORT&&(it=n.RGB16I),q===n.INT&&(it=n.RGB32I)),A===n.RGBA_INTEGER&&(q===n.UNSIGNED_BYTE&&(it=n.RGBA8UI),q===n.UNSIGNED_SHORT&&(it=n.RGBA16UI),q===n.UNSIGNED_INT&&(it=n.RGBA32UI),q===n.BYTE&&(it=n.RGBA8I),q===n.SHORT&&(it=n.RGBA16I),q===n.INT&&(it=n.RGBA32I)),A===n.RGB&&(q===n.UNSIGNED_SHORT&&St&&(it=St.RGB16_EXT),q===n.SHORT&&St&&(it=St.RGB16_SNORM_EXT),q===n.UNSIGNED_INT_5_9_9_9_REV&&(it=n.RGB9_E5),q===n.UNSIGNED_INT_10F_11F_11F_REV&&(it=n.R11F_G11F_B10F)),A===n.RGBA){let st=xt?Ir:se.getTransfer(lt);q===n.FLOAT&&(it=n.RGBA32F),q===n.HALF_FLOAT&&(it=n.RGBA16F),q===n.UNSIGNED_BYTE&&(it=st===pe?n.SRGB8_ALPHA8:n.RGBA8),q===n.UNSIGNED_SHORT&&St&&(it=St.RGBA16_EXT),q===n.SHORT&&St&&(it=St.RGBA16_SNORM_EXT),q===n.UNSIGNED_SHORT_4_4_4_4&&(it=n.RGBA4),q===n.UNSIGNED_SHORT_5_5_5_1&&(it=n.RGB5_A1)}return(it===n.R16F||it===n.R32F||it===n.RG16F||it===n.RG32F||it===n.RGBA16F||it===n.RGBA32F)&&t.get("EXT_color_buffer_float"),it}function b(D,A){let q;return D?A===null||A===Gn||A===ms?q=n.DEPTH24_STENCIL8:A===An?q=n.DEPTH32F_STENCIL8:A===lr&&(q=n.DEPTH24_STENCIL8,Bt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Gn||A===ms?q=n.DEPTH_COMPONENT24:A===An?q=n.DEPTH_COMPONENT32F:A===lr&&(q=n.DEPTH_COMPONENT16),q}function R(D,A){return P(D)===!0||D.isFramebufferTexture&&D.minFilter!==Ie&&D.minFilter!==ze?Math.log2(Math.max(A.width,A.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?A.mipmaps.length:1}function X(D){let A=new WeakRef(D);i.get(D).__ref=A,M.add(A),S.register(D,A,A)}function z(D){let A=i.get(D).__ref;A!==void 0&&(M.delete(A),S.unregister(A))}function V(D){et(D.target)}function K(D){k(D.target)}function et(D){D.removeEventListener("dispose",V),z(D),at(D),D.isVideoTexture&&d.delete(D),D.isHTMLTexture&&m.delete(D)}function k(D){D.removeEventListener("dispose",K),z(D),mt(D)}function tt(){for(let D of M){let A=D.deref();A!==void 0&&(A.isRenderTarget===!0?k(A):et(A))}M.clear(),m.clear()}function at(D){let A=i.get(D);if(A.__webglInit===void 0)return;let q=D.source,pt=x.get(q);if(pt){let lt=pt[A.__cacheKey];lt.usedTimes--,lt.usedTimes===0&&$(D),Object.keys(pt).length===0&&x.delete(q)}i.remove(D)}function $(D){let A=i.get(D);n.deleteTexture(A.__webglTexture);let q=D.source,pt=x.get(q);delete pt[A.__cacheKey],a.memory.textures--}function mt(D){let A=i.get(D);A.__depthDisposeCallback&&A.__depthDisposeCallback();let q=D.depthTexture;if(q&&q.renderTarget===D&&et(q),D.isWebGLCubeRenderTarget)for(let lt=0;lt<6;lt++){if(Array.isArray(A.__webglFramebuffer[lt]))for(let xt=0;xt<A.__webglFramebuffer[lt].length;xt++)n.deleteFramebuffer(A.__webglFramebuffer[lt][xt]);else n.deleteFramebuffer(A.__webglFramebuffer[lt]);A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer[lt])}else{if(Array.isArray(A.__webglFramebuffer))for(let lt=0;lt<A.__webglFramebuffer.length;lt++)n.deleteFramebuffer(A.__webglFramebuffer[lt]);else n.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&n.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let lt=0;lt<A.__webglColorRenderbuffer.length;lt++)A.__webglColorRenderbuffer[lt]&&n.deleteRenderbuffer(A.__webglColorRenderbuffer[lt]);A.__webglDepthRenderbuffer&&n.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let pt=D.textures;for(let lt=0,xt=pt.length;lt<xt;lt++){let St=i.get(pt[lt]);St.__webglTexture&&(n.deleteTexture(St.__webglTexture),a.memory.textures--),i.remove(pt[lt])}i.remove(D)}let Q=0;function ct(){Q=0}function dt(){return Q}function Ot(D){Q=D}function Jt(){let D=Q;return D>=s.maxTextures&&Bt("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+s.maxTextures),Q+=1,D}function nt(D){let A=[];return A.push(D.wrapS),A.push(D.wrapT),A.push(D.wrapR||0),A.push(D.magFilter),A.push(D.minFilter),A.push(D.anisotropy),A.push(D.internalFormat),A.push(D.format),A.push(D.type),A.push(D.generateMipmaps),A.push(D.mipmapsAutoUpdate),A.push(D.premultiplyAlpha),A.push(D.flipY),A.push(D.unpackAlignment),A.push(D.colorSpace),A.join()}function wt(D,A){let q=i.get(D);if(D.isVideoTexture&&Pe(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&q.__version!==D.version){let pt=D.image;if(pt===null)Bt("WebGLRenderer: Texture marked for update but no image data found.");else if(pt.complete===!1)Bt("WebGLRenderer: Texture marked for update but image is incomplete");else{Ce(q,D,A);return}}else D.isExternalTexture&&(q.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,q.__webglTexture,n.TEXTURE0+A)}function Lt(D,A){let q=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&q.__version!==D.version){Ce(q,D,A);return}else D.isExternalTexture&&(q.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,q.__webglTexture,n.TEXTURE0+A)}function Gt(D,A){let q=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&q.__version!==D.version){Ce(q,D,A);return}e.bindTexture(n.TEXTURE_3D,q.__webglTexture,n.TEXTURE0+A)}function Ct(D,A){let q=i.get(D);if(D.version>0&&q.__version!==D.version){$e(q,D,A);return}e.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture,n.TEXTURE0+A)}let Qt={[Ui]:n.REPEAT,[Pn]:n.CLAMP_TO_EDGE,[Hs]:n.MIRRORED_REPEAT},we={[Ie]:n.NEAREST,[Oa]:n.NEAREST_MIPMAP_NEAREST,[ps]:n.NEAREST_MIPMAP_LINEAR,[ze]:n.LINEAR,[ar]:n.LINEAR_MIPMAP_NEAREST,[Nn]:n.LINEAR_MIPMAP_LINEAR},kt={[Jf]:n.NEVER,[sh]:n.ALWAYS,[Kf]:n.LESS,[nh]:n.LEQUAL,[$f]:n.EQUAL,[ih]:n.GEQUAL,[jf]:n.GREATER,[Qf]:n.NOTEQUAL};function ue(D,A){if(A.type===An&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===ze||A.magFilter===ar||A.magFilter===ps||A.magFilter===Nn||A.minFilter===ze||A.minFilter===ar||A.minFilter===ps||A.minFilter===Nn)&&Bt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(D,n.TEXTURE_WRAP_S,Qt[A.wrapS]),n.texParameteri(D,n.TEXTURE_WRAP_T,Qt[A.wrapT]),(D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY)&&n.texParameteri(D,n.TEXTURE_WRAP_R,Qt[A.wrapR]),n.texParameteri(D,n.TEXTURE_MAG_FILTER,we[A.magFilter]),n.texParameteri(D,n.TEXTURE_MIN_FILTER,we[A.minFilter]),A.compareFunction&&(n.texParameteri(D,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(D,n.TEXTURE_COMPARE_FUNC,kt[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Ie||A.minFilter!==ps&&A.minFilter!==Nn||A.type===An&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){let q=t.get("EXT_texture_filter_anisotropic");n.texParameterf(D,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function ge(D,A){let q=!1;D.__webglInit===void 0&&(D.__webglInit=!0,A.addEventListener("dispose",V),X(A));let pt=A.source,lt=x.get(pt);lt===void 0&&(lt={},x.set(pt,lt));let xt=nt(A);if(xt!==D.__cacheKey){lt[xt]===void 0&&(lt[xt]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,q=!0),lt[xt].usedTimes++;let St=lt[D.__cacheKey];St!==void 0&&(lt[D.__cacheKey].usedTimes--,St.usedTimes===0&&$(A)),D.__cacheKey=xt,D.__webglTexture=lt[xt].texture}return q}function ae(D,A,q){return Math.floor(Math.floor(D/q)/A)}function Fe(D,A,q,pt){let xt=D.updateRanges;if(xt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,A.width,A.height,q,pt,A.data);else{xt.sort((U,ot)=>U.start-ot.start);let St=0;for(let U=1;U<xt.length;U++){let ot=xt[St],j=xt[U],Mt=ot.start+ot.count,_t=ae(j.start,A.width,4),yt=ae(ot.start,A.width,4);j.start<=Mt+1&&_t===yt&&ae(j.start+j.count-1,A.width,4)===_t?ot.count=Math.max(ot.count,j.start+j.count-ot.start):(++St,xt[St]=j)}xt.length=St+1;let it=e.getParameter(n.UNPACK_ROW_LENGTH),st=e.getParameter(n.UNPACK_SKIP_PIXELS),vt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,A.width);for(let U=0,ot=xt.length;U<ot;U++){let j=xt[U],Mt=Math.floor(j.start/4),_t=Math.ceil(j.count/4),yt=Mt%A.width,Ut=Math.floor(Mt/A.width),ne=_t,gt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,yt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Ut),e.texSubImage2D(n.TEXTURE_2D,0,yt,Ut,ne,gt,q,pt,A.data)}D.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,it),e.pixelStorei(n.UNPACK_SKIP_PIXELS,st),e.pixelStorei(n.UNPACK_SKIP_ROWS,vt)}}function Ce(D,A,q){let pt=n.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(pt=n.TEXTURE_2D_ARRAY),A.isData3DTexture&&(pt=n.TEXTURE_3D);let lt=ge(D,A),xt=A.source;e.bindTexture(pt,D.__webglTexture,n.TEXTURE0+q);let St=i.get(xt);if(xt.version!==St.__version||lt===!0){if(e.activeTexture(n.TEXTURE0+q),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let gt=se.getPrimaries(se.workingColorSpace),zt=A.colorSpace===Ei?null:se.getPrimaries(A.colorSpace),ee=A.colorSpace===Ei||gt===zt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee)}e.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment);let st=w(A.image,!1,s.maxTextureSize);st=Vt(A,st);let vt=o.convert(A.format,A.colorSpace),U=o.convert(A.type),ot=N(A.internalFormat,vt,U,A.normalized,A.colorSpace,A.isVideoTexture);ue(pt,A);let j,Mt=A.mipmaps,_t=A.isVideoTexture!==!0,yt=St.__version===void 0||lt===!0,Ut=xt.dataReady,ne=R(A,st);if(A.isDepthTexture)ot=b(A.format===Ti,A.type),yt&&(_t?e.texStorage2D(n.TEXTURE_2D,1,ot,st.width,st.height):e.texImage2D(n.TEXTURE_2D,0,ot,st.width,st.height,0,vt,U,null));else if(A.isDataTexture)if(Mt.length>0){_t&&yt&&e.texStorage2D(n.TEXTURE_2D,ne,ot,Mt[0].width,Mt[0].height);for(let gt=0,zt=Mt.length;gt<zt;gt++)j=Mt[gt],_t?Ut&&e.texSubImage2D(n.TEXTURE_2D,gt,0,0,j.width,j.height,vt,U,j.data):e.texImage2D(n.TEXTURE_2D,gt,ot,j.width,j.height,0,vt,U,j.data);A.generateMipmaps=!1}else _t?(yt&&e.texStorage2D(n.TEXTURE_2D,ne,ot,st.width,st.height),Ut&&Fe(A,st,vt,U)):e.texImage2D(n.TEXTURE_2D,0,ot,st.width,st.height,0,vt,U,st.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){_t&&yt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ne,ot,Mt[0].width,Mt[0].height,st.depth);for(let gt=0,zt=Mt.length;gt<zt;gt++)if(j=Mt[gt],A.format!==Dn)if(vt!==null)if(_t){if(Ut)if(A.layerUpdates.size>0){let ee=ph(j.width,j.height,A.format,A.type);for(let At of A.layerUpdates){let fe=j.data.subarray(At*ee/j.data.BYTES_PER_ELEMENT,(At+1)*ee/j.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,gt,0,0,At,j.width,j.height,1,vt,fe)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,gt,0,0,0,j.width,j.height,st.depth,vt,j.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,gt,ot,j.width,j.height,st.depth,0,j.data,0,0);else Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else _t?Ut&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,gt,0,0,0,j.width,j.height,st.depth,vt,U,j.data):e.texImage3D(n.TEXTURE_2D_ARRAY,gt,ot,j.width,j.height,st.depth,0,vt,U,j.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{_t&&yt&&e.texStorage2D(n.TEXTURE_2D,ne,ot,Mt[0].width,Mt[0].height);for(let gt=0,zt=Mt.length;gt<zt;gt++)j=Mt[gt],A.format!==Dn?vt!==null?_t?Ut&&e.compressedTexSubImage2D(n.TEXTURE_2D,gt,0,0,j.width,j.height,vt,j.data):e.compressedTexImage2D(n.TEXTURE_2D,gt,ot,j.width,j.height,0,j.data):Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):_t?Ut&&e.texSubImage2D(n.TEXTURE_2D,gt,0,0,j.width,j.height,vt,U,j.data):e.texImage2D(n.TEXTURE_2D,gt,ot,j.width,j.height,0,vt,U,j.data)}else if(A.isDataArrayTexture)if(_t){if(yt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ne,ot,st.width,st.height,st.depth),Ut)if(A.layerUpdates.size>0){let gt=ph(st.width,st.height,A.format,A.type);for(let zt of A.layerUpdates){let ee=st.data.subarray(zt*gt/st.data.BYTES_PER_ELEMENT,(zt+1)*gt/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,zt,st.width,st.height,1,vt,U,ee)}A.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,vt,U,st.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,ot,st.width,st.height,st.depth,0,vt,U,st.data);else if(A.isData3DTexture)_t?(yt&&e.texStorage3D(n.TEXTURE_3D,ne,ot,st.width,st.height,st.depth),Ut&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,vt,U,st.data)):e.texImage3D(n.TEXTURE_3D,0,ot,st.width,st.height,st.depth,0,vt,U,st.data);else if(A.isFramebufferTexture){if(yt)if(_t)e.texStorage2D(n.TEXTURE_2D,ne,ot,st.width,st.height);else{let gt=st.width,zt=st.height;for(let ee=0;ee<ne;ee++)e.texImage2D(n.TEXTURE_2D,ee,ot,gt,zt,0,vt,U,null),gt>>=1,zt>>=1}}else if(A.isHTMLTexture){if("texElementImage2D"in n){let gt=n.canvas;if(gt.hasAttribute("layoutsubtree")||gt.setAttribute("layoutsubtree","true"),st.parentNode!==gt){gt.appendChild(st),m.add(A),gt.onpaint=zt=>{let ee=zt.changedElements;for(let At of m)ee.includes(At.image)&&(At.needsUpdate=!0)},gt.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,st);else{let ee=n.RGBA,At=n.RGBA,fe=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,ee,At,fe,st)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Mt.length>0){if(_t&&yt){let gt=qt(Mt[0]);e.texStorage2D(n.TEXTURE_2D,ne,ot,gt.width,gt.height)}for(let gt=0,zt=Mt.length;gt<zt;gt++)j=Mt[gt],_t?Ut&&e.texSubImage2D(n.TEXTURE_2D,gt,0,0,vt,U,j):e.texImage2D(n.TEXTURE_2D,gt,ot,vt,U,j);A.generateMipmaps=!1}else if(_t){if(yt){let gt=qt(st);e.texStorage2D(n.TEXTURE_2D,ne,ot,gt.width,gt.height)}Ut&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,vt,U,st)}else e.texImage2D(n.TEXTURE_2D,0,ot,vt,U,st);P(A)&&A.mipmapsAutoUpdate===!0&&E(pt),St.__version=xt.version,A.onUpdate&&A.onUpdate(A)}D.__version=A.version}function $e(D,A,q){if(A.image.length!==6)return;let pt=ge(D,A),lt=A.source;e.bindTexture(n.TEXTURE_CUBE_MAP,D.__webglTexture,n.TEXTURE0+q);let xt=i.get(lt);if(lt.version!==xt.__version||pt===!0){e.activeTexture(n.TEXTURE0+q);let St=se.getPrimaries(se.workingColorSpace),it=A.colorSpace===Ei?null:se.getPrimaries(A.colorSpace),st=A.colorSpace===Ei||St===it?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,st);let vt=A.isCompressedTexture||A.image[0].isCompressedTexture,U=A.image[0]&&A.image[0].isDataTexture,ot=[];for(let At=0;At<6;At++)!vt&&!U?ot[At]=w(A.image[At],!0,s.maxCubemapSize):ot[At]=U?A.image[At].image:A.image[At],ot[At]=Vt(A,ot[At]);let j=ot[0],Mt=o.convert(A.format,A.colorSpace),_t=o.convert(A.type),yt=N(A.internalFormat,Mt,_t,A.normalized,A.colorSpace),Ut=A.isVideoTexture!==!0,ne=xt.__version===void 0||pt===!0,gt=lt.dataReady,zt=R(A,j);ue(n.TEXTURE_CUBE_MAP,A);let ee;if(A.isDepthTexture){if(yt=b(A.format===Ti,A.type),ne)if(Ut)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,yt,j.width,j.height);else for(let At=0;At<6;At++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,yt,j.width,j.height,0,Mt,_t,null)}else if(vt){Ut&&ne&&e.texStorage2D(n.TEXTURE_CUBE_MAP,zt,yt,j.width,j.height);for(let At=0;At<6;At++){ee=ot[At].mipmaps;for(let fe=0;fe<ee.length;fe++){let De=ee[fe];A.format!==Dn?Mt!==null?Ut?gt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,fe,0,0,De.width,De.height,Mt,De.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,fe,yt,De.width,De.height,0,De.data):Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ut?gt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,fe,0,0,De.width,De.height,Mt,_t,De.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,fe,yt,De.width,De.height,0,Mt,_t,De.data)}}}else{if(ee=A.mipmaps,Ut&&ne){ee.length>0&&zt++;let At=qt(ot[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,zt,yt,At.width,At.height)}for(let At=0;At<6;At++)if(U){Ut?gt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,0,0,ot[At].width,ot[At].height,Mt,_t,ot[At].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,yt,ot[At].width,ot[At].height,0,Mt,_t,ot[At].data);for(let fe=0;fe<ee.length;fe++){let Wn=ee[fe].image[At].image;Ut?gt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,fe+1,0,0,Wn.width,Wn.height,Mt,_t,Wn.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,fe+1,yt,Wn.width,Wn.height,0,Mt,_t,Wn.data)}}else{Ut?gt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,0,0,Mt,_t,ot[At]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,yt,Mt,_t,ot[At]);for(let fe=0;fe<ee.length;fe++){let De=ee[fe];Ut?gt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,fe+1,0,0,Mt,_t,De.image[At]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,fe+1,yt,Mt,_t,De.image[At])}}}P(A)&&A.mipmapsAutoUpdate===!0&&E(n.TEXTURE_CUBE_MAP),xt.__version=lt.version,A.onUpdate&&A.onUpdate(A)}D.__version=A.version}function Se(D,A,q,pt,lt,xt){let St=o.convert(q.format,q.colorSpace),it=o.convert(q.type),st=N(q.internalFormat,St,it,q.normalized,q.colorSpace),vt=i.get(A),U=i.get(q);if(U.__renderTarget=A,!vt.__hasExternalTextures){let ot=Math.max(1,A.width>>xt),j=Math.max(1,A.height>>xt);lt===n.TEXTURE_3D||lt===n.TEXTURE_2D_ARRAY?e.texImage3D(lt,xt,st,ot,j,A.depth,0,St,it,null):e.texImage2D(lt,xt,st,ot,j,0,St,it,null)}e.bindFramebuffer(n.FRAMEBUFFER,D),Et(A)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,pt,lt,U.__webglTexture,0,Me(A)):(lt===n.TEXTURE_2D||lt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&lt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,pt,lt,U.__webglTexture,xt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function wn(D,A,q){if(n.bindRenderbuffer(n.RENDERBUFFER,D),A.depthBuffer){let pt=A.depthTexture,lt=pt&&pt.isDepthTexture?pt.type:null,xt=b(A.stencilBuffer,lt),St=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Et(A)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Me(A),xt,A.width,A.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,Me(A),xt,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,xt,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,St,n.RENDERBUFFER,D)}else{let pt=A.textures;for(let lt=0;lt<pt.length;lt++){let xt=pt[lt],St=o.convert(xt.format,xt.colorSpace),it=o.convert(xt.type),st=N(xt.internalFormat,St,it,xt.normalized,xt.colorSpace);Et(A)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Me(A),st,A.width,A.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,Me(A),st,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,st,A.width,A.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ne(D,A,q){let pt=A.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,D),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let lt=i.get(A.depthTexture);lt.__renderTarget=A;let xt=pt?A.depthTexture.image[0]:A.depthTexture.image;(!lt.__webglTexture||xt.width!==A.width||xt.height!==A.height)&&(xt.width=A.width,xt.height=A.height,A.depthTexture.needsUpdate=!0),pt?Ct(A.depthTexture,0):wt(A.depthTexture,0);let St=lt.__webglTexture,it=Me(A),st=pt?n.TEXTURE_CUBE_MAP_POSITIVE_X+q:n.TEXTURE_2D,vt=A.depthTexture.format===Ti?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(A.depthTexture.format===fi)Et(A)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,vt,st,St,0,it):n.framebufferTexture2D(n.FRAMEBUFFER,vt,st,St,0);else if(A.depthTexture.format===Ti)Et(A)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,vt,st,St,0,it):n.framebufferTexture2D(n.FRAMEBUFFER,vt,st,St,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function cn(D){let A=i.get(D),q=D.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==D.depthTexture){let pt=D.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),pt){let lt=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,pt.removeEventListener("dispose",lt)};pt.addEventListener("dispose",lt),A.__depthDisposeCallback=lt}A.__boundDepthTexture=pt}if(D.depthTexture&&!A.__autoAllocateDepthBuffer)if(q)for(let pt=0;pt<6;pt++)Ne(A.__webglFramebuffer[pt],D,pt);else D.texture.mipmaps.length>0?Ne(A.__webglFramebuffer[0],D,0):Ne(A.__webglFramebuffer,D,0);else if(q){A.__webglDepthbuffer=[];for(let pt=0;pt<6;pt++)if(e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[pt]),A.__webglDepthbuffer[pt]===void 0)A.__webglDepthbuffer[pt]=n.createRenderbuffer(),wn(A.__webglDepthbuffer[pt],D,!1);else{let lt=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xt=A.__webglDepthbuffer[pt];n.bindRenderbuffer(n.RENDERBUFFER,xt),n.framebufferRenderbuffer(n.FRAMEBUFFER,lt,n.RENDERBUFFER,xt)}}else if(D.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=n.createRenderbuffer(),wn(A.__webglDepthbuffer,D,!1);else{let lt=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xt=A.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,xt),n.framebufferRenderbuffer(n.FRAMEBUFFER,lt,n.RENDERBUFFER,xt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function hn(D,A,q){let pt=i.get(D);A!==void 0&&Se(pt.__webglFramebuffer,D,D.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),q!==void 0&&cn(D)}function un(D){let A=D.texture,q=i.get(D),pt=i.get(A);D.addEventListener("dispose",K),X(D);let lt=D.textures,xt=D.isWebGLCubeRenderTarget===!0,St=lt.length>1;if(St||(pt.__webglTexture===void 0&&(pt.__webglTexture=n.createTexture()),pt.__version=A.version,a.memory.textures++),xt){q.__webglFramebuffer=[];for(let it=0;it<6;it++)if(A.mipmaps.length>0){q.__webglFramebuffer[it]=[];for(let st=0;st<A.mipmaps.length;st++)q.__webglFramebuffer[it][st]=n.createFramebuffer()}else q.__webglFramebuffer[it]=n.createFramebuffer()}else{if(A.mipmaps.length>0){q.__webglFramebuffer=[];for(let it=0;it<A.mipmaps.length;it++)q.__webglFramebuffer[it]=n.createFramebuffer()}else q.__webglFramebuffer=n.createFramebuffer();if(St)for(let it=0,st=lt.length;it<st;it++){let vt=i.get(lt[it]);vt.__webglTexture===void 0&&(vt.__webglTexture=n.createTexture(),a.memory.textures++)}if(D.samples>0&&Et(D)===!1){q.__webglMultisampledFramebuffer=n.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let it=0;it<lt.length;it++){let st=lt[it];q.__webglColorRenderbuffer[it]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,q.__webglColorRenderbuffer[it]);let vt=o.convert(st.format,st.colorSpace),U=o.convert(st.type),ot=N(st.internalFormat,vt,U,st.normalized,st.colorSpace,D.isXRRenderTarget===!0),j=Me(D);n.renderbufferStorageMultisample(n.RENDERBUFFER,j,ot,D.width,D.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+it,n.RENDERBUFFER,q.__webglColorRenderbuffer[it])}n.bindRenderbuffer(n.RENDERBUFFER,null),D.depthBuffer&&(q.__webglDepthRenderbuffer=n.createRenderbuffer(),wn(q.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(xt){e.bindTexture(n.TEXTURE_CUBE_MAP,pt.__webglTexture),ue(n.TEXTURE_CUBE_MAP,A);for(let it=0;it<6;it++)if(A.mipmaps.length>0)for(let st=0;st<A.mipmaps.length;st++)Se(q.__webglFramebuffer[it][st],D,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+it,st);else Se(q.__webglFramebuffer[it],D,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+it,0);P(A)?E(n.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}else if(St){for(let it=0,st=lt.length;it<st;it++){let vt=lt[it],U=i.get(vt),ot=n.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(ot=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ot,U.__webglTexture),ue(ot,vt),Se(q.__webglFramebuffer,D,vt,n.COLOR_ATTACHMENT0+it,ot,0),P(vt)&&E(ot)}e.unbindTexture()}else{let it=n.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(it=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(it,pt.__webglTexture),ue(it,A),A.mipmaps.length>0)for(let st=0;st<A.mipmaps.length;st++)Se(q.__webglFramebuffer[st],D,A,n.COLOR_ATTACHMENT0,it,st);else Se(q.__webglFramebuffer,D,A,n.COLOR_ATTACHMENT0,it,0);P(A)?E(it):A.mipmaps.length>0&&n.texParameteri(it,n.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}D.depthBuffer&&cn(D)}function H(D){let A=D.textures;for(let q=0,pt=A.length;q<pt;q++){let lt=A[q];if(P(lt)&&lt.mipmapsAutoUpdate===!0){let xt=L(D),St=i.get(lt).__webglTexture;e.bindTexture(xt,St),E(xt),e.unbindTexture()}}}let fn=[];function ve(D){if(D.samples>0){if(Et(D)===!1){let A=D.textures,q=D.width,pt=D.height,lt=n.COLOR_BUFFER_BIT,xt=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,St=i.get(D),it=A.length>1;if(it)for(let vt=0;vt<A.length;vt++)e.bindFramebuffer(n.FRAMEBUFFER,St.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+vt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,St.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+vt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,St.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,St.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let vt=0;vt<A.length;vt++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(lt|=n.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(lt|=n.STENCIL_BUFFER_BIT)),it){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,St.__webglColorRenderbuffer[vt]);let U=i.get(A[vt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,U,0)}n.blitFramebuffer(0,0,q,pt,0,0,q,pt,lt,n.NEAREST),h===!0&&(fn.length=0,fn.push(n.COLOR_ATTACHMENT0+vt),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&fn.push(xt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,fn))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),it)for(let vt=0;vt<A.length;vt++){e.bindFramebuffer(n.FRAMEBUFFER,St.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+vt,n.RENDERBUFFER,St.__webglColorRenderbuffer[vt]);let U=i.get(A[vt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,St.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+vt,n.TEXTURE_2D,U,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,St.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&h){let A=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[A])}}}function Me(D){return Math.min(s.maxSamples,D.samples)}function Et(D){let A=i.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Pe(D){let A=a.render.frame;d.get(D)!==A&&(d.set(D,A),D.update())}function Vt(D,A){let q=D.colorSpace,pt=D.format,lt=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||q!==rn&&q!==Ei&&(se.getTransfer(q)===pe?(pt!==Dn||lt!==xn)&&Bt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Zt("WebGLTextures: Unsupported texture color space:",q)),A}function qt(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(f.width=D.naturalWidth||D.width,f.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(f.width=D.displayWidth,f.height=D.displayHeight):(f.width=D.width,f.height=D.height),f}this.allocateTextureUnit=Jt,this.resetTextureUnits=ct,this.getTextureUnits=dt,this.setTextureUnits=Ot,this.setTexture2D=wt,this.setTexture2DArray=Lt,this.setTexture3D=Gt,this.setTextureCube=Ct,this.rebindTextures=hn,this.setupRenderTarget=un,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=ve,this.setupDepthRenderbuffer=cn,this.setupFrameBufferTexture=Se,this.useMultisampledRTT=Et,this.dispose=tt}function nv(n,t){function e(i,s=Ei){let o,a=se.getTransfer(s);if(i===xn)return n.UNSIGNED_BYTE;if(i===Ua)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ba)return n.UNSIGNED_SHORT_5_5_5_1;if(i===$c)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===jc)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Jc)return n.BYTE;if(i===Kc)return n.SHORT;if(i===lr)return n.UNSIGNED_SHORT;if(i===Fa)return n.INT;if(i===Gn)return n.UNSIGNED_INT;if(i===An)return n.FLOAT;if(i===Vn)return n.HALF_FLOAT;if(i===Qc)return n.ALPHA;if(i===th)return n.RGB;if(i===Dn)return n.RGBA;if(i===fi)return n.DEPTH_COMPONENT;if(i===Ti)return n.DEPTH_STENCIL;if(i===ka)return n.RED;if(i===za)return n.RED_INTEGER;if(i===Vi)return n.RG;if(i===Ha)return n.RG_INTEGER;if(i===Ga)return n.RGBA_INTEGER;if(i===so||i===ro||i===oo||i===ao)if(a===pe)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(i===so)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ro)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===oo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ao)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(i===so)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ro)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===oo)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ao)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Va||i===Xa||i===Wa||i===Ya)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(i===Va)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Xa)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Wa)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ya)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===qa||i===Za||i===Ja||i===Ka||i===$a||i===lo||i===ja)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(i===qa||i===Za)return a===pe?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(i===Ja)return a===pe?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC;if(i===Ka)return o.COMPRESSED_R11_EAC;if(i===$a)return o.COMPRESSED_SIGNED_R11_EAC;if(i===lo)return o.COMPRESSED_RG11_EAC;if(i===ja)return o.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Qa||i===tl||i===el||i===nl||i===il||i===sl||i===rl||i===ol||i===al||i===ll||i===cl||i===hl||i===ul||i===fl)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(i===Qa)return a===pe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===tl)return a===pe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===el)return a===pe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===nl)return a===pe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===il)return a===pe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===sl)return a===pe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===rl)return a===pe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ol)return a===pe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===al)return a===pe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ll)return a===pe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===cl)return a===pe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===hl)return a===pe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ul)return a===pe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===fl)return a===pe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===dl||i===pl||i===ml)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(i===dl)return a===pe?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===pl)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ml)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===gl||i===_l||i===co||i===xl)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(i===gl)return o.COMPRESSED_RED_RGTC1_EXT;if(i===_l)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===co)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===xl)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ms?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}function ov(n,t){function e(y,v){y.matrixAutoUpdate===!0&&y.updateMatrix(),v.value.copy(y.matrix)}function i(y,v){v.color.getRGB(y.fogColor.value,uh(n)),v.isFog?(y.fogNear.value=v.near,y.fogFar.value=v.far):v.isFogExp2&&(y.fogDensity.value=v.density)}function s(y,v,w,P,E){v.isNodeMaterial?v.uniformsNeedUpdate=!1:v.isMeshBasicMaterial?o(y,v):v.isMeshLambertMaterial?(o(y,v),v.envMap&&(y.envMapIntensity.value=v.envMapIntensity)):v.isMeshToonMaterial?(o(y,v),m(y,v)):v.isMeshPhongMaterial?(o(y,v),d(y,v),v.envMap&&(y.envMapIntensity.value=v.envMapIntensity)):v.isMeshStandardMaterial?(o(y,v),g(y,v),v.isMeshPhysicalMaterial&&x(y,v,E)):v.isMeshMatcapMaterial?(o(y,v),M(y,v)):v.isMeshDepthMaterial?o(y,v):v.isMeshDistanceMaterial?(o(y,v),S(y,v)):v.isMeshNormalMaterial?o(y,v):v.isLineBasicMaterial?(a(y,v),v.isLineDashedMaterial&&c(y,v)):v.isPointsMaterial?h(y,v,w,P):v.isSpriteMaterial?f(y,v):v.isShadowMaterial?(y.color.value.copy(v.color),y.opacity.value=v.opacity):v.isShaderMaterial&&(v.uniformsNeedUpdate=!1)}function o(y,v){y.opacity.value=v.opacity,v.color&&y.diffuse.value.copy(v.color),v.emissive&&y.emissive.value.copy(v.emissive).multiplyScalar(v.emissiveIntensity),v.map&&(y.map.value=v.map,e(v.map,y.mapTransform)),v.alphaMap&&(y.alphaMap.value=v.alphaMap,e(v.alphaMap,y.alphaMapTransform)),v.bumpMap&&(y.bumpMap.value=v.bumpMap,e(v.bumpMap,y.bumpMapTransform),y.bumpScale.value=v.bumpScale,v.side===ln&&(y.bumpScale.value*=-1)),v.normalMap&&(y.normalMap.value=v.normalMap,e(v.normalMap,y.normalMapTransform),y.normalScale.value.copy(v.normalScale),v.side===ln&&y.normalScale.value.negate()),v.displacementMap&&(y.displacementMap.value=v.displacementMap,e(v.displacementMap,y.displacementMapTransform),y.displacementScale.value=v.displacementScale,y.displacementBias.value=v.displacementBias),v.emissiveMap&&(y.emissiveMap.value=v.emissiveMap,e(v.emissiveMap,y.emissiveMapTransform)),v.specularMap&&(y.specularMap.value=v.specularMap,e(v.specularMap,y.specularMapTransform)),v.alphaTest>0&&(y.alphaTest.value=v.alphaTest);let w=t.get(v),P=w.envMap,E=w.envMapRotation;P&&(y.envMap.value=P,y.envMapRotation.value.setFromMatrix4(rv.makeRotationFromEuler(E)).transpose(),P.isCubeTexture&&P.isRenderTargetTexture===!1&&y.envMapRotation.value.premultiply(Vd),y.reflectivity.value=v.reflectivity,y.ior.value=v.ior,y.refractionRatio.value=v.refractionRatio),v.lightMap&&(y.lightMap.value=v.lightMap,y.lightMapIntensity.value=v.lightMapIntensity,e(v.lightMap,y.lightMapTransform)),v.aoMap&&(y.aoMap.value=v.aoMap,y.aoMapIntensity.value=v.aoMapIntensity,e(v.aoMap,y.aoMapTransform))}function a(y,v){y.diffuse.value.copy(v.color),y.opacity.value=v.opacity,v.map&&(y.map.value=v.map,e(v.map,y.mapTransform))}function c(y,v){y.dashSize.value=v.dashSize,y.totalSize.value=v.dashSize+v.gapSize,y.scale.value=v.scale}function h(y,v,w,P){y.diffuse.value.copy(v.color),y.opacity.value=v.opacity,y.size.value=v.size*w,y.scale.value=P*.5,v.map&&(y.map.value=v.map,e(v.map,y.uvTransform)),v.alphaMap&&(y.alphaMap.value=v.alphaMap,e(v.alphaMap,y.alphaMapTransform)),v.alphaTest>0&&(y.alphaTest.value=v.alphaTest)}function f(y,v){y.diffuse.value.copy(v.color),y.opacity.value=v.opacity,y.rotation.value=v.rotation,v.map&&(y.map.value=v.map,e(v.map,y.mapTransform)),v.alphaMap&&(y.alphaMap.value=v.alphaMap,e(v.alphaMap,y.alphaMapTransform)),v.alphaTest>0&&(y.alphaTest.value=v.alphaTest)}function d(y,v){y.specular.value.copy(v.specular),y.shininess.value=Math.max(v.shininess,1e-4)}function m(y,v){v.gradientMap&&(y.gradientMap.value=v.gradientMap)}function g(y,v){y.metalness.value=v.metalness,v.metalnessMap&&(y.metalnessMap.value=v.metalnessMap,e(v.metalnessMap,y.metalnessMapTransform)),y.roughness.value=v.roughness,v.roughnessMap&&(y.roughnessMap.value=v.roughnessMap,e(v.roughnessMap,y.roughnessMapTransform)),v.envMap&&(y.envMapIntensity.value=v.envMapIntensity)}function x(y,v,w){y.ior.value=v.ior,v.diffuseRoughness>0&&(y.diffuseRoughness.value=v.diffuseRoughness,v.diffuseRoughnessMap&&(y.diffuseRoughnessMap.value=v.diffuseRoughnessMap,e(v.diffuseRoughnessMap,y.diffuseRoughnessMapTransform))),v.sheen>0&&(y.sheenColor.value.copy(v.sheenColor).multiplyScalar(v.sheen),y.sheenRoughness.value=v.sheenRoughness,v.sheenColorMap&&(y.sheenColorMap.value=v.sheenColorMap,e(v.sheenColorMap,y.sheenColorMapTransform)),v.sheenRoughnessMap&&(y.sheenRoughnessMap.value=v.sheenRoughnessMap,e(v.sheenRoughnessMap,y.sheenRoughnessMapTransform))),v.clearcoat>0&&(y.clearcoat.value=v.clearcoat,y.clearcoatRoughness.value=v.clearcoatRoughness,v.clearcoatMap&&(y.clearcoatMap.value=v.clearcoatMap,e(v.clearcoatMap,y.clearcoatMapTransform)),v.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=v.clearcoatRoughnessMap,e(v.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),v.clearcoatNormalMap&&(y.clearcoatNormalMap.value=v.clearcoatNormalMap,e(v.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(v.clearcoatNormalScale),v.side===ln&&y.clearcoatNormalScale.value.negate())),v.dispersion>0&&(y.dispersion.value=v.dispersion),v.retroreflectivity>0&&(y.retroreflectivity.value=v.retroreflectivity),v.iridescence>0&&(y.iridescence.value=v.iridescence,y.iridescenceIOR.value=v.iridescenceIOR,y.iridescenceThicknessMinimum.value=v.iridescenceThicknessMinimum,y.iridescenceThicknessMaximum.value=v.iridescenceThicknessMaximum,v.iridescenceMap&&(y.iridescenceMap.value=v.iridescenceMap,e(v.iridescenceMap,y.iridescenceMapTransform)),v.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=v.iridescenceThicknessMap,e(v.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),v.transmission>0&&(y.transmission.value=v.transmission,y.transmissionSamplerMap.value=w.texture,y.transmissionSamplerSize.value.set(w.width,w.height),v.transmissionMap&&(y.transmissionMap.value=v.transmissionMap,e(v.transmissionMap,y.transmissionMapTransform)),y.thickness.value=v.thickness,v.thicknessMap&&(y.thicknessMap.value=v.thicknessMap,e(v.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=v.attenuationDistance,y.attenuationColor.value.copy(v.attenuationColor)),v.anisotropy>0&&(y.anisotropyVector.value.set(v.anisotropy*Math.cos(v.anisotropyRotation),v.anisotropy*Math.sin(v.anisotropyRotation)),v.anisotropyMap&&(y.anisotropyMap.value=v.anisotropyMap,e(v.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=v.specularIntensity,y.specularColor.value.copy(v.specularColor),v.specularColorMap&&(y.specularColorMap.value=v.specularColorMap,e(v.specularColorMap,y.specularColorMapTransform)),v.specularIntensityMap&&(y.specularIntensityMap.value=v.specularIntensityMap,e(v.specularIntensityMap,y.specularIntensityMapTransform))}function M(y,v){v.matcap&&(y.matcap.value=v.matcap)}function S(y,v){let w=t.get(v).light;y.referencePosition.value.setFromMatrixPosition(w.matrixWorld),y.nearDistance.value=w.shadow.camera.near,y.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function av(n,t,e,i){let s={},o={};function a(w,P){let E=P.program;i.uniformBlockBinding(w,E,s[w.id])}function c(w,P){let E=s[w.id];E===void 0&&(M(w),E=h(w),s[w.id]=E,w.addEventListener("dispose",y));let L=P.program;i.updateUBOMapping(w,L);let N=t.render.frame;o[w.id]!==N&&(f(w),o[w.id]=N)}function h(w){let P=n.createBuffer(),E=w.__size,L=w.usage;return n.bindBuffer(n.UNIFORM_BUFFER,P),n.bufferData(n.UNIFORM_BUFFER,E,L),n.bindBuffer(n.UNIFORM_BUFFER,null),P}function f(w){let P=s[w.id],E=w.uniforms,L=w.__cache;n.bindBuffer(n.UNIFORM_BUFFER,P);for(let N=0,b=E.length;N<b;N++){let R=E[N];if(Array.isArray(R))for(let X=0,z=R.length;X<z;X++)d(R[X],N,X,L);else d(R,N,0,L)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(w,P,E,L){if(g(w,P,E,L)===!0){let N=w.__offset,b=w.value;if(Array.isArray(b)){let R=0;for(let X=0;X<b.length;X++){let z=b[X],V=S(z,!0);m(z,w.__data,R),R+=V.storage/Float32Array.BYTES_PER_ELEMENT}}else m(b,w.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,N,w.__data)}}function m(w,P,E){typeof w=="number"||typeof w=="boolean"?P[E]=w:w.isMatrix3?(P[E]=w.elements[0],P[E+1]=w.elements[1],P[E+2]=w.elements[2],P[E+3]=0,P[E+4]=w.elements[3],P[E+5]=w.elements[4],P[E+6]=w.elements[5],P[E+7]=0,P[E+8]=w.elements[6],P[E+9]=w.elements[7],P[E+10]=w.elements[8],P[E+11]=0):ArrayBuffer.isView(w)?P.set(w.subarray(0,P.length-E),E):w.toArray(P,E)}function g(w,P,E,L){let N=w.value,b=P+"_"+E;if(Array.isArray(N)){L[b]===void 0&&(L[b]=[]);let R=L[b],X=!1;for(let z=0;z<N.length;z++)x(N[z],R,z)===!0&&(X=!0);return X}return x(N,L,b)}function x(w,P,E){if(P[E]===void 0)return typeof w=="number"||typeof w=="boolean"?P[E]=w:ArrayBuffer.isView(w)?P[E]=w.slice():P[E]=w.clone(),!0;{let L=P[E];if(typeof w=="number"||typeof w=="boolean"){if(L!==w)return P[E]=w,!0}else{if(ArrayBuffer.isView(w))return!0;if(L.equals(w)===!1)return L.copy(w),!0}}return!1}function M(w){let P=w.uniforms,E=0,L=16;for(let b=0,R=P.length;b<R;b++){let X=Array.isArray(P[b])?P[b]:[P[b]];for(let z=0,V=X.length;z<V;z++){let K=X[z],et=Array.isArray(K.value)?K.value:[K.value],k=Array.isArray(P[b])||Array.isArray(K.value),tt=E;for(let $=0,mt=et.length;$<mt;$++){let Q=et[$],ct=S(Q,k),dt=E%L,Ot=dt%ct.boundary,Jt=dt+Ot;E+=Ot,Jt!==0&&L-Jt<ct.storage&&(E+=L-Jt),$===0&&(tt=E),E+=ct.storage}let at=K.type==="int"?Int32Array:K.type==="uint"?Uint32Array:Float32Array;K.__data=new at((E-tt)/Float32Array.BYTES_PER_ELEMENT),K.__offset=tt}}let N=E%L;return N>0&&(E+=L-N),w.__size=E,w.__cache={},this}function S(w,P){let E={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(E.boundary=4,E.storage=4):w.isVector2?(E.boundary=8,E.storage=8):w.isVector3||w.isColor?(E.boundary=16,E.storage=12):w.isVector4?(E.boundary=16,E.storage=16):w.isMatrix3?(E.boundary=16,E.storage=48):w.isMatrix4?(E.boundary=16,E.storage=64):w.isTexture?Bt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(w)?(E.boundary=16,E.storage=w.byteLength):Bt("WebGLRenderer: Unsupported uniform value type.",w),P===!0&&(E.boundary=16,E.storage=Math.ceil(E.storage/16)*16),E}function y(w){let P=w.target;P.removeEventListener("dispose",y),n.deleteBuffer(s[P.id]),delete s[P.id],delete o[P.id]}function v(){for(let w in s)n.deleteBuffer(s[w]);s={},o={}}return{bind:a,update:c,dispose:v}}function cv(){return ti===null&&(ti=new Ks(lv,16,16,Vi,Vn),ti.name="DFG_LUT",ti.minFilter=ze,ti.magFilter=ze,ti.wrapS=Pn,ti.wrapT=Pn,ti.generateMipmaps=!1,ti.needsUpdate=!0),ti}var Ag,wg,Cg,Pg,Ig,Rg,Lg,Ng,Dg,Og,Fg,Ug,Bg,kg,zg,Hg,Gg,Vg,Xg,Wg,Yg,qg,Zg,Jg,Kg,$g,jg,Qg,t0,e0,n0,i0,s0,r0,o0,a0,l0,c0,h0,u0,f0,d0,p0,m0,g0,_0,x0,y0,v0,M0,S0,b0,T0,E0,A0,w0,C0,P0,I0,R0,L0,N0,D0,O0,F0,U0,B0,k0,z0,H0,G0,V0,X0,W0,Y0,q0,Z0,J0,K0,$0,j0,Q0,t_,e_,n_,i_,s_,r_,o_,a_,l_,c_,h_,u_,f_,d_,p_,m_,g_,__,x_,y_,v_,M_,S_,b_,T_,E_,A_,w_,C_,P_,I_,R_,L_,N_,D_,O_,F_,U_,B_,k_,z_,H_,G_,V_,X_,W_,Y_,q_,Z_,J_,K_,$_,j_,Q_,tx,ex,nx,ix,sx,ie,Pt,ei,Ml,rx,Dd,po,fd,ux,fx,Od,Fd,dx,px,mx,bl,Ax,Ud,Bd,kd,zd,Hd,Gd,gd,_d,xd,yd,vd,bh,Th,Eh,Mh,ur,my,gy,bd,vy,Sl,Ay,Cy,Iy,Ly,Dy,Uy,wh,Ch,Wy,Jy,Ky,$y,jy,Ld,uo,Sh,iv,sv,Ph,Ih,rv,Vd,lv,ti,Tl,_s=dn(()=>{vh();vh();Ag=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,wg=`#ifdef USE_ALPHAHASH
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
#endif`,Cg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Pg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ig=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Rg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Lg=`#ifdef USE_AOMAP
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
#endif`,Ng=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Dg=`#ifdef USE_BATCHING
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
#endif`,Og=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Fg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ug=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Bg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,kg=`#ifdef USE_IRIDESCENCE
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
#endif`,zg=`#ifdef USE_BUMPMAP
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
#endif`,Hg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Gg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Vg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Xg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Wg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Yg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,qg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Zg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Jg=`#define PI 3.141592653589793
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
} // validated`,Kg=`vec3 transformedNormal = objectNormal;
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
#endif`,$g=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,jg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Qg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,t0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,e0="gl_FragColor = linearToOutputTexel( gl_FragColor );",n0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,i0=`#ifdef USE_ENVMAP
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
#endif`,s0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,r0=`#ifdef USE_ENVMAP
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
#endif`,o0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,a0=`#ifdef USE_ENVMAP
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
#endif`,l0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,c0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,h0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,u0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,f0=`#ifdef USE_GRADIENTMAP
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
}`,d0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,p0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,m0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,g0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,_0=`#ifdef USE_ENVMAP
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
#endif`,x0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,y0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,v0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,M0=`varying vec3 vViewPosition;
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
#endif`,b0=`uniform sampler2D dfgLUT;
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
}`,T0=`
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
#endif`,E0=`#if defined( RE_IndirectDiffuse )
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
#endif`,A0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,w0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,C0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,P0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,I0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,R0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,L0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,N0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,D0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,O0=`#if defined( USE_POINTS_UV )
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
#endif`,F0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,U0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,B0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,k0=`#if defined( USE_MORPHCOLORS )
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
#endif`,z0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,H0=`#ifdef USE_MORPHTARGETS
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
#endif`,G0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,V0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,X0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,W0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Y0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,q0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Z0=`#ifdef USE_NORMALMAP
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
#endif`,J0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,K0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,$0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,j0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Q0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,t_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,e_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,n_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,i_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,s_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,r_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,o_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,a_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,l_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,c_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,h_=`float getShadowMask() {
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
}`,u_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,f_=`#ifdef USE_SKINNING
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
#endif`,d_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,p_=`#ifdef USE_SKINNING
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
#endif`,m_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,g_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,__=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,x_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,y_=`#ifdef USE_TRANSMISSION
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
#endif`,v_=`#ifdef USE_TRANSMISSION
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
#endif`,M_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,b_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,T_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,E_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,A_=`uniform sampler2D t2D;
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
}`,w_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,C_=`uniform float backgroundBlurriness;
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
}`,P_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,I_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,R_=`#include <common>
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
}`,L_=`#if DEPTH_PACKING == 3200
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
}`,N_=`#define DISTANCE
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
}`,D_=`#define DISTANCE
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
}`,O_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,F_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,U_=`uniform float scale;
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
}`,B_=`uniform vec3 diffuse;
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
}`,k_=`#include <common>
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
}`,z_=`uniform vec3 diffuse;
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
}`,H_=`#define LAMBERT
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
}`,G_=`#define LAMBERT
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
}`,V_=`#define MATCAP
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
}`,X_=`#define MATCAP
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
}`,W_=`#define NORMAL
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
}`,Y_=`#define NORMAL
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
}`,q_=`#define PHONG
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
}`,Z_=`#define PHONG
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
}`,J_=`#define STANDARD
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
}`,K_=`#define STANDARD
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
}`,$_=`#define TOON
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
}`,j_=`#define TOON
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
}`,Q_=`uniform float size;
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
}`,tx=`uniform vec3 diffuse;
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
}`,ex=`#include <common>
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
}`,nx=`uniform vec3 color;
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
}`,ix=`uniform float rotation;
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
}`,sx=`uniform vec3 diffuse;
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
}`,ie={alphahash_fragment:Ag,alphahash_pars_fragment:wg,alphamap_fragment:Cg,alphamap_pars_fragment:Pg,alphatest_fragment:Ig,alphatest_pars_fragment:Rg,aomap_fragment:Lg,aomap_pars_fragment:Ng,batching_pars_vertex:Dg,batching_vertex:Og,begin_vertex:Fg,beginnormal_vertex:Ug,bsdfs:Bg,iridescence_fragment:kg,bumpmap_pars_fragment:zg,clipping_planes_fragment:Hg,clipping_planes_pars_fragment:Gg,clipping_planes_pars_vertex:Vg,clipping_planes_vertex:Xg,color_fragment:Wg,color_pars_fragment:Yg,color_pars_vertex:qg,color_vertex:Zg,common:Jg,defaultnormal_vertex:Kg,displacementmap_pars_vertex:$g,displacementmap_vertex:jg,emissivemap_fragment:Qg,emissivemap_pars_fragment:t0,colorspace_fragment:e0,colorspace_pars_fragment:n0,envmap_fragment:i0,envmap_common_pars_fragment:s0,envmap_pars_fragment:r0,envmap_pars_vertex:o0,envmap_physical_pars_fragment:_0,envmap_vertex:a0,fog_vertex:l0,fog_pars_vertex:c0,fog_fragment:h0,fog_pars_fragment:u0,gradientmap_pars_fragment:f0,lightmap_pars_fragment:d0,lights_lambert_fragment:p0,lights_lambert_pars_fragment:m0,lights_pars_begin:g0,lights_toon_fragment:x0,lights_toon_pars_fragment:y0,lights_phong_fragment:v0,lights_phong_pars_fragment:M0,lights_physical_fragment:S0,lights_physical_pars_fragment:b0,lights_fragment_begin:T0,lights_fragment_maps:E0,lights_fragment_end:A0,lightprobes_pars_fragment:w0,logdepthbuf_fragment:C0,logdepthbuf_pars_fragment:P0,logdepthbuf_pars_vertex:I0,logdepthbuf_vertex:R0,map_fragment:L0,map_pars_fragment:N0,map_particle_fragment:D0,map_particle_pars_fragment:O0,metalnessmap_fragment:F0,metalnessmap_pars_fragment:U0,morphinstance_vertex:B0,morphcolor_vertex:k0,morphnormal_vertex:z0,morphtarget_pars_vertex:H0,morphtarget_vertex:G0,normal_fragment_begin:V0,normal_fragment_maps:X0,normal_pars_fragment:W0,normal_pars_vertex:Y0,normal_vertex:q0,normalmap_pars_fragment:Z0,clearcoat_normal_fragment_begin:J0,clearcoat_normal_fragment_maps:K0,clearcoat_pars_fragment:$0,iridescence_pars_fragment:j0,opaque_fragment:Q0,packing:t_,premultiplied_alpha_fragment:e_,project_vertex:n_,dithering_fragment:i_,dithering_pars_fragment:s_,roughnessmap_fragment:r_,roughnessmap_pars_fragment:o_,shadowmap_pars_fragment:a_,shadowmap_pars_vertex:l_,shadowmap_vertex:c_,shadowmask_pars_fragment:h_,skinbase_vertex:u_,skinning_pars_vertex:f_,skinning_vertex:d_,skinnormal_vertex:p_,specularmap_fragment:m_,specularmap_pars_fragment:g_,tonemapping_fragment:__,tonemapping_pars_fragment:x_,transmission_fragment:y_,transmission_pars_fragment:v_,uv_pars_fragment:M_,uv_pars_vertex:S_,uv_vertex:b_,worldpos_vertex:T_,background_vert:E_,background_frag:A_,backgroundCube_vert:w_,backgroundCube_frag:C_,cube_vert:P_,cube_frag:I_,depth_vert:R_,depth_frag:L_,distance_vert:N_,distance_frag:D_,equirect_vert:O_,equirect_frag:F_,linedashed_vert:U_,linedashed_frag:B_,meshbasic_vert:k_,meshbasic_frag:z_,meshlambert_vert:H_,meshlambert_frag:G_,meshmatcap_vert:V_,meshmatcap_frag:X_,meshnormal_vert:W_,meshnormal_frag:Y_,meshphong_vert:q_,meshphong_frag:Z_,meshphysical_vert:J_,meshphysical_frag:K_,meshtoon_vert:$_,meshtoon_frag:j_,points_vert:Q_,points_frag:tx,shadow_vert:ex,shadow_frag:nx,sprite_vert:ix,sprite_frag:sx},Pt={common:{diffuse:{value:new Xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new jt}},envmap:{envMap:{value:null},envMapRotation:{value:new jt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new jt},normalScale:{value:new Ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0},uvTransform:{value:new jt}},sprite:{diffuse:{value:new Xt(16777215)},opacity:{value:1},center:{value:new Ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}}},ei={basic:{uniforms:en([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.fog]),vertexShader:ie.meshbasic_vert,fragmentShader:ie.meshbasic_frag},lambert:{uniforms:en([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new Xt(0)},envMapIntensity:{value:1}}]),vertexShader:ie.meshlambert_vert,fragmentShader:ie.meshlambert_frag},phong:{uniforms:en([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new Xt(0)},specular:{value:new Xt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ie.meshphong_vert,fragmentShader:ie.meshphong_frag},standard:{uniforms:en([Pt.common,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.roughnessmap,Pt.metalnessmap,Pt.fog,Pt.lights,{emissive:{value:new Xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag},toon:{uniforms:en([Pt.common,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.gradientmap,Pt.fog,Pt.lights,{emissive:{value:new Xt(0)}}]),vertexShader:ie.meshtoon_vert,fragmentShader:ie.meshtoon_frag},matcap:{uniforms:en([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,{matcap:{value:null}}]),vertexShader:ie.meshmatcap_vert,fragmentShader:ie.meshmatcap_frag},points:{uniforms:en([Pt.points,Pt.fog]),vertexShader:ie.points_vert,fragmentShader:ie.points_frag},dashed:{uniforms:en([Pt.common,Pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ie.linedashed_vert,fragmentShader:ie.linedashed_frag},depth:{uniforms:en([Pt.common,Pt.displacementmap]),vertexShader:ie.depth_vert,fragmentShader:ie.depth_frag},normal:{uniforms:en([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,{opacity:{value:1}}]),vertexShader:ie.meshnormal_vert,fragmentShader:ie.meshnormal_frag},sprite:{uniforms:en([Pt.sprite,Pt.fog]),vertexShader:ie.sprite_vert,fragmentShader:ie.sprite_frag},background:{uniforms:{uvTransform:{value:new jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ie.background_vert,fragmentShader:ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new jt}},vertexShader:ie.backgroundCube_vert,fragmentShader:ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ie.cube_vert,fragmentShader:ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ie.equirect_vert,fragmentShader:ie.equirect_frag},distance:{uniforms:en([Pt.common,Pt.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ie.distance_vert,fragmentShader:ie.distance_frag},shadow:{uniforms:en([Pt.lights,Pt.fog,{color:{value:new Xt(0)},opacity:{value:1}}]),vertexShader:ie.shadow_vert,fragmentShader:ie.shadow_frag}};ei.physical={uniforms:en([ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new jt},clearcoatNormalScale:{value:new Ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new jt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new jt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new jt},sheen:{value:0},sheenColor:{value:new Xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new jt},transmissionSamplerSize:{value:new Ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new jt},attenuationDistance:{value:0},attenuationColor:{value:new Xt(0)},specularColor:{value:new Xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new jt},anisotropyVector:{value:new Ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new jt}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag};Ml={r:0,b:0,g:0},rx=new te,Dd=new jt;Dd.set(-1,0,0,0,1,0,0,0,1);po=class extends En{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Hr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new js(5,5,5),o=new Zn({name:"CubemapFromEquirect",uniforms:gs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ln,blending:us});o.uniforms.tEquirect.value=e;let a=new qe(s,o),c=e.minFilter;return e.minFilter===Nn&&(e.minFilter=ze),new nr(1,10,this).update(t,a),e.minFilter=c,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let o=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(o)}},fd=256,ux=3,fx=20,Od=256,Fd=16,dx=3,px=new G,mx=new Xt,bl=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new nr(1,10,null),this._boxMesh=new qe(new js(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,o={}){let{size:a=256,position:c=px}=o,h=this._renderer;this._setSize(a);let f=this._allocateTarget(),d=this._getSourceTarget(!0);e>0&&(d.texture.mipmapsAutoUpdate=!1);let m=h.autoClear,g=h.autoClearColor,x=h.autoClearDepth,M=h.autoClearStencil,S=t.background;h.autoClear=!0,h.autoClearColor=!0,h.autoClearDepth=!0,h.autoClearStencil=!0,S===null&&(t.background=h.getClearColor(mx));let y=new nr(i,s,d);return y.position.copy(c),y.update(h,t),h.autoClear=m,h.autoClearColor=g,h.autoClearDepth=x,h.autoClearStencil=M,t.background=S,e>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(f,e)),this._applyPMREM(f),f}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=md(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=pd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(fd,lh(t))}_fromTexture(t,e){t.mapping===ds||t.mapping===or?this._setSize(t.image.length===0?fd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=dd(t,!1,!1),i=Math.log2(t)-ux;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=dd(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){let s=this._boxMesh,o=this._cubeCamera;s.material=i,o.renderTarget=t,o.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),o.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===ds||t.mapping===or?(this._cubemapMaterial===null&&(this._cubemapMaterial=md()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=pd()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=gx(),this._integrationMaterial=_x());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let o=this._integrationMaterial.uniforms;o.envMap.value=this._sourceTarget.texture,o.sourceLod.value=Math.log2(e/Fd);for(let a=0;a<=i;a++){let c=n.lodToRoughness(a,i);if(a>i-dx)o.roughness.value=c,this._renderCube(t,a,this._integrationMaterial);else{let h=c>0?Math.log2(e)+.5*Math.log2(6/(Od*Math.pow(c,4)))+.5:0;s.roughness.value=c,s.lodBias.value=h,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=xx());let i=this._blurMaterial,s=i.uniforms,o=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=o.texture,this._renderCube(t,0,i),s.envMap.value=t.texture,this._renderCube(o,0,i)}};Ax={[Hc]:"LINEAR_TONE_MAPPING",[Gc]:"REINHARD_TONE_MAPPING",[Vc]:"CINEON_TONE_MAPPING",[Xc]:"ACES_FILMIC_TONE_MAPPING",[Yc]:"AGX_TONE_MAPPING",[qc]:"NEUTRAL_TONE_MAPPING",[Wc]:"CUSTOM_TONE_MAPPING"};Ud=new We,Bd=new _i(1,1),kd=new Gr(1),zd=new Lr,Hd=new _a,Gd=new Hr,gd=[],_d=[],xd=new Float32Array(16),yd=new Float32Array(9),vd=new Float32Array(4);bh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=qx(e.type)}},Th=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=dy(e.type)}},Eh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let o=0,a=s.length;o!==a;++o){let c=s[o];c.setValue(t,e[c.id],i)}}},Mh=/(\w+)(\])?(\[|\.)?/g;ur=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let c=t.getActiveUniform(e,a),h=t.getUniformLocation(e,c.name);py(c,h,this)}let s=[],o=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):o.push(a);s.length>0&&(this.seq=s.concat(o))}setValue(t,e,i,s){let o=this.map[e];o!==void 0&&o.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let o=0,a=e.length;o!==a;++o){let c=e[o],h=i[c.id];h.needsUpdate!==!1&&c.setValue(t,h.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,o=t.length;s!==o;++s){let a=t[s];a.id in e&&i.push(a)}return i}};my=37297,gy=0;bd=new jt;vy={[Hc]:"Linear",[Gc]:"Reinhard",[Vc]:"Cineon",[Xc]:"ACESFilmic",[Yc]:"AgX",[qc]:"Neutral",[Wc]:"Custom"};Sl=new G;Ay=/^[ \t]*#include +<([\w\d./]+)>/gm;Cy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;Iy={[io]:"SHADOWMAP_TYPE_PCF",[sr]:"SHADOWMAP_TYPE_VSM"};Ly={[or]:"ENVMAP_MODE_REFRACTION"};Dy={[zc]:"ENVMAP_BLENDING_MULTIPLY",[Gf]:"ENVMAP_BLENDING_MIX",[Vf]:"ENVMAP_BLENDING_ADD"};Uy=0,wh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Ch(t),e.set(t,i)),i}},Ch=class{constructor(t){this.id=Uy++,this.code=t,this.usedTimes=0}};Wy=0;Jy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ky=`uniform sampler2D shadow_pass;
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
}`,$y=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],jy=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],Ld=new te,uo=new G,Sh=new G;iv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,sv=`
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

}`,Ph=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Vr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Zn({vertexShader:iv,fragmentShader:sv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new qe(new ls(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ih=class extends Hn{constructor(t,e){super();let i=this,s=null,o=1,a=null,c="local-floor",h=1,f=null,d=null,m=null,g=null,x=null,M=null,S=typeof XRWebGLBinding<"u",y=new Ph,v={},w=e.getContextAttributes(),P=null,E=null,L=[],N=[],b=new Ht,R=null,X=null,z=new Be;z.viewport=new _e;let V=new Be;V.viewport=new _e;let K=[z,V],et=new Ra,k=null,tt=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(nt){let wt=L[nt];return wt===void 0&&(wt=new Ys,L[nt]=wt),wt.getTargetRaySpace()},this.getControllerGrip=function(nt){let wt=L[nt];return wt===void 0&&(wt=new Ys,L[nt]=wt),wt.getGripSpace()},this.getHand=function(nt){let wt=L[nt];return wt===void 0&&(wt=new Ys,L[nt]=wt),wt.getHandSpace()};function at(nt){let wt=N.indexOf(nt.inputSource);if(wt===-1)return;let Lt=L[wt];Lt!==void 0&&(Lt.update(nt.inputSource,nt.frame,f||a),Lt.dispatchEvent({type:nt.type,data:nt.inputSource}))}function $(){s.removeEventListener("select",at),s.removeEventListener("selectstart",at),s.removeEventListener("selectend",at),s.removeEventListener("squeeze",at),s.removeEventListener("squeezestart",at),s.removeEventListener("squeezeend",at),s.removeEventListener("end",$),s.removeEventListener("inputsourceschange",mt);for(let nt=0;nt<L.length;nt++){let wt=N[nt];wt!==null&&(N[nt]=null,L[nt].disconnect(wt))}k=null,tt=null,y.reset();for(let nt in v)delete v[nt];if(t.setRenderTarget(P),x=null,g=null,m=null,s=null,E=null,Jt.stop(),i.isPresenting=!1,t.setPixelRatio(R),t.setSize(b.width,b.height,!1),X!==null){let nt=X.camera;nt.fov=X.fov,nt.zoom=X.zoom,nt.updateProjectionMatrix(),X=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(nt){o=nt,i.isPresenting===!0&&Bt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(nt){c=nt,i.isPresenting===!0&&Bt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return f||a},this.setReferenceSpace=function(nt){f=nt},this.getBaseLayer=function(){return g!==null?g:x},this.getBinding=function(){return m===null&&S&&(m=new XRWebGLBinding(s,e)),m},this.getFrame=function(){return M},this.getSession=function(){return s},this.setSession=async function(nt){if(s=nt,s!==null){if(P=t.getRenderTarget(),s.addEventListener("select",at),s.addEventListener("selectstart",at),s.addEventListener("selectend",at),s.addEventListener("squeeze",at),s.addEventListener("squeezestart",at),s.addEventListener("squeezeend",at),s.addEventListener("end",$),s.addEventListener("inputsourceschange",mt),w.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(b),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let Lt=null,Gt=null,Ct=null;w.depth&&(Ct=w.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Lt=w.stencil?Ti:fi,Gt=w.stencil?ms:Gn);let Qt={colorFormat:e.RGBA8,depthFormat:Ct,scaleFactor:o};m=this.getBinding(),g=m.createProjectionLayer(Qt),s.updateRenderState({layers:[g]}),t.setPixelRatio(1),t.setSize(g.textureWidth,g.textureHeight,!1),E=new En(g.textureWidth,g.textureHeight,{format:Dn,type:xn,depthTexture:new _i(g.textureWidth,g.textureHeight,Gt,void 0,void 0,void 0,void 0,void 0,void 0,Lt),stencilBuffer:w.stencil,colorSpace:t.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}else{let Lt={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:o};x=new XRWebGLLayer(s,e,Lt),s.updateRenderState({baseLayer:x}),t.setPixelRatio(1),t.setSize(x.framebufferWidth,x.framebufferHeight,!1),E=new En(x.framebufferWidth,x.framebufferHeight,{format:Dn,type:xn,colorSpace:t.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1,storeMultisampledDepthBuffer:x.ignoreDepthValues===!1,storeMultisampledStencilBuffer:x.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(h),f=null,a=await s.requestReferenceSpace(c),Jt.setContext(s),Jt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function mt(nt){for(let wt=0;wt<nt.removed.length;wt++){let Lt=nt.removed[wt],Gt=N.indexOf(Lt);Gt>=0&&(N[Gt]=null,L[Gt].disconnect(Lt))}for(let wt=0;wt<nt.added.length;wt++){let Lt=nt.added[wt],Gt=N.indexOf(Lt);if(Gt===-1){for(let Qt=0;Qt<L.length;Qt++)if(Qt>=N.length){N.push(Lt),Gt=Qt;break}else if(N[Qt]===null){N[Qt]=Lt,Gt=Qt;break}if(Gt===-1)break}let Ct=L[Gt];Ct&&Ct.connect(Lt)}}function Q(nt,wt){wt===null?nt.matrixWorld.copy(nt.matrix):nt.matrixWorld.multiplyMatrices(wt.matrixWorld,nt.matrix),nt.matrixWorldInverse.copy(nt.matrixWorld).invert()}this.updateCamera=function(nt){if(s===null)return;let wt=nt.near,Lt=nt.far;y.texture!==null&&(y.depthNear>0&&(wt=y.depthNear),y.depthFar>0&&(Lt=y.depthFar)),et.near=V.near=z.near=wt,et.far=V.far=z.far=Lt,(k!==et.near||tt!==et.far)&&(s.updateRenderState({depthNear:et.near,depthFar:et.far}),k=et.near,tt=et.far),et.layers.mask=nt.layers.mask|6,z.layers.mask=et.layers.mask&-5,V.layers.mask=et.layers.mask&-3;let Gt=nt.parent,Ct=et.cameras;Q(et,Gt);for(let Qt=0;Qt<Ct.length;Qt++)Q(Ct[Qt],Gt);et.projectionMatrix.copy(z.projectionMatrix),et.projectionMatrixInverse.copy(z.projectionMatrixInverse),X===null&&nt.isPerspectiveCamera&&(X={camera:nt,fov:nt.fov,zoom:nt.zoom}),ct(nt,et,Gt)};function ct(nt,wt,Lt){Lt===null?nt.matrix.copy(wt.matrixWorld):(nt.matrix.copy(Lt.matrixWorld),nt.matrix.invert(),nt.matrix.multiply(wt.matrixWorld)),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.updateMatrixWorld(!0),nt.projectionMatrix.copy(wt.projectionMatrix),nt.projectionMatrixInverse.copy(wt.projectionMatrixInverse),nt.isPerspectiveCamera&&(nt.fov=is*2*Math.atan(1/nt.projectionMatrix.elements[5]),nt.zoom=1)}this.getCamera=function(){return et},this.getFoveation=function(){if(!(g===null&&x===null))return h},this.setFoveation=function(nt){h=nt,g!==null&&(g.fixedFoveation=nt),x!==null&&x.fixedFoveation!==void 0&&(x.fixedFoveation=nt)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(et)},this.getCameraTexture=function(nt){return v[nt]};let dt=null;function Ot(nt,wt){if(d=wt.getViewerPose(f||a),M=wt,d!==null){let Lt=d.views;x!==null&&(t.setRenderTargetFramebuffer(E,x.framebuffer),t.setRenderTarget(E));let Gt=!1;Lt.length!==et.cameras.length&&(et.cameras.length=0,Gt=!0);for(let kt=0;kt<Lt.length;kt++){let ue=Lt[kt],ge=null;if(x!==null)ge=x.getViewport(ue);else{let Fe=m.getViewSubImage(g,ue);ge=Fe.viewport,kt===0&&(t.setRenderTargetTextures(E,Fe.colorTexture,Fe.depthStencilTexture),t.setRenderTarget(E))}let ae=K[kt];ae===void 0&&(ae=new Be,ae.layers.enable(kt),ae.viewport=new _e,K[kt]=ae),ae.matrix.fromArray(ue.transform.matrix),ae.matrix.decompose(ae.position,ae.quaternion,ae.scale),ae.projectionMatrix.fromArray(ue.projectionMatrix),ae.projectionMatrixInverse.copy(ae.projectionMatrix).invert(),ae.viewport.set(ge.x,ge.y,ge.width,ge.height),kt===0&&(et.matrix.copy(ae.matrix),et.matrix.decompose(et.position,et.quaternion,et.scale)),Gt===!0&&et.cameras.push(ae)}let Ct=s.enabledFeatures;if(Ct&&Ct.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&S){m=i.getBinding();let kt=m.getDepthInformation(Lt[0]);kt&&kt.isValid&&kt.texture&&y.init(kt,s.renderState)}if(Ct&&Ct.includes("camera-access")&&S){t.state.unbindTexture(),m=i.getBinding();for(let kt=0;kt<Lt.length;kt++){let ue=Lt[kt].camera;if(ue){let ge=v[ue];ge||(ge=new Vr,v[ue]=ge);let ae=m.getCameraImage(ue);ge.sourceTexture=ae}}}}for(let Lt=0;Lt<L.length;Lt++){let Gt=N[Lt],Ct=L[Lt];Gt!==null&&Ct!==void 0&&Ct.update(Gt,wt,f||a)}dt&&dt(nt,wt),wt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:wt}),M=null}let Jt=new Nd;Jt.setAnimationLoop(Ot),this.setAnimationLoop=function(nt){dt=nt},this.dispose=function(){}}},rv=new te,Vd=new jt;Vd.set(-1,0,0,0,1,0,0,0,1);lv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ti=null;Tl=class{constructor(t={}){let{canvas:e=td(),context:i=null,depth:s=!0,stencil:o=!1,alpha:a=!1,antialias:c=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:f=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:g=!1,outputBufferType:x=xn}=t;this.isWebGLRenderer=!0;let M;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");M=i.getContextAttributes().alpha}else M=a;let S=x,y=new Set([Ga,Ha,za]),v=new Set([xn,Gn,lr,ms,Ua,Ba]),w=new Uint32Array(4),P=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[]},L=null,N=null,b=[],R=[],X=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=jn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let z=this,V=!1,K=null,et=null,k=null,tt=null;this._outputColorSpace=Ue;let at=0,$=0,mt=null,Q=-1,ct=null,dt=new _e,Ot=new _e,Jt=null,nt=new Xt(0),wt=0,Lt=e.width,Gt=e.height,Ct=1,Qt=null,we=null,kt=new _e(0,0,Lt,Gt),ue=new _e(0,0,Lt,Gt),ge=!1,ae=new Bi,Fe=new xa,Ce=!1,$e=!1,Se=new te,wn=new G,Ne=new _e,cn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},hn=!1;function un(){return mt===null?Ct:1}let H=i;function fn(I,B){return e.getContext(I,B)}let ve,Me,Et,Pe,Vt,qt,D,A,q,pt,lt,xt,St,it,st,vt,U,ot,j,Mt,_t,yt,Ut;try{let I={alpha:!0,depth:s,stencil:o,antialias:c,premultipliedAlpha:h,preserveDrawingBuffer:f,powerPreference:d,failIfMajorPerformanceCaveat:m};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",zt,!1),e.addEventListener("webglcontextrestored",ee,!1),e.addEventListener("webglcontextcreationerror",At,!1),H===null){let B="webgl2";if(H=fn(B,I),H===null)throw fn(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ne()}catch(I){throw e.removeEventListener("webglcontextlost",zt,!1),e.removeEventListener("webglcontextrestored",ee,!1),e.removeEventListener("webglcontextcreationerror",At,!1),Zt("WebGLRenderer: "+I.message),I}function ne(){ve=new vx(H),ve.init(),_t=new nv(H,ve),Me=new cx(H,ve,t,_t),Et=new tv(H,ve),Me.reversedDepthBuffer&&g&&Et.buffers.depth.setReversed(!0),et=H.createFramebuffer(),k=H.createFramebuffer(),tt=H.createFramebuffer(),Pe=new bx(H),Vt=new zy,qt=new ev(H,ve,Et,Vt,Me,_t,Pe),D=new yx(z),A=new Eg(H),yt=new ax(H,A),q=new Mx(H,A,Pe,yt),pt=new Ex(H,q,A,yt,Pe),ot=new Tx(H,Me,qt),st=new hx(Vt),lt=new ky(z,D,ve,Me,yt,st),xt=new ov(z,Vt),St=new Gy,it=new Zy(ve),U=new ox(z,D,Et,pt,M,h),vt=new Qy(z,pt,Me),Ut=new av(H,Pe,Me,Et),j=new lx(H,ve,Pe),Mt=new Sx(H,ve,Pe),Pe.programs=lt.programs,z.capabilities=Me,z.extensions=ve,z.properties=Vt,z.renderLists=St,z.shadowMap=vt,z.state=Et,z.info=Pe}S!==xn&&(X=new wx(S,e.width,e.height,c,s,o));let gt=new Ih(z,H);this.xr=gt,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let I=ve.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=ve.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return Ct},this.setPixelRatio=function(I){I!==void 0&&(Ct=I,this.setSize(Lt,Gt,!1))},this.getSize=function(I){return I.set(Lt,Gt)},this.setSize=function(I,B,J=!0){if(gt.isPresenting){Bt("WebGLRenderer: Can't change size while VR device is presenting.");return}Lt=I,Gt=B,e.width=Math.floor(I*Ct),e.height=Math.floor(B*Ct),J===!0&&(e.style.width=I+"px",e.style.height=B+"px"),X!==null&&X.setSize(e.width,e.height),this.setViewport(0,0,I,B)},this.getDrawingBufferSize=function(I){return I.set(Lt*Ct,Gt*Ct).floor()},this.setDrawingBufferSize=function(I,B,J){Lt=I,Gt=B,Ct=J,e.width=Math.floor(I*J),e.height=Math.floor(B*J),this.setViewport(0,0,I,B)},this.setEffects=function(I){if(S===xn){Zt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(I){for(let B=0;B<I.length;B++)if(I[B].isOutputPass===!0){Bt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}X.setEffects(I||[])},this.getCurrentViewport=function(I){return I.copy(dt)},this.getViewport=function(I){return I.copy(kt)},this.setViewport=function(I,B,J,Y){I.isVector4?kt.set(I.x,I.y,I.z,I.w):kt.set(I,B,J,Y),Et.viewport(dt.copy(kt).multiplyScalar(un()).round())},this.getScissor=function(I){return I.copy(ue)},this.setScissor=function(I,B,J,Y){I.isVector4?ue.set(I.x,I.y,I.z,I.w):ue.set(I,B,J,Y),Et.scissor(Ot.copy(ue).multiplyScalar(un()).round())},this.getScissorTest=function(){return ge},this.setScissorTest=function(I){Et.setScissorTest(ge=I)},this.setOpaqueSort=function(I){Qt=I},this.setTransparentSort=function(I){we=I},this.getClearColor=function(I){return I.copy(U.getClearColor())},this.setClearColor=function(){U.setClearColor(...arguments)},this.getClearAlpha=function(){return U.getClearAlpha()},this.setClearAlpha=function(){U.setClearAlpha(...arguments)},this.clear=function(I=!0,B=!0,J=!0){let Y=0;if(I){let W=!1;if(mt!==null){let Tt=mt.texture.format;W=y.has(Tt)}if(W){let Tt=mt.texture.type,Rt=v.has(Tt),bt=U.getClearColor(),ht=U.getClearAlpha(),Dt=bt.r,Kt=bt.g,le=bt.b;Rt?(w[0]=Dt,w[1]=Kt,w[2]=le,w[3]=ht,H.clearBufferuiv(H.COLOR,0,w)):(P[0]=Dt,P[1]=Kt,P[2]=le,P[3]=ht,H.clearBufferiv(H.COLOR,0,P))}else Y|=H.COLOR_BUFFER_BIT}B&&(Y|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(Y|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&H.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(I){I.setRenderer(this),K=I},this.dispose=function(){e.removeEventListener("webglcontextlost",zt,!1),e.removeEventListener("webglcontextrestored",ee,!1),e.removeEventListener("webglcontextcreationerror",At,!1),U.dispose(),St.dispose(),it.dispose(),qt.dispose(),Vt.dispose(),D.dispose(),pt.dispose(),q.dispose(),yt.dispose(),Ut.dispose(),lt.dispose(),gt.dispose(),gt.removeEventListener("sessionstart",wo),gt.removeEventListener("sessionend",Co),ii.stop()};function zt(I){I.preventDefault(),Rr("WebGLRenderer: Context Lost."),V=!0}function ee(){Rr("WebGLRenderer: Context Restored."),V=!1;let I=Pe.autoReset,B=vt.enabled,J=vt.autoUpdate,Y=vt.needsUpdate,W=vt.type;ne(),Pe.autoReset=I,vt.enabled=B,vt.autoUpdate=J,vt.needsUpdate=Y,vt.type=W}function At(I){Zt("WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function fe(I){let B=I.target;B.removeEventListener("dispose",fe),De(B)}function De(I){Wn(I),Vt.remove(I)}function Wn(I){let B=Vt.get(I).programs;B!==void 0&&(B.forEach(function(J){lt.releaseProgram(J)}),I.isShaderMaterial&&lt.releaseShaderCache(I))}this.renderBufferDirect=function(I,B,J,Y,W,Tt){B===null&&(B=cn);let Rt=W.isMesh&&W.matrixWorld.determinantAffine()<0,bt=Yl(I,B,J,Y,W);Et.setMaterial(Y,Rt);let ht=J.index,Dt=1;if(Y.wireframe===!0){if(ht=q.getWireframeAttribute(J),ht===void 0)return;Dt=2}let Kt=J.drawRange,le=J.attributes.position,Nt=Kt.start*Dt,ce=(Kt.start+Kt.count)*Dt;Tt!==null&&(Nt=Math.max(Nt,Tt.start*Dt),ce=Math.min(ce,(Tt.start+Tt.count)*Dt)),ht!==null?(Nt=Math.max(Nt,0),ce=Math.min(ce,ht.count)):le!=null&&(Nt=Math.max(Nt,0),ce=Math.min(ce,le.count));let r=ce-Nt;if(r<0||r===1/0)return;yt.setup(W,Y,bt,J,ht);let l,u=j;if(ht!==null&&(l=A.get(ht),u=Mt,u.setIndex(l)),W.isMesh)Y.wireframe===!0?(Et.setLineWidth(Y.wireframeLinewidth*un()),u.setMode(H.LINES)):u.setMode(H.TRIANGLES);else if(W.isLine){let p=Y.linewidth;p===void 0&&(p=1),Et.setLineWidth(p*un()),W.isLineSegments?u.setMode(H.LINES):W.isLineLoop?u.setMode(H.LINE_LOOP):u.setMode(H.LINE_STRIP)}else W.isPoints?u.setMode(H.POINTS):W.isSprite&&u.setMode(H.TRIANGLES);if(W.isBatchedMesh)if(ve.get("WEBGL_multi_draw"))u.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let p=W._multiDrawStarts,_=W._multiDrawCounts,T=W._multiDrawCount,C=ht?A.get(ht).bytesPerElement:1,F=Vt.get(Y).currentProgram.getUniforms();for(let O=0;O<T;O++)F.setValue(H,"_gl_DrawID",O),u.render(p[O]/C,_[O])}else if(W.isInstancedMesh)u.renderInstances(Nt,r,W.count);else if(J.isInstancedBufferGeometry){let p=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,_=Math.min(J.instanceCount,p);u.renderInstances(Nt,r,_)}else u.render(Nt,r)};function Ao(I,B,J,Y){K!==null&&I.isNodeMaterial&&K.setObject(Y,I),Ce===!0&&st.setState(I,J,!1),I.transparent===!0&&I.side===Ln&&I.forceSinglePass===!1?(I.side=ln,I.needsUpdate=!0,Ji(I,B,Y),I.side=$n,I.needsUpdate=!0,Ji(I,B,Y),I.side=Ln):Ji(I,B,Y)}this.compile=function(I,B,J=null){J===null&&(J=I),K!==null&&K.renderStart(I,B,J),N=it.get(J),N.init(B),R.push(N),J.traverseVisible(function(W){W.isLight&&W.layers.test(B.layers)&&(N.pushLight(W),W.castShadow&&N.pushShadow(W))}),I!==J&&I.traverseVisible(function(W){W.isLight&&W.layers.test(B.layers)&&(N.pushLight(W),W.castShadow&&N.pushShadow(W))}),N.setupLights(),K!==null&&K.updateLights(N.state.lightsArray),$e=this.localClippingEnabled,Ce=st.init(this.clippingPlanes,$e),Ce===!0&&st.setGlobalState(this.clippingPlanes,B),K!==null&&vt.render(N.state.shadowsArray,J,B);let Y=new Set;return I.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let Tt=W.material;if(Tt)if(Array.isArray(Tt))for(let Rt=0;Rt<Tt.length;Rt++){let bt=Tt[Rt];Ao(bt,J,B,W),Y.add(bt)}else Ao(Tt,J,B,W),Y.add(Tt)}),N=R.pop(),K!==null&&K.renderEnd(),Y},this.compileAsync=function(I,B,J=null){let Y=this.compile(I,B,J);return new Promise(W=>{function Tt(){if(Y.forEach(function(Rt){let ht=Vt.get(Rt).currentProgram;(ht===void 0||ht.isReady())&&Y.delete(Rt)}),Y.size===0){W(I);return}setTimeout(Tt,10)}ve.get("KHR_parallel_shader_compile")!==null?Tt():setTimeout(Tt,10)})};let mr=null;function Xl(I){mr&&mr(I)}function wo(){ii.stop()}function Co(){ii.start()}let ii=new Nd;ii.setAnimationLoop(Xl),typeof self<"u"&&ii.setContext(self),this.setAnimationLoop=function(I){mr=I,gt.setAnimationLoop(I),I===null?ii.stop():ii.start()},gt.addEventListener("sessionstart",wo),gt.addEventListener("sessionend",Co),this.render=function(I,B){if(B!==void 0&&B.isCamera!==!0){Zt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(V===!0)return;K!==null&&K.renderStart(I,B);let J=gt.enabled===!0&&gt.isPresenting===!0,Y=X!==null&&(mt===null||J)&&X.begin(z,mt);if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),gt.enabled===!0&&gt.isPresenting===!0&&(X===null||X.isCompositing()===!1)&&(gt.cameraAutoUpdate===!0&&gt.updateCamera(B),B=gt.getCamera()),I.isScene===!0&&I.onBeforeRender(z,I,B,mt),N=it.get(I,R.length),N.init(B),N.state.textureUnits=qt.getTextureUnits(),R.push(N),Se.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?Fe.setFromArrayCamera(B):ae.setFromProjectionMatrix(Se,In,B.reversedDepth),$e=this.localClippingEnabled,Ce=st.init(this.clippingPlanes,$e),L=St.get(I,b.length),L.init(),b.push(L),this.info.render.frame++,gt.enabled===!0&&gt.isPresenting===!0){let Rt=z.xr.getDepthSensingMesh();Rt!==null&&gr(Rt,B,-1/0,z.sortObjects)}gr(I,B,0,z.sortObjects),L.finish(),K!==null&&K.updateLights(N.state.lightsArray),z.sortObjects===!0&&L.sort(Qt,we),hn=gt.enabled===!1||gt.isPresenting===!1||gt.hasDepthSensing()===!1,hn&&U.addToRenderList(L,I),this.info.autoReset===!0&&this.info.reset(),Ce===!0&&st.beginShadows();let W=N.state.shadowsArray;if(vt.render(W,I,B),Ce===!0&&st.endShadows(),(Y&&X.hasRenderPass())===!1){let Rt=L.opaque,bt=L.transmissive;if(N.setupLights(),B.isArrayCamera){let ht=B.cameras;if(bt.length>0)for(let Dt=0,Kt=ht.length;Dt<Kt;Dt++){let le=ht[Dt];_r(Rt,bt,I,le)}hn&&U.render(I);for(let Dt=0,Kt=ht.length;Dt<Kt;Dt++){let le=ht[Dt];Pi(L,I,le,le.viewport)}}else bt.length>0&&_r(Rt,bt,I,B),hn&&U.render(I),Pi(L,I,B)}mt!==null&&$===0&&(qt.updateMultisampleRenderTarget(mt),qt.updateRenderTargetMipmap(mt)),Y&&X.end(z),I.isScene===!0&&I.onAfterRender(z,I,B),yt.resetDefaultState(),Q=-1,ct=null,R.pop(),R.length>0?(N=R[R.length-1],qt.setTextureUnits(N.state.textureUnits),Ce===!0&&st.setGlobalState(z.clippingPlanes,N.state.camera)):N=null,b.pop(),b.length>0?L=b[b.length-1]:L=null,K!==null&&K.renderEnd()};function gr(I,B,J,Y){if(I.visible===!1)return;if(I.layers.test(B.layers)){if(I.isGroup)J=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(B);else if(I.isLight)N.pushLight(I),I.castShadow&&N.pushShadow(I);else if(I.isSprite){let Rt=B.isArrayCamera?Fe:ae;if(!I.frustumCulled||I.intersectsFrustum(Rt)){Y&&Ne.setFromMatrixPosition(I.matrixWorld).applyMatrix4(Se);let bt=pt.update(I),ht=I.material;ht.visible&&L.push(I,bt,ht,J,Ne.z,null,B)}}else if(I.isMesh||I.isLine||I.isPoints){let Rt=B.isArrayCamera?Fe:ae;if(!I.frustumCulled||I.intersectsFrustum(Rt)){let bt=pt.update(I),ht=I.material;if(Y&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),Ne.copy(I.boundingSphere.center)):(bt.boundingSphere===null&&bt.computeBoundingSphere(),Ne.copy(bt.boundingSphere.center)),Ne.applyMatrix4(I.matrixWorld).applyMatrix4(Se)),Array.isArray(ht)){let Dt=bt.groups;for(let Kt=0,le=Dt.length;Kt<le;Kt++){let Nt=Dt[Kt],ce=ht[Nt.materialIndex];ce&&ce.visible&&L.push(I,bt,ce,J,Ne.z,Nt,B)}}else ht.visible&&L.push(I,bt,ht,J,Ne.z,null,B)}}}let Tt=I.children;for(let Rt=0,bt=Tt.length;Rt<bt;Rt++)gr(Tt[Rt],B,J,Y)}function Pi(I,B,J,Y){let{opaque:W,transmissive:Tt,transparent:Rt}=I;N.setupLightsView(J),Ce===!0&&st.setGlobalState(z.clippingPlanes,J),Y&&Et.viewport(dt.copy(Y)),W.length>0&&Ss(W,B,J),Tt.length>0&&Ss(Tt,B,J),Rt.length>0&&Ss(Rt,B,J),Et.buffers.depth.setTest(!0),Et.buffers.depth.setMask(!0),Et.buffers.color.setMask(!0),Et.setPolygonOffset(!1)}function _r(I,B,J,Y){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(N.state.transmissionRenderTarget[Y.id]===void 0){let Nt=ve.has("EXT_color_buffer_half_float")||ve.has("EXT_color_buffer_float");N.state.transmissionRenderTarget[Y.id]=new En(1,1,{generateMipmaps:!0,type:Nt?Vn:xn,minFilter:Nn,samples:Math.max(4,Me.samples),stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:se.workingColorSpace})}let Tt=N.state.transmissionRenderTarget[Y.id],Rt=Y.viewport||dt;Tt.setSize(Rt.z*z.transmissionResolutionScale,Rt.w*z.transmissionResolutionScale);let bt=z.getRenderTarget(),ht=z.getActiveCubeFace(),Dt=z.getActiveMipmapLevel();z.setRenderTarget(Tt),z.getClearColor(nt),wt=z.getClearAlpha(),wt<1&&z.setClearColor(16777215,.5),z.clear(),hn&&U.render(J);let Kt=z.toneMapping;z.toneMapping=jn;let le=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),N.setupLightsView(Y),Ce===!0&&st.setGlobalState(z.clippingPlanes,Y),Ss(I,J,Y),qt.updateMultisampleRenderTarget(Tt),qt.updateRenderTargetMipmap(Tt),ve.has("WEBGL_multisampled_render_to_texture")===!1){let Nt=!1;for(let ce=0,r=B.length;ce<r;ce++){let l=B[ce],{object:u,geometry:p,material:_,group:T}=l;if(_.side===Ln&&u.layers.test(Y.layers)){let C=_.side;_.side=ln,_.needsUpdate=!0,Po(u,J,Y,p,_,T),_.side=C,_.needsUpdate=!0,Nt=!0}}Nt===!0&&(qt.updateMultisampleRenderTarget(Tt),qt.updateRenderTargetMipmap(Tt))}z.setRenderTarget(bt,ht,Dt),z.setClearColor(nt,wt),le!==void 0&&(Y.viewport=le),z.toneMapping=Kt}function Ss(I,B,J){let Y=B.isScene===!0?B.overrideMaterial:null;for(let W=0,Tt=I.length;W<Tt;W++){let Rt=I[W],{object:bt,geometry:ht,group:Dt}=Rt,Kt=Rt.material;Kt.allowOverride===!0&&Y!==null&&(Kt=Y),bt.layers.test(J.layers)&&Po(bt,B,J,ht,Kt,Dt)}}function Po(I,B,J,Y,W,Tt){K!==null&&W.isNodeMaterial&&K.setObject(I,W),I.onBeforeRender(z,B,J,Y,W,Tt),I.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),W.onBeforeRender(z,B,J,Y,I,Tt),W.transparent===!0&&W.side===Ln&&W.forceSinglePass===!1?(W.side=ln,W.needsUpdate=!0,z.renderBufferDirect(J,B,Y,W,I,Tt),W.side=$n,W.needsUpdate=!0,z.renderBufferDirect(J,B,Y,W,I,Tt),W.side=Ln):z.renderBufferDirect(J,B,Y,W,I,Tt),I.onAfterRender(z,B,J,Y,W,Tt)}function Io(I){let B=0;for(let J of I)J.texture!==null&&B++;return B}function Ji(I,B,J){B.isScene!==!0&&(B=cn);let Y=Vt.get(I),W=N.state.lights,Tt=N.state.shadowsArray,Rt=W.state.version,bt=lt.getParameters(I,W.state,Tt,B,J,N.state.lightProbeGridArray),ht=lt.getProgramCacheKey(bt),Dt=Y.programs;Y.environment=I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial?B.environment:null,Y.fog=B.fog;let Kt=I.isMeshStandardMaterial||I.isMeshLambertMaterial&&!I.envMap||I.isMeshPhongMaterial&&!I.envMap;Y.envMap=D.get(I.envMap||Y.environment,Kt),Y.envMapRotation=Y.environment!==null&&I.envMap===null?B.environmentRotation:I.envMapRotation,Dt===void 0&&(I.addEventListener("dispose",fe),Dt=new Map,Y.programs=Dt,Y.programVariants=new Map);let le=Dt.get(ht);if(le!==void 0){if(Y.currentProgram===le&&Y.lightsStateVersion===Rt)return Ro(I,bt),le}else bt.uniforms=lt.getUniforms(I),K!==null&&I.isNodeMaterial&&K.build(I,J,bt),I.onBeforeCompile(bt,z),le=lt.acquireProgram(bt,ht),Dt.set(ht,le),Y.uniforms=bt.uniforms;let Nt=Y.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(Nt.clippingPlanes=st.uniform),Ro(I,bt),Y.needsLights=Zl(I),Y.lightsStateVersion=Rt,Y.needsLights&&(Nt.ambientLightColor.value=W.state.ambient,Nt.lightProbe.value=W.state.probe,Nt.sunLights.value=W.state.sun,Nt.sunLightShadows.value=W.state.sunShadow,Nt.directionalLights.value=W.state.directional,Nt.directionalLightShadows.value=W.state.directionalShadow,Nt.spotLights.value=W.state.spot,Nt.spotLightShadows.value=W.state.spotShadow,Nt.rectAreaLights.value=W.state.rectArea,Nt.ltc_1.value=W.state.rectAreaLTC1,Nt.ltc_2.value=W.state.rectAreaLTC2,Nt.pointLights.value=W.state.point,Nt.pointLightShadows.value=W.state.pointShadow,Nt.hemisphereLights.value=W.state.hemi,Nt.sunShadowMatrix.value=W.state.sunShadowMatrix,Nt.sunShadowCascade.value=W.state.sunShadowCascade,Nt.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Nt.spotLightMatrix.value=W.state.spotLightMatrix,Nt.spotLightMap.value=W.state.spotLightMap,Nt.pointShadowMatrix.value=W.state.pointShadowMatrix),Y.numLightProbeGrids=Io(N.state.lightProbeGridArray),Y.currentProgram=le,Y.uniformsList=null,le}function Wl(I,B,J,Y,W){let Tt=Vt.get(I),Rt=Tt.currentProgram.id+","+Y+","+W,bt=Tt.programVariants.get(Rt);return bt===void 0?(bt=Ji(I,B,J),Tt.programVariants.set(Rt,bt)):(Tt.currentProgram=bt,Tt.uniformsList=null,Tt.outputColorSpace=Y,Tt.toneMapping=W),bt}function si(I){if(I.uniformsList===null){let B=I.currentProgram.getUniforms();I.uniformsList=ur.seqWithValue(B.seq,I.uniforms)}return I.uniformsList}function Ro(I,B){let J=Vt.get(I);J.outputColorSpace=B.outputColorSpace,J.batching=B.batching,J.batchingColor=B.batchingColor,J.instancing=B.instancing,J.instancingColor=B.instancingColor,J.instancingMorph=B.instancingMorph,J.skinning=B.skinning,J.morphTargets=B.morphTargets,J.morphNormals=B.morphNormals,J.morphColors=B.morphColors,J.morphTargetsCount=B.morphTargetsCount,J.numClippingPlanes=B.numClippingPlanes,J.numIntersection=B.numClipIntersection,J.vertexAlphas=B.vertexAlphas,J.vertexTangents=B.vertexTangents,J.toneMapping=B.toneMapping}function Yl(I,B,J,Y,W){B.isScene!==!0&&(B=cn),qt.resetTextureUnits();let Tt=B.fog,Rt=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?B.environment:null,bt=mt===null?z.outputColorSpace:mt.isXRRenderTarget===!0?mt.texture.colorSpace:se.workingColorSpace,ht=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,Dt=D.get(Y.envMap||Rt,ht),Kt=Y.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,le=!!J.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Nt=!!J.morphAttributes.position,ce=!!J.morphAttributes.normal,r=!!J.morphAttributes.color,l=jn;Y.toneMapped&&(mt===null||mt.isXRRenderTarget===!0)&&(l=z.toneMapping);let u=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,p=u!==void 0?u.length:0,_=Vt.get(Y),T=N.state.lights;if(Ce===!0&&($e===!0||I!==ct)){let Ft=I===ct&&Y.id===Q;st.setState(Y,I,Ft)}let C=!1,F=!1;Y.version===_.__version?_.needsLights&&_.lightsStateVersion!==T.state.version||W.isBatchedMesh&&_.batching===!1||!W.isBatchedMesh&&_.batching===!0||W.isBatchedMesh&&_.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&_.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&_.instancing===!1||!W.isInstancedMesh&&_.instancing===!0||W.isSkinnedMesh&&_.skinning===!1||!W.isSkinnedMesh&&_.skinning===!0||W.isInstancedMesh&&_.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&_.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&_.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&_.instancingMorph===!1&&W.morphTexture!==null||_.envMap!==Dt||Y.fog===!0&&_.fog!==Tt||_.numClippingPlanes!==void 0&&(_.numClippingPlanes!==st.numPlanes||_.numIntersection!==st.numIntersection)||_.vertexAlphas!==Kt||_.vertexTangents!==le||_.morphTargets!==Nt||_.morphNormals!==ce||_.morphColors!==r||_.morphTargetsCount!==p||_.numLightProbeGrids!==Io(N.state.lightProbeGridArray)?C=!0:(_.outputColorSpace!==bt||_.toneMapping!==l)&&(F=!0):(C=!0,_.__version=Y.version);let O=_.currentProgram;(C===!0||F===!0)&&(O=F===!0?Wl(Y,B,W,bt,l):Ji(Y,B,W),K&&Y.isNodeMaterial&&K.onUpdateProgram(Y,O,_));let Z=!1,ft=!1,rt=!1,ut=O.getUniforms(),It=_.uniforms;if(Et.useProgram(O.program)&&(Z=!0,ft=!0,rt=!0),Y.id!==Q&&(Q=Y.id,ft=!0),Z||ct!==I){Et.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),ut.setValue(H,"projectionMatrix",I.projectionMatrix),ut.setValue(H,"viewMatrix",I.matrixWorldInverse);let $t=ut.map.cameraPosition;$t!==void 0&&$t.setValue(H,wn.setFromMatrixPosition(I.matrixWorld)),Me.logarithmicDepthBuffer&&ut.setValue(H,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&ut.setValue(H,"isOrthographic",I.isOrthographicCamera===!0),ct!==I&&(ct=I,ft=!0,rt=!0)}if(_.needsLights&&(T.state.sunShadowMap.length>0&&ut.setValue(H,"sunShadowMap",T.state.sunShadowMap,qt),T.state.directionalShadowMap.length>0&&ut.setValue(H,"directionalShadowMap",T.state.directionalShadowMap,qt),T.state.spotShadowMap.length>0&&ut.setValue(H,"spotShadowMap",T.state.spotShadowMap,qt),T.state.pointShadowMap.length>0&&ut.setValue(H,"pointShadowMap",T.state.pointShadowMap,qt)),W.isSkinnedMesh){ut.setOptional(H,W,"bindMatrix"),ut.setOptional(H,W,"bindMatrixInverse");let Ft=W.skeleton;Ft&&(Ft.boneTexture===null&&Ft.computeBoneTexture(),ut.setValue(H,"boneTexture",Ft.boneTexture,qt))}W.isBatchedMesh&&(ut.setOptional(H,W,"batchingTexture"),ut.setValue(H,"batchingTexture",W._matricesTexture,qt),ut.setOptional(H,W,"batchingIdTexture"),ut.setValue(H,"batchingIdTexture",W._indirectTexture,qt),ut.setOptional(H,W,"batchingColorTexture"),W._colorsTexture!==null&&ut.setValue(H,"batchingColorTexture",W._colorsTexture,qt));let Yt=J.morphAttributes;if((Yt.position!==void 0||Yt.normal!==void 0||Yt.color!==void 0)&&ot.update(W,J,O),(ft||_.receiveShadow!==W.receiveShadow)&&(_.receiveShadow=W.receiveShadow,ut.setValue(H,"receiveShadow",W.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&B.environment!==null&&(It.envMapIntensity.value=B.environmentIntensity),It.dfgLUT!==void 0&&(It.dfgLUT.value=cv()),ft){if(ut.setValue(H,"toneMappingExposure",z.toneMappingExposure),_.needsLights&&ql(It,rt),Tt&&Y.fog===!0&&xt.refreshFogUniforms(It,Tt),xt.refreshMaterialUniforms(It,Y,Ct,Gt,N.state.transmissionRenderTarget[I.id]),_.needsLights&&_.numLightProbeGrids>0){let Ft=E,$t=0;for(let be of N.state.lightProbeGridArray)be.texture!==null&&(Ft.textures[$t]=be.texture,Ft.min[$t]=be.boundingBox.min,Ft.max[$t]=be.boundingBox.max,Ft.resolution[$t]=be.resolution,$t++);for(let be in Ft)Ft[be].length=$t;It.probesSH.value=Ft.textures,It.probesMin.value=Ft.min,It.probesMax.value=Ft.max,It.probesResolution.value=Ft.resolution}ur.upload(H,si(_),It,qt)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(ur.upload(H,si(_),It,qt),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&ut.setValue(H,"center",W.center),ut.setValue(H,"modelViewMatrix",W.modelViewMatrix),ut.setValue(H,"normalMatrix",W.normalMatrix),ut.setValue(H,"modelMatrix",W.matrixWorld),Y.uniformsGroups!==void 0){let Ft=Y.uniformsGroups;for(let $t=0,be=Ft.length;$t<be;$t++){let Mn=Ft[$t];Ut.update(Mn,O),Ut.bind(Mn,O)}}return O}function ql(I,B){I.ambientLightColor.needsUpdate=B,I.lightProbe.needsUpdate=B,I.sunLights.needsUpdate=B,I.sunLightShadows.needsUpdate=B,I.directionalLights.needsUpdate=B,I.directionalLightShadows.needsUpdate=B,I.pointLights.needsUpdate=B,I.pointLightShadows.needsUpdate=B,I.spotLights.needsUpdate=B,I.spotLightShadows.needsUpdate=B,I.rectAreaLights.needsUpdate=B,I.hemisphereLights.needsUpdate=B}function Zl(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return at},this.getActiveMipmapLevel=function(){return $},this.getRenderTarget=function(){return mt},this.setRenderTargetTextures=function(I,B,J){let Y=Vt.get(I);Y.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),Vt.get(I.texture).__webglTexture=B,Vt.get(I.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:J,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,B){let J=Vt.get(I);J.__webglFramebuffer=B,J.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(I,B=0,J=0){mt=I,at=B,$=J;let Y=null,W=!1,Tt=!1;if(I){let bt=Vt.get(I);if(bt.__useDefaultFramebuffer!==void 0){Et.bindFramebuffer(H.FRAMEBUFFER,bt.__webglFramebuffer),dt.copy(I.viewport),Ot.copy(I.scissor),Jt=I.scissorTest,Et.viewport(dt),Et.scissor(Ot),Et.setScissorTest(Jt),Q=-1;return}else if(bt.__webglFramebuffer===void 0)qt.setupRenderTarget(I);else if(bt.__hasExternalTextures)qt.rebindTextures(I,Vt.get(I.texture).__webglTexture,Vt.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let Kt=I.depthTexture;if(bt.__boundDepthTexture!==Kt){if(Kt!==null&&Vt.has(Kt)&&(I.width!==Kt.image.width||I.height!==Kt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");qt.setupDepthRenderbuffer(I)}}let ht=I.texture;(ht.isData3DTexture||ht.isDataArrayTexture||ht.isCompressedArrayTexture)&&(Tt=!0);let Dt=Vt.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(Dt[B])?Y=Dt[B][J]:Y=Dt[B],W=!0):I.samples>0&&qt.useMultisampledRTT(I)===!1?Y=Vt.get(I).__webglMultisampledFramebuffer:Array.isArray(Dt)?Y=Dt[J]:Y=Dt,dt.copy(I.viewport),Ot.copy(I.scissor),Jt=I.scissorTest}else dt.copy(kt).multiplyScalar(Ct).floor(),Ot.copy(ue).multiplyScalar(Ct).floor(),Jt=ge;if(J!==0&&(Y=et),Et.bindFramebuffer(H.FRAMEBUFFER,Y)&&Et.drawBuffers(I,Y),Et.viewport(dt),Et.scissor(Ot),Et.setScissorTest(Jt),W){let bt=Vt.get(I.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+B,bt.__webglTexture,J)}else if(Tt){let bt=B;for(let ht=0;ht<I.textures.length;ht++){let Dt=Vt.get(I.textures[ht]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+ht,Dt.__webglTexture,J,bt)}}else if(I!==null&&J!==0){let bt=Vt.get(I.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,bt.__webglTexture,J)}Q=-1};function Lo(I){let B=Vt.get(I);return(B.__readFormat!==I.format||B.__readType!==I.type)&&(B.__readFormat=I.format,B.__readType=I.type,B.__formatReadable=Me.textureFormatReadable(I.format),B.__typeReadable=Me.textureTypeReadable(I.type)),B}this.readRenderTargetPixels=function(I,B,J,Y,W,Tt,Rt,bt=0){if(!(I&&I.isWebGLRenderTarget)){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ht=Vt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Rt!==void 0&&(ht=ht[Rt],Array.isArray(ht)&&(ht=ht[0])),ht){Et.bindFramebuffer(H.FRAMEBUFFER,ht);try{let Dt=I.textures[bt],Kt=Dt.format,le=Dt.type;I.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+bt);let Nt=Lo(Dt);if(Nt.__formatReadable===!1){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Nt.__typeReadable===!1){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=I.width-Y&&J>=0&&J<=I.height-W&&H.readPixels(B,J,Y,W,_t.convert(Kt),_t.convert(le),Tt)}finally{let Dt=mt!==null?Vt.get(mt).__webglFramebuffer:null;Et.bindFramebuffer(H.FRAMEBUFFER,Dt)}}},this.readRenderTargetPixelsAsync=async function(I,B,J,Y,W,Tt,Rt,bt=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ht=Vt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Rt!==void 0&&(ht=ht[Rt],Array.isArray(ht)&&(ht=ht[0])),ht)if(B>=0&&B<=I.width-Y&&J>=0&&J<=I.height-W){Et.bindFramebuffer(H.FRAMEBUFFER,ht);let Dt=I.textures[bt],Kt=Dt.format,le=Dt.type;I.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+bt);let Nt=Lo(Dt);if(Nt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Nt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ce=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,ce),H.bufferData(H.PIXEL_PACK_BUFFER,Tt.byteLength,H.STREAM_READ),H.readPixels(B,J,Y,W,_t.convert(Kt),_t.convert(le),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null);let r=mt!==null?Vt.get(mt).__webglFramebuffer:null;Et.bindFramebuffer(H.FRAMEBUFFER,r);let l=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await nd(H,l,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,ce),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,Tt),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(ce),H.deleteSync(l),Tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,B=null,J=0){let Y=Math.pow(2,-J),W=Math.floor(I.image.width*Y),Tt=Math.floor(I.image.height*Y),Rt=B!==null?B.x:0,bt=B!==null?B.y:0;qt.setTexture2D(I,0),H.copyTexSubImage2D(H.TEXTURE_2D,J,0,0,Rt,bt,W,Tt),Et.unbindTexture()},this.copyTextureToTexture=function(I,B,J=null,Y=null,W=0,Tt=0){let Rt,bt,ht,Dt,Kt,le,Nt,ce,r,l=I.isCompressedTexture?I.mipmaps[Tt]:I.image;if(J!==null)Rt=J.max.x-J.min.x,bt=J.max.y-J.min.y,ht=J.isBox3?J.max.z-J.min.z:1,Dt=J.min.x,Kt=J.min.y,le=J.isBox3?J.min.z:0;else{let ut=Math.pow(2,-W);Rt=Math.floor(l.width*ut),bt=Math.floor(l.height*ut),I.isDataArrayTexture?ht=l.depth:I.isData3DTexture?ht=Math.floor(l.depth*ut):ht=1,Dt=0,Kt=0,le=0}Y!==null?(Nt=Y.x,ce=Y.y,r=Y.z):(Nt=0,ce=0,r=0);let u=_t.convert(B.format),p=_t.convert(B.type),_;B.isData3DTexture?(qt.setTexture3D(B,0),_=H.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(qt.setTexture2DArray(B,0),_=H.TEXTURE_2D_ARRAY):(qt.setTexture2D(B,0),_=H.TEXTURE_2D),Et.activeTexture(H.TEXTURE0),Et.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,B.flipY),Et.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),Et.pixelStorei(H.UNPACK_ALIGNMENT,B.unpackAlignment);let T=Et.getParameter(H.UNPACK_ROW_LENGTH),C=Et.getParameter(H.UNPACK_IMAGE_HEIGHT),F=Et.getParameter(H.UNPACK_SKIP_PIXELS),O=Et.getParameter(H.UNPACK_SKIP_ROWS),Z=Et.getParameter(H.UNPACK_SKIP_IMAGES);Et.pixelStorei(H.UNPACK_ROW_LENGTH,l.width),Et.pixelStorei(H.UNPACK_IMAGE_HEIGHT,l.height),Et.pixelStorei(H.UNPACK_SKIP_PIXELS,Dt),Et.pixelStorei(H.UNPACK_SKIP_ROWS,Kt),Et.pixelStorei(H.UNPACK_SKIP_IMAGES,le);let ft=I.isDataArrayTexture||I.isData3DTexture,rt=B.isDataArrayTexture||B.isData3DTexture;if(I.isDepthTexture){let ut=Vt.get(I),It=Vt.get(B),Yt=Vt.get(ut.__renderTarget),Ft=Vt.get(It.__renderTarget);Et.bindFramebuffer(H.READ_FRAMEBUFFER,Yt.__webglFramebuffer),Et.bindFramebuffer(H.DRAW_FRAMEBUFFER,Ft.__webglFramebuffer);for(let $t=0;$t<ht;$t++)ft&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Vt.get(I).__webglTexture,W,le+$t),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Vt.get(B).__webglTexture,Tt,r+$t)),H.blitFramebuffer(Dt,Kt,Dt+Rt,Kt+bt,Nt,ce,Nt+Rt,ce+bt,H.DEPTH_BUFFER_BIT,H.NEAREST);Et.bindFramebuffer(H.READ_FRAMEBUFFER,null),Et.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(W!==0||I.isRenderTargetTexture||Vt.has(I)){let ut=Vt.get(I),It=Vt.get(B);Et.bindFramebuffer(H.READ_FRAMEBUFFER,k),Et.bindFramebuffer(H.DRAW_FRAMEBUFFER,tt);for(let Yt=0;Yt<ht;Yt++)ft?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,ut.__webglTexture,W,le+Yt):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,ut.__webglTexture,W),rt?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,It.__webglTexture,Tt,r+Yt):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,It.__webglTexture,Tt),W!==0?H.blitFramebuffer(Dt,Kt,Dt+Rt,Kt+bt,Nt,ce,Nt+Rt,ce+bt,H.COLOR_BUFFER_BIT,H.NEAREST):rt?H.copyTexSubImage3D(_,Tt,Nt,ce,r+Yt,Dt,Kt,Rt,bt):H.copyTexSubImage2D(_,Tt,Nt,ce,Dt,Kt,Rt,bt);Et.bindFramebuffer(H.READ_FRAMEBUFFER,null),Et.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else rt?I.isDataTexture||I.isData3DTexture?H.texSubImage3D(_,Tt,Nt,ce,r,Rt,bt,ht,u,p,l.data):B.isCompressedArrayTexture?H.compressedTexSubImage3D(_,Tt,Nt,ce,r,Rt,bt,ht,u,l.data):H.texSubImage3D(_,Tt,Nt,ce,r,Rt,bt,ht,u,p,l):I.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,Tt,Nt,ce,Rt,bt,u,p,l.data):I.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,Tt,Nt,ce,l.width,l.height,u,l.data):H.texSubImage2D(H.TEXTURE_2D,Tt,Nt,ce,Rt,bt,u,p,l);Et.pixelStorei(H.UNPACK_ROW_LENGTH,T),Et.pixelStorei(H.UNPACK_IMAGE_HEIGHT,C),Et.pixelStorei(H.UNPACK_SKIP_PIXELS,F),Et.pixelStorei(H.UNPACK_SKIP_ROWS,O),Et.pixelStorei(H.UNPACK_SKIP_IMAGES,Z),Tt===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&H.generateMipmap(_),Et.unbindTexture()},this.initRenderTarget=function(I){Vt.get(I).__webglFramebuffer===void 0&&qt.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?qt.setTextureCube(I,0):I.isData3DTexture?qt.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?qt.setTexture2DArray(I,0):qt.setTexture2D(I,0),Et.unbindTexture()},this.resetState=function(){at=0,$=0,mt=null,Et.reset(),yt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return In}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=se._getDrawingBufferColorSpace(t),e.unpackColorSpace=se._getUnpackColorSpace()}}});function fv(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function dv(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function pv(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Yd),this.state=de.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function mv(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Hi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=de.DOLLY;break;case Hi.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=de.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=de.ROTATE}break;case Hi.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=de.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=de.PAN}break;default:this.state=de.NONE}this.state!==de.NONE&&this.dispatchEvent(Lh)}function gv(n){switch(this.state){case de.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case de.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case de.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function _v(n){this.enabled===!1||this.enableZoom===!1||this.state!==de.NONE||(n.preventDefault(),this.dispatchEvent(Lh),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(Yd))}function xv(n){this.enabled!==!1&&this._handleKeyDown(n)}function yv(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Gi.ROTATE:if(this.enableRotate===!1){this.state=de.NONE;break}this._handleTouchStartRotate(n),this.state=de.TOUCH_ROTATE;break;case Gi.PAN:if(this.enablePan===!1){this.state=de.NONE;break}this._handleTouchStartPan(n),this.state=de.TOUCH_PAN;break;default:this.state=de.NONE}break;case 2:switch(this.touches.TWO){case Gi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=de.TOUCH_DOLLY_PAN;break;case Gi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=de.TOUCH_DOLLY_ROTATE;break;default:this.state=de.NONE}break;default:this.state=de.NONE}this.state!==de.NONE&&this.dispatchEvent(Lh)}function vv(n){switch(this._trackPointer(n),this.state){case de.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case de.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case de.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case de.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=de.NONE}}function Mv(n){this.enabled!==!1&&n.preventDefault()}function Sv(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function bv(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Xd,Lh,Yd,wl,Wd,uv,Ve,yn,de,Rh,Cl,qd=dn(()=>{_s();Xd={type:"change"},Lh={type:"start"},Yd={type:"end"},wl=new pi,Wd=new Tn,uv=Math.cos(70*hr.DEG2RAD),Ve=new G,yn=2*Math.PI,de={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Rh=1e-6,Cl=class extends no{constructor(t,e=null){super(t,e),this.state=de.NONE,this.target=new G,this.cursor=new G,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Hi.ROTATE,MIDDLE:Hi.DOLLY,RIGHT:Hi.PAN},this.touches={ONE:Gi.ROTATE,TWO:Gi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new G,this._lastQuaternion=new tn,this._lastTargetPosition=new G,this._quat=new tn().setFromUnitVectors(t.up,new G(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new ir,this._sphericalDelta=new ir,this._scale=1,this._panOffset=new G,this._rotateStart=new Ht,this._rotateEnd=new Ht,this._rotateDelta=new Ht,this._panStart=new Ht,this._panEnd=new Ht,this._panDelta=new Ht,this._dollyStart=new Ht,this._dollyEnd=new Ht,this._dollyDelta=new Ht,this._dollyDirection=new G,this._mouse=new Ht,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=dv.bind(this),this._onPointerDown=fv.bind(this),this._onPointerUp=pv.bind(this),this._onContextMenu=Mv.bind(this),this._onMouseWheel=_v.bind(this),this._onKeyDown=xv.bind(this),this._onTouchStart=yv.bind(this),this._onTouchMove=vv.bind(this),this._onMouseDown=mv.bind(this),this._onMouseMove=gv.bind(this),this._interceptControlDown=Sv.bind(this),this._interceptControlUp=bv.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=de.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Xd),this.update(),this.state=de.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;Ve.copy(e).sub(this.target),Ve.applyQuaternion(this._quat),this._spherical.setFromVector3(Ve),this.autoRotate&&this.state===de.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=yn:i>Math.PI&&(i-=yn),s<-Math.PI?s+=yn:s>Math.PI&&(s-=yn),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let o=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),o=a!=this._spherical.radius}if(Ve.setFromSpherical(this._spherical),Ve.applyQuaternion(this._quatInverse),e.copy(this.target).add(Ve),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let c=Ve.length();a=this._clampDistance(c*this._scale);let h=c-a;this.object.position.addScaledVector(this._dollyDirection,h),this.object.updateMatrixWorld(),o=!!h}else if(this.object.isOrthographicCamera){let c=new G(this._mouse.x,this._mouse.y,0);c.unproject(this.object);let h=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),o=h!==this.object.zoom;let f=new G(this._mouse.x,this._mouse.y,0);f.unproject(this.object),this.object.position.sub(f).add(c),this.object.updateMatrixWorld(),a=Ve.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(wl.origin.copy(this.object.position),wl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(wl.direction))<uv?this.object.lookAt(this.target):(Wd.setFromNormalAndCoplanarPoint(this.object.up,this.target),wl.intersectPlane(Wd,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),o=!0)}return this._scale=1,this._performCursorZoom=!1,o||this._lastPosition.distanceToSquared(this.object.position)>Rh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Rh||this._lastTargetPosition.distanceToSquared(this.target)>Rh?(this.dispatchEvent(Xd),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?yn/60*this.autoRotateSpeed*t:yn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Ve.setFromMatrixColumn(e,0),Ve.multiplyScalar(-t),this._panOffset.add(Ve)}_panUp(t,e){this.screenSpacePanning===!0?Ve.setFromMatrixColumn(e,1):(Ve.setFromMatrixColumn(e,0),Ve.crossVectors(this.object.up,Ve)),Ve.multiplyScalar(t),this._panOffset.add(Ve)}_pan(t,e){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Ve.copy(s).sub(this.target);let o=Ve.length();o*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*o/i.clientHeight,this.object.matrix),this._panUp(2*e*o/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=t-i.left,o=e-i.top,a=i.width,c=i.height;this._mouse.x=s/a*2-1,this._mouse.y=-(o/c)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(yn*this._rotateDelta.x/e.clientHeight),this._rotateUp(yn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(yn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-yn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(yn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-yn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,o=Math.sqrt(i*i+s*s);this._dollyStart.set(0,o)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),o=.5*(t.pageY+i.y);this._rotateEnd.set(s,o)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(yn*this._rotateDelta.x/e.clientHeight),this._rotateUp(yn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,o=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,o),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(t.pageX+e.x)*.5,c=(t.pageY+e.y)*.5;this._updateZoomParameters(a,c)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Ht,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}});var nn,Pl,Zd=dn(()=>{_s();qd();nn=256,Pl=class{constructor(t){this.el=t,this.renderer=new Tl({antialias:!0}),this.renderer.setPixelRatio(Math.min(2,window.devicePixelRatio||1)),this.renderer.setClearColor(1776671),t.appendChild(this.renderer.domElement),this.cena=new Dr,this.camera=new Be(35,1,1,5e3),this.camera.up.set(0,0,1),this.camera.position.set(0,-330,260),this.controles=new Cl(this.camera,this.renderer.domElement),this.controles.enableDamping=!1,this.controles.addEventListener("change",()=>this.desenhar()),this.cena.add(new $r(16777215,4473936,1.6));let e=new zi(16777215,1.6);e.position.set(-150,-250,400),this.cena.add(e);let i=new zi(16777215,.5);i.position.set(200,250,150),this.cena.add(i),this.cena.add(this.criarMesa()),this.grupo=new pn,this.cena.add(this.grupo),this.caixa=null,new ResizeObserver(()=>{this.redimensionar(),this.caixa||this.vista(this._vista||"3d")}).observe(t),this.redimensionar(),this.vista("3d")}criarMesa(){let t=new pn,e=new qe(new ls(nn,nn),new Rn({color:2763825}));e.position.z=-.05,t.add(e);let i=[];for(let a=-nn/2;a<=nn/2;a+=10)i.push(a,-nn/2,0,a,nn/2,0,-nn/2,a,0,nn/2,a,0);let s=new Ye;s.setAttribute("position",new Ze(i,3)),t.add(new rs(s,new gi({color:3882308})));let o=new os(new Ye().setFromPoints([new G(-nn/2,-nn/2,.02),new G(nn/2,-nn/2,.02),new G(nn/2,nn/2,.02),new G(-nn/2,nn/2,.02)]),new gi({color:44610}));return t.add(o),t}redimensionar(){let t=this.el.clientWidth||1,e=this.el.clientHeight||1;this.renderer.setSize(t,e,!1),this.renderer.domElement.style.width="100%",this.renderer.domElement.style.height="100%",this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.desenhar()}desenhar(){this._pedido||(this._pedido=requestAnimationFrame(()=>{this._pedido=null,this.renderer.render(this.cena,this.camera)}))}limpar(){for(let t of[...this.grupo.children])this.grupo.remove(t),t.geometry.dispose(),t.material.dispose();this.caixa=null,this.desenhar()}mostrar(t,e=!1){let i=!!this.caixa;this.limpar();let s=new on;for(let a of t){if(!a.posicoes||!a.posicoes.length)continue;let c=new Ye;c.setAttribute("position",new ke(a.posicoes,3)),c.computeVertexNormals(),c.computeBoundingBox(),s.union(c.boundingBox);let h=new xi({color:new Xt(a.cor||"#e8e9eb"),roughness:.65,metalness:.05,transparent:a.opacidade!=null,opacity:a.opacidade??1});this.grupo.add(new qe(c,h))}if(s.isEmpty())return;let o=s.getCenter(new G);this.grupo.position.set(-o.x,-o.y,0),this.caixa=s.clone().translate(new G(-o.x,-o.y,0)),(e||!i)&&this.vista(this._vista||"3d"),this.desenhar()}vista(t){t!=="ajustar"&&(this._vista=t);let e=this.caixa,i=e?e.getSize(new G):new G(120,120,20),s=e?e.getCenter(new G):new G,a=Math.max(40,i.length()/2)/Math.sin(this.camera.fov*Math.PI/180/2)*(this.camera.aspect<1?1.35/Math.max(.5,this.camera.aspect):1.1),c=this._vista||"3d",h=c==="topo"?new G(0,-.001,1):c==="frente"?new G(0,-1,.05):new G(0,-1,.85);h.normalize(),this.controles.target.copy(s),this.camera.position.copy(s).addScaledVector(h,a),this.camera.near=Math.max(.5,a/100),this.camera.far=a*20,this.camera.updateProjectionMatrix(),this.controles.update(),this.desenhar()}}});async function Jd(n,t=1600){let e;try{e=await createImageBitmap(n)}catch{e=await new Promise((c,h)=>{let f=new Image;f.onload=()=>c(f),f.onerror=()=>h(new Error("N\xE3o consegui abrir essa imagem. Use JPG, PNG ou WEBP.")),f.src=URL.createObjectURL(n)})}let i=e.width,s=e.height,o=Math.min(1,t/Math.max(i,s)),a=document.createElement("canvas");return a.width=Math.max(1,Math.round(i*o)),a.height=Math.max(1,Math.round(s*o)),a.getContext("2d").drawImage(e,0,0,a.width,a.height),a}function Il(n,t,e,i=null){let s=document.createElement("canvas");s.width=t,s.height=e;let o=s.getContext("2d",{willReadFrequently:!0});return o.imageSmoothingEnabled=!0,o.imageSmoothingQuality="high",i?o.drawImage(n,i.x,i.y,i.w,i.h,0,0,t,e):o.drawImage(n,0,0,t,e),o.getImageData(0,0,t,e)}function Kd(n,t=1024){let e=Math.min(1,t/Math.max(n.width,n.height)),i=document.createElement("canvas");return i.width=Math.round(n.width*e),i.height=Math.round(n.height*e),i.getContext("2d").drawImage(n,0,0,i.width,i.height),new Promise(s=>i.toBlob(s,"image/png"))}function Rl(n){let{data:t,width:e,height:i}=n,s=new Float32Array(e*i);for(let o=0,a=0;o<s.length;o++,a+=4){let c=t[a+3]/255,h=(.2126*t[a]+.7152*t[a+1]+.0722*t[a+2])/255;s[o]=h*c+(1-c)}return s}function Nh(n){let{data:t}=n,e=new Float32Array(t.length/4);for(let i=0;i<e.length;i++)e[i]=t[i*4+3]/255;return e}function go(n,t,e,i=1,s=1){if(i<1||s<1)return n;let o=Float32Array.from(n),a=new Float32Array(n.length);for(let c=0;c<s;c++){for(let h=0;h<e;h++)for(let f=0;f<t;f++){let d=0,m=0;for(let g=-i;g<=i;g++){let x=Math.min(t-1,Math.max(0,f+g));d+=o[h*t+x],m++}a[h*t+f]=d/m}for(let h=0;h<e;h++)for(let f=0;f<t;f++){let d=0,m=0;for(let g=-i;g<=i;g++){let x=Math.min(e-1,Math.max(0,h+g));d+=a[x*t+f],m++}o[h*t+f]=d/m}}return o}function $d(n,t){let e=Math.min(1,300/Math.max(n.width,n.height)),i=Math.max(1,Math.round(n.width*e)),s=Math.max(1,Math.round(n.height*e)),o=Il(n,i,s),a=Rl(o),c=Nh(o),h=i,f=s,d=-1,m=-1;for(let P=0;P<s;P++)for(let E=0;E<i;E++){let L=P*i+E;c[L]>.5&&a[L]<t&&(E<h&&(h=E),E>d&&(d=E),P<f&&(f=P),P>m&&(m=P))}if(d<0)return{x:0,y:0,w:n.width,h:n.height,folga:0};let g=2,x=Math.max(0,(h-g)/e),M=Math.max(0,(f-g)/e),S=Math.min(n.width,(d+1+g)/e),y=Math.min(n.height,(m+1+g)/e),v=Math.min(n.width,(d+1)/e)-Math.max(0,h/e),w=Math.min(n.height,(m+1)/e)-Math.max(0,f/e);return{x,y:M,w:S-x,h:y-M,util:v,utilH:w}}var Dh=dn(()=>{});function jd(n,t,e,i){let s=2*(t-1)*(e-1)+4*(t-1+e-1)+2*(t-1+e-1),o=new Float32Array(s*9+64),a=0,c=S=>S*i,h=S=>(e-1-S)*i,f=(S,y,v,w,P,E,L,N,b)=>{o[a++]=S,o[a++]=y,o[a++]=v,o[a++]=w,o[a++]=P,o[a++]=E,o[a++]=L,o[a++]=N,o[a++]=b},d=(S,y)=>n[y*t+S];for(let S=0;S<e-1;S++){let y=h(S),v=h(S+1);for(let w=0;w<t-1;w++){let P=c(w),E=c(w+1),L=d(w,S+1),N=d(w+1,S+1),b=d(w+1,S),R=d(w,S);Math.abs(L-b)<=Math.abs(N-R)?(f(P,v,L,E,v,N,E,y,b),f(P,v,L,E,y,b,P,y,R)):(f(P,v,L,E,v,N,P,y,R),f(E,v,N,E,y,b,P,y,R))}}let m=[];for(let S=0;S<t;S++)m.push([c(S),h(e-1),d(S,e-1)]);for(let S=e-2;S>=0;S--)m.push([c(t-1),h(S),d(t-1,S)]);for(let S=t-2;S>=0;S--)m.push([c(S),h(0),d(S,0)]);for(let S=1;S<e-1;S++)m.push([c(0),h(S),d(0,S)]);for(let S=0;S<m.length;S++){let[y,v,w]=m[S],[P,E,L]=m[(S+1)%m.length];f(y,v,0,P,E,0,P,E,L),f(y,v,0,P,E,L,y,v,w)}let g=h(e-1),x=h(0),M=(S,y,v,w,P,E)=>f(S,y,0,P,E,0,v,w,0);for(let S=1;S<t-2;S++){let y=c(S),v=c(S+1);M(y,g,v,g,v,x),M(y,g,v,x,y,x)}{let S=c(0),y=c(1);for(let v=e-1;v>0;v--)M(y,g,S,h(v-1),S,h(v));M(y,g,y,x,S,x)}{let S=c(t-2),y=c(t-1);for(let v=e-1;v>0;v--)M(S,x,y,h(v),y,h(v-1));M(S,x,S,g,y,g)}return o.subarray(0,a)}function tp(n,t,e,i,s){let o=new Float32Array(t*e),a=s.espMin,c=Math.max(s.espMax,s.espMin+.2);for(let h=0;h<e;h++)for(let f=0;f<t;f++){let d=h*t+f;if(s.borda>0&&Qd(f,h,t,e,i)<s.borda){o[d]=c;continue}let m=s.inverter?1-n[d]:n[d];o[d]=c-m*(c-a)}return o}function ep(n,t,e,i,s){let o=new Float32Array(t*e),a=s.base+s.relevo;for(let c=0;c<e;c++)for(let h=0;h<t;h++){let f=c*t+h;if(s.moldura>0&&Qd(h,c,t,e,i)<s.moldura){o[f]=a+s.alturaMoldura;continue}let d=s.inverter?n[f]:1-n[f];o[f]=s.base+d*s.relevo}return o}var Qd,np=dn(()=>{Qd=(n,t,e,i,s)=>Math.min(n,t,e-1-n,i-1-t)*s});var ip=Iu((TT,Ll)=>{(function(){"use strict";var n={};n.version="6.4.2.2",n.use_lines=!0,n.use_xyz=!1;var t=!1;typeof Ll<"u"&&Ll.exports?(Ll.exports=n,t=!0):(typeof define=="function"&&define.amd&&define(n),typeof document<"u"?window.ClipperLib=n:self.ClipperLib=n);var e;if(t){var i="chrome";e="Netscape"}else{var i=navigator.userAgent.toString().toLowerCase();e=navigator.appName}var s={};i.indexOf("chrome")!=-1&&i.indexOf("chromium")==-1?s.chrome=1:s.chrome=0,i.indexOf("chromium")!=-1?s.chromium=1:s.chromium=0,i.indexOf("safari")!=-1&&i.indexOf("chrome")==-1&&i.indexOf("chromium")==-1?s.safari=1:s.safari=0,i.indexOf("firefox")!=-1?s.firefox=1:s.firefox=0,i.indexOf("firefox/17")!=-1?s.firefox17=1:s.firefox17=0,i.indexOf("firefox/15")!=-1?s.firefox15=1:s.firefox15=0,i.indexOf("firefox/3")!=-1?s.firefox3=1:s.firefox3=0,i.indexOf("opera")!=-1?s.opera=1:s.opera=0,i.indexOf("msie 10")!=-1?s.msie10=1:s.msie10=0,i.indexOf("msie 9")!=-1?s.msie9=1:s.msie9=0,i.indexOf("msie 8")!=-1?s.msie8=1:s.msie8=0,i.indexOf("msie 7")!=-1?s.msie7=1:s.msie7=0,i.indexOf("msie ")!=-1?s.msie=1:s.msie=0,n.biginteger_used=null;var o,a=0xdeadbeefcafe,c=(a&16777215)==15715070;function h(r,l,u){n.biginteger_used=1,r!=null&&(typeof r=="number"&&typeof l>"u"?this.fromInt(r):typeof r=="number"?this.fromNumber(r,l,u):l==null&&typeof r!="string"?this.fromString(r,256):this.fromString(r,l))}function f(){return new h(null,void 0,void 0)}function d(r,l,u,p,_,T){for(;--T>=0;){var C=l*this[r++]+u[p]+_;_=Math.floor(C/67108864),u[p++]=C&67108863}return _}function m(r,l,u,p,_,T){for(var C=l&32767,F=l>>15;--T>=0;){var O=this[r]&32767,Z=this[r++]>>15,ft=F*O+Z*C;O=C*O+((ft&32767)<<15)+u[p]+(_&1073741823),_=(O>>>30)+(ft>>>15)+F*Z+(_>>>30),u[p++]=O&1073741823}return _}function g(r,l,u,p,_,T){for(var C=l&16383,F=l>>14;--T>=0;){var O=this[r]&16383,Z=this[r++]>>14,ft=F*O+Z*C;O=C*O+((ft&16383)<<14)+u[p]+_,_=(O>>28)+(ft>>14)+F*Z,u[p++]=O&268435455}return _}c&&e=="Microsoft Internet Explorer"?(h.prototype.am=m,o=30):c&&e!="Netscape"?(h.prototype.am=d,o=26):(h.prototype.am=g,o=28),h.prototype.DB=o,h.prototype.DM=(1<<o)-1,h.prototype.DV=1<<o;var x=52;h.prototype.FV=Math.pow(2,x),h.prototype.F1=x-o,h.prototype.F2=2*o-x;var M="0123456789abcdefghijklmnopqrstuvwxyz",S=new Array,y,v;for(y=48,v=0;v<=9;++v)S[y++]=v;for(y=97,v=10;v<36;++v)S[y++]=v;for(y=65,v=10;v<36;++v)S[y++]=v;function w(r){return M.charAt(r)}function P(r,l){var u=S[r.charCodeAt(l)];return u??-1}function E(r){for(var l=this.t-1;l>=0;--l)r[l]=this[l];r.t=this.t,r.s=this.s}function L(r){this.t=1,this.s=r<0?-1:0,r>0?this[0]=r:r<-1?this[0]=r+this.DV:this.t=0}function N(r){var l=f();return l.fromInt(r),l}function b(r,l){var u;if(l==16)u=4;else if(l==8)u=3;else if(l==256)u=8;else if(l==2)u=1;else if(l==32)u=5;else if(l==4)u=2;else{this.fromRadix(r,l);return}this.t=0,this.s=0;for(var p=r.length,_=!1,T=0;--p>=0;){var C=u==8?r[p]&255:P(r,p);if(C<0){r.charAt(p)=="-"&&(_=!0);continue}_=!1,T==0?this[this.t++]=C:T+u>this.DB?(this[this.t-1]|=(C&(1<<this.DB-T)-1)<<T,this[this.t++]=C>>this.DB-T):this[this.t-1]|=C<<T,T+=u,T>=this.DB&&(T-=this.DB)}u==8&&(r[0]&128)!=0&&(this.s=-1,T>0&&(this[this.t-1]|=(1<<this.DB-T)-1<<T)),this.clamp(),_&&h.ZERO.subTo(this,this)}function R(){for(var r=this.s&this.DM;this.t>0&&this[this.t-1]==r;)--this.t}function X(r){if(this.s<0)return"-"+this.negate().toString(r);var l;if(r==16)l=4;else if(r==8)l=3;else if(r==2)l=1;else if(r==32)l=5;else if(r==4)l=2;else return this.toRadix(r);var u=(1<<l)-1,p,_=!1,T="",C=this.t,F=this.DB-C*this.DB%l;if(C-- >0)for(F<this.DB&&(p=this[C]>>F)>0&&(_=!0,T=w(p));C>=0;)F<l?(p=(this[C]&(1<<F)-1)<<l-F,p|=this[--C]>>(F+=this.DB-l)):(p=this[C]>>(F-=l)&u,F<=0&&(F+=this.DB,--C)),p>0&&(_=!0),_&&(T+=w(p));return _?T:"0"}function z(){var r=f();return h.ZERO.subTo(this,r),r}function V(){return this.s<0?this.negate():this}function K(r){var l=this.s-r.s;if(l!=0)return l;var u=this.t;if(l=u-r.t,l!=0)return this.s<0?-l:l;for(;--u>=0;)if((l=this[u]-r[u])!=0)return l;return 0}function et(r){var l=1,u;return(u=r>>>16)!=0&&(r=u,l+=16),(u=r>>8)!=0&&(r=u,l+=8),(u=r>>4)!=0&&(r=u,l+=4),(u=r>>2)!=0&&(r=u,l+=2),(u=r>>1)!=0&&(r=u,l+=1),l}function k(){return this.t<=0?0:this.DB*(this.t-1)+et(this[this.t-1]^this.s&this.DM)}function tt(r,l){var u;for(u=this.t-1;u>=0;--u)l[u+r]=this[u];for(u=r-1;u>=0;--u)l[u]=0;l.t=this.t+r,l.s=this.s}function at(r,l){for(var u=r;u<this.t;++u)l[u-r]=this[u];l.t=Math.max(this.t-r,0),l.s=this.s}function $(r,l){var u=r%this.DB,p=this.DB-u,_=(1<<p)-1,T=Math.floor(r/this.DB),C=this.s<<u&this.DM,F;for(F=this.t-1;F>=0;--F)l[F+T+1]=this[F]>>p|C,C=(this[F]&_)<<u;for(F=T-1;F>=0;--F)l[F]=0;l[T]=C,l.t=this.t+T+1,l.s=this.s,l.clamp()}function mt(r,l){l.s=this.s;var u=Math.floor(r/this.DB);if(u>=this.t){l.t=0;return}var p=r%this.DB,_=this.DB-p,T=(1<<p)-1;l[0]=this[u]>>p;for(var C=u+1;C<this.t;++C)l[C-u-1]|=(this[C]&T)<<_,l[C-u]=this[C]>>p;p>0&&(l[this.t-u-1]|=(this.s&T)<<_),l.t=this.t-u,l.clamp()}function Q(r,l){for(var u=0,p=0,_=Math.min(r.t,this.t);u<_;)p+=this[u]-r[u],l[u++]=p&this.DM,p>>=this.DB;if(r.t<this.t){for(p-=r.s;u<this.t;)p+=this[u],l[u++]=p&this.DM,p>>=this.DB;p+=this.s}else{for(p+=this.s;u<r.t;)p-=r[u],l[u++]=p&this.DM,p>>=this.DB;p-=r.s}l.s=p<0?-1:0,p<-1?l[u++]=this.DV+p:p>0&&(l[u++]=p),l.t=u,l.clamp()}function ct(r,l){var u=this.abs(),p=r.abs(),_=u.t;for(l.t=_+p.t;--_>=0;)l[_]=0;for(_=0;_<p.t;++_)l[_+u.t]=u.am(0,p[_],l,_,0,u.t);l.s=0,l.clamp(),this.s!=r.s&&h.ZERO.subTo(l,l)}function dt(r){for(var l=this.abs(),u=r.t=2*l.t;--u>=0;)r[u]=0;for(u=0;u<l.t-1;++u){var p=l.am(u,l[u],r,2*u,0,1);(r[u+l.t]+=l.am(u+1,2*l[u],r,2*u+1,p,l.t-u-1))>=l.DV&&(r[u+l.t]-=l.DV,r[u+l.t+1]=1)}r.t>0&&(r[r.t-1]+=l.am(u,l[u],r,2*u,0,1)),r.s=0,r.clamp()}function Ot(r,l,u){var p=r.abs();if(!(p.t<=0)){var _=this.abs();if(_.t<p.t){l?.fromInt(0),u!=null&&this.copyTo(u);return}u==null&&(u=f());var T=f(),C=this.s,F=r.s,O=this.DB-et(p[p.t-1]);O>0?(p.lShiftTo(O,T),_.lShiftTo(O,u)):(p.copyTo(T),_.copyTo(u));var Z=T.t,ft=T[Z-1];if(ft!=0){var rt=ft*(1<<this.F1)+(Z>1?T[Z-2]>>this.F2:0),ut=this.FV/rt,It=(1<<this.F1)/rt,Yt=1<<this.F2,Ft=u.t,$t=Ft-Z,be=l??f();for(T.dlShiftTo($t,be),u.compareTo(be)>=0&&(u[u.t++]=1,u.subTo(be,u)),h.ONE.dlShiftTo(Z,be),be.subTo(T,T);T.t<Z;)T[T.t++]=0;for(;--$t>=0;){var Mn=u[--Ft]==ft?this.DM:Math.floor(u[Ft]*ut+(u[Ft-1]+Yt)*It);if((u[Ft]+=T.am(0,Mn,u,$t,0,Z))<Mn)for(T.dlShiftTo($t,be),u.subTo(be,u);u[Ft]<--Mn;)u.subTo(be,u)}l!=null&&(u.drShiftTo(Z,l),C!=F&&h.ZERO.subTo(l,l)),u.t=Z,u.clamp(),O>0&&u.rShiftTo(O,u),C<0&&h.ZERO.subTo(u,u)}}}function Jt(r){var l=f();return this.abs().divRemTo(r,null,l),this.s<0&&l.compareTo(h.ZERO)>0&&r.subTo(l,l),l}function nt(r){this.m=r}function wt(r){return r.s<0||r.compareTo(this.m)>=0?r.mod(this.m):r}function Lt(r){return r}function Gt(r){r.divRemTo(this.m,null,r)}function Ct(r,l,u){r.multiplyTo(l,u),this.reduce(u)}function Qt(r,l){r.squareTo(l),this.reduce(l)}nt.prototype.convert=wt,nt.prototype.revert=Lt,nt.prototype.reduce=Gt,nt.prototype.mulTo=Ct,nt.prototype.sqrTo=Qt;function we(){if(this.t<1)return 0;var r=this[0];if((r&1)==0)return 0;var l=r&3;return l=l*(2-(r&15)*l)&15,l=l*(2-(r&255)*l)&255,l=l*(2-((r&65535)*l&65535))&65535,l=l*(2-r*l%this.DV)%this.DV,l>0?this.DV-l:-l}function kt(r){this.m=r,this.mp=r.invDigit(),this.mpl=this.mp&32767,this.mph=this.mp>>15,this.um=(1<<r.DB-15)-1,this.mt2=2*r.t}function ue(r){var l=f();return r.abs().dlShiftTo(this.m.t,l),l.divRemTo(this.m,null,l),r.s<0&&l.compareTo(h.ZERO)>0&&this.m.subTo(l,l),l}function ge(r){var l=f();return r.copyTo(l),this.reduce(l),l}function ae(r){for(;r.t<=this.mt2;)r[r.t++]=0;for(var l=0;l<this.m.t;++l){var u=r[l]&32767,p=u*this.mpl+((u*this.mph+(r[l]>>15)*this.mpl&this.um)<<15)&r.DM;for(u=l+this.m.t,r[u]+=this.m.am(0,p,r,l,0,this.m.t);r[u]>=r.DV;)r[u]-=r.DV,r[++u]++}r.clamp(),r.drShiftTo(this.m.t,r),r.compareTo(this.m)>=0&&r.subTo(this.m,r)}function Fe(r,l){r.squareTo(l),this.reduce(l)}function Ce(r,l,u){r.multiplyTo(l,u),this.reduce(u)}kt.prototype.convert=ue,kt.prototype.revert=ge,kt.prototype.reduce=ae,kt.prototype.mulTo=Ce,kt.prototype.sqrTo=Fe;function $e(){return(this.t>0?this[0]&1:this.s)==0}function Se(r,l){if(r>4294967295||r<1)return h.ONE;var u=f(),p=f(),_=l.convert(this),T=et(r)-1;for(_.copyTo(u);--T>=0;)if(l.sqrTo(u,p),(r&1<<T)>0)l.mulTo(p,_,u);else{var C=u;u=p,p=C}return l.revert(u)}function wn(r,l){var u;return r<256||l.isEven()?u=new nt(l):u=new kt(l),this.exp(r,u)}h.prototype.copyTo=E,h.prototype.fromInt=L,h.prototype.fromString=b,h.prototype.clamp=R,h.prototype.dlShiftTo=tt,h.prototype.drShiftTo=at,h.prototype.lShiftTo=$,h.prototype.rShiftTo=mt,h.prototype.subTo=Q,h.prototype.multiplyTo=ct,h.prototype.squareTo=dt,h.prototype.divRemTo=Ot,h.prototype.invDigit=we,h.prototype.isEven=$e,h.prototype.exp=Se,h.prototype.toString=X,h.prototype.negate=z,h.prototype.abs=V,h.prototype.compareTo=K,h.prototype.bitLength=k,h.prototype.mod=Jt,h.prototype.modPowInt=wn,h.ZERO=N(0),h.ONE=N(1);function Ne(){var r=f();return this.copyTo(r),r}function cn(){if(this.s<0){if(this.t==1)return this[0]-this.DV;if(this.t==0)return-1}else{if(this.t==1)return this[0];if(this.t==0)return 0}return(this[1]&(1<<32-this.DB)-1)<<this.DB|this[0]}function hn(){return this.t==0?this.s:this[0]<<24>>24}function un(){return this.t==0?this.s:this[0]<<16>>16}function H(r){return Math.floor(Math.LN2*this.DB/Math.log(r))}function fn(){return this.s<0?-1:this.t<=0||this.t==1&&this[0]<=0?0:1}function ve(r){if(r==null&&(r=10),this.signum()==0||r<2||r>36)return"0";var l=this.chunkSize(r),u=Math.pow(r,l),p=N(u),_=f(),T=f(),C="";for(this.divRemTo(p,_,T);_.signum()>0;)C=(u+T.intValue()).toString(r).substr(1)+C,_.divRemTo(p,_,T);return T.intValue().toString(r)+C}function Me(r,l){this.fromInt(0),l==null&&(l=10);for(var u=this.chunkSize(l),p=Math.pow(l,u),_=!1,T=0,C=0,F=0;F<r.length;++F){var O=P(r,F);if(O<0){r.charAt(F)=="-"&&this.signum()==0&&(_=!0);continue}C=l*C+O,++T>=u&&(this.dMultiply(p),this.dAddOffset(C,0),T=0,C=0)}T>0&&(this.dMultiply(Math.pow(l,T)),this.dAddOffset(C,0)),_&&h.ZERO.subTo(this,this)}function Et(r,l,u){if(typeof l=="number")if(r<2)this.fromInt(1);else for(this.fromNumber(r,u),this.testBit(r-1)||this.bitwiseTo(h.ONE.shiftLeft(r-1),lt,this),this.isEven()&&this.dAddOffset(1,0);!this.isProbablePrime(l);)this.dAddOffset(2,0),this.bitLength()>r&&this.subTo(h.ONE.shiftLeft(r-1),this);else{var p=new Array,_=r&7;p.length=(r>>3)+1,l.nextBytes(p),_>0?p[0]&=(1<<_)-1:p[0]=0,this.fromString(p,256)}}function Pe(){var r=this.t,l=new Array;l[0]=this.s;var u=this.DB-r*this.DB%8,p,_=0;if(r-- >0)for(u<this.DB&&(p=this[r]>>u)!=(this.s&this.DM)>>u&&(l[_++]=p|this.s<<this.DB-u);r>=0;)u<8?(p=(this[r]&(1<<u)-1)<<8-u,p|=this[--r]>>(u+=this.DB-8)):(p=this[r]>>(u-=8)&255,u<=0&&(u+=this.DB,--r)),(p&128)!=0&&(p|=-256),_==0&&(this.s&128)!=(p&128)&&++_,(_>0||p!=this.s)&&(l[_++]=p);return l}function Vt(r){return this.compareTo(r)==0}function qt(r){return this.compareTo(r)<0?this:r}function D(r){return this.compareTo(r)>0?this:r}function A(r,l,u){var p,_,T=Math.min(r.t,this.t);for(p=0;p<T;++p)u[p]=l(this[p],r[p]);if(r.t<this.t){for(_=r.s&this.DM,p=T;p<this.t;++p)u[p]=l(this[p],_);u.t=this.t}else{for(_=this.s&this.DM,p=T;p<r.t;++p)u[p]=l(_,r[p]);u.t=r.t}u.s=l(this.s,r.s),u.clamp()}function q(r,l){return r&l}function pt(r){var l=f();return this.bitwiseTo(r,q,l),l}function lt(r,l){return r|l}function xt(r){var l=f();return this.bitwiseTo(r,lt,l),l}function St(r,l){return r^l}function it(r){var l=f();return this.bitwiseTo(r,St,l),l}function st(r,l){return r&~l}function vt(r){var l=f();return this.bitwiseTo(r,st,l),l}function U(){for(var r=f(),l=0;l<this.t;++l)r[l]=this.DM&~this[l];return r.t=this.t,r.s=~this.s,r}function ot(r){var l=f();return r<0?this.rShiftTo(-r,l):this.lShiftTo(r,l),l}function j(r){var l=f();return r<0?this.lShiftTo(-r,l):this.rShiftTo(r,l),l}function Mt(r){if(r==0)return-1;var l=0;return(r&65535)==0&&(r>>=16,l+=16),(r&255)==0&&(r>>=8,l+=8),(r&15)==0&&(r>>=4,l+=4),(r&3)==0&&(r>>=2,l+=2),(r&1)==0&&++l,l}function _t(){for(var r=0;r<this.t;++r)if(this[r]!=0)return r*this.DB+Mt(this[r]);return this.s<0?this.t*this.DB:-1}function yt(r){for(var l=0;r!=0;)r&=r-1,++l;return l}function Ut(){for(var r=0,l=this.s&this.DM,u=0;u<this.t;++u)r+=yt(this[u]^l);return r}function ne(r){var l=Math.floor(r/this.DB);return l>=this.t?this.s!=0:(this[l]&1<<r%this.DB)!=0}function gt(r,l){var u=h.ONE.shiftLeft(r);return this.bitwiseTo(u,l,u),u}function zt(r){return this.changeBit(r,lt)}function ee(r){return this.changeBit(r,st)}function At(r){return this.changeBit(r,St)}function fe(r,l){for(var u=0,p=0,_=Math.min(r.t,this.t);u<_;)p+=this[u]+r[u],l[u++]=p&this.DM,p>>=this.DB;if(r.t<this.t){for(p+=r.s;u<this.t;)p+=this[u],l[u++]=p&this.DM,p>>=this.DB;p+=this.s}else{for(p+=this.s;u<r.t;)p+=r[u],l[u++]=p&this.DM,p>>=this.DB;p+=r.s}l.s=p<0?-1:0,p>0?l[u++]=p:p<-1&&(l[u++]=this.DV+p),l.t=u,l.clamp()}function De(r){var l=f();return this.addTo(r,l),l}function Wn(r){var l=f();return this.subTo(r,l),l}function Ao(r){var l=f();return this.multiplyTo(r,l),l}function mr(){var r=f();return this.squareTo(r),r}function Xl(r){var l=f();return this.divRemTo(r,l,null),l}function wo(r){var l=f();return this.divRemTo(r,null,l),l}function Co(r){var l=f(),u=f();return this.divRemTo(r,l,u),new Array(l,u)}function ii(r){this[this.t]=this.am(0,r-1,this,0,0,this.t),++this.t,this.clamp()}function gr(r,l){if(r!=0){for(;this.t<=l;)this[this.t++]=0;for(this[l]+=r;this[l]>=this.DV;)this[l]-=this.DV,++l>=this.t&&(this[this.t++]=0),++this[l]}}function Pi(){}function _r(r){return r}function Ss(r,l,u){r.multiplyTo(l,u)}function Po(r,l){r.squareTo(l)}Pi.prototype.convert=_r,Pi.prototype.revert=_r,Pi.prototype.mulTo=Ss,Pi.prototype.sqrTo=Po;function Io(r){return this.exp(r,new Pi)}function Ji(r,l,u){var p=Math.min(this.t+r.t,l);for(u.s=0,u.t=p;p>0;)u[--p]=0;var _;for(_=u.t-this.t;p<_;++p)u[p+this.t]=this.am(0,r[p],u,p,0,this.t);for(_=Math.min(r.t,l);p<_;++p)this.am(0,r[p],u,p,0,l-p);u.clamp()}function Wl(r,l,u){--l;var p=u.t=this.t+r.t-l;for(u.s=0;--p>=0;)u[p]=0;for(p=Math.max(l-this.t,0);p<r.t;++p)u[this.t+p-l]=this.am(l-p,r[p],u,0,0,this.t+p-l);u.clamp(),u.drShiftTo(1,u)}function si(r){this.r2=f(),this.q3=f(),h.ONE.dlShiftTo(2*r.t,this.r2),this.mu=this.r2.divide(r),this.m=r}function Ro(r){if(r.s<0||r.t>2*this.m.t)return r.mod(this.m);if(r.compareTo(this.m)<0)return r;var l=f();return r.copyTo(l),this.reduce(l),l}function Yl(r){return r}function ql(r){for(r.drShiftTo(this.m.t-1,this.r2),r.t>this.m.t+1&&(r.t=this.m.t+1,r.clamp()),this.mu.multiplyUpperTo(this.r2,this.m.t+1,this.q3),this.m.multiplyLowerTo(this.q3,this.m.t+1,this.r2);r.compareTo(this.r2)<0;)r.dAddOffset(1,this.m.t+1);for(r.subTo(this.r2,r);r.compareTo(this.m)>=0;)r.subTo(this.m,r)}function Zl(r,l){r.squareTo(l),this.reduce(l)}function Lo(r,l,u){r.multiplyTo(l,u),this.reduce(u)}si.prototype.convert=Ro,si.prototype.revert=Yl,si.prototype.reduce=ql,si.prototype.mulTo=Lo,si.prototype.sqrTo=Zl;function I(r,l){var u=r.bitLength(),p,_=N(1),T;if(u<=0)return _;u<18?p=1:u<48?p=3:u<144?p=4:u<768?p=5:p=6,u<8?T=new nt(l):l.isEven()?T=new si(l):T=new kt(l);var C=new Array,F=3,O=p-1,Z=(1<<p)-1;if(C[1]=T.convert(this),p>1){var ft=f();for(T.sqrTo(C[1],ft);F<=Z;)C[F]=f(),T.mulTo(ft,C[F-2],C[F]),F+=2}var rt=r.t-1,ut,It=!0,Yt=f(),Ft;for(u=et(r[rt])-1;rt>=0;){for(u>=O?ut=r[rt]>>u-O&Z:(ut=(r[rt]&(1<<u+1)-1)<<O-u,rt>0&&(ut|=r[rt-1]>>this.DB+u-O)),F=p;(ut&1)==0;)ut>>=1,--F;if((u-=F)<0&&(u+=this.DB,--rt),It)C[ut].copyTo(_),It=!1;else{for(;F>1;)T.sqrTo(_,Yt),T.sqrTo(Yt,_),F-=2;F>0?T.sqrTo(_,Yt):(Ft=_,_=Yt,Yt=Ft),T.mulTo(Yt,C[ut],_)}for(;rt>=0&&(r[rt]&1<<u)==0;)T.sqrTo(_,Yt),Ft=_,_=Yt,Yt=Ft,--u<0&&(u=this.DB-1,--rt)}return T.revert(_)}function B(r){var l=this.s<0?this.negate():this.clone(),u=r.s<0?r.negate():r.clone();if(l.compareTo(u)<0){var p=l;l=u,u=p}var _=l.getLowestSetBit(),T=u.getLowestSetBit();if(T<0)return l;for(_<T&&(T=_),T>0&&(l.rShiftTo(T,l),u.rShiftTo(T,u));l.signum()>0;)(_=l.getLowestSetBit())>0&&l.rShiftTo(_,l),(_=u.getLowestSetBit())>0&&u.rShiftTo(_,u),l.compareTo(u)>=0?(l.subTo(u,l),l.rShiftTo(1,l)):(u.subTo(l,u),u.rShiftTo(1,u));return T>0&&u.lShiftTo(T,u),u}function J(r){if(r<=0)return 0;var l=this.DV%r,u=this.s<0?r-1:0;if(this.t>0)if(l==0)u=this[0]%r;else for(var p=this.t-1;p>=0;--p)u=(l*u+this[p])%r;return u}function Y(r){var l=r.isEven();if(this.isEven()&&l||r.signum()==0)return h.ZERO;for(var u=r.clone(),p=this.clone(),_=N(1),T=N(0),C=N(0),F=N(1);u.signum()!=0;){for(;u.isEven();)u.rShiftTo(1,u),l?((!_.isEven()||!T.isEven())&&(_.addTo(this,_),T.subTo(r,T)),_.rShiftTo(1,_)):T.isEven()||T.subTo(r,T),T.rShiftTo(1,T);for(;p.isEven();)p.rShiftTo(1,p),l?((!C.isEven()||!F.isEven())&&(C.addTo(this,C),F.subTo(r,F)),C.rShiftTo(1,C)):F.isEven()||F.subTo(r,F),F.rShiftTo(1,F);u.compareTo(p)>=0?(u.subTo(p,u),l&&_.subTo(C,_),T.subTo(F,T)):(p.subTo(u,p),l&&C.subTo(_,C),F.subTo(T,F))}if(p.compareTo(h.ONE)!=0)return h.ZERO;if(F.compareTo(r)>=0)return F.subtract(r);if(F.signum()<0)F.addTo(r,F);else return F;return F.signum()<0?F.add(r):F}var W=[2,3,5,7,11,13,17,19,23,29,31,37,41,43,47,53,59,61,67,71,73,79,83,89,97,101,103,107,109,113,127,131,137,139,149,151,157,163,167,173,179,181,191,193,197,199,211,223,227,229,233,239,241,251,257,263,269,271,277,281,283,293,307,311,313,317,331,337,347,349,353,359,367,373,379,383,389,397,401,409,419,421,431,433,439,443,449,457,461,463,467,479,487,491,499,503,509,521,523,541,547,557,563,569,571,577,587,593,599,601,607,613,617,619,631,641,643,647,653,659,661,673,677,683,691,701,709,719,727,733,739,743,751,757,761,769,773,787,797,809,811,821,823,827,829,839,853,857,859,863,877,881,883,887,907,911,919,929,937,941,947,953,967,971,977,983,991,997],Tt=(1<<26)/W[W.length-1];function Rt(r){var l,u=this.abs();if(u.t==1&&u[0]<=W[W.length-1]){for(l=0;l<W.length;++l)if(u[0]==W[l])return!0;return!1}if(u.isEven())return!1;for(l=1;l<W.length;){for(var p=W[l],_=l+1;_<W.length&&p<Tt;)p*=W[_++];for(p=u.modInt(p);l<_;)if(p%W[l++]==0)return!1}return u.millerRabin(r)}function bt(r){var l=this.subtract(h.ONE),u=l.getLowestSetBit();if(u<=0)return!1;var p=l.shiftRight(u);r=r+1>>1,r>W.length&&(r=W.length);for(var _=f(),T=0;T<r;++T){_.fromInt(W[Math.floor(Math.random()*W.length)]);var C=_.modPow(p,this);if(C.compareTo(h.ONE)!=0&&C.compareTo(l)!=0){for(var F=1;F++<u&&C.compareTo(l)!=0;)if(C=C.modPowInt(2,this),C.compareTo(h.ONE)==0)return!1;if(C.compareTo(l)!=0)return!1}}return!0}h.prototype.chunkSize=H,h.prototype.toRadix=ve,h.prototype.fromRadix=Me,h.prototype.fromNumber=Et,h.prototype.bitwiseTo=A,h.prototype.changeBit=gt,h.prototype.addTo=fe,h.prototype.dMultiply=ii,h.prototype.dAddOffset=gr,h.prototype.multiplyLowerTo=Ji,h.prototype.multiplyUpperTo=Wl,h.prototype.modInt=J,h.prototype.millerRabin=bt,h.prototype.clone=Ne,h.prototype.intValue=cn,h.prototype.byteValue=hn,h.prototype.shortValue=un,h.prototype.signum=fn,h.prototype.toByteArray=Pe,h.prototype.equals=Vt,h.prototype.min=qt,h.prototype.max=D,h.prototype.and=pt,h.prototype.or=xt,h.prototype.xor=it,h.prototype.andNot=vt,h.prototype.not=U,h.prototype.shiftLeft=ot,h.prototype.shiftRight=j,h.prototype.getLowestSetBit=_t,h.prototype.bitCount=Ut,h.prototype.testBit=ne,h.prototype.setBit=zt,h.prototype.clearBit=ee,h.prototype.flipBit=At,h.prototype.add=De,h.prototype.subtract=Wn,h.prototype.multiply=Ao,h.prototype.divide=Xl,h.prototype.remainder=wo,h.prototype.divideAndRemainder=Co,h.prototype.modPow=I,h.prototype.modInverse=Y,h.prototype.pow=Io,h.prototype.gcd=B,h.prototype.isProbablePrime=Rt,h.prototype.square=mr;var ht=h;ht.prototype.IsNegative=function(){return this.compareTo(ht.ZERO)==-1},ht.op_Equality=function(r,l){return r.compareTo(l)==0},ht.op_Inequality=function(r,l){return r.compareTo(l)!=0},ht.op_GreaterThan=function(r,l){return r.compareTo(l)>0},ht.op_LessThan=function(r,l){return r.compareTo(l)<0},ht.op_Addition=function(r,l){return new ht(r,void 0,void 0).add(new ht(l,void 0,void 0))},ht.op_Subtraction=function(r,l){return new ht(r,void 0,void 0).subtract(new ht(l,void 0,void 0))},ht.Int128Mul=function(r,l){return new ht(r,void 0,void 0).multiply(new ht(l,void 0,void 0))},ht.op_Division=function(r,l){return r.divide(l)},ht.prototype.ToDouble=function(){return parseFloat(this.toString())};var Dt=function(r,l){var u;if(typeof Object.getOwnPropertyNames>"u"){for(u in l.prototype)(typeof r.prototype[u]>"u"||r.prototype[u]===Object.prototype[u])&&(r.prototype[u]=l.prototype[u]);for(u in l)typeof r[u]>"u"&&(r[u]=l[u]);r.$baseCtor=l}else{for(var p=Object.getOwnPropertyNames(l.prototype),_=0;_<p.length;_++)typeof Object.getOwnPropertyDescriptor(r.prototype,p[_])>"u"&&Object.defineProperty(r.prototype,p[_],Object.getOwnPropertyDescriptor(l.prototype,p[_]));for(u in l)typeof r[u]>"u"&&(r[u]=l[u]);r.$baseCtor=l}};n.Path=function(){return[]},n.Path.prototype.push=Array.prototype.push,n.Paths=function(){return[]},n.Paths.prototype.push=Array.prototype.push,n.DoublePoint=function(){var r=arguments;this.X=0,this.Y=0,r.length===1?(this.X=r[0].X,this.Y=r[0].Y):r.length===2&&(this.X=r[0],this.Y=r[1])},n.DoublePoint0=function(){this.X=0,this.Y=0},n.DoublePoint0.prototype=n.DoublePoint.prototype,n.DoublePoint1=function(r){this.X=r.X,this.Y=r.Y},n.DoublePoint1.prototype=n.DoublePoint.prototype,n.DoublePoint2=function(r,l){this.X=r,this.Y=l},n.DoublePoint2.prototype=n.DoublePoint.prototype,n.PolyNode=function(){this.m_Parent=null,this.m_polygon=new n.Path,this.m_Index=0,this.m_jointype=0,this.m_endtype=0,this.m_Childs=[],this.IsOpen=!1},n.PolyNode.prototype.IsHoleNode=function(){for(var r=!0,l=this.m_Parent;l!==null;)r=!r,l=l.m_Parent;return r},n.PolyNode.prototype.ChildCount=function(){return this.m_Childs.length},n.PolyNode.prototype.Contour=function(){return this.m_polygon},n.PolyNode.prototype.AddChild=function(r){var l=this.m_Childs.length;this.m_Childs.push(r),r.m_Parent=this,r.m_Index=l},n.PolyNode.prototype.GetNext=function(){return this.m_Childs.length>0?this.m_Childs[0]:this.GetNextSiblingUp()},n.PolyNode.prototype.GetNextSiblingUp=function(){return this.m_Parent===null?null:this.m_Index===this.m_Parent.m_Childs.length-1?this.m_Parent.GetNextSiblingUp():this.m_Parent.m_Childs[this.m_Index+1]},n.PolyNode.prototype.Childs=function(){return this.m_Childs},n.PolyNode.prototype.Parent=function(){return this.m_Parent},n.PolyNode.prototype.IsHole=function(){return this.IsHoleNode()},n.PolyTree=function(){this.m_AllPolys=[],n.PolyNode.call(this)},n.PolyTree.prototype.Clear=function(){for(var r=0,l=this.m_AllPolys.length;r<l;r++)this.m_AllPolys[r]=null;this.m_AllPolys.length=0,this.m_Childs.length=0},n.PolyTree.prototype.GetFirst=function(){return this.m_Childs.length>0?this.m_Childs[0]:null},n.PolyTree.prototype.Total=function(){var r=this.m_AllPolys.length;return r>0&&this.m_Childs[0]!==this.m_AllPolys[0]&&r--,r},Dt(n.PolyTree,n.PolyNode),n.Math_Abs_Int64=n.Math_Abs_Int32=n.Math_Abs_Double=function(r){return Math.abs(r)},n.Math_Max_Int32_Int32=function(r,l){return Math.max(r,l)},s.msie||s.opera||s.safari?n.Cast_Int32=function(r){return r|0}:n.Cast_Int32=function(r){return~~r},typeof Number.toInteger>"u"&&(Number.toInteger=null),s.chrome?n.Cast_Int64=function(r){return r<-2147483648||r>2147483647?r<0?Math.ceil(r):Math.floor(r):~~r}:s.firefox&&typeof Number.toInteger=="function"?n.Cast_Int64=function(r){return Number.toInteger(r)}:s.msie7||s.msie8?n.Cast_Int64=function(r){return parseInt(r,10)}:s.msie?n.Cast_Int64=function(r){return r<-2147483648||r>2147483647?r<0?Math.ceil(r):Math.floor(r):r|0}:n.Cast_Int64=function(r){return r<0?Math.ceil(r):Math.floor(r)},n.Clear=function(r){r.length=0},n.PI=3.141592653589793,n.PI2=2*3.141592653589793,n.IntPoint=function(){var r=arguments,l=r.length;if(this.X=0,this.Y=0,n.use_xyz)if(this.Z=0,l===3)this.X=r[0],this.Y=r[1],this.Z=r[2];else if(l===2)this.X=r[0],this.Y=r[1],this.Z=0;else if(l===1)if(r[0]instanceof n.DoublePoint){var u=r[0];this.X=n.Clipper.Round(u.X),this.Y=n.Clipper.Round(u.Y),this.Z=0}else{var p=r[0];typeof p.Z>"u"&&(p.Z=0),this.X=p.X,this.Y=p.Y,this.Z=p.Z}else this.X=0,this.Y=0,this.Z=0;else if(l===2)this.X=r[0],this.Y=r[1];else if(l===1)if(r[0]instanceof n.DoublePoint){var u=r[0];this.X=n.Clipper.Round(u.X),this.Y=n.Clipper.Round(u.Y)}else{var p=r[0];this.X=p.X,this.Y=p.Y}else this.X=0,this.Y=0},n.IntPoint.op_Equality=function(r,l){return r.X===l.X&&r.Y===l.Y},n.IntPoint.op_Inequality=function(r,l){return r.X!==l.X||r.Y!==l.Y},n.IntPoint0=function(){this.X=0,this.Y=0,n.use_xyz&&(this.Z=0)},n.IntPoint0.prototype=n.IntPoint.prototype,n.IntPoint1=function(r){this.X=r.X,this.Y=r.Y,n.use_xyz&&(typeof r.Z>"u"?this.Z=0:this.Z=r.Z)},n.IntPoint1.prototype=n.IntPoint.prototype,n.IntPoint1dp=function(r){this.X=n.Clipper.Round(r.X),this.Y=n.Clipper.Round(r.Y),n.use_xyz&&(this.Z=0)},n.IntPoint1dp.prototype=n.IntPoint.prototype,n.IntPoint2=function(r,l,u){this.X=r,this.Y=l,n.use_xyz&&(typeof u>"u"?this.Z=0:this.Z=u)},n.IntPoint2.prototype=n.IntPoint.prototype,n.IntRect=function(){var r=arguments,l=r.length;if(l===4)this.left=r[0],this.top=r[1],this.right=r[2],this.bottom=r[3];else if(l===1){var u=r[0];this.left=u.left,this.top=u.top,this.right=u.right,this.bottom=u.bottom}else this.left=0,this.top=0,this.right=0,this.bottom=0},n.IntRect0=function(){this.left=0,this.top=0,this.right=0,this.bottom=0},n.IntRect0.prototype=n.IntRect.prototype,n.IntRect1=function(r){this.left=r.left,this.top=r.top,this.right=r.right,this.bottom=r.bottom},n.IntRect1.prototype=n.IntRect.prototype,n.IntRect4=function(r,l,u,p){this.left=r,this.top=l,this.right=u,this.bottom=p},n.IntRect4.prototype=n.IntRect.prototype,n.ClipType={ctIntersection:0,ctUnion:1,ctDifference:2,ctXor:3},n.PolyType={ptSubject:0,ptClip:1},n.PolyFillType={pftEvenOdd:0,pftNonZero:1,pftPositive:2,pftNegative:3},n.JoinType={jtSquare:0,jtRound:1,jtMiter:2},n.EndType={etOpenSquare:0,etOpenRound:1,etOpenButt:2,etClosedLine:3,etClosedPolygon:4},n.EdgeSide={esLeft:0,esRight:1},n.Direction={dRightToLeft:0,dLeftToRight:1},n.TEdge=function(){this.Bot=new n.IntPoint0,this.Curr=new n.IntPoint0,this.Top=new n.IntPoint0,this.Delta=new n.IntPoint0,this.Dx=0,this.PolyTyp=n.PolyType.ptSubject,this.Side=n.EdgeSide.esLeft,this.WindDelta=0,this.WindCnt=0,this.WindCnt2=0,this.OutIdx=0,this.Next=null,this.Prev=null,this.NextInLML=null,this.NextInAEL=null,this.PrevInAEL=null,this.NextInSEL=null,this.PrevInSEL=null},n.IntersectNode=function(){this.Edge1=null,this.Edge2=null,this.Pt=new n.IntPoint0},n.MyIntersectNodeSort=function(){},n.MyIntersectNodeSort.Compare=function(r,l){var u=l.Pt.Y-r.Pt.Y;return u>0?1:u<0?-1:0},n.LocalMinima=function(){this.Y=0,this.LeftBound=null,this.RightBound=null,this.Next=null},n.Scanbeam=function(){this.Y=0,this.Next=null},n.Maxima=function(){this.X=0,this.Next=null,this.Prev=null},n.OutRec=function(){this.Idx=0,this.IsHole=!1,this.IsOpen=!1,this.FirstLeft=null,this.Pts=null,this.BottomPt=null,this.PolyNode=null},n.OutPt=function(){this.Idx=0,this.Pt=new n.IntPoint0,this.Next=null,this.Prev=null},n.Join=function(){this.OutPt1=null,this.OutPt2=null,this.OffPt=new n.IntPoint0},n.ClipperBase=function(){this.m_MinimaList=null,this.m_CurrentLM=null,this.m_edges=new Array,this.m_UseFullRange=!1,this.m_HasOpenPaths=!1,this.PreserveCollinear=!1,this.m_Scanbeam=null,this.m_PolyOuts=null,this.m_ActiveEdges=null},n.ClipperBase.horizontal=-9007199254740992,n.ClipperBase.Skip=-2,n.ClipperBase.Unassigned=-1,n.ClipperBase.tolerance=1e-20,n.ClipperBase.loRange=47453132,n.ClipperBase.hiRange=0xfffffffffffff,n.ClipperBase.near_zero=function(r){return r>-n.ClipperBase.tolerance&&r<n.ClipperBase.tolerance},n.ClipperBase.IsHorizontal=function(r){return r.Delta.Y===0},n.ClipperBase.prototype.PointIsVertex=function(r,l){var u=l;do{if(n.IntPoint.op_Equality(u.Pt,r))return!0;u=u.Next}while(u!==l);return!1},n.ClipperBase.prototype.PointOnLineSegment=function(r,l,u,p){return p?r.X===l.X&&r.Y===l.Y||r.X===u.X&&r.Y===u.Y||r.X>l.X==r.X<u.X&&r.Y>l.Y==r.Y<u.Y&&ht.op_Equality(ht.Int128Mul(r.X-l.X,u.Y-l.Y),ht.Int128Mul(u.X-l.X,r.Y-l.Y)):r.X===l.X&&r.Y===l.Y||r.X===u.X&&r.Y===u.Y||r.X>l.X==r.X<u.X&&r.Y>l.Y==r.Y<u.Y&&(r.X-l.X)*(u.Y-l.Y)===(u.X-l.X)*(r.Y-l.Y)},n.ClipperBase.prototype.PointOnPolygon=function(r,l,u){for(var p=l;;){if(this.PointOnLineSegment(r,p.Pt,p.Next.Pt,u))return!0;if(p=p.Next,p===l)break}return!1},n.ClipperBase.prototype.SlopesEqual=n.ClipperBase.SlopesEqual=function(){var r=arguments,l=r.length,u,p,_,T,C,F,O;return l===3?(u=r[0],p=r[1],O=r[2],O?ht.op_Equality(ht.Int128Mul(u.Delta.Y,p.Delta.X),ht.Int128Mul(u.Delta.X,p.Delta.Y)):n.Cast_Int64(u.Delta.Y*p.Delta.X)===n.Cast_Int64(u.Delta.X*p.Delta.Y)):l===4?(_=r[0],T=r[1],C=r[2],O=r[3],O?ht.op_Equality(ht.Int128Mul(_.Y-T.Y,T.X-C.X),ht.Int128Mul(_.X-T.X,T.Y-C.Y)):n.Cast_Int64((_.Y-T.Y)*(T.X-C.X))-n.Cast_Int64((_.X-T.X)*(T.Y-C.Y))===0):(_=r[0],T=r[1],C=r[2],F=r[3],O=r[4],O?ht.op_Equality(ht.Int128Mul(_.Y-T.Y,C.X-F.X),ht.Int128Mul(_.X-T.X,C.Y-F.Y)):n.Cast_Int64((_.Y-T.Y)*(C.X-F.X))-n.Cast_Int64((_.X-T.X)*(C.Y-F.Y))===0)},n.ClipperBase.SlopesEqual3=function(r,l,u){return u?ht.op_Equality(ht.Int128Mul(r.Delta.Y,l.Delta.X),ht.Int128Mul(r.Delta.X,l.Delta.Y)):n.Cast_Int64(r.Delta.Y*l.Delta.X)===n.Cast_Int64(r.Delta.X*l.Delta.Y)},n.ClipperBase.SlopesEqual4=function(r,l,u,p){return p?ht.op_Equality(ht.Int128Mul(r.Y-l.Y,l.X-u.X),ht.Int128Mul(r.X-l.X,l.Y-u.Y)):n.Cast_Int64((r.Y-l.Y)*(l.X-u.X))-n.Cast_Int64((r.X-l.X)*(l.Y-u.Y))===0},n.ClipperBase.SlopesEqual5=function(r,l,u,p,_){return _?ht.op_Equality(ht.Int128Mul(r.Y-l.Y,u.X-p.X),ht.Int128Mul(r.X-l.X,u.Y-p.Y)):n.Cast_Int64((r.Y-l.Y)*(u.X-p.X))-n.Cast_Int64((r.X-l.X)*(u.Y-p.Y))===0},n.ClipperBase.prototype.Clear=function(){this.DisposeLocalMinimaList();for(var r=0,l=this.m_edges.length;r<l;++r){for(var u=0,p=this.m_edges[r].length;u<p;++u)this.m_edges[r][u]=null;n.Clear(this.m_edges[r])}n.Clear(this.m_edges),this.m_UseFullRange=!1,this.m_HasOpenPaths=!1},n.ClipperBase.prototype.DisposeLocalMinimaList=function(){for(;this.m_MinimaList!==null;){var r=this.m_MinimaList.Next;this.m_MinimaList=null,this.m_MinimaList=r}this.m_CurrentLM=null},n.ClipperBase.prototype.RangeTest=function(r,l){l.Value?(r.X>n.ClipperBase.hiRange||r.Y>n.ClipperBase.hiRange||-r.X>n.ClipperBase.hiRange||-r.Y>n.ClipperBase.hiRange)&&n.Error("Coordinate outside allowed range in RangeTest()."):(r.X>n.ClipperBase.loRange||r.Y>n.ClipperBase.loRange||-r.X>n.ClipperBase.loRange||-r.Y>n.ClipperBase.loRange)&&(l.Value=!0,this.RangeTest(r,l))},n.ClipperBase.prototype.InitEdge=function(r,l,u,p){r.Next=l,r.Prev=u,r.Curr.X=p.X,r.Curr.Y=p.Y,n.use_xyz&&(r.Curr.Z=p.Z),r.OutIdx=-1},n.ClipperBase.prototype.InitEdge2=function(r,l){r.Curr.Y>=r.Next.Curr.Y?(r.Bot.X=r.Curr.X,r.Bot.Y=r.Curr.Y,n.use_xyz&&(r.Bot.Z=r.Curr.Z),r.Top.X=r.Next.Curr.X,r.Top.Y=r.Next.Curr.Y,n.use_xyz&&(r.Top.Z=r.Next.Curr.Z)):(r.Top.X=r.Curr.X,r.Top.Y=r.Curr.Y,n.use_xyz&&(r.Top.Z=r.Curr.Z),r.Bot.X=r.Next.Curr.X,r.Bot.Y=r.Next.Curr.Y,n.use_xyz&&(r.Bot.Z=r.Next.Curr.Z)),this.SetDx(r),r.PolyTyp=l},n.ClipperBase.prototype.FindNextLocMin=function(r){for(var l;;){for(;n.IntPoint.op_Inequality(r.Bot,r.Prev.Bot)||n.IntPoint.op_Equality(r.Curr,r.Top);)r=r.Next;if(r.Dx!==n.ClipperBase.horizontal&&r.Prev.Dx!==n.ClipperBase.horizontal)break;for(;r.Prev.Dx===n.ClipperBase.horizontal;)r=r.Prev;for(l=r;r.Dx===n.ClipperBase.horizontal;)r=r.Next;if(r.Top.Y!==r.Prev.Bot.Y){l.Prev.Bot.X<r.Bot.X&&(r=l);break}}return r},n.ClipperBase.prototype.ProcessBound=function(r,l){var u,p=r,_;if(p.OutIdx===n.ClipperBase.Skip){if(r=p,l){for(;r.Top.Y===r.Next.Bot.Y;)r=r.Next;for(;r!==p&&r.Dx===n.ClipperBase.horizontal;)r=r.Prev}else{for(;r.Top.Y===r.Prev.Bot.Y;)r=r.Prev;for(;r!==p&&r.Dx===n.ClipperBase.horizontal;)r=r.Next}if(r===p)l?p=r.Next:p=r.Prev;else{l?r=p.Next:r=p.Prev;var T=new n.LocalMinima;T.Next=null,T.Y=r.Bot.Y,T.LeftBound=null,T.RightBound=r,r.WindDelta=0,p=this.ProcessBound(r,l),this.InsertLocalMinima(T)}return p}if(r.Dx===n.ClipperBase.horizontal&&(l?u=r.Prev:u=r.Next,u.Dx===n.ClipperBase.horizontal?u.Bot.X!==r.Bot.X&&u.Top.X!==r.Bot.X&&this.ReverseHorizontal(r):u.Bot.X!==r.Bot.X&&this.ReverseHorizontal(r)),u=r,l){for(;p.Top.Y===p.Next.Bot.Y&&p.Next.OutIdx!==n.ClipperBase.Skip;)p=p.Next;if(p.Dx===n.ClipperBase.horizontal&&p.Next.OutIdx!==n.ClipperBase.Skip){for(_=p;_.Prev.Dx===n.ClipperBase.horizontal;)_=_.Prev;_.Prev.Top.X>p.Next.Top.X&&(p=_.Prev)}for(;r!==p;)r.NextInLML=r.Next,r.Dx===n.ClipperBase.horizontal&&r!==u&&r.Bot.X!==r.Prev.Top.X&&this.ReverseHorizontal(r),r=r.Next;r.Dx===n.ClipperBase.horizontal&&r!==u&&r.Bot.X!==r.Prev.Top.X&&this.ReverseHorizontal(r),p=p.Next}else{for(;p.Top.Y===p.Prev.Bot.Y&&p.Prev.OutIdx!==n.ClipperBase.Skip;)p=p.Prev;if(p.Dx===n.ClipperBase.horizontal&&p.Prev.OutIdx!==n.ClipperBase.Skip){for(_=p;_.Next.Dx===n.ClipperBase.horizontal;)_=_.Next;(_.Next.Top.X===p.Prev.Top.X||_.Next.Top.X>p.Prev.Top.X)&&(p=_.Next)}for(;r!==p;)r.NextInLML=r.Prev,r.Dx===n.ClipperBase.horizontal&&r!==u&&r.Bot.X!==r.Next.Top.X&&this.ReverseHorizontal(r),r=r.Prev;r.Dx===n.ClipperBase.horizontal&&r!==u&&r.Bot.X!==r.Next.Top.X&&this.ReverseHorizontal(r),p=p.Prev}return p},n.ClipperBase.prototype.AddPath=function(r,l,u){n.use_lines?!u&&l===n.PolyType.ptClip&&n.Error("AddPath: Open paths must be subject."):u||n.Error("AddPath: Open paths have been disabled.");var p=r.length-1;if(u)for(;p>0&&n.IntPoint.op_Equality(r[p],r[0]);)--p;for(;p>0&&n.IntPoint.op_Equality(r[p],r[p-1]);)--p;if(u&&p<2||!u&&p<1)return!1;for(var _=new Array,T=0;T<=p;T++)_.push(new n.TEdge);var C=!0;_[1].Curr.X=r[1].X,_[1].Curr.Y=r[1].Y,n.use_xyz&&(_[1].Curr.Z=r[1].Z);var F={Value:this.m_UseFullRange};this.RangeTest(r[0],F),this.m_UseFullRange=F.Value,F.Value=this.m_UseFullRange,this.RangeTest(r[p],F),this.m_UseFullRange=F.Value,this.InitEdge(_[0],_[1],_[p],r[0]),this.InitEdge(_[p],_[0],_[p-1],r[p]);for(var T=p-1;T>=1;--T)F.Value=this.m_UseFullRange,this.RangeTest(r[T],F),this.m_UseFullRange=F.Value,this.InitEdge(_[T],_[T+1],_[T-1],r[T]);for(var O=_[0],Z=O,ft=O;;){if(Z.Curr===Z.Next.Curr&&(u||Z.Next!==O)){if(Z===Z.Next)break;Z===O&&(O=Z.Next),Z=this.RemoveEdge(Z),ft=Z;continue}if(Z.Prev===Z.Next)break;if(u&&n.ClipperBase.SlopesEqual4(Z.Prev.Curr,Z.Curr,Z.Next.Curr,this.m_UseFullRange)&&(!this.PreserveCollinear||!this.Pt2IsBetweenPt1AndPt3(Z.Prev.Curr,Z.Curr,Z.Next.Curr))){Z===O&&(O=Z.Next),Z=this.RemoveEdge(Z),Z=Z.Prev,ft=Z;continue}if(Z=Z.Next,Z===ft||!u&&Z.Next===O)break}if(!u&&Z===Z.Next||u&&Z.Prev===Z.Next)return!1;u||(this.m_HasOpenPaths=!0,O.Prev.OutIdx=n.ClipperBase.Skip),Z=O;do this.InitEdge2(Z,l),Z=Z.Next,C&&Z.Curr.Y!==O.Curr.Y&&(C=!1);while(Z!==O);if(C){if(u)return!1;Z.Prev.OutIdx=n.ClipperBase.Skip;var rt=new n.LocalMinima;for(rt.Next=null,rt.Y=Z.Bot.Y,rt.LeftBound=null,rt.RightBound=Z,rt.RightBound.Side=n.EdgeSide.esRight,rt.RightBound.WindDelta=0;Z.Bot.X!==Z.Prev.Top.X&&this.ReverseHorizontal(Z),Z.Next.OutIdx!==n.ClipperBase.Skip;)Z.NextInLML=Z.Next,Z=Z.Next;return this.InsertLocalMinima(rt),this.m_edges.push(_),!0}this.m_edges.push(_);var ut,It=null;for(n.IntPoint.op_Equality(Z.Prev.Bot,Z.Prev.Top)&&(Z=Z.Next);Z=this.FindNextLocMin(Z),Z!==It;){It===null&&(It=Z);var rt=new n.LocalMinima;rt.Next=null,rt.Y=Z.Bot.Y,Z.Dx<Z.Prev.Dx?(rt.LeftBound=Z.Prev,rt.RightBound=Z,ut=!1):(rt.LeftBound=Z,rt.RightBound=Z.Prev,ut=!0),rt.LeftBound.Side=n.EdgeSide.esLeft,rt.RightBound.Side=n.EdgeSide.esRight,u?rt.LeftBound.Next===rt.RightBound?rt.LeftBound.WindDelta=-1:rt.LeftBound.WindDelta=1:rt.LeftBound.WindDelta=0,rt.RightBound.WindDelta=-rt.LeftBound.WindDelta,Z=this.ProcessBound(rt.LeftBound,ut),Z.OutIdx===n.ClipperBase.Skip&&(Z=this.ProcessBound(Z,ut));var Yt=this.ProcessBound(rt.RightBound,!ut);Yt.OutIdx===n.ClipperBase.Skip&&(Yt=this.ProcessBound(Yt,!ut)),rt.LeftBound.OutIdx===n.ClipperBase.Skip?rt.LeftBound=null:rt.RightBound.OutIdx===n.ClipperBase.Skip&&(rt.RightBound=null),this.InsertLocalMinima(rt),ut||(Z=Yt)}return!0},n.ClipperBase.prototype.AddPaths=function(r,l,u){for(var p=!1,_=0,T=r.length;_<T;++_)this.AddPath(r[_],l,u)&&(p=!0);return p},n.ClipperBase.prototype.Pt2IsBetweenPt1AndPt3=function(r,l,u){return n.IntPoint.op_Equality(r,u)||n.IntPoint.op_Equality(r,l)||n.IntPoint.op_Equality(u,l)?!1:r.X!==u.X?l.X>r.X==l.X<u.X:l.Y>r.Y==l.Y<u.Y},n.ClipperBase.prototype.RemoveEdge=function(r){r.Prev.Next=r.Next,r.Next.Prev=r.Prev;var l=r.Next;return r.Prev=null,l},n.ClipperBase.prototype.SetDx=function(r){r.Delta.X=r.Top.X-r.Bot.X,r.Delta.Y=r.Top.Y-r.Bot.Y,r.Delta.Y===0?r.Dx=n.ClipperBase.horizontal:r.Dx=r.Delta.X/r.Delta.Y},n.ClipperBase.prototype.InsertLocalMinima=function(r){if(this.m_MinimaList===null)this.m_MinimaList=r;else if(r.Y>=this.m_MinimaList.Y)r.Next=this.m_MinimaList,this.m_MinimaList=r;else{for(var l=this.m_MinimaList;l.Next!==null&&r.Y<l.Next.Y;)l=l.Next;r.Next=l.Next,l.Next=r}},n.ClipperBase.prototype.PopLocalMinima=function(r,l){return l.v=this.m_CurrentLM,this.m_CurrentLM!==null&&this.m_CurrentLM.Y===r?(this.m_CurrentLM=this.m_CurrentLM.Next,!0):!1},n.ClipperBase.prototype.ReverseHorizontal=function(r){var l=r.Top.X;r.Top.X=r.Bot.X,r.Bot.X=l,n.use_xyz&&(l=r.Top.Z,r.Top.Z=r.Bot.Z,r.Bot.Z=l)},n.ClipperBase.prototype.Reset=function(){if(this.m_CurrentLM=this.m_MinimaList,this.m_CurrentLM!==null){this.m_Scanbeam=null;for(var r=this.m_MinimaList;r!==null;){this.InsertScanbeam(r.Y);var l=r.LeftBound;l!==null&&(l.Curr.X=l.Bot.X,l.Curr.Y=l.Bot.Y,n.use_xyz&&(l.Curr.Z=l.Bot.Z),l.OutIdx=n.ClipperBase.Unassigned),l=r.RightBound,l!==null&&(l.Curr.X=l.Bot.X,l.Curr.Y=l.Bot.Y,n.use_xyz&&(l.Curr.Z=l.Bot.Z),l.OutIdx=n.ClipperBase.Unassigned),r=r.Next}this.m_ActiveEdges=null}},n.ClipperBase.prototype.InsertScanbeam=function(r){if(this.m_Scanbeam===null)this.m_Scanbeam=new n.Scanbeam,this.m_Scanbeam.Next=null,this.m_Scanbeam.Y=r;else if(r>this.m_Scanbeam.Y){var l=new n.Scanbeam;l.Y=r,l.Next=this.m_Scanbeam,this.m_Scanbeam=l}else{for(var u=this.m_Scanbeam;u.Next!==null&&r<=u.Next.Y;)u=u.Next;if(r===u.Y)return;var p=new n.Scanbeam;p.Y=r,p.Next=u.Next,u.Next=p}},n.ClipperBase.prototype.PopScanbeam=function(r){return this.m_Scanbeam===null?(r.v=0,!1):(r.v=this.m_Scanbeam.Y,this.m_Scanbeam=this.m_Scanbeam.Next,!0)},n.ClipperBase.prototype.LocalMinimaPending=function(){return this.m_CurrentLM!==null},n.ClipperBase.prototype.CreateOutRec=function(){var r=new n.OutRec;return r.Idx=n.ClipperBase.Unassigned,r.IsHole=!1,r.IsOpen=!1,r.FirstLeft=null,r.Pts=null,r.BottomPt=null,r.PolyNode=null,this.m_PolyOuts.push(r),r.Idx=this.m_PolyOuts.length-1,r},n.ClipperBase.prototype.DisposeOutRec=function(r){var l=this.m_PolyOuts[r];l.Pts=null,l=null,this.m_PolyOuts[r]=null},n.ClipperBase.prototype.UpdateEdgeIntoAEL=function(r){r.NextInLML===null&&n.Error("UpdateEdgeIntoAEL: invalid call");var l=r.PrevInAEL,u=r.NextInAEL;return r.NextInLML.OutIdx=r.OutIdx,l!==null?l.NextInAEL=r.NextInLML:this.m_ActiveEdges=r.NextInLML,u!==null&&(u.PrevInAEL=r.NextInLML),r.NextInLML.Side=r.Side,r.NextInLML.WindDelta=r.WindDelta,r.NextInLML.WindCnt=r.WindCnt,r.NextInLML.WindCnt2=r.WindCnt2,r=r.NextInLML,r.Curr.X=r.Bot.X,r.Curr.Y=r.Bot.Y,r.PrevInAEL=l,r.NextInAEL=u,n.ClipperBase.IsHorizontal(r)||this.InsertScanbeam(r.Top.Y),r},n.ClipperBase.prototype.SwapPositionsInAEL=function(r,l){if(!(r.NextInAEL===r.PrevInAEL||l.NextInAEL===l.PrevInAEL)){if(r.NextInAEL===l){var u=l.NextInAEL;u!==null&&(u.PrevInAEL=r);var p=r.PrevInAEL;p!==null&&(p.NextInAEL=l),l.PrevInAEL=p,l.NextInAEL=r,r.PrevInAEL=l,r.NextInAEL=u}else if(l.NextInAEL===r){var _=r.NextInAEL;_!==null&&(_.PrevInAEL=l);var T=l.PrevInAEL;T!==null&&(T.NextInAEL=r),r.PrevInAEL=T,r.NextInAEL=l,l.PrevInAEL=r,l.NextInAEL=_}else{var C=r.NextInAEL,F=r.PrevInAEL;r.NextInAEL=l.NextInAEL,r.NextInAEL!==null&&(r.NextInAEL.PrevInAEL=r),r.PrevInAEL=l.PrevInAEL,r.PrevInAEL!==null&&(r.PrevInAEL.NextInAEL=r),l.NextInAEL=C,l.NextInAEL!==null&&(l.NextInAEL.PrevInAEL=l),l.PrevInAEL=F,l.PrevInAEL!==null&&(l.PrevInAEL.NextInAEL=l)}r.PrevInAEL===null?this.m_ActiveEdges=r:l.PrevInAEL===null&&(this.m_ActiveEdges=l)}},n.ClipperBase.prototype.DeleteFromAEL=function(r){var l=r.PrevInAEL,u=r.NextInAEL;l===null&&u===null&&r!==this.m_ActiveEdges||(l!==null?l.NextInAEL=u:this.m_ActiveEdges=u,u!==null&&(u.PrevInAEL=l),r.NextInAEL=null,r.PrevInAEL=null)},n.Clipper=function(r){typeof r>"u"&&(r=0),this.m_PolyOuts=null,this.m_ClipType=n.ClipType.ctIntersection,this.m_Scanbeam=null,this.m_Maxima=null,this.m_ActiveEdges=null,this.m_SortedEdges=null,this.m_IntersectList=null,this.m_IntersectNodeComparer=null,this.m_ExecuteLocked=!1,this.m_ClipFillType=n.PolyFillType.pftEvenOdd,this.m_SubjFillType=n.PolyFillType.pftEvenOdd,this.m_Joins=null,this.m_GhostJoins=null,this.m_UsingPolyTree=!1,this.ReverseSolution=!1,this.StrictlySimple=!1,n.ClipperBase.call(this),this.m_Scanbeam=null,this.m_Maxima=null,this.m_ActiveEdges=null,this.m_SortedEdges=null,this.m_IntersectList=new Array,this.m_IntersectNodeComparer=n.MyIntersectNodeSort.Compare,this.m_ExecuteLocked=!1,this.m_UsingPolyTree=!1,this.m_PolyOuts=new Array,this.m_Joins=new Array,this.m_GhostJoins=new Array,this.ReverseSolution=(1&r)!==0,this.StrictlySimple=(2&r)!==0,this.PreserveCollinear=(4&r)!==0,n.use_xyz&&(this.ZFillFunction=null)},n.Clipper.ioReverseSolution=1,n.Clipper.ioStrictlySimple=2,n.Clipper.ioPreserveCollinear=4,n.Clipper.prototype.Clear=function(){this.m_edges.length!==0&&(this.DisposeAllPolyPts(),n.ClipperBase.prototype.Clear.call(this))},n.Clipper.prototype.InsertMaxima=function(r){var l=new n.Maxima;if(l.X=r,this.m_Maxima===null)this.m_Maxima=l,this.m_Maxima.Next=null,this.m_Maxima.Prev=null;else if(r<this.m_Maxima.X)l.Next=this.m_Maxima,l.Prev=null,this.m_Maxima=l;else{for(var u=this.m_Maxima;u.Next!==null&&r>=u.Next.X;)u=u.Next;if(r===u.X)return;l.Next=u.Next,l.Prev=u,u.Next!==null&&(u.Next.Prev=l),u.Next=l}},n.Clipper.prototype.Execute=function(){var r=arguments,l=r.length,u=r[1]instanceof n.PolyTree;if(l===4&&!u){var p=r[0],_=r[1],T=r[2],C=r[3];if(this.m_ExecuteLocked)return!1;this.m_HasOpenPaths&&n.Error("Error: PolyTree struct is needed for open path clipping."),this.m_ExecuteLocked=!0,n.Clear(_),this.m_SubjFillType=T,this.m_ClipFillType=C,this.m_ClipType=p,this.m_UsingPolyTree=!1;try{var F=this.ExecuteInternal();F&&this.BuildResult(_)}finally{this.DisposeAllPolyPts(),this.m_ExecuteLocked=!1}return F}else if(l===4&&u){var p=r[0],O=r[1],T=r[2],C=r[3];if(this.m_ExecuteLocked)return!1;this.m_ExecuteLocked=!0,this.m_SubjFillType=T,this.m_ClipFillType=C,this.m_ClipType=p,this.m_UsingPolyTree=!0;try{var F=this.ExecuteInternal();F&&this.BuildResult2(O)}finally{this.DisposeAllPolyPts(),this.m_ExecuteLocked=!1}return F}else if(l===2&&!u){var p=r[0],_=r[1];return this.Execute(p,_,n.PolyFillType.pftEvenOdd,n.PolyFillType.pftEvenOdd)}else if(l===2&&u){var p=r[0],O=r[1];return this.Execute(p,O,n.PolyFillType.pftEvenOdd,n.PolyFillType.pftEvenOdd)}},n.Clipper.prototype.FixHoleLinkage=function(r){if(!(r.FirstLeft===null||r.IsHole!==r.FirstLeft.IsHole&&r.FirstLeft.Pts!==null)){for(var l=r.FirstLeft;l!==null&&(l.IsHole===r.IsHole||l.Pts===null);)l=l.FirstLeft;r.FirstLeft=l}},n.Clipper.prototype.ExecuteInternal=function(){try{this.Reset(),this.m_SortedEdges=null,this.m_Maxima=null;var r={},l={};if(!this.PopScanbeam(r))return!1;for(this.InsertLocalMinimaIntoAEL(r.v);this.PopScanbeam(l)||this.LocalMinimaPending();){if(this.ProcessHorizontals(),this.m_GhostJoins.length=0,!this.ProcessIntersections(l.v))return!1;this.ProcessEdgesAtTopOfScanbeam(l.v),r.v=l.v,this.InsertLocalMinimaIntoAEL(r.v)}var u,p,_;for(p=0,_=this.m_PolyOuts.length;p<_;p++)u=this.m_PolyOuts[p],!(u.Pts===null||u.IsOpen)&&(u.IsHole^this.ReverseSolution)==this.Area$1(u)>0&&this.ReversePolyPtLinks(u.Pts);for(this.JoinCommonEdges(),p=0,_=this.m_PolyOuts.length;p<_;p++)u=this.m_PolyOuts[p],u.Pts!==null&&(u.IsOpen?this.FixupOutPolyline(u):this.FixupOutPolygon(u));return this.StrictlySimple&&this.DoSimplePolygons(),!0}finally{this.m_Joins.length=0,this.m_GhostJoins.length=0}},n.Clipper.prototype.DisposeAllPolyPts=function(){for(var r=0,l=this.m_PolyOuts.length;r<l;++r)this.DisposeOutRec(r);n.Clear(this.m_PolyOuts)},n.Clipper.prototype.AddJoin=function(r,l,u){var p=new n.Join;p.OutPt1=r,p.OutPt2=l,p.OffPt.X=u.X,p.OffPt.Y=u.Y,n.use_xyz&&(p.OffPt.Z=u.Z),this.m_Joins.push(p)},n.Clipper.prototype.AddGhostJoin=function(r,l){var u=new n.Join;u.OutPt1=r,u.OffPt.X=l.X,u.OffPt.Y=l.Y,n.use_xyz&&(u.OffPt.Z=l.Z),this.m_GhostJoins.push(u)},n.Clipper.prototype.SetZ=function(r,l,u){if(this.ZFillFunction!==null){if(r.Z!==0||this.ZFillFunction===null)return;n.IntPoint.op_Equality(r,l.Bot)?r.Z=l.Bot.Z:n.IntPoint.op_Equality(r,l.Top)?r.Z=l.Top.Z:n.IntPoint.op_Equality(r,u.Bot)?r.Z=u.Bot.Z:n.IntPoint.op_Equality(r,u.Top)?r.Z=u.Top.Z:this.ZFillFunction(l.Bot,l.Top,u.Bot,u.Top,r)}},n.Clipper.prototype.InsertLocalMinimaIntoAEL=function(r){for(var l={},u,p;this.PopLocalMinima(r,l);){u=l.v.LeftBound,p=l.v.RightBound;var _=null;if(u===null?(this.InsertEdgeIntoAEL(p,null),this.SetWindingCount(p),this.IsContributing(p)&&(_=this.AddOutPt(p,p.Bot))):p===null?(this.InsertEdgeIntoAEL(u,null),this.SetWindingCount(u),this.IsContributing(u)&&(_=this.AddOutPt(u,u.Bot)),this.InsertScanbeam(u.Top.Y)):(this.InsertEdgeIntoAEL(u,null),this.InsertEdgeIntoAEL(p,u),this.SetWindingCount(u),p.WindCnt=u.WindCnt,p.WindCnt2=u.WindCnt2,this.IsContributing(u)&&(_=this.AddLocalMinPoly(u,p,u.Bot)),this.InsertScanbeam(u.Top.Y)),p!==null&&(n.ClipperBase.IsHorizontal(p)?(p.NextInLML!==null&&this.InsertScanbeam(p.NextInLML.Top.Y),this.AddEdgeToSEL(p)):this.InsertScanbeam(p.Top.Y)),!(u===null||p===null)){if(_!==null&&n.ClipperBase.IsHorizontal(p)&&this.m_GhostJoins.length>0&&p.WindDelta!==0)for(var T=0,C=this.m_GhostJoins.length;T<C;T++){var F=this.m_GhostJoins[T];this.HorzSegmentsOverlap(F.OutPt1.Pt.X,F.OffPt.X,p.Bot.X,p.Top.X)&&this.AddJoin(F.OutPt1,_,F.OffPt)}if(u.OutIdx>=0&&u.PrevInAEL!==null&&u.PrevInAEL.Curr.X===u.Bot.X&&u.PrevInAEL.OutIdx>=0&&n.ClipperBase.SlopesEqual5(u.PrevInAEL.Curr,u.PrevInAEL.Top,u.Curr,u.Top,this.m_UseFullRange)&&u.WindDelta!==0&&u.PrevInAEL.WindDelta!==0){var O=this.AddOutPt(u.PrevInAEL,u.Bot);this.AddJoin(_,O,u.Top)}if(u.NextInAEL!==p){if(p.OutIdx>=0&&p.PrevInAEL.OutIdx>=0&&n.ClipperBase.SlopesEqual5(p.PrevInAEL.Curr,p.PrevInAEL.Top,p.Curr,p.Top,this.m_UseFullRange)&&p.WindDelta!==0&&p.PrevInAEL.WindDelta!==0){var O=this.AddOutPt(p.PrevInAEL,p.Bot);this.AddJoin(_,O,p.Top)}var Z=u.NextInAEL;if(Z!==null)for(;Z!==p;)this.IntersectEdges(p,Z,u.Curr),Z=Z.NextInAEL}}}},n.Clipper.prototype.InsertEdgeIntoAEL=function(r,l){if(this.m_ActiveEdges===null)r.PrevInAEL=null,r.NextInAEL=null,this.m_ActiveEdges=r;else if(l===null&&this.E2InsertsBeforeE1(this.m_ActiveEdges,r))r.PrevInAEL=null,r.NextInAEL=this.m_ActiveEdges,this.m_ActiveEdges.PrevInAEL=r,this.m_ActiveEdges=r;else{for(l===null&&(l=this.m_ActiveEdges);l.NextInAEL!==null&&!this.E2InsertsBeforeE1(l.NextInAEL,r);)l=l.NextInAEL;r.NextInAEL=l.NextInAEL,l.NextInAEL!==null&&(l.NextInAEL.PrevInAEL=r),r.PrevInAEL=l,l.NextInAEL=r}},n.Clipper.prototype.E2InsertsBeforeE1=function(r,l){return l.Curr.X===r.Curr.X?l.Top.Y>r.Top.Y?l.Top.X<n.Clipper.TopX(r,l.Top.Y):r.Top.X>n.Clipper.TopX(l,r.Top.Y):l.Curr.X<r.Curr.X},n.Clipper.prototype.IsEvenOddFillType=function(r){return r.PolyTyp===n.PolyType.ptSubject?this.m_SubjFillType===n.PolyFillType.pftEvenOdd:this.m_ClipFillType===n.PolyFillType.pftEvenOdd},n.Clipper.prototype.IsEvenOddAltFillType=function(r){return r.PolyTyp===n.PolyType.ptSubject?this.m_ClipFillType===n.PolyFillType.pftEvenOdd:this.m_SubjFillType===n.PolyFillType.pftEvenOdd},n.Clipper.prototype.IsContributing=function(r){var l,u;switch(r.PolyTyp===n.PolyType.ptSubject?(l=this.m_SubjFillType,u=this.m_ClipFillType):(l=this.m_ClipFillType,u=this.m_SubjFillType),l){case n.PolyFillType.pftEvenOdd:if(r.WindDelta===0&&r.WindCnt!==1)return!1;break;case n.PolyFillType.pftNonZero:if(Math.abs(r.WindCnt)!==1)return!1;break;case n.PolyFillType.pftPositive:if(r.WindCnt!==1)return!1;break;default:if(r.WindCnt!==-1)return!1;break}switch(this.m_ClipType){case n.ClipType.ctIntersection:switch(u){case n.PolyFillType.pftEvenOdd:case n.PolyFillType.pftNonZero:return r.WindCnt2!==0;case n.PolyFillType.pftPositive:return r.WindCnt2>0;default:return r.WindCnt2<0}case n.ClipType.ctUnion:switch(u){case n.PolyFillType.pftEvenOdd:case n.PolyFillType.pftNonZero:return r.WindCnt2===0;case n.PolyFillType.pftPositive:return r.WindCnt2<=0;default:return r.WindCnt2>=0}case n.ClipType.ctDifference:if(r.PolyTyp===n.PolyType.ptSubject)switch(u){case n.PolyFillType.pftEvenOdd:case n.PolyFillType.pftNonZero:return r.WindCnt2===0;case n.PolyFillType.pftPositive:return r.WindCnt2<=0;default:return r.WindCnt2>=0}else switch(u){case n.PolyFillType.pftEvenOdd:case n.PolyFillType.pftNonZero:return r.WindCnt2!==0;case n.PolyFillType.pftPositive:return r.WindCnt2>0;default:return r.WindCnt2<0}case n.ClipType.ctXor:if(r.WindDelta===0)switch(u){case n.PolyFillType.pftEvenOdd:case n.PolyFillType.pftNonZero:return r.WindCnt2===0;case n.PolyFillType.pftPositive:return r.WindCnt2<=0;default:return r.WindCnt2>=0}else return!0}return!0},n.Clipper.prototype.SetWindingCount=function(r){for(var l=r.PrevInAEL;l!==null&&(l.PolyTyp!==r.PolyTyp||l.WindDelta===0);)l=l.PrevInAEL;if(l===null){var u=r.PolyTyp===n.PolyType.ptSubject?this.m_SubjFillType:this.m_ClipFillType;r.WindDelta===0?r.WindCnt=u===n.PolyFillType.pftNegative?-1:1:r.WindCnt=r.WindDelta,r.WindCnt2=0,l=this.m_ActiveEdges}else if(r.WindDelta===0&&this.m_ClipType!==n.ClipType.ctUnion)r.WindCnt=1,r.WindCnt2=l.WindCnt2,l=l.NextInAEL;else if(this.IsEvenOddFillType(r)){if(r.WindDelta===0){for(var p=!0,_=l.PrevInAEL;_!==null;)_.PolyTyp===l.PolyTyp&&_.WindDelta!==0&&(p=!p),_=_.PrevInAEL;r.WindCnt=p?0:1}else r.WindCnt=r.WindDelta;r.WindCnt2=l.WindCnt2,l=l.NextInAEL}else l.WindCnt*l.WindDelta<0?Math.abs(l.WindCnt)>1?l.WindDelta*r.WindDelta<0?r.WindCnt=l.WindCnt:r.WindCnt=l.WindCnt+r.WindDelta:r.WindCnt=r.WindDelta===0?1:r.WindDelta:r.WindDelta===0?r.WindCnt=l.WindCnt<0?l.WindCnt-1:l.WindCnt+1:l.WindDelta*r.WindDelta<0?r.WindCnt=l.WindCnt:r.WindCnt=l.WindCnt+r.WindDelta,r.WindCnt2=l.WindCnt2,l=l.NextInAEL;if(this.IsEvenOddAltFillType(r))for(;l!==r;)l.WindDelta!==0&&(r.WindCnt2=r.WindCnt2===0?1:0),l=l.NextInAEL;else for(;l!==r;)r.WindCnt2+=l.WindDelta,l=l.NextInAEL},n.Clipper.prototype.AddEdgeToSEL=function(r){this.m_SortedEdges===null?(this.m_SortedEdges=r,r.PrevInSEL=null,r.NextInSEL=null):(r.NextInSEL=this.m_SortedEdges,r.PrevInSEL=null,this.m_SortedEdges.PrevInSEL=r,this.m_SortedEdges=r)},n.Clipper.prototype.PopEdgeFromSEL=function(r){if(r.v=this.m_SortedEdges,r.v===null)return!1;var l=r.v;return this.m_SortedEdges=r.v.NextInSEL,this.m_SortedEdges!==null&&(this.m_SortedEdges.PrevInSEL=null),l.NextInSEL=null,l.PrevInSEL=null,!0},n.Clipper.prototype.CopyAELToSEL=function(){var r=this.m_ActiveEdges;for(this.m_SortedEdges=r;r!==null;)r.PrevInSEL=r.PrevInAEL,r.NextInSEL=r.NextInAEL,r=r.NextInAEL},n.Clipper.prototype.SwapPositionsInSEL=function(r,l){if(!(r.NextInSEL===null&&r.PrevInSEL===null)&&!(l.NextInSEL===null&&l.PrevInSEL===null)){if(r.NextInSEL===l){var u=l.NextInSEL;u!==null&&(u.PrevInSEL=r);var p=r.PrevInSEL;p!==null&&(p.NextInSEL=l),l.PrevInSEL=p,l.NextInSEL=r,r.PrevInSEL=l,r.NextInSEL=u}else if(l.NextInSEL===r){var u=r.NextInSEL;u!==null&&(u.PrevInSEL=l);var p=l.PrevInSEL;p!==null&&(p.NextInSEL=r),r.PrevInSEL=p,r.NextInSEL=l,l.PrevInSEL=r,l.NextInSEL=u}else{var u=r.NextInSEL,p=r.PrevInSEL;r.NextInSEL=l.NextInSEL,r.NextInSEL!==null&&(r.NextInSEL.PrevInSEL=r),r.PrevInSEL=l.PrevInSEL,r.PrevInSEL!==null&&(r.PrevInSEL.NextInSEL=r),l.NextInSEL=u,l.NextInSEL!==null&&(l.NextInSEL.PrevInSEL=l),l.PrevInSEL=p,l.PrevInSEL!==null&&(l.PrevInSEL.NextInSEL=l)}r.PrevInSEL===null?this.m_SortedEdges=r:l.PrevInSEL===null&&(this.m_SortedEdges=l)}},n.Clipper.prototype.AddLocalMaxPoly=function(r,l,u){this.AddOutPt(r,u),l.WindDelta===0&&this.AddOutPt(l,u),r.OutIdx===l.OutIdx?(r.OutIdx=-1,l.OutIdx=-1):r.OutIdx<l.OutIdx?this.AppendPolygon(r,l):this.AppendPolygon(l,r)},n.Clipper.prototype.AddLocalMinPoly=function(r,l,u){var p,_,T;if(n.ClipperBase.IsHorizontal(l)||r.Dx>l.Dx?(p=this.AddOutPt(r,u),l.OutIdx=r.OutIdx,r.Side=n.EdgeSide.esLeft,l.Side=n.EdgeSide.esRight,_=r,_.PrevInAEL===l?T=l.PrevInAEL:T=_.PrevInAEL):(p=this.AddOutPt(l,u),r.OutIdx=l.OutIdx,r.Side=n.EdgeSide.esRight,l.Side=n.EdgeSide.esLeft,_=l,_.PrevInAEL===r?T=r.PrevInAEL:T=_.PrevInAEL),T!==null&&T.OutIdx>=0&&T.Top.Y<u.Y&&_.Top.Y<u.Y){var C=n.Clipper.TopX(T,u.Y),F=n.Clipper.TopX(_,u.Y);if(C===F&&_.WindDelta!==0&&T.WindDelta!==0&&n.ClipperBase.SlopesEqual5(new n.IntPoint2(C,u.Y),T.Top,new n.IntPoint2(F,u.Y),_.Top,this.m_UseFullRange)){var O=this.AddOutPt(T,u);this.AddJoin(p,O,_.Top)}}return p},n.Clipper.prototype.AddOutPt=function(r,l){if(r.OutIdx<0){var u=this.CreateOutRec();u.IsOpen=r.WindDelta===0;var p=new n.OutPt;return u.Pts=p,p.Idx=u.Idx,p.Pt.X=l.X,p.Pt.Y=l.Y,n.use_xyz&&(p.Pt.Z=l.Z),p.Next=p,p.Prev=p,u.IsOpen||this.SetHoleState(r,u),r.OutIdx=u.Idx,p}else{var u=this.m_PolyOuts[r.OutIdx],_=u.Pts,T=r.Side===n.EdgeSide.esLeft;if(T&&n.IntPoint.op_Equality(l,_.Pt))return _;if(!T&&n.IntPoint.op_Equality(l,_.Prev.Pt))return _.Prev;var p=new n.OutPt;return p.Idx=u.Idx,p.Pt.X=l.X,p.Pt.Y=l.Y,n.use_xyz&&(p.Pt.Z=l.Z),p.Next=_,p.Prev=_.Prev,p.Prev.Next=p,_.Prev=p,T&&(u.Pts=p),p}},n.Clipper.prototype.GetLastOutPt=function(r){var l=this.m_PolyOuts[r.OutIdx];return r.Side===n.EdgeSide.esLeft?l.Pts:l.Pts.Prev},n.Clipper.prototype.SwapPoints=function(r,l){var u=new n.IntPoint1(r.Value);r.Value.X=l.Value.X,r.Value.Y=l.Value.Y,n.use_xyz&&(r.Value.Z=l.Value.Z),l.Value.X=u.X,l.Value.Y=u.Y,n.use_xyz&&(l.Value.Z=u.Z)},n.Clipper.prototype.HorzSegmentsOverlap=function(r,l,u,p){var _;return r>l&&(_=r,r=l,l=_),u>p&&(_=u,u=p,p=_),r<p&&u<l},n.Clipper.prototype.SetHoleState=function(r,l){for(var u=r.PrevInAEL,p=null;u!==null;)u.OutIdx>=0&&u.WindDelta!==0&&(p===null?p=u:p.OutIdx===u.OutIdx&&(p=null)),u=u.PrevInAEL;p===null?(l.FirstLeft=null,l.IsHole=!1):(l.FirstLeft=this.m_PolyOuts[p.OutIdx],l.IsHole=!l.FirstLeft.IsHole)},n.Clipper.prototype.GetDx=function(r,l){return r.Y===l.Y?n.ClipperBase.horizontal:(l.X-r.X)/(l.Y-r.Y)},n.Clipper.prototype.FirstIsBottomPt=function(r,l){for(var u=r.Prev;n.IntPoint.op_Equality(u.Pt,r.Pt)&&u!==r;)u=u.Prev;var p=Math.abs(this.GetDx(r.Pt,u.Pt));for(u=r.Next;n.IntPoint.op_Equality(u.Pt,r.Pt)&&u!==r;)u=u.Next;var _=Math.abs(this.GetDx(r.Pt,u.Pt));for(u=l.Prev;n.IntPoint.op_Equality(u.Pt,l.Pt)&&u!==l;)u=u.Prev;var T=Math.abs(this.GetDx(l.Pt,u.Pt));for(u=l.Next;n.IntPoint.op_Equality(u.Pt,l.Pt)&&u!==l;)u=u.Next;var C=Math.abs(this.GetDx(l.Pt,u.Pt));return Math.max(p,_)===Math.max(T,C)&&Math.min(p,_)===Math.min(T,C)?this.Area(r)>0:p>=T&&p>=C||_>=T&&_>=C},n.Clipper.prototype.GetBottomPt=function(r){for(var l=null,u=r.Next;u!==r;)u.Pt.Y>r.Pt.Y?(r=u,l=null):u.Pt.Y===r.Pt.Y&&u.Pt.X<=r.Pt.X&&(u.Pt.X<r.Pt.X?(l=null,r=u):u.Next!==r&&u.Prev!==r&&(l=u)),u=u.Next;if(l!==null)for(;l!==u;)for(this.FirstIsBottomPt(u,l)||(r=l),l=l.Next;n.IntPoint.op_Inequality(l.Pt,r.Pt);)l=l.Next;return r},n.Clipper.prototype.GetLowermostRec=function(r,l){r.BottomPt===null&&(r.BottomPt=this.GetBottomPt(r.Pts)),l.BottomPt===null&&(l.BottomPt=this.GetBottomPt(l.Pts));var u=r.BottomPt,p=l.BottomPt;return u.Pt.Y>p.Pt.Y?r:u.Pt.Y<p.Pt.Y?l:u.Pt.X<p.Pt.X?r:u.Pt.X>p.Pt.X||u.Next===u?l:p.Next===p||this.FirstIsBottomPt(u,p)?r:l},n.Clipper.prototype.OutRec1RightOfOutRec2=function(r,l){do if(r=r.FirstLeft,r===l)return!0;while(r!==null);return!1},n.Clipper.prototype.GetOutRec=function(r){for(var l=this.m_PolyOuts[r];l!==this.m_PolyOuts[l.Idx];)l=this.m_PolyOuts[l.Idx];return l},n.Clipper.prototype.AppendPolygon=function(r,l){var u=this.m_PolyOuts[r.OutIdx],p=this.m_PolyOuts[l.OutIdx],_;this.OutRec1RightOfOutRec2(u,p)?_=p:this.OutRec1RightOfOutRec2(p,u)?_=u:_=this.GetLowermostRec(u,p);var T=u.Pts,C=T.Prev,F=p.Pts,O=F.Prev;r.Side===n.EdgeSide.esLeft?l.Side===n.EdgeSide.esLeft?(this.ReversePolyPtLinks(F),F.Next=T,T.Prev=F,C.Next=O,O.Prev=C,u.Pts=O):(O.Next=T,T.Prev=O,F.Prev=C,C.Next=F,u.Pts=F):l.Side===n.EdgeSide.esRight?(this.ReversePolyPtLinks(F),C.Next=O,O.Prev=C,F.Next=T,T.Prev=F):(C.Next=F,F.Prev=C,T.Prev=O,O.Next=T),u.BottomPt=null,_===p&&(p.FirstLeft!==u&&(u.FirstLeft=p.FirstLeft),u.IsHole=p.IsHole),p.Pts=null,p.BottomPt=null,p.FirstLeft=u;var Z=r.OutIdx,ft=l.OutIdx;r.OutIdx=-1,l.OutIdx=-1;for(var rt=this.m_ActiveEdges;rt!==null;){if(rt.OutIdx===ft){rt.OutIdx=Z,rt.Side=r.Side;break}rt=rt.NextInAEL}p.Idx=u.Idx},n.Clipper.prototype.ReversePolyPtLinks=function(r){if(r!==null){var l,u;l=r;do u=l.Next,l.Next=l.Prev,l.Prev=u,l=u;while(l!==r)}},n.Clipper.SwapSides=function(r,l){var u=r.Side;r.Side=l.Side,l.Side=u},n.Clipper.SwapPolyIndexes=function(r,l){var u=r.OutIdx;r.OutIdx=l.OutIdx,l.OutIdx=u},n.Clipper.prototype.IntersectEdges=function(r,l,u){var p=r.OutIdx>=0,_=l.OutIdx>=0;if(n.use_xyz&&this.SetZ(u,r,l),n.use_lines&&(r.WindDelta===0||l.WindDelta===0)){if(r.WindDelta===0&&l.WindDelta===0)return;r.PolyTyp===l.PolyTyp&&r.WindDelta!==l.WindDelta&&this.m_ClipType===n.ClipType.ctUnion?r.WindDelta===0?_&&(this.AddOutPt(r,u),p&&(r.OutIdx=-1)):p&&(this.AddOutPt(l,u),_&&(l.OutIdx=-1)):r.PolyTyp!==l.PolyTyp&&(r.WindDelta===0&&Math.abs(l.WindCnt)===1&&(this.m_ClipType!==n.ClipType.ctUnion||l.WindCnt2===0)?(this.AddOutPt(r,u),p&&(r.OutIdx=-1)):l.WindDelta===0&&Math.abs(r.WindCnt)===1&&(this.m_ClipType!==n.ClipType.ctUnion||r.WindCnt2===0)&&(this.AddOutPt(l,u),_&&(l.OutIdx=-1)));return}if(r.PolyTyp===l.PolyTyp)if(this.IsEvenOddFillType(r)){var T=r.WindCnt;r.WindCnt=l.WindCnt,l.WindCnt=T}else r.WindCnt+l.WindDelta===0?r.WindCnt=-r.WindCnt:r.WindCnt+=l.WindDelta,l.WindCnt-r.WindDelta===0?l.WindCnt=-l.WindCnt:l.WindCnt-=r.WindDelta;else this.IsEvenOddFillType(l)?r.WindCnt2=r.WindCnt2===0?1:0:r.WindCnt2+=l.WindDelta,this.IsEvenOddFillType(r)?l.WindCnt2=l.WindCnt2===0?1:0:l.WindCnt2-=r.WindDelta;var C,F,O,Z;r.PolyTyp===n.PolyType.ptSubject?(C=this.m_SubjFillType,O=this.m_ClipFillType):(C=this.m_ClipFillType,O=this.m_SubjFillType),l.PolyTyp===n.PolyType.ptSubject?(F=this.m_SubjFillType,Z=this.m_ClipFillType):(F=this.m_ClipFillType,Z=this.m_SubjFillType);var ft,rt;switch(C){case n.PolyFillType.pftPositive:ft=r.WindCnt;break;case n.PolyFillType.pftNegative:ft=-r.WindCnt;break;default:ft=Math.abs(r.WindCnt);break}switch(F){case n.PolyFillType.pftPositive:rt=l.WindCnt;break;case n.PolyFillType.pftNegative:rt=-l.WindCnt;break;default:rt=Math.abs(l.WindCnt);break}if(p&&_)ft!==0&&ft!==1||rt!==0&&rt!==1||r.PolyTyp!==l.PolyTyp&&this.m_ClipType!==n.ClipType.ctXor?this.AddLocalMaxPoly(r,l,u):(this.AddOutPt(r,u),this.AddOutPt(l,u),n.Clipper.SwapSides(r,l),n.Clipper.SwapPolyIndexes(r,l));else if(p)(rt===0||rt===1)&&(this.AddOutPt(r,u),n.Clipper.SwapSides(r,l),n.Clipper.SwapPolyIndexes(r,l));else if(_)(ft===0||ft===1)&&(this.AddOutPt(l,u),n.Clipper.SwapSides(r,l),n.Clipper.SwapPolyIndexes(r,l));else if((ft===0||ft===1)&&(rt===0||rt===1)){var ut,It;switch(O){case n.PolyFillType.pftPositive:ut=r.WindCnt2;break;case n.PolyFillType.pftNegative:ut=-r.WindCnt2;break;default:ut=Math.abs(r.WindCnt2);break}switch(Z){case n.PolyFillType.pftPositive:It=l.WindCnt2;break;case n.PolyFillType.pftNegative:It=-l.WindCnt2;break;default:It=Math.abs(l.WindCnt2);break}if(r.PolyTyp!==l.PolyTyp)this.AddLocalMinPoly(r,l,u);else if(ft===1&&rt===1)switch(this.m_ClipType){case n.ClipType.ctIntersection:ut>0&&It>0&&this.AddLocalMinPoly(r,l,u);break;case n.ClipType.ctUnion:ut<=0&&It<=0&&this.AddLocalMinPoly(r,l,u);break;case n.ClipType.ctDifference:(r.PolyTyp===n.PolyType.ptClip&&ut>0&&It>0||r.PolyTyp===n.PolyType.ptSubject&&ut<=0&&It<=0)&&this.AddLocalMinPoly(r,l,u);break;case n.ClipType.ctXor:this.AddLocalMinPoly(r,l,u);break}else n.Clipper.SwapSides(r,l)}},n.Clipper.prototype.DeleteFromSEL=function(r){var l=r.PrevInSEL,u=r.NextInSEL;l===null&&u===null&&r!==this.m_SortedEdges||(l!==null?l.NextInSEL=u:this.m_SortedEdges=u,u!==null&&(u.PrevInSEL=l),r.NextInSEL=null,r.PrevInSEL=null)},n.Clipper.prototype.ProcessHorizontals=function(){for(var r={};this.PopEdgeFromSEL(r);)this.ProcessHorizontal(r.v)},n.Clipper.prototype.GetHorzDirection=function(r,l){r.Bot.X<r.Top.X?(l.Left=r.Bot.X,l.Right=r.Top.X,l.Dir=n.Direction.dLeftToRight):(l.Left=r.Top.X,l.Right=r.Bot.X,l.Dir=n.Direction.dRightToLeft)},n.Clipper.prototype.ProcessHorizontal=function(r){var l={Dir:null,Left:null,Right:null};this.GetHorzDirection(r,l);for(var u=l.Dir,p=l.Left,_=l.Right,T=r.WindDelta===0,C=r,F=null;C.NextInLML!==null&&n.ClipperBase.IsHorizontal(C.NextInLML);)C=C.NextInLML;C.NextInLML===null&&(F=this.GetMaximaPair(C));var O=this.m_Maxima;if(O!==null)if(u===n.Direction.dLeftToRight){for(;O!==null&&O.X<=r.Bot.X;)O=O.Next;O!==null&&O.X>=C.Top.X&&(O=null)}else{for(;O.Next!==null&&O.Next.X<r.Bot.X;)O=O.Next;O.X<=C.Top.X&&(O=null)}for(var Z=null;;){for(var ft=r===C,rt=this.GetNextInAEL(r,u);rt!==null;){if(O!==null)if(u===n.Direction.dLeftToRight)for(;O!==null&&O.X<rt.Curr.X;)r.OutIdx>=0&&!T&&this.AddOutPt(r,new n.IntPoint2(O.X,r.Bot.Y)),O=O.Next;else for(;O!==null&&O.X>rt.Curr.X;)r.OutIdx>=0&&!T&&this.AddOutPt(r,new n.IntPoint2(O.X,r.Bot.Y)),O=O.Prev;if(u===n.Direction.dLeftToRight&&rt.Curr.X>_||u===n.Direction.dRightToLeft&&rt.Curr.X<p||rt.Curr.X===r.Top.X&&r.NextInLML!==null&&rt.Dx<r.NextInLML.Dx)break;if(r.OutIdx>=0&&!T){n.use_xyz&&(u===n.Direction.dLeftToRight?this.SetZ(rt.Curr,r,rt):this.SetZ(rt.Curr,rt,r)),Z=this.AddOutPt(r,rt.Curr);for(var ut=this.m_SortedEdges;ut!==null;){if(ut.OutIdx>=0&&this.HorzSegmentsOverlap(r.Bot.X,r.Top.X,ut.Bot.X,ut.Top.X)){var It=this.GetLastOutPt(ut);this.AddJoin(It,Z,ut.Top)}ut=ut.NextInSEL}this.AddGhostJoin(Z,r.Bot)}if(rt===F&&ft){r.OutIdx>=0&&this.AddLocalMaxPoly(r,F,r.Top),this.DeleteFromAEL(r),this.DeleteFromAEL(F);return}if(u===n.Direction.dLeftToRight){var Yt=new n.IntPoint2(rt.Curr.X,r.Curr.Y);this.IntersectEdges(r,rt,Yt)}else{var Yt=new n.IntPoint2(rt.Curr.X,r.Curr.Y);this.IntersectEdges(rt,r,Yt)}var Ft=this.GetNextInAEL(rt,u);this.SwapPositionsInAEL(r,rt),rt=Ft}if(r.NextInLML===null||!n.ClipperBase.IsHorizontal(r.NextInLML))break;r=this.UpdateEdgeIntoAEL(r),r.OutIdx>=0&&this.AddOutPt(r,r.Bot),l={Dir:u,Left:p,Right:_},this.GetHorzDirection(r,l),u=l.Dir,p=l.Left,_=l.Right}if(r.OutIdx>=0&&Z===null){Z=this.GetLastOutPt(r);for(var ut=this.m_SortedEdges;ut!==null;){if(ut.OutIdx>=0&&this.HorzSegmentsOverlap(r.Bot.X,r.Top.X,ut.Bot.X,ut.Top.X)){var It=this.GetLastOutPt(ut);this.AddJoin(It,Z,ut.Top)}ut=ut.NextInSEL}this.AddGhostJoin(Z,r.Top)}if(r.NextInLML!==null)if(r.OutIdx>=0){if(Z=this.AddOutPt(r,r.Top),r=this.UpdateEdgeIntoAEL(r),r.WindDelta===0)return;var $t=r.PrevInAEL,Ft=r.NextInAEL;if($t!==null&&$t.Curr.X===r.Bot.X&&$t.Curr.Y===r.Bot.Y&&$t.WindDelta===0&&$t.OutIdx>=0&&$t.Curr.Y>$t.Top.Y&&n.ClipperBase.SlopesEqual3(r,$t,this.m_UseFullRange)){var It=this.AddOutPt($t,r.Bot);this.AddJoin(Z,It,r.Top)}else if(Ft!==null&&Ft.Curr.X===r.Bot.X&&Ft.Curr.Y===r.Bot.Y&&Ft.WindDelta!==0&&Ft.OutIdx>=0&&Ft.Curr.Y>Ft.Top.Y&&n.ClipperBase.SlopesEqual3(r,Ft,this.m_UseFullRange)){var It=this.AddOutPt(Ft,r.Bot);this.AddJoin(Z,It,r.Top)}}else r=this.UpdateEdgeIntoAEL(r);else r.OutIdx>=0&&this.AddOutPt(r,r.Top),this.DeleteFromAEL(r)},n.Clipper.prototype.GetNextInAEL=function(r,l){return l===n.Direction.dLeftToRight?r.NextInAEL:r.PrevInAEL},n.Clipper.prototype.IsMinima=function(r){return r!==null&&r.Prev.NextInLML!==r&&r.Next.NextInLML!==r},n.Clipper.prototype.IsMaxima=function(r,l){return r!==null&&r.Top.Y===l&&r.NextInLML===null},n.Clipper.prototype.IsIntermediate=function(r,l){return r.Top.Y===l&&r.NextInLML!==null},n.Clipper.prototype.GetMaximaPair=function(r){return n.IntPoint.op_Equality(r.Next.Top,r.Top)&&r.Next.NextInLML===null?r.Next:n.IntPoint.op_Equality(r.Prev.Top,r.Top)&&r.Prev.NextInLML===null?r.Prev:null},n.Clipper.prototype.GetMaximaPairEx=function(r){var l=this.GetMaximaPair(r);return l===null||l.OutIdx===n.ClipperBase.Skip||l.NextInAEL===l.PrevInAEL&&!n.ClipperBase.IsHorizontal(l)?null:l},n.Clipper.prototype.ProcessIntersections=function(r){if(this.m_ActiveEdges===null)return!0;try{if(this.BuildIntersectList(r),this.m_IntersectList.length===0)return!0;if(this.m_IntersectList.length===1||this.FixupIntersectionOrder())this.ProcessIntersectList();else return!1}catch{this.m_SortedEdges=null,this.m_IntersectList.length=0,n.Error("ProcessIntersections error")}return this.m_SortedEdges=null,!0},n.Clipper.prototype.BuildIntersectList=function(r){if(this.m_ActiveEdges!==null){var l=this.m_ActiveEdges;for(this.m_SortedEdges=l;l!==null;)l.PrevInSEL=l.PrevInAEL,l.NextInSEL=l.NextInAEL,l.Curr.X=n.Clipper.TopX(l,r),l=l.NextInAEL;for(var u=!0;u&&this.m_SortedEdges!==null;){for(u=!1,l=this.m_SortedEdges;l.NextInSEL!==null;){var p=l.NextInSEL,_=new n.IntPoint0;if(l.Curr.X>p.Curr.X){this.IntersectPoint(l,p,_),_.Y<r&&(_=new n.IntPoint2(n.Clipper.TopX(l,r),r));var T=new n.IntersectNode;T.Edge1=l,T.Edge2=p,T.Pt.X=_.X,T.Pt.Y=_.Y,n.use_xyz&&(T.Pt.Z=_.Z),this.m_IntersectList.push(T),this.SwapPositionsInSEL(l,p),u=!0}else l=p}if(l.PrevInSEL!==null)l.PrevInSEL.NextInSEL=null;else break}this.m_SortedEdges=null}},n.Clipper.prototype.EdgesAdjacent=function(r){return r.Edge1.NextInSEL===r.Edge2||r.Edge1.PrevInSEL===r.Edge2},n.Clipper.IntersectNodeSort=function(r,l){return l.Pt.Y-r.Pt.Y},n.Clipper.prototype.FixupIntersectionOrder=function(){this.m_IntersectList.sort(this.m_IntersectNodeComparer),this.CopyAELToSEL();for(var r=this.m_IntersectList.length,l=0;l<r;l++){if(!this.EdgesAdjacent(this.m_IntersectList[l])){for(var u=l+1;u<r&&!this.EdgesAdjacent(this.m_IntersectList[u]);)u++;if(u===r)return!1;var p=this.m_IntersectList[l];this.m_IntersectList[l]=this.m_IntersectList[u],this.m_IntersectList[u]=p}this.SwapPositionsInSEL(this.m_IntersectList[l].Edge1,this.m_IntersectList[l].Edge2)}return!0},n.Clipper.prototype.ProcessIntersectList=function(){for(var r=0,l=this.m_IntersectList.length;r<l;r++){var u=this.m_IntersectList[r];this.IntersectEdges(u.Edge1,u.Edge2,u.Pt),this.SwapPositionsInAEL(u.Edge1,u.Edge2)}this.m_IntersectList.length=0};var Kt=function(r){return r<0?Math.ceil(r-.5):Math.round(r)},le=function(r){return r<0?Math.ceil(r-.5):Math.floor(r+.5)},Nt=function(r){return r<0?-Math.round(Math.abs(r)):Math.round(r)},ce=function(r){return r<0?(r-=.5,r<-2147483648?Math.ceil(r):r|0):(r+=.5,r>2147483647?Math.floor(r):r|0)};s.msie?n.Clipper.Round=Kt:s.chromium?n.Clipper.Round=Nt:s.safari?n.Clipper.Round=ce:n.Clipper.Round=le,n.Clipper.TopX=function(r,l){return l===r.Top.Y?r.Top.X:r.Bot.X+n.Clipper.Round(r.Dx*(l-r.Bot.Y))},n.Clipper.prototype.IntersectPoint=function(r,l,u){u.X=0,u.Y=0;var p,_;if(r.Dx===l.Dx){u.Y=r.Curr.Y,u.X=n.Clipper.TopX(r,u.Y);return}if(r.Delta.X===0)u.X=r.Bot.X,n.ClipperBase.IsHorizontal(l)?u.Y=l.Bot.Y:(_=l.Bot.Y-l.Bot.X/l.Dx,u.Y=n.Clipper.Round(u.X/l.Dx+_));else if(l.Delta.X===0)u.X=l.Bot.X,n.ClipperBase.IsHorizontal(r)?u.Y=r.Bot.Y:(p=r.Bot.Y-r.Bot.X/r.Dx,u.Y=n.Clipper.Round(u.X/r.Dx+p));else{p=r.Bot.X-r.Bot.Y*r.Dx,_=l.Bot.X-l.Bot.Y*l.Dx;var T=(_-p)/(r.Dx-l.Dx);u.Y=n.Clipper.Round(T),Math.abs(r.Dx)<Math.abs(l.Dx)?u.X=n.Clipper.Round(r.Dx*T+p):u.X=n.Clipper.Round(l.Dx*T+_)}if(u.Y<r.Top.Y||u.Y<l.Top.Y){if(r.Top.Y>l.Top.Y)return u.Y=r.Top.Y,u.X=n.Clipper.TopX(l,r.Top.Y),u.X<r.Top.X;u.Y=l.Top.Y,Math.abs(r.Dx)<Math.abs(l.Dx)?u.X=n.Clipper.TopX(r,u.Y):u.X=n.Clipper.TopX(l,u.Y)}u.Y>r.Curr.Y&&(u.Y=r.Curr.Y,Math.abs(r.Dx)>Math.abs(l.Dx)?u.X=n.Clipper.TopX(l,u.Y):u.X=n.Clipper.TopX(r,u.Y))},n.Clipper.prototype.ProcessEdgesAtTopOfScanbeam=function(r){for(var l=this.m_ActiveEdges;l!==null;){var u=this.IsMaxima(l,r);if(u){var p=this.GetMaximaPairEx(l);u=p===null||!n.ClipperBase.IsHorizontal(p)}if(u){this.StrictlySimple&&this.InsertMaxima(l.Top.X);var _=l.PrevInAEL;this.DoMaxima(l),_===null?l=this.m_ActiveEdges:l=_.NextInAEL}else{if(this.IsIntermediate(l,r)&&n.ClipperBase.IsHorizontal(l.NextInLML)?(l=this.UpdateEdgeIntoAEL(l),l.OutIdx>=0&&this.AddOutPt(l,l.Bot),this.AddEdgeToSEL(l)):(l.Curr.X=n.Clipper.TopX(l,r),l.Curr.Y=r),n.use_xyz&&(l.Top.Y===r?l.Curr.Z=l.Top.Z:l.Bot.Y===r?l.Curr.Z=l.Bot.Z:l.Curr.Z=0),this.StrictlySimple){var _=l.PrevInAEL;if(l.OutIdx>=0&&l.WindDelta!==0&&_!==null&&_.OutIdx>=0&&_.Curr.X===l.Curr.X&&_.WindDelta!==0){var T=new n.IntPoint1(l.Curr);n.use_xyz&&this.SetZ(T,_,l);var C=this.AddOutPt(_,T),F=this.AddOutPt(l,T);this.AddJoin(C,F,T)}}l=l.NextInAEL}}for(this.ProcessHorizontals(),this.m_Maxima=null,l=this.m_ActiveEdges;l!==null;){if(this.IsIntermediate(l,r)){var C=null;l.OutIdx>=0&&(C=this.AddOutPt(l,l.Top)),l=this.UpdateEdgeIntoAEL(l);var _=l.PrevInAEL,O=l.NextInAEL;if(_!==null&&_.Curr.X===l.Bot.X&&_.Curr.Y===l.Bot.Y&&C!==null&&_.OutIdx>=0&&_.Curr.Y===_.Top.Y&&n.ClipperBase.SlopesEqual5(l.Curr,l.Top,_.Curr,_.Top,this.m_UseFullRange)&&l.WindDelta!==0&&_.WindDelta!==0){var F=this.AddOutPt(ePrev2,l.Bot);this.AddJoin(C,F,l.Top)}else if(O!==null&&O.Curr.X===l.Bot.X&&O.Curr.Y===l.Bot.Y&&C!==null&&O.OutIdx>=0&&O.Curr.Y===O.Top.Y&&n.ClipperBase.SlopesEqual5(l.Curr,l.Top,O.Curr,O.Top,this.m_UseFullRange)&&l.WindDelta!==0&&O.WindDelta!==0){var F=this.AddOutPt(O,l.Bot);this.AddJoin(C,F,l.Top)}}l=l.NextInAEL}},n.Clipper.prototype.DoMaxima=function(r){var l=this.GetMaximaPairEx(r);if(l===null){r.OutIdx>=0&&this.AddOutPt(r,r.Top),this.DeleteFromAEL(r);return}for(var u=r.NextInAEL;u!==null&&u!==l;)this.IntersectEdges(r,u,r.Top),this.SwapPositionsInAEL(r,u),u=r.NextInAEL;r.OutIdx===-1&&l.OutIdx===-1?(this.DeleteFromAEL(r),this.DeleteFromAEL(l)):r.OutIdx>=0&&l.OutIdx>=0?(r.OutIdx>=0&&this.AddLocalMaxPoly(r,l,r.Top),this.DeleteFromAEL(r),this.DeleteFromAEL(l)):n.use_lines&&r.WindDelta===0?(r.OutIdx>=0&&(this.AddOutPt(r,r.Top),r.OutIdx=n.ClipperBase.Unassigned),this.DeleteFromAEL(r),l.OutIdx>=0&&(this.AddOutPt(l,r.Top),l.OutIdx=n.ClipperBase.Unassigned),this.DeleteFromAEL(l)):n.Error("DoMaxima error")},n.Clipper.ReversePaths=function(r){for(var l=0,u=r.length;l<u;l++)r[l].reverse()},n.Clipper.Orientation=function(r){return n.Clipper.Area(r)>=0},n.Clipper.prototype.PointCount=function(r){if(r===null)return 0;var l=0,u=r;do l++,u=u.Next;while(u!==r);return l},n.Clipper.prototype.BuildResult=function(r){n.Clear(r);for(var l=0,u=this.m_PolyOuts.length;l<u;l++){var p=this.m_PolyOuts[l];if(p.Pts!==null){var _=p.Pts.Prev,T=this.PointCount(_);if(!(T<2)){for(var C=new Array(T),F=0;F<T;F++)C[F]=_.Pt,_=_.Prev;r.push(C)}}}},n.Clipper.prototype.BuildResult2=function(r){r.Clear();for(var l=0,u=this.m_PolyOuts.length;l<u;l++){var p=this.m_PolyOuts[l],_=this.PointCount(p.Pts);if(!(p.IsOpen&&_<2||!p.IsOpen&&_<3)){this.FixHoleLinkage(p);var T=new n.PolyNode;r.m_AllPolys.push(T),p.PolyNode=T,T.m_polygon.length=_;for(var C=p.Pts.Prev,F=0;F<_;F++)T.m_polygon[F]=C.Pt,C=C.Prev}}for(var l=0,u=this.m_PolyOuts.length;l<u;l++){var p=this.m_PolyOuts[l];p.PolyNode!==null&&(p.IsOpen?(p.PolyNode.IsOpen=!0,r.AddChild(p.PolyNode)):p.FirstLeft!==null&&p.FirstLeft.PolyNode!==null?p.FirstLeft.PolyNode.AddChild(p.PolyNode):r.AddChild(p.PolyNode))}},n.Clipper.prototype.FixupOutPolyline=function(r){for(var l=r.Pts,u=l.Prev;l!==u;)if(l=l.Next,n.IntPoint.op_Equality(l.Pt,l.Prev.Pt)){l===u&&(u=l.Prev);var p=l.Prev;p.Next=l.Next,l.Next.Prev=p,l=p}l===l.Prev&&(r.Pts=null)},n.Clipper.prototype.FixupOutPolygon=function(r){var l=null;r.BottomPt=null;for(var u=r.Pts,p=this.PreserveCollinear||this.StrictlySimple;;){if(u.Prev===u||u.Prev===u.Next){r.Pts=null;return}if(n.IntPoint.op_Equality(u.Pt,u.Next.Pt)||n.IntPoint.op_Equality(u.Pt,u.Prev.Pt)||n.ClipperBase.SlopesEqual4(u.Prev.Pt,u.Pt,u.Next.Pt,this.m_UseFullRange)&&(!p||!this.Pt2IsBetweenPt1AndPt3(u.Prev.Pt,u.Pt,u.Next.Pt)))l=null,u.Prev.Next=u.Next,u.Next.Prev=u.Prev,u=u.Prev;else{if(u===l)break;l===null&&(l=u),u=u.Next}}r.Pts=u},n.Clipper.prototype.DupOutPt=function(r,l){var u=new n.OutPt;return u.Pt.X=r.Pt.X,u.Pt.Y=r.Pt.Y,n.use_xyz&&(u.Pt.Z=r.Pt.Z),u.Idx=r.Idx,l?(u.Next=r.Next,u.Prev=r,r.Next.Prev=u,r.Next=u):(u.Prev=r.Prev,u.Next=r,r.Prev.Next=u,r.Prev=u),u},n.Clipper.prototype.GetOverlap=function(r,l,u,p,_){return r<l?u<p?(_.Left=Math.max(r,u),_.Right=Math.min(l,p)):(_.Left=Math.max(r,p),_.Right=Math.min(l,u)):u<p?(_.Left=Math.max(l,u),_.Right=Math.min(r,p)):(_.Left=Math.max(l,p),_.Right=Math.min(r,u)),_.Left<_.Right},n.Clipper.prototype.JoinHorz=function(r,l,u,p,_,T){var C=r.Pt.X>l.Pt.X?n.Direction.dRightToLeft:n.Direction.dLeftToRight,F=u.Pt.X>p.Pt.X?n.Direction.dRightToLeft:n.Direction.dLeftToRight;if(C===F)return!1;if(C===n.Direction.dLeftToRight){for(;r.Next.Pt.X<=_.X&&r.Next.Pt.X>=r.Pt.X&&r.Next.Pt.Y===_.Y;)r=r.Next;T&&r.Pt.X!==_.X&&(r=r.Next),l=this.DupOutPt(r,!T),n.IntPoint.op_Inequality(l.Pt,_)&&(r=l,r.Pt.X=_.X,r.Pt.Y=_.Y,n.use_xyz&&(r.Pt.Z=_.Z),l=this.DupOutPt(r,!T))}else{for(;r.Next.Pt.X>=_.X&&r.Next.Pt.X<=r.Pt.X&&r.Next.Pt.Y===_.Y;)r=r.Next;!T&&r.Pt.X!==_.X&&(r=r.Next),l=this.DupOutPt(r,T),n.IntPoint.op_Inequality(l.Pt,_)&&(r=l,r.Pt.X=_.X,r.Pt.Y=_.Y,n.use_xyz&&(r.Pt.Z=_.Z),l=this.DupOutPt(r,T))}if(F===n.Direction.dLeftToRight){for(;u.Next.Pt.X<=_.X&&u.Next.Pt.X>=u.Pt.X&&u.Next.Pt.Y===_.Y;)u=u.Next;T&&u.Pt.X!==_.X&&(u=u.Next),p=this.DupOutPt(u,!T),n.IntPoint.op_Inequality(p.Pt,_)&&(u=p,u.Pt.X=_.X,u.Pt.Y=_.Y,n.use_xyz&&(u.Pt.Z=_.Z),p=this.DupOutPt(u,!T))}else{for(;u.Next.Pt.X>=_.X&&u.Next.Pt.X<=u.Pt.X&&u.Next.Pt.Y===_.Y;)u=u.Next;!T&&u.Pt.X!==_.X&&(u=u.Next),p=this.DupOutPt(u,T),n.IntPoint.op_Inequality(p.Pt,_)&&(u=p,u.Pt.X=_.X,u.Pt.Y=_.Y,n.use_xyz&&(u.Pt.Z=_.Z),p=this.DupOutPt(u,T))}return C===n.Direction.dLeftToRight===T?(r.Prev=u,u.Next=r,l.Next=p,p.Prev=l):(r.Next=u,u.Prev=r,l.Prev=p,p.Next=l),!0},n.Clipper.prototype.JoinPoints=function(r,l,u){var p=r.OutPt1,_=new n.OutPt,T=r.OutPt2,C=new n.OutPt,F=r.OutPt1.Pt.Y===r.OffPt.Y;if(F&&n.IntPoint.op_Equality(r.OffPt,r.OutPt1.Pt)&&n.IntPoint.op_Equality(r.OffPt,r.OutPt2.Pt)){if(l!==u)return!1;for(_=r.OutPt1.Next;_!==p&&n.IntPoint.op_Equality(_.Pt,r.OffPt);)_=_.Next;var O=_.Pt.Y>r.OffPt.Y;for(C=r.OutPt2.Next;C!==T&&n.IntPoint.op_Equality(C.Pt,r.OffPt);)C=C.Next;var Z=C.Pt.Y>r.OffPt.Y;return O===Z?!1:O?(_=this.DupOutPt(p,!1),C=this.DupOutPt(T,!0),p.Prev=T,T.Next=p,_.Next=C,C.Prev=_,r.OutPt1=p,r.OutPt2=_,!0):(_=this.DupOutPt(p,!0),C=this.DupOutPt(T,!1),p.Next=T,T.Prev=p,_.Prev=C,C.Next=_,r.OutPt1=p,r.OutPt2=_,!0)}else if(F){for(_=p;p.Prev.Pt.Y===p.Pt.Y&&p.Prev!==_&&p.Prev!==T;)p=p.Prev;for(;_.Next.Pt.Y===_.Pt.Y&&_.Next!==p&&_.Next!==T;)_=_.Next;if(_.Next===p||_.Next===T)return!1;for(C=T;T.Prev.Pt.Y===T.Pt.Y&&T.Prev!==C&&T.Prev!==_;)T=T.Prev;for(;C.Next.Pt.Y===C.Pt.Y&&C.Next!==T&&C.Next!==p;)C=C.Next;if(C.Next===T||C.Next===p)return!1;var ft={Left:null,Right:null};if(!this.GetOverlap(p.Pt.X,_.Pt.X,T.Pt.X,C.Pt.X,ft))return!1;var rt=ft.Left,ut=ft.Right,It=new n.IntPoint0,Yt;return p.Pt.X>=rt&&p.Pt.X<=ut?(It.X=p.Pt.X,It.Y=p.Pt.Y,n.use_xyz&&(It.Z=p.Pt.Z),Yt=p.Pt.X>_.Pt.X):T.Pt.X>=rt&&T.Pt.X<=ut?(It.X=T.Pt.X,It.Y=T.Pt.Y,n.use_xyz&&(It.Z=T.Pt.Z),Yt=T.Pt.X>C.Pt.X):_.Pt.X>=rt&&_.Pt.X<=ut?(It.X=_.Pt.X,It.Y=_.Pt.Y,n.use_xyz&&(It.Z=_.Pt.Z),Yt=_.Pt.X>p.Pt.X):(It.X=C.Pt.X,It.Y=C.Pt.Y,n.use_xyz&&(It.Z=C.Pt.Z),Yt=C.Pt.X>T.Pt.X),r.OutPt1=p,r.OutPt2=T,this.JoinHorz(p,_,T,C,It,Yt)}else{for(_=p.Next;n.IntPoint.op_Equality(_.Pt,p.Pt)&&_!==p;)_=_.Next;var Ft=_.Pt.Y>p.Pt.Y||!n.ClipperBase.SlopesEqual4(p.Pt,_.Pt,r.OffPt,this.m_UseFullRange);if(Ft){for(_=p.Prev;n.IntPoint.op_Equality(_.Pt,p.Pt)&&_!==p;)_=_.Prev;if(_.Pt.Y>p.Pt.Y||!n.ClipperBase.SlopesEqual4(p.Pt,_.Pt,r.OffPt,this.m_UseFullRange))return!1}for(C=T.Next;n.IntPoint.op_Equality(C.Pt,T.Pt)&&C!==T;)C=C.Next;var $t=C.Pt.Y>T.Pt.Y||!n.ClipperBase.SlopesEqual4(T.Pt,C.Pt,r.OffPt,this.m_UseFullRange);if($t){for(C=T.Prev;n.IntPoint.op_Equality(C.Pt,T.Pt)&&C!==T;)C=C.Prev;if(C.Pt.Y>T.Pt.Y||!n.ClipperBase.SlopesEqual4(T.Pt,C.Pt,r.OffPt,this.m_UseFullRange))return!1}return _===p||C===T||_===C||l===u&&Ft===$t?!1:Ft?(_=this.DupOutPt(p,!1),C=this.DupOutPt(T,!0),p.Prev=T,T.Next=p,_.Next=C,C.Prev=_,r.OutPt1=p,r.OutPt2=_,!0):(_=this.DupOutPt(p,!0),C=this.DupOutPt(T,!1),p.Next=T,T.Prev=p,_.Prev=C,C.Next=_,r.OutPt1=p,r.OutPt2=_,!0)}},n.Clipper.GetBounds=function(r){for(var l=0,u=r.length;l<u&&r[l].length===0;)l++;if(l===u)return new n.IntRect(0,0,0,0);var p=new n.IntRect;for(p.left=r[l][0].X,p.right=p.left,p.top=r[l][0].Y,p.bottom=p.top;l<u;l++)for(var _=0,T=r[l].length;_<T;_++)r[l][_].X<p.left?p.left=r[l][_].X:r[l][_].X>p.right&&(p.right=r[l][_].X),r[l][_].Y<p.top?p.top=r[l][_].Y:r[l][_].Y>p.bottom&&(p.bottom=r[l][_].Y);return p},n.Clipper.prototype.GetBounds2=function(r){var l=r,u=new n.IntRect;for(u.left=r.Pt.X,u.right=r.Pt.X,u.top=r.Pt.Y,u.bottom=r.Pt.Y,r=r.Next;r!==l;)r.Pt.X<u.left&&(u.left=r.Pt.X),r.Pt.X>u.right&&(u.right=r.Pt.X),r.Pt.Y<u.top&&(u.top=r.Pt.Y),r.Pt.Y>u.bottom&&(u.bottom=r.Pt.Y),r=r.Next;return u},n.Clipper.PointInPolygon=function(r,l){var u=0,p=l.length;if(p<3)return 0;for(var _=l[0],T=1;T<=p;++T){var C=T===p?l[0]:l[T];if(C.Y===r.Y&&(C.X===r.X||_.Y===r.Y&&C.X>r.X==_.X<r.X))return-1;if(_.Y<r.Y!=C.Y<r.Y){if(_.X>=r.X)if(C.X>r.X)u=1-u;else{var F=(_.X-r.X)*(C.Y-r.Y)-(C.X-r.X)*(_.Y-r.Y);if(F===0)return-1;F>0==C.Y>_.Y&&(u=1-u)}else if(C.X>r.X){var F=(_.X-r.X)*(C.Y-r.Y)-(C.X-r.X)*(_.Y-r.Y);if(F===0)return-1;F>0==C.Y>_.Y&&(u=1-u)}}_=C}return u},n.Clipper.prototype.PointInPolygon=function(r,l){var u=0,p=l,_=r.X,T=r.Y,C=l.Pt.X,F=l.Pt.Y;do{l=l.Next;var O=l.Pt.X,Z=l.Pt.Y;if(Z===T&&(O===_||F===T&&O>_==C<_))return-1;if(F<T!=Z<T){if(C>=_)if(O>_)u=1-u;else{var ft=(C-_)*(Z-T)-(O-_)*(F-T);if(ft===0)return-1;ft>0==Z>F&&(u=1-u)}else if(O>_){var ft=(C-_)*(Z-T)-(O-_)*(F-T);if(ft===0)return-1;ft>0==Z>F&&(u=1-u)}}C=O,F=Z}while(p!==l);return u},n.Clipper.prototype.Poly2ContainsPoly1=function(r,l){var u=r;do{var p=this.PointInPolygon(u.Pt,l);if(p>=0)return p>0;u=u.Next}while(u!==r);return!0},n.Clipper.prototype.FixupFirstLefts1=function(r,l){for(var u,p,_=0,T=this.m_PolyOuts.length;_<T;_++)u=this.m_PolyOuts[_],p=n.Clipper.ParseFirstLeft(u.FirstLeft),u.Pts!==null&&p===r&&this.Poly2ContainsPoly1(u.Pts,l.Pts)&&(u.FirstLeft=l)},n.Clipper.prototype.FixupFirstLefts2=function(r,l){for(var u=l.FirstLeft,p,_,T=0,C=this.m_PolyOuts.length;T<C;T++)p=this.m_PolyOuts[T],!(p.Pts===null||p===l||p===r)&&(_=n.Clipper.ParseFirstLeft(p.FirstLeft),!(_!==u&&_!==r&&_!==l)&&(this.Poly2ContainsPoly1(p.Pts,r.Pts)?p.FirstLeft=r:this.Poly2ContainsPoly1(p.Pts,l.Pts)?p.FirstLeft=l:(p.FirstLeft===r||p.FirstLeft===l)&&(p.FirstLeft=u)))},n.Clipper.prototype.FixupFirstLefts3=function(r,l){for(var u,p,_=0,T=this.m_PolyOuts.length;_<T;_++)u=this.m_PolyOuts[_],p=n.Clipper.ParseFirstLeft(u.FirstLeft),u.Pts!==null&&p===r&&(u.FirstLeft=l)},n.Clipper.ParseFirstLeft=function(r){for(;r!==null&&r.Pts===null;)r=r.FirstLeft;return r},n.Clipper.prototype.JoinCommonEdges=function(){for(var r=0,l=this.m_Joins.length;r<l;r++){var u=this.m_Joins[r],p=this.GetOutRec(u.OutPt1.Idx),_=this.GetOutRec(u.OutPt2.Idx);if(!(p.Pts===null||_.Pts===null)&&!(p.IsOpen||_.IsOpen)){var T;p===_?T=p:this.OutRec1RightOfOutRec2(p,_)?T=_:this.OutRec1RightOfOutRec2(_,p)?T=p:T=this.GetLowermostRec(p,_),this.JoinPoints(u,p,_)&&(p===_?(p.Pts=u.OutPt1,p.BottomPt=null,_=this.CreateOutRec(),_.Pts=u.OutPt2,this.UpdateOutPtIdxs(_),this.Poly2ContainsPoly1(_.Pts,p.Pts)?(_.IsHole=!p.IsHole,_.FirstLeft=p,this.m_UsingPolyTree&&this.FixupFirstLefts2(_,p),(_.IsHole^this.ReverseSolution)==this.Area$1(_)>0&&this.ReversePolyPtLinks(_.Pts)):this.Poly2ContainsPoly1(p.Pts,_.Pts)?(_.IsHole=p.IsHole,p.IsHole=!_.IsHole,_.FirstLeft=p.FirstLeft,p.FirstLeft=_,this.m_UsingPolyTree&&this.FixupFirstLefts2(p,_),(p.IsHole^this.ReverseSolution)==this.Area$1(p)>0&&this.ReversePolyPtLinks(p.Pts)):(_.IsHole=p.IsHole,_.FirstLeft=p.FirstLeft,this.m_UsingPolyTree&&this.FixupFirstLefts1(p,_))):(_.Pts=null,_.BottomPt=null,_.Idx=p.Idx,p.IsHole=T.IsHole,T===_&&(p.FirstLeft=_.FirstLeft),_.FirstLeft=p,this.m_UsingPolyTree&&this.FixupFirstLefts3(_,p)))}}},n.Clipper.prototype.UpdateOutPtIdxs=function(r){var l=r.Pts;do l.Idx=r.Idx,l=l.Prev;while(l!==r.Pts)},n.Clipper.prototype.DoSimplePolygons=function(){for(var r=0;r<this.m_PolyOuts.length;){var l=this.m_PolyOuts[r++],u=l.Pts;if(!(u===null||l.IsOpen))do{for(var p=u.Next;p!==l.Pts;){if(n.IntPoint.op_Equality(u.Pt,p.Pt)&&p.Next!==u&&p.Prev!==u){var _=u.Prev,T=p.Prev;u.Prev=T,T.Next=u,p.Prev=_,_.Next=p,l.Pts=u;var C=this.CreateOutRec();C.Pts=p,this.UpdateOutPtIdxs(C),this.Poly2ContainsPoly1(C.Pts,l.Pts)?(C.IsHole=!l.IsHole,C.FirstLeft=l,this.m_UsingPolyTree&&this.FixupFirstLefts2(C,l)):this.Poly2ContainsPoly1(l.Pts,C.Pts)?(C.IsHole=l.IsHole,l.IsHole=!C.IsHole,C.FirstLeft=l.FirstLeft,l.FirstLeft=C,this.m_UsingPolyTree&&this.FixupFirstLefts2(l,C)):(C.IsHole=l.IsHole,C.FirstLeft=l.FirstLeft,this.m_UsingPolyTree&&this.FixupFirstLefts1(l,C)),p=u}p=p.Next}u=u.Next}while(u!==l.Pts)}},n.Clipper.Area=function(r){if(!Array.isArray(r))return 0;var l=r.length;if(l<3)return 0;for(var u=0,p=0,_=l-1;p<l;++p)u+=(r[_].X+r[p].X)*(r[_].Y-r[p].Y),_=p;return-u*.5},n.Clipper.prototype.Area=function(r){var l=r;if(r===null)return 0;var u=0;do u=u+(r.Prev.Pt.X+r.Pt.X)*(r.Prev.Pt.Y-r.Pt.Y),r=r.Next;while(r!==l);return u*.5},n.Clipper.prototype.Area$1=function(r){return this.Area(r.Pts)},n.Clipper.SimplifyPolygon=function(r,l){var u=new Array,p=new n.Clipper(0);return p.StrictlySimple=!0,p.AddPath(r,n.PolyType.ptSubject,!0),p.Execute(n.ClipType.ctUnion,u,l,l),u},n.Clipper.SimplifyPolygons=function(r,l){typeof l>"u"&&(l=n.PolyFillType.pftEvenOdd);var u=new Array,p=new n.Clipper(0);return p.StrictlySimple=!0,p.AddPaths(r,n.PolyType.ptSubject,!0),p.Execute(n.ClipType.ctUnion,u,l,l),u},n.Clipper.DistanceSqrd=function(r,l){var u=r.X-l.X,p=r.Y-l.Y;return u*u+p*p},n.Clipper.DistanceFromLineSqrd=function(r,l,u){var p=l.Y-u.Y,_=u.X-l.X,T=p*l.X+_*l.Y;return T=p*r.X+_*r.Y-T,T*T/(p*p+_*_)},n.Clipper.SlopesNearCollinear=function(r,l,u,p){return Math.abs(r.X-l.X)>Math.abs(r.Y-l.Y)?r.X>l.X==r.X<u.X?n.Clipper.DistanceFromLineSqrd(r,l,u)<p:l.X>r.X==l.X<u.X?n.Clipper.DistanceFromLineSqrd(l,r,u)<p:n.Clipper.DistanceFromLineSqrd(u,r,l)<p:r.Y>l.Y==r.Y<u.Y?n.Clipper.DistanceFromLineSqrd(r,l,u)<p:l.Y>r.Y==l.Y<u.Y?n.Clipper.DistanceFromLineSqrd(l,r,u)<p:n.Clipper.DistanceFromLineSqrd(u,r,l)<p},n.Clipper.PointsAreClose=function(r,l,u){var p=r.X-l.X,_=r.Y-l.Y;return p*p+_*_<=u},n.Clipper.ExcludeOp=function(r){var l=r.Prev;return l.Next=r.Next,r.Next.Prev=l,l.Idx=0,l},n.Clipper.CleanPolygon=function(r,l){typeof l>"u"&&(l=1.415);var u=r.length;if(u===0)return new Array;for(var p=new Array(u),_=0;_<u;++_)p[_]=new n.OutPt;for(var _=0;_<u;++_)p[_].Pt=r[_],p[_].Next=p[(_+1)%u],p[_].Next.Prev=p[_],p[_].Idx=0;for(var T=l*l,C=p[0];C.Idx===0&&C.Next!==C.Prev;)n.Clipper.PointsAreClose(C.Pt,C.Prev.Pt,T)?(C=n.Clipper.ExcludeOp(C),u--):n.Clipper.PointsAreClose(C.Prev.Pt,C.Next.Pt,T)?(n.Clipper.ExcludeOp(C.Next),C=n.Clipper.ExcludeOp(C),u-=2):n.Clipper.SlopesNearCollinear(C.Prev.Pt,C.Pt,C.Next.Pt,T)?(C=n.Clipper.ExcludeOp(C),u--):(C.Idx=1,C=C.Next);u<3&&(u=0);for(var F=new Array(u),_=0;_<u;++_)F[_]=new n.IntPoint1(C.Pt),C=C.Next;return p=null,F},n.Clipper.CleanPolygons=function(r,l){for(var u=new Array(r.length),p=0,_=r.length;p<_;p++)u[p]=n.Clipper.CleanPolygon(r[p],l);return u},n.Clipper.Minkowski=function(r,l,u,p){var _=p?1:0,T=r.length,C=l.length,F=new Array;if(u)for(var O=0;O<C;O++){for(var Z=new Array(T),ft=0,rt=r.length,ut=r[ft];ft<rt;ft++,ut=r[ft])Z[ft]=new n.IntPoint2(l[O].X+ut.X,l[O].Y+ut.Y);F.push(Z)}else for(var O=0;O<C;O++){for(var Z=new Array(T),ft=0,rt=r.length,ut=r[ft];ft<rt;ft++,ut=r[ft])Z[ft]=new n.IntPoint2(l[O].X-ut.X,l[O].Y-ut.Y);F.push(Z)}for(var It=new Array,O=0;O<C-1+_;O++)for(var ft=0;ft<T;ft++){var Yt=new Array;Yt.push(F[O%C][ft%T]),Yt.push(F[(O+1)%C][ft%T]),Yt.push(F[(O+1)%C][(ft+1)%T]),Yt.push(F[O%C][(ft+1)%T]),n.Clipper.Orientation(Yt)||Yt.reverse(),It.push(Yt)}return It},n.Clipper.MinkowskiSum=function(r,l,u){if(l[0]instanceof Array){for(var _=l,C=new n.Paths,T=new n.Clipper,F=0;F<_.length;++F){var O=n.Clipper.Minkowski(r,_[F],!0,u);if(T.AddPaths(O,n.PolyType.ptSubject,!0),u){var p=n.Clipper.TranslatePath(_[F],r[0]);T.AddPath(p,n.PolyType.ptClip,!0)}}return T.Execute(n.ClipType.ctUnion,C,n.PolyFillType.pftNonZero,n.PolyFillType.pftNonZero),C}else{var p=l,_=n.Clipper.Minkowski(r,p,!0,u),T=new n.Clipper;return T.AddPaths(_,n.PolyType.ptSubject,!0),T.Execute(n.ClipType.ctUnion,_,n.PolyFillType.pftNonZero,n.PolyFillType.pftNonZero),_}},n.Clipper.TranslatePath=function(r,l){for(var u=new n.Path,p=0;p<r.length;p++)u.push(new n.IntPoint2(r[p].X+l.X,r[p].Y+l.Y));return u},n.Clipper.MinkowskiDiff=function(r,l){var u=n.Clipper.Minkowski(r,l,!1,!0),p=new n.Clipper;return p.AddPaths(u,n.PolyType.ptSubject,!0),p.Execute(n.ClipType.ctUnion,u,n.PolyFillType.pftNonZero,n.PolyFillType.pftNonZero),u},n.Clipper.PolyTreeToPaths=function(r){var l=new Array;return n.Clipper.AddPolyNodeToPaths(r,n.Clipper.NodeType.ntAny,l),l},n.Clipper.AddPolyNodeToPaths=function(r,l,u){var p=!0;switch(l){case n.Clipper.NodeType.ntOpen:return;case n.Clipper.NodeType.ntClosed:p=!r.IsOpen;break;default:break}r.m_polygon.length>0&&p&&u.push(r.m_polygon);for(var _=0,T=r.Childs(),C=T.length,F=T[_];_<C;_++,F=T[_])n.Clipper.AddPolyNodeToPaths(F,l,u)},n.Clipper.OpenPathsFromPolyTree=function(r){for(var l=new n.Paths,u=0,p=r.ChildCount();u<p;u++)r.Childs()[u].IsOpen&&l.push(r.Childs()[u].m_polygon);return l},n.Clipper.ClosedPathsFromPolyTree=function(r){var l=new n.Paths;return n.Clipper.AddPolyNodeToPaths(r,n.Clipper.NodeType.ntClosed,l),l},Dt(n.Clipper,n.ClipperBase),n.Clipper.NodeType={ntAny:0,ntOpen:1,ntClosed:2},n.ClipperOffset=function(r,l){typeof r>"u"&&(r=2),typeof l>"u"&&(l=n.ClipperOffset.def_arc_tolerance),this.m_destPolys=new n.Paths,this.m_srcPoly=new n.Path,this.m_destPoly=new n.Path,this.m_normals=new Array,this.m_delta=0,this.m_sinA=0,this.m_sin=0,this.m_cos=0,this.m_miterLim=0,this.m_StepsPerRad=0,this.m_lowest=new n.IntPoint0,this.m_polyNodes=new n.PolyNode,this.MiterLimit=r,this.ArcTolerance=l,this.m_lowest.X=-1},n.ClipperOffset.two_pi=6.28318530717959,n.ClipperOffset.def_arc_tolerance=.25,n.ClipperOffset.prototype.Clear=function(){n.Clear(this.m_polyNodes.Childs()),this.m_lowest.X=-1},n.ClipperOffset.Round=n.Clipper.Round,n.ClipperOffset.prototype.AddPath=function(r,l,u){var p=r.length-1;if(!(p<0)){var _=new n.PolyNode;if(_.m_jointype=l,_.m_endtype=u,u===n.EndType.etClosedLine||u===n.EndType.etClosedPolygon)for(;p>0&&n.IntPoint.op_Equality(r[0],r[p]);)p--;_.m_polygon.push(r[0]);for(var T=0,C=0,F=1;F<=p;F++)n.IntPoint.op_Inequality(_.m_polygon[T],r[F])&&(T++,_.m_polygon.push(r[F]),(r[F].Y>_.m_polygon[C].Y||r[F].Y===_.m_polygon[C].Y&&r[F].X<_.m_polygon[C].X)&&(C=T));if(!(u===n.EndType.etClosedPolygon&&T<2)&&(this.m_polyNodes.AddChild(_),u===n.EndType.etClosedPolygon))if(this.m_lowest.X<0)this.m_lowest=new n.IntPoint2(this.m_polyNodes.ChildCount()-1,C);else{var O=this.m_polyNodes.Childs()[this.m_lowest.X].m_polygon[this.m_lowest.Y];(_.m_polygon[C].Y>O.Y||_.m_polygon[C].Y===O.Y&&_.m_polygon[C].X<O.X)&&(this.m_lowest=new n.IntPoint2(this.m_polyNodes.ChildCount()-1,C))}}},n.ClipperOffset.prototype.AddPaths=function(r,l,u){for(var p=0,_=r.length;p<_;p++)this.AddPath(r[p],l,u)},n.ClipperOffset.prototype.FixOrientations=function(){if(this.m_lowest.X>=0&&!n.Clipper.Orientation(this.m_polyNodes.Childs()[this.m_lowest.X].m_polygon))for(var r=0;r<this.m_polyNodes.ChildCount();r++){var l=this.m_polyNodes.Childs()[r];(l.m_endtype===n.EndType.etClosedPolygon||l.m_endtype===n.EndType.etClosedLine&&n.Clipper.Orientation(l.m_polygon))&&l.m_polygon.reverse()}else for(var r=0;r<this.m_polyNodes.ChildCount();r++){var l=this.m_polyNodes.Childs()[r];l.m_endtype===n.EndType.etClosedLine&&!n.Clipper.Orientation(l.m_polygon)&&l.m_polygon.reverse()}},n.ClipperOffset.GetUnitNormal=function(r,l){var u=l.X-r.X,p=l.Y-r.Y;if(u===0&&p===0)return new n.DoublePoint2(0,0);var _=1/Math.sqrt(u*u+p*p);return u*=_,p*=_,new n.DoublePoint2(p,-u)},n.ClipperOffset.prototype.DoOffset=function(r){if(this.m_destPolys=new Array,this.m_delta=r,n.ClipperBase.near_zero(r)){for(var l=0;l<this.m_polyNodes.ChildCount();l++){var u=this.m_polyNodes.Childs()[l];u.m_endtype===n.EndType.etClosedPolygon&&this.m_destPolys.push(u.m_polygon)}return}this.MiterLimit>2?this.m_miterLim=2/(this.MiterLimit*this.MiterLimit):this.m_miterLim=.5;var p;this.ArcTolerance<=0?p=n.ClipperOffset.def_arc_tolerance:this.ArcTolerance>Math.abs(r)*n.ClipperOffset.def_arc_tolerance?p=Math.abs(r)*n.ClipperOffset.def_arc_tolerance:p=this.ArcTolerance;var _=3.14159265358979/Math.acos(1-p/Math.abs(r));this.m_sin=Math.sin(n.ClipperOffset.two_pi/_),this.m_cos=Math.cos(n.ClipperOffset.two_pi/_),this.m_StepsPerRad=_/n.ClipperOffset.two_pi,r<0&&(this.m_sin=-this.m_sin);for(var l=0;l<this.m_polyNodes.ChildCount();l++){var u=this.m_polyNodes.Childs()[l];this.m_srcPoly=u.m_polygon;var T=this.m_srcPoly.length;if(!(T===0||r<=0&&(T<3||u.m_endtype!==n.EndType.etClosedPolygon))){if(this.m_destPoly=new Array,T===1){if(u.m_jointype===n.JoinType.jtRound)for(var C=1,F=0,O=1;O<=_;O++){this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[0].X+C*r),n.ClipperOffset.Round(this.m_srcPoly[0].Y+F*r)));var Z=C;C=C*this.m_cos-this.m_sin*F,F=Z*this.m_sin+F*this.m_cos}else for(var C=-1,F=-1,O=0;O<4;++O)this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[0].X+C*r),n.ClipperOffset.Round(this.m_srcPoly[0].Y+F*r))),C<0?C=1:F<0?F=1:C=-1;this.m_destPolys.push(this.m_destPoly);continue}this.m_normals.length=0;for(var O=0;O<T-1;O++)this.m_normals.push(n.ClipperOffset.GetUnitNormal(this.m_srcPoly[O],this.m_srcPoly[O+1]));if(u.m_endtype===n.EndType.etClosedLine||u.m_endtype===n.EndType.etClosedPolygon?this.m_normals.push(n.ClipperOffset.GetUnitNormal(this.m_srcPoly[T-1],this.m_srcPoly[0])):this.m_normals.push(new n.DoublePoint1(this.m_normals[T-2])),u.m_endtype===n.EndType.etClosedPolygon){for(var ft=T-1,O=0;O<T;O++)ft=this.OffsetPoint(O,ft,u.m_jointype);this.m_destPolys.push(this.m_destPoly)}else if(u.m_endtype===n.EndType.etClosedLine){for(var ft=T-1,O=0;O<T;O++)ft=this.OffsetPoint(O,ft,u.m_jointype);this.m_destPolys.push(this.m_destPoly),this.m_destPoly=new Array;for(var rt=this.m_normals[T-1],O=T-1;O>0;O--)this.m_normals[O]=new n.DoublePoint2(-this.m_normals[O-1].X,-this.m_normals[O-1].Y);this.m_normals[0]=new n.DoublePoint2(-rt.X,-rt.Y),ft=0;for(var O=T-1;O>=0;O--)ft=this.OffsetPoint(O,ft,u.m_jointype);this.m_destPolys.push(this.m_destPoly)}else{for(var ft=0,O=1;O<T-1;++O)ft=this.OffsetPoint(O,ft,u.m_jointype);var ut;if(u.m_endtype===n.EndType.etOpenButt){var O=T-1;ut=new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[O].X+this.m_normals[O].X*r),n.ClipperOffset.Round(this.m_srcPoly[O].Y+this.m_normals[O].Y*r)),this.m_destPoly.push(ut),ut=new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[O].X-this.m_normals[O].X*r),n.ClipperOffset.Round(this.m_srcPoly[O].Y-this.m_normals[O].Y*r)),this.m_destPoly.push(ut)}else{var O=T-1;ft=T-2,this.m_sinA=0,this.m_normals[O]=new n.DoublePoint2(-this.m_normals[O].X,-this.m_normals[O].Y),u.m_endtype===n.EndType.etOpenSquare?this.DoSquare(O,ft):this.DoRound(O,ft)}for(var O=T-1;O>0;O--)this.m_normals[O]=new n.DoublePoint2(-this.m_normals[O-1].X,-this.m_normals[O-1].Y);this.m_normals[0]=new n.DoublePoint2(-this.m_normals[1].X,-this.m_normals[1].Y),ft=T-1;for(var O=ft-1;O>0;--O)ft=this.OffsetPoint(O,ft,u.m_jointype);u.m_endtype===n.EndType.etOpenButt?(ut=new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[0].X-this.m_normals[0].X*r),n.ClipperOffset.Round(this.m_srcPoly[0].Y-this.m_normals[0].Y*r)),this.m_destPoly.push(ut),ut=new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[0].X+this.m_normals[0].X*r),n.ClipperOffset.Round(this.m_srcPoly[0].Y+this.m_normals[0].Y*r)),this.m_destPoly.push(ut)):(ft=1,this.m_sinA=0,u.m_endtype===n.EndType.etOpenSquare?this.DoSquare(0,1):this.DoRound(0,1)),this.m_destPolys.push(this.m_destPoly)}}}},n.ClipperOffset.prototype.Execute=function(){var r=arguments,l=r[0]instanceof n.PolyTree;if(l){var u=r[0],p=r[1];u.Clear(),this.FixOrientations(),this.DoOffset(p);var _=new n.Clipper(0);if(_.AddPaths(this.m_destPolys,n.PolyType.ptSubject,!0),p>0)_.Execute(n.ClipType.ctUnion,u,n.PolyFillType.pftPositive,n.PolyFillType.pftPositive);else{var T=n.Clipper.GetBounds(this.m_destPolys),C=new n.Path;if(C.push(new n.IntPoint2(T.left-10,T.bottom+10)),C.push(new n.IntPoint2(T.right+10,T.bottom+10)),C.push(new n.IntPoint2(T.right+10,T.top-10)),C.push(new n.IntPoint2(T.left-10,T.top-10)),_.AddPath(C,n.PolyType.ptSubject,!0),_.ReverseSolution=!0,_.Execute(n.ClipType.ctUnion,u,n.PolyFillType.pftNegative,n.PolyFillType.pftNegative),u.ChildCount()===1&&u.Childs()[0].ChildCount()>0){var F=u.Childs()[0];u.Childs()[0]=F.Childs()[0],u.Childs()[0].m_Parent=u;for(var O=1;O<F.ChildCount();O++)u.AddChild(F.Childs()[O])}else u.Clear()}}else{var u=r[0],p=r[1];n.Clear(u),this.FixOrientations(),this.DoOffset(p);var _=new n.Clipper(0);if(_.AddPaths(this.m_destPolys,n.PolyType.ptSubject,!0),p>0)_.Execute(n.ClipType.ctUnion,u,n.PolyFillType.pftPositive,n.PolyFillType.pftPositive);else{var T=n.Clipper.GetBounds(this.m_destPolys),C=new n.Path;C.push(new n.IntPoint2(T.left-10,T.bottom+10)),C.push(new n.IntPoint2(T.right+10,T.bottom+10)),C.push(new n.IntPoint2(T.right+10,T.top-10)),C.push(new n.IntPoint2(T.left-10,T.top-10)),_.AddPath(C,n.PolyType.ptSubject,!0),_.ReverseSolution=!0,_.Execute(n.ClipType.ctUnion,u,n.PolyFillType.pftNegative,n.PolyFillType.pftNegative),u.length>0&&u.splice(0,1)}}},n.ClipperOffset.prototype.OffsetPoint=function(r,l,u){if(this.m_sinA=this.m_normals[l].X*this.m_normals[r].Y-this.m_normals[r].X*this.m_normals[l].Y,Math.abs(this.m_sinA*this.m_delta)<1){var p=this.m_normals[l].X*this.m_normals[r].X+this.m_normals[r].Y*this.m_normals[l].Y;if(p>0)return this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[r].X+this.m_normals[l].X*this.m_delta),n.ClipperOffset.Round(this.m_srcPoly[r].Y+this.m_normals[l].Y*this.m_delta))),l}else this.m_sinA>1?this.m_sinA=1:this.m_sinA<-1&&(this.m_sinA=-1);if(this.m_sinA*this.m_delta<0)this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[r].X+this.m_normals[l].X*this.m_delta),n.ClipperOffset.Round(this.m_srcPoly[r].Y+this.m_normals[l].Y*this.m_delta))),this.m_destPoly.push(new n.IntPoint1(this.m_srcPoly[r])),this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[r].X+this.m_normals[r].X*this.m_delta),n.ClipperOffset.Round(this.m_srcPoly[r].Y+this.m_normals[r].Y*this.m_delta)));else switch(u){case n.JoinType.jtMiter:{var _=1+(this.m_normals[r].X*this.m_normals[l].X+this.m_normals[r].Y*this.m_normals[l].Y);_>=this.m_miterLim?this.DoMiter(r,l,_):this.DoSquare(r,l);break}case n.JoinType.jtSquare:this.DoSquare(r,l);break;case n.JoinType.jtRound:this.DoRound(r,l);break}return l=r,l},n.ClipperOffset.prototype.DoSquare=function(r,l){var u=Math.tan(Math.atan2(this.m_sinA,this.m_normals[l].X*this.m_normals[r].X+this.m_normals[l].Y*this.m_normals[r].Y)/4);this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[r].X+this.m_delta*(this.m_normals[l].X-this.m_normals[l].Y*u)),n.ClipperOffset.Round(this.m_srcPoly[r].Y+this.m_delta*(this.m_normals[l].Y+this.m_normals[l].X*u)))),this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[r].X+this.m_delta*(this.m_normals[r].X+this.m_normals[r].Y*u)),n.ClipperOffset.Round(this.m_srcPoly[r].Y+this.m_delta*(this.m_normals[r].Y-this.m_normals[r].X*u))))},n.ClipperOffset.prototype.DoMiter=function(r,l,u){var p=this.m_delta/u;this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[r].X+(this.m_normals[l].X+this.m_normals[r].X)*p),n.ClipperOffset.Round(this.m_srcPoly[r].Y+(this.m_normals[l].Y+this.m_normals[r].Y)*p)))},n.ClipperOffset.prototype.DoRound=function(r,l){for(var u=Math.atan2(this.m_sinA,this.m_normals[l].X*this.m_normals[r].X+this.m_normals[l].Y*this.m_normals[r].Y),p=Math.max(n.Cast_Int32(n.ClipperOffset.Round(this.m_StepsPerRad*Math.abs(u))),1),_=this.m_normals[l].X,T=this.m_normals[l].Y,C,F=0;F<p;++F)this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[r].X+_*this.m_delta),n.ClipperOffset.Round(this.m_srcPoly[r].Y+T*this.m_delta))),C=_,_=_*this.m_cos-this.m_sin*T,T=C*this.m_sin+T*this.m_cos;this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[r].X+this.m_normals[r].X*this.m_delta),n.ClipperOffset.Round(this.m_srcPoly[r].Y+this.m_normals[r].Y*this.m_delta)))},n.Error=function(r){try{throw new Error(r)}catch(l){alert(l.message)}},n.JS={},n.JS.AreaOfPolygon=function(r,l){return l||(l=1),n.Clipper.Area(r)/(l*l)},n.JS.AreaOfPolygons=function(r,l){l||(l=1);for(var u=0,p=0;p<r.length;p++)u+=n.Clipper.Area(r[p]);return u/(l*l)},n.JS.BoundsOfPath=function(r,l){return n.JS.BoundsOfPaths([r],l)},n.JS.BoundsOfPaths=function(r,l){l||(l=1);var u=n.Clipper.GetBounds(r);return u.left/=l,u.bottom/=l,u.right/=l,u.top/=l,u},n.JS.Clean=function(p,l){if(!(p instanceof Array))return[];var u=p[0]instanceof Array,p=n.JS.Clone(p);if(typeof l!="number"||l===null)return n.Error("Delta is not a number in Clean()."),p;if(p.length===0||p.length===1&&p[0].length===0||l<0)return p;u||(p=[p]);for(var _=p.length,T,C,F,O,Z,ft,rt,ut=[],It=0;It<_;It++)if(C=p[It],T=C.length,T!==0){if(T<3){F=C,ut.push(F);continue}for(F=C,O=l*l,Z=C[0],ft=1,rt=1;rt<T;rt++)(C[rt].X-Z.X)*(C[rt].X-Z.X)+(C[rt].Y-Z.Y)*(C[rt].Y-Z.Y)<=O||(F[ft]=C[rt],Z=C[rt],ft++);Z=C[ft-1],(C[0].X-Z.X)*(C[0].X-Z.X)+(C[0].Y-Z.Y)*(C[0].Y-Z.Y)<=O&&ft--,ft<T&&F.splice(ft,T-ft),F.length&&ut.push(F)}return!u&&ut.length?ut=ut[0]:!u&&ut.length===0?ut=[]:u&&ut.length===0&&(ut=[[]]),ut},n.JS.Clone=function(r){if(!(r instanceof Array))return[];if(r.length===0)return[];if(r.length===1&&r[0].length===0)return[[]];var l=r[0]instanceof Array;l||(r=[r]);var u=r.length,p,_,T,C,F=new Array(u);for(_=0;_<u;_++){for(p=r[_].length,C=new Array(p),T=0;T<p;T++)C[T]={X:r[_][T].X,Y:r[_][T].Y};F[_]=C}return l||(F=F[0]),F},n.JS.Lighten=function(r,l){if(!(r instanceof Array))return[];if(typeof l!="number"||l===null)return n.Error("Tolerance is not a number in Lighten()."),n.JS.Clone(r);if(r.length===0||r.length===1&&r[0].length===0||l<0)return n.JS.Clone(r);var u=r[0]instanceof Array;u||(r=[r]);var p,_,T,C,F,O,Z,ft,rt,ut,It,Yt,Ft,$t,be,Mn,bs,Kp=r.length,$p=l*l,Ts=[];for(p=0;p<Kp;p++)if(T=r[p],O=T.length,O!==0){for(C=0;C<1e6;C++){for(F=[],O=T.length,T[O-1].X!==T[0].X||T[O-1].Y!==T[0].Y?(Yt=1,T.push({X:T[0].X,Y:T[0].Y}),O=T.length):Yt=0,It=[],_=0;_<O-2;_++)Z=T[_],rt=T[_+1],ft=T[_+2],Mn=Z.X,bs=Z.Y,Ft=ft.X-Mn,$t=ft.Y-bs,(Ft!==0||$t!==0)&&(be=((rt.X-Mn)*Ft+(rt.Y-bs)*$t)/(Ft*Ft+$t*$t),be>1?(Mn=ft.X,bs=ft.Y):be>0&&(Mn+=Ft*be,bs+=$t*be)),Ft=rt.X-Mn,$t=rt.Y-bs,ut=Ft*Ft+$t*$t,ut<=$p&&(It[_+1]=1,_++);for(F.push({X:T[0].X,Y:T[0].Y}),_=1;_<O-1;_++)It[_]||F.push({X:T[_].X,Y:T[_].Y});if(F.push({X:T[O-1].X,Y:T[O-1].Y}),Yt&&T.pop(),It.length)T=F;else break}O=F.length,F[O-1].X===F[0].X&&F[O-1].Y===F[0].Y&&F.pop(),F.length>2&&Ts.push(F)}return u||(Ts=Ts[0]),typeof Ts>"u"&&(Ts=[]),Ts},n.JS.PerimeterOfPath=function(r,l,u){if(typeof r>"u")return 0;var p=Math.sqrt,_=0,T,C,F=0,O=0,Z=0,ft=0,rt=r.length;if(rt<2)return 0;for(l&&(r[rt]=r[0],rt++);--rt;)T=r[rt],F=T.X,O=T.Y,C=r[rt-1],Z=C.X,ft=C.Y,_+=p((F-Z)*(F-Z)+(O-ft)*(O-ft));return l&&r.pop(),_/u},n.JS.PerimeterOfPaths=function(r,l,u){u||(u=1);for(var p=0,_=0;_<r.length;_++)p+=n.JS.PerimeterOfPath(r[_],l,u);return p},n.JS.ScaleDownPath=function(r,l){var u,p;for(l||(l=1),u=r.length;u--;)p=r[u],p.X=p.X/l,p.Y=p.Y/l},n.JS.ScaleDownPaths=function(r,l){var u,p,_;for(l||(l=1),u=r.length;u--;)for(p=r[u].length;p--;)_=r[u][p],_.X=_.X/l,_.Y=_.Y/l},n.JS.ScaleUpPath=function(r,l){var u,p,_=Math.round;for(l||(l=1),u=r.length;u--;)p=r[u],p.X=_(p.X*l),p.Y=_(p.Y*l)},n.JS.ScaleUpPaths=function(r,l){var u,p,_,T=Math.round;for(l||(l=1),u=r.length;u--;)for(p=r[u].length;p--;)_=r[u][p],_.X=T(_.X*l),_.Y=T(_.Y*l)},n.ExPolygons=function(){return[]},n.ExPolygon=function(){this.outer=null,this.holes=null},n.JS.AddOuterPolyNodeToExPolygons=function(r,l){var u=new n.ExPolygon;u.outer=r.Contour();var p=r.Childs(),_=p.length;u.holes=new Array(_);var T,C,F,O,Z,ft;for(F=0;F<_;F++)for(T=p[F],u.holes[F]=T.Contour(),O=0,Z=T.Childs(),ft=Z.length;O<ft;O++)C=Z[O],n.JS.AddOuterPolyNodeToExPolygons(C,l);l.push(u)},n.JS.ExPolygonsToPaths=function(r){var l,u,p,_,T=new n.Paths;for(l=0,p=r.length;l<p;l++)for(T.push(r[l].outer),u=0,_=r[l].holes.length;u<_;u++)T.push(r[l].holes[u]);return T},n.JS.PolyTreeToExPolygons=function(r){var l=new n.ExPolygons,u,p,_,T;for(p=0,_=r.Childs(),T=_.length;p<T;p++)u=_[p],n.JS.AddOuterPolyNodeToExPolygons(u,l);return l}})()});function Tv(n,t){let e=new Map,i=(s,o)=>s*100003+o;return n.forEach((s,o)=>{let a=i(Math.floor(s[0]/t),Math.floor(s[1]/t));e.has(a)||e.set(a,[]),e.get(a).push(o)}),(s,o,a,c)=>{let h=[];for(let f=Math.floor(Math.min(s,a)/t);f<=Math.floor(Math.max(s,a)/t);f++)for(let d=Math.floor(Math.min(o,c)/t);d<=Math.floor(Math.max(o,c)/t);d++){let m=e.get(i(f,d));m&&h.push(...m)}return h}}function Oh(n,t,e,i){let s=t[0]-n[0],o=t[1]-n[1],a=s*s+o*o;if(!a)return[];let c=[];for(let f of i(n[0],n[1],t[0],t[1])){let d=e[f],m=((d[0]-n[0])*s+(d[1]-n[1])*o)/a;if(m<=1e-9||m>=1-1e-9)continue;let g=(d[0]-n[0])*o-(d[1]-n[1])*s;Math.abs(g)/Math.sqrt(a)>1e-6||c.push([m,d])}c.sort((f,d)=>f[0]-d[0]);let h=[];for(let[,f]of c){let d=h[h.length-1];(!d||d[0]!==f[0]||d[1]!==f[1])&&h.push(f)}return h}function Ev(n,t){let e=[n,...t].flat(),i=qr.triangulateShape(n.map(([a,c])=>new Ht(a,c)),t.map(a=>a.map(([c,h])=>new Ht(c,h)))),s=Tv(e,2),o=[];for(let[a,c,h]of i){let f=e[a],d=e[c],m=e[h],g=(d[0]-f[0])*(m[1]-f[1])-(d[1]-f[1])*(m[0]-f[0]);g!==0&&(g<0&&([d,m]=[m,d]),o.push([f,...Oh(f,d,e,s),d,...Oh(d,m,e,s),m,...Oh(m,f,e,s)]))}return o}function xs(n,t){return t===n.y0?n.x0:t===n.y1?n.x1:n.x0+(n.x1-n.x0)*(t-n.y0)/(n.y1-n.y0)}function Av(n){let t=[],e=new Set;for(let c of n)for(let h=0;h<c.length;h++){let f=c[h],d=c[(h+1)%c.length];if(e.add(f[1]),f[1]===d[1])continue;let[m,g]=f[1]<d[1]?[f,d]:[d,f];t.push({x0:m[0],y0:m[1],x1:g[0],y1:g[1]})}let i=[...e].sort((c,h)=>c-h),s=new Map(i.map(c=>[c,new Set]));for(let c of n)for(let h of c)s.get(h[1]).add(h[0]);let o=new Map(i.map((c,h)=>[c,h]));for(let c of t)for(let h=o.get(c.y0)+1;h<o.get(c.y1);h++)s.get(i[h]).add(xs(c,i[h]));let a=new Map([...s].map(([c,h])=>[c,[...h].sort((f,d)=>f-d)]));return{arestas:t,niveis:i,quebras:a,indice:o}}function Fh(n,t,e){let i=[],s=Math.min(t,e),o=Math.max(t,e);for(let a of n)a>s&&a<o&&i.push(a);return t<=e?i:i.reverse()}function wv(n){let{arestas:t,niveis:e,quebras:i}=n,s=[],o=t.slice().sort((h,f)=>h.y0-f.y0),a=0,c=[];for(let h=0;h<e.length-1;h++){let f=e[h],d=e[h+1],m=(f+d)/2;for(;a<o.length&&o[a].y0<=f;)c.push(o[a++]);c=c.filter(x=>x.y1>f);let g=c.filter(x=>x.y0<=f&&x.y1>=d).map(x=>({e:x,x:xs(x,m)})).sort((x,M)=>x.x-M.x);for(let x=0;x+1<g.length;x+=2){let M=g[x].e,S=g[x+1].e,y=xs(M,f),v=xs(S,f),w=xs(M,d),P=xs(S,d);if(y===v&&w===P)continue;let E=[[y,f]];for(let L of Fh(i.get(f),y,v))E.push([L,f]);v!==y&&E.push([v,f]),E.push([P,d]);for(let L of Fh(i.get(d),P,w))E.push([L,d]);w!==P&&E.push([w,d]),s.push(E)}}return s}function rp(n,t,e,i,s){for(let o of n)for(let a=0;a<o.length;a++){let c=o[a],h=o[(a+1)%o.length],f=[c,h];if(s)if(c[1]===h[1])f=[c,...Fh(s.quebras.get(c[1]),c[0],h[0]).map(d=>[d,c[1]]),h];else{let d=c[1]<h[1]?{x0:c[0],y0:c[1],x1:h[0],y1:h[1]}:{x0:h[0],y0:h[1],x1:c[0],y1:c[1]},m=s.indice.get(d.y0),g=s.indice.get(d.y1),x=[];for(let M=m+1;M<g;M++)x.push([xs(d,s.niveis[M]),s.niveis[M]]);c[1]>h[1]&&x.reverse(),f=[c,...x,h]}for(let d=0;d+1<f.length;d++){let m=f[d],g=f[d+1];i([m[0],m[1],t],[g[0],g[1],t],[g[0],g[1],e]),i([m[0],m[1],t],[g[0],g[1],e],[m[0],m[1],e])}}}function op(n,t,e,i){for(let s of n){if(s.length===3){let[c,h,f]=s;i([c[0],c[1],e],[h[0],h[1],e],[f[0],f[1],e]),i([c[0],c[1],t],[f[0],f[1],t],[h[0],h[1],t]);continue}let o=0,a=0;for(let c of s)o+=c[0],a+=c[1];o/=s.length,a/=s.length;for(let c=0;c<s.length;c++){let h=s[c],f=s[(c+1)%s.length];h[0]===f[0]&&h[1]===f[1]||(i([o,a,e],[h[0],h[1],e],[f[0],f[1],e]),i([o,a,t],[f[0],f[1],t],[h[0],h[1],t]))}}}function Cv(n){let t=new Map,e=i=>n[i]+","+n[i+1]+","+n[i+2];for(let i=0;i<n.length;i+=9){let s=e(i),o=e(i+3),a=e(i+6);for(let c of[s+">"+o,o+">"+a,a+">"+s])t.set(c,(t.get(c)||0)+1)}for(let[i,s]of t){if(s!==1)return!1;let[o,a]=i.split(">");if(t.get(a+">"+o)!==1)return!1}return!0}function ap(n,t,e,i=null){let s=[];for(let o of n){let a=o.contorno;if(a.length<3)continue;sp(a)<0&&(a=a.slice().reverse());let c=o.buracos.filter(g=>g.length>=3).map(g=>sp(g)>0?g.slice().reverse():g),h=[a,...c],f=[],d=(g,x,M)=>f.push(g[0],g[1],g[2],x[0],x[1],x[2],M[0],M[1],M[2]),m=!1;try{op(Ev(a,c),t,e,d),rp(h,t,e,d,null),m=Cv(f)}catch{m=!1}if(!m){f=[];let g=Av(h);op(wv(g),t,e,d),rp(h,t,e,d,g)}for(let g=0;g<f.length;g++)s.push(f[g])}if(i){let o=Math.cos(i.ang),a=Math.sin(i.ang);for(let c=0;c<s.length;c+=3){let h=s[c],f=s[c+1];s[c]=h*o-f*a+i.mx,s[c+1]=h*a+f*o+i.my}}return new Float32Array(s)}var sp,lp=dn(()=>{_s();sp=n=>{let t=0;for(let e=0,i=n.length;e<i;e++){let[s,o]=n[e],[a,c]=n[(e+1)%i];t+=s*c-a*o}return t/2}});function up(n,t,e,i=.5){let s=t+2,o=e+2,a=(y,v)=>y<1||v<1||y>t||v>e?0:n[(v-1)*t+(y-1)],c=(y,v)=>a(y,v)>=i,h=new Map,f=new Map,d=(y,v)=>(v*s+y)*2,m=(y,v)=>(v*s+y)*2+1,g=(y,v,w,P,E)=>{if(h.has(y))return;let L=a(v,w),N=a(P,E),b=Math.abs(N-L)<1e-9?.5:Math.min(1,Math.max(0,(i-L)/(N-L))),R=v+(P-v)*b-1,X=w+(E-w)*b-1;h.set(y,[R,e-1-X])},x=(y,v)=>{(f.get(y)||f.set(y,[]).get(y)).push(v),(f.get(v)||f.set(v,[]).get(v)).push(y)};for(let y=0;y<o-1;y++)for(let v=0;v<s-1;v++){let w=c(v,y),P=c(v+1,y),E=c(v+1,y+1),L=c(v,y+1),N=(w?8:0)|(P?4:0)|(E?2:0)|(L?1:0);if(N===0||N===15)continue;let b=d(v,y),R=d(v,y+1),X=m(v,y),z=m(v+1,y);g(b,v,y,v+1,y),g(R,v,y+1,v+1,y+1),g(X,v,y,v,y+1),g(z,v+1,y,v+1,y+1);let V=(a(v,y)+a(v+1,y)+a(v+1,y+1)+a(v,y+1))/4>=i;switch(N){case 1:case 14:x(X,R);break;case 2:case 13:x(R,z);break;case 3:case 12:x(X,z);break;case 4:case 11:x(b,z);break;case 6:case 9:x(b,R);break;case 7:case 8:x(X,b);break;case 5:V?(x(X,b),x(R,z)):(x(b,z),x(X,R));break;case 10:V?(x(b,z),x(X,R)):(x(X,b),x(R,z));break}}let M=[],S=new Set;for(let y of f.keys()){if(S.has(y))continue;let v=[],w=null,P=y;for(;P!=null&&!S.has(P);){S.add(P),v.push(h.get(P));let[E,L]=f.get(P),N=E!==w?E:L;w=P,P=N}v.length>=3&&M.push(v)}return M}function Fl(n,t,e=[],i=Re.PolyFillType.pftNonZero,s=!1){let o=new Re.Clipper;o.AddPaths(t,Re.PolyType.ptSubject,!0),e.length&&o.AddPaths(e,Re.PolyType.ptClip,!0);let a=s?new Re.PolyTree:new Re.Paths;return o.Execute(n,a,i,i),a}function Je(n,t,e=Re.JoinType.jtRound){if(!t||!n.length)return n;let i=new Re.ClipperOffset(2,.02*xe);i.AddPaths(n,e,Re.EndType.etClosedPolygon);let s=new Re.Paths;return i.Execute(s,t*xe),s}function Dl(n,t,e,i=72){let s=[];for(let o=0;o<i;o++){let a=o/i*Math.PI*2;s.push({X:Math.round((n+e*Math.cos(a))*xe),Y:Math.round((t+e*Math.sin(a))*xe)})}return s}function Ol(n){let t=1/0,e=1/0,i=-1/0,s=-1/0;for(let o of n)for(let a of o)t=Math.min(t,a.X/xe),i=Math.max(i,a.X/xe),e=Math.min(e,a.Y/xe),s=Math.max(s,a.Y/xe);return{x0:t,y0:e,x1:i,y1:s}}function cp(n){return n.map(t=>t.map(e=>({X:-e.X,Y:e.Y})).reverse())}function Pv(n){if(!n.length)return[];let t=Fl(Re.ClipType.ctUnion,n,[],Re.PolyFillType.pftNonZero,!0),e=[],i=o=>o.map(a=>[a.X/xe,a.Y/xe]),s=o=>{for(let a of o.Childs()){e.push({contorno:i(a.Contour()),buracos:a.Childs().map(c=>i(c.Contour()))});for(let c of a.Childs())s(c)}};return s(t),e}function Iv(n,t){let e=-1/0;for(let i of n)for(let s=0;s<i.length;s++){let o=i[s],a=i[(s+1)%i.length],c=o.X/xe,h=a.X/xe;if(c<=t&&h>=t||h<=t&&c>=t){let f=h===c?0:(t-c)/(h-c),d=(o.Y+(a.Y-o.Y)*f)/xe;d>e&&(e=d)}}return e}function Uh(n,t,e,i,s,o,a=72){let c=[],h=(M,S,y)=>c.push(...M,...S,...y),f=(M,S)=>Array.from({length:a},(y,v)=>{let w=v/a*Math.PI*2;return[n+M*Math.cos(w),t+M*Math.sin(w),S]}),d=f(e,s),m=f(i,o),g=[n,t,s],x=[n,t,o];for(let M=0;M<a;M++){let S=(M+1)%a;h(d[M],d[S],m[S]),h(d[M],m[S],m[M]),h(x,m[M],m[S]),h(g,d[S],d[M])}return new Float32Array(c)}function Bh(n,t,e,i=0){let{L:s,A:o,w:a,h:c}=n,h=new Float32Array(a*c);for(let m=0;m<h.length;m++)h[m]=o[m]>.5&&s[m]<e?1:0;let f=2+Math.round(i),d=Wi(fp(up(go(h,a,c,1,f),a,c,.5),t),Re.PolyFillType.pftEvenOdd);if(d=Wi(d.filter(dr).filter(m=>_o(m)>1)),!d.length)throw new Error('N\xE3o achei o desenho: mude o "Ponto de corte" ou use uma imagem com fundo branco.');if(i>0){let m=i*.3;if(d=Je(Je(d,m),-m),d=Je(Je(d,-m*.6),m*.6),d=Wi(d.filter(dr).filter(g=>_o(g)>1)),!d.length)throw new Error('A suavidade apagou o desenho: diminua a "Suavidade do contorno".')}return d}function kh(n,t,e,i){let{L:s,A:o,w:a,h:c}=n,h=new Float32Array(a*c);for(let d=0;d<h.length;d++)h[d]=o[d]>.5&&s[d]<e?1:0;let f=Wi(fp(up(go(h,a,c,1,1),a,c,.5),t),Re.PolyFillType.pftEvenOdd);return Je(f,i)}function pp(n,t,e){let i=Bh(n,t,e.limiarFundo),s=Xi(Je(i,e.borda),2),o=null;if(e.furo!=="nenhum"){let{x0:f,x1:d}=Ol(s),m=e.furo==="esquerda"?.22:e.furo==="direita"?.78:.5,g=f+(d-f)*m,x=e.diametroFuro/2,M=x+e.paredeFuro,S=Iv(s,g)+x+.6;s=Wi([...s,Dl(g,S,M)]),o=[Dl(g,S,x)],s=ys(s,o)}let a=[];e.alturaDesenho>0&&(a=Nl(kh(n,t,e.limiarLinhas,e.engrossar),Je(s,-.05)),o&&(a=ys(a,Je(o,.6))),a=Xi(a,.2));let c=[{nome:"Base",cor:"base",posicoes:On(s,0,e.espessura)}];a.length&&c.push({nome:"Desenho",cor:"desenho",posicoes:On(a,e.espessura,e.espessura+e.alturaDesenho)});let h=[];return dp(s)>1&&h.push('O desenho tem partes soltas: aumente a "Borda ao redor" para juntar tudo numa pe\xE7a s\xF3.'),{objetos:[{nome:"Chaveiro",partes:c}],avisos:h}}function mp(n,t,e){let i=Bh(n,t,e.limiarFundo,e.suavidade||0),s=e.altura,o=e.espAba,a=Math.max(o+1,s-e.alturaLamina),c=Xi(ys(Je(i,e.parede+e.aba),i),.5),h=Xi(ys(Je(i,e.parede),i),.2),f=Xi(ys(Je(i,e.lamina),i),.1),d=[{nome:"Aba",cor:"base",posicoes:On(c,0,o)},{nome:"Parede",cor:"base",posicoes:On(h,o,a)},{nome:"L\xE2mina",cor:"base",posicoes:On(f,a,s)}],m=[];if(e.detalhes){let x=Je(i,.01),M=s-e.massa+e.profMarca,S=kh(n,t,e.limiarLinhas,e.engrossar),y=0;for(let N of i)for(let b=0;b<N.length;b++){let R=N[b],X=N[(b+1)%N.length];y+=Math.hypot(X.X-R.X,X.Y-R.Y)/xe}let v=ys(i,Je(i,-4)),w=Nl(S,v).reduce((N,b)=>N+(dr(b)?_o(b):-_o(b)),0),P=y>0?Math.min(4,w/y):0,E=Math.max(e.afastarMarcas,P+.8),L=Nl(S,Je(i,-E));L=Xi(L,.3),d.push({nome:"Tampa",cor:"base",posicoes:On(x,0,o)}),L.length&&M>o+.4?d.push({nome:"Marcas",cor:"desenho",posicoes:On(L,o,M)}):L.length||m.push("N\xE3o achei linhas escuras dentro do desenho para marcar a massa.")}dp(Je(i,e.parede+e.aba))>1&&m.push("O desenho tem partes soltas: cada uma vira um cortador separado.");let g=Ol(i);return{objetos:[{nome:"Cortador",partes:d}],avisos:m,biscoito:[g.x1-g.x0,g.y1-g.y0]}}function gp(n,t,e){let i=cp(Bh(n,t,e.limiarFundo)),s=e.relevoTipo==="inteiro"?i:cp(kh(n,t,e.limiarLinhas,e.engrossar));if(s=Xi(s,.2),!s.length)throw new Error('N\xE3o achei linhas escuras no desenho. Troque "O que fica em relevo" para "Desenho inteiro".');let o,a=Ol(s),c=(a.x0+a.x1)/2,h=(a.y0+a.y1)/2;if(e.formatoBase==="retangulo"){let x=e.margem,M=Math.min(4,x+2),S=[[{X:(a.x0-x+M)*xe,Y:(a.y0-x+M)*xe},{X:(a.x1+x-M)*xe,Y:(a.y0-x+M)*xe},{X:(a.x1+x-M)*xe,Y:(a.y1+x-M)*xe},{X:(a.x0-x+M)*xe,Y:(a.y1+x-M)*xe}].map(y=>({X:Math.round(y.X),Y:Math.round(y.Y)}))];o=Je(S,M)}else if(e.formatoBase==="circulo"){let x=0;for(let M of s)for(let S of M)x=Math.max(x,Math.hypot(S.X/xe-c,S.Y/xe-h));o=[Dl(c,h,x+e.margem,120)]}else o=Xi(Je(Wi([...i,...s]),e.margem),2),o=Wi(o.filter(dr));s=Nl(s,o);let f=[],d=[],m=e.diametroCabo*.22,g=Math.min(e.espBase-1.2,4);if(e.cabo==="separado"){let x=[Dl(c,h,m+e.folga)],M=[{nome:"Base (com encaixe)",cor:"base",posicoes:On(ys(o,x),0,g)},{nome:"Base",cor:"base",posicoes:On(o,g,e.espBase)},{nome:"Relevo",cor:"desenho",posicoes:On(s,e.espBase,e.espBase+e.alturaRelevo)}];f.push({nome:"Carimbo",partes:M});let S=Ol(o),y=e.diametroCabo/2,v=y*.75,w=S.x1+y+10,P=h,E=Uh(w,P,y,v,0,e.alturaCabo),L=Uh(w,P,m,m,e.alturaCabo,e.alturaCabo+g-.4);f.push({nome:"Cabo",partes:[{nome:"Cabo",cor:"cabo",posicoes:E},{nome:"Pino",cor:"cabo",posicoes:L}]}),g<2&&d.push('Base fina demais para o encaixe: aumente a "Espessura da base".')}else{let x=e.alturaCabo,M=e.diametroCabo/2;f.push({nome:"Carimbo",partes:[{nome:"Cabo",cor:"cabo",posicoes:Uh(c,h,M*.75,M,0,x)},{nome:"Base",cor:"base",posicoes:On(o,x,x+e.espBase)},{nome:"Relevo",cor:"desenho",posicoes:On(s,x+e.espBase,x+e.espBase+e.alturaRelevo)}]}),d.push("Com o cabo junto, a base fica no ar: ative os suportes no Bambu Studio.")}return{objetos:f,avisos:d}}var hp,xe,Re,fp,Wi,ys,Nl,dr,_o,On,Xi,dp,_p=dn(()=>{hp=sm(ip());lp();Dh();xe=1e3,Re=hp.default;fp=(n,t)=>Re.Clipper.CleanPolygons(n.map(e=>e.map(([i,s])=>({X:Math.round(i*t*xe),Y:Math.round(s*t*xe)}))),.03*xe);Wi=(n,t=Re.PolyFillType.pftNonZero)=>Fl(Re.ClipType.ctUnion,n,[],t),ys=(n,t)=>Fl(Re.ClipType.ctDifference,n,t),Nl=(n,t)=>Fl(Re.ClipType.ctIntersection,n,t),dr=n=>Re.Clipper.Orientation(n),_o=n=>Math.abs(Re.Clipper.Area(n))/(xe*xe);On=(n,t,e)=>e-t>.001?ap(Pv(n),t,e):new Float32Array(0);Xi=(n,t)=>Wi(n.filter(e=>!dr(e)||_o(e)>t)),dp=n=>n.filter(dr).length});function zh(n,t){let e=n.base/2,i=n.boca/2,s=e+(i-e)*t,o=Math.max(e,i)*n.bojo;switch(n.perfil){case"bojudo":return s+o*Math.sin(Math.PI*t);case"tulipa":return e+(i-e)*t*t+o*.6*Math.sin(Math.PI*t*.9);case"garrafa":return s+(t<.75?o*Math.sin(Math.PI*t/.75):0);case"ampulheta":return Math.max(s*.25,s-o*Math.sin(Math.PI*t));default:return s}}function Rv(n,t,e){if(n.lateral==="ondas")return t+n.ampOndas*Math.cos(n.nOndas*e);if(n.lateral==="facetas"){let i=n.nFacetas,s=2*Math.PI/i,o=(e%s+s)%s-s/2;return t*Math.cos(Math.PI/i)/Math.cos(o)}return t}function xp(n){let t=n.altura,e=n.lateral==="ondas"?Math.max(180,n.nOndas*12):192,i=n.lateral==="facetas"?n.nFacetas*Math.ceil(e/n.nFacetas):e,s=Math.max(40,Math.min(300,Math.round(t/.8))),o=n.torcao*Math.PI/180,a=(y,v)=>{let w=y/t,P=zh(n,w),E=o*w,L=new Array(i);for(let N=0;N<i;N++){let b=N/i*Math.PI*2,R=Math.max(.5,Rv(n,P,b-E)-v);L[N]=[R*Math.cos(b),R*Math.sin(b),y]}return L},c=[],h=(y,v,w)=>c.push(y[0],y[1],y[2],v[0],v[1],v[2],w[0],w[1],w[2]),f=(y,v)=>{for(let w=0;w<y.length-1;w++){let P=y[w],E=y[w+1];for(let L=0;L<i;L++){let N=(L+1)%i;v?(h(P[L],P[N],E[N]),h(P[L],E[N],E[L])):(h(P[L],E[N],P[N]),h(P[L],E[L],E[N]))}}},d=(y,v,w)=>{for(let P=0;P<i;P++){let E=(P+1)%i;w?h(y,v[P],v[E]):h(y,v[E],v[P])}},m=[];for(let y=0;y<=s;y++)m.push(a(t*y/s,0));f(m,!0),d([0,0,0],m[0],!1);let g=1/0;if(n.espiral)d([0,0,t],m[s],!0);else{let y=Math.min(n.fundo,t-1),v=[],w=Math.max(10,Math.round(s*(t-y)/t));for(let L=0;L<=w;L++)v.push(a(y+(t-y)*L/w,n.parede));f(v,!1),d([0,0,y],v[0],!0);let P=m[s],E=v[w];for(let L=0;L<i;L++){let N=(L+1)%i;h(E[L],P[L],P[N]),h(E[L],P[N],E[N])}for(let L of v)for(let N of L)g=Math.min(g,Math.hypot(N[0],N[1]))}let x=0;for(let y of m)for(let v of y)x=Math.max(x,Math.hypot(v[0],v[1]));let M=[];!n.espiral&&g<2&&M.push("A parede \xE9 grossa demais para este formato: o vaso fecha por dentro. Diminua a parede ou aumente as larguras.");let S=0;for(let y=0;y<s;y++){let v=y/s,w=(y+1)/s,P=zh(n,w)-zh(n,v),E=t/s;S=Math.max(S,Math.atan2(P,E)*180/Math.PI)}return S>55&&M.push(`A lateral abre muito r\xE1pido (${S.toFixed(0)}\xB0): pode precisar de suporte ou ficar ca\xEDda. Reduza o "Bojo" ou a diferen\xE7a entre boca e base.`),n.espiral&&M.push('No Bambu Studio: Outros \u2192 ative "Modo vaso espiral". A parede sai com 1 linha.'),{objetos:[{nome:"Vaso",partes:[{nome:"Vaso",cor:"base",posicoes:new Float32Array(c)}]}],avisos:M,diametroMax:x*2}}var yp=dn(()=>{});function Hh(n,t){if(t===eh)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),n;if(t===cr||t===ho){let e=n.getIndex();if(e===null){let o=[],a=n.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);n.setIndex(o),e=n.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),n}let i=e.count-2,s=[];if(t===cr)for(let o=1;o<=i;o++)s.push(e.getX(0)),s.push(e.getX(o)),s.push(e.getX(o+1));else for(let o=0;o<i;o++)o%2===0?(s.push(e.getX(o)),s.push(e.getX(o+1)),s.push(e.getX(o+2))):(s.push(e.getX(o+2)),s.push(e.getX(o+1)),s.push(e.getX(o)));return s.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),n.setIndex(s),n.clearGroups(),n}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),n}var vp=dn(()=>{_s()});function Mp(n){let t=new Map,e=new Map,i=n.clone();return Sp(n,i,function(s,o){t.set(o,s),e.set(s,o)}),i.traverse(function(s){if(!s.isSkinnedMesh)return;let o=s,a=t.get(s),c=a.skeleton.bones;o.skeleton=a.skeleton.clone(),o.bindMatrix.copy(a.bindMatrix),o.skeleton.bones=c.map(function(h){return e.get(h)}),o.bind(o.skeleton,o.bindMatrix)}),i}function Sp(n,t,e){e(n,t);for(let i=0;i<n.children.length;i++)Sp(n.children[i],t.children[i],e)}var bp=dn(()=>{});function Lv(){let n={};return{get:function(t){return n[t]},add:function(t,e){n[t]=e},remove:function(t){delete n[t]},removeAll:function(){n={}}}}function Ae(n,t,e){let i=n.json.materials[t];return i.extensions&&i.extensions[e]?i.extensions[e]:null}function Ov(n){return n.DefaultMaterial===void 0&&(n.DefaultMaterial=new xi({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:$n})),n.DefaultMaterial}function vs(n,t,e){for(let i in e.extensions)n[i]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[i]=e.extensions[i])}function ni(n,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(n.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function Fv(n,t,e){let i=!1,s=!1,o=!1;for(let f=0,d=t.length;f<d;f++){let m=t[f];if(m.POSITION!==void 0&&(i=!0),m.NORMAL!==void 0&&(s=!0),m.COLOR_0!==void 0&&(o=!0),i&&s&&o)break}if(!i&&!s&&!o)return Promise.resolve(n);let a=[],c=[],h=[];for(let f=0,d=t.length;f<d;f++){let m=t[f];if(i){let g=m.POSITION!==void 0?e.getDependency("accessor",m.POSITION):n.attributes.position;a.push(g)}if(s){let g=m.NORMAL!==void 0?e.getDependency("accessor",m.NORMAL):n.attributes.normal;c.push(g)}if(o){let g=m.COLOR_0!==void 0?e.getDependency("accessor",m.COLOR_0):n.attributes.color;h.push(g)}}return Promise.all([Promise.all(a),Promise.all(c),Promise.all(h)]).then(function(f){let d=f[0],m=f[1],g=f[2];return i&&(n.morphAttributes.position=d),s&&(n.morphAttributes.normal=m),o&&(n.morphAttributes.color=g),n.morphTargetsRelative=!0,n})}function Uv(n,t){if(n.updateMorphTargets(),t.weights!==void 0)for(let e=0,i=t.weights.length;e<i;e++)n.morphTargetInfluences[e]=t.weights[e];if(t.extras&&Array.isArray(t.extras.targetNames)){let e=t.extras.targetNames;if(n.morphTargetInfluences.length===e.length){n.morphTargetDictionary={};for(let i=0,s=e.length;i<s;i++)n.morphTargetDictionary[e[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Bv(n){let t,e=n.extensions&&n.extensions[oe.KHR_DRACO_MESH_COMPRESSION];if(e?t="draco:"+e.bufferView+":"+e.indices+":"+Xh(e.attributes):t=n.indices+":"+Xh(n.attributes)+":"+n.mode,n.targets!==void 0)for(let i=0,s=n.targets.length;i<s;i++)t+=":"+Xh(n.targets[i]);return t}function Xh(n){let t="",e=Object.keys(n).sort();for(let i=0,s=e.length;i<s;i++)t+=e[i]+":"+n[e[i]]+";";return t}function mu(n){switch(n){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function kv(n){return n.search(/\.jpe?g($|\?)/i)>0||n.search(/^data\:image\/jpeg/)===0?"image/jpeg":n.search(/\.webp($|\?)/i)>0||n.search(/^data\:image\/webp/)===0?"image/webp":n.search(/\.ktx2($|\?)/i)>0||n.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}function Hv(n,t,e){let i=t.attributes,s=new on;if(i.POSITION!==void 0){let c=e.json.accessors[i.POSITION],h=c.min,f=c.max;if(h!==void 0&&f!==void 0){if(s.set(new G(h[0],h[1],h[2]),new G(f[0],f[1],f[2])),c.normalized){let d=mu(pr[c.componentType]);s.min.multiplyScalar(d),s.max.multiplyScalar(d)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let o=t.targets;if(o!==void 0){let c=new G,h=new G;for(let f=0,d=o.length;f<d;f++){let m=o[f];if(m.POSITION!==void 0){let g=e.json.accessors[m.POSITION],x=g.min,M=g.max;if(x!==void 0&&M!==void 0){if(h.setX(Math.max(Math.abs(x[0]),Math.abs(M[0]))),h.setY(Math.max(Math.abs(x[1]),Math.abs(M[1]))),h.setZ(Math.max(Math.abs(x[2]),Math.abs(M[2]))),g.normalized){let S=mu(pr[g.componentType]);h.multiplyScalar(S)}c.max(h)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(c)}n.boundingBox=s;let a=new mn;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,n.boundingSphere=a}function wp(n,t,e){let i=t.attributes,s=[];function o(a,c){return e.getDependency("accessor",a).then(function(h){n.setAttribute(c,h)})}for(let a in i){let c=pu[a]||a.toLowerCase();c in n.attributes||s.push(o(i[a],c))}if(t.indices!==void 0&&!n.index){let a=e.getDependency("accessor",t.indices).then(function(c){n.setIndex(c)});s.push(a)}return se.workingColorSpace!==rn&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${se.workingColorSpace}" not supported.`),ni(n,t),Hv(n,t,e),Promise.all(s).then(function(){return t.targets!==void 0?Fv(n,t.targets,e):n})}var Ul,oe,Wh,Yh,qh,Zh,Jh,Kh,$h,jh,Qh,tu,eu,nu,iu,su,ru,ou,au,Bl,lu,Cp,xo,Tp,cu,hu,uu,fu,kl,Nv,du,Fn,pr,Ep,Ap,Gh,pu,Yi,Dv,Vh,zv,gu,Pp=dn(()=>{_s();vp();bp();Ul=class extends Kn{constructor(t){super(t),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new Zh(e)}),this.register(function(e){return new Jh(e)}),this.register(function(e){return new Kh(e)}),this.register(function(e){return new ru(e)}),this.register(function(e){return new ou(e)}),this.register(function(e){return new au(e)}),this.register(function(e){return new jh(e)}),this.register(function(e){return new Qh(e)}),this.register(function(e){return new tu(e)}),this.register(function(e){return new eu(e)}),this.register(function(e){return new qh(e)}),this.register(function(e){return new nu(e)}),this.register(function(e){return new $h(e)}),this.register(function(e){return new su(e)}),this.register(function(e){return new iu(e)}),this.register(function(e){return new Wh(e)}),this.register(function(e){return new Bl(e,oe.EXT_MESHOPT_COMPRESSION)}),this.register(function(e){return new Bl(e,oe.KHR_MESHOPT_COMPRESSION)}),this.register(function(e){return new lu(e)})}load(t,e,i,s){let o=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let f=bi.extractUrlBase(t);a=bi.resolveURL(f,this.path)}else a=bi.extractUrlBase(t);this.manager.itemStart(t);let c=function(f){s?s(f):console.error(f),o.manager.itemError(t),o.manager.itemEnd(t)},h=new tr(this.manager);h.setPriority(this.priority),h.setCache(this.cache),h.setPath(this.path),h.setResponseType("arraybuffer"),h.setRequestHeader(this.requestHeader),h.setWithCredentials(this.withCredentials),h.load(t,function(f){try{o.parse(f,a,function(d){e(d),o.manager.itemEnd(t)},c)}catch(d){c(d)}},i,c)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}parse(t,e,i,s){let o,a={},c={},h=new TextDecoder;if(typeof t=="string")o=JSON.parse(t);else if(t instanceof ArrayBuffer)if(h.decode(new Uint8Array(t,0,4))===Cp){try{a[oe.KHR_BINARY_GLTF]=new cu(t)}catch(m){s&&s(m);return}o=JSON.parse(a[oe.KHR_BINARY_GLTF].content)}else o=JSON.parse(h.decode(t));else o=t;if(o.asset===void 0||o.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let f=new gu(o,{path:e||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});f.fileLoader.setRequestHeader(this.requestHeader);for(let d=0;d<this.pluginCallbacks.length;d++){let m=this.pluginCallbacks[d](f);m.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),c[m.name]=m,a[m.name]=!0}if(o.extensionsUsed)for(let d=0;d<o.extensionsUsed.length;++d){let m=o.extensionsUsed[d],g=o.extensionsRequired||[];switch(m){case oe.KHR_MATERIALS_UNLIT:a[m]=new Yh;break;case oe.KHR_DRACO_MESH_COMPRESSION:a[m]=new hu(o,this.dracoLoader);break;case oe.KHR_TEXTURE_TRANSFORM:a[m]=new uu;break;case oe.KHR_MESH_QUANTIZATION:a[m]=new fu;break;default:g.indexOf(m)>=0&&c[m]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+m+'".')}}f.setExtensions(a),f.setPlugins(c),f.parse(i,s)}parseAsync(t,e){let i=this;return new Promise(function(s,o){i.parse(t,e,s,o)})}};oe={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Wh=class{constructor(t){this.parser=t,this.name=oe.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let t=this.parser,e=this.parser.json.nodes||[];for(let i=0,s=e.length;i<s;i++){let o=e[i];o.extensions&&o.extensions[this.name]&&o.extensions[this.name].light!==void 0&&t._addNodeRef(this.cache,o.extensions[this.name].light)}}_loadLight(t){let e=this.parser,i="light:"+t,s=e.cache.get(i);if(s)return s;let o=e.json,h=((o.extensions&&o.extensions[this.name]||{}).lights||[])[t],f,d=new Xt(16777215);h.color!==void 0&&d.setRGB(h.color[0],h.color[1],h.color[2],rn);let m=h.range!==void 0?h.range:0;switch(h.type){case"directional":f=new zi(d),f.target.position.set(0,0,-1),f.add(f.target);break;case"point":f=new to(d),f.distance=m;break;case"spot":f=new Qr(d),f.distance=m,h.spot=h.spot||{},h.spot.innerConeAngle=h.spot.innerConeAngle!==void 0?h.spot.innerConeAngle:0,h.spot.outerConeAngle=h.spot.outerConeAngle!==void 0?h.spot.outerConeAngle:Math.PI/4,f.angle=h.spot.outerConeAngle,f.penumbra=1-h.spot.innerConeAngle/h.spot.outerConeAngle,f.target.position.set(0,0,-1),f.add(f.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+h.type)}return f.position.set(0,0,0),ni(f,h),h.intensity!==void 0&&(f.intensity=h.intensity),f.name=e.createUniqueName(h.name||"light_"+t),s=Promise.resolve(f),e.cache.add(i,s),s}getDependency(t,e){if(t==="light")return this._loadLight(e)}createNodeAttachment(t){let e=this,i=this.parser,o=i.json.nodes[t],c=(o.extensions&&o.extensions[this.name]||{}).light;return c===void 0?null:this._loadLight(c).then(function(h){return i._getNodeRef(e.cache,c,h)})}},Yh=class{constructor(){this.name=oe.KHR_MATERIALS_UNLIT}getMaterialType(){return Rn}extendParams(t,e,i){let s=[];t.color=new Xt(1,1,1),t.opacity=1;let o=e.pbrMetallicRoughness;if(o){if(Array.isArray(o.baseColorFactor)){let a=o.baseColorFactor;t.color.setRGB(a[0],a[1],a[2],rn),t.opacity=a[3]}o.baseColorTexture!==void 0&&s.push(i.assignTexture(t,"map",o.baseColorTexture,Ue))}return Promise.all(s)}},qh=class{constructor(t){this.parser=t,this.name=oe.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,e){let i=Ae(this.parser,t,this.name);return i===null||i.emissiveStrength!==void 0&&(e.emissiveIntensity=i.emissiveStrength),Promise.resolve()}},Zh=class{constructor(t){this.parser=t,this.name=oe.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){return Ae(this.parser,t,this.name)!==null?an:null}extendMaterialParams(t,e){let i=Ae(this.parser,t,this.name);if(i===null)return Promise.resolve();let s=[];if(i.clearcoatFactor!==void 0&&(e.clearcoat=i.clearcoatFactor),i.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(e,"clearcoatMap",i.clearcoatTexture)),i.clearcoatRoughnessFactor!==void 0&&(e.clearcoatRoughness=i.clearcoatRoughnessFactor),i.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(e,"clearcoatRoughnessMap",i.clearcoatRoughnessTexture)),i.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(e,"clearcoatNormalMap",i.clearcoatNormalTexture)),i.clearcoatNormalTexture.scale!==void 0)){let o=i.clearcoatNormalTexture.scale;e.clearcoatNormalScale=new Ht(o,o)}return Promise.all(s)}},Jh=class{constructor(t){this.parser=t,this.name=oe.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(t){return Ae(this.parser,t,this.name)!==null?an:null}extendMaterialParams(t,e){let i=Ae(this.parser,t,this.name);if(i===null)return Promise.resolve();let s=[];return e.diffuseRoughness=i.diffuseRoughnessFactor!==void 0?i.diffuseRoughnessFactor:0,i.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(e,"diffuseRoughnessMap",i.diffuseRoughnessTexture)),Promise.all(s)}},Kh=class{constructor(t){this.parser=t,this.name=oe.KHR_MATERIALS_DISPERSION}getMaterialType(t){return Ae(this.parser,t,this.name)!==null?an:null}extendMaterialParams(t,e){let i=Ae(this.parser,t,this.name);return i===null||(e.dispersion=i.dispersion!==void 0?i.dispersion:0),Promise.resolve()}},$h=class{constructor(t){this.parser=t,this.name=oe.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){return Ae(this.parser,t,this.name)!==null?an:null}extendMaterialParams(t,e){let i=Ae(this.parser,t,this.name);if(i===null)return Promise.resolve();let s=[];return i.iridescenceFactor!==void 0&&(e.iridescence=i.iridescenceFactor),i.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(e,"iridescenceMap",i.iridescenceTexture)),i.iridescenceIor!==void 0&&(e.iridescenceIOR=i.iridescenceIor),i.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessMinimum=i.iridescenceThicknessMinimum),i.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessMaximum=i.iridescenceThicknessMaximum),i.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(e,"iridescenceThicknessMap",i.iridescenceThicknessTexture)),Promise.all(s)}},jh=class{constructor(t){this.parser=t,this.name=oe.KHR_MATERIALS_SHEEN}getMaterialType(t){return Ae(this.parser,t,this.name)!==null?an:null}extendMaterialParams(t,e){let i=Ae(this.parser,t,this.name);if(i===null)return Promise.resolve();let s=[];if(e.sheenColor=new Xt(0,0,0),e.sheenRoughness=0,e.sheen=1,i.sheenColorFactor!==void 0){let o=i.sheenColorFactor;e.sheenColor.setRGB(o[0],o[1],o[2],rn)}return i.sheenRoughnessFactor!==void 0&&(e.sheenRoughness=i.sheenRoughnessFactor),i.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(e,"sheenColorMap",i.sheenColorTexture,Ue)),i.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(e,"sheenRoughnessMap",i.sheenRoughnessTexture)),Promise.all(s)}},Qh=class{constructor(t){this.parser=t,this.name=oe.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){return Ae(this.parser,t,this.name)!==null?an:null}extendMaterialParams(t,e){let i=Ae(this.parser,t,this.name);if(i===null)return Promise.resolve();let s=[];return i.transmissionFactor!==void 0&&(e.transmission=i.transmissionFactor),i.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(e,"transmissionMap",i.transmissionTexture)),Promise.all(s)}},tu=class{constructor(t){this.parser=t,this.name=oe.KHR_MATERIALS_VOLUME}getMaterialType(t){return Ae(this.parser,t,this.name)!==null?an:null}extendMaterialParams(t,e){let i=Ae(this.parser,t,this.name);if(i===null)return Promise.resolve();let s=[];e.thickness=i.thicknessFactor!==void 0?i.thicknessFactor:0,i.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(e,"thicknessMap",i.thicknessTexture)),e.attenuationDistance=i.attenuationDistance||1/0;let o=i.attenuationColor||[1,1,1];return e.attenuationColor=new Xt().setRGB(o[0],o[1],o[2],rn),Promise.all(s)}},eu=class{constructor(t){this.parser=t,this.name=oe.KHR_MATERIALS_IOR}getMaterialType(t){return Ae(this.parser,t,this.name)!==null?an:null}extendMaterialParams(t,e){let i=Ae(this.parser,t,this.name);return i===null||(e.ior=i.ior!==void 0?i.ior:1.5,e.ior===0&&(e.ior=1e3)),Promise.resolve()}},nu=class{constructor(t){this.parser=t,this.name=oe.KHR_MATERIALS_SPECULAR}getMaterialType(t){return Ae(this.parser,t,this.name)!==null?an:null}extendMaterialParams(t,e){let i=Ae(this.parser,t,this.name);if(i===null)return Promise.resolve();let s=[];e.specularIntensity=i.specularFactor!==void 0?i.specularFactor:1,i.specularTexture!==void 0&&s.push(this.parser.assignTexture(e,"specularIntensityMap",i.specularTexture));let o=i.specularColorFactor||[1,1,1];return e.specularColor=new Xt().setRGB(o[0],o[1],o[2],rn),i.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(e,"specularColorMap",i.specularColorTexture,Ue)),Promise.all(s)}},iu=class{constructor(t){this.parser=t,this.name=oe.EXT_MATERIALS_BUMP}getMaterialType(t){return Ae(this.parser,t,this.name)!==null?an:null}extendMaterialParams(t,e){let i=Ae(this.parser,t,this.name);if(i===null)return Promise.resolve();let s=[];return e.bumpScale=i.bumpFactor!==void 0?i.bumpFactor:1,i.bumpTexture!==void 0&&s.push(this.parser.assignTexture(e,"bumpMap",i.bumpTexture)),Promise.all(s)}},su=class{constructor(t){this.parser=t,this.name=oe.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){return Ae(this.parser,t,this.name)!==null?an:null}extendMaterialParams(t,e){let i=Ae(this.parser,t,this.name);if(i===null)return Promise.resolve();let s=[];return i.anisotropyStrength!==void 0&&(e.anisotropy=i.anisotropyStrength),i.anisotropyRotation!==void 0&&(e.anisotropyRotation=i.anisotropyRotation),i.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(e,"anisotropyMap",i.anisotropyTexture)),Promise.all(s)}},ru=class{constructor(t){this.parser=t,this.name=oe.KHR_TEXTURE_BASISU}loadTexture(t){let e=this.parser,i=e.json,s=i.textures[t];if(!s.extensions||!s.extensions[this.name])return null;let o=s.extensions[this.name],a=e.options.ktx2Loader;if(!a){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return e.loadTextureImage(t,o.source,a)}},ou=class{constructor(t){this.parser=t,this.name=oe.EXT_TEXTURE_WEBP}loadTexture(t){let e=this.name,i=this.parser,s=i.json,o=s.textures[t];if(!o.extensions||!o.extensions[e])return null;let a=o.extensions[e],c=s.images[a.source],h=i.textureLoader;if(c.uri){let f=i.options.manager.getHandler(c.uri);f!==null&&(h=f)}return i.loadTextureImage(t,a.source,h)}},au=class{constructor(t){this.parser=t,this.name=oe.EXT_TEXTURE_AVIF}loadTexture(t){let e=this.name,i=this.parser,s=i.json,o=s.textures[t];if(!o.extensions||!o.extensions[e])return null;let a=o.extensions[e],c=s.images[a.source],h=i.textureLoader;if(c.uri){let f=i.options.manager.getHandler(c.uri);f!==null&&(h=f)}return i.loadTextureImage(t,a.source,h)}},Bl=class{constructor(t,e){this.name=e,this.parser=t}loadBufferView(t){let e=this.parser.json,i=e.bufferViews[t];if(i.extensions&&i.extensions[this.name]){let s=i.extensions[this.name],o=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(e.extensionsRequired&&e.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return o.then(function(c){let h=s.byteOffset||0,f=s.byteLength||0,d=s.count,m=s.byteStride,g=new Uint8Array(c,h,f);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(d,m,g,s.mode,s.filter).then(function(x){return x.buffer}):a.ready.then(function(){let x=new ArrayBuffer(d*m);return a.decodeGltfBuffer(new Uint8Array(x),d,m,g,s.mode,s.filter),x})})}else return null}},lu=class{constructor(t){this.name=oe.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){let e=this.parser.json,i=e.nodes[t];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;let s=e.meshes[i.mesh];for(let f of s.primitives)if(f.mode!==Fn.TRIANGLES&&f.mode!==Fn.TRIANGLE_STRIP&&f.mode!==Fn.TRIANGLE_FAN&&f.mode!==void 0)return null;let a=i.extensions[this.name].attributes,c=[],h={};for(let f in a)c.push(this.parser.getDependency("accessor",a[f]).then(d=>(h[f]=d,h[f])));return c.length<1?null:(c.push(this.parser.createNodeMesh(t)),Promise.all(c).then(f=>{let d=f.pop(),m=d.isGroup?d.children:[d],g=f[0].count,x=[];for(let M of m){let S=new te,y=new G,v=new tn,w=new G(1,1,1),P=new kr(M.geometry,M.material,g);for(let L=0;L<g;L++)h.TRANSLATION&&y.fromBufferAttribute(h.TRANSLATION,L),h.ROTATION&&v.fromBufferAttribute(h.ROTATION,L),h.SCALE&&w.fromBufferAttribute(h.SCALE,L),P.setMatrixAt(L,S.compose(y,v,w));let E=null;for(let L in h)if(L==="_COLOR_0"){let N=h[L];P.instanceColor=new mi(N.array,N.itemSize,N.normalized)}else if(L!=="TRANSLATION"&&L!=="ROTATION"&&L!=="SCALE"){if(E===null){let b=P.geometry;E=new Ye,E.name=b.name;for(let R in b.attributes)E.setAttribute(R,b.attributes[R]);for(let R in b.morphAttributes)E.morphAttributes[R]=b.morphAttributes[R];b.index!==null&&E.setIndex(b.index),E.morphTargetsRelative=b.morphTargetsRelative;for(let R of b.groups)E.addGroup(R.start,R.count,R.materialIndex);b.boundingBox!==null&&(E.boundingBox=b.boundingBox.clone()),b.boundingSphere!==null&&(E.boundingSphere=b.boundingSphere.clone()),E.drawRange.start=b.drawRange.start,E.drawRange.count=b.drawRange.count,E.userData=Object.assign({},b.userData),P.geometry=E}let N=h[L];E.setAttribute(L,new mi(N.array,N.itemSize,N.normalized))}Te.prototype.copy.call(P,M),this.parser.assignFinalMaterial(P),x.push(P)}return d.isGroup?(d.clear(),d.add(...x),d):x[0]}))}},Cp="glTF",xo=12,Tp={JSON:1313821514,BIN:5130562},cu=class{constructor(t){this.name=oe.KHR_BINARY_GLTF,this.content=null,this.body=null;let e=new DataView(t,0,xo),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(t.slice(0,4))),version:e.getUint32(4,!0),length:e.getUint32(8,!0)},this.header.magic!==Cp)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-xo,o=new DataView(t,xo),a=0;for(;a<s;){let c=o.getUint32(a,!0);a+=4;let h=o.getUint32(a,!0);if(a+=4,h===Tp.JSON){let f=new Uint8Array(t,xo+a,c);this.content=i.decode(f)}else if(h===Tp.BIN){let f=xo+a;this.body=t.slice(f,f+c)}a+=c}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},hu=class{constructor(t,e){if(!e)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=oe.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=e,this.dracoLoader.preload()}decodePrimitive(t,e){let i=this.json,s=this.dracoLoader,o=t.extensions[this.name].bufferView,a=t.extensions[this.name].attributes,c={},h={},f={};for(let d in a){let m=pu[d]||d.toLowerCase();c[m]=a[d]}for(let d in t.attributes){let m=pu[d]||d.toLowerCase();if(a[d]!==void 0){let g=i.accessors[t.attributes[d]],x=pr[g.componentType];f[m]=x.name,h[m]=g.normalized===!0}}return e.getDependency("bufferView",o).then(function(d){return new Promise(function(m,g){s.decodeDracoFile(d,function(x){for(let M in x.attributes){let S=x.attributes[M],y=h[M];y!==void 0&&(S.normalized=y)}m(x)},c,f,rn,g)})})}},uu=class{constructor(){this.name=oe.KHR_TEXTURE_TRANSFORM}extendTexture(t,e){if((e.texCoord===void 0||e.texCoord===t.channel)&&e.offset===void 0&&e.rotation===void 0&&e.scale===void 0)return t;if(t=t.clone(),e.texCoord!==void 0&&(t.channel=e.texCoord),e.offset!==void 0&&t.offset.fromArray(e.offset),e.rotation!==void 0&&(t.rotation=e.rotation),e.scale!==void 0&&t.repeat.fromArray(e.scale),e.rotation!==void 0){let i=Math.cos(t.rotation),s=Math.sin(t.rotation);t.matrix.set(t.repeat.x*i,t.repeat.y*s,t.offset.x,-t.repeat.x*s,t.repeat.y*i,t.offset.y,0,0,1),t.matrixAutoUpdate=!1}return t.needsUpdate=!0,t}},fu=class{constructor(){this.name=oe.KHR_MESH_QUANTIZATION}},kl=class extends Jn{constructor(t,e,i,s){super(t,e,i,s)}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,o=t*s*3+s;for(let a=0;a!==s;a++)e[a]=i[o+a];return e}interpolate_(t,e,i,s){let o=this.resultBuffer,a=this.sampleValues,c=this.valueSize,h=c*2,f=c*3,d=s-e,m=(i-e)/d,g=m*m,x=g*m,M=t*f,S=M-f,y=-2*x+3*g,v=x-g,w=1-y,P=v-g+m;for(let E=0;E!==c;E++){let L=a[S+E+c],N=a[S+E+h]*d,b=a[M+E+c],R=a[M+E]*d;o[E]=w*L+P*N+y*b+v*R}return o}},Nv=new tn,du=class extends kl{interpolate_(t,e,i,s){let o=super.interpolate_(t,e,i,s);return Nv.fromArray(o).normalize().toArray(o),o}},Fn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},pr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Ep={9728:Ie,9729:ze,9984:Oa,9985:ar,9986:ps,9987:Nn},Ap={33071:Pn,33648:Hs,10497:Ui},Gh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},pu={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Yi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Dv={CUBICSPLINE:void 0,LINEAR:ns,STEP:es},Vh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};zv=new te,gu=class{constructor(t={},e={}){this.json=t,this.extensions={},this.plugins={},this.options=e,this.cache=new Lv,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,s=-1,o=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let c=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(c)===!0;let h=c.match(/Version\/(\d+)/);s=i&&h?parseInt(h[1],10):-1,o=c.indexOf("Firefox")>-1,a=o?c.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&s<17||o&&a<98?(this.textureLoader=new Kr(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new eo(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new tr(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,e){let i=this,s=this.json,o=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(a){let c={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:i,userData:{}};return vs(o,c,s),ni(c,s),Promise.all(i._invokeAll(function(h){return h.afterRoot&&h.afterRoot(c)})).then(function(){for(let h of c.scenes)h.updateMatrixWorld();t(c)})}).catch(e)}_markDefs(){let t=this.json.nodes||[],e=this.json.skins||[],i=this.json.meshes||[];for(let s=0,o=e.length;s<o;s++){let a=e[s].joints;for(let c=0,h=a.length;c<h;c++)t[a[c]].isBone=!0}for(let s=0,o=t.length;s<o;s++){let a=t[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(i[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(t,e){e!==void 0&&(t.refs[e]===void 0&&(t.refs[e]=t.uses[e]=0),t.refs[e]++)}_getNodeRef(t,e,i){if(t.refs[e]<=1)return i;let s=i.clone(),o=(a,c)=>{let h=this.associations.get(a);h!=null&&this.associations.set(c,h);for(let[f,d]of a.children.entries())o(d,c.children[f])};return o(i,s),s.name+="_instance_"+t.uses[e]++,s}_invokeOne(t){let e=Object.values(this.plugins);e.push(this);for(let i=0;i<e.length;i++){let s=t(e[i]);if(s)return s}return null}_invokeAll(t){let e=Object.values(this.plugins);e.unshift(this);let i=[];for(let s=0;s<e.length;s++){let o=t(e[s]);o&&i.push(o)}return i}getDependency(t,e){let i=t+":"+e,s=this.cache.get(i);if(!s){switch(t){case"scene":s=this.loadScene(e);break;case"node":s=this._invokeOne(function(o){return o.loadNode&&o.loadNode(e)});break;case"mesh":s=this._invokeOne(function(o){return o.loadMesh&&o.loadMesh(e)});break;case"accessor":s=this.loadAccessor(e);break;case"bufferView":s=this._invokeOne(function(o){return o.loadBufferView&&o.loadBufferView(e)});break;case"buffer":s=this.loadBuffer(e);break;case"material":s=this._invokeOne(function(o){return o.loadMaterial&&o.loadMaterial(e)});break;case"texture":s=this._invokeOne(function(o){return o.loadTexture&&o.loadTexture(e)});break;case"skin":s=this.loadSkin(e);break;case"animation":s=this._invokeOne(function(o){return o.loadAnimation&&o.loadAnimation(e)});break;case"camera":s=this.loadCamera(e);break;default:if(s=this._invokeOne(function(o){return o!=this&&o.getDependency&&o.getDependency(t,e)}),!s)throw new Error("Unknown type: "+t);break}this.cache.add(i,s)}return s}getDependencies(t){let e=this.cache.get(t);if(!e){let i=this,s=this.json[t+(t==="mesh"?"es":"s")]||[];e=Promise.all(s.map(function(o,a){return i.getDependency(t,a)})),this.cache.add(t,e)}return e}loadBuffer(t){let e=this.json.buffers[t],i=this.fileLoader;if(e.type&&e.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+e.type+" buffer type is not supported.");if(e.uri===void 0&&t===0)return Promise.resolve(this.extensions[oe.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(o,a){i.load(bi.resolveURL(e.uri,s.path),o,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+e.uri+'".'))})})}loadBufferView(t){let e=this.json.bufferViews[t];return this.getDependency("buffer",e.buffer).then(function(i){let s=e.byteLength||0,o=e.byteOffset||0;return i.slice(o,o+s)})}loadAccessor(t){let e=this,i=this.json,s=this.json.accessors[t];if(s.bufferView===void 0&&s.sparse===void 0){let a=Gh[s.type],c=pr[s.componentType],h=s.normalized===!0,f=new c(s.count*a);return Promise.resolve(new ke(f,a,h))}let o=[];return s.bufferView!==void 0?o.push(this.getDependency("bufferView",s.bufferView)):o.push(null),s.sparse!==void 0&&(o.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),o.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(o).then(function(a){let c=a[0],h=Gh[s.type],f=pr[s.componentType],d=f.BYTES_PER_ELEMENT,m=d*h,g=s.byteOffset||0,x=s.bufferView!==void 0?i.bufferViews[s.bufferView].byteStride:void 0,M=s.normalized===!0,S,y;if(x&&x!==m){let v=Math.floor(g/x),w="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+v+":"+s.count,P=e.cache.get(w);P||(S=new f(c,v*x,s.count*x/d),P=new qs(S,x/d),e.cache.add(w,P)),y=new Zs(P,h,g%x/d,M)}else c===null?S=new f(s.count*h):S=new f(c,g,s.count*h),y=new ke(S,h,M);if(s.sparse!==void 0){let v=Gh.SCALAR,w=pr[s.sparse.indices.componentType],P=s.sparse.indices.byteOffset||0,E=s.sparse.values.byteOffset||0,L=new w(a[1],P,s.sparse.count*v),N=new f(a[2],E,s.sparse.count*h);c!==null&&(y=new ke(y.array.slice(),y.itemSize,y.normalized)),y.normalized=!1;for(let b=0,R=L.length;b<R;b++){let X=L[b];if(y.setX(X,N[b*h]),h>=2&&y.setY(X,N[b*h+1]),h>=3&&y.setZ(X,N[b*h+2]),h>=4&&y.setW(X,N[b*h+3]),h>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}y.normalized=M}return y})}loadTexture(t){let e=this.json,i=this.options,o=e.textures[t].source,a=e.images[o],c=this.textureLoader;if(a.uri){let h=i.manager.getHandler(a.uri);h!==null&&(c=h)}return this.loadTextureImage(t,o,c)}loadTextureImage(t,e,i){let s=this,o=this.json,a=o.textures[t],c=o.images[e],h=(c.uri||c.bufferView)+":"+a.sampler;if(this.textureCache[h])return this.textureCache[h];let f=this.loadImageSource(e,i).then(function(d){d.flipY=!1,d.name=a.name||c.name||"",d.name===""&&typeof c.uri=="string"&&c.uri.startsWith("data:image/")===!1&&(d.name=c.uri);let g=(o.samplers||{})[a.sampler]||{};return d.magFilter=Ep[g.magFilter]||ze,d.minFilter=Ep[g.minFilter]||Nn,d.wrapS=Ap[g.wrapS]||Ui,d.wrapT=Ap[g.wrapT]||Ui,d.generateMipmaps=!d.isCompressedTexture&&d.minFilter!==Ie&&d.minFilter!==ze,s.associations.set(d,{textures:t}),d}).catch(function(){return null});return this.textureCache[h]=f,f}loadImageSource(t,e){let i=this,s=this.json,o=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then(g=>g.clone());let a=s.images[t],c=self.URL||self.webkitURL,h=a.uri||"",f=!1,d;if(e.isKTX2Loader===!0&&a.bufferView!==void 0)d=i.getDependency("bufferView",a.bufferView).then(function(g){return new Promise(function(x,M){e.parse(g,x,M)})});else{if(a.bufferView!==void 0)h=i.getDependency("bufferView",a.bufferView).then(function(g){f=!0;let x=new Blob([g],{type:a.mimeType});return h=c.createObjectURL(x),h});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");d=Promise.resolve(h).then(function(g){return new Promise(function(x,M){let S=x;e.isImageBitmapLoader===!0&&(S=function(y){let v=new We(y);v.needsUpdate=!0,x(v)}),e.load(bi.resolveURL(g,o.path),S,void 0,M)})})}let m=d.then(function(g){return f===!0&&c.revokeObjectURL(h),ni(g,a),g.userData.mimeType=a.mimeType||kv(a.uri),g}).catch(function(g){throw console.error("THREE.GLTFLoader: Couldn't load texture",h),g});return this.sourceCache[t]=m,m}assignTexture(t,e,i,s){let o=this;return this.getDependency("texture",i.index).then(function(a){if(!a)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(a=a.clone(),a.channel=i.texCoord),o.extensions[oe.KHR_TEXTURE_TRANSFORM]){let c=i.extensions!==void 0?i.extensions[oe.KHR_TEXTURE_TRANSFORM]:void 0;if(c){let h=o.associations.get(a);a=o.extensions[oe.KHR_TEXTURE_TRANSFORM].extendTexture(a,c),o.associations.set(a,h)}}return s!==void 0&&(a.colorSpace=s),t[e]=a,a})}assignFinalMaterial(t){let e=t.geometry,i=t.material,s=e.attributes.tangent===void 0,o=e.attributes.color!==void 0,a=e.attributes.normal===void 0;if(t.isPoints){let c="PointsMaterial:"+i.uuid,h=this.cache.get(c);h||(h=new $s,gn.prototype.copy.call(h,i),h.color.copy(i.color),h.map=i.map,h.sizeAttenuation=!1,this.cache.add(c,h)),i=h}else if(t.isLine){let c="LineBasicMaterial:"+i.uuid,h=this.cache.get(c);h||(h=new gi,gn.prototype.copy.call(h,i),h.color.copy(i.color),h.map=i.map,this.cache.add(c,h)),i=h}if(s||o||a){let c="ClonedMaterial:"+i.uuid+":";s&&(c+="derivative-tangents:"),o&&(c+="vertex-colors:"),a&&(c+="flat-shading:");let h=this.cache.get(c);h||(h=i.clone(),o&&(h.vertexColors=!0),a&&(h.flatShading=!0),s&&(h.normalScale&&(h.normalScale.y*=-1),h.clearcoatNormalScale&&(h.clearcoatNormalScale.y*=-1)),this.cache.add(c,h),this.associations.set(h,this.associations.get(i))),i=h}t.material=i}getMaterialType(){return xi}loadMaterial(t){let e=this,i=this.json,s=this.extensions,o=i.materials[t],a,c={},h=o.extensions||{},f=[];if(h[oe.KHR_MATERIALS_UNLIT]){let m=s[oe.KHR_MATERIALS_UNLIT];a=m.getMaterialType(),f.push(m.extendParams(c,o,e))}else{let m=o.pbrMetallicRoughness||{};if(c.color=new Xt(1,1,1),c.opacity=1,Array.isArray(m.baseColorFactor)){let g=m.baseColorFactor;c.color.setRGB(g[0],g[1],g[2],rn),c.opacity=g[3]}m.baseColorTexture!==void 0&&f.push(e.assignTexture(c,"map",m.baseColorTexture,Ue)),c.metalness=m.metallicFactor!==void 0?m.metallicFactor:1,c.roughness=m.roughnessFactor!==void 0?m.roughnessFactor:1,m.metallicRoughnessTexture!==void 0&&(f.push(e.assignTexture(c,"metalnessMap",m.metallicRoughnessTexture)),f.push(e.assignTexture(c,"roughnessMap",m.metallicRoughnessTexture))),a=this._invokeOne(function(g){return g.getMaterialType&&g.getMaterialType(t)}),f.push(Promise.all(this._invokeAll(function(g){return g.extendMaterialParams&&g.extendMaterialParams(t,c)})))}o.doubleSided===!0&&(c.side=Ln);let d=o.alphaMode||Vh.OPAQUE;if(d===Vh.BLEND?(c.transparent=!0,c.depthWrite=!1):(c.transparent=!1,d===Vh.MASK&&(c.alphaTest=o.alphaCutoff!==void 0?o.alphaCutoff:.5)),o.normalTexture!==void 0&&a!==Rn&&(f.push(e.assignTexture(c,"normalMap",o.normalTexture)),c.normalScale=new Ht(1,1),o.normalTexture.scale!==void 0)){let m=o.normalTexture.scale;c.normalScale.set(m,m)}if(o.occlusionTexture!==void 0&&a!==Rn&&(f.push(e.assignTexture(c,"aoMap",o.occlusionTexture)),o.occlusionTexture.strength!==void 0&&(c.aoMapIntensity=o.occlusionTexture.strength)),o.emissiveFactor!==void 0&&a!==Rn){let m=o.emissiveFactor;c.emissive=new Xt().setRGB(m[0],m[1],m[2],rn)}return o.emissiveTexture!==void 0&&a!==Rn&&f.push(e.assignTexture(c,"emissiveMap",o.emissiveTexture,Ue)),Promise.all(f).then(function(){let m=new a(c);return o.name&&(m.name=o.name),ni(m,o),e.associations.set(m,{materials:t}),o.extensions&&vs(s,m,o),m})}createUniqueName(t){let e=ye.sanitizeNodeName(t||"");return e in this.nodeNamesUsed?e+"_"+ ++this.nodeNamesUsed[e]:(this.nodeNamesUsed[e]=0,e)}loadGeometries(t){let e=this,i=this.extensions,s=this.primitiveCache;function o(c){return i[oe.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(c,e).then(function(h){return wp(h,c,e)})}let a=[];for(let c=0,h=t.length;c<h;c++){let f=t[c],d=Bv(f),m=s[d];if(m)a.push(m.promise);else{let g;f.extensions&&f.extensions[oe.KHR_DRACO_MESH_COMPRESSION]?g=o(f):g=wp(new Ye,f,e),f.mode===Fn.TRIANGLE_STRIP?g=g.then(x=>Hh(x,ho)):f.mode===Fn.TRIANGLE_FAN&&(g=g.then(x=>Hh(x,cr))),s[d]={primitive:f,promise:g},a.push(g)}}return Promise.all(a)}loadMesh(t){let e=this,i=this.json,s=this.extensions,o=i.meshes[t],a=o.primitives,c=[];for(let h=0,f=a.length;h<f;h++){let d=a[h].material===void 0?Ov(this.cache):this.getDependency("material",a[h].material);c.push(d)}return c.push(e.loadGeometries(a)),Promise.all(c).then(async function(h){let f=h.slice(0,h.length-1),d=h[h.length-1],m=[];for(let x=0,M=d.length;x<M;x++){let S=d[x],y=a[x],v,w=f[x];if(y.mode===Fn.TRIANGLES||y.mode===Fn.TRIANGLE_STRIP||y.mode===Fn.TRIANGLE_FAN||y.mode===void 0){let P=o.isSkinnedMesh===!0,E=S.hasAttribute("skinIndex")&&S.hasAttribute("skinWeight");P&&E===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),v=P&&E?new Ur(S,w):new qe(S,w),v.isSkinnedMesh===!0&&v.normalizeSkinWeights()}else if(y.mode===Fn.LINES)v=new rs(S,w);else if(y.mode===Fn.LINE_STRIP)v=new ss(S,w);else if(y.mode===Fn.LINE_LOOP)v=new os(S,w);else if(y.mode===Fn.POINTS)v=new zr(S,w);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+y.mode);Object.keys(v.geometry.morphAttributes).length>0&&Uv(v,o),v.name=e.createUniqueName(o.name||"mesh_"+t),ni(v,o),y.extensions&&vs(s,v,y),e.assignFinalMaterial(v),m.push(v)}for(let x=0,M=m.length;x<M;x++)e.associations.set(m[x],{meshes:t,primitives:x});if(m.length===1)return o.extensions&&vs(s,m[0],o),m[0];let g=new pn;o.extensions&&vs(s,g,o),e.associations.set(g,{meshes:t});for(let x=0,M=m.length;x<M;x++)g.add(m[x]);return g})}loadCamera(t){let e,i=this.json.cameras[t],s=i[i.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?e=new Be(hr.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):i.type==="orthographic"&&(e=new hs(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),i.name&&(e.name=this.createUniqueName(i.name)),ni(e,i),Promise.resolve(e)}loadSkin(t){let e=this.json.skins[t],i=[];for(let s=0,o=e.joints.length;s<o;s++)i.push(this._loadNodeShallow(e.joints[s]));return e.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",e.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(s){let o=s.pop(),a=s,c=[],h=[];for(let f=0,d=a.length;f<d;f++){let m=a[f];if(m){c.push(m);let g=new te;o!==null&&g.fromArray(o.array,f*16),h.push(g)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',e.joints[f])}return new Br(c,h)})}loadAnimation(t){let e=this.json,i=this,s=e.animations[t],o=s.name?s.name:"animation_"+t,a=[],c=[],h=[],f=[],d=[];for(let m=0,g=s.channels.length;m<g;m++){let x=s.channels[m],M=s.samplers[x.sampler],S=x.target,y=S.node,v=s.parameters!==void 0?s.parameters[M.input]:M.input,w=s.parameters!==void 0?s.parameters[M.output]:M.output;S.node!==void 0&&(a.push(this.getDependency("node",y)),c.push(this.getDependency("accessor",v)),h.push(this.getDependency("accessor",w)),f.push(M),d.push(S))}return Promise.all([Promise.all(a),Promise.all(c),Promise.all(h),Promise.all(f),Promise.all(d)]).then(function(m){let g=m[0],x=m[1],M=m[2],S=m[3],y=m[4],v=[];for(let P=0,E=g.length;P<E;P++){let L=g[P],N=x[P],b=M[P],R=S[P],X=y[P];if(L===void 0)continue;L.updateMatrix&&L.updateMatrix();let z=i._createAnimationTracks(L,N,b,R,X);if(z)for(let V=0;V<z.length;V++)v.push(z[V])}let w=new Jr(o,void 0,v);return ni(w,s),w})}createNodeMesh(t){let e=this.json,i=this,s=e.nodes[t];return s.mesh===void 0?null:i.getDependency("mesh",s.mesh).then(function(o){let a=i._getNodeRef(i.meshCache,s.mesh,o);return s.weights!==void 0&&a.traverse(function(c){if(c.isMesh)for(let h=0,f=s.weights.length;h<f;h++)c.morphTargetInfluences[h]=s.weights[h]}),a})}loadNode(t){let e=this.json,i=this,s=e.nodes[t],o=i._loadNodeShallow(t),a=[],c=s.children||[];for(let f=0,d=c.length;f<d;f++)a.push(i.getDependency("node",c[f]));let h=s.skin===void 0?Promise.resolve(null):i.getDependency("skin",s.skin);return Promise.all([o,Promise.all(a),h]).then(function(f){let d=f[0],m=f[1],g=f[2];g!==null&&d.traverse(function(x){x.isSkinnedMesh&&x.bind(g,zv)});for(let x=0,M=m.length;x<M;x++)d.add(m[x]);if(d.userData.pivot!==void 0&&m.length>0){let x=d.userData.pivot,M=m[0];d.pivot=new G().fromArray(x),d.position.x-=x[0],d.position.y-=x[1],d.position.z-=x[2],M.position.set(0,0,0),delete d.userData.pivot}return d})}_loadNodeShallow(t){let e=this.json,i=this.extensions,s=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];let o=e.nodes[t],a=o.name?s.createUniqueName(o.name):"",c=[],h=s._invokeOne(function(f){return f.createNodeMesh&&f.createNodeMesh(t)});return h&&c.push(h),o.camera!==void 0&&c.push(s.getDependency("camera",o.camera).then(function(f){return s._getNodeRef(s.cameraCache,o.camera,f)})),s._invokeAll(function(f){return f.createNodeAttachment&&f.createNodeAttachment(t)}).forEach(function(f){c.push(f)}),this.nodeCache[t]=Promise.all(c).then(function(f){let d;if(o.isBone===!0?d=new Js:f.length>1?d=new pn:f.length===1?d=f[0]:d=new Te,d!==f[0])for(let m=0,g=f.length;m<g;m++)d.add(f[m]);if(o.name&&(d.userData.name=o.name,d.name=a),ni(d,o),o.extensions&&vs(i,d,o),o.matrix!==void 0){let m=new te;m.fromArray(o.matrix),d.applyMatrix4(m)}else o.translation!==void 0&&d.position.fromArray(o.translation),o.rotation!==void 0&&d.quaternion.fromArray(o.rotation),o.scale!==void 0&&d.scale.fromArray(o.scale);if(!s.associations.has(d))s.associations.set(d,{});else if(o.mesh!==void 0&&s.meshCache.refs[o.mesh]>1){let m=s.associations.get(d);s.associations.set(d,{...m})}return s.associations.get(d).nodes=t,d}),this.nodeCache[t]}loadScene(t){let e=this.extensions,i=this.json.scenes[t],s=this,o=new pn;i.name&&(o.name=s.createUniqueName(i.name)),ni(o,i),i.extensions&&vs(e,o,i);let a=i.nodes||[],c=[];for(let h=0,f=a.length;h<f;h++)c.push(s.getDependency("node",a[h]));return Promise.all(c).then(function(h){for(let d=0,m=h.length;d<m;d++){let g=h[d];g.parent!==null?o.add(Mp(g)):o.add(g)}let f=d=>{let m=new Map;for(let[g,x]of s.associations)(g instanceof gn||g instanceof We)&&m.set(g,x);return d.traverse(g=>{let x=s.associations.get(g);x!=null&&m.set(g,x)}),m};return s.associations=f(o),o})}_createAnimationTracks(t,e,i,s,o){let a=[],c=t.name?t.name:t.uuid,h=[];function f(x){x.morphTargetInfluences&&h.push(x.name?x.name:x.uuid)}Yi[o.path]===Yi.weights?(f(t),t.isGroup&&t.children.forEach(f)):h.push(c);let d;switch(Yi[o.path]){case Yi.weights:d=vi;break;case Yi.rotation:d=Mi;break;case Yi.translation:case Yi.scale:d=ki;break;default:i.itemSize===1?d=vi:d=ki;break}let m=s.interpolation!==void 0?Dv[s.interpolation]:ns,g=this._getArrayFromAccessor(i);for(let x=0,M=h.length;x<M;x++){let S=new d(h[x]+"."+Yi[o.path],e.array,g,m);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(S),a.push(S)}return a}_getArrayFromAccessor(t){let e=t.array;if(t.normalized){let i=mu(e.constructor),s=new Float32Array(e.length);for(let o=0,a=e.length;o<a;o++)s[o]=e[o]*i;e=s}return e}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(i){let s=this instanceof Mi?du:kl;return new s(this.times,this.values,this.getValueSize()/3,i)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}});function Ip(n){let t=String(n||"");return/ZeroGPU|quota|GPU task aborted/i.test(t)?new Ke("cota","A cota gr\xE1tis do Hugging Face acabou por enquanto. Coloque sua chave do Hugging Face (\xE9 gr\xE1tis) ou tente mais tarde."):/token/i.test(t)&&/invalid|unauthor/i.test(t)?new Ke("chave","A chave do Hugging Face n\xE3o foi aceita. Confira se copiou inteira."):new Ke("falha",t?"O servi\xE7o deu erro: "+t.slice(0,160):"O servi\xE7o deu um erro ao gerar o modelo.")}async function Rp(n,t,e,i){let s=Xv[n],o=null;for(let a of s)try{i("Conectando ao "+a.nome+"\u2026");let c=new _u(a.host,e);await c.iniciar(),i("Enviando a imagem\u2026");let h=await c.enviarArquivo(t,"desenho.png"),f=await a.gerar(c,h,i);if(!f||!f.url)throw new Ke("falha","O servi\xE7o n\xE3o devolveu o modelo.");i("Baixando o modelo\u2026");let d=await fetch(f.url);if(!d.ok)throw new Ke("fora",`N\xE3o consegui baixar o modelo (c\xF3digo ${d.status}).`);return{buffer:await d.arrayBuffer(),espaco:a.nome,eixos:a.eixos||null}}catch(c){if(o=c instanceof Ke?c:new Ke("fora",c.message||String(c)),o.tipo==="cota"||o.tipo==="chave")throw o}throw o||new Ke("fora","Nenhum endere\xE7o respondeu.")}function Lp(n,t=null){return new Promise((e,i)=>{new Ul().parse(n,"",s=>{let o=s.scene;o.updateMatrixWorld(!0);let a=[];if(o.traverse(d=>{if(!d.isMesh||!d.geometry||!d.geometry.attributes.position)return;let m=d.geometry.clone();m.applyMatrix4(d.matrixWorld),m.index&&(m=m.toNonIndexed()),a.push(m.attributes.position.array)}),!a.length)return i(new Error("O modelo veio vazio."));let c=a.reduce((d,m)=>d+m.length,0),h=new Float32Array(c),f=0;for(let d of a)h.set(d,f),f+=d.length;for(let d=0;d<h.length;d+=3){let m=h[d+1],g=h[d+2];h[d+1]=-g,h[d+2]=m}if(t)for(let d=0;d<h.length;d+=3){let[m,g,x]=t(h[d],h[d+1],h[d+2]);h[d]=m,h[d+1]=g,h[d+2]=x}e(h)},s=>i(new Error("N\xE3o consegui ler o modelo 3D: "+(s&&s.message||s))))})}function Np(n,t,e=0,i=0){let s=Float32Array.from(n);if(i){let M=i*Math.PI/180,S=Math.cos(M),y=Math.sin(M);for(let v=0;v<s.length;v+=3){let w=s[v+1],P=s[v+2];s[v+1]=w*S-P*y,s[v+2]=w*y+P*S}}if(e){let M=new te().makeRotationZ(e*Math.PI/180).elements;for(let S=0;S<s.length;S+=3){let y=s[S],v=s[S+1];s[S]=M[0]*y+M[4]*v,s[S+1]=M[1]*y+M[5]*v}}let o=1/0,a=1/0,c=1/0,h=-1/0,f=-1/0,d=-1/0;for(let M=0;M<s.length;M+=3){let S=s[M],y=s[M+1],v=s[M+2];S<o&&(o=S),S>h&&(h=S),y<a&&(a=y),y>f&&(f=y),v<c&&(c=v),v>d&&(d=v)}let m=t/Math.max(1e-9,d-c),g=(o+h)/2,x=(a+f)/2;for(let M=0;M<s.length;M+=3)s[M]=(s[M]-g)*m,s[M+1]=(s[M+1]-x)*m,s[M+2]=(s[M+2]-c)*m;return{posicoes:s,medidas:[(h-o)*m,(f-a)*m,t]}}var _u,Ke,Gv,Vv,Xv,Dp=dn(()=>{Pp();_s();_u=class{constructor(t,e){this.host=t.replace(/\/$/,""),this.token=(e||"").trim(),this.sessao=Math.random().toString(36).slice(2,13)}cab(t){let e={};return t&&(e["Content-Type"]="application/json"),this.token&&(e.Authorization="Bearer "+this.token),e}async iniciar(){let t;try{t=await fetch(this.host+"/config",{cache:"no-store"})}catch{throw new Ke("fora","N\xE3o consegui falar com o servi\xE7o.")}if(!t.ok)throw new Ke("fora",`O servi\xE7o est\xE1 indispon\xEDvel agora (c\xF3digo ${t.status}).`);this.config=await t.json(),this.prefixo=this.config.api_prefix||""}url(t){return this.host+this.prefixo+t}fn(t){let e=this.config.dependencies||[];for(let i=0;i<e.length;i++)if(e[i].api_name===t)return e[i].id??i;throw new Ke("fora","O servi\xE7o mudou e n\xE3o tem mais a fun\xE7\xE3o esperada.")}async enviarArquivo(t,e){let i=new FormData;i.append("files",t,e);let s=await fetch(this.url("/upload"),{method:"POST",body:i,headers:this.cab(!1)});if(!s.ok)throw new Ke("fora",`Falha ao enviar a imagem (c\xF3digo ${s.status}).`);let[o]=await s.json();return{path:o,orig_name:e,meta:{_type:"gradio.FileData"}}}async chamar(t,e,i,s=480*1e3){let o=this.fn(t),a=await fetch(this.url("/queue/join"),{method:"POST",headers:this.cab(!0),body:JSON.stringify({data:e,fn_index:o,session_hash:this.sessao,event_data:null,trigger_id:null})});if(!a.ok)throw new Ke("fora",`O servi\xE7o recusou o pedido (c\xF3digo ${a.status}).`);let{event_id:c}=await a.json(),h=new AbortController,f=setTimeout(()=>h.abort(),s);try{let m=(await fetch(this.url("/queue/data?session_hash="+this.sessao),{signal:h.signal,cache:"no-store"})).body.getReader(),g=new TextDecoder,x="";for(;;){let{value:M,done:S}=await m.read();if(S)break;x+=g.decode(M,{stream:!0});let y=x.split(/\r?\n\r?\n/);x=y.pop();for(let v of y){let w=v.split(/\r?\n/).find(E=>E.startsWith("data:"));if(!w)continue;let P;try{P=JSON.parse(w.slice(5))}catch{continue}if(!(P.event_id&&P.event_id!==c)){if(P.msg==="estimation"){let E=(P.rank??0)+1;i(E>1?`Na fila: posi\xE7\xE3o ${E} de ${P.queue_size}\u2026`:"Come\xE7ando\u2026")}else if(P.msg==="process_starts")i("Gerando o modelo\u2026");else if(P.msg==="process_completed"){if(m.cancel().catch(()=>{}),P.success&&P.output&&P.output.data)return P.output.data;throw Ip(P.output&&P.output.error)}else if(P.msg==="unexpected_error")throw Ip(P.message)}}}throw new Ke("fora","O servi\xE7o fechou a conex\xE3o sem responder.")}catch(d){throw d.name==="AbortError"?new Ke("demora","O servi\xE7o demorou demais para responder."):d}finally{clearTimeout(f)}}},Ke=class extends Error{constructor(t,e){super(e),this.tipo=t}};Gv=[{nome:"tencent/Hunyuan3D-2",host:"https://tencent-hunyuan3d-2.hf.space",async gerar(n,t,e){return(await n.chamar("shape_generation",["",t,null,null,null,null,30,5,1234,256,!0,8e3,!0],e))[0]}}],Vv=[{nome:"Jose16062007/TripoSR",host:"https://jose16062007-triposr.hf.space",eixos:(n,t,e)=>[-e,t,n],async gerar(n,t,e){return(await n.chamar("professor",[t,256,.85],e))[0]}},{nome:"Pheerakarn/TripoSR",host:"https://pheerakarn-triposr.hf.space",async gerar(n,t,e){let i=await n.chamar("preprocess",[t,!0,.85],e);return(await n.chamar("generate",[i[0],256],e))[1]}},{nome:"stabilityai/TripoSR",host:"https://stabilityai-triposr.hf.space",async gerar(n,t,e){let i=await n.chamar("preprocess",[t,!0,.85],e);return(await n.chamar("generate",[i[0],256],e))[1]}}],Xv={hunyuan:Gv,tripo:Vv}});function xu(n){let t=n.reduce((a,c)=>a+c.posicoes.length/9,0),e=new ArrayBuffer(84+t*50),i=new DataView(e),s="Imagem para 3D - cellconsertos";for(let a=0;a<80;a++)i.setUint8(a,a<s.length?s.charCodeAt(a):32);i.setUint32(80,t,!0);let o=84;for(let{posicoes:a}of n)for(let c=0;c<a.length;c+=9){let h=a[c+3]-a[c],f=a[c+4]-a[c+1],d=a[c+5]-a[c+2],m=a[c+6]-a[c],g=a[c+7]-a[c+1],x=a[c+8]-a[c+2],M=f*x-d*g,S=d*m-h*x,y=h*g-f*m,v=Math.hypot(M,S,y)||1;i.setFloat32(o,M/v,!0),i.setFloat32(o+4,S/v,!0),i.setFloat32(o+8,y/v,!0),o+=12;for(let w=0;w<9;w++)i.setFloat32(o,a[c+w],!0),o+=4;i.setUint16(o,0,!0),o+=2}return new Blob([e],{type:"model/stl"})}function Wv(n,t,e){let i=new Map,s=[],o=[],a=(c,h,f)=>{let d=qi(c)+","+qi(h)+","+qi(f),m=i.get(d);return m===void 0&&(m=s.length,i.set(d,m),s.push(`<vertex x="${qi(c)}" y="${qi(h)}" z="${qi(f)}"/>`)),m};for(let c=0;c<e.length;c+=9){let h=a(e[c],e[c+1],e[c+2]),f=a(e[c+3],e[c+4],e[c+5]),d=a(e[c+6],e[c+7],e[c+8]);h!==f&&f!==d&&h!==d&&o.push(`<triangle v1="${h}" v2="${f}" v3="${d}"/>`)}return`<object id="${n}" name="${Op(t)}" type="model"><mesh><vertices>${s.join("")}</vertices><triangles>${o.join("")}</triangles></mesh></object>`}function yu(n){let t=1/0,e=1/0,i=-1/0,s=-1/0;for(let x of n)for(let M of x.partes){let S=M.posicoes;for(let y=0;y<S.length;y+=3)S[y]<t&&(t=S[y]),S[y]>i&&(i=S[y]),S[y+1]<e&&(e=S[y+1]),S[y+1]>s&&(s=S[y+1])}let o=128-(t+i)/2,a=128-(e+s)/2,c=[],h=[],f=1;for(let x of n){let M=[];for(let S of x.partes)S.posicoes.length&&(c.push(Wv(f,S.nome,S.posicoes)),M.push(`<component objectid="${f}"/>`),f++);M.length&&(c.push(`<object id="${f}" name="${Op(x.nome)}" type="model"><components>${M.join("")}</components></object>`),h.push(`<item objectid="${f}" transform="1 0 0 0 1 0 0 0 1 ${qi(o)} ${qi(a)} 0"/>`),f++)}let d=`<?xml version="1.0" encoding="UTF-8"?>
<model unit="millimeter" xml:lang="pt-BR" xmlns="http://schemas.microsoft.com/3dmanufacturing/core/2015/02"><metadata name="Application">Gerador Imagem para 3D</metadata><resources>`+c.join("")+"</resources><build>"+h.join("")+"</build></model>";return Zv([["[Content_Types].xml",`<?xml version="1.0" encoding="UTF-8"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="model" ContentType="application/vnd.ms-package.3dmanufacturing-3dmodel+xml"/></Types>`],["_rels/.rels",`<?xml version="1.0" encoding="UTF-8"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Target="/3D/3dmodel.model" Id="rel0" Type="http://schemas.microsoft.com/3dmanufacturing/2013/01/3dmodel"/></Relationships>`],["3D/3dmodel.model",d]],"model/3mf")}function qv(n){let t=4294967295;for(let e=0;e<n.length;e++)t=Yv[(t^n[e])&255]^t>>>8;return(t^4294967295)>>>0}function Zv(n,t){let e=new TextEncoder,i=[],s=[],o=0;for(let[h,f]of n){let d=e.encode(h),m=e.encode(f),g=qv(m),x=new DataView(new ArrayBuffer(30));x.setUint32(0,67324752,!0),x.setUint16(4,20,!0),x.setUint16(6,2048,!0),x.setUint16(8,0,!0),x.setUint32(14,g,!0),x.setUint32(18,m.length,!0),x.setUint32(22,m.length,!0),x.setUint16(26,d.length,!0),i.push(x,d,m);let M=new DataView(new ArrayBuffer(46));M.setUint32(0,33639248,!0),M.setUint16(4,20,!0),M.setUint16(6,20,!0),M.setUint16(8,2048,!0),M.setUint32(16,g,!0),M.setUint32(20,m.length,!0),M.setUint32(24,m.length,!0),M.setUint16(28,d.length,!0),M.setUint32(42,o,!0),s.push(M,d),o+=30+d.length+m.length}let a=s.reduce((h,f)=>h+f.byteLength,0),c=new DataView(new ArrayBuffer(22));return c.setUint32(0,101010256,!0),c.setUint16(8,n.length,!0),c.setUint16(10,n.length,!0),c.setUint32(12,a,!0),c.setUint32(16,o,!0),new Blob([...i,...s,c],{type:t})}function yo(n,t){let e=URL.createObjectURL(n),i=document.createElement("a");i.href=e,i.download=t,document.body.appendChild(i),i.click(),i.remove(),setTimeout(()=>URL.revokeObjectURL(e),5e3)}var Op,qi,Yv,Fp=dn(()=>{Op=n=>String(n).replace(/[<>&"]/g,t=>({"<":"&lt;",">":"&gt;","&":"&amp;",'"':"&quot;"})[t]),qi=n=>(Math.round(n*1e4)/1e4).toString();Yv=(()=>{let n=new Uint32Array(256);for(let t=0;t<256;t++){let e=t;for(let i=0;i<8;i++)e=e&1?3988292384^e>>>1:e>>>1;n[t]=e>>>0}return n})()});var fM=Iu(()=>{Zd();Dh();np();_p();yp();Dp();Fp();var he=n=>document.querySelector(n),Xp="imagem3d.v1",Su="imagem3d.chaveHF",vu=256,Jv={modo:"boneco",boneco:{altura:80,giro:0,tombar:0},litofania:{largura:100,espMin:.8,espMax:3,borda:3,inverter:!1,detalhe:.25},relevo:{largura:120,base:2,relevo:3,moldura:6,alturaMoldura:1,inverter:!1,suavizar:1,detalhe:.3},chaveiro:{largura:45,espessura:3,alturaDesenho:1,borda:2,furo:"centro",diametroFuro:4.5,paredeFuro:2.5,engrossar:.15},cortador:{tamanho:8,suavidade:2,corte:90,corteDetalhes:40,largura:70,altura:15,parede:1.6,lamina:.8,alturaLamina:3,aba:4,espAba:2,detalhes:!1,massa:6,profMarca:2,afastarMarcas:1.5,engrossar:.3},carimbo:{largura:50,relevoTipo:"linhas",formatoBase:"contorno",margem:3,espBase:6,alturaRelevo:2.5,cabo:"separado",diametroCabo:30,alturaCabo:30,folga:.2,engrossar:.25},vaso:{altura:150,boca:80,base:60,perfil:"bojudo",bojo:25,torcao:0,lateral:"ondas",nOndas:8,ampOndas:3,nFacetas:6,espiral:!1,parede:1.6,fundo:2},deteccao:{fundo:90,linhas:40},cores:{base:"#e8e9eb",desenho:"#00ae42",cabo:"#f0a030",boneco:"#d9d9d9"}};function Kv(){let n=structuredClone(Jv);try{let t=JSON.parse(localStorage.getItem(Xp)||"{}");for(let e of Object.keys(n))t[e]!=null&&(typeof n[e]=="object"?Object.assign(n[e],t[e]):n[e]=t[e])}catch{}return To.find(t=>t.id===n.modo)||(n.modo="boneco"),n}var Vl=()=>{try{localStorage.setItem(Xp,JSON.stringify(me))}catch{}},Un=n=>`<svg viewBox="0 0 24 24">${n}</svg>`,To=[{id:"boneco",nome:"Boneco 3D",icone:Un('<circle cx="12" cy="6" r="3.2"/><path d="M6 21v-4a6 6 0 0 1 12 0v4M9 13l-3 3M15 13l3 3"/>')},{id:"litofania",nome:"Litofania",icone:Un('<rect x="4" y="3" width="16" height="18" rx="1.5"/><path d="M4 16l5-5 4 4 3-3 4 4"/><circle cx="15.5" cy="8" r="1.6"/>')},{id:"chaveiro",nome:"Chaveiro",icone:Un('<circle cx="12" cy="5" r="2.3"/><path d="M12 7.3c-5 0-7 3.5-7 7s3 6.7 7 6.7 7-3.2 7-6.7-2-7-7-7z"/><path d="M9.5 14.5h5"/>')},{id:"relevo",nome:"Relevo",icone:Un('<rect x="3" y="4" width="18" height="16" rx="1.5"/><rect x="6.5" y="7.5" width="11" height="9"/><path d="M8 15l3-3 2 2 3-3"/>')},{id:"cortador",nome:"Cortador",icone:Un('<path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8-4.3-4.1 5.9-.9z"/>')},{id:"carimbo",nome:"Carimbo",icone:Un('<path d="M9 3h6v4a3 3 0 0 1-1 2.2V12h5a1 1 0 0 1 1 1v3H4v-3a1 1 0 0 1 1-1h5V9.2A3 3 0 0 1 9 7z"/><path d="M5 20h14"/>')},{id:"vaso",nome:"Vaso",icone:Un('<path d="M8.5 3h7M9.5 3v3c-3 2-4.5 4.5-4.5 8 0 4 2.5 7 7 7s7-3 7-7c0-3.5-1.5-6-4.5-8V3"/>')}],Au=n=>n!=="vaso",$v=n=>["chaveiro","carimbo"].includes(n),Wt=(n,t,e,i,s,o="mm",a={})=>({t:"n",id:n,rot:t,min:e,max:i,passo:s,un:o,...a}),Zi=(n,t,e,i={})=>({t:"o",id:n,rot:t,ops:e,...i}),zl=(n,t,e={})=>({t:"l",id:n,rot:t,...e}),Up=[[.4,"Normal"],[.25,"Alto"],[.18,"M\xE1ximo"]],jv={boneco:[Wt("altura","Altura do boneco",20,250,1),Wt("giro","Girar (de frente para a c\xE2mera)",-180,180,15,"\xB0"),Wt("tombar","Tombar (se vier deitado)",-180,180,90,"\xB0"),{t:"nota",txt:'Os modelos de IA n\xE3o t\xEAm a base reta: no Bambu Studio, use "Cortar" para aplainar os p\xE9s, ou ative os suportes.'}],litofania:[Wt("largura","Largura",30,250,1),Wt("espMin","Espessura m\xEDnima (partes claras)",.4,3,.1),Wt("espMax","Espessura m\xE1xima (partes escuras)",1,8,.1),Wt("borda","Borda",0,15,.5),Zi("detalhe","Detalhe",Up),zl("inverter","Inverter (negativo)"),{t:"nota",txt:"Imprima em p\xE9, com filamento branco, 100% de preenchimento e camada de 0,12 mm. A foto aparece quando h\xE1 luz atr\xE1s."}],relevo:[Wt("largura","Largura",30,250,1),Wt("base","Espessura da base",1,10,.2),Wt("relevo","Altura do relevo",.5,10,.1),Wt("suavizar","Suavizar",0,4,1,""),Wt("moldura","Largura da moldura (0 = sem)",0,20,.5),Wt("alturaMoldura","Moldura acima do relevo",0,5,.2,"mm",{se:n=>n.moldura>0}),Zi("detalhe","Detalhe",Up),zl("inverter","Partes claras ficam altas")],chaveiro:[Wt("largura","Largura do desenho",20,120,1),Wt("espessura","Espessura da base",1.5,8,.1),Wt("alturaDesenho","Altura das linhas (0 = sem)",0,3,.1),Wt("borda","Borda ao redor",0,8,.1),Zi("furo","Furo",[["centro","Em cima"],["esquerda","Esquerda"],["direita","Direita"],["nenhum","Sem furo"]],{n:4}),Wt("diametroFuro","Di\xE2metro do furo",2,10,.1,"mm",{se:n=>n.furo!=="nenhum"}),Wt("engrossar","Engrossar linhas",0,1,.05),{t:"nota",txt:"Base e linhas saem como partes separadas no 3MF: d\xE1 para usar duas cores no AMS."}],cortador:[Wt("tamanho","Tamanho final do biscoito (maior lado)",2,25,.1,"cm"),Wt("parede","Espessura da parede",.8,4,.1),Wt("altura","Altura da parede",8,30,.5),Wt("suavidade","Suavidade do contorno",0,10,1,""),Wt("corte","Ponto de corte do preto e branco",5,99,1,"%"),{t:"pb"},zl("detalhes","Marcar os detalhes de dentro na massa"),Wt("corteDetalhes","Ponto de corte dos detalhes",5,80,1,"%",{se:n=>n.detalhes}),Wt("engrossar","Engrossar os detalhes",0,1.5,.05,"mm",{se:n=>n.detalhes}),Wt("massa","Espessura da massa",2,15,.5,"mm",{se:n=>n.detalhes}),Wt("profMarca","Profundidade da marca",.5,5,.1,"mm",{se:n=>n.detalhes}),{t:"titulo",txt:"L\xE2mina e aba"},Wt("lamina","Espessura da l\xE2mina (corte)",.4,2,.1),Wt("alturaLamina","Altura da l\xE2mina",1,8,.5),Wt("aba","Largura da aba",0,12,.5),Wt("espAba","Espessura da aba",1,5,.2),{t:"nota",txt:"O ponto de corte decide o que \xE9 desenho (preto) e o que \xE9 fundo (branco); confira no quadrinho acima. Sai com a aba na mesa e a l\xE2mina para cima: imprime sem suporte. Para usar, vire: a aba fica por cima."}],carimbo:[Wt("largura","Largura do desenho",20,150,1),Zi("relevoTipo","O que fica em relevo",[["linhas","Linhas escuras"],["inteiro","Desenho inteiro"]],{n:2}),Zi("formatoBase","Formato da base",[["contorno","Contorno"],["retangulo","Ret\xE2ngulo"],["circulo","C\xEDrculo"]]),Wt("margem","Margem da base",0,15,.5),Wt("espBase","Espessura da base",3,15,.5),Wt("alturaRelevo","Altura do relevo",.5,6,.1),Wt("engrossar","Engrossar linhas",0,1.5,.05),Zi("cabo","Cabo",[["separado","Separado (encaixa)"],["junto","Junto (com suporte)"]],{n:2}),Wt("diametroCabo","Di\xE2metro do cabo",15,60,1),Wt("alturaCabo","Altura do cabo",10,80,1),Wt("folga","Folga do encaixe",0,.6,.05,"mm",{se:n=>n.cabo==="separado"}),{t:"nota",txt:"O desenho sai espelhado, para o carimbo ficar do jeito certo no papel."}],vaso:[Wt("altura","Altura",20,250,1),Wt("boca","Largura da boca",10,250,1),Wt("base","Largura da base",10,250,1),Zi("perfil","Formato do perfil",[["reto","Reto"],["bojudo","Bojudo"],["tulipa","Tulipa"],["garrafa","Garrafa"],["ampulheta","Ampulheta"]],{n:3}),Wt("bojo","Bojo (quanto o perfil curva)",0,60,1,"%",{se:n=>n.perfil!=="reto"}),Wt("torcao","Tor\xE7\xE3o",-360,360,5,"\xB0"),Zi("lateral","Lateral",[["liso","Lisa"],["ondas","Ondas"],["facetas","Facetas"]]),Wt("nOndas","N\xFAmero de ondas",2,40,1,"",{se:n=>n.lateral==="ondas"}),Wt("ampOndas","Altura das ondas",.5,10,.1,"mm",{se:n=>n.lateral==="ondas"}),Wt("nFacetas","N\xFAmero de facetas",3,24,1,"",{se:n=>n.lateral==="facetas"}),zl("espiral","Pronto para o modo vaso (espiral)"),Wt("parede","Espessura da parede",.8,6,.1,"mm",{se:n=>!n.espiral}),Wt("fundo","Espessura do fundo",.8,6,.1,"mm",{se:n=>!n.espiral})]},me=Kv(),vn=null,bu="",Le=null,Gl={},Xn={hunyuan:null,tripo:null},bo=!1;function vo(n,t,e,i=!0){let s=document.createElement("section");return s.className="grupo"+(i?" aberto":""),s.id="grupo-"+n,s.innerHTML=`<button class="grupo-cab"><span class="icone">${e}</span>${t}<span class="seta">\u25BE</span></button><div class="grupo-corpo"></div>`,s.querySelector(".grupo-cab").onclick=()=>s.classList.toggle("aberto"),he("#painel").appendChild(s),s.querySelector(".grupo-corpo")}function Qv(n,t,e){let i=document.createElement("div");i.className="campo",i.innerHTML=`<div class="rotulo"><b>${t.rot}</b></div>
        <div class="deslizante"><input type="range" min="${t.min}" max="${t.max}" step="${t.passo}">
        <label class="valor"><input type="number" inputmode="decimal" min="${t.min}" max="${t.max}" step="${t.passo}"><span>${t.un}</span></label></div>`;let s=i.querySelector("input[type=range]"),o=i.querySelector("input[type=number]"),a=()=>s.style.setProperty("--pct",(s.value-t.min)/(t.max-t.min)*100+"%"),c=()=>{s.value=n[t.id],o.value=n[t.id],a()};return c(),s.oninput=()=>{n[t.id]=+s.value,o.value=s.value,a(),e()},o.onchange=()=>{let h=parseFloat(String(o.value).replace(",","."));isFinite(h)||(h=n[t.id]),h=Math.min(t.max,Math.max(t.min,h)),n[t.id]=h,c(),e()},i}function tM(n,t,e){let i=document.createElement("div");i.className="campo",i.innerHTML=`<div class="rotulo"><b>${t.rot}</b></div><div class="opcoes" style="--n:${t.n||t.ops.length}"></div>`;let s=i.querySelector(".opcoes");for(let[o,a]of t.ops){let c=document.createElement("button");c.className="opcao"+(n[t.id]===o?" ativo":""),c.textContent=a,c.onclick=()=>{n[t.id]=o,s.querySelectorAll(".opcao").forEach(h=>h.classList.toggle("ativo",h===c)),e()},s.appendChild(c)}return i}function eM(n,t,e){let i=document.createElement("div");i.className="campo",i.innerHTML=`<label class="interruptor"><b style="font-weight:500">${t.rot}</b><input type="checkbox"><span class="trilho"></span></label>`;let s=i.querySelector("input");return s.checked=!!n[t.id],s.onchange=()=>{n[t.id]=s.checked,e()},i}function Wp(n,t,e,i){n.innerHTML="";let s=[],o=()=>s.forEach(([c,h])=>h.classList.toggle("oculto",!!(c.se&&!c.se(e)))),a=()=>{o(),i()};for(let c of t){let h;c.t==="n"?h=Qv(e,c,a):c.t==="o"?h=tM(e,c,a):c.t==="l"?h=eM(e,c,a):c.t==="pb"?(h=document.createElement("div"),h.className="campo",h.innerHTML='<div class="rotulo"><b>Pr\xE9via em preto e branco</b><span id="pb-info"></span></div><canvas id="pb" class="pb"></canvas>'):c.t==="titulo"?(h=document.createElement("div"),h.className="subtitulo-grupo",h.textContent=c.txt):(h=document.createElement("p"),h.className="nota",h.textContent=c.txt),s.push([c,h]),n.appendChild(h)}o()}var Mo={modo:Un('<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>'),imagem:Un('<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-9 9"/>'),ajustes:Un('<path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0"/><circle cx="16" cy="6" r="2"/><circle cx="10" cy="12" r="2"/><circle cx="18" cy="18" r="2"/>'),deteccao:Un('<circle cx="11" cy="11" r="6"/><path d="M20 20l-4.5-4.5"/>'),ia:Un('<path d="M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8z"/><path d="M18 15l.9 2.1 2.1.9-2.1.9L18 21l-.9-2.1-2.1-.9 2.1-.9z"/>')},Yp,Bp,Hl;function nM(){let n=vo("modo","O que fazer",Mo.modo),t=document.createElement("div");t.className="opcoes modos";for(let a of To){let c=document.createElement("button");c.className="opcao"+(me.modo===a.id?" ativo":""),c.dataset.modo=a.id,c.innerHTML=a.icone+a.nome,c.onclick=()=>qp(a.id),t.appendChild(c)}n.appendChild(t);let e=vo("imagem","Imagem",Mo.imagem);e.innerHTML=`
        <label class="soltar" id="soltar"><b>Escolher imagem</b>Toque aqui ou arraste um desenho/foto (JPG, PNG, WEBP)
            <input type="file" id="arquivo" accept="image/*" hidden></label>
        <div class="miniatura" id="miniatura" hidden><img alt=""><div class="info"><b></b><span></span></div></div>
        <div class="rodape-painel"><button class="btn-texto" id="exemplo">Usar o desenho de exemplo</button></div>`;let i=e.querySelector("#arquivo");i.onchange=()=>i.files[0]&&Mu(i.files[0]);let s=e.querySelector("#soltar");s.ondragover=a=>{a.preventDefault(),s.classList.add("arrastando")},s.ondragleave=()=>s.classList.remove("arrastando"),s.ondrop=a=>{a.preventDefault(),s.classList.remove("arrastando"),a.dataTransfer.files[0]&&Mu(a.dataTransfer.files[0])},e.querySelector("#exemplo").onclick=async()=>{let a=await fetch("exemplo.png");Mu(new File([await a.blob()],"exemplo.png",{type:"image/png"}))},Hl=vo("ia","Gerar com IA gr\xE1tis",Mo.ia),Hl.innerHTML=`
        <button class="btn btn-verde btn-largo" id="gerar-bonecos">Gerar os 2 bonecos</button>
        <p class="nota">A imagem \xE9 enviada para os servidores gratuitos do Hugging Face (Hunyuan3D-2 e TripoSR). Leva de 10 segundos a alguns minutos, conforme a fila. Funciona melhor com um personagem inteiro, de frente, sobre fundo liso.</p>
        <div class="campo"><div class="rotulo"><b>Chave do Hugging Face (opcional)</b></div>
            <input class="entrada chave" id="chave-hf" type="password" autocomplete="off" spellcheck="false" placeholder="hf_\u2026"></div>
        <p class="nota">Sem a chave, o uso gr\xE1tis acaba r\xE1pido. Com a chave (gr\xE1tis), a cota \xE9 da sua conta. Ela fica guardada s\xF3 neste aparelho.</p>
        <ol class="passos">
            <li>Crie uma conta gr\xE1tis em <a href="https://huggingface.co/join" target="_blank" rel="noopener">huggingface.co</a></li>
            <li>Abra <a href="https://huggingface.co/settings/tokens" target="_blank" rel="noopener">Settings \u2192 Access Tokens</a></li>
            <li>Create new token \u2192 tipo <b>Read</b> \u2192 copie e cole aqui</li>
        </ol>`;let o=Hl.querySelector("#chave-hf");o.value=localStorage.getItem(Su)||"",o.onchange=()=>{localStorage.setItem(Su,o.value.trim())},Hl.querySelector("#gerar-bonecos").onclick=lM,Yp=vo("ajustes","Ajustes",Mo.ajustes),Bp=vo("deteccao","Leitura do desenho",Mo.deteccao,!1),Wp(Bp,[Wt("fundo","Fundo: o que conta como branco",50,99,1,"%"),Wt("linhas","Linhas: o que conta como escuro",5,80,1,"%"),{t:"nota",txt:'Se o contorno pegar o fundo, diminua "Fundo". Se faltarem linhas, aumente "Linhas".'}],me.deteccao,()=>{Vl(),Eo()})}function qp(n){me.modo=n,Vl(),document.querySelectorAll(".opcoes.modos .opcao").forEach(t=>t.classList.toggle("ativo",t.dataset.modo===n)),Zp(),Eo(!0)}function Zp(){let n=me.modo;document.body.className="modo-"+n,he("#grupo-imagem").hidden=!Au(n),he("#grupo-ia").hidden=n!=="boneco",he("#grupo-deteccao").hidden=!$v(n),he("#grupo-ajustes .grupo-cab").childNodes[1].textContent="Ajustes \xB7 "+To.find(e=>e.id===n).nome,Wp(Yp,jv[n],me[n],()=>{Vl(),Eo()});let t=n==="boneco";he("#tela-unica").classList.toggle("visivel",!t),he("#tela-hunyuan").classList.toggle("visivel",t),he("#tela-tripo").classList.toggle("visivel",t),he("#acoes-topo").style.display=t?"none":"",t?(wi("hunyuan"),wi("tripo")):wi("unica")}function wi(n){return Gl[n]||(Gl[n]=new Pl(he("#tela-"+n+" .tela-3d"))),Gl[n]}async function Mu(n){try{vn=await Jd(n),bu=n.name||"imagem";let t=he("#miniatura");if(t.hidden=!1,t.querySelector("img").src=vn.toDataURL("image/png"),t.querySelector("b").textContent=bu,t.querySelector("span").textContent=`${vn.width} \xD7 ${vn.height} px`,me.modo==="boneco"){Xn.hunyuan=Xn.tripo=null;for(let e of["hunyuan","tripo"])wi(e).limpar(),Ms(e,'Imagem pronta. Toque em "Gerar os 2 bonecos".');wu()}Eo(!0)}catch(t){Cu(t.message||"N\xE3o consegui abrir essa imagem.")}}var kp=null;function Eo(n=!1){if(clearTimeout(kp),me.modo==="boneco"){Eu();return}he("#carregando").classList.add("visivel"),kp=setTimeout(()=>{try{rM(n)}catch(t){console.error(t),Le=null,Tu(),Ci(t.message||"Erro ao gerar","alerta")}he("#carregando").classList.remove("visivel")},30)}function iM(n,t,e=45e4){let i=vn.height/vn.width,s=t,o=Math.round(n/s)+1,a=Math.round(n*i/s)+1;return o*a>e&&(s*=Math.sqrt(o*a/e),o=Math.round(n/s)+1,a=Math.round(n*i/s)+1),{nx:Math.max(3,o),ny:Math.max(3,a),passo:n/(Math.max(3,o)-1)}}function zp(n,t=me.deteccao.fundo/100,e=!1){let i=$d(vn,t),s=e?Math.max(i.util||i.w,i.utilH||i.h):i.util||i.w,o=n/Math.max(1,s),a=i.w*o,c=Math.max(.12,a/700),h=Math.max(8,Math.round(a/c)),f=Math.max(8,Math.round(h*i.h/i.w)),d=Il(vn,h,f,i);return{img:{L:Rl(d),A:Nh(d),w:h,h:f},mmPorPx:a/h}}function sM(n,t,e){let i=document.getElementById("pb");if(!i)return;let{L:s,A:o,w:a,h:c}=n;i.width=a,i.height=c;let h=i.getContext("2d"),f=h.createImageData(a,c),d=0;for(let g=0;g<a*c;g++){let x=o[g]>.5&&s[g]<t,S=e!=null&&o[g]>.5&&s[g]<e?[0,174,66]:x?[20,20,22]:[255,255,255];x&&d++,f.data[g*4]=S[0],f.data[g*4+1]=S[1],f.data[g*4+2]=S[2],f.data[g*4+3]=255}h.putImageData(f,0,0);let m=document.getElementById("pb-info");m&&(m.textContent=d?"":"nada ficou preto")}function rM(n){let t=me.modo,e=me[t];if(Au(t)&&!vn){Le=null,Tu(),Ci("Escolha uma imagem",""),wi("unica").limpar();return}let i={limiarFundo:me.deteccao.fundo/100,limiarLinhas:me.deteccao.linhas/100};if(t==="litofania"||t==="relevo"){let{nx:s,ny:o,passo:a}=iM(e.largura,e.detalhe),c=Rl(Il(vn,s,o));t==="relevo"&&e.suavizar>0&&(c=go(c,s,o,1,e.suavizar));let h=t==="litofania"?tp(c,s,o,a,e):ep(c,s,o,a,e),f=t==="litofania"?"Litofania":"Relevo";Le={objetos:[{nome:f,partes:[{nome:f,cor:"base",posicoes:jd(h,s,o,a)}]}],avisos:[]}}else if(t==="cortador"){let s=e.corte/100,{img:o,mmPorPx:a}=zp(e.tamanho*10,s,!0);sM(o,s,e.detalhes?e.corteDetalhes/100:null),Le=mp(o,a,{...e,limiarFundo:s,limiarLinhas:e.corteDetalhes/100})}else if(t==="chaveiro"||t==="carimbo"){let{img:s,mmPorPx:o}=zp(e.largura),a={chaveiro:pp,carimbo:gp}[t];Le=a(s,o,{...e,...i})}else t==="vaso"&&(Le=xp({...e,bojo:e.bojo/100}));Tu(n)}function So(n){return n.flatMap(t=>t.partes).filter(t=>t.posicoes&&t.posicoes.length)}function oM(n){let t=1/0,e=1/0,i=1/0,s=-1/0,o=-1/0,a=-1/0;for(let{posicoes:c}of n)for(let h=0;h<c.length;h+=3)c[h]<t&&(t=c[h]),c[h]>s&&(s=c[h]),c[h+1]<e&&(e=c[h+1]),c[h+1]>o&&(o=c[h+1]),c[h+2]<i&&(i=c[h+2]),c[h+2]>a&&(a=c[h+2]);return[s-t,o-e,a-i]}var Ai=n=>(Math.round(n*10)/10).toString().replace(".",",");function Tu(n=!1){let t=!!(Le&&So(Le.objetos).length);if(he("#btn-stl").disabled=he("#btn-3mf").disabled=!t,aM(t?So(Le.objetos):[]),!t){he("#medidas").textContent="";return}let e=So(Le.objetos);wi("unica").mostrar(e.map(c=>({posicoes:c.posicoes,cor:me.cores[c.cor]||me.cores.base})),n);let[i,s,o]=oM(e),a=i>vu||s>vu||o>vu;he("#medidas").textContent=Le.biscoito?`Biscoito ${Ai(Le.biscoito[0]/10)} \xD7 ${Ai(Le.biscoito[1]/10)} cm \xB7 pe\xE7a ${Ai(i)} \xD7 ${Ai(s)} \xD7 ${Ai(o)} mm`:`${Ai(i)} \xD7 ${Ai(s)} \xD7 ${Ai(o)} mm`,he("#medidas").classList.toggle("grande",a),a?Ci("Maior que a mesa (256 mm)","alerta"):Le.avisos.length?Ci("Aten\xE7\xE3o","alerta"):Ci("\u2713 Pronto para imprimir","ok"),he("#selo").title=Le.avisos.join(`
`),Le.avisos.length&&Cu(Le.avisos.join(" "),!1,6e3)}function aM(n){let t=[...new Set(n.map(s=>s.cor))],e={base:me.modo==="cortador"?"Cortador":me.modo==="vaso"?"Vaso":"Base",desenho:me.modo==="cortador"?"Marcas":"Desenho",cabo:"Cabo"},i=he("#legenda");if(t.length<2){i.hidden=!0;return}i.hidden=!1,i.innerHTML='<div class="titulo-legenda">Cores da pr\xE9via</div>'+t.map(s=>`<label><input type="color" data-cor="${s}" value="${me.cores[s]}">${e[s]||s}</label>`).join(""),i.querySelectorAll("input").forEach(s=>s.oninput=()=>{me.cores[s.dataset.cor]=s.value,Vl(),wi("unica").mostrar(So(Le.objetos).map(o=>({posicoes:o.posicoes,cor:me.cores[o.cor]})))})}function Ms(n,t,e=""){let i=he("#tela-"+n+" .tela-estado");i.className="tela-estado"+(e?" "+e:""),i.innerHTML=e==="girando"?`<span class="girando"></span>${t}`:t}function Eu(){for(let t of["hunyuan","tripo"]){let e=Xn[t];if(!e)continue;let{posicoes:i,medidas:s}=Np(e.orig,me.boneco.altura,me.boneco.giro,me.boneco.tombar);e.posicoes=i,wi(t).mostrar([{posicoes:i,cor:me.cores.boneco}]),e.medidas=s}let n=Xn.hunyuan||Xn.tripo;if(n){let t=n.medidas;he("#medidas").textContent=`Altura ${Ai(t[2])} mm`,Ci("\u2713 Pronto para baixar","ok")}else if(!bo){he("#medidas").textContent="",Ci(vn?'Toque em "Gerar os 2 bonecos"':"Escolha uma imagem","");for(let t of["hunyuan","tripo"])vn||Ms(t,'Escolha uma imagem no painel e toque em "Gerar os 2 bonecos".')}wu()}function wu(){for(let t of["hunyuan","tripo"])document.querySelectorAll(`#tela-${t} [data-baixar]`).forEach(e=>e.disabled=!Xn[t]);let n=he("#gerar-bonecos");n&&(n.disabled=bo,n.textContent=bo?"Gerando\u2026":"Gerar os 2 bonecos")}async function lM(){if(!vn){Cu("Escolha uma imagem primeiro.");return}bo=!0,wu(),matchMedia("(max-width: 860px)").matches&&window.scrollTo({top:0,behavior:"smooth"}),Ci("Gerando\u2026","");let n=(he("#chave-hf").value||"").trim();localStorage.setItem(Su,n);let t=await Kd(vn,1024),e=async i=>{Xn[i]=null,wi(i).limpar(),Ms(i,"Come\xE7ando\u2026","girando");try{let s=await Rp(i,t,n,o=>Ms(i,o,"girando"));Ms(i,"Lendo o modelo\u2026","girando"),Xn[i]={orig:await Lp(s.buffer,s.eixos),espaco:s.espaco},Ms(i,""),Eu()}catch(s){console.error(i,s),Ms(i,s.message||"Falhou.","erro")}};await Promise.all([e("hunyuan"),e("tripo")]),bo=!1,Eu(),!Xn.hunyuan&&!Xn.tripo&&Ci("N\xE3o deu certo","alerta")}var Jp=()=>(bu||"").replace(/\.[^.]+$/,"").replace(/[^\w\-]+/g,"_").slice(0,40)||me.modo;function Hp(n){if(!Le)return;let t=`${To.find(e=>e.id===me.modo).nome.toLowerCase().replace(/\s+/g,"-")}${Au(me.modo)?"-"+Jp():""}`;n==="stl"?yo(xu(So(Le.objetos)),t+".stl"):yo(yu(Le.objetos.map(e=>({nome:e.nome,partes:e.partes.filter(i=>i.posicoes.length)}))),t+".3mf")}function cM(n,t){let e=Xn[n];if(!e)return;let i=`boneco-${n==="hunyuan"?"hunyuan3d":"triposr"}-${Jp()}`,s={nome:"Boneco",posicoes:e.posicoes};t==="stl"?yo(xu([s]),i+".stl"):yo(yu([{nome:"Boneco "+(n==="hunyuan"?"Hunyuan3D":"TripoSR"),partes:[s]}]),i+".3mf")}function Ci(n,t){let e=he("#selo");e.textContent=n,e.className="selo"+(t?" "+t:"")}var Gp;function Cu(n,t=!1,e=4500){let i=he("#aviso");i.textContent=n,i.className="aviso visivel"+(t?" ok":""),clearTimeout(Gp),Gp=setTimeout(()=>i.classList.remove("visivel"),e)}var hM=new URLSearchParams(location.search).has("embutido"),Vp=()=>{let n=decodeURIComponent(location.hash.slice(1));return To.find(t=>t.id===n)?n:null};function uM(){let n=Vp();n&&(me.modo=n),nM(),hM&&(he("#grupo-modo").hidden=!0),addEventListener("hashchange",()=>{let t=Vp();t&&t!==me.modo&&(qp(t),window.scrollTo(0,0))}),he("#btn-stl").dataset.curto="STL",he("#btn-3mf").dataset.curto="3MF",he("#btn-stl").onclick=()=>Hp("stl"),he("#btn-3mf").onclick=()=>Hp("3mf");for(let t of["hunyuan","tripo"])document.querySelectorAll(`#tela-${t} [data-baixar]`).forEach(e=>e.onclick=()=>cM(t,e.dataset.baixar));document.querySelectorAll(".vistas button").forEach(t=>t.onclick=()=>{t.dataset.vista!=="ajustar"&&document.querySelectorAll(".vistas button").forEach(e=>e.classList.toggle("ativo",e===t));for(let e of Object.values(Gl))e.vista(t.dataset.vista)}),matchMedia("(pointer: coarse)").matches&&(he("#ajuda").textContent="Um dedo gira \xB7 Dois dedos: zoom e mover"),Zp(),Eo(!0)}uM()});fM();})();

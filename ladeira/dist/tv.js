(()=>{var Xd=0,Eh=1,qd=2;var lu=1,Yd=2,fi=3,Fi=0,en=1,ge=2;var Li=0,Di=1,Hn=2,Th=3,Ah=4,$d=5,is=100,Zd=101,Qd=102,Rh=103,Ch=104,Jd=200,Kd=201,jd=202,tp=203,zc=204,Bc=205,ep=206,np=207,ip=208,sp=209,rp=210,ap=211,op=212,cp=213,lp=214,hp=0,fp=1,up=2,Fa=3,dp=4,pp=5,mp=6,gp=7,yo=0,xp=1,_p=2,Ui=0,vp=1,yp=2,Mp=3,Il=4,bp=5,Sp=6;var hu=300,Ws=301,Xs=302,kc=303,Hc=304,Mo=306,Oi=1e3,Bn=1001,Gc=1002,on=1003,Ph=1004;var ec=1005;var An=1006,wp=1007;var br=1008;var Ni=1009,Ep=1010,Tp=1011,Ll=1012,fu=1013,Pi=1014,Ii=1015,zi=1016,uu=1017,du=1018,as=1020,Ap=1021,kn=1023,Rp=1024,Cp=1025,os=1026,qs=1027,Pp=1028,pu=1029,Ip=1030,mu=1031,gu=1033,nc=33776,ic=33777,sc=33778,rc=33779,Ih=35840,Lh=35841,Dh=35842,Uh=35843,xu=36196,Nh=37492,Fh=37496,Oh=37808,zh=37809,Bh=37810,kh=37811,Hh=37812,Gh=37813,Vh=37814,Wh=37815,Xh=37816,qh=37817,Yh=37818,$h=37819,Zh=37820,Qh=37821,ac=36492,Jh=36494,Kh=36495,Lp=36283,jh=36284,tf=36285,ef=36286;var Oa=2300,za=2301,oc=2302,nf=2400,sf=2401,rf=2402;var _u=3e3,cs=3001,Dp=3200,Up=3201,Dl=0,Np=1,Rn="",Ue="srgb",gi="srgb-linear",Ul="display-p3",bo="display-p3-linear",Ba="linear",Re="srgb",ka="rec709",Ha="p3";var _s=7680;var af=519,Fp=512,Op=513,zp=514,vu=515,Bp=516,kp=517,Hp=518,Gp=519,Vc=35044,yu=35048;var of="300 es",Wc=1035,pi=2e3,Ga=2001,Bi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},je=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var cc=Math.PI/180,Xc=180/Math.PI;function mi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(je[i&255]+je[i>>8&255]+je[i>>16&255]+je[i>>24&255]+"-"+je[t&255]+je[t>>8&255]+"-"+je[t>>16&15|64]+je[t>>24&255]+"-"+je[e&63|128]+je[e>>8&255]+"-"+je[e>>16&255]+je[e>>24&255]+je[n&255]+je[n>>8&255]+je[n>>16&255]+je[n>>24&255]).toLowerCase()}function Qe(i,t,e){return Math.max(t,Math.min(e,i))}function Vp(i,t){return(i%t+t)%t}function lc(i,t,e){return(1-e)*i+e*t}function cf(i){return(i&i-1)===0&&i!==0}function qc(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function di(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function me(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var dt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Qe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ne=class i{constructor(t,e,n,s,r,a,o,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],f=n[7],u=n[2],p=n[5],m=n[8],x=s[0],g=s[3],d=s[6],S=s[1],_=s[4],y=s[7],b=s[2],M=s[5],w=s[8];return r[0]=a*x+o*S+c*b,r[3]=a*g+o*_+c*M,r[6]=a*d+o*y+c*w,r[1]=l*x+h*S+f*b,r[4]=l*g+h*_+f*M,r[7]=l*d+h*y+f*w,r[2]=u*x+p*S+m*b,r[5]=u*g+p*_+m*M,r[8]=u*d+p*y+m*w,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],f=h*a-o*l,u=o*c-h*r,p=l*r-a*c,m=e*f+n*u+s*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=f*x,t[1]=(s*l-h*n)*x,t[2]=(o*n-s*a)*x,t[3]=u*x,t[4]=(h*e-s*c)*x,t[5]=(s*r-o*e)*x,t[6]=p*x,t[7]=(n*c-l*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(hc.makeScale(t,e)),this}rotate(t){return this.premultiply(hc.makeRotation(-t)),this}translate(t,e){return this.premultiply(hc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},hc=new ne;function Mu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Va(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Wp(){let i=Va("canvas");return i.style.display="block",i}var lf={};function xr(i){i in lf||(lf[i]=!0,console.warn(i))}var hf=new ne().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),ff=new ne().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),ia={[gi]:{transfer:Ba,primaries:ka,toReference:i=>i,fromReference:i=>i},[Ue]:{transfer:Re,primaries:ka,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[bo]:{transfer:Ba,primaries:Ha,toReference:i=>i.applyMatrix3(ff),fromReference:i=>i.applyMatrix3(hf)},[Ul]:{transfer:Re,primaries:Ha,toReference:i=>i.convertSRGBToLinear().applyMatrix3(ff),fromReference:i=>i.applyMatrix3(hf).convertLinearToSRGB()}},Xp=new Set([gi,bo]),de={enabled:!0,_workingColorSpace:gi,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!Xp.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,t,e){if(this.enabled===!1||t===e||!t||!e)return i;let n=ia[t].toReference,s=ia[e].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,t){return this.convert(i,this._workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this._workingColorSpace)},getPrimaries:function(i){return ia[i].primaries},getTransfer:function(i){return i===Rn?Ba:ia[i].transfer}};function Gs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function fc(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var vs,Wa=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{vs===void 0&&(vs=Va("canvas")),vs.width=t.width,vs.height=t.height;let n=vs.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=vs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=Va("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Gs(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Gs(e[n]/255)*255):e[n]=Gs(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},qp=0,Xa=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:qp++}),this.uuid=mi(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(uc(s[a].image)):r.push(uc(s[a]))}else r=uc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function uc(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?Wa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Yp=0,Cn=class i extends Bi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Bn,s=Bn,r=An,a=br,o=kn,c=Ni,l=i.DEFAULT_ANISOTROPY,h=Rn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Yp++}),this.uuid=mi(),this.name="",this.source=new Xa(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new dt(0,0),this.repeat=new dt(1,1),this.center=new dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ne,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(xr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===cs?Ue:Rn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==hu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Oi:t.x=t.x-Math.floor(t.x);break;case Bn:t.x=t.x<0?0:1;break;case Gc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Oi:t.y=t.y-Math.floor(t.y);break;case Bn:t.y=t.y<0?0:1;break;case Gc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return xr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Ue?cs:_u}set encoding(t){xr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===cs?Ue:Rn}};Cn.DEFAULT_IMAGE=null;Cn.DEFAULT_MAPPING=hu;Cn.DEFAULT_ANISOTROPY=1;var $e=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],f=c[8],u=c[1],p=c[5],m=c[9],x=c[2],g=c[6],d=c[10];if(Math.abs(h-u)<.01&&Math.abs(f-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+x)<.1&&Math.abs(m+g)<.1&&Math.abs(l+p+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(l+1)/2,y=(p+1)/2,b=(d+1)/2,M=(h+u)/4,w=(f+x)/4,A=(m+g)/4;return _>y&&_>b?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=M/n,r=w/n):y>b?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=M/s,r=A/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=w/r,s=A/r),this.set(n,s,r,e),this}let S=Math.sqrt((g-m)*(g-m)+(f-x)*(f-x)+(u-h)*(u-h));return Math.abs(S)<.001&&(S=1),this.x=(g-m)/S,this.y=(f-x)/S,this.z=(u-h)/S,this.w=Math.acos((l+p+d-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Yc=class extends Bi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new $e(0,0,t,e),this.scissorTest=!1,this.viewport=new $e(0,0,t,e);let s={width:t,height:e,depth:1};n.encoding!==void 0&&(xr("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===cs?Ue:Rn),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:An,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new Cn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(t,e,n=1){(this.width!==t||this.height!==e||this.depth!==n)&&(this.width=t,this.height=e,this.depth=n,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Xa(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},vn=class extends Yc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},qa=class extends Cn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=Bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var $c=class extends Cn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=Bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Be=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],f=n[s+3],u=r[a+0],p=r[a+1],m=r[a+2],x=r[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f;return}if(o===1){t[e+0]=u,t[e+1]=p,t[e+2]=m,t[e+3]=x;return}if(f!==x||c!==u||l!==p||h!==m){let g=1-o,d=c*u+l*p+h*m+f*x,S=d>=0?1:-1,_=1-d*d;if(_>Number.EPSILON){let b=Math.sqrt(_),M=Math.atan2(b,d*S);g=Math.sin(g*M)/b,o=Math.sin(o*M)/b}let y=o*S;if(c=c*g+u*y,l=l*g+p*y,h=h*g+m*y,f=f*g+x*y,g===1-o){let b=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=b,l*=b,h*=b,f*=b}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],f=r[a],u=r[a+1],p=r[a+2],m=r[a+3];return t[e]=o*m+h*f+c*p-l*u,t[e+1]=c*m+h*u+l*f-o*p,t[e+2]=l*m+h*p+o*u-c*f,t[e+3]=h*m-o*f-c*u-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),f=o(r/2),u=c(n/2),p=c(s/2),m=c(r/2);switch(a){case"XYZ":this._x=u*h*f+l*p*m,this._y=l*p*f-u*h*m,this._z=l*h*m+u*p*f,this._w=l*h*f-u*p*m;break;case"YXZ":this._x=u*h*f+l*p*m,this._y=l*p*f-u*h*m,this._z=l*h*m-u*p*f,this._w=l*h*f+u*p*m;break;case"ZXY":this._x=u*h*f-l*p*m,this._y=l*p*f+u*h*m,this._z=l*h*m+u*p*f,this._w=l*h*f-u*p*m;break;case"ZYX":this._x=u*h*f-l*p*m,this._y=l*p*f+u*h*m,this._z=l*h*m-u*p*f,this._w=l*h*f+u*p*m;break;case"YZX":this._x=u*h*f+l*p*m,this._y=l*p*f+u*h*m,this._z=l*h*m-u*p*f,this._w=l*h*f-u*p*m;break;case"XZY":this._x=u*h*f-l*p*m,this._y=l*p*f-u*h*m,this._z=l*h*m+u*p*f,this._w=l*h*f+u*p*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],f=e[10],u=n+o+f;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(a-s)*p}else if(n>o&&n>f){let p=2*Math.sqrt(1+n-o-f);this._w=(h-c)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+l)/p}else if(o>f){let p=2*Math.sqrt(1+o-n-f);this._w=(r-l)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+f-n-o);this._w=(a-s)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Qe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let p=1-e;return this._w=p*a+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),f=Math.sin((1-e)*h)/l,u=Math.sin(e*h)/l;return this._w=a*f+this._w*u,this._x=n*f+this._x*u,this._y=s*f+this._y*u,this._z=r*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=Math.random(),e=Math.sqrt(1-t),n=Math.sqrt(t),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(e*Math.cos(s),n*Math.sin(r),n*Math.cos(r),e*Math.sin(s))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(uf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(uf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),h=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+c*l+a*f-o*h,this.y=n+c*h+o*l-r*f,this.z=s+c*f+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return dc.copy(this).projectOnVector(t),this.sub(dc)}reflect(t){return this.sub(dc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Qe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=(Math.random()-.5)*2,e=Math.random()*Math.PI*2,n=Math.sqrt(1-t**2);return this.x=n*Math.cos(e),this.y=n*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},dc=new G,uf=new Be,xi=class{constructor(t=new G(1/0,1/0,1/0),e=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Fn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Fn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Fn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Fn):Fn.fromBufferAttribute(r,a),Fn.applyMatrix4(t.matrixWorld),this.expandByPoint(Fn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),sa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),sa.copy(n.boundingBox)),sa.applyMatrix4(t.matrixWorld),this.union(sa)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,Fn),Fn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(cr),ra.subVectors(this.max,cr),ys.subVectors(t.a,cr),Ms.subVectors(t.b,cr),bs.subVectors(t.c,cr),Ei.subVectors(Ms,ys),Ti.subVectors(bs,Ms),Ki.subVectors(ys,bs);let e=[0,-Ei.z,Ei.y,0,-Ti.z,Ti.y,0,-Ki.z,Ki.y,Ei.z,0,-Ei.x,Ti.z,0,-Ti.x,Ki.z,0,-Ki.x,-Ei.y,Ei.x,0,-Ti.y,Ti.x,0,-Ki.y,Ki.x,0];return!pc(e,ys,Ms,bs,ra)||(e=[1,0,0,0,1,0,0,0,1],!pc(e,ys,Ms,bs,ra))?!1:(aa.crossVectors(Ei,Ti),e=[aa.x,aa.y,aa.z],pc(e,ys,Ms,bs,ra))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Fn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Fn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ai),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},ai=[new G,new G,new G,new G,new G,new G,new G,new G],Fn=new G,sa=new xi,ys=new G,Ms=new G,bs=new G,Ei=new G,Ti=new G,Ki=new G,cr=new G,ra=new G,aa=new G,ji=new G;function pc(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ji.fromArray(i,r);let o=s.x*Math.abs(ji.x)+s.y*Math.abs(ji.y)+s.z*Math.abs(ji.z),c=t.dot(ji),l=e.dot(ji),h=n.dot(ji);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var $p=new xi,lr=new G,mc=new G,_i=class{constructor(t=new G,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):$p.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;lr.subVectors(t,this.center);let e=lr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(lr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(mc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(lr.copy(t.center).add(mc)),this.expandByPoint(lr.copy(t.center).sub(mc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},oi=new G,gc=new G,oa=new G,Ai=new G,xc=new G,ca=new G,_c=new G,Sr=class{constructor(t=new G,e=new G(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,oi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=oi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(oi.copy(this.origin).addScaledVector(this.direction,e),oi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){gc.copy(t).add(e).multiplyScalar(.5),oa.copy(e).sub(t).normalize(),Ai.copy(this.origin).sub(gc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(oa),o=Ai.dot(this.direction),c=-Ai.dot(oa),l=Ai.lengthSq(),h=Math.abs(1-a*a),f,u,p,m;if(h>0)if(f=a*c-o,u=a*o-c,m=r*h,f>=0)if(u>=-m)if(u<=m){let x=1/h;f*=x,u*=x,p=f*(f+a*u+2*o)+u*(a*f+u+2*c)+l}else u=r,f=Math.max(0,-(a*u+o)),p=-f*f+u*(u+2*c)+l;else u=-r,f=Math.max(0,-(a*u+o)),p=-f*f+u*(u+2*c)+l;else u<=-m?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-c),r),p=-f*f+u*(u+2*c)+l):u<=m?(f=0,u=Math.min(Math.max(-r,-c),r),p=u*(u+2*c)+l):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-c),r),p=-f*f+u*(u+2*c)+l);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),p=-f*f+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(gc).addScaledVector(oa,u),p}intersectSphere(t,e){oi.subVectors(t.center,this.origin);let n=oi.dot(this.direction),s=oi.dot(oi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-u.z)*f,c=(t.max.z-u.z)*f):(o=(t.max.z-u.z)*f,c=(t.min.z-u.z)*f),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,oi)!==null}intersectTriangle(t,e,n,s,r){xc.subVectors(e,t),ca.subVectors(n,t),_c.crossVectors(xc,ca);let a=this.direction.dot(_c),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Ai.subVectors(this.origin,t);let c=o*this.direction.dot(ca.crossVectors(Ai,ca));if(c<0)return null;let l=o*this.direction.dot(xc.cross(Ai));if(l<0||c+l>a)return null;let h=-o*Ai.dot(_c);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},le=class i{constructor(t,e,n,s,r,a,o,c,l,h,f,u,p,m,x,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,h,f,u,p,m,x,g)}set(t,e,n,s,r,a,o,c,l,h,f,u,p,m,x,g){let d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=r,d[5]=a,d[9]=o,d[13]=c,d[2]=l,d[6]=h,d[10]=f,d[14]=u,d[3]=p,d[7]=m,d[11]=x,d[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Ss.setFromMatrixColumn(t,0).length(),r=1/Ss.setFromMatrixColumn(t,1).length(),a=1/Ss.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=a*h,p=a*f,m=o*h,x=o*f;e[0]=c*h,e[4]=-c*f,e[8]=l,e[1]=p+m*l,e[5]=u-x*l,e[9]=-o*c,e[2]=x-u*l,e[6]=m+p*l,e[10]=a*c}else if(t.order==="YXZ"){let u=c*h,p=c*f,m=l*h,x=l*f;e[0]=u+x*o,e[4]=m*o-p,e[8]=a*l,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=p*o-m,e[6]=x+u*o,e[10]=a*c}else if(t.order==="ZXY"){let u=c*h,p=c*f,m=l*h,x=l*f;e[0]=u-x*o,e[4]=-a*f,e[8]=m+p*o,e[1]=p+m*o,e[5]=a*h,e[9]=x-u*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let u=a*h,p=a*f,m=o*h,x=o*f;e[0]=c*h,e[4]=m*l-p,e[8]=u*l+x,e[1]=c*f,e[5]=x*l+u,e[9]=p*l-m,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let u=a*c,p=a*l,m=o*c,x=o*l;e[0]=c*h,e[4]=x-u*f,e[8]=m*f+p,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=p*f+m,e[10]=u-x*f}else if(t.order==="XZY"){let u=a*c,p=a*l,m=o*c,x=o*l;e[0]=c*h,e[4]=-f,e[8]=l*h,e[1]=u*f+x,e[5]=a*h,e[9]=p*f-m,e[2]=m*f-p,e[6]=o*h,e[10]=x*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Zp,t,Qp)}lookAt(t,e,n){let s=this.elements;return xn.subVectors(t,e),xn.lengthSq()===0&&(xn.z=1),xn.normalize(),Ri.crossVectors(n,xn),Ri.lengthSq()===0&&(Math.abs(n.z)===1?xn.x+=1e-4:xn.z+=1e-4,xn.normalize(),Ri.crossVectors(n,xn)),Ri.normalize(),la.crossVectors(xn,Ri),s[0]=Ri.x,s[4]=la.x,s[8]=xn.x,s[1]=Ri.y,s[5]=la.y,s[9]=xn.y,s[2]=Ri.z,s[6]=la.z,s[10]=xn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],f=n[5],u=n[9],p=n[13],m=n[2],x=n[6],g=n[10],d=n[14],S=n[3],_=n[7],y=n[11],b=n[15],M=s[0],w=s[4],A=s[8],v=s[12],E=s[1],R=s[5],N=s[9],H=s[13],T=s[2],P=s[6],O=s[10],V=s[14],X=s[3],q=s[7],L=s[11],B=s[15];return r[0]=a*M+o*E+c*T+l*X,r[4]=a*w+o*R+c*P+l*q,r[8]=a*A+o*N+c*O+l*L,r[12]=a*v+o*H+c*V+l*B,r[1]=h*M+f*E+u*T+p*X,r[5]=h*w+f*R+u*P+p*q,r[9]=h*A+f*N+u*O+p*L,r[13]=h*v+f*H+u*V+p*B,r[2]=m*M+x*E+g*T+d*X,r[6]=m*w+x*R+g*P+d*q,r[10]=m*A+x*N+g*O+d*L,r[14]=m*v+x*H+g*V+d*B,r[3]=S*M+_*E+y*T+b*X,r[7]=S*w+_*R+y*P+b*q,r[11]=S*A+_*N+y*O+b*L,r[15]=S*v+_*H+y*V+b*B,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],f=t[6],u=t[10],p=t[14],m=t[3],x=t[7],g=t[11],d=t[15];return m*(+r*c*f-s*l*f-r*o*u+n*l*u+s*o*p-n*c*p)+x*(+e*c*p-e*l*u+r*a*u-s*a*p+s*l*h-r*c*h)+g*(+e*l*f-e*o*p-r*a*f+n*a*p+r*o*h-n*l*h)+d*(-s*o*h-e*c*f+e*o*u+s*a*f-n*a*u+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],f=t[9],u=t[10],p=t[11],m=t[12],x=t[13],g=t[14],d=t[15],S=f*g*l-x*u*l+x*c*p-o*g*p-f*c*d+o*u*d,_=m*u*l-h*g*l-m*c*p+a*g*p+h*c*d-a*u*d,y=h*x*l-m*f*l+m*o*p-a*x*p-h*o*d+a*f*d,b=m*f*c-h*x*c-m*o*u+a*x*u+h*o*g-a*f*g,M=e*S+n*_+s*y+r*b;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/M;return t[0]=S*w,t[1]=(x*u*r-f*g*r-x*s*p+n*g*p+f*s*d-n*u*d)*w,t[2]=(o*g*r-x*c*r+x*s*l-n*g*l-o*s*d+n*c*d)*w,t[3]=(f*c*r-o*u*r-f*s*l+n*u*l+o*s*p-n*c*p)*w,t[4]=_*w,t[5]=(h*g*r-m*u*r+m*s*p-e*g*p-h*s*d+e*u*d)*w,t[6]=(m*c*r-a*g*r-m*s*l+e*g*l+a*s*d-e*c*d)*w,t[7]=(a*u*r-h*c*r+h*s*l-e*u*l-a*s*p+e*c*p)*w,t[8]=y*w,t[9]=(m*f*r-h*x*r-m*n*p+e*x*p+h*n*d-e*f*d)*w,t[10]=(a*x*r-m*o*r+m*n*l-e*x*l-a*n*d+e*o*d)*w,t[11]=(h*o*r-a*f*r-h*n*l+e*f*l+a*n*p-e*o*p)*w,t[12]=b*w,t[13]=(h*x*s-m*f*s+m*n*u-e*x*u-h*n*g+e*f*g)*w,t[14]=(m*o*s-a*x*s-m*n*c+e*x*c+a*n*g-e*o*g)*w,t[15]=(a*f*s-h*o*s+h*n*c-e*f*c-a*n*u+e*o*u)*w,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,f=o+o,u=r*l,p=r*h,m=r*f,x=a*h,g=a*f,d=o*f,S=c*l,_=c*h,y=c*f,b=n.x,M=n.y,w=n.z;return s[0]=(1-(x+d))*b,s[1]=(p+y)*b,s[2]=(m-_)*b,s[3]=0,s[4]=(p-y)*M,s[5]=(1-(u+d))*M,s[6]=(g+S)*M,s[7]=0,s[8]=(m+_)*w,s[9]=(g-S)*w,s[10]=(1-(u+x))*w,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Ss.set(s[0],s[1],s[2]).length(),a=Ss.set(s[4],s[5],s[6]).length(),o=Ss.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],On.copy(this);let l=1/r,h=1/a,f=1/o;return On.elements[0]*=l,On.elements[1]*=l,On.elements[2]*=l,On.elements[4]*=h,On.elements[5]*=h,On.elements[6]*=h,On.elements[8]*=f,On.elements[9]*=f,On.elements[10]*=f,e.setFromRotationMatrix(On),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=pi){let c=this.elements,l=2*r/(e-t),h=2*r/(n-s),f=(e+t)/(e-t),u=(n+s)/(n-s),p,m;if(o===pi)p=-(a+r)/(a-r),m=-2*a*r/(a-r);else if(o===Ga)p=-a/(a-r),m=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=pi){let c=this.elements,l=1/(e-t),h=1/(n-s),f=1/(a-r),u=(e+t)*l,p=(n+s)*h,m,x;if(o===pi)m=(a+r)*f,x=-2*f;else if(o===Ga)m=r*f,x=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-u,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=x,c[14]=-m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ss=new G,On=new le,Zp=new G(0,0,0),Qp=new G(1,1,1),Ri=new G,la=new G,xn=new G,df=new le,pf=new Be,yn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],f=s[2],u=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Qe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Qe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Qe(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Qe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return df.makeRotationFromQuaternion(t),this.setFromRotationMatrix(df,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return pf.setFromEuler(this),this.setFromQuaternion(pf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};yn.DEFAULT_ORDER="XYZ";var Ya=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Jp=0,mf=new G,ws=new Be,ci=new le,ha=new G,hr=new G,Kp=new G,jp=new Be,gf=new G(1,0,0),xf=new G(0,1,0),_f=new G(0,0,1),t0={type:"added"},e0={type:"removed"},Le=class i extends Bi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Jp++}),this.uuid=mi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new G,e=new yn,n=new Be,s=new G(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new le},normalMatrix:{value:new ne}}),this.matrix=new le,this.matrixWorld=new le,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ya,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ws.setFromAxisAngle(t,e),this.quaternion.multiply(ws),this}rotateOnWorldAxis(t,e){return ws.setFromAxisAngle(t,e),this.quaternion.premultiply(ws),this}rotateX(t){return this.rotateOnAxis(gf,t)}rotateY(t){return this.rotateOnAxis(xf,t)}rotateZ(t){return this.rotateOnAxis(_f,t)}translateOnAxis(t,e){return mf.copy(t).applyQuaternion(this.quaternion),this.position.add(mf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(gf,t)}translateY(t){return this.translateOnAxis(xf,t)}translateZ(t){return this.translateOnAxis(_f,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ci.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ha.copy(t):ha.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),hr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ci.lookAt(hr,ha,this.up):ci.lookAt(ha,hr,this.up),this.quaternion.setFromRotationMatrix(ci),s&&(ci.extractRotation(s.matrixWorld),ws.setFromRotationMatrix(ci),this.quaternion.premultiply(ws.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(t0)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(e0)),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ci.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ci.multiply(t.parent.matrixWorld)),t.applyMatrix4(ci),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hr,t,Kp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hr,jp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++){let r=e[n];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++){let o=s[r];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),f=a(t.shapes),u=a(t.skeletons),p=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Le.DEFAULT_UP=new G(0,1,0);Le.DEFAULT_MATRIX_AUTO_UPDATE=!0;Le.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var zn=new G,li=new G,vc=new G,hi=new G,Es=new G,Ts=new G,vf=new G,yc=new G,Mc=new G,bc=new G,fa=!1,rs=class i{constructor(t=new G,e=new G,n=new G){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),zn.subVectors(t,e),s.cross(zn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){zn.subVectors(s,e),li.subVectors(n,e),vc.subVectors(t,e);let a=zn.dot(zn),o=zn.dot(li),c=zn.dot(vc),l=li.dot(li),h=li.dot(vc),f=a*l-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,p=(l*c-o*h)*u,m=(a*h-o*c)*u;return r.set(1-p-m,m,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,hi)===null?!1:hi.x>=0&&hi.y>=0&&hi.x+hi.y<=1}static getUV(t,e,n,s,r,a,o,c){return fa===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),fa=!0),this.getInterpolation(t,e,n,s,r,a,o,c)}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,hi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,hi.x),c.addScaledVector(a,hi.y),c.addScaledVector(o,hi.z),c)}static isFrontFacing(t,e,n,s){return zn.subVectors(n,e),li.subVectors(t,e),zn.cross(li).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return zn.subVectors(this.c,this.b),li.subVectors(this.a,this.b),zn.cross(li).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,n,s,r){return fa===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),fa=!0),i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Es.subVectors(s,n),Ts.subVectors(r,n),yc.subVectors(t,n);let c=Es.dot(yc),l=Ts.dot(yc);if(c<=0&&l<=0)return e.copy(n);Mc.subVectors(t,s);let h=Es.dot(Mc),f=Ts.dot(Mc);if(h>=0&&f<=h)return e.copy(s);let u=c*f-h*l;if(u<=0&&c>=0&&h<=0)return a=c/(c-h),e.copy(n).addScaledVector(Es,a);bc.subVectors(t,r);let p=Es.dot(bc),m=Ts.dot(bc);if(m>=0&&p<=m)return e.copy(r);let x=p*l-c*m;if(x<=0&&l>=0&&m<=0)return o=l/(l-m),e.copy(n).addScaledVector(Ts,o);let g=h*m-p*f;if(g<=0&&f-h>=0&&p-m>=0)return vf.subVectors(r,s),o=(f-h)/(f-h+(p-m)),e.copy(s).addScaledVector(vf,o);let d=1/(g+x+u);return a=x*d,o=u*d,e.copy(n).addScaledVector(Es,a).addScaledVector(Ts,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},bu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ci={h:0,s:0,l:0},ua={h:0,s:0,l:0};function Sc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Lt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ue){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,de.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=de.workingColorSpace){return this.r=t,this.g=e,this.b=n,de.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=de.workingColorSpace){if(t=Vp(t,1),e=Qe(e,0,1),n=Qe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Sc(a,r,t+1/3),this.g=Sc(a,r,t),this.b=Sc(a,r,t-1/3)}return de.toWorkingColorSpace(this,s),this}setStyle(t,e=Ue){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ue){let n=bu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Gs(t.r),this.g=Gs(t.g),this.b=Gs(t.b),this}copyLinearToSRGB(t){return this.r=fc(t.r),this.g=fc(t.g),this.b=fc(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ue){return de.fromWorkingColorSpace(tn.copy(this),t),Math.round(Qe(tn.r*255,0,255))*65536+Math.round(Qe(tn.g*255,0,255))*256+Math.round(Qe(tn.b*255,0,255))}getHexString(t=Ue){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=de.workingColorSpace){de.fromWorkingColorSpace(tn.copy(this),e);let n=tn.r,s=tn.g,r=tn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let f=a-o;switch(l=h<=.5?f/(a+o):f/(2-a-o),a){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=de.workingColorSpace){return de.fromWorkingColorSpace(tn.copy(this),e),t.r=tn.r,t.g=tn.g,t.b=tn.b,t}getStyle(t=Ue){de.fromWorkingColorSpace(tn.copy(this),t);let e=tn.r,n=tn.g,s=tn.b;return t!==Ue?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ci),this.setHSL(Ci.h+t,Ci.s+e,Ci.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ci),t.getHSL(ua);let n=lc(Ci.h,ua.h,e),s=lc(Ci.s,ua.s,e),r=lc(Ci.l,ua.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},tn=new Lt;Lt.NAMES=bu;var n0=0,Gn=class extends Bi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:n0++}),this.uuid=mi(),this.name="",this.type="Material",this.blending=Di,this.side=Fi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=zc,this.blendDst=Bc,this.blendEquation=is,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Lt(0,0,0),this.blendAlpha=0,this.depthFunc=Fa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=af,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_s,this.stencilZFail=_s,this.stencilZPass=_s,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Di&&(n.blending=this.blending),this.side!==Fi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==zc&&(n.blendSrc=this.blendSrc),this.blendDst!==Bc&&(n.blendDst=this.blendDst),this.blendEquation!==is&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Fa&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==af&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==_s&&(n.stencilFail=this.stencilFail),this.stencilZFail!==_s&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==_s&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ze=class extends Gn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=yo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var ke=new G,da=new dt,xe=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Vc,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Ii,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)da.fromBufferAttribute(this,e),da.applyMatrix3(t),this.setXY(e,da.x,da.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix3(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix4(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyNormalMatrix(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.transformDirection(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=di(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=me(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=di(e,this.array)),e}setX(t,e){return this.normalized&&(e=me(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=di(e,this.array)),e}setY(t,e){return this.normalized&&(e=me(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=di(e,this.array)),e}setZ(t,e){return this.normalized&&(e=me(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=di(e,this.array)),e}setW(t,e){return this.normalized&&(e=me(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=me(e,this.array),n=me(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=me(e,this.array),n=me(n,this.array),s=me(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=me(e,this.array),n=me(n,this.array),s=me(s,this.array),r=me(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Vc&&(t.usage=this.usage),t}};var $a=class extends xe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Za=class extends xe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var At=class extends xe{constructor(t,e,n){super(new Float32Array(t),e,n)}};var i0=0,Tn=new le,wc=new Le,As=new G,_n=new xi,fr=new xi,Ye=new G,Qt=class i extends Bi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:i0++}),this.uuid=mi(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Mu(t)?Za:$a)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ne().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Tn.makeRotationFromQuaternion(t),this.applyMatrix4(Tn),this}rotateX(t){return Tn.makeRotationX(t),this.applyMatrix4(Tn),this}rotateY(t){return Tn.makeRotationY(t),this.applyMatrix4(Tn),this}rotateZ(t){return Tn.makeRotationZ(t),this.applyMatrix4(Tn),this}translate(t,e,n){return Tn.makeTranslation(t,e,n),this.applyMatrix4(Tn),this}scale(t,e,n){return Tn.makeScale(t,e,n),this.applyMatrix4(Tn),this}lookAt(t){return wc.lookAt(t),wc.updateMatrix(),this.applyMatrix4(wc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(As).negate(),this.translate(As.x,As.y,As.z),this}setFromPoints(t){let e=[];for(let n=0,s=t.length;n<s;n++){let r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new At(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];_n.setFromBufferAttribute(r),this.morphTargetsRelative?(Ye.addVectors(this.boundingBox.min,_n.min),this.boundingBox.expandByPoint(Ye),Ye.addVectors(this.boundingBox.max,_n.max),this.boundingBox.expandByPoint(Ye)):(this.boundingBox.expandByPoint(_n.min),this.boundingBox.expandByPoint(_n.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _i);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new G,1/0);return}if(t){let n=this.boundingSphere.center;if(_n.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];fr.setFromBufferAttribute(o),this.morphTargetsRelative?(Ye.addVectors(_n.min,fr.min),_n.expandByPoint(Ye),Ye.addVectors(_n.max,fr.max),_n.expandByPoint(Ye)):(_n.expandByPoint(fr.min),_n.expandByPoint(fr.max))}_n.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Ye.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ye));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Ye.fromBufferAttribute(o,l),c&&(As.fromBufferAttribute(t,l),Ye.add(As)),s=Math.max(s,n.distanceToSquared(Ye))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.array,s=e.position.array,r=e.normal.array,a=e.uv.array,o=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new xe(new Float32Array(4*o),4));let c=this.getAttribute("tangent").array,l=[],h=[];for(let E=0;E<o;E++)l[E]=new G,h[E]=new G;let f=new G,u=new G,p=new G,m=new dt,x=new dt,g=new dt,d=new G,S=new G;function _(E,R,N){f.fromArray(s,E*3),u.fromArray(s,R*3),p.fromArray(s,N*3),m.fromArray(a,E*2),x.fromArray(a,R*2),g.fromArray(a,N*2),u.sub(f),p.sub(f),x.sub(m),g.sub(m);let H=1/(x.x*g.y-g.x*x.y);isFinite(H)&&(d.copy(u).multiplyScalar(g.y).addScaledVector(p,-x.y).multiplyScalar(H),S.copy(p).multiplyScalar(x.x).addScaledVector(u,-g.x).multiplyScalar(H),l[E].add(d),l[R].add(d),l[N].add(d),h[E].add(S),h[R].add(S),h[N].add(S))}let y=this.groups;y.length===0&&(y=[{start:0,count:n.length}]);for(let E=0,R=y.length;E<R;++E){let N=y[E],H=N.start,T=N.count;for(let P=H,O=H+T;P<O;P+=3)_(n[P+0],n[P+1],n[P+2])}let b=new G,M=new G,w=new G,A=new G;function v(E){w.fromArray(r,E*3),A.copy(w);let R=l[E];b.copy(R),b.sub(w.multiplyScalar(w.dot(R))).normalize(),M.crossVectors(A,R);let H=M.dot(h[E])<0?-1:1;c[E*4]=b.x,c[E*4+1]=b.y,c[E*4+2]=b.z,c[E*4+3]=H}for(let E=0,R=y.length;E<R;++E){let N=y[E],H=N.start,T=N.count;for(let P=H,O=H+T;P<O;P+=3)v(n[P+0]),v(n[P+1]),v(n[P+2])}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new xe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);let s=new G,r=new G,a=new G,o=new G,c=new G,l=new G,h=new G,f=new G;if(t)for(let u=0,p=t.count;u<p;u+=3){let m=t.getX(u+0),x=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,g),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,m),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,g),o.add(h),c.add(h),l.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let u=0,p=e.count;u<p;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ye.fromBufferAttribute(t,e),Ye.normalize(),t.setXYZ(e,Ye.x,Ye.y,Ye.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,f=o.normalized,u=new l.constructor(c.length*h),p=0,m=0;for(let x=0,g=c.length;x<g;x++){o.isInterleavedBufferAttribute?p=c[x]*o.data.stride+o.offset:p=c[x]*h;for(let d=0;d<h;d++)u[m++]=l[p++]}return new xe(u,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,n);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,f=l.length;h<f;h++){let u=l[h],p=t(u,n);c.push(p)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,u=l.length;f<u;f++){let p=l[f];h.push(p.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],f=r[l];for(let u=0,p=f.length;u<p;u++)h.push(f[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let f=a[l];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},yf=new le,ts=new Sr,pa=new _i,Mf=new G,Rs=new G,Cs=new G,Ps=new G,Ec=new G,ma=new G,ga=new dt,xa=new dt,_a=new dt,bf=new G,Sf=new G,wf=new G,va=new G,ya=new G,ae=class extends Le{constructor(t=new Qt,e=new Ze){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){ma.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],f=r[c];h!==0&&(Ec.fromBufferAttribute(f,t),a?ma.addScaledVector(Ec,h):ma.addScaledVector(Ec.sub(e),h))}e.add(ma)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),pa.copy(n.boundingSphere),pa.applyMatrix4(r),ts.copy(t.ray).recast(t.near),!(pa.containsPoint(ts.origin)===!1&&(ts.intersectSphere(pa,Mf)===null||ts.origin.distanceToSquared(Mf)>(t.far-t.near)**2))&&(yf.copy(r).invert(),ts.copy(t.ray).applyMatrix4(yf),!(n.boundingBox!==null&&ts.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ts)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,x=u.length;m<x;m++){let g=u[m],d=a[g.materialIndex],S=Math.max(g.start,p.start),_=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));for(let y=S,b=_;y<b;y+=3){let M=o.getX(y),w=o.getX(y+1),A=o.getX(y+2);s=Ma(this,d,t,n,l,h,f,M,w,A),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let g=m,d=x;g<d;g+=3){let S=o.getX(g),_=o.getX(g+1),y=o.getX(g+2);s=Ma(this,a,t,n,l,h,f,S,_,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let m=0,x=u.length;m<x;m++){let g=u[m],d=a[g.materialIndex],S=Math.max(g.start,p.start),_=Math.min(c.count,Math.min(g.start+g.count,p.start+p.count));for(let y=S,b=_;y<b;y+=3){let M=y,w=y+1,A=y+2;s=Ma(this,d,t,n,l,h,f,M,w,A),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,p.start),x=Math.min(c.count,p.start+p.count);for(let g=m,d=x;g<d;g+=3){let S=g,_=g+1,y=g+2;s=Ma(this,a,t,n,l,h,f,S,_,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function s0(i,t,e,n,s,r,a,o){let c;if(t.side===en?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===Fi,o),c===null)return null;ya.copy(o),ya.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(ya);return l<e.near||l>e.far?null:{distance:l,point:ya.clone(),object:i}}function Ma(i,t,e,n,s,r,a,o,c,l){i.getVertexPosition(o,Rs),i.getVertexPosition(c,Cs),i.getVertexPosition(l,Ps);let h=s0(i,t,e,n,Rs,Cs,Ps,va);if(h){s&&(ga.fromBufferAttribute(s,o),xa.fromBufferAttribute(s,c),_a.fromBufferAttribute(s,l),h.uv=rs.getInterpolation(va,Rs,Cs,Ps,ga,xa,_a,new dt)),r&&(ga.fromBufferAttribute(r,o),xa.fromBufferAttribute(r,c),_a.fromBufferAttribute(r,l),h.uv1=rs.getInterpolation(va,Rs,Cs,Ps,ga,xa,_a,new dt),h.uv2=h.uv1),a&&(bf.fromBufferAttribute(a,o),Sf.fromBufferAttribute(a,c),wf.fromBufferAttribute(a,l),h.normal=rs.getInterpolation(va,Rs,Cs,Ps,bf,Sf,wf,new G),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:c,c:l,normal:new G,materialIndex:0};rs.getNormal(Rs,Cs,Ps,f.normal),h.face=f}return h}var Vn=class i extends Qt{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],f=[],u=0,p=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,s,a,2),m("x","z","y",1,-1,t,n,-e,s,a,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new At(l,3)),this.setAttribute("normal",new At(h,3)),this.setAttribute("uv",new At(f,2));function m(x,g,d,S,_,y,b,M,w,A,v){let E=y/w,R=b/A,N=y/2,H=b/2,T=M/2,P=w+1,O=A+1,V=0,X=0,q=new G;for(let L=0;L<O;L++){let B=L*R-H;for(let z=0;z<P;z++){let U=z*E-N;q[x]=U*S,q[g]=B*_,q[d]=T,l.push(q.x,q.y,q.z),q[x]=0,q[g]=0,q[d]=M>0?1:-1,h.push(q.x,q.y,q.z),f.push(z/w),f.push(1-L/A),V+=1}}for(let L=0;L<A;L++)for(let B=0;B<w;B++){let z=u+B+P*L,U=u+B+P*(L+1),D=u+(B+1)+P*(L+1),Y=u+(B+1)+P*L;c.push(z,U,Y),c.push(U,D,Y),X+=6}o.addGroup(p,X,v),p+=X,u+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ys(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function an(i){let t={};for(let e=0;e<i.length;e++){let n=Ys(i[e]);for(let s in n)t[s]=n[s]}return t}function r0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Su(i){return i.getRenderTarget()===null?i.outputColorSpace:de.workingColorSpace}var Nl={clone:Ys,merge:an},a0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,o0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ye=class extends Gn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=a0,this.fragmentShader=o0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ys(t.uniforms),this.uniformsGroups=r0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Qa=class extends Le{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new le,this.projectionMatrix=new le,this.projectionMatrixInverse=new le,this.coordinateSystem=pi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},cn=class extends Qa{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Xc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(cc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Xc*2*Math.atan(Math.tan(cc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(cc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Is=-90,Ls=1,Zc=class extends Le{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new cn(Is,Ls,t,e);s.layers=this.layers,this.add(s);let r=new cn(Is,Ls,t,e);r.layers=this.layers,this.add(r);let a=new cn(Is,Ls,t,e);a.layers=this.layers,this.add(a);let o=new cn(Is,Ls,t,e);o.layers=this.layers,this.add(o);let c=new cn(Is,Ls,t,e);c.layers=this.layers,this.add(c);let l=new cn(Is,Ls,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===pi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Ga)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(f,u,p),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Ja=class extends Cn{constructor(t,e,n,s,r,a,o,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:Ws,super(t,e,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Qc=class extends vn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];e.encoding!==void 0&&(xr("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),e.colorSpace=e.encoding===cs?Ue:Rn),this.texture=new Ja(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:An}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Vn(5,5,5),r=new ye({name:"CubemapFromEquirect",uniforms:Ys(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:en,blending:Li});r.uniforms.tEquirect.value=e;let a=new ae(s,r),o=e.minFilter;return e.minFilter===br&&(e.minFilter=An),new Zc(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Tc=new G,c0=new G,l0=new ne,ui=class{constructor(t=new G(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Tc.subVectors(n,e).cross(c0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Tc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||l0.getNormalMatrix(t),s=this.coplanarPoint(Tc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},es=new _i,ba=new G,wr=class{constructor(t=new ui,e=new ui,n=new ui,s=new ui,r=new ui,a=new ui){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=pi){let n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],c=s[3],l=s[4],h=s[5],f=s[6],u=s[7],p=s[8],m=s[9],x=s[10],g=s[11],d=s[12],S=s[13],_=s[14],y=s[15];if(n[0].setComponents(c-r,u-l,g-p,y-d).normalize(),n[1].setComponents(c+r,u+l,g+p,y+d).normalize(),n[2].setComponents(c+a,u+h,g+m,y+S).normalize(),n[3].setComponents(c-a,u-h,g-m,y-S).normalize(),n[4].setComponents(c-o,u-f,g-x,y-_).normalize(),e===pi)n[5].setComponents(c+o,u+f,g+x,y+_).normalize();else if(e===Ga)n[5].setComponents(o,f,x,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),es.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),es.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(es)}intersectsSprite(t){return es.center.set(0,0,0),es.radius=.7071067811865476,es.applyMatrix4(t.matrixWorld),this.intersectsSphere(es)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ba.x=s.normal.x>0?t.max.x:t.min.x,ba.y=s.normal.y>0?t.max.y:t.min.y,ba.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ba)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function wu(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function h0(i,t){let e=t.isWebGL2,n=new WeakMap;function s(l,h){let f=l.array,u=l.usage,p=f.byteLength,m=i.createBuffer();i.bindBuffer(h,m),i.bufferData(h,f,u),l.onUploadCallback();let x;if(f instanceof Float32Array)x=i.FLOAT;else if(f instanceof Uint16Array)if(l.isFloat16BufferAttribute)if(e)x=i.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else x=i.UNSIGNED_SHORT;else if(f instanceof Int16Array)x=i.SHORT;else if(f instanceof Uint32Array)x=i.UNSIGNED_INT;else if(f instanceof Int32Array)x=i.INT;else if(f instanceof Int8Array)x=i.BYTE;else if(f instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:m,type:x,bytesPerElement:f.BYTES_PER_ELEMENT,version:l.version,size:p}}function r(l,h,f){let u=h.array,p=h._updateRange,m=h.updateRanges;if(i.bindBuffer(f,l),p.count===-1&&m.length===0&&i.bufferSubData(f,0,u),m.length!==0){for(let x=0,g=m.length;x<g;x++){let d=m[x];e?i.bufferSubData(f,d.start*u.BYTES_PER_ELEMENT,u,d.start,d.count):i.bufferSubData(f,d.start*u.BYTES_PER_ELEMENT,u.subarray(d.start,d.start+d.count))}h.clearUpdateRanges()}p.count!==-1&&(e?i.bufferSubData(f,p.offset*u.BYTES_PER_ELEMENT,u,p.offset,p.count):i.bufferSubData(f,p.offset*u.BYTES_PER_ELEMENT,u.subarray(p.offset,p.offset+p.count)),p.count=-1),h.onUploadCallback()}function a(l){return l.isInterleavedBufferAttribute&&(l=l.data),n.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=n.get(l);h&&(i.deleteBuffer(h.buffer),n.delete(l))}function c(l,h){if(l.isGLBufferAttribute){let u=n.get(l);(!u||u.version<l.version)&&n.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}l.isInterleavedBufferAttribute&&(l=l.data);let f=n.get(l);if(f===void 0)n.set(l,s(l,h));else if(f.version<l.version){if(f.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(f.buffer,l,h),f.version=l.version}}return{get:a,remove:o,update:c}}var un=class i extends Qt{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,f=t/o,u=e/c,p=[],m=[],x=[],g=[];for(let d=0;d<h;d++){let S=d*u-a;for(let _=0;_<l;_++){let y=_*f-r;m.push(y,-S,0),x.push(0,0,1),g.push(_/o),g.push(1-d/c)}}for(let d=0;d<c;d++)for(let S=0;S<o;S++){let _=S+l*d,y=S+l*(d+1),b=S+1+l*(d+1),M=S+1+l*d;p.push(_,y,M),p.push(y,b,M)}this.setIndex(p),this.setAttribute("position",new At(m,3)),this.setAttribute("normal",new At(x,3)),this.setAttribute("uv",new At(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},f0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,u0=`#ifdef USE_ALPHAHASH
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
#endif`,d0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,p0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,m0=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,g0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,x0=`#ifdef USE_AOMAP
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
#endif`,_0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,v0=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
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
#endif`,y0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,M0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,b0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,S0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,w0=`#ifdef USE_IRIDESCENCE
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
#endif`,E0=`#ifdef USE_BUMPMAP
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
#endif`,T0=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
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
#endif`,A0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,R0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,C0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,P0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,I0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,L0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,D0=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,U0=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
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
} // validated`,N0=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,F0=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,O0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,z0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,B0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,k0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,H0="gl_FragColor = linearToOutputTexel( gl_FragColor );",G0=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,V0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,W0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,X0=`#ifdef USE_ENVMAP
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
#endif`,q0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Y0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,$0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Z0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Q0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,J0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,K0=`#ifdef USE_GRADIENTMAP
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
}`,j0=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,tm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,em=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,nm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,im=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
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
#endif`,sm=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,rm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,am=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,om=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,cm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lm=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,hm=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,fm=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,um=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,dm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,pm=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,mm=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gm=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,xm=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,_m=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,vm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ym=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Mm=`#if defined( USE_POINTS_UV )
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
#endif`,bm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Sm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,wm=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Em=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,Tm=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,Am=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,Rm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Cm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Pm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Im=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Lm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Dm=`#ifdef USE_NORMALMAP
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
#endif`,Um=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Nm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Fm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Om=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,zm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Bm=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,km=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Hm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Gm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Vm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Wm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Xm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,qm=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return shadow;
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
			) * ( 1.0 / 9.0 );
		#else
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,Ym=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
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
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,$m=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,Zm=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Qm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Jm=`#ifdef USE_SKINNING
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
#endif`,Km=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,jm=`#ifdef USE_SKINNING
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
#endif`,tg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,eg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ng=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ig=`#ifndef saturate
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
vec3 OptimizedCineonToneMapping( vec3 color ) {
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
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color *= toneMappingExposure;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	return color;
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,sg=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,rg=`#ifdef USE_TRANSMISSION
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,ag=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,og=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,hg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,fg=`uniform sampler2D t2D;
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
}`,ug=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dg=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gg=`#include <common>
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
}`,xg=`#if DEPTH_PACKING == 3200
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#endif
}`,_g=`#define DISTANCE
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
}`,vg=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,yg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Mg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bg=`uniform float scale;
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
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Sg=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,wg=`#include <common>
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
}`,Eg=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Tg=`#define LAMBERT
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
}`,Ag=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Rg=`#define MATCAP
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
}`,Cg=`#define MATCAP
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Pg=`#define NORMAL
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
}`,Ig=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Lg=`#define PHONG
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
}`,Dg=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Ug=`#define STANDARD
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
}`,Ng=`#define STANDARD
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,Fg=`#define TOON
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
}`,Og=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,zg=`uniform float size;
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
}`,Bg=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,kg=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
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
}`,Hg=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Gg=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
}`,Vg=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Jt={alphahash_fragment:f0,alphahash_pars_fragment:u0,alphamap_fragment:d0,alphamap_pars_fragment:p0,alphatest_fragment:m0,alphatest_pars_fragment:g0,aomap_fragment:x0,aomap_pars_fragment:_0,batching_pars_vertex:v0,batching_vertex:y0,begin_vertex:M0,beginnormal_vertex:b0,bsdfs:S0,iridescence_fragment:w0,bumpmap_pars_fragment:E0,clipping_planes_fragment:T0,clipping_planes_pars_fragment:A0,clipping_planes_pars_vertex:R0,clipping_planes_vertex:C0,color_fragment:P0,color_pars_fragment:I0,color_pars_vertex:L0,color_vertex:D0,common:U0,cube_uv_reflection_fragment:N0,defaultnormal_vertex:F0,displacementmap_pars_vertex:O0,displacementmap_vertex:z0,emissivemap_fragment:B0,emissivemap_pars_fragment:k0,colorspace_fragment:H0,colorspace_pars_fragment:G0,envmap_fragment:V0,envmap_common_pars_fragment:W0,envmap_pars_fragment:X0,envmap_pars_vertex:q0,envmap_physical_pars_fragment:sm,envmap_vertex:Y0,fog_vertex:$0,fog_pars_vertex:Z0,fog_fragment:Q0,fog_pars_fragment:J0,gradientmap_pars_fragment:K0,lightmap_fragment:j0,lightmap_pars_fragment:tm,lights_lambert_fragment:em,lights_lambert_pars_fragment:nm,lights_pars_begin:im,lights_toon_fragment:rm,lights_toon_pars_fragment:am,lights_phong_fragment:om,lights_phong_pars_fragment:cm,lights_physical_fragment:lm,lights_physical_pars_fragment:hm,lights_fragment_begin:fm,lights_fragment_maps:um,lights_fragment_end:dm,logdepthbuf_fragment:pm,logdepthbuf_pars_fragment:mm,logdepthbuf_pars_vertex:gm,logdepthbuf_vertex:xm,map_fragment:_m,map_pars_fragment:vm,map_particle_fragment:ym,map_particle_pars_fragment:Mm,metalnessmap_fragment:bm,metalnessmap_pars_fragment:Sm,morphcolor_vertex:wm,morphnormal_vertex:Em,morphtarget_pars_vertex:Tm,morphtarget_vertex:Am,normal_fragment_begin:Rm,normal_fragment_maps:Cm,normal_pars_fragment:Pm,normal_pars_vertex:Im,normal_vertex:Lm,normalmap_pars_fragment:Dm,clearcoat_normal_fragment_begin:Um,clearcoat_normal_fragment_maps:Nm,clearcoat_pars_fragment:Fm,iridescence_pars_fragment:Om,opaque_fragment:zm,packing:Bm,premultiplied_alpha_fragment:km,project_vertex:Hm,dithering_fragment:Gm,dithering_pars_fragment:Vm,roughnessmap_fragment:Wm,roughnessmap_pars_fragment:Xm,shadowmap_pars_fragment:qm,shadowmap_pars_vertex:Ym,shadowmap_vertex:$m,shadowmask_pars_fragment:Zm,skinbase_vertex:Qm,skinning_pars_vertex:Jm,skinning_vertex:Km,skinnormal_vertex:jm,specularmap_fragment:tg,specularmap_pars_fragment:eg,tonemapping_fragment:ng,tonemapping_pars_fragment:ig,transmission_fragment:sg,transmission_pars_fragment:rg,uv_pars_fragment:ag,uv_pars_vertex:og,uv_vertex:cg,worldpos_vertex:lg,background_vert:hg,background_frag:fg,backgroundCube_vert:ug,backgroundCube_frag:dg,cube_vert:pg,cube_frag:mg,depth_vert:gg,depth_frag:xg,distanceRGBA_vert:_g,distanceRGBA_frag:vg,equirect_vert:yg,equirect_frag:Mg,linedashed_vert:bg,linedashed_frag:Sg,meshbasic_vert:wg,meshbasic_frag:Eg,meshlambert_vert:Tg,meshlambert_frag:Ag,meshmatcap_vert:Rg,meshmatcap_frag:Cg,meshnormal_vert:Pg,meshnormal_frag:Ig,meshphong_vert:Lg,meshphong_frag:Dg,meshphysical_vert:Ug,meshphysical_frag:Ng,meshtoon_vert:Fg,meshtoon_frag:Og,points_vert:zg,points_frag:Bg,shadow_vert:kg,shadow_frag:Hg,sprite_vert:Gg,sprite_frag:Vg},_t={common:{diffuse:{value:new Lt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ne}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ne},normalScale:{value:new dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Lt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Lt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0},uvTransform:{value:new ne}},sprite:{diffuse:{value:new Lt(16777215)},opacity:{value:1},center:{value:new dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}}},Zn={basic:{uniforms:an([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.fog]),vertexShader:Jt.meshbasic_vert,fragmentShader:Jt.meshbasic_frag},lambert:{uniforms:an([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new Lt(0)}}]),vertexShader:Jt.meshlambert_vert,fragmentShader:Jt.meshlambert_frag},phong:{uniforms:an([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new Lt(0)},specular:{value:new Lt(1118481)},shininess:{value:30}}]),vertexShader:Jt.meshphong_vert,fragmentShader:Jt.meshphong_frag},standard:{uniforms:an([_t.common,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.roughnessmap,_t.metalnessmap,_t.fog,_t.lights,{emissive:{value:new Lt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag},toon:{uniforms:an([_t.common,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.gradientmap,_t.fog,_t.lights,{emissive:{value:new Lt(0)}}]),vertexShader:Jt.meshtoon_vert,fragmentShader:Jt.meshtoon_frag},matcap:{uniforms:an([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,{matcap:{value:null}}]),vertexShader:Jt.meshmatcap_vert,fragmentShader:Jt.meshmatcap_frag},points:{uniforms:an([_t.points,_t.fog]),vertexShader:Jt.points_vert,fragmentShader:Jt.points_frag},dashed:{uniforms:an([_t.common,_t.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Jt.linedashed_vert,fragmentShader:Jt.linedashed_frag},depth:{uniforms:an([_t.common,_t.displacementmap]),vertexShader:Jt.depth_vert,fragmentShader:Jt.depth_frag},normal:{uniforms:an([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,{opacity:{value:1}}]),vertexShader:Jt.meshnormal_vert,fragmentShader:Jt.meshnormal_frag},sprite:{uniforms:an([_t.sprite,_t.fog]),vertexShader:Jt.sprite_vert,fragmentShader:Jt.sprite_frag},background:{uniforms:{uvTransform:{value:new ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Jt.background_vert,fragmentShader:Jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Jt.backgroundCube_vert,fragmentShader:Jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Jt.cube_vert,fragmentShader:Jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Jt.equirect_vert,fragmentShader:Jt.equirect_frag},distanceRGBA:{uniforms:an([_t.common,_t.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Jt.distanceRGBA_vert,fragmentShader:Jt.distanceRGBA_frag},shadow:{uniforms:an([_t.lights,_t.fog,{color:{value:new Lt(0)},opacity:{value:1}}]),vertexShader:Jt.shadow_vert,fragmentShader:Jt.shadow_frag}};Zn.physical={uniforms:an([Zn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ne},clearcoatNormalScale:{value:new dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ne},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ne},sheen:{value:0},sheenColor:{value:new Lt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ne},transmissionSamplerSize:{value:new dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ne},attenuationDistance:{value:0},attenuationColor:{value:new Lt(0)},specularColor:{value:new Lt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ne},anisotropyVector:{value:new dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ne}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag};var Sa={r:0,b:0,g:0};function Wg(i,t,e,n,s,r,a){let o=new Lt(0),c=r===!0?0:1,l,h,f=null,u=0,p=null;function m(g,d){let S=!1,_=d.isScene===!0?d.background:null;_&&_.isTexture&&(_=(d.backgroundBlurriness>0?e:t).get(_)),_===null?x(o,c):_&&_.isColor&&(x(_,1),S=!0);let y=i.xr.getEnvironmentBlendMode();y==="additive"?n.buffers.color.setClear(0,0,0,1,a):y==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||S)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),_&&(_.isCubeTexture||_.mapping===Mo)?(h===void 0&&(h=new ae(new Vn(1,1,1),new ye({name:"BackgroundCubeMaterial",uniforms:Ys(Zn.backgroundCube.uniforms),vertexShader:Zn.backgroundCube.vertexShader,fragmentShader:Zn.backgroundCube.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(b,M,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=d.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=d.backgroundIntensity,h.material.toneMapped=de.getTransfer(_.colorSpace)!==Re,(f!==_||u!==_.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,f=_,u=_.version,p=i.toneMapping),h.layers.enableAll(),g.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new ae(new un(2,2),new ye({name:"BackgroundMaterial",uniforms:Ys(Zn.background.uniforms),vertexShader:Zn.background.vertexShader,fragmentShader:Zn.background.fragmentShader,side:Fi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=d.backgroundIntensity,l.material.toneMapped=de.getTransfer(_.colorSpace)!==Re,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(f!==_||u!==_.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,f=_,u=_.version,p=i.toneMapping),l.layers.enableAll(),g.unshift(l,l.geometry,l.material,0,0,null))}function x(g,d){g.getRGB(Sa,Su(i)),n.buffers.color.setClear(Sa.r,Sa.g,Sa.b,d,a)}return{getClearColor:function(){return o},setClearColor:function(g,d=1){o.set(g),c=d,x(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(g){c=g,x(o,c)},render:m}}function Xg(i,t,e,n){let s=i.getParameter(i.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:t.get("OES_vertex_array_object"),a=n.isWebGL2||r!==null,o={},c=g(null),l=c,h=!1;function f(T,P,O,V,X){let q=!1;if(a){let L=x(V,O,P);l!==L&&(l=L,p(l.object)),q=d(T,V,O,X),q&&S(T,V,O,X)}else{let L=P.wireframe===!0;(l.geometry!==V.id||l.program!==O.id||l.wireframe!==L)&&(l.geometry=V.id,l.program=O.id,l.wireframe=L,q=!0)}X!==null&&e.update(X,i.ELEMENT_ARRAY_BUFFER),(q||h)&&(h=!1,A(T,P,O,V),X!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(X).buffer))}function u(){return n.isWebGL2?i.createVertexArray():r.createVertexArrayOES()}function p(T){return n.isWebGL2?i.bindVertexArray(T):r.bindVertexArrayOES(T)}function m(T){return n.isWebGL2?i.deleteVertexArray(T):r.deleteVertexArrayOES(T)}function x(T,P,O){let V=O.wireframe===!0,X=o[T.id];X===void 0&&(X={},o[T.id]=X);let q=X[P.id];q===void 0&&(q={},X[P.id]=q);let L=q[V];return L===void 0&&(L=g(u()),q[V]=L),L}function g(T){let P=[],O=[],V=[];for(let X=0;X<s;X++)P[X]=0,O[X]=0,V[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:O,attributeDivisors:V,object:T,attributes:{},index:null}}function d(T,P,O,V){let X=l.attributes,q=P.attributes,L=0,B=O.getAttributes();for(let z in B)if(B[z].location>=0){let D=X[z],Y=q[z];if(Y===void 0&&(z==="instanceMatrix"&&T.instanceMatrix&&(Y=T.instanceMatrix),z==="instanceColor"&&T.instanceColor&&(Y=T.instanceColor)),D===void 0||D.attribute!==Y||Y&&D.data!==Y.data)return!0;L++}return l.attributesNum!==L||l.index!==V}function S(T,P,O,V){let X={},q=P.attributes,L=0,B=O.getAttributes();for(let z in B)if(B[z].location>=0){let D=q[z];D===void 0&&(z==="instanceMatrix"&&T.instanceMatrix&&(D=T.instanceMatrix),z==="instanceColor"&&T.instanceColor&&(D=T.instanceColor));let Y={};Y.attribute=D,D&&D.data&&(Y.data=D.data),X[z]=Y,L++}l.attributes=X,l.attributesNum=L,l.index=V}function _(){let T=l.newAttributes;for(let P=0,O=T.length;P<O;P++)T[P]=0}function y(T){b(T,0)}function b(T,P){let O=l.newAttributes,V=l.enabledAttributes,X=l.attributeDivisors;O[T]=1,V[T]===0&&(i.enableVertexAttribArray(T),V[T]=1),X[T]!==P&&((n.isWebGL2?i:t.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](T,P),X[T]=P)}function M(){let T=l.newAttributes,P=l.enabledAttributes;for(let O=0,V=P.length;O<V;O++)P[O]!==T[O]&&(i.disableVertexAttribArray(O),P[O]=0)}function w(T,P,O,V,X,q,L){L===!0?i.vertexAttribIPointer(T,P,O,X,q):i.vertexAttribPointer(T,P,O,V,X,q)}function A(T,P,O,V){if(n.isWebGL2===!1&&(T.isInstancedMesh||V.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;_();let X=V.attributes,q=O.getAttributes(),L=P.defaultAttributeValues;for(let B in q){let z=q[B];if(z.location>=0){let U=X[B];if(U===void 0&&(B==="instanceMatrix"&&T.instanceMatrix&&(U=T.instanceMatrix),B==="instanceColor"&&T.instanceColor&&(U=T.instanceColor)),U!==void 0){let D=U.normalized,Y=U.itemSize,J=e.get(U);if(J===void 0)continue;let et=J.buffer,it=J.type,rt=J.bytesPerElement,lt=n.isWebGL2===!0&&(it===i.INT||it===i.UNSIGNED_INT||U.gpuType===fu);if(U.isInterleavedBufferAttribute){let St=U.data,k=St.stride,ct=U.offset;if(St.isInstancedInterleavedBuffer){for(let Z=0;Z<z.locationSize;Z++)b(z.location+Z,St.meshPerAttribute);T.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=St.meshPerAttribute*St.count)}else for(let Z=0;Z<z.locationSize;Z++)y(z.location+Z);i.bindBuffer(i.ARRAY_BUFFER,et);for(let Z=0;Z<z.locationSize;Z++)w(z.location+Z,Y/z.locationSize,it,D,k*rt,(ct+Y/z.locationSize*Z)*rt,lt)}else{if(U.isInstancedBufferAttribute){for(let St=0;St<z.locationSize;St++)b(z.location+St,U.meshPerAttribute);T.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=U.meshPerAttribute*U.count)}else for(let St=0;St<z.locationSize;St++)y(z.location+St);i.bindBuffer(i.ARRAY_BUFFER,et);for(let St=0;St<z.locationSize;St++)w(z.location+St,Y/z.locationSize,it,D,Y*rt,Y/z.locationSize*St*rt,lt)}}else if(L!==void 0){let D=L[B];if(D!==void 0)switch(D.length){case 2:i.vertexAttrib2fv(z.location,D);break;case 3:i.vertexAttrib3fv(z.location,D);break;case 4:i.vertexAttrib4fv(z.location,D);break;default:i.vertexAttrib1fv(z.location,D)}}}}M()}function v(){N();for(let T in o){let P=o[T];for(let O in P){let V=P[O];for(let X in V)m(V[X].object),delete V[X];delete P[O]}delete o[T]}}function E(T){if(o[T.id]===void 0)return;let P=o[T.id];for(let O in P){let V=P[O];for(let X in V)m(V[X].object),delete V[X];delete P[O]}delete o[T.id]}function R(T){for(let P in o){let O=o[P];if(O[T.id]===void 0)continue;let V=O[T.id];for(let X in V)m(V[X].object),delete V[X];delete O[T.id]}}function N(){H(),h=!0,l!==c&&(l=c,p(l.object))}function H(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:f,reset:N,resetDefaultState:H,dispose:v,releaseStatesOfGeometry:E,releaseStatesOfProgram:R,initAttributes:_,enableAttribute:y,disableUnusedAttributes:M}}function qg(i,t,e,n){let s=n.isWebGL2,r;function a(h){r=h}function o(h,f){i.drawArrays(r,h,f),e.update(f,r,1)}function c(h,f,u){if(u===0)return;let p,m;if(s)p=i,m="drawArraysInstanced";else if(p=t.get("ANGLE_instanced_arrays"),m="drawArraysInstancedANGLE",p===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[m](r,h,f,u),e.update(f,r,u)}function l(h,f,u){if(u===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<u;m++)this.render(h[m],f[m]);else{p.multiDrawArraysWEBGL(r,h,0,f,0,u);let m=0;for(let x=0;x<u;x++)m+=f[x];e.update(m,r,1)}}this.setMode=a,this.render=o,this.renderInstances=c,this.renderMultiDraw=l}function Yg(i,t,e){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let w=t.get("EXT_texture_filter_anisotropic");n=i.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(w){if(w==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=typeof WebGL2RenderingContext!="undefined"&&i.constructor.name==="WebGL2RenderingContext",o=e.precision!==void 0?e.precision:"highp",c=r(o);c!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",c,"instead."),o=c);let l=a||t.has("WEBGL_draw_buffers"),h=e.logarithmicDepthBuffer===!0,f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),u=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),g=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),d=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),_=u>0,y=a||t.has("OES_texture_float"),b=_&&y,M=a?i.getParameter(i.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:l,getMaxAnisotropy:s,getMaxPrecision:r,precision:o,logarithmicDepthBuffer:h,maxTextures:f,maxVertexTextures:u,maxTextureSize:p,maxCubemapSize:m,maxAttributes:x,maxVertexUniforms:g,maxVaryings:d,maxFragmentUniforms:S,vertexTextures:_,floatFragmentTextures:y,floatVertexTextures:b,maxSamples:M}}function $g(i){let t=this,e=null,n=0,s=!1,r=!1,a=new ui,o=new ne,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let p=f.length!==0||u||n!==0||s;return s=u,n=f.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,p){let m=f.clippingPlanes,x=f.clipIntersection,g=f.clipShadows,d=i.get(f);if(!s||m===null||m.length===0||r&&!g)r?h(null):l();else{let S=r?0:n,_=S*4,y=d.clippingState||null;c.value=y,y=h(m,u,_,p);for(let b=0;b!==_;++b)y[b]=e[b];d.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=S}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,p,m){let x=f!==null?f.length:0,g=null;if(x!==0){if(g=c.value,m!==!0||g===null){let d=p+x*4,S=u.matrixWorldInverse;o.getNormalMatrix(S),(g===null||g.length<d)&&(g=new Float32Array(d));for(let _=0,y=p;_!==x;++_,y+=4)a.copy(f[_]).applyMatrix4(S,o),a.normal.toArray(g,y),g[y+3]=a.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function Zg(i){let t=new WeakMap;function e(a,o){return o===kc?a.mapping=Ws:o===Hc&&(a.mapping=Xs),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===kc||o===Hc)if(t.has(a)){let c=t.get(a).texture;return e(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new Qc(c.height/2);return l.fromEquirectangularTexture(i,a),t.set(a,l),a.addEventListener("dispose",s),e(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var $s=class extends Qa{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Bs=4,Ef=[.125,.215,.35,.446,.526,.582],ss=20,Ac=new $s,Tf=new Lt,Rc=null,Cc=0,Pc=0,ns=(1+Math.sqrt(5))/2,Ds=1/ns,Af=[new G(1,1,1),new G(-1,1,1),new G(1,1,-1),new G(-1,1,-1),new G(0,ns,Ds),new G(0,ns,-Ds),new G(Ds,0,ns),new G(-Ds,0,ns),new G(ns,Ds,0),new G(-ns,Ds,0)],Ka=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Rc=this._renderer.getRenderTarget(),Cc=this._renderer.getActiveCubeFace(),Pc=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Pf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Cf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Rc,Cc,Pc),t.scissorTest=!1,wa(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ws||t.mapping===Xs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Rc=this._renderer.getRenderTarget(),Cc=this._renderer.getActiveCubeFace(),Pc=this._renderer.getActiveMipmapLevel();let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:An,minFilter:An,generateMipmaps:!1,type:zi,format:kn,colorSpace:gi,depthBuffer:!1},s=Rf(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Rf(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Qg(r)),this._blurMaterial=Jg(r,t,e)}return s}_compileMaterial(t){let e=new ae(this._lodPlanes[0],t);this._renderer.compile(e,Ac)}_sceneToCubeUV(t,e,n,s){let o=new cn(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,u=h.toneMapping;h.getClearColor(Tf),h.toneMapping=Ui,h.autoClear=!1;let p=new Ze({name:"PMREM.Background",side:en,depthWrite:!1,depthTest:!1}),m=new ae(new Vn,p),x=!1,g=t.background;g?g.isColor&&(p.color.copy(g),t.background=null,x=!0):(p.color.copy(Tf),x=!0);for(let d=0;d<6;d++){let S=d%3;S===0?(o.up.set(0,c[d],0),o.lookAt(l[d],0,0)):S===1?(o.up.set(0,0,c[d]),o.lookAt(0,l[d],0)):(o.up.set(0,c[d],0),o.lookAt(0,0,l[d]));let _=this._cubeSize;wa(s,S*_,d>2?_:0,_,_),h.setRenderTarget(s),x&&h.render(m,o),h.render(t,o)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=u,h.autoClear=f,t.background=g}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Ws||t.mapping===Xs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Pf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Cf());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new ae(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let c=this._cubeSize;wa(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,Ac)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Af[(s-1)%Af.length];this._blur(t,s-1,s,r,a)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new ae(this._lodPlanes[s],l),u=l.uniforms,p=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*ss-1),x=r/m,g=isFinite(r)?1+Math.floor(h*x):ss;g>ss&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ss}`);let d=[],S=0;for(let w=0;w<ss;++w){let A=w/x,v=Math.exp(-A*A/2);d.push(v),w===0?S+=v:w<g&&(S+=2*v)}for(let w=0;w<d.length;w++)d[w]=d[w]/S;u.envMap.value=t.texture,u.samples.value=g,u.weights.value=d,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:_}=this;u.dTheta.value=m,u.mipInt.value=_-n;let y=this._sizeLods[s],b=3*y*(s>_-Bs?s-_+Bs:0),M=4*(this._cubeSize-y);wa(e,b,M,3*y,2*y),c.setRenderTarget(e),c.render(f,Ac)}};function Qg(i){let t=[],e=[],n=[],s=i,r=i-Bs+1+Ef.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let c=1/o;a>i-Bs?c=Ef[a-i+Bs-1]:a===0&&(c=0),n.push(c);let l=1/(o-2),h=-l,f=1+l,u=[h,h,f,h,f,f,h,h,f,f,h,f],p=6,m=6,x=3,g=2,d=1,S=new Float32Array(x*m*p),_=new Float32Array(g*m*p),y=new Float32Array(d*m*p);for(let M=0;M<p;M++){let w=M%3*2/3-1,A=M>2?0:-1,v=[w,A,0,w+2/3,A,0,w+2/3,A+1,0,w,A,0,w+2/3,A+1,0,w,A+1,0];S.set(v,x*m*M),_.set(u,g*m*M);let E=[M,M,M,M,M,M];y.set(E,d*m*M)}let b=new Qt;b.setAttribute("position",new xe(S,x)),b.setAttribute("uv",new xe(_,g)),b.setAttribute("faceIndex",new xe(y,d)),t.push(b),s>Bs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Rf(i,t,e){let n=new vn(i,t,e);return n.texture.mapping=Mo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function wa(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Jg(i,t,e){let n=new Float32Array(ss),s=new G(0,1,0);return new ye({name:"SphericalGaussianBlur",defines:{n:ss,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Fl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Li,depthTest:!1,depthWrite:!1})}function Cf(){return new ye({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Fl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Li,depthTest:!1,depthWrite:!1})}function Pf(){return new ye({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Fl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Li,depthTest:!1,depthWrite:!1})}function Fl(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Kg(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===kc||c===Hc,h=c===Ws||c===Xs;if(l||h)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let f=t.get(o);return e===null&&(e=new Ka(i)),f=l?e.fromEquirectangular(o,f):e.fromCubemap(o,f),t.set(o,f),f.texture}else{if(t.has(o))return t.get(o).texture;{let f=o.image;if(l&&f&&f.height>0||h&&f&&s(f)){e===null&&(e=new Ka(i));let u=l?e.fromEquirectangular(o):e.fromCubemap(o);return t.set(o,u),o.addEventListener("dispose",r),u.texture}else return null}}}return o}function s(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function jg(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(n){n.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(n){let s=e(n);return s===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function t1(i,t,e,n){let s={},r=new WeakMap;function a(f){let u=f.target;u.index!==null&&t.remove(u.index);for(let m in u.attributes)t.remove(u.attributes[m]);for(let m in u.morphAttributes){let x=u.morphAttributes[m];for(let g=0,d=x.length;g<d;g++)t.remove(x[g])}u.removeEventListener("dispose",a),delete s[u.id];let p=r.get(u);p&&(t.remove(p),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function o(f,u){return s[u.id]===!0||(u.addEventListener("dispose",a),s[u.id]=!0,e.memory.geometries++),u}function c(f){let u=f.attributes;for(let m in u)t.update(u[m],i.ARRAY_BUFFER);let p=f.morphAttributes;for(let m in p){let x=p[m];for(let g=0,d=x.length;g<d;g++)t.update(x[g],i.ARRAY_BUFFER)}}function l(f){let u=[],p=f.index,m=f.attributes.position,x=0;if(p!==null){let S=p.array;x=p.version;for(let _=0,y=S.length;_<y;_+=3){let b=S[_+0],M=S[_+1],w=S[_+2];u.push(b,M,M,w,w,b)}}else if(m!==void 0){let S=m.array;x=m.version;for(let _=0,y=S.length/3-1;_<y;_+=3){let b=_+0,M=_+1,w=_+2;u.push(b,M,M,w,w,b)}}else return;let g=new(Mu(u)?Za:$a)(u,1);g.version=x;let d=r.get(f);d&&t.remove(d),r.set(f,g)}function h(f){let u=r.get(f);if(u){let p=f.index;p!==null&&u.version<p.version&&l(f)}else l(f);return r.get(f)}return{get:o,update:c,getWireframeAttribute:h}}function e1(i,t,e,n){let s=n.isWebGL2,r;function a(p){r=p}let o,c;function l(p){o=p.type,c=p.bytesPerElement}function h(p,m){i.drawElements(r,m,o,p*c),e.update(m,r,1)}function f(p,m,x){if(x===0)return;let g,d;if(s)g=i,d="drawElementsInstanced";else if(g=t.get("ANGLE_instanced_arrays"),d="drawElementsInstancedANGLE",g===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}g[d](r,m,o,p*c,x),e.update(m,r,x)}function u(p,m,x){if(x===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let d=0;d<x;d++)this.render(p[d]/c,m[d]);else{g.multiDrawElementsWEBGL(r,m,0,o,p,0,x);let d=0;for(let S=0;S<x;S++)d+=m[S];e.update(d,r,1)}}this.setMode=a,this.setIndex=l,this.render=h,this.renderInstances=f,this.renderMultiDraw=u}function n1(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function i1(i,t){return i[0]-t[0]}function s1(i,t){return Math.abs(t[1])-Math.abs(i[1])}function r1(i,t,e){let n={},s=new Float32Array(8),r=new WeakMap,a=new $e,o=[];for(let l=0;l<8;l++)o[l]=[l,0];function c(l,h,f){let u=l.morphTargetInfluences;if(t.isWebGL2===!0){let p=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,m=p!==void 0?p.length:0,x=r.get(h);if(x===void 0||x.count!==m){let T=function(){N.dispose(),r.delete(h),h.removeEventListener("dispose",T)};x!==void 0&&x.texture.dispose();let S=h.morphAttributes.position!==void 0,_=h.morphAttributes.normal!==void 0,y=h.morphAttributes.color!==void 0,b=h.morphAttributes.position||[],M=h.morphAttributes.normal||[],w=h.morphAttributes.color||[],A=0;S===!0&&(A=1),_===!0&&(A=2),y===!0&&(A=3);let v=h.attributes.position.count*A,E=1;v>t.maxTextureSize&&(E=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let R=new Float32Array(v*E*4*m),N=new qa(R,v,E,m);N.type=Ii,N.needsUpdate=!0;let H=A*4;for(let P=0;P<m;P++){let O=b[P],V=M[P],X=w[P],q=v*E*4*P;for(let L=0;L<O.count;L++){let B=L*H;S===!0&&(a.fromBufferAttribute(O,L),R[q+B+0]=a.x,R[q+B+1]=a.y,R[q+B+2]=a.z,R[q+B+3]=0),_===!0&&(a.fromBufferAttribute(V,L),R[q+B+4]=a.x,R[q+B+5]=a.y,R[q+B+6]=a.z,R[q+B+7]=0),y===!0&&(a.fromBufferAttribute(X,L),R[q+B+8]=a.x,R[q+B+9]=a.y,R[q+B+10]=a.z,R[q+B+11]=X.itemSize===4?a.w:1)}}x={count:m,texture:N,size:new dt(v,E)},r.set(h,x),h.addEventListener("dispose",T)}let g=0;for(let S=0;S<u.length;S++)g+=u[S];let d=h.morphTargetsRelative?1:1-g;f.getUniforms().setValue(i,"morphTargetBaseInfluence",d),f.getUniforms().setValue(i,"morphTargetInfluences",u),f.getUniforms().setValue(i,"morphTargetsTexture",x.texture,e),f.getUniforms().setValue(i,"morphTargetsTextureSize",x.size)}else{let p=u===void 0?0:u.length,m=n[h.id];if(m===void 0||m.length!==p){m=[];for(let _=0;_<p;_++)m[_]=[_,0];n[h.id]=m}for(let _=0;_<p;_++){let y=m[_];y[0]=_,y[1]=u[_]}m.sort(s1);for(let _=0;_<8;_++)_<p&&m[_][1]?(o[_][0]=m[_][0],o[_][1]=m[_][1]):(o[_][0]=Number.MAX_SAFE_INTEGER,o[_][1]=0);o.sort(i1);let x=h.morphAttributes.position,g=h.morphAttributes.normal,d=0;for(let _=0;_<8;_++){let y=o[_],b=y[0],M=y[1];b!==Number.MAX_SAFE_INTEGER&&M?(x&&h.getAttribute("morphTarget"+_)!==x[b]&&h.setAttribute("morphTarget"+_,x[b]),g&&h.getAttribute("morphNormal"+_)!==g[b]&&h.setAttribute("morphNormal"+_,g[b]),s[_]=M,d+=M):(x&&h.hasAttribute("morphTarget"+_)===!0&&h.deleteAttribute("morphTarget"+_),g&&h.hasAttribute("morphNormal"+_)===!0&&h.deleteAttribute("morphNormal"+_),s[_]=0)}let S=h.morphTargetsRelative?1:1-d;f.getUniforms().setValue(i,"morphTargetBaseInfluence",S),f.getUniforms().setValue(i,"morphTargetInfluences",s)}}return{update:c}}function a1(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,f=t.get(c,h);if(s.get(f)!==l&&(t.update(f),s.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let u=c.skeleton;s.get(u)!==l&&(u.update(),s.set(u,l))}return f}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:a}}var ja=class extends Cn{constructor(t,e,n,s,r,a,o,c,l,h){if(h=h!==void 0?h:os,h!==os&&h!==qs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===os&&(n=Pi),n===void 0&&h===qs&&(n=as),super(null,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:on,this.minFilter=c!==void 0?c:on,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Eu=new Cn,Tu=new ja(1,1);Tu.compareFunction=vu;var Au=new qa,Ru=new $c,Cu=new Ja,If=[],Lf=[],Df=new Float32Array(16),Uf=new Float32Array(9),Nf=new Float32Array(4);function Ks(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=If[s];if(r===void 0&&(r=new Float32Array(s),If[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function He(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ge(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function So(i,t){let e=Lf[t];e===void 0&&(e=new Int32Array(t),Lf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function o1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function c1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;i.uniform2fv(this.addr,t),Ge(e,t)}}function l1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(He(e,t))return;i.uniform3fv(this.addr,t),Ge(e,t)}}function h1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;i.uniform4fv(this.addr,t),Ge(e,t)}}function f1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(He(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ge(e,t)}else{if(He(e,n))return;Nf.set(n),i.uniformMatrix2fv(this.addr,!1,Nf),Ge(e,n)}}function u1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(He(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ge(e,t)}else{if(He(e,n))return;Uf.set(n),i.uniformMatrix3fv(this.addr,!1,Uf),Ge(e,n)}}function d1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(He(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ge(e,t)}else{if(He(e,n))return;Df.set(n),i.uniformMatrix4fv(this.addr,!1,Df),Ge(e,n)}}function p1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function m1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;i.uniform2iv(this.addr,t),Ge(e,t)}}function g1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(He(e,t))return;i.uniform3iv(this.addr,t),Ge(e,t)}}function x1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;i.uniform4iv(this.addr,t),Ge(e,t)}}function _1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function v1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;i.uniform2uiv(this.addr,t),Ge(e,t)}}function y1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(He(e,t))return;i.uniform3uiv(this.addr,t),Ge(e,t)}}function M1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;i.uniform4uiv(this.addr,t),Ge(e,t)}}function b1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r=this.type===i.SAMPLER_2D_SHADOW?Tu:Eu;e.setTexture2D(t||r,s)}function S1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Ru,s)}function w1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Cu,s)}function E1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Au,s)}function T1(i){switch(i){case 5126:return o1;case 35664:return c1;case 35665:return l1;case 35666:return h1;case 35674:return f1;case 35675:return u1;case 35676:return d1;case 5124:case 35670:return p1;case 35667:case 35671:return m1;case 35668:case 35672:return g1;case 35669:case 35673:return x1;case 5125:return _1;case 36294:return v1;case 36295:return y1;case 36296:return M1;case 35678:case 36198:case 36298:case 36306:case 35682:return b1;case 35679:case 36299:case 36307:return S1;case 35680:case 36300:case 36308:case 36293:return w1;case 36289:case 36303:case 36311:case 36292:return E1}}function A1(i,t){i.uniform1fv(this.addr,t)}function R1(i,t){let e=Ks(t,this.size,2);i.uniform2fv(this.addr,e)}function C1(i,t){let e=Ks(t,this.size,3);i.uniform3fv(this.addr,e)}function P1(i,t){let e=Ks(t,this.size,4);i.uniform4fv(this.addr,e)}function I1(i,t){let e=Ks(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function L1(i,t){let e=Ks(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function D1(i,t){let e=Ks(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function U1(i,t){i.uniform1iv(this.addr,t)}function N1(i,t){i.uniform2iv(this.addr,t)}function F1(i,t){i.uniform3iv(this.addr,t)}function O1(i,t){i.uniform4iv(this.addr,t)}function z1(i,t){i.uniform1uiv(this.addr,t)}function B1(i,t){i.uniform2uiv(this.addr,t)}function k1(i,t){i.uniform3uiv(this.addr,t)}function H1(i,t){i.uniform4uiv(this.addr,t)}function G1(i,t,e){let n=this.cache,s=t.length,r=So(e,s);He(n,r)||(i.uniform1iv(this.addr,r),Ge(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Eu,r[a])}function V1(i,t,e){let n=this.cache,s=t.length,r=So(e,s);He(n,r)||(i.uniform1iv(this.addr,r),Ge(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Ru,r[a])}function W1(i,t,e){let n=this.cache,s=t.length,r=So(e,s);He(n,r)||(i.uniform1iv(this.addr,r),Ge(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Cu,r[a])}function X1(i,t,e){let n=this.cache,s=t.length,r=So(e,s);He(n,r)||(i.uniform1iv(this.addr,r),Ge(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Au,r[a])}function q1(i){switch(i){case 5126:return A1;case 35664:return R1;case 35665:return C1;case 35666:return P1;case 35674:return I1;case 35675:return L1;case 35676:return D1;case 5124:case 35670:return U1;case 35667:case 35671:return N1;case 35668:case 35672:return F1;case 35669:case 35673:return O1;case 5125:return z1;case 36294:return B1;case 36295:return k1;case 36296:return H1;case 35678:case 36198:case 36298:case 36306:case 35682:return G1;case 35679:case 36299:case 36307:return V1;case 35680:case 36300:case 36308:case 36293:return W1;case 36289:case 36303:case 36311:case 36292:return X1}}var Jc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=T1(e.type)}},Kc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=q1(e.type)}},jc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Ic=/(\w+)(\])?(\[|\.)?/g;function Ff(i,t){i.seq.push(t),i.map[t.id]=t}function Y1(i,t,e){let n=i.name,s=n.length;for(Ic.lastIndex=0;;){let r=Ic.exec(n),a=Ic.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Ff(e,l===void 0?new Jc(o,i,t):new Kc(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new jc(o),Ff(e,f)),e=f}}}var Vs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);Y1(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Of(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var $1=37297,Z1=0;function Q1(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}function J1(i){let t=de.getPrimaries(de.workingColorSpace),e=de.getPrimaries(i),n;switch(t===e?n="":t===Ha&&e===ka?n="LinearDisplayP3ToLinearSRGB":t===ka&&e===Ha&&(n="LinearSRGBToLinearDisplayP3"),i){case gi:case bo:return[n,"LinearTransferOETF"];case Ue:case Ul:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function zf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Q1(i.getShaderSource(t),a)}else return s}function K1(i,t){let e=J1(t);return`vec4 ${i}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function j1(i,t){let e;switch(t){case vp:e="Linear";break;case yp:e="Reinhard";break;case Mp:e="OptimizedCineon";break;case Il:e="ACESFilmic";break;case Sp:e="AgX";break;case bp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function tx(i){return[i.extensionDerivatives||i.envMapCubeUVHeight||i.bumpMap||i.normalMapTangentSpace||i.clearcoatNormalMap||i.flatShading||i.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(i.extensionFragDepth||i.logarithmicDepthBuffer)&&i.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",i.extensionDrawBuffers&&i.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(i.extensionShaderTextureLOD||i.envMap||i.transmission)&&i.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(ks).join(`
`)}function ex(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(ks).join(`
`)}function nx(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function ix(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function ks(i){return i!==""}function Bf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function kf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var sx=/^[ \t]*#include +<([\w\d./]+)>/gm;function tl(i){return i.replace(sx,ax)}var rx=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function ax(i,t){let e=Jt[t];if(e===void 0){let n=rx.get(t);if(n!==void 0)e=Jt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return tl(e)}var ox=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Hf(i){return i.replace(ox,cx)}function cx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Gf(i){let t="precision "+i.precision+` float;
precision `+i.precision+" int;";return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function lx(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===lu?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Yd?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===fi&&(t="SHADOWMAP_TYPE_VSM"),t}function hx(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ws:case Xs:t="ENVMAP_TYPE_CUBE";break;case Mo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function fx(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Xs&&(t="ENVMAP_MODE_REFRACTION"),t}function ux(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case yo:t="ENVMAP_BLENDING_MULTIPLY";break;case xp:t="ENVMAP_BLENDING_MIX";break;case _p:t="ENVMAP_BLENDING_ADD";break}return t}function dx(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function px(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=lx(e),l=hx(e),h=fx(e),f=ux(e),u=dx(e),p=e.isWebGL2?"":tx(e),m=ex(e),x=nx(r),g=s.createProgram(),d,S,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(ks).join(`
`),d.length>0&&(d+=`
`),S=[p,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(ks).join(`
`),S.length>0&&(S+=`
`)):(d=[Gf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ks).join(`
`),S=[p,Gf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ui?"#define TONE_MAPPING":"",e.toneMapping!==Ui?Jt.tonemapping_pars_fragment:"",e.toneMapping!==Ui?j1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Jt.colorspace_pars_fragment,K1("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ks).join(`
`)),a=tl(a),a=Bf(a,e),a=kf(a,e),o=tl(o),o=Bf(o,e),o=kf(o,e),a=Hf(a),o=Hf(o),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,d=[m,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+d,S=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===of?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===of?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+S);let y=_+d+a,b=_+S+o,M=Of(s,s.VERTEX_SHADER,y),w=Of(s,s.FRAGMENT_SHADER,b);s.attachShader(g,M),s.attachShader(g,w),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function A(N){if(i.debug.checkShaderErrors){let H=s.getProgramInfoLog(g).trim(),T=s.getShaderInfoLog(M).trim(),P=s.getShaderInfoLog(w).trim(),O=!0,V=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,M,w);else{let X=zf(s,M,"vertex"),q=zf(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Program Info Log: `+H+`
`+X+`
`+q)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(T===""||P==="")&&(V=!1);V&&(N.diagnostics={runnable:O,programLog:H,vertexShader:{log:T,prefix:d},fragmentShader:{log:P,prefix:S}})}s.deleteShader(M),s.deleteShader(w),v=new Vs(s,g),E=ix(s,g)}let v;this.getUniforms=function(){return v===void 0&&A(this),v};let E;this.getAttributes=function(){return E===void 0&&A(this),E};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(g,$1)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Z1++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=w,this}var mx=0,el=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new nl(t),e.set(t,n)),n}},nl=class{constructor(t){this.id=mx++,this.code=t,this.usedTimes=0}};function gx(i,t,e,n,s,r,a){let o=new Ya,c=new el,l=[],h=s.isWebGL2,f=s.logarithmicDepthBuffer,u=s.vertexTextures,p=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(v){return v===0?"uv":`uv${v}`}function g(v,E,R,N,H){let T=N.fog,P=H.geometry,O=v.isMeshStandardMaterial?N.environment:null,V=(v.isMeshStandardMaterial?e:t).get(v.envMap||O),X=V&&V.mapping===Mo?V.image.height:null,q=m[v.type];v.precision!==null&&(p=s.getMaxPrecision(v.precision),p!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",p,"instead."));let L=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,B=L!==void 0?L.length:0,z=0;P.morphAttributes.position!==void 0&&(z=1),P.morphAttributes.normal!==void 0&&(z=2),P.morphAttributes.color!==void 0&&(z=3);let U,D,Y,J;if(q){let nn=Zn[q];U=nn.vertexShader,D=nn.fragmentShader}else U=v.vertexShader,D=v.fragmentShader,c.update(v),Y=c.getVertexShaderID(v),J=c.getFragmentShaderID(v);let et=i.getRenderTarget(),it=H.isInstancedMesh===!0,rt=H.isBatchedMesh===!0,lt=!!v.map,St=!!v.matcap,k=!!V,ct=!!v.aoMap,Z=!!v.lightMap,ot=!!v.bumpMap,$=!!v.normalMap,wt=!!v.displacementMap,pt=!!v.emissiveMap,I=!!v.metalnessMap,C=!!v.roughnessMap,Q=v.anisotropy>0,ht=v.clearcoat>0,at=v.iridescence>0,st=v.sheen>0,Et=v.transmission>0,ft=Q&&!!v.anisotropyMap,yt=ht&&!!v.clearcoatMap,Ct=ht&&!!v.clearcoatNormalMap,Gt=ht&&!!v.clearcoatRoughnessMap,ut=at&&!!v.iridescenceMap,ie=at&&!!v.iridescenceThicknessMap,jt=st&&!!v.sheenColorMap,kt=st&&!!v.sheenRoughnessMap,Ft=!!v.specularMap,Pt=!!v.specularColorMap,Vt=!!v.specularIntensityMap,se=Et&&!!v.transmissionMap,Te=Et&&!!v.thicknessMap,Ht=!!v.gradientMap,xt=!!v.alphaMap,W=v.alphaTest>0,Mt=!!v.alphaHash,bt=!!v.extensions,zt=!!P.attributes.uv1,Dt=!!P.attributes.uv2,fe=!!P.attributes.uv3,ue=Ui;return v.toneMapped&&(et===null||et.isXRRenderTarget===!0)&&(ue=i.toneMapping),{isWebGL2:h,shaderID:q,shaderType:v.type,shaderName:v.name,vertexShader:U,fragmentShader:D,defines:v.defines,customVertexShaderID:Y,customFragmentShaderID:J,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:p,batching:rt,instancing:it,instancingColor:it&&H.instanceColor!==null,supportsVertexTextures:u,outputColorSpace:et===null?i.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:gi,map:lt,matcap:St,envMap:k,envMapMode:k&&V.mapping,envMapCubeUVHeight:X,aoMap:ct,lightMap:Z,bumpMap:ot,normalMap:$,displacementMap:u&&wt,emissiveMap:pt,normalMapObjectSpace:$&&v.normalMapType===Np,normalMapTangentSpace:$&&v.normalMapType===Dl,metalnessMap:I,roughnessMap:C,anisotropy:Q,anisotropyMap:ft,clearcoat:ht,clearcoatMap:yt,clearcoatNormalMap:Ct,clearcoatRoughnessMap:Gt,iridescence:at,iridescenceMap:ut,iridescenceThicknessMap:ie,sheen:st,sheenColorMap:jt,sheenRoughnessMap:kt,specularMap:Ft,specularColorMap:Pt,specularIntensityMap:Vt,transmission:Et,transmissionMap:se,thicknessMap:Te,gradientMap:Ht,opaque:v.transparent===!1&&v.blending===Di,alphaMap:xt,alphaTest:W,alphaHash:Mt,combine:v.combine,mapUv:lt&&x(v.map.channel),aoMapUv:ct&&x(v.aoMap.channel),lightMapUv:Z&&x(v.lightMap.channel),bumpMapUv:ot&&x(v.bumpMap.channel),normalMapUv:$&&x(v.normalMap.channel),displacementMapUv:wt&&x(v.displacementMap.channel),emissiveMapUv:pt&&x(v.emissiveMap.channel),metalnessMapUv:I&&x(v.metalnessMap.channel),roughnessMapUv:C&&x(v.roughnessMap.channel),anisotropyMapUv:ft&&x(v.anisotropyMap.channel),clearcoatMapUv:yt&&x(v.clearcoatMap.channel),clearcoatNormalMapUv:Ct&&x(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Gt&&x(v.clearcoatRoughnessMap.channel),iridescenceMapUv:ut&&x(v.iridescenceMap.channel),iridescenceThicknessMapUv:ie&&x(v.iridescenceThicknessMap.channel),sheenColorMapUv:jt&&x(v.sheenColorMap.channel),sheenRoughnessMapUv:kt&&x(v.sheenRoughnessMap.channel),specularMapUv:Ft&&x(v.specularMap.channel),specularColorMapUv:Pt&&x(v.specularColorMap.channel),specularIntensityMapUv:Vt&&x(v.specularIntensityMap.channel),transmissionMapUv:se&&x(v.transmissionMap.channel),thicknessMapUv:Te&&x(v.thicknessMap.channel),alphaMapUv:xt&&x(v.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&($||Q),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,vertexUv1s:zt,vertexUv2s:Dt,vertexUv3s:fe,pointsUvs:H.isPoints===!0&&!!P.attributes.uv&&(lt||xt),fog:!!T,useFog:v.fog===!0,fogExp2:T&&T.isFogExp2,flatShading:v.flatShading===!0,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:f,skinning:H.isSkinnedMesh===!0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:B,morphTextureStride:z,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:ue,useLegacyLights:i._useLegacyLights,decodeVideoTexture:lt&&v.map.isVideoTexture===!0&&de.getTransfer(v.map.colorSpace)===Re,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===ge,flipSided:v.side===en,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionDerivatives:bt&&v.extensions.derivatives===!0,extensionFragDepth:bt&&v.extensions.fragDepth===!0,extensionDrawBuffers:bt&&v.extensions.drawBuffers===!0,extensionShaderTextureLOD:bt&&v.extensions.shaderTextureLOD===!0,extensionClipCullDistance:bt&&v.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()}}function d(v){let E=[];if(v.shaderID?E.push(v.shaderID):(E.push(v.customVertexShaderID),E.push(v.customFragmentShaderID)),v.defines!==void 0)for(let R in v.defines)E.push(R),E.push(v.defines[R]);return v.isRawShaderMaterial===!1&&(S(E,v),_(E,v),E.push(i.outputColorSpace)),E.push(v.customProgramCacheKey),E.join()}function S(v,E){v.push(E.precision),v.push(E.outputColorSpace),v.push(E.envMapMode),v.push(E.envMapCubeUVHeight),v.push(E.mapUv),v.push(E.alphaMapUv),v.push(E.lightMapUv),v.push(E.aoMapUv),v.push(E.bumpMapUv),v.push(E.normalMapUv),v.push(E.displacementMapUv),v.push(E.emissiveMapUv),v.push(E.metalnessMapUv),v.push(E.roughnessMapUv),v.push(E.anisotropyMapUv),v.push(E.clearcoatMapUv),v.push(E.clearcoatNormalMapUv),v.push(E.clearcoatRoughnessMapUv),v.push(E.iridescenceMapUv),v.push(E.iridescenceThicknessMapUv),v.push(E.sheenColorMapUv),v.push(E.sheenRoughnessMapUv),v.push(E.specularMapUv),v.push(E.specularColorMapUv),v.push(E.specularIntensityMapUv),v.push(E.transmissionMapUv),v.push(E.thicknessMapUv),v.push(E.combine),v.push(E.fogExp2),v.push(E.sizeAttenuation),v.push(E.morphTargetsCount),v.push(E.morphAttributeCount),v.push(E.numDirLights),v.push(E.numPointLights),v.push(E.numSpotLights),v.push(E.numSpotLightMaps),v.push(E.numHemiLights),v.push(E.numRectAreaLights),v.push(E.numDirLightShadows),v.push(E.numPointLightShadows),v.push(E.numSpotLightShadows),v.push(E.numSpotLightShadowsWithMaps),v.push(E.numLightProbes),v.push(E.shadowMapType),v.push(E.toneMapping),v.push(E.numClippingPlanes),v.push(E.numClipIntersection),v.push(E.depthPacking)}function _(v,E){o.disableAll(),E.isWebGL2&&o.enable(0),E.supportsVertexTextures&&o.enable(1),E.instancing&&o.enable(2),E.instancingColor&&o.enable(3),E.matcap&&o.enable(4),E.envMap&&o.enable(5),E.normalMapObjectSpace&&o.enable(6),E.normalMapTangentSpace&&o.enable(7),E.clearcoat&&o.enable(8),E.iridescence&&o.enable(9),E.alphaTest&&o.enable(10),E.vertexColors&&o.enable(11),E.vertexAlphas&&o.enable(12),E.vertexUv1s&&o.enable(13),E.vertexUv2s&&o.enable(14),E.vertexUv3s&&o.enable(15),E.vertexTangents&&o.enable(16),E.anisotropy&&o.enable(17),E.alphaHash&&o.enable(18),E.batching&&o.enable(19),v.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.skinning&&o.enable(4),E.morphTargets&&o.enable(5),E.morphNormals&&o.enable(6),E.morphColors&&o.enable(7),E.premultipliedAlpha&&o.enable(8),E.shadowMapEnabled&&o.enable(9),E.useLegacyLights&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),v.push(o.mask)}function y(v){let E=m[v.type],R;if(E){let N=Zn[E];R=Nl.clone(N.uniforms)}else R=v.uniforms;return R}function b(v,E){let R;for(let N=0,H=l.length;N<H;N++){let T=l[N];if(T.cacheKey===E){R=T,++R.usedTimes;break}}return R===void 0&&(R=new px(i,E,v,r),l.push(R)),R}function M(v){if(--v.usedTimes===0){let E=l.indexOf(v);l[E]=l[l.length-1],l.pop(),v.destroy()}}function w(v){c.remove(v)}function A(){c.dispose()}return{getParameters:g,getProgramCacheKey:d,getUniforms:y,acquireProgram:b,releaseProgram:M,releaseShaderCache:w,programs:l,dispose:A}}function xx(){let i=new WeakMap;function t(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function e(r){i.delete(r)}function n(r,a,o){i.get(r)[a]=o}function s(){i=new WeakMap}return{get:t,remove:e,update:n,dispose:s}}function _x(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Vf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Wf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(f,u,p,m,x,g){let d=i[t];return d===void 0?(d={id:f.id,object:f,geometry:u,material:p,groupOrder:m,renderOrder:f.renderOrder,z:x,group:g},i[t]=d):(d.id=f.id,d.object=f,d.geometry=u,d.material=p,d.groupOrder=m,d.renderOrder=f.renderOrder,d.z=x,d.group=g),t++,d}function o(f,u,p,m,x,g){let d=a(f,u,p,m,x,g);p.transmission>0?n.push(d):p.transparent===!0?s.push(d):e.push(d)}function c(f,u,p,m,x,g){let d=a(f,u,p,m,x,g);p.transmission>0?n.unshift(d):p.transparent===!0?s.unshift(d):e.unshift(d)}function l(f,u){e.length>1&&e.sort(f||_x),n.length>1&&n.sort(u||Vf),s.length>1&&s.sort(u||Vf)}function h(){for(let f=t,u=i.length;f<u;f++){let p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function vx(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Wf,i.set(n,[a])):s>=r.length?(a=new Wf,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function yx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new G,color:new Lt};break;case"SpotLight":e={position:new G,direction:new G,color:new Lt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new G,color:new Lt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new G,skyColor:new Lt,groundColor:new Lt};break;case"RectAreaLight":e={color:new Lt,position:new G,halfWidth:new G,halfHeight:new G};break}return i[t.id]=e,e}}}function Mx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var bx=0;function Sx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function wx(i,t){let e=new yx,n=Mx(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new G);let r=new G,a=new le,o=new le;function c(h,f){let u=0,p=0,m=0;for(let N=0;N<9;N++)s.probe[N].set(0,0,0);let x=0,g=0,d=0,S=0,_=0,y=0,b=0,M=0,w=0,A=0,v=0;h.sort(Sx);let E=f===!0?Math.PI:1;for(let N=0,H=h.length;N<H;N++){let T=h[N],P=T.color,O=T.intensity,V=T.distance,X=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)u+=P.r*O*E,p+=P.g*O*E,m+=P.b*O*E;else if(T.isLightProbe){for(let q=0;q<9;q++)s.probe[q].addScaledVector(T.sh.coefficients[q],O);v++}else if(T.isDirectionalLight){let q=e.get(T);if(q.color.copy(T.color).multiplyScalar(T.intensity*E),T.castShadow){let L=T.shadow,B=n.get(T);B.shadowBias=L.bias,B.shadowNormalBias=L.normalBias,B.shadowRadius=L.radius,B.shadowMapSize=L.mapSize,s.directionalShadow[x]=B,s.directionalShadowMap[x]=X,s.directionalShadowMatrix[x]=T.shadow.matrix,y++}s.directional[x]=q,x++}else if(T.isSpotLight){let q=e.get(T);q.position.setFromMatrixPosition(T.matrixWorld),q.color.copy(P).multiplyScalar(O*E),q.distance=V,q.coneCos=Math.cos(T.angle),q.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),q.decay=T.decay,s.spot[d]=q;let L=T.shadow;if(T.map&&(s.spotLightMap[w]=T.map,w++,L.updateMatrices(T),T.castShadow&&A++),s.spotLightMatrix[d]=L.matrix,T.castShadow){let B=n.get(T);B.shadowBias=L.bias,B.shadowNormalBias=L.normalBias,B.shadowRadius=L.radius,B.shadowMapSize=L.mapSize,s.spotShadow[d]=B,s.spotShadowMap[d]=X,M++}d++}else if(T.isRectAreaLight){let q=e.get(T);q.color.copy(P).multiplyScalar(O),q.halfWidth.set(T.width*.5,0,0),q.halfHeight.set(0,T.height*.5,0),s.rectArea[S]=q,S++}else if(T.isPointLight){let q=e.get(T);if(q.color.copy(T.color).multiplyScalar(T.intensity*E),q.distance=T.distance,q.decay=T.decay,T.castShadow){let L=T.shadow,B=n.get(T);B.shadowBias=L.bias,B.shadowNormalBias=L.normalBias,B.shadowRadius=L.radius,B.shadowMapSize=L.mapSize,B.shadowCameraNear=L.camera.near,B.shadowCameraFar=L.camera.far,s.pointShadow[g]=B,s.pointShadowMap[g]=X,s.pointShadowMatrix[g]=T.shadow.matrix,b++}s.point[g]=q,g++}else if(T.isHemisphereLight){let q=e.get(T);q.skyColor.copy(T.color).multiplyScalar(O*E),q.groundColor.copy(T.groundColor).multiplyScalar(O*E),s.hemi[_]=q,_++}}S>0&&(t.isWebGL2?i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=_t.LTC_FLOAT_1,s.rectAreaLTC2=_t.LTC_FLOAT_2):(s.rectAreaLTC1=_t.LTC_HALF_1,s.rectAreaLTC2=_t.LTC_HALF_2):i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=_t.LTC_FLOAT_1,s.rectAreaLTC2=_t.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=_t.LTC_HALF_1,s.rectAreaLTC2=_t.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=u,s.ambient[1]=p,s.ambient[2]=m;let R=s.hash;(R.directionalLength!==x||R.pointLength!==g||R.spotLength!==d||R.rectAreaLength!==S||R.hemiLength!==_||R.numDirectionalShadows!==y||R.numPointShadows!==b||R.numSpotShadows!==M||R.numSpotMaps!==w||R.numLightProbes!==v)&&(s.directional.length=x,s.spot.length=d,s.rectArea.length=S,s.point.length=g,s.hemi.length=_,s.directionalShadow.length=y,s.directionalShadowMap.length=y,s.pointShadow.length=b,s.pointShadowMap.length=b,s.spotShadow.length=M,s.spotShadowMap.length=M,s.directionalShadowMatrix.length=y,s.pointShadowMatrix.length=b,s.spotLightMatrix.length=M+w-A,s.spotLightMap.length=w,s.numSpotLightShadowsWithMaps=A,s.numLightProbes=v,R.directionalLength=x,R.pointLength=g,R.spotLength=d,R.rectAreaLength=S,R.hemiLength=_,R.numDirectionalShadows=y,R.numPointShadows=b,R.numSpotShadows=M,R.numSpotMaps=w,R.numLightProbes=v,s.version=bx++)}function l(h,f){let u=0,p=0,m=0,x=0,g=0,d=f.matrixWorldInverse;for(let S=0,_=h.length;S<_;S++){let y=h[S];if(y.isDirectionalLight){let b=s.directional[u];b.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(d),u++}else if(y.isSpotLight){let b=s.spot[m];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(d),b.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(d),m++}else if(y.isRectAreaLight){let b=s.rectArea[x];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(d),o.identity(),a.copy(y.matrixWorld),a.premultiply(d),o.extractRotation(a),b.halfWidth.set(y.width*.5,0,0),b.halfHeight.set(0,y.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),x++}else if(y.isPointLight){let b=s.point[p];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(d),p++}else if(y.isHemisphereLight){let b=s.hemi[g];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(d),g++}}}return{setup:c,setupView:l,state:s}}function Xf(i,t){let e=new wx(i,t),n=[],s=[];function r(){n.length=0,s.length=0}function a(f){n.push(f)}function o(f){s.push(f)}function c(f){e.setup(n,f)}function l(f){e.setupView(n,f)}return{init:r,state:{lightsArray:n,shadowsArray:s,lights:e},setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function Ex(i,t){let e=new WeakMap;function n(r,a=0){let o=e.get(r),c;return o===void 0?(c=new Xf(i,t),e.set(r,[c])):a>=o.length?(c=new Xf(i,t),o.push(c)):c=o[a],c}function s(){e=new WeakMap}return{get:n,dispose:s}}var il=class extends Gn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Dp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},sl=class extends Gn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Tx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ax=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Rx(i,t,e){let n=new wr,s=new dt,r=new dt,a=new $e,o=new il({depthPacking:Up}),c=new sl,l={},h=e.maxTextureSize,f={[Fi]:en,[en]:Fi,[ge]:ge},u=new ye({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new dt},radius:{value:4}},vertexShader:Tx,fragmentShader:Ax}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let m=new Qt;m.setAttribute("position",new xe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ae(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=lu;let d=this.type;this.render=function(M,w,A){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;let v=i.getRenderTarget(),E=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),N=i.state;N.setBlending(Li),N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let H=d!==fi&&this.type===fi,T=d===fi&&this.type!==fi;for(let P=0,O=M.length;P<O;P++){let V=M[P],X=V.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",V,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let q=X.getFrameExtents();if(s.multiply(q),r.copy(X.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/q.x),s.x=r.x*q.x,X.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/q.y),s.y=r.y*q.y,X.mapSize.y=r.y)),X.map===null||H===!0||T===!0){let B=this.type!==fi?{minFilter:on,magFilter:on}:{};X.map!==null&&X.map.dispose(),X.map=new vn(s.x,s.y,B),X.map.texture.name=V.name+".shadowMap",X.camera.updateProjectionMatrix()}i.setRenderTarget(X.map),i.clear();let L=X.getViewportCount();for(let B=0;B<L;B++){let z=X.getViewport(B);a.set(r.x*z.x,r.y*z.y,r.x*z.z,r.y*z.w),N.viewport(a),X.updateMatrices(V,B),n=X.getFrustum(),y(w,A,X.camera,V,this.type)}X.isPointLightShadow!==!0&&this.type===fi&&S(X,A),X.needsUpdate=!1}d=this.type,g.needsUpdate=!1,i.setRenderTarget(v,E,R)};function S(M,w){let A=t.update(x);u.defines.VSM_SAMPLES!==M.blurSamples&&(u.defines.VSM_SAMPLES=M.blurSamples,p.defines.VSM_SAMPLES=M.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new vn(s.x,s.y)),u.uniforms.shadow_pass.value=M.map.texture,u.uniforms.resolution.value=M.mapSize,u.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(w,null,A,u,x,null),p.uniforms.shadow_pass.value=M.mapPass.texture,p.uniforms.resolution.value=M.mapSize,p.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(w,null,A,p,x,null)}function _(M,w,A,v){let E=null,R=A.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(R!==void 0)E=R;else if(E=A.isPointLight===!0?c:o,i.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){let N=E.uuid,H=w.uuid,T=l[N];T===void 0&&(T={},l[N]=T);let P=T[H];P===void 0&&(P=E.clone(),T[H]=P,w.addEventListener("dispose",b)),E=P}if(E.visible=w.visible,E.wireframe=w.wireframe,v===fi?E.side=w.shadowSide!==null?w.shadowSide:w.side:E.side=w.shadowSide!==null?w.shadowSide:f[w.side],E.alphaMap=w.alphaMap,E.alphaTest=w.alphaTest,E.map=w.map,E.clipShadows=w.clipShadows,E.clippingPlanes=w.clippingPlanes,E.clipIntersection=w.clipIntersection,E.displacementMap=w.displacementMap,E.displacementScale=w.displacementScale,E.displacementBias=w.displacementBias,E.wireframeLinewidth=w.wireframeLinewidth,E.linewidth=w.linewidth,A.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let N=i.properties.get(E);N.light=A}return E}function y(M,w,A,v,E){if(M.visible===!1)return;if(M.layers.test(w.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&E===fi)&&(!M.frustumCulled||n.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,M.matrixWorld);let H=t.update(M),T=M.material;if(Array.isArray(T)){let P=H.groups;for(let O=0,V=P.length;O<V;O++){let X=P[O],q=T[X.materialIndex];if(q&&q.visible){let L=_(M,q,v,E);M.onBeforeShadow(i,M,w,A,H,L,X),i.renderBufferDirect(A,null,H,L,M,X),M.onAfterShadow(i,M,w,A,H,L,X)}}}else if(T.visible){let P=_(M,T,v,E);M.onBeforeShadow(i,M,w,A,H,P,null),i.renderBufferDirect(A,null,H,P,M,null),M.onAfterShadow(i,M,w,A,H,P,null)}}let N=M.children;for(let H=0,T=N.length;H<T;H++)y(N[H],w,A,v,E)}function b(M){M.target.removeEventListener("dispose",b);for(let A in l){let v=l[A],E=M.target.uuid;E in v&&(v[E].dispose(),delete v[E])}}}function Cx(i,t,e){let n=e.isWebGL2;function s(){let W=!1,Mt=new $e,bt=null,zt=new $e(0,0,0,0);return{setMask:function(Dt){bt!==Dt&&!W&&(i.colorMask(Dt,Dt,Dt,Dt),bt=Dt)},setLocked:function(Dt){W=Dt},setClear:function(Dt,fe,ue,Ae,nn){nn===!0&&(Dt*=Ae,fe*=Ae,ue*=Ae),Mt.set(Dt,fe,ue,Ae),zt.equals(Mt)===!1&&(i.clearColor(Dt,fe,ue,Ae),zt.copy(Mt))},reset:function(){W=!1,bt=null,zt.set(-1,0,0,0)}}}function r(){let W=!1,Mt=null,bt=null,zt=null;return{setTest:function(Dt){Dt?rt(i.DEPTH_TEST):lt(i.DEPTH_TEST)},setMask:function(Dt){Mt!==Dt&&!W&&(i.depthMask(Dt),Mt=Dt)},setFunc:function(Dt){if(bt!==Dt){switch(Dt){case hp:i.depthFunc(i.NEVER);break;case fp:i.depthFunc(i.ALWAYS);break;case up:i.depthFunc(i.LESS);break;case Fa:i.depthFunc(i.LEQUAL);break;case dp:i.depthFunc(i.EQUAL);break;case pp:i.depthFunc(i.GEQUAL);break;case mp:i.depthFunc(i.GREATER);break;case gp:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}bt=Dt}},setLocked:function(Dt){W=Dt},setClear:function(Dt){zt!==Dt&&(i.clearDepth(Dt),zt=Dt)},reset:function(){W=!1,Mt=null,bt=null,zt=null}}}function a(){let W=!1,Mt=null,bt=null,zt=null,Dt=null,fe=null,ue=null,Ae=null,nn=null;return{setTest:function(ve){W||(ve?rt(i.STENCIL_TEST):lt(i.STENCIL_TEST))},setMask:function(ve){Mt!==ve&&!W&&(i.stencilMask(ve),Mt=ve)},setFunc:function(ve,sn,$n){(bt!==ve||zt!==sn||Dt!==$n)&&(i.stencilFunc(ve,sn,$n),bt=ve,zt=sn,Dt=$n)},setOp:function(ve,sn,$n){(fe!==ve||ue!==sn||Ae!==$n)&&(i.stencilOp(ve,sn,$n),fe=ve,ue=sn,Ae=$n)},setLocked:function(ve){W=ve},setClear:function(ve){nn!==ve&&(i.clearStencil(ve),nn=ve)},reset:function(){W=!1,Mt=null,bt=null,zt=null,Dt=null,fe=null,ue=null,Ae=null,nn=null}}}let o=new s,c=new r,l=new a,h=new WeakMap,f=new WeakMap,u={},p={},m=new WeakMap,x=[],g=null,d=!1,S=null,_=null,y=null,b=null,M=null,w=null,A=null,v=new Lt(0,0,0),E=0,R=!1,N=null,H=null,T=null,P=null,O=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,q=0,L=i.getParameter(i.VERSION);L.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(L)[1]),X=q>=1):L.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(L)[1]),X=q>=2);let B=null,z={},U=i.getParameter(i.SCISSOR_BOX),D=i.getParameter(i.VIEWPORT),Y=new $e().fromArray(U),J=new $e().fromArray(D);function et(W,Mt,bt,zt){let Dt=new Uint8Array(4),fe=i.createTexture();i.bindTexture(W,fe),i.texParameteri(W,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(W,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ue=0;ue<bt;ue++)n&&(W===i.TEXTURE_3D||W===i.TEXTURE_2D_ARRAY)?i.texImage3D(Mt,0,i.RGBA,1,1,zt,0,i.RGBA,i.UNSIGNED_BYTE,Dt):i.texImage2D(Mt+ue,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Dt);return fe}let it={};it[i.TEXTURE_2D]=et(i.TEXTURE_2D,i.TEXTURE_2D,1),it[i.TEXTURE_CUBE_MAP]=et(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(it[i.TEXTURE_2D_ARRAY]=et(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),it[i.TEXTURE_3D]=et(i.TEXTURE_3D,i.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),c.setClear(1),l.setClear(0),rt(i.DEPTH_TEST),c.setFunc(Fa),pt(!1),I(Eh),rt(i.CULL_FACE),$(Li);function rt(W){u[W]!==!0&&(i.enable(W),u[W]=!0)}function lt(W){u[W]!==!1&&(i.disable(W),u[W]=!1)}function St(W,Mt){return p[W]!==Mt?(i.bindFramebuffer(W,Mt),p[W]=Mt,n&&(W===i.DRAW_FRAMEBUFFER&&(p[i.FRAMEBUFFER]=Mt),W===i.FRAMEBUFFER&&(p[i.DRAW_FRAMEBUFFER]=Mt)),!0):!1}function k(W,Mt){let bt=x,zt=!1;if(W)if(bt=m.get(Mt),bt===void 0&&(bt=[],m.set(Mt,bt)),W.isWebGLMultipleRenderTargets){let Dt=W.texture;if(bt.length!==Dt.length||bt[0]!==i.COLOR_ATTACHMENT0){for(let fe=0,ue=Dt.length;fe<ue;fe++)bt[fe]=i.COLOR_ATTACHMENT0+fe;bt.length=Dt.length,zt=!0}}else bt[0]!==i.COLOR_ATTACHMENT0&&(bt[0]=i.COLOR_ATTACHMENT0,zt=!0);else bt[0]!==i.BACK&&(bt[0]=i.BACK,zt=!0);zt&&(e.isWebGL2?i.drawBuffers(bt):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(bt))}function ct(W){return g!==W?(i.useProgram(W),g=W,!0):!1}let Z={[is]:i.FUNC_ADD,[Zd]:i.FUNC_SUBTRACT,[Qd]:i.FUNC_REVERSE_SUBTRACT};if(n)Z[Rh]=i.MIN,Z[Ch]=i.MAX;else{let W=t.get("EXT_blend_minmax");W!==null&&(Z[Rh]=W.MIN_EXT,Z[Ch]=W.MAX_EXT)}let ot={[Jd]:i.ZERO,[Kd]:i.ONE,[jd]:i.SRC_COLOR,[zc]:i.SRC_ALPHA,[rp]:i.SRC_ALPHA_SATURATE,[ip]:i.DST_COLOR,[ep]:i.DST_ALPHA,[tp]:i.ONE_MINUS_SRC_COLOR,[Bc]:i.ONE_MINUS_SRC_ALPHA,[sp]:i.ONE_MINUS_DST_COLOR,[np]:i.ONE_MINUS_DST_ALPHA,[ap]:i.CONSTANT_COLOR,[op]:i.ONE_MINUS_CONSTANT_COLOR,[cp]:i.CONSTANT_ALPHA,[lp]:i.ONE_MINUS_CONSTANT_ALPHA};function $(W,Mt,bt,zt,Dt,fe,ue,Ae,nn,ve){if(W===Li){d===!0&&(lt(i.BLEND),d=!1);return}if(d===!1&&(rt(i.BLEND),d=!0),W!==$d){if(W!==S||ve!==R){if((_!==is||M!==is)&&(i.blendEquation(i.FUNC_ADD),_=is,M=is),ve)switch(W){case Di:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Hn:i.blendFunc(i.ONE,i.ONE);break;case Th:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ah:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}else switch(W){case Di:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Hn:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Th:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ah:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}y=null,b=null,w=null,A=null,v.set(0,0,0),E=0,S=W,R=ve}return}Dt=Dt||Mt,fe=fe||bt,ue=ue||zt,(Mt!==_||Dt!==M)&&(i.blendEquationSeparate(Z[Mt],Z[Dt]),_=Mt,M=Dt),(bt!==y||zt!==b||fe!==w||ue!==A)&&(i.blendFuncSeparate(ot[bt],ot[zt],ot[fe],ot[ue]),y=bt,b=zt,w=fe,A=ue),(Ae.equals(v)===!1||nn!==E)&&(i.blendColor(Ae.r,Ae.g,Ae.b,nn),v.copy(Ae),E=nn),S=W,R=!1}function wt(W,Mt){W.side===ge?lt(i.CULL_FACE):rt(i.CULL_FACE);let bt=W.side===en;Mt&&(bt=!bt),pt(bt),W.blending===Di&&W.transparent===!1?$(Li):$(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),c.setFunc(W.depthFunc),c.setTest(W.depthTest),c.setMask(W.depthWrite),o.setMask(W.colorWrite);let zt=W.stencilWrite;l.setTest(zt),zt&&(l.setMask(W.stencilWriteMask),l.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),l.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),Q(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?rt(i.SAMPLE_ALPHA_TO_COVERAGE):lt(i.SAMPLE_ALPHA_TO_COVERAGE)}function pt(W){N!==W&&(W?i.frontFace(i.CW):i.frontFace(i.CCW),N=W)}function I(W){W!==Xd?(rt(i.CULL_FACE),W!==H&&(W===Eh?i.cullFace(i.BACK):W===qd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):lt(i.CULL_FACE),H=W}function C(W){W!==T&&(X&&i.lineWidth(W),T=W)}function Q(W,Mt,bt){W?(rt(i.POLYGON_OFFSET_FILL),(P!==Mt||O!==bt)&&(i.polygonOffset(Mt,bt),P=Mt,O=bt)):lt(i.POLYGON_OFFSET_FILL)}function ht(W){W?rt(i.SCISSOR_TEST):lt(i.SCISSOR_TEST)}function at(W){W===void 0&&(W=i.TEXTURE0+V-1),B!==W&&(i.activeTexture(W),B=W)}function st(W,Mt,bt){bt===void 0&&(B===null?bt=i.TEXTURE0+V-1:bt=B);let zt=z[bt];zt===void 0&&(zt={type:void 0,texture:void 0},z[bt]=zt),(zt.type!==W||zt.texture!==Mt)&&(B!==bt&&(i.activeTexture(bt),B=bt),i.bindTexture(W,Mt||it[W]),zt.type=W,zt.texture=Mt)}function Et(){let W=z[B];W!==void 0&&W.type!==void 0&&(i.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function ft(){try{i.compressedTexImage2D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function yt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Ct(){try{i.texSubImage2D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Gt(){try{i.texSubImage3D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ut(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ie(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function jt(){try{i.texStorage2D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function kt(){try{i.texStorage3D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Ft(){try{i.texImage2D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Pt(){try{i.texImage3D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Vt(W){Y.equals(W)===!1&&(i.scissor(W.x,W.y,W.z,W.w),Y.copy(W))}function se(W){J.equals(W)===!1&&(i.viewport(W.x,W.y,W.z,W.w),J.copy(W))}function Te(W,Mt){let bt=f.get(Mt);bt===void 0&&(bt=new WeakMap,f.set(Mt,bt));let zt=bt.get(W);zt===void 0&&(zt=i.getUniformBlockIndex(Mt,W.name),bt.set(W,zt))}function Ht(W,Mt){let zt=f.get(Mt).get(W);h.get(Mt)!==zt&&(i.uniformBlockBinding(Mt,zt,W.__bindingPointIndex),h.set(Mt,zt))}function xt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),n===!0&&(i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},B=null,z={},p={},m=new WeakMap,x=[],g=null,d=!1,S=null,_=null,y=null,b=null,M=null,w=null,A=null,v=new Lt(0,0,0),E=0,R=!1,N=null,H=null,T=null,P=null,O=null,Y.set(0,0,i.canvas.width,i.canvas.height),J.set(0,0,i.canvas.width,i.canvas.height),o.reset(),c.reset(),l.reset()}return{buffers:{color:o,depth:c,stencil:l},enable:rt,disable:lt,bindFramebuffer:St,drawBuffers:k,useProgram:ct,setBlending:$,setMaterial:wt,setFlipSided:pt,setCullFace:I,setLineWidth:C,setPolygonOffset:Q,setScissorTest:ht,activeTexture:at,bindTexture:st,unbindTexture:Et,compressedTexImage2D:ft,compressedTexImage3D:yt,texImage2D:Ft,texImage3D:Pt,updateUBOMapping:Te,uniformBlockBinding:Ht,texStorage2D:jt,texStorage3D:kt,texSubImage2D:Ct,texSubImage3D:Gt,compressedTexSubImage2D:ut,compressedTexSubImage3D:ie,scissor:Vt,viewport:se,reset:xt}}function Px(i,t,e,n,s,r,a){let o=s.isWebGL2,c=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,f,u=new WeakMap,p=!1;try{p=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(I){}function m(I,C){return p?new OffscreenCanvas(I,C):Va("canvas")}function x(I,C,Q,ht){let at=1;if((I.width>ht||I.height>ht)&&(at=ht/Math.max(I.width,I.height)),at<1||C===!0)if(typeof HTMLImageElement!="undefined"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&I instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&I instanceof ImageBitmap){let st=C?qc:Math.floor,Et=st(at*I.width),ft=st(at*I.height);f===void 0&&(f=m(Et,ft));let yt=Q?m(Et,ft):f;return yt.width=Et,yt.height=ft,yt.getContext("2d").drawImage(I,0,0,Et,ft),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+I.width+"x"+I.height+") to ("+Et+"x"+ft+")."),yt}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+I.width+"x"+I.height+")."),I;return I}function g(I){return cf(I.width)&&cf(I.height)}function d(I){return o?!1:I.wrapS!==Bn||I.wrapT!==Bn||I.minFilter!==on&&I.minFilter!==An}function S(I,C){return I.generateMipmaps&&C&&I.minFilter!==on&&I.minFilter!==An}function _(I){i.generateMipmap(I)}function y(I,C,Q,ht,at=!1){if(o===!1)return C;if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let st=C;if(C===i.RED&&(Q===i.FLOAT&&(st=i.R32F),Q===i.HALF_FLOAT&&(st=i.R16F),Q===i.UNSIGNED_BYTE&&(st=i.R8)),C===i.RED_INTEGER&&(Q===i.UNSIGNED_BYTE&&(st=i.R8UI),Q===i.UNSIGNED_SHORT&&(st=i.R16UI),Q===i.UNSIGNED_INT&&(st=i.R32UI),Q===i.BYTE&&(st=i.R8I),Q===i.SHORT&&(st=i.R16I),Q===i.INT&&(st=i.R32I)),C===i.RG&&(Q===i.FLOAT&&(st=i.RG32F),Q===i.HALF_FLOAT&&(st=i.RG16F),Q===i.UNSIGNED_BYTE&&(st=i.RG8)),C===i.RGBA){let Et=at?Ba:de.getTransfer(ht);Q===i.FLOAT&&(st=i.RGBA32F),Q===i.HALF_FLOAT&&(st=i.RGBA16F),Q===i.UNSIGNED_BYTE&&(st=Et===Re?i.SRGB8_ALPHA8:i.RGBA8),Q===i.UNSIGNED_SHORT_4_4_4_4&&(st=i.RGBA4),Q===i.UNSIGNED_SHORT_5_5_5_1&&(st=i.RGB5_A1)}return(st===i.R16F||st===i.R32F||st===i.RG16F||st===i.RG32F||st===i.RGBA16F||st===i.RGBA32F)&&t.get("EXT_color_buffer_float"),st}function b(I,C,Q){return S(I,Q)===!0||I.isFramebufferTexture&&I.minFilter!==on&&I.minFilter!==An?Math.log2(Math.max(C.width,C.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?C.mipmaps.length:1}function M(I){return I===on||I===Ph||I===ec?i.NEAREST:i.LINEAR}function w(I){let C=I.target;C.removeEventListener("dispose",w),v(C),C.isVideoTexture&&h.delete(C)}function A(I){let C=I.target;C.removeEventListener("dispose",A),R(C)}function v(I){let C=n.get(I);if(C.__webglInit===void 0)return;let Q=I.source,ht=u.get(Q);if(ht){let at=ht[C.__cacheKey];at.usedTimes--,at.usedTimes===0&&E(I),Object.keys(ht).length===0&&u.delete(Q)}n.remove(I)}function E(I){let C=n.get(I);i.deleteTexture(C.__webglTexture);let Q=I.source,ht=u.get(Q);delete ht[C.__cacheKey],a.memory.textures--}function R(I){let C=I.texture,Q=n.get(I),ht=n.get(C);if(ht.__webglTexture!==void 0&&(i.deleteTexture(ht.__webglTexture),a.memory.textures--),I.depthTexture&&I.depthTexture.dispose(),I.isWebGLCubeRenderTarget)for(let at=0;at<6;at++){if(Array.isArray(Q.__webglFramebuffer[at]))for(let st=0;st<Q.__webglFramebuffer[at].length;st++)i.deleteFramebuffer(Q.__webglFramebuffer[at][st]);else i.deleteFramebuffer(Q.__webglFramebuffer[at]);Q.__webglDepthbuffer&&i.deleteRenderbuffer(Q.__webglDepthbuffer[at])}else{if(Array.isArray(Q.__webglFramebuffer))for(let at=0;at<Q.__webglFramebuffer.length;at++)i.deleteFramebuffer(Q.__webglFramebuffer[at]);else i.deleteFramebuffer(Q.__webglFramebuffer);if(Q.__webglDepthbuffer&&i.deleteRenderbuffer(Q.__webglDepthbuffer),Q.__webglMultisampledFramebuffer&&i.deleteFramebuffer(Q.__webglMultisampledFramebuffer),Q.__webglColorRenderbuffer)for(let at=0;at<Q.__webglColorRenderbuffer.length;at++)Q.__webglColorRenderbuffer[at]&&i.deleteRenderbuffer(Q.__webglColorRenderbuffer[at]);Q.__webglDepthRenderbuffer&&i.deleteRenderbuffer(Q.__webglDepthRenderbuffer)}if(I.isWebGLMultipleRenderTargets)for(let at=0,st=C.length;at<st;at++){let Et=n.get(C[at]);Et.__webglTexture&&(i.deleteTexture(Et.__webglTexture),a.memory.textures--),n.remove(C[at])}n.remove(C),n.remove(I)}let N=0;function H(){N=0}function T(){let I=N;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),N+=1,I}function P(I){let C=[];return C.push(I.wrapS),C.push(I.wrapT),C.push(I.wrapR||0),C.push(I.magFilter),C.push(I.minFilter),C.push(I.anisotropy),C.push(I.internalFormat),C.push(I.format),C.push(I.type),C.push(I.generateMipmaps),C.push(I.premultiplyAlpha),C.push(I.flipY),C.push(I.unpackAlignment),C.push(I.colorSpace),C.join()}function O(I,C){let Q=n.get(I);if(I.isVideoTexture&&wt(I),I.isRenderTargetTexture===!1&&I.version>0&&Q.__version!==I.version){let ht=I.image;if(ht===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ht.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(Q,I,C);return}}e.bindTexture(i.TEXTURE_2D,Q.__webglTexture,i.TEXTURE0+C)}function V(I,C){let Q=n.get(I);if(I.version>0&&Q.__version!==I.version){Y(Q,I,C);return}e.bindTexture(i.TEXTURE_2D_ARRAY,Q.__webglTexture,i.TEXTURE0+C)}function X(I,C){let Q=n.get(I);if(I.version>0&&Q.__version!==I.version){Y(Q,I,C);return}e.bindTexture(i.TEXTURE_3D,Q.__webglTexture,i.TEXTURE0+C)}function q(I,C){let Q=n.get(I);if(I.version>0&&Q.__version!==I.version){J(Q,I,C);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture,i.TEXTURE0+C)}let L={[Oi]:i.REPEAT,[Bn]:i.CLAMP_TO_EDGE,[Gc]:i.MIRRORED_REPEAT},B={[on]:i.NEAREST,[Ph]:i.NEAREST_MIPMAP_NEAREST,[ec]:i.NEAREST_MIPMAP_LINEAR,[An]:i.LINEAR,[wp]:i.LINEAR_MIPMAP_NEAREST,[br]:i.LINEAR_MIPMAP_LINEAR},z={[Fp]:i.NEVER,[Gp]:i.ALWAYS,[Op]:i.LESS,[vu]:i.LEQUAL,[zp]:i.EQUAL,[Hp]:i.GEQUAL,[Bp]:i.GREATER,[kp]:i.NOTEQUAL};function U(I,C,Q){if(Q?(i.texParameteri(I,i.TEXTURE_WRAP_S,L[C.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,L[C.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,L[C.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,B[C.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,B[C.minFilter])):(i.texParameteri(I,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(I,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,i.CLAMP_TO_EDGE),(C.wrapS!==Bn||C.wrapT!==Bn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),i.texParameteri(I,i.TEXTURE_MAG_FILTER,M(C.magFilter)),i.texParameteri(I,i.TEXTURE_MIN_FILTER,M(C.minFilter)),C.minFilter!==on&&C.minFilter!==An&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),C.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,z[C.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){let ht=t.get("EXT_texture_filter_anisotropic");if(C.magFilter===on||C.minFilter!==ec&&C.minFilter!==br||C.type===Ii&&t.has("OES_texture_float_linear")===!1||o===!1&&C.type===zi&&t.has("OES_texture_half_float_linear")===!1)return;(C.anisotropy>1||n.get(C).__currentAnisotropy)&&(i.texParameterf(I,ht.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy)}}function D(I,C){let Q=!1;I.__webglInit===void 0&&(I.__webglInit=!0,C.addEventListener("dispose",w));let ht=C.source,at=u.get(ht);at===void 0&&(at={},u.set(ht,at));let st=P(C);if(st!==I.__cacheKey){at[st]===void 0&&(at[st]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,Q=!0),at[st].usedTimes++;let Et=at[I.__cacheKey];Et!==void 0&&(at[I.__cacheKey].usedTimes--,Et.usedTimes===0&&E(C)),I.__cacheKey=st,I.__webglTexture=at[st].texture}return Q}function Y(I,C,Q){let ht=i.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(ht=i.TEXTURE_2D_ARRAY),C.isData3DTexture&&(ht=i.TEXTURE_3D);let at=D(I,C),st=C.source;e.bindTexture(ht,I.__webglTexture,i.TEXTURE0+Q);let Et=n.get(st);if(st.version!==Et.__version||at===!0){e.activeTexture(i.TEXTURE0+Q);let ft=de.getPrimaries(de.workingColorSpace),yt=C.colorSpace===Rn?null:de.getPrimaries(C.colorSpace),Ct=C.colorSpace===Rn||ft===yt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct);let Gt=d(C)&&g(C.image)===!1,ut=x(C.image,Gt,!1,s.maxTextureSize);ut=pt(C,ut);let ie=g(ut)||o,jt=r.convert(C.format,C.colorSpace),kt=r.convert(C.type),Ft=y(C.internalFormat,jt,kt,C.colorSpace,C.isVideoTexture);U(ht,C,ie);let Pt,Vt=C.mipmaps,se=o&&C.isVideoTexture!==!0&&Ft!==xu,Te=Et.__version===void 0||at===!0,Ht=b(C,ut,ie);if(C.isDepthTexture)Ft=i.DEPTH_COMPONENT,o?C.type===Ii?Ft=i.DEPTH_COMPONENT32F:C.type===Pi?Ft=i.DEPTH_COMPONENT24:C.type===as?Ft=i.DEPTH24_STENCIL8:Ft=i.DEPTH_COMPONENT16:C.type===Ii&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),C.format===os&&Ft===i.DEPTH_COMPONENT&&C.type!==Ll&&C.type!==Pi&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),C.type=Pi,kt=r.convert(C.type)),C.format===qs&&Ft===i.DEPTH_COMPONENT&&(Ft=i.DEPTH_STENCIL,C.type!==as&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),C.type=as,kt=r.convert(C.type))),Te&&(se?e.texStorage2D(i.TEXTURE_2D,1,Ft,ut.width,ut.height):e.texImage2D(i.TEXTURE_2D,0,Ft,ut.width,ut.height,0,jt,kt,null));else if(C.isDataTexture)if(Vt.length>0&&ie){se&&Te&&e.texStorage2D(i.TEXTURE_2D,Ht,Ft,Vt[0].width,Vt[0].height);for(let xt=0,W=Vt.length;xt<W;xt++)Pt=Vt[xt],se?e.texSubImage2D(i.TEXTURE_2D,xt,0,0,Pt.width,Pt.height,jt,kt,Pt.data):e.texImage2D(i.TEXTURE_2D,xt,Ft,Pt.width,Pt.height,0,jt,kt,Pt.data);C.generateMipmaps=!1}else se?(Te&&e.texStorage2D(i.TEXTURE_2D,Ht,Ft,ut.width,ut.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,ut.width,ut.height,jt,kt,ut.data)):e.texImage2D(i.TEXTURE_2D,0,Ft,ut.width,ut.height,0,jt,kt,ut.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){se&&Te&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ht,Ft,Vt[0].width,Vt[0].height,ut.depth);for(let xt=0,W=Vt.length;xt<W;xt++)Pt=Vt[xt],C.format!==kn?jt!==null?se?e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xt,0,0,0,Pt.width,Pt.height,ut.depth,jt,Pt.data,0,0):e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,xt,Ft,Pt.width,Pt.height,ut.depth,0,Pt.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):se?e.texSubImage3D(i.TEXTURE_2D_ARRAY,xt,0,0,0,Pt.width,Pt.height,ut.depth,jt,kt,Pt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,xt,Ft,Pt.width,Pt.height,ut.depth,0,jt,kt,Pt.data)}else{se&&Te&&e.texStorage2D(i.TEXTURE_2D,Ht,Ft,Vt[0].width,Vt[0].height);for(let xt=0,W=Vt.length;xt<W;xt++)Pt=Vt[xt],C.format!==kn?jt!==null?se?e.compressedTexSubImage2D(i.TEXTURE_2D,xt,0,0,Pt.width,Pt.height,jt,Pt.data):e.compressedTexImage2D(i.TEXTURE_2D,xt,Ft,Pt.width,Pt.height,0,Pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):se?e.texSubImage2D(i.TEXTURE_2D,xt,0,0,Pt.width,Pt.height,jt,kt,Pt.data):e.texImage2D(i.TEXTURE_2D,xt,Ft,Pt.width,Pt.height,0,jt,kt,Pt.data)}else if(C.isDataArrayTexture)se?(Te&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ht,Ft,ut.width,ut.height,ut.depth),e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ut.width,ut.height,ut.depth,jt,kt,ut.data)):e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ft,ut.width,ut.height,ut.depth,0,jt,kt,ut.data);else if(C.isData3DTexture)se?(Te&&e.texStorage3D(i.TEXTURE_3D,Ht,Ft,ut.width,ut.height,ut.depth),e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ut.width,ut.height,ut.depth,jt,kt,ut.data)):e.texImage3D(i.TEXTURE_3D,0,Ft,ut.width,ut.height,ut.depth,0,jt,kt,ut.data);else if(C.isFramebufferTexture){if(Te)if(se)e.texStorage2D(i.TEXTURE_2D,Ht,Ft,ut.width,ut.height);else{let xt=ut.width,W=ut.height;for(let Mt=0;Mt<Ht;Mt++)e.texImage2D(i.TEXTURE_2D,Mt,Ft,xt,W,0,jt,kt,null),xt>>=1,W>>=1}}else if(Vt.length>0&&ie){se&&Te&&e.texStorage2D(i.TEXTURE_2D,Ht,Ft,Vt[0].width,Vt[0].height);for(let xt=0,W=Vt.length;xt<W;xt++)Pt=Vt[xt],se?e.texSubImage2D(i.TEXTURE_2D,xt,0,0,jt,kt,Pt):e.texImage2D(i.TEXTURE_2D,xt,Ft,jt,kt,Pt);C.generateMipmaps=!1}else se?(Te&&e.texStorage2D(i.TEXTURE_2D,Ht,Ft,ut.width,ut.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,jt,kt,ut)):e.texImage2D(i.TEXTURE_2D,0,Ft,jt,kt,ut);S(C,ie)&&_(ht),Et.__version=st.version,C.onUpdate&&C.onUpdate(C)}I.__version=C.version}function J(I,C,Q){if(C.image.length!==6)return;let ht=D(I,C),at=C.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+Q);let st=n.get(at);if(at.version!==st.__version||ht===!0){e.activeTexture(i.TEXTURE0+Q);let Et=de.getPrimaries(de.workingColorSpace),ft=C.colorSpace===Rn?null:de.getPrimaries(C.colorSpace),yt=C.colorSpace===Rn||Et===ft?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,yt);let Ct=C.isCompressedTexture||C.image[0].isCompressedTexture,Gt=C.image[0]&&C.image[0].isDataTexture,ut=[];for(let xt=0;xt<6;xt++)!Ct&&!Gt?ut[xt]=x(C.image[xt],!1,!0,s.maxCubemapSize):ut[xt]=Gt?C.image[xt].image:C.image[xt],ut[xt]=pt(C,ut[xt]);let ie=ut[0],jt=g(ie)||o,kt=r.convert(C.format,C.colorSpace),Ft=r.convert(C.type),Pt=y(C.internalFormat,kt,Ft,C.colorSpace),Vt=o&&C.isVideoTexture!==!0,se=st.__version===void 0||ht===!0,Te=b(C,ie,jt);U(i.TEXTURE_CUBE_MAP,C,jt);let Ht;if(Ct){Vt&&se&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Te,Pt,ie.width,ie.height);for(let xt=0;xt<6;xt++){Ht=ut[xt].mipmaps;for(let W=0;W<Ht.length;W++){let Mt=Ht[W];C.format!==kn?kt!==null?Vt?e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,W,0,0,Mt.width,Mt.height,kt,Mt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,W,Pt,Mt.width,Mt.height,0,Mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Vt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,W,0,0,Mt.width,Mt.height,kt,Ft,Mt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,W,Pt,Mt.width,Mt.height,0,kt,Ft,Mt.data)}}}else{Ht=C.mipmaps,Vt&&se&&(Ht.length>0&&Te++,e.texStorage2D(i.TEXTURE_CUBE_MAP,Te,Pt,ut[0].width,ut[0].height));for(let xt=0;xt<6;xt++)if(Gt){Vt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,ut[xt].width,ut[xt].height,kt,Ft,ut[xt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,Pt,ut[xt].width,ut[xt].height,0,kt,Ft,ut[xt].data);for(let W=0;W<Ht.length;W++){let bt=Ht[W].image[xt].image;Vt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,W+1,0,0,bt.width,bt.height,kt,Ft,bt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,W+1,Pt,bt.width,bt.height,0,kt,Ft,bt.data)}}else{Vt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,kt,Ft,ut[xt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,Pt,kt,Ft,ut[xt]);for(let W=0;W<Ht.length;W++){let Mt=Ht[W];Vt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,W+1,0,0,kt,Ft,Mt.image[xt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,W+1,Pt,kt,Ft,Mt.image[xt])}}}S(C,jt)&&_(i.TEXTURE_CUBE_MAP),st.__version=at.version,C.onUpdate&&C.onUpdate(C)}I.__version=C.version}function et(I,C,Q,ht,at,st){let Et=r.convert(Q.format,Q.colorSpace),ft=r.convert(Q.type),yt=y(Q.internalFormat,Et,ft,Q.colorSpace);if(!n.get(C).__hasExternalTextures){let Gt=Math.max(1,C.width>>st),ut=Math.max(1,C.height>>st);at===i.TEXTURE_3D||at===i.TEXTURE_2D_ARRAY?e.texImage3D(at,st,yt,Gt,ut,C.depth,0,Et,ft,null):e.texImage2D(at,st,yt,Gt,ut,0,Et,ft,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),$(C)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ht,at,n.get(Q).__webglTexture,0,ot(C)):(at===i.TEXTURE_2D||at>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&at<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ht,at,n.get(Q).__webglTexture,st),e.bindFramebuffer(i.FRAMEBUFFER,null)}function it(I,C,Q){if(i.bindRenderbuffer(i.RENDERBUFFER,I),C.depthBuffer&&!C.stencilBuffer){let ht=o===!0?i.DEPTH_COMPONENT24:i.DEPTH_COMPONENT16;if(Q||$(C)){let at=C.depthTexture;at&&at.isDepthTexture&&(at.type===Ii?ht=i.DEPTH_COMPONENT32F:at.type===Pi&&(ht=i.DEPTH_COMPONENT24));let st=ot(C);$(C)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,st,ht,C.width,C.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,st,ht,C.width,C.height)}else i.renderbufferStorage(i.RENDERBUFFER,ht,C.width,C.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,I)}else if(C.depthBuffer&&C.stencilBuffer){let ht=ot(C);Q&&$(C)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ht,i.DEPTH24_STENCIL8,C.width,C.height):$(C)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ht,i.DEPTH24_STENCIL8,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,I)}else{let ht=C.isWebGLMultipleRenderTargets===!0?C.texture:[C.texture];for(let at=0;at<ht.length;at++){let st=ht[at],Et=r.convert(st.format,st.colorSpace),ft=r.convert(st.type),yt=y(st.internalFormat,Et,ft,st.colorSpace),Ct=ot(C);Q&&$(C)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ct,yt,C.width,C.height):$(C)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ct,yt,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,yt,C.width,C.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function rt(I,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(C.depthTexture).__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),O(C.depthTexture,0);let ht=n.get(C.depthTexture).__webglTexture,at=ot(C);if(C.depthTexture.format===os)$(C)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ht,0,at):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ht,0);else if(C.depthTexture.format===qs)$(C)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ht,0,at):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ht,0);else throw new Error("Unknown depthTexture format")}function lt(I){let C=n.get(I),Q=I.isWebGLCubeRenderTarget===!0;if(I.depthTexture&&!C.__autoAllocateDepthBuffer){if(Q)throw new Error("target.depthTexture not supported in Cube render targets");rt(C.__webglFramebuffer,I)}else if(Q){C.__webglDepthbuffer=[];for(let ht=0;ht<6;ht++)e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[ht]),C.__webglDepthbuffer[ht]=i.createRenderbuffer(),it(C.__webglDepthbuffer[ht],I,!1)}else e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer=i.createRenderbuffer(),it(C.__webglDepthbuffer,I,!1);e.bindFramebuffer(i.FRAMEBUFFER,null)}function St(I,C,Q){let ht=n.get(I);C!==void 0&&et(ht.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Q!==void 0&&lt(I)}function k(I){let C=I.texture,Q=n.get(I),ht=n.get(C);I.addEventListener("dispose",A),I.isWebGLMultipleRenderTargets!==!0&&(ht.__webglTexture===void 0&&(ht.__webglTexture=i.createTexture()),ht.__version=C.version,a.memory.textures++);let at=I.isWebGLCubeRenderTarget===!0,st=I.isWebGLMultipleRenderTargets===!0,Et=g(I)||o;if(at){Q.__webglFramebuffer=[];for(let ft=0;ft<6;ft++)if(o&&C.mipmaps&&C.mipmaps.length>0){Q.__webglFramebuffer[ft]=[];for(let yt=0;yt<C.mipmaps.length;yt++)Q.__webglFramebuffer[ft][yt]=i.createFramebuffer()}else Q.__webglFramebuffer[ft]=i.createFramebuffer()}else{if(o&&C.mipmaps&&C.mipmaps.length>0){Q.__webglFramebuffer=[];for(let ft=0;ft<C.mipmaps.length;ft++)Q.__webglFramebuffer[ft]=i.createFramebuffer()}else Q.__webglFramebuffer=i.createFramebuffer();if(st)if(s.drawBuffers){let ft=I.texture;for(let yt=0,Ct=ft.length;yt<Ct;yt++){let Gt=n.get(ft[yt]);Gt.__webglTexture===void 0&&(Gt.__webglTexture=i.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&I.samples>0&&$(I)===!1){let ft=st?C:[C];Q.__webglMultisampledFramebuffer=i.createFramebuffer(),Q.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let yt=0;yt<ft.length;yt++){let Ct=ft[yt];Q.__webglColorRenderbuffer[yt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Q.__webglColorRenderbuffer[yt]);let Gt=r.convert(Ct.format,Ct.colorSpace),ut=r.convert(Ct.type),ie=y(Ct.internalFormat,Gt,ut,Ct.colorSpace,I.isXRRenderTarget===!0),jt=ot(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,jt,ie,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.RENDERBUFFER,Q.__webglColorRenderbuffer[yt])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(Q.__webglDepthRenderbuffer=i.createRenderbuffer(),it(Q.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(at){e.bindTexture(i.TEXTURE_CUBE_MAP,ht.__webglTexture),U(i.TEXTURE_CUBE_MAP,C,Et);for(let ft=0;ft<6;ft++)if(o&&C.mipmaps&&C.mipmaps.length>0)for(let yt=0;yt<C.mipmaps.length;yt++)et(Q.__webglFramebuffer[ft][yt],I,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,yt);else et(Q.__webglFramebuffer[ft],I,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0);S(C,Et)&&_(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(st){let ft=I.texture;for(let yt=0,Ct=ft.length;yt<Ct;yt++){let Gt=ft[yt],ut=n.get(Gt);e.bindTexture(i.TEXTURE_2D,ut.__webglTexture),U(i.TEXTURE_2D,Gt,Et),et(Q.__webglFramebuffer,I,Gt,i.COLOR_ATTACHMENT0+yt,i.TEXTURE_2D,0),S(Gt,Et)&&_(i.TEXTURE_2D)}e.unbindTexture()}else{let ft=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(o?ft=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(ft,ht.__webglTexture),U(ft,C,Et),o&&C.mipmaps&&C.mipmaps.length>0)for(let yt=0;yt<C.mipmaps.length;yt++)et(Q.__webglFramebuffer[yt],I,C,i.COLOR_ATTACHMENT0,ft,yt);else et(Q.__webglFramebuffer,I,C,i.COLOR_ATTACHMENT0,ft,0);S(C,Et)&&_(ft),e.unbindTexture()}I.depthBuffer&&lt(I)}function ct(I){let C=g(I)||o,Q=I.isWebGLMultipleRenderTargets===!0?I.texture:[I.texture];for(let ht=0,at=Q.length;ht<at;ht++){let st=Q[ht];if(S(st,C)){let Et=I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,ft=n.get(st).__webglTexture;e.bindTexture(Et,ft),_(Et),e.unbindTexture()}}}function Z(I){if(o&&I.samples>0&&$(I)===!1){let C=I.isWebGLMultipleRenderTargets?I.texture:[I.texture],Q=I.width,ht=I.height,at=i.COLOR_BUFFER_BIT,st=[],Et=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=n.get(I),yt=I.isWebGLMultipleRenderTargets===!0;if(yt)for(let Ct=0;Ct<C.length;Ct++)e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ft.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ft.__webglFramebuffer);for(let Ct=0;Ct<C.length;Ct++){st.push(i.COLOR_ATTACHMENT0+Ct),I.depthBuffer&&st.push(Et);let Gt=ft.__ignoreDepthValues!==void 0?ft.__ignoreDepthValues:!1;if(Gt===!1&&(I.depthBuffer&&(at|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&(at|=i.STENCIL_BUFFER_BIT)),yt&&i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ft.__webglColorRenderbuffer[Ct]),Gt===!0&&(i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[Et]),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[Et])),yt){let ut=n.get(C[Ct]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ut,0)}i.blitFramebuffer(0,0,Q,ht,0,0,Q,ht,at,i.NEAREST),l&&i.invalidateFramebuffer(i.READ_FRAMEBUFFER,st)}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),yt)for(let Ct=0;Ct<C.length;Ct++){e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.RENDERBUFFER,ft.__webglColorRenderbuffer[Ct]);let Gt=n.get(C[Ct]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.TEXTURE_2D,Gt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ft.__webglMultisampledFramebuffer)}}function ot(I){return Math.min(s.maxSamples,I.samples)}function $(I){let C=n.get(I);return o&&I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function wt(I){let C=a.render.frame;h.get(I)!==C&&(h.set(I,C),I.update())}function pt(I,C){let Q=I.colorSpace,ht=I.format,at=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||I.format===Wc||Q!==gi&&Q!==Rn&&(de.getTransfer(Q)===Re?o===!1?t.has("EXT_sRGB")===!0&&ht===kn?(I.format=Wc,I.minFilter=An,I.generateMipmaps=!1):C=Wa.sRGBToLinear(C):(ht!==kn||at!==Ni)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Q)),C}this.allocateTextureUnit=T,this.resetTextureUnits=H,this.setTexture2D=O,this.setTexture2DArray=V,this.setTexture3D=X,this.setTextureCube=q,this.rebindTextures=St,this.setupRenderTarget=k,this.updateRenderTargetMipmap=ct,this.updateMultisampleRenderTarget=Z,this.setupDepthRenderbuffer=lt,this.setupFrameBufferTexture=et,this.useMultisampledRTT=$}function Ix(i,t,e){let n=e.isWebGL2;function s(r,a=Rn){let o,c=de.getTransfer(a);if(r===Ni)return i.UNSIGNED_BYTE;if(r===uu)return i.UNSIGNED_SHORT_4_4_4_4;if(r===du)return i.UNSIGNED_SHORT_5_5_5_1;if(r===Ep)return i.BYTE;if(r===Tp)return i.SHORT;if(r===Ll)return i.UNSIGNED_SHORT;if(r===fu)return i.INT;if(r===Pi)return i.UNSIGNED_INT;if(r===Ii)return i.FLOAT;if(r===zi)return n?i.HALF_FLOAT:(o=t.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(r===Ap)return i.ALPHA;if(r===kn)return i.RGBA;if(r===Rp)return i.LUMINANCE;if(r===Cp)return i.LUMINANCE_ALPHA;if(r===os)return i.DEPTH_COMPONENT;if(r===qs)return i.DEPTH_STENCIL;if(r===Wc)return o=t.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(r===Pp)return i.RED;if(r===pu)return i.RED_INTEGER;if(r===Ip)return i.RG;if(r===mu)return i.RG_INTEGER;if(r===gu)return i.RGBA_INTEGER;if(r===nc||r===ic||r===sc||r===rc)if(c===Re)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(r===nc)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===ic)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===sc)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===rc)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===nc)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===ic)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===sc)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===rc)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Ih||r===Lh||r===Dh||r===Uh)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===Ih)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Lh)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Dh)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Uh)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===xu)return o=t.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===Nh||r===Fh)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(r===Nh)return c===Re?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(r===Fh)return c===Re?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Oh||r===zh||r===Bh||r===kh||r===Hh||r===Gh||r===Vh||r===Wh||r===Xh||r===qh||r===Yh||r===$h||r===Zh||r===Qh)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(r===Oh)return c===Re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===zh)return c===Re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Bh)return c===Re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===kh)return c===Re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Hh)return c===Re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Gh)return c===Re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Vh)return c===Re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Wh)return c===Re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Xh)return c===Re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===qh)return c===Re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Yh)return c===Re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===$h)return c===Re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Zh)return c===Re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Qh)return c===Re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===ac||r===Jh||r===Kh)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(r===ac)return c===Re?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Jh)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Kh)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Lp||r===jh||r===tf||r===ef)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(r===ac)return o.COMPRESSED_RED_RGTC1_EXT;if(r===jh)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===tf)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===ef)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===as?n?i.UNSIGNED_INT_24_8:(o=t.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):i[r]!==void 0?i[r]:null}return{convert:s}}var rl=class extends cn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},ln=class extends Le{constructor(){super(),this.isGroup=!0,this.type="Group"}},Lx={type:"move"},_r=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ln,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ln,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ln,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,n),d=this._getHandJoint(l,x);g!==null&&(d.matrix.fromArray(g.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=g.radius),d.visible=g!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],u=h.position.distanceTo(f.position),p=.02,m=.005;l.inputState.pinching&&u>p+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=p-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Lx)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ln;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},al=class extends Bi{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,f=null,u=null,p=null,m=null,x=e.getContextAttributes(),g=null,d=null,S=[],_=[],y=new dt,b=null,M=new cn;M.layers.enable(1),M.viewport=new $e;let w=new cn;w.layers.enable(2),w.viewport=new $e;let A=[M,w],v=new rl;v.layers.enable(1),v.layers.enable(2);let E=null,R=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(U){let D=S[U];return D===void 0&&(D=new _r,S[U]=D),D.getTargetRaySpace()},this.getControllerGrip=function(U){let D=S[U];return D===void 0&&(D=new _r,S[U]=D),D.getGripSpace()},this.getHand=function(U){let D=S[U];return D===void 0&&(D=new _r,S[U]=D),D.getHandSpace()};function N(U){let D=_.indexOf(U.inputSource);if(D===-1)return;let Y=S[D];Y!==void 0&&(Y.update(U.inputSource,U.frame,l||a),Y.dispatchEvent({type:U.type,data:U.inputSource}))}function H(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",T);for(let U=0;U<S.length;U++){let D=_[U];D!==null&&(_[U]=null,S[U].disconnect(D))}E=null,R=null,t.setRenderTarget(g),p=null,u=null,f=null,s=null,d=null,z.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(y.width,y.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(U){r=U,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(U){o=U,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(U){l=U},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(U){if(s=U,s!==null){if(g=t.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",H),s.addEventListener("inputsourceschange",T),x.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(y),s.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let D={antialias:s.renderState.layers===void 0?x.antialias:!0,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,D),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),d=new vn(p.framebufferWidth,p.framebufferHeight,{format:kn,type:Ni,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil})}else{let D=null,Y=null,J=null;x.depth&&(J=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,D=x.stencil?qs:os,Y=x.stencil?as:Pi);let et={colorFormat:e.RGBA8,depthFormat:J,scaleFactor:r};f=new XRWebGLBinding(s,e),u=f.createProjectionLayer(et),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),d=new vn(u.textureWidth,u.textureHeight,{format:kn,type:Ni,depthTexture:new ja(u.textureWidth,u.textureHeight,Y,void 0,void 0,void 0,void 0,void 0,void 0,D),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0});let it=t.properties.get(d);it.__ignoreDepthValues=u.ignoreDepthValues}d.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),z.setContext(s),z.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function T(U){for(let D=0;D<U.removed.length;D++){let Y=U.removed[D],J=_.indexOf(Y);J>=0&&(_[J]=null,S[J].disconnect(Y))}for(let D=0;D<U.added.length;D++){let Y=U.added[D],J=_.indexOf(Y);if(J===-1){for(let it=0;it<S.length;it++)if(it>=_.length){_.push(Y),J=it;break}else if(_[it]===null){_[it]=Y,J=it;break}if(J===-1)break}let et=S[J];et&&et.connect(Y)}}let P=new G,O=new G;function V(U,D,Y){P.setFromMatrixPosition(D.matrixWorld),O.setFromMatrixPosition(Y.matrixWorld);let J=P.distanceTo(O),et=D.projectionMatrix.elements,it=Y.projectionMatrix.elements,rt=et[14]/(et[10]-1),lt=et[14]/(et[10]+1),St=(et[9]+1)/et[5],k=(et[9]-1)/et[5],ct=(et[8]-1)/et[0],Z=(it[8]+1)/it[0],ot=rt*ct,$=rt*Z,wt=J/(-ct+Z),pt=wt*-ct;D.matrixWorld.decompose(U.position,U.quaternion,U.scale),U.translateX(pt),U.translateZ(wt),U.matrixWorld.compose(U.position,U.quaternion,U.scale),U.matrixWorldInverse.copy(U.matrixWorld).invert();let I=rt+wt,C=lt+wt,Q=ot-pt,ht=$+(J-pt),at=St*lt/C*I,st=k*lt/C*I;U.projectionMatrix.makePerspective(Q,ht,at,st,I,C),U.projectionMatrixInverse.copy(U.projectionMatrix).invert()}function X(U,D){D===null?U.matrixWorld.copy(U.matrix):U.matrixWorld.multiplyMatrices(D.matrixWorld,U.matrix),U.matrixWorldInverse.copy(U.matrixWorld).invert()}this.updateCamera=function(U){if(s===null)return;v.near=w.near=M.near=U.near,v.far=w.far=M.far=U.far,(E!==v.near||R!==v.far)&&(s.updateRenderState({depthNear:v.near,depthFar:v.far}),E=v.near,R=v.far);let D=U.parent,Y=v.cameras;X(v,D);for(let J=0;J<Y.length;J++)X(Y[J],D);Y.length===2?V(v,M,w):v.projectionMatrix.copy(M.projectionMatrix),q(U,v,D)};function q(U,D,Y){Y===null?U.matrix.copy(D.matrixWorld):(U.matrix.copy(Y.matrixWorld),U.matrix.invert(),U.matrix.multiply(D.matrixWorld)),U.matrix.decompose(U.position,U.quaternion,U.scale),U.updateMatrixWorld(!0),U.projectionMatrix.copy(D.projectionMatrix),U.projectionMatrixInverse.copy(D.projectionMatrixInverse),U.isPerspectiveCamera&&(U.fov=Xc*2*Math.atan(1/U.projectionMatrix.elements[5]),U.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(u===null&&p===null))return c},this.setFoveation=function(U){c=U,u!==null&&(u.fixedFoveation=U),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=U)};let L=null;function B(U,D){if(h=D.getViewerPose(l||a),m=D,h!==null){let Y=h.views;p!==null&&(t.setRenderTargetFramebuffer(d,p.framebuffer),t.setRenderTarget(d));let J=!1;Y.length!==v.cameras.length&&(v.cameras.length=0,J=!0);for(let et=0;et<Y.length;et++){let it=Y[et],rt=null;if(p!==null)rt=p.getViewport(it);else{let St=f.getViewSubImage(u,it);rt=St.viewport,et===0&&(t.setRenderTargetTextures(d,St.colorTexture,u.ignoreDepthValues?void 0:St.depthStencilTexture),t.setRenderTarget(d))}let lt=A[et];lt===void 0&&(lt=new cn,lt.layers.enable(et),lt.viewport=new $e,A[et]=lt),lt.matrix.fromArray(it.transform.matrix),lt.matrix.decompose(lt.position,lt.quaternion,lt.scale),lt.projectionMatrix.fromArray(it.projectionMatrix),lt.projectionMatrixInverse.copy(lt.projectionMatrix).invert(),lt.viewport.set(rt.x,rt.y,rt.width,rt.height),et===0&&(v.matrix.copy(lt.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),J===!0&&v.cameras.push(lt)}}for(let Y=0;Y<S.length;Y++){let J=_[Y],et=S[Y];J!==null&&et!==void 0&&et.update(J,D,l||a)}L&&L(U,D),D.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:D}),m=null}let z=new wu;z.setAnimationLoop(B),this.setAnimationLoop=function(U){L=U},this.dispose=function(){}}};function Dx(i,t){function e(g,d){g.matrixAutoUpdate===!0&&g.updateMatrix(),d.value.copy(g.matrix)}function n(g,d){d.color.getRGB(g.fogColor.value,Su(i)),d.isFog?(g.fogNear.value=d.near,g.fogFar.value=d.far):d.isFogExp2&&(g.fogDensity.value=d.density)}function s(g,d,S,_,y){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(g,d):d.isMeshToonMaterial?(r(g,d),f(g,d)):d.isMeshPhongMaterial?(r(g,d),h(g,d)):d.isMeshStandardMaterial?(r(g,d),u(g,d),d.isMeshPhysicalMaterial&&p(g,d,y)):d.isMeshMatcapMaterial?(r(g,d),m(g,d)):d.isMeshDepthMaterial?r(g,d):d.isMeshDistanceMaterial?(r(g,d),x(g,d)):d.isMeshNormalMaterial?r(g,d):d.isLineBasicMaterial?(a(g,d),d.isLineDashedMaterial&&o(g,d)):d.isPointsMaterial?c(g,d,S,_):d.isSpriteMaterial?l(g,d):d.isShadowMaterial?(g.color.value.copy(d.color),g.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(g,d){g.opacity.value=d.opacity,d.color&&g.diffuse.value.copy(d.color),d.emissive&&g.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(g.map.value=d.map,e(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.bumpMap&&(g.bumpMap.value=d.bumpMap,e(d.bumpMap,g.bumpMapTransform),g.bumpScale.value=d.bumpScale,d.side===en&&(g.bumpScale.value*=-1)),d.normalMap&&(g.normalMap.value=d.normalMap,e(d.normalMap,g.normalMapTransform),g.normalScale.value.copy(d.normalScale),d.side===en&&g.normalScale.value.negate()),d.displacementMap&&(g.displacementMap.value=d.displacementMap,e(d.displacementMap,g.displacementMapTransform),g.displacementScale.value=d.displacementScale,g.displacementBias.value=d.displacementBias),d.emissiveMap&&(g.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,g.emissiveMapTransform)),d.specularMap&&(g.specularMap.value=d.specularMap,e(d.specularMap,g.specularMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest);let S=t.get(d).envMap;if(S&&(g.envMap.value=S,g.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=d.reflectivity,g.ior.value=d.ior,g.refractionRatio.value=d.refractionRatio),d.lightMap){g.lightMap.value=d.lightMap;let _=i._useLegacyLights===!0?Math.PI:1;g.lightMapIntensity.value=d.lightMapIntensity*_,e(d.lightMap,g.lightMapTransform)}d.aoMap&&(g.aoMap.value=d.aoMap,g.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,g.aoMapTransform))}function a(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,d.map&&(g.map.value=d.map,e(d.map,g.mapTransform))}function o(g,d){g.dashSize.value=d.dashSize,g.totalSize.value=d.dashSize+d.gapSize,g.scale.value=d.scale}function c(g,d,S,_){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.size.value=d.size*S,g.scale.value=_*.5,d.map&&(g.map.value=d.map,e(d.map,g.uvTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function l(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.rotation.value=d.rotation,d.map&&(g.map.value=d.map,e(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function h(g,d){g.specular.value.copy(d.specular),g.shininess.value=Math.max(d.shininess,1e-4)}function f(g,d){d.gradientMap&&(g.gradientMap.value=d.gradientMap)}function u(g,d){g.metalness.value=d.metalness,d.metalnessMap&&(g.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,g.metalnessMapTransform)),g.roughness.value=d.roughness,d.roughnessMap&&(g.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,g.roughnessMapTransform)),t.get(d).envMap&&(g.envMapIntensity.value=d.envMapIntensity)}function p(g,d,S){g.ior.value=d.ior,d.sheen>0&&(g.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),g.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(g.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,g.sheenColorMapTransform)),d.sheenRoughnessMap&&(g.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,g.sheenRoughnessMapTransform))),d.clearcoat>0&&(g.clearcoat.value=d.clearcoat,g.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(g.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,g.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(g.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===en&&g.clearcoatNormalScale.value.negate())),d.iridescence>0&&(g.iridescence.value=d.iridescence,g.iridescenceIOR.value=d.iridescenceIOR,g.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(g.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,g.iridescenceMapTransform)),d.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),d.transmission>0&&(g.transmission.value=d.transmission,g.transmissionSamplerMap.value=S.texture,g.transmissionSamplerSize.value.set(S.width,S.height),d.transmissionMap&&(g.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,g.transmissionMapTransform)),g.thickness.value=d.thickness,d.thicknessMap&&(g.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=d.attenuationDistance,g.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(g.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(g.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=d.specularIntensity,g.specularColor.value.copy(d.specularColor),d.specularColorMap&&(g.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,g.specularColorMapTransform)),d.specularIntensityMap&&(g.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,d){d.matcap&&(g.matcap.value=d.matcap)}function x(g,d){let S=t.get(d).light;g.referencePosition.value.setFromMatrixPosition(S.matrixWorld),g.nearDistance.value=S.shadow.camera.near,g.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Ux(i,t,e,n){let s={},r={},a=[],o=e.isWebGL2?i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(S,_){let y=_.program;n.uniformBlockBinding(S,y)}function l(S,_){let y=s[S.id];y===void 0&&(m(S),y=h(S),s[S.id]=y,S.addEventListener("dispose",g));let b=_.program;n.updateUBOMapping(S,b);let M=t.render.frame;r[S.id]!==M&&(u(S),r[S.id]=M)}function h(S){let _=f();S.__bindingPointIndex=_;let y=i.createBuffer(),b=S.__size,M=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,b,M),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,y),y}function f(){for(let S=0;S<o;S++)if(a.indexOf(S)===-1)return a.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(S){let _=s[S.id],y=S.uniforms,b=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let M=0,w=y.length;M<w;M++){let A=Array.isArray(y[M])?y[M]:[y[M]];for(let v=0,E=A.length;v<E;v++){let R=A[v];if(p(R,M,v,b)===!0){let N=R.__offset,H=Array.isArray(R.value)?R.value:[R.value],T=0;for(let P=0;P<H.length;P++){let O=H[P],V=x(O);typeof O=="number"||typeof O=="boolean"?(R.__data[0]=O,i.bufferSubData(i.UNIFORM_BUFFER,N+T,R.__data)):O.isMatrix3?(R.__data[0]=O.elements[0],R.__data[1]=O.elements[1],R.__data[2]=O.elements[2],R.__data[3]=0,R.__data[4]=O.elements[3],R.__data[5]=O.elements[4],R.__data[6]=O.elements[5],R.__data[7]=0,R.__data[8]=O.elements[6],R.__data[9]=O.elements[7],R.__data[10]=O.elements[8],R.__data[11]=0):(O.toArray(R.__data,T),T+=V.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,N,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(S,_,y,b){let M=S.value,w=_+"_"+y;if(b[w]===void 0)return typeof M=="number"||typeof M=="boolean"?b[w]=M:b[w]=M.clone(),!0;{let A=b[w];if(typeof M=="number"||typeof M=="boolean"){if(A!==M)return b[w]=M,!0}else if(A.equals(M)===!1)return A.copy(M),!0}return!1}function m(S){let _=S.uniforms,y=0,b=16;for(let w=0,A=_.length;w<A;w++){let v=Array.isArray(_[w])?_[w]:[_[w]];for(let E=0,R=v.length;E<R;E++){let N=v[E],H=Array.isArray(N.value)?N.value:[N.value];for(let T=0,P=H.length;T<P;T++){let O=H[T],V=x(O),X=y%b;X!==0&&b-X<V.boundary&&(y+=b-X),N.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=y,y+=V.storage}}}let M=y%b;return M>0&&(y+=b-M),S.__size=y,S.__cache={},this}function x(S){let _={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(_.boundary=4,_.storage=4):S.isVector2?(_.boundary=8,_.storage=8):S.isVector3||S.isColor?(_.boundary=16,_.storage=12):S.isVector4?(_.boundary=16,_.storage=16):S.isMatrix3?(_.boundary=48,_.storage=48):S.isMatrix4?(_.boundary=64,_.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),_}function g(S){let _=S.target;_.removeEventListener("dispose",g);let y=a.indexOf(_.__bindingPointIndex);a.splice(y,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function d(){for(let S in s)i.deleteBuffer(s[S]);a=[],s={},r={}}return{bind:c,update:l,dispose:d}}var Er=class{constructor(t={}){let{canvas:e=Wp(),context:n=null,depth:s=!0,stencil:r=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1}=t;this.isWebGLRenderer=!0;let u;n!==null?u=n.getContextAttributes().alpha:u=a;let p=new Uint32Array(4),m=new Int32Array(4),x=null,g=null,d=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ue,this._useLegacyLights=!1,this.toneMapping=Ui,this.toneMappingExposure=1;let _=this,y=!1,b=0,M=0,w=null,A=-1,v=null,E=new $e,R=new $e,N=null,H=new Lt(0),T=0,P=e.width,O=e.height,V=1,X=null,q=null,L=new $e(0,0,P,O),B=new $e(0,0,P,O),z=!1,U=new wr,D=!1,Y=!1,J=null,et=new le,it=new dt,rt=new G,lt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function St(){return w===null?V:1}let k=n;function ct(F,K){for(let tt=0;tt<F.length;tt++){let nt=F[tt],j=e.getContext(nt,K);if(j!==null)return j}return null}try{let F={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r160"),e.addEventListener("webglcontextlost",xt,!1),e.addEventListener("webglcontextrestored",W,!1),e.addEventListener("webglcontextcreationerror",Mt,!1),k===null){let K=["webgl2","webgl","experimental-webgl"];if(_.isWebGL1Renderer===!0&&K.shift(),k=ct(K,F),k===null)throw ct(K)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext!="undefined"&&k instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),k.getShaderPrecisionFormat===void 0&&(k.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(F){throw console.error("THREE.WebGLRenderer: "+F.message),F}let Z,ot,$,wt,pt,I,C,Q,ht,at,st,Et,ft,yt,Ct,Gt,ut,ie,jt,kt,Ft,Pt,Vt,se;function Te(){Z=new jg(k),ot=new Yg(k,Z,t),Z.init(ot),Pt=new Ix(k,Z,ot),$=new Cx(k,Z,ot),wt=new n1(k),pt=new xx,I=new Px(k,Z,$,pt,ot,Pt,wt),C=new Zg(_),Q=new Kg(_),ht=new h0(k,ot),Vt=new Xg(k,Z,ht,ot),at=new t1(k,ht,wt,Vt),st=new a1(k,at,ht,wt),jt=new r1(k,ot,I),Gt=new $g(pt),Et=new gx(_,C,Q,Z,ot,Vt,Gt),ft=new Dx(_,pt),yt=new vx,Ct=new Ex(Z,ot),ie=new Wg(_,C,Q,$,st,u,c),ut=new Rx(_,st,ot),se=new Ux(k,wt,ot,$),kt=new qg(k,Z,wt,ot),Ft=new e1(k,Z,wt,ot),wt.programs=Et.programs,_.capabilities=ot,_.extensions=Z,_.properties=pt,_.renderLists=yt,_.shadowMap=ut,_.state=$,_.info=wt}Te();let Ht=new al(_,k);this.xr=Ht,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let F=Z.get("WEBGL_lose_context");F&&F.loseContext()},this.forceContextRestore=function(){let F=Z.get("WEBGL_lose_context");F&&F.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(F){F!==void 0&&(V=F,this.setSize(P,O,!1))},this.getSize=function(F){return F.set(P,O)},this.setSize=function(F,K,tt=!0){if(Ht.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}P=F,O=K,e.width=Math.floor(F*V),e.height=Math.floor(K*V),tt===!0&&(e.style.width=F+"px",e.style.height=K+"px"),this.setViewport(0,0,F,K)},this.getDrawingBufferSize=function(F){return F.set(P*V,O*V).floor()},this.setDrawingBufferSize=function(F,K,tt){P=F,O=K,V=tt,e.width=Math.floor(F*tt),e.height=Math.floor(K*tt),this.setViewport(0,0,F,K)},this.getCurrentViewport=function(F){return F.copy(E)},this.getViewport=function(F){return F.copy(L)},this.setViewport=function(F,K,tt,nt){F.isVector4?L.set(F.x,F.y,F.z,F.w):L.set(F,K,tt,nt),$.viewport(E.copy(L).multiplyScalar(V).floor())},this.getScissor=function(F){return F.copy(B)},this.setScissor=function(F,K,tt,nt){F.isVector4?B.set(F.x,F.y,F.z,F.w):B.set(F,K,tt,nt),$.scissor(R.copy(B).multiplyScalar(V).floor())},this.getScissorTest=function(){return z},this.setScissorTest=function(F){$.setScissorTest(z=F)},this.setOpaqueSort=function(F){X=F},this.setTransparentSort=function(F){q=F},this.getClearColor=function(F){return F.copy(ie.getClearColor())},this.setClearColor=function(){ie.setClearColor.apply(ie,arguments)},this.getClearAlpha=function(){return ie.getClearAlpha()},this.setClearAlpha=function(){ie.setClearAlpha.apply(ie,arguments)},this.clear=function(F=!0,K=!0,tt=!0){let nt=0;if(F){let j=!1;if(w!==null){let Rt=w.texture.format;j=Rt===gu||Rt===mu||Rt===pu}if(j){let Rt=w.texture.type,Ut=Rt===Ni||Rt===Pi||Rt===Ll||Rt===as||Rt===uu||Rt===du,Bt=ie.getClearColor(),Wt=ie.getClearAlpha(),te=Bt.r,$t=Bt.g,Zt=Bt.b;Ut?(p[0]=te,p[1]=$t,p[2]=Zt,p[3]=Wt,k.clearBufferuiv(k.COLOR,0,p)):(m[0]=te,m[1]=$t,m[2]=Zt,m[3]=Wt,k.clearBufferiv(k.COLOR,0,m))}else nt|=k.COLOR_BUFFER_BIT}K&&(nt|=k.DEPTH_BUFFER_BIT),tt&&(nt|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(nt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",xt,!1),e.removeEventListener("webglcontextrestored",W,!1),e.removeEventListener("webglcontextcreationerror",Mt,!1),yt.dispose(),Ct.dispose(),pt.dispose(),C.dispose(),Q.dispose(),st.dispose(),Vt.dispose(),se.dispose(),Et.dispose(),Ht.dispose(),Ht.removeEventListener("sessionstart",nn),Ht.removeEventListener("sessionend",ve),J&&(J.dispose(),J=null),sn.stop()};function xt(F){F.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),y=!0}function W(){console.log("THREE.WebGLRenderer: Context Restored."),y=!1;let F=wt.autoReset,K=ut.enabled,tt=ut.autoUpdate,nt=ut.needsUpdate,j=ut.type;Te(),wt.autoReset=F,ut.enabled=K,ut.autoUpdate=tt,ut.needsUpdate=nt,ut.type=j}function Mt(F){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",F.statusMessage)}function bt(F){let K=F.target;K.removeEventListener("dispose",bt),zt(K)}function zt(F){Dt(F),pt.remove(F)}function Dt(F){let K=pt.get(F).programs;K!==void 0&&(K.forEach(function(tt){Et.releaseProgram(tt)}),F.isShaderMaterial&&Et.releaseShaderCache(F))}this.renderBufferDirect=function(F,K,tt,nt,j,Rt){K===null&&(K=lt);let Ut=j.isMesh&&j.matrixWorld.determinant()<0,Bt=Hd(F,K,tt,nt,j);$.setMaterial(nt,Ut);let Wt=tt.index,te=1;if(nt.wireframe===!0){if(Wt=at.getWireframeAttribute(tt),Wt===void 0)return;te=2}let $t=tt.drawRange,Zt=tt.attributes.position,ze=$t.start*te,gn=($t.start+$t.count)*te;Rt!==null&&(ze=Math.max(ze,Rt.start*te),gn=Math.min(gn,(Rt.start+Rt.count)*te)),Wt!==null?(ze=Math.max(ze,0),gn=Math.min(gn,Wt.count)):Zt!=null&&(ze=Math.max(ze,0),gn=Math.min(gn,Zt.count));let qe=gn-ze;if(qe<0||qe===1/0)return;Vt.setup(j,nt,Bt,tt,Wt);let ri,De=kt;if(Wt!==null&&(ri=ht.get(Wt),De=Ft,De.setIndex(ri)),j.isMesh)nt.wireframe===!0?($.setLineWidth(nt.wireframeLinewidth*St()),De.setMode(k.LINES)):De.setMode(k.TRIANGLES);else if(j.isLine){let ee=nt.linewidth;ee===void 0&&(ee=1),$.setLineWidth(ee*St()),j.isLineSegments?De.setMode(k.LINES):j.isLineLoop?De.setMode(k.LINE_LOOP):De.setMode(k.LINE_STRIP)}else j.isPoints?De.setMode(k.POINTS):j.isSprite&&De.setMode(k.TRIANGLES);if(j.isBatchedMesh)De.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else if(j.isInstancedMesh)De.renderInstances(ze,qe,j.count);else if(tt.isInstancedBufferGeometry){let ee=tt._maxInstanceCount!==void 0?tt._maxInstanceCount:1/0,Jo=Math.min(tt.instanceCount,ee);De.renderInstances(ze,qe,Jo)}else De.render(ze,qe)};function fe(F,K,tt){F.transparent===!0&&F.side===ge&&F.forceSinglePass===!1?(F.side=en,F.needsUpdate=!0,na(F,K,tt),F.side=Fi,F.needsUpdate=!0,na(F,K,tt),F.side=ge):na(F,K,tt)}this.compile=function(F,K,tt=null){tt===null&&(tt=F),g=Ct.get(tt),g.init(),S.push(g),tt.traverseVisible(function(j){j.isLight&&j.layers.test(K.layers)&&(g.pushLight(j),j.castShadow&&g.pushShadow(j))}),F!==tt&&F.traverseVisible(function(j){j.isLight&&j.layers.test(K.layers)&&(g.pushLight(j),j.castShadow&&g.pushShadow(j))}),g.setupLights(_._useLegacyLights);let nt=new Set;return F.traverse(function(j){let Rt=j.material;if(Rt)if(Array.isArray(Rt))for(let Ut=0;Ut<Rt.length;Ut++){let Bt=Rt[Ut];fe(Bt,tt,j),nt.add(Bt)}else fe(Rt,tt,j),nt.add(Rt)}),S.pop(),g=null,nt},this.compileAsync=function(F,K,tt=null){let nt=this.compile(F,K,tt);return new Promise(j=>{function Rt(){if(nt.forEach(function(Ut){pt.get(Ut).currentProgram.isReady()&&nt.delete(Ut)}),nt.size===0){j(F);return}setTimeout(Rt,10)}Z.get("KHR_parallel_shader_compile")!==null?Rt():setTimeout(Rt,10)})};let ue=null;function Ae(F){ue&&ue(F)}function nn(){sn.stop()}function ve(){sn.start()}let sn=new wu;sn.setAnimationLoop(Ae),typeof self!="undefined"&&sn.setContext(self),this.setAnimationLoop=function(F){ue=F,Ht.setAnimationLoop(F),F===null?sn.stop():sn.start()},Ht.addEventListener("sessionstart",nn),Ht.addEventListener("sessionend",ve),this.render=function(F,K){if(K!==void 0&&K.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(y===!0)return;F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),Ht.enabled===!0&&Ht.isPresenting===!0&&(Ht.cameraAutoUpdate===!0&&Ht.updateCamera(K),K=Ht.getCamera()),F.isScene===!0&&F.onBeforeRender(_,F,K,w),g=Ct.get(F,S.length),g.init(),S.push(g),et.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),U.setFromProjectionMatrix(et),Y=this.localClippingEnabled,D=Gt.init(this.clippingPlanes,Y),x=yt.get(F,d.length),x.init(),d.push(x),$n(F,K,0,_.sortObjects),x.finish(),_.sortObjects===!0&&x.sort(X,q),this.info.render.frame++,D===!0&&Gt.beginShadows();let tt=g.state.shadowsArray;if(ut.render(tt,F,K),D===!0&&Gt.endShadows(),this.info.autoReset===!0&&this.info.reset(),ie.render(x,F),g.setupLights(_._useLegacyLights),K.isArrayCamera){let nt=K.cameras;for(let j=0,Rt=nt.length;j<Rt;j++){let Ut=nt[j];vh(x,F,Ut,Ut.viewport)}}else vh(x,F,K);w!==null&&(I.updateMultisampleRenderTarget(w),I.updateRenderTargetMipmap(w)),F.isScene===!0&&F.onAfterRender(_,F,K),Vt.resetDefaultState(),A=-1,v=null,S.pop(),S.length>0?g=S[S.length-1]:g=null,d.pop(),d.length>0?x=d[d.length-1]:x=null};function $n(F,K,tt,nt){if(F.visible===!1)return;if(F.layers.test(K.layers)){if(F.isGroup)tt=F.renderOrder;else if(F.isLOD)F.autoUpdate===!0&&F.update(K);else if(F.isLight)g.pushLight(F),F.castShadow&&g.pushShadow(F);else if(F.isSprite){if(!F.frustumCulled||U.intersectsSprite(F)){nt&&rt.setFromMatrixPosition(F.matrixWorld).applyMatrix4(et);let Ut=st.update(F),Bt=F.material;Bt.visible&&x.push(F,Ut,Bt,tt,rt.z,null)}}else if((F.isMesh||F.isLine||F.isPoints)&&(!F.frustumCulled||U.intersectsObject(F))){let Ut=st.update(F),Bt=F.material;if(nt&&(F.boundingSphere!==void 0?(F.boundingSphere===null&&F.computeBoundingSphere(),rt.copy(F.boundingSphere.center)):(Ut.boundingSphere===null&&Ut.computeBoundingSphere(),rt.copy(Ut.boundingSphere.center)),rt.applyMatrix4(F.matrixWorld).applyMatrix4(et)),Array.isArray(Bt)){let Wt=Ut.groups;for(let te=0,$t=Wt.length;te<$t;te++){let Zt=Wt[te],ze=Bt[Zt.materialIndex];ze&&ze.visible&&x.push(F,Ut,ze,tt,rt.z,Zt)}}else Bt.visible&&x.push(F,Ut,Bt,tt,rt.z,null)}}let Rt=F.children;for(let Ut=0,Bt=Rt.length;Ut<Bt;Ut++)$n(Rt[Ut],K,tt,nt)}function vh(F,K,tt,nt){let j=F.opaque,Rt=F.transmissive,Ut=F.transparent;g.setupLightsView(tt),D===!0&&Gt.setGlobalState(_.clippingPlanes,tt),Rt.length>0&&kd(j,Rt,K,tt),nt&&$.viewport(E.copy(nt)),j.length>0&&ea(j,K,tt),Rt.length>0&&ea(Rt,K,tt),Ut.length>0&&ea(Ut,K,tt),$.buffers.depth.setTest(!0),$.buffers.depth.setMask(!0),$.buffers.color.setMask(!0),$.setPolygonOffset(!1)}function kd(F,K,tt,nt){if((tt.isScene===!0?tt.overrideMaterial:null)!==null)return;let Rt=ot.isWebGL2;J===null&&(J=new vn(1,1,{generateMipmaps:!0,type:Z.has("EXT_color_buffer_half_float")?zi:Ni,minFilter:br,samples:Rt?4:0})),_.getDrawingBufferSize(it),Rt?J.setSize(it.x,it.y):J.setSize(qc(it.x),qc(it.y));let Ut=_.getRenderTarget();_.setRenderTarget(J),_.getClearColor(H),T=_.getClearAlpha(),T<1&&_.setClearColor(16777215,.5),_.clear();let Bt=_.toneMapping;_.toneMapping=Ui,ea(F,tt,nt),I.updateMultisampleRenderTarget(J),I.updateRenderTargetMipmap(J);let Wt=!1;for(let te=0,$t=K.length;te<$t;te++){let Zt=K[te],ze=Zt.object,gn=Zt.geometry,qe=Zt.material,ri=Zt.group;if(qe.side===ge&&ze.layers.test(nt.layers)){let De=qe.side;qe.side=en,qe.needsUpdate=!0,yh(ze,tt,nt,gn,qe,ri),qe.side=De,qe.needsUpdate=!0,Wt=!0}}Wt===!0&&(I.updateMultisampleRenderTarget(J),I.updateRenderTargetMipmap(J)),_.setRenderTarget(Ut),_.setClearColor(H,T),_.toneMapping=Bt}function ea(F,K,tt){let nt=K.isScene===!0?K.overrideMaterial:null;for(let j=0,Rt=F.length;j<Rt;j++){let Ut=F[j],Bt=Ut.object,Wt=Ut.geometry,te=nt===null?Ut.material:nt,$t=Ut.group;Bt.layers.test(tt.layers)&&yh(Bt,K,tt,Wt,te,$t)}}function yh(F,K,tt,nt,j,Rt){F.onBeforeRender(_,K,tt,nt,j,Rt),F.modelViewMatrix.multiplyMatrices(tt.matrixWorldInverse,F.matrixWorld),F.normalMatrix.getNormalMatrix(F.modelViewMatrix),j.onBeforeRender(_,K,tt,nt,F,Rt),j.transparent===!0&&j.side===ge&&j.forceSinglePass===!1?(j.side=en,j.needsUpdate=!0,_.renderBufferDirect(tt,K,nt,j,F,Rt),j.side=Fi,j.needsUpdate=!0,_.renderBufferDirect(tt,K,nt,j,F,Rt),j.side=ge):_.renderBufferDirect(tt,K,nt,j,F,Rt),F.onAfterRender(_,K,tt,nt,j,Rt)}function na(F,K,tt){K.isScene!==!0&&(K=lt);let nt=pt.get(F),j=g.state.lights,Rt=g.state.shadowsArray,Ut=j.state.version,Bt=Et.getParameters(F,j.state,Rt,K,tt),Wt=Et.getProgramCacheKey(Bt),te=nt.programs;nt.environment=F.isMeshStandardMaterial?K.environment:null,nt.fog=K.fog,nt.envMap=(F.isMeshStandardMaterial?Q:C).get(F.envMap||nt.environment),te===void 0&&(F.addEventListener("dispose",bt),te=new Map,nt.programs=te);let $t=te.get(Wt);if($t!==void 0){if(nt.currentProgram===$t&&nt.lightsStateVersion===Ut)return bh(F,Bt),$t}else Bt.uniforms=Et.getUniforms(F),F.onBuild(tt,Bt,_),F.onBeforeCompile(Bt,_),$t=Et.acquireProgram(Bt,Wt),te.set(Wt,$t),nt.uniforms=Bt.uniforms;let Zt=nt.uniforms;return(!F.isShaderMaterial&&!F.isRawShaderMaterial||F.clipping===!0)&&(Zt.clippingPlanes=Gt.uniform),bh(F,Bt),nt.needsLights=Vd(F),nt.lightsStateVersion=Ut,nt.needsLights&&(Zt.ambientLightColor.value=j.state.ambient,Zt.lightProbe.value=j.state.probe,Zt.directionalLights.value=j.state.directional,Zt.directionalLightShadows.value=j.state.directionalShadow,Zt.spotLights.value=j.state.spot,Zt.spotLightShadows.value=j.state.spotShadow,Zt.rectAreaLights.value=j.state.rectArea,Zt.ltc_1.value=j.state.rectAreaLTC1,Zt.ltc_2.value=j.state.rectAreaLTC2,Zt.pointLights.value=j.state.point,Zt.pointLightShadows.value=j.state.pointShadow,Zt.hemisphereLights.value=j.state.hemi,Zt.directionalShadowMap.value=j.state.directionalShadowMap,Zt.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Zt.spotShadowMap.value=j.state.spotShadowMap,Zt.spotLightMatrix.value=j.state.spotLightMatrix,Zt.spotLightMap.value=j.state.spotLightMap,Zt.pointShadowMap.value=j.state.pointShadowMap,Zt.pointShadowMatrix.value=j.state.pointShadowMatrix),nt.currentProgram=$t,nt.uniformsList=null,$t}function Mh(F){if(F.uniformsList===null){let K=F.currentProgram.getUniforms();F.uniformsList=Vs.seqWithValue(K.seq,F.uniforms)}return F.uniformsList}function bh(F,K){let tt=pt.get(F);tt.outputColorSpace=K.outputColorSpace,tt.batching=K.batching,tt.instancing=K.instancing,tt.instancingColor=K.instancingColor,tt.skinning=K.skinning,tt.morphTargets=K.morphTargets,tt.morphNormals=K.morphNormals,tt.morphColors=K.morphColors,tt.morphTargetsCount=K.morphTargetsCount,tt.numClippingPlanes=K.numClippingPlanes,tt.numIntersection=K.numClipIntersection,tt.vertexAlphas=K.vertexAlphas,tt.vertexTangents=K.vertexTangents,tt.toneMapping=K.toneMapping}function Hd(F,K,tt,nt,j){K.isScene!==!0&&(K=lt),I.resetTextureUnits();let Rt=K.fog,Ut=nt.isMeshStandardMaterial?K.environment:null,Bt=w===null?_.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:gi,Wt=(nt.isMeshStandardMaterial?Q:C).get(nt.envMap||Ut),te=nt.vertexColors===!0&&!!tt.attributes.color&&tt.attributes.color.itemSize===4,$t=!!tt.attributes.tangent&&(!!nt.normalMap||nt.anisotropy>0),Zt=!!tt.morphAttributes.position,ze=!!tt.morphAttributes.normal,gn=!!tt.morphAttributes.color,qe=Ui;nt.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(qe=_.toneMapping);let ri=tt.morphAttributes.position||tt.morphAttributes.normal||tt.morphAttributes.color,De=ri!==void 0?ri.length:0,ee=pt.get(nt),Jo=g.state.lights;if(D===!0&&(Y===!0||F!==v)){let En=F===v&&nt.id===A;Gt.setState(nt,F,En)}let Fe=!1;nt.version===ee.__version?(ee.needsLights&&ee.lightsStateVersion!==Jo.state.version||ee.outputColorSpace!==Bt||j.isBatchedMesh&&ee.batching===!1||!j.isBatchedMesh&&ee.batching===!0||j.isInstancedMesh&&ee.instancing===!1||!j.isInstancedMesh&&ee.instancing===!0||j.isSkinnedMesh&&ee.skinning===!1||!j.isSkinnedMesh&&ee.skinning===!0||j.isInstancedMesh&&ee.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&ee.instancingColor===!1&&j.instanceColor!==null||ee.envMap!==Wt||nt.fog===!0&&ee.fog!==Rt||ee.numClippingPlanes!==void 0&&(ee.numClippingPlanes!==Gt.numPlanes||ee.numIntersection!==Gt.numIntersection)||ee.vertexAlphas!==te||ee.vertexTangents!==$t||ee.morphTargets!==Zt||ee.morphNormals!==ze||ee.morphColors!==gn||ee.toneMapping!==qe||ot.isWebGL2===!0&&ee.morphTargetsCount!==De)&&(Fe=!0):(Fe=!0,ee.__version=nt.version);let Qi=ee.currentProgram;Fe===!0&&(Qi=na(nt,K,j));let Sh=!1,or=!1,Ko=!1,Ke=Qi.getUniforms(),Ji=ee.uniforms;if($.useProgram(Qi.program)&&(Sh=!0,or=!0,Ko=!0),nt.id!==A&&(A=nt.id,or=!0),Sh||v!==F){Ke.setValue(k,"projectionMatrix",F.projectionMatrix),Ke.setValue(k,"viewMatrix",F.matrixWorldInverse);let En=Ke.map.cameraPosition;En!==void 0&&En.setValue(k,rt.setFromMatrixPosition(F.matrixWorld)),ot.logarithmicDepthBuffer&&Ke.setValue(k,"logDepthBufFC",2/(Math.log(F.far+1)/Math.LN2)),(nt.isMeshPhongMaterial||nt.isMeshToonMaterial||nt.isMeshLambertMaterial||nt.isMeshBasicMaterial||nt.isMeshStandardMaterial||nt.isShaderMaterial)&&Ke.setValue(k,"isOrthographic",F.isOrthographicCamera===!0),v!==F&&(v=F,or=!0,Ko=!0)}if(j.isSkinnedMesh){Ke.setOptional(k,j,"bindMatrix"),Ke.setOptional(k,j,"bindMatrixInverse");let En=j.skeleton;En&&(ot.floatVertexTextures?(En.boneTexture===null&&En.computeBoneTexture(),Ke.setValue(k,"boneTexture",En.boneTexture,I)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}j.isBatchedMesh&&(Ke.setOptional(k,j,"batchingTexture"),Ke.setValue(k,"batchingTexture",j._matricesTexture,I));let jo=tt.morphAttributes;if((jo.position!==void 0||jo.normal!==void 0||jo.color!==void 0&&ot.isWebGL2===!0)&&jt.update(j,tt,Qi),(or||ee.receiveShadow!==j.receiveShadow)&&(ee.receiveShadow=j.receiveShadow,Ke.setValue(k,"receiveShadow",j.receiveShadow)),nt.isMeshGouraudMaterial&&nt.envMap!==null&&(Ji.envMap.value=Wt,Ji.flipEnvMap.value=Wt.isCubeTexture&&Wt.isRenderTargetTexture===!1?-1:1),or&&(Ke.setValue(k,"toneMappingExposure",_.toneMappingExposure),ee.needsLights&&Gd(Ji,Ko),Rt&&nt.fog===!0&&ft.refreshFogUniforms(Ji,Rt),ft.refreshMaterialUniforms(Ji,nt,V,O,J),Vs.upload(k,Mh(ee),Ji,I)),nt.isShaderMaterial&&nt.uniformsNeedUpdate===!0&&(Vs.upload(k,Mh(ee),Ji,I),nt.uniformsNeedUpdate=!1),nt.isSpriteMaterial&&Ke.setValue(k,"center",j.center),Ke.setValue(k,"modelViewMatrix",j.modelViewMatrix),Ke.setValue(k,"normalMatrix",j.normalMatrix),Ke.setValue(k,"modelMatrix",j.matrixWorld),nt.isShaderMaterial||nt.isRawShaderMaterial){let En=nt.uniformsGroups;for(let tc=0,Wd=En.length;tc<Wd;tc++)if(ot.isWebGL2){let wh=En[tc];se.update(wh,Qi),se.bind(wh,Qi)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Qi}function Gd(F,K){F.ambientLightColor.needsUpdate=K,F.lightProbe.needsUpdate=K,F.directionalLights.needsUpdate=K,F.directionalLightShadows.needsUpdate=K,F.pointLights.needsUpdate=K,F.pointLightShadows.needsUpdate=K,F.spotLights.needsUpdate=K,F.spotLightShadows.needsUpdate=K,F.rectAreaLights.needsUpdate=K,F.hemisphereLights.needsUpdate=K}function Vd(F){return F.isMeshLambertMaterial||F.isMeshToonMaterial||F.isMeshPhongMaterial||F.isMeshStandardMaterial||F.isShadowMaterial||F.isShaderMaterial&&F.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(F,K,tt){pt.get(F.texture).__webglTexture=K,pt.get(F.depthTexture).__webglTexture=tt;let nt=pt.get(F);nt.__hasExternalTextures=!0,nt.__hasExternalTextures&&(nt.__autoAllocateDepthBuffer=tt===void 0,nt.__autoAllocateDepthBuffer||Z.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),nt.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(F,K){let tt=pt.get(F);tt.__webglFramebuffer=K,tt.__useDefaultFramebuffer=K===void 0},this.setRenderTarget=function(F,K=0,tt=0){w=F,b=K,M=tt;let nt=!0,j=null,Rt=!1,Ut=!1;if(F){let Wt=pt.get(F);Wt.__useDefaultFramebuffer!==void 0?($.bindFramebuffer(k.FRAMEBUFFER,null),nt=!1):Wt.__webglFramebuffer===void 0?I.setupRenderTarget(F):Wt.__hasExternalTextures&&I.rebindTextures(F,pt.get(F.texture).__webglTexture,pt.get(F.depthTexture).__webglTexture);let te=F.texture;(te.isData3DTexture||te.isDataArrayTexture||te.isCompressedArrayTexture)&&(Ut=!0);let $t=pt.get(F).__webglFramebuffer;F.isWebGLCubeRenderTarget?(Array.isArray($t[K])?j=$t[K][tt]:j=$t[K],Rt=!0):ot.isWebGL2&&F.samples>0&&I.useMultisampledRTT(F)===!1?j=pt.get(F).__webglMultisampledFramebuffer:Array.isArray($t)?j=$t[tt]:j=$t,E.copy(F.viewport),R.copy(F.scissor),N=F.scissorTest}else E.copy(L).multiplyScalar(V).floor(),R.copy(B).multiplyScalar(V).floor(),N=z;if($.bindFramebuffer(k.FRAMEBUFFER,j)&&ot.drawBuffers&&nt&&$.drawBuffers(F,j),$.viewport(E),$.scissor(R),$.setScissorTest(N),Rt){let Wt=pt.get(F.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+K,Wt.__webglTexture,tt)}else if(Ut){let Wt=pt.get(F.texture),te=K||0;k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,Wt.__webglTexture,tt||0,te)}A=-1},this.readRenderTargetPixels=function(F,K,tt,nt,j,Rt,Ut){if(!(F&&F.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Bt=pt.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&Ut!==void 0&&(Bt=Bt[Ut]),Bt){$.bindFramebuffer(k.FRAMEBUFFER,Bt);try{let Wt=F.texture,te=Wt.format,$t=Wt.type;if(te!==kn&&Pt.convert(te)!==k.getParameter(k.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let Zt=$t===zi&&(Z.has("EXT_color_buffer_half_float")||ot.isWebGL2&&Z.has("EXT_color_buffer_float"));if($t!==Ni&&Pt.convert($t)!==k.getParameter(k.IMPLEMENTATION_COLOR_READ_TYPE)&&!($t===Ii&&(ot.isWebGL2||Z.has("OES_texture_float")||Z.has("WEBGL_color_buffer_float")))&&!Zt){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=F.width-nt&&tt>=0&&tt<=F.height-j&&k.readPixels(K,tt,nt,j,Pt.convert(te),Pt.convert($t),Rt)}finally{let Wt=w!==null?pt.get(w).__webglFramebuffer:null;$.bindFramebuffer(k.FRAMEBUFFER,Wt)}}},this.copyFramebufferToTexture=function(F,K,tt=0){let nt=Math.pow(2,-tt),j=Math.floor(K.image.width*nt),Rt=Math.floor(K.image.height*nt);I.setTexture2D(K,0),k.copyTexSubImage2D(k.TEXTURE_2D,tt,0,0,F.x,F.y,j,Rt),$.unbindTexture()},this.copyTextureToTexture=function(F,K,tt,nt=0){let j=K.image.width,Rt=K.image.height,Ut=Pt.convert(tt.format),Bt=Pt.convert(tt.type);I.setTexture2D(tt,0),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,tt.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,tt.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,tt.unpackAlignment),K.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,nt,F.x,F.y,j,Rt,Ut,Bt,K.image.data):K.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,nt,F.x,F.y,K.mipmaps[0].width,K.mipmaps[0].height,Ut,K.mipmaps[0].data):k.texSubImage2D(k.TEXTURE_2D,nt,F.x,F.y,Ut,Bt,K.image),nt===0&&tt.generateMipmaps&&k.generateMipmap(k.TEXTURE_2D),$.unbindTexture()},this.copyTextureToTexture3D=function(F,K,tt,nt,j=0){if(_.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let Rt=F.max.x-F.min.x+1,Ut=F.max.y-F.min.y+1,Bt=F.max.z-F.min.z+1,Wt=Pt.convert(nt.format),te=Pt.convert(nt.type),$t;if(nt.isData3DTexture)I.setTexture3D(nt,0),$t=k.TEXTURE_3D;else if(nt.isDataArrayTexture||nt.isCompressedArrayTexture)I.setTexture2DArray(nt,0),$t=k.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,nt.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,nt.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,nt.unpackAlignment);let Zt=k.getParameter(k.UNPACK_ROW_LENGTH),ze=k.getParameter(k.UNPACK_IMAGE_HEIGHT),gn=k.getParameter(k.UNPACK_SKIP_PIXELS),qe=k.getParameter(k.UNPACK_SKIP_ROWS),ri=k.getParameter(k.UNPACK_SKIP_IMAGES),De=tt.isCompressedTexture?tt.mipmaps[j]:tt.image;k.pixelStorei(k.UNPACK_ROW_LENGTH,De.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,De.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,F.min.x),k.pixelStorei(k.UNPACK_SKIP_ROWS,F.min.y),k.pixelStorei(k.UNPACK_SKIP_IMAGES,F.min.z),tt.isDataTexture||tt.isData3DTexture?k.texSubImage3D($t,j,K.x,K.y,K.z,Rt,Ut,Bt,Wt,te,De.data):tt.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),k.compressedTexSubImage3D($t,j,K.x,K.y,K.z,Rt,Ut,Bt,Wt,De.data)):k.texSubImage3D($t,j,K.x,K.y,K.z,Rt,Ut,Bt,Wt,te,De),k.pixelStorei(k.UNPACK_ROW_LENGTH,Zt),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,ze),k.pixelStorei(k.UNPACK_SKIP_PIXELS,gn),k.pixelStorei(k.UNPACK_SKIP_ROWS,qe),k.pixelStorei(k.UNPACK_SKIP_IMAGES,ri),j===0&&nt.generateMipmaps&&k.generateMipmap($t),$.unbindTexture()},this.initTexture=function(F){F.isCubeTexture?I.setTextureCube(F,0):F.isData3DTexture?I.setTexture3D(F,0):F.isDataArrayTexture||F.isCompressedArrayTexture?I.setTexture2DArray(F,0):I.setTexture2D(F,0),$.unbindTexture()},this.resetState=function(){b=0,M=0,w=null,$.reset(),Vt.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return pi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===Ul?"display-p3":"srgb",e.unpackColorSpace=de.workingColorSpace===bo?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Ue?cs:_u}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===cs?Ue:gi}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},ol=class extends Er{};ol.prototype.isWebGL1Renderer=!0;var Qn=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Lt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Zs=class extends Le{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e}},to=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Vc,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=mi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=mi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=mi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},rn=new G,Tr=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.applyMatrix4(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.applyNormalMatrix(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.transformDirection(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}setX(t,e){return this.normalized&&(e=me(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=me(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=me(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=me(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=di(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=di(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=di(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=di(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=me(e,this.array),n=me(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=me(e,this.array),n=me(n,this.array),s=me(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=me(e,this.array),n=me(n,this.array),s=me(s,this.array),r=me(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new xe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Ar=class extends Gn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Lt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Us,ur=new G,Ns=new G,Fs=new G,Os=new dt,dr=new dt,Pu=new le,Ea=new G,pr=new G,Ta=new G,qf=new dt,Lc=new dt,Yf=new dt,eo=class extends Le{constructor(t=new Ar){if(super(),this.isSprite=!0,this.type="Sprite",Us===void 0){Us=new Qt;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new to(e,5);Us.setIndex([0,1,2,0,2,3]),Us.setAttribute("position",new Tr(n,3,0,!1)),Us.setAttribute("uv",new Tr(n,2,3,!1))}this.geometry=Us,this.material=t,this.center=new dt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ns.setFromMatrixScale(this.matrixWorld),Pu.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Fs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ns.multiplyScalar(-Fs.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Aa(Ea.set(-.5,-.5,0),Fs,a,Ns,s,r),Aa(pr.set(.5,-.5,0),Fs,a,Ns,s,r),Aa(Ta.set(.5,.5,0),Fs,a,Ns,s,r),qf.set(0,0),Lc.set(1,0),Yf.set(1,1);let o=t.ray.intersectTriangle(Ea,pr,Ta,!1,ur);if(o===null&&(Aa(pr.set(-.5,.5,0),Fs,a,Ns,s,r),Lc.set(0,1),o=t.ray.intersectTriangle(Ea,Ta,pr,!1,ur),o===null))return;let c=t.ray.origin.distanceTo(ur);c<t.near||c>t.far||e.push({distance:c,point:ur.clone(),uv:rs.getInterpolation(ur,Ea,pr,Ta,qf,Lc,Yf,new dt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Aa(i,t,e,n,s,r){Os.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(dr.x=r*Os.x-s*Os.y,dr.y=s*Os.x+r*Os.y):dr.copy(Os),i.copy(t),i.x+=dr.x,i.y+=dr.y,i.applyMatrix4(Pu)}var Rr=class extends xe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},zs=new le,$f=new le,Ra=[],Zf=new xi,Nx=new le,mr=new ae,gr=new _i,Qs=class extends ae{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Rr(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Nx)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new xi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,zs),Zf.copy(t.boundingBox).applyMatrix4(zs),this.boundingBox.union(Zf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new _i),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,zs),gr.copy(t.boundingSphere).applyMatrix4(zs),this.boundingSphere.union(gr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}raycast(t,e){let n=this.matrixWorld,s=this.count;if(mr.geometry=this.geometry,mr.material=this.material,mr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),gr.copy(this.boundingSphere),gr.applyMatrix4(n),t.ray.intersectsSphere(gr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,zs),$f.multiplyMatrices(n,zs),mr.matrixWorld=$f,mr.raycast(t,Ra);for(let a=0,o=Ra.length;a<o;a++){let c=Ra[a];c.instanceId=r,c.object=this,e.push(c)}Ra.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Rr(new Float32Array(this.instanceMatrix.count*3),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var cl=class extends Gn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Lt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Qf=new G,Jf=new G,Kf=new le,Dc=new Sr,Ca=new _i,ll=class extends Le{constructor(t=new Qt,e=new cl){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Qf.fromBufferAttribute(e,s-1),Jf.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Qf.distanceTo(Jf);t.setAttribute("lineDistance",new At(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ca.copy(n.boundingSphere),Ca.applyMatrix4(s),Ca.radius+=r,t.ray.intersectsSphere(Ca)===!1)return;Kf.copy(s).invert(),Dc.copy(t.ray).applyMatrix4(Kf);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=new G,h=new G,f=new G,u=new G,p=this.isLineSegments?2:1,m=n.index,g=n.attributes.position;if(m!==null){let d=Math.max(0,a.start),S=Math.min(m.count,a.start+a.count);for(let _=d,y=S-1;_<y;_+=p){let b=m.getX(_),M=m.getX(_+1);if(l.fromBufferAttribute(g,b),h.fromBufferAttribute(g,M),Dc.distanceSqToSegment(l,h,u,f)>c)continue;u.applyMatrix4(this.matrixWorld);let A=t.ray.origin.distanceTo(u);A<t.near||A>t.far||e.push({distance:A,point:f.clone().applyMatrix4(this.matrixWorld),index:_,face:null,faceIndex:null,object:this})}}else{let d=Math.max(0,a.start),S=Math.min(g.count,a.start+a.count);for(let _=d,y=S-1;_<y;_+=p){if(l.fromBufferAttribute(g,_),h.fromBufferAttribute(g,_+1),Dc.distanceSqToSegment(l,h,u,f)>c)continue;u.applyMatrix4(this.matrixWorld);let M=t.ray.origin.distanceTo(u);M<t.near||M>t.far||e.push({distance:M,point:f.clone().applyMatrix4(this.matrixWorld),index:_,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}},jf=new G,tu=new G,no=class extends ll{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)jf.fromBufferAttribute(e,s),tu.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+jf.distanceTo(tu);t.setAttribute("lineDistance",new At(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var hl=class extends Gn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Lt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},eu=new le,fl=new Sr,Pa=new _i,Ia=new G,vi=class extends Le{constructor(t=new Qt,e=new hl){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Pa.copy(n.boundingSphere),Pa.applyMatrix4(s),Pa.radius+=r,t.ray.intersectsSphere(Pa)===!1)return;eu.copy(s).invert(),fl.copy(t.ray).applyMatrix4(eu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,f=n.attributes.position;if(l!==null){let u=Math.max(0,a.start),p=Math.min(l.count,a.start+a.count);for(let m=u,x=p;m<x;m++){let g=l.getX(m);Ia.fromBufferAttribute(f,g),nu(Ia,g,c,s,t,e,this)}}else{let u=Math.max(0,a.start),p=Math.min(f.count,a.start+a.count);for(let m=u,x=p;m<x;m++)Ia.fromBufferAttribute(f,m),nu(Ia,m,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function nu(i,t,e,n,s,r,a){let o=fl.distanceSqToPoint(i);if(o<e){let c=new G;fl.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,object:a})}}var Mn=class extends Cn{constructor(t,e,n,s,r,a,o,c,l){super(t,e,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Pn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,p=(a-h)/u;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new dt:new G);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new G,s=[],r=[],a=[],o=new G,c=new le;for(let p=0;p<=t;p++){let m=p/t;s[p]=this.getTangentAt(m,new G)}r[0]=new G,a[0]=new G;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),u<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(Qe(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(o,m))}a[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(Qe(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(p=-p);for(let m=1;m<=t;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],p*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Cr=class extends Pn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e){let n=e||new dt,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=c-this.aX,p=l-this.aY;c=u*h-p*f+this.aX,l=u*f+p*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ul=class extends Cr{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Ol(){let i=0,t=0,e=0,n=0;function s(r,a,o,c){i=r,t=o,e=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,f){let u=(a-r)/l-(o-r)/(l+h)+(o-a)/h,p=(o-a)/h-(c-a)/(h+f)+(c-o)/f;u*=h,p*=h,s(a,o,u,p)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var La=new G,Uc=new Ol,Nc=new Ol,Fc=new Ol,ls=class extends Pn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new G){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(La.subVectors(s[0],s[1]).add(s[0]),l=La);let f=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(La.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=La),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(f),p),x=Math.pow(f.distanceToSquared(u),p),g=Math.pow(u.distanceToSquared(h),p);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),Uc.initNonuniformCatmullRom(l.x,f.x,u.x,h.x,m,x,g),Nc.initNonuniformCatmullRom(l.y,f.y,u.y,h.y,m,x,g),Fc.initNonuniformCatmullRom(l.z,f.z,u.z,h.z,m,x,g)}else this.curveType==="catmullrom"&&(Uc.initCatmullRom(l.x,f.x,u.x,h.x,this.tension),Nc.initCatmullRom(l.y,f.y,u.y,h.y,this.tension),Fc.initCatmullRom(l.z,f.z,u.z,h.z,this.tension));return n.set(Uc.calc(c),Nc.calc(c),Fc.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new G().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function iu(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,c=i*o;return(2*e-2*n+r+a)*c+(-3*e+3*n-2*r-a)*o+r*i+e}function Fx(i,t){let e=1-i;return e*e*t}function Ox(i,t){return 2*(1-i)*i*t}function zx(i,t){return i*i*t}function vr(i,t,e,n){return Fx(i,t)+Ox(i,e)+zx(i,n)}function Bx(i,t){let e=1-i;return e*e*e*t}function kx(i,t){let e=1-i;return 3*e*e*i*t}function Hx(i,t){return 3*(1-i)*i*i*t}function Gx(i,t){return i*i*i*t}function yr(i,t,e,n,s){return Bx(i,t)+kx(i,e)+Hx(i,n)+Gx(i,s)}var io=class extends Pn{constructor(t=new dt,e=new dt,n=new dt,s=new dt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new dt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(yr(t,s.x,r.x,a.x,o.x),yr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},dl=class extends Pn{constructor(t=new G,e=new G,n=new G,s=new G){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new G){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(yr(t,s.x,r.x,a.x,o.x),yr(t,s.y,r.y,a.y,o.y),yr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},so=class extends Pn{constructor(t=new dt,e=new dt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new dt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new dt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},pl=class extends Pn{constructor(t=new G,e=new G){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new G){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new G){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ro=class extends Pn{constructor(t=new dt,e=new dt,n=new dt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new dt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(vr(t,s.x,r.x,a.x),vr(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ao=class extends Pn{constructor(t=new G,e=new G,n=new G){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new G){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(vr(t,s.x,r.x,a.x),vr(t,s.y,r.y,a.y),vr(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},oo=class extends Pn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new dt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(iu(o,c.x,l.x,h.x,f.x),iu(o,c.y,l.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new dt().fromArray(s))}return this}},co=Object.freeze({__proto__:null,ArcCurve:ul,CatmullRomCurve3:ls,CubicBezierCurve:io,CubicBezierCurve3:dl,EllipseCurve:Cr,LineCurve:so,LineCurve3:pl,QuadraticBezierCurve:ro,QuadraticBezierCurve3:ao,SplineCurve:oo}),ml=class extends Pn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new co[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new co[s.type]().fromJSON(s))}return this}},lo=class extends ml{constructor(t){super(),this.type="Path",this.currentPoint=new dt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new so(this.currentPoint.clone(),new dt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new ro(this.currentPoint.clone(),new dt(t,e),new dt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new io(this.currentPoint.clone(),new dt(t,e),new dt(n,s),new dt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new oo(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,a,o,c),this}absellipse(t,e,n,s,r,a,o,c){let l=new Cr(t,e,n,s,r,a,o,c);if(this.curves.length>0){let f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Pr=class i extends Qt{constructor(t=[new dt(0,-.5),new dt(.5,0),new dt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Qe(s,0,Math.PI*2);let r=[],a=[],o=[],c=[],l=[],h=1/e,f=new G,u=new dt,p=new G,m=new G,x=new G,g=0,d=0;for(let S=0;S<=t.length-1;S++)switch(S){case 0:g=t[S+1].x-t[S].x,d=t[S+1].y-t[S].y,p.x=d*1,p.y=-g,p.z=d*0,x.copy(p),p.normalize(),c.push(p.x,p.y,p.z);break;case t.length-1:c.push(x.x,x.y,x.z);break;default:g=t[S+1].x-t[S].x,d=t[S+1].y-t[S].y,p.x=d*1,p.y=-g,p.z=d*0,m.copy(p),p.x+=x.x,p.y+=x.y,p.z+=x.z,p.normalize(),c.push(p.x,p.y,p.z),x.copy(m)}for(let S=0;S<=e;S++){let _=n+S*h*s,y=Math.sin(_),b=Math.cos(_);for(let M=0;M<=t.length-1;M++){f.x=t[M].x*y,f.y=t[M].y,f.z=t[M].x*b,a.push(f.x,f.y,f.z),u.x=S/e,u.y=M/(t.length-1),o.push(u.x,u.y);let w=c[3*M+0]*y,A=c[3*M+1],v=c[3*M+0]*b;l.push(w,A,v)}}for(let S=0;S<e;S++)for(let _=0;_<t.length-1;_++){let y=_+S*t.length,b=y,M=y+t.length,w=y+t.length+1,A=y+1;r.push(b,M,A),r.push(w,A,M)}this.setIndex(r),this.setAttribute("position",new At(a,3)),this.setAttribute("uv",new At(o,2)),this.setAttribute("normal",new At(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var ho=class i extends Qt{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],c=[],l=new G,h=new dt;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){let p=n+f/e*s;l.x=t*Math.cos(p),l.y=t*Math.sin(p),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,c.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new At(a,3)),this.setAttribute("normal",new At(o,3)),this.setAttribute("uv",new At(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},yi=class i extends Qt{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],p=[],m=0,x=[],g=n/2,d=0;S(),a===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new At(f,3)),this.setAttribute("normal",new At(u,3)),this.setAttribute("uv",new At(p,2));function S(){let y=new G,b=new G,M=0,w=(e-t)/n;for(let A=0;A<=r;A++){let v=[],E=A/r,R=E*(e-t)+t;for(let N=0;N<=s;N++){let H=N/s,T=H*c+o,P=Math.sin(T),O=Math.cos(T);b.x=R*P,b.y=-E*n+g,b.z=R*O,f.push(b.x,b.y,b.z),y.set(P,w,O).normalize(),u.push(y.x,y.y,y.z),p.push(H,1-E),v.push(m++)}x.push(v)}for(let A=0;A<s;A++)for(let v=0;v<r;v++){let E=x[v][A],R=x[v+1][A],N=x[v+1][A+1],H=x[v][A+1];h.push(E,R,H),h.push(R,N,H),M+=6}l.addGroup(d,M,0),d+=M}function _(y){let b=m,M=new dt,w=new G,A=0,v=y===!0?t:e,E=y===!0?1:-1;for(let N=1;N<=s;N++)f.push(0,g*E,0),u.push(0,E,0),p.push(.5,.5),m++;let R=m;for(let N=0;N<=s;N++){let T=N/s*c+o,P=Math.cos(T),O=Math.sin(T);w.x=v*O,w.y=g*E,w.z=v*P,f.push(w.x,w.y,w.z),u.push(0,E,0),M.x=P*.5+.5,M.y=O*.5*E+.5,p.push(M.x,M.y),m++}for(let N=0;N<s;N++){let H=b+N,T=R+N;y===!0?h.push(T,T+1,H):h.push(T+1,T,H),A+=3}l.addGroup(d,A,y===!0?1:2),d+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ir=class i extends yi{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},gl=class i extends Qt{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),l(n),h(),this.setAttribute("position",new At(r,3)),this.setAttribute("normal",new At(r.slice(),3)),this.setAttribute("uv",new At(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(S){let _=new G,y=new G,b=new G;for(let M=0;M<e.length;M+=3)p(e[M+0],_),p(e[M+1],y),p(e[M+2],b),c(_,y,b,S)}function c(S,_,y,b){let M=b+1,w=[];for(let A=0;A<=M;A++){w[A]=[];let v=S.clone().lerp(y,A/M),E=_.clone().lerp(y,A/M),R=M-A;for(let N=0;N<=R;N++)N===0&&A===M?w[A][N]=v:w[A][N]=v.clone().lerp(E,N/R)}for(let A=0;A<M;A++)for(let v=0;v<2*(M-A)-1;v++){let E=Math.floor(v/2);v%2===0?(u(w[A][E+1]),u(w[A+1][E]),u(w[A][E])):(u(w[A][E+1]),u(w[A+1][E+1]),u(w[A+1][E]))}}function l(S){let _=new G;for(let y=0;y<r.length;y+=3)_.x=r[y+0],_.y=r[y+1],_.z=r[y+2],_.normalize().multiplyScalar(S),r[y+0]=_.x,r[y+1]=_.y,r[y+2]=_.z}function h(){let S=new G;for(let _=0;_<r.length;_+=3){S.x=r[_+0],S.y=r[_+1],S.z=r[_+2];let y=g(S)/2/Math.PI+.5,b=d(S)/Math.PI+.5;a.push(y,1-b)}m(),f()}function f(){for(let S=0;S<a.length;S+=6){let _=a[S+0],y=a[S+2],b=a[S+4],M=Math.max(_,y,b),w=Math.min(_,y,b);M>.9&&w<.1&&(_<.2&&(a[S+0]+=1),y<.2&&(a[S+2]+=1),b<.2&&(a[S+4]+=1))}}function u(S){r.push(S.x,S.y,S.z)}function p(S,_){let y=S*3;_.x=t[y+0],_.y=t[y+1],_.z=t[y+2]}function m(){let S=new G,_=new G,y=new G,b=new G,M=new dt,w=new dt,A=new dt;for(let v=0,E=0;v<r.length;v+=9,E+=6){S.set(r[v+0],r[v+1],r[v+2]),_.set(r[v+3],r[v+4],r[v+5]),y.set(r[v+6],r[v+7],r[v+8]),M.set(a[E+0],a[E+1]),w.set(a[E+2],a[E+3]),A.set(a[E+4],a[E+5]),b.copy(S).add(_).add(y).divideScalar(3);let R=g(b);x(M,E+0,S,R),x(w,E+2,_,R),x(A,E+4,y,R)}}function x(S,_,y,b){b<0&&S.x===1&&(a[_]=S.x-1),y.x===0&&y.z===0&&(a[_]=b/2/Math.PI+.5)}function g(S){return Math.atan2(S.z,-S.x)}function d(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var Lr=class extends lo{constructor(t){super(t),this.uuid=mi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new lo().fromJSON(s))}return this}},Vx={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Iu(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l,h,f,u,p;if(n&&(r=$x(i,t,r,e)),i.length>80*e){o=l=i[0],c=h=i[1];for(let m=e;m<s;m+=e)f=i[m],u=i[m+1],f<o&&(o=f),u<c&&(c=u),f>l&&(l=f),u>h&&(h=u);p=Math.max(l-o,h-c),p=p!==0?32767/p:0}return Dr(r,a,e,o,c,p,0),a}};function Iu(i,t,e,n,s){let r,a;if(s===r2(i,t,e,n)>0)for(r=t;r<e;r+=n)a=su(r,i[r],i[r+1],a);else for(r=e-n;r>=t;r-=n)a=su(r,i[r],i[r+1],a);return a&&wo(a,a.next)&&(Nr(a),a=a.next),a}function hs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(wo(e,e.next)||Ne(e.prev,e,e.next)===0)){if(Nr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Dr(i,t,e,n,s,r,a){if(!i)return;!a&&r&&jx(i,n,s,r);let o=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,r?Xx(i,n,s,r):Wx(i)){t.push(c.i/e|0),t.push(i.i/e|0),t.push(l.i/e|0),Nr(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=qx(hs(i),t,e),Dr(i,t,e,n,s,r,2)):a===2&&Yx(i,t,e,n,s,r):Dr(hs(i),t,e,n,s,r,1);break}}}function Wx(i){let t=i.prev,e=i,n=i.next;if(Ne(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,c=e.y,l=n.y,h=s<r?s<a?s:a:r<a?r:a,f=o<c?o<l?o:l:c<l?c:l,u=s>r?s>a?s:a:r>a?r:a,p=o>c?o>l?o:l:c>l?c:l,m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=u&&m.y>=f&&m.y<=p&&Hs(s,o,r,c,a,l,m.x,m.y)&&Ne(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Xx(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Ne(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,h=s.y,f=r.y,u=a.y,p=o<c?o<l?o:l:c<l?c:l,m=h<f?h<u?h:u:f<u?f:u,x=o>c?o>l?o:l:c>l?c:l,g=h>f?h>u?h:u:f>u?f:u,d=xl(p,m,t,e,n),S=xl(x,g,t,e,n),_=i.prevZ,y=i.nextZ;for(;_&&_.z>=d&&y&&y.z<=S;){if(_.x>=p&&_.x<=x&&_.y>=m&&_.y<=g&&_!==s&&_!==a&&Hs(o,h,c,f,l,u,_.x,_.y)&&Ne(_.prev,_,_.next)>=0||(_=_.prevZ,y.x>=p&&y.x<=x&&y.y>=m&&y.y<=g&&y!==s&&y!==a&&Hs(o,h,c,f,l,u,y.x,y.y)&&Ne(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;_&&_.z>=d;){if(_.x>=p&&_.x<=x&&_.y>=m&&_.y<=g&&_!==s&&_!==a&&Hs(o,h,c,f,l,u,_.x,_.y)&&Ne(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;y&&y.z<=S;){if(y.x>=p&&y.x<=x&&y.y>=m&&y.y<=g&&y!==s&&y!==a&&Hs(o,h,c,f,l,u,y.x,y.y)&&Ne(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function qx(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!wo(s,r)&&Lu(s,n,n.next,r)&&Ur(s,r)&&Ur(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Nr(n),Nr(n.next),n=i=r),n=n.next}while(n!==i);return hs(n)}function Yx(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&n2(a,o)){let c=Du(a,o);a=hs(a,a.next),c=hs(c,c.next),Dr(a,t,e,n,s,r,0),Dr(c,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function $x(i,t,e,n){let s=[],r,a,o,c,l;for(r=0,a=t.length;r<a;r++)o=t[r]*n,c=r<a-1?t[r+1]*n:i.length,l=Iu(i,o,c,n,!1),l===l.next&&(l.steiner=!0),s.push(e2(l));for(s.sort(Zx),r=0;r<s.length;r++)e=Qx(s[r],e);return e}function Zx(i,t){return i.x-t.x}function Qx(i,t){let e=Jx(i,t);if(!e)return t;let n=Du(e,i);return hs(n,n.next),hs(e,e.next)}function Jx(i,t){let e=t,n=-1/0,s,r=i.x,a=i.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){let u=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=r&&u>n&&(n=u,s=e.x<e.next.x?e:e.next,u===r))return s}e=e.next}while(e!==t);if(!s)return null;let o=s,c=s.x,l=s.y,h=1/0,f;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&Hs(a<l?r:n,a,c,l,a<l?n:r,a,e.x,e.y)&&(f=Math.abs(a-e.y)/(r-e.x),Ur(e,i)&&(f<h||f===h&&(e.x>s.x||e.x===s.x&&Kx(s,e)))&&(s=e,h=f)),e=e.next;while(e!==o);return s}function Kx(i,t){return Ne(i.prev,i,t.prev)<0&&Ne(t.next,i,i.next)<0}function jx(i,t,e,n){let s=i;do s.z===0&&(s.z=xl(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,t2(s)}function t2(i){let t,e,n,s,r,a,o,c,l=1;do{for(e=i,i=null,r=null,a=0;e;){for(a++,n=e,o=0,t=0;t<l&&(o++,n=n.nextZ,!!n);t++);for(c=l;o>0||c>0&&n;)o!==0&&(c===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,o--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,l*=2}while(a>1);return i}function xl(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function e2(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Hs(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function n2(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!i2(i,t)&&(Ur(i,t)&&Ur(t,i)&&s2(i,t)&&(Ne(i.prev,i,t.prev)||Ne(i,t.prev,t))||wo(i,t)&&Ne(i.prev,i,i.next)>0&&Ne(t.prev,t,t.next)>0)}function Ne(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function wo(i,t){return i.x===t.x&&i.y===t.y}function Lu(i,t,e,n){let s=Ua(Ne(i,t,e)),r=Ua(Ne(i,t,n)),a=Ua(Ne(e,n,i)),o=Ua(Ne(e,n,t));return!!(s!==r&&a!==o||s===0&&Da(i,e,t)||r===0&&Da(i,n,t)||a===0&&Da(e,i,n)||o===0&&Da(e,t,n))}function Da(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Ua(i){return i>0?1:i<0?-1:0}function i2(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Lu(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Ur(i,t){return Ne(i.prev,i,i.next)<0?Ne(i,t,i.next)>=0&&Ne(i,i.prev,t)>=0:Ne(i,t,i.prev)<0||Ne(i,i.next,t)<0}function s2(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Du(i,t){let e=new _l(i.i,i.x,i.y),n=new _l(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function su(i,t,e,n){let s=new _l(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Nr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function _l(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function r2(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Mr=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];ru(t),au(n,t);let a=t.length;e.forEach(ru);for(let c=0;c<e.length;c++)s.push(a),a+=e[c].length,au(n,e[c]);let o=Vx.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function ru(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function au(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var fo=class i extends Qt{constructor(t=new Lr([new dt(.5,.5),new dt(-.5,.5),new dt(-.5,-.5),new dt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,c=t.length;o<c;o++){let l=t[o];a(l)}this.setAttribute("position",new At(s,3)),this.setAttribute("uv",new At(r,2)),this.computeVertexNormals();function a(o){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:p-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,d=e.extrudePath,S=e.UVGenerator!==void 0?e.UVGenerator:a2,_,y=!1,b,M,w,A;d&&(_=d.getSpacedPoints(h),y=!0,u=!1,b=d.computeFrenetFrames(h,!1),M=new G,w=new G,A=new G),u||(g=0,p=0,m=0,x=0);let v=o.extractPoints(l),E=v.shape,R=v.holes;if(!Mr.isClockWise(E)){E=E.reverse();for(let k=0,ct=R.length;k<ct;k++){let Z=R[k];Mr.isClockWise(Z)&&(R[k]=Z.reverse())}}let H=Mr.triangulateShape(E,R),T=E;for(let k=0,ct=R.length;k<ct;k++){let Z=R[k];E=E.concat(Z)}function P(k,ct,Z){return ct||console.error("THREE.ExtrudeGeometry: vec does not exist"),k.clone().addScaledVector(ct,Z)}let O=E.length,V=H.length;function X(k,ct,Z){let ot,$,wt,pt=k.x-ct.x,I=k.y-ct.y,C=Z.x-k.x,Q=Z.y-k.y,ht=pt*pt+I*I,at=pt*Q-I*C;if(Math.abs(at)>Number.EPSILON){let st=Math.sqrt(ht),Et=Math.sqrt(C*C+Q*Q),ft=ct.x-I/st,yt=ct.y+pt/st,Ct=Z.x-Q/Et,Gt=Z.y+C/Et,ut=((Ct-ft)*Q-(Gt-yt)*C)/(pt*Q-I*C);ot=ft+pt*ut-k.x,$=yt+I*ut-k.y;let ie=ot*ot+$*$;if(ie<=2)return new dt(ot,$);wt=Math.sqrt(ie/2)}else{let st=!1;pt>Number.EPSILON?C>Number.EPSILON&&(st=!0):pt<-Number.EPSILON?C<-Number.EPSILON&&(st=!0):Math.sign(I)===Math.sign(Q)&&(st=!0),st?(ot=-I,$=pt,wt=Math.sqrt(ht)):(ot=pt,$=I,wt=Math.sqrt(ht/2))}return new dt(ot/wt,$/wt)}let q=[];for(let k=0,ct=T.length,Z=ct-1,ot=k+1;k<ct;k++,Z++,ot++)Z===ct&&(Z=0),ot===ct&&(ot=0),q[k]=X(T[k],T[Z],T[ot]);let L=[],B,z=q.concat();for(let k=0,ct=R.length;k<ct;k++){let Z=R[k];B=[];for(let ot=0,$=Z.length,wt=$-1,pt=ot+1;ot<$;ot++,wt++,pt++)wt===$&&(wt=0),pt===$&&(pt=0),B[ot]=X(Z[ot],Z[wt],Z[pt]);L.push(B),z=z.concat(B)}for(let k=0;k<g;k++){let ct=k/g,Z=p*Math.cos(ct*Math.PI/2),ot=m*Math.sin(ct*Math.PI/2)+x;for(let $=0,wt=T.length;$<wt;$++){let pt=P(T[$],q[$],ot);et(pt.x,pt.y,-Z)}for(let $=0,wt=R.length;$<wt;$++){let pt=R[$];B=L[$];for(let I=0,C=pt.length;I<C;I++){let Q=P(pt[I],B[I],ot);et(Q.x,Q.y,-Z)}}}let U=m+x;for(let k=0;k<O;k++){let ct=u?P(E[k],z[k],U):E[k];y?(w.copy(b.normals[0]).multiplyScalar(ct.x),M.copy(b.binormals[0]).multiplyScalar(ct.y),A.copy(_[0]).add(w).add(M),et(A.x,A.y,A.z)):et(ct.x,ct.y,0)}for(let k=1;k<=h;k++)for(let ct=0;ct<O;ct++){let Z=u?P(E[ct],z[ct],U):E[ct];y?(w.copy(b.normals[k]).multiplyScalar(Z.x),M.copy(b.binormals[k]).multiplyScalar(Z.y),A.copy(_[k]).add(w).add(M),et(A.x,A.y,A.z)):et(Z.x,Z.y,f/h*k)}for(let k=g-1;k>=0;k--){let ct=k/g,Z=p*Math.cos(ct*Math.PI/2),ot=m*Math.sin(ct*Math.PI/2)+x;for(let $=0,wt=T.length;$<wt;$++){let pt=P(T[$],q[$],ot);et(pt.x,pt.y,f+Z)}for(let $=0,wt=R.length;$<wt;$++){let pt=R[$];B=L[$];for(let I=0,C=pt.length;I<C;I++){let Q=P(pt[I],B[I],ot);y?et(Q.x,Q.y+_[h-1].y,_[h-1].x+Z):et(Q.x,Q.y,f+Z)}}}D(),Y();function D(){let k=s.length/3;if(u){let ct=0,Z=O*ct;for(let ot=0;ot<V;ot++){let $=H[ot];it($[2]+Z,$[1]+Z,$[0]+Z)}ct=h+g*2,Z=O*ct;for(let ot=0;ot<V;ot++){let $=H[ot];it($[0]+Z,$[1]+Z,$[2]+Z)}}else{for(let ct=0;ct<V;ct++){let Z=H[ct];it(Z[2],Z[1],Z[0])}for(let ct=0;ct<V;ct++){let Z=H[ct];it(Z[0]+O*h,Z[1]+O*h,Z[2]+O*h)}}n.addGroup(k,s.length/3-k,0)}function Y(){let k=s.length/3,ct=0;J(T,ct),ct+=T.length;for(let Z=0,ot=R.length;Z<ot;Z++){let $=R[Z];J($,ct),ct+=$.length}n.addGroup(k,s.length/3-k,1)}function J(k,ct){let Z=k.length;for(;--Z>=0;){let ot=Z,$=Z-1;$<0&&($=k.length-1);for(let wt=0,pt=h+g*2;wt<pt;wt++){let I=O*wt,C=O*(wt+1),Q=ct+ot+I,ht=ct+$+I,at=ct+$+C,st=ct+ot+C;rt(Q,ht,at,st)}}}function et(k,ct,Z){c.push(k),c.push(ct),c.push(Z)}function it(k,ct,Z){lt(k),lt(ct),lt(Z);let ot=s.length/3,$=S.generateTopUV(n,s,ot-3,ot-2,ot-1);St($[0]),St($[1]),St($[2])}function rt(k,ct,Z,ot){lt(k),lt(ct),lt(ot),lt(ct),lt(Z),lt(ot);let $=s.length/3,wt=S.generateSideWallUV(n,s,$-6,$-3,$-2,$-1);St(wt[0]),St(wt[1]),St(wt[3]),St(wt[1]),St(wt[2]),St(wt[3])}function lt(k){s.push(c[k*3+0]),s.push(c[k*3+1]),s.push(c[k*3+2])}function St(k){r.push(k.x),r.push(k.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return o2(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new co[s.type]().fromJSON(s)),new i(n,t.options)}},a2={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new dt(r,a),new dt(o,c),new dt(l,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],f=t[n*3+2],u=t[s*3],p=t[s*3+1],m=t[s*3+2],x=t[r*3],g=t[r*3+1],d=t[r*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new dt(a,1-c),new dt(l,1-f),new dt(u,1-m),new dt(x,1-d)]:[new dt(o,1-c),new dt(h,1-f),new dt(p,1-m),new dt(g,1-d)]}};function o2(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Fr=class i extends gl{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var uo=class i extends Qt{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],c=[],l=[],h=[],f=t,u=(e-t)/s,p=new G,m=new dt;for(let x=0;x<=s;x++){for(let g=0;g<=n;g++){let d=r+g/n*a;p.x=f*Math.cos(d),p.y=f*Math.sin(d),c.push(p.x,p.y,p.z),l.push(0,0,1),m.x=(p.x/e+1)/2,m.y=(p.y/e+1)/2,h.push(m.x,m.y)}f+=u}for(let x=0;x<s;x++){let g=x*(n+1);for(let d=0;d<n;d++){let S=d+g,_=S,y=S+n+1,b=S+n+2,M=S+1;o.push(_,y,M),o.push(y,b,M)}}this.setIndex(o),this.setAttribute("position",new At(c,3)),this.setAttribute("normal",new At(l,3)),this.setAttribute("uv",new At(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Mi=class i extends Qt{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],f=new G,u=new G,p=[],m=[],x=[],g=[];for(let d=0;d<=n;d++){let S=[],_=d/n,y=0;d===0&&a===0?y=.5/e:d===n&&c===Math.PI&&(y=-.5/e);for(let b=0;b<=e;b++){let M=b/e;f.x=-t*Math.cos(s+M*r)*Math.sin(a+_*o),f.y=t*Math.cos(a+_*o),f.z=t*Math.sin(s+M*r)*Math.sin(a+_*o),m.push(f.x,f.y,f.z),u.copy(f).normalize(),x.push(u.x,u.y,u.z),g.push(M+y,1-_),S.push(l++)}h.push(S)}for(let d=0;d<n;d++)for(let S=0;S<e;S++){let _=h[d][S+1],y=h[d][S],b=h[d+1][S],M=h[d+1][S+1];(d!==0||a>0)&&p.push(_,y,M),(d!==n-1||c<Math.PI)&&p.push(y,b,M)}this.setIndex(p),this.setAttribute("position",new At(m,3)),this.setAttribute("normal",new At(x,3)),this.setAttribute("uv",new At(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var po=class i extends Qt{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],c=[],l=[],h=new G,f=new G,u=new G;for(let p=0;p<=n;p++)for(let m=0;m<=s;m++){let x=m/s*r,g=p/n*Math.PI*2;f.x=(t+e*Math.cos(g))*Math.cos(x),f.y=(t+e*Math.cos(g))*Math.sin(x),f.z=e*Math.sin(g),o.push(f.x,f.y,f.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),u.subVectors(f,h).normalize(),c.push(u.x,u.y,u.z),l.push(m/s),l.push(p/n)}for(let p=1;p<=n;p++)for(let m=1;m<=s;m++){let x=(s+1)*p+m-1,g=(s+1)*(p-1)+m-1,d=(s+1)*(p-1)+m,S=(s+1)*p+m;a.push(x,g,S),a.push(g,d,S)}this.setIndex(a),this.setAttribute("position",new At(o,3)),this.setAttribute("normal",new At(c,3)),this.setAttribute("uv",new At(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var mo=class i extends Qt{constructor(t=new ao(new G(-1,-1,0),new G(-1,1,0),new G(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new G,c=new G,l=new dt,h=new G,f=[],u=[],p=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new At(f,3)),this.setAttribute("normal",new At(u,3)),this.setAttribute("uv",new At(p,2));function x(){for(let _=0;_<e;_++)g(_);g(r===!1?e:0),S(),d()}function g(_){h=t.getPointAt(_/e,h);let y=a.normals[_],b=a.binormals[_];for(let M=0;M<=s;M++){let w=M/s*Math.PI*2,A=Math.sin(w),v=-Math.cos(w);c.x=v*y.x+A*b.x,c.y=v*y.y+A*b.y,c.z=v*y.z+A*b.z,c.normalize(),u.push(c.x,c.y,c.z),o.x=h.x+n*c.x,o.y=h.y+n*c.y,o.z=h.z+n*c.z,f.push(o.x,o.y,o.z)}}function d(){for(let _=1;_<=e;_++)for(let y=1;y<=s;y++){let b=(s+1)*(_-1)+(y-1),M=(s+1)*_+(y-1),w=(s+1)*_+y,A=(s+1)*(_-1)+y;m.push(b,M,A),m.push(M,w,A)}}function S(){for(let _=0;_<=e;_++)for(let y=0;y<=s;y++)l.x=_/e,l.y=y/s,p.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new co[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var go=class extends Gn{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Lt(16777215),this.specular=new Lt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Dl,this.normalScale=new dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=yo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var In=class extends Gn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Dl,this.normalScale=new dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=yo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Na(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function c2(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Js=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},vl=class extends Js{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:nf,endingEnd:nf}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case sf:r=t,o=2*e-n;break;case rf:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case sf:a=t,c=2*n-e;break;case rf:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,p=this._weightNext,m=(n-e)/(s-e),x=m*m,g=x*m,d=-u*g+2*u*x-u*m,S=(1+u)*g+(-1.5-2*u)*x+(-.5+u)*m+1,_=(-1-p)*g+(1.5+p)*x+.5*m,y=p*g-p*x;for(let b=0;b!==o;++b)r[b]=d*a[h+b]+S*a[l+b]+_*a[c+b]+y*a[f+b];return r}},yl=class extends Js{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(n-e)/(s-e),f=1-h;for(let u=0;u!==o;++u)r[u]=a[l+u]*f+a[c+u]*h;return r}},Ml=class extends Js{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Wn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Na(e,this.TimeBufferType),this.values=Na(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Na(t.times,Array),values:Na(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ml(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new yl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new vl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Oa:e=this.InterpolantFactoryMethodDiscrete;break;case za:e=this.InterpolantFactoryMethodLinear;break;case oc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Oa;case this.InterpolantFactoryMethodLinear:return za;case this.InterpolantFactoryMethodSmooth:return oc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&c2(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===oc,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(s)c=!0;else{let f=o*n,u=f-n,p=f+n;for(let m=0;m!==n;++m){let x=e[f+m];if(x!==e[u+m]||x!==e[p+m]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let f=o*n,u=a*n;for(let p=0;p!==n;++p)e[u+p]=e[f+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Wn.prototype.TimeBufferType=Float32Array;Wn.prototype.ValueBufferType=Float32Array;Wn.prototype.DefaultInterpolation=za;var fs=class extends Wn{};fs.prototype.ValueTypeName="bool";fs.prototype.ValueBufferType=Array;fs.prototype.DefaultInterpolation=Oa;fs.prototype.InterpolantFactoryMethodLinear=void 0;fs.prototype.InterpolantFactoryMethodSmooth=void 0;var bl=class extends Wn{};bl.prototype.ValueTypeName="color";var Sl=class extends Wn{};Sl.prototype.ValueTypeName="number";var wl=class extends Js{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e),l=t*o;for(let h=l+o;l!==h;l+=4)Be.slerpFlat(r,0,a,l-o,a,l,c);return r}},Or=class extends Wn{InterpolantFactoryMethodLinear(t){return new wl(this.times,this.values,this.getValueSize(),t)}};Or.prototype.ValueTypeName="quaternion";Or.prototype.DefaultInterpolation=za;Or.prototype.InterpolantFactoryMethodSmooth=void 0;var us=class extends Wn{};us.prototype.ValueTypeName="string";us.prototype.ValueBufferType=Array;us.prototype.DefaultInterpolation=Oa;us.prototype.InterpolantFactoryMethodLinear=void 0;us.prototype.InterpolantFactoryMethodSmooth=void 0;var El=class extends Wn{};El.prototype.ValueTypeName="vector";var Tl=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=l.length;f<u;f+=2){let p=l[f],m=l[f+1];if(p.global&&(p.lastIndex=0),p.test(h))return m}return null}}},l2=new Tl,Al=class{constructor(t){this.manager=t!==void 0?t:l2,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Al.DEFAULT_MATERIAL_NAME="__DEFAULT";var xo=class extends Le{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Lt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}},_o=class extends xo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Le.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Lt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Oc=new le,ou=new G,cu=new G,Rl=class{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new dt(512,512),this.map=null,this.mapPass=null,this.matrix=new le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new wr,this._frameExtents=new dt(1,1),this._viewportCount=1,this._viewports=[new $e(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;ou.setFromMatrixPosition(t.matrixWorld),e.position.copy(ou),cu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(cu),e.updateMatrixWorld(),Oc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Oc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Oc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Cl=class extends Rl{constructor(){super(new $s(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},vo=class extends xo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Le.DEFAULT_UP),this.updateMatrix(),this.target=new Le,this.shadow=new Cl}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var zl="\\[\\]\\.:\\/",h2=new RegExp("["+zl+"]","g"),Bl="[^"+zl+"]",f2="[^"+zl.replace("\\.","")+"]",u2=/((?:WC+[\/:])*)/.source.replace("WC",Bl),d2=/(WCOD+)?/.source.replace("WCOD",f2),p2=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Bl),m2=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Bl),g2=new RegExp("^"+u2+d2+p2+m2+"$"),x2=["material","materials","bones","map"],Pl=class{constructor(t,e,n){let s=n||Ie.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ie=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(h2,"")}static parseTrackName(t){let e=g2.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);x2.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ie.Composite=Pl;Ie.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ie.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ie.prototype.GetterByBindingType=[Ie.prototype._getValue_direct,Ie.prototype._getValue_array,Ie.prototype._getValue_arrayElement,Ie.prototype._getValue_toArray];Ie.prototype.SetterByBindingTypeAndVersioning=[[Ie.prototype._setValue_direct,Ie.prototype._setValue_direct_setNeedsUpdate,Ie.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_array,Ie.prototype._setValue_array_setNeedsUpdate,Ie.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_arrayElement,Ie.prototype._setValue_arrayElement_setNeedsUpdate,Ie.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_fromArray,Ie.prototype._setValue_fromArray_setNeedsUpdate,Ie.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var u_=new Float32Array(1);typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");var Ln=[{id:"capi",name:"Dona Capi",desc:"Capivara zen numa banheira",color:"#c98a4b",stats:{vel:3,ace:3,cur:3,peso:4}},{id:"tuca",name:"Tuca",desc:"Tucano afobado no caixote de feira",color:"#ffb02e",stats:{vel:2,ace:5,cur:4,peso:1}},{id:"caramelo",name:"Caramelo",desc:"Vira-lata patrim\xF4nio nacional",color:"#e8a24a",stats:{vel:3,ace:4,cur:4,peso:2}},{id:"pintada",name:"Pintada",desc:"On\xE7a vaidosa no tronco turbinado",color:"#ff8a1f",stats:{vel:5,ace:2,cur:2,peso:4}},{id:"neide",name:"V\xF3 Neide",desc:"De bobes, na poltrona da sala",color:"#d96bff",stats:{vel:4,ace:2,cur:4,peso:3}},{id:"ze",name:"Z\xE9 Marmita",desc:"Entregador, sempre atrasado",color:"#ff3d4f",stats:{vel:4,ace:4,cur:2,peso:2}},{id:"juca",name:"Jacar\xE9 Juca",desc:"De bermuda, numa caixa de isopor",color:"#37c25b",stats:{vel:5,ace:1,cur:2,peso:5}},{id:"beto",name:"Boto Beto",desc:"Gal\xE3 de chap\xE9u branco, na canoa",color:"#ff7fb8",stats:{vel:3,ace:3,cur:5,peso:2}}],Uu={cafe:{name:"Cafezinho",desc:"Um gole de turbo"},termica:{name:"Garrafa T\xE9rmica",desc:"Tr\xEAs goles de turbo",uses:3},chinelo:{name:"Chinelo Voador",desc:"Persegue quem est\xE1 na frente"},coco:{name:"Coco Rolante",desc:"Vai reto e quica nas muretas"},jaca:{name:"Jaca Mole",desc:"Largue atr\xE1s. Algu\xE9m vai pisar"},guarda:{name:"Guarda-sol",desc:"Bloqueia uma pancada"},pamonha:{name:"Carro da Pamonha",desc:"Onda sonora derruba quem est\xE1 perto"},apagao:{name:"Apag\xE3o",desc:"Corta a luz de todos \xE0 sua frente"},frevo:{name:"Frevo",desc:"Invenc\xEDvel e mais r\xE1pido"}},dn=[{id:"orla",name:"Ladeira da Orla",desc:"Morro colorido, mar e cal\xE7ad\xE3o",color:"#19b5e6"},{id:"arraial",name:"Arrai\xE1 do Bal\xE3o",desc:"Festa junina no p\xF4r do sol",color:"#ff7a2f"},{id:"mata",name:"Mata Acesa",desc:"Floresta que brilha de noite",color:"#22d39a"},{id:"marginal",name:"Marginal Neon",desc:"Chuva, viaduto e letreiro",color:"#b14dff"}],zr=["#ff3d4f","#2f9bff","#ffd02e","#3ddc6b","#ff7fd0","#ff8a1f","#35e0e0","#b57bff"];var Nt=5,Eo=class{constructor(t){this.def=t,this.id=t.id;let e=t.points.map(r=>new G(r[0],r[1],r[2])),n=new ls(e,!0,"centripetal");n.arcLengthDivisions=2e3,this.length=n.getLength();let s=this.n=Math.round(this.length/2);this.step=this.length/s,this.samples=[];for(let r=0;r<s;r++){let a=n.getUtoTmapping(r/s),o=n.getPoint(a),c=n.getTangent(a),l=Math.hypot(c.x,c.z),h=c.x/l,f=c.z/l,u=a*e.length,p=Math.floor(u)%e.length,m=(p+1)%e.length,x=u-Math.floor(u),g=x*x*(3-2*x),d=t.points[p][3]||t.halfWidth,S=t.points[m][3]||t.halfWidth;this.samples.push({i:r,s:r/s,x:o.x,y:o.y,z:o.z,tx:h,tz:f,rx:-f,rz:h,slope:c.y/l,heading:Math.atan2(h,f),hw:d+(S-d)*g,curv:0})}for(let r=0;r<s;r++){let a=this.samples[(r-3+s)%s],o=this.samples[(r+3)%s],c=a.heading-o.heading;c=Math.atan2(Math.sin(c),Math.cos(c)),this.samples[r].curv=c/(6*this.step)}this.boosts=t.boosts||[],this.ramps=t.ramps||[],this.boxes=t.boxes||[]}at(t,e=0){let n=(t%1+1)%1*this.n,s=Math.floor(n)%this.n,r=n-Math.floor(n),a=this.samples[s],o=this.samples[(s+1)%this.n],c=(u,p)=>u+(p-u)*r,l=c(a.rx,o.rx),h=c(a.rz,o.rz),f=o.heading-a.heading;return f=Math.atan2(Math.sin(f),Math.cos(f)),{x:c(a.x,o.x)+l*e,y:c(a.y,o.y),z:c(a.z,o.z)+h*e,rx:l,rz:h,tx:c(a.tx,o.tx),tz:c(a.tz,o.tz),heading:a.heading+f*r,hw:c(a.hw,o.hw),curv:c(a.curv,o.curv),slope:c(a.slope,o.slope)}}project(t,e,n=-1){let s=this.samples,r=this.n,a=1e18,o=0;if(n<0)for(let u=0;u<r;u++){let p=(s[u].x-t)**2+(s[u].z-e)**2;p<a&&(a=p,o=u)}else for(let u=-14;u<=14;u++){let p=(n+u+r)%r,m=(s[p].x-t)**2+(s[p].z-e)**2;m<a&&(a=m,o=p)}let c=s[o],l=(t-c.x)*c.tx+(e-c.z)*c.tz,h=((o+l/this.step)/r%1+1)%1,f=this.at(h);return{i:o,s:h,lat:(t-f.x)*f.rx+(e-f.z)*f.rz,y:f.y,hw:f.hw,heading:f.heading,curv:f.curv,slope:f.slope}}distanceTo(t,e){let n=1e18;for(let s of this.samples){let r=(s.x-t)**2+(s.z-e)**2;r<n&&(n=r)}return Math.sqrt(n)}};var _2=30,kl=1.15,Xn=i=>Math.atan2(Math.sin(i),Math.cos(i)),hn=(i,t,e)=>i<t?t:i>e?e:i,Nu=(i,t,e,n)=>i+(t-i)*(1-Math.exp(-e*n)),bi=(i,t)=>i+Math.random()*(t-i),Hl=[.75,1.7,3],v2=[0,.7,1.25,2],Fu={jaca:[34,12,2],coco:[24,20,6],guarda:[26,14,4],cafe:[14,20,14],chinelo:[0,20,18],termica:[0,8,24],pamonha:[2,8,8],apagao:[0,3,10],frevo:[0,2,16]},To=class{constructor(t,e,{laps:n=3,onEvent:s=()=>{},skill:r=.6,demo:a=!1}={}){this.track=t,this.laps=n,this.on=s,this.skill=r,this.demo=a,this.time=0,this.phase="grid",this.clock=0,this.ents=[],this.nextId=1,this.finishers=0,this.over=!1,this.racers=e.map((o,c)=>{let l=Ln.find(x=>x.id===o.char)||Ln[0],h=l.stats,f=Math.floor(c/2),u=-(7+f*6+c%2*3)/t.length,p=(c%2?1:-1)*Math.min(3.4,t.at(u).hw*.45),m=t.at(u,p);return{...o,k:c,st:h,x:m.x,y:m.y,z:m.z,h:m.heading,dir:m.heading,v:0,vy:0,air:!1,ground:m.y,slope:0,roll:0,top:24.6+h.vel*.55,acc:8+h.ace*2.1,turn:1.2+h.cur*.06,mass:.7+h.peso*.14,in:{s:0,d:0,b:0,i:0},pd:0,pi:0,steer:0,drift:0,charge:0,level:0,boostT:0,spinT:0,safeT:0,shield:0,frevo:0,dark:0,item:null,uses:0,rollT:0,prog:u,best:u,idx:-1,s:(u%1+1)%1,lat:p,hw:8,lap:1,place:c+1,done:!1,time:0,wrongT:0,off:!1,pressT:-9,event:null,trick:!1,wallT:0,landT:0,kx:0,kz:0,ai:{lat:bi(-3,3),t:0,use:0,drift:0,sk:bi(-.05,.05)}}}),this.boxes=[];for(let o of t.boxes){let c=t.at(o).hw,l=c>8?6:5;for(let h=0;h<l;h++){let f=t.at(o,(h-(l-1)/2)*(c*1.6/(l-1)));this.boxes.push({x:f.x,y:f.y+1,z:f.z,on:!0,t:0})}}}start(){this.phase="count",this.clock=0,this.cd=4}step(t){t=Math.min(t,.1);let e=Math.max(1,Math.ceil(t/.0175));for(let n of this.racers)n.event=null;for(let n=0;n<e;n++)this._step(t/e)}_step(t){if(this.clock+=t,this.phase==="count"){let n=Math.max(0,3-Math.floor(this.clock));if(n!==this.cd&&(this.cd=n,this.on("count",null,n),n===0)){this.phase="race";for(let s of this.racers)this._launch(s)}}let e=this.phase==="race";e&&(this.time+=t);for(let n of this.racers)(!n.pid||n.done||this.demo)&&this._ai(n,t),this._move(n,t,e);this._bump(t),e&&(this._entities(t),this._boxes(t),this._places())}_launch(t){let e=this.clock-t.pressT;if(!t.pid){Math.random()<.45&&this._boost(t,.8);return}t.in.d&&e<1.15?(this._boost(t,1.3),this.on("startboost",t)):t.in.d&&e>2&&(t.v=0,this._spin(t,!0))}_boost(t,e){t.boostT=Math.max(t.boostT,e),t.event="boost",this.on("boost",t,e)}_spin(t,e){return!e&&(t.safeT>0||t.frevo>0)?!1:!e&&t.shield>0?(t.shield=0,t.safeT=.8,this.on("shieldbreak",t),!1):(t.spinT=1e-4,t.drift=0,t.charge=0,t.level=0,t.boostT=0,t.safeT=2.6,t.event="hit",t.air||(t.vy=5,t.air=!0),this.on("hit",t),!0)}_groundAt(t,e){let n=e.y;t.onRamp=null;for(let s of this.track.ramps){let r=e.s-s.s;r-=Math.round(r),r*=this.track.length,r>=0&&r<=s.len&&Math.abs(e.lat-(s.lat||0))<=s.w/2&&(n+=s.h*r/s.len,t.onRamp=s)}return n}_move(t,e,n){let s=t.in,r=this.track,a=s.d&&!t.pd;a&&(t.pressT=this.clock);let o=!s.d&&t.pd;if(t.pd=s.d,t.boostT=Math.max(0,t.boostT-e),t.safeT=Math.max(0,t.safeT-e),t.shield=Math.max(0,t.shield-e),t.frevo>0&&(t.frevo-=e,t.frevo<=0&&(t.frevo=0,this.on("frevoend",t))),t.dark=Math.max(0,t.dark-e),t.landT=Math.max(0,t.landT-e),t.wallT=Math.max(0,t.wallT-e),t.rollT>0&&(t.rollT-=e,t.rollT<=0&&(t.item=this._pick(t),t.uses=t.item==="termica"?3:1,t.ai.use=bi(.8,5),this.on("itemready",t))),s.i!==t.pi&&(t.pi=s.i,n&&t.item&&!t.spinT&&!t.done&&this._use(t)),!n){t.steer=Nu(t.steer,s.s,10,e);return}t.steer=Nu(t.steer,hn(s.s,-1,1),16,e);let c=t.spinT>0;c&&(t.spinT+=e/1.15,t.spinT>=1&&(t.spinT=0));let l=t.boostT>0,h=t.frevo>0,f=t.top*(1-t.slope*.7)*(t.done?.8:1)*(t.mul||1);h&&(f*=1.24),l&&(f*=1.36),t.dark>0&&(f*=.84),t.off&&!l&&!h&&(f*=.62),s.b&&(f=-5),c&&(f=3);let u=c?26:t.v>f?s.b?34:t.off?26:13:l?52:t.acc*(t.v<10?1.5:1)*hn(1.15-t.v/Math.max(1,f)*.6,.4,1.2);if(t.v+=hn(f-t.v,-u*e,u*e),a&&!c&&(t.air?!t.hop&&!t.trick&&(t.trick=!0,t.event="cheer",this.on("trick",t)):(t.vy=4.6,t.air=!0,t.hop=!0,t.event="hop",this.on("hop",t))),s.d&&!t.drift&&!t.air&&!c&&t.v>12&&Math.abs(t.steer)>.22&&(t.drift=Math.sign(t.steer),t.charge=0,t.level=0),t.drift){t.charge+=e*(.72+.55*hn(t.steer*t.drift,-.4,1));let A=t.charge>Hl[2]?3:t.charge>Hl[1]?2:t.charge>Hl[0]?1:0;A>t.level&&this.on("mini",t,A),t.level=A,(!s.d||o||t.v<9)&&(t.level&&t.v>=9&&this._boost(t,v2[t.level]),t.drift=0,t.charge=0,t.level=0)}let p=t.air&&!t.hop?.35:1,m=hn(t.v/9,-.6,1),x=t.drift?t.drift*(t.turn*.98+t.steer*t.drift*.72):t.steer*t.turn*(1.1-.12*hn(t.v/30,0,1.3));c&&(x*=.2),t.h=Xn(t.h-x*p*m*e),t.dir=t.dir+Xn(t.h-t.dir)*(1-Math.exp(-(t.drift?5.2:11)*e)),t.kx*=Math.exp(-5*e),t.kz*=Math.exp(-5*e),t.x+=(Math.sin(t.dir)*t.v+t.kx)*e,t.z+=(Math.cos(t.dir)*t.v+t.kz)*e;let g=t.onRamp,d=r.project(t.x,t.z,t.idx),S=d.hw+Nt-1.1;if(Math.abs(d.lat)>S){let A=Math.sign(d.lat),v=r.at(d.s,A*S);t.x=v.x,t.z=v.z,d.lat=A*S;let E=Math.sin(t.dir-d.heading)*-A,R=E*t.v;if(R>0){R>5&&t.wallT<=0&&(t.wallT=.5,this.on("wall",t,R)),t.v*=1-hn(E*.55,0,.6)*(t.wallT>.45?1:3*e);let N=Math.cos(t.dir-d.heading)>=0?d.heading:d.heading+Math.PI,H=N+A*.06;t.dir=Xn(t.dir+Xn(H-t.dir)*(1-Math.exp(-14*e))),t.h=Xn(t.h+Xn(H-t.h)*(1-Math.exp(-7*e))),R>5&&(t.drift=0,t.charge=0,t.level=0)}}let _=d.s-t.s;_-=Math.round(_),t.prog+=_,t.s=d.s,t.idx=d.i,t.lat=d.lat,t.hw=d.hw,t.th=d.heading,t.curv=d.curv,t.off=!t.air&&Math.abs(d.lat)>d.hw+.3;let y=Math.cos(t.h-d.heading);t.slope=d.slope*y;let b=this._groundAt(t,d),M=Math.cos(t.dir-d.heading);if(t.air||(g&&!t.onRamp&&M>.4&&t.v>9?(t.air=!0,t.hop=!1,t.trick=!1,t.vy=hn(t.v*g.h/g.len*.9+3.5,5,13),this.on("jump",t)):(t.y=b,t.vy=0)),t.air&&(t.vy-=_2*e,t.y+=t.vy*e,t.y<=b)){let A=t.vy<-7;t.y=b,t.air=!1,t.hop||(t.landT=.3,t.event="land",this.on("land",t,A),t.trick&&this._boost(t,.9)),t.vy=0,t.hop=!1,t.trick=!1}if(t.ground=b,t.pitch=t.onRamp?Math.atan(t.onRamp.h/t.onRamp.len)+d.slope:d.slope,!t.air)for(let A of r.boosts){let v=d.s-A.s;v-=Math.round(v),v*=r.length,v>=-.5&&v<=A.len&&Math.abs(d.lat-(A.lat||0))<=A.w/2+.5&&t.boostT<.6&&this._boost(t,1.05)}t.wrongT=y<-.35&&t.v>4?t.wrongT+e:0;let w=hn(Math.floor(t.prog)+1,1,this.laps);w>t.lap&&(t.lap=w,this.on(w===this.laps?"finallap":"lap",t,w)),!t.done&&t.prog>=this.laps&&(t.done=!0,t.time=this.time,this.finishers++,t.finish=this.finishers,t.place=t.finish,t.item=null,t.rollT=0,t.event=t.finish<=3?"cheer":"sad",this.on("finish",t,t.finish))}_pick(t){let e=this.racers.length>1?(t.place-1)/(this.racers.length-1):0,n=0,s=[];for(let a in Fu){let o=Fu[a],c=t.place===1?o[0]:e<.5?o[0]+(o[1]-o[0])*e*2:o[1]+(o[2]-o[1])*(e-.5)*2;s.push([a,c]),n+=c}let r=Math.random()*n;for(let[a,o]of s)if((r-=o)<=0)return a;return"cafe"}_use(t){let e=t.item;--t.uses<=0&&(t.item=null),t.event="throw",t.ai.use=bi(.8,4);let n={x:Math.sin(t.h),z:Math.cos(t.h)};if(e==="cafe"||e==="termica")this._boost(t,1.35);else if(e==="chinelo"){let s=null;for(let r of this.racers)!r.done&&r.place<t.place&&(!s||r.place>s.place)&&(s=r);this._add("chinelo",t,t.x+n.x*2,t.z+n.z*2,{target:s,h:t.h,v:Math.max(40,t.v+12),life:9})}else if(e==="coco")this._add("coco",t,t.x+n.x*2.4,t.z+n.z*2.4,{h:t.h,v:Math.max(38,t.v+14),life:8,n:5});else if(e==="jaca")this._add("jaca",t,t.x-n.x*2.6,t.z-n.z*2.6,{h:t.h,v:0,life:60,arm:.5});else if(e==="guarda")t.shield=12;else if(e==="frevo")t.frevo=7,t.dark=0;else if(e==="pamonha")for(let s of this.racers)s!==t&&!s.done&&Math.hypot(s.x-t.x,s.z-t.z)<22&&this._spin(s)&&this.on("scored",t,s);else if(e==="apagao")for(let s of this.racers)s!==t&&!s.done&&s.place<t.place&&s.frevo<=0&&(s.shield>0?(s.shield=0,this.on("shieldbreak",s)):(s.dark=5,s.item&&(s.item=null)));this.on("use",t,e)}_add(t,e,n,s,r){let a=this.track.project(n,s,e.idx),o=a.hw+Nt-.8;if(Math.abs(a.lat)>o){let c=this.track.at(a.s,Math.sign(a.lat)*o);n=c.x,s=c.z}this.ents.push({id:this.nextId++,type:t,owner:e,x:n,z:s,y:a.y,idx:a.i,s:a.s,age:0,dead:!1,...r})}_entities(t){let e=this.track;for(let n of this.ents){if(n.age+=t,n.life-=t,n.life<=0){n.dead=!0,this.on("fizzle",null,n);continue}if(n.type==="chinelo"){let s,r=n.target;if(r&&!r.done&&Math.hypot(r.x-n.x,r.z-n.z)<26)s=Math.atan2(r.x-n.x,r.z-n.z);else{let a=e.at(n.s+12/e.length);s=Math.atan2(a.x-n.x,a.z-n.z)}n.h=Xn(n.h+hn(Xn(s-n.h),-5*t,5*t))}if(n.v){n.x+=Math.sin(n.h)*n.v*t,n.z+=Math.cos(n.h)*n.v*t;let s=e.project(n.x,n.z,n.idx),r=s.hw+Nt-.7;if(n.idx=s.i,n.s=s.s,n.y=s.y,Math.abs(s.lat)>r){let a=Math.sign(s.lat),o=e.at(s.s,a*r);n.x=o.x,n.z=o.z,n.type==="coco"&&Math.sin(n.h-s.heading)*-a>0&&(n.h=Xn(2*s.heading-n.h),this.on("bounce",null,n),--n.n<=0&&(n.dead=!0,this.on("smash",null,n)))}}if(!n.dead){for(let s of this.racers)if(!(s.done||s===n.owner&&n.age<(n.arm||.6)||s.y-n.y>1.8)&&Math.hypot(s.x-n.x,s.z-n.z)<kl+(n.type==="jaca"?.7:.6)){n.dead=!0,this.on("smash",s,n),this._spin(s)&&n.owner!==s&&this.on("scored",n.owner,s);break}if(!n.dead&&n.v){for(let s of this.ents)if(s!==n&&!s.dead&&Math.hypot(s.x-n.x,s.z-n.z)<1.4){n.dead=s.dead=!0,this.on("smash",null,n),this.on("smash",null,s);break}}}}this.ents.some(n=>n.dead)&&(this.ents=this.ents.filter(n=>!n.dead))}_boxes(t){for(let e of this.boxes){if(!e.on){e.t-=t,e.t<=0&&(e.on=!0);continue}for(let n of this.racers)if(!n.done&&Math.abs(n.x-e.x)<1.9&&Math.abs(n.z-e.z)<1.9&&Math.abs(n.y-e.y)<3){e.on=!1,e.t=3.5,this.on("box",n,e),!n.item&&n.rollT<=0&&(n.rollT=1.5);break}}}_bump(){let t=this.racers;for(let e=0;e<t.length;e++)for(let n=e+1;n<t.length;n++){let s=t[e],r=t[n],a=r.x-s.x,o=r.z-s.z,c=Math.hypot(a,o);if(c>=2*kl||Math.abs(s.y-r.y)>1.6)continue;let l=c>.01?a/c:1,h=c>.01?o/c:0,f=s.mass+r.mass,u=2*kl-c;if(s.x-=l*u*r.mass/f,s.z-=h*u*r.mass/f,r.x+=l*u*s.mass/f,r.z+=h*u*s.mass/f,s.frevo>0&&r.frevo<=0){this._spin(r)&&this.on("scored",s,r);continue}if(r.frevo>0&&s.frevo<=0){this._spin(s)&&this.on("scored",r,s);continue}let p=(Math.sin(s.dir)*s.v+s.kx-Math.sin(r.dir)*r.v-r.kx)*l+(Math.cos(s.dir)*s.v+s.kz-Math.cos(r.dir)*r.v-r.kz)*h;if(p>0){let m=p*.9+1.5;s.kx-=l*m*r.mass/f,s.kz-=h*m*r.mass/f,r.kx+=l*m*s.mass/f,r.kz+=h*m*s.mass/f,p>1.5&&this.on("bump",s,r)}}}_places(){let t=this.racers.slice().sort((e,n)=>e.done&&n.done?e.finish-n.finish:e.done?-1:n.done?1:n.prog-e.prog);t.forEach((e,n)=>{e.place=n+1}),this.order=t}_ai(t,e){let n=t.ai,s=this.track,r=t.in;if(this.phase!=="race"){r.s=0,r.d=0;return}if(n.t-=e,n.t<=0&&(n.t=bi(1.2,3.2),n.lat=bi(-.55,.55)*t.hw,n.wob=bi(-.12,.12)*(1-this.skill),!t.item&&t.rollT<=0))for(let m of s.boxes){let x=m-t.s;x-=Math.floor(x),x*s.length<60&&(n.lat=(Math.floor(bi(0,5))-2)*t.hw*.4)}let a=9+Math.max(0,t.v)*.42,o=s.at(t.s+a/s.length),c=hn(n.lat+hn(o.curv*90,-1,1)*t.hw*.4,-t.hw*.75,t.hw*.75);for(let m of this.ents)if(m.type==="jaca"){let x=m.s-t.s;if(x-=Math.round(x),x*=s.length,x>0&&x<24){let g=s.project(m.x,m.z,m.idx).lat;Math.abs(g-t.lat)<2.4&&(c=g+(t.lat>=g?3.4:-3.4))}}let l=s.at(t.s+a/s.length,c),h=Math.atan2(l.x-t.x,l.z-t.z),f=Xn(t.h-h);r.s=hn(f*2.6+(n.wob||0),-1,1),r.b=0,t.drift?(n.drift-=e,r.d=n.drift>0&&f*t.drift>-.22?1:0):(r.d=Math.abs(o.curv)>.022&&Math.abs(f)>.2&&t.v>18&&!t.off&&Math.random()<e*(3+this.skill*4)||r.d&&t.hop?1:0,r.d&&(n.drift=bi(.9,2.3)));let u=null;for(let m of this.racers)m.pid&&!m.done&&(!u||m.prog>u.prog)&&(u=m);let p=u?(t.prog-u.prog)*s.length:0;if(t.mul=t.pid?.95:hn(.93+this.skill*.07+n.sk-hn(p,-120,120)*9e-4,.82,1.08),t.item&&!t.done&&(n.use-=e,n.use<=0)){let m=t.item,x=!0;m==="coco"?x=this.racers.some(g=>{if(g===t)return!1;let d=g.x-t.x,S=g.z-t.z;return Math.hypot(d,S)<45&&Math.abs(Xn(Math.atan2(d,S)-t.h))<.12}):m==="pamonha"?x=this.racers.some(g=>g!==t&&Math.hypot(g.x-t.x,g.z-t.z)<18):m==="cafe"||m==="termica"?x=Math.abs(t.curv)<.02&&!t.boostT:(m==="chinelo"||m==="apagao")&&(x=t.place>1),(x||n.use<-7)&&r.i++}}};var oe=(i,t)=>i+Math.random()*(t-i);function y2(){let i=document.createElement("canvas");i.width=512,i.height=256;let t=i.getContext("2d"),e=(r,a)=>{t.save(),t.translate(r%4*128+64,(r>>2)*128+64),t.fillStyle=t.strokeStyle="#fff",a(),t.restore()},n=(r,a)=>{let o=t.createRadialGradient(0,0,0,0,0,r);a.forEach(([c,l])=>o.addColorStop(c,`rgba(255,255,255,${l})`)),t.fillStyle=o,t.beginPath(),t.arc(0,0,r,0,7),t.fill()};e(0,()=>{for(let[r,a,o]of[[0,0,34],[-20,10,24],[20,8,26],[4,-20,26],[-12,-14,22]])t.save(),t.translate(r,a),n(o,[[0,.75],[.65,.6],[1,0]]),t.restore()}),e(1,()=>{t.scale(.32,1),n(58,[[0,1],[.35,.95],[1,0]])}),e(2,()=>{t.lineJoin="round",t.lineWidth=10,t.beginPath();for(let r=0;r<10;r++){let a=r%2?22:48,o=r*Math.PI/5-Math.PI/2;t.lineTo(Math.cos(o)*a,Math.sin(o)*a)}t.closePath(),t.fill(),t.stroke()}),e(3,()=>{t.lineWidth=9,t.beginPath(),t.arc(0,0,46,0,7),t.stroke()}),e(4,()=>{t.rotate(.4),t.fillRect(-34,-20,68,40)}),e(5,()=>{t.beginPath(),t.moveTo(0,-52),t.quadraticCurveTo(38,0,0,52),t.quadraticCurveTo(-38,0,0,-52),t.fill()}),e(6,()=>{t.beginPath(),t.moveTo(0,-50),t.quadraticCurveTo(30,10,0,40),t.quadraticCurveTo(-30,10,0,-50),t.fill()}),e(7,()=>n(60,[[0,1],[.18,.7],[.5,.18],[1,0]]));let s=new Mn(i);return s.flipY=!1,s}var M2=`attribute vec4 aCol; attribute vec3 aDat; uniform float uH; varying vec4 vC; varying float vT; varying float vR;
#include <fog_pars_vertex>
void main(){ vC=aCol; vT=aDat.y; vR=aDat.z; vec4 mvPosition=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*mvPosition;
 gl_PointSize=min(aDat.x*uH*projectionMatrix[1][1]*.5/max(.4,-mvPosition.z),uH*.6);
 vC.a*=smoothstep(.5,2.5,-mvPosition.z);
 #include <fog_vertex>
}`,b2=`uniform sampler2D map; varying vec4 vC; varying float vT; varying float vR;
void main(){ vec2 p=gl_PointCoord-.5; float c=cos(vR),s=sin(vR); p=vec2(c*p.x-s*p.y,s*p.x+c*p.y)+.5; if(p.x<0.||p.y<0.||p.x>1.||p.y>1.)discard;
 float t=floor(vT+.5); vec2 uv=(vec2(mod(t,4.),floor(t/4.))+p*.98+.01)*vec2(.25,.5); float a=texture2D(map,uv).a*vC.a; if(a<.01)discard; gl_FragColor=vec4(vC.rgb,a);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`,Po=class{constructor(t,e,n){this.max=t,this.i=0,this.live=0;let s=this.geo=new Qt;this.pos=new Float32Array(t*3).fill(-9999),this.col=new Float32Array(t*4),this.dat=new Float32Array(t*3),this.vel=new Float32Array(t*3),this.p=new Float32Array(t*8);let r=(a,o,c)=>{let l=new xe(o,c);l.setUsage(yu),s.setAttribute(a,l)};r("position",this.pos,3),r("aCol",this.col,4),r("aDat",this.dat,3),this.mat=new ye({vertexShader:M2,fragmentShader:b2,uniforms:{map:{value:n},uH:{value:720}},transparent:!0,depthWrite:!1,blending:e?Hn:Di}),this.obj=new vi(s,this.mat),this.obj.frustumCulled=!1,this.obj.renderOrder=e?12:11}emit(t,e,n,s,r,a,o,c,l,h,f,{grav:u=0,drag:p=0,spin:m=0,a:x=1}={}){let g=this.i=(this.i+1)%this.max,d=g*3,S=g*8,_=g*4;this.pos[d]=t,this.pos[d+1]=e,this.pos[d+2]=n,this.vel[d]=s,this.vel[d+1]=r,this.vel[d+2]=a,this.col[_]=o.r,this.col[_+1]=o.g,this.col[_+2]=o.b,this.col[_+3]=x,this.dat[d]=l,this.dat[d+1]=f,this.dat[d+2]=Math.random()*6.28,this.p.set([c,c,l,h,u,p,m,x],S)}update(t){let{p:e,pos:n,vel:s,col:r,dat:a}=this;for(let o=0;o<this.max;o++){let c=o*8;if(e[c]<=0)continue;let l=o*3;if(e[c]-=t,e[c]<=0){n[l+1]=-9999,r[o*4+3]=0;continue}let h=1-e[c]/e[c+1],f=Math.exp(-e[c+5]*t);s[l]*=f,s[l+1]=s[l+1]*f-e[c+4]*t,s[l+2]*=f,n[l]+=s[l]*t,n[l+1]+=s[l+1]*t,n[l+2]+=s[l+2]*t,a[l]=e[c+2]+(e[c+3]-e[c+2])*Math.sqrt(h),a[l+2]+=e[c+6]*t,r[o*4+3]=e[c+7]*(h<.1?h*10:1-(h-.1)/.9)}for(let o in this.geo.attributes)this.geo.attributes[o].needsUpdate=!0}},Ve=i=>new Lt(i),Ou=[Ve("#ffffff"),Ve("#19e0d2"),Ve("#ffcf26"),Ve("#ff4fb0")],Ao=["#ff3d4f","#ffd02e","#2f9bff","#3ddc6b","#ff7fd0"].map(Ve),zu=Ve("#d9c7a6"),S2=Ve("#ffffff"),Ro=[Ve("#fff2a8"),Ve("#ffb02e"),Ve("#ff5a1f")],Bu=Ve("#e8eef5"),Co=Ve("#ffe14a"),Io=class{constructor(t,e,n){this.q=n,this.scene=t,this.group=new ln,t.add(this.group);let s=y2();this.map=s,this.k=[.45,.8,1][n],this.soft=new Po([350,700,1100][n],!1,s),this.glow=new Po([350,700,1100][n],!0,s),this.group.add(this.soft.obj,this.glow.obj);let r=document.createElement("canvas");r.width=r.height=64;let a=r.getContext("2d"),o=a.createRadialGradient(32,32,4,32,32,32);o.addColorStop(0,"rgba(0,0,0,.62)"),o.addColorStop(.55,"rgba(0,0,0,.42)"),o.addColorStop(1,"rgba(0,0,0,0)"),a.fillStyle=o,a.fillRect(0,0,64,64),this.sh=new Qs(new un(1,1).rotateX(-Math.PI/2),new Ze({map:new Mn(r),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}),e),this.sh.frustumCulled=!1,this.sh.renderOrder=3,this.group.add(this.sh),this.SK=[120,260,420][n],this.si=0,this.sp=new Float32Array(this.SK*12).fill(-9999),this.sc=new Float32Array(this.SK*16);let c=this.sg=new Qt;c.setAttribute("position",new xe(this.sp,3)),c.setAttribute("color",new xe(this.sc,4));let l=[];for(let h=0;h<this.SK;h++)l.push(h*4,h*4+2,h*4+1,h*4+1,h*4+2,h*4+3);c.setIndex(l),this.skid=new ae(c,new Ze({vertexColors:!0,transparent:!0,depthWrite:!1,side:ge,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3})),this.skid.frustumCulled=!1,this.skid.renderOrder=2,this.group.add(this.skid),this.last=new Map,this.rings=[];for(let h=0;h<6;h++){let f=new ae(new uo(.86,1,40).rotateX(-Math.PI/2),new Ze({transparent:!0,depthWrite:!1,side:ge,blending:Hn}));f.visible=!1,f.userData={t:1,r:1,d:1},this.rings.push(f),this.group.add(f)}this.M=new le,this.Q=new Be,this.E=new yn(0,0,0,"YXZ"),this.P=new G,this.S=new G}ring(t,e,n,s,r,a=.6){let o=this.rings.find(c=>!c.visible)||this.rings[0];o.visible=!0,o.position.set(t,e+.3,n),o.material.color.set(r),Object.assign(o.userData,{t:0,r:s,d:a})}n(t){return Math.max(1,Math.round(t*this.k))}burst(t,e,n,s,r,{v:a=7,up:o=5,type:c=1,life:l=.6,size:h=.5,grav:f=14,add:u=!0,to:p=.05,spin:m=0,drag:x=1.5}={}){let g=u?this.glow:this.soft;for(let d=this.n(s);d--;){let S=oe(0,6.28),_=oe(.3,1)*a;g.emit(t,e,n,Math.cos(S)*_,oe(.2,1)*o,Math.sin(S)*_,Array.isArray(r)?r[Math.random()*r.length|0]:r,l*oe(.6,1.2),h*oe(.7,1.3),p,c,{grav:f,spin:m*oe(-1,1),drag:x})}}puff(t,e,n,s,r=Bu,a=1.2,o=3){for(let c=this.n(s);c--;){let l=oe(0,6.28);this.soft.emit(t,e+.2,n,Math.cos(l)*o*oe(.4,1),oe(.5,2),Math.sin(l)*o*oe(.4,1),r,oe(.4,.8),a*.4,a*1.8,0,{drag:3,spin:oe(-2,2),a:.6})}}event(t,e,n){if(t==="hit")this.burst(e.x,e.y+1,e.z,14,Co,{type:2,size:.75,to:.2,v:6,up:8,add:!1,life:.9,spin:6}),this.puff(e.x,e.y,e.z,8),this.ring(e.x,e.y,e.z,4,"#ffe14a",.4);else if(t==="mini")this.burst(e.x-Math.sin(e.h),e.y+.3,e.z-Math.cos(e.h),12,Ou[n],{v:5,up:5,size:.5});else if(t==="boost")this.burst(e.x-Math.sin(e.h)*1.2,e.y+.5,e.z-Math.cos(e.h)*1.2,12,Ro,{v:6,up:3,type:7,size:1}),this.ring(e.x,e.y,e.z,3,"#ffb02e",.35);else if(t==="box")this.burst(n.x,n.y,n.z,18,Ao,{type:4,v:6,up:8,size:.42,to:.3,add:!1,life:1,spin:9}),this.burst(n.x,n.y,n.z,3,S2,{type:7,v:1,size:3,life:.3,grav:0});else if(t==="land")this.puff(e.x,e.y,e.z,n?12:5,zu,1.3,4);else if(t==="wall")this.burst(e.x,e.y+.5,e.z,10,Ro,{v:7,up:5,size:.45});else if(t==="bump")this.burst((e.x+n.x)/2,e.y+.8,(e.z+n.z)/2,6,Co,{type:2,v:4,up:4,size:.5,add:!1,life:.45});else if(t==="smash"){let s=n.type==="jaca",r=n.type==="coco";this.burst(n.x,n.y+.6,n.z,14,s?[Ve("#ffd84a"),Ve("#8fae3a")]:r?[Ve("#7a4a25"),Ve("#fff8ea")]:[Ve("#35b6ff"),Ve("#ffffff")],{type:s?6:4,add:!1,v:6,up:7,size:.5,to:.2,spin:8,life:.8}),this.puff(n.x,n.y,n.z,4)}else if(t==="use")if(n==="pamonha")for(let s=0;s<3;s++)this.ring(e.x,e.y+s*.5,e.z,22-s*5,["#ffe14a","#ffb02e","#fff"][s],.7+s*.12);else n==="apagao"?this.ring(e.x,e.y,e.z,30,"#7d6bff",.8):n==="frevo"?this.burst(e.x,e.y+1,e.z,30,Ao,{type:4,add:!1,v:9,up:10,size:.5,to:.3,life:1.3,spin:9}):n==="guarda"&&this.ring(e.x,e.y,e.z,3,"#7fe8ff",.5);else if(t==="shieldbreak")this.burst(e.x,e.y+1,e.z,16,Ve("#9ff0ff"),{type:4,v:7,up:6,size:.4,spin:8});else if(t==="finish")for(let s=0;s<3;s++)this.burst(e.x+oe(-3,3),e.y+3,e.z+oe(-3,3),26,Ao,{type:4,add:!1,v:8,up:11,size:.5,to:.35,grav:9,life:2,spin:8});else t==="trick"&&this.burst(e.x,e.y+1,e.z,10,Co,{type:2,v:4,up:4,size:.55,grav:0})}racers(t,e,n){t.forEach((s,r)=>{let a=Math.sin(s.h),o=Math.cos(s.h),c=Math.max(0,s.y-s.ground),l=Math.max(.35,1-c*.14);this.E.set(-Math.atan(s.pitch||0)*Math.cos(s.h-(s.th||s.h)),s.h,0),this.Q.setFromEuler(this.E),this.P.set(s.x,s.ground+.06,s.z),this.S.set(2.5*l,1,3.3*l),this.M.compose(this.P,this.Q,this.S),this.sh.setMatrixAt(r,this.M);let h=s.x-a*.95,f=s.z-o*.95,u=m=>Math.random()<m*e*this.k,p=[[h+o*.75,f-a*.75],[h-o*.75,f+a*.75]];if(s.drift&&!s.air){let m=Ou[s.level];for(let[x,g]of p)u(60)&&this.glow.emit(x,s.y+.12,g,oe(-3,3)-a*4,oe(2,6),oe(-3,3)-o*4,s.level?m:Ro[0],oe(.2,.45),s.level?.55:.3,.05,1,{grav:14}),s.level&&u(30)&&this.glow.emit(x,s.y+.2,g,0,.5,0,m,.16,1.5,.8,7),u(16)&&this.soft.emit(x,s.y+.2,g,oe(-1,1),oe(.6,1.6),oe(-1,1),Bu,.6,.5,1.9,0,{a:.4,drag:2});this._skid(s,p,.42)}else this.last.delete(s);if(s.boostT>0&&u(80)){let m=p[Math.random()*2|0];this.glow.emit(m[0],s.y+.4,m[1],-a*6+oe(-1,1),oe(0,1.5),-o*6+oe(-1,1),Ro[Math.random()*3|0],oe(.18,.4),1.3,.1,7)}s.off&&Math.abs(s.v)>5&&u(34)&&this.soft.emit(h,s.y+.2,f,oe(-2,2),oe(1,3),oe(-2,2),n||zu,.7,.6,2.2,0,{a:.55,drag:2}),s.frevo>0&&u(50)&&this.glow.emit(s.x+oe(-1,1),s.y+oe(.3,2.2),s.z+oe(-1,1),0,1,0,Ao[Math.random()*5|0],.6,.7,.1,2,{spin:4}),s.spinT>0&&u(20)&&this.glow.emit(s.x+oe(-1,1),s.y+2.2,s.z+oe(-1,1),0,.8,0,Co,.5,.5,.1,2,{spin:6})}),this.sh.instanceMatrix.needsUpdate=!0}_skid(t,e,n){let s=this.last.get(t);if(s&&Math.hypot(s[0][0]-e[0][0],s[0][1]-e[0][1])<.9)return;if(s&&Math.hypot(s[0][0]-e[0][0],s[0][1]-e[0][1])<4)for(let a=0;a<2;a++){let[o,c]=s[a],[l,h]=e[a],f=Math.hypot(l-o,h-c)||1,u=-(h-c)/f*.13,p=(l-o)/f*.13,m=this.si=(this.si+1)%this.SK;this.sp.set([o+u,s.y,c+p,o-u,s.y,c-p,l+u,t.y+.05,h+p,l-u,t.y+.05,h-p],m*12);for(let x=0;x<4;x++)this.sc.set([.05,.045,.06,n],m*16+x*4);this.skDirty=!0}let r=e.map(a=>a.slice());r.y=t.y+.05,this.last.set(t,r)}update(t){this.soft.update(t),this.glow.update(t),this.skDirty&&(this.skDirty=!1,this.sg.attributes.position.needsUpdate=!0,this.sg.attributes.color.needsUpdate=!0);for(let e of this.rings)if(e.visible){let n=e.userData;if(n.t+=t/n.d,n.t>=1){e.visible=!1;continue}let s=1-(1-n.t)**3;e.scale.setScalar(.5+n.r*s),e.material.opacity=(1-n.t)*.9}}setHeight(t){this.soft.mat.uniforms.uH.value=t,this.glow.mat.uniforms.uH.value=t}dispose(){this.scene.remove(this.group),this.group.traverse(t=>{t.geometry&&t.geometry.dispose(),t.material&&(t.material.map&&t.material.map.dispose(),t.material.dispose())}),this.map.dispose()}},Lo=class{constructor(t){this.r=t,this.scene=new Zs,this.cam=new $s(-1,1,1,-1,0,1),this.quad=new ae(new un(2,2)),this.quad.frustumCulled=!1,this.scene.add(this.quad);let e={type:zi,depthBuffer:!1};this.main=new vn(4,4,{type:zi,samples:4}),this.a=new vn(4,4,e),this.b=new vn(4,4,e);let n="varying vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,0.,1.); }",s=(r,a)=>new ye({vertexShader:n,fragmentShader:r,uniforms:a,depthTest:!1,depthWrite:!1});this.bright=s("uniform sampler2D t; varying vec2 v; void main(){ vec3 c=min(texture2D(t,v).rgb,vec3(6.)); float l=max(c.r,max(c.g,c.b)); gl_FragColor=vec4(c*smoothstep(.95,1.7,l),1.); }",{t:{value:null}}),this.bright.toneMapped=!1,this.blur=s("uniform sampler2D t; uniform vec2 d; varying vec2 v; void main(){ vec3 c=texture2D(t,v).rgb*.227; c+=(texture2D(t,v+d*1.385).rgb+texture2D(t,v-d*1.385).rgb)*.316; c+=(texture2D(t,v+d*3.231).rgb+texture2D(t,v-d*3.231).rgb)*.07; gl_FragColor=vec4(c,1.); }",{t:{value:null},d:{value:new dt}}),this.blur.toneMapped=!1,this.comp=s(`uniform sampler2D t; uniform sampler2D b; varying vec2 v; void main(){ vec3 c=texture2D(t,v).rgb+texture2D(b,v).rgb*.55; gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`,{t:{value:null},b:{value:null}})}size(t,e){this.main.setSize(t,e),this.w=Math.max(2,t>>2),this.h=Math.max(2,e>>2),this.a.setSize(this.w,this.h),this.b.setSize(this.w,this.h)}_pass(t,e){this.quad.material=t,this.r.setRenderTarget(e),this.r.render(this.scene,this.cam)}finish(){let t=this.r;this.bright.uniforms.t.value=this.main.texture,this._pass(this.bright,this.a);for(let e of[1,2.2])this.blur.uniforms.t.value=this.a.texture,this.blur.uniforms.d.value.set(e/this.w,0),this._pass(this.blur,this.b),this.blur.uniforms.t.value=this.b.texture,this.blur.uniforms.d.value.set(0,e/this.h),this._pass(this.blur,this.a);this.comp.uniforms.t.value=this.main.texture,this.comp.uniforms.b.value=this.a.texture,this._pass(this.comp,null)}};function Hu(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,c=new Qt,l=0;for(let h=0;h<i.length;++h){let f=i[h],u=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in f.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(f.attributes[p]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in f.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[p]===void 0&&(a[p]=[]),a[p].push(f.morphAttributes[p])}if(t){let p;if(e)p=f.index.count;else if(f.attributes.position!==void 0)p=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,p,h),l+=p}}if(e){let h=0,f=[];for(let u=0;u<i.length;++u){let p=i[u].index;for(let m=0;m<p.count;++m)f.push(p.getX(m)+h);h+=i[u].attributes.position.count}c.setIndex(f)}for(let h in r){let f=ku(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,f)}for(let h in a){let f=a[h][0].length;if(f===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let u=0;u<f;++u){let p=[];for(let x=0;x<a[h].length;++x)p.push(a[h][x][u]);let m=ku(p);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(m)}}return c}function ku(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. InterleavedBufferAttributes are not supported."),null;if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.array.length}let a=new t(r),o=0;for(let l=0;l<i.length;++l)a.set(i[l].array,o),o+=i[l].array.length;let c=new xe(a,e,n);return s!==void 0&&(c.gpuType=s),c}var Br=new G;function Dn(i,t,e,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),c=Math.PI/4;Br.copy(t),Br[n]=0,Br.normalize();let l=.5*a/(a+o),h=1-Br.angleTo(i)/c;return Math.sign(Br[e])===1?h*l:o/(a+o)+l+l*(1-h)}var Do=class extends Vn{constructor(t=1,e=1,n=1,s=2,r=.1){if(s=s*2+1,r=Math.min(t/2,e/2,n/2,r),super(1,1,1,s,s,s),s===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let o=new G,c=new G,l=new G(t,e,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,f=this.attributes.normal.array,u=this.attributes.uv.array,p=h.length/6,m=new G,x=.5/s;for(let g=0,d=0;g<h.length;g+=3,d+=2)switch(o.fromArray(h,g),c.copy(o),c.x-=Math.sign(c.x)*x,c.y-=Math.sign(c.y)*x,c.z-=Math.sign(c.z)*x,c.normalize(),h[g+0]=l.x*Math.sign(o.x)+c.x*r,h[g+1]=l.y*Math.sign(o.y)+c.y*r,h[g+2]=l.z*Math.sign(o.z)+c.z*r,f[g+0]=c.x,f[g+1]=c.y,f[g+2]=c.z,Math.floor(g/p)){case 0:m.set(1,0,0),u[d+0]=Dn(m,c,"z","y",r,n),u[d+1]=1-Dn(m,c,"y","z",r,e);break;case 1:m.set(-1,0,0),u[d+0]=1-Dn(m,c,"z","y",r,n),u[d+1]=1-Dn(m,c,"y","z",r,e);break;case 2:m.set(0,1,0),u[d+0]=1-Dn(m,c,"x","z",r,t),u[d+1]=Dn(m,c,"z","x",r,n);break;case 3:m.set(0,-1,0),u[d+0]=1-Dn(m,c,"x","z",r,t),u[d+1]=1-Dn(m,c,"z","x",r,n);break;case 4:m.set(0,0,1),u[d+0]=1-Dn(m,c,"x","y",r,t),u[d+1]=1-Dn(m,c,"y","x",r,e);break;case 5:m.set(0,0,-1),u[d+0]=Dn(m,c,"x","y",r,t),u[d+1]=1-Dn(m,c,"y","x",r,e);break}}};var Gu={},Vu=i=>Gu[i]||(Gu[i]=new Lt(i)),ps=i=>new G(i[0],i[1],i[2]),w2=new G(0,1,0),Wu=new G(0,0,1),bn=class{constructor(t=2){this.q=t,this.list=[],this.k=[.38,.52,.66][t]}n(t,e=4){return Math.max(e,Math.round(t*this.k))}add(t,e,n={}){let s=t.attributes.position.count,r=t.attributes.position,a=new Float32Array(s*3),o=new Float32Array(s).fill(n.g===void 0?.35:n.g),c=typeof e=="function"?e:null,l=c?null:Vu(e);for(let p=0;p<s;p++){let m=c?Vu(c(r.getX(p),r.getY(p),r.getZ(p))):l;a[p*3]=m.r,a[p*3+1]=m.g,a[p*3+2]=m.b}let h=n.s===void 0?[1,1,1]:typeof n.s=="number"?[n.s,n.s,n.s]:n.s,f=n.q||new Be().setFromEuler(new yn(...n.r||[0,0,0]));t.applyMatrix4(new le().compose(ps(n.p||[0,0,0]),f,ps(h)));let u=new Qt;return u.setAttribute("position",t.attributes.position),u.setAttribute("normal",t.attributes.normal),u.setAttribute("color",new xe(a,3)),u.setAttribute("gloss",new xe(o,1)),t.index?u.setIndex(Array.from(t.index.array)):u.setIndex(Array.from({length:s},(p,m)=>m)),this.list.push(u),this}sph(t,e,n,s={}){let r=typeof n=="number"?[n,n,n]:n,a=Math.max(...r),o=s.seg||(a>.28?[28,19]:a>.15?[18,12]:a>.06?[11,7]:[8,5]);return this.add(new Mi(1,this.n(o[0],5),this.n(o[1],4),s.ph||0,s.pl||Math.PI*2,s.th||0,s.tl||Math.PI),t,{...s,p:e,s:r})}box(t,e,n,s={}){let r=Math.min(s.rad===void 0?.03:s.rad,Math.min(...n)*.49),a=r<.021||this.q===0&&r<.1||this.q===1&&r<.035?new Vn(...n):new Do(n[0],n[1],n[2],Math.min(this.q||1,s.rs||1),r);return this.add(a,t,{...s,p:e})}cyl(t,e,n,s,r,a={}){return this.add(new yi(n,s,r,this.n(a.seg||(Math.max(n,s)>.15?18:9),5),1,!!a.open),t,{...a,p:e})}tor(t,e,n,s,r={}){return this.add(new po(n,s,this.n(r.sr||6,3),this.n(r.seg||18,7),r.arc||Math.PI*2),t,{...r,p:e})}limb(t,e,n,s,r,a={}){let o=ps(e),c=ps(n),l=c.clone().sub(o),h=l.length(),f=new Be().setFromUnitVectors(w2,l.normalize()),u=[],p=this.n(3,2);for(let m=0;m<=p;m++){let x=-Math.PI/2+m/p*Math.PI/2;u.push(new dt(Math.max(1e-4,Math.cos(x)*s),Math.sin(x)*s))}for(let m=0;m<=p;m++){let x=m/p*Math.PI/2;u.push(new dt(Math.max(1e-4,Math.cos(x)*r),h+Math.sin(x)*r))}return this.add(new Pr(u,this.n(a.seg||(Math.max(s,r)>.12?14:8),5)),t,{...a,p:e,q:f})}lathe(t,e,n={}){return this.add(new Pr(e.map(s=>new dt(s[0],s[1])),this.n(n.seg||18,6)),t,n)}tube(t,e,n,s={}){let r=new ls(e.map(ps)),a=this.n(s.seg||e.length*4,3),o=this.n(s.rs||6,3),c=new mo(r,a,n,o);if(s.taper){let l=c.attributes.position;for(let h=0;h<=a;h++){let f=r.getPointAt(h/a),u=s.taper(h/a);for(let p=0;p<=o;p++){let m=h*(o+1)+p;l.setXYZ(m,f.x+(l.getX(m)-f.x)*u,f.y+(l.getY(m)-f.y)*u,f.z+(l.getZ(m)-f.z)*u)}}}return this.add(c,t,s)}spot(t,e,n,s,r,a=r,o={}){let c=ps(s).normalize(),l=1/Math.sqrt((c.x/n[0])**2+(c.y/n[1])**2+(c.z/n[2])**2),h=c.clone().multiplyScalar(l),f=new G(h.x/n[0]**2,h.y/n[1]**2,h.z/n[2]**2).normalize(),u=new Be().setFromUnitVectors(Wu,f);return o.roll&&u.multiply(new Be().setFromAxisAngle(Wu,o.roll)),h.add(ps(e)),o.ring?this.tor(t,[h.x,h.y,h.z],r,r*.36,{q:u,seg:7,sr:3,s:[1,a/r,.5],g:o.g,arc:o.arc}):this.sph(t,[h.x,h.y,h.z],[r,a,o.t||.014],{q:u,seg:[8,5],g:o.g})}build(){let t=this.list.length?Hu(this.list):new Qt;return this.list.forEach(e=>e.dispose()),this.list=[],t.attributes.position&&t.computeBoundingSphere(),t}};function Gl(i={}){let t=new go({vertexColors:!0,shininess:48,specular:16777215,...i}),e=t.userData.u={uRim:{value:.32},uT:{value:0},uInv:{value:0},uDark:{value:0},uFlash:{value:0}};return t.onBeforeCompile=n=>{Object.assign(n.uniforms,e),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
attribute float gloss; varying float vGl; varying float vUp;`).replace("#include <project_vertex>",`#include <project_vertex>
vGl=gloss; vUp=normalize(mat3(modelMatrix)*objectNormal).y;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying float vGl; varying float vUp; uniform float uRim,uT,uInv,uDark,uFlash;`).replace("#include <specularmap_fragment>","float specularStrength=vGl;").replace("#include <opaque_fragment>",`float rm=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.);
        outgoingLight*=mix(.80,1.06,vUp*.5+.5);
        outgoingLight+=rm*uRim*(.45+.55*clamp(vUp+.4,0.,1.))*(diffuseColor.rgb*.7+.3);
        vec3 rb=.5+.5*cos(uT*7.+vViewPosition.y*3.+vViewPosition.x*2.+vec3(0.,2.1,4.2));
        outgoingLight=mix(outgoingLight,outgoingLight*.55+rb*(.35+rm),uInv);
        outgoingLight*=1.-uDark*.72; outgoingLight+=uFlash;
        #include <opaque_fragment>`)},t.customProgramCacheKey=()=>"vinyl1",t}var Uo="#c98d52",kr="#b67a42",No="#d9a368",Fo="#8a5a30",Xu="#e9d6a6",E2="#cfd8e2";function Wl(i,t,e){let n=new bn(i),s=[0,0,Math.PI/2];for(let r of[-1,1]){n.cyl("#aeb9c6",[r*t,0,0],.2,.2,.13,{r:s,seg:18,g:1}),n.tor(E2,[r*(t+.05),0,0],.17,.035,{r:[0,Math.PI/2,0],seg:18,sr:5,g:1.4}),n.cyl("#4a5260",[r*(t+.058),0,0],.135,.135,.03,{r:s,seg:14,g:.5});for(let a=0;a<5;a++){let o=a/5*Math.PI*2;n.sph("#f4f8ff",[r*(t+.075),Math.cos(o)*.1,Math.sin(o)*.1],.034,{g:1.6,seg:[5,3]})}n.cyl(e,[r*(t+.08),0,0],.055,.055,.06,{r:s,seg:8,g:.8})}for(let r of[-1,1]){n.cyl("#59616e",[r*(t-.066),0,0],.15,.15,.012,{r:s,seg:14,g:.4});for(let a=0;a<3;a++){let o=a/3*Math.PI*2;n.box("#dfe6ee",[r*(t-.076),Math.cos(o)*.08,Math.sin(o)*.08],[.012,.1,.045],{r:[o,0,0],rad:0,g:1})}}return n.cyl("#79838f",[0,0,0],.035,.035,t*2,{r:s,seg:6,g:.8}),n}function qu(i,t){let e=new bn(i);e.box(Fo,[0,.02,0],[1.12,.12,.2],{rad:.03}),e.cyl("#79838f",[0,.1,0],.05,.06,.1,{g:1}),e.cyl(t,[0,.58,-.27],.035,.035,.62,{r:[0,0,Math.PI/2],g:.5});for(let n of[-1,1])e.tube(Xu,[[n*.47,.06,0],[n*.42,.3,-.08],[n*.3,.58,-.27]],.024,{rs:5,seg:6,g:.05}),e.tor(Xu,[n*.47,.05,0],.075,.025,{r:[0,Math.PI/2,0],seg:8,sr:4,g:.05}),e.sph("#fff3cf",[n*.32,.58,-.27],.055,{g:.4});return e}function ki(i,t=[Uo,No,kr],e=1.02){let n=e/3;for(let s=0;s<3;s++)i.box(t[s],[(s-1)*n,.33+s%2*.008,s===1?.04:0],[n-.018,.075,2.06+(s===1?.12:0)],{rad:.025,g:.15});i.box(Fo,[0,.25,-.72],[1.15,.1,.2]),i.box(Fo,[0,.27,.1],[e,.06,.14]);for(let s of[-1,1])for(let r of[-.72,.1])i.sph("#dfe6ee",[s*n,.378,r],.026,{g:1.2})}function Xl(i,t,e){let n=new bn(i),s=[t*(e.el===void 0?.13:e.el),-.17,.24],r=e.hand||[-t*.02,-.05,.55];if(n.limb(e.up,[0,0,0],s,.1*e.w,.085*e.w,{g:e.g}),n.limb(e.low||e.up,s,r,.08*e.w,.07*e.w,{g:e.g}),e.cuff&&n.tor(e.cuff,[s[0]*.55+r[0]*.45,s[1]*.55+r[1]*.45,s[2]*.55+r[2]*.45],.078*e.w,.03,{r:[0,0,0],seg:10,sr:4}),n.sph(e.paw,r,[.095*e.w,.09*e.w,.1*e.w]),e.fing)for(let a=-1;a<=1;a++)n.sph(e.fing,[r[0]+a*.05,r[1]+.035,r[2]+.065],.035);if(e.feath)for(let a=0;a<3;a++)n.sph(e.feath,[t*(.12-a*.02),-.24+a*.03,.1+a*.13],[.05,.12,.09],{r:[.5,0,t*.3]});return n}function Yu(i,t){let e=a=>{let o=new bn(i);for(let c of[-1,1])a(o,c);return o},n=a=>a*(t.yaw||.25),s="#221c28",r=(a,o,c,l)=>{let h=n(a);return[a*t.x+o*Math.cos(h)+l*Math.sin(h),c,-o*Math.sin(h)+l*Math.cos(h)]};return{open:e((a,o)=>{let c=t.r,l=[0,n(o),0];if(a.sph("#ffffff",[o*t.x,0,0],[c*.86,c*1.12,c*.5],{r:l,seg:[14,10],g:.9}),a.sph(t.iris,r(o,-o*c*.12,-c*.02,c*.3),[c*.56,c*.74,c*.28],{r:l,seg:[12,8],g:.8}),a.sph(s,r(o,-o*c*.12,-c*.02,c*.42),[c*.38,c*.54,c*.2],{r:l,seg:[10,7],g:1}),a.sph("#ffffff",r(o,c*.14,c*.3,c*.56),[c*.17,c*.2,c*.08],{r:l,seg:[7,5],g:.4}),a.sph("#ffffff",r(o,-c*.26,-c*.26,c*.56),[c*.08,c*.09,c*.06],{r:l,seg:[6,4],g:.4}),t.lid&&a.sph(t.lidC,[o*t.x,0,0],[c*.95,c*1.22,c*.72],{r:[t.lidTilt||-.12,n(o),o*(t.lidRoll||0)],th:0,tl:Math.PI*t.lid,seg:[14,6]}),t.lash)for(let h=0;h<3;h++)a.limb(s,r(o,o*c*(.4+h*.22),c*(1-h*.24),c*.3),r(o,o*c*(.75+h*.36),c*(1.45-h*.3),c*.35),.018,.006,{seg:5})}),closed:e((a,o)=>a.tor(s,[o*t.x,t.r*.25,t.r*.34],t.r*.68,.02,{r:[0,n(o),Math.PI],arc:Math.PI,seg:10,sr:4})),happy:e((a,o)=>a.tor(s,[o*t.x,-t.r*.3,t.r*.36],t.r*.72,.027,{r:[0,n(o),0],arc:Math.PI,seg:10,sr:4})),x:e((a,o)=>{for(let c of[-1,1])a.box(s,[o*t.x,0,t.r*.42],[t.r*1.9,.05,.045],{r:[0,n(o),c*.8],rad:.02})})}}var Kt=i=>new bn(i),Vl=(i,t,e,n,s=.1,r=.016)=>i.tor(t,[0,e,n],s,r,{r:[.25,0,Math.PI],arc:Math.PI,seg:10,sr:4}),$u={capi(i){let t="#b9794a",e="#8f5834",n=Kt(i),s=Kt(i),r=Kt(i),a=Kt(i),o=Kt(i);ki(n),n.lathe((l,h)=>h<.1?"#7fd3dc":"#fdfbf6",[[0,0],[.34,0],[.44,.06],[.5,.2],[.54,.4],[.6,.43],[.6,.48],[.52,.49],[.47,.42]],{p:[0,.4,-.12],s:[1,1,1.42],seg:24,g:1}),n.cyl("#a5ecf2",[0,.8,-.12],.49,.49,.02,{s:[1,1,1.42],seg:20,g:1.4});for(let l of[-1,1])for(let h of[-.6,.36])n.sph("#ffc83d",[l*.33,.42,h],[.08,.07,.1],{g:1.2});n.tube("#ffc83d",[[0,.72,.72],[0,1,.72],[0,1.06,.6],[0,.98,.54]],.035,{g:1.4,seg:8});for(let l of[-1,1])n.sph(l<0?"#ff5a5a":"#4aa8ff",[l*.12,.93,.7],.05,{g:1});n.box("#ffd84a",[.5,.93,-.35],[.17,.09,.25],{rad:.03,g:.05}),n.box("#ff9fc6",[-.5,.92,-.3],[.13,.07,.2],{rad:.03,g:.7}),s.sph(t,[0,.24,0],[.38,.42,.34]),s.sph("#d29a68",[0,.2,.13],[.27,.33,.24]);for(let l=-3;l<=3;l++)s.sph("#fffaf0",[Math.sin(l*.42)*.25,.47-Math.cos(l*.42)*.07,.05+Math.cos(l*.42)*.24],.042,{g:1.5});r.sph(t,[0,.27,-.02],[.36,.34,.35]),r.box(t,[0,.2,.27],[.47,.36,.46],{rad:.15,rs:2}),r.box(e,[0,.23,.47],[.4,.25,.13],{rad:.06,rs:2});for(let l of[-1,1])r.sph("#3b2418",[l*.09,.29,.535],[.035,.05,.025]),r.sph("#ff9a86",[l*.25,.2,.2],[.03,.06,.07],{g:.1});Vl(r,"#4a2a1a",.15,.53,.08),r.box("#fff",[0,.07,.49],[.09,.07,.03],{rad:.012}),r.sph((l,h,f)=>Math.sin(Math.atan2(l,f)*8)>0?"#ff7fa8":"#fff4ea",[0,.45,-.08],[.41,.25,.4],{tl:Math.PI*.6,r:[-.22,0,0],seg:[48,8],g:1});for(let l=0;l<14;l++){let h=l/14*Math.PI*2,f=Math.sin(h)*.385,u=Math.cos(h)*.375;r.sph("#ff7fa8",[f,.4+u*.22,-.08+u],[.085,.05,.085],{g:.5})}for(let l=0;l<6;l++){let h=l/6*Math.PI*2;r.sph("#fff",[.24+Math.cos(h)*.065,.5+Math.sin(h)*.065,.245],[.045,.045,.025],{r:[-.2,.5,0],g:.4})}r.sph("#ffc83d",[.245,.5,.265],[.045,.045,.03]);for(let l of[-1,1])a.sph(e,[l*.33,.05,0],[.09,.1,.05],{r:[0,0,-l*.5]}),a.sph("#e0a37c",[l*.335,.05,.03],[.05,.06,.03],{r:[0,0,-l*.5]});return[[.3,.02,.5,.13],[-.28,.04,.48,.15],[0,.02,.6,.12],[.42,.03,.1,.14],[-.42,.02,.15,.13],[.4,.05,-.35,.17],[-.4,.05,-.4,.16],[.15,.06,-.62,.18],[-.15,.03,-.64,.15],[-.05,.16,-.62,.1],[.3,.16,-.45,.09]].forEach(l=>o.sph("#ffffff",[l[0],l[1],l[2]],l[3],{seg:[10,7],g:1.3})),{seat:[0,.6,-.2],neck:[0,.5,0],hub:"#22b8b4",grip:"#22b8b4",kart:n,tor:s,head:r,s1:a,s1At:[0,.36,-.04],s1In:"head",s2:o,s2At:[0,.82,-.12],s2In:"kart",arm:{up:t,paw:e,w:1.02,el:.02},sh:[.3,.36,.06],eyes:{x:.235,y:.37,z:.245,r:.085,yaw:.5,iris:"#5a3620",lid:.46,lidC:"#a56a3f"},sec:{s1:[.5,.3,.9],s2:[.25,.25,.5]},bob:1}},tuca(i){let t="#24222e",e=Kt(i),n=Kt(i),s=Kt(i),r=Kt(i),a=Kt(i);ki(e,["#d9a368","#e6b87c","#c98d52"]);for(let l of[-1,1])for(let h=0;h<2;h++)e.box(h?"#e6b87c":"#d39a5c",[l*.47,.48+h*.19,-.25],[.05,.15,1.2],{rad:.015,g:.1});for(let l=0;l<2;l++)e.box(l?"#e6b87c":"#d39a5c",[0,.48+l*.19,-.87],[.98,.15,.05],{rad:.015,g:.1}),e.box("#d39a5c",[0,.48+l*.15,.36],[.98,.13,.05],{rad:.015,g:.1});for(let l of[-1,1])for(let h of[-.83,.32])e.box(Fo,[l*.44,.56,h],[.07,.42,.07],{rad:.01});e.box("#19a55a",[0,.62,-.905],[.5,.2,.02],{rad:.006}),e.sph("#ffd02e",[0,.62,-.915],[.08,.08,.02]),[["#ff8a1f",.3,.68,-.7,.13],["#e8323c",-.32,.68,-.68,.12],["#ffd02e",.05,.7,-.74,.12],["#7ac943",-.13,.72,-.66,.11],["#ff8a1f",.2,.8,-.68,.1]].forEach(l=>e.sph(l[0],[l[1],l[2],l[3]],l[4],{seg:[12,8],g:.8})),e.sph("#e8a62a",[-.36,.86,-.62],[.1,.15,.1],{seg:[10,7]});for(let l=0;l<5;l++)e.limb("#3aa845",[-.36,.98,-.62],[-.36+Math.cos(l*1.26)*.12,1.13,-.62+Math.sin(l*1.26)*.12],.03,.006,{seg:5});n.sph((l,h,f)=>f>.45&&h>-.35?"#fff4d8":t,[0,.24,0],[.31,.38,.3]),n.tor("#ff4f5e",[0,.47,.01],.2,.06,{r:[Math.PI/2-.12,0,0],seg:14}),n.sph("#ff4f5e",[.08,.38,.25],[.06,.13,.04],{r:[.2,0,.3]}),n.sph("#e23a4c",[-.02,.37,.27],[.05,.11,.04],{r:[.2,0,-.3]}),s.sph((l,h,f)=>f>.3&&h<.25?"#fff4d8":t,[0,.27,0],[.32,.33,.32],{seg:[26,18]});for(let l of[-1,1])s.spot("#1fb6ff",[0,.27,0],[.32,.33,.32],[l*.62,.32,.75],.135,.14,{t:.03});let c=[[0,.27,.24],[0,.33,.5],[0,.31,.74],[0,.2,.93]];s.tube((l,h,f)=>f>.82?"#2a2030":f>.74?"#e8323c":h>.37?"#ffd23a":"#ff8f1f",c,.165,{seg:14,rs:12,g:.9,taper:l=>Math.sqrt(1-Math.pow(l,3.2))*(1-l*.22)+.01}),s.tor(t,[0,.27,.29],.155,.025,{seg:14,sr:4});for(let l=0;l<4;l++)s.limb(l%2?"#ff4f5e":t,[0,.55,-.05-l*.04],[(l-1.5)*.09,.74-Math.abs(l-1.5)*.03,-.16-l*.045],.05,.018,{seg:6});r.tube((l,h,f)=>f>.44?"#2a2030":"#f4731a",[[0,0,0],[0,-.03,.24],[0,-.07,.5]],.1,{seg:8,rs:9,g:.8,taper:l=>Math.sqrt(1-Math.pow(l,3))*(1-l*.3)+.01}),r.sph("#e8323c",[0,.035,.2],[.06,.02,.18]);for(let l=-1;l<=1;l++)a.sph(l?t:"#33303f",[l*.1,.12,-.17],[.075,.28,.035],{r:[-.75,0,-l*.3]});return a.sph("#e8323c",[0,0,-.04],[.12,.08,.09]),{seat:[0,.55,-.12],neck:[0,.49,0],hub:"#ff8f1f",grip:"#19a55a",kart:e,tor:n,head:s,s1:r,s1At:[0,.17,.26],s1In:"head",s2:a,s2At:[0,.12,-.24],s2In:"tor",arm:{up:t,low:"#33303f",paw:"#33303f",w:.95,feath:t},sh:[.27,.36,.02],eyes:{x:.2,y:.385,z:.285,r:.1,yaw:.62,iris:"#1b5fa8"},sec:{s1:[1.3,.1,.1],s2:[.9,.6,.4]},beak:1,bob:1.6}},caramelo(i){let t="#e2a04f",e="#f7dcae",n="#9c6230",s=Kt(i),r=Kt(i),a=Kt(i),o=Kt(i),c=Kt(i);ki(s,["#4fa3d9","#f4f1e6","#4fa3d9"]);for(let l of[-1,1])s.box("#d8453e",[l*.2,.6,.78],[.46,.06,.5],{r:[0,0,-l*.62],rad:.02});s.box("#fff1d6",[0,.49,.74],[.52,.26,.36],{rad:.02}),s.sph("#3a2620",[0,.49,.925],[.12,.12,.015]),s.box("#b2332f",[0,.735,.78],[.09,.06,.54],{rad:.02});for(let l of[-1,1])s.box(No,[l*.47,.5,-.35],[.06,.26,1.05],{rad:.02});s.box(Uo,[0,.56,-.86],[.98,.4,.06],{rad:.025}),s.limb("#fffdf2",[-.16,.6,-.905],[.16,.6,-.905],.045,.045,{g:.5});for(let l of[-1,1])for(let h of[-1,1])s.sph("#fffdf2",[l*.19,.6+h*.045,-.905],.062,{g:.5});s.lathe("#e0453e",[[0,0],[.17,0],[.13,.12],[.11,.12],[.1,.05],[0,.05]],{p:[.3,.78,-.8],seg:14,g:.8}),s.sph("#8a5230",[.3,.86,-.8],[.1,.06,.1],{seg:[8,6]}),r.sph(t,[0,.24,0],[.31,.39,.3]),r.sph(e,[0,.2,.1],[.22,.31,.23]),r.tor("#e8323c",[0,.46,0],.21,.055,{r:[Math.PI/2-.1,0,0],seg:14}),r.add(new bn(i).sph("#e8323c",[0,0,0],[.17,.15,.03],{seg:[3,4]}).list[0],"#e8323c",{p:[0,.34,.29],r:[-.25,0,0]});for(let l of[[-.07,.36,.31],[.07,.36,.31],[0,.29,.325]])r.sph("#fff",l,.018);r.sph("#ffc83d",[0,.4,.29],.04,{g:1.4}),a.sph(t,[0,.27,0],[.35,.33,.33]),a.sph(e,[0,.17,.27],[.19,.145,.2],{g:.2}),a.sph(e,[0,.42,.21],[.055,.15,.1]),a.sph("#2b1d1a",[0,.265,.455],[.075,.055,.05],{g:1.4}),a.box("#5a3524",[0,.17,.468],[.014,.09,.02],{rad:.005}),a.sph("#ff7d92",[.05,.075,.4],[.055,.1,.025],{r:[.25,0,.1],g:.7});for(let l of[-1,1])a.tor("#5a3524",[l*.06,.13,.455],.06,.012,{r:[.2,l*.25,Math.PI],arc:Math.PI,seg:8,sr:3}),a.limb(n,[l*.13,.5,.255],[l*.22,.475,.225],.02,.016,{seg:5});a.spot(n,[0,.27,0],[.35,.33,.33],[.45,.3,.75],.13,.15,{t:.02});for(let l=0;l<3;l++)a.limb(t,[0,.57,-.02-l*.03],[(l-1)*.07,.7-l%2*0,-.04-l*.05],.045,.012,{seg:5});for(let l of[-1,1]){let h=l>0?n:t;o.sph(h,[l*.39,-.01,0],[.075,.19,.13],{r:[.1,0,l*.42]}),o.sph(h,[l*.32,.09,0],[.1,.07,.1])}return c.tube((l,h,f)=>h>.3?e:t,[[0,0,0],[0,.1,-.14],[.02,.27,-.17],[.07,.38,-.08]],.066,{seg:9,rs:7,taper:l=>1.15-l*.35}),c.sph(e,[.07,.38,-.08],.055),{seat:[0,.48,-.2],neck:[0,.5,0],hub:"#e8323c",grip:"#e8323c",kart:s,tor:r,head:a,s1:o,s1At:[0,.4,-.02],s1In:"head",s2:c,s2At:[0,.1,-.27],s2In:"tor",arm:{up:t,paw:e,w:.95,fing:e},sh:[.26,.35,.04],eyes:{x:.15,y:.34,z:.272,r:.092,yaw:.32,iris:"#6b3d1c"},sec:{s1:[1.1,.5,.8],s2:[.6,1,.6]},wag:1,bob:1.3}},pintada(i){let t="#f7a823",e="#fff0cf",n="#3a2118",s="#c9701c",r=Kt(i),a=Kt(i),o=Kt(i),c=Kt(i),l=Kt(i);ki(r,[kr,Uo,kr]);let h=(m,x,g)=>Math.sin(Math.atan2(x,m)*9)>.2?"#94603a":"#b98050";r.add(new(T2(r)),h,{p:[0,.72,-.05],g:.08});for(let[m,x]of[[.68,.45],[-.78,.45]]){let g=m>0?1:-1;r.sph("#e2b679",[0,.7,m],[x,.35,.03],{g:.1}),r.tor("#b98549",[0,.68,m+g*.025],.2,.015,{s:[1,.8,1],seg:14,sr:3}),r.tor("#b98549",[0,.68,m+g*.03],.1,.014,{s:[1,.8,1],seg:10,sr:3})}r.sph("#4fbf4a",[.41,.86,.3],[.1,.04,.16]),r.sph("#6fd65a",[-.4,.86,-.4],[.09,.035,.14]);for(let m of[-1,1])r.cyl("#9ccc3c",[m*.36,.62,-.92],.085,.075,.5,{r:[1.25,0,0],seg:12,g:.6}),r.tor("#6f9c26",[m*.36,.7,-1.14],.083,.022,{r:[-.32,0,0],seg:12,sr:4}),r.sph("#33281e",[m*.36,.7,-1.15],[.065,.065,.02]);r.sph("#e8323c",[.3,.9,.55],[.07,.05,.07]),r.cyl("#fff1d6",[.3,.85,.55],.025,.03,.1);let f=[.31,.4,.29],u=[.36,.33,.33];a.sph(t,[0,.24,0],f),a.sph(e,[0,.2,.1],[.21,.32,.22]);let p=(m,x,g,d,S)=>d.forEach((_,y)=>{m.spot(s,x,g,_,S*.8),m.spot(n,x,g,_,S,S*.9,{ring:1,roll:y*1.7,arc:5})});p(a,[0,.24,0],f,[[.9,.3,-.4],[-.9,.3,-.4],[.35,.45,-.9],[-.35,.45,-.9],[0,-.05,-1],[.6,-.15,-.8],[-.6,-.15,-.8],[1,-.2,.1],[-1,-.2,.1]],.065),a.tor("#8a3df0",[0,.46,.01],.21,.06,{r:[Math.PI/2-.1,0,0],seg:14}),a.sph("#8a3df0",[.2,.47,-.16],[.13,.05,.08],{r:[0,.5,.4]}),a.sph("#a566ff",[.22,.36,-.18],[.05,.13,.03],{r:[0,.5,.5]}),o.sph(t,[0,.27,0],u);for(let m of[-1,1]){o.sph(e,[m*.085,.165,.27],[.125,.1,.13],{g:.2}),o.sph(t,[m*.25,.15,.12],[.13,.13,.14]);for(let x=0;x<2;x++)o.sph(n,[m*(.1+x*.055),.18-x*.035,.392-x*.015],.013,{seg:[5,4]});o.spot(e,[0,.27,0],u,[m*.36,.62,.8],.07,.04)}o.sph(e,[0,.08,.21],[.12,.07,.12]),o.sph("#ff6f8e",[0,.245,.385],[.055,.04,.04],{g:1.2}),Vl(o,"#5a2a1a",.125,.385,.05,.012),o.sph(t,[0,.31,.27],[.07,.1,.09]),p(o,[0,.27,0],u,[[0,.55,-.95],[.55,.35,-.9],[-.55,.35,-.9],[.3,-.05,-1],[-.3,-.05,-1],[.5,.95,-.1],[-.5,.95,-.1],[1,.1,-.25],[-1,.1,-.25]],.06);for(let m of[[0,1,.45],[.2,1,.6],[-.2,1,.6]])o.spot(n,[0,.27,0],u,m,.022,.05);for(let m of[-1,1])c.sph(t,[m*.24,.05,0],[.115,.12,.06],{r:[0,0,-m*.35]}),c.sph("#ff9fb0",[m*.24,.045,.035],[.065,.075,.035],{r:[0,0,-m*.35]}),c.sph(n,[m*.245,.06,-.035],[.085,.09,.035],{r:[0,0,-m*.35]}),c.sph(e,[m*.245,.06,-.06],[.035,.04,.02]);return c.tor("#ffd23a",[.34,-.03,.02],.065,.014,{seg:12,sr:4,r:[0,.4,0],g:1.8}),l.tube((m,x,g)=>Math.floor((x-g)*7.5)%2?n:t,[[0,0,0],[.08,-0,-.22],[.22,.14,-.34],[.24,.38,-.3],[.14,.54,-.32]],.06,{seg:20,rs:7}),l.sph(n,[.13,.56,-.32],.075),{seat:[0,.56,-.18],neck:[0,.5,0],hub:"#ffd23a",grip:"#8a3df0",kart:r,tor:a,head:o,s1:c,s1At:[0,.51,-.03],s1In:"head",s2:l,s2At:[0,.24,-.26],s2In:"tor",arm:{up:t,paw:e,w:1,fing:e,cuff:"#ffd23a",el:-.01},sh:[.26,.35,.04],eyes:{x:.152,y:.335,z:.262,r:.09,yaw:.34,iris:"#2fae5e",lid:.34,lidC:"#b45cff",lidRoll:.22,lash:1},sec:{s1:[.35,.2,.3],s2:[.7,.9,.5]},tail:1,bob:1}},neide(i){let t="#e9ae86",e="#c9bfe0",n="#7a4fd0",s=Kt(i),r=Kt(i),a=Kt(i),o=Kt(i),c=Kt(i);ki(s);let l="#e0567c",h="#c23f66";s.box(l,[0,.5,-.2],[.86,.24,.82],{rad:.09,rs:2,g:.1}),s.box(l,[0,.82,-.66],[.92,.78,.24],{rad:.11,rs:3,r:[-.16,0,0],g:.1});for(let p of[-1,1])s.box(l,[p*.46,.62,-.2],[.2,.4,.84],{rad:.095,rs:2,g:.1}),s.cyl(h,[p*.46,.74,.225],.1,.1,.03,{r:[Math.PI/2,0,0],seg:14}),s.sph("#ffd98a",[p*.46,.74,.245],.035);for(let p=0;p<7;p++){let m=[-.28,0,.28,-.28,0,.28,0][p],x=[.98,.98,.98,.64,.64,.64,.81][p];s.sph("#ffd98a",[m,x,-.785-(1-x)*-.16-0],[.034,.034,.02],{r:[0,0,0]})}s.sph("#fff8ea",[0,1.17,-.72],[.34,.05,.16],{g:.05});for(let p=-3;p<=3;p++)s.sph("#fff8ea",[p*.1,1.08+Math.abs(p)*.004,-.87],[.055,.065,.02],{g:.05});s.box("#5fc3b0",[0,.4,.56],[.7,.07,.5],{rad:.03});for(let p of[-1,1])s.sph("#ff9ecb",[p*.16,.49,.62],[.1,.085,.17]),s.sph("#fff",[p*.16,.56,.68],[.07,.04,.06]),s.limb(t,[p*.16,.52,.5],[p*.16,.62,.25],.06,.075);r.sph(n,[0,.2,0],[.34,.36,.31]);for(let p of[[.2,.5,.9],[-.35,.1,1],[.5,-.05,.9],[0,0,1],[-.6,.5,.6],[.8,.4,.3],[-.9,0,.4],[.5,.4,-.9],[-.4,.3,-.9]])r.spot("#fff",[0,.2,0],[.34,.36,.31],p,.045),r.spot("#ffd23a",[0,.2,0],[.345,.365,.315],p,.02,.02,{t:.025});r.tor("#fff8ea",[0,.45,0],.2,.055,{r:[Math.PI/2-.1,0,0],seg:14,g:.1}),r.sph("#ffd23a",[0,.4,.24],.04,{g:1.6}),a.sph(t,[0,.25,.03],[.31,.31,.3]),a.sph(t,[0,.2,.33],[.06,.055,.06]);for(let p of[-1,1])a.sph("#f58f86",[p*.18,.15,.25],[.07,.055,.04]),a.sph(t,[p*.31,.22,.03],[.05,.075,.05]),a.sph("#3fd0ff",[p*.33,.13,.04],.035,{g:1.6}),a.limb("#a99cc9",[p*.09,.43,.29],[p*.2,.42,.25],.018,.014,{seg:5});Vl(a,"#a33a3a",.13,.315,.07,.02);for(let p of[-1,1])a.tor("#2fd0b0",[p*.128,.285,.35],.108,.02,{r:[0,p*.2,0],seg:16,sr:4,g:1.2}),a.limb("#2fd0b0",[p*.23,.3,.32],[p*.31,.3,.05],.014,.014,{seg:4});a.limb("#2fd0b0",[-.03,.3,.365],[.03,.3,.365],.015,.015,{seg:4}),a.sph(e,[0,.34,-.06],[.345,.31,.31],{tl:Math.PI*.62,r:[-.35,0,0],g:.3});let f=["#ff6fb5","#ffb02e","#46c8ff"],u=(p,m,x,g,d,S,_)=>{let y={r:[g,0,Math.PI/2+d],seg:11,g:.5};o.cyl(e,[p,m,x],.092,.092,_,y),o.tor(f[S],[p-Math.cos(d)*_*.5,m-Math.sin(d)*_*.5,x],.082,.026,{r:[0,Math.PI/2,d],seg:10,sr:4}),o.tor(f[S],[p+Math.cos(d)*_*.5,m+Math.sin(d)*_*.5,x],.082,.026,{r:[0,Math.PI/2,d],seg:10,sr:4})};u(0,.17,.13,0,0,0,.26),u(0,.235,-.04,0,0,1,.28),u(0,.17,-.21,0,0,2,.27),u(.24,.09,.05,0,-.9,2,.2),u(-.24,.09,.05,0,.9,2,.2),u(.23,.06,-.18,0,-.95,0,.2),u(-.23,.06,-.18,0,.95,0,.2),u(0,.03,-.32,0,0,1,.26),c.sph("#ffb02e",[0,0,0],.15,{seg:[12,9],g:.05});for(let p=0;p<4;p++)c.tor("#e8921a",[0,0,0],.15,.012,{r:[p*.8,p*.6,0],seg:14,sr:3});for(let p of[-1,1])c.limb("#8fd8ff",[-p*.1,-.02,.02],[p*.22,.27,-.02],.014,.014,{seg:5,g:1}),c.sph("#ff6fb5",[p*.23,.28,-.02],.035);return{seat:[0,.62,-.22],neck:[0,.48,0],hub:"#e0567c",grip:"#7a4fd0",kart:s,tor:r,head:a,s1:o,s1At:[0,.47,-.02],s1In:"head",s2:c,s2At:[.3,.5,-.94],s2In:"kart",arm:{up:n,low:t,paw:t,w:.92,cuff:"#fff8ea"},sh:[.28,.32,.04],eyes:{x:.125,y:.285,z:.285,r:.08,yaw:.2,iris:"#4a78c9",lid:.26,lidC:"#d99a74"},sec:{s1:[.22,.2,.7],s2:[.5,.5,.5]},bob:.9}},ze(i){let t="#9a5c38",e="#ff9a1f",n="#26406e",s="#ff3d4f",r=Kt(i),a=Kt(i),o=Kt(i),c=Kt(i),l=Kt(i);ki(r,["#ffcf3d","#2b2f3a","#ffcf3d"]);for(let f=0;f<3;f++){for(let u of[-1,1])r.box("#1fa3c9",[u*.45,.44+f*.12,-.22],[.05,.07,.9],{rad:.015,g:.7});r.box("#1fa3c9",[0,.44+f*.12,-.68],[.94,.07,.05],{rad:.015,g:.7})}for(let f of[-1,1])for(let u of[-.67,.23])r.box("#17809f",[f*.45,.56,u],[.08,.4,.08],{rad:.015,g:.7});r.box("#17809f",[0,.44,-.22],[.8,.1,.8],{rad:.03});for(let f=0;f<3;f++)r.cyl("#dfe5ea",[0,.43+f*.1,.62],.2,.17,.085,{seg:16,g:1.5}),r.tor("#f7fafc",[0,.475+f*.1,.62],.2,.017,{r:[Math.PI/2,0,0],seg:16,sr:4,g:1.5});r.box("#e8323c",[0,.72,.62],[.05,.03,.42],{rad:.01}),r.sph("#fff2b0",[0,.45,1.03],[.11,.09,.06],{g:1.5}),r.tor("#2b2f3a",[0,.45,1.03],.11,.025,{seg:14,sr:4});for(let f of[-1,1])r.limb(n,[f*.16,.6,.1],[f*.2,.56,.42],.1,.08),r.sph("#f4f4f4",[f*.2,.5,.48],[.085,.08,.14]),r.sph("#ff3d4f",[f*.2,.53,.42],[.07,.06,.07]);a.sph("#f2f0ea",[0,.24,0],[.3,.38,.26]),a.sph((f,u)=>Math.abs(u+.05)<.16?"#e8ffb0":e,[0,.23,0],[.325,.35,.285],{seg:[22,18]}),a.box("#f2f0ea",[0,.32,.27],[.12,.3,.06],{rad:.02}),o.sph(t,[0,.25,.03],[.3,.31,.29]),o.sph(t,[0,.225,.33],[.055,.06,.06]);for(let f of[-1,1])o.sph(t,[f*.3,.21,.03],[.045,.07,.045]),o.limb("#2a1a14",[f*.07,.4,.305],[f*.2,.43,.26],.026,.018,{seg:5});o.sph("#2a1a14",[0,.02,.2],[.1,.075,.09],{g:.1});for(let f of[-1,1])o.sph("#2a1a14",[f*.27,.12,.08],[.04,.12,.09],{g:.1});o.tor("#fff",[0,.165,.3],.085,.022,{r:[.2,0,Math.PI],arc:Math.PI,seg:10,sr:4}),o.sph(f=>Math.abs(f)<.17?"#fff":s,[0,.32,-.02],[.375,.35,.37],{tl:Math.PI*.55,r:[-.3,0,0],seg:[26,12],g:1.3}),o.sph(s,[0,.27,-.1],[.355,.33,.3],{g:1.3}),o.tor("#2b2f3a",[0,.325,-.03],.37,.024,{r:[Math.PI/2-.3,0,0],seg:22,sr:4});for(let f of[-1,1])o.limb("#2b2f3a",[f*.31,.2,.05],[f*.12,-.02,.16],.018,.018,{seg:4});c.box("#2b2f3a",[0,0,0],[.5,.15,.09],{rad:.06,rs:2,g:.8});for(let f of[-1,1])c.sph("#6ff0ff",[f*.12,0,.04],[.095,.055,.025],{g:2});l.box("#12b3a0",[0,.12,-.02],[.66,.6,.4],{rad:.06,rs:2,g:.3}),l.box("#0c8f80",[0,.43,-.02],[.7,.1,.44],{rad:.04,g:.3}),l.box("#e8ffb0",[0,-.08,-.225],[.62,.05,.02],{rad:.005,g:1.5}),l.cyl("#fff",[0,.16,-.225],.15,.15,.02,{r:[Math.PI/2,0,0],seg:18});for(let f of[-1,1])l.limb("#ff3d4f",[f*.1,.27,-.24],[f*.055,.02+.16,-.24],.02,.02,{seg:4});return l.tor("#ff3d4f",[0,.15,-.24],.08,.02,{arc:Math.PI,r:[0,0,Math.PI],seg:9,sr:4}),{seat:[0,.5,-.14],neck:[0,.5,0],hub:"#ffcf3d",grip:"#2b2f3a",kart:r,tor:a,head:o,s1:c,s1At:[0,.52,.27],s1In:"head",s2:l,s2At:[0,.24,-.46],s2In:"tor",arm:{up:"#f2f0ea",low:t,paw:"#2b2f3a",w:.95},sh:[.28,.36,.03],eyes:{x:.122,y:.3,z:.265,r:.083,yaw:.24,iris:"#3a2010"},sec:{s1:[.3,.12,.1],s2:[.2,.18,.35]},bob:1.5}},juca(i){let t="#3fb457",e="#e6f0a0",n="#237a3d",s=Kt(i),r=Kt(i),a=Kt(i),o=Kt(i),c=Kt(i);ki(s);for(let f of[-1,1])s.box("#f6fafc",[f*.45,.58,-.18],[.13,.42,1.16],{rad:.045,g:.1});s.box("#f6fafc",[0,.58,-.74],[1,.42,.13],{rad:.045,g:.1}),s.box("#f6fafc",[0,.55,.38],[1,.36,.13],{rad:.045,g:.1});for(let f of[-1,1])s.box("#2f8fe0",[f*.455,.62,-.18],[.14,.09,1.18],{rad:.01,g:.3});s.box("#2f8fe0",[0,.62,-.74],[1.01,.09,.14],{rad:.01,g:.3}),s.box("#ff5a4a",[0,.5,-.74],[1.01,.045,.142],{rad:.008}),[[.3,.76,-.55],[-.3,.77,-.5],[.27,.74,.2],[-.28,.75,.22],[.1,.78,-.6],[-.12,.8,-.62],[.33,.76,-.1],[-.33,.76,-.15]].forEach((f,u)=>s.box(u%2?"#bdeeff":"#e4fbff",f,[.17,.15,.17],{r:[u,u*2,u*.7],rad:.03,g:1.8})),s.sph("#4cc24f",[.34,.86,-.52],[.12,.13,.12],{g:.6}),s.cyl("#f8f0dc",[.34,.99,-.52],.06,.07,.03),s.limb("#ff5a9e",[.34,.98,-.52],[.42,1.17,-.56],.015,.015,{seg:5});for(let f of[-1,1])s.limb(t,[f*.18,.7,.15],[f*.22,.62,.58],.1,.08),s.sph(t,[f*.22,.58,.68],[.1,.07,.17]),s.box("#ffd23a",[f*.22,.5,.68],[.2,.045,.38],{rad:.02}),s.tor("#ff5a4a",[f*.22,.56,.72],.09,.018,{arc:Math.PI,seg:8,sr:4});let h=[.37,.4,.32];r.sph(t,[0,.24,0],h),r.sph(e,[0,.23,.1],[.26,.34,.25]),r.sph((f,u,p)=>Math.sin(f*9)*Math.cos(p*8+u*5)>.45?"#ffd23a":"#ff5a7a",[0,.1,0],[.4,.3,.355],{th:Math.PI*.5,tl:Math.PI*.5,seg:[24,8]}),r.tor("#fff",[0,.11,0],.37,.03,{r:[Math.PI/2,0,0],s:[1.03,.93,1],seg:20,sr:4});for(let f=0;f<2;f++)r.sph(n,[0,.42-f*.16,-.27-f*.05],[.04,.08,.07]);a.sph(t,[0,.27,-.03],[.31,.29,.3]),a.box(t,[0,.2,.33],[.38,.17,.56],{rad:.08,rs:3}),a.sph(t,[0,.25,.56],[.17,.1,.12]);for(let f of[-1,1]){a.sph(t,[f*.15,.45,.1],[.135,.135,.13]),a.sph("#1d4a2a",[f*.07,.325,.62],[.025,.02,.03]);for(let u=0;u<4;u++)a.sph("#fffdf0",[f*(.175-(u===3?.05:0)),.105,.25+u*.115],[.022,.045,.022],{seg:[5,4],g:.8});a.sph("#8fe08a",[f*.24,.2,.1],[.05,.06,.07])}for(let f=0;f<3;f++)a.sph(n,[0,.52-f*.13,-.14-f*.085],[.04,.075,.075]);for(let f=0;f<12;f++){let u=f/12*Math.PI*2;r.sph(["#ffd23a","#ff5fa0","#ffffff","#ff8a1f"][f%4],[Math.sin(u)*.27,.47-Math.cos(u)*.05,Math.cos(u)*.26],[.075,.06,.07],{g:.2,seg:[8,6]})}o.box((f,u,p)=>p>.4?"#f3f7a8":e,[0,-.01,.24],[.33,.1,.54],{rad:.05,rs:2}),o.box("#ff7d92",[0,.045,.2],[.2,.03,.36],{rad:.014});for(let f of[-1,1])for(let u=0;u<3;u++)o.sph("#fffdf0",[f*.14,.055,.2+u*.12],[.02,.04,.02],{seg:[5,4],g:.8});return c.tube(t,[[0,0,0],[.02,-.03,-.24],[.1,.04,-.46],[.24,.2,-.6]],.17,{seg:12,rs:9,taper:f=>1-f*.9}),[[0,.17,-.12],[.02,.14,-.26],[.07,.14,-.38],[.14,.18,-.49]].forEach((f,u)=>c.sph(n,f,[.03,.075-u*.009,.065-u*.007])),{seat:[0,.58,-.18],neck:[0,.5,0],hub:"#ff8a1f",grip:"#ff8a1f",kart:s,tor:r,head:a,s1:o,s1At:[0,.09,.08],s1In:"head",s2:c,s2At:[0,.24,-.24],s2In:"tor",arm:{up:t,paw:t,w:1.15,fing:"#2f9447"},sh:[.32,.36,.04],eyes:{x:.15,y:.475,z:.185,r:.092,yaw:.15,iris:"#e0a010",lid:.36,lidC:"#2f9447",lidRoll:-.12},sec:{s1:[1.1,.05,.1],s2:[.5,.6,.35]},beak:.8,bob:.8}},beto(i){let t="#f58ab5",e="#ffd6e4",n="#fbfbf6",s="#d9628f",r=Kt(i),a=Kt(i),o=Kt(i),c=Kt(i),l=Kt(i);ki(r,[kr,Uo,kr],.84),r.add(new(A2(r)),(h,f,u)=>f>.3?"#ffd23a":f>.17?"#fff6e0":"#1f7fd6",{p:[0,.35,-.03],g:.6});for(let h of[-1,1])r.limb("#ff9d2e",[0,.56,h*1.06-.03],[0,1.02,h*1.13-.03],.05,.06,{g:.6});r.sph("#c98d52",[0,.45,-.05],[.36,.05,.95],{g:.1});for(let h of[-.62,.42])r.box(No,[0,.7,h],[.8,.05,.16],{rad:.02});for(let h of[-1,1])r.sph("#fff",[h*.36,.63,.83],[.03,.075,.075],{r:[0,h*-.62,0]}),r.sph("#16233f",[h*.375,.63,.85],[.025,.045,.045],{r:[0,h*-.62,0]});r.limb(No,[-.44,.9,-.95],[-.5,.8,.3],.028,.028),r.sph("#e8323c",[-.43,.92,-1.08],[.035,.1,.18],{r:[.1,0,0]}),a.sph((h,f,u)=>u>.5&&Math.abs(h)<.28*(f+.8)?"#e8424f":n,[0,.24,0],[.31,.4,.285],{seg:[26,16]});for(let h of[-1,1])a.sph("#e4e4e8",[h*.12,.36,.235],[.05,.17,.03],{r:[-.3,h*.35,h*.35]});a.sph("#e8323c",[.19,.38,.23],[.05,.05,.04]),a.sph("#ff6a74",[.19,.385,.26],[.028,.028,.02]),a.sph("#3aa845",[.2,.32,.235],[.02,.05,.02]),o.sph((h,f,u)=>f<-.25&&u>0?e:t,[0,.27,0],[.32,.33,.32],{seg:[24,16],g:.9}),o.sph(t,[0,.36,.19],[.2,.18,.19],{g:.9}),o.limb(t,[0,.2,.25],[0,.215,.66],.115,.065,{s:[1.2,1,1],g:.9}),o.limb(e,[0,.13,.22],[0,.155,.6],.09,.048,{s:[1.15,1,1],g:.9});for(let h of[-1,1])o.tube("#8a2f55",[[h*0,.17,.7],[h*.095,.172,.5],[h*.15,.19,.28],[h*.17,.24,.24]],.01,{seg:8,rs:4}),o.sph("#ff5f96",[h*.215,.22,.2],[.05,.04,.04]),o.limb("#7a2748",[h*.1,.47,.29],[h*.21,.465,.23],.02,.013,{seg:5});c.lathe(n,[[0,.25],[.13,.265],[.22,.24],[.245,.17],[.265,.02],[.42,0],[.45,.02],[.43,-.02],[.25,-.03]],{seg:24,s:[1,1,1.1],g:.1}),c.cyl("#1d2a4f",[0,.055,0],.264,.272,.08,{s:[1,1,1.1],seg:22,open:!0}),c.sph("#e3e3dc",[0,.27,0],[.05,.02,.16],{g:.05}),c.sph("#ff5fa0",[-.27,.09,.05],[.02,.09,.05],{r:[.3,0,.3]}),l.sph(t,[0,.2,-.02],[.045,.2,.13],{r:[-.5,0,0],g:.9}),l.tube(t,[[0,-.16,.04],[0,-.12,-.2],[0,.02,-.38]],.12,{seg:7,rs:8,taper:h=>1-h*.55,g:.9});for(let h of[-1,1])l.sph(s,[h*.16,.07,-.45],[.19,.035,.1],{r:[.4,h*.45,h*.1],g:.9});return{seat:[0,.54,-.18],neck:[0,.5,0],hub:"#1f7fd6",grip:"#ffd23a",kart:r,tor:a,head:o,s1:c,s1At:[0,.505,-.05],s1In:"head",s2:l,s2At:[0,.28,-.27],s2In:"tor",arm:{up:n,paw:t,w:.95,el:.05,cuff:"#ffd23a"},sh:[.27,.36,.03],eyes:{x:.205,y:.345,z:.235,r:.085,yaw:.5,iris:"#2a6fd0",lid:.36,lidC:"#e2719f",lidRoll:.1},sec:{s1:[.3,.22,.9],s2:[.35,.5,.3]},hat:1,bob:1}}};function Zu(i,t,e){let n=[],s=[];for(let o=0;o<=i;o++)for(let c=0;c<=t;c++)n.push(...e(o/i,c/t));let r=t+1;for(let o=0;o<i;o++)for(let c=0;c<t;c++){let l=o*r+c;s.push(l,l+r,l+1,l+1,l+r,l+r+1)}let a=new Qt;return a.setAttribute("position",new xe(new Float32Array(n),3)),a.setIndex(s),a.computeVertexNormals(),a}var T2=i=>class{constructor(){return Zu(i.n(20),2,(t,e)=>{let n=t<.5,s=n?t*2:2-t*2,r=Math.PI*(1.12-s*1.24),a=n?.47:.4;return[Math.cos(r)*a*1,Math.sin(-r)*a*.82+.1*0,(e-.5)*1.46]})}},A2=i=>class{constructor(){return Zu(i.n(30),i.n(14),(t,e)=>{let n=e<.5,s=n?e*2:2-e*2,r=Math.sin((t-.5)*Math.PI),a=Math.pow(Math.max(0,1-Math.pow(Math.abs(r),2.6)),.6)*.49+.012,o=Math.PI*(1-s),c=n?1:.88,l=Math.pow(Math.abs(r),3)*.24;return[Math.cos(o)*a*c,.4-Math.sin(o)*.38*c*(1-l)+l*(1-Math.sin(o)*.4)+0,r*1.13]})}};var Hr=Math.PI*2,Qu=["#ff3d4f","#ffd02e","#2f9bff","#3ddc6b"];function Ju(i,t,e,n,s,r){for(let a=0;a<e;a++){i.sph(t[a%t.length],[0,r,0],[n,s,n],{ph:a/e*Hr,pl:Hr/e,th:0,tl:Math.PI*.5,seg:[4,7],g:.5});let o=(a+.5)/e*Hr;i.sph("#ffffff",[-Math.cos(o)*n*.97,r,Math.sin(o)*n*.97],.03,{seg:[6,4]})}i.sph("#7a3140",[0,r+.005,0],[n*.95,s*.86,n*.95],{tl:Math.PI*.5,seg:[16,6],g:0}),i.cyl("#7a3140",[0,r+.004,0],n*.96,n*.96,.012,{seg:18})}var R2={cafe(i){i.lathe((t,e)=>e<.36?"#5a2e16":"#f3dcc0",[[0,0],[.19,0],[.2,.05],[.245,.4],[.255,.55],[.235,.55],[.22,.44],[0,.44]],{p:[0,.12,0],seg:16,g:1.6});for(let t=0;t<10;t++){let e=t/10*Hr;i.limb((n,s)=>s<.3?"#7a4022":"#ffeedd",[Math.cos(e)*.198,.17,Math.sin(e)*.198],[Math.cos(e)*.238,.5,Math.sin(e)*.238],.02,.016,{seg:5,g:1.6})}i.sph("#e9b98a",[0,.565,0],[.21,.03,.21],{g:.2});for(let t=0;t<3;t++)i.tube("#ffffff",[[(t-1)*.11,.64,0],[(t-1)*.11+.05,.74,0],[(t-1)*.11-.04,.84,0],[(t-1)*.11+.02,.93-t%2*-.06,0]],.025,{seg:9,rs:5,taper:e=>Math.sin(e*3.1)+.15,g:0});i.lathe("#fff",[[0,0],[.3,.02],[.36,.07],[.33,.07],[.27,.045],[0,.04]],{p:[0,.06,0],seg:20,g:1})},termica(i){i.cyl((t,e)=>Math.abs(e)<.06?"#ffd02e":"#e0343f",[0,.4,0],.23,.25,.58,{seg:20,g:1.2}),i.tor("#ffd02e",[0,.4,0],.243,.03,{r:[Math.PI/2,0,0],g:.8}),i.tor("#fff",[0,.14,0],.25,.03,{r:[Math.PI/2,0,0]}),i.sph("#d8dee6",[0,.69,0],[.23,.12,.23],{g:1.6}),i.cyl("#2b2f3a",[0,.84,0],.13,.16,.16,{seg:14}),i.sph("#2b2f3a",[0,.92,0],[.13,.05,.13]),i.tube("#2b2f3a",[[0,.66,-.2],[0,.62,-.43],[0,.3,-.43],[0,.24,-.23]],.04,{seg:10}),i.limb("#d8dee6",[0,.77,.12],[0,.8,.28],.05,.035,{g:1.6});for(let t=0;t<3;t++)i.sph("#fff",[(t-1)*.12,.53,.225],[.035,.05,.02])},chinelo(i){let t=(e,n,s,r)=>{i.sph(e,[0,n,.2],[.21*s,r,.27*s],{g:.2}),i.sph(e,[0,n,-.2],[.16*s,r,.24*s],{g:.2}),i.box(e,[0,n,0],[.29*s,r*1.7,.42],{rad:.04})};t("#1f7fd6",.36,1.04,.06),t("#ffffff",.4,.99,.05),t("#35c4ff",.435,.9,.045);for(let e of[-1,1])i.tube("#ff3d4f",[[0,.47,.28],[e*.1,.57,.13],[e*.17,.44,-.06]],.034,{seg:9});i.sph("#ffd02e",[0,.48,.28],.05)},coco(i){i.sph((t,e,n)=>Math.sin(e*22+t*9)*Math.sin(n*13)>.35?"#8c5a33":"#6e4224",[0,.42,0],.38,{seg:[22,16],g:.15});for(let[t,e]of[[-.1,.5],[.1,.5],[0,.36]])i.sph("#2f1a0e",[t,e,.365],[.05,.055,.03]);for(let t=0;t<9;t++){let e=t*2.4,n=-.8+t*.19,s=Math.sqrt(1-n*n);i.limb("#b98555",[Math.cos(e)*s*.36,.42+n*.36,-Math.abs(Math.sin(e))*s*.36],[Math.cos(e+.3)*s*.45,.42+n*.45+.03,-Math.abs(Math.sin(e+.3))*s*.44],.018,.005,{seg:4})}},jaca(i){i.sph("#a9b52e",[0,.38,0],[.37,.38,.34],{g:.2});let t=i.q>1?46:26;for(let e=0;e<t;e++){let n=1-(e+.5)/t*1.8,s=Math.sqrt(Math.max(0,1-n*n)),r=e*2.39996;i.limb(e%3?"#c3cf3c":"#8f9c22",[Math.cos(r)*s*.35,.38+n*.36,Math.sin(r)*s*.32],[Math.cos(r)*s*.43,.38+n*.44,Math.sin(r)*s*.4],.05,.012,{seg:5,g:.2})}i.sph("#ffc52e",[0,.42,.3],[.15,.2,.1],{r:[0,0,.4],g:1.4});for(let[e,n]of[[-.05,.48],[.06,.4],[-.02,.33]])i.sph("#ff9f1a",[e,n,.38],[.05,.065,.04],{g:1.4});i.limb("#6b4a22",[0,.74,0],[.06,.9,0],.045,.035),i.sph("#ffc52e",[0,.03,.1],[.5,.035,.46],{g:1.6}),i.sph("#ffd65a",[.33,.03,.33],[.16,.03,.14],{g:1.6})},guarda(i){i.cyl("#fdf6e4",[0,.45,0],.028,.028,.95,{seg:7}),Ju(i,["#ff5a4a","#ffe23d"],10,.5,.3,.62),i.sph("#ff5a4a",[0,.94,0],.05),i.cyl("#e9d6a6",[0,.03,0],.1,.15,.07)},frevo(i){i.cyl("#ffd02e",[0,.42,0],.024,.024,.8,{seg:7,g:1}),Ju(i,Qu,8,.44,.3,.56),i.sph("#ffd02e",[0,.88,0],.045,{g:1.5}),i.tor("#ffd02e",[.06,.04,0],.06,.024,{arc:Math.PI,r:[0,0,Math.PI],seg:8,g:1});for(let t=0;t<4;t++)i.tube(Qu[t],[[0,.86,0],[Math.cos(t*1.57)*.14,.98,Math.sin(t*1.57)*.14],[Math.cos(t*1.57)*.27,.9,Math.sin(t*1.57)*.27]],.016,{seg:5,rs:4})},pamonha(i){i.sph("#9fd04a",[0,.24,-.02],[.24,.2,.36],{g:.2});for(let t=0;t<5;t++)i.sph(t%2?"#c4e36a":"#86ba35",[(t-2)*.09,.3-Math.abs(t-2)*.035,-.02],[.05,.13,.37]);i.tor("#f7efcf",[0,.24,-.02],.22,.028,{s:[1.1,.95,1],g:.1}),i.sph("#ffd94a",[0,.24,.3],[.15,.13,.08]);for(let t of[-1,1])i.sph("#86ba35",[t*.1,.27,-.42],[.09,.05,.12],{r:[0,t*.6,0]});i.lathe((t,e)=>t>.28?"#ffd02e":"#ff5a4a",[[.05,0],[.08,.12],[.15,.25],[.33,.4],[.36,.4],[.33,.43],[.13,.3],[0,.2]],{p:[0,.62,-.16],r:[Math.PI/2-.15,0,0],seg:20,g:1}),i.cyl("#5a6270",[0,.61,-.21],.1,.1,.16,{r:[Math.PI/2-.15,0,0],seg:12,g:1}),i.cyl("#5a6270",[0,.48,-.12],.035,.035,.16)},apagao(i){i.sph("#3a3f55",[0,.56,0],[.29,.3,.29],{seg:[20,14],g:2}),i.cyl("#3a3f55",[0,.31,0],.2,.13,.14,{seg:14,g:1.8});for(let t=0;t<3;t++)i.tor("#c9ced8",[0,.22-t*.055,0],.115-t*.008,.032,{r:[Math.PI/2,0,0],seg:12,sr:4,g:1.6});i.sph("#4a4f5c",[0,.06,0],[.06,.05,.06]);for(let t of[.29,-.29])i.box("#ffd02e",[.05,.66,t],[.09,.22,.05],{r:[0,0,-.5],rad:.012}),i.box("#ffd02e",[0,.56,t],[.2,.065,.05],{r:[0,0,.12],rad:.012}),i.box("#ffd02e",[-.05,.45,t],[.08,.22,.05],{r:[0,0,-.5],rad:.012});i.sph("#8d95b8",[-.13,.7,.2],[.05,.075,.03],{r:[0,0,-.5]})}};function Ku(i,t){let e=new bn(t);return e.k=[.55,.75,1][t],R2[i](e),e.build()}function ju(i){let t=new bn(i),e=new bn(i),n="#f8fbff";t.box(n,[0,0,0],[.96,.6,.76],{rad:.07,rs:2,g:.2});let s=["#ff3d4f","#ffd02e","#19b5e6","#3ddc6b","#ff7fd0"];for(let r=0;r<5;r++)for(let a of[-1,1])t.box(s[r],[(r-2)*.17,-.02,a*.38],[.085,.5,.03],{rad:.012,g:.5});for(let r=0;r<3;r++)for(let a of[-1,1])t.box(s[r+1],[a*.48,-.02,(r-1)*.2],[.03,.5,.1],{rad:.012,g:.5});t.box("#ffe98a",[0,.29,0],[.8,.05,.6],{rad:.02,g:2});for(let[r,a,o]of[[-.22,.05,"#ff7fd0"],[.05,.1,"#8ff0ff"],[.25,-.04,"#b6ff7a"]])t.sph(o,[r,.33,a],.1,{g:1.6});for(let r of[.41,-.41]){t.cyl("#fff",[0,-.02,r],.19,.19,.03,{r:[Math.PI/2,0,0],seg:18});for(let a=0;a<5;a++){let o=a/5*Hr+Math.PI/2;t.limb("#ff8a1f",[0,-.02,r*1.03],[Math.cos(o)*.13,-.02+Math.sin(o)*.13,r*1.03],.055,.012,{seg:5})}}for(let r of[-1,1])t.tube("#e9d6a6",[[r*.5,.16,-.14],[r*.6,.05,0],[r*.5,.16,.14]],.022,{seg:7,rs:5});return e.box("#2fa8f0",[0,.05,.36],[1.02,.13,.82],{rad:.05,rs:2,g:.4}),e.box(n,[0,.12,.36],[.7,.05,.5],{rad:.02}),{base:t.build(),lid:e.build()}}var ql={};function C2(i,t){let e=i+t;if(ql[e])return ql[e];let n=$u[i](t),s=Yu(t,n.eyes),r={};for(let a of["kart","tor","head","s1","s2"])r[a]=n[a].build();r.fw=Wl(t,.63,n.hub).build(),r.rw=Wl(t,.7,n.hub).build(),r.steer=qu(t,n.grip).build(),r.armL=Xl(t,1,n.arm).build(),r.armR=Xl(t,-1,n.arm).build();for(let a in s)r["e_"+a]=s[a].build();return ql[e]={d:n,G:r}}var td,$l=()=>td||(td=Gl({shininess:60})),Oo={},Un=(i,t,e)=>i<t?t:i>e?e:i,pn=class{constructor(t,e){this.k=t,this.c=e,this.x=0,this.v=0}step(t,e){return this.v+=((t-this.x)*this.k-this.v*this.c)*e,this.x+=this.v*e,this.x}};function ed(i,{quality:t=2}={}){let{d:e,G:n}=C2(i,t),s=Gl(),r=s.userData.u,a=new ln,o=new ln,c=(Z,ot,$)=>{let wt=new ae(Z,s);return wt.castShadow=t>1,$&&wt.position.set(...$),ot.add(wt),wt};a.add(o),a.name="racer-"+i;let l=c(n.kart,o),h=c(n.steer,o,[0,.3,.78]),f=c(n.fw,h,[0,-.1,0]),u=c(n.rw,o,[0,.2,-.72]),p=c(n.tor,o,e.seat),m=c(n.head,p,e.neck),x={head:m,tor:p,kart:o},g=c(n.s1,x[e.s1In],e.s1At),d=c(n.s2,x[e.s2In],e.s2At),S=c(n.armL,p,[e.sh[0],e.sh[1],e.sh[2]]),_=c(n.armR,p,[-e.sh[0],e.sh[1],e.sh[2]]),y=c(n.e_open,m,[0,e.eyes.y,e.eyes.z]);y.castShadow=!1;let b=null,M=null,w=new pn(130,13),A=new pn(150,13),v=new pn(90,14),E=new pn(320,15),R=new pn(110,15),N=new pn(60,12),H=new pn(130,7),T=new pn(130,7),P=new pn(90,6),O=new pn(90,6),V=new pn(130,16),X=new pn(40,12),q=Math.random()*10,L=1+Math.random()*3,B=0,z=0,U=0,D=0,Y=0,J=0,et=0,it=0,rt=0,lt=0,St=Math.random()*6,k={speed:0,speedN:0,steer:0,drift:0,driftLevel:0,boost:0,vy:0,spin:0};function ct(Z,ot){if(Z=Math.min(Z||0,.05),Z<=0)return;let $=Object.assign({},k,ot);q+=Z;let wt=Un($.speedN,0,1.4),pt=$.spin>0&&$.spin<1?$.spin:0,I=$.event;I==="hop"&&(E.v+=3.2,H.v-=6),I==="land"&&(E.v-=5,H.v+=9,P.v+=7,A.v+=1),I==="boost"&&(A.v-=3.4,E.v-=2,Y=1,H.v+=10,P.v+=8),I==="hit"&&(E.v-=5,lt=.5),I==="throw"&&(z=.45),I==="cheer"&&(U=1.8),I==="sad"&&(D=1.8),z=Math.max(0,z-Z),U=Math.max(0,U-Z),D=Math.max(0,D-Z),Y=Math.max(0,Y-Z),lt=Math.max(0,lt-Z*3);let C=U>0||$.finished&&$.place<=3,Q=!C&&(D>0||$.finished&&$.place>3),ht=Math.ceil(Z/.012),at=Z/ht,st=Un(($.speed-J)/Z,-40,40),Et=Un(($.vy-et)/Z,-80,80);J=$.speed,et=$.vy;let ft=Math.sign($.drift),yt=$.steer*.07*wt-(ft?ft*.1:0),Ct=-st*.004-$.boost*.13+($.air?Un(-$.vy*.03,-.32,.32):0),Gt=-ft*(.34+.12*$.steer*ft)-$.steer*.09*wt,ut=C?1:$.air?.55:0;for(let Ae=0;Ae<ht;Ae++)w.step(yt,at),A.step(Ct,at),v.step(Gt,at),R.step($.steer*.34*(.4+wt*.6)+ft*.3,at),N.step(Q?.55:$.boost*-.12,at),V.step(ut,at),X.step(Q?1:0,at),E.step($.boost*-.06,at),H.step(Un(st*.03-wt*.35-$.boost*.6-Et*.004-$.vy*.05,-1.4,1.2),at),T.step(-w.v*.18-R.v*.12+$.steer*.35*wt,at),P.step(Un(st*.03-$.vy*.06+wt*.12,-1.2,1.2),at),O.step(R.v*.15+$.steer*.5*wt+ft*.4,at);St+=Z*(6+34*wt);let ie=$.air?0:wt*.009,jt=Math.sin(q*2.4),kt=Un(1+E.x*.6,.6,1.4),Ft=1/Math.sqrt(kt),Pt=pt?1-Math.pow(1-pt,2.2):0,Vt=pt?Math.sin(Math.min(1,pt*1.25)*Math.PI):0;o.scale.set(Ft*(1-$.boost*.03),kt*(pt?1+Math.sin(pt*Math.PI*6)*.07*(1-pt):1),Ft*(1+$.boost*.07)),o.position.y=Math.abs(Math.sin(St))*ie+Vt*.75+(ft?Math.abs(Math.sin(q*22))*.012*(1+$.driftLevel):0)+(C&&!$.speed?Math.abs(Math.sin(q*6.5))*.13:0),o.rotation.set(A.x+Math.sin(St*.7)*ie*.7+Vt*.3,v.x+Pt*Math.PI*4,w.x+Math.sin(St*.53)*ie*1.2+(pt?Math.sin(pt*Math.PI*5)*.22*(1-pt):0)),B=(B+$.speed*Z/.2)%6283.185,u.rotation.x=f.rotation.x=B;let se=Un($.steer*.42-ft*.5,-.6,.6);h.rotation.y=-se;let Te=Math.sin(q*(3+wt*9)*(.6+.4*e.bob))*.012*(1+wt);p.rotation.set(-A.x*.6+$.boost*.14+X.x*.22+($.air?-.1:0),-R.x*.18,R.x*.62-w.x*.5+(C?Math.sin(q*6.5)*.13:0)),p.scale.y=1+jt*.014+Te,p.position.y=e.seat[1]+($.air?.05:0)+(C?Math.abs(Math.sin(q*6.5))*.05:0),m.rotation.set(N.x+A.x*-.35+(C?-.18:0)+Math.sin(q*1.7)*.02,-R.x*.75+Math.sin(q*.9)*.05*(1-Math.min(1,wt))+(Q?Math.sin(q*3.2)*.2:0),-R.x*.3+(C?Math.sin(q*6.5+.6)*.16:0)+(pt?Math.sin(q*26)*.16:0)),m.position.y=e.neck[1]+Te;let Ht=Math.sin(q*13),xt=pt?1:0,W=z>0?Math.sin((1-z/.45)*Math.PI):0,Mt=V.x;S.rotation.set(-Mt*1.75-se*.12+(C?Ht*.22:0)-xt*(1.5+Ht*.6)+X.x*.12,-se*.2,-Mt*.35-xt*.6),_.rotation.set(-Mt*($.air&&!C?.5:1.75)+se*.12-(C?Ht*.22:0)-xt*(1.5-Ht*.6)-W*2.3+X.x*.12,-se*.2-W*.3,Mt*.35+xt*.6+W*.25);let bt=e.sec.s1,zt=e.sec.s2,Dt=Ae=>Un(Ae,-1.1,1.1);g.rotation.set(Dt(H.x*bt[0]*.55),0,Dt(T.x*bt[1])),e.beak?g.rotation.x=e.beak*(Un(Math.abs(H.x)*.16,0,.22)+(C?.28+Ht*.16:0)+(pt||$.air?.42:0)+$.boost*.25+(z?.3:0)):g.position.y=e.s1At[1]+Un((-Et*9e-4+Math.abs(E.v)*.012)*bt[2],0,.1)+(pt?Vt*.16*bt[2]:0),e.hat&&C&&(g.position.y+=.06+Ht*.04,g.rotation.z+=Ht*.12),d.rotation.set(Dt(P.x*zt[0]*.6),Dt(O.x*zt[1]*.7),Dt(-O.x*zt[2]*.5)),e.s2In==="kart"&&(d.position.y=e.s2At[1]+Math.sin(q*9)*.008*(1+wt)+Un(Math.abs(E.v)*.02,0,.12)+Vt*.2),e.wag&&(d.rotation.z+=Math.sin(q*(C?26:9+8*Y))*(Q?.05:.42+(C?.25:0))),e.tail&&(d.rotation.z+=Math.sin(q*2.1)*.22,d.rotation.x+=Math.sin(q*1.6)*.1),L-=Z,L<-.11&&(L=1.4+Math.random()*3.6);let fe=pt||$.event==="hit"?"x":C||Y>.3?"happy":L<0||Q?"closed":"open";y.geometry!==n["e_"+fe]&&(y.geometry=n["e_"+fe]);let ue=$.dark||$.air?1.14:1;if(y.scale.set(ue,ue,1),M!==($.item||null)&&(b&&(o.remove(b),b=null),M=$.item||null,M&&t>0&&(b=Zl(M),b.scale.setScalar(.01),o.add(b))),b){let Ae=b.scale.x+(.5-b.scale.x)*Math.min(1,Z*10);b.scale.setScalar(Ae),b.position.set(-.62,1.2+Math.sin(q*3)*.05,-.72),b.rotation.y=q*1.6}it+=(($.invincible?1:0)-it)*Math.min(1,Z*8),rt+=(($.dark?1:0)-rt)*Math.min(1,Z*6),r.uT.value=q,r.uInv.value=it*.75,r.uDark.value=rt,r.uFlash.value=lt}return ct(.016,k),{group:a,body:o,update:ct,dispose(){s.dispose(),a.removeFromParent()}}}function Zl(i,t=2){let e=Oo[i+t]||(Oo[i+t]=Ku(i,t)),n=new Le,s=new ae(e,$l());return s.castShadow=!0,n.add(s),n.name="item-"+i,n.userData.update=r=>{if(i==="chinelo")s.rotation.x=r*13,s.rotation.z=Math.sin(r*5)*.25;else if(i==="coco")s.rotation.x=r*11;else if(i==="jaca"){let a=1+Math.sin(r*4)*.05;s.scale.set(1/a,a,1/a)}else if(i==="pamonha"){let a=1+Math.abs(Math.sin(r*9))*.1;s.scale.set(a,a,a)}else i==="frevo"||i==="guarda"?(s.rotation.y=r*3,s.rotation.z=Math.sin(r*4)*.18):(s.rotation.y=r*1.5,s.position.y=Math.sin(r*3)*.05)},n}function nd(i=2){let t=Oo["box"+i]||(Oo["box"+i]=ju(i)),e=new Le,n=new ae(t.base,$l()),s=new ae(t.lid,$l()),r=Math.random()*6;return n.castShadow=!0,e.add(n),n.add(s),s.position.set(0,.3,-.36),e.name="itembox",e.userData.update=a=>{a+=r,n.rotation.set(Math.sin(a*1.7)*.1,a*1.35,Math.cos(a*1.3)*.1),n.position.y=.95+Math.sin(a*2.3)*.1;let o=Math.max(0,Math.sin(a*2.3));s.rotation.x=-.18-o*o*.4},e.userData.update(0),e}var Yl;function id(){Yl=Yl||new Mi(1.75,32,20);let i=new ye({transparent:!0,depthWrite:!1,side:ge,uniforms:{t:{value:0},a:{value:new Lt("#ff5a4a")},b:{value:new Lt("#ffe23d")}},vertexShader:"varying vec3 n,v,p; void main(){ p=normalize(position); n=normalize(normalMatrix*normal); vec4 q=modelViewMatrix*vec4(position,1.); v=normalize(-q.xyz); gl_Position=projectionMatrix*q; }",fragmentShader:`uniform float t; uniform vec3 a,b; varying vec3 n,v,p; void main(){ float f=pow(1.-abs(dot(n,v)),2.2); float s=step(0.,sin(atan(p.z,p.x)*5.+t*1.5)); float top=smoothstep(-.1,.75,p.y);
      float w=.5+.5*sin(p.y*9.-t*5.); vec3 c=mix(a,b,s); c=mix(c,vec3(1.),f*.6); gl_FragColor=vec4(c, f*.75+top*.34+w*.05); }`}),t=new ae(Yl,i);t.position.y=.95,t.scale.y=.92,t.renderOrder=5;let e=new Le;return e.add(t),e.userData.update=n=>{i.uniforms.t.value=n;let s=1+Math.sin(n*6)*.02;t.scale.set(s,.92/s,s)},e.userData.dispose=()=>i.dispose(),e}function Kl(i){let t=i>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var Si=(i,t,e)=>i+(t-i)*e,Gr=(i,t,e)=>i<t?t:i>e?e:i,We=(i,t,e)=>(e=Gr((e-i)/(t-i),0,1),e*e*(3-2*e));function Vr(i,t){let e=Math.imul(i,374761393)+Math.imul(t,668265263);return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296}function Hi(i,t){let e=Math.floor(i),n=Math.floor(t),s=i-e,r=t-n,a=s*s*(3-2*s),o=r*r*(3-2*r);return Si(Si(Vr(e,n),Vr(e+1,n),a),Si(Vr(e,n+1),Vr(e+1,n+1),a),o)}var sd=new Map,Ot=i=>{if(i&&i.isColor)return i;let t=sd.get(i);return t||sd.set(i,t=new Lt(i)),t},ce=(i,t,e)=>new Lt().copy(Ot(i)).lerp(Ot(t),e);function fn(i){i.computeBoundingBox();let t=i.attributes.position.array,e=i.attributes.normal.array,n=i.boundingBox,s=t.length/3,r=i.index?Array.from(i.index.array):Array.from({length:s},(a,o)=>o);return{p:t,n:e,uv:i.attributes.uv&&i.attributes.uv.array,ix:r,cnt:s,y0:n.min.y,yh:Math.max(1e-6,n.max.y-n.min.y)}}var Ql=i=>{let t=i.index?i.toNonIndexed():i;return t.computeVertexNormals(),t},rd=(i,t)=>{let e=new Fr(i,t);return e.setAttribute("normal",new xe(e.attributes.position.array.slice(),3)),e},gt={box:fn(new Vn(1,1,1).translate(0,.5,0)),cyl:fn(new yi(1,1,1,8).translate(0,.5,0)),cyl6:fn(new yi(1,1,1,6,1,!0).translate(0,.5,0)),trunk:fn(new yi(.6,1,1,6,1,!0).translate(0,.5,0)),cone:fn(new Ir(1,1,8).translate(0,.5,0)),cone4:fn(Ql(new Ir(Math.SQRT1_2,1,4,1).rotateY(Math.PI/4).translate(0,.5,0))),ball:fn(rd(1,1)),ball0:fn(rd(1,0)),rock:fn(Ql(new Fr(1,0))),dome:fn(new Mi(1,9,3,0,Math.PI*2,0,Math.PI/2)),disc:fn(new ho(1,14).rotateX(-Math.PI/2)),quad:fn(new un(1,1)),tri:fn((()=>{let i=new Qt;return i.setAttribute("position",new At([-.5,1,0,0,0,0,.5,1,0],3)),i.setAttribute("normal",new At([0,0,1,0,0,1,0,0,1],3)),i})()),prism:fn(Ql((()=>{let i=new Lr;return i.moveTo(-.5,0),i.lineTo(.5,0),i.lineTo(0,1),i.closePath(),new fo(i,{depth:1,bevelEnabled:!1}).translate(0,0,-.5)})())),leaf:fn((()=>{let i=new un(1,1,2,4).rotateX(-Math.PI/2).translate(0,0,.5),t=i.attributes.position;for(let e=0;e<t.count;e++){let n=t.getZ(e),s=t.getX(e);t.setX(e,s*Math.sin(Math.PI*Math.pow(n*.94+.05,.7))),t.setY(e,.35*Math.sin(n*2.2)-1*n*n*n*.75-Math.abs(s)*.28)}return i.computeVertexNormals(),i})())},jl=class{constructor(t){this.p=[],this.n=[],this.c=[],this.w=[],this.i=[],this.uv=t?[]:null}geo(){let t=new Qt;return t.setAttribute("position",new At(this.p,3)),t.setAttribute("normal",new At(this.n,3)),t.setAttribute("color",new At(this.c,3)),t.setAttribute("sway",new At(this.w,1)),this.uv&&t.setAttribute("uv",new At(this.uv,2)),t.setIndex(this.i),t.computeBoundingSphere(),t.boundingSphere.radius+=1.5,t}},Jl=new le,ad=new Be,P2=new yn,I2=new G,L2=new G,Jn=class{constructor(t,e,n,s=12){this.track=t,this.q=e,this.r=Kl(n),this.group=new ln,this.time={value:0},this.K=s,this.b={},this.cur=-1,this.disp=[],this.tick=[],this.occ=[],this.den=[.38,.7,1][e]||1;let r=this.time,a=(o,c)=>(o.onBeforeCompile=l=>{l.uniforms.uT=r,l.vertexShader=`attribute float sway; uniform float uT; varying float vPul;
`+l.vertexShader.replace("#include <begin_vertex>",c?`#include <begin_vertex>
 vPul = 1.0 - sway * (0.5 + 0.5 * sin(uT * 5.0 + position.x * 0.7 + position.z * 0.9 + position.y*.4));`:`#include <begin_vertex>
 vPul=1.0; if (sway > 0.0) { transformed.x += sin(uT * 1.7 + position.x * 0.13 + position.z * 0.2) * sway; transformed.z += cos(uT * 1.3 + position.x * 0.17) * sway * 0.7; }
           else if (sway < 0.0) { transformed.y += abs(sin(uT * (4.5 + floor(-sway) * .37) + floor(-sway) * 1.7)) * fract(-sway) ; }`),l.fragmentShader=`varying float vPul;
`+l.fragmentShader.replace("#include <normal_fragment_begin>","vec3 normal = normalize(vNormal); vec3 nonPerturbedNormal = normal; float faceDirection = 1.0;").replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb *= vPul;`)},o.customProgramCacheKey=()=>c?"g":"s",this.own(o));this.mat={solid:a(new In({vertexColors:!0,side:ge}),!1),glow:a(new Ze({vertexColors:!0,side:ge}),!0)}}own(t){return this.disp.push(t),t}near(t,e){let n=1e18,s=0,r=this.track.samples;for(let a=0;a<r.length;a+=2){let o=(r[a].x-t)**2+(r[a].z-e)**2;o<n&&(n=o,s=a)}return[Math.sqrt(n),r[s]]}chunkOf(t){return Math.floor((t%1+1)%1*this.K)%this.K}at(t,e){return this.cur=this.chunkOf(this.near(t,e)[1].s),this}bucket(t){let e=t+"|"+(t==="sign"&&this.cur!=="far"&&this.cur!=="x"?this.cur/3|0:this.cur);return this.b[e]||(this.b[e]=new jl(t==="sign"||t==="win"))}free(t,e,n){if(this.near(t,e)[0]<15.5+n)return!1;for(let s of this.occ)if((s[0]-t)**2+(s[1]-e)**2<(s[2]+n)**2)return!1;return!0}claim(t,e,n){return this.free(t,e,n)?(this.occ.push([t,e,n]),!0):!1}add(t,e,n,s,r,a,o,c,l={}){ad.setFromEuler(P2.set(l.rx||0,l.ry||0,l.rz||0,"YXZ")),Jl.compose(I2.set(e,n,s),ad,L2.set(r,a,o)),this.root&&Jl.premultiply(this.root);let h=this.bucket(l.bk||l.uv?l.bk||"sign":l.glow?"glow":"solid"),f=h.p.length/3,u=Jl.elements,p=Ot(c),m=l.top?Ot(l.top):p,x=l.sway||0,g=1/r,d=1/a,S=1/o;for(let _=0;_<t.cnt;_++){let y=t.p[_*3],b=t.p[_*3+1],M=t.p[_*3+2];h.p.push(u[0]*y+u[4]*b+u[8]*M+u[12],u[1]*y+u[5]*b+u[9]*M+u[13],u[2]*y+u[6]*b+u[10]*M+u[14]);let w=t.n[_*3]*g*g,A=t.n[_*3+1]*d*d,v=t.n[_*3+2]*S*S,E=u[0]*w+u[4]*A+u[8]*v,R=u[1]*w+u[5]*A+u[9]*v,N=u[2]*w+u[6]*A+u[10]*v,H=Math.hypot(E,R,N)||1;h.n.push(E/H,R/H,N/H);let T=(b-t.y0)/t.yh;h.c.push(Si(p.r,m.r,T),Si(p.g,m.g,T),Si(p.b,m.b,T)),h.w.push(l.swayTip?l.swayTip*(t===gt.leaf?M:T):x),l.uv&&h.uv.push(Si(l.uv[0],l.uv[2],t.uv[_*2]),Si(l.uv[1],l.uv[3],t.uv[_*2+1]))}for(let _ of t.ix)h.i.push(f+_);return this}put(t,e,n,s,r,a=1){this.at(t,n);let o=this.root;return this.root=new le().compose(new G(t,e,n),new Be().setFromEuler(new yn(0,s,0)),new G(a,a,a)),r(this),this.root=o,this}box(t,e,n,s,r,a,o,c){return this.add(gt.box,t,e,n,s,r,a,o,c)}cyl(t,e,n,s,r,a,o){return this.add(gt.cyl,t,e,n,s,r,s,a,o)}ball(t,e,n,s,r,a){return this.add(this.q?gt.ball:gt.ball0,t,e,n,s,s,s,r,a)}sign(t,e,n,s,r,a,o={}){return this.add(gt.quad,t,e,n,s,r,1,o.color||"#fff",{...o,uv:this.atlas.uv[a]})}tube(t,e,n,s,r,a,o,c,l={}){let h=s-t,f=r-e,u=a-n,p=Math.hypot(h,f,u),m=Object.assign({},l,{ry:Math.atan2(h,u),rx:Math.acos(Gr(f/p,-1,1))});return this.add(gt.cyl6,t,e,n,o,p,o,c,m)}makeAtlas(t,e){let n=document.createElement("canvas"),s=4,r=Object.keys(t),a=Math.max(1,Math.ceil(r.length/s)),o=a<=2?256:a<=4?512:1024;n.width=1024,n.height=o;let c=n.getContext("2d"),l={};r.forEach((f,u)=>{let p=u%s*256,m=(u/s|0)*128;c.save(),c.beginPath(),c.rect(p,m,256,128),c.clip(),c.translate(p,m),c.textAlign="center",c.textBaseline="middle",t[f](c,256,128),c.restore();let x=1.5;l[f]=[(p+x)/1024,1-(m+128-x)/o,(p+256-x)/1024,1-(m+x)/o]});let h=this.own(new Mn(n));h.colorSpace=Ue,h.anisotropy=4,this.atlas={uv:l,t:h},this.mat.sign=this.own(new Ze({map:h,vertexColors:!0,side:ge,alphaTest:.35}))}road(t){let e=this.track,n=e.n,s=this.K,r=this.own(new Mn(t.tex));r.wrapS=r.wrapT=Oi,r.colorSpace=Ue,r.anisotropy=8;let a=this.own(new In({map:r,vertexColors:!0}));this.roadMat=a,t.emissive&&(a.emissive=Ot(t.emissive),a.emissiveMap=r);let o=[-1,-.6,-.2,.2,.6,1],c=Math.round(e.length/t.texLen),l=Ot("#fff");for(let p=0;p<s;p++){let m=Math.ceil(p*n/s),x=Math.ceil((p+1)*n/s),g=[],d=[],S=[],_=[],y=[];for(let A=m;A<=x;A++){let v=e.samples[A%n];for(let E of o){let R=E*v.hw;g.push(v.x+v.rx*R,v.y+.02,v.z+v.rz*R);let N=t.color?t.color(v.s,R,v):l;d.push(N.r,N.g,N.b),S.push((E+1)/2,A/n*c),y.push(-v.slope*v.tx,1,-v.slope*v.tz)}}let b=o.length;for(let A=0;A<x-m;A++)for(let v=0;v<b-1;v++){let E=A*b+v;_.push(E,E+1,E+b,E+1,E+b+1,E+b)}let M=this.own(new Qt);M.setAttribute("position",new At(g,3)),M.setAttribute("normal",new At(y,3)),M.setAttribute("color",new At(d,3)),M.setAttribute("uv",new At(S,2)),M.setIndex(_);let w=new ae(M,a);w.receiveShadow=!0,w.matrixAutoUpdate=!1,this.group.add(w)}let h=Ot(t.shoulder),f=Ot(t.shoulder2||t.shoulder),u=Ot(t.skirt||t.shoulder2||t.shoulder);for(let p of[-1,1])for(let m=0;m<n;m++){let x=e.samples[m],g=e.samples[(m+1)%n];this.cur=this.chunkOf(x.s);let d=Math.abs(x.curv)>1/90||t.curbAlways,S=Ot(t.curb[m>>0&1]),_=t.shoulderPat?t.shoulderPat(m,p):null,y=_||(m&1?h:ce(h,f,.25)),b=(A,v,E,R,N,H=N)=>this.strip(x,g,p,A,v,E,R,N,H),M=d?.9:.35;if(b(0,.02,0,d?.1:.05,S),b(0,d?.1:.05,M,d?.1:.05,d?S:Ot(t.line||"#fff")),Array.isArray(y)){let A=(Nt-M)/y.length;y.forEach((v,E)=>b(M+E*A,.04,M+(E+1)*A,.04,Ot(v)))}else b(M,.04,Nt+.35,0,y,f);let w=t.skirtTo?Math.max(1.2,x.y-t.skirtTo(x)):2.6;b(Nt+.3,.04,Nt+(t.skirtTo?.35:1.4),-w,u,Ot(t.skirt2||u))}}strip(t,e,n,s,r,a,o,c,l,h="solid"){let f=this.bucket(h),u=f.p.length/3,p=(_,y,b,M)=>{let w=n*(_.hw+y);f.p.push(_.x+_.rx*w,_.y+b,_.z+_.rz*w),f.c.push(M.r,M.g,M.b),f.w.push(0)};p(t,s,r,c),p(t,a,o,l),p(e,a,o,l),p(e,s,r,c);let m=a-s,x=o-r,g=Math.hypot(m,x)||1,d=-x/g,S=m/g;S<0&&(d=-d,S=-S),S<.001&&(d=-Math.sign(x||1));for(let _=0;_<4;_++)f.n.push(t.rx*n*d,S,t.rz*n*d);n>0?f.i.push(u,u+1,u+2,u,u+2,u+3):f.i.push(u,u+2,u+1,u,u+3,u+2)}along(t,e,n,s=0,r=1){let a=Math.max(1,Math.round(this.track.length*(r-s)/t));for(let o=0;o<a;o++){let c=s+(r-s)*(o+.5)/a;for(let l of[-1,1]){let h=this.track.at(c),f=this.track.at(c,l*(h.hw+e));f.s=c,n(f,l,o,f.x,f.z,Math.atan2(-f.rx*l,-f.rz*l))}}}wallStrip(t,e,n,s=Nt+.4){let r=this.track.n;for(let a of[-1,1])for(let o=0;o<r;o++){let c=this.track.samples[o],l=this.track.samples[(o+1)%r],h=n(o,a);if(!h)continue;this.cur=this.chunkOf(c.s);let f=Ot(Array.isArray(h)?h[0]:h),u=Ot(Array.isArray(h)?h[1]:h);this.strip(c,l,a,s,-.1,s,t,f,u),this.strip(c,l,a,s,t,s+e,t,u,u),this.strip(c,l,a,s+e,t,s+e,-.8,u,f)}}led(t,e,n=Nt+.36,s=.16){let r=this.track.samples,a=r.length;for(let o of[-1,1])for(let c=0;c<a;c++){let l=r[c],h=r[(c+1)%a],f=Ot(e(c,o));this.cur=this.chunkOf(l.s),this.strip(l,h,o,n,t-s,n,t,f,f,"glow"),this.strip(l,h,o,n,t,n+s,t,f,f,"glow")}}lightAt(t,e,n,s){for(let r of t){let a=((r.x-e)**2+(r.z-n)**2)/(r.r*r.r);if(a<5){let o=Math.exp(-a)*r.i;s.r+=r.c.r*o,s.g+=r.c.g*o,s.b+=r.c.b*o}}return s}rain(t,e,n=.35){let s=[],r=[],a=this.r;for(let l=0;l<t;l++){let h=a()*44,f=a()*26,u=a()*44;s.push(h,f,u,h,f,u),r.push(0,1)}let o=this.own(new Qt);o.setAttribute("position",new At(s,3)),o.setAttribute("e",new At(r,1));let c=new no(o,this.own(new ye({transparent:!0,depthWrite:!1,blending:Hn,uniforms:{uT:this.time,c:{value:Ot(e)},a:{value:n}},vertexShader:"attribute float e; uniform float uT; varying float v; void main(){ vec3 b=vec3(44.,26.,44.); vec3 o=cameraPosition-b*.5; vec3 p=o+mod(position+vec3(uT*3.,-uT*34.,0.)-o,b); p+=e*vec3(-.09,1.15,0.); v=1.-e; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }",fragmentShader:"uniform vec3 c; uniform float a; varying float v; void main(){ gl_FragColor=vec4(c,a*(.25+v*.75)); }"})));c.frustumCulled=!1,this.group.add(c)}wet(t){let e=[],n=[],s=[],r=[],a=[];t.forEach((l,h)=>{for(let[u,p]of[[-1,0],[1,0],[1,1],[-1,1]])e.push(l.x,l.y,l.z),n.push(u,p),s.push(l.c.r*l.i,l.c.g*l.i,l.c.b*l.i),r.push(l.w,l.len);let f=h*4;a.push(f,f+1,f+2,f,f+2,f+3)});let o=this.own(new Qt);o.setAttribute("position",new At(e,3)),o.setAttribute("q",new At(n,2)),o.setAttribute("color",new At(s,3)),o.setAttribute("w",new At(r,2)),o.setIndex(a);let c=new ae(o,this.own(new ye({transparent:!0,depthWrite:!1,side:ge,blending:Hn,uniforms:{uT:this.time},vertexShader:"attribute vec2 q,w; attribute vec3 color; varying vec2 vQ; varying vec3 vC,vP; void main(){ vec2 d=cameraPosition.xz-position.xz; float l=length(d); d/=max(l,.01); vec3 p=position; p.xz+=d*(q.y*min(w.y,l*.75))+vec2(-d.y,d.x)*q.x*w.x; vQ=q; vC=color*smoothstep(150.,60.,l)*smoothstep(4.,14.,l); vP=p; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }",fragmentShader:"uniform float uT; varying vec2 vQ; varying vec3 vC,vP; void main(){ float x=1.-abs(vQ.x); float n=.62+.38*sin(vP.z*2.1+sin(vP.x*1.7)*2.+uT*2.)*sin(vP.x*1.9+vP.z*.6-uT); float a=x*x*smoothstep(0.,.12,vQ.y)*pow(1.-vQ.y,1.3)*n; gl_FragColor=vec4(vC*a,1.); }"})));c.frustumCulled=!1,c.renderOrder=2,this.group.add(c)}flies(t,e,n=90){let s=this.own(new Qt),r=[];t.forEach(()=>r.push(this.r(),this.r(),this.r())),s.setAttribute("position",new At(t.flat(),3)),s.setAttribute("sd",new At(r,3));let a=new vi(s,this.own(new ye({transparent:!0,depthWrite:!1,blending:Hn,uniforms:{uT:this.time,c:{value:Ot(e)},z:{value:n}},vertexShader:"attribute vec3 sd; uniform float uT,z; varying float a; void main(){ vec3 p=position+vec3(sin(uT*(.3+sd.x*.5)+sd.y*20.)*2.5,sin(uT*(.5+sd.y)+sd.z*9.)*1.1,cos(uT*(.3+sd.z*.5)+sd.x*20.)*2.5); a=pow(.5+.5*sin(uT*(1.+sd.x*2.)+sd.z*30.),2.); vec4 m=modelViewMatrix*vec4(p,1.); gl_Position=projectionMatrix*m; gl_PointSize=clamp(z*(.6+sd.y)/-m.z,1.5,16.); }",fragmentShader:"uniform vec3 c; varying float a; void main(){ float d=length(gl_PointCoord-.5)*2.; float k=max(0.,1.-d); gl_FragColor=vec4(mix(c,vec3(1.),k*k*.7)*k*k*a*1.6,1.); }"})));a.frustumCulled=!1,this.group.add(a)}terrain(t,e,{size:n=620,cell:s=9,cx:r=0,cz:a=0,blend:o=34}={}){this.q||(s*=1.35);let c=Math.round(n/s);s=n/c;let l=this.track.samples,h=new Float32Array((c+1)**2),f=new Float32Array(h.length),u=r-n/2,p=a-n/2;for(let _=0;_<=c;_++)for(let y=0;y<=c;y++){let b=u+y*s,M=p+_*s,w=0,A=0,v=1e18,E=9;for(let N=0;N<l.length;N+=2){let H=(l[N].x-b)**2+(l[N].z-M)**2;H<v&&(v=H,E=l[N].hw);let T=1/(H*H*H+1);w+=T,A+=T*l[N].y}v=Math.sqrt(v),f[_*(c+1)+y]=v;let R=E+Nt+s*1.2;h[_*(c+1)+y]=Si(A/w-.75,t(b,M,A/w,v),We(R,R+o,v))}this.ground=(_,y)=>{let b=Gr((_-u)/s,0,c-.001),M=Gr((y-p)/s,0,c-.001),w=b|0,A=M|0,v=b-w,E=M-A,R=A*(c+1)+w,N=h;return v+E<1?N[R]+(N[R+1]-N[R])*v+(N[R+c+1]-N[R])*E:N[R+c+2]+(N[R+c+1]-N[R+c+2])*(1-v)+(N[R+1]-N[R+c+2])*(1-E)};let m=[],x=[],g=[];for(let _=0;_<=c;_++)for(let y=0;y<=c;y++){let b=_*(c+1)+y,M=u+y*s,w=p+_*s;m.push(M,h[b],w);let A=e(M,w,h[b],f[b],Hi(M*.05,w*.05),Vr(y,_));x.push(A.r,A.g,A.b),y<c&&_<c&&g.push(b,b+c+1,b+1,b+1,b+c+1,b+c+2)}let d=this.own(new Qt);d.setAttribute("position",new At(m,3)),d.setAttribute("color",new At(x,3)),d.setIndex(g),d.computeVertexNormals();let S=new ae(d,this.own(new In({vertexColors:!0})));S.receiveShadow=!0,this.group.add(S),this.terrainMesh=S}sky(t,{sun:e,sunColor:n,sunSize:s=40,halo:r=.6,stars:a=0,moon:o}={}){let l=t.map(x=>[x[0],Ot(x[1])]),h={uSun:{value:(e||new G(0,1,0)).clone().normalize()},uSC:{value:Ot(n||"#fff")},uHalo:{value:r},uCos:{value:Math.cos(s/1e3)}},f=this.own(new Mi(760,24,24)),u=f.attributes.position,p=[];for(let x=0;x<u.count;x++){let g=u.getY(x)/760,d=0;for(;d<l.length-2&&g>l[d+1][0];)d++;let S=l[d][1].clone().lerp(l[d+1][1],Gr((g-l[d][0])/(l[d+1][0]-l[d][0]),0,1));p.push(S.r,S.g,S.b)}f.setAttribute("color",new At(p,3));let m=new ae(f,this.own(new ye({side:en,depthWrite:!1,depthTest:!1,uniforms:h,vertexShader:"attribute vec3 color; varying vec3 vC; varying vec3 vD; void main(){ vC=color; vD=position; vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.); gl_Position=p.xyww; }",fragmentShader:`varying vec3 vC; varying vec3 vD; uniform vec3 uSun,uSC; uniform float uHalo,uCos; void main(){ float d=max(dot(normalize(vD),uSun),0.); vec3 c=vC+uSC*(pow(d,10.)*.35+pow(d,90.)*.6)*uHalo; c=mix(c,uSC,smoothstep(uCos-.0006,uCos+.0006,d)); gl_FragColor=vec4(c,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      }`})));if(m.frustumCulled=!1,m.renderOrder=-10,this.group.add(m),a){let x=[],g=[],d=Kl(7);for(let y=0;y<a;y++){let b=d()*6.283,M=.06+d()*.9,w=Math.sqrt(1-M*M);x.push(Math.cos(b)*w*700,M*700,Math.sin(b)*w*700),g.push(1+d()*d()*3)}let S=this.own(new Qt);S.setAttribute("position",new At(x,3)),S.setAttribute("sz",new At(g,1));let _=new vi(S,this.own(new ye({transparent:!0,depthWrite:!1,depthTest:!1,uniforms:{uT:this.time},vertexShader:"attribute float sz; uniform float uT; varying float a; void main(){ a=.55+.45*sin(uT*2.+position.x); gl_Position=(projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.)).xyww; gl_PointSize=sz; }",fragmentShader:"varying float a; void main(){ gl_FragColor=vec4(1.,.97,.88,a); }"})));_.frustumCulled=!1,_.renderOrder=-9,this.group.add(_)}}far(t){let e=this.cur,n=this.root;this.root=null,this.cur="far",t(this),this.cur=e,this.root=n}water(t,e,n,s,r,{deep:a,shallow:o,foam:c,shore:l,seg:h=40,amp:f=.5,glow:u=0}){let p=this.q===2?h:h>>1,m=this.own(new un(n,s,p,p).rotateX(-Math.PI/2)),x=new ae(m,this.own(new ye({fog:!0,transparent:!1,uniforms:{...Nl.clone(_t.fog),uD:{value:Ot(a)},uS:{value:Ot(o)},uF:{value:Ot(c)},uShore:{value:l===void 0?1e5:l},uA:{value:f},uG:{value:u},uT:{value:0}},vertexShader:`uniform float uT,uA; varying vec3 vW; varying float vH;
      #include <fog_pars_vertex>
      void main(){ vec3 p=(modelMatrix*vec4(position,1.)).xyz; float h=sin(p.x*.09+uT*1.1)*.5+sin(p.z*.13+uT*1.5+p.x*.04)*.5; p.y+=h*uA; vH=h; vW=p; vec4 mvPosition=viewMatrix*vec4(p,1.); gl_Position=projectionMatrix*mvPosition;
      #include <fog_vertex>
      }`,fragmentShader:`uniform vec3 uD,uS,uF; uniform float uT,uShore,uG; varying vec3 vW; varying float vH;
      #include <fog_pars_fragment>
      void main(){ vec2 q=vW.xz; float n=sin(q.x*.55+sin(q.y*.42+uT)*1.6+uT*.6)*sin(q.y*.61+sin(q.x*.37-uT*.8)*1.7); float n2=sin(q.x*1.3+uT*1.2+sin(q.y*.9)*2.)*sin(q.y*1.15-uT); float k=clamp(vH*.35+.45+n*.12,0.,1.); float sh=uShore-q.y; /* dist\xE2ncia da areia (praia em z=uShore) */
      float near=uShore>9e4?0.:exp(-max(sh,0.)*.045); vec3 c=mix(uD,uS,clamp(k*.55+near*.75,0.,1.)); vec3 V=normalize(cameraPosition-vW); float sp=smoothstep(.80,.97,n*.6+n2*.5)*(1.-near*.5); c+=uF*sp*(.35+uG);
      if(uShore<9e4){ float w=sh+sin(q.x*.16+uT*.5)*2.2+sin(q.x*.41)*.8; float b=fract((w+uT*2.2)/17.); float f=smoothstep(.86,.94,b)*(1.-smoothstep(.96,1.,b))*smoothstep(60.,6.,w)*step(.0,w); f=max(f,smoothstep(3.4+sin(uT*.8)*1.4,1.,w)); c=mix(c,uF,clamp(f*(.75+.25*n2),0.,1.)); }
      c=mix(c,uS*1.15,pow(1.-abs(V.y),5.)*.45); gl_FragColor=vec4(c,1.);
      #include <colorspace_fragment>
      #include <fog_fragment>
      }`})));return x.material.uniforms.uT=this.time,x.position.set(t,r,e),this.group.add(x),x}pads(t,e,n,s){let r=this.track,a=[],o=[],c=[],l=[],h=(m,x,g,d,S,_)=>{let b=a.length/3;for(let M=0;M<=4;M++){let w=M/4,A=m+x*w/r.length;for(let v of[-.5,.5]){let E=r.at(A,g+v*d);a.push(E.x,E.y+S(w),E.z),o.push(v+.5,w*x/3.5),l.push(_)}if(M<4){let v=b+M*2;c.push(v,v+1,v+2,v+1,v+3,v+2)}}};for(let m of r.boosts){h(m.s,m.len,m.lat,m.w,()=>.1,0);for(let x of[-1,1]){this.cur=this.chunkOf(m.s);for(let g=0;g<4;g++){let d=r.at(m.s+m.len*(g+.5)/4/r.length,m.lat+x*(m.w/2+.14));this.add(gt.box,d.x,d.y-.05,d.z,.28,.24,m.len/4+.05,e,{glow:1,ry:d.heading,sway:.4})}}}for(let m of r.ramps){h(m.s,m.len,m.lat,m.w,_=>m.h*_+.06,1),this.cur=this.chunkOf(m.s);let x=r.at(m.s,m.lat),g=4;for(let _ of[-1,1])for(let y=0;y<g;y++){let b=m.s+m.len*y/g/r.length,M=m.s+m.len*(y+1)/g/r.length,w=r.at(b,m.lat+_*m.w/2),A=r.at(M,m.lat+_*m.w/2);this.face([w.x,w.y,w.z],[A.x,A.y,A.z],[A.x,A.y+m.h*(y+1)/g+.05,A.z],[w.x,w.y+m.h*y/g+.05,w.z],y&1?n:s)}let d=r.at(m.s+m.len/r.length,m.lat-m.w/2),S=r.at(m.s+m.len/r.length,m.lat+m.w/2);this.face([d.x,d.y,d.z],[S.x,S.y,S.z],[S.x,S.y+m.h+.05,S.z],[d.x,d.y+m.h+.05,d.z],ce(n,"#000",.5))}let f=this.own(new Qt);f.setAttribute("position",new At(a,3)),f.setAttribute("uv",new At(o,2)),f.setAttribute("kind",new At(l,1)),f.setIndex(c);let u=m=>({value:Ot(m)}),p=new ae(f,this.own(new ye({side:ge,uniforms:{uT:this.time,a:u(t),b:u(e),c:u(n),d:u(s)},vertexShader:"attribute float kind; varying float vK; varying vec2 vU; void main(){ vU=uv; vK=kind; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`uniform float uT; uniform vec3 a,b,c,d; varying vec2 vU; varying float vK; void main(){ float e=abs(vU.x-.5)*2.; float t=fract(vU.y+e*.45*(vK>.5?1.6:1.)-uT*(vK>.5?.6:2.4)); float s=smoothstep(.42,.47,t)*(1.-smoothstep(.93,.98,t)); vec3 q=vK>.5?mix(d,c,s):mix(a,b,s*(.75+.25*sin(uT*9.))); if(vK<.5) q=mix(q,b,smoothstep(.88,.92,e)); gl_FragColor=vec4(q,1.);
      #include <colorspace_fragment>
      }`})));p.frustumCulled=!1,this.group.add(p)}face(t,e,n,s,r){let a=this.bucket("solid"),o=a.p.length/3,c=Ot(r);a.p.push(...t,...e,...n,...s);let l=new G(e[0]-t[0],e[1]-t[1],e[2]-t[2]).cross(new G(s[0]-t[0],s[1]-t[1],s[2]-t[2])).normalize();for(let h=0;h<4;h++)a.n.push(l.x,Math.max(.2,l.y),l.z),a.c.push(c.r,c.g,c.b),a.w.push(0);a.i.push(o,o+1,o+2,o,o+2,o+3)}startLine(t="#fff",e="#16161d"){let n=this.track,s=n.samples[0],r=14,a=s.hw*2/r;this.cur=0;for(let o=0;o<3;o++)for(let c=0;c<r;c++){let l=(u,p)=>{let m=n.at(p/n.length,u);return[m.x,m.y+.045,m.z]},h=-s.hw+c*a,f=-1.8+o*1.2;this.face(l(h,f),l(h+a,f),l(h+a,f+1.2),l(h,f+1.2),c+o&1?t:e)}for(let o=0;o<8;o++){let c=n.at(-(6+o*4)/n.length,o&1?3:-3);this.add(gt.box,c.x,c.y+0,c.z,2.2,.05,.18,t,{ry:c.heading});for(let l of[-1,1])this.add(gt.box,c.x+Math.cos(c.heading)*1.1*l-Math.sin(c.heading)*.6,c.y,c.z-Math.sin(c.heading)*1.1*l-Math.cos(c.heading)*.6,.18,.05,1.2,t,{ry:c.heading})}}arrows(t,e,{min:n=1/42,h:s=1.5,glowBack:r}={}){let a=this.track,o=-99;for(let c=0;c<a.n;c++){let l=a.samples[c];if(Math.abs(l.curv)<n||c-o<5)continue;o=c;let h=l.curv>0?-1:1,f=a.at(l.s,h*(l.hw+Nt+1.1)),u=l.heading+Math.PI+h*.5;this.put(f.x,f.y,f.z,u,p=>{p.box(0,-.8,-.12,.2,s+1,.2,e),p.box(0,s-.1,-.09,3.2,1.7,.12,r||e),p.sign(0,s+.75,0,l.curv>0?3:-3,1.5,t)})}}fan(t,e,n,s,r,a){let o=this.r,c=1+(o()*7|0),l=-(c+.12+o()*.3),h=r[o()*r.length|0];this.put(t,e,n,s,f=>{let u={sway:l};f.add(gt.cyl6,0,0,0,.28,.9,.24,ce(h,"#000",.35),{...u,top:h}),f.add(gt.ball0,0,1.18,0,.27,.29,.27,a[o()*a.length|0],u),o()<.6&&f.add(gt.dome,0,1.24,0,.3,.28,.3,r[o()*r.length|0],u);let p=o()<.6?1:-.2;for(let m of[-1,1])f.box(m*.34,p>0?.75:.3,0,.12,.55,.12,h,u)})}build({farFog:t=!1}={}){for(let e in this.b){let[n,s]=e.split("|"),r=this.own(this.b[e].geo()),a=this.mat[n];if(s==="far"){let c=a;a=this.own(n==="glow"?new Ze({vertexColors:!0,side:ge,fog:t}):new In({vertexColors:!0,side:ge,fog:t})),n==="sign"&&(a=c),n==="win"&&(a=this.own(c.clone()),a.fog=!1)}let o=new ae(r,a);o.name=e,o.matrixAutoUpdate=!1,o.castShadow=n==="solid"&&s!=="far",o.receiveShadow=o.castShadow,this.group.add(o)}this.b={}}inst(t,e,n,s,r=1){let a=new Qs(this.own(t),this.own(e),n),o=new Le;a.frustumCulled=!1;let c=h=>{for(let f=0;f<n;f++)s(f,h,o),o.updateMatrix(),a.setMatrixAt(f,o.matrix);a.instanceMatrix.needsUpdate=!0};c(0);let l=0;return this.tick.push(h=>{l++%r===0&&c(h)}),this.group.add(a),a}loose(t){let e=this.b,n=this.cur,s=this.root;this.b={},this.cur="x",this.root=null,t(this);let r=this.b["solid|x"]||this.b["glow|x"];return this.b=e,this.cur=n,this.root=s,r.geo()}world(t){let{fog:e,background:n,envLight:s,sunDir:r,minimapColor:a}=t,o=s,c=new _o(o.sky,o.ground,o.hemi),l=new vo(o.sun,o.sunI);l.position.copy(r).multiplyScalar(200),this.group.add(c,l,l.target);let h=this;return{group:this.group,fog:e,background:n,envLight:s,sunDir:r,minimapColor:a,sun:l,ground:this.ground,update(f,u){h.time.value=u;for(let p of h.tick)p(u)},dispose(){h.group.parent&&h.group.parent.remove(h.group),h.disp.forEach(f=>f.dispose()),h.group.traverse(f=>f.isInstancedMesh&&f.dispose())}}}};function Kn(i,t=512,e=512){let n=document.createElement("canvas");return n.width=t,n.height=e,i(n.getContext("2d"),t,e,Kl(3)),n}function od(i,t,e,n,s,r){i.beginPath(),i.moveTo(t+r,e),i.arcTo(t+n,e,t+n,e+s,r),i.arcTo(t+n,e+s,t,e+s,r),i.arcTo(t,e+s,t,e,r),i.arcTo(t,e,t+n,e,r),i.closePath()}var th=(i,t,e={})=>(n,s,r)=>{n.fillStyle=e.bg||"#0b0818",n.fillRect(0,0,s,r),e.border!==0&&(n.strokeStyle=e.border||t,n.lineWidth=6,n.shadowColor=e.border||t,n.shadowBlur=14,n.strokeRect(11,11,s-22,r-22));let a=i.split("|");n.shadowColor=t,n.shadowBlur=e.blur===void 0?18:e.blur,n.fillStyle=t,a.forEach((o,c)=>{let l=e.size||(a.length>1?44:60),h=r/2+(c-(a.length-1)/2)*l*1.04;do n.font=`${l}px Lilita, "Lilita One", "Arial Black", sans-serif`,l-=2;while(n.measureText(o).width>s-38&&l>12);n.fillText(o,s/2,h),e.blur===void 0&&(n.shadowBlur=0,n.fillStyle="rgba(255,255,255,.72)",n.fillText(o,s/2,h),n.shadowBlur=18,n.fillStyle=(e.cols||[t])[(c+1)%(e.cols||[t]).length])}),n.shadowBlur=0},Me=(i,t,e,n)=>th(i,e,{bg:t,border:n||e,blur:0}),Gi=(i,t)=>(e,n,s)=>{e.fillStyle=i,e.fillRect(0,0,n,s),e.fillStyle=t;for(let r=0;r<3;r++){let a=22+r*76;e.beginPath(),e.moveTo(a,16),e.lineTo(a+30,16),e.lineTo(a+66,s/2),e.lineTo(a+30,s-16),e.lineTo(a,s-16),e.lineTo(a+36,s/2),e.fill()}};var Nn=["#8d5a36","#c68a5c","#f0bd95","#5a3825","#a86f45"];function eh(i,t,e,n,s,r={}){let a=i.r,o=(a()-.5)*2.4,c=(a()-.5)*1.6,l=a()*6;i.put(t,e,n,l,h=>{let f=h.q?4:2,u=0,p=0,m=-.5;for(let S=1;S<=f;S++){let _=S/f,y=o*_*_,b=c*_*_,M=s*_;h.tube(u,m,p,y,M+.15,b,.32-.13*_,S&1?"#a9794c":"#8f6340",{top:"#c79a66"}),u=y,m=M,p=b}let x=h.q===2?9:6,g=r.dark||"#12803f",d=r.light||"#5fd04a";for(let S=0;S<x;S++)h.add(gt.leaf,u,m,p,1.25,2.6,3.4+a()*1.1,ce(g,d,a()*.5),{ry:S/x*6.283+a()*.3,rx:-.15+a()*.25,top:d,swayTip:.22});if(!r.noFruit)for(let S=0;S<4;S++)h.add(gt.ball0,u+Math.cos(S*1.6)*.35,m-.3,p+Math.sin(S*1.6)*.35,.26,.28,.26,r.fruit||"#7a4a22")})}function zo(i,t,e,n,s,r,a,o="#7a4a2a"){let c=i.r;i.put(t,e,n,c()*6,l=>{l.add(gt.trunk,0,-.6,0,.42,3.4,.42,o);let h=l.q===2?5:3;for(let f=0;f<h;f++){let u=f/h*6.28,p=f?1.25:0;l.add(l.q===2&&!f?gt.ball:gt.ball0,Math.cos(u)*p,3.5+(f?c()*.8:1.1),Math.sin(u)*p,1.55,1.35,1.55,ce(r,a,c()*.3),{top:a,sway:.06})}},s)}function Wr(i,t,e,n,s,r,a){let o=i.r;for(let c=0;c<3;c++)i.add(gt.ball0,t+(o()-.5)*s*1.4,e+s*.3,n+(o()-.5)*s*1.4,s*(.6+o()*.4),s*.7,s*(.6+o()*.4),r,{top:a})}function Bo(i,t,e,n,s,r={}){let a=i.r,o=3,c=n*o,l=r.trim||"#fff6e6",h=i.q;i.box(0,-10,0,t,10.05,e,ce(s,"#8a6a55",.55)),i.box(0,0,0,t,c,e,ce(s,"#6b3b55",.16),{top:s}),h&&i.box(0,0,0,t+.1,.5,e+.1,ce(s,"#40304a",.4));let f=r.win||"#28506e",u=r.door||"#2f7fb8",p=Math.max(1,Math.round(t/2.6)),m=(x,g,d,S,_)=>{let y=Math.cos(S),b=Math.sin(S),M=(w,A,v,E,R,N,H)=>i.add(gt.quad,x+y*w+b*v,A,d-b*w+y*v,E,R,1,N,{ry:S,...H});if(M(0,g+.65,.04,1.25,1.55,l),M(0,g+.65,.08,.95,1.3,_?"#ffd98a":f,{top:_?"#ffe9b8":"#8fd0ea",glow:_}),h===2)for(let w of[-1,1])M(w*.78,g+.65,.1,.34,1.35,u)};for(let x=0;x<n;x++)for(let g=0;g<p;g++){let d=(g-(p-1)/2)*(t/p),S=x*o+1;!x&&g===p>>1?(i.box(d,0,e/2,1.35,2.3,.14,l),i.box(d,0,e/2+.05,1.05,2.1,.12,u)):m(d,S,e/2,0,r.lit&&a()<r.lit)}if(h)for(let x of[-1,1])for(let g=0;g<n;g++)m(x*t/2,g*o+1,0,x*Math.PI/2,r.lit&&a()<r.lit);if(n>1&&h===2&&r.near&&a()<.7){i.box(0,o-.15,e/2+.5,t*.9,.16,1,l);for(let x=0;x<7;x++)i.box((x-3)*t*.14,o,e/2+.95,.08,.75,.08,l);i.box(0,o+.72,e/2+.95,t*.9,.1,.12,l)}if(r.roof!=="laje"){let x=r.roofC||"#d8572f";i.add(gt.prism,0,c,0,e+1,1.7,t+.7,ce(x,"#6b1f16",.35),{ry:Math.PI/2,top:ce(x,"#ffd09a",.25)})}else{i.box(0,c,0,t+.3,.18,e+.3,l);for(let g of[-1,1])i.box(0,c,g*e/2,t,.7,.15,s),i.box(g*t/2,c,0,.15,.7,e,s);let x=a();if(x<.6&&(i.cyl(t*.2,c+.2,-e*.2,.8,1.1,"#1f74d6",{top:"#4aa3ff"}),i.cyl(t*.2,c+1.3,-e*.2,.88,.18,"#1a5fb0")),x>.35&&h&&r.near){i.box(-t/2+.3,c,0,.1,2,.1,"#8a6a55"),i.box(t/2-.3,c,0,.1,2,.1,"#8a6a55"),i.box(0,c+1.9,0,t-.6,.04,.04,"#eee");let g=["#ff5c7a","#fff","#ffd23f","#3fc1ff","#7be07b"];for(let d=0;d<4;d++)i.box((d-1.5)*t*.2,c+1,0,t*.13,.9,.04,g[a()*5|0],{sway:.05})}}}function Vi(i,{post:t,post2:e,cell:n,lamp:s,deco:r}){let a=i.track.samples[0],o=a.hw+Nt+1.4;i.put(a.x,a.y,a.z,a.heading+Math.PI,c=>{for(let l of[-1,1])c.box(l*o,-3,0,1.3,15.9,1.3,t,{top:e}),c.box(l*o,0,0,1.9,1,1.9,e),c.ball(l*o,13.5,0,.95,s,{glow:1});c.box(0,8.7,0,o*2,.4,.7,e),c.box(0,12.5,0,o*2,.4,.7,e),c.box(0,8.9,-.05,8.4,4.1,.3,t);for(let l of[-1,1])c.sign(0,10.95,l*.28-.05,7.8,3.8,n,{ry:l>0?0:Math.PI});for(let l of[-1,1])for(let h=0;h<4;h++)c.box(l*(4.6+(h+.5)*(o-4.6)/4),9.1,0,.3,3.4,.3,h&1?t:e,{rz:l*.5});r&&r(c,o)})}function wi(i,t,e,n,s,r,a="#c98a4b"){let o=i.track.at(t),c=i.track.at(t,e*(o.hw+Nt+3)),l=Math.atan2(-c.rx*e,-c.rz*e);i.occ.push([c.x,c.z,n/2+2]),i.put(c.x,c.y,c.z,l,f=>{for(let u=0;u<3;u++)f.box(0,-4,-u*1.5,n,4.7+u*.9,1.5,ce(a,"#40203a",u*.12),{top:a})});let h=Math.round(n/1.05*i.den);for(let f=0;f<3;f++)for(let u=0;u<h;u++){let p=((u+.5)/h-.5)*n+(i.r()-.5)*.3,m=-f*1.5;i.fan(c.x+Math.cos(l)*p+Math.sin(l)*m,c.y+.7+f*.9,c.z-Math.sin(l)*p+Math.cos(l)*m,l,s,r)}}var Wi=(i,t,e,n,s,r,a,o=0)=>{for(let c=0;c<t;c++){let l=(c+o)/t*6.283,h=n+(s-n)*i.r(),f=e*(.92+i.r()*.16),u=e*3.6/t;i.add(gt.ball,Math.cos(l)*f,-10,Math.sin(l)*f,u*(1+i.r()*.7),h,u*(1+i.r()*.7),r,{top:a,ry:i.r()*6})}},ko=(i,t,e,n,s,r,a)=>{for(let o=0;o<5;o++)i.add(gt.ball,t+(o-2)*s*.62,e+o%2*s*.18,n+(i.r()-.5)*s*.5,s*(.75-Math.abs(o-2)*.16),s*(.46-Math.abs(o-2)*.08),s*.5,r,{top:a,glow:1,ry:Math.atan2(-t,-n)*0})};var jn=["#ff5c7a","#ffd23f","#2fb8ff","#3fd07a","#ff8a2f","#b57bff","#fff6e6"],nh=["#ff7f6b","#ffc24a","#4fc3e8","#7fd98a","#ff9ec4","#f7e3b8","#b99cff","#ff9a4a","#5ad1c0","#f26d8d"];function cd(i,t){let e=new Jn(i,t,11),n=e.r,s=new G(.45,.62,-.55).normalize();e.makeAtlas({largada:Me("LADEIRA|DA ORLA","#ff4f6d","#fff","#ffd23f"),seta:Gi("#ffd23f","#e0304f"),coco:Me("COCO GELADO|DO SEU TI\xC3O","#1fa35b","#fff","#c8ff8a"),acai:Me("A\xC7A\xCD AT\xD4MICO","#6a1fa0","#ffe14a","#ff7fd0"),pastel:Me("PASTEL|DE VENTO","#ffcf33","#c22a1a","#c22a1a"),mate:Me("MATE & BISCOITO","#ff7a2f","#fff","#ffe9b8"),freio:Me("FREIO?|QUE FREIO?","#1b4fa8","#fff","#8fd0ff"),rolima:Me("OFICINA DO|ROLIM\xC3 TORTO","#23303f","#ffd23f","#ff4f6d"),pousada:Me("POUSADA|VISTA PRO MURO","#0c9aa8","#fff","#fff"),chinelo:Me("CHINELARIA|P\xC9 DIREITO","#ff4f9a","#fff","#ffe14a")});let r=Kn((b,M,w,A)=>{b.fillStyle="#5f6673",b.fillRect(0,0,M,w);for(let v=0;v<5200;v++){let E=78+A()*46|0;b.fillStyle=`rgba(${E},${E+6},${E+18},.5)`,b.fillRect(A()*M,A()*w,2+A()*3,2+A()*3)}b.fillStyle="rgba(40,44,58,.16)";for(let v of[.24,.42,.58,.76])b.fillRect(M*v-22,0,44,w);b.fillStyle="#ffe07a";for(let v of[0,.5])b.fillRect(M/2-6,w*v,12,w*.27);b.fillStyle="#fff",b.fillRect(12,0,9,w),b.fillRect(M-21,0,9,w)}),a=i.samples,o=Ot("#f8dfa0"),c=(b,M)=>a[b].z<14&&M<0&&a[b].y<5,l=["#fff3d6","#19a9b8","#ffc93f"];e.road({tex:r,texLen:14,curb:["#ff4560","#ffffff"],shoulder:"#e9d3ad",shoulder2:"#cfae82",skirt:"#c79a6e",shoulderPat:(b,M)=>{if(a[b].y>5.5)return null;let w=[0,1,2,3,2,1][b%6];return[0,1,2,3,4,5].map(A=>l[Math.floor((A+w)%6/2)])}}),e.wallStrip(.95,.5,(b,M)=>c(b,M)?(b>>1)%4===3?null:["#eef6f8","#ffffff"]:[ce(nh[(b/9|0)%10],"#7a4a5a",.25),nh[(b/9|0)%10]]);let h=(b,M,w)=>{let A=We(-14,40,M),v=26*We(20,170,M)+Hi(b*.018+5,M*.018)*26*We(40,150,M)+22*We(170,280,Math.abs(b))*A,E=2.6-5.6*We(-14,-52,M)-6*We(-60,-120,M);return M<-10?E:2.2+v},f=Ot("#4fae4a"),u=Ot("#a5d957"),p=Ot("#c99a62");e.terrain(h,(b,M,w,A,v,E)=>M<-9?ce("#ffe9b4","#e8c07c",E*.35+We(-40,-52,M)*.6):ce(ce(f,u,v),p,Math.max(We(.72,.8,v)*.5,A<24?.25:0)+E*.08),{size:560,cell:8.5,cz:50}),e.water(0,-330,1500,580,-.15,{deep:"#0a6fc2",shallow:"#38d6d2",foam:"#ffffff",shore:-44,amp:.35}),e.sky([[-1,"#bfeaf5"],[-.02,"#d8f4f4"],[.08,"#9fe0f7"],[.35,"#3fb2f2"],[1,"#1673d6"]],{sun:s,sunColor:"#fff3c4",sunSize:55,halo:.7}),e.far(b=>{Wi(b,13,420,60,150,"#5fae9a","#8fd0b8");for(let[M,w,A,v]of[[-250,-330,46,88],[-190,-370,34,52],[260,-400,60,70],[330,-330,36,118]])b.add(gt.ball,M,-8,w,A,v,A*.9,"#3f9a78",{top:"#9adf9a"});for(let M=0;M<11;M++){let w=n()*6.283,A=520+n()*100;ko(b,Math.cos(w)*A,110+n()*130,Math.sin(w)*A,50+n()*45,"#cfeaf7","#ffffff")}for(let[M,w,A]of[[-120,-190,"#ff4f6d"],[70,-230,"#ffd23f"],[190,-170,"#fff"],[-20,-290,"#3fd07a"]])b.box(M,-.6,w,9,1.8,3,"#fff",{top:A}),b.add(gt.prism,M+.4,1.4,w,7,12,.15,A,{top:"#fff"}),b.box(M,0,w,.2,14,.2,"#8a5a35")}),e.pads("#0f2f7a","#39e8ff","#ffd23f","#ff4560"),e.startLine(),e.arrows("seta","#fff6e6"),Vi(e,{post:"#19a9b8",post2:"#fff3d6",cell:"largada",lamp:"#ffe14a",deco:(b,M)=>{for(let w=0;w<16;w++)b.add(gt.tri,(w-7.5)*M/8,7.7,.4,1.2,1,1,jn[w%6],{swayTip:0,sway:.08})}}),wi(e,.028,1,26,jn,Nn),wi(e,.965,1,26,jn,Nn);let m=(b,M,w,A,v)=>e.along(b,M,(E,R,N,H,T,P)=>{if(n()>w*(.35+.65*e.den))return;let O=6+n()*2.6,V=5.5+n()*2,X=1+(n()*2.6|0);if(T<14||!e.claim(H,T,4.6))return;let q=M<12?E.y-.1:M>20?e.ground(H,T):Math.max(e.ground(H,T),E.y-4);Math.abs(e.ground(H,T)-e.ground(H+5,T))+Math.abs(e.ground(H,T)-e.ground(H,T-5))>7||e.put(H,q,T,P+(n()-.5)*.14,L=>{if(Bo(L,O,V,X,nh[n()*10|0],{roof:n()<.5?"laje":"telha",roofC:n()<.7?"#dd6034":"#c24a3a",door:jn[n()*6|0],trim:"#fff8ea",near:M<20}),M<12&&X>1&&n()<.4){let B=["pastel","acai","rolima","pousada","chinelo","mate"][n()*6|0];L.sign(0,3.1,V/2+.2,4.6,2,B),L.add(gt.box,0,1.95,V/2+.9,O*.8,.12,1.7,jn[n()*6|0],{rx:.3})}})},A,v);m(9.6,Nt+5.2,.92,.1,.8),m(10.5,Nt+14.5,.85,.1,.82),m(12,Nt+25,.8,.1,.82),m(13,Nt+37,.7,0,1),m(14,Nt+50,.6,0,1),e.along(15,Nt+3.2,(b,M,w,A,v)=>{b.y<5.5&&v<20&&e.claim(A,v,1)&&eh(e,A,Math.min(b.y,e.ground(A,v)+.3),v,7.5+n()*2.5)},0,1);let x=(b,M,w)=>{let A=i.at(b),v=i.at(b,-(A.hw+Nt+7));e.claim(v.x,v.z,1)&&e.put(v.x,A.y-.6,v.z,Math.atan2(v.rx,v.rz),E=>{E.box(0,-4,0,6.4,4.2,5,"#b98a5a"),E.box(0,.2,-.6,5,1.2,3,w,{top:"#fff"});for(let R of[-1,1])for(let N of[-1,1])E.box(R*2.6,.2,N*1.8,.18,3.1,.18,"#8a5a35");for(let R=0;R<8;R++)E.box((R-3.5)*.85,3.2,0,.85,.22,5.6,R&1?"#fff":w);E.sign(0,4.5,2.6,5.4,2.1,M),E.box(0,3.5,2.5,5.7,2,.12,"#fff");for(let R=0;R<4;R++)E.ball(-1.6+R,1.7,-.2,.36,"#3aa648")})};x(.055,"coco","#1fa35b"),x(.09,"acai","#8a3fd0"),x(.925,"mate","#ff7a2f"),x(.985,"pastel","#ffcf33");for(let b=0;b<120*e.den;b++){let M=-190+n()*400,w=-25-n()*17;if(!e.claim(M,w,2))continue;let A=jn[n()*6|0],v=e.ground(M,w);e.put(M,v,w,n()*6,E=>{E.box(0,-.3,0,.1,2.9,.1,"#fff"),E.add(gt.cone,0,2.1,0,1.8,.8,1.8,A,{top:"#fff"}),t&&(E.box(1.2,.15,.4,.8,.12,1.9,jn[n()*6|0]),E.fan(0,0,0,0,jn,Nn))})}for(let[b,M,w]of[[.17,-1,"freio"],[.45,1,"rolima"],[.58,-1,"pousada"],[.76,1,"chinelo"]]){let A=i.at(b),v=i.at(b,M*(A.hw+Nt+6));e.put(v.x,v.y,v.z,A.heading+Math.PI-M*-.5,E=>{for(let R of[-1,1])E.box(R*2.6,-4,-.15,.3,7.4,.3,"#8a5a35");E.box(0,3,-.12,7.4,3.7,.14,"#fff"),E.sign(0,4.85,0,7,3.4,w)})}for(let b=0;b<260*e.den;b++){let M=-230+n()*470,w=22+n()*250;e.claim(M,w,2.4)&&(n()<.75?zo(e,M,e.ground(M,w),w,1+n()*.7,"#1f8a45",n()<.16?"#ff7fc0":"#8fdc55"):eh(e,M,e.ground(M,w),w,7))}e.along(6,Nt+2,(b,M,w,A,v)=>{b.y>5&&n()<.55&&e.free(A,v,-1.5)&&Wr(e,A,b.y-.1,v,.75,"#1f8a45",n()<.5?"#ff6fae":"#a5e05a")});for(let b of[.2,.24,.385,.52,.66,.71]){let M=i.at(b),w=M.hw+Nt+1.2,A=i.at(b,-w),v=i.at(b,w);e.at(M.x,M.z);for(let R of[A,v])e.box(R.x,R.y-2,R.z,.3,13,.3,"#fff3d6");let E=18;for(let R=0;R<E;R++){let N=(R+.5)/E,H=M.y+10.9-1.7*4*N*(1-N),T=A.x+(v.x-A.x)*N,P=A.z+(v.z-A.z)*N;e.add(gt.tri,T,H-1.05,P,1.1,1.05,1,jn[R%6],{ry:M.heading,sway:.12})}for(let R=0;R<8;R++){let N=H=>[A.x+(v.x-A.x)*H,M.y+10.9-6.8*H*(1-H),A.z+(v.z-A.z)*H];e.tube(...N(R/8),...N((R+1)/8),.04,"#5a4a55")}}e.build();let g=e.loose(b=>{b.add(gt.cone4,0,0,0,2.2,1.5,.12,"#fff"),b.add(gt.cone4,0,0,0,2.2,1.9,.12,"#ffffff",{rx:Math.PI});for(let M=0;M<6;M++)b.box(Math.sin(M)*.2,-2.4-M*.55,0,.35,.3,.05,M&1?"#fff":"#ffb0b0")}),d=Array.from({length:[6,12,18][t]},()=>[-160+n()*320,34+n()*26,10+n()*150,n()*6]),S=e.inst(g,new In({vertexColors:!0,side:ge}),d.length,(b,M,w)=>{let A=d[b];w.position.set(A[0]+Math.sin(M*.5+A[3])*8,A[1]+Math.sin(M*.9+A[3]*2)*3,A[2]+Math.cos(M*.4+A[3])*6),w.rotation.set(.35,A[3]+Math.sin(M)*.3,Math.sin(M*1.4+A[3])*.5),w.scale.setScalar(1.25)});d.forEach((b,M)=>S.setColorAt(M,Ot(jn[M%6])));let _=e.loose(b=>{for(let M of[-1,1])b.add(gt.tri,M*.8,0,0,.8,1.7,1,"#fff",{rz:-M*1.5,rx:0,ry:0});b.add(gt.ball0,0,0,0,.25,.2,.6,"#fff")}),y=Array.from({length:[4,8,12][t]},()=>[n()*300-150,16+n()*12,-40-n()*60,n()*6]);return e.inst(_,new In({vertexColors:!0,side:ge}),y.length,(b,M,w)=>{let A=y[b],v=M*.35+A[3];w.position.set(A[0]+Math.cos(v)*26,A[1]+Math.sin(M+b)*1.4,A[2]+Math.sin(v)*18),w.rotation.set(0,-v,.4),w.scale.set(1,1+Math.sin(M*7+b)*.6,1)}),e.world({fog:new Qn("#c4ecf4",160,620),background:Ot("#9fe0f7").clone(),envLight:{sky:"#cfeeff",ground:"#d9b98a",hemi:1.55,sun:"#fff0cf",sunI:2.3},sunDir:s,minimapColor:"#19b5e6"})}var Xr=["#ff3f5e","#ffd23f","#27c2d8","#7ad14a","#ff7fc6","#ffffff","#8a5bff"],qr=["#e8344e","#2f6fd8","#ffcf3a","#2fa85a","#ff7a2f"];function ld(i,t){let e=new Jn(i,t,23),n=(e.den*=.88,e.r),s=new G(-.78,.17,.42).normalize(),r=i.samples;e.makeAtlas({largada:Me("ARRAI\xC1|DO BAL\xC3O","#a3213f","#ffe27a","#ffd23f"),seta:Gi("#ffe27a","#a3213f"),milho:Me("MILHO|SEM DENTISTA","#2f8f3f","#ffe14a","#fff"),pesca:Me("PESCARIA|DE CHINELO","#1f6fc2","#fff","#ffd23f"),quentao:Me("QUENT\xC3O|MORNINHO","#c23a1f","#ffe9b8","#ffd23f"),correio:Me("CORREIO|DESELEGANTE","#e84a8a","#fff","#fff"),canjica:Me("CANJICA|DA MADRINHA","#7a3fb8","#fff3c8","#ffd23f"),argola:Me("ARGOLA|TORTA","#f0902a","#5a1a1a","#5a1a1a"),chuva:Me("OLHA A CHUVA!|\xC9 MENTIRA","#224a7a","#ffe27a","#ff7a2f"),cobra:Me("CURVA DA|COBRA ESTICADA","#7a4a22","#ffe9b8","#ffd23f")});let a=Kn((R,N,H,T)=>{R.fillStyle="#e6bd8a",R.fillRect(0,0,N,H);for(let P=0;P<2600;P++){let O=4+T()*16;R.fillStyle=T()<.5?"rgba(232,170,112,.22)":"rgba(178,112,70,.16)";let V=T()*H;R.beginPath(),R.ellipse(T()*N,V,O,O*.5,0,0,7),R.fill()}for(let P of[.2,.38,.62,.8]){R.fillStyle="rgba(150,88,58,.22)",R.fillRect(N*P-17,0,34,H),R.fillStyle="rgba(255,214,160,.22)",R.fillRect(N*P+18,0,7,H);for(let O=0;O<H;O+=32)R.fillStyle="rgba(120,66,48,.14)",R.fillRect(N*P-15,O,30,12)}for(let P=0;P<90;P++)R.fillStyle=T()<.5?"#fbe0b8":"#b87a50",R.beginPath(),R.arc(T()*N,T()*H,2+T()*3,0,7),R.fill()}),o=[.045,.19,.39,.5,.565,.72,.93].map((R,N)=>{let H=N&1?1:-1,T=i.at(R);return{s:R,sd:H,p:i.at(R,H*(T.hw+Nt+5.5))}}),c=Ot("#ffb45a"),l=Ot("#ffe6d2");e.road({tex:a,texLen:16,color:(R,N,H)=>{let T=H.x+H.rx*N,P=H.z+H.rz*N,O=0;for(let V of o)O+=Math.exp(-((V.p.x-T)**2+(V.p.z-P)**2)/170);return l.clone().lerp(c,Math.min(.7,O)).multiplyScalar(1+O*.9)},curb:["#e8344e","#ffe9c0"],line:"#ffe9c0",shoulder:"#9aa63c",shoulder2:"#b98a4a",skirt:"#8a5a3a"}),e.along(4,Nt+.7,(R,N,H)=>{let T=i.at(R.s+4/i.length),P=i.at(R.s,N*(R.hw+Nt+.7)),O=i.at(R.s+4/i.length,N*(T.hw+Nt+.7));e.at(P.x,P.z),e.box(P.x,P.y-.8,P.z,.34,2.1,.34,"#8a5530",{top:"#d99a5c",ry:R.heading}),e.add(gt.cone4,P.x,P.y+1.3,P.z,.42,.3,.42,Xr[H%5],{ry:R.heading});for(let V of[.35,.9])e.tube(P.x,P.y+V,P.z,O.x,O.y+V,O.z,.1,"#c98a50")});let h=(R,N,H)=>4+Hi(R*.012+3,N*.012+9)*17+26*We(190,300,Math.hypot(R+90,N));e.terrain(h,(R,N,H,T,P,O)=>{let V=Hi(Math.floor((R+N*.3)/46)*7.3,Math.floor((N-R*.2)/46)*5.1+.5),X=V<.3?"#86b03a":V<.5?"#f0c24a":V<.68?"#b7c44a":V<.84?"#e39a4a":"#5f9a3e";return ce(ce(X,"#ffe08a",P*.3),"#c9a24a",T<22?.6:O*.16)},{size:600,cell:9,cx:-95}),e.sky([[-1,"#ff9a5a"],[-.02,"#ffb066"],[.06,"#ff8f5e"],[.2,"#f0628a"],[.45,"#8a4bb0"],[1,"#33276e"]],{sun:s,sunColor:"#fff0a8",sunSize:95,halo:1.1,stars:[100,260,420][t]}),e.far(R=>{Wi(R,15,500,60,120,"#7a3f7e","#c25a80",.3),Wi(R,13,400,34,72,"#6a4a5a","#b07a4a");for(let N=0;N<9;N++){let H=n()*6.283,T=560;ko(R,Math.cos(H)*T,95+n()*120,Math.sin(H)*T,50+n()*40,"#b0578e","#ffbd84")}}),e.pads("#5a1a6a","#ffe14a","#ffe27a","#e8344e"),e.startLine("#fff3d0","#7a1f3a"),e.arrows("seta","#8a5530"),Vi(e,{post:"#c22f4a",post2:"#ffd98a",cell:"largada",lamp:"#ffd23f",deco:(R,N)=>{for(let H=0;H<18;H++)f(R,(H-8.5)*N/9,8.6,.5,0,Xr[H%7],1.2)}}),wi(e,.03,-1,24,Xr,Nn,"#a86a3a"),wi(e,.965,1,24,Xr,Nn,"#a86a3a");function f(R,N,H,T,P,O,V=1.12){R.add(gt.quad,N,H-V*.36,T,V*.86,V*.72,1,O,{ry:P,sway:.13});for(let X of[-1,1])R.add(gt.tri,N+Math.cos(P)*X*V*.215,H-V*1.12,T-Math.sin(P)*X*V*.215,V*.43,V*.42,1,O,{ry:P,sway:.13})}let u=0;for(let R=.015;R<1;R+=t?.031:.05){if(i.ramps.some(L=>Math.abs(L.s-R)<.006))continue;let N=i.at(R),H=N.hw+Nt+1.4,T=u++&1?.006:-.006,P=i.at(R-T,-H),O=i.at(R+T,H);e.at(N.x,N.z);let V=Math.atan2(-(O.z-P.z),O.x-P.x);for(let L of[P,O])e.box(L.x,L.y-2,L.z,.36,13.4,.36,"#8a5530",{top:"#ffd98a"}),e.ball(L.x,L.y+11.6,L.z,.34,"#ffe08a",{glow:1});let X=L=>[P.x+(O.x-P.x)*L,P.y+(O.y-P.y)*L+11.2-5.6*L*(1-L),P.z+(O.z-P.z)*L],q=24;for(let L=0;L<6;L++)e.tube(...X(L/6),...X((L+1)/6),.04,"#6a4030");for(let L=0;L<q;L++){let B=X((L+.5)/q);u%3===0?e.add(gt.ball0,B[0],B[1]-.25,B[2],.2,.27,.2,["#ffe9a0","#ff9a5a","#fff"][L%3],{glow:1,sway:.25}):f(e,B[0],B[1],B[2],V,Xr[(L+u)%7])}}for(let R of o){let{p:N}=R;e.claim(N.x,N.z,-.8)&&e.put(N.x,N.y-.15,N.z,n()*6,H=>{H.add(gt.disc,0,.08,0,2.5,1,2.5,"#5a3428");for(let T=0;T<5;T++)for(let P of[-1,1])H.box(T&1?P*.85:0,T*.34,T&1?0:P*.85,T&1?.34:2.4,.34,T&1?2.4:.34,"#7a4526",{top:"#c27a3e"});for(let T=0;T<9;T++)H.add(gt.rock,Math.cos(T*.7)*2.2,.1,Math.sin(T*.7)*2.2,.36,.3,.36,"#8a7a80")})}let p=(R,N,H,T,P=5.6)=>{let O=i.at(R),V=i.at(R,N*(O.hw+Nt+P));e.claim(V.x,V.z,1.5)&&e.put(V.x,O.y-.15,V.z,Math.atan2(-V.rx*N,-V.rz*N),X=>{X.box(0,-4,0,6.6,4.1,5,"#8a5a3a"),X.box(0,.1,1.7,5.8,1.15,.7,T,{top:ce(T,"#fff",.3)}),X.box(0,1.25,1.75,6.2,.14,1.1,"#e9b77a"),X.box(0,.1,-1.8,5.8,3.2,.15,ce(T,"#3a1a2a",.5),{top:"#ffcf7a"});for(let q of[-1,1])for(let L of[-1,1])X.box(q*2.8,0,L*1.8,.22,3.5,.22,"#c98a50");for(let q=0;q<8;q++){let L=(q-3.5)*.85,B=q&1?"#fff3dc":T;X.add(gt.box,L,3.3,1.35,.85,.1,3.2,B,{rx:.35}),X.add(gt.box,L,3.3,-1.45,.85,.1,3.2,B,{rx:-.35}),X.add(gt.tri,L,2.35,2.9,.85,.5,1,B)}X.box(0,4,.1,5.2,2.2,.14,"#ffe27a"),X.sign(0,5.1,.2,5,2,H),X.ball(0,2.9,0,.28,"#fff0b0",{glow:1});for(let q=0;q<5;q++)X.add(gt.ball0,(q-2)*1.05,1.55,1.7,.3,.24,.3,qr[q]);if(X.fan(0,.1,.3,0,qr,Nn),t)for(let q of[-1.6,1.4])X.fan(q,0,4,Math.PI,qr,Nn)})};[[.008,1,"pesca"],[.075,1,"milho"],[.36,1,"correio"],[.44,-1,"argola"],[.7,-1,"canjica"],[.875,-1,"quentao"],[.905,1,"milho"],[.95,-1,"correio"],[.985,-1,"canjica"],[.54,1,"pesca"],[.6,-1,"quentao"]].forEach(([R,N,H],T)=>p(R,N,H,qr[T%5]));for(let[R,N,H]of[[.145,-1,"cobra"],[.31,1,"chuva"],[.655,1,"cobra"],[.8,-1,"chuva"]]){let T=i.at(R),P=i.at(R,N*(T.hw+Nt+5));e.occ.push([P.x,P.z,4]),e.put(P.x,P.y,P.z,T.heading+Math.PI+N*.4,O=>{for(let V of[-1,1])O.box(V*2.6,-4,-.15,.3,7.2,.3,"#8a5530");O.box(0,2.8,-.12,7.4,3.8,.14,"#ffe27a"),O.sign(0,4.7,0,7,3.4,H)})}e.along(56,Nt+24,(R,N,H,T,P,O)=>{if(!e.claim(T,P,8))return;let V=e.ground(T,P)-.2;H%2?e.put(T,V,P,O,X=>Bo(X,10,7,1,["#fff3dc","#8fd0e8","#ffb0a0"][H%3],{door:qr[H%5],lit:.7,near:1})):e.put(T,V,P,O,X=>{X.box(0,-4,0,10,9,13,"#a32f3a",{top:"#d9483f"}),X.add(gt.prism,0,5,0,11.4,4.4,14,"#6a2a3a",{top:"#a8505a"}),X.add(gt.quad,0,2,6.55,4.4,4,1,"#fff3dc"),X.add(gt.quad,0,2,6.6,3.9,3.6,1,"#7a2430");for(let q of[-1,1])X.box(0,1.9,6.62,.25,4.9,.06,"#fff3dc",{rz:0,ry:0});X.add(gt.quad,0,6.5,6.56,1.5,1.4,1,"#ffdf8a",{glow:1})})});let m=(R,N,H,T)=>{let P=Math.round((N-R)*i.length/1.55*e.den);for(let O=0;O<T;O++)for(let V=0;V<P;V++){let X=R+(N-R)*(V+n()*.5)/P,q=i.at(X),L=i.at(X,H*(q.hw+Nt+2.6+O*1.9+n()*.5));if(!e.free(L.x,L.z,O<1?-.8:.6))continue;let B=Math.min(L.y,e.ground(L.x,L.z)+.3),z=3+n()*.8,U=n()*6;e.at(L.x,L.z),e.add(gt.quad,L.x,B+z/2,L.z,.16,z,1,"#4f7a2a",{ry:U,top:"#a8c64a",sway:.05});for(let D=0;D<(t?3:2);D++)e.add(gt.tri,L.x,B+.7+D*.8,L.z,2,.95,1,"#3f7a2f",{ry:U+D*1.3,top:"#b4cf4a",sway:.1});n()<.5&&e.add(gt.ball0,L.x+.2,B+z*.55,L.z,.16,.4,.16,"#ffd23f"),e.add(gt.tri,L.x,B+z-.1,L.z,.5,.7,1,"#e8c060",{ry:U,sway:.1})}};m(.1,.19,1,4),m(.2,.3,-1,4),m(.4,.49,1,3),m(.62,.69,-1,3),m(.75,.86,1,3);let x=(R,N,H,T)=>{let P=Math.round((N-R)*i.length/1.8*e.den);for(let O=0;O<T;O++)for(let V=0;V<P;V++){let X=R+(N-R)*(V+n()*.6)/P,q=i.at(X),L=i.at(X,H*(q.hw+Nt+2.4+O*1.8+n()*.6));if(!e.free(L.x,L.z,O<1?-.8:.5))continue;let B=Math.min(L.y,e.ground(L.x,L.z)+.3),z=1.7+n()*.8,U=Math.atan2(-L.rx*H,-L.rz*H)+(n()-.5);e.put(L.x,B,L.z,U,D=>{D.add(gt.quad,0,z/2,0,.14,z,1,"#3f8a2f"),D.add(gt.tri,0,z*.35,0,1.2,.5,1,"#5fae3a",{sway:.05});for(let Y of[0,.785])D.add(gt.quad,0,z,.05+Y*.02,1.05,1.05,1,Y?"#ffb31f":"#ffd62f",{rz:Y,rx:-.2,sway:.05});D.add(gt.quad,0,z,.1,.5,.5,1,"#6a3318",{rz:.4,rx:-.2,sway:.05})})}};x(.1,.17,-1,4),x(.31,.355,1,3),x(.375,.43,-1,3),x(.5,.535,-1,3),x(.7,.74,1,3),x(.76,.87,-1,4),x(.2,.27,1,3);for(let R=0;R<330*e.den;R++){let N=-340+n()*470,H=-260+n()*480;if(!e.claim(N,H,2.6))continue;let T=e.ground(N,H),P=n();P<.7?zo(e,N,T,H,1+n()*.8,"#4a6a2a",n()<.3?"#ff9a4a":"#c2c04a","#6a4030"):P<.85?e.put(N,T,H,n()*6,O=>{O.add(gt.cyl,0,1.1,0,1.15,1.8,1.15,"#d9a23a",{rx:Math.PI/2,top:"#ffe08a"})}):Wr(e,N,T,H,1.2,"#5a7a2a","#d8c04a")}e.along(5,Nt+1.9,(R,N,H,T,P)=>{n()<.4&&e.free(T,P,-1.6)&&Wr(e,T,R.y-.2,P,.6,"#5f7f2c",n()<.4?"#ffb03a":"#b8cc4a")}),e.build();let g=e.loose(R=>R.add(gt.cone,0,0,0,.75,2.6,.75,"#ff5a1f",{top:"#fff2a0",glow:1})),d=()=>new Ze({vertexColors:!0});e.inst(g,d(),o.length*5,(R,N,H)=>{let T=o[R/5|0],P=R%5,O=Math.sin(N*(7+P)+R*2);H.position.set(T.p.x+Math.cos(P*1.57)*(P?.5:0),T.p.y+.9,T.p.z+Math.sin(P*1.57)*(P?.5:0)),H.rotation.set(O*.12,N*2+R,O*.1),H.scale.set(P?1.1:1.6,(P?1.05:1.7)+O*.3,P?1.1:1.6)});let S=[40,90,150][t],_=e.own(new Qt),y=[],b=[];for(let R=0;R<S;R++){let N=o[R%o.length];y.push(N.p.x,N.p.y+1.5,N.p.z),b.push(n(),n(),n())}_.setAttribute("position",new At(y,3)),_.setAttribute("sd",new At(b,3));let M=new vi(_,e.own(new ye({transparent:!0,depthWrite:!1,blending:Hn,uniforms:{uT:e.time},vertexShader:"attribute vec3 sd; uniform float uT; varying float a; void main(){ float l=fract(uT*(.22+sd.x*.2)+sd.y); vec3 p=position+vec3(sin(uT*2.+sd.z*20.)*l*2.+(sd.x-.5)*2.,l*9.,cos(uT*1.7+sd.y*20.)*l*2.+(sd.z-.5)*2.); a=1.-l; vec4 m=modelViewMatrix*vec4(p,1.); gl_Position=projectionMatrix*m; gl_PointSize=clamp(110./-m.z,1.,7.); }",fragmentShader:"varying float a; void main(){ gl_FragColor=vec4(1.,.7,.25,a); }"})));M.frustumCulled=!1,e.group.add(M);let w=e.loose(R=>{let N={glow:1};R.add(gt.cone4,0,0,0,3.4,2.6,3.4,"#ffd07a",{...N,rx:Math.PI,top:"#ff8a3a"}),R.add(gt.cone4,0,0,0,3.4,2.3,3.4,"#fff",{...N,top:"#ffc0a0"});for(let H of[0,1.571])R.box(0,-.12,0,2.5,.26,2.5,"#ffe9b0",{...N,ry:H});R.box(0,-2.75,0,.6,.3,.6,"#fff6c0",N);for(let H=0;H<3;H++)R.box((H-1)*.3,-3.9,0,.1,1,.1,"#ffe08a",N)}),A=[16,32,50][t],v=Array.from({length:A},(R,N)=>N<A*.4?(()=>{let H=i.at(n());return[H.x,H.y+19+n()*14,H.z,n()*6,1.5+n()*.8]})():[-330+n()*480,45+n()*90,-270+n()*500,n()*6,1.2+n()*1.6]),E=e.inst(w,d(),A,(R,N,H)=>{let T=v[R];H.position.set(T[0]+Math.sin(N*.22+T[3])*6,T[1]+Math.sin(N*.5+T[3])*2,T[2]+Math.cos(N*.18+T[3])*6),H.rotation.set(0,N*.25+T[3],Math.sin(N*.8+T[3])*.08),H.scale.setScalar(T[4])},2);return v.forEach((R,N)=>E.setColorAt(N,Ot(["#ff6a4a","#ffc23a","#5ad8e8","#a0e85a","#ff7fc6","#ffffff"][N%6]))),e.world({fog:new Qn("#f59a78",150,640),background:Ot("#f0826a").clone(),envLight:{sky:"#ffd2d6",ground:"#d08a68",hemi:2,sun:"#ffc27a",sunI:2.5},sunDir:s,minimapColor:"#ff7a2f"})}var ms=["#2affd0","#ff5ad2","#7a7bff","#c8ff4a","#ff9a3a","#3fc8ff"];function hd(i,t){let e=new Jn(i,t,37,10),n=(e.den*=.74,e.r),s=new G(-.55,.5,-.62).normalize(),r=-1.35;e.makeAtlas({largada:Me("MATA|ACESA","#0b3a3a","#7dffd8","#2affd0"),seta:Gi("#08302f","#c8ff4a"),saci:Me("CUIDADO:|SACI NA PISTA","#5a3a22","#ffe9b8","#c8ff4a"),sapo:Me("SIL\xCANCIO:|SAPO ENSAIANDO","#1f4a2f","#c8ff4a","#c8ff4a"),onca:Me("ON\xC7A DORMINDO|BUZINE BAIXO","#6a2a1a","#ffd98a","#ff9a3a"),trilha:Me("TRILHA LEVE|(MENTIRA)","#2a2a5a","#d8d8ff","#7a7bff")});let a=[],o=[];e.along(17,Nt+4.3,(y,b,M,w,A)=>{if((M+(b>0))%2&&t<2)return;let v=ms[((M>>1)+(b>0?2:0))%6];a.push([w,y.y,A,v,1.2+n()*1.1]),o.push({x:w,z:A,c:Ot(v),r:10,i:1.5})});let c=Kn((y,b,M,w)=>{y.fillStyle="#6f6388",y.fillRect(0,0,b,M);let A=8,v=M/A;for(let E=0;E<A;E++){let R=-(E%2)*40;for(;R<b;){let N=62+w()*60,H=w();y.fillStyle=`rgb(${108+H*44|0},${104+H*42|0},${140+H*40|0})`,od(y,R+3,E*v+3,N-6,v-6,12),y.fill(),y.fillStyle="rgba(255,255,255,.12)",y.fillRect(R+12,E*v+7,N-24,5),y.fillStyle="rgba(20,10,50,.22)",y.fillRect(R+10,(E+1)*v-12,N-20,6),H>.72&&(y.fillStyle="rgba(70,200,150,.4)",y.beginPath(),y.ellipse(R+N*.5,E*v+v*.5,20,12,w()*3,0,7),y.fill()),R+=N}}}),l=Ot("#747ac8");e.road({tex:c,texLen:15,color:(y,b,M)=>{let w=e.lightAt(o,M.x+M.rx*b,M.z+M.rz*b,new Lt(0,0,0));return w.multiplyScalar(1.5),w.r+=l.r,w.g+=l.g,w.b+=l.b,w},curb:["#1fd6b0","#2b2f6a"],line:"#7dffd8",shoulder:"#2a6a55",shoulder2:"#1f4a4f",skirt:"#2a2546"}),e.led(.14,y=>y%10<5?"#2affd0":"#1a7f8a",0,.1),e.wallStrip(.7,.6,(y,b)=>["#3a2a4a",y>>2&1?"#6a4a6a":"#5a3f62"]),e.along(5.5,Nt+.75,(y,b,M,w,A)=>{e.at(w,A),e.add(gt.ball0,w,y.y+.65,A,.75,.5,.75,"#2f7a5a",{top:"#5fd08a"})});let h=(y,b)=>Math.max(We(46,20,y)*We(-24,-44,b)*We(-230,-150,b),0),f=[78,-80],u=(y,b,M,w)=>{let A=h(y,b),v=24*We(170,280,Math.hypot(y-10,b+30));return(M*.55+3+Hi(y*.03,b*.03)*13)*(1-A)-5*A+v};e.terrain(u,(y,b,M,w,A,v)=>{let E=ce(ce("#174a4a","#2f7a52",A),"#3a2f6a",v*.35).clone();if(M<-.9&&E.lerp(Ot("#1f5a7a"),.6),w<45){let R=e.lightAt(o,y,b,new Lt(0,0,0));E.r+=R.r*.28,E.g+=R.g*.28,E.b+=R.b*.28}return E},{size:560,cell:8.5,cx:10,cz:-25,blend:26}),e.water(-60,-130,330,260,r,{deep:"#062a5a",shallow:"#14a0a8",foam:"#a8fff0",seg:24,amp:.08,glow:.4}),e.sky([[-1,"#123a4a"],[-.02,"#1f6a78"],[.1,"#2a4f8f"],[.35,"#25246a"],[1,"#0c0a30"]],{sun:s,sunColor:"#eafff4",sunSize:85,halo:.5,stars:[200,500,900][t]}),e.far(y=>{Wi(y,15,470,80,160,"#1c5a6e","#1f3a78"),Wi(y,17,370,44,90,"#0f3f4c","#1d5a68",.4)}),e.pads("#1a0f5a","#c8ff4a","#ff9a3a","#ff5ad2"),e.startLine("#d8fff0","#1a1a4a"),e.arrows("seta","#5a3f62",{glowBack:"#c8ff4a"});let p=(y,b,M,w,A,v={})=>e.put(y,b,M,n()*6,E=>{let R=w*(v.fat||.62),N=(n()-.5)*w*.2;E.tube(0,-.8,0,N,w,0,w*.13,"#8f9ad8",{top:"#f0f4ff"});let H=E.q&&w>1?gt.dome:gt.ball0;if(E.add(H,N,w*.92,0,R,R*.72,R,A,{glow:1,top:ce(A,"#fff",.45),sway:.14}),E.add(gt.disc,N,w*.915,0,R*.98,1,R*.98,ce(A,"#fff",.6),{glow:1}),E.q===2&&w>2.2)for(let T=0;T<5;T++){let P=T*1.26,O=.62;E.add(gt.ball0,N+Math.cos(P)*R*O,w*.92+R*.53,Math.sin(P)*R*O,R*.13,R*.08,R*.13,"#ffffff",{glow:1})}});for(let[y,b,M,w,A]of a)p(y,b-.1,M,A*1.75,w),t&&p(y+1.5-n()*3,b-.1,M+1.4,A*.7,w);for(let y of[.075,.165,.335,.44,.535,.665,.71,.87]){let b=i.at(y),M=b.hw+Nt+3.8,w=ms[Math.round(y*100)%6];for(let A=0;A<(t?2:1);A++){let v=null,E=t===2?10:8,R=(A-1)*1.4;for(let N=0;N<=E;N++){let H=Math.PI*N/E,T=-Math.cos(H)*(M+1+A*.9),P=Math.sin(H)*(15.5+A*1.7)-1,O=Math.sin(H*2+A*2)*2+R,V=b.x+b.rx*T+b.tx*O,X=b.z+b.rz*T+b.tz*O;if(v&&(e.at(b.x,b.z),e.tube(...v,V,b.y+P,X,1.05-.55*Math.sin(H)-A*.12,"#4a3560",{top:"#5f4678"}),N>2&&N<E-1&&A===0))for(let q=0;q<2;q++){let L=1.2+n()*2.2,B=V+(n()-.5)*2,z=X+(n()-.5)*2;e.box(B,b.y+P-L,z,.05,L,.05,"#2f8a6a",{sway:.1}),e.add(gt.ball0,B,b.y+P-L-.2,z,.3,.42,.3,w,{glow:1,sway:.5})}v=[V,b.y+P,X]}}}let m=(y,b,M,w,A)=>{for(let v=0;v<(t?17:9);v++){let E=v*2.4,R=w*.82*Math.sqrt(v/17),N=A*(1-.28*R/w)*(.85+n()*.25);e.at(y,b),e.add(gt.rock,y+Math.cos(E)*R,M+N*.42,b+Math.sin(E)*R,w*.42,N*.62,w*.42,"#2f2c5a",{top:"#5a66a0",ry:E}),e.add(gt.ball0,y+Math.cos(E)*R,M+N*1,b+Math.sin(E)*R,w*.36,1.6,w*.36,"#1f6a4a",{top:"#4ad08a"})}};e.occ.push([f[0],f[1],21]),m(f[0],f[1],-5,17,36);let x=(y,b,M,w,A)=>e.put(y,b,M,n()*6,v=>{let E=17+n()*9,R="#3a2b50",N="#5a4a78";if(v.add(gt.trunk,0,-1,0,1.5,E,1.5,R,{top:N}),v.q&&!A)for(let P=0;P<5;P++){let O=P*1.26;v.tube(Math.cos(O)*3.1,-1,Math.sin(O)*3.1,Math.cos(O)*.7,4.4,Math.sin(O)*.7,.42,R,{top:N})}let H=A?3:4,T=["#2aa07a","#2a8aa0","#5a62c0"][n()*3|0];for(let P=0;P<H;P++){let O=P*6.28/H,V=P?3.6:0;v.add(gt.ball0,Math.cos(O)*V,E+(P?n()*2-1:2),Math.sin(O)*V,4.6,2.9,4.6,"#14505a",{top:T,sway:.12})}if(!A)for(let P=0;P<3*v.den;P++){let O=ms[n()*6|0],V=n()*6.28;v.add(gt.dome,Math.cos(V)*1.15,2+n()*8,Math.sin(V)*1.15,.75,.35,.75,O,{glow:1,top:"#fff"})}},w);e.along(11,Nt+8.5,(y,b,M,w,A)=>{n()<.8*e.den+.1&&e.claim(w,A,2.5)&&e.ground(w,A)>r-.5&&x(w,e.ground(w,A),A,.85+n()*.35)});for(let y=0;y<170*e.den;y++){let b=-250+n()*520,M=-270+n()*480;e.near(b,M)[0]>20&&e.ground(b,M)>r&&e.claim(b,M,3.6)&&x(b,e.ground(b,M),M,.9+n()*.7,!0)}let g=(y,b,M,w,A)=>{let v=t===2?5:3;e.at(y,M);for(let E=0;E<v;E++)e.add(gt.leaf,y,b,M,.7*w,1.5*w,1.9*w,"#13564a",{ry:E/v*6.28+n(),rx:-.75,top:A,swayTip:.12})};e.along(5,Nt+3.1,(y,b,M,w,A)=>{if(w+=(n()-.5)*.9,A+=(n()-.5)*.9,n()>.3+.6*e.den||!e.free(w,A,-1.4))return;let v=n();if(v<.55)g(w,y.y-.2,A,1+n()*.6,["#3fd08a","#2ab8a8","#7ad84a"][n()*3|0]);else if(v<.8)p(w,y.y-.2,A,.6+n()*.8,ms[n()*6|0],{fat:.75});else{e.at(w,A);let E=ms[n()*6|0];for(let R=0;R<3;R++){let N=w+(n()-.5)*1.3,H=A+(n()-.5)*1.3,T=1+n();e.box(N,y.y-.3,H,.07,T,.07,"#2f8a5a",{sway:.06}),e.add(gt.cone,N,y.y-.3+T,H,.34,.55,.34,ce(E,"#fff",.5),{glow:1,top:E,rx:Math.PI,sway:.1})}}});for(let y=0;y<190*e.den;y++){let b=i.at(n()),M=n()<.5?-1:1,w=i.at(n(),0),A=M*(b.hw+Nt+5+n()*26),v=b.x+b.rx*A,E=b.z+b.rz*A;if(!e.free(v,E,0))continue;let R=e.ground(v,E);if(R<r){let N=1.1+n()*1.9;if(e.at(v,E),e.add(gt.cyl,v,r+.1,E,N,.12,N,"#1f8a5a",{top:"#5fe08a"}),e.add(gt.cyl6,v,r+.1,E,N*1.04,.36,N*1.04,"#e85a9a",{top:"#8ae06a"}),n()<.45)for(let H=0;H<2;H++)e.add(gt.cone,v+.2,r+.85,E,.5-H*.16,.7+H*.25,.5-H*.16,"#ffffff",{glow:1,top:"#ff7fd0",rx:Math.PI})}else n()<.5?g(v,R-.1,E,1.4+n(),"#2ab88a"):p(v,R-.1,E,1+n()*2.6,ms[n()*6|0])}for(let[y,b,M]of[[.12,1,"saci"],[.36,-1,"sapo"],[.56,1,"onca"],[.77,-1,"trilha"]]){let w=i.at(y),A=i.at(y,b*(w.hw+Nt+5));e.put(A.x,A.y,A.z,w.heading+Math.PI+b*.4,v=>{for(let E of[-1,1])v.box(E*2.4,-4,-.15,.4,7,.4,"#5a3f62");v.box(0,2.7,-.12,6.6,3.5,.14,"#8a6a4a"),v.sign(0,4.45,0,6.2,3.1,M)})}Vi(e,{post:"#5a3f62",post2:"#2f7a5a",cell:"largada",lamp:"#2affd0",deco:(y,b)=>{for(let M=0;M<15;M++){let w=(M-7)*b/7.8,A=.5+M*7%5*.22;y.box(w,8.7-A,.4,.06,A,.06,"#5fd08a"),y.ball(w,8.5-A,.4,.24,ms[M%6],{glow:1,sway:.5})}}});for(let y=0;y<34*e.den;y++){let b=(n()-.5)*.07+1,M=i.at(b),w=y&1?1:-1,A=i.at(b,w*(M.hw+Nt+1.8+n()*1.6)),v=-(1+(n()*7|0)+.3+n()*.4),E=["#4ad05a","#ff8a3a","#3fb8ff","#ffd23f"][y%4];e.put(A.x,A.y,A.z,Math.atan2(-A.rx*w,-A.rz*w),R=>{let N={sway:v};R.add(gt.ball0,0,.45,0,.62,.5,.6,ce(E,"#123",.3),{...N,top:E});for(let H of[-1,1])R.add(gt.ball0,H*.3,.95,.18,.2,.2,.2,"#fff",{...N}),R.box(H*.3,.9,.36,.1,.12,.05,"#111",N),R.add(gt.ball0,H*.6,.15,.1,.28,.2,.4,E,N)})}e.build();let d=e.own(new ye({transparent:!0,depthWrite:!1,side:ge,uniforms:{uT:e.time},vertexShader:"varying vec2 v; void main(){ v=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`uniform float uT; varying vec2 v; void main(){ float n=sin(v.x*38.+sin(v.y*5.+uT*2.)*1.2)*.5+.5; float s=fract(v.y*3.+uT*1.3+sin(v.x*23.)*.5); float w=smoothstep(.55,.95,s)*.6+n*.4; vec3 c=mix(vec3(.05,.42,.72),vec3(.75,1.,.97),w); c+=vec3(.4,.6,.6)*smoothstep(.16,0.,v.y); float e=smoothstep(0.,.1,v.x)*smoothstep(1.,.9,v.x); gl_FragColor=vec4(c,e*.93);
  #include <colorspace_fragment>
  }`}));for(let[y,b,M,w,A]of[[Math.PI,11,31,-2,18.2],[Math.PI*.62,6,25,-1,18],[Math.PI*1.45,5,24,0,18]]){let v=e.own(new un(b,M,6,8)),E=v.attributes.position;for(let N=0;N<E.count;N++){let H=(E.getY(N)+M/2)/M;E.setZ(N,(1-H)*2.2-Math.max(0,H-.86)*34)}let R=new ae(v,d);R.position.set(f[0]+Math.cos(y)*A,w+M/2,f[1]+Math.sin(y)*A),R.rotation.y=Math.atan2(Math.cos(y),Math.sin(y)),R.renderOrder=1,e.group.add(R)}let S=[];for(let y=0;y<[20,50,90][t];y++){let b=Math.PI*(.6+n()*.9);S.push([f[0]+Math.cos(b)*(20+n()*4),n()*5,f[1]+Math.sin(b)*(20+n()*4)])}e.flies(S,"#5ad8ff",420);let _=[];for(let y=0;y<[120,320,620][t];y++){let b=i.at(n()),M=(n()-.5)*70;_.push([b.x+b.rx*M,b.y+1.2+n()*8,b.z+b.rz*M])}return e.flies(_,"#d8ff5a",130),e.world({fog:new Qn("#1f5f74",45,400),background:Ot("#1f5f74").clone(),envLight:{sky:"#c0ccff",ground:"#5ab0a0",hemi:1.95,sun:"#bfe0ff",sunI:1.5},sunDir:s,minimapColor:"#22d39a"})}var Yr=["#ff2f8e","#19e3ff","#ffd02f","#9a5bff","#3dff8a","#ff6a2f"];function fd(i,t){let e=new Jn(i,t,51,9),n=e.r,s=new G(.35,.75,.4).normalize(),r=i.samples,a=6.4,o=(L,B,z,U)=>th(L,B,{border:z,cols:[B,z],...U});e.makeAtlas({largada:o("MARGINAL|NEON","#ff4fa0","#19e3ff"),seta:Gi("#16081f","#ffd02f"),pastel:o("PASTEL|24 HORAS","#ffd02f","#ff6a2f"),hotel:o("HOTEL|COCHILO","#ff4fa0","#9a5bff"),borracha:o("BORRACHARIA|DO FUTURO","#19e3ff","#3dff8a"),karaoke:o("KARAOK\xCA|DESAFINA","#c08aff","#ff4fa0"),lan:o("LAN HOUSE|DO CLEITON","#3dff8a","#19e3ff"),xis:o("XIS-TUDO|C\xD3SMICO","#ff6a2f","#ffd02f"),dente:o("DENTISTA|QUASE SEM DOR","#e8faff","#19e3ff"),padaria:o("PADARIA|LUA CHEIA","#ffe27a","#ff6a2f"),farma:o("FARM\xC1CIA|ABRE J\xC1 J\xC1","#3dff8a","#e8faff"),gym:o("ACADEMIA|AMANH\xC3 EU VOU","#ff2f5e","#ffd02f"),park:o("ESTACIONE|SE PUDER","#ffd02f","#19e3ff"),cafe:o("CAF\xC9|INS\xD4NIA","#ff9a4a","#ff4fa0"),chuva:o("GUARDA-CHUVA|2 MINUTOS CADA","#19e3ff","#ff4fa0"),transito:o("TR\xC2NSITO|LENTO: 97 KM","#ffb02f","#3a2a10",{bg:"#0a0805"})});let c=["pastel","hotel","borracha","karaoke","lan","xis","dente","padaria","farma","gym","park","cafe","chuva"],l=["#ffd02f","#ff4fa0","#19e3ff","#c08aff","#3dff8a","#ff6a2f","#bfefff","#ffe27a","#3dff8a","#ff2f5e","#ffd02f","#ff9a4a","#19e3ff"],h=[],f=[],u=[],p=[];e.along(26,Nt+1.5,(L,B,z,U,D)=>{if((z&1)===(B>0?1:0)){let Y=["#ffb86a","#8fd8ff"][z>>2&1];u.push([L,B,U,D,Y]),h.push({x:U,z:D,c:Ot(Y),r:10,i:.5}),f.push({x:U-L.rx*B*2,y:L.y+.09,z:D-L.rz*B*2,c:Ot(Y),w:1.3,len:22,i:1.1})}});let m=t===2?23:32,x=0;e.along(m,Nt+4.6,(L,B,z,U,D)=>{let Y=x++%c.length;if(L.s<.02||L.s>.985)return;p.push([L,B,U,D,Y,n()]);let J=i.at(L.s,B*(L.hw+1));h.push({x:J.x,z:J.z,c:Ot(l[Y]),r:12,i:.8}),f.push({x:J.x,y:L.y+.09,z:J.z,c:Ot(l[Y]),w:3.4,len:30,i:1.5})});let g=Kn((L,B,z,U)=>{L.fillStyle="#4c5270",L.fillRect(0,0,B,z);for(let D=0;D<4200;D++){let Y=50+U()*60|0;L.fillStyle=`rgba(${Y},${Y+6},${Y+34},.45)`,L.fillRect(U()*B,U()*z,2,2+U()*4)}for(let D=0;D<13;D++){let Y=U()*B,J=U()*z,et=24+U()*58,it=14+U()*34;for(let rt of[-z,0,z]){let lt=L.createRadialGradient(Y,J+rt,2,Y,J+rt,et);lt.addColorStop(0,"rgba(142,156,220,.6)"),lt.addColorStop(.75,"rgba(110,120,190,.42)"),lt.addColorStop(1,"rgba(90,100,170,0)"),L.fillStyle=lt,L.beginPath(),L.ellipse(Y,J+rt,et,it,0,0,7),L.fill()}}L.fillStyle="#e8edff";for(let D of[.27,.5,.73])for(let Y of[0,.5])L.fillRect(B*D-5,z*Y,10,z*.24);L.fillStyle="#ffd86a",L.fillRect(14,0,9,z),L.fillRect(B-23,0,9,z)}),d=Ot("#7a80b8");e.road({tex:g,texLen:15,color:(L,B,z)=>{let U=e.lightAt(h,z.x+z.rx*B,z.z+z.rz*B,new Lt(0,0,0));return U.multiplyScalar(1.25),U.r+=d.r,U.g+=d.g,U.b+=d.b,U},curb:["#ffd02f","#1c1c2c"],line:"#c8d0ff",shoulder:"#5a5f82",shoulder2:"#474b70",skirt:"#4a4f78",skirt2:"#232544",skirtTo:L=>L.y>a?L.y-1.5:-.2}),e.wallStrip(.9,.45,()=>["#3a3f66","#8a90c0"]);let S=Ot("#ff2f8e"),_=Ot("#19e3ff"),y=Ot("#9a5bff");e.led(.98,(L,B)=>{let z=L/r.length*6%1,U=Math.abs(z*2-1);return B>0?ce(S,y,U):ce(_,y,U)},void 0,.2);for(let L=0;L<r.length;L++){let B=r[L],z=r[(L+1)%r.length];if(B.y<=a)continue;e.cur=e.chunkOf(B.s);let U=(D,Y)=>[D.x+D.rx*Y*(D.hw+5.35),D.y-1.5,D.z+D.rz*Y*(D.hw+5.35)];e.face(U(B,-1),U(B,1),U(z,1),U(z,-1),"#2a2c4c"),L%12===0&&e.put(B.x,0,B.z,B.heading,D=>{D.box(0,-.5,0,5,B.y-2.6,2.2,"#5a5f8a",{top:"#3a3f66"}),D.box(0,B.y-3.4,0,20,2,2.4,"#4a4f78");for(let Y of[-1,1])D.box(Y*2.6,.5,0,.14,B.y-4.5,.5,Yr[L/12%6|0],{glow:1})})}let b=Kn((L,B,z,U)=>{L.fillStyle="#23264a",L.fillRect(0,0,B,z),L.fillStyle="#30345f",L.fillRect(40,40,B-80,z-80),L.fillStyle="#ffcf6a";for(let D=0;D<8;D++)L.fillRect(D*64+14,15,34,4),L.fillRect(15,D*64+14,4,34);for(let D=0;D<260;D++)L.fillStyle=["rgba(255,60,150,.10)","rgba(30,220,255,.10)","rgba(255,200,60,.09)","rgba(10,10,30,.3)"][D%4],L.fillRect(U()*B,U()*z,6+U()*26,4+U()*40)},512,512),M=e.own(new Mn(b));M.colorSpace=Ue,M.wrapS=M.wrapT=Oi,M.repeat.set(17,17),M.anisotropy=4;let w=new ae(e.own(new un(900,900).rotateX(-Math.PI/2)),e.own(new Ze({map:M})));w.position.set(394,0,0),e.group.add(w),e.ground=()=>0,e.water(-130,0,150,900,-1.2,{deep:"#0c1240",shallow:"#6a3fb8",foam:"#ff8ad0",seg:20,amp:.12,glow:.7});for(let L=-400;L<400;L+=40)e.at(-20,Math.max(-110,Math.min(120,L))),e.box(-55.5,-3,L+20,1,4,40,"#5a5f8a",{top:"#8a90c0"}),e.box(-55.4,1,L+20,.3,.12,40,"#19e3ff",{glow:1});let A=Kn((L,B,z,U)=>{L.fillStyle="#161a3c",L.fillRect(0,0,B,z);let D=16;for(let Y=0;Y<D;Y++)for(let J=0;J<D;J++){let et=U(),it=B/D;L.fillStyle=et<.5?"#20264f":et<.74?"#ffd88a":et<.84?"#ffb45a":et<.92?"#7fd8ff":et<.96?"#ff8ac8":"#2f3a78",L.globalAlpha=et<.5?1:.55+U()*.45,L.fillRect(J*it+6,Y*it+7,it-12,it-13),L.globalAlpha=1}},512,512),v=e.own(new Mn(A));v.colorSpace=Ue,v.wrapS=v.wrapT=Oi,v.anisotropy=4,e.mat.win=e.own(new Ze({map:v,vertexColors:!0}));let E=(L,B,z,U,D,Y,J,et={})=>e.put(L,0,B,Y,it=>{let lt=Math.floor(n()*16)/16,St=Math.floor(n()*16)/16,k=(ct,Z,ot,$)=>{it.add(gt.box,0,$,0,ct,Z,ot,ce(J,"#8a5aff",.3),{bk:"win",uv:[lt,St,lt+Math.round(ct/52*16)/16,St+Math.round(Z/52*16)/16],top:"#ffffff"}),it.box(0,$+Z,0,ct+.5,.7,ot+.5,"#3a3f70",{top:"#5a5fa0"})};if(k(z,U,D,0),U>30&&n()<.6&&(k(z*.66,U*.28,D*.66,U+.6),U+=U*.28+.6),et.near||n()<.5){let ct=Yr[n()*6|0];for(let Z of[-1,1])it.box(Z*(z/2+.1),0,D/2+.1,.28,U,.28,ct,{glow:1});n()<.6&&it.box(0,U+.5,D/2+.2,z+.6,.3,.3,ct,{glow:1})}if(n()<.5&&(it.box(0,U,0,.3,9,.3,"#8a90c0"),it.ball(0,U+9,0,.5,"#ff3a3a",{glow:1,sway:.9})),et.near){for(let ct=0;ct<2;ct++)if(n()<.75){let Z=n()*c.length|0;it.box(0,4.5+ct*9+0,D/2+.25,Math.min(z,11),5.2,.3,"#0b0818"),it.sign(0,7.1+ct*9,D/2+.45,Math.min(z,11)-.4,4.9,c[Z])}}}),R=["#ffffff","#b8c0ff","#ffc8e8","#c8f0ff","#ffe8c0"];for(let[L,B,z,U,D,Y]of p)e.occ.push([z,U,4]),e.put(z,L.y,U,L.heading+Math.PI+B*.62,J=>{let et=3.2+Y*1.8,it=L.y>a?1.4:L.y+.2;J.box(0,-it,-.3,.55,et+it+4.4,.55,"#4a4f78"),J.box(0,et,-.2,7.8,4.1,.35,"#1a1433"),J.sign(0,et+2.05,.02,7.4,3.7,c[D],{sway:Y>.7?.5:0});for(let rt of[0,4.1])J.box(0,et+rt-.1,-.1,8,.2,.5,l[D],{glow:1,sway:.3})}),L.y>a&&e.put(z-L.rx*B*2,L.y,U-L.rz*B*2,L.heading,J=>J.box(0,-1.6,0,5,.6,1.2,"#4a4f78"));for(let[L,B,z,U,D]of u)e.put(z,L.y,U,Math.atan2(-L.rx*B,-L.rz*B),Y=>{Y.box(0,-1,0,.28,10.5,.28,"#6a70a0",{top:"#a8b0e0"}),Y.box(0,9.4,1,.22,.22,2.4,"#a8b0e0"),Y.box(0,9.15,2,.6,.22,1.3,D,{glow:1})});e.along(17,Nt+17,(L,B,z,U,D,Y)=>{if(U<12)return;let J=12+n()*5,et=11+n()*4;e.claim(U,D,8.2)&&E(U,D,J,14+n()*26+L.y,et,Y,R[n()*5|0],{near:1})});for(let L=0;L<260*e.den;L++){let B=20+n()*330,z=-330+n()*640;if(e.claim(B,z,9.5)){let U=e.near(B,z)[0];E(B,z,12+n()*6,22+n()*34+We(50,170,U)*48*n(),12+n()*6,(n()*4|0)*1.571,R[n()*5|0])}}e.cur="far";let N=(L,B,z,U)=>{let D=(n()*16|0)/16;e.root=null,e.cur="far",e.add(gt.box,L,0,B,z,U,z,"#9a86e8",{bk:"win",uv:[D,D,D+z/60,D+U/60],top:"#c8b8ff"}),n()<.3&&e.box(L,U,B,z+.6,.8,z+.6,Yr[n()*6|0],{glow:1})};for(let L=0;L<[46,80,120][t];L++)N(-225-n()*120,-420+n()*840,14+n()*12,24+n()*n()*110);for(let L=0;L<[30,50,80][t];L++){let B=-1.7+n()*3.4;N(80+Math.cos(B)*400,Math.sin(B)*420,20+n()*16,60+n()*120)}{let B=i.at(.345),z=B.hw+Nt+2.4,U=B.y+44;e.put(B.x,B.y,B.z,B.heading,D=>{for(let Y of[-1,1])D.tube(Y*z,-B.y-1,0,Y*z,12,0,1.5,"#5a5f9a",{top:"#8a90d0"}),D.tube(Y*z,12,0,Y*.8,44,0,1.3,"#8a90d0",{top:"#e8ecff"}),D.tube(Y*(z-1.45),1,-.9,Y*(z-1.45),12,-.9,.14,"#ff2f8e",{glow:1}),D.tube(Y*z,12,-1.35,Y*.8,44,-1.35,.18,"#ff2f8e",{glow:1,top:"#19e3ff"});D.box(0,11.4,0,z*2,1.5,1.6,"#8a90d0"),D.box(0,11.1,-.9,z*2,.22,.2,"#19e3ff",{glow:1}),D.ball(0,45,0,1.6,"#ff3a5a",{glow:1,sway:.8})});for(let D of[-1,1])for(let Y of[-1,1])for(let J=1;J<=(t?8:5);J++){let et=i.at(.345+Y*J*7.2/i.length,D*(i.at(.345+Y*J*7.2/i.length).hw+Nt+.9)),it=U-2-J*.2-(8-J)*2.1;e.cur=e.chunkOf(.345),e.tube(et.x,et.y+.5,et.z,B.x+B.rx*D*(U-it)*.22,it,B.z+B.rz*D*(U-it)*.22,.1,"#ff5aa8",{glow:1,top:"#5af0ff"})}}for(let L of[.24,.62,.8]){let B=i.at(L),z=B.hw+Nt+1.8;e.put(B.x,B.y,B.z,B.heading+Math.PI,U=>{for(let D of[-1,1])U.box(D*z,B.y>a?-1.5:-B.y,0,.6,10.6+(B.y>a?1.5:B.y),.6,"#6a70a0");U.box(0,10,0,z*2,.5,.5,"#6a70a0"),U.box(0,9,0,11,4.4,.5,"#15152a"),U.sign(0,11.2,.3,10.4,4,"transito")})}e.pads("#2a0a5a","#19e3ff","#ffd02f","#ff2f8e"),e.startLine("#e8ecff","#14142a"),e.arrows("seta","#4a4f78",{glowBack:"#ffd02f"}),Vi(e,{post:"#2a2c58",post2:"#7a80c0",cell:"largada",lamp:"#ff2f8e",deco:(L,B)=>{for(let z of[8.55,13])L.box(0,z,.4,B*2,.16,.16,z>10?"#19e3ff":"#ff2f8e",{glow:1,sway:.3})}}),wi(e,.032,1,26,Yr,Nn,"#6a70a0"),wi(e,.965,1,26,Yr,Nn,"#6a70a0");for(let L=-400;L<400;L+=40){e.at(-20,Math.max(-110,Math.min(120,L))),e.box(-39,-.6,L+20,32,.7,40,"#2a2e52");for(let B=0;B<4;B++)for(let z of[-46,-32])e.box(z,.1,L+5+B*10,.25,.04,4,"#c8d0ff");e.box(-39,.1,L+20,.9,.8,40,"#6a70a0",{top:"#a8b0e0"})}e.build(),e.wet(f);let H=e.loose(L=>{L.box(0,.35,0,1.9,.75,4.2,"#fff"),L.box(0,1.1,-.2,1.6,.7,2.2,"#22263f",{top:"#5a6a9a"})}),T=e.loose(L=>{for(let B of[-1,1])L.box(B*.65,.6,2.12,.45,.3,.1,"#fff8d0",{glow:1}),L.box(B*.65,.6,-2.12,.5,.28,.1,"#ff2030",{glow:1}),L.add(gt.quad,B*.65,.14,5.2,.9,6,1,"#5a5030",{glow:1,rx:-Math.PI/2}),L.add(gt.quad,B*.65,.14,-4.4,.8,4,1,"#5a0a18",{glow:1,rx:-Math.PI/2})}),P=[18,34,54][t],O=Array.from({length:P},(L,B)=>({l:B%4,o:B/P*640+n()*8,v:0,bus:n()<.16})),V=[-28.5,-35.5,-42.5,-49.5],X=(L,B,z)=>{let U=O[L],D=U.l<2?-1:1,Y=(U.o+B*(10+U.l*2.2))%640-320;z.position.set(V[U.l],.1,D*Y),z.rotation.set(0,D>0?0:Math.PI,0),z.scale.set(1.1,U.bus?2:1.1,U.bus?2.1:1.1)},q=e.inst(H,new In({vertexColors:!0}),P,X);return O.forEach((L,B)=>q.setColorAt(B,Ot(L.bus?"#ff9a2f":["#d8dcf0","#ff4f6a","#4a8aff","#ffd02f","#8a90b0","#3a3f58"][B%6]))),e.inst(T,new Ze({vertexColors:!0}),P,X),e.sky([[-1,"#3a1a5a"],[-.02,"#7a2f8a"],[.06,"#5a2a86"],[.22,"#2f1f66"],[.5,"#181344"],[1,"#0a0826"]],{sun:s,sunColor:"#8a7aff",sunSize:0,halo:.15}),e.rain([260,700,1300][t],"#a8c0ff",.32),e.world({fog:new Qn("#4a2470",60,520),background:Ot("#4a2470").clone(),envLight:{sky:"#c8c8ff",ground:"#c070b0",hemi:2,sun:"#c8d0ff",sunI:1.1},sunDir:s,minimapColor:"#b14dff"})}var Ho={orla:{id:"orla",halfWidth:8.5,points:[[0,3,0,9.5],[48,3,0,9.5],[108,4,4],[158,7,28],[180,12,74],[156,17,116],[106,21,124,8],[62,24,100,8],[16,26,82,8],[-24,28,100,8],[-42,28,144],[-86,25,168],[-136,20,150,8],[-156,14,106,8],[-140,9,64,8],[-149.9,5,29.7],[-128,3,2,9],[-84,3,0,9.5],[-42,3,0,9.5]],boosts:[{s:.075,lat:-3,w:4,len:7},{s:.335,lat:3,w:4,len:7},{s:.62,lat:0,w:4,len:7},{s:.86,lat:3,w:4,len:7}],ramps:[{s:.41,lat:0,w:10,len:8,h:1.5}],boxes:[.13,.29,.47,.7,.9]},arraial:{id:"arraial",halfWidth:8.5,points:[[0,8,0,9],[0,8,46,9],[-6,10,92],[-40,14,126],[-88,17,122],[-116,18,82],[-104,14,38,8],[-128,9,-4,8],[-176,5,-14],[-212,2,-50],[-200,1,-98],[-154,2,-120],[-116,6,-94,8],[-78.3,10,-72.5,8],[-47,12,-98.5,8],[-55.2,11,-143.4],[-33.6,9,-164.3],[-4,8,-150,8.5],[0,8,-88,9],[0,8,-44,9]],boosts:[{s:.06,lat:3,w:4,len:7},{s:.335,lat:0,w:4,len:7},{s:.45,lat:-3,w:4,len:7},{s:.66,lat:2,w:4,len:7}],ramps:[{s:.375,lat:0,w:10,len:8,h:1.6},{s:.635,lat:-3,w:6,len:7,h:1.3}],boxes:[.11,.27,.42,.6,.86]},mata:{id:"mata",halfWidth:8,points:[[-20,12,0,9],[-62,12,0,9],[-106,11,-6],[-140,8,-34],[-138,4,-80],[-96,1,-102],[-52,0,-84,9],[-10,0,-66,9],[34,1,-80],[52,4,-122],[92,8,-146],[138,12,-128],[150,16,-84],[116,18,-52],[122,19,-10,8],[164,20,16],[166,20,62],[122,18,84],[86,15,63.9],[84,12,30,8.5],[62,12,4,9],[22,12,0,9]],boosts:[{s:.05,lat:-3,w:4,len:7},{s:.215,lat:0,w:4,len:7},{s:.39,lat:3,w:4,len:7},{s:.8,lat:-2,w:4,len:7}],ramps:[{s:.27,lat:0,w:10,len:8,h:1.5},{s:.935,lat:0,w:8,len:7,h:1.3}],boxes:[.1,.31,.46,.63,.84]},marginal:{id:"marginal",halfWidth:9.5,points:[[0,2,0,10],[0,2,-50,10],[0,3,-110,10],[18,5,-160],[64,9,-178],[104,13,-150],[104,15,-100],[124,16,-56],[168,16,-40],[196,14,-4],[176,10,38],[130,7,48],[98,5,76],[106,3,122],[82,2,160],[34,2,162],[4,2,130,10],[0,2,84,10],[0,2,42,10]],boosts:[{s:.05,lat:4,w:4,len:8},{s:.115,lat:0,w:4,len:7},{s:.36,lat:0,w:4,len:8},{s:.55,lat:-3,w:4,len:7},{s:.93,lat:4,w:4,len:8}],ramps:[{s:.128,lat:0,w:12,len:9,h:1.7},{s:.885,lat:-4,w:7,len:7,h:1.3}],boxes:[.09,.31,.47,.66,.84]}};var D2={orla:cd,arraial:ld,mata:hd,marginal:fd};function ud(i,{quality:t=2}={}){return D2[i.id](i,t)}function dd(){let i={},t=new Map,e=(x,...g)=>(i[x]||[]).forEach(d=>{try{d(...g)}catch(S){console.error(S)}}),n={get(x){try{return sessionStorage.getItem(x)}catch(g){return null}},set(x,g){try{sessionStorage.setItem(x,g)}catch(d){}}},s=null,r=400,a=null,o=0,c=x=>{s&&s.readyState===1&&s.send(JSON.stringify(x))},l={room:null,players:t,on(x,g){return(i[x]=i[x]||[]).push(g),l},send(x,g){let d=t.get(x);if(g&&g.k==="state"&&d&&(d.state=g),d&&d.rel&&d.rel.readyState==="open"&&(g.k==="hud"||g.k==="fx"))try{d.rel.send(JSON.stringify(g));return}catch(S){}c({t:"m",pid:x,d:g})},broadcast(x){x&&x.k==="state"&&(a=x,t.forEach(g=>{g.state=null})),x.k==="hud"||x.k==="fx"?t.forEach((g,d)=>l.send(d,x)):c({t:"m",pid:null,d:x})},kick(x){c({t:"kick",pid:x})}};function h(x){let g=x.pc;if(x.pc=x.rel=null,g)try{g.close()}catch(d){}}function f(x,g){let d=t.get(x);if(!(!d||!g||typeof g!="object")){if(g.k==="rtc")return void u(x,d,g);if(g.k==="in"){if(!(g.n>d.n))return;d.n=g.n;let S=g.i|0;d.raw!==null&&S>d.raw&&(d.acc+=S-d.raw),d.raw=S;let _=+g.s;g={k:"in",s:_===_?Math.max(-1,Math.min(1,_)):0,d:g.d?1:0,b:g.b?1:0,i:d.acc,n:g.n}}e("msg",x,g)}}async function u(x,g,d){if(typeof RTCPeerConnection!="undefined")try{if(d.offer){h(g),g.ice=[];let S=g.pc=new RTCPeerConnection({iceServers:[{urls:"stun:stun.l.google.com:19302"}]});if(S.onicecandidate=y=>{y.candidate&&g.pc===S&&c({t:"m",pid:x,d:{k:"rtc",id:d.id,ice:y.candidate.toJSON()}})},S.ondatachannel=y=>{let b=y.channel;b.onmessage=M=>{if(g.pc===S){let w;try{w=JSON.parse(M.data)}catch(A){return}f(x,w)}},b.label==="rel"&&(g.rel=b,b.onclose=()=>{g.rel===b&&(g.rel=null)})},await S.setRemoteDescription({type:"offer",sdp:d.offer}),await S.setLocalDescription(await S.createAnswer()),g.pc!==S)return;c({t:"m",pid:x,d:{k:"rtc",id:d.id,answer:S.localDescription.sdp}});let _=g.ice;g.ice=null;for(let y of _)await S.addIceCandidate(y).catch(()=>{})}else d.ice&&g.pc&&(g.ice?g.ice.push(d.ice):await g.pc.addIceCandidate(d.ice).catch(()=>{}))}catch(S){h(g)}}function p(){s=new WebSocket((location.protocol==="https:"?"wss://":"ws://")+location.host+"/ladeira/ws");let x=s;s.onopen=()=>{o=Date.now(),c({t:"host",code:n.get("la_code")||void 0,secret:n.get("la_secret")||void 0})},s.onmessage=g=>{if(x!==s)return;o=Date.now();let d;try{d=JSON.parse(g.data)}catch(S){return}if(d.t==="m")f(d.pid,d.d);else if(d.t==="room")r=400,n.set("la_code",d.code),n.set("la_secret",d.secret),l.room&&l.room.code!==d.code&&[...t.keys()].forEach(m),l.room={code:d.code,urls:d.urls,qr:d.qr,qrs:d.qrs},e("status",{online:!0}),e("room",l.room),setTimeout(()=>t.forEach((S,_)=>{S.on||m(_)}),3e4);else if(d.t==="pjoin"){let S=t.get(d.pid),_=!!S;S||t.set(d.pid,S={pc:null,rel:null,ice:null,n:-1,raw:null,acc:0,state:null}),S.n=-1,S.raw=null,S.name=d.name,S.on=d.on!==!1,e("join",{pid:d.pid,name:d.name,re:_}),e("conn",{pid:d.pid,on:S.on});let y=S.state||_&&a;y&&c({t:"m",pid:d.pid,d:y})}else if(d.t==="pleave")m(d.pid);else if(d.t==="pconn"){let S=t.get(d.pid);S&&(S.on=d.on,d.on||h(S),e("conn",{pid:d.pid,on:d.on}))}},s.onclose=g=>{x===s&&(t.forEach(d=>{d.on=!1}),e("status",{online:!1}),g.code!==4e3&&(setTimeout(p,r),r=Math.min(5e3,r*1.7)))}}function m(x){let g=t.get(x);g&&(h(g),t.delete(x),e("leave",{pid:x}))}return setInterval(()=>{s&&s.readyState===1&&(Date.now()-o>15e3?s.close():c({t:"ping"}))},4e3),setTimeout(p,0),l}var U2=Math.PI*2,ih=(i,t,e)=>i<t?t:i>e?e:i,sh=7,pe=()=>(sh=sh*16807%2147483647,sh/10737418235e-1-1),Xt=(i,t)=>{let e=Math.floor(i*32e3),n=new Float32Array(e);for(let s=0;s<e;s++)n[s]=t(s/32e3,s);return n},be=(i,t,e)=>i<t?i/t:Math.exp(-(i-t)/e),Zr=i=>{let t=0;return e=>t+=i*(e-t)},Xi=i=>{let t=Zr(i);return e=>e-t(e)},_e=(i,t)=>{let e=0,n=0;return(s,r)=>{let a=Math.min(.9,2*Math.sin(Math.PI*Math.min(r,4923.076923076923)/32e3));e+=a*n;let o=s-e-i*n;return n+=a*o,t==="l"?e:t==="h"?o:n}},It=()=>{let i=0;return(t,e)=>(i+=t/32e3,i-=Math.floor(i),e==="saw"?2*i-1:e==="sq"?i<.5?1:-1:e==="tri"?4*Math.abs(i-.5)-1:Math.sin(i*U2))},N2=(i,t)=>{let e=1e-6;for(let a of i)e=Math.max(e,Math.abs(a));let n=(t||.9)/e,s=i.length,r=Math.min(400,s>>2);for(let a=0;a<s;a++)i[a]*=n*Math.min(1,(s-1-a)/r);return i},F2=i=>440*Math.pow(2,(i-69)/12),Je=(i,t,e,n)=>{let s=t*(i.length-1)+e,r=new Float32Array(Math.ceil(s*32e3));return i.forEach((a,o)=>{let c=It(),l=It(),h=Math.floor(o*t*32e3),f=Math.floor(e*32e3);for(let u=0;u<f&&h+u<r.length;u++){let p=u/32e3;r[h+u]+=n(c,l,F2(a),p)*be(p,.004,e*.28)}}),r},js=(i,t,e)=>i(e)*.7+t(e*2.01)*.3,tr=(i,t,e)=>i(e,"tri")*.7+t(e*2,"sq")*.14,rh={surdo:()=>{let i=It();return Xt(.55,t=>i(56+60*Math.exp(-t*40))*be(t,.002,.17))},surdo2:()=>{let i=It();return Xt(.4,t=>i(78+50*Math.exp(-t*45))*be(t,.002,.1))},kick:()=>{let i=It(),t=Zr(.3);return Xt(.32,e=>Math.tanh(1.8*i(46+170*Math.exp(-e*48))*be(e,.001,.09))+t(pe())*.3*Math.exp(-e*300))},boom:()=>{let i=It();return Xt(.6,t=>Math.tanh(2.2*i(44+95*Math.exp(-t*26))*be(t,.001,.19)))},alfaia:()=>{let i=It(),t=It(),e=Zr(.12);return Xt(.5,n=>i(66+46*Math.exp(-n*30))*be(n,.002,.14)+t(151)*.3*be(n,.001,.05)+e(pe())*.9*Math.exp(-n*90))},zab:()=>{let i=It();return Xt(.42,t=>i(70+38*Math.exp(-t*34))*be(t,.002,.13))},bacalhau:()=>{let i=Xi(.35),t=It();return Xt(.09,e=>(i(pe())*.8+t(330)*.4)*Math.exp(-e*60))},caixa:()=>{let i=Xi(.25),t=It();return Xt(.17,e=>i(pe())*be(e,.001,.04)+t(205)*.5*Math.exp(-e*45))},clap:()=>{let i=_e(.5);return Xt(.24,t=>{let e=t<.03?Math.exp(-(t%.01)*260):Math.exp(-(t-.03)*22);return i(pe(),1500)*e})},tamb:()=>{let i=It(),t=It();return Xt(.08,e=>(i(690)+.6*t(1130)+pe()*.4*Math.exp(-e*500))*Math.exp(-e*65))},shaker:()=>{let i=_e(.8,"h");return Xt(.08,t=>i(pe(),4300)*be(t,.014,.017))},hat:()=>{let i=Xi(.6);return Xt(.06,t=>i(pe())*Math.exp(-t*85))},tri:()=>{let i=It(),t=It(),e=It();return Xt(.5,n=>(i(3960)+.7*t(6270)+.4*e(8850))*be(n,.001,.11))},tric:()=>{let i=It(),t=It();return Xt(.06,e=>(i(3960)+.7*t(6270))*Math.exp(-e*90))},ago1:()=>{let i=It(),t=It();return Xt(.28,e=>(i(885)+.55*t(1490))*be(e,.001,.05))},ago2:()=>{let i=It(),t=It();return Xt(.28,e=>(i(662)+.55*t(1117))*be(e,.001,.055))},cuica:()=>{let i=It(),t=_e(.25);return Xt(.26,e=>{let n=430+330*Math.sin(Math.min(1,e/.2)*Math.PI);return(t(i(n,"saw"),n*1.5)+pe()*.05)*Math.sin(Math.min(1,e/.25)*Math.PI)})},zap:()=>{let i=It();return Xt(.16,t=>i(180+1500*Math.exp(-t*38),"sq")*Math.exp(-t*26))},crash:()=>{let i=Xi(.5);return Xt(1.3,t=>i(pe())*be(t,.002,.33))}},ah={bass:{base:36,len:.9,f:()=>{let i=It(),t=It(),e=_e(.7,"l");return Xt(1.1,n=>e(i(65.4,"saw")*.6+t(65.4)*.9,180+900*Math.exp(-n*9))*be(n,.004,.5))}},sub:{base:36,f:()=>{let i=It(),t=It(),e=_e(.4,"l");return Xt(1.1,n=>Math.tanh(1.6*e(i(65.4,"sq")*.5+t(65.8,"saw")*.6,160+1500*Math.exp(-n*14)))*be(n,.004,.6))}},viola:{base:60,f:()=>{let i=Math.round(122.31013263005008),t=new Float32Array(i),e=Zr(.55);for(let s=0;s<i;s++)t[s]=e(pe());let n=0;return Xt(1.2,s=>{let r=(n+1)%i,a=t[n];return t[n]=(t[n]+t[r])*.4975,n=r,a*be(s,.001,.6)})}},sanfona:{base:60,f:()=>{let i=It(),t=It(),e=It(),n=_e(.6,"l");return Xt(1.6,s=>n(i(261.6,"sq")*.4+t(263.4,"saw")*.45+e(523.9,"saw")*.25,2300)*Math.min(1,s/.025)*(.88+.12*Math.sin(s*34)))}},flauta:{base:72,f:()=>{let i=It(),t=It(),e=_e(.5);return Xt(1.6,n=>{let s=523.25*(1+.006*Math.sin(n*33)*Math.min(1,n*3));return(i(s)+.18*t(s*2)+e(pe(),1700)*(.1+.5*Math.exp(-n*40)))*Math.min(1,n/.03)})}},metal:{base:60,f:()=>{let i=It(),t=It(),e=_e(.65,"l");return Xt(1.4,n=>e(i(261.6,"saw")+t(262.9,"saw")*.8,700+2300*Math.min(1,n/.05)*Math.exp(-n*1.8))*Math.min(1,n/.018))}},lead:{base:72,f:()=>{let i=It(),t=It(),e=_e(.55,"l");return Xt(1.6,n=>{let s=523.25*(1+.005*Math.sin(n*36)*Math.min(1,n*4));return e(i(s,"sq")*.5+t(s*1.006,"saw")*.5,3e3)*Math.min(1,n/.008)})}},plim:{base:72,f:()=>{let i=It(),t=It(),e=It();return Xt(.8,n=>(i(523.25)+.35*e(1571)*Math.exp(-n*16)+.25*t(1046.5)*Math.exp(-n*6))*be(n,.002,.16))}},pad:{base:60,f:()=>{let i=[It(),It(),It()],t=_e(1,"l");return Xt(2.6,e=>t(i[0](261,"saw")+i[1](262.6,"saw")+i[2](130.4,"saw"),900)*Math.min(1,e/.25))}}},$r={count:()=>Je([67],.1,.4,(i,t,e)=>i(e,"tri")+t(e*2)*.4),go:()=>{let i=Je([72,79,84],.012,1,(e,n,s)=>e(s,"tri")*.6+n(s*1.004,"saw")*.22),t=Xi(.3);for(let e=0;e<i.length;e++)i[e]+=t(pe())*.35*Math.exp(-e/32e3*14);return i},boost:()=>{let i=_e(.45),t=It();return Xt(1,e=>i(pe(),350+3600*Math.min(1,e*4)*Math.exp(-e*1.4))*be(e,.03,.3)*1.3+t(110+330*Math.min(1,e*3),"saw")*.22*be(e,.02,.2))},mini1:()=>Je([76,83],.045,.2,tr),mini2:()=>Je([79,86,91],.045,.24,tr),mini3:()=>Je([81,88,93,100],.045,.34,tr),hop:()=>{let i=It();return Xt(.15,t=>i(240+1700*t)*be(t,.004,.04))},land:()=>{let i=It(),t=Zr(.2),e=_e(.1);return Xt(.3,n=>{let s=pe();return i(80+80*Math.exp(-n*40))*Math.exp(-n*18)+t(s)*.8*Math.exp(-n*28)+e(s,2400)*.12*Math.exp(-n*22)})},bump:()=>{let i=It(),t=_e(.3);return Xt(.24,e=>i(150*Math.exp(-e*6)+50)*Math.exp(-e*22)+t(pe(),900)*.7*Math.exp(-e*34))},hit:()=>{let i=It(),t=_e(.35),e=It();return Xt(.75,n=>t(pe(),1300)*1.2*Math.exp(-n*28)+i(140*Math.exp(-n*8)+45)*Math.exp(-n*11)+e(620+260*Math.sin(n*44)-420*n,"tri")*.34*be(n,.05,.22))},box:()=>{let i=Je([84,88,91,96],.05,.3,js),t=Xi(.4);for(let e=0;e<i.length;e++){let n=e/32e3;i[e]=i[e]*.6+t(pe())*.7*Math.exp(-n*32)}return i},roll:()=>{let i=It();return Xt(.05,t=>i(1250,"tri")*Math.exp(-t*90))},itemready:()=>Je([79,84,88],.06,.4,js),throw:()=>{let i=_e(.3);return Xt(.32,t=>i(pe(),700+2600*Math.sin(Math.min(1,t/.3)*Math.PI))*Math.sin(Math.min(1,t/.32)*Math.PI))},coco:()=>{let i=Xt(.5,()=>0);return[0,.11,.2,.28].forEach((t,e)=>{let n=It(),s=It();for(let r=Math.floor(t*32e3),a=0;r<i.length;r++,a++){let o=a/32e3;i[r]+=(n(410+e*45)+.6*s(905+e*60))*Math.exp(-o*55)*(1-e*.18)}}),i},chinelo:()=>{let i=_e(.3),t=Xi(.3);return Xt(.62,e=>{let n=pe();return i(n,900+700*Math.sin(e*60))*.6*Math.min(1,e*8)*(e<.42?1:0)+(e>.42?t(n)*1.6*Math.exp(-(e-.42)*55):0)})},jaca:()=>{let i=_e(.18,"l"),t=It();return Xt(.55,e=>i(pe(),260+900*Math.exp(-e*9)*(1+.6*Math.sin(e*95)))*be(e,.004,.13)+t(190*Math.exp(-e*9)+60)*.7*Math.exp(-e*13))},splash:()=>{let i=_e(.4),t=It();return Xt(.8,e=>i(pe(),1500*Math.exp(-e*2)+500)*be(e,.02,.18)+t(500+700*(e*11%1))*.16*Math.exp(-e*6))},shield:()=>{let i=Je([69,76,81],.05,.6,js),t=_e(.3);for(let e=0;e<i.length;e++){let n=e/32e3;i[e]+=t(pe(),500+4e3*n)*.6*be(n,.06,.08)}return i},shieldbreak:()=>{let i=Xi(.5),t=Je([98,91,95,86,80],.035,.25,js);for(let e=0;e<t.length;e++)t[e]=t[e]*.5+i(pe())*.7*Math.exp(-e/32e3*17);return t},pamonha:()=>{let i=It(),t=It(),e=_e(.35),n=_e(.3,"l"),s=It();return Xt(1.25,r=>{let a=r<.16?440:r<.32?554:659,o=r<.62?1:Math.exp(-(r-.62)*12);return e(Math.tanh(3*(i(a,"saw")+t(a*1.01,"sq"))),1300)*.55*o+(r>.3?(s(38+90*Math.exp(-(r-.3)*9))+n(pe(),380)*.7)*Math.exp(-(r-.3)*4.5):0)})},apagao:()=>{let i=It(),t=It(),e=_e(.3);return Xt(1.5,n=>(n<.16?e(pe(),3e3)*.9*(Math.sin(n*210)>0?1:.1):0)+(i(330*Math.exp(-n*2.3)+28,"saw")*.4+t(332*Math.exp(-n*2.3)+28,"sq")*.2)*be(n,.02,.5))},frevo:()=>Je([74,78,81,86,83,86,90,93],.075,.26,(i,t,e)=>i(e,"saw")*.35+t(e*1.005,"sq")*.25),lap:()=>Je([76,81,85],.09,.5,js),final:()=>Je([69,69,76,69,76,81,88],.095,.55,(i,t,e)=>i(e,"saw")*.35+t(e*1.006,"saw")*.3),finish:()=>Je([72,76,79,76,79,84,88,91,96],.1,.9,(i,t,e)=>i(e,"tri")*.6+t(e*1.004,"saw")*.22),click:()=>{let i=It();return Xt(.06,t=>i(900-4e3*t,"tri")*Math.exp(-t*75))},join:()=>Je([67,74,79],.07,.35,tr),ready:()=>Je([79,86],.08,.35,js),place_up:()=>Je([81,86],.055,.18,tr),place_down:()=>Je([74,69],.065,.18,tr)},O2={hit:1.15,jaca:1.1,splash:1,roll:.35,click:.5,place_up:.45,place_down:.4,hop:.4,bump:.8,land:.95,mini1:.55,mini2:.6,mini3:.7,throw:.7,count:.9},oh={C:0,"C#":1,D:2,Eb:3,E:4,F:5,"F#":6,G:7,"G#":8,A:9,Bb:10,B:11},z2=i=>{let t=/^([A-G](?:#|b)?)(\d)$/.exec(i);return oh[t[1]]+12*(+t[2]+1)},B2={"":[0,4,7],m:[0,3,7],7:[0,4,7,10],m7:[0,3,7,10],M7:[0,4,7,11],m6:[0,3,7,9],6:[0,4,7,9],sus:[0,5,7]},k2=i=>{let t=/^([A-G](?:#|b)?)(.*)$/.exec(i);return{r:oh[t[1]],q:B2[t[2]]}},pd={menu:{bpm:102,sw:.12,lead:"plim",comp:"viola",bassI:"bass",lv:.5,drums:{surdo:"........x.......",surdo2:"x...........o...",tamb:"x.x..x.x.x..x.x.",shaker:"xooxxooxxooxxoox",ago1:"x.....x...x.....",ago2:"...x........x..."},compP:"x..x..x...x..x..",bassP:"0:0:3 6:7:2 8:0:3 14:7:2",A:{ch:"DM7 Bm7 Em7 A7 F#m7 Bm7 G6 A7",m:["0:F#5:2 3:A5:2 6:E5:3 11:D5:2","2:D5:2 5:F#5:2 8:B4:5","0:E5:2 3:G5:2 6:D5:3 11:B4:2","2:C#5:2 5:E5:2 8:A4:3 13:C#5:3","0:A5:3 4:C#6:2 7:A5:2 10:F#5:3","2:D5:2 5:F#5:3 10:B5:4","0:B5:2 3:G5:2 6:E5:2 9:D5:2 12:B4:3","0:C#5:3 4:E5:2 7:G5:2 10:A5:5"]},B:{ch:"GM7 A7 F#m7 Bm7 Em7 A7 DM7 A7",m:["0:B5:6 8:A5:2 11:G5:2","0:A5:5 7:G5:2 10:E5:4","0:F#5:6 8:E5:2 11:C#5:2","0:D5:8","2:E5:2 5:G5:2 8:B5:2 11:D6:3","2:C#6:2 5:A5:2 8:G5:2 11:E5:3","0:F#5:2 3:D5:2 6:A5:6",""]}},results:{bpm:118,sw:.1,lead:"metal",comp:"viola",bassI:"bass",lv:.42,drums:{surdo:"....x.......x...",surdo2:"x.......x.....o.",caixa:"x.oox.oxo.oxx.oo",tamb:"x.x.xx.x.x.xx.x.",shaker:"xoxoxoxoxoxoxoxo",ago1:"x...x.......x...",ago2:"......x...x....."},compP:"x.x..x.xx.x..x..",bassP:"0:0:3 4:7:2 8:0:3 12:7:3",A:{ch:"F Bb F C7 Dm Bb C7 F",m:["0:C5:2 2:F5:2 4:A5:3 8:C6:3 12:A5:3","0:Bb5:3 4:A5:2 6:G5:2 8:F5:5","0:A5:2 2:F5:2 4:C5:3 8:F5:3 12:A5:3","0:G5:6 8:E5:2 10:G5:2 12:Bb5:3","0:A5:3 4:D6:3 8:C6:2 10:A5:2 12:F5:3","0:D5:2 2:F5:2 4:Bb5:4 10:A5:2 12:G5:3","0:C6:3 4:Bb5:2 6:G5:2 8:E5:2 10:G5:2 12:C6:3","0:F5:3 4:C6:2 7:F6:6"]},B:{ch:"Bb C7 Am Dm Bb C7 F F",m:["0:D6:4 6:Bb5:2 8:D6:4","0:E5:2 2:G5:2 4:C6:6","0:C6:4 6:A5:2 8:E5:4","0:F5:2 2:A5:2 4:D6:6","0:D6:3 4:C6:3 8:Bb5:3 12:G5:3","0:C6:3 4:G5:3 8:E5:3 12:G5:3","0:A5:2 2:C6:2 4:F6:8",""]}},orla:{bpm:128,sw:.14,lead:"flauta",comp:"viola",bassI:"bass",lv:.5,second:"metal",drums:{surdo:"........x.......",surdo2:"x.....o.......o.",caixa:"o..xo..xo.x.o..x",tamb:"x.x.x.xx.x.x.xx.",shaker:"xooxxooxxooxxoox",ago1:"x..x......x.....",ago2:"......x.....x...",cuica:"............x...|....x.x........."},compP:"x..x..x.x..x..x.",bassP:"0:0:2 3:0:2 6:7:2 8:0:3 11:7:2 14:12:2",A:{ch:"GM7 E7 Am7 D7 Bm7 E7 Am7 D7",m:["0:D5:2 2:B5:3 6:A5:2 9:G5:2 12:F#5:3","2:G#5:2 5:B5:2 8:E5:6","0:E5:2 2:C6:3 6:B5:2 9:A5:2 12:G5:3","2:F#5:2 5:A5:2 8:D5:4 14:D5:2","0:F#5:3 4:A5:2 7:B5:2 10:D6:5","0:B5:2 3:G#5:2 6:E5:2 9:F#5:2 12:G#5:3","0:A5:2 3:C6:2 6:E6:3 10:C6:2 13:A5:2","0:F#5:2 3:A5:2 6:C6:2 9:B5:2 12:A5:3"]},B:{ch:"CM7 D7 Bm7 Em7 CM7 D7 GM7 D7",m:["0:E6:5 6:D6:2 9:B5:2 12:G5:3","0:A5:5 6:B5:2 9:A5:2 12:F#5:3","0:D6:5 6:B5:2 9:A5:2 12:F#5:3","0:G5:8 11:B5:2 14:D6:2","0:E6:2 3:E6:2 6:D6:2 9:B5:2 12:C6:3","0:D6:2 3:D6:2 6:C6:2 9:A5:2 12:F#5:3","0:G5:3 4:B5:3 8:D6:7",""]}},arraial:{bpm:134,sw:.06,lead:"sanfona",comp:"viola",bassI:"bass",lv:.36,second:"flauta",drums:{zab:"x..x..x...x.....|x..x..x...x...x.",bacalhau:"....x.......x.x.",tri:"..x...x...x...x.",tric:"xx.xxx.xxx.xxx.x",shaker:"x...x...x...x...",ago1:"|............x.x."},compP:"..x...x...x...x.",bassP:"0:0:3 3:0:3 6:7:4 10:12:3 14:7:2",A:{ch:"A A G A D A G A",m:["0:A4:1 1:C#5:1 2:E5:2 4:G5:1 5:F#5:1 6:E5:2 8:C#5:2 11:E5:2 14:E5:2","0:G5:1 1:F#5:1 2:E5:2 4:C#5:2 6:A4:5","0:B4:1 1:D5:1 2:G5:2 4:F#5:1 5:G5:1 6:D5:2 8:B4:2 11:D5:2 14:D5:2","0:E5:1 1:D5:1 2:C#5:2 4:E5:2 6:A5:5","0:A5:2 2:F#5:2 4:D5:2 6:F#5:3 10:A5:1 11:G5:1 12:F#5:3","0:E5:2 2:C#5:2 4:A4:2 6:C#5:3 10:E5:1 11:F#5:1 12:G5:3","0:G5:1 1:F#5:1 2:D5:2 4:B4:1 5:D5:1 6:G5:3 10:F#5:2 12:D5:3","0:C#5:1 1:E5:1 2:A5:6"]},B:{ch:"D D A A G D E7 A",m:["0:D5:3 3:F#5:3 6:A5:6 14:B5:2","0:A5:3 3:F#5:3 6:D5:6","0:C#5:3 3:E5:3 6:A5:6 14:B5:2","0:G5:3 3:E5:3 6:C#5:6","0:B5:2 2:G5:2 4:D5:2 6:B5:3 10:A5:2 12:G5:3","0:A5:2 2:F#5:2 4:D5:2 6:A5:3 10:F#5:2 12:D5:3","0:G#5:1 1:B5:1 2:E5:2 4:G#5:1 5:B5:1 6:D6:3 10:B5:2 12:G#5:3","0:A5:4 6:E5:2 8:A5:5"]}},mata:{bpm:114,sw:.05,lead:"flauta",comp:"plim",bassI:"sub",lv:.5,pad:!0,second:"lead",drums:{alfaia:"x..x..x...x..x..|x..x..x..xx..x..",boom:"x...............",caixa:"o.oxo.oxo.oxo.xx",ago1:"x.x..x......x...",ago2:"........x.x....x",shaker:"x.oox.oox.oox.oo",clap:"....x.......x..."},compP:"x.xx.xx.x.xx.xx.",arp:!0,bassP:"0:0:3 3:0:2 6:0:2 10:7:2 13:10:2",A:{ch:"Dm Dm Bb C Dm Dm Gm A7",m:["0:A5:4 6:F5:2 8:G5:2 11:E5:2 14:D5:2","0:D5:8 11:F5:2 14:G5:2","0:Bb5:4 6:A5:2 8:F5:2 11:D5:2 14:F5:2","0:G5:5 6:E5:2 9:C5:5","0:A5:3 4:D6:3 8:C6:2 11:A5:2 14:G5:2","0:F5:3 4:A5:3 8:D5:6","0:G5:2 3:Bb5:2 6:D6:3 10:C6:2 13:Bb5:2","0:A5:4 6:G5:2 9:E5:2 12:C#5:3"]},B:{ch:"Gm C F Bb Gm A7 Dm Dm",m:["0:D6:3 3:D6:3 6:Bb5:4 12:G5:3","0:C6:3 3:C6:3 6:G5:4 12:E5:3","0:A5:3 3:A5:3 6:F5:4 12:C6:3","0:D6:3 3:Bb5:3 6:F5:6","0:G5:2 2:A5:2 4:Bb5:2 6:D6:4 12:G6:3","0:E6:3 4:C#6:3 8:A5:3 12:G5:3","0:F5:2 3:A5:2 6:D6:8",""]}},marginal:{bpm:132,sw:0,lead:"lead",comp:"plim",bassI:"sub",lv:.3,pad:!0,second:"metal",drums:{boom:"x..x....x..x....|x..x....x..x..x.",clap:"......x.....x...",tamb:"..x.x.x...x.x...",zap:"|..............x.",hat:"x.xxx.xxx.xxx.xx",caixa:"......o.....o..o"},compP:"x.x.x.x.x.x.x.x.",arp:!0,bassP:"0:0:3 3:0:2 6:12:1 8:0:3 11:7:2 14:10:2",A:{ch:"Em Em C D Em Em Am B7",m:["0:B5:2 3:B5:2 6:G5:2 8:A5:2 11:G5:2 14:E5:2","2:E5:2 4:G5:2 6:D5:4 12:B4:3","0:C6:2 3:C6:2 6:G5:2 8:B5:2 11:A5:2 14:G5:2","2:F#5:2 4:A5:2 6:D5:6","0:B5:2 3:B5:2 6:E6:3 10:D6:2 12:B5:3","0:G5:2 3:G5:2 6:B5:3 10:A5:2 12:E5:3","0:C6:3 4:B5:2 6:A5:3 10:E5:2 13:A5:2","0:F#5:2 3:A5:2 6:B5:3 10:D#5:5"]},B:{ch:"C D Bm Em C D Em Em",m:["0:G5:6 8:E5:3 12:C6:3","0:A5:6 8:F#5:3 12:D6:3","0:B5:6 8:F#5:3 12:D6:3","0:B5:3 4:G5:3 8:E5:6","0:E6:2 2:D6:2 4:C6:2 6:G5:4 12:C6:3","0:F#6:2 2:E6:2 4:D6:2 6:A5:4 12:D6:3","0:E6:6 8:B5:2 11:G5:2 14:E5:2",""]}}};oh["D#"]=3;var H2=i=>{let t=n=>n.split("|"),e={...i,D:[],bass:i.bassP.split(" ").map(n=>n.split(":").map(Number))};for(let n in i.drums)e.D.push([n,t(i.drums[n])]);for(let n of["A","B"])e[n]={ch:i[n].ch.split(" ").map(k2),m:i[n].m.map(s=>{let r={};return s&&s.split(" ").forEach(a=>{let[o,c,l]=a.split(":");r[o]=[z2(c),+l]}),r})};return e},G2={surdo:.85,surdo2:.6,kick:.8,boom:.8,alfaia:.8,zab:.85,bacalhau:.3,caixa:.22,clap:.42,tamb:.2,shaker:.13,hat:.12,tri:.1,tric:.06,ago1:.16,ago2:.16,cuica:.2,zap:.16,crash:.22},V2={tamb:.4,shaker:-.35,ago1:.3,ago2:.3,cuica:-.4,tri:.35,tric:.35,caixa:-.15,hat:-.3},er=["A","A","B","A","B"];function md(i={}){let t=window.AudioContext||window.webkitAudioContext,e=i.ctx||null,n,s,r,a,o=.9,c=0,l={},h={},f=[],u=null,p=null,m=!1,x=0,g=(T,P,O)=>{if(!l[T]){let V=N2(P(),O),X=e.createBuffer(1,V.length,32e3);X.getChannelData(0).set(V),l[T]=X}return l[T]};function d(){if(e&&n)return!0;if(!e){if(!t)return!1;try{e=new t({latencyHint:"interactive"})}catch(O){return!1}}n=e.createGain(),n.gain.value=o;let T=e.createDynamicsCompressor();T.threshold.value=-14,T.ratio.value=5,T.attack.value=.004,T.release.value=.16,T.knee.value=12;let P=e.createGain();return P.gain.value=.95,n.connect(T),T.connect(P),P.connect(e.destination),s=e.createGain(),s.gain.value=.42,s.connect(n),r=e.createGain(),r.gain.value=.8,r.connect(n),a=e.createGain(),a.gain.value=.34,a.connect(n),!0}function S(T,P,O,{rate:V=1,pan:X=0,dur:q=0,bus:L=r,rel:B=.05}={}){let z=e.createBufferSource(),U=e.createGain();z.buffer=T,z.playbackRate.value=V,U.gain.value=O,z.connect(U);let D=U;return X&&e.createStereoPanner&&(D=e.createStereoPanner(),D.pan.value=ih(X,-1,1),U.connect(D)),D.connect(L),z.start(P),q&&(U.gain.setValueAtTime(O,P+q),U.gain.linearRampToValueAtTime(0,P+q+B),z.stop(P+q+B+.01)),x++,z.onended=()=>{x--;try{D.disconnect()}catch(Y){}},z}let _=(T,P,O,V)=>S(g("d_"+T,rh[T]),P,O*(G2[T]||.3),{pan:V2[T]||0,bus:V}),y=(T,P,O,V,X,q,L)=>{let B=ah[T];S(g("t_"+T,B.f,.8),O,X,{rate:Math.pow(2,(P-B.base)/12),dur:V,bus:q,pan:L,rel:T==="pad"?.3:.06})};function b(T,P,O){let V=T.song,X=m?2:0,q=T.pos>>4,L=T.pos&15,B=Math.floor(q/8),z=V[er[B%er.length]],U=q%8,D=z.ch[U],Y=T.bus,J=er[B%er.length]==="B",et=q<2&&!T.looped;for(let[rt,lt]of V.D){let St=lt[q%lt.length]||"................",k=St[L];if(k==="x"||k==="o"){if(et&&(rt==="cuica"||rt==="zap"))continue;_(rt,P,k==="x"?1:.5,Y)}}L===0&&U===0&&q&&_("crash",P,.8,Y),U===7&&L>=12&&!V.pad&&_("caixa",P,.9+(L-12)*.3,Y),m&&L%2===1&&_("hat",P,.7,Y);for(let[rt,lt,St]of V.bass)if(rt===L){let k=lt;lt===7&&!D.q.includes(7)&&(k=0);let ct=36+D.r+k;ct>50&&(ct-=12),y(V.bassI,ct+X,P,St*O*.92,V.bassI==="sub"?.42:.62,Y)}if(V.compP[L]==="x")if(V.arp){let rt=D.q,lt=(L*3+q)%(rt.length*2),St=60+D.r+rt[lt%rt.length]+(lt>=rt.length?12:0);y(V.comp,(St>79?St-12:St)+X,P,O*1.6,.17,Y,L%4?.35:-.35)}else D.q.slice(-3).forEach((rt,lt)=>{let St=52+(D.r+rt-4+12)%12;y(V.comp,St+X,P+lt*.006,O*(V.compP[(L+1)%16]==="x"?.9:1.7),.17,Y,-.25)});V.pad&&L===0&&D.q.slice(0,3).forEach(rt=>y("pad",48+(D.r+rt)%12+X,P,O*15,.09,Y));let it=!et&&z.m[U][L];if(it){let rt=J&&V.second?V.second:V.lead,lt=rt===V.lead?V.lv:rt==="lead"?.28:rt==="metal"?.32:.45;y(rt,it[0]+X,P,it[1]*O*.9,lt,Y,.08),(B%er.length===3||J)&&y(rt,it[0]+X-12,P+O*.02,it[1]*O*.85,lt*.4,Y,-.2)}}function M(T){if(!u)return;let P=e.currentTime+T;for(u.next<e.currentTime-.02&&(u.next=e.currentTime+.04);u.next<P;){let O=60/(u.song.bpm*(m?1.14:1))/4,V=u.pos&1?u.song.sw*O:0;b(u,u.next+V,O),u.next+=O,u.pos++,u.pos>=128*er.length&&(u.pos=0,u.looped=!0)}}function w(T){if(u){let V=u,X=e.currentTime;V.bus.gain.setValueAtTime(1,X),V.bus.gain.linearRampToValueAtTime(0,X+.45),setTimeout(()=>V.bus.disconnect(),900),u=null}if(!T||!pd[T])return;let P=h[T]||(h[T]=H2(pd[T])),O=e.createGain();O.connect(s),u={id:T,song:P,bus:O,pos:0,next:e.currentTime+.08}}let A=null;function v(){if(A)return;A=[];for(let P in $r)A.push(()=>g("s_"+P,$r[P]));for(let P in rh)A.push(()=>g("d_"+P,rh[P]));for(let P in ah)A.push(()=>g("t_"+P,ah[P].f,.8));A.push(E);let T=()=>{let P=A.shift();P&&(P(),setTimeout(T,12))};T()}function E(){let T=O=>{let V=O.length,X=3e3,q=new Float32Array(V-X);for(let L=0;L<q.length;L++)q[L]=L<X?O[L]*(L/X)+O[V-X+L]*(1-L/X):O[L];return q},P=(O,V)=>{if(l[O])return;let X=1e-6;for(let B of V)X=Math.max(X,Math.abs(B));let q=e.createBuffer(1,V.length,32e3),L=q.getChannelData(0);for(let B=0;B<V.length;B++)L[B]=V[B]/X*.8;l[O]=q};if(!l.roll_l){let O=_e(.7,"l"),V=_e(.12),X=_e(.1),q=It(),L=0;P("roll_l",T(Xt(1.6,()=>{let B=pe();return L=Math.random()<.004?1:L*.985,O(B,420)*1.5+V(B,1150)*.16+X(B,2050)*.09+B*L*.35+q(74,"tri")*.12})))}if(!l.skid_l){let O=_e(.16),V=_e(.5);P("skid_l",T(Xt(1.2,X=>{let q=pe();return O(q,1750+260*Math.sin(X*47))*.7+V(q,3300)*.4})))}}function R(T,P){if(!n)return;let O=f[T];if(!P){if(O){O.g.gain.setTargetAtTime(0,e.currentTime,.08),O.d.gain.setTargetAtTime(0,e.currentTime,.05);let z=O;f[T]=null,setTimeout(()=>{z.a.stop(),z.b.stop(),z.p.disconnect()},500)}return}let V=e.currentTime;if(!O){E();let z=U=>{let D=e.createBufferSource();return D.buffer=U,D.loop=!0,D};O={a:z(l.roll_l),b:z(l.skid_l),g:e.createGain(),d:e.createGain(),f:e.createBiquadFilter(),p:e.createGain(),at:0},O.g.gain.value=O.d.gain.value=0,O.f.type="lowpass",O.f.frequency.value=500,O.a.connect(O.f),O.f.connect(O.g),O.g.connect(O.p),O.b.connect(O.d),O.d.connect(O.p),O.p.connect(a),O.a.start(V,T*.17),O.b.start(V,T*.11),f[T]=O}if(V-O.at<.045&&!i.ctx)return;O.at=V;let X=0;for(let z of f)z&&X++;let q=ih(P.speedN||0,0,1.5),L=1/Math.sqrt(X),B=.06;O.a.playbackRate.setTargetAtTime(.42+q*.95+(P.boost?.22:0)-(P.off?.18:0)+T*.013,V,B),O.f.frequency.setTargetAtTime(P.air?700:420+q*3200+(P.boost?1800:0),V,B),O.g.gain.setTargetAtTime((P.air?.14:.1+Math.min(1,q)*.62+(P.off?.25:0))*L*(q<.02?.15:1),V,B),O.d.gain.setTargetAtTime(P.drift&&!P.air?.3*L:0,V,.04)}function N(){e&&e.state==="running"&&M(.3)}let H={unlock(){if(d()){if(e.resume&&e.state!=="running"){let T=e.resume();T&&T.catch&&T.catch(()=>{})}v(),!c&&!i.ctx&&(c=setInterval(N,50)),p&&!u&&w(p)}},music(T){T=T||null,!(T===p&&(u||!n))&&(p=T,m=!1,n&&w(T))},finalLap(T){m=!!T},sfx(T,P={}){!n||!$r[T]||e.state!=="running"&&!i.ctx||x>70||S(g("s_"+T,$r[T]),i.ctx?P.when||0:e.currentTime,(P.vol===void 0?1:P.vol)*(O2[T]||.8),{pan:P.pan||0,rate:P.rate||1})},engine:R,setVolume(T){o=ih(T,0,1),n&&n.gain.setTargetAtTime(o,e.currentTime,.03)},get ready(){return!!e&&e.state==="running"},_pump:M,_names:Object.keys($r)};return i.ctx&&d(),H}var Ce="#2a1f33",ti=Math.PI*2,mt,Go=(i,t)=>{let e=parseInt(i.slice(1),16),n=s=>Math.max(0,Math.min(255,Math.round(t<0?s*(1+t):s+(255-s)*t)));return`rgb(${n(e>>16)},${n(e>>8&255)},${n(e&255)})`};function nr(i,t,e,n){if(i){if(i[0]==="#"&&n!==void 0){let s=mt.createLinearGradient(0,e,0,n);s.addColorStop(0,Go(i,.2)),s.addColorStop(.45,i),s.addColorStop(1,Go(i,-.2)),mt.fillStyle=s}else mt.fillStyle=i;mt.fill()}t&&(mt.lineWidth=t,mt.strokeStyle=Ce,mt.stroke())}function qt(i,t,e,n,s,r=2.4,a=0){mt.beginPath(),mt.ellipse(i,t,e,n,a,0,ti),nr(s,r,t-n,t+n)}function re(i,t,e,n,s,r=0){mt.beginPath(),mt.ellipse(i,t,e,n,r,0,ti),mt.fillStyle=s,mt.fill()}function vt(i,t,e=2.4,n,s){let r=new Path2D(i);if(t){if(t[0]==="#"&&s!==void 0){let a=mt.createLinearGradient(0,n,0,s);a.addColorStop(0,Go(t,.2)),a.addColorStop(.45,t),a.addColorStop(1,Go(t,-.2)),mt.fillStyle=a}else mt.fillStyle=t;mt.fill(r)}return e&&(mt.lineWidth=e,mt.strokeStyle=Ce,mt.stroke(r)),r}function Yt(i,t=Ce,e=2.4){mt.lineWidth=e,mt.strokeStyle=t,mt.stroke(new Path2D(i))}function gs(i,t){mt.save(),mt.clip(new Path2D(i)),t(),mt.restore()}function Xe(i,t,e,n,s=-.5,r=.45){re(i,t,e,n,`rgba(255,255,255,${r})`,s)}function mn(i,t,e,n,s=0,r,a){qt(i,t,e*.86,e*1.1,"#ffffff",2),re(i+s,t+e*.05,e*.56,e*.76,n),re(i+s,t+e*.08,e*.36,e*.52,"#1c1622"),re(i+s-e*.18,t-e*.26,e*.19,e*.22,"#fff"),re(i+s+e*.2,t+e*.34,e*.1,e*.1,"#fff"),r&&(mt.save(),mt.beginPath(),mt.ellipse(i,t,e*.86,e*1.1,0,0,ti),mt.clip(),mt.fillStyle=a,mt.fillRect(i-e,t-e*1.2,e*2,e*2.4*r),mt.restore(),Yt(`M${i-e*.86} ${t-e*1.2+e*2.4*r} L${i+e*.86} ${t-e*1.2+e*2.4*r}`,Ce,2),mt.beginPath(),mt.ellipse(i,t,e*.86,e*1.1,0,0,ti),nr(null,2))}function vd(i,t){mt=i,mt.save(),mt.scale(t/100,t/100),mt.lineJoin=mt.lineCap="round"}var gd={capi(){vt("M20 100 Q22 80 50 80 Q78 80 80 100 Z","#b9794a",2.4,78,104);for(let t=0;t<7;t++)qt(29+t*7,84+Math.sin(t/6*Math.PI)*6,3.6,3.6,"#fff8ea",1.6);qt(17,47,7,8,"#8f5834",2.4,-.4),qt(83,47,7,8,"#8f5834",2.4,.4),vt("M16 50 Q14 26 50 26 Q86 26 84 50 L82 68 Q80 86 50 86 Q20 86 18 68 Z","#b9794a",2.6,26,90),vt("M29 60 Q30 50 50 50 Q70 50 71 60 L72 71 Q70 82 50 82 Q30 82 28 71 Z","#8f5834",2.2,48,88),re(41,60,3.2,4.6,"#2e1a12",.15),re(59,60,3.2,4.6,"#2e1a12",-.15),vt("M46 74 h8 v5 q-4 2 -8 0 Z","#ffffff",1.6),Yt("M37 71 Q43 77 50 73 Q57 77 63 71",Ce,2.2),re(23,64,4.5,3,"#ff9a86"),re(77,64,4.5,3,"#ff9a86"),mn(30,49,7,"#5a3620",1,.47,"#a56a3f"),mn(70,49,7,"#5a3620",-1,.47,"#a56a3f");let i="M14 38 Q12 6 50 6 Q88 6 86 38 Q50 28 14 38 Z";vt(i,"#fff4ea",0),gs(i,()=>{for(let[t,e,n,s]of[[8,24,30,42],[33,44,45,55],[56,67,58,70]])vt(`M${t} 42 Q${t+10} 14 ${n+10} 4 L${s} 4 Q${e+4} 16 ${e} 42 Z`,"#ff7fa8",0);vt("M80 42 Q80 16 62 4 L74 4 Q96 18 94 42 Z","#ff7fa8",0)}),vt(i,null,2.6),Xe(34,15,11,4);for(let t=0;t<9;t++){let e=14+t*9;qt(e,38-Math.sin(t/8*Math.PI)*6,6,4.6,"#ff7fa8",2)}for(let t=0;t<5;t++){let e=t/5*ti;qt(75+Math.cos(e)*6,24+Math.sin(e)*6,4.6,4.6,"#ffffff",1.6)}qt(75,24,4,4,"#ffc83d",1.6)},tuca(){vt("M24 100 Q24 82 48 82 Q72 82 74 100 Z","#24222e",2.4),vt("M28 88 Q47 98 68 87 L66 95 Q48 103 30 95 Z","#ff4f5e",2.2,86,100),vt("M44 94 l-6 8 h14 Z","#e23a4c",2);for(let[t,e]of[["M40 24 Q32 12 24 11 Q30 18 34 27 Z","#24222e"],["M44 22 Q40 6 34 2 Q36 14 38 24 Z","#ff4f5e"],["M48 21 Q50 8 46 1 Q43 10 42 22 Z","#24222e"]])vt(t,e,2);qt(42,54,32,34,"#2b2937",2.6),gs("M10 54 a32 34 0 1 0 64 0 a32 34 0 1 0 -64 0",()=>re(48,78,27,28,"#fff4d8")),mt.beginPath(),mt.ellipse(42,54,32,34,0,0,ti),nr(null,2.6),Xe(28,32,9,5),qt(25,47,11,12.5,"#1fb6ff",2),qt(56,46,12.5,13.5,"#1fb6ff",2),mn(26,47,7.4,"#1b5fa8",1.5),mn(57,46,8.6,"#1b5fa8",1.5),vt("M38 68 Q58 84 82 78 Q86 84 74 87 Q48 90 36 74 Z","#f4731a",2.2,68,90);let i="M33 62 Q34 48 54 47 Q92 46 97 78 Q97 85 90 82 Q80 72 62 72 Q42 74 33 62 Z";vt(i,"#ff8f1f",0,46,82),gs(i,()=>{vt("M33 58 Q50 44 84 56 L80 40 L30 40 Z","#ffd23a",0),vt("M84 50 Q78 64 82 90 L100 90 V44 Z","#e8323c",0),vt("M89 52 Q84 68 87 90 L102 90 V44 Z","#2a2030",0)}),vt(i,null,2.6),Xe(56,53,12,3,.05,.6)},caramelo(){vt("M22 100 Q22 82 50 82 Q78 82 78 100 Z","#e2a04f",2.4,80,104),vt("M24 88 Q50 97 76 88 L74 95 Q50 103 26 95 Z","#e8323c",2.2,86,102),vt("M36 95 L64 95 L50 112 Z","#e8323c",2.2),vt("M42 22 Q38 12 42 8 Q46 12 47 19 Q48 8 53 4 Q55 12 54 20 Q58 13 63 13 Q61 20 58 25 Z","#e2a04f",2.2),qt(50,52,34,34,"#e2a04f",2.6),gs("M16 52 a34 34 0 1 0 68 0 a34 34 0 1 0 -68 0",()=>{re(69,44,15,18,"#9c6230",.3),re(50,28,6,16,"#f7dcae")}),vt("M24 26 Q4 24 5 52 Q6 72 17 70 Q26 66 26 46 Q28 34 24 26 Z","#e2a04f",2.6,24,74),vt("M76 26 Q96 24 95 52 Q94 72 83 70 Q74 66 74 46 Q72 34 76 26 Z","#9c6230",2.6,24,74),qt(50,69,21,16,"#f7dcae",2.2),mn(35,47,9,"#6b3d1c",1),mn(65,47,9,"#6b3d1c",-1),Yt("M28 33 Q34 29 40 32","#7a4a22",3),Yt("M60 32 Q66 29 72 33","#4e2c14",3),vt("M52 74 Q51 88 58 89 Q65 88 63 74 Z","#ff7d92",2,74,90),Yt("M57.500 77 v6","#d94f68",1.6),Yt("M50 66 V72 M37 71 Q42 79 50 72 Q58 79 65 71",Ce,2.4),vt("M41 60 Q42 55 50 55 Q58 55 59 60 Q57 67 50 68 Q43 67 41 60 Z","#2b1d1a",0),Xe(47,58,3.6,1.8,-.1,.8),Xe(34,27,8,3.6)},pintada(){vt("M22 100 Q22 82 50 82 Q78 82 78 100 Z","#f7a823",2.4,80,104),vt("M26 86 Q50 97 74 86 L73 94 Q50 104 27 94 Z","#8a3df0",2.2,86,102);for(let t of[-1,1])qt(50+t*27,21,12,12,"#f7a823",2.6),re(50+t*27,22,6.5,7,"#ff9fb0");qt(50,52,36,33,"#f7a823",2.6),qt(20,64,11,10,"#f7a823",0),qt(80,64,11,10,"#f7a823",0);let i=(t,e,n,s)=>{re(t,e,n*.8,n*.7,"#c9701c"),mt.beginPath(),mt.arc(t,e,n,s,s+4.4),mt.lineWidth=2.5,mt.strokeStyle="#3a2118",mt.stroke()};i(27,31,4.4,1),i(73,31,4.4,3),i(19,50,3.6,2),i(81,50,3.6,0),i(21,67,3.8,5),i(79,67,3.8,2.6);for(let t of[-7,0,7])re(50+t,27-Math.abs(t)*-.25,1.9,4.4,"#3a2118",t*.03);re(36,35,6,3.4,"#fff0cf",-.2),re(64,35,6,3.4,"#fff0cf",.2),qt(50,77,10,7,"#fff0cf",2),qt(40.5,69,12,9.5,"#fff0cf",2.2),qt(59.5,69,12,9.5,"#fff0cf",2.2),re(50,67,6,7,"#fff0cf");for(let t of[-1,1]){let e=50+t*15;mn(e,49,9.5,"#2fae5e",-t,.34,"#b45cff"),Yt(`M${e+t*7} 43 l${t*7} -5 M${e+t*8} 47 l${t*8} -2 M${e+t*4} 40 l${t*4} -6`,Ce,2.4);for(let n of[[6,68],[10,71],[13,67]])re(50+t*n[0],n[1],1.1,1.1,"#3a2118")}vt("M43 60 Q50 56 57 60 Q55 67 50 68 Q45 67 43 60 Z","#ff6f8e",2),Yt("M50 68 V72 M43 74 Q47 78 50 73 Q53 78 57 74",Ce,2.2),mt.beginPath(),mt.arc(88,33,6,0,ti),mt.lineWidth=5,mt.strokeStyle=Ce,mt.stroke(),mt.lineWidth=2.6,mt.strokeStyle="#ffd23a",mt.stroke()},neide(){vt("M16 100 Q18 84 50 84 Q82 84 84 100 Z","#7a4fd0",2.4,82,104);for(let[t,e]of[[26,95],[40,97],[60,97],[74,95]])re(t,e,3,3,"#fff"),re(t,e,1.3,1.3,"#ffd23a");vt("M32 85 Q50 96 68 85 Q66 92 50 95 Q34 92 32 85 Z","#fff8ea",2),qt(50,48,37,34,"#c9bfe0",2.6),qt(16,60,5,8,"#e9ae86",2.2),qt(84,60,5,8,"#e9ae86",2.2),qt(16,71,3.6,3.6,"#3fd0ff",1.8),qt(84,71,3.6,3.6,"#3fd0ff",1.8),vt("M18 54 Q22 38 50 38 Q78 38 82 54 Q84 88 50 89 Q16 88 18 54 Z","#e9ae86",2.4,36,92),re(28,73,6,4,"#f58f86"),re(72,73,6,4,"#f58f86");for(let t of[-1,1])mn(50+t*15,58,8,"#4a78c9",-t,.24,"#d99a74"),mt.beginPath(),mt.arc(50+t*15,58,12,0,ti),nr(null,5.4),mt.lineWidth=3,mt.strokeStyle="#2fd0b0",mt.stroke(),Yt(`M${50+t*8} 43 Q${50+t*15} 39 ${50+t*22} 43`,"#a99cc9",3);Yt("M47 57 h6",Ce,5),Yt("M47 57 h6","#2fd0b0",2.8),vt("M46 66 Q43 73 50 73 Q57 73 54 66","#e9ae86",0),Yt("M45.500 69 Q45 73 50 73 Q55 73 54.500 69",Ce,2),vt("M40 77 Q50 87 60 77 Q50 80 40 77 Z","#a33a3a",2);let i=(t,e,n,s,r)=>{mt.save(),mt.translate(t,e),mt.rotate(s),mt.beginPath(),mt.rect(-n/2,-6.5,n,13),nr("#ddd4f0",2.2,-7,7),Yt(`M${-n/4} -5 v10 M0 -5 v10 M${n/4} -5 v10`,"#a99cc9",1.4);for(let a of[-1,1])qt(a*n/2,0,3.4,8.4,r,2.2);mt.restore()};i(16,37,18,-1.05,"#46c8ff"),i(84,37,18,1.05,"#46c8ff"),i(28,22,19,-.62,"#ff6fb5"),i(72,22,19,.62,"#ff6fb5"),i(50,29,26,0,"#ffb02e"),i(50,12,28,0,"#ff6fb5")},ze(){vt("M14 100 Q16 84 50 84 Q84 84 86 100 Z","#ff9a1f",2.4,82,104),vt("M40 84 L50 100 L60 84 Z","#f2f0ea",2),Yt("M26 90 V100 M74 90 V100","#e8ffb0",5),qt(18,62,6,9,"#9a5c38",2.2),qt(82,62,6,9,"#9a5c38",2.2),vt("M20 50 Q20 90 50 91 Q80 90 80 50 Q50 34 20 50 Z","#9a5c38",2.4,40,94),vt("M20 56 Q20 74 27 80 Q30 72 27 58 Z M80 56 Q80 74 73 80 Q70 72 73 58 Z","#2a1a14",0),vt("M39 84 Q50 78 61 84 Q60 97 50 97 Q40 97 39 84 Z","#2a1a14",0),mn(36,59,8.6,"#3a2010",1),mn(64,59,8.6,"#3a2010",-1),Yt("M27 47 Q35 43 43 47","#2a1a14",4),Yt("M57 45 Q65 41 73 47","#2a1a14",4),qt(50,67,5.6,5,"#9a5c38",0),Yt("M45 68 Q50 73 55 68",Ce,2),vt("M36 74 Q50 78 64 74 Q61 85 50 85 Q39 85 36 74 Z","#ffffff",2.2);let i="M12 48 Q8 6 50 6 Q92 6 88 48 Q70 38 50 38 Q30 38 12 48 Z";vt(i,"#ff3d4f",0,4,52),gs(i,()=>{mt.fillStyle="#fff",mt.fillRect(40,0,20,50)}),vt(i,null,2.8),Xe(28,16,9,4.5),Yt("M14 50 Q18 72 32 86 M86 50 Q82 72 68 86","#2b2f3a",2.6),vt("M22 24 Q50 17 78 24 Q82 32 77 38 Q64 40 56 34 Q50 31 44 34 Q36 40 23 38 Q18 32 22 24 Z","#2b2f3a",2.2),vt("M26 26 Q38 23 46 24 Q46 32 36 35 Q24 36 26 26 Z M74 26 Q62 23 54 24 Q54 32 64 35 Q76 36 74 26 Z","#6ff0ff",1.6),Xe(33,28,5,1.8,-.2,.8),Xe(61,27,5,1.8,.1,.8)},juca(){vt("M12 100 Q14 82 50 82 Q86 82 88 100 Z","#3fb457",2.4,80,104);for(let i=0;i<9;i++)qt(20+i*7.5,86+Math.sin(i/8*Math.PI)*9,5.4,5.4,["#ffd23a","#ff5fa0","#ffffff","#ff8a1f"][i%4],1.8);qt(50,42,33,27,"#3fb457",2.6),qt(31,25,14,15,"#3fb457",2.6),qt(69,25,14,15,"#3fb457",2.6),re(50,24,13,9,"#3fb457");for(let i of[17,27])vt(`M45 ${i+6} L50 ${i-4} L55 ${i+6} Z`,"#237a3d",1.8);vt("M20 62 Q20 87 50 87 Q80 87 80 62 Z","#e6f0a0",2.4,60,90),vt("M26 64 Q50 78 74 64 L70 76 Q50 84 30 76 Z","#a83248",0),re(50,77,12,5,"#ff7d92"),vt("M14 58 Q14 42 32 43 Q50 48 68 43 Q86 42 86 58 Q86 71 72 69 Q50 64 28 69 Q14 71 14 58 Z","#45bd5e",2.6,40,74);for(let i of[22,31,40,60,69,78])vt(`M${i-3.4} ${68-Math.abs(i-50)*-.02} l3.400 7.500 l3.400 -7.500 Z`,"#ffffff",1.7);re(37,50,3,2.3,"#1d4a2a",.3),re(63,50,3,2.3,"#1d4a2a",-.3),re(18,52,0,0,"#000"),re(23,58,4,3,"rgba(180,255,170,.5)"),re(77,58,4,3,"rgba(180,255,170,.5)"),mn(32,26,9.4,"#e0a010",2,.4,"#2f9447"),mn(68,26,9.4,"#e0a010",-2,.4,"#2f9447"),Xe(24,14,5,2.4)},beto(){vt("M16 100 Q18 84 48 84 Q80 84 82 100 Z","#fbfbf6",2.4,82,106),vt("M40 85 L48 100 L56 85 Z","#e8424f",2),Yt("M34 85 L43 100 M62 85 L53 100",Ce,2),qt(70,92,4.6,4.6,"#e8323c",1.8),re(70,91,2,1.6,"#ff8a90"),qt(46,56,32,32,"#f58ab5",2.6),gs("M14 56 a32 32 0 1 0 64 0 a32 32 0 1 0 -64 0",()=>re(50,86,27,16,"#ffd6e4")),mt.beginPath(),mt.ellipse(46,56,32,32,0,0,ti),nr(null,2.6),vt("M42 74 Q62 84 86 78 Q92 82 84 85 Q58 91 42 80 Z","#ffd6e4",2.2,72,90),vt("M40 68 Q46 56 62 60 Q82 66 93 71 Q98 76 91 79 Q66 82 46 77 Q39 75 40 68 Z","#f796bd",2.4,56,84),Xe(66,65.5,10,2,.22,.6),Yt("M36 72 Q32 70 30 66",Ce,2.4),re(29,74,5.5,3.4,"#ff5f96"),mn(33,53,8.4,"#2a6fd0",1.6,.36,"#e2719f"),mn(62,52,8.4,"#2a6fd0",1.6,.36,"#e2719f"),Yt("M23 41 Q31 36 40 41","#7a2748",3.2),Yt("M55 39 Q63 34 71 40","#7a2748",3.2),vt("M20 32 Q18 8 32 7 Q46 12 60 6 Q76 8 74 31 Z","#fbfbf6",2.6,2,40),vt("M19.500 23 Q46 31 74.500 22 L74 32 Q46 40 20 33 Z","#1d2a4f",2),vt("M3 32 Q24 38 46 37 Q74 37 92 28 Q98 33 88 38 Q66 47 44 46 Q18 46 5 38 Q0 34 3 32 Z","#fbfbf6",2.6,28,50),vt("M69 27 Q78 14 80 9 Q84 20 76 29 Z","#ff5fa0",2)}};function yd(i,t,e){vd(i,e),gd[t]&&gd[t](),mt.restore()}function xd(i,t,e,n,s){let r=i.length,a=[t,e-s],o=[];for(let c=0;c<=r;c++)o.push(t-n+2*n*(.5-.5*Math.cos(c/r*Math.PI)));for(let c=0;c<r;c++){let l=o[c],h=o[c+1],f=t+(l-t)*.93,u=t+(h-t)*.93,p=(l+h)/2;vt(`M${a[0]} ${a[1]} C${f} ${a[1]+s*.12} ${l} ${e-s*.4} ${l} ${e} Q${p} ${e-6} ${h} ${e} C${h} ${e-s*.4} ${u} ${a[1]+s*.12} ${a[0]} ${a[1]} Z`,i[c],2.2,e-s,e+8)}}var _d={cafe(){qt(50,84,36,9,"#ffffff",2.8),vt("M26 36 L32 78 Q34 86 50 86 Q66 86 68 78 L74 36 Z","#f6e2cb",0),vt("M27.500 46 L32 78 Q34 86 50 86 Q66 86 68 78 L72.500 46 Z","#7a4022",0,40,92),re(50,46,22.5,5,"#d9a06e"),Yt("M36 52 L39 80 M45 53 L46 83 M55 53 L54 83 M64 52 L61 80","rgba(255,236,215,.55)",2.6),vt("M26 36 L32 78 Q34 86 50 86 Q66 86 68 78 L74 36",null,3),qt(50,36,24,5.5,null,3);for(let i of[38,50,62]){let t=`M${i} 29 q-7 -6 0 -12 q6 -5 1 -11`;Yt(t,Ce,6.4),Yt(t,"#ffffff",3.4)}},termica(){Yt("M28 34 Q8 34 10 56 Q12 76 28 74",Ce,9),Yt("M28 34 Q8 34 10 56 Q12 76 28 74","#4a5060",4.4),vt("M28 38 H76 V84 Q76 94 52 94 Q28 94 28 84 Z","#e0343f",3,30,100),vt("M28 58 Q52 64 76 58 V69 Q52 75 28 69 Z","#ffd02e",2.4),vt("M28 38 Q30 26 52 26 L78 26 L90 22 L86 32 L76 38 Q52 44 28 38 Z","#dfe5ec",3,20,46),vt("M38 26 L40 10 Q52 5 64 10 L66 26 Q52 31 38 26 Z","#2b2f3a",2.8),Xe(37,50,3,6,.05,.6),Xe(37,80,3,5,.05,.5),Xe(47,14,4,1.8,0,.4),mt.font="900 17px sans-serif",mt.textAlign="center",mt.lineWidth=4,mt.strokeStyle=Ce,mt.strokeText("\xD73",57,89),mt.fillStyle="#fff",mt.fillText("\xD73",57,89)},chinelo(){mt.translate(50,50),mt.rotate(.6),mt.translate(-50,-50);let i="M50 6 C72 6 78 28 72 48 C68 62 70 72 67 82 C63 97 37 97 33 82 C30 72 32 62 28 48 C22 28 28 6 50 6 Z";mt.save(),mt.translate(4,4),vt(i,"#1f7fd6",3),mt.restore(),vt(i,"#35c4ff",3,0,110),Yt("M38 78 Q50 84 62 78 M37 71 Q50 77 63 71","rgba(255,255,255,.55)",2.4);for(let t of["M50 24 Q34 34 31 58","M50 24 Q66 34 69 58"])Yt(t,Ce,11.5),Yt(t,"#ff3d4f",7);qt(50,23,5.4,5.4,"#ffd02e",2.4),Xe(38,17,5,2.6)},coco(){qt(50,53,38,37,"#7a4a28",3),gs("M12 53 a38 37 0 1 0 76 0 a38 37 0 1 0 -76 0",()=>{Yt("M10 40 Q30 20 60 14 M8 58 Q20 34 52 24 M12 74 Q18 52 34 42 M92 44 Q84 28 68 20 M94 60 Q90 44 78 34 M30 92 Q22 82 22 72 M72 92 Q84 82 86 68","#a87443",2.6)});for(let[i,t]of[[41,50],[60,50],[50,65]])re(i,t,6,7,"#2f1a0e"),Xe(i-1.6,t-2.4,1.6,1.8,0,.5);Yt("M50 16 Q46 8 38 7 M52 16 Q54 7 60 5 M55 17 Q62 11 69 12","#5a3418",3),Xe(32,32,9,5)},jaca(){vt("M6 84 Q8 74 26 77 Q50 72 74 77 Q95 74 94 85 Q92 95 70 92 Q50 98 30 93 Q8 95 6 84 Z","#ffc52e",2.8,72,100),Yt("M50 14 Q50 6 58 3",Ce,9),Yt("M50 14 Q50 6 58 3","#7d5a2c",4.6);let i="";for(let t=0;t<44;t++){let e=t/44*ti,n=t%2?1:1.13;i+=(t?"L":"M")+(50+Math.cos(e)*33*n).toFixed(1)+" "+(48+Math.sin(e)*35*n).toFixed(1)}vt(i+"Z","#a9b52e",2.8,10,90);for(let t=0;t<6;t++)for(let e=0;e<6;e++){let n=22+e*11+t%2*5.5,s=24+t*10;((n-50)/28)**2+((s-48)/30)**2<1&&vt(`M${n-3.6} ${s+3} L${n} ${s-3.6} L${n+3.6} ${s+3} Z`,"#d3dc55",1.2)}vt("M40 40 Q56 30 66 48 Q70 66 56 71 Q42 70 38 56 Q36 46 40 40 Z","#ffdf6b",2.4);for(let[t,e]of[[48,46],[58,50],[49,59],[58,63]])qt(t,e,5,6,"#ff9f1a",1.6)},guarda(){Yt("M50 40 V92",Ce,8),Yt("M50 40 V92","#fdf6e4",4),qt(50,91,17,5,"#e9d6a6",2.6),xd(["#ff5a4a","#ffe23d","#ff5a4a","#ffe23d","#ff5a4a"],50,56,43,44),qt(50,11,4.4,4.4,"#ffe23d",2.2),Xe(33,28,7,3.6,-.8)},frevo(){mt.translate(50,50),mt.rotate(.28),mt.translate(-50,-50),Yt("M50 40 V84 Q50 94 59 92 Q64 90 62 84",Ce,8),Yt("M50 40 V84 Q50 94 59 92 Q64 90 62 84","#ffd02e",4),xd(["#3ddc6b","#ff3d4f","#ffd02e","#2f9bff","#ff3d4f"],50,60,38,40);for(let[i,t]of[["M50 18 Q38 4 26 14","#ff7fd0"],["M50 18 Q62 2 74 13","#2f9bff"],["M50 18 Q48 8 53 3","#3ddc6b"]])Yt(i,Ce,5.6),Yt(i,t,3);qt(50,19,4,4,"#ffd02e",2),Xe(36,33,6,3,-.8)},pamonha(){vt("M8 72 Q16 54 42 56 Q70 54 78 70 Q72 92 44 92 Q16 92 8 72 Z","#9fd04a",2.8,52,96),Yt("M12 72 Q40 60 74 68 M12 78 Q40 70 74 76 M20 86 Q42 80 66 84","#6f9c2a",2.4),vt("M38 56 Q46 74 40 92 L48 92 Q54 74 46 56 Z","#f7efcf",2.2),vt("M8 72 L0 62 Q2 80 8 84 Z","#86ba35",2.4),vt("M30 44 L46 36 L66 10 Q80 16 82 44 Q80 56 74 58 L48 52 L34 54 Z","#ff5a4a",3,8,62),qt(74,34,8.5,25,"#ffd02e",3,-.12),qt(74,34,4.6,17,"#7a2a20",0,-.12),vt("M30 42 L22 45 L25 57 L34 55 Z","#5a6270",2.6);for(let i of["M87 24 Q92 32 89 42","M93 16 Q101 31 96 49"])Yt(i,Ce,3.4)},apagao(){for(let i of[-1,1])Yt(`M${50+i*40} 20 l${i*6} -5 M${50+i*43} 40 h${i*6} M${50+i*39} 60 l${i*6} 5`,Ce,3.4);vt("M36 72 Q35 62 26 54 Q14 42 20 25 Q28 6 50 6 Q72 6 80 25 Q86 42 74 54 Q65 62 64 72 Z","#3d4560",3,0,84),vt("M36 72 H64 V84 Q62 94 50 95 Q38 94 36 84 Z","#c9ced8",2.8,70,98),Yt("M36 78 H64 M37 85 H63",Ce,2.2),vt("M54 16 L36 42 H48 L43 64 L65 34 H52 L60 16 Z","#ffd02e",2.8),Xe(31,24,4,8,.5,.5)}};function Md(i,t,e){vd(i,e),_d[t]&&_d[t](),mt.restore()}var he=(i,t,e)=>{let n=document.createElement(i);return t&&(n.className=t),e!==void 0&&(n.innerHTML=e),n},ei=i=>String(i==null?"":i).replace(/[&<>"']/g,t=>"&#"+t.charCodeAt(0)+";"),W2=i=>Ln.find(t=>t.id===i)||Ln[0],bd=i=>{if(i==null||!isFinite(i))return"--";let t=Math.floor(i/60),e=i-t*60;return t+":"+(e<10?"0":"")+e.toFixed(1).replace(".",",")},Sd=["#ffcf26","#e6ecf5","#ff9d57"],X2=["#19e0d2","#ffcf26","#ff4fb0"],Sn="#2a1243",wd={};function Ed(i,t,e){let n=i+t+e,s=wd[n];if(!s){s=wd[n]=document.createElement("canvas"),s.width=s.height=e;let r=s.getContext("2d");try{(i==="p"?yd:Md)(r,t,e)}catch(a){console.warn("desenho",t,a)}}return s}function Vo(i,t,e){let n=document.createElement("canvas");return n.width=n.height=e,t&&n.getContext("2d").drawImage(Ed(i,t,e),0,0),n}function q2(){let i=(e,n,s)=>{let r="";for(let a=0;a<8;a++){let o=a*Math.PI/4;r+=`<circle cx="${(Math.cos(o)*s*.66).toFixed(1)}" cy="${(Math.sin(o)*s*.66).toFixed(1)}" r="${(s*.17).toFixed(1)}" fill="#fff" stroke="${Sn}" stroke-width="4"/>`}return`<g transform="translate(${e} ${n})"><circle r="${s+7}" fill="${Sn}"/><circle r="${s}" fill="#b9c6d8"/><circle r="${s*.86}" fill="#6f7f98"/><g class="wh">${r}</g><circle r="${s*.43}" fill="#d9e2ee" stroke="${Sn}" stroke-width="6"/><circle r="${s*.17}" fill="${Sn}"/></g>`},t=(e,n,s,r,a,o)=>`<text x="${n}" y="${s}" font-family="Lilita" font-size="${r}" textLength="${o}" lengthAdjust="spacingAndGlyphs" fill="${Sn}" stroke="${Sn}" stroke-width="40" stroke-linejoin="round" transform="translate(0 12)">${e}</text><text x="${n}" y="${s}" font-family="Lilita" font-size="${r}" textLength="${o}" lengthAdjust="spacingAndGlyphs" fill="${a}" stroke="${Sn}" stroke-width="22" stroke-linejoin="round" paint-order="stroke">${e}</text>`;return`<svg viewBox="0 0 1000 476"><g class="cart"><g transform="translate(26 6) rotate(9)">
  <path d="M-8 318 L836 318 L872 350 L836 384 L-8 384 Z" fill="${Sn}" stroke="${Sn}" stroke-width="16" stroke-linejoin="round"/>
  <path d="M-8 318 L836 318 L872 350 L836 384 L-8 384 Z" fill="#e39a4a"/><path d="M-8 318 L836 318 L854 334 L-8 334 Z" fill="#ffc479"/>
  <path d="M40 358 h190 M300 362 h250 M610 356 h150" stroke="#b46d28" stroke-width="6" stroke-linecap="round"/>
  <g fill="${Sn}"><circle cx="24" cy="346" r="7"/><circle cx="804" cy="350" r="7"/></g>
  ${t("LADEIRA",26,168,196,"#ffcf26",690)}${t("ABAIXO",140,312,172,"#ff4b3e",610)}
  <path d="M790 316 q-8 -84 52 -100" fill="none" stroke="${Sn}" stroke-width="22" stroke-linecap="round"/><path d="M790 316 q-8 -84 52 -100" fill="none" stroke="#12b8b0" stroke-width="9" stroke-linecap="round"/>
  ${i(120,396,50)}${i(716,396,50)}</g></g></svg>`}var qi=(i,t)=>{let e="";for(let n=0;n<i;n++)e+=t(n);return e},Y2={orla:`<rect width="276" height="175" fill="#56cdf2"/><circle cx="222" cy="34" r="19" fill="#ffe066"/><path d="M0 78h276v60H0z" fill="#1494cf"/><path d="M0 92q20 -8 40 0t40 0 40 0 40 0 40 0 40 0 40 0" stroke="#fff" stroke-width="3" fill="none" opacity=".7"/><path d="M0 138V52Q46 18 104 62L160 138z" fill="#2c9e57"/>${qi(9,i=>`<rect x="${8+i%4*27+(i>3?10:0)}" y="${66+Math.floor(i/4)*25}" width="23" height="21" fill="${["#ff5a4d","#ffcf26","#ff7fb8","#fff4d9","#19c2b8"][i%5]}" stroke="#2a1243" stroke-width="2.5"/><rect x="${15+i%4*27+(i>3?10:0)}" y="${72+Math.floor(i/4)*25}" width="8" height="8" fill="#2a1243"/>`)}<path d="M100 175Q150 112 276 118V175z" fill="#5b5470"/><path d="M150 160Q190 134 262 134" stroke="#fff" stroke-width="4" stroke-dasharray="14 10" fill="none"/>`,arraial:`<rect width="276" height="175" fill="#ff8d3a"/><rect width="276" height="60" fill="#e5447a"/><rect y="52" width="276" height="34" fill="#ff6a4d"/><circle cx="138" cy="104" r="34" fill="#ffe28c"/><path d="M0 110q70 -26 140 0t136 0v65H0z" fill="#7a3b1e"/><path d="M0 14Q70 44 138 18T276 14" stroke="#2a1243" stroke-width="3" fill="none"/>${qi(10,i=>{let t=12+i*27,e=24+Math.sin(i*.7)*7;return`<path d="M${t} ${e}h18v24l-9 -8 -9 8z" fill="${["#ffcf26","#19c2b8","#fff","#ff4b3e","#3ddc6b"][i%5]}"/>`})}<path d="M46 134l14 -34 6 14 10 -22 12 42z" fill="#ffcf26"/><path d="M54 134l9 -18 5 8 6 -12 7 22z" fill="#ff4b3e"/><path d="M40 136h54" stroke="#3b1a0c" stroke-width="7" stroke-linecap="round"/><g transform="translate(206 86)"><path d="M0 -36Q27 -30 25 -5L11 20H-11L-25 -5Q-27 -30 0 -36z" fill="#19c2b8" stroke="#2a1243" stroke-width="3"/><path d="M0 -36Q9 -20 6 20H-6Q-9 -20 0 -36z" fill="#ffcf26"/></g>`,mata:`<rect width="276" height="175" fill="#0c2c45"/><circle cx="60" cy="34" r="16" fill="#d6fff1"/>${qi(7,i=>`<path d="M${i*44-6} 150V${54+i%3*12}" stroke="#0a1b2c" stroke-width="13"/><path d="M${i*44-40} ${70+i%3*12}q34 -48 68 0q-34 -14 -68 0z" fill="${i%2?"#0f6b57":"#118a63"}"/>`)}<path d="M0 142q70 -18 138 0t138 0v33H0z" fill="#0a5148"/>${qi(5,i=>`<g transform="translate(${26+i*56} ${140-i%2*14})"><path d="M-4 0h8v-16h-8z" fill="#d6fff1"/><path d="M-18 -14Q0 -44 18 -14z" fill="${["#ff4fb0","#19e0d2","#ffcf26"][i%3]}"/></g>`)}${qi(16,i=>`<circle cx="${i*67%270}" cy="${20+i*41%100}" r="${2+i%2}" fill="#c9ff6b"/>`)}`,marginal:`<rect width="276" height="175" fill="#1d1145"/>${qi(8,i=>`<rect x="${i*36-4}" y="${26+i*37%48}" width="32" height="130" fill="${i%2?"#34206e":"#281a58"}"/>${qi(6,t=>`<rect x="${i*36+2+t%2*12}" y="${88+Math.floor(t/2)*13}" width="7" height="7" fill="${(i+t)%3?"#ffcf26":"#ff4fb0"}"/>`)}`)}<rect x="30" y="40" width="62" height="26" rx="5" fill="#1d1145" stroke="#19e0d2" stroke-width="4"/><path d="M42 53h38" stroke="#19e0d2" stroke-width="5"/><circle cx="196" cy="52" r="17" fill="none" stroke="#ff4fb0" stroke-width="5"/><path d="M0 122Q138 96 276 122V138Q138 112 0 138z" fill="#6c5a98"/><path d="M0 175V148Q138 122 276 148V175z" fill="#120a30"/><path d="M30 160q100 -20 216 -4" stroke="#b14dff" stroke-width="5" fill="none"/>${qi(14,i=>`<path d="M${i*53%276} ${i*31%120}l-6 18" stroke="#a9c8ff" stroke-width="2" opacity=".6"/>`)}`},Wo="";{for(let i=0;i<46;i++){let t=i/46*Math.PI*2+Math.sin(i*7)*.05,e=300+i*97%110,n=.008+i*53%10/900,s=(r,a)=>`${(500+Math.cos(r)*a).toFixed(0)} ${(500+Math.sin(r)*a).toFixed(0)}`;Wo+=`M${s(t,e)}L${s(t-n,760)}L${s(t+n,760)}Z`}Wo=`<svg viewBox="0 0 1000 1000" preserveAspectRatio="none"><path d="${Wo}" fill="#fff"/></svg>`}function Td(i){let t={},e=(z,U)=>(t[z]||[]).forEach(D=>D(U)),n=he("div","scr lobby"),s=he("div","scr race"),r=he("div","scr res");i.appendChild(s),i.appendChild(n),i.appendChild(r);let a=10,o=1920,c=1080,l=null,h=[],f=0;function u(){o=window.innerWidth,c=window.innerHeight,a=Math.min(o/192,c/108),document.documentElement.style.fontSize=a+"px",w&&H()}function p(z){l!==z&&(l=z,n.classList.toggle("on",z==="lobby"),s.classList.toggle("on",z==="race"),r.classList.toggle("on",z==="results"))}function m(z){h.length&&(h[f]&&h[f].classList.remove("foc"),f=z,h[f].classList.add("foc"))}function x(z,U){h.forEach(D=>D.classList.remove("foc")),h=z,f=0,m(U)}function g(z,U){let D=it=>{let rt=it.getBoundingClientRect();return[rt.left+rt.width/2,rt.top+rt.height/2]},Y=D(h[f]),J=1e9,et=-1;h.forEach((it,rt)=>{if(rt===f)return;let lt=D(it),St=lt[0]-Y[0],k=lt[1]-Y[1],ct=St*z+k*U,Z=Math.abs(St*U)+Math.abs(k*z);if(ct>4){let ot=ct+Z*2;ot<J&&(J=ot,et=rt)}}),et>=0&&(m(et),e("click"))}let d=z=>{e("click"),z._go()};function S(z,U){return z._go=U,z.addEventListener("click",()=>{let D=h.indexOf(z);D>=0&&m(D),d(z)}),z}window.addEventListener("keydown",z=>{if(l!=="lobby"&&l!=="results"||!h.length)return;let U=z.key||"",D=z.keyCode;if(U==="ArrowLeft"||D===37)g(-1,0);else if(U==="ArrowRight"||D===39)g(1,0);else if(U==="ArrowUp"||D===38)g(0,-1);else if(U==="ArrowDown"||D===40)g(0,1);else if((U==="Enter"||D===13)&&!z.repeat)d(h[f]);else return;z.preventDefault()});let _=null;function y(){n.innerHTML="",_={sig:{},tr:{},pc:[]},n.appendChild(he("div","logo",q2()));let z=he("div","entry","<h2>Aponte a c\xE2mera do celular</h2>");_.qr=he("div","qr"),_.or=he("div","or","ou digite no celular"),_.url=he("div","url"),_.code=he("div","code"),[_.qr,_.or,_.url,_.code].forEach(J=>z.appendChild(J)),n.appendChild(z);let U=he("div","trk");dn.forEach(J=>{let et=S(he("div","tc",`<svg viewBox="0 0 276 175" preserveAspectRatio="xMidYMid slice">${Y2[J.id]||""}</svg><div class="nm">${ei(J.name)}</div>`),()=>e("track",J.id));_.tr[J.id]=et,U.appendChild(et)}),n.appendChild(U);let D=he("div","btns");_.start=S(he("div","btn","Come\xE7ar"),()=>{_.start.classList.contains("off")||e("start")}),_.solo=S(he("div","btn alt meio","Jogar s\xF3"),()=>e("solo")),_.menu=S(he("div","btn alt meio","Outros jogos"),()=>{location.href="/"}),D.appendChild(_.start),D.appendChild(_.solo),D.appendChild(_.menu),n.appendChild(D);let Y=he("div","pls");for(let J=0;J<8;J++){let et=he("div","pc");_.pc.push(et),Y.appendChild(et)}n.appendChild(Y)}let b=(z,U,D,Y)=>{z[U]!==D&&(z[U]=D,Y(D))};function M(z){_||y();let U=l!=="lobby",D=_.sig,Y=_.had;_.had=(z.players||[]).length,p("lobby"),w=null,b(D,"qr",z.qr||"",it=>{_.qr.innerHTML=/^data:|^https?:/.test(it)?`<img src="${it}">`:it}),b(D,"url",z.urls&&z.urls[0]||"",it=>{_.url.textContent=it.replace(/^https?:\/\//,"").replace(/[?#].*$/,"").replace(/\/$/,""),_.or.style.visibility=it?"":"hidden"}),b(D,"code",z.code||"",it=>{_.code.innerHTML=String(it).split("").map(rt=>`<b>${ei(rt)}</b>`).join("")}),b(D,"track",z.track,it=>{for(let rt in _.tr)_.tr[rt].classList.toggle("sel",rt===it)});let J=z.players||[],et=J.filter(it=>it.ready).length;b(D,"btn",J.length+"/"+et,()=>{_.start.classList.toggle("off",!J.length),_.start.textContent=J.length?"Come\xE7ar":"Esperando jogadores",_.start.style.fontSize=J.length?"":"3.6rem"});for(let it=0;it<8;it++){let rt=J[it],lt=_.pc[it];b(D,"id"+it,rt?"p"+rt.pid:it===J.length?"next":"",St=>{lt.className="pc",rt&&(lt.offsetWidth,lt.className="pc in"),lt.innerHTML=rt?"":St==="next"?'<div class="e">Entre<br>agora</div>':"",D["b"+it]=null}),rt&&b(D,"b"+it,[rt.name,rt.char,rt.ready,rt.color].join("|"),()=>{lt.innerHTML=`<div class="bg" style="background:${rt.color||zr[it]}"></div>`,rt.char&&lt.appendChild(Vo("p",rt.char,256)),lt.insertAdjacentHTML("beforeend",`<div class="n">${ei(rt.name)}</div><div class="c">${rt.char?ei(W2(rt.char).name):"escolhendo\u2026"}</div>${rt.ready?'<div class="ok">Pronto</div>':""}`)})}U?x(dn.map(it=>_.tr[it.id]).concat([_.start,_.solo,_.menu]),J.length?dn.length:dn.length+1):!Y&&J.length&&f===dn.length+1&&m(dn.length)}let w=null,A={},v=null,E=null,R=0;function N(z){p("race"),x([],0),s.innerHTML="",A={},w=z,z.views.forEach(Y=>{let J=he("div","v"),et={v:Y,el:J,s:{},laps:z.laps},it=(rt,lt,St)=>{et[rt]=he("div",lt,St),J.appendChild(et[rt])};it("dk","dk","<b>Faltou luz!</b>"),it("sl","sl",Wo),z.views.length>1&&it("bd","bd"),it("pl","pl"),z.views.length>1&&it("who","who",`<s style="background:${Y.color}"></s><b>${ei(Y.name)}</b>`),it("it","it"),et.ic=Vo("i",null,192),et.it.appendChild(et.ic),et.us=he("u","","<b></b>"),et.us.style.display="none",et.it.appendChild(et.us),it("lp","lp","<span>VOLTA</span><b></b>"),it("tm","tm"),it("dr","dr",X2.map(rt=>`<p><q style="background:${rt}"></q></p>`).join("")),it("wr","wr","<b>Contram\xE3o</b>"),it("ts","ts"),it("fl","fl"),it("dn","dn"),s.appendChild(J),A[Y.pid]=et});let U=he("div","mm"),D=document.createElement("canvas");U.appendChild(D),s.appendChild(U),v={box:U,c:D},E=he("div","ct"),s.appendChild(E),H()}function H(){let z=w.views,U=z.length;for(let st in A){let Et=A[st],ft=Et.v,yt=Et.el.style,Ct=ft.w*o,Gt=ft.h*c;yt.left=ft.x*100+"%",yt.top=ft.y*100+"%",yt.width=ft.w*100+"%",yt.height=ft.h*100+"%",yt.fontSize=Math.min(Ct/(U>4?72:138),Gt/(U>4?66:78),a)+"px",Et.el.classList.toggle("r",U>1&&ft.x+ft.w/2>.5+.001),Et.tm.style.display=U>4?"none":""}let D=25*a,Y,J,et=null,it=Math.round(1/z[0].w),rt=Math.round(1/z[0].h);if(U>1&&it*rt>U)for(let st=0;st<rt;st++)for(let Et=0;Et<it;Et++){let ft=(Et+.5)/it,yt=(st+.5)/rt;z.some(Ct=>ft>Ct.x&&ft<Ct.x+Ct.w&&yt>Ct.y&&yt<Ct.y+Ct.h)||(et=[ft,yt])}et?(D=Math.min(o/it,c/rt)*.82,Y=et[0]*o-D/2,J=et[1]*c-D/2):U===1?(Y=o-D-4*a,J=c-D-4*a):it===1?(D=23*a,Y=o-D-3*a,J=c/2-D/2):rt===1?(Y=o/2-D/2,J=c-D-3*a):(D=19*a,Y=o/2-D/2,J=c/2-D/2);let lt=v.box.style;lt.left=Y+"px",lt.top=J+"px",lt.width=lt.height=D+"px";let St=w.track&&w.track.samples;if(!St)return;let k=v.px=Math.round(D);v.c.width=v.c.height=k;let ct=1e9,Z=-1e9,ot=1e9,$=-1e9;for(let st of St)ct=Math.min(ct,st.x),Z=Math.max(Z,st.x),ot=Math.min(ot,st.z),$=Math.max($,st.z);let wt=k*.78/Math.max(Z-ct,$-ot);v.f=(st,Et)=>[k/2+(st-(ct+Z)/2)*wt,k/2+(Et-(ot+$)/2)*wt];let pt=v.bg=document.createElement("canvas");pt.width=pt.height=k;let I=pt.getContext("2d");I.fillStyle="rgba(42,18,67,.6)";let C=k*.14;I.beginPath(),I.moveTo(C,0),I.arcTo(k,0,k,k,C),I.arcTo(k,k,0,k,C),I.arcTo(0,k,0,0,C),I.arcTo(0,0,k,0,C),I.fill(),I.lineJoin="round";let Q=(st,Et)=>{I.beginPath(),St.forEach((ft,yt)=>{let Ct=v.f(ft.x,ft.z);yt?I.lineTo(Ct[0],Ct[1]):I.moveTo(Ct[0],Ct[1])}),I.closePath(),I.lineWidth=st,I.strokeStyle=Et,I.stroke()};Q(k*.062,Sn),Q(k*.036,"#fff");let ht=St[0],at=v.f(ht.x,ht.z);I.save(),I.translate(at[0],at[1]),I.rotate(-ht.heading),I.fillStyle="#ff4b3e",I.fillRect(-k*.04,-k*.011,k*.08,k*.022),I.restore(),v.g=v.c.getContext("2d"),v.g.drawImage(pt,0,0),v.t=0}function T(z){if(!v||!v.g)return;let U=performance.now();if(U-v.t<80)return;v.t=U;let D=v.g,Y=v.px;D.clearRect(0,0,Y,Y),D.drawImage(v.bg,0,0);for(let J=0;J<2;J++)for(let et of z){if(!!et.human!=!!J)continue;let it=v.f(et.x,et.z);D.beginPath(),D.arc(it[0],it[1],Y*(J?.045:.027),0,7),D.fillStyle=et.color,D.fill(),D.lineWidth=Y*(J?.016:.01),D.strokeStyle=J?"#fff":Sn,D.stroke()}}let P=(z,U)=>{let D=z.ic.getContext("2d");D.clearRect(0,0,192,192),U&&D.drawImage(Ed("i",U,192),0,0)},O=Object.keys(Uu);function V(z,U){let D=A[z];if(!D)return;let Y=D.s;if(b(Y,"place",U.place,J=>{D.pl.innerHTML=J+"<i>\xBA</i>",D.pl.style.color=Sd[J-1]||"#fff",D.pl.className="pl",D.pl.offsetWidth,D.pl.className="pl pop"}),b(Y,"lap",Math.max(1,Math.min(U.lap||1,U.laps||D.laps)),J=>{D.lp.lastChild.innerHTML=J+"<em> / "+(U.laps||D.laps)+"</em>"}),w.views.length<=4&&b(Y,"time",U.time===void 0?"":bd(Math.floor(U.time*(w.views.length>1?1:10))/(w.views.length>1?1:10)).replace(w.views.length>1?/,\d$/:/$^/,""),J=>{D.tm.textContent=J}),U.roll){let J=performance.now();b(Y,"item","*",()=>{D.it.className="it rl",D.us.style.display="none"}),(!D.rt||J-D.rt>110)&&(D.rt=J,P(D,O[R++%O.length]))}else b(Y,"item",U.item||"",J=>{P(D,J),D.it.className="it"+(J?" full":""),J&&(D.it.offsetWidth,D.it.className="it full pop"),Y.uses=-1}),b(Y,"uses",U.item?U.uses||1:0,J=>{D.us.style.display=J>1?"":"none",D.us.firstChild.textContent=J});b(Y,"level",U.level||0,J=>{D.dr.className="dr"+(J?" on":"");for(let et=0;et<3;et++)D.dr.children[et].className=et<J?"f":""}),b(Y,"wrong",!!U.wrong&&!U.done,J=>{D.wr.className="wr"+(J?" on":"")}),b(Y,"boost",Math.round(Math.min(1,U.boost||0)*4)/4||(U.speedN>1.12?.25:0),J=>{D.sl.style.opacity=J*.6,D.sl.className="sl"+(J?" on":"")}),b(Y,"dark",!!U.dark,J=>{D.dk.style.opacity=J?1:0}),b(Y,"done",!!U.done,J=>{D.dn.innerHTML=J?"<b>Chegou!</b>":""})}function X(z){E&&(E.innerHTML=z==null?"":z>0?`<div class="sg"><b>${z}</b></div>`:'<div class="go">Desce!</div>')}function q(z,U,D){let Y=A[z];Y&&(clearTimeout(Y.tt),Y.ts.className="ts "+(D||""),Y.ts.innerHTML=`<b>${ei(U)}</b>`,Y.tt=setTimeout(()=>{Y.ts.innerHTML=""},1750))}function L(z){let U=A[z];U&&(U.fl.innerHTML="<b>\xDAltima volta!</b>",setTimeout(()=>{U.fl.innerHTML=""},2450))}function B(z){p("results"),w=null,r.innerHTML="";let U=z.list.slice().sort((Z,ot)=>Z.place-ot.place),D=z.track&&(z.track.id||z.track),Y=dn.find(Z=>Z.id===D);r.appendChild(he("h1","",U[0]?ei(U[0].name)+" venceu!":"Resultado")),Y&&r.appendChild(he("h3","",ei(Y.name)));let J=he("div","pod"),et=[34,24,17],it=[31.5,1,62],rt=[.9,.5,.15];U.slice(0,3).forEach((Z,ot)=>{let $=he("div","pd");$.style.left=it[ot]+"rem",$.style.animationDelay=rt[ot]+"s",$.appendChild(Vo("p",Z.char,384)),$.appendChild(he("div","bx",`<b>${ot+1}\xBA</b><span>${ei(Z.name)}</span>`)),$.lastChild.style.cssText=`height:${et[ot]}rem;background:${Sd[ot]}`,J.appendChild($)}),r.appendChild(J);let lt=he("div","tb");U.forEach((Z,ot)=>{let $=he("div","rw"+(Z.human?" h":""),`<div class="p">${Z.place}\xBA</div>`);$.style.animationDelay=.25+ot*.07+"s",$.appendChild(Vo("p",Z.char,128)),$.insertAdjacentHTML("beforeend",`<div class="st" style="background:${Z.human?Z.color||zr[0]:"transparent"}"></div><div class="nn">${ei(Z.name)}</div><div class="ti">${bd(Z.time)}</div><div class="pt">${Z.points===void 0?"":Z.points+(Z.points===1?" pt":" pts")}</div>`),lt.appendChild($)}),r.appendChild(lt);let St=he("div","rb"),k=S(he("div","btn","Correr de novo"),()=>e("again")),ct=S(he("div","btn alt","Trocar pista"),()=>e("lobby"));ct.style.cssText="font-size:3.4rem;line-height:7rem",St.appendChild(k),St.appendChild(ct),r.appendChild(St),x([k,ct],0)}return window.addEventListener("resize",u),u(),{lobby:M,race:N,hud:V,minimap:T,count:X,toast:q,final:L,results:B,hideAll(){p(null),x([],0)},on(z,U){(t[z]=t[z]||[]).push(U)}}}var rr=new URLSearchParams(location.search),Q2=navigator.userAgent,ir=/Tizen|Web0S|WebOS|SMART-?TV|SmartTV|BRAVIA|AFT[A-Z]|GoogleTV|Android TV|CrKey|HbbTV|VIDAA|Roku/i.test(Q2),sr=rr.has("q")?Math.max(0,Math.min(2,+rr.get("q")||0)):ir?0:2,ni=rr.has("s")?+rr.get("s"):ir?.75:1,J2=!rr.has("s")&&!rr.has("q"),K2=document.getElementById("gl"),Se=new Er({canvas:K2,antialias:!ir&&sr<2,powerPreference:"high-performance"});Se.toneMapping=Il;Se.toneMappingExposure=1.12;Se.setPixelRatio(1);Se.setScissorTest(!1);Se.autoClear=!1;Se.info.autoReset=!1;var jr=sr===2&&Se.capabilities.isWebGL2?new Lo(Se):null,qo=!!jr,ii=dd(),we=md(),Oe=Td(document.getElementById("ui")),Zi=(i,t,e)=>i<t?t:i>e?e:i,ch=i=>Math.atan2(Math.sin(i),Math.cos(i)),Kr=(i,t,e,n)=>i+(t-i)*(1-Math.exp(-e*n)),Pe=new Map,Xo=new Map,j2=[12,9,7,5,4,3,2,1],Ee="lobby",si=dn[0].id,Dd=null,Tt=null,Zo=null;function Ud(i,t,e){Tt&&t_();let n=t.filter(m=>m.pid).length,s=Math.min(sr,n>4?0:n>2?1:2),r=new Zs,a=new Eo(Ho[i]),o=ud(a,{quality:s});r.add(o.group),r.fog=o.fog||null,r.background=o.background||null;let c=new To(a,t,{laps:3,onEvent:c_,...e}),l=new Io(r,c.racers.length,sr),h=t.filter(m=>m.pid).length,f=Math.min(sr,h>4?0:h>1?1:2),u=c.racers.map(m=>{let x=ed(m.char,{color:m.color,quality:f}),g=new ln;g.add(x.group),r.add(g);let d=id();return d.visible=!1,g.add(d),{r:m,m:x,g,bubble:d,tilt:new Be,tag:m.pid?e_(m,r):null}}),p=c.boxes.map((m,x)=>{let g=nd();return g.position.set(m.x,m.y-1,m.z),r.add(g),{b:m,o:g,k:1,off:x*.7}});Tt={id:i,scene:r,track:a,world:o,race:c,fx:l,vis:u,boxes:p,ents:new Map,pool:{},cams:[],t:0}}function t_(){Tt.vis.forEach(i=>i.m.dispose()),Tt.world.dispose(),Tt.fx.dispose(),Tt.scene.traverse(i=>{i.geometry&&i.geometry.dispose();let t=i.material;t&&(Array.isArray(t)?t:[t]).forEach(e=>{e.map&&e.map.dispose(),e.dispose()})}),Se.renderLists.dispose(),Tt=null}function e_(i,t){let e=document.createElement("canvas");e.width=256,e.height=80;let n=e.getContext("2d");n.font="44px Lilita, sans-serif",n.textAlign="center",n.textBaseline="middle",n.lineJoin="round",n.lineWidth=12,n.strokeStyle="#1b1530",n.strokeText(i.name.slice(0,10),128,34),n.fillStyle=i.color,n.fillText(i.name.slice(0,10),128,34),n.beginPath(),n.moveTo(116,62),n.lineTo(140,62),n.lineTo(128,76),n.fill();let s=new eo(new Ar({map:new Mn(e),depthWrite:!1,transparent:!0,fog:!1}));return s.scale.set(3,.94,1),s.renderOrder=20,t.add(s),s}var n_=new G,Dv=new G,Uv=new Be,Ad=new yn(0,0,0,"YXZ");function i_(i){let{race:t,fx:e}=Tt;Tt.t+=i;for(let s of Tt.vis){let r=s.r;s.g.position.set(r.x,r.y,r.z);let a=r.air?Zi(r.vy*.02,-.3,.25):Math.atan(r.pitch||0)*Math.cos(r.h-(r.th||r.h));r.vp=Kr(r.vp||0,a,10,i),Ad.set(-r.vp,r.h,0),s.g.quaternion.setFromEuler(Ad),s.m.update(i,{speed:r.v,speedN:Math.abs(r.v)/28,steer:r.steer,drift:r.drift,driftLevel:r.level,boost:Zi(r.boostT*2,0,1),air:r.air,vy:r.vy,spin:r.spinT,invincible:r.frevo>0,finished:r.done,place:r.place,item:r.item,dark:r.dark>0,event:r.event}),s.bubble.visible=r.shield>0&&(r.shield>2.5||Math.sin(Tt.t*25)>0),s.bubble.visible&&s.bubble.userData.update&&s.bubble.userData.update(Tt.t),s.tag&&s.tag.position.set(r.x,r.y+3.3,r.z)}for(let s of Tt.boxes)s.k=s.b.on?Kr(s.k,1,9,i):0,s.o.visible=s.k>.02,s.o.visible&&(s.o.scale.setScalar(s.k),s.o.userData.update(Tt.t+s.off));let n=new Set;for(let s of t.ents){n.add(s.id);let r=Tt.ents.get(s.id);r||(r=(Tt.pool[s.type]||(Tt.pool[s.type]=[])).pop(),r||(r=Zl(s.type),Tt.scene.add(r)),r.visible=!0,r.userData.type=s.type,Tt.ents.set(s.id,r));let a=s.type==="jaca"?Math.max(0,Math.sin(Math.min(1,s.age*2.4)*Math.PI))*1.2:s.type==="chinelo"?.7:.1;r.position.set(s.x,s.y+a,s.z),r.rotation.y=s.h,r.scale.setScalar(s.type==="jaca"?1.15:1.35),r.userData.update(Tt.t),s.v&&Math.random()<i*40&&e.glow.emit(s.x,s.y+.6,s.z,0,.3,0,Rd[s.type]||Rd.coco,.35,1.1,.1,7)}for(let[s,r]of Tt.ents)n.has(s)||(r.visible=!1,Tt.pool[r.userData.type].push(r),Tt.ents.delete(s));e.racers(t.racers,i),e.update(i)}var Rd={chinelo:new Lt("#4fc3ff"),coco:new Lt("#ffcf8a")};function Cd(i){if(i<=1)return[[0,0,1,1]];if(i===2)return[[0,0,.5,1],[.5,0,.5,1]];let t=i<=4?2:i<=6?3:4,e=2,n=[];for(let s=0;s<i;s++)n.push([s%t/t,Math.floor(s/t)/e,1/t,1/e]);return n}function Yo(i){Tt.cams=i.map(t=>{let e=new cn(66,1,.3,1700);return Object.assign({cam:e,yaw:null,shake:0,fov:66,y:0,orbit:0},t)})}function s_(i,t){let e=i.r,n=i.cam,s=e.spinT>0||e.air?e.dir:e.h*1+ch(e.dir-e.h)*.75;i.yaw===null&&(i.yaw=s,i.y=e.y,i.sl=0),i.yaw=ch(i.yaw+ch(s-i.yaw)*(1-Math.exp(-6.5*t))),i.y=Kr(i.y,e.y,e.air?7:14,t),i.sl=Kr(i.sl,e.slope||0,4,t),i.shake=Math.max(0,i.shake-t*2.2);let r=n.aspect<1.1?1.12:1,a=e.boostT>0||e.frevo>0;i.fov=Kr(i.fov,(n.aspect<1.1?74:64)+Math.abs(e.v)*.22+(a?13:0),5,t),n.fov=i.fov;let o=6.1*r,c=2.95*r,l=i.yaw,h=5;if(e.done&&Ee!=="lobby"){i.orbit=Math.min(1,i.orbit+t*.5);let p=i.orbit*i.orbit*(3-2*i.orbit);l+=p*Math.PI*.86,c-=p*.9,h*=1-p}if(Tt.race.phase==="count"){let p=Zi(1-Tt.race.clock/2.6,0,1),m=p*p*(3-2*p);l+=m*2.4,o+=m*5,c+=m*3.5,h*=1-m}let f=i.shake*i.shake*.5,u=()=>(Math.random()-.5)*f;n.position.set(e.x-Math.sin(l)*o+u(),i.y+c-i.sl*4+u(),e.z-Math.cos(l)*o+u()),n.lookAt(e.x+Math.sin(l)*h,i.y+1.25+i.sl*h,e.z+Math.cos(l)*h),n.rotateZ(Zi(-e.steer*.025*Zi(e.v/20,0,1)-e.drift*.02,-.06,.06))}function r_(i,t){if(i.t=(i.t||0)+t,!i.shot||i.t>i.len){i.t=0,i.len=7,i.shot=(i.shot||0)%4+1;let s=Tt.race.racers;i.r=s[Math.floor(Math.random()*s.length)],i.p=null}let e=i.r,n=i.cam;if(n.fov=48,i.shot===1){let s=e.h+2.6+i.t*.12;n.position.set(e.x+Math.sin(s)*-7,e.y+2.2,e.z+Math.cos(s)*-7),n.lookAt(e.x,e.y+1.2,e.z)}else if(i.shot===2){let s=Tt.track.at(e.s+0);n.position.set(e.x-Math.sin(e.th)*13,e.y+8,e.z-Math.cos(e.th)*13),n.lookAt(e.x+s.tx*14,e.y+1,e.z+s.tz*14)}else if(i.shot===3)i.p||(i.p=Tt.track.at(e.s+75/Tt.track.length,Tt.track.at(e.s+75/Tt.track.length).hw+2.5)),n.position.set(i.p.x,i.p.y+2.2,i.p.z),n.lookAt(e.x,e.y+1,e.z),n.fov=40;else{let s=e.h-1.9;n.position.set(e.x-Math.sin(s)*8,e.y+1.7,e.z-Math.cos(s)*8),n.lookAt(e.x,e.y+1.2,e.z)}}var Yi=0,$i=0;function $o(){Yi=Math.max(2,Math.round(innerWidth*ni)),$i=Math.max(2,Math.round(innerHeight*ni)),Se.setSize(Yi,$i,!1),jr&&jr.size(Yi,$i)}addEventListener("resize",$o);function Nd(i){let t=qo?jr.main:null;Se.info.reset(),Se.setRenderTarget(t),Se.setScissorTest(!1),Pd(t,0,0,Yi,$i),Se.setClearColor(1314598,1),Se.clear();let e=Tt.cams,n=e.length>1;for(let s of e){let[r,a,o,c]=s.vp,l=Math.round(r*Yi),h=Math.round((r+o)*Yi),f=Math.round((1-a-c)*$i),u=Math.round((1-a)*$i);s.cam.aspect=(h-l)/(u-f),s.show?r_(s,i):s_(s,i),s.cam.updateProjectionMatrix(),s.cam.updateMatrixWorld(),s.px=[l,f,h-l,u-f]}Tt.world.update(i,Tt.t,e.map(s=>s.cam));for(let s of e){Pd(t,...s.px),a_(t,...s.px),Se.setScissorTest(n),t&&(t.scissorTest=n),Se.setRenderTarget(t),Tt.fx.setHeight(s.px[3]);for(let c of Tt.vis)if(c.tag){let l=n_.copy(c.tag.position).distanceTo(s.cam.position),h=Zi(l/16,.3,1.5);c.tag.visible=!s.show&&c.r!==s.r&&l>5&&l<70,c.tag.scale.set(3*h,.94*h,1)}let r=s.cam.position,a=s.show?160:e.length>4?48:e.length>1?75:130,o=a*.8;for(let c of Tt.vis)c.g.visible=c.r===s.r||Math.hypot(c.r.x-r.x,c.r.z-r.z)<a;for(let c of Tt.boxes)c.o.visible=c.k>.02&&Math.hypot(c.b.x-r.x,c.b.z-r.z)<o;Tt.world.group.userData.onCamera&&Tt.world.group.userData.onCamera(s.cam),Se.render(Tt.scene,s.cam)}Se.setScissorTest(!1),t&&(t.scissorTest=!1,t.viewport.set(0,0,Yi,$i),Se.setRenderTarget(null),Se.setViewport(0,0,Yi,$i),jr.finish())}function Pd(i,t,e,n,s){i?i.viewport.set(t,e,n,s):Se.setViewport(t,e,n,s)}function a_(i,t,e,n,s){i?i.scissor.set(t,e,n,s):Se.setScissor(t,e,n,s)}var Id={hit:"hit",boost:"boost",mini:"mini",land:"land",wall:"bump",finish:"finish",finallap:"final",itemready:"item"};function o_(i){if(!i||!Tt)return 1;let t=1e9;for(let e of Tt.cams)t=Math.min(t,Math.hypot(e.cam.position.x-i.x,e.cam.position.z-i.z));return Zi(1.15-t/60,0,1)}function qn(i,t,e=1){if(Ee==="lobby")return;let n=o_(t)*e;n>.03&&we.sfx(i,{vol:n})}function c_(i,t,e){if(i==="count"){if(Ee==="lobby")return;Oe.count(e),we.sfx(e?"count":"go");for(let r of Pe.values())r.racing&&ii.send(r.pid,{k:"hud",...Fd(r.racing),cd:e});e||(ii.broadcast({k:"fx",type:"go"}),setTimeout(()=>Oe.count(null),900));return}Tt&&Tt.fx.event(i,t,e);let n=t&&t.pid&&Ee==="race";n&&Id[i]&&ii.send(t.pid,{k:"fx",type:Id[i]});let s=n&&Tt.cams.find(r=>r.r===t);if(s&&!s.show&&(i==="hit"?s.shake=1.1:i==="wall"?s.shake=.6:i==="land"&&e?s.shake=.5:i==="boost"&&(s.shake=Math.max(s.shake,.35))),Ee!=="lobby")switch(i){case"mini":qn("mini"+e,t,n?1:.3);break;case"boost":qn("boost",t,n?.9:.4);break;case"hop":n&&qn("hop",t,.6);break;case"land":qn("land",t,e?1:.5);break;case"wall":case"bump":qn("bump",t,.8);break;case"hit":qn("hit",t);break;case"box":qn("box",t,n?1:.5),n&&we.sfx("roll",{vol:.5});break;case"itemready":n&&we.sfx("itemready",{vol:.7});break;case"use":if(qn({cafe:"boost",termica:"boost",chinelo:"chinelo",coco:"throw",jaca:"jaca",guarda:"shield"}[e]||e,e==="pamonha"||e==="apagao"?null:t),e==="apagao")for(let r of Tt.race.racers)r.pid&&r.dark>0&&Oe.toast(r.pid,"APAG\xC3O!","bad");e==="pamonha"&&Tt.cams[0]&&Tt.cams.forEach(r=>{r.r&&Math.hypot(r.r.x-t.x,r.r.z-t.z)<30&&(r.shake=.7)});break;case"smash":qn(e.type==="jaca"?"splash":"coco",e);break;case"bounce":qn("coco",e,.7);break;case"shieldbreak":qn("shieldbreak",t);break;case"scored":n&&e&&Oe.toast(t.pid,"Pegou "+e.name+"!","good"),e&&e.pid&&t&&Oe.toast(e.pid,t.name+" te acertou","bad");break;case"startboost":Oe.toast(t.pid,"LARGADA TURBO!","good");break;case"trick":n&&Oe.toast(t.pid,"MANOBRA!","good");break;case"lap":n&&we.sfx("lap");break;case"finallap":n&&(Oe.final(t.pid),we.sfx("final"),Tt.fin||(Tt.fin=!0,we.finalLap(!0)));break;case"finish":n&&we.sfx("finish");break}}var Fd=i=>({place:i.place,lap:i.lap,laps:3,item:i.item,uses:i.uses,roll:i.rollT>0,level:i.level,done:i.done}),l_=()=>[...Pe.values()].map(i=>({pid:i.pid,name:i.name,char:i.char,ready:i.ready,color:i.color,points:Xo.get(i.pid)||0})),Od=()=>{for(let i of Pe.values())return i.pid;return null};function Yn(){let i=l_(),t=Od();Ee==="lobby"&&Oe.lobby({...Dd||{code:"\xB7\xB7\xB7\xB7",urls:[],qr:""},players:i,track:si,tracks:dn});for(let e of i)ii.send(e.pid,{k:"state",phase:Ee,you:{...e,leader:e.pid===t,spectator:Ee==="race"&&!Pe.get(e.pid).racing},players:i,track:si,results:Ee==="results"?Zo:void 0})}var h_=()=>{let i=[...Pe.values()].map(e=>e.char),t=Ln.filter(e=>!i.includes(e.id));return(t.length?t:Ln)[Math.floor(Math.random()*(t.length||Ln.length))].id};function mh(i,t){let e=Pe.get(i);if(e)return e.name=t||e.name,e.gone=!1,Yn(),e;if(Pe.size>=8)return null;let n=[...Pe.values()].map(r=>r.color),s=zr.find(r=>!n.includes(r));return e={pid:i,name:t||"Jogador",char:h_(),ready:!1,color:s,in:{s:0,d:0,b:0,i:0},n:-1},Pe.set(i,e),we.sfx("join"),Yn(),e}function f_(i){let t=Pe.get(i);if(t)if(Ee==="race"&&t.racing){t.gone=!0;let e=t.racing;e.in={s:0,d:0,b:0,i:e.in.i},e.aiTake=!0}else Pe.delete(i),Yn()}ii.on("room",i=>{Dd=i,Yn()});ii.on("join",({pid:i,name:t})=>{let e=mh(i,t);e&&e.racing&&Ee==="race"&&(e.racing.aiTake=!1,e.racing.in=e.in)});ii.on("leave",({pid:i})=>f_(i));ii.on("conn",({pid:i,on:t})=>{let e=Pe.get(i);e&&(t||(e.in.s=e.in.d=e.in.b=0),e.racing&&!e.gone&&(e.racing.aiTake=!t,e.racing.in=t?e.in:{...e.in},t&&(e.racing.pi=e.in.i)))});ii.on("msg",(i,t)=>{let e=Pe.get(i);if(!(!e||!t)){if(t.k==="in"){if(typeof t.n=="number"){if(t.n<e.n&&e.n-t.n<1e3)return;e.n=t.n}e.in.s=Zi(+t.s||0,-1,1),e.in.d=t.d?1:0,e.in.b=t.b?1:0,typeof t.i=="number"&&(e.in.i=t.i);return}if(t.k==="char"&&Ee==="lobby"&&Ln.some(n=>n.id===t.id))e.char=t.id,we.sfx("click"),Yn();else if(t.k==="ready"&&Ee==="lobby")e.ready=!!t.v,t.v&&we.sfx("ready"),Yn();else{if(i!==Od())return;t.k==="track"?ar(t.id):t.k==="start"?xs():t.k==="again"&&Ee==="results"?(gh(),xs()):t.k==="lobby"&&Qo()}}});function ar(i){Ee!=="lobby"||!Ho[i]||i===si||(si=i,we.sfx("click"),Yn(),clearTimeout(ar.t),ar.t=setTimeout(()=>{Ee==="lobby"&&xh()},250))}function gh(){let i=dn.findIndex(t=>t.id===si);si=dn[(i+1)%dn.length].id}var fh=()=>Ln.map(i=>({id:"bot-"+i.id,pid:null,char:i.id,name:i.name,color:i.color}));function xh(){Ud(si,fh(),{demo:!0,skill:.8}),Yo([{vp:[0,0,1,1],show:!0}]),Tt.race.phase="race",Tt.race.laps=9999;for(let i=0;i<240;i++)Tt.race.step(1/60)}function Qo(){Ee="lobby",Zo=null;for(let[i,t]of Pe)t.racing=null,t.ready=!1,t.gone&&Pe.delete(i);for(let i=0;i<8;i++)we.engine(i,null);Oe.hideAll(),xh(),we.finalLap(!1),we.music("menu"),Yn()}function xs(){if(Ee==="race")return;let i=[...Pe.values()].filter(a=>!a.gone);if(!i.length)return;clearTimeout(ar.t),Ee="race",Oe.hideAll(),Zo=null;let t=i.map(a=>a.char),n=fh().filter(a=>!t.includes(a.char)).concat(fh()).slice(0,8-i.length).sort(()=>Math.random()-.5).concat(i.slice().sort(()=>Math.random()-.5).map(a=>({id:a.pid,pid:a.pid,char:a.char,name:a.name,color:a.color})));Ud(si,n,{skill:.55});let s=Cd(i.length);Yo([]);let r=[];i.forEach((a,o)=>{a.racing=Tt.race.racers.find(c=>c.pid===a.pid),a.in.i=a.in.i||0,a.racing.in=a.in,a.racing.pi=a.in.i,r.push({r:a.racing,vp:s[o]})}),(i.length===3||i.length===5||i.length===7)&&r.push({vp:Cd(i.length+1)[i.length],show:!0}),Yo(r),Oe.race({views:i.map((a,o)=>({pid:a.pid,name:a.name,color:a.color,char:a.char,x:s[o][0],y:s[o][1],w:s[o][2],h:s[o][3]})),track:Tt.track,laps:3}),we.finalLap(!1),we.music(si),Yn(),Tt.race.start(),Tt.endT=null,Tt.slow=0}function uh(){let i=Tt.race;i._places();let t=i.time,e=i.order.map((n,s)=>{let r=n.done?n.time:t=Math.max(t+.4,i.time+(i.laps-n.prog)*Tt.track.length/25),a=j2[s]||0,o=n.pid||n.id;return Xo.set(o,(Xo.get(o)||0)+a),{place:s+1,name:n.name,char:n.char,time:r,human:!!n.pid,pid:n.pid||null,color:n.color,points:Xo.get(o),gain:a}});Zo=e,Ee="results";for(let n=0;n<8;n++)we.engine(n,null);Tt.cams=[],Yo([{vp:[0,0,1,1],show:!0}]),Oe.hideAll(),Oe.results({list:e,track:si}),we.finalLap(!1),we.music("results");for(let n of Pe.values())n.ready=!1;Yn()}Oe.on("start",()=>(Ee==="results"&&gh(),xs()));Oe.on("track",ar);Oe.on("again",()=>{Ee==="results"&&(gh(),xs())});Oe.on("lobby",()=>Qo());Oe.on("click",()=>we.sfx("click"));Oe.on("solo",()=>{mh("kb","Teclado"),xs()});var wn={},_h=()=>{let i=Pe.get("kb");i&&(i.in.s=(wn.ArrowRight||wn.KeyD?1:0)-(wn.ArrowLeft||wn.KeyA?1:0),i.in.d=wn.Space||wn.ShiftLeft||wn.ShiftRight?1:0,i.in.b=wn.ArrowDown||wn.KeyS?1:0)};addEventListener("keydown",i=>{we.unlock(),Ee==="race"&&Pe.has("kb")&&(/Arrow|Space/.test(i.code)&&i.preventDefault(),!i.repeat&&(i.code==="KeyX"||i.code==="Enter"||i.code==="ArrowUp")&&Pe.get("kb").in.i++),i.code==="Escape"&&Ee!=="lobby"&&(Pe.delete("kb"),Qo()),wn[i.code]=1,_h()});addEventListener("keyup",i=>{wn[i.code]=0,_h()});addEventListener("blur",()=>{for(let i in wn)wn[i]=0;_h()});addEventListener("pointerdown",()=>we.unlock());var dh=0,lh=0,Qr=16,hh=0,Ld=0;function zd(i){requestAnimationFrame(zd);let t=(i-dh)/1e3;if(dh=i,!Tt||t<=0)return;let e=Math.min(t,.1);for(let n of Pe.values())n.racing&&(n.racing.demo=0);Bd(e),Nd(e),Jr(t)}function Bd(i){let t=Tt.race;for(let e of t.racers)e.aiTake&&t._ai(e,i);if(t.step(i),i_(i),Ee==="race"){lh+=i;let e=lh>.1;e&&(lh=0);let n=0,s=!0;for(let r of Pe.values()){let a=r.racing;if(!a)continue;!a.done&&!r.gone&&(s=!1);let o=Fd(a);if(Oe.hud(r.pid,{...o,time:a.done?a.time:t.time,wrong:a.wrongT>.8,speedN:Math.abs(a.v)/28,boost:a.boostT>0||a.frevo>0,dark:a.dark>0}),n<8&&we.engine(n++,a.done?null:{speedN:Math.abs(a.v)/28,drift:!!a.drift,boost:a.boostT>0,air:a.air,off:a.off}),a.place!==r.lastPlace&&(r.lastPlace&&t.time>4&&!a.done&&Pe.size<=2&&we.sfx(a.place<r.lastPlace?"place_up":"place_down",{vol:.5}),r.lastPlace=a.place),e){let c=JSON.stringify(o);(c!==r.lastHud||(r.hudN=(r.hudN||0)+1)>15)&&(r.lastHud=c,r.hudN=0,ii.send(r.pid,{k:"hud",...o,cd:t.phase==="count"?t.cd:null}))}}e&&Oe.minimap(t.racers.map(r=>({x:r.x,z:r.z,color:r.color,char:r.char,human:!!r.pid}))),s&&t.phase==="race"?(Tt.endT=(Tt.endT||0)+i,Tt.endT>4.5&&uh()):t.finishers>=1&&t.racers.some(r=>r.pid&&r.done)&&(Tt.slow+=i,Tt.slow>45&&uh())}}function Jr(i){i>.25||(Qr+=(i*1e3-Qr)*.04,Ld+=i,hh+=i,!(!J2||Ld<3||hh<1.6)&&(hh=0,Qr>24?qo&&ni<=.8?qo=!1:ni>(ir?.4:.5)&&(ni=Math.max(ir?.4:.5,ni-.1),$o()):Qr<17.6&&ni<(ir?.85:1)&&!Jr.n&&(ni=Math.min(1,ni+.05),Jr.n=(Jr.c=(Jr.c||0)+1)>4,$o())))}var ta=()=>{ta.ok||(ta.ok=!0,$o(),xh(),we.music("menu"),Yn(),requestAnimationFrame(i=>{dh=i,zd(i)}))};document.fonts&&document.fonts.load&&document.fonts.load("40px Lilita").then(ta,ta);setTimeout(ta,2500);window.__game={get S(){return Tt},get phase(){return Ee},players:Pe,startRace:xs,addPlayer:mh,toLobby:Qo,pickTrack:ar,finishRace:uh,tick:Bd,render:Nd,renderer:Se,stats:()=>({ft:Qr,scale:ni,quality:sr,usePost:qo,calls:Se.info.render.calls,tris:Se.info.render.triangles})};})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

(()=>{var Qd=0,wh=1,Jd=2;var lu=1,Kd=2,li=3,Fi=0,je=1,xe=2;var Di=0,Ui=1,zn=2,Eh=3,Th=4,jd=5,ns=100,tp=101,ep=102,Ah=103,Rh=104,np=200,ip=201,sp=202,rp=203,Bl=204,kl=205,ap=206,op=207,lp=208,cp=209,hp=210,fp=211,up=212,dp=213,pp=214,mp=0,gp=1,xp=2,Ws=3,vp=4,_p=5,yp=6,Mp=7,xo=0,bp=1,Sp=2,Ni=0,wp=1,Ep=2,Tp=3,Lc=4,Dc=5,Ap=6;var cu=300,Xs=301,qs=302,Hl=303,Vl=304,vo=306,zi=1e3,On=1001,Gl=1002,nn=1003,Ch=1004;var nl=1005;var Sn=1006,Rp=1007;var br=1008;var Oi=1009,Cp=1010,Pp=1011,Uc=1012,hu=1013,Ii=1014,Li=1015,Bi=1016,fu=1017,uu=1018,rs=1020,Ip=1021,Fn=1023,Lp=1024,Dp=1025,as=1026,Ys=1027,Up=1028,du=1029,Np=1030,pu=1031,mu=1033,il=33776,sl=33777,rl=33778,al=33779,Ph=35840,Ih=35841,Lh=35842,Dh=35843,gu=36196,Uh=37492,Nh=37496,Oh=37808,Fh=37809,zh=37810,Bh=37811,kh=37812,Hh=37813,Vh=37814,Gh=37815,Wh=37816,Xh=37817,qh=37818,Yh=37819,$h=37820,Zh=37821,ol=36492,Qh=36494,Jh=36495,Op=36283,Kh=36284,jh=36285,tf=36286;var Ua=2300,Na=2301,ll=2302,ef=2400,nf=2401,sf=2402;var xu=3e3,os=3001,Fp=3200,zp=3201,Nc=0,Bp=1,wn="",Ce="srgb",di="srgb-linear",Oc="display-p3",_o="display-p3-linear",Oa="linear",Me="srgb",Fa="rec709",za="p3";var vs=7680;var rf=519,kp=512,Hp=513,Vp=514,vu=515,Gp=516,Wp=517,Xp=518,qp=519,Wl=35044,_u=35048;var af="300 es",Xl=1035,fi=2e3,Ba=2001,ki=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Qe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var cl=Math.PI/180,ql=180/Math.PI;function ui(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Qe[i&255]+Qe[i>>8&255]+Qe[i>>16&255]+Qe[i>>24&255]+"-"+Qe[t&255]+Qe[t>>8&255]+"-"+Qe[t>>16&15|64]+Qe[t>>24&255]+"-"+Qe[e&63|128]+Qe[e>>8&255]+"-"+Qe[e>>16&255]+Qe[e>>24&255]+Qe[n&255]+Qe[n>>8&255]+Qe[n>>16&255]+Qe[n>>24&255]).toLowerCase()}function $e(i,t,e){return Math.max(t,Math.min(e,i))}function Yp(i,t){return(i%t+t)%t}function hl(i,t,e){return(1-e)*i+e*t}function of(i){return(i&i-1)===0&&i!==0}function Yl(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function hi(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ve(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var dt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos($e(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},te=class i{constructor(t,e,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],d=n[5],m=n[8],x=s[0],g=s[3],p=s[6],S=s[1],v=s[4],y=s[7],b=s[2],M=s[5],w=s[8];return r[0]=a*x+o*S+l*b,r[3]=a*g+o*v+l*M,r[6]=a*p+o*y+l*w,r[1]=c*x+h*S+f*b,r[4]=c*g+h*v+f*M,r[7]=c*p+h*y+f*w,r[2]=u*x+d*S+m*b,r[5]=u*g+d*v+m*M,r[8]=u*p+d*y+m*w,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*a-o*c,u=o*l-h*r,d=c*r-a*l,m=e*f+n*u+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=f*x,t[1]=(s*c-h*n)*x,t[2]=(o*n-s*a)*x,t[3]=u*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-o*e)*x,t[6]=d*x,t[7]=(n*l-c*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(fl.makeScale(t,e)),this}rotate(t){return this.premultiply(fl.makeRotation(-t)),this}translate(t,e){return this.premultiply(fl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},fl=new te;function yu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function ka(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function $p(){let i=ka("canvas");return i.style.display="block",i}var lf={};function xr(i){i in lf||(lf[i]=!0,console.warn(i))}var cf=new te().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),hf=new te().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),ea={[di]:{transfer:Oa,primaries:Fa,toReference:i=>i,fromReference:i=>i},[Ce]:{transfer:Me,primaries:Fa,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[_o]:{transfer:Oa,primaries:za,toReference:i=>i.applyMatrix3(hf),fromReference:i=>i.applyMatrix3(cf)},[Oc]:{transfer:Me,primaries:za,toReference:i=>i.convertSRGBToLinear().applyMatrix3(hf),fromReference:i=>i.applyMatrix3(cf).convertLinearToSRGB()}},Zp=new Set([di,_o]),ge={enabled:!0,_workingColorSpace:di,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!Zp.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,t,e){if(this.enabled===!1||t===e||!t||!e)return i;let n=ea[t].toReference,s=ea[e].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,t){return this.convert(i,this._workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this._workingColorSpace)},getPrimaries:function(i){return ea[i].primaries},getTransfer:function(i){return i===wn?Oa:ea[i].transfer}};function Vs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ul(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var _s,Ha=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{_s===void 0&&(_s=ka("canvas")),_s.width=t.width,_s.height=t.height;let n=_s.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=_s}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=ka("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Vs(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Vs(e[n]/255)*255):e[n]=Vs(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Qp=0,Va=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Qp++}),this.uuid=ui(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(dl(s[a].image)):r.push(dl(s[a]))}else r=dl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function dl(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?Ha.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Jp=0,En=class i extends ki{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=On,s=On,r=Sn,a=br,o=Fn,l=Oi,c=i.DEFAULT_ANISOTROPY,h=wn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Jp++}),this.uuid=ui(),this.name="",this.source=new Va(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new dt(0,0),this.repeat=new dt(1,1),this.center=new dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new te,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(xr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===os?Ce:wn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==cu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case zi:t.x=t.x-Math.floor(t.x);break;case On:t.x=t.x<0?0:1;break;case Gl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case zi:t.y=t.y-Math.floor(t.y);break;case On:t.y=t.y<0?0:1;break;case Gl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return xr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Ce?os:xu}set encoding(t){xr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===os?Ce:wn}};En.DEFAULT_IMAGE=null;En.DEFAULT_MAPPING=cu;En.DEFAULT_ANISOTROPY=1;var Ye=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],m=l[9],x=l[2],g=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+x)<.1&&Math.abs(m+g)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(c+1)/2,y=(d+1)/2,b=(p+1)/2,M=(h+u)/4,w=(f+x)/4,T=(m+g)/4;return v>y&&v>b?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=M/n,r=w/n):y>b?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=M/s,r=T/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=w/r,s=T/r),this.set(n,s,r,e),this}let S=Math.sqrt((g-m)*(g-m)+(f-x)*(f-x)+(u-h)*(u-h));return Math.abs(S)<.001&&(S=1),this.x=(g-m)/S,this.y=(f-x)/S,this.z=(u-h)/S,this.w=Math.acos((c+d+p-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},$l=class extends ki{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ye(0,0,t,e),this.scissorTest=!1,this.viewport=new Ye(0,0,t,e);let s={width:t,height:e,depth:1};n.encoding!==void 0&&(xr("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===os?Ce:wn),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Sn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new En(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(t,e,n=1){(this.width!==t||this.height!==e||this.depth!==n)&&(this.width=t,this.height=e,this.depth=n,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Va(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},pn=class extends $l{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ga=class extends En{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=On,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Zl=class extends En{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=On,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Oe=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[a+0],d=r[a+1],m=r[a+2],x=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f;return}if(o===1){t[e+0]=u,t[e+1]=d,t[e+2]=m,t[e+3]=x;return}if(f!==x||l!==u||c!==d||h!==m){let g=1-o,p=l*u+c*d+h*m+f*x,S=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let b=Math.sqrt(v),M=Math.atan2(b,p*S);g=Math.sin(g*M)/b,o=Math.sin(o*M)/b}let y=o*S;if(l=l*g+u*y,c=c*g+d*y,h=h*g+m*y,f=f*g+x*y,g===1-o){let b=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=b,c*=b,h*=b,f*=b}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[a],u=r[a+1],d=r[a+2],m=r[a+3];return t[e]=o*m+h*f+l*d-c*u,t[e+1]=l*m+h*u+c*f-o*d,t[e+2]=c*m+h*d+o*u-l*f,t[e+3]=h*m-o*f-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),f=o(r/2),u=l(n/2),d=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=u*h*f+c*d*m,this._y=c*d*f-u*h*m,this._z=c*h*m+u*d*f,this._w=c*h*f-u*d*m;break;case"YXZ":this._x=u*h*f+c*d*m,this._y=c*d*f-u*h*m,this._z=c*h*m-u*d*f,this._w=c*h*f+u*d*m;break;case"ZXY":this._x=u*h*f-c*d*m,this._y=c*d*f+u*h*m,this._z=c*h*m+u*d*f,this._w=c*h*f-u*d*m;break;case"ZYX":this._x=u*h*f-c*d*m,this._y=c*d*f+u*h*m,this._z=c*h*m-u*d*f,this._w=c*h*f+u*d*m;break;case"YZX":this._x=u*h*f+c*d*m,this._y=c*d*f+u*h*m,this._z=c*h*m-u*d*f,this._w=c*h*f-u*d*m;break;case"XZY":this._x=u*h*f-c*d*m,this._y=c*d*f-u*h*m,this._z=c*h*m+u*d*f,this._w=c*h*f+u*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=n+o+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>f){let d=2*Math.sqrt(1+n-o-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>f){let d=2*Math.sqrt(1+o-n-f);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs($e(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let d=1-e;return this._w=d*a+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),f=Math.sin((1-e)*h)/c,u=Math.sin(e*h)/c;return this._w=a*f+this._w*u,this._x=n*f+this._x*u,this._y=s*f+this._y*u,this._z=r*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=Math.random(),e=Math.sqrt(1-t),n=Math.sqrt(t),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(e*Math.cos(s),n*Math.sin(r),n*Math.cos(r),e*Math.sin(s))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ff.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ff.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return pl.copy(this).projectOnVector(t),this.sub(pl)}reflect(t){return this.sub(pl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos($e(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=(Math.random()-.5)*2,e=Math.random()*Math.PI*2,n=Math.sqrt(1-t**2);return this.x=n*Math.cos(e),this.y=n*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},pl=new B,ff=new Oe,pi=class{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Dn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Dn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Dn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Dn):Dn.fromBufferAttribute(r,a),Dn.applyMatrix4(t.matrixWorld),this.expandByPoint(Dn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),na.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),na.copy(n.boundingBox)),na.applyMatrix4(t.matrixWorld),this.union(na)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,Dn),Dn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(lr),ia.subVectors(this.max,lr),ys.subVectors(t.a,lr),Ms.subVectors(t.b,lr),bs.subVectors(t.c,lr),Ti.subVectors(Ms,ys),Ai.subVectors(bs,Ms),Ji.subVectors(ys,bs);let e=[0,-Ti.z,Ti.y,0,-Ai.z,Ai.y,0,-Ji.z,Ji.y,Ti.z,0,-Ti.x,Ai.z,0,-Ai.x,Ji.z,0,-Ji.x,-Ti.y,Ti.x,0,-Ai.y,Ai.x,0,-Ji.y,Ji.x,0];return!ml(e,ys,Ms,bs,ia)||(e=[1,0,0,0,1,0,0,0,1],!ml(e,ys,Ms,bs,ia))?!1:(sa.crossVectors(Ti,Ai),e=[sa.x,sa.y,sa.z],ml(e,ys,Ms,bs,ia))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Dn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Dn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ii[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ii[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ii[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ii[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ii[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ii[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ii[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ii[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ii),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},ii=[new B,new B,new B,new B,new B,new B,new B,new B],Dn=new B,na=new pi,ys=new B,Ms=new B,bs=new B,Ti=new B,Ai=new B,Ji=new B,lr=new B,ia=new B,sa=new B,Ki=new B;function ml(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ki.fromArray(i,r);let o=s.x*Math.abs(Ki.x)+s.y*Math.abs(Ki.y)+s.z*Math.abs(Ki.z),l=t.dot(Ki),c=e.dot(Ki),h=n.dot(Ki);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Kp=new pi,cr=new B,gl=new B,mi=class{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Kp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;cr.subVectors(t,this.center);let e=cr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(cr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(gl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(cr.copy(t.center).add(gl)),this.expandByPoint(cr.copy(t.center).sub(gl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},si=new B,xl=new B,ra=new B,Ri=new B,vl=new B,aa=new B,_l=new B,Sr=class{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,si)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=si.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(si.copy(this.origin).addScaledVector(this.direction,e),si.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){xl.copy(t).add(e).multiplyScalar(.5),ra.copy(e).sub(t).normalize(),Ri.copy(this.origin).sub(xl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(ra),o=Ri.dot(this.direction),l=-Ri.dot(ra),c=Ri.lengthSq(),h=Math.abs(1-a*a),f,u,d,m;if(h>0)if(f=a*l-o,u=a*o-l,m=r*h,f>=0)if(u>=-m)if(u<=m){let x=1/h;f*=x,u*=x,d=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u<=-m?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=m?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(xl).addScaledVector(ra,u),d}intersectSphere(t,e){si.subVectors(t.center,this.origin);let n=si.dot(this.direction),s=si.dot(si)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(o=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,si)!==null}intersectTriangle(t,e,n,s,r){vl.subVectors(e,t),aa.subVectors(n,t),_l.crossVectors(vl,aa);let a=this.direction.dot(_l),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Ri.subVectors(this.origin,t);let l=o*this.direction.dot(aa.crossVectors(Ri,aa));if(l<0)return null;let c=o*this.direction.dot(vl.cross(Ri));if(c<0||l+c>a)return null;let h=-o*Ri.dot(_l);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},oe=class i{constructor(t,e,n,s,r,a,o,l,c,h,f,u,d,m,x,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,f,u,d,m,x,g)}set(t,e,n,s,r,a,o,l,c,h,f,u,d,m,x,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=f,p[14]=u,p[3]=d,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Ss.setFromMatrixColumn(t,0).length(),r=1/Ss.setFromMatrixColumn(t,1).length(),a=1/Ss.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=a*h,d=a*f,m=o*h,x=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=d+m*c,e[5]=u-x*c,e[9]=-o*l,e[2]=x-u*c,e[6]=m+d*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,d=l*f,m=c*h,x=c*f;e[0]=u+x*o,e[4]=m*o-d,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=d*o-m,e[6]=x+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,d=l*f,m=c*h,x=c*f;e[0]=u-x*o,e[4]=-a*f,e[8]=m+d*o,e[1]=d+m*o,e[5]=a*h,e[9]=x-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,d=a*f,m=o*h,x=o*f;e[0]=l*h,e[4]=m*c-d,e[8]=u*c+x,e[1]=l*f,e[5]=x*c+u,e[9]=d*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,d=a*c,m=o*l,x=o*c;e[0]=l*h,e[4]=x-u*f,e[8]=m*f+d,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*f+m,e[10]=u-x*f}else if(t.order==="XZY"){let u=a*l,d=a*c,m=o*l,x=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+x,e[5]=a*h,e[9]=d*f-m,e[2]=m*f-d,e[6]=o*h,e[10]=x*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(jp,t,t0)}lookAt(t,e,n){let s=this.elements;return un.subVectors(t,e),un.lengthSq()===0&&(un.z=1),un.normalize(),Ci.crossVectors(n,un),Ci.lengthSq()===0&&(Math.abs(n.z)===1?un.x+=1e-4:un.z+=1e-4,un.normalize(),Ci.crossVectors(n,un)),Ci.normalize(),oa.crossVectors(un,Ci),s[0]=Ci.x,s[4]=oa.x,s[8]=un.x,s[1]=Ci.y,s[5]=oa.y,s[9]=un.y,s[2]=Ci.z,s[6]=oa.z,s[10]=un.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],d=n[13],m=n[2],x=n[6],g=n[10],p=n[14],S=n[3],v=n[7],y=n[11],b=n[15],M=s[0],w=s[4],T=s[8],_=s[12],E=s[1],A=s[5],U=s[9],k=s[13],D=s[2],F=s[6],G=s[10],Y=s[14],J=s[3],Q=s[7],N=s[11],H=s[15];return r[0]=a*M+o*E+l*D+c*J,r[4]=a*w+o*A+l*F+c*Q,r[8]=a*T+o*U+l*G+c*N,r[12]=a*_+o*k+l*Y+c*H,r[1]=h*M+f*E+u*D+d*J,r[5]=h*w+f*A+u*F+d*Q,r[9]=h*T+f*U+u*G+d*N,r[13]=h*_+f*k+u*Y+d*H,r[2]=m*M+x*E+g*D+p*J,r[6]=m*w+x*A+g*F+p*Q,r[10]=m*T+x*U+g*G+p*N,r[14]=m*_+x*k+g*Y+p*H,r[3]=S*M+v*E+y*D+b*J,r[7]=S*w+v*A+y*F+b*Q,r[11]=S*T+v*U+y*G+b*N,r[15]=S*_+v*k+y*Y+b*H,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],d=t[14],m=t[3],x=t[7],g=t[11],p=t[15];return m*(+r*l*f-s*c*f-r*o*u+n*c*u+s*o*d-n*l*d)+x*(+e*l*d-e*c*u+r*a*u-s*a*d+s*c*h-r*l*h)+g*(+e*c*f-e*o*d-r*a*f+n*a*d+r*o*h-n*c*h)+p*(-s*o*h-e*l*f+e*o*u+s*a*f-n*a*u+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],d=t[11],m=t[12],x=t[13],g=t[14],p=t[15],S=f*g*c-x*u*c+x*l*d-o*g*d-f*l*p+o*u*p,v=m*u*c-h*g*c-m*l*d+a*g*d+h*l*p-a*u*p,y=h*x*c-m*f*c+m*o*d-a*x*d-h*o*p+a*f*p,b=m*f*l-h*x*l-m*o*u+a*x*u+h*o*g-a*f*g,M=e*S+n*v+s*y+r*b;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/M;return t[0]=S*w,t[1]=(x*u*r-f*g*r-x*s*d+n*g*d+f*s*p-n*u*p)*w,t[2]=(o*g*r-x*l*r+x*s*c-n*g*c-o*s*p+n*l*p)*w,t[3]=(f*l*r-o*u*r-f*s*c+n*u*c+o*s*d-n*l*d)*w,t[4]=v*w,t[5]=(h*g*r-m*u*r+m*s*d-e*g*d-h*s*p+e*u*p)*w,t[6]=(m*l*r-a*g*r-m*s*c+e*g*c+a*s*p-e*l*p)*w,t[7]=(a*u*r-h*l*r+h*s*c-e*u*c-a*s*d+e*l*d)*w,t[8]=y*w,t[9]=(m*f*r-h*x*r-m*n*d+e*x*d+h*n*p-e*f*p)*w,t[10]=(a*x*r-m*o*r+m*n*c-e*x*c-a*n*p+e*o*p)*w,t[11]=(h*o*r-a*f*r-h*n*c+e*f*c+a*n*d-e*o*d)*w,t[12]=b*w,t[13]=(h*x*s-m*f*s+m*n*u-e*x*u-h*n*g+e*f*g)*w,t[14]=(m*o*s-a*x*s-m*n*l+e*x*l+a*n*g-e*o*g)*w,t[15]=(a*f*s-h*o*s+h*n*l-e*f*l-a*n*u+e*o*u)*w,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,f=o+o,u=r*c,d=r*h,m=r*f,x=a*h,g=a*f,p=o*f,S=l*c,v=l*h,y=l*f,b=n.x,M=n.y,w=n.z;return s[0]=(1-(x+p))*b,s[1]=(d+y)*b,s[2]=(m-v)*b,s[3]=0,s[4]=(d-y)*M,s[5]=(1-(u+p))*M,s[6]=(g+S)*M,s[7]=0,s[8]=(m+v)*w,s[9]=(g-S)*w,s[10]=(1-(u+x))*w,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Ss.set(s[0],s[1],s[2]).length(),a=Ss.set(s[4],s[5],s[6]).length(),o=Ss.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Un.copy(this);let c=1/r,h=1/a,f=1/o;return Un.elements[0]*=c,Un.elements[1]*=c,Un.elements[2]*=c,Un.elements[4]*=h,Un.elements[5]*=h,Un.elements[6]*=h,Un.elements[8]*=f,Un.elements[9]*=f,Un.elements[10]*=f,e.setFromRotationMatrix(Un),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=fi){let l=this.elements,c=2*r/(e-t),h=2*r/(n-s),f=(e+t)/(e-t),u=(n+s)/(n-s),d,m;if(o===fi)d=-(a+r)/(a-r),m=-2*a*r/(a-r);else if(o===Ba)d=-a/(a-r),m=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=fi){let l=this.elements,c=1/(e-t),h=1/(n-s),f=1/(a-r),u=(e+t)*c,d=(n+s)*h,m,x;if(o===fi)m=(a+r)*f,x=-2*f;else if(o===Ba)m=r*f,x=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=x,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ss=new B,Un=new oe,jp=new B(0,0,0),t0=new B(1,1,1),Ci=new B,oa=new B,un=new B,uf=new oe,df=new Oe,mn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin($e(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-$e(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin($e(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-$e(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin($e(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-$e(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return uf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(uf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return df.setFromEuler(this),this.setFromQuaternion(df,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};mn.DEFAULT_ORDER="XYZ";var Wa=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},e0=0,pf=new B,ws=new Oe,ri=new oe,la=new B,hr=new B,n0=new B,i0=new Oe,mf=new B(1,0,0),gf=new B(0,1,0),xf=new B(0,0,1),s0={type:"added"},r0={type:"removed"},Ae=class i extends ki{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:e0++}),this.uuid=ui(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new B,e=new mn,n=new Oe,s=new B(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new oe},normalMatrix:{value:new te}}),this.matrix=new oe,this.matrixWorld=new oe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Wa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ws.setFromAxisAngle(t,e),this.quaternion.multiply(ws),this}rotateOnWorldAxis(t,e){return ws.setFromAxisAngle(t,e),this.quaternion.premultiply(ws),this}rotateX(t){return this.rotateOnAxis(mf,t)}rotateY(t){return this.rotateOnAxis(gf,t)}rotateZ(t){return this.rotateOnAxis(xf,t)}translateOnAxis(t,e){return pf.copy(t).applyQuaternion(this.quaternion),this.position.add(pf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(mf,t)}translateY(t){return this.translateOnAxis(gf,t)}translateZ(t){return this.translateOnAxis(xf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ri.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?la.copy(t):la.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),hr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ri.lookAt(hr,la,this.up):ri.lookAt(la,hr,this.up),this.quaternion.setFromRotationMatrix(ri),s&&(ri.extractRotation(s.matrixWorld),ws.setFromRotationMatrix(ri),this.quaternion.premultiply(ws.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(s0)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(r0)),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ri.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ri.multiply(t.parent.matrixWorld)),t.applyMatrix4(ri),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hr,t,n0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hr,i0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++){let r=e[n];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++){let o=s[r];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),u=a(t.skeletons),d=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Ae.DEFAULT_UP=new B(0,1,0);Ae.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ae.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Nn=new B,ai=new B,yl=new B,oi=new B,Es=new B,Ts=new B,vf=new B,Ml=new B,bl=new B,Sl=new B,ca=!1,ss=class i{constructor(t=new B,e=new B,n=new B){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Nn.subVectors(t,e),s.cross(Nn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Nn.subVectors(s,e),ai.subVectors(n,e),yl.subVectors(t,e);let a=Nn.dot(Nn),o=Nn.dot(ai),l=Nn.dot(yl),c=ai.dot(ai),h=ai.dot(yl),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-o*h)*u,m=(a*h-o*l)*u;return r.set(1-d-m,m,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,oi)===null?!1:oi.x>=0&&oi.y>=0&&oi.x+oi.y<=1}static getUV(t,e,n,s,r,a,o,l){return ca===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),ca=!0),this.getInterpolation(t,e,n,s,r,a,o,l)}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,oi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,oi.x),l.addScaledVector(a,oi.y),l.addScaledVector(o,oi.z),l)}static isFrontFacing(t,e,n,s){return Nn.subVectors(n,e),ai.subVectors(t,e),Nn.cross(ai).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Nn.subVectors(this.c,this.b),ai.subVectors(this.a,this.b),Nn.cross(ai).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,n,s,r){return ca===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),ca=!0),i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Es.subVectors(s,n),Ts.subVectors(r,n),Ml.subVectors(t,n);let l=Es.dot(Ml),c=Ts.dot(Ml);if(l<=0&&c<=0)return e.copy(n);bl.subVectors(t,s);let h=Es.dot(bl),f=Ts.dot(bl);if(h>=0&&f<=h)return e.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(Es,a);Sl.subVectors(t,r);let d=Es.dot(Sl),m=Ts.dot(Sl);if(m>=0&&d<=m)return e.copy(r);let x=d*c-l*m;if(x<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(n).addScaledVector(Ts,o);let g=h*m-d*f;if(g<=0&&f-h>=0&&d-m>=0)return vf.subVectors(r,s),o=(f-h)/(f-h+(d-m)),e.copy(s).addScaledVector(vf,o);let p=1/(g+x+u);return a=x*p,o=u*p,e.copy(n).addScaledVector(Es,a).addScaledVector(Ts,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Mu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Pi={h:0,s:0,l:0},ha={h:0,s:0,l:0};function wl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var It=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ce){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ge.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ge.workingColorSpace){return this.r=t,this.g=e,this.b=n,ge.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ge.workingColorSpace){if(t=Yp(t,1),e=$e(e,0,1),n=$e(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=wl(a,r,t+1/3),this.g=wl(a,r,t),this.b=wl(a,r,t-1/3)}return ge.toWorkingColorSpace(this,s),this}setStyle(t,e=Ce){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ce){let n=Mu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Vs(t.r),this.g=Vs(t.g),this.b=Vs(t.b),this}copyLinearToSRGB(t){return this.r=ul(t.r),this.g=ul(t.g),this.b=ul(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ce){return ge.fromWorkingColorSpace(Je.copy(this),t),Math.round($e(Je.r*255,0,255))*65536+Math.round($e(Je.g*255,0,255))*256+Math.round($e(Je.b*255,0,255))}getHexString(t=Ce){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ge.workingColorSpace){ge.fromWorkingColorSpace(Je.copy(this),e);let n=Je.r,s=Je.g,r=Je.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ge.workingColorSpace){return ge.fromWorkingColorSpace(Je.copy(this),e),t.r=Je.r,t.g=Je.g,t.b=Je.b,t}getStyle(t=Ce){ge.fromWorkingColorSpace(Je.copy(this),t);let e=Je.r,n=Je.g,s=Je.b;return t!==Ce?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Pi),this.setHSL(Pi.h+t,Pi.s+e,Pi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Pi),t.getHSL(ha);let n=hl(Pi.h,ha.h,e),s=hl(Pi.s,ha.s,e),r=hl(Pi.l,ha.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Je=new It;It.NAMES=Mu;var a0=0,Bn=class extends ki{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:a0++}),this.uuid=ui(),this.name="",this.type="Material",this.blending=Ui,this.side=Fi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Bl,this.blendDst=kl,this.blendEquation=ns,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new It(0,0,0),this.blendAlpha=0,this.depthFunc=Ws,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=rf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=vs,this.stencilZFail=vs,this.stencilZPass=vs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ui&&(n.blending=this.blending),this.side!==Fi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Bl&&(n.blendSrc=this.blendSrc),this.blendDst!==kl&&(n.blendDst=this.blendDst),this.blendEquation!==ns&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ws&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==rf&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==vs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==vs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==vs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ue=class extends Bn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new It(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=xo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Fe=new B,fa=new dt,me=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Wl,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Li,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)fa.fromBufferAttribute(this,e),fa.applyMatrix3(t),this.setXY(e,fa.x,fa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix3(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix4(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyNormalMatrix(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.transformDirection(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=hi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ve(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=hi(e,this.array)),e}setX(t,e){return this.normalized&&(e=ve(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=hi(e,this.array)),e}setY(t,e){return this.normalized&&(e=ve(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=hi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ve(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=hi(e,this.array)),e}setW(t,e){return this.normalized&&(e=ve(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ve(e,this.array),n=ve(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=ve(e,this.array),n=ve(n,this.array),s=ve(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=ve(e,this.array),n=ve(n,this.array),s=ve(s,this.array),r=ve(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Wl&&(t.usage=this.usage),t}};var Xa=class extends me{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var qa=class extends me{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var At=class extends me{constructor(t,e,n){super(new Float32Array(t),e,n)}};var o0=0,bn=new oe,El=new Ae,As=new B,dn=new pi,fr=new pi,qe=new B,$t=class i extends ki{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:o0++}),this.uuid=ui(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(yu(t)?qa:Xa)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new te().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return bn.makeRotationFromQuaternion(t),this.applyMatrix4(bn),this}rotateX(t){return bn.makeRotationX(t),this.applyMatrix4(bn),this}rotateY(t){return bn.makeRotationY(t),this.applyMatrix4(bn),this}rotateZ(t){return bn.makeRotationZ(t),this.applyMatrix4(bn),this}translate(t,e,n){return bn.makeTranslation(t,e,n),this.applyMatrix4(bn),this}scale(t,e,n){return bn.makeScale(t,e,n),this.applyMatrix4(bn),this}lookAt(t){return El.lookAt(t),El.updateMatrix(),this.applyMatrix4(El.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(As).negate(),this.translate(As.x,As.y,As.z),this}setFromPoints(t){let e=[];for(let n=0,s=t.length;n<s;n++){let r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new At(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new pi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];dn.setFromBufferAttribute(r),this.morphTargetsRelative?(qe.addVectors(this.boundingBox.min,dn.min),this.boundingBox.expandByPoint(qe),qe.addVectors(this.boundingBox.max,dn.max),this.boundingBox.expandByPoint(qe)):(this.boundingBox.expandByPoint(dn.min),this.boundingBox.expandByPoint(dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new mi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new B,1/0);return}if(t){let n=this.boundingSphere.center;if(dn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];fr.setFromBufferAttribute(o),this.morphTargetsRelative?(qe.addVectors(dn.min,fr.min),dn.expandByPoint(qe),qe.addVectors(dn.max,fr.max),dn.expandByPoint(qe)):(dn.expandByPoint(fr.min),dn.expandByPoint(fr.max))}dn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)qe.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(qe));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)qe.fromBufferAttribute(o,c),l&&(As.fromBufferAttribute(t,c),qe.add(As)),s=Math.max(s,n.distanceToSquared(qe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.array,s=e.position.array,r=e.normal.array,a=e.uv.array,o=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new me(new Float32Array(4*o),4));let l=this.getAttribute("tangent").array,c=[],h=[];for(let E=0;E<o;E++)c[E]=new B,h[E]=new B;let f=new B,u=new B,d=new B,m=new dt,x=new dt,g=new dt,p=new B,S=new B;function v(E,A,U){f.fromArray(s,E*3),u.fromArray(s,A*3),d.fromArray(s,U*3),m.fromArray(a,E*2),x.fromArray(a,A*2),g.fromArray(a,U*2),u.sub(f),d.sub(f),x.sub(m),g.sub(m);let k=1/(x.x*g.y-g.x*x.y);isFinite(k)&&(p.copy(u).multiplyScalar(g.y).addScaledVector(d,-x.y).multiplyScalar(k),S.copy(d).multiplyScalar(x.x).addScaledVector(u,-g.x).multiplyScalar(k),c[E].add(p),c[A].add(p),c[U].add(p),h[E].add(S),h[A].add(S),h[U].add(S))}let y=this.groups;y.length===0&&(y=[{start:0,count:n.length}]);for(let E=0,A=y.length;E<A;++E){let U=y[E],k=U.start,D=U.count;for(let F=k,G=k+D;F<G;F+=3)v(n[F+0],n[F+1],n[F+2])}let b=new B,M=new B,w=new B,T=new B;function _(E){w.fromArray(r,E*3),T.copy(w);let A=c[E];b.copy(A),b.sub(w.multiplyScalar(w.dot(A))).normalize(),M.crossVectors(T,A);let k=M.dot(h[E])<0?-1:1;l[E*4]=b.x,l[E*4+1]=b.y,l[E*4+2]=b.z,l[E*4+3]=k}for(let E=0,A=y.length;E<A;++E){let U=y[E],k=U.start,D=U.count;for(let F=k,G=k+D;F<G;F+=3)_(n[F+0]),_(n[F+1]),_(n[F+2])}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new me(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new B,r=new B,a=new B,o=new B,l=new B,c=new B,h=new B,f=new B;if(t)for(let u=0,d=t.count;u<d;u+=3){let m=t.getX(u+0),x=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,g),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)qe.fromBufferAttribute(t,e),qe.normalize(),t.setXYZ(e,qe.x,qe.y,qe.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h),d=0,m=0;for(let x=0,g=l.length;x<g;x++){o.isInterleavedBufferAttribute?d=l[x]*o.data.stride+o.offset:d=l[x]*h;for(let p=0;p<h;p++)u[m++]=c[d++]}return new me(u,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=t(u,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},_f=new oe,ji=new Sr,ua=new mi,yf=new B,Rs=new B,Cs=new B,Ps=new B,Tl=new B,da=new B,pa=new dt,ma=new dt,ga=new dt,Mf=new B,bf=new B,Sf=new B,xa=new B,va=new B,ee=class extends Ae{constructor(t=new $t,e=new Ue){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){da.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],f=r[l];h!==0&&(Tl.fromBufferAttribute(f,t),a?da.addScaledVector(Tl,h):da.addScaledVector(Tl.sub(e),h))}e.add(da)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ua.copy(n.boundingSphere),ua.applyMatrix4(r),ji.copy(t.ray).recast(t.near),!(ua.containsPoint(ji.origin)===!1&&(ji.intersectSphere(ua,yf)===null||ji.origin.distanceToSquared(yf)>(t.far-t.near)**2))&&(_f.copy(r).invert(),ji.copy(t.ray).applyMatrix4(_f),!(n.boundingBox!==null&&ji.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ji)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,x=u.length;m<x;m++){let g=u[m],p=a[g.materialIndex],S=Math.max(g.start,d.start),v=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let y=S,b=v;y<b;y+=3){let M=o.getX(y),w=o.getX(y+1),T=o.getX(y+2);s=_a(this,p,t,n,c,h,f,M,w,T),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let S=o.getX(g),v=o.getX(g+1),y=o.getX(g+2);s=_a(this,a,t,n,c,h,f,S,v,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,x=u.length;m<x;m++){let g=u[m],p=a[g.materialIndex],S=Math.max(g.start,d.start),v=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let y=S,b=v;y<b;y+=3){let M=y,w=y+1,T=y+2;s=_a(this,p,t,n,c,h,f,M,w,T),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let S=g,v=g+1,y=g+2;s=_a(this,a,t,n,c,h,f,S,v,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function l0(i,t,e,n,s,r,a,o){let l;if(t.side===je?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Fi,o),l===null)return null;va.copy(o),va.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(va);return c<e.near||c>e.far?null:{distance:c,point:va.clone(),object:i}}function _a(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,Rs),i.getVertexPosition(l,Cs),i.getVertexPosition(c,Ps);let h=l0(i,t,e,n,Rs,Cs,Ps,xa);if(h){s&&(pa.fromBufferAttribute(s,o),ma.fromBufferAttribute(s,l),ga.fromBufferAttribute(s,c),h.uv=ss.getInterpolation(xa,Rs,Cs,Ps,pa,ma,ga,new dt)),r&&(pa.fromBufferAttribute(r,o),ma.fromBufferAttribute(r,l),ga.fromBufferAttribute(r,c),h.uv1=ss.getInterpolation(xa,Rs,Cs,Ps,pa,ma,ga,new dt),h.uv2=h.uv1),a&&(Mf.fromBufferAttribute(a,o),bf.fromBufferAttribute(a,l),Sf.fromBufferAttribute(a,c),h.normal=ss.getInterpolation(xa,Rs,Cs,Ps,Mf,bf,Sf,new B),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new B,materialIndex:0};ss.getNormal(Rs,Cs,Ps,f.normal),h.face=f}return h}var kn=class i extends $t{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],u=0,d=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,s,a,2),m("x","z","y",1,-1,t,n,-e,s,a,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new At(c,3)),this.setAttribute("normal",new At(h,3)),this.setAttribute("uv",new At(f,2));function m(x,g,p,S,v,y,b,M,w,T,_){let E=y/w,A=b/T,U=y/2,k=b/2,D=M/2,F=w+1,G=T+1,Y=0,J=0,Q=new B;for(let N=0;N<G;N++){let H=N*A-k;for(let L=0;L<F;L++){let I=L*E-U;Q[x]=I*S,Q[g]=H*v,Q[p]=D,c.push(Q.x,Q.y,Q.z),Q[x]=0,Q[g]=0,Q[p]=M>0?1:-1,h.push(Q.x,Q.y,Q.z),f.push(L/w),f.push(1-N/T),Y+=1}}for(let N=0;N<T;N++)for(let H=0;H<w;H++){let L=u+H+F*N,I=u+H+F*(N+1),P=u+(H+1)+F*(N+1),V=u+(H+1)+F*N;l.push(L,I,V),l.push(I,P,V),J+=6}o.addGroup(d,J,_),d+=J,u+=Y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function $s(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function en(i){let t={};for(let e=0;e<i.length;e++){let n=$s(i[e]);for(let s in n)t[s]=n[s]}return t}function c0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function bu(i){return i.getRenderTarget()===null?i.outputColorSpace:ge.workingColorSpace}var Fc={clone:$s,merge:en},h0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,f0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,_e=class extends Bn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=h0,this.fragmentShader=f0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=$s(t.uniforms),this.uniformsGroups=c0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Ya=class extends Ae{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new oe,this.projectionMatrix=new oe,this.projectionMatrixInverse=new oe,this.coordinateSystem=fi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ke=class extends Ya{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ql*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(cl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ql*2*Math.atan(Math.tan(cl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(cl*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Is=-90,Ls=1,Ql=class extends Ae{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ke(Is,Ls,t,e);s.layers=this.layers,this.add(s);let r=new Ke(Is,Ls,t,e);r.layers=this.layers,this.add(r);let a=new Ke(Is,Ls,t,e);a.layers=this.layers,this.add(a);let o=new Ke(Is,Ls,t,e);o.layers=this.layers,this.add(o);let l=new Ke(Is,Ls,t,e);l.layers=this.layers,this.add(l);let c=new Ke(Is,Ls,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===fi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ba)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},$a=class extends En{constructor(t,e,n,s,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Xs,super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Jl=class extends pn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];e.encoding!==void 0&&(xr("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),e.colorSpace=e.encoding===os?Ce:wn),this.texture=new $a(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Sn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new kn(5,5,5),r=new _e({name:"CubemapFromEquirect",uniforms:$s(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:je,blending:Di});r.uniforms.tEquirect.value=e;let a=new ee(s,r),o=e.minFilter;return e.minFilter===br&&(e.minFilter=Sn),new Ql(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Al=new B,u0=new B,d0=new te,ci=class{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Al.subVectors(n,e).cross(u0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Al),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||d0.getNormalMatrix(t),s=this.coplanarPoint(Al).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ts=new mi,ya=new B,wr=class{constructor(t=new ci,e=new ci,n=new ci,s=new ci,r=new ci,a=new ci){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=fi){let n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],f=s[6],u=s[7],d=s[8],m=s[9],x=s[10],g=s[11],p=s[12],S=s[13],v=s[14],y=s[15];if(n[0].setComponents(l-r,u-c,g-d,y-p).normalize(),n[1].setComponents(l+r,u+c,g+d,y+p).normalize(),n[2].setComponents(l+a,u+h,g+m,y+S).normalize(),n[3].setComponents(l-a,u-h,g-m,y-S).normalize(),n[4].setComponents(l-o,u-f,g-x,y-v).normalize(),e===fi)n[5].setComponents(l+o,u+f,g+x,y+v).normalize();else if(e===Ba)n[5].setComponents(o,f,x,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ts.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ts.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ts)}intersectsSprite(t){return ts.center.set(0,0,0),ts.radius=.7071067811865476,ts.applyMatrix4(t.matrixWorld),this.intersectsSphere(ts)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ya.x=s.normal.x>0?t.max.x:t.min.x,ya.y=s.normal.y>0?t.max.y:t.min.y,ya.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ya)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Su(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function p0(i,t){let e=t.isWebGL2,n=new WeakMap;function s(c,h){let f=c.array,u=c.usage,d=f.byteLength,m=i.createBuffer();i.bindBuffer(h,m),i.bufferData(h,f,u),c.onUploadCallback();let x;if(f instanceof Float32Array)x=i.FLOAT;else if(f instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(e)x=i.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else x=i.UNSIGNED_SHORT;else if(f instanceof Int16Array)x=i.SHORT;else if(f instanceof Uint32Array)x=i.UNSIGNED_INT;else if(f instanceof Int32Array)x=i.INT;else if(f instanceof Int8Array)x=i.BYTE;else if(f instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:m,type:x,bytesPerElement:f.BYTES_PER_ELEMENT,version:c.version,size:d}}function r(c,h,f){let u=h.array,d=h._updateRange,m=h.updateRanges;if(i.bindBuffer(f,c),d.count===-1&&m.length===0&&i.bufferSubData(f,0,u),m.length!==0){for(let x=0,g=m.length;x<g;x++){let p=m[x];e?i.bufferSubData(f,p.start*u.BYTES_PER_ELEMENT,u,p.start,p.count):i.bufferSubData(f,p.start*u.BYTES_PER_ELEMENT,u.subarray(p.start,p.start+p.count))}h.clearUpdateRanges()}d.count!==-1&&(e?i.bufferSubData(f,d.offset*u.BYTES_PER_ELEMENT,u,d.offset,d.count):i.bufferSubData(f,d.offset*u.BYTES_PER_ELEMENT,u.subarray(d.offset,d.offset+d.count)),d.count=-1),h.onUploadCallback()}function a(c){return c.isInterleavedBufferAttribute&&(c=c.data),n.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=n.get(c);h&&(i.deleteBuffer(h.buffer),n.delete(c))}function l(c,h){if(c.isGLBufferAttribute){let u=n.get(c);(!u||u.version<c.version)&&n.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let f=n.get(c);if(f===void 0)n.set(c,s(c,h));else if(f.version<c.version){if(f.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(f.buffer,c,h),f.version=c.version}}return{get:a,remove:o,update:l}}var on=class i extends $t{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,f=t/o,u=e/l,d=[],m=[],x=[],g=[];for(let p=0;p<h;p++){let S=p*u-a;for(let v=0;v<c;v++){let y=v*f-r;m.push(y,-S,0),x.push(0,0,1),g.push(v/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let S=0;S<o;S++){let v=S+c*p,y=S+c*(p+1),b=S+1+c*(p+1),M=S+1+c*p;d.push(v,y,M),d.push(y,b,M)}this.setIndex(d),this.setAttribute("position",new At(m,3)),this.setAttribute("normal",new At(x,3)),this.setAttribute("uv",new At(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},m0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,g0=`#ifdef USE_ALPHAHASH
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
#endif`,x0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,v0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_0=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,y0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,M0=`#ifdef USE_AOMAP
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
#endif`,b0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,S0=`#ifdef USE_BATCHING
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
#endif`,w0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,E0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,T0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,A0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,R0=`#ifdef USE_IRIDESCENCE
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
#endif`,C0=`#ifdef USE_BUMPMAP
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
#endif`,P0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,I0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,L0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,D0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,U0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,N0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,O0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,F0=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,z0=`#define PI 3.141592653589793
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
} // validated`,B0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,k0=`vec3 transformedNormal = objectNormal;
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
#endif`,H0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,V0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,G0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,W0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,X0="gl_FragColor = linearToOutputTexel( gl_FragColor );",q0=`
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
}`,Y0=`#ifdef USE_ENVMAP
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
#endif`,$0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Z0=`#ifdef USE_ENVMAP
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
#endif`,Q0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,J0=`#ifdef USE_ENVMAP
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
#endif`,K0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,j0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,tm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,em=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,nm=`#ifdef USE_GRADIENTMAP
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
}`,im=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,sm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,rm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,am=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,om=`uniform bool receiveShadow;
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
#endif`,lm=`#ifdef USE_ENVMAP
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
#endif`,cm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,hm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,fm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,um=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,dm=`PhysicalMaterial material;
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
#endif`,pm=`struct PhysicalMaterial {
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
}`,mm=`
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
#endif`,gm=`#if defined( RE_IndirectDiffuse )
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
#endif`,xm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,vm=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,_m=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ym=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,Mm=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,bm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Sm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,wm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Em=`#if defined( USE_POINTS_UV )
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
#endif`,Tm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Am=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Rm=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Cm=`#ifdef USE_MORPHNORMALS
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
#endif`,Pm=`#ifdef USE_MORPHTARGETS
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
#endif`,Im=`#ifdef USE_MORPHTARGETS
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
#endif`,Lm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Dm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Um=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Nm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Om=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Fm=`#ifdef USE_NORMALMAP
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
#endif`,zm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Bm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,km=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Hm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Vm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Gm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Wm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Xm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,qm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ym=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,$m=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Zm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Qm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Jm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Km=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,jm=`float getShadowMask() {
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
}`,tg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,eg=`#ifdef USE_SKINNING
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
#endif`,ng=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ig=`#ifdef USE_SKINNING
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
#endif`,sg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,rg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ag=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,og=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,lg=`#ifdef USE_TRANSMISSION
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
#endif`,cg=`#ifdef USE_TRANSMISSION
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
#endif`,hg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ug=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,pg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,mg=`uniform sampler2D t2D;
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
}`,gg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,vg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_g=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yg=`#include <common>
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
}`,Mg=`#if DEPTH_PACKING == 3200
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
}`,bg=`#define DISTANCE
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
}`,Sg=`#define DISTANCE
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
}`,wg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Eg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tg=`uniform float scale;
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
}`,Ag=`uniform vec3 diffuse;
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
}`,Rg=`#include <common>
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
}`,Cg=`uniform vec3 diffuse;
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
}`,Pg=`#define LAMBERT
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
}`,Ig=`#define LAMBERT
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
}`,Lg=`#define MATCAP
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
}`,Dg=`#define MATCAP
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
}`,Ug=`#define NORMAL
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
}`,Ng=`#define NORMAL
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
}`,Og=`#define PHONG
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
}`,Fg=`#define PHONG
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
}`,zg=`#define STANDARD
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
}`,Bg=`#define STANDARD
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
}`,kg=`#define TOON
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
}`,Hg=`#define TOON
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
}`,Vg=`uniform float size;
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
}`,Gg=`uniform vec3 diffuse;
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
}`,Wg=`#include <common>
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
}`,Xg=`uniform vec3 color;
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
}`,qg=`uniform float rotation;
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
}`,Yg=`uniform vec3 diffuse;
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
}`,qt={alphahash_fragment:m0,alphahash_pars_fragment:g0,alphamap_fragment:x0,alphamap_pars_fragment:v0,alphatest_fragment:_0,alphatest_pars_fragment:y0,aomap_fragment:M0,aomap_pars_fragment:b0,batching_pars_vertex:S0,batching_vertex:w0,begin_vertex:E0,beginnormal_vertex:T0,bsdfs:A0,iridescence_fragment:R0,bumpmap_pars_fragment:C0,clipping_planes_fragment:P0,clipping_planes_pars_fragment:I0,clipping_planes_pars_vertex:L0,clipping_planes_vertex:D0,color_fragment:U0,color_pars_fragment:N0,color_pars_vertex:O0,color_vertex:F0,common:z0,cube_uv_reflection_fragment:B0,defaultnormal_vertex:k0,displacementmap_pars_vertex:H0,displacementmap_vertex:V0,emissivemap_fragment:G0,emissivemap_pars_fragment:W0,colorspace_fragment:X0,colorspace_pars_fragment:q0,envmap_fragment:Y0,envmap_common_pars_fragment:$0,envmap_pars_fragment:Z0,envmap_pars_vertex:Q0,envmap_physical_pars_fragment:lm,envmap_vertex:J0,fog_vertex:K0,fog_pars_vertex:j0,fog_fragment:tm,fog_pars_fragment:em,gradientmap_pars_fragment:nm,lightmap_fragment:im,lightmap_pars_fragment:sm,lights_lambert_fragment:rm,lights_lambert_pars_fragment:am,lights_pars_begin:om,lights_toon_fragment:cm,lights_toon_pars_fragment:hm,lights_phong_fragment:fm,lights_phong_pars_fragment:um,lights_physical_fragment:dm,lights_physical_pars_fragment:pm,lights_fragment_begin:mm,lights_fragment_maps:gm,lights_fragment_end:xm,logdepthbuf_fragment:vm,logdepthbuf_pars_fragment:_m,logdepthbuf_pars_vertex:ym,logdepthbuf_vertex:Mm,map_fragment:bm,map_pars_fragment:Sm,map_particle_fragment:wm,map_particle_pars_fragment:Em,metalnessmap_fragment:Tm,metalnessmap_pars_fragment:Am,morphcolor_vertex:Rm,morphnormal_vertex:Cm,morphtarget_pars_vertex:Pm,morphtarget_vertex:Im,normal_fragment_begin:Lm,normal_fragment_maps:Dm,normal_pars_fragment:Um,normal_pars_vertex:Nm,normal_vertex:Om,normalmap_pars_fragment:Fm,clearcoat_normal_fragment_begin:zm,clearcoat_normal_fragment_maps:Bm,clearcoat_pars_fragment:km,iridescence_pars_fragment:Hm,opaque_fragment:Vm,packing:Gm,premultiplied_alpha_fragment:Wm,project_vertex:Xm,dithering_fragment:qm,dithering_pars_fragment:Ym,roughnessmap_fragment:$m,roughnessmap_pars_fragment:Zm,shadowmap_pars_fragment:Qm,shadowmap_pars_vertex:Jm,shadowmap_vertex:Km,shadowmask_pars_fragment:jm,skinbase_vertex:tg,skinning_pars_vertex:eg,skinning_vertex:ng,skinnormal_vertex:ig,specularmap_fragment:sg,specularmap_pars_fragment:rg,tonemapping_fragment:ag,tonemapping_pars_fragment:og,transmission_fragment:lg,transmission_pars_fragment:cg,uv_pars_fragment:hg,uv_pars_vertex:fg,uv_vertex:ug,worldpos_vertex:dg,background_vert:pg,background_frag:mg,backgroundCube_vert:gg,backgroundCube_frag:xg,cube_vert:vg,cube_frag:_g,depth_vert:yg,depth_frag:Mg,distanceRGBA_vert:bg,distanceRGBA_frag:Sg,equirect_vert:wg,equirect_frag:Eg,linedashed_vert:Tg,linedashed_frag:Ag,meshbasic_vert:Rg,meshbasic_frag:Cg,meshlambert_vert:Pg,meshlambert_frag:Ig,meshmatcap_vert:Lg,meshmatcap_frag:Dg,meshnormal_vert:Ug,meshnormal_frag:Ng,meshphong_vert:Og,meshphong_frag:Fg,meshphysical_vert:zg,meshphysical_frag:Bg,meshtoon_vert:kg,meshtoon_frag:Hg,points_vert:Vg,points_frag:Gg,shadow_vert:Wg,shadow_frag:Xg,sprite_vert:qg,sprite_frag:Yg},Mt={common:{diffuse:{value:new It(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new te}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new te}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new te}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new te},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new te},normalScale:{value:new dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new te},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new te}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new te}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new te}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new It(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new It(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0},uvTransform:{value:new te}},sprite:{diffuse:{value:new It(16777215)},opacity:{value:1},center:{value:new dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}}},Xn={basic:{uniforms:en([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.fog]),vertexShader:qt.meshbasic_vert,fragmentShader:qt.meshbasic_frag},lambert:{uniforms:en([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new It(0)}}]),vertexShader:qt.meshlambert_vert,fragmentShader:qt.meshlambert_frag},phong:{uniforms:en([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new It(0)},specular:{value:new It(1118481)},shininess:{value:30}}]),vertexShader:qt.meshphong_vert,fragmentShader:qt.meshphong_frag},standard:{uniforms:en([Mt.common,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.roughnessmap,Mt.metalnessmap,Mt.fog,Mt.lights,{emissive:{value:new It(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag},toon:{uniforms:en([Mt.common,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.gradientmap,Mt.fog,Mt.lights,{emissive:{value:new It(0)}}]),vertexShader:qt.meshtoon_vert,fragmentShader:qt.meshtoon_frag},matcap:{uniforms:en([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,{matcap:{value:null}}]),vertexShader:qt.meshmatcap_vert,fragmentShader:qt.meshmatcap_frag},points:{uniforms:en([Mt.points,Mt.fog]),vertexShader:qt.points_vert,fragmentShader:qt.points_frag},dashed:{uniforms:en([Mt.common,Mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qt.linedashed_vert,fragmentShader:qt.linedashed_frag},depth:{uniforms:en([Mt.common,Mt.displacementmap]),vertexShader:qt.depth_vert,fragmentShader:qt.depth_frag},normal:{uniforms:en([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,{opacity:{value:1}}]),vertexShader:qt.meshnormal_vert,fragmentShader:qt.meshnormal_frag},sprite:{uniforms:en([Mt.sprite,Mt.fog]),vertexShader:qt.sprite_vert,fragmentShader:qt.sprite_frag},background:{uniforms:{uvTransform:{value:new te},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qt.background_vert,fragmentShader:qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:qt.backgroundCube_vert,fragmentShader:qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qt.cube_vert,fragmentShader:qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qt.equirect_vert,fragmentShader:qt.equirect_frag},distanceRGBA:{uniforms:en([Mt.common,Mt.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qt.distanceRGBA_vert,fragmentShader:qt.distanceRGBA_frag},shadow:{uniforms:en([Mt.lights,Mt.fog,{color:{value:new It(0)},opacity:{value:1}}]),vertexShader:qt.shadow_vert,fragmentShader:qt.shadow_frag}};Xn.physical={uniforms:en([Xn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new te},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new te},clearcoatNormalScale:{value:new dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new te},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new te},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new te},sheen:{value:0},sheenColor:{value:new It(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new te},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new te},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new te},transmissionSamplerSize:{value:new dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new te},attenuationDistance:{value:0},attenuationColor:{value:new It(0)},specularColor:{value:new It(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new te},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new te},anisotropyVector:{value:new dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new te}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag};var Ma={r:0,b:0,g:0};function $g(i,t,e,n,s,r,a){let o=new It(0),l=r===!0?0:1,c,h,f=null,u=0,d=null;function m(g,p){let S=!1,v=p.isScene===!0?p.background:null;v&&v.isTexture&&(v=(p.backgroundBlurriness>0?e:t).get(v)),v===null?x(o,l):v&&v.isColor&&(x(v,1),S=!0);let y=i.xr.getEnvironmentBlendMode();y==="additive"?n.buffers.color.setClear(0,0,0,1,a):y==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||S)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),v&&(v.isCubeTexture||v.mapping===vo)?(h===void 0&&(h=new ee(new kn(1,1,1),new _e({name:"BackgroundCubeMaterial",uniforms:$s(Xn.backgroundCube.uniforms),vertexShader:Xn.backgroundCube.vertexShader,fragmentShader:Xn.backgroundCube.fragmentShader,side:je,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(b,M,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=p.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,h.material.toneMapped=ge.getTransfer(v.colorSpace)!==Me,(f!==v||u!==v.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,f=v,u=v.version,d=i.toneMapping),h.layers.enableAll(),g.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new ee(new on(2,2),new _e({name:"BackgroundMaterial",uniforms:$s(Xn.background.uniforms),vertexShader:Xn.background.vertexShader,fragmentShader:Xn.background.fragmentShader,side:Fi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,c.material.toneMapped=ge.getTransfer(v.colorSpace)!==Me,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(f!==v||u!==v.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,f=v,u=v.version,d=i.toneMapping),c.layers.enableAll(),g.unshift(c,c.geometry,c.material,0,0,null))}function x(g,p){g.getRGB(Ma,bu(i)),n.buffers.color.setClear(Ma.r,Ma.g,Ma.b,p,a)}return{getClearColor:function(){return o},setClearColor:function(g,p=1){o.set(g),l=p,x(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(g){l=g,x(o,l)},render:m}}function Zg(i,t,e,n){let s=i.getParameter(i.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:t.get("OES_vertex_array_object"),a=n.isWebGL2||r!==null,o={},l=g(null),c=l,h=!1;function f(D,F,G,Y,J){let Q=!1;if(a){let N=x(Y,G,F);c!==N&&(c=N,d(c.object)),Q=p(D,Y,G,J),Q&&S(D,Y,G,J)}else{let N=F.wireframe===!0;(c.geometry!==Y.id||c.program!==G.id||c.wireframe!==N)&&(c.geometry=Y.id,c.program=G.id,c.wireframe=N,Q=!0)}J!==null&&e.update(J,i.ELEMENT_ARRAY_BUFFER),(Q||h)&&(h=!1,T(D,F,G,Y),J!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(J).buffer))}function u(){return n.isWebGL2?i.createVertexArray():r.createVertexArrayOES()}function d(D){return n.isWebGL2?i.bindVertexArray(D):r.bindVertexArrayOES(D)}function m(D){return n.isWebGL2?i.deleteVertexArray(D):r.deleteVertexArrayOES(D)}function x(D,F,G){let Y=G.wireframe===!0,J=o[D.id];J===void 0&&(J={},o[D.id]=J);let Q=J[F.id];Q===void 0&&(Q={},J[F.id]=Q);let N=Q[Y];return N===void 0&&(N=g(u()),Q[Y]=N),N}function g(D){let F=[],G=[],Y=[];for(let J=0;J<s;J++)F[J]=0,G[J]=0,Y[J]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:G,attributeDivisors:Y,object:D,attributes:{},index:null}}function p(D,F,G,Y){let J=c.attributes,Q=F.attributes,N=0,H=G.getAttributes();for(let L in H)if(H[L].location>=0){let P=J[L],V=Q[L];if(V===void 0&&(L==="instanceMatrix"&&D.instanceMatrix&&(V=D.instanceMatrix),L==="instanceColor"&&D.instanceColor&&(V=D.instanceColor)),P===void 0||P.attribute!==V||V&&P.data!==V.data)return!0;N++}return c.attributesNum!==N||c.index!==Y}function S(D,F,G,Y){let J={},Q=F.attributes,N=0,H=G.getAttributes();for(let L in H)if(H[L].location>=0){let P=Q[L];P===void 0&&(L==="instanceMatrix"&&D.instanceMatrix&&(P=D.instanceMatrix),L==="instanceColor"&&D.instanceColor&&(P=D.instanceColor));let V={};V.attribute=P,P&&P.data&&(V.data=P.data),J[L]=V,N++}c.attributes=J,c.attributesNum=N,c.index=Y}function v(){let D=c.newAttributes;for(let F=0,G=D.length;F<G;F++)D[F]=0}function y(D){b(D,0)}function b(D,F){let G=c.newAttributes,Y=c.enabledAttributes,J=c.attributeDivisors;G[D]=1,Y[D]===0&&(i.enableVertexAttribArray(D),Y[D]=1),J[D]!==F&&((n.isWebGL2?i:t.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](D,F),J[D]=F)}function M(){let D=c.newAttributes,F=c.enabledAttributes;for(let G=0,Y=F.length;G<Y;G++)F[G]!==D[G]&&(i.disableVertexAttribArray(G),F[G]=0)}function w(D,F,G,Y,J,Q,N){N===!0?i.vertexAttribIPointer(D,F,G,J,Q):i.vertexAttribPointer(D,F,G,Y,J,Q)}function T(D,F,G,Y){if(n.isWebGL2===!1&&(D.isInstancedMesh||Y.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;v();let J=Y.attributes,Q=G.getAttributes(),N=F.defaultAttributeValues;for(let H in Q){let L=Q[H];if(L.location>=0){let I=J[H];if(I===void 0&&(H==="instanceMatrix"&&D.instanceMatrix&&(I=D.instanceMatrix),H==="instanceColor"&&D.instanceColor&&(I=D.instanceColor)),I!==void 0){let P=I.normalized,V=I.itemSize,X=e.get(I);if(X===void 0)continue;let $=X.buffer,Z=X.type,ct=X.bytesPerElement,ht=n.isWebGL2===!0&&(Z===i.INT||Z===i.UNSIGNED_INT||I.gpuType===hu);if(I.isInterleavedBufferAttribute){let Tt=I.data,z=Tt.stride,rt=I.offset;if(Tt.isInstancedInterleavedBuffer){for(let j=0;j<L.locationSize;j++)b(L.location+j,Tt.meshPerAttribute);D.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=Tt.meshPerAttribute*Tt.count)}else for(let j=0;j<L.locationSize;j++)y(L.location+j);i.bindBuffer(i.ARRAY_BUFFER,$);for(let j=0;j<L.locationSize;j++)w(L.location+j,V/L.locationSize,Z,P,z*ct,(rt+V/L.locationSize*j)*ct,ht)}else{if(I.isInstancedBufferAttribute){for(let Tt=0;Tt<L.locationSize;Tt++)b(L.location+Tt,I.meshPerAttribute);D.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=I.meshPerAttribute*I.count)}else for(let Tt=0;Tt<L.locationSize;Tt++)y(L.location+Tt);i.bindBuffer(i.ARRAY_BUFFER,$);for(let Tt=0;Tt<L.locationSize;Tt++)w(L.location+Tt,V/L.locationSize,Z,P,V*ct,V/L.locationSize*Tt*ct,ht)}}else if(N!==void 0){let P=N[H];if(P!==void 0)switch(P.length){case 2:i.vertexAttrib2fv(L.location,P);break;case 3:i.vertexAttrib3fv(L.location,P);break;case 4:i.vertexAttrib4fv(L.location,P);break;default:i.vertexAttrib1fv(L.location,P)}}}}M()}function _(){U();for(let D in o){let F=o[D];for(let G in F){let Y=F[G];for(let J in Y)m(Y[J].object),delete Y[J];delete F[G]}delete o[D]}}function E(D){if(o[D.id]===void 0)return;let F=o[D.id];for(let G in F){let Y=F[G];for(let J in Y)m(Y[J].object),delete Y[J];delete F[G]}delete o[D.id]}function A(D){for(let F in o){let G=o[F];if(G[D.id]===void 0)continue;let Y=G[D.id];for(let J in Y)m(Y[J].object),delete Y[J];delete G[D.id]}}function U(){k(),h=!0,c!==l&&(c=l,d(c.object))}function k(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:f,reset:U,resetDefaultState:k,dispose:_,releaseStatesOfGeometry:E,releaseStatesOfProgram:A,initAttributes:v,enableAttribute:y,disableUnusedAttributes:M}}function Qg(i,t,e,n){let s=n.isWebGL2,r;function a(h){r=h}function o(h,f){i.drawArrays(r,h,f),e.update(f,r,1)}function l(h,f,u){if(u===0)return;let d,m;if(s)d=i,m="drawArraysInstanced";else if(d=t.get("ANGLE_instanced_arrays"),m="drawArraysInstancedANGLE",d===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}d[m](r,h,f,u),e.update(f,r,u)}function c(h,f,u){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<u;m++)this.render(h[m],f[m]);else{d.multiDrawArraysWEBGL(r,h,0,f,0,u);let m=0;for(let x=0;x<u;x++)m+=f[x];e.update(m,r,1)}}this.setMode=a,this.render=o,this.renderInstances=l,this.renderMultiDraw=c}function Jg(i,t,e){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let w=t.get("EXT_texture_filter_anisotropic");n=i.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(w){if(w==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=typeof WebGL2RenderingContext!="undefined"&&i.constructor.name==="WebGL2RenderingContext",o=e.precision!==void 0?e.precision:"highp",l=r(o);l!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",l,"instead."),o=l);let c=a||t.has("WEBGL_draw_buffers"),h=e.logarithmicDepthBuffer===!0,f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),u=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),g=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),p=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),v=u>0,y=a||t.has("OES_texture_float"),b=v&&y,M=a?i.getParameter(i.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:c,getMaxAnisotropy:s,getMaxPrecision:r,precision:o,logarithmicDepthBuffer:h,maxTextures:f,maxVertexTextures:u,maxTextureSize:d,maxCubemapSize:m,maxAttributes:x,maxVertexUniforms:g,maxVaryings:p,maxFragmentUniforms:S,vertexTextures:v,floatFragmentTextures:y,floatVertexTextures:b,maxSamples:M}}function Kg(i){let t=this,e=null,n=0,s=!1,r=!1,a=new ci,o=new te,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){let m=f.clippingPlanes,x=f.clipIntersection,g=f.clipShadows,p=i.get(f);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{let S=r?0:n,v=S*4,y=p.clippingState||null;l.value=y,y=h(m,u,v,d);for(let b=0;b!==v;++b)y[b]=e[b];p.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,d,m){let x=f!==null?f.length:0,g=null;if(x!==0){if(g=l.value,m!==!0||g===null){let p=d+x*4,S=u.matrixWorldInverse;o.getNormalMatrix(S),(g===null||g.length<p)&&(g=new Float32Array(p));for(let v=0,y=d;v!==x;++v,y+=4)a.copy(f[v]).applyMatrix4(S,o),a.normal.toArray(g,y),g[y+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function jg(i){let t=new WeakMap;function e(a,o){return o===Hl?a.mapping=Xs:o===Vl&&(a.mapping=qs),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Hl||o===Vl)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Jl(l.height/2);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Zs=class extends Ya{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Bs=4,wf=[.125,.215,.35,.446,.526,.582],is=20,Rl=new Zs,Ef=new It,Cl=null,Pl=0,Il=0,es=(1+Math.sqrt(5))/2,Ds=1/es,Tf=[new B(1,1,1),new B(-1,1,1),new B(1,1,-1),new B(-1,1,-1),new B(0,es,Ds),new B(0,es,-Ds),new B(Ds,0,es),new B(-Ds,0,es),new B(es,Ds,0),new B(-es,Ds,0)],Za=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Cl=this._renderer.getRenderTarget(),Pl=this._renderer.getActiveCubeFace(),Il=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Cf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Rf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Cl,Pl,Il),t.scissorTest=!1,ba(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Xs||t.mapping===qs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Cl=this._renderer.getRenderTarget(),Pl=this._renderer.getActiveCubeFace(),Il=this._renderer.getActiveMipmapLevel();let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Sn,minFilter:Sn,generateMipmaps:!1,type:Bi,format:Fn,colorSpace:di,depthBuffer:!1},s=Af(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Af(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=t1(r)),this._blurMaterial=e1(r,t,e)}return s}_compileMaterial(t){let e=new ee(this._lodPlanes[0],t);this._renderer.compile(e,Rl)}_sceneToCubeUV(t,e,n,s){let o=new Ke(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,u=h.toneMapping;h.getClearColor(Ef),h.toneMapping=Ni,h.autoClear=!1;let d=new Ue({name:"PMREM.Background",side:je,depthWrite:!1,depthTest:!1}),m=new ee(new kn,d),x=!1,g=t.background;g?g.isColor&&(d.color.copy(g),t.background=null,x=!0):(d.color.copy(Ef),x=!0);for(let p=0;p<6;p++){let S=p%3;S===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):S===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));let v=this._cubeSize;ba(s,S*v,p>2?v:0,v,v),h.setRenderTarget(s),x&&h.render(m,o),h.render(t,o)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=u,h.autoClear=f,t.background=g}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Xs||t.mapping===qs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Cf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Rf());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new ee(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;ba(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,Rl)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Tf[(s-1)%Tf.length];this._blur(t,s-1,s,r,a)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new ee(this._lodPlanes[s],c),u=c.uniforms,d=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*is-1),x=r/m,g=isFinite(r)?1+Math.floor(h*x):is;g>is&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${is}`);let p=[],S=0;for(let w=0;w<is;++w){let T=w/x,_=Math.exp(-T*T/2);p.push(_),w===0?S+=_:w<g&&(S+=2*_)}for(let w=0;w<p.length;w++)p[w]=p[w]/S;u.envMap.value=t.texture,u.samples.value=g,u.weights.value=p,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:v}=this;u.dTheta.value=m,u.mipInt.value=v-n;let y=this._sizeLods[s],b=3*y*(s>v-Bs?s-v+Bs:0),M=4*(this._cubeSize-y);ba(e,b,M,3*y,2*y),l.setRenderTarget(e),l.render(f,Rl)}};function t1(i){let t=[],e=[],n=[],s=i,r=i-Bs+1+wf.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>i-Bs?l=wf[a-i+Bs-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,f=1+c,u=[h,h,f,h,f,f,h,h,f,f,h,f],d=6,m=6,x=3,g=2,p=1,S=new Float32Array(x*m*d),v=new Float32Array(g*m*d),y=new Float32Array(p*m*d);for(let M=0;M<d;M++){let w=M%3*2/3-1,T=M>2?0:-1,_=[w,T,0,w+2/3,T,0,w+2/3,T+1,0,w,T,0,w+2/3,T+1,0,w,T+1,0];S.set(_,x*m*M),v.set(u,g*m*M);let E=[M,M,M,M,M,M];y.set(E,p*m*M)}let b=new $t;b.setAttribute("position",new me(S,x)),b.setAttribute("uv",new me(v,g)),b.setAttribute("faceIndex",new me(y,p)),t.push(b),s>Bs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Af(i,t,e){let n=new pn(i,t,e);return n.texture.mapping=vo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ba(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function e1(i,t,e){let n=new Float32Array(is),s=new B(0,1,0);return new _e({name:"SphericalGaussianBlur",defines:{n:is,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:zc(),fragmentShader:`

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
		`,blending:Di,depthTest:!1,depthWrite:!1})}function Rf(){return new _e({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:zc(),fragmentShader:`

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
		`,blending:Di,depthTest:!1,depthWrite:!1})}function Cf(){return new _e({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:zc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Di,depthTest:!1,depthWrite:!1})}function zc(){return`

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
	`}function n1(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===Hl||l===Vl,h=l===Xs||l===qs;if(c||h)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let f=t.get(o);return e===null&&(e=new Za(i)),f=c?e.fromEquirectangular(o,f):e.fromCubemap(o,f),t.set(o,f),f.texture}else{if(t.has(o))return t.get(o).texture;{let f=o.image;if(c&&f&&f.height>0||h&&f&&s(f)){e===null&&(e=new Za(i));let u=c?e.fromEquirectangular(o):e.fromCubemap(o);return t.set(o,u),o.addEventListener("dispose",r),u.texture}else return null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function i1(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(n){n.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(n){let s=e(n);return s===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function s1(i,t,e,n){let s={},r=new WeakMap;function a(f){let u=f.target;u.index!==null&&t.remove(u.index);for(let m in u.attributes)t.remove(u.attributes[m]);for(let m in u.morphAttributes){let x=u.morphAttributes[m];for(let g=0,p=x.length;g<p;g++)t.remove(x[g])}u.removeEventListener("dispose",a),delete s[u.id];let d=r.get(u);d&&(t.remove(d),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function o(f,u){return s[u.id]===!0||(u.addEventListener("dispose",a),s[u.id]=!0,e.memory.geometries++),u}function l(f){let u=f.attributes;for(let m in u)t.update(u[m],i.ARRAY_BUFFER);let d=f.morphAttributes;for(let m in d){let x=d[m];for(let g=0,p=x.length;g<p;g++)t.update(x[g],i.ARRAY_BUFFER)}}function c(f){let u=[],d=f.index,m=f.attributes.position,x=0;if(d!==null){let S=d.array;x=d.version;for(let v=0,y=S.length;v<y;v+=3){let b=S[v+0],M=S[v+1],w=S[v+2];u.push(b,M,M,w,w,b)}}else if(m!==void 0){let S=m.array;x=m.version;for(let v=0,y=S.length/3-1;v<y;v+=3){let b=v+0,M=v+1,w=v+2;u.push(b,M,M,w,w,b)}}else return;let g=new(yu(u)?qa:Xa)(u,1);g.version=x;let p=r.get(f);p&&t.remove(p),r.set(f,g)}function h(f){let u=r.get(f);if(u){let d=f.index;d!==null&&u.version<d.version&&c(f)}else c(f);return r.get(f)}return{get:o,update:l,getWireframeAttribute:h}}function r1(i,t,e,n){let s=n.isWebGL2,r;function a(d){r=d}let o,l;function c(d){o=d.type,l=d.bytesPerElement}function h(d,m){i.drawElements(r,m,o,d*l),e.update(m,r,1)}function f(d,m,x){if(x===0)return;let g,p;if(s)g=i,p="drawElementsInstanced";else if(g=t.get("ANGLE_instanced_arrays"),p="drawElementsInstancedANGLE",g===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}g[p](r,m,o,d*l,x),e.update(m,r,x)}function u(d,m,x){if(x===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<x;p++)this.render(d[p]/l,m[p]);else{g.multiDrawElementsWEBGL(r,m,0,o,d,0,x);let p=0;for(let S=0;S<x;S++)p+=m[S];e.update(p,r,1)}}this.setMode=a,this.setIndex=c,this.render=h,this.renderInstances=f,this.renderMultiDraw=u}function a1(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function o1(i,t){return i[0]-t[0]}function l1(i,t){return Math.abs(t[1])-Math.abs(i[1])}function c1(i,t,e){let n={},s=new Float32Array(8),r=new WeakMap,a=new Ye,o=[];for(let c=0;c<8;c++)o[c]=[c,0];function l(c,h,f){let u=c.morphTargetInfluences;if(t.isWebGL2===!0){let d=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,m=d!==void 0?d.length:0,x=r.get(h);if(x===void 0||x.count!==m){let D=function(){U.dispose(),r.delete(h),h.removeEventListener("dispose",D)};x!==void 0&&x.texture.dispose();let S=h.morphAttributes.position!==void 0,v=h.morphAttributes.normal!==void 0,y=h.morphAttributes.color!==void 0,b=h.morphAttributes.position||[],M=h.morphAttributes.normal||[],w=h.morphAttributes.color||[],T=0;S===!0&&(T=1),v===!0&&(T=2),y===!0&&(T=3);let _=h.attributes.position.count*T,E=1;_>t.maxTextureSize&&(E=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let A=new Float32Array(_*E*4*m),U=new Ga(A,_,E,m);U.type=Li,U.needsUpdate=!0;let k=T*4;for(let F=0;F<m;F++){let G=b[F],Y=M[F],J=w[F],Q=_*E*4*F;for(let N=0;N<G.count;N++){let H=N*k;S===!0&&(a.fromBufferAttribute(G,N),A[Q+H+0]=a.x,A[Q+H+1]=a.y,A[Q+H+2]=a.z,A[Q+H+3]=0),v===!0&&(a.fromBufferAttribute(Y,N),A[Q+H+4]=a.x,A[Q+H+5]=a.y,A[Q+H+6]=a.z,A[Q+H+7]=0),y===!0&&(a.fromBufferAttribute(J,N),A[Q+H+8]=a.x,A[Q+H+9]=a.y,A[Q+H+10]=a.z,A[Q+H+11]=J.itemSize===4?a.w:1)}}x={count:m,texture:U,size:new dt(_,E)},r.set(h,x),h.addEventListener("dispose",D)}let g=0;for(let S=0;S<u.length;S++)g+=u[S];let p=h.morphTargetsRelative?1:1-g;f.getUniforms().setValue(i,"morphTargetBaseInfluence",p),f.getUniforms().setValue(i,"morphTargetInfluences",u),f.getUniforms().setValue(i,"morphTargetsTexture",x.texture,e),f.getUniforms().setValue(i,"morphTargetsTextureSize",x.size)}else{let d=u===void 0?0:u.length,m=n[h.id];if(m===void 0||m.length!==d){m=[];for(let v=0;v<d;v++)m[v]=[v,0];n[h.id]=m}for(let v=0;v<d;v++){let y=m[v];y[0]=v,y[1]=u[v]}m.sort(l1);for(let v=0;v<8;v++)v<d&&m[v][1]?(o[v][0]=m[v][0],o[v][1]=m[v][1]):(o[v][0]=Number.MAX_SAFE_INTEGER,o[v][1]=0);o.sort(o1);let x=h.morphAttributes.position,g=h.morphAttributes.normal,p=0;for(let v=0;v<8;v++){let y=o[v],b=y[0],M=y[1];b!==Number.MAX_SAFE_INTEGER&&M?(x&&h.getAttribute("morphTarget"+v)!==x[b]&&h.setAttribute("morphTarget"+v,x[b]),g&&h.getAttribute("morphNormal"+v)!==g[b]&&h.setAttribute("morphNormal"+v,g[b]),s[v]=M,p+=M):(x&&h.hasAttribute("morphTarget"+v)===!0&&h.deleteAttribute("morphTarget"+v),g&&h.hasAttribute("morphNormal"+v)===!0&&h.deleteAttribute("morphNormal"+v),s[v]=0)}let S=h.morphTargetsRelative?1:1-p;f.getUniforms().setValue(i,"morphTargetBaseInfluence",S),f.getUniforms().setValue(i,"morphTargetInfluences",s)}}return{update:l}}function h1(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,f=t.get(l,h);if(s.get(f)!==c&&(t.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return f}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var Qa=class extends En{constructor(t,e,n,s,r,a,o,l,c,h){if(h=h!==void 0?h:as,h!==as&&h!==Ys)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===as&&(n=Ii),n===void 0&&h===Ys&&(n=rs),super(null,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:nn,this.minFilter=l!==void 0?l:nn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},wu=new En,Eu=new Qa(1,1);Eu.compareFunction=vu;var Tu=new Ga,Au=new Zl,Ru=new $a,Pf=[],If=[],Lf=new Float32Array(16),Df=new Float32Array(9),Uf=new Float32Array(4);function js(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Pf[s];if(r===void 0&&(r=new Float32Array(s),Pf[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Be(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ke(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function yo(i,t){let e=If[t];e===void 0&&(e=new Int32Array(t),If[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function f1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function u1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;i.uniform2fv(this.addr,t),ke(e,t)}}function d1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Be(e,t))return;i.uniform3fv(this.addr,t),ke(e,t)}}function p1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;i.uniform4fv(this.addr,t),ke(e,t)}}function m1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Be(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ke(e,t)}else{if(Be(e,n))return;Uf.set(n),i.uniformMatrix2fv(this.addr,!1,Uf),ke(e,n)}}function g1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Be(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ke(e,t)}else{if(Be(e,n))return;Df.set(n),i.uniformMatrix3fv(this.addr,!1,Df),ke(e,n)}}function x1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Be(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ke(e,t)}else{if(Be(e,n))return;Lf.set(n),i.uniformMatrix4fv(this.addr,!1,Lf),ke(e,n)}}function v1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function _1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;i.uniform2iv(this.addr,t),ke(e,t)}}function y1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Be(e,t))return;i.uniform3iv(this.addr,t),ke(e,t)}}function M1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;i.uniform4iv(this.addr,t),ke(e,t)}}function b1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function S1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;i.uniform2uiv(this.addr,t),ke(e,t)}}function w1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Be(e,t))return;i.uniform3uiv(this.addr,t),ke(e,t)}}function E1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;i.uniform4uiv(this.addr,t),ke(e,t)}}function T1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r=this.type===i.SAMPLER_2D_SHADOW?Eu:wu;e.setTexture2D(t||r,s)}function A1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Au,s)}function R1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Ru,s)}function C1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Tu,s)}function P1(i){switch(i){case 5126:return f1;case 35664:return u1;case 35665:return d1;case 35666:return p1;case 35674:return m1;case 35675:return g1;case 35676:return x1;case 5124:case 35670:return v1;case 35667:case 35671:return _1;case 35668:case 35672:return y1;case 35669:case 35673:return M1;case 5125:return b1;case 36294:return S1;case 36295:return w1;case 36296:return E1;case 35678:case 36198:case 36298:case 36306:case 35682:return T1;case 35679:case 36299:case 36307:return A1;case 35680:case 36300:case 36308:case 36293:return R1;case 36289:case 36303:case 36311:case 36292:return C1}}function I1(i,t){i.uniform1fv(this.addr,t)}function L1(i,t){let e=js(t,this.size,2);i.uniform2fv(this.addr,e)}function D1(i,t){let e=js(t,this.size,3);i.uniform3fv(this.addr,e)}function U1(i,t){let e=js(t,this.size,4);i.uniform4fv(this.addr,e)}function N1(i,t){let e=js(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function O1(i,t){let e=js(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function F1(i,t){let e=js(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function z1(i,t){i.uniform1iv(this.addr,t)}function B1(i,t){i.uniform2iv(this.addr,t)}function k1(i,t){i.uniform3iv(this.addr,t)}function H1(i,t){i.uniform4iv(this.addr,t)}function V1(i,t){i.uniform1uiv(this.addr,t)}function G1(i,t){i.uniform2uiv(this.addr,t)}function W1(i,t){i.uniform3uiv(this.addr,t)}function X1(i,t){i.uniform4uiv(this.addr,t)}function q1(i,t,e){let n=this.cache,s=t.length,r=yo(e,s);Be(n,r)||(i.uniform1iv(this.addr,r),ke(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||wu,r[a])}function Y1(i,t,e){let n=this.cache,s=t.length,r=yo(e,s);Be(n,r)||(i.uniform1iv(this.addr,r),ke(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Au,r[a])}function $1(i,t,e){let n=this.cache,s=t.length,r=yo(e,s);Be(n,r)||(i.uniform1iv(this.addr,r),ke(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Ru,r[a])}function Z1(i,t,e){let n=this.cache,s=t.length,r=yo(e,s);Be(n,r)||(i.uniform1iv(this.addr,r),ke(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Tu,r[a])}function Q1(i){switch(i){case 5126:return I1;case 35664:return L1;case 35665:return D1;case 35666:return U1;case 35674:return N1;case 35675:return O1;case 35676:return F1;case 5124:case 35670:return z1;case 35667:case 35671:return B1;case 35668:case 35672:return k1;case 35669:case 35673:return H1;case 5125:return V1;case 36294:return G1;case 36295:return W1;case 36296:return X1;case 35678:case 36198:case 36298:case 36306:case 35682:return q1;case 35679:case 36299:case 36307:return Y1;case 35680:case 36300:case 36308:case 36293:return $1;case 36289:case 36303:case 36311:case 36292:return Z1}}var Kl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=P1(e.type)}},jl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Q1(e.type)}},tc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Ll=/(\w+)(\])?(\[|\.)?/g;function Nf(i,t){i.seq.push(t),i.map[t.id]=t}function J1(i,t,e){let n=i.name,s=n.length;for(Ll.lastIndex=0;;){let r=Ll.exec(n),a=Ll.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Nf(e,c===void 0?new Kl(o,i,t):new jl(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new tc(o),Nf(e,f)),e=f}}}var Gs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);J1(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Of(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var K1=37297,j1=0;function tx(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}function ex(i){let t=ge.getPrimaries(ge.workingColorSpace),e=ge.getPrimaries(i),n;switch(t===e?n="":t===za&&e===Fa?n="LinearDisplayP3ToLinearSRGB":t===Fa&&e===za&&(n="LinearSRGBToLinearDisplayP3"),i){case di:case _o:return[n,"LinearTransferOETF"];case Ce:case Oc:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function Ff(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+tx(i.getShaderSource(t),a)}else return s}function nx(i,t){let e=ex(t);return`vec4 ${i}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function ix(i,t){let e;switch(t){case wp:e="Linear";break;case Ep:e="Reinhard";break;case Tp:e="OptimizedCineon";break;case Lc:e="ACESFilmic";break;case Ap:e="AgX";break;case Dc:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function sx(i){return[i.extensionDerivatives||i.envMapCubeUVHeight||i.bumpMap||i.normalMapTangentSpace||i.clearcoatNormalMap||i.flatShading||i.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(i.extensionFragDepth||i.logarithmicDepthBuffer)&&i.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",i.extensionDrawBuffers&&i.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(i.extensionShaderTextureLOD||i.envMap||i.transmission)&&i.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(ks).join(`
`)}function rx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(ks).join(`
`)}function ax(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function ox(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function ks(i){return i!==""}function zf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Bf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var lx=/^[ \t]*#include +<([\w\d./]+)>/gm;function ec(i){return i.replace(lx,hx)}var cx=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function hx(i,t){let e=qt[t];if(e===void 0){let n=cx.get(t);if(n!==void 0)e=qt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return ec(e)}var fx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function kf(i){return i.replace(fx,ux)}function ux(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Hf(i){let t="precision "+i.precision+` float;
precision `+i.precision+" int;";return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function dx(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===lu?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Kd?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===li&&(t="SHADOWMAP_TYPE_VSM"),t}function px(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Xs:case qs:t="ENVMAP_TYPE_CUBE";break;case vo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function mx(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===qs&&(t="ENVMAP_MODE_REFRACTION"),t}function gx(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case xo:t="ENVMAP_BLENDING_MULTIPLY";break;case bp:t="ENVMAP_BLENDING_MIX";break;case Sp:t="ENVMAP_BLENDING_ADD";break}return t}function xx(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function vx(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=dx(e),c=px(e),h=mx(e),f=gx(e),u=xx(e),d=e.isWebGL2?"":sx(e),m=rx(e),x=ax(r),g=s.createProgram(),p,S,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(ks).join(`
`),p.length>0&&(p+=`
`),S=[d,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(ks).join(`
`),S.length>0&&(S+=`
`)):(p=[Hf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ks).join(`
`),S=[d,Hf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ni?"#define TONE_MAPPING":"",e.toneMapping!==Ni?qt.tonemapping_pars_fragment:"",e.toneMapping!==Ni?ix("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",qt.colorspace_pars_fragment,nx("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ks).join(`
`)),a=ec(a),a=zf(a,e),a=Bf(a,e),o=ec(o),o=zf(o,e),o=Bf(o,e),a=kf(a),o=kf(o),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,p=[m,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,S=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===af?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===af?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+S);let y=v+p+a,b=v+S+o,M=Of(s,s.VERTEX_SHADER,y),w=Of(s,s.FRAGMENT_SHADER,b);s.attachShader(g,M),s.attachShader(g,w),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function T(U){if(i.debug.checkShaderErrors){let k=s.getProgramInfoLog(g).trim(),D=s.getShaderInfoLog(M).trim(),F=s.getShaderInfoLog(w).trim(),G=!0,Y=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,M,w);else{let J=Ff(s,M,"vertex"),Q=Ff(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Program Info Log: `+k+`
`+J+`
`+Q)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(D===""||F==="")&&(Y=!1);Y&&(U.diagnostics={runnable:G,programLog:k,vertexShader:{log:D,prefix:p},fragmentShader:{log:F,prefix:S}})}s.deleteShader(M),s.deleteShader(w),_=new Gs(s,g),E=ox(s,g)}let _;this.getUniforms=function(){return _===void 0&&T(this),_};let E;this.getAttributes=function(){return E===void 0&&T(this),E};let A=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(g,K1)),A},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=j1++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=w,this}var _x=0,nc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new ic(t),e.set(t,n)),n}},ic=class{constructor(t){this.id=_x++,this.code=t,this.usedTimes=0}};function yx(i,t,e,n,s,r,a){let o=new Wa,l=new nc,c=[],h=s.isWebGL2,f=s.logarithmicDepthBuffer,u=s.vertexTextures,d=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(_){return _===0?"uv":`uv${_}`}function g(_,E,A,U,k){let D=U.fog,F=k.geometry,G=_.isMeshStandardMaterial?U.environment:null,Y=(_.isMeshStandardMaterial?e:t).get(_.envMap||G),J=Y&&Y.mapping===vo?Y.image.height:null,Q=m[_.type];_.precision!==null&&(d=s.getMaxPrecision(_.precision),d!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",d,"instead."));let N=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,H=N!==void 0?N.length:0,L=0;F.morphAttributes.position!==void 0&&(L=1),F.morphAttributes.normal!==void 0&&(L=2),F.morphAttributes.color!==void 0&&(L=3);let I,P,V,X;if(Q){let We=Xn[Q];I=We.vertexShader,P=We.fragmentShader}else I=_.vertexShader,P=_.fragmentShader,l.update(_),V=l.getVertexShaderID(_),X=l.getFragmentShaderID(_);let $=i.getRenderTarget(),Z=k.isInstancedMesh===!0,ct=k.isBatchedMesh===!0,ht=!!_.map,Tt=!!_.matcap,z=!!Y,rt=!!_.aoMap,j=!!_.lightMap,ot=!!_.bumpMap,tt=!!_.normalMap,pt=!!_.displacementMap,_t=!!_.emissiveMap,R=!!_.metalnessMap,C=!!_.roughnessMap,q=_.anisotropy>0,lt=_.clearcoat>0,at=_.iridescence>0,st=_.sheen>0,Et=_.transmission>0,ft=q&&!!_.anisotropyMap,bt=lt&&!!_.clearcoatMap,Ct=lt&&!!_.clearcoatNormalMap,Ft=lt&&!!_.clearcoatRoughnessMap,ut=at&&!!_.iridescenceMap,ie=at&&!!_.iridescenceThicknessMap,Jt=st&&!!_.sheenColorMap,kt=st&&!!_.sheenRoughnessMap,Lt=!!_.specularMap,Pt=!!_.specularColorMap,Wt=!!_.specularIntensityMap,ae=Et&&!!_.transmissionMap,we=Et&&!!_.thicknessMap,Xt=!!_.gradientMap,vt=!!_.alphaMap,W=_.alphaTest>0,yt=!!_.alphaHash,wt=!!_.extensions,zt=!!F.attributes.uv1,Nt=!!F.attributes.uv2,ce=!!F.attributes.uv3,ue=Ni;return _.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(ue=i.toneMapping),{isWebGL2:h,shaderID:Q,shaderType:_.type,shaderName:_.name,vertexShader:I,fragmentShader:P,defines:_.defines,customVertexShaderID:V,customFragmentShaderID:X,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:d,batching:ct,instancing:Z,instancingColor:Z&&k.instanceColor!==null,supportsVertexTextures:u,outputColorSpace:$===null?i.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:di,map:ht,matcap:Tt,envMap:z,envMapMode:z&&Y.mapping,envMapCubeUVHeight:J,aoMap:rt,lightMap:j,bumpMap:ot,normalMap:tt,displacementMap:u&&pt,emissiveMap:_t,normalMapObjectSpace:tt&&_.normalMapType===Bp,normalMapTangentSpace:tt&&_.normalMapType===Nc,metalnessMap:R,roughnessMap:C,anisotropy:q,anisotropyMap:ft,clearcoat:lt,clearcoatMap:bt,clearcoatNormalMap:Ct,clearcoatRoughnessMap:Ft,iridescence:at,iridescenceMap:ut,iridescenceThicknessMap:ie,sheen:st,sheenColorMap:Jt,sheenRoughnessMap:kt,specularMap:Lt,specularColorMap:Pt,specularIntensityMap:Wt,transmission:Et,transmissionMap:ae,thicknessMap:we,gradientMap:Xt,opaque:_.transparent===!1&&_.blending===Ui,alphaMap:vt,alphaTest:W,alphaHash:yt,combine:_.combine,mapUv:ht&&x(_.map.channel),aoMapUv:rt&&x(_.aoMap.channel),lightMapUv:j&&x(_.lightMap.channel),bumpMapUv:ot&&x(_.bumpMap.channel),normalMapUv:tt&&x(_.normalMap.channel),displacementMapUv:pt&&x(_.displacementMap.channel),emissiveMapUv:_t&&x(_.emissiveMap.channel),metalnessMapUv:R&&x(_.metalnessMap.channel),roughnessMapUv:C&&x(_.roughnessMap.channel),anisotropyMapUv:ft&&x(_.anisotropyMap.channel),clearcoatMapUv:bt&&x(_.clearcoatMap.channel),clearcoatNormalMapUv:Ct&&x(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ft&&x(_.clearcoatRoughnessMap.channel),iridescenceMapUv:ut&&x(_.iridescenceMap.channel),iridescenceThicknessMapUv:ie&&x(_.iridescenceThicknessMap.channel),sheenColorMapUv:Jt&&x(_.sheenColorMap.channel),sheenRoughnessMapUv:kt&&x(_.sheenRoughnessMap.channel),specularMapUv:Lt&&x(_.specularMap.channel),specularColorMapUv:Pt&&x(_.specularColorMap.channel),specularIntensityMapUv:Wt&&x(_.specularIntensityMap.channel),transmissionMapUv:ae&&x(_.transmissionMap.channel),thicknessMapUv:we&&x(_.thicknessMap.channel),alphaMapUv:vt&&x(_.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(tt||q),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,vertexUv1s:zt,vertexUv2s:Nt,vertexUv3s:ce,pointsUvs:k.isPoints===!0&&!!F.attributes.uv&&(ht||vt),fog:!!D,useFog:_.fog===!0,fogExp2:D&&D.isFogExp2,flatShading:_.flatShading===!0,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,skinning:k.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:H,morphTextureStride:L,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:ue,useLegacyLights:i._useLegacyLights,decodeVideoTexture:ht&&_.map.isVideoTexture===!0&&ge.getTransfer(_.map.colorSpace)===Me,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===xe,flipSided:_.side===je,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionDerivatives:wt&&_.extensions.derivatives===!0,extensionFragDepth:wt&&_.extensions.fragDepth===!0,extensionDrawBuffers:wt&&_.extensions.drawBuffers===!0,extensionShaderTextureLOD:wt&&_.extensions.shaderTextureLOD===!0,extensionClipCullDistance:wt&&_.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()}}function p(_){let E=[];if(_.shaderID?E.push(_.shaderID):(E.push(_.customVertexShaderID),E.push(_.customFragmentShaderID)),_.defines!==void 0)for(let A in _.defines)E.push(A),E.push(_.defines[A]);return _.isRawShaderMaterial===!1&&(S(E,_),v(E,_),E.push(i.outputColorSpace)),E.push(_.customProgramCacheKey),E.join()}function S(_,E){_.push(E.precision),_.push(E.outputColorSpace),_.push(E.envMapMode),_.push(E.envMapCubeUVHeight),_.push(E.mapUv),_.push(E.alphaMapUv),_.push(E.lightMapUv),_.push(E.aoMapUv),_.push(E.bumpMapUv),_.push(E.normalMapUv),_.push(E.displacementMapUv),_.push(E.emissiveMapUv),_.push(E.metalnessMapUv),_.push(E.roughnessMapUv),_.push(E.anisotropyMapUv),_.push(E.clearcoatMapUv),_.push(E.clearcoatNormalMapUv),_.push(E.clearcoatRoughnessMapUv),_.push(E.iridescenceMapUv),_.push(E.iridescenceThicknessMapUv),_.push(E.sheenColorMapUv),_.push(E.sheenRoughnessMapUv),_.push(E.specularMapUv),_.push(E.specularColorMapUv),_.push(E.specularIntensityMapUv),_.push(E.transmissionMapUv),_.push(E.thicknessMapUv),_.push(E.combine),_.push(E.fogExp2),_.push(E.sizeAttenuation),_.push(E.morphTargetsCount),_.push(E.morphAttributeCount),_.push(E.numDirLights),_.push(E.numPointLights),_.push(E.numSpotLights),_.push(E.numSpotLightMaps),_.push(E.numHemiLights),_.push(E.numRectAreaLights),_.push(E.numDirLightShadows),_.push(E.numPointLightShadows),_.push(E.numSpotLightShadows),_.push(E.numSpotLightShadowsWithMaps),_.push(E.numLightProbes),_.push(E.shadowMapType),_.push(E.toneMapping),_.push(E.numClippingPlanes),_.push(E.numClipIntersection),_.push(E.depthPacking)}function v(_,E){o.disableAll(),E.isWebGL2&&o.enable(0),E.supportsVertexTextures&&o.enable(1),E.instancing&&o.enable(2),E.instancingColor&&o.enable(3),E.matcap&&o.enable(4),E.envMap&&o.enable(5),E.normalMapObjectSpace&&o.enable(6),E.normalMapTangentSpace&&o.enable(7),E.clearcoat&&o.enable(8),E.iridescence&&o.enable(9),E.alphaTest&&o.enable(10),E.vertexColors&&o.enable(11),E.vertexAlphas&&o.enable(12),E.vertexUv1s&&o.enable(13),E.vertexUv2s&&o.enable(14),E.vertexUv3s&&o.enable(15),E.vertexTangents&&o.enable(16),E.anisotropy&&o.enable(17),E.alphaHash&&o.enable(18),E.batching&&o.enable(19),_.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.skinning&&o.enable(4),E.morphTargets&&o.enable(5),E.morphNormals&&o.enable(6),E.morphColors&&o.enable(7),E.premultipliedAlpha&&o.enable(8),E.shadowMapEnabled&&o.enable(9),E.useLegacyLights&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),_.push(o.mask)}function y(_){let E=m[_.type],A;if(E){let U=Xn[E];A=Fc.clone(U.uniforms)}else A=_.uniforms;return A}function b(_,E){let A;for(let U=0,k=c.length;U<k;U++){let D=c[U];if(D.cacheKey===E){A=D,++A.usedTimes;break}}return A===void 0&&(A=new vx(i,E,_,r),c.push(A)),A}function M(_){if(--_.usedTimes===0){let E=c.indexOf(_);c[E]=c[c.length-1],c.pop(),_.destroy()}}function w(_){l.remove(_)}function T(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:y,acquireProgram:b,releaseProgram:M,releaseShaderCache:w,programs:c,dispose:T}}function Mx(){let i=new WeakMap;function t(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function e(r){i.delete(r)}function n(r,a,o){i.get(r)[a]=o}function s(){i=new WeakMap}return{get:t,remove:e,update:n,dispose:s}}function bx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Vf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Gf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(f,u,d,m,x,g){let p=i[t];return p===void 0?(p={id:f.id,object:f,geometry:u,material:d,groupOrder:m,renderOrder:f.renderOrder,z:x,group:g},i[t]=p):(p.id=f.id,p.object=f,p.geometry=u,p.material=d,p.groupOrder=m,p.renderOrder=f.renderOrder,p.z=x,p.group=g),t++,p}function o(f,u,d,m,x,g){let p=a(f,u,d,m,x,g);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):e.push(p)}function l(f,u,d,m,x,g){let p=a(f,u,d,m,x,g);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function c(f,u){e.length>1&&e.sort(f||bx),n.length>1&&n.sort(u||Vf),s.length>1&&s.sort(u||Vf)}function h(){for(let f=t,u=i.length;f<u;f++){let d=i[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function Sx(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Gf,i.set(n,[a])):s>=r.length?(a=new Gf,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function wx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new B,color:new It};break;case"SpotLight":e={position:new B,direction:new B,color:new It,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new It,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new It,groundColor:new It};break;case"RectAreaLight":e={color:new It,position:new B,halfWidth:new B,halfHeight:new B};break}return i[t.id]=e,e}}}function Ex(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Tx=0;function Ax(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Rx(i,t){let e=new wx,n=Ex(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new B);let r=new B,a=new oe,o=new oe;function l(h,f){let u=0,d=0,m=0;for(let U=0;U<9;U++)s.probe[U].set(0,0,0);let x=0,g=0,p=0,S=0,v=0,y=0,b=0,M=0,w=0,T=0,_=0;h.sort(Ax);let E=f===!0?Math.PI:1;for(let U=0,k=h.length;U<k;U++){let D=h[U],F=D.color,G=D.intensity,Y=D.distance,J=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)u+=F.r*G*E,d+=F.g*G*E,m+=F.b*G*E;else if(D.isLightProbe){for(let Q=0;Q<9;Q++)s.probe[Q].addScaledVector(D.sh.coefficients[Q],G);_++}else if(D.isDirectionalLight){let Q=e.get(D);if(Q.color.copy(D.color).multiplyScalar(D.intensity*E),D.castShadow){let N=D.shadow,H=n.get(D);H.shadowBias=N.bias,H.shadowNormalBias=N.normalBias,H.shadowRadius=N.radius,H.shadowMapSize=N.mapSize,s.directionalShadow[x]=H,s.directionalShadowMap[x]=J,s.directionalShadowMatrix[x]=D.shadow.matrix,y++}s.directional[x]=Q,x++}else if(D.isSpotLight){let Q=e.get(D);Q.position.setFromMatrixPosition(D.matrixWorld),Q.color.copy(F).multiplyScalar(G*E),Q.distance=Y,Q.coneCos=Math.cos(D.angle),Q.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),Q.decay=D.decay,s.spot[p]=Q;let N=D.shadow;if(D.map&&(s.spotLightMap[w]=D.map,w++,N.updateMatrices(D),D.castShadow&&T++),s.spotLightMatrix[p]=N.matrix,D.castShadow){let H=n.get(D);H.shadowBias=N.bias,H.shadowNormalBias=N.normalBias,H.shadowRadius=N.radius,H.shadowMapSize=N.mapSize,s.spotShadow[p]=H,s.spotShadowMap[p]=J,M++}p++}else if(D.isRectAreaLight){let Q=e.get(D);Q.color.copy(F).multiplyScalar(G),Q.halfWidth.set(D.width*.5,0,0),Q.halfHeight.set(0,D.height*.5,0),s.rectArea[S]=Q,S++}else if(D.isPointLight){let Q=e.get(D);if(Q.color.copy(D.color).multiplyScalar(D.intensity*E),Q.distance=D.distance,Q.decay=D.decay,D.castShadow){let N=D.shadow,H=n.get(D);H.shadowBias=N.bias,H.shadowNormalBias=N.normalBias,H.shadowRadius=N.radius,H.shadowMapSize=N.mapSize,H.shadowCameraNear=N.camera.near,H.shadowCameraFar=N.camera.far,s.pointShadow[g]=H,s.pointShadowMap[g]=J,s.pointShadowMatrix[g]=D.shadow.matrix,b++}s.point[g]=Q,g++}else if(D.isHemisphereLight){let Q=e.get(D);Q.skyColor.copy(D.color).multiplyScalar(G*E),Q.groundColor.copy(D.groundColor).multiplyScalar(G*E),s.hemi[v]=Q,v++}}S>0&&(t.isWebGL2?i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Mt.LTC_FLOAT_1,s.rectAreaLTC2=Mt.LTC_FLOAT_2):(s.rectAreaLTC1=Mt.LTC_HALF_1,s.rectAreaLTC2=Mt.LTC_HALF_2):i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Mt.LTC_FLOAT_1,s.rectAreaLTC2=Mt.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=Mt.LTC_HALF_1,s.rectAreaLTC2=Mt.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=u,s.ambient[1]=d,s.ambient[2]=m;let A=s.hash;(A.directionalLength!==x||A.pointLength!==g||A.spotLength!==p||A.rectAreaLength!==S||A.hemiLength!==v||A.numDirectionalShadows!==y||A.numPointShadows!==b||A.numSpotShadows!==M||A.numSpotMaps!==w||A.numLightProbes!==_)&&(s.directional.length=x,s.spot.length=p,s.rectArea.length=S,s.point.length=g,s.hemi.length=v,s.directionalShadow.length=y,s.directionalShadowMap.length=y,s.pointShadow.length=b,s.pointShadowMap.length=b,s.spotShadow.length=M,s.spotShadowMap.length=M,s.directionalShadowMatrix.length=y,s.pointShadowMatrix.length=b,s.spotLightMatrix.length=M+w-T,s.spotLightMap.length=w,s.numSpotLightShadowsWithMaps=T,s.numLightProbes=_,A.directionalLength=x,A.pointLength=g,A.spotLength=p,A.rectAreaLength=S,A.hemiLength=v,A.numDirectionalShadows=y,A.numPointShadows=b,A.numSpotShadows=M,A.numSpotMaps=w,A.numLightProbes=_,s.version=Tx++)}function c(h,f){let u=0,d=0,m=0,x=0,g=0,p=f.matrixWorldInverse;for(let S=0,v=h.length;S<v;S++){let y=h[S];if(y.isDirectionalLight){let b=s.directional[u];b.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(p),u++}else if(y.isSpotLight){let b=s.spot[m];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(p),b.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(p),m++}else if(y.isRectAreaLight){let b=s.rectArea[x];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(p),o.identity(),a.copy(y.matrixWorld),a.premultiply(p),o.extractRotation(a),b.halfWidth.set(y.width*.5,0,0),b.halfHeight.set(0,y.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),x++}else if(y.isPointLight){let b=s.point[d];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(p),d++}else if(y.isHemisphereLight){let b=s.hemi[g];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(p),g++}}}return{setup:l,setupView:c,state:s}}function Wf(i,t){let e=new Rx(i,t),n=[],s=[];function r(){n.length=0,s.length=0}function a(f){n.push(f)}function o(f){s.push(f)}function l(f){e.setup(n,f)}function c(f){e.setupView(n,f)}return{init:r,state:{lightsArray:n,shadowsArray:s,lights:e},setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Cx(i,t){let e=new WeakMap;function n(r,a=0){let o=e.get(r),l;return o===void 0?(l=new Wf(i,t),e.set(r,[l])):a>=o.length?(l=new Wf(i,t),o.push(l)):l=o[a],l}function s(){e=new WeakMap}return{get:n,dispose:s}}var sc=class extends Bn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Fp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},rc=class extends Bn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Px=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ix=`uniform sampler2D shadow_pass;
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
}`;function Lx(i,t,e){let n=new wr,s=new dt,r=new dt,a=new Ye,o=new sc({depthPacking:zp}),l=new rc,c={},h=e.maxTextureSize,f={[Fi]:je,[je]:Fi,[xe]:xe},u=new _e({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new dt},radius:{value:4}},vertexShader:Px,fragmentShader:Ix}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let m=new $t;m.setAttribute("position",new me(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ee(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=lu;let p=this.type;this.render=function(M,w,T){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;let _=i.getRenderTarget(),E=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),U=i.state;U.setBlending(Di),U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let k=p!==li&&this.type===li,D=p===li&&this.type!==li;for(let F=0,G=M.length;F<G;F++){let Y=M[F],J=Y.shadow;if(J===void 0){console.warn("THREE.WebGLShadowMap:",Y,"has no shadow.");continue}if(J.autoUpdate===!1&&J.needsUpdate===!1)continue;s.copy(J.mapSize);let Q=J.getFrameExtents();if(s.multiply(Q),r.copy(J.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Q.x),s.x=r.x*Q.x,J.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Q.y),s.y=r.y*Q.y,J.mapSize.y=r.y)),J.map===null||k===!0||D===!0){let H=this.type!==li?{minFilter:nn,magFilter:nn}:{};J.map!==null&&J.map.dispose(),J.map=new pn(s.x,s.y,H),J.map.texture.name=Y.name+".shadowMap",J.camera.updateProjectionMatrix()}i.setRenderTarget(J.map),i.clear();let N=J.getViewportCount();for(let H=0;H<N;H++){let L=J.getViewport(H);a.set(r.x*L.x,r.y*L.y,r.x*L.z,r.y*L.w),U.viewport(a),J.updateMatrices(Y,H),n=J.getFrustum(),y(w,T,J.camera,Y,this.type)}J.isPointLightShadow!==!0&&this.type===li&&S(J,T),J.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(_,E,A)};function S(M,w){let T=t.update(x);u.defines.VSM_SAMPLES!==M.blurSamples&&(u.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new pn(s.x,s.y)),u.uniforms.shadow_pass.value=M.map.texture,u.uniforms.resolution.value=M.mapSize,u.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(w,null,T,u,x,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value=M.mapSize,d.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(w,null,T,d,x,null)}function v(M,w,T,_){let E=null,A=T.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(A!==void 0)E=A;else if(E=T.isPointLight===!0?l:o,i.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){let U=E.uuid,k=w.uuid,D=c[U];D===void 0&&(D={},c[U]=D);let F=D[k];F===void 0&&(F=E.clone(),D[k]=F,w.addEventListener("dispose",b)),E=F}if(E.visible=w.visible,E.wireframe=w.wireframe,_===li?E.side=w.shadowSide!==null?w.shadowSide:w.side:E.side=w.shadowSide!==null?w.shadowSide:f[w.side],E.alphaMap=w.alphaMap,E.alphaTest=w.alphaTest,E.map=w.map,E.clipShadows=w.clipShadows,E.clippingPlanes=w.clippingPlanes,E.clipIntersection=w.clipIntersection,E.displacementMap=w.displacementMap,E.displacementScale=w.displacementScale,E.displacementBias=w.displacementBias,E.wireframeLinewidth=w.wireframeLinewidth,E.linewidth=w.linewidth,T.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let U=i.properties.get(E);U.light=T}return E}function y(M,w,T,_,E){if(M.visible===!1)return;if(M.layers.test(w.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&E===li)&&(!M.frustumCulled||n.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,M.matrixWorld);let k=t.update(M),D=M.material;if(Array.isArray(D)){let F=k.groups;for(let G=0,Y=F.length;G<Y;G++){let J=F[G],Q=D[J.materialIndex];if(Q&&Q.visible){let N=v(M,Q,_,E);M.onBeforeShadow(i,M,w,T,k,N,J),i.renderBufferDirect(T,null,k,N,M,J),M.onAfterShadow(i,M,w,T,k,N,J)}}}else if(D.visible){let F=v(M,D,_,E);M.onBeforeShadow(i,M,w,T,k,F,null),i.renderBufferDirect(T,null,k,F,M,null),M.onAfterShadow(i,M,w,T,k,F,null)}}let U=M.children;for(let k=0,D=U.length;k<D;k++)y(U[k],w,T,_,E)}function b(M){M.target.removeEventListener("dispose",b);for(let T in c){let _=c[T],E=M.target.uuid;E in _&&(_[E].dispose(),delete _[E])}}}function Dx(i,t,e){let n=e.isWebGL2;function s(){let W=!1,yt=new Ye,wt=null,zt=new Ye(0,0,0,0);return{setMask:function(Nt){wt!==Nt&&!W&&(i.colorMask(Nt,Nt,Nt,Nt),wt=Nt)},setLocked:function(Nt){W=Nt},setClear:function(Nt,ce,ue,Ee,We){We===!0&&(Nt*=Ee,ce*=Ee,ue*=Ee),yt.set(Nt,ce,ue,Ee),zt.equals(yt)===!1&&(i.clearColor(Nt,ce,ue,Ee),zt.copy(yt))},reset:function(){W=!1,wt=null,zt.set(-1,0,0,0)}}}function r(){let W=!1,yt=null,wt=null,zt=null;return{setTest:function(Nt){Nt?ct(i.DEPTH_TEST):ht(i.DEPTH_TEST)},setMask:function(Nt){yt!==Nt&&!W&&(i.depthMask(Nt),yt=Nt)},setFunc:function(Nt){if(wt!==Nt){switch(Nt){case mp:i.depthFunc(i.NEVER);break;case gp:i.depthFunc(i.ALWAYS);break;case xp:i.depthFunc(i.LESS);break;case Ws:i.depthFunc(i.LEQUAL);break;case vp:i.depthFunc(i.EQUAL);break;case _p:i.depthFunc(i.GEQUAL);break;case yp:i.depthFunc(i.GREATER);break;case Mp:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}wt=Nt}},setLocked:function(Nt){W=Nt},setClear:function(Nt){zt!==Nt&&(i.clearDepth(Nt),zt=Nt)},reset:function(){W=!1,yt=null,wt=null,zt=null}}}function a(){let W=!1,yt=null,wt=null,zt=null,Nt=null,ce=null,ue=null,Ee=null,We=null;return{setTest:function(pe){W||(pe?ct(i.STENCIL_TEST):ht(i.STENCIL_TEST))},setMask:function(pe){yt!==pe&&!W&&(i.stencilMask(pe),yt=pe)},setFunc:function(pe,Le,Wn){(wt!==pe||zt!==Le||Nt!==Wn)&&(i.stencilFunc(pe,Le,Wn),wt=pe,zt=Le,Nt=Wn)},setOp:function(pe,Le,Wn){(ce!==pe||ue!==Le||Ee!==Wn)&&(i.stencilOp(pe,Le,Wn),ce=pe,ue=Le,Ee=Wn)},setLocked:function(pe){W=pe},setClear:function(pe){We!==pe&&(i.clearStencil(pe),We=pe)},reset:function(){W=!1,yt=null,wt=null,zt=null,Nt=null,ce=null,ue=null,Ee=null,We=null}}}let o=new s,l=new r,c=new a,h=new WeakMap,f=new WeakMap,u={},d={},m=new WeakMap,x=[],g=null,p=!1,S=null,v=null,y=null,b=null,M=null,w=null,T=null,_=new It(0,0,0),E=0,A=!1,U=null,k=null,D=null,F=null,G=null,Y=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),J=!1,Q=0,N=i.getParameter(i.VERSION);N.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(N)[1]),J=Q>=1):N.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),J=Q>=2);let H=null,L={},I=i.getParameter(i.SCISSOR_BOX),P=i.getParameter(i.VIEWPORT),V=new Ye().fromArray(I),X=new Ye().fromArray(P);function $(W,yt,wt,zt){let Nt=new Uint8Array(4),ce=i.createTexture();i.bindTexture(W,ce),i.texParameteri(W,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(W,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ue=0;ue<wt;ue++)n&&(W===i.TEXTURE_3D||W===i.TEXTURE_2D_ARRAY)?i.texImage3D(yt,0,i.RGBA,1,1,zt,0,i.RGBA,i.UNSIGNED_BYTE,Nt):i.texImage2D(yt+ue,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Nt);return ce}let Z={};Z[i.TEXTURE_2D]=$(i.TEXTURE_2D,i.TEXTURE_2D,1),Z[i.TEXTURE_CUBE_MAP]=$(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(Z[i.TEXTURE_2D_ARRAY]=$(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Z[i.TEXTURE_3D]=$(i.TEXTURE_3D,i.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),l.setClear(1),c.setClear(0),ct(i.DEPTH_TEST),l.setFunc(Ws),_t(!1),R(wh),ct(i.CULL_FACE),tt(Di);function ct(W){u[W]!==!0&&(i.enable(W),u[W]=!0)}function ht(W){u[W]!==!1&&(i.disable(W),u[W]=!1)}function Tt(W,yt){return d[W]!==yt?(i.bindFramebuffer(W,yt),d[W]=yt,n&&(W===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=yt),W===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=yt)),!0):!1}function z(W,yt){let wt=x,zt=!1;if(W)if(wt=m.get(yt),wt===void 0&&(wt=[],m.set(yt,wt)),W.isWebGLMultipleRenderTargets){let Nt=W.texture;if(wt.length!==Nt.length||wt[0]!==i.COLOR_ATTACHMENT0){for(let ce=0,ue=Nt.length;ce<ue;ce++)wt[ce]=i.COLOR_ATTACHMENT0+ce;wt.length=Nt.length,zt=!0}}else wt[0]!==i.COLOR_ATTACHMENT0&&(wt[0]=i.COLOR_ATTACHMENT0,zt=!0);else wt[0]!==i.BACK&&(wt[0]=i.BACK,zt=!0);zt&&(e.isWebGL2?i.drawBuffers(wt):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(wt))}function rt(W){return g!==W?(i.useProgram(W),g=W,!0):!1}let j={[ns]:i.FUNC_ADD,[tp]:i.FUNC_SUBTRACT,[ep]:i.FUNC_REVERSE_SUBTRACT};if(n)j[Ah]=i.MIN,j[Rh]=i.MAX;else{let W=t.get("EXT_blend_minmax");W!==null&&(j[Ah]=W.MIN_EXT,j[Rh]=W.MAX_EXT)}let ot={[np]:i.ZERO,[ip]:i.ONE,[sp]:i.SRC_COLOR,[Bl]:i.SRC_ALPHA,[hp]:i.SRC_ALPHA_SATURATE,[lp]:i.DST_COLOR,[ap]:i.DST_ALPHA,[rp]:i.ONE_MINUS_SRC_COLOR,[kl]:i.ONE_MINUS_SRC_ALPHA,[cp]:i.ONE_MINUS_DST_COLOR,[op]:i.ONE_MINUS_DST_ALPHA,[fp]:i.CONSTANT_COLOR,[up]:i.ONE_MINUS_CONSTANT_COLOR,[dp]:i.CONSTANT_ALPHA,[pp]:i.ONE_MINUS_CONSTANT_ALPHA};function tt(W,yt,wt,zt,Nt,ce,ue,Ee,We,pe){if(W===Di){p===!0&&(ht(i.BLEND),p=!1);return}if(p===!1&&(ct(i.BLEND),p=!0),W!==jd){if(W!==S||pe!==A){if((v!==ns||M!==ns)&&(i.blendEquation(i.FUNC_ADD),v=ns,M=ns),pe)switch(W){case Ui:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case zn:i.blendFunc(i.ONE,i.ONE);break;case Eh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Th:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}else switch(W){case Ui:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case zn:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Eh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Th:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}y=null,b=null,w=null,T=null,_.set(0,0,0),E=0,S=W,A=pe}return}Nt=Nt||yt,ce=ce||wt,ue=ue||zt,(yt!==v||Nt!==M)&&(i.blendEquationSeparate(j[yt],j[Nt]),v=yt,M=Nt),(wt!==y||zt!==b||ce!==w||ue!==T)&&(i.blendFuncSeparate(ot[wt],ot[zt],ot[ce],ot[ue]),y=wt,b=zt,w=ce,T=ue),(Ee.equals(_)===!1||We!==E)&&(i.blendColor(Ee.r,Ee.g,Ee.b,We),_.copy(Ee),E=We),S=W,A=!1}function pt(W,yt){W.side===xe?ht(i.CULL_FACE):ct(i.CULL_FACE);let wt=W.side===je;yt&&(wt=!wt),_t(wt),W.blending===Ui&&W.transparent===!1?tt(Di):tt(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),l.setFunc(W.depthFunc),l.setTest(W.depthTest),l.setMask(W.depthWrite),o.setMask(W.colorWrite);let zt=W.stencilWrite;c.setTest(zt),zt&&(c.setMask(W.stencilWriteMask),c.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),c.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),q(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?ct(i.SAMPLE_ALPHA_TO_COVERAGE):ht(i.SAMPLE_ALPHA_TO_COVERAGE)}function _t(W){U!==W&&(W?i.frontFace(i.CW):i.frontFace(i.CCW),U=W)}function R(W){W!==Qd?(ct(i.CULL_FACE),W!==k&&(W===wh?i.cullFace(i.BACK):W===Jd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ht(i.CULL_FACE),k=W}function C(W){W!==D&&(J&&i.lineWidth(W),D=W)}function q(W,yt,wt){W?(ct(i.POLYGON_OFFSET_FILL),(F!==yt||G!==wt)&&(i.polygonOffset(yt,wt),F=yt,G=wt)):ht(i.POLYGON_OFFSET_FILL)}function lt(W){W?ct(i.SCISSOR_TEST):ht(i.SCISSOR_TEST)}function at(W){W===void 0&&(W=i.TEXTURE0+Y-1),H!==W&&(i.activeTexture(W),H=W)}function st(W,yt,wt){wt===void 0&&(H===null?wt=i.TEXTURE0+Y-1:wt=H);let zt=L[wt];zt===void 0&&(zt={type:void 0,texture:void 0},L[wt]=zt),(zt.type!==W||zt.texture!==yt)&&(H!==wt&&(i.activeTexture(wt),H=wt),i.bindTexture(W,yt||Z[W]),zt.type=W,zt.texture=yt)}function Et(){let W=L[H];W!==void 0&&W.type!==void 0&&(i.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function ft(){try{i.compressedTexImage2D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function bt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Ct(){try{i.texSubImage2D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Ft(){try{i.texSubImage3D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ut(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ie(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Jt(){try{i.texStorage2D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function kt(){try{i.texStorage3D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Lt(){try{i.texImage2D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Pt(){try{i.texImage3D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Wt(W){V.equals(W)===!1&&(i.scissor(W.x,W.y,W.z,W.w),V.copy(W))}function ae(W){X.equals(W)===!1&&(i.viewport(W.x,W.y,W.z,W.w),X.copy(W))}function we(W,yt){let wt=f.get(yt);wt===void 0&&(wt=new WeakMap,f.set(yt,wt));let zt=wt.get(W);zt===void 0&&(zt=i.getUniformBlockIndex(yt,W.name),wt.set(W,zt))}function Xt(W,yt){let zt=f.get(yt).get(W);h.get(yt)!==zt&&(i.uniformBlockBinding(yt,zt,W.__bindingPointIndex),h.set(yt,zt))}function vt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),n===!0&&(i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},H=null,L={},d={},m=new WeakMap,x=[],g=null,p=!1,S=null,v=null,y=null,b=null,M=null,w=null,T=null,_=new It(0,0,0),E=0,A=!1,U=null,k=null,D=null,F=null,G=null,V.set(0,0,i.canvas.width,i.canvas.height),X.set(0,0,i.canvas.width,i.canvas.height),o.reset(),l.reset(),c.reset()}return{buffers:{color:o,depth:l,stencil:c},enable:ct,disable:ht,bindFramebuffer:Tt,drawBuffers:z,useProgram:rt,setBlending:tt,setMaterial:pt,setFlipSided:_t,setCullFace:R,setLineWidth:C,setPolygonOffset:q,setScissorTest:lt,activeTexture:at,bindTexture:st,unbindTexture:Et,compressedTexImage2D:ft,compressedTexImage3D:bt,texImage2D:Lt,texImage3D:Pt,updateUBOMapping:we,uniformBlockBinding:Xt,texStorage2D:Jt,texStorage3D:kt,texSubImage2D:Ct,texSubImage3D:Ft,compressedTexSubImage2D:ut,compressedTexSubImage3D:ie,scissor:Wt,viewport:ae,reset:vt}}function Ux(i,t,e,n,s,r,a){let o=s.isWebGL2,l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,f,u=new WeakMap,d=!1;try{d=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(R){}function m(R,C){return d?new OffscreenCanvas(R,C):ka("canvas")}function x(R,C,q,lt){let at=1;if((R.width>lt||R.height>lt)&&(at=lt/Math.max(R.width,R.height)),at<1||C===!0)if(typeof HTMLImageElement!="undefined"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&R instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&R instanceof ImageBitmap){let st=C?Yl:Math.floor,Et=st(at*R.width),ft=st(at*R.height);f===void 0&&(f=m(Et,ft));let bt=q?m(Et,ft):f;return bt.width=Et,bt.height=ft,bt.getContext("2d").drawImage(R,0,0,Et,ft),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+R.width+"x"+R.height+") to ("+Et+"x"+ft+")."),bt}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+R.width+"x"+R.height+")."),R;return R}function g(R){return of(R.width)&&of(R.height)}function p(R){return o?!1:R.wrapS!==On||R.wrapT!==On||R.minFilter!==nn&&R.minFilter!==Sn}function S(R,C){return R.generateMipmaps&&C&&R.minFilter!==nn&&R.minFilter!==Sn}function v(R){i.generateMipmap(R)}function y(R,C,q,lt,at=!1){if(o===!1)return C;if(R!==null){if(i[R]!==void 0)return i[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let st=C;if(C===i.RED&&(q===i.FLOAT&&(st=i.R32F),q===i.HALF_FLOAT&&(st=i.R16F),q===i.UNSIGNED_BYTE&&(st=i.R8)),C===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(st=i.R8UI),q===i.UNSIGNED_SHORT&&(st=i.R16UI),q===i.UNSIGNED_INT&&(st=i.R32UI),q===i.BYTE&&(st=i.R8I),q===i.SHORT&&(st=i.R16I),q===i.INT&&(st=i.R32I)),C===i.RG&&(q===i.FLOAT&&(st=i.RG32F),q===i.HALF_FLOAT&&(st=i.RG16F),q===i.UNSIGNED_BYTE&&(st=i.RG8)),C===i.RGBA){let Et=at?Oa:ge.getTransfer(lt);q===i.FLOAT&&(st=i.RGBA32F),q===i.HALF_FLOAT&&(st=i.RGBA16F),q===i.UNSIGNED_BYTE&&(st=Et===Me?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT_4_4_4_4&&(st=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(st=i.RGB5_A1)}return(st===i.R16F||st===i.R32F||st===i.RG16F||st===i.RG32F||st===i.RGBA16F||st===i.RGBA32F)&&t.get("EXT_color_buffer_float"),st}function b(R,C,q){return S(R,q)===!0||R.isFramebufferTexture&&R.minFilter!==nn&&R.minFilter!==Sn?Math.log2(Math.max(C.width,C.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?C.mipmaps.length:1}function M(R){return R===nn||R===Ch||R===nl?i.NEAREST:i.LINEAR}function w(R){let C=R.target;C.removeEventListener("dispose",w),_(C),C.isVideoTexture&&h.delete(C)}function T(R){let C=R.target;C.removeEventListener("dispose",T),A(C)}function _(R){let C=n.get(R);if(C.__webglInit===void 0)return;let q=R.source,lt=u.get(q);if(lt){let at=lt[C.__cacheKey];at.usedTimes--,at.usedTimes===0&&E(R),Object.keys(lt).length===0&&u.delete(q)}n.remove(R)}function E(R){let C=n.get(R);i.deleteTexture(C.__webglTexture);let q=R.source,lt=u.get(q);delete lt[C.__cacheKey],a.memory.textures--}function A(R){let C=R.texture,q=n.get(R),lt=n.get(C);if(lt.__webglTexture!==void 0&&(i.deleteTexture(lt.__webglTexture),a.memory.textures--),R.depthTexture&&R.depthTexture.dispose(),R.isWebGLCubeRenderTarget)for(let at=0;at<6;at++){if(Array.isArray(q.__webglFramebuffer[at]))for(let st=0;st<q.__webglFramebuffer[at].length;st++)i.deleteFramebuffer(q.__webglFramebuffer[at][st]);else i.deleteFramebuffer(q.__webglFramebuffer[at]);q.__webglDepthbuffer&&i.deleteRenderbuffer(q.__webglDepthbuffer[at])}else{if(Array.isArray(q.__webglFramebuffer))for(let at=0;at<q.__webglFramebuffer.length;at++)i.deleteFramebuffer(q.__webglFramebuffer[at]);else i.deleteFramebuffer(q.__webglFramebuffer);if(q.__webglDepthbuffer&&i.deleteRenderbuffer(q.__webglDepthbuffer),q.__webglMultisampledFramebuffer&&i.deleteFramebuffer(q.__webglMultisampledFramebuffer),q.__webglColorRenderbuffer)for(let at=0;at<q.__webglColorRenderbuffer.length;at++)q.__webglColorRenderbuffer[at]&&i.deleteRenderbuffer(q.__webglColorRenderbuffer[at]);q.__webglDepthRenderbuffer&&i.deleteRenderbuffer(q.__webglDepthRenderbuffer)}if(R.isWebGLMultipleRenderTargets)for(let at=0,st=C.length;at<st;at++){let Et=n.get(C[at]);Et.__webglTexture&&(i.deleteTexture(Et.__webglTexture),a.memory.textures--),n.remove(C[at])}n.remove(C),n.remove(R)}let U=0;function k(){U=0}function D(){let R=U;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),U+=1,R}function F(R){let C=[];return C.push(R.wrapS),C.push(R.wrapT),C.push(R.wrapR||0),C.push(R.magFilter),C.push(R.minFilter),C.push(R.anisotropy),C.push(R.internalFormat),C.push(R.format),C.push(R.type),C.push(R.generateMipmaps),C.push(R.premultiplyAlpha),C.push(R.flipY),C.push(R.unpackAlignment),C.push(R.colorSpace),C.join()}function G(R,C){let q=n.get(R);if(R.isVideoTexture&&pt(R),R.isRenderTargetTexture===!1&&R.version>0&&q.__version!==R.version){let lt=R.image;if(lt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(lt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{V(q,R,C);return}}e.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+C)}function Y(R,C){let q=n.get(R);if(R.version>0&&q.__version!==R.version){V(q,R,C);return}e.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+C)}function J(R,C){let q=n.get(R);if(R.version>0&&q.__version!==R.version){V(q,R,C);return}e.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+C)}function Q(R,C){let q=n.get(R);if(R.version>0&&q.__version!==R.version){X(q,R,C);return}e.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+C)}let N={[zi]:i.REPEAT,[On]:i.CLAMP_TO_EDGE,[Gl]:i.MIRRORED_REPEAT},H={[nn]:i.NEAREST,[Ch]:i.NEAREST_MIPMAP_NEAREST,[nl]:i.NEAREST_MIPMAP_LINEAR,[Sn]:i.LINEAR,[Rp]:i.LINEAR_MIPMAP_NEAREST,[br]:i.LINEAR_MIPMAP_LINEAR},L={[kp]:i.NEVER,[qp]:i.ALWAYS,[Hp]:i.LESS,[vu]:i.LEQUAL,[Vp]:i.EQUAL,[Xp]:i.GEQUAL,[Gp]:i.GREATER,[Wp]:i.NOTEQUAL};function I(R,C,q){if(q?(i.texParameteri(R,i.TEXTURE_WRAP_S,N[C.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,N[C.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,N[C.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,H[C.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,H[C.minFilter])):(i.texParameteri(R,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(R,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,i.CLAMP_TO_EDGE),(C.wrapS!==On||C.wrapT!==On)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),i.texParameteri(R,i.TEXTURE_MAG_FILTER,M(C.magFilter)),i.texParameteri(R,i.TEXTURE_MIN_FILTER,M(C.minFilter)),C.minFilter!==nn&&C.minFilter!==Sn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),C.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,L[C.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){let lt=t.get("EXT_texture_filter_anisotropic");if(C.magFilter===nn||C.minFilter!==nl&&C.minFilter!==br||C.type===Li&&t.has("OES_texture_float_linear")===!1||o===!1&&C.type===Bi&&t.has("OES_texture_half_float_linear")===!1)return;(C.anisotropy>1||n.get(C).__currentAnisotropy)&&(i.texParameterf(R,lt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy)}}function P(R,C){let q=!1;R.__webglInit===void 0&&(R.__webglInit=!0,C.addEventListener("dispose",w));let lt=C.source,at=u.get(lt);at===void 0&&(at={},u.set(lt,at));let st=F(C);if(st!==R.__cacheKey){at[st]===void 0&&(at[st]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,q=!0),at[st].usedTimes++;let Et=at[R.__cacheKey];Et!==void 0&&(at[R.__cacheKey].usedTimes--,Et.usedTimes===0&&E(C)),R.__cacheKey=st,R.__webglTexture=at[st].texture}return q}function V(R,C,q){let lt=i.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(lt=i.TEXTURE_2D_ARRAY),C.isData3DTexture&&(lt=i.TEXTURE_3D);let at=P(R,C),st=C.source;e.bindTexture(lt,R.__webglTexture,i.TEXTURE0+q);let Et=n.get(st);if(st.version!==Et.__version||at===!0){e.activeTexture(i.TEXTURE0+q);let ft=ge.getPrimaries(ge.workingColorSpace),bt=C.colorSpace===wn?null:ge.getPrimaries(C.colorSpace),Ct=C.colorSpace===wn||ft===bt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct);let Ft=p(C)&&g(C.image)===!1,ut=x(C.image,Ft,!1,s.maxTextureSize);ut=_t(C,ut);let ie=g(ut)||o,Jt=r.convert(C.format,C.colorSpace),kt=r.convert(C.type),Lt=y(C.internalFormat,Jt,kt,C.colorSpace,C.isVideoTexture);I(lt,C,ie);let Pt,Wt=C.mipmaps,ae=o&&C.isVideoTexture!==!0&&Lt!==gu,we=Et.__version===void 0||at===!0,Xt=b(C,ut,ie);if(C.isDepthTexture)Lt=i.DEPTH_COMPONENT,o?C.type===Li?Lt=i.DEPTH_COMPONENT32F:C.type===Ii?Lt=i.DEPTH_COMPONENT24:C.type===rs?Lt=i.DEPTH24_STENCIL8:Lt=i.DEPTH_COMPONENT16:C.type===Li&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),C.format===as&&Lt===i.DEPTH_COMPONENT&&C.type!==Uc&&C.type!==Ii&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),C.type=Ii,kt=r.convert(C.type)),C.format===Ys&&Lt===i.DEPTH_COMPONENT&&(Lt=i.DEPTH_STENCIL,C.type!==rs&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),C.type=rs,kt=r.convert(C.type))),we&&(ae?e.texStorage2D(i.TEXTURE_2D,1,Lt,ut.width,ut.height):e.texImage2D(i.TEXTURE_2D,0,Lt,ut.width,ut.height,0,Jt,kt,null));else if(C.isDataTexture)if(Wt.length>0&&ie){ae&&we&&e.texStorage2D(i.TEXTURE_2D,Xt,Lt,Wt[0].width,Wt[0].height);for(let vt=0,W=Wt.length;vt<W;vt++)Pt=Wt[vt],ae?e.texSubImage2D(i.TEXTURE_2D,vt,0,0,Pt.width,Pt.height,Jt,kt,Pt.data):e.texImage2D(i.TEXTURE_2D,vt,Lt,Pt.width,Pt.height,0,Jt,kt,Pt.data);C.generateMipmaps=!1}else ae?(we&&e.texStorage2D(i.TEXTURE_2D,Xt,Lt,ut.width,ut.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,ut.width,ut.height,Jt,kt,ut.data)):e.texImage2D(i.TEXTURE_2D,0,Lt,ut.width,ut.height,0,Jt,kt,ut.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){ae&&we&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Xt,Lt,Wt[0].width,Wt[0].height,ut.depth);for(let vt=0,W=Wt.length;vt<W;vt++)Pt=Wt[vt],C.format!==Fn?Jt!==null?ae?e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,vt,0,0,0,Pt.width,Pt.height,ut.depth,Jt,Pt.data,0,0):e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,vt,Lt,Pt.width,Pt.height,ut.depth,0,Pt.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ae?e.texSubImage3D(i.TEXTURE_2D_ARRAY,vt,0,0,0,Pt.width,Pt.height,ut.depth,Jt,kt,Pt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,vt,Lt,Pt.width,Pt.height,ut.depth,0,Jt,kt,Pt.data)}else{ae&&we&&e.texStorage2D(i.TEXTURE_2D,Xt,Lt,Wt[0].width,Wt[0].height);for(let vt=0,W=Wt.length;vt<W;vt++)Pt=Wt[vt],C.format!==Fn?Jt!==null?ae?e.compressedTexSubImage2D(i.TEXTURE_2D,vt,0,0,Pt.width,Pt.height,Jt,Pt.data):e.compressedTexImage2D(i.TEXTURE_2D,vt,Lt,Pt.width,Pt.height,0,Pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ae?e.texSubImage2D(i.TEXTURE_2D,vt,0,0,Pt.width,Pt.height,Jt,kt,Pt.data):e.texImage2D(i.TEXTURE_2D,vt,Lt,Pt.width,Pt.height,0,Jt,kt,Pt.data)}else if(C.isDataArrayTexture)ae?(we&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Xt,Lt,ut.width,ut.height,ut.depth),e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ut.width,ut.height,ut.depth,Jt,kt,ut.data)):e.texImage3D(i.TEXTURE_2D_ARRAY,0,Lt,ut.width,ut.height,ut.depth,0,Jt,kt,ut.data);else if(C.isData3DTexture)ae?(we&&e.texStorage3D(i.TEXTURE_3D,Xt,Lt,ut.width,ut.height,ut.depth),e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ut.width,ut.height,ut.depth,Jt,kt,ut.data)):e.texImage3D(i.TEXTURE_3D,0,Lt,ut.width,ut.height,ut.depth,0,Jt,kt,ut.data);else if(C.isFramebufferTexture){if(we)if(ae)e.texStorage2D(i.TEXTURE_2D,Xt,Lt,ut.width,ut.height);else{let vt=ut.width,W=ut.height;for(let yt=0;yt<Xt;yt++)e.texImage2D(i.TEXTURE_2D,yt,Lt,vt,W,0,Jt,kt,null),vt>>=1,W>>=1}}else if(Wt.length>0&&ie){ae&&we&&e.texStorage2D(i.TEXTURE_2D,Xt,Lt,Wt[0].width,Wt[0].height);for(let vt=0,W=Wt.length;vt<W;vt++)Pt=Wt[vt],ae?e.texSubImage2D(i.TEXTURE_2D,vt,0,0,Jt,kt,Pt):e.texImage2D(i.TEXTURE_2D,vt,Lt,Jt,kt,Pt);C.generateMipmaps=!1}else ae?(we&&e.texStorage2D(i.TEXTURE_2D,Xt,Lt,ut.width,ut.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,Jt,kt,ut)):e.texImage2D(i.TEXTURE_2D,0,Lt,Jt,kt,ut);S(C,ie)&&v(lt),Et.__version=st.version,C.onUpdate&&C.onUpdate(C)}R.__version=C.version}function X(R,C,q){if(C.image.length!==6)return;let lt=P(R,C),at=C.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+q);let st=n.get(at);if(at.version!==st.__version||lt===!0){e.activeTexture(i.TEXTURE0+q);let Et=ge.getPrimaries(ge.workingColorSpace),ft=C.colorSpace===wn?null:ge.getPrimaries(C.colorSpace),bt=C.colorSpace===wn||Et===ft?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,bt);let Ct=C.isCompressedTexture||C.image[0].isCompressedTexture,Ft=C.image[0]&&C.image[0].isDataTexture,ut=[];for(let vt=0;vt<6;vt++)!Ct&&!Ft?ut[vt]=x(C.image[vt],!1,!0,s.maxCubemapSize):ut[vt]=Ft?C.image[vt].image:C.image[vt],ut[vt]=_t(C,ut[vt]);let ie=ut[0],Jt=g(ie)||o,kt=r.convert(C.format,C.colorSpace),Lt=r.convert(C.type),Pt=y(C.internalFormat,kt,Lt,C.colorSpace),Wt=o&&C.isVideoTexture!==!0,ae=st.__version===void 0||lt===!0,we=b(C,ie,Jt);I(i.TEXTURE_CUBE_MAP,C,Jt);let Xt;if(Ct){Wt&&ae&&e.texStorage2D(i.TEXTURE_CUBE_MAP,we,Pt,ie.width,ie.height);for(let vt=0;vt<6;vt++){Xt=ut[vt].mipmaps;for(let W=0;W<Xt.length;W++){let yt=Xt[W];C.format!==Fn?kt!==null?Wt?e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,W,0,0,yt.width,yt.height,kt,yt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,W,Pt,yt.width,yt.height,0,yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Wt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,W,0,0,yt.width,yt.height,kt,Lt,yt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,W,Pt,yt.width,yt.height,0,kt,Lt,yt.data)}}}else{Xt=C.mipmaps,Wt&&ae&&(Xt.length>0&&we++,e.texStorage2D(i.TEXTURE_CUBE_MAP,we,Pt,ut[0].width,ut[0].height));for(let vt=0;vt<6;vt++)if(Ft){Wt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,ut[vt].width,ut[vt].height,kt,Lt,ut[vt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,Pt,ut[vt].width,ut[vt].height,0,kt,Lt,ut[vt].data);for(let W=0;W<Xt.length;W++){let wt=Xt[W].image[vt].image;Wt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,W+1,0,0,wt.width,wt.height,kt,Lt,wt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,W+1,Pt,wt.width,wt.height,0,kt,Lt,wt.data)}}else{Wt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,kt,Lt,ut[vt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,Pt,kt,Lt,ut[vt]);for(let W=0;W<Xt.length;W++){let yt=Xt[W];Wt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,W+1,0,0,kt,Lt,yt.image[vt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,W+1,Pt,kt,Lt,yt.image[vt])}}}S(C,Jt)&&v(i.TEXTURE_CUBE_MAP),st.__version=at.version,C.onUpdate&&C.onUpdate(C)}R.__version=C.version}function $(R,C,q,lt,at,st){let Et=r.convert(q.format,q.colorSpace),ft=r.convert(q.type),bt=y(q.internalFormat,Et,ft,q.colorSpace);if(!n.get(C).__hasExternalTextures){let Ft=Math.max(1,C.width>>st),ut=Math.max(1,C.height>>st);at===i.TEXTURE_3D||at===i.TEXTURE_2D_ARRAY?e.texImage3D(at,st,bt,Ft,ut,C.depth,0,Et,ft,null):e.texImage2D(at,st,bt,Ft,ut,0,Et,ft,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),tt(C)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,lt,at,n.get(q).__webglTexture,0,ot(C)):(at===i.TEXTURE_2D||at>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&at<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,lt,at,n.get(q).__webglTexture,st),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Z(R,C,q){if(i.bindRenderbuffer(i.RENDERBUFFER,R),C.depthBuffer&&!C.stencilBuffer){let lt=o===!0?i.DEPTH_COMPONENT24:i.DEPTH_COMPONENT16;if(q||tt(C)){let at=C.depthTexture;at&&at.isDepthTexture&&(at.type===Li?lt=i.DEPTH_COMPONENT32F:at.type===Ii&&(lt=i.DEPTH_COMPONENT24));let st=ot(C);tt(C)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,st,lt,C.width,C.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,st,lt,C.width,C.height)}else i.renderbufferStorage(i.RENDERBUFFER,lt,C.width,C.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,R)}else if(C.depthBuffer&&C.stencilBuffer){let lt=ot(C);q&&tt(C)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,lt,i.DEPTH24_STENCIL8,C.width,C.height):tt(C)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,lt,i.DEPTH24_STENCIL8,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,R)}else{let lt=C.isWebGLMultipleRenderTargets===!0?C.texture:[C.texture];for(let at=0;at<lt.length;at++){let st=lt[at],Et=r.convert(st.format,st.colorSpace),ft=r.convert(st.type),bt=y(st.internalFormat,Et,ft,st.colorSpace),Ct=ot(C);q&&tt(C)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ct,bt,C.width,C.height):tt(C)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ct,bt,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,bt,C.width,C.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ct(R,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(C.depthTexture).__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),G(C.depthTexture,0);let lt=n.get(C.depthTexture).__webglTexture,at=ot(C);if(C.depthTexture.format===as)tt(C)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,lt,0,at):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,lt,0);else if(C.depthTexture.format===Ys)tt(C)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,lt,0,at):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,lt,0);else throw new Error("Unknown depthTexture format")}function ht(R){let C=n.get(R),q=R.isWebGLCubeRenderTarget===!0;if(R.depthTexture&&!C.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");ct(C.__webglFramebuffer,R)}else if(q){C.__webglDepthbuffer=[];for(let lt=0;lt<6;lt++)e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[lt]),C.__webglDepthbuffer[lt]=i.createRenderbuffer(),Z(C.__webglDepthbuffer[lt],R,!1)}else e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer=i.createRenderbuffer(),Z(C.__webglDepthbuffer,R,!1);e.bindFramebuffer(i.FRAMEBUFFER,null)}function Tt(R,C,q){let lt=n.get(R);C!==void 0&&$(lt.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&ht(R)}function z(R){let C=R.texture,q=n.get(R),lt=n.get(C);R.addEventListener("dispose",T),R.isWebGLMultipleRenderTargets!==!0&&(lt.__webglTexture===void 0&&(lt.__webglTexture=i.createTexture()),lt.__version=C.version,a.memory.textures++);let at=R.isWebGLCubeRenderTarget===!0,st=R.isWebGLMultipleRenderTargets===!0,Et=g(R)||o;if(at){q.__webglFramebuffer=[];for(let ft=0;ft<6;ft++)if(o&&C.mipmaps&&C.mipmaps.length>0){q.__webglFramebuffer[ft]=[];for(let bt=0;bt<C.mipmaps.length;bt++)q.__webglFramebuffer[ft][bt]=i.createFramebuffer()}else q.__webglFramebuffer[ft]=i.createFramebuffer()}else{if(o&&C.mipmaps&&C.mipmaps.length>0){q.__webglFramebuffer=[];for(let ft=0;ft<C.mipmaps.length;ft++)q.__webglFramebuffer[ft]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(st)if(s.drawBuffers){let ft=R.texture;for(let bt=0,Ct=ft.length;bt<Ct;bt++){let Ft=n.get(ft[bt]);Ft.__webglTexture===void 0&&(Ft.__webglTexture=i.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&R.samples>0&&tt(R)===!1){let ft=st?C:[C];q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let bt=0;bt<ft.length;bt++){let Ct=ft[bt];q.__webglColorRenderbuffer[bt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[bt]);let Ft=r.convert(Ct.format,Ct.colorSpace),ut=r.convert(Ct.type),ie=y(Ct.internalFormat,Ft,ut,Ct.colorSpace,R.isXRRenderTarget===!0),Jt=ot(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,Jt,ie,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,q.__webglColorRenderbuffer[bt])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),Z(q.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(at){e.bindTexture(i.TEXTURE_CUBE_MAP,lt.__webglTexture),I(i.TEXTURE_CUBE_MAP,C,Et);for(let ft=0;ft<6;ft++)if(o&&C.mipmaps&&C.mipmaps.length>0)for(let bt=0;bt<C.mipmaps.length;bt++)$(q.__webglFramebuffer[ft][bt],R,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,bt);else $(q.__webglFramebuffer[ft],R,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0);S(C,Et)&&v(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(st){let ft=R.texture;for(let bt=0,Ct=ft.length;bt<Ct;bt++){let Ft=ft[bt],ut=n.get(Ft);e.bindTexture(i.TEXTURE_2D,ut.__webglTexture),I(i.TEXTURE_2D,Ft,Et),$(q.__webglFramebuffer,R,Ft,i.COLOR_ATTACHMENT0+bt,i.TEXTURE_2D,0),S(Ft,Et)&&v(i.TEXTURE_2D)}e.unbindTexture()}else{let ft=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(o?ft=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(ft,lt.__webglTexture),I(ft,C,Et),o&&C.mipmaps&&C.mipmaps.length>0)for(let bt=0;bt<C.mipmaps.length;bt++)$(q.__webglFramebuffer[bt],R,C,i.COLOR_ATTACHMENT0,ft,bt);else $(q.__webglFramebuffer,R,C,i.COLOR_ATTACHMENT0,ft,0);S(C,Et)&&v(ft),e.unbindTexture()}R.depthBuffer&&ht(R)}function rt(R){let C=g(R)||o,q=R.isWebGLMultipleRenderTargets===!0?R.texture:[R.texture];for(let lt=0,at=q.length;lt<at;lt++){let st=q[lt];if(S(st,C)){let Et=R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,ft=n.get(st).__webglTexture;e.bindTexture(Et,ft),v(Et),e.unbindTexture()}}}function j(R){if(o&&R.samples>0&&tt(R)===!1){let C=R.isWebGLMultipleRenderTargets?R.texture:[R.texture],q=R.width,lt=R.height,at=i.COLOR_BUFFER_BIT,st=[],Et=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=n.get(R),bt=R.isWebGLMultipleRenderTargets===!0;if(bt)for(let Ct=0;Ct<C.length;Ct++)e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ft.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ft.__webglFramebuffer);for(let Ct=0;Ct<C.length;Ct++){st.push(i.COLOR_ATTACHMENT0+Ct),R.depthBuffer&&st.push(Et);let Ft=ft.__ignoreDepthValues!==void 0?ft.__ignoreDepthValues:!1;if(Ft===!1&&(R.depthBuffer&&(at|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&(at|=i.STENCIL_BUFFER_BIT)),bt&&i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ft.__webglColorRenderbuffer[Ct]),Ft===!0&&(i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[Et]),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[Et])),bt){let ut=n.get(C[Ct]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ut,0)}i.blitFramebuffer(0,0,q,lt,0,0,q,lt,at,i.NEAREST),c&&i.invalidateFramebuffer(i.READ_FRAMEBUFFER,st)}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),bt)for(let Ct=0;Ct<C.length;Ct++){e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.RENDERBUFFER,ft.__webglColorRenderbuffer[Ct]);let Ft=n.get(C[Ct]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.TEXTURE_2D,Ft,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ft.__webglMultisampledFramebuffer)}}function ot(R){return Math.min(s.maxSamples,R.samples)}function tt(R){let C=n.get(R);return o&&R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function pt(R){let C=a.render.frame;h.get(R)!==C&&(h.set(R,C),R.update())}function _t(R,C){let q=R.colorSpace,lt=R.format,at=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||R.format===Xl||q!==di&&q!==wn&&(ge.getTransfer(q)===Me?o===!1?t.has("EXT_sRGB")===!0&&lt===Fn?(R.format=Xl,R.minFilter=Sn,R.generateMipmaps=!1):C=Ha.sRGBToLinear(C):(lt!==Fn||at!==Oi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),C}this.allocateTextureUnit=D,this.resetTextureUnits=k,this.setTexture2D=G,this.setTexture2DArray=Y,this.setTexture3D=J,this.setTextureCube=Q,this.rebindTextures=Tt,this.setupRenderTarget=z,this.updateRenderTargetMipmap=rt,this.updateMultisampleRenderTarget=j,this.setupDepthRenderbuffer=ht,this.setupFrameBufferTexture=$,this.useMultisampledRTT=tt}function Nx(i,t,e){let n=e.isWebGL2;function s(r,a=wn){let o,l=ge.getTransfer(a);if(r===Oi)return i.UNSIGNED_BYTE;if(r===fu)return i.UNSIGNED_SHORT_4_4_4_4;if(r===uu)return i.UNSIGNED_SHORT_5_5_5_1;if(r===Cp)return i.BYTE;if(r===Pp)return i.SHORT;if(r===Uc)return i.UNSIGNED_SHORT;if(r===hu)return i.INT;if(r===Ii)return i.UNSIGNED_INT;if(r===Li)return i.FLOAT;if(r===Bi)return n?i.HALF_FLOAT:(o=t.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(r===Ip)return i.ALPHA;if(r===Fn)return i.RGBA;if(r===Lp)return i.LUMINANCE;if(r===Dp)return i.LUMINANCE_ALPHA;if(r===as)return i.DEPTH_COMPONENT;if(r===Ys)return i.DEPTH_STENCIL;if(r===Xl)return o=t.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(r===Up)return i.RED;if(r===du)return i.RED_INTEGER;if(r===Np)return i.RG;if(r===pu)return i.RG_INTEGER;if(r===mu)return i.RGBA_INTEGER;if(r===il||r===sl||r===rl||r===al)if(l===Me)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(r===il)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===sl)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===rl)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===al)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===il)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===sl)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===rl)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===al)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Ph||r===Ih||r===Lh||r===Dh)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===Ph)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Ih)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Lh)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Dh)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===gu)return o=t.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===Uh||r===Nh)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(r===Uh)return l===Me?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(r===Nh)return l===Me?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Oh||r===Fh||r===zh||r===Bh||r===kh||r===Hh||r===Vh||r===Gh||r===Wh||r===Xh||r===qh||r===Yh||r===$h||r===Zh)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(r===Oh)return l===Me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Fh)return l===Me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===zh)return l===Me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Bh)return l===Me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===kh)return l===Me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Hh)return l===Me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Vh)return l===Me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Gh)return l===Me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Wh)return l===Me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Xh)return l===Me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===qh)return l===Me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Yh)return l===Me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===$h)return l===Me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Zh)return l===Me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===ol||r===Qh||r===Jh)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(r===ol)return l===Me?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Qh)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Jh)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Op||r===Kh||r===jh||r===tf)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(r===ol)return o.COMPRESSED_RED_RGTC1_EXT;if(r===Kh)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===jh)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===tf)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===rs?n?i.UNSIGNED_INT_24_8:(o=t.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):i[r]!==void 0?i[r]:null}return{convert:s}}var ac=class extends Ke{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},sn=class extends Ae{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ox={type:"move"},vr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new sn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new sn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new sn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,n),p=this._getHandJoint(c,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,m=.005;c.inputState.pinching&&u>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ox)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new sn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},oc=class extends ki{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,m=null,x=e.getContextAttributes(),g=null,p=null,S=[],v=[],y=new dt,b=null,M=new Ke;M.layers.enable(1),M.viewport=new Ye;let w=new Ke;w.layers.enable(2),w.viewport=new Ye;let T=[M,w],_=new ac;_.layers.enable(1),_.layers.enable(2);let E=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(I){let P=S[I];return P===void 0&&(P=new vr,S[I]=P),P.getTargetRaySpace()},this.getControllerGrip=function(I){let P=S[I];return P===void 0&&(P=new vr,S[I]=P),P.getGripSpace()},this.getHand=function(I){let P=S[I];return P===void 0&&(P=new vr,S[I]=P),P.getHandSpace()};function U(I){let P=v.indexOf(I.inputSource);if(P===-1)return;let V=S[P];V!==void 0&&(V.update(I.inputSource,I.frame,c||a),V.dispatchEvent({type:I.type,data:I.inputSource}))}function k(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",D);for(let I=0;I<S.length;I++){let P=v[I];P!==null&&(v[I]=null,S[I].disconnect(P))}E=null,A=null,t.setRenderTarget(g),d=null,u=null,f=null,s=null,p=null,L.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(y.width,y.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(I){r=I,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(I){o=I,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(I){c=I},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(I){if(s=I,s!==null){if(g=t.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",k),s.addEventListener("inputsourceschange",D),x.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(y),s.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let P={antialias:s.renderState.layers===void 0?x.antialias:!0,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,P),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),p=new pn(d.framebufferWidth,d.framebufferHeight,{format:Fn,type:Oi,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil})}else{let P=null,V=null,X=null;x.depth&&(X=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,P=x.stencil?Ys:as,V=x.stencil?rs:Ii);let $={colorFormat:e.RGBA8,depthFormat:X,scaleFactor:r};f=new XRWebGLBinding(s,e),u=f.createProjectionLayer($),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),p=new pn(u.textureWidth,u.textureHeight,{format:Fn,type:Oi,depthTexture:new Qa(u.textureWidth,u.textureHeight,V,void 0,void 0,void 0,void 0,void 0,void 0,P),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0});let Z=t.properties.get(p);Z.__ignoreDepthValues=u.ignoreDepthValues}p.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),L.setContext(s),L.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function D(I){for(let P=0;P<I.removed.length;P++){let V=I.removed[P],X=v.indexOf(V);X>=0&&(v[X]=null,S[X].disconnect(V))}for(let P=0;P<I.added.length;P++){let V=I.added[P],X=v.indexOf(V);if(X===-1){for(let Z=0;Z<S.length;Z++)if(Z>=v.length){v.push(V),X=Z;break}else if(v[Z]===null){v[Z]=V,X=Z;break}if(X===-1)break}let $=S[X];$&&$.connect(V)}}let F=new B,G=new B;function Y(I,P,V){F.setFromMatrixPosition(P.matrixWorld),G.setFromMatrixPosition(V.matrixWorld);let X=F.distanceTo(G),$=P.projectionMatrix.elements,Z=V.projectionMatrix.elements,ct=$[14]/($[10]-1),ht=$[14]/($[10]+1),Tt=($[9]+1)/$[5],z=($[9]-1)/$[5],rt=($[8]-1)/$[0],j=(Z[8]+1)/Z[0],ot=ct*rt,tt=ct*j,pt=X/(-rt+j),_t=pt*-rt;P.matrixWorld.decompose(I.position,I.quaternion,I.scale),I.translateX(_t),I.translateZ(pt),I.matrixWorld.compose(I.position,I.quaternion,I.scale),I.matrixWorldInverse.copy(I.matrixWorld).invert();let R=ct+pt,C=ht+pt,q=ot-_t,lt=tt+(X-_t),at=Tt*ht/C*R,st=z*ht/C*R;I.projectionMatrix.makePerspective(q,lt,at,st,R,C),I.projectionMatrixInverse.copy(I.projectionMatrix).invert()}function J(I,P){P===null?I.matrixWorld.copy(I.matrix):I.matrixWorld.multiplyMatrices(P.matrixWorld,I.matrix),I.matrixWorldInverse.copy(I.matrixWorld).invert()}this.updateCamera=function(I){if(s===null)return;_.near=w.near=M.near=I.near,_.far=w.far=M.far=I.far,(E!==_.near||A!==_.far)&&(s.updateRenderState({depthNear:_.near,depthFar:_.far}),E=_.near,A=_.far);let P=I.parent,V=_.cameras;J(_,P);for(let X=0;X<V.length;X++)J(V[X],P);V.length===2?Y(_,M,w):_.projectionMatrix.copy(M.projectionMatrix),Q(I,_,P)};function Q(I,P,V){V===null?I.matrix.copy(P.matrixWorld):(I.matrix.copy(V.matrixWorld),I.matrix.invert(),I.matrix.multiply(P.matrixWorld)),I.matrix.decompose(I.position,I.quaternion,I.scale),I.updateMatrixWorld(!0),I.projectionMatrix.copy(P.projectionMatrix),I.projectionMatrixInverse.copy(P.projectionMatrixInverse),I.isPerspectiveCamera&&(I.fov=ql*2*Math.atan(1/I.projectionMatrix.elements[5]),I.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(I){l=I,u!==null&&(u.fixedFoveation=I),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=I)};let N=null;function H(I,P){if(h=P.getViewerPose(c||a),m=P,h!==null){let V=h.views;d!==null&&(t.setRenderTargetFramebuffer(p,d.framebuffer),t.setRenderTarget(p));let X=!1;V.length!==_.cameras.length&&(_.cameras.length=0,X=!0);for(let $=0;$<V.length;$++){let Z=V[$],ct=null;if(d!==null)ct=d.getViewport(Z);else{let Tt=f.getViewSubImage(u,Z);ct=Tt.viewport,$===0&&(t.setRenderTargetTextures(p,Tt.colorTexture,u.ignoreDepthValues?void 0:Tt.depthStencilTexture),t.setRenderTarget(p))}let ht=T[$];ht===void 0&&(ht=new Ke,ht.layers.enable($),ht.viewport=new Ye,T[$]=ht),ht.matrix.fromArray(Z.transform.matrix),ht.matrix.decompose(ht.position,ht.quaternion,ht.scale),ht.projectionMatrix.fromArray(Z.projectionMatrix),ht.projectionMatrixInverse.copy(ht.projectionMatrix).invert(),ht.viewport.set(ct.x,ct.y,ct.width,ct.height),$===0&&(_.matrix.copy(ht.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),X===!0&&_.cameras.push(ht)}}for(let V=0;V<S.length;V++){let X=v[V],$=S[V];X!==null&&$!==void 0&&$.update(X,P,c||a)}N&&N(I,P),P.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:P}),m=null}let L=new Su;L.setAnimationLoop(H),this.setAnimationLoop=function(I){N=I},this.dispose=function(){}}};function Fx(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,bu(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,S,v,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),f(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),u(g,p),p.isMeshPhysicalMaterial&&d(g,p,y)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,S,v):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===je&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===je&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let S=t.get(p).envMap;if(S&&(g.envMap.value=S,g.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap){g.lightMap.value=p.lightMap;let v=i._useLegacyLights===!0?Math.PI:1;g.lightMapIntensity.value=p.lightMapIntensity*v,e(p.lightMap,g.lightMapTransform)}p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,S,v){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*S,g.scale.value=v*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function f(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function u(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),t.get(p).envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,S){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===je&&g.clearcoatNormalScale.value.negate())),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=S.texture,g.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let S=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(S.matrixWorld),g.nearDistance.value=S.shadow.camera.near,g.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function zx(i,t,e,n){let s={},r={},a=[],o=e.isWebGL2?i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(S,v){let y=v.program;n.uniformBlockBinding(S,y)}function c(S,v){let y=s[S.id];y===void 0&&(m(S),y=h(S),s[S.id]=y,S.addEventListener("dispose",g));let b=v.program;n.updateUBOMapping(S,b);let M=t.render.frame;r[S.id]!==M&&(u(S),r[S.id]=M)}function h(S){let v=f();S.__bindingPointIndex=v;let y=i.createBuffer(),b=S.__size,M=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,b,M),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,y),y}function f(){for(let S=0;S<o;S++)if(a.indexOf(S)===-1)return a.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(S){let v=s[S.id],y=S.uniforms,b=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let M=0,w=y.length;M<w;M++){let T=Array.isArray(y[M])?y[M]:[y[M]];for(let _=0,E=T.length;_<E;_++){let A=T[_];if(d(A,M,_,b)===!0){let U=A.__offset,k=Array.isArray(A.value)?A.value:[A.value],D=0;for(let F=0;F<k.length;F++){let G=k[F],Y=x(G);typeof G=="number"||typeof G=="boolean"?(A.__data[0]=G,i.bufferSubData(i.UNIFORM_BUFFER,U+D,A.__data)):G.isMatrix3?(A.__data[0]=G.elements[0],A.__data[1]=G.elements[1],A.__data[2]=G.elements[2],A.__data[3]=0,A.__data[4]=G.elements[3],A.__data[5]=G.elements[4],A.__data[6]=G.elements[5],A.__data[7]=0,A.__data[8]=G.elements[6],A.__data[9]=G.elements[7],A.__data[10]=G.elements[8],A.__data[11]=0):(G.toArray(A.__data,D),D+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,U,A.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(S,v,y,b){let M=S.value,w=v+"_"+y;if(b[w]===void 0)return typeof M=="number"||typeof M=="boolean"?b[w]=M:b[w]=M.clone(),!0;{let T=b[w];if(typeof M=="number"||typeof M=="boolean"){if(T!==M)return b[w]=M,!0}else if(T.equals(M)===!1)return T.copy(M),!0}return!1}function m(S){let v=S.uniforms,y=0,b=16;for(let w=0,T=v.length;w<T;w++){let _=Array.isArray(v[w])?v[w]:[v[w]];for(let E=0,A=_.length;E<A;E++){let U=_[E],k=Array.isArray(U.value)?U.value:[U.value];for(let D=0,F=k.length;D<F;D++){let G=k[D],Y=x(G),J=y%b;J!==0&&b-J<Y.boundary&&(y+=b-J),U.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=y,y+=Y.storage}}}let M=y%b;return M>0&&(y+=b-M),S.__size=y,S.__cache={},this}function x(S){let v={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(v.boundary=4,v.storage=4):S.isVector2?(v.boundary=8,v.storage=8):S.isVector3||S.isColor?(v.boundary=16,v.storage=12):S.isVector4?(v.boundary=16,v.storage=16):S.isMatrix3?(v.boundary=48,v.storage=48):S.isMatrix4?(v.boundary=64,v.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),v}function g(S){let v=S.target;v.removeEventListener("dispose",g);let y=a.indexOf(v.__bindingPointIndex);a.splice(y,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(let S in s)i.deleteBuffer(s[S]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}var Er=class{constructor(t={}){let{canvas:e=$p(),context:n=null,depth:s=!0,stencil:r=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1}=t;this.isWebGLRenderer=!0;let u;n!==null?u=n.getContextAttributes().alpha:u=a;let d=new Uint32Array(4),m=new Int32Array(4),x=null,g=null,p=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ce,this._useLegacyLights=!1,this.toneMapping=Ni,this.toneMappingExposure=1;let v=this,y=!1,b=0,M=0,w=null,T=-1,_=null,E=new Ye,A=new Ye,U=null,k=new It(0),D=0,F=e.width,G=e.height,Y=1,J=null,Q=null,N=new Ye(0,0,F,G),H=new Ye(0,0,F,G),L=!1,I=new wr,P=!1,V=!1,X=null,$=new oe,Z=new dt,ct=new B,ht={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Tt(){return w===null?Y:1}let z=n;function rt(O,K){for(let nt=0;nt<O.length;nt++){let it=O[nt],et=e.getContext(it,K);if(et!==null)return et}return null}try{let O={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r160"),e.addEventListener("webglcontextlost",vt,!1),e.addEventListener("webglcontextrestored",W,!1),e.addEventListener("webglcontextcreationerror",yt,!1),z===null){let K=["webgl2","webgl","experimental-webgl"];if(v.isWebGL1Renderer===!0&&K.shift(),z=rt(K,O),z===null)throw rt(K)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext!="undefined"&&z instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),z.getShaderPrecisionFormat===void 0&&(z.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(O){throw console.error("THREE.WebGLRenderer: "+O.message),O}let j,ot,tt,pt,_t,R,C,q,lt,at,st,Et,ft,bt,Ct,Ft,ut,ie,Jt,kt,Lt,Pt,Wt,ae;function we(){j=new i1(z),ot=new Jg(z,j,t),j.init(ot),Pt=new Nx(z,j,ot),tt=new Dx(z,j,ot),pt=new a1(z),_t=new Mx,R=new Ux(z,j,tt,_t,ot,Pt,pt),C=new jg(v),q=new n1(v),lt=new p0(z,ot),Wt=new Zg(z,j,lt,ot),at=new s1(z,lt,pt,Wt),st=new h1(z,at,lt,pt),Jt=new c1(z,ot,R),Ft=new Kg(_t),Et=new yx(v,C,q,j,ot,Wt,Ft),ft=new Fx(v,_t),bt=new Sx,Ct=new Cx(j,ot),ie=new $g(v,C,q,tt,st,u,l),ut=new Lx(v,st,ot),ae=new zx(z,pt,ot,tt),kt=new Qg(z,j,pt,ot),Lt=new r1(z,j,pt,ot),pt.programs=Et.programs,v.capabilities=ot,v.extensions=j,v.properties=_t,v.renderLists=bt,v.shadowMap=ut,v.state=tt,v.info=pt}we();let Xt=new oc(v,z);this.xr=Xt,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let O=j.get("WEBGL_lose_context");O&&O.loseContext()},this.forceContextRestore=function(){let O=j.get("WEBGL_lose_context");O&&O.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(O){O!==void 0&&(Y=O,this.setSize(F,G,!1))},this.getSize=function(O){return O.set(F,G)},this.setSize=function(O,K,nt=!0){if(Xt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=O,G=K,e.width=Math.floor(O*Y),e.height=Math.floor(K*Y),nt===!0&&(e.style.width=O+"px",e.style.height=K+"px"),this.setViewport(0,0,O,K)},this.getDrawingBufferSize=function(O){return O.set(F*Y,G*Y).floor()},this.setDrawingBufferSize=function(O,K,nt){F=O,G=K,Y=nt,e.width=Math.floor(O*nt),e.height=Math.floor(K*nt),this.setViewport(0,0,O,K)},this.getCurrentViewport=function(O){return O.copy(E)},this.getViewport=function(O){return O.copy(N)},this.setViewport=function(O,K,nt,it){O.isVector4?N.set(O.x,O.y,O.z,O.w):N.set(O,K,nt,it),tt.viewport(E.copy(N).multiplyScalar(Y).floor())},this.getScissor=function(O){return O.copy(H)},this.setScissor=function(O,K,nt,it){O.isVector4?H.set(O.x,O.y,O.z,O.w):H.set(O,K,nt,it),tt.scissor(A.copy(H).multiplyScalar(Y).floor())},this.getScissorTest=function(){return L},this.setScissorTest=function(O){tt.setScissorTest(L=O)},this.setOpaqueSort=function(O){J=O},this.setTransparentSort=function(O){Q=O},this.getClearColor=function(O){return O.copy(ie.getClearColor())},this.setClearColor=function(){ie.setClearColor.apply(ie,arguments)},this.getClearAlpha=function(){return ie.getClearAlpha()},this.setClearAlpha=function(){ie.setClearAlpha.apply(ie,arguments)},this.clear=function(O=!0,K=!0,nt=!0){let it=0;if(O){let et=!1;if(w!==null){let Rt=w.texture.format;et=Rt===mu||Rt===pu||Rt===du}if(et){let Rt=w.texture.type,Dt=Rt===Oi||Rt===Ii||Rt===Uc||Rt===rs||Rt===fu||Rt===uu,Bt=ie.getClearColor(),Ht=ie.getClearAlpha(),Kt=Bt.r,Yt=Bt.g,Zt=Bt.b;Dt?(d[0]=Kt,d[1]=Yt,d[2]=Zt,d[3]=Ht,z.clearBufferuiv(z.COLOR,0,d)):(m[0]=Kt,m[1]=Yt,m[2]=Zt,m[3]=Ht,z.clearBufferiv(z.COLOR,0,m))}else it|=z.COLOR_BUFFER_BIT}K&&(it|=z.DEPTH_BUFFER_BIT),nt&&(it|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(it)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",vt,!1),e.removeEventListener("webglcontextrestored",W,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),bt.dispose(),Ct.dispose(),_t.dispose(),C.dispose(),q.dispose(),st.dispose(),Wt.dispose(),ae.dispose(),Et.dispose(),Xt.dispose(),Xt.removeEventListener("sessionstart",We),Xt.removeEventListener("sessionend",pe),X&&(X.dispose(),X=null),Le.stop()};function vt(O){O.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),y=!0}function W(){console.log("THREE.WebGLRenderer: Context Restored."),y=!1;let O=pt.autoReset,K=ut.enabled,nt=ut.autoUpdate,it=ut.needsUpdate,et=ut.type;we(),pt.autoReset=O,ut.enabled=K,ut.autoUpdate=nt,ut.needsUpdate=it,ut.type=et}function yt(O){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",O.statusMessage)}function wt(O){let K=O.target;K.removeEventListener("dispose",wt),zt(K)}function zt(O){Nt(O),_t.remove(O)}function Nt(O){let K=_t.get(O).programs;K!==void 0&&(K.forEach(function(nt){Et.releaseProgram(nt)}),O.isShaderMaterial&&Et.releaseShaderCache(O))}this.renderBufferDirect=function(O,K,nt,it,et,Rt){K===null&&(K=ht);let Dt=et.isMesh&&et.matrixWorld.determinant()<0,Bt=qd(O,K,nt,it,et);tt.setMaterial(it,Dt);let Ht=nt.index,Kt=1;if(it.wireframe===!0){if(Ht=at.getWireframeAttribute(nt),Ht===void 0)return;Kt=2}let Yt=nt.drawRange,Zt=nt.attributes.position,Ne=Yt.start*Kt,fn=(Yt.start+Yt.count)*Kt;Rt!==null&&(Ne=Math.max(Ne,Rt.start*Kt),fn=Math.min(fn,(Rt.start+Rt.count)*Kt)),Ht!==null?(Ne=Math.max(Ne,0),fn=Math.min(fn,Ht.count)):Zt!=null&&(Ne=Math.max(Ne,0),fn=Math.min(fn,Zt.count));let Xe=fn-Ne;if(Xe<0||Xe===1/0)return;Wt.setup(et,it,Bt,nt,Ht);let ni,Re=kt;if(Ht!==null&&(ni=lt.get(Ht),Re=Lt,Re.setIndex(ni)),et.isMesh)it.wireframe===!0?(tt.setLineWidth(it.wireframeLinewidth*Tt()),Re.setMode(z.LINES)):Re.setMode(z.TRIANGLES);else if(et.isLine){let jt=it.linewidth;jt===void 0&&(jt=1),tt.setLineWidth(jt*Tt()),et.isLineSegments?Re.setMode(z.LINES):et.isLineLoop?Re.setMode(z.LINE_LOOP):Re.setMode(z.LINE_STRIP)}else et.isPoints?Re.setMode(z.POINTS):et.isSprite&&Re.setMode(z.TRIANGLES);if(et.isBatchedMesh)Re.renderMultiDraw(et._multiDrawStarts,et._multiDrawCounts,et._multiDrawCount);else if(et.isInstancedMesh)Re.renderInstances(Ne,Xe,et.count);else if(nt.isInstancedBufferGeometry){let jt=nt._maxInstanceCount!==void 0?nt._maxInstanceCount:1/0,Ko=Math.min(nt.instanceCount,jt);Re.renderInstances(Ne,Xe,Ko)}else Re.render(Ne,Xe)};function ce(O,K,nt){O.transparent===!0&&O.side===xe&&O.forceSinglePass===!1?(O.side=je,O.needsUpdate=!0,ta(O,K,nt),O.side=Fi,O.needsUpdate=!0,ta(O,K,nt),O.side=xe):ta(O,K,nt)}this.compile=function(O,K,nt=null){nt===null&&(nt=O),g=Ct.get(nt),g.init(),S.push(g),nt.traverseVisible(function(et){et.isLight&&et.layers.test(K.layers)&&(g.pushLight(et),et.castShadow&&g.pushShadow(et))}),O!==nt&&O.traverseVisible(function(et){et.isLight&&et.layers.test(K.layers)&&(g.pushLight(et),et.castShadow&&g.pushShadow(et))}),g.setupLights(v._useLegacyLights);let it=new Set;return O.traverse(function(et){let Rt=et.material;if(Rt)if(Array.isArray(Rt))for(let Dt=0;Dt<Rt.length;Dt++){let Bt=Rt[Dt];ce(Bt,nt,et),it.add(Bt)}else ce(Rt,nt,et),it.add(Rt)}),S.pop(),g=null,it},this.compileAsync=function(O,K,nt=null){let it=this.compile(O,K,nt);return new Promise(et=>{function Rt(){if(it.forEach(function(Dt){_t.get(Dt).currentProgram.isReady()&&it.delete(Dt)}),it.size===0){et(O);return}setTimeout(Rt,10)}j.get("KHR_parallel_shader_compile")!==null?Rt():setTimeout(Rt,10)})};let ue=null;function Ee(O){ue&&ue(O)}function We(){Le.stop()}function pe(){Le.start()}let Le=new Su;Le.setAnimationLoop(Ee),typeof self!="undefined"&&Le.setContext(self),this.setAnimationLoop=function(O){ue=O,Xt.setAnimationLoop(O),O===null?Le.stop():Le.start()},Xt.addEventListener("sessionstart",We),Xt.addEventListener("sessionend",pe),this.render=function(O,K){if(K!==void 0&&K.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(y===!0)return;O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),Xt.enabled===!0&&Xt.isPresenting===!0&&(Xt.cameraAutoUpdate===!0&&Xt.updateCamera(K),K=Xt.getCamera()),O.isScene===!0&&O.onBeforeRender(v,O,K,w),g=Ct.get(O,S.length),g.init(),S.push(g),$.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),I.setFromProjectionMatrix($),V=this.localClippingEnabled,P=Ft.init(this.clippingPlanes,V),x=bt.get(O,p.length),x.init(),p.push(x),Wn(O,K,0,v.sortObjects),x.finish(),v.sortObjects===!0&&x.sort(J,Q),this.info.render.frame++,P===!0&&Ft.beginShadows();let nt=g.state.shadowsArray;if(ut.render(nt,O,K),P===!0&&Ft.endShadows(),this.info.autoReset===!0&&this.info.reset(),ie.render(x,O),g.setupLights(v._useLegacyLights),K.isArrayCamera){let it=K.cameras;for(let et=0,Rt=it.length;et<Rt;et++){let Dt=it[et];vh(x,O,Dt,Dt.viewport)}}else vh(x,O,K);w!==null&&(R.updateMultisampleRenderTarget(w),R.updateRenderTargetMipmap(w)),O.isScene===!0&&O.onAfterRender(v,O,K),Wt.resetDefaultState(),T=-1,_=null,S.pop(),S.length>0?g=S[S.length-1]:g=null,p.pop(),p.length>0?x=p[p.length-1]:x=null};function Wn(O,K,nt,it){if(O.visible===!1)return;if(O.layers.test(K.layers)){if(O.isGroup)nt=O.renderOrder;else if(O.isLOD)O.autoUpdate===!0&&O.update(K);else if(O.isLight)g.pushLight(O),O.castShadow&&g.pushShadow(O);else if(O.isSprite){if(!O.frustumCulled||I.intersectsSprite(O)){it&&ct.setFromMatrixPosition(O.matrixWorld).applyMatrix4($);let Dt=st.update(O),Bt=O.material;Bt.visible&&x.push(O,Dt,Bt,nt,ct.z,null)}}else if((O.isMesh||O.isLine||O.isPoints)&&(!O.frustumCulled||I.intersectsObject(O))){let Dt=st.update(O),Bt=O.material;if(it&&(O.boundingSphere!==void 0?(O.boundingSphere===null&&O.computeBoundingSphere(),ct.copy(O.boundingSphere.center)):(Dt.boundingSphere===null&&Dt.computeBoundingSphere(),ct.copy(Dt.boundingSphere.center)),ct.applyMatrix4(O.matrixWorld).applyMatrix4($)),Array.isArray(Bt)){let Ht=Dt.groups;for(let Kt=0,Yt=Ht.length;Kt<Yt;Kt++){let Zt=Ht[Kt],Ne=Bt[Zt.materialIndex];Ne&&Ne.visible&&x.push(O,Dt,Ne,nt,ct.z,Zt)}}else Bt.visible&&x.push(O,Dt,Bt,nt,ct.z,null)}}let Rt=O.children;for(let Dt=0,Bt=Rt.length;Dt<Bt;Dt++)Wn(Rt[Dt],K,nt,it)}function vh(O,K,nt,it){let et=O.opaque,Rt=O.transmissive,Dt=O.transparent;g.setupLightsView(nt),P===!0&&Ft.setGlobalState(v.clippingPlanes,nt),Rt.length>0&&Xd(et,Rt,K,nt),it&&tt.viewport(E.copy(it)),et.length>0&&jr(et,K,nt),Rt.length>0&&jr(Rt,K,nt),Dt.length>0&&jr(Dt,K,nt),tt.buffers.depth.setTest(!0),tt.buffers.depth.setMask(!0),tt.buffers.color.setMask(!0),tt.setPolygonOffset(!1)}function Xd(O,K,nt,it){if((nt.isScene===!0?nt.overrideMaterial:null)!==null)return;let Rt=ot.isWebGL2;X===null&&(X=new pn(1,1,{generateMipmaps:!0,type:j.has("EXT_color_buffer_half_float")?Bi:Oi,minFilter:br,samples:Rt?4:0})),v.getDrawingBufferSize(Z),Rt?X.setSize(Z.x,Z.y):X.setSize(Yl(Z.x),Yl(Z.y));let Dt=v.getRenderTarget();v.setRenderTarget(X),v.getClearColor(k),D=v.getClearAlpha(),D<1&&v.setClearColor(16777215,.5),v.clear();let Bt=v.toneMapping;v.toneMapping=Ni,jr(O,nt,it),R.updateMultisampleRenderTarget(X),R.updateRenderTargetMipmap(X);let Ht=!1;for(let Kt=0,Yt=K.length;Kt<Yt;Kt++){let Zt=K[Kt],Ne=Zt.object,fn=Zt.geometry,Xe=Zt.material,ni=Zt.group;if(Xe.side===xe&&Ne.layers.test(it.layers)){let Re=Xe.side;Xe.side=je,Xe.needsUpdate=!0,_h(Ne,nt,it,fn,Xe,ni),Xe.side=Re,Xe.needsUpdate=!0,Ht=!0}}Ht===!0&&(R.updateMultisampleRenderTarget(X),R.updateRenderTargetMipmap(X)),v.setRenderTarget(Dt),v.setClearColor(k,D),v.toneMapping=Bt}function jr(O,K,nt){let it=K.isScene===!0?K.overrideMaterial:null;for(let et=0,Rt=O.length;et<Rt;et++){let Dt=O[et],Bt=Dt.object,Ht=Dt.geometry,Kt=it===null?Dt.material:it,Yt=Dt.group;Bt.layers.test(nt.layers)&&_h(Bt,K,nt,Ht,Kt,Yt)}}function _h(O,K,nt,it,et,Rt){O.onBeforeRender(v,K,nt,it,et,Rt),O.modelViewMatrix.multiplyMatrices(nt.matrixWorldInverse,O.matrixWorld),O.normalMatrix.getNormalMatrix(O.modelViewMatrix),et.onBeforeRender(v,K,nt,it,O,Rt),et.transparent===!0&&et.side===xe&&et.forceSinglePass===!1?(et.side=je,et.needsUpdate=!0,v.renderBufferDirect(nt,K,it,et,O,Rt),et.side=Fi,et.needsUpdate=!0,v.renderBufferDirect(nt,K,it,et,O,Rt),et.side=xe):v.renderBufferDirect(nt,K,it,et,O,Rt),O.onAfterRender(v,K,nt,it,et,Rt)}function ta(O,K,nt){K.isScene!==!0&&(K=ht);let it=_t.get(O),et=g.state.lights,Rt=g.state.shadowsArray,Dt=et.state.version,Bt=Et.getParameters(O,et.state,Rt,K,nt),Ht=Et.getProgramCacheKey(Bt),Kt=it.programs;it.environment=O.isMeshStandardMaterial?K.environment:null,it.fog=K.fog,it.envMap=(O.isMeshStandardMaterial?q:C).get(O.envMap||it.environment),Kt===void 0&&(O.addEventListener("dispose",wt),Kt=new Map,it.programs=Kt);let Yt=Kt.get(Ht);if(Yt!==void 0){if(it.currentProgram===Yt&&it.lightsStateVersion===Dt)return Mh(O,Bt),Yt}else Bt.uniforms=Et.getUniforms(O),O.onBuild(nt,Bt,v),O.onBeforeCompile(Bt,v),Yt=Et.acquireProgram(Bt,Ht),Kt.set(Ht,Yt),it.uniforms=Bt.uniforms;let Zt=it.uniforms;return(!O.isShaderMaterial&&!O.isRawShaderMaterial||O.clipping===!0)&&(Zt.clippingPlanes=Ft.uniform),Mh(O,Bt),it.needsLights=$d(O),it.lightsStateVersion=Dt,it.needsLights&&(Zt.ambientLightColor.value=et.state.ambient,Zt.lightProbe.value=et.state.probe,Zt.directionalLights.value=et.state.directional,Zt.directionalLightShadows.value=et.state.directionalShadow,Zt.spotLights.value=et.state.spot,Zt.spotLightShadows.value=et.state.spotShadow,Zt.rectAreaLights.value=et.state.rectArea,Zt.ltc_1.value=et.state.rectAreaLTC1,Zt.ltc_2.value=et.state.rectAreaLTC2,Zt.pointLights.value=et.state.point,Zt.pointLightShadows.value=et.state.pointShadow,Zt.hemisphereLights.value=et.state.hemi,Zt.directionalShadowMap.value=et.state.directionalShadowMap,Zt.directionalShadowMatrix.value=et.state.directionalShadowMatrix,Zt.spotShadowMap.value=et.state.spotShadowMap,Zt.spotLightMatrix.value=et.state.spotLightMatrix,Zt.spotLightMap.value=et.state.spotLightMap,Zt.pointShadowMap.value=et.state.pointShadowMap,Zt.pointShadowMatrix.value=et.state.pointShadowMatrix),it.currentProgram=Yt,it.uniformsList=null,Yt}function yh(O){if(O.uniformsList===null){let K=O.currentProgram.getUniforms();O.uniformsList=Gs.seqWithValue(K.seq,O.uniforms)}return O.uniformsList}function Mh(O,K){let nt=_t.get(O);nt.outputColorSpace=K.outputColorSpace,nt.batching=K.batching,nt.instancing=K.instancing,nt.instancingColor=K.instancingColor,nt.skinning=K.skinning,nt.morphTargets=K.morphTargets,nt.morphNormals=K.morphNormals,nt.morphColors=K.morphColors,nt.morphTargetsCount=K.morphTargetsCount,nt.numClippingPlanes=K.numClippingPlanes,nt.numIntersection=K.numClipIntersection,nt.vertexAlphas=K.vertexAlphas,nt.vertexTangents=K.vertexTangents,nt.toneMapping=K.toneMapping}function qd(O,K,nt,it,et){K.isScene!==!0&&(K=ht),R.resetTextureUnits();let Rt=K.fog,Dt=it.isMeshStandardMaterial?K.environment:null,Bt=w===null?v.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:di,Ht=(it.isMeshStandardMaterial?q:C).get(it.envMap||Dt),Kt=it.vertexColors===!0&&!!nt.attributes.color&&nt.attributes.color.itemSize===4,Yt=!!nt.attributes.tangent&&(!!it.normalMap||it.anisotropy>0),Zt=!!nt.morphAttributes.position,Ne=!!nt.morphAttributes.normal,fn=!!nt.morphAttributes.color,Xe=Ni;it.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(Xe=v.toneMapping);let ni=nt.morphAttributes.position||nt.morphAttributes.normal||nt.morphAttributes.color,Re=ni!==void 0?ni.length:0,jt=_t.get(it),Ko=g.state.lights;if(P===!0&&(V===!0||O!==_)){let Mn=O===_&&it.id===T;Ft.setState(it,O,Mn)}let De=!1;it.version===jt.__version?(jt.needsLights&&jt.lightsStateVersion!==Ko.state.version||jt.outputColorSpace!==Bt||et.isBatchedMesh&&jt.batching===!1||!et.isBatchedMesh&&jt.batching===!0||et.isInstancedMesh&&jt.instancing===!1||!et.isInstancedMesh&&jt.instancing===!0||et.isSkinnedMesh&&jt.skinning===!1||!et.isSkinnedMesh&&jt.skinning===!0||et.isInstancedMesh&&jt.instancingColor===!0&&et.instanceColor===null||et.isInstancedMesh&&jt.instancingColor===!1&&et.instanceColor!==null||jt.envMap!==Ht||it.fog===!0&&jt.fog!==Rt||jt.numClippingPlanes!==void 0&&(jt.numClippingPlanes!==Ft.numPlanes||jt.numIntersection!==Ft.numIntersection)||jt.vertexAlphas!==Kt||jt.vertexTangents!==Yt||jt.morphTargets!==Zt||jt.morphNormals!==Ne||jt.morphColors!==fn||jt.toneMapping!==Xe||ot.isWebGL2===!0&&jt.morphTargetsCount!==Re)&&(De=!0):(De=!0,jt.__version=it.version);let Zi=jt.currentProgram;De===!0&&(Zi=ta(it,K,et));let bh=!1,or=!1,jo=!1,Ze=Zi.getUniforms(),Qi=jt.uniforms;if(tt.useProgram(Zi.program)&&(bh=!0,or=!0,jo=!0),it.id!==T&&(T=it.id,or=!0),bh||_!==O){Ze.setValue(z,"projectionMatrix",O.projectionMatrix),Ze.setValue(z,"viewMatrix",O.matrixWorldInverse);let Mn=Ze.map.cameraPosition;Mn!==void 0&&Mn.setValue(z,ct.setFromMatrixPosition(O.matrixWorld)),ot.logarithmicDepthBuffer&&Ze.setValue(z,"logDepthBufFC",2/(Math.log(O.far+1)/Math.LN2)),(it.isMeshPhongMaterial||it.isMeshToonMaterial||it.isMeshLambertMaterial||it.isMeshBasicMaterial||it.isMeshStandardMaterial||it.isShaderMaterial)&&Ze.setValue(z,"isOrthographic",O.isOrthographicCamera===!0),_!==O&&(_=O,or=!0,jo=!0)}if(et.isSkinnedMesh){Ze.setOptional(z,et,"bindMatrix"),Ze.setOptional(z,et,"bindMatrixInverse");let Mn=et.skeleton;Mn&&(ot.floatVertexTextures?(Mn.boneTexture===null&&Mn.computeBoneTexture(),Ze.setValue(z,"boneTexture",Mn.boneTexture,R)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}et.isBatchedMesh&&(Ze.setOptional(z,et,"batchingTexture"),Ze.setValue(z,"batchingTexture",et._matricesTexture,R));let tl=nt.morphAttributes;if((tl.position!==void 0||tl.normal!==void 0||tl.color!==void 0&&ot.isWebGL2===!0)&&Jt.update(et,nt,Zi),(or||jt.receiveShadow!==et.receiveShadow)&&(jt.receiveShadow=et.receiveShadow,Ze.setValue(z,"receiveShadow",et.receiveShadow)),it.isMeshGouraudMaterial&&it.envMap!==null&&(Qi.envMap.value=Ht,Qi.flipEnvMap.value=Ht.isCubeTexture&&Ht.isRenderTargetTexture===!1?-1:1),or&&(Ze.setValue(z,"toneMappingExposure",v.toneMappingExposure),jt.needsLights&&Yd(Qi,jo),Rt&&it.fog===!0&&ft.refreshFogUniforms(Qi,Rt),ft.refreshMaterialUniforms(Qi,it,Y,G,X),Gs.upload(z,yh(jt),Qi,R)),it.isShaderMaterial&&it.uniformsNeedUpdate===!0&&(Gs.upload(z,yh(jt),Qi,R),it.uniformsNeedUpdate=!1),it.isSpriteMaterial&&Ze.setValue(z,"center",et.center),Ze.setValue(z,"modelViewMatrix",et.modelViewMatrix),Ze.setValue(z,"normalMatrix",et.normalMatrix),Ze.setValue(z,"modelMatrix",et.matrixWorld),it.isShaderMaterial||it.isRawShaderMaterial){let Mn=it.uniformsGroups;for(let el=0,Zd=Mn.length;el<Zd;el++)if(ot.isWebGL2){let Sh=Mn[el];ae.update(Sh,Zi),ae.bind(Sh,Zi)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Zi}function Yd(O,K){O.ambientLightColor.needsUpdate=K,O.lightProbe.needsUpdate=K,O.directionalLights.needsUpdate=K,O.directionalLightShadows.needsUpdate=K,O.pointLights.needsUpdate=K,O.pointLightShadows.needsUpdate=K,O.spotLights.needsUpdate=K,O.spotLightShadows.needsUpdate=K,O.rectAreaLights.needsUpdate=K,O.hemisphereLights.needsUpdate=K}function $d(O){return O.isMeshLambertMaterial||O.isMeshToonMaterial||O.isMeshPhongMaterial||O.isMeshStandardMaterial||O.isShadowMaterial||O.isShaderMaterial&&O.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(O,K,nt){_t.get(O.texture).__webglTexture=K,_t.get(O.depthTexture).__webglTexture=nt;let it=_t.get(O);it.__hasExternalTextures=!0,it.__hasExternalTextures&&(it.__autoAllocateDepthBuffer=nt===void 0,it.__autoAllocateDepthBuffer||j.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),it.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(O,K){let nt=_t.get(O);nt.__webglFramebuffer=K,nt.__useDefaultFramebuffer=K===void 0},this.setRenderTarget=function(O,K=0,nt=0){w=O,b=K,M=nt;let it=!0,et=null,Rt=!1,Dt=!1;if(O){let Ht=_t.get(O);Ht.__useDefaultFramebuffer!==void 0?(tt.bindFramebuffer(z.FRAMEBUFFER,null),it=!1):Ht.__webglFramebuffer===void 0?R.setupRenderTarget(O):Ht.__hasExternalTextures&&R.rebindTextures(O,_t.get(O.texture).__webglTexture,_t.get(O.depthTexture).__webglTexture);let Kt=O.texture;(Kt.isData3DTexture||Kt.isDataArrayTexture||Kt.isCompressedArrayTexture)&&(Dt=!0);let Yt=_t.get(O).__webglFramebuffer;O.isWebGLCubeRenderTarget?(Array.isArray(Yt[K])?et=Yt[K][nt]:et=Yt[K],Rt=!0):ot.isWebGL2&&O.samples>0&&R.useMultisampledRTT(O)===!1?et=_t.get(O).__webglMultisampledFramebuffer:Array.isArray(Yt)?et=Yt[nt]:et=Yt,E.copy(O.viewport),A.copy(O.scissor),U=O.scissorTest}else E.copy(N).multiplyScalar(Y).floor(),A.copy(H).multiplyScalar(Y).floor(),U=L;if(tt.bindFramebuffer(z.FRAMEBUFFER,et)&&ot.drawBuffers&&it&&tt.drawBuffers(O,et),tt.viewport(E),tt.scissor(A),tt.setScissorTest(U),Rt){let Ht=_t.get(O.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+K,Ht.__webglTexture,nt)}else if(Dt){let Ht=_t.get(O.texture),Kt=K||0;z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ht.__webglTexture,nt||0,Kt)}T=-1},this.readRenderTargetPixels=function(O,K,nt,it,et,Rt,Dt){if(!(O&&O.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Bt=_t.get(O).__webglFramebuffer;if(O.isWebGLCubeRenderTarget&&Dt!==void 0&&(Bt=Bt[Dt]),Bt){tt.bindFramebuffer(z.FRAMEBUFFER,Bt);try{let Ht=O.texture,Kt=Ht.format,Yt=Ht.type;if(Kt!==Fn&&Pt.convert(Kt)!==z.getParameter(z.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let Zt=Yt===Bi&&(j.has("EXT_color_buffer_half_float")||ot.isWebGL2&&j.has("EXT_color_buffer_float"));if(Yt!==Oi&&Pt.convert(Yt)!==z.getParameter(z.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Yt===Li&&(ot.isWebGL2||j.has("OES_texture_float")||j.has("WEBGL_color_buffer_float")))&&!Zt){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=O.width-it&&nt>=0&&nt<=O.height-et&&z.readPixels(K,nt,it,et,Pt.convert(Kt),Pt.convert(Yt),Rt)}finally{let Ht=w!==null?_t.get(w).__webglFramebuffer:null;tt.bindFramebuffer(z.FRAMEBUFFER,Ht)}}},this.copyFramebufferToTexture=function(O,K,nt=0){let it=Math.pow(2,-nt),et=Math.floor(K.image.width*it),Rt=Math.floor(K.image.height*it);R.setTexture2D(K,0),z.copyTexSubImage2D(z.TEXTURE_2D,nt,0,0,O.x,O.y,et,Rt),tt.unbindTexture()},this.copyTextureToTexture=function(O,K,nt,it=0){let et=K.image.width,Rt=K.image.height,Dt=Pt.convert(nt.format),Bt=Pt.convert(nt.type);R.setTexture2D(nt,0),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,nt.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,nt.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,nt.unpackAlignment),K.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,it,O.x,O.y,et,Rt,Dt,Bt,K.image.data):K.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,it,O.x,O.y,K.mipmaps[0].width,K.mipmaps[0].height,Dt,K.mipmaps[0].data):z.texSubImage2D(z.TEXTURE_2D,it,O.x,O.y,Dt,Bt,K.image),it===0&&nt.generateMipmaps&&z.generateMipmap(z.TEXTURE_2D),tt.unbindTexture()},this.copyTextureToTexture3D=function(O,K,nt,it,et=0){if(v.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let Rt=O.max.x-O.min.x+1,Dt=O.max.y-O.min.y+1,Bt=O.max.z-O.min.z+1,Ht=Pt.convert(it.format),Kt=Pt.convert(it.type),Yt;if(it.isData3DTexture)R.setTexture3D(it,0),Yt=z.TEXTURE_3D;else if(it.isDataArrayTexture||it.isCompressedArrayTexture)R.setTexture2DArray(it,0),Yt=z.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,it.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,it.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,it.unpackAlignment);let Zt=z.getParameter(z.UNPACK_ROW_LENGTH),Ne=z.getParameter(z.UNPACK_IMAGE_HEIGHT),fn=z.getParameter(z.UNPACK_SKIP_PIXELS),Xe=z.getParameter(z.UNPACK_SKIP_ROWS),ni=z.getParameter(z.UNPACK_SKIP_IMAGES),Re=nt.isCompressedTexture?nt.mipmaps[et]:nt.image;z.pixelStorei(z.UNPACK_ROW_LENGTH,Re.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Re.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,O.min.x),z.pixelStorei(z.UNPACK_SKIP_ROWS,O.min.y),z.pixelStorei(z.UNPACK_SKIP_IMAGES,O.min.z),nt.isDataTexture||nt.isData3DTexture?z.texSubImage3D(Yt,et,K.x,K.y,K.z,Rt,Dt,Bt,Ht,Kt,Re.data):nt.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),z.compressedTexSubImage3D(Yt,et,K.x,K.y,K.z,Rt,Dt,Bt,Ht,Re.data)):z.texSubImage3D(Yt,et,K.x,K.y,K.z,Rt,Dt,Bt,Ht,Kt,Re),z.pixelStorei(z.UNPACK_ROW_LENGTH,Zt),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Ne),z.pixelStorei(z.UNPACK_SKIP_PIXELS,fn),z.pixelStorei(z.UNPACK_SKIP_ROWS,Xe),z.pixelStorei(z.UNPACK_SKIP_IMAGES,ni),et===0&&it.generateMipmaps&&z.generateMipmap(Yt),tt.unbindTexture()},this.initTexture=function(O){O.isCubeTexture?R.setTextureCube(O,0):O.isData3DTexture?R.setTexture3D(O,0):O.isDataArrayTexture||O.isCompressedArrayTexture?R.setTexture2DArray(O,0):R.setTexture2D(O,0),tt.unbindTexture()},this.resetState=function(){b=0,M=0,w=null,tt.reset(),Wt.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return fi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===Oc?"display-p3":"srgb",e.unpackColorSpace=ge.workingColorSpace===_o?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Ce?os:xu}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===os?Ce:di}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},lc=class extends Er{};lc.prototype.isWebGL1Renderer=!0;var qn=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new It(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Qs=class extends Ae{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e}},Ja=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Wl,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=ui()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ui()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ui()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},tn=new B,Tr=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.applyMatrix4(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.applyNormalMatrix(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.transformDirection(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}setX(t,e){return this.normalized&&(e=ve(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ve(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ve(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ve(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=hi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=hi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=hi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=hi(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ve(e,this.array),n=ve(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ve(e,this.array),n=ve(n,this.array),s=ve(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ve(e,this.array),n=ve(n,this.array),s=ve(s,this.array),r=ve(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new me(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Ar=class extends Bn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new It(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Us,ur=new B,Ns=new B,Os=new B,Fs=new dt,dr=new dt,Cu=new oe,Sa=new B,pr=new B,wa=new B,Xf=new dt,Dl=new dt,qf=new dt,Ka=class extends Ae{constructor(t=new Ar){if(super(),this.isSprite=!0,this.type="Sprite",Us===void 0){Us=new $t;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ja(e,5);Us.setIndex([0,1,2,0,2,3]),Us.setAttribute("position",new Tr(n,3,0,!1)),Us.setAttribute("uv",new Tr(n,2,3,!1))}this.geometry=Us,this.material=t,this.center=new dt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ns.setFromMatrixScale(this.matrixWorld),Cu.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Os.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ns.multiplyScalar(-Os.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Ea(Sa.set(-.5,-.5,0),Os,a,Ns,s,r),Ea(pr.set(.5,-.5,0),Os,a,Ns,s,r),Ea(wa.set(.5,.5,0),Os,a,Ns,s,r),Xf.set(0,0),Dl.set(1,0),qf.set(1,1);let o=t.ray.intersectTriangle(Sa,pr,wa,!1,ur);if(o===null&&(Ea(pr.set(-.5,.5,0),Os,a,Ns,s,r),Dl.set(0,1),o=t.ray.intersectTriangle(Sa,wa,pr,!1,ur),o===null))return;let l=t.ray.origin.distanceTo(ur);l<t.near||l>t.far||e.push({distance:l,point:ur.clone(),uv:ss.getInterpolation(ur,Sa,pr,wa,Xf,Dl,qf,new dt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Ea(i,t,e,n,s,r){Fs.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(dr.x=r*Fs.x-s*Fs.y,dr.y=s*Fs.x+r*Fs.y):dr.copy(Fs),i.copy(t),i.x+=dr.x,i.y+=dr.y,i.applyMatrix4(Cu)}var Rr=class extends me{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},zs=new oe,Yf=new oe,Ta=[],$f=new pi,Bx=new oe,mr=new ee,gr=new mi,Js=class extends ee{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Rr(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Bx)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new pi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,zs),$f.copy(t.boundingBox).applyMatrix4(zs),this.boundingBox.union($f)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new mi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,zs),gr.copy(t.boundingSphere).applyMatrix4(zs),this.boundingSphere.union(gr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}raycast(t,e){let n=this.matrixWorld,s=this.count;if(mr.geometry=this.geometry,mr.material=this.material,mr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),gr.copy(this.boundingSphere),gr.applyMatrix4(n),t.ray.intersectsSphere(gr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,zs),Yf.multiplyMatrices(n,zs),mr.matrixWorld=Yf,mr.raycast(t,Ta);for(let a=0,o=Ta.length;a<o;a++){let l=Ta[a];l.instanceId=r,l.object=this,e.push(l)}Ta.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Rr(new Float32Array(this.instanceMatrix.count*3),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var cc=class extends Bn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new It(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Zf=new B,Qf=new B,Jf=new oe,Ul=new Sr,Aa=new mi,hc=class extends Ae{constructor(t=new $t,e=new cc){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Zf.fromBufferAttribute(e,s-1),Qf.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Zf.distanceTo(Qf);t.setAttribute("lineDistance",new At(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Aa.copy(n.boundingSphere),Aa.applyMatrix4(s),Aa.radius+=r,t.ray.intersectsSphere(Aa)===!1)return;Jf.copy(s).invert(),Ul.copy(t.ray).applyMatrix4(Jf);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=new B,h=new B,f=new B,u=new B,d=this.isLineSegments?2:1,m=n.index,g=n.attributes.position;if(m!==null){let p=Math.max(0,a.start),S=Math.min(m.count,a.start+a.count);for(let v=p,y=S-1;v<y;v+=d){let b=m.getX(v),M=m.getX(v+1);if(c.fromBufferAttribute(g,b),h.fromBufferAttribute(g,M),Ul.distanceSqToSegment(c,h,u,f)>l)continue;u.applyMatrix4(this.matrixWorld);let T=t.ray.origin.distanceTo(u);T<t.near||T>t.far||e.push({distance:T,point:f.clone().applyMatrix4(this.matrixWorld),index:v,face:null,faceIndex:null,object:this})}}else{let p=Math.max(0,a.start),S=Math.min(g.count,a.start+a.count);for(let v=p,y=S-1;v<y;v+=d){if(c.fromBufferAttribute(g,v),h.fromBufferAttribute(g,v+1),Ul.distanceSqToSegment(c,h,u,f)>l)continue;u.applyMatrix4(this.matrixWorld);let M=t.ray.origin.distanceTo(u);M<t.near||M>t.far||e.push({distance:M,point:f.clone().applyMatrix4(this.matrixWorld),index:v,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}},Kf=new B,jf=new B,ja=class extends hc{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Kf.fromBufferAttribute(e,s),jf.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Kf.distanceTo(jf);t.setAttribute("lineDistance",new At(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var fc=class extends Bn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new It(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},tu=new oe,uc=new Sr,Ra=new mi,Ca=new B,gi=class extends Ae{constructor(t=new $t,e=new fc){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ra.copy(n.boundingSphere),Ra.applyMatrix4(s),Ra.radius+=r,t.ray.intersectsSphere(Ra)===!1)return;tu.copy(s).invert(),uc.copy(t.ray).applyMatrix4(tu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let m=u,x=d;m<x;m++){let g=c.getX(m);Ca.fromBufferAttribute(f,g),eu(Ca,g,l,s,t,e,this)}}else{let u=Math.max(0,a.start),d=Math.min(f.count,a.start+a.count);for(let m=u,x=d;m<x;m++)Ca.fromBufferAttribute(f,m),eu(Ca,m,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function eu(i,t,e,n,s,r,a){let o=uc.distanceSqToPoint(i);if(o<e){let l=new B;uc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,object:a})}}var gn=class extends En{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Tn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,d=(a-h)/u;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new dt:new B);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new B,s=[],r=[],a=[],o=new B,l=new oe;for(let d=0;d<=t;d++){let m=d/t;s[d]=this.getTangentAt(m,new B)}r[0]=new B,a[0]=new B;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos($e(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,m))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos($e(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],d*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Cr=class extends Tn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e){let n=e||new dt,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*h-d*f+this.aX,c=u*f+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},dc=class extends Cr{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Bc(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,f){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+f)+(l-o)/f;u*=h,d*=h,s(a,o,u,d)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Pa=new B,Nl=new Bc,Ol=new Bc,Fl=new Bc,ls=class extends Tn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new B){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Pa.subVectors(s[0],s[1]).add(s[0]),c=Pa);let f=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Pa.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Pa),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(f),d),x=Math.pow(f.distanceToSquared(u),d),g=Math.pow(u.distanceToSquared(h),d);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),Nl.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,m,x,g),Ol.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,m,x,g),Fl.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,m,x,g)}else this.curveType==="catmullrom"&&(Nl.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),Ol.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),Fl.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set(Nl.calc(l),Ol.calc(l),Fl.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new B().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function nu(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function kx(i,t){let e=1-i;return e*e*t}function Hx(i,t){return 2*(1-i)*i*t}function Vx(i,t){return i*i*t}function _r(i,t,e,n){return kx(i,t)+Hx(i,e)+Vx(i,n)}function Gx(i,t){let e=1-i;return e*e*e*t}function Wx(i,t){let e=1-i;return 3*e*e*i*t}function Xx(i,t){return 3*(1-i)*i*i*t}function qx(i,t){return i*i*i*t}function yr(i,t,e,n,s){return Gx(i,t)+Wx(i,e)+Xx(i,n)+qx(i,s)}var to=class extends Tn{constructor(t=new dt,e=new dt,n=new dt,s=new dt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new dt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(yr(t,s.x,r.x,a.x,o.x),yr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},pc=class extends Tn{constructor(t=new B,e=new B,n=new B,s=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new B){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(yr(t,s.x,r.x,a.x,o.x),yr(t,s.y,r.y,a.y,o.y),yr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},eo=class extends Tn{constructor(t=new dt,e=new dt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new dt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new dt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},mc=class extends Tn{constructor(t=new B,e=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new B){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new B){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},no=class extends Tn{constructor(t=new dt,e=new dt,n=new dt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new dt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(_r(t,s.x,r.x,a.x),_r(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},io=class extends Tn{constructor(t=new B,e=new B,n=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new B){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(_r(t,s.x,r.x,a.x),_r(t,s.y,r.y,a.y),_r(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},so=class extends Tn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new dt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(nu(o,l.x,c.x,h.x,f.x),nu(o,l.y,c.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new dt().fromArray(s))}return this}},ro=Object.freeze({__proto__:null,ArcCurve:dc,CatmullRomCurve3:ls,CubicBezierCurve:to,CubicBezierCurve3:pc,EllipseCurve:Cr,LineCurve:eo,LineCurve3:mc,QuadraticBezierCurve:no,QuadraticBezierCurve3:io,SplineCurve:so}),gc=class extends Tn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ro[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new ro[s.type]().fromJSON(s))}return this}},ao=class extends gc{constructor(t){super(),this.type="Path",this.currentPoint=new dt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new eo(this.currentPoint.clone(),new dt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new no(this.currentPoint.clone(),new dt(t,e),new dt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new to(this.currentPoint.clone(),new dt(t,e),new dt(n,s),new dt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new so(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new Cr(t,e,n,s,r,a,o,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Pr=class i extends $t{constructor(t=[new dt(0,-.5),new dt(.5,0),new dt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=$e(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,f=new B,u=new dt,d=new B,m=new B,x=new B,g=0,p=0;for(let S=0;S<=t.length-1;S++)switch(S){case 0:g=t[S+1].x-t[S].x,p=t[S+1].y-t[S].y,d.x=p*1,d.y=-g,d.z=p*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:g=t[S+1].x-t[S].x,p=t[S+1].y-t[S].y,d.x=p*1,d.y=-g,d.z=p*0,m.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(m)}for(let S=0;S<=e;S++){let v=n+S*h*s,y=Math.sin(v),b=Math.cos(v);for(let M=0;M<=t.length-1;M++){f.x=t[M].x*y,f.y=t[M].y,f.z=t[M].x*b,a.push(f.x,f.y,f.z),u.x=S/e,u.y=M/(t.length-1),o.push(u.x,u.y);let w=l[3*M+0]*y,T=l[3*M+1],_=l[3*M+0]*b;c.push(w,T,_)}}for(let S=0;S<e;S++)for(let v=0;v<t.length-1;v++){let y=v+S*t.length,b=y,M=y+t.length,w=y+t.length+1,T=y+1;r.push(b,M,T),r.push(w,T,M)}this.setIndex(r),this.setAttribute("position",new At(a,3)),this.setAttribute("uv",new At(o,2)),this.setAttribute("normal",new At(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var oo=class i extends $t{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new B,h=new dt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){let d=n+f/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new At(a,3)),this.setAttribute("normal",new At(o,3)),this.setAttribute("uv",new At(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},xi=class i extends $t{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],m=0,x=[],g=n/2,p=0;S(),a===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new At(f,3)),this.setAttribute("normal",new At(u,3)),this.setAttribute("uv",new At(d,2));function S(){let y=new B,b=new B,M=0,w=(e-t)/n;for(let T=0;T<=r;T++){let _=[],E=T/r,A=E*(e-t)+t;for(let U=0;U<=s;U++){let k=U/s,D=k*l+o,F=Math.sin(D),G=Math.cos(D);b.x=A*F,b.y=-E*n+g,b.z=A*G,f.push(b.x,b.y,b.z),y.set(F,w,G).normalize(),u.push(y.x,y.y,y.z),d.push(k,1-E),_.push(m++)}x.push(_)}for(let T=0;T<s;T++)for(let _=0;_<r;_++){let E=x[_][T],A=x[_+1][T],U=x[_+1][T+1],k=x[_][T+1];h.push(E,A,k),h.push(A,U,k),M+=6}c.addGroup(p,M,0),p+=M}function v(y){let b=m,M=new dt,w=new B,T=0,_=y===!0?t:e,E=y===!0?1:-1;for(let U=1;U<=s;U++)f.push(0,g*E,0),u.push(0,E,0),d.push(.5,.5),m++;let A=m;for(let U=0;U<=s;U++){let D=U/s*l+o,F=Math.cos(D),G=Math.sin(D);w.x=_*G,w.y=g*E,w.z=_*F,f.push(w.x,w.y,w.z),u.push(0,E,0),M.x=F*.5+.5,M.y=G*.5*E+.5,d.push(M.x,M.y),m++}for(let U=0;U<s;U++){let k=b+U,D=A+U;y===!0?h.push(D,D+1,k):h.push(D+1,D,k),T+=3}c.addGroup(p,T,y===!0?1:2),p+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ir=class i extends xi{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},xc=class i extends $t{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new At(r,3)),this.setAttribute("normal",new At(r.slice(),3)),this.setAttribute("uv",new At(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(S){let v=new B,y=new B,b=new B;for(let M=0;M<e.length;M+=3)d(e[M+0],v),d(e[M+1],y),d(e[M+2],b),l(v,y,b,S)}function l(S,v,y,b){let M=b+1,w=[];for(let T=0;T<=M;T++){w[T]=[];let _=S.clone().lerp(y,T/M),E=v.clone().lerp(y,T/M),A=M-T;for(let U=0;U<=A;U++)U===0&&T===M?w[T][U]=_:w[T][U]=_.clone().lerp(E,U/A)}for(let T=0;T<M;T++)for(let _=0;_<2*(M-T)-1;_++){let E=Math.floor(_/2);_%2===0?(u(w[T][E+1]),u(w[T+1][E]),u(w[T][E])):(u(w[T][E+1]),u(w[T+1][E+1]),u(w[T+1][E]))}}function c(S){let v=new B;for(let y=0;y<r.length;y+=3)v.x=r[y+0],v.y=r[y+1],v.z=r[y+2],v.normalize().multiplyScalar(S),r[y+0]=v.x,r[y+1]=v.y,r[y+2]=v.z}function h(){let S=new B;for(let v=0;v<r.length;v+=3){S.x=r[v+0],S.y=r[v+1],S.z=r[v+2];let y=g(S)/2/Math.PI+.5,b=p(S)/Math.PI+.5;a.push(y,1-b)}m(),f()}function f(){for(let S=0;S<a.length;S+=6){let v=a[S+0],y=a[S+2],b=a[S+4],M=Math.max(v,y,b),w=Math.min(v,y,b);M>.9&&w<.1&&(v<.2&&(a[S+0]+=1),y<.2&&(a[S+2]+=1),b<.2&&(a[S+4]+=1))}}function u(S){r.push(S.x,S.y,S.z)}function d(S,v){let y=S*3;v.x=t[y+0],v.y=t[y+1],v.z=t[y+2]}function m(){let S=new B,v=new B,y=new B,b=new B,M=new dt,w=new dt,T=new dt;for(let _=0,E=0;_<r.length;_+=9,E+=6){S.set(r[_+0],r[_+1],r[_+2]),v.set(r[_+3],r[_+4],r[_+5]),y.set(r[_+6],r[_+7],r[_+8]),M.set(a[E+0],a[E+1]),w.set(a[E+2],a[E+3]),T.set(a[E+4],a[E+5]),b.copy(S).add(v).add(y).divideScalar(3);let A=g(b);x(M,E+0,S,A),x(w,E+2,v,A),x(T,E+4,y,A)}}function x(S,v,y,b){b<0&&S.x===1&&(a[v]=S.x-1),y.x===0&&y.z===0&&(a[v]=b/2/Math.PI+.5)}function g(S){return Math.atan2(S.z,-S.x)}function p(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var Lr=class extends ao{constructor(t){super(t),this.uuid=ui(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new ao().fromJSON(s))}return this}},Yx={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Pu(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c,h,f,u,d;if(n&&(r=Kx(i,t,r,e)),i.length>80*e){o=c=i[0],l=h=i[1];for(let m=e;m<s;m+=e)f=i[m],u=i[m+1],f<o&&(o=f),u<l&&(l=u),f>c&&(c=f),u>h&&(h=u);d=Math.max(c-o,h-l),d=d!==0?32767/d:0}return Dr(r,a,e,o,l,d,0),a}};function Pu(i,t,e,n,s){let r,a;if(s===c2(i,t,e,n)>0)for(r=t;r<e;r+=n)a=iu(r,i[r],i[r+1],a);else for(r=e-n;r>=t;r-=n)a=iu(r,i[r],i[r+1],a);return a&&Mo(a,a.next)&&(Nr(a),a=a.next),a}function cs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Mo(e,e.next)||Pe(e.prev,e,e.next)===0)){if(Nr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Dr(i,t,e,n,s,r,a){if(!i)return;!a&&r&&i2(i,n,s,r);let o=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?Zx(i,n,s,r):$x(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),Nr(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Qx(cs(i),t,e),Dr(i,t,e,n,s,r,2)):a===2&&Jx(i,t,e,n,s,r):Dr(cs(i),t,e,n,s,r,1);break}}}function $x(i){let t=i.prev,e=i,n=i.next;if(Pe(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=s<r?s<a?s:a:r<a?r:a,f=o<l?o<c?o:c:l<c?l:c,u=s>r?s>a?s:a:r>a?r:a,d=o>l?o>c?o:c:l>c?l:c,m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=u&&m.y>=f&&m.y<=d&&Hs(s,o,r,l,a,c,m.x,m.y)&&Pe(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Zx(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Pe(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,f=r.y,u=a.y,d=o<l?o<c?o:c:l<c?l:c,m=h<f?h<u?h:u:f<u?f:u,x=o>l?o>c?o:c:l>c?l:c,g=h>f?h>u?h:u:f>u?f:u,p=vc(d,m,t,e,n),S=vc(x,g,t,e,n),v=i.prevZ,y=i.nextZ;for(;v&&v.z>=p&&y&&y.z<=S;){if(v.x>=d&&v.x<=x&&v.y>=m&&v.y<=g&&v!==s&&v!==a&&Hs(o,h,l,f,c,u,v.x,v.y)&&Pe(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=d&&y.x<=x&&y.y>=m&&y.y<=g&&y!==s&&y!==a&&Hs(o,h,l,f,c,u,y.x,y.y)&&Pe(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=p;){if(v.x>=d&&v.x<=x&&v.y>=m&&v.y<=g&&v!==s&&v!==a&&Hs(o,h,l,f,c,u,v.x,v.y)&&Pe(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=S;){if(y.x>=d&&y.x<=x&&y.y>=m&&y.y<=g&&y!==s&&y!==a&&Hs(o,h,l,f,c,u,y.x,y.y)&&Pe(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Qx(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!Mo(s,r)&&Iu(s,n,n.next,r)&&Ur(s,r)&&Ur(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Nr(n),Nr(n.next),n=i=r),n=n.next}while(n!==i);return cs(n)}function Jx(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&a2(a,o)){let l=Lu(a,o);a=cs(a,a.next),l=cs(l,l.next),Dr(a,t,e,n,s,r,0),Dr(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Kx(i,t,e,n){let s=[],r,a,o,l,c;for(r=0,a=t.length;r<a;r++)o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=Pu(i,o,l,n,!1),c===c.next&&(c.steiner=!0),s.push(r2(c));for(s.sort(jx),r=0;r<s.length;r++)e=t2(s[r],e);return e}function jx(i,t){return i.x-t.x}function t2(i,t){let e=e2(i,t);if(!e)return t;let n=Lu(e,i);return cs(n,n.next),cs(e,e.next)}function e2(i,t){let e=t,n=-1/0,s,r=i.x,a=i.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){let u=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=r&&u>n&&(n=u,s=e.x<e.next.x?e:e.next,u===r))return s}e=e.next}while(e!==t);if(!s)return null;let o=s,l=s.x,c=s.y,h=1/0,f;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&Hs(a<c?r:n,a,l,c,a<c?n:r,a,e.x,e.y)&&(f=Math.abs(a-e.y)/(r-e.x),Ur(e,i)&&(f<h||f===h&&(e.x>s.x||e.x===s.x&&n2(s,e)))&&(s=e,h=f)),e=e.next;while(e!==o);return s}function n2(i,t){return Pe(i.prev,i,t.prev)<0&&Pe(t.next,i,i.next)<0}function i2(i,t,e,n){let s=i;do s.z===0&&(s.z=vc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,s2(s)}function s2(i){let t,e,n,s,r,a,o,l,c=1;do{for(e=i,i=null,r=null,a=0;e;){for(a++,n=e,o=0,t=0;t<c&&(o++,n=n.nextZ,!!n);t++);for(l=c;o>0||l>0&&n;)o!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,o--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,c*=2}while(a>1);return i}function vc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function r2(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Hs(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function a2(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!o2(i,t)&&(Ur(i,t)&&Ur(t,i)&&l2(i,t)&&(Pe(i.prev,i,t.prev)||Pe(i,t.prev,t))||Mo(i,t)&&Pe(i.prev,i,i.next)>0&&Pe(t.prev,t,t.next)>0)}function Pe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Mo(i,t){return i.x===t.x&&i.y===t.y}function Iu(i,t,e,n){let s=La(Pe(i,t,e)),r=La(Pe(i,t,n)),a=La(Pe(e,n,i)),o=La(Pe(e,n,t));return!!(s!==r&&a!==o||s===0&&Ia(i,e,t)||r===0&&Ia(i,n,t)||a===0&&Ia(e,i,n)||o===0&&Ia(e,t,n))}function Ia(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function La(i){return i>0?1:i<0?-1:0}function o2(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Iu(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Ur(i,t){return Pe(i.prev,i,i.next)<0?Pe(i,t,i.next)>=0&&Pe(i,i.prev,t)>=0:Pe(i,t,i.prev)<0||Pe(i,i.next,t)<0}function l2(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Lu(i,t){let e=new _c(i.i,i.x,i.y),n=new _c(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function iu(i,t,e,n){let s=new _c(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Nr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function _c(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function c2(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Mr=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];su(t),ru(n,t);let a=t.length;e.forEach(su);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,ru(n,e[l]);let o=Yx.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function su(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function ru(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var lo=class i extends $t{constructor(t=new Lr([new dt(.5,.5),new dt(-.5,.5),new dt(-.5,-.5),new dt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new At(s,3)),this.setAttribute("uv",new At(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:d-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,S=e.UVGenerator!==void 0?e.UVGenerator:h2,v,y=!1,b,M,w,T;p&&(v=p.getSpacedPoints(h),y=!0,u=!1,b=p.computeFrenetFrames(h,!1),M=new B,w=new B,T=new B),u||(g=0,d=0,m=0,x=0);let _=o.extractPoints(c),E=_.shape,A=_.holes;if(!Mr.isClockWise(E)){E=E.reverse();for(let z=0,rt=A.length;z<rt;z++){let j=A[z];Mr.isClockWise(j)&&(A[z]=j.reverse())}}let k=Mr.triangulateShape(E,A),D=E;for(let z=0,rt=A.length;z<rt;z++){let j=A[z];E=E.concat(j)}function F(z,rt,j){return rt||console.error("THREE.ExtrudeGeometry: vec does not exist"),z.clone().addScaledVector(rt,j)}let G=E.length,Y=k.length;function J(z,rt,j){let ot,tt,pt,_t=z.x-rt.x,R=z.y-rt.y,C=j.x-z.x,q=j.y-z.y,lt=_t*_t+R*R,at=_t*q-R*C;if(Math.abs(at)>Number.EPSILON){let st=Math.sqrt(lt),Et=Math.sqrt(C*C+q*q),ft=rt.x-R/st,bt=rt.y+_t/st,Ct=j.x-q/Et,Ft=j.y+C/Et,ut=((Ct-ft)*q-(Ft-bt)*C)/(_t*q-R*C);ot=ft+_t*ut-z.x,tt=bt+R*ut-z.y;let ie=ot*ot+tt*tt;if(ie<=2)return new dt(ot,tt);pt=Math.sqrt(ie/2)}else{let st=!1;_t>Number.EPSILON?C>Number.EPSILON&&(st=!0):_t<-Number.EPSILON?C<-Number.EPSILON&&(st=!0):Math.sign(R)===Math.sign(q)&&(st=!0),st?(ot=-R,tt=_t,pt=Math.sqrt(lt)):(ot=_t,tt=R,pt=Math.sqrt(lt/2))}return new dt(ot/pt,tt/pt)}let Q=[];for(let z=0,rt=D.length,j=rt-1,ot=z+1;z<rt;z++,j++,ot++)j===rt&&(j=0),ot===rt&&(ot=0),Q[z]=J(D[z],D[j],D[ot]);let N=[],H,L=Q.concat();for(let z=0,rt=A.length;z<rt;z++){let j=A[z];H=[];for(let ot=0,tt=j.length,pt=tt-1,_t=ot+1;ot<tt;ot++,pt++,_t++)pt===tt&&(pt=0),_t===tt&&(_t=0),H[ot]=J(j[ot],j[pt],j[_t]);N.push(H),L=L.concat(H)}for(let z=0;z<g;z++){let rt=z/g,j=d*Math.cos(rt*Math.PI/2),ot=m*Math.sin(rt*Math.PI/2)+x;for(let tt=0,pt=D.length;tt<pt;tt++){let _t=F(D[tt],Q[tt],ot);$(_t.x,_t.y,-j)}for(let tt=0,pt=A.length;tt<pt;tt++){let _t=A[tt];H=N[tt];for(let R=0,C=_t.length;R<C;R++){let q=F(_t[R],H[R],ot);$(q.x,q.y,-j)}}}let I=m+x;for(let z=0;z<G;z++){let rt=u?F(E[z],L[z],I):E[z];y?(w.copy(b.normals[0]).multiplyScalar(rt.x),M.copy(b.binormals[0]).multiplyScalar(rt.y),T.copy(v[0]).add(w).add(M),$(T.x,T.y,T.z)):$(rt.x,rt.y,0)}for(let z=1;z<=h;z++)for(let rt=0;rt<G;rt++){let j=u?F(E[rt],L[rt],I):E[rt];y?(w.copy(b.normals[z]).multiplyScalar(j.x),M.copy(b.binormals[z]).multiplyScalar(j.y),T.copy(v[z]).add(w).add(M),$(T.x,T.y,T.z)):$(j.x,j.y,f/h*z)}for(let z=g-1;z>=0;z--){let rt=z/g,j=d*Math.cos(rt*Math.PI/2),ot=m*Math.sin(rt*Math.PI/2)+x;for(let tt=0,pt=D.length;tt<pt;tt++){let _t=F(D[tt],Q[tt],ot);$(_t.x,_t.y,f+j)}for(let tt=0,pt=A.length;tt<pt;tt++){let _t=A[tt];H=N[tt];for(let R=0,C=_t.length;R<C;R++){let q=F(_t[R],H[R],ot);y?$(q.x,q.y+v[h-1].y,v[h-1].x+j):$(q.x,q.y,f+j)}}}P(),V();function P(){let z=s.length/3;if(u){let rt=0,j=G*rt;for(let ot=0;ot<Y;ot++){let tt=k[ot];Z(tt[2]+j,tt[1]+j,tt[0]+j)}rt=h+g*2,j=G*rt;for(let ot=0;ot<Y;ot++){let tt=k[ot];Z(tt[0]+j,tt[1]+j,tt[2]+j)}}else{for(let rt=0;rt<Y;rt++){let j=k[rt];Z(j[2],j[1],j[0])}for(let rt=0;rt<Y;rt++){let j=k[rt];Z(j[0]+G*h,j[1]+G*h,j[2]+G*h)}}n.addGroup(z,s.length/3-z,0)}function V(){let z=s.length/3,rt=0;X(D,rt),rt+=D.length;for(let j=0,ot=A.length;j<ot;j++){let tt=A[j];X(tt,rt),rt+=tt.length}n.addGroup(z,s.length/3-z,1)}function X(z,rt){let j=z.length;for(;--j>=0;){let ot=j,tt=j-1;tt<0&&(tt=z.length-1);for(let pt=0,_t=h+g*2;pt<_t;pt++){let R=G*pt,C=G*(pt+1),q=rt+ot+R,lt=rt+tt+R,at=rt+tt+C,st=rt+ot+C;ct(q,lt,at,st)}}}function $(z,rt,j){l.push(z),l.push(rt),l.push(j)}function Z(z,rt,j){ht(z),ht(rt),ht(j);let ot=s.length/3,tt=S.generateTopUV(n,s,ot-3,ot-2,ot-1);Tt(tt[0]),Tt(tt[1]),Tt(tt[2])}function ct(z,rt,j,ot){ht(z),ht(rt),ht(ot),ht(rt),ht(j),ht(ot);let tt=s.length/3,pt=S.generateSideWallUV(n,s,tt-6,tt-3,tt-2,tt-1);Tt(pt[0]),Tt(pt[1]),Tt(pt[3]),Tt(pt[1]),Tt(pt[2]),Tt(pt[3])}function ht(z){s.push(l[z*3+0]),s.push(l[z*3+1]),s.push(l[z*3+2])}function Tt(z){r.push(z.x),r.push(z.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return f2(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new ro[s.type]().fromJSON(s)),new i(n,t.options)}},h2={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new dt(r,a),new dt(o,l),new dt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],f=t[n*3+2],u=t[s*3],d=t[s*3+1],m=t[s*3+2],x=t[r*3],g=t[r*3+1],p=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new dt(a,1-l),new dt(c,1-f),new dt(u,1-m),new dt(x,1-p)]:[new dt(o,1-l),new dt(h,1-f),new dt(d,1-m),new dt(g,1-p)]}};function f2(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Or=class i extends xc{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var co=class i extends $t{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],f=t,u=(e-t)/s,d=new B,m=new dt;for(let x=0;x<=s;x++){for(let g=0;g<=n;g++){let p=r+g/n*a;d.x=f*Math.cos(p),d.y=f*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),m.x=(d.x/e+1)/2,m.y=(d.y/e+1)/2,h.push(m.x,m.y)}f+=u}for(let x=0;x<s;x++){let g=x*(n+1);for(let p=0;p<n;p++){let S=p+g,v=S,y=S+n+1,b=S+n+2,M=S+1;o.push(v,y,M),o.push(y,b,M)}}this.setIndex(o),this.setAttribute("position",new At(l,3)),this.setAttribute("normal",new At(c,3)),this.setAttribute("uv",new At(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var vi=class i extends $t{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],f=new B,u=new B,d=[],m=[],x=[],g=[];for(let p=0;p<=n;p++){let S=[],v=p/n,y=0;p===0&&a===0?y=.5/e:p===n&&l===Math.PI&&(y=-.5/e);for(let b=0;b<=e;b++){let M=b/e;f.x=-t*Math.cos(s+M*r)*Math.sin(a+v*o),f.y=t*Math.cos(a+v*o),f.z=t*Math.sin(s+M*r)*Math.sin(a+v*o),m.push(f.x,f.y,f.z),u.copy(f).normalize(),x.push(u.x,u.y,u.z),g.push(M+y,1-v),S.push(c++)}h.push(S)}for(let p=0;p<n;p++)for(let S=0;S<e;S++){let v=h[p][S+1],y=h[p][S],b=h[p+1][S],M=h[p+1][S+1];(p!==0||a>0)&&d.push(v,y,M),(p!==n-1||l<Math.PI)&&d.push(y,b,M)}this.setIndex(d),this.setAttribute("position",new At(m,3)),this.setAttribute("normal",new At(x,3)),this.setAttribute("uv",new At(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ho=class i extends $t{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],l=[],c=[],h=new B,f=new B,u=new B;for(let d=0;d<=n;d++)for(let m=0;m<=s;m++){let x=m/s*r,g=d/n*Math.PI*2;f.x=(t+e*Math.cos(g))*Math.cos(x),f.y=(t+e*Math.cos(g))*Math.sin(x),f.z=e*Math.sin(g),o.push(f.x,f.y,f.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),u.subVectors(f,h).normalize(),l.push(u.x,u.y,u.z),c.push(m/s),c.push(d/n)}for(let d=1;d<=n;d++)for(let m=1;m<=s;m++){let x=(s+1)*d+m-1,g=(s+1)*(d-1)+m-1,p=(s+1)*(d-1)+m,S=(s+1)*d+m;a.push(x,g,S),a.push(g,p,S)}this.setIndex(a),this.setAttribute("position",new At(o,3)),this.setAttribute("normal",new At(l,3)),this.setAttribute("uv",new At(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var fo=class i extends $t{constructor(t=new io(new B(-1,-1,0),new B(-1,1,0),new B(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new B,l=new B,c=new dt,h=new B,f=[],u=[],d=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new At(f,3)),this.setAttribute("normal",new At(u,3)),this.setAttribute("uv",new At(d,2));function x(){for(let v=0;v<e;v++)g(v);g(r===!1?e:0),S(),p()}function g(v){h=t.getPointAt(v/e,h);let y=a.normals[v],b=a.binormals[v];for(let M=0;M<=s;M++){let w=M/s*Math.PI*2,T=Math.sin(w),_=-Math.cos(w);l.x=_*y.x+T*b.x,l.y=_*y.y+T*b.y,l.z=_*y.z+T*b.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,f.push(o.x,o.y,o.z)}}function p(){for(let v=1;v<=e;v++)for(let y=1;y<=s;y++){let b=(s+1)*(v-1)+(y-1),M=(s+1)*v+(y-1),w=(s+1)*v+y,T=(s+1)*(v-1)+y;m.push(b,M,T),m.push(M,w,T)}}function S(){for(let v=0;v<=e;v++)for(let y=0;y<=s;y++)c.x=v/e,c.y=y/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new ro[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var uo=class extends Bn{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new It(16777215),this.specular=new It(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new It(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Nc,this.normalScale=new dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=xo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var An=class extends Bn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new It(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new It(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Nc,this.normalScale=new dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=xo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Da(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function u2(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Ks=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},yc=class extends Ks{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ef,endingEnd:ef}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case nf:r=t,o=2*e-n;break;case sf:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case nf:a=t,l=2*n-e;break;case sf:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,m=(n-e)/(s-e),x=m*m,g=x*m,p=-u*g+2*u*x-u*m,S=(1+u)*g+(-1.5-2*u)*x+(-.5+u)*m+1,v=(-1-d)*g+(1.5+d)*x+.5*m,y=d*g-d*x;for(let b=0;b!==o;++b)r[b]=p*a[h+b]+S*a[c+b]+v*a[l+b]+y*a[f+b];return r}},Mc=class extends Ks{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),f=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*f+a[l+u]*h;return r}},bc=class extends Ks{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Hn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Da(e,this.TimeBufferType),this.values=Da(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Da(t.times,Array),values:Da(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new bc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Mc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new yc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ua:e=this.InterpolantFactoryMethodDiscrete;break;case Na:e=this.InterpolantFactoryMethodLinear;break;case ll:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ua;case this.InterpolantFactoryMethodLinear:return Na;case this.InterpolantFactoryMethodSmooth:return ll}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&u2(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ll,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let f=o*n,u=f-n,d=f+n;for(let m=0;m!==n;++m){let x=e[f+m];if(x!==e[u+m]||x!==e[d+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*n,u=a*n;for(let d=0;d!==n;++d)e[u+d]=e[f+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Hn.prototype.TimeBufferType=Float32Array;Hn.prototype.ValueBufferType=Float32Array;Hn.prototype.DefaultInterpolation=Na;var hs=class extends Hn{};hs.prototype.ValueTypeName="bool";hs.prototype.ValueBufferType=Array;hs.prototype.DefaultInterpolation=Ua;hs.prototype.InterpolantFactoryMethodLinear=void 0;hs.prototype.InterpolantFactoryMethodSmooth=void 0;var Sc=class extends Hn{};Sc.prototype.ValueTypeName="color";var wc=class extends Hn{};wc.prototype.ValueTypeName="number";var Ec=class extends Ks{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Oe.slerpFlat(r,0,a,c-o,a,c,l);return r}},Fr=class extends Hn{InterpolantFactoryMethodLinear(t){return new Ec(this.times,this.values,this.getValueSize(),t)}};Fr.prototype.ValueTypeName="quaternion";Fr.prototype.DefaultInterpolation=Na;Fr.prototype.InterpolantFactoryMethodSmooth=void 0;var fs=class extends Hn{};fs.prototype.ValueTypeName="string";fs.prototype.ValueBufferType=Array;fs.prototype.DefaultInterpolation=Ua;fs.prototype.InterpolantFactoryMethodLinear=void 0;fs.prototype.InterpolantFactoryMethodSmooth=void 0;var Tc=class extends Hn{};Tc.prototype.ValueTypeName="vector";var Ac=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],m=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null}}},d2=new Ac,Rc=class{constructor(t){this.manager=t!==void 0?t:d2,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Rc.DEFAULT_MATERIAL_NAME="__DEFAULT";var po=class extends Ae{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new It(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}},mo=class extends po{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ae.DEFAULT_UP),this.updateMatrix(),this.groundColor=new It(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},zl=new oe,au=new B,ou=new B,Cc=class{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new dt(512,512),this.map=null,this.mapPass=null,this.matrix=new oe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new wr,this._frameExtents=new dt(1,1),this._viewportCount=1,this._viewports=[new Ye(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;au.setFromMatrixPosition(t.matrixWorld),e.position.copy(au),ou.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ou),e.updateMatrixWorld(),zl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(zl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(zl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Pc=class extends Cc{constructor(){super(new Zs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},go=class extends po{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ae.DEFAULT_UP),this.updateMatrix(),this.target=new Ae,this.shadow=new Pc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var kc="\\[\\]\\.:\\/",p2=new RegExp("["+kc+"]","g"),Hc="[^"+kc+"]",m2="[^"+kc.replace("\\.","")+"]",g2=/((?:WC+[\/:])*)/.source.replace("WC",Hc),x2=/(WCOD+)?/.source.replace("WCOD",m2),v2=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Hc),_2=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Hc),y2=new RegExp("^"+g2+x2+v2+_2+"$"),M2=["material","materials","bones","map"],Ic=class{constructor(t,e,n){let s=n||Te.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Te=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(p2,"")}static parseTrackName(t){let e=y2.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);M2.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Te.Composite=Ic;Te.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Te.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Te.prototype.GetterByBindingType=[Te.prototype._getValue_direct,Te.prototype._getValue_array,Te.prototype._getValue_arrayElement,Te.prototype._getValue_toArray];Te.prototype.SetterByBindingTypeAndVersioning=[[Te.prototype._setValue_direct,Te.prototype._setValue_direct_setNeedsUpdate,Te.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_array,Te.prototype._setValue_array_setNeedsUpdate,Te.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_arrayElement,Te.prototype._setValue_arrayElement_setNeedsUpdate,Te.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_fromArray,Te.prototype._setValue_fromArray_setNeedsUpdate,Te.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var yv=new Float32Array(1);typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");var Rn=[{id:"capi",name:"Dona Capi",desc:"Capivara zen numa banheira",color:"#c98a4b",stats:{vel:3,ace:3,cur:3,peso:4}},{id:"tuca",name:"Tuca",desc:"Tucano afobado no caixote de feira",color:"#ffb02e",stats:{vel:2,ace:5,cur:4,peso:1}},{id:"caramelo",name:"Caramelo",desc:"Vira-lata patrim\xF4nio nacional",color:"#e8a24a",stats:{vel:3,ace:4,cur:4,peso:2}},{id:"pintada",name:"Pintada",desc:"On\xE7a vaidosa no tronco turbinado",color:"#ff8a1f",stats:{vel:5,ace:2,cur:2,peso:4}},{id:"neide",name:"V\xF3 Neide",desc:"De bobes, na poltrona da sala",color:"#d96bff",stats:{vel:4,ace:2,cur:4,peso:3}},{id:"ze",name:"Z\xE9 Marmita",desc:"Entregador, sempre atrasado",color:"#ff3d4f",stats:{vel:4,ace:4,cur:2,peso:2}},{id:"juca",name:"Jacar\xE9 Juca",desc:"De bermuda, numa caixa de isopor",color:"#37c25b",stats:{vel:5,ace:1,cur:2,peso:5}},{id:"beto",name:"Boto Beto",desc:"Gal\xE3 de chap\xE9u branco, na canoa",color:"#ff7fb8",stats:{vel:3,ace:3,cur:5,peso:2}}],Du={cafe:{name:"Cafezinho",desc:"Um gole de turbo"},termica:{name:"Garrafa T\xE9rmica",desc:"Tr\xEAs goles de turbo",uses:3},chinelo:{name:"Chinelo Voador",desc:"Persegue quem est\xE1 na frente"},coco:{name:"Coco Rolante",desc:"Vai reto e quica nas muretas"},jaca:{name:"Jaca Mole",desc:"Largue atr\xE1s. Algu\xE9m vai pisar"},guarda:{name:"Guarda-sol",desc:"Bloqueia uma pancada"},pamonha:{name:"Carro da Pamonha",desc:"Onda sonora derruba quem est\xE1 perto"},apagao:{name:"Apag\xE3o",desc:"Corta a luz de todos \xE0 sua frente"},frevo:{name:"Frevo",desc:"Invenc\xEDvel e mais r\xE1pido"}},ln=[{id:"orla",name:"Ladeira da Orla",desc:"Morro colorido, mar e cal\xE7ad\xE3o",color:"#19b5e6"},{id:"arraial",name:"Arrai\xE1 do Bal\xE3o",desc:"Festa junina no p\xF4r do sol",color:"#ff7a2f"},{id:"mata",name:"Mata Acesa",desc:"Floresta que brilha de noite",color:"#22d39a"},{id:"marginal",name:"Marginal Neon",desc:"Chuva, viaduto e letreiro",color:"#b14dff"}],zr=["#ff3d4f","#2f9bff","#ffd02e","#3ddc6b","#ff7fd0","#ff8a1f","#35e0e0","#b57bff"];var Ut=5,bo=class{constructor(t){this.def=t,this.id=t.id;let e=t.points.map(r=>new B(r[0],r[1],r[2])),n=new ls(e,!0,"centripetal");n.arcLengthDivisions=2e3,this.length=n.getLength();let s=this.n=Math.round(this.length/2);this.step=this.length/s,this.samples=[];for(let r=0;r<s;r++){let a=n.getUtoTmapping(r/s),o=n.getPoint(a),l=n.getTangent(a),c=Math.hypot(l.x,l.z),h=l.x/c,f=l.z/c,u=a*e.length,d=Math.floor(u)%e.length,m=(d+1)%e.length,x=u-Math.floor(u),g=x*x*(3-2*x),p=t.points[d][3]||t.halfWidth,S=t.points[m][3]||t.halfWidth;this.samples.push({i:r,s:r/s,x:o.x,y:o.y,z:o.z,tx:h,tz:f,rx:-f,rz:h,slope:l.y/c,heading:Math.atan2(h,f),hw:p+(S-p)*g,curv:0})}for(let r=0;r<s;r++){let a=this.samples[(r-3+s)%s],o=this.samples[(r+3)%s],l=a.heading-o.heading;l=Math.atan2(Math.sin(l),Math.cos(l)),this.samples[r].curv=l/(6*this.step)}this.boosts=t.boosts||[],this.ramps=t.ramps||[],this.boxes=t.boxes||[]}at(t,e=0){let n=(t%1+1)%1*this.n,s=Math.floor(n)%this.n,r=n-Math.floor(n),a=this.samples[s],o=this.samples[(s+1)%this.n],l=(u,d)=>u+(d-u)*r,c=l(a.rx,o.rx),h=l(a.rz,o.rz),f=o.heading-a.heading;return f=Math.atan2(Math.sin(f),Math.cos(f)),{x:l(a.x,o.x)+c*e,y:l(a.y,o.y),z:l(a.z,o.z)+h*e,rx:c,rz:h,tx:l(a.tx,o.tx),tz:l(a.tz,o.tz),heading:a.heading+f*r,hw:l(a.hw,o.hw),curv:l(a.curv,o.curv),slope:l(a.slope,o.slope)}}project(t,e,n=-1){let s=this.samples,r=this.n,a=1e18,o=0;if(n<0)for(let u=0;u<r;u++){let d=(s[u].x-t)**2+(s[u].z-e)**2;d<a&&(a=d,o=u)}else for(let u=-14;u<=14;u++){let d=(n+u+r)%r,m=(s[d].x-t)**2+(s[d].z-e)**2;m<a&&(a=m,o=d)}let l=s[o],c=(t-l.x)*l.tx+(e-l.z)*l.tz,h=((o+c/this.step)/r%1+1)%1,f=this.at(h);return{i:o,s:h,lat:(t-f.x)*f.rx+(e-f.z)*f.rz,y:f.y,hw:f.hw,heading:f.heading,curv:f.curv,slope:f.slope}}distanceTo(t,e){let n=1e18;for(let s of this.samples){let r=(s.x-t)**2+(s.z-e)**2;r<n&&(n=r)}return Math.sqrt(n)}};var b2=30,Vc=1.15,Vn=i=>Math.atan2(Math.sin(i),Math.cos(i)),rn=(i,t,e)=>i<t?t:i>e?e:i,Uu=(i,t,e,n)=>i+(t-i)*(1-Math.exp(-e*n)),_i=(i,t)=>i+Math.random()*(t-i),Gc=[.75,1.7,3],S2=[0,.7,1.25,2],Nu={jaca:[34,12,2],coco:[24,20,6],guarda:[26,14,4],cafe:[14,20,14],chinelo:[0,20,18],termica:[0,8,24],pamonha:[2,8,8],apagao:[0,3,10],frevo:[0,2,16]},So=class{constructor(t,e,{laps:n=3,onEvent:s=()=>{},skill:r=.6,demo:a=!1}={}){this.track=t,this.laps=n,this.on=s,this.skill=r,this.demo=a,this.time=0,this.phase="grid",this.clock=0,this.ents=[],this.nextId=1,this.finishers=0,this.over=!1,this.racers=e.map((o,l)=>{let c=Rn.find(x=>x.id===o.char)||Rn[0],h=c.stats,f=Math.floor(l/2),u=-(7+f*6+l%2*3)/t.length,d=(l%2?1:-1)*Math.min(3.4,t.at(u).hw*.45),m=t.at(u,d);return{...o,k:l,st:h,x:m.x,y:m.y,z:m.z,h:m.heading,dir:m.heading,v:0,vy:0,air:!1,ground:m.y,slope:0,roll:0,top:24.6+h.vel*.55,acc:8+h.ace*2.1,turn:1.2+h.cur*.06,mass:.7+h.peso*.14,in:{s:0,d:0,b:0,i:0},pd:0,pi:0,steer:0,drift:0,charge:0,level:0,boostT:0,spinT:0,safeT:0,shield:0,frevo:0,dark:0,item:null,uses:0,rollT:0,prog:u,best:u,idx:-1,s:(u%1+1)%1,lat:d,hw:8,lap:1,place:l+1,done:!1,time:0,wrongT:0,off:!1,pressT:-9,event:null,trick:!1,wallT:0,landT:0,kx:0,kz:0,ai:{lat:_i(-3,3),t:0,use:0,drift:0,sk:_i(-.05,.05)}}}),this.boxes=[];for(let o of t.boxes){let l=t.at(o).hw,c=l>8?6:5;for(let h=0;h<c;h++){let f=t.at(o,(h-(c-1)/2)*(l*1.6/(c-1)));this.boxes.push({x:f.x,y:f.y+1,z:f.z,on:!0,t:0})}}}start(){this.phase="count",this.clock=0,this.cd=4}step(t){t=Math.min(t,.1);let e=Math.max(1,Math.ceil(t/.0175));for(let n of this.racers)n.event=null;for(let n=0;n<e;n++)this._step(t/e)}_step(t){if(this.clock+=t,this.phase==="count"){let n=Math.max(0,3-Math.floor(this.clock));if(n!==this.cd&&(this.cd=n,this.on("count",null,n),n===0)){this.phase="race";for(let s of this.racers)this._launch(s)}}let e=this.phase==="race";e&&(this.time+=t);for(let n of this.racers)(!n.pid||n.done||this.demo)&&this._ai(n,t),this._move(n,t,e);this._bump(t),e&&(this._entities(t),this._boxes(t),this._places())}_launch(t){let e=this.clock-t.pressT;if(!t.pid){Math.random()<.45&&this._boost(t,.8);return}t.in.d&&e<1.15?(this._boost(t,1.3),this.on("startboost",t)):t.in.d&&e>2&&(t.v=0,this._spin(t,!0))}_boost(t,e){t.boostT=Math.max(t.boostT,e),t.event="boost",this.on("boost",t,e)}_spin(t,e){return!e&&(t.safeT>0||t.frevo>0)?!1:!e&&t.shield>0?(t.shield=0,t.safeT=.8,this.on("shieldbreak",t),!1):(t.spinT=1e-4,t.drift=0,t.charge=0,t.level=0,t.boostT=0,t.safeT=2.6,t.event="hit",t.air||(t.vy=5,t.air=!0),this.on("hit",t),!0)}_groundAt(t,e){let n=e.y;t.onRamp=null;for(let s of this.track.ramps){let r=e.s-s.s;r-=Math.round(r),r*=this.track.length,r>=0&&r<=s.len&&Math.abs(e.lat-(s.lat||0))<=s.w/2&&(n+=s.h*r/s.len,t.onRamp=s)}return n}_move(t,e,n){let s=t.in,r=this.track,a=s.d&&!t.pd;a&&(t.pressT=this.clock);let o=!s.d&&t.pd;if(t.pd=s.d,t.boostT=Math.max(0,t.boostT-e),t.safeT=Math.max(0,t.safeT-e),t.shield=Math.max(0,t.shield-e),t.frevo>0&&(t.frevo-=e,t.frevo<=0&&(t.frevo=0,this.on("frevoend",t))),t.dark=Math.max(0,t.dark-e),t.landT=Math.max(0,t.landT-e),t.wallT=Math.max(0,t.wallT-e),t.rollT>0&&(t.rollT-=e,t.rollT<=0&&(t.item=this._pick(t),t.uses=t.item==="termica"?3:1,t.ai.use=_i(.8,5),this.on("itemready",t))),s.i!==t.pi&&(t.pi=s.i,n&&t.item&&!t.spinT&&!t.done&&this._use(t)),!n){t.steer=Uu(t.steer,s.s,10,e);return}t.steer=Uu(t.steer,rn(s.s,-1,1),16,e);let l=t.spinT>0;l&&(t.spinT+=e/1.15,t.spinT>=1&&(t.spinT=0));let c=t.boostT>0,h=t.frevo>0,f=t.top*(1-t.slope*.7)*(t.done?.8:1)*(t.mul||1);h&&(f*=1.24),c&&(f*=1.36),t.dark>0&&(f*=.84),t.off&&!c&&!h&&(f*=.62),s.b&&(f=-5),l&&(f=3);let u=l?26:t.v>f?s.b?34:t.off?26:13:c?52:t.acc*(t.v<10?1.5:1)*rn(1.15-t.v/Math.max(1,f)*.6,.4,1.2);if(t.v+=rn(f-t.v,-u*e,u*e),a&&!l&&(t.air?!t.hop&&!t.trick&&(t.trick=!0,t.event="cheer",this.on("trick",t)):(t.vy=4.6,t.air=!0,t.hop=!0,t.event="hop",this.on("hop",t))),s.d&&!t.drift&&!t.air&&!l&&t.v>12&&Math.abs(t.steer)>.22&&(t.drift=Math.sign(t.steer),t.charge=0,t.level=0),t.drift){t.charge+=e*(.72+.55*rn(t.steer*t.drift,-.4,1));let T=t.charge>Gc[2]?3:t.charge>Gc[1]?2:t.charge>Gc[0]?1:0;T>t.level&&this.on("mini",t,T),t.level=T,(!s.d||o||t.v<9)&&(t.level&&t.v>=9&&this._boost(t,S2[t.level]),t.drift=0,t.charge=0,t.level=0)}let d=t.air&&!t.hop?.35:1,m=rn(t.v/9,-.6,1),x=t.drift?t.drift*(t.turn*.98+t.steer*t.drift*.72):t.steer*t.turn*(1.1-.12*rn(t.v/30,0,1.3));l&&(x*=.2),t.h=Vn(t.h-x*d*m*e),t.dir=t.dir+Vn(t.h-t.dir)*(1-Math.exp(-(t.drift?5.2:11)*e)),t.kx*=Math.exp(-5*e),t.kz*=Math.exp(-5*e),t.x+=(Math.sin(t.dir)*t.v+t.kx)*e,t.z+=(Math.cos(t.dir)*t.v+t.kz)*e;let g=t.onRamp,p=r.project(t.x,t.z,t.idx),S=p.hw+Ut-1.1;if(Math.abs(p.lat)>S){let T=Math.sign(p.lat),_=r.at(p.s,T*S);t.x=_.x,t.z=_.z,p.lat=T*S;let E=Math.sin(t.dir-p.heading)*-T,A=E*t.v;if(A>0){A>5&&t.wallT<=0&&(t.wallT=.5,this.on("wall",t,A)),t.v*=1-rn(E*.55,0,.6)*(t.wallT>.45?1:3*e);let U=Math.cos(t.dir-p.heading)>=0?p.heading:p.heading+Math.PI,k=U+T*.06;t.dir=Vn(t.dir+Vn(k-t.dir)*(1-Math.exp(-14*e))),t.h=Vn(t.h+Vn(k-t.h)*(1-Math.exp(-7*e))),A>5&&(t.drift=0,t.charge=0,t.level=0)}}let v=p.s-t.s;v-=Math.round(v),t.prog+=v,t.s=p.s,t.idx=p.i,t.lat=p.lat,t.hw=p.hw,t.th=p.heading,t.curv=p.curv,t.off=!t.air&&Math.abs(p.lat)>p.hw+.3;let y=Math.cos(t.h-p.heading);t.slope=p.slope*y;let b=this._groundAt(t,p),M=Math.cos(t.dir-p.heading);if(t.air||(g&&!t.onRamp&&M>.4&&t.v>9?(t.air=!0,t.hop=!1,t.trick=!1,t.vy=rn(t.v*g.h/g.len*.9+3.5,5,13),this.on("jump",t)):(t.y=b,t.vy=0)),t.air&&(t.vy-=b2*e,t.y+=t.vy*e,t.y<=b)){let T=t.vy<-7;t.y=b,t.air=!1,t.hop||(t.landT=.3,t.event="land",this.on("land",t,T),t.trick&&this._boost(t,.9)),t.vy=0,t.hop=!1,t.trick=!1}if(t.ground=b,t.pitch=t.onRamp?Math.atan(t.onRamp.h/t.onRamp.len)+p.slope:p.slope,!t.air)for(let T of r.boosts){let _=p.s-T.s;_-=Math.round(_),_*=r.length,_>=-.5&&_<=T.len&&Math.abs(p.lat-(T.lat||0))<=T.w/2+.5&&t.boostT<.6&&this._boost(t,1.05)}t.wrongT=y<-.35&&t.v>4?t.wrongT+e:0;let w=rn(Math.floor(t.prog)+1,1,this.laps);w>t.lap&&(t.lap=w,this.on(w===this.laps?"finallap":"lap",t,w)),!t.done&&t.prog>=this.laps&&(t.done=!0,t.time=this.time,this.finishers++,t.finish=this.finishers,t.place=t.finish,t.item=null,t.rollT=0,t.event=t.finish<=3?"cheer":"sad",this.on("finish",t,t.finish))}_pick(t){let e=this.racers.length>1?(t.place-1)/(this.racers.length-1):0,n=0,s=[];for(let a in Nu){let o=Nu[a],l=t.place===1?o[0]:e<.5?o[0]+(o[1]-o[0])*e*2:o[1]+(o[2]-o[1])*(e-.5)*2;s.push([a,l]),n+=l}let r=Math.random()*n;for(let[a,o]of s)if((r-=o)<=0)return a;return"cafe"}_use(t){let e=t.item;--t.uses<=0&&(t.item=null),t.event="throw",t.ai.use=_i(.8,4);let n={x:Math.sin(t.h),z:Math.cos(t.h)};if(e==="cafe"||e==="termica")this._boost(t,1.35);else if(e==="chinelo"){let s=null;for(let r of this.racers)!r.done&&r.place<t.place&&(!s||r.place>s.place)&&(s=r);this._add("chinelo",t,t.x+n.x*2,t.z+n.z*2,{target:s,h:t.h,v:Math.max(40,t.v+12),life:9})}else if(e==="coco")this._add("coco",t,t.x+n.x*2.4,t.z+n.z*2.4,{h:t.h,v:Math.max(38,t.v+14),life:8,n:5});else if(e==="jaca")this._add("jaca",t,t.x-n.x*2.6,t.z-n.z*2.6,{h:t.h,v:0,life:60,arm:.5});else if(e==="guarda")t.shield=12;else if(e==="frevo")t.frevo=7,t.dark=0;else if(e==="pamonha")for(let s of this.racers)s!==t&&!s.done&&Math.hypot(s.x-t.x,s.z-t.z)<22&&this._spin(s)&&this.on("scored",t,s);else if(e==="apagao")for(let s of this.racers)s!==t&&!s.done&&s.place<t.place&&s.frevo<=0&&(s.shield>0?(s.shield=0,this.on("shieldbreak",s)):(s.dark=5,s.item&&(s.item=null)));this.on("use",t,e)}_add(t,e,n,s,r){let a=this.track.project(n,s,e.idx),o=a.hw+Ut-.8;if(Math.abs(a.lat)>o){let l=this.track.at(a.s,Math.sign(a.lat)*o);n=l.x,s=l.z}this.ents.push({id:this.nextId++,type:t,owner:e,x:n,z:s,y:a.y,idx:a.i,s:a.s,age:0,dead:!1,...r})}_entities(t){let e=this.track;for(let n of this.ents){if(n.age+=t,n.life-=t,n.life<=0){n.dead=!0,this.on("fizzle",null,n);continue}if(n.type==="chinelo"){let s,r=n.target;if(r&&!r.done&&Math.hypot(r.x-n.x,r.z-n.z)<26)s=Math.atan2(r.x-n.x,r.z-n.z);else{let a=e.at(n.s+12/e.length);s=Math.atan2(a.x-n.x,a.z-n.z)}n.h=Vn(n.h+rn(Vn(s-n.h),-5*t,5*t))}if(n.v){n.x+=Math.sin(n.h)*n.v*t,n.z+=Math.cos(n.h)*n.v*t;let s=e.project(n.x,n.z,n.idx),r=s.hw+Ut-.7;if(n.idx=s.i,n.s=s.s,n.y=s.y,Math.abs(s.lat)>r){let a=Math.sign(s.lat),o=e.at(s.s,a*r);n.x=o.x,n.z=o.z,n.type==="coco"&&Math.sin(n.h-s.heading)*-a>0&&(n.h=Vn(2*s.heading-n.h),this.on("bounce",null,n),--n.n<=0&&(n.dead=!0,this.on("smash",null,n)))}}if(!n.dead){for(let s of this.racers)if(!(s.done||s===n.owner&&n.age<(n.arm||.6)||s.y-n.y>1.8)&&Math.hypot(s.x-n.x,s.z-n.z)<Vc+(n.type==="jaca"?.7:.6)){n.dead=!0,this.on("smash",s,n),this._spin(s)&&n.owner!==s&&this.on("scored",n.owner,s);break}if(!n.dead&&n.v){for(let s of this.ents)if(s!==n&&!s.dead&&Math.hypot(s.x-n.x,s.z-n.z)<1.4){n.dead=s.dead=!0,this.on("smash",null,n),this.on("smash",null,s);break}}}}this.ents.some(n=>n.dead)&&(this.ents=this.ents.filter(n=>!n.dead))}_boxes(t){for(let e of this.boxes){if(!e.on){e.t-=t,e.t<=0&&(e.on=!0);continue}for(let n of this.racers)if(!n.done&&Math.abs(n.x-e.x)<1.9&&Math.abs(n.z-e.z)<1.9&&Math.abs(n.y-e.y)<3){e.on=!1,e.t=3.5,this.on("box",n,e),!n.item&&n.rollT<=0&&(n.rollT=1.5);break}}}_bump(){let t=this.racers;for(let e=0;e<t.length;e++)for(let n=e+1;n<t.length;n++){let s=t[e],r=t[n],a=r.x-s.x,o=r.z-s.z,l=Math.hypot(a,o);if(l>=2*Vc||Math.abs(s.y-r.y)>1.6)continue;let c=l>.01?a/l:1,h=l>.01?o/l:0,f=s.mass+r.mass,u=2*Vc-l;if(s.x-=c*u*r.mass/f,s.z-=h*u*r.mass/f,r.x+=c*u*s.mass/f,r.z+=h*u*s.mass/f,s.frevo>0&&r.frevo<=0){this._spin(r)&&this.on("scored",s,r);continue}if(r.frevo>0&&s.frevo<=0){this._spin(s)&&this.on("scored",r,s);continue}let d=(Math.sin(s.dir)*s.v+s.kx-Math.sin(r.dir)*r.v-r.kx)*c+(Math.cos(s.dir)*s.v+s.kz-Math.cos(r.dir)*r.v-r.kz)*h;if(d>0){let m=d*.9+1.5;s.kx-=c*m*r.mass/f,s.kz-=h*m*r.mass/f,r.kx+=c*m*s.mass/f,r.kz+=h*m*s.mass/f,d>1.5&&this.on("bump",s,r)}}}_places(){let t=this.racers.slice().sort((e,n)=>e.done&&n.done?e.finish-n.finish:e.done?-1:n.done?1:n.prog-e.prog);t.forEach((e,n)=>{e.place=n+1}),this.order=t}_ai(t,e){let n=t.ai,s=this.track,r=t.in;if(this.phase!=="race"){r.s=0,r.d=0;return}if(n.t-=e,n.t<=0&&(n.t=_i(1.2,3.2),n.lat=_i(-.55,.55)*t.hw,n.wob=_i(-.12,.12)*(1-this.skill),!t.item&&t.rollT<=0))for(let m of s.boxes){let x=m-t.s;x-=Math.floor(x),x*s.length<60&&(n.lat=(Math.floor(_i(0,5))-2)*t.hw*.4)}let a=9+Math.max(0,t.v)*.42,o=s.at(t.s+a/s.length),l=rn(n.lat+rn(o.curv*90,-1,1)*t.hw*.4,-t.hw*.75,t.hw*.75);for(let m of this.ents)if(m.type==="jaca"){let x=m.s-t.s;if(x-=Math.round(x),x*=s.length,x>0&&x<24){let g=s.project(m.x,m.z,m.idx).lat;Math.abs(g-t.lat)<2.4&&(l=g+(t.lat>=g?3.4:-3.4))}}let c=s.at(t.s+a/s.length,l),h=Math.atan2(c.x-t.x,c.z-t.z),f=Vn(t.h-h);r.s=rn(f*2.6+(n.wob||0),-1,1),r.b=0,t.drift?(n.drift-=e,r.d=n.drift>0&&f*t.drift>-.22?1:0):(r.d=Math.abs(o.curv)>.022&&Math.abs(f)>.2&&t.v>18&&!t.off&&Math.random()<e*(3+this.skill*4)||r.d&&t.hop?1:0,r.d&&(n.drift=_i(.9,2.3)));let u=null;for(let m of this.racers)m.pid&&!m.done&&(!u||m.prog>u.prog)&&(u=m);let d=u?(t.prog-u.prog)*s.length:0;if(t.mul=t.pid?.95:rn(.93+this.skill*.07+n.sk-rn(d,-120,120)*9e-4,.82,1.08),t.item&&!t.done&&(n.use-=e,n.use<=0)){let m=t.item,x=!0;m==="coco"?x=this.racers.some(g=>{if(g===t)return!1;let p=g.x-t.x,S=g.z-t.z;return Math.hypot(p,S)<45&&Math.abs(Vn(Math.atan2(p,S)-t.h))<.12}):m==="pamonha"?x=this.racers.some(g=>g!==t&&Math.hypot(g.x-t.x,g.z-t.z)<18):m==="cafe"||m==="termica"?x=Math.abs(t.curv)<.02&&!t.boostT:(m==="chinelo"||m==="apagao")&&(x=t.place>1),(x||n.use<-7)&&r.i++}}};var se=(i,t)=>i+Math.random()*(t-i);function w2(){let i=document.createElement("canvas");i.width=512,i.height=256;let t=i.getContext("2d"),e=(r,a)=>{t.save(),t.translate(r%4*128+64,(r>>2)*128+64),t.fillStyle=t.strokeStyle="#fff",a(),t.restore()},n=(r,a)=>{let o=t.createRadialGradient(0,0,0,0,0,r);a.forEach(([l,c])=>o.addColorStop(l,`rgba(255,255,255,${c})`)),t.fillStyle=o,t.beginPath(),t.arc(0,0,r,0,7),t.fill()};e(0,()=>{for(let[r,a,o]of[[0,0,34],[-20,10,24],[20,8,26],[4,-20,26],[-12,-14,22]])t.save(),t.translate(r,a),n(o,[[0,.75],[.65,.6],[1,0]]),t.restore()}),e(1,()=>{t.scale(.32,1),n(58,[[0,1],[.35,.95],[1,0]])}),e(2,()=>{t.lineJoin="round",t.lineWidth=10,t.beginPath();for(let r=0;r<10;r++){let a=r%2?22:48,o=r*Math.PI/5-Math.PI/2;t.lineTo(Math.cos(o)*a,Math.sin(o)*a)}t.closePath(),t.fill(),t.stroke()}),e(3,()=>{t.lineWidth=9,t.beginPath(),t.arc(0,0,46,0,7),t.stroke()}),e(4,()=>{t.rotate(.4),t.fillRect(-34,-20,68,40)}),e(5,()=>{t.beginPath(),t.moveTo(0,-52),t.quadraticCurveTo(38,0,0,52),t.quadraticCurveTo(-38,0,0,-52),t.fill()}),e(6,()=>{t.beginPath(),t.moveTo(0,-50),t.quadraticCurveTo(30,10,0,40),t.quadraticCurveTo(-30,10,0,-50),t.fill()}),e(7,()=>n(60,[[0,1],[.18,.7],[.5,.18],[1,0]]));let s=new gn(i);return s.flipY=!1,s}var E2=`attribute vec4 aCol; attribute vec3 aDat; uniform float uH; varying vec4 vC; varying float vT; varying float vR;
#include <fog_pars_vertex>
void main(){ vC=aCol; vT=aDat.y; vR=aDat.z; vec4 mvPosition=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*mvPosition;
 gl_PointSize=min(aDat.x*uH*projectionMatrix[1][1]*.5/max(.4,-mvPosition.z),uH*.6);
 vC.a*=smoothstep(.5,2.5,-mvPosition.z);
 #include <fog_vertex>
}`,T2=`uniform sampler2D map; varying vec4 vC; varying float vT; varying float vR;
void main(){ vec2 p=gl_PointCoord-.5; float c=cos(vR),s=sin(vR); p=vec2(c*p.x-s*p.y,s*p.x+c*p.y)+.5; if(p.x<0.||p.y<0.||p.x>1.||p.y>1.)discard;
 float t=floor(vT+.5); vec2 uv=(vec2(mod(t,4.),floor(t/4.))+p*.98+.01)*vec2(.25,.5); float a=texture2D(map,uv).a*vC.a; if(a<.01)discard; gl_FragColor=vec4(vC.rgb,a);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`,Ao=class{constructor(t,e,n){this.max=t,this.i=0,this.live=0;let s=this.geo=new $t;this.pos=new Float32Array(t*3).fill(-9999),this.col=new Float32Array(t*4),this.dat=new Float32Array(t*3),this.vel=new Float32Array(t*3),this.p=new Float32Array(t*8);let r=(a,o,l)=>{let c=new me(o,l);c.setUsage(_u),s.setAttribute(a,c)};r("position",this.pos,3),r("aCol",this.col,4),r("aDat",this.dat,3),this.mat=new _e({vertexShader:E2,fragmentShader:T2,uniforms:{map:{value:n},uH:{value:720}},transparent:!0,depthWrite:!1,blending:e?zn:Ui}),this.obj=new gi(s,this.mat),this.obj.frustumCulled=!1,this.obj.renderOrder=e?12:11}emit(t,e,n,s,r,a,o,l,c,h,f,{grav:u=0,drag:d=0,spin:m=0,a:x=1}={}){this.live++;let g=this.i=(this.i+1)%this.max,p=g*3,S=g*8,v=g*4;this.pos[p]=t,this.pos[p+1]=e,this.pos[p+2]=n,this.vel[p]=s,this.vel[p+1]=r,this.vel[p+2]=a,this.col[v]=o.r,this.col[v+1]=o.g,this.col[v+2]=o.b,this.col[v+3]=x,this.dat[p]=c,this.dat[p+1]=f,this.dat[p+2]=Math.random()*6.28,this.p.set([l,l,c,h,u,d,m,x],S)}update(t){let{p:e,pos:n,vel:s,col:r,dat:a}=this;if(!this.live){this.obj.visible=!1;return}this.obj.visible=!0;let o=0;for(let l=0;l<this.max;l++){let c=l*8;if(e[c]<=0)continue;o++;let h=l*3;if(e[c]-=t,e[c]<=0){n[h+1]=-9999,r[l*4+3]=0;continue}let f=1-e[c]/e[c+1],u=Math.exp(-e[c+5]*t);s[h]*=u,s[h+1]=s[h+1]*u-e[c+4]*t,s[h+2]*=u,n[h]+=s[h]*t,n[h+1]+=s[h+1]*t,n[h+2]+=s[h+2]*t,a[h]=e[c+2]+(e[c+3]-e[c+2])*Math.sqrt(f),a[h+2]+=e[c+6]*t,r[l*4+3]=e[c+7]*(f<.1?f*10:1-(f-.1)/.9)}this.live=o;for(let l in this.geo.attributes)this.geo.attributes[l].needsUpdate=!0}},He=i=>new It(i),Ou=[He("#ffffff"),He("#19e0d2"),He("#ffcf26"),He("#ff4fb0")],wo=["#ff3d4f","#ffd02e","#2f9bff","#3ddc6b","#ff7fd0"].map(He),Fu=He("#d9c7a6"),A2=He("#ffffff"),Eo=[He("#fff2a8"),He("#ffb02e"),He("#ff5a1f")],zu=He("#e8eef5"),To=He("#ffe14a"),Ro=class{constructor(t,e,n){this.q=n,this.scene=t,this.group=new sn,t.add(this.group);let s=w2();this.map=s,this.k=[.45,.8,1][n],this.soft=new Ao([350,700,1100][n],!1,s),this.glow=new Ao([350,700,1100][n],!0,s),this.group.add(this.soft.obj,this.glow.obj);let r=document.createElement("canvas");r.width=r.height=64;let a=r.getContext("2d"),o=a.createRadialGradient(32,32,4,32,32,32);o.addColorStop(0,"rgba(0,0,0,.62)"),o.addColorStop(.55,"rgba(0,0,0,.42)"),o.addColorStop(1,"rgba(0,0,0,0)"),a.fillStyle=o,a.fillRect(0,0,64,64),this.sh=new Js(new on(1,1).rotateX(-Math.PI/2),new Ue({map:new gn(r),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}),e),this.sh.frustumCulled=!1,this.sh.renderOrder=3,this.group.add(this.sh),this.SK=[120,260,420][n],this.si=0,this.sp=new Float32Array(this.SK*12).fill(-9999),this.sc=new Float32Array(this.SK*16);let l=this.sg=new $t;l.setAttribute("position",new me(this.sp,3)),l.setAttribute("color",new me(this.sc,4));let c=[];for(let d=0;d<this.SK;d++)c.push(d*4,d*4+2,d*4+1,d*4+1,d*4+2,d*4+3);l.setIndex(c),this.skid=new ee(l,new Ue({vertexColors:!0,transparent:!0,depthWrite:!1,side:xe,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3})),this.skid.frustumCulled=!1,this.skid.renderOrder=2,this.group.add(this.skid),this.last=new Map,this.rings=[];for(let d=0;d<6;d++){let m=new ee(new co(.86,1,40).rotateX(-Math.PI/2),new Ue({transparent:!0,depthWrite:!1,side:xe,blending:zn}));m.visible=!1,m.userData={t:1,r:1,d:1},this.rings.push(m),this.group.add(m)}let h=34,f=new Float32Array(h*9),u=new $t;for(let d=0;d<h;d++)for(let m=0;m<3;m++)f.set([(d+Math.random()*.6)/h*6.283,m,Math.random()*0+d*.37],d*9+m*3);u.setAttribute("position",new me(f,3)),this.lines=new ee(u,new _e({transparent:!0,depthTest:!1,depthWrite:!1,side:xe,uniforms:{uI:{value:0},uT:{value:0},uA:{value:1.7}},vertexShader:"uniform float uT,uA; varying float a; void main(){ float k=fract(sin(position.z*91.7+floor(uT*14.+position.z)*7.3)*437.5), an=position.x+k*.16; float tip=step(position.y,.5); float r=tip>.5?.74+k*.34:1.75; float w=(position.y-1.5)*2.*(1.-tip)*(.012+.014*k); vec2 d=vec2(cos(an),sin(an)), q=d*r+vec2(-d.y,d.x)*w; a=1.-tip; if(uA<1.)q.y*=1.; gl_Position=vec4(q,0.,1.); }",fragmentShader:"uniform float uI; varying float a; void main(){ gl_FragColor=vec4(1.,1.,1.,a*uI); }"})),this.lines.frustumCulled=!1,this.lines.renderOrder=30,this.group.add(this.lines),this.M=new oe,this.Q=new Oe,this.E=new mn(0,0,0,"YXZ"),this.P=new B,this.S=new B}ring(t,e,n,s,r,a=.6){let o=this.rings.find(l=>!l.visible)||this.rings[0];o.visible=!0,o.position.set(t,e+.3,n),o.material.color.set(r),Object.assign(o.userData,{t:0,r:s,d:a})}n(t){return Math.max(1,Math.round(t*this.k))}burst(t,e,n,s,r,{v:a=7,up:o=5,type:l=1,life:c=.6,size:h=.5,grav:f=14,add:u=!0,to:d=.05,spin:m=0,drag:x=1.5}={}){let g=u?this.glow:this.soft;for(let p=this.n(s);p--;){let S=se(0,6.28),v=se(.3,1)*a;g.emit(t,e,n,Math.cos(S)*v,se(.2,1)*o,Math.sin(S)*v,Array.isArray(r)?r[Math.random()*r.length|0]:r,c*se(.6,1.2),h*se(.7,1.3),d,l,{grav:f,spin:m*se(-1,1),drag:x})}}puff(t,e,n,s,r=zu,a=1.2,o=3){for(let l=this.n(s);l--;){let c=se(0,6.28);this.soft.emit(t,e+.2,n,Math.cos(c)*o*se(.4,1),se(.5,2),Math.sin(c)*o*se(.4,1),r,se(.4,.8),a*.4,a*1.8,0,{drag:3,spin:se(-2,2),a:.6})}}event(t,e,n){if(t==="hit")this.burst(e.x,e.y+1,e.z,14,To,{type:2,size:.75,to:.2,v:6,up:8,add:!1,life:.9,spin:6}),this.puff(e.x,e.y,e.z,8),this.ring(e.x,e.y,e.z,4,"#ffe14a",.4);else if(t==="mini")this.burst(e.x-Math.sin(e.h),e.y+.3,e.z-Math.cos(e.h),12,Ou[n],{v:5,up:5,size:.5});else if(t==="boost")this.burst(e.x-Math.sin(e.h)*1.2,e.y+.5,e.z-Math.cos(e.h)*1.2,12,Eo,{v:6,up:3,type:7,size:1}),this.ring(e.x,e.y,e.z,3,"#ffb02e",.35);else if(t==="box")this.burst(n.x,n.y,n.z,18,wo,{type:4,v:6,up:8,size:.42,to:.3,add:!1,life:1,spin:9}),this.burst(n.x,n.y,n.z,3,A2,{type:7,v:1,size:3,life:.3,grav:0});else if(t==="land")this.puff(e.x,e.y,e.z,n?12:5,Fu,1.3,4);else if(t==="wall")this.burst(e.x,e.y+.5,e.z,10,Eo,{v:7,up:5,size:.45});else if(t==="bump")this.burst((e.x+n.x)/2,e.y+.8,(e.z+n.z)/2,6,To,{type:2,v:4,up:4,size:.5,add:!1,life:.45});else if(t==="smash"){let s=n.type==="jaca",r=n.type==="coco";this.burst(n.x,n.y+.6,n.z,14,s?[He("#ffd84a"),He("#8fae3a")]:r?[He("#7a4a25"),He("#fff8ea")]:[He("#35b6ff"),He("#ffffff")],{type:s?6:4,add:!1,v:6,up:7,size:.5,to:.2,spin:8,life:.8}),this.puff(n.x,n.y,n.z,4)}else if(t==="use")if(n==="pamonha")for(let s=0;s<3;s++)this.ring(e.x,e.y+s*.5,e.z,22-s*5,["#ffe14a","#ffb02e","#fff"][s],.7+s*.12);else n==="apagao"?this.ring(e.x,e.y,e.z,30,"#7d6bff",.8):n==="frevo"?this.burst(e.x,e.y+1,e.z,30,wo,{type:4,add:!1,v:9,up:10,size:.5,to:.3,life:1.3,spin:9}):n==="guarda"&&this.ring(e.x,e.y,e.z,3,"#7fe8ff",.5);else if(t==="shieldbreak")this.burst(e.x,e.y+1,e.z,16,He("#9ff0ff"),{type:4,v:7,up:6,size:.4,spin:8});else if(t==="finish")for(let s=0;s<3;s++)this.burst(e.x+se(-3,3),e.y+3,e.z+se(-3,3),26,wo,{type:4,add:!1,v:8,up:11,size:.5,to:.35,grav:9,life:2,spin:8});else t==="trick"&&this.burst(e.x,e.y+1,e.z,10,To,{type:2,v:4,up:4,size:.55,grav:0})}racers(t,e,n){t.forEach((s,r)=>{let a=Math.sin(s.h),o=Math.cos(s.h),l=Math.max(0,s.y-s.ground),c=Math.max(.35,1-l*.14);this.E.set(-Math.atan(s.pitch||0)*Math.cos(s.h-(s.th||s.h)),s.h,0),this.Q.setFromEuler(this.E),this.P.set(s.x,s.ground+.06,s.z),this.S.set(2.5*c,1,3.3*c),this.M.compose(this.P,this.Q,this.S),this.sh.setMatrixAt(r,this.M);let h=s.x-a*.95,f=s.z-o*.95,u=m=>Math.random()<m*e*this.k,d=[[h+o*.75,f-a*.75],[h-o*.75,f+a*.75]];if(s.drift&&!s.air){let m=Ou[s.level];for(let[x,g]of d)u(60)&&this.glow.emit(x,s.y+.12,g,se(-3,3)-a*4,se(2,6),se(-3,3)-o*4,s.level?m:Eo[0],se(.2,.45),s.level?.55:.3,.05,1,{grav:14}),s.level&&u(30)&&this.glow.emit(x,s.y+.2,g,0,.5,0,m,.16,1.5,.8,7),u(16)&&this.soft.emit(x,s.y+.2,g,se(-1,1),se(.6,1.6),se(-1,1),zu,.6,.5,1.9,0,{a:.4,drag:2});this._skid(s,d,.42)}else this.last.delete(s);if(s.boostT>0&&u(80)){let m=d[Math.random()*2|0];this.glow.emit(m[0],s.y+.4,m[1],-a*6+se(-1,1),se(0,1.5),-o*6+se(-1,1),Eo[Math.random()*3|0],se(.18,.4),1.3,.1,7)}s.off&&Math.abs(s.v)>5&&u(34)&&this.soft.emit(h,s.y+.2,f,se(-2,2),se(1,3),se(-2,2),n||Fu,.7,.6,2.2,0,{a:.55,drag:2}),s.frevo>0&&u(50)&&this.glow.emit(s.x+se(-1,1),s.y+se(.3,2.2),s.z+se(-1,1),0,1,0,wo[Math.random()*5|0],.6,.7,.1,2,{spin:4}),s.spinT>0&&u(20)&&this.glow.emit(s.x+se(-1,1),s.y+2.2,s.z+se(-1,1),0,.8,0,To,.5,.5,.1,2,{spin:6})}),this.sh.instanceMatrix.needsUpdate=!0}_skid(t,e,n){let s=this.last.get(t);if(s&&Math.hypot(s[0][0]-e[0][0],s[0][1]-e[0][1])<.9)return;if(s&&Math.hypot(s[0][0]-e[0][0],s[0][1]-e[0][1])<4)for(let a=0;a<2;a++){let[o,l]=s[a],[c,h]=e[a],f=Math.hypot(c-o,h-l)||1,u=-(h-l)/f*.13,d=(c-o)/f*.13,m=this.si=(this.si+1)%this.SK;this.sp.set([o+u,s.y,l+d,o-u,s.y,l-d,c+u,t.y+.05,h+d,c-u,t.y+.05,h-d],m*12);for(let x=0;x<4;x++)this.sc.set([.05,.045,.06,n],m*16+x*4);this.skDirty=!0}let r=e.map(a=>a.slice());r.y=t.y+.05,this.last.set(t,r)}update(t){this.soft.update(t),this.glow.update(t),this.skDirty&&(this.skDirty=!1,this.sg.attributes.position.needsUpdate=!0,this.sg.attributes.color.needsUpdate=!0);for(let e of this.rings)if(e.visible){let n=e.userData;if(n.t+=t/n.d,n.t>=1){e.visible=!1;continue}let s=1-(1-n.t)**3;e.scale.setScalar(.5+n.r*s),e.material.opacity=(1-n.t)*.9}}setLines(t,e,n){this.lines.visible=t>.02;let s=this.lines.material.uniforms;s.uI.value=t,s.uT.value=e,s.uA.value=n}setHeight(t){this.soft.mat.uniforms.uH.value=t,this.glow.mat.uniforms.uH.value=t}dispose(){this.scene.remove(this.group),this.group.traverse(t=>{t.geometry&&t.geometry.dispose(),t.material&&(t.material.map&&t.material.map.dispose(),t.material.dispose())}),this.map.dispose()}},Co=class{constructor(t){this.r=t,this.scene=new Qs,this.cam=new Zs(-1,1,1,-1,0,1),this.quad=new ee(new on(2,2)),this.quad.frustumCulled=!1,this.scene.add(this.quad);let e={type:Bi,depthBuffer:!1};this.main=new pn(4,4,{type:Bi,samples:4}),this.a=new pn(4,4,e),this.b=new pn(4,4,e);let n="varying vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,0.,1.); }",s=(r,a)=>new _e({vertexShader:n,fragmentShader:r,uniforms:a,depthTest:!1,depthWrite:!1});this.bright=s("uniform sampler2D t; varying vec2 v; void main(){ vec3 c=min(texture2D(t,v).rgb,vec3(6.)); float l=max(c.r,max(c.g,c.b)); gl_FragColor=vec4(c*smoothstep(.95,1.7,l),1.); }",{t:{value:null}}),this.bright.toneMapped=!1,this.blur=s("uniform sampler2D t; uniform vec2 d; varying vec2 v; void main(){ vec3 c=texture2D(t,v).rgb*.227; c+=(texture2D(t,v+d*1.385).rgb+texture2D(t,v-d*1.385).rgb)*.316; c+=(texture2D(t,v+d*3.231).rgb+texture2D(t,v-d*3.231).rgb)*.07; gl_FragColor=vec4(c,1.); }",{t:{value:null},d:{value:new dt}}),this.blur.toneMapped=!1,this.comp=s(`uniform sampler2D t; uniform sampler2D b; varying vec2 v; void main(){ vec3 c=texture2D(t,v).rgb+texture2D(b,v).rgb*.55; gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`,{t:{value:null},b:{value:null}})}size(t,e){this.main.setSize(t,e),this.w=Math.max(2,t>>2),this.h=Math.max(2,e>>2),this.a.setSize(this.w,this.h),this.b.setSize(this.w,this.h)}_pass(t,e){this.quad.material=t,this.r.setRenderTarget(e),this.r.render(this.scene,this.cam)}finish(){let t=this.r;this.bright.uniforms.t.value=this.main.texture,this._pass(this.bright,this.a);for(let e of[1,2.2])this.blur.uniforms.t.value=this.a.texture,this.blur.uniforms.d.value.set(e/this.w,0),this._pass(this.blur,this.b),this.blur.uniforms.t.value=this.b.texture,this.blur.uniforms.d.value.set(0,e/this.h),this._pass(this.blur,this.a);this.comp.uniforms.t.value=this.main.texture,this.comp.uniforms.b.value=this.a.texture,this._pass(this.comp,null)}};function ku(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new $t,c=0;for(let h=0;h<i.length;++h){let f=i[h],u=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in f.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(f.attributes[d]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in f.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[d]===void 0&&(a[d]=[]),a[d].push(f.morphAttributes[d])}if(t){let d;if(e)d=f.index.count;else if(f.attributes.position!==void 0)d=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(e){let h=0,f=[];for(let u=0;u<i.length;++u){let d=i[u].index;for(let m=0;m<d.count;++m)f.push(d.getX(m)+h);h+=i[u].attributes.position.count}l.setIndex(f)}for(let h in r){let f=Bu(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in a){let f=a[h][0].length;if(f===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<f;++u){let d=[];for(let x=0;x<a[h].length;++x)d.push(a[h][x][u]);let m=Bu(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}return l}function Bu(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. InterleavedBufferAttributes are not supported."),null;if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.array.length}let a=new t(r),o=0;for(let c=0;c<i.length;++c)a.set(i[c].array,o),o+=i[c].array.length;let l=new me(a,e,n);return s!==void 0&&(l.gpuType=s),l}var Br=new B;function Cn(i,t,e,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;Br.copy(t),Br[n]=0,Br.normalize();let c=.5*a/(a+o),h=1-Br.angleTo(i)/l;return Math.sign(Br[e])===1?h*c:o/(a+o)+c+c*(1-h)}var Po=class extends kn{constructor(t=1,e=1,n=1,s=2,r=.1){if(s=s*2+1,r=Math.min(t/2,e/2,n/2,r),super(1,1,1,s,s,s),s===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let o=new B,l=new B,c=new B(t,e,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,f=this.attributes.normal.array,u=this.attributes.uv.array,d=h.length/6,m=new B,x=.5/s;for(let g=0,p=0;g<h.length;g+=3,p+=2)switch(o.fromArray(h,g),l.copy(o),l.x-=Math.sign(l.x)*x,l.y-=Math.sign(l.y)*x,l.z-=Math.sign(l.z)*x,l.normalize(),h[g+0]=c.x*Math.sign(o.x)+l.x*r,h[g+1]=c.y*Math.sign(o.y)+l.y*r,h[g+2]=c.z*Math.sign(o.z)+l.z*r,f[g+0]=l.x,f[g+1]=l.y,f[g+2]=l.z,Math.floor(g/d)){case 0:m.set(1,0,0),u[p+0]=Cn(m,l,"z","y",r,n),u[p+1]=1-Cn(m,l,"y","z",r,e);break;case 1:m.set(-1,0,0),u[p+0]=1-Cn(m,l,"z","y",r,n),u[p+1]=1-Cn(m,l,"y","z",r,e);break;case 2:m.set(0,1,0),u[p+0]=1-Cn(m,l,"x","z",r,t),u[p+1]=Cn(m,l,"z","x",r,n);break;case 3:m.set(0,-1,0),u[p+0]=1-Cn(m,l,"x","z",r,t),u[p+1]=1-Cn(m,l,"z","x",r,n);break;case 4:m.set(0,0,1),u[p+0]=1-Cn(m,l,"x","y",r,t),u[p+1]=1-Cn(m,l,"y","x",r,e);break;case 5:m.set(0,0,-1),u[p+0]=Cn(m,l,"x","y",r,t),u[p+1]=1-Cn(m,l,"y","x",r,e);break}}};var Hu={},Vu=i=>Hu[i]||(Hu[i]=new It(i)),ds=i=>new B(i[0],i[1],i[2]),R2=new B(0,1,0),Gu=new B(0,0,1),xn=class{constructor(t=2){this.q=t,this.list=[],this.k=[.38,.52,.66][t]}n(t,e=4){return Math.max(e,Math.round(t*this.k))}add(t,e,n={}){let s=t.attributes.position.count,r=t.attributes.position,a=new Float32Array(s*3),o=new Float32Array(s).fill(n.g===void 0?.35:n.g),l=typeof e=="function"?e:null,c=l?null:Vu(e);for(let d=0;d<s;d++){let m=l?Vu(l(r.getX(d),r.getY(d),r.getZ(d))):c;a[d*3]=m.r,a[d*3+1]=m.g,a[d*3+2]=m.b}let h=n.s===void 0?[1,1,1]:typeof n.s=="number"?[n.s,n.s,n.s]:n.s,f=n.q||new Oe().setFromEuler(new mn(...n.r||[0,0,0]));t.applyMatrix4(new oe().compose(ds(n.p||[0,0,0]),f,ds(h)));let u=new $t;return u.setAttribute("position",t.attributes.position),u.setAttribute("normal",t.attributes.normal),u.setAttribute("color",new me(a,3)),u.setAttribute("gloss",new me(o,1)),t.index?u.setIndex(Array.from(t.index.array)):u.setIndex(Array.from({length:s},(d,m)=>m)),this.list.push(u),this}sph(t,e,n,s={}){let r=typeof n=="number"?[n,n,n]:n,a=Math.max(...r),o=s.seg||(a>.28?[28,19]:a>.15?[18,12]:a>.06?[11,7]:[8,5]);return this.add(new vi(1,this.n(o[0],5),this.n(o[1],4),s.ph||0,s.pl||Math.PI*2,s.th||0,s.tl||Math.PI),t,{...s,p:e,s:r})}box(t,e,n,s={}){let r=Math.min(s.rad===void 0?.03:s.rad,Math.min(...n)*.49),a=r<.021||this.q===0&&r<.1||this.q===1&&r<.035?new kn(...n):new Po(n[0],n[1],n[2],Math.min(this.q||1,s.rs||1),r);return this.add(a,t,{...s,p:e})}cyl(t,e,n,s,r,a={}){return this.add(new xi(n,s,r,this.n(a.seg||(Math.max(n,s)>.15?18:9),5),1,!!a.open),t,{...a,p:e})}tor(t,e,n,s,r={}){return this.add(new ho(n,s,this.n(r.sr||6,3),this.n(r.seg||18,7),r.arc||Math.PI*2),t,{...r,p:e})}limb(t,e,n,s,r,a={}){let o=ds(e),l=ds(n),c=l.clone().sub(o),h=c.length(),f=new Oe().setFromUnitVectors(R2,c.normalize()),u=[],d=this.n(3,2);for(let m=0;m<=d;m++){let x=-Math.PI/2+m/d*Math.PI/2;u.push(new dt(Math.max(1e-4,Math.cos(x)*s),Math.sin(x)*s))}for(let m=0;m<=d;m++){let x=m/d*Math.PI/2;u.push(new dt(Math.max(1e-4,Math.cos(x)*r),h+Math.sin(x)*r))}return this.add(new Pr(u,this.n(a.seg||(Math.max(s,r)>.12?14:8),5)),t,{...a,p:e,q:f})}lathe(t,e,n={}){return this.add(new Pr(e.map(s=>new dt(s[0],s[1])),this.n(n.seg||18,6)),t,n)}tube(t,e,n,s={}){let r=new ls(e.map(ds)),a=this.n(s.seg||e.length*4,3),o=this.n(s.rs||6,3),l=new fo(r,a,n,o);if(s.taper){let c=l.attributes.position;for(let h=0;h<=a;h++){let f=r.getPointAt(h/a),u=s.taper(h/a);for(let d=0;d<=o;d++){let m=h*(o+1)+d;c.setXYZ(m,f.x+(c.getX(m)-f.x)*u,f.y+(c.getY(m)-f.y)*u,f.z+(c.getZ(m)-f.z)*u)}}}return this.add(l,t,s)}spot(t,e,n,s,r,a=r,o={}){let l=ds(s).normalize(),c=1/Math.sqrt((l.x/n[0])**2+(l.y/n[1])**2+(l.z/n[2])**2),h=l.clone().multiplyScalar(c),f=new B(h.x/n[0]**2,h.y/n[1]**2,h.z/n[2]**2).normalize(),u=new Oe().setFromUnitVectors(Gu,f);return o.roll&&u.multiply(new Oe().setFromAxisAngle(Gu,o.roll)),h.add(ds(e)),o.ring?this.tor(t,[h.x,h.y,h.z],r,r*.36,{q:u,seg:7,sr:3,s:[1,a/r,.5],g:o.g,arc:o.arc}):this.sph(t,[h.x,h.y,h.z],[r,a,o.t||.014],{q:u,seg:[8,5],g:o.g})}build(){let t=this.list.length?ku(this.list):new $t;return this.list.forEach(e=>e.dispose()),this.list=[],t.attributes.position&&t.computeBoundingSphere(),t}},kr={uSky:{value:new It},uGnd:{value:new It},uSun:{value:new It},uDir:{value:new B(0,1,0)}},Wu=!1;function Wc(i){Wu=i}function Xc(i,t){let e=1/Math.PI;kr.uSky.value.set(i.sky).multiplyScalar(i.hemi*e),kr.uGnd.value.set(i.ground).multiplyScalar(i.hemi*e),kr.uSun.value.set(i.sun).multiplyScalar(i.sunI*e),kr.uDir.value.copy(t).normalize()}function C2(){let i=new Ue({vertexColors:!0}),t=i.userData.u={uRim:{value:.32},uT:{value:0},uInv:{value:0},uDark:{value:0},uFlash:{value:0}};return i.onBeforeCompile=e=>{Object.assign(e.uniforms,t,kr),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
attribute float gloss; varying vec3 vLz; varying vec4 vEx; uniform vec3 uSky,uGnd,uSun,uDir; uniform float uRim;`).replace("#include <project_vertex>",`#include <project_vertex>
        vec3 nW=normalize(mat3(modelMatrix)*normal), vW=normalize(cameraPosition-(modelMatrix*vec4(transformed,1.)).xyz); float nv=max(dot(nW,vW),0.), up=nW.y*.5+.5;
        float rm=(1.-nv)*(1.-nv)*(1.-nv); float sp=pow(max(dot(nW,normalize(vW+uDir)),0.),40.)*gloss;
        vLz=(mix(uGnd,uSky,up)+uSun*max(dot(nW,uDir),0.))*mix(.80,1.06,up); vEx=vec4(uSun*sp*1.1+vec3(rm*uRim*.3*(.45+.55*clamp(nW.y+.4,0.,1.))),rm); vLz+=rm*uRim*.7*(.45+.55*clamp(nW.y+.4,0.,1.));`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vLz; varying vec4 vEx; uniform float uT,uInv,uDark,uFlash;`).replace("#include <opaque_fragment>",`outgoingLight=diffuseColor.rgb*vLz+vEx.rgb;
        if(uInv>.01){ vec3 rb=.5+.5*cos(uT*7.+gl_FragCoord.y*.02+vec3(0.,2.1,4.2)); outgoingLight=mix(outgoingLight,outgoingLight*.55+rb*(.35+vEx.a),uInv); }
        outgoingLight*=1.-uDark*.72; outgoingLight+=uFlash;
        #include <opaque_fragment>`)},i.customProgramCacheKey=()=>"vinylL",i}function qc(i={}){if(Wu)return C2();let t=new uo({vertexColors:!0,shininess:48,specular:16777215,...i}),e=t.userData.u={uRim:{value:.32},uT:{value:0},uInv:{value:0},uDark:{value:0},uFlash:{value:0}};return t.onBeforeCompile=n=>{Object.assign(n.uniforms,e),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
attribute float gloss; varying float vGl; varying float vUp;`).replace("#include <project_vertex>",`#include <project_vertex>
vGl=gloss; vUp=normalize(mat3(modelMatrix)*objectNormal).y;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying float vGl; varying float vUp; uniform float uRim,uT,uInv,uDark,uFlash;`).replace("#include <specularmap_fragment>","float specularStrength=vGl;").replace("#include <opaque_fragment>",`float rm=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.);
        outgoingLight*=mix(.80,1.06,vUp*.5+.5);
        outgoingLight+=rm*uRim*(.45+.55*clamp(vUp+.4,0.,1.))*(diffuseColor.rgb*.7+.3);
        vec3 rb=.5+.5*cos(uT*7.+vViewPosition.y*3.+vViewPosition.x*2.+vec3(0.,2.1,4.2));
        outgoingLight=mix(outgoingLight,outgoingLight*.55+rb*(.35+rm),uInv);
        outgoingLight*=1.-uDark*.72; outgoingLight+=uFlash;
        #include <opaque_fragment>`)},t.customProgramCacheKey=()=>"vinyl1",t}var Io="#c98d52",Hr="#b67a42",Lo="#d9a368",Do="#8a5a30",Xu="#e9d6a6",P2="#cfd8e2";function $c(i,t,e){let n=new xn(i),s=[0,0,Math.PI/2];for(let r of[-1,1]){n.cyl("#aeb9c6",[r*t,0,0],.2,.2,.13,{r:s,seg:18,g:1}),n.tor(P2,[r*(t+.05),0,0],.17,.035,{r:[0,Math.PI/2,0],seg:18,sr:5,g:1.4}),n.cyl("#4a5260",[r*(t+.058),0,0],.135,.135,.03,{r:s,seg:14,g:.5});for(let a=0;a<5;a++){let o=a/5*Math.PI*2;n.sph("#f4f8ff",[r*(t+.075),Math.cos(o)*.1,Math.sin(o)*.1],.034,{g:1.6,seg:[5,3]})}n.cyl(e,[r*(t+.08),0,0],.055,.055,.06,{r:s,seg:8,g:.8})}for(let r of[-1,1]){n.cyl("#59616e",[r*(t-.066),0,0],.15,.15,.012,{r:s,seg:14,g:.4});for(let a=0;a<3;a++){let o=a/3*Math.PI*2;n.box("#dfe6ee",[r*(t-.076),Math.cos(o)*.08,Math.sin(o)*.08],[.012,.1,.045],{r:[o,0,0],rad:0,g:1})}}return n.cyl("#79838f",[0,0,0],.035,.035,t*2,{r:s,seg:6,g:.8}),n}function qu(i,t){let e=new xn(i);e.box(Do,[0,.02,0],[1.12,.12,.2],{rad:.03}),e.cyl("#79838f",[0,.1,0],.05,.06,.1,{g:1}),e.cyl(t,[0,.58,-.27],.035,.035,.62,{r:[0,0,Math.PI/2],g:.5});for(let n of[-1,1])e.tube(Xu,[[n*.47,.06,0],[n*.42,.3,-.08],[n*.3,.58,-.27]],.024,{rs:5,seg:6,g:.05}),e.tor(Xu,[n*.47,.05,0],.075,.025,{r:[0,Math.PI/2,0],seg:8,sr:4,g:.05}),e.sph("#fff3cf",[n*.32,.58,-.27],.055,{g:.4});return e}function Hi(i,t=[Io,Lo,Hr],e=1.02){let n=e/3;for(let s=0;s<3;s++)i.box(t[s],[(s-1)*n,.33+s%2*.008,s===1?.04:0],[n-.018,.075,2.06+(s===1?.12:0)],{rad:.025,g:.15});i.box(Do,[0,.25,-.72],[1.15,.1,.2]),i.box(Do,[0,.27,.1],[e,.06,.14]);for(let s of[-1,1])for(let r of[-.72,.1])i.sph("#dfe6ee",[s*n,.378,r],.026,{g:1.2})}function Zc(i,t,e){let n=new xn(i),s=[t*(e.el===void 0?.13:e.el),-.17,.24],r=e.hand||[-t*.02,-.05,.55];if(n.limb(e.up,[0,0,0],s,.1*e.w,.085*e.w,{g:e.g}),n.limb(e.low||e.up,s,r,.08*e.w,.07*e.w,{g:e.g}),e.cuff&&n.tor(e.cuff,[s[0]*.55+r[0]*.45,s[1]*.55+r[1]*.45,s[2]*.55+r[2]*.45],.078*e.w,.03,{r:[0,0,0],seg:10,sr:4}),n.sph(e.paw,r,[.095*e.w,.09*e.w,.1*e.w]),e.fing)for(let a=-1;a<=1;a++)n.sph(e.fing,[r[0]+a*.05,r[1]+.035,r[2]+.065],.035);if(e.feath)for(let a=0;a<3;a++)n.sph(e.feath,[t*(.12-a*.02),-.24+a*.03,.1+a*.13],[.05,.12,.09],{r:[.5,0,t*.3]});return n}function Yu(i,t){let e=a=>{let o=new xn(i);for(let l of[-1,1])a(o,l);return o},n=a=>a*(t.yaw||.25),s="#221c28",r=(a,o,l,c)=>{let h=n(a);return[a*t.x+o*Math.cos(h)+c*Math.sin(h),l,-o*Math.sin(h)+c*Math.cos(h)]};return{open:e((a,o)=>{let l=t.r,c=[0,n(o),0];if(a.sph("#ffffff",[o*t.x,0,0],[l*.86,l*1.12,l*.5],{r:c,seg:[14,10],g:.9}),a.sph(t.iris,r(o,-o*l*.12,-l*.02,l*.3),[l*.56,l*.74,l*.28],{r:c,seg:[12,8],g:.8}),a.sph(s,r(o,-o*l*.12,-l*.02,l*.42),[l*.38,l*.54,l*.2],{r:c,seg:[10,7],g:1}),a.sph("#ffffff",r(o,l*.14,l*.3,l*.56),[l*.17,l*.2,l*.08],{r:c,seg:[7,5],g:.4}),a.sph("#ffffff",r(o,-l*.26,-l*.26,l*.56),[l*.08,l*.09,l*.06],{r:c,seg:[6,4],g:.4}),t.lid&&a.sph(t.lidC,[o*t.x,0,0],[l*.95,l*1.22,l*.72],{r:[t.lidTilt||-.12,n(o),o*(t.lidRoll||0)],th:0,tl:Math.PI*t.lid,seg:[14,6]}),t.lash)for(let h=0;h<3;h++)a.limb(s,r(o,o*l*(.4+h*.22),l*(1-h*.24),l*.3),r(o,o*l*(.75+h*.36),l*(1.45-h*.3),l*.35),.018,.006,{seg:5})}),closed:e((a,o)=>a.tor(s,[o*t.x,t.r*.25,t.r*.34],t.r*.68,.02,{r:[0,n(o),Math.PI],arc:Math.PI,seg:10,sr:4})),happy:e((a,o)=>a.tor(s,[o*t.x,-t.r*.3,t.r*.36],t.r*.72,.027,{r:[0,n(o),0],arc:Math.PI,seg:10,sr:4})),x:e((a,o)=>{for(let l of[-1,1])a.box(s,[o*t.x,0,t.r*.42],[t.r*1.9,.05,.045],{r:[0,n(o),l*.8],rad:.02})})}}var Qt=i=>new xn(i),Yc=(i,t,e,n,s=.1,r=.016)=>i.tor(t,[0,e,n],s,r,{r:[.25,0,Math.PI],arc:Math.PI,seg:10,sr:4}),$u={capi(i){let t="#b9794a",e="#8f5834",n=Qt(i),s=Qt(i),r=Qt(i),a=Qt(i),o=Qt(i);Hi(n),n.lathe((c,h)=>h<.1?"#7fd3dc":"#fdfbf6",[[0,0],[.34,0],[.44,.06],[.5,.2],[.54,.4],[.6,.43],[.6,.48],[.52,.49],[.47,.42]],{p:[0,.4,-.12],s:[1,1,1.42],seg:24,g:1}),n.cyl("#a5ecf2",[0,.8,-.12],.49,.49,.02,{s:[1,1,1.42],seg:20,g:1.4});for(let c of[-1,1])for(let h of[-.6,.36])n.sph("#ffc83d",[c*.33,.42,h],[.08,.07,.1],{g:1.2});n.tube("#ffc83d",[[0,.72,.72],[0,1,.72],[0,1.06,.6],[0,.98,.54]],.035,{g:1.4,seg:8});for(let c of[-1,1])n.sph(c<0?"#ff5a5a":"#4aa8ff",[c*.12,.93,.7],.05,{g:1});n.box("#ffd84a",[.5,.93,-.35],[.17,.09,.25],{rad:.03,g:.05}),n.box("#ff9fc6",[-.5,.92,-.3],[.13,.07,.2],{rad:.03,g:.7}),s.sph(t,[0,.24,0],[.38,.42,.34]),s.sph("#d29a68",[0,.2,.13],[.27,.33,.24]);for(let c=-3;c<=3;c++)s.sph("#fffaf0",[Math.sin(c*.42)*.25,.47-Math.cos(c*.42)*.07,.05+Math.cos(c*.42)*.24],.042,{g:1.5});r.sph(t,[0,.27,-.02],[.36,.34,.35]),r.box(t,[0,.2,.27],[.47,.36,.46],{rad:.15,rs:2}),r.box(e,[0,.23,.47],[.4,.25,.13],{rad:.06,rs:2});for(let c of[-1,1])r.sph("#3b2418",[c*.09,.29,.535],[.035,.05,.025]),r.sph("#ff9a86",[c*.25,.2,.2],[.03,.06,.07],{g:.1});Yc(r,"#4a2a1a",.15,.53,.08),r.box("#fff",[0,.07,.49],[.09,.07,.03],{rad:.012}),r.sph((c,h,f)=>Math.sin(Math.atan2(c,f)*8)>0?"#ff7fa8":"#fff4ea",[0,.45,-.08],[.41,.25,.4],{tl:Math.PI*.6,r:[-.22,0,0],seg:[48,8],g:1});for(let c=0;c<14;c++){let h=c/14*Math.PI*2,f=Math.sin(h)*.385,u=Math.cos(h)*.375;r.sph("#ff7fa8",[f,.4+u*.22,-.08+u],[.085,.05,.085],{g:.5})}for(let c=0;c<6;c++){let h=c/6*Math.PI*2;r.sph("#fff",[.24+Math.cos(h)*.065,.5+Math.sin(h)*.065,.245],[.045,.045,.025],{r:[-.2,.5,0],g:.4})}r.sph("#ffc83d",[.245,.5,.265],[.045,.045,.03]);for(let c of[-1,1])a.sph(e,[c*.33,.05,0],[.09,.1,.05],{r:[0,0,-c*.5]}),a.sph("#e0a37c",[c*.335,.05,.03],[.05,.06,.03],{r:[0,0,-c*.5]});return[[.3,.02,.5,.13],[-.28,.04,.48,.15],[0,.02,.6,.12],[.42,.03,.1,.14],[-.42,.02,.15,.13],[.4,.05,-.35,.17],[-.4,.05,-.4,.16],[.15,.06,-.62,.18],[-.15,.03,-.64,.15],[-.05,.16,-.62,.1],[.3,.16,-.45,.09]].forEach(c=>o.sph("#ffffff",[c[0],c[1],c[2]],c[3],{seg:[10,7],g:1.3})),{seat:[0,.6,-.2],neck:[0,.5,0],hub:"#22b8b4",grip:"#22b8b4",kart:n,tor:s,head:r,s1:a,s1At:[0,.36,-.04],s1In:"head",s2:o,s2At:[0,.82,-.12],s2In:"kart",arm:{up:t,paw:e,w:1.02,el:.02},sh:[.3,.36,.06],eyes:{x:.235,y:.37,z:.245,r:.085,yaw:.5,iris:"#5a3620",lid:.46,lidC:"#a56a3f"},sec:{s1:[.5,.3,.9],s2:[.25,.25,.5]},bob:1}},tuca(i){let t="#24222e",e=Qt(i),n=Qt(i),s=Qt(i),r=Qt(i),a=Qt(i);Hi(e,["#d9a368","#e6b87c","#c98d52"]);for(let c of[-1,1])for(let h=0;h<2;h++)e.box(h?"#e6b87c":"#d39a5c",[c*.47,.48+h*.19,-.25],[.05,.15,1.2],{rad:.015,g:.1});for(let c=0;c<2;c++)e.box(c?"#e6b87c":"#d39a5c",[0,.48+c*.19,-.87],[.98,.15,.05],{rad:.015,g:.1}),e.box("#d39a5c",[0,.48+c*.15,.36],[.98,.13,.05],{rad:.015,g:.1});for(let c of[-1,1])for(let h of[-.83,.32])e.box(Do,[c*.44,.56,h],[.07,.42,.07],{rad:.01});e.box("#19a55a",[0,.62,-.905],[.5,.2,.02],{rad:.006}),e.sph("#ffd02e",[0,.62,-.915],[.08,.08,.02]),[["#ff8a1f",.3,.68,-.7,.13],["#e8323c",-.32,.68,-.68,.12],["#ffd02e",.05,.7,-.74,.12],["#7ac943",-.13,.72,-.66,.11],["#ff8a1f",.2,.8,-.68,.1]].forEach(c=>e.sph(c[0],[c[1],c[2],c[3]],c[4],{seg:[12,8],g:.8})),e.sph("#e8a62a",[-.36,.86,-.62],[.1,.15,.1],{seg:[10,7]});for(let c=0;c<5;c++)e.limb("#3aa845",[-.36,.98,-.62],[-.36+Math.cos(c*1.26)*.12,1.13,-.62+Math.sin(c*1.26)*.12],.03,.006,{seg:5});n.sph((c,h,f)=>f>.45&&h>-.35?"#fff4d8":t,[0,.24,0],[.31,.38,.3]),n.tor("#ff4f5e",[0,.47,.01],.2,.06,{r:[Math.PI/2-.12,0,0],seg:14}),n.sph("#ff4f5e",[.08,.38,.25],[.06,.13,.04],{r:[.2,0,.3]}),n.sph("#e23a4c",[-.02,.37,.27],[.05,.11,.04],{r:[.2,0,-.3]}),s.sph((c,h,f)=>f>.3&&h<.25?"#fff4d8":t,[0,.27,0],[.32,.33,.32],{seg:[26,18]});for(let c of[-1,1])s.spot("#1fb6ff",[0,.27,0],[.32,.33,.32],[c*.62,.32,.75],.135,.14,{t:.03});let l=[[0,.27,.24],[0,.33,.5],[0,.31,.74],[0,.2,.93]];s.tube((c,h,f)=>f>.82?"#2a2030":f>.74?"#e8323c":h>.37?"#ffd23a":"#ff8f1f",l,.165,{seg:14,rs:12,g:.9,taper:c=>Math.sqrt(1-Math.pow(c,3.2))*(1-c*.22)+.01}),s.tor(t,[0,.27,.29],.155,.025,{seg:14,sr:4});for(let c=0;c<4;c++)s.limb(c%2?"#ff4f5e":t,[0,.55,-.05-c*.04],[(c-1.5)*.09,.74-Math.abs(c-1.5)*.03,-.16-c*.045],.05,.018,{seg:6});r.tube((c,h,f)=>f>.44?"#2a2030":"#f4731a",[[0,0,0],[0,-.03,.24],[0,-.07,.5]],.1,{seg:8,rs:9,g:.8,taper:c=>Math.sqrt(1-Math.pow(c,3))*(1-c*.3)+.01}),r.sph("#e8323c",[0,.035,.2],[.06,.02,.18]);for(let c=-1;c<=1;c++)a.sph(c?t:"#33303f",[c*.1,.12,-.17],[.075,.28,.035],{r:[-.75,0,-c*.3]});return a.sph("#e8323c",[0,0,-.04],[.12,.08,.09]),{seat:[0,.55,-.12],neck:[0,.49,0],hub:"#ff8f1f",grip:"#19a55a",kart:e,tor:n,head:s,s1:r,s1At:[0,.17,.26],s1In:"head",s2:a,s2At:[0,.12,-.24],s2In:"tor",arm:{up:t,low:"#33303f",paw:"#33303f",w:.95,feath:t},sh:[.27,.36,.02],eyes:{x:.2,y:.385,z:.285,r:.1,yaw:.62,iris:"#1b5fa8"},sec:{s1:[1.3,.1,.1],s2:[.9,.6,.4]},beak:1,bob:1.6}},caramelo(i){let t="#e2a04f",e="#f7dcae",n="#9c6230",s=Qt(i),r=Qt(i),a=Qt(i),o=Qt(i),l=Qt(i);Hi(s,["#4fa3d9","#f4f1e6","#4fa3d9"]);for(let c of[-1,1])s.box("#d8453e",[c*.2,.6,.78],[.46,.06,.5],{r:[0,0,-c*.62],rad:.02});s.box("#fff1d6",[0,.49,.74],[.52,.26,.36],{rad:.02}),s.sph("#3a2620",[0,.49,.925],[.12,.12,.015]),s.box("#b2332f",[0,.735,.78],[.09,.06,.54],{rad:.02});for(let c of[-1,1])s.box(Lo,[c*.47,.5,-.35],[.06,.26,1.05],{rad:.02});s.box(Io,[0,.56,-.86],[.98,.4,.06],{rad:.025}),s.limb("#fffdf2",[-.16,.6,-.905],[.16,.6,-.905],.045,.045,{g:.5});for(let c of[-1,1])for(let h of[-1,1])s.sph("#fffdf2",[c*.19,.6+h*.045,-.905],.062,{g:.5});s.lathe("#e0453e",[[0,0],[.17,0],[.13,.12],[.11,.12],[.1,.05],[0,.05]],{p:[.3,.78,-.8],seg:14,g:.8}),s.sph("#8a5230",[.3,.86,-.8],[.1,.06,.1],{seg:[8,6]}),r.sph(t,[0,.24,0],[.31,.39,.3]),r.sph(e,[0,.2,.1],[.22,.31,.23]),r.tor("#e8323c",[0,.46,0],.21,.055,{r:[Math.PI/2-.1,0,0],seg:14}),r.add(new xn(i).sph("#e8323c",[0,0,0],[.17,.15,.03],{seg:[3,4]}).list[0],"#e8323c",{p:[0,.34,.29],r:[-.25,0,0]});for(let c of[[-.07,.36,.31],[.07,.36,.31],[0,.29,.325]])r.sph("#fff",c,.018);r.sph("#ffc83d",[0,.4,.29],.04,{g:1.4}),a.sph(t,[0,.27,0],[.35,.33,.33]),a.sph(e,[0,.17,.27],[.19,.145,.2],{g:.2}),a.sph(e,[0,.42,.21],[.055,.15,.1]),a.sph("#2b1d1a",[0,.265,.455],[.075,.055,.05],{g:1.4}),a.box("#5a3524",[0,.17,.468],[.014,.09,.02],{rad:.005}),a.sph("#ff7d92",[.05,.075,.4],[.055,.1,.025],{r:[.25,0,.1],g:.7});for(let c of[-1,1])a.tor("#5a3524",[c*.06,.13,.455],.06,.012,{r:[.2,c*.25,Math.PI],arc:Math.PI,seg:8,sr:3}),a.limb(n,[c*.13,.5,.255],[c*.22,.475,.225],.02,.016,{seg:5});a.spot(n,[0,.27,0],[.35,.33,.33],[.45,.3,.75],.13,.15,{t:.02});for(let c=0;c<3;c++)a.limb(t,[0,.57,-.02-c*.03],[(c-1)*.07,.7-c%2*0,-.04-c*.05],.045,.012,{seg:5});for(let c of[-1,1]){let h=c>0?n:t;o.sph(h,[c*.39,-.01,0],[.075,.19,.13],{r:[.1,0,c*.42]}),o.sph(h,[c*.32,.09,0],[.1,.07,.1])}return l.tube((c,h,f)=>h>.3?e:t,[[0,0,0],[0,.1,-.14],[.02,.27,-.17],[.07,.38,-.08]],.066,{seg:9,rs:7,taper:c=>1.15-c*.35}),l.sph(e,[.07,.38,-.08],.055),{seat:[0,.48,-.2],neck:[0,.5,0],hub:"#e8323c",grip:"#e8323c",kart:s,tor:r,head:a,s1:o,s1At:[0,.4,-.02],s1In:"head",s2:l,s2At:[0,.1,-.27],s2In:"tor",arm:{up:t,paw:e,w:.95,fing:e},sh:[.26,.35,.04],eyes:{x:.15,y:.34,z:.272,r:.092,yaw:.32,iris:"#6b3d1c"},sec:{s1:[1.1,.5,.8],s2:[.6,1,.6]},wag:1,bob:1.3}},pintada(i){let t="#f7a823",e="#fff0cf",n="#3a2118",s="#c9701c",r=Qt(i),a=Qt(i),o=Qt(i),l=Qt(i),c=Qt(i);Hi(r,[Hr,Io,Hr]);let h=(m,x,g)=>Math.sin(Math.atan2(x,m)*9)>.2?"#94603a":"#b98050";r.add(new(I2(r)),h,{p:[0,.72,-.05],g:.08});for(let[m,x]of[[.68,.45],[-.78,.45]]){let g=m>0?1:-1;r.sph("#e2b679",[0,.7,m],[x,.35,.03],{g:.1}),r.tor("#b98549",[0,.68,m+g*.025],.2,.015,{s:[1,.8,1],seg:14,sr:3}),r.tor("#b98549",[0,.68,m+g*.03],.1,.014,{s:[1,.8,1],seg:10,sr:3})}r.sph("#4fbf4a",[.41,.86,.3],[.1,.04,.16]),r.sph("#6fd65a",[-.4,.86,-.4],[.09,.035,.14]);for(let m of[-1,1])r.cyl("#9ccc3c",[m*.36,.62,-.92],.085,.075,.5,{r:[1.25,0,0],seg:12,g:.6}),r.tor("#6f9c26",[m*.36,.7,-1.14],.083,.022,{r:[-.32,0,0],seg:12,sr:4}),r.sph("#33281e",[m*.36,.7,-1.15],[.065,.065,.02]);r.sph("#e8323c",[.3,.9,.55],[.07,.05,.07]),r.cyl("#fff1d6",[.3,.85,.55],.025,.03,.1);let f=[.31,.4,.29],u=[.36,.33,.33];a.sph(t,[0,.24,0],f),a.sph(e,[0,.2,.1],[.21,.32,.22]);let d=(m,x,g,p,S)=>p.forEach((v,y)=>{m.spot(s,x,g,v,S*.8),m.spot(n,x,g,v,S,S*.9,{ring:1,roll:y*1.7,arc:5})});d(a,[0,.24,0],f,[[.9,.3,-.4],[-.9,.3,-.4],[.35,.45,-.9],[-.35,.45,-.9],[0,-.05,-1],[.6,-.15,-.8],[-.6,-.15,-.8],[1,-.2,.1],[-1,-.2,.1]],.065),a.tor("#8a3df0",[0,.46,.01],.21,.06,{r:[Math.PI/2-.1,0,0],seg:14}),a.sph("#8a3df0",[.2,.47,-.16],[.13,.05,.08],{r:[0,.5,.4]}),a.sph("#a566ff",[.22,.36,-.18],[.05,.13,.03],{r:[0,.5,.5]}),o.sph(t,[0,.27,0],u);for(let m of[-1,1]){o.sph(e,[m*.085,.165,.27],[.125,.1,.13],{g:.2}),o.sph(t,[m*.25,.15,.12],[.13,.13,.14]);for(let x=0;x<2;x++)o.sph(n,[m*(.1+x*.055),.18-x*.035,.392-x*.015],.013,{seg:[5,4]});o.spot(e,[0,.27,0],u,[m*.36,.62,.8],.07,.04)}o.sph(e,[0,.08,.21],[.12,.07,.12]),o.sph("#ff6f8e",[0,.245,.385],[.055,.04,.04],{g:1.2}),Yc(o,"#5a2a1a",.125,.385,.05,.012),o.sph(t,[0,.31,.27],[.07,.1,.09]),d(o,[0,.27,0],u,[[0,.55,-.95],[.55,.35,-.9],[-.55,.35,-.9],[.3,-.05,-1],[-.3,-.05,-1],[.5,.95,-.1],[-.5,.95,-.1],[1,.1,-.25],[-1,.1,-.25]],.06);for(let m of[[0,1,.45],[.2,1,.6],[-.2,1,.6]])o.spot(n,[0,.27,0],u,m,.022,.05);for(let m of[-1,1])l.sph(t,[m*.24,.05,0],[.115,.12,.06],{r:[0,0,-m*.35]}),l.sph("#ff9fb0",[m*.24,.045,.035],[.065,.075,.035],{r:[0,0,-m*.35]}),l.sph(n,[m*.245,.06,-.035],[.085,.09,.035],{r:[0,0,-m*.35]}),l.sph(e,[m*.245,.06,-.06],[.035,.04,.02]);return l.tor("#ffd23a",[.34,-.03,.02],.065,.014,{seg:12,sr:4,r:[0,.4,0],g:1.8}),c.tube((m,x,g)=>Math.floor((x-g)*7.5)%2?n:t,[[0,0,0],[.08,-0,-.22],[.22,.14,-.34],[.24,.38,-.3],[.14,.54,-.32]],.06,{seg:20,rs:7}),c.sph(n,[.13,.56,-.32],.075),{seat:[0,.56,-.18],neck:[0,.5,0],hub:"#ffd23a",grip:"#8a3df0",kart:r,tor:a,head:o,s1:l,s1At:[0,.51,-.03],s1In:"head",s2:c,s2At:[0,.24,-.26],s2In:"tor",arm:{up:t,paw:e,w:1,fing:e,cuff:"#ffd23a",el:-.01},sh:[.26,.35,.04],eyes:{x:.152,y:.335,z:.262,r:.09,yaw:.34,iris:"#2fae5e",lid:.34,lidC:"#b45cff",lidRoll:.22,lash:1},sec:{s1:[.35,.2,.3],s2:[.7,.9,.5]},tail:1,bob:1}},neide(i){let t="#e9ae86",e="#c9bfe0",n="#7a4fd0",s=Qt(i),r=Qt(i),a=Qt(i),o=Qt(i),l=Qt(i);Hi(s);let c="#e0567c",h="#c23f66";s.box(c,[0,.5,-.2],[.86,.24,.82],{rad:.09,rs:2,g:.1}),s.box(c,[0,.82,-.66],[.92,.78,.24],{rad:.11,rs:3,r:[-.16,0,0],g:.1});for(let d of[-1,1])s.box(c,[d*.46,.62,-.2],[.2,.4,.84],{rad:.095,rs:2,g:.1}),s.cyl(h,[d*.46,.74,.225],.1,.1,.03,{r:[Math.PI/2,0,0],seg:14}),s.sph("#ffd98a",[d*.46,.74,.245],.035);for(let d=0;d<7;d++){let m=[-.28,0,.28,-.28,0,.28,0][d],x=[.98,.98,.98,.64,.64,.64,.81][d];s.sph("#ffd98a",[m,x,-.785-(1-x)*-.16-0],[.034,.034,.02],{r:[0,0,0]})}s.sph("#fff8ea",[0,1.17,-.72],[.34,.05,.16],{g:.05});for(let d=-3;d<=3;d++)s.sph("#fff8ea",[d*.1,1.08+Math.abs(d)*.004,-.87],[.055,.065,.02],{g:.05});s.box("#5fc3b0",[0,.4,.56],[.7,.07,.5],{rad:.03});for(let d of[-1,1])s.sph("#ff9ecb",[d*.16,.49,.62],[.1,.085,.17]),s.sph("#fff",[d*.16,.56,.68],[.07,.04,.06]),s.limb(t,[d*.16,.52,.5],[d*.16,.62,.25],.06,.075);r.sph(n,[0,.2,0],[.34,.36,.31]);for(let d of[[.2,.5,.9],[-.35,.1,1],[.5,-.05,.9],[0,0,1],[-.6,.5,.6],[.8,.4,.3],[-.9,0,.4],[.5,.4,-.9],[-.4,.3,-.9]])r.spot("#fff",[0,.2,0],[.34,.36,.31],d,.045),r.spot("#ffd23a",[0,.2,0],[.345,.365,.315],d,.02,.02,{t:.025});r.tor("#fff8ea",[0,.45,0],.2,.055,{r:[Math.PI/2-.1,0,0],seg:14,g:.1}),r.sph("#ffd23a",[0,.4,.24],.04,{g:1.6}),a.sph(t,[0,.25,.03],[.31,.31,.3]),a.sph(t,[0,.2,.33],[.06,.055,.06]);for(let d of[-1,1])a.sph("#f58f86",[d*.18,.15,.25],[.07,.055,.04]),a.sph(t,[d*.31,.22,.03],[.05,.075,.05]),a.sph("#3fd0ff",[d*.33,.13,.04],.035,{g:1.6}),a.limb("#a99cc9",[d*.09,.43,.29],[d*.2,.42,.25],.018,.014,{seg:5});Yc(a,"#a33a3a",.13,.315,.07,.02);for(let d of[-1,1])a.tor("#2fd0b0",[d*.128,.285,.35],.108,.02,{r:[0,d*.2,0],seg:16,sr:4,g:1.2}),a.limb("#2fd0b0",[d*.23,.3,.32],[d*.31,.3,.05],.014,.014,{seg:4});a.limb("#2fd0b0",[-.03,.3,.365],[.03,.3,.365],.015,.015,{seg:4}),a.sph(e,[0,.34,-.06],[.345,.31,.31],{tl:Math.PI*.62,r:[-.35,0,0],g:.3});let f=["#ff6fb5","#ffb02e","#46c8ff"],u=(d,m,x,g,p,S,v)=>{let y={r:[g,0,Math.PI/2+p],seg:11,g:.5};o.cyl(e,[d,m,x],.092,.092,v,y),o.tor(f[S],[d-Math.cos(p)*v*.5,m-Math.sin(p)*v*.5,x],.082,.026,{r:[0,Math.PI/2,p],seg:10,sr:4}),o.tor(f[S],[d+Math.cos(p)*v*.5,m+Math.sin(p)*v*.5,x],.082,.026,{r:[0,Math.PI/2,p],seg:10,sr:4})};u(0,.17,.13,0,0,0,.26),u(0,.235,-.04,0,0,1,.28),u(0,.17,-.21,0,0,2,.27),u(.24,.09,.05,0,-.9,2,.2),u(-.24,.09,.05,0,.9,2,.2),u(.23,.06,-.18,0,-.95,0,.2),u(-.23,.06,-.18,0,.95,0,.2),u(0,.03,-.32,0,0,1,.26),l.sph("#ffb02e",[0,0,0],.15,{seg:[12,9],g:.05});for(let d=0;d<4;d++)l.tor("#e8921a",[0,0,0],.15,.012,{r:[d*.8,d*.6,0],seg:14,sr:3});for(let d of[-1,1])l.limb("#8fd8ff",[-d*.1,-.02,.02],[d*.22,.27,-.02],.014,.014,{seg:5,g:1}),l.sph("#ff6fb5",[d*.23,.28,-.02],.035);return{seat:[0,.62,-.22],neck:[0,.48,0],hub:"#e0567c",grip:"#7a4fd0",kart:s,tor:r,head:a,s1:o,s1At:[0,.47,-.02],s1In:"head",s2:l,s2At:[.3,.5,-.94],s2In:"kart",arm:{up:n,low:t,paw:t,w:.92,cuff:"#fff8ea"},sh:[.28,.32,.04],eyes:{x:.125,y:.285,z:.285,r:.08,yaw:.2,iris:"#4a78c9",lid:.26,lidC:"#d99a74"},sec:{s1:[.22,.2,.7],s2:[.5,.5,.5]},bob:.9}},ze(i){let t="#9a5c38",e="#ff9a1f",n="#26406e",s="#ff3d4f",r=Qt(i),a=Qt(i),o=Qt(i),l=Qt(i),c=Qt(i);Hi(r,["#ffcf3d","#2b2f3a","#ffcf3d"]);for(let f=0;f<3;f++){for(let u of[-1,1])r.box("#1fa3c9",[u*.45,.44+f*.12,-.22],[.05,.07,.9],{rad:.015,g:.7});r.box("#1fa3c9",[0,.44+f*.12,-.68],[.94,.07,.05],{rad:.015,g:.7})}for(let f of[-1,1])for(let u of[-.67,.23])r.box("#17809f",[f*.45,.56,u],[.08,.4,.08],{rad:.015,g:.7});r.box("#17809f",[0,.44,-.22],[.8,.1,.8],{rad:.03});for(let f=0;f<3;f++)r.cyl("#dfe5ea",[0,.43+f*.1,.62],.2,.17,.085,{seg:16,g:1.5}),r.tor("#f7fafc",[0,.475+f*.1,.62],.2,.017,{r:[Math.PI/2,0,0],seg:16,sr:4,g:1.5});r.box("#e8323c",[0,.72,.62],[.05,.03,.42],{rad:.01}),r.sph("#fff2b0",[0,.45,1.03],[.11,.09,.06],{g:1.5}),r.tor("#2b2f3a",[0,.45,1.03],.11,.025,{seg:14,sr:4});for(let f of[-1,1])r.limb(n,[f*.16,.6,.1],[f*.2,.56,.42],.1,.08),r.sph("#f4f4f4",[f*.2,.5,.48],[.085,.08,.14]),r.sph("#ff3d4f",[f*.2,.53,.42],[.07,.06,.07]);a.sph("#f2f0ea",[0,.24,0],[.3,.38,.26]),a.sph((f,u)=>Math.abs(u+.05)<.16?"#e8ffb0":e,[0,.23,0],[.325,.35,.285],{seg:[22,18]}),a.box("#f2f0ea",[0,.32,.27],[.12,.3,.06],{rad:.02}),o.sph(t,[0,.25,.03],[.3,.31,.29]),o.sph(t,[0,.225,.33],[.055,.06,.06]);for(let f of[-1,1])o.sph(t,[f*.3,.21,.03],[.045,.07,.045]),o.limb("#2a1a14",[f*.07,.4,.305],[f*.2,.43,.26],.026,.018,{seg:5});o.sph("#2a1a14",[0,.02,.2],[.1,.075,.09],{g:.1});for(let f of[-1,1])o.sph("#2a1a14",[f*.27,.12,.08],[.04,.12,.09],{g:.1});o.tor("#fff",[0,.165,.3],.085,.022,{r:[.2,0,Math.PI],arc:Math.PI,seg:10,sr:4}),o.sph(f=>Math.abs(f)<.17?"#fff":s,[0,.32,-.02],[.375,.35,.37],{tl:Math.PI*.55,r:[-.3,0,0],seg:[26,12],g:1.3}),o.sph(s,[0,.27,-.1],[.355,.33,.3],{g:1.3}),o.tor("#2b2f3a",[0,.325,-.03],.37,.024,{r:[Math.PI/2-.3,0,0],seg:22,sr:4});for(let f of[-1,1])o.limb("#2b2f3a",[f*.31,.2,.05],[f*.12,-.02,.16],.018,.018,{seg:4});l.box("#2b2f3a",[0,0,0],[.5,.15,.09],{rad:.06,rs:2,g:.8});for(let f of[-1,1])l.sph("#6ff0ff",[f*.12,0,.04],[.095,.055,.025],{g:2});c.box("#12b3a0",[0,.12,-.02],[.66,.6,.4],{rad:.06,rs:2,g:.3}),c.box("#0c8f80",[0,.43,-.02],[.7,.1,.44],{rad:.04,g:.3}),c.box("#e8ffb0",[0,-.08,-.225],[.62,.05,.02],{rad:.005,g:1.5}),c.cyl("#fff",[0,.16,-.225],.15,.15,.02,{r:[Math.PI/2,0,0],seg:18});for(let f of[-1,1])c.limb("#ff3d4f",[f*.1,.27,-.24],[f*.055,.02+.16,-.24],.02,.02,{seg:4});return c.tor("#ff3d4f",[0,.15,-.24],.08,.02,{arc:Math.PI,r:[0,0,Math.PI],seg:9,sr:4}),{seat:[0,.5,-.14],neck:[0,.5,0],hub:"#ffcf3d",grip:"#2b2f3a",kart:r,tor:a,head:o,s1:l,s1At:[0,.52,.27],s1In:"head",s2:c,s2At:[0,.24,-.46],s2In:"tor",arm:{up:"#f2f0ea",low:t,paw:"#2b2f3a",w:.95},sh:[.28,.36,.03],eyes:{x:.122,y:.3,z:.265,r:.083,yaw:.24,iris:"#3a2010"},sec:{s1:[.3,.12,.1],s2:[.2,.18,.35]},bob:1.5}},juca(i){let t="#3fb457",e="#e6f0a0",n="#237a3d",s=Qt(i),r=Qt(i),a=Qt(i),o=Qt(i),l=Qt(i);Hi(s);for(let f of[-1,1])s.box("#f6fafc",[f*.45,.58,-.18],[.13,.42,1.16],{rad:.045,g:.1});s.box("#f6fafc",[0,.58,-.74],[1,.42,.13],{rad:.045,g:.1}),s.box("#f6fafc",[0,.55,.38],[1,.36,.13],{rad:.045,g:.1});for(let f of[-1,1])s.box("#2f8fe0",[f*.455,.62,-.18],[.14,.09,1.18],{rad:.01,g:.3});s.box("#2f8fe0",[0,.62,-.74],[1.01,.09,.14],{rad:.01,g:.3}),s.box("#ff5a4a",[0,.5,-.74],[1.01,.045,.142],{rad:.008}),[[.3,.76,-.55],[-.3,.77,-.5],[.27,.74,.2],[-.28,.75,.22],[.1,.78,-.6],[-.12,.8,-.62],[.33,.76,-.1],[-.33,.76,-.15]].forEach((f,u)=>s.box(u%2?"#bdeeff":"#e4fbff",f,[.17,.15,.17],{r:[u,u*2,u*.7],rad:.03,g:1.8})),s.sph("#4cc24f",[.34,.86,-.52],[.12,.13,.12],{g:.6}),s.cyl("#f8f0dc",[.34,.99,-.52],.06,.07,.03),s.limb("#ff5a9e",[.34,.98,-.52],[.42,1.17,-.56],.015,.015,{seg:5});for(let f of[-1,1])s.limb(t,[f*.18,.7,.15],[f*.22,.62,.58],.1,.08),s.sph(t,[f*.22,.58,.68],[.1,.07,.17]),s.box("#ffd23a",[f*.22,.5,.68],[.2,.045,.38],{rad:.02}),s.tor("#ff5a4a",[f*.22,.56,.72],.09,.018,{arc:Math.PI,seg:8,sr:4});let h=[.37,.4,.32];r.sph(t,[0,.24,0],h),r.sph(e,[0,.23,.1],[.26,.34,.25]),r.sph((f,u,d)=>Math.sin(f*9)*Math.cos(d*8+u*5)>.45?"#ffd23a":"#ff5a7a",[0,.1,0],[.4,.3,.355],{th:Math.PI*.5,tl:Math.PI*.5,seg:[24,8]}),r.tor("#fff",[0,.11,0],.37,.03,{r:[Math.PI/2,0,0],s:[1.03,.93,1],seg:20,sr:4});for(let f=0;f<2;f++)r.sph(n,[0,.42-f*.16,-.27-f*.05],[.04,.08,.07]);a.sph(t,[0,.27,-.03],[.31,.29,.3]),a.box(t,[0,.2,.33],[.38,.17,.56],{rad:.08,rs:3}),a.sph(t,[0,.25,.56],[.17,.1,.12]);for(let f of[-1,1]){a.sph(t,[f*.15,.45,.1],[.135,.135,.13]),a.sph("#1d4a2a",[f*.07,.325,.62],[.025,.02,.03]);for(let u=0;u<4;u++)a.sph("#fffdf0",[f*(.175-(u===3?.05:0)),.105,.25+u*.115],[.022,.045,.022],{seg:[5,4],g:.8});a.sph("#8fe08a",[f*.24,.2,.1],[.05,.06,.07])}for(let f=0;f<3;f++)a.sph(n,[0,.52-f*.13,-.14-f*.085],[.04,.075,.075]);for(let f=0;f<12;f++){let u=f/12*Math.PI*2;r.sph(["#ffd23a","#ff5fa0","#ffffff","#ff8a1f"][f%4],[Math.sin(u)*.27,.47-Math.cos(u)*.05,Math.cos(u)*.26],[.075,.06,.07],{g:.2,seg:[8,6]})}o.box((f,u,d)=>d>.4?"#f3f7a8":e,[0,-.01,.24],[.33,.1,.54],{rad:.05,rs:2}),o.box("#ff7d92",[0,.045,.2],[.2,.03,.36],{rad:.014});for(let f of[-1,1])for(let u=0;u<3;u++)o.sph("#fffdf0",[f*.14,.055,.2+u*.12],[.02,.04,.02],{seg:[5,4],g:.8});return l.tube(t,[[0,0,0],[.02,-.03,-.24],[.1,.04,-.46],[.24,.2,-.6]],.17,{seg:12,rs:9,taper:f=>1-f*.9}),[[0,.17,-.12],[.02,.14,-.26],[.07,.14,-.38],[.14,.18,-.49]].forEach((f,u)=>l.sph(n,f,[.03,.075-u*.009,.065-u*.007])),{seat:[0,.58,-.18],neck:[0,.5,0],hub:"#ff8a1f",grip:"#ff8a1f",kart:s,tor:r,head:a,s1:o,s1At:[0,.09,.08],s1In:"head",s2:l,s2At:[0,.24,-.24],s2In:"tor",arm:{up:t,paw:t,w:1.15,fing:"#2f9447"},sh:[.32,.36,.04],eyes:{x:.15,y:.475,z:.185,r:.092,yaw:.15,iris:"#e0a010",lid:.36,lidC:"#2f9447",lidRoll:-.12},sec:{s1:[1.1,.05,.1],s2:[.5,.6,.35]},beak:.8,bob:.8}},beto(i){let t="#f58ab5",e="#ffd6e4",n="#fbfbf6",s="#d9628f",r=Qt(i),a=Qt(i),o=Qt(i),l=Qt(i),c=Qt(i);Hi(r,[Hr,Io,Hr],.84),r.add(new(L2(r)),(h,f,u)=>f>.3?"#ffd23a":f>.17?"#fff6e0":"#1f7fd6",{p:[0,.35,-.03],g:.6});for(let h of[-1,1])r.limb("#ff9d2e",[0,.56,h*1.06-.03],[0,1.02,h*1.13-.03],.05,.06,{g:.6});r.sph("#c98d52",[0,.45,-.05],[.36,.05,.95],{g:.1});for(let h of[-.62,.42])r.box(Lo,[0,.7,h],[.8,.05,.16],{rad:.02});for(let h of[-1,1])r.sph("#fff",[h*.36,.63,.83],[.03,.075,.075],{r:[0,h*-.62,0]}),r.sph("#16233f",[h*.375,.63,.85],[.025,.045,.045],{r:[0,h*-.62,0]});r.limb(Lo,[-.44,.9,-.95],[-.5,.8,.3],.028,.028),r.sph("#e8323c",[-.43,.92,-1.08],[.035,.1,.18],{r:[.1,0,0]}),a.sph((h,f,u)=>u>.5&&Math.abs(h)<.28*(f+.8)?"#e8424f":n,[0,.24,0],[.31,.4,.285],{seg:[26,16]});for(let h of[-1,1])a.sph("#e4e4e8",[h*.12,.36,.235],[.05,.17,.03],{r:[-.3,h*.35,h*.35]});a.sph("#e8323c",[.19,.38,.23],[.05,.05,.04]),a.sph("#ff6a74",[.19,.385,.26],[.028,.028,.02]),a.sph("#3aa845",[.2,.32,.235],[.02,.05,.02]),o.sph((h,f,u)=>f<-.25&&u>0?e:t,[0,.27,0],[.32,.33,.32],{seg:[24,16],g:.9}),o.sph(t,[0,.36,.19],[.2,.18,.19],{g:.9}),o.limb(t,[0,.2,.25],[0,.215,.66],.115,.065,{s:[1.2,1,1],g:.9}),o.limb(e,[0,.13,.22],[0,.155,.6],.09,.048,{s:[1.15,1,1],g:.9});for(let h of[-1,1])o.tube("#8a2f55",[[h*0,.17,.7],[h*.095,.172,.5],[h*.15,.19,.28],[h*.17,.24,.24]],.01,{seg:8,rs:4}),o.sph("#ff5f96",[h*.215,.22,.2],[.05,.04,.04]),o.limb("#7a2748",[h*.1,.47,.29],[h*.21,.465,.23],.02,.013,{seg:5});l.lathe(n,[[0,.25],[.13,.265],[.22,.24],[.245,.17],[.265,.02],[.42,0],[.45,.02],[.43,-.02],[.25,-.03]],{seg:24,s:[1,1,1.1],g:.1}),l.cyl("#1d2a4f",[0,.055,0],.264,.272,.08,{s:[1,1,1.1],seg:22,open:!0}),l.sph("#e3e3dc",[0,.27,0],[.05,.02,.16],{g:.05}),l.sph("#ff5fa0",[-.27,.09,.05],[.02,.09,.05],{r:[.3,0,.3]}),c.sph(t,[0,.2,-.02],[.045,.2,.13],{r:[-.5,0,0],g:.9}),c.tube(t,[[0,-.16,.04],[0,-.12,-.2],[0,.02,-.38]],.12,{seg:7,rs:8,taper:h=>1-h*.55,g:.9});for(let h of[-1,1])c.sph(s,[h*.16,.07,-.45],[.19,.035,.1],{r:[.4,h*.45,h*.1],g:.9});return{seat:[0,.54,-.18],neck:[0,.5,0],hub:"#1f7fd6",grip:"#ffd23a",kart:r,tor:a,head:o,s1:l,s1At:[0,.505,-.05],s1In:"head",s2:c,s2At:[0,.28,-.27],s2In:"tor",arm:{up:n,paw:t,w:.95,el:.05,cuff:"#ffd23a"},sh:[.27,.36,.03],eyes:{x:.205,y:.345,z:.235,r:.085,yaw:.5,iris:"#2a6fd0",lid:.36,lidC:"#e2719f",lidRoll:.1},sec:{s1:[.3,.22,.9],s2:[.35,.5,.3]},hat:1,bob:1}}};function Zu(i,t,e){let n=[],s=[];for(let o=0;o<=i;o++)for(let l=0;l<=t;l++)n.push(...e(o/i,l/t));let r=t+1;for(let o=0;o<i;o++)for(let l=0;l<t;l++){let c=o*r+l;s.push(c,c+r,c+1,c+1,c+r,c+r+1)}let a=new $t;return a.setAttribute("position",new me(new Float32Array(n),3)),a.setIndex(s),a.computeVertexNormals(),a}var I2=i=>class{constructor(){return Zu(i.n(20),2,(t,e)=>{let n=t<.5,s=n?t*2:2-t*2,r=Math.PI*(1.12-s*1.24),a=n?.47:.4;return[Math.cos(r)*a*1,Math.sin(-r)*a*.82+.1*0,(e-.5)*1.46]})}},L2=i=>class{constructor(){return Zu(i.n(30),i.n(14),(t,e)=>{let n=e<.5,s=n?e*2:2-e*2,r=Math.sin((t-.5)*Math.PI),a=Math.pow(Math.max(0,1-Math.pow(Math.abs(r),2.6)),.6)*.49+.012,o=Math.PI*(1-s),l=n?1:.88,c=Math.pow(Math.abs(r),3)*.24;return[Math.cos(o)*a*l,.4-Math.sin(o)*.38*l*(1-c)+c*(1-Math.sin(o)*.4)+0,r*1.13]})}};var Vr=Math.PI*2,Qu=["#ff3d4f","#ffd02e","#2f9bff","#3ddc6b"];function Ju(i,t,e,n,s,r){for(let a=0;a<e;a++){i.sph(t[a%t.length],[0,r,0],[n,s,n],{ph:a/e*Vr,pl:Vr/e,th:0,tl:Math.PI*.5,seg:[4,7],g:.5});let o=(a+.5)/e*Vr;i.sph("#ffffff",[-Math.cos(o)*n*.97,r,Math.sin(o)*n*.97],.03,{seg:[6,4]})}i.sph("#7a3140",[0,r+.005,0],[n*.95,s*.86,n*.95],{tl:Math.PI*.5,seg:[16,6],g:0}),i.cyl("#7a3140",[0,r+.004,0],n*.96,n*.96,.012,{seg:18})}var D2={cafe(i){i.lathe((t,e)=>e<.36?"#5a2e16":"#f3dcc0",[[0,0],[.19,0],[.2,.05],[.245,.4],[.255,.55],[.235,.55],[.22,.44],[0,.44]],{p:[0,.12,0],seg:16,g:1.6});for(let t=0;t<10;t++){let e=t/10*Vr;i.limb((n,s)=>s<.3?"#7a4022":"#ffeedd",[Math.cos(e)*.198,.17,Math.sin(e)*.198],[Math.cos(e)*.238,.5,Math.sin(e)*.238],.02,.016,{seg:5,g:1.6})}i.sph("#e9b98a",[0,.565,0],[.21,.03,.21],{g:.2});for(let t=0;t<3;t++)i.tube("#ffffff",[[(t-1)*.11,.64,0],[(t-1)*.11+.05,.74,0],[(t-1)*.11-.04,.84,0],[(t-1)*.11+.02,.93-t%2*-.06,0]],.025,{seg:9,rs:5,taper:e=>Math.sin(e*3.1)+.15,g:0});i.lathe("#fff",[[0,0],[.3,.02],[.36,.07],[.33,.07],[.27,.045],[0,.04]],{p:[0,.06,0],seg:20,g:1})},termica(i){i.cyl((t,e)=>Math.abs(e)<.06?"#ffd02e":"#e0343f",[0,.4,0],.23,.25,.58,{seg:20,g:1.2}),i.tor("#ffd02e",[0,.4,0],.243,.03,{r:[Math.PI/2,0,0],g:.8}),i.tor("#fff",[0,.14,0],.25,.03,{r:[Math.PI/2,0,0]}),i.sph("#d8dee6",[0,.69,0],[.23,.12,.23],{g:1.6}),i.cyl("#2b2f3a",[0,.84,0],.13,.16,.16,{seg:14}),i.sph("#2b2f3a",[0,.92,0],[.13,.05,.13]),i.tube("#2b2f3a",[[0,.66,-.2],[0,.62,-.43],[0,.3,-.43],[0,.24,-.23]],.04,{seg:10}),i.limb("#d8dee6",[0,.77,.12],[0,.8,.28],.05,.035,{g:1.6});for(let t=0;t<3;t++)i.sph("#fff",[(t-1)*.12,.53,.225],[.035,.05,.02])},chinelo(i){let t=(e,n,s,r)=>{i.sph(e,[0,n,.2],[.21*s,r,.27*s],{g:.2}),i.sph(e,[0,n,-.2],[.16*s,r,.24*s],{g:.2}),i.box(e,[0,n,0],[.29*s,r*1.7,.42],{rad:.04})};t("#1f7fd6",.36,1.04,.06),t("#ffffff",.4,.99,.05),t("#35c4ff",.435,.9,.045);for(let e of[-1,1])i.tube("#ff3d4f",[[0,.47,.28],[e*.1,.57,.13],[e*.17,.44,-.06]],.034,{seg:9});i.sph("#ffd02e",[0,.48,.28],.05)},coco(i){i.sph((t,e,n)=>Math.sin(e*22+t*9)*Math.sin(n*13)>.35?"#8c5a33":"#6e4224",[0,.42,0],.38,{seg:[22,16],g:.15});for(let[t,e]of[[-.1,.5],[.1,.5],[0,.36]])i.sph("#2f1a0e",[t,e,.365],[.05,.055,.03]);for(let t=0;t<9;t++){let e=t*2.4,n=-.8+t*.19,s=Math.sqrt(1-n*n);i.limb("#b98555",[Math.cos(e)*s*.36,.42+n*.36,-Math.abs(Math.sin(e))*s*.36],[Math.cos(e+.3)*s*.45,.42+n*.45+.03,-Math.abs(Math.sin(e+.3))*s*.44],.018,.005,{seg:4})}},jaca(i){i.sph("#a9b52e",[0,.38,0],[.37,.38,.34],{g:.2});let t=i.q>1?46:26;for(let e=0;e<t;e++){let n=1-(e+.5)/t*1.8,s=Math.sqrt(Math.max(0,1-n*n)),r=e*2.39996;i.limb(e%3?"#c3cf3c":"#8f9c22",[Math.cos(r)*s*.35,.38+n*.36,Math.sin(r)*s*.32],[Math.cos(r)*s*.43,.38+n*.44,Math.sin(r)*s*.4],.05,.012,{seg:5,g:.2})}i.sph("#ffc52e",[0,.42,.3],[.15,.2,.1],{r:[0,0,.4],g:1.4});for(let[e,n]of[[-.05,.48],[.06,.4],[-.02,.33]])i.sph("#ff9f1a",[e,n,.38],[.05,.065,.04],{g:1.4});i.limb("#6b4a22",[0,.74,0],[.06,.9,0],.045,.035),i.sph("#ffc52e",[0,.03,.1],[.5,.035,.46],{g:1.6}),i.sph("#ffd65a",[.33,.03,.33],[.16,.03,.14],{g:1.6})},guarda(i){i.cyl("#fdf6e4",[0,.45,0],.028,.028,.95,{seg:7}),Ju(i,["#ff5a4a","#ffe23d"],10,.5,.3,.62),i.sph("#ff5a4a",[0,.94,0],.05),i.cyl("#e9d6a6",[0,.03,0],.1,.15,.07)},frevo(i){i.cyl("#ffd02e",[0,.42,0],.024,.024,.8,{seg:7,g:1}),Ju(i,Qu,8,.44,.3,.56),i.sph("#ffd02e",[0,.88,0],.045,{g:1.5}),i.tor("#ffd02e",[.06,.04,0],.06,.024,{arc:Math.PI,r:[0,0,Math.PI],seg:8,g:1});for(let t=0;t<4;t++)i.tube(Qu[t],[[0,.86,0],[Math.cos(t*1.57)*.14,.98,Math.sin(t*1.57)*.14],[Math.cos(t*1.57)*.27,.9,Math.sin(t*1.57)*.27]],.016,{seg:5,rs:4})},pamonha(i){i.sph("#9fd04a",[0,.24,-.02],[.24,.2,.36],{g:.2});for(let t=0;t<5;t++)i.sph(t%2?"#c4e36a":"#86ba35",[(t-2)*.09,.3-Math.abs(t-2)*.035,-.02],[.05,.13,.37]);i.tor("#f7efcf",[0,.24,-.02],.22,.028,{s:[1.1,.95,1],g:.1}),i.sph("#ffd94a",[0,.24,.3],[.15,.13,.08]);for(let t of[-1,1])i.sph("#86ba35",[t*.1,.27,-.42],[.09,.05,.12],{r:[0,t*.6,0]});i.lathe((t,e)=>t>.28?"#ffd02e":"#ff5a4a",[[.05,0],[.08,.12],[.15,.25],[.33,.4],[.36,.4],[.33,.43],[.13,.3],[0,.2]],{p:[0,.62,-.16],r:[Math.PI/2-.15,0,0],seg:20,g:1}),i.cyl("#5a6270",[0,.61,-.21],.1,.1,.16,{r:[Math.PI/2-.15,0,0],seg:12,g:1}),i.cyl("#5a6270",[0,.48,-.12],.035,.035,.16)},apagao(i){i.sph("#3a3f55",[0,.56,0],[.29,.3,.29],{seg:[20,14],g:2}),i.cyl("#3a3f55",[0,.31,0],.2,.13,.14,{seg:14,g:1.8});for(let t=0;t<3;t++)i.tor("#c9ced8",[0,.22-t*.055,0],.115-t*.008,.032,{r:[Math.PI/2,0,0],seg:12,sr:4,g:1.6});i.sph("#4a4f5c",[0,.06,0],[.06,.05,.06]);for(let t of[.29,-.29])i.box("#ffd02e",[.05,.66,t],[.09,.22,.05],{r:[0,0,-.5],rad:.012}),i.box("#ffd02e",[0,.56,t],[.2,.065,.05],{r:[0,0,.12],rad:.012}),i.box("#ffd02e",[-.05,.45,t],[.08,.22,.05],{r:[0,0,-.5],rad:.012});i.sph("#8d95b8",[-.13,.7,.2],[.05,.075,.03],{r:[0,0,-.5]})}};function Ku(i,t){let e=new xn(t);return e.k=[.55,.75,1][t],D2[i](e),e.build()}function ju(i){let t=new xn(i),e=new xn(i),n="#f8fbff";t.box(n,[0,0,0],[.96,.6,.76],{rad:.07,rs:2,g:.2});let s=["#ff3d4f","#ffd02e","#19b5e6","#3ddc6b","#ff7fd0"];for(let r=0;r<5;r++)for(let a of[-1,1])t.box(s[r],[(r-2)*.17,-.02,a*.38],[.085,.5,.03],{rad:.012,g:.5});for(let r=0;r<3;r++)for(let a of[-1,1])t.box(s[r+1],[a*.48,-.02,(r-1)*.2],[.03,.5,.1],{rad:.012,g:.5});t.box("#ffe98a",[0,.29,0],[.8,.05,.6],{rad:.02,g:2});for(let[r,a,o]of[[-.22,.05,"#ff7fd0"],[.05,.1,"#8ff0ff"],[.25,-.04,"#b6ff7a"]])t.sph(o,[r,.33,a],.1,{g:1.6});for(let r of[.41,-.41]){t.cyl("#fff",[0,-.02,r],.19,.19,.03,{r:[Math.PI/2,0,0],seg:18});for(let a=0;a<5;a++){let o=a/5*Vr+Math.PI/2;t.limb("#ff8a1f",[0,-.02,r*1.03],[Math.cos(o)*.13,-.02+Math.sin(o)*.13,r*1.03],.055,.012,{seg:5})}}for(let r of[-1,1])t.tube("#e9d6a6",[[r*.5,.16,-.14],[r*.6,.05,0],[r*.5,.16,.14]],.022,{seg:7,rs:5});return e.box("#2fa8f0",[0,.05,.36],[1.02,.13,.82],{rad:.05,rs:2,g:.4}),e.box(n,[0,.12,.36],[.7,.05,.5],{rad:.02}),{base:t.build(),lid:e.build()}}var Qc={};function U2(i,t){let e=i+t;if(Qc[e])return Qc[e];let n=$u[i](t),s=Yu(t,n.eyes),r={};for(let a of["kart","tor","head","s1","s2"])r[a]=n[a].build();r.fw=$c(t,.63,n.hub).build(),r.rw=$c(t,.7,n.hub).build(),r.steer=qu(t,n.grip).build(),r.armL=Zc(t,1,n.arm).build(),r.armR=Zc(t,-1,n.arm).build();for(let a in s)r["e_"+a]=s[a].build();return Qc[e]={d:n,G:r}}var td,Kc=()=>td||(td=qc({shininess:60})),Uo={},Pn=(i,t,e)=>i<t?t:i>e?e:i,cn=class{constructor(t,e){this.k=t,this.c=e,this.x=0,this.v=0}step(t,e){return this.v+=((t-this.x)*this.k-this.v*this.c)*e,this.x+=this.v*e,this.x}};function ed(i,{quality:t=2}={}){let{d:e,G:n}=U2(i,t),s=qc(),r=s.userData.u,a=new sn,o=new sn,l=(pt,_t,R)=>{let C=new ee(pt,s);return C.castShadow=t>1,R&&C.position.set(...R),_t.add(C),C};a.add(o),a.name="racer-"+i;let c=l(n.kart,o),h=l(n.steer,o,[0,.3,.78]),f=l(n.fw,h,[0,-.1,0]),u=l(n.rw,o,[0,.2,-.72]),d=l(n.tor,o,e.seat),m=l(n.head,d,e.neck),x={head:m,tor:d,kart:o},g=l(n.s1,x[e.s1In],e.s1At),p=l(n.s2,x[e.s2In],e.s2At),S=l(n.armL,d,[e.sh[0],e.sh[1],e.sh[2]]),v=l(n.armR,d,[-e.sh[0],e.sh[1],e.sh[2]]),y=l(n.e_open,m,[0,e.eyes.y,e.eyes.z]);y.castShadow=!1;let b=null,M=null,w=new cn(130,13),T=new cn(150,13),_=new cn(90,14),E=new cn(320,15),A=new cn(110,15),U=new cn(60,12),k=new cn(130,7),D=new cn(130,7),F=new cn(90,6),G=new cn(90,6),Y=new cn(130,16),J=new cn(40,12),Q=Math.random()*10,N=1+Math.random()*3,H=0,L=0,I=0,P=0,V=0,X=0,$=0,Z=0,ct=0,ht=0,Tt=Math.random()*6,z={speed:0,speedN:0,steer:0,drift:0,driftLevel:0,boost:0,vy:0,spin:0};function rt(pt,_t){if(pt=Math.min(pt||0,.05),pt<=0)return;let R=Object.assign({},z,_t);Q+=pt;let C=Pn(R.speedN,0,1.4),q=R.spin>0&&R.spin<1?R.spin:0,lt=R.event;lt==="hop"&&(E.v+=3.2,k.v-=6),lt==="land"&&(E.v-=5,k.v+=9,F.v+=7,T.v+=1),lt==="boost"&&(T.v-=3.4,E.v-=2,V=1,k.v+=10,F.v+=8),lt==="hit"&&(E.v-=5,ht=.5),lt==="throw"&&(L=.45),lt==="cheer"&&(I=1.8),lt==="sad"&&(P=1.8),L=Math.max(0,L-pt),I=Math.max(0,I-pt),P=Math.max(0,P-pt),V=Math.max(0,V-pt),ht=Math.max(0,ht-pt*3);let at=I>0||R.finished&&R.place<=3,st=!at&&(P>0||R.finished&&R.place>3),Et=Math.ceil(pt/.012),ft=pt/Et,bt=Pn((R.speed-X)/pt,-40,40),Ct=Pn((R.vy-$)/pt,-80,80);X=R.speed,$=R.vy;let Ft=Math.sign(R.drift),ut=R.steer*.07*C-(Ft?Ft*.1:0),ie=-bt*.004-R.boost*.13+(R.air?Pn(-R.vy*.03,-.32,.32):0),Jt=-Ft*(.34+.12*R.steer*Ft)-R.steer*.09*C,kt=at?1:R.air?.55:0;for(let Le=0;Le<Et;Le++)w.step(ut,ft),T.step(ie,ft),_.step(Jt,ft),A.step(R.steer*.34*(.4+C*.6)+Ft*.3,ft),U.step(st?.55:R.boost*-.12,ft),Y.step(kt,ft),J.step(st?1:0,ft),E.step(R.boost*-.06,ft),k.step(Pn(bt*.03-C*.35-R.boost*.6-Ct*.004-R.vy*.05,-1.4,1.2),ft),D.step(-w.v*.18-A.v*.12+R.steer*.35*C,ft),F.step(Pn(bt*.03-R.vy*.06+C*.12,-1.2,1.2),ft),G.step(A.v*.15+R.steer*.5*C+Ft*.4,ft);Tt+=pt*(6+34*C);let Lt=R.air?0:C*.009,Pt=Math.sin(Q*2.4),Wt=Pn(1+E.x*.6,.6,1.4),ae=1/Math.sqrt(Wt),we=q?1-Math.pow(1-q,2.2):0,Xt=q?Math.sin(Math.min(1,q*1.25)*Math.PI):0;o.scale.set(ae*(1-R.boost*.03),Wt*(q?1+Math.sin(q*Math.PI*6)*.07*(1-q):1),ae*(1+R.boost*.07)),o.position.y=Math.abs(Math.sin(Tt))*Lt+Xt*.75+(Ft?Math.abs(Math.sin(Q*22))*.012*(1+R.driftLevel):0)+(at&&!R.speed?Math.abs(Math.sin(Q*6.5))*.13:0),o.rotation.set(T.x+Math.sin(Tt*.7)*Lt*.7+Xt*.3,_.x+we*Math.PI*4,w.x+Math.sin(Tt*.53)*Lt*1.2+(q?Math.sin(q*Math.PI*5)*.22*(1-q):0)),H=(H+R.speed*pt/.2)%6283.185,u.rotation.x=f.rotation.x=H;let vt=Pn(R.steer*.42-Ft*.5,-.6,.6);h.rotation.y=-vt;let W=Math.sin(Q*(3+C*9)*(.6+.4*e.bob))*.012*(1+C);d.rotation.set(-T.x*.6+R.boost*.14+J.x*.22+(R.air?-.1:0),-A.x*.18,A.x*.62-w.x*.5+(at?Math.sin(Q*6.5)*.13:0)),d.scale.y=1+Pt*.014+W,d.position.y=e.seat[1]+(R.air?.05:0)+(at?Math.abs(Math.sin(Q*6.5))*.05:0),m.rotation.set(U.x+T.x*-.35+(at?-.18:0)+Math.sin(Q*1.7)*.02,-A.x*.75+Math.sin(Q*.9)*.05*(1-Math.min(1,C))+(st?Math.sin(Q*3.2)*.2:0),-A.x*.3+(at?Math.sin(Q*6.5+.6)*.16:0)+(q?Math.sin(Q*26)*.16:0)),m.position.y=e.neck[1]+W;let yt=Math.sin(Q*13),wt=q?1:0,zt=L>0?Math.sin((1-L/.45)*Math.PI):0,Nt=Y.x;S.rotation.set(-Nt*1.75-vt*.12+(at?yt*.22:0)-wt*(1.5+yt*.6)+J.x*.12,-vt*.2,-Nt*.35-wt*.6),v.rotation.set(-Nt*(R.air&&!at?.5:1.75)+vt*.12-(at?yt*.22:0)-wt*(1.5-yt*.6)-zt*2.3+J.x*.12,-vt*.2-zt*.3,Nt*.35+wt*.6+zt*.25);let ce=e.sec.s1,ue=e.sec.s2,Ee=Le=>Pn(Le,-1.1,1.1);g.rotation.set(Ee(k.x*ce[0]*.55),0,Ee(D.x*ce[1])),e.beak?g.rotation.x=e.beak*(Pn(Math.abs(k.x)*.16,0,.22)+(at?.28+yt*.16:0)+(q||R.air?.42:0)+R.boost*.25+(L?.3:0)):g.position.y=e.s1At[1]+Pn((-Ct*9e-4+Math.abs(E.v)*.012)*ce[2],0,.1)+(q?Xt*.16*ce[2]:0),e.hat&&at&&(g.position.y+=.06+yt*.04,g.rotation.z+=yt*.12),p.rotation.set(Ee(F.x*ue[0]*.6),Ee(G.x*ue[1]*.7),Ee(-G.x*ue[2]*.5)),e.s2In==="kart"&&(p.position.y=e.s2At[1]+Math.sin(Q*9)*.008*(1+C)+Pn(Math.abs(E.v)*.02,0,.12)+Xt*.2),e.wag&&(p.rotation.z+=Math.sin(Q*(at?26:9+8*V))*(st?.05:.42+(at?.25:0))),e.tail&&(p.rotation.z+=Math.sin(Q*2.1)*.22,p.rotation.x+=Math.sin(Q*1.6)*.1),N-=pt,N<-.11&&(N=1.4+Math.random()*3.6);let We=q||R.event==="hit"?"x":at||V>.3?"happy":N<0||st?"closed":"open";y.geometry!==n["e_"+We]&&(y.geometry=n["e_"+We]);let pe=R.dark||R.air?1.14:1;if(y.scale.set(pe,pe,1),M!==(R.item||null)&&(b&&(o.remove(b),b=null),M=R.item||null,M&&t>0&&(b=No(M),b.scale.setScalar(.01),o.add(b))),b){let Le=b.scale.x+(.5-b.scale.x)*Math.min(1,pt*10);b.scale.setScalar(Le),b.position.set(-.62,1.2+Math.sin(Q*3)*.05,-.72),b.rotation.y=Q*1.6}Z+=((R.invincible?1:0)-Z)*Math.min(1,pt*8),ct+=((R.dark?1:0)-ct)*Math.min(1,pt*6),r.uT.value=Q,r.uInv.value=Z*.75,r.uDark.value=ct,r.uFlash.value=ht}rt(.016,z);let j=[y,S,v,p,h],ot=!0;return{group:a,body:o,update:rt,detail:pt=>{if(pt!==ot){ot=pt;for(let _t of j)_t.visible=pt}},dispose(){s.dispose(),a.removeFromParent()}}}function No(i,t=2){let e=Uo[i+t]||(Uo[i+t]=Ku(i,t)),n=new Ae,s=new ee(e,Kc());return s.castShadow=!0,n.add(s),n.name="item-"+i,n.userData.update=r=>{if(i==="chinelo")s.rotation.x=r*13,s.rotation.z=Math.sin(r*5)*.25;else if(i==="coco")s.rotation.x=r*11;else if(i==="jaca"){let a=1+Math.sin(r*4)*.05;s.scale.set(1/a,a,1/a)}else if(i==="pamonha"){let a=1+Math.abs(Math.sin(r*9))*.1;s.scale.set(a,a,a)}else i==="frevo"||i==="guarda"?(s.rotation.y=r*3,s.rotation.z=Math.sin(r*4)*.18):(s.rotation.y=r*1.5,s.position.y=Math.sin(r*3)*.05)},n}function nd(i=2){let t=Uo["box"+i]||(Uo["box"+i]=ju(i)),e=new Ae,n=new ee(t.base,Kc()),s=new ee(t.lid,Kc()),r=Math.random()*6;return n.castShadow=!0,e.add(n),n.add(s),s.position.set(0,.3,-.36),e.name="itembox",e.userData.update=a=>{a+=r,n.rotation.set(Math.sin(a*1.7)*.1,a*1.35,Math.cos(a*1.3)*.1),n.position.y=.95+Math.sin(a*2.3)*.1;let o=Math.max(0,Math.sin(a*2.3));s.rotation.x=-.18-o*o*.4},e.userData.update(0),e}var Jc;function id(){Jc=Jc||new vi(1.75,32,20);let i=new _e({transparent:!0,depthWrite:!1,side:xe,uniforms:{t:{value:0},a:{value:new It("#ff5a4a")},b:{value:new It("#ffe23d")}},vertexShader:"varying vec3 n,v,p; void main(){ p=normalize(position); n=normalize(normalMatrix*normal); vec4 q=modelViewMatrix*vec4(position,1.); v=normalize(-q.xyz); gl_Position=projectionMatrix*q; }",fragmentShader:`uniform float t; uniform vec3 a,b; varying vec3 n,v,p; void main(){ float f=pow(1.-abs(dot(n,v)),2.2); float s=step(0.,sin(atan(p.z,p.x)*5.+t*1.5)); float top=smoothstep(-.1,.75,p.y);
      float w=.5+.5*sin(p.y*9.-t*5.); vec3 c=mix(a,b,s); c=mix(c,vec3(1.),f*.6); gl_FragColor=vec4(c, f*.75+top*.34+w*.05); }`}),t=new ee(Jc,i);t.position.y=.95,t.scale.y=.92,t.renderOrder=5;let e=new Ae;return e.add(t),e.userData.update=n=>{i.uniforms.t.value=n;let s=1+Math.sin(n*6)*.02;t.scale.set(s,.92/s,s)},e.userData.dispose=()=>i.dispose(),e}function eh(i){let t=i>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var yi=(i,t,e)=>i+(t-i)*e,Gr=(i,t,e)=>i<t?t:i>e?e:i,Ve=(i,t,e)=>(e=Gr((e-i)/(t-i),0,1),e*e*(3-2*e));function Wr(i,t){let e=Math.imul(i,374761393)+Math.imul(t,668265263);return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296}function Vi(i,t){let e=Math.floor(i),n=Math.floor(t),s=i-e,r=t-n,a=s*s*(3-2*s),o=r*r*(3-2*r);return yi(yi(Wr(e,n),Wr(e+1,n),a),yi(Wr(e,n+1),Wr(e+1,n+1),a),o)}var sd=new Map,Ot=i=>{if(i&&i.isColor)return i;let t=sd.get(i);return t||sd.set(i,t=new It(i)),t},re=(i,t,e)=>new It().copy(Ot(i)).lerp(Ot(t),e);function an(i){i.computeBoundingBox();let t=i.attributes.position.array,e=i.attributes.normal.array,n=i.boundingBox,s=t.length/3,r=i.index?Array.from(i.index.array):Array.from({length:s},(a,o)=>o);return{p:t,n:e,uv:i.attributes.uv&&i.attributes.uv.array,ix:r,cnt:s,y0:n.min.y,yh:Math.max(1e-6,n.max.y-n.min.y)}}var jc=i=>{let t=i.index?i.toNonIndexed():i;return t.computeVertexNormals(),t},rd=(i,t)=>{let e=new Or(i,t);return e.setAttribute("normal",new me(e.attributes.position.array.slice(),3)),e},gt={box:an(new kn(1,1,1).translate(0,.5,0)),cyl:an(new xi(1,1,1,8).translate(0,.5,0)),cyl6:an(new xi(1,1,1,6,1,!0).translate(0,.5,0)),trunk:an(new xi(.6,1,1,6,1,!0).translate(0,.5,0)),cone:an(new Ir(1,1,8).translate(0,.5,0)),cone4:an(jc(new Ir(Math.SQRT1_2,1,4,1).rotateY(Math.PI/4).translate(0,.5,0))),ball:an(rd(1,1)),ball0:an(rd(1,0)),rock:an(jc(new Or(1,0))),dome:an(new vi(1,9,3,0,Math.PI*2,0,Math.PI/2)),disc:an(new oo(1,14).rotateX(-Math.PI/2)),quad:an(new on(1,1)),tri:an((()=>{let i=new $t;return i.setAttribute("position",new At([-.5,1,0,0,0,0,.5,1,0],3)),i.setAttribute("normal",new At([0,0,1,0,0,1,0,0,1],3)),i})()),prism:an(jc((()=>{let i=new Lr;return i.moveTo(-.5,0),i.lineTo(.5,0),i.lineTo(0,1),i.closePath(),new lo(i,{depth:1,bevelEnabled:!1}).translate(0,0,-.5)})())),leaf:an((()=>{let i=new on(1,1,2,4).rotateX(-Math.PI/2).translate(0,0,.5),t=i.attributes.position;for(let e=0;e<t.count;e++){let n=t.getZ(e),s=t.getX(e);t.setX(e,s*Math.sin(Math.PI*Math.pow(n*.94+.05,.7))),t.setY(e,.35*Math.sin(n*2.2)-1*n*n*n*.75-Math.abs(s)*.28)}return i.computeVertexNormals(),i})())},nh=class{constructor(t){this.p=[],this.n=[],this.c=[],this.w=[],this.i=[],this.uv=t?[]:null}geo(){let t=new $t;return t.setAttribute("position",new At(this.p,3)),t.setAttribute("normal",new At(this.n,3)),t.setAttribute("color",new At(this.c,3)),t.setAttribute("sway",new At(this.w,1)),this.uv&&t.setAttribute("uv",new At(this.uv,2)),t.setIndex(this.i),t.computeBoundingSphere(),t.boundingSphere.radius+=1.5,t}},th=new oe,ad=new Oe,N2=new mn,O2=new B,F2=new B,Yn=class{constructor(t,e,n,s=12){this.track=t,this.q=e,this.r=eh(n),this.group=new sn,this.time={value:0},this.K=s,this.b={},this.cur=-1,this.disp=[],this.tick=[],this.occ=[],this.den=[.38,.7,1][e]||1;let r=this.time,a=(o,l)=>(o.onBeforeCompile=c=>{c.uniforms.uT=r,c.vertexShader=`attribute float sway; uniform float uT; varying float vPul;
`+c.vertexShader.replace("#include <begin_vertex>",l?`#include <begin_vertex>
 vPul = 1.0 - sway * (0.5 + 0.5 * sin(uT * 5.0 + position.x * 0.7 + position.z * 0.9 + position.y*.4));`:`#include <begin_vertex>
 vPul=1.0; if (sway > 0.0) { transformed.x += sin(uT * 1.7 + position.x * 0.13 + position.z * 0.2) * sway; transformed.z += cos(uT * 1.3 + position.x * 0.17) * sway * 0.7; }
           else if (sway < 0.0) { transformed.y += abs(sin(uT * (4.5 + floor(-sway) * .37) + floor(-sway) * 1.7)) * fract(-sway) ; }`),c.fragmentShader=`varying float vPul;
`+c.fragmentShader.replace("#include <normal_fragment_begin>","vec3 normal = normalize(vNormal); vec3 nonPerturbedNormal = normal; float faceDirection = 1.0;").replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb *= vPul;`)},o.customProgramCacheKey=()=>l?"g":"s",this.own(o));this.mat={solid:a(new An({vertexColors:!0,side:xe}),!1),glow:a(new Ue({vertexColors:!0,side:xe}),!0)}}own(t){return this.disp.push(t),t}near(t,e){let n=1e18,s=0,r=this.track.samples;for(let a=0;a<r.length;a+=2){let o=(r[a].x-t)**2+(r[a].z-e)**2;o<n&&(n=o,s=a)}return[Math.sqrt(n),r[s]]}chunkOf(t){return Math.floor((t%1+1)%1*this.K)%this.K}at(t,e){return this.cur=this.chunkOf(this.near(t,e)[1].s),this}bucket(t){let e=t+"|"+(t==="sign"&&this.cur!=="far"&&this.cur!=="x"?this.cur/3|0:this.cur);return this.b[e]||(this.b[e]=new nh(t==="sign"||t==="win"))}free(t,e,n){if(this.near(t,e)[0]<15.5+n)return!1;for(let s of this.occ)if((s[0]-t)**2+(s[1]-e)**2<(s[2]+n)**2)return!1;return!0}claim(t,e,n){return this.free(t,e,n)?(this.occ.push([t,e,n]),!0):!1}add(t,e,n,s,r,a,o,l,c={}){ad.setFromEuler(N2.set(c.rx||0,c.ry||0,c.rz||0,"YXZ")),th.compose(O2.set(e,n,s),ad,F2.set(r,a,o)),this.root&&th.premultiply(this.root);let h=this.bucket(c.bk||c.uv?c.bk||"sign":c.glow?"glow":"solid"),f=h.p.length/3,u=th.elements,d=Ot(l),m=c.top?Ot(c.top):d,x=c.sway||0,g=1/r,p=1/a,S=1/o;for(let v=0;v<t.cnt;v++){let y=t.p[v*3],b=t.p[v*3+1],M=t.p[v*3+2];h.p.push(u[0]*y+u[4]*b+u[8]*M+u[12],u[1]*y+u[5]*b+u[9]*M+u[13],u[2]*y+u[6]*b+u[10]*M+u[14]);let w=t.n[v*3]*g*g,T=t.n[v*3+1]*p*p,_=t.n[v*3+2]*S*S,E=u[0]*w+u[4]*T+u[8]*_,A=u[1]*w+u[5]*T+u[9]*_,U=u[2]*w+u[6]*T+u[10]*_,k=Math.hypot(E,A,U)||1;h.n.push(E/k,A/k,U/k);let D=(b-t.y0)/t.yh;h.c.push(yi(d.r,m.r,D),yi(d.g,m.g,D),yi(d.b,m.b,D)),h.w.push(c.swayTip?c.swayTip*(t===gt.leaf?M:D):x),c.uv&&h.uv.push(yi(c.uv[0],c.uv[2],t.uv[v*2]),yi(c.uv[1],c.uv[3],t.uv[v*2+1]))}for(let v of t.ix)h.i.push(f+v);return this}put(t,e,n,s,r,a=1){this.at(t,n);let o=this.root;return this.root=new oe().compose(new B(t,e,n),new Oe().setFromEuler(new mn(0,s,0)),new B(a,a,a)),r(this),this.root=o,this}box(t,e,n,s,r,a,o,l){return this.add(gt.box,t,e,n,s,r,a,o,l)}cyl(t,e,n,s,r,a,o){return this.add(gt.cyl,t,e,n,s,r,s,a,o)}ball(t,e,n,s,r,a){return this.add(this.q?gt.ball:gt.ball0,t,e,n,s,s,s,r,a)}sign(t,e,n,s,r,a,o={}){return this.add(gt.quad,t,e,n,s,r,1,o.color||"#fff",{...o,uv:this.atlas.uv[a]})}tube(t,e,n,s,r,a,o,l,c={}){let h=s-t,f=r-e,u=a-n,d=Math.hypot(h,f,u),m=Object.assign({},c,{ry:Math.atan2(h,u),rx:Math.acos(Gr(f/d,-1,1))});return this.add(gt.cyl6,t,e,n,o,d,o,l,m)}makeAtlas(t,e){let n=document.createElement("canvas"),s=4,r=Object.keys(t),a=Math.max(1,Math.ceil(r.length/s)),o=a<=2?256:a<=4?512:1024;n.width=1024,n.height=o;let l=n.getContext("2d"),c={};r.forEach((f,u)=>{let d=u%s*256,m=(u/s|0)*128;l.save(),l.beginPath(),l.rect(d,m,256,128),l.clip(),l.translate(d,m),l.textAlign="center",l.textBaseline="middle",t[f](l,256,128),l.restore();let x=1.5;c[f]=[(d+x)/1024,1-(m+128-x)/o,(d+256-x)/1024,1-(m+x)/o]});let h=this.own(new gn(n));h.colorSpace=Ce,h.anisotropy=this.q?4:2,this.atlas={uv:c,t:h},this.mat.sign=this.own(new Ue({map:h,vertexColors:!0,side:xe,alphaTest:.35}))}road(t){let e=this.track,n=e.n,s=this.K,r=this.own(new gn(t.tex));r.wrapS=r.wrapT=zi,r.colorSpace=Ce,r.anisotropy=this.q?8:4;let a=this.own(new An({map:r,vertexColors:!0}));this.roadMat=a,t.emissive&&(a.emissive=Ot(t.emissive),a.emissiveMap=r);let o=[-1,-.6,-.2,.2,.6,1],l=Math.round(e.length/t.texLen),c=Ot("#fff");for(let d=0;d<s;d++){let m=Math.ceil(d*n/s),x=Math.ceil((d+1)*n/s),g=[],p=[],S=[],v=[],y=[];for(let T=m;T<=x;T++){let _=e.samples[T%n];for(let E of o){let A=E*_.hw;g.push(_.x+_.rx*A,_.y+.02,_.z+_.rz*A);let U=t.color?t.color(_.s,A,_):c;p.push(U.r,U.g,U.b),S.push((E+1)/2,T/n*l),y.push(-_.slope*_.tx,1,-_.slope*_.tz)}}let b=o.length;for(let T=0;T<x-m;T++)for(let _=0;_<b-1;_++){let E=T*b+_;v.push(E,E+1,E+b,E+1,E+b+1,E+b)}let M=this.own(new $t);M.setAttribute("position",new At(g,3)),M.setAttribute("normal",new At(y,3)),M.setAttribute("color",new At(p,3)),M.setAttribute("uv",new At(S,2)),M.setIndex(v);let w=new ee(M,a);w.receiveShadow=!0,w.matrixAutoUpdate=!1,this.group.add(w)}let h=Ot(t.shoulder),f=Ot(t.shoulder2||t.shoulder),u=Ot(t.skirt||t.shoulder2||t.shoulder);for(let d of[-1,1])for(let m=0;m<n;m++){let x=e.samples[m],g=e.samples[(m+1)%n];this.cur=this.chunkOf(x.s);let p=Math.abs(x.curv)>1/90||t.curbAlways,S=Ot(t.curb[m>>0&1]),v=t.shoulderPat?t.shoulderPat(m,d):null,y=v||(m&1?h:re(h,f,.25)),b=(T,_,E,A,U,k=U)=>this.strip(x,g,d,T,_,E,A,U,k),M=p?.9:.35;if(b(0,.02,0,p?.1:.05,S),b(0,p?.1:.05,M,p?.1:.05,p?S:Ot(t.line||"#fff")),Array.isArray(y)){let T=(Ut-M)/y.length;y.forEach((_,E)=>b(M+E*T,.04,M+(E+1)*T,.04,Ot(_)))}else b(M,.04,Ut+.35,0,y,f);let w=t.skirtTo?Math.max(1.2,x.y-t.skirtTo(x)):2.6;b(Ut+.3,.04,Ut+(t.skirtTo?.35:1.4),-w,u,Ot(t.skirt2||u))}}strip(t,e,n,s,r,a,o,l,c,h="solid"){let f=this.bucket(h),u=f.p.length/3,d=(v,y,b,M)=>{let w=n*(v.hw+y);f.p.push(v.x+v.rx*w,v.y+b,v.z+v.rz*w),f.c.push(M.r,M.g,M.b),f.w.push(0)};d(t,s,r,l),d(t,a,o,c),d(e,a,o,c),d(e,s,r,l);let m=a-s,x=o-r,g=Math.hypot(m,x)||1,p=-x/g,S=m/g;S<0&&(p=-p,S=-S),S<.001&&(p=-Math.sign(x||1));for(let v=0;v<4;v++)f.n.push(t.rx*n*p,S,t.rz*n*p);n>0?f.i.push(u,u+1,u+2,u,u+2,u+3):f.i.push(u,u+2,u+1,u,u+3,u+2)}along(t,e,n,s=0,r=1){let a=Math.max(1,Math.round(this.track.length*(r-s)/t));for(let o=0;o<a;o++){let l=s+(r-s)*(o+.5)/a;for(let c of[-1,1]){let h=this.track.at(l),f=this.track.at(l,c*(h.hw+e));f.s=l,n(f,c,o,f.x,f.z,Math.atan2(-f.rx*c,-f.rz*c))}}}wallStrip(t,e,n,s=Ut+.4){let r=this.track.n;for(let a of[-1,1])for(let o=0;o<r;o++){let l=this.track.samples[o],c=this.track.samples[(o+1)%r],h=n(o,a);if(!h)continue;this.cur=this.chunkOf(l.s);let f=Ot(Array.isArray(h)?h[0]:h),u=Ot(Array.isArray(h)?h[1]:h);this.strip(l,c,a,s,-.1,s,t,f,u),this.strip(l,c,a,s,t,s+e,t,u,u),this.strip(l,c,a,s+e,t,s+e,-.8,u,f)}}led(t,e,n=Ut+.36,s=.16){let r=this.track.samples,a=r.length;for(let o of[-1,1])for(let l=0;l<a;l++){let c=r[l],h=r[(l+1)%a],f=Ot(e(l,o));this.cur=this.chunkOf(c.s),this.strip(c,h,o,n,t-s,n,t,f,f,"glow"),this.strip(c,h,o,n,t,n+s,t,f,f,"glow")}}lightAt(t,e,n,s){for(let r of t){let a=((r.x-e)**2+(r.z-n)**2)/(r.r*r.r);if(a<5){let o=Math.exp(-a)*r.i;s.r+=r.c.r*o,s.g+=r.c.g*o,s.b+=r.c.b*o}}return s}rain(t,e,n=.35){let s=[],r=[],a=this.r;for(let c=0;c<t;c++){let h=a()*44,f=a()*26,u=a()*44;s.push(h,f,u,h,f,u),r.push(0,1)}let o=this.own(new $t);o.setAttribute("position",new At(s,3)),o.setAttribute("e",new At(r,1));let l=new ja(o,this.own(new _e({transparent:!0,depthWrite:!1,blending:zn,uniforms:{uT:this.time,c:{value:Ot(e)},a:{value:n}},vertexShader:"attribute float e; uniform float uT; varying float v; void main(){ vec3 b=vec3(44.,26.,44.); vec3 o=cameraPosition-b*.5; vec3 p=o+mod(position+vec3(uT*3.,-uT*34.,0.)-o,b); p+=e*vec3(-.09,1.15,0.); v=1.-e; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }",fragmentShader:"uniform vec3 c; uniform float a; varying float v; void main(){ gl_FragColor=vec4(c,a*(.25+v*.75)); }"})));l.frustumCulled=!1,this.group.add(l)}wet(t){let e=[],n=[],s=[],r=[],a=[];t.forEach((c,h)=>{for(let[u,d]of[[-1,0],[1,0],[1,1],[-1,1]])e.push(c.x,c.y,c.z),n.push(u,d),s.push(c.c.r*c.i,c.c.g*c.i,c.c.b*c.i),r.push(c.w,c.len);let f=h*4;a.push(f,f+1,f+2,f,f+2,f+3)});let o=this.own(new $t);o.setAttribute("position",new At(e,3)),o.setAttribute("q",new At(n,2)),o.setAttribute("color",new At(s,3)),o.setAttribute("w",new At(r,2)),o.setIndex(a);let l=new ee(o,this.own(new _e({transparent:!0,depthWrite:!1,side:xe,blending:zn,uniforms:{uT:this.time},vertexShader:"attribute vec2 q,w; attribute vec3 color; varying vec2 vQ; varying vec3 vC,vP; void main(){ vec2 d=cameraPosition.xz-position.xz; float l=length(d); d/=max(l,.01); vec3 p=position; p.xz+=d*(q.y*min(w.y,l*.75))+vec2(-d.y,d.x)*q.x*w.x; vQ=q; vC=color*smoothstep(150.,60.,l)*smoothstep(4.,14.,l); vP=p; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }",fragmentShader:"uniform float uT; varying vec2 vQ; varying vec3 vC,vP; void main(){ float x=1.-abs(vQ.x); float n=.62+.38*sin(vP.z*2.1+sin(vP.x*1.7)*2.+uT*2.)*sin(vP.x*1.9+vP.z*.6-uT); float a=x*x*smoothstep(0.,.12,vQ.y)*pow(1.-vQ.y,1.3)*n; gl_FragColor=vec4(vC*a,1.); }"})));l.frustumCulled=!1,l.renderOrder=2,this.group.add(l)}flies(t,e,n=90){let s=this.own(new $t),r=[];t.forEach(()=>r.push(this.r(),this.r(),this.r())),s.setAttribute("position",new At(t.flat(),3)),s.setAttribute("sd",new At(r,3));let a=new gi(s,this.own(new _e({transparent:!0,depthWrite:!1,blending:zn,uniforms:{uT:this.time,c:{value:Ot(e)},z:{value:n}},vertexShader:"attribute vec3 sd; uniform float uT,z; varying float a; void main(){ vec3 p=position+vec3(sin(uT*(.3+sd.x*.5)+sd.y*20.)*2.5,sin(uT*(.5+sd.y)+sd.z*9.)*1.1,cos(uT*(.3+sd.z*.5)+sd.x*20.)*2.5); a=pow(.5+.5*sin(uT*(1.+sd.x*2.)+sd.z*30.),2.); vec4 m=modelViewMatrix*vec4(p,1.); gl_Position=projectionMatrix*m; gl_PointSize=clamp(z*(.6+sd.y)/-m.z,1.5,16.); }",fragmentShader:"uniform vec3 c; varying float a; void main(){ float d=length(gl_PointCoord-.5)*2.; float k=max(0.,1.-d); gl_FragColor=vec4(mix(c,vec3(1.),k*k*.7)*k*k*a*1.6,1.); }"})));a.frustumCulled=!1,this.group.add(a)}terrain(t,e,{size:n=620,cell:s=9,cx:r=0,cz:a=0,blend:o=34}={}){this.q||(s*=1.35);let l=Math.round(n/s);s=n/l;let c=this.track.samples,h=new Float32Array((l+1)**2),f=new Float32Array(h.length),u=r-n/2,d=a-n/2;for(let v=0;v<=l;v++)for(let y=0;y<=l;y++){let b=u+y*s,M=d+v*s,w=0,T=0,_=1e18,E=9;for(let U=0;U<c.length;U+=2){let k=(c[U].x-b)**2+(c[U].z-M)**2;k<_&&(_=k,E=c[U].hw);let D=1/(k*k*k+1);w+=D,T+=D*c[U].y}_=Math.sqrt(_),f[v*(l+1)+y]=_;let A=E+Ut+s*1.2;h[v*(l+1)+y]=yi(T/w-.75,t(b,M,T/w,_),Ve(A,A+o,_))}this.ground=(v,y)=>{let b=Gr((v-u)/s,0,l-.001),M=Gr((y-d)/s,0,l-.001),w=b|0,T=M|0,_=b-w,E=M-T,A=T*(l+1)+w,U=h;return _+E<1?U[A]+(U[A+1]-U[A])*_+(U[A+l+1]-U[A])*E:U[A+l+2]+(U[A+l+1]-U[A+l+2])*(1-_)+(U[A+1]-U[A+l+2])*(1-E)};let m=[],x=[],g=[];for(let v=0;v<=l;v++)for(let y=0;y<=l;y++){let b=v*(l+1)+y,M=u+y*s,w=d+v*s;m.push(M,h[b],w);let T=e(M,w,h[b],f[b],Vi(M*.05,w*.05),Wr(y,v));x.push(T.r,T.g,T.b),y<l&&v<l&&g.push(b,b+l+1,b+1,b+1,b+l+1,b+l+2)}let p=this.own(new $t);p.setAttribute("position",new At(m,3)),p.setAttribute("color",new At(x,3)),p.setIndex(g),p.computeVertexNormals();let S=new ee(p,this.own(new An({vertexColors:!0})));S.receiveShadow=!0,this.group.add(S),this.terrainMesh=S}sky(t,{sun:e,sunColor:n,sunSize:s=40,halo:r=.6,stars:a=0,moon:o}={}){let c=t.map(x=>[x[0],Ot(x[1])]),h={uSun:{value:(e||new B(0,1,0)).clone().normalize()},uSC:{value:Ot(n||"#fff")},uHalo:{value:r},uCos:{value:Math.cos(s/1e3)}},f=this.own(new vi(760,24,24)),u=f.attributes.position,d=[];for(let x=0;x<u.count;x++){let g=u.getY(x)/760,p=0;for(;p<c.length-2&&g>c[p+1][0];)p++;let S=c[p][1].clone().lerp(c[p+1][1],Gr((g-c[p][0])/(c[p+1][0]-c[p][0]),0,1));d.push(S.r,S.g,S.b)}f.setAttribute("color",new At(d,3));let m=new ee(f,this.own(new _e({side:je,depthWrite:!1,depthTest:!1,uniforms:h,vertexShader:"attribute vec3 color; varying vec3 vC; varying vec3 vD; void main(){ vC=color; vD=position; vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.); gl_Position=p.xyww; }",fragmentShader:`varying vec3 vC; varying vec3 vD; uniform vec3 uSun,uSC; uniform float uHalo,uCos; void main(){ float d=max(dot(normalize(vD),uSun),0.); vec3 c=vC+uSC*(pow(d,10.)*.35+pow(d,90.)*.6)*uHalo; c=mix(c,uSC,smoothstep(uCos-.0006,uCos+.0006,d)); gl_FragColor=vec4(c,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      }`})));if(m.frustumCulled=!1,m.renderOrder=50,m.material.depthTest=!0,m.material.depthFunc=Ws,this.group.add(m),a){let x=[],g=[],p=eh(7);for(let y=0;y<a;y++){let b=p()*6.283,M=.06+p()*.9,w=Math.sqrt(1-M*M);x.push(Math.cos(b)*w*700,M*700,Math.sin(b)*w*700),g.push(1+p()*p()*3)}let S=this.own(new $t);S.setAttribute("position",new At(x,3)),S.setAttribute("sz",new At(g,1));let v=new gi(S,this.own(new _e({transparent:!0,depthWrite:!1,depthTest:!1,uniforms:{uT:this.time},vertexShader:"attribute float sz; uniform float uT; varying float a; void main(){ a=.55+.45*sin(uT*2.+position.x); gl_Position=(projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.)).xyww; gl_PointSize=sz; }",fragmentShader:"varying float a; void main(){ gl_FragColor=vec4(1.,.97,.88,a); }"})));v.frustumCulled=!1,v.renderOrder=-9,v.material.depthTest=!0,this.group.add(v)}}far(t){let e=this.cur,n=this.root;this.root=null,this.cur="far",t(this),this.cur=e,this.root=n}water(t,e,n,s,r,{deep:a,shallow:o,foam:l,shore:c,seg:h=40,amp:f=.5,glow:u=0}){let d=this.q===2?h:h>>1,m=this.own(new on(n,s,d,d).rotateX(-Math.PI/2)),x=new ee(m,this.own(new _e({fog:!0,transparent:!1,uniforms:{...Fc.clone(Mt.fog),uD:{value:Ot(a)},uS:{value:Ot(o)},uF:{value:Ot(l)},uShore:{value:c===void 0?1e5:c},uA:{value:f},uG:{value:u},uT:{value:0}},vertexShader:`uniform float uT,uA; varying vec3 vW; varying float vH;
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
      }`})));return x.material.uniforms.uT=this.time,x.position.set(t,r,e),this.group.add(x),x}pads(t,e,n,s){let r=this.track,a=[],o=[],l=[],c=[],h=(m,x,g,p,S,v)=>{let b=a.length/3;for(let M=0;M<=4;M++){let w=M/4,T=m+x*w/r.length;for(let _ of[-.5,.5]){let E=r.at(T,g+_*p);a.push(E.x,E.y+S(w),E.z),o.push(_+.5,w*x/3.5),c.push(v)}if(M<4){let _=b+M*2;l.push(_,_+1,_+2,_+1,_+3,_+2)}}};for(let m of r.boosts){h(m.s,m.len,m.lat,m.w,()=>.1,0);for(let x of[-1,1]){this.cur=this.chunkOf(m.s);for(let g=0;g<4;g++){let p=r.at(m.s+m.len*(g+.5)/4/r.length,m.lat+x*(m.w/2+.14));this.add(gt.box,p.x,p.y-.05,p.z,.28,.24,m.len/4+.05,e,{glow:1,ry:p.heading,sway:.4})}}}for(let m of r.ramps){h(m.s,m.len,m.lat,m.w,v=>m.h*v+.06,1),this.cur=this.chunkOf(m.s);let x=r.at(m.s,m.lat),g=4;for(let v of[-1,1])for(let y=0;y<g;y++){let b=m.s+m.len*y/g/r.length,M=m.s+m.len*(y+1)/g/r.length,w=r.at(b,m.lat+v*m.w/2),T=r.at(M,m.lat+v*m.w/2);this.face([w.x,w.y,w.z],[T.x,T.y,T.z],[T.x,T.y+m.h*(y+1)/g+.05,T.z],[w.x,w.y+m.h*y/g+.05,w.z],y&1?n:s)}let p=r.at(m.s+m.len/r.length,m.lat-m.w/2),S=r.at(m.s+m.len/r.length,m.lat+m.w/2);this.face([p.x,p.y,p.z],[S.x,S.y,S.z],[S.x,S.y+m.h+.05,S.z],[p.x,p.y+m.h+.05,p.z],re(n,"#000",.5))}let f=this.own(new $t);f.setAttribute("position",new At(a,3)),f.setAttribute("uv",new At(o,2)),f.setAttribute("kind",new At(c,1)),f.setIndex(l);let u=m=>({value:Ot(m)}),d=new ee(f,this.own(new _e({side:xe,uniforms:{uT:this.time,a:u(t),b:u(e),c:u(n),d:u(s)},vertexShader:"attribute float kind; varying float vK; varying vec2 vU; void main(){ vU=uv; vK=kind; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`uniform float uT; uniform vec3 a,b,c,d; varying vec2 vU; varying float vK; void main(){ float e=abs(vU.x-.5)*2.; float t=fract(vU.y+e*.45*(vK>.5?1.6:1.)-uT*(vK>.5?.6:2.4)); float s=smoothstep(.42,.47,t)*(1.-smoothstep(.93,.98,t)); vec3 q=vK>.5?mix(d,c,s):mix(a,b,s*(.75+.25*sin(uT*9.))); if(vK<.5) q=mix(q,b,smoothstep(.88,.92,e)); gl_FragColor=vec4(q,1.);
      #include <colorspace_fragment>
      }`})));d.frustumCulled=!1,this.group.add(d)}face(t,e,n,s,r){let a=this.bucket("solid"),o=a.p.length/3,l=Ot(r);a.p.push(...t,...e,...n,...s);let c=new B(e[0]-t[0],e[1]-t[1],e[2]-t[2]).cross(new B(s[0]-t[0],s[1]-t[1],s[2]-t[2])).normalize();for(let h=0;h<4;h++)a.n.push(c.x,Math.max(.2,c.y),c.z),a.c.push(l.r,l.g,l.b),a.w.push(0);a.i.push(o,o+1,o+2,o,o+2,o+3)}startLine(t="#fff",e="#16161d"){let n=this.track,s=n.samples[0],r=14,a=s.hw*2/r;this.cur=0;for(let o=0;o<3;o++)for(let l=0;l<r;l++){let c=(u,d)=>{let m=n.at(d/n.length,u);return[m.x,m.y+.045,m.z]},h=-s.hw+l*a,f=-1.8+o*1.2;this.face(c(h,f),c(h+a,f),c(h+a,f+1.2),c(h,f+1.2),l+o&1?t:e)}for(let o=0;o<8;o++){let l=n.at(-(6+o*4)/n.length,o&1?3:-3);this.add(gt.box,l.x,l.y+0,l.z,2.2,.05,.18,t,{ry:l.heading});for(let c of[-1,1])this.add(gt.box,l.x+Math.cos(l.heading)*1.1*c-Math.sin(l.heading)*.6,l.y,l.z-Math.sin(l.heading)*1.1*c-Math.cos(l.heading)*.6,.18,.05,1.2,t,{ry:l.heading})}}arrows(t,e,{min:n=1/42,h:s=1.5,glowBack:r}={}){let a=this.track,o=-99;for(let l=0;l<a.n;l++){let c=a.samples[l];if(Math.abs(c.curv)<n||l-o<5)continue;o=l;let h=c.curv>0?-1:1,f=a.at(c.s,h*(c.hw+Ut+1.1)),u=c.heading+Math.PI+h*.5;this.put(f.x,f.y,f.z,u,d=>{d.box(0,-.8,-.12,.2,s+1,.2,e),d.box(0,s-.1,-.09,3.2,1.7,.12,r||e),d.sign(0,s+.75,0,c.curv>0?3:-3,1.5,t)})}}fan(t,e,n,s,r,a){let o=this.r,l=1+(o()*7|0),c=-(l+.12+o()*.3),h=r[o()*r.length|0];this.put(t,e,n,s,f=>{let u={sway:c};f.add(gt.cyl6,0,0,0,.28,.9,.24,re(h,"#000",.35),{...u,top:h}),f.add(gt.ball0,0,1.18,0,.27,.29,.27,a[o()*a.length|0],u),o()<.6&&f.add(gt.dome,0,1.24,0,.3,.28,.3,r[o()*r.length|0],u);let d=o()<.6?1:-.2;for(let m of[-1,1])f.box(m*.34,d>0?.75:.3,0,.12,.55,.12,h,u)})}build({farFog:t=!1}={}){for(let e in this.b){let[n,s]=e.split("|"),r=this.own(this.b[e].geo()),a=this.mat[n];if(s==="far"){let l=a;a=this.own(n==="glow"?new Ue({vertexColors:!0,side:xe,fog:t}):new An({vertexColors:!0,side:xe,fog:t})),n==="sign"&&(a=l),n==="win"&&(a=this.own(l.clone()),a.fog=!1)}let o=new ee(r,a);o.name=e,o.matrixAutoUpdate=!1,o.castShadow=n==="solid"&&s!=="far",o.receiveShadow=o.castShadow,this.group.add(o)}this.b={}}bake(t,e){let n=e.position.clone().normalize(),s=t.color.clone().multiplyScalar(t.intensity/Math.PI),r=t.groundColor.clone().multiplyScalar(t.intensity/Math.PI),a=e.color.clone().multiplyScalar(e.intensity/Math.PI),o=new Map,l=new Map;this.group.traverse(c=>{if(!c.isMesh||c.isInstancedMesh||!c.material.isMeshLambertMaterial)return;let h=c.geometry,f=h.attributes.normal,u=h.attributes.color,d=c.material;if(!(!f||!u)){if(!o.has(h)){o.set(h,1);let m=new Float32Array(u.count*3);for(let x=0;x<u.count;x++){let g=f.getY(x)*.5+.5,p=Math.max(0,f.getX(x)*n.x+f.getY(x)*n.y+f.getZ(x)*n.z);m[x*3]=u.getX(x)*(r.r+(s.r-r.r)*g+a.r*p),m[x*3+1]=u.getY(x)*(r.g+(s.g-r.g)*g+a.g*p),m[x*3+2]=u.getZ(x)*(r.b+(s.b-r.b)*g+a.b*p)}h.setAttribute("color",new me(m,3))}if(d.emissiveMap)return this.glowBase(c,d);if(!l.has(d)){let m=this.own(new Ue({map:d.map,vertexColors:!0,side:d.side,fog:d.fog,transparent:d.transparent,opacity:d.opacity,alphaTest:d.alphaTest,polygonOffset:d.polygonOffset,polygonOffsetFactor:d.polygonOffsetFactor,polygonOffsetUnits:d.polygonOffsetUnits}));d===this.mat.solid&&(m.onBeforeCompile=d.onBeforeCompile,m.customProgramCacheKey=()=>"sb"),l.set(d,m)}c.material=l.get(d)}})}glowBase(t,e){let n=t.geometry.attributes.color,s=e.emissive,r=e.emissiveIntensity;if(!t.geometry.userData.em){t.geometry.userData.em=1;for(let a=0;a<n.count;a++)n.setXYZ(a,n.getX(a)+s.r*r,n.getY(a)+s.g*r,n.getZ(a)+s.b*r)}t.material=this.own(new Ue({map:e.map,vertexColors:!0,side:e.side,fog:e.fog}))}inst(t,e,n,s,r=1){let a=new Js(this.own(t),this.own(e),n),o=new Ae;a.frustumCulled=!1;let l=h=>{for(let f=0;f<n;f++)s(f,h,o),o.updateMatrix(),a.setMatrixAt(f,o.matrix);a.instanceMatrix.needsUpdate=!0};l(0);let c=0;return this.tick.push(h=>{c++%r===0&&l(h)}),this.group.add(a),a}loose(t){let e=this.b,n=this.cur,s=this.root;this.b={},this.cur="x",this.root=null,t(this);let r=this.b["solid|x"]||this.b["glow|x"];return this.b=e,this.cur=n,this.root=s,r.geo()}world(t){let{fog:e,background:n,envLight:s,sunDir:r,minimapColor:a}=t,o=s,l=new mo(o.sky,o.ground,o.hemi),c=new go(o.sun,o.sunI);c.position.copy(r).multiplyScalar(200),this.group.add(l,c,c.target),this.q||this.bake(l,c);let h=this;return{group:this.group,fog:e,background:n,envLight:s,sunDir:r,minimapColor:a,sun:c,ground:this.ground,update(f,u){h.time.value=u;for(let d of h.tick)d(u)},dispose(){h.group.parent&&h.group.parent.remove(h.group),h.disp.forEach(f=>f.dispose()),h.group.traverse(f=>f.isInstancedMesh&&f.dispose())}}}};function $n(i,t=512,e=512){let n=document.createElement("canvas");return n.width=t,n.height=e,i(n.getContext("2d"),t,e,eh(3)),n}function od(i,t,e,n,s,r){i.beginPath(),i.moveTo(t+r,e),i.arcTo(t+n,e,t+n,e+s,r),i.arcTo(t+n,e+s,t,e+s,r),i.arcTo(t,e+s,t,e,r),i.arcTo(t,e,t+n,e,r),i.closePath()}var ih=(i,t,e={})=>(n,s,r)=>{n.fillStyle=e.bg||"#0b0818",n.fillRect(0,0,s,r),e.border!==0&&(n.strokeStyle=e.border||t,n.lineWidth=6,n.shadowColor=e.border||t,n.shadowBlur=14,n.strokeRect(11,11,s-22,r-22));let a=i.split("|");n.shadowColor=t,n.shadowBlur=e.blur===void 0?18:e.blur,n.fillStyle=t,a.forEach((o,l)=>{let c=e.size||(a.length>1?44:60),h=r/2+(l-(a.length-1)/2)*c*1.04;do n.font=`${c}px Lilita, "Lilita One", "Arial Black", sans-serif`,c-=2;while(n.measureText(o).width>s-38&&c>12);n.fillText(o,s/2,h),e.blur===void 0&&(n.shadowBlur=0,n.fillStyle="rgba(255,255,255,.72)",n.fillText(o,s/2,h),n.shadowBlur=18,n.fillStyle=(e.cols||[t])[(l+1)%(e.cols||[t]).length])}),n.shadowBlur=0},ye=(i,t,e,n)=>ih(i,e,{bg:t,border:n||e,blur:0}),Gi=(i,t)=>(e,n,s)=>{e.fillStyle=i,e.fillRect(0,0,n,s),e.fillStyle=t;for(let r=0;r<3;r++){let a=22+r*76;e.beginPath(),e.moveTo(a,16),e.lineTo(a+30,16),e.lineTo(a+66,s/2),e.lineTo(a+30,s-16),e.lineTo(a,s-16),e.lineTo(a+36,s/2),e.fill()}};var In=["#8d5a36","#c68a5c","#f0bd95","#5a3825","#a86f45"];function sh(i,t,e,n,s,r={}){let a=i.r,o=(a()-.5)*2.4,l=(a()-.5)*1.6,c=a()*6;i.put(t,e,n,c,h=>{let f=h.q?4:2,u=0,d=0,m=-.5;for(let S=1;S<=f;S++){let v=S/f,y=o*v*v,b=l*v*v,M=s*v;h.tube(u,m,d,y,M+.15,b,.32-.13*v,S&1?"#a9794c":"#8f6340",{top:"#c79a66"}),u=y,m=M,d=b}let x=h.q===2?9:6,g=r.dark||"#12803f",p=r.light||"#5fd04a";for(let S=0;S<x;S++)h.add(gt.leaf,u,m,d,1.25,2.6,3.4+a()*1.1,re(g,p,a()*.5),{ry:S/x*6.283+a()*.3,rx:-.15+a()*.25,top:p,swayTip:.22});if(!r.noFruit)for(let S=0;S<4;S++)h.add(gt.ball0,u+Math.cos(S*1.6)*.35,m-.3,d+Math.sin(S*1.6)*.35,.26,.28,.26,r.fruit||"#7a4a22")})}function Oo(i,t,e,n,s,r,a,o="#7a4a2a"){let l=i.r;i.put(t,e,n,l()*6,c=>{c.add(gt.trunk,0,-.6,0,.42,3.4,.42,o);let h=c.q===2?5:3;for(let f=0;f<h;f++){let u=f/h*6.28,d=f?1.25:0;c.add(c.q===2&&!f?gt.ball:gt.ball0,Math.cos(u)*d,3.5+(f?l()*.8:1.1),Math.sin(u)*d,1.55,1.35,1.55,re(r,a,l()*.3),{top:a,sway:.06})}},s)}function Xr(i,t,e,n,s,r,a){let o=i.r;for(let l=0;l<3;l++)i.add(gt.ball0,t+(o()-.5)*s*1.4,e+s*.3,n+(o()-.5)*s*1.4,s*(.6+o()*.4),s*.7,s*(.6+o()*.4),r,{top:a})}function Fo(i,t,e,n,s,r={}){let a=i.r,o=3,l=n*o,c=r.trim||"#fff6e6",h=i.q;i.box(0,-10,0,t,10.05,e,re(s,"#8a6a55",.55)),i.box(0,0,0,t,l,e,re(s,"#6b3b55",.16),{top:s}),h&&i.box(0,0,0,t+.1,.5,e+.1,re(s,"#40304a",.4));let f=r.win||"#28506e",u=r.door||"#2f7fb8",d=Math.max(1,Math.round(t/2.6)),m=(x,g,p,S,v)=>{let y=Math.cos(S),b=Math.sin(S),M=(w,T,_,E,A,U,k)=>i.add(gt.quad,x+y*w+b*_,T,p-b*w+y*_,E,A,1,U,{ry:S,...k});if(M(0,g+.65,.04,1.25,1.55,c),M(0,g+.65,.08,.95,1.3,v?"#ffd98a":f,{top:v?"#ffe9b8":"#8fd0ea",glow:v}),h===2)for(let w of[-1,1])M(w*.78,g+.65,.1,.34,1.35,u)};for(let x=0;x<n;x++)for(let g=0;g<d;g++){let p=(g-(d-1)/2)*(t/d),S=x*o+1;!x&&g===d>>1?(i.box(p,0,e/2,1.35,2.3,.14,c),i.box(p,0,e/2+.05,1.05,2.1,.12,u)):m(p,S,e/2,0,r.lit&&a()<r.lit)}if(h)for(let x of[-1,1])for(let g=0;g<n;g++)m(x*t/2,g*o+1,0,x*Math.PI/2,r.lit&&a()<r.lit);if(n>1&&h===2&&r.near&&a()<.7){i.box(0,o-.15,e/2+.5,t*.9,.16,1,c);for(let x=0;x<7;x++)i.box((x-3)*t*.14,o,e/2+.95,.08,.75,.08,c);i.box(0,o+.72,e/2+.95,t*.9,.1,.12,c)}if(r.roof!=="laje"){let x=r.roofC||"#d8572f";i.add(gt.prism,0,l,0,e+1,1.7,t+.7,re(x,"#6b1f16",.35),{ry:Math.PI/2,top:re(x,"#ffd09a",.25)})}else{i.box(0,l,0,t+.3,.18,e+.3,c);for(let g of[-1,1])i.box(0,l,g*e/2,t,.7,.15,s),i.box(g*t/2,l,0,.15,.7,e,s);let x=a();if(x<.6&&(i.cyl(t*.2,l+.2,-e*.2,.8,1.1,"#1f74d6",{top:"#4aa3ff"}),i.cyl(t*.2,l+1.3,-e*.2,.88,.18,"#1a5fb0")),x>.35&&h&&r.near){i.box(-t/2+.3,l,0,.1,2,.1,"#8a6a55"),i.box(t/2-.3,l,0,.1,2,.1,"#8a6a55"),i.box(0,l+1.9,0,t-.6,.04,.04,"#eee");let g=["#ff5c7a","#fff","#ffd23f","#3fc1ff","#7be07b"];for(let p=0;p<4;p++)i.box((p-1.5)*t*.2,l+1,0,t*.13,.9,.04,g[a()*5|0],{sway:.05})}}}function Wi(i,{post:t,post2:e,cell:n,lamp:s,deco:r}){let a=i.track.samples[0],o=a.hw+Ut+1.4;i.put(a.x,a.y,a.z,a.heading+Math.PI,l=>{for(let c of[-1,1])l.box(c*o,-3,0,1.3,15.9,1.3,t,{top:e}),l.box(c*o,0,0,1.9,1,1.9,e),l.ball(c*o,13.5,0,.95,s,{glow:1});l.box(0,8.7,0,o*2,.4,.7,e),l.box(0,12.5,0,o*2,.4,.7,e),l.box(0,8.9,-.05,8.4,4.1,.3,t);for(let c of[-1,1])l.sign(0,10.95,c*.28-.05,7.8,3.8,n,{ry:c>0?0:Math.PI});for(let c of[-1,1])for(let h=0;h<4;h++)l.box(c*(4.6+(h+.5)*(o-4.6)/4),9.1,0,.3,3.4,.3,h&1?t:e,{rz:c*.5});r&&r(l,o)})}function Mi(i,t,e,n,s,r,a="#c98a4b"){let o=i.track.at(t),l=i.track.at(t,e*(o.hw+Ut+3)),c=Math.atan2(-l.rx*e,-l.rz*e);i.occ.push([l.x,l.z,n/2+2]),i.put(l.x,l.y,l.z,c,f=>{for(let u=0;u<3;u++)f.box(0,-4,-u*1.5,n,4.7+u*.9,1.5,re(a,"#40203a",u*.12),{top:a})});let h=Math.round(n/1.05*i.den);for(let f=0;f<3;f++)for(let u=0;u<h;u++){let d=((u+.5)/h-.5)*n+(i.r()-.5)*.3,m=-f*1.5;i.fan(l.x+Math.cos(c)*d+Math.sin(c)*m,l.y+.7+f*.9,l.z-Math.sin(c)*d+Math.cos(c)*m,c,s,r)}}var Xi=(i,t,e,n,s,r,a,o=0)=>{for(let l=0;l<t;l++){let c=(l+o)/t*6.283,h=n+(s-n)*i.r(),f=e*(.92+i.r()*.16),u=e*3.6/t;i.add(gt.ball,Math.cos(c)*f,-10,Math.sin(c)*f,u*(1+i.r()*.7),h,u*(1+i.r()*.7),r,{top:a,ry:i.r()*6})}},zo=(i,t,e,n,s,r,a)=>{for(let o=0;o<5;o++)i.add(gt.ball,t+(o-2)*s*.62,e+o%2*s*.18,n+(i.r()-.5)*s*.5,s*(.75-Math.abs(o-2)*.16),s*(.46-Math.abs(o-2)*.08),s*.5,r,{top:a,glow:1,ry:Math.atan2(-t,-n)*0})};var Zn=["#ff5c7a","#ffd23f","#2fb8ff","#3fd07a","#ff8a2f","#b57bff","#fff6e6"],rh=["#ff7f6b","#ffc24a","#4fc3e8","#7fd98a","#ff9ec4","#f7e3b8","#b99cff","#ff9a4a","#5ad1c0","#f26d8d"];function ld(i,t){let e=new Yn(i,t,11),n=e.r,s=new B(.45,.62,-.55).normalize();e.makeAtlas({largada:ye("LADEIRA|DA ORLA","#ff4f6d","#fff","#ffd23f"),seta:Gi("#ffd23f","#e0304f"),coco:ye("COCO GELADO|DO SEU TI\xC3O","#1fa35b","#fff","#c8ff8a"),acai:ye("A\xC7A\xCD AT\xD4MICO","#6a1fa0","#ffe14a","#ff7fd0"),pastel:ye("PASTEL|DE VENTO","#ffcf33","#c22a1a","#c22a1a"),mate:ye("MATE & BISCOITO","#ff7a2f","#fff","#ffe9b8"),freio:ye("FREIO?|QUE FREIO?","#1b4fa8","#fff","#8fd0ff"),rolima:ye("OFICINA DO|ROLIM\xC3 TORTO","#23303f","#ffd23f","#ff4f6d"),pousada:ye("POUSADA|VISTA PRO MURO","#0c9aa8","#fff","#fff"),chinelo:ye("CHINELARIA|P\xC9 DIREITO","#ff4f9a","#fff","#ffe14a")});let r=$n((b,M,w,T)=>{b.fillStyle="#5f6673",b.fillRect(0,0,M,w);for(let _=0;_<5200;_++){let E=78+T()*46|0;b.fillStyle=`rgba(${E},${E+6},${E+18},.5)`,b.fillRect(T()*M,T()*w,2+T()*3,2+T()*3)}b.fillStyle="rgba(40,44,58,.16)";for(let _ of[.24,.42,.58,.76])b.fillRect(M*_-22,0,44,w);b.fillStyle="#ffe07a";for(let _ of[0,.5])b.fillRect(M/2-6,w*_,12,w*.27);b.fillStyle="#fff",b.fillRect(12,0,9,w),b.fillRect(M-21,0,9,w)}),a=i.samples,o=Ot("#f8dfa0"),l=(b,M)=>a[b].z<14&&M<0&&a[b].y<5,c=["#fff3d6","#19a9b8","#ffc93f"];e.road({tex:r,texLen:14,curb:["#ff4560","#ffffff"],shoulder:"#e9d3ad",shoulder2:"#cfae82",skirt:"#c79a6e",shoulderPat:(b,M)=>{if(a[b].y>5.5)return null;let w=[0,1,2,3,2,1][b%6];return[0,1,2,3,4,5].map(T=>c[Math.floor((T+w)%6/2)])}}),e.wallStrip(.95,.5,(b,M)=>l(b,M)?(b>>1)%4===3?null:["#eef6f8","#ffffff"]:[re(rh[(b/9|0)%10],"#7a4a5a",.25),rh[(b/9|0)%10]]);let h=(b,M,w)=>{let T=Ve(-14,40,M),_=26*Ve(20,170,M)+Vi(b*.018+5,M*.018)*26*Ve(40,150,M)+22*Ve(170,280,Math.abs(b))*T,E=2.6-5.6*Ve(-14,-52,M)-6*Ve(-60,-120,M);return M<-10?E:2.2+_},f=Ot("#4fae4a"),u=Ot("#a5d957"),d=Ot("#c99a62");e.terrain(h,(b,M,w,T,_,E)=>M<-9?re("#ffe9b4","#e8c07c",E*.35+Ve(-40,-52,M)*.6):re(re(f,u,_),d,Math.max(Ve(.72,.8,_)*.5,T<24?.25:0)+E*.08),{size:560,cell:8.5,cz:50}),e.water(0,-330,1500,580,-.15,{deep:"#0a6fc2",shallow:"#38d6d2",foam:"#ffffff",shore:-44,amp:.35}),e.sky([[-1,"#bfeaf5"],[-.02,"#d8f4f4"],[.08,"#9fe0f7"],[.35,"#3fb2f2"],[1,"#1673d6"]],{sun:s,sunColor:"#fff3c4",sunSize:55,halo:.7}),e.far(b=>{Xi(b,13,420,60,150,"#5fae9a","#8fd0b8");for(let[M,w,T,_]of[[-250,-330,46,88],[-190,-370,34,52],[260,-400,60,70],[330,-330,36,118]])b.add(gt.ball,M,-8,w,T,_,T*.9,"#3f9a78",{top:"#9adf9a"});for(let M=0;M<11;M++){let w=n()*6.283,T=520+n()*100;zo(b,Math.cos(w)*T,110+n()*130,Math.sin(w)*T,50+n()*45,"#cfeaf7","#ffffff")}for(let[M,w,T]of[[-120,-190,"#ff4f6d"],[70,-230,"#ffd23f"],[190,-170,"#fff"],[-20,-290,"#3fd07a"]])b.box(M,-.6,w,9,1.8,3,"#fff",{top:T}),b.add(gt.prism,M+.4,1.4,w,7,12,.15,T,{top:"#fff"}),b.box(M,0,w,.2,14,.2,"#8a5a35")}),e.pads("#0f2f7a","#39e8ff","#ffd23f","#ff4560"),e.startLine(),e.arrows("seta","#fff6e6"),Wi(e,{post:"#19a9b8",post2:"#fff3d6",cell:"largada",lamp:"#ffe14a",deco:(b,M)=>{for(let w=0;w<16;w++)b.add(gt.tri,(w-7.5)*M/8,7.7,.4,1.2,1,1,Zn[w%6],{swayTip:0,sway:.08})}}),Mi(e,.028,1,26,Zn,In),Mi(e,.965,1,26,Zn,In);let m=(b,M,w,T,_)=>e.along(b,M,(E,A,U,k,D,F)=>{if(n()>w*(.35+.65*e.den))return;let G=6+n()*2.6,Y=5.5+n()*2,J=1+(n()*2.6|0);if(D<14||!e.claim(k,D,4.6))return;let Q=M<12?E.y-.1:M>20?e.ground(k,D):Math.max(e.ground(k,D),E.y-4);Math.abs(e.ground(k,D)-e.ground(k+5,D))+Math.abs(e.ground(k,D)-e.ground(k,D-5))>7||e.put(k,Q,D,F+(n()-.5)*.14,N=>{if(Fo(N,G,Y,J,rh[n()*10|0],{roof:n()<.5?"laje":"telha",roofC:n()<.7?"#dd6034":"#c24a3a",door:Zn[n()*6|0],trim:"#fff8ea",near:M<20}),M<12&&J>1&&n()<.4){let H=["pastel","acai","rolima","pousada","chinelo","mate"][n()*6|0];N.sign(0,3.1,Y/2+.2,4.6,2,H),N.add(gt.box,0,1.95,Y/2+.9,G*.8,.12,1.7,Zn[n()*6|0],{rx:.3})}})},T,_);m(9.6,Ut+5.2,.92,.1,.8),m(10.5,Ut+14.5,.85,.1,.82),m(12,Ut+25,.8,.1,.82),m(13,Ut+37,.7,0,1),m(14,Ut+50,.6,0,1),e.along(15,Ut+3.2,(b,M,w,T,_)=>{b.y<5.5&&_<20&&e.claim(T,_,1)&&sh(e,T,Math.min(b.y,e.ground(T,_)+.3),_,7.5+n()*2.5)},0,1);let x=(b,M,w)=>{let T=i.at(b),_=i.at(b,-(T.hw+Ut+7));e.claim(_.x,_.z,1)&&e.put(_.x,T.y-.6,_.z,Math.atan2(_.rx,_.rz),E=>{E.box(0,-4,0,6.4,4.2,5,"#b98a5a"),E.box(0,.2,-.6,5,1.2,3,w,{top:"#fff"});for(let A of[-1,1])for(let U of[-1,1])E.box(A*2.6,.2,U*1.8,.18,3.1,.18,"#8a5a35");for(let A=0;A<8;A++)E.box((A-3.5)*.85,3.2,0,.85,.22,5.6,A&1?"#fff":w);E.sign(0,4.5,2.6,5.4,2.1,M),E.box(0,3.5,2.5,5.7,2,.12,"#fff");for(let A=0;A<4;A++)E.ball(-1.6+A,1.7,-.2,.36,"#3aa648")})};x(.055,"coco","#1fa35b"),x(.09,"acai","#8a3fd0"),x(.925,"mate","#ff7a2f"),x(.985,"pastel","#ffcf33");for(let b=0;b<120*e.den;b++){let M=-190+n()*400,w=-25-n()*17;if(!e.claim(M,w,2))continue;let T=Zn[n()*6|0],_=e.ground(M,w);e.put(M,_,w,n()*6,E=>{E.box(0,-.3,0,.1,2.9,.1,"#fff"),E.add(gt.cone,0,2.1,0,1.8,.8,1.8,T,{top:"#fff"}),t&&(E.box(1.2,.15,.4,.8,.12,1.9,Zn[n()*6|0]),E.fan(0,0,0,0,Zn,In))})}for(let[b,M,w]of[[.17,-1,"freio"],[.45,1,"rolima"],[.58,-1,"pousada"],[.76,1,"chinelo"]]){let T=i.at(b),_=i.at(b,M*(T.hw+Ut+6));e.put(_.x,_.y,_.z,T.heading+Math.PI-M*-.5,E=>{for(let A of[-1,1])E.box(A*2.6,-4,-.15,.3,7.4,.3,"#8a5a35");E.box(0,3,-.12,7.4,3.7,.14,"#fff"),E.sign(0,4.85,0,7,3.4,w)})}for(let b=0;b<260*e.den;b++){let M=-230+n()*470,w=22+n()*250;e.claim(M,w,2.4)&&(n()<.75?Oo(e,M,e.ground(M,w),w,1+n()*.7,"#1f8a45",n()<.16?"#ff7fc0":"#8fdc55"):sh(e,M,e.ground(M,w),w,7))}e.along(6,Ut+2,(b,M,w,T,_)=>{b.y>5&&n()<.55&&e.free(T,_,-1.5)&&Xr(e,T,b.y-.1,_,.75,"#1f8a45",n()<.5?"#ff6fae":"#a5e05a")});for(let b of[.2,.24,.385,.52,.66,.71]){let M=i.at(b),w=M.hw+Ut+1.2,T=i.at(b,-w),_=i.at(b,w);e.at(M.x,M.z);for(let A of[T,_])e.box(A.x,A.y-2,A.z,.3,13,.3,"#fff3d6");let E=18;for(let A=0;A<E;A++){let U=(A+.5)/E,k=M.y+10.9-1.7*4*U*(1-U),D=T.x+(_.x-T.x)*U,F=T.z+(_.z-T.z)*U;e.add(gt.tri,D,k-1.05,F,1.1,1.05,1,Zn[A%6],{ry:M.heading,sway:.12})}for(let A=0;A<8;A++){let U=k=>[T.x+(_.x-T.x)*k,M.y+10.9-6.8*k*(1-k),T.z+(_.z-T.z)*k];e.tube(...U(A/8),...U((A+1)/8),.04,"#5a4a55")}}e.build();let g=e.loose(b=>{b.add(gt.cone4,0,0,0,2.2,1.5,.12,"#fff"),b.add(gt.cone4,0,0,0,2.2,1.9,.12,"#ffffff",{rx:Math.PI});for(let M=0;M<6;M++)b.box(Math.sin(M)*.2,-2.4-M*.55,0,.35,.3,.05,M&1?"#fff":"#ffb0b0")}),p=Array.from({length:[6,12,18][t]},()=>[-160+n()*320,34+n()*26,10+n()*150,n()*6]),S=e.inst(g,new An({vertexColors:!0,side:xe}),p.length,(b,M,w)=>{let T=p[b];w.position.set(T[0]+Math.sin(M*.5+T[3])*8,T[1]+Math.sin(M*.9+T[3]*2)*3,T[2]+Math.cos(M*.4+T[3])*6),w.rotation.set(.35,T[3]+Math.sin(M)*.3,Math.sin(M*1.4+T[3])*.5),w.scale.setScalar(1.25)});p.forEach((b,M)=>S.setColorAt(M,Ot(Zn[M%6])));let v=e.loose(b=>{for(let M of[-1,1])b.add(gt.tri,M*.8,0,0,.8,1.7,1,"#fff",{rz:-M*1.5,rx:0,ry:0});b.add(gt.ball0,0,0,0,.25,.2,.6,"#fff")}),y=Array.from({length:[4,8,12][t]},()=>[n()*300-150,16+n()*12,-40-n()*60,n()*6]);return e.inst(v,new An({vertexColors:!0,side:xe}),y.length,(b,M,w)=>{let T=y[b],_=M*.35+T[3];w.position.set(T[0]+Math.cos(_)*26,T[1]+Math.sin(M+b)*1.4,T[2]+Math.sin(_)*18),w.rotation.set(0,-_,.4),w.scale.set(1,1+Math.sin(M*7+b)*.6,1)}),e.world({fog:new qn("#c4ecf4",160,620),background:Ot("#9fe0f7").clone(),envLight:{sky:"#cfeeff",ground:"#d9b98a",hemi:1.55,sun:"#fff0cf",sunI:2.3},sunDir:s,minimapColor:"#19b5e6"})}var qr=["#ff3f5e","#ffd23f","#27c2d8","#7ad14a","#ff7fc6","#ffffff","#8a5bff"],Yr=["#e8344e","#2f6fd8","#ffcf3a","#2fa85a","#ff7a2f"];function cd(i,t){let e=new Yn(i,t,23),n=(e.den*=.88,e.r),s=new B(-.78,.17,.42).normalize(),r=i.samples;e.makeAtlas({largada:ye("ARRAI\xC1|DO BAL\xC3O","#a3213f","#ffe27a","#ffd23f"),seta:Gi("#ffe27a","#a3213f"),milho:ye("MILHO|SEM DENTISTA","#2f8f3f","#ffe14a","#fff"),pesca:ye("PESCARIA|DE CHINELO","#1f6fc2","#fff","#ffd23f"),quentao:ye("QUENT\xC3O|MORNINHO","#c23a1f","#ffe9b8","#ffd23f"),correio:ye("CORREIO|DESELEGANTE","#e84a8a","#fff","#fff"),canjica:ye("CANJICA|DA MADRINHA","#7a3fb8","#fff3c8","#ffd23f"),argola:ye("ARGOLA|TORTA","#f0902a","#5a1a1a","#5a1a1a"),chuva:ye("OLHA A CHUVA!|\xC9 MENTIRA","#224a7a","#ffe27a","#ff7a2f"),cobra:ye("CURVA DA|COBRA ESTICADA","#7a4a22","#ffe9b8","#ffd23f")});let a=$n((A,U,k,D)=>{A.fillStyle="#e6bd8a",A.fillRect(0,0,U,k);for(let F=0;F<2600;F++){let G=4+D()*16;A.fillStyle=D()<.5?"rgba(232,170,112,.22)":"rgba(178,112,70,.16)";let Y=D()*k;A.beginPath(),A.ellipse(D()*U,Y,G,G*.5,0,0,7),A.fill()}for(let F of[.2,.38,.62,.8]){A.fillStyle="rgba(150,88,58,.22)",A.fillRect(U*F-17,0,34,k),A.fillStyle="rgba(255,214,160,.22)",A.fillRect(U*F+18,0,7,k);for(let G=0;G<k;G+=32)A.fillStyle="rgba(120,66,48,.14)",A.fillRect(U*F-15,G,30,12)}for(let F=0;F<90;F++)A.fillStyle=D()<.5?"#fbe0b8":"#b87a50",A.beginPath(),A.arc(D()*U,D()*k,2+D()*3,0,7),A.fill()}),o=[.045,.19,.39,.5,.565,.72,.93].map((A,U)=>{let k=U&1?1:-1,D=i.at(A);return{s:A,sd:k,p:i.at(A,k*(D.hw+Ut+5.5))}}),l=Ot("#ffb45a"),c=Ot("#ffe6d2");e.road({tex:a,texLen:16,color:(A,U,k)=>{let D=k.x+k.rx*U,F=k.z+k.rz*U,G=0;for(let Y of o)G+=Math.exp(-((Y.p.x-D)**2+(Y.p.z-F)**2)/170);return c.clone().lerp(l,Math.min(.7,G)).multiplyScalar(1+G*.9)},curb:["#e8344e","#ffe9c0"],line:"#ffe9c0",shoulder:"#9aa63c",shoulder2:"#b98a4a",skirt:"#8a5a3a"}),e.along(4,Ut+.7,(A,U,k)=>{let D=i.at(A.s+4/i.length),F=i.at(A.s,U*(A.hw+Ut+.7)),G=i.at(A.s+4/i.length,U*(D.hw+Ut+.7));e.at(F.x,F.z),e.box(F.x,F.y-.8,F.z,.34,2.1,.34,"#8a5530",{top:"#d99a5c",ry:A.heading}),e.add(gt.cone4,F.x,F.y+1.3,F.z,.42,.3,.42,qr[k%5],{ry:A.heading});for(let Y of[.35,.9])e.tube(F.x,F.y+Y,F.z,G.x,G.y+Y,G.z,.1,"#c98a50")});let h=(A,U,k)=>4+Vi(A*.012+3,U*.012+9)*17+26*Ve(190,300,Math.hypot(A+90,U));e.terrain(h,(A,U,k,D,F,G)=>{let Y=Vi(Math.floor((A+U*.3)/46)*7.3,Math.floor((U-A*.2)/46)*5.1+.5),J=Y<.3?"#86b03a":Y<.5?"#f0c24a":Y<.68?"#b7c44a":Y<.84?"#e39a4a":"#5f9a3e";return re(re(J,"#ffe08a",F*.3),"#c9a24a",D<22?.6:G*.16)},{size:600,cell:9,cx:-95}),e.sky([[-1,"#ff9a5a"],[-.02,"#ffb066"],[.06,"#ff8f5e"],[.2,"#f0628a"],[.45,"#8a4bb0"],[1,"#33276e"]],{sun:s,sunColor:"#fff0a8",sunSize:95,halo:1.1,stars:[100,260,420][t]}),e.far(A=>{Xi(A,15,500,60,120,"#7a3f7e","#c25a80",.3),Xi(A,13,400,34,72,"#6a4a5a","#b07a4a");for(let U=0;U<9;U++){let k=n()*6.283,D=560;zo(A,Math.cos(k)*D,95+n()*120,Math.sin(k)*D,50+n()*40,"#b0578e","#ffbd84")}}),e.pads("#5a1a6a","#ffe14a","#ffe27a","#e8344e"),e.startLine("#fff3d0","#7a1f3a"),e.arrows("seta","#8a5530"),Wi(e,{post:"#c22f4a",post2:"#ffd98a",cell:"largada",lamp:"#ffd23f",deco:(A,U)=>{for(let k=0;k<18;k++)f(A,(k-8.5)*U/9,8.6,.5,0,qr[k%7],1.2)}}),Mi(e,.03,-1,24,qr,In,"#a86a3a"),Mi(e,.965,1,24,qr,In,"#a86a3a");function f(A,U,k,D,F,G,Y=1.12){A.add(gt.quad,U,k-Y*.36,D,Y*.86,Y*.72,1,G,{ry:F,sway:.13});for(let J of[-1,1])A.add(gt.tri,U+Math.cos(F)*J*Y*.215,k-Y*1.12,D-Math.sin(F)*J*Y*.215,Y*.43,Y*.42,1,G,{ry:F,sway:.13})}let u=0;for(let A=.015;A<1;A+=t?.031:.05){if(i.ramps.some(N=>Math.abs(N.s-A)<.006))continue;let U=i.at(A),k=U.hw+Ut+1.4,D=u++&1?.006:-.006,F=i.at(A-D,-k),G=i.at(A+D,k);e.at(U.x,U.z);let Y=Math.atan2(-(G.z-F.z),G.x-F.x);for(let N of[F,G])e.box(N.x,N.y-2,N.z,.36,13.4,.36,"#8a5530",{top:"#ffd98a"}),e.ball(N.x,N.y+11.6,N.z,.34,"#ffe08a",{glow:1});let J=N=>[F.x+(G.x-F.x)*N,F.y+(G.y-F.y)*N+11.2-5.6*N*(1-N),F.z+(G.z-F.z)*N],Q=24;for(let N=0;N<6;N++)e.tube(...J(N/6),...J((N+1)/6),.04,"#6a4030");for(let N=0;N<Q;N++){let H=J((N+.5)/Q);u%3===0?e.add(gt.ball0,H[0],H[1]-.25,H[2],.2,.27,.2,["#ffe9a0","#ff9a5a","#fff"][N%3],{glow:1,sway:.25}):f(e,H[0],H[1],H[2],Y,qr[(N+u)%7])}}for(let A of o){let{p:U}=A;e.claim(U.x,U.z,-.8)&&e.put(U.x,U.y-.15,U.z,n()*6,k=>{k.add(gt.disc,0,.08,0,2.5,1,2.5,"#5a3428");for(let D=0;D<5;D++)for(let F of[-1,1])k.box(D&1?F*.85:0,D*.34,D&1?0:F*.85,D&1?.34:2.4,.34,D&1?2.4:.34,"#7a4526",{top:"#c27a3e"});for(let D=0;D<9;D++)k.add(gt.rock,Math.cos(D*.7)*2.2,.1,Math.sin(D*.7)*2.2,.36,.3,.36,"#8a7a80")})}let d=(A,U,k,D,F=5.6)=>{let G=i.at(A),Y=i.at(A,U*(G.hw+Ut+F));e.claim(Y.x,Y.z,1.5)&&e.put(Y.x,G.y-.15,Y.z,Math.atan2(-Y.rx*U,-Y.rz*U),J=>{J.box(0,-4,0,6.6,4.1,5,"#8a5a3a"),J.box(0,.1,1.7,5.8,1.15,.7,D,{top:re(D,"#fff",.3)}),J.box(0,1.25,1.75,6.2,.14,1.1,"#e9b77a"),J.box(0,.1,-1.8,5.8,3.2,.15,re(D,"#3a1a2a",.5),{top:"#ffcf7a"});for(let Q of[-1,1])for(let N of[-1,1])J.box(Q*2.8,0,N*1.8,.22,3.5,.22,"#c98a50");for(let Q=0;Q<8;Q++){let N=(Q-3.5)*.85,H=Q&1?"#fff3dc":D;J.add(gt.box,N,3.3,1.35,.85,.1,3.2,H,{rx:.35}),J.add(gt.box,N,3.3,-1.45,.85,.1,3.2,H,{rx:-.35}),J.add(gt.tri,N,2.35,2.9,.85,.5,1,H)}J.box(0,4,.1,5.2,2.2,.14,"#ffe27a"),J.sign(0,5.1,.2,5,2,k),J.ball(0,2.9,0,.28,"#fff0b0",{glow:1});for(let Q=0;Q<5;Q++)J.add(gt.ball0,(Q-2)*1.05,1.55,1.7,.3,.24,.3,Yr[Q]);if(J.fan(0,.1,.3,0,Yr,In),t)for(let Q of[-1.6,1.4])J.fan(Q,0,4,Math.PI,Yr,In)})};[[.008,1,"pesca"],[.075,1,"milho"],[.36,1,"correio"],[.44,-1,"argola"],[.7,-1,"canjica"],[.875,-1,"quentao"],[.905,1,"milho"],[.95,-1,"correio"],[.985,-1,"canjica"],[.54,1,"pesca"],[.6,-1,"quentao"]].forEach(([A,U,k],D)=>d(A,U,k,Yr[D%5]));for(let[A,U,k]of[[.145,-1,"cobra"],[.31,1,"chuva"],[.655,1,"cobra"],[.8,-1,"chuva"]]){let D=i.at(A),F=i.at(A,U*(D.hw+Ut+5));e.occ.push([F.x,F.z,4]),e.put(F.x,F.y,F.z,D.heading+Math.PI+U*.4,G=>{for(let Y of[-1,1])G.box(Y*2.6,-4,-.15,.3,7.2,.3,"#8a5530");G.box(0,2.8,-.12,7.4,3.8,.14,"#ffe27a"),G.sign(0,4.7,0,7,3.4,k)})}e.along(56,Ut+24,(A,U,k,D,F,G)=>{if(!e.claim(D,F,8))return;let Y=e.ground(D,F)-.2;k%2?e.put(D,Y,F,G,J=>Fo(J,10,7,1,["#fff3dc","#8fd0e8","#ffb0a0"][k%3],{door:Yr[k%5],lit:.7,near:1})):e.put(D,Y,F,G,J=>{J.box(0,-4,0,10,9,13,"#a32f3a",{top:"#d9483f"}),J.add(gt.prism,0,5,0,11.4,4.4,14,"#6a2a3a",{top:"#a8505a"}),J.add(gt.quad,0,2,6.55,4.4,4,1,"#fff3dc"),J.add(gt.quad,0,2,6.6,3.9,3.6,1,"#7a2430");for(let Q of[-1,1])J.box(0,1.9,6.62,.25,4.9,.06,"#fff3dc",{rz:0,ry:0});J.add(gt.quad,0,6.5,6.56,1.5,1.4,1,"#ffdf8a",{glow:1})})});let m=(A,U,k,D)=>{let F=Math.round((U-A)*i.length/1.55*e.den);for(let G=0;G<D;G++)for(let Y=0;Y<F;Y++){let J=A+(U-A)*(Y+n()*.5)/F,Q=i.at(J),N=i.at(J,k*(Q.hw+Ut+2.6+G*1.9+n()*.5));if(!e.free(N.x,N.z,G<1?-.8:.6))continue;let H=Math.min(N.y,e.ground(N.x,N.z)+.3),L=3+n()*.8,I=n()*6;e.at(N.x,N.z),e.add(gt.quad,N.x,H+L/2,N.z,.16,L,1,"#4f7a2a",{ry:I,top:"#a8c64a",sway:.05});for(let P=0;P<(t?3:2);P++)e.add(gt.tri,N.x,H+.7+P*.8,N.z,2,.95,1,"#3f7a2f",{ry:I+P*1.3,top:"#b4cf4a",sway:.1});n()<.5&&e.add(gt.ball0,N.x+.2,H+L*.55,N.z,.16,.4,.16,"#ffd23f"),e.add(gt.tri,N.x,H+L-.1,N.z,.5,.7,1,"#e8c060",{ry:I,sway:.1})}};m(.1,.19,1,4),m(.2,.3,-1,4),m(.4,.49,1,3),m(.62,.69,-1,3),m(.75,.86,1,3);let x=(A,U,k,D)=>{let F=Math.round((U-A)*i.length/1.8*e.den);for(let G=0;G<D;G++)for(let Y=0;Y<F;Y++){let J=A+(U-A)*(Y+n()*.6)/F,Q=i.at(J),N=i.at(J,k*(Q.hw+Ut+2.4+G*1.8+n()*.6));if(!e.free(N.x,N.z,G<1?-.8:.5))continue;let H=Math.min(N.y,e.ground(N.x,N.z)+.3),L=1.7+n()*.8,I=Math.atan2(-N.rx*k,-N.rz*k)+(n()-.5);e.put(N.x,H,N.z,I,P=>{P.add(gt.quad,0,L/2,0,.14,L,1,"#3f8a2f"),P.add(gt.tri,0,L*.35,0,1.2,.5,1,"#5fae3a",{sway:.05});for(let V of[0,.785])P.add(gt.quad,0,L,.05+V*.02,1.05,1.05,1,V?"#ffb31f":"#ffd62f",{rz:V,rx:-.2,sway:.05});P.add(gt.quad,0,L,.1,.5,.5,1,"#6a3318",{rz:.4,rx:-.2,sway:.05})})}};x(.1,.17,-1,4),x(.31,.355,1,3),x(.375,.43,-1,3),x(.5,.535,-1,3),x(.7,.74,1,3),x(.76,.87,-1,4),x(.2,.27,1,3);for(let A=0;A<330*e.den;A++){let U=-340+n()*470,k=-260+n()*480;if(!e.claim(U,k,2.6))continue;let D=e.ground(U,k),F=n();F<.7?Oo(e,U,D,k,1+n()*.8,"#4a6a2a",n()<.3?"#ff9a4a":"#c2c04a","#6a4030"):F<.85?e.put(U,D,k,n()*6,G=>{G.add(gt.cyl,0,1.1,0,1.15,1.8,1.15,"#d9a23a",{rx:Math.PI/2,top:"#ffe08a"})}):Xr(e,U,D,k,1.2,"#5a7a2a","#d8c04a")}e.along(5,Ut+1.9,(A,U,k,D,F)=>{n()<.4&&e.free(D,F,-1.6)&&Xr(e,D,A.y-.2,F,.6,"#5f7f2c",n()<.4?"#ffb03a":"#b8cc4a")}),e.build();let g=e.loose(A=>A.add(gt.cone,0,0,0,.75,2.6,.75,"#ff5a1f",{top:"#fff2a0",glow:1})),p=()=>new Ue({vertexColors:!0});e.inst(g,p(),o.length*5,(A,U,k)=>{let D=o[A/5|0],F=A%5,G=Math.sin(U*(7+F)+A*2);k.position.set(D.p.x+Math.cos(F*1.57)*(F?.5:0),D.p.y+.9,D.p.z+Math.sin(F*1.57)*(F?.5:0)),k.rotation.set(G*.12,U*2+A,G*.1),k.scale.set(F?1.1:1.6,(F?1.05:1.7)+G*.3,F?1.1:1.6)});let S=[40,90,150][t],v=e.own(new $t),y=[],b=[];for(let A=0;A<S;A++){let U=o[A%o.length];y.push(U.p.x,U.p.y+1.5,U.p.z),b.push(n(),n(),n())}v.setAttribute("position",new At(y,3)),v.setAttribute("sd",new At(b,3));let M=new gi(v,e.own(new _e({transparent:!0,depthWrite:!1,blending:zn,uniforms:{uT:e.time},vertexShader:"attribute vec3 sd; uniform float uT; varying float a; void main(){ float l=fract(uT*(.22+sd.x*.2)+sd.y); vec3 p=position+vec3(sin(uT*2.+sd.z*20.)*l*2.+(sd.x-.5)*2.,l*9.,cos(uT*1.7+sd.y*20.)*l*2.+(sd.z-.5)*2.); a=1.-l; vec4 m=modelViewMatrix*vec4(p,1.); gl_Position=projectionMatrix*m; gl_PointSize=clamp(110./-m.z,1.,7.); }",fragmentShader:"varying float a; void main(){ gl_FragColor=vec4(1.,.7,.25,a); }"})));M.frustumCulled=!1,e.group.add(M);let w=e.loose(A=>{let U={glow:1};A.add(gt.cone4,0,0,0,3.4,2.6,3.4,"#ffd07a",{...U,rx:Math.PI,top:"#ff8a3a"}),A.add(gt.cone4,0,0,0,3.4,2.3,3.4,"#fff",{...U,top:"#ffc0a0"});for(let k of[0,1.571])A.box(0,-.12,0,2.5,.26,2.5,"#ffe9b0",{...U,ry:k});A.box(0,-2.75,0,.6,.3,.6,"#fff6c0",U);for(let k=0;k<3;k++)A.box((k-1)*.3,-3.9,0,.1,1,.1,"#ffe08a",U)}),T=[16,32,50][t],_=Array.from({length:T},(A,U)=>U<T*.4?(()=>{let k=i.at(n());return[k.x,k.y+19+n()*14,k.z,n()*6,1.5+n()*.8]})():[-330+n()*480,45+n()*90,-270+n()*500,n()*6,1.2+n()*1.6]),E=e.inst(w,p(),T,(A,U,k)=>{let D=_[A];k.position.set(D[0]+Math.sin(U*.22+D[3])*6,D[1]+Math.sin(U*.5+D[3])*2,D[2]+Math.cos(U*.18+D[3])*6),k.rotation.set(0,U*.25+D[3],Math.sin(U*.8+D[3])*.08),k.scale.setScalar(D[4])},2);return _.forEach((A,U)=>E.setColorAt(U,Ot(["#ff6a4a","#ffc23a","#5ad8e8","#a0e85a","#ff7fc6","#ffffff"][U%6]))),e.world({fog:new qn("#f59a78",150,640),background:Ot("#f0826a").clone(),envLight:{sky:"#ffd2d6",ground:"#d08a68",hemi:2,sun:"#ffc27a",sunI:2.5},sunDir:s,minimapColor:"#ff7a2f"})}var ps=["#2affd0","#ff5ad2","#7a7bff","#c8ff4a","#ff9a3a","#3fc8ff"];function hd(i,t){let e=new Yn(i,t,37,10),n=(e.den*=.74,e.r),s=new B(-.55,.5,-.62).normalize(),r=-1.35;e.makeAtlas({largada:ye("MATA|ACESA","#0b3a3a","#7dffd8","#2affd0"),seta:Gi("#08302f","#c8ff4a"),saci:ye("CUIDADO:|SACI NA PISTA","#5a3a22","#ffe9b8","#c8ff4a"),sapo:ye("SIL\xCANCIO:|SAPO ENSAIANDO","#1f4a2f","#c8ff4a","#c8ff4a"),onca:ye("ON\xC7A DORMINDO|BUZINE BAIXO","#6a2a1a","#ffd98a","#ff9a3a"),trilha:ye("TRILHA LEVE|(MENTIRA)","#2a2a5a","#d8d8ff","#7a7bff")});let a=[],o=[];e.along(17,Ut+4.3,(y,b,M,w,T)=>{if((M+(b>0))%2&&t<2)return;let _=ps[((M>>1)+(b>0?2:0))%6];a.push([w,y.y,T,_,1.2+n()*1.1]),o.push({x:w,z:T,c:Ot(_),r:10,i:1.5})});let l=$n((y,b,M,w)=>{y.fillStyle="#6f6388",y.fillRect(0,0,b,M);let T=8,_=M/T;for(let E=0;E<T;E++){let A=-(E%2)*40;for(;A<b;){let U=62+w()*60,k=w();y.fillStyle=`rgb(${108+k*44|0},${104+k*42|0},${140+k*40|0})`,od(y,A+3,E*_+3,U-6,_-6,12),y.fill(),y.fillStyle="rgba(255,255,255,.12)",y.fillRect(A+12,E*_+7,U-24,5),y.fillStyle="rgba(20,10,50,.22)",y.fillRect(A+10,(E+1)*_-12,U-20,6),k>.72&&(y.fillStyle="rgba(70,200,150,.4)",y.beginPath(),y.ellipse(A+U*.5,E*_+_*.5,20,12,w()*3,0,7),y.fill()),A+=U}}}),c=Ot("#747ac8");e.road({tex:l,texLen:15,color:(y,b,M)=>{let w=e.lightAt(o,M.x+M.rx*b,M.z+M.rz*b,new It(0,0,0));return w.multiplyScalar(1.5),w.r+=c.r,w.g+=c.g,w.b+=c.b,w},curb:["#1fd6b0","#2b2f6a"],line:"#7dffd8",shoulder:"#2a6a55",shoulder2:"#1f4a4f",skirt:"#2a2546"}),e.led(.14,y=>y%10<5?"#2affd0":"#1a7f8a",0,.1),e.wallStrip(.7,.6,(y,b)=>["#3a2a4a",y>>2&1?"#6a4a6a":"#5a3f62"]),e.along(5.5,Ut+.75,(y,b,M,w,T)=>{e.at(w,T),e.add(gt.ball0,w,y.y+.65,T,.75,.5,.75,"#2f7a5a",{top:"#5fd08a"})});let h=(y,b)=>Math.max(Ve(46,20,y)*Ve(-24,-44,b)*Ve(-230,-150,b),0),f=[78,-80],u=(y,b,M,w)=>{let T=h(y,b),_=24*Ve(170,280,Math.hypot(y-10,b+30));return(M*.55+3+Vi(y*.03,b*.03)*13)*(1-T)-5*T+_};e.terrain(u,(y,b,M,w,T,_)=>{let E=re(re("#174a4a","#2f7a52",T),"#3a2f6a",_*.35).clone();if(M<-.9&&E.lerp(Ot("#1f5a7a"),.6),w<45){let A=e.lightAt(o,y,b,new It(0,0,0));E.r+=A.r*.28,E.g+=A.g*.28,E.b+=A.b*.28}return E},{size:560,cell:8.5,cx:10,cz:-25,blend:26}),e.water(-60,-130,330,260,r,{deep:"#062a5a",shallow:"#14a0a8",foam:"#a8fff0",seg:24,amp:.08,glow:.4}),e.sky([[-1,"#123a4a"],[-.02,"#1f6a78"],[.1,"#2a4f8f"],[.35,"#25246a"],[1,"#0c0a30"]],{sun:s,sunColor:"#eafff4",sunSize:85,halo:.5,stars:[200,500,900][t]}),e.far(y=>{Xi(y,15,470,80,160,"#1c5a6e","#1f3a78"),Xi(y,17,370,44,90,"#0f3f4c","#1d5a68",.4)}),e.pads("#1a0f5a","#c8ff4a","#ff9a3a","#ff5ad2"),e.startLine("#d8fff0","#1a1a4a"),e.arrows("seta","#5a3f62",{glowBack:"#c8ff4a"});let d=(y,b,M,w,T,_={})=>e.put(y,b,M,n()*6,E=>{let A=w*(_.fat||.62),U=(n()-.5)*w*.2;E.tube(0,-.8,0,U,w,0,w*.13,"#8f9ad8",{top:"#f0f4ff"});let k=E.q&&w>1?gt.dome:gt.ball0;if(E.add(k,U,w*.92,0,A,A*.72,A,T,{glow:1,top:re(T,"#fff",.45),sway:.14}),E.add(gt.disc,U,w*.915,0,A*.98,1,A*.98,re(T,"#fff",.6),{glow:1}),E.q===2&&w>2.2)for(let D=0;D<5;D++){let F=D*1.26,G=.62;E.add(gt.ball0,U+Math.cos(F)*A*G,w*.92+A*.53,Math.sin(F)*A*G,A*.13,A*.08,A*.13,"#ffffff",{glow:1})}});for(let[y,b,M,w,T]of a)d(y,b-.1,M,T*1.75,w),t&&d(y+1.5-n()*3,b-.1,M+1.4,T*.7,w);for(let y of[.075,.165,.335,.44,.535,.665,.71,.87]){let b=i.at(y),M=b.hw+Ut+3.8,w=ps[Math.round(y*100)%6];for(let T=0;T<(t?2:1);T++){let _=null,E=t===2?10:8,A=(T-1)*1.4;for(let U=0;U<=E;U++){let k=Math.PI*U/E,D=-Math.cos(k)*(M+1+T*.9),F=Math.sin(k)*(15.5+T*1.7)-1,G=Math.sin(k*2+T*2)*2+A,Y=b.x+b.rx*D+b.tx*G,J=b.z+b.rz*D+b.tz*G;if(_&&(e.at(b.x,b.z),e.tube(..._,Y,b.y+F,J,1.05-.55*Math.sin(k)-T*.12,"#4a3560",{top:"#5f4678"}),U>2&&U<E-1&&T===0))for(let Q=0;Q<2;Q++){let N=1.2+n()*2.2,H=Y+(n()-.5)*2,L=J+(n()-.5)*2;e.box(H,b.y+F-N,L,.05,N,.05,"#2f8a6a",{sway:.1}),e.add(gt.ball0,H,b.y+F-N-.2,L,.3,.42,.3,w,{glow:1,sway:.5})}_=[Y,b.y+F,J]}}}let m=(y,b,M,w,T)=>{for(let _=0;_<(t?17:9);_++){let E=_*2.4,A=w*.82*Math.sqrt(_/17),U=T*(1-.28*A/w)*(.85+n()*.25);e.at(y,b),e.add(gt.rock,y+Math.cos(E)*A,M+U*.42,b+Math.sin(E)*A,w*.42,U*.62,w*.42,"#2f2c5a",{top:"#5a66a0",ry:E}),e.add(gt.ball0,y+Math.cos(E)*A,M+U*1,b+Math.sin(E)*A,w*.36,1.6,w*.36,"#1f6a4a",{top:"#4ad08a"})}};e.occ.push([f[0],f[1],21]),m(f[0],f[1],-5,17,36);let x=(y,b,M,w,T)=>e.put(y,b,M,n()*6,_=>{let E=17+n()*9,A="#3a2b50",U="#5a4a78";if(_.add(gt.trunk,0,-1,0,1.5,E,1.5,A,{top:U}),_.q&&!T)for(let F=0;F<5;F++){let G=F*1.26;_.tube(Math.cos(G)*3.1,-1,Math.sin(G)*3.1,Math.cos(G)*.7,4.4,Math.sin(G)*.7,.42,A,{top:U})}let k=T?3:4,D=["#2aa07a","#2a8aa0","#5a62c0"][n()*3|0];for(let F=0;F<k;F++){let G=F*6.28/k,Y=F?3.6:0;_.add(gt.ball0,Math.cos(G)*Y,E+(F?n()*2-1:2),Math.sin(G)*Y,4.6,2.9,4.6,"#14505a",{top:D,sway:.12})}if(!T)for(let F=0;F<3*_.den;F++){let G=ps[n()*6|0],Y=n()*6.28;_.add(gt.dome,Math.cos(Y)*1.15,2+n()*8,Math.sin(Y)*1.15,.75,.35,.75,G,{glow:1,top:"#fff"})}},w);e.along(11,Ut+8.5,(y,b,M,w,T)=>{n()<.8*e.den+.1&&e.claim(w,T,2.5)&&e.ground(w,T)>r-.5&&x(w,e.ground(w,T),T,.85+n()*.35)});for(let y=0;y<170*e.den;y++){let b=-250+n()*520,M=-270+n()*480;e.near(b,M)[0]>20&&e.ground(b,M)>r&&e.claim(b,M,3.6)&&x(b,e.ground(b,M),M,.9+n()*.7,!0)}let g=(y,b,M,w,T)=>{let _=t===2?5:3;e.at(y,M);for(let E=0;E<_;E++)e.add(gt.leaf,y,b,M,.7*w,1.5*w,1.9*w,"#13564a",{ry:E/_*6.28+n(),rx:-.75,top:T,swayTip:.12})};e.along(5,Ut+3.1,(y,b,M,w,T)=>{if(w+=(n()-.5)*.9,T+=(n()-.5)*.9,n()>.3+.6*e.den||!e.free(w,T,-1.4))return;let _=n();if(_<.55)g(w,y.y-.2,T,1+n()*.6,["#3fd08a","#2ab8a8","#7ad84a"][n()*3|0]);else if(_<.8)d(w,y.y-.2,T,.6+n()*.8,ps[n()*6|0],{fat:.75});else{e.at(w,T);let E=ps[n()*6|0];for(let A=0;A<3;A++){let U=w+(n()-.5)*1.3,k=T+(n()-.5)*1.3,D=1+n();e.box(U,y.y-.3,k,.07,D,.07,"#2f8a5a",{sway:.06}),e.add(gt.cone,U,y.y-.3+D,k,.34,.55,.34,re(E,"#fff",.5),{glow:1,top:E,rx:Math.PI,sway:.1})}}});for(let y=0;y<190*e.den;y++){let b=i.at(n()),M=n()<.5?-1:1,w=i.at(n(),0),T=M*(b.hw+Ut+5+n()*26),_=b.x+b.rx*T,E=b.z+b.rz*T;if(!e.free(_,E,0))continue;let A=e.ground(_,E);if(A<r){let U=1.1+n()*1.9;if(e.at(_,E),e.add(gt.cyl,_,r+.1,E,U,.12,U,"#1f8a5a",{top:"#5fe08a"}),e.add(gt.cyl6,_,r+.1,E,U*1.04,.36,U*1.04,"#e85a9a",{top:"#8ae06a"}),n()<.45)for(let k=0;k<2;k++)e.add(gt.cone,_+.2,r+.85,E,.5-k*.16,.7+k*.25,.5-k*.16,"#ffffff",{glow:1,top:"#ff7fd0",rx:Math.PI})}else n()<.5?g(_,A-.1,E,1.4+n(),"#2ab88a"):d(_,A-.1,E,1+n()*2.6,ps[n()*6|0])}for(let[y,b,M]of[[.12,1,"saci"],[.36,-1,"sapo"],[.56,1,"onca"],[.77,-1,"trilha"]]){let w=i.at(y),T=i.at(y,b*(w.hw+Ut+5));e.put(T.x,T.y,T.z,w.heading+Math.PI+b*.4,_=>{for(let E of[-1,1])_.box(E*2.4,-4,-.15,.4,7,.4,"#5a3f62");_.box(0,2.7,-.12,6.6,3.5,.14,"#8a6a4a"),_.sign(0,4.45,0,6.2,3.1,M)})}Wi(e,{post:"#5a3f62",post2:"#2f7a5a",cell:"largada",lamp:"#2affd0",deco:(y,b)=>{for(let M=0;M<15;M++){let w=(M-7)*b/7.8,T=.5+M*7%5*.22;y.box(w,8.7-T,.4,.06,T,.06,"#5fd08a"),y.ball(w,8.5-T,.4,.24,ps[M%6],{glow:1,sway:.5})}}});for(let y=0;y<34*e.den;y++){let b=(n()-.5)*.07+1,M=i.at(b),w=y&1?1:-1,T=i.at(b,w*(M.hw+Ut+1.8+n()*1.6)),_=-(1+(n()*7|0)+.3+n()*.4),E=["#4ad05a","#ff8a3a","#3fb8ff","#ffd23f"][y%4];e.put(T.x,T.y,T.z,Math.atan2(-T.rx*w,-T.rz*w),A=>{let U={sway:_};A.add(gt.ball0,0,.45,0,.62,.5,.6,re(E,"#123",.3),{...U,top:E});for(let k of[-1,1])A.add(gt.ball0,k*.3,.95,.18,.2,.2,.2,"#fff",{...U}),A.box(k*.3,.9,.36,.1,.12,.05,"#111",U),A.add(gt.ball0,k*.6,.15,.1,.28,.2,.4,E,U)})}e.build();let p=e.own(new _e({transparent:!0,depthWrite:!1,side:xe,uniforms:{uT:e.time},vertexShader:"varying vec2 v; void main(){ v=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`uniform float uT; varying vec2 v; void main(){ float n=sin(v.x*38.+sin(v.y*5.+uT*2.)*1.2)*.5+.5; float s=fract(v.y*3.+uT*1.3+sin(v.x*23.)*.5); float w=smoothstep(.55,.95,s)*.6+n*.4; vec3 c=mix(vec3(.05,.42,.72),vec3(.75,1.,.97),w); c+=vec3(.4,.6,.6)*smoothstep(.16,0.,v.y); float e=smoothstep(0.,.1,v.x)*smoothstep(1.,.9,v.x); gl_FragColor=vec4(c,e*.93);
  #include <colorspace_fragment>
  }`}));for(let[y,b,M,w,T]of[[Math.PI,11,31,-2,18.2],[Math.PI*.62,6,25,-1,18],[Math.PI*1.45,5,24,0,18]]){let _=e.own(new on(b,M,6,8)),E=_.attributes.position;for(let U=0;U<E.count;U++){let k=(E.getY(U)+M/2)/M;E.setZ(U,(1-k)*2.2-Math.max(0,k-.86)*34)}let A=new ee(_,p);A.position.set(f[0]+Math.cos(y)*T,w+M/2,f[1]+Math.sin(y)*T),A.rotation.y=Math.atan2(Math.cos(y),Math.sin(y)),A.renderOrder=1,e.group.add(A)}let S=[];for(let y=0;y<[20,50,90][t];y++){let b=Math.PI*(.6+n()*.9);S.push([f[0]+Math.cos(b)*(20+n()*4),n()*5,f[1]+Math.sin(b)*(20+n()*4)])}e.flies(S,"#5ad8ff",420);let v=[];for(let y=0;y<[120,320,620][t];y++){let b=i.at(n()),M=(n()-.5)*70;v.push([b.x+b.rx*M,b.y+1.2+n()*8,b.z+b.rz*M])}return e.flies(v,"#d8ff5a",130),e.world({fog:new qn("#1f5f74",45,400),background:Ot("#1f5f74").clone(),envLight:{sky:"#c0ccff",ground:"#5ab0a0",hemi:1.95,sun:"#bfe0ff",sunI:1.5},sunDir:s,minimapColor:"#22d39a"})}var $r=["#ff2f8e","#19e3ff","#ffd02f","#9a5bff","#3dff8a","#ff6a2f"];function fd(i,t){let e=new Yn(i,t,51,9),n=e.r,s=new B(.35,.75,.4).normalize(),r=i.samples,a=6.4,o=(N,H,L,I)=>ih(N,H,{border:L,cols:[H,L],...I});e.makeAtlas({largada:o("MARGINAL|NEON","#ff4fa0","#19e3ff"),seta:Gi("#16081f","#ffd02f"),pastel:o("PASTEL|24 HORAS","#ffd02f","#ff6a2f"),hotel:o("HOTEL|COCHILO","#ff4fa0","#9a5bff"),borracha:o("BORRACHARIA|DO FUTURO","#19e3ff","#3dff8a"),karaoke:o("KARAOK\xCA|DESAFINA","#c08aff","#ff4fa0"),lan:o("LAN HOUSE|DO CLEITON","#3dff8a","#19e3ff"),xis:o("XIS-TUDO|C\xD3SMICO","#ff6a2f","#ffd02f"),dente:o("DENTISTA|QUASE SEM DOR","#e8faff","#19e3ff"),padaria:o("PADARIA|LUA CHEIA","#ffe27a","#ff6a2f"),farma:o("FARM\xC1CIA|ABRE J\xC1 J\xC1","#3dff8a","#e8faff"),gym:o("ACADEMIA|AMANH\xC3 EU VOU","#ff2f5e","#ffd02f"),park:o("ESTACIONE|SE PUDER","#ffd02f","#19e3ff"),cafe:o("CAF\xC9|INS\xD4NIA","#ff9a4a","#ff4fa0"),chuva:o("GUARDA-CHUVA|2 MINUTOS CADA","#19e3ff","#ff4fa0"),transito:o("TR\xC2NSITO|LENTO: 97 KM","#ffb02f","#3a2a10",{bg:"#0a0805"})});let l=["pastel","hotel","borracha","karaoke","lan","xis","dente","padaria","farma","gym","park","cafe","chuva"],c=["#ffd02f","#ff4fa0","#19e3ff","#c08aff","#3dff8a","#ff6a2f","#bfefff","#ffe27a","#3dff8a","#ff2f5e","#ffd02f","#ff9a4a","#19e3ff"],h=[],f=[],u=[],d=[];e.along(26,Ut+1.5,(N,H,L,I,P)=>{if((L&1)===(H>0?1:0)){let V=["#ffb86a","#8fd8ff"][L>>2&1];u.push([N,H,I,P,V]),h.push({x:I,z:P,c:Ot(V),r:10,i:.5}),f.push({x:I-N.rx*H*2,y:N.y+.09,z:P-N.rz*H*2,c:Ot(V),w:1.3,len:22,i:1.1})}});let m=t===2?23:32,x=0;e.along(m,Ut+4.6,(N,H,L,I,P)=>{let V=x++%l.length;if(N.s<.02||N.s>.985)return;d.push([N,H,I,P,V,n()]);let X=i.at(N.s,H*(N.hw+1));h.push({x:X.x,z:X.z,c:Ot(c[V]),r:12,i:.8}),f.push({x:X.x,y:N.y+.09,z:X.z,c:Ot(c[V]),w:3.4,len:30,i:1.5})});let g=$n((N,H,L,I)=>{N.fillStyle="#4c5270",N.fillRect(0,0,H,L);for(let P=0;P<4200;P++){let V=50+I()*60|0;N.fillStyle=`rgba(${V},${V+6},${V+34},.45)`,N.fillRect(I()*H,I()*L,2,2+I()*4)}for(let P=0;P<13;P++){let V=I()*H,X=I()*L,$=24+I()*58,Z=14+I()*34;for(let ct of[-L,0,L]){let ht=N.createRadialGradient(V,X+ct,2,V,X+ct,$);ht.addColorStop(0,"rgba(142,156,220,.6)"),ht.addColorStop(.75,"rgba(110,120,190,.42)"),ht.addColorStop(1,"rgba(90,100,170,0)"),N.fillStyle=ht,N.beginPath(),N.ellipse(V,X+ct,$,Z,0,0,7),N.fill()}}N.fillStyle="#e8edff";for(let P of[.27,.5,.73])for(let V of[0,.5])N.fillRect(H*P-5,L*V,10,L*.24);N.fillStyle="#ffd86a",N.fillRect(14,0,9,L),N.fillRect(H-23,0,9,L)}),p=Ot("#7a80b8");e.road({tex:g,texLen:15,color:(N,H,L)=>{let I=e.lightAt(h,L.x+L.rx*H,L.z+L.rz*H,new It(0,0,0));return I.multiplyScalar(1.25),I.r+=p.r,I.g+=p.g,I.b+=p.b,I},curb:["#ffd02f","#1c1c2c"],line:"#c8d0ff",shoulder:"#5a5f82",shoulder2:"#474b70",skirt:"#4a4f78",skirt2:"#232544",skirtTo:N=>N.y>a?N.y-1.5:-.2}),e.wallStrip(.9,.45,()=>["#3a3f66","#8a90c0"]);let S=Ot("#ff2f8e"),v=Ot("#19e3ff"),y=Ot("#9a5bff");e.led(.98,(N,H)=>{let L=N/r.length*6%1,I=Math.abs(L*2-1);return H>0?re(S,y,I):re(v,y,I)},void 0,.2);for(let N=0;N<r.length;N++){let H=r[N],L=r[(N+1)%r.length];if(H.y<=a)continue;e.cur=e.chunkOf(H.s);let I=(P,V)=>[P.x+P.rx*V*(P.hw+5.35),P.y-1.5,P.z+P.rz*V*(P.hw+5.35)];e.face(I(H,-1),I(H,1),I(L,1),I(L,-1),"#2a2c4c"),N%12===0&&e.put(H.x,0,H.z,H.heading,P=>{P.box(0,-.5,0,5,H.y-2.6,2.2,"#5a5f8a",{top:"#3a3f66"}),P.box(0,H.y-3.4,0,20,2,2.4,"#4a4f78");for(let V of[-1,1])P.box(V*2.6,.5,0,.14,H.y-4.5,.5,$r[N/12%6|0],{glow:1})})}let b=$n((N,H,L,I)=>{N.fillStyle="#23264a",N.fillRect(0,0,H,L),N.fillStyle="#30345f",N.fillRect(40,40,H-80,L-80),N.fillStyle="#ffcf6a";for(let P=0;P<8;P++)N.fillRect(P*64+14,15,34,4),N.fillRect(15,P*64+14,4,34);for(let P=0;P<260;P++)N.fillStyle=["rgba(255,60,150,.10)","rgba(30,220,255,.10)","rgba(255,200,60,.09)","rgba(10,10,30,.3)"][P%4],N.fillRect(I()*H,I()*L,6+I()*26,4+I()*40)},512,512),M=e.own(new gn(b));M.colorSpace=Ce,M.wrapS=M.wrapT=zi,M.repeat.set(17,17),M.anisotropy=4;let w=new ee(e.own(new on(900,900).rotateX(-Math.PI/2)),e.own(new Ue({map:M})));w.position.set(394,0,0),e.group.add(w),e.ground=()=>0,e.water(-130,0,150,900,-1.2,{deep:"#0c1240",shallow:"#6a3fb8",foam:"#ff8ad0",seg:20,amp:.12,glow:.7});for(let N=-400;N<400;N+=40)e.at(-20,Math.max(-110,Math.min(120,N))),e.box(-55.5,-3,N+20,1,4,40,"#5a5f8a",{top:"#8a90c0"}),e.box(-55.4,1,N+20,.3,.12,40,"#19e3ff",{glow:1});let T=$n((N,H,L,I)=>{N.fillStyle="#161a3c",N.fillRect(0,0,H,L);let P=16;for(let V=0;V<P;V++)for(let X=0;X<P;X++){let $=I(),Z=H/P;N.fillStyle=$<.5?"#20264f":$<.74?"#ffd88a":$<.84?"#ffb45a":$<.92?"#7fd8ff":$<.96?"#ff8ac8":"#2f3a78",N.globalAlpha=$<.5?1:.55+I()*.45,N.fillRect(X*Z+6,V*Z+7,Z-12,Z-13),N.globalAlpha=1}},512,512),_=e.own(new gn(T));_.colorSpace=Ce,_.wrapS=_.wrapT=zi,_.anisotropy=4,e.mat.win=e.own(new Ue({map:_,vertexColors:!0}));let E=(N,H,L,I,P,V,X,$={})=>e.put(N,0,H,V,Z=>{let ht=Math.floor(n()*16)/16,Tt=Math.floor(n()*16)/16,z=(rt,j,ot,tt)=>{Z.add(gt.box,0,tt,0,rt,j,ot,re(X,"#8a5aff",.3),{bk:"win",uv:[ht,Tt,ht+Math.round(rt/52*16)/16,Tt+Math.round(j/52*16)/16],top:"#ffffff"}),Z.box(0,tt+j,0,rt+.5,.7,ot+.5,"#3a3f70",{top:"#5a5fa0"})};if(z(L,I,P,0),I>30&&n()<.6&&(z(L*.66,I*.28,P*.66,I+.6),I+=I*.28+.6),$.near||n()<.5){let rt=$r[n()*6|0];for(let j of[-1,1])Z.box(j*(L/2+.1),0,P/2+.1,.28,I,.28,rt,{glow:1});n()<.6&&Z.box(0,I+.5,P/2+.2,L+.6,.3,.3,rt,{glow:1})}if(n()<.5&&(Z.box(0,I,0,.3,9,.3,"#8a90c0"),Z.ball(0,I+9,0,.5,"#ff3a3a",{glow:1,sway:.9})),$.near){for(let rt=0;rt<2;rt++)if(n()<.75){let j=n()*l.length|0;Z.box(0,4.5+rt*9+0,P/2+.25,Math.min(L,11),5.2,.3,"#0b0818"),Z.sign(0,7.1+rt*9,P/2+.45,Math.min(L,11)-.4,4.9,l[j])}}}),A=["#ffffff","#b8c0ff","#ffc8e8","#c8f0ff","#ffe8c0"];for(let[N,H,L,I,P,V]of d)e.occ.push([L,I,4]),e.put(L,N.y,I,N.heading+Math.PI+H*.62,X=>{let $=3.2+V*1.8,Z=N.y>a?1.4:N.y+.2;X.box(0,-Z,-.3,.55,$+Z+4.4,.55,"#4a4f78"),X.box(0,$,-.2,7.8,4.1,.35,"#1a1433"),X.sign(0,$+2.05,.02,7.4,3.7,l[P],{sway:V>.7?.5:0});for(let ct of[0,4.1])X.box(0,$+ct-.1,-.1,8,.2,.5,c[P],{glow:1,sway:.3})}),N.y>a&&e.put(L-N.rx*H*2,N.y,I-N.rz*H*2,N.heading,X=>X.box(0,-1.6,0,5,.6,1.2,"#4a4f78"));for(let[N,H,L,I,P]of u)e.put(L,N.y,I,Math.atan2(-N.rx*H,-N.rz*H),V=>{V.box(0,-1,0,.28,10.5,.28,"#6a70a0",{top:"#a8b0e0"}),V.box(0,9.4,1,.22,.22,2.4,"#a8b0e0"),V.box(0,9.15,2,.6,.22,1.3,P,{glow:1})});e.along(17,Ut+17,(N,H,L,I,P,V)=>{if(I<12)return;let X=12+n()*5,$=11+n()*4;e.claim(I,P,8.2)&&E(I,P,X,14+n()*26+N.y,$,V,A[n()*5|0],{near:1})});for(let N=0;N<260*e.den;N++){let H=20+n()*330,L=-330+n()*640;if(e.claim(H,L,9.5)){let I=e.near(H,L)[0];E(H,L,12+n()*6,22+n()*34+Ve(50,170,I)*48*n(),12+n()*6,(n()*4|0)*1.571,A[n()*5|0])}}e.cur="far";let U=(N,H,L,I)=>{let P=(n()*16|0)/16;e.root=null,e.cur="far",e.add(gt.box,N,0,H,L,I,L,"#9a86e8",{bk:"win",uv:[P,P,P+L/60,P+I/60],top:"#c8b8ff"}),n()<.3&&e.box(N,I,H,L+.6,.8,L+.6,$r[n()*6|0],{glow:1})};for(let N=0;N<[46,80,120][t];N++)U(-225-n()*120,-420+n()*840,14+n()*12,24+n()*n()*110);for(let N=0;N<[30,50,80][t];N++){let H=-1.7+n()*3.4;U(80+Math.cos(H)*400,Math.sin(H)*420,20+n()*16,60+n()*120)}{let H=i.at(.345),L=H.hw+Ut+2.4,I=H.y+44;e.put(H.x,H.y,H.z,H.heading,P=>{for(let V of[-1,1])P.tube(V*L,-H.y-1,0,V*L,12,0,1.5,"#5a5f9a",{top:"#8a90d0"}),P.tube(V*L,12,0,V*.8,44,0,1.3,"#8a90d0",{top:"#e8ecff"}),P.tube(V*(L-1.45),1,-.9,V*(L-1.45),12,-.9,.14,"#ff2f8e",{glow:1}),P.tube(V*L,12,-1.35,V*.8,44,-1.35,.18,"#ff2f8e",{glow:1,top:"#19e3ff"});P.box(0,11.4,0,L*2,1.5,1.6,"#8a90d0"),P.box(0,11.1,-.9,L*2,.22,.2,"#19e3ff",{glow:1}),P.ball(0,45,0,1.6,"#ff3a5a",{glow:1,sway:.8})});for(let P of[-1,1])for(let V of[-1,1])for(let X=1;X<=(t?8:5);X++){let $=i.at(.345+V*X*7.2/i.length,P*(i.at(.345+V*X*7.2/i.length).hw+Ut+.9)),Z=I-2-X*.2-(8-X)*2.1;e.cur=e.chunkOf(.345),e.tube($.x,$.y+.5,$.z,H.x+H.rx*P*(I-Z)*.22,Z,H.z+H.rz*P*(I-Z)*.22,.1,"#ff5aa8",{glow:1,top:"#5af0ff"})}}for(let N of[.24,.62,.8]){let H=i.at(N),L=H.hw+Ut+1.8;e.put(H.x,H.y,H.z,H.heading+Math.PI,I=>{for(let P of[-1,1])I.box(P*L,H.y>a?-1.5:-H.y,0,.6,10.6+(H.y>a?1.5:H.y),.6,"#6a70a0");I.box(0,10,0,L*2,.5,.5,"#6a70a0"),I.box(0,9,0,11,4.4,.5,"#15152a"),I.sign(0,11.2,.3,10.4,4,"transito")})}e.pads("#2a0a5a","#19e3ff","#ffd02f","#ff2f8e"),e.startLine("#e8ecff","#14142a"),e.arrows("seta","#4a4f78",{glowBack:"#ffd02f"}),Wi(e,{post:"#2a2c58",post2:"#7a80c0",cell:"largada",lamp:"#ff2f8e",deco:(N,H)=>{for(let L of[8.55,13])N.box(0,L,.4,H*2,.16,.16,L>10?"#19e3ff":"#ff2f8e",{glow:1,sway:.3})}}),Mi(e,.032,1,26,$r,In,"#6a70a0"),Mi(e,.965,1,26,$r,In,"#6a70a0");for(let N=-400;N<400;N+=40){e.at(-20,Math.max(-110,Math.min(120,N))),e.box(-39,-.6,N+20,32,.7,40,"#2a2e52");for(let H=0;H<4;H++)for(let L of[-46,-32])e.box(L,.1,N+5+H*10,.25,.04,4,"#c8d0ff");e.box(-39,.1,N+20,.9,.8,40,"#6a70a0",{top:"#a8b0e0"})}e.build(),e.wet(f);let k=e.loose(N=>{N.box(0,.35,0,1.9,.75,4.2,"#fff"),N.box(0,1.1,-.2,1.6,.7,2.2,"#22263f",{top:"#5a6a9a"})}),D=e.loose(N=>{for(let H of[-1,1])N.box(H*.65,.6,2.12,.45,.3,.1,"#fff8d0",{glow:1}),N.box(H*.65,.6,-2.12,.5,.28,.1,"#ff2030",{glow:1}),N.add(gt.quad,H*.65,.14,5.2,.9,6,1,"#5a5030",{glow:1,rx:-Math.PI/2}),N.add(gt.quad,H*.65,.14,-4.4,.8,4,1,"#5a0a18",{glow:1,rx:-Math.PI/2})}),F=[18,34,54][t],G=Array.from({length:F},(N,H)=>({l:H%4,o:H/F*640+n()*8,v:0,bus:n()<.16})),Y=[-28.5,-35.5,-42.5,-49.5],J=(N,H,L)=>{let I=G[N],P=I.l<2?-1:1,V=(I.o+H*(10+I.l*2.2))%640-320;L.position.set(Y[I.l],.1,P*V),L.rotation.set(0,P>0?0:Math.PI,0),L.scale.set(1.1,I.bus?2:1.1,I.bus?2.1:1.1)},Q=e.inst(k,new An({vertexColors:!0}),F,J);return G.forEach((N,H)=>Q.setColorAt(H,Ot(N.bus?"#ff9a2f":["#d8dcf0","#ff4f6a","#4a8aff","#ffd02f","#8a90b0","#3a3f58"][H%6]))),e.inst(D,new Ue({vertexColors:!0}),F,J),e.sky([[-1,"#3a1a5a"],[-.02,"#7a2f8a"],[.06,"#5a2a86"],[.22,"#2f1f66"],[.5,"#181344"],[1,"#0a0826"]],{sun:s,sunColor:"#8a7aff",sunSize:0,halo:.15}),e.rain([260,700,1300][t],"#a8c0ff",.32),e.world({fog:new qn("#4a2470",60,520),background:Ot("#4a2470").clone(),envLight:{sky:"#c8c8ff",ground:"#c070b0",hemi:2,sun:"#c8d0ff",sunI:1.1},sunDir:s,minimapColor:"#b14dff"})}var Bo={orla:{id:"orla",halfWidth:8.5,points:[[0,3,0,9.5],[48,3,0,9.5],[108,4,4],[158,7,28],[180,12,74],[156,17,116],[106,21,124,8],[62,24,100,8],[16,26,82,8],[-24,28,100,8],[-42,28,144],[-86,25,168],[-136,20,150,8],[-156,14,106,8],[-140,9,64,8],[-149.9,5,29.7],[-128,3,2,9],[-84,3,0,9.5],[-42,3,0,9.5]],boosts:[{s:.075,lat:-3,w:4,len:7},{s:.335,lat:3,w:4,len:7},{s:.62,lat:0,w:4,len:7},{s:.86,lat:3,w:4,len:7}],ramps:[{s:.41,lat:0,w:10,len:8,h:1.5}],boxes:[.13,.29,.47,.7,.9]},arraial:{id:"arraial",halfWidth:8.5,points:[[0,8,0,9],[0,8,46,9],[-6,10,92],[-40,14,126],[-88,17,122],[-116,18,82],[-104,14,38,8],[-128,9,-4,8],[-176,5,-14],[-212,2,-50],[-200,1,-98],[-154,2,-120],[-116,6,-94,8],[-78.3,10,-72.5,8],[-47,12,-98.5,8],[-55.2,11,-143.4],[-33.6,9,-164.3],[-4,8,-150,8.5],[0,8,-88,9],[0,8,-44,9]],boosts:[{s:.06,lat:3,w:4,len:7},{s:.335,lat:0,w:4,len:7},{s:.45,lat:-3,w:4,len:7},{s:.66,lat:2,w:4,len:7}],ramps:[{s:.375,lat:0,w:10,len:8,h:1.6},{s:.635,lat:-3,w:6,len:7,h:1.3}],boxes:[.11,.27,.42,.6,.86]},mata:{id:"mata",halfWidth:8,points:[[-20,12,0,9],[-62,12,0,9],[-106,11,-6],[-140,8,-34],[-138,4,-80],[-96,1,-102],[-52,0,-84,9],[-10,0,-66,9],[34,1,-80],[52,4,-122],[92,8,-146],[138,12,-128],[150,16,-84],[116,18,-52],[122,19,-10,8],[164,20,16],[166,20,62],[122,18,84],[86,15,63.9],[84,12,30,8.5],[62,12,4,9],[22,12,0,9]],boosts:[{s:.05,lat:-3,w:4,len:7},{s:.215,lat:0,w:4,len:7},{s:.39,lat:3,w:4,len:7},{s:.8,lat:-2,w:4,len:7}],ramps:[{s:.27,lat:0,w:10,len:8,h:1.5},{s:.935,lat:0,w:8,len:7,h:1.3}],boxes:[.1,.31,.46,.63,.84]},marginal:{id:"marginal",halfWidth:9.5,points:[[0,2,0,10],[0,2,-50,10],[0,3,-110,10],[18,5,-160],[64,9,-178],[104,13,-150],[104,15,-100],[124,16,-56],[168,16,-40],[196,14,-4],[176,10,38],[130,7,48],[98,5,76],[106,3,122],[82,2,160],[34,2,162],[4,2,130,10],[0,2,84,10],[0,2,42,10]],boosts:[{s:.05,lat:4,w:4,len:8},{s:.115,lat:0,w:4,len:7},{s:.36,lat:0,w:4,len:8},{s:.55,lat:-3,w:4,len:7},{s:.93,lat:4,w:4,len:8}],ramps:[{s:.128,lat:0,w:12,len:9,h:1.7},{s:.885,lat:-4,w:7,len:7,h:1.3}],boxes:[.09,.31,.47,.66,.84]}};var z2={orla:ld,arraial:cd,mata:hd,marginal:fd};function ud(i,{quality:t=2}={}){return z2[i.id](i,t)}function dd(){let i={},t=new Map,e=(x,...g)=>(i[x]||[]).forEach(p=>{try{p(...g)}catch(S){console.error(S)}}),n={get(x){try{return sessionStorage.getItem(x)}catch(g){return null}},set(x,g){try{sessionStorage.setItem(x,g)}catch(p){}}},s=null,r=400,a=null,o=0,l=x=>{s&&s.readyState===1&&s.send(JSON.stringify(x))},c={room:null,players:t,on(x,g){return(i[x]=i[x]||[]).push(g),c},send(x,g){let p=t.get(x);if(g&&g.k==="state"&&p&&(p.state=g),p&&p.rel&&p.rel.readyState==="open"&&(g.k==="hud"||g.k==="fx"))try{p.rel.send(JSON.stringify(g));return}catch(S){}l({t:"m",pid:x,d:g})},broadcast(x){x&&x.k==="state"&&(a=x,t.forEach(g=>{g.state=null})),x.k==="hud"||x.k==="fx"?t.forEach((g,p)=>c.send(p,x)):l({t:"m",pid:null,d:x})},kick(x){l({t:"kick",pid:x})}};function h(x){let g=x.pc;if(x.pc=x.rel=null,g)try{g.close()}catch(p){}}function f(x,g){let p=t.get(x);if(!(!p||!g||typeof g!="object")){if(g.k==="rtc")return void u(x,p,g);if(g.k==="in"){if(!(g.n>p.n))return;p.n=g.n;let S=g.i|0;p.raw!==null&&S>p.raw&&(p.acc+=S-p.raw),p.raw=S;let v=+g.s;g={k:"in",s:v===v?Math.max(-1,Math.min(1,v)):0,d:g.d?1:0,b:g.b?1:0,i:p.acc,n:g.n}}e("msg",x,g)}}async function u(x,g,p){if(typeof RTCPeerConnection!="undefined")try{if(p.offer){h(g),g.ice=[];let S=g.pc=new RTCPeerConnection({iceServers:[{urls:"stun:stun.l.google.com:19302"}]});if(S.onicecandidate=y=>{y.candidate&&g.pc===S&&l({t:"m",pid:x,d:{k:"rtc",id:p.id,ice:y.candidate.toJSON()}})},S.ondatachannel=y=>{let b=y.channel;b.onmessage=M=>{if(g.pc===S){let w;try{w=JSON.parse(M.data)}catch(T){return}f(x,w)}},b.label==="rel"&&(g.rel=b,b.onclose=()=>{g.rel===b&&(g.rel=null)})},await S.setRemoteDescription({type:"offer",sdp:p.offer}),await S.setLocalDescription(await S.createAnswer()),g.pc!==S)return;l({t:"m",pid:x,d:{k:"rtc",id:p.id,answer:S.localDescription.sdp}});let v=g.ice;g.ice=null;for(let y of v)await S.addIceCandidate(y).catch(()=>{})}else p.ice&&g.pc&&(g.ice?g.ice.push(p.ice):await g.pc.addIceCandidate(p.ice).catch(()=>{}))}catch(S){h(g)}}function d(){s=new WebSocket((location.protocol==="https:"?"wss://":"ws://")+location.host+"/ladeira/ws");let x=s;s.onopen=()=>{o=Date.now(),l({t:"host",code:n.get("la_code")||void 0,secret:n.get("la_secret")||void 0})},s.onmessage=g=>{if(x!==s)return;o=Date.now();let p;try{p=JSON.parse(g.data)}catch(S){return}if(p.t==="m")f(p.pid,p.d);else if(p.t==="room")r=400,n.set("la_code",p.code),n.set("la_secret",p.secret),c.room&&c.room.code!==p.code&&[...t.keys()].forEach(m),c.room={code:p.code,urls:p.urls,qr:p.qr,qrs:p.qrs},e("status",{online:!0}),e("room",c.room),setTimeout(()=>t.forEach((S,v)=>{S.on||m(v)}),3e4);else if(p.t==="pjoin"){let S=t.get(p.pid),v=!!S;S||t.set(p.pid,S={pc:null,rel:null,ice:null,n:-1,raw:null,acc:0,state:null}),S.n=-1,S.raw=null,S.name=p.name,S.on=p.on!==!1,e("join",{pid:p.pid,name:p.name,re:v}),e("conn",{pid:p.pid,on:S.on});let y=S.state||v&&a;y&&l({t:"m",pid:p.pid,d:y})}else if(p.t==="pleave")m(p.pid);else if(p.t==="pconn"){let S=t.get(p.pid);S&&(S.on=p.on,p.on||h(S),e("conn",{pid:p.pid,on:p.on}))}},s.onclose=g=>{x===s&&(t.forEach(p=>{p.on=!1}),e("status",{online:!1}),g.code!==4e3&&(setTimeout(d,r),r=Math.min(5e3,r*1.7)))}}function m(x){let g=t.get(x);g&&(h(g),t.delete(x),e("leave",{pid:x}))}return setInterval(()=>{s&&s.readyState===1&&(Date.now()-o>15e3?s.close():l({t:"ping"}))},4e3),setTimeout(d,0),c}var bi={fx:{count:[.3,.77],go:[1.13,1.35],boost:[2.54,1.5],mini1:[4.0999,.85],mini2:[5.0099,.85],mini3:[5.9199,.85],hop:[6.8298,.16],land:[7.0498,.34],bump:[7.4498,.28],hit:[7.7898,1.3],box:[9.1498,.9],roll:[10.1098,1.3],itemready:[11.4698,.75],throw:[12.2798,.34],coco:[12.6798,.42],chinelo:[13.1598,.7],jaca:[13.9198,.5],splash:[14.4798,.7],shield:[15.2398,1.05],shieldbreak:[16.3497,.95],pamonha:[17.3597,1.65],apagao:[19.0697,1.75],frevo:[20.8796,1.3],lap:[22.2396,.95],final:[23.2496,1.45],finish:[24.7595,2.25],click:[27.0695,.06],join:[27.1895,.77],ready:[28.0195,.75],place_up:[28.8295,.26],place_down:[29.1495,.28],_larga:[29.4895,.7],_folego:[30.2495,.6]},laco:{rolar:[30.9695,3.2],aco:[34.4695,2.6],vento:[37.3695,3.6],terra:[41.2695,2.4],raspa:[43.9695,2.2]},marca:.1,musica:{menu:57.6,results:32.54238095238095,orla:60.95238095238095,arraial:59.07691609977324,mata:67.3684126984127,marginal:59.07691609977324},pad:.15,v:"14e8b602"};var B2="/ladeira/som/",k2=i=>B2+i+".mp3?v="+bi.v,H2={hit:1,boost:.95,go:.95,final:.85,finish:.9,pamonha:.95,apagao:.9,roll:.6,click:.6,hop:.7,place_up:.7,place_down:.6},ah={hit:[.4,.35],boost:[.6,.45],go:[.5,.5],count:[.7,.3],final:[.4,1],finish:[.35,1.5],pamonha:[.45,.8],apagao:[.35,1.1],shieldbreak:[.6,.3]},V2={count:1,go:1,final:1,finish:1,lap:1,frevo:1,join:1,ready:1,place_up:1,place_down:1},G2=.44,W2=.9,X2=.72,q2=14,Y2=4,Qn=(i,t,e)=>i<t?t:i>e?e:i,tr=(i,t)=>typeof i=="number"&&i===i?i:t;function pd(i={}){let t=typeof window!="undefined"&&(window.AudioContext||window.webkitAudioContext),e=null,n=!1,s,r,a,o,l,c,h=.9,f=null,u=0,d=null,m=null,x=!1,g=0,p=0,S=1,v=[],y=[],b={},M=[],w=()=>e.currentTime,T=()=>!!e&&e.state==="running",_=(L,I)=>{let P=e.createGain();return P.gain.value=I,P.connect(L),P},E=()=>{let L=H.ready?"running":"blocked";if(L!==E.s){E.s=L;for(let I of v)try{I(L)}catch(P){}}};function A(){if(e)return!0;if(n)return!1;try{e=i.ctx||new t,s=e.createGain(),s.gain.value=h;let L=e.createDynamicsCompressor();L.threshold.value=-9,L.knee.value=8,L.ratio.value=6,L.attack.value=.004,L.release.value=.18,r=_(e.destination,.7),s.connect(L),L.connect(r),o=_(s,1),a=_(o,G2),l=_(s,W2),c=_(s,X2),e.onstatechange=()=>{E(),T()&&D()}}catch(L){return n=!0,e=null,!1}return U("fx",L=>{f=L;let I=L.getChannelData(0),P=Math.min(I.length,L.sampleRate*.28|0),V=0,X=0;for(let $=0;$<P;$++)Math.abs(I[$])>X&&(X=Math.abs(I[$]),V=$);u=X>.1?V/L.sampleRate-bi.marca:0}),!0}function U(L,I,P,V=0){let X=()=>{V<2?setTimeout(()=>U(L,I,P,V+1),3e3*(V+1)):P&&P()};try{let $=new XMLHttpRequest;$.open("GET",k2(L)),$.responseType="arraybuffer",$.onerror=X,$.onload=()=>{if($.status!==200||!$.response)return X();let Z;try{Z=e.decodeAudioData($.response,I,X)}catch(ct){return X()}Z&&Z.catch&&Z.catch(()=>{})},$.send()}catch($){X()}}function k(L){if(!m)return;let I=m;m=null,I.g.gain.cancelScheduledValues(w()),I.g.gain.setTargetAtTime(0,w(),L/3);try{I.s.stop(w()+L*1.6)}catch(P){}I.s.onended=()=>{I.s.disconnect(),I.g.disconnect(),I.s.buffer=null}}function D(){if(!e||m&&m.id===d)return;k(.6);let L=d;if(!L||!bi.musica[L]||D.busy===L)return;let I=++g;D.busy=L,U(L,P=>{if(I!==g||(D.busy=null,d!==L))return;let V=e.createBufferSource(),X=_(a,0),$=bi.pad,Z=w()+.03;V.buffer=P,V.loop=!0,V.loopStart=$,V.loopEnd=$+bi.musica[L],V.playbackRate.value=x?1.1:1,V.connect(X),X.gain.setValueAtTime(0,Z),X.gain.linearRampToValueAtTime(1,Z+.12),V.start(Z,$),m={id:L,s:V,g:X}},()=>{I===g&&(D.busy=null)})}function F(L,I){let P=w();if(P<p&&L>S)return;S=L,p=P+I;let V=o.gain;V.cancelScheduledValues(P),V.setTargetAtTime(L,P,.02),V.setTargetAtTime(1,P+I,.22)}function G(L,I,P,V){let X=bi.fx[L];if(!f||!X)return;let $=w();if(b[L]!==void 0&&$-b[L]<.06)return;if(b[L]=$,y.length>=q2){let z=y.shift();z.g.gain.setTargetAtTime(0,$,.015);try{z.s.stop($+.08)}catch(rt){}}let Z=e.createBufferSource(),ct=_(l,I);Z.buffer=f,Z.playbackRate.value=V;let ht=Z;P&&e.createStereoPanner&&(ht=e.createStereoPanner(),ht.pan.value=Qn(P,-1,1),Z.connect(ht)),ht.connect(ct),Z.start($,X[0]+u,X[1]);let Tt={s:Z,g:ct};y.push(Tt),Z.onended=()=>{let z=y.indexOf(Tt);z>=0&&y.splice(z,1),Z.disconnect(),ht!==Z&&ht.disconnect(),ct.disconnect()}}function Y(L,I,P,V,X,$){let Z=L.l[I],ct=w();if(!Z){if(P<.004)return;let ht=bi.laco[I];Z=L.l[I]={s:e.createBufferSource(),g:_(I==="raspa"?L.p:L.f,0),quiet:0},Z.s.buffer=f,Z.s.loop=!0,Z.s.loopStart=ht[0]+.06+u,Z.s.loopEnd=Z.s.loopStart+ht[1],Z.s.playbackRate.value=V,Z.s.connect(Z.g),Z.s.start(ct,Z.s.loopStart+ht[1]*($*.29%1))}Z.g.gain.setTargetAtTime(P,ct,X),Z.s.playbackRate.setTargetAtTime(V,ct,.07),P>=.004?Z.quiet=0:Z.quiet?ct-Z.quiet>1.5&&(J(Z,0),L.l[I]=null):Z.quiet=ct}function J(L,I){try{L.s.stop(w()+I)}catch(P){}L.s.onended=()=>{L.s.disconnect(),L.g.disconnect()}}function Q(L,I){let P=M[L];if(!I){if(!P)return;M[L]=null,P.p.gain.cancelScheduledValues(w()),P.p.gain.setTargetAtTime(0,w(),.07);for(let lt in P.l)P.l[lt]&&J(P.l[lt],.5);setTimeout(()=>{P.p.disconnect(),P.f.disconnect()},700);return}if(!f||!T())return;let V=w(),X=Qn(tr(I.speedN,0),0,1.6),$=Math.min(1,X),Z=0;for(let lt of M)lt&&Z++;if(!P){if(Z>=Y2)return;Z++,P=M[L]={p:_(c,1),f:e.createBiquadFilter(),l:{},at:0,v:X,acc:0,air:!1,go:0,br:0,still:X<.05},P.f.type="lowpass",P.f.Q.value=.4,P.f.frequency.value=600,P.f.connect(P.p)}let ct=V-P.at;if(ct<.045)return;P.at=V;let ht=ct<.5?(X-P.v)/ct:0;P.acc+=(Qn(ht*2.2,-1,1)-P.acc)*.3;let Tt=I.throttle===void 0?P.acc>.08?1:0:Qn(I.throttle,0,1),z=Qn(Math.max(0,P.acc)*.75+Tt*.25*(1-$),0,1),rt=Math.pow(Z,-.6),j=Qn(I.level|0,0,3),ot=Qn(tr(I.slope,0),-1,1),tt=!!I.air,pt=!!I.off&&!tt;X<.04?P.still=!0:P.still&&X>.06&&Tt>.3&&(P.still=!1,V-P.go>2.5&&(P.go=V,G("_larga",.75*rt,0,.97+Math.random()*.06))),P.v<.72&&X>=.72&&V-P.br>4&&!tt&&(P.br=V,G("_folego",.6*rt,0,1)),P.v=X;let _t=tt||X<.015?0:(.2+.55*Math.pow($,.6)+.22*z)*(pt?.45:1)*rt,R=tt||pt?0:(Math.pow($,1.5)*.5+z*.14)*(I.boost?1.15:1)*rt,C=.55+.85*Math.pow($,.85)+Math.max(0,X-1)*.35+z*.1+(I.boost?.12:0)+L*.017,q=tt?.03:.07;Y(P,"rolar",_t,C,q,L),Y(P,"aco",R,C*.98,q,L),Y(P,"terra",pt?(.18+1*Math.min(1,$*1.4))*rt*(X<.03?0:1):0,.7+.45*$,.04,L),Y(P,"vento",($*$*.3+(I.boost?.28:0)+(tt?.16+.2*$:0)+Math.max(0,-ot)*$*.1)*rt,.7+.5*$+(I.boost?.2:0)+(tt?.12:0),.1,L),Y(P,"raspa",I.drift&&!tt?(.42+.07*j)*(pt?.5:1)*rt:0,[.88,1,1.14,1.3][j]+$*.06,.05,L),P.f.frequency.setTargetAtTime(Qn(650+4200*Math.pow($,1.4)+z*900+(I.boost?2200:0)+(tt?900:0),500,8500),V,.08)}function N(){if(A()){if(e.state!=="running"&&e.resume)try{let L=e.resume();L&&L.then&&L.then(E,()=>{})}catch(L){}E(),D()}}let H={unlock:N,tryUnlock:N,music(L){L=L||null,!(L===d&&(m||!e||D.busy===L))&&(d=L,x=!1,D.busy!==L&&(g++,D.busy=null),e&&D())},finalLap(L){x=!!L,m&&m.s.playbackRate.setTargetAtTime(x?1.1:1,w(),.25)},sfx(L,I={}){if(!T()||L[0]==="_")return;let P=Qn(tr(I.vol,1),0,1.5);G(L,P*(H2[L]||.8),tr(I.pan,0),tr(I.rate,1)*(V2[L]?1:.955+Math.random()*.09)),ah[L]&&P>.35&&f&&F(1-(1-ah[L][0])*Math.min(1,P),ah[L][1])},engine:Q,setVolume(L){h=Qn(tr(L,.9),0,1),e&&s.gain.setTargetAtTime(h,w(),.03)},onState(L){return v.push(L),()=>{let I=v.indexOf(L);I>=0&&v.splice(I,1)}},get ready(){return T()},get blocked(){return!n&&!!(t||i.ctx)&&!T()},get _dbg(){return{ctx:e,out:r,duck:o,fx:!!f,off:u,live:y.length,cur:m&&m.id,eng:M.map(L=>L&&Object.keys(L.l).filter(I=>L.l[I]))}},_names:Object.keys(bi.fx).filter(L=>L[0]!=="_")};return H}var be="#2a1f33",Jn=Math.PI*2,mt,ko=(i,t)=>{let e=parseInt(i.slice(1),16),n=s=>Math.max(0,Math.min(255,Math.round(t<0?s*(1+t):s+(255-s)*t)));return`rgb(${n(e>>16)},${n(e>>8&255)},${n(e&255)})`};function er(i,t,e,n){if(i){if(i[0]==="#"&&n!==void 0){let s=mt.createLinearGradient(0,e,0,n);s.addColorStop(0,ko(i,.2)),s.addColorStop(.45,i),s.addColorStop(1,ko(i,-.2)),mt.fillStyle=s}else mt.fillStyle=i;mt.fill()}t&&(mt.lineWidth=t,mt.strokeStyle=be,mt.stroke())}function Vt(i,t,e,n,s,r=2.4,a=0){mt.beginPath(),mt.ellipse(i,t,e,n,a,0,Jn),er(s,r,t-n,t+n)}function ne(i,t,e,n,s,r=0){mt.beginPath(),mt.ellipse(i,t,e,n,r,0,Jn),mt.fillStyle=s,mt.fill()}function St(i,t,e=2.4,n,s){let r=new Path2D(i);if(t){if(t[0]==="#"&&s!==void 0){let a=mt.createLinearGradient(0,n,0,s);a.addColorStop(0,ko(t,.2)),a.addColorStop(.45,t),a.addColorStop(1,ko(t,-.2)),mt.fillStyle=a}else mt.fillStyle=t;mt.fill(r)}return e&&(mt.lineWidth=e,mt.strokeStyle=be,mt.stroke(r)),r}function Gt(i,t=be,e=2.4){mt.lineWidth=e,mt.strokeStyle=t,mt.stroke(new Path2D(i))}function ms(i,t){mt.save(),mt.clip(new Path2D(i)),t(),mt.restore()}function Ge(i,t,e,n,s=-.5,r=.45){ne(i,t,e,n,`rgba(255,255,255,${r})`,s)}function hn(i,t,e,n,s=0,r,a){Vt(i,t,e*.86,e*1.1,"#ffffff",2),ne(i+s,t+e*.05,e*.56,e*.76,n),ne(i+s,t+e*.08,e*.36,e*.52,"#1c1622"),ne(i+s-e*.18,t-e*.26,e*.19,e*.22,"#fff"),ne(i+s+e*.2,t+e*.34,e*.1,e*.1,"#fff"),r&&(mt.save(),mt.beginPath(),mt.ellipse(i,t,e*.86,e*1.1,0,0,Jn),mt.clip(),mt.fillStyle=a,mt.fillRect(i-e,t-e*1.2,e*2,e*2.4*r),mt.restore(),Gt(`M${i-e*.86} ${t-e*1.2+e*2.4*r} L${i+e*.86} ${t-e*1.2+e*2.4*r}`,be,2),mt.beginPath(),mt.ellipse(i,t,e*.86,e*1.1,0,0,Jn),er(null,2))}function vd(i,t){mt=i,mt.save(),mt.scale(t/100,t/100),mt.lineJoin=mt.lineCap="round"}var md={capi(){St("M20 100 Q22 80 50 80 Q78 80 80 100 Z","#b9794a",2.4,78,104);for(let t=0;t<7;t++)Vt(29+t*7,84+Math.sin(t/6*Math.PI)*6,3.6,3.6,"#fff8ea",1.6);Vt(17,47,7,8,"#8f5834",2.4,-.4),Vt(83,47,7,8,"#8f5834",2.4,.4),St("M16 50 Q14 26 50 26 Q86 26 84 50 L82 68 Q80 86 50 86 Q20 86 18 68 Z","#b9794a",2.6,26,90),St("M29 60 Q30 50 50 50 Q70 50 71 60 L72 71 Q70 82 50 82 Q30 82 28 71 Z","#8f5834",2.2,48,88),ne(41,60,3.2,4.6,"#2e1a12",.15),ne(59,60,3.2,4.6,"#2e1a12",-.15),St("M46 74 h8 v5 q-4 2 -8 0 Z","#ffffff",1.6),Gt("M37 71 Q43 77 50 73 Q57 77 63 71",be,2.2),ne(23,64,4.5,3,"#ff9a86"),ne(77,64,4.5,3,"#ff9a86"),hn(30,49,7,"#5a3620",1,.47,"#a56a3f"),hn(70,49,7,"#5a3620",-1,.47,"#a56a3f");let i="M14 38 Q12 6 50 6 Q88 6 86 38 Q50 28 14 38 Z";St(i,"#fff4ea",0),ms(i,()=>{for(let[t,e,n,s]of[[8,24,30,42],[33,44,45,55],[56,67,58,70]])St(`M${t} 42 Q${t+10} 14 ${n+10} 4 L${s} 4 Q${e+4} 16 ${e} 42 Z`,"#ff7fa8",0);St("M80 42 Q80 16 62 4 L74 4 Q96 18 94 42 Z","#ff7fa8",0)}),St(i,null,2.6),Ge(34,15,11,4);for(let t=0;t<9;t++){let e=14+t*9;Vt(e,38-Math.sin(t/8*Math.PI)*6,6,4.6,"#ff7fa8",2)}for(let t=0;t<5;t++){let e=t/5*Jn;Vt(75+Math.cos(e)*6,24+Math.sin(e)*6,4.6,4.6,"#ffffff",1.6)}Vt(75,24,4,4,"#ffc83d",1.6)},tuca(){St("M24 100 Q24 82 48 82 Q72 82 74 100 Z","#24222e",2.4),St("M28 88 Q47 98 68 87 L66 95 Q48 103 30 95 Z","#ff4f5e",2.2,86,100),St("M44 94 l-6 8 h14 Z","#e23a4c",2);for(let[t,e]of[["M40 24 Q32 12 24 11 Q30 18 34 27 Z","#24222e"],["M44 22 Q40 6 34 2 Q36 14 38 24 Z","#ff4f5e"],["M48 21 Q50 8 46 1 Q43 10 42 22 Z","#24222e"]])St(t,e,2);Vt(42,54,32,34,"#2b2937",2.6),ms("M10 54 a32 34 0 1 0 64 0 a32 34 0 1 0 -64 0",()=>ne(48,78,27,28,"#fff4d8")),mt.beginPath(),mt.ellipse(42,54,32,34,0,0,Jn),er(null,2.6),Ge(28,32,9,5),Vt(25,47,11,12.5,"#1fb6ff",2),Vt(56,46,12.5,13.5,"#1fb6ff",2),hn(26,47,7.4,"#1b5fa8",1.5),hn(57,46,8.6,"#1b5fa8",1.5),St("M38 68 Q58 84 82 78 Q86 84 74 87 Q48 90 36 74 Z","#f4731a",2.2,68,90);let i="M33 62 Q34 48 54 47 Q92 46 97 78 Q97 85 90 82 Q80 72 62 72 Q42 74 33 62 Z";St(i,"#ff8f1f",0,46,82),ms(i,()=>{St("M33 58 Q50 44 84 56 L80 40 L30 40 Z","#ffd23a",0),St("M84 50 Q78 64 82 90 L100 90 V44 Z","#e8323c",0),St("M89 52 Q84 68 87 90 L102 90 V44 Z","#2a2030",0)}),St(i,null,2.6),Ge(56,53,12,3,.05,.6)},caramelo(){St("M22 100 Q22 82 50 82 Q78 82 78 100 Z","#e2a04f",2.4,80,104),St("M24 88 Q50 97 76 88 L74 95 Q50 103 26 95 Z","#e8323c",2.2,86,102),St("M36 95 L64 95 L50 112 Z","#e8323c",2.2),St("M42 22 Q38 12 42 8 Q46 12 47 19 Q48 8 53 4 Q55 12 54 20 Q58 13 63 13 Q61 20 58 25 Z","#e2a04f",2.2),Vt(50,52,34,34,"#e2a04f",2.6),ms("M16 52 a34 34 0 1 0 68 0 a34 34 0 1 0 -68 0",()=>{ne(69,44,15,18,"#9c6230",.3),ne(50,28,6,16,"#f7dcae")}),St("M24 26 Q4 24 5 52 Q6 72 17 70 Q26 66 26 46 Q28 34 24 26 Z","#e2a04f",2.6,24,74),St("M76 26 Q96 24 95 52 Q94 72 83 70 Q74 66 74 46 Q72 34 76 26 Z","#9c6230",2.6,24,74),Vt(50,69,21,16,"#f7dcae",2.2),hn(35,47,9,"#6b3d1c",1),hn(65,47,9,"#6b3d1c",-1),Gt("M28 33 Q34 29 40 32","#7a4a22",3),Gt("M60 32 Q66 29 72 33","#4e2c14",3),St("M52 74 Q51 88 58 89 Q65 88 63 74 Z","#ff7d92",2,74,90),Gt("M57.500 77 v6","#d94f68",1.6),Gt("M50 66 V72 M37 71 Q42 79 50 72 Q58 79 65 71",be,2.4),St("M41 60 Q42 55 50 55 Q58 55 59 60 Q57 67 50 68 Q43 67 41 60 Z","#2b1d1a",0),Ge(47,58,3.6,1.8,-.1,.8),Ge(34,27,8,3.6)},pintada(){St("M22 100 Q22 82 50 82 Q78 82 78 100 Z","#f7a823",2.4,80,104),St("M26 86 Q50 97 74 86 L73 94 Q50 104 27 94 Z","#8a3df0",2.2,86,102);for(let t of[-1,1])Vt(50+t*27,21,12,12,"#f7a823",2.6),ne(50+t*27,22,6.5,7,"#ff9fb0");Vt(50,52,36,33,"#f7a823",2.6),Vt(20,64,11,10,"#f7a823",0),Vt(80,64,11,10,"#f7a823",0);let i=(t,e,n,s)=>{ne(t,e,n*.8,n*.7,"#c9701c"),mt.beginPath(),mt.arc(t,e,n,s,s+4.4),mt.lineWidth=2.5,mt.strokeStyle="#3a2118",mt.stroke()};i(27,31,4.4,1),i(73,31,4.4,3),i(19,50,3.6,2),i(81,50,3.6,0),i(21,67,3.8,5),i(79,67,3.8,2.6);for(let t of[-7,0,7])ne(50+t,27-Math.abs(t)*-.25,1.9,4.4,"#3a2118",t*.03);ne(36,35,6,3.4,"#fff0cf",-.2),ne(64,35,6,3.4,"#fff0cf",.2),Vt(50,77,10,7,"#fff0cf",2),Vt(40.5,69,12,9.5,"#fff0cf",2.2),Vt(59.5,69,12,9.5,"#fff0cf",2.2),ne(50,67,6,7,"#fff0cf");for(let t of[-1,1]){let e=50+t*15;hn(e,49,9.5,"#2fae5e",-t,.34,"#b45cff"),Gt(`M${e+t*7} 43 l${t*7} -5 M${e+t*8} 47 l${t*8} -2 M${e+t*4} 40 l${t*4} -6`,be,2.4);for(let n of[[6,68],[10,71],[13,67]])ne(50+t*n[0],n[1],1.1,1.1,"#3a2118")}St("M43 60 Q50 56 57 60 Q55 67 50 68 Q45 67 43 60 Z","#ff6f8e",2),Gt("M50 68 V72 M43 74 Q47 78 50 73 Q53 78 57 74",be,2.2),mt.beginPath(),mt.arc(88,33,6,0,Jn),mt.lineWidth=5,mt.strokeStyle=be,mt.stroke(),mt.lineWidth=2.6,mt.strokeStyle="#ffd23a",mt.stroke()},neide(){St("M16 100 Q18 84 50 84 Q82 84 84 100 Z","#7a4fd0",2.4,82,104);for(let[t,e]of[[26,95],[40,97],[60,97],[74,95]])ne(t,e,3,3,"#fff"),ne(t,e,1.3,1.3,"#ffd23a");St("M32 85 Q50 96 68 85 Q66 92 50 95 Q34 92 32 85 Z","#fff8ea",2),Vt(50,48,37,34,"#c9bfe0",2.6),Vt(16,60,5,8,"#e9ae86",2.2),Vt(84,60,5,8,"#e9ae86",2.2),Vt(16,71,3.6,3.6,"#3fd0ff",1.8),Vt(84,71,3.6,3.6,"#3fd0ff",1.8),St("M18 54 Q22 38 50 38 Q78 38 82 54 Q84 88 50 89 Q16 88 18 54 Z","#e9ae86",2.4,36,92),ne(28,73,6,4,"#f58f86"),ne(72,73,6,4,"#f58f86");for(let t of[-1,1])hn(50+t*15,58,8,"#4a78c9",-t,.24,"#d99a74"),mt.beginPath(),mt.arc(50+t*15,58,12,0,Jn),er(null,5.4),mt.lineWidth=3,mt.strokeStyle="#2fd0b0",mt.stroke(),Gt(`M${50+t*8} 43 Q${50+t*15} 39 ${50+t*22} 43`,"#a99cc9",3);Gt("M47 57 h6",be,5),Gt("M47 57 h6","#2fd0b0",2.8),St("M46 66 Q43 73 50 73 Q57 73 54 66","#e9ae86",0),Gt("M45.500 69 Q45 73 50 73 Q55 73 54.500 69",be,2),St("M40 77 Q50 87 60 77 Q50 80 40 77 Z","#a33a3a",2);let i=(t,e,n,s,r)=>{mt.save(),mt.translate(t,e),mt.rotate(s),mt.beginPath(),mt.rect(-n/2,-6.5,n,13),er("#ddd4f0",2.2,-7,7),Gt(`M${-n/4} -5 v10 M0 -5 v10 M${n/4} -5 v10`,"#a99cc9",1.4);for(let a of[-1,1])Vt(a*n/2,0,3.4,8.4,r,2.2);mt.restore()};i(16,37,18,-1.05,"#46c8ff"),i(84,37,18,1.05,"#46c8ff"),i(28,22,19,-.62,"#ff6fb5"),i(72,22,19,.62,"#ff6fb5"),i(50,29,26,0,"#ffb02e"),i(50,12,28,0,"#ff6fb5")},ze(){St("M14 100 Q16 84 50 84 Q84 84 86 100 Z","#ff9a1f",2.4,82,104),St("M40 84 L50 100 L60 84 Z","#f2f0ea",2),Gt("M26 90 V100 M74 90 V100","#e8ffb0",5),Vt(18,62,6,9,"#9a5c38",2.2),Vt(82,62,6,9,"#9a5c38",2.2),St("M20 50 Q20 90 50 91 Q80 90 80 50 Q50 34 20 50 Z","#9a5c38",2.4,40,94),St("M20 56 Q20 74 27 80 Q30 72 27 58 Z M80 56 Q80 74 73 80 Q70 72 73 58 Z","#2a1a14",0),St("M39 84 Q50 78 61 84 Q60 97 50 97 Q40 97 39 84 Z","#2a1a14",0),hn(36,59,8.6,"#3a2010",1),hn(64,59,8.6,"#3a2010",-1),Gt("M27 47 Q35 43 43 47","#2a1a14",4),Gt("M57 45 Q65 41 73 47","#2a1a14",4),Vt(50,67,5.6,5,"#9a5c38",0),Gt("M45 68 Q50 73 55 68",be,2),St("M36 74 Q50 78 64 74 Q61 85 50 85 Q39 85 36 74 Z","#ffffff",2.2);let i="M12 48 Q8 6 50 6 Q92 6 88 48 Q70 38 50 38 Q30 38 12 48 Z";St(i,"#ff3d4f",0,4,52),ms(i,()=>{mt.fillStyle="#fff",mt.fillRect(40,0,20,50)}),St(i,null,2.8),Ge(28,16,9,4.5),Gt("M14 50 Q18 72 32 86 M86 50 Q82 72 68 86","#2b2f3a",2.6),St("M22 24 Q50 17 78 24 Q82 32 77 38 Q64 40 56 34 Q50 31 44 34 Q36 40 23 38 Q18 32 22 24 Z","#2b2f3a",2.2),St("M26 26 Q38 23 46 24 Q46 32 36 35 Q24 36 26 26 Z M74 26 Q62 23 54 24 Q54 32 64 35 Q76 36 74 26 Z","#6ff0ff",1.6),Ge(33,28,5,1.8,-.2,.8),Ge(61,27,5,1.8,.1,.8)},juca(){St("M12 100 Q14 82 50 82 Q86 82 88 100 Z","#3fb457",2.4,80,104);for(let i=0;i<9;i++)Vt(20+i*7.5,86+Math.sin(i/8*Math.PI)*9,5.4,5.4,["#ffd23a","#ff5fa0","#ffffff","#ff8a1f"][i%4],1.8);Vt(50,42,33,27,"#3fb457",2.6),Vt(31,25,14,15,"#3fb457",2.6),Vt(69,25,14,15,"#3fb457",2.6),ne(50,24,13,9,"#3fb457");for(let i of[17,27])St(`M45 ${i+6} L50 ${i-4} L55 ${i+6} Z`,"#237a3d",1.8);St("M20 62 Q20 87 50 87 Q80 87 80 62 Z","#e6f0a0",2.4,60,90),St("M26 64 Q50 78 74 64 L70 76 Q50 84 30 76 Z","#a83248",0),ne(50,77,12,5,"#ff7d92"),St("M14 58 Q14 42 32 43 Q50 48 68 43 Q86 42 86 58 Q86 71 72 69 Q50 64 28 69 Q14 71 14 58 Z","#45bd5e",2.6,40,74);for(let i of[22,31,40,60,69,78])St(`M${i-3.4} ${68-Math.abs(i-50)*-.02} l3.400 7.500 l3.400 -7.500 Z`,"#ffffff",1.7);ne(37,50,3,2.3,"#1d4a2a",.3),ne(63,50,3,2.3,"#1d4a2a",-.3),ne(18,52,0,0,"#000"),ne(23,58,4,3,"rgba(180,255,170,.5)"),ne(77,58,4,3,"rgba(180,255,170,.5)"),hn(32,26,9.4,"#e0a010",2,.4,"#2f9447"),hn(68,26,9.4,"#e0a010",-2,.4,"#2f9447"),Ge(24,14,5,2.4)},beto(){St("M16 100 Q18 84 48 84 Q80 84 82 100 Z","#fbfbf6",2.4,82,106),St("M40 85 L48 100 L56 85 Z","#e8424f",2),Gt("M34 85 L43 100 M62 85 L53 100",be,2),Vt(70,92,4.6,4.6,"#e8323c",1.8),ne(70,91,2,1.6,"#ff8a90"),Vt(46,56,32,32,"#f58ab5",2.6),ms("M14 56 a32 32 0 1 0 64 0 a32 32 0 1 0 -64 0",()=>ne(50,86,27,16,"#ffd6e4")),mt.beginPath(),mt.ellipse(46,56,32,32,0,0,Jn),er(null,2.6),St("M42 74 Q62 84 86 78 Q92 82 84 85 Q58 91 42 80 Z","#ffd6e4",2.2,72,90),St("M40 68 Q46 56 62 60 Q82 66 93 71 Q98 76 91 79 Q66 82 46 77 Q39 75 40 68 Z","#f796bd",2.4,56,84),Ge(66,65.5,10,2,.22,.6),Gt("M36 72 Q32 70 30 66",be,2.4),ne(29,74,5.5,3.4,"#ff5f96"),hn(33,53,8.4,"#2a6fd0",1.6,.36,"#e2719f"),hn(62,52,8.4,"#2a6fd0",1.6,.36,"#e2719f"),Gt("M23 41 Q31 36 40 41","#7a2748",3.2),Gt("M55 39 Q63 34 71 40","#7a2748",3.2),St("M20 32 Q18 8 32 7 Q46 12 60 6 Q76 8 74 31 Z","#fbfbf6",2.6,2,40),St("M19.500 23 Q46 31 74.500 22 L74 32 Q46 40 20 33 Z","#1d2a4f",2),St("M3 32 Q24 38 46 37 Q74 37 92 28 Q98 33 88 38 Q66 47 44 46 Q18 46 5 38 Q0 34 3 32 Z","#fbfbf6",2.6,28,50),St("M69 27 Q78 14 80 9 Q84 20 76 29 Z","#ff5fa0",2)}};function _d(i,t,e){vd(i,e),md[t]&&md[t](),mt.restore()}function gd(i,t,e,n,s){let r=i.length,a=[t,e-s],o=[];for(let l=0;l<=r;l++)o.push(t-n+2*n*(.5-.5*Math.cos(l/r*Math.PI)));for(let l=0;l<r;l++){let c=o[l],h=o[l+1],f=t+(c-t)*.93,u=t+(h-t)*.93,d=(c+h)/2;St(`M${a[0]} ${a[1]} C${f} ${a[1]+s*.12} ${c} ${e-s*.4} ${c} ${e} Q${d} ${e-6} ${h} ${e} C${h} ${e-s*.4} ${u} ${a[1]+s*.12} ${a[0]} ${a[1]} Z`,i[l],2.2,e-s,e+8)}}var xd={cafe(){Vt(50,84,36,9,"#ffffff",2.8),St("M26 36 L32 78 Q34 86 50 86 Q66 86 68 78 L74 36 Z","#f6e2cb",0),St("M27.500 46 L32 78 Q34 86 50 86 Q66 86 68 78 L72.500 46 Z","#7a4022",0,40,92),ne(50,46,22.5,5,"#d9a06e"),Gt("M36 52 L39 80 M45 53 L46 83 M55 53 L54 83 M64 52 L61 80","rgba(255,236,215,.55)",2.6),St("M26 36 L32 78 Q34 86 50 86 Q66 86 68 78 L74 36",null,3),Vt(50,36,24,5.5,null,3);for(let i of[38,50,62]){let t=`M${i} 29 q-7 -6 0 -12 q6 -5 1 -11`;Gt(t,be,6.4),Gt(t,"#ffffff",3.4)}},termica(){Gt("M28 34 Q8 34 10 56 Q12 76 28 74",be,9),Gt("M28 34 Q8 34 10 56 Q12 76 28 74","#4a5060",4.4),St("M28 38 H76 V84 Q76 94 52 94 Q28 94 28 84 Z","#e0343f",3,30,100),St("M28 58 Q52 64 76 58 V69 Q52 75 28 69 Z","#ffd02e",2.4),St("M28 38 Q30 26 52 26 L78 26 L90 22 L86 32 L76 38 Q52 44 28 38 Z","#dfe5ec",3,20,46),St("M38 26 L40 10 Q52 5 64 10 L66 26 Q52 31 38 26 Z","#2b2f3a",2.8),Ge(37,50,3,6,.05,.6),Ge(37,80,3,5,.05,.5),Ge(47,14,4,1.8,0,.4),mt.font="900 17px sans-serif",mt.textAlign="center",mt.lineWidth=4,mt.strokeStyle=be,mt.strokeText("\xD73",57,89),mt.fillStyle="#fff",mt.fillText("\xD73",57,89)},chinelo(){mt.translate(50,50),mt.rotate(.6),mt.translate(-50,-50);let i="M50 6 C72 6 78 28 72 48 C68 62 70 72 67 82 C63 97 37 97 33 82 C30 72 32 62 28 48 C22 28 28 6 50 6 Z";mt.save(),mt.translate(4,4),St(i,"#1f7fd6",3),mt.restore(),St(i,"#35c4ff",3,0,110),Gt("M38 78 Q50 84 62 78 M37 71 Q50 77 63 71","rgba(255,255,255,.55)",2.4);for(let t of["M50 24 Q34 34 31 58","M50 24 Q66 34 69 58"])Gt(t,be,11.5),Gt(t,"#ff3d4f",7);Vt(50,23,5.4,5.4,"#ffd02e",2.4),Ge(38,17,5,2.6)},coco(){Vt(50,53,38,37,"#7a4a28",3),ms("M12 53 a38 37 0 1 0 76 0 a38 37 0 1 0 -76 0",()=>{Gt("M10 40 Q30 20 60 14 M8 58 Q20 34 52 24 M12 74 Q18 52 34 42 M92 44 Q84 28 68 20 M94 60 Q90 44 78 34 M30 92 Q22 82 22 72 M72 92 Q84 82 86 68","#a87443",2.6)});for(let[i,t]of[[41,50],[60,50],[50,65]])ne(i,t,6,7,"#2f1a0e"),Ge(i-1.6,t-2.4,1.6,1.8,0,.5);Gt("M50 16 Q46 8 38 7 M52 16 Q54 7 60 5 M55 17 Q62 11 69 12","#5a3418",3),Ge(32,32,9,5)},jaca(){St("M6 84 Q8 74 26 77 Q50 72 74 77 Q95 74 94 85 Q92 95 70 92 Q50 98 30 93 Q8 95 6 84 Z","#ffc52e",2.8,72,100),Gt("M50 14 Q50 6 58 3",be,9),Gt("M50 14 Q50 6 58 3","#7d5a2c",4.6);let i="";for(let t=0;t<44;t++){let e=t/44*Jn,n=t%2?1:1.13;i+=(t?"L":"M")+(50+Math.cos(e)*33*n).toFixed(1)+" "+(48+Math.sin(e)*35*n).toFixed(1)}St(i+"Z","#a9b52e",2.8,10,90);for(let t=0;t<6;t++)for(let e=0;e<6;e++){let n=22+e*11+t%2*5.5,s=24+t*10;((n-50)/28)**2+((s-48)/30)**2<1&&St(`M${n-3.6} ${s+3} L${n} ${s-3.6} L${n+3.6} ${s+3} Z`,"#d3dc55",1.2)}St("M40 40 Q56 30 66 48 Q70 66 56 71 Q42 70 38 56 Q36 46 40 40 Z","#ffdf6b",2.4);for(let[t,e]of[[48,46],[58,50],[49,59],[58,63]])Vt(t,e,5,6,"#ff9f1a",1.6)},guarda(){Gt("M50 40 V92",be,8),Gt("M50 40 V92","#fdf6e4",4),Vt(50,91,17,5,"#e9d6a6",2.6),gd(["#ff5a4a","#ffe23d","#ff5a4a","#ffe23d","#ff5a4a"],50,56,43,44),Vt(50,11,4.4,4.4,"#ffe23d",2.2),Ge(33,28,7,3.6,-.8)},frevo(){mt.translate(50,50),mt.rotate(.28),mt.translate(-50,-50),Gt("M50 40 V84 Q50 94 59 92 Q64 90 62 84",be,8),Gt("M50 40 V84 Q50 94 59 92 Q64 90 62 84","#ffd02e",4),gd(["#3ddc6b","#ff3d4f","#ffd02e","#2f9bff","#ff3d4f"],50,60,38,40);for(let[i,t]of[["M50 18 Q38 4 26 14","#ff7fd0"],["M50 18 Q62 2 74 13","#2f9bff"],["M50 18 Q48 8 53 3","#3ddc6b"]])Gt(i,be,5.6),Gt(i,t,3);Vt(50,19,4,4,"#ffd02e",2),Ge(36,33,6,3,-.8)},pamonha(){St("M8 72 Q16 54 42 56 Q70 54 78 70 Q72 92 44 92 Q16 92 8 72 Z","#9fd04a",2.8,52,96),Gt("M12 72 Q40 60 74 68 M12 78 Q40 70 74 76 M20 86 Q42 80 66 84","#6f9c2a",2.4),St("M38 56 Q46 74 40 92 L48 92 Q54 74 46 56 Z","#f7efcf",2.2),St("M8 72 L0 62 Q2 80 8 84 Z","#86ba35",2.4),St("M30 44 L46 36 L66 10 Q80 16 82 44 Q80 56 74 58 L48 52 L34 54 Z","#ff5a4a",3,8,62),Vt(74,34,8.5,25,"#ffd02e",3,-.12),Vt(74,34,4.6,17,"#7a2a20",0,-.12),St("M30 42 L22 45 L25 57 L34 55 Z","#5a6270",2.6);for(let i of["M87 24 Q92 32 89 42","M93 16 Q101 31 96 49"])Gt(i,be,3.4)},apagao(){for(let i of[-1,1])Gt(`M${50+i*40} 20 l${i*6} -5 M${50+i*43} 40 h${i*6} M${50+i*39} 60 l${i*6} 5`,be,3.4);St("M36 72 Q35 62 26 54 Q14 42 20 25 Q28 6 50 6 Q72 6 80 25 Q86 42 74 54 Q65 62 64 72 Z","#3d4560",3,0,84),St("M36 72 H64 V84 Q62 94 50 95 Q38 94 36 84 Z","#c9ced8",2.8,70,98),Gt("M36 78 H64 M37 85 H63",be,2.2),St("M54 16 L36 42 H48 L43 64 L65 34 H52 L60 16 Z","#ffd02e",2.8),Ge(31,24,4,8,.5,.5)}};function yd(i,t,e){vd(i,e),xd[t]&&xd[t](),mt.restore()}var le=(i,t,e)=>{let n=document.createElement(i);return t&&(n.className=t),e!==void 0&&(n.innerHTML=e),n},Kn=i=>String(i==null?"":i).replace(/[&<>"']/g,t=>"&#"+t.charCodeAt(0)+";"),$2=i=>Rn.find(t=>t.id===i)||Rn[0],Md=i=>{if(i==null||!isFinite(i))return"--";let t=Math.floor(i/60),e=i-t*60;return t+":"+(e<10?"0":"")+e.toFixed(1).replace(".",",")},bd=["#ffcf26","#e6ecf5","#ff9d57"],Z2=["#19e0d2","#ffcf26","#ff4fb0"],vn="#2a1243",Sd={};function wd(i,t,e){let n=i+t+e,s=Sd[n];if(!s){s=Sd[n]=document.createElement("canvas"),s.width=s.height=e;let r=s.getContext("2d");try{(i==="p"?_d:yd)(r,t,e)}catch(a){console.warn("desenho",t,a)}}return s}function Ho(i,t,e){let n=document.createElement("canvas");return n.width=n.height=e,t&&n.getContext("2d").drawImage(wd(i,t,e),0,0),n}function Q2(){let i=(e,n,s)=>{let r="";for(let a=0;a<8;a++){let o=a*Math.PI/4;r+=`<circle cx="${(Math.cos(o)*s*.66).toFixed(1)}" cy="${(Math.sin(o)*s*.66).toFixed(1)}" r="${(s*.17).toFixed(1)}" fill="#fff" stroke="${vn}" stroke-width="4"/>`}return`<g transform="translate(${e} ${n})"><circle r="${s+7}" fill="${vn}"/><circle r="${s}" fill="#b9c6d8"/><circle r="${s*.86}" fill="#6f7f98"/><g class="wh">${r}</g><circle r="${s*.43}" fill="#d9e2ee" stroke="${vn}" stroke-width="6"/><circle r="${s*.17}" fill="${vn}"/></g>`},t=(e,n,s,r,a,o)=>`<text x="${n}" y="${s}" font-family="Lilita" font-size="${r}" textLength="${o}" lengthAdjust="spacingAndGlyphs" fill="${vn}" stroke="${vn}" stroke-width="40" stroke-linejoin="round" transform="translate(0 12)">${e}</text><text x="${n}" y="${s}" font-family="Lilita" font-size="${r}" textLength="${o}" lengthAdjust="spacingAndGlyphs" fill="${a}" stroke="${vn}" stroke-width="22" stroke-linejoin="round" paint-order="stroke">${e}</text>`;return`<svg viewBox="0 0 1000 476"><g class="cart"><g transform="translate(26 6) rotate(9)">
  <path d="M-8 318 L836 318 L872 350 L836 384 L-8 384 Z" fill="${vn}" stroke="${vn}" stroke-width="16" stroke-linejoin="round"/>
  <path d="M-8 318 L836 318 L872 350 L836 384 L-8 384 Z" fill="#e39a4a"/><path d="M-8 318 L836 318 L854 334 L-8 334 Z" fill="#ffc479"/>
  <path d="M40 358 h190 M300 362 h250 M610 356 h150" stroke="#b46d28" stroke-width="6" stroke-linecap="round"/>
  <g fill="${vn}"><circle cx="24" cy="346" r="7"/><circle cx="804" cy="350" r="7"/></g>
  ${t("LADEIRA",26,168,196,"#ffcf26",690)}${t("ABAIXO",140,312,172,"#ff4b3e",610)}
  <path d="M790 316 q-8 -84 52 -100" fill="none" stroke="${vn}" stroke-width="22" stroke-linecap="round"/><path d="M790 316 q-8 -84 52 -100" fill="none" stroke="#12b8b0" stroke-width="9" stroke-linecap="round"/>
  ${i(120,396,50)}${i(716,396,50)}</g></g></svg>`}var qi=(i,t)=>{let e="";for(let n=0;n<i;n++)e+=t(n);return e},J2={orla:`<rect width="276" height="175" fill="#56cdf2"/><circle cx="222" cy="34" r="19" fill="#ffe066"/><path d="M0 78h276v60H0z" fill="#1494cf"/><path d="M0 92q20 -8 40 0t40 0 40 0 40 0 40 0 40 0 40 0" stroke="#fff" stroke-width="3" fill="none" opacity=".7"/><path d="M0 138V52Q46 18 104 62L160 138z" fill="#2c9e57"/>${qi(9,i=>`<rect x="${8+i%4*27+(i>3?10:0)}" y="${66+Math.floor(i/4)*25}" width="23" height="21" fill="${["#ff5a4d","#ffcf26","#ff7fb8","#fff4d9","#19c2b8"][i%5]}" stroke="#2a1243" stroke-width="2.5"/><rect x="${15+i%4*27+(i>3?10:0)}" y="${72+Math.floor(i/4)*25}" width="8" height="8" fill="#2a1243"/>`)}<path d="M100 175Q150 112 276 118V175z" fill="#5b5470"/><path d="M150 160Q190 134 262 134" stroke="#fff" stroke-width="4" stroke-dasharray="14 10" fill="none"/>`,arraial:`<rect width="276" height="175" fill="#ff8d3a"/><rect width="276" height="60" fill="#e5447a"/><rect y="52" width="276" height="34" fill="#ff6a4d"/><circle cx="138" cy="104" r="34" fill="#ffe28c"/><path d="M0 110q70 -26 140 0t136 0v65H0z" fill="#7a3b1e"/><path d="M0 14Q70 44 138 18T276 14" stroke="#2a1243" stroke-width="3" fill="none"/>${qi(10,i=>{let t=12+i*27,e=24+Math.sin(i*.7)*7;return`<path d="M${t} ${e}h18v24l-9 -8 -9 8z" fill="${["#ffcf26","#19c2b8","#fff","#ff4b3e","#3ddc6b"][i%5]}"/>`})}<path d="M46 134l14 -34 6 14 10 -22 12 42z" fill="#ffcf26"/><path d="M54 134l9 -18 5 8 6 -12 7 22z" fill="#ff4b3e"/><path d="M40 136h54" stroke="#3b1a0c" stroke-width="7" stroke-linecap="round"/><g transform="translate(206 86)"><path d="M0 -36Q27 -30 25 -5L11 20H-11L-25 -5Q-27 -30 0 -36z" fill="#19c2b8" stroke="#2a1243" stroke-width="3"/><path d="M0 -36Q9 -20 6 20H-6Q-9 -20 0 -36z" fill="#ffcf26"/></g>`,mata:`<rect width="276" height="175" fill="#0c2c45"/><circle cx="60" cy="34" r="16" fill="#d6fff1"/>${qi(7,i=>`<path d="M${i*44-6} 150V${54+i%3*12}" stroke="#0a1b2c" stroke-width="13"/><path d="M${i*44-40} ${70+i%3*12}q34 -48 68 0q-34 -14 -68 0z" fill="${i%2?"#0f6b57":"#118a63"}"/>`)}<path d="M0 142q70 -18 138 0t138 0v33H0z" fill="#0a5148"/>${qi(5,i=>`<g transform="translate(${26+i*56} ${140-i%2*14})"><path d="M-4 0h8v-16h-8z" fill="#d6fff1"/><path d="M-18 -14Q0 -44 18 -14z" fill="${["#ff4fb0","#19e0d2","#ffcf26"][i%3]}"/></g>`)}${qi(16,i=>`<circle cx="${i*67%270}" cy="${20+i*41%100}" r="${2+i%2}" fill="#c9ff6b"/>`)}`,marginal:`<rect width="276" height="175" fill="#1d1145"/>${qi(8,i=>`<rect x="${i*36-4}" y="${26+i*37%48}" width="32" height="130" fill="${i%2?"#34206e":"#281a58"}"/>${qi(6,t=>`<rect x="${i*36+2+t%2*12}" y="${88+Math.floor(t/2)*13}" width="7" height="7" fill="${(i+t)%3?"#ffcf26":"#ff4fb0"}"/>`)}`)}<rect x="30" y="40" width="62" height="26" rx="5" fill="#1d1145" stroke="#19e0d2" stroke-width="4"/><path d="M42 53h38" stroke="#19e0d2" stroke-width="5"/><circle cx="196" cy="52" r="17" fill="none" stroke="#ff4fb0" stroke-width="5"/><path d="M0 122Q138 96 276 122V138Q138 112 0 138z" fill="#6c5a98"/><path d="M0 175V148Q138 122 276 148V175z" fill="#120a30"/><path d="M30 160q100 -20 216 -4" stroke="#b14dff" stroke-width="5" fill="none"/>${qi(14,i=>`<path d="M${i*53%276} ${i*31%120}l-6 18" stroke="#a9c8ff" stroke-width="2" opacity=".6"/>`)}`},Vo="";{for(let i=0;i<46;i++){let t=i/46*Math.PI*2+Math.sin(i*7)*.05,e=300+i*97%110,n=.008+i*53%10/900,s=(r,a)=>`${(500+Math.cos(r)*a).toFixed(0)} ${(500+Math.sin(r)*a).toFixed(0)}`;Vo+=`M${s(t,e)}L${s(t-n,760)}L${s(t+n,760)}Z`}Vo=`<svg viewBox="0 0 1000 1000" preserveAspectRatio="none"><path d="${Vo}" fill="#fff"/></svg>`}function Ed(i){let t={},e=(L,I)=>(t[L]||[]).forEach(P=>P(I)),n=le("div","scr lobby"),s=le("div","scr race"),r=le("div","scr res");i.appendChild(s),i.appendChild(n),i.appendChild(r);let a=10,o=1920,l=1080,c=null,h=[],f=0;function u(){o=window.innerWidth,l=window.innerHeight,a=Math.min(o/192,l/108),document.documentElement.style.fontSize=a+"px",w&&k()}function d(L){c!==L&&(c=L,n.classList.toggle("on",L==="lobby"),s.classList.toggle("on",L==="race"),r.classList.toggle("on",L==="results"))}function m(L){h.length&&(h[f]&&h[f].classList.remove("foc"),f=L,h[f].classList.add("foc"))}function x(L,I){h.forEach(P=>P.classList.remove("foc")),h=L,f=0,m(I)}function g(L,I){let P=Z=>{let ct=Z.getBoundingClientRect();return[ct.left+ct.width/2,ct.top+ct.height/2]},V=P(h[f]),X=1e9,$=-1;h.forEach((Z,ct)=>{if(ct===f)return;let ht=P(Z),Tt=ht[0]-V[0],z=ht[1]-V[1],rt=Tt*L+z*I,j=Math.abs(Tt*I)+Math.abs(z*L);if(rt>4){let ot=rt+j*2;ot<X&&(X=ot,$=ct)}}),$>=0&&(m($),e("click"))}let p=L=>{e("click"),L._go()};function S(L,I){return L._go=I,L.addEventListener("click",()=>{let P=h.indexOf(L);P>=0&&m(P),p(L)}),L}window.addEventListener("keydown",L=>{if(c!=="lobby"&&c!=="results"||!h.length)return;let I=L.key||"",P=L.keyCode;if(I==="ArrowLeft"||P===37)g(-1,0);else if(I==="ArrowRight"||P===39)g(1,0);else if(I==="ArrowUp"||P===38)g(0,-1);else if(I==="ArrowDown"||P===40)g(0,1);else if((I==="Enter"||P===13)&&!L.repeat)p(h[f]);else return;L.preventDefault()});let v=null;function y(){n.innerHTML="",v={sig:{},tr:{},pc:[]},n.appendChild(le("div","logo",Q2()));let L=le("div","entry","<h2>Aponte a c\xE2mera do celular</h2>");v.qr=le("div","qr"),v.or=le("div","or","ou digite no celular"),v.url=le("div","url"),v.code=le("div","code"),[v.qr,v.or,v.url,v.code].forEach(X=>L.appendChild(X)),n.appendChild(L);let I=le("div","trk");ln.forEach(X=>{let $=S(le("div","tc",`<svg viewBox="0 0 276 175" preserveAspectRatio="xMidYMid slice">${J2[X.id]||""}</svg><div class="nm">${Kn(X.name)}</div>`),()=>e("track",X.id));v.tr[X.id]=$,I.appendChild($)}),n.appendChild(I);let P=le("div","btns");v.start=S(le("div","btn","Come\xE7ar"),()=>{v.start.classList.contains("off")||e("start")}),v.solo=S(le("div","btn alt meio","Jogar s\xF3"),()=>e("solo")),v.menu=S(le("div","btn alt meio","Outros jogos"),()=>{location.href="/"}),P.appendChild(v.start),P.appendChild(v.solo),P.appendChild(v.menu),n.appendChild(P);let V=le("div","pls");for(let X=0;X<8;X++){let $=le("div","pc");v.pc.push($),V.appendChild($)}n.appendChild(V)}let b=(L,I,P,V)=>{L[I]!==P&&(L[I]=P,V(P))};function M(L){v||y();let I=c!=="lobby",P=v.sig,V=v.had;v.had=(L.players||[]).length,d("lobby"),w=null,b(P,"qr",L.qr||"",Z=>{v.qr.innerHTML=/^data:|^https?:/.test(Z)?`<img src="${Z}">`:Z}),b(P,"url",L.urls&&L.urls[0]||"",Z=>{v.url.textContent=Z.replace(/^https?:\/\//,"").replace(/[?#].*$/,"").replace(/\/$/,""),v.or.style.visibility=Z?"":"hidden"}),b(P,"code",L.code||"",Z=>{v.code.innerHTML=String(Z).split("").map(ct=>`<b>${Kn(ct)}</b>`).join("")}),b(P,"track",L.track,Z=>{for(let ct in v.tr)v.tr[ct].classList.toggle("sel",ct===Z)});let X=L.players||[],$=X.filter(Z=>Z.ready).length;b(P,"btn",X.length+"/"+$,()=>{v.start.classList.toggle("off",!X.length),v.start.textContent=X.length?"Come\xE7ar":"Esperando jogadores",v.start.style.fontSize=X.length?"":"3.6rem"});for(let Z=0;Z<8;Z++){let ct=X[Z],ht=v.pc[Z];b(P,"id"+Z,ct?"p"+ct.pid:Z===X.length?"next":"",Tt=>{ht.className="pc",ct&&(ht.offsetWidth,ht.className="pc in"),ht.innerHTML=ct?"":Tt==="next"?'<div class="e">Entre<br>agora</div>':"",P["b"+Z]=null}),ct&&b(P,"b"+Z,[ct.name,ct.char,ct.ready,ct.color].join("|"),()=>{ht.innerHTML=`<div class="bg" style="background:${ct.color||zr[Z]}"></div>`,ct.char&&ht.appendChild(Ho("p",ct.char,256)),ht.insertAdjacentHTML("beforeend",`<div class="n">${Kn(ct.name)}</div><div class="c">${ct.char?Kn($2(ct.char).name):"escolhendo\u2026"}</div>${ct.ready?'<div class="ok">Pronto</div>':""}`)})}I?x(ln.map(Z=>v.tr[Z.id]).concat([v.start,v.solo,v.menu]),X.length?ln.length:ln.length+1):!V&&X.length&&f===ln.length+1&&m(ln.length)}let w=null,T={},_=null,E=null,A=0;function U(L){d("race"),x([],0),s.innerHTML="",T={},w=L,L.views.forEach(V=>{let X=le("div","v"),$={v:V,el:X,s:{},laps:L.laps},Z=(ct,ht,Tt)=>{$[ct]=le("div",ht,Tt),X.appendChild($[ct])};Z("dk","dk","<b>Faltou luz!</b>"),Z("sl","sl",Vo),L.views.length>1&&Z("bd","bd"),Z("pl","pl"),L.views.length>1&&Z("who","who",`<s style="background:${V.color}"></s><b>${Kn(V.name)}</b>`),Z("it","it"),$.ic=Ho("i",null,192),$.it.appendChild($.ic),$.us=le("u","","<b></b>"),$.us.style.display="none",$.it.appendChild($.us),Z("lp","lp","<span>VOLTA</span><b></b>"),Z("tm","tm"),Z("dr","dr",Z2.map(ct=>`<p><q style="background:${ct}"></q></p>`).join("")),Z("wr","wr","<b>Contram\xE3o</b>"),Z("ts","ts"),Z("fl","fl"),Z("dn","dn"),s.appendChild(X),T[V.pid]=$});let I=le("div","mm"),P=document.createElement("canvas");I.appendChild(P),s.appendChild(I),_={box:I,c:P},E=le("div","ct"),s.appendChild(E),k()}function k(){let L=w.views,I=L.length;for(let st in T){let Et=T[st],ft=Et.v,bt=Et.el.style,Ct=ft.w*o,Ft=ft.h*l;bt.left=ft.x*100+"%",bt.top=ft.y*100+"%",bt.width=ft.w*100+"%",bt.height=ft.h*100+"%",bt.fontSize=Math.min(Ct/(I>4?72:138),Ft/(I>4?66:78),a)+"px",Et.el.classList.toggle("r",I>1&&ft.x+ft.w/2>.5+.001),Et.tm.style.display=I>4?"none":""}let P=25*a,V,X,$=null,Z=Math.round(1/L[0].w),ct=Math.round(1/L[0].h);if(I>1&&Z*ct>I)for(let st=0;st<ct;st++)for(let Et=0;Et<Z;Et++){let ft=(Et+.5)/Z,bt=(st+.5)/ct;L.some(Ct=>ft>Ct.x&&ft<Ct.x+Ct.w&&bt>Ct.y&&bt<Ct.y+Ct.h)||($=[ft,bt])}$?(P=Math.min(o/Z,l/ct)*.82,V=$[0]*o-P/2,X=$[1]*l-P/2):I===1?(V=o-P-4*a,X=l-P-4*a):Z===1?(P=23*a,V=o-P-3*a,X=l/2-P/2):ct===1?(V=o/2-P/2,X=l-P-3*a):(P=19*a,V=o/2-P/2,X=l/2-P/2);let ht=_.box.style;ht.left=V+"px",ht.top=X+"px",ht.width=ht.height=P+"px";let Tt=w.track&&w.track.samples;if(!Tt)return;let z=_.px=Math.round(P);_.c.width=_.c.height=z;let rt=1e9,j=-1e9,ot=1e9,tt=-1e9;for(let st of Tt)rt=Math.min(rt,st.x),j=Math.max(j,st.x),ot=Math.min(ot,st.z),tt=Math.max(tt,st.z);let pt=z*.78/Math.max(j-rt,tt-ot);_.f=(st,Et)=>[z/2+(st-(rt+j)/2)*pt,z/2+(Et-(ot+tt)/2)*pt];let _t=_.bg=document.createElement("canvas");_t.width=_t.height=z;let R=_t.getContext("2d");R.fillStyle="rgba(42,18,67,.6)";let C=z*.14;R.beginPath(),R.moveTo(C,0),R.arcTo(z,0,z,z,C),R.arcTo(z,z,0,z,C),R.arcTo(0,z,0,0,C),R.arcTo(0,0,z,0,C),R.fill(),R.lineJoin="round";let q=(st,Et)=>{R.beginPath(),Tt.forEach((ft,bt)=>{let Ct=_.f(ft.x,ft.z);bt?R.lineTo(Ct[0],Ct[1]):R.moveTo(Ct[0],Ct[1])}),R.closePath(),R.lineWidth=st,R.strokeStyle=Et,R.stroke()};q(z*.062,vn),q(z*.036,"#fff");let lt=Tt[0],at=_.f(lt.x,lt.z);R.save(),R.translate(at[0],at[1]),R.rotate(-lt.heading),R.fillStyle="#ff4b3e",R.fillRect(-z*.04,-z*.011,z*.08,z*.022),R.restore(),_.g=_.c.getContext("2d"),_.g.drawImage(_t,0,0),_.t=0}function D(L){if(!_||!_.g)return;let I=performance.now();if(I-_.t<80)return;_.t=I;let P=_.g,V=_.px;P.clearRect(0,0,V,V),P.drawImage(_.bg,0,0);for(let X=0;X<2;X++)for(let $ of L){if(!!$.human!=!!X)continue;let Z=_.f($.x,$.z);P.beginPath(),P.arc(Z[0],Z[1],V*(X?.045:.027),0,7),P.fillStyle=$.color,P.fill(),P.lineWidth=V*(X?.016:.01),P.strokeStyle=X?"#fff":vn,P.stroke()}}let F=(L,I)=>{let P=L.ic.getContext("2d");P.clearRect(0,0,192,192),I&&P.drawImage(wd("i",I,192),0,0)},G=Object.keys(Du);function Y(L,I){let P=T[L];if(!P)return;let V=P.s;if(b(V,"place",I.place,X=>{P.pl.innerHTML=X+"<i>\xBA</i>",P.pl.style.color=bd[X-1]||"#fff",P.pl.className="pl",P.pl.offsetWidth,P.pl.className="pl pop"}),b(V,"lap",Math.max(1,Math.min(I.lap||1,I.laps||P.laps)),X=>{P.lp.lastChild.innerHTML=X+"<em> / "+(I.laps||P.laps)+"</em>"}),w.views.length<=4&&b(V,"time",I.time===void 0?"":Md(Math.floor(I.time*(w.views.length>1?1:10))/(w.views.length>1?1:10)).replace(w.views.length>1?/,\d$/:/$^/,""),X=>{P.tm.textContent=X}),I.roll){let X=performance.now();b(V,"item","*",()=>{P.it.className="it rl",P.us.style.display="none"}),(!P.rt||X-P.rt>110)&&(P.rt=X,F(P,G[A++%G.length]))}else b(V,"item",I.item||"",X=>{F(P,X),P.it.className="it"+(X?" full":""),X&&(P.it.offsetWidth,P.it.className="it full pop"),V.uses=-1}),b(V,"uses",I.item?I.uses||1:0,X=>{P.us.style.display=X>1?"":"none",P.us.firstChild.textContent=X});b(V,"level",I.level||0,X=>{P.dr.className="dr"+(X?" on":"");for(let $=0;$<3;$++)P.dr.children[$].className=$<X?"f":""}),b(V,"wrong",!!I.wrong&&!I.done,X=>{P.wr.className="wr"+(X?" on":"")}),b(V,"boost",Math.round(Math.min(1,I.boost||0)*4)/4||(I.speedN>1.12?.25:0),X=>{P.sl.style.opacity=X*.6,P.sl.className="sl"+(X?" on":"")}),b(V,"dark",!!I.dark,X=>{P.dk.style.opacity=X?1:0}),b(V,"done",!!I.done,X=>{P.dn.innerHTML=X?"<b>Chegou!</b>":""})}function J(L){E&&(E.innerHTML=L==null?"":L>0?`<div class="sg"><b>${L}</b></div>`:'<div class="go">Desce!</div>')}function Q(L,I,P){let V=T[L];V&&(clearTimeout(V.tt),V.ts.className="ts "+(P||""),V.ts.innerHTML=`<b>${Kn(I)}</b>`,V.tt=setTimeout(()=>{V.ts.innerHTML=""},1750))}function N(L){let I=T[L];I&&(I.fl.innerHTML="<b>\xDAltima volta!</b>",setTimeout(()=>{I.fl.innerHTML=""},2450))}function H(L){d("results"),w=null,r.innerHTML="";let I=L.list.slice().sort((j,ot)=>j.place-ot.place),P=L.track&&(L.track.id||L.track),V=ln.find(j=>j.id===P);r.appendChild(le("h1","",I[0]?Kn(I[0].name)+" venceu!":"Resultado")),V&&r.appendChild(le("h3","",Kn(V.name)));let X=le("div","pod"),$=[34,24,17],Z=[31.5,1,62],ct=[.9,.5,.15];I.slice(0,3).forEach((j,ot)=>{let tt=le("div","pd");tt.style.left=Z[ot]+"rem",tt.style.animationDelay=ct[ot]+"s",tt.appendChild(Ho("p",j.char,384)),tt.appendChild(le("div","bx",`<b>${ot+1}\xBA</b><span>${Kn(j.name)}</span>`)),tt.lastChild.style.cssText=`height:${$[ot]}rem;background:${bd[ot]}`,X.appendChild(tt)}),r.appendChild(X);let ht=le("div","tb");I.forEach((j,ot)=>{let tt=le("div","rw"+(j.human?" h":""),`<div class="p">${j.place}\xBA</div>`);tt.style.animationDelay=.25+ot*.07+"s",tt.appendChild(Ho("p",j.char,128)),tt.insertAdjacentHTML("beforeend",`<div class="st" style="background:${j.human?j.color||zr[0]:"transparent"}"></div><div class="nn">${Kn(j.name)}</div><div class="ti">${Md(j.time)}</div><div class="pt">${j.points===void 0?"":j.points+(j.points===1?" pt":" pts")}</div>`),ht.appendChild(tt)}),r.appendChild(ht);let Tt=le("div","rb"),z=S(le("div","btn","Correr de novo"),()=>e("again")),rt=S(le("div","btn alt","Trocar pista"),()=>e("lobby"));rt.style.cssText="font-size:3.4rem;line-height:7rem",Tt.appendChild(z),Tt.appendChild(rt),r.appendChild(Tt),x([z,rt],0)}return window.addEventListener("resize",u),u(),{lobby:M,race:U,hud:Y,minimap:D,count:J,toast:Q,final:N,results:H,hideAll(){d(null),x([],0)},on(L,I){(t[L]=t[L]||[]).push(I)}}}var wi=new URLSearchParams(location.search),tv=navigator.userAgent,Kr=/Tizen|Web0S|WebOS|SMART-?TV|SmartTV|BRAVIA|AFT[A-Z]|GoogleTV|Android TV|CrKey|HbbTV|VIDAA|Roku/i.test(tv),Yi=wi.has("q")?Math.max(0,Math.min(2,+wi.get("q")||0)):Kr?0:2,Ei=Yi===0;Wc(Ei);var ev=window.devicePixelRatio||1,Pd=()=>Math.min(Kr?1080:1440,Math.round(innerHeight*ev)),qo=wi.has("s")?+wi.get("s"):0,Go=Kr?[1080,900,720,600]:[1440,1080,900,720,600],xs=Math.max(Go[Kr?0:1],720),$i=wi.get("fps")==="30",nv=document.getElementById("gl"),de=new Er({canvas:nv,antialias:wi.get("aa")!=="0"&&(Ei||Yi<2),powerPreference:"high-performance",stencil:!1});Ei&&(qt.tonemapping_pars_fragment=qt.tonemapping_pars_fragment.replace("vec3 CustomToneMapping( vec3 color ) { return color; }","vec3 CustomToneMapping( vec3 x ) { x *= toneMappingExposure; return clamp( ( x * ( 2.51 * x + 0.03 ) ) / ( x * ( 2.43 * x + 0.59 ) + 0.14 ), 0.0, 1.0 ); }"));de.toneMapping=Ei?Dc:Lc;de.toneMappingExposure=Ei?.98:1.12;de.setPixelRatio(1);de.setScissorTest(!1);de.autoClear=!1;de.info.autoReset=!1;var ir=Yi===2&&de.capabilities.isWebGL2?new Co(de):null,Zr=!!ir,jn=dd(),he=pd(),Ie=Ed(document.getElementById("ui")),ti=(i,t,e)=>i<t?t:i>e?e:i,oh=i=>Math.atan2(Math.sin(i),Math.cos(i)),nr=(i,t,e,n)=>i+(t-i)*(1-Math.exp(-e*n)),Se=new Map,Wo=new Map,iv=[12,9,7,5,4,3,2,1],fe="lobby",ei=ln[0].id,Id=null,xt=null,Zo=null,hh=null;function Ld(i,t,e){let n=t.filter(p=>p.pid).length,s=Math.min(Yi,n>4?0:n>2?1:2);xt&&rv(xt.id===i&&xt.wq===s);let r=t.filter(p=>p.pid).length,a=Math.min(Yi,r>4?0:r>2?1:2),o=new Qs,l=hh;hh=null;let c=l?l.track:new bo(Bo[i]),h=l?l.world:ud(c,{quality:a});Xc(h.envLight,h.sunDir),o.add(h.group),o.fog=h.fog||null,o.background=h.background||null;let f=new So(c,t,{laps:3,onEvent:dv,...e}),u=new Ro(o,f.racers.length,Yi),d=t.filter(p=>p.pid).length,m=Math.min(Yi,d>4?0:d>1?1:2),x=f.racers.map(p=>{let S=ed(p.char,{color:p.color,quality:m}),v=new sn;v.add(S.group),o.add(v);let y=id();return y.visible=!1,v.add(y),{r:p,m:S,g:v,bubble:y,tilt:new Oe,tag:p.pid?av(p,o):null}}),g=f.boxes.map((p,S)=>{let v=nd(Ei?0:2);return v.position.set(p.x,p.y-1,p.z),o.add(v),{b:p,o:v,k:1,off:S*.7}});xt={id:i,wq:a,scene:o,track:c,world:h,race:f,fx:u,vis:x,boxes:g,ents:new Map,pool:{},cams:[],t:0},sv()}function sv(){for(let s of["chinelo","coco","jaca"]){let r=xt.pool[s]||(xt.pool[s]=[]);for(;r.length<3;){let a=No(s,Ei?0:2);a.userData.type=s,a.visible=!1,xt.scene.add(a),r.push(a)}}let i=[];xt.scene.traverse(s=>{i.push([s,s.visible,s.frustumCulled]),s.visible=!0,s.frustumCulled=!1});let t=new Ke(60,1,.3,1700),e=xt.track.at(0);t.position.set(e.x,e.y+4,e.z),t.lookAt(e.x+e.tx,e.y+3.8,e.z+e.tz);let n=Zr?ir.main:null;de.setRenderTarget(n),de.setScissorTest(!1),fh(n,0,0,8,8),de.render(xt.scene,t),de.setRenderTarget(null);for(let[s,r,a]of i)s.visible=r,s.frustumCulled=a}function rv(i){xt.vis.forEach(t=>t.m.dispose()),i?(hh={track:xt.track,world:xt.world},xt.scene.remove(xt.world.group)):xt.world.dispose(),xt.fx.dispose(),xt.scene.traverse(t=>{t.geometry&&t.geometry.dispose();let e=t.material;e&&(Array.isArray(e)?e:[e]).forEach(n=>{n.map&&n.map.dispose(),n.dispose()})}),de.renderLists.dispose(),xt=null}function av(i,t){let e=document.createElement("canvas");e.width=256,e.height=80;let n=e.getContext("2d");n.font="44px Lilita, sans-serif",n.textAlign="center",n.textBaseline="middle",n.lineJoin="round",n.lineWidth=12,n.strokeStyle="#1b1530",n.strokeText(i.name.slice(0,10),128,34),n.fillStyle=i.color,n.fillText(i.name.slice(0,10),128,34),n.beginPath(),n.moveTo(116,62),n.lineTo(140,62),n.lineTo(128,76),n.fill();let s=new Ka(new Ar({map:new gn(e),depthWrite:!1,transparent:!0,fog:!1}));return s.scale.set(3,.94,1),s.renderOrder=20,t.add(s),s}var ov=new B,W_=new B,X_=new Oe,Td=new mn(0,0,0,"YXZ");function lv(i){let{race:t,fx:e}=xt;xt.t+=i;for(let s of xt.vis){let r=s.r;s.g.position.set(r.x,r.y,r.z);let a=r.air?ti(r.vy*.02,-.3,.25):Math.atan(r.pitch||0)*Math.cos(r.h-(r.th||r.h));r.vp=nr(r.vp||0,a,10,i),Td.set(-r.vp,r.h,0),s.g.quaternion.setFromEuler(Td),s.m.update(i,{speed:r.v,speedN:Math.abs(r.v)/28,steer:r.steer,drift:r.drift,driftLevel:r.level,boost:ti(r.boostT*2,0,1),air:r.air,vy:r.vy,spin:r.spinT,invincible:r.frevo>0,finished:r.done,place:r.place,item:r.item,dark:r.dark>0,event:r.event}),s.bubble.visible=r.shield>0&&(r.shield>2.5||Math.sin(xt.t*25)>0),s.bubble.visible&&s.bubble.userData.update&&s.bubble.userData.update(xt.t),s.tag&&s.tag.position.set(r.x,r.y+3.3,r.z)}for(let s of xt.boxes)s.k=s.b.on?nr(s.k,1,9,i):0,s.o.visible=s.k>.02,s.o.visible&&(s.o.scale.setScalar(s.k),s.o.userData.update(xt.t+s.off));let n=new Set;for(let s of t.ents){n.add(s.id);let r=xt.ents.get(s.id);r||(r=(xt.pool[s.type]||(xt.pool[s.type]=[])).pop(),r||(r=No(s.type,Ei?0:2),xt.scene.add(r)),r.visible=!0,r.userData.type=s.type,xt.ents.set(s.id,r));let a=s.type==="jaca"?Math.max(0,Math.sin(Math.min(1,s.age*2.4)*Math.PI))*1.2:s.type==="chinelo"?.7:.1;r.position.set(s.x,s.y+a,s.z),r.rotation.y=s.h,r.scale.setScalar(s.type==="jaca"?1.15:1.35),r.userData.update(xt.t),s.v&&Math.random()<i*40&&e.glow.emit(s.x,s.y+.6,s.z,0,.3,0,Ad[s.type]||Ad.coco,.35,1.1,.1,7)}for(let[s,r]of xt.ents)n.has(s)||(r.visible=!1,xt.pool[r.userData.type].push(r),xt.ents.delete(s));e.racers(t.racers,i),e.update(i)}var Ad={chinelo:new It("#4fc3ff"),coco:new It("#ffcf8a")};function Rd(i){if(i<=1)return[[0,0,1,1]];if(i===2)return[[0,0,.5,1],[.5,0,.5,1]];let t=i<=4?2:i<=6?3:4,e=2,n=[];for(let s=0;s<i;s++)n.push([s%t/t,Math.floor(s/t)/e,1/t,1/e]);return n}function Yo(i){xt.cams=i.map(t=>{let e=new Ke(66,1,.3,1700);return Object.assign({cam:e,yaw:null,shake:0,fov:66,y:0,orbit:0},t)})}function cv(i,t){let e=i.r,n=i.cam,s=e.spinT>0||e.air?e.dir:e.h*1+oh(e.dir-e.h)*.75;i.yaw===null&&(i.yaw=s,i.y=e.y,i.sl=0),i.yaw=oh(i.yaw+oh(s-i.yaw)*(1-Math.exp(-6.5*t))),i.y=nr(i.y,e.y,e.air?7:14,t),i.sl=nr(i.sl,e.slope||0,4,t),i.shake=Math.max(0,i.shake-t*2.2);let r=n.aspect<1.1?1.12:1,a=e.boostT>0||e.frevo>0;i.fov=nr(i.fov,(n.aspect<1.1?74:64)+Math.abs(e.v)*.22+(a?13:0),5,t),n.fov=i.fov;let o=6.1*r,l=2.95*r,c=i.yaw,h=5;if(e.done&&fe!=="lobby"){i.orbit=Math.min(1,i.orbit+t*.5);let d=i.orbit*i.orbit*(3-2*i.orbit);c+=d*Math.PI*.86,l-=d*.9,h*=1-d}if(xt.race.phase==="count"){let d=ti(1-xt.race.clock/2.6,0,1),m=d*d*(3-2*d);c+=m*2.4,o+=m*5,l+=m*3.5,h*=1-m}let f=i.shake*i.shake*.5,u=()=>(Math.random()-.5)*f;n.position.set(e.x-Math.sin(c)*o+u(),i.y+l-i.sl*4+u(),e.z-Math.cos(c)*o+u()),n.lookAt(e.x+Math.sin(c)*h,i.y+1.25+i.sl*h,e.z+Math.cos(c)*h),n.rotateZ(ti(-e.steer*.025*ti(e.v/20,0,1)-e.drift*.02,-.06,.06))}function hv(i,t){if(i.t=(i.t||0)+t,!i.shot||i.t>i.len){i.t=0,i.len=7,i.shot=(i.shot||0)%4+1;let s=xt.race.racers;i.r=s[Math.floor(Math.random()*s.length)],i.p=null}let e=i.r,n=i.cam;if(n.fov=48,i.shot===1){let s=e.h+2.6+i.t*.12;n.position.set(e.x+Math.sin(s)*-7,e.y+2.2,e.z+Math.cos(s)*-7),n.lookAt(e.x,e.y+1.2,e.z)}else if(i.shot===2){let s=xt.track.at(e.s+0);n.position.set(e.x-Math.sin(e.th)*13,e.y+8,e.z-Math.cos(e.th)*13),n.lookAt(e.x+s.tx*14,e.y+1,e.z+s.tz*14)}else if(i.shot===3)i.p||(i.p=xt.track.at(e.s+75/xt.track.length,xt.track.at(e.s+75/xt.track.length).hw+2.5)),n.position.set(i.p.x,i.p.y+2.2,i.p.z),n.lookAt(e.x,e.y+1,e.z),n.fov=40;else{let s=e.h-1.9;n.position.set(e.x-Math.sin(s)*8,e.y+1.7,e.z-Math.cos(s)*8),n.lookAt(e.x,e.y+1.2,e.z)}}var Si=0,yn=0;function Qo(){let i=Pd();yn=qo?Math.round(i*qo):Math.min(i,xs),yn=Math.max(2,yn),Si=Math.max(2,Math.round(yn*innerWidth/innerHeight)),de.setSize(Si,yn,!1),ir&&ir.size(Si,yn),Wd()}addEventListener("resize",Qo);function Dd(i){let t=Zr?ir.main:null;de.info.reset(),de.setRenderTarget(t),de.setScissorTest(!1),fh(t,0,0,Si,yn),de.setClearColor(1314598,1),de.clear();let e=xt.cams,n=e.length>1;for(let s of e){let[r,a,o,l]=s.vp,c=Math.round(r*Si),h=Math.round((r+o)*Si),f=Math.round((1-a-l)*yn),u=Math.round((1-a)*yn);s.cam.aspect=(h-c)/(u-f),s.show?hv(s,i):cv(s,i),s.cam.updateProjectionMatrix(),s.cam.updateMatrixWorld(),s.px=[c,f,h-c,u-f]}xt.world.update(i,xt.t,e.map(s=>s.cam));for(let s of e){fh(t,...s.px),fv(t,...s.px),de.setScissorTest(n),t&&(t.scissorTest=n),de.setRenderTarget(t),xt.fx.setHeight(s.px[3]);for(let c of xt.vis)if(c.tag){let h=ov.copy(c.tag.position).distanceTo(s.cam.position),f=ti(h/16,.3,1.5);c.tag.visible=!s.show&&c.r!==s.r&&h>5&&h<70,c.tag.scale.set(3*f,.94*f,1)}let r=s.cam.position,a=s.show?160:e.length>4?48:e.length>1?75:130,o=Ei?Math.min(70,a*.8):a*.8;for(let c of xt.vis){let h=Math.hypot(c.r.x-r.x,c.r.z-r.z);c.g.visible=c.r===s.r||h<a,c.m.detail(h<(e.length>2?18:34))}let l=s.show||!s.r||s.r.done?0:s.r.boostT>0||s.r.frevo>0?.55:ti((Math.abs(s.r.v)-29)*.04,0,.2);s.ln=nr(s.ln||0,l,9,i),xt.fx.setLines(s.ln,xt.t,s.cam.aspect);for(let c of xt.boxes)c.o.visible=c.k>.02&&Math.hypot(c.b.x-r.x,c.b.z-r.z)<o;xt.world.group.userData.onCamera&&xt.world.group.userData.onCamera(s.cam),de.render(xt.scene,s.cam)}de.setScissorTest(!1),t&&(t.scissorTest=!1,t.viewport.set(0,0,Si,yn),de.setRenderTarget(null),de.setViewport(0,0,Si,yn),ir.finish())}function fh(i,t,e,n,s){i?i.viewport.set(t,e,n,s):de.setViewport(t,e,n,s)}function fv(i,t,e,n,s){i?i.scissor.set(t,e,n,s):de.setScissor(t,e,n,s)}var Cd={hit:"hit",boost:"boost",mini:"mini",land:"land",wall:"bump",finish:"finish",finallap:"final",itemready:"item"};function uv(i){if(!i||!xt)return 1;let t=1e9;for(let e of xt.cams)t=Math.min(t,Math.hypot(e.cam.position.x-i.x,e.cam.position.z-i.z));return ti(1.15-t/60,0,1)}function Gn(i,t,e=1){if(fe==="lobby")return;let n=uv(t)*e;n>.03&&he.sfx(i,{vol:n})}function dv(i,t,e){if(i==="count"){if(fe==="lobby")return;Ie.count(e),he.sfx(e?"count":"go");for(let r of Se.values())r.racing&&jn.send(r.pid,{k:"hud",...Ud(r.racing),cd:e});e||(jn.broadcast({k:"fx",type:"go"}),setTimeout(()=>Ie.count(null),900));return}xt&&xt.fx.event(i,t,e);let n=t&&t.pid&&fe==="race";n&&Cd[i]&&jn.send(t.pid,{k:"fx",type:Cd[i]});let s=n&&xt.cams.find(r=>r.r===t);if(s&&!s.show&&(i==="hit"?s.shake=1.1:i==="wall"?s.shake=.6:i==="land"&&e?s.shake=.5:i==="boost"&&(s.shake=Math.max(s.shake,.35))),fe!=="lobby")switch(i){case"mini":Gn("mini"+e,t,n?1:.3);break;case"boost":Gn("boost",t,n?.9:.4);break;case"hop":n&&Gn("hop",t,.6);break;case"land":Gn("land",t,e?1:.5);break;case"wall":case"bump":Gn("bump",t,.8);break;case"hit":Gn("hit",t);break;case"box":Gn("box",t,n?1:.5),n&&he.sfx("roll",{vol:.5});break;case"itemready":n&&he.sfx("itemready",{vol:.7});break;case"use":if(Gn({cafe:"boost",termica:"boost",chinelo:"chinelo",coco:"throw",jaca:"jaca",guarda:"shield"}[e]||e,e==="pamonha"||e==="apagao"?null:t),e==="apagao")for(let r of xt.race.racers)r.pid&&r.dark>0&&Ie.toast(r.pid,"APAG\xC3O!","bad");e==="pamonha"&&xt.cams[0]&&xt.cams.forEach(r=>{r.r&&Math.hypot(r.r.x-t.x,r.r.z-t.z)<30&&(r.shake=.7)});break;case"smash":Gn(e.type==="jaca"?"splash":"coco",e);break;case"bounce":Gn("coco",e,.7);break;case"shieldbreak":Gn("shieldbreak",t);break;case"scored":n&&e&&Ie.toast(t.pid,"Pegou "+e.name+"!","good"),e&&e.pid&&t&&Ie.toast(e.pid,t.name+" te acertou","bad");break;case"startboost":Ie.toast(t.pid,"LARGADA TURBO!","good");break;case"trick":n&&Ie.toast(t.pid,"MANOBRA!","good");break;case"lap":n&&he.sfx("lap");break;case"finallap":n&&(Ie.final(t.pid),he.sfx("final"),xt.fin||(xt.fin=!0,he.finalLap(!0)));break;case"finish":n&&he.sfx("finish");break}}var Ud=i=>({place:i.place,lap:i.lap,laps:3,item:i.item,uses:i.uses,roll:i.rollT>0,level:i.level,done:i.done}),pv=()=>[...Se.values()].map(i=>({pid:i.pid,name:i.name,char:i.char,ready:i.ready,color:i.color,points:Wo.get(i.pid)||0})),Nd=()=>{for(let i of Se.values())return i.pid;return null};function Ln(){let i=pv(),t=Nd();fe==="lobby"&&Ie.lobby({...Id||{code:"\xB7\xB7\xB7\xB7",urls:[],qr:""},players:i,track:ei,tracks:ln});for(let e of i)jn.send(e.pid,{k:"state",phase:fe,you:{...e,leader:e.pid===t,spectator:fe==="race"&&!Se.get(e.pid).racing},players:i,track:ei,results:fe==="results"?Zo:void 0})}var mv=()=>{let i=[...Se.values()].map(e=>e.char),t=Rn.filter(e=>!i.includes(e.id));return(t.length?t:Rn)[Math.floor(Math.random()*(t.length||Rn.length))].id};function mh(i,t){let e=Se.get(i);if(e)return e.name=t||e.name,e.gone=!1,Ln(),e;if(Se.size>=8)return null;let n=[...Se.values()].map(r=>r.color),s=zr.find(r=>!n.includes(r));return e={pid:i,name:t||"Jogador",char:mv(),ready:!1,color:s,in:{s:0,d:0,b:0,i:0},n:-1},Se.set(i,e),he.sfx("join"),Ln(),e}function gv(i){let t=Se.get(i);if(t)if(fe==="race"&&t.racing){t.gone=!0;let e=t.racing;e.in={s:0,d:0,b:0,i:e.in.i},e.aiTake=!0}else Se.delete(i),Ln()}jn.on("room",i=>{Id=i,Ln()});jn.on("join",({pid:i,name:t})=>{let e=mh(i,t);e&&e.racing&&fe==="race"&&(e.racing.aiTake=!1,e.racing.in=e.in)});jn.on("leave",({pid:i})=>gv(i));jn.on("conn",({pid:i,on:t})=>{let e=Se.get(i);e&&(t||(e.in.s=e.in.d=e.in.b=0),e.racing&&!e.gone&&(e.racing.aiTake=!t,e.racing.in=t?e.in:{...e.in},t&&(e.racing.pi=e.in.i)))});jn.on("msg",(i,t)=>{let e=Se.get(i);if(!(!e||!t)){if(t.k==="in"){if(typeof t.n=="number"){if(t.n<e.n&&e.n-t.n<1e3)return;e.n=t.n}e.in.s=ti(+t.s||0,-1,1),e.in.d=t.d?1:0,e.in.b=t.b?1:0,typeof t.i=="number"&&(e.in.i=t.i);return}if(t.k==="char"&&fe==="lobby"&&Rn.some(n=>n.id===t.id))e.char=t.id,he.sfx("click"),Ln();else if(t.k==="ready"&&fe==="lobby")e.ready=!!t.v,t.v&&he.sfx("ready"),Ln();else{if(i!==Nd())return;t.k==="track"?sr(t.id):t.k==="start"?rr():t.k==="again"&&fe==="results"?rr(!0):t.k==="lobby"&&Jo()}}});function sr(i){fe!=="lobby"||!Bo[i]||i===ei||(ei=i,he.sfx("click"),Ln(),clearTimeout(sr.t),sr.t=setTimeout(()=>{fe==="lobby"&&gh()},250))}function xv(){let i=ln.findIndex(t=>t.id===ei);ei=ln[(i+1)%ln.length].id}var uh=()=>Rn.map(i=>({id:"bot-"+i.id,pid:null,char:i.id,name:i.name,color:i.color}));function gh(){Ld(ei,uh(),{demo:!0,skill:.8}),Yo([{vp:[0,0,1,1],show:!0}]),xt.race.phase="race",xt.race.laps=9999;for(let i=0;i<240;i++)xt.race.step(1/60)}function Jo(){fe="lobby",Zo=null;for(let[i,t]of Se)t.racing=null,t.ready=!1,t.gone&&Se.delete(i);for(let i=0;i<8;i++)he.engine(i,null);Ie.hideAll(),gh(),he.finalLap(!1),he.music("menu"),Ln(),Gd()}function Od(){if(fe==="race")return;let i=[...Se.values()].filter(a=>!a.gone);if(!i.length)return;clearTimeout(sr.t),fe="race",Ie.hideAll(),Zo=null;let t=i.map(a=>a.char),n=uh().filter(a=>!t.includes(a.char)).concat(uh()).slice(0,8-i.length).sort(()=>Math.random()-.5).concat(i.slice().sort(()=>Math.random()-.5).map(a=>({id:a.pid,pid:a.pid,char:a.char,name:a.name,color:a.color})));Ld(ei,n,{skill:.55});let s=Rd(i.length);Yo([]);let r=[];i.forEach((a,o)=>{a.racing=xt.race.racers.find(l=>l.pid===a.pid),a.in.i=a.in.i||0,a.racing.in=a.in,a.racing.pi=a.in.i,r.push({r:a.racing,vp:s[o]})}),(i.length===3||i.length===5||i.length===7)&&r.push({vp:Rd(i.length+1)[i.length],show:!0}),Yo(r),Ie.race({views:i.map((a,o)=>({pid:a.pid,name:a.name,color:a.color,char:a.char,x:s[o][0],y:s[o][1],w:s[o][2],h:s[o][3]})),track:xt.track,laps:3}),he.finalLap(!1),he.music(ei),Ln(),xt.race.start(),xt.endT=null,xt.slow=0,Gd()}function dh(){let i=xt.race;i._places();let t=i.time,e=i.order.map((n,s)=>{let r=n.done?n.time:t=Math.max(t+.4,i.time+(i.laps-n.prog)*xt.track.length/25),a=iv[s]||0,o=n.pid||n.id;return Wo.set(o,(Wo.get(o)||0)+a),{place:s+1,name:n.name,char:n.char,time:r,human:!!n.pid,pid:n.pid||null,color:n.color,points:Wo.get(o),gain:a}});Zo=e,fe="results";for(let n=0;n<8;n++)he.engine(n,null);xt.cams=[],Yo([{vp:[0,0,1,1],show:!0}]),Ie.hideAll(),Ie.results({list:e,track:ei}),he.finalLap(!1),he.music("results");for(let n of Se.values())n.ready=!1;Ln()}var Qr=document.createElement("div");Qr.style.cssText="position:absolute;left:0;right:0;top:42%;text-align:center;z-index:40;font:400 7vh Lilita,sans-serif;color:#fff;-webkit-text-stroke:.3vh #2a1243;display:none";Qr.textContent="Preparando a pista\u2026";document.body.appendChild(Qr);var lh=!1;function rr(i){lh||fe==="race"||(lh=!0,Ie.hideAll(),Qr.style.display="block",setTimeout(()=>{lh=!1,i&&xv(),Od(),Qr.style.display="none",fe!=="race"&&Ln()},60))}Ie.on("start",()=>fe==="results"?rr(!0):rr());Ie.on("track",sr);Ie.on("again",()=>{fe==="results"&&rr(!0)});Ie.on("lobby",()=>Jo());Ie.on("click",()=>he.sfx("click"));Ie.on("solo",()=>{mh("kb","Controle"),rr()});var _n={},xh=()=>{let i=Se.get("kb");i&&(i.in.s=(_n.ArrowRight||_n.KeyD?1:0)-(_n.ArrowLeft||_n.KeyA?1:0),i.in.d=_n.Space||_n.ShiftLeft||_n.ShiftRight?1:0,i.in.b=_n.ArrowDown||_n.KeyS?1:0)};addEventListener("keydown",i=>{he.unlock(),fe==="race"&&Se.has("kb")&&(/Arrow|Space/.test(i.code)&&i.preventDefault(),!i.repeat&&(i.code==="KeyX"||i.code==="Enter"||i.code==="ArrowUp")&&Se.get("kb").in.i++),i.code==="Escape"&&fe!=="lobby"&&(Se.delete("kb"),Jo()),_n[i.code]=1,xh()});addEventListener("keyup",i=>{_n[i.code]=0,xh()});addEventListener("blur",()=>{for(let i in _n)_n[i]=0;xh()});addEventListener("pointerdown",()=>he.unlock());var ar=document.createElement("div");ar.style.cssText="position:absolute;left:50%;top:2.2vh;transform:translateX(-50%);z-index:45;background:#ffcf33;color:#2a1243;border:.5vh solid #2a1243;border-radius:2vh;padding:1vh 3vh;font:400 3.4vh Lilita,sans-serif;display:none";ar.textContent="Aperte OK no controle para ligar o som";document.body.appendChild(ar);var Fd=!1,vv=()=>{he.blocked&&he.tryUnlock&&he.tryUnlock(),ar.style.display=he.blocked&&!Fd&&fe!=="race"?"block":"none"};setInterval(vv,1500);addEventListener("keydown",i=>{ar.style.display==="block"&&(i.key==="Enter"||i.keyCode===13)&&(Fd=!0,ar.style.display="none",he.unlock(),i.stopImmediatePropagation(),i.preventDefault())},!0);var Xo=0,ch=0;function zd(i){if(requestAnimationFrame(zd),$i&&i-Xo<29)return;let t=(i-Xo)/1e3;if(Xo=i,!xt||t<=0)return;let e=Math.round(t*60)/60,n=Math.min(e>0&&Math.abs(t-e)<.006?e:t,.1);for(let s of Se.values())s.racing&&(s.racing.demo=0);Bd(n),Dd(n),_v(t)}function Bd(i){let t=xt.race;for(let e of t.racers)e.aiTake&&t._ai(e,i);if(t.step(i),lv(i),fe==="race"){ch+=i;let e=ch>.1;e&&(ch=0);let n=0,s=!0;for(let r of Se.values()){let a=r.racing;if(!a)continue;!a.done&&!r.gone&&(s=!1);let o=Ud(a);if(Ie.hud(r.pid,{...o,time:a.done?a.time:t.time,wrong:a.wrongT>.8,speedN:Math.abs(a.v)/28,boost:a.boostT>0||a.frevo>0,dark:a.dark>0}),n<8&&he.engine(n++,a.done?null:{speedN:Math.abs(a.v)/28,drift:!!a.drift,boost:a.boostT>0,air:a.air,off:a.off,level:a.level,throttle:a.in.b||a.spinT?0:ti(1.15-a.v/a.top,0,1),slope:a.slope||0}),a.place!==r.lastPlace&&(r.lastPlace&&t.time>4&&!a.done&&Se.size<=2&&he.sfx(a.place<r.lastPlace?"place_up":"place_down",{vol:.5}),r.lastPlace=a.place),e){let l=JSON.stringify(o);(l!==r.lastHud||(r.hudN=(r.hudN||0)+1)>15)&&(r.lastHud=l,r.hudN=0,jn.send(r.pid,{k:"hud",...o,cd:t.phase==="count"?t.cd:null}))}}e&&Ie.minimap(t.racers.map(r=>({x:r.x,z:r.z,color:r.color,char:r.char,human:!!r.pid}))),s&&t.phase==="race"?(xt.endT=(xt.endT||0)+i,xt.endT>4.5&&dh()):t.finishers>=1&&t.racers.some(r=>r.pid&&r.done)&&(xt.slow+=i,xt.slow>45&&dh())}}var kd=()=>fe==="race"&&xt?xt.cams.length:1,Hd=()=>{let i=kd();return i<2?1:i<3?2:i<5?4:8},Vd="ladeira-ritmo-2",$o={};try{$o=JSON.parse(localStorage.getItem(Vd))||{}}catch(i){}var ze={sum:0,n:0,skip:5,fps:0,bad:0};function Gd(){if(qo||wi.get("fps"))return;let i=$o[Hd()];i&&(xs=i.h,$i=i.c),ze.sum=ze.n=ze.bad=0,ze.skip=4,Qo()}function _v(i){if(document.hidden||i>.3)return;if(ze.skip>0){ze.skip-=i;return}if(ze.sum+=i,ze.n++,ze.sum<2)return;let t=ze.sum/ze.n*1e3;if(ze.fps=Math.round(1e3/t),ze.sum=ze.n=0,Wd(),qo||wi.get("fps"))return;let e=Math.min(xs,Pd()),n=Go.findIndex(a=>a<e),s=kd()>4?600:720;if(!($i?t>36.5:t>19.2)){ze.bad=0;return}if(!(++ze.bad<2)){if(ze.bad=0,Zr)Zr=!1;else if(n>=0&&Go[n]>=s)xs=Go[n];else if(!$i)$i=!0,xs=Kr?900:1080;else if(e>600)xs=600;else return;$o[Hd()]={h:xs,c:$i};try{localStorage.setItem(Vd,JSON.stringify($o))}catch(a){}ze.skip=.8,Qo()}}var gs=null;function Wd(){gs||(gs=document.createElement("div"),gs.style.cssText="position:absolute;left:10px;bottom:4px;z-index:50;font:700 13px Arial;color:#fff;opacity:.6;pointer-events:none",document.body.appendChild(gs));let i=`v2 \xB7 ${yn}p \xB7 ${$i?"alvo 30":"alvo 60"} \xB7 ${ze.fps||"--"} qps`;gs.textContent!==i&&(gs.textContent=i),gs.style.display=fe==="race"&&!wi.has("info")?"none":""}var Jr=()=>{Jr.ok||(Jr.ok=!0,Qo(),gh(),he.music("menu"),Ln(),requestAnimationFrame(i=>{Xo=i,zd(i)}))};document.fonts&&document.fonts.load&&document.fonts.load("40px Lilita").then(Jr,Jr);setTimeout(Jr,2500);window.__game={get S(){return xt},get phase(){return fe},players:Se,startRace:Od,addPlayer:mh,toLobby:Jo,pickTrack:sr,finishRace:dh,tick:Bd,render:Dd,renderer:de,stats:()=>({fps:ze.fps,H:yn,W:Si,cap30:$i,quality:Yi,usePost:Zr,calls:de.info.render.calls,tris:de.info.render.triangles})};})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

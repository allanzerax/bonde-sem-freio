(()=>{var af=0,El=1,of=2;var eu=1,Ua=2,On=3,Tn=0,ze=1,an=2;var ei=0,hs=1,Qr=2,bl=3,Tl=4,cf=5,yi=100,lf=101,hf=102,wl=103,Al=104,uf=200,ff=201,df=202,pf=203,Zo=204,$o=205,mf=206,gf=207,_f=208,xf=209,vf=210,yf=211,Mf=212,Sf=213,Ef=214,bf=0,Tf=1,wf=2,ta=3,Af=4,Rf=5,Cf=6,Pf=7,nu=0,Lf=1,If=2,ni=0,Df=1,Uf=2,Nf=3,Vc=4,zf=5,Ff=6;var iu=300,ds=301,ps=302,Jo=303,Ko=304,Na=306,ms=1e3,gn=1001,jo=1002,Re=1003,Rl=1004;var uo=1005;var tn=1006,Of=1007;var gs=1008;var ii=1009,Bf=1010,kf=1011,Gc=1012,su=1013,bn=1014,ti=1015,si=1016,ru=1017,au=1018,Ei=1020,Hf=1021,on=1023,Vf=1024,Gf=1025,bi=1026,_s=1027,Wf=1028,ou=1029,qf=1030,cu=1031,lu=1033,fo=33776,po=33777,mo=33778,go=33779,Cl=35840,Pl=35841,Ll=35842,Il=35843,hu=36196,Dl=37492,Ul=37496,Nl=37808,zl=37809,Fl=37810,Ol=37811,Bl=37812,kl=37813,Hl=37814,Vl=37815,Gl=37816,Wl=37817,ql=37818,Xl=37819,Yl=37820,Zl=37821,_o=36492,$l=36494,Jl=36495,Xf=36283,Kl=36284,jl=36285,Ql=36286;var ea=2300,na=2301,xo=2302,th=2400,eh=2401,nh=2402;var uu=3e3,Ti=3001,Yf=3200,Zf=3201,fu=0,$f=1,cn="",he="srgb",Vn="srgb-linear",Wc="display-p3",za="display-p3-linear",ia="linear",re="srgb",sa="rec709",ra="p3";var ki=7680;var ih=519,Jf=512,Kf=513,jf=514,du=515,Qf=516,td=517,ed=518,nd=519,Qo=35044;var sh="300 es",tc=1035,kn=2e3,aa=2001,ri=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let i=this._listeners[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}},ke=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var vo=Math.PI/180,ec=180/Math.PI;function Hn(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ke[s&255]+ke[s>>8&255]+ke[s>>16&255]+ke[s>>24&255]+"-"+ke[t&255]+ke[t>>8&255]+"-"+ke[t>>16&15|64]+ke[t>>24&255]+"-"+ke[e&63|128]+ke[e>>8&255]+"-"+ke[e>>16&255]+ke[e>>24&255]+ke[n&255]+ke[n>>8&255]+ke[n>>16&255]+ke[n>>24&255]).toLowerCase()}function Ue(s,t,e){return Math.max(t,Math.min(e,s))}function id(s,t){return(s%t+t)%t}function yo(s,t,e){return(1-e)*s+e*t}function rh(s){return(s&s-1)===0&&s!==0}function nc(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Bn(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function te(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var ft=class s{constructor(t=0,e=0){s.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ue(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},qt=class s{constructor(t,e,n,i,r,o,a,c,l){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,c,l)}set(t,e,n,i,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],f=n[7],d=n[2],m=n[5],g=n[8],_=i[0],p=i[3],u=i[6],v=i[1],x=i[4],S=i[7],C=i[2],R=i[5],A=i[8];return r[0]=o*_+a*v+c*C,r[3]=o*p+a*x+c*R,r[6]=o*u+a*S+c*A,r[1]=l*_+h*v+f*C,r[4]=l*p+h*x+f*R,r[7]=l*u+h*S+f*A,r[2]=d*_+m*v+g*C,r[5]=d*p+m*x+g*R,r[8]=d*u+m*S+g*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+i*r*l-i*o*c}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=h*o-a*l,d=a*c-h*r,m=l*r-o*c,g=e*f+n*d+i*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=f*_,t[1]=(i*l-h*n)*_,t[2]=(a*n-i*o)*_,t[3]=d*_,t[4]=(h*e-i*c)*_,t[5]=(i*r-a*e)*_,t[6]=m*_,t[7]=(n*c-l*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-i*l,i*c,-i*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Mo.makeScale(t,e)),this}rotate(t){return this.premultiply(Mo.makeRotation(-t)),this}translate(t,e){return this.premultiply(Mo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Mo=new qt;function pu(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function oa(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function sd(){let s=oa("canvas");return s.style.display="block",s}var ah={};function qs(s){s in ah||(ah[s]=!0,console.warn(s))}var oh=new qt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),ch=new qt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Mr={[Vn]:{transfer:ia,primaries:sa,toReference:s=>s,fromReference:s=>s},[he]:{transfer:re,primaries:sa,toReference:s=>s.convertSRGBToLinear(),fromReference:s=>s.convertLinearToSRGB()},[za]:{transfer:ia,primaries:ra,toReference:s=>s.applyMatrix3(ch),fromReference:s=>s.applyMatrix3(oh)},[Wc]:{transfer:re,primaries:ra,toReference:s=>s.convertSRGBToLinear().applyMatrix3(ch),fromReference:s=>s.applyMatrix3(oh).convertLinearToSRGB()}},rd=new Set([Vn,za]),jt={enabled:!0,_workingColorSpace:Vn,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(s){if(!rd.has(s))throw new Error(`Unsupported working color space, "${s}".`);this._workingColorSpace=s},convert:function(s,t,e){if(this.enabled===!1||t===e||!t||!e)return s;let n=Mr[t].toReference,i=Mr[e].fromReference;return i(n(s))},fromWorkingColorSpace:function(s,t){return this.convert(s,this._workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this._workingColorSpace)},getPrimaries:function(s){return Mr[s].primaries},getTransfer:function(s){return s===cn?ia:Mr[s].transfer}};function us(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function So(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Hi,ca=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Hi===void 0&&(Hi=oa("canvas")),Hi.width=t.width,Hi.height=t.height;let n=Hi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Hi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=oa("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=us(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(us(e[n]/255)*255):e[n]=us(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},ad=0,la=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ad++}),this.uuid=Hn(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Eo(i[o].image)):r.push(Eo(i[o]))}else r=Eo(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function Eo(s){return typeof HTMLImageElement!="undefined"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&s instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&s instanceof ImageBitmap?ca.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var od=0,en=class s extends ri{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=gn,i=gn,r=tn,o=gs,a=on,c=ii,l=s.DEFAULT_ANISOTROPY,h=cn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:od++}),this.uuid=Hn(),this.name="",this.source=new la(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ft(0,0),this.repeat=new ft(1,1),this.center=new ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(qs("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===Ti?he:cn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==iu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ms:t.x=t.x-Math.floor(t.x);break;case gn:t.x=t.x<0?0:1;break;case jo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ms:t.y=t.y-Math.floor(t.y);break;case gn:t.y=t.y<0?0:1;break;case jo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return qs("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===he?Ti:uu}set encoding(t){qs("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===Ti?he:cn}};en.DEFAULT_IMAGE=null;en.DEFAULT_MAPPING=iu;en.DEFAULT_ANISOTROPY=1;var me=class s{constructor(t=0,e=0,n=0,i=1){s.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,c=t.elements,l=c[0],h=c[4],f=c[8],d=c[1],m=c[5],g=c[9],_=c[2],p=c[6],u=c[10];if(Math.abs(h-d)<.01&&Math.abs(f-_)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+_)<.1&&Math.abs(g+p)<.1&&Math.abs(l+m+u-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let x=(l+1)/2,S=(m+1)/2,C=(u+1)/2,R=(h+d)/4,A=(f+_)/4,q=(g+p)/4;return x>S&&x>C?x<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(x),i=R/n,r=A/n):S>C?S<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(S),n=R/i,r=q/i):C<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(C),n=A/r,i=q/r),this.set(n,i,r,e),this}let v=Math.sqrt((p-g)*(p-g)+(f-_)*(f-_)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(p-g)/v,this.y=(f-_)/v,this.z=(d-h)/v,this.w=Math.acos((l+m+u-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ic=class extends ri{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new me(0,0,t,e),this.scissorTest=!1,this.viewport=new me(0,0,t,e);let i={width:t,height:e,depth:1};n.encoding!==void 0&&(qs("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===Ti?he:cn),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:tn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new en(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(t,e,n=1){(this.width!==t||this.height!==e||this.depth!==n)&&(this.width=t,this.height=e,this.depth=n,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new la(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},_n=class extends ic{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ha=class extends en{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Re,this.minFilter=Re,this.wrapR=gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var sc=class extends en{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Re,this.minFilter=Re,this.wrapR=gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var nn=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let c=n[i+0],l=n[i+1],h=n[i+2],f=n[i+3],d=r[o+0],m=r[o+1],g=r[o+2],_=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f;return}if(a===1){t[e+0]=d,t[e+1]=m,t[e+2]=g,t[e+3]=_;return}if(f!==_||c!==d||l!==m||h!==g){let p=1-a,u=c*d+l*m+h*g+f*_,v=u>=0?1:-1,x=1-u*u;if(x>Number.EPSILON){let C=Math.sqrt(x),R=Math.atan2(C,u*v);p=Math.sin(p*R)/C,a=Math.sin(a*R)/C}let S=a*v;if(c=c*p+d*S,l=l*p+m*S,h=h*p+g*S,f=f*p+_*S,p===1-a){let C=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=C,l*=C,h*=C,f*=C}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,i,r,o){let a=n[i],c=n[i+1],l=n[i+2],h=n[i+3],f=r[o],d=r[o+1],m=r[o+2],g=r[o+3];return t[e]=a*g+h*f+c*m-l*d,t[e+1]=c*g+h*d+l*f-a*m,t[e+2]=l*g+h*m+a*d-c*f,t[e+3]=h*g-a*f-c*d-l*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(i/2),f=a(r/2),d=c(n/2),m=c(i/2),g=c(r/2);switch(o){case"XYZ":this._x=d*h*f+l*m*g,this._y=l*m*f-d*h*g,this._z=l*h*g+d*m*f,this._w=l*h*f-d*m*g;break;case"YXZ":this._x=d*h*f+l*m*g,this._y=l*m*f-d*h*g,this._z=l*h*g-d*m*f,this._w=l*h*f+d*m*g;break;case"ZXY":this._x=d*h*f-l*m*g,this._y=l*m*f+d*h*g,this._z=l*h*g+d*m*f,this._w=l*h*f-d*m*g;break;case"ZYX":this._x=d*h*f-l*m*g,this._y=l*m*f+d*h*g,this._z=l*h*g-d*m*f,this._w=l*h*f+d*m*g;break;case"YZX":this._x=d*h*f+l*m*g,this._y=l*m*f+d*h*g,this._z=l*h*g-d*m*f,this._w=l*h*f-d*m*g;break;case"XZY":this._x=d*h*f-l*m*g,this._y=l*m*f-d*h*g,this._z=l*h*g+d*m*f,this._w=l*h*f+d*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],f=e[10],d=n+a+f;if(d>0){let m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(h-c)*m,this._y=(r-l)*m,this._z=(o-i)*m}else if(n>a&&n>f){let m=2*Math.sqrt(1+n-a-f);this._w=(h-c)/m,this._x=.25*m,this._y=(i+o)/m,this._z=(r+l)/m}else if(a>f){let m=2*Math.sqrt(1+a-n-f);this._w=(r-l)/m,this._x=(i+o)/m,this._y=.25*m,this._z=(c+h)/m}else{let m=2*Math.sqrt(1+f-n-a);this._w=(o-i)/m,this._x=(r+l)/m,this._y=(c+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ue(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+i*l-r*c,this._y=i*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-i*a,this._w=o*h-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+i*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let m=1-e;return this._w=m*o+e*this._w,this._x=m*n+e*this._x,this._y=m*i+e*this._y,this._z=m*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),f=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=o*f+this._w*d,this._x=n*f+this._x*d,this._y=i*f+this._y*d,this._z=r*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=Math.random(),e=Math.sqrt(1-t),n=Math.sqrt(t),i=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(e*Math.cos(i),n*Math.sin(r),n*Math.cos(r),e*Math.sin(i))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class s{constructor(t=0,e=0,n=0){s.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(lh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(lh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*i-a*n),h=2*(a*e-r*i),f=2*(r*n-o*e);return this.x=e+c*l+o*f-a*h,this.y=n+c*h+a*l-r*f,this.z=i+c*f+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return bo.copy(this).projectOnVector(t),this.sub(bo)}reflect(t){return this.sub(bo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ue(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=(Math.random()-.5)*2,e=Math.random()*Math.PI*2,n=Math.sqrt(1-t**2);return this.x=n*Math.cos(e),this.y=n*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},bo=new P,lh=new nn,Gn=class{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(fn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(fn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=fn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,fn):fn.fromBufferAttribute(r,o),fn.applyMatrix4(t.matrixWorld),this.expandByPoint(fn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Sr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Sr.copy(n.boundingBox)),Sr.applyMatrix4(t.matrixWorld),this.union(Sr)}let i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,fn),fn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(zs),Er.subVectors(this.max,zs),Vi.subVectors(t.a,zs),Gi.subVectors(t.b,zs),Wi.subVectors(t.c,zs),$n.subVectors(Gi,Vi),Jn.subVectors(Wi,Gi),mi.subVectors(Vi,Wi);let e=[0,-$n.z,$n.y,0,-Jn.z,Jn.y,0,-mi.z,mi.y,$n.z,0,-$n.x,Jn.z,0,-Jn.x,mi.z,0,-mi.x,-$n.y,$n.x,0,-Jn.y,Jn.x,0,-mi.y,mi.x,0];return!To(e,Vi,Gi,Wi,Er)||(e=[1,0,0,0,1,0,0,0,1],!To(e,Vi,Gi,Wi,Er))?!1:(br.crossVectors($n,Jn),e=[br.x,br.y,br.z],To(e,Vi,Gi,Wi,Er))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,fn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(fn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Dn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Dn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Dn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Dn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Dn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Dn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Dn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Dn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Dn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Dn=[new P,new P,new P,new P,new P,new P,new P,new P],fn=new P,Sr=new Gn,Vi=new P,Gi=new P,Wi=new P,$n=new P,Jn=new P,mi=new P,zs=new P,Er=new P,br=new P,gi=new P;function To(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){gi.fromArray(s,r);let a=i.x*Math.abs(gi.x)+i.y*Math.abs(gi.y)+i.z*Math.abs(gi.z),c=t.dot(gi),l=e.dot(gi),h=n.dot(gi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var cd=new Gn,Fs=new P,wo=new P,ai=class{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):cd.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Fs.subVectors(t,this.center);let e=Fs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Fs,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(wo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Fs.copy(t.center).add(wo)),this.expandByPoint(Fs.copy(t.center).sub(wo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Un=new P,Ao=new P,Tr=new P,Kn=new P,Ro=new P,wr=new P,Co=new P,ua=class{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Un)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Un.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Un.copy(this.origin).addScaledVector(this.direction,e),Un.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Ao.copy(t).add(e).multiplyScalar(.5),Tr.copy(e).sub(t).normalize(),Kn.copy(this.origin).sub(Ao);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Tr),a=Kn.dot(this.direction),c=-Kn.dot(Tr),l=Kn.lengthSq(),h=Math.abs(1-o*o),f,d,m,g;if(h>0)if(f=o*c-a,d=o*a-c,g=r*h,f>=0)if(d>=-g)if(d<=g){let _=1/h;f*=_,d*=_,m=f*(f+o*d+2*a)+d*(o*f+d+2*c)+l}else d=r,f=Math.max(0,-(o*d+a)),m=-f*f+d*(d+2*c)+l;else d=-r,f=Math.max(0,-(o*d+a)),m=-f*f+d*(d+2*c)+l;else d<=-g?(f=Math.max(0,-(-o*r+a)),d=f>0?-r:Math.min(Math.max(-r,-c),r),m=-f*f+d*(d+2*c)+l):d<=g?(f=0,d=Math.min(Math.max(-r,-c),r),m=d*(d+2*c)+l):(f=Math.max(0,-(o*r+a)),d=f>0?r:Math.min(Math.max(-r,-c),r),m=-f*f+d*(d+2*c)+l);else d=o>0?-r:r,f=Math.max(0,-(o*d+a)),m=-f*f+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),i&&i.copy(Ao).addScaledVector(Tr,d),m}intersectSphere(t,e){Un.subVectors(t.center,this.origin);let n=Un.dot(this.direction),i=Un.dot(Un)-n*n,r=t.radius*t.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,i=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,i=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),f>=0?(a=(t.min.z-d.z)*f,c=(t.max.z-d.z)*f):(a=(t.max.z-d.z)*f,c=(t.min.z-d.z)*f),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Un)!==null}intersectTriangle(t,e,n,i,r){Ro.subVectors(e,t),wr.subVectors(n,t),Co.crossVectors(Ro,wr);let o=this.direction.dot(Co),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Kn.subVectors(this.origin,t);let c=a*this.direction.dot(wr.crossVectors(Kn,wr));if(c<0)return null;let l=a*this.direction.dot(Ro.cross(Kn));if(l<0||c+l>o)return null;let h=-a*Kn.dot(Co);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Yt=class s{constructor(t,e,n,i,r,o,a,c,l,h,f,d,m,g,_,p){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,c,l,h,f,d,m,g,_,p)}set(t,e,n,i,r,o,a,c,l,h,f,d,m,g,_,p){let u=this.elements;return u[0]=t,u[4]=e,u[8]=n,u[12]=i,u[1]=r,u[5]=o,u[9]=a,u[13]=c,u[2]=l,u[6]=h,u[10]=f,u[14]=d,u[3]=m,u[7]=g,u[11]=_,u[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/qi.setFromMatrixColumn(t,0).length(),r=1/qi.setFromMatrixColumn(t,1).length(),o=1/qi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let d=o*h,m=o*f,g=a*h,_=a*f;e[0]=c*h,e[4]=-c*f,e[8]=l,e[1]=m+g*l,e[5]=d-_*l,e[9]=-a*c,e[2]=_-d*l,e[6]=g+m*l,e[10]=o*c}else if(t.order==="YXZ"){let d=c*h,m=c*f,g=l*h,_=l*f;e[0]=d+_*a,e[4]=g*a-m,e[8]=o*l,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=m*a-g,e[6]=_+d*a,e[10]=o*c}else if(t.order==="ZXY"){let d=c*h,m=c*f,g=l*h,_=l*f;e[0]=d-_*a,e[4]=-o*f,e[8]=g+m*a,e[1]=m+g*a,e[5]=o*h,e[9]=_-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let d=o*h,m=o*f,g=a*h,_=a*f;e[0]=c*h,e[4]=g*l-m,e[8]=d*l+_,e[1]=c*f,e[5]=_*l+d,e[9]=m*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let d=o*c,m=o*l,g=a*c,_=a*l;e[0]=c*h,e[4]=_-d*f,e[8]=g*f+m,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=m*f+g,e[10]=d-_*f}else if(t.order==="XZY"){let d=o*c,m=o*l,g=a*c,_=a*l;e[0]=c*h,e[4]=-f,e[8]=l*h,e[1]=d*f+_,e[5]=o*h,e[9]=m*f-g,e[2]=g*f-m,e[6]=a*h,e[10]=_*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ld,t,hd)}lookAt(t,e,n){let i=this.elements;return je.subVectors(t,e),je.lengthSq()===0&&(je.z=1),je.normalize(),jn.crossVectors(n,je),jn.lengthSq()===0&&(Math.abs(n.z)===1?je.x+=1e-4:je.z+=1e-4,je.normalize(),jn.crossVectors(n,je)),jn.normalize(),Ar.crossVectors(je,jn),i[0]=jn.x,i[4]=Ar.x,i[8]=je.x,i[1]=jn.y,i[5]=Ar.y,i[9]=je.y,i[2]=jn.z,i[6]=Ar.z,i[10]=je.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],f=n[5],d=n[9],m=n[13],g=n[2],_=n[6],p=n[10],u=n[14],v=n[3],x=n[7],S=n[11],C=n[15],R=i[0],A=i[4],q=i[8],E=i[12],T=i[1],k=i[5],rt=i[9],ht=i[13],D=i[2],V=i[6],$=i[10],G=i[14],H=i[3],J=i[7],Q=i[11],it=i[15];return r[0]=o*R+a*T+c*D+l*H,r[4]=o*A+a*k+c*V+l*J,r[8]=o*q+a*rt+c*$+l*Q,r[12]=o*E+a*ht+c*G+l*it,r[1]=h*R+f*T+d*D+m*H,r[5]=h*A+f*k+d*V+m*J,r[9]=h*q+f*rt+d*$+m*Q,r[13]=h*E+f*ht+d*G+m*it,r[2]=g*R+_*T+p*D+u*H,r[6]=g*A+_*k+p*V+u*J,r[10]=g*q+_*rt+p*$+u*Q,r[14]=g*E+_*ht+p*G+u*it,r[3]=v*R+x*T+S*D+C*H,r[7]=v*A+x*k+S*V+C*J,r[11]=v*q+x*rt+S*$+C*Q,r[15]=v*E+x*ht+S*G+C*it,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],f=t[6],d=t[10],m=t[14],g=t[3],_=t[7],p=t[11],u=t[15];return g*(+r*c*f-i*l*f-r*a*d+n*l*d+i*a*m-n*c*m)+_*(+e*c*m-e*l*d+r*o*d-i*o*m+i*l*h-r*c*h)+p*(+e*l*f-e*a*m-r*o*f+n*o*m+r*a*h-n*l*h)+u*(-i*a*h-e*c*f+e*a*d+i*o*f-n*o*d+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=t[9],d=t[10],m=t[11],g=t[12],_=t[13],p=t[14],u=t[15],v=f*p*l-_*d*l+_*c*m-a*p*m-f*c*u+a*d*u,x=g*d*l-h*p*l-g*c*m+o*p*m+h*c*u-o*d*u,S=h*_*l-g*f*l+g*a*m-o*_*m-h*a*u+o*f*u,C=g*f*c-h*_*c-g*a*d+o*_*d+h*a*p-o*f*p,R=e*v+n*x+i*S+r*C;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/R;return t[0]=v*A,t[1]=(_*d*r-f*p*r-_*i*m+n*p*m+f*i*u-n*d*u)*A,t[2]=(a*p*r-_*c*r+_*i*l-n*p*l-a*i*u+n*c*u)*A,t[3]=(f*c*r-a*d*r-f*i*l+n*d*l+a*i*m-n*c*m)*A,t[4]=x*A,t[5]=(h*p*r-g*d*r+g*i*m-e*p*m-h*i*u+e*d*u)*A,t[6]=(g*c*r-o*p*r-g*i*l+e*p*l+o*i*u-e*c*u)*A,t[7]=(o*d*r-h*c*r+h*i*l-e*d*l-o*i*m+e*c*m)*A,t[8]=S*A,t[9]=(g*f*r-h*_*r-g*n*m+e*_*m+h*n*u-e*f*u)*A,t[10]=(o*_*r-g*a*r+g*n*l-e*_*l-o*n*u+e*a*u)*A,t[11]=(h*a*r-o*f*r-h*n*l+e*f*l+o*n*m-e*a*m)*A,t[12]=C*A,t[13]=(h*_*i-g*f*i+g*n*d-e*_*d-h*n*p+e*f*p)*A,t[14]=(g*a*i-o*_*i-g*n*c+e*_*c+o*n*p-e*a*p)*A,t[15]=(o*f*i-h*a*i+h*n*c-e*f*c-o*n*d+e*a*d)*A,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,h*a+n,h*c-i*o,0,l*c-i*a,h*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,f=a+a,d=r*l,m=r*h,g=r*f,_=o*h,p=o*f,u=a*f,v=c*l,x=c*h,S=c*f,C=n.x,R=n.y,A=n.z;return i[0]=(1-(_+u))*C,i[1]=(m+S)*C,i[2]=(g-x)*C,i[3]=0,i[4]=(m-S)*R,i[5]=(1-(d+u))*R,i[6]=(p+v)*R,i[7]=0,i[8]=(g+x)*A,i[9]=(p-v)*A,i[10]=(1-(d+_))*A,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,r=qi.set(i[0],i[1],i[2]).length(),o=qi.set(i[4],i[5],i[6]).length(),a=qi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],dn.copy(this);let l=1/r,h=1/o,f=1/a;return dn.elements[0]*=l,dn.elements[1]*=l,dn.elements[2]*=l,dn.elements[4]*=h,dn.elements[5]*=h,dn.elements[6]*=h,dn.elements[8]*=f,dn.elements[9]*=f,dn.elements[10]*=f,e.setFromRotationMatrix(dn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,i,r,o,a=kn){let c=this.elements,l=2*r/(e-t),h=2*r/(n-i),f=(e+t)/(e-t),d=(n+i)/(n-i),m,g;if(a===kn)m=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===aa)m=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=kn){let c=this.elements,l=1/(e-t),h=1/(n-i),f=1/(o-r),d=(e+t)*l,m=(n+i)*h,g,_;if(a===kn)g=(o+r)*f,_=-2*f;else if(a===aa)g=r*f,_=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-m,c[2]=0,c[6]=0,c[10]=_,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},qi=new P,dn=new Yt,ld=new P(0,0,0),hd=new P(1,1,1),jn=new P,Ar=new P,je=new P,hh=new Yt,uh=new nn,xs=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],h=i[9],f=i[2],d=i[6],m=i[10];switch(e){case"XYZ":this._y=Math.asin(Ue(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ue(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ue(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ue(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Ue(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-Ue(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return hh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(hh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return uh.setFromEuler(this),this.setFromQuaternion(uh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};xs.DEFAULT_ORDER="XYZ";var fa=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},ud=0,fh=new P,Xi=new nn,Nn=new Yt,Rr=new P,Os=new P,fd=new P,dd=new nn,dh=new P(1,0,0),ph=new P(0,1,0),mh=new P(0,0,1),pd={type:"added"},md={type:"removed"},Fe=class s extends ri{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ud++}),this.uuid=Hn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new P,e=new xs,n=new nn,i=new P(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Yt},normalMatrix:{value:new qt}}),this.matrix=new Yt,this.matrixWorld=new Yt,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new fa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Xi.setFromAxisAngle(t,e),this.quaternion.multiply(Xi),this}rotateOnWorldAxis(t,e){return Xi.setFromAxisAngle(t,e),this.quaternion.premultiply(Xi),this}rotateX(t){return this.rotateOnAxis(dh,t)}rotateY(t){return this.rotateOnAxis(ph,t)}rotateZ(t){return this.rotateOnAxis(mh,t)}translateOnAxis(t,e){return fh.copy(t).applyQuaternion(this.quaternion),this.position.add(fh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(dh,t)}translateY(t){return this.translateOnAxis(ph,t)}translateZ(t){return this.translateOnAxis(mh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Nn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Rr.copy(t):Rr.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Os.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Nn.lookAt(Os,Rr,this.up):Nn.lookAt(Rr,Os,this.up),this.quaternion.setFromRotationMatrix(Nn),i&&(Nn.extractRotation(i.matrixWorld),Xi.setFromRotationMatrix(Nn),this.quaternion.premultiply(Xi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(pd)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(md)),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Nn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Nn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Nn),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Os,t,fd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Os,dd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++){let r=e[n];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++){let a=i[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxGeometryCount=this._maxGeometryCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];i.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),f=o(t.shapes),d=o(t.skeletons),m=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),m.length>0&&(n.animations=m),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};Fe.DEFAULT_UP=new P(0,1,0);Fe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Fe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var pn=new P,zn=new P,Po=new P,Fn=new P,Yi=new P,Zi=new P,gh=new P,Lo=new P,Io=new P,Do=new P,Cr=!1,Si=class s{constructor(t=new P,e=new P,n=new P){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),pn.subVectors(t,e),i.cross(pn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){pn.subVectors(i,e),zn.subVectors(n,e),Po.subVectors(t,e);let o=pn.dot(pn),a=pn.dot(zn),c=pn.dot(Po),l=zn.dot(zn),h=zn.dot(Po),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;let d=1/f,m=(l*c-a*h)*d,g=(o*h-a*c)*d;return r.set(1-m-g,g,m)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Fn)===null?!1:Fn.x>=0&&Fn.y>=0&&Fn.x+Fn.y<=1}static getUV(t,e,n,i,r,o,a,c){return Cr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Cr=!0),this.getInterpolation(t,e,n,i,r,o,a,c)}static getInterpolation(t,e,n,i,r,o,a,c){return this.getBarycoord(t,e,n,i,Fn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Fn.x),c.addScaledVector(o,Fn.y),c.addScaledVector(a,Fn.z),c)}static isFrontFacing(t,e,n,i){return pn.subVectors(n,e),zn.subVectors(t,e),pn.cross(zn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return pn.subVectors(this.c,this.b),zn.subVectors(this.a,this.b),pn.cross(zn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,n,i,r){return Cr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Cr=!0),s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,o,a;Yi.subVectors(i,n),Zi.subVectors(r,n),Lo.subVectors(t,n);let c=Yi.dot(Lo),l=Zi.dot(Lo);if(c<=0&&l<=0)return e.copy(n);Io.subVectors(t,i);let h=Yi.dot(Io),f=Zi.dot(Io);if(h>=0&&f<=h)return e.copy(i);let d=c*f-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(Yi,o);Do.subVectors(t,r);let m=Yi.dot(Do),g=Zi.dot(Do);if(g>=0&&m<=g)return e.copy(r);let _=m*l-c*g;if(_<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(Zi,a);let p=h*g-m*f;if(p<=0&&f-h>=0&&m-g>=0)return gh.subVectors(r,i),a=(f-h)/(f-h+(m-g)),e.copy(i).addScaledVector(gh,a);let u=1/(p+_+d);return o=_*u,a=d*u,e.copy(n).addScaledVector(Yi,o).addScaledVector(Zi,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},mu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qn={h:0,s:0,l:0},Pr={h:0,s:0,l:0};function Uo(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Rt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=he){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,jt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=jt.workingColorSpace){return this.r=t,this.g=e,this.b=n,jt.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=jt.workingColorSpace){if(t=id(t,1),e=Ue(e,0,1),n=Ue(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Uo(o,r,t+1/3),this.g=Uo(o,r,t),this.b=Uo(o,r,t-1/3)}return jt.toWorkingColorSpace(this,i),this}setStyle(t,e=he){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=he){let n=mu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=us(t.r),this.g=us(t.g),this.b=us(t.b),this}copyLinearToSRGB(t){return this.r=So(t.r),this.g=So(t.g),this.b=So(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=he){return jt.fromWorkingColorSpace(He.copy(this),t),Math.round(Ue(He.r*255,0,255))*65536+Math.round(Ue(He.g*255,0,255))*256+Math.round(Ue(He.b*255,0,255))}getHexString(t=he){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=jt.workingColorSpace){jt.fromWorkingColorSpace(He.copy(this),e);let n=He.r,i=He.g,r=He.b,o=Math.max(n,i,r),a=Math.min(n,i,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let f=o-a;switch(l=h<=.5?f/(o+a):f/(2-o-a),o){case n:c=(i-r)/f+(i<r?6:0);break;case i:c=(r-n)/f+2;break;case r:c=(n-i)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=jt.workingColorSpace){return jt.fromWorkingColorSpace(He.copy(this),e),t.r=He.r,t.g=He.g,t.b=He.b,t}getStyle(t=he){jt.fromWorkingColorSpace(He.copy(this),t);let e=He.r,n=He.g,i=He.b;return t!==he?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Qn),this.setHSL(Qn.h+t,Qn.s+e,Qn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Qn),t.getHSL(Pr);let n=yo(Qn.h,Pr.h,e),i=yo(Qn.s,Pr.s,e),r=yo(Qn.l,Pr.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},He=new Rt;Rt.NAMES=mu;var gd=0,Wn=class extends ri{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:gd++}),this.uuid=Hn(),this.name="",this.type="Material",this.blending=hs,this.side=Tn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Zo,this.blendDst=$o,this.blendEquation=yi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Rt(0,0,0),this.blendAlpha=0,this.depthFunc=ta,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ih,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ki,this.stencilZFail=ki,this.stencilZPass=ki,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==hs&&(n.blending=this.blending),this.side!==Tn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Zo&&(n.blendSrc=this.blendSrc),this.blendDst!==$o&&(n.blendDst=this.blendDst),this.blendEquation!==yi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ta&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ih&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ki&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ki&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ki&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ve=class extends Wn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=nu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Me=new P,Lr=new ft,ce=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Qo,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=ti,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Lr.fromBufferAttribute(this,e),Lr.applyMatrix3(t),this.setXY(e,Lr.x,Lr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.applyMatrix3(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.applyMatrix4(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.applyNormalMatrix(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.transformDirection(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Bn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=te(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Bn(e,this.array)),e}setX(t,e){return this.normalized&&(e=te(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Bn(e,this.array)),e}setY(t,e){return this.normalized&&(e=te(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Bn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=te(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Bn(e,this.array)),e}setW(t,e){return this.normalized&&(e=te(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=te(e,this.array),n=te(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=te(e,this.array),n=te(n,this.array),i=te(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=te(e,this.array),n=te(n,this.array),i=te(i,this.array),r=te(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Qo&&(t.usage=this.usage),t}};var da=class extends ce{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var pa=class extends ce{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var se=class extends ce{constructor(t,e,n){super(new Float32Array(t),e,n)}};var _d=0,rn=new Yt,No=new Fe,$i=new P,Qe=new Gn,Bs=new Gn,De=new P,Se=class s extends ri{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_d++}),this.uuid=Hn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(pu(t)?pa:da)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new qt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return rn.makeRotationFromQuaternion(t),this.applyMatrix4(rn),this}rotateX(t){return rn.makeRotationX(t),this.applyMatrix4(rn),this}rotateY(t){return rn.makeRotationY(t),this.applyMatrix4(rn),this}rotateZ(t){return rn.makeRotationZ(t),this.applyMatrix4(rn),this}translate(t,e,n){return rn.makeTranslation(t,e,n),this.applyMatrix4(rn),this}scale(t,e,n){return rn.makeScale(t,e,n),this.applyMatrix4(rn),this}lookAt(t){return No.lookAt(t),No.updateMatrix(),this.applyMatrix4(No.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($i).negate(),this.translate($i.x,$i.y,$i.z),this}setFromPoints(t){let e=[];for(let n=0,i=t.length;n<i;n++){let r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new se(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];Qe.setFromBufferAttribute(r),this.morphTargetsRelative?(De.addVectors(this.boundingBox.min,Qe.min),this.boundingBox.expandByPoint(De),De.addVectors(this.boundingBox.max,Qe.max),this.boundingBox.expandByPoint(De)):(this.boundingBox.expandByPoint(Qe.min),this.boundingBox.expandByPoint(Qe.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ai);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new P,1/0);return}if(t){let n=this.boundingSphere.center;if(Qe.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Bs.setFromBufferAttribute(a),this.morphTargetsRelative?(De.addVectors(Qe.min,Bs.min),Qe.expandByPoint(De),De.addVectors(Qe.max,Bs.max),Qe.expandByPoint(De)):(Qe.expandByPoint(Bs.min),Qe.expandByPoint(Bs.max))}Qe.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)De.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(De));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)De.fromBufferAttribute(a,l),c&&($i.fromBufferAttribute(t,l),De.add($i)),i=Math.max(i,n.distanceToSquared(De))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.array,i=e.position.array,r=e.normal.array,o=e.uv.array,a=i.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ce(new Float32Array(4*a),4));let c=this.getAttribute("tangent").array,l=[],h=[];for(let T=0;T<a;T++)l[T]=new P,h[T]=new P;let f=new P,d=new P,m=new P,g=new ft,_=new ft,p=new ft,u=new P,v=new P;function x(T,k,rt){f.fromArray(i,T*3),d.fromArray(i,k*3),m.fromArray(i,rt*3),g.fromArray(o,T*2),_.fromArray(o,k*2),p.fromArray(o,rt*2),d.sub(f),m.sub(f),_.sub(g),p.sub(g);let ht=1/(_.x*p.y-p.x*_.y);isFinite(ht)&&(u.copy(d).multiplyScalar(p.y).addScaledVector(m,-_.y).multiplyScalar(ht),v.copy(m).multiplyScalar(_.x).addScaledVector(d,-p.x).multiplyScalar(ht),l[T].add(u),l[k].add(u),l[rt].add(u),h[T].add(v),h[k].add(v),h[rt].add(v))}let S=this.groups;S.length===0&&(S=[{start:0,count:n.length}]);for(let T=0,k=S.length;T<k;++T){let rt=S[T],ht=rt.start,D=rt.count;for(let V=ht,$=ht+D;V<$;V+=3)x(n[V+0],n[V+1],n[V+2])}let C=new P,R=new P,A=new P,q=new P;function E(T){A.fromArray(r,T*3),q.copy(A);let k=l[T];C.copy(k),C.sub(A.multiplyScalar(A.dot(k))).normalize(),R.crossVectors(q,k);let ht=R.dot(h[T])<0?-1:1;c[T*4]=C.x,c[T*4+1]=C.y,c[T*4+2]=C.z,c[T*4+3]=ht}for(let T=0,k=S.length;T<k;++T){let rt=S[T],ht=rt.start,D=rt.count;for(let V=ht,$=ht+D;V<$;V+=3)E(n[V+0]),E(n[V+1]),E(n[V+2])}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ce(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,m=n.count;d<m;d++)n.setXYZ(d,0,0,0);let i=new P,r=new P,o=new P,a=new P,c=new P,l=new P,h=new P,f=new P;if(t)for(let d=0,m=t.count;d<m;d+=3){let g=t.getX(d+0),_=t.getX(d+1),p=t.getX(d+2);i.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,p),h.subVectors(o,r),f.subVectors(i,r),h.cross(f),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,p),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let d=0,m=e.count;d<m;d+=3)i.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),f.subVectors(i,r),h.cross(f),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)De.fromBufferAttribute(t,e),De.normalize(),t.setXYZ(e,De.x,De.y,De.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,f=a.normalized,d=new l.constructor(c.length*h),m=0,g=0;for(let _=0,p=c.length;_<p;_++){a.isInterleavedBufferAttribute?m=c[_]*a.data.stride+a.offset:m=c[_]*h;for(let u=0;u<h;u++)d[g++]=l[m++]}return new ce(d,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let a in i){let c=i[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,f=l.length;h<f;h++){let d=l[h],m=t(d,n);c.push(m)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let i={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,d=l.length;f<d;f++){let m=l[f];h.push(m.toJSON(t.data))}h.length>0&&(i[c]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let i=t.attributes;for(let l in i){let h=i[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],f=r[l];for(let d=0,m=f.length;d<m;d++)h.push(f[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},_h=new Yt,_i=new ua,Ir=new ai,xh=new P,Ji=new P,Ki=new P,ji=new P,zo=new P,Dr=new P,Ur=new ft,Nr=new ft,zr=new ft,vh=new P,yh=new P,Mh=new P,Fr=new P,Or=new P,Qt=class extends Fe{constructor(t=new Se,e=new Ve){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(r&&a){Dr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],f=r[c];h!==0&&(zo.fromBufferAttribute(f,t),o?Dr.addScaledVector(zo,h):Dr.addScaledVector(zo.sub(e),h))}e.add(Dr)}return e}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ir.copy(n.boundingSphere),Ir.applyMatrix4(r),_i.copy(t.ray).recast(t.near),!(Ir.containsPoint(_i.origin)===!1&&(_i.intersectSphere(Ir,xh)===null||_i.origin.distanceToSquared(xh)>(t.far-t.near)**2))&&(_h.copy(r).invert(),_i.copy(t.ray).applyMatrix4(_h),!(n.boundingBox!==null&&_i.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,_i)))}_computeIntersections(t,e,n){let i,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,d=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){let p=d[g],u=o[p.materialIndex],v=Math.max(p.start,m.start),x=Math.min(a.count,Math.min(p.start+p.count,m.start+m.count));for(let S=v,C=x;S<C;S+=3){let R=a.getX(S),A=a.getX(S+1),q=a.getX(S+2);i=Br(this,u,t,n,l,h,f,R,A,q),i&&(i.faceIndex=Math.floor(S/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{let g=Math.max(0,m.start),_=Math.min(a.count,m.start+m.count);for(let p=g,u=_;p<u;p+=3){let v=a.getX(p),x=a.getX(p+1),S=a.getX(p+2);i=Br(this,o,t,n,l,h,f,v,x,S),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){let p=d[g],u=o[p.materialIndex],v=Math.max(p.start,m.start),x=Math.min(c.count,Math.min(p.start+p.count,m.start+m.count));for(let S=v,C=x;S<C;S+=3){let R=S,A=S+1,q=S+2;i=Br(this,u,t,n,l,h,f,R,A,q),i&&(i.faceIndex=Math.floor(S/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{let g=Math.max(0,m.start),_=Math.min(c.count,m.start+m.count);for(let p=g,u=_;p<u;p+=3){let v=p,x=p+1,S=p+2;i=Br(this,o,t,n,l,h,f,v,x,S),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}}};function xd(s,t,e,n,i,r,o,a){let c;if(t.side===ze?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,t.side===Tn,a),c===null)return null;Or.copy(a),Or.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo(Or);return l<e.near||l>e.far?null:{distance:l,point:Or.clone(),object:s}}function Br(s,t,e,n,i,r,o,a,c,l){s.getVertexPosition(a,Ji),s.getVertexPosition(c,Ki),s.getVertexPosition(l,ji);let h=xd(s,t,e,n,Ji,Ki,ji,Fr);if(h){i&&(Ur.fromBufferAttribute(i,a),Nr.fromBufferAttribute(i,c),zr.fromBufferAttribute(i,l),h.uv=Si.getInterpolation(Fr,Ji,Ki,ji,Ur,Nr,zr,new ft)),r&&(Ur.fromBufferAttribute(r,a),Nr.fromBufferAttribute(r,c),zr.fromBufferAttribute(r,l),h.uv1=Si.getInterpolation(Fr,Ji,Ki,ji,Ur,Nr,zr,new ft),h.uv2=h.uv1),o&&(vh.fromBufferAttribute(o,a),yh.fromBufferAttribute(o,c),Mh.fromBufferAttribute(o,l),h.normal=Si.getInterpolation(Fr,Ji,Ki,ji,vh,yh,Mh,new P),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new P,materialIndex:0};Si.getNormal(Ji,Ki,ji,f.normal),h.face=f}return h}var wi=class s extends Se{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],f=[],d=0,m=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,i,o,2),g("x","z","y",1,-1,t,n,-e,i,o,3),g("x","y","z",1,-1,t,e,n,i,r,4),g("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new se(l,3)),this.setAttribute("normal",new se(h,3)),this.setAttribute("uv",new se(f,2));function g(_,p,u,v,x,S,C,R,A,q,E){let T=S/A,k=C/q,rt=S/2,ht=C/2,D=R/2,V=A+1,$=q+1,G=0,H=0,J=new P;for(let Q=0;Q<$;Q++){let it=Q*k-ht;for(let N=0;N<V;N++){let I=N*T-rt;J[_]=I*v,J[p]=it*x,J[u]=D,l.push(J.x,J.y,J.z),J[_]=0,J[p]=0,J[u]=R>0?1:-1,h.push(J.x,J.y,J.z),f.push(N/A),f.push(1-Q/q),G+=1}}for(let Q=0;Q<q;Q++)for(let it=0;it<A;it++){let N=d+it+V*Q,I=d+it+V*(Q+1),z=d+(it+1)+V*(Q+1),O=d+(it+1)+V*Q;c.push(N,I,O),c.push(I,z,O),H+=6}a.addGroup(m,H,E),m+=H,d+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function vs(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Ze(s){let t={};for(let e=0;e<s.length;e++){let n=vs(s[e]);for(let i in n)t[i]=n[i]}return t}function vd(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function gu(s){return s.getRenderTarget()===null?s.outputColorSpace:jt.workingColorSpace}var yd={clone:vs,merge:Ze},Md=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Sd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,hn=class extends Wn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Md,this.fragmentShader=Sd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=vs(t.uniforms),this.uniformsGroups=vd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},ma=class extends Fe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Yt,this.projectionMatrix=new Yt,this.projectionMatrixInverse=new Yt,this.coordinateSystem=kn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ne=class extends ma{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ec*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(vo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ec*2*Math.atan(Math.tan(vo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(vo*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,e-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Qi=-90,ts=1,rc=class extends Fe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Ne(Qi,ts,t,e);i.layers=this.layers,this.add(i);let r=new Ne(Qi,ts,t,e);r.layers=this.layers,this.add(r);let o=new Ne(Qi,ts,t,e);o.layers=this.layers,this.add(o);let a=new Ne(Qi,ts,t,e);a.layers=this.layers,this.add(a);let c=new Ne(Qi,ts,t,e);c.layers=this.layers,this.add(c);let l=new Ne(Qi,ts,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===kn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===aa)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,c),t.setRenderTarget(n,4,i),t.render(e,l),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(f,d,m),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},ga=class extends en{constructor(t,e,n,i,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:ds,super(t,e,n,i,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ac=class extends _n{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];e.encoding!==void 0&&(qs("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),e.colorSpace=e.encoding===Ti?he:cn),this.texture=new ga(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:tn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new wi(5,5,5),r=new hn({name:"CubemapFromEquirect",uniforms:vs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ze,blending:ei});r.uniforms.tEquirect.value=e;let o=new Qt(i,r),a=e.minFilter;return e.minFilter===gs&&(e.minFilter=tn),new rc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,i){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}},Fo=new P,Ed=new P,bd=new qt,mn=class{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Fo.subVectors(n,e).cross(Ed.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Fo),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||bd.getNormalMatrix(t),i=this.coplanarPoint(Fo).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},xi=new ai,kr=new P,Ai=class{constructor(t=new mn,e=new mn,n=new mn,i=new mn,r=new mn,o=new mn){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=kn){let n=this.planes,i=t.elements,r=i[0],o=i[1],a=i[2],c=i[3],l=i[4],h=i[5],f=i[6],d=i[7],m=i[8],g=i[9],_=i[10],p=i[11],u=i[12],v=i[13],x=i[14],S=i[15];if(n[0].setComponents(c-r,d-l,p-m,S-u).normalize(),n[1].setComponents(c+r,d+l,p+m,S+u).normalize(),n[2].setComponents(c+o,d+h,p+g,S+v).normalize(),n[3].setComponents(c-o,d-h,p-g,S-v).normalize(),n[4].setComponents(c-a,d-f,p-_,S-x).normalize(),e===kn)n[5].setComponents(c+a,d+f,p+_,S+x).normalize();else if(e===aa)n[5].setComponents(a,f,_,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),xi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),xi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(xi)}intersectsSprite(t){return xi.center.set(0,0,0),xi.radius=.7071067811865476,xi.applyMatrix4(t.matrixWorld),this.intersectsSphere(xi)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(kr.x=i.normal.x>0?t.max.x:t.min.x,kr.y=i.normal.y>0?t.max.y:t.min.y,kr.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(kr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function _u(){let s=null,t=!1,e=null,n=null;function i(r,o){e(r,o),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Td(s,t){let e=t.isWebGL2,n=new WeakMap;function i(l,h){let f=l.array,d=l.usage,m=f.byteLength,g=s.createBuffer();s.bindBuffer(h,g),s.bufferData(h,f,d),l.onUploadCallback();let _;if(f instanceof Float32Array)_=s.FLOAT;else if(f instanceof Uint16Array)if(l.isFloat16BufferAttribute)if(e)_=s.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else _=s.UNSIGNED_SHORT;else if(f instanceof Int16Array)_=s.SHORT;else if(f instanceof Uint32Array)_=s.UNSIGNED_INT;else if(f instanceof Int32Array)_=s.INT;else if(f instanceof Int8Array)_=s.BYTE;else if(f instanceof Uint8Array)_=s.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)_=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:g,type:_,bytesPerElement:f.BYTES_PER_ELEMENT,version:l.version,size:m}}function r(l,h,f){let d=h.array,m=h._updateRange,g=h.updateRanges;if(s.bindBuffer(f,l),m.count===-1&&g.length===0&&s.bufferSubData(f,0,d),g.length!==0){for(let _=0,p=g.length;_<p;_++){let u=g[_];e?s.bufferSubData(f,u.start*d.BYTES_PER_ELEMENT,d,u.start,u.count):s.bufferSubData(f,u.start*d.BYTES_PER_ELEMENT,d.subarray(u.start,u.start+u.count))}h.clearUpdateRanges()}m.count!==-1&&(e?s.bufferSubData(f,m.offset*d.BYTES_PER_ELEMENT,d,m.offset,m.count):s.bufferSubData(f,m.offset*d.BYTES_PER_ELEMENT,d.subarray(m.offset,m.offset+m.count)),m.count=-1),h.onUploadCallback()}function o(l){return l.isInterleavedBufferAttribute&&(l=l.data),n.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=n.get(l);h&&(s.deleteBuffer(h.buffer),n.delete(l))}function c(l,h){if(l.isGLBufferAttribute){let d=n.get(l);(!d||d.version<l.version)&&n.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}l.isInterleavedBufferAttribute&&(l=l.data);let f=n.get(l);if(f===void 0)n.set(l,i(l,h));else if(f.version<l.version){if(f.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(f.buffer,l,h),f.version=l.version}}return{get:o,remove:a,update:c}}var wn=class s extends Se{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(i),l=a+1,h=c+1,f=t/a,d=e/c,m=[],g=[],_=[],p=[];for(let u=0;u<h;u++){let v=u*d-o;for(let x=0;x<l;x++){let S=x*f-r;g.push(S,-v,0),_.push(0,0,1),p.push(x/a),p.push(1-u/c)}}for(let u=0;u<c;u++)for(let v=0;v<a;v++){let x=v+l*u,S=v+l*(u+1),C=v+1+l*(u+1),R=v+1+l*u;m.push(x,S,R),m.push(S,C,R)}this.setIndex(m),this.setAttribute("position",new se(g,3)),this.setAttribute("normal",new se(_,3)),this.setAttribute("uv",new se(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},wd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ad=`#ifdef USE_ALPHAHASH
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
#endif`,Rd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Cd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Pd=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,Ld=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Id=`#ifdef USE_AOMAP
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
#endif`,Dd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ud=`#ifdef USE_BATCHING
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
#endif`,Nd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,zd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Fd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Od=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Bd=`#ifdef USE_IRIDESCENCE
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
#endif`,kd=`#ifdef USE_BUMPMAP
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
#endif`,Hd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Vd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Gd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Wd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,qd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Xd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Yd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Zd=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,$d=`#define PI 3.141592653589793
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
} // validated`,Jd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Kd=`vec3 transformedNormal = objectNormal;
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
#endif`,jd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Qd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,tp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ep=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,np="gl_FragColor = linearToOutputTexel( gl_FragColor );",ip=`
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
}`,sp=`#ifdef USE_ENVMAP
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
#endif`,rp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ap=`#ifdef USE_ENVMAP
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
#endif`,op=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,cp=`#ifdef USE_ENVMAP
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
#endif`,lp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,hp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,up=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,dp=`#ifdef USE_GRADIENTMAP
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
}`,pp=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,mp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,gp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,_p=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,xp=`uniform bool receiveShadow;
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
#endif`,vp=`#ifdef USE_ENVMAP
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
#endif`,yp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Mp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Sp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ep=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,bp=`PhysicalMaterial material;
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
#endif`,Tp=`struct PhysicalMaterial {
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
}`,wp=`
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
#endif`,Ap=`#if defined( RE_IndirectDiffuse )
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
#endif`,Rp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Cp=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Pp=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lp=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,Ip=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Dp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Up=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Np=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,zp=`#if defined( USE_POINTS_UV )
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
#endif`,Fp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Op=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Bp=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,kp=`#ifdef USE_MORPHNORMALS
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
#endif`,Hp=`#ifdef USE_MORPHTARGETS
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
#endif`,Vp=`#ifdef USE_MORPHTARGETS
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
#endif`,Gp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Wp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,qp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Zp=`#ifdef USE_NORMALMAP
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
#endif`,$p=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Jp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Kp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,jp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Qp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,tm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,em=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,nm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,im=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,sm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,rm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,am=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,om=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,lm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,hm=`float getShadowMask() {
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
}`,um=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,fm=`#ifdef USE_SKINNING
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
#endif`,dm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,pm=`#ifdef USE_SKINNING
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
#endif`,mm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,gm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,_m=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,xm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,vm=`#ifdef USE_TRANSMISSION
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
#endif`,ym=`#ifdef USE_TRANSMISSION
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
#endif`,Mm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Em=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Tm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,wm=`uniform sampler2D t2D;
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
}`,Am=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Cm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Pm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lm=`#include <common>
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
}`,Im=`#if DEPTH_PACKING == 3200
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
}`,Dm=`#define DISTANCE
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
}`,Um=`#define DISTANCE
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
}`,Nm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,zm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fm=`uniform float scale;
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
}`,Om=`uniform vec3 diffuse;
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
}`,Bm=`#include <common>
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
}`,km=`uniform vec3 diffuse;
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
}`,Hm=`#define LAMBERT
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
}`,Vm=`#define LAMBERT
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
}`,Gm=`#define MATCAP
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
}`,Wm=`#define MATCAP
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
}`,qm=`#define NORMAL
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
}`,Xm=`#define NORMAL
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
}`,Ym=`#define PHONG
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
}`,Zm=`#define PHONG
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
}`,$m=`#define STANDARD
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
}`,Jm=`#define STANDARD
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
}`,Km=`#define TOON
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
}`,jm=`#define TOON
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
}`,Qm=`uniform float size;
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
}`,tg=`uniform vec3 diffuse;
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
}`,eg=`#include <common>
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
}`,ng=`uniform vec3 color;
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
}`,ig=`uniform float rotation;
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
}`,sg=`uniform vec3 diffuse;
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
}`,Ft={alphahash_fragment:wd,alphahash_pars_fragment:Ad,alphamap_fragment:Rd,alphamap_pars_fragment:Cd,alphatest_fragment:Pd,alphatest_pars_fragment:Ld,aomap_fragment:Id,aomap_pars_fragment:Dd,batching_pars_vertex:Ud,batching_vertex:Nd,begin_vertex:zd,beginnormal_vertex:Fd,bsdfs:Od,iridescence_fragment:Bd,bumpmap_pars_fragment:kd,clipping_planes_fragment:Hd,clipping_planes_pars_fragment:Vd,clipping_planes_pars_vertex:Gd,clipping_planes_vertex:Wd,color_fragment:qd,color_pars_fragment:Xd,color_pars_vertex:Yd,color_vertex:Zd,common:$d,cube_uv_reflection_fragment:Jd,defaultnormal_vertex:Kd,displacementmap_pars_vertex:jd,displacementmap_vertex:Qd,emissivemap_fragment:tp,emissivemap_pars_fragment:ep,colorspace_fragment:np,colorspace_pars_fragment:ip,envmap_fragment:sp,envmap_common_pars_fragment:rp,envmap_pars_fragment:ap,envmap_pars_vertex:op,envmap_physical_pars_fragment:vp,envmap_vertex:cp,fog_vertex:lp,fog_pars_vertex:hp,fog_fragment:up,fog_pars_fragment:fp,gradientmap_pars_fragment:dp,lightmap_fragment:pp,lightmap_pars_fragment:mp,lights_lambert_fragment:gp,lights_lambert_pars_fragment:_p,lights_pars_begin:xp,lights_toon_fragment:yp,lights_toon_pars_fragment:Mp,lights_phong_fragment:Sp,lights_phong_pars_fragment:Ep,lights_physical_fragment:bp,lights_physical_pars_fragment:Tp,lights_fragment_begin:wp,lights_fragment_maps:Ap,lights_fragment_end:Rp,logdepthbuf_fragment:Cp,logdepthbuf_pars_fragment:Pp,logdepthbuf_pars_vertex:Lp,logdepthbuf_vertex:Ip,map_fragment:Dp,map_pars_fragment:Up,map_particle_fragment:Np,map_particle_pars_fragment:zp,metalnessmap_fragment:Fp,metalnessmap_pars_fragment:Op,morphcolor_vertex:Bp,morphnormal_vertex:kp,morphtarget_pars_vertex:Hp,morphtarget_vertex:Vp,normal_fragment_begin:Gp,normal_fragment_maps:Wp,normal_pars_fragment:qp,normal_pars_vertex:Xp,normal_vertex:Yp,normalmap_pars_fragment:Zp,clearcoat_normal_fragment_begin:$p,clearcoat_normal_fragment_maps:Jp,clearcoat_pars_fragment:Kp,iridescence_pars_fragment:jp,opaque_fragment:Qp,packing:tm,premultiplied_alpha_fragment:em,project_vertex:nm,dithering_fragment:im,dithering_pars_fragment:sm,roughnessmap_fragment:rm,roughnessmap_pars_fragment:am,shadowmap_pars_fragment:om,shadowmap_pars_vertex:cm,shadowmap_vertex:lm,shadowmask_pars_fragment:hm,skinbase_vertex:um,skinning_pars_vertex:fm,skinning_vertex:dm,skinnormal_vertex:pm,specularmap_fragment:mm,specularmap_pars_fragment:gm,tonemapping_fragment:_m,tonemapping_pars_fragment:xm,transmission_fragment:vm,transmission_pars_fragment:ym,uv_pars_fragment:Mm,uv_pars_vertex:Sm,uv_vertex:Em,worldpos_vertex:bm,background_vert:Tm,background_frag:wm,backgroundCube_vert:Am,backgroundCube_frag:Rm,cube_vert:Cm,cube_frag:Pm,depth_vert:Lm,depth_frag:Im,distanceRGBA_vert:Dm,distanceRGBA_frag:Um,equirect_vert:Nm,equirect_frag:zm,linedashed_vert:Fm,linedashed_frag:Om,meshbasic_vert:Bm,meshbasic_frag:km,meshlambert_vert:Hm,meshlambert_frag:Vm,meshmatcap_vert:Gm,meshmatcap_frag:Wm,meshnormal_vert:qm,meshnormal_frag:Xm,meshphong_vert:Ym,meshphong_frag:Zm,meshphysical_vert:$m,meshphysical_frag:Jm,meshtoon_vert:Km,meshtoon_frag:jm,points_vert:Qm,points_frag:tg,shadow_vert:eg,shadow_frag:ng,sprite_vert:ig,sprite_frag:sg},gt={common:{diffuse:{value:new Rt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qt}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qt},normalScale:{value:new ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Rt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Rt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0},uvTransform:{value:new qt}},sprite:{diffuse:{value:new Rt(16777215)},opacity:{value:1},center:{value:new ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}}},En={basic:{uniforms:Ze([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.fog]),vertexShader:Ft.meshbasic_vert,fragmentShader:Ft.meshbasic_frag},lambert:{uniforms:Ze([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new Rt(0)}}]),vertexShader:Ft.meshlambert_vert,fragmentShader:Ft.meshlambert_frag},phong:{uniforms:Ze([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new Rt(0)},specular:{value:new Rt(1118481)},shininess:{value:30}}]),vertexShader:Ft.meshphong_vert,fragmentShader:Ft.meshphong_frag},standard:{uniforms:Ze([gt.common,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.roughnessmap,gt.metalnessmap,gt.fog,gt.lights,{emissive:{value:new Rt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ft.meshphysical_vert,fragmentShader:Ft.meshphysical_frag},toon:{uniforms:Ze([gt.common,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.gradientmap,gt.fog,gt.lights,{emissive:{value:new Rt(0)}}]),vertexShader:Ft.meshtoon_vert,fragmentShader:Ft.meshtoon_frag},matcap:{uniforms:Ze([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,{matcap:{value:null}}]),vertexShader:Ft.meshmatcap_vert,fragmentShader:Ft.meshmatcap_frag},points:{uniforms:Ze([gt.points,gt.fog]),vertexShader:Ft.points_vert,fragmentShader:Ft.points_frag},dashed:{uniforms:Ze([gt.common,gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ft.linedashed_vert,fragmentShader:Ft.linedashed_frag},depth:{uniforms:Ze([gt.common,gt.displacementmap]),vertexShader:Ft.depth_vert,fragmentShader:Ft.depth_frag},normal:{uniforms:Ze([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,{opacity:{value:1}}]),vertexShader:Ft.meshnormal_vert,fragmentShader:Ft.meshnormal_frag},sprite:{uniforms:Ze([gt.sprite,gt.fog]),vertexShader:Ft.sprite_vert,fragmentShader:Ft.sprite_frag},background:{uniforms:{uvTransform:{value:new qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ft.background_vert,fragmentShader:Ft.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Ft.backgroundCube_vert,fragmentShader:Ft.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ft.cube_vert,fragmentShader:Ft.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ft.equirect_vert,fragmentShader:Ft.equirect_frag},distanceRGBA:{uniforms:Ze([gt.common,gt.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ft.distanceRGBA_vert,fragmentShader:Ft.distanceRGBA_frag},shadow:{uniforms:Ze([gt.lights,gt.fog,{color:{value:new Rt(0)},opacity:{value:1}}]),vertexShader:Ft.shadow_vert,fragmentShader:Ft.shadow_frag}};En.physical={uniforms:Ze([En.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qt},clearcoatNormalScale:{value:new ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qt},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qt},sheen:{value:0},sheenColor:{value:new Rt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qt},transmissionSamplerSize:{value:new ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qt},attenuationDistance:{value:0},attenuationColor:{value:new Rt(0)},specularColor:{value:new Rt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qt},anisotropyVector:{value:new ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qt}}]),vertexShader:Ft.meshphysical_vert,fragmentShader:Ft.meshphysical_frag};var Hr={r:0,b:0,g:0};function rg(s,t,e,n,i,r,o){let a=new Rt(0),c=r===!0?0:1,l,h,f=null,d=0,m=null;function g(p,u){let v=!1,x=u.isScene===!0?u.background:null;x&&x.isTexture&&(x=(u.backgroundBlurriness>0?e:t).get(x)),x===null?_(a,c):x&&x.isColor&&(_(x,1),v=!0);let S=s.xr.getEnvironmentBlendMode();S==="additive"?n.buffers.color.setClear(0,0,0,1,o):S==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||v)&&s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil),x&&(x.isCubeTexture||x.mapping===Na)?(h===void 0&&(h=new Qt(new wi(1,1,1),new hn({name:"BackgroundCubeMaterial",uniforms:vs(En.backgroundCube.uniforms),vertexShader:En.backgroundCube.vertexShader,fragmentShader:En.backgroundCube.fragmentShader,side:ze,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,R,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=u.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=u.backgroundIntensity,h.material.toneMapped=jt.getTransfer(x.colorSpace)!==re,(f!==x||d!==x.version||m!==s.toneMapping)&&(h.material.needsUpdate=!0,f=x,d=x.version,m=s.toneMapping),h.layers.enableAll(),p.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Qt(new wn(2,2),new hn({name:"BackgroundMaterial",uniforms:vs(En.background.uniforms),vertexShader:En.background.vertexShader,fragmentShader:En.background.fragmentShader,side:Tn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=u.backgroundIntensity,l.material.toneMapped=jt.getTransfer(x.colorSpace)!==re,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(f!==x||d!==x.version||m!==s.toneMapping)&&(l.material.needsUpdate=!0,f=x,d=x.version,m=s.toneMapping),l.layers.enableAll(),p.unshift(l,l.geometry,l.material,0,0,null))}function _(p,u){p.getRGB(Hr,gu(s)),n.buffers.color.setClear(Hr.r,Hr.g,Hr.b,u,o)}return{getClearColor:function(){return a},setClearColor:function(p,u=1){a.set(p),c=u,_(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(p){c=p,_(a,c)},render:g}}function ag(s,t,e,n){let i=s.getParameter(s.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:t.get("OES_vertex_array_object"),o=n.isWebGL2||r!==null,a={},c=p(null),l=c,h=!1;function f(D,V,$,G,H){let J=!1;if(o){let Q=_(G,$,V);l!==Q&&(l=Q,m(l.object)),J=u(D,G,$,H),J&&v(D,G,$,H)}else{let Q=V.wireframe===!0;(l.geometry!==G.id||l.program!==$.id||l.wireframe!==Q)&&(l.geometry=G.id,l.program=$.id,l.wireframe=Q,J=!0)}H!==null&&e.update(H,s.ELEMENT_ARRAY_BUFFER),(J||h)&&(h=!1,q(D,V,$,G),H!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function d(){return n.isWebGL2?s.createVertexArray():r.createVertexArrayOES()}function m(D){return n.isWebGL2?s.bindVertexArray(D):r.bindVertexArrayOES(D)}function g(D){return n.isWebGL2?s.deleteVertexArray(D):r.deleteVertexArrayOES(D)}function _(D,V,$){let G=$.wireframe===!0,H=a[D.id];H===void 0&&(H={},a[D.id]=H);let J=H[V.id];J===void 0&&(J={},H[V.id]=J);let Q=J[G];return Q===void 0&&(Q=p(d()),J[G]=Q),Q}function p(D){let V=[],$=[],G=[];for(let H=0;H<i;H++)V[H]=0,$[H]=0,G[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:$,attributeDivisors:G,object:D,attributes:{},index:null}}function u(D,V,$,G){let H=l.attributes,J=V.attributes,Q=0,it=$.getAttributes();for(let N in it)if(it[N].location>=0){let z=H[N],O=J[N];if(O===void 0&&(N==="instanceMatrix"&&D.instanceMatrix&&(O=D.instanceMatrix),N==="instanceColor"&&D.instanceColor&&(O=D.instanceColor)),z===void 0||z.attribute!==O||O&&z.data!==O.data)return!0;Q++}return l.attributesNum!==Q||l.index!==G}function v(D,V,$,G){let H={},J=V.attributes,Q=0,it=$.getAttributes();for(let N in it)if(it[N].location>=0){let z=J[N];z===void 0&&(N==="instanceMatrix"&&D.instanceMatrix&&(z=D.instanceMatrix),N==="instanceColor"&&D.instanceColor&&(z=D.instanceColor));let O={};O.attribute=z,z&&z.data&&(O.data=z.data),H[N]=O,Q++}l.attributes=H,l.attributesNum=Q,l.index=G}function x(){let D=l.newAttributes;for(let V=0,$=D.length;V<$;V++)D[V]=0}function S(D){C(D,0)}function C(D,V){let $=l.newAttributes,G=l.enabledAttributes,H=l.attributeDivisors;$[D]=1,G[D]===0&&(s.enableVertexAttribArray(D),G[D]=1),H[D]!==V&&((n.isWebGL2?s:t.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](D,V),H[D]=V)}function R(){let D=l.newAttributes,V=l.enabledAttributes;for(let $=0,G=V.length;$<G;$++)V[$]!==D[$]&&(s.disableVertexAttribArray($),V[$]=0)}function A(D,V,$,G,H,J,Q){Q===!0?s.vertexAttribIPointer(D,V,$,H,J):s.vertexAttribPointer(D,V,$,G,H,J)}function q(D,V,$,G){if(n.isWebGL2===!1&&(D.isInstancedMesh||G.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;x();let H=G.attributes,J=$.getAttributes(),Q=V.defaultAttributeValues;for(let it in J){let N=J[it];if(N.location>=0){let I=H[it];if(I===void 0&&(it==="instanceMatrix"&&D.instanceMatrix&&(I=D.instanceMatrix),it==="instanceColor"&&D.instanceColor&&(I=D.instanceColor)),I!==void 0){let z=I.normalized,O=I.itemSize,st=e.get(I);if(st===void 0)continue;let et=st.buffer,ot=st.type,pt=st.bytesPerElement,dt=n.isWebGL2===!0&&(ot===s.INT||ot===s.UNSIGNED_INT||I.gpuType===su);if(I.isInterleavedBufferAttribute){let Et=I.data,w=Et.stride,ct=I.offset;if(Et.isInstancedInterleavedBuffer){for(let Z=0;Z<N.locationSize;Z++)C(N.location+Z,Et.meshPerAttribute);D.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=Et.meshPerAttribute*Et.count)}else for(let Z=0;Z<N.locationSize;Z++)S(N.location+Z);s.bindBuffer(s.ARRAY_BUFFER,et);for(let Z=0;Z<N.locationSize;Z++)A(N.location+Z,O/N.locationSize,ot,z,w*pt,(ct+O/N.locationSize*Z)*pt,dt)}else{if(I.isInstancedBufferAttribute){for(let Et=0;Et<N.locationSize;Et++)C(N.location+Et,I.meshPerAttribute);D.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=I.meshPerAttribute*I.count)}else for(let Et=0;Et<N.locationSize;Et++)S(N.location+Et);s.bindBuffer(s.ARRAY_BUFFER,et);for(let Et=0;Et<N.locationSize;Et++)A(N.location+Et,O/N.locationSize,ot,z,O*pt,O/N.locationSize*Et*pt,dt)}}else if(Q!==void 0){let z=Q[it];if(z!==void 0)switch(z.length){case 2:s.vertexAttrib2fv(N.location,z);break;case 3:s.vertexAttrib3fv(N.location,z);break;case 4:s.vertexAttrib4fv(N.location,z);break;default:s.vertexAttrib1fv(N.location,z)}}}}R()}function E(){rt();for(let D in a){let V=a[D];for(let $ in V){let G=V[$];for(let H in G)g(G[H].object),delete G[H];delete V[$]}delete a[D]}}function T(D){if(a[D.id]===void 0)return;let V=a[D.id];for(let $ in V){let G=V[$];for(let H in G)g(G[H].object),delete G[H];delete V[$]}delete a[D.id]}function k(D){for(let V in a){let $=a[V];if($[D.id]===void 0)continue;let G=$[D.id];for(let H in G)g(G[H].object),delete G[H];delete $[D.id]}}function rt(){ht(),h=!0,l!==c&&(l=c,m(l.object))}function ht(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:f,reset:rt,resetDefaultState:ht,dispose:E,releaseStatesOfGeometry:T,releaseStatesOfProgram:k,initAttributes:x,enableAttribute:S,disableUnusedAttributes:R}}function og(s,t,e,n){let i=n.isWebGL2,r;function o(h){r=h}function a(h,f){s.drawArrays(r,h,f),e.update(f,r,1)}function c(h,f,d){if(d===0)return;let m,g;if(i)m=s,g="drawArraysInstanced";else if(m=t.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",m===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[g](r,h,f,d),e.update(f,r,d)}function l(h,f,d){if(d===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<d;g++)this.render(h[g],f[g]);else{m.multiDrawArraysWEBGL(r,h,0,f,0,d);let g=0;for(let _=0;_<d;_++)g+=f[_];e.update(g,r,1)}}this.setMode=o,this.render=a,this.renderInstances=c,this.renderMultiDraw=l}function cg(s,t,e){let n;function i(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(A){if(A==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext!="undefined"&&s.constructor.name==="WebGL2RenderingContext",a=e.precision!==void 0?e.precision:"highp",c=r(a);c!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",c,"instead."),a=c);let l=o||t.has("WEBGL_draw_buffers"),h=e.logarithmicDepthBuffer===!0,f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),d=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),_=s.getParameter(s.MAX_VERTEX_ATTRIBS),p=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),u=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),x=d>0,S=o||t.has("OES_texture_float"),C=x&&S,R=o?s.getParameter(s.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:l,getMaxAnisotropy:i,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:h,maxTextures:f,maxVertexTextures:d,maxTextureSize:m,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:p,maxVaryings:u,maxFragmentUniforms:v,vertexTextures:x,floatFragmentTextures:S,floatVertexTextures:C,maxSamples:R}}function lg(s){let t=this,e=null,n=0,i=!1,r=!1,o=new mn,a=new qt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let m=f.length!==0||d||n!==0||i;return i=d,n=f.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){e=h(f,d,0)},this.setState=function(f,d,m){let g=f.clippingPlanes,_=f.clipIntersection,p=f.clipShadows,u=s.get(f);if(!i||g===null||g.length===0||r&&!p)r?h(null):l();else{let v=r?0:n,x=v*4,S=u.clippingState||null;c.value=S,S=h(g,d,x,m);for(let C=0;C!==x;++C)S[C]=e[C];u.clippingState=S,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,d,m,g){let _=f!==null?f.length:0,p=null;if(_!==0){if(p=c.value,g!==!0||p===null){let u=m+_*4,v=d.matrixWorldInverse;a.getNormalMatrix(v),(p===null||p.length<u)&&(p=new Float32Array(u));for(let x=0,S=m;x!==_;++x,S+=4)o.copy(f[x]).applyMatrix4(v,a),o.normal.toArray(p,S),p[S+3]=o.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,p}}function hg(s){let t=new WeakMap;function e(o,a){return a===Jo?o.mapping=ds:a===Ko&&(o.mapping=ps),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Jo||a===Ko)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new ac(c.height/2);return l.fromEquirectangularTexture(s,o),t.set(o,l),o.addEventListener("dispose",i),e(l.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var ys=class extends ma{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,o=n+t,a=i+e,c=i-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},os=4,Sh=[.125,.215,.35,.446,.526,.582],Mi=20,Oo=new ys,Eh=new Rt,Bo=null,ko=0,Ho=0,vi=(1+Math.sqrt(5))/2,es=1/vi,bh=[new P(1,1,1),new P(-1,1,1),new P(1,1,-1),new P(-1,1,-1),new P(0,vi,es),new P(0,vi,-es),new P(es,0,vi),new P(-es,0,vi),new P(vi,es,0),new P(-vi,es,0)],Ri=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){Bo=this._renderer.getRenderTarget(),ko=this._renderer.getActiveCubeFace(),Ho=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,i,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ah(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Bo,ko,Ho),t.scissorTest=!1,Vr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ds||t.mapping===ps?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Bo=this._renderer.getRenderTarget(),ko=this._renderer.getActiveCubeFace(),Ho=this._renderer.getActiveMipmapLevel();let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:tn,minFilter:tn,generateMipmaps:!1,type:si,format:on,colorSpace:Vn,depthBuffer:!1},i=Th(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Th(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ug(r)),this._blurMaterial=fg(r,t,e)}return i}_compileMaterial(t){let e=new Qt(this._lodPlanes[0],t);this._renderer.compile(e,Oo)}_sceneToCubeUV(t,e,n,i){let a=new Ne(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(Eh),h.toneMapping=ni,h.autoClear=!1;let m=new Ve({name:"PMREM.Background",side:ze,depthWrite:!1,depthTest:!1}),g=new Qt(new wi,m),_=!1,p=t.background;p?p.isColor&&(m.color.copy(p),t.background=null,_=!0):(m.color.copy(Eh),_=!0);for(let u=0;u<6;u++){let v=u%3;v===0?(a.up.set(0,c[u],0),a.lookAt(l[u],0,0)):v===1?(a.up.set(0,0,c[u]),a.lookAt(0,l[u],0)):(a.up.set(0,c[u],0),a.lookAt(0,0,l[u]));let x=this._cubeSize;Vr(i,v*x,u>2?x:0,x,x),h.setRenderTarget(i),_&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=f,t.background=p}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===ds||t.mapping===ps;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ah()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=wh());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new Qt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;Vr(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,Oo)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;for(let i=1;i<this._lodPlanes.length;i++){let r=Math.sqrt(this._sigmas[i]*this._sigmas[i]-this._sigmas[i-1]*this._sigmas[i-1]),o=bh[(i-1)%bh.length];this._blur(t,i-1,i,r,o)}e.autoClear=n}_blur(t,e,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",r),this._halfBlur(o,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new Qt(this._lodPlanes[i],l),d=l.uniforms,m=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*Mi-1),_=r/g,p=isFinite(r)?1+Math.floor(h*_):Mi;p>Mi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Mi}`);let u=[],v=0;for(let A=0;A<Mi;++A){let q=A/_,E=Math.exp(-q*q/2);u.push(E),A===0?v+=E:A<p&&(v+=2*E)}for(let A=0;A<u.length;A++)u[A]=u[A]/v;d.envMap.value=t.texture,d.samples.value=p,d.weights.value=u,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:x}=this;d.dTheta.value=g,d.mipInt.value=x-n;let S=this._sizeLods[i],C=3*S*(i>x-os?i-x+os:0),R=4*(this._cubeSize-S);Vr(e,C,R,3*S,2*S),c.setRenderTarget(e),c.render(f,Oo)}};function ug(s){let t=[],e=[],n=[],i=s,r=s-os+1+Sh.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);e.push(a);let c=1/a;o>s-os?c=Sh[o-s+os-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,f=1+l,d=[h,h,f,h,f,f,h,h,f,f,h,f],m=6,g=6,_=3,p=2,u=1,v=new Float32Array(_*g*m),x=new Float32Array(p*g*m),S=new Float32Array(u*g*m);for(let R=0;R<m;R++){let A=R%3*2/3-1,q=R>2?0:-1,E=[A,q,0,A+2/3,q,0,A+2/3,q+1,0,A,q,0,A+2/3,q+1,0,A,q+1,0];v.set(E,_*g*R),x.set(d,p*g*R);let T=[R,R,R,R,R,R];S.set(T,u*g*R)}let C=new Se;C.setAttribute("position",new ce(v,_)),C.setAttribute("uv",new ce(x,p)),C.setAttribute("faceIndex",new ce(S,u)),t.push(C),i>os&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Th(s,t,e){let n=new _n(s,t,e);return n.texture.mapping=Na,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Vr(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function fg(s,t,e){let n=new Float32Array(Mi),i=new P(0,1,0);return new hn({name:"SphericalGaussianBlur",defines:{n:Mi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:qc(),fragmentShader:`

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
		`,blending:ei,depthTest:!1,depthWrite:!1})}function wh(){return new hn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:qc(),fragmentShader:`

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
		`,blending:ei,depthTest:!1,depthWrite:!1})}function Ah(){return new hn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:qc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ei,depthTest:!1,depthWrite:!1})}function qc(){return`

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
	`}function dg(s){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Jo||c===Ko,h=c===ds||c===ps;if(l||h)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let f=t.get(a);return e===null&&(e=new Ri(s)),f=l?e.fromEquirectangular(a,f):e.fromCubemap(a,f),t.set(a,f),f.texture}else{if(t.has(a))return t.get(a).texture;{let f=a.image;if(l&&f&&f.height>0||h&&f&&i(f)){e===null&&(e=new Ri(s));let d=l?e.fromEquirectangular(a):e.fromCubemap(a);return t.set(a,d),a.addEventListener("dispose",r),d.texture}else return null}}}return a}function i(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function pg(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(n){n.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(n){let i=e(n);return i===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function mg(s,t,e,n){let i={},r=new WeakMap;function o(f){let d=f.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);for(let g in d.morphAttributes){let _=d.morphAttributes[g];for(let p=0,u=_.length;p<u;p++)t.remove(_[p])}d.removeEventListener("dispose",o),delete i[d.id];let m=r.get(d);m&&(t.remove(m),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(f,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,e.memory.geometries++),d}function c(f){let d=f.attributes;for(let g in d)t.update(d[g],s.ARRAY_BUFFER);let m=f.morphAttributes;for(let g in m){let _=m[g];for(let p=0,u=_.length;p<u;p++)t.update(_[p],s.ARRAY_BUFFER)}}function l(f){let d=[],m=f.index,g=f.attributes.position,_=0;if(m!==null){let v=m.array;_=m.version;for(let x=0,S=v.length;x<S;x+=3){let C=v[x+0],R=v[x+1],A=v[x+2];d.push(C,R,R,A,A,C)}}else if(g!==void 0){let v=g.array;_=g.version;for(let x=0,S=v.length/3-1;x<S;x+=3){let C=x+0,R=x+1,A=x+2;d.push(C,R,R,A,A,C)}}else return;let p=new(pu(d)?pa:da)(d,1);p.version=_;let u=r.get(f);u&&t.remove(u),r.set(f,p)}function h(f){let d=r.get(f);if(d){let m=f.index;m!==null&&d.version<m.version&&l(f)}else l(f);return r.get(f)}return{get:a,update:c,getWireframeAttribute:h}}function gg(s,t,e,n){let i=n.isWebGL2,r;function o(m){r=m}let a,c;function l(m){a=m.type,c=m.bytesPerElement}function h(m,g){s.drawElements(r,g,a,m*c),e.update(g,r,1)}function f(m,g,_){if(_===0)return;let p,u;if(i)p=s,u="drawElementsInstanced";else if(p=t.get("ANGLE_instanced_arrays"),u="drawElementsInstancedANGLE",p===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[u](r,g,a,m*c,_),e.update(g,r,_)}function d(m,g,_){if(_===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let u=0;u<_;u++)this.render(m[u]/c,g[u]);else{p.multiDrawElementsWEBGL(r,g,0,a,m,0,_);let u=0;for(let v=0;v<_;v++)u+=g[v];e.update(u,r,1)}}this.setMode=o,this.setIndex=l,this.render=h,this.renderInstances=f,this.renderMultiDraw=d}function _g(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function xg(s,t){return s[0]-t[0]}function vg(s,t){return Math.abs(t[1])-Math.abs(s[1])}function yg(s,t,e){let n={},i=new Float32Array(8),r=new WeakMap,o=new me,a=[];for(let l=0;l<8;l++)a[l]=[l,0];function c(l,h,f){let d=l.morphTargetInfluences;if(t.isWebGL2===!0){let m=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,g=m!==void 0?m.length:0,_=r.get(h);if(_===void 0||_.count!==g){let D=function(){rt.dispose(),r.delete(h),h.removeEventListener("dispose",D)};_!==void 0&&_.texture.dispose();let v=h.morphAttributes.position!==void 0,x=h.morphAttributes.normal!==void 0,S=h.morphAttributes.color!==void 0,C=h.morphAttributes.position||[],R=h.morphAttributes.normal||[],A=h.morphAttributes.color||[],q=0;v===!0&&(q=1),x===!0&&(q=2),S===!0&&(q=3);let E=h.attributes.position.count*q,T=1;E>t.maxTextureSize&&(T=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize);let k=new Float32Array(E*T*4*g),rt=new ha(k,E,T,g);rt.type=ti,rt.needsUpdate=!0;let ht=q*4;for(let V=0;V<g;V++){let $=C[V],G=R[V],H=A[V],J=E*T*4*V;for(let Q=0;Q<$.count;Q++){let it=Q*ht;v===!0&&(o.fromBufferAttribute($,Q),k[J+it+0]=o.x,k[J+it+1]=o.y,k[J+it+2]=o.z,k[J+it+3]=0),x===!0&&(o.fromBufferAttribute(G,Q),k[J+it+4]=o.x,k[J+it+5]=o.y,k[J+it+6]=o.z,k[J+it+7]=0),S===!0&&(o.fromBufferAttribute(H,Q),k[J+it+8]=o.x,k[J+it+9]=o.y,k[J+it+10]=o.z,k[J+it+11]=H.itemSize===4?o.w:1)}}_={count:g,texture:rt,size:new ft(E,T)},r.set(h,_),h.addEventListener("dispose",D)}let p=0;for(let v=0;v<d.length;v++)p+=d[v];let u=h.morphTargetsRelative?1:1-p;f.getUniforms().setValue(s,"morphTargetBaseInfluence",u),f.getUniforms().setValue(s,"morphTargetInfluences",d),f.getUniforms().setValue(s,"morphTargetsTexture",_.texture,e),f.getUniforms().setValue(s,"morphTargetsTextureSize",_.size)}else{let m=d===void 0?0:d.length,g=n[h.id];if(g===void 0||g.length!==m){g=[];for(let x=0;x<m;x++)g[x]=[x,0];n[h.id]=g}for(let x=0;x<m;x++){let S=g[x];S[0]=x,S[1]=d[x]}g.sort(vg);for(let x=0;x<8;x++)x<m&&g[x][1]?(a[x][0]=g[x][0],a[x][1]=g[x][1]):(a[x][0]=Number.MAX_SAFE_INTEGER,a[x][1]=0);a.sort(xg);let _=h.morphAttributes.position,p=h.morphAttributes.normal,u=0;for(let x=0;x<8;x++){let S=a[x],C=S[0],R=S[1];C!==Number.MAX_SAFE_INTEGER&&R?(_&&h.getAttribute("morphTarget"+x)!==_[C]&&h.setAttribute("morphTarget"+x,_[C]),p&&h.getAttribute("morphNormal"+x)!==p[C]&&h.setAttribute("morphNormal"+x,p[C]),i[x]=R,u+=R):(_&&h.hasAttribute("morphTarget"+x)===!0&&h.deleteAttribute("morphTarget"+x),p&&h.hasAttribute("morphNormal"+x)===!0&&h.deleteAttribute("morphNormal"+x),i[x]=0)}let v=h.morphTargetsRelative?1:1-u;f.getUniforms().setValue(s,"morphTargetBaseInfluence",v),f.getUniforms().setValue(s,"morphTargetInfluences",i)}}return{update:c}}function Mg(s,t,e,n){let i=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,f=t.get(c,h);if(i.get(f)!==l&&(t.update(f),i.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;i.get(d)!==l&&(d.update(),i.set(d,l))}return f}function o(){i=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var Ms=class extends en{constructor(t,e,n,i,r,o,a,c,l,h){if(h=h!==void 0?h:bi,h!==bi&&h!==_s)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===bi&&(n=bn),n===void 0&&h===_s&&(n=Ei),super(null,i,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Re,this.minFilter=c!==void 0?c:Re,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},xu=new en,vu=new Ms(1,1);vu.compareFunction=du;var yu=new ha,Mu=new sc,Su=new ga,Rh=[],Ch=[],Ph=new Float32Array(16),Lh=new Float32Array(9),Ih=new Float32Array(4);function Ts(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=Rh[i];if(r===void 0&&(r=new Float32Array(i),Rh[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function Ce(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Pe(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Fa(s,t){let e=Ch[t];e===void 0&&(e=new Int32Array(t),Ch[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function Sg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Eg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;s.uniform2fv(this.addr,t),Pe(e,t)}}function bg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ce(e,t))return;s.uniform3fv(this.addr,t),Pe(e,t)}}function Tg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;s.uniform4fv(this.addr,t),Pe(e,t)}}function wg(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Pe(e,t)}else{if(Ce(e,n))return;Ih.set(n),s.uniformMatrix2fv(this.addr,!1,Ih),Pe(e,n)}}function Ag(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Pe(e,t)}else{if(Ce(e,n))return;Lh.set(n),s.uniformMatrix3fv(this.addr,!1,Lh),Pe(e,n)}}function Rg(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Pe(e,t)}else{if(Ce(e,n))return;Ph.set(n),s.uniformMatrix4fv(this.addr,!1,Ph),Pe(e,n)}}function Cg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Pg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;s.uniform2iv(this.addr,t),Pe(e,t)}}function Lg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ce(e,t))return;s.uniform3iv(this.addr,t),Pe(e,t)}}function Ig(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;s.uniform4iv(this.addr,t),Pe(e,t)}}function Dg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Ug(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;s.uniform2uiv(this.addr,t),Pe(e,t)}}function Ng(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ce(e,t))return;s.uniform3uiv(this.addr,t),Pe(e,t)}}function zg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;s.uniform4uiv(this.addr,t),Pe(e,t)}}function Fg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r=this.type===s.SAMPLER_2D_SHADOW?vu:xu;e.setTexture2D(t||r,i)}function Og(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Mu,i)}function Bg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Su,i)}function kg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||yu,i)}function Hg(s){switch(s){case 5126:return Sg;case 35664:return Eg;case 35665:return bg;case 35666:return Tg;case 35674:return wg;case 35675:return Ag;case 35676:return Rg;case 5124:case 35670:return Cg;case 35667:case 35671:return Pg;case 35668:case 35672:return Lg;case 35669:case 35673:return Ig;case 5125:return Dg;case 36294:return Ug;case 36295:return Ng;case 36296:return zg;case 35678:case 36198:case 36298:case 36306:case 35682:return Fg;case 35679:case 36299:case 36307:return Og;case 35680:case 36300:case 36308:case 36293:return Bg;case 36289:case 36303:case 36311:case 36292:return kg}}function Vg(s,t){s.uniform1fv(this.addr,t)}function Gg(s,t){let e=Ts(t,this.size,2);s.uniform2fv(this.addr,e)}function Wg(s,t){let e=Ts(t,this.size,3);s.uniform3fv(this.addr,e)}function qg(s,t){let e=Ts(t,this.size,4);s.uniform4fv(this.addr,e)}function Xg(s,t){let e=Ts(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Yg(s,t){let e=Ts(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Zg(s,t){let e=Ts(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function $g(s,t){s.uniform1iv(this.addr,t)}function Jg(s,t){s.uniform2iv(this.addr,t)}function Kg(s,t){s.uniform3iv(this.addr,t)}function jg(s,t){s.uniform4iv(this.addr,t)}function Qg(s,t){s.uniform1uiv(this.addr,t)}function t0(s,t){s.uniform2uiv(this.addr,t)}function e0(s,t){s.uniform3uiv(this.addr,t)}function n0(s,t){s.uniform4uiv(this.addr,t)}function i0(s,t,e){let n=this.cache,i=t.length,r=Fa(e,i);Ce(n,r)||(s.uniform1iv(this.addr,r),Pe(n,r));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||xu,r[o])}function s0(s,t,e){let n=this.cache,i=t.length,r=Fa(e,i);Ce(n,r)||(s.uniform1iv(this.addr,r),Pe(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||Mu,r[o])}function r0(s,t,e){let n=this.cache,i=t.length,r=Fa(e,i);Ce(n,r)||(s.uniform1iv(this.addr,r),Pe(n,r));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||Su,r[o])}function a0(s,t,e){let n=this.cache,i=t.length,r=Fa(e,i);Ce(n,r)||(s.uniform1iv(this.addr,r),Pe(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||yu,r[o])}function o0(s){switch(s){case 5126:return Vg;case 35664:return Gg;case 35665:return Wg;case 35666:return qg;case 35674:return Xg;case 35675:return Yg;case 35676:return Zg;case 5124:case 35670:return $g;case 35667:case 35671:return Jg;case 35668:case 35672:return Kg;case 35669:case 35673:return jg;case 5125:return Qg;case 36294:return t0;case 36295:return e0;case 36296:return n0;case 35678:case 36198:case 36298:case 36306:case 35682:return i0;case 35679:case 36299:case 36307:return s0;case 35680:case 36300:case 36308:case 36293:return r0;case 36289:case 36303:case 36311:case 36292:return a0}}var oc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Hg(e.type)}},cc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=o0(e.type)}},lc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(t,e[a.id],n)}}},Vo=/(\w+)(\])?(\[|\.)?/g;function Dh(s,t){s.seq.push(t),s.map[t.id]=t}function c0(s,t,e){let n=s.name,i=n.length;for(Vo.lastIndex=0;;){let r=Vo.exec(n),o=Vo.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){Dh(e,l===void 0?new oc(a,s,t):new cc(a,s,t));break}else{let f=e.map[a];f===void 0&&(f=new lc(a),Dh(e,f)),e=f}}}var fs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=t.getActiveUniform(e,i),o=t.getUniformLocation(e,r.name);c0(r,o,this)}}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let o=t[i];o.id in e&&n.push(o)}return n}};function Uh(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var l0=37297,h0=0;function u0(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}function f0(s){let t=jt.getPrimaries(jt.workingColorSpace),e=jt.getPrimaries(s),n;switch(t===e?n="":t===ra&&e===sa?n="LinearDisplayP3ToLinearSRGB":t===sa&&e===ra&&(n="LinearSRGBToLinearDisplayP3"),s){case Vn:case za:return[n,"LinearTransferOETF"];case he:case Wc:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",s),[n,"LinearTransferOETF"]}}function Nh(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+u0(s.getShaderSource(t),o)}else return i}function d0(s,t){let e=f0(t);return`vec4 ${s}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function p0(s,t){let e;switch(t){case Df:e="Linear";break;case Uf:e="Reinhard";break;case Nf:e="OptimizedCineon";break;case Vc:e="ACESFilmic";break;case Ff:e="AgX";break;case zf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function m0(s){return[s.extensionDerivatives||s.envMapCubeUVHeight||s.bumpMap||s.normalMapTangentSpace||s.clearcoatNormalMap||s.flatShading||s.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(s.extensionFragDepth||s.logarithmicDepthBuffer)&&s.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",s.extensionDrawBuffers&&s.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(s.extensionShaderTextureLOD||s.envMap||s.transmission)&&s.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(cs).join(`
`)}function g0(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(cs).join(`
`)}function _0(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function x0(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function cs(s){return s!==""}function zh(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Fh(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var v0=/^[ \t]*#include +<([\w\d./]+)>/gm;function hc(s){return s.replace(v0,M0)}var y0=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function M0(s,t){let e=Ft[t];if(e===void 0){let n=y0.get(t);if(n!==void 0)e=Ft[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return hc(e)}var S0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Oh(s){return s.replace(S0,E0)}function E0(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Bh(s){let t="precision "+s.precision+` float;
precision `+s.precision+" int;";return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function b0(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===eu?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===Ua?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===On&&(t="SHADOWMAP_TYPE_VSM"),t}function T0(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case ds:case ps:t="ENVMAP_TYPE_CUBE";break;case Na:t="ENVMAP_TYPE_CUBE_UV";break}return t}function w0(s){let t="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===ps&&(t="ENVMAP_MODE_REFRACTION"),t}function A0(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case nu:t="ENVMAP_BLENDING_MULTIPLY";break;case Lf:t="ENVMAP_BLENDING_MIX";break;case If:t="ENVMAP_BLENDING_ADD";break}return t}function R0(s){let t=s.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function C0(s,t,e,n){let i=s.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=b0(e),l=T0(e),h=w0(e),f=A0(e),d=R0(e),m=e.isWebGL2?"":m0(e),g=g0(e),_=_0(r),p=i.createProgram(),u,v,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(u=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(cs).join(`
`),u.length>0&&(u+=`
`),v=[m,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(cs).join(`
`),v.length>0&&(v+=`
`)):(u=[Bh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(cs).join(`
`),v=[m,Bh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ni?"#define TONE_MAPPING":"",e.toneMapping!==ni?Ft.tonemapping_pars_fragment:"",e.toneMapping!==ni?p0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ft.colorspace_pars_fragment,d0("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(cs).join(`
`)),o=hc(o),o=zh(o,e),o=Fh(o,e),a=hc(a),a=zh(a,e),a=Fh(a,e),o=Oh(o),a=Oh(a),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,u=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+u,v=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===sh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===sh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let S=x+u+o,C=x+v+a,R=Uh(i,i.VERTEX_SHADER,S),A=Uh(i,i.FRAGMENT_SHADER,C);i.attachShader(p,R),i.attachShader(p,A),e.index0AttributeName!==void 0?i.bindAttribLocation(p,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function q(rt){if(s.debug.checkShaderErrors){let ht=i.getProgramInfoLog(p).trim(),D=i.getShaderInfoLog(R).trim(),V=i.getShaderInfoLog(A).trim(),$=!0,G=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if($=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,p,R,A);else{let H=Nh(i,R,"vertex"),J=Nh(i,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Program Info Log: `+ht+`
`+H+`
`+J)}else ht!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ht):(D===""||V==="")&&(G=!1);G&&(rt.diagnostics={runnable:$,programLog:ht,vertexShader:{log:D,prefix:u},fragmentShader:{log:V,prefix:v}})}i.deleteShader(R),i.deleteShader(A),E=new fs(i,p),T=x0(i,p)}let E;this.getUniforms=function(){return E===void 0&&q(this),E};let T;this.getAttributes=function(){return T===void 0&&q(this),T};let k=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return k===!1&&(k=i.getProgramParameter(p,l0)),k},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=h0++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=R,this.fragmentShader=A,this}var P0=0,uc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new fc(t),e.set(t,n)),n}},fc=class{constructor(t){this.id=P0++,this.code=t,this.usedTimes=0}};function L0(s,t,e,n,i,r,o){let a=new fa,c=new uc,l=[],h=i.isWebGL2,f=i.logarithmicDepthBuffer,d=i.vertexTextures,m=i.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(E){return E===0?"uv":`uv${E}`}function p(E,T,k,rt,ht){let D=rt.fog,V=ht.geometry,$=E.isMeshStandardMaterial?rt.environment:null,G=(E.isMeshStandardMaterial?e:t).get(E.envMap||$),H=G&&G.mapping===Na?G.image.height:null,J=g[E.type];E.precision!==null&&(m=i.getMaxPrecision(E.precision),m!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",m,"instead."));let Q=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,it=Q!==void 0?Q.length:0,N=0;V.morphAttributes.position!==void 0&&(N=1),V.morphAttributes.normal!==void 0&&(N=2),V.morphAttributes.color!==void 0&&(N=3);let I,z,O,st;if(J){let qe=En[J];I=qe.vertexShader,z=qe.fragmentShader}else I=E.vertexShader,z=E.fragmentShader,c.update(E),O=c.getVertexShaderID(E),st=c.getFragmentShaderID(E);let et=s.getRenderTarget(),ot=ht.isInstancedMesh===!0,pt=ht.isBatchedMesh===!0,dt=!!E.map,Et=!!E.matcap,w=!!G,ct=!!E.aoMap,Z=!!E.lightMap,lt=!!E.bumpMap,K=!!E.normalMap,F=!!E.displacementMap,at=!!E.emissiveMap,M=!!E.metalnessMap,y=!!E.roughnessMap,L=E.anisotropy>0,W=E.clearcoat>0,nt=E.iridescence>0,j=E.sheen>0,xt=E.transmission>0,_t=L&&!!E.anisotropyMap,bt=W&&!!E.clearcoatMap,Pt=W&&!!E.clearcoatNormalMap,Bt=W&&!!E.clearcoatRoughnessMap,ut=nt&&!!E.iridescenceMap,$t=nt&&!!E.iridescenceThicknessMap,Xt=j&&!!E.sheenColorMap,zt=j&&!!E.sheenRoughnessMap,Ct=!!E.specularMap,wt=!!E.specularColorMap,Ht=!!E.specularIntensityMap,Kt=xt&&!!E.transmissionMap,de=xt&&!!E.thicknessMap,Gt=!!E.gradientMap,mt=!!E.alphaMap,U=E.alphaTest>0,vt=!!E.alphaHash,yt=!!E.extensions,Ut=!!V.attributes.uv1,Lt=!!V.attributes.uv2,ee=!!V.attributes.uv3,ne=ni;return E.toneMapped&&(et===null||et.isXRRenderTarget===!0)&&(ne=s.toneMapping),{isWebGL2:h,shaderID:J,shaderType:E.type,shaderName:E.name,vertexShader:I,fragmentShader:z,defines:E.defines,customVertexShaderID:O,customFragmentShaderID:st,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:m,batching:pt,instancing:ot,instancingColor:ot&&ht.instanceColor!==null,supportsVertexTextures:d,outputColorSpace:et===null?s.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:Vn,map:dt,matcap:Et,envMap:w,envMapMode:w&&G.mapping,envMapCubeUVHeight:H,aoMap:ct,lightMap:Z,bumpMap:lt,normalMap:K,displacementMap:d&&F,emissiveMap:at,normalMapObjectSpace:K&&E.normalMapType===$f,normalMapTangentSpace:K&&E.normalMapType===fu,metalnessMap:M,roughnessMap:y,anisotropy:L,anisotropyMap:_t,clearcoat:W,clearcoatMap:bt,clearcoatNormalMap:Pt,clearcoatRoughnessMap:Bt,iridescence:nt,iridescenceMap:ut,iridescenceThicknessMap:$t,sheen:j,sheenColorMap:Xt,sheenRoughnessMap:zt,specularMap:Ct,specularColorMap:wt,specularIntensityMap:Ht,transmission:xt,transmissionMap:Kt,thicknessMap:de,gradientMap:Gt,opaque:E.transparent===!1&&E.blending===hs,alphaMap:mt,alphaTest:U,alphaHash:vt,combine:E.combine,mapUv:dt&&_(E.map.channel),aoMapUv:ct&&_(E.aoMap.channel),lightMapUv:Z&&_(E.lightMap.channel),bumpMapUv:lt&&_(E.bumpMap.channel),normalMapUv:K&&_(E.normalMap.channel),displacementMapUv:F&&_(E.displacementMap.channel),emissiveMapUv:at&&_(E.emissiveMap.channel),metalnessMapUv:M&&_(E.metalnessMap.channel),roughnessMapUv:y&&_(E.roughnessMap.channel),anisotropyMapUv:_t&&_(E.anisotropyMap.channel),clearcoatMapUv:bt&&_(E.clearcoatMap.channel),clearcoatNormalMapUv:Pt&&_(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Bt&&_(E.clearcoatRoughnessMap.channel),iridescenceMapUv:ut&&_(E.iridescenceMap.channel),iridescenceThicknessMapUv:$t&&_(E.iridescenceThicknessMap.channel),sheenColorMapUv:Xt&&_(E.sheenColorMap.channel),sheenRoughnessMapUv:zt&&_(E.sheenRoughnessMap.channel),specularMapUv:Ct&&_(E.specularMap.channel),specularColorMapUv:wt&&_(E.specularColorMap.channel),specularIntensityMapUv:Ht&&_(E.specularIntensityMap.channel),transmissionMapUv:Kt&&_(E.transmissionMap.channel),thicknessMapUv:de&&_(E.thicknessMap.channel),alphaMapUv:mt&&_(E.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(K||L),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,vertexUv1s:Ut,vertexUv2s:Lt,vertexUv3s:ee,pointsUvs:ht.isPoints===!0&&!!V.attributes.uv&&(dt||mt),fog:!!D,useFog:E.fog===!0,fogExp2:D&&D.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:f,skinning:ht.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:it,morphTextureStride:N,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:E.dithering,shadowMapEnabled:s.shadowMap.enabled&&k.length>0,shadowMapType:s.shadowMap.type,toneMapping:ne,useLegacyLights:s._useLegacyLights,decodeVideoTexture:dt&&E.map.isVideoTexture===!0&&jt.getTransfer(E.map.colorSpace)===re,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===an,flipSided:E.side===ze,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionDerivatives:yt&&E.extensions.derivatives===!0,extensionFragDepth:yt&&E.extensions.fragDepth===!0,extensionDrawBuffers:yt&&E.extensions.drawBuffers===!0,extensionShaderTextureLOD:yt&&E.extensions.shaderTextureLOD===!0,extensionClipCullDistance:yt&&E.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()}}function u(E){let T=[];if(E.shaderID?T.push(E.shaderID):(T.push(E.customVertexShaderID),T.push(E.customFragmentShaderID)),E.defines!==void 0)for(let k in E.defines)T.push(k),T.push(E.defines[k]);return E.isRawShaderMaterial===!1&&(v(T,E),x(T,E),T.push(s.outputColorSpace)),T.push(E.customProgramCacheKey),T.join()}function v(E,T){E.push(T.precision),E.push(T.outputColorSpace),E.push(T.envMapMode),E.push(T.envMapCubeUVHeight),E.push(T.mapUv),E.push(T.alphaMapUv),E.push(T.lightMapUv),E.push(T.aoMapUv),E.push(T.bumpMapUv),E.push(T.normalMapUv),E.push(T.displacementMapUv),E.push(T.emissiveMapUv),E.push(T.metalnessMapUv),E.push(T.roughnessMapUv),E.push(T.anisotropyMapUv),E.push(T.clearcoatMapUv),E.push(T.clearcoatNormalMapUv),E.push(T.clearcoatRoughnessMapUv),E.push(T.iridescenceMapUv),E.push(T.iridescenceThicknessMapUv),E.push(T.sheenColorMapUv),E.push(T.sheenRoughnessMapUv),E.push(T.specularMapUv),E.push(T.specularColorMapUv),E.push(T.specularIntensityMapUv),E.push(T.transmissionMapUv),E.push(T.thicknessMapUv),E.push(T.combine),E.push(T.fogExp2),E.push(T.sizeAttenuation),E.push(T.morphTargetsCount),E.push(T.morphAttributeCount),E.push(T.numDirLights),E.push(T.numPointLights),E.push(T.numSpotLights),E.push(T.numSpotLightMaps),E.push(T.numHemiLights),E.push(T.numRectAreaLights),E.push(T.numDirLightShadows),E.push(T.numPointLightShadows),E.push(T.numSpotLightShadows),E.push(T.numSpotLightShadowsWithMaps),E.push(T.numLightProbes),E.push(T.shadowMapType),E.push(T.toneMapping),E.push(T.numClippingPlanes),E.push(T.numClipIntersection),E.push(T.depthPacking)}function x(E,T){a.disableAll(),T.isWebGL2&&a.enable(0),T.supportsVertexTextures&&a.enable(1),T.instancing&&a.enable(2),T.instancingColor&&a.enable(3),T.matcap&&a.enable(4),T.envMap&&a.enable(5),T.normalMapObjectSpace&&a.enable(6),T.normalMapTangentSpace&&a.enable(7),T.clearcoat&&a.enable(8),T.iridescence&&a.enable(9),T.alphaTest&&a.enable(10),T.vertexColors&&a.enable(11),T.vertexAlphas&&a.enable(12),T.vertexUv1s&&a.enable(13),T.vertexUv2s&&a.enable(14),T.vertexUv3s&&a.enable(15),T.vertexTangents&&a.enable(16),T.anisotropy&&a.enable(17),T.alphaHash&&a.enable(18),T.batching&&a.enable(19),E.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.skinning&&a.enable(4),T.morphTargets&&a.enable(5),T.morphNormals&&a.enable(6),T.morphColors&&a.enable(7),T.premultipliedAlpha&&a.enable(8),T.shadowMapEnabled&&a.enable(9),T.useLegacyLights&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),E.push(a.mask)}function S(E){let T=g[E.type],k;if(T){let rt=En[T];k=yd.clone(rt.uniforms)}else k=E.uniforms;return k}function C(E,T){let k;for(let rt=0,ht=l.length;rt<ht;rt++){let D=l[rt];if(D.cacheKey===T){k=D,++k.usedTimes;break}}return k===void 0&&(k=new C0(s,T,E,r),l.push(k)),k}function R(E){if(--E.usedTimes===0){let T=l.indexOf(E);l[T]=l[l.length-1],l.pop(),E.destroy()}}function A(E){c.remove(E)}function q(){c.dispose()}return{getParameters:p,getProgramCacheKey:u,getUniforms:S,acquireProgram:C,releaseProgram:R,releaseShaderCache:A,programs:l,dispose:q}}function I0(){let s=new WeakMap;function t(r){let o=s.get(r);return o===void 0&&(o={},s.set(r,o)),o}function e(r){s.delete(r)}function n(r,o,a){s.get(r)[o]=a}function i(){s=new WeakMap}return{get:t,remove:e,update:n,dispose:i}}function D0(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function kh(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Hh(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(f,d,m,g,_,p){let u=s[t];return u===void 0?(u={id:f.id,object:f,geometry:d,material:m,groupOrder:g,renderOrder:f.renderOrder,z:_,group:p},s[t]=u):(u.id=f.id,u.object=f,u.geometry=d,u.material=m,u.groupOrder=g,u.renderOrder=f.renderOrder,u.z=_,u.group=p),t++,u}function a(f,d,m,g,_,p){let u=o(f,d,m,g,_,p);m.transmission>0?n.push(u):m.transparent===!0?i.push(u):e.push(u)}function c(f,d,m,g,_,p){let u=o(f,d,m,g,_,p);m.transmission>0?n.unshift(u):m.transparent===!0?i.unshift(u):e.unshift(u)}function l(f,d){e.length>1&&e.sort(f||D0),n.length>1&&n.sort(d||kh),i.length>1&&i.sort(d||kh)}function h(){for(let f=t,d=s.length;f<d;f++){let m=s[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:a,unshift:c,finish:h,sort:l}}function U0(){let s=new WeakMap;function t(n,i){let r=s.get(n),o;return r===void 0?(o=new Hh,s.set(n,[o])):i>=r.length?(o=new Hh,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function N0(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new P,color:new Rt};break;case"SpotLight":e={position:new P,direction:new P,color:new Rt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new Rt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new Rt,groundColor:new Rt};break;case"RectAreaLight":e={color:new Rt,position:new P,halfWidth:new P,halfHeight:new P};break}return s[t.id]=e,e}}}function z0(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var F0=0;function O0(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function B0(s,t){let e=new N0,n=z0(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new P);let r=new P,o=new Yt,a=new Yt;function c(h,f){let d=0,m=0,g=0;for(let rt=0;rt<9;rt++)i.probe[rt].set(0,0,0);let _=0,p=0,u=0,v=0,x=0,S=0,C=0,R=0,A=0,q=0,E=0;h.sort(O0);let T=f===!0?Math.PI:1;for(let rt=0,ht=h.length;rt<ht;rt++){let D=h[rt],V=D.color,$=D.intensity,G=D.distance,H=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)d+=V.r*$*T,m+=V.g*$*T,g+=V.b*$*T;else if(D.isLightProbe){for(let J=0;J<9;J++)i.probe[J].addScaledVector(D.sh.coefficients[J],$);E++}else if(D.isDirectionalLight){let J=e.get(D);if(J.color.copy(D.color).multiplyScalar(D.intensity*T),D.castShadow){let Q=D.shadow,it=n.get(D);it.shadowBias=Q.bias,it.shadowNormalBias=Q.normalBias,it.shadowRadius=Q.radius,it.shadowMapSize=Q.mapSize,i.directionalShadow[_]=it,i.directionalShadowMap[_]=H,i.directionalShadowMatrix[_]=D.shadow.matrix,S++}i.directional[_]=J,_++}else if(D.isSpotLight){let J=e.get(D);J.position.setFromMatrixPosition(D.matrixWorld),J.color.copy(V).multiplyScalar($*T),J.distance=G,J.coneCos=Math.cos(D.angle),J.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),J.decay=D.decay,i.spot[u]=J;let Q=D.shadow;if(D.map&&(i.spotLightMap[A]=D.map,A++,Q.updateMatrices(D),D.castShadow&&q++),i.spotLightMatrix[u]=Q.matrix,D.castShadow){let it=n.get(D);it.shadowBias=Q.bias,it.shadowNormalBias=Q.normalBias,it.shadowRadius=Q.radius,it.shadowMapSize=Q.mapSize,i.spotShadow[u]=it,i.spotShadowMap[u]=H,R++}u++}else if(D.isRectAreaLight){let J=e.get(D);J.color.copy(V).multiplyScalar($),J.halfWidth.set(D.width*.5,0,0),J.halfHeight.set(0,D.height*.5,0),i.rectArea[v]=J,v++}else if(D.isPointLight){let J=e.get(D);if(J.color.copy(D.color).multiplyScalar(D.intensity*T),J.distance=D.distance,J.decay=D.decay,D.castShadow){let Q=D.shadow,it=n.get(D);it.shadowBias=Q.bias,it.shadowNormalBias=Q.normalBias,it.shadowRadius=Q.radius,it.shadowMapSize=Q.mapSize,it.shadowCameraNear=Q.camera.near,it.shadowCameraFar=Q.camera.far,i.pointShadow[p]=it,i.pointShadowMap[p]=H,i.pointShadowMatrix[p]=D.shadow.matrix,C++}i.point[p]=J,p++}else if(D.isHemisphereLight){let J=e.get(D);J.skyColor.copy(D.color).multiplyScalar($*T),J.groundColor.copy(D.groundColor).multiplyScalar($*T),i.hemi[x]=J,x++}}v>0&&(t.isWebGL2?s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=gt.LTC_FLOAT_1,i.rectAreaLTC2=gt.LTC_FLOAT_2):(i.rectAreaLTC1=gt.LTC_HALF_1,i.rectAreaLTC2=gt.LTC_HALF_2):s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=gt.LTC_FLOAT_1,i.rectAreaLTC2=gt.LTC_FLOAT_2):s.has("OES_texture_half_float_linear")===!0?(i.rectAreaLTC1=gt.LTC_HALF_1,i.rectAreaLTC2=gt.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),i.ambient[0]=d,i.ambient[1]=m,i.ambient[2]=g;let k=i.hash;(k.directionalLength!==_||k.pointLength!==p||k.spotLength!==u||k.rectAreaLength!==v||k.hemiLength!==x||k.numDirectionalShadows!==S||k.numPointShadows!==C||k.numSpotShadows!==R||k.numSpotMaps!==A||k.numLightProbes!==E)&&(i.directional.length=_,i.spot.length=u,i.rectArea.length=v,i.point.length=p,i.hemi.length=x,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.pointShadow.length=C,i.pointShadowMap.length=C,i.spotShadow.length=R,i.spotShadowMap.length=R,i.directionalShadowMatrix.length=S,i.pointShadowMatrix.length=C,i.spotLightMatrix.length=R+A-q,i.spotLightMap.length=A,i.numSpotLightShadowsWithMaps=q,i.numLightProbes=E,k.directionalLength=_,k.pointLength=p,k.spotLength=u,k.rectAreaLength=v,k.hemiLength=x,k.numDirectionalShadows=S,k.numPointShadows=C,k.numSpotShadows=R,k.numSpotMaps=A,k.numLightProbes=E,i.version=F0++)}function l(h,f){let d=0,m=0,g=0,_=0,p=0,u=f.matrixWorldInverse;for(let v=0,x=h.length;v<x;v++){let S=h[v];if(S.isDirectionalLight){let C=i.directional[d];C.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),C.direction.sub(r),C.direction.transformDirection(u),d++}else if(S.isSpotLight){let C=i.spot[g];C.position.setFromMatrixPosition(S.matrixWorld),C.position.applyMatrix4(u),C.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),C.direction.sub(r),C.direction.transformDirection(u),g++}else if(S.isRectAreaLight){let C=i.rectArea[_];C.position.setFromMatrixPosition(S.matrixWorld),C.position.applyMatrix4(u),a.identity(),o.copy(S.matrixWorld),o.premultiply(u),a.extractRotation(o),C.halfWidth.set(S.width*.5,0,0),C.halfHeight.set(0,S.height*.5,0),C.halfWidth.applyMatrix4(a),C.halfHeight.applyMatrix4(a),_++}else if(S.isPointLight){let C=i.point[m];C.position.setFromMatrixPosition(S.matrixWorld),C.position.applyMatrix4(u),m++}else if(S.isHemisphereLight){let C=i.hemi[p];C.direction.setFromMatrixPosition(S.matrixWorld),C.direction.transformDirection(u),p++}}}return{setup:c,setupView:l,state:i}}function Vh(s,t){let e=new B0(s,t),n=[],i=[];function r(){n.length=0,i.length=0}function o(f){n.push(f)}function a(f){i.push(f)}function c(f){e.setup(n,f)}function l(f){e.setupView(n,f)}return{init:r,state:{lightsArray:n,shadowsArray:i,lights:e},setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function k0(s,t){let e=new WeakMap;function n(r,o=0){let a=e.get(r),c;return a===void 0?(c=new Vh(s,t),e.set(r,[c])):o>=a.length?(c=new Vh(s,t),a.push(c)):c=a[o],c}function i(){e=new WeakMap}return{get:n,dispose:i}}var dc=class extends Wn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Yf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},pc=class extends Wn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},H0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,V0=`uniform sampler2D shadow_pass;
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
}`;function G0(s,t,e){let n=new Ai,i=new ft,r=new ft,o=new me,a=new dc({depthPacking:Zf}),c=new pc,l={},h=e.maxTextureSize,f={[Tn]:ze,[ze]:Tn,[an]:an},d=new hn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ft},radius:{value:4}},vertexShader:H0,fragmentShader:V0}),m=d.clone();m.defines.HORIZONTAL_PASS=1;let g=new Se;g.setAttribute("position",new ce(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Qt(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=eu;let u=this.type;this.render=function(R,A,q){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||R.length===0)return;let E=s.getRenderTarget(),T=s.getActiveCubeFace(),k=s.getActiveMipmapLevel(),rt=s.state;rt.setBlending(ei),rt.buffers.color.setClear(1,1,1,1),rt.buffers.depth.setTest(!0),rt.setScissorTest(!1);let ht=u!==On&&this.type===On,D=u===On&&this.type!==On;for(let V=0,$=R.length;V<$;V++){let G=R[V],H=G.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",G,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;i.copy(H.mapSize);let J=H.getFrameExtents();if(i.multiply(J),r.copy(H.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/J.x),i.x=r.x*J.x,H.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/J.y),i.y=r.y*J.y,H.mapSize.y=r.y)),H.map===null||ht===!0||D===!0){let it=this.type!==On?{minFilter:Re,magFilter:Re}:{};H.map!==null&&H.map.dispose(),H.map=new _n(i.x,i.y,it),H.map.texture.name=G.name+".shadowMap",H.camera.updateProjectionMatrix()}s.setRenderTarget(H.map),s.clear();let Q=H.getViewportCount();for(let it=0;it<Q;it++){let N=H.getViewport(it);o.set(r.x*N.x,r.y*N.y,r.x*N.z,r.y*N.w),rt.viewport(o),H.updateMatrices(G,it),n=H.getFrustum(),S(A,q,H.camera,G,this.type)}H.isPointLightShadow!==!0&&this.type===On&&v(H,q),H.needsUpdate=!1}u=this.type,p.needsUpdate=!1,s.setRenderTarget(E,T,k)};function v(R,A){let q=t.update(_);d.defines.VSM_SAMPLES!==R.blurSamples&&(d.defines.VSM_SAMPLES=R.blurSamples,m.defines.VSM_SAMPLES=R.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new _n(i.x,i.y)),d.uniforms.shadow_pass.value=R.map.texture,d.uniforms.resolution.value=R.mapSize,d.uniforms.radius.value=R.radius,s.setRenderTarget(R.mapPass),s.clear(),s.renderBufferDirect(A,null,q,d,_,null),m.uniforms.shadow_pass.value=R.mapPass.texture,m.uniforms.resolution.value=R.mapSize,m.uniforms.radius.value=R.radius,s.setRenderTarget(R.map),s.clear(),s.renderBufferDirect(A,null,q,m,_,null)}function x(R,A,q,E){let T=null,k=q.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(k!==void 0)T=k;else if(T=q.isPointLight===!0?c:a,s.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let rt=T.uuid,ht=A.uuid,D=l[rt];D===void 0&&(D={},l[rt]=D);let V=D[ht];V===void 0&&(V=T.clone(),D[ht]=V,A.addEventListener("dispose",C)),T=V}if(T.visible=A.visible,T.wireframe=A.wireframe,E===On?T.side=A.shadowSide!==null?A.shadowSide:A.side:T.side=A.shadowSide!==null?A.shadowSide:f[A.side],T.alphaMap=A.alphaMap,T.alphaTest=A.alphaTest,T.map=A.map,T.clipShadows=A.clipShadows,T.clippingPlanes=A.clippingPlanes,T.clipIntersection=A.clipIntersection,T.displacementMap=A.displacementMap,T.displacementScale=A.displacementScale,T.displacementBias=A.displacementBias,T.wireframeLinewidth=A.wireframeLinewidth,T.linewidth=A.linewidth,q.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let rt=s.properties.get(T);rt.light=q}return T}function S(R,A,q,E,T){if(R.visible===!1)return;if(R.layers.test(A.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&T===On)&&(!R.frustumCulled||n.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,R.matrixWorld);let ht=t.update(R),D=R.material;if(Array.isArray(D)){let V=ht.groups;for(let $=0,G=V.length;$<G;$++){let H=V[$],J=D[H.materialIndex];if(J&&J.visible){let Q=x(R,J,E,T);R.onBeforeShadow(s,R,A,q,ht,Q,H),s.renderBufferDirect(q,null,ht,Q,R,H),R.onAfterShadow(s,R,A,q,ht,Q,H)}}}else if(D.visible){let V=x(R,D,E,T);R.onBeforeShadow(s,R,A,q,ht,V,null),s.renderBufferDirect(q,null,ht,V,R,null),R.onAfterShadow(s,R,A,q,ht,V,null)}}let rt=R.children;for(let ht=0,D=rt.length;ht<D;ht++)S(rt[ht],A,q,E,T)}function C(R){R.target.removeEventListener("dispose",C);for(let q in l){let E=l[q],T=R.target.uuid;T in E&&(E[T].dispose(),delete E[T])}}}function W0(s,t,e){let n=e.isWebGL2;function i(){let U=!1,vt=new me,yt=null,Ut=new me(0,0,0,0);return{setMask:function(Lt){yt!==Lt&&!U&&(s.colorMask(Lt,Lt,Lt,Lt),yt=Lt)},setLocked:function(Lt){U=Lt},setClear:function(Lt,ee,ne,Le,qe){qe===!0&&(Lt*=Le,ee*=Le,ne*=Le),vt.set(Lt,ee,ne,Le),Ut.equals(vt)===!1&&(s.clearColor(Lt,ee,ne,Le),Ut.copy(vt))},reset:function(){U=!1,yt=null,Ut.set(-1,0,0,0)}}}function r(){let U=!1,vt=null,yt=null,Ut=null;return{setTest:function(Lt){Lt?pt(s.DEPTH_TEST):dt(s.DEPTH_TEST)},setMask:function(Lt){vt!==Lt&&!U&&(s.depthMask(Lt),vt=Lt)},setFunc:function(Lt){if(yt!==Lt){switch(Lt){case bf:s.depthFunc(s.NEVER);break;case Tf:s.depthFunc(s.ALWAYS);break;case wf:s.depthFunc(s.LESS);break;case ta:s.depthFunc(s.LEQUAL);break;case Af:s.depthFunc(s.EQUAL);break;case Rf:s.depthFunc(s.GEQUAL);break;case Cf:s.depthFunc(s.GREATER);break;case Pf:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}yt=Lt}},setLocked:function(Lt){U=Lt},setClear:function(Lt){Ut!==Lt&&(s.clearDepth(Lt),Ut=Lt)},reset:function(){U=!1,vt=null,yt=null,Ut=null}}}function o(){let U=!1,vt=null,yt=null,Ut=null,Lt=null,ee=null,ne=null,Le=null,qe=null;return{setTest:function(ie){U||(ie?pt(s.STENCIL_TEST):dt(s.STENCIL_TEST))},setMask:function(ie){vt!==ie&&!U&&(s.stencilMask(ie),vt=ie)},setFunc:function(ie,Xe,Sn){(yt!==ie||Ut!==Xe||Lt!==Sn)&&(s.stencilFunc(ie,Xe,Sn),yt=ie,Ut=Xe,Lt=Sn)},setOp:function(ie,Xe,Sn){(ee!==ie||ne!==Xe||Le!==Sn)&&(s.stencilOp(ie,Xe,Sn),ee=ie,ne=Xe,Le=Sn)},setLocked:function(ie){U=ie},setClear:function(ie){qe!==ie&&(s.clearStencil(ie),qe=ie)},reset:function(){U=!1,vt=null,yt=null,Ut=null,Lt=null,ee=null,ne=null,Le=null,qe=null}}}let a=new i,c=new r,l=new o,h=new WeakMap,f=new WeakMap,d={},m={},g=new WeakMap,_=[],p=null,u=!1,v=null,x=null,S=null,C=null,R=null,A=null,q=null,E=new Rt(0,0,0),T=0,k=!1,rt=null,ht=null,D=null,V=null,$=null,G=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,J=0,Q=s.getParameter(s.VERSION);Q.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(Q)[1]),H=J>=1):Q.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),H=J>=2);let it=null,N={},I=s.getParameter(s.SCISSOR_BOX),z=s.getParameter(s.VIEWPORT),O=new me().fromArray(I),st=new me().fromArray(z);function et(U,vt,yt,Ut){let Lt=new Uint8Array(4),ee=s.createTexture();s.bindTexture(U,ee),s.texParameteri(U,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(U,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let ne=0;ne<yt;ne++)n&&(U===s.TEXTURE_3D||U===s.TEXTURE_2D_ARRAY)?s.texImage3D(vt,0,s.RGBA,1,1,Ut,0,s.RGBA,s.UNSIGNED_BYTE,Lt):s.texImage2D(vt+ne,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Lt);return ee}let ot={};ot[s.TEXTURE_2D]=et(s.TEXTURE_2D,s.TEXTURE_2D,1),ot[s.TEXTURE_CUBE_MAP]=et(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(ot[s.TEXTURE_2D_ARRAY]=et(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ot[s.TEXTURE_3D]=et(s.TEXTURE_3D,s.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),c.setClear(1),l.setClear(0),pt(s.DEPTH_TEST),c.setFunc(ta),at(!1),M(El),pt(s.CULL_FACE),K(ei);function pt(U){d[U]!==!0&&(s.enable(U),d[U]=!0)}function dt(U){d[U]!==!1&&(s.disable(U),d[U]=!1)}function Et(U,vt){return m[U]!==vt?(s.bindFramebuffer(U,vt),m[U]=vt,n&&(U===s.DRAW_FRAMEBUFFER&&(m[s.FRAMEBUFFER]=vt),U===s.FRAMEBUFFER&&(m[s.DRAW_FRAMEBUFFER]=vt)),!0):!1}function w(U,vt){let yt=_,Ut=!1;if(U)if(yt=g.get(vt),yt===void 0&&(yt=[],g.set(vt,yt)),U.isWebGLMultipleRenderTargets){let Lt=U.texture;if(yt.length!==Lt.length||yt[0]!==s.COLOR_ATTACHMENT0){for(let ee=0,ne=Lt.length;ee<ne;ee++)yt[ee]=s.COLOR_ATTACHMENT0+ee;yt.length=Lt.length,Ut=!0}}else yt[0]!==s.COLOR_ATTACHMENT0&&(yt[0]=s.COLOR_ATTACHMENT0,Ut=!0);else yt[0]!==s.BACK&&(yt[0]=s.BACK,Ut=!0);Ut&&(e.isWebGL2?s.drawBuffers(yt):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(yt))}function ct(U){return p!==U?(s.useProgram(U),p=U,!0):!1}let Z={[yi]:s.FUNC_ADD,[lf]:s.FUNC_SUBTRACT,[hf]:s.FUNC_REVERSE_SUBTRACT};if(n)Z[wl]=s.MIN,Z[Al]=s.MAX;else{let U=t.get("EXT_blend_minmax");U!==null&&(Z[wl]=U.MIN_EXT,Z[Al]=U.MAX_EXT)}let lt={[uf]:s.ZERO,[ff]:s.ONE,[df]:s.SRC_COLOR,[Zo]:s.SRC_ALPHA,[vf]:s.SRC_ALPHA_SATURATE,[_f]:s.DST_COLOR,[mf]:s.DST_ALPHA,[pf]:s.ONE_MINUS_SRC_COLOR,[$o]:s.ONE_MINUS_SRC_ALPHA,[xf]:s.ONE_MINUS_DST_COLOR,[gf]:s.ONE_MINUS_DST_ALPHA,[yf]:s.CONSTANT_COLOR,[Mf]:s.ONE_MINUS_CONSTANT_COLOR,[Sf]:s.CONSTANT_ALPHA,[Ef]:s.ONE_MINUS_CONSTANT_ALPHA};function K(U,vt,yt,Ut,Lt,ee,ne,Le,qe,ie){if(U===ei){u===!0&&(dt(s.BLEND),u=!1);return}if(u===!1&&(pt(s.BLEND),u=!0),U!==cf){if(U!==v||ie!==k){if((x!==yi||R!==yi)&&(s.blendEquation(s.FUNC_ADD),x=yi,R=yi),ie)switch(U){case hs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Qr:s.blendFunc(s.ONE,s.ONE);break;case bl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Tl:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case hs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Qr:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case bl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Tl:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}S=null,C=null,A=null,q=null,E.set(0,0,0),T=0,v=U,k=ie}return}Lt=Lt||vt,ee=ee||yt,ne=ne||Ut,(vt!==x||Lt!==R)&&(s.blendEquationSeparate(Z[vt],Z[Lt]),x=vt,R=Lt),(yt!==S||Ut!==C||ee!==A||ne!==q)&&(s.blendFuncSeparate(lt[yt],lt[Ut],lt[ee],lt[ne]),S=yt,C=Ut,A=ee,q=ne),(Le.equals(E)===!1||qe!==T)&&(s.blendColor(Le.r,Le.g,Le.b,qe),E.copy(Le),T=qe),v=U,k=!1}function F(U,vt){U.side===an?dt(s.CULL_FACE):pt(s.CULL_FACE);let yt=U.side===ze;vt&&(yt=!yt),at(yt),U.blending===hs&&U.transparent===!1?K(ei):K(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),c.setFunc(U.depthFunc),c.setTest(U.depthTest),c.setMask(U.depthWrite),a.setMask(U.colorWrite);let Ut=U.stencilWrite;l.setTest(Ut),Ut&&(l.setMask(U.stencilWriteMask),l.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),l.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),L(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?pt(s.SAMPLE_ALPHA_TO_COVERAGE):dt(s.SAMPLE_ALPHA_TO_COVERAGE)}function at(U){rt!==U&&(U?s.frontFace(s.CW):s.frontFace(s.CCW),rt=U)}function M(U){U!==af?(pt(s.CULL_FACE),U!==ht&&(U===El?s.cullFace(s.BACK):U===of?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):dt(s.CULL_FACE),ht=U}function y(U){U!==D&&(H&&s.lineWidth(U),D=U)}function L(U,vt,yt){U?(pt(s.POLYGON_OFFSET_FILL),(V!==vt||$!==yt)&&(s.polygonOffset(vt,yt),V=vt,$=yt)):dt(s.POLYGON_OFFSET_FILL)}function W(U){U?pt(s.SCISSOR_TEST):dt(s.SCISSOR_TEST)}function nt(U){U===void 0&&(U=s.TEXTURE0+G-1),it!==U&&(s.activeTexture(U),it=U)}function j(U,vt,yt){yt===void 0&&(it===null?yt=s.TEXTURE0+G-1:yt=it);let Ut=N[yt];Ut===void 0&&(Ut={type:void 0,texture:void 0},N[yt]=Ut),(Ut.type!==U||Ut.texture!==vt)&&(it!==yt&&(s.activeTexture(yt),it=yt),s.bindTexture(U,vt||ot[U]),Ut.type=U,Ut.texture=vt)}function xt(){let U=N[it];U!==void 0&&U.type!==void 0&&(s.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function _t(){try{s.compressedTexImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function bt(){try{s.compressedTexImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Pt(){try{s.texSubImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Bt(){try{s.texSubImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ut(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function $t(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Xt(){try{s.texStorage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function zt(){try{s.texStorage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ct(){try{s.texImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function wt(){try{s.texImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ht(U){O.equals(U)===!1&&(s.scissor(U.x,U.y,U.z,U.w),O.copy(U))}function Kt(U){st.equals(U)===!1&&(s.viewport(U.x,U.y,U.z,U.w),st.copy(U))}function de(U,vt){let yt=f.get(vt);yt===void 0&&(yt=new WeakMap,f.set(vt,yt));let Ut=yt.get(U);Ut===void 0&&(Ut=s.getUniformBlockIndex(vt,U.name),yt.set(U,Ut))}function Gt(U,vt){let Ut=f.get(vt).get(U);h.get(vt)!==Ut&&(s.uniformBlockBinding(vt,Ut,U.__bindingPointIndex),h.set(vt,Ut))}function mt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),n===!0&&(s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null)),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),d={},it=null,N={},m={},g=new WeakMap,_=[],p=null,u=!1,v=null,x=null,S=null,C=null,R=null,A=null,q=null,E=new Rt(0,0,0),T=0,k=!1,rt=null,ht=null,D=null,V=null,$=null,O.set(0,0,s.canvas.width,s.canvas.height),st.set(0,0,s.canvas.width,s.canvas.height),a.reset(),c.reset(),l.reset()}return{buffers:{color:a,depth:c,stencil:l},enable:pt,disable:dt,bindFramebuffer:Et,drawBuffers:w,useProgram:ct,setBlending:K,setMaterial:F,setFlipSided:at,setCullFace:M,setLineWidth:y,setPolygonOffset:L,setScissorTest:W,activeTexture:nt,bindTexture:j,unbindTexture:xt,compressedTexImage2D:_t,compressedTexImage3D:bt,texImage2D:Ct,texImage3D:wt,updateUBOMapping:de,uniformBlockBinding:Gt,texStorage2D:Xt,texStorage3D:zt,texSubImage2D:Pt,texSubImage3D:Bt,compressedTexSubImage2D:ut,compressedTexSubImage3D:$t,scissor:Ht,viewport:Kt,reset:mt}}function q0(s,t,e,n,i,r,o){let a=i.isWebGL2,c=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,f,d=new WeakMap,m=!1;try{m=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(M){}function g(M,y){return m?new OffscreenCanvas(M,y):oa("canvas")}function _(M,y,L,W){let nt=1;if((M.width>W||M.height>W)&&(nt=W/Math.max(M.width,M.height)),nt<1||y===!0)if(typeof HTMLImageElement!="undefined"&&M instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&M instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&M instanceof ImageBitmap){let j=y?nc:Math.floor,xt=j(nt*M.width),_t=j(nt*M.height);f===void 0&&(f=g(xt,_t));let bt=L?g(xt,_t):f;return bt.width=xt,bt.height=_t,bt.getContext("2d").drawImage(M,0,0,xt,_t),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+M.width+"x"+M.height+") to ("+xt+"x"+_t+")."),bt}else return"data"in M&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+M.width+"x"+M.height+")."),M;return M}function p(M){return rh(M.width)&&rh(M.height)}function u(M){return a?!1:M.wrapS!==gn||M.wrapT!==gn||M.minFilter!==Re&&M.minFilter!==tn}function v(M,y){return M.generateMipmaps&&y&&M.minFilter!==Re&&M.minFilter!==tn}function x(M){s.generateMipmap(M)}function S(M,y,L,W,nt=!1){if(a===!1)return y;if(M!==null){if(s[M]!==void 0)return s[M];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+M+"'")}let j=y;if(y===s.RED&&(L===s.FLOAT&&(j=s.R32F),L===s.HALF_FLOAT&&(j=s.R16F),L===s.UNSIGNED_BYTE&&(j=s.R8)),y===s.RED_INTEGER&&(L===s.UNSIGNED_BYTE&&(j=s.R8UI),L===s.UNSIGNED_SHORT&&(j=s.R16UI),L===s.UNSIGNED_INT&&(j=s.R32UI),L===s.BYTE&&(j=s.R8I),L===s.SHORT&&(j=s.R16I),L===s.INT&&(j=s.R32I)),y===s.RG&&(L===s.FLOAT&&(j=s.RG32F),L===s.HALF_FLOAT&&(j=s.RG16F),L===s.UNSIGNED_BYTE&&(j=s.RG8)),y===s.RGBA){let xt=nt?ia:jt.getTransfer(W);L===s.FLOAT&&(j=s.RGBA32F),L===s.HALF_FLOAT&&(j=s.RGBA16F),L===s.UNSIGNED_BYTE&&(j=xt===re?s.SRGB8_ALPHA8:s.RGBA8),L===s.UNSIGNED_SHORT_4_4_4_4&&(j=s.RGBA4),L===s.UNSIGNED_SHORT_5_5_5_1&&(j=s.RGB5_A1)}return(j===s.R16F||j===s.R32F||j===s.RG16F||j===s.RG32F||j===s.RGBA16F||j===s.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function C(M,y,L){return v(M,L)===!0||M.isFramebufferTexture&&M.minFilter!==Re&&M.minFilter!==tn?Math.log2(Math.max(y.width,y.height))+1:M.mipmaps!==void 0&&M.mipmaps.length>0?M.mipmaps.length:M.isCompressedTexture&&Array.isArray(M.image)?y.mipmaps.length:1}function R(M){return M===Re||M===Rl||M===uo?s.NEAREST:s.LINEAR}function A(M){let y=M.target;y.removeEventListener("dispose",A),E(y),y.isVideoTexture&&h.delete(y)}function q(M){let y=M.target;y.removeEventListener("dispose",q),k(y)}function E(M){let y=n.get(M);if(y.__webglInit===void 0)return;let L=M.source,W=d.get(L);if(W){let nt=W[y.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&T(M),Object.keys(W).length===0&&d.delete(L)}n.remove(M)}function T(M){let y=n.get(M);s.deleteTexture(y.__webglTexture);let L=M.source,W=d.get(L);delete W[y.__cacheKey],o.memory.textures--}function k(M){let y=M.texture,L=n.get(M),W=n.get(y);if(W.__webglTexture!==void 0&&(s.deleteTexture(W.__webglTexture),o.memory.textures--),M.depthTexture&&M.depthTexture.dispose(),M.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(L.__webglFramebuffer[nt]))for(let j=0;j<L.__webglFramebuffer[nt].length;j++)s.deleteFramebuffer(L.__webglFramebuffer[nt][j]);else s.deleteFramebuffer(L.__webglFramebuffer[nt]);L.__webglDepthbuffer&&s.deleteRenderbuffer(L.__webglDepthbuffer[nt])}else{if(Array.isArray(L.__webglFramebuffer))for(let nt=0;nt<L.__webglFramebuffer.length;nt++)s.deleteFramebuffer(L.__webglFramebuffer[nt]);else s.deleteFramebuffer(L.__webglFramebuffer);if(L.__webglDepthbuffer&&s.deleteRenderbuffer(L.__webglDepthbuffer),L.__webglMultisampledFramebuffer&&s.deleteFramebuffer(L.__webglMultisampledFramebuffer),L.__webglColorRenderbuffer)for(let nt=0;nt<L.__webglColorRenderbuffer.length;nt++)L.__webglColorRenderbuffer[nt]&&s.deleteRenderbuffer(L.__webglColorRenderbuffer[nt]);L.__webglDepthRenderbuffer&&s.deleteRenderbuffer(L.__webglDepthRenderbuffer)}if(M.isWebGLMultipleRenderTargets)for(let nt=0,j=y.length;nt<j;nt++){let xt=n.get(y[nt]);xt.__webglTexture&&(s.deleteTexture(xt.__webglTexture),o.memory.textures--),n.remove(y[nt])}n.remove(y),n.remove(M)}let rt=0;function ht(){rt=0}function D(){let M=rt;return M>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+M+" texture units while this GPU supports only "+i.maxTextures),rt+=1,M}function V(M){let y=[];return y.push(M.wrapS),y.push(M.wrapT),y.push(M.wrapR||0),y.push(M.magFilter),y.push(M.minFilter),y.push(M.anisotropy),y.push(M.internalFormat),y.push(M.format),y.push(M.type),y.push(M.generateMipmaps),y.push(M.premultiplyAlpha),y.push(M.flipY),y.push(M.unpackAlignment),y.push(M.colorSpace),y.join()}function $(M,y){let L=n.get(M);if(M.isVideoTexture&&F(M),M.isRenderTargetTexture===!1&&M.version>0&&L.__version!==M.version){let W=M.image;if(W===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(W.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{O(L,M,y);return}}e.bindTexture(s.TEXTURE_2D,L.__webglTexture,s.TEXTURE0+y)}function G(M,y){let L=n.get(M);if(M.version>0&&L.__version!==M.version){O(L,M,y);return}e.bindTexture(s.TEXTURE_2D_ARRAY,L.__webglTexture,s.TEXTURE0+y)}function H(M,y){let L=n.get(M);if(M.version>0&&L.__version!==M.version){O(L,M,y);return}e.bindTexture(s.TEXTURE_3D,L.__webglTexture,s.TEXTURE0+y)}function J(M,y){let L=n.get(M);if(M.version>0&&L.__version!==M.version){st(L,M,y);return}e.bindTexture(s.TEXTURE_CUBE_MAP,L.__webglTexture,s.TEXTURE0+y)}let Q={[ms]:s.REPEAT,[gn]:s.CLAMP_TO_EDGE,[jo]:s.MIRRORED_REPEAT},it={[Re]:s.NEAREST,[Rl]:s.NEAREST_MIPMAP_NEAREST,[uo]:s.NEAREST_MIPMAP_LINEAR,[tn]:s.LINEAR,[Of]:s.LINEAR_MIPMAP_NEAREST,[gs]:s.LINEAR_MIPMAP_LINEAR},N={[Jf]:s.NEVER,[nd]:s.ALWAYS,[Kf]:s.LESS,[du]:s.LEQUAL,[jf]:s.EQUAL,[ed]:s.GEQUAL,[Qf]:s.GREATER,[td]:s.NOTEQUAL};function I(M,y,L){if(L?(s.texParameteri(M,s.TEXTURE_WRAP_S,Q[y.wrapS]),s.texParameteri(M,s.TEXTURE_WRAP_T,Q[y.wrapT]),(M===s.TEXTURE_3D||M===s.TEXTURE_2D_ARRAY)&&s.texParameteri(M,s.TEXTURE_WRAP_R,Q[y.wrapR]),s.texParameteri(M,s.TEXTURE_MAG_FILTER,it[y.magFilter]),s.texParameteri(M,s.TEXTURE_MIN_FILTER,it[y.minFilter])):(s.texParameteri(M,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(M,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),(M===s.TEXTURE_3D||M===s.TEXTURE_2D_ARRAY)&&s.texParameteri(M,s.TEXTURE_WRAP_R,s.CLAMP_TO_EDGE),(y.wrapS!==gn||y.wrapT!==gn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),s.texParameteri(M,s.TEXTURE_MAG_FILTER,R(y.magFilter)),s.texParameteri(M,s.TEXTURE_MIN_FILTER,R(y.minFilter)),y.minFilter!==Re&&y.minFilter!==tn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),y.compareFunction&&(s.texParameteri(M,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(M,s.TEXTURE_COMPARE_FUNC,N[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){let W=t.get("EXT_texture_filter_anisotropic");if(y.magFilter===Re||y.minFilter!==uo&&y.minFilter!==gs||y.type===ti&&t.has("OES_texture_float_linear")===!1||a===!1&&y.type===si&&t.has("OES_texture_half_float_linear")===!1)return;(y.anisotropy>1||n.get(y).__currentAnisotropy)&&(s.texParameterf(M,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,i.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy)}}function z(M,y){let L=!1;M.__webglInit===void 0&&(M.__webglInit=!0,y.addEventListener("dispose",A));let W=y.source,nt=d.get(W);nt===void 0&&(nt={},d.set(W,nt));let j=V(y);if(j!==M.__cacheKey){nt[j]===void 0&&(nt[j]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,L=!0),nt[j].usedTimes++;let xt=nt[M.__cacheKey];xt!==void 0&&(nt[M.__cacheKey].usedTimes--,xt.usedTimes===0&&T(y)),M.__cacheKey=j,M.__webglTexture=nt[j].texture}return L}function O(M,y,L){let W=s.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(W=s.TEXTURE_2D_ARRAY),y.isData3DTexture&&(W=s.TEXTURE_3D);let nt=z(M,y),j=y.source;e.bindTexture(W,M.__webglTexture,s.TEXTURE0+L);let xt=n.get(j);if(j.version!==xt.__version||nt===!0){e.activeTexture(s.TEXTURE0+L);let _t=jt.getPrimaries(jt.workingColorSpace),bt=y.colorSpace===cn?null:jt.getPrimaries(y.colorSpace),Pt=y.colorSpace===cn||_t===bt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,y.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,y.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt);let Bt=u(y)&&p(y.image)===!1,ut=_(y.image,Bt,!1,i.maxTextureSize);ut=at(y,ut);let $t=p(ut)||a,Xt=r.convert(y.format,y.colorSpace),zt=r.convert(y.type),Ct=S(y.internalFormat,Xt,zt,y.colorSpace,y.isVideoTexture);I(W,y,$t);let wt,Ht=y.mipmaps,Kt=a&&y.isVideoTexture!==!0&&Ct!==hu,de=xt.__version===void 0||nt===!0,Gt=C(y,ut,$t);if(y.isDepthTexture)Ct=s.DEPTH_COMPONENT,a?y.type===ti?Ct=s.DEPTH_COMPONENT32F:y.type===bn?Ct=s.DEPTH_COMPONENT24:y.type===Ei?Ct=s.DEPTH24_STENCIL8:Ct=s.DEPTH_COMPONENT16:y.type===ti&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),y.format===bi&&Ct===s.DEPTH_COMPONENT&&y.type!==Gc&&y.type!==bn&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),y.type=bn,zt=r.convert(y.type)),y.format===_s&&Ct===s.DEPTH_COMPONENT&&(Ct=s.DEPTH_STENCIL,y.type!==Ei&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),y.type=Ei,zt=r.convert(y.type))),de&&(Kt?e.texStorage2D(s.TEXTURE_2D,1,Ct,ut.width,ut.height):e.texImage2D(s.TEXTURE_2D,0,Ct,ut.width,ut.height,0,Xt,zt,null));else if(y.isDataTexture)if(Ht.length>0&&$t){Kt&&de&&e.texStorage2D(s.TEXTURE_2D,Gt,Ct,Ht[0].width,Ht[0].height);for(let mt=0,U=Ht.length;mt<U;mt++)wt=Ht[mt],Kt?e.texSubImage2D(s.TEXTURE_2D,mt,0,0,wt.width,wt.height,Xt,zt,wt.data):e.texImage2D(s.TEXTURE_2D,mt,Ct,wt.width,wt.height,0,Xt,zt,wt.data);y.generateMipmaps=!1}else Kt?(de&&e.texStorage2D(s.TEXTURE_2D,Gt,Ct,ut.width,ut.height),e.texSubImage2D(s.TEXTURE_2D,0,0,0,ut.width,ut.height,Xt,zt,ut.data)):e.texImage2D(s.TEXTURE_2D,0,Ct,ut.width,ut.height,0,Xt,zt,ut.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){Kt&&de&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Gt,Ct,Ht[0].width,Ht[0].height,ut.depth);for(let mt=0,U=Ht.length;mt<U;mt++)wt=Ht[mt],y.format!==on?Xt!==null?Kt?e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,mt,0,0,0,wt.width,wt.height,ut.depth,Xt,wt.data,0,0):e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,mt,Ct,wt.width,wt.height,ut.depth,0,wt.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Kt?e.texSubImage3D(s.TEXTURE_2D_ARRAY,mt,0,0,0,wt.width,wt.height,ut.depth,Xt,zt,wt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,mt,Ct,wt.width,wt.height,ut.depth,0,Xt,zt,wt.data)}else{Kt&&de&&e.texStorage2D(s.TEXTURE_2D,Gt,Ct,Ht[0].width,Ht[0].height);for(let mt=0,U=Ht.length;mt<U;mt++)wt=Ht[mt],y.format!==on?Xt!==null?Kt?e.compressedTexSubImage2D(s.TEXTURE_2D,mt,0,0,wt.width,wt.height,Xt,wt.data):e.compressedTexImage2D(s.TEXTURE_2D,mt,Ct,wt.width,wt.height,0,wt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Kt?e.texSubImage2D(s.TEXTURE_2D,mt,0,0,wt.width,wt.height,Xt,zt,wt.data):e.texImage2D(s.TEXTURE_2D,mt,Ct,wt.width,wt.height,0,Xt,zt,wt.data)}else if(y.isDataArrayTexture)Kt?(de&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Gt,Ct,ut.width,ut.height,ut.depth),e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ut.width,ut.height,ut.depth,Xt,zt,ut.data)):e.texImage3D(s.TEXTURE_2D_ARRAY,0,Ct,ut.width,ut.height,ut.depth,0,Xt,zt,ut.data);else if(y.isData3DTexture)Kt?(de&&e.texStorage3D(s.TEXTURE_3D,Gt,Ct,ut.width,ut.height,ut.depth),e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ut.width,ut.height,ut.depth,Xt,zt,ut.data)):e.texImage3D(s.TEXTURE_3D,0,Ct,ut.width,ut.height,ut.depth,0,Xt,zt,ut.data);else if(y.isFramebufferTexture){if(de)if(Kt)e.texStorage2D(s.TEXTURE_2D,Gt,Ct,ut.width,ut.height);else{let mt=ut.width,U=ut.height;for(let vt=0;vt<Gt;vt++)e.texImage2D(s.TEXTURE_2D,vt,Ct,mt,U,0,Xt,zt,null),mt>>=1,U>>=1}}else if(Ht.length>0&&$t){Kt&&de&&e.texStorage2D(s.TEXTURE_2D,Gt,Ct,Ht[0].width,Ht[0].height);for(let mt=0,U=Ht.length;mt<U;mt++)wt=Ht[mt],Kt?e.texSubImage2D(s.TEXTURE_2D,mt,0,0,Xt,zt,wt):e.texImage2D(s.TEXTURE_2D,mt,Ct,Xt,zt,wt);y.generateMipmaps=!1}else Kt?(de&&e.texStorage2D(s.TEXTURE_2D,Gt,Ct,ut.width,ut.height),e.texSubImage2D(s.TEXTURE_2D,0,0,0,Xt,zt,ut)):e.texImage2D(s.TEXTURE_2D,0,Ct,Xt,zt,ut);v(y,$t)&&x(W),xt.__version=j.version,y.onUpdate&&y.onUpdate(y)}M.__version=y.version}function st(M,y,L){if(y.image.length!==6)return;let W=z(M,y),nt=y.source;e.bindTexture(s.TEXTURE_CUBE_MAP,M.__webglTexture,s.TEXTURE0+L);let j=n.get(nt);if(nt.version!==j.__version||W===!0){e.activeTexture(s.TEXTURE0+L);let xt=jt.getPrimaries(jt.workingColorSpace),_t=y.colorSpace===cn?null:jt.getPrimaries(y.colorSpace),bt=y.colorSpace===cn||xt===_t?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,y.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,y.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,bt);let Pt=y.isCompressedTexture||y.image[0].isCompressedTexture,Bt=y.image[0]&&y.image[0].isDataTexture,ut=[];for(let mt=0;mt<6;mt++)!Pt&&!Bt?ut[mt]=_(y.image[mt],!1,!0,i.maxCubemapSize):ut[mt]=Bt?y.image[mt].image:y.image[mt],ut[mt]=at(y,ut[mt]);let $t=ut[0],Xt=p($t)||a,zt=r.convert(y.format,y.colorSpace),Ct=r.convert(y.type),wt=S(y.internalFormat,zt,Ct,y.colorSpace),Ht=a&&y.isVideoTexture!==!0,Kt=j.__version===void 0||W===!0,de=C(y,$t,Xt);I(s.TEXTURE_CUBE_MAP,y,Xt);let Gt;if(Pt){Ht&&Kt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,de,wt,$t.width,$t.height);for(let mt=0;mt<6;mt++){Gt=ut[mt].mipmaps;for(let U=0;U<Gt.length;U++){let vt=Gt[U];y.format!==on?zt!==null?Ht?e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,U,0,0,vt.width,vt.height,zt,vt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,U,wt,vt.width,vt.height,0,vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ht?e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,U,0,0,vt.width,vt.height,zt,Ct,vt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,U,wt,vt.width,vt.height,0,zt,Ct,vt.data)}}}else{Gt=y.mipmaps,Ht&&Kt&&(Gt.length>0&&de++,e.texStorage2D(s.TEXTURE_CUBE_MAP,de,wt,ut[0].width,ut[0].height));for(let mt=0;mt<6;mt++)if(Bt){Ht?e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,0,0,ut[mt].width,ut[mt].height,zt,Ct,ut[mt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,wt,ut[mt].width,ut[mt].height,0,zt,Ct,ut[mt].data);for(let U=0;U<Gt.length;U++){let yt=Gt[U].image[mt].image;Ht?e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,U+1,0,0,yt.width,yt.height,zt,Ct,yt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,U+1,wt,yt.width,yt.height,0,zt,Ct,yt.data)}}else{Ht?e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,0,0,zt,Ct,ut[mt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,wt,zt,Ct,ut[mt]);for(let U=0;U<Gt.length;U++){let vt=Gt[U];Ht?e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,U+1,0,0,zt,Ct,vt.image[mt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,U+1,wt,zt,Ct,vt.image[mt])}}}v(y,Xt)&&x(s.TEXTURE_CUBE_MAP),j.__version=nt.version,y.onUpdate&&y.onUpdate(y)}M.__version=y.version}function et(M,y,L,W,nt,j){let xt=r.convert(L.format,L.colorSpace),_t=r.convert(L.type),bt=S(L.internalFormat,xt,_t,L.colorSpace);if(!n.get(y).__hasExternalTextures){let Bt=Math.max(1,y.width>>j),ut=Math.max(1,y.height>>j);nt===s.TEXTURE_3D||nt===s.TEXTURE_2D_ARRAY?e.texImage3D(nt,j,bt,Bt,ut,y.depth,0,xt,_t,null):e.texImage2D(nt,j,bt,Bt,ut,0,xt,_t,null)}e.bindFramebuffer(s.FRAMEBUFFER,M),K(y)?c.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,W,nt,n.get(L).__webglTexture,0,lt(y)):(nt===s.TEXTURE_2D||nt>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,W,nt,n.get(L).__webglTexture,j),e.bindFramebuffer(s.FRAMEBUFFER,null)}function ot(M,y,L){if(s.bindRenderbuffer(s.RENDERBUFFER,M),y.depthBuffer&&!y.stencilBuffer){let W=a===!0?s.DEPTH_COMPONENT24:s.DEPTH_COMPONENT16;if(L||K(y)){let nt=y.depthTexture;nt&&nt.isDepthTexture&&(nt.type===ti?W=s.DEPTH_COMPONENT32F:nt.type===bn&&(W=s.DEPTH_COMPONENT24));let j=lt(y);K(y)?c.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,j,W,y.width,y.height):s.renderbufferStorageMultisample(s.RENDERBUFFER,j,W,y.width,y.height)}else s.renderbufferStorage(s.RENDERBUFFER,W,y.width,y.height);s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.RENDERBUFFER,M)}else if(y.depthBuffer&&y.stencilBuffer){let W=lt(y);L&&K(y)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,W,s.DEPTH24_STENCIL8,y.width,y.height):K(y)?c.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,W,s.DEPTH24_STENCIL8,y.width,y.height):s.renderbufferStorage(s.RENDERBUFFER,s.DEPTH_STENCIL,y.width,y.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.RENDERBUFFER,M)}else{let W=y.isWebGLMultipleRenderTargets===!0?y.texture:[y.texture];for(let nt=0;nt<W.length;nt++){let j=W[nt],xt=r.convert(j.format,j.colorSpace),_t=r.convert(j.type),bt=S(j.internalFormat,xt,_t,j.colorSpace),Pt=lt(y);L&&K(y)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Pt,bt,y.width,y.height):K(y)?c.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Pt,bt,y.width,y.height):s.renderbufferStorage(s.RENDERBUFFER,bt,y.width,y.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function pt(M,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,M),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(y.depthTexture).__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),$(y.depthTexture,0);let W=n.get(y.depthTexture).__webglTexture,nt=lt(y);if(y.depthTexture.format===bi)K(y)?c.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,W,0,nt):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,W,0);else if(y.depthTexture.format===_s)K(y)?c.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,W,0,nt):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,W,0);else throw new Error("Unknown depthTexture format")}function dt(M){let y=n.get(M),L=M.isWebGLCubeRenderTarget===!0;if(M.depthTexture&&!y.__autoAllocateDepthBuffer){if(L)throw new Error("target.depthTexture not supported in Cube render targets");pt(y.__webglFramebuffer,M)}else if(L){y.__webglDepthbuffer=[];for(let W=0;W<6;W++)e.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer[W]),y.__webglDepthbuffer[W]=s.createRenderbuffer(),ot(y.__webglDepthbuffer[W],M,!1)}else e.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer=s.createRenderbuffer(),ot(y.__webglDepthbuffer,M,!1);e.bindFramebuffer(s.FRAMEBUFFER,null)}function Et(M,y,L){let W=n.get(M);y!==void 0&&et(W.__webglFramebuffer,M,M.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),L!==void 0&&dt(M)}function w(M){let y=M.texture,L=n.get(M),W=n.get(y);M.addEventListener("dispose",q),M.isWebGLMultipleRenderTargets!==!0&&(W.__webglTexture===void 0&&(W.__webglTexture=s.createTexture()),W.__version=y.version,o.memory.textures++);let nt=M.isWebGLCubeRenderTarget===!0,j=M.isWebGLMultipleRenderTargets===!0,xt=p(M)||a;if(nt){L.__webglFramebuffer=[];for(let _t=0;_t<6;_t++)if(a&&y.mipmaps&&y.mipmaps.length>0){L.__webglFramebuffer[_t]=[];for(let bt=0;bt<y.mipmaps.length;bt++)L.__webglFramebuffer[_t][bt]=s.createFramebuffer()}else L.__webglFramebuffer[_t]=s.createFramebuffer()}else{if(a&&y.mipmaps&&y.mipmaps.length>0){L.__webglFramebuffer=[];for(let _t=0;_t<y.mipmaps.length;_t++)L.__webglFramebuffer[_t]=s.createFramebuffer()}else L.__webglFramebuffer=s.createFramebuffer();if(j)if(i.drawBuffers){let _t=M.texture;for(let bt=0,Pt=_t.length;bt<Pt;bt++){let Bt=n.get(_t[bt]);Bt.__webglTexture===void 0&&(Bt.__webglTexture=s.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&M.samples>0&&K(M)===!1){let _t=j?y:[y];L.__webglMultisampledFramebuffer=s.createFramebuffer(),L.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,L.__webglMultisampledFramebuffer);for(let bt=0;bt<_t.length;bt++){let Pt=_t[bt];L.__webglColorRenderbuffer[bt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,L.__webglColorRenderbuffer[bt]);let Bt=r.convert(Pt.format,Pt.colorSpace),ut=r.convert(Pt.type),$t=S(Pt.internalFormat,Bt,ut,Pt.colorSpace,M.isXRRenderTarget===!0),Xt=lt(M);s.renderbufferStorageMultisample(s.RENDERBUFFER,Xt,$t,M.width,M.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+bt,s.RENDERBUFFER,L.__webglColorRenderbuffer[bt])}s.bindRenderbuffer(s.RENDERBUFFER,null),M.depthBuffer&&(L.__webglDepthRenderbuffer=s.createRenderbuffer(),ot(L.__webglDepthRenderbuffer,M,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(nt){e.bindTexture(s.TEXTURE_CUBE_MAP,W.__webglTexture),I(s.TEXTURE_CUBE_MAP,y,xt);for(let _t=0;_t<6;_t++)if(a&&y.mipmaps&&y.mipmaps.length>0)for(let bt=0;bt<y.mipmaps.length;bt++)et(L.__webglFramebuffer[_t][bt],M,y,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+_t,bt);else et(L.__webglFramebuffer[_t],M,y,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0);v(y,xt)&&x(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(j){let _t=M.texture;for(let bt=0,Pt=_t.length;bt<Pt;bt++){let Bt=_t[bt],ut=n.get(Bt);e.bindTexture(s.TEXTURE_2D,ut.__webglTexture),I(s.TEXTURE_2D,Bt,xt),et(L.__webglFramebuffer,M,Bt,s.COLOR_ATTACHMENT0+bt,s.TEXTURE_2D,0),v(Bt,xt)&&x(s.TEXTURE_2D)}e.unbindTexture()}else{let _t=s.TEXTURE_2D;if((M.isWebGL3DRenderTarget||M.isWebGLArrayRenderTarget)&&(a?_t=M.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(_t,W.__webglTexture),I(_t,y,xt),a&&y.mipmaps&&y.mipmaps.length>0)for(let bt=0;bt<y.mipmaps.length;bt++)et(L.__webglFramebuffer[bt],M,y,s.COLOR_ATTACHMENT0,_t,bt);else et(L.__webglFramebuffer,M,y,s.COLOR_ATTACHMENT0,_t,0);v(y,xt)&&x(_t),e.unbindTexture()}M.depthBuffer&&dt(M)}function ct(M){let y=p(M)||a,L=M.isWebGLMultipleRenderTargets===!0?M.texture:[M.texture];for(let W=0,nt=L.length;W<nt;W++){let j=L[W];if(v(j,y)){let xt=M.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:s.TEXTURE_2D,_t=n.get(j).__webglTexture;e.bindTexture(xt,_t),x(xt),e.unbindTexture()}}}function Z(M){if(a&&M.samples>0&&K(M)===!1){let y=M.isWebGLMultipleRenderTargets?M.texture:[M.texture],L=M.width,W=M.height,nt=s.COLOR_BUFFER_BIT,j=[],xt=M.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,_t=n.get(M),bt=M.isWebGLMultipleRenderTargets===!0;if(bt)for(let Pt=0;Pt<y.length;Pt++)e.bindFramebuffer(s.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,_t.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,_t.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,_t.__webglFramebuffer);for(let Pt=0;Pt<y.length;Pt++){j.push(s.COLOR_ATTACHMENT0+Pt),M.depthBuffer&&j.push(xt);let Bt=_t.__ignoreDepthValues!==void 0?_t.__ignoreDepthValues:!1;if(Bt===!1&&(M.depthBuffer&&(nt|=s.DEPTH_BUFFER_BIT),M.stencilBuffer&&(nt|=s.STENCIL_BUFFER_BIT)),bt&&s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,_t.__webglColorRenderbuffer[Pt]),Bt===!0&&(s.invalidateFramebuffer(s.READ_FRAMEBUFFER,[xt]),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[xt])),bt){let ut=n.get(y[Pt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,ut,0)}s.blitFramebuffer(0,0,L,W,0,0,L,W,nt,s.NEAREST),l&&s.invalidateFramebuffer(s.READ_FRAMEBUFFER,j)}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),bt)for(let Pt=0;Pt<y.length;Pt++){e.bindFramebuffer(s.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pt,s.RENDERBUFFER,_t.__webglColorRenderbuffer[Pt]);let Bt=n.get(y[Pt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,_t.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pt,s.TEXTURE_2D,Bt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,_t.__webglMultisampledFramebuffer)}}function lt(M){return Math.min(i.maxSamples,M.samples)}function K(M){let y=n.get(M);return a&&M.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function F(M){let y=o.render.frame;h.get(M)!==y&&(h.set(M,y),M.update())}function at(M,y){let L=M.colorSpace,W=M.format,nt=M.type;return M.isCompressedTexture===!0||M.isVideoTexture===!0||M.format===tc||L!==Vn&&L!==cn&&(jt.getTransfer(L)===re?a===!1?t.has("EXT_sRGB")===!0&&W===on?(M.format=tc,M.minFilter=tn,M.generateMipmaps=!1):y=ca.sRGBToLinear(y):(W!==on||nt!==ii)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",L)),y}this.allocateTextureUnit=D,this.resetTextureUnits=ht,this.setTexture2D=$,this.setTexture2DArray=G,this.setTexture3D=H,this.setTextureCube=J,this.rebindTextures=Et,this.setupRenderTarget=w,this.updateRenderTargetMipmap=ct,this.updateMultisampleRenderTarget=Z,this.setupDepthRenderbuffer=dt,this.setupFrameBufferTexture=et,this.useMultisampledRTT=K}function X0(s,t,e){let n=e.isWebGL2;function i(r,o=cn){let a,c=jt.getTransfer(o);if(r===ii)return s.UNSIGNED_BYTE;if(r===ru)return s.UNSIGNED_SHORT_4_4_4_4;if(r===au)return s.UNSIGNED_SHORT_5_5_5_1;if(r===Bf)return s.BYTE;if(r===kf)return s.SHORT;if(r===Gc)return s.UNSIGNED_SHORT;if(r===su)return s.INT;if(r===bn)return s.UNSIGNED_INT;if(r===ti)return s.FLOAT;if(r===si)return n?s.HALF_FLOAT:(a=t.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===Hf)return s.ALPHA;if(r===on)return s.RGBA;if(r===Vf)return s.LUMINANCE;if(r===Gf)return s.LUMINANCE_ALPHA;if(r===bi)return s.DEPTH_COMPONENT;if(r===_s)return s.DEPTH_STENCIL;if(r===tc)return a=t.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===Wf)return s.RED;if(r===ou)return s.RED_INTEGER;if(r===qf)return s.RG;if(r===cu)return s.RG_INTEGER;if(r===lu)return s.RGBA_INTEGER;if(r===fo||r===po||r===mo||r===go)if(c===re)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===fo)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===po)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===mo)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===go)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===fo)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===po)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===mo)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===go)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Cl||r===Pl||r===Ll||r===Il)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===Cl)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Pl)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Ll)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Il)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===hu)return a=t.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===Dl||r===Ul)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(r===Dl)return c===re?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===Ul)return c===re?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Nl||r===zl||r===Fl||r===Ol||r===Bl||r===kl||r===Hl||r===Vl||r===Gl||r===Wl||r===ql||r===Xl||r===Yl||r===Zl)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(r===Nl)return c===re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===zl)return c===re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Fl)return c===re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Ol)return c===re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Bl)return c===re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===kl)return c===re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Hl)return c===re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Vl)return c===re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Gl)return c===re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Wl)return c===re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===ql)return c===re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Xl)return c===re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Yl)return c===re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Zl)return c===re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===_o||r===$l||r===Jl)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(r===_o)return c===re?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===$l)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Jl)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Xf||r===Kl||r===jl||r===Ql)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(r===_o)return a.COMPRESSED_RED_RGTC1_EXT;if(r===Kl)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===jl)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Ql)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Ei?n?s.UNSIGNED_INT_24_8:(a=t.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):s[r]!==void 0?s[r]:null}return{convert:i}}var mc=class extends Ne{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},ln=class extends Fe{constructor(){super(),this.isGroup=!0,this.type="Group"}},Y0={type:"move"},Xs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ln,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ln,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ln,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let _ of t.hand.values()){let p=e.getJointPose(_,n),u=this._getHandJoint(l,_);p!==null&&(u.matrix.fromArray(p.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=p.radius),u.visible=p!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],d=h.position.distanceTo(f.position),m=.02,g=.005;l.inputState.pinching&&d>m+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=m-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Y0)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ln;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},gc=class extends ri{constructor(t,e){super();let n=this,i=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,f=null,d=null,m=null,g=null,_=e.getContextAttributes(),p=null,u=null,v=[],x=[],S=new ft,C=null,R=new Ne;R.layers.enable(1),R.viewport=new me;let A=new Ne;A.layers.enable(2),A.viewport=new me;let q=[R,A],E=new mc;E.layers.enable(1),E.layers.enable(2);let T=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(I){let z=v[I];return z===void 0&&(z=new Xs,v[I]=z),z.getTargetRaySpace()},this.getControllerGrip=function(I){let z=v[I];return z===void 0&&(z=new Xs,v[I]=z),z.getGripSpace()},this.getHand=function(I){let z=v[I];return z===void 0&&(z=new Xs,v[I]=z),z.getHandSpace()};function rt(I){let z=x.indexOf(I.inputSource);if(z===-1)return;let O=v[z];O!==void 0&&(O.update(I.inputSource,I.frame,l||o),O.dispatchEvent({type:I.type,data:I.inputSource}))}function ht(){i.removeEventListener("select",rt),i.removeEventListener("selectstart",rt),i.removeEventListener("selectend",rt),i.removeEventListener("squeeze",rt),i.removeEventListener("squeezestart",rt),i.removeEventListener("squeezeend",rt),i.removeEventListener("end",ht),i.removeEventListener("inputsourceschange",D);for(let I=0;I<v.length;I++){let z=x[I];z!==null&&(x[I]=null,v[I].disconnect(z))}T=null,k=null,t.setRenderTarget(p),m=null,d=null,f=null,i=null,u=null,N.stop(),n.isPresenting=!1,t.setPixelRatio(C),t.setSize(S.width,S.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(I){r=I,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(I){a=I,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(I){l=I},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return f},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(I){if(i=I,i!==null){if(p=t.getRenderTarget(),i.addEventListener("select",rt),i.addEventListener("selectstart",rt),i.addEventListener("selectend",rt),i.addEventListener("squeeze",rt),i.addEventListener("squeezestart",rt),i.addEventListener("squeezeend",rt),i.addEventListener("end",ht),i.addEventListener("inputsourceschange",D),_.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(S),i.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let z={antialias:i.renderState.layers===void 0?_.antialias:!0,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(i,e,z),i.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),u=new _n(m.framebufferWidth,m.framebufferHeight,{format:on,type:ii,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil})}else{let z=null,O=null,st=null;_.depth&&(st=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,z=_.stencil?_s:bi,O=_.stencil?Ei:bn);let et={colorFormat:e.RGBA8,depthFormat:st,scaleFactor:r};f=new XRWebGLBinding(i,e),d=f.createProjectionLayer(et),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),u=new _n(d.textureWidth,d.textureHeight,{format:on,type:ii,depthTexture:new Ms(d.textureWidth,d.textureHeight,O,void 0,void 0,void 0,void 0,void 0,void 0,z),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0});let ot=t.properties.get(u);ot.__ignoreDepthValues=d.ignoreDepthValues}u.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),N.setContext(i),N.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode};function D(I){for(let z=0;z<I.removed.length;z++){let O=I.removed[z],st=x.indexOf(O);st>=0&&(x[st]=null,v[st].disconnect(O))}for(let z=0;z<I.added.length;z++){let O=I.added[z],st=x.indexOf(O);if(st===-1){for(let ot=0;ot<v.length;ot++)if(ot>=x.length){x.push(O),st=ot;break}else if(x[ot]===null){x[ot]=O,st=ot;break}if(st===-1)break}let et=v[st];et&&et.connect(O)}}let V=new P,$=new P;function G(I,z,O){V.setFromMatrixPosition(z.matrixWorld),$.setFromMatrixPosition(O.matrixWorld);let st=V.distanceTo($),et=z.projectionMatrix.elements,ot=O.projectionMatrix.elements,pt=et[14]/(et[10]-1),dt=et[14]/(et[10]+1),Et=(et[9]+1)/et[5],w=(et[9]-1)/et[5],ct=(et[8]-1)/et[0],Z=(ot[8]+1)/ot[0],lt=pt*ct,K=pt*Z,F=st/(-ct+Z),at=F*-ct;z.matrixWorld.decompose(I.position,I.quaternion,I.scale),I.translateX(at),I.translateZ(F),I.matrixWorld.compose(I.position,I.quaternion,I.scale),I.matrixWorldInverse.copy(I.matrixWorld).invert();let M=pt+F,y=dt+F,L=lt-at,W=K+(st-at),nt=Et*dt/y*M,j=w*dt/y*M;I.projectionMatrix.makePerspective(L,W,nt,j,M,y),I.projectionMatrixInverse.copy(I.projectionMatrix).invert()}function H(I,z){z===null?I.matrixWorld.copy(I.matrix):I.matrixWorld.multiplyMatrices(z.matrixWorld,I.matrix),I.matrixWorldInverse.copy(I.matrixWorld).invert()}this.updateCamera=function(I){if(i===null)return;E.near=A.near=R.near=I.near,E.far=A.far=R.far=I.far,(T!==E.near||k!==E.far)&&(i.updateRenderState({depthNear:E.near,depthFar:E.far}),T=E.near,k=E.far);let z=I.parent,O=E.cameras;H(E,z);for(let st=0;st<O.length;st++)H(O[st],z);O.length===2?G(E,R,A):E.projectionMatrix.copy(R.projectionMatrix),J(I,E,z)};function J(I,z,O){O===null?I.matrix.copy(z.matrixWorld):(I.matrix.copy(O.matrixWorld),I.matrix.invert(),I.matrix.multiply(z.matrixWorld)),I.matrix.decompose(I.position,I.quaternion,I.scale),I.updateMatrixWorld(!0),I.projectionMatrix.copy(z.projectionMatrix),I.projectionMatrixInverse.copy(z.projectionMatrixInverse),I.isPerspectiveCamera&&(I.fov=ec*2*Math.atan(1/I.projectionMatrix.elements[5]),I.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(d===null&&m===null))return c},this.setFoveation=function(I){c=I,d!==null&&(d.fixedFoveation=I),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=I)};let Q=null;function it(I,z){if(h=z.getViewerPose(l||o),g=z,h!==null){let O=h.views;m!==null&&(t.setRenderTargetFramebuffer(u,m.framebuffer),t.setRenderTarget(u));let st=!1;O.length!==E.cameras.length&&(E.cameras.length=0,st=!0);for(let et=0;et<O.length;et++){let ot=O[et],pt=null;if(m!==null)pt=m.getViewport(ot);else{let Et=f.getViewSubImage(d,ot);pt=Et.viewport,et===0&&(t.setRenderTargetTextures(u,Et.colorTexture,d.ignoreDepthValues?void 0:Et.depthStencilTexture),t.setRenderTarget(u))}let dt=q[et];dt===void 0&&(dt=new Ne,dt.layers.enable(et),dt.viewport=new me,q[et]=dt),dt.matrix.fromArray(ot.transform.matrix),dt.matrix.decompose(dt.position,dt.quaternion,dt.scale),dt.projectionMatrix.fromArray(ot.projectionMatrix),dt.projectionMatrixInverse.copy(dt.projectionMatrix).invert(),dt.viewport.set(pt.x,pt.y,pt.width,pt.height),et===0&&(E.matrix.copy(dt.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),st===!0&&E.cameras.push(dt)}}for(let O=0;O<v.length;O++){let st=x[O],et=v[O];st!==null&&et!==void 0&&et.update(st,z,l||o)}Q&&Q(I,z),z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:z}),g=null}let N=new _u;N.setAnimationLoop(it),this.setAnimationLoop=function(I){Q=I},this.dispose=function(){}}};function Z0(s,t){function e(p,u){p.matrixAutoUpdate===!0&&p.updateMatrix(),u.value.copy(p.matrix)}function n(p,u){u.color.getRGB(p.fogColor.value,gu(s)),u.isFog?(p.fogNear.value=u.near,p.fogFar.value=u.far):u.isFogExp2&&(p.fogDensity.value=u.density)}function i(p,u,v,x,S){u.isMeshBasicMaterial||u.isMeshLambertMaterial?r(p,u):u.isMeshToonMaterial?(r(p,u),f(p,u)):u.isMeshPhongMaterial?(r(p,u),h(p,u)):u.isMeshStandardMaterial?(r(p,u),d(p,u),u.isMeshPhysicalMaterial&&m(p,u,S)):u.isMeshMatcapMaterial?(r(p,u),g(p,u)):u.isMeshDepthMaterial?r(p,u):u.isMeshDistanceMaterial?(r(p,u),_(p,u)):u.isMeshNormalMaterial?r(p,u):u.isLineBasicMaterial?(o(p,u),u.isLineDashedMaterial&&a(p,u)):u.isPointsMaterial?c(p,u,v,x):u.isSpriteMaterial?l(p,u):u.isShadowMaterial?(p.color.value.copy(u.color),p.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(p,u){p.opacity.value=u.opacity,u.color&&p.diffuse.value.copy(u.color),u.emissive&&p.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(p.map.value=u.map,e(u.map,p.mapTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,e(u.alphaMap,p.alphaMapTransform)),u.bumpMap&&(p.bumpMap.value=u.bumpMap,e(u.bumpMap,p.bumpMapTransform),p.bumpScale.value=u.bumpScale,u.side===ze&&(p.bumpScale.value*=-1)),u.normalMap&&(p.normalMap.value=u.normalMap,e(u.normalMap,p.normalMapTransform),p.normalScale.value.copy(u.normalScale),u.side===ze&&p.normalScale.value.negate()),u.displacementMap&&(p.displacementMap.value=u.displacementMap,e(u.displacementMap,p.displacementMapTransform),p.displacementScale.value=u.displacementScale,p.displacementBias.value=u.displacementBias),u.emissiveMap&&(p.emissiveMap.value=u.emissiveMap,e(u.emissiveMap,p.emissiveMapTransform)),u.specularMap&&(p.specularMap.value=u.specularMap,e(u.specularMap,p.specularMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest);let v=t.get(u).envMap;if(v&&(p.envMap.value=v,p.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=u.reflectivity,p.ior.value=u.ior,p.refractionRatio.value=u.refractionRatio),u.lightMap){p.lightMap.value=u.lightMap;let x=s._useLegacyLights===!0?Math.PI:1;p.lightMapIntensity.value=u.lightMapIntensity*x,e(u.lightMap,p.lightMapTransform)}u.aoMap&&(p.aoMap.value=u.aoMap,p.aoMapIntensity.value=u.aoMapIntensity,e(u.aoMap,p.aoMapTransform))}function o(p,u){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,u.map&&(p.map.value=u.map,e(u.map,p.mapTransform))}function a(p,u){p.dashSize.value=u.dashSize,p.totalSize.value=u.dashSize+u.gapSize,p.scale.value=u.scale}function c(p,u,v,x){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,p.size.value=u.size*v,p.scale.value=x*.5,u.map&&(p.map.value=u.map,e(u.map,p.uvTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,e(u.alphaMap,p.alphaMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest)}function l(p,u){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,p.rotation.value=u.rotation,u.map&&(p.map.value=u.map,e(u.map,p.mapTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,e(u.alphaMap,p.alphaMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest)}function h(p,u){p.specular.value.copy(u.specular),p.shininess.value=Math.max(u.shininess,1e-4)}function f(p,u){u.gradientMap&&(p.gradientMap.value=u.gradientMap)}function d(p,u){p.metalness.value=u.metalness,u.metalnessMap&&(p.metalnessMap.value=u.metalnessMap,e(u.metalnessMap,p.metalnessMapTransform)),p.roughness.value=u.roughness,u.roughnessMap&&(p.roughnessMap.value=u.roughnessMap,e(u.roughnessMap,p.roughnessMapTransform)),t.get(u).envMap&&(p.envMapIntensity.value=u.envMapIntensity)}function m(p,u,v){p.ior.value=u.ior,u.sheen>0&&(p.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),p.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(p.sheenColorMap.value=u.sheenColorMap,e(u.sheenColorMap,p.sheenColorMapTransform)),u.sheenRoughnessMap&&(p.sheenRoughnessMap.value=u.sheenRoughnessMap,e(u.sheenRoughnessMap,p.sheenRoughnessMapTransform))),u.clearcoat>0&&(p.clearcoat.value=u.clearcoat,p.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(p.clearcoatMap.value=u.clearcoatMap,e(u.clearcoatMap,p.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,e(u.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(p.clearcoatNormalMap.value=u.clearcoatNormalMap,e(u.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===ze&&p.clearcoatNormalScale.value.negate())),u.iridescence>0&&(p.iridescence.value=u.iridescence,p.iridescenceIOR.value=u.iridescenceIOR,p.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(p.iridescenceMap.value=u.iridescenceMap,e(u.iridescenceMap,p.iridescenceMapTransform)),u.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=u.iridescenceThicknessMap,e(u.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),u.transmission>0&&(p.transmission.value=u.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),u.transmissionMap&&(p.transmissionMap.value=u.transmissionMap,e(u.transmissionMap,p.transmissionMapTransform)),p.thickness.value=u.thickness,u.thicknessMap&&(p.thicknessMap.value=u.thicknessMap,e(u.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=u.attenuationDistance,p.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(p.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(p.anisotropyMap.value=u.anisotropyMap,e(u.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=u.specularIntensity,p.specularColor.value.copy(u.specularColor),u.specularColorMap&&(p.specularColorMap.value=u.specularColorMap,e(u.specularColorMap,p.specularColorMapTransform)),u.specularIntensityMap&&(p.specularIntensityMap.value=u.specularIntensityMap,e(u.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,u){u.matcap&&(p.matcap.value=u.matcap)}function _(p,u){let v=t.get(u).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function $0(s,t,e,n){let i={},r={},o=[],a=e.isWebGL2?s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(v,x){let S=x.program;n.uniformBlockBinding(v,S)}function l(v,x){let S=i[v.id];S===void 0&&(g(v),S=h(v),i[v.id]=S,v.addEventListener("dispose",p));let C=x.program;n.updateUBOMapping(v,C);let R=t.render.frame;r[v.id]!==R&&(d(v),r[v.id]=R)}function h(v){let x=f();v.__bindingPointIndex=x;let S=s.createBuffer(),C=v.__size,R=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,S),s.bufferData(s.UNIFORM_BUFFER,C,R),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,x,S),S}function f(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){let x=i[v.id],S=v.uniforms,C=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,x);for(let R=0,A=S.length;R<A;R++){let q=Array.isArray(S[R])?S[R]:[S[R]];for(let E=0,T=q.length;E<T;E++){let k=q[E];if(m(k,R,E,C)===!0){let rt=k.__offset,ht=Array.isArray(k.value)?k.value:[k.value],D=0;for(let V=0;V<ht.length;V++){let $=ht[V],G=_($);typeof $=="number"||typeof $=="boolean"?(k.__data[0]=$,s.bufferSubData(s.UNIFORM_BUFFER,rt+D,k.__data)):$.isMatrix3?(k.__data[0]=$.elements[0],k.__data[1]=$.elements[1],k.__data[2]=$.elements[2],k.__data[3]=0,k.__data[4]=$.elements[3],k.__data[5]=$.elements[4],k.__data[6]=$.elements[5],k.__data[7]=0,k.__data[8]=$.elements[6],k.__data[9]=$.elements[7],k.__data[10]=$.elements[8],k.__data[11]=0):($.toArray(k.__data,D),D+=G.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,rt,k.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function m(v,x,S,C){let R=v.value,A=x+"_"+S;if(C[A]===void 0)return typeof R=="number"||typeof R=="boolean"?C[A]=R:C[A]=R.clone(),!0;{let q=C[A];if(typeof R=="number"||typeof R=="boolean"){if(q!==R)return C[A]=R,!0}else if(q.equals(R)===!1)return q.copy(R),!0}return!1}function g(v){let x=v.uniforms,S=0,C=16;for(let A=0,q=x.length;A<q;A++){let E=Array.isArray(x[A])?x[A]:[x[A]];for(let T=0,k=E.length;T<k;T++){let rt=E[T],ht=Array.isArray(rt.value)?rt.value:[rt.value];for(let D=0,V=ht.length;D<V;D++){let $=ht[D],G=_($),H=S%C;H!==0&&C-H<G.boundary&&(S+=C-H),rt.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),rt.__offset=S,S+=G.storage}}}let R=S%C;return R>0&&(S+=C-R),v.__size=S,v.__cache={},this}function _(v){let x={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(x.boundary=4,x.storage=4):v.isVector2?(x.boundary=8,x.storage=8):v.isVector3||v.isColor?(x.boundary=16,x.storage=12):v.isVector4?(x.boundary=16,x.storage=16):v.isMatrix3?(x.boundary=48,x.storage=48):v.isMatrix4?(x.boundary=64,x.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),x}function p(v){let x=v.target;x.removeEventListener("dispose",p);let S=o.indexOf(x.__bindingPointIndex);o.splice(S,1),s.deleteBuffer(i[x.id]),delete i[x.id],delete r[x.id]}function u(){for(let v in i)s.deleteBuffer(i[v]);o=[],i={},r={}}return{bind:c,update:l,dispose:u}}var Js=class{constructor(t={}){let{canvas:e=sd(),context:n=null,depth:i=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1}=t;this.isWebGLRenderer=!0;let d;n!==null?d=n.getContextAttributes().alpha:d=o;let m=new Uint32Array(4),g=new Int32Array(4),_=null,p=null,u=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=he,this._useLegacyLights=!1,this.toneMapping=ni,this.toneMappingExposure=1;let x=this,S=!1,C=0,R=0,A=null,q=-1,E=null,T=new me,k=new me,rt=null,ht=new Rt(0),D=0,V=e.width,$=e.height,G=1,H=null,J=null,Q=new me(0,0,V,$),it=new me(0,0,V,$),N=!1,I=new Ai,z=!1,O=!1,st=null,et=new Yt,ot=new ft,pt=new P,dt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Et(){return A===null?G:1}let w=n;function ct(b,B){for(let Y=0;Y<b.length;Y++){let tt=b[Y],X=e.getContext(tt,B);if(X!==null)return X}return null}try{let b={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r160"),e.addEventListener("webglcontextlost",mt,!1),e.addEventListener("webglcontextrestored",U,!1),e.addEventListener("webglcontextcreationerror",vt,!1),w===null){let B=["webgl2","webgl","experimental-webgl"];if(x.isWebGL1Renderer===!0&&B.shift(),w=ct(B,b),w===null)throw ct(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext!="undefined"&&w instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),w.getShaderPrecisionFormat===void 0&&(w.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let Z,lt,K,F,at,M,y,L,W,nt,j,xt,_t,bt,Pt,Bt,ut,$t,Xt,zt,Ct,wt,Ht,Kt;function de(){Z=new pg(w),lt=new cg(w,Z,t),Z.init(lt),wt=new X0(w,Z,lt),K=new W0(w,Z,lt),F=new _g(w),at=new I0,M=new q0(w,Z,K,at,lt,wt,F),y=new hg(x),L=new dg(x),W=new Td(w,lt),Ht=new ag(w,Z,W,lt),nt=new mg(w,W,F,Ht),j=new Mg(w,nt,W,F),Xt=new yg(w,lt,M),Bt=new lg(at),xt=new L0(x,y,L,Z,lt,Ht,Bt),_t=new Z0(x,at),bt=new U0,Pt=new k0(Z,lt),$t=new rg(x,y,L,K,j,d,c),ut=new G0(x,j,lt),Kt=new $0(w,F,lt,K),zt=new og(w,Z,F,lt),Ct=new gg(w,Z,F,lt),F.programs=xt.programs,x.capabilities=lt,x.extensions=Z,x.properties=at,x.renderLists=bt,x.shadowMap=ut,x.state=K,x.info=F}de();let Gt=new gc(x,w);this.xr=Gt,this.getContext=function(){return w},this.getContextAttributes=function(){return w.getContextAttributes()},this.forceContextLoss=function(){let b=Z.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=Z.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(b){b!==void 0&&(G=b,this.setSize(V,$,!1))},this.getSize=function(b){return b.set(V,$)},this.setSize=function(b,B,Y=!0){if(Gt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=b,$=B,e.width=Math.floor(b*G),e.height=Math.floor(B*G),Y===!0&&(e.style.width=b+"px",e.style.height=B+"px"),this.setViewport(0,0,b,B)},this.getDrawingBufferSize=function(b){return b.set(V*G,$*G).floor()},this.setDrawingBufferSize=function(b,B,Y){V=b,$=B,G=Y,e.width=Math.floor(b*Y),e.height=Math.floor(B*Y),this.setViewport(0,0,b,B)},this.getCurrentViewport=function(b){return b.copy(T)},this.getViewport=function(b){return b.copy(Q)},this.setViewport=function(b,B,Y,tt){b.isVector4?Q.set(b.x,b.y,b.z,b.w):Q.set(b,B,Y,tt),K.viewport(T.copy(Q).multiplyScalar(G).floor())},this.getScissor=function(b){return b.copy(it)},this.setScissor=function(b,B,Y,tt){b.isVector4?it.set(b.x,b.y,b.z,b.w):it.set(b,B,Y,tt),K.scissor(k.copy(it).multiplyScalar(G).floor())},this.getScissorTest=function(){return N},this.setScissorTest=function(b){K.setScissorTest(N=b)},this.setOpaqueSort=function(b){H=b},this.setTransparentSort=function(b){J=b},this.getClearColor=function(b){return b.copy($t.getClearColor())},this.setClearColor=function(){$t.setClearColor.apply($t,arguments)},this.getClearAlpha=function(){return $t.getClearAlpha()},this.setClearAlpha=function(){$t.setClearAlpha.apply($t,arguments)},this.clear=function(b=!0,B=!0,Y=!0){let tt=0;if(b){let X=!1;if(A!==null){let St=A.texture.format;X=St===lu||St===cu||St===ou}if(X){let St=A.texture.type,At=St===ii||St===bn||St===Gc||St===Ei||St===ru||St===au,It=$t.getClearColor(),Nt=$t.getClearAlpha(),Vt=It.r,Ot=It.g,kt=It.b;At?(m[0]=Vt,m[1]=Ot,m[2]=kt,m[3]=Nt,w.clearBufferuiv(w.COLOR,0,m)):(g[0]=Vt,g[1]=Ot,g[2]=kt,g[3]=Nt,w.clearBufferiv(w.COLOR,0,g))}else tt|=w.COLOR_BUFFER_BIT}B&&(tt|=w.DEPTH_BUFFER_BIT),Y&&(tt|=w.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),w.clear(tt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",mt,!1),e.removeEventListener("webglcontextrestored",U,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),bt.dispose(),Pt.dispose(),at.dispose(),y.dispose(),L.dispose(),j.dispose(),Ht.dispose(),Kt.dispose(),xt.dispose(),Gt.dispose(),Gt.removeEventListener("sessionstart",qe),Gt.removeEventListener("sessionend",ie),st&&(st.dispose(),st=null),Xe.stop()};function mt(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function U(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;let b=F.autoReset,B=ut.enabled,Y=ut.autoUpdate,tt=ut.needsUpdate,X=ut.type;de(),F.autoReset=b,ut.enabled=B,ut.autoUpdate=Y,ut.needsUpdate=tt,ut.type=X}function vt(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function yt(b){let B=b.target;B.removeEventListener("dispose",yt),Ut(B)}function Ut(b){Lt(b),at.remove(b)}function Lt(b){let B=at.get(b).programs;B!==void 0&&(B.forEach(function(Y){xt.releaseProgram(Y)}),b.isShaderMaterial&&xt.releaseShaderCache(b))}this.renderBufferDirect=function(b,B,Y,tt,X,St){B===null&&(B=dt);let At=X.isMesh&&X.matrixWorld.determinant()<0,It=ef(b,B,Y,tt,X);K.setMaterial(tt,At);let Nt=Y.index,Vt=1;if(tt.wireframe===!0){if(Nt=nt.getWireframeAttribute(Y),Nt===void 0)return;Vt=2}let Ot=Y.drawRange,kt=Y.attributes.position,xe=Ot.start*Vt,Ke=(Ot.start+Ot.count)*Vt;St!==null&&(xe=Math.max(xe,St.start*Vt),Ke=Math.min(Ke,(St.start+St.count)*Vt)),Nt!==null?(xe=Math.max(xe,0),Ke=Math.min(Ke,Nt.count)):kt!=null&&(xe=Math.max(xe,0),Ke=Math.min(Ke,kt.count));let Ie=Ke-xe;if(Ie<0||Ie===1/0)return;Ht.setup(X,tt,It,Y,Nt);let In,le=zt;if(Nt!==null&&(In=W.get(Nt),le=Ct,le.setIndex(In)),X.isMesh)tt.wireframe===!0?(K.setLineWidth(tt.wireframeLinewidth*Et()),le.setMode(w.LINES)):le.setMode(w.TRIANGLES);else if(X.isLine){let Wt=tt.linewidth;Wt===void 0&&(Wt=1),K.setLineWidth(Wt*Et()),X.isLineSegments?le.setMode(w.LINES):X.isLineLoop?le.setMode(w.LINE_LOOP):le.setMode(w.LINE_STRIP)}else X.isPoints?le.setMode(w.POINTS):X.isSprite&&le.setMode(w.TRIANGLES);if(X.isBatchedMesh)le.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else if(X.isInstancedMesh)le.renderInstances(xe,Ie,X.count);else if(Y.isInstancedBufferGeometry){let Wt=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,oo=Math.min(Y.instanceCount,Wt);le.renderInstances(xe,Ie,oo)}else le.render(xe,Ie)};function ee(b,B,Y){b.transparent===!0&&b.side===an&&b.forceSinglePass===!1?(b.side=ze,b.needsUpdate=!0,yr(b,B,Y),b.side=Tn,b.needsUpdate=!0,yr(b,B,Y),b.side=an):yr(b,B,Y)}this.compile=function(b,B,Y=null){Y===null&&(Y=b),p=Pt.get(Y),p.init(),v.push(p),Y.traverseVisible(function(X){X.isLight&&X.layers.test(B.layers)&&(p.pushLight(X),X.castShadow&&p.pushShadow(X))}),b!==Y&&b.traverseVisible(function(X){X.isLight&&X.layers.test(B.layers)&&(p.pushLight(X),X.castShadow&&p.pushShadow(X))}),p.setupLights(x._useLegacyLights);let tt=new Set;return b.traverse(function(X){let St=X.material;if(St)if(Array.isArray(St))for(let At=0;At<St.length;At++){let It=St[At];ee(It,Y,X),tt.add(It)}else ee(St,Y,X),tt.add(St)}),v.pop(),p=null,tt},this.compileAsync=function(b,B,Y=null){let tt=this.compile(b,B,Y);return new Promise(X=>{function St(){if(tt.forEach(function(At){at.get(At).currentProgram.isReady()&&tt.delete(At)}),tt.size===0){X(b);return}setTimeout(St,10)}Z.get("KHR_parallel_shader_compile")!==null?St():setTimeout(St,10)})};let ne=null;function Le(b){ne&&ne(b)}function qe(){Xe.stop()}function ie(){Xe.start()}let Xe=new _u;Xe.setAnimationLoop(Le),typeof self!="undefined"&&Xe.setContext(self),this.setAnimationLoop=function(b){ne=b,Gt.setAnimationLoop(b),b===null?Xe.stop():Xe.start()},Gt.addEventListener("sessionstart",qe),Gt.addEventListener("sessionend",ie),this.render=function(b,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),Gt.enabled===!0&&Gt.isPresenting===!0&&(Gt.cameraAutoUpdate===!0&&Gt.updateCamera(B),B=Gt.getCamera()),b.isScene===!0&&b.onBeforeRender(x,b,B,A),p=Pt.get(b,v.length),p.init(),v.push(p),et.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),I.setFromProjectionMatrix(et),O=this.localClippingEnabled,z=Bt.init(this.clippingPlanes,O),_=bt.get(b,u.length),_.init(),u.push(_),Sn(b,B,0,x.sortObjects),_.finish(),x.sortObjects===!0&&_.sort(H,J),this.info.render.frame++,z===!0&&Bt.beginShadows();let Y=p.state.shadowsArray;if(ut.render(Y,b,B),z===!0&&Bt.endShadows(),this.info.autoReset===!0&&this.info.reset(),$t.render(_,b),p.setupLights(x._useLegacyLights),B.isArrayCamera){let tt=B.cameras;for(let X=0,St=tt.length;X<St;X++){let At=tt[X];_l(_,b,At,At.viewport)}}else _l(_,b,B);A!==null&&(M.updateMultisampleRenderTarget(A),M.updateRenderTargetMipmap(A)),b.isScene===!0&&b.onAfterRender(x,b,B),Ht.resetDefaultState(),q=-1,E=null,v.pop(),v.length>0?p=v[v.length-1]:p=null,u.pop(),u.length>0?_=u[u.length-1]:_=null};function Sn(b,B,Y,tt){if(b.visible===!1)return;if(b.layers.test(B.layers)){if(b.isGroup)Y=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(B);else if(b.isLight)p.pushLight(b),b.castShadow&&p.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||I.intersectsSprite(b)){tt&&pt.setFromMatrixPosition(b.matrixWorld).applyMatrix4(et);let At=j.update(b),It=b.material;It.visible&&_.push(b,At,It,Y,pt.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||I.intersectsObject(b))){let At=j.update(b),It=b.material;if(tt&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),pt.copy(b.boundingSphere.center)):(At.boundingSphere===null&&At.computeBoundingSphere(),pt.copy(At.boundingSphere.center)),pt.applyMatrix4(b.matrixWorld).applyMatrix4(et)),Array.isArray(It)){let Nt=At.groups;for(let Vt=0,Ot=Nt.length;Vt<Ot;Vt++){let kt=Nt[Vt],xe=It[kt.materialIndex];xe&&xe.visible&&_.push(b,At,xe,Y,pt.z,kt)}}else It.visible&&_.push(b,At,It,Y,pt.z,null)}}let St=b.children;for(let At=0,It=St.length;At<It;At++)Sn(St[At],B,Y,tt)}function _l(b,B,Y,tt){let X=b.opaque,St=b.transmissive,At=b.transparent;p.setupLightsView(Y),z===!0&&Bt.setGlobalState(x.clippingPlanes,Y),St.length>0&&tf(X,St,B,Y),tt&&K.viewport(T.copy(tt)),X.length>0&&vr(X,B,Y),St.length>0&&vr(St,B,Y),At.length>0&&vr(At,B,Y),K.buffers.depth.setTest(!0),K.buffers.depth.setMask(!0),K.buffers.color.setMask(!0),K.setPolygonOffset(!1)}function tf(b,B,Y,tt){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;let St=lt.isWebGL2;st===null&&(st=new _n(1,1,{generateMipmaps:!0,type:Z.has("EXT_color_buffer_half_float")?si:ii,minFilter:gs,samples:St?4:0})),x.getDrawingBufferSize(ot),St?st.setSize(ot.x,ot.y):st.setSize(nc(ot.x),nc(ot.y));let At=x.getRenderTarget();x.setRenderTarget(st),x.getClearColor(ht),D=x.getClearAlpha(),D<1&&x.setClearColor(16777215,.5),x.clear();let It=x.toneMapping;x.toneMapping=ni,vr(b,Y,tt),M.updateMultisampleRenderTarget(st),M.updateRenderTargetMipmap(st);let Nt=!1;for(let Vt=0,Ot=B.length;Vt<Ot;Vt++){let kt=B[Vt],xe=kt.object,Ke=kt.geometry,Ie=kt.material,In=kt.group;if(Ie.side===an&&xe.layers.test(tt.layers)){let le=Ie.side;Ie.side=ze,Ie.needsUpdate=!0,xl(xe,Y,tt,Ke,Ie,In),Ie.side=le,Ie.needsUpdate=!0,Nt=!0}}Nt===!0&&(M.updateMultisampleRenderTarget(st),M.updateRenderTargetMipmap(st)),x.setRenderTarget(At),x.setClearColor(ht,D),x.toneMapping=It}function vr(b,B,Y){let tt=B.isScene===!0?B.overrideMaterial:null;for(let X=0,St=b.length;X<St;X++){let At=b[X],It=At.object,Nt=At.geometry,Vt=tt===null?At.material:tt,Ot=At.group;It.layers.test(Y.layers)&&xl(It,B,Y,Nt,Vt,Ot)}}function xl(b,B,Y,tt,X,St){b.onBeforeRender(x,B,Y,tt,X,St),b.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),X.onBeforeRender(x,B,Y,tt,b,St),X.transparent===!0&&X.side===an&&X.forceSinglePass===!1?(X.side=ze,X.needsUpdate=!0,x.renderBufferDirect(Y,B,tt,X,b,St),X.side=Tn,X.needsUpdate=!0,x.renderBufferDirect(Y,B,tt,X,b,St),X.side=an):x.renderBufferDirect(Y,B,tt,X,b,St),b.onAfterRender(x,B,Y,tt,X,St)}function yr(b,B,Y){B.isScene!==!0&&(B=dt);let tt=at.get(b),X=p.state.lights,St=p.state.shadowsArray,At=X.state.version,It=xt.getParameters(b,X.state,St,B,Y),Nt=xt.getProgramCacheKey(It),Vt=tt.programs;tt.environment=b.isMeshStandardMaterial?B.environment:null,tt.fog=B.fog,tt.envMap=(b.isMeshStandardMaterial?L:y).get(b.envMap||tt.environment),Vt===void 0&&(b.addEventListener("dispose",yt),Vt=new Map,tt.programs=Vt);let Ot=Vt.get(Nt);if(Ot!==void 0){if(tt.currentProgram===Ot&&tt.lightsStateVersion===At)return yl(b,It),Ot}else It.uniforms=xt.getUniforms(b),b.onBuild(Y,It,x),b.onBeforeCompile(It,x),Ot=xt.acquireProgram(It,Nt),Vt.set(Nt,Ot),tt.uniforms=It.uniforms;let kt=tt.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(kt.clippingPlanes=Bt.uniform),yl(b,It),tt.needsLights=sf(b),tt.lightsStateVersion=At,tt.needsLights&&(kt.ambientLightColor.value=X.state.ambient,kt.lightProbe.value=X.state.probe,kt.directionalLights.value=X.state.directional,kt.directionalLightShadows.value=X.state.directionalShadow,kt.spotLights.value=X.state.spot,kt.spotLightShadows.value=X.state.spotShadow,kt.rectAreaLights.value=X.state.rectArea,kt.ltc_1.value=X.state.rectAreaLTC1,kt.ltc_2.value=X.state.rectAreaLTC2,kt.pointLights.value=X.state.point,kt.pointLightShadows.value=X.state.pointShadow,kt.hemisphereLights.value=X.state.hemi,kt.directionalShadowMap.value=X.state.directionalShadowMap,kt.directionalShadowMatrix.value=X.state.directionalShadowMatrix,kt.spotShadowMap.value=X.state.spotShadowMap,kt.spotLightMatrix.value=X.state.spotLightMatrix,kt.spotLightMap.value=X.state.spotLightMap,kt.pointShadowMap.value=X.state.pointShadowMap,kt.pointShadowMatrix.value=X.state.pointShadowMatrix),tt.currentProgram=Ot,tt.uniformsList=null,Ot}function vl(b){if(b.uniformsList===null){let B=b.currentProgram.getUniforms();b.uniformsList=fs.seqWithValue(B.seq,b.uniforms)}return b.uniformsList}function yl(b,B){let Y=at.get(b);Y.outputColorSpace=B.outputColorSpace,Y.batching=B.batching,Y.instancing=B.instancing,Y.instancingColor=B.instancingColor,Y.skinning=B.skinning,Y.morphTargets=B.morphTargets,Y.morphNormals=B.morphNormals,Y.morphColors=B.morphColors,Y.morphTargetsCount=B.morphTargetsCount,Y.numClippingPlanes=B.numClippingPlanes,Y.numIntersection=B.numClipIntersection,Y.vertexAlphas=B.vertexAlphas,Y.vertexTangents=B.vertexTangents,Y.toneMapping=B.toneMapping}function ef(b,B,Y,tt,X){B.isScene!==!0&&(B=dt),M.resetTextureUnits();let St=B.fog,At=tt.isMeshStandardMaterial?B.environment:null,It=A===null?x.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Vn,Nt=(tt.isMeshStandardMaterial?L:y).get(tt.envMap||At),Vt=tt.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,Ot=!!Y.attributes.tangent&&(!!tt.normalMap||tt.anisotropy>0),kt=!!Y.morphAttributes.position,xe=!!Y.morphAttributes.normal,Ke=!!Y.morphAttributes.color,Ie=ni;tt.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Ie=x.toneMapping);let In=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,le=In!==void 0?In.length:0,Wt=at.get(tt),oo=p.state.lights;if(z===!0&&(O===!0||b!==E)){let sn=b===E&&tt.id===q;Bt.setState(tt,b,sn)}let pe=!1;tt.version===Wt.__version?(Wt.needsLights&&Wt.lightsStateVersion!==oo.state.version||Wt.outputColorSpace!==It||X.isBatchedMesh&&Wt.batching===!1||!X.isBatchedMesh&&Wt.batching===!0||X.isInstancedMesh&&Wt.instancing===!1||!X.isInstancedMesh&&Wt.instancing===!0||X.isSkinnedMesh&&Wt.skinning===!1||!X.isSkinnedMesh&&Wt.skinning===!0||X.isInstancedMesh&&Wt.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Wt.instancingColor===!1&&X.instanceColor!==null||Wt.envMap!==Nt||tt.fog===!0&&Wt.fog!==St||Wt.numClippingPlanes!==void 0&&(Wt.numClippingPlanes!==Bt.numPlanes||Wt.numIntersection!==Bt.numIntersection)||Wt.vertexAlphas!==Vt||Wt.vertexTangents!==Ot||Wt.morphTargets!==kt||Wt.morphNormals!==xe||Wt.morphColors!==Ke||Wt.toneMapping!==Ie||lt.isWebGL2===!0&&Wt.morphTargetsCount!==le)&&(pe=!0):(pe=!0,Wt.__version=tt.version);let di=Wt.currentProgram;pe===!0&&(di=yr(tt,B,X));let Ml=!1,Ns=!1,co=!1,Be=di.getUniforms(),pi=Wt.uniforms;if(K.useProgram(di.program)&&(Ml=!0,Ns=!0,co=!0),tt.id!==q&&(q=tt.id,Ns=!0),Ml||E!==b){Be.setValue(w,"projectionMatrix",b.projectionMatrix),Be.setValue(w,"viewMatrix",b.matrixWorldInverse);let sn=Be.map.cameraPosition;sn!==void 0&&sn.setValue(w,pt.setFromMatrixPosition(b.matrixWorld)),lt.logarithmicDepthBuffer&&Be.setValue(w,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(tt.isMeshPhongMaterial||tt.isMeshToonMaterial||tt.isMeshLambertMaterial||tt.isMeshBasicMaterial||tt.isMeshStandardMaterial||tt.isShaderMaterial)&&Be.setValue(w,"isOrthographic",b.isOrthographicCamera===!0),E!==b&&(E=b,Ns=!0,co=!0)}if(X.isSkinnedMesh){Be.setOptional(w,X,"bindMatrix"),Be.setOptional(w,X,"bindMatrixInverse");let sn=X.skeleton;sn&&(lt.floatVertexTextures?(sn.boneTexture===null&&sn.computeBoneTexture(),Be.setValue(w,"boneTexture",sn.boneTexture,M)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}X.isBatchedMesh&&(Be.setOptional(w,X,"batchingTexture"),Be.setValue(w,"batchingTexture",X._matricesTexture,M));let lo=Y.morphAttributes;if((lo.position!==void 0||lo.normal!==void 0||lo.color!==void 0&&lt.isWebGL2===!0)&&Xt.update(X,Y,di),(Ns||Wt.receiveShadow!==X.receiveShadow)&&(Wt.receiveShadow=X.receiveShadow,Be.setValue(w,"receiveShadow",X.receiveShadow)),tt.isMeshGouraudMaterial&&tt.envMap!==null&&(pi.envMap.value=Nt,pi.flipEnvMap.value=Nt.isCubeTexture&&Nt.isRenderTargetTexture===!1?-1:1),Ns&&(Be.setValue(w,"toneMappingExposure",x.toneMappingExposure),Wt.needsLights&&nf(pi,co),St&&tt.fog===!0&&_t.refreshFogUniforms(pi,St),_t.refreshMaterialUniforms(pi,tt,G,$,st),fs.upload(w,vl(Wt),pi,M)),tt.isShaderMaterial&&tt.uniformsNeedUpdate===!0&&(fs.upload(w,vl(Wt),pi,M),tt.uniformsNeedUpdate=!1),tt.isSpriteMaterial&&Be.setValue(w,"center",X.center),Be.setValue(w,"modelViewMatrix",X.modelViewMatrix),Be.setValue(w,"normalMatrix",X.normalMatrix),Be.setValue(w,"modelMatrix",X.matrixWorld),tt.isShaderMaterial||tt.isRawShaderMaterial){let sn=tt.uniformsGroups;for(let ho=0,rf=sn.length;ho<rf;ho++)if(lt.isWebGL2){let Sl=sn[ho];Kt.update(Sl,di),Kt.bind(Sl,di)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return di}function nf(b,B){b.ambientLightColor.needsUpdate=B,b.lightProbe.needsUpdate=B,b.directionalLights.needsUpdate=B,b.directionalLightShadows.needsUpdate=B,b.pointLights.needsUpdate=B,b.pointLightShadows.needsUpdate=B,b.spotLights.needsUpdate=B,b.spotLightShadows.needsUpdate=B,b.rectAreaLights.needsUpdate=B,b.hemisphereLights.needsUpdate=B}function sf(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(b,B,Y){at.get(b.texture).__webglTexture=B,at.get(b.depthTexture).__webglTexture=Y;let tt=at.get(b);tt.__hasExternalTextures=!0,tt.__hasExternalTextures&&(tt.__autoAllocateDepthBuffer=Y===void 0,tt.__autoAllocateDepthBuffer||Z.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),tt.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(b,B){let Y=at.get(b);Y.__webglFramebuffer=B,Y.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(b,B=0,Y=0){A=b,C=B,R=Y;let tt=!0,X=null,St=!1,At=!1;if(b){let Nt=at.get(b);Nt.__useDefaultFramebuffer!==void 0?(K.bindFramebuffer(w.FRAMEBUFFER,null),tt=!1):Nt.__webglFramebuffer===void 0?M.setupRenderTarget(b):Nt.__hasExternalTextures&&M.rebindTextures(b,at.get(b.texture).__webglTexture,at.get(b.depthTexture).__webglTexture);let Vt=b.texture;(Vt.isData3DTexture||Vt.isDataArrayTexture||Vt.isCompressedArrayTexture)&&(At=!0);let Ot=at.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Ot[B])?X=Ot[B][Y]:X=Ot[B],St=!0):lt.isWebGL2&&b.samples>0&&M.useMultisampledRTT(b)===!1?X=at.get(b).__webglMultisampledFramebuffer:Array.isArray(Ot)?X=Ot[Y]:X=Ot,T.copy(b.viewport),k.copy(b.scissor),rt=b.scissorTest}else T.copy(Q).multiplyScalar(G).floor(),k.copy(it).multiplyScalar(G).floor(),rt=N;if(K.bindFramebuffer(w.FRAMEBUFFER,X)&&lt.drawBuffers&&tt&&K.drawBuffers(b,X),K.viewport(T),K.scissor(k),K.setScissorTest(rt),St){let Nt=at.get(b.texture);w.framebufferTexture2D(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_CUBE_MAP_POSITIVE_X+B,Nt.__webglTexture,Y)}else if(At){let Nt=at.get(b.texture),Vt=B||0;w.framebufferTextureLayer(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,Nt.__webglTexture,Y||0,Vt)}q=-1},this.readRenderTargetPixels=function(b,B,Y,tt,X,St,At){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let It=at.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&At!==void 0&&(It=It[At]),It){K.bindFramebuffer(w.FRAMEBUFFER,It);try{let Nt=b.texture,Vt=Nt.format,Ot=Nt.type;if(Vt!==on&&wt.convert(Vt)!==w.getParameter(w.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let kt=Ot===si&&(Z.has("EXT_color_buffer_half_float")||lt.isWebGL2&&Z.has("EXT_color_buffer_float"));if(Ot!==ii&&wt.convert(Ot)!==w.getParameter(w.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Ot===ti&&(lt.isWebGL2||Z.has("OES_texture_float")||Z.has("WEBGL_color_buffer_float")))&&!kt){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=b.width-tt&&Y>=0&&Y<=b.height-X&&w.readPixels(B,Y,tt,X,wt.convert(Vt),wt.convert(Ot),St)}finally{let Nt=A!==null?at.get(A).__webglFramebuffer:null;K.bindFramebuffer(w.FRAMEBUFFER,Nt)}}},this.copyFramebufferToTexture=function(b,B,Y=0){let tt=Math.pow(2,-Y),X=Math.floor(B.image.width*tt),St=Math.floor(B.image.height*tt);M.setTexture2D(B,0),w.copyTexSubImage2D(w.TEXTURE_2D,Y,0,0,b.x,b.y,X,St),K.unbindTexture()},this.copyTextureToTexture=function(b,B,Y,tt=0){let X=B.image.width,St=B.image.height,At=wt.convert(Y.format),It=wt.convert(Y.type);M.setTexture2D(Y,0),w.pixelStorei(w.UNPACK_FLIP_Y_WEBGL,Y.flipY),w.pixelStorei(w.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),w.pixelStorei(w.UNPACK_ALIGNMENT,Y.unpackAlignment),B.isDataTexture?w.texSubImage2D(w.TEXTURE_2D,tt,b.x,b.y,X,St,At,It,B.image.data):B.isCompressedTexture?w.compressedTexSubImage2D(w.TEXTURE_2D,tt,b.x,b.y,B.mipmaps[0].width,B.mipmaps[0].height,At,B.mipmaps[0].data):w.texSubImage2D(w.TEXTURE_2D,tt,b.x,b.y,At,It,B.image),tt===0&&Y.generateMipmaps&&w.generateMipmap(w.TEXTURE_2D),K.unbindTexture()},this.copyTextureToTexture3D=function(b,B,Y,tt,X=0){if(x.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let St=b.max.x-b.min.x+1,At=b.max.y-b.min.y+1,It=b.max.z-b.min.z+1,Nt=wt.convert(tt.format),Vt=wt.convert(tt.type),Ot;if(tt.isData3DTexture)M.setTexture3D(tt,0),Ot=w.TEXTURE_3D;else if(tt.isDataArrayTexture||tt.isCompressedArrayTexture)M.setTexture2DArray(tt,0),Ot=w.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}w.pixelStorei(w.UNPACK_FLIP_Y_WEBGL,tt.flipY),w.pixelStorei(w.UNPACK_PREMULTIPLY_ALPHA_WEBGL,tt.premultiplyAlpha),w.pixelStorei(w.UNPACK_ALIGNMENT,tt.unpackAlignment);let kt=w.getParameter(w.UNPACK_ROW_LENGTH),xe=w.getParameter(w.UNPACK_IMAGE_HEIGHT),Ke=w.getParameter(w.UNPACK_SKIP_PIXELS),Ie=w.getParameter(w.UNPACK_SKIP_ROWS),In=w.getParameter(w.UNPACK_SKIP_IMAGES),le=Y.isCompressedTexture?Y.mipmaps[X]:Y.image;w.pixelStorei(w.UNPACK_ROW_LENGTH,le.width),w.pixelStorei(w.UNPACK_IMAGE_HEIGHT,le.height),w.pixelStorei(w.UNPACK_SKIP_PIXELS,b.min.x),w.pixelStorei(w.UNPACK_SKIP_ROWS,b.min.y),w.pixelStorei(w.UNPACK_SKIP_IMAGES,b.min.z),Y.isDataTexture||Y.isData3DTexture?w.texSubImage3D(Ot,X,B.x,B.y,B.z,St,At,It,Nt,Vt,le.data):Y.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),w.compressedTexSubImage3D(Ot,X,B.x,B.y,B.z,St,At,It,Nt,le.data)):w.texSubImage3D(Ot,X,B.x,B.y,B.z,St,At,It,Nt,Vt,le),w.pixelStorei(w.UNPACK_ROW_LENGTH,kt),w.pixelStorei(w.UNPACK_IMAGE_HEIGHT,xe),w.pixelStorei(w.UNPACK_SKIP_PIXELS,Ke),w.pixelStorei(w.UNPACK_SKIP_ROWS,Ie),w.pixelStorei(w.UNPACK_SKIP_IMAGES,In),X===0&&tt.generateMipmaps&&w.generateMipmap(Ot),K.unbindTexture()},this.initTexture=function(b){b.isCubeTexture?M.setTextureCube(b,0):b.isData3DTexture?M.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?M.setTexture2DArray(b,0):M.setTexture2D(b,0),K.unbindTexture()},this.resetState=function(){C=0,R=0,A=null,K.reset(),Ht.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===Wc?"display-p3":"srgb",e.unpackColorSpace=jt.workingColorSpace===za?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===he?Ti:uu}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===Ti?he:Vn}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},_c=class extends Js{};_c.prototype.isWebGL1Renderer=!0;var _a=class s{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Rt(t),this.near=e,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},qn=class extends Fe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e}},xc=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Qo,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=Hn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Hn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Hn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Ye=new P,xa=class s{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix4(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyNormalMatrix(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.transformDirection(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}setX(t,e){return this.normalized&&(e=te(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=te(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=te(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=te(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Bn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Bn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Bn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Bn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=te(e,this.array),n=te(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=te(e,this.array),n=te(n,this.array),i=te(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=te(e,this.array),n=te(n,this.array),i=te(i,this.array),r=te(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new ce(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Ks=class extends Wn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Rt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ns,ks=new P,is=new P,ss=new P,rs=new ft,Hs=new ft,Eu=new Yt,Gr=new P,Vs=new P,Wr=new P,Gh=new ft,Go=new ft,Wh=new ft,va=class extends Fe{constructor(t=new Ks){if(super(),this.isSprite=!0,this.type="Sprite",ns===void 0){ns=new Se;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new xc(e,5);ns.setIndex([0,1,2,0,2,3]),ns.setAttribute("position",new xa(n,3,0,!1)),ns.setAttribute("uv",new xa(n,2,3,!1))}this.geometry=ns,this.material=t,this.center=new ft(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),is.setFromMatrixScale(this.matrixWorld),Eu.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ss.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&is.multiplyScalar(-ss.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let o=this.center;qr(Gr.set(-.5,-.5,0),ss,o,is,i,r),qr(Vs.set(.5,-.5,0),ss,o,is,i,r),qr(Wr.set(.5,.5,0),ss,o,is,i,r),Gh.set(0,0),Go.set(1,0),Wh.set(1,1);let a=t.ray.intersectTriangle(Gr,Vs,Wr,!1,ks);if(a===null&&(qr(Vs.set(-.5,.5,0),ss,o,is,i,r),Go.set(0,1),a=t.ray.intersectTriangle(Gr,Wr,Vs,!1,ks),a===null))return;let c=t.ray.origin.distanceTo(ks);c<t.near||c>t.far||e.push({distance:c,point:ks.clone(),uv:Si.getInterpolation(ks,Gr,Vs,Wr,Gh,Go,Wh,new ft),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function qr(s,t,e,n,i,r){rs.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(Hs.x=r*rs.x-i*rs.y,Hs.y=i*rs.x+r*rs.y):Hs.copy(rs),s.copy(t),s.x+=Hs.x,s.y+=Hs.y,s.applyMatrix4(Eu)}var js=class extends en{constructor(t=null,e=1,n=1,i,r,o,a,c,l=Re,h=Re,f,d){super(null,o,a,c,l,h,i,r,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ya=class extends ce{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},as=new Yt,qh=new Yt,Xr=[],Xh=new Gn,J0=new Yt,Gs=new Qt,Ws=new ai,Qs=class extends Qt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ya(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,J0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Gn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,as),Xh.copy(t.boundingBox).applyMatrix4(as),this.boundingBox.union(Xh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ai),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,as),Ws.copy(t.boundingSphere).applyMatrix4(as),this.boundingSphere.union(Ws)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}raycast(t,e){let n=this.matrixWorld,i=this.count;if(Gs.geometry=this.geometry,Gs.material=this.material,Gs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ws.copy(this.boundingSphere),Ws.applyMatrix4(n),t.ray.intersectsSphere(Ws)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,as),qh.multiplyMatrices(n,as),Gs.matrixWorld=qh,Gs.raycast(t,Xr);for(let o=0,a=Xr.length;o<a;o++){let c=Xr[o];c.instanceId=r,c.object=this,e.push(c)}Xr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ya(new Float32Array(this.instanceMatrix.count*3),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var tr=class extends Wn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Rt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Yh=new Yt,vc=new ua,Yr=new ai,Zr=new P,Ma=class extends Fe{constructor(t=new Se,e=new tr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Yr.copy(n.boundingSphere),Yr.applyMatrix4(i),Yr.radius+=r,t.ray.intersectsSphere(Yr)===!1)return;Yh.copy(i).invert(),vc.copy(t.ray).applyMatrix4(Yh);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,f=n.attributes.position;if(l!==null){let d=Math.max(0,o.start),m=Math.min(l.count,o.start+o.count);for(let g=d,_=m;g<_;g++){let p=l.getX(g);Zr.fromBufferAttribute(f,p),Zh(Zr,p,c,i,t,e,this)}}else{let d=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let g=d,_=m;g<_;g++)Zr.fromBufferAttribute(f,g),Zh(Zr,g,c,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Zh(s,t,e,n,i,r,o){let a=vc.distanceSqToPoint(s);if(a<e){let c=new P;vc.closestPointToPoint(s,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,object:o})}}var Ss=class extends en{constructor(t,e,n,i,r,o,a,c,l){super(t,e,n,i,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},un=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),i=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-o,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===o)return i/(r-1);let h=n[i],d=n[i+1]-h,m=(o-h)/d;return(i+m)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),c=e||(o.isVector2?new ft:new P);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new P,i=[],r=[],o=[],a=new P,c=new Yt;for(let m=0;m<=t;m++){let g=m/t;i[m]=this.getTangentAt(g,new P)}r[0]=new P,o[0]=new P;let l=Number.MAX_VALUE,h=Math.abs(i[0].x),f=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let m=1;m<=t;m++){if(r[m]=r[m-1].clone(),o[m]=o[m-1].clone(),a.crossVectors(i[m-1],i[m]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Ue(i[m-1].dot(i[m]),-1,1));r[m].applyMatrix4(c.makeRotationAxis(a,g))}o[m].crossVectors(i[m],r[m])}if(e===!0){let m=Math.acos(Ue(r[0].dot(r[t]),-1,1));m/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(m=-m);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(i[g],m*g)),o[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},er=class extends un{constructor(t=0,e=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e){let n=e||new ft,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=c-this.aX,m=l-this.aY;c=d*h-m*f+this.aX,l=d*f+m*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},yc=class extends er{constructor(t,e,n,i,r,o){super(t,e,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Xc(){let s=0,t=0,e=0,n=0;function i(r,o,a,c){s=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){i(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,f){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,m=(a-o)/h-(c-o)/(h+f)+(c-a)/f;d*=h,m*=h,i(o,a,d,m)},calc:function(r){let o=r*r,a=o*r;return s+t*r+e*o+n*a}}}var $r=new P,Wo=new Xc,qo=new Xc,Xo=new Xc,Mc=class extends un{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new P){let n=e,i=this.points,r=i.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=i[(a-1)%r]:($r.subVectors(i[0],i[1]).add(i[0]),l=$r);let f=i[a%r],d=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:($r.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=$r),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(f),m),_=Math.pow(f.distanceToSquared(d),m),p=Math.pow(d.distanceToSquared(h),m);_<1e-4&&(_=1),g<1e-4&&(g=_),p<1e-4&&(p=_),Wo.initNonuniformCatmullRom(l.x,f.x,d.x,h.x,g,_,p),qo.initNonuniformCatmullRom(l.y,f.y,d.y,h.y,g,_,p),Xo.initNonuniformCatmullRom(l.z,f.z,d.z,h.z,g,_,p)}else this.curveType==="catmullrom"&&(Wo.initCatmullRom(l.x,f.x,d.x,h.x,this.tension),qo.initCatmullRom(l.y,f.y,d.y,h.y,this.tension),Xo.initCatmullRom(l.z,f.z,d.z,h.z,this.tension));return n.set(Wo.calc(c),qo.calc(c),Xo.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new P().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function $h(s,t,e,n,i){let r=(n-t)*.5,o=(i-e)*.5,a=s*s,c=s*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*s+e}function K0(s,t){let e=1-s;return e*e*t}function j0(s,t){return 2*(1-s)*s*t}function Q0(s,t){return s*s*t}function Ys(s,t,e,n){return K0(s,t)+j0(s,e)+Q0(s,n)}function t_(s,t){let e=1-s;return e*e*e*t}function e_(s,t){let e=1-s;return 3*e*e*s*t}function n_(s,t){return 3*(1-s)*s*s*t}function i_(s,t){return s*s*s*t}function Zs(s,t,e,n,i){return t_(s,t)+e_(s,e)+n_(s,n)+i_(s,i)}var Sa=class extends un{constructor(t=new ft,e=new ft,n=new ft,i=new ft){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new ft){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Zs(t,i.x,r.x,o.x,a.x),Zs(t,i.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Sc=class extends un{constructor(t=new P,e=new P,n=new P,i=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new P){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Zs(t,i.x,r.x,o.x,a.x),Zs(t,i.y,r.y,o.y,a.y),Zs(t,i.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ea=class extends un{constructor(t=new ft,e=new ft){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ft){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ft){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ec=class extends un{constructor(t=new P,e=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new P){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ba=class extends un{constructor(t=new ft,e=new ft,n=new ft){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ft){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(Ys(t,i.x,r.x,o.x),Ys(t,i.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},bc=class extends un{constructor(t=new P,e=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new P){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(Ys(t,i.x,r.x,o.x),Ys(t,i.y,r.y,o.y),Ys(t,i.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ta=class extends un{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ft){let n=e,i=this.points,r=(i.length-1)*t,o=Math.floor(r),a=r-o,c=i[o===0?o:o-1],l=i[o],h=i[o>i.length-2?i.length-1:o+1],f=i[o>i.length-3?i.length-1:o+2];return n.set($h(a,c.x,l.x,h.x,f.x),$h(a,c.y,l.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new ft().fromArray(i))}return this}},Tc=Object.freeze({__proto__:null,ArcCurve:yc,CatmullRomCurve3:Mc,CubicBezierCurve:Sa,CubicBezierCurve3:Sc,EllipseCurve:er,LineCurve:Ea,LineCurve3:Ec,QuadraticBezierCurve:ba,QuadraticBezierCurve3:bc,SplineCurve:Ta}),wc=class extends un{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Tc[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new Tc[i.type]().fromJSON(i))}return this}},nr=class extends wc{constructor(t){super(),this.type="Path",this.currentPoint=new ft,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Ea(this.currentPoint.clone(),new ft(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let r=new ba(this.currentPoint.clone(),new ft(t,e),new ft(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,o){let a=new Sa(this.currentPoint.clone(),new ft(t,e),new ft(n,i),new ft(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Ta(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,i,r,o),this}absarc(t,e,n,i,r,o){return this.absellipse(t,e,n,n,i,r,o),this}ellipse(t,e,n,i,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,i,r,o,a,c),this}absellipse(t,e,n,i,r,o,a,c){let l=new er(t,e,n,i,r,o,a,c);if(this.curves.length>0){let f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ac=class s extends Se{constructor(t=[new ft(0,-.5),new ft(.5,0),new ft(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=Ue(i,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/e,f=new P,d=new ft,m=new P,g=new P,_=new P,p=0,u=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:p=t[v+1].x-t[v].x,u=t[v+1].y-t[v].y,m.x=u*1,m.y=-p,m.z=u*0,_.copy(m),m.normalize(),c.push(m.x,m.y,m.z);break;case t.length-1:c.push(_.x,_.y,_.z);break;default:p=t[v+1].x-t[v].x,u=t[v+1].y-t[v].y,m.x=u*1,m.y=-p,m.z=u*0,g.copy(m),m.x+=_.x,m.y+=_.y,m.z+=_.z,m.normalize(),c.push(m.x,m.y,m.z),_.copy(g)}for(let v=0;v<=e;v++){let x=n+v*h*i,S=Math.sin(x),C=Math.cos(x);for(let R=0;R<=t.length-1;R++){f.x=t[R].x*S,f.y=t[R].y,f.z=t[R].x*C,o.push(f.x,f.y,f.z),d.x=v/e,d.y=R/(t.length-1),a.push(d.x,d.y);let A=c[3*R+0]*S,q=c[3*R+1],E=c[3*R+0]*C;l.push(A,q,E)}}for(let v=0;v<e;v++)for(let x=0;x<t.length-1;x++){let S=x+v*t.length,C=S,R=S+t.length,A=S+t.length+1,q=S+1;r.push(C,R,q),r.push(A,q,R)}this.setIndex(r),this.setAttribute("position",new se(o,3)),this.setAttribute("uv",new se(a,2)),this.setAttribute("normal",new se(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}},wa=class s extends Ac{constructor(t=1,e=1,n=4,i=8){let r=new nr;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:i}}static fromJSON(t){return new s(t.radius,t.length,t.capSegments,t.radialSegments)}},Aa=class s extends Se{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new P,h=new ft;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let f=0,d=3;f<=e;f++,d+=3){let m=n+f/e*i;l.x=t*Math.cos(m),l.y=t*Math.sin(m),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,c.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new se(o,3)),this.setAttribute("normal",new se(a,3)),this.setAttribute("uv",new se(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}};var ir=class extends nr{constructor(t){super(t),this.uuid=Hn(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new nr().fromJSON(i))}return this}},s_={triangulate:function(s,t,e=2){let n=t&&t.length,i=n?t[0]*e:s.length,r=bu(s,0,i,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l,h,f,d,m;if(n&&(r=l_(s,t,r,e)),s.length>80*e){a=l=s[0],c=h=s[1];for(let g=e;g<i;g+=e)f=s[g],d=s[g+1],f<a&&(a=f),d<c&&(c=d),f>l&&(l=f),d>h&&(h=d);m=Math.max(l-a,h-c),m=m!==0?32767/m:0}return sr(r,o,e,a,c,m,0),o}};function bu(s,t,e,n,i){let r,o;if(i===y_(s,t,e,n)>0)for(r=t;r<e;r+=n)o=Jh(r,s[r],s[r+1],o);else for(r=e-n;r>=t;r-=n)o=Jh(r,s[r],s[r+1],o);return o&&Oa(o,o.next)&&(ar(o),o=o.next),o}function Ci(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(Oa(e,e.next)||ue(e.prev,e,e.next)===0)){if(ar(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function sr(s,t,e,n,i,r,o){if(!s)return;!o&&r&&p_(s,n,i,r);let a=s,c,l;for(;s.prev!==s.next;){if(c=s.prev,l=s.next,r?a_(s,n,i,r):r_(s)){t.push(c.i/e|0),t.push(s.i/e|0),t.push(l.i/e|0),ar(s),s=l.next,a=l.next;continue}if(s=l,s===a){o?o===1?(s=o_(Ci(s),t,e),sr(s,t,e,n,i,r,2)):o===2&&c_(s,t,e,n,i,r):sr(Ci(s),t,e,n,i,r,1);break}}}function r_(s){let t=s.prev,e=s,n=s.next;if(ue(t,e,n)>=0)return!1;let i=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=i<r?i<o?i:o:r<o?r:o,f=a<c?a<l?a:l:c<l?c:l,d=i>r?i>o?i:o:r>o?r:o,m=a>c?a>l?a:l:c>l?c:l,g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=f&&g.y<=m&&ls(i,a,r,c,o,l,g.x,g.y)&&ue(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function a_(s,t,e,n){let i=s.prev,r=s,o=s.next;if(ue(i,r,o)>=0)return!1;let a=i.x,c=r.x,l=o.x,h=i.y,f=r.y,d=o.y,m=a<c?a<l?a:l:c<l?c:l,g=h<f?h<d?h:d:f<d?f:d,_=a>c?a>l?a:l:c>l?c:l,p=h>f?h>d?h:d:f>d?f:d,u=Rc(m,g,t,e,n),v=Rc(_,p,t,e,n),x=s.prevZ,S=s.nextZ;for(;x&&x.z>=u&&S&&S.z<=v;){if(x.x>=m&&x.x<=_&&x.y>=g&&x.y<=p&&x!==i&&x!==o&&ls(a,h,c,f,l,d,x.x,x.y)&&ue(x.prev,x,x.next)>=0||(x=x.prevZ,S.x>=m&&S.x<=_&&S.y>=g&&S.y<=p&&S!==i&&S!==o&&ls(a,h,c,f,l,d,S.x,S.y)&&ue(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;x&&x.z>=u;){if(x.x>=m&&x.x<=_&&x.y>=g&&x.y<=p&&x!==i&&x!==o&&ls(a,h,c,f,l,d,x.x,x.y)&&ue(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;S&&S.z<=v;){if(S.x>=m&&S.x<=_&&S.y>=g&&S.y<=p&&S!==i&&S!==o&&ls(a,h,c,f,l,d,S.x,S.y)&&ue(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function o_(s,t,e){let n=s;do{let i=n.prev,r=n.next.next;!Oa(i,r)&&Tu(i,n,n.next,r)&&rr(i,r)&&rr(r,i)&&(t.push(i.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),ar(n),ar(n.next),n=s=r),n=n.next}while(n!==s);return Ci(n)}function c_(s,t,e,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&__(o,a)){let c=wu(o,a);o=Ci(o,o.next),c=Ci(c,c.next),sr(o,t,e,n,i,r,0),sr(c,t,e,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function l_(s,t,e,n){let i=[],r,o,a,c,l;for(r=0,o=t.length;r<o;r++)a=t[r]*n,c=r<o-1?t[r+1]*n:s.length,l=bu(s,a,c,n,!1),l===l.next&&(l.steiner=!0),i.push(g_(l));for(i.sort(h_),r=0;r<i.length;r++)e=u_(i[r],e);return e}function h_(s,t){return s.x-t.x}function u_(s,t){let e=f_(s,t);if(!e)return t;let n=wu(e,s);return Ci(n,n.next),Ci(e,e.next)}function f_(s,t){let e=t,n=-1/0,i,r=s.x,o=s.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let d=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>n&&(n=d,i=e.x<e.next.x?e:e.next,d===r))return i}e=e.next}while(e!==t);if(!i)return null;let a=i,c=i.x,l=i.y,h=1/0,f;e=i;do r>=e.x&&e.x>=c&&r!==e.x&&ls(o<l?r:n,o,c,l,o<l?n:r,o,e.x,e.y)&&(f=Math.abs(o-e.y)/(r-e.x),rr(e,s)&&(f<h||f===h&&(e.x>i.x||e.x===i.x&&d_(i,e)))&&(i=e,h=f)),e=e.next;while(e!==a);return i}function d_(s,t){return ue(s.prev,s,t.prev)<0&&ue(t.next,s,s.next)<0}function p_(s,t,e,n){let i=s;do i.z===0&&(i.z=Rc(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,m_(i)}function m_(s){let t,e,n,i,r,o,a,c,l=1;do{for(e=s,s=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<l&&(a++,n=n.nextZ,!!n);t++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||e.z<=n.z)?(i=e,e=e.nextZ,a--):(i=n,n=n.nextZ,c--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;e=n}r.nextZ=null,l*=2}while(o>1);return s}function Rc(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function g_(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function ls(s,t,e,n,i,r,o,a){return(i-o)*(t-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(i-o)*(n-a)}function __(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!x_(s,t)&&(rr(s,t)&&rr(t,s)&&v_(s,t)&&(ue(s.prev,s,t.prev)||ue(s,t.prev,t))||Oa(s,t)&&ue(s.prev,s,s.next)>0&&ue(t.prev,t,t.next)>0)}function ue(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Oa(s,t){return s.x===t.x&&s.y===t.y}function Tu(s,t,e,n){let i=Kr(ue(s,t,e)),r=Kr(ue(s,t,n)),o=Kr(ue(e,n,s)),a=Kr(ue(e,n,t));return!!(i!==r&&o!==a||i===0&&Jr(s,e,t)||r===0&&Jr(s,n,t)||o===0&&Jr(e,s,n)||a===0&&Jr(e,t,n))}function Jr(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function Kr(s){return s>0?1:s<0?-1:0}function x_(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&Tu(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function rr(s,t){return ue(s.prev,s,s.next)<0?ue(s,t,s.next)>=0&&ue(s,s.prev,t)>=0:ue(s,t,s.prev)<0||ue(s,s.next,t)<0}function v_(s,t){let e=s,n=!1,i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function wu(s,t){let e=new Cc(s.i,s.x,s.y),n=new Cc(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Jh(s,t,e,n){let i=new Cc(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function ar(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Cc(s,t,e){this.i=s,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function y_(s,t,e,n){let i=0;for(let r=t,o=e-n;r<e;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}var $s=class s{static area(t){let e=t.length,n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let n=[],i=[],r=[];Kh(t),jh(n,t);let o=t.length;e.forEach(Kh);for(let c=0;c<e.length;c++)i.push(o),o+=e[c].length,jh(n,e[c]);let a=s_.triangulate(n,i);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Kh(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function jh(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var Ra=class s extends Se{constructor(t=new ir([new ft(.5,.5),new ft(-.5,.5),new ft(-.5,-.5),new ft(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],r=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new se(i,3)),this.setAttribute("uv",new se(r,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,m=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:m-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,u=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:M_,x,S=!1,C,R,A,q;u&&(x=u.getSpacedPoints(h),S=!0,d=!1,C=u.computeFrenetFrames(h,!1),R=new P,A=new P,q=new P),d||(p=0,m=0,g=0,_=0);let E=a.extractPoints(l),T=E.shape,k=E.holes;if(!$s.isClockWise(T)){T=T.reverse();for(let w=0,ct=k.length;w<ct;w++){let Z=k[w];$s.isClockWise(Z)&&(k[w]=Z.reverse())}}let ht=$s.triangulateShape(T,k),D=T;for(let w=0,ct=k.length;w<ct;w++){let Z=k[w];T=T.concat(Z)}function V(w,ct,Z){return ct||console.error("THREE.ExtrudeGeometry: vec does not exist"),w.clone().addScaledVector(ct,Z)}let $=T.length,G=ht.length;function H(w,ct,Z){let lt,K,F,at=w.x-ct.x,M=w.y-ct.y,y=Z.x-w.x,L=Z.y-w.y,W=at*at+M*M,nt=at*L-M*y;if(Math.abs(nt)>Number.EPSILON){let j=Math.sqrt(W),xt=Math.sqrt(y*y+L*L),_t=ct.x-M/j,bt=ct.y+at/j,Pt=Z.x-L/xt,Bt=Z.y+y/xt,ut=((Pt-_t)*L-(Bt-bt)*y)/(at*L-M*y);lt=_t+at*ut-w.x,K=bt+M*ut-w.y;let $t=lt*lt+K*K;if($t<=2)return new ft(lt,K);F=Math.sqrt($t/2)}else{let j=!1;at>Number.EPSILON?y>Number.EPSILON&&(j=!0):at<-Number.EPSILON?y<-Number.EPSILON&&(j=!0):Math.sign(M)===Math.sign(L)&&(j=!0),j?(lt=-M,K=at,F=Math.sqrt(W)):(lt=at,K=M,F=Math.sqrt(W/2))}return new ft(lt/F,K/F)}let J=[];for(let w=0,ct=D.length,Z=ct-1,lt=w+1;w<ct;w++,Z++,lt++)Z===ct&&(Z=0),lt===ct&&(lt=0),J[w]=H(D[w],D[Z],D[lt]);let Q=[],it,N=J.concat();for(let w=0,ct=k.length;w<ct;w++){let Z=k[w];it=[];for(let lt=0,K=Z.length,F=K-1,at=lt+1;lt<K;lt++,F++,at++)F===K&&(F=0),at===K&&(at=0),it[lt]=H(Z[lt],Z[F],Z[at]);Q.push(it),N=N.concat(it)}for(let w=0;w<p;w++){let ct=w/p,Z=m*Math.cos(ct*Math.PI/2),lt=g*Math.sin(ct*Math.PI/2)+_;for(let K=0,F=D.length;K<F;K++){let at=V(D[K],J[K],lt);et(at.x,at.y,-Z)}for(let K=0,F=k.length;K<F;K++){let at=k[K];it=Q[K];for(let M=0,y=at.length;M<y;M++){let L=V(at[M],it[M],lt);et(L.x,L.y,-Z)}}}let I=g+_;for(let w=0;w<$;w++){let ct=d?V(T[w],N[w],I):T[w];S?(A.copy(C.normals[0]).multiplyScalar(ct.x),R.copy(C.binormals[0]).multiplyScalar(ct.y),q.copy(x[0]).add(A).add(R),et(q.x,q.y,q.z)):et(ct.x,ct.y,0)}for(let w=1;w<=h;w++)for(let ct=0;ct<$;ct++){let Z=d?V(T[ct],N[ct],I):T[ct];S?(A.copy(C.normals[w]).multiplyScalar(Z.x),R.copy(C.binormals[w]).multiplyScalar(Z.y),q.copy(x[w]).add(A).add(R),et(q.x,q.y,q.z)):et(Z.x,Z.y,f/h*w)}for(let w=p-1;w>=0;w--){let ct=w/p,Z=m*Math.cos(ct*Math.PI/2),lt=g*Math.sin(ct*Math.PI/2)+_;for(let K=0,F=D.length;K<F;K++){let at=V(D[K],J[K],lt);et(at.x,at.y,f+Z)}for(let K=0,F=k.length;K<F;K++){let at=k[K];it=Q[K];for(let M=0,y=at.length;M<y;M++){let L=V(at[M],it[M],lt);S?et(L.x,L.y+x[h-1].y,x[h-1].x+Z):et(L.x,L.y,f+Z)}}}z(),O();function z(){let w=i.length/3;if(d){let ct=0,Z=$*ct;for(let lt=0;lt<G;lt++){let K=ht[lt];ot(K[2]+Z,K[1]+Z,K[0]+Z)}ct=h+p*2,Z=$*ct;for(let lt=0;lt<G;lt++){let K=ht[lt];ot(K[0]+Z,K[1]+Z,K[2]+Z)}}else{for(let ct=0;ct<G;ct++){let Z=ht[ct];ot(Z[2],Z[1],Z[0])}for(let ct=0;ct<G;ct++){let Z=ht[ct];ot(Z[0]+$*h,Z[1]+$*h,Z[2]+$*h)}}n.addGroup(w,i.length/3-w,0)}function O(){let w=i.length/3,ct=0;st(D,ct),ct+=D.length;for(let Z=0,lt=k.length;Z<lt;Z++){let K=k[Z];st(K,ct),ct+=K.length}n.addGroup(w,i.length/3-w,1)}function st(w,ct){let Z=w.length;for(;--Z>=0;){let lt=Z,K=Z-1;K<0&&(K=w.length-1);for(let F=0,at=h+p*2;F<at;F++){let M=$*F,y=$*(F+1),L=ct+lt+M,W=ct+K+M,nt=ct+K+y,j=ct+lt+y;pt(L,W,nt,j)}}}function et(w,ct,Z){c.push(w),c.push(ct),c.push(Z)}function ot(w,ct,Z){dt(w),dt(ct),dt(Z);let lt=i.length/3,K=v.generateTopUV(n,i,lt-3,lt-2,lt-1);Et(K[0]),Et(K[1]),Et(K[2])}function pt(w,ct,Z,lt){dt(w),dt(ct),dt(lt),dt(ct),dt(Z),dt(lt);let K=i.length/3,F=v.generateSideWallUV(n,i,K-6,K-3,K-2,K-1);Et(F[0]),Et(F[1]),Et(F[3]),Et(F[1]),Et(F[2]),Et(F[3])}function dt(w){i.push(c[w*3+0]),i.push(c[w*3+1]),i.push(c[w*3+2])}function Et(w){r.push(w.x),r.push(w.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return S_(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Tc[i.type]().fromJSON(i)),new s(n,t.options)}},M_={generateTopUV:function(s,t,e,n,i){let r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[i*3],h=t[i*3+1];return[new ft(r,o),new ft(a,c),new ft(l,h)]},generateSideWallUV:function(s,t,e,n,i,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],f=t[n*3+2],d=t[i*3],m=t[i*3+1],g=t[i*3+2],_=t[r*3],p=t[r*3+1],u=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new ft(o,1-c),new ft(l,1-f),new ft(d,1-g),new ft(_,1-u)]:[new ft(a,1-c),new ft(h,1-f),new ft(m,1-g),new ft(p,1-u)]}};function S_(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Es=class s extends Se{constructor(t=.5,e=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);let a=[],c=[],l=[],h=[],f=t,d=(e-t)/i,m=new P,g=new ft;for(let _=0;_<=i;_++){for(let p=0;p<=n;p++){let u=r+p/n*o;m.x=f*Math.cos(u),m.y=f*Math.sin(u),c.push(m.x,m.y,m.z),l.push(0,0,1),g.x=(m.x/e+1)/2,g.y=(m.y/e+1)/2,h.push(g.x,g.y)}f+=d}for(let _=0;_<i;_++){let p=_*(n+1);for(let u=0;u<n;u++){let v=u+p,x=v,S=v+n+1,C=v+n+2,R=v+1;a.push(x,S,R),a.push(S,C,R)}}this.setIndex(a),this.setAttribute("position",new se(c,3)),this.setAttribute("normal",new se(l,3)),this.setAttribute("uv",new se(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var An=class s extends Se{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],f=new P,d=new P,m=[],g=[],_=[],p=[];for(let u=0;u<=n;u++){let v=[],x=u/n,S=0;u===0&&o===0?S=.5/e:u===n&&c===Math.PI&&(S=-.5/e);for(let C=0;C<=e;C++){let R=C/e;f.x=-t*Math.cos(i+R*r)*Math.sin(o+x*a),f.y=t*Math.cos(o+x*a),f.z=t*Math.sin(i+R*r)*Math.sin(o+x*a),g.push(f.x,f.y,f.z),d.copy(f).normalize(),_.push(d.x,d.y,d.z),p.push(R+S,1-x),v.push(l++)}h.push(v)}for(let u=0;u<n;u++)for(let v=0;v<e;v++){let x=h[u][v+1],S=h[u][v],C=h[u+1][v],R=h[u+1][v+1];(u!==0||o>0)&&m.push(x,S,R),(u!==n-1||c<Math.PI)&&m.push(S,C,R)}this.setIndex(m),this.setAttribute("position",new se(g,3)),this.setAttribute("normal",new se(_,3)),this.setAttribute("uv",new se(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ca=class s extends Se{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let o=[],a=[],c=[],l=[],h=new P,f=new P,d=new P;for(let m=0;m<=n;m++)for(let g=0;g<=i;g++){let _=g/i*r,p=m/n*Math.PI*2;f.x=(t+e*Math.cos(p))*Math.cos(_),f.y=(t+e*Math.cos(p))*Math.sin(_),f.z=e*Math.sin(p),a.push(f.x,f.y,f.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),d.subVectors(f,h).normalize(),c.push(d.x,d.y,d.z),l.push(g/i),l.push(m/n)}for(let m=1;m<=n;m++)for(let g=1;g<=i;g++){let _=(i+1)*m+g-1,p=(i+1)*(m-1)+g-1,u=(i+1)*(m-1)+g,v=(i+1)*m+g;o.push(_,p,v),o.push(p,u,v)}this.setIndex(o),this.setAttribute("position",new se(a,3)),this.setAttribute("normal",new se(c,3)),this.setAttribute("uv",new se(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var xn=class extends Wn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Rt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fu,this.normalScale=new ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Pa=class extends xn{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ft(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ue(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Rt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Rt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Rt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};function jr(s,t,e){return!s||!e&&s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function E_(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}var bs=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let o=0;o!==i;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Pc=class extends bs{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:th,endingEnd:th}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,o=t+1,a=i[r],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case eh:r=t,a=2*e-n;break;case nh:r=i.length-2,a=e+i[r]-i[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case eh:o=t,c=2*n-e;break;case nh:o=1,c=n+i[1]-i[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,m=this._weightNext,g=(n-e)/(i-e),_=g*g,p=_*g,u=-d*p+2*d*_-d*g,v=(1+d)*p+(-1.5-2*d)*_+(-.5+d)*g+1,x=(-1-m)*p+(1.5+m)*_+.5*g,S=m*p-m*_;for(let C=0;C!==a;++C)r[C]=u*o[h+C]+v*o[l+C]+x*o[c+C]+S*o[f+C];return r}},Lc=class extends bs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(i-e),f=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*f+o[c+d]*h;return r}},Ic=class extends bs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},vn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=jr(e,this.TimeBufferType),this.values=jr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:jr(t.times,Array),values:jr(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ic(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Lc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Pc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case ea:e=this.InterpolantFactoryMethodDiscrete;break;case na:e=this.InterpolantFactoryMethodLinear;break;case xo:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ea;case this.InterpolantFactoryMethodLinear:return na;case this.InterpolantFactoryMethodSmooth:return xo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(i!==void 0&&E_(i))for(let a=0,c=i.length;a!==c;++a){let l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===xo,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(i)c=!0;else{let f=a*n,d=f-n,m=f+n;for(let g=0;g!==n;++g){let _=e[f+g];if(_!==e[d+g]||_!==e[m+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let f=a*n,d=o*n;for(let m=0;m!==n;++m)e[d+m]=e[f+m]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};vn.prototype.TimeBufferType=Float32Array;vn.prototype.ValueBufferType=Float32Array;vn.prototype.DefaultInterpolation=na;var Pi=class extends vn{};Pi.prototype.ValueTypeName="bool";Pi.prototype.ValueBufferType=Array;Pi.prototype.DefaultInterpolation=ea;Pi.prototype.InterpolantFactoryMethodLinear=void 0;Pi.prototype.InterpolantFactoryMethodSmooth=void 0;var Dc=class extends vn{};Dc.prototype.ValueTypeName="color";var Uc=class extends vn{};Uc.prototype.ValueTypeName="number";var Nc=class extends bs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(i-e),l=t*a;for(let h=l+a;l!==h;l+=4)nn.slerpFlat(r,0,o,l-a,o,l,c);return r}},or=class extends vn{InterpolantFactoryMethodLinear(t){return new Nc(this.times,this.values,this.getValueSize(),t)}};or.prototype.ValueTypeName="quaternion";or.prototype.DefaultInterpolation=na;or.prototype.InterpolantFactoryMethodSmooth=void 0;var Li=class extends vn{};Li.prototype.ValueTypeName="string";Li.prototype.ValueBufferType=Array;Li.prototype.DefaultInterpolation=ea;Li.prototype.InterpolantFactoryMethodLinear=void 0;Li.prototype.InterpolantFactoryMethodSmooth=void 0;var zc=class extends vn{};zc.prototype.ValueTypeName="vector";var Fc=class{constructor(t,e,n){let i=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=l.length;f<d;f+=2){let m=l[f],g=l[f+1];if(m.global&&(m.lastIndex=0),m.test(h))return g}return null}}},b_=new Fc,Oc=class{constructor(t){this.manager=t!==void 0?t:b_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Oc.DEFAULT_MATERIAL_NAME="__DEFAULT";var La=class extends Fe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Rt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}},Ia=class extends La{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Fe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Rt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Yo=new Yt,Qh=new P,tu=new P,Bc=class{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ft(512,512),this.map=null,this.mapPass=null,this.matrix=new Yt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ai,this._frameExtents=new ft(1,1),this._viewportCount=1,this._viewports=[new me(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Qh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Qh),tu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(tu),e.updateMatrixWorld(),Yo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Yo),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Yo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var kc=class extends Bc{constructor(){super(new ys(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Da=class extends La{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Fe.DEFAULT_UP),this.updateMatrix(),this.target=new Fe,this.shadow=new kc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Yc="\\[\\]\\.:\\/",T_=new RegExp("["+Yc+"]","g"),Zc="[^"+Yc+"]",w_="[^"+Yc.replace("\\.","")+"]",A_=/((?:WC+[\/:])*)/.source.replace("WC",Zc),R_=/(WCOD+)?/.source.replace("WCOD",w_),C_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Zc),P_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Zc),L_=new RegExp("^"+A_+R_+C_+P_+"$"),I_=["material","materials","bones","map"],Hc=class{constructor(t,e,n){let i=n||oe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},oe=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(T_,"")}static parseTrackName(t){let e=L_.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);I_.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[i];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};oe.Composite=Hc;oe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};oe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};oe.prototype.GetterByBindingType=[oe.prototype._getValue_direct,oe.prototype._getValue_array,oe.prototype._getValue_arrayElement,oe.prototype._getValue_toArray];oe.prototype.SetterByBindingTypeAndVersioning=[[oe.prototype._setValue_direct,oe.prototype._setValue_direct_setNeedsUpdate,oe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[oe.prototype._setValue_array,oe.prototype._setValue_array_setNeedsUpdate,oe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[oe.prototype._setValue_arrayElement,oe.prototype._setValue_arrayElement_setNeedsUpdate,oe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[oe.prototype._setValue_fromArray,oe.prototype._setValue_fromArray_setNeedsUpdate,oe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var yx=new Float32Array(1);typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");function Au(){let s={},t=new Map,e=(_,...p)=>(s[_]||[]).forEach(u=>{try{u(...p)}catch(v){console.error(v)}}),n={get(_){try{return sessionStorage.getItem(_)}catch(p){return null}},set(_,p){try{sessionStorage.setItem(_,p)}catch(u){}}},i=null,r=400,o=null,a=0,c=_=>{i&&i.readyState===1&&i.send(JSON.stringify(_))},l={room:null,players:t,on(_,p){return(s[_]=s[_]||[]).push(p),l},send(_,p){let u=t.get(_);if(p&&p.k==="state"&&u&&(u.state=p),u&&u.rel&&u.rel.readyState==="open"&&(p.k==="hud"||p.k==="fx"))try{u.rel.send(JSON.stringify(p));return}catch(v){}c({t:"m",pid:_,d:p})},broadcast(_){_&&_.k==="state"&&(o=_,t.forEach(p=>{p.state=null})),_.k==="hud"||_.k==="fx"?t.forEach((p,u)=>l.send(u,_)):c({t:"m",pid:null,d:_})},kick(_){c({t:"kick",pid:_})}};function h(_){let p=_.pc;if(_.pc=_.rel=null,p)try{p.close()}catch(u){}}function f(_,p){let u=t.get(_);if(!(!u||!p||typeof p!="object")){if(p.k==="rtc")return void d(_,u,p);if(p.k==="in"){if(!(p.n>u.n))return;u.n=p.n;let v=p.i|0;u.raw!==null&&v>u.raw&&(u.acc+=v-u.raw),u.raw=v;let x=p.x|0;u.rawX!==null&&x>u.rawX&&(u.accX+=x-u.rawX),u.rawX=x;let S=+p.s;p={k:"in",s:S===S?Math.max(-1,Math.min(1,S)):0,d:p.d?1:0,b:p.b?1:0,i:u.acc,x:u.accX,a:p.a===void 0||p.a?1:0,n:p.n}}e("msg",_,p)}}async function d(_,p,u){if(typeof RTCPeerConnection!="undefined")try{if(u.offer){h(p),p.ice=[];let v=p.pc=new RTCPeerConnection({iceServers:[{urls:"stun:stun.l.google.com:19302"}]});if(v.onicecandidate=S=>{S.candidate&&p.pc===v&&c({t:"m",pid:_,d:{k:"rtc",id:u.id,ice:S.candidate.toJSON()}})},v.ondatachannel=S=>{let C=S.channel;C.onmessage=R=>{if(p.pc===v){let A;try{A=JSON.parse(R.data)}catch(q){return}f(_,A)}},C.label==="rel"&&(p.rel=C,C.onclose=()=>{p.rel===C&&(p.rel=null)})},await v.setRemoteDescription({type:"offer",sdp:u.offer}),await v.setLocalDescription(await v.createAnswer()),p.pc!==v)return;c({t:"m",pid:_,d:{k:"rtc",id:u.id,answer:v.localDescription.sdp}});let x=p.ice;p.ice=null;for(let S of x)await v.addIceCandidate(S).catch(()=>{})}else u.ice&&p.pc&&(p.ice?p.ice.push(u.ice):await p.pc.addIceCandidate(u.ice).catch(()=>{}))}catch(v){h(p)}}function m(){i=new WebSocket((location.protocol==="https:"?"wss://":"ws://")+location.host+"/gigante/ws");let _=i;i.onopen=()=>{a=Date.now(),c({t:"host",code:n.get("gi_code")||void 0,secret:n.get("gi_secret")||void 0})},i.onmessage=p=>{if(_!==i)return;a=Date.now();let u;try{u=JSON.parse(p.data)}catch(v){return}if(u.t==="m")f(u.pid,u.d);else if(u.t==="room")r=400,n.set("gi_code",u.code),n.set("gi_secret",u.secret),l.room&&l.room.code!==u.code&&[...t.keys()].forEach(g),l.room={code:u.code,urls:u.urls,qr:u.qr,qrs:u.qrs},e("status",{online:!0}),e("room",l.room),setTimeout(()=>t.forEach((v,x)=>{v.on||g(x)}),3e4);else if(u.t==="pjoin"){let v=t.get(u.pid),x=!!v;v||t.set(u.pid,v={pc:null,rel:null,ice:null,n:-1,raw:null,acc:0,rawX:null,accX:0,state:null}),v.n=-1,v.raw=null,v.name=u.name,v.on=u.on!==!1,e("join",{pid:u.pid,name:u.name,re:x}),e("conn",{pid:u.pid,on:v.on});let S=v.state||x&&o;S&&c({t:"m",pid:u.pid,d:S})}else if(u.t==="pleave")g(u.pid);else if(u.t==="pconn"){let v=t.get(u.pid);v&&(v.on=u.on,u.on||h(v),e("conn",{pid:u.pid,on:u.on}))}},i.onclose=p=>{_===i&&(t.forEach(u=>{u.on=!1}),e("status",{online:!1}),p.code!==4e3&&(setTimeout(m,r),r=Math.min(5e3,r*1.7)))}}function g(_){let p=t.get(_);p&&(h(p),t.delete(_),e("leave",{pid:_}))}return setInterval(()=>{i&&i.readyState===1&&(Date.now()-a>15e3?i.close():c({t:"ping"}))},4e3),setTimeout(m,0),l}var Ru=s=>new Rt(s);var Pu=new js(new Uint8Array([0,0,0,255]),1,1);Pu.needsUpdate=!0;var D_={tex:{value:Pu},m:{value:new Yt},on:{value:0}},Sx=new Ne,Ex=new mn,bx=new me,Tx=new me,wx=new P,Ax=new P,Rx=new P(0,1,0),Cx=new Ai,Px=new Yt;var Cu=!1;function Jc(){if(Cu)return;Cu=!0;let s="shadowmap_pars_fragment";Ft[s]=Ft[s].replace("#if defined( SHADOWMAP_TYPE_PCF )",`#if defined( SHADOWMAP_TYPE_PCF_SOFT )
    vec2 tx=vec2(1.)/shadowMapSize; float gi=6.2831*fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))), bl=0., nb=0.;
    for(int i=0;i<6;i++){ float fi=float(i)+.5, a=fi*2.39996+gi; float z=unpackRGBAToDepth(texture2D(shadowMap,shadowCoord.xy+vec2(cos(a),sin(a))*sqrt(fi/6.)*7.*tx)); if(z<shadowCoord.z-.0009){ bl+=z; nb+=1.; } }
    if(nb>.5){ float R=clamp((shadowCoord.z-bl/nb)*150.,1.1,8.), cz=shadowCoord.z-R*.00016; shadow=0.; for(int i=0;i<12;i++){ float fi=float(i)+.5, a=fi*2.39996+gi; shadow+=texture2DCompare(shadowMap,shadowCoord.xy+vec2(cos(a),sin(a))*sqrt(fi/12.)*R*tx,cz); } shadow/=12.; }
    #elif defined( SHADOWMAP_TYPE_PCF )`)}var U_="uniform vec4 rc; varying vec2 v,g; void main(){ v=uv; g=rc.xy+uv*rc.zw; gl_Position=vec4(position.xy,0.,1.); }",$c="uniform vec2 nf; float vz(float d){ return nf.x*nf.y/(nf.y-d*(nf.y-nf.x)); }",Ba=class{constructor(t){this.r=t,this.nivel=2,this.scene=new qn,this.cam=new ys(-1,1,1,-1,0,1),this.quad=new Qt(new wn(2,2)),this.quad.frustumCulled=!1,this.scene.add(this.quad);let e={type:si,depthBuffer:!1},n=(f=e)=>new _n(4,4,f);this.main=n({type:si,samples:4});let i=this.main.depthTexture=new Ms(4,4,bn);i.minFilter=i.magFilter=Re,this.a=n(),this.b=n(),this.ao=n({depthBuffer:!1}),this.ao2=n({depthBuffer:!1}),this.rz=n(),this.branco=new js(new Uint8Array([255,255,255,255]),1,1),this.branco.needsUpdate=!0;let r=this.rc={value:new me(0,0,1,1)},o={value:new ft(.3,1700)},a={value:i},c=()=>({value:null}),l=()=>({value:new ft}),h=(f,d)=>{let m=new hn({vertexShader:U_,fragmentShader:`varying vec2 v,g; uniform vec4 rc;
`+f,uniforms:{rc:r,...d},depthTest:!1,depthWrite:!1});return m.toneMapped=!1,m};this.bright=h("uniform sampler2D t; void main(){ vec3 c=min(texture2D(t,g).rgb,vec3(6.)); float l=max(c.r,max(c.g,c.b)); gl_FragColor=vec4(c*smoothstep(.95,1.7,l),1.); }",{t:c()}),this.blur=h("uniform sampler2D t; uniform vec2 d; void main(){ vec3 c=texture2D(t,g).rgb*.227; c+=(texture2D(t,g+d*1.385).rgb+texture2D(t,g-d*1.385).rgb)*.316; c+=(texture2D(t,g+d*3.231).rgb+texture2D(t,g-d*3.231).rgb)*.07; gl_FragColor=vec4(c,1.); }",{t:c(),d:l()}),this.oc=h(`uniform sampler2D dp; uniform vec2 tn,px; ${$c}
      vec2 cen(vec2 u){ return ((floor((rc.xy+u*rc.zw)/px+.01)+.5)*px-rc.xy)/rc.zw; } /* centro do pixel: sem isso o arredondamento desenha listras */
      vec3 P(vec2 u){ u=cen(u); float z=vz(texture2D(dp,rc.xy+u*rc.zw).r); return vec3((u*2.-1.)*tn*z,-z); }
      void main(){ vec2 v0=cen(v); vec3 p=P(v0); if(-p.z>90.){ gl_FragColor=vec4(1.); return; } vec2 e=px/rc.zw; vec3 r=P(v0+vec2(e.x,0.))-p, l=p-P(v0-vec2(e.x,0.)), u=P(v0+vec2(0.,e.y))-p, b=p-P(v0-vec2(0.,e.y)); vec3 n=normalize(cross(abs(r.z)<abs(l.z)?r:l,abs(u.z)<abs(b.z)?u:b));
      float gi=6.2831*fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))), s=0.; vec2 R=min(.8/(-p.z*tn)*.5,vec2(.12)); for(int i=0;i<10;i++){ float f=(float(i)+.5)/10., a=f*19.+gi; vec3 q=P(clamp(v+vec2(cos(a),sin(a))*R*f,.001,.999))-p; float d2=dot(q,q); s+=max(dot(q,n)-.02+p.z*.0012-.16*sqrt(d2),0.)/(d2+.02)*step(d2,1.6); }
      gl_FragColor=vec4(vec3(mix(clamp(1.-s*.18,0.,1.),1.,smoothstep(45.,90.,-p.z))),1.); }`,{dp:a,tn:l(),px:l(),nf:o}),this.ocb=h(`uniform sampler2D t,dp; uniform vec2 px; ${$c} void main(){ float z=vz(texture2D(dp,g).r), s=0., w=0.; for(int y=-1;y<=2;y++) for(int x=-1;x<=2;x++){ vec2 q=g+(vec2(float(x),float(y))-.5)*px; float k=exp(-abs(vz(texture2D(dp,q).r)-z)*(14./(1.+z*.35))); s+=texture2D(t,q).r*k; w+=k; } gl_FragColor=vec4(vec3(w>.001?s/w:texture2D(t,g).r),1.); }`,{t:c(),dp:a,px:l(),nf:o}),this.raio=h("uniform sampler2D dp; uniform vec2 sol; uniform float asp; void main(){ vec2 d=(sol-v); float L=length(d*vec2(asp,1.)); d*=min(1.,.75/max(L,.001))/20.; float j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))), s=0.; for(int i=0;i<20;i++){ vec2 q=v+d*(float(i)+j); if(q.x>0.&&q.x<1.&&q.y>0.&&q.y<1.) s+=step(.99999,texture2D(dp,rc.xy+q*rc.zw).r)*(1.-float(i)*.03); else s+=.35; } s/=14.; gl_FragColor=vec4(vec3(s*s*exp(-L*1.5)),1.); }",{dp:a,sol:l(),asp:{value:1}}),this.comp=h(`uniform sampler2D t,b,dp,ao,rz; uniform mat4 pv; uniform vec3 olho,ex,ey,ez,sd,sc,som,luz; uniform float mb,cr,vol,esp,con,sat,uT; ${$c}
      void main(){ float d=texture2D(dp,g).r, z=vz(d); vec4 c0=texture2D(t,g); vec3 c=c0.rgb; vec2 n=v*2.-1.; vec3 dir=ez+ex*n.x+ey*n.y;
      if(mb>0.&&c0.a>.02){ vec4 q=pv*vec4(olho+dir*z,1.); vec2 vel=(v-(q.xy/q.w*.5+.5))*mb*c0.a; float l=length(vel); vel*=min(1.,.028/max(l,1e-5)); if(l>.0007){ float w=1., j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5; for(int i=0;i<7;i++){ vec2 u=clamp(v+vel*((float(i)+j)/6.-.5),.001,.999); vec4 s=texture2D(t,rc.xy+u*rc.zw); c+=s.rgb*s.a; w+=s.a; } c/=w; } }
      float r2=dot(n,n); vec2 ca=n*r2*cr*rc.zw; c.r+=texture2D(t,g-ca).r-c0.r; c.b+=texture2D(t,g+ca).b-c0.b; c=max(c,0.);
      float lu=dot(c,vec3(.2126,.7152,.0722)); c*=mix(1.,texture2D(ao,g).r,.85*(1.-smoothstep(.8,2.2,lu)));
      vec3 dn=normalize(dir); float fa=max(dot(dn,sd),0.); float ar=d>.99999?0.:1.-exp(-z*.0045); c=mix(c,sc,ar*pow(fa,5.)*esp); /* sol espalhado no ar */
      c+=sc*texture2D(rz,g).r*vol; c+=texture2D(b,g).rgb*.42;
      lu=dot(c,vec3(.2126,.7152,.0722)); c=max(mix(vec3(lu),c,sat),0.); c=.2*pow(c/.2,vec3(con)); c*=mix(som,luz,smoothstep(.02,.75,lu)); c*=1.-.2*pow(length(v-.5)*1.35,3.);
      gl_FragColor=vec4(c,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      gl_FragColor.rgb+=(fract(52.9829189*fract(dot(gl_FragCoord.xy+uT,vec2(.06711056,.00583715))))-.5)*.012; }`,{t:c(),b:c(),dp:a,ao:c(),rz:c(),nf:o,pv:{value:new Yt},olho:{value:new P},ex:{value:new P},ey:{value:new P},ez:{value:new P},sd:{value:new P(0,1,0)},sc:{value:Ru("#fff")},som:{value:new P(1,1,1)},luz:{value:new P(1,1,1)},mb:{value:0},cr:{value:0},vol:{value:0},esp:{value:0},con:{value:1},sat:{value:1.2},uT:{value:0}}),this.comp.toneMapped=!0}size(t,e){this.main.setSize(t,e),this.W=t,this.H=e,this.w=Math.max(2,t>>2),this.h=Math.max(2,e>>2);for(let n of[this.a,this.b,this.rz])n.setSize(this.w,this.h);this.w2=Math.max(2,t>>1),this.h2=Math.max(2,e>>1),this.ao.setSize(this.w2,this.h2),this.ao2.setSize(this.w2,this.h2)}_pass(t,e,n){let i=this.r;if(this.quad.material=t,i.setScissorTest(!1),n){let r=e?e.width:this.W,o=e?e.height:this.H,a=Math.round(n[0]*r),c=Math.round(n[1]*o),l=Math.round((n[0]+n[2])*r),h=Math.round((n[1]+n[3])*o);e&&e.viewport.set(a,c,l-a,h-c),i.setRenderTarget(e),e||i.setViewport(a,c,l-a,h-c),this.rc.value.set(...n)}else e&&e.viewport.set(0,0,e.width,e.height),i.setRenderTarget(e),e||i.setViewport(0,0,this.W,this.H),this.rc.value.set(0,0,1,1);i.render(this.scene,this.cam)}_borra(t,e){let n=this.blur.uniforms;for(let i of e)n.t.value=t.texture,n.d.value.set(i/this.w,0),this._pass(this.blur,this.b),n.t.value=this.b.texture,n.d.value.set(0,i/this.h),this._pass(this.blur,t)}finish(t,e,n=1/60,i=0){let r=this.nivel>1,o=e.cor||{},a=e.sol||{cor:Ru("#fff"),vol:0,esp:0},c=e.sunDir.clone().normalize(),l=this.main.texture,h=this.comp.uniforms;this.bright.uniforms.t.value=l,this._pass(this.bright,this.a),this._borra(this.a,[1,2.2]);let f=t.map(g=>{let[_,p,u,v]=g.px;return{k:g,R:[_/this.W,p/this.H,u/this.W,v/this.H],tx:Math.tan(g.cam.fov*Math.PI/360)*g.cam.aspect,ty:Math.tan(g.cam.fov*Math.PI/360)}});if(r){let g=this.oc.uniforms;for(let _ of f)g.tn.value.set(_.tx,_.ty),g.px.value.set(1/this.W,1/this.H),this._pass(this.oc,this.ao,_.R);this.ocb.uniforms.t.value=this.ao.texture,this.ocb.uniforms.px.value.set(1/this.w2,1/this.h2),this._pass(this.ocb,this.ao2)}let d=!1,m=this._p||(this._p=new P);if(a.vol>0)for(let g of f)m.copy(c).multiplyScalar(500).add(g.k.cam.position),g.fr=Math.max(0,g.k.cam.getWorldDirection(new P).dot(c)),g.fr>.12&&(m.project(g.k.cam),this.raio.uniforms.sol.value.set(m.x*.5+.5,m.y*.5+.5),this.raio.uniforms.asp.value=g.k.cam.aspect,this._pass(this.raio,this.rz,g.R),d=!0);d&&this._borra(this.rz,[.8]),h.t.value=l,h.b.value=this.a.texture,h.ao.value=r?this.ao2.texture:this.branco,h.rz.value=this.rz.texture,h.sd.value.copy(c),h.sc.value.copy(a.cor),h.esp.value=a.esp,h.con.value=o.con||1,h.sat.value=o.sat||1.2,h.som.value.set(...o.som||[1,1,1]),h.luz.value.set(...o.luz||[1,1,1]),h.uT.value=i*60%64|0;for(let g of f){let _=g.k.cam,p=_.matrixWorld.elements,u=new Yt().multiplyMatrices(_.projectionMatrix,_.matrixWorldInverse);h.olho.value.set(p[12],p[13],p[14]),h.ex.value.set(p[0],p[1],p[2]).multiplyScalar(g.tx),h.ey.value.set(p[4],p[5],p[6]).multiplyScalar(g.ty),h.ez.value.set(-p[8],-p[9],-p[10]);let v=g.k.pv,x=!v||g.k.pp.distanceTo(_.position)>4||g.k.pd.dot(h.ez.value)<.97;h.mb.value=r&&!x&&!g.k.show?Math.min(1,.3/60/Math.max(n,.004)):0,v&&h.pv.value.copy(v),g.k.pv=u,(g.k.pp||(g.k.pp=new P)).copy(_.position),(g.k.pd||(g.k.pd=new P)).copy(h.ez.value),h.cr.value=7e-4+(g.k.ln||0)*.006,h.vol.value=d&&g.fr>.12?a.vol*Math.min(1,(g.fr-.12)*3):0,this._pass(this.comp,null,f.length>1?g.R:void 0)}}};var Kc={value:1},Ii={};var Lu=s=>!!(Ii[s]||Ii[s+"-leve"]);async function jc(s){if(Ii[s])return;let t=await(await fetch("/ladeira/modelos/"+s+".bin")).arrayBuffer(),e=new DataView(t).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,e))),i={},r=4+e;for(let[o,a,c]of n){let l=new Int16Array(t.slice(r,r+=a*8)),h=new Int8Array(t.slice(r,r+=a*4)),f=new Uint8Array(t.slice(r,r+=a*4)),d=new Uint8Array(t.slice(r,r+=a*4)),m=new Uint32Array(t.slice(r,r+=c*12)),g=new Float32Array(a*3);for(let p=0;p<a;p++)for(let u=0;u<3;u++)g[p*3+u]=l[p*4+u]/8e3;let _=p=>{let u=new Se;return u.setAttribute("position",new ce(g,3)),u.setAttribute("normal",new ce(h,4,!0)),u.setAttribute("cor",new ce(f,4,!0)),u.setAttribute("fin",new ce(d,4,!0)),u.setIndex(new ce(p,1)),u.computeBoundingSphere(),u.userData.keep=!0,u};if(o==="rf"||o==="rt")for(let p of[1,-1]){let u=[];for(let v=0;v<m.length;v+=3)g[m[v]*3]*p>0&&u.push(m[v],m[v+1],m[v+2]);i[o+(p>0?"L":"R")]=_(new Uint32Array(u))}else i[o]=_(m)}Ii[s]=i}function Qc(s){let t=new Pa({roughness:.5,metalness:0,clearcoat:1,clearcoatRoughness:.1,envMapIntensity:1,side:Tn}),e=t.userData.u={uT:{value:0},uV:{value:0},uInv:{value:0},uDark:{value:0},uFlash:{value:0},uCor:{value:new Rt(0,0,0)},uTom:{value:0},uAlfa:Kc};return t.onBeforeCompile=n=>{Object.assign(n.uniforms,e),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 cor,fin; varying vec4 vC,vF; varying vec3 vO; uniform float uT,uV;`).replace("#include <begin_vertex>",`#include <begin_vertex>
      vC=cor; vF=fin; vO=position;`+(s?"float k=max(0.,-position.z); transformed.y+=(sin(uT*11.-k*9.+position.x*3.)*.075+sin(uT*17.-k*14.)*.025)*k*(.35+uV) - (1.-uV)*k*.1; transformed.x+=sin(uT*7.-k*6.)*.07*k;":"")),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vC,vF; varying vec3 vO; uniform float uT,uInv,uDark,uFlash,uTom,uAlfa; uniform vec3 uCor;`).replace("#include <color_fragment>","vec3 cB=pow(vC.rgb,vec3(2.2)); float vd=smoothstep(.02,.1,cB.g-max(cB.r,cB.b))*uTom; diffuseColor.rgb=mix(cB,uCor*min(1.6,cB.g*4.2),vd); float ao=vC.a;").replace("#include <roughnessmap_fragment>","float roughnessFactor=vF.x;").replace("#include <metalnessmap_fragment>","float metalnessFactor=vF.y;").replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
material.clearcoat*=(1.-step(.35,vF.x))*(1.-vF.y);`).replace("#include <aomap_fragment>",`reflectedLight.indirectDiffuse*=ao; reflectedLight.indirectSpecular*=ao*ao; clearcoatSpecularIndirect*=ao; reflectedLight.directDiffuse*=mix(.55,1.,ao);
        if(vF.x>.985) totalEmissiveRadiance+=diffuseColor.rgb*.9;
        float fr=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.); reflectedLight.indirectDiffuse+=vF.w*ao*diffuseColor.rgb*vec3(.34,.12,.07)*(.35+fr)+vF.z*fr*.22*diffuseColor.rgb*ao;`).replace("#include <opaque_fragment>",`if(uInv>.01){ vec3 rb=.5+.5*cos(uT*7.+vViewPosition.y*3.+vec3(0.,2.1,4.2)); outgoingLight=mix(outgoingLight,outgoingLight*.55+rb*(.35+fr),uInv); } outgoingLight*=1.-uDark*.72; outgoingLight+=uFlash;
        #include <opaque_fragment>
        gl_FragColor.a=uAlfa; /* 0 com acabamento: kart fica fora do desfoque. Sem acabamento tem de ser 1, sen\xE3o o kart sai transparente na tela */`)},t.customProgramCacheKey=()=>"hd"+(s?1:0),t}var ka=class{constructor(t,e){this.k=t,this.c=e,this.x=this.v=0}passo(t,e){return this.v+=((t-this.x)*this.k-this.v*this.c)*e,this.x+=this.v*e,this.x}};var Ha=new Se;Ha.userData.keep=!0;Ha.setAttribute("position",new ce(new Float32Array(9),3));var ws=[{id:"turbo",name:"Turbo",desc:"O piloto destemido",color:"#e61b2b",stats:{vel:4,ace:4,cur:3,peso:2}},{id:"volt",name:"Volt",desc:"\xC1gil, ativa e sempre competitiva",color:"#ffb423",stats:{vel:3,ace:5,cur:3,peso:2}},{id:"byte",name:"Byte",desc:"O rob\xF4 curioso e improvisador",color:"#2985ea",stats:{vel:3,ace:3,cur:5,peso:2}},{id:"vigor",name:"Vigor",desc:"For\xE7a e determina\xE7\xE3o na pista",color:"#e8203c",stats:{vel:5,ace:2,cur:2,peso:4}},{id:"aurora",name:"Aurora",desc:"Classe, estrat\xE9gia e lideran\xE7a",color:"#a144e5",stats:{vel:3,ace:4,cur:4,peso:2}},{id:"crox",name:"Crox",desc:"Irreverente, forte e imprevis\xEDvel",color:"#4ec65c",stats:{vel:5,ace:1,cur:2,peso:5}},{id:"pipo",name:"Pipo",desc:"Pequeno, r\xE1pido e cheio de energia",color:"#fe4da8",stats:{vel:2,ace:5,cur:5,peso:1}},{id:"orbit",name:"Orbit",desc:"Explorador direto do espa\xE7o",color:"#7a57f7",stats:{vel:4,ace:2,cur:4,peso:3}},{id:"blob",name:"Blob",desc:"Puro carisma e muita bagun\xE7a",color:"#17c4d1",stats:{vel:4,ace:1,cur:3,peso:5}},{id:"solei",name:"Solei",desc:"A energia do ver\xE3o nas pistas",color:"#fd8e1f",stats:{vel:3,ace:4,cur:4,peso:2}},{id:"calavo",name:"Calavo",desc:"Estilo, ritmo e manobras arriscadas",color:"#9a48dc",stats:{vel:4,ace:3,cur:4,peso:1}},{id:"bruzz",name:"Bruzz",desc:"O rei das ondas",color:"#00a2e3",stats:{vel:5,ace:2,cur:2,peso:4}},{id:"nix",name:"Nix",desc:"G\xEAnio da engenharia e da velocidade",color:"#d62a70",stats:{vel:4,ace:4,cur:3,peso:2}},{id:"gear",name:"Gear",desc:"Robusto, confi\xE1vel e potente",color:"#f1aa1a",stats:{vel:4,ace:1,cur:3,peso:5}},{id:"drako",name:"Drako",desc:"Elegante, frio e calculista",color:"#763de4",stats:{vel:4,ace:3,cur:4,peso:2}},{id:"zee",name:"Zee",desc:"De outro mundo, pronto para correr",color:"#08b6cb",stats:{vel:2,ace:4,cur:5,peso:2}},{id:"doc",name:"Doc",desc:"Louco por experimentos e pot\xEAncia",color:"#8a44dc",stats:{vel:3,ace:5,cur:3,peso:2}},{id:"rust",name:"Rust",desc:"Esperto, mestre das ultrapassagens",color:"#fd7a1a",stats:{vel:4,ace:3,cur:5,peso:1}},{id:"mia",name:"Mia",desc:"Criativa, carism\xE1tica e muito r\xE1pida",color:"#fe4dc0",stats:{vel:3,ace:4,cur:5,peso:1}},{id:"bravo",name:"Bravo",desc:"For\xE7a, alegria e esp\xEDrito de campe\xE3o",color:"#10b2be",stats:{vel:5,ace:2,cur:1,peso:5}}],Fx=ws.map(s=>s.id),Va=(s,t)=>"/ladeira/pilotos/"+s+(t?"-r":"")+".webp";var Di=.008333333333333333,tl=17,Ga=15,N_=3,Xn=2.6,lr=1.95,oi={x0:-5.2,x1:3.2,z:1.6},hr={x0:3.35,x1:5.2,z:1.4},Tt=0,Zt=1,$e=2,We=3,zi=4,Ui=5,Ni=6,As=[.22,.24,.27,.1,.1,.1,.1],Wa=[2,2,1.2,.35,.35,.5,.5],z_=[[Tt,Zt,.38,1],[Zt,$e,.4,1],[Tt,$e,.78,.25],[Zt,We,.62,1,1],[Zt,zi,.62,1,1],[Tt,Ui,.62,1,1],[Tt,Ni,.62,1,1]],Ee=(s,t,e)=>s<t?t:s>e?e:s,Ge=Math.hypot,qa=class{constructor(t,e=()=>{},n=Math.random){this.on=e,this.rnd=n,this.t=0,this.resto=0,this.rodada=0,this.fase="abre",this.ate=0,this.placa=null,this.campeao=null,this.cam=[0,1].map(i=>({i,x:0,z:i?2.15:-2.15,vx:0,vz:0,f:i*2.4})),this.b=t.map((i,r)=>({i:r,bot:!!i.bot,pts:0,c:{x:0,z:0,agarra:0},soco:0,pulo:0,vivo:!1,p:[...Array(7)].map(()=>({x:0,y:0,z:0,vx:0,vy:0,vz:0,ox:0,oy:0,oz:0,chao:0}))})),this.comeca()}comeca(){this.rodada++,this.fase="abre",this.ate=this.t+2.6,this.ini=this.ate,this.placa=null,this.proxPlaca=this.ate+11;let t=this.b.length,e=this.rnd()*t|0;this.cam.forEach((n,i)=>{n.x=0,n.z=i?2.15:-2.15,n.vx=n.vz=0}),this.b.forEach((n,i)=>{let r=(i+e)%t,o=r%2,a=r>>1,c=Math.ceil((t-o)/2),l=c<2?-.8:-3.6+a*5.6/(c-1),h=this.cam[o];this._poe(n,l,Xn,h.z),n.rumo=o?Math.PI:0}),this.on("rodada",{n:this.rodada})}_poe(t,e,n,i){let r=[[0,.66],[0,1.04],[0,1.44],[.3,.75],[-.3,.75],[.13,.1],[-.13,.1]];t.p.forEach((o,a)=>{o.x=e+r[a][0],o.y=n+r[a][1],o.z=i,o.vx=o.vy=o.vz=0,o.chao=0}),Object.assign(t,{vivo:!0,fora:0,dano:0,apaga:0,tonto:0,kos:0,firme:1,rumo:0,passo:0,apoio:null,semChao:0,golpe:null,mao:0,pega:[null,null],canso:0,solta:0,cd:0,lev:0,ultimo:null,soco:0,pulo:0,tb:0,plano:null})}passo(t){this.resto+=t;let e=0;for(;this.resto>=Di&&e++<14;)this.resto-=Di,this._um(Di);e>=14&&(this.resto=0)}vivos(){return this.b.filter(t=>t.vivo)}_um(t){this.t+=t;let e=this.fase==="luta";if(this.fase==="abre"&&this.t>=this.ate&&(this.fase="luta",this.on("luta",{})),this.fase==="ponto"&&this.t>=this.ate)if(this.campeao!==null)this.fase="fim",this.on("fim",{quem:this.campeao});else return this.comeca();let n=this.t-this.ini,i=this.fase==="abre"?0:Ee(n/6,0,1),r=Ee((n-35)/30,0,1);for(let o of this.cam){let a=o.i?1:-1,c=i*1.5*Math.sin(n*.37+o.i*2.2)-i*1.5*Math.sin(o.i*2.2)*Math.exp(-n*.3),l=a*(2.15+i*(.32*Math.sin(n*.53)+.12*Math.sin(n*1.9+o.i)+r*.35)),h=Ee((c-o.x)*4,-2,2),f=Ee((l-o.z)*4,-2,2);o.vx=h,o.vz=f,o.x+=h*t,o.z+=f*t}this._placas(t);for(let o of this.b)o.bot&&o.vivo&&this._pensa(o,t),this._forcas(o,t);for(let o of this.b)for(let a of o.p)a.ox=a.x,a.oy=a.y,a.oz=a.z,a.x+=a.vx*t,a.y+=a.vy*t,a.z+=a.vz*t,a.chao=0;for(let o=0;o<5;o++){for(let a of this.b)this._ossos(a),this._pegas(a);o%2===0&&this._corpos();for(let a of this.b)this._caixas(a)}for(let o of this.b)for(let a of o.p){let c=(a.x-a.ox)/t,l=(a.y-a.oy)/t,h=(a.z-a.oz)/t,f=Ge(c,l,h);if(f>24){let d=24/f;c*=d,l*=d,h*=d}if(a.chao){let d=a.chao===3?{vx:-tl,vz:0}:this.cam[a.chao-1],m=Math.exp(-(a.chao===3||o.apaga>0||!o.vivo?5:3)*t);c=d.vx+(c-d.vx)*m,h=d.vz+(h-d.vz)*m}a.vx=c,a.vy=l,a.vz=h}for(let o of this.b)o.vivo&&o.p[Tt].y<.75?this._cai(o):o.vivo||(o.fora+=t);if(e){let o=this.vivos();if(o.length<=1&&this.b.length>1&&(this.acaba===void 0&&(this.acaba=this.t+.7),this.t>=this.acaba||!o.length)){this.acaba=void 0;let a=o[0];this.fase="ponto",this.ate=this.t+3.2,a&&(a.pts++,a.pts>=N_&&(this.campeao=a.i)),this.on("ponto",{quem:a?a.i:null,fim:this.campeao!==null})}}}_cai(t){t.vivo=!1,t.fora=0,t.pega=[null,null];let e=t.ultimo&&this.t-t.ultimo.t<6?t.ultimo.i:null;this.fase==="luta"&&this.on("caiu",{quem:t.i,por:e})}_chao(t,e,n,i=.1){let r=null;for(let o of this.cam)for(let[a,c]of[[oi,Xn],[hr,lr]])t>o.x+a.x0-i&&t<o.x+a.x1+i&&Math.abs(e-o.z)<a.z+i&&c<=n+.05&&(!r||c>r.h)&&(r={h:c,c:o,B:a});return r}_forcas(t,e){let n=t.p,i=n[Tt],r=n[Zt],o=n[$e];t.apaga=Math.max(0,t.apaga-e),t.tonto=Math.max(0,t.tonto-e),t.dano=Math.max(0,t.dano-4*e),t.semChao=Math.max(0,t.semChao-e),t.cd=Math.max(0,t.cd-e),t.canso=Math.max(0,t.canso-e),t.preso>0&&(t.preso-=e);let a=!t.vivo||t.apaga>0?0:t.tonto>0?.3:1;t.firme+=(a-t.firme)*(1-Math.exp(-(a>t.firme?3.2:26)*e));let c=t.firme,l=t.erguido?.3:1;t.erguido=!1;for(let O of n)O.vy-=Ga*l*e;if(c<.02){this._larga(t,!1),t.golpe=null,t.soco=t.pulo=0,t.apoio=null;return}let h=this.fase==="luta"||this.fase==="ponto",f=t.c,d=h?f.x:0,m=h?f.z:0,g=Ge(d,m);g>1&&(d/=g,m/=g);let _=this._chao(i.x,i.z,i.y-.1),p=_?i.y-_.h:9,u=_&&p<.86&&t.semChao<=0?_:null;t.apoio=u;let v=u?u.c:t.base||this.cam[0];u&&(t.base=u.c,t.tar=this.t);let x=t.pega.some(O=>O&&O.b),S=t.pega.some(O=>O&&O.c),C=(x?2.9:4.1)*(t.tonto>0?.4:1),R=v.vx+d*C,A=v.vz+m*C,q=(u?13:3.2)*c;if(g>.15){let O=Math.atan2(d,m),st=Math.atan2(Math.sin(O-t.rumo),Math.cos(O-t.rumo));t.rumo+=st*(1-Math.exp(-(x?6:12)*c*e))}let E=Math.sin(t.rumo),T=Math.cos(t.rumo),k=T,rt=-E;if(S&&!u)for(let O of[i,r,o])O.vx+=(d*5-(O.vx-v.vx)*1.5)*e,O.vz+=(m*5-(O.vz-v.vz)*1.5)*e,O.vy+=Ga*.35*e;else for(let[O,st]of[[i,1],[r,1],[o,.7],[n[Ui],.4],[n[Ni],.4]]){let et=1-Math.exp(-q*st*e);(u||g>.1)&&(O.vx+=(R-O.vx)*et,O.vz+=(A-O.vz)*et)}let ht=u?1:0,D=t.passo;ht&&(i.vy+=(Ga*l+(.64-p)*300*c-i.vy*20*c)*e);let V=Ge(i.vx-v.vx,i.vz-v.vz),$=Ee(V*.03,0,.14),G=Math.sin(this.t*3.1+t.i)*.025,H=(O,st,et,ot,pt,dt,Et=1)=>{let w=c*c;O.vx+=((st-O.x)*pt-(O.vx-i.vx)*dt)*w*e,O.vy+=((et-O.y)*pt-(O.vy-i.vy)*dt+Ga*l*Et)*w*e,O.vz+=((ot-O.z)*pt-(O.vz-i.vz)*dt)*w*e};H(r,i.x+d*$+k*G,i.y+.38,i.z+m*$+rt*G,ht?230:90,13,ht),H(o,r.x+d*$*.4,r.y+.4,r.z+m*$*.4,ht?105:50,6.5,ht),t.passo+=(V*3.6+.01)*e*(ht?1:0);let J=Ee(V/1.5,0,1);if([[Ui,1,0],[Ni,-1,Math.PI]].forEach(([O,st,et])=>{let ot=D+et,pt=Math.sin(ot)*.24*J,dt=Math.max(0,Math.cos(ot))*.17*J,Et=u?u.h+.1+dt:i.y-.5;H(n[O],i.x+k*st*.14+(g>.1?d:E)*pt,Et,i.z+rt*st*.14+(g>.1?m:T)*pt,420,26)}),t.pulo>0){if(t.pulo-=e,(u||this.t-(t.tar||-9)<.1&&t.semChao<=0)&&h){for(let O of n)O.vy=Math.max(O.vy,0)*.2+(x?4.3:5.7);t.semChao=.24,t.pulo=0,t.tar=-9,this.on("pulo",{quem:t.i})}else if(S&&t.canso<=0){let O=t.pega.find(pt=>pt&&pt.c),st=O.c.x+Ee(i.x-O.c.x,-4,2.4)-i.x,et=O.c.z-i.z,ot=Ge(st,et)||1;this._larga(t,!1);for(let pt of n)pt.vy=6.6,pt.vx=O.c.vx+st/ot*1.7,pt.vz=O.c.vz+et/ot*1.7;t.semChao=.15,t.pulo=0,t.cd=.5,this.on("sobe",{quem:t.i})}}t.soco>0&&(t.soco-=e,!t.golpe&&t.cd<=0&&!x&&!S&&h&&t.tonto<=0&&(t.mao^=1,t.golpe={t:0,m:t.mao,foi:!1},t.soco=0,this._mira(t),this.on("gesto",{quem:t.i})));let Q=t.golpe;Q&&(Q.t+=e,Q.t>.3&&(t.golpe=null,t.cd=.08));let it=h&&f.agarra&&t.tonto<=0&&t.cd<=0;!it&&(x||S)&&this._larga(t,!0),(it&&!t.pega[0]&&!t.pega[1]||it&&(!t.pega[0]||!t.pega[1]))&&this._agarra(t);let N=it&&!u&&!x&&!S&&t.canso<=0&&t.semChao<=0&&i.vy<1.5?this._borda(t):null;if(N){let O=N.x-r.x,st=N.z-r.z,et=Ge(O,st)||1;for(let ot of n)ot.vx+=(O/et*20-(ot.vx-v.vx)*5)*e,ot.vz+=(st/et*20-(ot.vz-v.vz)*5)*e;et>.15&&(t.rumo=Math.atan2(O,st))}let I=t.pega.find(O=>O&&O.b),z=I&&(I.b.apaga>0||I.b.firme<.35);t.lev+=((z?1:0)-t.lev)*(1-Math.exp(-5*e)),z&&(I.b.erguido=!0);for(let[O,st]of[[We,1],[zi,-1]]){let et=n[O],ot=t.pega[O-We];if(ot&&ot.c)continue;let pt,dt,Et,w=120,ct=9;if(Q&&Q.m===O-We){let Z=Q.t<.07?-.22:Q.t<.19?.95:.3;pt=r.x+E*Z+k*st*.12,dt=r.y+(Q.t<.07?.02:.12),Et=r.z+T*Z+rt*st*.12,w=Q.t<.19?2300:300,ct=Q.t<.19?38:18}else if(N)pt=N.x+k*st*.16,dt=N.y,Et=N.z+rt*st*.16,w=900,ct=30;else if(it||ot){let Z=t.lev;pt=r.x+E*(.56-.4*Z)+k*st*.17,dt=r.y+.02+.72*Z,Et=r.z+T*(.56-.4*Z)+rt*st*.17,w=520,ct=24}else{let Z=Math.sin(D+(st>0?Math.PI:0))*.2*J,lt=ht?0:.3;pt=r.x+k*st*(.34+lt*.5)+E*(.12+Z),dt=r.y-.26+lt*1.2,Et=r.z+rt*st*(.34+lt*.5)+T*(.12+Z)}H(et,pt,dt,Et,w,ct)}Q&&!Q.foi&&Q.t>.07&&Q.t<.2&&this._acerta(t,Q,E,T)}_mira(t){let e=1.75,n=null,i=t.p[Zt];for(let r of this.b)if(r!==t&&r.vivo){let o=r.p[Zt].x-i.x,a=r.p[Zt].z-i.z,c=Ge(o,a),l=Math.atan2(o,a),h=Math.abs(Math.atan2(Math.sin(l-t.rumo),Math.cos(l-t.rumo)));c<e&&h<1.15&&Math.abs(r.p[Zt].y-i.y)<.9&&(e=c,n=l)}n!==null&&(t.rumo=n)}_acerta(t,e,n,i){let r=t.p[We+e.m];for(let o of this.b)if(!(o===t||!o.vivo))for(let a of[$e,Zt,Tt]){let c=o.p[a];if(Ge(c.x-r.x,c.y-r.y,c.z-r.z)>As[a]+.2)continue;e.foi=!0;let l=a===$e,h=l?1.15:1;for(let d=0;d<7;d++){let m=d===a?1.5:d<3?1:.5;o.p[d].vx+=n*4.1*h*m,o.p[d].vz+=i*4.1*h*m,o.p[d].vy+=1.3*m}o.tonto=Math.max(o.tonto,.34),o.dano+=(l?27:20)*(.85+this.rnd()*.3),o.ultimo={i:t.i,t:this.t},this._larga(o,!1);let f=o.apaga<=0&&o.dano>=100;f&&this._apaga(o,2.3+Math.min(1.5,o.kos*.4)),this.on("soco",{de:t.i,quem:o.i,ko:f,cab:l,x:r.x,y:r.y,z:r.z});return}}_apaga(t,e){t.apaga=Math.max(t.apaga,e),t.kos++,t.dano=45,this._larga(t,!1)}_borda(t){let e=t.p[Zt],n=1.55,i=null;for(let r of this.cam)for(let[o,a]of[[oi,Xn],[hr,lr]]){if(e.y>a+.75||e.y<a-1.1)continue;let c=Ee(e.x,r.x+o.x0,r.x+o.x1),l=Ee(e.z,r.z-o.z,r.z+o.z),h=Ge(c-e.x,a-e.y,l-e.z);h<n&&(n=h,i={x:c,y:a-.08,z:l})}return i}_agarra(t){for(let e of[0,1]){if(t.pega[e])continue;let n=t.p[We+e],i=t.pega[1-e],r=.24,o=null;for(let a of this.b)if(a!==t&&a.vivo&&!(a.preso>0)&&!(i&&(i.c||i.b!==a)))for(let c=0;c<7;c++){let l=a.p[c],h=Ge(l.x-n.x,l.y-n.y,l.z-n.z)-As[c];h<r&&(r=h,o={b:a,k:c,d:As[c]+.08,t:this.t})}if(!o&&!(i&&i.b)&&!t.apoio&&t.canso<=0)for(let a of this.cam)for(let[c,l]of[[oi,Xn],[hr,lr]]){let h=Ee(n.x,a.x+c.x0,a.x+c.x1),f=Ee(n.z,a.z-c.z,a.z+c.z),d=Ee(n.y,l-.75,l);Ge(h-n.x,d-n.y,f-n.z)<.34&&t.p[Zt].y<l+.6&&(o={c:a,x:h-a.x,y:Math.max(d,l-.12),z:f-a.z,t:this.t})}o&&(t.pega[e]=o,o.b?i||(o.b.solta=0,this.on("agarrou",{quem:t.i,em:o.b.i})):i||this.on("pendurou",{quem:t.i}))}}_larga(t,e){let n=t.pega.find(h=>h&&h.b),i=t.pega.find(h=>h&&h.c);if(!n&&!i)return;if(t.pega=[null,null],i){t.cd=Math.max(t.cd,.15);return}t.cd=Math.max(t.cd,.3);let r=n.b;if(r.preso=.5,!e)return;let o=Math.sin(t.rumo),a=Math.cos(t.rumo),c=2.4+4.4*t.lev,l=.8+2.6*t.lev;for(let h of r.p)h.vx+=o*c,h.vz+=a*c,h.vy+=l;r.ultimo={i:t.i,t:this.t},r.tonto=Math.max(r.tonto,.3),t.lev>.5&&this.on("jogou",{quem:t.i,em:r.i}),t.lev=0}_pegas(t){for(let e of[0,1]){let n=t.pega[e];if(!n)continue;let i=t.p[We+e];if(n.c){if(this.t-n.t>4.5){this._larga(t,!1),t.canso=1.2;return}i.x=n.c.x+n.x,i.y=n.y,i.z=n.c.z+n.z;continue}let r=n.b,o=r.p[n.k];if(!r.vivo||this.t-n.t>(r.apaga>0?5:2.6)){this._larga(t,!1);return}r.ultimo={i:t.i,t:this.t};let a=o.x-i.x,c=o.y-i.y,l=o.z-i.z,h=Ge(a,c,l)||1e-5;if(h>1.5){this._larga(t,!1);return}if(h<=n.d)continue;let f=1/(Wa[We]+1.6),d=1/(Wa[n.k]*(r.erguido?.4:1)),m=(h-n.d)/h/(f+d);i.x+=a*m*f,i.y+=c*m*f,i.z+=l*m*f,o.x-=a*m*d,o.y-=c*m*d,o.z-=l*m*d}}_ossos(t){for(let[e,n,i,r,o]of z_){let a=t.p[e],c=t.p[n],l=c.x-a.x,h=c.y-a.y,f=c.z-a.z,d=Ge(l,h,f)||1e-5;if(o&&d<i)continue;let m=1/Wa[e],g=1/Wa[n],_=(d-i)/d*r/(m+g);a.x+=l*_*m,a.y+=h*_*m,a.z+=f*_*m,c.x-=l*_*g,c.y-=h*_*g,c.z-=f*_*g}}_corpos(){let t=this.b;for(let e=0;e<t.length;e++)for(let n=e+1;n<t.length;n++){let i=t[e],r=t[n];if(Math.abs(i.p[Zt].x-r.p[Zt].x)>2||Math.abs(i.p[Zt].z-r.p[Zt].z)>2)continue;let o=i.pega.some(a=>a&&a.b===r)||r.pega.some(a=>a&&a.b===i);for(let a=0;a<3;a++)for(let c=0;c<3;c++){let l=i.p[a],h=r.p[c],f=(As[a]+As[c])*(o?.8:1),d=h.x-l.x,m=h.y-l.y,g=h.z-l.z,_=Ge(d,m,g)||1e-5;if(_>=f)continue;let p=(f-_)/_*.4;l.x-=d*p,l.y-=m*p,l.z-=g*p,h.x+=d*p,h.y+=m*p,h.z+=g*p}}}_caixas(t){t.p.forEach((e,n)=>{let i=As[n];e.y<i&&(e.y=i,e.chao=3);for(let r of this.cam)for(let[o,a]of[[oi,Xn],[hr,lr]]){let c=r.x+o.x0,l=r.x+o.x1,h=r.z-o.z,f=r.z+o.z;if(e.y>a+i||e.x<c-i||e.x>l+i||e.z<h-i||e.z>f+i)continue;let d=Ee(e.x,c,l),m=Math.min(e.y,a),g=Ee(e.z,h,f),_=e.x-d,p=e.y-m,u=e.z-g,v=Ge(_,p,u);if(v>1e-6){if(v<i){let x=(i-v)/v;e.x+=_*x,e.y+=p*x,e.z+=u*x,p/v>.6&&(e.chao=r.i+1)}}else{let x=[[a-e.y,1],[e.x-c,2],[l-e.x,3],[e.z-h,4],[f-e.z,5]].sort((S,C)=>S[0]-C[0])[0];x[1]===1?(e.y=a+i,e.chao=r.i+1):x[1]===2?e.x=c-i:x[1]===3?e.x=l+i:x[1]===4?e.z=h-i:e.z=f+i}}})}_placas(t){let e=this.placa;if(!e){if(this.fase==="luta"&&this.t>this.proxPlaca){let r=[0,0];for(let a of this.vivos())r[a.p[Tt].z>0?1:0]++;let o=r[0]===r[1]?this.rnd()*2|0:this.rnd()<.7?r[1]>r[0]?1:0:r[1]>r[0]?0:1;this.placa={l:o,x:tl*4.2,foi:{}},this.on("placa",{l:o,em:4.2})}return}let n=e.x;e.x-=tl*t;let i=this.cam[e.l].z;for(let r of this.b)if(r.vivo&&!e.foi[r.i])for(let o of[$e,Zt,Tt]){let a=r.p[o];if(a.x<=n+.2&&a.x>=e.x-.2&&Math.abs(a.z-i)<1.95&&a.y>Xn+.72&&a.y<Xn+2){e.foi[r.i]=1,this._larga(r,!1);for(let c of r.p)c.vx=-8.5,c.vy=3.2;this._apaga(r,1.5),this.on("placada",{quem:r.i,x:a.x,y:a.y,z:a.z});break}}if(e.x<-45){this.placa=null;let r=this.t-this.ini;this.proxPlaca=this.t+(r>40?1.5:6+this.rnd()*5)}}_pensa(t,e){let n=t.c,i=t.p[Tt];if(this.fase!=="luta"){n.x=n.z=0,n.agarra=0;return}t.tb-=e;let r=t.apoio,o=t.pega.some(A=>A&&A.c);if(!r&&t.apaga<=0&&!o&&t.semChao<=0&&i.y<Xn+.5){n.agarra=1;let A=Math.abs(i.z-this.cam[0].z)<Math.abs(i.z-this.cam[1].z)?this.cam[0]:this.cam[1];n.x=Ee(A.x-1-i.x,-1,1),n.z=Ee(A.z-i.z,-1,1);return}if(o){t.tb<=0&&(t.pulo=.15,t.tb=.5);return}t.pens>this.t||(t.pens=this.t+1.4+this.rnd()*1.4,t.vai=this.rnd()<.4?1:0);let a=null,c=99;for(let A of this.b)if(A!==t&&A.vivo){let q=Ge(A.p[Tt].x-i.x,A.p[Tt].z-i.z)+(A.apaga>0?-.6:0)+(t.plano===A.i?-1.2:0);q<c&&(c=q,a=A)}if(!a||!r)return;t.plano=a.i;let l=r.c,h=this.cam[1-l.i],f=a.p[Tt].x,d=a.p[Tt].z,m=f-i.x,g=d-i.z,_=Ge(m,g)||1,p=Math.abs(d-l.z)<1.9,u=m/_,v=g/_,x=t.pega.find(A=>A&&A.b),S=this.placa,C=S&&S.l===l.i&&S.x<32&&S.x>-6,R=Math.sign(h.z-l.z);if(x){let A=Math.abs(i.z-l.z)>.05?Math.sign(i.z-l.z):-R;u=0,v=A,n.agarra=Math.abs(i.z-l.z)>1.05&&this.t-x.t>.5?0:1}else if(n.agarra=0,C||!p&&t.vai>0&&(!S||S.l===l.i||S.x<-6)){let A=Math.abs(i.z-l.z)*Math.sign((i.z-l.z)*R||1);v=R,u=Ee(l.x-1-i.x,-.3,.3),(i.z-l.z)*R>1.15&&(t.pulo=.1)}else if(!p)u=Ee(l.x-1-i.x,-1,1),v=Ee(l.z-i.z,-1,1);else{_<.95&&(u*=.1,v*=.1),t.tb<=0&&_<1.05&&(t.tb=.5+this.rnd()*.9,a.apaga>0&&this.rnd()<.8?n.agarra=1:this.rnd()<.85&&(t.soco=.1)),a.apaga>0&&_<.95&&(n.agarra=1,t.rumo=Math.atan2(m,g));let A=.55;(i.z+v*.3>l.z+oi.z-A&&v>0||i.z+v*.3<l.z-oi.z+A&&v<0)&&(v*=.1),(i.x>l.x+oi.x1-A&&u>0&&r.h===Xn||i.x<l.x+oi.x0+A&&u<0)&&(u*=.1)}r.h===lr&&(u=-1,v=Ee(l.z-i.z,-.3,.3),i.x<l.x+hr.x0+.5&&(t.pulo=.1)),n.x=u,n.z=v}};var Dt=2.4,Iu=.68,fe={x:9,z:5.6},ye={x:8,y:.9,z0:-10.4,z1:-8.9},F_=120,Ya=2,Du=[.22,.24,.27,.1,.1,.1,.1],Oe=(s,t,e)=>s<t?t:s>e?e:s,ve=Math.hypot,Rs=s=>Math.atan2(Math.sin(s),Math.cos(s)),O_=[[Ui,Tt,.13],[Ni,Tt,.13],[Tt,Zt,.23],[Zt,$e,.25]],be={emp:[0,0,3.4,2.6,2,1.6,1.3,1.1,.95,.85],dor:[1,1,.3,.4,.52,.62,.7,.76,.82,.88],eq:3.2,eqn:.9,cansa:[0,0,12,28,62,100,140,180,205,215],tapa:32,perto:50,longe:25,joga:45,folga:.85,pisa:5,base:.1,voo:.24,vel:.54,raio:2.45,pega:3.5},Xa=class extends qa{constructor(t,e=()=>{},n=Math.random){let i=[],r=!1;super(t,(l,h)=>{r?e(l,h):i.push([l,h])},n),this.on=e,r=!0,this.b.forEach(l=>{l.pts=0,l.derr=0,l.bate=0,l.ult=0});let o=l=>l.map(h=>[n(),h.i]).sort((h,f)=>h[0]-f[0]).map(h=>h[1]),a=o(this.b.filter(l=>!l.bot)),c=o(this.b.filter(l=>l.bot));this.ordem=[...a,...c.slice(0,Math.max(0,3-a.length))],this.rodada=0,this.campeao=null,this.comeca()}get g(){return this.b[this.gig]}pequenos(){return this.b.filter(t=>t.i!==this.gig)}mundo(t,e){let n=t.p[e],i=t.i===this.gig?Dt:1;return{x:n.x*i,y:n.y*i,z:n.z*i}}comeca(){if(!this.ordem)return;this.gig=this.ordem[this.rodada++],this.fase="abre",this.ate=this.t+3.6,this.relogio=F_,this.cam=[{i:0,x:0,z:0,vx:0,vz:0}],this.tomates=[],this.venceu=null;let t=this.g,e=this.pequenos(),n=e.length;this._poe(t,0,0,0),this.cansa=0,this.emp={x:0,z:0},this.quemBateu=null,this.nq=Oe(n,2,9),this.eq=0,this.eqMax=be.eq+n*be.eqn,this.lerdo=0,this.voa=!1,this.pisa=0,this.presa=null,t.semPega=0,t.rumo=0,t.tb=1,e.forEach((i,r)=>{let o=(r+.5)/n*Math.PI*2;this._poe(i,Math.sin(o)*6.6,0,Math.cos(o)*4.2),i.rumo=o+Math.PI,Object.assign(i,{vidas:Ya,fora:!1,volta:0,imune:0,ancora:null,mexe:0})}),t.vidas=0,t.fora=!1,t.volta=t.imune=0,t.ancora=null,this.on("rodada",{n:this.rodada,de:this.ordem.length,quem:this.gig})}_um(t){if(this.t+=t,this.fase==="abre"&&this.t>=this.ate&&(this.fase="luta",this.on("luta",{})),this.fase==="ponto"&&this.t>=this.ate)if(this.rodada>=this.ordem.length)this.campeao=this.ordemFinal()[0].i,this.fase="fim",this.on("fim",{quem:this.campeao});else return this.comeca();if(this.fase==="luta"){let i=Math.ceil(this.relogio);this.relogio=Math.max(0,this.relogio-t);let r=Math.ceil(this.relogio);r!==i&&r<=10&&r>0&&this.on("conta",{n:r}),this.relogio<=0&&this._acabou("tempo",null)}let e=this.g,n=t*Iu;this._ancoras();for(let i of this.b)i.bot&&this._pensa(i,t),i===e?this._gigante(e,t,n):this._pequeno(i,t);for(let i of this.b){let r=i===e?n:t;for(let o of i.p)o.ox=o.x,o.oy=o.y,o.oz=o.z,o.x+=o.vx*r,o.y+=o.vy*r,o.z+=o.vz*r,o.chao=0}for(let i=0;i<5;i++){for(let r of this.b)this._ossos(r),r!==e&&this._pegas(r);if(i%2===0){let r=this.b;this.b=r.filter(o=>o!==e),this._corpos(),this.b=r,this._pernas()}for(let r of this.b)this._caixas(r)}this._segura(),this._quedas();for(let i of this.b){let r=i===e?n:t;for(let o of i.p){let a=(o.x-o.ox)/r,c=(o.y-o.oy)/r,l=(o.z-o.oz)/r,h=ve(a,c,l);if(h>24){let f=24/h;a*=f,c*=f,l*=f}if(o.chao){let f=Math.exp(-(i.apaga>0?5:3)*r);a*=f,l*=f}o.vx=a,o.vy=c,o.vz=l}}this._tomates(t)}_chao(t,e,n){let i=this._eg?Dt:1;return Math.abs(t*i)<fe.x+.1&&Math.abs(e*i)<fe.z+.1?n>-.5?{h:0,c:this.cam[0],B:null}:null:!this._eg&&e<ye.z1+.1&&e>ye.z0-.1&&n>ye.y-.4?{h:ye.y,c:this.cam[0],B:null}:null}_borda(t){if(t.i===this.gig||t.fora)return null;let e=t.p[Zt];if(e.y>.75||e.y<-1.1)return null;let n=Oe(e.x,-fe.x,fe.x),i=Oe(e.z,-fe.z,fe.z);return ve(n-e.x,e.y,i-e.z)<1.55?{x:n,y:-.08,z:i}:null}_placas(){}_caixas(t){let e=t.i===this.gig?Dt:1,n=fe.x/e,i=fe.z/e;t.p.forEach((r,o)=>{let a=Du[o];if(t.fora){r.y<ye.y+a&&(r.y=ye.y+a,r.chao=1),r.x=Oe(r.x,-ye.x+a,ye.x-a),r.z=Oe(r.z,ye.z0+a,ye.z1-a);return}if(r.y>a||Math.abs(r.x)>n+a||Math.abs(r.z)>i+a)return;let c=n+a-Math.abs(r.x),l=i+a-Math.abs(r.z);r.y>-.55&&Math.min(c,l)>a*.9?(r.y=a,r.chao=1):r.y<0&&(c<l?r.x+=Math.sign(r.x)*Math.min(c,.12):r.z+=Math.sign(r.z)*Math.min(l,.12))})}_quedas(){let t=this.g;if(this.fase==="luta"&&t.p[Tt].y<-.25){let e=this.quemBateu&&this.t-this.quemBateu.t<8?this.quemBateu.i:null;t.apaga=99,this.presa&&this._solta("escapa"),this._acabou("galera",e)}for(let e of this.b)e!==t&&!e.fora&&!(e.volta>0)&&e.p[Tt].y<-1.9&&(this._larga(e,!1),this.fase==="luta"?this._perde(e,"queda"):e.volta=.1)}_perde(t,e){t.vidas--,t.volta=e==="queda"?1.3:1.9,t.apaga=9,t.ultimo&&this.t-t.ultimo.t<6&&this.g.derr++,this.on("perdeu",{quem:t.i,vidas:t.vidas,como:e}),this.pequenos().every(n=>n.vidas<=0)&&this._acabou("gigante",null)}perto(t,e,n){let i=this.g,r=null;for(let[o,a,c]of O_){let l=i.p[o],h=i.p[a],f=l.x*Dt,d=l.y*Dt,m=l.z*Dt,g=h.x*Dt-f,_=h.y*Dt-d,p=h.z*Dt-m,u=Oe(((t-f)*g+(e-d)*_+(n-m)*p)/(g*g+_*_+p*p+1e-6),0,1),v=f+g*u,x=d+_*u,S=m+p*u,C=ve(t-v,e-x,n-S)-c*Dt;(!r||C<r.d)&&(r={d:C,x:v,y:x,z:S,r:c*Dt,i:o,j:a})}return r}_pernas(){for(let t of this.b)if(!(t.i===this.gig||t.fora||this.presa&&this.presa.b===t))for(let e=0;e<3;e++){let n=t.p[e],i=this.perto(n.x,n.y,n.z),r=Du[e]*.9;if(i.d>=r)continue;let o=n.x-i.x,a=n.z-i.z,c=ve(o,a),l=Math.min(.07,r-i.d);if(c<1e-4){n.x+=l;continue}n.x+=o/c*l,n.z+=a/c*l}}_gigante(t,e,n){let i=this.fase==="luta",r=this.pequenos().filter(u=>u.ancora).length,o={...t.c},a=be.vel*Math.pow(.8,r)*(this.lerdo>0?.5:1);this.lerdo=Math.max(0,this.lerdo-e),this.pisa=Math.max(0,this.pisa-e);let c=t.c;t.c={x:o.x*a,z:o.z*a,agarra:i&&this.presa||i&&o.agarra&&!t.golpe?1:0};let l=t.p[Tt].x*Dt,h=t.p[Tt].z*Dt;l*Math.sign(t.c.x)>fe.x-.75&&(t.c.x=0),h*Math.sign(t.c.z)>fe.z-.75&&(t.c.z=0);let f=this.emp,d=Math.exp(-2.4*e);for(let u of t.p)u.x+=f.x*e/Dt,u.z+=f.z*e/Dt;f.x*=d,f.z*=d,t.pulo>0&&(this.pisa>0||!i)&&(t.pulo=0);let m=t.pulo;this.presa&&i&&(!o.agarra||this.t-this.presa.t>3)&&this._solta(o.agarra?"escapa":"joga"),t.apaga<=0&&(this.eq=Math.max(0,this.eq+(r*.22-.55)*e)),this._eg=!0;let g=this.t,_=!!t.golpe;if(super._forcas(t,n),this._eg=!1,_&&!t.golpe&&(t.cd=Math.max(t.cd,be.folga)),m>0&&t.pulo<=0&&t.semChao>.1){this.voa=!0,this.pisa=be.pisa;for(let u of this.b)u.ancora&&(this._larga(u,!1),u.canso=1)}else this.voa&&t.apoio&&t.semChao<=0&&t.p[Tt].vy<=.5&&(this.voa=!1,this._pisao(t));let p=t.golpe;if(p&&t.firme>.5){let u=t.p[We+p.m],v=t.p[Zt],x=p.m?-1:1,S=Oe(p.t/.24,0,1),C=t.rumo+x*(1.5-2.7*S),R=p.t<.05?.1:-.34;u.vx+=((v.x+Math.sin(C)*.56-u.x)*1500-(u.vx-v.vx)*40)*n,u.vz+=((v.z+Math.cos(C)*.56-u.z)*1500-(u.vz-v.vz)*40)*n,u.vy+=((v.y+R-u.y)*1500-u.vy*40)*n}t.c=c}_pisao(t){let e=t.p[Tt].x*Dt,n=t.p[Tt].z*Dt,i=0;for(let r of this.pequenos()){if(!this._vale(r)||r.p[Tt].y<0)continue;let o=r.p[Tt],a=o.x-e,c=o.z-n,l=ve(a,c)||1;if(l>2.9||l>1.2&&o.y>1)continue;i++;let h=7.5-l*1.2;this._voa(r,a/l*h,5.2,c/l*h),this._fere(r,l<1.2?be.perto:be.longe,"pisao")}this.on("pisao",{x:e,z:n,n:i})}_vale(t){return!t.fora&&t.volta<=0&&t.imune<=0}_voa(t,e,n,i){let r=be.voo+(1.05-be.voo)*Oe(t.dano/90,0,1),o=.35+.65*be.dor[this.nq];e*=r*o,i*=r*o,n*=.75+r*.25;for(let a of t.p)a.vx+=e,a.vy=Math.max(a.vy,0)*.3+n*(.85+this.rnd()*.3),a.vz+=i}_fere(t,e,n){if(this.fase!=="luta"||!this._vale(t))return;this._larga(t,!1),t.dano+=e*be.dor[Oe(this.b.length-1,2,9)],t.cura=this.t+3;let i=t.p[Zt],r=t.dano>=100;t.ultimo={i:this.gig,t:this.t};let o={quem:t.i,ko:r,como:n,x:i.x,y:i.y+.3,z:i.z};if(!r){t.apaga=Math.max(t.apaga,.75),this.on("apanha",o);return}this.on("apanha",o),this._perde(t,n)}_tapa(t,e){let n=t.p[Tt].x*Dt,i=t.p[Tt].z*Dt,r=Math.sin(t.rumo),o=Math.cos(t.rumo),a=0;for(let c of this.pequenos()){if(!this._vale(c)||e.ja&&e.ja[c.i])continue;let l=c.p[Zt],h=l.x-n,f=l.z-i,d=ve(h,f)||1;if(d>be.raio||Math.abs(Rs(Math.atan2(h,f)-t.rumo))>1.05&&d>.7||l.y>3)continue;(e.ja=e.ja||{})[c.i]=1,a++;let m=e.m?1:-1;this._voa(c,r*6+o*m*3.4,4.2,o*6-r*m*3.4),this._fere(c,be.tapa,"tapa")}return a}_acerta(t,e,n,i){if(t.i===this.gig){this._tapa(t,e);return}let r=t.p[We+e.m];if(this.perto(r.x,r.y,r.z).d>.3)return;e.foi=!0;let a=this.g,c=a.apaga>0;if(t.bate++,this.on("soco",{de:t.i,quem:a.i,forte:c,x:r.x,y:r.y,z:r.z}),this.fase!=="luta")return;this.quemBateu={i:t.i,t:this.t},this.cansa=Math.min(1,this.cansa+1/be.cansa[this.nq]);let l=be.emp[this.nq]*(be.base+(2.4-be.base)*this.cansa*this.cansa)*(c?1.1+.7*this.cansa:1);this.emp.x+=n*l,this.emp.z+=i*l;let h=ve(this.emp.x,this.emp.z),f=.5+6*this.cansa*this.cansa;h>f&&(this.emp.x*=f/h,this.emp.z*=f/h),this.lerdo=Math.max(this.lerdo,.3);for(let d=0;d<3;d++){let m=c?.03:.22;a.p[d].vx+=n*m,a.p[d].vz+=i*m}!c&&!(a.forte>this.t)&&(this.eq++,this.eq>=this.eqMax&&(this.eq=0,this._derruba(n,i,1.9),this.on("tombo",{por:t.i,x:a.p[Zt].x*Dt,y:2.6,z:a.p[Zt].z*Dt})))}_derruba(t,e,n){let i=this.g;this.presa&&this._solta("escapa"),this._larga(i,!1),i.golpe=null,i.apaga=n,i.forte=this.t+n/Iu+2.5,this.voa=!1,[.2,1.6,2.8].forEach((r,o)=>{i.p[o].vx+=t*r,i.p[o].vz+=e*r});for(let r of this.b)r.ancora&&this._larga(r,!1)}_pegaUm(t){if(this.presa||this.fase!=="luta"||t.golpe||t.semPega>this.t)return;let e=t.p[Tt].x*Dt,n=t.p[Tt].z*Dt,i=null,r=2.5;for(let o of this.pequenos()){if(!this._vale(o))continue;let a=o.p[Tt],c=a.x-e,l=a.z-n,h=ve(c,l);h<r&&(Math.abs(Rs(Math.atan2(c,l)-t.rumo))<.75||h<.8)&&a.y<2.4&&(r=h,i=o)}i&&(this._larga(i,!1),this.presa={b:i,t:this.t,k:0},i.mexe=0,i.soco=i.pulo=0,t.pega=[0,1].map(()=>({b:i,k:Zt,d:9,t:this.t})),this.on("agarrou",{quem:t.i,em:i.i}))}_segura(){let t=this.presa;if(!t)return;let e=this.g,n=t.b;t.k=Math.min(1,t.k+Di*5),e.lev+=(1-e.lev)*.06;let i=e.p[We],r=e.p[zi],o=(i.x+r.x)/2*Dt,a=(i.y+r.y)/2*Dt,c=(i.z+r.z)/2*Dt,l=n.p[Zt],h=(o-l.x)*.25*t.k,f=(a-l.y)*.25*t.k,d=(c-l.z)*.25*t.k;for(let m=0;m<7;m++){let g=m<3?1:.8,_=n.p[m];_.x+=h*g,_.y+=f*g,_.z+=d*g,_.ox+=h*g*.7,_.oy+=f*g*.7,_.oz+=d*g*.7}n.tonto=.2}_solta(t){let e=this.presa,n=this.g;if(!e)return;this.presa=null,n.semPega=this.t+be.pega,n.pega=[null,null],n.cd=Math.max(n.cd,.35),n.lev=0;let i=e.b,r=Math.sin(n.rumo),o=Math.cos(n.rumo);if(t==="joga"){let a=(4.6+5*Oe(i.dano/80,0,1))*(.35+.65*be.dor[this.nq]);for(let c of i.p)c.vx=r*a,c.vz=o*a,c.vy=4.2;this.on("jogou",{quem:n.i,em:i.i}),this._fere(i,be.joga,"joga")}else{for(let a of i.p)a.vx=-r*3,a.vz=-o*3,a.vy=3;i.imune=Math.max(i.imune,.8),this.on("escapou",{quem:i.i})}}_pequeno(t,e){if(t.imune=Math.max(0,t.imune-e),t.dano>0&&this.t>(t.cura||0)&&(t.dano=Math.max(0,t.dano-9*e)),t.volta>0&&this.fase==="luta"&&(t.volta-=e,t.volta<=0&&(t.volta=0,t.vidas>0?this._volta(t):this._sai(t))),t.fora){t.soco>0&&t.cd<=0&&this.fase==="luta"&&(t.soco=0,t.cd=1.1,this._atira(t)),t.soco=0;let i=t.c;t.c={x:i.x*.6,z:0,agarra:0},super._forcas(t,e),t.c=i,Math.abs(i.x)<.2&&(t.rumo=Math.atan2(this.g.p[Tt].x*Dt-t.p[Tt].x,this.g.p[Tt].z*Dt-t.p[Tt].z));return}let n=this.presa;n&&n.b===t&&(t.soco>0||t.pulo>0)&&(t.mexe++,t.soco=t.pulo=0,t.mexe>=7&&this._solta("escapa")),super._forcas(t,e)}_volta(t){let e=this.g,n=e.p[Tt].x*Dt,i=n>0?-fe.x+1.4:fe.x-1.4;this._poe(t,i,0,(this.rnd()-.5)*6),t.volta=0,t.imune=2.2,t.ancora=null,t.rumo=i>0?-Math.PI/2:Math.PI/2,this.on("voltou",{quem:t.i})}_sai(t){let e=this.pequenos().filter(n=>n.fora).length;this._poe(t,(e%2?1:-1)*(.6+e*.72),ye.y,-9.6),t.fora=!0,t.ancora=null,t.volta=0,t.rumo=0,this.on("saiu",{quem:t.i})}_mira(t){if(t.i===this.gig){let i=3,r=null;for(let o of this.pequenos()){if(!this._vale(o))continue;let a=o.p[Tt].x-t.p[Tt].x*Dt,c=o.p[Tt].z-t.p[Tt].z*Dt,l=ve(a,c),h=Math.atan2(a,c);l<i&&Math.abs(Rs(h-t.rumo))<1.3&&(i=l,r=h)}r!==null&&(t.rumo=r);return}let e=t.p[Zt],n=this.perto(e.x,e.y,e.z);if(n.d<1.1){let i=Math.atan2(n.x-e.x,n.z-e.z);Math.abs(Rs(i-t.rumo))<1.7&&(t.rumo=i)}}_agarra(t){if(t.i===this.gig)return this._pegaUm(t);if(t.fora||t.ancora||t.canso>0||t.volta>0||this.fase!=="luta")return;if(!t.apoio)for(let d of[0,1]){let m=t.p[We+d],g=Oe(m.x,-fe.x,fe.x),_=Oe(m.z,-fe.z,fe.z),p=Oe(m.y,-.75,0);!t.pega[d]&&t.p[Zt].y<.5&&ve(g-m.x,p-m.y,_-m.z)<.34&&(t.pega[1-d]||this.on("pendurou",{quem:t.i}),t.pega[d]={c:this.cam[0],x:g,y:Math.max(p,-.12),z:_,t:this.t})}if(t.pega[0]||t.pega[1]||this.g.apaga>0)return;let e=t.p[We],n=t.p[zi],i=this.perto((e.x+n.x)/2,(e.y+n.y)/2,(e.z+n.z)/2);if(i.d>.38)return;let r=this.g.p[i.i],o=this.g.p[i.j],a=Oe(ve(i.x/Dt-r.x,i.y/Dt-r.y,i.z/Dt-r.z)/(ve(o.x-r.x,o.y-r.y,o.z-r.z)||1),0,1),c=e.x+n.x-2*i.x,l=e.z+n.z-2*i.z,h=ve(c,l)||1,f={x:i.x,z:i.z,y:i.y,vx:0,vz:0};t.ancora={i:i.i,j:i.j,u:a,c:f},t.pega=[1,-1].map(d=>({c:f,x:c/h*i.r+l/h*d*.14,y:i.y,z:l/h*i.r-c/h*d*.14,t:this.t})),this.on("grudou",{quem:t.i})}_ancoras(){for(let t of this.b){let e=t.ancora;if(!e)continue;if(!t.pega[0]||!t.pega[0].c){t.ancora=null;continue}let n=this.g.p[e.i],i=this.g.p[e.j],r=(n.x+(i.x-n.x)*e.u)*Dt,o=(n.y+(i.y-n.y)*e.u)*Dt,a=(n.z+(i.z-n.z)*e.u)*Dt;e.c.vx=Oe((r-e.c.x)/Di,-8,8),e.c.vz=Oe((a-e.c.z)/Di,-8,8),e.c.x=r,e.c.z=a;for(let c of t.pega)c&&(c.y=o)}}_larga(t,e){if(t.i===this.gig){t.pega[0]&&!this.presa&&(t.pega=[null,null]);return}super._larga(t,!1),t.ancora=null}_atira(t){let e=this.mundo(this.g,$e),n=t.p[$e],i=.85;this.tomates.push({x:n.x,y:n.y,z:n.z,vx:(e.x-n.x)/i,vz:(e.z-n.z)/i,vy:(e.y-n.y)/i+5*i,t:0,de:t.i}),this.on("atirou",{quem:t.i})}_tomates(t){for(let e of this.tomates)e.t+=t,e.vy-=10*t,e.x+=e.vx*t,e.y+=e.vy*t,e.z+=e.vz*t,this.perto(e.x,e.y,e.z).d<.22?(e.fim=1,this.lerdo=.9,this.on("tomate",{quem:e.de,x:e.x,y:e.y,z:e.z})):e.y<.1&&(e.fim=1,this.on("tomate",{quem:null,x:e.x,y:.1,z:e.z}));this.tomates=this.tomates.filter(e=>!e.fim)}_acabou(t,e){if(this.fase!=="luta")return;this.fase="ponto",this.ate=this.t+5,this.como=t,this.presa&&this._solta("escapa");let n=this.pequenos();if(t==="gigante")this.g.pts+=3;else{for(let i of n)i.pts++;e!==null&&(this.b[e].pts++,this.b[e].ult++)}this.on("ponto",{como:t,quem:this.gig,ult:e,fim:this.rodada>=this.ordem.length})}ordemFinal(){return[...this.b].sort((t,e)=>e.pts-t.pts||e.derr-t.derr||e.bate-t.bate)}_pensa(t,e){let n=t.c,i=this.g,r=i.p[Tt].x*Dt,o=i.p[Tt].z*Dt;if(this.fase!=="luta"){n.x=n.z=0,n.agarra=0;return}if(t.tb-=e,t.fora){n.x=n.z=0,t.tb<=0&&(t.soco=.1,t.tb=2+this.rnd()*2.5);return}if(t.volta>0)return;if(t===i){if(t.apaga>0)return;let p=this.pequenos().filter(q=>this._vale(q));if(this.presa){n.agarra=this.t-this.presa.t>.9?0:1,n.x*=.5,n.z*=.5;return}let u=null,v=99;for(let q of p){let E=ve(q.p[Tt].x-r,q.p[Tt].z-o)-(q.i===t.plano?.8:0);E<v&&(v=E,u=q)}if(n.agarra=0,!u){n.x=n.z=0;return}t.plano=u.i;let x=u.p[Tt].x-r,S=u.p[Tt].z-o,C=ve(x,S)||1,R=p.filter(q=>ve(q.p[Tt].x-r,q.p[Tt].z-o)<2.3).length,A=C<1.2?.25:1;n.x=x/C*A,n.z=S/C*A;{let q=Math.abs(r)/fe.x,E=Math.abs(o)/fe.z,T=Math.max(q,E),k=Oe((T-.45)*2.4,0,1.4);n.x-=Math.sign(r)*k*(q>E?1:.3),n.z-=Math.sign(o)*k*(E>=q?1:.3);let rt=ve(n.x,n.z);rt>1&&(n.x/=rt,n.z/=rt)}if(t.tb<=0){let q=Math.abs(Rs(Math.atan2(x,S)-i.rumo))<.6;R>=2&&this.pisa<=0&&this.rnd()<.5?(t.pulo=.2,t.tb=1):C<2.4&&q?this.rnd()<.3?(n.agarra=1,t.tb=.7):(t.soco=.2,t.tb=.75+this.rnd()*.6):t.tb=.12}return}if(this.presa&&this.presa.b===t){t.tb<=0&&(t.soco=.1,t.tb=.28+this.rnd()*.2);return}if(t.apaga>0)return;if(t.pega.some(p=>p&&p.c)&&!t.ancora){n.agarra=1,t.tb<=0&&(t.pulo=.15,t.tb=.5);return}if(!t.apoio&&t.semChao<=0&&t.p[Tt].y<.5){n.agarra=1,n.x=-Math.sign(t.p[Tt].x),n.z=-Math.sign(t.p[Tt].z);return}let a=t.p[Tt],c=this.perto(a.x,.9,a.z),l=c.x-a.x,h=c.z-a.z,f=ve(l,h)||1,d=i.apaga>0,m=Math.abs(Rs(Math.atan2(a.x-r,a.z-o)-i.rumo)),g=ve(a.x-r,a.z-o);if(t.pens>this.t||(t.pens=this.t+.5+this.rnd()*.7,t.medo=!d&&(m<1&&this.rnd()<.5||t.dano>40&&this.rnd()<.6||this.pisa<=0&&g<2.5&&this.rnd()<.2),t.lado=this.rnd()<.5?-1:1,t.cola=this.rnd()<.12),this.voa&&g<3.6&&i.p[Tt].vy<0&&i.p[Tt].y*Dt<2.6&&this.rnd()<.06&&(t.pulo=.1),t.ancora){n.agarra=this.t-t.pega[0].t<1.6?1:0;return}if(n.agarra=0,t.medo&&g<4.2){let p=(a.x-r)/(g||1),u=(a.z-o)/(g||1);n.x=p*.6+u*t.lado,n.z=u*.6-p*t.lado}else if(c.d>.34){let p=ve(r,o)||1,u=-(a.x-r)*o+(a.z-o)*r,v=((a.x-r)*r+(a.z-o)*o)/(g*p),x=v>-.2&&p>1.2?.95*(u>0?1:-1):m<1.2&&g>2&&!d?.7*t.lado:0;n.x=l/f+h/f*x,n.z=h/f-l/f*x}else n.x=l/f*.12,n.z=h/f*.12,t.rumo=Math.atan2(l,h),t.cola&&!d?n.agarra=1:t.tb<=0&&(t.soco=.1,t.tb=.42+this.rnd()*.5);Math.abs(a.x)>fe.x-.6&&n.x*a.x>0&&(n.x*=-.3),Math.abs(a.z)>fe.z-.6&&n.z*a.z>0&&(n.z*=-.3);let _=ve(n.x,n.z);_>1&&(n.x/=_,n.z/=_)}};var ur=s=>new Rt(s),Rn=(s,t=.7,e={})=>new xn({color:s,roughness:t,...e}),ci=(s,t,e)=>new wi(s,t,e);function fr(s,t,e){let n=document.createElement("canvas");n.width=s,n.height=t,e(n.getContext("2d"),s,t);let i=new Ss(n);return i.colorSpace=he,i.anisotropy=8,i}function Uu(s,t){t.background=fr(16,512,(F,at,M)=>{let y=F.createLinearGradient(0,0,0,M);y.addColorStop(0,"#120b33"),y.addColorStop(.55,"#3a1d74"),y.addColorStop(1,"#c2417e"),F.fillStyle=y,F.fillRect(0,0,at,M)}),t.fog=new _a("#4a2380",45,150);let e=new ln;t.add(e);let n=new P(-.42,.8,.43).normalize(),i=(F,at,M,y,L,W=!0,nt=e)=>{let j=new Qt(F,at);return j.position.set(M,y,L),j.castShadow=W,j.receiveShadow=!0,nt.add(j),j},r=new qn;r.add(new Qt(ci(30,18,30),new Ve({color:"#3a2470",side:ze})));for(let[F,at,M,y,L]of[["#fff1dc",11,-9,8,9],["#ffd2ec",8,9,8,9],["#bcd0ff",7,-9,8,-9],["#ff9ad0",6,9,5,-9]]){let W=new Qt(new wn(6,4),new Ve({color:ur(F).multiplyScalar(at),side:an}));W.position.set(M,y,L),W.lookAt(0,0,0),r.add(W)}let o=new Ri(s),a=o.fromScene(r,.03);t.environment=a.texture,o.dispose();let c=new Da("#ffe9cf",2.3);c.position.copy(n).multiplyScalar(30),c.castShadow=!0,c.shadow.mapSize.set(2048,2048),Object.assign(c.shadow.camera,{left:-13,right:13,top:12,bottom:-12,near:4,far:60}),c.shadow.bias=-4e-4,c.shadow.normalBias=.025,t.add(c,new Ia("#c9b6ff","#5a2f6a",.8));let l=fe.x,h=fe.z,f=72,d=fr(l*2*f,h*2*f,(F,at,M)=>{F.fillStyle="#7d74a8",F.fillRect(0,0,at,M);for(let L=0;L<9;L++)for(let W=0;W<6;W++)F.fillStyle=(L+W)%2?"#8279ae":"#776ea2",F.fillRect(L*at/9+3,W*M/6+3,at/9-6,M/6-6);for(let L=0;L<9e3;L++)F.fillStyle=Math.random()<.5?"rgba(255,255,255,.05)":"rgba(20,0,50,.07)",F.fillRect(Math.random()*at,Math.random()*M,3,3);let y=34;F.save(),F.beginPath(),F.rect(0,0,at,M),F.rect(at-y,y,-(at-2*y),M-2*y),F.clip("evenodd"),F.fillStyle="#ffc72c",F.fillRect(0,0,at,M),F.fillStyle="#1a1033";for(let L=-M;L<at+M;L+=72)F.beginPath(),F.moveTo(L,0),F.lineTo(L+36,0),F.lineTo(L+36-M,M),F.lineTo(L-M,M),F.fill();F.restore(),F.lineWidth=20,F.strokeStyle="#ffc72c",F.beginPath(),F.arc(at/2,M/2,2.9*f,0,7),F.stroke(),F.fillStyle="#fff",F.font=`italic 800 ${1.75*f}px Mont, sans-serif`,F.textAlign="center",F.textBaseline="middle",F.fillText("2027",at/2,M/2+6)});i(ci(l*2,.5,h*2),[Rn("#5a4a92"),Rn("#5a4a92"),Rn("#fff",.85,{map:d,envMapIntensity:.5}),Rn("#333"),Rn("#6a57a8"),Rn("#5a4a92")],0,-.25,0);let m=(F,at)=>fr(256,512,(M,y,L)=>{M.fillStyle=at,M.fillRect(0,0,y,L);for(let W=0;W<6;W++)for(let nt=0;nt<14;nt++){let j=Math.random();M.fillStyle=j<F?["#ffe08a","#ffc72c","#9fe0ff","#ffd0f0"][Math.random()*4|0]:"rgba(15,6,45,.8)",M.fillRect(12+W*41,10+nt*36,27,22)}}),g=(F,at)=>{let M=m(F,at);return new xn({map:M,emissive:"#fff",emissiveMap:M,emissiveIntensity:.28,roughness:.9,envMapIntensity:.45})},_=fr(1024,512,(F,at,M)=>{F.fillStyle="#4a3a86",F.fillRect(0,0,at,M);for(let y=0;y<18;y++)for(let L=0;L<6;L++)F.fillStyle=Math.random()<.55?"#ffd873":"#1d1244",F.fillRect(16+y*56,24+L*82,36,50)});_.wrapT=ms,_.repeat.set(1,4);let p=new xn({map:_,emissive:"#fff",emissiveMap:_,emissiveIntensity:.32,roughness:.8});i(ci(l*2-.5,44,h*2-.5),p,0,-22.4,0,!1);let u=[g(.3,"#33246c"),g(.26,"#4a2874"),g(.3,"#283272"),g(.24,"#612864")],v=Rn("#3c2d70",.9),x=[[],[],[],[]],S=7,C=()=>(S=S*16807%2147483647)/2147483647;for(let F=-8;F<=8;F++)for(let at=-9;at<=3;at++){let M=F*11+C()*3,y=at*11+C()*3;if(Math.abs(M)<16&&y>-15&&y<12)continue;let L=Math.max(0,-y-24)/70,W=-13+C()*9+L*(10+C()*26)*(Math.abs(F)<2?.6:1);x[(F+at*3+40)%4].push([M,W,y,6+C()*2.6])}let R=new Yt;x.forEach((F,at)=>{let M=new Qs(ci(1,1,1),[u[at],u[at],v,v,u[at],u[at]],F.length);F.forEach(([y,L,W,nt],j)=>{R.makeScale(nt,46,nt),R.setPosition(y,L-23,W),M.setMatrixAt(j,R)}),M.frustumCulled=!1,e.add(M)}),i(new wn(400,400).rotateX(-Math.PI/2),new Ve({color:"#b0407f"}),0,-44,0,!1);let A=ye.x*2+.6,q=ye.z1-ye.z0+.5,E=(ye.z0+ye.z1)/2;i(ci(A,.4,q),Rn("#ff3b4d",.5),0,ye.y-.2,E),i(ci(A-.4,40,q-.3),p,0,ye.y-20.4,E,!1);let T=fr(2048,300,(F,at,M)=>{F.fillStyle="#24124f",F.fillRect(0,0,at,M),F.strokeStyle="#ffc72c",F.lineWidth=14,F.strokeRect(14,14,at-28,M-28),F.font="italic 800 190px Mont, sans-serif",F.textAlign="center",F.textBaseline="middle",F.fillStyle="#ffc72c",F.fillText("FELIZ ANO NOVO  2027",at/2,M/2+10)}),k=new xn({map:T,emissive:"#fff",emissiveMap:T,emissiveIntensity:.9}),rt=Rn("#2a1a5a");i(ci(14,2.05,.25),[rt,rt,rt,rt,k,rt],0,4.4,ye.z0-.5,!1);for(let F of[-5.5,5.5])i(ci(.3,3.6,.3),rt,F,2.2,ye.z0-.5,!1);let ht=new Qt(new Aa(5,40),new Ve({color:ur("#fff3cf").multiplyScalar(1.3),fog:!1}));ht.position.set(34,26,-120),e.add(ht);let D=[...Array(14)].map(()=>{let F=new Qt(new An(.17,14,10),Rn("#ff2b2b",.35));return F.castShadow=!0,F.visible=!1,e.add(F),F}),V=[...Array(3)].map(()=>{let F=new Qt(new Es(.8,1,56).rotateX(-Math.PI/2),new Ve({color:"#fff3c0",transparent:!0,depthWrite:!1}));return F.visible=!1,F.userData.t=9,e.add(F),F}),$=0,G=300,H=new Qs(new wn(.17,.11),new Ve({side:an}),G),J=[...Array(G)].map(()=>({t:99})),Q=["#ff3b4d","#ffc72c","#6a3fff","#00bfff","#7ccf1c","#ffffff"];H.frustumCulled=!1,H.visible=!1;for(let F=0;F<G;F++)H.setColorAt(F,ur(Q[F%6]));e.add(H);let it=360,N=new Float32Array(it*3).fill(-999),I=new Float32Array(it*3),z=new Se;z.setAttribute("position",new ce(N,3)),z.setAttribute("color",new ce(I,3));let O=new Ma(z,new tr({size:.8,vertexColors:!0,transparent:!0,depthWrite:!1,blending:Qr,fog:!1}));O.frustumCulled=!1,e.add(O);let st=[...Array(it)].map(()=>[0,0,0]),et=Array(6).fill(9),ot=0,pt=3,dt=0,Et=()=>{let F=ot++%6,at=ur(Q[Math.random()*5|0]),M=(Math.random()-.5)*80,y=14+Math.random()*16,L=-70-Math.random()*25;et[F]=0;for(let W=F*60;W<F*60+60;W++){let nt=Math.random()*6.283,j=Math.acos(2*Math.random()-1),xt=8+Math.random()*2;st[W]=[Math.sin(j)*Math.cos(nt)*xt,Math.cos(j)*xt,Math.sin(j)*Math.sin(nt)*xt],N.set([M,y,L],W*3),I.set([at.r*1.8,at.g*1.8,at.b*1.8],W*3)}z.attributes.color.needsUpdate=!0},w=new xs,ct=new nn,Z=new P,lt=new P,K=0;return{sunDir:n,cor:{con:1.06,sat:1.16,som:[.98,.94,1.07],luz:[1.03,1,.98]},sol:{cor:ur("#ffe9cf"),vol:0,esp:0},treme(F){K=Math.max(K,F)},get trem(){return K},festa(F){dt=F},onda(F,at,M){let y=V[$++%3];y.position.set(F,.04,at),y.userData.t=0,y.userData.r=M},confete(F,at){H.visible=!0,J.forEach((M,y)=>{M.t=-Math.random()*.5,M.p=[F+(Math.random()-.5)*6,1.5,at+(Math.random()-.5)*5],M.v=[(Math.random()-.5)*11,8+Math.random()*7,(Math.random()-.5)*9],M.r=Math.random()*9})},update(F,at,M){K=Math.max(0,K-F*2.4);let y=M?M.tomates:[];D.forEach((L,W)=>{let nt=y[W];L.visible=!!nt,nt&&L.position.set(nt.x,nt.y,nt.z)});for(let L of V){let W=L.userData;W.t+=F;let nt=W.t/.5;L.visible=nt<1,nt<1&&(L.scale.setScalar(.4+W.r*(1-(1-nt)*(1-nt))),L.material.opacity=(1-nt)*.85)}if(dt=Math.max(0,dt-F),pt-=F,pt<0&&(Et(),pt=dt>0?.35:3+Math.random()*4),et.forEach((L,W)=>{if(L>2.2)return;et[W]+=F;let nt=Math.exp(-1.4*F);for(let j=W*60;j<W*60+60;j++){let xt=st[j];if(xt[0]*=nt,xt[1]=xt[1]*nt-2.2*F,xt[2]*=nt,N[j*3]+=xt[0]*F,N[j*3+1]+=xt[1]*F,N[j*3+2]+=xt[2]*F,et[W]>1.2){let _t=Math.exp(-3*F);I[j*3]*=_t,I[j*3+1]*=_t,I[j*3+2]*=_t}}if(et[W]>2.2)for(let j=W*60;j<W*60+60;j++)N[j*3+1]=-999}),z.attributes.position.needsUpdate=z.attributes.color.needsUpdate=!0,H.visible){let L=!1;J.forEach((W,nt)=>{W.t+=F;let j=W.t;if(j>0&&j<5){L=!0;let xt=1-Math.exp(-j*1.5);lt.set(W.p[0]+W.v[0]*xt*.67,W.p[1]+W.v[1]*xt*.67-j*1.4,W.p[2]+W.v[2]*xt*.67),w.set(j*5+W.r,j*3+W.r,0),Z.setScalar(1)}else Z.setScalar(0),L=L||j<=0;R.compose(lt,ct.setFromEuler(w),Z),H.setMatrixAt(nt,R)}),H.instanceMatrix.needsUpdate=!0,L||(H.visible=!1)}}}}var Yn=(s=0,t=0,e=0)=>new P(s,t,e),Nu=Yn(0,1,0),zu=(s,t,e)=>s<t?t:s>e?e:s,Cs=1.06,el={},Za=s=>s+"-leve";function B_(s){if(el[s])return el[s];let t=Ii[Za(s)]||Ii[s],e=t.tor,n=e.attributes.position.array,i=e.attributes.cor.array,r=e.index.array,o=[],a=h=>{let f={},d=null;for(let m=0;m<n.length/3;m++)if(h(n[m*3+1],n[m*3+2])){let g=[0,1,2].map(p=>i[m*4+p]>>4).join(),_=f[g]||(f[g]=[0,0,0,0]);_[0]++;for(let p=0;p<3;p++)_[p+1]+=i[m*4+p];(!d||_[0]>d[0])&&(d=_)}return d?new Rt().setRGB(d[1]/d[0]/255,d[2]/d[0]/255,d[3]/d[0]/255,he):new Rt("#2a2440")};for(let h=0;h<r.length;h+=3){let f=(n[r[h]*3+1]+n[r[h+1]*3+1]+n[r[h+2]*3+1])/3;!((n[r[h]*3+2]+n[r[h+1]*3+2]+n[r[h+2]*3+2])/3>.12&&f<.17)&&f>-.14&&o.push(r[h],r[h+1],r[h+2])}let c=e.clone();c.setIndex(o);let l=h=>{let f=t[h].attributes.position.array,d=Yn(),m=0;for(let g=0;g<f.length;g+=3)f[g+2]>.46&&(d.x+=f[g],d.y+=f[g+1],d.z+=f[g+2],m++);return d.multiplyScalar(1/Math.max(1,m))};return el[s]={G:t,tor:c,calca:a((h,f)=>f>.16&&f<.42&&h<.17),bota:a((h,f)=>f>.56&&h<.17),mL:l("aL"),mR:l("aR")}}var k_=(()=>{let s=new ir;for(let t=0;t<10;t++){let e=t/10*Math.PI*2+Math.PI/2,n=t%2?.038:.085;s[t?"lineTo":"moveTo"](Math.cos(e)*n,Math.sin(e)*n)}return new Ra(s,{depth:.02,bevelEnabled:!1})})(),H_=new Ve({color:new Rt("#ffd23c").multiplyScalar(1.6)});function Fu(s){let t=B_(s),e=t.G,n=Qc(!1),i=Qc(!0),r=new ln,o=new xn({color:t.calca,roughness:.75}),a=new xn({color:t.bota,roughness:.5}),c=(G,H,J,Q=n)=>{let it=new Qt(G||Ha,Q);return it.castShadow=it.receiveShadow=!0,it.frustumCulled=!1,it.position.set(...J),H.add(it),it},l=c(t.tor,r,[0,0,0]);l.scale.setScalar(Cs);let h=c(e.head,r,[0,0,0]);h.scale.setScalar(Cs);let f=c(e.olho,h,[0,0,0]),d=c(e.pisca,h,[0,0,0]);e.capa&&c(e.capa,l,[0,.46,-.12],i);let m=[[e.aL,t.mL,1,We],[e.aR,t.mR,-1,zi]].map(([G,H,J,Q])=>({o:c(G,l,[J*.215,.38,.02]),om:Yn(J*.215,.38,.02),h:H.clone().normalize(),L:H.length(),k:Q}));c(new An(1,24,16),l,[0,-.03,0],o).scale.set(.225,.16,.19),c(new Ca(.2,.036,10,32).rotateX(Math.PI/2).scale(1,1,.84),l,[0,.035,0],a);let _=G=>{let H=new wa(G,1,6,14);return H.userData.r=G,H},p=[[1,Ui],[-1,Ni]].map(([G,H])=>({s:G,k:H,a:c(_(.09),r,[0,0,0],o),b:c(_(.078),r,[0,0,0],o),p:c(new An(1,20,14),r,[0,0,0],a)}));for(let G of p)G.p.scale.set(.1,.072,.165);let u=new ln;for(let G=0;G<4;G++){let H=new Qt(k_,H_);H.position.set(Math.cos(G*1.571)*.34,0,Math.sin(G*1.571)*.34),u.add(H)}u.visible=!1,r.add(u);let v=(G,H,J)=>{let Q=J.clone().sub(H),it=Q.length()||.001;G.position.copy(H).addScaledVector(Q,.5),G.quaternion.setFromUnitVectors(Nu,Q.multiplyScalar(1/it)),G.scale.set(1,it/(1+2*G.geometry.userData.r)*1.18,1)},x=G=>Yn(T.p[G].x,T.p[G].y,T.p[G].z),S=Yn(0,0,1),C=Yn(),R=new Yt,A=new nn,q=new nn,E=new ka(150,7),T=null,k=Math.random()*9,rt=2,ht=0,D=!0,V=(G,H,J,Q)=>{C.crossVectors(H,J).normalize();let it=Yn().crossVectors(C,H);R.makeBasis(C,H,it),A.setFromRotationMatrix(R),Q>=1?G.quaternion.copy(A):G.quaternion.slerp(A,Q)};function $(G,H,J=0){G=Math.min(G,.05),k+=G,T=H;let Q=x(Tt),it=x(Zt),N=x($e),I=it.clone().sub(Q),z=I.length()||.001;I.multiplyScalar(1/z);let O=1-Math.exp(-22*H.firme*G);S.lerp(Yn(Math.sin(H.rumo),0,Math.cos(H.rumo)),D?1:O),S.addScaledVector(I,-S.dot(I)),S.lengthSq()<.01&&S.set(I.y,-I.x,.1),S.normalize(),D=!1,l.position.copy(Q);let st=zu(z/.38,.86,1.14);l.scale.set(Cs/Math.sqrt(st),Cs*st,Cs/Math.sqrt(st)),V(l,I,S,1),l.updateMatrix();let et=Q.clone().addScaledVector(I,.51*Cs*st),ot=N.clone().sub(et).normalize(),pt=H.p[$e];E.passo(0,G),h.position.copy(et),V(h,ot,S,1-Math.exp(-26*G));let dt=l.matrix.clone().invert();for(let w of m){let ct=x(w.k).applyMatrix4(dt).sub(w.om),Z=ct.length()||.001;J>0&&ct.set(w.om.x*1.1,1,.12+Math.sin(k*10+w.k)*.12),w.o.quaternion.setFromUnitVectors(w.h,ct.normalize()),w.o.scale.setScalar(zu(Z/w.L,.82,1.5))}q.copy(l.quaternion);for(let w of p){let ct=Yn(w.s*.11,-.06,0).applyQuaternion(q).add(Q),Z=x(w.k),lt=ct.distanceTo(Z),K=ct.clone().lerp(Z,.5);K.addScaledVector(S,Math.sqrt(Math.max(.003,.3*.3-lt*lt/4))),v(w.a,ct,K),v(w.b,K,Z),w.p.position.copy(Z).addScaledVector(S,.055),w.p.position.y-=.03*H.firme;let F=H.firme>.5?Nu:Z.clone().sub(K).normalize().negate();V(w.p,F,Math.abs(F.dot(S))>.95?I:S,.4)}let Et=H.apaga>0&&H.vivo;u.visible=Et,Et&&(u.position.copy(N),u.position.y+=.5,u.rotation.y=k*4.5,u.children.forEach((w,ct)=>{w.rotation.y=-k*4.5,w.position.y=Math.sin(k*6+ct*2)*.05})),rt-=G,rt<-.12&&(rt=1.6+Math.random()*3.4),d.visible=rt<0||H.apaga>0||H.tonto>.1,f.visible=!d.visible,ht=Math.max(0,ht-G*4);for(let w of[n,i]){let ct=w.userData.u;ct.uT.value=k,ct.uFlash.value=ht,ct.uV.value=.8}}return{grupo:r,update:$,golpe(){ht=.55},dispose(){[n,i,o,a].forEach(G=>G.dispose()),r.removeFromParent()}}}var Zn={fx:{count:[.3,.77],go:[1.13,1.35],boost:[2.54,1.5],mini1:[4.0999,.85],mini2:[5.0099,.85],mini3:[5.9199,.85],hop:[6.8298,.16],land:[7.0498,.34],bump:[7.4498,.28],hit:[7.7898,1.3],box:[9.1498,.9],roll:[10.1098,1.3],itemready:[11.4698,.75],throw:[12.2798,.34],coco:[12.6798,.42],chinelo:[13.1598,.7],jaca:[13.9198,.5],splash:[14.4798,.7],shield:[15.2398,1.05],shieldbreak:[16.3497,.95],pamonha:[17.3597,1.65],apagao:[19.0697,1.75],frevo:[20.8796,1.3],lap:[22.2396,.95],final:[23.2496,1.45],finish:[24.7595,2.25],click:[27.0695,.06],join:[27.1895,.77],ready:[28.0195,.75],place_up:[28.8295,.26],place_down:[29.1495,.28],_larga:[29.4895,.7],_folego:[30.2495,.6]},laco:{rolar:[30.9695,3.2],aco:[34.4695,2.6],vento:[37.3695,3.6],terra:[41.2695,2.4],raspa:[43.9695,2.2]},marca:.1,musica:{menu:57.6,results:32.54238095238095,orla:60.95238095238095,arraial:59.07691609977324,mata:67.3684126984127,marginal:59.07691609977324},pad:.15,v:"14e8b602"};var V_="/ladeira/som/",G_=s=>V_+s+".mp3?v="+Zn.v,W_={hit:1,boost:.95,go:.95,final:.85,finish:.9,pamonha:.95,apagao:.9,roll:.6,click:.6,hop:.7,place_up:.7,place_down:.6},nl={hit:[.4,.35],boost:[.6,.45],go:[.5,.5],count:[.7,.3],final:[.4,1],finish:[.35,1.5],pamonha:[.45,.8],apagao:[.35,1.1],shieldbreak:[.6,.3]},q_={count:1,go:1,final:1,finish:1,lap:1,frevo:1,join:1,ready:1,place_up:1,place_down:1},X_=.44,Y_=.9,Z_=.72,$_=14,J_=4,Cn=(s,t,e)=>s<t?t:s>e?e:s,Ps=(s,t)=>typeof s=="number"&&s===s?s:t;function Ou(s={}){let t=typeof window!="undefined"&&(window.AudioContext||window.webkitAudioContext),e=null,n=!1,i,r,o,a,c,l,h=.9,f=null,d=0,m=null,g=null,_=!1,p=0,u=0,v=1,x=[],S=[],C={},R=[],A=()=>e.currentTime,q=()=>!!e&&e.state==="running",E=(N,I)=>{let z=e.createGain();return z.gain.value=I,z.connect(N),z},T=()=>{let N=it.ready?"running":"blocked";if(N!==T.s){T.s=N;for(let I of x)try{I(N)}catch(z){}}};function k(){if(e)return!0;if(n)return!1;try{e=s.ctx||new t,i=e.createGain(),i.gain.value=h;let N=e.createDynamicsCompressor();N.threshold.value=-9,N.knee.value=8,N.ratio.value=6,N.attack.value=.004,N.release.value=.18,r=E(e.destination,.7),i.connect(N),N.connect(r),a=E(i,1),o=E(a,X_),c=E(i,Y_),l=E(i,Z_),e.onstatechange=()=>{T(),q()&&D()}}catch(N){return n=!0,e=null,!1}return rt("fx",N=>{f=N;let I=N.getChannelData(0),z=Math.min(I.length,N.sampleRate*.28|0),O=0,st=0;for(let et=0;et<z;et++)Math.abs(I[et])>st&&(st=Math.abs(I[et]),O=et);d=st>.1?O/N.sampleRate-Zn.marca:0}),!0}function rt(N,I,z,O=0){let st=()=>{O<2?setTimeout(()=>rt(N,I,z,O+1),3e3*(O+1)):z&&z()};try{let et=new XMLHttpRequest;et.open("GET",G_(N)),et.responseType="arraybuffer",et.onerror=st,et.onload=()=>{if(et.status!==200||!et.response)return st();let ot;try{ot=e.decodeAudioData(et.response,I,st)}catch(pt){return st()}ot&&ot.catch&&ot.catch(()=>{})},et.send()}catch(et){st()}}function ht(N){if(!g)return;let I=g;g=null,I.g.gain.cancelScheduledValues(A()),I.g.gain.setTargetAtTime(0,A(),N/3);try{I.s.stop(A()+N*1.6)}catch(z){}I.s.onended=()=>{I.s.disconnect(),I.g.disconnect(),I.s.buffer=null}}function D(){if(!e||g&&g.id===m)return;ht(.6);let N=m;if(!N||!Zn.musica[N]||D.busy===N)return;let I=++p;D.busy=N,rt(N,z=>{if(I!==p||(D.busy=null,m!==N))return;let O=e.createBufferSource(),st=E(o,0),et=Zn.pad,ot=A()+.03;O.buffer=z,O.loop=!0,O.loopStart=et,O.loopEnd=et+Zn.musica[N],O.playbackRate.value=_?1.1:1,O.connect(st),st.gain.setValueAtTime(0,ot),st.gain.linearRampToValueAtTime(1,ot+.12),O.start(ot,et),g={id:N,s:O,g:st}},()=>{I===p&&(D.busy=null)})}function V(N,I){let z=A();if(z<u&&N>v)return;v=N,u=z+I;let O=a.gain;O.cancelScheduledValues(z),O.setTargetAtTime(N,z,.02),O.setTargetAtTime(1,z+I,.22)}function $(N,I,z,O){let st=Zn.fx[N];if(!f||!st)return;let et=A();if(C[N]!==void 0&&et-C[N]<.06)return;if(C[N]=et,S.length>=$_){let w=S.shift();w.g.gain.setTargetAtTime(0,et,.015);try{w.s.stop(et+.08)}catch(ct){}}let ot=e.createBufferSource(),pt=E(c,I);ot.buffer=f,ot.playbackRate.value=O;let dt=ot;z&&e.createStereoPanner&&(dt=e.createStereoPanner(),dt.pan.value=Cn(z,-1,1),ot.connect(dt)),dt.connect(pt),ot.start(et,st[0]+d,st[1]);let Et={s:ot,g:pt};S.push(Et),ot.onended=()=>{let w=S.indexOf(Et);w>=0&&S.splice(w,1),ot.disconnect(),dt!==ot&&dt.disconnect(),pt.disconnect()}}function G(N,I,z,O,st,et){let ot=N.l[I],pt=A();if(!ot){if(z<.004)return;let dt=Zn.laco[I];ot=N.l[I]={s:e.createBufferSource(),g:E(I==="raspa"?N.p:N.f,0),quiet:0},ot.s.buffer=f,ot.s.loop=!0,ot.s.loopStart=dt[0]+.06+d,ot.s.loopEnd=ot.s.loopStart+dt[1],ot.s.playbackRate.value=O,ot.s.connect(ot.g),ot.s.start(pt,ot.s.loopStart+dt[1]*(et*.29%1))}ot.g.gain.setTargetAtTime(z,pt,st),ot.s.playbackRate.setTargetAtTime(O,pt,.07),z>=.004?ot.quiet=0:ot.quiet?pt-ot.quiet>1.5&&(H(ot,0),N.l[I]=null):ot.quiet=pt}function H(N,I){try{N.s.stop(A()+I)}catch(z){}N.s.onended=()=>{N.s.disconnect(),N.g.disconnect()}}function J(N,I){let z=R[N];if(!I){if(!z)return;R[N]=null,z.p.gain.cancelScheduledValues(A()),z.p.gain.setTargetAtTime(0,A(),.07);for(let W in z.l)z.l[W]&&H(z.l[W],.5);setTimeout(()=>{z.p.disconnect(),z.f.disconnect()},700);return}if(!f||!q())return;let O=A(),st=Cn(Ps(I.speedN,0),0,1.6),et=Math.min(1,st),ot=0;for(let W of R)W&&ot++;if(!z){if(ot>=J_)return;ot++,z=R[N]={p:E(l,1),f:e.createBiquadFilter(),l:{},at:0,v:st,acc:0,air:!1,go:0,br:0,still:st<.05},z.f.type="lowpass",z.f.Q.value=.4,z.f.frequency.value=600,z.f.connect(z.p)}let pt=O-z.at;if(pt<.045)return;z.at=O;let dt=pt<.5?(st-z.v)/pt:0;z.acc+=(Cn(dt*2.2,-1,1)-z.acc)*.3;let Et=I.throttle===void 0?z.acc>.08?1:0:Cn(I.throttle,0,1),w=Cn(Math.max(0,z.acc)*.75+Et*.25*(1-et),0,1),ct=Math.pow(ot,-.6),Z=Cn(I.level|0,0,3),lt=Cn(Ps(I.slope,0),-1,1),K=!!I.air,F=!!I.off&&!K;st<.04?z.still=!0:z.still&&st>.06&&Et>.3&&(z.still=!1,O-z.go>2.5&&(z.go=O,$("_larga",.75*ct,0,.97+Math.random()*.06))),z.v<.72&&st>=.72&&O-z.br>4&&!K&&(z.br=O,$("_folego",.6*ct,0,1)),z.v=st;let at=K||st<.015?0:(.2+.55*Math.pow(et,.6)+.22*w)*(F?.45:1)*ct,M=K||F?0:(Math.pow(et,1.5)*.5+w*.14)*(I.boost?1.15:1)*ct,y=.55+.85*Math.pow(et,.85)+Math.max(0,st-1)*.35+w*.1+(I.boost?.12:0)+N*.017,L=K?.03:.07;G(z,"rolar",at,y,L,N),G(z,"aco",M,y*.98,L,N),G(z,"terra",F?(.18+1*Math.min(1,et*1.4))*ct*(st<.03?0:1):0,.7+.45*et,.04,N),G(z,"vento",(et*et*.3+(I.boost?.28:0)+(K?.16+.2*et:0)+Math.max(0,-lt)*et*.1)*ct,.7+.5*et+(I.boost?.2:0)+(K?.12:0),.1,N),G(z,"raspa",I.drift&&!K?(.42+.07*Z)*(F?.5:1)*ct:0,[.88,1,1.14,1.3][Z]+et*.06,.05,N),z.f.frequency.setTargetAtTime(Cn(650+4200*Math.pow(et,1.4)+w*900+(I.boost?2200:0)+(K?900:0),500,8500),O,.08)}function Q(){if(k()){if(e.state!=="running"&&e.resume)try{let N=e.resume();N&&N.then&&N.then(T,()=>{})}catch(N){}T(),D()}}let it={unlock:Q,tryUnlock:Q,music(N){N=N||null,!(N===m&&(g||!e||D.busy===N))&&(m=N,_=!1,D.busy!==N&&(p++,D.busy=null),e&&D())},finalLap(N){_=!!N,g&&g.s.playbackRate.setTargetAtTime(_?1.1:1,A(),.25)},sfx(N,I={}){if(!q()||N[0]==="_")return;let z=Cn(Ps(I.vol,1),0,1.5);$(N,z*(W_[N]||.8),Ps(I.pan,0),Ps(I.rate,1)*(q_[N]?1:.955+Math.random()*.09)),nl[N]&&z>.35&&f&&V(1-(1-nl[N][0])*Math.min(1,z),nl[N][1])},engine:J,setVolume(N){h=Cn(Ps(N,.9),0,1),e&&i.gain.setTargetAtTime(h,A(),.03)},onState(N){return x.push(N),()=>{let I=x.indexOf(N);I>=0&&x.splice(I,1)}},get ready(){return q()},get blocked(){return!n&&!!(t||s.ctx)&&!q()},get _dbg(){return{ctx:e,out:r,duck:a,fx:!!f,off:d,live:S.length,cur:g&&g.id,eng:R.map(N=>N&&Object.keys(N.l).filter(I=>N.l[I]))}},_names:Object.keys(Zn.fx).filter(N=>N[0]!=="_")};return it}function Bu(){let s=window.AudioContext||window.webkitAudioContext,t=new s,e=Ou({ctx:t}),n=t.createGain();n.gain.value=.85,n.connect(t.destination);let i=t.sampleRate,r=t.createBuffer(1,i*2,i),o=r.getChannelData(0);for(let d=0;d<o.length;d++)o[d]=Math.random()*2-1;let a=()=>t.state==="running",c=(d,m=n)=>{let g=t.createGain();return g.gain.value=d,g.connect(m),g},l=()=>.92+Math.random()*.16,h=(d,m,g,_="sine",p=1,u=0)=>{let v=t.currentTime+u,x=t.createOscillator(),S=c(0);x.type=_,x.frequency.setValueAtTime(d,v),x.frequency.exponentialRampToValueAtTime(d*p,v+m),S.gain.setValueAtTime(0,t.currentTime),S.gain.setValueAtTime(g,v),S.gain.exponentialRampToValueAtTime(8e-4,v+m),x.connect(S),x.start(v),x.stop(v+m+.02)},f=(d,m,g,_,p="bandpass")=>{let u=t.currentTime,v=t.createBufferSource(),x=t.createBiquadFilter(),S=c(0);v.buffer=r,x.type=p,x.frequency.value=d,x.Q.value=m,S.gain.setValueAtTime(_,u),S.gain.exponentialRampToValueAtTime(8e-4,u+g),v.connect(x),x.connect(S),v.start(u,Math.random()),v.stop(u+g+.02)};return{destrava(){e.unlock()},musica(d){e.music(d)},vinheta(d,m){e.sfx(d,m)},bip(){a()&&h(990,.1,.22,"square")},pisao(){a()&&(h(85,.55,1,"sine",.35),f(260,.6,.4,.9),f(1200,.7,.12,.4))},passo(){a()&&(h(62,.16,.5,"sine",.5),f(180,.7,.08,.25))},tomate(){a()&&(f(1700,.8,.1,.45),h(240*l(),.1,.3,"sine",.4))},tombo(){a()&&(h(330,.7,.35,"triangle",.25),setTimeout(()=>{h(70,.6,1,"sine",.4),f(300,.6,.45,.9)},420))},cresce(){a()&&[130,164,196,261,329].forEach((d,m)=>h(d,.35,.28,"square",1.5,m*.1))},ganha(){a()&&[392,523,659,784,1047].forEach((d,m)=>{h(d,.3,.2,"triangle",1,m*.09),h(d/2,.3,.16,"square",1,m*.09)})},vento(){a()&&f(1100*l(),1.4,.13,.16)},soco(d){a()&&(h(190*l(),.16,.75,"sine",.35),f(900*l(),.7,.09,.5+d*.3),f(2800,.8,.03,.3))},ko(){a()&&(h(120,.4,.9,"sine",.3),f(500,.5,.3,.6),[0,.09,.18].forEach((d,m)=>h(1500-m*260,.16,.12,"triangle",.8,d)))},pulo(){a()&&h(260*l(),.14,.2,"triangle",1.9)},pega(){a()&&(h(420*l(),.06,.18,"square",.7),f(1500,1,.05,.2))},cai(){a()&&h(900,.75,.3,"triangle",.16)},joga(){a()&&(f(700,1,.3,.4),h(300,.25,.3,"triangle",2.1))},placa(){a()&&[0,.22,.44,.66].forEach(d=>h(880,.13,.2,"square",1,d))},placada(){a()&&(h(310,.7,.5,"triangle",.96),h(473,.5,.3,"triangle",.97),f(1900,.6,.2,.7))},get pronto(){return a()}}}var eo=new URLSearchParams(location.search),yn=(s,t,e)=>s<t?t:s>e?e:s,ro=(s,t,e)=>new P(s,t,e),Is=s=>String(s).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),cl=["#ff3b4d","#38b6ff","#a4e33c","#ffc72c","#ff7ad9","#a884ff","#ff9a3c","#3fe0c0","#ffffff","#d9a066"],Vu=10,K_=document.getElementById("gl"),we=new Js({canvas:K_,antialias:!1,powerPreference:"high-performance"});we.toneMapping=Vc;we.toneMappingExposure=1.05;we.setPixelRatio(1);we.autoClear=!1;Jc();we.shadowMap.enabled=!0;we.shadowMap.type=Ua;var ja=new Ba(we),no=new qn,Oi=Au(),ae=Bu(),Te=new Ne(30,16/9,1,420),li=ro(0,1,0),$a=26,ui=2,pr=1080,Pn=2,Mn=2,Je=null,ge=new Map,_e="sala",Mt=null,Jt=[],fi=[],Ln=0,xr=0,ll=0,Ja=0,j_=null,_r=yn(+(localStorage.getItem("gi_total")||5),3,Vu),Q_=()=>{let s=new Set([...ge.values()].map(t=>t.char));return(ws.find(t=>!s.has(t.id))||ws[0]).id},Gu=document.getElementById("ui");Gu.innerHTML=`<div class="sala"><div class="tit"><b>Gigante!</b><small>Derrubem o gigante do pr\xE9dio</small></div><div class="ent"><h2>Aponte a c\xE2mera</h2><div class="qr"></div><p class="url"></p><div class="cod"></div></div><div class="nv"></div><div class="pes"></div><div class="rod">Enter: jogar \xB7 setas: completar com rob\xF4s \xB7 Esc: voltar ao menu</div></div>
<div class="jg"><div class="nms"></div><div class="topo"><img alt=""><div><b></b><span class="bar"><i></i></span><small>Cansa\xE7o: quanto mais cheio, mais longe ele voa</small></div><em></em></div><div class="pls"></div><div class="gr"></div></div><div class="fim"></div><div class="esp">Fermentando o gigante\u2026</div>`;var Ae=s=>Gu.querySelector(s),hl=s=>{Ae(".sala").classList.toggle("on",s==="sala"),Ae(".jg").classList.toggle("on",s==="jogo"),Ae(".fim").classList.toggle("on",s==="fim")},Wu=()=>Math.max(3,_r,ge.size);function Bi(){let s=Wu(),t=s-ge.size;Ae(".nv").innerHTML=`<span>\u2039</span><b>${t>0?s+" na partida":"Sem rob\xF4s"}</b><span>\u203A</span><small>${t<=0?ge.size+" pessoas":t===1?"1 rob\xF4 completa":t+" rob\xF4s completam"}${ge.size<3?" (m\xEDnimo de 3)":""}</small>`,Ae(".pes").classList.toggle("mt",ge.size>8),Ae(".pes").innerHTML=ge.size?[...ge.values()].map((e,n)=>`<div class="ps ${e.on?"":"off"}" style="border-color:${cl[n%10]}"><img src="${Va(e.char)}"><b>${Is(e.name)}</b></div>`).join(""):'<div class="vaz">Entre pelo celular, de 1 a 10 pessoas. Toda rodada algu\xE9m vira gigante: ele tenta jogar todo mundo do pr\xE9dio, e a turma tenta jogar ele.</div>'}var rl="";function qu(){if(!Mt)return;let s=Mt.b.map((t,e)=>[e===Mt.gig,t.vidas,t.pts,t.fora].join()).join("|");s!==rl&&(rl=s,Ae(".pls").classList.toggle("mt",Jt.length>7),Ae(".pls").innerHTML=Jt.map((t,e)=>{let n=Mt.b[e],i=e===Mt.gig;return`<div class="pl ${i?"gi":n.vidas<=0?"fo":""}" style="--c:${t.cor}"><img src="${Va(t.char,1)}"><div><b>${Is(t.nome)}</b><span>${i?"Gigante":"\u2665".repeat(n.vidas)+"<s>"+"\u2665".repeat(Ya-n.vidas)+"</s>"}</span></div><em>${n.pts}</em></div>`}).join(""))}function tx(){let s=Mt.g,t=Jt[Mt.gig],e=Ae(".topo");e.dataset.i!==String(Mt.gig)&&(e.dataset.i=Mt.gig,e.querySelector("img").src=Va(t.char),e.querySelector("b").textContent=t.nome),e.querySelector("i").style.width=(Mt.cansa*100).toFixed(0)+"%",e.classList.toggle("quente",Mt.cansa>.7);let n=Math.ceil(Mt.relogio),i=`${n/60|0}:${String(n%60).padStart(2,"0")}`,r=e.querySelector("em");r.textContent!==i&&(r.textContent=i,r.className=n<=10?"fimzinho":"")}var mr=(s,t="",e="")=>{Ae(".gr").innerHTML=s?`<div class="${e}"><b>${s}</b>${t?`<small>${t}</small>`:""}</div>`:""},Xu=[];function ex(){Ae(".nms").innerHTML=Jt.map(s=>`<div style="--c:${s.cor}" class="${s.pid?"":"rb"}">${Is(s.nome)}</div>`).join(""),Xu=[...Ae(".nms").children]}var Ds="",Yu=s=>{let t=Mt.b[s];return s===Mt.gig?"gigante":t.fora||t.vidas<=0?"fora":Mt.presa&&Mt.presa.b===t?"preso":"pequeno"},nx=s=>{if(Ds)return Ds;let t=Yu(s);return Mt.fase==="abre"?t==="gigante"?"Voc\xEA \xE9 o gigante!":`${Jt[Mt.gig].nome} \xE9 o gigante!`:t==="fora"?"Jogue tomate para atrapalhar o gigante":t==="preso"?"Aperte r\xE1pido para escapar!":""},Us=()=>ge.forEach((s,t)=>{if(t==="kb")return;let e=_e==="sala"?-1:Jt.findIndex(i=>i.pid===t),n=e>=0;Oi.send(t,{k:"state",fase:_e==="sala"?"sala":"jogo",msg:n?nx(e):"",gente:[...ge.entries()].map(([i,r])=>({pid:i,char:r.char})),you:{char:s.char,cor:n?Jt[e].cor:cl[0],joga:n,papel:n?Yu(e):"",vidas:n?Math.max(0,Mt.b[e].vidas):0,pts:n?Mt.b[e].pts:0}})}),hi=(s,t)=>{let e=Jt[s];e&&e.pid&&e.pid!=="kb"&&Oi.send(e.pid,{k:"fx",t})};function ul(s,t){let e=ge.get(s);e||(e={name:t,char:Q_(),on:!0},ge.set(s,e),ae.vinheta("join")),e.name=t,e.n=-1,e.s=e.p=null,fl(),Bi(),Us()}function Zu(s){ge.delete(s);let t=Jt.findIndex(e=>e.pid===s);t>=0&&Mt&&(Jt[t]={...Jt[t],pid:null},Mt.b[t].bot=!0),Bi(),Us()}Oi.on("room",s=>{j_=s,Ae(".qr").innerHTML=s.qr,Ae(".url").textContent=s.urls[0].replace(/^https?:\/\//,""),Ae(".cod").innerHTML=[...s.code].map(t=>`<b>${t}</b>`).join("")});Oi.on("join",s=>ul(s.pid,s.name));Oi.on("leave",s=>Zu(s.pid));Oi.on("conn",s=>{let t=ge.get(s.pid);t&&(t.on=s.on,s.on||ix(s.pid),Bi())});var ix=s=>{let t=Jt.findIndex(e=>e.pid===s);t>=0&&Mt&&Object.assign(Mt.b[t].c,{x:0,z:0,agarra:0})};Oi.on("msg",(s,t)=>{let e=ge.get(s);if(e)if(t.k==="c"){if(!(t.n>e.n))return;e.n=t.n;let n=yn(+t.x||0,-1,1),i=yn(+t.y||0,-1,1),r=t.s|0,o=t.p|0,a=_e==="jogo"?Jt.findIndex(c=>c.pid===s):-1;if(a>=0&&Mt){let c=Mt.b[a];c.c.x=n,c.c.z=i,c.c.agarra=t.a?1:0,e.s!==null&&r>e.s&&(c.soco=.22),e.p!==null&&o>e.p&&(c.pulo=.16)}e.s=r,e.p=o}else t.k==="char"?ws.some(n=>n.id===t.id)&&![...ge.entries()].some(([n,i])=>n!==s&&i.char===t.id)&&(e.char=t.id,ae.vinheta("click"),fl(),Bi(),Us()):t.k==="comecar"&&_e==="sala"&&dl()});var $u=s=>Lu(s),il=null;function fl(){let s=[...new Set([...ge.values()].map(t=>t.char))].filter(t=>!$u(t));s.length&&!il&&(il=jc(Za(s[0])).catch(()=>new Promise(t=>setTimeout(t,1200))).then(()=>{il=null,fl()}))}async function dl(){if(_e==="jogo"||Ja)return;Ja=1,ge.size||ul("kb","Voc\xEA");let s=[...ge.entries()].map(([i,r])=>({pid:i,nome:r.name,char:r.char})),t=new Set(s.map(i=>i.char)),e=ws.filter(i=>!t.has(i.id)).sort(()=>Math.random()-.5),n=Wu();for(;s.length<n;){let i=e.pop();s.push({pid:null,nome:i.name,char:i.id})}s.forEach((i,r)=>{i.cor=cl[r]}),Ae(".esp").style.display="block",ae.musica(null);try{await Promise.all(s.map(async i=>{for(let r=0;r<3&&!$u(i.char);r++)await jc(Za(i.char)).catch(o=>{if(r>1)throw o})}))}catch(i){Ja=0,Ae(".esp").style.display="none";return}Ja=0,Ae(".esp").style.display="none",Jt=s,fi.forEach(i=>i.dispose()),fi=Jt.map(i=>{let r=Fu(i.char);return rx(r,i.cor),no.add(r.grupo),r}),_e="jogo",xr=0,ex(),Mt=new Xa(Jt.map(i=>({bot:!i.pid})),(i,r)=>io.push([i,r])),qu(),hl("jogo"),ae.musica("arraial"),gx()}var sx=new Es(.36,.47,36).rotateX(-Math.PI/2);function rx(s,t){s.aro=new Qt(sx,new Ve({color:t,transparent:!0,opacity:.85,depthWrite:!1})),s.grupo.add(s.aro)}var io=[];function ax(){let s=0;for(;io.length;){let[t,e]=io.shift(),n=i=>Is(Jt[i].nome);if(t==="rodada")s=1,Ds="",rl="",fi.forEach((i,r)=>i.grupo.scale.setScalar(1)),so=0,Ju=e.quem,mr(n(e.quem),`\xE9 o gigante \xB7 rodada ${e.n} de ${e.de}`,"ab"),ae.cresce();else if(t==="luta"){s=1,mr("Valendo!","","go");let i=Mt;setTimeout(()=>{Mt===i&&Mt.fase==="luta"&&mr("")},900),ae.vinheta("go")}else if(t==="gesto")ae.vento();else if(t==="pulo")ae.pulo();else if(t==="agarrou")s=1,ae.pega(),hi(e.em,"pegaram");else if(t==="grudou"||t==="pendurou")ae.pega();else if(t==="jogou")s=1,ae.joga();else if(t==="escapou")s=1;else if(t==="soco")ae.soco(e.forte?1:.5),fi[e.quem].golpe(),hi(e.quem,"bateu"),hi(e.de,"bateu"),Ka(e,e.forte?"POU!":"PAF!",e.forte?1.1:.8);else if(t==="apanha")ae.soco(1),fi[e.quem].golpe(),hi(e.quem,e.ko?"ko":"apanhou"),hi(Mt.gig,"bateu"),Ka(e,e.ko?"KO!":"PLAFT!",e.ko?1.6:1.3),Je.treme(.3);else if(t==="pisao")ae.pisao(),Je.treme(1),Je.onda(e.x,e.z,2.9);else if(t==="tombo")ae.tombo(),Je.treme(.6),Ka(e,"CAIU!",1.9),xr=.35,hi(Mt.gig,"ko");else if(t==="perdeu")s=1,e.como==="queda"?ae.cai():ae.ko(),hi(e.quem,"ko");else if(t==="voltou"||t==="saiu")s=1;else if(t==="atirou")ae.vento();else if(t==="tomate")ae.tomate(),e.quem!==null&&Ka(e,"SPLASH!",1);else if(t==="conta")ae.bip();else if(t==="ponto"){s=1;let i=e.como==="gigante";xr=1,ae.ganha(),Je.treme(.7),i||Je.confete(0,0),Je.festa(3);let[r,o]=i?[`${n(e.quem)} venceu!`,"O gigante derrubou todo mundo: +3"]:e.como==="tempo"?["O tempo acabou!","A turma resistiu: +1 para cada um"]:["O gigante caiu!",e.ult!==null?`+1 para a turma e +1 para ${n(e.ult)}, no golpe final`:"+1 para cada um da turma"];mr(r,o,"ab"),Ds=i?`${Jt[e.quem].nome} venceu a rodada`:"A turma venceu a rodada!",Jt.forEach((a,c)=>{i===(c===e.quem)&&hi(c,"venceu")})}else t==="fim"&&(ox(e.quem),s=0)}if(Mt&&_e==="jogo"){let t=Mt.presa?Mt.presa.b.i:-1;t!==ku&&(ku=t,s=1)}s&&(qu(),Us())}var so=0,Ju=0,ku=-1;function ox(s){_e="fim",ll=Ln,Ds=`${Jt[s].nome} venceu!`,ae.musica("results"),Je.festa(12),Je.confete(0,0),Mt.gig=s,Mt.presa=null,Mt.tomates=[],Mt.emp={x:0,z:0};let t=0,e=Jt.length-1;Mt.b.forEach((i,r)=>{if(i.bot=!1,i.pega=[null,null],i.ancora=null,r===s)Mt._poe(i,0,0,-.6);else{let o=(t++-(e-1)/2)/Math.max(1,e);Mt._poe(i,o*9+Math.sign(o||1)*1.6,0,1.2-Math.abs(o)*1.6)}i.rumo=0,Object.assign(i,{fora:!1,volta:0,imune:0,dano:0,vidas:Ya}),Object.assign(i.c,{x:0,z:0,agarra:0})}),so=1,Ju=s,hl("fim");let n=Mt.ordemFinal();Ae(".fim").innerHTML=`<div class="cx" style="border-color:${Jt[s].cor}"><small>Maior de todos</small><b>${Is(Jt[s].nome)}</b><p>${n.slice(0,6).map((i,r)=>`<span style="--c:${Jt[i.i].cor}">${r+1}\xBA ${Is(Jt[i.i].nome)} <i>${i.pts}</i></span>`).join("")}</p></div>`,Us()}function ao(){_e="sala",Mt=null,Ds="",io.length=0,Jt=[],fi.forEach(s=>s.dispose()),fi=[],hl("sala"),mr(""),Bi(),ae.musica("menu"),Us()}var sl={};function cx(s){if(sl[s])return sl[s];let t=document.createElement("canvas");t.width=384,t.height=256;let e=t.getContext("2d");e.translate(192,128),e.beginPath();for(let i=0;i<28;i++){let r=i/28*6.283,o=i%2?.66:1;e[i?"lineTo":"moveTo"](Math.cos(r)*180*o,Math.sin(r)*118*o)}e.closePath(),e.fillStyle="#1a1033",e.fill(),e.scale(.88,.88),e.fillStyle=s==="KO!"?"#ff3b4d":s==="CAIU!"||s==="SPLASH!"?"#ff7a2f":"#ffc72c",e.fill(),e.rotate(-.12),e.font=`italic 800 ${s.length>7?54:s.length>5?66:98}px Mont, sans-serif`,e.textAlign="center",e.textBaseline="middle",e.lineJoin="round",e.lineWidth=20,e.strokeStyle="#1a1033",e.strokeText(s,0,6),e.fillStyle="#fff",e.fillText(s,0,6);let n=new Ss(t);return n.colorSpace=he,sl[s]=n}var pl=[...Array(6)].map(()=>{let s=new va(new Ks({transparent:!0,depthTest:!1,toneMapped:!1}));return s.visible=!1,s.renderOrder=9,s.userData.t=9,s}),ml=[...Array(40)].map(()=>{let s=new Qt(new An(.05,6,5),new Ve({color:new Rt("#ffe08a").multiplyScalar(1.8)}));return s.visible=!1,s.userData={t:9,v:ro(0,0,0)},s}),lx=0,hx=0;function Ka(s,t,e){let n=pl[lx++%6];n.material.map=cx(t),n.material.needsUpdate=!0,n.position.set(s.x,s.y+.45,s.z),n.userData={t:0,k:e};for(let i=0;i<6*e;i++){let r=ml[hx++%40];r.position.set(s.x,s.y,s.z),r.userData.t=0,r.userData.v.set(Math.random()-.5,Math.random()*.8,Math.random()-.5).multiplyScalar(6*e)}}function ux(s){for(let t of pl){let e=t.userData;e.t+=s;let n=e.t/.5;if(t.visible=n<1,n<1){let i=(n<.2?n/.2*1.15:1.15-Math.min(.15,(n-.2)*.5))*e.k;t.scale.set(1.05*i,.7*i,1),t.material.opacity=yn((1-n)*3,0,1),t.position.y+=s*.6}}for(let t of ml){let e=t.userData;e.t+=s,t.visible=e.t<.4,t.visible&&(t.position.addScaledVector(e.v,s),e.v.y-=14*s,t.scale.setScalar(1-e.t/.4))}}var fx=ro(0,.62,.8).normalize(),Ls=ro(0,0,0);function dx(s){if(Te.aspect=Pn/Mn,Te.clearViewOffset(),_e==="sala"||!Mt){let p=Math.sin(Ln*.12)*.3;Te.fov=34,Te.position.set(Math.sin(p)*20+2,8,Math.cos(p)*20),Te.lookAt(3,0,-4),$a=28,Te.updateProjectionMatrix(),Te.updateMatrixWorld();return}let t=Mt.g.p[Tt],e=yn(t.x*Dt,-10,10),n=yn(t.z*Dt,-6.5,6.5),i=e-2.4,r=e+2.4,o=n-1,a=n+1;Mt.b.forEach((p,u)=>{if(u===Mt.gig||!Jt[u].pid||p.fora||p.volta>0)return;let v=p.p[Tt];i=Math.min(i,v.x-1),r=Math.max(r,v.x+1),o=Math.min(o,v.z),a=Math.max(a,v.z)}),i=Math.max(i,-11),r=Math.min(r,11);let c=Math.tan(15*Math.PI/180)*2,l=yn((i+r)/2,-4.5,4.5),h=yn((o+a)/2,-2.6,2.2)*.7,f=yn(Math.max((r-i+2)/(c*Te.aspect),((a-o)*.65+7)/c),19,27),d=2.2,m=1.1;if(Mt.fase==="abre"){let p=Mt.ate-Mt.t;l=0,h=0,f=p>1.5?15:26,m=p>1.5?2:1}_e==="fim"&&(l=0,h=0,m=1.9,f=14,d=3);let g=1-Math.exp(-d*s);li.x+=(l-li.x)*g,li.z+=(h-li.z)*g,li.y+=(m-li.y)*g,$a+=(f-$a)*g;let _=Je.trem;Te.fov=30,Ls.copy(fx),_e==="fim"&&Ls.set(Math.sin((Ln-ll)*.4)*.3,.16,1).normalize(),Te.position.copy(li).addScaledVector(Ls,$a),Te.position.x+=Math.sin(Ln*71)*_*.16,Te.position.y+=Math.sin(Ln*83)*_*.16,Te.lookAt(li),_e==="fim"&&Te.setViewOffset(Pn,Mn,-Pn*.17,0,Pn,Mn),Te.updateProjectionMatrix(),Te.updateMatrixWorld()}function px(){if(!Mt||_e!=="jogo")return;Ae(".nms").classList.toggle("gd",Mt.fase==="abre"),tx();let s=innerWidth,t=innerHeight;Xu.forEach((e,n)=>{let i=Mt.b[n],r=i.p[$e],o=n===Mt.gig,a=o?Dt:1;Ls.set(r.x*a,r.y*a+(o?1.35:.62),r.z*a).project(Te),e.style.opacity=!o&&i.volta>0&&r.y<0?0:1,e.classList.toggle("gig",o),e.style.transform=`translate(${((Ls.x*.5+.5)*s).toFixed(1)}px,${((.5-Ls.y*.5)*t).toFixed(1)}px) translate(-50%,-100%)`})}function Ku(s){Ln+=s;let t=1;xr>0&&(xr-=s,t=.3);let e=s*t;Mt&&(so+=s*1.1),vx(),(Mt&&_e==="jogo"||Mt&&_e==="fim")&&Mt.passo(e),ax(),Mt&&fi.forEach((n,i)=>{let r=Mt.b[i],o=i===Mt.gig;if(n.update(o?e*.75:e,r,_e==="fim"&&o||Mt.fase==="ponto"&&r.apaga<=0&&(o?Mt.como==="gigante":Mt.como!=="gigante")?1:0),o){let a=yn(so,0,1),c=a<1?1+(Dt-1)*(a+Math.sin(a*25)*.12*(1-a)):Dt;n.grupo.scale.setScalar(c)}n.grupo.visible=!(r.imune>0&&Mt.fase==="luta"&&Math.sin(Ln*28)>.4)&&r.p[Tt].y>-26,n.aro.position.set(r.p[Tt].x,.025/(o?Dt:1)+(r.fora?.9:0),r.p[Tt].z),n.aro.visible=r.p[Tt].y>0}),Je.update(e,Ln,Mt),ux(e),dx(s),px(),_e==="fim"&&Ln-ll>12&&ao()}var mx=(s,t,e,n,i)=>{s?(s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)):(we.setViewport(t,e,n,i),we.setScissor(t,e,n,i))},Hu=[{cam:Te,px:[0,0,2,2],vp:[0,0,1,1]}];function ju(s){let t=ui>0?ja.main:null;Kc.value=t?0:1,ja.nivel=ui||1,Hu[0].px=[0,0,Pn,Mn],we.setRenderTarget(t),we.setScissorTest(!1),mx(t,0,0,Pn,Mn),t&&(t.scissorTest=!1),we.setRenderTarget(t),we.setClearColor(2758240,1),we.clear(),we.render(no,Te),t&&(we.setRenderTarget(null),we.setViewport(0,0,Pn,Mn),ja.finish(Hu,Je,s,Ln))}function gl(){Mn=Math.max(2,eo.has("s")?Math.round(innerHeight*eo.get("s")):Math.min(Math.round(innerHeight*(devicePixelRatio||1)),pr)),Pn=Math.max(2,Math.round(Mn*innerWidth/innerHeight)),we.setSize(Pn,Mn,!1),ja.size(Pn,Mn),document.documentElement.style.fontSize=innerHeight/108+"px"}addEventListener("resize",gl);var gr=[],Qa=0,to=3,gx=()=>{gr=[],Qa=0,to=2};function _x(s){if(eo.has("s")||document.hidden||s>.3||_e!=="jogo")return;if(to>0){to-=s;return}if(gr.push(s),gr.length<120)return;let t=gr.sort((e,n)=>e-n)[84]*1e3;if(xx(Math.round(1e3/t)),gr=[],t<19.5){Qa=0;return}if(!(++Qa<2)){if(Qa=0,ui>1)ui=1;else if(pr>900)pr=900;else if(ui>0)ui=0;else if(pr>720)pr=720;else return;gl(),to=1}}var dr=null,xx=s=>{eo.has("fps")&&(dr||(dr=document.createElement("div"),dr.className="fps",document.body.appendChild(dr)),dr.textContent=`${Mn}p \xB7 efeitos ${ui} \xB7 ${s} qps`)},al=0;function Qu(s){requestAnimationFrame(Qu);let t=Math.min(1,(s-al)/1e3);al=s;let e=Math.min(t,.05);Ku(e),ju(e),_x(t)}var Fi={};function vx(){let s=Jt.findIndex(e=>e.pid==="kb");if(s<0||!Mt)return;let t=Mt.b[s].c;t.x=(Fi.ArrowRight?1:0)-(Fi.ArrowLeft?1:0),t.z=(Fi.ArrowDown?1:0)-(Fi.ArrowUp?1:0),t.agarra=Fi.x?1:0}addEventListener("keyup",s=>{Fi[s.key.length>1?s.key:s.key.toLowerCase()]=0});addEventListener("keydown",s=>{if(ae.destrava(),/^Arrow| /.test(s.key)&&s.preventDefault(),s.repeat)return;let t=s.key.length>1?s.key:s.key.toLowerCase();if(Fi[t]=1,_e==="sala"){t==="Enter"&&dl();let e=t==="ArrowRight"?1:t==="ArrowLeft"?-1:0;e&&(_r=yn(Math.max(_r,ge.size,3)+e,Math.max(3,ge.size),Vu),localStorage.setItem("gi_total",_r),Bi()),t==="Escape"&&(location.href="/")}else if(t==="Escape"||_e==="fim"&&t==="Enter")ao();else{let e=Jt.findIndex(n=>n.pid==="kb");e>=0&&(t==="z"&&(Mt.b[e].soco=.22),t===" "&&(Mt.b[e].pulo=.16))}t==="f"&&(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen().catch(()=>{}))});addEventListener("pointerdown",()=>ae.destrava());var ol=()=>{Je||(Je=Uu(we,no),no.add(...pl,...ml),gl(),ao(),requestAnimationFrame(s=>{al=s,Qu(s)}))};Promise.all(["800 40px Mont","italic 800 40px Mont"].map(s=>document.fonts.load(s))).then(ol,ol);setTimeout(ol,2500);window.__gig={get jogo(){return Mt},get fase(){return _e},get time(){return Jt},cam:Te,get pronto(){return!!Je},gente:ge,entra:ul,sai:Zu,comecar:dl,volta:ao,tick:Ku,render:ju,renderer:we,set total(s){_r=s,Bi()},nivel(s){ui=s}};})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

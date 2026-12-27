(()=>{var uf=0,Al=1,ff=2;var ru=1,za=2,kn=3,Pn=0,Fe=1,sn=2;var ii=0,us=1,Qr=2,Rl=3,Cl=4,df=5,Mi=100,pf=101,mf=102,Pl=103,Ll=104,gf=200,xf=201,_f=202,vf=203,$o=204,Jo=205,yf=206,Mf=207,Sf=208,Ef=209,bf=210,Tf=211,wf=212,Af=213,Rf=214,Cf=0,Pf=1,Lf=2,ta=3,If=4,Df=5,Uf=6,zf=7,au=0,Nf=1,Ff=2,si=0,Of=1,Bf=2,kf=3,Wc=4,Hf=5,Vf=6;var ou=300,ps=301,ms=302,Ko=303,jo=304,Na=306,gs=1e3,yn=1001,Qo=1002,Ce=1003,Il=1004;var fo=1005;var nn=1006,Gf=1007;var xs=1008;var ri=1009,Wf=1010,qf=1011,qc=1012,cu=1013,Cn=1014,ni=1015,ai=1016,lu=1017,hu=1018,bi=1020,Xf=1021,un=1023,Yf=1024,Zf=1025,Ti=1026,_s=1027,$f=1028,uu=1029,Jf=1030,fu=1031,du=1033,po=33776,mo=33777,go=33778,xo=33779,Dl=35840,Ul=35841,zl=35842,Nl=35843,pu=36196,Fl=37492,Ol=37496,Bl=37808,kl=37809,Hl=37810,Vl=37811,Gl=37812,Wl=37813,ql=37814,Xl=37815,Yl=37816,Zl=37817,$l=37818,Jl=37819,Kl=37820,jl=37821,_o=36492,Ql=36494,th=36495,Kf=36283,eh=36284,nh=36285,ih=36286;var ea=2300,na=2301,vo=2302,sh=2400,rh=2401,ah=2402;var mu=3e3,wi=3001,jf=3200,Qf=3201,gu=0,td=1,fn="",me="srgb",Wn="srgb-linear",Xc="display-p3",Fa="display-p3-linear",ia="linear",oe="srgb",sa="rec709",ra="p3";var Hi=7680;var oh=519,ed=512,nd=513,id=514,xu=515,sd=516,rd=517,ad=518,od=519,tc=35044;var ch="300 es",ec=1035,Vn=2e3,aa=2001,oi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let i=this._listeners[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}},We=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var yo=Math.PI/180,nc=180/Math.PI;function Gn(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(We[s&255]+We[s>>8&255]+We[s>>16&255]+We[s>>24&255]+"-"+We[t&255]+We[t>>8&255]+"-"+We[t>>16&15|64]+We[t>>24&255]+"-"+We[e&63|128]+We[e>>8&255]+"-"+We[e>>16&255]+We[e>>24&255]+We[n&255]+We[n>>8&255]+We[n>>16&255]+We[n>>24&255]).toLowerCase()}function ze(s,t,e){return Math.max(t,Math.min(e,s))}function cd(s,t){return(s%t+t)%t}function Mo(s,t,e){return(1-e)*s+e*t}function lh(s){return(s&s-1)===0&&s!==0}function ic(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Hn(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function ie(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var gt=class s{constructor(t=0,e=0){s.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ze(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Jt=class s{constructor(t,e,n,i,r,o,a,c,l){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,c,l)}set(t,e,n,i,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],m=n[5],g=n[8],x=i[0],p=i[3],f=i[6],v=i[1],_=i[4],S=i[7],P=i[2],R=i[5],E=i[8];return r[0]=o*x+a*v+c*P,r[3]=o*p+a*_+c*R,r[6]=o*f+a*S+c*E,r[1]=l*x+h*v+u*P,r[4]=l*p+h*_+u*R,r[7]=l*f+h*S+u*E,r[2]=d*x+m*v+g*P,r[5]=d*p+m*_+g*R,r[8]=d*f+m*S+g*E,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+i*r*l-i*o*c}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,d=a*c-h*r,m=l*r-o*c,g=e*u+n*d+i*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=u*x,t[1]=(i*l-h*n)*x,t[2]=(a*n-i*o)*x,t[3]=d*x,t[4]=(h*e-i*c)*x,t[5]=(i*r-a*e)*x,t[6]=m*x,t[7]=(n*c-l*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-i*l,i*c,-i*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(So.makeScale(t,e)),this}rotate(t){return this.premultiply(So.makeRotation(-t)),this}translate(t,e){return this.premultiply(So.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},So=new Jt;function _u(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function oa(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function ld(){let s=oa("canvas");return s.style.display="block",s}var hh={};function qs(s){s in hh||(hh[s]=!0,console.warn(s))}var uh=new Jt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),fh=new Jt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Mr={[Wn]:{transfer:ia,primaries:sa,toReference:s=>s,fromReference:s=>s},[me]:{transfer:oe,primaries:sa,toReference:s=>s.convertSRGBToLinear(),fromReference:s=>s.convertLinearToSRGB()},[Fa]:{transfer:ia,primaries:ra,toReference:s=>s.applyMatrix3(fh),fromReference:s=>s.applyMatrix3(uh)},[Xc]:{transfer:oe,primaries:ra,toReference:s=>s.convertSRGBToLinear().applyMatrix3(fh),fromReference:s=>s.applyMatrix3(uh).convertLinearToSRGB()}},hd=new Set([Wn,Fa]),te={enabled:!0,_workingColorSpace:Wn,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(s){if(!hd.has(s))throw new Error(`Unsupported working color space, "${s}".`);this._workingColorSpace=s},convert:function(s,t,e){if(this.enabled===!1||t===e||!t||!e)return s;let n=Mr[t].toReference,i=Mr[e].fromReference;return i(n(s))},fromWorkingColorSpace:function(s,t){return this.convert(s,this._workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this._workingColorSpace)},getPrimaries:function(s){return Mr[s].primaries},getTransfer:function(s){return s===fn?ia:Mr[s].transfer}};function fs(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Eo(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Vi,ca=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Vi===void 0&&(Vi=oa("canvas")),Vi.width=t.width,Vi.height=t.height;let n=Vi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Vi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=oa("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=fs(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(fs(e[n]/255)*255):e[n]=fs(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},ud=0,la=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ud++}),this.uuid=Gn(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(bo(i[o].image)):r.push(bo(i[o]))}else r=bo(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function bo(s){return typeof HTMLImageElement!="undefined"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&s instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&s instanceof ImageBitmap?ca.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var fd=0,rn=class s extends oi{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=yn,i=yn,r=nn,o=xs,a=un,c=ri,l=s.DEFAULT_ANISOTROPY,h=fn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:fd++}),this.uuid=Gn(),this.name="",this.source=new la(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new gt(0,0),this.repeat=new gt(1,1),this.center=new gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(qs("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===wi?me:fn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ou)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case gs:t.x=t.x-Math.floor(t.x);break;case yn:t.x=t.x<0?0:1;break;case Qo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case gs:t.y=t.y-Math.floor(t.y);break;case yn:t.y=t.y<0?0:1;break;case Qo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return qs("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===me?wi:mu}set encoding(t){qs("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===wi?me:fn}};rn.DEFAULT_IMAGE=null;rn.DEFAULT_MAPPING=ou;rn.DEFAULT_ANISOTROPY=1;var _e=class s{constructor(t=0,e=0,n=0,i=1){s.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],m=c[5],g=c[9],x=c[2],p=c[6],f=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+p)<.1&&Math.abs(l+m+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(l+1)/2,S=(m+1)/2,P=(f+1)/2,R=(h+d)/4,E=(u+x)/4,z=(g+p)/4;return _>S&&_>P?_<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(_),i=R/n,r=E/n):S>P?S<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(S),n=R/i,r=z/i):P<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(P),n=E/r,i=z/r),this.set(n,i,r,e),this}let v=Math.sqrt((p-g)*(p-g)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(p-g)/v,this.y=(u-x)/v,this.z=(d-h)/v,this.w=Math.acos((l+m+f-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},sc=class extends oi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new _e(0,0,t,e),this.scissorTest=!1,this.viewport=new _e(0,0,t,e);let i={width:t,height:e,depth:1};n.encoding!==void 0&&(qs("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===wi?me:fn),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:nn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new rn(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(t,e,n=1){(this.width!==t||this.height!==e||this.depth!==n)&&(this.width=t,this.height=e,this.depth=n,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new la(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Mn=class extends sc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ha=class extends rn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ce,this.minFilter=Ce,this.wrapR=yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var rc=class extends rn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ce,this.minFilter=Ce,this.wrapR=yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var an=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3],d=r[o+0],m=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=m,t[e+2]=g,t[e+3]=x;return}if(u!==x||c!==d||l!==m||h!==g){let p=1-a,f=c*d+l*m+h*g+u*x,v=f>=0?1:-1,_=1-f*f;if(_>Number.EPSILON){let P=Math.sqrt(_),R=Math.atan2(P,f*v);p=Math.sin(p*R)/P,a=Math.sin(a*R)/P}let S=a*v;if(c=c*p+d*S,l=l*p+m*S,h=h*p+g*S,u=u*p+x*S,p===1-a){let P=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=P,l*=P,h*=P,u*=P}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,o){let a=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=r[o],d=r[o+1],m=r[o+2],g=r[o+3];return t[e]=a*g+h*u+c*m-l*d,t[e+1]=c*g+h*d+l*u-a*m,t[e+2]=l*g+h*m+a*d-c*u,t[e+3]=h*g-a*u-c*d-l*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(i/2),u=a(r/2),d=c(n/2),m=c(i/2),g=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*m*g,this._y=l*m*u-d*h*g,this._z=l*h*g+d*m*u,this._w=l*h*u-d*m*g;break;case"YXZ":this._x=d*h*u+l*m*g,this._y=l*m*u-d*h*g,this._z=l*h*g-d*m*u,this._w=l*h*u+d*m*g;break;case"ZXY":this._x=d*h*u-l*m*g,this._y=l*m*u+d*h*g,this._z=l*h*g+d*m*u,this._w=l*h*u-d*m*g;break;case"ZYX":this._x=d*h*u-l*m*g,this._y=l*m*u+d*h*g,this._z=l*h*g-d*m*u,this._w=l*h*u+d*m*g;break;case"YZX":this._x=d*h*u+l*m*g,this._y=l*m*u+d*h*g,this._z=l*h*g-d*m*u,this._w=l*h*u-d*m*g;break;case"XZY":this._x=d*h*u-l*m*g,this._y=l*m*u-d*h*g,this._z=l*h*g+d*m*u,this._w=l*h*u+d*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){let m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(h-c)*m,this._y=(r-l)*m,this._z=(o-i)*m}else if(n>a&&n>u){let m=2*Math.sqrt(1+n-a-u);this._w=(h-c)/m,this._x=.25*m,this._y=(i+o)/m,this._z=(r+l)/m}else if(a>u){let m=2*Math.sqrt(1+a-n-u);this._w=(r-l)/m,this._x=(i+o)/m,this._y=.25*m,this._z=(c+h)/m}else{let m=2*Math.sqrt(1+u-n-a);this._w=(o-i)/m,this._x=(r+l)/m,this._y=(c+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ze(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+i*l-r*c,this._y=i*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-i*a,this._w=o*h-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+i*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let m=1-e;return this._w=m*o+e*this._w,this._x=m*n+e*this._x,this._y=m*i+e*this._y,this._z=m*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=Math.random(),e=Math.sqrt(1-t),n=Math.sqrt(t),i=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(e*Math.cos(i),n*Math.sin(r),n*Math.cos(r),e*Math.sin(i))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class s{constructor(t=0,e=0,n=0){s.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(dh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(dh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*i-a*n),h=2*(a*e-r*i),u=2*(r*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=i+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return To.copy(this).projectOnVector(t),this.sub(To)}reflect(t){return this.sub(To.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ze(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=(Math.random()-.5)*2,e=Math.random()*Math.PI*2,n=Math.sqrt(1-t**2);return this.x=n*Math.cos(e),this.y=n*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},To=new I,dh=new an,qn=class{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(gn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(gn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=gn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,gn):gn.fromBufferAttribute(r,o),gn.applyMatrix4(t.matrixWorld),this.expandByPoint(gn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Sr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Sr.copy(n.boundingBox)),Sr.applyMatrix4(t.matrixWorld),this.union(Sr)}let i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,gn),gn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ns),Er.subVectors(this.max,Ns),Gi.subVectors(t.a,Ns),Wi.subVectors(t.b,Ns),qi.subVectors(t.c,Ns),Kn.subVectors(Wi,Gi),jn.subVectors(qi,Wi),gi.subVectors(Gi,qi);let e=[0,-Kn.z,Kn.y,0,-jn.z,jn.y,0,-gi.z,gi.y,Kn.z,0,-Kn.x,jn.z,0,-jn.x,gi.z,0,-gi.x,-Kn.y,Kn.x,0,-jn.y,jn.x,0,-gi.y,gi.x,0];return!wo(e,Gi,Wi,qi,Er)||(e=[1,0,0,0,1,0,0,0,1],!wo(e,Gi,Wi,qi,Er))?!1:(br.crossVectors(Kn,jn),e=[br.x,br.y,br.z],wo(e,Gi,Wi,qi,Er))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,gn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(gn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(zn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),zn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),zn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),zn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),zn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),zn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),zn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),zn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(zn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},zn=[new I,new I,new I,new I,new I,new I,new I,new I],gn=new I,Sr=new qn,Gi=new I,Wi=new I,qi=new I,Kn=new I,jn=new I,gi=new I,Ns=new I,Er=new I,br=new I,xi=new I;function wo(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){xi.fromArray(s,r);let a=i.x*Math.abs(xi.x)+i.y*Math.abs(xi.y)+i.z*Math.abs(xi.z),c=t.dot(xi),l=e.dot(xi),h=n.dot(xi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var dd=new qn,Fs=new I,Ao=new I,ci=class{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):dd.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Fs.subVectors(t,this.center);let e=Fs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Fs,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ao.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Fs.copy(t.center).add(Ao)),this.expandByPoint(Fs.copy(t.center).sub(Ao))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Nn=new I,Ro=new I,Tr=new I,Qn=new I,Co=new I,wr=new I,Po=new I,ua=class{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Nn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Nn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Nn.copy(this.origin).addScaledVector(this.direction,e),Nn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Ro.copy(t).add(e).multiplyScalar(.5),Tr.copy(e).sub(t).normalize(),Qn.copy(this.origin).sub(Ro);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Tr),a=Qn.dot(this.direction),c=-Qn.dot(Tr),l=Qn.lengthSq(),h=Math.abs(1-o*o),u,d,m,g;if(h>0)if(u=o*c-a,d=o*a-c,g=r*h,u>=0)if(d>=-g)if(d<=g){let x=1/h;u*=x,d*=x,m=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),m=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),m=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),m=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-r,-c),r),m=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),m=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),m=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Ro).addScaledVector(Tr,d),m}intersectSphere(t,e){Nn.subVectors(t.center,this.origin);let n=Nn.dot(this.direction),i=Nn.dot(Nn)-n*n,r=t.radius*t.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,i=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,i=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Nn)!==null}intersectTriangle(t,e,n,i,r){Co.subVectors(e,t),wr.subVectors(n,t),Po.crossVectors(Co,wr);let o=this.direction.dot(Po),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Qn.subVectors(this.origin,t);let c=a*this.direction.dot(wr.crossVectors(Qn,wr));if(c<0)return null;let l=a*this.direction.dot(Co.cross(Qn));if(l<0||c+l>o)return null;let h=-a*Qn.dot(Po);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Kt=class s{constructor(t,e,n,i,r,o,a,c,l,h,u,d,m,g,x,p){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,c,l,h,u,d,m,g,x,p)}set(t,e,n,i,r,o,a,c,l,h,u,d,m,g,x,p){let f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=i,f[1]=r,f[5]=o,f[9]=a,f[13]=c,f[2]=l,f[6]=h,f[10]=u,f[14]=d,f[3]=m,f[7]=g,f[11]=x,f[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/Xi.setFromMatrixColumn(t,0).length(),r=1/Xi.setFromMatrixColumn(t,1).length(),o=1/Xi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,m=o*u,g=a*h,x=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=m+g*l,e[5]=d-x*l,e[9]=-a*c,e[2]=x-d*l,e[6]=g+m*l,e[10]=o*c}else if(t.order==="YXZ"){let d=c*h,m=c*u,g=l*h,x=l*u;e[0]=d+x*a,e[4]=g*a-m,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=m*a-g,e[6]=x+d*a,e[10]=o*c}else if(t.order==="ZXY"){let d=c*h,m=c*u,g=l*h,x=l*u;e[0]=d-x*a,e[4]=-o*u,e[8]=g+m*a,e[1]=m+g*a,e[5]=o*h,e[9]=x-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let d=o*h,m=o*u,g=a*h,x=a*u;e[0]=c*h,e[4]=g*l-m,e[8]=d*l+x,e[1]=c*u,e[5]=x*l+d,e[9]=m*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let d=o*c,m=o*l,g=a*c,x=a*l;e[0]=c*h,e[4]=x-d*u,e[8]=g*u+m,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=m*u+g,e[10]=d-x*u}else if(t.order==="XZY"){let d=o*c,m=o*l,g=a*c,x=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+x,e[5]=o*h,e[9]=m*u-g,e[2]=g*u-m,e[6]=a*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(pd,t,md)}lookAt(t,e,n){let i=this.elements;return tn.subVectors(t,e),tn.lengthSq()===0&&(tn.z=1),tn.normalize(),ti.crossVectors(n,tn),ti.lengthSq()===0&&(Math.abs(n.z)===1?tn.x+=1e-4:tn.z+=1e-4,tn.normalize(),ti.crossVectors(n,tn)),ti.normalize(),Ar.crossVectors(tn,ti),i[0]=ti.x,i[4]=Ar.x,i[8]=tn.x,i[1]=ti.y,i[5]=Ar.y,i[9]=tn.y,i[2]=ti.z,i[6]=Ar.z,i[10]=tn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],m=n[13],g=n[2],x=n[6],p=n[10],f=n[14],v=n[3],_=n[7],S=n[11],P=n[15],R=i[0],E=i[4],z=i[8],y=i[12],b=i[1],O=i[5],q=i[9],ot=i[13],L=i[2],V=i[6],X=i[10],G=i[14],W=i[3],Z=i[7],j=i[11],st=i[15];return r[0]=o*R+a*b+c*L+l*W,r[4]=o*E+a*O+c*V+l*Z,r[8]=o*z+a*q+c*X+l*j,r[12]=o*y+a*ot+c*G+l*st,r[1]=h*R+u*b+d*L+m*W,r[5]=h*E+u*O+d*V+m*Z,r[9]=h*z+u*q+d*X+m*j,r[13]=h*y+u*ot+d*G+m*st,r[2]=g*R+x*b+p*L+f*W,r[6]=g*E+x*O+p*V+f*Z,r[10]=g*z+x*q+p*X+f*j,r[14]=g*y+x*ot+p*G+f*st,r[3]=v*R+_*b+S*L+P*W,r[7]=v*E+_*O+S*V+P*Z,r[11]=v*z+_*q+S*X+P*j,r[15]=v*y+_*ot+S*G+P*st,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],m=t[14],g=t[3],x=t[7],p=t[11],f=t[15];return g*(+r*c*u-i*l*u-r*a*d+n*l*d+i*a*m-n*c*m)+x*(+e*c*m-e*l*d+r*o*d-i*o*m+i*l*h-r*c*h)+p*(+e*l*u-e*a*m-r*o*u+n*o*m+r*a*h-n*l*h)+f*(-i*a*h-e*c*u+e*a*d+i*o*u-n*o*d+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],m=t[11],g=t[12],x=t[13],p=t[14],f=t[15],v=u*p*l-x*d*l+x*c*m-a*p*m-u*c*f+a*d*f,_=g*d*l-h*p*l-g*c*m+o*p*m+h*c*f-o*d*f,S=h*x*l-g*u*l+g*a*m-o*x*m-h*a*f+o*u*f,P=g*u*c-h*x*c-g*a*d+o*x*d+h*a*p-o*u*p,R=e*v+n*_+i*S+r*P;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/R;return t[0]=v*E,t[1]=(x*d*r-u*p*r-x*i*m+n*p*m+u*i*f-n*d*f)*E,t[2]=(a*p*r-x*c*r+x*i*l-n*p*l-a*i*f+n*c*f)*E,t[3]=(u*c*r-a*d*r-u*i*l+n*d*l+a*i*m-n*c*m)*E,t[4]=_*E,t[5]=(h*p*r-g*d*r+g*i*m-e*p*m-h*i*f+e*d*f)*E,t[6]=(g*c*r-o*p*r-g*i*l+e*p*l+o*i*f-e*c*f)*E,t[7]=(o*d*r-h*c*r+h*i*l-e*d*l-o*i*m+e*c*m)*E,t[8]=S*E,t[9]=(g*u*r-h*x*r-g*n*m+e*x*m+h*n*f-e*u*f)*E,t[10]=(o*x*r-g*a*r+g*n*l-e*x*l-o*n*f+e*a*f)*E,t[11]=(h*a*r-o*u*r-h*n*l+e*u*l+o*n*m-e*a*m)*E,t[12]=P*E,t[13]=(h*x*i-g*u*i+g*n*d-e*x*d-h*n*p+e*u*p)*E,t[14]=(g*a*i-o*x*i-g*n*c+e*x*c+o*n*p-e*a*p)*E,t[15]=(o*u*i-h*a*i+h*n*c-e*u*c-o*n*d+e*a*d)*E,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,h*a+n,h*c-i*o,0,l*c-i*a,h*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,d=r*l,m=r*h,g=r*u,x=o*h,p=o*u,f=a*u,v=c*l,_=c*h,S=c*u,P=n.x,R=n.y,E=n.z;return i[0]=(1-(x+f))*P,i[1]=(m+S)*P,i[2]=(g-_)*P,i[3]=0,i[4]=(m-S)*R,i[5]=(1-(d+f))*R,i[6]=(p+v)*R,i[7]=0,i[8]=(g+_)*E,i[9]=(p-v)*E,i[10]=(1-(d+x))*E,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,r=Xi.set(i[0],i[1],i[2]).length(),o=Xi.set(i[4],i[5],i[6]).length(),a=Xi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],xn.copy(this);let l=1/r,h=1/o,u=1/a;return xn.elements[0]*=l,xn.elements[1]*=l,xn.elements[2]*=l,xn.elements[4]*=h,xn.elements[5]*=h,xn.elements[6]*=h,xn.elements[8]*=u,xn.elements[9]*=u,xn.elements[10]*=u,e.setFromRotationMatrix(xn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,i,r,o,a=Vn){let c=this.elements,l=2*r/(e-t),h=2*r/(n-i),u=(e+t)/(e-t),d=(n+i)/(n-i),m,g;if(a===Vn)m=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===aa)m=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=Vn){let c=this.elements,l=1/(e-t),h=1/(n-i),u=1/(o-r),d=(e+t)*l,m=(n+i)*h,g,x;if(a===Vn)g=(o+r)*u,x=-2*u;else if(a===aa)g=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-m,c[2]=0,c[6]=0,c[10]=x,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Xi=new I,xn=new Kt,pd=new I(0,0,0),md=new I(1,1,1),ti=new I,Ar=new I,tn=new I,ph=new Kt,mh=new an,vs=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],h=i[9],u=i[2],d=i[6],m=i[10];switch(e){case"XYZ":this._y=Math.asin(ze(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ze(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ze(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,m),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ze(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ze(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ph.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ph,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return mh.setFromEuler(this),this.setFromQuaternion(mh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};vs.DEFAULT_ORDER="XYZ";var fa=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},gd=0,gh=new I,Yi=new an,Fn=new Kt,Rr=new I,Os=new I,xd=new I,_d=new an,xh=new I(1,0,0),_h=new I(0,1,0),vh=new I(0,0,1),vd={type:"added"},yd={type:"removed"},Oe=class s extends oi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:gd++}),this.uuid=Gn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new I,e=new vs,n=new an,i=new I(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Kt},normalMatrix:{value:new Jt}}),this.matrix=new Kt,this.matrixWorld=new Kt,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new fa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Yi.setFromAxisAngle(t,e),this.quaternion.multiply(Yi),this}rotateOnWorldAxis(t,e){return Yi.setFromAxisAngle(t,e),this.quaternion.premultiply(Yi),this}rotateX(t){return this.rotateOnAxis(xh,t)}rotateY(t){return this.rotateOnAxis(_h,t)}rotateZ(t){return this.rotateOnAxis(vh,t)}translateOnAxis(t,e){return gh.copy(t).applyQuaternion(this.quaternion),this.position.add(gh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(xh,t)}translateY(t){return this.translateOnAxis(_h,t)}translateZ(t){return this.translateOnAxis(vh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Fn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Rr.copy(t):Rr.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Os.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Fn.lookAt(Os,Rr,this.up):Fn.lookAt(Rr,Os,this.up),this.quaternion.setFromRotationMatrix(Fn),i&&(Fn.extractRotation(i.matrixWorld),Yi.setFromRotationMatrix(Fn),this.quaternion.premultiply(Yi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(vd)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(yd)),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Fn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Fn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Fn),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Os,t,xd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Os,_d,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++){let r=e[n];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++){let a=i[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxGeometryCount=this._maxGeometryCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];i.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),m=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),m.length>0&&(n.animations=m),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};Oe.DEFAULT_UP=new I(0,1,0);Oe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Oe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var _n=new I,On=new I,Lo=new I,Bn=new I,Zi=new I,$i=new I,yh=new I,Io=new I,Do=new I,Uo=new I,Cr=!1,Ei=class s{constructor(t=new I,e=new I,n=new I){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),_n.subVectors(t,e),i.cross(_n);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){_n.subVectors(i,e),On.subVectors(n,e),Lo.subVectors(t,e);let o=_n.dot(_n),a=_n.dot(On),c=_n.dot(Lo),l=On.dot(On),h=On.dot(Lo),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,m=(l*c-a*h)*d,g=(o*h-a*c)*d;return r.set(1-m-g,g,m)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Bn)===null?!1:Bn.x>=0&&Bn.y>=0&&Bn.x+Bn.y<=1}static getUV(t,e,n,i,r,o,a,c){return Cr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Cr=!0),this.getInterpolation(t,e,n,i,r,o,a,c)}static getInterpolation(t,e,n,i,r,o,a,c){return this.getBarycoord(t,e,n,i,Bn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Bn.x),c.addScaledVector(o,Bn.y),c.addScaledVector(a,Bn.z),c)}static isFrontFacing(t,e,n,i){return _n.subVectors(n,e),On.subVectors(t,e),_n.cross(On).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return _n.subVectors(this.c,this.b),On.subVectors(this.a,this.b),_n.cross(On).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,n,i,r){return Cr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Cr=!0),s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,o,a;Zi.subVectors(i,n),$i.subVectors(r,n),Io.subVectors(t,n);let c=Zi.dot(Io),l=$i.dot(Io);if(c<=0&&l<=0)return e.copy(n);Do.subVectors(t,i);let h=Zi.dot(Do),u=$i.dot(Do);if(h>=0&&u<=h)return e.copy(i);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(Zi,o);Uo.subVectors(t,r);let m=Zi.dot(Uo),g=$i.dot(Uo);if(g>=0&&m<=g)return e.copy(r);let x=m*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector($i,a);let p=h*g-m*u;if(p<=0&&u-h>=0&&m-g>=0)return yh.subVectors(r,i),a=(u-h)/(u-h+(m-g)),e.copy(i).addScaledVector(yh,a);let f=1/(p+x+d);return o=x*f,a=d*f,e.copy(n).addScaledVector(Zi,o).addScaledVector($i,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},vu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ei={h:0,s:0,l:0},Pr={h:0,s:0,l:0};function zo(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Nt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=me){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,te.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=te.workingColorSpace){return this.r=t,this.g=e,this.b=n,te.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=te.workingColorSpace){if(t=cd(t,1),e=ze(e,0,1),n=ze(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=zo(o,r,t+1/3),this.g=zo(o,r,t),this.b=zo(o,r,t-1/3)}return te.toWorkingColorSpace(this,i),this}setStyle(t,e=me){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=me){let n=vu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=fs(t.r),this.g=fs(t.g),this.b=fs(t.b),this}copyLinearToSRGB(t){return this.r=Eo(t.r),this.g=Eo(t.g),this.b=Eo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=me){return te.fromWorkingColorSpace(qe.copy(this),t),Math.round(ze(qe.r*255,0,255))*65536+Math.round(ze(qe.g*255,0,255))*256+Math.round(ze(qe.b*255,0,255))}getHexString(t=me){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=te.workingColorSpace){te.fromWorkingColorSpace(qe.copy(this),e);let n=qe.r,i=qe.g,r=qe.b,o=Math.max(n,i,r),a=Math.min(n,i,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(i-r)/u+(i<r?6:0);break;case i:c=(r-n)/u+2;break;case r:c=(n-i)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=te.workingColorSpace){return te.fromWorkingColorSpace(qe.copy(this),e),t.r=qe.r,t.g=qe.g,t.b=qe.b,t}getStyle(t=me){te.fromWorkingColorSpace(qe.copy(this),t);let e=qe.r,n=qe.g,i=qe.b;return t!==me?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(ei),this.setHSL(ei.h+t,ei.s+e,ei.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ei),t.getHSL(Pr);let n=Mo(ei.h,Pr.h,e),i=Mo(ei.s,Pr.s,e),r=Mo(ei.l,Pr.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},qe=new Nt;Nt.NAMES=vu;var Md=0,Xn=class extends oi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Md++}),this.uuid=Gn(),this.name="",this.type="Material",this.blending=us,this.side=Pn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=$o,this.blendDst=Jo,this.blendEquation=Mi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Nt(0,0,0),this.blendAlpha=0,this.depthFunc=ta,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=oh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Hi,this.stencilZFail=Hi,this.stencilZPass=Hi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==us&&(n.blending=this.blending),this.side!==Pn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==$o&&(n.blendSrc=this.blendSrc),this.blendDst!==Jo&&(n.blendDst=this.blendDst),this.blendEquation!==Mi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ta&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==oh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Hi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Hi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Hi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Be=class extends Xn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=au,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var be=new I,Lr=new gt,fe=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=tc,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=ni,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Lr.fromBufferAttribute(this,e),Lr.applyMatrix3(t),this.setXY(e,Lr.x,Lr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.applyMatrix3(t),this.setXYZ(e,be.x,be.y,be.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.applyMatrix4(t),this.setXYZ(e,be.x,be.y,be.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.applyNormalMatrix(t),this.setXYZ(e,be.x,be.y,be.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.transformDirection(t),this.setXYZ(e,be.x,be.y,be.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Hn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ie(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Hn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ie(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Hn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ie(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Hn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ie(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Hn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ie(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ie(e,this.array),n=ie(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=ie(e,this.array),n=ie(n,this.array),i=ie(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=ie(e,this.array),n=ie(n,this.array),i=ie(i,this.array),r=ie(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==tc&&(t.usage=this.usage),t}};var da=class extends fe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var pa=class extends fe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Qt=class extends fe{constructor(t,e,n){super(new Float32Array(t),e,n)}};var Sd=0,hn=new Kt,No=new Oe,Ji=new I,en=new qn,Bs=new qn,Ue=new I,Se=class s extends oi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Sd++}),this.uuid=Gn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(_u(t)?pa:da)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Jt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return hn.makeRotationFromQuaternion(t),this.applyMatrix4(hn),this}rotateX(t){return hn.makeRotationX(t),this.applyMatrix4(hn),this}rotateY(t){return hn.makeRotationY(t),this.applyMatrix4(hn),this}rotateZ(t){return hn.makeRotationZ(t),this.applyMatrix4(hn),this}translate(t,e,n){return hn.makeTranslation(t,e,n),this.applyMatrix4(hn),this}scale(t,e,n){return hn.makeScale(t,e,n),this.applyMatrix4(hn),this}lookAt(t){return No.lookAt(t),No.updateMatrix(),this.applyMatrix4(No.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ji).negate(),this.translate(Ji.x,Ji.y,Ji.z),this}setFromPoints(t){let e=[];for(let n=0,i=t.length;n<i;n++){let r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Qt(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new qn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];en.setFromBufferAttribute(r),this.morphTargetsRelative?(Ue.addVectors(this.boundingBox.min,en.min),this.boundingBox.expandByPoint(Ue),Ue.addVectors(this.boundingBox.max,en.max),this.boundingBox.expandByPoint(Ue)):(this.boundingBox.expandByPoint(en.min),this.boundingBox.expandByPoint(en.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ci);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new I,1/0);return}if(t){let n=this.boundingSphere.center;if(en.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Bs.setFromBufferAttribute(a),this.morphTargetsRelative?(Ue.addVectors(en.min,Bs.min),en.expandByPoint(Ue),Ue.addVectors(en.max,Bs.max),en.expandByPoint(Ue)):(en.expandByPoint(Bs.min),en.expandByPoint(Bs.max))}en.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)Ue.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Ue));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Ue.fromBufferAttribute(a,l),c&&(Ji.fromBufferAttribute(t,l),Ue.add(Ji)),i=Math.max(i,n.distanceToSquared(Ue))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.array,i=e.position.array,r=e.normal.array,o=e.uv.array,a=i.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new fe(new Float32Array(4*a),4));let c=this.getAttribute("tangent").array,l=[],h=[];for(let b=0;b<a;b++)l[b]=new I,h[b]=new I;let u=new I,d=new I,m=new I,g=new gt,x=new gt,p=new gt,f=new I,v=new I;function _(b,O,q){u.fromArray(i,b*3),d.fromArray(i,O*3),m.fromArray(i,q*3),g.fromArray(o,b*2),x.fromArray(o,O*2),p.fromArray(o,q*2),d.sub(u),m.sub(u),x.sub(g),p.sub(g);let ot=1/(x.x*p.y-p.x*x.y);isFinite(ot)&&(f.copy(d).multiplyScalar(p.y).addScaledVector(m,-x.y).multiplyScalar(ot),v.copy(m).multiplyScalar(x.x).addScaledVector(d,-p.x).multiplyScalar(ot),l[b].add(f),l[O].add(f),l[q].add(f),h[b].add(v),h[O].add(v),h[q].add(v))}let S=this.groups;S.length===0&&(S=[{start:0,count:n.length}]);for(let b=0,O=S.length;b<O;++b){let q=S[b],ot=q.start,L=q.count;for(let V=ot,X=ot+L;V<X;V+=3)_(n[V+0],n[V+1],n[V+2])}let P=new I,R=new I,E=new I,z=new I;function y(b){E.fromArray(r,b*3),z.copy(E);let O=l[b];P.copy(O),P.sub(E.multiplyScalar(E.dot(O))).normalize(),R.crossVectors(z,O);let ot=R.dot(h[b])<0?-1:1;c[b*4]=P.x,c[b*4+1]=P.y,c[b*4+2]=P.z,c[b*4+3]=ot}for(let b=0,O=S.length;b<O;++b){let q=S[b],ot=q.start,L=q.count;for(let V=ot,X=ot+L;V<X;V+=3)y(n[V+0]),y(n[V+1]),y(n[V+2])}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new fe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,m=n.count;d<m;d++)n.setXYZ(d,0,0,0);let i=new I,r=new I,o=new I,a=new I,c=new I,l=new I,h=new I,u=new I;if(t)for(let d=0,m=t.count;d<m;d+=3){let g=t.getX(d+0),x=t.getX(d+1),p=t.getX(d+2);i.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,p),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,p),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let d=0,m=e.count;d<m;d+=3)i.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ue.fromBufferAttribute(t,e),Ue.normalize(),t.setXYZ(e,Ue.x,Ue.y,Ue.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h),m=0,g=0;for(let x=0,p=c.length;x<p;x++){a.isInterleavedBufferAttribute?m=c[x]*a.data.stride+a.offset:m=c[x]*h;for(let f=0;f<h;f++)d[g++]=l[m++]}return new fe(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let a in i){let c=i[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let d=l[h],m=t(d,n);c.push(m)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let i={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let m=l[u];h.push(m.toJSON(t.data))}h.length>0&&(i[c]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let i=t.attributes;for(let l in i){let h=i[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,m=u.length;d<m;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Mh=new Kt,_i=new ua,Ir=new ci,Sh=new I,Ki=new I,ji=new I,Qi=new I,Fo=new I,Dr=new I,Ur=new gt,zr=new gt,Nr=new gt,Eh=new I,bh=new I,Th=new I,Fr=new I,Or=new I,ee=class extends Oe{constructor(t=new Se,e=new Be){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(r&&a){Dr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(Fo.fromBufferAttribute(u,t),o?Dr.addScaledVector(Fo,h):Dr.addScaledVector(Fo.sub(e),h))}e.add(Dr)}return e}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ir.copy(n.boundingSphere),Ir.applyMatrix4(r),_i.copy(t.ray).recast(t.near),!(Ir.containsPoint(_i.origin)===!1&&(_i.intersectSphere(Ir,Sh)===null||_i.origin.distanceToSquared(Sh)>(t.far-t.near)**2))&&(Mh.copy(r).invert(),_i.copy(t.ray).applyMatrix4(Mh),!(n.boundingBox!==null&&_i.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,_i)))}_computeIntersections(t,e,n){let i,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let p=d[g],f=o[p.materialIndex],v=Math.max(p.start,m.start),_=Math.min(a.count,Math.min(p.start+p.count,m.start+m.count));for(let S=v,P=_;S<P;S+=3){let R=a.getX(S),E=a.getX(S+1),z=a.getX(S+2);i=Br(this,f,t,n,l,h,u,R,E,z),i&&(i.faceIndex=Math.floor(S/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{let g=Math.max(0,m.start),x=Math.min(a.count,m.start+m.count);for(let p=g,f=x;p<f;p+=3){let v=a.getX(p),_=a.getX(p+1),S=a.getX(p+2);i=Br(this,o,t,n,l,h,u,v,_,S),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let p=d[g],f=o[p.materialIndex],v=Math.max(p.start,m.start),_=Math.min(c.count,Math.min(p.start+p.count,m.start+m.count));for(let S=v,P=_;S<P;S+=3){let R=S,E=S+1,z=S+2;i=Br(this,f,t,n,l,h,u,R,E,z),i&&(i.faceIndex=Math.floor(S/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{let g=Math.max(0,m.start),x=Math.min(c.count,m.start+m.count);for(let p=g,f=x;p<f;p+=3){let v=p,_=p+1,S=p+2;i=Br(this,o,t,n,l,h,u,v,_,S),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}}};function Ed(s,t,e,n,i,r,o,a){let c;if(t.side===Fe?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,t.side===Pn,a),c===null)return null;Or.copy(a),Or.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo(Or);return l<e.near||l>e.far?null:{distance:l,point:Or.clone(),object:s}}function Br(s,t,e,n,i,r,o,a,c,l){s.getVertexPosition(a,Ki),s.getVertexPosition(c,ji),s.getVertexPosition(l,Qi);let h=Ed(s,t,e,n,Ki,ji,Qi,Fr);if(h){i&&(Ur.fromBufferAttribute(i,a),zr.fromBufferAttribute(i,c),Nr.fromBufferAttribute(i,l),h.uv=Ei.getInterpolation(Fr,Ki,ji,Qi,Ur,zr,Nr,new gt)),r&&(Ur.fromBufferAttribute(r,a),zr.fromBufferAttribute(r,c),Nr.fromBufferAttribute(r,l),h.uv1=Ei.getInterpolation(Fr,Ki,ji,Qi,Ur,zr,Nr,new gt),h.uv2=h.uv1),o&&(Eh.fromBufferAttribute(o,a),bh.fromBufferAttribute(o,c),Th.fromBufferAttribute(o,l),h.normal=Ei.getInterpolation(Fr,Ki,ji,Qi,Eh,bh,Th,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:c,c:l,normal:new I,materialIndex:0};Ei.getNormal(Ki,ji,Qi,u.normal),h.face=u}return h}var Ai=class s extends Se{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],d=0,m=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,i,o,2),g("x","z","y",1,-1,t,n,-e,i,o,3),g("x","y","z",1,-1,t,e,n,i,r,4),g("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new Qt(l,3)),this.setAttribute("normal",new Qt(h,3)),this.setAttribute("uv",new Qt(u,2));function g(x,p,f,v,_,S,P,R,E,z,y){let b=S/E,O=P/z,q=S/2,ot=P/2,L=R/2,V=E+1,X=z+1,G=0,W=0,Z=new I;for(let j=0;j<X;j++){let st=j*O-ot;for(let N=0;N<V;N++){let D=N*b-q;Z[x]=D*v,Z[p]=st*_,Z[f]=L,l.push(Z.x,Z.y,Z.z),Z[x]=0,Z[p]=0,Z[f]=R>0?1:-1,h.push(Z.x,Z.y,Z.z),u.push(N/E),u.push(1-j/z),G+=1}}for(let j=0;j<z;j++)for(let st=0;st<E;st++){let N=d+st+V*j,D=d+st+V*(j+1),F=d+(st+1)+V*(j+1),k=d+(st+1)+V*j;c.push(N,D,k),c.push(D,F,k),W+=6}a.addGroup(m,W,y),m+=W,d+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function ys(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Je(s){let t={};for(let e=0;e<s.length;e++){let n=ys(s[e]);for(let i in n)t[i]=n[i]}return t}function bd(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function yu(s){return s.getRenderTarget()===null?s.outputColorSpace:te.workingColorSpace}var Td={clone:ys,merge:Je},wd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ad=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,dn=class extends Xn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=wd,this.fragmentShader=Ad,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ys(t.uniforms),this.uniformsGroups=bd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},ma=class extends Oe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Kt,this.projectionMatrix=new Kt,this.projectionMatrixInverse=new Kt,this.coordinateSystem=Vn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ne=class extends ma{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=nc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(yo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return nc*2*Math.atan(Math.tan(yo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(yo*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,e-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ts=-90,es=1,ac=class extends Oe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Ne(ts,es,t,e);i.layers=this.layers,this.add(i);let r=new Ne(ts,es,t,e);r.layers=this.layers,this.add(r);let o=new Ne(ts,es,t,e);o.layers=this.layers,this.add(o);let a=new Ne(ts,es,t,e);a.layers=this.layers,this.add(a);let c=new Ne(ts,es,t,e);c.layers=this.layers,this.add(c);let l=new Ne(ts,es,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Vn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===aa)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,c),t.setRenderTarget(n,4,i),t.render(e,l),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,d,m),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},ga=class extends rn{constructor(t,e,n,i,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:ps,super(t,e,n,i,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},oc=class extends Mn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];e.encoding!==void 0&&(qs("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),e.colorSpace=e.encoding===wi?me:fn),this.texture=new ga(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:nn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Ai(5,5,5),r=new dn({name:"CubemapFromEquirect",uniforms:ys(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Fe,blending:ii});r.uniforms.tEquirect.value=e;let o=new ee(i,r),a=e.minFilter;return e.minFilter===xs&&(e.minFilter=nn),new ac(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,i){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}},Oo=new I,Rd=new I,Cd=new Jt,vn=class{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Oo.subVectors(n,e).cross(Rd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Oo),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Cd.getNormalMatrix(t),i=this.coplanarPoint(Oo).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},vi=new ci,kr=new I,Ri=class{constructor(t=new vn,e=new vn,n=new vn,i=new vn,r=new vn,o=new vn){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Vn){let n=this.planes,i=t.elements,r=i[0],o=i[1],a=i[2],c=i[3],l=i[4],h=i[5],u=i[6],d=i[7],m=i[8],g=i[9],x=i[10],p=i[11],f=i[12],v=i[13],_=i[14],S=i[15];if(n[0].setComponents(c-r,d-l,p-m,S-f).normalize(),n[1].setComponents(c+r,d+l,p+m,S+f).normalize(),n[2].setComponents(c+o,d+h,p+g,S+v).normalize(),n[3].setComponents(c-o,d-h,p-g,S-v).normalize(),n[4].setComponents(c-a,d-u,p-x,S-_).normalize(),e===Vn)n[5].setComponents(c+a,d+u,p+x,S+_).normalize();else if(e===aa)n[5].setComponents(a,u,x,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),vi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),vi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(vi)}intersectsSprite(t){return vi.center.set(0,0,0),vi.radius=.7071067811865476,vi.applyMatrix4(t.matrixWorld),this.intersectsSphere(vi)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(kr.x=i.normal.x>0?t.max.x:t.min.x,kr.y=i.normal.y>0?t.max.y:t.min.y,kr.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(kr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Mu(){let s=null,t=!1,e=null,n=null;function i(r,o){e(r,o),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Pd(s,t){let e=t.isWebGL2,n=new WeakMap;function i(l,h){let u=l.array,d=l.usage,m=u.byteLength,g=s.createBuffer();s.bindBuffer(h,g),s.bufferData(h,u,d),l.onUploadCallback();let x;if(u instanceof Float32Array)x=s.FLOAT;else if(u instanceof Uint16Array)if(l.isFloat16BufferAttribute)if(e)x=s.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else x=s.UNSIGNED_SHORT;else if(u instanceof Int16Array)x=s.SHORT;else if(u instanceof Uint32Array)x=s.UNSIGNED_INT;else if(u instanceof Int32Array)x=s.INT;else if(u instanceof Int8Array)x=s.BYTE;else if(u instanceof Uint8Array)x=s.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)x=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:g,type:x,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:m}}function r(l,h,u){let d=h.array,m=h._updateRange,g=h.updateRanges;if(s.bindBuffer(u,l),m.count===-1&&g.length===0&&s.bufferSubData(u,0,d),g.length!==0){for(let x=0,p=g.length;x<p;x++){let f=g[x];e?s.bufferSubData(u,f.start*d.BYTES_PER_ELEMENT,d,f.start,f.count):s.bufferSubData(u,f.start*d.BYTES_PER_ELEMENT,d.subarray(f.start,f.start+f.count))}h.clearUpdateRanges()}m.count!==-1&&(e?s.bufferSubData(u,m.offset*d.BYTES_PER_ELEMENT,d,m.offset,m.count):s.bufferSubData(u,m.offset*d.BYTES_PER_ELEMENT,d.subarray(m.offset,m.offset+m.count)),m.count=-1),h.onUploadCallback()}function o(l){return l.isInterleavedBufferAttribute&&(l=l.data),n.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=n.get(l);h&&(s.deleteBuffer(h.buffer),n.delete(l))}function c(l,h){if(l.isGLBufferAttribute){let d=n.get(l);(!d||d.version<l.version)&&n.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}l.isInterleavedBufferAttribute&&(l=l.data);let u=n.get(l);if(u===void 0)n.set(l,i(l,h));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,l,h),u.version=l.version}}return{get:o,remove:a,update:c}}var Sn=class s extends Se{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(i),l=a+1,h=c+1,u=t/a,d=e/c,m=[],g=[],x=[],p=[];for(let f=0;f<h;f++){let v=f*d-o;for(let _=0;_<l;_++){let S=_*u-r;g.push(S,-v,0),x.push(0,0,1),p.push(_/a),p.push(1-f/c)}}for(let f=0;f<c;f++)for(let v=0;v<a;v++){let _=v+l*f,S=v+l*(f+1),P=v+1+l*(f+1),R=v+1+l*f;m.push(_,S,R),m.push(S,P,R)}this.setIndex(m),this.setAttribute("position",new Qt(g,3)),this.setAttribute("normal",new Qt(x,3)),this.setAttribute("uv",new Qt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},Ld=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Id=`#ifdef USE_ALPHAHASH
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
#endif`,Dd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ud=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,zd=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,Nd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Fd=`#ifdef USE_AOMAP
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
#endif`,Od=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Bd=`#ifdef USE_BATCHING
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
#endif`,kd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,Hd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Vd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Gd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Wd=`#ifdef USE_IRIDESCENCE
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
#endif`,qd=`#ifdef USE_BUMPMAP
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
#endif`,Xd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Yd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Zd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$d=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Jd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Kd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,jd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Qd=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,tp=`#define PI 3.141592653589793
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
} // validated`,ep=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,np=`vec3 transformedNormal = objectNormal;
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
#endif`,ip=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,sp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,rp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ap=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,op="gl_FragColor = linearToOutputTexel( gl_FragColor );",cp=`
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
}`,lp=`#ifdef USE_ENVMAP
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
#endif`,hp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,up=`#ifdef USE_ENVMAP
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
#endif`,fp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,dp=`#ifdef USE_ENVMAP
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
#endif`,pp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,mp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,gp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,xp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,_p=`#ifdef USE_GRADIENTMAP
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
}`,vp=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,yp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Mp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Sp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ep=`uniform bool receiveShadow;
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
#endif`,bp=`#ifdef USE_ENVMAP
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
#endif`,Tp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,wp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ap=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Rp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Cp=`PhysicalMaterial material;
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
#endif`,Pp=`struct PhysicalMaterial {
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
}`,Lp=`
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
#endif`,Ip=`#if defined( RE_IndirectDiffuse )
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
#endif`,Dp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Up=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,zp=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Np=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,Fp=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Op=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Bp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,kp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Hp=`#if defined( USE_POINTS_UV )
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
#endif`,Vp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Gp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Wp=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,qp=`#ifdef USE_MORPHNORMALS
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
#endif`,Xp=`#ifdef USE_MORPHTARGETS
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
#endif`,Yp=`#ifdef USE_MORPHTARGETS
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
#endif`,Zp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,$p=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Jp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Qp=`#ifdef USE_NORMALMAP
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
#endif`,tm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,em=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,nm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,im=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,sm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,rm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,am=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,om=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,cm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,lm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,hm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,um=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,fm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,dm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,pm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,mm=`float getShadowMask() {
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
}`,gm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,xm=`#ifdef USE_SKINNING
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
#endif`,_m=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,vm=`#ifdef USE_SKINNING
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
#endif`,ym=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Mm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Sm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Em=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,bm=`#ifdef USE_TRANSMISSION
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
#endif`,Tm=`#ifdef USE_TRANSMISSION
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
#endif`,wm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Am=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Pm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Lm=`uniform sampler2D t2D;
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
}`,Im=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Dm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Um=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Nm=`#include <common>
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
}`,Fm=`#if DEPTH_PACKING == 3200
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
}`,Om=`#define DISTANCE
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
}`,Bm=`#define DISTANCE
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
}`,km=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Hm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vm=`uniform float scale;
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
}`,Gm=`uniform vec3 diffuse;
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
}`,Wm=`#include <common>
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
}`,qm=`uniform vec3 diffuse;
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
}`,Xm=`#define LAMBERT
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
}`,Ym=`#define LAMBERT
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
}`,Zm=`#define MATCAP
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
}`,$m=`#define MATCAP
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
}`,Jm=`#define NORMAL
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
}`,Km=`#define NORMAL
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
}`,jm=`#define PHONG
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
}`,Qm=`#define PHONG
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
}`,tg=`#define STANDARD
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
}`,eg=`#define STANDARD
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
}`,ng=`#define TOON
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
}`,ig=`#define TOON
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
}`,sg=`uniform float size;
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
}`,rg=`uniform vec3 diffuse;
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
}`,ag=`#include <common>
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
}`,og=`uniform vec3 color;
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
}`,cg=`uniform float rotation;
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
}`,lg=`uniform vec3 diffuse;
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
}`,Vt={alphahash_fragment:Ld,alphahash_pars_fragment:Id,alphamap_fragment:Dd,alphamap_pars_fragment:Ud,alphatest_fragment:zd,alphatest_pars_fragment:Nd,aomap_fragment:Fd,aomap_pars_fragment:Od,batching_pars_vertex:Bd,batching_vertex:kd,begin_vertex:Hd,beginnormal_vertex:Vd,bsdfs:Gd,iridescence_fragment:Wd,bumpmap_pars_fragment:qd,clipping_planes_fragment:Xd,clipping_planes_pars_fragment:Yd,clipping_planes_pars_vertex:Zd,clipping_planes_vertex:$d,color_fragment:Jd,color_pars_fragment:Kd,color_pars_vertex:jd,color_vertex:Qd,common:tp,cube_uv_reflection_fragment:ep,defaultnormal_vertex:np,displacementmap_pars_vertex:ip,displacementmap_vertex:sp,emissivemap_fragment:rp,emissivemap_pars_fragment:ap,colorspace_fragment:op,colorspace_pars_fragment:cp,envmap_fragment:lp,envmap_common_pars_fragment:hp,envmap_pars_fragment:up,envmap_pars_vertex:fp,envmap_physical_pars_fragment:bp,envmap_vertex:dp,fog_vertex:pp,fog_pars_vertex:mp,fog_fragment:gp,fog_pars_fragment:xp,gradientmap_pars_fragment:_p,lightmap_fragment:vp,lightmap_pars_fragment:yp,lights_lambert_fragment:Mp,lights_lambert_pars_fragment:Sp,lights_pars_begin:Ep,lights_toon_fragment:Tp,lights_toon_pars_fragment:wp,lights_phong_fragment:Ap,lights_phong_pars_fragment:Rp,lights_physical_fragment:Cp,lights_physical_pars_fragment:Pp,lights_fragment_begin:Lp,lights_fragment_maps:Ip,lights_fragment_end:Dp,logdepthbuf_fragment:Up,logdepthbuf_pars_fragment:zp,logdepthbuf_pars_vertex:Np,logdepthbuf_vertex:Fp,map_fragment:Op,map_pars_fragment:Bp,map_particle_fragment:kp,map_particle_pars_fragment:Hp,metalnessmap_fragment:Vp,metalnessmap_pars_fragment:Gp,morphcolor_vertex:Wp,morphnormal_vertex:qp,morphtarget_pars_vertex:Xp,morphtarget_vertex:Yp,normal_fragment_begin:Zp,normal_fragment_maps:$p,normal_pars_fragment:Jp,normal_pars_vertex:Kp,normal_vertex:jp,normalmap_pars_fragment:Qp,clearcoat_normal_fragment_begin:tm,clearcoat_normal_fragment_maps:em,clearcoat_pars_fragment:nm,iridescence_pars_fragment:im,opaque_fragment:sm,packing:rm,premultiplied_alpha_fragment:am,project_vertex:om,dithering_fragment:cm,dithering_pars_fragment:lm,roughnessmap_fragment:hm,roughnessmap_pars_fragment:um,shadowmap_pars_fragment:fm,shadowmap_pars_vertex:dm,shadowmap_vertex:pm,shadowmask_pars_fragment:mm,skinbase_vertex:gm,skinning_pars_vertex:xm,skinning_vertex:_m,skinnormal_vertex:vm,specularmap_fragment:ym,specularmap_pars_fragment:Mm,tonemapping_fragment:Sm,tonemapping_pars_fragment:Em,transmission_fragment:bm,transmission_pars_fragment:Tm,uv_pars_fragment:wm,uv_pars_vertex:Am,uv_vertex:Rm,worldpos_vertex:Cm,background_vert:Pm,background_frag:Lm,backgroundCube_vert:Im,backgroundCube_frag:Dm,cube_vert:Um,cube_frag:zm,depth_vert:Nm,depth_frag:Fm,distanceRGBA_vert:Om,distanceRGBA_frag:Bm,equirect_vert:km,equirect_frag:Hm,linedashed_vert:Vm,linedashed_frag:Gm,meshbasic_vert:Wm,meshbasic_frag:qm,meshlambert_vert:Xm,meshlambert_frag:Ym,meshmatcap_vert:Zm,meshmatcap_frag:$m,meshnormal_vert:Jm,meshnormal_frag:Km,meshphong_vert:jm,meshphong_frag:Qm,meshphysical_vert:tg,meshphysical_frag:eg,meshtoon_vert:ng,meshtoon_frag:ig,points_vert:sg,points_frag:rg,shadow_vert:ag,shadow_frag:og,sprite_vert:cg,sprite_frag:lg},Mt={common:{diffuse:{value:new Nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Jt}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Jt},normalScale:{value:new gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Nt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0},uvTransform:{value:new Jt}},sprite:{diffuse:{value:new Nt(16777215)},opacity:{value:1},center:{value:new gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}}},Rn={basic:{uniforms:Je([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.fog]),vertexShader:Vt.meshbasic_vert,fragmentShader:Vt.meshbasic_frag},lambert:{uniforms:Je([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new Nt(0)}}]),vertexShader:Vt.meshlambert_vert,fragmentShader:Vt.meshlambert_frag},phong:{uniforms:Je([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new Nt(0)},specular:{value:new Nt(1118481)},shininess:{value:30}}]),vertexShader:Vt.meshphong_vert,fragmentShader:Vt.meshphong_frag},standard:{uniforms:Je([Mt.common,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.roughnessmap,Mt.metalnessmap,Mt.fog,Mt.lights,{emissive:{value:new Nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag},toon:{uniforms:Je([Mt.common,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.gradientmap,Mt.fog,Mt.lights,{emissive:{value:new Nt(0)}}]),vertexShader:Vt.meshtoon_vert,fragmentShader:Vt.meshtoon_frag},matcap:{uniforms:Je([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,{matcap:{value:null}}]),vertexShader:Vt.meshmatcap_vert,fragmentShader:Vt.meshmatcap_frag},points:{uniforms:Je([Mt.points,Mt.fog]),vertexShader:Vt.points_vert,fragmentShader:Vt.points_frag},dashed:{uniforms:Je([Mt.common,Mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Vt.linedashed_vert,fragmentShader:Vt.linedashed_frag},depth:{uniforms:Je([Mt.common,Mt.displacementmap]),vertexShader:Vt.depth_vert,fragmentShader:Vt.depth_frag},normal:{uniforms:Je([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,{opacity:{value:1}}]),vertexShader:Vt.meshnormal_vert,fragmentShader:Vt.meshnormal_frag},sprite:{uniforms:Je([Mt.sprite,Mt.fog]),vertexShader:Vt.sprite_vert,fragmentShader:Vt.sprite_frag},background:{uniforms:{uvTransform:{value:new Jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Vt.background_vert,fragmentShader:Vt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Vt.backgroundCube_vert,fragmentShader:Vt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Vt.cube_vert,fragmentShader:Vt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Vt.equirect_vert,fragmentShader:Vt.equirect_frag},distanceRGBA:{uniforms:Je([Mt.common,Mt.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Vt.distanceRGBA_vert,fragmentShader:Vt.distanceRGBA_frag},shadow:{uniforms:Je([Mt.lights,Mt.fog,{color:{value:new Nt(0)},opacity:{value:1}}]),vertexShader:Vt.shadow_vert,fragmentShader:Vt.shadow_frag}};Rn.physical={uniforms:Je([Rn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Jt},clearcoatNormalScale:{value:new gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Jt},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Jt},sheen:{value:0},sheenColor:{value:new Nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Jt},transmissionSamplerSize:{value:new gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Jt},attenuationDistance:{value:0},attenuationColor:{value:new Nt(0)},specularColor:{value:new Nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Jt},anisotropyVector:{value:new gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Jt}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag};var Hr={r:0,b:0,g:0};function hg(s,t,e,n,i,r,o){let a=new Nt(0),c=r===!0?0:1,l,h,u=null,d=0,m=null;function g(p,f){let v=!1,_=f.isScene===!0?f.background:null;_&&_.isTexture&&(_=(f.backgroundBlurriness>0?e:t).get(_)),_===null?x(a,c):_&&_.isColor&&(x(_,1),v=!0);let S=s.xr.getEnvironmentBlendMode();S==="additive"?n.buffers.color.setClear(0,0,0,1,o):S==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||v)&&s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil),_&&(_.isCubeTexture||_.mapping===Na)?(h===void 0&&(h=new ee(new Ai(1,1,1),new dn({name:"BackgroundCubeMaterial",uniforms:ys(Rn.backgroundCube.uniforms),vertexShader:Rn.backgroundCube.vertexShader,fragmentShader:Rn.backgroundCube.fragmentShader,side:Fe,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(P,R,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=f.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=f.backgroundIntensity,h.material.toneMapped=te.getTransfer(_.colorSpace)!==oe,(u!==_||d!==_.version||m!==s.toneMapping)&&(h.material.needsUpdate=!0,u=_,d=_.version,m=s.toneMapping),h.layers.enableAll(),p.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new ee(new Sn(2,2),new dn({name:"BackgroundMaterial",uniforms:ys(Rn.background.uniforms),vertexShader:Rn.background.vertexShader,fragmentShader:Rn.background.fragmentShader,side:Pn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=f.backgroundIntensity,l.material.toneMapped=te.getTransfer(_.colorSpace)!==oe,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||d!==_.version||m!==s.toneMapping)&&(l.material.needsUpdate=!0,u=_,d=_.version,m=s.toneMapping),l.layers.enableAll(),p.unshift(l,l.geometry,l.material,0,0,null))}function x(p,f){p.getRGB(Hr,yu(s)),n.buffers.color.setClear(Hr.r,Hr.g,Hr.b,f,o)}return{getClearColor:function(){return a},setClearColor:function(p,f=1){a.set(p),c=f,x(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(p){c=p,x(a,c)},render:g}}function ug(s,t,e,n){let i=s.getParameter(s.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:t.get("OES_vertex_array_object"),o=n.isWebGL2||r!==null,a={},c=p(null),l=c,h=!1;function u(L,V,X,G,W){let Z=!1;if(o){let j=x(G,X,V);l!==j&&(l=j,m(l.object)),Z=f(L,G,X,W),Z&&v(L,G,X,W)}else{let j=V.wireframe===!0;(l.geometry!==G.id||l.program!==X.id||l.wireframe!==j)&&(l.geometry=G.id,l.program=X.id,l.wireframe=j,Z=!0)}W!==null&&e.update(W,s.ELEMENT_ARRAY_BUFFER),(Z||h)&&(h=!1,z(L,V,X,G),W!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function d(){return n.isWebGL2?s.createVertexArray():r.createVertexArrayOES()}function m(L){return n.isWebGL2?s.bindVertexArray(L):r.bindVertexArrayOES(L)}function g(L){return n.isWebGL2?s.deleteVertexArray(L):r.deleteVertexArrayOES(L)}function x(L,V,X){let G=X.wireframe===!0,W=a[L.id];W===void 0&&(W={},a[L.id]=W);let Z=W[V.id];Z===void 0&&(Z={},W[V.id]=Z);let j=Z[G];return j===void 0&&(j=p(d()),Z[G]=j),j}function p(L){let V=[],X=[],G=[];for(let W=0;W<i;W++)V[W]=0,X[W]=0,G[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:X,attributeDivisors:G,object:L,attributes:{},index:null}}function f(L,V,X,G){let W=l.attributes,Z=V.attributes,j=0,st=X.getAttributes();for(let N in st)if(st[N].location>=0){let F=W[N],k=Z[N];if(k===void 0&&(N==="instanceMatrix"&&L.instanceMatrix&&(k=L.instanceMatrix),N==="instanceColor"&&L.instanceColor&&(k=L.instanceColor)),F===void 0||F.attribute!==k||k&&F.data!==k.data)return!0;j++}return l.attributesNum!==j||l.index!==G}function v(L,V,X,G){let W={},Z=V.attributes,j=0,st=X.getAttributes();for(let N in st)if(st[N].location>=0){let F=Z[N];F===void 0&&(N==="instanceMatrix"&&L.instanceMatrix&&(F=L.instanceMatrix),N==="instanceColor"&&L.instanceColor&&(F=L.instanceColor));let k={};k.attribute=F,F&&F.data&&(k.data=F.data),W[N]=k,j++}l.attributes=W,l.attributesNum=j,l.index=G}function _(){let L=l.newAttributes;for(let V=0,X=L.length;V<X;V++)L[V]=0}function S(L){P(L,0)}function P(L,V){let X=l.newAttributes,G=l.enabledAttributes,W=l.attributeDivisors;X[L]=1,G[L]===0&&(s.enableVertexAttribArray(L),G[L]=1),W[L]!==V&&((n.isWebGL2?s:t.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](L,V),W[L]=V)}function R(){let L=l.newAttributes,V=l.enabledAttributes;for(let X=0,G=V.length;X<G;X++)V[X]!==L[X]&&(s.disableVertexAttribArray(X),V[X]=0)}function E(L,V,X,G,W,Z,j){j===!0?s.vertexAttribIPointer(L,V,X,W,Z):s.vertexAttribPointer(L,V,X,G,W,Z)}function z(L,V,X,G){if(n.isWebGL2===!1&&(L.isInstancedMesh||G.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;_();let W=G.attributes,Z=X.getAttributes(),j=V.defaultAttributeValues;for(let st in Z){let N=Z[st];if(N.location>=0){let D=W[st];if(D===void 0&&(st==="instanceMatrix"&&L.instanceMatrix&&(D=L.instanceMatrix),st==="instanceColor"&&L.instanceColor&&(D=L.instanceColor)),D!==void 0){let F=D.normalized,k=D.itemSize,it=e.get(D);if(it===void 0)continue;let et=it.buffer,rt=it.type,vt=it.bytesPerElement,xt=n.isWebGL2===!0&&(rt===s.INT||rt===s.UNSIGNED_INT||D.gpuType===cu);if(D.isInterleavedBufferAttribute){let At=D.data,A=At.stride,at=D.offset;if(At.isInstancedInterleavedBuffer){for(let K=0;K<N.locationSize;K++)P(N.location+K,At.meshPerAttribute);L.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=At.meshPerAttribute*At.count)}else for(let K=0;K<N.locationSize;K++)S(N.location+K);s.bindBuffer(s.ARRAY_BUFFER,et);for(let K=0;K<N.locationSize;K++)E(N.location+K,k/N.locationSize,rt,F,A*vt,(at+k/N.locationSize*K)*vt,xt)}else{if(D.isInstancedBufferAttribute){for(let At=0;At<N.locationSize;At++)P(N.location+At,D.meshPerAttribute);L.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=D.meshPerAttribute*D.count)}else for(let At=0;At<N.locationSize;At++)S(N.location+At);s.bindBuffer(s.ARRAY_BUFFER,et);for(let At=0;At<N.locationSize;At++)E(N.location+At,k/N.locationSize,rt,F,k*vt,k/N.locationSize*At*vt,xt)}}else if(j!==void 0){let F=j[st];if(F!==void 0)switch(F.length){case 2:s.vertexAttrib2fv(N.location,F);break;case 3:s.vertexAttrib3fv(N.location,F);break;case 4:s.vertexAttrib4fv(N.location,F);break;default:s.vertexAttrib1fv(N.location,F)}}}}R()}function y(){q();for(let L in a){let V=a[L];for(let X in V){let G=V[X];for(let W in G)g(G[W].object),delete G[W];delete V[X]}delete a[L]}}function b(L){if(a[L.id]===void 0)return;let V=a[L.id];for(let X in V){let G=V[X];for(let W in G)g(G[W].object),delete G[W];delete V[X]}delete a[L.id]}function O(L){for(let V in a){let X=a[V];if(X[L.id]===void 0)continue;let G=X[L.id];for(let W in G)g(G[W].object),delete G[W];delete X[L.id]}}function q(){ot(),h=!0,l!==c&&(l=c,m(l.object))}function ot(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:u,reset:q,resetDefaultState:ot,dispose:y,releaseStatesOfGeometry:b,releaseStatesOfProgram:O,initAttributes:_,enableAttribute:S,disableUnusedAttributes:R}}function fg(s,t,e,n){let i=n.isWebGL2,r;function o(h){r=h}function a(h,u){s.drawArrays(r,h,u),e.update(u,r,1)}function c(h,u,d){if(d===0)return;let m,g;if(i)m=s,g="drawArraysInstanced";else if(m=t.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",m===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[g](r,h,u,d),e.update(u,r,d)}function l(h,u,d){if(d===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<d;g++)this.render(h[g],u[g]);else{m.multiDrawArraysWEBGL(r,h,0,u,0,d);let g=0;for(let x=0;x<d;x++)g+=u[x];e.update(g,r,1)}}this.setMode=o,this.render=a,this.renderInstances=c,this.renderMultiDraw=l}function dg(s,t,e){let n;function i(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let E=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(E){if(E==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext!="undefined"&&s.constructor.name==="WebGL2RenderingContext",a=e.precision!==void 0?e.precision:"highp",c=r(a);c!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",c,"instead."),a=c);let l=o||t.has("WEBGL_draw_buffers"),h=e.logarithmicDepthBuffer===!0,u=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),d=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),x=s.getParameter(s.MAX_VERTEX_ATTRIBS),p=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),f=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),_=d>0,S=o||t.has("OES_texture_float"),P=_&&S,R=o?s.getParameter(s.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:l,getMaxAnisotropy:i,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:h,maxTextures:u,maxVertexTextures:d,maxTextureSize:m,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:p,maxVaryings:f,maxFragmentUniforms:v,vertexTextures:_,floatFragmentTextures:S,floatVertexTextures:P,maxSamples:R}}function pg(s){let t=this,e=null,n=0,i=!1,r=!1,o=new vn,a=new Jt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let m=u.length!==0||d||n!==0||i;return i=d,n=u.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,m){let g=u.clippingPlanes,x=u.clipIntersection,p=u.clipShadows,f=s.get(u);if(!i||g===null||g.length===0||r&&!p)r?h(null):l();else{let v=r?0:n,_=v*4,S=f.clippingState||null;c.value=S,S=h(g,d,_,m);for(let P=0;P!==_;++P)S[P]=e[P];f.clippingState=S,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,m,g){let x=u!==null?u.length:0,p=null;if(x!==0){if(p=c.value,g!==!0||p===null){let f=m+x*4,v=d.matrixWorldInverse;a.getNormalMatrix(v),(p===null||p.length<f)&&(p=new Float32Array(f));for(let _=0,S=m;_!==x;++_,S+=4)o.copy(u[_]).applyMatrix4(v,a),o.normal.toArray(p,S),p[S+3]=o.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}function mg(s){let t=new WeakMap;function e(o,a){return a===Ko?o.mapping=ps:a===jo&&(o.mapping=ms),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ko||a===jo)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new oc(c.height/2);return l.fromEquirectangularTexture(s,o),t.set(o,l),o.addEventListener("dispose",i),e(l.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Ms=class extends ma{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,o=n+t,a=i+e,c=i-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},cs=4,wh=[.125,.215,.35,.446,.526,.582],Si=20,Bo=new Ms,Ah=new Nt,ko=null,Ho=0,Vo=0,yi=(1+Math.sqrt(5))/2,ns=1/yi,Rh=[new I(1,1,1),new I(-1,1,1),new I(1,1,-1),new I(-1,1,-1),new I(0,yi,ns),new I(0,yi,-ns),new I(ns,0,yi),new I(-ns,0,yi),new I(yi,ns,0),new I(-yi,ns,0)],Ci=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){ko=this._renderer.getRenderTarget(),Ho=this._renderer.getActiveCubeFace(),Vo=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,i,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Lh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ph(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ko,Ho,Vo),t.scissorTest=!1,Vr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ps||t.mapping===ms?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ko=this._renderer.getRenderTarget(),Ho=this._renderer.getActiveCubeFace(),Vo=this._renderer.getActiveMipmapLevel();let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:nn,minFilter:nn,generateMipmaps:!1,type:ai,format:un,colorSpace:Wn,depthBuffer:!1},i=Ch(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ch(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=gg(r)),this._blurMaterial=xg(r,t,e)}return i}_compileMaterial(t){let e=new ee(this._lodPlanes[0],t);this._renderer.compile(e,Bo)}_sceneToCubeUV(t,e,n,i){let a=new Ne(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Ah),h.toneMapping=si,h.autoClear=!1;let m=new Be({name:"PMREM.Background",side:Fe,depthWrite:!1,depthTest:!1}),g=new ee(new Ai,m),x=!1,p=t.background;p?p.isColor&&(m.color.copy(p),t.background=null,x=!0):(m.color.copy(Ah),x=!0);for(let f=0;f<6;f++){let v=f%3;v===0?(a.up.set(0,c[f],0),a.lookAt(l[f],0,0)):v===1?(a.up.set(0,0,c[f]),a.lookAt(0,l[f],0)):(a.up.set(0,c[f],0),a.lookAt(0,0,l[f]));let _=this._cubeSize;Vr(i,v*_,f>2?_:0,_,_),h.setRenderTarget(i),x&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=p}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===ps||t.mapping===ms;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Lh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ph());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new ee(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;Vr(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,Bo)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;for(let i=1;i<this._lodPlanes.length;i++){let r=Math.sqrt(this._sigmas[i]*this._sigmas[i]-this._sigmas[i-1]*this._sigmas[i-1]),o=Rh[(i-1)%Rh.length];this._blur(t,i-1,i,r,o)}e.autoClear=n}_blur(t,e,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",r),this._halfBlur(o,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new ee(this._lodPlanes[i],l),d=l.uniforms,m=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*Si-1),x=r/g,p=isFinite(r)?1+Math.floor(h*x):Si;p>Si&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Si}`);let f=[],v=0;for(let E=0;E<Si;++E){let z=E/x,y=Math.exp(-z*z/2);f.push(y),E===0?v+=y:E<p&&(v+=2*y)}for(let E=0;E<f.length;E++)f[E]=f[E]/v;d.envMap.value=t.texture,d.samples.value=p,d.weights.value=f,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:_}=this;d.dTheta.value=g,d.mipInt.value=_-n;let S=this._sizeLods[i],P=3*S*(i>_-cs?i-_+cs:0),R=4*(this._cubeSize-S);Vr(e,P,R,3*S,2*S),c.setRenderTarget(e),c.render(u,Bo)}};function gg(s){let t=[],e=[],n=[],i=s,r=s-cs+1+wh.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);e.push(a);let c=1/a;o>s-cs?c=wh[o-s+cs-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],m=6,g=6,x=3,p=2,f=1,v=new Float32Array(x*g*m),_=new Float32Array(p*g*m),S=new Float32Array(f*g*m);for(let R=0;R<m;R++){let E=R%3*2/3-1,z=R>2?0:-1,y=[E,z,0,E+2/3,z,0,E+2/3,z+1,0,E,z,0,E+2/3,z+1,0,E,z+1,0];v.set(y,x*g*R),_.set(d,p*g*R);let b=[R,R,R,R,R,R];S.set(b,f*g*R)}let P=new Se;P.setAttribute("position",new fe(v,x)),P.setAttribute("uv",new fe(_,p)),P.setAttribute("faceIndex",new fe(S,f)),t.push(P),i>cs&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Ch(s,t,e){let n=new Mn(s,t,e);return n.texture.mapping=Na,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Vr(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function xg(s,t,e){let n=new Float32Array(Si),i=new I(0,1,0);return new dn({name:"SphericalGaussianBlur",defines:{n:Si,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Yc(),fragmentShader:`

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
		`,blending:ii,depthTest:!1,depthWrite:!1})}function Ph(){return new dn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Yc(),fragmentShader:`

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
		`,blending:ii,depthTest:!1,depthWrite:!1})}function Lh(){return new dn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Yc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ii,depthTest:!1,depthWrite:!1})}function Yc(){return`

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
	`}function _g(s){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Ko||c===jo,h=c===ps||c===ms;if(l||h)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let u=t.get(a);return e===null&&(e=new Ci(s)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),t.set(a,u),u.texture}else{if(t.has(a))return t.get(a).texture;{let u=a.image;if(l&&u&&u.height>0||h&&u&&i(u)){e===null&&(e=new Ci(s));let d=l?e.fromEquirectangular(a):e.fromCubemap(a);return t.set(a,d),a.addEventListener("dispose",r),d.texture}else return null}}}return a}function i(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function vg(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(n){n.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(n){let i=e(n);return i===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function yg(s,t,e,n){let i={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);for(let g in d.morphAttributes){let x=d.morphAttributes[g];for(let p=0,f=x.length;p<f;p++)t.remove(x[p])}d.removeEventListener("dispose",o),delete i[d.id];let m=r.get(d);m&&(t.remove(m),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,e.memory.geometries++),d}function c(u){let d=u.attributes;for(let g in d)t.update(d[g],s.ARRAY_BUFFER);let m=u.morphAttributes;for(let g in m){let x=m[g];for(let p=0,f=x.length;p<f;p++)t.update(x[p],s.ARRAY_BUFFER)}}function l(u){let d=[],m=u.index,g=u.attributes.position,x=0;if(m!==null){let v=m.array;x=m.version;for(let _=0,S=v.length;_<S;_+=3){let P=v[_+0],R=v[_+1],E=v[_+2];d.push(P,R,R,E,E,P)}}else if(g!==void 0){let v=g.array;x=g.version;for(let _=0,S=v.length/3-1;_<S;_+=3){let P=_+0,R=_+1,E=_+2;d.push(P,R,R,E,E,P)}}else return;let p=new(_u(d)?pa:da)(d,1);p.version=x;let f=r.get(u);f&&t.remove(f),r.set(u,p)}function h(u){let d=r.get(u);if(d){let m=u.index;m!==null&&d.version<m.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function Mg(s,t,e,n){let i=n.isWebGL2,r;function o(m){r=m}let a,c;function l(m){a=m.type,c=m.bytesPerElement}function h(m,g){s.drawElements(r,g,a,m*c),e.update(g,r,1)}function u(m,g,x){if(x===0)return;let p,f;if(i)p=s,f="drawElementsInstanced";else if(p=t.get("ANGLE_instanced_arrays"),f="drawElementsInstancedANGLE",p===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[f](r,g,a,m*c,x),e.update(g,r,x)}function d(m,g,x){if(x===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let f=0;f<x;f++)this.render(m[f]/c,g[f]);else{p.multiDrawElementsWEBGL(r,g,0,a,m,0,x);let f=0;for(let v=0;v<x;v++)f+=g[v];e.update(f,r,1)}}this.setMode=o,this.setIndex=l,this.render=h,this.renderInstances=u,this.renderMultiDraw=d}function Sg(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Eg(s,t){return s[0]-t[0]}function bg(s,t){return Math.abs(t[1])-Math.abs(s[1])}function Tg(s,t,e){let n={},i=new Float32Array(8),r=new WeakMap,o=new _e,a=[];for(let l=0;l<8;l++)a[l]=[l,0];function c(l,h,u){let d=l.morphTargetInfluences;if(t.isWebGL2===!0){let m=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,g=m!==void 0?m.length:0,x=r.get(h);if(x===void 0||x.count!==g){let L=function(){q.dispose(),r.delete(h),h.removeEventListener("dispose",L)};x!==void 0&&x.texture.dispose();let v=h.morphAttributes.position!==void 0,_=h.morphAttributes.normal!==void 0,S=h.morphAttributes.color!==void 0,P=h.morphAttributes.position||[],R=h.morphAttributes.normal||[],E=h.morphAttributes.color||[],z=0;v===!0&&(z=1),_===!0&&(z=2),S===!0&&(z=3);let y=h.attributes.position.count*z,b=1;y>t.maxTextureSize&&(b=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let O=new Float32Array(y*b*4*g),q=new ha(O,y,b,g);q.type=ni,q.needsUpdate=!0;let ot=z*4;for(let V=0;V<g;V++){let X=P[V],G=R[V],W=E[V],Z=y*b*4*V;for(let j=0;j<X.count;j++){let st=j*ot;v===!0&&(o.fromBufferAttribute(X,j),O[Z+st+0]=o.x,O[Z+st+1]=o.y,O[Z+st+2]=o.z,O[Z+st+3]=0),_===!0&&(o.fromBufferAttribute(G,j),O[Z+st+4]=o.x,O[Z+st+5]=o.y,O[Z+st+6]=o.z,O[Z+st+7]=0),S===!0&&(o.fromBufferAttribute(W,j),O[Z+st+8]=o.x,O[Z+st+9]=o.y,O[Z+st+10]=o.z,O[Z+st+11]=W.itemSize===4?o.w:1)}}x={count:g,texture:q,size:new gt(y,b)},r.set(h,x),h.addEventListener("dispose",L)}let p=0;for(let v=0;v<d.length;v++)p+=d[v];let f=h.morphTargetsRelative?1:1-p;u.getUniforms().setValue(s,"morphTargetBaseInfluence",f),u.getUniforms().setValue(s,"morphTargetInfluences",d),u.getUniforms().setValue(s,"morphTargetsTexture",x.texture,e),u.getUniforms().setValue(s,"morphTargetsTextureSize",x.size)}else{let m=d===void 0?0:d.length,g=n[h.id];if(g===void 0||g.length!==m){g=[];for(let _=0;_<m;_++)g[_]=[_,0];n[h.id]=g}for(let _=0;_<m;_++){let S=g[_];S[0]=_,S[1]=d[_]}g.sort(bg);for(let _=0;_<8;_++)_<m&&g[_][1]?(a[_][0]=g[_][0],a[_][1]=g[_][1]):(a[_][0]=Number.MAX_SAFE_INTEGER,a[_][1]=0);a.sort(Eg);let x=h.morphAttributes.position,p=h.morphAttributes.normal,f=0;for(let _=0;_<8;_++){let S=a[_],P=S[0],R=S[1];P!==Number.MAX_SAFE_INTEGER&&R?(x&&h.getAttribute("morphTarget"+_)!==x[P]&&h.setAttribute("morphTarget"+_,x[P]),p&&h.getAttribute("morphNormal"+_)!==p[P]&&h.setAttribute("morphNormal"+_,p[P]),i[_]=R,f+=R):(x&&h.hasAttribute("morphTarget"+_)===!0&&h.deleteAttribute("morphTarget"+_),p&&h.hasAttribute("morphNormal"+_)===!0&&h.deleteAttribute("morphNormal"+_),i[_]=0)}let v=h.morphTargetsRelative?1:1-f;u.getUniforms().setValue(s,"morphTargetBaseInfluence",v),u.getUniforms().setValue(s,"morphTargetInfluences",i)}}return{update:c}}function wg(s,t,e,n){let i=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=t.get(c,h);if(i.get(u)!==l&&(t.update(u),i.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;i.get(d)!==l&&(d.update(),i.set(d,l))}return u}function o(){i=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var Ss=class extends rn{constructor(t,e,n,i,r,o,a,c,l,h){if(h=h!==void 0?h:Ti,h!==Ti&&h!==_s)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Ti&&(n=Cn),n===void 0&&h===_s&&(n=bi),super(null,i,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Ce,this.minFilter=c!==void 0?c:Ce,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Su=new rn,Eu=new Ss(1,1);Eu.compareFunction=xu;var bu=new ha,Tu=new rc,wu=new ga,Ih=[],Dh=[],Uh=new Float32Array(16),zh=new Float32Array(9),Nh=new Float32Array(4);function ws(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=Ih[i];if(r===void 0&&(r=new Float32Array(i),Ih[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function Pe(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Le(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Oa(s,t){let e=Dh[t];e===void 0&&(e=new Int32Array(t),Dh[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function Ag(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Rg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;s.uniform2fv(this.addr,t),Le(e,t)}}function Cg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Pe(e,t))return;s.uniform3fv(this.addr,t),Le(e,t)}}function Pg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;s.uniform4fv(this.addr,t),Le(e,t)}}function Lg(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Le(e,t)}else{if(Pe(e,n))return;Nh.set(n),s.uniformMatrix2fv(this.addr,!1,Nh),Le(e,n)}}function Ig(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Le(e,t)}else{if(Pe(e,n))return;zh.set(n),s.uniformMatrix3fv(this.addr,!1,zh),Le(e,n)}}function Dg(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Le(e,t)}else{if(Pe(e,n))return;Uh.set(n),s.uniformMatrix4fv(this.addr,!1,Uh),Le(e,n)}}function Ug(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function zg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;s.uniform2iv(this.addr,t),Le(e,t)}}function Ng(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pe(e,t))return;s.uniform3iv(this.addr,t),Le(e,t)}}function Fg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;s.uniform4iv(this.addr,t),Le(e,t)}}function Og(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Bg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;s.uniform2uiv(this.addr,t),Le(e,t)}}function kg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pe(e,t))return;s.uniform3uiv(this.addr,t),Le(e,t)}}function Hg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;s.uniform4uiv(this.addr,t),Le(e,t)}}function Vg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r=this.type===s.SAMPLER_2D_SHADOW?Eu:Su;e.setTexture2D(t||r,i)}function Gg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Tu,i)}function Wg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||wu,i)}function qg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||bu,i)}function Xg(s){switch(s){case 5126:return Ag;case 35664:return Rg;case 35665:return Cg;case 35666:return Pg;case 35674:return Lg;case 35675:return Ig;case 35676:return Dg;case 5124:case 35670:return Ug;case 35667:case 35671:return zg;case 35668:case 35672:return Ng;case 35669:case 35673:return Fg;case 5125:return Og;case 36294:return Bg;case 36295:return kg;case 36296:return Hg;case 35678:case 36198:case 36298:case 36306:case 35682:return Vg;case 35679:case 36299:case 36307:return Gg;case 35680:case 36300:case 36308:case 36293:return Wg;case 36289:case 36303:case 36311:case 36292:return qg}}function Yg(s,t){s.uniform1fv(this.addr,t)}function Zg(s,t){let e=ws(t,this.size,2);s.uniform2fv(this.addr,e)}function $g(s,t){let e=ws(t,this.size,3);s.uniform3fv(this.addr,e)}function Jg(s,t){let e=ws(t,this.size,4);s.uniform4fv(this.addr,e)}function Kg(s,t){let e=ws(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function jg(s,t){let e=ws(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Qg(s,t){let e=ws(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function t0(s,t){s.uniform1iv(this.addr,t)}function e0(s,t){s.uniform2iv(this.addr,t)}function n0(s,t){s.uniform3iv(this.addr,t)}function i0(s,t){s.uniform4iv(this.addr,t)}function s0(s,t){s.uniform1uiv(this.addr,t)}function r0(s,t){s.uniform2uiv(this.addr,t)}function a0(s,t){s.uniform3uiv(this.addr,t)}function o0(s,t){s.uniform4uiv(this.addr,t)}function c0(s,t,e){let n=this.cache,i=t.length,r=Oa(e,i);Pe(n,r)||(s.uniform1iv(this.addr,r),Le(n,r));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||Su,r[o])}function l0(s,t,e){let n=this.cache,i=t.length,r=Oa(e,i);Pe(n,r)||(s.uniform1iv(this.addr,r),Le(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||Tu,r[o])}function h0(s,t,e){let n=this.cache,i=t.length,r=Oa(e,i);Pe(n,r)||(s.uniform1iv(this.addr,r),Le(n,r));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||wu,r[o])}function u0(s,t,e){let n=this.cache,i=t.length,r=Oa(e,i);Pe(n,r)||(s.uniform1iv(this.addr,r),Le(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||bu,r[o])}function f0(s){switch(s){case 5126:return Yg;case 35664:return Zg;case 35665:return $g;case 35666:return Jg;case 35674:return Kg;case 35675:return jg;case 35676:return Qg;case 5124:case 35670:return t0;case 35667:case 35671:return e0;case 35668:case 35672:return n0;case 35669:case 35673:return i0;case 5125:return s0;case 36294:return r0;case 36295:return a0;case 36296:return o0;case 35678:case 36198:case 36298:case 36306:case 35682:return c0;case 35679:case 36299:case 36307:return l0;case 35680:case 36300:case 36308:case 36293:return h0;case 36289:case 36303:case 36311:case 36292:return u0}}var cc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Xg(e.type)}},lc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=f0(e.type)}},hc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(t,e[a.id],n)}}},Go=/(\w+)(\])?(\[|\.)?/g;function Fh(s,t){s.seq.push(t),s.map[t.id]=t}function d0(s,t,e){let n=s.name,i=n.length;for(Go.lastIndex=0;;){let r=Go.exec(n),o=Go.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){Fh(e,l===void 0?new cc(a,s,t):new lc(a,s,t));break}else{let u=e.map[a];u===void 0&&(u=new hc(a),Fh(e,u)),e=u}}}var ds=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=t.getActiveUniform(e,i),o=t.getUniformLocation(e,r.name);d0(r,o,this)}}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let o=t[i];o.id in e&&n.push(o)}return n}};function Oh(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var p0=37297,m0=0;function g0(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}function x0(s){let t=te.getPrimaries(te.workingColorSpace),e=te.getPrimaries(s),n;switch(t===e?n="":t===ra&&e===sa?n="LinearDisplayP3ToLinearSRGB":t===sa&&e===ra&&(n="LinearSRGBToLinearDisplayP3"),s){case Wn:case Fa:return[n,"LinearTransferOETF"];case me:case Xc:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",s),[n,"LinearTransferOETF"]}}function Bh(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+g0(s.getShaderSource(t),o)}else return i}function _0(s,t){let e=x0(t);return`vec4 ${s}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function v0(s,t){let e;switch(t){case Of:e="Linear";break;case Bf:e="Reinhard";break;case kf:e="OptimizedCineon";break;case Wc:e="ACESFilmic";break;case Vf:e="AgX";break;case Hf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function y0(s){return[s.extensionDerivatives||s.envMapCubeUVHeight||s.bumpMap||s.normalMapTangentSpace||s.clearcoatNormalMap||s.flatShading||s.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(s.extensionFragDepth||s.logarithmicDepthBuffer)&&s.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",s.extensionDrawBuffers&&s.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(s.extensionShaderTextureLOD||s.envMap||s.transmission)&&s.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(ls).join(`
`)}function M0(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(ls).join(`
`)}function S0(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function E0(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function ls(s){return s!==""}function kh(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Hh(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var b0=/^[ \t]*#include +<([\w\d./]+)>/gm;function uc(s){return s.replace(b0,w0)}var T0=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function w0(s,t){let e=Vt[t];if(e===void 0){let n=T0.get(t);if(n!==void 0)e=Vt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return uc(e)}var A0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Vh(s){return s.replace(A0,R0)}function R0(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Gh(s){let t="precision "+s.precision+` float;
precision `+s.precision+" int;";return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function C0(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===ru?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===za?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===kn&&(t="SHADOWMAP_TYPE_VSM"),t}function P0(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case ps:case ms:t="ENVMAP_TYPE_CUBE";break;case Na:t="ENVMAP_TYPE_CUBE_UV";break}return t}function L0(s){let t="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===ms&&(t="ENVMAP_MODE_REFRACTION"),t}function I0(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case au:t="ENVMAP_BLENDING_MULTIPLY";break;case Nf:t="ENVMAP_BLENDING_MIX";break;case Ff:t="ENVMAP_BLENDING_ADD";break}return t}function D0(s){let t=s.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function U0(s,t,e,n){let i=s.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=C0(e),l=P0(e),h=L0(e),u=I0(e),d=D0(e),m=e.isWebGL2?"":y0(e),g=M0(e),x=S0(r),p=i.createProgram(),f,v,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(ls).join(`
`),f.length>0&&(f+=`
`),v=[m,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(ls).join(`
`),v.length>0&&(v+=`
`)):(f=[Gh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ls).join(`
`),v=[m,Gh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==si?"#define TONE_MAPPING":"",e.toneMapping!==si?Vt.tonemapping_pars_fragment:"",e.toneMapping!==si?v0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Vt.colorspace_pars_fragment,_0("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ls).join(`
`)),o=uc(o),o=kh(o,e),o=Hh(o,e),a=uc(a),a=kh(a,e),a=Hh(a,e),o=Vh(o),a=Vh(a),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,f=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,v=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===ch?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ch?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let S=_+f+o,P=_+v+a,R=Oh(i,i.VERTEX_SHADER,S),E=Oh(i,i.FRAGMENT_SHADER,P);i.attachShader(p,R),i.attachShader(p,E),e.index0AttributeName!==void 0?i.bindAttribLocation(p,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function z(q){if(s.debug.checkShaderErrors){let ot=i.getProgramInfoLog(p).trim(),L=i.getShaderInfoLog(R).trim(),V=i.getShaderInfoLog(E).trim(),X=!0,G=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(X=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,p,R,E);else{let W=Bh(i,R,"vertex"),Z=Bh(i,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Program Info Log: `+ot+`
`+W+`
`+Z)}else ot!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ot):(L===""||V==="")&&(G=!1);G&&(q.diagnostics={runnable:X,programLog:ot,vertexShader:{log:L,prefix:f},fragmentShader:{log:V,prefix:v}})}i.deleteShader(R),i.deleteShader(E),y=new ds(i,p),b=E0(i,p)}let y;this.getUniforms=function(){return y===void 0&&z(this),y};let b;this.getAttributes=function(){return b===void 0&&z(this),b};let O=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return O===!1&&(O=i.getProgramParameter(p,p0)),O},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=m0++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=R,this.fragmentShader=E,this}var z0=0,fc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new dc(t),e.set(t,n)),n}},dc=class{constructor(t){this.id=z0++,this.code=t,this.usedTimes=0}};function N0(s,t,e,n,i,r,o){let a=new fa,c=new fc,l=[],h=i.isWebGL2,u=i.logarithmicDepthBuffer,d=i.vertexTextures,m=i.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(y){return y===0?"uv":`uv${y}`}function p(y,b,O,q,ot){let L=q.fog,V=ot.geometry,X=y.isMeshStandardMaterial?q.environment:null,G=(y.isMeshStandardMaterial?e:t).get(y.envMap||X),W=G&&G.mapping===Na?G.image.height:null,Z=g[y.type];y.precision!==null&&(m=i.getMaxPrecision(y.precision),m!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",m,"instead."));let j=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,st=j!==void 0?j.length:0,N=0;V.morphAttributes.position!==void 0&&(N=1),V.morphAttributes.normal!==void 0&&(N=2),V.morphAttributes.color!==void 0&&(N=3);let D,F,k,it;if(Z){let Ye=Rn[Z];D=Ye.vertexShader,F=Ye.fragmentShader}else D=y.vertexShader,F=y.fragmentShader,c.update(y),k=c.getVertexShaderID(y),it=c.getFragmentShaderID(y);let et=s.getRenderTarget(),rt=ot.isInstancedMesh===!0,vt=ot.isBatchedMesh===!0,xt=!!y.map,At=!!y.matcap,A=!!G,at=!!y.aoMap,K=!!y.lightMap,ht=!!y.bumpMap,Q=!!y.normalMap,Rt=!!y.displacementMap,bt=!!y.emissiveMap,T=!!y.metalnessMap,M=!!y.roughnessMap,B=y.anisotropy>0,lt=y.clearcoat>0,ut=y.iridescence>0,ft=y.sheen>0,It=y.transmission>0,Et=B&&!!y.anisotropyMap,Ct=lt&&!!y.clearcoatMap,zt=lt&&!!y.clearcoatNormalMap,Bt=lt&&!!y.clearcoatRoughnessMap,C=ut&&!!y.iridescenceMap,dt=ut&&!!y.iridescenceThicknessMap,ct=ft&&!!y.sheenColorMap,mt=ft&&!!y.sheenRoughnessMap,nt=!!y.specularMap,$=!!y.specularColorMap,_t=!!y.specularIntensityMap,Pt=It&&!!y.transmissionMap,Gt=It&&!!y.thicknessMap,Wt=!!y.gradientMap,yt=!!y.alphaMap,U=y.alphaTest>0,Tt=!!y.alphaHash,wt=!!y.extensions,kt=!!V.attributes.uv1,Ft=!!V.attributes.uv2,se=!!V.attributes.uv3,re=si;return y.toneMapped&&(et===null||et.isXRRenderTarget===!0)&&(re=s.toneMapping),{isWebGL2:h,shaderID:Z,shaderType:y.type,shaderName:y.name,vertexShader:D,fragmentShader:F,defines:y.defines,customVertexShaderID:k,customFragmentShaderID:it,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:m,batching:vt,instancing:rt,instancingColor:rt&&ot.instanceColor!==null,supportsVertexTextures:d,outputColorSpace:et===null?s.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:Wn,map:xt,matcap:At,envMap:A,envMapMode:A&&G.mapping,envMapCubeUVHeight:W,aoMap:at,lightMap:K,bumpMap:ht,normalMap:Q,displacementMap:d&&Rt,emissiveMap:bt,normalMapObjectSpace:Q&&y.normalMapType===td,normalMapTangentSpace:Q&&y.normalMapType===gu,metalnessMap:T,roughnessMap:M,anisotropy:B,anisotropyMap:Et,clearcoat:lt,clearcoatMap:Ct,clearcoatNormalMap:zt,clearcoatRoughnessMap:Bt,iridescence:ut,iridescenceMap:C,iridescenceThicknessMap:dt,sheen:ft,sheenColorMap:ct,sheenRoughnessMap:mt,specularMap:nt,specularColorMap:$,specularIntensityMap:_t,transmission:It,transmissionMap:Pt,thicknessMap:Gt,gradientMap:Wt,opaque:y.transparent===!1&&y.blending===us,alphaMap:yt,alphaTest:U,alphaHash:Tt,combine:y.combine,mapUv:xt&&x(y.map.channel),aoMapUv:at&&x(y.aoMap.channel),lightMapUv:K&&x(y.lightMap.channel),bumpMapUv:ht&&x(y.bumpMap.channel),normalMapUv:Q&&x(y.normalMap.channel),displacementMapUv:Rt&&x(y.displacementMap.channel),emissiveMapUv:bt&&x(y.emissiveMap.channel),metalnessMapUv:T&&x(y.metalnessMap.channel),roughnessMapUv:M&&x(y.roughnessMap.channel),anisotropyMapUv:Et&&x(y.anisotropyMap.channel),clearcoatMapUv:Ct&&x(y.clearcoatMap.channel),clearcoatNormalMapUv:zt&&x(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Bt&&x(y.clearcoatRoughnessMap.channel),iridescenceMapUv:C&&x(y.iridescenceMap.channel),iridescenceThicknessMapUv:dt&&x(y.iridescenceThicknessMap.channel),sheenColorMapUv:ct&&x(y.sheenColorMap.channel),sheenRoughnessMapUv:mt&&x(y.sheenRoughnessMap.channel),specularMapUv:nt&&x(y.specularMap.channel),specularColorMapUv:$&&x(y.specularColorMap.channel),specularIntensityMapUv:_t&&x(y.specularIntensityMap.channel),transmissionMapUv:Pt&&x(y.transmissionMap.channel),thicknessMapUv:Gt&&x(y.thicknessMap.channel),alphaMapUv:yt&&x(y.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(Q||B),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,vertexUv1s:kt,vertexUv2s:Ft,vertexUv3s:se,pointsUvs:ot.isPoints===!0&&!!V.attributes.uv&&(xt||yt),fog:!!L,useFog:y.fog===!0,fogExp2:L&&L.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:ot.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:st,morphTextureStride:N,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:s.shadowMap.enabled&&O.length>0,shadowMapType:s.shadowMap.type,toneMapping:re,useLegacyLights:s._useLegacyLights,decodeVideoTexture:xt&&y.map.isVideoTexture===!0&&te.getTransfer(y.map.colorSpace)===oe,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===sn,flipSided:y.side===Fe,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionDerivatives:wt&&y.extensions.derivatives===!0,extensionFragDepth:wt&&y.extensions.fragDepth===!0,extensionDrawBuffers:wt&&y.extensions.drawBuffers===!0,extensionShaderTextureLOD:wt&&y.extensions.shaderTextureLOD===!0,extensionClipCullDistance:wt&&y.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()}}function f(y){let b=[];if(y.shaderID?b.push(y.shaderID):(b.push(y.customVertexShaderID),b.push(y.customFragmentShaderID)),y.defines!==void 0)for(let O in y.defines)b.push(O),b.push(y.defines[O]);return y.isRawShaderMaterial===!1&&(v(b,y),_(b,y),b.push(s.outputColorSpace)),b.push(y.customProgramCacheKey),b.join()}function v(y,b){y.push(b.precision),y.push(b.outputColorSpace),y.push(b.envMapMode),y.push(b.envMapCubeUVHeight),y.push(b.mapUv),y.push(b.alphaMapUv),y.push(b.lightMapUv),y.push(b.aoMapUv),y.push(b.bumpMapUv),y.push(b.normalMapUv),y.push(b.displacementMapUv),y.push(b.emissiveMapUv),y.push(b.metalnessMapUv),y.push(b.roughnessMapUv),y.push(b.anisotropyMapUv),y.push(b.clearcoatMapUv),y.push(b.clearcoatNormalMapUv),y.push(b.clearcoatRoughnessMapUv),y.push(b.iridescenceMapUv),y.push(b.iridescenceThicknessMapUv),y.push(b.sheenColorMapUv),y.push(b.sheenRoughnessMapUv),y.push(b.specularMapUv),y.push(b.specularColorMapUv),y.push(b.specularIntensityMapUv),y.push(b.transmissionMapUv),y.push(b.thicknessMapUv),y.push(b.combine),y.push(b.fogExp2),y.push(b.sizeAttenuation),y.push(b.morphTargetsCount),y.push(b.morphAttributeCount),y.push(b.numDirLights),y.push(b.numPointLights),y.push(b.numSpotLights),y.push(b.numSpotLightMaps),y.push(b.numHemiLights),y.push(b.numRectAreaLights),y.push(b.numDirLightShadows),y.push(b.numPointLightShadows),y.push(b.numSpotLightShadows),y.push(b.numSpotLightShadowsWithMaps),y.push(b.numLightProbes),y.push(b.shadowMapType),y.push(b.toneMapping),y.push(b.numClippingPlanes),y.push(b.numClipIntersection),y.push(b.depthPacking)}function _(y,b){a.disableAll(),b.isWebGL2&&a.enable(0),b.supportsVertexTextures&&a.enable(1),b.instancing&&a.enable(2),b.instancingColor&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),y.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.skinning&&a.enable(4),b.morphTargets&&a.enable(5),b.morphNormals&&a.enable(6),b.morphColors&&a.enable(7),b.premultipliedAlpha&&a.enable(8),b.shadowMapEnabled&&a.enable(9),b.useLegacyLights&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),y.push(a.mask)}function S(y){let b=g[y.type],O;if(b){let q=Rn[b];O=Td.clone(q.uniforms)}else O=y.uniforms;return O}function P(y,b){let O;for(let q=0,ot=l.length;q<ot;q++){let L=l[q];if(L.cacheKey===b){O=L,++O.usedTimes;break}}return O===void 0&&(O=new U0(s,b,y,r),l.push(O)),O}function R(y){if(--y.usedTimes===0){let b=l.indexOf(y);l[b]=l[l.length-1],l.pop(),y.destroy()}}function E(y){c.remove(y)}function z(){c.dispose()}return{getParameters:p,getProgramCacheKey:f,getUniforms:S,acquireProgram:P,releaseProgram:R,releaseShaderCache:E,programs:l,dispose:z}}function F0(){let s=new WeakMap;function t(r){let o=s.get(r);return o===void 0&&(o={},s.set(r,o)),o}function e(r){s.delete(r)}function n(r,o,a){s.get(r)[o]=a}function i(){s=new WeakMap}return{get:t,remove:e,update:n,dispose:i}}function O0(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function Wh(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function qh(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(u,d,m,g,x,p){let f=s[t];return f===void 0?(f={id:u.id,object:u,geometry:d,material:m,groupOrder:g,renderOrder:u.renderOrder,z:x,group:p},s[t]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=m,f.groupOrder=g,f.renderOrder=u.renderOrder,f.z=x,f.group=p),t++,f}function a(u,d,m,g,x,p){let f=o(u,d,m,g,x,p);m.transmission>0?n.push(f):m.transparent===!0?i.push(f):e.push(f)}function c(u,d,m,g,x,p){let f=o(u,d,m,g,x,p);m.transmission>0?n.unshift(f):m.transparent===!0?i.unshift(f):e.unshift(f)}function l(u,d){e.length>1&&e.sort(u||O0),n.length>1&&n.sort(d||Wh),i.length>1&&i.sort(d||Wh)}function h(){for(let u=t,d=s.length;u<d;u++){let m=s[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:a,unshift:c,finish:h,sort:l}}function B0(){let s=new WeakMap;function t(n,i){let r=s.get(n),o;return r===void 0?(o=new qh,s.set(n,[o])):i>=r.length?(o=new qh,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function k0(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new I,color:new Nt};break;case"SpotLight":e={position:new I,direction:new I,color:new Nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new Nt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new Nt,groundColor:new Nt};break;case"RectAreaLight":e={color:new Nt,position:new I,halfWidth:new I,halfHeight:new I};break}return s[t.id]=e,e}}}function H0(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var V0=0;function G0(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function W0(s,t){let e=new k0,n=H0(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new I);let r=new I,o=new Kt,a=new Kt;function c(h,u){let d=0,m=0,g=0;for(let q=0;q<9;q++)i.probe[q].set(0,0,0);let x=0,p=0,f=0,v=0,_=0,S=0,P=0,R=0,E=0,z=0,y=0;h.sort(G0);let b=u===!0?Math.PI:1;for(let q=0,ot=h.length;q<ot;q++){let L=h[q],V=L.color,X=L.intensity,G=L.distance,W=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)d+=V.r*X*b,m+=V.g*X*b,g+=V.b*X*b;else if(L.isLightProbe){for(let Z=0;Z<9;Z++)i.probe[Z].addScaledVector(L.sh.coefficients[Z],X);y++}else if(L.isDirectionalLight){let Z=e.get(L);if(Z.color.copy(L.color).multiplyScalar(L.intensity*b),L.castShadow){let j=L.shadow,st=n.get(L);st.shadowBias=j.bias,st.shadowNormalBias=j.normalBias,st.shadowRadius=j.radius,st.shadowMapSize=j.mapSize,i.directionalShadow[x]=st,i.directionalShadowMap[x]=W,i.directionalShadowMatrix[x]=L.shadow.matrix,S++}i.directional[x]=Z,x++}else if(L.isSpotLight){let Z=e.get(L);Z.position.setFromMatrixPosition(L.matrixWorld),Z.color.copy(V).multiplyScalar(X*b),Z.distance=G,Z.coneCos=Math.cos(L.angle),Z.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),Z.decay=L.decay,i.spot[f]=Z;let j=L.shadow;if(L.map&&(i.spotLightMap[E]=L.map,E++,j.updateMatrices(L),L.castShadow&&z++),i.spotLightMatrix[f]=j.matrix,L.castShadow){let st=n.get(L);st.shadowBias=j.bias,st.shadowNormalBias=j.normalBias,st.shadowRadius=j.radius,st.shadowMapSize=j.mapSize,i.spotShadow[f]=st,i.spotShadowMap[f]=W,R++}f++}else if(L.isRectAreaLight){let Z=e.get(L);Z.color.copy(V).multiplyScalar(X),Z.halfWidth.set(L.width*.5,0,0),Z.halfHeight.set(0,L.height*.5,0),i.rectArea[v]=Z,v++}else if(L.isPointLight){let Z=e.get(L);if(Z.color.copy(L.color).multiplyScalar(L.intensity*b),Z.distance=L.distance,Z.decay=L.decay,L.castShadow){let j=L.shadow,st=n.get(L);st.shadowBias=j.bias,st.shadowNormalBias=j.normalBias,st.shadowRadius=j.radius,st.shadowMapSize=j.mapSize,st.shadowCameraNear=j.camera.near,st.shadowCameraFar=j.camera.far,i.pointShadow[p]=st,i.pointShadowMap[p]=W,i.pointShadowMatrix[p]=L.shadow.matrix,P++}i.point[p]=Z,p++}else if(L.isHemisphereLight){let Z=e.get(L);Z.skyColor.copy(L.color).multiplyScalar(X*b),Z.groundColor.copy(L.groundColor).multiplyScalar(X*b),i.hemi[_]=Z,_++}}v>0&&(t.isWebGL2?s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Mt.LTC_FLOAT_1,i.rectAreaLTC2=Mt.LTC_FLOAT_2):(i.rectAreaLTC1=Mt.LTC_HALF_1,i.rectAreaLTC2=Mt.LTC_HALF_2):s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Mt.LTC_FLOAT_1,i.rectAreaLTC2=Mt.LTC_FLOAT_2):s.has("OES_texture_half_float_linear")===!0?(i.rectAreaLTC1=Mt.LTC_HALF_1,i.rectAreaLTC2=Mt.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),i.ambient[0]=d,i.ambient[1]=m,i.ambient[2]=g;let O=i.hash;(O.directionalLength!==x||O.pointLength!==p||O.spotLength!==f||O.rectAreaLength!==v||O.hemiLength!==_||O.numDirectionalShadows!==S||O.numPointShadows!==P||O.numSpotShadows!==R||O.numSpotMaps!==E||O.numLightProbes!==y)&&(i.directional.length=x,i.spot.length=f,i.rectArea.length=v,i.point.length=p,i.hemi.length=_,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.pointShadow.length=P,i.pointShadowMap.length=P,i.spotShadow.length=R,i.spotShadowMap.length=R,i.directionalShadowMatrix.length=S,i.pointShadowMatrix.length=P,i.spotLightMatrix.length=R+E-z,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=z,i.numLightProbes=y,O.directionalLength=x,O.pointLength=p,O.spotLength=f,O.rectAreaLength=v,O.hemiLength=_,O.numDirectionalShadows=S,O.numPointShadows=P,O.numSpotShadows=R,O.numSpotMaps=E,O.numLightProbes=y,i.version=V0++)}function l(h,u){let d=0,m=0,g=0,x=0,p=0,f=u.matrixWorldInverse;for(let v=0,_=h.length;v<_;v++){let S=h[v];if(S.isDirectionalLight){let P=i.directional[d];P.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),P.direction.sub(r),P.direction.transformDirection(f),d++}else if(S.isSpotLight){let P=i.spot[g];P.position.setFromMatrixPosition(S.matrixWorld),P.position.applyMatrix4(f),P.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),P.direction.sub(r),P.direction.transformDirection(f),g++}else if(S.isRectAreaLight){let P=i.rectArea[x];P.position.setFromMatrixPosition(S.matrixWorld),P.position.applyMatrix4(f),a.identity(),o.copy(S.matrixWorld),o.premultiply(f),a.extractRotation(o),P.halfWidth.set(S.width*.5,0,0),P.halfHeight.set(0,S.height*.5,0),P.halfWidth.applyMatrix4(a),P.halfHeight.applyMatrix4(a),x++}else if(S.isPointLight){let P=i.point[m];P.position.setFromMatrixPosition(S.matrixWorld),P.position.applyMatrix4(f),m++}else if(S.isHemisphereLight){let P=i.hemi[p];P.direction.setFromMatrixPosition(S.matrixWorld),P.direction.transformDirection(f),p++}}}return{setup:c,setupView:l,state:i}}function Xh(s,t){let e=new W0(s,t),n=[],i=[];function r(){n.length=0,i.length=0}function o(u){n.push(u)}function a(u){i.push(u)}function c(u){e.setup(n,u)}function l(u){e.setupView(n,u)}return{init:r,state:{lightsArray:n,shadowsArray:i,lights:e},setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function q0(s,t){let e=new WeakMap;function n(r,o=0){let a=e.get(r),c;return a===void 0?(c=new Xh(s,t),e.set(r,[c])):o>=a.length?(c=new Xh(s,t),a.push(c)):c=a[o],c}function i(){e=new WeakMap}return{get:n,dispose:i}}var pc=class extends Xn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=jf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},mc=class extends Xn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},X0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Y0=`uniform sampler2D shadow_pass;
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
}`;function Z0(s,t,e){let n=new Ri,i=new gt,r=new gt,o=new _e,a=new pc({depthPacking:Qf}),c=new mc,l={},h=e.maxTextureSize,u={[Pn]:Fe,[Fe]:Pn,[sn]:sn},d=new dn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new gt},radius:{value:4}},vertexShader:X0,fragmentShader:Y0}),m=d.clone();m.defines.HORIZONTAL_PASS=1;let g=new Se;g.setAttribute("position",new fe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ee(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ru;let f=this.type;this.render=function(R,E,z){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||R.length===0)return;let y=s.getRenderTarget(),b=s.getActiveCubeFace(),O=s.getActiveMipmapLevel(),q=s.state;q.setBlending(ii),q.buffers.color.setClear(1,1,1,1),q.buffers.depth.setTest(!0),q.setScissorTest(!1);let ot=f!==kn&&this.type===kn,L=f===kn&&this.type!==kn;for(let V=0,X=R.length;V<X;V++){let G=R[V],W=G.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",G,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;i.copy(W.mapSize);let Z=W.getFrameExtents();if(i.multiply(Z),r.copy(W.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/Z.x),i.x=r.x*Z.x,W.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/Z.y),i.y=r.y*Z.y,W.mapSize.y=r.y)),W.map===null||ot===!0||L===!0){let st=this.type!==kn?{minFilter:Ce,magFilter:Ce}:{};W.map!==null&&W.map.dispose(),W.map=new Mn(i.x,i.y,st),W.map.texture.name=G.name+".shadowMap",W.camera.updateProjectionMatrix()}s.setRenderTarget(W.map),s.clear();let j=W.getViewportCount();for(let st=0;st<j;st++){let N=W.getViewport(st);o.set(r.x*N.x,r.y*N.y,r.x*N.z,r.y*N.w),q.viewport(o),W.updateMatrices(G,st),n=W.getFrustum(),S(E,z,W.camera,G,this.type)}W.isPointLightShadow!==!0&&this.type===kn&&v(W,z),W.needsUpdate=!1}f=this.type,p.needsUpdate=!1,s.setRenderTarget(y,b,O)};function v(R,E){let z=t.update(x);d.defines.VSM_SAMPLES!==R.blurSamples&&(d.defines.VSM_SAMPLES=R.blurSamples,m.defines.VSM_SAMPLES=R.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new Mn(i.x,i.y)),d.uniforms.shadow_pass.value=R.map.texture,d.uniforms.resolution.value=R.mapSize,d.uniforms.radius.value=R.radius,s.setRenderTarget(R.mapPass),s.clear(),s.renderBufferDirect(E,null,z,d,x,null),m.uniforms.shadow_pass.value=R.mapPass.texture,m.uniforms.resolution.value=R.mapSize,m.uniforms.radius.value=R.radius,s.setRenderTarget(R.map),s.clear(),s.renderBufferDirect(E,null,z,m,x,null)}function _(R,E,z,y){let b=null,O=z.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(O!==void 0)b=O;else if(b=z.isPointLight===!0?c:a,s.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){let q=b.uuid,ot=E.uuid,L=l[q];L===void 0&&(L={},l[q]=L);let V=L[ot];V===void 0&&(V=b.clone(),L[ot]=V,E.addEventListener("dispose",P)),b=V}if(b.visible=E.visible,b.wireframe=E.wireframe,y===kn?b.side=E.shadowSide!==null?E.shadowSide:E.side:b.side=E.shadowSide!==null?E.shadowSide:u[E.side],b.alphaMap=E.alphaMap,b.alphaTest=E.alphaTest,b.map=E.map,b.clipShadows=E.clipShadows,b.clippingPlanes=E.clippingPlanes,b.clipIntersection=E.clipIntersection,b.displacementMap=E.displacementMap,b.displacementScale=E.displacementScale,b.displacementBias=E.displacementBias,b.wireframeLinewidth=E.wireframeLinewidth,b.linewidth=E.linewidth,z.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let q=s.properties.get(b);q.light=z}return b}function S(R,E,z,y,b){if(R.visible===!1)return;if(R.layers.test(E.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&b===kn)&&(!R.frustumCulled||n.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,R.matrixWorld);let ot=t.update(R),L=R.material;if(Array.isArray(L)){let V=ot.groups;for(let X=0,G=V.length;X<G;X++){let W=V[X],Z=L[W.materialIndex];if(Z&&Z.visible){let j=_(R,Z,y,b);R.onBeforeShadow(s,R,E,z,ot,j,W),s.renderBufferDirect(z,null,ot,j,R,W),R.onAfterShadow(s,R,E,z,ot,j,W)}}}else if(L.visible){let V=_(R,L,y,b);R.onBeforeShadow(s,R,E,z,ot,V,null),s.renderBufferDirect(z,null,ot,V,R,null),R.onAfterShadow(s,R,E,z,ot,V,null)}}let q=R.children;for(let ot=0,L=q.length;ot<L;ot++)S(q[ot],E,z,y,b)}function P(R){R.target.removeEventListener("dispose",P);for(let z in l){let y=l[z],b=R.target.uuid;b in y&&(y[b].dispose(),delete y[b])}}}function $0(s,t,e){let n=e.isWebGL2;function i(){let U=!1,Tt=new _e,wt=null,kt=new _e(0,0,0,0);return{setMask:function(Ft){wt!==Ft&&!U&&(s.colorMask(Ft,Ft,Ft,Ft),wt=Ft)},setLocked:function(Ft){U=Ft},setClear:function(Ft,se,re,Ie,Ye){Ye===!0&&(Ft*=Ie,se*=Ie,re*=Ie),Tt.set(Ft,se,re,Ie),kt.equals(Tt)===!1&&(s.clearColor(Ft,se,re,Ie),kt.copy(Tt))},reset:function(){U=!1,wt=null,kt.set(-1,0,0,0)}}}function r(){let U=!1,Tt=null,wt=null,kt=null;return{setTest:function(Ft){Ft?vt(s.DEPTH_TEST):xt(s.DEPTH_TEST)},setMask:function(Ft){Tt!==Ft&&!U&&(s.depthMask(Ft),Tt=Ft)},setFunc:function(Ft){if(wt!==Ft){switch(Ft){case Cf:s.depthFunc(s.NEVER);break;case Pf:s.depthFunc(s.ALWAYS);break;case Lf:s.depthFunc(s.LESS);break;case ta:s.depthFunc(s.LEQUAL);break;case If:s.depthFunc(s.EQUAL);break;case Df:s.depthFunc(s.GEQUAL);break;case Uf:s.depthFunc(s.GREATER);break;case zf:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}wt=Ft}},setLocked:function(Ft){U=Ft},setClear:function(Ft){kt!==Ft&&(s.clearDepth(Ft),kt=Ft)},reset:function(){U=!1,Tt=null,wt=null,kt=null}}}function o(){let U=!1,Tt=null,wt=null,kt=null,Ft=null,se=null,re=null,Ie=null,Ye=null;return{setTest:function(ae){U||(ae?vt(s.STENCIL_TEST):xt(s.STENCIL_TEST))},setMask:function(ae){Tt!==ae&&!U&&(s.stencilMask(ae),Tt=ae)},setFunc:function(ae,Ze,An){(wt!==ae||kt!==Ze||Ft!==An)&&(s.stencilFunc(ae,Ze,An),wt=ae,kt=Ze,Ft=An)},setOp:function(ae,Ze,An){(se!==ae||re!==Ze||Ie!==An)&&(s.stencilOp(ae,Ze,An),se=ae,re=Ze,Ie=An)},setLocked:function(ae){U=ae},setClear:function(ae){Ye!==ae&&(s.clearStencil(ae),Ye=ae)},reset:function(){U=!1,Tt=null,wt=null,kt=null,Ft=null,se=null,re=null,Ie=null,Ye=null}}}let a=new i,c=new r,l=new o,h=new WeakMap,u=new WeakMap,d={},m={},g=new WeakMap,x=[],p=null,f=!1,v=null,_=null,S=null,P=null,R=null,E=null,z=null,y=new Nt(0,0,0),b=0,O=!1,q=null,ot=null,L=null,V=null,X=null,G=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,Z=0,j=s.getParameter(s.VERSION);j.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(j)[1]),W=Z>=1):j.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),W=Z>=2);let st=null,N={},D=s.getParameter(s.SCISSOR_BOX),F=s.getParameter(s.VIEWPORT),k=new _e().fromArray(D),it=new _e().fromArray(F);function et(U,Tt,wt,kt){let Ft=new Uint8Array(4),se=s.createTexture();s.bindTexture(U,se),s.texParameteri(U,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(U,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let re=0;re<wt;re++)n&&(U===s.TEXTURE_3D||U===s.TEXTURE_2D_ARRAY)?s.texImage3D(Tt,0,s.RGBA,1,1,kt,0,s.RGBA,s.UNSIGNED_BYTE,Ft):s.texImage2D(Tt+re,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Ft);return se}let rt={};rt[s.TEXTURE_2D]=et(s.TEXTURE_2D,s.TEXTURE_2D,1),rt[s.TEXTURE_CUBE_MAP]=et(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(rt[s.TEXTURE_2D_ARRAY]=et(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),rt[s.TEXTURE_3D]=et(s.TEXTURE_3D,s.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),c.setClear(1),l.setClear(0),vt(s.DEPTH_TEST),c.setFunc(ta),bt(!1),T(Al),vt(s.CULL_FACE),Q(ii);function vt(U){d[U]!==!0&&(s.enable(U),d[U]=!0)}function xt(U){d[U]!==!1&&(s.disable(U),d[U]=!1)}function At(U,Tt){return m[U]!==Tt?(s.bindFramebuffer(U,Tt),m[U]=Tt,n&&(U===s.DRAW_FRAMEBUFFER&&(m[s.FRAMEBUFFER]=Tt),U===s.FRAMEBUFFER&&(m[s.DRAW_FRAMEBUFFER]=Tt)),!0):!1}function A(U,Tt){let wt=x,kt=!1;if(U)if(wt=g.get(Tt),wt===void 0&&(wt=[],g.set(Tt,wt)),U.isWebGLMultipleRenderTargets){let Ft=U.texture;if(wt.length!==Ft.length||wt[0]!==s.COLOR_ATTACHMENT0){for(let se=0,re=Ft.length;se<re;se++)wt[se]=s.COLOR_ATTACHMENT0+se;wt.length=Ft.length,kt=!0}}else wt[0]!==s.COLOR_ATTACHMENT0&&(wt[0]=s.COLOR_ATTACHMENT0,kt=!0);else wt[0]!==s.BACK&&(wt[0]=s.BACK,kt=!0);kt&&(e.isWebGL2?s.drawBuffers(wt):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(wt))}function at(U){return p!==U?(s.useProgram(U),p=U,!0):!1}let K={[Mi]:s.FUNC_ADD,[pf]:s.FUNC_SUBTRACT,[mf]:s.FUNC_REVERSE_SUBTRACT};if(n)K[Pl]=s.MIN,K[Ll]=s.MAX;else{let U=t.get("EXT_blend_minmax");U!==null&&(K[Pl]=U.MIN_EXT,K[Ll]=U.MAX_EXT)}let ht={[gf]:s.ZERO,[xf]:s.ONE,[_f]:s.SRC_COLOR,[$o]:s.SRC_ALPHA,[bf]:s.SRC_ALPHA_SATURATE,[Sf]:s.DST_COLOR,[yf]:s.DST_ALPHA,[vf]:s.ONE_MINUS_SRC_COLOR,[Jo]:s.ONE_MINUS_SRC_ALPHA,[Ef]:s.ONE_MINUS_DST_COLOR,[Mf]:s.ONE_MINUS_DST_ALPHA,[Tf]:s.CONSTANT_COLOR,[wf]:s.ONE_MINUS_CONSTANT_COLOR,[Af]:s.CONSTANT_ALPHA,[Rf]:s.ONE_MINUS_CONSTANT_ALPHA};function Q(U,Tt,wt,kt,Ft,se,re,Ie,Ye,ae){if(U===ii){f===!0&&(xt(s.BLEND),f=!1);return}if(f===!1&&(vt(s.BLEND),f=!0),U!==df){if(U!==v||ae!==O){if((_!==Mi||R!==Mi)&&(s.blendEquation(s.FUNC_ADD),_=Mi,R=Mi),ae)switch(U){case us:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Qr:s.blendFunc(s.ONE,s.ONE);break;case Rl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Cl:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case us:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Qr:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Rl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Cl:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}S=null,P=null,E=null,z=null,y.set(0,0,0),b=0,v=U,O=ae}return}Ft=Ft||Tt,se=se||wt,re=re||kt,(Tt!==_||Ft!==R)&&(s.blendEquationSeparate(K[Tt],K[Ft]),_=Tt,R=Ft),(wt!==S||kt!==P||se!==E||re!==z)&&(s.blendFuncSeparate(ht[wt],ht[kt],ht[se],ht[re]),S=wt,P=kt,E=se,z=re),(Ie.equals(y)===!1||Ye!==b)&&(s.blendColor(Ie.r,Ie.g,Ie.b,Ye),y.copy(Ie),b=Ye),v=U,O=!1}function Rt(U,Tt){U.side===sn?xt(s.CULL_FACE):vt(s.CULL_FACE);let wt=U.side===Fe;Tt&&(wt=!wt),bt(wt),U.blending===us&&U.transparent===!1?Q(ii):Q(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),c.setFunc(U.depthFunc),c.setTest(U.depthTest),c.setMask(U.depthWrite),a.setMask(U.colorWrite);let kt=U.stencilWrite;l.setTest(kt),kt&&(l.setMask(U.stencilWriteMask),l.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),l.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),B(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?vt(s.SAMPLE_ALPHA_TO_COVERAGE):xt(s.SAMPLE_ALPHA_TO_COVERAGE)}function bt(U){q!==U&&(U?s.frontFace(s.CW):s.frontFace(s.CCW),q=U)}function T(U){U!==uf?(vt(s.CULL_FACE),U!==ot&&(U===Al?s.cullFace(s.BACK):U===ff?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):xt(s.CULL_FACE),ot=U}function M(U){U!==L&&(W&&s.lineWidth(U),L=U)}function B(U,Tt,wt){U?(vt(s.POLYGON_OFFSET_FILL),(V!==Tt||X!==wt)&&(s.polygonOffset(Tt,wt),V=Tt,X=wt)):xt(s.POLYGON_OFFSET_FILL)}function lt(U){U?vt(s.SCISSOR_TEST):xt(s.SCISSOR_TEST)}function ut(U){U===void 0&&(U=s.TEXTURE0+G-1),st!==U&&(s.activeTexture(U),st=U)}function ft(U,Tt,wt){wt===void 0&&(st===null?wt=s.TEXTURE0+G-1:wt=st);let kt=N[wt];kt===void 0&&(kt={type:void 0,texture:void 0},N[wt]=kt),(kt.type!==U||kt.texture!==Tt)&&(st!==wt&&(s.activeTexture(wt),st=wt),s.bindTexture(U,Tt||rt[U]),kt.type=U,kt.texture=Tt)}function It(){let U=N[st];U!==void 0&&U.type!==void 0&&(s.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function Et(){try{s.compressedTexImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ct(){try{s.compressedTexImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function zt(){try{s.texSubImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Bt(){try{s.texSubImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function C(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function dt(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ct(){try{s.texStorage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function mt(){try{s.texStorage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function nt(){try{s.texImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function $(){try{s.texImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function _t(U){k.equals(U)===!1&&(s.scissor(U.x,U.y,U.z,U.w),k.copy(U))}function Pt(U){it.equals(U)===!1&&(s.viewport(U.x,U.y,U.z,U.w),it.copy(U))}function Gt(U,Tt){let wt=u.get(Tt);wt===void 0&&(wt=new WeakMap,u.set(Tt,wt));let kt=wt.get(U);kt===void 0&&(kt=s.getUniformBlockIndex(Tt,U.name),wt.set(U,kt))}function Wt(U,Tt){let kt=u.get(Tt).get(U);h.get(Tt)!==kt&&(s.uniformBlockBinding(Tt,kt,U.__bindingPointIndex),h.set(Tt,kt))}function yt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),n===!0&&(s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null)),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),d={},st=null,N={},m={},g=new WeakMap,x=[],p=null,f=!1,v=null,_=null,S=null,P=null,R=null,E=null,z=null,y=new Nt(0,0,0),b=0,O=!1,q=null,ot=null,L=null,V=null,X=null,k.set(0,0,s.canvas.width,s.canvas.height),it.set(0,0,s.canvas.width,s.canvas.height),a.reset(),c.reset(),l.reset()}return{buffers:{color:a,depth:c,stencil:l},enable:vt,disable:xt,bindFramebuffer:At,drawBuffers:A,useProgram:at,setBlending:Q,setMaterial:Rt,setFlipSided:bt,setCullFace:T,setLineWidth:M,setPolygonOffset:B,setScissorTest:lt,activeTexture:ut,bindTexture:ft,unbindTexture:It,compressedTexImage2D:Et,compressedTexImage3D:Ct,texImage2D:nt,texImage3D:$,updateUBOMapping:Gt,uniformBlockBinding:Wt,texStorage2D:ct,texStorage3D:mt,texSubImage2D:zt,texSubImage3D:Bt,compressedTexSubImage2D:C,compressedTexSubImage3D:dt,scissor:_t,viewport:Pt,reset:yt}}function J0(s,t,e,n,i,r,o){let a=i.isWebGL2,c=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,u,d=new WeakMap,m=!1;try{m=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(T){}function g(T,M){return m?new OffscreenCanvas(T,M):oa("canvas")}function x(T,M,B,lt){let ut=1;if((T.width>lt||T.height>lt)&&(ut=lt/Math.max(T.width,T.height)),ut<1||M===!0)if(typeof HTMLImageElement!="undefined"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&T instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&T instanceof ImageBitmap){let ft=M?ic:Math.floor,It=ft(ut*T.width),Et=ft(ut*T.height);u===void 0&&(u=g(It,Et));let Ct=B?g(It,Et):u;return Ct.width=It,Ct.height=Et,Ct.getContext("2d").drawImage(T,0,0,It,Et),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+T.width+"x"+T.height+") to ("+It+"x"+Et+")."),Ct}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+T.width+"x"+T.height+")."),T;return T}function p(T){return lh(T.width)&&lh(T.height)}function f(T){return a?!1:T.wrapS!==yn||T.wrapT!==yn||T.minFilter!==Ce&&T.minFilter!==nn}function v(T,M){return T.generateMipmaps&&M&&T.minFilter!==Ce&&T.minFilter!==nn}function _(T){s.generateMipmap(T)}function S(T,M,B,lt,ut=!1){if(a===!1)return M;if(T!==null){if(s[T]!==void 0)return s[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let ft=M;if(M===s.RED&&(B===s.FLOAT&&(ft=s.R32F),B===s.HALF_FLOAT&&(ft=s.R16F),B===s.UNSIGNED_BYTE&&(ft=s.R8)),M===s.RED_INTEGER&&(B===s.UNSIGNED_BYTE&&(ft=s.R8UI),B===s.UNSIGNED_SHORT&&(ft=s.R16UI),B===s.UNSIGNED_INT&&(ft=s.R32UI),B===s.BYTE&&(ft=s.R8I),B===s.SHORT&&(ft=s.R16I),B===s.INT&&(ft=s.R32I)),M===s.RG&&(B===s.FLOAT&&(ft=s.RG32F),B===s.HALF_FLOAT&&(ft=s.RG16F),B===s.UNSIGNED_BYTE&&(ft=s.RG8)),M===s.RGBA){let It=ut?ia:te.getTransfer(lt);B===s.FLOAT&&(ft=s.RGBA32F),B===s.HALF_FLOAT&&(ft=s.RGBA16F),B===s.UNSIGNED_BYTE&&(ft=It===oe?s.SRGB8_ALPHA8:s.RGBA8),B===s.UNSIGNED_SHORT_4_4_4_4&&(ft=s.RGBA4),B===s.UNSIGNED_SHORT_5_5_5_1&&(ft=s.RGB5_A1)}return(ft===s.R16F||ft===s.R32F||ft===s.RG16F||ft===s.RG32F||ft===s.RGBA16F||ft===s.RGBA32F)&&t.get("EXT_color_buffer_float"),ft}function P(T,M,B){return v(T,B)===!0||T.isFramebufferTexture&&T.minFilter!==Ce&&T.minFilter!==nn?Math.log2(Math.max(M.width,M.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?M.mipmaps.length:1}function R(T){return T===Ce||T===Il||T===fo?s.NEAREST:s.LINEAR}function E(T){let M=T.target;M.removeEventListener("dispose",E),y(M),M.isVideoTexture&&h.delete(M)}function z(T){let M=T.target;M.removeEventListener("dispose",z),O(M)}function y(T){let M=n.get(T);if(M.__webglInit===void 0)return;let B=T.source,lt=d.get(B);if(lt){let ut=lt[M.__cacheKey];ut.usedTimes--,ut.usedTimes===0&&b(T),Object.keys(lt).length===0&&d.delete(B)}n.remove(T)}function b(T){let M=n.get(T);s.deleteTexture(M.__webglTexture);let B=T.source,lt=d.get(B);delete lt[M.__cacheKey],o.memory.textures--}function O(T){let M=T.texture,B=n.get(T),lt=n.get(M);if(lt.__webglTexture!==void 0&&(s.deleteTexture(lt.__webglTexture),o.memory.textures--),T.depthTexture&&T.depthTexture.dispose(),T.isWebGLCubeRenderTarget)for(let ut=0;ut<6;ut++){if(Array.isArray(B.__webglFramebuffer[ut]))for(let ft=0;ft<B.__webglFramebuffer[ut].length;ft++)s.deleteFramebuffer(B.__webglFramebuffer[ut][ft]);else s.deleteFramebuffer(B.__webglFramebuffer[ut]);B.__webglDepthbuffer&&s.deleteRenderbuffer(B.__webglDepthbuffer[ut])}else{if(Array.isArray(B.__webglFramebuffer))for(let ut=0;ut<B.__webglFramebuffer.length;ut++)s.deleteFramebuffer(B.__webglFramebuffer[ut]);else s.deleteFramebuffer(B.__webglFramebuffer);if(B.__webglDepthbuffer&&s.deleteRenderbuffer(B.__webglDepthbuffer),B.__webglMultisampledFramebuffer&&s.deleteFramebuffer(B.__webglMultisampledFramebuffer),B.__webglColorRenderbuffer)for(let ut=0;ut<B.__webglColorRenderbuffer.length;ut++)B.__webglColorRenderbuffer[ut]&&s.deleteRenderbuffer(B.__webglColorRenderbuffer[ut]);B.__webglDepthRenderbuffer&&s.deleteRenderbuffer(B.__webglDepthRenderbuffer)}if(T.isWebGLMultipleRenderTargets)for(let ut=0,ft=M.length;ut<ft;ut++){let It=n.get(M[ut]);It.__webglTexture&&(s.deleteTexture(It.__webglTexture),o.memory.textures--),n.remove(M[ut])}n.remove(M),n.remove(T)}let q=0;function ot(){q=0}function L(){let T=q;return T>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+i.maxTextures),q+=1,T}function V(T){let M=[];return M.push(T.wrapS),M.push(T.wrapT),M.push(T.wrapR||0),M.push(T.magFilter),M.push(T.minFilter),M.push(T.anisotropy),M.push(T.internalFormat),M.push(T.format),M.push(T.type),M.push(T.generateMipmaps),M.push(T.premultiplyAlpha),M.push(T.flipY),M.push(T.unpackAlignment),M.push(T.colorSpace),M.join()}function X(T,M){let B=n.get(T);if(T.isVideoTexture&&Rt(T),T.isRenderTargetTexture===!1&&T.version>0&&B.__version!==T.version){let lt=T.image;if(lt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(lt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{k(B,T,M);return}}e.bindTexture(s.TEXTURE_2D,B.__webglTexture,s.TEXTURE0+M)}function G(T,M){let B=n.get(T);if(T.version>0&&B.__version!==T.version){k(B,T,M);return}e.bindTexture(s.TEXTURE_2D_ARRAY,B.__webglTexture,s.TEXTURE0+M)}function W(T,M){let B=n.get(T);if(T.version>0&&B.__version!==T.version){k(B,T,M);return}e.bindTexture(s.TEXTURE_3D,B.__webglTexture,s.TEXTURE0+M)}function Z(T,M){let B=n.get(T);if(T.version>0&&B.__version!==T.version){it(B,T,M);return}e.bindTexture(s.TEXTURE_CUBE_MAP,B.__webglTexture,s.TEXTURE0+M)}let j={[gs]:s.REPEAT,[yn]:s.CLAMP_TO_EDGE,[Qo]:s.MIRRORED_REPEAT},st={[Ce]:s.NEAREST,[Il]:s.NEAREST_MIPMAP_NEAREST,[fo]:s.NEAREST_MIPMAP_LINEAR,[nn]:s.LINEAR,[Gf]:s.LINEAR_MIPMAP_NEAREST,[xs]:s.LINEAR_MIPMAP_LINEAR},N={[ed]:s.NEVER,[od]:s.ALWAYS,[nd]:s.LESS,[xu]:s.LEQUAL,[id]:s.EQUAL,[ad]:s.GEQUAL,[sd]:s.GREATER,[rd]:s.NOTEQUAL};function D(T,M,B){if(B?(s.texParameteri(T,s.TEXTURE_WRAP_S,j[M.wrapS]),s.texParameteri(T,s.TEXTURE_WRAP_T,j[M.wrapT]),(T===s.TEXTURE_3D||T===s.TEXTURE_2D_ARRAY)&&s.texParameteri(T,s.TEXTURE_WRAP_R,j[M.wrapR]),s.texParameteri(T,s.TEXTURE_MAG_FILTER,st[M.magFilter]),s.texParameteri(T,s.TEXTURE_MIN_FILTER,st[M.minFilter])):(s.texParameteri(T,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(T,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),(T===s.TEXTURE_3D||T===s.TEXTURE_2D_ARRAY)&&s.texParameteri(T,s.TEXTURE_WRAP_R,s.CLAMP_TO_EDGE),(M.wrapS!==yn||M.wrapT!==yn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),s.texParameteri(T,s.TEXTURE_MAG_FILTER,R(M.magFilter)),s.texParameteri(T,s.TEXTURE_MIN_FILTER,R(M.minFilter)),M.minFilter!==Ce&&M.minFilter!==nn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),M.compareFunction&&(s.texParameteri(T,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(T,s.TEXTURE_COMPARE_FUNC,N[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){let lt=t.get("EXT_texture_filter_anisotropic");if(M.magFilter===Ce||M.minFilter!==fo&&M.minFilter!==xs||M.type===ni&&t.has("OES_texture_float_linear")===!1||a===!1&&M.type===ai&&t.has("OES_texture_half_float_linear")===!1)return;(M.anisotropy>1||n.get(M).__currentAnisotropy)&&(s.texParameterf(T,lt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,i.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy)}}function F(T,M){let B=!1;T.__webglInit===void 0&&(T.__webglInit=!0,M.addEventListener("dispose",E));let lt=M.source,ut=d.get(lt);ut===void 0&&(ut={},d.set(lt,ut));let ft=V(M);if(ft!==T.__cacheKey){ut[ft]===void 0&&(ut[ft]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,B=!0),ut[ft].usedTimes++;let It=ut[T.__cacheKey];It!==void 0&&(ut[T.__cacheKey].usedTimes--,It.usedTimes===0&&b(M)),T.__cacheKey=ft,T.__webglTexture=ut[ft].texture}return B}function k(T,M,B){let lt=s.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(lt=s.TEXTURE_2D_ARRAY),M.isData3DTexture&&(lt=s.TEXTURE_3D);let ut=F(T,M),ft=M.source;e.bindTexture(lt,T.__webglTexture,s.TEXTURE0+B);let It=n.get(ft);if(ft.version!==It.__version||ut===!0){e.activeTexture(s.TEXTURE0+B);let Et=te.getPrimaries(te.workingColorSpace),Ct=M.colorSpace===fn?null:te.getPrimaries(M.colorSpace),zt=M.colorSpace===fn||Et===Ct?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,zt);let Bt=f(M)&&p(M.image)===!1,C=x(M.image,Bt,!1,i.maxTextureSize);C=bt(M,C);let dt=p(C)||a,ct=r.convert(M.format,M.colorSpace),mt=r.convert(M.type),nt=S(M.internalFormat,ct,mt,M.colorSpace,M.isVideoTexture);D(lt,M,dt);let $,_t=M.mipmaps,Pt=a&&M.isVideoTexture!==!0&&nt!==pu,Gt=It.__version===void 0||ut===!0,Wt=P(M,C,dt);if(M.isDepthTexture)nt=s.DEPTH_COMPONENT,a?M.type===ni?nt=s.DEPTH_COMPONENT32F:M.type===Cn?nt=s.DEPTH_COMPONENT24:M.type===bi?nt=s.DEPTH24_STENCIL8:nt=s.DEPTH_COMPONENT16:M.type===ni&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),M.format===Ti&&nt===s.DEPTH_COMPONENT&&M.type!==qc&&M.type!==Cn&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),M.type=Cn,mt=r.convert(M.type)),M.format===_s&&nt===s.DEPTH_COMPONENT&&(nt=s.DEPTH_STENCIL,M.type!==bi&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),M.type=bi,mt=r.convert(M.type))),Gt&&(Pt?e.texStorage2D(s.TEXTURE_2D,1,nt,C.width,C.height):e.texImage2D(s.TEXTURE_2D,0,nt,C.width,C.height,0,ct,mt,null));else if(M.isDataTexture)if(_t.length>0&&dt){Pt&&Gt&&e.texStorage2D(s.TEXTURE_2D,Wt,nt,_t[0].width,_t[0].height);for(let yt=0,U=_t.length;yt<U;yt++)$=_t[yt],Pt?e.texSubImage2D(s.TEXTURE_2D,yt,0,0,$.width,$.height,ct,mt,$.data):e.texImage2D(s.TEXTURE_2D,yt,nt,$.width,$.height,0,ct,mt,$.data);M.generateMipmaps=!1}else Pt?(Gt&&e.texStorage2D(s.TEXTURE_2D,Wt,nt,C.width,C.height),e.texSubImage2D(s.TEXTURE_2D,0,0,0,C.width,C.height,ct,mt,C.data)):e.texImage2D(s.TEXTURE_2D,0,nt,C.width,C.height,0,ct,mt,C.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Pt&&Gt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Wt,nt,_t[0].width,_t[0].height,C.depth);for(let yt=0,U=_t.length;yt<U;yt++)$=_t[yt],M.format!==un?ct!==null?Pt?e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,yt,0,0,0,$.width,$.height,C.depth,ct,$.data,0,0):e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,yt,nt,$.width,$.height,C.depth,0,$.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Pt?e.texSubImage3D(s.TEXTURE_2D_ARRAY,yt,0,0,0,$.width,$.height,C.depth,ct,mt,$.data):e.texImage3D(s.TEXTURE_2D_ARRAY,yt,nt,$.width,$.height,C.depth,0,ct,mt,$.data)}else{Pt&&Gt&&e.texStorage2D(s.TEXTURE_2D,Wt,nt,_t[0].width,_t[0].height);for(let yt=0,U=_t.length;yt<U;yt++)$=_t[yt],M.format!==un?ct!==null?Pt?e.compressedTexSubImage2D(s.TEXTURE_2D,yt,0,0,$.width,$.height,ct,$.data):e.compressedTexImage2D(s.TEXTURE_2D,yt,nt,$.width,$.height,0,$.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Pt?e.texSubImage2D(s.TEXTURE_2D,yt,0,0,$.width,$.height,ct,mt,$.data):e.texImage2D(s.TEXTURE_2D,yt,nt,$.width,$.height,0,ct,mt,$.data)}else if(M.isDataArrayTexture)Pt?(Gt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Wt,nt,C.width,C.height,C.depth),e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,C.width,C.height,C.depth,ct,mt,C.data)):e.texImage3D(s.TEXTURE_2D_ARRAY,0,nt,C.width,C.height,C.depth,0,ct,mt,C.data);else if(M.isData3DTexture)Pt?(Gt&&e.texStorage3D(s.TEXTURE_3D,Wt,nt,C.width,C.height,C.depth),e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,C.width,C.height,C.depth,ct,mt,C.data)):e.texImage3D(s.TEXTURE_3D,0,nt,C.width,C.height,C.depth,0,ct,mt,C.data);else if(M.isFramebufferTexture){if(Gt)if(Pt)e.texStorage2D(s.TEXTURE_2D,Wt,nt,C.width,C.height);else{let yt=C.width,U=C.height;for(let Tt=0;Tt<Wt;Tt++)e.texImage2D(s.TEXTURE_2D,Tt,nt,yt,U,0,ct,mt,null),yt>>=1,U>>=1}}else if(_t.length>0&&dt){Pt&&Gt&&e.texStorage2D(s.TEXTURE_2D,Wt,nt,_t[0].width,_t[0].height);for(let yt=0,U=_t.length;yt<U;yt++)$=_t[yt],Pt?e.texSubImage2D(s.TEXTURE_2D,yt,0,0,ct,mt,$):e.texImage2D(s.TEXTURE_2D,yt,nt,ct,mt,$);M.generateMipmaps=!1}else Pt?(Gt&&e.texStorage2D(s.TEXTURE_2D,Wt,nt,C.width,C.height),e.texSubImage2D(s.TEXTURE_2D,0,0,0,ct,mt,C)):e.texImage2D(s.TEXTURE_2D,0,nt,ct,mt,C);v(M,dt)&&_(lt),It.__version=ft.version,M.onUpdate&&M.onUpdate(M)}T.__version=M.version}function it(T,M,B){if(M.image.length!==6)return;let lt=F(T,M),ut=M.source;e.bindTexture(s.TEXTURE_CUBE_MAP,T.__webglTexture,s.TEXTURE0+B);let ft=n.get(ut);if(ut.version!==ft.__version||lt===!0){e.activeTexture(s.TEXTURE0+B);let It=te.getPrimaries(te.workingColorSpace),Et=M.colorSpace===fn?null:te.getPrimaries(M.colorSpace),Ct=M.colorSpace===fn||It===Et?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct);let zt=M.isCompressedTexture||M.image[0].isCompressedTexture,Bt=M.image[0]&&M.image[0].isDataTexture,C=[];for(let yt=0;yt<6;yt++)!zt&&!Bt?C[yt]=x(M.image[yt],!1,!0,i.maxCubemapSize):C[yt]=Bt?M.image[yt].image:M.image[yt],C[yt]=bt(M,C[yt]);let dt=C[0],ct=p(dt)||a,mt=r.convert(M.format,M.colorSpace),nt=r.convert(M.type),$=S(M.internalFormat,mt,nt,M.colorSpace),_t=a&&M.isVideoTexture!==!0,Pt=ft.__version===void 0||lt===!0,Gt=P(M,dt,ct);D(s.TEXTURE_CUBE_MAP,M,ct);let Wt;if(zt){_t&&Pt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Gt,$,dt.width,dt.height);for(let yt=0;yt<6;yt++){Wt=C[yt].mipmaps;for(let U=0;U<Wt.length;U++){let Tt=Wt[U];M.format!==un?mt!==null?_t?e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,U,0,0,Tt.width,Tt.height,mt,Tt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,U,$,Tt.width,Tt.height,0,Tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):_t?e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,U,0,0,Tt.width,Tt.height,mt,nt,Tt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,U,$,Tt.width,Tt.height,0,mt,nt,Tt.data)}}}else{Wt=M.mipmaps,_t&&Pt&&(Wt.length>0&&Gt++,e.texStorage2D(s.TEXTURE_CUBE_MAP,Gt,$,C[0].width,C[0].height));for(let yt=0;yt<6;yt++)if(Bt){_t?e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,C[yt].width,C[yt].height,mt,nt,C[yt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,$,C[yt].width,C[yt].height,0,mt,nt,C[yt].data);for(let U=0;U<Wt.length;U++){let wt=Wt[U].image[yt].image;_t?e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,U+1,0,0,wt.width,wt.height,mt,nt,wt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,U+1,$,wt.width,wt.height,0,mt,nt,wt.data)}}else{_t?e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,mt,nt,C[yt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,$,mt,nt,C[yt]);for(let U=0;U<Wt.length;U++){let Tt=Wt[U];_t?e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,U+1,0,0,mt,nt,Tt.image[yt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,U+1,$,mt,nt,Tt.image[yt])}}}v(M,ct)&&_(s.TEXTURE_CUBE_MAP),ft.__version=ut.version,M.onUpdate&&M.onUpdate(M)}T.__version=M.version}function et(T,M,B,lt,ut,ft){let It=r.convert(B.format,B.colorSpace),Et=r.convert(B.type),Ct=S(B.internalFormat,It,Et,B.colorSpace);if(!n.get(M).__hasExternalTextures){let Bt=Math.max(1,M.width>>ft),C=Math.max(1,M.height>>ft);ut===s.TEXTURE_3D||ut===s.TEXTURE_2D_ARRAY?e.texImage3D(ut,ft,Ct,Bt,C,M.depth,0,It,Et,null):e.texImage2D(ut,ft,Ct,Bt,C,0,It,Et,null)}e.bindFramebuffer(s.FRAMEBUFFER,T),Q(M)?c.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,lt,ut,n.get(B).__webglTexture,0,ht(M)):(ut===s.TEXTURE_2D||ut>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ut<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,lt,ut,n.get(B).__webglTexture,ft),e.bindFramebuffer(s.FRAMEBUFFER,null)}function rt(T,M,B){if(s.bindRenderbuffer(s.RENDERBUFFER,T),M.depthBuffer&&!M.stencilBuffer){let lt=a===!0?s.DEPTH_COMPONENT24:s.DEPTH_COMPONENT16;if(B||Q(M)){let ut=M.depthTexture;ut&&ut.isDepthTexture&&(ut.type===ni?lt=s.DEPTH_COMPONENT32F:ut.type===Cn&&(lt=s.DEPTH_COMPONENT24));let ft=ht(M);Q(M)?c.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ft,lt,M.width,M.height):s.renderbufferStorageMultisample(s.RENDERBUFFER,ft,lt,M.width,M.height)}else s.renderbufferStorage(s.RENDERBUFFER,lt,M.width,M.height);s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.RENDERBUFFER,T)}else if(M.depthBuffer&&M.stencilBuffer){let lt=ht(M);B&&Q(M)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,lt,s.DEPTH24_STENCIL8,M.width,M.height):Q(M)?c.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,lt,s.DEPTH24_STENCIL8,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,s.DEPTH_STENCIL,M.width,M.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.RENDERBUFFER,T)}else{let lt=M.isWebGLMultipleRenderTargets===!0?M.texture:[M.texture];for(let ut=0;ut<lt.length;ut++){let ft=lt[ut],It=r.convert(ft.format,ft.colorSpace),Et=r.convert(ft.type),Ct=S(ft.internalFormat,It,Et,ft.colorSpace),zt=ht(M);B&&Q(M)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,zt,Ct,M.width,M.height):Q(M)?c.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,zt,Ct,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,Ct,M.width,M.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function vt(T,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,T),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(M.depthTexture).__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),X(M.depthTexture,0);let lt=n.get(M.depthTexture).__webglTexture,ut=ht(M);if(M.depthTexture.format===Ti)Q(M)?c.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,lt,0,ut):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,lt,0);else if(M.depthTexture.format===_s)Q(M)?c.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,lt,0,ut):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,lt,0);else throw new Error("Unknown depthTexture format")}function xt(T){let M=n.get(T),B=T.isWebGLCubeRenderTarget===!0;if(T.depthTexture&&!M.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");vt(M.__webglFramebuffer,T)}else if(B){M.__webglDepthbuffer=[];for(let lt=0;lt<6;lt++)e.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer[lt]),M.__webglDepthbuffer[lt]=s.createRenderbuffer(),rt(M.__webglDepthbuffer[lt],T,!1)}else e.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer=s.createRenderbuffer(),rt(M.__webglDepthbuffer,T,!1);e.bindFramebuffer(s.FRAMEBUFFER,null)}function At(T,M,B){let lt=n.get(T);M!==void 0&&et(lt.__webglFramebuffer,T,T.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),B!==void 0&&xt(T)}function A(T){let M=T.texture,B=n.get(T),lt=n.get(M);T.addEventListener("dispose",z),T.isWebGLMultipleRenderTargets!==!0&&(lt.__webglTexture===void 0&&(lt.__webglTexture=s.createTexture()),lt.__version=M.version,o.memory.textures++);let ut=T.isWebGLCubeRenderTarget===!0,ft=T.isWebGLMultipleRenderTargets===!0,It=p(T)||a;if(ut){B.__webglFramebuffer=[];for(let Et=0;Et<6;Et++)if(a&&M.mipmaps&&M.mipmaps.length>0){B.__webglFramebuffer[Et]=[];for(let Ct=0;Ct<M.mipmaps.length;Ct++)B.__webglFramebuffer[Et][Ct]=s.createFramebuffer()}else B.__webglFramebuffer[Et]=s.createFramebuffer()}else{if(a&&M.mipmaps&&M.mipmaps.length>0){B.__webglFramebuffer=[];for(let Et=0;Et<M.mipmaps.length;Et++)B.__webglFramebuffer[Et]=s.createFramebuffer()}else B.__webglFramebuffer=s.createFramebuffer();if(ft)if(i.drawBuffers){let Et=T.texture;for(let Ct=0,zt=Et.length;Ct<zt;Ct++){let Bt=n.get(Et[Ct]);Bt.__webglTexture===void 0&&(Bt.__webglTexture=s.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&T.samples>0&&Q(T)===!1){let Et=ft?M:[M];B.__webglMultisampledFramebuffer=s.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let Ct=0;Ct<Et.length;Ct++){let zt=Et[Ct];B.__webglColorRenderbuffer[Ct]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,B.__webglColorRenderbuffer[Ct]);let Bt=r.convert(zt.format,zt.colorSpace),C=r.convert(zt.type),dt=S(zt.internalFormat,Bt,C,zt.colorSpace,T.isXRRenderTarget===!0),ct=ht(T);s.renderbufferStorageMultisample(s.RENDERBUFFER,ct,dt,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ct,s.RENDERBUFFER,B.__webglColorRenderbuffer[Ct])}s.bindRenderbuffer(s.RENDERBUFFER,null),T.depthBuffer&&(B.__webglDepthRenderbuffer=s.createRenderbuffer(),rt(B.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ut){e.bindTexture(s.TEXTURE_CUBE_MAP,lt.__webglTexture),D(s.TEXTURE_CUBE_MAP,M,It);for(let Et=0;Et<6;Et++)if(a&&M.mipmaps&&M.mipmaps.length>0)for(let Ct=0;Ct<M.mipmaps.length;Ct++)et(B.__webglFramebuffer[Et][Ct],T,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Ct);else et(B.__webglFramebuffer[Et],T,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0);v(M,It)&&_(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(ft){let Et=T.texture;for(let Ct=0,zt=Et.length;Ct<zt;Ct++){let Bt=Et[Ct],C=n.get(Bt);e.bindTexture(s.TEXTURE_2D,C.__webglTexture),D(s.TEXTURE_2D,Bt,It),et(B.__webglFramebuffer,T,Bt,s.COLOR_ATTACHMENT0+Ct,s.TEXTURE_2D,0),v(Bt,It)&&_(s.TEXTURE_2D)}e.unbindTexture()}else{let Et=s.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(a?Et=T.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(Et,lt.__webglTexture),D(Et,M,It),a&&M.mipmaps&&M.mipmaps.length>0)for(let Ct=0;Ct<M.mipmaps.length;Ct++)et(B.__webglFramebuffer[Ct],T,M,s.COLOR_ATTACHMENT0,Et,Ct);else et(B.__webglFramebuffer,T,M,s.COLOR_ATTACHMENT0,Et,0);v(M,It)&&_(Et),e.unbindTexture()}T.depthBuffer&&xt(T)}function at(T){let M=p(T)||a,B=T.isWebGLMultipleRenderTargets===!0?T.texture:[T.texture];for(let lt=0,ut=B.length;lt<ut;lt++){let ft=B[lt];if(v(ft,M)){let It=T.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:s.TEXTURE_2D,Et=n.get(ft).__webglTexture;e.bindTexture(It,Et),_(It),e.unbindTexture()}}}function K(T){if(a&&T.samples>0&&Q(T)===!1){let M=T.isWebGLMultipleRenderTargets?T.texture:[T.texture],B=T.width,lt=T.height,ut=s.COLOR_BUFFER_BIT,ft=[],It=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Et=n.get(T),Ct=T.isWebGLMultipleRenderTargets===!0;if(Ct)for(let zt=0;zt<M.length;zt++)e.bindFramebuffer(s.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+zt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Et.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+zt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Et.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Et.__webglFramebuffer);for(let zt=0;zt<M.length;zt++){ft.push(s.COLOR_ATTACHMENT0+zt),T.depthBuffer&&ft.push(It);let Bt=Et.__ignoreDepthValues!==void 0?Et.__ignoreDepthValues:!1;if(Bt===!1&&(T.depthBuffer&&(ut|=s.DEPTH_BUFFER_BIT),T.stencilBuffer&&(ut|=s.STENCIL_BUFFER_BIT)),Ct&&s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Et.__webglColorRenderbuffer[zt]),Bt===!0&&(s.invalidateFramebuffer(s.READ_FRAMEBUFFER,[It]),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[It])),Ct){let C=n.get(M[zt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,C,0)}s.blitFramebuffer(0,0,B,lt,0,0,B,lt,ut,s.NEAREST),l&&s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ft)}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Ct)for(let zt=0;zt<M.length;zt++){e.bindFramebuffer(s.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+zt,s.RENDERBUFFER,Et.__webglColorRenderbuffer[zt]);let Bt=n.get(M[zt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Et.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+zt,s.TEXTURE_2D,Bt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Et.__webglMultisampledFramebuffer)}}function ht(T){return Math.min(i.maxSamples,T.samples)}function Q(T){let M=n.get(T);return a&&T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Rt(T){let M=o.render.frame;h.get(T)!==M&&(h.set(T,M),T.update())}function bt(T,M){let B=T.colorSpace,lt=T.format,ut=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||T.format===ec||B!==Wn&&B!==fn&&(te.getTransfer(B)===oe?a===!1?t.has("EXT_sRGB")===!0&&lt===un?(T.format=ec,T.minFilter=nn,T.generateMipmaps=!1):M=ca.sRGBToLinear(M):(lt!==un||ut!==ri)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),M}this.allocateTextureUnit=L,this.resetTextureUnits=ot,this.setTexture2D=X,this.setTexture2DArray=G,this.setTexture3D=W,this.setTextureCube=Z,this.rebindTextures=At,this.setupRenderTarget=A,this.updateRenderTargetMipmap=at,this.updateMultisampleRenderTarget=K,this.setupDepthRenderbuffer=xt,this.setupFrameBufferTexture=et,this.useMultisampledRTT=Q}function K0(s,t,e){let n=e.isWebGL2;function i(r,o=fn){let a,c=te.getTransfer(o);if(r===ri)return s.UNSIGNED_BYTE;if(r===lu)return s.UNSIGNED_SHORT_4_4_4_4;if(r===hu)return s.UNSIGNED_SHORT_5_5_5_1;if(r===Wf)return s.BYTE;if(r===qf)return s.SHORT;if(r===qc)return s.UNSIGNED_SHORT;if(r===cu)return s.INT;if(r===Cn)return s.UNSIGNED_INT;if(r===ni)return s.FLOAT;if(r===ai)return n?s.HALF_FLOAT:(a=t.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===Xf)return s.ALPHA;if(r===un)return s.RGBA;if(r===Yf)return s.LUMINANCE;if(r===Zf)return s.LUMINANCE_ALPHA;if(r===Ti)return s.DEPTH_COMPONENT;if(r===_s)return s.DEPTH_STENCIL;if(r===ec)return a=t.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===$f)return s.RED;if(r===uu)return s.RED_INTEGER;if(r===Jf)return s.RG;if(r===fu)return s.RG_INTEGER;if(r===du)return s.RGBA_INTEGER;if(r===po||r===mo||r===go||r===xo)if(c===oe)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===po)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===mo)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===go)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===xo)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===po)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===mo)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===go)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===xo)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Dl||r===Ul||r===zl||r===Nl)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===Dl)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Ul)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===zl)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Nl)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===pu)return a=t.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===Fl||r===Ol)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(r===Fl)return c===oe?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===Ol)return c===oe?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Bl||r===kl||r===Hl||r===Vl||r===Gl||r===Wl||r===ql||r===Xl||r===Yl||r===Zl||r===$l||r===Jl||r===Kl||r===jl)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(r===Bl)return c===oe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===kl)return c===oe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Hl)return c===oe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Vl)return c===oe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Gl)return c===oe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Wl)return c===oe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===ql)return c===oe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Xl)return c===oe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Yl)return c===oe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Zl)return c===oe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===$l)return c===oe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Jl)return c===oe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Kl)return c===oe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===jl)return c===oe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===_o||r===Ql||r===th)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(r===_o)return c===oe?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Ql)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===th)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Kf||r===eh||r===nh||r===ih)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(r===_o)return a.COMPRESSED_RED_RGTC1_EXT;if(r===eh)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===nh)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===ih)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===bi?n?s.UNSIGNED_INT_24_8:(a=t.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):s[r]!==void 0?s[r]:null}return{convert:i}}var gc=class extends Ne{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Ke=class extends Oe{constructor(){super(),this.isGroup=!0,this.type="Group"}},j0={type:"move"},Xs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ke,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ke,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ke,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let x of t.hand.values()){let p=e.getJointPose(x,n),f=this._getHandJoint(l,x);p!==null&&(f.matrix.fromArray(p.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=p.radius),f.visible=p!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),m=.02,g=.005;l.inputState.pinching&&d>m+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=m-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(j0)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ke;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},xc=class extends oi{constructor(t,e){super();let n=this,i=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,m=null,g=null,x=e.getContextAttributes(),p=null,f=null,v=[],_=[],S=new gt,P=null,R=new Ne;R.layers.enable(1),R.viewport=new _e;let E=new Ne;E.layers.enable(2),E.viewport=new _e;let z=[R,E],y=new gc;y.layers.enable(1),y.layers.enable(2);let b=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(D){let F=v[D];return F===void 0&&(F=new Xs,v[D]=F),F.getTargetRaySpace()},this.getControllerGrip=function(D){let F=v[D];return F===void 0&&(F=new Xs,v[D]=F),F.getGripSpace()},this.getHand=function(D){let F=v[D];return F===void 0&&(F=new Xs,v[D]=F),F.getHandSpace()};function q(D){let F=_.indexOf(D.inputSource);if(F===-1)return;let k=v[F];k!==void 0&&(k.update(D.inputSource,D.frame,l||o),k.dispatchEvent({type:D.type,data:D.inputSource}))}function ot(){i.removeEventListener("select",q),i.removeEventListener("selectstart",q),i.removeEventListener("selectend",q),i.removeEventListener("squeeze",q),i.removeEventListener("squeezestart",q),i.removeEventListener("squeezeend",q),i.removeEventListener("end",ot),i.removeEventListener("inputsourceschange",L);for(let D=0;D<v.length;D++){let F=_[D];F!==null&&(_[D]=null,v[D].disconnect(F))}b=null,O=null,t.setRenderTarget(p),m=null,d=null,u=null,i=null,f=null,N.stop(),n.isPresenting=!1,t.setPixelRatio(P),t.setSize(S.width,S.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(D){r=D,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(D){a=D,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(D){l=D},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(D){if(i=D,i!==null){if(p=t.getRenderTarget(),i.addEventListener("select",q),i.addEventListener("selectstart",q),i.addEventListener("selectend",q),i.addEventListener("squeeze",q),i.addEventListener("squeezestart",q),i.addEventListener("squeezeend",q),i.addEventListener("end",ot),i.addEventListener("inputsourceschange",L),x.xrCompatible!==!0&&await e.makeXRCompatible(),P=t.getPixelRatio(),t.getSize(S),i.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let F={antialias:i.renderState.layers===void 0?x.antialias:!0,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(i,e,F),i.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),f=new Mn(m.framebufferWidth,m.framebufferHeight,{format:un,type:ri,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil})}else{let F=null,k=null,it=null;x.depth&&(it=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,F=x.stencil?_s:Ti,k=x.stencil?bi:Cn);let et={colorFormat:e.RGBA8,depthFormat:it,scaleFactor:r};u=new XRWebGLBinding(i,e),d=u.createProjectionLayer(et),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),f=new Mn(d.textureWidth,d.textureHeight,{format:un,type:ri,depthTexture:new Ss(d.textureWidth,d.textureHeight,k,void 0,void 0,void 0,void 0,void 0,void 0,F),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0});let rt=t.properties.get(f);rt.__ignoreDepthValues=d.ignoreDepthValues}f.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),N.setContext(i),N.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode};function L(D){for(let F=0;F<D.removed.length;F++){let k=D.removed[F],it=_.indexOf(k);it>=0&&(_[it]=null,v[it].disconnect(k))}for(let F=0;F<D.added.length;F++){let k=D.added[F],it=_.indexOf(k);if(it===-1){for(let rt=0;rt<v.length;rt++)if(rt>=_.length){_.push(k),it=rt;break}else if(_[rt]===null){_[rt]=k,it=rt;break}if(it===-1)break}let et=v[it];et&&et.connect(k)}}let V=new I,X=new I;function G(D,F,k){V.setFromMatrixPosition(F.matrixWorld),X.setFromMatrixPosition(k.matrixWorld);let it=V.distanceTo(X),et=F.projectionMatrix.elements,rt=k.projectionMatrix.elements,vt=et[14]/(et[10]-1),xt=et[14]/(et[10]+1),At=(et[9]+1)/et[5],A=(et[9]-1)/et[5],at=(et[8]-1)/et[0],K=(rt[8]+1)/rt[0],ht=vt*at,Q=vt*K,Rt=it/(-at+K),bt=Rt*-at;F.matrixWorld.decompose(D.position,D.quaternion,D.scale),D.translateX(bt),D.translateZ(Rt),D.matrixWorld.compose(D.position,D.quaternion,D.scale),D.matrixWorldInverse.copy(D.matrixWorld).invert();let T=vt+Rt,M=xt+Rt,B=ht-bt,lt=Q+(it-bt),ut=At*xt/M*T,ft=A*xt/M*T;D.projectionMatrix.makePerspective(B,lt,ut,ft,T,M),D.projectionMatrixInverse.copy(D.projectionMatrix).invert()}function W(D,F){F===null?D.matrixWorld.copy(D.matrix):D.matrixWorld.multiplyMatrices(F.matrixWorld,D.matrix),D.matrixWorldInverse.copy(D.matrixWorld).invert()}this.updateCamera=function(D){if(i===null)return;y.near=E.near=R.near=D.near,y.far=E.far=R.far=D.far,(b!==y.near||O!==y.far)&&(i.updateRenderState({depthNear:y.near,depthFar:y.far}),b=y.near,O=y.far);let F=D.parent,k=y.cameras;W(y,F);for(let it=0;it<k.length;it++)W(k[it],F);k.length===2?G(y,R,E):y.projectionMatrix.copy(R.projectionMatrix),Z(D,y,F)};function Z(D,F,k){k===null?D.matrix.copy(F.matrixWorld):(D.matrix.copy(k.matrixWorld),D.matrix.invert(),D.matrix.multiply(F.matrixWorld)),D.matrix.decompose(D.position,D.quaternion,D.scale),D.updateMatrixWorld(!0),D.projectionMatrix.copy(F.projectionMatrix),D.projectionMatrixInverse.copy(F.projectionMatrixInverse),D.isPerspectiveCamera&&(D.fov=nc*2*Math.atan(1/D.projectionMatrix.elements[5]),D.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(d===null&&m===null))return c},this.setFoveation=function(D){c=D,d!==null&&(d.fixedFoveation=D),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=D)};let j=null;function st(D,F){if(h=F.getViewerPose(l||o),g=F,h!==null){let k=h.views;m!==null&&(t.setRenderTargetFramebuffer(f,m.framebuffer),t.setRenderTarget(f));let it=!1;k.length!==y.cameras.length&&(y.cameras.length=0,it=!0);for(let et=0;et<k.length;et++){let rt=k[et],vt=null;if(m!==null)vt=m.getViewport(rt);else{let At=u.getViewSubImage(d,rt);vt=At.viewport,et===0&&(t.setRenderTargetTextures(f,At.colorTexture,d.ignoreDepthValues?void 0:At.depthStencilTexture),t.setRenderTarget(f))}let xt=z[et];xt===void 0&&(xt=new Ne,xt.layers.enable(et),xt.viewport=new _e,z[et]=xt),xt.matrix.fromArray(rt.transform.matrix),xt.matrix.decompose(xt.position,xt.quaternion,xt.scale),xt.projectionMatrix.fromArray(rt.projectionMatrix),xt.projectionMatrixInverse.copy(xt.projectionMatrix).invert(),xt.viewport.set(vt.x,vt.y,vt.width,vt.height),et===0&&(y.matrix.copy(xt.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),it===!0&&y.cameras.push(xt)}}for(let k=0;k<v.length;k++){let it=_[k],et=v[k];it!==null&&et!==void 0&&et.update(it,F,l||o)}j&&j(D,F),F.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:F}),g=null}let N=new Mu;N.setAnimationLoop(st),this.setAnimationLoop=function(D){j=D},this.dispose=function(){}}};function Q0(s,t){function e(p,f){p.matrixAutoUpdate===!0&&p.updateMatrix(),f.value.copy(p.matrix)}function n(p,f){f.color.getRGB(p.fogColor.value,yu(s)),f.isFog?(p.fogNear.value=f.near,p.fogFar.value=f.far):f.isFogExp2&&(p.fogDensity.value=f.density)}function i(p,f,v,_,S){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(p,f):f.isMeshToonMaterial?(r(p,f),u(p,f)):f.isMeshPhongMaterial?(r(p,f),h(p,f)):f.isMeshStandardMaterial?(r(p,f),d(p,f),f.isMeshPhysicalMaterial&&m(p,f,S)):f.isMeshMatcapMaterial?(r(p,f),g(p,f)):f.isMeshDepthMaterial?r(p,f):f.isMeshDistanceMaterial?(r(p,f),x(p,f)):f.isMeshNormalMaterial?r(p,f):f.isLineBasicMaterial?(o(p,f),f.isLineDashedMaterial&&a(p,f)):f.isPointsMaterial?c(p,f,v,_):f.isSpriteMaterial?l(p,f):f.isShadowMaterial?(p.color.value.copy(f.color),p.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(p,f){p.opacity.value=f.opacity,f.color&&p.diffuse.value.copy(f.color),f.emissive&&p.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(p.map.value=f.map,e(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.bumpMap&&(p.bumpMap.value=f.bumpMap,e(f.bumpMap,p.bumpMapTransform),p.bumpScale.value=f.bumpScale,f.side===Fe&&(p.bumpScale.value*=-1)),f.normalMap&&(p.normalMap.value=f.normalMap,e(f.normalMap,p.normalMapTransform),p.normalScale.value.copy(f.normalScale),f.side===Fe&&p.normalScale.value.negate()),f.displacementMap&&(p.displacementMap.value=f.displacementMap,e(f.displacementMap,p.displacementMapTransform),p.displacementScale.value=f.displacementScale,p.displacementBias.value=f.displacementBias),f.emissiveMap&&(p.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,p.emissiveMapTransform)),f.specularMap&&(p.specularMap.value=f.specularMap,e(f.specularMap,p.specularMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest);let v=t.get(f).envMap;if(v&&(p.envMap.value=v,p.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=f.reflectivity,p.ior.value=f.ior,p.refractionRatio.value=f.refractionRatio),f.lightMap){p.lightMap.value=f.lightMap;let _=s._useLegacyLights===!0?Math.PI:1;p.lightMapIntensity.value=f.lightMapIntensity*_,e(f.lightMap,p.lightMapTransform)}f.aoMap&&(p.aoMap.value=f.aoMap,p.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,p.aoMapTransform))}function o(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,f.map&&(p.map.value=f.map,e(f.map,p.mapTransform))}function a(p,f){p.dashSize.value=f.dashSize,p.totalSize.value=f.dashSize+f.gapSize,p.scale.value=f.scale}function c(p,f,v,_){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.size.value=f.size*v,p.scale.value=_*.5,f.map&&(p.map.value=f.map,e(f.map,p.uvTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function l(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.rotation.value=f.rotation,f.map&&(p.map.value=f.map,e(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function h(p,f){p.specular.value.copy(f.specular),p.shininess.value=Math.max(f.shininess,1e-4)}function u(p,f){f.gradientMap&&(p.gradientMap.value=f.gradientMap)}function d(p,f){p.metalness.value=f.metalness,f.metalnessMap&&(p.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,p.metalnessMapTransform)),p.roughness.value=f.roughness,f.roughnessMap&&(p.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,p.roughnessMapTransform)),t.get(f).envMap&&(p.envMapIntensity.value=f.envMapIntensity)}function m(p,f,v){p.ior.value=f.ior,f.sheen>0&&(p.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),p.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(p.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,p.sheenColorMapTransform)),f.sheenRoughnessMap&&(p.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,p.sheenRoughnessMapTransform))),f.clearcoat>0&&(p.clearcoat.value=f.clearcoat,p.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(p.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,p.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(p.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Fe&&p.clearcoatNormalScale.value.negate())),f.iridescence>0&&(p.iridescence.value=f.iridescence,p.iridescenceIOR.value=f.iridescenceIOR,p.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(p.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,p.iridescenceMapTransform)),f.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),f.transmission>0&&(p.transmission.value=f.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),f.transmissionMap&&(p.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,p.transmissionMapTransform)),p.thickness.value=f.thickness,f.thicknessMap&&(p.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=f.attenuationDistance,p.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(p.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(p.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=f.specularIntensity,p.specularColor.value.copy(f.specularColor),f.specularColorMap&&(p.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,p.specularColorMapTransform)),f.specularIntensityMap&&(p.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,f){f.matcap&&(p.matcap.value=f.matcap)}function x(p,f){let v=t.get(f).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function tx(s,t,e,n){let i={},r={},o=[],a=e.isWebGL2?s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(v,_){let S=_.program;n.uniformBlockBinding(v,S)}function l(v,_){let S=i[v.id];S===void 0&&(g(v),S=h(v),i[v.id]=S,v.addEventListener("dispose",p));let P=_.program;n.updateUBOMapping(v,P);let R=t.render.frame;r[v.id]!==R&&(d(v),r[v.id]=R)}function h(v){let _=u();v.__bindingPointIndex=_;let S=s.createBuffer(),P=v.__size,R=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,S),s.bufferData(s.UNIFORM_BUFFER,P,R),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,_,S),S}function u(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){let _=i[v.id],S=v.uniforms,P=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,_);for(let R=0,E=S.length;R<E;R++){let z=Array.isArray(S[R])?S[R]:[S[R]];for(let y=0,b=z.length;y<b;y++){let O=z[y];if(m(O,R,y,P)===!0){let q=O.__offset,ot=Array.isArray(O.value)?O.value:[O.value],L=0;for(let V=0;V<ot.length;V++){let X=ot[V],G=x(X);typeof X=="number"||typeof X=="boolean"?(O.__data[0]=X,s.bufferSubData(s.UNIFORM_BUFFER,q+L,O.__data)):X.isMatrix3?(O.__data[0]=X.elements[0],O.__data[1]=X.elements[1],O.__data[2]=X.elements[2],O.__data[3]=0,O.__data[4]=X.elements[3],O.__data[5]=X.elements[4],O.__data[6]=X.elements[5],O.__data[7]=0,O.__data[8]=X.elements[6],O.__data[9]=X.elements[7],O.__data[10]=X.elements[8],O.__data[11]=0):(X.toArray(O.__data,L),L+=G.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,q,O.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function m(v,_,S,P){let R=v.value,E=_+"_"+S;if(P[E]===void 0)return typeof R=="number"||typeof R=="boolean"?P[E]=R:P[E]=R.clone(),!0;{let z=P[E];if(typeof R=="number"||typeof R=="boolean"){if(z!==R)return P[E]=R,!0}else if(z.equals(R)===!1)return z.copy(R),!0}return!1}function g(v){let _=v.uniforms,S=0,P=16;for(let E=0,z=_.length;E<z;E++){let y=Array.isArray(_[E])?_[E]:[_[E]];for(let b=0,O=y.length;b<O;b++){let q=y[b],ot=Array.isArray(q.value)?q.value:[q.value];for(let L=0,V=ot.length;L<V;L++){let X=ot[L],G=x(X),W=S%P;W!==0&&P-W<G.boundary&&(S+=P-W),q.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),q.__offset=S,S+=G.storage}}}let R=S%P;return R>0&&(S+=P-R),v.__size=S,v.__cache={},this}function x(v){let _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=48,_.storage=48):v.isMatrix4?(_.boundary=64,_.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),_}function p(v){let _=v.target;_.removeEventListener("dispose",p);let S=o.indexOf(_.__bindingPointIndex);o.splice(S,1),s.deleteBuffer(i[_.id]),delete i[_.id],delete r[_.id]}function f(){for(let v in i)s.deleteBuffer(i[v]);o=[],i={},r={}}return{bind:c,update:l,dispose:f}}var Js=class{constructor(t={}){let{canvas:e=ld(),context:n=null,depth:i=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=t;this.isWebGLRenderer=!0;let d;n!==null?d=n.getContextAttributes().alpha:d=o;let m=new Uint32Array(4),g=new Int32Array(4),x=null,p=null,f=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=me,this._useLegacyLights=!1,this.toneMapping=si,this.toneMappingExposure=1;let _=this,S=!1,P=0,R=0,E=null,z=-1,y=null,b=new _e,O=new _e,q=null,ot=new Nt(0),L=0,V=e.width,X=e.height,G=1,W=null,Z=null,j=new _e(0,0,V,X),st=new _e(0,0,V,X),N=!1,D=new Ri,F=!1,k=!1,it=null,et=new Kt,rt=new gt,vt=new I,xt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function At(){return E===null?G:1}let A=n;function at(w,H){for(let J=0;J<w.length;J++){let tt=w[J],Y=e.getContext(tt,H);if(Y!==null)return Y}return null}try{let w={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r160"),e.addEventListener("webglcontextlost",yt,!1),e.addEventListener("webglcontextrestored",U,!1),e.addEventListener("webglcontextcreationerror",Tt,!1),A===null){let H=["webgl2","webgl","experimental-webgl"];if(_.isWebGL1Renderer===!0&&H.shift(),A=at(H,w),A===null)throw at(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext!="undefined"&&A instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),A.getShaderPrecisionFormat===void 0&&(A.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let K,ht,Q,Rt,bt,T,M,B,lt,ut,ft,It,Et,Ct,zt,Bt,C,dt,ct,mt,nt,$,_t,Pt;function Gt(){K=new vg(A),ht=new dg(A,K,t),K.init(ht),$=new K0(A,K,ht),Q=new $0(A,K,ht),Rt=new Sg(A),bt=new F0,T=new J0(A,K,Q,bt,ht,$,Rt),M=new mg(_),B=new _g(_),lt=new Pd(A,ht),_t=new ug(A,K,lt,ht),ut=new yg(A,lt,Rt,_t),ft=new wg(A,ut,lt,Rt),ct=new Tg(A,ht,T),Bt=new pg(bt),It=new N0(_,M,B,K,ht,_t,Bt),Et=new Q0(_,bt),Ct=new B0,zt=new q0(K,ht),dt=new hg(_,M,B,Q,ft,d,c),C=new Z0(_,ft,ht),Pt=new tx(A,Rt,ht,Q),mt=new fg(A,K,Rt,ht),nt=new Mg(A,K,Rt,ht),Rt.programs=It.programs,_.capabilities=ht,_.extensions=K,_.properties=bt,_.renderLists=Ct,_.shadowMap=C,_.state=Q,_.info=Rt}Gt();let Wt=new xc(_,A);this.xr=Wt,this.getContext=function(){return A},this.getContextAttributes=function(){return A.getContextAttributes()},this.forceContextLoss=function(){let w=K.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=K.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(w){w!==void 0&&(G=w,this.setSize(V,X,!1))},this.getSize=function(w){return w.set(V,X)},this.setSize=function(w,H,J=!0){if(Wt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=w,X=H,e.width=Math.floor(w*G),e.height=Math.floor(H*G),J===!0&&(e.style.width=w+"px",e.style.height=H+"px"),this.setViewport(0,0,w,H)},this.getDrawingBufferSize=function(w){return w.set(V*G,X*G).floor()},this.setDrawingBufferSize=function(w,H,J){V=w,X=H,G=J,e.width=Math.floor(w*J),e.height=Math.floor(H*J),this.setViewport(0,0,w,H)},this.getCurrentViewport=function(w){return w.copy(b)},this.getViewport=function(w){return w.copy(j)},this.setViewport=function(w,H,J,tt){w.isVector4?j.set(w.x,w.y,w.z,w.w):j.set(w,H,J,tt),Q.viewport(b.copy(j).multiplyScalar(G).floor())},this.getScissor=function(w){return w.copy(st)},this.setScissor=function(w,H,J,tt){w.isVector4?st.set(w.x,w.y,w.z,w.w):st.set(w,H,J,tt),Q.scissor(O.copy(st).multiplyScalar(G).floor())},this.getScissorTest=function(){return N},this.setScissorTest=function(w){Q.setScissorTest(N=w)},this.setOpaqueSort=function(w){W=w},this.setTransparentSort=function(w){Z=w},this.getClearColor=function(w){return w.copy(dt.getClearColor())},this.setClearColor=function(){dt.setClearColor.apply(dt,arguments)},this.getClearAlpha=function(){return dt.getClearAlpha()},this.setClearAlpha=function(){dt.setClearAlpha.apply(dt,arguments)},this.clear=function(w=!0,H=!0,J=!0){let tt=0;if(w){let Y=!1;if(E!==null){let Lt=E.texture.format;Y=Lt===du||Lt===fu||Lt===uu}if(Y){let Lt=E.texture.type,Ut=Lt===ri||Lt===Cn||Lt===qc||Lt===bi||Lt===lu||Lt===hu,Ot=dt.getClearColor(),Ht=dt.getClearAlpha(),Yt=Ot.r,qt=Ot.g,Xt=Ot.b;Ut?(m[0]=Yt,m[1]=qt,m[2]=Xt,m[3]=Ht,A.clearBufferuiv(A.COLOR,0,m)):(g[0]=Yt,g[1]=qt,g[2]=Xt,g[3]=Ht,A.clearBufferiv(A.COLOR,0,g))}else tt|=A.COLOR_BUFFER_BIT}H&&(tt|=A.DEPTH_BUFFER_BIT),J&&(tt|=A.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),A.clear(tt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",yt,!1),e.removeEventListener("webglcontextrestored",U,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),Ct.dispose(),zt.dispose(),bt.dispose(),M.dispose(),B.dispose(),ft.dispose(),_t.dispose(),Pt.dispose(),It.dispose(),Wt.dispose(),Wt.removeEventListener("sessionstart",Ye),Wt.removeEventListener("sessionend",ae),it&&(it.dispose(),it=null),Ze.stop()};function yt(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function U(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;let w=Rt.autoReset,H=C.enabled,J=C.autoUpdate,tt=C.needsUpdate,Y=C.type;Gt(),Rt.autoReset=w,C.enabled=H,C.autoUpdate=J,C.needsUpdate=tt,C.type=Y}function Tt(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function wt(w){let H=w.target;H.removeEventListener("dispose",wt),kt(H)}function kt(w){Ft(w),bt.remove(w)}function Ft(w){let H=bt.get(w).programs;H!==void 0&&(H.forEach(function(J){It.releaseProgram(J)}),w.isShaderMaterial&&It.releaseShaderCache(w))}this.renderBufferDirect=function(w,H,J,tt,Y,Lt){H===null&&(H=xt);let Ut=Y.isMesh&&Y.matrixWorld.determinant()<0,Ot=of(w,H,J,tt,Y);Q.setMaterial(tt,Ut);let Ht=J.index,Yt=1;if(tt.wireframe===!0){if(Ht=ut.getWireframeAttribute(J),Ht===void 0)return;Yt=2}let qt=J.drawRange,Xt=J.attributes.position,Me=qt.start*Yt,Qe=(qt.start+qt.count)*Yt;Lt!==null&&(Me=Math.max(Me,Lt.start*Yt),Qe=Math.min(Qe,(Lt.start+Lt.count)*Yt)),Ht!==null?(Me=Math.max(Me,0),Qe=Math.min(Qe,Ht.count)):Xt!=null&&(Me=Math.max(Me,0),Qe=Math.min(Qe,Xt.count));let De=Qe-Me;if(De<0||De===1/0)return;_t.setup(Y,tt,Ot,J,Ht);let Un,pe=mt;if(Ht!==null&&(Un=lt.get(Ht),pe=nt,pe.setIndex(Un)),Y.isMesh)tt.wireframe===!0?(Q.setLineWidth(tt.wireframeLinewidth*At()),pe.setMode(A.LINES)):pe.setMode(A.TRIANGLES);else if(Y.isLine){let $t=tt.linewidth;$t===void 0&&($t=1),Q.setLineWidth($t*At()),Y.isLineSegments?pe.setMode(A.LINES):Y.isLineLoop?pe.setMode(A.LINE_LOOP):pe.setMode(A.LINE_STRIP)}else Y.isPoints?pe.setMode(A.POINTS):Y.isSprite&&pe.setMode(A.TRIANGLES);if(Y.isBatchedMesh)pe.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else if(Y.isInstancedMesh)pe.renderInstances(Me,De,Y.count);else if(J.isInstancedBufferGeometry){let $t=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,co=Math.min(J.instanceCount,$t);pe.renderInstances(Me,De,co)}else pe.render(Me,De)};function se(w,H,J){w.transparent===!0&&w.side===sn&&w.forceSinglePass===!1?(w.side=Fe,w.needsUpdate=!0,yr(w,H,J),w.side=Pn,w.needsUpdate=!0,yr(w,H,J),w.side=sn):yr(w,H,J)}this.compile=function(w,H,J=null){J===null&&(J=w),p=zt.get(J),p.init(),v.push(p),J.traverseVisible(function(Y){Y.isLight&&Y.layers.test(H.layers)&&(p.pushLight(Y),Y.castShadow&&p.pushShadow(Y))}),w!==J&&w.traverseVisible(function(Y){Y.isLight&&Y.layers.test(H.layers)&&(p.pushLight(Y),Y.castShadow&&p.pushShadow(Y))}),p.setupLights(_._useLegacyLights);let tt=new Set;return w.traverse(function(Y){let Lt=Y.material;if(Lt)if(Array.isArray(Lt))for(let Ut=0;Ut<Lt.length;Ut++){let Ot=Lt[Ut];se(Ot,J,Y),tt.add(Ot)}else se(Lt,J,Y),tt.add(Lt)}),v.pop(),p=null,tt},this.compileAsync=function(w,H,J=null){let tt=this.compile(w,H,J);return new Promise(Y=>{function Lt(){if(tt.forEach(function(Ut){bt.get(Ut).currentProgram.isReady()&&tt.delete(Ut)}),tt.size===0){Y(w);return}setTimeout(Lt,10)}K.get("KHR_parallel_shader_compile")!==null?Lt():setTimeout(Lt,10)})};let re=null;function Ie(w){re&&re(w)}function Ye(){Ze.stop()}function ae(){Ze.start()}let Ze=new Mu;Ze.setAnimationLoop(Ie),typeof self!="undefined"&&Ze.setContext(self),this.setAnimationLoop=function(w){re=w,Wt.setAnimationLoop(w),w===null?Ze.stop():Ze.start()},Wt.addEventListener("sessionstart",Ye),Wt.addEventListener("sessionend",ae),this.render=function(w,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),Wt.enabled===!0&&Wt.isPresenting===!0&&(Wt.cameraAutoUpdate===!0&&Wt.updateCamera(H),H=Wt.getCamera()),w.isScene===!0&&w.onBeforeRender(_,w,H,E),p=zt.get(w,v.length),p.init(),v.push(p),et.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),D.setFromProjectionMatrix(et),k=this.localClippingEnabled,F=Bt.init(this.clippingPlanes,k),x=Ct.get(w,f.length),x.init(),f.push(x),An(w,H,0,_.sortObjects),x.finish(),_.sortObjects===!0&&x.sort(W,Z),this.info.render.frame++,F===!0&&Bt.beginShadows();let J=p.state.shadowsArray;if(C.render(J,w,H),F===!0&&Bt.endShadows(),this.info.autoReset===!0&&this.info.reset(),dt.render(x,w),p.setupLights(_._useLegacyLights),H.isArrayCamera){let tt=H.cameras;for(let Y=0,Lt=tt.length;Y<Lt;Y++){let Ut=tt[Y];Ml(x,w,Ut,Ut.viewport)}}else Ml(x,w,H);E!==null&&(T.updateMultisampleRenderTarget(E),T.updateRenderTargetMipmap(E)),w.isScene===!0&&w.onAfterRender(_,w,H),_t.resetDefaultState(),z=-1,y=null,v.pop(),v.length>0?p=v[v.length-1]:p=null,f.pop(),f.length>0?x=f[f.length-1]:x=null};function An(w,H,J,tt){if(w.visible===!1)return;if(w.layers.test(H.layers)){if(w.isGroup)J=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(H);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||D.intersectsSprite(w)){tt&&vt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(et);let Ut=ft.update(w),Ot=w.material;Ot.visible&&x.push(w,Ut,Ot,J,vt.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||D.intersectsObject(w))){let Ut=ft.update(w),Ot=w.material;if(tt&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),vt.copy(w.boundingSphere.center)):(Ut.boundingSphere===null&&Ut.computeBoundingSphere(),vt.copy(Ut.boundingSphere.center)),vt.applyMatrix4(w.matrixWorld).applyMatrix4(et)),Array.isArray(Ot)){let Ht=Ut.groups;for(let Yt=0,qt=Ht.length;Yt<qt;Yt++){let Xt=Ht[Yt],Me=Ot[Xt.materialIndex];Me&&Me.visible&&x.push(w,Ut,Me,J,vt.z,Xt)}}else Ot.visible&&x.push(w,Ut,Ot,J,vt.z,null)}}let Lt=w.children;for(let Ut=0,Ot=Lt.length;Ut<Ot;Ut++)An(Lt[Ut],H,J,tt)}function Ml(w,H,J,tt){let Y=w.opaque,Lt=w.transmissive,Ut=w.transparent;p.setupLightsView(J),F===!0&&Bt.setGlobalState(_.clippingPlanes,J),Lt.length>0&&af(Y,Lt,H,J),tt&&Q.viewport(b.copy(tt)),Y.length>0&&vr(Y,H,J),Lt.length>0&&vr(Lt,H,J),Ut.length>0&&vr(Ut,H,J),Q.buffers.depth.setTest(!0),Q.buffers.depth.setMask(!0),Q.buffers.color.setMask(!0),Q.setPolygonOffset(!1)}function af(w,H,J,tt){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;let Lt=ht.isWebGL2;it===null&&(it=new Mn(1,1,{generateMipmaps:!0,type:K.has("EXT_color_buffer_half_float")?ai:ri,minFilter:xs,samples:Lt?4:0})),_.getDrawingBufferSize(rt),Lt?it.setSize(rt.x,rt.y):it.setSize(ic(rt.x),ic(rt.y));let Ut=_.getRenderTarget();_.setRenderTarget(it),_.getClearColor(ot),L=_.getClearAlpha(),L<1&&_.setClearColor(16777215,.5),_.clear();let Ot=_.toneMapping;_.toneMapping=si,vr(w,J,tt),T.updateMultisampleRenderTarget(it),T.updateRenderTargetMipmap(it);let Ht=!1;for(let Yt=0,qt=H.length;Yt<qt;Yt++){let Xt=H[Yt],Me=Xt.object,Qe=Xt.geometry,De=Xt.material,Un=Xt.group;if(De.side===sn&&Me.layers.test(tt.layers)){let pe=De.side;De.side=Fe,De.needsUpdate=!0,Sl(Me,J,tt,Qe,De,Un),De.side=pe,De.needsUpdate=!0,Ht=!0}}Ht===!0&&(T.updateMultisampleRenderTarget(it),T.updateRenderTargetMipmap(it)),_.setRenderTarget(Ut),_.setClearColor(ot,L),_.toneMapping=Ot}function vr(w,H,J){let tt=H.isScene===!0?H.overrideMaterial:null;for(let Y=0,Lt=w.length;Y<Lt;Y++){let Ut=w[Y],Ot=Ut.object,Ht=Ut.geometry,Yt=tt===null?Ut.material:tt,qt=Ut.group;Ot.layers.test(J.layers)&&Sl(Ot,H,J,Ht,Yt,qt)}}function Sl(w,H,J,tt,Y,Lt){w.onBeforeRender(_,H,J,tt,Y,Lt),w.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),Y.onBeforeRender(_,H,J,tt,w,Lt),Y.transparent===!0&&Y.side===sn&&Y.forceSinglePass===!1?(Y.side=Fe,Y.needsUpdate=!0,_.renderBufferDirect(J,H,tt,Y,w,Lt),Y.side=Pn,Y.needsUpdate=!0,_.renderBufferDirect(J,H,tt,Y,w,Lt),Y.side=sn):_.renderBufferDirect(J,H,tt,Y,w,Lt),w.onAfterRender(_,H,J,tt,Y,Lt)}function yr(w,H,J){H.isScene!==!0&&(H=xt);let tt=bt.get(w),Y=p.state.lights,Lt=p.state.shadowsArray,Ut=Y.state.version,Ot=It.getParameters(w,Y.state,Lt,H,J),Ht=It.getProgramCacheKey(Ot),Yt=tt.programs;tt.environment=w.isMeshStandardMaterial?H.environment:null,tt.fog=H.fog,tt.envMap=(w.isMeshStandardMaterial?B:M).get(w.envMap||tt.environment),Yt===void 0&&(w.addEventListener("dispose",wt),Yt=new Map,tt.programs=Yt);let qt=Yt.get(Ht);if(qt!==void 0){if(tt.currentProgram===qt&&tt.lightsStateVersion===Ut)return bl(w,Ot),qt}else Ot.uniforms=It.getUniforms(w),w.onBuild(J,Ot,_),w.onBeforeCompile(Ot,_),qt=It.acquireProgram(Ot,Ht),Yt.set(Ht,qt),tt.uniforms=Ot.uniforms;let Xt=tt.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Xt.clippingPlanes=Bt.uniform),bl(w,Ot),tt.needsLights=lf(w),tt.lightsStateVersion=Ut,tt.needsLights&&(Xt.ambientLightColor.value=Y.state.ambient,Xt.lightProbe.value=Y.state.probe,Xt.directionalLights.value=Y.state.directional,Xt.directionalLightShadows.value=Y.state.directionalShadow,Xt.spotLights.value=Y.state.spot,Xt.spotLightShadows.value=Y.state.spotShadow,Xt.rectAreaLights.value=Y.state.rectArea,Xt.ltc_1.value=Y.state.rectAreaLTC1,Xt.ltc_2.value=Y.state.rectAreaLTC2,Xt.pointLights.value=Y.state.point,Xt.pointLightShadows.value=Y.state.pointShadow,Xt.hemisphereLights.value=Y.state.hemi,Xt.directionalShadowMap.value=Y.state.directionalShadowMap,Xt.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Xt.spotShadowMap.value=Y.state.spotShadowMap,Xt.spotLightMatrix.value=Y.state.spotLightMatrix,Xt.spotLightMap.value=Y.state.spotLightMap,Xt.pointShadowMap.value=Y.state.pointShadowMap,Xt.pointShadowMatrix.value=Y.state.pointShadowMatrix),tt.currentProgram=qt,tt.uniformsList=null,qt}function El(w){if(w.uniformsList===null){let H=w.currentProgram.getUniforms();w.uniformsList=ds.seqWithValue(H.seq,w.uniforms)}return w.uniformsList}function bl(w,H){let J=bt.get(w);J.outputColorSpace=H.outputColorSpace,J.batching=H.batching,J.instancing=H.instancing,J.instancingColor=H.instancingColor,J.skinning=H.skinning,J.morphTargets=H.morphTargets,J.morphNormals=H.morphNormals,J.morphColors=H.morphColors,J.morphTargetsCount=H.morphTargetsCount,J.numClippingPlanes=H.numClippingPlanes,J.numIntersection=H.numClipIntersection,J.vertexAlphas=H.vertexAlphas,J.vertexTangents=H.vertexTangents,J.toneMapping=H.toneMapping}function of(w,H,J,tt,Y){H.isScene!==!0&&(H=xt),T.resetTextureUnits();let Lt=H.fog,Ut=tt.isMeshStandardMaterial?H.environment:null,Ot=E===null?_.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:Wn,Ht=(tt.isMeshStandardMaterial?B:M).get(tt.envMap||Ut),Yt=tt.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,qt=!!J.attributes.tangent&&(!!tt.normalMap||tt.anisotropy>0),Xt=!!J.morphAttributes.position,Me=!!J.morphAttributes.normal,Qe=!!J.morphAttributes.color,De=si;tt.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(De=_.toneMapping);let Un=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,pe=Un!==void 0?Un.length:0,$t=bt.get(tt),co=p.state.lights;if(F===!0&&(k===!0||w!==y)){let ln=w===y&&tt.id===z;Bt.setState(tt,w,ln)}let xe=!1;tt.version===$t.__version?($t.needsLights&&$t.lightsStateVersion!==co.state.version||$t.outputColorSpace!==Ot||Y.isBatchedMesh&&$t.batching===!1||!Y.isBatchedMesh&&$t.batching===!0||Y.isInstancedMesh&&$t.instancing===!1||!Y.isInstancedMesh&&$t.instancing===!0||Y.isSkinnedMesh&&$t.skinning===!1||!Y.isSkinnedMesh&&$t.skinning===!0||Y.isInstancedMesh&&$t.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&$t.instancingColor===!1&&Y.instanceColor!==null||$t.envMap!==Ht||tt.fog===!0&&$t.fog!==Lt||$t.numClippingPlanes!==void 0&&($t.numClippingPlanes!==Bt.numPlanes||$t.numIntersection!==Bt.numIntersection)||$t.vertexAlphas!==Yt||$t.vertexTangents!==qt||$t.morphTargets!==Xt||$t.morphNormals!==Me||$t.morphColors!==Qe||$t.toneMapping!==De||ht.isWebGL2===!0&&$t.morphTargetsCount!==pe)&&(xe=!0):(xe=!0,$t.__version=tt.version);let pi=$t.currentProgram;xe===!0&&(pi=yr(tt,H,Y));let Tl=!1,zs=!1,lo=!1,Ge=pi.getUniforms(),mi=$t.uniforms;if(Q.useProgram(pi.program)&&(Tl=!0,zs=!0,lo=!0),tt.id!==z&&(z=tt.id,zs=!0),Tl||y!==w){Ge.setValue(A,"projectionMatrix",w.projectionMatrix),Ge.setValue(A,"viewMatrix",w.matrixWorldInverse);let ln=Ge.map.cameraPosition;ln!==void 0&&ln.setValue(A,vt.setFromMatrixPosition(w.matrixWorld)),ht.logarithmicDepthBuffer&&Ge.setValue(A,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(tt.isMeshPhongMaterial||tt.isMeshToonMaterial||tt.isMeshLambertMaterial||tt.isMeshBasicMaterial||tt.isMeshStandardMaterial||tt.isShaderMaterial)&&Ge.setValue(A,"isOrthographic",w.isOrthographicCamera===!0),y!==w&&(y=w,zs=!0,lo=!0)}if(Y.isSkinnedMesh){Ge.setOptional(A,Y,"bindMatrix"),Ge.setOptional(A,Y,"bindMatrixInverse");let ln=Y.skeleton;ln&&(ht.floatVertexTextures?(ln.boneTexture===null&&ln.computeBoneTexture(),Ge.setValue(A,"boneTexture",ln.boneTexture,T)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}Y.isBatchedMesh&&(Ge.setOptional(A,Y,"batchingTexture"),Ge.setValue(A,"batchingTexture",Y._matricesTexture,T));let ho=J.morphAttributes;if((ho.position!==void 0||ho.normal!==void 0||ho.color!==void 0&&ht.isWebGL2===!0)&&ct.update(Y,J,pi),(zs||$t.receiveShadow!==Y.receiveShadow)&&($t.receiveShadow=Y.receiveShadow,Ge.setValue(A,"receiveShadow",Y.receiveShadow)),tt.isMeshGouraudMaterial&&tt.envMap!==null&&(mi.envMap.value=Ht,mi.flipEnvMap.value=Ht.isCubeTexture&&Ht.isRenderTargetTexture===!1?-1:1),zs&&(Ge.setValue(A,"toneMappingExposure",_.toneMappingExposure),$t.needsLights&&cf(mi,lo),Lt&&tt.fog===!0&&Et.refreshFogUniforms(mi,Lt),Et.refreshMaterialUniforms(mi,tt,G,X,it),ds.upload(A,El($t),mi,T)),tt.isShaderMaterial&&tt.uniformsNeedUpdate===!0&&(ds.upload(A,El($t),mi,T),tt.uniformsNeedUpdate=!1),tt.isSpriteMaterial&&Ge.setValue(A,"center",Y.center),Ge.setValue(A,"modelViewMatrix",Y.modelViewMatrix),Ge.setValue(A,"normalMatrix",Y.normalMatrix),Ge.setValue(A,"modelMatrix",Y.matrixWorld),tt.isShaderMaterial||tt.isRawShaderMaterial){let ln=tt.uniformsGroups;for(let uo=0,hf=ln.length;uo<hf;uo++)if(ht.isWebGL2){let wl=ln[uo];Pt.update(wl,pi),Pt.bind(wl,pi)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return pi}function cf(w,H){w.ambientLightColor.needsUpdate=H,w.lightProbe.needsUpdate=H,w.directionalLights.needsUpdate=H,w.directionalLightShadows.needsUpdate=H,w.pointLights.needsUpdate=H,w.pointLightShadows.needsUpdate=H,w.spotLights.needsUpdate=H,w.spotLightShadows.needsUpdate=H,w.rectAreaLights.needsUpdate=H,w.hemisphereLights.needsUpdate=H}function lf(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(w,H,J){bt.get(w.texture).__webglTexture=H,bt.get(w.depthTexture).__webglTexture=J;let tt=bt.get(w);tt.__hasExternalTextures=!0,tt.__hasExternalTextures&&(tt.__autoAllocateDepthBuffer=J===void 0,tt.__autoAllocateDepthBuffer||K.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),tt.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(w,H){let J=bt.get(w);J.__webglFramebuffer=H,J.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(w,H=0,J=0){E=w,P=H,R=J;let tt=!0,Y=null,Lt=!1,Ut=!1;if(w){let Ht=bt.get(w);Ht.__useDefaultFramebuffer!==void 0?(Q.bindFramebuffer(A.FRAMEBUFFER,null),tt=!1):Ht.__webglFramebuffer===void 0?T.setupRenderTarget(w):Ht.__hasExternalTextures&&T.rebindTextures(w,bt.get(w.texture).__webglTexture,bt.get(w.depthTexture).__webglTexture);let Yt=w.texture;(Yt.isData3DTexture||Yt.isDataArrayTexture||Yt.isCompressedArrayTexture)&&(Ut=!0);let qt=bt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(qt[H])?Y=qt[H][J]:Y=qt[H],Lt=!0):ht.isWebGL2&&w.samples>0&&T.useMultisampledRTT(w)===!1?Y=bt.get(w).__webglMultisampledFramebuffer:Array.isArray(qt)?Y=qt[J]:Y=qt,b.copy(w.viewport),O.copy(w.scissor),q=w.scissorTest}else b.copy(j).multiplyScalar(G).floor(),O.copy(st).multiplyScalar(G).floor(),q=N;if(Q.bindFramebuffer(A.FRAMEBUFFER,Y)&&ht.drawBuffers&&tt&&Q.drawBuffers(w,Y),Q.viewport(b),Q.scissor(O),Q.setScissorTest(q),Lt){let Ht=bt.get(w.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_CUBE_MAP_POSITIVE_X+H,Ht.__webglTexture,J)}else if(Ut){let Ht=bt.get(w.texture),Yt=H||0;A.framebufferTextureLayer(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,Ht.__webglTexture,J||0,Yt)}z=-1},this.readRenderTargetPixels=function(w,H,J,tt,Y,Lt,Ut){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ot=bt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ut!==void 0&&(Ot=Ot[Ut]),Ot){Q.bindFramebuffer(A.FRAMEBUFFER,Ot);try{let Ht=w.texture,Yt=Ht.format,qt=Ht.type;if(Yt!==un&&$.convert(Yt)!==A.getParameter(A.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let Xt=qt===ai&&(K.has("EXT_color_buffer_half_float")||ht.isWebGL2&&K.has("EXT_color_buffer_float"));if(qt!==ri&&$.convert(qt)!==A.getParameter(A.IMPLEMENTATION_COLOR_READ_TYPE)&&!(qt===ni&&(ht.isWebGL2||K.has("OES_texture_float")||K.has("WEBGL_color_buffer_float")))&&!Xt){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=w.width-tt&&J>=0&&J<=w.height-Y&&A.readPixels(H,J,tt,Y,$.convert(Yt),$.convert(qt),Lt)}finally{let Ht=E!==null?bt.get(E).__webglFramebuffer:null;Q.bindFramebuffer(A.FRAMEBUFFER,Ht)}}},this.copyFramebufferToTexture=function(w,H,J=0){let tt=Math.pow(2,-J),Y=Math.floor(H.image.width*tt),Lt=Math.floor(H.image.height*tt);T.setTexture2D(H,0),A.copyTexSubImage2D(A.TEXTURE_2D,J,0,0,w.x,w.y,Y,Lt),Q.unbindTexture()},this.copyTextureToTexture=function(w,H,J,tt=0){let Y=H.image.width,Lt=H.image.height,Ut=$.convert(J.format),Ot=$.convert(J.type);T.setTexture2D(J,0),A.pixelStorei(A.UNPACK_FLIP_Y_WEBGL,J.flipY),A.pixelStorei(A.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),A.pixelStorei(A.UNPACK_ALIGNMENT,J.unpackAlignment),H.isDataTexture?A.texSubImage2D(A.TEXTURE_2D,tt,w.x,w.y,Y,Lt,Ut,Ot,H.image.data):H.isCompressedTexture?A.compressedTexSubImage2D(A.TEXTURE_2D,tt,w.x,w.y,H.mipmaps[0].width,H.mipmaps[0].height,Ut,H.mipmaps[0].data):A.texSubImage2D(A.TEXTURE_2D,tt,w.x,w.y,Ut,Ot,H.image),tt===0&&J.generateMipmaps&&A.generateMipmap(A.TEXTURE_2D),Q.unbindTexture()},this.copyTextureToTexture3D=function(w,H,J,tt,Y=0){if(_.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let Lt=w.max.x-w.min.x+1,Ut=w.max.y-w.min.y+1,Ot=w.max.z-w.min.z+1,Ht=$.convert(tt.format),Yt=$.convert(tt.type),qt;if(tt.isData3DTexture)T.setTexture3D(tt,0),qt=A.TEXTURE_3D;else if(tt.isDataArrayTexture||tt.isCompressedArrayTexture)T.setTexture2DArray(tt,0),qt=A.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}A.pixelStorei(A.UNPACK_FLIP_Y_WEBGL,tt.flipY),A.pixelStorei(A.UNPACK_PREMULTIPLY_ALPHA_WEBGL,tt.premultiplyAlpha),A.pixelStorei(A.UNPACK_ALIGNMENT,tt.unpackAlignment);let Xt=A.getParameter(A.UNPACK_ROW_LENGTH),Me=A.getParameter(A.UNPACK_IMAGE_HEIGHT),Qe=A.getParameter(A.UNPACK_SKIP_PIXELS),De=A.getParameter(A.UNPACK_SKIP_ROWS),Un=A.getParameter(A.UNPACK_SKIP_IMAGES),pe=J.isCompressedTexture?J.mipmaps[Y]:J.image;A.pixelStorei(A.UNPACK_ROW_LENGTH,pe.width),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,pe.height),A.pixelStorei(A.UNPACK_SKIP_PIXELS,w.min.x),A.pixelStorei(A.UNPACK_SKIP_ROWS,w.min.y),A.pixelStorei(A.UNPACK_SKIP_IMAGES,w.min.z),J.isDataTexture||J.isData3DTexture?A.texSubImage3D(qt,Y,H.x,H.y,H.z,Lt,Ut,Ot,Ht,Yt,pe.data):J.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),A.compressedTexSubImage3D(qt,Y,H.x,H.y,H.z,Lt,Ut,Ot,Ht,pe.data)):A.texSubImage3D(qt,Y,H.x,H.y,H.z,Lt,Ut,Ot,Ht,Yt,pe),A.pixelStorei(A.UNPACK_ROW_LENGTH,Xt),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,Me),A.pixelStorei(A.UNPACK_SKIP_PIXELS,Qe),A.pixelStorei(A.UNPACK_SKIP_ROWS,De),A.pixelStorei(A.UNPACK_SKIP_IMAGES,Un),Y===0&&tt.generateMipmaps&&A.generateMipmap(qt),Q.unbindTexture()},this.initTexture=function(w){w.isCubeTexture?T.setTextureCube(w,0):w.isData3DTexture?T.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?T.setTexture2DArray(w,0):T.setTexture2D(w,0),Q.unbindTexture()},this.resetState=function(){P=0,R=0,E=null,Q.reset(),_t.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===Xc?"display-p3":"srgb",e.unpackColorSpace=te.workingColorSpace===Fa?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===me?wi:mu}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===wi?me:Wn}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},_c=class extends Js{};_c.prototype.isWebGL1Renderer=!0;var xa=class s{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Nt(t),this.near=e,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Yn=class extends Oe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e}},vc=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=tc,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=Gn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Gn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Gn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},$e=new I,_a=class s{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix4(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyNormalMatrix(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.transformDirection(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}setX(t,e){return this.normalized&&(e=ie(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ie(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ie(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ie(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Hn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Hn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Hn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Hn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ie(e,this.array),n=ie(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=ie(e,this.array),n=ie(n,this.array),i=ie(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ie(e,this.array),n=ie(n,this.array),i=ie(i,this.array),r=ie(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new fe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Ks=class extends Xn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Nt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},is,ks=new I,ss=new I,rs=new I,as=new gt,Hs=new gt,Au=new Kt,Gr=new I,Vs=new I,Wr=new I,Yh=new gt,Wo=new gt,Zh=new gt,va=class extends Oe{constructor(t=new Ks){if(super(),this.isSprite=!0,this.type="Sprite",is===void 0){is=new Se;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new vc(e,5);is.setIndex([0,1,2,0,2,3]),is.setAttribute("position",new _a(n,3,0,!1)),is.setAttribute("uv",new _a(n,2,3,!1))}this.geometry=is,this.material=t,this.center=new gt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ss.setFromMatrixScale(this.matrixWorld),Au.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),rs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ss.multiplyScalar(-rs.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let o=this.center;qr(Gr.set(-.5,-.5,0),rs,o,ss,i,r),qr(Vs.set(.5,-.5,0),rs,o,ss,i,r),qr(Wr.set(.5,.5,0),rs,o,ss,i,r),Yh.set(0,0),Wo.set(1,0),Zh.set(1,1);let a=t.ray.intersectTriangle(Gr,Vs,Wr,!1,ks);if(a===null&&(qr(Vs.set(-.5,.5,0),rs,o,ss,i,r),Wo.set(0,1),a=t.ray.intersectTriangle(Gr,Wr,Vs,!1,ks),a===null))return;let c=t.ray.origin.distanceTo(ks);c<t.near||c>t.far||e.push({distance:c,point:ks.clone(),uv:Ei.getInterpolation(ks,Gr,Vs,Wr,Yh,Wo,Zh,new gt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function qr(s,t,e,n,i,r){as.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(Hs.x=r*as.x-i*as.y,Hs.y=i*as.x+r*as.y):Hs.copy(as),s.copy(t),s.x+=Hs.x,s.y+=Hs.y,s.applyMatrix4(Au)}var js=class extends rn{constructor(t=null,e=1,n=1,i,r,o,a,c,l=Ce,h=Ce,u,d){super(null,o,a,c,l,h,i,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ya=class extends fe{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},os=new Kt,$h=new Kt,Xr=[],Jh=new qn,ex=new Kt,Gs=new ee,Ws=new ci,Qs=class extends ee{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ya(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,ex)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new qn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,os),Jh.copy(t.boundingBox).applyMatrix4(os),this.boundingBox.union(Jh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ci),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,os),Ws.copy(t.boundingSphere).applyMatrix4(os),this.boundingSphere.union(Ws)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}raycast(t,e){let n=this.matrixWorld,i=this.count;if(Gs.geometry=this.geometry,Gs.material=this.material,Gs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ws.copy(this.boundingSphere),Ws.applyMatrix4(n),t.ray.intersectsSphere(Ws)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,os),$h.multiplyMatrices(n,os),Gs.matrixWorld=$h,Gs.raycast(t,Xr);for(let o=0,a=Xr.length;o<a;o++){let c=Xr[o];c.instanceId=r,c.object=this,e.push(c)}Xr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ya(new Float32Array(this.instanceMatrix.count*3),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var tr=class extends Xn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Nt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Kh=new Kt,yc=new ua,Yr=new ci,Zr=new I,Ma=class extends Oe{constructor(t=new Se,e=new tr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Yr.copy(n.boundingSphere),Yr.applyMatrix4(i),Yr.radius+=r,t.ray.intersectsSphere(Yr)===!1)return;Kh.copy(i).invert(),yc.copy(t.ray).applyMatrix4(Kh);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let d=Math.max(0,o.start),m=Math.min(l.count,o.start+o.count);for(let g=d,x=m;g<x;g++){let p=l.getX(g);Zr.fromBufferAttribute(u,p),jh(Zr,p,c,i,t,e,this)}}else{let d=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let g=d,x=m;g<x;g++)Zr.fromBufferAttribute(u,g),jh(Zr,g,c,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function jh(s,t,e,n,i,r,o){let a=yc.distanceSqToPoint(s);if(a<e){let c=new I;yc.closestPointToPoint(s,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,object:o})}}var Es=class extends rn{constructor(t,e,n,i,r,o,a,c,l){super(t,e,n,i,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},pn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),i=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-o,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===o)return i/(r-1);let h=n[i],d=n[i+1]-h,m=(o-h)/d;return(i+m)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),c=e||(o.isVector2?new gt:new I);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new I,i=[],r=[],o=[],a=new I,c=new Kt;for(let m=0;m<=t;m++){let g=m/t;i[m]=this.getTangentAt(g,new I)}r[0]=new I,o[0]=new I;let l=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let m=1;m<=t;m++){if(r[m]=r[m-1].clone(),o[m]=o[m-1].clone(),a.crossVectors(i[m-1],i[m]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(ze(i[m-1].dot(i[m]),-1,1));r[m].applyMatrix4(c.makeRotationAxis(a,g))}o[m].crossVectors(i[m],r[m])}if(e===!0){let m=Math.acos(ze(r[0].dot(r[t]),-1,1));m/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(m=-m);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(i[g],m*g)),o[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},er=class extends pn{constructor(t=0,e=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e){let n=e||new gt,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,m=l-this.aY;c=d*h-m*u+this.aX,l=d*u+m*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Mc=class extends er{constructor(t,e,n,i,r,o){super(t,e,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Zc(){let s=0,t=0,e=0,n=0;function i(r,o,a,c){s=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){i(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,m=(a-o)/h-(c-o)/(h+u)+(c-a)/u;d*=h,m*=h,i(o,a,d,m)},calc:function(r){let o=r*r,a=o*r;return s+t*r+e*o+n*a}}}var $r=new I,qo=new Zc,Xo=new Zc,Yo=new Zc,Sc=class extends pn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new I){let n=e,i=this.points,r=i.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=i[(a-1)%r]:($r.subVectors(i[0],i[1]).add(i[0]),l=$r);let u=i[a%r],d=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:($r.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=$r),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),m),x=Math.pow(u.distanceToSquared(d),m),p=Math.pow(d.distanceToSquared(h),m);x<1e-4&&(x=1),g<1e-4&&(g=x),p<1e-4&&(p=x),qo.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,g,x,p),Xo.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,g,x,p),Yo.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,g,x,p)}else this.curveType==="catmullrom"&&(qo.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),Xo.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),Yo.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(qo.calc(c),Xo.calc(c),Yo.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new I().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Qh(s,t,e,n,i){let r=(n-t)*.5,o=(i-e)*.5,a=s*s,c=s*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*s+e}function nx(s,t){let e=1-s;return e*e*t}function ix(s,t){return 2*(1-s)*s*t}function sx(s,t){return s*s*t}function Ys(s,t,e,n){return nx(s,t)+ix(s,e)+sx(s,n)}function rx(s,t){let e=1-s;return e*e*e*t}function ax(s,t){let e=1-s;return 3*e*e*s*t}function ox(s,t){return 3*(1-s)*s*s*t}function cx(s,t){return s*s*s*t}function Zs(s,t,e,n,i){return rx(s,t)+ax(s,e)+ox(s,n)+cx(s,i)}var Sa=class extends pn{constructor(t=new gt,e=new gt,n=new gt,i=new gt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new gt){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Zs(t,i.x,r.x,o.x,a.x),Zs(t,i.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ec=class extends pn{constructor(t=new I,e=new I,n=new I,i=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new I){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Zs(t,i.x,r.x,o.x,a.x),Zs(t,i.y,r.y,o.y,a.y),Zs(t,i.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ea=class extends pn{constructor(t=new gt,e=new gt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new gt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new gt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},bc=class extends pn{constructor(t=new I,e=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new I){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new I){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ba=class extends pn{constructor(t=new gt,e=new gt,n=new gt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new gt){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(Ys(t,i.x,r.x,o.x),Ys(t,i.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Tc=class extends pn{constructor(t=new I,e=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new I){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(Ys(t,i.x,r.x,o.x),Ys(t,i.y,r.y,o.y),Ys(t,i.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ta=class extends pn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new gt){let n=e,i=this.points,r=(i.length-1)*t,o=Math.floor(r),a=r-o,c=i[o===0?o:o-1],l=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(Qh(a,c.x,l.x,h.x,u.x),Qh(a,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new gt().fromArray(i))}return this}},wc=Object.freeze({__proto__:null,ArcCurve:Mc,CatmullRomCurve3:Sc,CubicBezierCurve:Sa,CubicBezierCurve3:Ec,EllipseCurve:er,LineCurve:Ea,LineCurve3:bc,QuadraticBezierCurve:ba,QuadraticBezierCurve3:Tc,SplineCurve:Ta}),Ac=class extends pn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new wc[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new wc[i.type]().fromJSON(i))}return this}},nr=class extends Ac{constructor(t){super(),this.type="Path",this.currentPoint=new gt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Ea(this.currentPoint.clone(),new gt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let r=new ba(this.currentPoint.clone(),new gt(t,e),new gt(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,o){let a=new Sa(this.currentPoint.clone(),new gt(t,e),new gt(n,i),new gt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Ta(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,i,r,o),this}absarc(t,e,n,i,r,o){return this.absellipse(t,e,n,n,i,r,o),this}ellipse(t,e,n,i,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,i,r,o,a,c),this}absellipse(t,e,n,i,r,o,a,c){let l=new er(t,e,n,i,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Rc=class s extends Se{constructor(t=[new gt(0,-.5),new gt(.5,0),new gt(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=ze(i,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/e,u=new I,d=new gt,m=new I,g=new I,x=new I,p=0,f=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:p=t[v+1].x-t[v].x,f=t[v+1].y-t[v].y,m.x=f*1,m.y=-p,m.z=f*0,x.copy(m),m.normalize(),c.push(m.x,m.y,m.z);break;case t.length-1:c.push(x.x,x.y,x.z);break;default:p=t[v+1].x-t[v].x,f=t[v+1].y-t[v].y,m.x=f*1,m.y=-p,m.z=f*0,g.copy(m),m.x+=x.x,m.y+=x.y,m.z+=x.z,m.normalize(),c.push(m.x,m.y,m.z),x.copy(g)}for(let v=0;v<=e;v++){let _=n+v*h*i,S=Math.sin(_),P=Math.cos(_);for(let R=0;R<=t.length-1;R++){u.x=t[R].x*S,u.y=t[R].y,u.z=t[R].x*P,o.push(u.x,u.y,u.z),d.x=v/e,d.y=R/(t.length-1),a.push(d.x,d.y);let E=c[3*R+0]*S,z=c[3*R+1],y=c[3*R+0]*P;l.push(E,z,y)}}for(let v=0;v<e;v++)for(let _=0;_<t.length-1;_++){let S=_+v*t.length,P=S,R=S+t.length,E=S+t.length+1,z=S+1;r.push(P,R,z),r.push(E,z,R)}this.setIndex(r),this.setAttribute("position",new Qt(o,3)),this.setAttribute("uv",new Qt(a,2)),this.setAttribute("normal",new Qt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}},wa=class s extends Rc{constructor(t=1,e=1,n=4,i=8){let r=new nr;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:i}}static fromJSON(t){return new s(t.radius,t.length,t.capSegments,t.radialSegments)}},Aa=class s extends Se{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new I,h=new gt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let m=n+u/e*i;l.x=t*Math.cos(m),l.y=t*Math.sin(m),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Qt(o,3)),this.setAttribute("normal",new Qt(a,3)),this.setAttribute("uv",new Qt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Cc=class s extends Se{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],d=[],m=[],g=0,x=[],p=n/2,f=0;v(),o===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Qt(u,3)),this.setAttribute("normal",new Qt(d,3)),this.setAttribute("uv",new Qt(m,2));function v(){let S=new I,P=new I,R=0,E=(e-t)/n;for(let z=0;z<=r;z++){let y=[],b=z/r,O=b*(e-t)+t;for(let q=0;q<=i;q++){let ot=q/i,L=ot*c+a,V=Math.sin(L),X=Math.cos(L);P.x=O*V,P.y=-b*n+p,P.z=O*X,u.push(P.x,P.y,P.z),S.set(V,E,X).normalize(),d.push(S.x,S.y,S.z),m.push(ot,1-b),y.push(g++)}x.push(y)}for(let z=0;z<i;z++)for(let y=0;y<r;y++){let b=x[y][z],O=x[y+1][z],q=x[y+1][z+1],ot=x[y][z+1];h.push(b,O,ot),h.push(O,q,ot),R+=6}l.addGroup(f,R,0),f+=R}function _(S){let P=g,R=new gt,E=new I,z=0,y=S===!0?t:e,b=S===!0?1:-1;for(let q=1;q<=i;q++)u.push(0,p*b,0),d.push(0,b,0),m.push(.5,.5),g++;let O=g;for(let q=0;q<=i;q++){let L=q/i*c+a,V=Math.cos(L),X=Math.sin(L);E.x=y*X,E.y=p*b,E.z=y*V,u.push(E.x,E.y,E.z),d.push(0,b,0),R.x=V*.5+.5,R.y=X*.5*b+.5,m.push(R.x,R.y),g++}for(let q=0;q<i;q++){let ot=P+q,L=O+q;S===!0?h.push(L,L+1,ot):h.push(L+1,L,ot),z+=3}l.addGroup(f,z,S===!0?1:2),f+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ra=class s extends Cc{constructor(t=1,e=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var ir=class extends nr{constructor(t){super(t),this.uuid=Gn(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new nr().fromJSON(i))}return this}},lx={triangulate:function(s,t,e=2){let n=t&&t.length,i=n?t[0]*e:s.length,r=Ru(s,0,i,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l,h,u,d,m;if(n&&(r=px(s,t,r,e)),s.length>80*e){a=l=s[0],c=h=s[1];for(let g=e;g<i;g+=e)u=s[g],d=s[g+1],u<a&&(a=u),d<c&&(c=d),u>l&&(l=u),d>h&&(h=d);m=Math.max(l-a,h-c),m=m!==0?32767/m:0}return sr(r,o,e,a,c,m,0),o}};function Ru(s,t,e,n,i){let r,o;if(i===Tx(s,t,e,n)>0)for(r=t;r<e;r+=n)o=tu(r,s[r],s[r+1],o);else for(r=e-n;r>=t;r-=n)o=tu(r,s[r],s[r+1],o);return o&&Ba(o,o.next)&&(ar(o),o=o.next),o}function Pi(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(Ba(e,e.next)||ge(e.prev,e,e.next)===0)){if(ar(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function sr(s,t,e,n,i,r,o){if(!s)return;!o&&r&&vx(s,n,i,r);let a=s,c,l;for(;s.prev!==s.next;){if(c=s.prev,l=s.next,r?ux(s,n,i,r):hx(s)){t.push(c.i/e|0),t.push(s.i/e|0),t.push(l.i/e|0),ar(s),s=l.next,a=l.next;continue}if(s=l,s===a){o?o===1?(s=fx(Pi(s),t,e),sr(s,t,e,n,i,r,2)):o===2&&dx(s,t,e,n,i,r):sr(Pi(s),t,e,n,i,r,1);break}}}function hx(s){let t=s.prev,e=s,n=s.next;if(ge(t,e,n)>=0)return!1;let i=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=i<r?i<o?i:o:r<o?r:o,u=a<c?a<l?a:l:c<l?c:l,d=i>r?i>o?i:o:r>o?r:o,m=a>c?a>l?a:l:c>l?c:l,g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=m&&hs(i,a,r,c,o,l,g.x,g.y)&&ge(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function ux(s,t,e,n){let i=s.prev,r=s,o=s.next;if(ge(i,r,o)>=0)return!1;let a=i.x,c=r.x,l=o.x,h=i.y,u=r.y,d=o.y,m=a<c?a<l?a:l:c<l?c:l,g=h<u?h<d?h:d:u<d?u:d,x=a>c?a>l?a:l:c>l?c:l,p=h>u?h>d?h:d:u>d?u:d,f=Pc(m,g,t,e,n),v=Pc(x,p,t,e,n),_=s.prevZ,S=s.nextZ;for(;_&&_.z>=f&&S&&S.z<=v;){if(_.x>=m&&_.x<=x&&_.y>=g&&_.y<=p&&_!==i&&_!==o&&hs(a,h,c,u,l,d,_.x,_.y)&&ge(_.prev,_,_.next)>=0||(_=_.prevZ,S.x>=m&&S.x<=x&&S.y>=g&&S.y<=p&&S!==i&&S!==o&&hs(a,h,c,u,l,d,S.x,S.y)&&ge(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;_&&_.z>=f;){if(_.x>=m&&_.x<=x&&_.y>=g&&_.y<=p&&_!==i&&_!==o&&hs(a,h,c,u,l,d,_.x,_.y)&&ge(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;S&&S.z<=v;){if(S.x>=m&&S.x<=x&&S.y>=g&&S.y<=p&&S!==i&&S!==o&&hs(a,h,c,u,l,d,S.x,S.y)&&ge(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function fx(s,t,e){let n=s;do{let i=n.prev,r=n.next.next;!Ba(i,r)&&Cu(i,n,n.next,r)&&rr(i,r)&&rr(r,i)&&(t.push(i.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),ar(n),ar(n.next),n=s=r),n=n.next}while(n!==s);return Pi(n)}function dx(s,t,e,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Sx(o,a)){let c=Pu(o,a);o=Pi(o,o.next),c=Pi(c,c.next),sr(o,t,e,n,i,r,0),sr(c,t,e,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function px(s,t,e,n){let i=[],r,o,a,c,l;for(r=0,o=t.length;r<o;r++)a=t[r]*n,c=r<o-1?t[r+1]*n:s.length,l=Ru(s,a,c,n,!1),l===l.next&&(l.steiner=!0),i.push(Mx(l));for(i.sort(mx),r=0;r<i.length;r++)e=gx(i[r],e);return e}function mx(s,t){return s.x-t.x}function gx(s,t){let e=xx(s,t);if(!e)return t;let n=Pu(e,s);return Pi(n,n.next),Pi(e,e.next)}function xx(s,t){let e=t,n=-1/0,i,r=s.x,o=s.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let d=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>n&&(n=d,i=e.x<e.next.x?e:e.next,d===r))return i}e=e.next}while(e!==t);if(!i)return null;let a=i,c=i.x,l=i.y,h=1/0,u;e=i;do r>=e.x&&e.x>=c&&r!==e.x&&hs(o<l?r:n,o,c,l,o<l?n:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),rr(e,s)&&(u<h||u===h&&(e.x>i.x||e.x===i.x&&_x(i,e)))&&(i=e,h=u)),e=e.next;while(e!==a);return i}function _x(s,t){return ge(s.prev,s,t.prev)<0&&ge(t.next,s,s.next)<0}function vx(s,t,e,n){let i=s;do i.z===0&&(i.z=Pc(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,yx(i)}function yx(s){let t,e,n,i,r,o,a,c,l=1;do{for(e=s,s=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<l&&(a++,n=n.nextZ,!!n);t++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||e.z<=n.z)?(i=e,e=e.nextZ,a--):(i=n,n=n.nextZ,c--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;e=n}r.nextZ=null,l*=2}while(o>1);return s}function Pc(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function Mx(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function hs(s,t,e,n,i,r,o,a){return(i-o)*(t-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(i-o)*(n-a)}function Sx(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!Ex(s,t)&&(rr(s,t)&&rr(t,s)&&bx(s,t)&&(ge(s.prev,s,t.prev)||ge(s,t.prev,t))||Ba(s,t)&&ge(s.prev,s,s.next)>0&&ge(t.prev,t,t.next)>0)}function ge(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Ba(s,t){return s.x===t.x&&s.y===t.y}function Cu(s,t,e,n){let i=Kr(ge(s,t,e)),r=Kr(ge(s,t,n)),o=Kr(ge(e,n,s)),a=Kr(ge(e,n,t));return!!(i!==r&&o!==a||i===0&&Jr(s,e,t)||r===0&&Jr(s,n,t)||o===0&&Jr(e,s,n)||a===0&&Jr(e,t,n))}function Jr(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function Kr(s){return s>0?1:s<0?-1:0}function Ex(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&Cu(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function rr(s,t){return ge(s.prev,s,s.next)<0?ge(s,t,s.next)>=0&&ge(s,s.prev,t)>=0:ge(s,t,s.prev)<0||ge(s,s.next,t)<0}function bx(s,t){let e=s,n=!1,i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function Pu(s,t){let e=new Lc(s.i,s.x,s.y),n=new Lc(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function tu(s,t,e,n){let i=new Lc(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function ar(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Lc(s,t,e){this.i=s,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Tx(s,t,e,n){let i=0;for(let r=t,o=e-n;r<e;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}var $s=class s{static area(t){let e=t.length,n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let n=[],i=[],r=[];eu(t),nu(n,t);let o=t.length;e.forEach(eu);for(let c=0;c<e.length;c++)i.push(o),o+=e[c].length,nu(n,e[c]);let a=lx.triangulate(n,i);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function eu(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function nu(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var Ca=class s extends Se{constructor(t=new ir([new gt(.5,.5),new gt(-.5,.5),new gt(-.5,-.5),new gt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],r=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new Qt(i,3)),this.setAttribute("uv",new Qt(r,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,m=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:m-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,f=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:wx,_,S=!1,P,R,E,z;f&&(_=f.getSpacedPoints(h),S=!0,d=!1,P=f.computeFrenetFrames(h,!1),R=new I,E=new I,z=new I),d||(p=0,m=0,g=0,x=0);let y=a.extractPoints(l),b=y.shape,O=y.holes;if(!$s.isClockWise(b)){b=b.reverse();for(let A=0,at=O.length;A<at;A++){let K=O[A];$s.isClockWise(K)&&(O[A]=K.reverse())}}let ot=$s.triangulateShape(b,O),L=b;for(let A=0,at=O.length;A<at;A++){let K=O[A];b=b.concat(K)}function V(A,at,K){return at||console.error("THREE.ExtrudeGeometry: vec does not exist"),A.clone().addScaledVector(at,K)}let X=b.length,G=ot.length;function W(A,at,K){let ht,Q,Rt,bt=A.x-at.x,T=A.y-at.y,M=K.x-A.x,B=K.y-A.y,lt=bt*bt+T*T,ut=bt*B-T*M;if(Math.abs(ut)>Number.EPSILON){let ft=Math.sqrt(lt),It=Math.sqrt(M*M+B*B),Et=at.x-T/ft,Ct=at.y+bt/ft,zt=K.x-B/It,Bt=K.y+M/It,C=((zt-Et)*B-(Bt-Ct)*M)/(bt*B-T*M);ht=Et+bt*C-A.x,Q=Ct+T*C-A.y;let dt=ht*ht+Q*Q;if(dt<=2)return new gt(ht,Q);Rt=Math.sqrt(dt/2)}else{let ft=!1;bt>Number.EPSILON?M>Number.EPSILON&&(ft=!0):bt<-Number.EPSILON?M<-Number.EPSILON&&(ft=!0):Math.sign(T)===Math.sign(B)&&(ft=!0),ft?(ht=-T,Q=bt,Rt=Math.sqrt(lt)):(ht=bt,Q=T,Rt=Math.sqrt(lt/2))}return new gt(ht/Rt,Q/Rt)}let Z=[];for(let A=0,at=L.length,K=at-1,ht=A+1;A<at;A++,K++,ht++)K===at&&(K=0),ht===at&&(ht=0),Z[A]=W(L[A],L[K],L[ht]);let j=[],st,N=Z.concat();for(let A=0,at=O.length;A<at;A++){let K=O[A];st=[];for(let ht=0,Q=K.length,Rt=Q-1,bt=ht+1;ht<Q;ht++,Rt++,bt++)Rt===Q&&(Rt=0),bt===Q&&(bt=0),st[ht]=W(K[ht],K[Rt],K[bt]);j.push(st),N=N.concat(st)}for(let A=0;A<p;A++){let at=A/p,K=m*Math.cos(at*Math.PI/2),ht=g*Math.sin(at*Math.PI/2)+x;for(let Q=0,Rt=L.length;Q<Rt;Q++){let bt=V(L[Q],Z[Q],ht);et(bt.x,bt.y,-K)}for(let Q=0,Rt=O.length;Q<Rt;Q++){let bt=O[Q];st=j[Q];for(let T=0,M=bt.length;T<M;T++){let B=V(bt[T],st[T],ht);et(B.x,B.y,-K)}}}let D=g+x;for(let A=0;A<X;A++){let at=d?V(b[A],N[A],D):b[A];S?(E.copy(P.normals[0]).multiplyScalar(at.x),R.copy(P.binormals[0]).multiplyScalar(at.y),z.copy(_[0]).add(E).add(R),et(z.x,z.y,z.z)):et(at.x,at.y,0)}for(let A=1;A<=h;A++)for(let at=0;at<X;at++){let K=d?V(b[at],N[at],D):b[at];S?(E.copy(P.normals[A]).multiplyScalar(K.x),R.copy(P.binormals[A]).multiplyScalar(K.y),z.copy(_[A]).add(E).add(R),et(z.x,z.y,z.z)):et(K.x,K.y,u/h*A)}for(let A=p-1;A>=0;A--){let at=A/p,K=m*Math.cos(at*Math.PI/2),ht=g*Math.sin(at*Math.PI/2)+x;for(let Q=0,Rt=L.length;Q<Rt;Q++){let bt=V(L[Q],Z[Q],ht);et(bt.x,bt.y,u+K)}for(let Q=0,Rt=O.length;Q<Rt;Q++){let bt=O[Q];st=j[Q];for(let T=0,M=bt.length;T<M;T++){let B=V(bt[T],st[T],ht);S?et(B.x,B.y+_[h-1].y,_[h-1].x+K):et(B.x,B.y,u+K)}}}F(),k();function F(){let A=i.length/3;if(d){let at=0,K=X*at;for(let ht=0;ht<G;ht++){let Q=ot[ht];rt(Q[2]+K,Q[1]+K,Q[0]+K)}at=h+p*2,K=X*at;for(let ht=0;ht<G;ht++){let Q=ot[ht];rt(Q[0]+K,Q[1]+K,Q[2]+K)}}else{for(let at=0;at<G;at++){let K=ot[at];rt(K[2],K[1],K[0])}for(let at=0;at<G;at++){let K=ot[at];rt(K[0]+X*h,K[1]+X*h,K[2]+X*h)}}n.addGroup(A,i.length/3-A,0)}function k(){let A=i.length/3,at=0;it(L,at),at+=L.length;for(let K=0,ht=O.length;K<ht;K++){let Q=O[K];it(Q,at),at+=Q.length}n.addGroup(A,i.length/3-A,1)}function it(A,at){let K=A.length;for(;--K>=0;){let ht=K,Q=K-1;Q<0&&(Q=A.length-1);for(let Rt=0,bt=h+p*2;Rt<bt;Rt++){let T=X*Rt,M=X*(Rt+1),B=at+ht+T,lt=at+Q+T,ut=at+Q+M,ft=at+ht+M;vt(B,lt,ut,ft)}}}function et(A,at,K){c.push(A),c.push(at),c.push(K)}function rt(A,at,K){xt(A),xt(at),xt(K);let ht=i.length/3,Q=v.generateTopUV(n,i,ht-3,ht-2,ht-1);At(Q[0]),At(Q[1]),At(Q[2])}function vt(A,at,K,ht){xt(A),xt(at),xt(ht),xt(at),xt(K),xt(ht);let Q=i.length/3,Rt=v.generateSideWallUV(n,i,Q-6,Q-3,Q-2,Q-1);At(Rt[0]),At(Rt[1]),At(Rt[3]),At(Rt[1]),At(Rt[2]),At(Rt[3])}function xt(A){i.push(c[A*3+0]),i.push(c[A*3+1]),i.push(c[A*3+2])}function At(A){r.push(A.x),r.push(A.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Ax(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new wc[i.type]().fromJSON(i)),new s(n,t.options)}},wx={generateTopUV:function(s,t,e,n,i){let r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[i*3],h=t[i*3+1];return[new gt(r,o),new gt(a,c),new gt(l,h)]},generateSideWallUV:function(s,t,e,n,i,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[i*3],m=t[i*3+1],g=t[i*3+2],x=t[r*3],p=t[r*3+1],f=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new gt(o,1-c),new gt(l,1-u),new gt(d,1-g),new gt(x,1-f)]:[new gt(a,1-c),new gt(h,1-u),new gt(m,1-g),new gt(p,1-f)]}};function Ax(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var bs=class s extends Se{constructor(t=.5,e=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);let a=[],c=[],l=[],h=[],u=t,d=(e-t)/i,m=new I,g=new gt;for(let x=0;x<=i;x++){for(let p=0;p<=n;p++){let f=r+p/n*o;m.x=u*Math.cos(f),m.y=u*Math.sin(f),c.push(m.x,m.y,m.z),l.push(0,0,1),g.x=(m.x/e+1)/2,g.y=(m.y/e+1)/2,h.push(g.x,g.y)}u+=d}for(let x=0;x<i;x++){let p=x*(n+1);for(let f=0;f<n;f++){let v=f+p,_=v,S=v+n+1,P=v+n+2,R=v+1;a.push(_,S,R),a.push(S,P,R)}}this.setIndex(a),this.setAttribute("position",new Qt(c,3)),this.setAttribute("normal",new Qt(l,3)),this.setAttribute("uv",new Qt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Ln=class s extends Se{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new I,d=new I,m=[],g=[],x=[],p=[];for(let f=0;f<=n;f++){let v=[],_=f/n,S=0;f===0&&o===0?S=.5/e:f===n&&c===Math.PI&&(S=-.5/e);for(let P=0;P<=e;P++){let R=P/e;u.x=-t*Math.cos(i+R*r)*Math.sin(o+_*a),u.y=t*Math.cos(o+_*a),u.z=t*Math.sin(i+R*r)*Math.sin(o+_*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),p.push(R+S,1-_),v.push(l++)}h.push(v)}for(let f=0;f<n;f++)for(let v=0;v<e;v++){let _=h[f][v+1],S=h[f][v],P=h[f+1][v],R=h[f+1][v+1];(f!==0||o>0)&&m.push(_,S,R),(f!==n-1||c<Math.PI)&&m.push(S,P,R)}this.setIndex(m),this.setAttribute("position",new Qt(g,3)),this.setAttribute("normal",new Qt(x,3)),this.setAttribute("uv",new Qt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Pa=class s extends Se{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let o=[],a=[],c=[],l=[],h=new I,u=new I,d=new I;for(let m=0;m<=n;m++)for(let g=0;g<=i;g++){let x=g/i*r,p=m/n*Math.PI*2;u.x=(t+e*Math.cos(p))*Math.cos(x),u.y=(t+e*Math.cos(p))*Math.sin(x),u.z=e*Math.sin(p),a.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(g/i),l.push(m/n)}for(let m=1;m<=n;m++)for(let g=1;g<=i;g++){let x=(i+1)*m+g-1,p=(i+1)*(m-1)+g-1,f=(i+1)*(m-1)+g,v=(i+1)*m+g;o.push(x,p,v),o.push(p,f,v)}this.setIndex(o),this.setAttribute("position",new Qt(a,3)),this.setAttribute("normal",new Qt(c,3)),this.setAttribute("uv",new Qt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var En=class extends Xn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Nt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=gu,this.normalScale=new gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},La=class extends En{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new gt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ze(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Nt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Nt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Nt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};function jr(s,t,e){return!s||!e&&s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Rx(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}var Ts=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let o=0;o!==i;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ic=class extends Ts{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:sh,endingEnd:sh}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,o=t+1,a=i[r],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case rh:r=t,a=2*e-n;break;case ah:r=i.length-2,a=e+i[r]-i[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case rh:o=t,c=2*n-e;break;case ah:o=1,c=n+i[1]-i[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,m=this._weightNext,g=(n-e)/(i-e),x=g*g,p=x*g,f=-d*p+2*d*x-d*g,v=(1+d)*p+(-1.5-2*d)*x+(-.5+d)*g+1,_=(-1-m)*p+(1.5+m)*x+.5*g,S=m*p-m*x;for(let P=0;P!==a;++P)r[P]=f*o[h+P]+v*o[l+P]+_*o[c+P]+S*o[u+P];return r}},Dc=class extends Ts{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(i-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*u+o[c+d]*h;return r}},Uc=class extends Ts{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},bn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=jr(e,this.TimeBufferType),this.values=jr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:jr(t.times,Array),values:jr(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Uc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Dc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ic(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case ea:e=this.InterpolantFactoryMethodDiscrete;break;case na:e=this.InterpolantFactoryMethodLinear;break;case vo:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ea;case this.InterpolantFactoryMethodLinear:return na;case this.InterpolantFactoryMethodSmooth:return vo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(i!==void 0&&Rx(i))for(let a=0,c=i.length;a!==c;++a){let l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===vo,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(i)c=!0;else{let u=a*n,d=u-n,m=u+n;for(let g=0;g!==n;++g){let x=e[u+g];if(x!==e[d+g]||x!==e[m+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*n,d=o*n;for(let m=0;m!==n;++m)e[d+m]=e[u+m]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};bn.prototype.TimeBufferType=Float32Array;bn.prototype.ValueBufferType=Float32Array;bn.prototype.DefaultInterpolation=na;var Li=class extends bn{};Li.prototype.ValueTypeName="bool";Li.prototype.ValueBufferType=Array;Li.prototype.DefaultInterpolation=ea;Li.prototype.InterpolantFactoryMethodLinear=void 0;Li.prototype.InterpolantFactoryMethodSmooth=void 0;var zc=class extends bn{};zc.prototype.ValueTypeName="color";var Nc=class extends bn{};Nc.prototype.ValueTypeName="number";var Fc=class extends Ts{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(i-e),l=t*a;for(let h=l+a;l!==h;l+=4)an.slerpFlat(r,0,o,l-a,o,l,c);return r}},or=class extends bn{InterpolantFactoryMethodLinear(t){return new Fc(this.times,this.values,this.getValueSize(),t)}};or.prototype.ValueTypeName="quaternion";or.prototype.DefaultInterpolation=na;or.prototype.InterpolantFactoryMethodSmooth=void 0;var Ii=class extends bn{};Ii.prototype.ValueTypeName="string";Ii.prototype.ValueBufferType=Array;Ii.prototype.DefaultInterpolation=ea;Ii.prototype.InterpolantFactoryMethodLinear=void 0;Ii.prototype.InterpolantFactoryMethodSmooth=void 0;var Oc=class extends bn{};Oc.prototype.ValueTypeName="vector";var Bc=class{constructor(t,e,n){let i=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let m=l[u],g=l[u+1];if(m.global&&(m.lastIndex=0),m.test(h))return g}return null}}},Cx=new Bc,kc=class{constructor(t){this.manager=t!==void 0?t:Cx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};kc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ia=class extends Oe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Nt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}},Da=class extends Ia{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Oe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Nt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Zo=new Kt,iu=new I,su=new I,Hc=class{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new gt(512,512),this.map=null,this.mapPass=null,this.matrix=new Kt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ri,this._frameExtents=new gt(1,1),this._viewportCount=1,this._viewports=[new _e(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;iu.setFromMatrixPosition(t.matrixWorld),e.position.copy(iu),su.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(su),e.updateMatrixWorld(),Zo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Zo),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Zo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Vc=class extends Hc{constructor(){super(new Ms(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ua=class extends Ia{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Oe.DEFAULT_UP),this.updateMatrix(),this.target=new Oe,this.shadow=new Vc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var $c="\\[\\]\\.:\\/",Px=new RegExp("["+$c+"]","g"),Jc="[^"+$c+"]",Lx="[^"+$c.replace("\\.","")+"]",Ix=/((?:WC+[\/:])*)/.source.replace("WC",Jc),Dx=/(WCOD+)?/.source.replace("WCOD",Lx),Ux=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Jc),zx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Jc),Nx=new RegExp("^"+Ix+Dx+Ux+zx+"$"),Fx=["material","materials","bones","map"],Gc=class{constructor(t,e,n){let i=n||ue.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ue=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Px,"")}static parseTrackName(t){let e=Nx.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Fx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[i];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ue.Composite=Gc;ue.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ue.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ue.prototype.GetterByBindingType=[ue.prototype._getValue_direct,ue.prototype._getValue_array,ue.prototype._getValue_arrayElement,ue.prototype._getValue_toArray];ue.prototype.SetterByBindingTypeAndVersioning=[[ue.prototype._setValue_direct,ue.prototype._setValue_direct_setNeedsUpdate,ue.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ue.prototype._setValue_array,ue.prototype._setValue_array_setNeedsUpdate,ue.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ue.prototype._setValue_arrayElement,ue.prototype._setValue_arrayElement_setNeedsUpdate,ue.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ue.prototype._setValue_fromArray,ue.prototype._setValue_fromArray_setNeedsUpdate,ue.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var w_=new Float32Array(1);typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");function Lu(){let s={},t=new Map,e=(x,...p)=>(s[x]||[]).forEach(f=>{try{f(...p)}catch(v){console.error(v)}}),n={get(x){try{return sessionStorage.getItem(x)}catch(p){return null}},set(x,p){try{sessionStorage.setItem(x,p)}catch(f){}}},i=null,r=400,o=null,a=0,c=x=>{i&&i.readyState===1&&i.send(JSON.stringify(x))},l={room:null,players:t,on(x,p){return(s[x]=s[x]||[]).push(p),l},send(x,p){let f=t.get(x);if(p&&p.k==="state"&&f&&(f.state=p),f&&f.rel&&f.rel.readyState==="open"&&(p.k==="hud"||p.k==="fx"))try{f.rel.send(JSON.stringify(p));return}catch(v){}c({t:"m",pid:x,d:p})},broadcast(x){x&&x.k==="state"&&(o=x,t.forEach(p=>{p.state=null})),x.k==="hud"||x.k==="fx"?t.forEach((p,f)=>l.send(f,x)):c({t:"m",pid:null,d:x})},kick(x){c({t:"kick",pid:x})}};function h(x){let p=x.pc;if(x.pc=x.rel=null,p)try{p.close()}catch(f){}}function u(x,p){let f=t.get(x);if(!(!f||!p||typeof p!="object")){if(p.k==="rtc")return void d(x,f,p);if(p.k==="in"){if(!(p.n>f.n))return;f.n=p.n;let v=p.i|0;f.raw!==null&&v>f.raw&&(f.acc+=v-f.raw),f.raw=v;let _=p.x|0;f.rawX!==null&&_>f.rawX&&(f.accX+=_-f.rawX),f.rawX=_;let S=+p.s;p={k:"in",s:S===S?Math.max(-1,Math.min(1,S)):0,d:p.d?1:0,b:p.b?1:0,i:f.acc,x:f.accX,a:p.a===void 0||p.a?1:0,n:p.n}}e("msg",x,p)}}async function d(x,p,f){if(typeof RTCPeerConnection!="undefined")try{if(f.offer){h(p),p.ice=[];let v=p.pc=new RTCPeerConnection({iceServers:[{urls:"stun:stun.l.google.com:19302"}]});if(v.onicecandidate=S=>{S.candidate&&p.pc===v&&c({t:"m",pid:x,d:{k:"rtc",id:f.id,ice:S.candidate.toJSON()}})},v.ondatachannel=S=>{let P=S.channel;P.onmessage=R=>{if(p.pc===v){let E;try{E=JSON.parse(R.data)}catch(z){return}u(x,E)}},P.label==="rel"&&(p.rel=P,P.onclose=()=>{p.rel===P&&(p.rel=null)})},await v.setRemoteDescription({type:"offer",sdp:f.offer}),await v.setLocalDescription(await v.createAnswer()),p.pc!==v)return;c({t:"m",pid:x,d:{k:"rtc",id:f.id,answer:v.localDescription.sdp}});let _=p.ice;p.ice=null;for(let S of _)await v.addIceCandidate(S).catch(()=>{})}else f.ice&&p.pc&&(p.ice?p.ice.push(f.ice):await p.pc.addIceCandidate(f.ice).catch(()=>{}))}catch(v){h(p)}}function m(){i=new WebSocket((location.protocol==="https:"?"wss://":"ws://")+location.host+"/gigante/ws");let x=i;i.onopen=()=>{a=Date.now(),c({t:"host",code:n.get("gi_code")||void 0,secret:n.get("gi_secret")||void 0})},i.onmessage=p=>{if(x!==i)return;a=Date.now();let f;try{f=JSON.parse(p.data)}catch(v){return}if(f.t==="m")u(f.pid,f.d);else if(f.t==="room")r=400,n.set("gi_code",f.code),n.set("gi_secret",f.secret),l.room&&l.room.code!==f.code&&[...t.keys()].forEach(g),l.room={code:f.code,urls:f.urls,qr:f.qr,qrs:f.qrs},e("status",{online:!0}),e("room",l.room),setTimeout(()=>t.forEach((v,_)=>{v.on||g(_)}),3e4);else if(f.t==="pjoin"){let v=t.get(f.pid),_=!!v;v||t.set(f.pid,v={pc:null,rel:null,ice:null,n:-1,raw:null,acc:0,rawX:null,accX:0,state:null}),v.n=-1,v.raw=null,v.name=f.name,v.on=f.on!==!1,e("join",{pid:f.pid,name:f.name,re:_}),e("conn",{pid:f.pid,on:v.on});let S=v.state||_&&o;S&&c({t:"m",pid:f.pid,d:S})}else if(f.t==="pleave")g(f.pid);else if(f.t==="pconn"){let v=t.get(f.pid);v&&(v.on=f.on,f.on||h(v),e("conn",{pid:f.pid,on:f.on}))}},i.onclose=p=>{x===i&&(t.forEach(f=>{f.on=!1}),e("status",{online:!1}),p.code!==4e3&&(setTimeout(m,r),r=Math.min(5e3,r*1.7)))}}function g(x){let p=t.get(x);p&&(h(p),t.delete(x),e("leave",{pid:x}))}return setInterval(()=>{i&&i.readyState===1&&(Date.now()-a>15e3?i.close():c({t:"ping"}))},4e3),setTimeout(m,0),l}var Iu=s=>new Nt(s);var Uu=new js(new Uint8Array([0,0,0,255]),1,1);Uu.needsUpdate=!0;var Ox={tex:{value:Uu},m:{value:new Kt},on:{value:0}},R_=new Ne,C_=new vn,P_=new _e,L_=new _e,I_=new I,D_=new I,U_=new I(0,1,0),z_=new Ri,N_=new Kt;var Du=!1;function jc(){if(Du)return;Du=!0;let s="shadowmap_pars_fragment";Vt[s]=Vt[s].replace("#if defined( SHADOWMAP_TYPE_PCF )",`#if defined( SHADOWMAP_TYPE_PCF_SOFT )
    vec2 tx=vec2(1.)/shadowMapSize; float gi=6.2831*fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))), bl=0., nb=0.;
    for(int i=0;i<6;i++){ float fi=float(i)+.5, a=fi*2.39996+gi; float z=unpackRGBAToDepth(texture2D(shadowMap,shadowCoord.xy+vec2(cos(a),sin(a))*sqrt(fi/6.)*7.*tx)); if(z<shadowCoord.z-.0009){ bl+=z; nb+=1.; } }
    if(nb>.5){ float R=clamp((shadowCoord.z-bl/nb)*150.,1.1,8.), cz=shadowCoord.z-R*.00016; shadow=0.; for(int i=0;i<12;i++){ float fi=float(i)+.5, a=fi*2.39996+gi; shadow+=texture2DCompare(shadowMap,shadowCoord.xy+vec2(cos(a),sin(a))*sqrt(fi/12.)*R*tx,cz); } shadow/=12.; }
    #elif defined( SHADOWMAP_TYPE_PCF )`)}var Bx="uniform vec4 rc; varying vec2 v,g; void main(){ v=uv; g=rc.xy+uv*rc.zw; gl_Position=vec4(position.xy,0.,1.); }",Kc="uniform vec2 nf; float vz(float d){ return nf.x*nf.y/(nf.y-d*(nf.y-nf.x)); }",ka=class{constructor(t){this.r=t,this.nivel=2,this.scene=new Yn,this.cam=new Ms(-1,1,1,-1,0,1),this.quad=new ee(new Sn(2,2)),this.quad.frustumCulled=!1,this.scene.add(this.quad);let e={type:ai,depthBuffer:!1},n=(u=e)=>new Mn(4,4,u);this.main=n({type:ai,samples:4});let i=this.main.depthTexture=new Ss(4,4,Cn);i.minFilter=i.magFilter=Ce,this.a=n(),this.b=n(),this.ao=n({depthBuffer:!1}),this.ao2=n({depthBuffer:!1}),this.rz=n(),this.branco=new js(new Uint8Array([255,255,255,255]),1,1),this.branco.needsUpdate=!0;let r=this.rc={value:new _e(0,0,1,1)},o={value:new gt(.3,1700)},a={value:i},c=()=>({value:null}),l=()=>({value:new gt}),h=(u,d)=>{let m=new dn({vertexShader:Bx,fragmentShader:`varying vec2 v,g; uniform vec4 rc;
`+u,uniforms:{rc:r,...d},depthTest:!1,depthWrite:!1});return m.toneMapped=!1,m};this.bright=h("uniform sampler2D t; void main(){ vec3 c=min(texture2D(t,g).rgb,vec3(6.)); float l=max(c.r,max(c.g,c.b)); gl_FragColor=vec4(c*smoothstep(.95,1.7,l),1.); }",{t:c()}),this.blur=h("uniform sampler2D t; uniform vec2 d; void main(){ vec3 c=texture2D(t,g).rgb*.227; c+=(texture2D(t,g+d*1.385).rgb+texture2D(t,g-d*1.385).rgb)*.316; c+=(texture2D(t,g+d*3.231).rgb+texture2D(t,g-d*3.231).rgb)*.07; gl_FragColor=vec4(c,1.); }",{t:c(),d:l()}),this.oc=h(`uniform sampler2D dp; uniform vec2 tn,px; ${Kc}
      vec2 cen(vec2 u){ return ((floor((rc.xy+u*rc.zw)/px+.01)+.5)*px-rc.xy)/rc.zw; } /* centro do pixel: sem isso o arredondamento desenha listras */
      vec3 P(vec2 u){ u=cen(u); float z=vz(texture2D(dp,rc.xy+u*rc.zw).r); return vec3((u*2.-1.)*tn*z,-z); }
      void main(){ vec2 v0=cen(v); vec3 p=P(v0); if(-p.z>90.){ gl_FragColor=vec4(1.); return; } vec2 e=px/rc.zw; vec3 r=P(v0+vec2(e.x,0.))-p, l=p-P(v0-vec2(e.x,0.)), u=P(v0+vec2(0.,e.y))-p, b=p-P(v0-vec2(0.,e.y)); vec3 n=normalize(cross(abs(r.z)<abs(l.z)?r:l,abs(u.z)<abs(b.z)?u:b));
      float gi=6.2831*fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))), s=0.; vec2 R=min(.8/(-p.z*tn)*.5,vec2(.12)); for(int i=0;i<10;i++){ float f=(float(i)+.5)/10., a=f*19.+gi; vec3 q=P(clamp(v+vec2(cos(a),sin(a))*R*f,.001,.999))-p; float d2=dot(q,q); s+=max(dot(q,n)-.02+p.z*.0012-.16*sqrt(d2),0.)/(d2+.02)*step(d2,1.6); }
      gl_FragColor=vec4(vec3(mix(clamp(1.-s*.18,0.,1.),1.,smoothstep(45.,90.,-p.z))),1.); }`,{dp:a,tn:l(),px:l(),nf:o}),this.ocb=h(`uniform sampler2D t,dp; uniform vec2 px; ${Kc} void main(){ float z=vz(texture2D(dp,g).r), s=0., w=0.; for(int y=-1;y<=2;y++) for(int x=-1;x<=2;x++){ vec2 q=g+(vec2(float(x),float(y))-.5)*px; float k=exp(-abs(vz(texture2D(dp,q).r)-z)*(14./(1.+z*.35))); s+=texture2D(t,q).r*k; w+=k; } gl_FragColor=vec4(vec3(w>.001?s/w:texture2D(t,g).r),1.); }`,{t:c(),dp:a,px:l(),nf:o}),this.raio=h("uniform sampler2D dp; uniform vec2 sol; uniform float asp; void main(){ vec2 d=(sol-v); float L=length(d*vec2(asp,1.)); d*=min(1.,.75/max(L,.001))/20.; float j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))), s=0.; for(int i=0;i<20;i++){ vec2 q=v+d*(float(i)+j); if(q.x>0.&&q.x<1.&&q.y>0.&&q.y<1.) s+=step(.99999,texture2D(dp,rc.xy+q*rc.zw).r)*(1.-float(i)*.03); else s+=.35; } s/=14.; gl_FragColor=vec4(vec3(s*s*exp(-L*1.5)),1.); }",{dp:a,sol:l(),asp:{value:1}}),this.comp=h(`uniform sampler2D t,b,dp,ao,rz; uniform mat4 pv; uniform vec3 olho,ex,ey,ez,sd,sc,som,luz; uniform float mb,cr,vol,esp,con,sat,uT; ${Kc}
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
      gl_FragColor.rgb+=(fract(52.9829189*fract(dot(gl_FragCoord.xy+uT,vec2(.06711056,.00583715))))-.5)*.012; }`,{t:c(),b:c(),dp:a,ao:c(),rz:c(),nf:o,pv:{value:new Kt},olho:{value:new I},ex:{value:new I},ey:{value:new I},ez:{value:new I},sd:{value:new I(0,1,0)},sc:{value:Iu("#fff")},som:{value:new I(1,1,1)},luz:{value:new I(1,1,1)},mb:{value:0},cr:{value:0},vol:{value:0},esp:{value:0},con:{value:1},sat:{value:1.2},uT:{value:0}}),this.comp.toneMapped=!0}size(t,e){this.main.setSize(t,e),this.W=t,this.H=e,this.w=Math.max(2,t>>2),this.h=Math.max(2,e>>2);for(let n of[this.a,this.b,this.rz])n.setSize(this.w,this.h);this.w2=Math.max(2,t>>1),this.h2=Math.max(2,e>>1),this.ao.setSize(this.w2,this.h2),this.ao2.setSize(this.w2,this.h2)}_pass(t,e,n){let i=this.r;if(this.quad.material=t,i.setScissorTest(!1),n){let r=e?e.width:this.W,o=e?e.height:this.H,a=Math.round(n[0]*r),c=Math.round(n[1]*o),l=Math.round((n[0]+n[2])*r),h=Math.round((n[1]+n[3])*o);e&&e.viewport.set(a,c,l-a,h-c),i.setRenderTarget(e),e||i.setViewport(a,c,l-a,h-c),this.rc.value.set(...n)}else e&&e.viewport.set(0,0,e.width,e.height),i.setRenderTarget(e),e||i.setViewport(0,0,this.W,this.H),this.rc.value.set(0,0,1,1);i.render(this.scene,this.cam)}_borra(t,e){let n=this.blur.uniforms;for(let i of e)n.t.value=t.texture,n.d.value.set(i/this.w,0),this._pass(this.blur,this.b),n.t.value=this.b.texture,n.d.value.set(0,i/this.h),this._pass(this.blur,t)}finish(t,e,n=1/60,i=0){let r=this.nivel>1,o=e.cor||{},a=e.sol||{cor:Iu("#fff"),vol:0,esp:0},c=e.sunDir.clone().normalize(),l=this.main.texture,h=this.comp.uniforms;this.bright.uniforms.t.value=l,this._pass(this.bright,this.a),this._borra(this.a,[1,2.2]);let u=t.map(g=>{let[x,p,f,v]=g.px;return{k:g,R:[x/this.W,p/this.H,f/this.W,v/this.H],tx:Math.tan(g.cam.fov*Math.PI/360)*g.cam.aspect,ty:Math.tan(g.cam.fov*Math.PI/360)}});if(r){let g=this.oc.uniforms;for(let x of u)g.tn.value.set(x.tx,x.ty),g.px.value.set(1/this.W,1/this.H),this._pass(this.oc,this.ao,x.R);this.ocb.uniforms.t.value=this.ao.texture,this.ocb.uniforms.px.value.set(1/this.w2,1/this.h2),this._pass(this.ocb,this.ao2)}let d=!1,m=this._p||(this._p=new I);if(a.vol>0)for(let g of u)m.copy(c).multiplyScalar(500).add(g.k.cam.position),g.fr=Math.max(0,g.k.cam.getWorldDirection(new I).dot(c)),g.fr>.12&&(m.project(g.k.cam),this.raio.uniforms.sol.value.set(m.x*.5+.5,m.y*.5+.5),this.raio.uniforms.asp.value=g.k.cam.aspect,this._pass(this.raio,this.rz,g.R),d=!0);d&&this._borra(this.rz,[.8]),h.t.value=l,h.b.value=this.a.texture,h.ao.value=r?this.ao2.texture:this.branco,h.rz.value=this.rz.texture,h.sd.value.copy(c),h.sc.value.copy(a.cor),h.esp.value=a.esp,h.con.value=o.con||1,h.sat.value=o.sat||1.2,h.som.value.set(...o.som||[1,1,1]),h.luz.value.set(...o.luz||[1,1,1]),h.uT.value=i*60%64|0;for(let g of u){let x=g.k.cam,p=x.matrixWorld.elements,f=new Kt().multiplyMatrices(x.projectionMatrix,x.matrixWorldInverse);h.olho.value.set(p[12],p[13],p[14]),h.ex.value.set(p[0],p[1],p[2]).multiplyScalar(g.tx),h.ey.value.set(p[4],p[5],p[6]).multiplyScalar(g.ty),h.ez.value.set(-p[8],-p[9],-p[10]);let v=g.k.pv,_=!v||g.k.pp.distanceTo(x.position)>4||g.k.pd.dot(h.ez.value)<.97;h.mb.value=r&&!_&&!g.k.show?Math.min(1,.3/60/Math.max(n,.004)):0,v&&h.pv.value.copy(v),g.k.pv=f,(g.k.pp||(g.k.pp=new I)).copy(x.position),(g.k.pd||(g.k.pd=new I)).copy(h.ez.value),h.cr.value=7e-4+(g.k.ln||0)*.006,h.vol.value=d&&g.fr>.12?a.vol*Math.min(1,(g.fr-.12)*3):0,this._pass(this.comp,null,u.length>1?g.R:void 0)}}};var Qc={value:1},Di={};var zu=s=>!!(Di[s]||Di[s+"-leve"]);async function tl(s){if(Di[s])return;let t=await(await fetch("/ladeira/modelos/"+s+".bin")).arrayBuffer(),e=new DataView(t).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,e))),i={},r=4+e;for(let[o,a,c]of n){let l=new Int16Array(t.slice(r,r+=a*8)),h=new Int8Array(t.slice(r,r+=a*4)),u=new Uint8Array(t.slice(r,r+=a*4)),d=new Uint8Array(t.slice(r,r+=a*4)),m=new Uint32Array(t.slice(r,r+=c*12)),g=new Float32Array(a*3);for(let p=0;p<a;p++)for(let f=0;f<3;f++)g[p*3+f]=l[p*4+f]/8e3;let x=p=>{let f=new Se;return f.setAttribute("position",new fe(g,3)),f.setAttribute("normal",new fe(h,4,!0)),f.setAttribute("cor",new fe(u,4,!0)),f.setAttribute("fin",new fe(d,4,!0)),f.setIndex(new fe(p,1)),f.computeBoundingSphere(),f.userData.keep=!0,f};if(o==="rf"||o==="rt")for(let p of[1,-1]){let f=[];for(let v=0;v<m.length;v+=3)g[m[v]*3]*p>0&&f.push(m[v],m[v+1],m[v+2]);i[o+(p>0?"L":"R")]=x(new Uint32Array(f))}else i[o]=x(m)}Di[s]=i}function el(s){let t=new La({roughness:.5,metalness:0,clearcoat:1,clearcoatRoughness:.1,envMapIntensity:1,side:Pn}),e=t.userData.u={uT:{value:0},uV:{value:0},uInv:{value:0},uDark:{value:0},uFlash:{value:0},uCor:{value:new Nt(0,0,0)},uTom:{value:0},uAlfa:Qc};return t.onBeforeCompile=n=>{Object.assign(n.uniforms,e),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 cor,fin; varying vec4 vC,vF; varying vec3 vO; uniform float uT,uV;`).replace("#include <begin_vertex>",`#include <begin_vertex>
      vC=cor; vF=fin; vO=position;`+(s?"float k=max(0.,-position.z); transformed.y+=(sin(uT*11.-k*9.+position.x*3.)*.075+sin(uT*17.-k*14.)*.025)*k*(.35+uV) - (1.-uV)*k*.1; transformed.x+=sin(uT*7.-k*6.)*.07*k;":"")),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vC,vF; varying vec3 vO; uniform float uT,uInv,uDark,uFlash,uTom,uAlfa; uniform vec3 uCor;`).replace("#include <color_fragment>","vec3 cB=pow(vC.rgb,vec3(2.2)); float vd=smoothstep(.02,.1,cB.g-max(cB.r,cB.b))*uTom; diffuseColor.rgb=mix(cB,uCor*min(1.6,cB.g*4.2),vd); float ao=vC.a;").replace("#include <roughnessmap_fragment>","float roughnessFactor=vF.x;").replace("#include <metalnessmap_fragment>","float metalnessFactor=vF.y;").replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
material.clearcoat*=(1.-step(.35,vF.x))*(1.-vF.y);`).replace("#include <aomap_fragment>",`reflectedLight.indirectDiffuse*=ao; reflectedLight.indirectSpecular*=ao*ao; clearcoatSpecularIndirect*=ao; reflectedLight.directDiffuse*=mix(.55,1.,ao);
        if(vF.x>.985) totalEmissiveRadiance+=diffuseColor.rgb*.9;
        float fr=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.); reflectedLight.indirectDiffuse+=vF.w*ao*diffuseColor.rgb*vec3(.34,.12,.07)*(.35+fr)+vF.z*fr*.22*diffuseColor.rgb*ao;`).replace("#include <opaque_fragment>",`if(uInv>.01){ vec3 rb=.5+.5*cos(uT*7.+vViewPosition.y*3.+vec3(0.,2.1,4.2)); outgoingLight=mix(outgoingLight,outgoingLight*.55+rb*(.35+fr),uInv); } outgoingLight*=1.-uDark*.72; outgoingLight+=uFlash;
        #include <opaque_fragment>
        gl_FragColor.a=uAlfa; /* 0 com acabamento: kart fica fora do desfoque. Sem acabamento tem de ser 1, sen\xE3o o kart sai transparente na tela */`)},t.customProgramCacheKey=()=>"hd"+(s?1:0),t}var Ha=class{constructor(t,e){this.k=t,this.c=e,this.x=this.v=0}passo(t,e){return this.v+=((t-this.x)*this.k-this.v*this.c)*e,this.x+=this.v*e,this.x}};var Va=new Se;Va.userData.keep=!0;Va.setAttribute("position",new fe(new Float32Array(9),3));var As=[{id:"turbo",name:"Turbo",desc:"O piloto destemido",color:"#e61b2b",stats:{vel:4,ace:4,cur:3,peso:2}},{id:"volt",name:"Volt",desc:"\xC1gil, ativa e sempre competitiva",color:"#ffb423",stats:{vel:3,ace:5,cur:3,peso:2}},{id:"byte",name:"Byte",desc:"O rob\xF4 curioso e improvisador",color:"#2985ea",stats:{vel:3,ace:3,cur:5,peso:2}},{id:"vigor",name:"Vigor",desc:"For\xE7a e determina\xE7\xE3o na pista",color:"#e8203c",stats:{vel:5,ace:2,cur:2,peso:4}},{id:"aurora",name:"Aurora",desc:"Classe, estrat\xE9gia e lideran\xE7a",color:"#a144e5",stats:{vel:3,ace:4,cur:4,peso:2}},{id:"crox",name:"Crox",desc:"Irreverente, forte e imprevis\xEDvel",color:"#4ec65c",stats:{vel:5,ace:1,cur:2,peso:5}},{id:"pipo",name:"Pipo",desc:"Pequeno, r\xE1pido e cheio de energia",color:"#fe4da8",stats:{vel:2,ace:5,cur:5,peso:1}},{id:"orbit",name:"Orbit",desc:"Explorador direto do espa\xE7o",color:"#7a57f7",stats:{vel:4,ace:2,cur:4,peso:3}},{id:"blob",name:"Blob",desc:"Puro carisma e muita bagun\xE7a",color:"#17c4d1",stats:{vel:4,ace:1,cur:3,peso:5}},{id:"solei",name:"Solei",desc:"A energia do ver\xE3o nas pistas",color:"#fd8e1f",stats:{vel:3,ace:4,cur:4,peso:2}},{id:"calavo",name:"Calavo",desc:"Estilo, ritmo e manobras arriscadas",color:"#9a48dc",stats:{vel:4,ace:3,cur:4,peso:1}},{id:"bruzz",name:"Bruzz",desc:"O rei das ondas",color:"#00a2e3",stats:{vel:5,ace:2,cur:2,peso:4}},{id:"nix",name:"Nix",desc:"G\xEAnio da engenharia e da velocidade",color:"#d62a70",stats:{vel:4,ace:4,cur:3,peso:2}},{id:"gear",name:"Gear",desc:"Robusto, confi\xE1vel e potente",color:"#f1aa1a",stats:{vel:4,ace:1,cur:3,peso:5}},{id:"drako",name:"Drako",desc:"Elegante, frio e calculista",color:"#763de4",stats:{vel:4,ace:3,cur:4,peso:2}},{id:"zee",name:"Zee",desc:"De outro mundo, pronto para correr",color:"#08b6cb",stats:{vel:2,ace:4,cur:5,peso:2}},{id:"doc",name:"Doc",desc:"Louco por experimentos e pot\xEAncia",color:"#8a44dc",stats:{vel:3,ace:5,cur:3,peso:2}},{id:"rust",name:"Rust",desc:"Esperto, mestre das ultrapassagens",color:"#fd7a1a",stats:{vel:4,ace:3,cur:5,peso:1}},{id:"mia",name:"Mia",desc:"Criativa, carism\xE1tica e muito r\xE1pida",color:"#fe4dc0",stats:{vel:3,ace:4,cur:5,peso:1}},{id:"bravo",name:"Bravo",desc:"For\xE7a, alegria e esp\xEDrito de campe\xE3o",color:"#10b2be",stats:{vel:5,ace:2,cur:1,peso:5}}],G_=As.map(s=>s.id),Ga=(s,t)=>"/ladeira/pilotos/"+s+(t?"-r":"")+".webp";var Ui=.008333333333333333,nl=17,Wa=15,kx=3,Zn=2.6,lr=1.95,li={x0:-5.2,x1:3.2,z:1.6},hr={x0:3.35,x1:5.2,z:1.4},St=0,Zt=1,ke=2,ve=3,on=4,zi=5,Ni=6,Rs=[.22,.24,.27,.1,.1,.1,.1],qa=[2,2,1.2,.35,.35,.5,.5],Hx=[[St,Zt,.38,1],[Zt,ke,.4,1],[St,ke,.78,.25],[Zt,ve,.62,1,1],[Zt,on,.62,1,1],[St,zi,.62,1,1],[St,Ni,.62,1,1]],Te=(s,t,e)=>s<t?t:s>e?e:s,Xe=Math.hypot,Xa=class{constructor(t,e=()=>{},n=Math.random){this.on=e,this.rnd=n,this.t=0,this.resto=0,this.rodada=0,this.fase="abre",this.ate=0,this.placa=null,this.campeao=null,this.cam=[0,1].map(i=>({i,x:0,z:i?2.15:-2.15,vx:0,vz:0,f:i*2.4})),this.b=t.map((i,r)=>({i:r,bot:!!i.bot,pts:0,c:{x:0,z:0,agarra:0},soco:0,pulo:0,vivo:!1,p:[...Array(7)].map(()=>({x:0,y:0,z:0,vx:0,vy:0,vz:0,ox:0,oy:0,oz:0,chao:0}))})),this.comeca()}comeca(){this.rodada++,this.fase="abre",this.ate=this.t+2.6,this.ini=this.ate,this.placa=null,this.proxPlaca=this.ate+11;let t=this.b.length,e=this.rnd()*t|0;this.cam.forEach((n,i)=>{n.x=0,n.z=i?2.15:-2.15,n.vx=n.vz=0}),this.b.forEach((n,i)=>{let r=(i+e)%t,o=r%2,a=r>>1,c=Math.ceil((t-o)/2),l=c<2?-.8:-3.6+a*5.6/(c-1),h=this.cam[o];this._poe(n,l,Zn,h.z),n.rumo=o?Math.PI:0}),this.on("rodada",{n:this.rodada})}_poe(t,e,n,i){let r=[[0,.66],[0,1.04],[0,1.44],[.3,.75],[-.3,.75],[.13,.1],[-.13,.1]];t.p.forEach((o,a)=>{o.x=e+r[a][0],o.y=n+r[a][1],o.z=i,o.vx=o.vy=o.vz=0,o.chao=0}),Object.assign(t,{vivo:!0,fora:0,dano:0,apaga:0,tonto:0,kos:0,firme:1,rumo:0,passo:0,apoio:null,semChao:0,golpe:null,mao:0,pega:[null,null],canso:0,solta:0,cd:0,lev:0,ultimo:null,soco:0,pulo:0,tb:0,plano:null})}passo(t){this.resto+=t;let e=0;for(;this.resto>=Ui&&e++<14;)this.resto-=Ui,this._um(Ui);e>=14&&(this.resto=0)}vivos(){return this.b.filter(t=>t.vivo)}_um(t){this.t+=t;let e=this.fase==="luta";if(this.fase==="abre"&&this.t>=this.ate&&(this.fase="luta",this.on("luta",{})),this.fase==="ponto"&&this.t>=this.ate)if(this.campeao!==null)this.fase="fim",this.on("fim",{quem:this.campeao});else return this.comeca();let n=this.t-this.ini,i=this.fase==="abre"?0:Te(n/6,0,1),r=Te((n-35)/30,0,1);for(let o of this.cam){let a=o.i?1:-1,c=i*1.5*Math.sin(n*.37+o.i*2.2)-i*1.5*Math.sin(o.i*2.2)*Math.exp(-n*.3),l=a*(2.15+i*(.32*Math.sin(n*.53)+.12*Math.sin(n*1.9+o.i)+r*.35)),h=Te((c-o.x)*4,-2,2),u=Te((l-o.z)*4,-2,2);o.vx=h,o.vz=u,o.x+=h*t,o.z+=u*t}this._placas(t);for(let o of this.b)o.bot&&o.vivo&&this._pensa(o,t),this._forcas(o,t);for(let o of this.b)for(let a of o.p)a.ox=a.x,a.oy=a.y,a.oz=a.z,a.x+=a.vx*t,a.y+=a.vy*t,a.z+=a.vz*t,a.chao=0;for(let o=0;o<5;o++){for(let a of this.b)this._ossos(a),this._pegas(a);o%2===0&&this._corpos();for(let a of this.b)this._caixas(a)}for(let o of this.b)for(let a of o.p){let c=(a.x-a.ox)/t,l=(a.y-a.oy)/t,h=(a.z-a.oz)/t,u=Xe(c,l,h);if(u>24){let d=24/u;c*=d,l*=d,h*=d}if(a.chao){let d=a.chao===3?{vx:-nl,vz:0}:this.cam[a.chao-1],m=Math.exp(-(a.chao===3||o.apaga>0||!o.vivo?5:3)*t);c=d.vx+(c-d.vx)*m,h=d.vz+(h-d.vz)*m}a.vx=c,a.vy=l,a.vz=h}for(let o of this.b)o.vivo&&o.p[St].y<.75?this._cai(o):o.vivo||(o.fora+=t);if(e){let o=this.vivos();if(o.length<=1&&this.b.length>1&&(this.acaba===void 0&&(this.acaba=this.t+.7),this.t>=this.acaba||!o.length)){this.acaba=void 0;let a=o[0];this.fase="ponto",this.ate=this.t+3.2,a&&(a.pts++,a.pts>=kx&&(this.campeao=a.i)),this.on("ponto",{quem:a?a.i:null,fim:this.campeao!==null})}}}_cai(t){t.vivo=!1,t.fora=0,t.pega=[null,null];let e=t.ultimo&&this.t-t.ultimo.t<6?t.ultimo.i:null;this.fase==="luta"&&this.on("caiu",{quem:t.i,por:e})}_chao(t,e,n,i=.1){let r=null;for(let o of this.cam)for(let[a,c]of[[li,Zn],[hr,lr]])t>o.x+a.x0-i&&t<o.x+a.x1+i&&Math.abs(e-o.z)<a.z+i&&c<=n+.05&&(!r||c>r.h)&&(r={h:c,c:o,B:a});return r}_forcas(t,e){let n=t.p,i=n[St],r=n[Zt],o=n[ke];t.apaga=Math.max(0,t.apaga-e),t.tonto=Math.max(0,t.tonto-e),t.dano=Math.max(0,t.dano-4*e),t.semChao=Math.max(0,t.semChao-e),t.cd=Math.max(0,t.cd-e),t.canso=Math.max(0,t.canso-e),t.preso>0&&(t.preso-=e);let a=!t.vivo||t.apaga>0?0:t.tonto>0?.3:1;t.firme+=(a-t.firme)*(1-Math.exp(-(a>t.firme?3.2:26)*e));let c=t.firme,l=t.erguido?.3:1;t.erguido=!1;for(let k of n)k.vy-=Wa*l*e;if(c<.02){this._larga(t,!1),t.golpe=null,t.soco=t.pulo=0,t.apoio=null;return}let h=this.fase==="luta"||this.fase==="ponto",u=t.c,d=h?u.x:0,m=h?u.z:0,g=Xe(d,m);g>1&&(d/=g,m/=g);let x=this._chao(i.x,i.z,i.y-.1),p=x?i.y-x.h:9,f=x&&p<.86&&t.semChao<=0?x:null;t.apoio=f;let v=f?f.c:t.base||this.cam[0];f&&(t.base=f.c,t.tar=this.t);let _=t.pega.some(k=>k&&k.b),S=t.pega.some(k=>k&&k.c),P=(_?2.9:4.1)*(t.tonto>0?.4:1),R=v.vx+d*P,E=v.vz+m*P,z=(f?13:3.2)*c;if(g>.15){let k=Math.atan2(d,m),it=Math.atan2(Math.sin(k-t.rumo),Math.cos(k-t.rumo));t.rumo+=it*(1-Math.exp(-(_?6:12)*c*e))}let y=Math.sin(t.rumo),b=Math.cos(t.rumo),O=b,q=-y;if(S&&!f)for(let k of[i,r,o])k.vx+=(d*5-(k.vx-v.vx)*1.5)*e,k.vz+=(m*5-(k.vz-v.vz)*1.5)*e,k.vy+=Wa*.35*e;else for(let[k,it]of[[i,1],[r,1],[o,.7],[n[zi],.4],[n[Ni],.4]]){let et=1-Math.exp(-z*it*e);(f||g>.1)&&(k.vx+=(R-k.vx)*et,k.vz+=(E-k.vz)*et)}let ot=f?1:0,L=t.passo;ot&&(i.vy+=(Wa*l+(.64-p)*300*c-i.vy*20*c)*e);let V=Xe(i.vx-v.vx,i.vz-v.vz),X=Te(V*.03,0,.14),G=Math.sin(this.t*3.1+t.i)*.025,W=(k,it,et,rt,vt,xt,At=1)=>{let A=c*c;k.vx+=((it-k.x)*vt-(k.vx-i.vx)*xt)*A*e,k.vy+=((et-k.y)*vt-(k.vy-i.vy)*xt+Wa*l*At)*A*e,k.vz+=((rt-k.z)*vt-(k.vz-i.vz)*xt)*A*e};W(r,i.x+d*X+O*G,i.y+.38,i.z+m*X+q*G,ot?230:90,13,ot),W(o,r.x+d*X*.4,r.y+.4,r.z+m*X*.4,ot?105:50,6.5,ot),t.passo+=(V*3.6+.01)*e*(ot?1:0);let Z=Te(V/1.5,0,1);if([[zi,1,0],[Ni,-1,Math.PI]].forEach(([k,it,et])=>{let rt=L+et,vt=Math.sin(rt)*.24*Z,xt=Math.max(0,Math.cos(rt))*.17*Z,At=f?f.h+.1+xt:i.y-.5;W(n[k],i.x+O*it*.14+(g>.1?d:y)*vt,At,i.z+q*it*.14+(g>.1?m:b)*vt,420,26)}),t.pulo>0){if(t.pulo-=e,(f||this.t-(t.tar||-9)<.1&&t.semChao<=0)&&h){for(let k of n)k.vy=Math.max(k.vy,0)*.2+(_?4.3:5.7);t.semChao=.24,t.pulo=0,t.tar=-9,this.on("pulo",{quem:t.i})}else if(S&&t.canso<=0){let k=t.pega.find(vt=>vt&&vt.c),it=k.c.x+Te(i.x-k.c.x,-4,2.4)-i.x,et=k.c.z-i.z,rt=Xe(it,et)||1;this._larga(t,!1);for(let vt of n)vt.vy=6.6,vt.vx=k.c.vx+it/rt*1.7,vt.vz=k.c.vz+et/rt*1.7;t.semChao=.15,t.pulo=0,t.cd=.5,this.on("sobe",{quem:t.i})}}t.soco>0&&(t.soco-=e,!t.golpe&&t.cd<=0&&!_&&!S&&h&&t.tonto<=0&&(t.mao^=1,t.golpe={t:0,m:t.mao,foi:!1},t.soco=0,this._mira(t),this.on("gesto",{quem:t.i})));let j=t.golpe;j&&(j.t+=e,j.t>.3&&(t.golpe=null,t.cd=.08));let st=h&&u.agarra&&t.tonto<=0&&t.cd<=0;!st&&(_||S)&&this._larga(t,!0),(st&&!t.pega[0]&&!t.pega[1]||st&&(!t.pega[0]||!t.pega[1]))&&this._agarra(t);let N=st&&!f&&!_&&!S&&t.canso<=0&&t.semChao<=0&&i.vy<1.5?this._borda(t):null;if(N){let k=N.x-r.x,it=N.z-r.z,et=Xe(k,it)||1;for(let rt of n)rt.vx+=(k/et*20-(rt.vx-v.vx)*5)*e,rt.vz+=(it/et*20-(rt.vz-v.vz)*5)*e;et>.15&&(t.rumo=Math.atan2(k,it))}let D=t.pega.find(k=>k&&k.b),F=D&&(D.b.apaga>0||D.b.firme<.35);t.lev+=((F?1:0)-t.lev)*(1-Math.exp(-5*e)),F&&(D.b.erguido=!0);for(let[k,it]of[[ve,1],[on,-1]]){let et=n[k],rt=t.pega[k-ve];if(rt&&rt.c)continue;let vt,xt,At,A=120,at=9;if(j&&j.m===k-ve){let K=j.t<.07?-.22:j.t<.19?.95:.3;vt=r.x+y*K+O*it*.12,xt=r.y+(j.t<.07?.02:.12),At=r.z+b*K+q*it*.12,A=j.t<.19?2300:300,at=j.t<.19?38:18}else if(N)vt=N.x+O*it*.16,xt=N.y,At=N.z+q*it*.16,A=900,at=30;else if(st||rt){let K=t.lev;vt=r.x+y*(.56-.4*K)+O*it*.17,xt=r.y+.02+.72*K,At=r.z+b*(.56-.4*K)+q*it*.17,A=520,at=24}else{let K=Math.sin(L+(it>0?Math.PI:0))*.2*Z,ht=ot?0:.3;vt=r.x+O*it*(.34+ht*.5)+y*(.12+K),xt=r.y-.26+ht*1.2,At=r.z+q*it*(.34+ht*.5)+b*(.12+K)}W(et,vt,xt,At,A,at)}j&&!j.foi&&j.t>.07&&j.t<.2&&this._acerta(t,j,y,b)}_mira(t){let e=1.75,n=null,i=t.p[Zt];for(let r of this.b)if(r!==t&&r.vivo){let o=r.p[Zt].x-i.x,a=r.p[Zt].z-i.z,c=Xe(o,a),l=Math.atan2(o,a),h=Math.abs(Math.atan2(Math.sin(l-t.rumo),Math.cos(l-t.rumo)));c<e&&h<1.15&&Math.abs(r.p[Zt].y-i.y)<.9&&(e=c,n=l)}n!==null&&(t.rumo=n)}_acerta(t,e,n,i){let r=t.p[ve+e.m];for(let o of this.b)if(!(o===t||!o.vivo))for(let a of[ke,Zt,St]){let c=o.p[a];if(Xe(c.x-r.x,c.y-r.y,c.z-r.z)>Rs[a]+.2)continue;e.foi=!0;let l=a===ke,h=l?1.15:1;for(let d=0;d<7;d++){let m=d===a?1.5:d<3?1:.5;o.p[d].vx+=n*4.1*h*m,o.p[d].vz+=i*4.1*h*m,o.p[d].vy+=1.3*m}o.tonto=Math.max(o.tonto,.34),o.dano+=(l?27:20)*(.85+this.rnd()*.3),o.ultimo={i:t.i,t:this.t},this._larga(o,!1);let u=o.apaga<=0&&o.dano>=100;u&&this._apaga(o,2.3+Math.min(1.5,o.kos*.4)),this.on("soco",{de:t.i,quem:o.i,ko:u,cab:l,x:r.x,y:r.y,z:r.z});return}}_apaga(t,e){t.apaga=Math.max(t.apaga,e),t.kos++,t.dano=45,this._larga(t,!1)}_borda(t){let e=t.p[Zt],n=1.55,i=null;for(let r of this.cam)for(let[o,a]of[[li,Zn],[hr,lr]]){if(e.y>a+.75||e.y<a-1.1)continue;let c=Te(e.x,r.x+o.x0,r.x+o.x1),l=Te(e.z,r.z-o.z,r.z+o.z),h=Xe(c-e.x,a-e.y,l-e.z);h<n&&(n=h,i={x:c,y:a-.08,z:l})}return i}_agarra(t){for(let e of[0,1]){if(t.pega[e])continue;let n=t.p[ve+e],i=t.pega[1-e],r=.24,o=null;for(let a of this.b)if(a!==t&&a.vivo&&!(a.preso>0)&&!(i&&(i.c||i.b!==a)))for(let c=0;c<7;c++){let l=a.p[c],h=Xe(l.x-n.x,l.y-n.y,l.z-n.z)-Rs[c];h<r&&(r=h,o={b:a,k:c,d:Rs[c]+.08,t:this.t})}if(!o&&!(i&&i.b)&&!t.apoio&&t.canso<=0)for(let a of this.cam)for(let[c,l]of[[li,Zn],[hr,lr]]){let h=Te(n.x,a.x+c.x0,a.x+c.x1),u=Te(n.z,a.z-c.z,a.z+c.z),d=Te(n.y,l-.75,l);Xe(h-n.x,d-n.y,u-n.z)<.34&&t.p[Zt].y<l+.6&&(o={c:a,x:h-a.x,y:Math.max(d,l-.12),z:u-a.z,t:this.t})}o&&(t.pega[e]=o,o.b?i||(o.b.solta=0,this.on("agarrou",{quem:t.i,em:o.b.i})):i||this.on("pendurou",{quem:t.i}))}}_larga(t,e){let n=t.pega.find(h=>h&&h.b),i=t.pega.find(h=>h&&h.c);if(!n&&!i)return;if(t.pega=[null,null],i){t.cd=Math.max(t.cd,.15);return}t.cd=Math.max(t.cd,.3);let r=n.b;if(r.preso=.5,!e)return;let o=Math.sin(t.rumo),a=Math.cos(t.rumo),c=2.4+4.4*t.lev,l=.8+2.6*t.lev;for(let h of r.p)h.vx+=o*c,h.vz+=a*c,h.vy+=l;r.ultimo={i:t.i,t:this.t},r.tonto=Math.max(r.tonto,.3),t.lev>.5&&this.on("jogou",{quem:t.i,em:r.i}),t.lev=0}_pegas(t){for(let e of[0,1]){let n=t.pega[e];if(!n)continue;let i=t.p[ve+e];if(n.c){if(this.t-n.t>4.5){this._larga(t,!1),t.canso=1.2;return}i.x=n.c.x+n.x,i.y=n.y,i.z=n.c.z+n.z;continue}let r=n.b,o=r.p[n.k];if(!r.vivo||this.t-n.t>(r.apaga>0?5:2.6)){this._larga(t,!1);return}r.ultimo={i:t.i,t:this.t};let a=o.x-i.x,c=o.y-i.y,l=o.z-i.z,h=Xe(a,c,l)||1e-5;if(h>1.5){this._larga(t,!1);return}if(h<=n.d)continue;let u=1/(qa[ve]+1.6),d=1/(qa[n.k]*(r.erguido?.4:1)),m=(h-n.d)/h/(u+d);i.x+=a*m*u,i.y+=c*m*u,i.z+=l*m*u,o.x-=a*m*d,o.y-=c*m*d,o.z-=l*m*d}}_ossos(t){for(let[e,n,i,r,o]of Hx){let a=t.p[e],c=t.p[n],l=c.x-a.x,h=c.y-a.y,u=c.z-a.z,d=Xe(l,h,u)||1e-5;if(o&&d<i)continue;let m=1/qa[e],g=1/qa[n],x=(d-i)/d*r/(m+g);a.x+=l*x*m,a.y+=h*x*m,a.z+=u*x*m,c.x-=l*x*g,c.y-=h*x*g,c.z-=u*x*g}}_corpos(){let t=this.b;for(let e=0;e<t.length;e++)for(let n=e+1;n<t.length;n++){let i=t[e],r=t[n];if(Math.abs(i.p[Zt].x-r.p[Zt].x)>2||Math.abs(i.p[Zt].z-r.p[Zt].z)>2)continue;let o=i.pega.some(a=>a&&a.b===r)||r.pega.some(a=>a&&a.b===i);for(let a=0;a<3;a++)for(let c=0;c<3;c++){let l=i.p[a],h=r.p[c],u=(Rs[a]+Rs[c])*(o?.8:1),d=h.x-l.x,m=h.y-l.y,g=h.z-l.z,x=Xe(d,m,g)||1e-5;if(x>=u)continue;let p=(u-x)/x*.4;l.x-=d*p,l.y-=m*p,l.z-=g*p,h.x+=d*p,h.y+=m*p,h.z+=g*p}}}_caixas(t){t.p.forEach((e,n)=>{let i=Rs[n];e.y<i&&(e.y=i,e.chao=3);for(let r of this.cam)for(let[o,a]of[[li,Zn],[hr,lr]]){let c=r.x+o.x0,l=r.x+o.x1,h=r.z-o.z,u=r.z+o.z;if(e.y>a+i||e.x<c-i||e.x>l+i||e.z<h-i||e.z>u+i)continue;let d=Te(e.x,c,l),m=Math.min(e.y,a),g=Te(e.z,h,u),x=e.x-d,p=e.y-m,f=e.z-g,v=Xe(x,p,f);if(v>1e-6){if(v<i){let _=(i-v)/v;e.x+=x*_,e.y+=p*_,e.z+=f*_,p/v>.6&&(e.chao=r.i+1)}}else{let _=[[a-e.y,1],[e.x-c,2],[l-e.x,3],[e.z-h,4],[u-e.z,5]].sort((S,P)=>S[0]-P[0])[0];_[1]===1?(e.y=a+i,e.chao=r.i+1):_[1]===2?e.x=c-i:_[1]===3?e.x=l+i:_[1]===4?e.z=h-i:e.z=u+i}}})}_placas(t){let e=this.placa;if(!e){if(this.fase==="luta"&&this.t>this.proxPlaca){let r=[0,0];for(let a of this.vivos())r[a.p[St].z>0?1:0]++;let o=r[0]===r[1]?this.rnd()*2|0:this.rnd()<.7?r[1]>r[0]?1:0:r[1]>r[0]?0:1;this.placa={l:o,x:nl*4.2,foi:{}},this.on("placa",{l:o,em:4.2})}return}let n=e.x;e.x-=nl*t;let i=this.cam[e.l].z;for(let r of this.b)if(r.vivo&&!e.foi[r.i])for(let o of[ke,Zt,St]){let a=r.p[o];if(a.x<=n+.2&&a.x>=e.x-.2&&Math.abs(a.z-i)<1.95&&a.y>Zn+.72&&a.y<Zn+2){e.foi[r.i]=1,this._larga(r,!1);for(let c of r.p)c.vx=-8.5,c.vy=3.2;this._apaga(r,1.5),this.on("placada",{quem:r.i,x:a.x,y:a.y,z:a.z});break}}if(e.x<-45){this.placa=null;let r=this.t-this.ini;this.proxPlaca=this.t+(r>40?1.5:6+this.rnd()*5)}}_pensa(t,e){let n=t.c,i=t.p[St];if(this.fase!=="luta"){n.x=n.z=0,n.agarra=0;return}t.tb-=e;let r=t.apoio,o=t.pega.some(E=>E&&E.c);if(!r&&t.apaga<=0&&!o&&t.semChao<=0&&i.y<Zn+.5){n.agarra=1;let E=Math.abs(i.z-this.cam[0].z)<Math.abs(i.z-this.cam[1].z)?this.cam[0]:this.cam[1];n.x=Te(E.x-1-i.x,-1,1),n.z=Te(E.z-i.z,-1,1);return}if(o){t.tb<=0&&(t.pulo=.15,t.tb=.5);return}t.pens>this.t||(t.pens=this.t+1.4+this.rnd()*1.4,t.vai=this.rnd()<.4?1:0);let a=null,c=99;for(let E of this.b)if(E!==t&&E.vivo){let z=Xe(E.p[St].x-i.x,E.p[St].z-i.z)+(E.apaga>0?-.6:0)+(t.plano===E.i?-1.2:0);z<c&&(c=z,a=E)}if(!a||!r)return;t.plano=a.i;let l=r.c,h=this.cam[1-l.i],u=a.p[St].x,d=a.p[St].z,m=u-i.x,g=d-i.z,x=Xe(m,g)||1,p=Math.abs(d-l.z)<1.9,f=m/x,v=g/x,_=t.pega.find(E=>E&&E.b),S=this.placa,P=S&&S.l===l.i&&S.x<32&&S.x>-6,R=Math.sign(h.z-l.z);if(_){let E=Math.abs(i.z-l.z)>.05?Math.sign(i.z-l.z):-R;f=0,v=E,n.agarra=Math.abs(i.z-l.z)>1.05&&this.t-_.t>.5?0:1}else if(n.agarra=0,P||!p&&t.vai>0&&(!S||S.l===l.i||S.x<-6)){let E=Math.abs(i.z-l.z)*Math.sign((i.z-l.z)*R||1);v=R,f=Te(l.x-1-i.x,-.3,.3),(i.z-l.z)*R>1.15&&(t.pulo=.1)}else if(!p)f=Te(l.x-1-i.x,-1,1),v=Te(l.z-i.z,-1,1);else{x<.95&&(f*=.1,v*=.1),t.tb<=0&&x<1.05&&(t.tb=.5+this.rnd()*.9,a.apaga>0&&this.rnd()<.8?n.agarra=1:this.rnd()<.85&&(t.soco=.1)),a.apaga>0&&x<.95&&(n.agarra=1,t.rumo=Math.atan2(m,g));let E=.55;(i.z+v*.3>l.z+li.z-E&&v>0||i.z+v*.3<l.z-li.z+E&&v<0)&&(v*=.1),(i.x>l.x+li.x1-E&&f>0&&r.h===Zn||i.x<l.x+li.x0+E&&f<0)&&(f*=.1)}r.h===lr&&(f=-1,v=Te(l.z-i.z,-.3,.3),i.x<l.x+hr.x0+.5&&(t.pulo=.1)),n.x=f,n.z=v}};var Dt=2.4,Nu=.68,he={x:9,z:5.6},Ee={x:8,y:.9,z0:-10.4,z1:-8.9},Vx=120,Za=2,Gx=Math.PI/2,Fu=[.22,.24,.27,.1,.1,.1,.1],He=(s,t,e)=>s<t?t:s>e?e:s,ce=Math.hypot,Fi=s=>Math.atan2(Math.sin(s),Math.cos(s)),Wx=[[zi,St,.13],[Ni,St,.13],[St,Zt,.23],[Zt,ke,.25]],le={emp:[0,0,3.6,2.6,1.98,1.72,1.45,1.25,1.1,.93],dor:[1,1,.3,.4,.52,.62,.7,.76,.82,.88],eq:2.6,eqn:.9,cansa:[0,0,18,34,68,115,165,225,265,290],tapa:16,perto:28,longe:13,joga:32,folga:.22,pisa:2.2,base:.1,voo:.22,vel:.62,raio:2.7,pega:3,tonto:.5,giro:3,giroDor:24,giroRaio:3,giroPausa:7},Ya=class extends Xa{constructor(t,e=()=>{},n=Math.random){let i=[],r=!1;super(t,(l,h)=>{r?e(l,h):i.push([l,h])},n),this.on=e,r=!0,this.b.forEach(l=>{l.pts=0,l.derr=0,l.bate=0,l.ult=0});let o=l=>l.map(h=>[n(),h.i]).sort((h,u)=>h[0]-u[0]).map(h=>h[1]),a=o(this.b.filter(l=>!l.bot)),c=o(this.b.filter(l=>l.bot));this.ordem=[...a,...c.slice(0,Math.max(0,3-a.length))],this.rodada=0,this.campeao=null,this.comeca()}get g(){return this.b[this.gig]}pequenos(){return this.b.filter(t=>t.i!==this.gig)}mundo(t,e){let n=t.p[e],i=t.i===this.gig?Dt:1;return{x:n.x*i,y:n.y*i,z:n.z*i}}comeca(){if(!this.ordem)return;this.gig=this.ordem[this.rodada++],this.fase="abre",this.ate=this.t+3.6,this.relogio=Vx,this.cam=[{i:0,x:0,z:0,vx:0,vz:0}],this.galinhas=[],this.venceu=null;let t=this.g,e=this.pequenos(),n=e.length;this._poe(t,0,0,0),this.cansa=0,this.emp={x:0,z:0},this.quemBateu=null,this.nq=He(n,2,9),this.eq=0,this.eqMax=le.eq+n*le.eqn,this.lerdo=0,this.voa=!1,this.pisa=0,this.presa=null,this.girando=0,this.zonzo=0,this.volta_=0,this.angA=null,this.semGiro=this.ate+4,this.jaGirou={},this.b.forEach(i=>{i.toqueA=0}),this.fila={s:0,p:0,a:0,seg:0},t.semPega=0,t.rumo=0,t.tb=1,e.forEach((i,r)=>{let o=(r+.5)/n*Math.PI*2;this._poe(i,Math.sin(o)*6.6,0,Math.cos(o)*4.2),i.rumo=o+Math.PI,Object.assign(i,{vidas:Za,fora:!1,volta:0,imune:0,ancora:null,mexe:0})}),t.vidas=0,t.fora=!1,t.volta=t.imune=0,t.ancora=null,this.on("rodada",{n:this.rodada,de:this.ordem.length,quem:this.gig})}_um(t){if(this.t+=t,this.fase==="abre"&&this.t>=this.ate&&(this.fase="luta",this.on("luta",{})),this.fase==="ponto"&&this.t>=this.ate)if(this.rodada>=this.ordem.length)this.campeao=this.ordemFinal()[0].i,this.fase="fim",this.on("fim",{quem:this.campeao});else return this.comeca();if(this.fase==="luta"){let i=Math.ceil(this.relogio);this.relogio=Math.max(0,this.relogio-t);let r=Math.ceil(this.relogio);r!==i&&r<=10&&r>0&&this.on("conta",{n:r}),this.relogio<=0&&this._acabou("tempo",null)}let e=this.g,n=t*Nu;this._ancoras();for(let i of this.b)i.bot&&this._pensa(i,t),i===e?this._gigante(e,t,n):this._pequeno(i,t);for(let i of this.b){let r=i===e?n:t;for(let o of i.p)o.ox=o.x,o.oy=o.y,o.oz=o.z,o.x+=o.vx*r,o.y+=o.vy*r,o.z+=o.vz*r,o.chao=0}for(let i=0;i<5;i++){for(let r of this.b)this._ossos(r),r!==e&&this._pegas(r);if(i%2===0){let r=this.b;this.b=r.filter(o=>o!==e),this._corpos(),this.b=r,this._pernas()}for(let r of this.b)this._caixas(r)}this._segura(),this._quedas();for(let i of this.b){let r=i===e?n:t;for(let o of i.p){let a=(o.x-o.ox)/r,c=(o.y-o.oy)/r,l=(o.z-o.oz)/r,h=ce(a,c,l);if(h>24){let u=24/h;a*=u,c*=u,l*=u}if(o.chao){let u=Math.exp(-(i.apaga>0?5:3)*r);a*=u,l*=u}o.vx=a,o.vy=c,o.vz=l}}this._galinhas(t)}_chao(t,e,n){let i=this._eg?Dt:1;return Math.abs(t*i)<he.x+.1&&Math.abs(e*i)<he.z+.1?n>-.5?{h:0,c:this.cam[0],B:null}:null:!this._eg&&e<Ee.z1+.1&&e>Ee.z0-.1&&n>Ee.y-.4?{h:Ee.y,c:this.cam[0],B:null}:null}_borda(t){if(t.i===this.gig||t.fora)return null;let e=t.p[Zt];if(e.y>.75||e.y<-1.1)return null;let n=He(e.x,-he.x,he.x),i=He(e.z,-he.z,he.z);return ce(n-e.x,e.y,i-e.z)<1.55?{x:n,y:-.08,z:i}:null}_placas(){}_caixas(t){let e=t.i===this.gig?Dt:1,n=he.x/e,i=he.z/e;t.p.forEach((r,o)=>{let a=Fu[o];if(t.fora){r.y<Ee.y+a&&(r.y=Ee.y+a,r.chao=1),r.x=He(r.x,-Ee.x+a,Ee.x-a),r.z=He(r.z,Ee.z0+a,Ee.z1-a);return}if(r.y>a||Math.abs(r.x)>n+a||Math.abs(r.z)>i+a)return;let c=n+a-Math.abs(r.x),l=i+a-Math.abs(r.z);r.y>-.55&&Math.min(c,l)>a*.9?(r.y=a,r.chao=1):r.y<0&&(c<l?r.x+=Math.sign(r.x)*Math.min(c,.12):r.z+=Math.sign(r.z)*Math.min(l,.12))})}_quedas(){let t=this.g;if(this.fase==="luta"&&t.p[St].y<-.25){let e=this.quemBateu&&this.t-this.quemBateu.t<8?this.quemBateu.i:null;t.apaga=99,this.presa&&this._solta("escapa"),this._acabou("galera",e)}for(let e of this.b)e!==t&&!e.fora&&!(e.volta>0)&&e.p[St].y<-1.9&&(this._larga(e,!1),this.fase==="luta"?this._perde(e,"queda"):e.volta=.1)}_perde(t,e){t.vidas--,t.volta=e==="queda"?1.3:1.9,t.apaga=9,t.ultimo&&this.t-t.ultimo.t<6&&this.g.derr++,this.on("perdeu",{quem:t.i,vidas:t.vidas,como:e}),this.pequenos().every(n=>n.vidas<=0)&&this._acabou("gigante",null)}perto(t,e,n){let i=this.g,r=null;for(let[o,a,c]of Wx){let l=i.p[o],h=i.p[a],u=l.x*Dt,d=l.y*Dt,m=l.z*Dt,g=h.x*Dt-u,x=h.y*Dt-d,p=h.z*Dt-m,f=He(((t-u)*g+(e-d)*x+(n-m)*p)/(g*g+x*x+p*p+1e-6),0,1),v=u+g*f,_=d+x*f,S=m+p*f,P=ce(t-v,e-_,n-S)-c*Dt;(!r||P<r.d)&&(r={d:P,x:v,y:_,z:S,r:c*Dt,i:o,j:a})}return r}_pernas(){for(let t of this.b)if(!(t.i===this.gig||t.fora||this.presa&&this.presa.b===t))for(let e=0;e<3;e++){let n=t.p[e],i=this.perto(n.x,n.y,n.z),r=Fu[e]*.9;if(i.d>=r)continue;let o=n.x-i.x,a=n.z-i.z,c=ce(o,a),l=Math.min(.07,r-i.d);if(c<1e-4){n.x+=l;continue}n.x+=o/c*l,n.z+=a/c*l}}_giro(t,e){let n=t.c,i=ce(n.x,n.z),r=this.fase==="luta"&&t.apaga<=0;if(i>.35){let o=Math.atan2(n.x,n.z);this.angA!==null&&(this.volta_+=Fi(o-this.angA)),this.angA=o}else this.angA=null;if(this.volta_*=Math.exp(-.8*e),this.zonzo>0&&(this.zonzo=Math.max(0,this.zonzo-e))===0&&this.on("passou",{quem:t.i}),this.girando>0){this.girando+=e;let o=this.girando>le.giro||!t.bot&&this.girando>.9&&Math.abs(this.volta_)<5;if(!r||o){let a=this.girando;this.girando=0,this.volta_=0,this.semGiro=this.t+le.giroPausa,r&&(this.zonzo=1.4+a*.9,this.on("zonzo",{quem:t.i}))}}else if(r&&!this.presa&&this.zonzo<=0&&this.t>this.semGiro&&(Math.abs(this.volta_)>9.4||t.querGiro)){this.girando=e,this.sGiro=this.volta_<0?-1:1,this.jaGirou={},t.golpe=null,t.soco=t.pulo=0;for(let o of this.b)o.ancora&&(this._larga(o,!1),o.canso=1);this.on("girou",{quem:t.i})}t.querGiro=!1}_varre(t){let e=t.p[St].x*Dt,n=t.p[St].z*Dt;for(let i of this.pequenos()){if(!this._vale(i)||this.jaGirou[i.i]>this.t)continue;let r=i.p[Zt],o=r.x-e,a=r.z-n,c=ce(o,a)||1;if(c>le.giroRaio||r.y>3.2||r.y<0)continue;this.jaGirou[i.i]=this.t+.8;let l=this.sGiro;this._voa(i,o/c*6+a/c*l*4,4.6,a/c*6-o/c*l*4),this._fere(i,le.giroDor,"giro")}}_ossos(t){if(t.i!==this.gig||!(this.girando>0))return super._ossos(t);let e=[ve,on].map(n=>({...t.p[n]}));for(let n of[ve,on])Object.assign(t.p[n],{x:t.p[Zt].x,y:t.p[Zt].y,z:t.p[Zt].z});super._ossos(t),[ve,on].forEach((n,i)=>{Object.assign(t.p[n],e[i]);let r=t.p[n],o=t.p[Zt],a=r.x-o.x,c=r.y-o.y,l=r.z-o.z,h=ce(a,c,l)||1;if(h>.98){let u=.98/h;r.x=o.x+a*u,r.y=o.y+c*u,r.z=o.z+l*u}})}_gigante(t,e,n){this._giro(t,e);let i=this.fila,r=this.fase==="luta"&&t.apaga<=0&&!(this.girando>0);t.soco>0&&(t.soco=0,i.s=this.t+1),t.pulo>0&&(t.pulo=0,i.p=this.t+2),(t.toqueA||t.c.agarra&&!i.seg)&&(i.a=Math.max(this.t,t.semPega)+.6),t.toqueA=0,i.seg=t.c.agarra,this.presa&&r&&i.s>this.t&&this.t-this.presa.t>.35&&(i.s=0,i.a=0,this._solta("joga")),r&&!this.presa&&(i.s>this.t&&!t.golpe&&t.cd<=0?(t.soco=.2,i.s=0):i.p>this.t&&!t.golpe&&this.pisa<=0&&t.apoio&&!this.voa&&(t.pulo=.2,i.p=0));let o=this.fase==="luta",a=this.pequenos().filter(E=>E.ancora).length,c={...t.c,agarra:t.c.agarra||i.a>this.t||this.presa&&this.t-this.presa.t<.5?1:0},l=this.girando>0;if(l){t.soco=t.pulo=0,c.agarra=0;let E=null,z=99;for(let y of this.pequenos())if(this._vale(y)){let b=ce(y.p[St].x-t.p[St].x*Dt,y.p[St].z-t.p[St].z*Dt);b<z&&(z=b,E=y)}c.x=c.z=0,E&&z>.5&&(c.x=(E.p[St].x-t.p[St].x*Dt)/z*.85,c.z=(E.p[St].z-t.p[St].z*Dt)/z*.85)}else if(this.zonzo>0){let E=Math.sin(this.t*3.4)*.5,z=-c.x,y=-c.z;c.x=z*Math.cos(E)+y*Math.sin(E),c.z=y*Math.cos(E)-z*Math.sin(E)}let h=le.vel*Math.pow(.8,a)*(this.lerdo>0?.78:1);this.lerdo=Math.max(0,this.lerdo-e),this.pisa=Math.max(0,this.pisa-e);let u=t.c;t.c={x:c.x*h,z:c.z*h,agarra:o&&this.presa||o&&c.agarra&&!t.golpe?1:0};let d=t.p[St].x*Dt,m=t.p[St].z*Dt;if(d*Math.sign(t.c.x)>he.x-.75&&(t.c.x=0),m*Math.sign(t.c.z)>he.z-.75&&(t.c.z=0),t.apaga<=0)for(let E of t.p){let z=Math.exp(-9*e);Math.abs(d)>he.x-1.5&&E.vx*d>0&&(E.vx*=z),Math.abs(m)>he.z-1.5&&E.vz*m>0&&(E.vz*=z)}let g=this.emp,x=Math.exp(-2.4*e);for(let E of t.p)E.x+=g.x*e/Dt,E.z+=g.z*e/Dt;g.x*=x,g.z*=x,t.pulo>0&&(this.pisa>0||!o)&&(t.pulo=0);let p=t.pulo;this.presa&&o&&(!c.agarra||this.t-this.presa.t>3)&&this._solta(c.agarra?"escapa":"joga"),t.apaga<=0&&(this.eq=Math.max(0,this.eq+(a*.22-.55)*e)),this._eg=!0;let f=this.t,v=!!t.golpe,_=t.rumo,S=!this.presa&&!t.golpe&&!t.c.agarra,P=[ve,on].map(E=>{let z=t.p[E];return[z.vx,z.vy,z.vz]});if(super._forcas(t,n),this._eg=!1,l){t.rumo=_+this.sGiro*13.5*Math.min(1,this.girando*2.5)*e;let E=t.p[Zt];[ve,on].forEach((z,y)=>{let b=t.p[z],O=t.rumo+(y?-1:1)*Gx-this.sGiro*.35,q=E.y-.04+Math.sin(this.t*11+y*2)*.16;b.vx=P[y][0]+((E.x+Math.sin(O)*.95-b.x)*900-(P[y][0]-E.vx)*26)*n,b.vy=P[y][1]+((q-b.y)*420-P[y][1]*16)*n,b.vz=P[y][2]+((E.z+Math.cos(O)*.95-b.z)*900-(P[y][2]-E.vz)*26)*n}),this._varre(t)}else S&&!t.golpe&&t.firme>.3&&[ve,on].forEach((E,z)=>{let y=t.p[E],b=.3;y.vx=P[z][0]+(y.vx-P[z][0])*b,y.vy=P[z][1]+(y.vy-P[z][1])*b-9*n,y.vz=P[z][2]+(y.vz-P[z][2])*b});if(this.zonzo>0&&t.firme>.5){let E=this.t*4.2;t.p[ke].vx+=Math.sin(E)*9*n,t.p[ke].vz+=Math.cos(E)*9*n,t.p[Zt].vx+=Math.sin(E)*4*n}if(v&&!t.golpe&&(t.cd=Math.max(t.cd,le.folga)),p>0&&t.pulo<=0&&t.semChao>.1){this.voa=!0,this.pisa=le.pisa;for(let E of this.b)E.ancora&&(this._larga(E,!1),E.canso=1)}else this.voa&&t.apoio&&t.semChao<=0&&t.p[St].vy<=.5&&(this.voa=!1,this._pisao(t));let R=t.golpe;if(R&&t.firme>.5){let E=t.p[ve+R.m],z=t.p[Zt],y=R.m?-1:1,b=He(R.t/.24,0,1),O=t.rumo+y*(1.5-2.7*b),q=R.t<.05?.1:-.34;E.vx+=((z.x+Math.sin(O)*.56-E.x)*1500-(E.vx-z.vx)*40)*n,E.vz+=((z.z+Math.cos(O)*.56-E.z)*1500-(E.vz-z.vz)*40)*n,E.vy+=((z.y+q-E.y)*1500-E.vy*40)*n}t.c=u}_pisao(t){let e=t.p[St].x*Dt,n=t.p[St].z*Dt,i=0;for(let r of this.pequenos()){if(!this._vale(r)||r.p[St].y<0)continue;let o=r.p[St],a=o.x-e,c=o.z-n,l=ce(a,c)||1;if(l>2.9||l>1.2&&o.y>1)continue;i++;let h=7.5-l*1.2;this._voa(r,a/l*h,5.2,c/l*h),this._fere(r,l<1.2?le.perto:le.longe,"pisao")}this.on("pisao",{x:e,z:n,n:i})}_vale(t){return!t.fora&&t.volta<=0&&t.imune<=0}_voa(t,e,n,i){let r=le.voo+(1.05-le.voo)*He(t.dano/90,0,1),o=.35+.65*le.dor[this.nq];e*=r*o,i*=r*o,n*=.75+r*.25;for(let a of t.p)a.vx+=e,a.vy=Math.max(a.vy,0)*.3+n*(.85+this.rnd()*.3),a.vz+=i}_fere(t,e,n){if(this.fase!=="luta"||!this._vale(t))return;this._larga(t,!1),t.dano+=e*le.dor[He(this.b.length-1,2,9)],t.cura=this.t+3;let i=t.p[Zt],r=t.dano>=100;t.ultimo={i:this.gig,t:this.t};let o={quem:t.i,ko:r,como:n,x:i.x,y:i.y+.3,z:i.z};if(!r){t.apaga=Math.max(t.apaga,le.tonto),this.on("apanha",o);return}this.on("apanha",o),this._perde(t,n)}_tapa(t,e){let n=t.p[St].x*Dt,i=t.p[St].z*Dt,r=Math.sin(t.rumo),o=Math.cos(t.rumo),a=0;for(let c of this.pequenos()){if(!this._vale(c)||e.ja&&e.ja[c.i])continue;let l=c.p[Zt],h=l.x-n,u=l.z-i,d=ce(h,u)||1;if(d>le.raio||Math.abs(Fi(Math.atan2(h,u)-t.rumo))>1.25&&d>.8||l.y>3)continue;(e.ja=e.ja||{})[c.i]=1,a++;let m=e.m?1:-1;this._voa(c,r*6+o*m*3.4,4.2,o*6-r*m*3.4),this._fere(c,le.tapa,"tapa")}return a}_acerta(t,e,n,i){if(t.i===this.gig){this._tapa(t,e);return}let r=t.p[ve+e.m];if(this.perto(r.x,r.y,r.z).d>.3)return;e.foi=!0;let a=this.g,c=a.apaga>0;if(t.bate++,this.on("soco",{de:t.i,quem:a.i,forte:c,x:r.x,y:r.y,z:r.z}),this.fase!=="luta")return;this.quemBateu={i:t.i,t:this.t},this.cansa=Math.min(1,this.cansa+1/le.cansa[this.nq]);let l=le.emp[this.nq]*(le.base+(2.4-le.base)*this.cansa*this.cansa)*(c?1.1+.7*this.cansa:1);this.emp.x+=n*l,this.emp.z+=i*l;let h=ce(this.emp.x,this.emp.z),u=.5+6*this.cansa*this.cansa;h>u&&(this.emp.x*=u/h,this.emp.z*=u/h),this.lerdo=Math.max(this.lerdo,.3);for(let d=0;d<3;d++){let m=c?.03:.22;a.p[d].vx+=n*m,a.p[d].vz+=i*m}!c&&!(this.girando>0)&&!(a.forte>this.t)&&(this.eq+=this.zonzo>0?1.3:1,this.eq>=this.eqMax&&(this.eq=0,this._derruba(n,i,1.9),this.on("tombo",{por:t.i,x:a.p[Zt].x*Dt,y:2.6,z:a.p[Zt].z*Dt})))}_derruba(t,e,n){let i=this.g;this.presa&&this._solta("escapa"),this._larga(i,!1),this.girando=this.zonzo=0,i.golpe=null,i.apaga=n,i.forte=this.t+n/Nu+2.5,this.voa=!1,[.2,1.6,2.8].forEach((r,o)=>{i.p[o].vx+=t*r,i.p[o].vz+=e*r});for(let r of this.b)r.ancora&&this._larga(r,!1)}_pegaUm(t){if(this.presa||this.fase!=="luta"||t.golpe||t.semPega>this.t)return;let e=t.p[St].x*Dt,n=t.p[St].z*Dt,i=null,r=2.75;for(let o of this.pequenos()){if(!this._vale(o))continue;let a=o.p[St],c=a.x-e,l=a.z-n,h=ce(c,l);h<r&&(Math.abs(Fi(Math.atan2(c,l)-t.rumo))<1.5||h<1.1)&&a.y<2.6&&(r=h,i=o)}i&&(t.rumo=Math.atan2(i.p[St].x-e,i.p[St].z-n),this.fila.a=0,this._larga(i,!1),this.presa={b:i,t:this.t,k:0},i.mexe=0,i.soco=i.pulo=0,t.pega=[0,1].map(()=>({b:i,k:Zt,d:9,t:this.t})),this.on("agarrou",{quem:t.i,em:i.i}))}_segura(){let t=this.presa;if(!t)return;let e=this.g,n=t.b;t.k=Math.min(1,t.k+Ui*5),e.lev+=(1-e.lev)*.06;let i=e.p[ve],r=e.p[on],o=(i.x+r.x)/2*Dt,a=(i.y+r.y)/2*Dt,c=(i.z+r.z)/2*Dt,l=n.p[Zt],h=(o-l.x)*.25*t.k,u=(a-l.y)*.25*t.k,d=(c-l.z)*.25*t.k;for(let m=0;m<7;m++){let g=m<3?1:.8,x=n.p[m];x.x+=h*g,x.y+=u*g,x.z+=d*g,x.ox+=h*g*.7,x.oy+=u*g*.7,x.oz+=d*g*.7}n.tonto=.2}_solta(t){let e=this.presa,n=this.g;if(!e)return;this.presa=null,n.semPega=this.t+le.pega,n.pega=[null,null],n.cd=Math.max(n.cd,.35),n.lev=0;let i=e.b,r=Math.sin(n.rumo),o=Math.cos(n.rumo);if(t==="joga"){let a=(4.6+5*He(i.dano/80,0,1))*(.35+.65*le.dor[this.nq]);for(let c of i.p)c.vx=r*a,c.vz=o*a,c.vy=4.2;this.on("jogou",{quem:n.i,em:i.i}),this._fere(i,le.joga,"joga")}else{for(let a of i.p)a.vx=-r*3,a.vz=-o*3,a.vy=3;i.imune=Math.max(i.imune,.8),this.on("escapou",{quem:i.i})}}_pequeno(t,e){if(t.imune=Math.max(0,t.imune-e),t.dano>0&&this.t>(t.cura||0)&&(t.dano=Math.max(0,t.dano-9*e)),t.volta>0&&this.fase==="luta"&&(t.volta-=e,t.volta<=0&&(t.volta=0,t.vidas>0?this._volta(t):this._sai(t))),t.fora){t.soco>0&&t.cd<=0&&this.fase==="luta"&&(t.soco=0,t.cd=1.1,this._atira(t)),t.soco=0;let i=t.c;t.c={x:i.x*.6,z:0,agarra:0},super._forcas(t,e),t.c=i,Math.abs(i.x)<.2&&(t.rumo=Math.atan2(this.g.p[St].x*Dt-t.p[St].x,this.g.p[St].z*Dt-t.p[St].z));return}let n=this.presa;n&&n.b===t&&(t.soco>0||t.pulo>0)&&(t.mexe++,t.soco=t.pulo=0,t.mexe>=7&&this._solta("escapa")),super._forcas(t,e)}_volta(t){let e=this.g,n=e.p[St].x*Dt,i=n>0?-he.x+1.4:he.x-1.4;this._poe(t,i,0,(this.rnd()-.5)*6),t.volta=0,t.imune=2.2,t.ancora=null,t.rumo=i>0?-Math.PI/2:Math.PI/2,this.on("voltou",{quem:t.i})}_sai(t){let e=this.pequenos().filter(n=>n.fora).length;this._poe(t,(e%2?1:-1)*(.6+e*.72),Ee.y,-9.6),t.fora=!0,t.ancora=null,t.volta=0,t.rumo=0,this.on("saiu",{quem:t.i})}_mira(t){if(t.i===this.gig){let i=3,r=null;for(let o of this.pequenos()){if(!this._vale(o))continue;let a=o.p[St].x-t.p[St].x*Dt,c=o.p[St].z-t.p[St].z*Dt,l=ce(a,c),h=Math.atan2(a,c);l<i&&Math.abs(Fi(h-t.rumo))<2.2&&(i=l,r=h)}r!==null&&(t.rumo=r);return}let e=t.p[Zt],n=this.perto(e.x,e.y,e.z);if(n.d<1.1){let i=Math.atan2(n.x-e.x,n.z-e.z);Math.abs(Fi(i-t.rumo))<1.7&&(t.rumo=i)}}_agarra(t){if(t.i===this.gig)return this._pegaUm(t);if(t.fora||t.ancora||t.canso>0||t.volta>0||this.fase!=="luta")return;if(!t.apoio)for(let d of[0,1]){let m=t.p[ve+d],g=He(m.x,-he.x,he.x),x=He(m.z,-he.z,he.z),p=He(m.y,-.75,0);!t.pega[d]&&t.p[Zt].y<.5&&ce(g-m.x,p-m.y,x-m.z)<.34&&(t.pega[1-d]||this.on("pendurou",{quem:t.i}),t.pega[d]={c:this.cam[0],x:g,y:Math.max(p,-.12),z:x,t:this.t})}if(t.pega[0]||t.pega[1]||this.g.apaga>0)return;let e=t.p[ve],n=t.p[on],i=this.perto((e.x+n.x)/2,(e.y+n.y)/2,(e.z+n.z)/2);if(i.d>.38)return;let r=this.g.p[i.i],o=this.g.p[i.j],a=He(ce(i.x/Dt-r.x,i.y/Dt-r.y,i.z/Dt-r.z)/(ce(o.x-r.x,o.y-r.y,o.z-r.z)||1),0,1),c=e.x+n.x-2*i.x,l=e.z+n.z-2*i.z,h=ce(c,l)||1,u={x:i.x,z:i.z,y:i.y,vx:0,vz:0};t.ancora={i:i.i,j:i.j,u:a,c:u},t.pega=[1,-1].map(d=>({c:u,x:c/h*i.r+l/h*d*.14,y:i.y,z:l/h*i.r-c/h*d*.14,t:this.t})),this.on("grudou",{quem:t.i})}_ancoras(){for(let t of this.b){let e=t.ancora;if(!e)continue;if(!t.pega[0]||!t.pega[0].c){t.ancora=null;continue}let n=this.g.p[e.i],i=this.g.p[e.j],r=(n.x+(i.x-n.x)*e.u)*Dt,o=(n.y+(i.y-n.y)*e.u)*Dt,a=(n.z+(i.z-n.z)*e.u)*Dt;e.c.vx=He((r-e.c.x)/Ui,-8,8),e.c.vz=He((a-e.c.z)/Ui,-8,8),e.c.x=r,e.c.z=a;for(let c of t.pega)c&&(c.y=o)}}_larga(t,e){if(t.i===this.gig){t.pega[0]&&!this.presa&&(t.pega=[null,null]);return}super._larga(t,!1),t.ancora=null}_atira(t){let e=this.mundo(this.g,ke),n=t.p[ke],i=.85;this.galinhas.push({x:n.x,y:n.y,z:n.z,vx:(e.x-n.x)/i,vz:(e.z-n.z)/i,vy:(e.y-n.y)/i+5*i,t:0,de:t.i}),this.on("atirou",{quem:t.i})}_galinhas(t){for(let e of this.galinhas)e.t+=t,e.vy-=10*t,e.x+=e.vx*t,e.y+=e.vy*t,e.z+=e.vz*t,this.perto(e.x,e.y,e.z).d<.22?(e.fim=1,this.lerdo=.9,this.on("galinha",{quem:e.de,x:e.x,y:e.y,z:e.z})):e.y<.1&&(e.fim=1,this.on("galinha",{quem:null,x:e.x,y:.1,z:e.z}));this.galinhas=this.galinhas.filter(e=>!e.fim)}_acabou(t,e){if(this.fase!=="luta")return;this.fase="ponto",this.ate=this.t+5,this.como=t,this.presa&&this._solta("escapa");let n=this.pequenos();if(t==="gigante")this.g.pts+=3;else{for(let i of n)i.pts++;e!==null&&(this.b[e].pts++,this.b[e].ult++)}this.on("ponto",{como:t,quem:this.gig,ult:e,fim:this.rodada>=this.ordem.length})}ordemFinal(){return[...this.b].sort((t,e)=>e.pts-t.pts||e.derr-t.derr||e.bate-t.bate)}_pensa(t,e){let n=t.c,i=this.g,r=i.p[St].x*Dt,o=i.p[St].z*Dt;if(this.fase!=="luta"){n.x=n.z=0,n.agarra=0;return}if(t.tb-=e,t.fora){n.x=n.z=0,t.tb<=0&&(t.soco=.1,t.tb=2+this.rnd()*2.5);return}if(t.volta>0)return;if(t===i){if(t.apaga>0)return;let p=this.pequenos().filter(z=>this._vale(z));if(this.presa){n.agarra=this.t-this.presa.t>.9?0:1,n.x*=.5,n.z*=.5;return}let f=null,v=99;for(let z of p){let y=ce(z.p[St].x-r,z.p[St].z-o)-(z.i===t.plano?.8:0);y<v&&(v=y,f=z)}if(n.agarra=0,!f){n.x=n.z=0;return}t.plano=f.i;let _=f.p[St].x-r,S=f.p[St].z-o,P=ce(_,S)||1,R=p.filter(z=>ce(z.p[St].x-r,z.p[St].z-o)<2.3).length,E=P<1.2?.25:1;n.x=_/P*E,n.z=S/P*E;{let z=Math.abs(r)/he.x,y=Math.abs(o)/he.z,b=Math.max(z,y),O=He((b-.45)*2.4,0,1.4);n.x-=Math.sign(r)*O*(z>y?1:.3),n.z-=Math.sign(o)*O*(y>=z?1:.3);let q=ce(n.x,n.z);q>1&&(n.x/=q,n.z/=q)}if(R>=Math.min(3,p.length)&&this.t>this.semGiro&&this.zonzo<=0&&this.rnd()<.012&&(t.querGiro=!0),t.tb<=0){let z=Math.abs(Fi(Math.atan2(_,S)-i.rumo))<.6;R>=2&&this.pisa<=0&&this.rnd()<.5?(t.pulo=.2,t.tb=1):P<2.4&&z?this.rnd()<.3?(n.agarra=1,t.tb=.7):(t.soco=.2,t.tb=.75+this.rnd()*.6):t.tb=.12}return}if(this.presa&&this.presa.b===t){t.tb<=0&&(t.soco=.1,t.tb=.28+this.rnd()*.2);return}if(t.apaga>0)return;if(t.pega.some(p=>p&&p.c)&&!t.ancora){n.agarra=1,t.tb<=0&&(t.pulo=.15,t.tb=.5);return}if(!t.apoio&&t.semChao<=0&&t.p[St].y<.5){n.agarra=1,n.x=-Math.sign(t.p[St].x),n.z=-Math.sign(t.p[St].z);return}let a=t.p[St],c=this.perto(a.x,.9,a.z),l=c.x-a.x,h=c.z-a.z,u=ce(l,h)||1,d=i.apaga>0,m=Math.abs(Fi(Math.atan2(a.x-r,a.z-o)-i.rumo)),g=ce(a.x-r,a.z-o);if(t.pens>this.t||(t.pens=this.t+.5+this.rnd()*.7,t.medo=!d&&(this.girando>0&&this.rnd()<.75||m<1&&this.rnd()<.5||t.dano>40&&this.rnd()<.6||this.pisa<=0&&g<2.5&&this.rnd()<.2),t.lado=this.rnd()<.5?-1:1,t.cola=this.rnd()<.12),this.voa&&g<3.6&&i.p[St].vy<0&&i.p[St].y*Dt<2.6&&this.rnd()<.06&&(t.pulo=.1),t.ancora){n.agarra=this.t-t.pega[0].t<1.6?1:0;return}if(n.agarra=0,t.medo&&g<4.2){let p=(a.x-r)/(g||1),f=(a.z-o)/(g||1);n.x=p*.6+f*t.lado,n.z=f*.6-p*t.lado}else if(c.d>.34){let p=ce(r,o)||1,f=-(a.x-r)*o+(a.z-o)*r,v=((a.x-r)*r+(a.z-o)*o)/(g*p),_=v>-.2&&p>1.2?.95*(f>0?1:-1):m<1.2&&g>2&&!d?.7*t.lado:0;n.x=l/u+h/u*_,n.z=h/u-l/u*_}else n.x=l/u*.12,n.z=h/u*.12,t.rumo=Math.atan2(l,h),t.cola&&!d?n.agarra=1:t.tb<=0&&(t.soco=.1,t.tb=.42+this.rnd()*.5);Math.abs(a.x)>he.x-.6&&n.x*a.x>0&&(n.x*=-.3),Math.abs(a.z)>he.z-.6&&n.z*a.z>0&&(n.z*=-.3);let x=ce(n.x,n.z);x>1&&(n.x/=x,n.z/=x)}};var ur=s=>new Nt(s),je=(s,t=.7,e={})=>new En({color:s,roughness:t,...e}),hi=(s,t,e)=>new Ai(s,t,e);function fr(s,t,e){let n=document.createElement("canvas");n.width=s,n.height=t,e(n.getContext("2d"),s,t);let i=new Es(n);return i.colorSpace=me,i.anisotropy=8,i}function Ou(s,t){t.background=fr(16,512,(C,dt,ct)=>{let mt=C.createLinearGradient(0,0,0,ct);mt.addColorStop(0,"#120b33"),mt.addColorStop(.55,"#3a1d74"),mt.addColorStop(1,"#c2417e"),C.fillStyle=mt,C.fillRect(0,0,dt,ct)}),t.fog=new xa("#4a2380",45,150);let e=new Ke;t.add(e);let n=new I(-.42,.8,.43).normalize(),i=(C,dt,ct,mt,nt,$=!0,_t=e)=>{let Pt=new ee(C,dt);return Pt.position.set(ct,mt,nt),Pt.castShadow=$,Pt.receiveShadow=!0,_t.add(Pt),Pt},r=new Yn;r.add(new ee(hi(30,18,30),new Be({color:"#3a2470",side:Fe})));for(let[C,dt,ct,mt,nt]of[["#fff1dc",11,-9,8,9],["#ffd2ec",8,9,8,9],["#bcd0ff",7,-9,8,-9],["#ff9ad0",6,9,5,-9]]){let $=new ee(new Sn(6,4),new Be({color:ur(C).multiplyScalar(dt),side:sn}));$.position.set(ct,mt,nt),$.lookAt(0,0,0),r.add($)}let o=new Ci(s),a=o.fromScene(r,.03);t.environment=a.texture,o.dispose();let c=new Ua("#ffe9cf",2.3);c.position.copy(n).multiplyScalar(30),c.castShadow=!0,c.shadow.mapSize.set(2048,2048),Object.assign(c.shadow.camera,{left:-13,right:13,top:12,bottom:-12,near:4,far:60}),c.shadow.bias=-4e-4,c.shadow.normalBias=.025,t.add(c,new Da("#c9b6ff","#5a2f6a",.8));let l=he.x,h=he.z,u=72,d=fr(l*2*u,h*2*u,(C,dt,ct)=>{C.fillStyle="#7d74a8",C.fillRect(0,0,dt,ct);for(let nt=0;nt<9;nt++)for(let $=0;$<6;$++)C.fillStyle=(nt+$)%2?"#8279ae":"#776ea2",C.fillRect(nt*dt/9+3,$*ct/6+3,dt/9-6,ct/6-6);for(let nt=0;nt<9e3;nt++)C.fillStyle=Math.random()<.5?"rgba(255,255,255,.05)":"rgba(20,0,50,.07)",C.fillRect(Math.random()*dt,Math.random()*ct,3,3);let mt=34;C.save(),C.beginPath(),C.rect(0,0,dt,ct),C.rect(dt-mt,mt,-(dt-2*mt),ct-2*mt),C.clip("evenodd"),C.fillStyle="#ffc72c",C.fillRect(0,0,dt,ct),C.fillStyle="#1a1033";for(let nt=-ct;nt<dt+ct;nt+=72)C.beginPath(),C.moveTo(nt,0),C.lineTo(nt+36,0),C.lineTo(nt+36-ct,ct),C.lineTo(nt-ct,ct),C.fill();C.restore(),C.lineWidth=20,C.strokeStyle="#ffc72c",C.beginPath(),C.arc(dt/2,ct/2,2.9*u,0,7),C.stroke(),C.fillStyle="#fff",C.font=`italic 800 ${1.75*u}px Mont, sans-serif`,C.textAlign="center",C.textBaseline="middle",C.fillText("2027",dt/2,ct/2+6)});i(hi(l*2,.5,h*2),[je("#5a4a92"),je("#5a4a92"),je("#fff",.85,{map:d,envMapIntensity:.5}),je("#333"),je("#6a57a8"),je("#5a4a92")],0,-.25,0);let m=(C,dt)=>fr(256,512,(ct,mt,nt)=>{ct.fillStyle=dt,ct.fillRect(0,0,mt,nt);for(let $=0;$<6;$++)for(let _t=0;_t<14;_t++){let Pt=Math.random();ct.fillStyle=Pt<C?["#ffe08a","#ffc72c","#9fe0ff","#ffd0f0"][Math.random()*4|0]:"rgba(15,6,45,.8)",ct.fillRect(12+$*41,10+_t*36,27,22)}}),g=(C,dt)=>{let ct=m(C,dt);return new En({map:ct,emissive:"#fff",emissiveMap:ct,emissiveIntensity:.28,roughness:.9,envMapIntensity:.45})},x=fr(1024,512,(C,dt,ct)=>{C.fillStyle="#4a3a86",C.fillRect(0,0,dt,ct);for(let mt=0;mt<18;mt++)for(let nt=0;nt<6;nt++)C.fillStyle=Math.random()<.55?"#ffd873":"#1d1244",C.fillRect(16+mt*56,24+nt*82,36,50)});x.wrapT=gs,x.repeat.set(1,4);let p=new En({map:x,emissive:"#fff",emissiveMap:x,emissiveIntensity:.32,roughness:.8});i(hi(l*2-.5,44,h*2-.5),p,0,-22.4,0,!1);let f=[g(.3,"#33246c"),g(.26,"#4a2874"),g(.3,"#283272"),g(.24,"#612864")],v=je("#3c2d70",.9),_=[[],[],[],[]],S=7,P=()=>(S=S*16807%2147483647)/2147483647;for(let C=-8;C<=8;C++)for(let dt=-9;dt<=3;dt++){let ct=C*11+P()*3,mt=dt*11+P()*3;if(Math.abs(ct)<16&&mt>-15&&mt<12)continue;let nt=Math.max(0,-mt-24)/70,$=-13+P()*9+nt*(10+P()*26)*(Math.abs(C)<2?.6:1);_[(C+dt*3+40)%4].push([ct,$,mt,6+P()*2.6])}let R=new Kt;_.forEach((C,dt)=>{let ct=new Qs(hi(1,1,1),[f[dt],f[dt],v,v,f[dt],f[dt]],C.length);C.forEach(([mt,nt,$,_t],Pt)=>{R.makeScale(_t,46,_t),R.setPosition(mt,nt-23,$),ct.setMatrixAt(Pt,R)}),ct.frustumCulled=!1,e.add(ct)}),i(new Sn(400,400).rotateX(-Math.PI/2),new Be({color:"#b0407f"}),0,-44,0,!1);let E=Ee.x*2+.6,z=Ee.z1-Ee.z0+.5,y=(Ee.z0+Ee.z1)/2;i(hi(E,.4,z),je("#ff3b4d",.5),0,Ee.y-.2,y),i(hi(E-.4,40,z-.3),p,0,Ee.y-20.4,y,!1);let b=fr(2048,300,(C,dt,ct)=>{C.fillStyle="#24124f",C.fillRect(0,0,dt,ct),C.strokeStyle="#ffc72c",C.lineWidth=14,C.strokeRect(14,14,dt-28,ct-28),C.font="italic 800 190px Mont, sans-serif",C.textAlign="center",C.textBaseline="middle",C.fillStyle="#ffc72c",C.fillText("FELIZ ANO NOVO  2027",dt/2,ct/2+10)}),O=new En({map:b,emissive:"#fff",emissiveMap:b,emissiveIntensity:.9}),q=je("#2a1a5a");i(hi(14,2.05,.25),[q,q,q,q,O,q],0,4.4,Ee.z0-.5,!1);for(let C of[-5.5,5.5])i(hi(.3,3.6,.3),q,C,2.2,Ee.z0-.5,!1);let ot=new ee(new Aa(5,40),new Be({color:ur("#fff3cf").multiplyScalar(1.3),fog:!1}));ot.position.set(34,26,-120),e.add(ot);let L=je("#fffaf0",.75),V=je("#f1e4cf",.8),X=je("#ff9a1f",.5),G=je("#ff2b3b",.5),W=je("#150a2a",.3),Z=new Ln(1,16,12),j=new Ra(1,1,10),st=()=>{let C=new Ke,dt=(ct,mt,nt,$,_t=[0,0,0],Pt=C)=>{let Gt=i(ct,mt,...nt,!0,Pt);return Gt.scale.set(...$),Gt.rotation.set(..._t),Gt};dt(Z,L,[0,0,0],[.21,.2,.27]),dt(j,L,[0,.13,-.25],[.13,.3,.09],[-.9,0,0]),dt(Z,L,[0,.24,.19],[.115,.15,.115]),dt(j,X,[0,.24,.34],[.045,.12,.045],[Math.PI/2,0,0]),dt(Z,G,[0,.4,.19],[.03,.07,.08]),dt(Z,G,[0,.14,.29],[.03,.06,.03]);for(let ct of[-1,1])dt(Z,W,[ct*.09,.28,.26],[.024,.03,.024]),dt(j,X,[ct*.08,-.24,0],[.022,.14,.022]);return C.userData.asas=[-1,1].map(ct=>{let mt=new Ke;return mt.position.set(ct*.17,.05,0),C.add(mt),dt(Z,V,[ct*.14,0,-.02],[.17,.04,.15],[0,0,0],mt),mt}),C.scale.setScalar(1.45),C.visible=!1,e.add(C),C},N=(C,dt,ct)=>C.userData.asas.forEach((mt,nt)=>{mt.rotation.z=(nt?1:-1)*Math.sin(dt*ct)*.9}),D=[...Array(12)].map(st),F=[...Array(8)].map(()=>{let C=st();return C.userData.t=9,C}),k=0,it=[...Array(36)].map(()=>{let C=new ee(new Sn(.2,.08),new Be({color:"#fff8ea",side:sn}));return C.visible=!1,C.userData={t:9,v:[0,0,0]},e.add(C),C}),et=0,rt=[...Array(3)].map(()=>{let C=new ee(new bs(.8,1,56).rotateX(-Math.PI/2),new Be({color:"#fff3c0",transparent:!0,depthWrite:!1}));return C.visible=!1,C.userData.t=9,e.add(C),C}),vt=0,xt=300,At=new Qs(new Sn(.17,.11),new Be({side:sn}),xt),A=[...Array(xt)].map(()=>({t:99})),at=["#ff3b4d","#ffc72c","#6a3fff","#00bfff","#7ccf1c","#ffffff"];At.frustumCulled=!1,At.visible=!1;for(let C=0;C<xt;C++)At.setColorAt(C,ur(at[C%6]));e.add(At);let K=360,ht=new Float32Array(K*3).fill(-999),Q=new Float32Array(K*3),Rt=new Se;Rt.setAttribute("position",new fe(ht,3)),Rt.setAttribute("color",new fe(Q,3));let bt=new Ma(Rt,new tr({size:.8,vertexColors:!0,transparent:!0,depthWrite:!1,blending:Qr,fog:!1}));bt.frustumCulled=!1,e.add(bt);let T=[...Array(K)].map(()=>[0,0,0]),M=Array(6).fill(9),B=0,lt=3,ut=0,ft=()=>{let C=B++%6,dt=ur(at[Math.random()*5|0]),ct=(Math.random()-.5)*80,mt=14+Math.random()*16,nt=-70-Math.random()*25;M[C]=0;for(let $=C*60;$<C*60+60;$++){let _t=Math.random()*6.283,Pt=Math.acos(2*Math.random()-1),Gt=8+Math.random()*2;T[$]=[Math.sin(Pt)*Math.cos(_t)*Gt,Math.cos(Pt)*Gt,Math.sin(Pt)*Math.sin(_t)*Gt],ht.set([ct,mt,nt],$*3),Q.set([dt.r*1.8,dt.g*1.8,dt.b*1.8],$*3)}Rt.attributes.color.needsUpdate=!0},It=new vs,Et=new an,Ct=new I,zt=new I,Bt=0;return{sunDir:n,cor:{con:1.06,sat:1.16,som:[.98,.94,1.07],luz:[1.03,1,.98]},sol:{cor:ur("#ffe9cf"),vol:0,esp:0},treme(C){Bt=Math.max(Bt,C)},get trem(){return Bt},festa(C){ut=C},penas(C){let dt=F[k++%8];dt.position.set(C.x,Math.max(C.y,.36),C.z),Object.assign(dt.userData,{t:0,vy:2,a:Math.random()*6.28,f:Math.random()*9});for(let ct=0;ct<9;ct++){let mt=it[et++%36];mt.position.set(C.x,C.y,C.z),mt.userData.t=Math.random()*.2,mt.userData.v=[(Math.random()-.5)*7,Math.random()*4,(Math.random()-.5)*7]}},onda(C,dt,ct){let mt=rt[vt++%3];mt.position.set(C,.04,dt),mt.userData.t=0,mt.userData.r=ct},confete(C,dt){At.visible=!0,A.forEach((ct,mt)=>{ct.t=-Math.random()*.5,ct.p=[C+(Math.random()-.5)*6,1.5,dt+(Math.random()-.5)*5],ct.v=[(Math.random()-.5)*11,8+Math.random()*7,(Math.random()-.5)*9],ct.r=Math.random()*9})},update(C,dt,ct){Bt=Math.max(0,Bt-C*2.4);let mt=ct?ct.galinhas:[];D.forEach((nt,$)=>{let _t=mt[$];nt.visible=!!_t,_t&&(nt.position.set(_t.x,_t.y,_t.z),nt.rotation.set(Math.sin(_t.t*9)*.5,Math.atan2(_t.vx,_t.vz),Math.sin(_t.t*13)*.5),N(nt,dt,38))});for(let nt of F){let $=nt.userData;if($.t+=C,nt.visible=$.t<4&&nt.position.y>-14,!nt.visible)continue;let _t=Math.abs(nt.position.x)<l&&Math.abs(nt.position.z)<h;$.vy-=(_t?12:5)*C,nt.position.x+=Math.sin($.a)*3.6*C,nt.position.z+=Math.cos($.a)*3.6*C,nt.position.y+=$.vy*C,_t&&nt.position.y<.36&&nt.position.y>-.4&&(nt.position.y=.36,$.vy=1.3,$.a+=Math.sin(dt*5+$.f)*2.4*C),nt.rotation.set(0,$.a,Math.sin(dt*22)*.16),N(nt,dt,_t?26:45)}for(let nt of it){let $=nt.userData;if($.t+=C,nt.visible=$.t<1.3,nt.visible){let _t=Math.exp(-2.6*C);$.v[0]*=_t,$.v[2]*=_t,$.v[1]=$.v[1]*_t-1.6*C,nt.position.x+=($.v[0]+Math.sin($.t*8)*.5)*C,nt.position.y+=$.v[1]*C,nt.position.z+=$.v[2]*C,nt.rotation.set($.t*5,$.t*3,$.t*4),nt.scale.setScalar(1.3-$.t)}}for(let nt of rt){let $=nt.userData;$.t+=C;let _t=$.t/.5;nt.visible=_t<1,_t<1&&(nt.scale.setScalar(.4+$.r*(1-(1-_t)*(1-_t))),nt.material.opacity=(1-_t)*.85)}if(ut=Math.max(0,ut-C),lt-=C,lt<0&&(ft(),lt=ut>0?.35:3+Math.random()*4),M.forEach((nt,$)=>{if(nt>2.2)return;M[$]+=C;let _t=Math.exp(-1.4*C);for(let Pt=$*60;Pt<$*60+60;Pt++){let Gt=T[Pt];if(Gt[0]*=_t,Gt[1]=Gt[1]*_t-2.2*C,Gt[2]*=_t,ht[Pt*3]+=Gt[0]*C,ht[Pt*3+1]+=Gt[1]*C,ht[Pt*3+2]+=Gt[2]*C,M[$]>1.2){let Wt=Math.exp(-3*C);Q[Pt*3]*=Wt,Q[Pt*3+1]*=Wt,Q[Pt*3+2]*=Wt}}if(M[$]>2.2)for(let Pt=$*60;Pt<$*60+60;Pt++)ht[Pt*3+1]=-999}),Rt.attributes.position.needsUpdate=Rt.attributes.color.needsUpdate=!0,At.visible){let nt=!1;A.forEach(($,_t)=>{$.t+=C;let Pt=$.t;if(Pt>0&&Pt<5){nt=!0;let Gt=1-Math.exp(-Pt*1.5);zt.set($.p[0]+$.v[0]*Gt*.67,$.p[1]+$.v[1]*Gt*.67-Pt*1.4,$.p[2]+$.v[2]*Gt*.67),It.set(Pt*5+$.r,Pt*3+$.r,0),Ct.setScalar(1)}else Ct.setScalar(0),nt=nt||Pt<=0;R.compose(zt,Et.setFromEuler(It),Ct),At.setMatrixAt(_t,R)}),At.instanceMatrix.needsUpdate=!0,nt||(At.visible=!1)}}}}var $n=(s=0,t=0,e=0)=>new I(s,t,e),Bu=$n(0,1,0),ku=(s,t,e)=>s<t?t:s>e?e:s,Cs=1.06,il={},$a=s=>s+"-leve";function qx(s){if(il[s])return il[s];let t=Di[$a(s)]||Di[s],e=t.tor,n=e.attributes.position.array,i=e.attributes.cor.array,r=e.index.array,o=[],a=h=>{let u={},d=null;for(let m=0;m<n.length/3;m++)if(h(n[m*3+1],n[m*3+2])){let g=[0,1,2].map(p=>i[m*4+p]>>4).join(),x=u[g]||(u[g]=[0,0,0,0]);x[0]++;for(let p=0;p<3;p++)x[p+1]+=i[m*4+p];(!d||x[0]>d[0])&&(d=x)}return d?new Nt().setRGB(d[1]/d[0]/255,d[2]/d[0]/255,d[3]/d[0]/255,me):new Nt("#2a2440")};for(let h=0;h<r.length;h+=3){let u=(n[r[h]*3+1]+n[r[h+1]*3+1]+n[r[h+2]*3+1])/3;!((n[r[h]*3+2]+n[r[h+1]*3+2]+n[r[h+2]*3+2])/3>.12&&u<.17)&&u>-.14&&o.push(r[h],r[h+1],r[h+2])}let c=e.clone();c.setIndex(o);let l=h=>{let u=t[h].attributes.position.array,d=$n(),m=0;for(let g=0;g<u.length;g+=3)u[g+2]>.46&&(d.x+=u[g],d.y+=u[g+1],d.z+=u[g+2],m++);return d.multiplyScalar(1/Math.max(1,m))};return il[s]={G:t,tor:c,calca:a((h,u)=>u>.16&&u<.42&&h<.17),bota:a((h,u)=>u>.56&&h<.17),mL:l("aL"),mR:l("aR")}}var Xx=(()=>{let s=new ir;for(let t=0;t<10;t++){let e=t/10*Math.PI*2+Math.PI/2,n=t%2?.038:.085;s[t?"lineTo":"moveTo"](Math.cos(e)*n,Math.sin(e)*n)}return new Ca(s,{depth:.02,bevelEnabled:!1})})(),Yx=new Be({color:new Nt("#ffd23c").multiplyScalar(1.6)});function Hu(s){let t=qx(s),e=t.G,n=el(!1),i=el(!0),r=new Ke,o=new En({color:t.calca,roughness:.75}),a=new En({color:t.bota,roughness:.5}),c=(G,W,Z,j=n)=>{let st=new ee(G||Va,j);return st.castShadow=st.receiveShadow=!0,st.frustumCulled=!1,st.position.set(...Z),W.add(st),st},l=c(t.tor,r,[0,0,0]);l.scale.setScalar(Cs);let h=c(e.head,r,[0,0,0]);h.scale.setScalar(Cs);let u=c(e.olho,h,[0,0,0]),d=c(e.pisca,h,[0,0,0]);e.capa&&c(e.capa,l,[0,.46,-.12],i);let m=[[e.aL,t.mL,1,ve],[e.aR,t.mR,-1,on]].map(([G,W,Z,j])=>({o:c(G,l,[Z*.215,.38,.02]),om:$n(Z*.215,.38,.02),h:W.clone().normalize(),L:W.length(),k:j}));c(new Ln(1,24,16),l,[0,-.03,0],o).scale.set(.225,.16,.19),c(new Pa(.2,.036,10,32).rotateX(Math.PI/2).scale(1,1,.84),l,[0,.035,0],a);let x=G=>{let W=new wa(G,1,6,14);return W.userData.r=G,W},p=[[1,zi],[-1,Ni]].map(([G,W])=>({s:G,k:W,a:c(x(.09),r,[0,0,0],o),b:c(x(.078),r,[0,0,0],o),p:c(new Ln(1,20,14),r,[0,0,0],a)}));for(let G of p)G.p.scale.set(.1,.072,.165);let f=new Ke;for(let G=0;G<4;G++){let W=new ee(Xx,Yx);W.position.set(Math.cos(G*1.571)*.34,0,Math.sin(G*1.571)*.34),f.add(W)}f.visible=!1,r.add(f);let v=(G,W,Z)=>{let j=Z.clone().sub(W),st=j.length()||.001;G.position.copy(W).addScaledVector(j,.5),G.quaternion.setFromUnitVectors(Bu,j.multiplyScalar(1/st)),G.scale.set(1,st/(1+2*G.geometry.userData.r)*1.18,1)},_=G=>$n(b.p[G].x,b.p[G].y,b.p[G].z),S=$n(0,0,1),P=$n(),R=new Kt,E=new an,z=new an,y=new Ha(150,7),b=null,O=Math.random()*9,q=2,ot=0,L=!0,V=(G,W,Z,j)=>{P.crossVectors(W,Z).normalize();let st=$n().crossVectors(P,W);R.makeBasis(P,W,st),E.setFromRotationMatrix(R),j>=1?G.quaternion.copy(E):G.quaternion.slerp(E,j)};function X(G,W,Z=0){G=Math.min(G,.05),O+=G,b=W;let j=_(St),st=_(Zt),N=_(ke),D=st.clone().sub(j),F=D.length()||.001;D.multiplyScalar(1/F);let k=1-Math.exp(-22*W.firme*G);S.lerp($n(Math.sin(W.rumo),0,Math.cos(W.rumo)),L?1:k),S.addScaledVector(D,-S.dot(D)),S.lengthSq()<.01&&S.set(D.y,-D.x,.1),S.normalize(),L=!1,l.position.copy(j);let it=ku(F/.38,.86,1.14);l.scale.set(Cs/Math.sqrt(it),Cs*it,Cs/Math.sqrt(it)),V(l,D,S,1),l.updateMatrix();let et=j.clone().addScaledVector(D,.51*Cs*it),rt=N.clone().sub(et).normalize(),vt=W.p[ke];y.passo(0,G),h.position.copy(et),V(h,rt,S,1-Math.exp(-26*G));let xt=l.matrix.clone().invert();for(let A of m){let at=_(A.k).applyMatrix4(xt).sub(A.om),K=at.length()||.001;Z>0&&at.set(A.om.x*1.1,1,.12+Math.sin(O*10+A.k)*.12),A.o.quaternion.setFromUnitVectors(A.h,at.normalize()),A.o.scale.setScalar(ku(K/A.L,.82,1.5))}z.copy(l.quaternion);for(let A of p){let at=$n(A.s*.11,-.06,0).applyQuaternion(z).add(j),K=_(A.k),ht=at.distanceTo(K),Q=at.clone().lerp(K,.5);Q.addScaledVector(S,Math.sqrt(Math.max(.003,.3*.3-ht*ht/4))),v(A.a,at,Q),v(A.b,Q,K),A.p.position.copy(K).addScaledVector(S,.055),A.p.position.y-=.03*W.firme;let Rt=W.firme>.5?Bu:K.clone().sub(Q).normalize().negate();V(A.p,Rt,Math.abs(Rt.dot(S))>.95?D:S,.4)}let At=W.apaga>0&&W.vivo;f.visible=At,At&&(f.position.copy(N),f.position.y+=.5,f.rotation.y=O*4.5,f.children.forEach((A,at)=>{A.rotation.y=-O*4.5,A.position.y=Math.sin(O*6+at*2)*.05})),q-=G,q<-.12&&(q=1.6+Math.random()*3.4),d.visible=q<0||W.apaga>0||W.tonto>.1,u.visible=!d.visible,ot=Math.max(0,ot-G*4);for(let A of[n,i]){let at=A.userData.u;at.uT.value=O,at.uFlash.value=ot,at.uV.value=.8}}return{grupo:r,update:X,golpe(){ot=.55},dispose(){[n,i,o,a].forEach(G=>G.dispose()),r.removeFromParent()}}}var Jn={fx:{count:[.3,.77],go:[1.13,1.35],boost:[2.54,1.5],mini1:[4.0999,.85],mini2:[5.0099,.85],mini3:[5.9199,.85],hop:[6.8298,.16],land:[7.0498,.34],bump:[7.4498,.28],hit:[7.7898,1.3],box:[9.1498,.9],roll:[10.1098,1.3],itemready:[11.4698,.75],throw:[12.2798,.34],coco:[12.6798,.42],chinelo:[13.1598,.7],jaca:[13.9198,.5],splash:[14.4798,.7],shield:[15.2398,1.05],shieldbreak:[16.3497,.95],pamonha:[17.3597,1.65],apagao:[19.0697,1.75],frevo:[20.8796,1.3],lap:[22.2396,.95],final:[23.2496,1.45],finish:[24.7595,2.25],click:[27.0695,.06],join:[27.1895,.77],ready:[28.0195,.75],place_up:[28.8295,.26],place_down:[29.1495,.28],_larga:[29.4895,.7],_folego:[30.2495,.6]},laco:{rolar:[30.9695,3.2],aco:[34.4695,2.6],vento:[37.3695,3.6],terra:[41.2695,2.4],raspa:[43.9695,2.2]},marca:.1,musica:{menu:57.6,results:32.54238095238095,orla:60.95238095238095,arraial:59.07691609977324,mata:67.3684126984127,marginal:59.07691609977324},pad:.15,v:"14e8b602"};var Zx="/ladeira/som/",$x=s=>Zx+s+".mp3?v="+Jn.v,Jx={hit:1,boost:.95,go:.95,final:.85,finish:.9,pamonha:.95,apagao:.9,roll:.6,click:.6,hop:.7,place_up:.7,place_down:.6},sl={hit:[.4,.35],boost:[.6,.45],go:[.5,.5],count:[.7,.3],final:[.4,1],finish:[.35,1.5],pamonha:[.45,.8],apagao:[.35,1.1],shieldbreak:[.6,.3]},Kx={count:1,go:1,final:1,finish:1,lap:1,frevo:1,join:1,ready:1,place_up:1,place_down:1},jx=.44,Qx=.9,t_=.72,e_=14,n_=4,In=(s,t,e)=>s<t?t:s>e?e:s,Ps=(s,t)=>typeof s=="number"&&s===s?s:t;function Vu(s={}){let t=typeof window!="undefined"&&(window.AudioContext||window.webkitAudioContext),e=null,n=!1,i,r,o,a,c,l,h=.9,u=null,d=0,m=null,g=null,x=!1,p=0,f=0,v=1,_=[],S=[],P={},R=[],E=()=>e.currentTime,z=()=>!!e&&e.state==="running",y=(N,D)=>{let F=e.createGain();return F.gain.value=D,F.connect(N),F},b=()=>{let N=st.ready?"running":"blocked";if(N!==b.s){b.s=N;for(let D of _)try{D(N)}catch(F){}}};function O(){if(e)return!0;if(n)return!1;try{e=s.ctx||new t,i=e.createGain(),i.gain.value=h;let N=e.createDynamicsCompressor();N.threshold.value=-9,N.knee.value=8,N.ratio.value=6,N.attack.value=.004,N.release.value=.18,r=y(e.destination,.7),i.connect(N),N.connect(r),a=y(i,1),o=y(a,jx),c=y(i,Qx),l=y(i,t_),e.onstatechange=()=>{b(),z()&&L()}}catch(N){return n=!0,e=null,!1}return q("fx",N=>{u=N;let D=N.getChannelData(0),F=Math.min(D.length,N.sampleRate*.28|0),k=0,it=0;for(let et=0;et<F;et++)Math.abs(D[et])>it&&(it=Math.abs(D[et]),k=et);d=it>.1?k/N.sampleRate-Jn.marca:0}),!0}function q(N,D,F,k=0){let it=()=>{k<2?setTimeout(()=>q(N,D,F,k+1),3e3*(k+1)):F&&F()};try{let et=new XMLHttpRequest;et.open("GET",$x(N)),et.responseType="arraybuffer",et.onerror=it,et.onload=()=>{if(et.status!==200||!et.response)return it();let rt;try{rt=e.decodeAudioData(et.response,D,it)}catch(vt){return it()}rt&&rt.catch&&rt.catch(()=>{})},et.send()}catch(et){it()}}function ot(N){if(!g)return;let D=g;g=null,D.g.gain.cancelScheduledValues(E()),D.g.gain.setTargetAtTime(0,E(),N/3);try{D.s.stop(E()+N*1.6)}catch(F){}D.s.onended=()=>{D.s.disconnect(),D.g.disconnect(),D.s.buffer=null}}function L(){if(!e||g&&g.id===m)return;ot(.6);let N=m;if(!N||!Jn.musica[N]||L.busy===N)return;let D=++p;L.busy=N,q(N,F=>{if(D!==p||(L.busy=null,m!==N))return;let k=e.createBufferSource(),it=y(o,0),et=Jn.pad,rt=E()+.03;k.buffer=F,k.loop=!0,k.loopStart=et,k.loopEnd=et+Jn.musica[N],k.playbackRate.value=x?1.1:1,k.connect(it),it.gain.setValueAtTime(0,rt),it.gain.linearRampToValueAtTime(1,rt+.12),k.start(rt,et),g={id:N,s:k,g:it}},()=>{D===p&&(L.busy=null)})}function V(N,D){let F=E();if(F<f&&N>v)return;v=N,f=F+D;let k=a.gain;k.cancelScheduledValues(F),k.setTargetAtTime(N,F,.02),k.setTargetAtTime(1,F+D,.22)}function X(N,D,F,k){let it=Jn.fx[N];if(!u||!it)return;let et=E();if(P[N]!==void 0&&et-P[N]<.06)return;if(P[N]=et,S.length>=e_){let A=S.shift();A.g.gain.setTargetAtTime(0,et,.015);try{A.s.stop(et+.08)}catch(at){}}let rt=e.createBufferSource(),vt=y(c,D);rt.buffer=u,rt.playbackRate.value=k;let xt=rt;F&&e.createStereoPanner&&(xt=e.createStereoPanner(),xt.pan.value=In(F,-1,1),rt.connect(xt)),xt.connect(vt),rt.start(et,it[0]+d,it[1]);let At={s:rt,g:vt};S.push(At),rt.onended=()=>{let A=S.indexOf(At);A>=0&&S.splice(A,1),rt.disconnect(),xt!==rt&&xt.disconnect(),vt.disconnect()}}function G(N,D,F,k,it,et){let rt=N.l[D],vt=E();if(!rt){if(F<.004)return;let xt=Jn.laco[D];rt=N.l[D]={s:e.createBufferSource(),g:y(D==="raspa"?N.p:N.f,0),quiet:0},rt.s.buffer=u,rt.s.loop=!0,rt.s.loopStart=xt[0]+.06+d,rt.s.loopEnd=rt.s.loopStart+xt[1],rt.s.playbackRate.value=k,rt.s.connect(rt.g),rt.s.start(vt,rt.s.loopStart+xt[1]*(et*.29%1))}rt.g.gain.setTargetAtTime(F,vt,it),rt.s.playbackRate.setTargetAtTime(k,vt,.07),F>=.004?rt.quiet=0:rt.quiet?vt-rt.quiet>1.5&&(W(rt,0),N.l[D]=null):rt.quiet=vt}function W(N,D){try{N.s.stop(E()+D)}catch(F){}N.s.onended=()=>{N.s.disconnect(),N.g.disconnect()}}function Z(N,D){let F=R[N];if(!D){if(!F)return;R[N]=null,F.p.gain.cancelScheduledValues(E()),F.p.gain.setTargetAtTime(0,E(),.07);for(let lt in F.l)F.l[lt]&&W(F.l[lt],.5);setTimeout(()=>{F.p.disconnect(),F.f.disconnect()},700);return}if(!u||!z())return;let k=E(),it=In(Ps(D.speedN,0),0,1.6),et=Math.min(1,it),rt=0;for(let lt of R)lt&&rt++;if(!F){if(rt>=n_)return;rt++,F=R[N]={p:y(l,1),f:e.createBiquadFilter(),l:{},at:0,v:it,acc:0,air:!1,go:0,br:0,still:it<.05},F.f.type="lowpass",F.f.Q.value=.4,F.f.frequency.value=600,F.f.connect(F.p)}let vt=k-F.at;if(vt<.045)return;F.at=k;let xt=vt<.5?(it-F.v)/vt:0;F.acc+=(In(xt*2.2,-1,1)-F.acc)*.3;let At=D.throttle===void 0?F.acc>.08?1:0:In(D.throttle,0,1),A=In(Math.max(0,F.acc)*.75+At*.25*(1-et),0,1),at=Math.pow(rt,-.6),K=In(D.level|0,0,3),ht=In(Ps(D.slope,0),-1,1),Q=!!D.air,Rt=!!D.off&&!Q;it<.04?F.still=!0:F.still&&it>.06&&At>.3&&(F.still=!1,k-F.go>2.5&&(F.go=k,X("_larga",.75*at,0,.97+Math.random()*.06))),F.v<.72&&it>=.72&&k-F.br>4&&!Q&&(F.br=k,X("_folego",.6*at,0,1)),F.v=it;let bt=Q||it<.015?0:(.2+.55*Math.pow(et,.6)+.22*A)*(Rt?.45:1)*at,T=Q||Rt?0:(Math.pow(et,1.5)*.5+A*.14)*(D.boost?1.15:1)*at,M=.55+.85*Math.pow(et,.85)+Math.max(0,it-1)*.35+A*.1+(D.boost?.12:0)+N*.017,B=Q?.03:.07;G(F,"rolar",bt,M,B,N),G(F,"aco",T,M*.98,B,N),G(F,"terra",Rt?(.18+1*Math.min(1,et*1.4))*at*(it<.03?0:1):0,.7+.45*et,.04,N),G(F,"vento",(et*et*.3+(D.boost?.28:0)+(Q?.16+.2*et:0)+Math.max(0,-ht)*et*.1)*at,.7+.5*et+(D.boost?.2:0)+(Q?.12:0),.1,N),G(F,"raspa",D.drift&&!Q?(.42+.07*K)*(Rt?.5:1)*at:0,[.88,1,1.14,1.3][K]+et*.06,.05,N),F.f.frequency.setTargetAtTime(In(650+4200*Math.pow(et,1.4)+A*900+(D.boost?2200:0)+(Q?900:0),500,8500),k,.08)}function j(){if(O()){if(e.state!=="running"&&e.resume)try{let N=e.resume();N&&N.then&&N.then(b,()=>{})}catch(N){}b(),L()}}let st={unlock:j,tryUnlock:j,music(N){N=N||null,!(N===m&&(g||!e||L.busy===N))&&(m=N,x=!1,L.busy!==N&&(p++,L.busy=null),e&&L())},finalLap(N){x=!!N,g&&g.s.playbackRate.setTargetAtTime(x?1.1:1,E(),.25)},sfx(N,D={}){if(!z()||N[0]==="_")return;let F=In(Ps(D.vol,1),0,1.5);X(N,F*(Jx[N]||.8),Ps(D.pan,0),Ps(D.rate,1)*(Kx[N]?1:.955+Math.random()*.09)),sl[N]&&F>.35&&u&&V(1-(1-sl[N][0])*Math.min(1,F),sl[N][1])},engine:Z,setVolume(N){h=In(Ps(N,.9),0,1),e&&i.gain.setTargetAtTime(h,E(),.03)},onState(N){return _.push(N),()=>{let D=_.indexOf(N);D>=0&&_.splice(D,1)}},get ready(){return z()},get blocked(){return!n&&!!(t||s.ctx)&&!z()},get _dbg(){return{ctx:e,out:r,duck:a,fx:!!u,off:d,live:S.length,cur:g&&g.id,eng:R.map(N=>N&&Object.keys(N.l).filter(D=>N.l[D]))}},_names:Object.keys(Jn.fx).filter(N=>N[0]!=="_")};return st}function Gu(){let s=window.AudioContext||window.webkitAudioContext,t=new s,e=Vu({ctx:t}),n=t.createGain();n.gain.value=.85,n.connect(t.destination);let i=t.sampleRate,r=t.createBuffer(1,i*2,i),o=r.getChannelData(0);for(let d=0;d<o.length;d++)o[d]=Math.random()*2-1;let a=()=>t.state==="running",c=(d,m=n)=>{let g=t.createGain();return g.gain.value=d,g.connect(m),g},l=()=>.92+Math.random()*.16,h=(d,m,g,x="sine",p=1,f=0)=>{let v=t.currentTime+f,_=t.createOscillator(),S=c(0);_.type=x,_.frequency.setValueAtTime(d,v),_.frequency.exponentialRampToValueAtTime(d*p,v+m),S.gain.setValueAtTime(0,t.currentTime),S.gain.setValueAtTime(g,v),S.gain.exponentialRampToValueAtTime(8e-4,v+m),_.connect(S),_.start(v),_.stop(v+m+.02)},u=(d,m,g,x,p="bandpass")=>{let f=t.currentTime,v=t.createBufferSource(),_=t.createBiquadFilter(),S=c(0);v.buffer=r,_.type=p,_.frequency.value=d,_.Q.value=m,S.gain.setValueAtTime(x,f),S.gain.exponentialRampToValueAtTime(8e-4,f+g),v.connect(_),_.connect(S),v.start(f,Math.random()),v.stop(f+g+.02)};return{destrava(){e.unlock()},musica(d){e.music(d)},vinheta(d,m){e.sfx(d,m)},bip(){a()&&h(990,.1,.22,"square")},pisao(){a()&&(h(85,.55,1,"sine",.35),u(260,.6,.4,.9),u(1200,.7,.12,.4))},rodopio(){a()&&u(520*l(),1.6,.26,.5)},tonto(){a()&&[0,.16,.32,.48].forEach((d,m)=>h(760-m*90,.2,.22,"triangle",m%2?1.3:.7,d))},passo(){a()&&(h(62,.16,.5,"sine",.5),u(180,.7,.08,.25))},galinha(d=1){if(!a())return;let m=520+Math.random()*120;[0,.1,.2].forEach((g,x)=>h(m*(x===2?1.7:1),x===2?.26:.07,(x===2?.3:.2)*d,"sawtooth",x===2?.7:1.25,g))},tombo(){a()&&(h(330,.7,.35,"triangle",.25),setTimeout(()=>{h(70,.6,1,"sine",.4),u(300,.6,.45,.9)},420))},cresce(){a()&&[130,164,196,261,329].forEach((d,m)=>h(d,.35,.28,"square",1.5,m*.1))},ganha(){a()&&[392,523,659,784,1047].forEach((d,m)=>{h(d,.3,.2,"triangle",1,m*.09),h(d/2,.3,.16,"square",1,m*.09)})},vento(){a()&&u(1100*l(),1.4,.13,.16)},soco(d){a()&&(h(190*l(),.16,.75,"sine",.35),u(900*l(),.7,.09,.5+d*.3),u(2800,.8,.03,.3))},ko(){a()&&(h(120,.4,.9,"sine",.3),u(500,.5,.3,.6),[0,.09,.18].forEach((d,m)=>h(1500-m*260,.16,.12,"triangle",.8,d)))},pulo(){a()&&h(260*l(),.14,.2,"triangle",1.9)},pega(){a()&&(h(420*l(),.06,.18,"square",.7),u(1500,1,.05,.2))},cai(){a()&&h(900,.75,.3,"triangle",.16)},joga(){a()&&(u(700,1,.3,.4),h(300,.25,.3,"triangle",2.1))},placa(){a()&&[0,.22,.44,.66].forEach(d=>h(880,.13,.2,"square",1,d))},placada(){a()&&(h(310,.7,.5,"triangle",.96),h(473,.5,.3,"triangle",.97),u(1900,.6,.2,.7))},get pronto(){return a()}}}var no=new URLSearchParams(location.search),cn=(s,t,e)=>s<t?t:s>e?e:s,ao=(s,t,e)=>new I(s,t,e),Is=s=>String(s).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),fl=["#ff3b4d","#38b6ff","#a4e33c","#ffc72c","#ff7ad9","#a884ff","#ff9a3c","#3fe0c0","#ffffff","#d9a066"],Yu=10,i_=document.getElementById("gl"),Ae=new Js({canvas:i_,antialias:!1,powerPreference:"high-performance"});Ae.toneMapping=Wc;Ae.toneMappingExposure=1.05;Ae.setPixelRatio(1);Ae.autoClear=!1;jc();Ae.shadowMap.enabled=!0;Ae.shadowMap.type=za;var Qa=new ka(Ae),io=new Yn,Bi=Lu(),ne=Gu(),we=new Ne(30,16/9,1,420),ui=ao(0,1,0),Ja=26,fi=2,pr=1080,Dn=2,wn=2,Ve=null,ye=new Map,de="sala",pt=null,jt=[],di=[],mn=0,_r=0,dl=0,Ka=0,s_=null,xr=cn(+(localStorage.getItem("gi_total")||5),3,Yu),r_=()=>{let s=new Set([...ye.values()].map(t=>t.char));return(As.find(t=>!s.has(t.id))||As[0]).id},Zu=document.getElementById("ui");Zu.innerHTML=`<div class="sala"><div class="tit"><b>Gigante!</b><small>Derrubem o gigante do pr\xE9dio</small></div><div class="ent"><h2>Aponte a c\xE2mera</h2><div class="qr"></div><p class="url"></p><div class="cod"></div></div><div class="nv"></div><div class="pes"></div><div class="rod">Enter: jogar \xB7 setas: completar com rob\xF4s \xB7 Esc: voltar ao menu</div></div>
<div class="jg"><div class="nms"></div><div class="topo"><img alt=""><div><b></b><span class="bar"><i></i></span><small>Cansa\xE7o: quanto mais cheio, mais longe ele voa</small></div><em></em></div><div class="pls"></div><div class="gr"></div></div><div class="fim"></div><div class="esp">Fermentando o gigante\u2026</div>`;var Re=s=>Zu.querySelector(s),pl=s=>{Re(".sala").classList.toggle("on",s==="sala"),Re(".jg").classList.toggle("on",s==="jogo"),Re(".fim").classList.toggle("on",s==="fim")},$u=()=>Math.max(3,xr,ye.size);function ki(){let s=$u(),t=s-ye.size;Re(".nv").innerHTML=`<span>\u2039</span><b>${t>0?s+" na partida":"Sem rob\xF4s"}</b><span>\u203A</span><small>${t<=0?ye.size+" pessoas":t===1?"1 rob\xF4 completa":t+" rob\xF4s completam"}${ye.size<3?" (m\xEDnimo de 3)":""}</small>`,Re(".pes").classList.toggle("mt",ye.size>8),Re(".pes").innerHTML=ye.size?[...ye.values()].map((e,n)=>`<div class="ps ${e.on?"":"off"}" style="border-color:${fl[n%10]}"><img src="${Ga(e.char)}"><b>${Is(e.name)}</b></div>`).join(""):'<div class="vaz">Entre pelo celular, de 1 a 10 pessoas. Toda rodada algu\xE9m vira gigante: ele tenta jogar todo mundo do pr\xE9dio, e a turma tenta jogar ele.</div>'}var ll="";function Ju(){if(!pt)return;let s=pt.b.map((t,e)=>[e===pt.gig,t.vidas,t.pts,t.fora].join()).join("|");s!==ll&&(ll=s,Re(".pls").classList.toggle("mt",jt.length>7),Re(".pls").innerHTML=jt.map((t,e)=>{let n=pt.b[e],i=e===pt.gig;return`<div class="pl ${i?"gi":n.vidas<=0?"fo":""}" style="--c:${t.cor}"><img src="${Ga(t.char,1)}"><div><b>${Is(t.nome)}</b><span>${i?"Gigante":"\u2665".repeat(n.vidas)+"<s>"+"\u2665".repeat(Za-n.vidas)+"</s>"}</span></div><em>${n.pts}</em></div>`}).join(""))}function a_(){let s=pt.g,t=jt[pt.gig],e=Re(".topo");e.dataset.i!==String(pt.gig)&&(e.dataset.i=pt.gig,e.querySelector("img").src=Ga(t.char),e.querySelector("b").textContent=t.nome),e.querySelector("i").style.width=(pt.cansa*100).toFixed(0)+"%",e.classList.toggle("quente",pt.cansa>.7);let n=pt.girando>0?"Rodopio!":pt.zonzo>0?"Tonto: controle invertido. Batam nele!":"Cansa\xE7o: quanto mais cheio, mais longe ele voa",i=e.querySelector("small");i.textContent!==n&&(i.textContent=n,i.className=pt.girando>0||pt.zonzo>0?"av":"");let r=Math.ceil(pt.relogio),o=`${r/60|0}:${String(r%60).padStart(2,"0")}`,a=e.querySelector("em");a.textContent!==o&&(a.textContent=o,a.className=r<=10?"fimzinho":"")}var mr=(s,t="",e="")=>{Re(".gr").innerHTML=s?`<div class="${e}"><b>${s}</b>${t?`<small>${t}</small>`:""}</div>`:""},Ku=[];function o_(){Re(".nms").innerHTML=jt.map(s=>`<div style="--c:${s.cor}" class="${s.pid?"":"rb"}">${Is(s.nome)}</div>`).join(""),Ku=[...Re(".nms").children]}var Ds="",ju=s=>{let t=pt.b[s];return s===pt.gig?"gigante":t.fora||t.vidas<=0?"fora":pt.presa&&pt.presa.b===t?"preso":"pequeno"},c_=s=>{if(Ds)return Ds;let t=ju(s);return pt.fase==="abre"?t==="gigante"?"Voc\xEA \xE9 o gigante! Gire o direcional para rodopiar":`${jt[pt.gig].nome} \xE9 o gigante!`:t==="fora"?"Jogue galinha para atrapalhar o gigante":t==="preso"?"Aperte r\xE1pido para escapar!":t==="gigante"?pt.girando>0?"Continue girando!":pt.zonzo>0?"Tonto! Controle invertido":"":""},Us=()=>ye.forEach((s,t)=>{if(t==="kb")return;let e=de==="sala"?-1:jt.findIndex(i=>i.pid===t),n=e>=0;Bi.send(t,{k:"state",fase:de==="sala"?"sala":"jogo",msg:n?c_(e):"",gente:[...ye.entries()].map(([i,r])=>({pid:i,char:r.char})),you:{char:s.char,cor:n?jt[e].cor:fl[0],joga:n,papel:n?ju(e):"",rec:n&&e===pt.gig?{p:+Math.max(0,pt.pisa).toFixed(2),a:+Math.max(0,pt.g.semPega-pt.t).toFixed(2)}:null,giro:n&&e===pt.gig?pt.zonzo>0?2:pt.girando>0?1:pt.t>pt.semGiro?3:0:0,vidas:n?Math.max(0,pt.b[e].vidas):0,pts:n?pt.b[e].pts:0}})}),Tn=(s,t)=>{let e=jt[s];e&&e.pid&&e.pid!=="kb"&&Bi.send(e.pid,{k:"fx",t})};function ml(s,t){let e=ye.get(s);e||(e={name:t,char:r_(),on:!0},ye.set(s,e),ne.vinheta("join")),e.name=t,e.n=-1,e.s=e.p=e.g=null,gl(),ki(),Us()}function Qu(s){ye.delete(s);let t=jt.findIndex(e=>e.pid===s);t>=0&&pt&&(jt[t]={...jt[t],pid:null},pt.b[t].bot=!0),ki(),Us()}Bi.on("room",s=>{s_=s,Re(".qr").innerHTML=s.qr,Re(".url").textContent=s.urls[0].replace(/^https?:\/\//,""),Re(".cod").innerHTML=[...s.code].map(t=>`<b>${t}</b>`).join("")});Bi.on("join",s=>ml(s.pid,s.name));Bi.on("leave",s=>Qu(s.pid));Bi.on("conn",s=>{let t=ye.get(s.pid);t&&(t.on=s.on,s.on||l_(s.pid),ki())});var l_=s=>{let t=jt.findIndex(e=>e.pid===s);t>=0&&pt&&Object.assign(pt.b[t].c,{x:0,z:0,agarra:0})};Bi.on("msg",(s,t)=>{let e=ye.get(s);if(e)if(t.k==="c"){if(!(t.n>e.n))return;e.n=t.n;let n=cn(+t.x||0,-1,1),i=cn(+t.y||0,-1,1),r=t.s|0,o=t.p|0,a=de==="jogo"?jt.findIndex(c=>c.pid===s):-1;if(a>=0&&pt){let c=pt.b[a];c.c.x=n,c.c.z=i,c.c.agarra=t.a?1:0,e.g!==null&&e.g!==void 0&&(t.g|0)>e.g&&(c.toqueA=1),e.s!==null&&r>e.s&&(c.soco=.22),e.p!==null&&o>e.p&&(c.pulo=.16)}e.s=r,e.p=o,e.g=t.g|0}else t.k==="char"?As.some(n=>n.id===t.id)&&![...ye.entries()].some(([n,i])=>n!==s&&i.char===t.id)&&(e.char=t.id,ne.vinheta("click"),gl(),ki(),Us()):t.k==="comecar"&&de==="sala"&&xl()});var tf=s=>zu(s),rl=null;function gl(){let s=[...new Set([...ye.values()].map(t=>t.char))].filter(t=>!tf(t));s.length&&!rl&&(rl=tl($a(s[0])).catch(()=>new Promise(t=>setTimeout(t,1200))).then(()=>{rl=null,gl()}))}async function xl(){if(de==="jogo"||Ka)return;Ka=1,ye.size||ml("kb","Voc\xEA");let s=[...ye.entries()].map(([i,r])=>({pid:i,nome:r.name,char:r.char})),t=new Set(s.map(i=>i.char)),e=As.filter(i=>!t.has(i.id)).sort(()=>Math.random()-.5),n=$u();for(;s.length<n;){let i=e.pop();s.push({pid:null,nome:i.name,char:i.id})}s.forEach((i,r)=>{i.cor=fl[r]}),Re(".esp").style.display="block",ne.musica(null);try{await Promise.all(s.map(async i=>{for(let r=0;r<3&&!tf(i.char);r++)await tl($a(i.char)).catch(o=>{if(r>1)throw o})}))}catch(i){Ka=0,Re(".esp").style.display="none";return}Ka=0,Re(".esp").style.display="none",jt=s,di.forEach(i=>i.dispose()),di=jt.map(i=>{let r=Hu(i.char);return u_(r,i.cor),io.add(r.grupo),r}),de="jogo",_r=0,o_(),pt=new Ya(jt.map(i=>({bot:!i.pid})),(i,r)=>so.push([i,r])),Ju(),pl("jogo"),ne.musica("arraial"),S_()}var h_=new bs(.36,.47,36).rotateX(-Math.PI/2);function u_(s,t){s.aro=new ee(h_,new Be({color:t,transparent:!0,opacity:.85,depthWrite:!1})),s.grupo.add(s.aro)}var so=[];function f_(){let s=0;for(;so.length;){let[t,e]=so.shift(),n=i=>Is(jt[i].nome);if(t==="rodada")s=1,Ds="",ll="",di.forEach((i,r)=>i.grupo.scale.setScalar(1)),ro=0,ef=e.quem,mr(n(e.quem),`\xE9 o gigante \xB7 rodada ${e.n} de ${e.de}`,"ab"),ne.cresce();else if(t==="luta"){s=1,mr("Valendo!","","go");let i=pt;setTimeout(()=>{pt===i&&pt.fase==="luta"&&mr("")},900),ne.vinheta("go")}else if(t==="gesto")ne.vento();else if(t==="pulo")ne.pulo(),e.quem===pt.gig&&(s=1);else if(t==="agarrou")s=1,ne.pega(),Tn(e.em,"pegaram");else if(t==="grudou"||t==="pendurou")ne.pega();else if(t==="jogou")s=1,ne.joga();else if(t==="escapou")s=1;else if(t==="soco")ne.soco(e.forte?1:.5),di[e.quem].golpe(),Tn(e.quem,"bateu"),Tn(e.de,"bateu"),ja(e,e.forte?"POU!":"PAF!",e.forte?1.1:.8);else if(t==="apanha")ne.soco(1),di[e.quem].golpe(),Tn(e.quem,e.ko?"ko":"apanhou"),Tn(pt.gig,"bateu"),ja(e,e.ko?"KO!":"PLAFT!",e.ko?1.6:1.3),Ve.treme(.3);else if(t==="pisao")ne.pisao(),Ve.treme(1),Ve.onda(e.x,e.z,2.9);else if(t==="girou")s=1,ne.vinheta("go"),Tn(e.quem,"venceu"),ol=0;else if(t==="zonzo")s=1,ne.tonto(),Tn(e.quem,"ko");else if(t==="passou")s=1;else if(t==="tombo")ne.tombo(),Ve.treme(.6),ja(e,"CAIU!",1.9),_r=.35,Tn(pt.gig,"ko");else if(t==="perdeu")s=1,e.como==="queda"?ne.cai():ne.ko(),Tn(e.quem,"ko");else if(t==="voltou"||t==="saiu")s=1;else if(t==="atirou")ne.galinha(.5);else if(t==="galinha")Ve.penas(e),e.quem!==null&&(ne.galinha(),Tn(pt.gig,"bateu"),ja(e,"C\xD3\xD3\xD3!",1.1));else if(t==="conta")ne.bip();else if(t==="ponto"){s=1;let i=e.como==="gigante";_r=1,ne.ganha(),Ve.treme(.7),i||Ve.confete(0,0),Ve.festa(3);let[r,o]=i?[`${n(e.quem)} venceu!`,"O gigante derrubou todo mundo: +3"]:e.como==="tempo"?["O tempo acabou!","A turma resistiu: +1 para cada um"]:["O gigante caiu!",e.ult!==null?`+1 para a turma e +1 para ${n(e.ult)}, no golpe final`:"+1 para cada um da turma"];mr(r,o,"ab"),Ds=i?`${jt[e.quem].nome} venceu a rodada`:"A turma venceu a rodada!",jt.forEach((a,c)=>{i===(c===e.quem)&&Tn(c,"venceu")})}else t==="fim"&&(d_(e.quem),s=0)}if(pt&&de==="jogo"){if(pt.girando>0&&mn>ol){ol=mn+.22,ne.rodopio();let n=pt.g.p[St];Ve.onda(n.x*Dt,n.z*Dt,2.6)}let t=pt.t>pt.semGiro;t!==Wu&&(Wu=t,s=1);let e=pt.presa?pt.presa.b.i:-1;e!==qu&&(qu=e,s=1)}s&&(Ju(),Us())}var al=1,ol=0,Wu=!1,ro=0,ef=0,qu=-1;function d_(s){de="fim",dl=mn,Ds=`${jt[s].nome} venceu!`,ne.musica("results"),Ve.festa(12),Ve.confete(0,0),pt.gig=s,pt.presa=null,pt.galinhas=[],pt.emp={x:0,z:0};let t=0,e=jt.length-1;pt.b.forEach((i,r)=>{if(i.bot=!1,i.pega=[null,null],i.ancora=null,r===s)pt._poe(i,0,0,-.6);else{let o=(t++-(e-1)/2)/Math.max(1,e);pt._poe(i,o*9+Math.sign(o||1)*1.6,0,1.2-Math.abs(o)*1.6)}i.rumo=0,Object.assign(i,{fora:!1,volta:0,imune:0,dano:0,vidas:Za}),Object.assign(i.c,{x:0,z:0,agarra:0})}),ro=1,ef=s,pl("fim");let n=pt.ordemFinal();Re(".fim").innerHTML=`<div class="cx" style="border-color:${jt[s].cor}"><small>Maior de todos</small><b>${Is(jt[s].nome)}</b><p>${n.slice(0,6).map((i,r)=>`<span style="--c:${jt[i.i].cor}">${r+1}\xBA ${Is(jt[i.i].nome)} <i>${i.pts}</i></span>`).join("")}</p></div>`,Us()}function oo(){de="sala",pt=null,Ds="",so.length=0,jt=[],di.forEach(s=>s.dispose()),di=[],pl("sala"),mr(""),ki(),ne.musica("menu"),Us()}var cl={};function p_(s){if(cl[s])return cl[s];let t=document.createElement("canvas");t.width=384,t.height=256;let e=t.getContext("2d");e.translate(192,128),e.beginPath();for(let i=0;i<28;i++){let r=i/28*6.283,o=i%2?.66:1;e[i?"lineTo":"moveTo"](Math.cos(r)*180*o,Math.sin(r)*118*o)}e.closePath(),e.fillStyle="#1a1033",e.fill(),e.scale(.88,.88),e.fillStyle=s==="KO!"?"#ff3b4d":s==="CAIU!"||s==="C\xD3\xD3\xD3!"?"#ff7a2f":"#ffc72c",e.fill(),e.rotate(-.12),e.font=`italic 800 ${s.length>7?54:s.length>5?66:98}px Mont, sans-serif`,e.textAlign="center",e.textBaseline="middle",e.lineJoin="round",e.lineWidth=20,e.strokeStyle="#1a1033",e.strokeText(s,0,6),e.fillStyle="#fff",e.fillText(s,0,6);let n=new Es(t);return n.colorSpace=me,cl[s]=n}var _l=[...Array(6)].map(()=>{let s=new va(new Ks({transparent:!0,depthTest:!1,toneMapped:!1}));return s.visible=!1,s.renderOrder=9,s.userData.t=9,s}),vl=[...Array(40)].map(()=>{let s=new ee(new Ln(.05,6,5),new Be({color:new Nt("#ffe08a").multiplyScalar(1.8)}));return s.visible=!1,s.userData={t:9,v:ao(0,0,0)},s}),m_=0,g_=0;function ja(s,t,e){let n=_l[m_++%6];n.material.map=p_(t),n.material.needsUpdate=!0,n.position.set(s.x,s.y+.45,s.z),n.userData={t:0,k:e};for(let i=0;i<6*e;i++){let r=vl[g_++%40];r.position.set(s.x,s.y,s.z),r.userData.t=0,r.userData.v.set(Math.random()-.5,Math.random()*.8,Math.random()-.5).multiplyScalar(6*e)}}function x_(s){for(let t of _l){let e=t.userData;e.t+=s;let n=e.t/.5;if(t.visible=n<1,n<1){let i=(n<.2?n/.2*1.15:1.15-Math.min(.15,(n-.2)*.5))*e.k;t.scale.set(1.05*i,.7*i,1),t.material.opacity=cn((1-n)*3,0,1),t.position.y+=s*.6}}for(let t of vl){let e=t.userData;e.t+=s,t.visible=e.t<.4,t.visible&&(t.position.addScaledVector(e.v,s),e.v.y-=14*s,t.scale.setScalar(1-e.t/.4))}}var __=ao(0,.62,.8).normalize(),Ls=ao(0,0,0);function v_(s){if(we.aspect=Dn/wn,we.clearViewOffset(),de==="sala"||!pt){let p=Math.sin(mn*.12)*.3;we.fov=34,we.position.set(Math.sin(p)*20+2,8,Math.cos(p)*20),we.lookAt(3,0,-4),Ja=28,we.updateProjectionMatrix(),we.updateMatrixWorld();return}let t=pt.g.p[St],e=cn(t.x*Dt,-10,10),n=cn(t.z*Dt,-6.5,6.5),i=e-2.4,r=e+2.4,o=n-1,a=n+1;pt.b.forEach((p,f)=>{if(f===pt.gig||!jt[f].pid||p.fora||p.volta>0)return;let v=p.p[St];i=Math.min(i,v.x-1),r=Math.max(r,v.x+1),o=Math.min(o,v.z),a=Math.max(a,v.z)}),i=Math.max(i,-11),r=Math.min(r,11);let c=Math.tan(15*Math.PI/180)*2,l=cn((i+r)/2,-4.5,4.5),h=cn((o+a)/2,-2.6,2.2)*.7,u=cn(Math.max((r-i+2)/(c*we.aspect),((a-o)*.65+7)/c),19,27),d=2.2,m=1.1+cn(-n/4,0,1)*1.5+cn(pt.g.p[St].y*Dt-2,0,1.5)*.3;if(n<-1&&(u=Math.max(u,21)),pt.fase==="abre"){let p=pt.ate-pt.t;l=0,h=0,u=p>1.5?15:26,m=p>1.5?2:1}de==="fim"&&(l=0,h=0,m=1.9,u=14,d=3);let g=1-Math.exp(-d*s);ui.x+=(l-ui.x)*g,ui.z+=(h-ui.z)*g,ui.y+=(m-ui.y)*g,Ja+=(u-Ja)*g;let x=Ve.trem;we.fov=30,Ls.copy(__),de==="fim"&&Ls.set(Math.sin((mn-dl)*.4)*.3,.16,1).normalize(),we.position.copy(ui).addScaledVector(Ls,Ja),we.position.x+=Math.sin(mn*71)*x*.16,we.position.y+=Math.sin(mn*83)*x*.16,we.lookAt(ui),de==="fim"&&we.setViewOffset(Dn,wn,-Dn*.17,0,Dn,wn),we.updateProjectionMatrix(),we.updateMatrixWorld()}function y_(){if(!pt||de!=="jogo")return;Re(".nms").classList.toggle("gd",pt.fase==="abre"),a_();let s=innerWidth,t=innerHeight;Ku.forEach((e,n)=>{let i=pt.b[n],r=i.p[ke],o=n===pt.gig,a=o?Dt:1;Ls.set(r.x*a,r.y*a+(o?1.35:.62),r.z*a).project(we),e.style.opacity=!o&&i.volta>0&&r.y<0?0:1,e.classList.toggle("gig",o),e.style.transform=`translate(${((Ls.x*.5+.5)*s).toFixed(1)}px,${((.5-Ls.y*.5)*t).toFixed(1)}px) translate(-50%,-100%)`})}function nf(s){mn+=s;let t=1;_r>0&&(_r-=s,t=.3);let e=s*t;pt&&(ro+=s*1.1),T_(),(pt&&de==="jogo"||pt&&de==="fim")&&pt.passo(e),f_(),pt&&di.forEach((n,i)=>{let r=pt.b[i],o=i===pt.gig;if(n.update(o?e*.75:e,o&&pt.zonzo>0&&de==="jogo"?Object.create(r,{apaga:{value:1}}):r,de==="fim"&&o||pt.fase==="ponto"&&r.apaga<=0&&(o?pt.como==="gigante":pt.como!=="gigante")?1:0),o){let a=cn(ro,0,1),c=a<1?1+(Dt-1)*(a+Math.sin(a*25)*.12*(1-a)):Dt;n.grupo.scale.setScalar(c)}if(o&&de==="jogo"){n.brs=n.brs||n.grupo.children[0].children.filter(a=>Math.abs(Math.abs(a.position.x)-.215)<.001),al+=((pt.girando>0?1.5:1.12)-al)*(1-Math.exp(-9*e));for(let a of n.brs)a.scale.multiplyScalar(al)}n.grupo.visible=!(r.imune>0&&pt.fase==="luta"&&Math.sin(mn*28)>.4)&&r.p[St].y>-26,n.aro.position.set(r.p[St].x,.025/(o?Dt:1)+(r.fora?.9:0),r.p[St].z),n.aro.visible=r.p[St].y>0}),Ve.update(e,mn,pt),x_(e),v_(s),y_(),de==="fim"&&mn-dl>12&&oo()}var M_=(s,t,e,n,i)=>{s?(s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)):(Ae.setViewport(t,e,n,i),Ae.setScissor(t,e,n,i))},Xu=[{cam:we,px:[0,0,2,2],vp:[0,0,1,1]}];function sf(s){let t=fi>0?Qa.main:null;Qc.value=t?0:1,Qa.nivel=fi||1,Xu[0].px=[0,0,Dn,wn],Ae.setRenderTarget(t),Ae.setScissorTest(!1),M_(t,0,0,Dn,wn),t&&(t.scissorTest=!1),Ae.setRenderTarget(t),Ae.setClearColor(2758240,1),Ae.clear(),Ae.render(io,we),t&&(Ae.setRenderTarget(null),Ae.setViewport(0,0,Dn,wn),Qa.finish(Xu,Ve,s,mn))}function yl(){wn=Math.max(2,no.has("s")?Math.round(innerHeight*no.get("s")):Math.min(Math.round(innerHeight*(devicePixelRatio||1)),pr)),Dn=Math.max(2,Math.round(wn*innerWidth/innerHeight)),Ae.setSize(Dn,wn,!1),Qa.size(Dn,wn),document.documentElement.style.fontSize=innerHeight/108+"px"}addEventListener("resize",yl);var gr=[],to=0,eo=3,S_=()=>{gr=[],to=0,eo=2};function E_(s){if(no.has("s")||document.hidden||s>.3||de!=="jogo")return;if(eo>0){eo-=s;return}if(gr.push(s),gr.length<120)return;let t=gr.sort((e,n)=>e-n)[84]*1e3;if(b_(Math.round(1e3/t)),gr=[],t<19.5){to=0;return}if(!(++to<2)){if(to=0,fi>1)fi=1;else if(pr>900)pr=900;else if(fi>0)fi=0;else if(pr>720)pr=720;else return;yl(),eo=1}}var dr=null,b_=s=>{no.has("fps")&&(dr||(dr=document.createElement("div"),dr.className="fps",document.body.appendChild(dr)),dr.textContent=`${wn}p \xB7 efeitos ${fi} \xB7 ${s} qps`)},hl=0;function rf(s){requestAnimationFrame(rf);let t=Math.min(1,(s-hl)/1e3);hl=s;let e=Math.min(t,.05);nf(e),sf(e),E_(t)}var Oi={};function T_(){let s=jt.findIndex(e=>e.pid==="kb");if(s<0||!pt)return;let t=pt.b[s].c;t.x=(Oi.ArrowRight?1:0)-(Oi.ArrowLeft?1:0),t.z=(Oi.ArrowDown?1:0)-(Oi.ArrowUp?1:0),t.agarra=Oi.x?1:0}addEventListener("keyup",s=>{Oi[s.key.length>1?s.key:s.key.toLowerCase()]=0});addEventListener("keydown",s=>{if(ne.destrava(),/^Arrow| /.test(s.key)&&s.preventDefault(),s.repeat)return;let t=s.key.length>1?s.key:s.key.toLowerCase();if(Oi[t]=1,de==="sala"){t==="Enter"&&xl();let e=t==="ArrowRight"?1:t==="ArrowLeft"?-1:0;e&&(xr=cn(Math.max(xr,ye.size,3)+e,Math.max(3,ye.size),Yu),localStorage.setItem("gi_total",xr),ki()),t==="Escape"&&(location.href="/")}else if(t==="Escape"||de==="fim"&&t==="Enter")oo();else{let e=jt.findIndex(n=>n.pid==="kb");e>=0&&(t==="z"&&(pt.b[e].soco=.22),t===" "&&(pt.b[e].pulo=.16))}t==="f"&&(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen().catch(()=>{}))});addEventListener("pointerdown",()=>ne.destrava());var ul=()=>{Ve||(Ve=Ou(Ae,io),io.add(..._l,...vl),yl(),oo(),requestAnimationFrame(s=>{hl=s,rf(s)}))};Promise.all(["800 40px Mont","italic 800 40px Mont"].map(s=>document.fonts.load(s))).then(ul,ul);setTimeout(ul,2500);window.__gig={get jogo(){return pt},get fase(){return de},get time(){return jt},cam:we,get pronto(){return!!Ve},gente:ye,entra:ml,sai:Qu,comecar:xl,volta:oo,tick:nf,render:sf,renderer:Ae,set total(s){xr=s,ki()},nivel(s){fi=s}};})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

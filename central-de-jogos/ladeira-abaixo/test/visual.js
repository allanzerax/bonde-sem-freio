// Os três níveis de acabamento (completo, médio, econômico) têm de desenhar os karts opacos, com 1 e com 4 telas. node test/visual.js [pastaDasFotos]
const {chromium}=require('playwright'),{spawn}=require('child_process'),path=require('path');const O=process.argv[2];
(async()=>{const srv=spawn('node',[path.join(__dirname,'../../../server.js')],{env:{...process.env,PORT:'3459'}});await new Promise(r=>setTimeout(r,800));let fail=0;const ok=(n,c,x='')=>{console.log(c?'OK  ':'FALHA',n,x);if(!c)fail++};
const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
try{await Promise.all([1,4].map(async N=>{const p=await b.newPage({viewport:{width:800,height:450}});const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error'&&/WebGL|shader/i.test(m.text()))errs.push(m.text().slice(0,300))});
await p.goto('http://localhost:3459/ladeira/?q=2&s=1');await p.waitForFunction(()=>window.__game&&__game.S);
await p.evaluate(async N=>{window.requestAnimationFrame=()=>0;const g=__game,C=['turbo','volt','mia','zee'];for(const c of C)await g.loadHD(c+'-leve');for(let i=0;i<N;i++)g.addPlayer('p'+i,'P'+i).char=C[i];g.startRace();for(const q of g.players.values())q.racing.aiTake=true;for(let i=0;i<420;i++)g.tick(1/30)},N);
for(const n of [2,1,0]){const r=await p.evaluate(n=>{const g=__game;g.nivel(n);for(let i=0;i<3;i++){g.tick(1/60);g.render(1/60)}const gl=g.renderer.getContext(),w=gl.drawingBufferWidth,h=gl.drawingBufferHeight,d=new Uint8Array(w*h*4);gl.readPixels(0,0,w,h,gl.RGBA,gl.UNSIGNED_BYTE,d);let t=0;for(let i=3;i<d.length;i+=4)if(d[i]<250)t++;return{furados:+(t/(w*h)*100).toFixed(2)}},n);
ok(`${N} tela(s), acabamento ${['econômico','médio','completo'][n]}: nada transparente`,r.furados<.01,r.furados+'%');if(O){await p.evaluate(()=>{__game.render(1/60)});await p.screenshot({path:`${O}/nivel-${N}-${n}.png`,timeout:60000})}}
ok(N+' tela(s) sem erros',!errs.length,errs.join(' | '));}))}catch(e){fail++;console.log('FALHA',e.message.slice(0,400))}
await b.close();srv.kill();process.exit(fail?1:0)})();

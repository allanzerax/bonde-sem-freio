// 8 celulares (WS) + 9º recusado, corrida inteira com tela 4x2, teclado e áudio
const {chromium}=require('playwright'),{spawn}=require('child_process'),path=require('path'),WS=require('ws');const O=process.argv[2]||__dirname,wait=t=>new Promise(r=>setTimeout(r,t));
(async()=>{const srv=spawn('node',[path.join(__dirname,'../../server.js')],{env:{...process.env,PORT:'3458'}});await wait(800);let fail=0;const ok=(n,c,x='')=>{console.log(c?'OK  ':'FALHA',n,x);if(!c)fail++},errs=[];
const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--autoplay-policy=no-user-gesture-required']});
try{const tv=await b.newPage({viewport:{width:1280,height:720}});tv.on('pageerror',e=>errs.push(e.stack.slice(0,300)));await tv.goto('http://localhost:3458/ladeira/?q=0&s=1');await tv.waitForFunction(()=>window.__game&&__game.S);
const code=await tv.waitForFunction(()=>{const m=document.body.innerText.match(/\/j\/([A-Z]{4})/);return m&&m[1]}).then(h=>h.jsonValue());
let rec=0;const ws=[];for(let i=0;i<9;i++){const w=new WS('ws://localhost:3458/ladeira/ws');await new Promise(r=>w.on('open',r));w.on('message',m=>{const d=JSON.parse(m);if(d.t==='err')rec++});w.send(JSON.stringify({t:'join',room:code,name:'P'+(i+1),token:'token-de-teste-'+i+'-abcdef'}));ws.push(w);await wait(60)}
await wait(600);ok('8 entram, 9º recusado',await tv.evaluate(()=>__game.players.size)===8&&rec===1,'recusados '+rec);
ok('8 personagens e cores diferentes',await tv.evaluate(()=>{const P=[...__game.players.values()];return new Set(P.map(p=>p.char)).size===8&&new Set(P.map(p=>p.color)).size===8}));
await tv.screenshot({path:O+'/oito-lobby.png',timeout:60000});
await tv.evaluate(()=>{__game.startRace();for(const p of __game.players.values())p.racing.aiTake=true;for(let i=0;i<600;i++)__game.tick(1/30);__game.render(1/30)});console.log(await tv.evaluate(()=>JSON.stringify(__game.stats())));await tv.screenshot({path:O+'/oito-corrida.png',timeout:60000});
await tv.evaluate(()=>{for(let i=0;i<5500&&__game.phase==='race';i++)__game.tick(1/30)});ok('corrida de 8 termina',await tv.evaluate(()=>__game.phase)==='results');
await tv.evaluate(()=>__game.toLobby());ws.forEach(w=>{try{w.send(JSON.stringify({t:'leave'}))}catch(e){}});ok('todos saem',await tv.waitForFunction(()=>__game.players.size===0,null,{timeout:12000}).then(()=>true,()=>false));
await tv.evaluate(()=>{__game.addPlayer('kb','Teclado');__game.startRace();for(let i=0;i<220;i++)__game.tick(1/30)});
await tv.keyboard.down('ArrowRight');await wait(200);const r=await tv.evaluate(()=>{const r=__game.players.get('kb').racing,h=r.h;for(let i=0;i<6;i++)__game.tick(1/30);return{s:r.in.s,dh:Math.atan2(Math.sin(r.h-h),Math.cos(r.h-h))}});ok('seta direita vira à direita',r.s===1&&r.dh<0,JSON.stringify(r));
await tv.keyboard.down('Space');const q=await tv.evaluate(()=>{const r=__game.players.get('kb').racing;const T=__game.S.track;let L=0,B=0;for(let i=0;i<150;i++){if(r.v<18)r.v=20;r.spinT=0;__game.tick(1/30);L=Math.max(L,r.level);}return{L}});await tv.keyboard.up('Space');await wait(200);ok('drift carrega mini-turbo',q.L>=1,JSON.stringify(q));
await tv.keyboard.press('Escape');ok('ESC volta ao lobby',await tv.evaluate(()=>__game.phase)==='lobby');
}catch(e){fail++;console.log('FALHA',e.message.slice(0,500))}ok('sem erros',!errs.length,errs.join('|'));await b.close();srv.kill();process.exit(fail?1:0)})();

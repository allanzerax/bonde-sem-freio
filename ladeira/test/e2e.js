// Teste de ponta a ponta: TV + 2 celulares reais (páginas) no mesmo servidor. node test/e2e.js [pastaDasFotos]
const {chromium}=require('playwright'),{spawn}=require('child_process'),path=require('path');const O=process.argv[2]||__dirname;
(async()=>{const srv=spawn('node',[path.join(__dirname,'../../server.js')],{env:{...process.env,PORT:'3457'}});await new Promise(r=>setTimeout(r,900));
const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const errs=[];let fail=0;const ok=(n,c,x='')=>{console.log(c?'OK  ':'FALHA',n,x);if(!c)fail++};
try{const tv=await b.newPage({viewport:{width:640,height:360}});tv.on('pageerror',e=>errs.push('tv '+e.message));await tv.goto('http://localhost:3457/ladeira/?q=0&s=0.5');
await tv.waitForFunction(()=>window.__game&&__game.S);const code=await tv.waitForFunction(()=>{const m=document.body.innerText.match(/\/j\/([A-Z]{4})/);return m&&m[1]}).then(h=>h.jsonValue());ok('sala criada',!!code,code);
const ph=[];for(let i=0;i<2;i++){const c=await b.newContext({viewport:{width:740,height:360},hasTouch:true,isMobile:true});const p=await c.newPage();p.on('pageerror',e=>errs.push('cel '+e.message));await p.goto('http://localhost:3457/ladeira/j/'+code);await p.fill('#nm',['Ana','Bia'][i]);await p.click('.big');await p.waitForSelector('#pr');ph.push(p);}
await ph[0].click('[data-ch=raposo]');await ph[0].click('[data-tr=mata]');await ph[1].click('#pr');await ph[0].waitForTimeout(900);
ok('personagem e pista pelo celular',await tv.evaluate(()=>[...__game.players.values()][0].char==='raposo'&&__game.S.id==='mata'));
await ph[0].screenshot({path:O+'/cel-lobby.png'});await ph[0].click('#go');await tv.waitForFunction(()=>__game.phase==='race',null,{timeout:30000});
await tv.waitForFunction(()=>__game.S.race.phase==='race',null,{timeout:60000});await ph[0].waitForTimeout(1500);
const dbg=()=>tv.evaluate(()=>{const r=[...__game.players.values()][0].racing;return{v:r.v,s:r.in.s,d:r.in.d,h:r.h,drift:r.drift,item:r.item}});
ok('acelera sozinho',(await dbg()).v>3,JSON.stringify(await dbg()));
const cdp=await ph[0].context().newCDPSession(ph[0]);const T=(type,pts)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:pts});
await T('touchStart',[{x:150,y:200,id:1}]);await T('touchMove',[{x:230,y:200,id:1}]);await ph[0].waitForTimeout(300);let a=await dbg();ok('polegar à direita = comando +',a.s>.5,a.s);
// direita na tela: o ponto à direita do carrinho deve cair no lado direito da câmera
ok('direita do comando = direita da tela',await tv.evaluate(()=>{const g=__game,r=[...g.players.values()][0].racing,c=g.S.cams.find(c=>c.r===r).cam;const h0=r.h,x=r.x+Math.sin(h0-.5)*10,z=r.z+Math.cos(h0-.5)*10;const v=c.position.clone().set(x,r.y,z).project(c),w=c.position.clone().set(r.x+Math.sin(h0)*10,r.y,r.z+Math.cos(h0)*10).project(c);return v.x>w.x}));
const box=await ph[0].locator('.pad.dr').boundingBox();const D={x:box.x+box.width/2,y:box.y+box.height/2,id:2};await T('touchStart',[{x:230,y:200,id:1},D]);let dr=0;for(let i=0;i<25;i++){await ph[0].waitForTimeout(80);const q=await dbg();if(q.d&&q.drift)dr++}ok('derrapa com dois dedos',dr>0,dr);await ph[0].screenshot({path:O+'/cel-corrida.png'});
await T('touchEnd',[]);await ph[0].waitForTimeout(300);a=await dbg();ok('solta tudo',a.d===0&&Math.abs(a.s)<.2,JSON.stringify(a));
await tv.evaluate(()=>{const r=[...__game.players.values()][0].racing;r.item='cafe';r.uses=1;r.rollT=0;r.spinT=0});await ph[0].waitForTimeout(400);const ib=await ph[0].locator('.pad.it').boundingBox();const n0=await tv.evaluate(()=>[...__game.players.values()][0].in.i);await T('touchStart',[{x:ib.x+ib.width/2,y:ib.y+ib.height/2,id:3}]);await T('touchEnd',[]);await ph[0].waitForTimeout(500);ok('botão de item',(await tv.evaluate(()=>[...__game.players.values()][0].in.i))===n0+1);
await ph[1].context().setOffline(true);await ph[1].close();await tv.waitForFunction(()=>[...__game.players.values()][1].racing.aiTake===true,null,{timeout:30000});ok('IA assume quando o celular cai',true);
await tv.evaluate(()=>{for(const p of __game.players.values())p.racing.aiTake=true;for(let i=0;i<5000&&__game.phase==='race';i++)__game.tick(1/30)});ok('chega ao resultado',await tv.evaluate(()=>__game.phase==='results'));await ph[0].waitForSelector('#ag');await ph[0].screenshot({path:O+'/cel-resultado.png'});
await ph[0].click('#ag');await tv.waitForFunction(()=>__game.phase==='race',null,{timeout:30000});ok('de novo, na próxima pista',await tv.evaluate(()=>__game.S.id)==='marginal');
}catch(e){fail++;console.log('FALHA',e.message.slice(0,500))}
ok('sem erros de página',!errs.length,errs.join(' | '));await b.close();srv.kill();process.exit(fail?1:0)})();

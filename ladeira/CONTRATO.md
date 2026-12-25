# Contrato entre módulos (Ladeira Abaixo)
Jogo ORIGINAL de corrida de rolimã brasileira. Nada de personagens, itens, pistas, sons ou visual de jogos existentes.
Look: brinquedo de vinil/feira brasileira, cores saturadas, formas gordinhas, contorno limpo, sombras macias. Texto pt-BR.
Alvo: navegador de TV (Chromium 72+, GPU fraca) => poucos draw calls, geometria mesclada/instanciada, sem libs novas, sem assets externos (tudo procedural). three 0.160.1.
Eixos: ver cabeçalho de src/tv/track.js. `quality`: 0 baixo, 1 médio, 2 alto.

## A) src/tv/racers.js, src/shared/portraits.js
- createRacer(charId, {color, quality}) -> { group, update(dt, st), dispose() }. Origem no chão, frente +Z, ~1.7m largura, 2.3m comprimento, ~2m altura.
  st = { speed, speedN(0..1.3), steer(-1..1, + = direita), drift(-1|0|1, + = direita), driftLevel 0..3, boost(0..1), air(bool), vy, spin(0..1 progresso da pancada, 0 = nada), invincible, finished, place, item(id|null), dark(bool), event(null|'throw'|'hit'|'boost'|'land'|'hop'|'cheer'|'sad') }
  O módulo faz TODA a animação interna (inclinar, esticar/achatar, rodinhas, cabeça, braços, orelhas, piscar, giro da pancada). A engine só posiciona group (position, rotation do terreno e heading).
- createItemModel(id) -> Object3D com userData.update(t). ids em ITEMS. createItemBox() -> isopor de feira girando, com userData.update(t). createBubble() -> escudo do guarda-sol.
- portraits.js (SEM three): drawPortrait(ctx, charId, size), drawItemIcon(ctx, itemId, size): vetorial em canvas 2D, caprichado, desenha em 0,0..size,size, fundo transparente.
## B) src/tv/worlds.js (+ src/tv/worlds/*)
- TRACK_DEFS { orla, arraial, mata, marginal }: defs para `new Track(def)`. Comprimento 800-1100m, subidas/descidas reais, hw 7-10, raio mínimo de curva 16m, sem cruzar a si mesma, trechos distantes >=36m entre si. s=0 é a largada, numa reta de >=70m antes e 40m depois. 3-5 boosts, 1-3 rampas, 4-5 fileiras de boxes.
- createWorld(track, {quality}) -> { group, fog, background, envLight:{...}, update(dt, t, cameras), minimapColor, sunDir:Vector3, dispose() }. Inclui pista, zebras, acostamento (track.SHOULDER), muretas, pórtico de largada, setas nas curvas, boosts, rampas (visuais; cunha com altura h no fim do len), terreno, céu, luzes, cenário animado. O chão dentro de |lat|<=hw+5 fica na altura da pista.
## C) src/server/index.js, src/tv/net.js, src/phone/* , public/celular.html
WS em /ws. TV: {t:'host', code?} -> {t:'room',code,urls,qr(svg)}; {t:'pjoin',pid,name}; {t:'pleave',pid}; {t:'m',pid,d}. Celular: {t:'join',room,name,token} -> {t:'joined',pid}|{t:'err',msg}; {t:'m',d}. TV->celular {t:'m',pid|null,d}. Reconexão pelo token mantém o pid. WebRTC DataChannel (não confiável) p/ input com sinalização pelo mesmo canal e fallback em WS.
- net.js: createNet() -> { on(ev,fn), send(pid,d), broadcast(d), room } ev: 'room' {code,urls,qr}, 'join' {pid,name}, 'leave' {pid}, 'msg' (pid,d).
- celular->TV: {k:'in',s:-1..1,d:0|1 (derrapar),b:0|1 (freio),i:contador de toques em ITEM,n:sequência} ~30Hz + imediato ao mudar; {k:'char',id}; {k:'ready',v}; {k:'track',id}; {k:'start'}; {k:'again'}; {k:'lobby'}
- TV->celular: {k:'state',phase:'lobby'|'race'|'results',you:{pid,leader,char,ready,color,name},players:[{pid,name,char,ready,color}],track,results?:[{place,name,char,time,pid|null}]}; {k:'hud',place,lap,laps,item,uses,roll(bool),level(0..3),done,cd(3,2,1,0|null)}; {k:'fx',type:'hit'|'boost'|'item'|'mini'|'bump'|'land'|'go'|'finish'|'final'}
Aceleração é automática. Derrapar também dá pulinho; segurar derrapar no "1" da largada dá turbo.
## D) src/tv/audio.js, src/tv/ui.js, public/tv.html, public/tv.css
- createAudio() -> { unlock(), music(id|'menu'|'results'|null), finalLap(bool), sfx(name,{vol,pan,rate}), engine(slot 0..7,{speedN,drift,boost,air,off}|null), setVolume(v) }. sfx: count, go, boost, mini1, mini2, mini3, hop, land, bump, hit, box, roll, itemready, throw, coco, chinelo, jaca, splash, shield, shieldbreak, pamonha, apagao, frevo, lap, final, finish, click, join, ready, place_up, place_down.
- createUI(root) -> { lobby(st), race({views:[{pid,name,color,char,x,y,w,h}] em frações 0..1, track:Track, laps}), hud(pid,{place,lap,laps,item,uses,roll,level,time,done,wrong,speedN,boost,dark}), minimap([{x,z,color,char,human}]), count(n: 3|2|1|0|null), toast(pid,text,kind), final(pid), results({list:[{place,name,char,time,human,color,points}],track}), hideAll(), on(ev,fn) } ev: 'start','track'(id),'solo','click'.
  lobby st = { code, urls, qr, players:[...], track, tracks:TRACKS }. createUI só faz DOM/canvas 2D sobre o canvas WebGL #gl.
## Engine (agente principal): src/tv/main.js, sim.js, track.js, fx.js

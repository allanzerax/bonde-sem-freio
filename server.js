'use strict';
/* Central de Jogos: abre a porta, mostra o menu e entrega cada endereço ao seu jogo. Só Node 16+, sem instalar nada.
   Jogo novo: pasta em central-de-jogos/, uma linha em JOGOS, um cartão no menu e uma linha no README da central. */
const http = require('http'), fs = require('fs'), path = require('path');
const CENTRAL = path.join(__dirname, 'central-de-jogos'), MENU = path.join(CENTRAL, 'menu'), PORT = +process.env.PORT || 3000;
const bonde = require('./central-de-jogos/bonde-sem-freio/jogo'); // endereços na raiz: /bonde, /j, /ABCD, /api, /events
const JOGOS = {
  '/ladeira': require('./central-de-jogos/ladeira-abaixo/dist/server'),
  '/treta': require('./central-de-jogos/treta-na-estrada/dist/server'),
  '/futebol': require('./central-de-jogos/futebol-molenga/dist/server'),
  '/gigante': require('./central-de-jogos/gigante/dist/server'),
};
const dono = url => { const p = String(url).split('?')[0], b = Object.keys(JOGOS).find(k => p === k || p.startsWith(k + '/')); return b && JOGOS[b]; };
const DO_MENU = { '/': ['menu.html', 'text/html; charset=utf-8'], '/menu.html': ['menu.html', 'text/html; charset=utf-8'], '/capa-ladeira.jpg': ['capa-ladeira.jpg', 'image/jpeg'], '/capa-treta.jpg': ['capa-treta.jpg', 'image/jpeg'], '/capa-futebol.jpg': ['capa-futebol.jpg', 'image/jpeg'], '/capa-gigante.jpg': ['capa-gigante.jpg', 'image/jpeg'] };

const server = http.createServer((req, res) => {
  const jogo = dono(req.url); if (jogo) return jogo.handle(req, res);
  const m = req.method === 'GET' && DO_MENU[req.url.split('?')[0]]; if (!m) return bonde.handle(req, res);
  fs.readFile(path.join(MENU, m[0]), (e, d) => { if (e) { res.writeHead(404); return res.end(); } res.writeHead(200, { 'Content-Type': m[1], 'Cache-Control': 'no-cache', 'X-Content-Type-Options': 'nosniff' }); res.end(d); });
});
server.on('upgrade', (req, socket, head) => { const jogo = dono(req.url); if (jogo) jogo.upgrade(req, socket, head); else socket.destroy(); });
server.on('error', e => { console.error(e.code === 'EADDRINUSE' ? '\n  A porta ' + PORT + ' já está em uso. O jogo talvez já esteja aberto em outra janela.\n' : e); process.exit(1); });
server.listen(PORT, () => {
  const ip = bonde.lanIPs()[0];
  console.log('\n  CENTRAL DE JOGOS está rodando!\n\n  Neste computador:   http://localhost:' + PORT + (ip ? '\n  No navegador da TV: http://' + ip + ':' + PORT : '') + '\n\n  Computador e celulares precisam estar no mesmo Wi-Fi. Para encerrar: Ctrl+C\n');
});

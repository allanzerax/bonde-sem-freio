/* Mapa em perspectiva e a corrida do bonde. A TV usa a tela toda; o celular, um recorte.
   Cena.monta() devolve o HTML do mundo (1920x1080). Cena.corre() anima: suspense, corrida e batida. */
(function () {
var A = window.Arte, PROF = [.27, .54, .93], ESC = [.66, .84, 1.08];
function lugar(t, i) { var p = A.chao(PROF[i], t); return { x: p[0], y: p[1], k: ESC[i] }; }
function boneco(t, i, id, dentro, cls, delay) {
  var l = lugar(t, i);
  return '<div class="vaga ' + (cls || '') + '"' + (id ? ' data-v="' + id + '"' : '') + ' style="left:' + (l.x - 88).toFixed(0) + 'px;top:' + (l.y - 236).toFixed(0) + 'px;z-index:' + Math.round(l.y) + ';transform:scale(' + l.k + ')"><div class="alma">' + A.ghost() + '</div><div class="boneco" style="animation-delay:' + (delay || 0) + 's">' + dentro + '</div><div class="pou">' + A.pow() + '</div></div>';
}
/* novos: função(id) que diz se o boneco deve cair do céu */
function bonecos(tracks, novos) {
  return ['A', 'B'].map(function (t) { return tracks[t].map(function (x, i) { var n = novos && novos(x.id); return boneco(t, i, x.id, A.person(x.card.s, { rope: 1 }), n ? 'novo' : '', n ? i * .9 + (t === 'B' ? .45 : 0) : 0); }).join(''); }).join('');
}
function versos() { return ['A', 'B'].map(function (t) { return [0, 1, 2].map(function (i) { return boneco(t, i, '', A.verso(), 'misterio'); }).join(''); }).join(''); }
function monta() {
  return '<div class="mundo"><div class="fundo">' + A.scene() + '</div><div class="luz luzA">' + A.luz('A') + '</div><div class="luz luzB">' + A.luz('B') + '</div><div class="alav"><div class="sinal lA">trilho<b>A</b></div><div class="sinal lB">trilho<b>B</b></div><div class="haste"><i></i></div><div class="base"></div></div><div class="bonecos"></div><div class="trem">' + A.trolley() + '</div></div><div class="sombra"></div><div class="estouro">' + A.pow() + '</div>';
}
function trem(raiz, x, y, w, giro) {
  var e = raiz.querySelector('.trem');
  e.style.transform = 'translate(' + (x - 210).toFixed(1) + 'px,' + (y - 384).toFixed(1) + 'px) scale(' + (w / 420).toFixed(4) + ') rotate(' + (giro || 0).toFixed(2) + 'deg)';
  e.style.zIndex = Math.round(y);
}
function larg(s) { return 125 + 610 * s; }
function acende(raiz, t) { ['A', 'B'].forEach(function (q) { raiz.querySelector('.luz' + q).style.opacity = q === t ? .6 : 0; raiz.querySelector('.sinal.l' + q).className = 'sinal l' + q + (q === t ? ' aceso' : ''); }); raiz.querySelector('.haste').style.transform = 'rotate(' + (t === 'A' ? -34 : t === 'B' ? 34 : 0) + 'deg)'; }
function camera(raiz, k, x, y) { raiz.querySelector('.mundo').style.transform = k === 1 && !x && !y ? '' : 'translate(' + (x || 0).toFixed(1) + 'px,' + (y || 0).toFixed(1) + 'px) scale(' + k.toFixed(4) + ')'; }
function parado(raiz) {
  var p = A.chao(.075, ''); raiz.querySelector('.trem').style.opacity = 1; raiz.className = raiz.className.replace(/ ?(anda|tenso)/g, '');
  raiz.querySelector('.sombra').style.opacity = 0; raiz.querySelector('.estouro').className = 'estouro'; trem(raiz, p[0], p[1] + 4, larg(.075)); camera(raiz, 1); acende(raiz, '');
}
function marca(raiz, x, cls) { var e = raiz.querySelector('[data-v="' + x.id + '"]'); if (e) e.className = 'vaga ' + cls; }
var TIQUES = [.25, .5, .75, 1, 1.25, 1.55, 1.9, 2.35], SUSP = 3, CORRE = 2.2, ESTOURO = .55;
function corre(raiz, tracks, hit, som, vivo, fim) {
  var t0 = 0, nt = 0, bat = {}, sacode = 0, viu = 0, lado = Math.random() < .5 ? 0 : 1, sg = hit === 'A' ? 1 : -1, gir = 0;
  parado(raiz); raiz.className += ' tenso'; som.sino();
  function q(ts) {
    if (!vivo()) return; if (!t0) t0 = ts;
    var t = (ts - t0) / 1000, u, s, p, k, rx = 0, ry = 0;
    if (t < SUSP) { // a alavanca vai e volta, cada vez mais devagar
      while (nt < TIQUES.length && t >= TIQUES[nt]) { lado = 1 - lado; acende(raiz, lado ? 'B' : 'A'); som.alavanca(nt); nt++; }
      u = t / SUSP; gir += ((nt ? (lado ? 7 : -7) : 0) - gir) * .15; p = A.chao(.075 + .022 * u, '');
      trem(raiz, p[0] + Math.sin(t * 40) * 1.5, p[1] + 4, larg(.075 + .022 * u) * (1 + .12 * u), gir);
      raiz.querySelector('.sombra').style.opacity = Math.min(1, u * 1.6); k = 1 + .16 * u; camera(raiz, k, -960 * (k - 1), -560 * (k - 1));
    } else if (t < SUSP + CORRE) { // vem de frente e passa por cima
      if (!viu) { viu = 1; acende(raiz, hit); raiz.className = raiz.className.replace(' tenso', ' anda'); som.sino(); som.corre(); }
      u = (t - SUSP) / CORRE; s = .097 * Math.pow(11, Math.pow(u, 1.25)); p = A.chao(s, hit);
      trem(raiz, p[0], p[1] + 20 * s, larg(s) * 1.05, -sg * 5 * Math.sin(u * 9));
      tracks[hit].forEach(function (x, i) { if (!bat[i] && s > PROF[i] - .05) { bat[i] = 1; marca(raiz, x, 'voa'); som.bate(); sacode = 1; } });
      sacode *= .9; if (sacode > .03) { rx = (Math.random() - .5) * 46 * sacode; ry = (Math.random() - .5) * 46 * sacode; }
      raiz.querySelector('.sombra').style.opacity = Math.max(0, 1 - u * 4); k = 1.16 + .06 * u; camera(raiz, k, -960 * (k - 1) + sg * 150 * Math.sin(u * Math.PI / 2) + rx, -560 * (k - 1) + ry);
    } else if (t < SUSP + CORRE + ESTOURO) { // na cara de quem assiste
      u = (t - SUSP - CORRE) / ESTOURO; p = A.chao(1.067, hit); k = 1.22;
      trem(raiz, p[0] + (960 - p[0]) * u, p[1] + 20 + 620 * u * u, 790 + 2700 * u * u, 0);
      if (viu === 1 && u > .5) { viu = 2; raiz.querySelector('.estouro').className = 'estouro ja'; som.bate(); }
      camera(raiz, k, -960 * (k - 1) + sg * 150 * (1 - u), -560 * (k - 1));
    } else { fecha(raiz, tracks, hit); return fim(); }
    requestAnimationFrame(q);
  }
  requestAnimationFrame(q);
}
/* estado depois da batida: fantasmas de um lado, festa do outro */
function fecha(raiz, tracks, hit) {
  camera(raiz, 1); raiz.className = raiz.className.replace(/ ?(anda|tenso)/g, ''); raiz.querySelector('.sombra').style.opacity = 0; raiz.querySelector('.trem').style.opacity = 0; acende(raiz, hit);
  tracks[hit].forEach(function (x) { marca(raiz, x, 'foi'); }); tracks[hit === 'A' ? 'B' : 'A'].forEach(function (x) { marca(raiz, x, 'pula'); });
}
window.Cena = { monta: monta, bonecos: bonecos, versos: versos, parado: parado, corre: corre, fecha: fecha, lugar: lugar };
})();

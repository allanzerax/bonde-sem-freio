/* Desenhos do jogo: tudo é SVG montado por código, a partir de uma receita curta.
   Receita: "s:2 h:bun/cinza o:dress/rosa p:book e:happy m:smile"
   k espécie · s pele · h cabelo/cor · o roupa/cor · t chapéu/cor · e olhos · m boca
   g óculos · b barba · p objeto · a braços · n quantidade
   Evita sintaxe recente de propósito: navegador de TV costuma ser antigo. */
(function (root) {
  var INK = '#0d0d0d';
  var COR = {
    preto: '#3b3b40', cinza: '#b9b6c6', branco: '#fdf8ee', castanho: '#7a4527', loiro: '#ffcf4a', ruivo: '#e8622c',
    rosa: '#ff7fae', vermelho: '#e5383b', azul: '#3a86e0', ceu: '#8fd3f4', verde: '#43a866', lima: '#a7d64b',
    amarelo: '#ffc72e', laranja: '#ff8f33', roxo: '#8655c9', teal: '#22a6a1', marrom: '#8f5a37', bege: '#e6c79c',
    marinho: '#2c3e73', vinho: '#8f2344', lilas: '#c9a7f0', menta: '#a5e3c8'
  };
  var PELE = ['#ffe3cc', '#ffd3ab', '#ecb98c', '#cf9466', '#b07a50', '#96643f'];
  function c(n, d) { return COR[n] || n || d; }

  /* lápis de cor: cada forma pintada ganha por cima uma camada de riscos.
     Branco, preto e forma sem contorno ficam lisos. */
  function lapis(tag, f, w) {
    if (!f || w === 0 || f === 'none' || f === INK || f.length !== 7) return '';
    return tag + ' fill="url(#' + (/^#f[c-f]f[4-9a-f]/.test(f) ? 'lapisB' : 'lapis') + ')" stroke="none"/>';
  }
  function forma(tag, f, w, x) { return tag + ' fill="' + (f || 'none') + '" stroke="none"/>' + lapis(tag, f, w) + tag + ' fill="none" stroke="' + INK + '" stroke-width="' + (w == null ? 7 : w) + '" ' + (x || '') + '/>'; }
  function P(d, f, w, x) { return forma('<path d="' + d + '"', f, w, x); }
  function F(d, f, o) { return '<path d="' + d + '" fill="' + f + '" stroke="none"' + (o ? ' opacity="' + o + '"' : '') + '/>'; }
  function L(d, col, w) { return '<path d="' + d + '" fill="none" stroke="' + (col || INK) + '" stroke-width="' + (w || 5) + '"/>'; }
  function C(x, y, r, f, w) { return forma('<circle cx="' + x + '" cy="' + y + '" r="' + r + '"', f, w); }
  function E(x, y, a, b, f, w) { return forma('<ellipse cx="' + x + '" cy="' + y + '" rx="' + a + '" ry="' + b + '"', f, w); }
  function R(x, y, w, h, r, f, s) { return forma('<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + r + '"', f, s); }
  /* os riscos moram num SVG só, no começo da página */
  if (typeof document !== 'undefined' && document.body) {
    var df = document.createElement('div');
    df.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden';
    var riscoC = '<path d="M3 0V21M3 30V47M9 8V39M14.5 0V12M14.5 19V52M21 26V60M26 0V17M31 5V44M37 34V60M37 0V9M43 14V50"/>', riscoE = '<path d="M6 40V54M18 3V15M34 47V58M40 18V29"/>';
    df.innerHTML = '<svg width="0" height="0"><defs>' + [['lapis', '#fff', .42, '#000', .3], ['lapisB', '#9a96a8', .3, '#000', .12]].map(function (q) {
      return '<pattern id="' + q[0] + '" width="47" height="60" patternUnits="userSpaceOnUse" patternTransform="rotate(38) scale(.8)"><g fill="none" stroke-linecap="round"><g stroke="' + q[1] + '" stroke-width="1.7" opacity="' + q[2] + '">' + riscoC + '</g><g stroke="' + q[3] + '" stroke-width="1.6" opacity="' + q[4] + '">' + riscoE + '</g></g></pattern>';
    }).join('') + '</defs></svg>';
    document.body.insertBefore(df, document.body.firstChild);
  }
  function T(x, y, s, t, f) { return '<text x="' + x + '" y="' + y + '" font-size="' + s + '" text-anchor="middle" font-family="Lilita One,Arial Black,sans-serif" fill="' + (f || INK) + '" stroke="none">' + t + '</text>'; }

  /* ---------- objetos: desenhados em volta de 0,0, cerca de 60x60 ---------- */
  var OBJ = {
    faca: function () { return P('M-5 4 L-5 -40 Q14 -26 9 4Z', '#e9eef5') + R(-8, 2, 20, 26, 5, c('marrom')); },
    fone: function () { return R(-15, -30, 30, 54, 6, c('preto')) + F('M-10 -23H10V14H-10Z', '#8fe3ff') + F('M-10 -23H4L-10 0Z', '#fff', .5); },
    megafone: function () { return P('M-22 -10 L18 -30 V26 L-22 8Z', c('vermelho')) + E(18, -2, 8, 28, '#fff') + P('M-14 10 L-8 28 H4 L0 14', c('cinza')); },
    livro: function () { return P('M-28 -22 Q-12 -30 0 -20 Q12 -30 28 -22 V20 Q12 12 0 22 Q-12 12 -28 20Z', '#fff') + L('M0 -20V22M-20 -10H-8M-20 0H-8M8 -10H20M8 0H20', null, 3.5); },
    violao: function () { return '<g transform="rotate(28)">' + R(-5, -62, 10, 44, 2, c('marrom')) + P('M0 -26 C20 -26 14 -8 18 0 C32 12 20 34 0 34 C-20 34 -32 12 -18 0 C-14 -8 -20 -26 0 -26Z', c('laranja')) + C(0, 4, 8, c('preto'), 3) + L('M-10 22H10', null, 5) + '</g>'; },
    balao: function () { return L('M0 24 Q8 0 0 -20', null, 3) + P('M0 -20 C-28 -34 -26 -72 0 -74 C26 -72 28 -34 0 -20Z', c('vermelho')) + F('M-13 -58Q-10 -67 -3 -68Q-8 -58 -9 -50Z', '#fff', .8); },
    dinheiro: function () { return '<g transform="rotate(-14)">' + R(-30, -12, 56, 30, 4, '#5dbb6b') + '</g>' + R(-28, -18, 56, 30, 4, '#8fdc8b') + C(0, -3, 8, '#fff', 3) + T(0, 2, 13, '$'); },
    pao: function () { return '<g transform="rotate(35)">' + R(-11, -44, 22, 82, 11, '#e9a350') + L('M-5 -26L6 -20M-5 -6L6 0M-5 14L6 20', '#a8622a', 4) + '</g>'; },
    laptop: function () { return R(-28, -30, 56, 38, 5, c('cinza')) + F('M-21 -23H21V2H-21Z', '#30466b') + L('M-14 -14H2M-14 -6H10', '#7df0b2', 4) + P('M-34 8H34L38 18H-38Z', '#dcdbe6'); },
    vassoura: function () { return L('M0 34V-46', INK, 13) + L('M0 34V-46', c('marrom'), 5) + P('M-14 -46H14L22 -82H-22Z', c('amarelo')) + L('M-6 -50L-9 -76M6 -50L9 -76', null, 3); },
    caneca: function () { return L('M14 -10Q34 -12 30 4Q26 14 14 12', null, 6) + R(-20, -20, 36, 42, 6, '#fff') + F('M-15 -14H11V-6H-15Z', '#7a4527') + L('M-10 -28Q-14 -34 -8 -40M4 -28Q0 -34 6 -40', '#fff', 4); },
    seringa: function () { return '<g transform="rotate(35)">' + L('M0 -30V-54', null, 4) + R(-9, -30, 18, 46, 3, '#e8fbff') + F('M-5 -8H5V12H-5Z', '#43d17c') + L('M0 16V30M-11 31H11', null, 6) + '</g>'; },
    camera: function () { return R(-28, -18, 56, 38, 7, c('preto')) + R(-10, -28, 20, 12, 3, c('cinza')) + C(0, 1, 13, '#8fd3f4') + C(18, -10, 3, c('vermelho'), 0); },
    bomba: function () { return C(0, 4, 23, c('preto')) + R(-8, -26, 16, 11, 3, c('cinza')) + L('M0 -26Q4 -42 18 -38', c('bege'), 5) + star(22, -40, 11, c('amarelo')) + F('M-14 -2Q-11 -11 -3 -13Q-8 -5 -9 3Z', '#fff', .7); },
    flor: function () { var s = L('M0 32V-14', '#2f8a4d', 6), i; for (i = 0; i < 6; i++) s += '<g transform="rotate(' + i * 60 + ' 0 -24)">' + E(0, -40, 9, 12, c('rosa'), 4) + '</g>'; return s + C(0, -24, 9, c('amarelo'), 4); },
    caixa: function () { return R(-28, -22, 56, 44, 3, '#d69b5c') + F('M-7 -20H7V20H-7Z', '#f0c78d') + L('M-28 -22H28', null, 5); },
    martelo: function () { return '<g transform="rotate(25)">' + R(-5, -16, 10, 50, 4, c('marrom')) + R(-26, -36, 52, 24, 5, '#a9632f') + L('M-15 -35V-13M15 -35V-13', null, 4) + '</g>'; },
    mic: function () { return R(-6, -8, 12, 38, 5, c('preto')) + C(0, -20, 16, c('cinza')) + L('M-12 -26L10 -10M-14 -16L2 -6M-4 -34L14 -18', null, 2.5); },
    flauta: function () { return '<g transform="rotate(50)">' + R(-7, -46, 14, 84, 6, c('bege')) + F('M-2 -26h4v4h-4zM-2 -14h4v4h-4zM-2 -2h4v4h-4zM-2 10h4v4h-4z', INK) + '</g>'; },
    chave: function () { return C(0, -18, 14, c('amarelo')) + C(0, -18, 4, INK, 0) + P('M-5 -5H5V32H-5ZM5 14H16V22H5', c('amarelo'), 4); },
    controle: function () { return R(-13, -34, 26, 62, 7, c('preto')) + C(0, -23, 5, c('vermelho'), 0) + F('M-7 -10h5v5h-5zM2 -10h5v5h-5zM-7 0h5v5h-5zM2 0h5v5h-5zM-7 10h5v5h-5zM2 10h5v5h-5z', '#fff'); },
    bola: function () { return C(0, 0, 24, '#fff') + P('M0 -10L10 -2L6 10H-6L-10 -2Z', INK, 0) + L('M0 -10V-23M10 -2L22 -7M6 10L14 20M-6 10L-14 20M-10 -2L-22 -7', null, 4); },
    trofeu: function () { return L('M-16 -24Q-36 -24 -28 -6Q-22 4 -10 2M16 -24Q36 -24 28 -6Q22 4 10 2', null, 6) + P('M-18 -32H18Q18 8 0 8Q-18 8 -18 -32Z', c('amarelo')) + P('M-5 8H5V20H-5Z', c('amarelo')) + R(-16, 20, 32, 11, 2, c('marrom')); },
    peixe: function () { return P('M16 0L34 -16V16Z', c('teal')) + E(-4, 0, 26, 16, c('ceu')) + C(-16, -4, 4, INK, 0) + L('M0 -8Q6 0 0 8', null, 3.5); },
    guardachuva: function () { return L('M0 -30V26Q0 36 11 32', null, 6) + P('M-40 -26Q-36 -64 0 -66Q36 -64 40 -26Q30 -36 20 -26Q10 -36 0 -26Q-10 -36 -20 -26Q-30 -36 -40 -26Z', c('roxo')); },
    pipoca: function () { return C(-12, -24, 11, '#fff3c4', 4) + C(4, -30, 12, '#fff3c4', 4) + C(16, -20, 10, '#fff3c4', 4) + P('M-24 -18H26L18 28H-16Z', '#fff') + F('M-14 -15H-5L-3 25H-10ZM8 -15H17L12 25H5Z', c('vermelho')); },
    furadeira: function () { return L('M24 -16H46', null, 6) + R(-24, -28, 50, 24, 6, c('amarelo')) + P('M-18 -4H0L-4 26H-22Z', c('preto')); },
    planta: function () { return P('M0 0Q-34 -10 -28 -44Q-4 -36 0 0Q4 -44 32 -46Q36 -10 0 0', '#4fbf67') + P('M-18 0H18L13 28H-13Z', '#d9703a'); },
    pizza: function () { return P('M-28 -24Q0 -42 28 -24L0 34Z', '#ffd35c') + L('M-27 -24Q0 -40 27 -24', '#c77b33', 9) + C(-6, -10, 6, c('vermelho'), 0) + C(9, -14, 5, c('vermelho'), 0) + C(2, 8, 5, c('vermelho'), 0); },
    placa: function () { return L('M0 34V-20', INK, 12) + L('M0 34V-20', c('bege'), 4) + R(-34, -58, 68, 42, 5, '#fff') + L('M-22 -46H22M-22 -36H22M-22 -27H6', null, 4); },
    sacola: function () { return L('M-12 -18Q-12 -40 0 -40Q12 -40 12 -18', null, 5) + P('M-24 -18H24L28 28H-28Z', c('rosa')) + C(0, 4, 7, '#fff', 3); },
    coracao: function () { return P('M0 26C-46 -4 -28 -38 0 -16C28 -38 46 -4 0 26Z', c('vermelho')) + F('M-20 -14Q-16 -22 -9 -20Q-16 -12 -17 -5Z', '#fff', .7); },
    caveira: function () { return P('M-14 12V28H14V12Q30 2 26 -14Q20 -36 0 -36Q-20 -36 -26 -14Q-30 2 -14 12Z', '#fff') + E(-10, -10, 7, 8, INK, 0) + E(10, -10, 7, 8, INK, 0) + L('M-5 16V28M5 16V28M0 1V6', null, 4); },
    relogio: function () { return C(0, 0, 28, '#fff') + L('M0 0V-16M0 0L11 7', null, 5) + C(0, 0, 3, INK, 0) + L('M-20 -26L-28 -18M20 -26L28 -18', null, 7); },
    estrela: function () { return star(0, 0, 32, c('amarelo')); },
    virus: function () { var s = '', i; for (i = 0; i < 8; i++) s += '<g transform="rotate(' + i * 45 + ')">' + L('M0 -18V-28', null, 5) + C(0, -30, 5, c('lima'), 3) + '</g>'; return s + C(0, 0, 21, c('lima')) + E(-7, -4, 4, 6, INK, 0) + E(7, -4, 4, 6, INK, 0) + L('M-8 9Q0 3 8 9', null, 4); },
    raio: function () { return P('M6 -38L-22 6H-3L-10 36L22 -8H3Z', c('amarelo')); },
    alianca: function () { return C(0, 8, 20, 'none', 13) + '<circle cx="0" cy="8" r="20" fill="none" stroke="' + c('amarelo') + '" stroke-width="5"/>' + P('M-13 -24L-7 -34H7L13 -24L0 -10Z', '#a7ecff', 4); },
    foguete: function () { return P('M-10 20L0 40L10 20', c('laranja')) + P('M-14 6L-28 24L-12 20ZM14 6L28 24L12 20Z', c('vermelho')) + P('M0 -42Q22 -18 13 20H-13Q-22 -18 0 -42Z', '#fff') + C(0, -10, 8, c('ceu'), 4); },
    coroa: function () { return P('M-28 20L-32 -20L-14 -4L0 -28L14 -4L32 -20L28 20Z', c('amarelo')) + C(0, 8, 5, c('vermelho'), 3); },
    ovo: function () { return P('M0 -30C18 -30 26 0 24 10A24 22 0 0 1 -24 10C-26 0 -18 -30 0 -30Z', '#fff5df') + L('M-23 4L-12 -4L-3 6L7 -4L16 5L23 0', null, 4); },
    lupa: function () { return L('M12 12L30 32', INK, 14) + L('M12 12L30 32', c('marrom'), 5) + C(-4, -6, 22, '#d8f5ff') + L('M-14 -10Q-11 -18 -3 -19', '#fff', 5); },
    carta: function () { return R(-30, -20, 60, 42, 4, '#fff') + L('M-29 -18L0 6L29 -18', null, 5) + C(0, 4, 7, c('vermelho'), 3); },
    carro: function () { return P('M-36 14V-4L-22 -8L-12 -26H14L26 -8L36 -2V14Z', c('vermelho')) + F('M-14 -9L-8 -20H1V-9ZM6 -9V-20H11L19 -9Z', '#c9f1ff') + C(-19, 15, 9, c('preto')) + C(19, 15, 9, c('preto')); },
    remedio: function () { return '<g transform="rotate(45)">' + P('M-13 0V-20A13 13 0 0 1 13 -20V0Z', c('vermelho')) + P('M-13 0V20A13 13 0 0 0 13 20V0Z', '#fff') + '</g>'; },
    sorvete: function () { return P('M-15 -4L0 36L15 -4Z', '#dc9b55') + C(-9, -13, 13, c('rosa'), 4) + C(10, -13, 13, c('menta'), 4) + C(0, -27, 13, '#fff5df', 4); },
    portal: function () { return E(0, 0, 25, 34, c('roxo')) + E(0, 0, 16, 23, c('lilas'), 4) + E(0, 0, 7, 11, '#fff', 3); },
    meteoro: function () { return P('M4 -8L34 -38L22 -8L38 -12L14 14Z', c('laranja')) + C(-6, 10, 20, '#8b7a86') + C(-12, 5, 5, '#6a5b68', 0) + C(1, 17, 4, '#6a5b68', 0); },
    presente: function () { return R(-24, -8, 48, 36, 3, c('teal')) + R(-28, -18, 56, 14, 3, c('teal')) + F('M-6 -16H6V26H-6Z', c('amarelo')) + P('M0 -18Q-24 -40 -20 -20ZM0 -18Q24 -40 20 -20Z', c('amarelo'), 4); },
    pato: function () { return P('M-30 4Q-10 14 -8 -6Q-14 -32 6 -32Q24 -32 22 -12Q20 -2 26 6Q26 26 0 26Q-28 26 -30 4Z', c('amarelo')) + P('M21 -20L36 -14L21 -8Z', c('laranja'), 4) + C(9, -19, 4, INK, 0); },
    pudim: function () { return E(0, 24, 38, 8, '#fff') + P('M-28 22L-19 -18H19L28 22Z', '#ffd873') + P('M-20 -18Q0 -26 20 -18L23 -4Q14 6 9 -5Q2 10 -5 -4Q-14 6 -23 -4Z', '#a4501c', 4); },
    arma: function () { return '<g transform="translate(-9 -6)">' + P('M-14 -2H4L-1 26H-17Z', c('marrom')) + P('M-18 -18H38V-3H-18Z', c('cinza')) + L('M4 -2Q14 8 2 12', null, 5) + L('M-10 -11H14', null, 3) + '</g>'; },
    cacto: function () { return L('M-14 2Q-32 2 -30 -20M14 -6Q32 -6 30 -28', INK, 19) + L('M-14 2Q-32 2 -30 -20M14 -6Q32 -6 30 -28', '#4fbf67', 9) + P('M-15 12V-34Q-15 -50 0 -50Q15 -50 15 -34V12Z', '#4fbf67') + L('M-5 -34V-26M6 -22V-14M-5 -10V-2', '#fff', 4) + C(6, -50, 7, c('rosa'), 4) + P('M-20 10H20L14 36H-14Z', '#d9703a'); },
    burguer: function () { return P('M-32 -8Q-30 -34 0 -34Q30 -34 32 -8Z', '#e9a350') + L('M-14 -22l3 2M2 -26l3 2M14 -18l3 2', '#fff5df', 4) + P('M-34 -8H34Q28 4 20 -2Q12 8 2 0Q-8 8 -16 -1Q-26 6 -34 -8Z', c('lima'), 4) + R(-31, 1, 62, 12, 5, '#7a3b22') + P('M-31 13H31Q31 28 18 28H-18Q-31 28 -31 13Z', '#e9a350'); },
    melancia: function () { return P('M-36 -12Q0 60 36 -12Z', '#3f9e55') + F('M-27 -9Q0 40 27 -9Z', '#ff5a5f') + F('M-12 -2l3 7l-6 -1zM3 2l3 7l-6 -1zM14 -3l3 7l-6 -1z', INK); },
    lapis: function () { return '<g transform="rotate(35)">' + R(-9, -40, 18, 56, 2, c('amarelo')) + R(-9, -48, 18, 11, 3, c('rosa')) + P('M-9 16H9L0 36Z', '#f6d5a8') + F('M-3.500 29H3.500L0 36Z', INK) + '</g>'; },
    cone: function () { return P('M-6 -40H6L20 24H-20Z', c('laranja')) + F('M-9 -14H9L12 0H-12Z', '#fff') + R(-30, 22, 60, 11, 3, c('laranja')); },
    interroga: function () { return C(0, 0, 30, '#fff') + T(0, 17, 48, '?', c('roxo')); }
  };
  function star(x, y, r, f, n, k) {
    var d = '', i, a, q; n = n || 5; k = k || .48;
    for (i = 0; i < n * 2; i++) { a = Math.PI * i / n - Math.PI / 2; q = i % 2 ? r * k : r; d += (i ? 'L' : 'M') + (x + Math.cos(a) * q).toFixed(1) + ' ' + (y + Math.sin(a) * q).toFixed(1); }
    return P(d + 'Z', f, 4);
  }

  /* ---------- cabelo ---------- */
  function hairBack(t, h) {
    switch (t) {
      case 'long': return P('M42 84C36 26 164 26 158 84L166 152Q134 166 128 140H72Q66 166 34 152Z', h);
      case 'curly': return P('M44 122C14 118 14 78 34 70C26 38 58 14 82 24C98 6 136 10 142 34C172 36 180 74 164 84C180 104 164 126 148 120Z', h);
      case 'pony': return P('M144 56C196 34 196 112 168 126C176 94 162 84 146 88Z', h);
      case 'pig': return P('M50 70C8 48 4 104 24 124C30 104 44 100 54 94ZM150 70C192 48 196 104 176 124C170 104 156 100 146 94Z', h);
      case 'mullet': return P('M48 80L40 156Q100 176 160 156L152 80Z', h);
      case 'bun': return C(100, 24, 21, h);
    }
    return '';
  }
  function hairFront(t, h) {
    switch (t) {
      case 'short': return P('M43 84C38 28 162 28 157 84C148 66 132 62 118 66C96 72 66 58 43 84Z', h);
      case 'side': case 'mullet': return P('M43 86C36 22 170 18 157 86C152 64 132 60 88 52C78 70 58 68 43 86Z', h);
      case 'long': case 'pony': case 'bun': case 'pig': return P('M43 88C36 26 164 26 157 88C146 60 120 56 100 46C84 62 54 60 43 88Z', h);
      case 'bob': return P('M38 122C26 22 174 22 162 122Q148 128 146 112V72Q100 62 54 72V112Q52 128 38 122Z', h);
      case 'curly': return P('M45 78C40 52 58 38 74 46C82 30 104 32 110 44C124 32 154 44 155 78C140 60 128 70 116 62C100 74 84 58 72 68C62 64 52 68 45 78Z', h);
      case 'mohawk': return P('M84 44L74 6L92 20L100 -2L110 20L128 6L117 44Q100 38 84 44Z', h);
      case 'spiky': return P('M43 82L32 52L52 54L52 26L74 38L86 14L102 34L122 14L130 38L152 28L150 54L170 54L157 82C142 60 62 60 43 82Z', h);
      case 'bald': return P('M44 98C32 92 34 70 46 68C52 78 50 90 44 98ZM156 98C168 92 166 70 154 68C148 78 150 90 156 98Z', h);
      case 'tuft': return L('M100 38Q92 20 104 16Q116 14 112 24', h === c('branco') ? INK : h, 7);
      case 'topete': return P('M46 76C34 60 48 14 104 16C152 12 172 40 154 78C146 56 128 58 108 54C84 62 60 54 46 76Z', h);
    }
    return '';
  }

  /* ---------- chapéus ---------- */
  function hat(t, k) {
    switch (t) {
      case 'cap': return P('M46 62C46 16 154 16 154 62Q100 48 46 62Z', c(k, COR.vermelho)) + P('M96 54Q168 44 188 68Q140 72 96 62Z', c(k, COR.vermelho)) + C(100, 27, 4, INK, 0);
      case 'chef': return P('M58 60V36C28 34 34 -4 64 4C74 -20 126 -20 136 4C166 -4 172 34 142 36V60Q100 50 58 60Z', '#fff') + L('M80 40V26M100 38V22M120 40V26', '#c9c4d6', 4);
      case 'coroa': return P('M54 58L46 10L76 32L100 2L124 32L154 10L146 58Q100 46 54 58Z', COR.amarelo) + C(100, 38, 6, COR.vermelho, 3) + C(72, 42, 4, COR.azul, 3) + C(128, 42, 4, COR.azul, 3);
      case 'festa': return P('M66 50L104 -26L134 48Q100 38 66 50Z', c(k, COR.roxo)) + L('M80 24L126 30M92 0L114 4', COR.amarelo, 6) + C(104, -26, 9, COR.rosa, 4);
      case 'cowboy': return P('M12 56Q36 74 100 60Q164 74 188 56Q176 42 144 50L136 8Q118 16 100 6Q82 16 64 8L56 50Q24 42 12 56Z', c(k, COR.marrom)) + L('M57 46Q100 56 143 46', COR.amarelo, 6);
      case 'gorro': return P('M44 62C42 6 158 6 156 62Z', c(k, COR.teal)) + R(38, 50, 124, 20, 9, c(k, COR.teal)) + C(100, 12, 13, '#fff');
      case 'policia': return P('M44 40Q100 -14 156 40L150 58Q100 44 50 58Z', c(k, COR.marinho)) + P('M50 57Q100 43 150 57Q142 74 100 68Q58 74 50 57Z', INK, 3) + star(100, 32, 13, COR.amarelo);
      case 'capacete': return P('M42 64C40 8 160 8 158 64Z', c(k, COR.amarelo)) + P('M86 60V14Q100 6 114 14V60Z', c(k, COR.amarelo)) + R(32, 56, 136, 13, 6, c(k, COR.amarelo));
      case 'mago': return P('M54 52L92 -40Q104 -22 126 -20L146 52Z', c(k, COR.roxo)) + P('M24 60Q100 30 176 60Q100 80 24 60Z', c(k, COR.roxo)) + star(98, 18, 10, COR.amarelo);
      case 'noel': return P('M46 58C50 0 122 -14 172 34L160 48C146 34 150 46 154 58Z', COR.vermelho) + C(170, 42, 13, '#fff') + R(38, 48, 124, 20, 10, '#fff');
      case 'cartola': return P('M62 50L58 -18H142L138 50Z', c(k, COR.preto)) + F('M61 30H139L138 46H62Z', COR.vermelho) + E(100, 53, 66, 11, c(k, COR.preto));
      case 'aureola': return '<ellipse cx="100" cy="14" rx="40" ry="11" fill="none" stroke="' + INK + '" stroke-width="15"/><ellipse cx="100" cy="14" rx="40" ry="11" fill="none" stroke="' + COR.amarelo + '" stroke-width="7"/>';
      case 'chifres': return P('M60 50Q34 34 42 4Q56 26 82 38ZM140 50Q166 34 158 4Q144 26 118 38Z', COR.vermelho);
      case 'formatura': return P('M56 56V34H144V56Q100 44 56 56Z', INK) + P('M100 4L182 30L100 54L18 30Z', c(k, COR.preto)) + L('M100 30L160 38V66', COR.amarelo, 5) + C(160, 70, 6, COR.amarelo, 3);
      case 'laco': return P('M132 42L104 26V62ZM132 42L164 28V60Z', c(k, COR.rosa)) + C(133, 43, 8, c(k, COR.rosa));
      case 'headset': return L('M44 88C36 10 164 10 156 88', INK, 14) + L('M44 88C36 10 164 10 156 88', c(k, COR.azul), 5) + R(30, 74, 22, 40, 9, c(k, COR.azul)) + R(148, 74, 22, 40, 9, c(k, COR.azul));
      case 'pirata': return P('M26 58C40 -14 160 -14 174 58Q100 34 26 58Z', COR.preto) + '<g transform="translate(100 24) scale(.5)">' + OBJ.caveira() + '</g>';
      case 'helice': return P('M46 62C46 16 154 16 154 62Q100 48 46 62Z', COR.azul) + P('M82 52Q84 28 100 26Q116 28 118 52Q100 48 82 52Z', COR.amarelo) + L('M100 26V12', null, 5) + P('M100 12Q66 -6 64 10Q74 20 100 12Q134 -6 136 10Q126 20 100 12Z', COR.vermelho, 4);
      case 'touca': return P('M42 84C34 14 166 14 158 84Q100 46 42 84Z', c(k, '#fff')) + R(86, 24, 28, 9, 1, COR.vermelho, 0) + R(95, 15, 9, 28, 1, COR.vermelho, 0);
      case 'capuz': return P('M36 128C10 10 190 10 164 128Q150 138 148 100C146 46 54 46 52 100Q50 138 36 128Z', c(k, COR.preto));
      case 'veu': return P('M50 60C50 20 150 20 150 60L176 176Q150 170 146 120L142 66Q100 44 58 66L54 120Q50 170 24 176Z', '#ffffffcc') + C(72, 44, 8, COR.rosa, 4) + C(100, 35, 9, '#fff', 4) + C(128, 44, 8, COR.rosa, 4);
    }
    return '';
  }

  /* ---------- rosto ---------- */
  /* olhos de ponto; dk = cabeça escura, ganha fundo branco */
  function eyes(t, dk) {
    var a = 79, b = 121, y = 87, k = dk ? '#fff' : INK;
    function d(dx, dy, r) { r = r || 8.5; return (dk ? C(a, y, 16, '#fff', 0) + C(b, y, 16, '#fff', 0) : '') + C(a + (dx || 0), y + (dy || 0), r, INK, 0) + C(b + (dx || 0), y + (dy || 0), r, INK, 0); }
    switch (t) {
      case 'wide': return C(a, y, 16, '#fff', 4.5) + C(b, y, 16, '#fff', 4.5) + C(a, y, 5, INK, 0) + C(b, y, 5, INK, 0) + L('M64 58Q76 49 88 57M112 57Q124 49 136 58', k, 5);
      case 'angry': return d(0, 3) + L('M60 64L92 79M140 64L108 79', k, 8);
      case 'sleepy': return d(0, 4, 7) + L('M64 82H94M106 82H136', k, 6);
      case 'happy': return L('M66 91Q79 73 92 91M108 91Q121 73 134 91', k, 7);
      case 'cry': return d(0, 0) + L('M62 70L90 60M138 70L110 60', k, 6) + P('M68 100Q59 118 68 121Q79 118 72 100ZM132 100Q123 118 132 121Q143 118 136 100Z', '#7fd0ff', 3.5);
      case 'dizzy': return L('M68 77L90 99M90 77L68 99M110 77L132 99M132 77L110 99', k, 7);
      case 'love': return '<g transform="translate(78 90) scale(.52)">' + OBJ.coracao() + '</g><g transform="translate(122 90) scale(.52)">' + OBJ.coracao() + '</g>';
      case 'shifty': return d(7, 1) + L('M64 68H94M112 66L140 57', k, 6.5);
      case 'dot': return d(0, 0, 6);
      case 'closed': return L('M66 86Q79 98 92 86M108 86Q121 98 134 86', k, 6.5);
    }
    return d();
  }
  function mouth(t) {
    switch (t) {
      case 'grin': return P('M72 108Q100 116 128 108Q124 134 100 134Q76 134 72 108Z', '#8e2039', 4.5) + F('M77 111Q100 118 123 111L121 118Q100 124 79 118Z', '#fff');
      case 'sad': return L('M82 124Q100 108 118 124', null, 5.5);
      case 'scream': return P('M100 104C122 104 120 136 100 136C80 136 78 104 100 104Z', '#8e2039', 4.5) + F('M89 128Q100 119 111 128Q106 134 100 134Q94 134 89 128Z', '#ff8095');
      case 'flat': return L('M84 118H116', null, 5.5);
      case 'teeth': return P('M74 108H126Q128 130 116 130H84Q72 130 74 108Z', '#fff', 4.5) + L('M75 119H125M88 108V130M100 108V130M112 108V130', null, 3);
      case 'tongue': return P('M94 118Q96 140 107 138Q118 136 114 116Z', '#ff8095', 4) + L('M78 112Q100 126 122 112', null, 5.5);
      case 'smirk': return L('M84 118Q106 122 122 107', null, 5.5);
      case 'o': return E(100, 118, 8, 9, '#8e2039', 4.5);
    }
    return L('M80 110Q100 128 120 110', null, 5.5);
  }
  function face2(sp) {
    var s = '';
    switch (sp.b) {
      case 'barba': s += P('M46 96C44 156 156 156 154 96C142 110 130 102 100 102C70 102 58 110 46 96Z', sp.hc) ; break;
      case 'cavanhaque': s += P('M86 128Q100 122 114 128L108 146Q100 152 92 146Z', sp.hc, 4); break;
    }
    return s;
  }
  function extras(sp) {
    var s = '';
    if (sp.b === 'escova') s += R(91, sp.k === 'dog' ? 111 : 103, 18, 11, 2, INK, 2);
    if (sp.b === 'bigode') s += P('M100 106Q82 94 64 112Q82 120 100 111Q118 120 136 112Q118 94 100 106Z', sp.hc, 4);
    switch (sp.g) {
      case 'round': s += C(78, 88, 21, '#ffffff22', 4.5) + C(122, 88, 21, '#ffffff22', 4.5) + L('M99 86H101M57 84L46 80M143 84L154 80', null, 5); break;
      case 'shades': s += P('M54 74H146L142 98Q124 108 108 90H92Q76 108 58 98Z', INK, 4) + L('M66 82L76 92M116 82L126 92', '#ffffff88', 4); break;
      case 'vr': s += R(50, 66, 100, 42, 12, c('cinza')) + F('M60 76H140V98H60Z', '#2f3e63') + L('M70 82L84 94', '#8fe3ff', 5); break;
      case 'mono': s += C(122, 88, 21, '#ffffff33', 4.5) + L('M140 98Q150 120 142 140', COR.amarelo, 3); break;
      case 'mask': s += P('M60 102Q100 92 140 102L134 132Q100 146 66 132Z', '#bfeef0', 4.5) + L('M60 104L46 94M140 104L154 94M76 113H124M78 123H122', null, 3); break;
      case 'patch': s += L('M46 64L154 84', null, 5) + E(122, 88, 19, 18, INK, 0); break;
      case 'blind': s += P('M46 76Q100 66 154 76V100Q100 92 46 100Z', INK, 3); break;
    }
    return s;
  }

  /* ---------- roupa ---------- */
  var BODY = 'M68 134Q100 130 132 134L138 206Q100 214 62 206Z';
  function outfit(sp) {
    var k = c(sp.oc, COR.azul), t = sp.o, s;
    if (t === 'dress' || t === 'robe') {
      s = P('M74 134Q100 126 126 134Q136 160 160 222Q100 236 40 222Q64 160 74 134Z', k);
      return s + (t === 'dress' ? L('M66 172Q100 182 134 172', '#ffffffaa', 6) : L('M100 134V230', null, 4));
    }
    s = P(BODY, k);
    switch (t) {
      case 'suit': s += P('M84 131L100 172L116 131Z', '#fff', 4) + P('M96 138H104L108 164L100 174L92 164Z', COR.vermelho, 3) + L('M84 131L98 178V208M116 131L102 178', null, 4); break;
      case 'stripes': s += '<g stroke="#fff" stroke-width="9" fill="none"><path d="M69 154Q100 160 131 154M68 175Q100 181 132 175M66 195Q100 202 134 195"/></g>' + P(BODY, 'none'); break;
      case 'apron': s += P('M80 142H120V160Q132 164 133 206Q100 212 67 206Q68 164 80 160Z', '#fff', 4) + L('M84 184H116', null, 3.5); break;
      case 'coat': s += L('M100 134V210M84 132L98 156M116 132L102 156', null, 4) + F('M112 172h18v5h-18z', COR.azul); break;
      case 'jersey': s += T(100, 192, 42, '10', '#fff'); break;
      case 'badge': s += star(120, 156, 11, COR.amarelo) + L('M66 188Q100 195 134 188', INK, 8) + R(91, 183, 18, 15, 2, COR.amarelo, 3); break;
      case 'heart': s += '<g transform="translate(100 172) scale(.62)">' + OBJ.coracao() + '</g>'; break;
      case 'dots': s += C(80, 156, 6, '#fff', 0) + C(108, 150, 6, '#fff', 0) + C(94, 176, 6, '#fff', 0) + C(124, 172, 6, '#fff', 0) + C(74, 192, 6, '#fff', 0) + C(112, 196, 6, '#fff', 0); break;
      case 'overall': s += P('M78 158H122V178H136L138 206Q100 214 62 206L64 178H78Z', COR.azul, 4) + L('M80 158L72 134M120 158L128 134', COR.azul, 9) + R(90, 166, 20, 14, 2, '#6fb0f2', 3); break;
      case 'tank': s += P('M70 134Q78 146 74 160L64 136ZM130 134Q122 146 126 160L136 136Z', sp.pele, 0); break;
      case 'skull': s += '<g transform="translate(100 174) scale(.6)">' + OBJ.caveira() + '</g>'; break;
      case 'hood': s += L('M88 134V154M112 134V154', '#fff', 4) + P('M76 182H124L130 206H70Z', 'none', 4); break;
      case 'diaper': s = P(BODY, sp.pele) + C(100, 166, 3, INK, 0) + P('M63 178Q100 187 137 178L138 208Q100 219 62 208Z', '#fff'); break;
    }
    return s;
  }

  function limb(d) { return L(d, INK, 8.5); }
  function mao(x, y) { return C(x, y, 8.5, INK, 0); }
  function arms(sp, sleeve) {
    var a = sp.a, s = '';
    if (sp.k === 'bird') return (sp.p && OBJ[sp.p] ? '<g transform="translate(172 168) scale(.92)">' + OBJ[sp.p]() + '</g>' : '') + P('M58 146Q24 160 34 190Q56 188 64 170ZM142 146Q176 160 166 190Q144 188 136 170Z', sp.pele);
    var l = a === 'up' ? ['M66 148Q34 140 26 106', 26, 100] : a === 'hips' ? ['M64 148Q26 162 58 184', 60, 184] : ['M64 148Q40 162 40 186', 40, 190];
    var r = a === 'up' && !sp.p ? ['M134 148Q166 140 174 106', 174, 100] : sp.p ? ['M136 148Q158 164 168 150', 170, 148] : a === 'hips' ? ['M136 148Q174 162 142 184', 140, 184] : ['M136 148Q160 162 160 186', 160, 190];
    s += limb(l[0], sleeve) + mao(l[1], l[2]) + limb(r[0], sleeve);
    if (sp.p && OBJ[sp.p]) s += '<g transform="translate(172 140) scale(' + (sp.p === 'violao' ? .95 : .92) + ')">' + OBJ[sp.p]() + '</g>';
    return s + mao(r[1], r[2]);
  }
  function legs(sp) {
    if (sp.k === 'bird') return L('M82 206V236M72 238H92M118 206V236M108 238H128', '#e9862b', 7);
    return limb('M82 206Q80 224 76 242') + limb('M118 206Q120 224 124 242');
  }

  /* ---------- cabeças de bicho e afins ---------- */
  function escuro(h) { var n = parseInt(String(h).slice(1), 16); return (n >> 16) * .3 + (n >> 8 & 255) * .59 + (n & 255) * .11 < 105; }
  function head(sp) {
    var p = sp.pele, y = eyes(sp.e, escuro(p)), m = mouth(sp.m), base = P('M42 88C40 22 160 22 158 88C158 128 134 146 100 146C66 146 42 128 42 88Z', p);
    switch (sp.k) {
      case 'cat': return P('M48 74L40 18L80 42ZM152 74L160 18L120 42Z', p) + F('M52 54L50 34L66 44ZM148 54L150 34L134 44Z', COR.rosa) + base + y + P('M92 104H108L100 113Z', COR.rosa, 3) + L('M100 113Q98 124 86 121M100 113Q102 124 114 121M56 106L28 100M56 114L30 120M144 106L172 100M144 114L170 120', null, 4);
      case 'dog': return base + E(100, 114, 30, 23, '#fff4e2', 4) + y + E(100, 104, 11, 8, INK, 0) + P('M92 122Q94 142 102 142Q112 140 108 122Z', '#ff8095', 4) + L('M82 116Q92 126 100 114Q108 126 118 116', null, 4.5) + P('M52 50C20 40 16 100 36 114C52 106 48 74 60 58ZM148 50C180 40 184 100 164 114C148 106 152 74 140 58Z', INK === p ? '#555' : sp.hc);
      case 'capy': return P('M54 52Q44 30 60 28Q74 32 74 46ZM146 52Q156 30 140 28Q126 32 126 46Z', p) + P('M42 80C42 28 158 28 158 80V112C158 152 42 152 42 112Z', p) + E(100, 118, 42, 28, '#8b5a34') + C(86, 110, 5, INK, 0) + C(114, 110, 5, INK, 0) + L('M100 120V130M84 132Q100 138 116 132', null, 4) + L('M56 80Q66 86 76 80M124 80Q134 86 144 80', null, 6);
      case 'bird': return base + P('M84 46Q70 18 91 22Q97 2 108 21Q130 16 116 46Z', COR.vermelho, 4) + y + P('M76 106Q100 94 124 106Q116 126 100 126Q84 126 76 106Z', COR.laranja) + L('M78 110Q100 116 122 110', null, 4);
      case 'shark': return P('M82 44Q92 2 126 -6Q116 18 124 46Z', p) + base + P('M50 108Q100 92 150 108Q144 146 100 146Q56 146 50 108Z', '#fff', 4) + y + P('M66 110Q100 102 134 110Q128 136 100 136Q72 136 66 110Z', '#8e2039', 4) + P('M68 110L77 122L86 108L95 121L104 107L113 121L122 109L130 120L133 110Q100 101 68 110Z', '#fff', 3) + L('M46 98L56 102M45 108L54 111M154 98L144 102M155 108L146 111', null, 4);
      case 'robo': return L('M100 34V14', null, 6) + C(100, 10, 8, COR.vermelho) + R(28, 74, 18, 32, 5, COR.cinza) + R(154, 74, 18, 32, 5, COR.cinza) + R(44, 36, 112, 106, 18, p) + y + R(74, 112, 52, 17, 5, '#fff', 4) + L('M87 112V129M100 112V129M113 112V129', null, 3);
      case 'alien': return P('M100 146C64 132 32 92 42 56C52 20 148 20 158 56C168 92 136 132 100 146Z', p) + P('M54 74Q86 70 92 104Q58 108 54 74ZM146 74Q114 70 108 104Q142 108 146 74Z', INK, 3) + E(68, 84, 6, 4, '#fff', 0) + E(126, 84, 6, 4, '#fff', 0) + L('M90 122Q100 128 110 122', null, 4);
      case 'caveira': return P('M70 124V144H130V124C164 108 164 30 100 30C36 30 36 108 70 124Z', '#fff') + E(78, 86, 17, 18, INK, 0) + E(122, 86, 17, 18, INK, 0) + C(80, 88, 4, COR.vermelho, 0) + C(120, 88, 4, COR.vermelho, 0) + P('M94 112L100 102L106 112Z', INK, 2) + L('M86 128V143M100 128V143M114 128V143', null, 4);
      case 'baby': return base + E(66, 112, 9, 6, '#ff9d9d', 0) + E(134, 112, 9, 6, '#ff9d9d', 0) + y + m;
    }
    var velho = sp.hc === COR.cinza || sp.hc === COR.branco;
    return base + face2(sp) + y + m + (velho && !sp.b ? L('M66 112Q62 120 68 127M134 112Q138 120 132 127', INK, 3) : '') + (velho && sp.h === 'bald' ? L('M84 50Q100 46 116 50M88 60Q100 57 112 60', INK, 3) : '');
  }

  function parse(txt) {
    var sp = { k: 'human', s: '1', h: '', o: 'tee', e: '', m: '', shoe: COR.preto };
    if (typeof txt === 'object') return txt;
    String(txt || '').split(' ').forEach(function (q) {
      var i = q.indexOf(':'), v = q.slice(i + 1).split('/'), k = q.slice(0, i);
      if (!k) return; sp[k] = v[0]; if (v[1]) sp[k + 'c'] = v[1];
    });
    sp.hc = c(sp.hc, COR.preto);
    var bicho = { cat: COR.laranja, dog: '#e8b06b', capy: '#b07a4a', bird: '#fff', robo: '#a8c7d8', shark: '#7fa3bd', alien: COR.lima, caveira: '#fff' };
    sp.pele = sp.pc ? c(sp.pc) : bicho[sp.k] ? (sp.kc ? c(sp.kc) : bicho[sp.k]) : PELE[+sp.s] || PELE[1];
    if (sp.k === 'dog' && !/h:/.test(txt)) sp.hc = COR.marrom;
    return sp;
  }
  function rope() {
    var s = '', i, y; for (i = 0; i < 3; i++) { y = 160 + i * 14; s += L('M46 ' + y + 'Q100 ' + (y + 14) + ' 154 ' + y, INK, 13) + L('M46 ' + y + 'Q100 ' + (y + 14) + ' 154 ' + y, '#e8c27a', 6); }
    return s;
  }
  function one(sp, opt) {
    var out = outfit(sp), sl = sp.o === 'diaper' || sp.o === 'tank' ? sp.pele : c(sp.oc, COR.azul), s;
    if (sp.k !== 'human' && sp.k !== 'baby' && sp.o === 'tee' && !sp.oc) { out = P(BODY, sp.pele) + E(100, 178, 26, 30, '#ffffff66', 0); sl = sp.pele; }
    if (sp.k === 'cat') out = L('M140 200Q184 206 176 164', INK, 21) + L('M140 200Q184 206 176 164', sp.pele, 11) + out;
    s = hairBack(sp.h, sp.hc) + legs(sp) + (sp.o === 'dress' || sp.o === 'robe' ? out : out);
    if (opt && opt.rope) s += rope(); else s += arms(sp, sl);
    s += head(sp) + hairFront(sp.h, sp.hc) + hat(sp.t, sp.tc) + extras(sp);
    if (opt && opt.rope && sp.p && OBJ[sp.p]) s += '<g transform="translate(174 206) scale(.8)">' + OBJ[sp.p]() + '</g>';
    return s;
  }
  function wrap(vb, s, cls) { return '<svg class="' + (cls || '') + '" viewBox="' + vb + '" fill="none" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg">' + s + '</svg>'; }

  /* opt: rope (amarrado), e/m (força expressão) */
  function person(rec, opt) {
    opt = opt || {}; var sp = parse(rec), n = +sp.n || 1, s;
    if (opt.e) sp.e = opt.e; if (opt.m) sp.m = opt.m; if (opt.t && !sp.t) sp.t = opt.t;
    if (sp.obj && OBJ[sp.obj]) {
      s = E(100, 236, 72, 10, '#00000026', 0) + '<g transform="translate(100 140) scale(2.5)">' + OBJ[sp.obj]() + '</g>';
      if (sp.obj !== 'interroga') s += '<g transform="translate(20 70) scale(.8)">' + eyes(opt.e || 'wide') + mouth(opt.m || sp.m || 'o') + '</g>';
      return wrap('-6 -44 212 296', s, opt.cls);
    }
    var o1 = one(sp, opt), sh = E(100, 240, 66, 9, '#00000026', 0);
    if (n < 2) s = sh + o1;
    else {
      var pos = n === 2 ? [[-22, 40, .74], [76, 44, .74]] : [[-28, 6, .62], [104, 6, .62], [30, 84, .68]];
      s = E(100, 240, 90, 10, '#00000026', 0);
      pos.forEach(function (q, i) {
        var z = parse(rec); if (opt.e) z.e = opt.e; if (opt.m) z.m = opt.m;
        if (sp.k === 'human' || sp.k === 'baby') { z.pele = PELE[(+sp.s + i * 2) % 6]; if (i && !sp.same) z.oc = ['', 'amarelo', 'verde'][i]; }
        s += '<g transform="translate(' + q[0] + ' ' + q[1] + ') scale(' + q[2] + ')">' + one(z, opt) + '</g>';
      });
    }
    return wrap('-6 -44 212 296', s, opt.cls);
  }
  function icon(n, cls) { return wrap('-46 -84 92 130', '<g>' + (OBJ[n] || OBJ.interroga)() + '</g>', cls); }

  function pick(a, n) { return a[n % a.length]; }
  function avatar(seed, cls) {
    seed = Math.abs(seed | 0) + 7; function r(k) { var x = Math.sin(seed * 12.9898 + k * 78.233) * 43758.5453; return Math.floor((x - Math.floor(x)) * 997); }
    var rec = 's:' + r(1) % 6 + ' h:' + pick(['short', 'long', 'bun', 'curly', 'mohawk', 'spiky', 'bob', 'pony', 'pig', 'topete', 'bald', 'mullet', 'side'], r(2)) + '/' + pick(['preto', 'castanho', 'loiro', 'ruivo', 'preto', 'rosa', 'teal'], r(3)) +
      ' o:' + pick(['tee', 'stripes', 'dots', 'hood', 'heart', 'jersey'], r(4)) + '/' + pick(['vermelho', 'azul', 'amarelo', 'roxo', 'teal', 'laranja', 'verde', 'rosa'], r(5)) +
      ' e:' + pick(['', 'happy', 'shifty', 'sleepy', 'angry', '', 'wide'], r(6)) + ' m:' + pick(['smile', 'grin', 'tongue', 'smirk', 'teeth', 'o'], r(7));
    var t = pick(['', '', '', 'cap/azul', 'festa', 'gorro', 'cowboy', 'laco', 'headset', 'pirata', 'helice', ''], r(8)), g = pick(['', '', '', 'round', 'shades', ''], r(9)), b = pick(['', '', '', '', 'bigode', 'barba'], r(10));
    if (t) rec += ' t:' + t; if (g) rec += ' g:' + g; if (b) rec += ' b:' + b;
    return wrap('4 -34 192 192', one(parse(rec)), cls);
  }

  /* ---------- o bonde ---------- */
  function trolley(cls) { return '<img class="bondinho ' + (cls || '') + '" src="/bonde1.png" alt="">'; }

  /* ---------- cenário 1920x1080 ---------- */
  /* ---- mapa em perspectiva ----
     s = tamanho aparente (0 no horizonte, 1 bem perto da tela). Os trilhos A e B
     se separam em s=.1 e vêm na direção de quem assiste. */
  var HZ = 400;
  function desvio(s) { return s < .1 ? 0 : 430 * (1 - Math.exp(-(s - .1) / .28)); }
  function chao(s, lado, off) { // ponto do trilho, com 'off' de lado, já na tela
    function m(q) { return [(lado === 'A' ? -1 : lado === 'B' ? 1 : 0) * desvio(q) / q, 600 / q]; }
    var a = m(s * .98), b = m(s * 1.02), p = m(s), tx = b[0] - a[0], tz = b[1] - a[1], n = Math.sqrt(tx * tx + tz * tz) || 1;
    var X = p[0] - tz / n * (off || 0), Z = p[1] + tx / n * (off || 0), q = 600 / Z;
    return [960 + X * q, HZ + 680 * q];
  }
  function poli(pts) { return 'M' + pts.map(function (p) { return p[0].toFixed(1) + ' ' + p[1].toFixed(1); }).join('L') + 'Z'; }
  function faixaChao(lado, a, b, o1, o2) {
    var e = [], d = [], i, s; for (i = 0; i <= 40; i++) { s = a * Math.pow(b / a, i / 40); e.push(chao(s, lado, o1)); d.unshift(chao(s, lado, o2)); }
    return poli(e.concat(d));
  }
  function via(lado, a, b) {
    var s = '', z, q, q2;
    for (z = 600 / a; z > 600 / b; z -= z > 3500 ? 260 : 130) { q = 600 / z; q2 = 600 / (z - 48);
      s += P(poli([chao(q, lado, -165), chao(q, lado, 165), chao(q2, lado, 165), chao(q2, lado, -165)]), '#a9713f', Math.max(1, Math.min(6, q * 8))); }
    return s + F(faixaChao(lado, a, b, -128, -104), INK) + F(faixaChao(lado, a, b, 104, 128), INK);
  }
  function luz(lado) { return wrap('0 0 1920 1080', F(faixaChao(lado, .1, 1.3, -215, 215), '#ffcf33')); }
  function scene() {
    var s = '<rect width="1920" height="1080" fill="#fff"/>', i, a, r1, w, x, y, q, cx = 960, cy = HZ;
    function n(k) { var v = Math.sin(k * 91.7 + 13.3) * 43758.5453; return v - Math.floor(v); }
    for (i = 0; i < 64; i++) { // linhas de velocidade saindo do horizonte
      a = Math.PI * (1.015 + .97 * (i + n(i) * .7) / 64); r1 = 330 + n(i + 99) * 330; w = .003 + n(i + 200) * .0085;
      s += '<path fill="' + INK + '" d="M' + [[a, r1], [a - w, 1500], [a + w, 1500]].map(function (k) { return (cx + Math.cos(k[0]) * k[1] * 1.5).toFixed(0) + ' ' + (cy + Math.sin(k[0]) * k[1]).toFixed(0); }).join('L') + 'Z"/>';
    }
    /* morros, casinhas e palmeiras no horizonte */
    s += P('M-20 440V350Q90 270 200 340Q250 250 320 236Q392 236 420 340Q520 300 610 372L640 440Z', '#7cc58a', 6) + P('M1290 440Q1360 330 1460 350Q1530 250 1640 300Q1720 260 1790 330Q1860 300 1940 340V440Z', '#7cc58a', 6);
    [[640, 44, 50, '#ffcf4a'], [688, 40, 70, '#8fd3f4'], [732, 46, 42, '#e8622c'], [1132, 44, 60, '#e5383b'], [1180, 40, 44, '#a5e3c8'], [1224, 48, 66, '#ffcf4a']].forEach(function (h) {
      s += R(h[0], 416 - h[2], h[1], h[2] + 10, 2, h[3], 4.5) + P('M' + (h[0] - 6) + ' ' + (416 - h[2]) + 'l' + (h[1] / 2 + 6) + ' -20l' + (h[1] / 2 + 6) + ' 20Z', '#b5512f', 4.5) + F('M' + (h[0] + 9) + ' ' + (428 - h[2]) + 'h9v11h-9zM' + (h[0] + 25) + ' ' + (428 - h[2]) + 'h9v11h-9z', INK);
    });
    [[590, 1], [1306, 1.1]].forEach(function (h) { s += '<g transform="translate(' + h[0] + ' 424) scale(' + h[1] + ')">' + L('M0 0Q8 -46 0 -84', INK, 11) + L('M0 0Q8 -46 0 -84', '#a9713f', 4) + P('M0 -84Q-34 -106 -46 -70Q-22 -84 0 -84Q-20 -124 6 -124Q12 -104 0 -84Q26 -118 48 -88Q22 -92 0 -84Q34 -84 38 -58Q16 -76 0 -84Z', '#43a866', 4.5) + '</g>'; });
    s += '<path fill="#fff" d="M0 430Q960 388 1920 430V1080H0Z"/><path fill="' + INK + '" d="M0 426Q960 380 1920 426V440Q960 396 0 440Z"/>';
    for (i = 0; i < 34; i++) { q = .06 + n(i + 50) * n(i + 50) * .95; x = 30 + n(i + 7) * 1860; y = HZ + 40 + 640 * q; w = 14 + q * 40;
      s += i % 3 ? L('M' + x.toFixed(0) + ' ' + y.toFixed(0) + 'h' + w.toFixed(0), INK, 3 + q * 4) : P('M' + x.toFixed(0) + ' ' + y.toFixed(0) + 'l' + (-w * .45).toFixed(1) + ' ' + (-w * .7).toFixed(1) + 'l' + (w * .4).toFixed(1) + ' ' + (w * .3).toFixed(1) + 'l' + (w * .15).toFixed(1) + ' ' + (-w * .8).toFixed(1) + 'l' + (w * .15).toFixed(1) + ' ' + (w * .8).toFixed(1) + 'l' + (w * .4).toFixed(1) + ' ' + (-w * .3).toFixed(1) + 'Z', '#43a866', 2 + q * 3); }
    s += via('', .02, .1) + via('A', .1, 1.3) + via('B', .1, 1.3);
    return '<svg viewBox="0 0 1920 1080" fill="none" stroke-linecap="round" stroke-linejoin="round" preserveAspectRatio="xMidYMid slice">' + s + '</svg>';
  }
  function pow() { return wrap('-110 -110 220 220', star(0, 0, 104, COR.amarelo, 11, .66) + star(0, 0, 70, '#fff', 9, .7) + T(0, 17, 48, 'POU!', COR.vermelho)); }
  function ghost() { return wrap('0 0 100 120', P('M14 108V52C14 4 86 4 86 52V108L70 94L56 108L42 94L28 108Z', '#fff') + E(38, 50, 6, 9, INK, 0) + E(62, 50, 6, 9, INK, 0) + E(50, 72, 7, 9, INK, 0)); }

  /* verso da carta: raios cinza com o bonde bigodudo no meio */
  function verso() {
    var s = '<rect x="4" y="4" width="168" height="238" rx="16" fill="#fff"/><g fill="#cfcfcf">', i, a;
    for (i = 0; i < 12; i++) { a = i * Math.PI / 6; s += '<path d="M88 123L' + (88 + Math.cos(a) * 200).toFixed(1) + ' ' + (123 + Math.sin(a) * 200).toFixed(1) + 'L' + (88 + Math.cos(a + .26) * 200).toFixed(1) + ' ' + (123 + Math.sin(a + .26) * 200).toFixed(1) + 'Z"/>'; }
    s += '</g>' + '<image href="/bonde1.png" xlink:href="/bonde1.png" x="16" y="56" width="144" height="134"/>';
    return '<svg xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 176 246" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><defs><clipPath id="vs"><rect x="4" y="4" width="168" height="238" rx="16"/></clipPath></defs><g clip-path="url(#vs)">' + s + '</g><rect x="4" y="4" width="168" height="238" rx="16" stroke="' + INK + '" stroke-width="6"/></svg>';
  }
  function seta() { return '<svg class="seta" viewBox="0 0 120 80" fill="none" stroke="' + INK + '" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M112 8Q52 14 12 68"/><path fill="' + INK + '" d="M8 74L13 48L32 64Z"/></svg>'; }

  root.Arte = { verso: verso, chao: chao, luz: luz, seta: seta, person: person, icon: icon, avatar: avatar, trolley: trolley, scene: scene, pow: pow, ghost: ghost, OBJ: OBJ };
})(typeof window !== 'undefined' ? window : module.exports);

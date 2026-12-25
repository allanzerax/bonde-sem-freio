/* Desenhos do jogo: tudo é SVG montado por código, a partir de uma receita curta.
   Receita: "s:2 h:bun/cinza o:dress/rosa p:book e:happy m:smile"
   k espécie · s pele · h cabelo/cor · o roupa/cor · t chapéu/cor · e olhos · m boca
   g óculos · b barba · p objeto · a braços · n quantidade
   Evita sintaxe recente de propósito: navegador de TV costuma ser antigo. */
(function (root) {
  var INK = '#241a33';
  var COR = {
    preto: '#33293f', cinza: '#b9b6c6', branco: '#fdf8ee', castanho: '#7a4527', loiro: '#ffcf4a', ruivo: '#e8622c',
    rosa: '#ff7fae', vermelho: '#e5383b', azul: '#3a86e0', ceu: '#8fd3f4', verde: '#43a866', lima: '#a7d64b',
    amarelo: '#ffc72e', laranja: '#ff8f33', roxo: '#8655c9', teal: '#22a6a1', marrom: '#8f5a37', bege: '#e6c79c',
    marinho: '#2c3e73', vinho: '#8f2344', lilas: '#c9a7f0', menta: '#a5e3c8'
  };
  var PELE = ['#ffdcc2', '#f6bf94', '#dd9a68', '#b87345', '#8a5230', '#5e3722'];
  function c(n, d) { return COR[n] || n || d; }

  function P(d, f, w, x) { return '<path d="' + d + '" fill="' + (f || 'none') + '" stroke="' + INK + '" stroke-width="' + (w == null ? 5 : w) + '" ' + (x || '') + '/>'; }
  function F(d, f, o) { return '<path d="' + d + '" fill="' + f + '" stroke="none"' + (o ? ' opacity="' + o + '"' : '') + '/>'; }
  function L(d, col, w) { return '<path d="' + d + '" fill="none" stroke="' + (col || INK) + '" stroke-width="' + (w || 5) + '"/>'; }
  function C(x, y, r, f, w) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + (f || 'none') + '" stroke="' + INK + '" stroke-width="' + (w == null ? 5 : w) + '"/>'; }
  function E(x, y, a, b, f, w) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + a + '" ry="' + b + '" fill="' + (f || 'none') + '" stroke="' + INK + '" stroke-width="' + (w == null ? 5 : w) + '"/>'; }
  function R(x, y, w, h, r, f, s) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + r + '" fill="' + (f || 'none') + '" stroke="' + INK + '" stroke-width="' + (s == null ? 5 : s) + '"/>'; }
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
  function eyes(t) {
    var a = 78, b = 122, y = 88;
    function w(rx, ry, pr, dx, dy) { return E(a, y, rx, ry, '#fff', 4) + E(b, y, rx, ry, '#fff', 4) + C(a + (dx || 0), y + (dy || 0), pr, INK, 0) + C(b + (dx || 0), y + (dy || 0), pr, INK, 0) + C(a + (dx || 0) + 2, y + (dy || 0) - 2, 1.6, '#fff', 0) + C(b + (dx || 0) + 2, y + (dy || 0) - 2, 1.6, '#fff', 0); }
    switch (t) {
      case 'wide': return w(18, 20, 4.5) + L('M62 56Q74 48 86 56M114 56Q126 48 138 56', null, 5);
      case 'angry': return w(15, 14, 6, 2, 2) + L('M58 66L92 80M142 66L108 80', null, 8);
      case 'sleepy': return w(15, 14, 5, 0, 5) + P('M62 87A16 15 0 0 1 94 87ZM106 87A16 15 0 0 1 138 87Z', '#c98d78', 4);
      case 'happy': return L('M64 92Q78 72 92 92M108 92Q122 72 136 92', null, 6.5);
      case 'cry': return w(15, 17, 6, 0, 3) + L('M60 66L88 58M140 66L112 58', null, 5) + P('M66 104Q58 120 67 123Q77 120 70 104ZM134 104Q126 120 135 123Q145 120 138 104Z', '#6cc9ff', 3);
      case 'dizzy': return L('M66 78L90 100M90 78L66 100M110 78L134 100M134 78L110 100', null, 7);
      case 'love': return '<g transform="translate(78 90) scale(.52)">' + OBJ.coracao() + '</g><g transform="translate(122 90) scale(.52)">' + OBJ.coracao() + '</g>';
      case 'shifty': return w(15, 14, 6, 8, 1) + L('M62 70H92M108 66L138 60', null, 6);
      case 'dot': return C(a, y, 6, INK, 0) + C(b, y, 6, INK, 0);
      case 'closed': return L('M64 86Q78 98 92 86M108 86Q122 98 136 86', null, 6);
    }
    return w(15, 17, 6.5, 2, 1);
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
  var BODY = 'M70 134Q100 126 130 134Q144 144 146 206Q100 216 54 206Q56 144 70 134Z';
  function outfit(sp) {
    var k = c(sp.oc, COR.azul), t = sp.o, s;
    if (t === 'dress' || t === 'robe') {
      s = P('M74 134Q100 126 126 134Q136 160 160 222Q100 236 40 222Q64 160 74 134Z', k) + F('M118 136Q128 170 152 222Q134 227 122 228Q124 180 112 132Z', INK, .14);
      return s + (t === 'dress' ? L('M66 172Q100 182 134 172', '#ffffffaa', 6) : L('M100 134V230', null, 4));
    }
    s = P(BODY, k) + F('M122 133Q143 142 144 206Q130 210 118 210Q130 170 114 131Z', INK, .15);
    switch (t) {
      case 'suit': s += P('M84 131L100 172L116 131Z', '#fff', 4) + P('M96 138H104L108 164L100 174L92 164Z', COR.vermelho, 3) + L('M84 131L98 178V208M116 131L102 178', null, 4); break;
      case 'stripes': s += '<g stroke="#fff" stroke-width="9" fill="none"><path d="M65 154Q100 164 136 154M60 178Q100 188 141 178M58 199Q100 209 143 199"/></g>' + P(BODY, 'none'); break;
      case 'apron': s += P('M80 142H120V160Q138 164 138 206Q100 214 62 206Q62 164 80 160Z', '#fff', 4) + L('M84 184H116', null, 3.5); break;
      case 'coat': s += L('M100 134V210M84 132L98 156M116 132L102 156', null, 4) + F('M112 172h18v5h-18z', COR.azul); break;
      case 'jersey': s += T(100, 192, 42, '10', '#fff'); break;
      case 'badge': s += star(120, 156, 11, COR.amarelo) + L('M57 188Q100 198 143 188', INK, 8) + R(91, 183, 18, 15, 2, COR.amarelo, 3); break;
      case 'heart': s += '<g transform="translate(100 172) scale(.62)">' + OBJ.coracao() + '</g>'; break;
      case 'dots': s += C(80, 156, 6, '#fff', 0) + C(108, 150, 6, '#fff', 0) + C(94, 176, 6, '#fff', 0) + C(124, 172, 6, '#fff', 0) + C(74, 192, 6, '#fff', 0) + C(112, 196, 6, '#fff', 0); break;
      case 'overall': s += P('M78 158H122V182H144L146 206Q100 216 54 206L56 182H78Z', COR.azul, 4) + L('M80 158L72 134M120 158L128 134', COR.azul, 9) + R(90, 166, 20, 14, 2, '#6fb0f2', 3); break;
      case 'tank': s += P('M70 134Q78 146 74 160L64 136ZM130 134Q122 146 126 160L136 136Z', sp.pele, 0); break;
      case 'skull': s += '<g transform="translate(100 174) scale(.6)">' + OBJ.caveira() + '</g>'; break;
      case 'hood': s += L('M88 134V154M112 134V154', '#fff', 4) + P('M76 182H124L130 206H70Z', 'none', 4); break;
      case 'diaper': s = P(BODY, sp.pele) + C(100, 166, 3, INK, 0) + P('M52 178Q100 190 148 178L146 208Q100 222 54 208Z', '#fff'); break;
    }
    return s;
  }

  function limb(d, col, w) { return L(d, INK, (w || 13) + 10) + L(d, col, w || 13); }
  function arms(sp, sleeve) {
    var a = sp.a, s = '';
    if (sp.k === 'bird') return (sp.p && OBJ[sp.p] ? '<g transform="translate(172 168) scale(.92)">' + OBJ[sp.p]() + '</g>' : '') + P('M58 146Q24 160 34 190Q56 188 64 170ZM142 146Q176 160 166 190Q144 188 136 170Z', sp.pele);
    var l = a === 'up' ? ['M66 148Q34 140 26 106', 26, 100] : a === 'hips' ? ['M64 148Q26 162 58 184', 60, 184] : ['M64 148Q40 162 40 186', 40, 190];
    var r = a === 'up' && !sp.p ? ['M134 148Q166 140 174 106', 174, 100] : sp.p ? ['M136 148Q158 164 168 150', 170, 148] : a === 'hips' ? ['M136 148Q174 162 142 184', 140, 184] : ['M136 148Q160 162 160 186', 160, 190];
    s += limb(l[0], sleeve) + C(l[1], l[2], 11, sp.pele) + limb(r[0], sleeve);
    if (sp.p && OBJ[sp.p]) s += '<g transform="translate(172 140) scale(' + (sp.p === 'violao' ? .95 : .92) + ')">' + OBJ[sp.p]() + '</g>';
    return s + C(r[1], r[2], 11, sp.pele);
  }
  function legs(sp) {
    var q = sp.o === 'diaper' || sp.o === 'dress' || sp.k !== 'human' ? sp.pele : c('marinho');
    if (sp.k === 'bird') return L('M82 206V236M72 238H92M118 206V236M108 238H128', '#e9862b', 7);
    return limb('M80 204V228', q, 15) + limb('M120 204V228', q, 15) + P('M58 240Q58 226 78 227Q92 227 92 240Z', sp.shoe) + P('M108 240Q108 227 122 227Q142 226 142 240Z', sp.shoe);
  }

  /* ---------- cabeças de bicho e afins ---------- */
  function head(sp) {
    var p = sp.pele, y = sp.hf || eyes(sp.e), m = mouth(sp.m), base = P('M44 88C40 24 160 24 156 88C158 126 134 146 100 146C66 146 42 126 44 88Z', p) + F('M128 42C166 66 158 144 100 143C140 128 146 84 128 42Z', INK, .1);
    switch (sp.k) {
      case 'cat': return P('M48 74L40 18L80 42ZM152 74L160 18L120 42Z', p) + F('M52 54L50 34L66 44ZM148 54L150 34L134 44Z', COR.rosa) + base + y + P('M92 104H108L100 113Z', COR.rosa, 3) + L('M100 113Q98 124 86 121M100 113Q102 124 114 121M56 106L28 100M56 114L30 120M144 106L172 100M144 114L170 120', null, 4);
      case 'dog': return base + E(100, 114, 30, 23, '#fff4e2', 4) + y + E(100, 104, 11, 8, INK, 0) + P('M92 122Q94 142 102 142Q112 140 108 122Z', '#ff8095', 4) + L('M82 116Q92 126 100 114Q108 126 118 116', null, 4.5) + P('M52 50C20 40 16 100 36 114C52 106 48 74 60 58ZM148 50C180 40 184 100 164 114C148 106 152 74 140 58Z', INK === p ? '#555' : sp.hc);
      case 'capy': return P('M54 52Q44 30 60 28Q74 32 74 46ZM146 52Q156 30 140 28Q126 32 126 46Z', p) + P('M42 80C42 28 158 28 158 80V112C158 152 42 152 42 112Z', p) + E(100, 118, 42, 28, '#8b5a34') + C(86, 110, 5, INK, 0) + C(114, 110, 5, INK, 0) + L('M100 120V130M84 132Q100 138 116 132', null, 4) + L('M56 80Q66 86 76 80M124 80Q134 86 144 80', null, 6);
      case 'bird': return base + P('M84 46Q70 18 91 22Q97 2 108 21Q130 16 116 46Z', COR.vermelho, 4) + y + P('M76 106Q100 94 124 106Q116 126 100 126Q84 126 76 106Z', COR.laranja) + L('M78 110Q100 116 122 110', null, 4);
      case 'shark': return P('M82 44Q92 2 126 -6Q116 18 124 46Z', p) + base + P('M50 108Q100 92 150 108Q144 146 100 146Q56 146 50 108Z', '#fff', 4) + y + P('M66 110Q100 102 134 110Q128 136 100 136Q72 136 66 110Z', '#8e2039', 4) + P('M68 110L77 122L86 108L95 121L104 107L113 121L122 109L130 120L133 110Q100 101 68 110Z', '#fff', 3) + L('M46 98L56 102M45 108L54 111M154 98L144 102M155 108L146 111', null, 4);
      case 'robo': return L('M100 34V14', null, 6) + C(100, 10, 8, COR.vermelho) + R(28, 74, 18, 32, 5, COR.cinza) + R(154, 74, 18, 32, 5, COR.cinza) + R(44, 36, 112, 106, 18, p) + F('M136 38Q155 40 154 60V124Q152 139 136 140Z', INK, .12) + y + R(74, 112, 52, 17, 5, '#fff', 4) + L('M87 112V129M100 112V129M113 112V129', null, 3);
      case 'alien': return P('M100 146C64 132 32 92 42 56C52 20 148 20 158 56C168 92 136 132 100 146Z', p) + P('M54 74Q86 70 92 104Q58 108 54 74ZM146 74Q114 70 108 104Q142 108 146 74Z', INK, 3) + E(68, 84, 6, 4, '#fff', 0) + E(126, 84, 6, 4, '#fff', 0) + L('M90 122Q100 128 110 122', null, 4);
      case 'caveira': return P('M70 124V144H130V124C164 108 164 30 100 30C36 30 36 108 70 124Z', '#fff') + E(78, 86, 17, 18, INK, 0) + E(122, 86, 17, 18, INK, 0) + C(80, 88, 4, COR.vermelho, 0) + C(120, 88, 4, COR.vermelho, 0) + P('M94 112L100 102L106 112Z', INK, 2) + L('M86 128V143M100 128V143M114 128V143', null, 4);
      case 'baby': return base + E(66, 112, 9, 6, '#ff9d9d', 0) + E(134, 112, 9, 6, '#ff9d9d', 0) + y + m;
    }
    return P('M46 80Q28 76 32 94Q36 110 50 104ZM154 80Q172 76 168 94Q164 110 150 104Z', p) + base + face2(sp) + y + (sp.b === 'bigode' ? '' : L('M98 96Q106 104 98 106', null, 4)) + m;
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
  function trolley(cls) {
    var i, s = E(260, 300, 235, 14, '#00000033', 0);
    s += L('M120 26L170 -14L220 26M150 -16H262', null, 7);
    s += P('M20 44Q30 22 70 22H430Q486 22 498 48L486 64H26Z', '#d8432f') + F('M34 46Q42 32 74 31H424Q462 32 476 42Z', '#ff7a5a');
    s += R(40, 62, 440, 196, 14, '#ffc72e') + F('M42 170H478V244Q478 256 466 256H54Q42 256 42 244Z', '#f29d1f') + L('M42 170H478', null, 5);
    for (i = 0; i < 3; i++) s += R(62 + i * 82, 82, 64, 74, 8, '#7a3b4f') + F('M' + (66 + i * 82) + ' 86h56v12h-56z', '#4d2238') + '<g transform="translate(' + (52 + i * 82) + ' 72) scale(.42)">' + '</g>';
    s += '<g transform="translate(58 90) scale(.36)">' + head(parse('s:3 h:bun/cinza e:wide m:scream')) + hairFront('bun', c('cinza')) + '</g><g transform="translate(222 90) scale(.36)">' + head(parse('s:1 h:topete/castanho e:dizzy m:tongue')) + hairFront('topete', c('castanho')) + '</g>';
    s += R(62, 186, 224, 44, 8, '#fff4d8') + T(174, 218, 30, 'SEM FREIO', '#d8432f');
    /* rosto */
    s += E(352, 116, 38, 42, '#fff') + E(438, 116, 34, 42, '#fff') + C(366, 122, 13, INK, 0) + C(450, 122, 13, INK, 0) + C(371, 117, 4, '#fff', 0) + C(455, 117, 4, '#fff', 0);
    s += L('M312 74L378 84M468 72L416 84', null, 11);
    s += P('M330 192Q400 208 476 188Q474 246 404 246Q340 246 330 192Z', '#8e2039') + P('M333 194Q400 208 474 190L472 206Q400 222 337 208Z', '#fff', 3.5) + L('M360 198V214M388 202V217M418 201V216M446 196V211', null, 3);
    s += P('M402 172Q362 146 318 178Q296 184 300 164Q306 204 350 200Q386 198 402 182Q420 198 448 194Q490 192 498 154Q496 176 476 172Q440 146 402 172Z', '#4a2a1d');
    s += C(486, 226, 17, '#fff7c2') + P('M470 256H512L502 280H478Z', '#8b8798');
    s += R(26, 252, 470, 16, 6, '#5d5872');
    [110, 200, 340, 430].forEach(function (x) { s += '<g class="roda">' + C(x, 276, 25, '#5d5872') + C(x, 276, 9, '#d6d3e2', 4) + L('M' + (x - 20) + ' 276H' + (x + 20) + 'M' + x + ' 256V296', null, 3.5) + '</g>'; });
    return wrap('-4 -24 528 340', s, cls);
  }

  /* ---------- cenário 1920x1080 ---------- */
  function rails(d) {
    return '<path d="' + d + '" stroke="#1b5f5c" stroke-width="86" transform="translate(0 9)"/><path d="' + d + '" stroke="#d9b98c" stroke-width="74"/><path d="' + d + '" stroke="#7b4a33" stroke-width="62" stroke-dasharray="17 27" stroke-linecap="butt"/>' +
      '<path d="' + d + '" stroke="' + INK + '" stroke-width="44"/><path d="' + d + '" stroke="#d9b98c" stroke-width="32"/><path d="' + d + '" stroke="#7b4a33" stroke-width="32" stroke-dasharray="17 27" stroke-linecap="butt"/>' +
      '<path d="' + d + '" stroke="#cfd3e6" stroke-width="42" stroke-dasharray="0" opacity="0"/>';
  }
  function scene(noTracks) {
    var s = '<defs><linearGradient id="ceu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff6b4a"/><stop offset="1" stop-color="#ffd15c"/></linearGradient><linearGradient id="chao" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3fb59f"/><stop offset="1" stop-color="#1f8580"/></linearGradient></defs>', i, x, h;
    s += '<rect width="1920" height="1080" fill="url(#ceu)"/><circle cx="1500" cy="170" r="120" fill="#ffe9a3"/><circle cx="1500" cy="170" r="170" fill="#ffe9a3" opacity=".25"/>';
    s += F('M120 110q20-44 70-34q30-44 84-14q56-10 62 48zM860 84q16-34 54-26q26-34 66-10q44-8 50 36z', '#fff0c9', .75);
    s += F('M0 330Q160 250 330 290Q420 120 500 118Q580 124 640 300Q800 230 960 280Q1120 190 1220 210Q1330 70 1410 210Q1600 260 1920 220V480H0Z', '#c2456b');
    s += F('M500 118Q580 124 640 300L610 312Q560 180 500 118ZM1330 128Q1390 130 1410 210L1500 246Q1420 250 1330 128Z', '#9d3363');
    s += F('M0 380Q240 300 520 350Q900 290 1200 340Q1560 280 1920 340V480H0Z', '#8c3a72');
    var cols = ['#ffc72e', '#ff8f7a', '#8fd3f4', '#fdf0d5', '#c9a7f0', '#a5e3c8'];
    for (i = 0; i < 26; i++) {
      x = i * 76 - 20; h = 44 + (i * 37 % 52); if (x > 640 && x < 1290) continue;
      s += '<rect x="' + x + '" y="' + (420 - h) + '" width="70" height="' + (h + 20) + '" fill="' + cols[i * 5 % 6] + '" stroke="' + INK + '" stroke-width="4"/><path d="M' + (x - 5) + ' ' + (421 - h) + 'l40 -24l40 24z" fill="#b8432f" stroke="' + INK + '" stroke-width="4"/><path d="M' + (x + 14) + ' ' + (438 - h) + 'h14v18h-14zM' + (x + 42) + ' ' + (438 - h) + 'h14v18h-14z" fill="#5a2a55"/>';
    }
    /* aqueduto */
    s += '<g stroke="' + INK + '" stroke-width="4">';
    s += '<rect x="640" y="286" width="660" height="150" fill="#fff6e2"/><rect x="630" y="276" width="680" height="16" fill="#fff"/>';
    for (i = 0; i < 9; i++) { x = 656 + i * 72; s += '<path d="M' + x + ' 350v-26a26 26 0 0 1 52 0v26zM' + x + ' 440v-46a26 26 0 0 1 52 0v46z" fill="#d98a8f"/>'; }
    s += '</g><rect y="425" width="1920" height="655" fill="url(#chao)"/>';
    s += F('M0 425H1920V442Q1500 462 1000 444Q500 430 0 452Z', '#74d3b0');
    for (i = 0; i < 34; i++) { x = i * 211 % 1900 + 10; h = 470 + i * 137 % 590; s += L('M' + x + ' ' + h + 'l-6 -14M' + x + ' ' + h + 'l1 -18M' + x + ' ' + h + 'l8 -13', '#146561', 4); }
    if (!noTracks) {
      s += rails('M250 742C420 742 400 578 600 578H1960') + rails('M-40 742H250C420 742 400 940 600 940H1960');
    }
    return '<svg viewBox="0 0 1920 1080" fill="none" stroke-linecap="round" stroke-linejoin="round" preserveAspectRatio="xMidYMid slice">' + s + '</svg>';
  }
  function pow() { return wrap('-110 -110 220 220', star(0, 0, 104, COR.amarelo, 11, .66) + star(0, 0, 70, '#fff', 9, .7) + T(0, 17, 48, 'POU!', COR.vermelho)); }
  function ghost() { return wrap('0 0 100 120', P('M14 108V52C14 4 86 4 86 52V108L70 94L56 108L42 94L28 108Z', '#fff') + E(38, 50, 6, 9, INK, 0) + E(62, 50, 6, 9, INK, 0) + E(50, 72, 7, 9, INK, 0)); }

  root.Arte = { person: person, icon: icon, avatar: avatar, trolley: trolley, scene: scene, pow: pow, ghost: ghost, OBJ: OBJ };
})(typeof window !== 'undefined' ? window : module.exports);

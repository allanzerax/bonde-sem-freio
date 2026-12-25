// Dados compartilhados entre TV e celular. NÃO importar three aqui.
export const GAME = 'Ladeira Abaixo';
export const MAX_PLAYERS = 8, RACERS = 8, LAPS = 3;
// stats 1..5
export const CHARS = [
  { id:'capi',    name:'Dona Capi',   desc:'Capivara zen numa banheira',          color:'#c98a4b', stats:{vel:3,ace:3,cur:3,peso:4} },
  { id:'tuca',    name:'Tuca',        desc:'Tucano afobado no caixote de feira',  color:'#ffb02e', stats:{vel:2,ace:5,cur:4,peso:1} },
  { id:'caramelo',name:'Caramelo',    desc:'Vira-lata patrimônio nacional',       color:'#e8a24a', stats:{vel:3,ace:4,cur:4,peso:2} },
  { id:'pintada', name:'Pintada',     desc:'Onça vaidosa no tronco turbinado',    color:'#ff8a1f', stats:{vel:5,ace:2,cur:2,peso:4} },
  { id:'neide',   name:'Vó Neide',    desc:'De bobes, na poltrona da sala',       color:'#d96bff', stats:{vel:4,ace:2,cur:4,peso:3} },
  { id:'ze',      name:'Zé Marmita',  desc:'Entregador, sempre atrasado',         color:'#ff3d4f', stats:{vel:4,ace:4,cur:2,peso:2} },
  { id:'juca',    name:'Jacaré Juca', desc:'De bermuda, numa caixa de isopor',    color:'#37c25b', stats:{vel:5,ace:1,cur:2,peso:5} },
  { id:'beto',    name:'Boto Beto',   desc:'Galã de chapéu branco, na canoa',     color:'#ff7fb8', stats:{vel:3,ace:3,cur:5,peso:2} },
];
export const ITEMS = {
  cafe:    { name:'Cafezinho',        desc:'Um gole de turbo' },
  termica: { name:'Garrafa Térmica',  desc:'Três goles de turbo', uses:3 },
  chinelo: { name:'Chinelo Voador',   desc:'Persegue quem está na frente' },
  coco:    { name:'Coco Rolante',     desc:'Vai reto e quica nas muretas' },
  jaca:    { name:'Jaca Mole',        desc:'Largue atrás. Alguém vai pisar' },
  guarda:  { name:'Guarda-sol',       desc:'Bloqueia uma pancada' },
  pamonha: { name:'Carro da Pamonha', desc:'Onda sonora derruba quem está perto' },
  apagao:  { name:'Apagão',           desc:'Corta a luz de todos à sua frente' },
  frevo:   { name:'Frevo',            desc:'Invencível e mais rápido' },
};
export const TRACKS = [
  { id:'orla',     name:'Ladeira da Orla',  desc:'Morro colorido, mar e calçadão',      color:'#19b5e6' },
  { id:'arraial',  name:'Arraiá do Balão',  desc:'Festa junina no pôr do sol',          color:'#ff7a2f' },
  { id:'mata',     name:'Mata Acesa',       desc:'Floresta que brilha de noite',        color:'#22d39a' },
  { id:'marginal', name:'Marginal Neon',    desc:'Chuva, viaduto e letreiro',           color:'#b14dff' },
];
export const PCOLORS = ['#ff3d4f','#2f9bff','#ffd02e','#3ddc6b','#ff7fd0','#ff8a1f','#35e0e0','#b57bff'];

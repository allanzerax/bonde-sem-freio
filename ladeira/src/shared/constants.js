// Dados compartilhados entre TV e celular. NÃO importar three aqui.
export const GAME = 'Ladeira Abaixo';
export const MAX_PLAYERS = 8, RACERS = 8, LAPS = 3;
// stats 1..5
// Elenco (retratos em public/pilotos: <id>.webp cartão, <id>-r.webp rosto)
export const CHARS = [
  { id:'turbo', name:'Turbo', desc:'O piloto destemido', color:'#e61b2b', stats:{vel:4,ace:4,cur:3,peso:2} },
  { id:'volt', name:'Volt', desc:'Ágil, ativa e sempre competitiva', color:'#ffb423', stats:{vel:3,ace:5,cur:3,peso:2} },
  { id:'bipe', name:'Bipe', desc:'Robô gentil, péssimo de freio', color:'#2985ea', stats:{vel:3,ace:3,cur:5,peso:2} },
  { id:'maximo', name:'Super Valdir', desc:'Herói de meio período', color:'#e8203c', stats:{vel:5,ace:2,cur:2,peso:4} },
  { id:'aurora', name:'Princesa Pitanga', desc:'Trocou o trono pelo volante', color:'#a144e5', stats:{vel:3,ace:4,cur:4,peso:2} },
  { id:'croc', name:'Jacaré Juca', desc:'Morde pneu e dá risada', color:'#4ec65c', stats:{vel:5,ace:1,cur:2,peso:5} },
  { id:'pipoca', name:'Coelha Pipoca', desc:'Tomou café demais', color:'#fe4da8', stats:{vel:2,ace:5,cur:5,peso:1} },
  { id:'cosmo', name:'Major Cosmo', desc:'Errou o caminho da Lua', color:'#7a57f7', stats:{vel:4,ace:2,cur:4,peso:3} },
  { id:'ugo', name:'Ugo', desc:'Monstro de abraço apertado', color:'#17c4d1', stats:{vel:4,ace:1,cur:3,peso:5} },
  { id:'girassol', name:'Sol', desc:'Sempre virada para a vitória', color:'#fd8e1f', stats:{vel:3,ace:4,cur:4,peso:2} },
  { id:'caveira', name:'Seu Caveira', desc:'Não tem mais nada a perder', color:'#9a48dc', stats:{vel:4,ace:3,cur:4,peso:1} },
  { id:'tuba', name:'Tuba', desc:'Tubarão em férias eternas', color:'#00a2e3', stats:{vel:5,ace:2,cur:2,peso:4} },
  { id:'faisca', name:'Faísca', desc:'Mecânica que resolve no grito', color:'#d62a70', stats:{vel:4,ace:4,cur:3,peso:2} },
  { id:'sucata', name:'Sucata 3000', desc:'Garantia vencida em 1998', color:'#f1aa1a', stats:{vel:4,ace:1,cur:3,peso:5} },
  { id:'vlad', name:'Conde Vlad', desc:'Só corre depois das seis', color:'#763de4', stats:{vel:4,ace:3,cur:4,peso:2} },
  { id:'zorg', name:'Zoiudo', desc:'De olho em você', color:'#08b6cb', stats:{vel:2,ace:4,cur:5,peso:2} },
  { id:'biruta', name:'Doutor Gambiarra', desc:'Funciona. Ninguém sabe como', color:'#8a44dc', stats:{vel:3,ace:5,cur:3,peso:2} },
  { id:'raposo', name:'Raposo', desc:'Conhece todos os atalhos', color:'#fd7a1a', stats:{vel:4,ace:3,cur:5,peso:1} },
  { id:'miau', name:'Miau', desc:'Ao vivo para três seguidores', color:'#fe4dc0', stats:{vel:3,ace:4,cur:5,peso:1} },
  { id:'trovao', name:'El Trovão', desc:'Campeão de queda livre', color:'#10b2be', stats:{vel:5,ace:2,cur:1,peso:5} },
];
export const EM_3D = ['turbo', 'volt']; // modelos prontos em public/modelos
export const retrato = (id, rosto) => '/ladeira/pilotos/' + id + (rosto ? '-r' : '') + '.webp';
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

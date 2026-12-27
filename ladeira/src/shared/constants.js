// Dados compartilhados entre TV e celular. NÃO importar three aqui.
export const GAME = 'Ladeira Abaixo';
export const MAX_PLAYERS = 8, RACERS = 8, LAPS = 3;
// stats 1..5
// Elenco (retratos em public/pilotos: <id>.webp cartão, <id>-r.webp rosto)
export const CHARS = [
  { id:'turbo', name:'Turbo', desc:'O piloto destemido', color:'#e61b2b', stats:{vel:4,ace:4,cur:3,peso:2} },
  { id:'volt', name:'Volt', desc:'Ágil, ativa e sempre competitiva', color:'#ffb423', stats:{vel:3,ace:5,cur:3,peso:2} },
  { id:'byte', name:'Byte', desc:'O robô curioso e improvisador', color:'#2985ea', stats:{vel:3,ace:3,cur:5,peso:2} },
  { id:'vigor', name:'Vigor', desc:'Força e determinação na pista', color:'#e8203c', stats:{vel:5,ace:2,cur:2,peso:4} },
  { id:'aurora', name:'Aurora', desc:'Classe, estratégia e liderança', color:'#a144e5', stats:{vel:3,ace:4,cur:4,peso:2} },
  { id:'crox', name:'Crox', desc:'Irreverente, forte e imprevisível', color:'#4ec65c', stats:{vel:5,ace:1,cur:2,peso:5} },
  { id:'pipo', name:'Pipo', desc:'Pequeno, rápido e cheio de energia', color:'#fe4da8', stats:{vel:2,ace:5,cur:5,peso:1} },
  { id:'orbit', name:'Orbit', desc:'Explorador direto do espaço', color:'#7a57f7', stats:{vel:4,ace:2,cur:4,peso:3} },
  { id:'blob', name:'Blob', desc:'Puro carisma e muita bagunça', color:'#17c4d1', stats:{vel:4,ace:1,cur:3,peso:5} },
  { id:'solei', name:'Solei', desc:'A energia do verão nas pistas', color:'#fd8e1f', stats:{vel:3,ace:4,cur:4,peso:2} },
  { id:'calavo', name:'Calavo', desc:'Estilo, ritmo e manobras arriscadas', color:'#9a48dc', stats:{vel:4,ace:3,cur:4,peso:1} },
  { id:'bruzz', name:'Bruzz', desc:'O rei das ondas', color:'#00a2e3', stats:{vel:5,ace:2,cur:2,peso:4} },
  { id:'nix', name:'Nix', desc:'Gênio da engenharia e da velocidade', color:'#d62a70', stats:{vel:4,ace:4,cur:3,peso:2} },
  { id:'gear', name:'Gear', desc:'Robusto, confiável e potente', color:'#f1aa1a', stats:{vel:4,ace:1,cur:3,peso:5} },
  { id:'drako', name:'Drako', desc:'Elegante, frio e calculista', color:'#763de4', stats:{vel:4,ace:3,cur:4,peso:2} },
  { id:'zee', name:'Zee', desc:'De outro mundo, pronto para correr', color:'#08b6cb', stats:{vel:2,ace:4,cur:5,peso:2} },
  { id:'doc', name:'Doc', desc:'Louco por experimentos e potência', color:'#8a44dc', stats:{vel:3,ace:5,cur:3,peso:2} },
  { id:'rust', name:'Rust', desc:'Esperto, mestre das ultrapassagens', color:'#fd7a1a', stats:{vel:4,ace:3,cur:5,peso:1} },
  { id:'mia', name:'Mia', desc:'Criativa, carismática e muito rápida', color:'#fe4dc0', stats:{vel:3,ace:4,cur:5,peso:1} },
  { id:'bravo', name:'Bravo', desc:'Força, alegria e espírito de campeão', color:'#10b2be', stats:{vel:5,ace:2,cur:1,peso:5} },
];
export const EM_3D = CHARS.map(c => c.id); // modelos prontos em public/modelos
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

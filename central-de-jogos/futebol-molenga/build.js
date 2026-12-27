// Gera futebol-molenga/dist. Reaproveita do kart (../ladeira-abaixo) a sala, a ligação e os bonecos, sem alterar nenhum arquivo dele.
process.chdir(__dirname);
const path=require('path'),fs=require('fs'),K=path.join(__dirname,'../ladeira-abaixo'),es=require(K+'/node_modules/esbuild');
const troca={
  'src/server/index.js':s=>{const n=s.replace("BASE = '/ladeira'","BASE = '/futebol'").replace('MAX_PLAYERS = 8','MAX_PLAYERS = 10').replace('A sala já tem 8 pessoas','A sala já tem 10 pessoas');if(!/MAX_PLAYERS = 10/.test(n)||!/10 pessoas/.test(n))throw new Error('o limite de pessoas do kart mudou de lugar');return n},
  'src/tv/net.js':s=>s.replace("'/ladeira/ws'","'/futebol/ws'").replace(/'la_(code|secret)'/g,"'fu_$1'"),
  'src/phone/link.js':s=>s.replace("'/ladeira/ws'","'/futebol/ws'"),
  'src/tv/hd.js':s=>s+'\nexport { M as MODELOS, material, vazio, Mola };\n',
};
const doKart={name:'kart',setup(b){b.onLoad({filter:/ladeira-abaixo\/src\/.*\.js$/},a=>{const r=path.relative(K,a.path).replace(/\\/g,'/');if(!troca[r])return;const s=fs.readFileSync(a.path,'utf8'),n=troca[r](s);if(n===s)throw new Error('o arquivo do kart mudou: '+r);return{contents:n,loader:'js'}})}};
const web={bundle:true,minify:true,target:['es2018','chrome72','safari13'],supported:{destructuring:true},format:'iife',logLevel:'warning',nodePaths:[K+'/node_modules'],plugins:[doKart]};
fs.mkdirSync('dist',{recursive:true});
Promise.all([es.build({...web,entryPoints:['src/tela.js'],outfile:'dist/tela.js'}),es.build({...web,entryPoints:['src/celular.js'],outfile:'dist/celular.js'}),
  es.build({bundle:true,platform:'node',target:'node16',entryPoints:[K+'/src/server/index.js'],outfile:'dist/server.js',logLevel:'warning',external:['bufferutil','utf-8-validate'],plugins:[doKart]})
]).then(()=>console.log('build ok')).catch(e=>{console.error(e.message);process.exit(1)});

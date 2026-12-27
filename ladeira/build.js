// Gera dist/: tv.js, celular.js, server.js (tudo embutido; quem joga não precisa de npm install)
const es=require('esbuild'),fs=require('fs');
const web={bundle:true,minify:true,target:['es2018','chrome72','safari13'],supported:{destructuring:true},format:'iife',logLevel:'warning'};
fs.mkdirSync('dist',{recursive:true});
// Enquanto o visual novo está em teste (/ladeira/teste), dist/tv.js fica congelado na versão publicada.
const jobs=[];
if(fs.existsSync('src/tv/main.js'))jobs.push(es.build({...web,entryPoints:['src/tv/main.js'],outfile:'dist/tv-novo.js'}));
if(fs.existsSync('src/phone/main.js'))jobs.push(es.build({...web,entryPoints:['src/phone/main.js'],outfile:'dist/celular.js'}));
if(fs.existsSync('src/server/index.js'))jobs.push(es.build({bundle:true,platform:'node',target:'node16',entryPoints:['src/server/index.js'],outfile:'dist/server.js',logLevel:'warning',external:['bufferutil','utf-8-validate']}));
Promise.all(jobs).then(()=>console.log('build ok')).catch(()=>process.exit(1));

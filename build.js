const fs=require('fs'),path=require('path');
const read=n=>fs.readFileSync(path.join(__dirname,n),'utf8');
const asset=n=>fs.readFileSync(path.join(__dirname,'assets',n)).toString('base64');
fs.writeFileSync(path.join(__dirname,'audio-assets.js'),'const REACTION_ASSETS='+JSON.stringify({ahhh:asset('ahhh.mp3'),laugh:asset('laugh.ogg')})+';');
let html=read('index.html');
for(let n of ['style.css','polish.css'])html=html.replace('<link rel="stylesheet" href="'+n+'">','<style>'+read(n)+'</style>');
for(let n of ['data.js','art.js','audio-assets.js','reactions.js','game.js'])html=html.replace('<script src="'+n+'"></script>','<script>'+read(n)+'</script>');
fs.writeFileSync(path.join(__dirname,'standalone.html'),html);
if(process.argv.includes('--test')){
 let test=html.replace('</body>','<script>'+read('browser-test.js')+'</script></body>');
 fs.writeFileSync(path.join(__dirname,'../../work/expanded-browser-test.html'),test);
}

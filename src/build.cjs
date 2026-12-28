const fs=require('fs');
const read=n=>fs.readFileSync(n,'utf8').replace(/^\uFEFF/,''),pic=n=>'data:image/png;base64,'+fs.readFileSync(n+'.png').toString('base64');
const pictures=Array.from({length:16},(_,i)=>{let n='thumbs/land'+i+'.jpg';return fs.existsSync(n)?'data:image/jpeg;base64,'+fs.readFileSync(n).toString('base64'):''});
const soundFX=['boots','tide','rain','hearth'].map(n=>JSON.stringify(fs.readFileSync(n+'.mp3').toString('base64'))).join(',');
const source=['days','world','places','details','road','sound','moments','traveler','secrets','cinema','motion','game','otaru','kitchen','neighbors','wander','bay','seasons','playtime','passport','higashi','miyako','kyoLife','scope','port','hills','trail','games','craft','inaho','motionCity','life','workshop','cape','novel','puzzles','kyosato','hatsuharu','lastletter','listen','vault','portraits','scenic','seasonal','scopes','music','surfaces','outdoors','storefront','wardrobe','belongings','hearing','bodySense','pauseHere','controls'].map(n=>read(n+'.js')).join('\n').replace('/*ATMOS*/',()=>soundFX).replace('/*WINDOWS*/',()=>JSON.stringify(pictures).slice(1,-1)).replace('/*ROOMSCORE*/',()=>['winter','spring'].map(n=>JSON.stringify(fs.readFileSync(n+'.mp3').toString('base64'))).join(','));
fs.mkdirSync('../outputs',{recursive:true});
const dest='../outputs/雪渡-小樽漫游.html';
const result=read('index.html').replace('/*STYLE*/',()=>(read('style.css')+read('more.css')+read('snow.css')).replace('/*ART*/',()=>pic('art'))).replace('/*LIB*/',()=>'/*\n'+read('three.license')+'\n*/\n'+read('three.min.js')).replace('/*IMAGES*/',()=>JSON.stringify([0,1,2,3].map(i=>pic('pic'+i)))).replace('/*CODE*/',()=>source);
fs.writeFileSync(dest,result); console.log(result.length);

// Render a private, silent canvas by calling the game engine directly.
// No browser input APIs, desktop events, system pointer lock, or profile reuse.
const {chromium}=require("playwright"),fs=require("node:fs"),path=require("node:path"),{pathToFileURL}=require("node:url");
const views=[
 [1,2,[-138.2,84.65,1.01,.126,1,1,59],[-150.3,84.81,1.617,-.145,2,1,58],[.1,51,.932,.084,3,1,59],[1,4,-1.17,.187,1,0,63],[.51,11,-1.07,.168,2,1,64],7,4,6,0,[-.945,2.53,-.833,-.097,3,1,57],[-1.836,13.314,-1.002,.036,2,1,61],[-.168,61.342,1.195,-.079,3,1,55]],
 [2,[-15.65,54.47,-.338,.07,0,0,61],[-14.5,78.4,-2.729,.064,2,1,58],[9.35,47.4,-.207,.11,0,0,62],[7.57,-3.04,.027,.11,0,0,62],[7.63,6.51,-.303,.1,2,1,60],0,3,4,7,5,[7.449,5.703,-1.036,-.219,0,0,57],[8.293,12.691,.797,.154,0,1,53],[9.21,55.19,.084,.101,2,1,61]]
];
async function quiet(width,old,fn){
 const b=await chromium.launch({channel:"chrome",headless:true,args:["--mute-audio","--disable-features=PointerLockOptions,CalculateNativeWinOcclusion","--no-first-run","--disable-background-networking"]});
 try{
 const p=await b.newPage({viewport:{width,height:Math.round(width*9/16)},offline:true});
 let errors=[];
 p.on('pageerror',e=>{errors.push(e.message);console.error(e.stack)});
 p.on('console',m=>{if(m.type()==='error'){errors.push(m.text());console.error(m.text())}});
 await p.addInitScript(()=>{
   Object.defineProperty(Element.prototype,'requestPointerLock',{value(){throw Error('Unexpected pointer request in offline render')}});
   Object.defineProperty(Document.prototype,'exitPointerLock',{value(){}});
   window.requestAnimationFrame=()=>0;
   Object.defineProperty(window,'AudioContext',{value:undefined,configurable:true});
 });
 await p.goto(pathToFileURL(path.resolve(old?(fs.existsSync("before.html")?"before.html":"../升级前备份/雪渡-小樽漫游.html"):"../outputs/雪渡-小樽漫游.html")).href);
 await p.evaluate(async()=>{if(typeof surveyReady!=='undefined'&&!await surveyReady)throw Error('offline materials');busy=true;clock=0;playing=true;initialMusic=false;enabled=false;init3D()});
 await fn(p);if(errors.length)throw Error(errors.join(';'));
 }finally{await b.close()}
}
module.exports={quiet,views};
if(require.main===module){
let [tag='test',width='960',cities='01',sel='all']=process.argv.slice(2);
quiet(+width,tag==='old',async p=>{
for(let c of cities){
 let report=await p.evaluate(({c,L,sel,tag})=>{
  if(town)leaveTown();let begin=performance.now();
  opt.low=tag==='low';size3D();if(c)launchKyoto(false);else launchTown(false);
  let load=performance.now()-begin,photos=[],m=0,d=0,orig=renderer.render;
  renderer.render=function(...args){orig.apply(renderer,args);m+=renderer.info.render.triangles;d+=renderer.info.render.calls};
  const shoot=(a,i)=>{
   if(sel!=='all'&&!sel.split(',').includes(String(i)))return;
   if(typeof a==='number')applyWindow(a);else applyWindow(null,['','',...a]);
   town.self.manual=true;town.self.parasol=false;townFrame(.047);townFrame(.047);
   photos.push([i,world.toDataURL('image/jpeg',.96).split(',')[1]])
  };
  L.forEach(shoot);
  for(let i of [0,1,2,4,74,75,3,78,77,79]){
   let obj=town.actors.find(o=>o.id===i);if(!obj)continue;
   let {x,z}=obj.root.position,q=-obj.root.rotation.y,h=i===1?.868:i===2?2.39:1.21;
   let theta=q+(i%2?.24:-.48);shoot([x+sin(theta)*h,-z+cos(theta)*h,theta+PI,h>1.92?-.245:-.129,c?0:2,0,i===1?42:52],i+21)
  }
  renderer.render=orig;return {photos,stats:[round(load),round(m/photos.length*.5),round(d/photos.length*.5),town.actors.length,town.blocks.length,renderer.info.memory]}
 },{c:+c,L:views[+c],sel,tag});
 console.log(c,report.stats);
 report.photos.forEach(([i,a])=>fs.writeFileSync(tag+c+'_'+i+'.jpg',Buffer.from(a,'base64')));
}
})}

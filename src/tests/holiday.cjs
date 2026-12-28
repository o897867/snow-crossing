const {setup}=require('./play.cjs'),assert=require('node:assert/strict'),path=require('path'),{pathToFileURL}=require('url');
(async()=>{let {page:p,browser:b}=await setup({width:1296,height:750}),err=[];p.on('pageerror',e=>err.push(e.message));p.setDefaultTimeout(15500);
try{
if(process.argv[2])await p.goto(pathToFileURL(path.resolve(process.argv[2])).href);
let shot=async n=>{await p.waitForTimeout(511);await p.screenshot({path:n+'.jpg',quality:90})},key=k=>p.keyboard.press(k),locked=async()=>p.waitForFunction(()=>!busy&&playing&&!modal&&document.pointerLockElement===world);
await p.waitForTimeout(920);await shot('newtitle');await p.click('#start');await locked();await shot('leaving');await key('u');await shot('clean');await key('u');
await key('y');await p.getByText(/冬子 · 迟到/).click();await p.locator('#answers button').first().click();await locked();await shot('towinter');await key('m');await shot('largemap');await key('m');await locked();await key('z');await shot('listennew');await key('z');await locked();
for(let c=0;c<2;c++){
 if(c){await p.evaluate(()=>cover());await p.click('#kyoto');await locked()}
 let result=await p.evaluate(c=>{
  let r=voyage(),t=town;let bad=[];
  r.track[c]=-1;
  for(let i=c*5;i<c*5+5;i++){
   let [x,z,n,X,Z]=acoustics[i],end=walkingRoute(x,z).at(-1);
   if(hypot(x-end[0],z-end[1])>2.2)bad.push(n);
   tapeMenu();$$('#answers button')[i%5].click();Object.assign(player,{x:end[0],z:end[1],yaw:atan2(X-x,Z-z),pitch:0});
   townFrame(.02);for(let j=0;j<25;j++)hearField(.089);
   if(!r.tape.includes(i))throw Error('recorder '+i)
  }
  return [bad,r.tape]
 },c);console.log(result);assert(!result[0].length)
}
let result=await p.evaluate(()=>{
 let bad=[],s=town.f.sato;
 for(let [i,[x,z]] of stoneSeals.entries()){
  let pt=walkingRoute(x,z).at(-1);if(hypot(x-pt[0],z-pt[1])>2.4)bad.push(i);findFox(i)
 }
 let pt=walkingRoute(-21.4,237.42).at(-1);if(hypot(pt[0]+21.4,pt[1]-237.42)>1)bad.push('inside');
 return [s.fox.length,bad]
});assert.deepEqual(result,[6,[]]);console.log('Foxes and restaurant entrance',result);
await p.evaluate(()=>{closeModal();Object.assign(player,{x:-21.36,z:237.42,yaw:1.566,pitch:.02});town.frame=0;town.vx=town.vz=0;townFrame(.011)});
await shot('teahouse');await key('e');await p.waitForFunction(()=>modal==='townPage');await shot('teaMenu');
console.log('menu',await p.locator('#townPage h2').innerText());
await p.getByText('茶铺值班',{exact:true}).click();await shot('teaGame');for(let n of [1,1,3,1,2,3,1,1,2,2,3,1])await key(''+n);
assert(await p.evaluate(()=>town.f.sato.tea===1&&town.f.sato.teaTotal===870));
await key('Escape');await locked();await key('k');await shot('kydays');await key('k');await locked();
await p.evaluate(()=>{player.x=22;player.z=176;player.yaw=0;player.pitch=.105;townFrame(.012)});await shot('toriinew');
await p.reload();await p.waitForTimeout(840);await p.click('#kyoto');await locked();assert(await p.evaluate(()=>voyage().tape.length===10&&town.f.sato.tea===1&&town.f.sato.fox.length===6));
console.log('Kitchen, albums and lock',err);assert(!err.length);
}finally{await b.close()}})()

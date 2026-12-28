const {setup}=require('./play.cjs'),assert=require('node:assert/strict');
(async()=>{let {page:p,browser:b}=await setup({width:1090,height:636});let errs=[];p.on('pageerror',e=>errs.push(e.message));p.setDefaultTimeout(17500);
try{
await p.click('#start');await p.waitForFunction(()=>!busy&&town?.citizens&&playing);
for(let c=0;c<2;c++){
if(c){if(!await p.evaluate(()=>typeof springs==='object'))break;
 await p.evaluate(()=>{journeyDesk();$('#answers button').click();if(town.page==='railview')$('#answers button').click()});await p.waitForFunction(()=>!busy&&town?.kyo)}
await p.keyboard.press('y');await p.waitForTimeout(450);await p.screenshot({path:'book'+c+'.jpg'});await p.keyboard.press('y');
let coords=await p.evaluate(()=>{
 createGrid();let bad=[],d=0,prev=[player.x,player.z],start=3*cityId(),g=voyage();
 for(let i=start;i<start+3;i++)for(let j=0;j<volumes()[i].scenes.length;j++)for(let k=0;k<2;k++){
  g.fork[i]=k;let {loc:[x,z,n]}=clueAt(i,j),r=walkingRoute(x,z,{x:prev[0],z:prev[1]}),end=r.at(-1);
  if(hypot(x-end[0],z-end[1])>.91)bad.push([n,end]);
  if(!k)for(let p of r){d+=hypot(p[0]-prev[0],p[1]-prev[1]);prev=p}
 }
 for(let [x,z,n] of mapGroups().at(-1).concat([extraClue(10).loc])){let end=walkingRoute(x,z).at(-1);if(hypot(x-end[0],z-end[1])>1.25)bad.push([n,end])}
 return {bad,d,area:town.net.count*.16}
});console.log(JSON.stringify(coords));
for(let k=0;k<2;k++){
 let result=await p.evaluate(k=>{
 const g=voyage(),c=cityId(),t=town;
 if(!c){life().orders=1;life().tickets=1;journal().song=[0,1,3,4,2]}else{journal().dye=[1,0,1];town.f.sato.tea=1;town.f.sato.stamp=1;journal().solved=[0,1,2]}
 let solved=0;
 function button(i=0){let b=$$('#answers button')[i];if(!b)throw Error('button '+i+' '+$('#townPage').innerText);b.click()}
 function puzzle(test){
  if(test?.[0]==='文')for(let s of test.slice(1).split('|')){let b=$$('#answers button').find(b=>b.querySelector('span').innerText===s);if(!b)throw Error('bad '+s);b.click()}
  else if(test?.[0]==='调')for(let i=0;i<2;i++){let u=$('#adjust');u.value=parseInt($('#needleTrack').style.getPropertyValue('--goal'));u.oninput({target:u});button(4)}
  else if(test?.[0]==='拍'){for(let i of test.slice(1))button(+i-1)}
  else if(test?.[0]==='选')button(k);
  else if(Array.isArray(test)){button();let [x,y,z]=test;player.yaw=atan2(x-player.x,z-player.z);player.pitch=atan2(y-camera.position.y,hypot(x-player.x,z-player.z));townFrame(0);if(!t.shot?.ready)throw Error('photo fail '+JSON.stringify(test));interact()}
  else button()
 }
 function land(a){
  let [x,z]=a.loc,r=walkingRoute(x,z).at(-1);Object.assign(player,{x:r[0],z:r[1],pitch:0,yaw:0});t.vx=t.vz=0;if(t.kyo)t.feet=kHeight(player.x,player.z);
  townFrame(.001);if(t.target!==t.storySpot&&a.i<20)throw Error('bad target '+[a.title,t.target?.name,r,x,z]);
  if(a.i<20)interact();else openScene()
 }
 for(let i=c*3;i<c*3+3;i++){
  g.step[i]=0;g.fork[i]=-1;
  for(let j=0;j<volumes()[i].scenes.length;j++){
   goScene(i);let a=chapterNow();land(a);puzzle(a.test);if(g.step[i]!==j+1)throw Error(a.title+' '+$('#townPage').innerText);solved++;
  }
 }
 for(let j=0;j<3&&!k;j++){encounterMenu();button(j);let a=chapterNow();land(a);puzzle(a.test);if(!g.encounters.includes(c*3+j))throw Error('detour')}
 closingPage();button();land(chapterNow());button(k);return [solved,g.sunset,g.fork,g.encounters,Object.keys(g.photos)]
 },k);console.log(result)
}
await p.waitForTimeout(1200);await p.screenshot({path:'last'+c+'.jpg'});
}
await p.evaluate(()=>journeyDesk());await p.waitForTimeout(421);await p.screenshot({path:'ticket.jpg'});
await p.getByText('拆开写给自己的信').click();await p.getByText('带着花香的行李',{exact:true}).click();
await p.waitForTimeout(802);await p.screenshot({path:'finale.jpg'});
let f=p.waitForEvent('download');await p.getByText('导出纪念照',{exact:true}).click();let img=await f;await img.saveAs('finalAlbum.jpg');
await p.getByText('继续自由漫游',{exact:true}).click();
await p.evaluate(()=>journeyDesk());await p.getByText('坐车去小樽',{exact:true}).click();await p.waitForTimeout(1320);await p.screenshot({path:'train.jpg'});await p.keyboard.press('e');
await p.waitForFunction(()=>!busy&&!town.kyo&&!!town.citizens);
assert(await p.evaluate(()=>voyage().final===1&&!!save.kyoto.pose&&voyage().sunset.every(i=>i>=0)));
await p.evaluate(()=>{cover();options()});
let exp=p.waitForEvent('download');await p.click('#exportTrip');await (await exp).saveAs('backup.json');
await p.evaluate(()=>{save.voyage.final=-1;persist()});
await p.setInputFiles('#tripFile','backup.json');await p.waitForTimeout(460);
console.log('vault',await p.locator('#backupMessage').innerText());
await p.click('#loadConfirm',{timeout:2300});await p.waitForFunction(()=>typeof save!=='undefined'&&save.voyage?.final===1);
await p.click('#kyoto');await p.waitForFunction(()=>!busy&&town?.kyo&&!!town.log);
assert(await p.evaluate(()=>voyage().step.join(',')==='11,11,11,11,11,11'&&Object.keys(voyage().photos).length===9&&voyage().final===1));
console.log('Letter, album, free roam, transfer and backup restore OK')

console.log('errors',errs);assert.equal(errs.length,0)
}finally{await b.close()}})()

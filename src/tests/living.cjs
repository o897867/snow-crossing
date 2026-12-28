const {setup}=require('./play.cjs'),assert=require('node:assert/strict');
(async()=>{let {page:p,browser:b}=await setup({width:1120,height:622});let errs=[];p.on('pageerror',e=>errs.push(e.message));p.setDefaultTimeout(10000);
try{
await p.click('#start');await p.waitForFunction(()=>!busy&&town?.citizens&&playing);
const snap=async n=>{await p.waitForTimeout(475);await p.screenshot({path:n+'.jpg'})},key=k=>p.keyboard.press(k);
let data=await p.evaluate(()=>{
 let t=town,points=westSites.concat(residents.flatMap(a=>a[5])),bad=[];
 for(let [x,z,n] of points){let r=walkingRoute(x,z).at(-1);if(hypot(x-r[0],z-r[1])>.7)bad.push([n,x,z,r])}
 return [bad,t.citizens.map(a=>[a.name,a.x,a.z])]
});console.log(JSON.stringify(data));
await key('k');await snap('life');await key('k');
for(let i=0;i<5;i++){
 let step=await p.evaluate(i=>{town.f.sky=i;town.warp++;townFrame(.04);let a=town.citizens[0];return [a.x,a.z]},i);console.log(i,step)
}
await p.evaluate(()=>{neighborMenu(0);life().stock[0]=1;neighborMenu(0)});
await p.getByText('送一份甜虾',{exact:false}).click();assert(await p.evaluate(()=>life().gifted[0]&&life().bonds[0]===2));await key('Escape');
await p.evaluate(()=>railWork());await snap('tickets');
for(let i=0;i<10;i++){
 let ok=await p.evaluate(()=>$('.paperTicket b').textContent.includes($('.railSign').textContent.trim().split('　').pop().split(' ')[0])&&$('.paperTicket').textContent.includes('第 '+life().day+' 天'));
 await key(ok?'1':'2')
}
assert(await p.evaluate(()=>life().tickets===1));await key('Escape');
await p.evaluate(()=>cookMenu(true));await key('1');
for(let i=0;i<3;i++){
 let list=await p.evaluate(()=>recipes.find(a=>a[0]===$('#townPage h2').textContent)[1]);for(let index of list)await key(String(index+1));
 await p.waitForFunction(()=>{let n=$('.stove b'),t=$('.stove i');if(!n||!t)return false;let x=parseFloat(n.style.left)-parseFloat(t.style.left);if(x>2&&x<parseFloat(t.style.width)-2){$('#answers button').click();return true}return false});
}
assert(await p.evaluate(()=>life().orders===1&&life().wages>=400));await key('Escape');
await p.evaluate(()=>{player.x=-14.4;player.z=-15.55;townFrame(.02);roomDesk()});await key('1');await key('1');await key('Escape');assert(await p.evaluate(()=>life().lease===3&&life().decor[0]));
for(let kind of ['bus','rope']){await p.evaluate(kind=>{startRide(kind,0,1,0);town.ride.age=7;townFrame(.02)},kind);await snap(kind);await key('q');assert(await p.evaluate(()=>town.ride===null));console.log(kind,await p.evaluate(()=>[player.x,player.z]))}
await p.evaluate(()=>{newMorning();checkpoint()});await p.reload();await p.click('#start');await p.waitForFunction(()=>!busy&&playing);
assert(await p.evaluate(()=>life().lease===2&&life().day===2&&life().tickets===1&&life().orders===1&&life().bonds[0]===2));assert.deepEqual(errs,[]);console.log('living OK')
}finally{await b.close()}})()


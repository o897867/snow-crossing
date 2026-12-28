const {setup}=require('./play.cjs'),assert=require('node:assert/strict');
(async()=>{
const {browser:b,page:p}=await setup({width:1260,height:744}),errors=[];p.on('pageerror',e=>errors.push(e.message));
try{
const wait=t=>p.waitForTimeout(t),key=async k=>{await p.keyboard.press(k);await wait(108)},ss=async(n,t=460)=>{await wait(t);await p.screenshot({path:n+'.png'})},test=async fn=>assert(await p.evaluate(fn),String(fn)),
pose=async(x,z,yaw,pitch=0)=>{await p.evaluate(a=>{town.vx=town.vz=0;[player.x,player.z,player.yaw,player.pitch]=a;townFrame(0)},[x,z,yaw,pitch]);await wait(143);console.log('looking at',await p.evaluate(()=>town.target?.name))},
hits=async n=>{for(let i=0;i<n;i++){await p.waitForFunction(()=>town.event&&town.event.age>.3&&!(town.event.blocked>elapsed)&&Math.abs(town.event.needle-town.event.center)<town.event.half*.57);await key('e')}};
await p.evaluate(()=>{save.harbor={coins:15121,items:['music'],quest:3,pose:{x:1,z:-1.82,yaw:0,pitch:0}};persist()});
await p.reload();await p.click('#start');await p.waitForFunction(()=>playing&&!busy);await test(()=>document.pointerLockElement===world&&town.f.sky===3&&save.harbor.coins===15121&&save.harbor.quest===3);
console.log('migrated');
await pose(-9.19,-9.77,Math.PI,-.3);await ss('bathtest');await key('e');await ss('spa');await test(()=>!!town.seat);await key('e');
await pose(-10.39,-15.67,-1.571,0);await p.keyboard.down('w');await p.waitForFunction(()=>town.room===6&&town.target?.name.includes('茶席'));await p.keyboard.up('w');await ss('innfinal');
await key('e');await key('1');await test(()=>town.food&&town.seat);await wait(3500);await key('w');
await pose(-5,-29.2,Math.PI,-.27);await key('e');await key('1');await p.waitForFunction(()=>town.event?.stage==='bite',{},{timeout:7800});await key('e');await hits(2);await test(()=>!town.event&&town.f.stock===1);console.log('fish');
await pose(16.6,-20.66,1.569);await key('e');await key('1');await test(()=>town.food&&town.f.stock===0&&town.f.flags.includes('自己的晚餐'));await ss('fishEat',980);await wait(2530);
await pose(-6.3,14.4,-Math.PI/2,0);await key('e');await key('4');await key('2');await hits(3);await test(()=>town.f.lantern===1&&!town.event);await pose(-6.3,34,-Math.PI/2,0);await key('e');await key('4');for(let k of '13231')await key(k);await test(()=>town.f.flags.includes('星钟乐师'));console.log('glass & music');
await pose(-10,-20.64,Math.PI,0);await key('e');await key('1');await ss('fire',4400);
for(let i=0;i<4;i++){
 await p.evaluate(i=>{let [n,x,y,z,u,v]=scenesToKeep[i];Object.assign(player,{x:u,z:v,yaw:atan2(x-u,z-v),pitch:atan2(y-1.61,hypot(z-v,x-u))});townFrame(0)},i);await wait(200);await key('p')
}
console.log('photos',await p.evaluate(()=>Object.keys(town.f.photos)));await key('j');await key('2');await ss('albumtest');await key('Escape');
await pose(-3,-25.87,1.73);await key('e');await key('1');await test(()=>town.event?.kind==='ride');await ss('sail',1100);
await p.evaluate(()=>{town.event.age=35.82});await wait(466);await test(()=>!town.event&&town.f.flags.includes('灯塔夜航'));await test(()=>Object.keys(town.f.photos).length===4);
await p.reload();await p.click('#start');await p.waitForFunction(()=>playing&&!busy);await test(()=>town.f.lantern===1&&town.f.fishCount===1&&town.f.flags.includes('灯塔夜航')&&Object.keys(town.f.photos).length===4);
console.log('ok',errors);
}catch(e){console.log(e);console.log(await p.evaluate(()=>[player,town?.target?.name,town?.event,modal,document.querySelector('#townPage').innerText]));process.exitCode=1}finally{await b.close()}})()

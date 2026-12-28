const {setup}=require('./play.cjs'),assert=require('node:assert/strict');
(async()=>{let {browser:b,page:p}=await setup({width:1110,height:668});p.setDefaultTimeout(8000);
let fails=[];p.on('pageerror',e=>fails.push(e.message));
const wait=t=>p.waitForTimeout(t),go=async(x,z,yaw,pitch=0)=>{
await p.evaluate(a=>{town.vx=town.vz=0;[player.x,player.z,player.yaw,player.pitch]=a;townFrame(0)},[x,z,yaw,pitch]);await wait(90)},
key=async k=>{await p.keyboard.press(k);await wait(70)},lock=async()=>p.waitForFunction(()=>document.pointerLockElement===world),
click=async()=>{await p.mouse.down();await p.mouse.up();await wait(150)},label=async()=>p.evaluate(()=>town.target?.name),
menu=async()=>p.waitForFunction(()=>modal==='townPage'),pick=async k=>{await menu();await key(String(k))},
check=async t=>{if(!await p.evaluate(t))throw Error('failed '+String(t))},
ss=async n=>{await wait(440);await p.screenshot({path:n+'.png'})};
try{
await p.click('#start');await p.waitForFunction(()=>playing&&!busy);await lock();
let stats=await p.evaluate(async()=>{
 let dif=[],t=performance.now();for(let j=0;j<65;j++){await new Promise(requestAnimationFrame);let now=performance.now();dif.push(now-t);t=now}
 let len=0,tot=0;scene.traverse(o=>{if(o.geometry){len++;tot+=o.geometry.attributes.position.count/3}});
 return [1000*65/dif.reduce((a,b)=>a+b,0),len,tot,town.blocks.length,renderer.info.memory]
});console.log('stats',stats);
let [x,z]=await p.evaluate(()=>[town.walkers[0].x,town.walkers[0].z]);await go(x,z-1.89,0);console.log('target',await label());await click();await menu();await ss('chat');
await p.click('#answers button:first-child');await lock();await check(()=>save.harbor.quest===1);console.log('got task');
for(let i of [0,1,2,3,4,5]){
 let [x,z,s]=await p.evaluate(i=>[shops[i].x,shops[i].z,shops[i].s],i);
 await go(x+s*1.5,z,-s*Math.PI/2);await p.keyboard.down('w');await p.waitForFunction(i=>town.room===i&&town.target?.room===i,i);await p.keyboard.up('w');await wait(200);console.log('entered',i,await label());
 await key('e');await pick(1);if(i===3){
 await pick(1);await lock();await check(()=>save.harbor.quest===2);console.log('got letter');await key('e');await pick(1);await pick(1);await pick(2)
 }else await pick(1);
 await lock();if([0,2,4,5].includes(i)){await check(()=>!!town.food);await p.evaluate(()=>{town.food.start=elapsed-3.4;townFrame(0)})}
 await p.keyboard.down('s');await p.waitForFunction(()=>town.room===-1);await p.keyboard.up('s');console.log('walked out',i)
}
await go(-1.5,39.97,0);console.log(await label());await key('e');await pick(1);await lock();await check(()=>save.harbor.quest===3);console.log('posted');
await go(-1.52,.18,0,-.53);console.log(await label());await click();await pick(2);await lock();await p.keyboard.down('d');await wait(674);await p.keyboard.up('d');await check(()=>town.follow&&town.cat.x>-1.56);
await go(-15,30.56,0,-.23);console.log(await label());await key('e');await pick(1);await lock();await go(-5.87,7.2,0,-.35);console.log(await label());await key('e');await wait(580);await ss('sit');await check(()=>!!town.seat);await key('w');await check(()=>!town.seat);
await key('i');await ss('bagtest');await key('Escape');await wait(360);await lock();
let h=await p.evaluate(()=>{checkpoint();return save.harbor});console.log(h);await p.reload();await p.click('#start');await p.waitForFunction(()=>playing&&!busy);await lock();await check(()=>save.harbor.seen.length===6&&town.room===0&&save.harbor.quest===3&&save.harbor.items.length===2&&save.harbor.dishes.length===4);
await key('l');await wait(210);await check(()=>manualCursor&&!document.pointerLockElement&&!modal);await p.mouse.move(510,369);await p.mouse.down();let before=await p.evaluate(()=>[player.yaw,player.pitch]);await p.mouse.move(607,328,{steps:5});await p.mouse.up();let after=await p.evaluate(()=>[player.yaw,player.pitch]);assert.deepEqual(after,before);await key('l');await lock();
console.log('ok',fails);
}catch(e){console.error(e);console.log(await p.evaluate(()=>[player,modal,town?.target?.name,document.querySelector('#townPage').innerText,document.pointerLockElement?.id]));process.exitCode=1}
finally{await b.close()}
})()

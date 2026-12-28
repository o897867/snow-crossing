const {setup}=require('./play.cjs'),assert=require('node:assert/strict');
(async()=>{let {page:p,browser:b}=await setup({width:966,height:582});let errs=[];p.on('pageerror',e=>errs.push(e.message));p.setDefaultTimeout(11500);
try{
let locked=()=>p.waitForFunction(()=>document.pointerLockElement===world&&!lockBlocked&&!modal&&!busy&&playing);
await p.click('#start');await locked();
await p.mouse.move(487,304);let a=await p.evaluate(()=>[player.yaw,player.pitch]);await p.mouse.move(621,263,{steps:5});let z=await p.evaluate(()=>[player.yaw,player.pitch]);assert(z[0]>a[0]&&z[1]>a[1]);
for(let i=0;i<5;i++){await p.mouse.move(1250+i*1220,-210,{steps:2});await locked()}
for(let k of ['m','y','k','z']){await p.keyboard.press(k);await p.waitForFunction(()=>!!modal&&!document.pointerLockElement);await p.keyboard.press('Escape');await locked()}
for(let pass=0;pass<2;pass++){await p.keyboard.press('l');await p.waitForFunction(()=>!document.pointerLockElement&&manualCursor);await p.keyboard.press('l');await locked();
await p.evaluate(()=>document.exitPointerLock());await p.waitForFunction(()=>modal==='options');await p.click('#goBack');await locked();}
await p.keyboard.press('m');await p.waitForFunction(()=>modal==='townPage'&&!document.pointerLockElement);
await p.evaluate(()=>world.requestPointerLock=()=>Promise.reject(new Error('embedded deny')));await p.keyboard.press('m');await p.waitForSelector('#mouseGate:not([hidden])');
assert(await p.evaluate(()=>!document.body.classList.contains('fps')&&lockBlocked));await p.evaluate(()=>delete world.requestPointerLock);await p.click('#retryLock');await locked();
console.log('FPS lock, loss, retry, menus, outside bounds, direction',errs)
}finally{await b.close()}})()

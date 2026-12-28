const {setup}=require('./play.cjs'),assert=require('node:assert/strict');
(async()=>{let {page:p,browser:b}=await setup({width:944,height:556});
try{
 let errors=[];p.on('pageerror',e=>errors.push(e.message));let locked=()=>p.waitForFunction(()=>document.pointerLockElement===world&&!modal&&!busy&&!lockBlocked);
 await p.click('#kyoto');await locked();
 for(let k of ['t','n','i','j']){
  await p.keyboard.press(k);await p.waitForFunction(()=>modal==='townPage'&&!document.pointerLockElement);
  await p.keyboard.press('Escape');await locked()
 }
 await p.evaluate(()=>window.dispatchEvent(new Event('blur')));await p.waitForFunction(()=>modal==='options'&&!document.pointerLockElement);
 await p.evaluate(()=>world.requestPointerLock=()=>Promise.reject(new Error('Too many pointer lock requests in a short window of time.')));
 await p.click('#goBack');await p.waitForSelector('#mouseGate:not([hidden])');assert((await p.locator('#mouseGate p').innerText()).includes('次数'));
 let prev=await p.evaluate(()=>player.yaw);await p.mouse.move(5000,-214);assert.equal(prev,await p.evaluate(()=>player.yaw));
 await p.evaluate(()=>delete world.requestPointerLock);await p.click('#retryLock');await locked();
 console.log('Kyoto menus, focus lost, browser limit and retry',errors);assert(!errors.length)
}finally{await b.close()}})()

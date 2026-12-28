const {setup}=require('./play.cjs'),assert=require('node:assert/strict');
(async()=>{
let {page:q,browser:b}=await setup(),url=q.url(),errors=[];try{
let p=await b.newPage({hasTouch:true,isMobile:true,viewport:{width:412,height:860}});p.on('pageerror',e=>errors.push(e.message));
await p.addInitScript(require('./virtualLock.cjs'));
await p.goto(url);await p.waitForTimeout(1150);await p.tap('#start');await p.waitForFunction(()=>playing&&!busy);let pose=()=>p.evaluate(()=>[player.yaw,player.pitch,player.x,player.z]);let ss=async n=>{await p.waitForTimeout(550);await p.screenshot({path:n+'.png'})};
await ss('mobileA');let cd=await p.context().newCDPSession(p);
let send=(type,x,y)=>cd.send('Input.dispatchTouchEvent',{type,touchPoints:type==='touchEnd'?[]:[{x,y}]});
let prev=await pose();await send('touchStart',200,432);await send('touchMove',279,376);await send('touchEnd');let curr=await pose();console.log('up-right touch',prev,curr);assert(curr[0]>prev[0]&&curr[1]>prev[1]);
let sb=await p.locator('#stick').boundingBox();let x=sb.x+sb.width/2,y=sb.y+sb.height/2;await send('touchStart',x,y);await send('touchMove',x,y-32);await p.waitForTimeout(620);await send('touchEnd');console.log('stick',await pose());assert((await pose())[3]>curr[3]+.33);
await p.tap('#atlas');await ss('mobileMap');await p.tap('#answers button:first-child');await p.waitForTimeout(310);
await p.evaluate(()=>{player.x=-6.2;player.z=6;player.yaw=-1.57;player.pitch=0});await p.waitForTimeout(810);await p.tap('#interaction button');await ss('mobilePage');await p.tap('#answers button:first-child');await ss('mobileMeal');await p.tap('#answers button:first-child');await ss('mobileEat');
await p.setViewportSize({width:873,height:392});await p.waitForTimeout(3120);await p.tap('#interaction button');await ss('mobileL');console.log('touch errors',errors);
await p.close();
await q.evaluate(()=>{world.requestPointerLock=undefined});await q.click('#start');await q.waitForFunction(()=>playing&&!busy);
await q.waitForSelector('#mouseGate',{state:'visible'});let a=await q.evaluate(()=>[player.yaw,player.pitch]);await q.mouse.move(750,311,{steps:4});let z=await q.evaluate(()=>[player.yaw,player.pitch]);assert.deepEqual(a,z);await q.click('#keyOnly');assert(await q.evaluate(()=>manualCursor&& !lockBlocked));console.log('no false capture')
}finally{await b.close()}})()

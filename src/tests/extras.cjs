const {setup}=require('./play.cjs'),assert=require('node:assert');
(async()=>{
 const {browser:b,page:p}=await setup({width:1366,height:768});
 try{
 await p.click('#start');await p.waitForFunction(()=>playing&&!busy);await p.click('#skip');
 await p.keyboard.press('c');await p.waitForTimeout(1350);
 await p.evaluate(()=>{player.x=-1.5;player.z=3.41});await p.waitForTimeout(210);await p.keyboard.press('e');await p.waitForTimeout(1840);await p.screenshot({path:'turn.png'});
 await p.keyboard.press('Escape');await p.check('#steady');await p.check('#low');await p.selectOption('#camChoice',{index:2});await p.click('#goBack');
 await p.waitForTimeout(760);console.log('options',await p.evaluate(()=>[opt,viewW,viewH]));
 await p.keyboard.press('m');await p.click('[data-day="7"]');await p.waitForFunction(()=>!busy&&index===7);await p.waitForTimeout(970);await p.screenshot({path:'high.png'});
 await p.keyboard.press('Escape');await p.uncheck('#steady');await p.uncheck('#low');await p.selectOption('#camChoice',{index:1});await p.click('#goBack');
 await p.evaluate(()=>enter(2,true));await p.waitForFunction(()=>!busy&&flow.mode==='ride');
 await p.waitForTimeout(1350);await p.screenshot({path:'car.png'});await p.click('#skip');await p.waitForFunction(()=>flow.mode==='intro');await p.click('#skip');await p.waitForTimeout(660);
 await p.evaluate(()=>{player.z=13;player.x=0;player.yaw=0;player.pitch=-.1});await p.waitForTimeout(720);
 await p.keyboard.press('Digit1');await p.keyboard.press('Digit3');assert(await p.evaluate(()=>solved));
 await p.waitForTimeout(2400);await p.screenshot({path:'redBridge.png'});
 await p.evaluate(()=>enter(1));await p.waitForFunction(()=>!busy&&index===1);await p.click('#skip');await p.evaluate(()=>{player.z=13;player.yaw=0;player.pitch=.09});
 await p.waitForTimeout(750);await p.screenshot({path:'bells.png'});await p.keyboard.press('Digit1');await p.keyboard.press('Digit3');await p.keyboard.press('Digit2');assert(await p.evaluate(()=>solved));
 let dl=p.waitForEvent('download');await p.keyboard.press('p');console.log((await dl).suggestedFilename());
 await p.evaluate(()=>enter(13));await p.waitForFunction(()=>!busy&&index===13);await p.click('#skip');
 await p.evaluate(()=>{player.z=3;setMoment();actionTime=elapsed-7});
 await p.waitForTimeout(950);await p.keyboard.press('e');await p.waitForTimeout(1890);console.log('ride over',await p.evaluate(()=>[experience.seen,player.z]));
 await p.evaluate(()=>enter(5));await p.waitForFunction(()=>!busy&&index===5);await p.click('#skip');
 await p.evaluate(()=>{player.z=3;setMoment()});await p.waitForTimeout(960);await p.screenshot({path:'cafe.png'});
 await p.evaluate(()=>enter(8));await p.waitForFunction(()=>!busy&&index===8);await p.click('#skip');await p.waitForTimeout(920);await p.screenshot({path:'higashi.png'});
 let m=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:1,isMobile:true,hasTouch:true});
 let q=await m.newPage();q.on('pageerror',e=>console.error(e));await q.goto(p.url());await q.tap('#start');await q.waitForFunction(()=>playing&&!busy);await q.tap('#skip');await q.waitForTimeout(600);
 let pos=await q.locator('#stick').boundingBox(),s=await m.newCDPSession(q),x=pos.x+pos.width*.5,y=pos.y+pos.height*.5;
 let event=(type,dy)=>s.send('Input.dispatchTouchEvent',{type,touchPoints:type==='touchEnd'?[]:[{x,y:y+dy}]});
 await event('touchStart',0);await event('touchMove',-31);await q.waitForTimeout(1430);await event('touchEnd');await q.tap('#view');await q.waitForTimeout(1580);
 console.log('mobile',await q.evaluate(()=>[player.z,flow.mode,lens.state]));await q.screenshot({path:'touch.png'});
 await q.tap('#pauseGame');await q.waitForTimeout(500);await q.screenshot({path:'mobopt.png'});await q.tap('#goBack');
 await q.tap('#book');await q.locator('[data-day="15"]').tap();await q.waitForFunction(()=>!busy&&index===15);
 console.log('touch OK')
 }finally{await b.close()}
})()

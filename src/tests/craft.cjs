const {setup}=require('./play.cjs'),assert=require('node:assert/strict');
(async()=>{let {page:p,browser:b}=await setup({width:1088,height:620}),errors=[];p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(10000);try{
for(let j of [0,1]){
 await p.click(j?'#kyoto':'#start');await p.waitForFunction(()=>playing&&!busy&&town?.log&&elapsed>.05);
 await p.keyboard.press('c');await p.keyboard.down('w');await p.waitForTimeout(740);await p.screenshot({path:'wheels'+j+'.jpg'});await p.keyboard.up('w');
 console.log('ride',await p.evaluate(()=>[town.mount,player.z]));
 await p.keyboard.press('c');
 console.log(await p.evaluate(j=>{
 let t=town;Object.assign(player,{x:j?38:-56,z:j?41:7,yaw:0,pitch:-.11});t.vx=t.vz=0;keys.KeyW=true;
 for(let i=0;i<70;i++)moveTown(1/30);keys={};t.vx=t.vz=0;townFrame(0);return [player,t.target?.name,artisanRoom(player.x,player.z)]
 },j));await p.waitForTimeout(490);await p.screenshot({path:'atelier'+j+'.jpg'});await p.keyboard.press('e');await p.waitForFunction(()=>modal==='townPage');await p.waitForTimeout(420);await p.screenshot({path:'craft'+j+'.jpg'});
 if(j){await p.locator('.dye input').last().fill('5');await p.locator('#answers button').first().click()}else{await p.locator('#strip button').first().click();await p.locator('#answers button').nth(1).click()}
 console.log(await p.evaluate(()=>[town.log.song,town.log.dye]));await p.evaluate(()=>cover());
}
assert(!errors.length)
}finally{await b.close()}})()

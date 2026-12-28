const {setup}=require('./play.cjs'),assert=require('node:assert/strict');
(async()=>{let {page:p,browser:b}=await setup({width:1040,height:692}),errors=[];p.on('pageerror',e=>errors.push(e.message));
let live=()=>p.waitForFunction(()=>!!town&&peace&&playing&&!busy&&document.pointerLockElement===world&&!modal);
try{
 await p.click('#scenicStart');await p.click('[data-city="1"]');await p.click('[data-view="1"]');await live();
 await p.keyboard.down('w');await p.waitForTimeout(730);await p.keyboard.up('w');
 await p.mouse.wheel(0,-200);await p.waitForFunction(()=>camera.fov===57);
 await p.waitForTimeout(390);await p.keyboard.press('o');await p.click('#pinView');
 await p.waitForSelector('[data-remove="0"]');await p.waitForTimeout(390);await p.screenshot({path:'mem11.jpg'});
 let a=await p.evaluate(()=>{let h=verifyTrip(JSON.stringify({game:'雪渡',format:1,progress:save}));return h.views[0].slice(0,9)});
 assert(a[0]===1&&a[7]===1&&a[8]===57);
 await p.click('[data-city="0"]');await p.click('[data-view="0"]');await live();
 await p.keyboard.press('o');await p.click('#pinView');await p.waitForSelector('[data-remove="1"]');
 await p.reload();await p.click('#scenicStart');await p.click('[data-city="2"]');
 await p.click('[data-view="1"]');await live();await p.waitForTimeout(440);
 let y=await p.evaluate(()=>[player.x,player.z,player.yaw,player.pitch,town.f.sun,+!!town.f.rain,camera.fov]);
 assert.deepEqual(y.map(v=>v.toFixed(4)),a.slice(2).map(v=>v.toFixed(4)));
 await p.keyboard.press('t');await p.waitForSelector('#townPage:not([hidden])');
 await p.getByText(/细雨.*收伞/).last().click();await live();await p.waitForFunction(()=>!town.f.rain&&town.wet<.9);
 await p.keyboard.press('o');await p.click('[data-city="2"]');
 await p.click('[data-remove="1"]');await p.getByText('确认移除').click();assert(await p.evaluate(()=>save.views.length===1));
 await p.click('[data-view="0"]');await live();assert(await p.evaluate(()=>!town.kyo));
 await p.keyboard.press(']');await p.waitForFunction(()=>town.isView===0&&!busy);
 assert.deepEqual(errors,[]);console.log('OK · saved view, two cities, reload, original angle, zoom, time, rain switch, remove, return')
}catch(e){await p.screenshot({path:'viewsErr.jpg'});throw e}finally{await b.close()}
})()

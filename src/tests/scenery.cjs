const {setup}=require('./play.cjs'),assert=require('node:assert/strict');
(async()=>{let {page:p,browser:b}=await setup({width:1180,height:684}),errors=[];
p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text().slice(0,170))});
try{
 if(process.argv[2])await p.goto(require('url').pathToFileURL(require('path').resolve(process.argv[2])).href);
 await p.waitForTimeout(880);
 let snap=path=>p.screenshot({path:path+'.jpg',quality:89});
 let live=()=>p.waitForFunction(()=>playing&&town&&peace&&!modal&&!busy&&document.pointerLockElement===world&&cue?.id===cityId());
 await snap('home11');await p.click('#scenicStart');await p.waitForSelector('#scenicDesk');await p.waitForTimeout(420);
 await snap('desk11');
 assert(await p.evaluate(()=>$$('[data-view] img').filter(e=>e.complete&&e.naturalWidth>400).length===8));
 await p.click('[data-view="0"]');await live();
 assert(await p.evaluate(()=>town.isView===0&&mixBeds.every(s=>s.duration>59)));
 await p.keyboard.press(']');await p.waitForFunction(()=>town.isView===1&&!busy);await live();
 await p.mouse.wheel(0,-160);await p.waitForFunction(()=>camera.fov<53);
 await p.keyboard.press('u');await p.waitForFunction(()=>!peace&&!town.frameWidth);await p.keyboard.press('o');
 await p.click('[data-city="1"]');await p.click('[data-view="1"]');await live();
 await p.waitForFunction(()=>town.kyo&&town.f.rain&&town.wet&&uniforms.wetOn.value===1);
 let z=await p.evaluate(()=>player.z);await p.keyboard.down('w');await p.waitForTimeout(700);await p.keyboard.up('w');
 assert(await p.evaluate(()=>player.z)>z);
 let dl=p.waitForEvent('download');await p.keyboard.press('p');assert((await dl).suggestedFilename().endsWith('.png'));
 await p.keyboard.press('Escape');await p.waitForSelector('#music');await snap('options11');
 await p.locator('#music').fill('0');assert(await p.evaluate(()=>opt.music===0));
 await p.click('#scenicPause');await p.click('[data-city="0"]');await p.click('[data-view="4"]');await live();
 await p.waitForTimeout(560);
 assert(await p.evaluate(()=>!town.kyo&&town.isView===4&&uniforms.wetOn.value===0));
 await p.keyboard.press('o');await p.keyboard.press('Escape');await live();
 await p.keyboard.press('Escape');await p.click('#quit');await p.waitForSelector('#scenicStart');
 await p.setViewportSize({width:896,height:499});await snap('smallHome11');await p.click('#scenicStart');await p.waitForTimeout(490);await snap('smallDesk11');
 assert.deepEqual(errors,[]);console.log('OK · scenic directory, switching, lock, audio, zoom, walk, pause, rain, photo & return')
}catch(e){console.log(await p.evaluate(()=>[modal,peace,busy,playing,!!document.pointerLockElement,town?.isView,cue?.id,camera?.fov,opt.music,uniforms?.wetOn.value]));await p.screenshot({path:'failed11.jpg'});throw e}finally{await b.close()}
})()

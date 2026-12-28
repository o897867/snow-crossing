const {setup}=require('./play.cjs'),assert=require('node:assert/strict'),fs=require('fs');
(async()=>{let {browser:b,page:p}=await setup({width:1344,height:756}),errors=[];p.setDefaultTimeout(22500);
p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text().slice(0,120))});
try{
 if(process.argv[2])await p.goto(require('url').pathToFileURL(require('path').resolve(process.argv[2])).href);
 let wait=t=>p.waitForTimeout(t),live=()=>p.waitForFunction(()=>town&&playing&&!busy&&!modal&&document.pointerLockElement===world&&town.self),
  shot=async name=>{await wait(340);let data=await p.evaluate(()=>world.toDataURL('image/jpeg',.963).split(',')[1]);fs.writeFileSync('still'+name+'.jpg',Buffer.from(data,'base64'))},
  walk=async (key,ms)=>{await p.keyboard.down(key);await wait(ms);await p.keyboard.up(key)},
  pick=async (c,i)=>{await p.keyboard.press('o');await p.click('[data-city="'+c+'"]');await p.click('[data-pick="'+i+'"]');await live()};
 await p.click('#scenicStart');await wait(380);await p.screenshot({path:'doorstep.jpg'});await p.click('[data-pick="0"]');await live();
 await p.waitForFunction(()=>town.self.up>.9&&fieldClips.filter(Boolean).length===4&&town.beds?.length===3);
 await shot(0);await p.keyboard.press('3');await p.waitForFunction(()=>town.self.sipped===true);await p.keyboard.press('2');await walk('w',1120);
 assert(await p.evaluate(()=>town.smudges.some(o=>o.mesh.visible)&&town.self.cycle>0));await p.keyboard.down('q');await p.waitForFunction(()=>town.self.squat>.85);await p.keyboard.up('q');
 await p.keyboard.press('4');await shot(1);
 await pick(0,1);await p.waitForFunction(()=>town.self.lean>.9);await shot(2);
 await walk('s',447);await p.waitForFunction(()=>town.self.lean<.15);
 await pick(0,2);await p.waitForFunction(()=>town.sit>.9&&town.self.up>.8);await shot(3);
 await p.keyboard.press('2');await p.waitForFunction(()=>town.self.up<.02);
 assert(await p.evaluate(()=>town.self.drink.bowl.visible&&town.tableware[0].mesh.visible===false&&Math.abs(town.self.drink.bowl.getWorldPosition(xyz()).y-1.024)<.025));
 await p.keyboard.press('2');await p.waitForFunction(()=>town.self.up>.92);
 await p.keyboard.press('e');await p.waitForSelector('#answers button');await p.keyboard.press('1');await p.keyboard.press('1');
 await p.waitForFunction(()=>!!town.food&&town.food.noodle);await wait(590);await shot(4);await p.waitForFunction(()=>!town.food);
 await walk('w',320);assert(await p.evaluate(()=>!town.seat));
 await pick(1,0);await p.waitForFunction(()=>town.self.spread>.93&&town.wet>.85&&town.beds?.length);await shot(5);await p.keyboard.press('1');await p.waitForFunction(()=>town.self.spread<.09);
 await walk('w',1030);assert(await p.evaluate(()=>town.rings?.length>0));
 await pick(1,1);await p.waitForFunction(()=>town.self.lean>.95);await shot(6);await p.keyboard.press('e');await p.waitForFunction(()=>town.self.lean<.1);
 await pick(1,2);await p.waitForFunction(()=>town.seat&&town.room===0);await shot(7);
 let route=await p.evaluate(()=>{
  stand();Object.assign(player,{x:3.51,z:-.371,yaw:1.47,pitch:-.24});town.vx=town.vz=0;town.sit=0;town.self.drinking=false;
  townFrame(.01);return !!nearestWindow()
 });assert(route);
 await p.keyboard.press('5');await p.waitForFunction(()=>openAir()>.94);await shot(8);await wait(300);await p.keyboard.press('5');
 await p.waitForFunction(()=>openAir()===0&&nearestWindow().value<.04);
 await p.evaluate(()=>{Object.assign(player,{x:6.8,z:1.2,yaw:-Math.PI/2,pitch:-.26});townFrame(.013)});
 await p.keyboard.down('w');await p.waitForFunction(()=>town.self.touch>0);await p.waitForFunction(()=>town.room===0);await p.keyboard.up('w');
 await p.keyboard.press('Escape');await p.click('#quit');
 assert.deepEqual(errors,[]);console.log('OK · body, heat, drink, tracks, Q, 2 rails, 2 seats, ramen, umbrella, rain, window, door, audio')
}catch(e){console.log(errors,await p.evaluate(()=>[modal,busy,player,!!town?.self,town?.self?.started,town?.self?.lean,town?.self?.squat,!!town?.seat,!!town?.food,town?.room,elapsed,document.pointerLockElement?.id]));await p.screenshot({path:'stageError.jpg'});throw e}finally{await b.close()}})()

const {setup}=require('./play.cjs'),assert=require('node:assert');
(async()=>{let {page:p,browser:b}=await setup({width:1024,height:600});let errors=[];
p.on('pageerror',e=>errors.push(e.message));
try{
 await p.click('#start');await p.waitForFunction(()=>playing&&!busy);
 await p.click('#skip');await p.keyboard.press('c');
 await p.evaluate(()=>{player.x=-1.473;player.z=3.43});await p.waitForTimeout(340);
 await p.evaluate(()=>{player.x=7.91;player.z=dockZ});await p.waitForTimeout(310);
 await p.keyboard.press('Escape');await p.waitForSelector('#options');
 console.log('checkpoint',await p.evaluate(()=>[getMask(),save.check]));
 await p.reload();await p.click('#start');await p.waitForFunction(()=>playing&&!busy);assert(await p.evaluate(()=>getMask()===3&&player.x>7&&opt.view===1&&flow.mode==='walk'));
 await p.waitForTimeout(660);await p.click('#interaction button');await p.waitForTimeout(3200);assert(await p.evaluate(()=>player.x<.2));
 await p.evaluate(()=>{player.z=14.89;player.x=0;player.yaw=0;player.pitch=.08});await p.waitForTimeout(610);
 await p.click('#interaction button');await p.waitForFunction(()=>solved);
 await p.waitForTimeout(470);await p.screenshot({path:'solve.png'});
 await p.waitForFunction(()=>elapsed-reveal>2.35);await p.evaluate(()=>{player.z=37;player.x=D.offset-2.31});await p.waitForTimeout(350);
 console.log('collected',await p.evaluate(()=>[getMask(),collect.items.map(o=>o.root.visible)]));
 assert(await p.evaluate(()=>getMask()===7));
 await p.keyboard.press('Enter');await p.waitForTimeout(1280);await p.screenshot({path:'exit.png'});
 await p.waitForSelector('#card');await p.waitForTimeout(910);await p.screenshot({path:'letter.png'});
 await p.keyboard.press('Enter');
 for(let i=1;i<16;i++){
 await p.waitForFunction(n=>playing&&index===n&&!busy,i);
 const result=await p.evaluate(i=>{
 if(flow.mode==='ride'){frameRide(.066);flow.skip()}
 if(flow.mode==='intro')flow.skip();
 lens.toggle(i%3);let r=render3D;render3D=()=>{};
 toggleAuto(true);let n=0;while(!modal&&n<590){clock+=.055;stepFrame(.055);n++}
 render3D=r;return [index,n*.055,flow.mode,modal,save.visited.length,player.x,player.z,renderer.info.memory.textures]
 },i);
 console.log(...result);assert(result[3]==='card');
 if(i<15)await p.keyboard.press('Enter')
 }
 await p.keyboard.press('Enter');await p.waitForSelector('#ending');await p.waitForTimeout(560);
 console.log('all',await p.evaluate(()=>save.visited),errors);assert(!errors.length);
}finally{await b.close()}})()

const {setup}=require('./play.cjs'),fs=require('fs'),assert=require('node:assert/strict');
(async()=>{let {page:p,browser:b}=await setup({width:1232,height:714}),err=[];p.setDefaultTimeout(32000);
p.on('pageerror',e=>err.push(e.message));p.on('console',m=>{if(m.type()==='error')err.push(m.text().slice(0,150))});
try{
 if(process.argv[2])await p.goto(require('url').pathToFileURL(require('path').resolve(process.argv[2])).href);
 await p.click('#scenicStart');
 for(let k of [0,1]){
 if(k){await p.keyboard.press('o');await p.click('[data-city="1"]')}
 await p.waitForTimeout(380);await p.screenshot({path:'front13_'+k+'.jpg'});
 let ready=()=>p.waitForFunction(()=>!busy&&playing&&town?.promenade&&!modal&&document.pointerLockElement===world);
 await p.click('[data-pick="3"]');await ready();
 await p.waitForFunction(()=>town.travel>.34);
 let a=await p.evaluate(()=>[player.z,player.yaw]);
 await p.mouse.move(321,327);await p.mouse.move(719,290,{steps:8});await p.waitForTimeout(368);
 assert(await p.evaluate(([z,yaw])=>player.z>z+.061&&Math.abs(player.yaw-yaw)>.14&&!!town.promenade,a));
 await p.keyboard.press('a');assert(await p.evaluate(()=>!town.promenade));
 await p.keyboard.press('o');await p.click('[data-pick="3"]');await ready();
 let [shots,summary]=await p.evaluate(()=>{
  let photos=[],logs=[],t=town;
  let draw=render3D;let frames=0;
  let positions=()=>{let arr=[],crew=t.actors.find(a=>a.id===74);
   if(!crew.root.visible)return [];crew.root.updateMatrixWorld(true);
   let goal=crew.rig.camera.getWorldPosition(xyz());
   for(let o of crew.torso.children){
    if(o.isGroup&&Math.abs(o.position.y-.388)<.01){
     let e=o.children.find(o=>o.isGroup);
     if(!e)continue;arr.push(e.localToWorld(xyz(0,-.301,0)).distanceTo(goal))
    }
   }
   return arr
  };
  let gaps=[];
  render3D=()=>{};
  try{
   for(let pass of [0,1,2]){
    let low=opt.low;opt.low=pass===1;
    if(pass)applyWindow(null,stops[+!!t.kyo][3]);
    let step=pass===2?1/48:pass?.085:.05,n=0;
    for(;n<Math.round(54/step)&&t.promenade;n++){
     if(n%30===7)player.yaw=.86*sin(n*.04);
     townFrame(step);
     if(n%21===2)gaps.push(...positions());
     if(!pass&&n%157===17){draw(elapsed);photos.push(world.toDataURL('image/jpeg',.932).split(',')[1])}
    }
    draw(elapsed);logs.push({x:player.x,z:player.z,time:n*step,low:opt.low});opt.low=low
   }
  }finally{render3D=draw}
  return [photos,{logs,maxGrip:Math.max(...gaps),num:gaps.length,cloth:t.actors.every(a=>a.rig.edgeMesh.geometry.attributes.position.array.every(Number.isFinite))}]
 });
 console.log('Street',k,JSON.stringify(summary));shots.forEach((a,i)=>fs.writeFileSync('walk13_'+k+'_'+i+'.jpg',Buffer.from(a,'base64')));
 assert(summary.logs.every(x=>x.z>(k?33.91:38.25)));assert(summary.num>4&&summary.maxGrip<.129&&summary.cloth);
 }
 assert.deepEqual(err,[]);console.log('OK: look, takeover, normal/low, both routes, finite cloth, grips')
}finally{await b.close()}})()

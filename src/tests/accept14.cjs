const {quiet}=require('./quiet.cjs'),fs=require('node:fs'),assert=require('node:assert/strict');
(async()=>{
 let progress;
 await quiet(680,true,async p=>{
  progress=await p.evaluate(()=>{
   for(let city of [0,1]){
    if(town)leaveTown();
    if(city)launchKyoto(false);else launchTown(false);
    let h=city?save.kyoto:save.harbor;
    h.coins=37891+city;h.pose={...player};
    town.log.sent=[1];town.log.solved=[0,1]
   }
   save.options=opt;return JSON.stringify({game:'雪渡',format:1,progress:save})
  })
 });
 await quiet(1280,false,async p=>{
  let stats=await p.evaluate(raw=>{
   const errors=[],items=[];
   save=verifyTrip(raw);
   for(let i of [0,1,0]){
    if(town)leaveTown();
    if(i)launchKyoto(true);else launchTown(true);
    if((i?save.kyoto:save.harbor).coins!==37891+i||town.log.sent[0]!==1||town.log.solved[1]!==1)errors.push(['save',i]);
    let g=town.self;
    for(let a of [3,4,5]){
     applyWindow(null,stops[i][a]);
     let last={...player};player.yaw+=.725;
     if(town.blocks.some(([x,X,z,Z])=>player.x>x-.263&&player.x<X+.263&&player.z>z-.263&&player.z<Z+.263))errors.push(['start',i,a]);
     moveTown(.062);
     if(!town.promenade||hypot(player.x-last.x,player.z-last.z)<.01||abs(player.yaw-last.yaw)<.68)errors.push(['look',i,a]);
     // Direct game state only. No key event is dispatched.
     touch.x=.28;moveTown(.033);touch.x=0;
     if(town.promenade)errors.push(['end',i,a])
    }
    applyWindow(null,i?['','',6.846,2.94,-1.53,-.021,2,1,59]:['','',-.752,15.867,-1.53,.07,3,1,59]);
    opt.low=false;size3D();townFrame(.066);
    let pane=glazing().paneLocation.value;
    if(!town.lastGlass||pane.y<.2)errors.push(['glass',i]);
    if(i&&!uniforms.wetOn.value)errors.push('rain');
    let g1=town.actors.find(a=>a.id===78);
    let height=[];
    applyWindow(null,i?['','',-14.576,69.913,2.946,.01,0,0,62]:['','',-130.52,87.31,-1.797,-.128,1,0,62]);
    let grip=[];elapsed=0;
    for(let j=0;j<152;j++){
     town.actors.forEach(a=>a.root.updateMatrixWorld());
     const draw=render3D;render3D=()=>{};townFrame(.05);render3D=draw;
     let cup=g1.rig.cup;
     height.push(cup.position.y);
     for(let o of g1.torso.children){
      if(!o.isGroup||abs(o.position.y-.388)>.01)continue;
      let e=o.children.find(o=>o.isGroup);if(!e)continue;
      grip.push(e.localToWorld(xyz(0,-.296,0)).distanceTo(cup.getWorldPosition(xyz())))
     }
    }
    if(!grip.length||Math.max(...grip)>.113||Math.max(...height)-Math.min(...height)<.239)errors.push(['cup',i]);
    opt.low=true;size3D();applyWindow(null,stops[i][5]);townFrame(.06);
    if(uniforms.castStrength.value||uniforms.wetOn.value||glazing().paneLocation.value.y)errors.push('low');
    let ctx=renderer.getContext(),err=ctx.getError();
    if(err)errors.push(['gl',err]);
    items.push([i,Math.max(...height)-Math.min(...height),Math.max(...grip),renderer.info.memory.geometries,renderer.info.memory.textures]);
    opt.low=false;size3D()
   }
   return {items,errors}
  },progress);
  console.log('save, camera, takeover, cup, reflections, GL',stats);
  if(stats.errors.length)process.exitCode=1;
  for(let [width,height] of [[1280,720],[375,812],[846,390],[1024,672]]){
    await p.setViewportSize({width,height});
    let a=await p.evaluate(async()=>{
     scenicDesk(1);
     let s=document.querySelector('#scenicDesk'),imgs=Array.from(s.querySelectorAll('img'));
     await Promise.all(imgs.map(m=>m.decode()));
     return [s.clientWidth,s.scrollWidth,[...s.querySelectorAll('[data-pick]')].map(m=>m.textContent),imgs.length,s.closest('#sheet').scrollHeight]
    });
    console.log('menu',width,JSON.stringify(a));
    assert(a[1]<=a[0]+1&&a[2].length===6&&a[3]===8)
  }
 })
})()

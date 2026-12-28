// Silent, headless frame sampling. The game receives no input events.
const {quiet}=require('./quiet.cjs');
const fs=require('node:fs'),assert=require('node:assert/strict');
quiet(+process.argv[3]||640,false,async page=>{
 for(let city of process.argv[2]||'01'){
  const result=await page.evaluate(c=>{
   if(town)leaveTown();
   if(c)launchKyoto(false);else launchTown(false);
   let t=town,show=render3D,frames=[],samples=[],errors=[];
   opt.low=false;opt.steady=false;size3D();
   applyWindow(null,reelStart(c));
   let run=t.reel,seconds=0,maxDrop=0,worst=null,clearance=[];
   render3D=()=>{};
   for(let i=0;t.reel&&i<1800;i++){
    let {index,time,list}=run;
    const length=list[index][1];
    townFrame(.066);seconds+=.066;
    if(!t.reel)break;
    if(run.index!==index){
     if(!run.blend)errors.push(['no blend',index]);
     continue
    }
    let l=hypot(camera.position.x-player.x,camera.position.z+player.z);
    for(let a of town.actors)if(a.root.visible){
     let d=hypot(a.root.position.x-camera.position.x,a.root.position.z-camera.position.z);
     if(d<(clearance[index]?.[0]??100))clearance[index]=[+d.toFixed(3),a.id,+time.toFixed(2)]
    }
    if(l>maxDrop){maxDrop=l;worst=[index,time,camera.position.x,-camera.position.z]}
    if(!camera.matrixWorld.elements.every(Number.isFinite)||!Number.isFinite(camera.fov+l))errors.push('NaN');
    for(let f of [.14,.52,.949])if(time<length*f&&time+.066>=length*f){
     camera.updateMatrixWorld();
     show(elapsed);
     if(renderer.getContext().getError())errors.push(['gl',index]);
     frames.push([index+'_'+Math.round(f*100),world.toDataURL('image/jpeg',.94).split(',')[1]])
    }
   }
   if(t.reel||!t.self.group.visible)errors.push('bad return');
   render3D=show;
   return {errors,frames,maxDrop,worst,seconds,clearance}
  },+city);
  let {frames,...log}=result;console.log(city,JSON.stringify(log));
  for(let [key,b] of frames)fs.writeFileSync('take15_'+city+'_'+key+'.jpg',Buffer.from(b,'base64'));
  assert.deepEqual(log.errors,[]);assert.equal(frames.length,18);
  assert(log.maxDrop<.01);assert(log.clearance.every(([distance])=>distance>.55))
 }
})

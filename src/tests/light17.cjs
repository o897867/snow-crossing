const {quiet}=require('./quiet.cjs'),fs=require('node:fs');
quiet(720,false,async p=>{
 for(let c of [0,1]){
  const {tags,stats,frames,errors}=await p.evaluate(city=>{
   if(town)leaveTown();opt.low=false;opt.steady=false;size3D();
   if(city)launchKyoto(false);else launchTown(false);
   let tags={},stats=[],frames=[],errors=[];
   const maxMaterial=Math.max(...Object.values(finishKind));
   scene.traverse(o=>{
    if(o.material!==mat)return;
    const ids=o.geometry.attributes.finishId;
    if(ids.count!==o.geometry.attributes.position.count)errors.push('vertex count');
    for(let j=0;j<ids.count;j+=3){
     const tag=ids.array[j];tags[tag]=(tags[tag]||0)+1;
     if(ids.array[j+1]!==tag||ids.array[j+2]!==tag||tag>maxMaterial)throw Error('face index')
    }
   });
   for(let id of city?[4,5,6,7,8]:[1,2,3])if(!tags[id])errors.push('material '+id);
   const q=(city?kStores:shops)[0],target=town.actors.find(a=>a.id===76);
   const canvas=document.createElement('canvas');canvas.width=viewW;canvas.height=viewH;
   const context=canvas.getContext('2d',{willReadFrequently:true});
   function pixels(){
    context.drawImage(world,0,0);
    return context.getImageData(0,0,viewW,viewH).data
   }
   function take(n){
    const lit=lampSilhouette;
    render3D(elapsed);
    const l=uniforms.poolLight.value.clone(),first=pixels();
    frames.push([n,canvas.toDataURL('image/jpeg',.953).split(',')[1]]);
    try{
     lampSilhouette=()=>{uniforms.poolLight.value.w=0};
     render3D(elapsed)
    }finally{lampSilhouette=lit}
    const second=pixels();let changed=0,peak=0;
    for(let j=0;j<first.length;j+=4){
     const delta=second[j]-first[j];
     if(delta>3)changed++;peak=max(delta,peak)
    }
    stats.push([n,round(l.w*100),changed,peak]);
    if(town.self.shadowHead?.visible||scene.overrideMaterial||renderer.getContext().getError())errors.push('pass leakage')
   }
   const pose=(x,z,angle,pitch)=>{
    applyWindow(null,['','',x,z,angle,pitch,city?2:4,1,61]);setStillness(false);town.self.manual=true;
    for(let i=0;i<3;i++)townFrame(1/30)
   };
   pose(q.x+1.49,q.z+1.57,PI*.5,-.688);take(0);
   pose(q.x+1.91,q.z+1.29,1.988,-.966);take(1);
   let {x,z}=target.root.position;
   pose(x+1.62,-z+.9,-2.08,-.594);take(2);
   if(!stats.some(row=>row[2]>100&&row[3]>6))errors.push('no measurable shadow');
   opt.low=true;size3D();townFrame(.04);
   if(uniforms.poolLight.value.w||uniforms.probing.value)errors.push('low');
   return {tags,stats,frames,errors}
  },c);
  for(let [n,b] of frames)fs.writeFileSync('shadow17_'+c+'_'+n+'.jpg',Buffer.from(b,'base64'));
  console.log(c,tags,JSON.stringify(stats),errors);
  if(errors.length)process.exitCode=1
 }
})

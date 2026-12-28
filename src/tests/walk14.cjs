const {quiet}=require('./quiet.cjs'),assert=require('node:assert/strict'),fs=require('fs');
quiet(944,false,async p=>{
for(let c of [0,1]){
 let data=await p.evaluate(({c,fast,guided})=>{
  if(town)leaveTown();
  if(c)launchKyoto(false);else launchTown(false);
  let t=town,logs=[],errors=[],photos=[],counts={},orig=render3D;
  render3D=()=>{};
  for(let j of [4,5,3]){
   for(let dt of fast?[.067]:[.067,.033,.093]){
    opt.low=dt===.093;applyWindow(null,stops[c][j]);let {path}=t.promenade;
    let n=0,shot=0,hits=0;
    while(t.promenade&&n++*dt<91){
     let x=player.x,z=player.z;
     if(!guided)player.yaw=stops[c][j][4]+.357*sin(dt*n*.49);
     townFrame(dt);
     if(!Number.isFinite(player.x+player.z+camera.position.y)||hypot(player.x-x,player.z-z)>dt*1.69)errors.push(['jump',j,n]);
     if(dt===.067&&n%132===24){
      orig(elapsed);
      photos.push([j+'_'+shot++,world.toDataURL('image/jpeg',.918).split(',')[1]]);
      if(!t.actors.every(a=>a.rig.edgeMesh.geometry.attributes.position.array.every(Number.isFinite)))errors.push(['cloth',j,n]);
     }
     if(hypot(player.x-x,player.z-z)<.001)hits++
    }
    let [X,Z]=path.at(-1);
    logs.push([j,dt,+player.x.toFixed(2),+player.z.toFixed(2),+(n*dt).toFixed(2),hits]);
    if(hypot(player.x-X,player.z-Z)>.33)errors.push(['route',j,dt,player.x,player.z]);
   }
  }
  render3D=orig;opt.low=false;
  if(!fast){
   createGrid();let goals=mapGroups().flat(),pts=goals.map(([x,z])=>walkingRoute(x,z).at(-1)),bad=[],count=0;
   for(let i=0;i<goals.length;i++){
    [player.x,player.z]=pts[i];
    for(let j=0;j<goals.length;j++){
     if(i===j)continue;let [x,z,n]=goals[j],from=pts[i];count++;
     for(let k of walkingRoute(x,z)){if(!lineOpen(from,k))bad.push([goals[i][2],n,'path',from,k]);from=k}
     if(hypot(x-from[0],z-from[1])>1.27)bad.push([goals[i][2],n,'end',from])
    }
   }
   counts={area:t.net.count*.16,count,bad:bad.length,sample:bad.slice(0,4)};
   if(bad.length)errors.push('route grid');
   let rooms=c?kStores:shops;
   for(let i=0;i<rooms.length;i++){
    let {x,z,s}=rooms[i];
    if(i>=(c?4:6))continue;
    for(let j=0;j<=28;j++){
     player.x=x+s*(1.4-j*.1);player.z=z;
     townFrameNoRender(.05)
    }
    if(t.room!==i)errors.push(['entry',i,t.room]);
    let pane=town.sashes.find(a=>a.room===i&&a.action);
    if(!pane){errors.push(['sash',i]);continue}
    slideSash(pane);for(let j=0;j<21;j++)townFrameNoRender(.05);if(pane.value!==1)errors.push(['window',i])
   }
   function townFrameNoRender(dt){render3D=()=>{};try{townFrame(dt)}finally{render3D=orig}}
   for(let a of t.actors){
    if(!a.root.position.toArray().every(Number.isFinite))errors.push(['position',a.id])
   }
  }
  return {logs,counts,photos,errors}
 },{c,fast:process.argv.includes('fast'),guided:process.argv.includes('--guided')});
 let photos=data.photos;delete data.photos;console.log(c,JSON.stringify(data));
 for(let [name,b] of photos)fs.writeFileSync('tour'+c+'_'+name+'.jpg',Buffer.from(b,'base64'));
 if(data.errors.length)process.exitCode=1
}
})

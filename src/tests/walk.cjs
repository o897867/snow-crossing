const {setup}=require('./play.cjs'),assert=require('node:assert/strict');
(async()=>{let {page:p,browser:b}=await setup({width:800,height:460});p.setDefaultTimeout(25000);try{
for(let j of [0,1]){
 await p.click(j?'#kyoto':'#start');await p.waitForFunction(()=>playing&&!busy&&town?.log&&elapsed>.05);
 let trip=await p.evaluate(()=>{
 let a=folio(),t=town,points=[...a.people,...a.puzzles,...a.shots];
 let itinerary=t.kyo?[12,0,13,14,1,11,2,9,15,3,10,4,5,6,7,8]:[0,12,10,1,13,15,2,11,3,14,9,4,5,6,7,8];
 let log=[],p=player,dt=1/30,secs=0,steps=0;
 // Only static barriers affect the repeatable benchmark. Omit the randomly passing pedestrians.
 let walkers=t.walkers;t.walkers=[];let jams=[];
 for(let i of itinerary){
  let [x,z,n]=points[i],path=walkingRoute(x,z),start=t.travel,reach=i>=12?.57:1.42;
  keys.KeyW=true;
  for(let k=0;k<path.length;k++){
   let [X,Z]=path[k],tries=0;
   while(hypot(X-p.x,Z-p.z)>.094&&hypot(x-p.x,z-p.z)>reach){
    p.yaw=atan2(X-p.x,Z-p.z);let before=t.travel;moveTown(dt);secs+=dt;steps++;
    if(tries++>2400||t.travel-before<.0001){jams.push([n,p.x,p.z,X,Z]);break}
   }
   if(jams.length)break;
  }
  if(jams.length)break;
  keys.KeyW=false;t.vx=t.vz=0;p.yaw=atan2(x-p.x,z-p.z);p.pitch=-.08;t.room=t.kyo?kInside(p.x,p.z):atShop(p.x,p.z);if(t.kyo)kyotoHud();else townHUD();trailHUD();
  log.push([n,round(t.travel-start),t.target?.name||'none'])
 }
 keys.KeyW=false;t.walkers=walkers;return {total:round(t.travel),secs:round(secs),steps,log,jams}
 });console.log(j,JSON.stringify(trip));assert.equal(trip.jams.length,0);assert(trip.log.every(x=>x[2]!=="none"));await p.evaluate(()=>cover())
}
}finally{await b.close()}})()

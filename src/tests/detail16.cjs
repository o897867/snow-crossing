// Fixed in-engine photo stations. No browser input, no audio and no real player data.
const {quiet}=require('./quiet.cjs'),fs=require('node:fs'),assert=require('node:assert/strict');
let [tag='after16',width='896',cities='01',list='all']=process.argv.slice(2);
const fixtures=[
 [[.75,-1.31,-.325,.083,2,0,60],[-1.01,4.567,-1.133,.021,3,1,54],[.67,11.31,-1.008,.192,2,1,61],[-.763,14.15,-1.127,-.041,3,1,54],[.69,51.97,.94,.046,3,1,58],[-138.2,84.65,1.01,.126,1,0,59],[.593,3.711,.42,.115,4,1,61],[-1.47,7.78,-1.383,-.122,2,1,58],[.4,18.19,-.497,.093,2,0,54]],
 [[7.29,-3.37,.038,.075,2,1,62],[6.99,1.38,-1.276,.012,2,1,56],[7.67,8.75,-.867,.15,0,0,60],[9.013,12.57,.969,.144,1,0,54],[-15.762,66.64,1.108,.131,0,0,58],[-15.72,54.411,-.44,.077,2,1,60],[7.57,4.63,.487,.06,1,0,61],[6.89,14.166,-1.287,-.11,0,0,59],[7.689,18.93,-.015,.301,0,0,60]]
];
quiet(+width,tag==='before16',async p=>{
 for(let key of cities){
  const data=await p.evaluate(({city,views,list})=>{
   if(town)leaveTown();
   opt.steady=true;opt.low=false;size3D();styleMode=2;
   if(city)launchKyoto(false);else launchTown(false);
   const photos=[],stats=[],render=render3D;
   let interest=i=>list==='all'||list.split(',').includes(String(i));
   function snap(i,pose){
    if(!interest(i))return;
    applyWindow(null,['','',...pose]);
    town.self.manual=true;
    const render=render3D;render3D=()=>{};
    try{for(let j=0;j<5;j++)townFrame(.033)}finally{render3D=render}
    townFrame(.035);
    photos.push([i,world.toDataURL('image/jpeg',.971).split(',')[1]]);
    stats.push([i,renderer.info.memory.geometries,renderer.info.memory.textures]);
   }
   views.forEach((a,i)=>snap(i,a));
   for(const i of [0,1,2,3,4,5,74,75,76,77,78,79,10,11]){
    let a=town.actors.find(o=>o.id===i);if(!a)continue;
    let {x,z}=a.root.position,h=a.head.getWorldPosition(xyz()).y;
    let yaw=-a.root.rotation.y+(i%2?.314:-.27),d=i===75||i===74?1.18:.87;
    let X=x+d*sin(yaw),Z=-z+d*cos(yaw),pitch=atan2(h-.029-1.597-pathLevel(X,Z),d-.12);
    snap(i+20,[X,Z,yaw+PI,pitch,city?0:2,0,i===75||i===74?45:36])
   }
   return {photos,stats,gl:renderer.getContext().getError()}
  },{city:+key,views:fixtures[+key],list});
  for(let [i,b] of data.photos)fs.writeFileSync(tag+'_'+key+'_'+i+'.jpg',Buffer.from(b,'base64'));
  console.log(key,data.photos.length,data.stats.at(-1),'gl',data.gl);assert.equal(data.gl,0)
 }
})

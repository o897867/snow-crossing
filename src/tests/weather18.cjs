// Every operation is inside a silent offscreen page. Use isolated game state.
const {quiet}=require('./quiet.cjs'),fs=require('node:fs'),assert=require('node:assert/strict');
quiet(960,false,async p=>{
 for(const city of [0,1]){
  const result=await p.evaluate(city=>{
   if(town)leaveTown();
   opt.steady=opt.low=false;size3D();
   if(city)launchKyoto(false);else launchTown(false);
   const t=town,s=t.impacts,gl=renderer.getContext(),photos=[];
   const check=(x,name)=>{if(!x)throw Error(name)};
   const draw=render3D;
   function frame(n,dt=1/60){for(let j=0;j<n;j++)townFrame(dt)}
   function snap(name){
    draw(elapsed);
    photos.push([name,world.toDataURL('image/jpeg',.959).split(',')[1]]);
    check(gl.getError()===0,'WebGL '+name)
   }
   function station(x,z,a,h){
    applyWindow(null,['','',x,z,a,h,2,1,61]);setStillness(false);
    t.self.manual=true;t.self.parasol=false
   }
   render3D=()=>{};
   station(city?7.73:.46,2.1,0,-.41);
   frame(12);keys.KeyW=true;frame(109);keys.KeyW=false;
   check(s.total>0&&s.burst>0,'shoe contacts');
   check(s.landings>0&&s.active>0&&s.active<=s.items.length,'life cycle');
   check(s.items.every(a=>a.life<=0||Number.isFinite(a.x+a.y+a.z+a.vy)&&a.y>=a.ground),'floor');
   player.pitch=-.99;snap('foot');
   frame(30);player.yaw=PI;player.pitch=-.72;frame(14);snap('trail');
   check(uniforms.surveyOn.value===1&&reliefAtlas.image.depth===12,'maps');
   const stats={city,emitted:s.total,active:s.active,landed:s.landings,steps:s.burst};
   if(!city){
    const f=t.powder;
    check(f.prints.length>=3&&f.map.image.data.some(v=>v<77)&&f.map.image.data.some(v=>v>160),'track relief');
    stats.prints=f.prints.length;
    f.update(1000,95);check(!f.prints.length&&f.map.image.data.every(v=>v===128),'fill with snow')
   }else{
    const f=t.waterFilm;
    check(f.shoe&&f.hits>f.shoe&&f.map.image.data.some(v=>v!==128),'rain and steps');
    stats.waveHits=f.hits;stats.shoeHits=f.shoe;
    t.self.parasol=true;
    let strikes=0;
    for(let j=0;j<86;j++){
     frame(1);
     if(t.self.spread>.62&&s.items.some(a=>a.life>0&&a.type===2&&a.ground>1.2&&a.ground<2.2))strikes++
    }
    check(t.self.spread>.85&&strikes>0,'umbrella collision');
    stats.canopyFrames=strikes;
    t.self.parasol=false;
    f.velocity.fill(0);f.height.fill(0);f.hit(f.x+6,f.z+6,.77,true);
    const energy=()=>f.height.reduce((a,x)=>a+x*x,0);
    f.update(.1);let peak=energy();
    check(peak>0,'disturbance');
    const value=f.height[96*192+96];
    player.x=f.x+8;player.z=f.z+6;f.shift();
    check(f.height[96*192+64]===value,'world anchored water');
    for(let i=0;i<150;i++)f.update(1/30);
    check(energy()<peak*.003,'damping');
    check(rainShelter(4.9,1.2,2)&&rainShelter(3.2,1.2,1.5)&&!rainShelter(7.5,1.2,1),'shelter');
    station(-16.39,56.8,.1,-.18);frame(59);snap('river')
   }
   const q=(city?kStores:shops)[0];
   const cloth=t.curtains.find(a=>Math.abs(a.bar-q.x-q.s*.487)<.01&&Math.abs(a.sheets[0].z-q.z)<2);
   check(cloth,'drape');
   station(q.x+q.s*2.1,q.z,-PI/2,.14);
   frame(8);snap('eave');
   const lengths=()=>cloth.sheets.flatMap(sheet=>sheet.knots.slice(1).map((b,i)=>{
    let a=sheet.knots[i];return Math.hypot(b.x-a.x,b.y-a.y)/cloth.hem
   }));
   let stretch=0,reach=0;
   for(let rate of [30,60,120]){
    player.x=cloth.bar+.13;player.z=cloth.sheets[1].z;
    frame(rate/2,1/rate);
    reach=Math.max(reach,Math.abs(cloth.sheets[1].knots[7].x));
    stretch=Math.max(stretch,...lengths());
    check(cloth.sheets.every(a=>a.knots[0].x===0&&a.knots[0].y===0),'anchor')
   }
   stats.stretch=stretch;stats.drape=reach;
   check(reach>.065&&stretch<1.11,'constraints '+reach+' '+stretch);
   station(q.x-q.s*1.25,q.z,PI/2,-.05);
   frame(12);check(t.room>=0&&!s.cloud.visible&&!s.active,'indoor');
   station(city?7.51:.215,1.,0,-.36);
   opt.low=true;size3D();frame(5);draw(elapsed);
   check(!s.cloud.visible&&uniforms.surveyOn.value===0&&gl.getError()===0,'low mode');
   opt.low=false;size3D();frame(3);draw(elapsed);
   check(uniforms.surveyOn.value===1&&gl.getError()===0,'normal quality restored');
   render3D=draw;
   return {photos,stats}
  },city);
  console.log(JSON.stringify(result.stats));
  assert.equal(result.photos.length,city?4:3);
  for(let [name,bytes] of result.photos)fs.writeFileSync('weather18_'+city+'_'+name+'.jpg',Buffer.from(bytes,'base64'))
 }
})

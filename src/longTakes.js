// Each shot has its own time of day, weather, aperture and three control poses.
// A pose is [map X, map Z, eye height, yaw, pitch, vertical FOV, focus metres].
// Lens interpolation happens in diopters. Positions follow a quadratic rail.
const otaruReel=[
 ['海までの坂',12,1,0,.66,
  [-151.3,83.5,1.29,1.32,-.066,58,5],[-145,83.53,1.48,1.55,-.17,61,32],[-137.8,83.2,1.83,1.569,-.117,50,52]],
 ['ホームの雪',10,0,1,.75,
  [-91.24,31,1.33,-2.69,-.038,55,3.6],[-91.27,31.65,1.56,-2.66,.035,53,16],[-91.29,32.32,1.59,-2.39,.057,61,9]],
 ['夕暮れの街',11,2,1,.61,
  [.73,-1.19,1.19,-.34,.015,58,3.7],[.54,2.86,1.48,-.116,.116,65,12],[.19,6.1,1.68,.12,.161,61,18]],
 ['暖簾の奥',9,2,1,.97,
  [-1.42,4.45,1.72,-.949,.248,47,1.83],[-1.58,5.73,1.77,-1.401,.204,49,2.36],[-1.55,6.32,1.55,-1.634,.051,53,7.4]],
 ['水面をゆく',13,3,1,.77,
  [.84,50.43,1.88,1.29,-.139,49,7],[.91,53.27,1.91,1.02,-.132,49,10],[.975,56.69,1.75,.561,.014,59,14]],
 ['灯りがともる',12,4,1,.69,
  [.61,59.91,1.21,1.331,-.162,49,7],[.74,62.84,1.58,.931,.074,58,14],[.72,65.12,1.61,.423,.137,62,21]]
];
const reels=[otaruReel];
function reelStart(c){
 let [title,,day,weather,,p]=reels[c][0];
 return [title,routeNames[c],p[0],p[1],p[3],p[4],day,weather,p[5],'reel']
}
function reelPose(shot,u){
 let [,,,,,a,b,c]=shot;
 let f=opt.steady?.5:lerp(clamp(u),sm(u),.72),g=1-f;
 let pose=a.map((v,i)=>g*g*v+2*g*f*b[i]+f*f*c[i]);
 // Hold the foreground, then pull through it without a zoom.
 let frac=opt.steady?1:sm((u-.222)/.483);
 pose[6]=1/lerp(1/a[6],1/c[6],frac);
 return pose
}
function beginReel(){
 const t=town;
 t.reel={list:reels[cityId()],index:0,time:0,focus:{},blend:0};
 t.promenade=null;
 releaseMouse();stopInputs();
 mountShot(0);
}
function mountShot(index){
 const t=town,r=t.reel;
 if(index>=r.list.length){endReel();return}
 if(index>0&&!opt.steady)saveDissolve(r);
 r.index=index;r.time=0;
 let [title,,day,weather,,p]=r.list[index];
 // The same camera, atmosphere and towns continue to run between cuts.
 applyWindow(null,[title,routeNames[cityId()],p[0],p[1],p[3],p[4],day,weather,p[5]],true);
 if(!t.kyo){
  if(index===1)t.trainShift=10.84-elapsed;
  if(index===4)t.launchOffset=-1.76-elapsed
 }else if(index===2)t.riverOffset=6.32-elapsed;
 $('#scenicTitle').getAnimations().forEach(a=>a.cancel());
 setReelPose(t,r);reelDisplay(r)
}
function setReelPose(t,r){
 let shot=r.list[r.index];
 let p=reelPose(shot,r.time/shot[1]);
 let [x,z,h,yaw,pitch,fov,focus]=p;
 // A location for stepping off the rail must be a legal walking position.
 let blocked=t.blocks.some(([a,b,c,d])=>x>a-.266&&x<b+.266&&z>c-.266&&z<d+.266);
 if(!blocked){player.x=x;player.z=z}
 player.yaw=yaw;player.pitch=pitch;
 r.eye=v(x,pathLevel(x,z)+h,z);
 r.focus.distance=focus;r.focus.strength=opt.steady?0:shot[4];
 r.fov=t.frameWidth=fov;
 // Give oncoming walkers the same opportunity to step aside as on a free walk.
 const next=reelPose(shot,(r.time+.12)/shot[1]);
 t.vx=(next[0]-x)/.12;t.vz=(next[1]-z)/.12;
}
function advanceReel(dt){
 let t=town,r=t.reel;
 r.time+=dt;
 if(r.time>=r.list[r.index][1])return mountShot(r.index+1);
 r.blend=r.index&&!opt.steady?1-sm(r.time/1.12):0;
 setReelPose(t,r);reelDisplay(r)
}
function filmEye(t){
 let r=t.reel;
 t.self.group.visible=false;
 uniforms.treadL.value.y=uniforms.treadR.value.y=1000;
 camera.position.copy(r.eye);
 camera.fov=r.fov+(innerWidth<innerHeight?16:0);
 camera.rotation.set(player.pitch,-player.yaw,0,'YXZ')
}
function endReel(){
 if(!town?.reel)return;
 let t=town;
 t.settling=opt.steady?null:{eye:camera.position.clone(),fov:camera.fov,age:0};
 t.vx=t.vz=0;t.reel=null;reelDisplay(null);resetStride(t.self);
 if(peace&&!modal){
  let label=$('#scenicTitle');
  label.innerHTML='<small>'+routeNames[cityId()]+'</small><b>从这里开始散步</b><span>WASD 行走　·　点击街景转动视角　·　O 选景</span>';
  label.animate([{opacity:0},{opacity:1,offset:.14},{opacity:1,offset:.71},{opacity:0}],{duration:3600})
 }
 t.frameWidth=opt.fov;
 t.self.group.visible=true;
}
function settleEye(t,dt){
 if(!t.settling)return;
 let s=t.settling;
 s.age+=dt;
 let f=sm(s.age/.71);
 camera.position.lerp(s.eye,1-f);camera.fov=lerp(s.fov,camera.fov,f);
 if(f===1)t.settling=null
}
function saveDissolve(r){
 // One retained frame per city, no second copy of the scene or render loop.
 const shot=town.reelFrame??=document.createElement('canvas');
 shot.width=min(1680,world.width);shot.height=round(shot.width*world.height/world.width);
 shot.getContext('2d').drawImage(world,0,0,shot.width,shot.height);
 if(!town.reelTexture){
  town.reelTexture=new T.CanvasTexture(shot);
  town.reelTexture.generateMipmaps=false;town.reelTexture.minFilter=T.LinearFilter;
  texes.push(town.reelTexture)
 }
 town.reelTexture.needsUpdate=true;
 r.blend=1
}

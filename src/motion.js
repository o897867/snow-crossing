let body,hero,effects,lens,collect,flow,gameTime,locks=[],opt,holdingFocus=false;
const modes=['第一人称','跟随旅人','俯瞰'];
// Deterministic fixed-step movement, separate from variable-rate drawing.
class Motion{
 constructor(){
 this.vx=0;this.vz=0;this.speed=0;this.budget=0;this.shift=0;this.stopAt=0;
 }
 halt(){this.vx=this.vz=this.speed=this.budget=0}
 frame(dt){
 let moved=0;this.budget+=min(dt,.125);
 while(this.budget>=1/90&&flow.mode==='walk'){
  moved+=this.move(1/90);this.budget-=1/90;
 }
 return moved
 }
 move(dt){
 const p=player,s=p.z,oldX=p.x;
 let dx=0,dz=0;
 let forward=(keys.KeyW||keys.ArrowUp?1:0)-(keys.KeyS||keys.ArrowDown?1:0)-touch.y;
 let side=(keys.KeyD?1:0)-(keys.KeyA?1:0)+touch.x;
 p.yaw+=((keys.ArrowRight?1:0)-(keys.ArrowLeft?1:0))*dt*1.67;
 p.pitch=clamp(p.pitch+((keys.KeyR?1:0)-(keys.KeyX?1:0))*dt*1.15,-1.21,1.22);
 let speed=(keys.ShiftLeft||keys.ShiftRight)?5.54:2.87;
 if(holdingFocus)speed=1.41;
 if(autoWalk){
 let tz=min(40,s+4.25),tx=center(tz);
 let aim=atan2(tx-p.x,max(.2,tz-s)),pitch=atan2(height(tz)-height(s),4)*.67;
 if(!solved&&s>=12){pitch=D.puzzle==='fold'?.214:D.puzzle==='music'?.105:-.025;aim=D.puzzle==='fold'?atan2(D.offset-p.x,37-s):0}
 if(!pointer&&clock>lookUntil){
 p.yaw+=wrap(aim-p.yaw)*expEase(3.58,dt);p.pitch=lerp(p.pitch,pitch,expEase(3.05,dt))
 }
 let xx=center(s+.72);
 if(!solved&&s>11&&D.puzzle==='fold')xx=targetX*sm((s-11)/3);
 dx=clamp((xx-p.x)*4,-3.35,3.35);dz=2.34;
 if(inDock(s,p.x)){dz=0;dx=-2.54}
 if(!solved&&s>=14.49){
 dz=0;match+=dt;
 if(D.puzzle==='fold'&&match>1.12)unlock();
 if(D.puzzle==='rotate'&&match>.71){let k=[0,2,1].find(i=>turns[i]);if(k!==undefined)turn(k);else unlock();match=0}
 if(D.puzzle==='music'&&match>.53){strike(combo[progress]);match=0}
 }
 }else if(moveTo){
 let x=moveTo.x-p.x,z=moveTo.z-s,dist=hypot(x,z);
 if(dist<.075){moveTo=null;this.halt()}else{let k=min(speed/dist,7.5);dx=x*k;dz=z*k}
 }else{
 let m=speed/max(1,hypot(side,forward));
 let theta=lens.direction();
 dx=(sin(theta)*forward+cos(theta)*side)*m;dz=(cos(theta)*forward-sin(theta)*side)*m
 }
 if(index===3&&speedRun>0){
 if(autoWalk||forward<0||s>=35){speedRun=0;experience.group.visible=false;player.pitch=0;facePath()}
 else{speedRun=min(8.27,speedRun+dt*(s>=16?2.85:1.47));dx+=clamp((center(s+.64)-p.x)*.96,-2.6,2.6);dz=speedRun}
 }
 if(index===13&&experience.seen){if(autoWalk||abs(dx)+abs(dz)>.01)endWheel();dx=dz=0}
 let blend=expEase(speedRun?6.4:abs(dx)+abs(dz)>.02?10.9:17.7,dt);
 this.vx=lerp(this.vx,dx,blend);this.vz=lerp(this.vz,dz,blend);
 if(abs(this.vx)<.004)this.vx=0;if(abs(this.vz)<.004)this.vz=0;
 let ceiling=solved&&elapsed-reveal>2.22?42.4:15.27;
 let ns=clamp(s+this.vz*dt,-6.37,ceiling),nx=p.x+this.vx*dt;
 // Entering and leaving the pier only through the opening in the railing.
 if(inDock(s,p.x)&&nx>2.42)ns=clamp(ns,dockZ-.89,dockZ+.89);
 const bounds=roadBounds(ns);
 nx=clamp(nx,bounds[0],bounds[1]);
 for(let [x,z,r] of locks){
 let a=nx-x,b=ns-z,d=a*a+b*b;
 if(d<r*r&&d>0){d=sqrt(d);nx=x+r*a/d;ns=z+r*b/d}
 }
 p.z=clamp(ns,-6.37,ceiling);
 let [left,right]=roadBounds(p.z);p.x=clamp(nx,left,right);
 if(abs(p.z-s)<.00001)this.vz=0;if(abs(p.x-oldX)<.00001)this.vx=0;
 let dist=hypot(p.z-s,p.x-oldX);
 if(moveTo&&dist<.00018&&hypot(this.vx,this.vz)<.35){this.stopAt+=dt;if(this.stopAt>.24)moveTo=null}else this.stopAt=0;
 this.speed=dist/dt;running+=dist;
 if(p.z>=39.06&&abs(p.x-D.offset)<1.29)arrive();
 return dist
 }
}
function roadBounds(s){
 let cx=center(s),w=widthAt(s);
 if(s>=14.35&&s<=16)w=lerp(2.54,widthAt(16.05),sm((s-14.35)/1.65)*.87);
 if(s>34)w=lerp(widthAt(33.95),3.55,sm((s-34)/1.65));
 if(index===7)w=2.48;
 if(s<16&&D.puzzle==='fold')w=2.53;
 return [cx-w,dockDays.includes(index)&&abs(s-dockZ)<=.9?8.49:cx+w]
}
function inDock(s,x){return dockDays.includes(index)&&abs(s-dockZ)<1.16&&x>2.42}
function focusFov(){return innerWidth<innerHeight?77:opt.fov}
class CameraRig{
 constructor(){
 this.state=opt.view;this.weights=[0,0,0];this.weights[this.state]=1;
 this.yaw=player.yaw;this.pitch=player.pitch;this.focus=null;this.focusMix=0;this.near=0;this.run=0;this.dutch=0;
 this.zoom=0;this.boom=1;this.showMode()
 }
 showMode(){
 $('#view').title='切换视角 · C　当前为'+modes[this.state];$('#view').setAttribute('aria-label',$('#view').title);
 $('#viewname').textContent=modes[this.state];$('#view').dataset.mode=this.state
 }
 toggle(next=(this.state+1)%3){
 this.state=opt.view=next;this.effective=-1;this.showMode();persist();this.cancel();
 if(this.state!==0&&document.pointerLockElement)document.exitPointerLock();
 this.zoom=0;notifyUser(modes[next],1240)
 }
 direction(){return player.yaw}
 look(dx,dy){
 this.cancel();lookUntil=clock+3.4;
 let k=opt.sensitivity*(holdingFocus?.46:1);
 player.yaw+=dx*k;
 player.pitch=clamp(player.pitch+dy*k,-1.24,1.245)
 }
 cancel(){this.focus=null;focusUntil=0}
 focusPoint(x,y,z){
 this.focus={x,y,z,end:clock+1.56};
 lookUntil=clock+1.83
 }
 orient(dt){
 let p=player,s=p.z;
 if(clock<focusUntil&&!pointer){
 let d=min(40,s+6),x=inDock(s,p.x)?0:center(d),z=inDock(s,p.x)?dockZ:d;
 p.yaw+=wrap(atan2(x-p.x,z-s)-p.yaw)*expEase(6,dt);p.pitch=lerp(p.pitch,.01,expEase(6,dt))
 }
 if(this.focus&&clock<this.focus.end&&!pointer){
 let {x,y,z}=this.focus;
 p.yaw+=wrap(atan2(x-p.x,z-s)-p.yaw)*expEase(4.96,dt);
 p.pitch=lerp(p.pitch,atan2(y-height(s)-1.57,hypot(x-p.x,z-s)),expEase(4.51,dt))
 }
 let lag=opt.steady||this.state===0?1:expEase(holdingFocus?16:27,dt);
 this.yaw+=wrap(p.yaw-this.yaw)*lag;this.pitch=lerp(this.pitch,p.pitch,lag);
 }
 place(dt){
 const p=player,s=p.z,y=height(s),t=elapsed,motion=opt.steady?0:1;
 this.orient(dt);
 let nearFold=!solved&&D.puzzle==='fold'&&s>11.4;
 let target=(nearFold||speedRun>0||index===13&&experience.seen||index===4&&experience.seen||index===5&&experience.seen&&elapsed-actionTime<6)?0:this.state;
 if(target!==this.effective){this.effective=target;$('#viewname').textContent=modes[target]}
 let alpha=expEase(opt.steady?17:5.8,dt);
 this.weights=this.weights.map((a,i)=>lerp(a,+(i===target),alpha));
 let [a,b,c]=this.weights,phase=hero.phase;
 this.run=lerp(this.run,sm((body.speed-3)/2.9),expEase(4.45,dt));
 this.dutch=lerp(this.dutch,clamp((cos(this.yaw)*body.vx-sin(this.yaw)*body.vz)*.0034,-.036,.036),expEase(6,dt));
 this.focusMix=lerp(this.focusMix,+holdingFocus,expEase(10,dt));
 let move=clamp(hero.speed/2.5)*(speedRun?.125:1);
 let sw=.016*sin(phase)*move*motion,drift=motion*(.02*-cos(2*phase)*move+.004*sin(t*1.97))*(1-this.focusMix);
 let first=v(p.x+sw*cos(this.yaw),y+1.611-cameraDip+drift,s-sw*sin(this.yaw));
 let pitch=this.pitch,yaw=this.yaw;
 let shoulder=clamp(pitch*.78-.21,-1.08,.349),over=clamp(pitch*.44-.865,-1.28,-.431);
 let back=4.28+this.zoom;
 const pivot=v(p.x,y+1.53,s);
 let follower=v(p.x-back*sin(yaw)*cos(shoulder)+.32*cos(yaw),y+1.53-back*sin(shoulder),s-back*cos(yaw)*cos(shoulder)-.32*sin(yaw));
 // Contract the camera arm before hitting a facade, lamp or tree. Let it extend gradually.
 let bdx=follower.x-p.x,bdz=-follower.z-s,dd=bdx*bdx+bdz*bdz;
 let safe=1;
 if(s<18&&index!==3){
  let left=[0,6,9].includes(index)?-2.38:-2.86,right=[0,10,12,14,6,13].includes(index)?18:2.84;
  if(index===12||index===13||index===15)left=-19;
  if(bdx<-.003&&p.x>=left-.36)safe=min(safe,(left-p.x)/bdx);
  if(bdx>.003&&p.x<=right+.36)safe=min(safe,(right-p.x)/bdx);
 }
 if(s>18&&s<35&&index===9){
  if(abs(bdx)>.01)safe=min(safe,(3.04-abs(p.x-center(s)))/abs(bdx))
 }
 for(let [x,z,r] of locks){
  let px=x-p.x,pz=z-s,k=(bdx*px+bdz*pz)/max(.01,dd),gap=px*px+pz*pz-k*k*dd;
  let radius=r+.26;
  if(k>.093&&k<1.17&&gap<radius*radius){
   let collision=k-sqrt(max(0,radius*radius-gap)/dd);
   safe=min(safe,lerp(clamp(collision),1,sm((sqrt(max(0,gap))-r)/.26)))
  }
 }
 safe=clamp(safe,.024,1);
 this.boom=lerp(this.boom,safe,expEase(safe<this.boom?19:4.1,dt));
 follower.lerp(pivot,1-this.boom);
 // When the boom cannot clear the shoulder, finish the transition at eye level.
 let room=sm((this.boom*back-1.55)/1.25);
 if(room<1){follower.lerp(first,1-room);shoulder=lerp(pitch,shoulder,room)}
 let iso=v(p.x-(14.51+this.zoom)*sin(yaw)*cos(over),y+.69-(14.51+this.zoom)*sin(over),s-(14.51+this.zoom)*cos(yaw)*cos(over)+1.47);
 camera.position.copy(first).multiplyScalar(a).addScaledVector(follower,b).addScaledVector(iso,c);
 let cp=pitch*a+shoulder*b+over*c;
 // Keep the camera above the path and water even when orbiting low.
 let limit=height(-camera.position.z)+.29;
 if(camera.position.y<limit){camera.position.y=limit;cp=min(cp,atan2(pivot.y-limit,hypot(pivot.x-camera.position.x,pivot.z-camera.position.z)))}
 camera.rotation.set(cp,-yaw,a*motion*(this.dutch+sw*.25)*(1-this.focusMix),'YXZ');
 let fov=a*focusFov()+b*lerp(focusFov(),53,room)+c*(innerWidth<innerHeight?48:38)+motion*this.run*4.62-this.focusMix*(a*26+b*14+c*9);
 
 if(flow.mode==='intro')fov=flow.opening(fov);
 if(flow.mode==='outro')fov=flow.departure(fov);
 if(index===13&&experience?.seen)wheelRide();
 if(opt.steady&&flow.mode==='walk')this.dutch=0;
 if(abs(camera.fov-fov)>.001){camera.fov=fov;camera.updateProjectionMatrix()}
 let distance=camera.position.distanceTo(pivot);
 hero.root.visible=distance>1.17&&!(index===13&&experience.seen)&&!(a>.98&&flow.mode==='walk');
 hero.shadow.visible=hero.root.visible||a>.95;
 uniforms.roof.value=(c>.23&&[4,7,15].includes(index))?1:0;uniforms.playerEye.value.copy(pivot);uniforms.cut.value=hero.root.visible?sm((distance-3.12)/4.41):0;
 camera.updateMatrixWorld()
 }
}
function stepFrame(dt){
 elapsed+=dt;
 if(elapsed>flashUntil)flashKey=-1;
 let moved=flow.mode==='walk'?body.frame(dt):0;
 if(flow.mode!=='walk')body.halt();
 for(let j=0;j<3;j++)angles[j]=lerp(angles[j],turns[j],expEase(6.9,dt));
 stepMoment(dt,moved>.002);score(clock,false);
 updateBridge(elapsed,dt);hero.update(dt,moved);collect.update(dt);effects.update(dt);
 if(flow.mode==='walk')updateUI(dt);
 lens.place(dt);
 let mix=styleMode===0?.19+.81*sm((player.z-10)/6)*(1-sm((player.z-34)/6)):styleMode===1?1:0;
 uniforms.brush.value=lerp(uniforms.brush.value,mix,expEase(3,dt));
 render3D(elapsed);flow.finishFrame();
}

// The walking lens can change focus, never yaw, pitch or zoom.
// Work in optical power so the apparent speed of a pull is even at arm's length.
function talkPartner(t,spot){
 if(!spot||!Number.isFinite(spot.x)||t.seat)return;
 return t.actors.find(a=>a.root.visible&&(spot.human?spot.id===a.id:
  a.indoor&&hypot(spot.x-a.root.position.x,spot.z+a.root.position.z)<.67))
}
function eyeLine(actor,to){
 // Head origin is inside the skull. Focus on the skin, not the joint.
 return actor.head.localToWorld(to.set(0,.007,-.103))
}
function nearSubject(t,f,partner){
 const p=camera.position,ray=camera.getWorldDirection(f.ray),target=f.point;
 let key=null,depth=0,best=1;
 const candidate=(id,limit,bias)=>{
  target.sub(p);
  let z=target.dot(ray);
  if(z<.32||z>3.46)return;
  let offset=sqrt(max(0,target.lengthSq()-z*z));
  let zone=limit+z*.125;
  let score=offset/zone+z*.076+bias-(id===f.id?.17:0);
  if(score<best){key=id;depth=z;best=score}
 };
 if(partner){
  eyeLine(partner,target).sub(p);
  return [partner,clamp(target.dot(ray),.41,4.27)]
 }
 // A window is a fallback. Only override it for a face the player is
 // looking straight at. The depth pass sees the actual bars and panels.
 let pane=Infinity;
 if(abs(ray.x)>.16){
  for(let a of t.sashes||[]){
   const z=(a.x-p.x)/ray.x;
   if(z<=.23||z>3.2)continue;
   const h=p.y+ray.y*z,side=abs(p.z+ray.z*z+a.z);
   if(side>1.41||h<.63||h>2.18||a.open&&side<.68)continue;
   if(z<pane){pane=z;depth=z;key=a;best=.69}
  }
 }
 for(let plaque of t.shopSigns||[]){
  if(plaque.position.distanceToSquared(p)>36)continue;
  // The plaque is off-centre. When both leaves are closed the join and
  // the brass handles form a second natural target on the same plane.
  plaque.localToWorld(target.set(0,-.222,0));
  candidate(plaque,.216,.022);
  if(abs(plaque.parent.position.z)<.104){
   plaque.localToWorld(target.set(0,-.281,.517));
   candidate(plaque,.264,.032)
  }
 }
 for(let a of t.actors){
  if(!a.root.visible||a.root.position.distanceToSquared(p)>18)continue;
  eyeLine(a,target);
  const through=target.distanceToSquared(p)>(pane+.22)**2;
  candidate(a,through?.046:.18,through?.181:-.037)
 }
 return [key,depth]
}
function walkingFocus(t,dt,speaking){
 const r=t.self,p=player;
 if(!opt.autofocus||opt.low||opt.steady||t.reel||t.shot||t.event||t.food||t.mount||t.ride||t.promenade||!r){
  t.focal=null;return
 }
 let f=t.focal??={id:null,pending:null,wait:0,diopter:0,strength:0,distance:0,
  pitch:p.pitch,yaw:p.yaw,ray:xyz(),point:xyz()};
 let spin=hypot(p.pitch-f.pitch,wrap(p.yaw-f.yaw))/max(.001,dt);
 f.pitch=p.pitch;f.yaw=p.yaw;f.dt=dt;
 let partner=speaking?talkPartner(t,t.focus||t.target):null;
 const still=!holdingFocus&&t.zoom<.024&&spin<.64&&abs(r.turn)<.51&&r.speed<.68;
 let [id,d]=(partner||still&&!speaking)?nearSubject(t,f,partner):[null,0];
 if(id!==f.pending){f.wait=0;f.pending=id}
 f.wait+=dt;
 if(id&&(id===f.id||partner||f.wait>.185)){
  if(!f.id&&f.strength<.027)f.diopter=1/d;
  f.id=id;
  f.diopter=lerp(f.diopter,1/d,expEase(8.9,dt));
 }else if(!still||f.wait>.133)f.id=null;
 // During a quick pan, drop blur before the subject crosses the frame.
 const goal=f.id?(partner ? .868 : f.id.head ? .713 : .587):0;
 f.strength=lerp(f.strength,goal,expEase(goal>f.strength?5.48:spin>1?28:14,dt));
 if(f.id)f.retiring=f.id;
 else if(f.strength<.001)f.retiring=null;
 f.distance=1/max(.18,f.diopter)
}

// Two time scales separate the momentum of the torso from the eyes.
// Work in world space so that a quick look over the shoulder never steers the feet.
function carryStride(r,dt,ground,still){
 const m=r.inertia??={x:player.x,z:player.z,fastX:0,fastZ:0,slowX:0,slowZ:0,base:ground,lift:ground};
 let x=player.x,z=player.z;
 if(dt>0){
  let quick=expEase(19,dt),slow=expEase(5.9,dt);
  m.fastX+=quick*(clamp((x-m.x)/dt,-5,5)-m.fastX);
  m.fastZ+=quick*(clamp((z-m.z)/dt,-5,5)-m.fastZ);
  m.slowX+=slow*(m.fastX-m.slowX);m.slowZ+=slow*(m.fastZ-m.slowZ);
  m.lift=lerp(m.lift,ground,expEase(14,dt));
  m.base=lerp(m.base,m.lift,expEase(8,dt));
 }
 m.x=x;m.z=z;
 let s=sin(player.yaw),c=cos(player.yaw),dx=m.slowX-m.fastX,dz=m.slowZ-m.fastZ;
 let forward=clamp(dx*s+dz*c,-2,2),side=clamp(dx*c-dz*s,-2,2);
 let climb=clamp(m.lift-m.base,-.12,.12);
 let weight=still*(1-town.sit)*(1-r.lean)*(town.food?0:1);
 // Keep changes below a degree. The reticle and the actual look vector stay coupled.
 return {x:dx*.009*weight,z:dz*.009*weight,
  y:weight*(-.29*climb-.006*abs(forward)),
  tilt:weight*(.057*climb-.0045*forward),
  bank:weight*(.0052*side-.0027*(m.fastX*c-m.fastZ*s))};
}

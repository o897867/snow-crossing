// Solve in torso coordinates. Grip points are measured on real objects. The foot
// in contact retreats by exactly one travelled step before the next swing starts.
function reachTwo(anchor,target,pole,joint,end,lenA,lenB){
 let elbow=bendJoint(anchor,target,pole,lenA,lenB);
 let down=xyz(0,-1,0);
 joint.quaternion.setFromUnitVectors(down,elbow.clone().sub(anchor).normalize());
 let dest=target.clone().sub(elbow).normalize().applyQuaternion(joint.quaternion.clone().invert());
 end.quaternion.setFromUnitVectors(down,dest)
}
function walkingPose(torso,limbs,r,phase,speed,umbrella,dist){
 if(dist>16&&!r.camera)return;
 let root=torso.parent,scale=root.scale.y;
 let inv=torso.quaternion.clone().invert();
 for(let {arm,elbow,d,leg,knee,foot} of limbs){
  if(r.camera){
   let goal=xyz(d*.075,-.009,.008).applyQuaternion(r.camera.quaternion).add(r.camera.position);
   reachTwo(arm.position,goal,xyz(.58*d,-1,.01),arm,elbow,.284,.301)
  }else if(umbrella?.visible&&d>0){
   let goal=xyz(.244,1.106,-.32).applyQuaternion(umbrella.quaternion).sub(torso.position).applyQuaternion(inv);
   reachTwo(arm.position,goal,xyz(.49,-1,.31),arm,elbow,.284,.293)
  }
  let loop=(phase/tau+(d<0?.5:0))%1,u=loop*2;
  let swing=u>1,step=PI/(r.robe?7.81:5.61)/scale;
  let advance=(swing?sm(u-1)-.5:.5-u)*step*speed+.023*d*(1.-speed);
  let rise=swing?sin((u-1)*PI)*speed:0;
  let dx=.091*d,ankle=xyz(dx,.081+rise*(r.robe?.04:.105),-advance);
  if(speed>.02&&(town.kyo||root.position.x< -101)){
   let v=ankle.clone().multiplyScalar(scale).applyQuaternion(root.quaternion).add(root.position);
   ankle.y+=clamp(((town.kyo?kHeight(v.x,-v.z):westY(v.x))-root.position.y+.014)/scale,-.13,.129)
  }
  if(!town.kyo&&speed>.56&&!swing&&u<.159&&dist<13&&!opt.low){
   let step=ankle.clone().multiplyScalar(scale).applyQuaternion(root.quaternion).add(root.position);
   winterTread(r,d,step,-root.rotation.y)
  }
  if(town.kyo&&town.wet>.3&&!opt.low&&dist<7&&!r.indoor&&speed>.41&&!swing&&u<.161&&r.rainFoot!==d){
   r.rainFoot=d;
   const spot=ankle.clone().multiplyScalar(scale).applyQuaternion(root.quaternion).add(root.position);
   if(streetSurface(spot.x,-spot.z)==='wet'&&kInside(spot.x,-spot.z)<0)
    town.impacts.step(spot.x,-spot.z,-root.rotation.y,1.43,'wet',d,true)
  }
  let goal=ankle.sub(torso.position).applyQuaternion(inv);
  reachTwo(leg.position,goal,xyz(d*.19,0,-1),leg,knee,.381,.377);
  let roll=rise*(.21-.49*(u-1)),heel=xyz(0,1,0);
  foot.quaternion.copy(torso.quaternion).multiply(leg.quaternion).multiply(knee.quaternion).invert();
  foot.quaternion.multiply(new T.Quaternion().setFromAxisAngle(heel,-d*.091));
  foot.rotateX(roll)
 }
}
// Frustum check before an expensive reflection. Keep the pass near the river and
// shoreline. Behind a storefront, no fragment of canal can appear in the frame.
function waterInFrame(){
 if(!town)return true;
 let t=town,x=player.x,z=player.z;
 if(!nearRiver())return false;
 if(t.ride||t.mount||camera.position.y>3.8)return true;
 if(!t.kyo&&(z< -4||z>84||x< -70))return true;
 if(t.kyo&&(z>26||z< -7))return true;
 camera.updateMatrixWorld();
 let f=new T.Frustum().setFromProjectionMatrix(new T.Matrix4().multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse));
 let x1=t.kyo?-13:3.15,x2=t.kyo?-4.94:13.3;
 if(t.kyo&&x>4.291&&z> -3&&z<16.6)return false;
 return f.intersectsBox(new T.Box3(xyz(x1,waterY-.21,-98),xyz(x2,waterY+.24,22)))
}
// The apex of the bent knee can move farther forward than the foot. Compute this
// after solving both legs. Keep coat vertices outside a tapered trouser envelope.
function clearKnees(r,limbs,dist){
 if(dist>16)return;
 let inv=r.skirt.quaternion.clone().invert(),hem=r.edgeMesh.geometry.attributes.position;
 let A=hem.array;
 for(let {leg,knee,foot,d} of limbs){
  let a=leg.position.clone().applyQuaternion(inv);
  let b=knee.position.clone().applyQuaternion(leg.quaternion).applyQuaternion(inv).add(a);
  let end=foot.position.clone().applyQuaternion(knee.quaternion).applyQuaternion(leg.quaternion).applyQuaternion(inv).add(b);
  for(let i=0;i<A.length;i+=3){
   let x=A[i],y=A[i+1],z=A[i+2];
   if(y>.015||x*d<-.031)continue;
   let from=y>b.y?a:b,to=y>b.y?b:end;
   let t=clamp((from.y-y)/max(.021,from.y-to.y));
   let u=lerp(from.x,to.x,t),v=lerp(from.z,to.z,t),R=r.robe?.115:.112-.027*clamp(-y/.38);
   let dx=(x-u)/R;
   if(abs(dx)>=1.)continue;
   let extent=R*sqrt(1-dx*dx);
   if(r.stitch[i+2]<0)A[i+2]=min(z,v-extent-.017);
   else A[i+2]=max(z,v+extent+.013)
  }
 }
}


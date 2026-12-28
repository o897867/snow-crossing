// A glance anticipates the hand, the wrist arrives last, the arm drops first.
// Blend with the current gait each frame, preserving the existing prop grips.
function passingGesture(r,t,dt,head,torso,limbs,speed,hello,dist,indoor,umbrella,talking){
 if(r.camera||r.cup||dist>13)return;
 const k=r.id,u=(t+(k*7.71)%11)%(10.7+(k%6)*1.68);
 const open=sm(u/.74)*(1-sm((u-1.68)/.96));
 const busy=umbrella?.visible||talking||hello>.02;
 const goal=busy?0:open*sm((13-dist)/3.5);
 r.gesture=lerp(r.gesture||0,goal,expEase(busy?14:9,dt));
 let weight=r.gesture;
 if(weight<.001)return;
 const hair=!indoor&&town.kyo&&k%3!==1;
 const side=r.purchase?1:k%2?1:-1;
 const target=indoor?xyz(.053*side,.205+.037*cos(u*6),-.349):
  hair?xyz(side*.145,.625+.017*sin(u*5),-.021-.078*cos(u*2.41)):
  xyz(side*(.066+.026*sin(6*u)),.428+.026*cos(5*u),-.168);
 // Handle serving, tucking hair behind an ear and drawing a scarf closed.
 let hand=limbs.find(o=>o.d===side);
 if(!hand)return;
 const {arm,elbow}=hand;
 let upper=arm.quaternion.clone(),lower=elbow.quaternion.clone();
 reachTwo(arm.position,target,xyz(side*(hair?1.22:.75),-1,-.22),arm,elbow,.284,.293);
 arm.quaternion.slerp(upper,1-weight);elbow.quaternion.slerp(lower,1-weight);
 head.rotation.z+=side*weight*(hair?.116:.042);
 head.rotation.x-=weight*(indoor?.24:hair?.075:.118);
 torso.rotation.y-=side*.062*weight*(1-speed*.6)
}

function streetSurface(x,z){
 if(town.room>=0)return 'boards';
 if(town.kyo){
  if(x<-4&&x>-13&&z>40||z>103&&z<126&&x>14&&x<36)return 'boards';
  if(x< -13&&x> -21.1&&z>46&&z<156)return town.wet>.3?'wet':'paving';
  if(x< -12||z>155&&x<0)return 'earth';
  return town.wet>.3?'wet':'paving'
 }
 if(x>3&&x<13.26&&z<84||z>=201&&z<218)return 'boards';
 if(x< -77&&abs(z-84)<3.82)return 'paving';
 if(x< -68&&x> -112&&z<60||z< -22.94)return 'paving';
 return 'snow'
}
function pathLevel(x,z){
 if(!town.kyo)return westY(x)+(town.room>=0?.034:.027);
 return kHeight(x,z)+(town.room>=0?.034:.02)
}
function resetStride(r){
 r.lastX=player.x;r.lastZ=player.z;r.lastYaw=player.yaw;r.angle=player.yaw;
 r.pace=0;r.speed=r.swing=r.roll=r.turn=r.dip=0;r.touch=0;r.squat=0;r.post=null;
 r.inertia=null;r.cycle=0;r.home=null;r.ground=pathLevel(player.x,player.z);
 for(let l of r.limbs)l.pin=null
}
function startFirstPerson(){
 let t=town;
 t.travelerCloth=travelFabric();
 let group=attachTo(scene);group.userData.dynamic=true;
 let r=t.self={group,limbs:[],jacket:winterCoat(group),drink:hotCup(group,t.kyo),umbrella:paperCanopy(group),up:0,spread:0,heatAt:-20,drinkAt:-20,manual:false,parasol:false,drinking:false,zone:0,wind:0};
 for(let s of [-1,1]){
  let arm=clothJoint(group,2),wrist=clothJoint(group,3),hand=attachTo(group);
  let mitten=knittedHand(hand,s),palm=knittedHand(hand,s,true);
  let thigh=clothJoint(group,0),calf=clothJoint(group,1),boot=walkingBoot(group,s);
  r.limbs.push({s,arm,wrist,hand,mitten,palm,thigh,calf,boot})
 }
 resetStride(r);r.breath=[];
 for(let j=0;j<5;j++){
  let m=new T.Sprite(new T.SpriteMaterial({color:0xf4eeec,transparent:true,map:unit,depthWrite:false,opacity:.1}));
  group.add(m);r.breath.push(m)
 }
 return r
}
function walkRhythm(t,dt,r,amount,pace){
 let p=player;
 let run=sm((r.speed-2.12)/2.54),tread=lerp(.639,.959,run)-r.squat*.203;
 let prev=r.pace;
 if(amount>.00015&&!t.mount&&!t.seat&&!t.ride)r.pace+=amount/tread;
 r.swing=lerp(r.swing,clamp(1.3*pace),expEase(10,dt));
 let phi=(r.pace%1),side=floor(r.pace)%2?1:-1;
 let contact=floor(prev)!==floor(r.pace);
 let pos=r.group.position;
 let course=atan2(t.vx,t.vz),move=amount>.0001;
 for(let f of r.limbs){
  const s=f.s;
  let rest=xyz(.143*s,0,s*.049-.085).applyAxisAngle(xyz(0,1,0),-r.angle).add(pos);
  let dest=rest.clone().add(v(.46*tread*sin(course)*r.swing,0,.46*tread*cos(course)*r.swing));
  let height=0;
  if(!f.pin){
   f.pin=rest.clone();f.takeoff=rest.clone()
  }
  if(contact){
   if(side===s){
    f.pin.copy(dest);f.pin.y=pathLevel(f.pin.x,-f.pin.z);
    if(move&&t.sit<.15)stepImpact(f,r)
   }else f.takeoff.copy(f.pin)
  }
  if(s!==side&&move){
   let k=sm(phi);
   f.pin.copy(f.takeoff).lerp(dest,k);
   height=sin(phi*PI)*(.092+run*.067)*r.swing
  }
  if(!move||r.swing<.45||t.sit>.01||rest.distanceTo(f.pin)>.84){
   f.pin.lerp(rest,expEase(t.sit>.02?28:11,dt));f.takeoff.copy(f.pin)
  }
  let local=f.pin.clone().sub(pos).applyAxisAngle(xyz(0,1,0),r.angle);
  local.y=clamp(pathLevel(f.pin.x,-f.pin.z)-pos.y,-.18,.21)+height;
  if(t.sit>0)local.lerp(xyz(.153*s,.006,-.423),t.sit);
  f.boot.position.copy(local);f.boot.rotation.set(-height*1.44+.081*run*pace,-s*.105,.018*s);
  let hip=xyz(.112*s,r.hip+.004*cos(r.pace*PI)*s,-.006),heel=local.clone().add(xyz(0,.14,0));
  let knee=bendJoint(hip,heel,xyz(s*.08,.29,-1),.407,.394);
  between(f.thigh,knee,hip);between(f.calf,heel,knee);
  let u=uniforms[s<0?'treadL':'treadR'];u.value.copy(f.pin);u.value.y=pos.y+local.y
 }
}
function stepImpact(f,r){
 let p=player,t=town,spot=f.pin,x=spot.x,z=-spot.z,side=f.s;
 let kind=streetSurface(x,z);
 r.dip=.011;impactAudio(kind,side,r.speed);
 t.impacts?.step(x,z,r.angle,r.speed,kind,side);
 if(kind==='snow'&&t.powder&&reliefAtlas&&!opt.low){
  t.powder.press(x,z,r.angle+side*.087);return
 }
 if(kind==='snow'&&t.smudges.length){
  let o=t.smudges[t.foot++%t.smudges.length];
  o.mesh.visible=true;o.start=elapsed;
  o.mesh.position.copy(v(x,westY(x)+.046,z));o.mesh.rotation.set(-PI/2,-r.angle-side*.087,0,'YXZ')
 }
 if(x< -101&&x> -155&&kind==='snow')t.smudges[(t.foot-1)%t.smudges.length]?.mesh.quaternion.premultiply(new T.Quaternion().setFromAxisAngle(xyz(0,0,1),-.217));
 if(t.kyo&&kind==='wet'&&(opt.low||!t.waterFilm))makeRipple(x,z)
}
function naturalView(dt,speaking=false){
 if(town.reel)return filmEye(town);
 let t=town,r=t.self||startFirstPerson(),p=player,g=r.group;
 let dist=hypot(p.x-r.lastX,p.z-r.lastZ);
 if(dist>max(.91,dt*10)||t.ride||t.mount){resetStride(r);dist=0}
 let yaw=wrap(p.yaw-r.lastYaw),eyeFollow=wrap(p.yaw-r.angle);
 r.angle=wrap(r.angle+eyeFollow-clamp(eyeFollow,-.52,.52)*(1-expEase(t.seat?6:12,dt)));
 r.turn=lerp(r.turn,clamp(yaw/max(.016,dt),-3.4,3.4),expEase(10,dt));
 r.lastX=p.x;r.lastZ=p.z;r.lastYaw=p.yaw;
 let rail=closestRail();
 if(!rail||dist>.007||keys.KeyQ)r.holdRail=false;
 if(rail)r.edge=rail;
 r.lean=lerp(r.lean||0,r.holdRail?1:0,expEase(5.7,dt));
 let rest=r.lean;
 let squat=!!keys.KeyQ&&!t.food&&!t.ride&&!t.event&&!t.mount&&!t.seat&&!t.shot;
 r.squat=lerp(r.squat,+squat,expEase(8.2,dt));let q=r.squat;
 r.speed=lerp(r.speed,dist/max(.001,dt),expEase(12,dt));
 let walk=clamp(r.speed/1.46),run=sm((r.speed-2.1)/2.47),ground=pathLevel(p.x,p.z);
 r.ground=dt&&abs(ground-r.ground)<.7?lerp(r.ground,ground,expEase(19,dt)):ground;
 if(t.seat)r.home=t.seat;
 let sitting=t.sit,where=r.home||p;
 g.position.copy(v(lerp(p.x,where.x,sitting),r.ground,lerp(p.z,where.z,sitting)));
 g.rotation.y=-r.angle;
 if(r.edge&&rest>.001){
  let pull=clamp(.558-r.edge.d,-.08,.283)*rest;
  g.position.x-=sin(r.edge.face)*pull;g.position.z+=cos(r.edge.face)*pull;r.edge.pull=pull
 }
 g.visible=!(t.mount||t.ride||speaking||t.event||t.shot);
 uniforms.warmth.value=r.zone=lerp(r.zone,t.room>=0?1:0,expEase(3.9,dt));
 if(!g.visible){
  uniforms.treadL.value.y=uniforms.treadR.value.y=1000;
  return
 }
 let rhythm=r.pace*PI,sw=sin(rhythm),tip=cos(rhythm),bounce=sin(2*rhythm-1.01),time=elapsed;
 r.hip=.904-.268*rest-.381*sitting-.395*q+.021*bounce*walk;
 walkRhythm(t,dt,r,dist,walk);
 let still=opt.steady||t.mount||t.ride?0:(1.-t.zoom*.92);
 let breathing=.0047*sin(time*1.64)+.00115*sin(time*3.28);
 let sway=walk*(.022+.013*run)*sw;
 let center=xyz(sway*.41,r.hip+breathing,-.039*q);
 r.jacket.position.copy(center);r.jacket.scale.y=1.-.073*sitting-.139*rest;r.jacket.rotation.set(-.018-.091*rest-.023*q-.053*run+.107*sm(-p.pitch/.95),.068*sw*walk,.026*sw*walk);
 let facing=wrap(p.yaw-r.angle);
 let down=sm((-p.pitch-.05)/1.45);
 r.dip*=Math.exp(-16*dt);
 let above=1.597-.328*rest-.381*sitting-.455*q;
 let height=above+(breathing+bounce*walk*(.015+.013*run)-r.dip)*still;
 let lateral=sway*still;
 let lookAhead=.133+.155*down+.043*q-.023*sitting-.107*rest;
 if(lookAhead>.223){
  let px=p.x+lookAhead*sin(r.angle),pz=p.z+lookAhead*cos(r.angle);
  if(t.blocks.some(([a,b,c,d])=>px>a-.074&&px<b+.074&&pz>c-.074&&pz<d+.074))lookAhead=.195
 }
 let lean=xyz(lateral+sin(facing)*.036,height,-lookAhead).applyAxisAngle(xyz(0,1,0),-r.angle);
 let carry=carryStride(r,dt,ground,still);
 lean.x+=carry.x;lean.z-=carry.z;lean.y+=carry.y;
 camera.position.copy(g.position).add(lean);
 let strideRoll=(.0056*sw*walk-.0039*r.turn)*still;
 let dining=t.food?sm((elapsed-t.food.start)/.6)*(1-sm((elapsed-t.food.start-2.723)/.624)):0;
 camera.rotation.set(carry.tilt+lerp(p.pitch,-.317,dining*.757*still)+still*(.0026*walk*bounce+.00087*sin(time*1.64)),-p.yaw,strideRoll+carry.bank,'YXZ');
 camera.fov+=run*2.6*still*(1-t.zoom);
 settleEye(t,dt);
 firstPersonHands(t,r,center,dt,sw,walk,run,above);
 let cycle=(time*.248+.7)%1;
 for(let i=0;i<r.breath.length;i++){
  let o=r.breath[i],u=cycle-i*.026;
  o.visible=!t.kyo&&!opt.low&&t.room<0&&u>0&&u<.43;
  if(o.visible){
   let scale=.109+u*.69;
   o.position.set(u*.105+.037*sin(i*2.14),height-.114+u*.322,-.219-u*.92);
   o.scale.set(scale*1.57,scale,scale);o.material.opacity=.143*sin(PI*u/.43)
  }
 }
}
function firstPersonHands(t,r,center,dt,swing,walk,run,above){
 let now=elapsed,heat=now-r.heatAt,h=sm(heat/.61)*(1-sm((heat-2.19)/.75));
 let sipAge=now-r.drinkAt,sip=sm(sipAge/.91)*(1-sm((sipAge-1.35)/.94));
 if(r.drinking&&r.drinkAt>=0&&sipAge>1.01&&!r.sipped){handleSound('sip');r.sipped=true}
 if(!r.manual&&t.kyo)r.parasol=!!t.f.rain;
 r.touch=max(0,r.touch-dt);
 let touch=r.touch>0?sin(PI*r.touch/.79):0;
 let porch=(t.kyo?kStores:shops).some(q=>(player.x-q.x)*q.s<1.54&&(player.x-q.x)*q.s>-.9&&abs(player.z-q.z)<1.09);
 r.spread=lerp(r.spread,+(r.parasol&&!holdingFocus&&t.room<0&&!t.seat&&!t.food&&!h&&!touch&&!porch&&!r.holdRail),expEase(porch?12:6,dt));
 r.up=lerp(r.up,+(r.drinking&&!holdingFocus&&!r.holdRail&&!h&&!(now-r.reachAt<1.06)),expEase(t.seat?4.6:7.13,dt));
 let spread=r.spread,toCup=r.up,umbrella=r.umbrella,drink=r.drink;
 let bites=t.food?tastePose(t,above):null;
 let sway=.019*swing*walk,tilt=clamp(player.pitch,-.84,.47);
 let shaft=xyz(.238+sway,above-.233+.089*tilt+.012*cos(now*1.49),-.513);
 shaft.x+=.74*(1.-spread);shaft.y-=.63*(1.-spread);
 umbrella.grip.position.copy(shaft);umbrella.grip.visible=spread>.105;
 umbrella.grip.rotation.set(.174+.022*sin(now*1.301)+.04*walk*swing,0,.261+.04*r.turn-.87*(1.-spread));
 umbrella.crown.scale.set(spread,1,spread);
 animateCanopy(umbrella,now,t.wet||t.snowfall);
 let left=xyz(-.148+sway,above-.207+.166*tilt+.077*t.sit+.011*sin(now*1.7),-.532);
 left.y-=.515*(1.-toCup);
 left.lerp(xyz(-.014,above-.117,-.258),sip);
 let atTable=t.seat&&t.sit>.12&&t.tableware?.find(item=>item.id===t.room);
 if(atTable){
  let saucer=v(atTable.x,atTable.y,atTable.z).sub(r.group.position).applyAxisAngle(xyz(0,1,0),r.angle);
  let u=sm((toCup-.011)/.97);
  left.lerp(saucer,1-u);left.y+=sin(u*PI)*.073
 }
 drink.bowl.visible=!t.food&&(!!atTable||toCup>.1);drink.bowl.position.copy(left);
 drink.bowl.rotation.set((.078+.458*sip+.026*walk*swing)*toCup,0,(-.051+.013*r.turn)*toCup);
 if(drink.bowl.visible)animateDrink(drink,now,sip);
 for(let f of r.limbs){
  let s=f.s;
  let shoulder=center.clone().add(xyz(.211*s,.404,-.034-.064*run));
  let hand=xyz(s*(.271+.021*walk),r.hip-.201+.051*walk+.144*run,-.117+s*.247*walk*swing-.186*run);
  hand.lerp(xyz(s*.181,r.hip+.157,-.391),t.sit);
  let angle=1.24-.26*walk*swing*s-.35*run-.69*t.sit,roll=.119*s;
  let held=s>0?spread:toCup;
  if(held>.001){
   let target=s>0?shaft:left.clone().add(xyz(-.091,-.026,.022));
   hand.lerp(target,sm(held*(atTable?2.33:1.8)));angle=lerp(angle,s>0?.166:.119+sip*.35,sm(held*1.8));roll=lerp(roll,s>0?.269:-.16,held)
  }
  if(s>0&&r.touch>0&&r.post){
   let q=r.post,d=r.side;
   let target=v(q.x+.165*q.s*d,1.268,q.z+q.s*d*(.149+.49*(q._slide||0))).sub(r.group.position).applyAxisAngle(xyz(0,1,0),r.angle);
   target.sub(shoulder).clampLength(.03,.668).add(shoulder);
   hand.lerp(target,sm(touch*2.45));angle=lerp(angle,.06,touch);roll=lerp(roll,.18,touch)
  }
  let age=now-r.reachAt,isWiping=s<0&&age<1.069;
  if(isWiping){
   let w=r.window;
   let target=v(w.x-w.s*.15,1.278,w.z+1.36-1.317*sm(w.value)).sub(r.group.position).applyAxisAngle(xyz(0,1,0),r.angle);
   target.sub(shoulder).clampLength(.03,.687).add(shoulder);
   let motion=sm(age/.229)*(1-sm((age-.778)/.281));
   hand.lerp(target,motion);angle=lerp(angle,.096,motion);roll=lerp(roll,-.14,motion)
  }
  let heatPose=xyz(s*.012,above-.169+.044*sin(heat*14)*s,-.397+.027*sin(heat*14)*s);
  hand.lerp(heatPose,h);angle=lerp(angle,-.345,h);roll=lerp(roll,-s*.175,h);
  hand.sub(shoulder).clampLength(.055,.704).add(shoulder);
  
  if(bites){
   hand.lerp(s>0?bites.right:bites.left,bites.u);
   angle=lerp(angle,s>0&&!t.food.cup?-.23:.141,bites.u);roll=lerp(roll,s>0?-.036:.047,bites.u)
  }else if(s>0&&toCup>.111&&spread<.33&&!r.touch){
   let b=sm((toCup-.18)/.72)*(1-sm(walk*1.51))*(1-h);
   hand.lerp(left.clone().add(xyz(.091,-.03,.021)),b);angle=lerp(angle,.176+sip*.29,b);roll=lerp(roll,.19,b);held=max(held,b)
  }
  if(r.edge&&r.lean>.001){
   let edge=r.edge,target=xyz(.232*s,(t.kyo&&pOnStage()?1.082:.954),-edge.d-(edge.pull||0)).applyAxisAngle(xyz(0,1,0),r.angle-edge.face);
   hand.lerp(target,r.lean);angle=lerp(angle,.061,r.lean);roll=lerp(roll,s*1.502,r.lean)
  }
  f.hand.position.copy(hand);f.hand.rotation.set(angle,-s*(.089+.22*h),roll);
  let flat=!bites&&(isWiping||(s>0&&touch>.18)||h>.24||held<.11);
  f.palm.visible=flat;f.mitten.visible=!flat;
  let joint=hand.clone().add(xyz(s*.036,-.037,.056).applyQuaternion(f.hand.quaternion));
  let elbow=bendJoint(shoulder,joint,xyz(s*.6,-1,.56),.329,.295);
  between(f.arm,elbow,shoulder);between(f.wrist,joint,elbow)
 }
}

function pOnStage(){return player.x>14&&player.z>=103&&player.z<104}
function makeRipple(x,z){
 let t=town;
 if(!t.rings){
  t.rings=[];
  for(let j=0;j<8;j++){
   let o=new T.Mesh(new T.RingGeometry(.918,1,30),new T.MeshBasicMaterial({color:0xe0c5b4,transparent:true,depthWrite:false,side:T.DoubleSide}));
   o.visible=false;o.rotation.x=-PI/2;scene.add(o);t.rings.push(o)
  }
  updates.push(time=>{
   for(let o of t.rings)if(o.visible){
    let u=(time-o.userData.birth)*1.84;
    o.visible=u<1;o.scale.setScalar(.033+.194*u);o.material.opacity=.37*(1-u)
   }
  })
 }
 let o=t.rings.shift();t.rings.push(o);o.visible=true;o.userData.birth=elapsed;o.position.copy(v(x,pathLevel(x,z)+.034,z))
}


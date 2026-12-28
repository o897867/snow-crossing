// Both the hull and the water shader follow the tangent to the same loop.
// The slow turn at each end keeps the launch away from the bridge abutments.
function canalTraffic(){
 const boat=motorLaunch(8.2,57,.91,true);
 const wake=uniforms.wake.value;
 town.launch=boat;
 const gulls=[];
 for(let i=0;i<3;i++){
  const bird=nodeAt(scene);bird.userData.dynamic=true;
  separate(()=>{
   oval(0,0,0,.076,.073,.219,'#c5c8cb',8);
   oval(0,.05,.173,.063,.065,.084,'#efece2',8);
   beam([0,.047,.23],[0,.042,.327],.014,'#e4a03c');
   for(let s of [-1,1]){
    tri([0,.015,-.09],[.113*s,.021,-.324],[0,.028,-.316],'#dededb');
    oval(.056*s,.071,.206,.011,.011,.012,'#171d2d',5)
   }
  },bird);
  const wings=[-1,1].map(s=>{
   let arm=nodeAt(bird);
   separate(()=>face([0,0,.102],[s*.284,.036,.093],[s*.319,.017,-.096],[0,0,-.139],'#d9dce1'),arm);
   let tip=nodeAt(arm,s*.297,.023);
   separate(()=>{
    face([0,0,.079],[s*.212,-.016,.006],[s*.209,-.033,-.096],[0,-.005,-.12],'#bfc7ce');
    for(let j=0;j<5;j++)tri([s*.157,0,.033-j*.028],[s*(.393-j*.027),-.046,-.093-j*.022],[s*.142,-.016,-.017-j*.029],'#394352')
   },tip);
   return {s,arm,tip}
  });
  gulls.push({bird,wings})
 }
 updates.push(t=>{
  let a=(t+(town.launchOffset||0))*.079-.91;
  let x=8.24+1.538*cos(a),z=66.5+15.55*sin(a);
  let dx=-1.538*sin(a),dz=15.55*cos(a),speed=hypot(dx,dz);
  boat.position.copy(v(x,waterY+.029*sin(2.34*t),z));
  boat.rotation.set(.022*sin(1.32*t),-atan2(dx,dz),.026*sin(1.86*t)-.052/(1+speed*.21),'YXZ');
  let dist=hypot(player.x-x,player.z-z);
  boat.visible=dist<73;
  wake.set(x,z,dx/speed,dz/speed);
  for(let [j,{bird,wings}] of gulls.entries()){
   bird.visible=dist<50&&(!opt.low||!j);
   if(!bird.visible)continue;
   let u=t*.297+j*.57+.4;
   let flap=t*7.15+j*2.12,glide=sm(.38+1.24*sin(u*2.8+j));
   let h=3.46+j*.524+2.48*sin(u+.428)+.074*sin(flap)*glide;
   bird.position.copy(v(8.3+3.68*cos(u),waterY+h,62+10*sin(u)));
   bird.rotation.set(.23*cos(u+.428),-atan2(-3.68*sin(u),10*cos(u)),.35*sin(u),'YXZ');
   for(let {s,arm,tip} of wings){
    arm.rotation.z=s*(.21+.746*glide*sin(flap));
    tip.rotation.z=-s*(.26+.38*glide*cos(flap-.34))
   }
  }
 })
}

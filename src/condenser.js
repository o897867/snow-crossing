// Wall-mounted split system in the side return. Keep the lower alley walkable.
// The impeller is a separate rigid body behind the concentric wire guard.
function serviceBay(q,i,d){
 const {p,b,bar}=joinery(q),z=4.159*d,x=-1.48,y=3.884+.23*(i%3);
 const iron='#3b4343',enamel=town.kyo?'#a9a090':'#bdb7a7',dust='#7b786d';
 const here=(a,h,depth)=>[x+a,y+h,z+d*depth];
 const rod=(a,b,r,c=iron)=>bar(here(...a),here(...b),r,c,6);
 const slab=(a,h,u,W,H,D,c)=>b(...here(a,h,u),W,H,D,c);
 clad('iron',()=>{
  for(let s of [-1,1]){
   slab(.319*s,-.35,.14,.043,.042,.435,dust);
   slab(.319*s,-.34,-.025,.046,.513,.037,iron);
   rod([.319*s,-.585,-.01],[.319*s,-.362,.314],.019,dust);
   slab(.319*s,-.314,.174,.077,.046,.189,iron)
  }
  slab(0,0,.149,.899,.574,.286,enamel);
  slab(0,.301,.15,.917,.038,.31,mul(enamel,1.121));
  slab(.268,0,.298,.017,.557,.008,dust);
  for(let h of [-.236,.233])for(let a of [-.414,.415])
    rod([a,h,.29],[a,h,.309],.009,iron);
  for(let j=0;j<9;j++)slab(.351,-.212+.021*j,.295,.115,.007,.006,iron);
  slab(.351,.204,.296,.118,.042,.006,'#375166');
  for(let j=0;j<4;j++)slab(.35,.121-.013*j,.296,.081-.009*j,.005,.006,dust);
  rod([-.104,0,.29],[-.104,0,.298],.258,'#333739');
  for(let k=0;k<6;k++){
   const a=tau*k/6;
   rod([-.104,0,.341],[-.104+.264*cos(a),.264*sin(a),.329],.005,dust)
  }
  for(let k=1;k<=7;k++){
   const r=k*.0367;
   const rim=a=>here(r*cos(a)-.104,r*sin(a),.336);
   for(let n=0;n<22;n++)bar(rim(tau*n/22),rim(tau*(n+1)/22),.0038,'#908f86',4)
  }
  rod([-.104,0,.317],[-.104,0,.348],.06,'#858681');
  const path=[[.411,-.126,.143],[.521,-.126,.143],[.596,-.189,.092],[.596,-.637,.012],
   [.626,-.673,.004],[.866,-.701,.004],[.939,-.756,.004],[.939,-3.04,.004]];
  for(let j=1;j<path.length;j++)rod(path[j-1],path[j],.026,dust);
  for(let h of [-1.,-1.91,-2.81])slab(.939,h,.015,.14,.046,.071,iron);
  slab(.939,-2.828,.036,.207,.342,.158,dust);
  slab(.939,-2.811,.121,.146,.256,.032,enamel);
  slab(.939,-2.734,.141,.106,.052,.01,'#263036')
 });
 const hub=attachTo(scene);hub.position.copy(v(...p(...here(-.104,0,.303))));hub.userData.dynamic=true;
 separate(()=>{
  for(let j=0;j<3;j++){
   const a=j*tau/3;
   const dot=(r,t,w)=>[r*cos(a+t),r*sin(a+t),w];
   face(dot(.036,0,0),dot(.203,-.34,.001),dot(.241,.241,-.003),dot(.07,.88,.005),'#626362')
  }
 },hub);
 let speed=0;
 updates.push((u,dt)=>{
  hub.visible=!opt.low&&abs(player.z+hub.position.z)<19&&abs(player.x-hub.position.x)<19;
  if(!hub.visible)return;
  speed=lerp(speed,cos(u*.143+i)>.512?0:7.8,expEase(1.8,dt));
  hub.rotation.z=(hub.rotation.z+d*speed*dt)%tau
 })
}

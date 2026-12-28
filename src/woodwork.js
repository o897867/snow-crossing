// Recessed transoms, exposed end grain and tied bamboo at the foot of a machiya.
function latticeFront(q,i,H){
 const {p,b,bar}=joinery(q),cypress='#805336',cedar='#51352b',charcoal='#352628',reed='#ab8053';
 for(let d of [-1,1]){
  let t=d*2.486;
  b(.352,2.458,t,.047,.308,2.376,cedar);
  b(.38,2.467,t,.013,.23,2.331,i%2?'#eab775':'#d8954f');
  for(let j=-5;j<=5;j++){
   let m=t+j*.209;
   // The star rosettes have a recessed core and a raised outer lattice.
   for(let g=0;g<6;g++){
    let a=g*PI/3;
    const corner=u=>[.412,2.46+.111*sin(u),m+.111*cos(u)];
    const tip=corner(a),next=corner(a+PI/3);
    bar(tip,next,.0076,cedar,4);
    if(i!==1){
     let center=[.391,2.46+.053*sin(a+PI/6),m+.053*cos(a+PI/6)];
     bar(tip,center,.0049,cedar,4);bar(center,next,.0049,cedar,4);
     bar(center,[.39,2.46,m],.0041,cedar,4)
    }else bar(tip,[.401,2.46,m],.0086,cedar,4)
   }
  }
  for(let h of [2.335,2.594]){
   b(.41,h,t,.077,.037,2.368,charcoal);
   b(.451,h+.01,t,.011,.012,2.373,cypress)
  }
  // Curved strips backed with woven laths. Preserve access to the entrance.
  for(let n=0;n<=18;n++){
   let z=t+(n-9)*.112;
   let profile=u=>[.543-.24*u*u,.049+.646*u,z];
   for(let j=0;j<5;j++){
    let a=profile(j*.2),e=profile(j*.2+.2);
    bar(a,e,n%6===0?.018:.012,mul(reed,.893+.138*cos(n*6.71)),5)
   }
   if(n%3===0)bar([.512,.312,z-.023],[.512,.35,z+.024],.008,charcoal)
  }
  for(let n=1;n<=9;n++){
   let a=n*.093;
   bar([.509-.24*a*a,.049+.646*a,t-1.037],[.509-.24*a*a,.049+.646*a,t+1.037],n===5?.018:.0088,n%2?cedar:cypress,5)
  }
  // Copper post shoes with plugs. Locate joinery outside the sliding panels.
  for(let h of [.163,.516,2.163,2.632]){
   b(.286,h,1.042*d,.064,.081,.148,'#483836');
   for(let side of [-1,1])oval(...p(.323,h,1.05*d+side*.044),.006,.012,.012,'#aa7b47',6)
  }
  for(let m=0;m<14;m++){
   let a=d*(.153+m*.276);
   b(.953,2.834,a,.077,.032,.063,'#c29b77');
   b(.65,3.302,a,.934,.046,.037,'#403231');
   if(m%2===0)bar([.35,H-.167,a],[.676,H-.392,a],.022,'#4a3025')
  }
 }
 if(i===0||i===3)clad('copper',()=>rainChain(q))
}
function rainChain(q){
 const {p}=joinery(q),patina='#557166',bronze='#85593a';
 // Flared copper cups on the existing kusari-doi.
 for(let n=0;n<7;n++){
  const y=.514+n*.338;
  cyl(...p(1.195,y,3.731),.022,.068,.086,n%2?patina:bronze,12);
  cyl(...p(1.195,y+.082,3.731),.071,.069,.008,'#b48753',12);
  cyl(...p(1.195,y+.09,3.731),.061,.061,.004,'#362e2a',12)
 }
 const drops=separate(()=>{
  for(let j=0;j<7;j++)for(let k=0;k<3;k++)
   beam([.026*sin(k*2.7),j*.338+.014,.021*cos(k*2.7)],[.024*sin(k*2.7),j*.338-.031-.014*k,.019*cos(k*2.7)],.0032,'#bbd9e2',4)
 });
 drops.userData.dynamic=true;
 const circle=separate(()=>{
  for(let j=0;j<18;j++){
   let pt=u=>[.193*cos(u),0,.193*sin(u)];
   beam(pt(j*tau/18),pt((j+1)*tau/18),.004,'#b9e5ec',4)
  }
 });
 circle.userData.dynamic=true;
 let [x,,z]=p(1.195,.278,3.731);
 circle.position.copy(v(x,.276,z));
 updates.push(t=>{
  let wet=town.wet>.146&&hypot(player.x-x,player.z-z)<13;
  circle.visible=drops.visible=wet;
  if(!wet)return;
  let u=(t*3.86+z*.143)%1;
  drops.position.copy(v(x,.52-.228*u*u,z));
  circle.scale.setScalar(.053+.911*sqrt(u));
  circle.position.y=.276-.006*u
 })
}

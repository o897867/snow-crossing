// Dimensions are in metres in the local head frame. Generate a stable set of
// features for each resident without consuming the world's random sequence.
function faceStudy(r){
 const key=(r.id+1)*4.851+(r.k?1.017:0),f=r.female;
 const sample=i=>sin(key*1.384+i*1.723+cos(i*key));
 const age=r.old?1:clamp(.296+sample(2)*.296+(r.indoor?.137:0));
 const cheek=.051+.006*sample(3);
 return {
  age,cheek,asymmetry:sample(11),temple:sample(15),fold:sample(18),chin:1+.227*sample(4),malar:.0046+.0015*sample(5),
  mandible:(f?.928:1.046)+.064*sample(1)+.035*age,
  mouth:(f?.0264:.0284)+.0023*sample(7),lip:(f?1.04:.934)+.123*sample(12),
  gap:.0356+.0021*sample(13),span:.0166+.0013*sample(8),
  aperture:(f?.00583:.00508)*(1-.21*age)+.00059*sample(14),
  arch:.0048+.0021*sample(16),slant:.00033+.00086*sample(6)-.00059*age,
  tip:-.043+.0024*sample(17)-.0018*age,flare:.0119+.0015*sample(19),
  brow:.0186+.0021*sample(20)-.0032*age+(f?.0018:0),
  browWeight:(f?.0041:.0058)+.0009*sample(21),canted:.00124*sample(11)
 }
}
function earAndBrow(cut,s,m,brow,skin,cheek,surface){
 const {cord,egg,patch}=cut;
 const hollow=blend(skin,'#a24f39',.54);
 egg(s*.094,-.017,-.002,.013,.031,.016,skin,1,16);
 egg(s*.105,-.018,.003,.0049,.019,.011,hollow,1,13);
 let rim=[];
 for(let j=0;j<=17;j++){
  let a=lerp(.12,PI*1.76,j/17);
  rim.push([s*(.101+.009*sin(a*.58)),.029*sin(a)-.015,.015*cos(a)-.0008,.17+.89*sin(j*PI/17)])
 }
 cord(rim,.00364,blend(skin,cheek,.41),1,7);
 cord([[.108*s,-.036,.004,.34],[s*.11,-.02,-.003],[s*.111,-.004,.005],[s*.107,.001,-.006,.26]],.00202,skin,1,6);
 egg(.106*s,-.024,.012,.0049,.006,.006,skin,1,9);
 // A gradient base carries fine hairs. Leave the inner brow softer and fuller.
 function hair(u,h,d=0){
  let x=s*(.0168+.05*u+.002*h);
  let arch=sin(PI*u**1.19);
  let y=m.brow+s*m.canted+m.arch*arch+u*m.slant*2.1-.0021*u*u+
        h*m.browWeight*(.296+.734*(1-u*u));
  return [x,y,surface(x,y)+.00118+d]
 }
 patch(20,4,(u,v)=>[...hair(u,v),blend(skin,brow,(.39+.56*sin(PI*v))*(.39+.59*sin(PI*u)**.49))],brow,2);
 for(let n=0;n<24;n++){
  const u=n/26,h=.18+.14*cos(4.67*n);
  const high=h+.537+.19*cos(n*5.22);
  cord([[...hair(u,h,.00042),.14],[...hair(u+.033,(h+high)*.5,.00052)],[...hair(u+.064,high,.00018),.083]],.00058,mul(brow,.883+.176*sin(n*11.71)),2,4)
 }
}
function orbitalFold(cut,m,s,skin,eye,surface){
 const {cord,patch}=cut;
 const line=blend(skin,'#70382d',.37+.14*m.age);
 for(let top of [true,false]){
  patch(24,6,(u,t)=>{
   let [x,y,z]=eye(u,+top),weight=sin(u*PI);
   let delta=(top?.008:-.007)*t*weight;
   let at=y+delta;
   const lift=.00095*sin(t*PI)*weight;
   let color=blend(line,skin,.48+.53*t-.19*sin(t*PI)+.089*weight);
   return [x,at,lerp(z-.00023,surface(x,at)-.00056,t)+lift,color]
  },skin,1)
 }
 if(m.age>.54){
  for(let n=0;n<3;n++){
   let pts=[];
   for(let i=0;i<=9;i++){
    let q=i/9,x=s*(m.gap+m.span-.001+.014*q),y=m.slant-.0013*n+.006*(1-n)*q-.003*q*q;
    pts.push([x,y,surface(x,y)+.00052,sin(q*PI)])
   }
   cord(pts,.00032+.00033*m.age,blend(skin,line,.29+.51*m.age),1,4)
  }
 }
}

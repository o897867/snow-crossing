// Side returns are visible between adjacent shops. Align the plinth and fascia
// but vary the infill, vents, shutters, flues and the depth of each service door.
function backStreet(q,i,H){
 const {p,b,bar}=joinery(q),ky=town.kyo;
 let stone=!ky&&[1,3,4,5].includes(i),dark='#3c2e29',beamC=ky?'#59382b':'#5e4439',metal=ky?'#4b544c':'#4c5059';
 let front=ky?'#ac9070':stone?'#9d8872':'#734832';
 for(let d of [-1,1]){
  let t=d*4.044;
  if(i%2===0||d===1)serviceBay(q,i,d);
  b(-3.499,.227,t,6.939,.424,.113,'#665c54');
  for(let y of [.499,2.755,3.137,H-.266])b(-3.471,y,t,7.007,.117,.127,beamC);
  clad(stone?'tuff':'beam',()=>{for(let k=0;k<=6;k++){
   let u=-.1-k*1.134;
   b(u,(H-.33)*.5+.222,t,.104,H-.4,.143,stone?'#887568':dark);
   if(k===6)continue;
   for(let n=0;n<5;n++)b(u-.142-n*.215,.716,t,.194,.391,.108,mul(front,.903+.128*cos(n+2*k)));
   if(ky||!stone){
    for(let n=0;n<8;n++)b(u-.562,3.255+(n+.5)*(H-3.48)/8,t,1.05,(H-3.48)/8-.012,.057,mul(front,.908+.082*sin(k*4+n)));
   }else{
    for(let n=0;n<9;n++){
     let y=3.19+(n+.5)*(H-3.47)/9;
     b(u-.558,y,t,1.032,(H-3.47)/9-.014,.071,mul(front,.79+.14*cos(k+3*n)));
     b(u-.369-.452*(n%2),y,t+.041*d,.013,(H-3.47)/9-.014,.011,'#745749')
    }
   }
  }
  });
  // Eaves and a downspout that turns back towards the wall.
  let u=ky?-6.352:-.442;
  bar([u,.131,t+.076*d],[u,H-.282,t+.076*d],.042,metal,9);
  bar([u,H-.282,t+.076*d],[u,H-.081,t+.196*d],.044,metal,8);
  for(let y of [.399,1.393,2.79,3.364,4.798])cyl(...p(u,y,t+.076*d),.055,.055,.046,'#a67c53',9);
  if(!ky)bar([-7.181,H-.111,t+.191*d],[.392,H-.111,t+.191*d],.071,metal,8);
  for(let U of [-2.24,-4.58]){
   let Z=t+.079*d;
   b(U,2.676,Z,2.019,.077,.213,metal);
   b(U,1.065,Z,2.046,.106,.173,dark);
   if(d===-1&&i%2===0)for(let n=0;n<11;n++)b(U-.825+.163*n,1.817,Z+.017*d,.019,1.427,.049,dark)
  }
  let X=-.744;
  b(X,1.762,t+.048*d,.621,.786,.089,beamC);
  let txt=ky?['茶','版','菓','鈴','茶'][i]:['麺','硝子','鮨','音','珈琲','六花'][i];
  sign(...p(X,1.761,t+.099*d),.529,.66,txt,'#e3cc9a','#633728',d<0?0:PI,true);
  if(!ky&&stone){
   b(-5.191,4.276,t+.11*d,.733,.812,.063,metal);
   for(let r=0;r<7;r++)b(-5.191,3.996+.093*r,t+.156*d,.616,.043,.063,'#867466')
  }
 }
 for(let j=-4;j<=4;j++)b(-7.021,H*.5,j*.961,.12,H,.14,beamC);
 for(let y of [.311,.843,2.776,3.155,H-.19])b(-7.061,y,0,.166,.117,8.056,dark);
 b(-7.13,1.238,0,.141,2.459,1.513,dark);
 clad('cedar',()=>{for(let k=0;k<10;k++)b(-7.218,1.252,-.61+.136*k,.061,2.275,.127,mul(beamC,.87+.22*sin(k+4.65)))});
 for(let y of [.214,1.477,2.257])b(-7.271,y,0,.07,.069,1.364,dark);
 bar([-7.344,1.01,-.543],[-7.344,1.31,-.543],.028,'#b3a081');
 for(let k of [-1,1]){
  let d=k*1.829;
  if(ky){
   for(let h of [1.748,4.116]){
    b(-7.103,h,d,.132,1.328,1.624,beamC);
    b(-7.183,h,d,.067,1.187,1.504,h<2?'#b3855a':'#736359');
    for(let n=-5;n<=5;n++)b(-7.256,h,d+n*.131,.072,1.211,.027,dark)
   }
  }
  for(let m=-1;m<=1;m++)bar([-7.098,2.305,d+.56*m],[-7.525,2.713,d+.56*m],.036,beamC)
 }
 face(p(-7.033,2.893,-3.987),p(-7.033,2.893,3.987),p(-7.614,2.717,3.987),p(-7.614,2.717,-3.987),ky?metal:'#e3e4e8');
 b(-7.588,2.677,0,.091,.098,7.984,metal)
}


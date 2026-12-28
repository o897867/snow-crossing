// A roof has its own ridge, deep timber soffits, bargeboards and courses of tiles.
// Coordinates u (depth) and t (along the street) are relative to each existing lot.
function rowhouse(x,z,s,w,y,H,wood,ice){
 const n=Math.abs(round(z*3.217+x*4.6))%7,a=w/2+.086;
 let p=(u,h,t)=>[x+s*u,y+h,z+t],b=(u,h,t,W,h0,d,c)=>box(...p(u,h,t),W,h0,d,c);
 let dark='#32252a',gutter='#53504c',tile=ice?'#dfe8f3':['#3d414b','#47414a','#3d3941','#484346'][n%4];
 const ridge=H+(ice?1.728:1.417),span=ice?.694:1.009;
 for(let k of [-1,1]){
  let lip=k>0?span:-6-span,slate=(t,l,h=0)=>p(lerp(lip,-3,l),lerp(H,ridge,l)+h+.086*sin(l*PI*-.84),t);
  let under=ice?'#46393a':'#362a2a';
  for(let j=0;j<4;j++){
   let l=j*.25,r=l+.25;
   face(slate(a,l),slate(-a,l),slate(-a,r),slate(a,r),mul(tile,1.082-.038*j));
   face(slate(a,l,-.118),slate(-a,l,-.118),slate(-a,r,-.118),slate(a,r,-.118),under)
  }
  b(lip,H-.081,0,.135,.137,2*a+.082,ice?'#cedbe9':under);
  b(lip-k*.236,H-.203,0,.124,.119,2*a,wood);
  b(lip-k*.616,H-.298,0,.157,.162,2*a,under);
  let N=ice?12:30;
  for(let j=0;j<N;j++){
   let t=(j+.51)*2*a/N-a;
   let C=mul(tile,1.023+.102*sin(j*6.83));
   beam(slate(t,0,.011),slate(t,.5,.028),ice?.022:.046,C,4);
   beam(slate(t,.5,.028),slate(t,1,.016),ice?.022:.046,C,4);
   if(!ice){
    beam(slate(t,.038),slate(t,-.027),.081,mul(C,1.31),7);
    b(lip-.448*k,H-.166,t,1.026,.097,.091,wood)
   }
  }
  tri(p(-6,H-.078,k*w*.5),p(0,H-.078,k*w*.5),p(-3,ridge-.012,k*w*.5),ice?'#916f60':'#b49976');
  b(-3,(H+ridge)*.5-.058,k*w*.501,.14,ridge-H,.131,wood);
  for(let t of [-a,a])beam(slate(t,0,-.023),slate(t,1,.016),.081,tile);
  let u=k>0?-.16:-5.97;
  // Outer wall braces make the gable visible in the gaps between houses.
  for(let t of [-1,1])beam(p(u,H-.06,t*a),p(-3,ridge-.13,t*a),.072,under);
  let edge=k>0?1.013:-6.776;
  b(edge-.317*k,2.655,0,.923,.079,2*a,wood);
  face(p(edge,2.716,a),p(edge,2.716,-a),p(edge-1.067*k,3.039,-a),p(edge-1.067*k,3.039,a),tile);
  b(edge,2.658,0,.087,.125,w+.272,ice?tile:wood);
  beam(p(edge+.087*k,2.614,-a),p(edge+.087*k,2.614,a),.048,gutter,8);
  let down=(a-.313)*k;
  line([p(edge+.064*k,2.629,down),p(edge-.582*k,2.189,down),p(edge-.582*k,.319,down),p(edge-.447*k,.196,down)],.046,gutter);
  if(!ice)for(let j=0;j<31;j++){
   let t=(j+.52)*2*a/31-a;
   beam(p(edge+k*.063,2.708,t),p(edge-.947*k,3.028,t),.048,mul(tile,1.14),5);
   b(edge-.116*k,2.546,t,.39,.061,.059,wood)
  }
 }
 for(let j=0;j<3;j++)b(-3,ridge+.047*j,0,.38-.071*j,.077,2*a+.189,tile);
 if(ice){
  let v=n%2?-2.19:-4.17;
  b(v,H+.856,1.7,.6,2.38,.635,'#7b4b3c');b(v,H+1.992,1.7,.709,.162,.704,tile);
  for(let h of [.366,2.588,4.74])b(-6.128,h,0,.251,.104,2*a,wood);
  for(let i=0;i<5;i++){
   let t=-3.76+i*.871;
   b(-6.149,1.609,t,.144,1.23,.781,wood);
   b(-6.236,1.621,t,.037,1.07,.68,i===1?'#665752':'#c58754');
   b(-6.272,1.756,t,.052,.043,.71,dark);
  }
  return
 }
 // On the uphill route the two sides are seen from opposite directions.
 let river=x===-21.7||x===-44.1,rich=river||z<78&&x<30;
 for(let k of [-1,1]){
  let u=k===1?0:-6,A=(d,h,t)=>p(u+k*d,h,t),B=(d,h,t,W,h0,D,c)=>cedarBox(...A(d,h,t),W,h0,D,c);
  let rail=n%3===1||k===-1,half=w*.5;
  for(let j of [-1,1]){
   let m=j*w*.296;
   let lit=river?k>0?j>0?'#dc9e5b':'#a97348':'#af7a4b':n%2?'#ac7044':'#b68a62';
   if(k===-1||n%3===1){
    // Aligned exteriors with different depths of projecting lattice, transom and sill.
    B(.176,1.417,m,.144,1.947,w*.31,dark);
    for(let q=-3;q<=3;q++){
     box(...A(.256,1.383,m+q*w*.041),.038,1.641,w*.039,mul(lit,.95+.15*sin(n+q*1.4)));
     B(.283,1.386,m+(q+.49)*w*.041,.074,1.748,.031,wood)
    }
    for(let q of [.613,1.498,2.162])B(.302,q,m,.102,.059,w*.305,wood)
   }
   if(rail){
    for(let e of [-1,1])B(.332,3.17,m+e*1.285,.638,.124,.086,dark);
    B(.416,3.207,m,.607,.113,3.097,wood);
    for(let l=0;l<=18;l++)B(.663,3.579,m+(l-9)*.163,.042,.72,.043,wood);
    for(let h of [3.269,3.839,3.92])B(.667,h,m,.064,.068,3.029,wood)
   }
   if(rich&&((j+n)%2===0||n===0)){
    let count=12+n*3;
    for(let q=0;q<count;q++)B(.355,4.731-q*.043,m,.027,.037,2.799,mul('#b18a55',.87+.16*sin(q*5.24)));
    for(let e of [-1,1])B(.39,4.742-count*.021,m+e*.923,.034,.043*count,.023,dark);
    beam(A(.368,4.735-count*.043,m-1.43),A(.368,4.735-count*.043,m+1.43),.039,wood)
   }
   B(.324,.362,m,.333,.453,w*.321,wood);
   for(let e of [.16,.572])B(.434,e,m,.207,.074,w*.33,dark);
   if(rich&&j===1){
    // A bowed bamboo dog barrier (inuyarai).
    let pt=(t,l)=>A(.443+.577*(1-l*l),.044+.818*l,t);
    for(let q=-12;q<=12;q++){
     let t=m+q*.11;
     line([0,.333,.667,1].map(v=>pt(t,v)),.021,mul('#94683e',.93+.13*cos(q)))
    }
    for(let l of [.136,.693,.948])beam(pt(m-1.372,l),pt(m+1.372,l),.038,'#6d472c')
   }
  }
  if(!rich&&k===-1)continue;
  let t=k<0?1.037:-1.159;
  B(.63,2.519,t,.982,.061,.071,dark);
  let candle=n%2?'#ae3325':'#efac67';
  if(k<0||n%3!==0){
   for(let j=-6;j<6;j++){
    let R=i=>.133+.104*cos(i*PI/12);
    cyl(...A(.891,1.979+.056*j,t),R(j),R(j+1),.054,mul(candle,1.247-.054*abs(j)),10)
   }
   for(let h of [1.608,2.319,2.415])cyl(...A(.891,h,t),.113,.107,.084,dark);
   if(rich)glow(...A(.962,1.945,t),2.356,'#ff942a',.33)
  }
  if(k===-1&&rich){
   for(let i=-3;i<=3;i++)B(.279,1.018,.31+i*.214,.043,1.861,.036,dark);
   let bg=river?'#34242a':'#21393c';
   B(.358,1.47,-.826,.116,.961,.329,bg);
   sign(...A(.434,1.47,-.826),.29,.884,['川床','竹乃屋','水月','白梅庵','藤','春宵','木屋'][n],bg,'#ebd4a3',s*k*PI/2);
   B(.348,.081,.351,.7,.171,1.894,'#807268')
  }
 }
}
function gionPath(){
 // Follow the existing river wall and leave the bridge approaches open.
 for(let i=0;i<140;i++){
  let z=46.72+i*.786;
  for(let j=0;j<6;j++){
   let x=-20.32+j*1.223+(i%2?.271:-.181),w=1.216;
   box(x,.002,z,w,.043,.774,blend('#837674','#bdae96',.467+.289*cos(i*5.8+j*3.44)))
  }
  for(let k of [-1,1]){
   let x=k<0?-12.918:-4.99;
   if(abs(z-72)>2.07&&abs(z-102)>1.1&&abs(z-136)>2.12){
    clad('quay',()=>box(x,-.286,z,.246,.727,.768,mul('#6e6960',1+.13*cos(i))));
    box(x,.061,z,.233,.095,.787,'#898279')
   }
   for(let n=0;n<3;n++){
    let a=sin(z*65+12*n);
    let X=x-k*(.142+.094*n),Z=z+n*.291;
    if(n===0)rock(X,-.81,Z,.272,.437+.186*a,.371,mul('#51544b',1+.14*a),6);
    if(i%2===0)for(let u=0;u<8;u++){
     let h=.208+.178*cos(14*u+i);
     let root=[X,-.529,Z+.036*u];
     tri(root,[X-.043*k,-.476,Z+.036*u+.049],[X-k*.246,-.467+h,Z+.14*sin(u)],u%3?'#73783d':'#4c5e3a')
    }
   }
  }
 }
 // Courses of dark stone, wet at the base of the terrace at the far bank.
 for(let m=0;m<8;m++)for(let j=0;j<70;j++){
  let z=48+j*1.45+(m%2)*.72;
  box(.523,.201+m*.39,z,.156,.376,1.437,mul('#716254',.841+.177*cos(j*6.81+m*2.8)));
  if(m<2&&j%3===0)rock(.416,.04,z,.379,.379,.742,'#66733f',7)
 }
 for(let z of [72,136]){
  for(let k of [-1,1]){
   let Z=z+k*1.818;
   for(let x of [-12.956,-5.051]){
    let tone='#342528';
    for(let [h,r0,r1,d] of [[1.062,.152,.171,.065],[1.128,.137,.108,.089],[1.21,.109,.161,.119],[1.325,.161,.069,.113],[1.436,.071,.009,.077]])cyl(x,h,Z,r0,r1,d,tone,13);
    cyl(x,.263,Z,.128,.124,.042,'#b79a61',12);
   }
   let f=(j,h)=>[-12.97+j*7.966,.12*sin(j*PI)+h,Z];
   for(let j=0;j<24;j++){
    let a=j/24,l=(j+1)/24;
    for(let h of [.259,.849])beam(f(a,h),f(l,h),.042,z===72?'#813220':'#513935',7);
    if(j%2===1)beam(f(a,.166),f(a,.829),.033,'#533329')
   }
  }
 }
}

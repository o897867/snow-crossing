// Street coordinates. Positive u comes forward from the threshold, t follows the eave.
function joinery(q){
 let {x,z,s}=q,p=(u,h,t)=>[x+s*u,h,z+t];
 return {p,b:(u,h,t,w,H,d,C)=>box(...p(u,h,t),w,H,d,C),bar:(A,B,w,c,n=6)=>beam(p(...A),p(...B),w,c,n),board:(u,h,t,w,H,text,c,f,vertical=false)=>sign(...p(u,h,t),w,H,text,c,f,s*PI/2,vertical)}
}
function archedBay(q,t,Y,R,H,brick,lightC){
 let {p,b,bar}=joinery(q),key='#cbb597',stone='#847667',iron='#38383a';
 let curve=(a,d,U)=>p(U,Y+H+(R*.631+d)*sin(a),t+(R+d)*cos(a));
 b(.104,Y+H*.5,t,.134,H,2*R+.24,iron);
 b(.183,Y+H*.5,t,.027,H,2*R,lightC);
 for(let i=0;i<14;i++){
  let a=PI*i/14,r=a+.2241;
  tri(curve(a,0,.185),curve(r,0,.185),p(.185,Y+H-.018,t),lightC);
  let d=i===6||i===7?.183:.147,C=brick?i%3?key:mul(key,.921):i%2?stone:mul(stone,1.15);
  face(curve(a,.0,.254),curve(r,.0,.254),curve(r,d,.254),curve(a,d,.254),C);
  face(curve(a,0,.254),curve(a,0,.09),curve(r,0,.09),curve(r,0,.254),mul(C,.71));
  if(i%2===0)beam(p(.226,Y+H,t),curve(a,0,.226),.013,iron,5)
 }
 for(let s of [-1,1]){
  b(.197,Y+.5*H,t+s*(R+.06),.163,H,.122,brick?key:stone);
  b(.227,Y+.5*H,t+s*(R-.032),.062,H,.061,iron)
 }
 for(let n=-2;n<=2;n++)b(.227,Y+H*.5,t+n*R*.334,.051,H,.024,iron);
 for(let n=1;n<=3;n++)b(.224,Y+H*n/3,t,.058,n===3?.067:.029,2*R,iron);
 b(.228,Y-.053,t,.391,.132,2*R+.413,stone);
 b(.29,Y+.042,t,.276,.102,2*R+.399,'#e7e5e4');
 for(let d of [-1,1])b(.196,Y-.162,t+R*d,.21,.131,.167,stone);
}
function northMerchant(q,i,H){
 let {x,z,s,jp,col}=q,{p,b,bar,board}=joinery(q),brick=i===3||i===4,stone=i===1||i===5;
 let wall=brick?'#834736':stone?'#938377':i===2?'#82806d':'#683b29',wood='#403231',bronze='#6d5340',ice='#e7edf6',lead='#425259';
 ironArcade(q,i,H);dockSill(q,i);
 let peak=H+(stone?1.83:1.46),base=3.1;
 b(-3.5,(H+base)*.5,0,7,H-base,7.975,wall);
 for(let k of [0,-7.001])tri(p(k,H,-3.986),p(k,H,3.986),p(k,peak,0),wall);
 if(stone||brick){
  clad(brick?'brick':'tuff',()=>{
  let size=brick?.162:.358;
  for(let r=0;r<42;r++){
   let y=base+(r+.5)*size,L=min(3.984,3.81*(peak-y)/(peak-H));if(L<.095)break;
   for(let u=-L;u<L-.02;){
    let n=min(L-u,(brick?.411:.924)*(r%2===1&&u===-L?.46:1)),m=u+.5*n;
    if(n>.012)hewn(x,y,z+m,s,n-.011,size-.014,.063+.012*cos(u*4.3),mul(wall,.943+.127*sin(r*67.22+m*146.1)),brick);u+=n
   }
  }
  for(let j of [-1,1]){
   for(let l=0;l<floor((H-.1)/.352);l++){
    let W=l%2?.394:.561;
    b(.129,l*.352+.174,j*(4.-W*.5),.257,.341,W,l%3?'#b1a290':'#c7b7a6')
   }
   for(let n=0;n<16;n++){
    
    b(.077,3.242+n*.155,j*3.627,.063,.132,.065,n%2?bronze:wood)
   }
  }
  });
  let shade=i===1?'#95acaa':i===3?'#d59458':i===4?'#ecae70':'#bd9d76';
  let cnt=brick?4:3;
  for(let j=0;j<cnt;j++){
   let t=(j-(cnt-1)/2)*(brick?1.721:2.209);
   archedBay(q,t,3.609,brick?.543:.615,H-4.477,brick,j===1?'#67717c':shade)
  }
  b(.11,3.359,0,.29,.132,8.13,brick?'#bea888':bronze);
  b(.101,H-.083,0,.26,.122,8.08,'#60554c');
  let Y=H+.463;
  for(let j=0;j<28;j++){
   let A=tau*j/28,B=tau*(j+1)/28,v=(a,r)=>p(.117,Y+r*sin(a),r*cos(a));
   face(v(A,.279),v(A,.427),v(B,.427),v(B,.279),j%2?'#baaa97':'#dcc8ad');
   tri(v(A,.279),v(B,.279),p(.114,Y,0),lead)
  }
  for(let j=-2;j<=2;j++)b(.136,Y+.086*j,0,.053,.033,.524-.049*abs(j),wood);
  // Divided display windows, fluted cast-iron mullions, and a bell-shaped cornice.
  for(let j of [-1,1]){
   for(let v of [1.079,3.713]){
    cyl(...p(.229,.011,j*v),.095,.077,2.781,lead,12);
    for(let [y,r,h] of [[.009,.151,.287],[.294,.124,.067],[2.496,.116,.064],[2.548,.134,.104]])cyl(...p(.229,y,j*v),r,r,h,bronze,12)
   }
   for(let k=0;k<=8;k++)b(.126,1.917,j*(1.3+.283*k),.061,.29,.022,lead);
   b(.128,1.762,j*2.477,.07,.047,2.51,lead);
   for(let m=0;m<4;m++)b(.174,.355,j*(1.523+m*.62),.096,.486,.533,brick?lead:'#1e484c');
   for(let h of [.123,.611])b(.227,h,j*2.428,.089,.046,2.652,bronze)
  }
  let tint=i===1?'#173439':i===3?'#552a2b':'#452f25';
  b(.377,2.754,0,.108,.441,7.414,tint);
  board(.437,2.751,0,3.391,.388,jp,tint,'#f4d393');
  for(let y of [2.543,2.958])b(.44,y,0,.045,.024,7.39,'#c79650');
  for(let j of [-1,1])board(.44,2.76,j*2.642,1.752,.188,i===1?'GLASS  ATELIER':i===3?'MUSIC  BOX':i===4?'KISSA  COFFEE':'CONFISERIE',tint,'#d3ad77');
  for(let j=-3;j<=3;j++){
   let mid=j*.991;
   face(p(.431,2.55,mid-.493),p(.431,2.55,mid+.493),p(1.119,2.338,mid+.493),p(1.119,2.338,mid-.493),mul(i===1?'#225658':i===4?'#51302e':'#6b3136',j%2?.91:1.08));
   bar([.435,2.558,mid-.493],[1.124,2.354,mid-.493],.016,bronze);
   b(1.112,2.324,mid,.057,.086,.981,tint)
  }
 }else{
  for(let a=-19;a<=19;a++){
   let t=a*.205,y=(peak-H)*(1-abs(t)/4)+H;
   b(.024,(y+base)/2,t,.107,y-base,.19,mul(wall,.93+.152*cos(a*94.47)));
   if(a%5===0)b(.08,(y+base)/2,t,.161,y-base,.11,wood)
  }
  for(let j of [-1,1]){
   let y=(H+base)*.5;
   b(.145,y,j*1.88,.179,1.39,2.87,wood);
   for(let n=-2;n<=2;n++){
    let a=j*1.88+n*.527;
    b(.242,y,a,.062,1.14,.487,abs(n)===2&&j<0?'#736554':i===0?'#d69654':'#b0845c');
    b(.289,y+.157,a,.051,.036,.511,wood);
    b(.262,y+.467,a,.06,.119,.47,'#956542')
   }
   b(.262,y-.671,j*1.88,.47,.151,2.921,'#4a322a');
   b(.309,y-.588,j*1.88,.447,.077,2.904,ice);
   bar([.125,3.339,3.72*j],[.125,H-.023,3.72*j],.065,'#473d36')
  }
  b(.189,H+.147,0,.144,.582,2.56,wood);
  board(.266,H+.147,0,2.426,.506,jp,wood,'#f4e2c0');
  for(let t of [-3.6,-2.87,-1.84,1.84,2.87,3.6])bar([.171,2.367,t],[.87,2.963,t],.047,wood)
 }
 for(let j of [-1,1]){
  let a=4.1*j;
  face(p(.632,H-.12,a),p(-7.492,H-.12,a),p(-7.492,peak+.147,0),p(.632,peak+.147,0),ice);
  for(let k=0;k<3;k++)bar([.466+.068*k,H-.279+.085*k,a],[.466+.068*k,peak-.081+.079*k,0],.102,k===2?ice:k===1?bronze:wood,9);
  for(let n=0;n<17;n++){
   let v=(n+.42)*.239,h=peak+.056-v*(peak-H+.25)/4.1;
   b(.216,h-.121,j*v,.631,.094,.073,wood);
   let L=.046+.23*Math.pow(abs(sin(n*3.76+z+j)),4);
   cyl(...p(.594,h-.211-L,j*v),.002,.026,L,'#c2d6e5',6)
  }
  b(-7.078,2.29,j*1.926,.167,4.6,.13,wood);
  for(let h of [1.72,4.106]){
   b(-7.088,h,j*1.93,.139,1.293,1.92,lead);b(-7.168,h,j*1.93,.046,1.14,1.789,'#c79764');
   for(let k=-2;k<=2;k++)b(-7.203,h,j*1.93+k*.292,.061,1.192,.036,wood)
  }
 }
 b(-2,H+.869,2.58,.627,2.422,.591,brick?'#80382d':'#54413c');b(-2,H+2.01,2.58,.726,.187,.692,ice);
 cyl(...p(-2,H+2.081,2.58),.193,.163,.334,lead,14);steamAt(...p(-2,H+2.46,2.58),4.33);
 for(let j=-6;j<=6;j++)b(.672,3.152,j*.631,.648,.054+.061*abs(cos(81*j)),.643,ice)
}


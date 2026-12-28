// Winter quay. The masonry is built in staggered courses so its reveals, ironwork
// and roofline have real silhouettes in the reflection as well as the main pass.
function storehouse(j){
 let z=53.33+j*8.28,x=[13.66,13.49,13.43,13.61][j],y=[5.85,5.39,5.59,5.24][j],w=4.13,peak=y+1.68,rockC=['#98877b','#b4937a','#a29080','#ba9474'][j],cap='#dedfe3',iron='#343035';
 let b=(dx,h,t,d,H,W,col)=>box(x+dx,h,z+t,d,H,W,col);
 let at=(dx,h,t)=>[x+dx,h,z+t];
 b(3.39,y*.5,0,6.71,y,8.23,'#5b5152');block(16.81,z,6.31,8.28);
 for(let d of [0,6.76])tri(at(d,y,-w),at(d,y,w),at(d,peak,0),rockC);
 b(-.041,.22,0,.3,.61,8.21,'#55474a');
 clad('tuff',()=>{
 for(let i=0;i<19;i++){
  let Y=.513+i*.37,R=min(w,(peak-Y)*2.44);if(R<.07)break;
  for(let s=-R;s<R-.02;){
   let len=min(R-s,(i%2&&s===-R?.44:1.04)+.18*sin(i+s*49.59));
   let a=s+len*.5;s+=len;
   if(Y<2.69&&abs(a)<.67||Y>3.93&&Y<5.5&&abs(a)<.43)continue;
   if(len>.018)hewn(x+.018,Y,z+a,-1,len-.017,.354,.091+.019*cos(i*3+a),mul(rockC,.899+.155*(.5+.5*sin(i*8.17+s*16))))
  }
 }
 });
 for(let k of [-1,1]){
  let a=w*k;
  face(at(-.47,y,a),at(7,y,a),at(7,peak,0),at(-.47,peak,0),'#495062');
  face(at(-.51,y+.18,a),at(7,y+.18,a),at(7,peak+.17,0),at(-.51,peak+.17,0),cap);
  beam(at(-.43,y-.019,a),at(-.43,peak,0),.106,iron,7);
  beam(at(-.472,y+.12,a),at(-.472,peak+.144,0),.139,cap,8);
  b(-.023,2.85,k*3.958,.331,5.734,.314,'#807267');
  for(let f=0;f<16;f++){
   let t=(f+.41)*.249,h=peak-t*.41;
   b(-.156,h+.002,k*t,.464,.118,.102,inkWood);
   let L=.115+.23*pow(abs(cos(f*1.4+a)),6);
   cyl(x-.455,h-L,z+k*t,.003,.032,L,'#ccdfed',5)
  }
  for(let n=0;n<9;n++)b(-.082,.61+n*.562,k*3.995,.311,.346,.366,mul(rockC,1.17));
  for(let [Z,Y,r,H] of [[k*2.515,.71,.83,1.47],[k*2.54,3.67,.625,.97]]){
   b(-.078,Y+H/2,Z,.142,H,2*r,iron);
   let closed=j===2&&Y>3||j===1&&k===-1&&Y<1;
   if(!closed){
    b(-.16,Y+H/2,Z,.068,H-.08,2*r-.16,Y<1?'#f7b568':'#ffc06c');
    for(let f=-2;f<=2;f++)b(-.225,Y+H/2,Z+f*r*.325,.065,H,.041,iron);
    for(let h of [.08,.465,.926])b(-.224,Y+h*H,Z,.063,.051,r*2,iron);
    glow(x-.31,Y+H*.4,z+Z,r*3.13,'#ff982f',.245)
   }else{
    for(let f=-4;f<=4;f++)b(-.19,Y+H*.5,Z+f*r*.2,.18,H,.193*r,'#4f413a');
    for(let h of [.23,.77])b(-.3,Y+h*H,Z,.05,.069,r*2,iron)
   }
   for(let s of [-1,1])b(-.11,Y+.5*H,Z+s*r,.246,H+.179,.162,'#aba095');
   b(-.18,Y,Z,.398,.151,r*2+.32,'#76665e');b(-.247,Y+.075,Z,.306,.084,r*2+.304,cap);
   for(let i=0;i<11;i++){
    let pp=(a,d)=>at(-.278,Y+H+(.39+d)*sin(a),Z+cos(a)*(r+d));
    let lo=i*PI/11,hi=lo+.267;
    face(pp(lo,0),pp(lo,.194),pp(hi,.194),pp(hi,0),mul(rockC,i%2?1.23:1.05));
    tri(pp(lo,0),pp(hi+.019,0),at(-.166,Y+H,Z),closed?iron:'#9e714d')
   }
  }
 }
 b(-.194,1.65,0,.223,3.3,2.504,'#382e33');
 for(let i=-7;i<=7;i++)b(-.318,1.581,i*.142,.1,3.07,.134,j%2?'#57453c':'#804736');
 for(let n of [-1,1]){
  b(-.102,1.61,1.26*n,.35,3.242,.216,'#b2997f');
  for(let h of [.4,1.62,2.75]){b(-.411,h,n*.639,.073,.113,.952,iron);b(-.445,h,n*1.08,.114,.213,.123,'#4f4240')}
  b(-.411,1.659,n*.12,.071,.35,.044,'#edbd68')
 }
 b(-.37,3.39,0,1.12,.128,2.97,iron);b(-.396,3.5,0,1.153,.16,3.06,cap);
 b(-.087,4.626,0,.352,1.49,2.42,iron);
 b(-.26,4.627,0,.067,1.332,2.19,'#5a3327');
 for(let t of [-1,1])b(-.34,4.644,t*1.09,.061,1.382,.066,'#b28852');
 sign(x-.337,4.7,z,2.119,.642,['小樽倉庫','運河食堂','北の石倉','港町珈琲'][j],'#53392e','#f8dfb3',-PI/2,false);
 sign(x-.336,4.163,z,1.573,.239,['OTARU  No.1','UNGA  DINING','KITA   ISHI','MINATO  CAFE'][j],'#493c30','#e2bc7a',-PI/2,false);
 for(let a of [-1,1])beam(at(-.137,5.89,0),at(-.137,5.51,a*1.08),.061,inkWood);
 b(-.133,5.537,0,.138,.163,1.38,inkWood);
 for(let n=-1;n<=1;n++)b(-.21,5.55,n*.328,.042,.24,.186,'#292637');
 if(j===1||j===3){cyl(x+3.92,y+1.1,z-.75,.414,.327,3.29,'#823e31',12);cyl(x+3.92,y+4.27,z-.75,.413,.432,.192,iron,12);steamAt(x+3.92,y+4.53,z-.75,6.38)}
 // Dormant vines, clinging to the stone outside the lit bays.
 for(let h of [-1,1]){
  let p=at(-.381,.26,3.54*h);
  for(let i=0;i<14;i++){
   let Z=(3.6+.19*cos(2*i+j)-max(0,i-9)*.291)*h;
   let a=at(-.37,.47+i*.398,Z),b=at(-.355,.78+i*.401,Z-.32*h);
   beam(p,a,.029-i*.0014,'#382b32',4);beam(a,b,.014,'#382b32',4);
   beam(b,at(-.361,.836+i*.419,Z-.424*h),.008,'#674338',4);p=a
  }
 }
}
function quayDetails(){
 for(let j=0;j<=14;j++){
  let z=49.64+j*2.508;
  box(3.092,.118,z,.371,.244,2.49,'#69606a');
  box(3.092,.269,z,.409,.114,2.475,'#dce3ef');
  for(let k=0;k<5;k++)oval(3.086,.29,z+.49*k-.928,.199,.093+.043*cos(k*5+j),.355,'#e9e8f2',7);
  for(let k of [-1,1])for(let r=0;r<3;r++){
   let x=k<0?3.224:13.147;
   box(x,-.716+.276*r,z,.146,.261,2.498,r?'#514d57':'#363b48');
   if(r===2)box(x,-.18,z,.235,.149,2.48,'#b8bbca')
  }
  if(j%2===0){
   let x=12.96;
   cyl(x,-1.14,z,.116,.141,1.471,'#49383a',9);cyl(x,.331,z,.127,.111,.113,'#dce1ef');
   for(let h of [-.5,.056,.162])cyl(x,h,z,.156,.152,.081,'#2f3346',9);
   if(j)wire([x,.22,z-5.016],[x,.22,z],.431,.025,'#504235')
  }
 }
 for(let n=0;n<7;n++){
  let z=49.54+n*5.5,x=2.58;
  for(let Y of [.18,.284,.527,.79,2.32,2.63])cyl(x,Y,z,Y<.5?.172:.126,Y<.5?.153:.11,.07,'#353239',10);
  for(let i=-1;i<=1;i++)cyl(x,3.28+i*.167,z,.021,.043,.096,'#fff6ce');
  cyl(x,3.593,z,.382,.051,.233,'#dadde3',6);cyl(x,3.79,z,.073,.006,.192,'#413630');
  for(let j=0;j<8;j++)oval(x+.2*cos(2.06*j),.18,z+.234*sin(2.06*j),.256,.198,.27,'#e6eaf4',6);
  if(n%3===0){
   let a=-1.782;
   box(a,1.004,z+.31,.12,1.98,.12,'#4a3436');box(a,1.394,z+.31,.174,.581,1.47,'#533d3b');
   sign(a+.095,1.394,z+.31,1.372,.52,'小 樽 運 河','#314348','#fff5d9',PI/2,false)
  }
 }
 for(let j=0;j<5;j++){
  let x=-3.82-.57*(j%2),z=49.57+8.39*j;
  let p=[x,.05,z];beam(p,[x+.077,2.3,z],.124,'#46383a',7);
  for(let n=0;n<7;n++){
   let a=n*2.4+j*.41,X=x+.077,Y=1.81+.154*n,Z=z;
   for(let k=1;k<5;k++){
    let u=X+.524*cos(a),w=Z+.452*sin(a),v=Y+.41+.24*cos(k*4+j);
    beam([X,Y,Z],[u,v,w],.065/k,'#4c3e43',5);
    beam([X,Y+.047,Z],[u,v+.04,w],.033/k,'#e4e3eb',5);
    for(let m of [-1,1])beam([u,v,w],[u+.46*m,v+.397+.25*sin(a),w+.27],.019/k,'#413639',4);
    X=u;Y=v;Z=w;a+=.69*sin(k+j)
   }
  }
 }
}
function machiyaTop(q,i,H){
 let {x,z,s}=q,pale=['#c5ab8c','#d4c2a4','#af7453','#b59c84','#e4ba8e'][i],wood=i%2?'#52342a':'#432b28',slate='#30303b';
 let p=(u,h,t)=>[x-s*u,h,z+t],b=(u,h,t,a,y,d,c)=>cedarBox(...p(u,h,t),a,y,d,c);
 // Street-parallel ridge, projecting rafters and two rows of individual tile ends.
 clad('plaster',()=>box(...p(3.5,(3.15+H)*.5,0),7,H-3.15,7.96,pale));
 for(let d of [-1,1]){
  tri(p(0,H,d*3.984),p(7,H,d*3.984),p(3.5,H+1.417,d*3.984),mul(pale,.85));
  let u=d===-1?-.771:7.53;
  face(p(u,H,-4.075),p(u,H,4.075),p(3.5,H+1.436,4.075),p(3.5,H+1.436,-4.075),slate);
  b(u,H-.055,0,.161,.169,8.139,wood);
  for(let j=-16;j<=16;j++){
   let Z=j*.244;
   beam(p(u,H+.05,Z),p(3.5,H+1.473,Z),.052,'#44414a',6);
   if(u<0){beam(p(u,H-.117,Z),p(-.029,H-.04,Z),.041,wood,5);beam(p(-1.157,3.111,Z),p(.03,3.359,Z),.052,slate,6)}
  }
 }
 b(3.5,H+1.47,0,.234,.191,8.431,'#252734');b(3.5,H+1.61,0,.133,.112,8.46,slate);
 face(p(-1.15,3.09,-4.01),p(-1.15,3.09,4.01),p(.07,3.34,4.01),p(.07,3.34,-4.01),'#3b3640');
 for(let u of [3.238,H-.216])b(-.067,u,0,.178,.169,8.077,wood);
 for(let j=-2;j<=2;j++)b(-.057,(H+3.14)/2,1.948*j,.13,H-3.114,.146,wood);
 for(let r of [-1,1]){
  let y=H-.848;
  b(-.122,y,1.922*r,.089,1.085,3.572,wood);
  box(...p(-.17,y,1.922*r),.054,.956,3.383,i===2?'#eab778':i===0?'#c19b71':'#593f39');
  for(let j=-10;j<=10;j++)b(-.222,y,1.922*r+.158*j,.082,.994,j%4===0?.072:.042,i%2===0?wood:pale);
  b(-.241,y-.577,1.922*r,.36,.132,3.63,wood);b(-.26,y+.511,1.922*r,.323,.124,3.63,wood);
  if(i===1||i===2){
   b(-.36,y-.539,1.922*r,.731,.165,3.534,wood);
   for(let k=0;k<2;k++)b(-.68,y-.032-k*.126,1.922*r,.068,.062,3.431,wood);
   for(let k=-8;k<=8;k++)b(-.68,y-.271,1.922*r+.2*k,.058,.593,.045,wood)
  }
  // Timber lattice is set in front of a lower panel with narrow vertical boards.
  for(let j=0;j<16;j++)b(-.147,.359,r*(1.125+j*.177),.059,.613,.16,mul(wood,.9+.24*(j%3)));
  for(let j=0;j<19;j++)if(j<2||j>16)b(-.141,1.388,r*(1.086+j*.152),.091,1.374,j%3===0?.045:.024,wood);
  for(let h of [.712,2.045])b(-.208,h,r*2.491,.089,.049,2.891,wood);
  for(let j=0;j<12;j++){
   let a=r*(1.653+j*.172);
   beam(p(-.468,.042,a),p(-.392,.356,a),.015,'#ab8859',5);
   beam(p(-.392,.356,a),p(-.168,.674,a),.015,'#bd9968',5)
  }
  b(-.39,.351,r*2.573,.039,.067,2.08,wood);
  let X=x+.278*s;
  cyl(X,.01,z+3.811*r,.06,.064,3.238,'#52403a',8);
  for(let h of [.32,1.808,2.99])cyl(X,h,z+3.811*r,.075,.076,.072,'#99704a');
  for(let j=0;j<9;j++)b(6.859,2.114,j*.78-3.742,.359,.119,.151,wood)
 }
 let Y=H-.791;
 b(-.251,Y,0,.141,1.347,.467,wood);sign(x+s*.332,Y,z,.377,1.219,['茶寮若竹','花見版画','甘味祇園','風音工房','初花茶屋'][i],wood,'#e6c893',s*PI/2,true);
 if(i===0||i===2)steamAt(x-s*5.6,H+1.1,z+1.52,2.02)
}
function springDetails(){
 let wood='#49382f';
 for(let [x,z,s,n] of [[4.93,4.87,1,'御茶'],[10.85,7.37,-1,'木版画'],[4.9,15.92,1,'桜餅'],[10.89,16.45,-1,'風鈴']]){
  box(x,.224,z,.55,.411,.861,wood);box(x,.448,z,.625,.062,.916,'#b58356');
  for(let j=0;j<6;j++)box(x+s*.28,.25,z-.335+.133*j,.052,.31,.029,'#8e5d40');
  for(let j=0;j<2;j++){
   let Z=z-.22+.442*j;
   cyl(x,.472,Z,.17,.199,.33,j?'#ccae79':'#354949',10);
   for(let i=0;i<12;i++){
    let a=i*2.35+.31*j,h=.91+.312*cos(i*2),X=x+.142*sin(a),d=Z+.174*cos(a);
    beam([x,.73,Z],[X,h,d],.009,'#425127',4);
    for(let k of [-1,1]){
     let u=.096*k;
     tri([X,h,d],[X+.06,h+.025,d+u*.55],[X+u,h+.12,d+u],i%2?'#78924d':'#456735')
    }
    if(i%4===0)oval(X,h,d,.049,.061,.068,j?'#ffdba2':'#e95e56',6)
   }
  }
  for(let j of [-1,1])box(x,.77,z+.383*j,.065,1.33,.062,wood);
  box(x,1.288,z,.081,.387,.859,'#dbba82');sign(x+s*.045,1.291,z,.767,.319,n,'#ecce92','#503125',PI/2*s,false)
 }
 for(let j=0;j<2;j++){
  let x=j?11.22:4.55;
  for(let n=0;n<26;n++)box(x,.009,-5+n*1.076,.39,.047,1.044,n%2?'#837976':'#837779');
  for(let z of [1,11,17])for(let i=-6;i<=6;i++)box(x,.034,z+i*.069,.286,.012,.037,'#39373c')
 }
 for(let [x,z] of [[3.35,18.55],[12.49,19.21],[2,-7],[12.92,-4.51],[-1.7,28.7],[-18.5,70.77]]){
  let side=x>8?-1:1;
  for(let j=0;j<12;j++){
   let theta=2.38*j,X=x+.69*sin(theta),Z=z+.67*cos(theta),Y=2.41+.444*cos(j*1.4);
   let px=x,py=1.358,pz=z;
   for(let k=0;k<5;k++){
    let xx=X+(.327+.089*sin(j))*k*sin(theta),zz=Z+.292*k*cos(theta),yy=Y+sin(1.46*j+k)*.198+.092*k;
    beam([px,py,pz],[xx,yy,zz],.058/(k+1),wood,5);
    for(let b of [-1,1]){
     let e=xx+.211*b,f=yy+.166,g=zz+.119*sin(k);
     beam([xx,yy,zz],[e,f,g],.009,'#583929',4);
     for(let u=0;u<5;u++){
      let a=u*1.257;
      let q=(A,R)=>[e+R*sin(A),f+R*cos(A),g+.27*R*cos(A)];
      face([e,f,g],q(a-.55,.053),q(a,.084),q(a+.55,.046),u%2?'#f6acaf':'#ffe3d8')
     }
    }
    px=xx;py=yy;pz=zz
   }
  }
 }
 let bunch=[];
 for(let i=0;i<38;i++){
  let petal=separate(()=>{face([-.028,0,0],[0,.009,.047],[.025,0,0],[0,.008,-.036],i%2?'#ffbbb9':'#ffe1d7')});
  petal.userData.dynamic=true;bunch.push(petal)
 }
 updates.push(t=>{
  for(let [j,m] of bunch.entries()){
   m.visible=player.z<45&&player.x> -12;if(!m.visible)continue;
   let a=t*.115+j*.643,x=(j%2?11.17:4.91)+2.83*sin(a*3.141+j)+1.36*sin(a*7),z=18.91+3.47*cos(j+t*.481)-5.32*(a%1);
   m.position.copy(v(x,.091+4.52*(1-a%1),z));m.rotation.set(a*9.51,a*5.85,j*a)
  }
 })
}

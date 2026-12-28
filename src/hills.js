// One height field for feet, residents, steps, the raised temple and its two approaches.
function hillLevel(x,z){
 if(z>155&&x>.61)return 14.4+clamp((z-175)/54)*6.48;
 if(x<.61)return z>101&&z<103&&x<-5&&x>-13?-.29+.21*abs(sin((x+5)*PI)):0;
 if(z<78)return clamp((z-23)/8)*3.2;
 if(z>=112||z>=103&&x>=14&&x<=35)return 14.4;
 return 3.2+((x>=6&&x<14)||(x>42&&x<=50)?clamp((z-78)/34)*11.2:0)
}
function upperKyoto(){
 let moss='#7f8151';
 soil(-51,-12.89,74,164,-.008,moss);soil(-5.03,64,74,164,-.008,moss);
 soil(46,64,-14,74,-.008,moss);
 soil(35,64,31,65,3.2,'#b6997a');soil(.605,64,65,112,3.2,'#ad9572');
 soil(.605,64,112,163,14.4,'#a78665');
 wall(.483,.718,47.1,158);fenceZ(.72,47.79,111.97,3.2);fenceZ(.72,112,155,14.4);
 wall(25.3,60,23,31.03);
 for(let [a,b] of [[-12,-7.68],[-3.91,18.13],[21.87,35.13],[38.87,70.13],[73.87,101.13],[102.87,134.13],[137.87,156]]){
  wall(-12.89,-5.03,a,b);
  if(b>47)for(let x of [-12.95,-4.97])fenceZ(x,max(a,47.92),b,0)
 }
 for(let z of [72,136]){
  soil(-13.26,-4.67,z-1.92,z+1.92,.012,'#915639',-.52);
  for(let i=0;i<30;i++)box(-13.11+i*.287,.007,z,.279,.048,3.81,i%2?'#a26f50':'#a77354');
  for(let k of [-1,1]){
   fenceX(-13.21,-4.74,z+k*1.83,0,z===72?'#c23a1c':inkWood);
   for(let x of [-12.98,-5.05]){cyl(x,0,z+k*1.831,.122,.101,1.198,ironBlue);cyl(x,1.16,z+k*1.831,.15,.039,.162,brassK)}
  }
 }
 for(let k=0;k<8;k++){
  let x=-5.5-k;
  cyl(x,-1.16,102,.45,.504,.81,'#677471',10);
  if(k%3===1){
   for(let h of [-1,1])for(let s of [-1,1])rock(x+.34*h,-.46,102+.381*s,.165,.18,.221,'#8a8f80');
   rock(x,-.421,102+.51,.18,.17,.23,'#8a8f80')
  }
  rock(x,-.376,102,.475,.178,.51,'#93978b',10);
 }
 fenceX(-12.99,-4.91,101.08,-1.61);fenceX(-12.99,-4.91,102.92,-1.61);
 for(let z of [50,62,79,91,107,119,131,146]){
  willow(-13.53,z);willow(-4.23,z+2);
  streetLamp(-14.1,z+3.4);streetLamp(-3.78,z+4.4);
  for(let k=0;k<14;k++){let x=range(-12.2,-5.46);rock(x,-1.03,z+range(-1,1),.241,range(.21,.48),.28,'#7e7973')}
 }
 for(let z of [-6,4,15,37,48,59,70]){
  for(let x of [37,53]){
   if(x===37&&[4,48].includes(z))continue;
   facade(x,z,x===37?1:-1,9,kHeight(x,z))
  }
 }
 for(let j=0;j<9;j++){
  let x=33.65+j*2.48;cedar(x,0,22.44,range(3.5,6.6));cedar(x,3.2,31.53,range(3.2,6.7))
 }
 for(let x of [4.72,15.7,29])for(let z of [52.4,61,69.6]){
  if(x===15.7&&z===61)continue;
  facade(x,z,x<10?1:-1,8.41,3.2);
 }
 for(let x of [5.89,14.21])for(let j=0;j<5;j++){
  let z=48+j*6.4;streetLamp(x,z,3.2);
  if(j)wire([x,7.19,z-6.4],[x,7.19,z],.461,.012)
 }
 for(let i=0;i<41;i++)for(let k=0;k<6;k++)box(6.86+k*1.24+(i%2)*.21,3.192,47+i*.75,1.224,.041,.736,pick(['#ab9c86','#c1af98','#ae9b83']));
 board(3.57,46.61,'清水寺 ↑',3.2);board(18.6,74.56,'音羽の滝 →',3.2);board(41,75.3,'奥の院 ↑',3.2);
 board(-18.49,46.4,'↑ 白 川 南 通');board(-17.94,96,'飛び石 →');
 splitTown();gionBank();splitTown();kiyomizu();splitTown();breezePetals()
}
const brassK='#dea74d',vermilion='#c83e22',barkK='#442c29';
function blossom(x,y,z,r,c='#f8a29a'){
 block(x,z,.54,.57);beam([x,y,z],[x+.22,y+r*.57,z],r*.047,'#493633',7);
 for(let i=0;i<8;i++){
  let a=i*tau/8,xx=x+sin(a)*r*range(.19,.37),zz=z+cos(a)*r*range(.17,.39),h=y+r*range(.55,.95);
  beam([x+.16,y+.39*r,z],[xx,h,zz],.101,barkK,5);
  for(let j=0;j<4;j++){
   let color=blend(c,'#ffecd2',rand()*.72);
   rock(xx+range(-.132,.132)*r,h-r*.079+range(-.082,.085)*r,zz+range(-.114,.114)*r,r*.155,r*.177,r*.134,color,6)
  }
 }
}
function willow(x,z){
 block(x,z,.36,.39);
 beam([x,0,z],[x+.28,3.85,z],.163,'#494430',7);
 let m=separate(()=>{
  for(let j=0;j<14;j++){
   let a=tau*j/14,X=1.89*sin(a),Z=1.79*cos(a),Y=range(3.75,4.93),c=pick(['#73965b','#607b43','#7c9750','#576834']);
   beam([.22,2.86,0],[X,Y,Z],.061,barkK,4);rock(X,Y-.42,Z,.64,.61,.68,c,6);
   for(let k=0;k<3;k++)beam([X+.21*k,Y,Z],[X+.177*k+.38,range(.89,2.67),Z+.24],.047,c,3)
  }
 });m.position.copy(v(x,0,z));updates.push(t=>m.rotation.z=.041*sin(t*1.59+z))
}
function gionBank(){
 for(let z of [-6,4,14,24,34,44,54,64,76,87,109,120,131,142]){
  for(let x of [-44.1,-21.7]){
   if(x===-21.7&&z<50)continue;
   facade(x,z,1,8.83,0);
  }
 }
 for(let z=51;z<111;z+=4){
 let x=-.09;rock(x,0,z,.71,.99,1.73,'#47713a');
 if(z%3===0)cedar(x,0,z,range(4,7))
 }
 for(let z of [52,61,82,122,134,146]){blossom(-19.91,0,z,range(4.9,6.03));blossom(-41.64,0,z,range(5.9,7.02))}
 for(let z of [-7,2,11,20,30,39,121,133,148]){
  for(let k=0;k<6;k++)cedar(-31.4+range(-1.1,.9),0,z+range(-2,2.7),range(5.5,10.3))
 }
 for(let z of [3,24,43,56,64,81,114,129,149])streetLamp(-39,z);
 for(let z of [54,67,73,83,116,125,140])for(let x of [-31,-36])parasol(x,z,0,1.45,x===-31?'#be3022':'#e0a449');
 for(let i=0;i<21;i++){let z=48+i*1.04;box(-16.72,.005,z,5.22,.03,1.021,i%2?'#9c9289':'#aa9f92')}
 let x=-32,z=98;
 box(x,.127,z,15,.3,14,'#c7b891');block(x,z,15.1,14.1);
 for(let i=0;i<42;i++)box(x,.287,z-6.72+.33*i,14.71,.049,.117,'#e2d5b8');
 for(let [dx,dz,r] of [[-4,1,1.21],[2,-2,.944],[4,3,1.14]]){
  rock(x+dx,.3,z+dz,r,r*1.371,r*.86,'#656157',10);
  for(let i=0;i<3;i++){let m=separate(()=>ring(0,0,0,r+.28+i*.29,.042,'#a78d68',30));m.rotation.x=-PI*.5;m.position.copy(v(x+dx,.334,z+dz))}
 }
 fenceX(-41,-23,105.41,.1);
 for(let x of [-39,-34,-28,-25])cedar(x,0,107,5.6);
 sign(-32,1.11,90.73,1.68,.48,'石　庭',inkWood,'#ffe4af',0,false);box(-32,.51,90.78,.084,1.09,.082,barkK);
 for(let z=116;z<146;z+=1.429){
  let x=-34.4+sin(z*.43);
  for(let k of [-1,1])for(let j=0;j<4;j++){
   let X=x+4.4*k+range(-1.05,1.05),Z=z+j*.396;let h=range(7,12);
   cyl(X,0,Z,.143,.067,h,'#5d8435',6);
   for(let m=1;m<h;m+=1.61)cyl(X,m,Z,.15,.163,.071,'#aaae5c',6);
   rock(X,h-1.84,Z,1.39,2.2,1.51,'#588042',6)
  }
 }
}
function templeRoof(x,y,z,w,d,h,c='#393842',trim='#666272'){
 // Curved hip roof. All four eaves rise into the corners.
 for(let side=0;side<4;side++){
  let a=side*PI*.5,n=side%2?12:26;
  function point(u,f){
   let X=cos(a)*u+sin(a),Z=sin(a)*u-cos(a);
   return [x+X*(w-f*(w*.56))/2,y+h*(.25*f+.75*f*f)+pow(abs(u),4)*w*.036*(1-f),z+Z*(1-f)*d/2]
  }
  for(let j=0;j<n;j++){
   let u=2*j/n-1,v=u+2/n;
   for(let t=0;t<4;t++){
    let p=point(u,t/4),q=point(v,t/4),r=point(v,(t+1)/4),s=point(u,(t+1)/4);
    face(p,q,r,s,mul(c,1-.19*t/4+.052*(j%2)));
    if(!t){beam(p,q,.146,trim,6);beam([p[0],p[1]-.21,p[2]],[q[0],q[1]-.21,q[2]],.109,barkK)}
    if(j===0||!(j%3))beam(p,s,j===0?.119:.044,trim,4)
   }
  }
 }
 box(x,y+h+.04,z,w*.464,.414,.51,trim);
 for(let k of [-1,1])cyl(x+k*w*.229,y+h,z,.337,.102,.837,trim,8)
}
function kiyomizu(){
 for(let x of [10,46]){
  for(let i=0;i<70;i++){
   let z=78+(i+.5)*34/70,y=3.2+(i+1)*.16;
   box(x,(y+3.1)/2,z,8,y-3.1,34/70,'#947f6b');
   for(let j=-1;j<=1;j++)box(x+j*2.65,y,z,2.64,.033,.477,pick(['#a89885','#bfb29f','#c6b49b']));
   for(let k of [-1,1]){
    let X=x+k*3.925;
    if(!(i%3))box(X,y+.51,z,.146,1.068,.145,barkK);
    beam([X,y+.98,z-.252],[X,y+1.143,z+.252],.069,barkK);
    if(!(i%11)&&x===10){cyl(X,y+1.09,z,.225,.219,.63,'#ff9433');glow(X,y+1.47,z,2.9,'#ff992a',.61)}
   }
  }
  for(let k of [-1,1])wall(x+4*k-.07,x+4*k+.07,78,112)
 }
 for(let [a,b] of [[.6,6],[35,42],[50,56]])fenceX(a,b,112,14.4);
 fenceX(14,35,103,14.4);fenceZ(35,103,112,14.4);
 for(let z of [79,89,99,107])for(let x of [3.41,52.75]){cedar(x,3.2,z,range(8,15));blossom(x-1.4,3.2,z-1.11,6.6)}
 for(let [x,z,h] of [[15.58,82,7],[18.39,87,6.3],[20.4,94,5],[16.2,99,8.4],[33.45,88,6],[30,81,6],[38.9,84,6.9],[40,103,8.16],[14.8,90,8.3]])blossom(x,3.2,z,h);
 for(let j=0;j<17;j++)cedar(range(51.82,55.84),3.2,range(79,111),range(5,14));
 redGate(10,6.52,88);
 for(let [x,z] of [[1.75,119],[1.86,132],[2.45,142],[13,138],[23,133],[39,138],[52,123],[54,114],[39,117]])blossom(x,14.4,z,6);
 // timber stage and its deep undercroft
 let dark='#593528',oak='#8d553b';
 for(let i=0;i<=7;i++)for(let j=0;j<4;j++){
  let x=14.56+i*2.83,z=103.58+j*2.66;
  cyl(x,3.2,z,.59,.51,.61,'#8a8177',8);cyl(x,3.7,z,.329,.283,10.57,dark,10);
  for(let k=0;k<4;k++){
   let y=5.86+2.32*k;
   if(!i)box(24.5,y,z,21.91,.281,.273,oak);
   if(!j)box(x,y+.31,107.46,.226,.257,9.78,oak);
   box(x,y+.29,z,.78,.44,.72,dark)
  }
 }
 box(24.5,14.08,107.5,21.32,.49,9.27,'#57392b');
 for(let i=0;i<54;i++)box(14.194+i*.389,14.363,107.51,.384,.101,9.12,pick(['#bc9166','#bd8c63','#cc9d70']));
 for(let k=0;k<42;k++)box(14.3+.498*k,14.88,103,.075,.89,.08,'#79462d');
 box(24.5,15.42,103,21.16,.181,.19,'#a75b32');
 for(let i=0;i<8;i++){
  let X=14.56+i*2.83;box(X,15,103,.239,1.27,.241,dark);cyl(X,15.64,103,.21,.091,.259,brassK)
 }
 let x=25,y=14.4,z=121;
 box(x,y+3.28,z,19,6.63,9.07,barkK);block(x,z,19,9.2);
 for(let i=-4;i<=4;i++){
  let X=x+i*2.15;
  box(X,y+2.91,z-4.59,1.79,5.1,.12,i%2?'#a86c3e':'#f8b567');
  for(let j=-3;j<=3;j++)box(X+.229*j,y+3.17,z-4.77,.083,4.69,.114,dark);
  for(let Z of [111.13,115.83]){
   cyl(X,y,Z,.298,.257,6.26,dark,10);block(X,Z,.527,.533);
   for(let j=0;j<4;j++)box(X,y+5.14+j*.34,Z,.84+j*.297,.296,1.06+j*.522,j%2?oak:dark)
  }
  if(i%2===0){cyl(X+1.03,y+3.58,111.1,.269,.272,.842,'#ffb953',12);glow(X+1.03,y+4.031,111.11,3.41,'#ffae49',.58)}
 }
 for(let k of [4.86,5.53,6.11])box(x,y+k,111.19,22.86,.277,.327,oak);
 box(x,20.63,118.65,22.73,.33,17.59,dark);
 templeRoof(x,20.81,118.82,28,22.36,6.86,'#4e403b','#60514a');
 sign(25,19.82,110.91,2.46,.903,'清 水 寺',inkWood,'#deb579',0,false);
 for(let i=0;i<3;i++){
  let h=14.4+i*3.37;
  box(8,h+1.46,125,5.86,3.06,5.91,vermilion);
  for(let k=-2;k<=2;k++)box(8+k*1.134,h+1.43,121.991,.901,1.85,.109,'#ffdeaa');
  templeRoof(8,h+2.87,125,10.75-i,9.37-i,1.82)
 }
 block(8,125,6,6);cyl(8,25.62,125,.21,.07,4.8,brassK);
 for(let i=0;i<9;i++)cyl(8,26.81+i*.308,125,.55-i*.036,.44-i*.033,.109,'#423e3f');
 for(let i=0;i<11;i++){
  let X=16.34+2.4*i;cedar(X,3.2,110.86,range(6.38,11.1),false)
 }
 for(let i=0;i<13;i++){
  let z=79.47+i*2.43;
  for(let X of [14.29,41.71]){
   if(X<15&&z>=102.98)continue;
   let r=.41+rand()*.56;rock(X,3.2,z,r,1.06+r,.92,'#647442');
  }
 }
 for(let z of [120,131,144])for(let x of [4,15,37,50])streetLamp(x,z,14.4);
 for(let i=0;i<7;i++){
  let X=3.47+i*8;cedar(X,14.4,149,range(7,12));cedar(X+3,14.4,143,range(6,9))
 }
 for(let x of [18.4,30.8,43]){facade(x,140,1,8.16,14.4)}
 templeRoof(46,18.64,128,12.3,10.1,3.4);
 for(let j of [-1,1])for(let k of [-1,1]){cyl(46+j*4.71,14.4,128+k*3.27,.246,.227,4.6,barkK);block(46+j*4.71,128+k*3.27,.45,.45)}
 fallsK()
}
function redGate(x,y,z){
 for(let i of [-1,1]){
  for(let j of [-1,1]){let X=x+2.691*i,Z=z+j*1.12;cyl(X,y-.6,Z,.334,.326,6.99,vermilion);block(X,Z,.6,.61);cyl(X,y-.54,Z,.4,.37,1.1,'#767575')}
  box(x+3.36*i,y+1.92,z,1.33,4.84,3.23,vermilion);
  for(let k=0;k<6;k++)box(x+(2.86+.211*k)*i,y+2.23,z-1.66,.129,3.74,.14,'#79291d')
 }
 box(x,y+4.48,z,9.29,.34,3.82,vermilion);box(x,y+5.89,z,7.88,2.61,3.2,'#ffe9c3');
 for(let i=-4;i<=4;i++)box(x+i*.938,y+5.89,z-1.65,.224,2.72,.224,vermilion);
 for(let k of [4.94,5.31,6.89])box(x,y+k,z-1.94,9.28,.146,.17,vermilion);
 templeRoof(x,y+7.36,z,11.54,6.83,2.57);sign(x,y+4.698,z-2.12,1.7,.727,'仁 王 門','#243743','#f7cf8a',0,false)
}
function fallsK(){
 let x=36,z=98;
 box(x,3.5,z,5.17,.59,3.35,'#6c6c64');box(x,3.807,z,4.83,.04,3.08,'#649597');block(x,z,5.2,3.4);
 for(let k of [-1,1])cyl(x+2.24*k,3.6,z+.4,.184,.162,4.19,barkK);
 templeRoof(x,7.8,z+.69,6.64,4.17,1.28);
 for(let k=-1;k<=1;k++){
  let X=x+k*1.42;
  box(X,7.39,z,.312,.25,2.4,'#826049');cyl(X,3.83,z-1.13,.068,.031,3.46,'#ade1e8',9);
  let m=separate(()=>{for(let i=0;i<18;i++)rock(range(-.194,.194),range(0,.49),range(-.16,.17),.048,.081,.055,'#d6ffff',4)});
  m.position.copy(v(X,3.853,z-1.13));updates.push(t=>{m.scale.y=.68+.31*sin(11*t+k);m.rotation.y=t*3.43})
 }
 sign(36,7.77,96.53,1.71,.488,'音 羽 の 瀧',barkK,'#f9dcab',0,false)
}
function breezePetals(){
 let q=separate(()=>{for(let j=0;j<780;j++){
  let x=range(-32,32),y=range(0,10),z=range(-30,30);
  tri([x,y,z],[x+.076,y+.038,z],[x-.04,y+.058,z+.044],pick(['#ffe6cd','#ff8596','#ffcfbb']))
 }});
 q.userData.dynamic=true;
 updates.push(t=>{q.position.set(player.x+1.6*sin(t),kHeight(player.x,player.z)+.6*sin(t*1.25),-player.z+sin(t*.43)*2.75);q.rotation.y=t*.092})
}

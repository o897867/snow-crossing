// The port opens north of the original shops, and west behind the station.
function northPort(){
 const ice='#c8d2e5';
 soil(-74,-42,-23,68,-.004,ice);
 soil(-73,3.2,68,86,-.002,ice);soil(13.2,44,68,86,-.002,ice);
 soil(-73,-1.8,86,156,-.002,ice);soil(18.2,44,86,156,-.002,ice);
 wall(-71,-6.95,-33,-22.9);wall(-1.02,42,-33,-22.9);
 wall(27.25,42,-23,48);wall(20.3,27.25,35.8,47.7);
 for(let [a,b] of [[-23,-18.17],[-13.82,-2.16],[2.16,17.84],[22.16,37.84],[42.16,86]])wall(3.2,13.2,a,b);
 for(let [a,b] of [[86,90.75],[95.25,140.75],[145.25,154]])wall(-1.8,18.2,a,b);
 fenceX(-68,-20,-22.82,0);fenceX(-1.8,3.16,86,0);fenceX(13.25,18.2,86,0);
 fenceZ(3.08,49,86,0);fenceZ(13.31,49,86,0);
 for(let x of [-1.88,18.28])for(let [l,r] of [[86,90.75],[95.25,140.75],[145.25,151.3]])fenceZ(x,l,r,0,ironBlue);
 for(let z of [93,143]){
  soil(-2.19,18.6,z-2.22,z+2.22,.019,'#666975',-.62);
  for(let k of [-1,1]){
   fenceX(-2.1,18.5,z+2.17*k,0,ironBlue);
   box(8.2,1.05,z+2.17*k,20.5,.095,.23,ice);
   for(let j=0;j<17;j++){let x=-1.81+j*1.18;beam([x,-.64,z+2.16*k],[x+.58,-.069,z+2.16*k],.074,ironBlue);beam([x+1.16,-.64,z+2.16*k],[x+.58,-.069,z+2.16*k],.074,ironBlue)}
  }
  for(let x of [-2.5,18.9])for(let k of [-1,1])streetLamp(x,z+2.34*k)
 }
 for(let j=0;j<4;j++){
  let z=53.33+j*8.28;house(13.81,z,-1,8.19,5.87+(j%2)*.61,'kura',0,['小 樽 倉 庫','運 河','北 海 製 罐','港 倉 庫'][j]);block(16.81,z,6.31,8.28);
  for(let k of [-1,0,1]){
   let Z=z+k*2.55;box(13.65,1.5,Z,.24,2.94,1.79,'#473330');
   for(let d of [-.48,0,.48])box(13.51,1.773,Z+d,.046,1.42,.44,'#ffbc61');
   glow(13.2,1.49,Z,4,'#ff981c',.51);
   for(let h=0;h<10;h++)cyl(13.12,5.48+range(-.34,.28),Z+h*.23-.97,.002,.045,range(.24,.53),'#e4ffff',5)
  }
  for(let i=0;i<8;i++)box(13.297,3.34+i*.332,z,.14,.021,8.17,'#554c52');
  for(let k of [-3.82,3.82])box(13.28,3.02,z+k,.27,6,.31,'#8a7974')
 }
 for(let j=0;j<33;j++){
  let z=49.54+j*1.1;
  for(let k=0;k<4;k++)box(1.85-k*.91,.001,z,.9,.02,1.087,pick(['#a99ca1','#a9a4a1','#b3a69d']));
  if(j%5===0)streetLamp(2.58,z);
  if(j%3===0)snowLamp(-1.34,z,.9);
 }
 for(let z=100;z<150;z+=8.5)for(let x of [-2.49,18.94])streetLamp(x,z);
 sign(13.17,5.13,53.33,3.68,.93,'小 樽 倉 庫','#51352c','#f3d998',-PI/2,false);
 for(let [x,z] of [[6,64],[11,76],[2,100],[12,123],[5,135],[15,111],[3,116]])boat(x,z,1.41);
 for(let z of [102,122,133]){
  let x=z===122?1:15;
  let m=separate(()=>{
   box(0,.21,0,2.61,.78,6.91,'#235076');box(0,.55,0,2.68,.19,7.22,'#d0b398');
   box(0,1.264,-1.045,2.12,1.37,2.36,'#f2e4d8');box(0,1.54,-1.04,2.17,.611,2.42,'#446278');
   box(0,2,-1.04,2.53,.17,2.66,'#bd4836');cyl(0,1,1.04,.084,.05,4,'#483336');
   beam([-1,.81,2],[0,4.81,1.04],.029,ironBlue);beam([1,.81,2],[0,4.81,1.04],.029,ironBlue);
   for(let j=-3;j<=3;j++){let Z=j*.87;for(let s of [-1,1])box(s*1.23,.97,Z,.061,.75,.07,ironBlue)}
  });m.userData.dynamic=true;
  updates.push(t=>{m.position.copy(v(x,waterY+.074*sin(t+z),z));m.rotation.z=.047*cos(t*1.2+z)})
 }
 for(let z of [54,69,82,100,113,128,144]){for(let x of [33.7,...(z<90?[-10]:[])]){
  house(x,z,x<0?1:-1,10.74,range(5.9,8.2),'kura',0);block(x+(x<0?-3:3),z,6.42,10.9)
 }}
 for(let z of [100,104,115,123,124,136])for(let k=0;k<3;k++)crates(30.4+k*1.12,z,1+(k%2));
 cranePort(23.6,111);cranePort(25.4,135);
 for(let j=0;j<5;j++){
  let z=53+j*7.3;
  for(let i=0;i<3;i++){let x=5.13+i*2.73;
   cyl(x,-1.01,z,.202,.187,.31,'#ffb34b');glow(x,-.764,z,1.56,'#ff9430',.67)}
 }
 splitTown();westRail();splitTown();
}
function cranePort(x,z){
 block(x,z,3.89,4);
 for(let h of [-1,1])for(let i of [-1,1])beam([x+1.72*h,0,z+1.8*i],[x+.72*h,5.04,z+.77*i],.22,'#92392c');
 box(x,5.69,z,3.88,1.54,3.98,'#d57b28');box(x,6.38,z,3.72,.71,3.84,'#293348');
 let m=separate(()=>{
 for(let j of [-1,1]){
 beam([0,0,j*.64],[-9,6,j*.64],.19,'#d16b2b');beam([0,1.2,j*.64],[-9,7.2,j*.64],.152,'#e99235');
 for(let k=0;k<9;k++)beam([-k,k*2/3+(k%2)*1.2,j*.64],[-k-1,(k+1)*2/3+(1-k%2)*1.2,j*.64],.101,'#d38734')
 }
 beam([-9,7.23,0],[-9,-.4,0],.045,ironBlue);box(-9,-1,0,.88,1.27,.82,'#ed9c24')
 });m.position.copy(v(x,6.91,z));m.userData.dynamic=true;
 updates.push(t=>{let k=town.log.solved.includes(2)?.09:1;m.rotation.y=.21*k*sin(t*.36+z);m.rotation.z=.09*k*sin(t*.48)})
}
function westRail(){
 let x=-32.5;
 soil(x-2.09,x+2.09,-22,151,.009,'#a9a8b6',-.1);
 for(let i=0;i<211;i++){
  let z=-21.2+.812*i;
  box(x,.018,z,2.66,.055,.241,pick(['#725b56','#544650','#886961']));
  if(i%3===1){box(x+1.13,.064,z,.43,.083,.27,P[4]);box(x-1.04,.059,z,.66,.074,.24,P[4])}
 }
 for(let k of [-1,1]){
  box(x+k*.618,.076,64,.087,.103,172,'#433842');box(x+k*.618,.135,64,.132,.038,172,'#8f8485');
  for(let z=-19;z<150;z+=5.72){snowLamp(x+k*1.98,z);if(k===1&&z>30&&rand()>.54)cedar(x+4,0,z,range(4,6.7))}
 }
 for(let z of [-9,11,29.1,48,76,96,127,144]){
  for(let k of [-1,1]){
   let X=x+2.97*k,Z=z+k*2.18;block(X,Z,.327,.327);
   for(let i=0;i<8;i++)box(X,i*.396+.198,Z,.167,.397,.17,i%2?'#d29228':'#312f32');
   for(let s of [-1,1]){beam([X-.64,2.52+s*.578,Z],[X+.64,2.52-s*.578,Z],.074,'#f8c334');cyl(X+s*.247,1.81,Z,.159,.147,.212,'#ac2b20')}
  }
 }
 for(let z of [-13,5,22,39,56,74,91,108,125,142]){
  let x=-38;
  cyl(x,0,z,.129,.095,7.56,'#6b635f',8);box(x,6.64,z,2.78,.123,.143,ironBlue);block(x,z,.232,.235);
  if(z<140)for(let dx of [0,1,-1])wire([x+dx,6.68,z],[x+dx,6.68,z+(z===-13||z===56?18:17)],.59,.018)
 }
 for(let z of [-16,-7,29,38,60,69,81,95,105,126,135,144]){
  for(let x of [-58,-45]){
   if(z===60&&x===-45||z===105&&x===-58)continue;
   let s=x<-50?1:-1;
   facade(x,z,s,8.8,0,true);if(x<-50)wall(-68,-63,z-4.5,z+4.5)
  }
 }
 board(-27,4,'← メルヘン交差点');board(-29,39,'旧手宮線　↑ 色内');board(-4.3,50,'北運河　↑');board(23,96,'北 浜 岸 壁');board(-23.2,94,'運 河 公 園');
 railStop();musicHall();stoneBank();
 for(let x of [-5.9,-23.3])for(let z of [98,107,125,137,147]){cedar(x,0,z,range(5,9));drift(x,0,z,1.72,.76,1.42)}
 for(let i=0;i<24;i++){let a=i*tau/24;snowLamp(-14+4.3*sin(a),110+4.3*cos(a))}
 fountain(-14,110,0);
 for(let z of [-14,1,12,26,44,53,86,114,135,146])streetLamp(-41,z);
 train(-72,5.21,0,false);
}
function facade(x,z,s,w,y,frost=false){
 let h=range(4.61,6.37),wood=pick(['#573535','#62392c','#513029','#493137']),gl=pick(['#e79852','#eab378','#ffd38c','#f1bd73']);
 block(x-s*3,z,6.19,w);
 function b(a,h,r,b,c,d,col){box(x+a*s,y+h,z+r,b,c,d,col)}
 b(-3,h/2,0,6,h,w,pick(frost?['#95736a','#90756a','#8b6359']:['#dfbd93','#d1a97c','#ecd1a5']));
 for(let i of [1.43,3.87]){
  b(.024,i,0,.106,1.83,w-.45,wood);b(.091,i,0,.07,1.49,w-.87,gl);
  for(let j=-w/2+.48;j<w/2-.31;j+=i>3?.29:.191)b(.152,i,j,.098,1.62,.062,wood);
  for(let k of [-.67,0,.67])b(.166,i+k,0,.12,.058,w-.41,wood)
 }
 // Timber returns, rear windows, service doors and ceramic roof caps.
 for(let k of [-1,1]){
  for(let h0 of [.36,2.73,4.96])b(-3,h0,k*w*.5,6.15,.13,.123,wood);
  for(let u of [-.29,-2.06,-4.03,-5.87])b(u,2.64,k*w*.5,.119,5.27,.143,wood);
  for(let j of [-1,1]){
   b(-3+j*1.07,3.69,k*(w*.5+.071),1.33,1.27,.074,wood);b(-3+j*1.07,3.69,k*(w*.5+.119),1.13,1.12,.05,gl);
   b(-3+j*1.07,3.69,k*(w*.5+.159),.058,1.19,.057,wood)
  }
 }
 for(let y0 of [.42,2.77,4.96])b(-6.08,y0,0,.173,.128,w+.14,wood);
 for(let i=0;i<=8;i++)b(-6.07,2.54,w*(i/8-.5),.123,5.11,.073,wood);
 for(let j of [-2,0,2]){
  b(-6.09,3.74,j,.159,1.31,1.4,wood);
  for(let m of [-1,1])b(-6.198,3.74,j+m*.321,.071,1.1,.549,gl)
 }
 b(-6.094,1.298,.32,.21,2.54,1.48,wood);
 for(let j of [-1,1])b(-6.215,1.699,.32+j*.31,.051,.661,.52,gl);
 b(.248,1.27,0,.19,2.56,1.76,inkWood);
 for(let k of [-1,1]){
  b(.376,1.63,k*.404,.072,1.26,.736,gl);b(.156,2.55,k*(w/2-.123),.32,5.1,.213,wood);
  for(let j=0;j<4;j++)b(.45,1.637,k*(.134+j*.169),.06,1.22,.043,wood)
 }
 for(let h0 of [2.71,5.09]){
  let p=(a,h,j)=>[x+s*a,y+h+h0,z+j];
  let r=w/2+.1;face(p(1,-.16,r),p(1,-.16,-r),p(-1,.47,-r),p(-1,.47,r),frost?P[4]:'#424252');
  b(1,-.217+h0,0,.157,.166,w+.2,wood);b(-3,h0+.37,0,5.85,.19,w+.17,frost?P[4]:'#3b404a');
  for(let i=0;i<r*2;i+=.231)b(1.013,h0-.096,i-r,.19,.113,.19,frost?P[4]:'#737383')
 }
 let color=pick(['#9d3a2c','#245052','#39465e','#713141']);
 for(let i=-2;i<=2;i++)b(.806,2.165,i*.414,.04,.671,.391,color);
 sign(x+s*.85,y+2.154,z,1.234,.35,pick(frost?['硝 子','喫 茶','海 産','菓 子']:['町 家','甘 味','茶 屋','京 料 理','染 物']),color,'#ffe3ae',s*PI/2,false);
 b(.56,2.36,1.861,1.214,.083,.092,wood);
 cyl(x+s*1.02,y+1.681,z+1.86,.216,.223,.62,'#eb5631',8);
 glow(x+s*1.11,y+1.95,z+1.86,2.26,'#ff9a3c',.51)
}
function railStop(){
 let x=-28,z=57;box(x,.27,z,4,.55,13.8,'#837774');block(x,z,4,13.8);
 box(x,1.97,z,3.5,2.86,7,'#83533c');
 for(let i=-2;i<=2;i++)box(x-1.77,2.21,z+i*1.212,.087,.94,1.1,'#ffb766');
 box(x,3.52,z,5,.39,8.63,inkWood);box(x,3.8,z,5.1,.24,8.73,P[4]);
 sign(x-1.86,3.031,z,2.31,.6,'い ろ な い','#f8eace','#184345',-PI/2,false);
 for(let x of [-30,-27])for(let Z of [51,63])box(x,1.83,Z,.113,2.61,.124,ironBlue);
 box(-28.61,3.25,z,4.81,.184,13.28,inkWood);box(-28.61,3.39,z,4.98,.115,13.29,P[4]);
}
function musicHall(){
 const x=-56,z=14,wall='#a05544',trim='#c4a382';
 box(x,5.84,z,18.6,4.32,10,wall);
 for(let j=0;j<38;j++){
  let Y=j*.212;if(Y<3.64)continue;box(x,Y,z-5.007,18.6,.014,.022,'#6e3b36');
  for(let a=-9.2+(j%2)*.384;a<9.3;a+=.785)box(x+a,Y+.098,z-5.014,.018,.21,.018,'#76392c')
 }
 for(let j of [-1,1])for(let k=0;k<13;k++)box(x+j*9.1,.309+k*.61,z-5.02,k%2?.424:.72,.597,.22,trim);
 for(let h of [4,7.95])box(x,h,z,19.1,.34,10.4,trim);
 for(let i=-3;i<=3;i++)for(let y of [1.46,5.61]){
  if(!i&&y<3)continue;let X=x+i*2.47;
  box(X,y+.45,z-5.086,1.4,2.39,.16,inkWood);
  for(let k of [-1,1])box(X+k*.285,y+.412,z-5.193,.49,1.99,.084,'#fda659');
  for(let j=0;j<11;j++){
   let p=(k,r)=>[X+r*cos(PI*k/11),y+1.43+r*sin(PI*k/11),z-5.223];
   tri([X,y+1.42,z-5.222],p(j,.641),p(j+1,.641),'#ffb762');
   face(p(j,.71),p(j+1,.71),p(j+1,.93),p(j,.93),j===5?trim:'#7d3e2e')
  }
  box(X,y-.734,z-5.182,1.58,.154,.328,trim)
 }
 for(let k of [-1,1]){
  face([x-9.87,8.19,z+k*5.39],[x+9.87,8.19,z+k*5.39],[x+9.87,11,z],[x-9.87,11,z],P[4]);
  tri([x+k*9.31,8,z-5.14],[x+k*9.31,8,z+5.14],[x+k*9.31,11,z],wall)
 }
 sign(x,4.04,z-5.34,4.71,.86,'小樽オルゴール堂','#593528','#ffe8ad',0,false);
 for(let j of [-1,1])streetLamp(x+j*4,z-6.24);
 steamClock(-52.8,2.15)
}
function steamClock(x,z){
 let metal='#584032',brass='#d49952';
 block(x,z,1.46,1.46);
 for(let [y,w,h,c] of [[.18,1.53,.36,metal],[.55,1.29,.43,brass],[2.16,1.07,2.92,metal],[3.48,1.39,.28,brass],[4.15,1.36,1.21,metal],[4.84,1.53,.19,brass]])box(x,y,z,w,h,w,c);
 for(let k of [-1,1])for(let j of [-1,1])cyl(x+k*.548,.78,z+j*.548,.072,.086,2.61,brass);
 for(let i=0;i<4;i++){
  let m=separate(()=>{
   box(0,2,-.546,.862,2.26,.06,'#303642');for(let j=-1;j<=1;j++)cyl(.211*j,1.1,-.623,.081,.086,1.78,brass);
   ring(0,4.153,-.694,.493,.053,brass,28);
   for(let j=0;j<24;j++){let a=tau*j/24,b=tau*(j+1)/24;tri([0,4.15,-.696],[.49*cos(a),4.15+.49*sin(a),-.696],[.49*cos(b),4.15+.49*sin(b),-.696],'#fff2c2');
    if(j%2===0)beam([.39*cos(a),4.15+.39*sin(a),-.714],[.472*cos(a),4.15+.472*sin(a),-.714],.022,metal,4)}
   beam([-.234,4.3,-.731],[0,4.15,-.731],.037,metal);beam([.09,4.54,-.731],[0,4.15,-.731],.025,metal)
  });m.position.copy(v(x,0,z));m.rotation.y=i*PI*.5
 }
 for(let i=-2;i<=2;i++)cyl(x+i*.238,4.9,z,.076,.093,.92-abs(i)*.21,brass);
 let steam=Array.from({length:13},()=>glow(x,5.41,z,1.5,'#ffe8c8',.52)),was=-1;
 updates.push(t=>{
  let q=(t+1)%25,f=town.log.solved.includes(1);
  if(q<.23&&was>.23&&hypot(player.x-x,player.z-z)<26&&town.log.song)playStrip(town.log.song);else if(f&&q<.23&&was>.23&&hypot(player.x-x,player.z-z)<26)[72,76,79,83,81].forEach((n,i)=>note(n,.21*i,.064,1.4));
  was=q;
  steam.forEach((m,i)=>{let a=(t*.732+i*.0769)%1;m.position.copy(v(x+.422*sin(i)+a*a,5.39+a*3.2,z+.311*cos(i)));m.material.opacity=(.52-.51*a)*(q<4||f?1:.21);m.scale.setScalar(1.05+a*2.6)})
 })
}
function fountain(x,z,y){
 block(x,z,5.2,5.2);cyl(x,y,z,2.76,2.65,.51,'#7a7371',24);cyl(x,y+.51,z,2.51,2.51,.034,'#6b98b1',24);
 cyl(x,y+.54,z,.429,.26,1.83,'#c1a88b');cyl(x,y+2.12,z,.483,1.191,.39,'#d2bc9d',16);
 for(let j=0;j<10;j++){let a=j*tau/10;beam([x+1.08*cos(a),y+2.46,z+1.08*sin(a)],[x+1.46*cos(a),y+.51,z+1.46*sin(a)],.043,'#b8e0ef')}
}
function stoneBank(){
 let x=-15,z=132,c='#b5a591';
 block(x,z,20.31,10.32);box(x,4.5,z,20,9,10,c);
 for(let k of [0,4.12,8.66,9.33])box(x,k+.16,z,20.5,.32,10.46,'#e1cbb2');
 for(let i=-4;i<=4;i++){
  let X=x+i*2.24;
  for(let y of [1.92,6.18]){
   box(X,y,z-5.13,1.52,2.71,.211,'#594e4c');box(X,y,z-5.274,1.28,2.46,.077,'#ffc482');box(X,y,z-5.35,.086,2.53,.082,inkWood);
   box(X,y+.61,z-5.34,1.4,.073,.094,inkWood)
  }
  cyl(X-1,0,z-5.28,.176,.173,8.54,c,8)
 }
 for(let k of [-1,1])face([x-10.33,9.5,z+k*5.45],[x+10.33,9.5,z+k*5.45],[x+8,12,z],[x-8,12,z],'#445c63');
 tri([x-3.8,9.5,z-5.5],[x+3.8,9.5,z-5.5],[x,11.32,z-5.5],'#d5bda1');
 sign(x,4.38,z-5.683,4.16,.746,'旧日本郵船 小樽支店','#524940','#ffe5ac',0,false)
}

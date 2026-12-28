// West of the old shops. One continuous terrain surface, from the forecourt to the mountain.
const westSites=[[-80,22,'小樽站正门'],[-87,23,'车站大厅'],[-91,20,'雪国站台'],[-82.4,50,'三角市场'],[-74,35,'站前巴士站'],[-116,84,'船见坂'],[-149,84,'海见台'],[-151,23,'缆车山麓站'],[-199,24,'天狗山展望台'],[-198,91,'天狗山神社'],[-116,123,'雪原公园'],[-73,135,'手宫巴士站']];
function westY(x){return 11.88*clamp((-x-101)/54)+22.1*clamp((-x-158)/30)}
function westName(x,z){return x<-187?z<60?'天狗山 · 展望台':z<115?'天狗山神社':'天狗森林':x<-154?'天狗山麓':x<-101?z>105?'雪原公园':z>76&&z<92?'船见坂':'山手住宅区':x<-90&&z<74?'小樽站 · 站台':z>39&&z<71&&x<-78?'三角市场':x<-81&&z>10&&z<35?'小樽站 · 大厅':z<39?'稻穗 · 站前':'手宫通'}
function coveredWest(x,z){return (x< -80&&x> -92.7&&z>11&&z<34)||(x< -79&&x>-86&&z>=39&&z<=70)}
function slopeQuad(x,u,z,v,h,c){face([x,westY(x)+h,z],[x,westY(x)+h,v],[u,westY(u)+h,v],[u,westY(u)+h,z],c)}
function inaho(){
 hillSnow();slopeSkyline();
 let t=town;
 wall(-212,-70,-32,-22.89);soil(-101,-74,-23,154,-.008,'#c4d1e2');soil(-74,-42,68,154,-.011,'#c3ccdf');
 for(let [a,b] of [[-213,-188],[-188,-158],[-158,-155],[-155,-101]]){
  slopeQuad(a,b,-22.9,154,0,'#c3cee4');
  face([a,westY(a),-22.9],[b,westY(b),-22.9],[b,-1,-22.9],[a,-1,-22.9],'#627386');
  slopeQuad(a,b,80,88,.012,'#66707e');
  for(let z of [80.3,87.7])slopeQuad(a,b,z,z+.09,.028,'#d2d4cb');
  for(let j=0;j<8;j++){let x=lerp(a,b,j/8);slopeQuad(x,x+(b-a)/19,84,84.13,.025,'#e2d9c7')}
  for(let z of [8,59,107])slopeQuad(a,b,z,z+4,.01,'#8d95a5');
 }
 fenceX(-101,-68,-22.9,0);
 for(let x=-210;x<-101;x+=1.96){beam([x,westY(x)+.91,-22.8],[x+2,westY(x+2)+.91,-22.8],.063,ironBlue);box(x,westY(x)+.5,-22.8,.16,1.11,.16,ironBlue)}
 soil(-76.9,-70.1,-22.8,151,.015,'#565564',-.12);
 for(let z=-19;z<151;z+=5.2)box(-73.5,.034,z,.076,.025,2.69,'#ebc880');
 for(let x of [-77,-70]){box(x,.075,64,.26,.153,173,'#a0a4b2');box(x,.103,64,.231,.112,173,P[4]);box(x+(x<-75?.33:-.33),.031,64,.111,.029,173,'#e5dcca')}
 for(let z of [2,22,40,71,84,101,123,143])for(let i=0;i<9;i++)box(-76.24+i*.69,.037,z,.36,.026,2.85,'#ddd8ce');
 for(let j=0;j<14;j++){
  let z=-16+j*12;
  if(abs(z-84)>7)powerPole(-69,z,j<13);
  if(j%2===0)streetLamp(-77.71,z)
 }
 station();splitTown();marketHall();splitTown();
 for(let x=-151;x<-97;x+=4.71)for(let z of [79.63,88.15]){
  drift(x,westY(x)+.11,z,1.38,.51,.46);if(z>80)box(x,westY(x)+.494,z,.074,1.012,.081,'#da4534')
 }
 for(let z of [79.2,88.8])for(let i=0;i<6;i++){
  let x=-154+i*10.2,y=westY(x);powerPole(x,z,false);
  if(i)for(let k of [-1,0,1])wire([x,y+6.8,z+k*.79],[x-10.2,westY(x-10.2)+6.8,z+k*.79],.61,.023,'#363039')
 }
 for(let i=0;i<5;i++){
  let x=-149.8+i*10.34;
  for(let z of [72.1,96.3,48.2,-5.2]){
   snowHome(x,z,9.03,8.1,i)
  }
  if(i%2)for(let z of [18,34,119,140])snowHome(x,z,8.72,7.33,i+1);
  for(let z of [4,55,101])cedar(x+range(-2,2),westY(x),z,range(5,8));
 }
 for(let z of [-18,-8,2,15,29,42,56,71,95,107,120,132,145]){
  for(let x of [-156.4,-182,-176,-165]){
   if(abs(z-84)<6||z>8&&z<39)continue;
   for(let j=0;j<3;j++){let X=x+range(-1.33,1.33);cedar(X,westY(X)-.68,z+range(-2.9,3),range(6,13))}
  }
 }
 // Steps sweep up through the trees. Pointing east gives an open view across the port.
 for(let j=0;j<100;j++){
  let x=-158.15-j*.3,y=westY(x);
  box(x,y-.13,85,.303,.495,4.51,'#97887c');box(x,y+.124,85,.304,.042,4.485,P[4]);
  if(j%3===0)for(let z of [82.76,87.24]){cyl(x,y,z,.061,.061,1.12,ironBlue,6);block(x,z,.121,.121);beam([x,y+1.114,z],[x+.91,westY(x+.91)+1.114,z],.044,ironBlue)}
 }
 for(let z of [94,109,120,131,142])for(let x of [-96,-81]){
  if(z===131&&x===-81)continue;
  facade(x,z,x===-96?1:-1,9.1,0,true)
 }
 board(-88,82,'← 船見坂');board(-137,79,'天狗山　←',westY(-137));board(-80,38,'三角市場 ↑');
 for(let [x,z,txt] of [[-72.84,33,'小樽駅前'],[-72.84,77,'船見坂下'],[-72.84,135,'手 宮']]){
  x=-77.84;cyl(x,0,z,.063,.06,2.23,ironBlue,8);block(x,z,.21,.21);
  box(x,1.35,z,.12,1.33,.742,'#f4dfb7');sign(x+.074,1.72,z,.741,.281,'バス停','#ae3122','#fff5d2',PI/2,false);sign(x+.072,1.3,z,.731,.304,txt,'#ede7d6','#243545',PI/2,false);
  for(let j=0;j<5;j++)box(x+.074,.83+j*.055,z,.047,.023,.56,ironBlue)
 }
 splitTown();summit();cityMotion();newStops();
}
function powerPole(x,z,along){
 let y=westY(x);cyl(x,y,z,.148,.098,7.54,'#776963',8);block(x,z,.25,.25);
 for(let h of [5.6,6.66])box(x,y+h,z,along?2.42:.14,.105,along?.14:2.42,ironBlue);
 for(let j of [-1,0,1]){
  let X=x+(along?j*.79:0),Z=z+(!along?j*.79:0);
  cyl(X,y+6.7,Z,.084,.077,.196,'#b5c6cb',6);
  if(along)wire([X,y+6.84,z],[X,y+6.84,z+12],.724,.02,ironBlue)
 }
 cyl(x+.32,y+4.9,z,.214,.211,.896,'#8b949d',9);box(x,y+4.93,z,.87,.067,.19,ironBlue);
 if(along){box(x-1,y+5.555,z,2.32,.125,.161,inkWood);box(x-1.86,y+5.43,z,.846,.13,.284,'#ffe7ba');glow(x-1.86,y+5.36,z,4,'#ffd696',.37)}
}
function snowHome(x,z,w,d,i){
 let y=westY(x-w*.5),h=range(4.93,7.19),base=westY(x+w*.5),stone=pick(['#99766c','#94765d','#b3a696','#778a8a','#a96858','#547783']);
 box(x,(base+y)/2+.26,z,w,y-base+.6,d,'#736e72');box(x,y+h*.5+.4,z,w,h,d,stone);block(x,z,w+.18,d+.181);
 for(let k of [-1,1]){
  winterHome(x,y,z,w,d,h,k,i);slopePorch(x,y,z,w,d,h,k,i);
  let zz=z+k*(d/2+.041),X=x+k*(w/2+.05);
  for(let j=0;j<floor(h/.259);j++)box(x,y+.51+j*.259,zz,w,.021,.032,mul(stone,.76));
  for(let j of [-1,1])for(let f of [1.65,4.12]){
   let c=pick(['#ffd083','#384866','#5a6677','#feaf61']),u=x+j*w*.279,v=z+j*d*.267;
   box(u,y+f,zz,1.85,1.62,.141,'#3d3939');box(X,y+f,v,.133,1.65,1.91,'#343437');
   for(let t of [-1,1]){box(u+t*.419,y+f,zz+.098*k,.796,1.396,.05,c);box(X+.085*k,y+f,v+t*.428,.046,1.39,.79,c)}
   box(u,y+f-.77,zz,2.08,.123,.46,P[4]);box(X,y+f-.74,v,.39,.108,2.03,P[4])
  }
  box(x,y+1.41,zz,1.4,2.36,.24,'#433635');box(x,y+1.78,zz+.147*k,.791,1.166,.08,'#ffc585');box(x,y+2.83,zz,2.17,.237,1.67,ironBlue);box(x,y+3.02,zz,2.19,.166,1.69,P[4]);
  box(x,y+.32,zz,1.96,.58,1.01,'#767785');
  for(let j=-1;j<=1;j++)box(x+j*.289,y+1.79,zz+.213*k,.046,1.21,.063,inkWood);
  for(let j=0;j<13;j++)cyl(x-w*.453+j*w*.071,y+h-.161,zz+k*.18,.005,.062,.59,'#b9dceb',4);
  let p=X=>[X,y+h+.57,zz+k*.375],r=X=>[X,y+h+2.14,z];
  face(p(x-w*.563),p(x+w*.563),r(x+w*.563),r(x-w*.563),P[4]);
  tri([X,y+h+.389,z-d/2],[X,y+h+.389,z+d/2],[X,y+h+2.08,z],stone);
  beam(p(x-w*.563),p(x+w*.563),.113,ironBlue)
 }
 box(x,y+h+.38,z,w*1.079,.251,d*1.089,ironBlue);
 cyl(x+1.56,y+h,z+.85,.222,.219,2.94,'#5c524f');box(x+1.56,y+h+2.98,z+.85,.674,.187,.674,P[4]);
 if(i%2===0)smokeStack(x+1.56,y+h+3.1,z+.85);
}
function smokeStack(x,y,z){
 for(let i=0;i<5;i++){
  let m=glow(x,y,z,1.32,'#f4e6db',.15);
  updates.push(t=>{if(!m.visible)return;let f=(t*.32+.2*i)%1;m.position.copy(v(x+2.16*f*f,y+f*3.57,z+.24*sin(t+i)));m.material.opacity=.314*(1-f);m.scale.setScalar(.91+2.68*f)})
 }
}
function station(){
 const stone='#c4aea0',frame='#413437',gl='#fac56c';
 for(let s of [-1,1]){
  let z=22+s*8.25;
  box(-86,3.88,z,9.8,7.76,6.64,stone);block(-86,z,9.89,6.71);
  for(let h of [.56,3.84,7.68]){box(-86,h,z,10.12,.22,6.81,frame);box(-86,h+.188,z,10.21,.189,6.88,P[4])}
  for(let j=-2;j<=2;j++)for(let y of [2.25,5.63]){
   let Z=z+j*1.181;box(-81,y,Z,.214,2.27,.967,frame);box(-80.882,y,Z,.058,2.02,.781,gl);
   box(-80.844,y,Z,.043,.082,.769,frame);box(-80.86,y,Z,.037,2.11,.056,frame)
  }
  for(let h=0;h<22;h++)box(-81.054,.68+.317*h,z,.133,.013,6.52,'#9f8b83');
  for(let j of [0,1]){
   let X=-81-j*8.02;box(X,1.796,22+s*3.24,.279,3.59,3.36,frame);
   box(X,1.98,22+s*3.24,.326,2.661,3.14,'#915b34');block(X,22+s*3.24,.37,3.36);
   for(let k of [-1,0,1])box(X,2.04,22+s*3.24+k*.97,.352,2.33,.864,'#e79254')
  }
 }
 for(let x of [-81,-89]){
  box(x,6.01,22,.34,5.36,9.84,stone);
  for(let i=-2;i<=2;i++){
   let z=22+i*1.76;box(x,6.18,z,.51,4.42,1.56,frame);box(x,6.18,z,.53,4.188,1.364,'#593e38');
   for(let j=-1;j<=1;j++){
    let y=6.17+1.243*j;
    for(let h of [-1,1]){
     let X=x+h*.329;
     cyl(X,y-.26,z,.101,.183,.404,'#ffbd57',10);cyl(X,y+.138,z,.214,.041,.184,frame,9);cyl(X,y+.289,z,.015,.015,.285,frame,5);
     glow(X,y,z,1.51,'#ffa342',.75)
    }
    box(x,y-.566,z,.87,.099,1.58,frame)
   }
  }
 }
 box(-85.19,8.78,22,9.62,.37,10.21,frame);box(-85.21,9.09,22,9.81,.28,10.44,P[4]);
 box(-79.84,3.47,22,3.59,.233,10.82,frame);box(-79.84,3.64,22,3.67,.16,10.93,P[4]);
 sign(-77.904,4.12,22,5.47,.932,'小　樽　駅','#453736','#fff6dc',PI/2,false);
 sign(-77.91,3.48,22,4.61,.42,'OTARU   STATION','#266053','#fff7e5',PI/2,false);
 for(let j of [-1,1]){
  box(-78.43,1.67,22+4.86*j,.203,3.39,.204,frame);block(-78.43,22+4.86*j,.21,.21);
  let z=22+4.774*j;box(-85,1.328,z,4.58,2.73,.327,frame);box(-85,1.84,z-j*.207,4.22,1.067,.087,gl);
  sign(-85,2.51,z-j*.298,3.86,.58,j>0?'発 車 案 内':'き っ ぷ',ironBlue,'#ffdb97',j>0?0:PI,false);
  block(-85,z,4.58,.677);
  for(let k of [-1,1])box(-85+1.36*k,1.37,z-j*.251,.081,2.5,.112,frame)
 }
 for(let z of [20.965,23.035]){
  box(-88.11,.487,z,1.33,.974,.437,'#566675');box(-88.11,.997,z,1.38,.073,.461,'#253549');box(-87.74,1.049,z,.19,.044,.23,'#4dfaba');block(-88.11,z,1.32,.44)
 }
 for(let x=-88.17;x<=-81.53;x+=1.375){box(x,.022,22,1.364,.06,8.97,'#8b7363');box(x,.076,22,1.376,.059,.399,'#e5b64c')}
 box(-91.9,.042,24,.47,.088,43,'#e9ad38');box(-92.4,.016,24,.16,.042,43,'#f9eed9');
 fenceZ(-92.84,-22.91,71.33,0,ironBlue);wall(-97.55,-92.8,-23,71.42);fenceZ(-97.74,-23,71.4,0);fenceX(-97.64,-92.71,71.37,0);
 for(let k of [-1,1])box(-95.25+k*.728,.084,24,.102,.171,94,frame);
 for(let j=0;j<96;j++)box(-95.23,.032,-22.51+j*.983,2.822,.092,.238,'#675a52');
 box(-91.71,4.46,23,4.13,.236,39,ironBlue);box(-91.71,4.67,23,4.23,.199,39,P[4]);
 for(let z=4;z<44;z+=5.1){
  box(-91.37,2.18,z,.166,4.379,.181,frame);block(-91.37,z,.19,.21);box(-91.54,4.25,z,2.61,.09,.18,'#ffdf83')
 }
 for(let z of [9.1,29.22])sign(-91.24,3.24,z,2.29,.577,'お た る　S15','#195036','#fffdeb',PI/2,false)
}
function jpPrice(i){return [380,420,470,510,560,620][i]+' 円'}
function marketHall(){
 let iron='#474552';
 for(let k of [-1,1]){
  let x=-82.32+3.29*k;
  box(x,1.91,55,.297,3.82,30.81,'#82472c');block(x,55,.32,30.83);
  face([x,3.87,39.37],[x,3.87,70.65],[-82.32,5.02,70.65],[-82.32,5.02,39.37],'#b7cfcc');
  for(let i=0;i<6;i++){
   let X=x-1.31*k,z=42.51+i*5.01;
   box(X,.458,z,1.31,.916,4.85,pick(['#325977','#9a472f','#3c806d']));block(x-k*1.032,z,2.094,4.91);
   box(X,.958,z,1.46,.123,4.93,'#d8d6c2');box(X,2.386,z,1.81,.18,4.98,iron);
   let txt=(k>0?['生うに','活 帆 立','塩さけ','地 酒','ほっけ','海鮮丼']:['か に','いくら','にしん','朝 定 食','昆 布','小樽鮨'])[i];
   sign(X-k*.966,2.21,z,3.79,.591,txt,k===1?'#174468':'#a62e25','#fff3c9',-k*PI/2,false);
   for(let j=-1;j<=1;j++){
    let Z=z+j*1.49;box(X,1.061,Z,1.12,.098,1.247,iron);
    for(let f=0;f<5;f++){
     let v=Z-.47+.23*f;
     if((i+k+1)%3===0){rock(X-.05,1.125,v,.412,.143,.093,f%2?'#d97645':'#718d99',7);tri([X+.31,1.18,v],[X+.58,1.135,v-.117],[X+.58,1.135,v+.117],'#839796')}
     else if(i%2)miniature('sushi',X,1.153,v,.89);
     else for(let u of [-.263,0,.263])rock(X+u,1.11,v,.132,.128,.108,i===2?'#e3b67d':'#df6639',6)
    }
   }
   for(let d of [-1,1])lantern(X-1.05*k,1.787,z+2.14*d,'#ff7032',.595);
   for(let u of [-1,1]){
    let H=z+u*1.291;box(X-k*.52,1.29,H,.049,.34,.58,'#e8d599');
    sign(X-k*.56,1.29,H,.553,.233,jpPrice(i),'#fff2d6','#8e281c',-k*PI/2,false)
   }
   box(x-k*.31,1.88,z,.449,.087,4.96,inkWood);
   for(let b=0;b<14;b++){
    let Z=z-2.28+b*.329;cyl(x-k*.414,1.89,Z,.11,.11,.3,b%2?'#753227':'#426553',6);
    cyl(x-k*.414,2.19,Z,.086,.047,.154,'#c29e69',6)
   }
  }
 }
 for(let j=0;j<11;j++){
  let z=39.65+j*3.06;
  for(let k of [-1,1])beam([-82.32,5.05,z],[-82.32+3.52*k,3.84,z],.092,iron);
  box(-82.32,3.81,z,6.87,.121,.15,iron);box(-82.32,3.59,z,1.77,.091,.165,'#ffffd5');
  for(let i=-1;i<=1;i++)box(-82.32+i*.774,.017,z+.9,.764,.046,3.049,i?'#897d75':'#958c7c')
 }
 for(let j of [-1,1])sign(-82.32,3.427,55+j*15.49,6.63,1.27,'三　角　市　場','#bf332b','#fff2d3',j>0?PI:0,false)
}
function summit(){
 let Y=westY(-201);
 for(let x of [-207,-190])for(let z=-14;z<151;z+=8.34)if(abs(z-24)>12&&abs(z-85)>11)cedar(x,Y,z,range(6,11));
 fenceZ(-188.63,-21.92,14.88,Y);fenceZ(-188.63,31.53,76,Y);fenceZ(-188.63,94,149.9,Y);
 for(let z of [19,24,29]){if(z!==24)streetLamp(-191.8,z,Y);box(-193.8,Y+.08,z,4,.14,4.99,'#ac8f76')}
 for(let x of [-193,-201])for(let z of [56,76,98,128])streetLamp(x,z,Y);
 for(let j=0;j<7;j++){
  let z=81+j*2.4;
  for(let k of [-1,1]){let x=-198+k*2.21;block(x,z,.21,.22);cyl(x,Y,z,.142,.118,3.74,'#c93f29');cyl(x,Y,z,.174,.156,.55,ironBlue)}
  box(-198,Y+3.77,z,5.81,.221,.42,'#ca3823');box(-198,Y+3.13,z,5.38,.144,.147,'#b93121');box(-198,Y+3.94,z,5.91,.149,.49,P[4])
 }
 box(-198,Y+2.13,105,8.24,4.26,6.83,inkWood);block(-198,105,8.25,6.84);templeRoof(-198,Y+4.437,105,10.4,8.5,2.8,'#d2deec','#677583');
 for(let k=-2;k<=2;k++)box(-198+k*1.42,Y+1.88,101.531,1.22,2.97,.211,k?'#ffaf43':'#80382c');
 sign(-198,Y+3.96,101.16,2.39,.627,'天 狗 山 神 社',inkWood,'#ffd888',0,false);
 for(let z of [23,27]){
  beam([-151,westY(-151)+4,z],[-195,Y+4.01,z],.062,ironBlue);
  for(let x of [-151,-195]){box(x,westY(x)+2,z,.21,4.08,.208,ironBlue);block(x,z,.236,.236)}
 }
 for(let x of [-151,-195]){
  let y=westY(x);box(x,y+4.131,25,5,.34,8.12,'#546273');box(x,y+4.345,25,5.1,.152,8.22,P[4]);
  sign(x,y+3.61,20.83,4.31,.831,'天狗山ロープウエイ','#823934','#ffefd6',0,false)
 }
 // Rows below the ridge give the observation deck a layered view of the city and harbour.
 for(let i=0;i<168;i++){
  let x=range(-65,30),z=range(-72,-28);if(x> -29&&x<29&&z> -53)continue;
  let h=range(4,12);box(x,h*.5-2,z,4.93,h+4,4.52,'#55576a');box(x,h,z,5,.21,4.62,P[4]);
  for(let j=0;j<3;j++)box(x-2.49,h*.44+j*1.18,z,.052,.376,2.55,'#ffc466')
 }
}

const capeSites=[[-22.2,164.2,'海岸步道'],[-40,192,'祝津番屋'],[-35.5,209,'海上木桥'],[-34,227,'日和山灯塔']];
function capeDistrict(){
 // The coast projects into the same water plane as the canal.
 wall(-213,-68,151.14,251);wall(-1.8,44,151.18,250);wall(-68,-38.96,201,218);wall(-32.03,-1,201,218);wall(-68,-51,218,249);wall(-16,-1,218,249);
 soil(-68,-1.8,151,201,-.005,'#ced6eb');soil(-51,-16,218,247,-.006,'#d4e1f4');
 soil(-39,-32,201,218,.006,inkWood,-.44);
 for(let k=0;k<47;k++)box(-35.5,.015,201.19+k*.36,6.96,.077,.352,pick(['#a66e50','#845446','#9b745f']));
 for(let x of [-38.82,-32.18])fenceZ(x,201,218,0);
 fenceZ(-1.9,151,201,0);fenceX(-68,-39,201,0);fenceX(-32,-2,201,0);fenceZ(-67.89,151,201,0);
 for(let x of [-51,-16])fenceZ(x,218,245,0);
 fenceX(-51,-39,218,0);fenceX(-32,-16,218,0);fenceX(-51,-16,245,0);
 for(let i=0;i<36;i++){
  let x=-67+rand()*6.23,z=152+rand()*48;
  cedar(x,0,z,range(8,22));drift(x,0,z,2.4,1.5,2.5)
 }
 for(let i=0;i<30;i++){
  let x=-66+i*2.21;
  if(abs(x+35.5)>6)rock(x,-1.44,202.43+range(0,3),2,range(1.49,3.71),2.62,'#4c5364',8)
 }
 for(let i=0;i<42;i++){
  let z=151.55+i*2.17;let x=z>=218?-14.93:z>201?-31.3:-1.43;
  rock(x+range(-.21,2.17),-1.54,z,1.97,range(1.21,2.83),1.71,'#485067',7)
 }
 for(let x of [-48,-40,-28,-21])for(let z of [220.11,241.6]){cedar(x,0,z,range(4,7));drift(x,0,z,1.8,.64,1.43)}
 for(let z of [157,172,189,198]){streetLamp(-4.32,z);streetLamp(-47.9,z);boat(4,z,1.19)}
 for(let x of [-48,-20])streetLamp(x,228);
 for(let j=0;j<3;j++){
  let z=157.36+9.91*j;facade(-51.62,z,1,9.19,0,true);facade(-21.18,z,-1,8.98,0,true)
 }
 let x=-34,z=184;
 box(x,2.87,z,25.2,5.74,10.1,'#7e4036');block(x,z,25.2,10.23);
 for(let k of [-1,1]){
  face([x-13,5.78,z+k*5.71],[x+13,5.78,z+k*5.71],[x+13,9.06,z],[x-13,9.06,z],P[4]);
  for(let i=-7;i<=7;i++){
   let X=x+i*1.61,Z=z+5.12*k;
   box(X,2.82,Z,.166,5.64,.113,inkWood);
   if(i<7)for(let y of [1.75,4.36]){
    box(X+.81,y,Z,1.32,1.51,.273,'#322e2b');box(X+.81,y,Z+k*.176,1.174,1.32,.075,'#ffc87f');
    box(X+.81,y,Z+k*.231,.083,1.39,.069,inkWood)
   }
  }
 }
 sign(-34,3.21,189.55,4.72,.914,'鰊 御 殿',inkWood,'#f9d493',PI,false);
 for(let i=0;i<13;i++){
  let x=-25+i*1.27;box(x,1.708,194,.082,3.4,.072,ironBlue);
  if(i)for(let h of [1.68,2.31,3.11])wire([x-1.27,h,194],[x,h,194],.183,.014,inkWood);
  block(x,194,.16,.17)
 }
 for(let k=0;k<55;k++){
  let X=-24.85+k*.269;beam([X,2.23,194],[X-.046,.82+range(-.21,.41),194],.025,'#ad8d59',4)
 }
 board(-27,154,'祝津海岸 ↑');board(-38,196,'日和山灯台 ↑');
 x=-34;z=232;
 for(let i=0;i<5;i++)cyl(x,i*2.21,z,2.44-.158*i,2.284-.158*i,2.22,i%2?'#c93628':'#faf1df',18);
 block(x,z,4.71,4.71);cyl(x,11,z,2.41,2.48,.357,ironBlue,24);cyl(x,11.32,z,1.21,1.29,1.837,'#ffcb63',16);
 for(let i=0;i<16;i++)cyl(x+1.331*cos(i*PI/8),11.32,z+1.331*sin(i*PI/8),.037,.041,1.811,ironBlue,5);
 cyl(x,13.1,z,1.61,.084,.928,'#b82e22',17);glow(x,12,z,7.88,'#ffcf81',.85);
 let beacon=glow(x,12.19,z-1.405,8.8,'#ffc270',.812);
 let white='#e6dfca', band='#2d3641';
 for(let i=0;i<22;i++){
  let a=i*tau/22,b=a+tau/22,X=x+2.31*cos(a),Z=z+2.31*sin(a);
  cyl(X,11.344,Z,.027,.023,1.005,band,5);
  for(let Y of [11.88,12.31])beam([X,Y,Z],[x+2.31*cos(b),Y,z+2.31*sin(b)],.032,band,5);
  if(i%2===0)beam([X,11.1,Z],[x+1.689*cos(a),10.209,z+1.689*sin(a)],.061,band,6)
 }
 for(let h of [11.39,12.343,13.026])cyl(x,h,z,1.341,1.349,.067,band,18);
 cyl(x,13.997,z,.073,.049,.765,white,6);
 for(let i=0;i<5;i++){
  let Y=1.186+i*2.205,Z=z-2.37+.158*i,W=i?.661:1.479,H=i?.842:2.523;
  box(x,Y,Z,W,H,.236,i%2?white:band);box(x,Y,Z-.132,W-.121,H-.136,.072,i?'#252c36':'#5f4337');
  if(i){
   box(x,Y,Z-.187,.362,.549,.041,'#ffae47');
   box(x,Y,Z-.206,.438,.064,.055,band)
  }else{
   for(let j of [-1,1])box(x+j*.331,1.927,Z-.177,.52,.491,.082,'#ffbc59');
   box(x,2.69,Z-.197,1.886,.139,.862,band);box(x,2.782,Z-.21,1.916,.115,.892,white);
   for(let j=0;j<3;j++)box(x,.067+j*.104,Z-.619+j*.24,2.091-j*.09,.105+j*.16,1.104-j*.231,'#82818b')
  }
 }
 let cone=new T.Mesh(new T.CylinderGeometry(.41,4.7,42,20,1,true),new T.MeshBasicMaterial({color:0xffdda1,transparent:true,depthWrite:false,opacity:.1,side:T.DoubleSide,blending:T.AdditiveBlending}));
 let rot=new T.Group();rot.position.copy(v(x,12.102,z));rot.add(cone);scene.add(rot);cone.rotation.z=1.487;cone.position.x=21;
 updates.push(t=>{rot.rotation.y=t*.582;
  let pulse=Math.pow(max(0,-sin(rot.rotation.y)),12);
  beacon.material.opacity=(.312+.729*uniforms.nightMix.value)*(.65+pulse);
  beacon.scale.setScalar(7.32+5.6*pulse);
  cone.material.opacity=.062+.136*uniforms.nightMix.value;
  if(player.z>154&&t>(town.nextSurf||0)){town.nextSurf=t+2.3;filteredNoise(3.1,.214,584,.26,0,'lowpass',.57)}
 });
 for(let i=0;i<9;i++){
  let gull=separate(()=>{for(let j of [-1,1]){tri([0,0,0],[.11,.274,.69*j],[.28,.174,.19*j],'#f3eee1');tri([.11,.274,.69*j],[.42,.184,1.03*j],[.18,.15,.51*j],ironBlue)}});
  updates.push(t=>{let u=t*.241+1.73*i;gull.position.copy(v(-22+24*sin(u),6+i*.77+sin(u*3),207+26*cos(u)));gull.rotation.y=-u;gull.scale.y=.46+sin(t*4.64+i)*.94})
 }
 spot(-34,229.56,'听灯塔下的海风',()=>{addStamp('北海的风');filteredNoise(5,.26,792);notifyUser('远处有一艘船向港内驶去。')},2.6)
}

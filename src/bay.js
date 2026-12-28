// South of the old railings, a harbour, a winter market and an inn.
shops.push({name:'月汐旅馆',jp:'旅籠　月汐',x:-12.46,z:-15.65,s:1,col:'#75333d',kind:'宿',host:'千代',menu:[]});
locals.push(
 ['奏太','灯塔看守人','#2f6180','#e9a748',[[-2,-6],[-3.2,-13.6],[-3.2,-20.3],[-4,-25.8],[-4.4,-20],[-1.76,-12]],'白天看海，晚上看灯。你要是肯带一张灯塔的照片回来，我就把我那份底片也交给你。','南港栈桥的尽头能拍到灯塔。让塔顶靠近画面正中，按 P。'],
 ['茜','夜市的学徒','#9e4450','#efceab',[[16,-9],[16,-21],[14.9,-16.7],[.28,-16.2],[-4.5,-17.6],[-.3,-15.5],[16,-15.5]],'鲷鱼烧要从尾巴开始吃，我妹妹偏说要先吃头。我们就这样争了一整个冬天。','钓到鱼可以拿来夜市，最后一个摊位的大叔很会烤鱼。']
);
const market=[
 ['章鱼烧','たこ焼き','章鱼烧六颗',480,'tako','#ac3a24','咬破薄脆的外皮，里面还烫着。木鱼花被热气吹得打了个卷。','阿诚'],
 ['鲷鱼烧','たい焼き','红豆鲷鱼烧',260,'tai','#aa652c','从尾巴咬下去，一直吃到鱼头，满满都是温热的红豆沙。','小雪'],
 ['炭火小屋','炭火焼','炭烤海鱼',660,'grill','#255462','鱼皮焦脆，挤上柠檬，海风里的炭香一直跟到桥头。','岩叔']
];
function bayName(){
 let {x,z}=player;
 return town.event?.kind==='ride'?'灯塔航线':z<-22.7?'南港栈桥':z<-6.55?x>13?'渔火夜市':x>3?'灯笼桥':x<-6?'月汐小径':'南港':''
}
function ropeRail(a,b,n=5){
 let u=b[0]-a[0],w=b[1]-a[1];
 for(let k=0;k<=n;k++){
 let x=a[0]+k*u/n,z=a[1]+k*w/n;
 cyl(x,0,z,.099,.105,.8,inkWood);cyl(x,.794,z,.116,.102,.064,'#b58346');cyl(x,.854,z,.115,.054,.057,P[4]);
 if(k)wire([x-u/n,.7,z-w/n],[x,.7,z],.19,.031,'#b88a5f')
 }
 block(a[0]+u/2,a[1]+w/2,abs(u)+.15,abs(w)+.15)
}
function crates(x,z,n=2){
 for(let j=0;j<n;j++){
 let y=j*.468;
 box(x,.214+y,z,.88,.42,.64,'#81482f');
 for(let i of [-1,1]){
 for(let h of [.08,.231,.379]){box(x,y+h,z+i*.334,.91,.134,.04,'#b27748');box(x+i*.46,y+h,z,.044,.139,.705,'#a16a48')}
 for(let k of [-1,1])box(x+k*.367,y+.222,z+i*.37,.086,.436,.052,'#794126')
 }
 }box(x,n*.468,z,1,.063,.799,P[4]);block(x,z,1,.77)
}
function snowLamp(x,z,scale=1){
 cyl(x,.015,z,.237*scale,.214*scale,.231*scale,'#ccdaef',10);
 cyl(x,.215*scale,z,.193*scale,.178*scale,.176*scale,'#ffa865',10);
 cyl(x,.39*scale,z,.212*scale,.144*scale,.062*scale,'#ebeff7',10);
 cyl(x,.454*scale,z,.073*scale,.012,.119*scale,'#fff1ac',7);
 glow(x,.414*scale,z,1.2*scale,'#ff9d39',.6);
 glow(x,.047,z,1.85*scale,'#ffa44b',.31,true)
}
function bay(){
 // Barrier, wooden pier, guide sign and ticket box.
 for(let [a,b] of [[-20,-6.91],[-1.08,3.21],[13.2,20]])ropeRail([a,-22.9],[b,-22.9],Math.ceil((b-a)/1.86));
 for(let x of [-6.91,-1.08])ropeRail([x,-22.9],[x,-30.96],4);
 ropeRail([-6.91,-30.96],[-1.08,-30.96],3);
 box(-4,-.29,-26.92,6,.45,8.31,inkWood);
 for(let i=0;i<33;i++){
 let z=-22.99-i*.248;
 box(-4,-.049,z,6,.104,.245,pick(['#8a5752','#89594a','#92614f','#8e5b46']));
 for(let x of [-6.6,-4,-1.38])cyl(x,.003,z,.023,.021,.008,ironBlue,5)
 }
 for(let x of [-6.51,-1.48]){
 for(let z of [-23.3,-26.94,-30.56]){cyl(x,-1.7,z,.139,.141,1.73,inkWood);if(z===-23.3)lamp(x,0,z);else snowLamp(x,z,.84)}
 }
 chainLight([-6.51,3.44,-23.3],[-1.48,3.44,-23.3],.5,16);
 let X=-1.68,Z=-26.05;
 box(X,.63,Z,.66,1.26,.83,inkWood);box(X,1.35,Z,.93,.13,1.11,'#ac6034');block(X,Z,.73,1);
 sign(X-.338,.96,Z,.764,.32,'乗船券','#f9d49f',inkWood,-PI/2,false);
 sign(X,1.01,Z+.43,.59,.521,'游船',inkWood,'#ffe08b',PI,false);
 sign(X,1.64,Z,.812,.46,'遊覧船',ironBlue,'#ffedbe',PI,false);
 spot(-1.85,-26.17,'登船 · 灯塔巡游',boatOffice,2.56,1.37);
 spot(-5.21,-30.36,'拿起鱼竿',fishingDesk,2.85,1.12);
 for(let i=0;i<3;i++)beam([-6.34,.07,-29.74+i*.13],[-6.63,1.68+.16*i,-30.33+i*.24],.024,'#763623');
 cyl(-6.2,.03,-29.3,.203,.281,.41,'#26526f',12);cyl(-6.2,.448,-29.3,.235,.235,.009,'#85c3db',16);block(-6.34,-29.7,.44,.92);
 sign(-6.21,1.06,-30.58,1.05,.416,'海釣り','#a53624','#ffe3a7',PI,false);
 for(let x of [-6.64,-5.78])box(x,.52,-30.65,.06,1.14,.065,inkWood);
 // Stone quay and village skyline
 for(let i=0;i<48;i++){
 let x=range(-42,38);if(x>2&&x<14||x>-8&&x<-.4)continue;
 rock(x,-1.41,-23.2,range(.62,1.3),range(.73,1.35),.57,lit('#91817b'))
 }
 for(let i=0;i<2;i++){
 let z=-12.64-6.97*i;
 house(20,z,-1,7.15,6.75,'kura',0,'漁港市場');block(22.4,z,5.3,7.29)
 }
 for(let [x,z,h] of [[-19.32,-10.42,3.04],[-17.6,-21.67,4.61],[-12.83,-21.39,4.02],[-11.43,-9.19,3.34],[-8.52,-20.96,4.39],[-8,-7.9,3.7]]){
 pine(x,0,z,h);drift(x,0,z,1.36,.66,1.27);block(x,z,1.19,1.19)
 }
 for(let [x,z] of [[-18,-10.68],[18.68,-7.27],[-11.91,-20.27],[1.38,-21.56]])crates(x,z);
 for(let j=0;j<3;j++)yatai(-11.45-j*4.6,j);
 for(let z of [-6.73,-11.57,-16.28,-20.94]){
 let x=14.4;cyl(x,0,z,.079,.065,4.11,inkWood);block(x,z,.14,.14);
 chainLight([x,4.07,z],[20.27,4.13,z],.58,12);
 if(z< -8)chainLight([x,4.05,z],[x,4.05,z+4.62],.36,10)
 }
 arch(-3.94,-8.13,5.1,'雪あかりの路');
 arch(16.53,-8.23,4.83,'漁火夜市');
 for(let x of [-12,-7.8,-4.31,.39,2.68,13.75,16,19.57]){
 let z=x<0?-20.6:-18.2;snowLamp(x,z,.9)
 }
 // Shallow heated spring at the inn
 footPool(-9.32,-13.04);
 // Firework launch box on the sea wall
 let x=-10,z=-22.16;box(x,.436,z,1.24,.822,.6,inkWood);block(x,z,1.21,.62);
 box(x,.874,z,1.32,.11,.69,'#bf7049');
 for(let j=-1;j<=1;j++)cyl(x+j*.34,.928,z,.128,.131,.431,['#bf3521','#215368','#d68b32'][j+1],12);
 sign(x,.55,z+.327,1.05,.337,'花火大会','#ac322d','#ffe1b4',PI,false);
 spot(x,z,'点亮海上烟花',fireMenu,2.52,1.09);
 lighthouse();portShip();makeCruiser()
}
function arch(x,z,w,txt){
 for(let j of [-1,1]){
 let a=x+j*w/2;
 cyl(a,0,z,.153,.133,4.42,'#a63320');cyl(a,0,z,.175,.157,.57,ironBlue);
 block(a,z,.31,.31);lantern(a-j*.49,2.69,z,'#ff4927',1.26);
 beam([a,3.4,z],[a-.65*j,3.4,z],.044,inkWood);
 }
 box(x,3.56,z,w+.94,.172,.227,'#bb3f21');
 box(x,4.35,z,w+1.27,.27,.38,ironBlue);
 box(x,4.553,z,w+1.34,.136,.46,P[4]);
 box(x,3.94,z,2.71,.762,.215,inkWood);
 for(let j of [-1,1])sign(x,3.94,z+j*.115,2.66,.701,txt,inkWood,'#ffdc89',j>0?PI:0,false)
}
function lighthouse(){
 // Sea torii and snow-covered rocky island.
 let X=6.9,Z=-49;
 for(let i=0;i<31;i++){let a=range(0,tau),x=X+cos(a)*range(1.4,5.8),z=Z+sin(a)*range(1.4,4.14);rock(x,-1.31,z,2,range(1.12,2.66),1.73,lit('#6b676b'));rock(x,.43,z,1.39,.622,1.16,P[4])}
 cyl(X,-1.26,Z,5.4,3.6,2.83,'#4e4856',17);cyl(X,1.57,Z,3.64,3.69,.21,P[4],17);
 for(let i=0;i<5;i++){cyl(X,1.78+i*1.92,Z,1.94-i*.171,1.769-i*.171,1.92,i%2?'#c13727':'#ffe8c8',18);box(X,2.33+i*1.92,Z+1.93-i*.171,.44,.74,.076,ironBlue)}
 cyl(X,11.37,Z,1.59,1.67,.31,ironBlue,18);cyl(X,11.68,Z,1.06,1.06,1.68,'#ffdb79',18);
 for(let i=0;i<14;i++)for(let r of [1.09,1.56])cyl(X+r*cos(i*tau/14),11.61,Z+r*sin(i*tau/14),.037,.035,r>1.2?.83:1.91,ironBlue,5);
 cyl(X,13.32,Z,1.52,.31,.94,'#b83323',17);cyl(X,14.23,Z,.071,.041,1.58,ironBlue);
 glow(X,12.32,Z,9,'#ffb544',.91);
 let shaft=nodeAt(scene,X,12.5,Z);
 let cone=new T.ConeGeometry(2.43,39,19,1,true);
 let projection=new T.Mesh(cone,new T.ShaderMaterial({transparent:true,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide,vertexShader:'varying float u;void main(){u=uv.y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying float u;void main(){gl_FragColor=vec4(1.,.78,.43,.087*u*u);}'}));
 projection.rotation.x=-PI/2;projection.position.z=19.5;shaft.add(projection);updates.push(t=>shaft.rotation.y=t*.54);
 for(let j of [-1,1]){
 let x=-14+j*2.56,z=-40;
 cyl(x,-1.4,z,.32,.26,7.25,'#d04020');cyl(x,-1.41,z,.414,.385,1.67,ironBlue);
 for(let k of [-1,1]){cyl(x,-1.3,z+k*1.21,.174,.14,2.46,'#af3c29');box(x,.92,z,.29,.244,3.11,'#bd3c2b')}
 lantern(x-j*.69,3.55,z,'#ff5932',1.62)
 }
 box(-14,4.53,-40,6.52,.23,.229,'#bc3428');box(-14,5.62,-40,7.61,.42,.47,'#c63423');box(-14,5.9,-40,7.92,.24,.63,ironBlue);
 box(-14,6.091,-40,7.96,.16,.674,P[4]);
 for(let j=0;j<50;j++){
 let x=-65+j*2.63,z=-68+range(-7,7),h=range(3,12);
 rock(x,-1.38,z,7,h,8,'#414969');rock(x,h*.71-1.09,z,3.18,1.61,3.5,'#aebadb');
 if(j%2===0)glow(x,1.1,z+6.1,3.4,'#ff9836',.88)
 }
}
function portShip(){
 let g=nodeAt(scene,25,0,-39);g.rotation.y=.52;
 separate(()=>{
 for(let k of [-1,1]){
 for(let i=0;i<13;i++){
 let x=-9.1+i*1.4,w=2.76*(1-(abs(x)/11.2)**4);
 box(x,-.57,0,1.41,2.26,2*w,'#1e3956');box(x,.54,0,1.41,.28,2*w,'#d45032');box(x,.76,0,1.41,.17,2*w+.19,'#fff4da');
 box(x*.74,2.1,0,1.1,2.53,4.44,'#dee7ee');box(x*.74,2.28,k*2.24,.795,.719,.051,'#ffba63')
 }}
 for(let i of [-1,1]){cyl(i*3.7,3.37,0,.78,.65,2.66,'#b53024');cyl(i*3.7,5.38,0,.75,.69,.68,ironBlue)}
 box(4.7,3.99,0,3.12,1.34,4.51,'#3b5d78');box(4.7,4.85,0,3.72,.39,4.7,'#fff8de');
 cyl(4.7,4.89,0,.112,.066,4.27,ironBlue)
 },g);
 glow(4.7,9.19,0,1.88,'#ff5436',.88,false,g);updates.push(t=>{g.rotation.x=.025*sin(t*.83);g.position.y=.071*sin(t*1.13)})
}
function makeCruiser(){
 let g=town.vessel=nodeAt(scene,1,waterY+.25,-27.5);g.rotation.y=PI;g.userData.dynamic=true;
 separate(()=>{
 box(0,.021,0,2.64,.26,5.06,'#513735');
 for(let i=-6;i<=6;i++)box(i*.193,.19,0,.189,.09,5.06,i%2?'#995535':'#a8663f');
 for(let k of [-1,1]){
 box(1.29*k,.33,0,.142,.69,5.33,'#a03023');box(1.29*k,.67,0,.184,.075,5.38,'#eda549');
 box(0,.46,2.61*k,2.63,.426,.14,inkWood);
 for(let j of [-1,1]){cyl(1.22*k,.381,2.37*j,.048,.053,.89,ironBlue);cyl(1.22*k,1.26,2.37*j,.133,.137,.28,'#ffce67');cyl(1.22*k,1.54,2.37*j,.16,.05,.11,inkWood)}
 box(0,.45,1.19*k,2.47,.174,.503,inkWood)
 }},g);
 for(let j of [-1,1])glow(j*1.22,1.41,2.37,1.64,'#ff942d',.7,false,g);
 updates.push(t=>{g.position.y=waterY+.25+.047*sin(t*1.74);g.rotation.z=.019*sin(t*1.57)})
}

function ryokan(q){
 let {x,z}=q,wall='#dfab73',matc='#d5b46e';
 const b=(u,y,t,w,h,d,c)=>box(x-u,y,z+t,w,h,d,c);
 b(3.5,.013,0,7,.052,8,trimInn());
 function trimInn(){return '#995633'}
 for(let i=0;i<4;i++)for(let k=0;k<4;k++){
 b(1.64+1.48*i,.053,k*1.89-2.83,1.468,.055,1.877,(i+k)%2?matc:'#e5c283');
 for(let j of [-1,1])b(1.64+1.48*i+.712*j,.084,k*1.89-2.83,.054,.008,1.878,'#455743')}
 for(let j of [-1,1]){
 let t=j*3.94;
 b(3.5,1.56,t,7.08,3.26,.16,wall);block(x-3.5,z+t,7,.16);
 b(0,.28,j*2.48,.16,.61,3,inkWood);block(x,z+2.48,.21,3);
 b(0,2.64,j*2.45,.13,.74,3.11,inkWood);
 for(let i=0;i<6;i++)b(0,1.46,j*(1.033+i*.57),.14,2.93,i?.038:.167,inkWood);
 for(let h of [.61,1.98,2.29])b(0,h,j*2.49,.14,.055,3.01,inkWood);
 for(let k of [1.2,3.76]){b(-.123,1.62,j*k,.21,3.44,.193,inkWood);lantern(x+.44,1.96,z+j*k,'#ff9831',.81)}
 for(let i=0;i<5;i++){b(i*1.62+.24,1.51,j*3.848,.15,3.08,.09,inkWood);b(i*1.62+.24,2.91,0,.21,.242,7.91,inkWood)}
 b(3.5,1.59,j*3.814,3.42,1.97,.104,inkWood);b(3.5,1.59,j*3.727,3.26,1.81,.076,'#ffe099');
 for(let i=-4;i<=4;i++)b(3.5+i*.353,1.59,j*3.67,.028,1.81,.045,inkWood);
 for(let h of [.99,1.37,1.75,2.13])b(3.5,h,j*3.67,3.26,.029,.053,inkWood);
 let slide=separate(()=>{
 b(0,1.26,j*.49,.082,2.52,.964,'#ffdb90');
 for(let a of [-1,1])for(let i=0;i<6;i++)b(a*.053,.15+i*.43,j*.49,.071,.032,.991,inkWood);
 for(let k of [.031,.51,.95])b(0,1.23,j*k,.19,2.49,.062,inkWood)});
 slide.userData.dynamic=true;updates.push((t,d)=>{let r=abs(player.x-x)<2.33&&abs(player.z-z)<1.58;slide.position.z=lerp(slide.position.z,r?-1.02*j:0,expEase(12,d))});
 for(let k of [1.63,4.83]){
 lantern(x-k,2.38,z+j*2.38,'#ffbc5e',.78);cyl(x-k,2.64,z+j*2.38,.017,.017,.47,inkWood);
 glow(x-k,.123,z+j*2.38,3.75,'#ffb550',.34,true)
 }
 }
 b(6.91,1.55,0,.173,3.1,8,wall);block(x-6.91,z,.18,8);
 b(6.776,1.56,0,.076,2.49,1.112,inkWood);
 sign(x-6.71,1.56,z,1.016,2.38,'一期一会','#ffe7b3','#653931',PI/2,true);
 b(3.5,3.19,0,7.32,.23,8.45,trimInn());
 for(let k of [-1,1]){
 face([x-3.5,5.46,z-4.4],[x-3.5,5.46,z+4.4],[x-3.5+k*4.86,3.22,z+4.4],[x-3.5+k*4.86,3.22,z-4.4],P[4]);
 b(3.5-k*4.86,3.15,0,.21,.21,8.87,ironBlue);
 for(let i=-11;i<=11;i++)beam([x-3.5,5.48,z+i*.396],[x-3.5+k*4.86,3.25,z+i*.396],.057,'#cad7ea')
 }
 for(let j of [-1,1])tri([x,3.23,z+3.97*j],[x-7,3.23,z+3.97*j],[x-3.5,5.465,z+3.97*j],trimInn());
 b(3.5,5.57,0,.41,.24,8.98,ironBlue);b(3.5,5.72,0,.39,.133,9,P[4]);
 b(0,2.756,0,.38,.657,2.71,inkWood);
 sign(x+.204,2.735,z,2.61,.626,'旅籠　月汐',inkWood,'#ffe4a4',PI/2,false);
 for(let j=-2;j<=2;j++)b(-.2,2.23,j*.39,.042,.479,.365,q.col);
 sign(x+.235,2.251,z,1.68,.41,'月　汐',q.col,'#ffe5c1',PI/2,false);
 // Low tea table, cushions, folded bedding and bookcase.
 b(3.39,.463,.078,1.43,.102,1.98,'#8d4128');block(x-3.39,z+.078,1.46,2);
 for(let j of [-1,1])for(let k of [-1,1])b(3.39+.584*j,.258,.078+k*.83,.083,.386,.084,inkWood);
 for(let k of [-1,1]){b(3.39,.136,.061+k*1.59,.799,.087,.692,'#84344b');b(3.39,.187,.061+k*1.59,.699,.029,.592,'#c36758')}
 miniature('tea',x-3.275,.518,z+.59,1.16);miniature('dango',x-3.241,.518,z-.28,1.14);steamAt(x-3.29,.69,z+.59);
 cyl(x-3.75,.519,z,.112,.163,.19,'#184960');cyl(x-3.75,.71,z,.155,.051,.058,'#ffcb68');beam([x-3.75,.61,z],[x-3.858,.783,z+.216],.044,'#365f74');
 spot(x-3.18,z+.08,'坐下 · 旅馆茶席',teaTray,2.46,.79,6);
 for(let d of [-1,1]){
 b(5.27,.155,2.12*d,2.33,.155,1.32,'#fff2cc');b(4.94,.264,2.12*d,1.62,.142,1.28,'#a44546');b(6.03,.294,2.12*d,.454,.217,.771,'#fff6de');
 for(let j=-3;j<=3;j++)b(4.94+j*.225,.341,2.12*d,.053,.022,1.23,'#e8a75f');
 spot(x-5.26,z+2.12*d,'铺好的被褥 · 休息',restNight,2.31,.519,6)
 }
 b(1.178,.79,-3.437,.677,1.446,.657,trimInn());b(1.18,1.61,-3.44,.759,.127,.758,inkWood);miniature('vase',x-1.176,1.681,z-3.437,1.249);
 block(x-1.18,z-3.435,.68,.68)
}
function footPool(x,z){
 box(x,.19,z,3.62,.39,2.76,'#584435');block(x,z,3.68,2.82);
 box(x,.4,z,3.28,.064,2.46,'#639da2');
 for(let j of [-1,1]){box(x+1.73*j,.426,z,.205,.192,2.875,'#d69151');box(x,.426,z+1.343*j,3.55,.227,.229,'#d39458')}
 for(let i=0;i<5;i++)steamAt(x+range(-1.31,1.22),.49,z+range(-1,1),2.67);
 for(let i=0;i<6;i++){
 let ripple=separate(()=>ring(0,0,0,.23,.011,'#9fe2d7',22));ripple.rotation.x=PI/2;ripple.position.copy(v(x+range(-1,1),.445,z+range(-.73,.73)));updates.push(t=>ripple.scale.setScalar(.47+1.55*((t*.47+i*.155)%1)))
 }
 box(x+.09,.46,z+1.67,3.35,.12,.45,trimSpa());function trimSpa(){return '#82432a'}
 for(let k of [-1,1])box(x+1.09*k,.241,z+1.67,.12,.48,.255,inkWood);
 block(x+.09,z+1.67,3.37,.429);sign(x,.788,z+1.95,1.33,.399,'足　湯',inkWood,'#ffe8c6',PI,false);
 for(let k of [-1,1])box(x+.52*k,.534,z+1.899,.056,.84,.061,inkWood);
 for(let k of [-1,1]){
 let u=x+k*1.57,v=z-1.317;
 cyl(u,.44,v,.079,.076,2.46,'#704426');beam([u,2.73,v],[u,2.73,v+.76],.051,'#7e5532');
 lantern(u,2.07,v+.65,'#ff7543',.918);
 }
 beam([x-1.67,2.72,z-1.32],[x+1.67,2.72,z-1.32],.055,inkWood);
 for(let j=-3;j<=3;j++)box(x+j*.428,2.529,z-1.32,.399,.393,.026,j===0?'#983528':'#274558');
 sign(x,2.54,z-1.285,1.63,.318,'月汐の湯','#26455a','#f9d4a0',PI,false);
 cyl(x-.84,.41,z-1.12,.114,.126,.942,'#b68947',12);beam([x-.84,1.27,z-1.14],[x-.84,1.03,z-.52],.084,'#d1aa5b',10);
 beam([x-.84,1.01,z-.528],[x-.84,.433,z-.424],.034,'#94d3df',6);steamAt(x-.814,.52,z-.45,2.4);
 spot(x,z+1.75,'在热气里泡脚',()=>{sitHere(x+.37,z+1.65,1);player.yaw=PI;player.pitch=-.32;stamp('足汤');notifyUser('木屐放在一边，水温刚好。')},2.52,.82)
}
function yatai(z,i){
 const [name,jp,food,price,id,col]=market[i],x=18.42;
 let wood='#7c4028';
 box(x,.539,z,.78,1.068,3.6,wood);box(x,1.089,z,.952,.098,3.773,'#db914c');
 block(19.23,z,2.41,3.81);
 for(let j=-6;j<=6;j++)box(x-.405,.535,z+j*.269,.053,.958,.239,j%2?'#8c3e25':'#955330');
 for(let k of [-1,1]){
 box(x,1.5,z+k*1.73,.127,3,.147,inkWood);
 for(let a of [-1,1]){rock(x+.42*a,-.022,z+k*1.71,.343,.382,.372,P[4]);lantern(x+.491*a,2.023,z+k*1.55,k>0?'#ffbc51':'#ff5325',.673)}
 }
 for(let j=-4;j<=4;j++){
 let s=z+j*.439;
 face([17.21,2.74,s-.221],[19.94,3.37,s-.221],[19.94,3.37,s+.221],[17.21,2.74,s+.221],j%2?'#f5cf91':col);
 box(17.264,2.535,s,.053,.467,.425,j%2?'#f6d29a':col)
 }
 sign(17.193,2.549,z,2.54,.529,jp,col,'#fff5d8',-PI/2,false);
 sign(17.986,.766,z,1.342,.314,price+' 円',inkWood,'#ffe599',-PI/2,false);
 box(x,1.168,z-.49,.635,.074,1.58,ironBlue);
 for(let j=0;j<6;j++)box(x,1.217,z-1.14+j*.236,.64,.026,.021,'#ed9349');
 for(let j of [-1,0,1])miniature(id,x,1.232,z-.48+j*.49,1.18);
 for(let j of [-1,1])steamAt(x,1.277,z-.456+j*.35,1.57);
 for(let j of [0,1,2]){cyl(x,1.153,z+.637+.222*j,.082,.081,.23,['#d7582a','#f5d977','#8d992b'][j]);cyl(x,1.38,z+.637+.222*j,.084,.027,.095,whiteBay())}
 function whiteBay(){return '#ffe8ab'}
 spot(x-.16,z,name+' · '+food,()=>stallPage(i),2.89,1.442);
 glow(x-.46,1.741,z,2.48,'#ff8c26',.33);glow(17.37,.035,z,4.47,'#ff972f',.41,true)
}
function streetFood(id,x,y,z,k){
 const c=(u,h,d,w,r,l,col)=>box(x+u*k,y+h*k,z+d*k,w*k,r*k,l*k,col),r=(u,h,d,w,a,l,col)=>rock(x+u*k,y+h*k,z+d*k,w*k,a*k,l*k,col,10);
 c(0,.016,0,.399,.023,.267,'#edb464');
 if(id==='tako'){
 for(let i=-1;i<=1;i++)for(let j of [-1,1]){
 let a=i*.121,b=j*.061;r(a,.031,b,.062,.091,.059,'#ca632b');r(a,.096,b,.054,.031,.049,'#763326');
 for(let l=-1;l<=1;l++){c(a+l*.022,.124,b,.008,.008,.069,'#ffe2b3');r(a+.012,.125,b+.021*l,.009,.012,.011,'#609534')}
 }}
 else{
 let cake=id==='tai',body=cake?'#d98431':'#86432c';
 r(.037,.038,0,.134,.079,.096,body);r(-.094,.039,0,.078,.064,.051,body);
 for(let j of [-1,1])r(-.145,.038,j*.039,.047,.032,.042,body);
 for(let i=-2;i<3;i++)c(.036+i*.033,.114-.005*abs(i),0,.01,.009,.091,cake?'#aa501b':'#542c29');
 r(.114,.097,.027,.01,.017,.013,ironBlue);
 if(!cake)r(-.09,.049,-.091,.039,.031,.028,'#f2d452')
 }
}
function bayCast(){
 for(let j=0;j<3;j++)person(16+j,[[19.28,-11.45-j*4.6]],j%2?'#eab377':'#e9dfbc',market[j][5],-PI/2);
 person(19,[[-17.96,-15.65]],'#efbb83','#8d4454',PI/2);
 spot(-17.96,-15.65,'与旅馆主人千代交谈',innHost,2.52,1.38,6);
 block(-17.96,-15.65,.51,.52)
}

// The town uses metres. Positive map z points north (negative WebGL Z).
let town=null;
const shops=[
 {name:'雪见拉面',jp:'雪見らーめん',kind:'麺',x:-3.6,z:6,s:1,col:'#ac3626',lantern:'#ff4a1f',host:'健太',greet:'冷透了吧。锅里是今早熬的汤，先捧着碗暖暖手。',menu:[
 ['黄油玉米拉面',850,'ramen','黄油一点点化开，汤底有味噌的咸香。'],['海苔酱油拉面',760,'shoyu','卷面吸足了清汤，最后那片海苔还带着海味。'],['热麦茶',0,'tea','杯沿有点烫，呼出去的气都带着烘过的麦香。']]},
 {name:'北灯玻璃铺',jp:'北灯硝子店',kind:'硝',x:-3.6,z:14.4,s:1,col:'#167879',lantern:'#65fbe9',host:'灯子',greet:'蓝色是运河，绿色是岸边的灯。拿起来，透过杯底看看雪。',menu:[
 ['运河蓝花瓶',1200,'vase','灯光在蓝色瓶身里转了一圈。能装下一枝春天的花。'],['薄荷玻璃杯',680,'glass','杯壁藏着一个圆圆的气泡。'],['琥珀小灯',920,'lamp','小小一盏，把今夜的雪也照暖了。']]},
 {name:'汐音寿司',jp:'鮨　汐音',kind:'鮨',x:-3.6,z:25.6,s:1,col:'#354576',lantern:'#ff9941',host:'源一',greet:'刚捏好的，趁醋饭还温着。今天的三文鱼尤其肥。',menu:[
 ['三文鱼握寿司',920,'sushi','鱼肉比想象里更柔软，指尖还粘着一粒米。'],['赤身金枪鱼',1100,'tuna','一点山葵的辛辣，衬出了鱼肉的甜。'],['煎茶',0,'tea','热茶冲淡了口中的鲜味。']]},
 {name:'星钟八音盒堂',jp:'星のオルゴール',kind:'音',x:-3.6,z:34,s:1,col:'#733747',lantern:'#ff9550',host:'弦',greet:'发条转两圈就好。喜欢哪一首？带走之后，打开旅行袋还能再听。',menu:[
 ['雪落运河',1380,'music','玻璃罩里有一棵小雪松。'],['列车向北',1360,'train','红色小火车藏在木盒里。'],['月色圆舞曲',1500,'moon','一弯金色的月，刚好能放在手心。']]},
 {name:'灯船咖啡馆',jp:'喫茶　灯船',kind:'珈',x:20,z:10,s:-1,col:'#915128',lantern:'#ffb648',host:'美咲',greet:'有靠窗的空位，想坐多久都行。杯子放着就好。',menu:[
 ['深焙手冲咖啡',450,'coffee','有一点苦，咽下去却像吃了烤榛子。'],['雪顶芝士蛋糕',550,'cake','奶香很轻，叉子落下去的时候几乎没有声音。'],['热牛奶',260,'milk','杯子上浮着一圈奶泡，鼻尖也沾了点白。']]},
 {name:'六花菓子屋',jp:'六花甘味処',kind:'甘',x:20,z:30,s:-1,col:'#a54e60',lantern:'#ff7895',host:'小春',greet:'今天最后一盘刚刚出炉。窗外的三花猫也闻到香味了。',menu:[
 ['草莓大福',320,'berry','薄薄的糯米皮，包着一整颗酸甜的草莓。'],['三色团子',280,'dango','一串三颗，最后留下淡淡的艾草香。'],['抹茶',380,'matcha','碗里的泡沫很细，入口微苦，回味清甜。']]}
];
const bridges=[-16,0,20,40],inkWood='#4f2b28',darkWood='#382333',ironBlue='#233049';
function block(x,z,w,d){town.blocks.push([x-w*.5,x+w*.5,z-d*.5,z+d*.5])}
function spot(x,z,name,act,range=2.4,y=1.28,room=-1){let a={x,z,name,act,range,y,room};town.spots.push(a);return a}
function atShop(x,z){return shops.findIndex(q=>(q.x-x)*q.s>0&&(q.x-x)*q.s<7&&abs(z-q.z)<4)}
function chainLight(a,b,drop=.46,count=13){
 wire(a,b,drop,.014,ironBlue);
 for(let i=1;i<count;i++){
 let f=i/count,x=lerp(a[0],b[0],f),y=lerp(a[1],b[1],f)-4*f*(1-f)*drop,z=lerp(a[2],b[2],f);
 cyl(x,y-.1,z,.048,.037,.1,'#ffdf86',6);if(i%2===0)glow(x,y-.08,z,.66,'#ffac44',.7)
 }
}
function sittingBench(x,z,side){
 let col='#834534';
 for(let k of [-1,1]){
 box(x,.22,z+k*.79,.42,.44,.09,ironBlue);
 box(x-side*.25,.6,z+k*.79,.07,.8,.07,ironBlue)}
 for(let j=-1;j<=1;j++)box(x+j*.16,.45,z,.152,.072,2,col);
 for(let j of [.71,.88])box(x-side*.247,j,z,.065,.14,2,col);
 box(x-side*.25,.983,z,.088,.067,2,P[4]);block(x,z,.57,2);
 spot(x,z,'坐下看雪',()=>sitHere(x,z,side),2.23,.77)
}
function snowFriend(x,z){
 for(let [y,r] of [[.37,.49],[.96,.36]]){
 cyl(x,y-r*.46,z,r*.88,r,.46*r,P[4]);rock(x,y,z,r,r,r,'#e7f3ff',11)}
 cyl(x,.65,z,.36,.39,.139,'#ed4339');box(x+.15,.58,z-.41,.16,.36,.074,'#e63c38');
 for(let k of [-1,1]){box(x+k*.13,1.036,z-.332,.064,.062,.056,ironBlue);beam([x,.47,z],[x+k*.84,.86,z],.035,inkWood)}
 beam([x,.93,z-.33],[x,.9,z-.54],.05,'#f8802c');cyl(x,1.23,z,.31,.196,.32,'#ab323b');block(x,z,.84,.74);
 spot(x,z,'给雪人补一捧雪',()=>{addStamp('雪人');ting(0);notifyUser('拍了拍雪人的帽檐，手套上都是雪。');town.flurry(x,1.47,z)},2.35,1)
}
function otaruTower(x,z){
 clockDetails(x,z);
 block(x,z,4.8,4.5);
 let brick='#803b34',trim='#ebba87';
 box(x,4,z,4.6,8,4.3,brick);
 for(let j=0;j<27;j++){let y=j*.296;box(x,y,z-2.16,4.57,.017,.03,'#4a3435');for(let u=-1.9+(j%2)*.4;u<2.15;u+=.82)box(x+u,y+.15,z-2.16,.017,.29,.03,'#4a3435')}
 for(let j of [0,3.9,7.6,8.2]){box(x,j,z,4.9,.29,4.72,trim);box(x,j+.19,z,5,.13,4.8,P[4])}
 for(let k of [-1,1]){box(x+k*2.22,4,z-2.16,.26,8,.26,trim);
 for(let j of [1.8,5.63]){box(x+k*1.48,j,z-2.19,.76,1.7,.14,ironBlue);box(x+k*1.48,j,z-2.27,.63,1.54,.04,'#ffb260');box(x+k*1.48,j,z-2.32,.04,1.54,.04,inkWood)}
 }
 box(x,1.15,z-2.24,1.82,2.32,.24,inkWood);
 sign(x,2.87,z-2.42,2.3,.58,'小樽時計台',inkWood,'#ffe5a3',0,false);
 letterPost(x,z-2.95);
 box(x,9.9,z,3.44,3.37,3.44,'#435166');
 for(let a of [0,PI/2,PI,PI*1.5]){
 let clockFace=separate(()=>{
 let op=1.735;
 for(let j=0;j<48;j++){let f=j*tau/48,k=f+tau/48;tri([0,0,-op],[1.31*sin(f),1.31*cos(f),-op],[1.31*sin(k),1.31*cos(k),-op],'#ffe9b1')}
 ring(0,0,-op-.01,1.33,.096,'#d69845');ring(0,0,-op-.015,1.18,.02,inkWood);
 for(let j=0;j<12;j++)beam([1.12*sin(j*PI/6),1.12*cos(j*PI/6),-1.76],[.96*sin(j*PI/6),.96*cos(j*PI/6),-1.76],.037,inkWood);
 beam([0,0,-1.8],[-.93,-.33,-1.8],.043,inkWood);beam([0,0,-1.8],[-.24,-.69,-1.8],.074,inkWood)
 });clockFace.position.copy(v(x,9.95,z));clockFace.rotation.y=a}
 box(x,11.63,z,4.24,.31,4.24,inkWood);box(x,11.84,z,4.3,.15,4.3,P[4]);
 for(let j=0;j<4;j++){
 let p=k=>[x+2.28*(k%4<2?-1:1),11.94,z+2.28*([0,3].includes(k%4)?-1:1)];
 tri(p(j),p(j+1),[x,15.88,z],j%2?'#578495':'#3b6177');beam(p(j),[x,15.88,z],.091,P[4])}
 cyl(x,15.3,z,.1,.038,2.18,'#d39444');glow(x,16,z,4,'#ffbe62')
}
function townBridge(z){
 box(8.2,-.29,z,10.6,.55,4.42,ironBlue);
 for(let i=0;i<34;i++)box(3.1+(i+.5)*.3,-.033,z,.297,.07,4.4,pick(['#946566','#865c58','#976d66']));
 for(let k of [-1,1]){
 let Z=z+2.12*k,c=z===20?'#ab3828':'#383850';
 block(8.2,Z,10.46,.17);
 box(8.2,.86,Z,10.45,.115,.17,c);box(8.2,.944,Z,10.45,.052,.18,P[4]);box(8.2,.29,Z,10.45,.105,.11,c);
 for(let i=0;i<=18;i++){let x=3.07+i*.57;box(x,.46,Z,.08,.92,.08,c);if(i%3===0){box(x,.52,Z,.187,1.04,.19,c);cyl(x,1.02,Z,.153,.03,.19,'#e7a354')}}
 }
}
function letterPost(x,z){
 cyl(x,0,z,.15,.115,.54,ironBlue);cyl(x,.43,z,.27,.27,.87,'#d02d27',14);
 cyl(x,1.29,z,.33,.29,.13,'#c92724');cyl(x,1.43,z,.31,.19,.08,P[4]);
 box(x,1.17,z-.253,.31,.09,.038,inkWood);box(x,.98,z-.27,.18,.025,.02,'#fff5cf');box(x,.91,z-.27,.18,.024,.02,'#fff5cf');box(x,.86,z-.27,.025,.12,.02,'#fff5cf');
 block(x,z,.57,.57);spot(x,z,'打开钟楼邮筒',postStory,2.32,1.15)
}
function canal(){
 for(let [l,r] of [[-42,3.2],[13.2,45]]){
 let x=(l+r)/2;
 box(x,-1.03,22.5,r-l,2.04,91,'#657086');box(x,-.104,22.5,r-l,.203,91,'#c2cce5');
 }
 for(let j of [0,1]){
 let x=j?13.29:3.11,h=j?1:-1;
 for(let z=-22;z<=48;z++){
 clad('quay',()=>box(x,-.56,z,.38,1.123,.984,pick(['#556177','#4b4760','#62617a'])));
 if(!bridges.some(b=>abs(b-z)<2.51)){box(x,.05,z,.4,.128,.99,P[4]);if(z%2===0)drift(x,.085,z,.33,.32,.49)}
 }
 for(let [l,r] of [[-23,-18.2],[-13.8,-2.2],[2.2,17.8],[22.2,37.8],[42.2,49]]){
 block(x,l+(r-l)/2,.23,r-l);
 let n=Math.ceil((r-l)/2.4),d=(r-l)/n;
 for(let i=0;i<=n;i++){
 let z=l+i*d;box(x,.42,z,.16,.84,.16,ironBlue);box(x,.86,z,.24,.17,.24,ironBlue);drift(x,1,z,.15,.105,.16);
 if(i)wire([x,.75,z-d],[x,.75,z],.16,.026,ironBlue)
 }}
 for(let z of [-21.5,-18.94,-13.08,-7,-3,3.1,10,16.9,23.1,30,36.9,43])lamp(x+h*.48,0,z);
 // Preserve the historic random stream for buildings around the canal.
 for(let z=-22;z<46;z+=1.11)for(let i=0;i<4;i++)rand();
 shoveledWalk(x,h);
 }
 for(let z of bridges)townBridge(z);
 for(let [z,x] of [[6,15],[13,18],[25,15],[34,18],[-5.24,2.35],[27,1.55],[38,-14],[32,-18]]){pine(x,0,z,range(3,5.4));block(x,z,.76,.76);drift(x,.09,z,.86,.48,.93)}
 for(let [x,z,h] of [[2,13.6,1],[15,16.1,-1],[14.7,27,-1],[1.93,33.1,1],[-14,28,1]])sittingBench(x,z,h);
 for(let z of [4.8,15.72,25.8,35.72]){
 chainLight([-4,4.67,z],[2.65,3.49,z<10?3.1:z<20?16.9:z<30?23.1:36.9],.49,14)}
 for(let z of [10,30])chainLight([13.76,3.42,z],[20.2,4.65,z],.44,13);
 for(let [x,z] of [[6,11],[10.58,29],[9,-5],[7.2,46]])boat(x,z,1.14);
 for(let j=0;j<29;j++){
 let x=range(4,12),z=range(-7,46);if(bridges.some(b=>abs(z-b)<3))continue;
 let m=separate(()=>{cyl(0,0,0,.29,.24,.08,'#c8cee4');cyl(0,.07,0,.113,.087,.15,'#ff9d44');cyl(0,.22,0,.049,.012,.112,'#fff1a1')});
 glow(0,.2,0,1.34,'#ff9520',.8,false,m);
 updates.push(t=>{m.position.copy(v(x+.27*sin(j+t*.41),waterY+.052+.042*sin(j+t*1.8),z+.34*sin(j*2+t*.21)))})
 }
}
function townEdges(){
 for(let z of [-6,1.4,18.25,21.75,37.8,45]){
 let w=z===18.25||z===21.75?3.28:z===1.4?7.9:7.1;
 house(20,z,-1,w,range(4.56,6.43),'kura',0,'石造倉庫');block(23,z,6.6,w)
 }
 block(22,5.68,4,.66);drift(20.77,0,5.68,.98,.71,.47);
 for(let gap of [15.32,24.68]){
 block(22.76,gap,3.47,2.68);
 pine(21.37,0,gap,3.66);drift(21.37,0,gap,.89,.83,1)
 }
 for(let i=0;i<8;i++){
 if(i===1||i===5)continue;let z=-6+i*7.5;house(-20,z,1,7.45,range(4.6,7.2),i===3?'kura':'inn',0,['旅館','北海','書店','小樽駅','写真館','温泉','民宿','旅館'][i]);block(-22.6,z,5.8,7.46);
 if(i!==3&&i!==6){pine(-18.6,0,z+2.61,range(3.7,6.2));block(-18.6,z+2.61,.89,.89)}
 }
 for(let [x,z] of [[-12,3],[-12,16],[-12,24],[-12,37],[-17,20],[-18,40],[-8,41],[-2,41],[17.8,-3],[17.8,42]]){
 lamp(x,0,z);drift(x,.01,z,.51,.3,.52)}
 for(let z of [2,18,22,38]){chainLight([-10,4.7,z],[-19.9,4.3,z],1.03,21)}
 for(let k of []){
 let z=45.85;
 for(let [a,b]of [[-20,3.2],[13.2,20]]){
 let w=b-a;
 for(let y of [.27,.85,.95])box((a+b)/2,y,z,w,.09,.146,y===.95?P[4]:ironBlue);
 for(let x=a;x<b;x+=1.43){
 box(x,.53,z,.112,1.06,.126,ironBlue);
 if(rand()<.38)pine(x,0,z+2.1*k,range(2.8,7));drift(x,.03,z,.96,.53,.43)}
 }}
 
 
 for(let z of [-1.8,20,40.4])for(let x of [-6,-14]){
 box(x,.99,z,.12,1.98,.12,inkWood);
 for(let j=0;j<2;j++)sign(x,1.84-j*.4,z,1.68,.372,j?'← 小樽駅':'運 河 →',j?'#3d4a55':'#743e32','#ffeabe',0,false);
 block(x,z,.2,.24)
 }
 otaruTower(-1.5,44.7);snowFriend(-4,39.5);snowFriend(17.72,22.36);snowFriend(-13,9.15);
 
 let x=-18.82,z=16.5;
 box(x,1.83,z,.4,3.66,4.66,ironBlue);
 for(let j of [-1,1]){box(x+.23,1.4,z+j*.85,.074,2.8,1.64,inkWood);box(x+.29,1.67,z+j*.85,.06,1.43,1.42,'#ffbf6b');lantern(x+.68,2.46,z+j*2.32,'#ffb448',.76)}
 sign(x+.274,3.16,z,3.53,.72,'駅 案 内 所',ironBlue,'#fff3ca',PI/2,false);block(x-.34,z,1.35,4.66);
 spot(-18.4,z,'车站问讯处 · 查看车票',ticketOffice,3.1);
 for(let i=0;i<7;i++){
 let x=-18.06+i*1.03,z=33.91+sin(i*.86)*1.11;
 if(i%2===0)pine(x,0,z,range(3.5,6.3));else tree(x,0,z,3);
 drift(x,.04,z,.86,.69,.74);block(x,z,1.16,1.08)
 }
 for(let k of [-1,1]){
 let x=-15+k*1.66,z=31;
 cyl(x,0,z,.18,.13,3.4,'#c03922');cyl(x,0,z,.19,.17,.58,ironBlue);block(x,z,.36,.36);lamp(x,.04,z-1,false)}
 box(-15,3.51,31,5,.24,.32,'#ae3221');box(-15,3.72,31,5.24,.155,.51,ironBlue);box(-15,3.82,31,5.33,.13,.57,P[4]);
 box(-15,2.78,31,4.3,.133,.14,'#c13b23');box(-15,3.09,31,.56,.75,.265,inkWood);sign(-15,3.1,30.84,.49,.68,'雪灯','#572f27','#ffe3ab');
 for(let j=-1;j<=1;j++)for(let i=0;i<5;i++){
 let x=-15+j*.86,z=32.43+(i-2)*.28;box(x,.49,z,.12,.94,.087,inkWood);box(x,.96,z,.27,.22,.14,'#b53428');cyl(x,1.09,z,.093,.044,.149,'#fff3a9')}
 spot(-15,32.12,'在雪灯前许愿',wishHere,2.37,1);
 for(let [x,z] of [[17.9,3.72],[-12,13.5],[17.9,37.8],[-13,-3.5]]){drift(x,0,z,.94,.67,1);pine(x,0,z,range(3.1,5));block(x,z,.94,1)}
}
function skyLineSnow(){
 for(let j=0;j<72;j++){
 let a=j*tau/72,d=range(47,68),x=d*sin(a),z=18+d*cos(a),h=range(3,13);if(z<-18&&abs(x)<36)continue;
 box(x,h*.5-.12,z,6,h,6,lit('#7e778d'));box(x,h,z,6,.23,6,P[4]);
 for(let y=1.5;y<h-.2;y+=1.68)for(let i=-1;i<=1;i++)if(rand()>.33)box(x+i*1.52,y,z-(z>18?3.02:-3.02),.69,.57,.05,'#ffbe73')
 }}
function townWeather(){
 let n=4700,p=new Float32Array(n*3),g=new T.BufferGeometry(),a=new T.BufferAttribute(p,3);
 g.setAttribute('position',a);for(let i=0;i<n;i++){p[3*i]=range(-24,27);p[3*i+1]=range(0,15);p[3*i+2]=range(-50,38)}
 let m=new T.Points(g,new T.PointsMaterial({map:unit,size:.128,opacity:.92,transparent:true,depthWrite:false,color:0xfdf9ff}));m.frustumCulled=false;scene.add(m);
 updates.push((t,dt)=>{
 for(let i=0;i<n;i++){
 let j=i*3;
 p[j]+=dt*((town.snowWind||0)*2.27+.17+.26*sin(i+t*.73));p[j+2]+=dt*.17*cos(t+i);
 p[j+1]-=dt*(.51+.17*(i%5));if(abs(p[j]-player.x)>24)p[j]=player.x-23.9*Math.sign(p[j]-player.x);
 if(abs(p[j+2]+player.z)>26)p[j+2]=-player.z-25.9*Math.sign(p[j+2]+player.z);
 let fy=westY(p[j]);if(p[j+1]<fy+.035||p[j+1]>fy+16||p[j+1]<fy+6&&coveredWest(p[j],-p[j+2])||p[j+1]<3.75&&(atShop(p[j],-p[j+2])>=0||artisanRoom(p[j],-p[j+2]))){p[j]=player.x+range(-24,24);p[j+1]=15+westY(p[j]);p[j+2]=-player.z+range(-26,26)}
 }a.needsUpdate=true;m.material.opacity=.94*town.snowfall
 });
 let snowBits=Array.from({length:20},()=>separate(()=>rock(0,0,0,.027,.038,.029,'#fff4ca',5)));
 let pop=0,source;
 town.flurry=(x,y,z)=>{source=[x,y,z];pop=1};
 updates.push((t,dt)=>{pop=max(0,pop-dt*1.25);snowBits.forEach((m,i)=>{m.visible=pop>0;if(pop>0){
 let f=1-pop;m.position.copy(v(source[0]+f*cos(7*i),source[1]+f*(2.9+i*.051)-4*f*f,source[2]+f*sin(7*i)));m.scale.setScalar(pop*1.5)
 }})})
}

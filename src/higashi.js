// A compact walk from Higashiyama to Arashiyama with continuous FPS movement.
const kStores=[
 {name:'若竹茶寮',jp:'茶寮　若竹',kind:'茶',host:'葵',x:4.27,z:1.2,s:1,col:'#426150',lantern:'#ff9635',menu:[['石磨抹茶',490,'matcha','把最后一点茶沫也喝掉，舌尖慢慢回甘。'],['三色团子',320,'dango','梅花色、雪白色和新茶色，像三个季节。'],['焙茶',220,'tea','杯底有一缕烘烤的香气。']]},
 {name:'花见版画铺',jp:'花見版画',kind:'紙',host:'宗介',x:11.59,z:4,s:-1,col:'#924130',lantern:'#ff7234',menu:[['东山暮色',0,'print0','八坂塔剪影'],['竹间月',0,'print1','竹叶与月'],['河畔春讯',0,'print2','渡桥与早梅']]},
 {name:'祇园甘味屋',jp:'祇園甘味処',kind:'甘',host:'雏子',x:4.27,z:12.61,s:1,col:'#98374a',lantern:'#ffad52',menu:[['梅色大福',380,'berry','酸甜的果汁沾了指尖。'],['京风煎茶',230,'tea','清淡的煎茶和果子很相配。'],['牛乳蛋糕',460,'cake','软绵绵的，尝起来有一层淡淡的奶香。']]},
 {name:'风音工房',jp:'風音工房',kind:'鈴',host:'秋彦',x:11.59,z:13.3,s:-1,col:'#384b6a',lantern:'#ffc680',menu:[['竹风铃',610,'chime0','低沉的竹节声'],['白梅铃',730,'chime1','清脆的金属声'],['夕月铃',800,'chime2','玻璃碰响的余韵']]}
];
const kyotoLocals=[
 ['小夜','茶寮学徒','#b54437','#f8c092',[[6.04,-1.47],[6.52,6.04],[6.44,11.72],[5.66,18.76],[1.67,19.66],[-3.4,19.38],[2.29,20.37],[8.48,18.84],[8.62,8.04],[7.81,-1.47]],'茶要沿着碗底轻轻搅开，最后用力一点，才会有细细的一层泡沫。','若竹茶寮'],
 ['晴人','画师','#45466b','#efb840',[[9.5,11],[9.34,2.73],[9.56,-5.42],[1.16,-5.62],[-9.37,-5.61],[-15.11,-5.75],[-9.36,-6.2],[5.76,-6.13],[9.26,-4.21]],'我想画一幅京都，不画人。可是每次落笔，总忍不住添一把红伞。','花见版画铺'],
 ['绫','灯笼匠','#a65a72','#fac3a2',[[-3.69,8],[-3.86,20.2],[-4,30.38],[-3.27,36.86],[-6.87,37],[-11.68,37.32],[-3.73,37.55]],'等河水暗下来，一盏灯就能照亮很长一段路。去小码头挑一盏吧。','鸭川放灯'],
 ['志郎','竹细工师傅','#436e56','#f2ce87',[[-18.32,13.88],[-18.34,1.63],[-18.15,-4.53],[-18.11,8.32],[-17.7,23.72],[-17.86,35.74]],'有时我把三根长短不同的竹管挂在林子里。你从低到高敲一次，听听那段回声。','岚山竹径'],
 ['夏树','访客','#3b7493','#ef7b4e',[[7.78,18.84],[8.98,24.18],[9.04,32],[12,33.74],[16,35.52],[13.27,32.06],[6.49,31.48],[6.4,23.39],[6.21,19.81]],'站在石阶最上面回头看，整条街像一排小小的火柴盒。','东山五重塔'],
 ['佐和','神社巫女','#ae2c27','#fff3db',[[-25.47,19.22],[-25.5,29.44],[-25.41,27.85],[-25.66,-1.19]],'每张签上都是一句话，带走喜欢的那一句就好。','朱门小径']
];
const kDest=[
 [6,1.2,'若竹茶寮'],[10.36,4,'花见版画铺'],[5.33,12.61,'祇园甘味屋'],[10.35,13.3,'风音工房'],[7.7,34.44,'东山五重塔'],[18.12,37.31,'八坂小社'],[-3.94,8.6,'鸭川放灯'],[-9,20,'渡月桥'],[-17.83,15.24,'岚山竹径'],[-25.5,28.31,'朱门小径'],[18.7,-6.5,'锦市小摊'],[4.53,-8.49,'京都站']
];
const kBridges=[-5.8,20,37];
function kHeight(x,z){return hillLevel(x,z)}
function kInside(x,z){return kStores.findIndex(q=>(q.x-x)*q.s>0&&(q.x-x)*q.s<7&&abs(q.z-z)<4)}
function launchKyoto(resume){
 destroy();locks=[];index=8;D={...days[8],name:'京都漫游',puzzle:'free'};
 let h=save.kyoto={coins:12000,marks:[],sweets:[],bells:[],friends:[],prints:[],sun:0,...save.kyoto};
 town={kyo:true,f:h,hands:new T.Scene(),blocks:[],spots:[],walkers:[],trail:[],target:null,room:-1,travel:0,zoom:0,sit:0,vx:0,vz:0,bob:0,page:'',aim:null,food:null,follow:false,smudges:[],feet:0};
 player=resume&&h.pose?{...h.pose}:{x:7.11,z:-5.64,yaw:.026,pitch:.144};
 flow={mode:'walk'};body=hero=effects=collect=experience=null;styleMode=save.style||0;
 elapsed=running=0;focusUntil=0;zone='';solved=true;steps=[];folds=[];crane=null;lookUntil=0;
 lens={state:0,cancel(){},look(dx,dy){let k=opt.sensitivity*(holdingFocus?.45:1);player.yaw=wrap(player.yaw+dx*k);player.pitch=clamp(player.pitch+dy*k,-1.529,1.529)}};
 scene=new T.Scene();P=skies[6].slice();P[4]='#394154';light=.85;night=false;snow=false;waterY=-.79;
 G=startBatch();objects={};texes=[];updates=[];seed=20370221;
 makeGlow();environment();uniforms.harbor.value=.25;uniforms.cut.value=uniforms.roof.value=0;iris(0);
 mountains();kGround();kStores.length=4;kStores.forEach(shopHouse);kStreetDetails();springDetails();kTemple();kGrove();splitTown();expandWorld();G=null;
 for(let [x,z] of locks)block(x,z,.189,.189);
 kStores.forEach((q,i)=>person(i+10,[[q.x-5.626*q.s,q.z]],i%2?'#efd69e':'#e9d6b3',q.col,q.s*PI/2));
 kyotoLocals.forEach(([name,role,a,b,path],i)=>person(i,path,a,b,0));
 person(16,[[19.85,-6.48]],'#ffe3b9','#ae412b',-PI/2);
 kFloat();skyFlock();G=startBatch();initStory();setupKyotoDays();lifeExtras();splitTown();G=null;finishWorld();bake();
 document.body.classList.add('town','miyako');$('#journalTitle').textContent='集印册';
 $('#desktopHint').textContent='WASD 行走　C 单车　E 互动';$('#book').onclick=townMap;
 musTime=clock+.93;melody=0;uniforms.brush.value=styleMode===2?0:.292;
 startWindow();kyotoFrame(0);[62,69,73,78].forEach((n,i)=>note(n,.208*i,.053,3.62))
}
function kGround(){
 for(let [a,b] of [[-49,-12.89],[-5.03,46]]){
 box((a+b)/2,-1.022,17,b-a,2.02,114,'#777467');box((a+b)/2,-.13,17,b-a,.25,114,a< -10?'#958858':'#9b8572')}
 box(17.8,1.58,48,34.39,3.206,34,'#876450');box(17.8,3.116,48,34.39,.167,34,'#b6997a');
 block(.62,35.1,.14,24.6);block(2.53,26.98,3.83,8.13);block(18.56,26.98,13.67,8.13);
 for(let j=0;j<20;j++){
 let y=j*.16+.16,z=23.2+j*.4;
 box(7.91,y/2-.007,z,7.14,y,.4,'#897569');
 for(let i=0;i<6;i++)box(4.93+1.196*i,y,z,1.18,.041,.394,pick(['#c1ae96','#b99e8b','#b8a18f']));
 for(let x of [4.56,11.33]){
 if(!(j%4))box(x,y+.43,z,.103,.91,.104,inkWood);
 beam([x,y+.85,z-.21],[x,y+1.01,z+.2],.062,'#9a442b')
 }}
 for(let a of [2.5,18.32]){
 let w=a<5?3.9:13.26;
 for(let j=0;j<8;j++)box(a,(j+1)*.211,23.5+j,w,.416*(j+1),1.01,'#666750');
 for(let j=0;j<9;j++){let z=23.26+j;let x=a<5?3.31:12.34;
 rock(x,j*.407,z,.788,.965,.89,lit('#477544'));if(j%2===1)lamp(x,j*.407+.44,z,false)}
 }
 for(let j=0;j<53;j++)for(let i=0;i<8;i++){
 let x=4.714+i*.919+(j%2?.19:-.09);
 box(x,-.041,-11.6+j*.661,.909,.092,.65,pick(['#a69484','#978883','#b0a18e','#a8998d','#b1a198']))}
 for(let x of [-5.09,-12.83]){
 for(let [a,b] of [[-12,-7.69],[-3.93,18.11],[21.89,35.11],[38.89,48.2]]){
 block(x,(a+b)/2,.211,b-a);
 for(let z=a;z<b;z+=1.51){box(x,.309,z,.127,.641,.141,inkWood);rock(x,-.778,z,.437,.88,.681,lit('#747369'))}
 box(x,.572,(a+b)/2,.087,.091,b-a,inkWood)
 }}
 for(let z of kBridges){
 box(-8.96,-.245,z,8.33,.431,3.942,inkWood);
 for(let j=0;j<29;j++)box(-12.997+j*.29,-.017,z,.286,.059,3.82,j%2?'#b16a46':'#b87b4f');
 for(let k of [-1,1]){
 let h=z+1.84*k,red=z===20?'#b33517':inkWood;block(-8.961,h,8.27,.128);
 for(let y of [.24,.73,.89])box(-8.96,y,h,8.27,.093,.089,red);
 for(let j=0;j<9;j++){let x=-13.09+j*1.037;box(x,.494,h,.149,.988,.157,red);cyl(x,.996,h,.118,.033,.175,'#eca541',9)}
 }}
 for(let z of [-10,-1,11,16,24,31,42])for(let x of [-4.61,-13.44])lamp(x,0,z,false);
 for(let z of [-11.81])for(let [x,w] of [[-21.21,16.77],[9.94,30.17]]){
 let y=kHeight(x,z);box(x,y+.74,z,w,.127,.12,inkWood);
 for(let k=0;k<w;k+=1.166){let xx=x-w/2+k;box(xx,kHeight(xx,z)+.42,z,.094,.846,.092,inkWood)}
 }
 for(let j=0;j<8;j++){if([1,3,6].includes(j))continue;let z=-9+j*7.6;house(24.85,z,-1,7.49,range(4.11,6.18),'inn',kHeight(24.85,z));block(27.85,z,6.2,7.7)}
 for(let z of [-8,-2,6,14,25,33,41,49])for(let x of [-30.88,28.12])tree(x,kHeight(x,z),z,range(4,7))
}
function plum(x,y,z,h=4.6,bloom='#faabb0'){
 let wood='#553630';
 function branch(p,a,b,len,r,depth){
 let q=[p[0]+len*sin(a)*cos(b),p[1]+len*cos(a),p[2]+len*sin(a)*sin(b)];
 beam(p,q,r,wood,6);
 if(depth>0)for(let j of [-1,1])branch(q,a+range(.12,.55)*j,b+range(.41,1.79)*j,len*.709,r*.68,depth-1);
 else for(let k=0;k<5;k++)umeSpray(q[0]+range(-.28,.28),q[1]+range(-.06,.27),q[2]+range(-.31,.31),range(.366,.623),blend(bloom,'#fff3d5',rand()*.73))
 }
 let p=[x,y+h*.32,z];beam([x,y,z],p,.137,wood,8);
 for(let j=0;j<5;j++)branch(p,range(.37,1.34),j*tau/5,h*.246,.082,3);
 block(x,z,.39,.41);
 for(let j=0;j<19;j++)rock(x+range(-1.55,1.55),y+.011,z+range(-1.26,1.26),.055,.02,.032,bloom,4)
}
function parasol(x,z,y,r,c){
 cyl(x,y,z,.039,.039,2.74,inkWood,7);block(x,z,.122,.122);
 for(let j=0;j<32;j++){
 let pt=i=>[x+r*cos(i*tau/32),y+2.061,z+r*sin(i*tau/32)];
 tri(pt(j),pt(j+1),[x,y+2.644,z],j%2?c:mul(c,.88));beam(pt(j),[x,y+2.63,z],.009,'#f5b16a',4)
 }
 cyl(x,y+2.634,z,.071,.046,.137,'#302335')
}
function kStreetDetails(){
 for(let [x,z,r]of [[2.02,-7,4.95],[12.69,-4.23,5.03],[3.39,18.58,5.44],[12.51,19.48,4.78],[-2.31,11.72,5.64],[-2.37,27.2,4.6],[-1.81,41.9,5.3],[-15.67,-3.37,4],[-15.52,28.56,4.35],[-23.12,38,5.91]])plum(x,0,z,r,pick(['#c74158','#ffaeb4','#e88194']));
 for(let q of kStores){
 let {x,z,s}=q;
 for(let k of [-1,1]){
 let X=x+s*.66,Z=z+2.743*k;
 cyl(X,0,Z,.234,.243,.524,inkWood);cyl(X,.473,Z,.242,.24,.047,'#cc9042');block(X,Z,.412,.433);
 for(let i=0;i<13;i++){let u=range(-.29,.29),d=range(-.27,.27);beam([X,.51,Z],[X+u,.914,Z+d],.017,'#1f5b35',4);rock(X+u,.88,Z+d,.122,.145,.129,i%4?'#5e8036':'#ff757e',6)}
 }
 for(let j=0;j<6;j++){
 let X=x-s*6.99,Z=z-2.83+j*1.08;
 box(X,1.79,Z,.198,3.413,.107,inkWood);box(X,3.22,Z,.46,.126,1.24,ironBlue)
 }
 }
 house(4.27,6.9,1,3.39,4.66,'inn');block(1.27,6.9,6.31,3.39);
 for(let z of [-2,4.44,14.98,24.37,31.61,44.72]){
 let x=-4.27;block(x,z,.33,.39);beam([x,0,z],[x+.31,3.42,z],.139,'#53402d',7);
 for(let k=0;k<12;k++){
 let a=tau*k/12,v=[x+1.29*sin(a),3.73+sin(a*3)*.4,z+1.42*cos(a)];
 beam([x+.24,2.83,z],v,.049,'#553630',5);
 let col=pick(['#6a9946','#779e63','#547646']);
 rock(...v,.661,.416,.54,col);beam(v,[v[0]+.17,v[1]-range(1,2.87),v[2]],.034,col)
 }}
 for(let z of [-8,8.66,18.42,27.77,35.31]){parasol(-1.35,z,0,1.44,'#c63727');box(-1.27,.406,z,1.18,.137,1.44,'#993022');block(-1.27,z,1.16,1.43)}
 spot(-4.49,8.62,'写下心愿 · 放河灯',riverWish,2.69,.96);
 for(let j=0;j<3;j++){
 let z=8.64+(j-1)*.343;
 box(-4.73,.508,z,.292,.439,.269,'#ffbd69');box(-4.73,.741,z,.311,.035,.31,inkWood);glow(-4.71,.552,z,1.3,'#ff9242',.57)
 }
 box(-4.67,.723,7.253,.071,1.446,.068,inkWood);sign(-4.59,1.23,7.253,1.39,.336,'灯籠流し','#79262a','#f9daa5',PI/2,false);
 for(let x of [4.28,11.59]){
 for(let j=0;j<6;j++){
 let z=1.86+j*3.1;
 box(x+(x<8?.49:-.49),3.75,z,1.55,.071,.091,inkWood);lantern(x+(x<8?1.048:-1.048),3.352,z,'#ff5036',.88)
 }}
 for(let j=0;j<4;j++){
 let z=-2.6+j*6.3;wire([4.41,5.88,z],[4.41,5.72,z+6.3],.493)
 }
 for(let [x,z] of [[5.73,-1.63],[10.82,2.48],[4.88,10.27],[10.86,15.51],[14.01,-8.52],[4.94,22.21],[10.9,22.21]])lamp(x,0,z,false);
 for(let z of [-6.48,1.31,9.63,17.4]){
 let x=20;box(x+.68,1.54,z,1.51,3.11,5.74,'#6a4232');block(x+.31,z,2.48,5.83);
 box(x-.44,.53,z,.98,1.07,5.88,inkWood);box(x-.52,1.093,z,1.13,.142,5.91,'#c27b45');
 box(x-.38,2.89,z,3.18,.19,6.23,ironBlue);
 for(let k=-3;k<=3;k++){let d=z+.795*k;
 box(x-1.76,2.566,d,.051,.616,.743,k%2?'#704054':'#e4bc77');miniature(z<0?'tako':k%2?'tea':'berry',x-.637,1.178,d,1.35)}
 for(let k of [-1,1])lantern(x-1.7,1.892,z+k*2.41,'#ff6b26',.66);
 sign(x-1.81,2.579,z,2.493,.581,z<0?'錦　たこ焼':'錦　甘味',inkWood,'#ffeca5',-PI/2,false);
 for(let d of [0,-1.85,1.85])spot(x-.86,z+d,'锦市 · 街头小吃',()=>kyotoSnack(z<0),2.4,1.241)
 }
 box(4.51,1.73,-10.54,6.23,3.47,2.04,'#673e32');block(4.51,-10.54,6.29,2.19);
 box(4.51,1.349,-9.461,4.6,2.713,.115,'#ffb768');box(4.51,3.69,-10.52,7.12,.45,3.63,ironBlue);
 for(let j=-4;j<=4;j++)box(4.51+j*.518,1.341,-9.37,.056,2.714,.07,inkWood);
 sign(4.51,2.966,-9.32,2.47,.633,'京都駅',ironBlue,'#fff1c7',PI,false);
 spot(4.51,-9.32,'京都站 · 搭车',kyotoStation,3.04,1.58)
}

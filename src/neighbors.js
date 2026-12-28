// Each walker has a small itinerary, an independent gait and a line of sight.
const locals=[
 ['凛','邮差','#c84136','#ffcd69',[[.03,3],[-1.4,8],[-1.6,17.6],[-.39,21],[-1,32],[-.1,39.4],[-1.38,40.73],[.44,35.4],[.22,20],[.56,10]],'小心脚下，刚才有只三花在桥头滑了一跤。','我总在运河西岸送信。有人专程寄一张空白明信片，只为了听邮筒响一声。'],
 ['拓海','渔师','#215980','#ef9e45',[[.85,16.4],[.7,19.5],[16.6,19.5],[16.7,11],[16.24,4],[16.5,.6],[-.52,.6],[.89,6.8]],'刚把鱼送去汐音。老板说今天最好的那块留给第一位点赤身的客人。','从中间的红桥直走，过了桥左转，闻到饭香就到寿司店了。'],
 ['澪','在画画的学生','#efb046','#9e3743',[[16.31,8.3],[17.1,17],[17,24],[16,28],[16.4,35],[15.3,39.35],[1.8,39.35],[-.21,37.8],[.38,28],[.42,20.5],[16.44,20.5]],'我在画那几盏漂在水里的蜡烛。每次抬头，它们都换了个位置。','走到桥中央，按 P 就能把这一幕带走。按 V 还能换成油画。'],
 ['直树','修表匠','#665387','#ffc265',[[-1.8,30],[-1,19.22],[-10.95,19.22],[-15.46,18],[-16.58,7],[-14.12,.59],[-4.11,.59],[-1.62,2.8]],'星钟堂的八音盒，是我跟弟弟轮流上发条的。','店里有一辆小火车。别急着买，先把它的曲子听完。'],
 ['雪枝','花店奶奶','#8b5472','#efb9a2',[[-14,26],[-15,29.2],[-16,24],[-15.7,14.7],[-14.8,6.4],[-14,1.5],[-12,-1],[-3,-.88],[.26,-.5],[-.4,1.44],[-14,1.12]],'从这边绕到店后，能看见朱红色的鸟居。那里的雪灯，据说会记得愿望。','年轻时我和先生总在后街见面。他来得早，就在雪里画一朵花。'],
 ['遥','咖啡师','#257975','#ffe4ae',[[18.21,31.37],[18.19,27.47],[17.3,21.37],[16.3,14.2],[18.01,9],[17.19,6.27],[16.5,10.21],[17,27.6]],'我休息的时候也会回灯船，要一杯热牛奶，坐到天黑。','咖啡馆靠窗放着一张小桌，在那儿可以望见河对岸。'],
 ['大地','巡桥员','#49757d','#cb4d31',[[11.81,40.52],[17.08,40.52],[16,33],[16.3,25.8],[16.82,20.18],[1.28,20.17],[.16,34.1],[.18,40.54]],'沿水走有好几座桥。你看这座，栏杆跟我围巾一个颜色。','我们每天把第一盏雪灯留给还没回家的人。'],
 ['葵','背包客','#dd7050','#fff2bd',[[-14.41,38.6],[-16.27,40.8],[-8.42,42.7],[-4.66,42],[-5.1,40.71],[-11.42,39.27]],'刚从车站过来，还是第一次看到这样安静的雪。','从店后那条路往南走，西边就是小樽站的灯笼。']
];
function people(){
 shops.forEach((q,i)=>person(i+10,[[q.x-5.626*q.s,q.z]],i%2?'#f0c581':'#f5dcc5',q.col,q.s*PI/2));
 locals.forEach(([name,role,a,b,path],i)=>person(i,path,a,b,0));
 townCat()
}
function person(id,path,coat,scarf,angle,job=null){
 let personal=town.kyo?kyotoLocals:locals;
 let indoor=id>=10&&!job,skin=['#ffc09a','#ec996b','#f5b57e','#ffcca5'][id%4],
 hair=['#44292b','#392634','#6a3933','#3d2920','#cfc2b6','#492422'][id%6],
 root=nodeAt(scene),torso=nodeAt(root,0,.808),head=nodeAt(torso,0,.58),limbs=[],phase=id*4.7,skirt=[2,4,5,11,14,15].includes(id);
 root.userData.dynamic=true;root.scale.setScalar(indoor?1.04:[1.01,1.065,.974,1.05,.965,1.02,1.089,.96,1.097,.987][id%10]);
 softDisc(root,1.24,.88,.74).position.y=indoor?.046:.032;
 separate(()=>{
 cyl(0,skirt?-.337:-.14,0,.309,.199,skirt?.785:.59,coat,12);cyl(0,.436,0,.192,.138,.071,coat);
 if(town.kyo&&[0,2,5].includes(id)){
 cyl(0,-.622,0,.239,.291,.65,coat,14);cyl(0,-.558,0,.247,.257,.053,scarf,13);
 cyl(0,.049,0,.254,.266,.152,scarf,15);box(0,.129,-.26,.381,.169,.191,mul(scarf,.8));
 for(let k of [-1,1])beam([k*.183,.41,.102],[-k*.081,.18,.246],.026,'#ffe9cd');
 for(let k=-2;k<=2;k++)rock(k*.071,-.42+.059*cos(k*2),.205,.037,.076,.046,scarf,6);
 }else if(indoor){box(0,.074,.234,.349,.632,.082,scarf);box(0,.142,.285,.125,.077,.026,'#f6dba2');cyl(0,.076,0,.266,.269,.069,scarf,12)}
 else{
 for(let j=0;j<4;j++)box(0,.32-.109*j,.253-j*-.012,.041,.034,.036,'#fbc979');
 cyl(0,.414,0,.261,.217,.107,scarf,14);cyl(0,.48,0,.242,.251,.052,mul(scarf,1.12),13);box(-.149,.339,.202,.128,.31,.077,scarf);
 if(id%3===2&&!indoor){box(.212,.056,-.121,.427,.081,.034,inkWood);box(.279,-.168,-.131,.196,.321,.33,'#814a2b');box(.285,-.118,-.14,.219,.05,.34,'#c79c69')}
 if(id%3===0){box(0,.116,-.253,.382,.411,.21,inkWood);box(0,.178,-.32,.395,.173,.136,'#a45f31');box(0,.115,-.4,.071,.066,.037,'#efbc53')}
 }
 },torso);
 separate(()=>{
 cyl(0,-.06,.025,.146,.187,.213,skin,14);rock(0,.056,.015,.187,.204,.18,skin,14);
 rock(0,.036,-.041,.204,.234,.189,hair,12);cyl(0,.144,-.009,.203,.177,.076,hair,12);
 for(let d of [-1,1]){
 rock(d*.145,skirt?-.146:-.029,-.062,.075,skirt?.354:.208,.127,hair);
 rock(d*.068,.134,.129,.116,.092,.061,hair);rock(d*.168,.003,.052,.038,.091,.034,skin);
 box(d*.073,.045,.191,.023,.042,.022,'#362433');box(d*.099,.012,.166,.046,.019,.025,'#e97966');
 if(id===4||id===3||id===13){ring(d*.074,.054,.205,.057,.01,inkWood,13);box(0,.054,.206,.044,.01,.01,inkWood)}
 }
 box(0,-.002,.182,.046,.009,.012,'#ab5749');
 for(let k of [-1,1]){
  box(k*.074,.054,.205,.009,.012,.009,'#fff9ea');
  beam([k*.053,.097,.193],[k*.099,.093,.17],.006,hair,4)
 }
 if(town.kyo&&[0,2,5].includes(id)){
 rock(.02,.135,-.172,.154,.191,.127,hair,11);for(let i=0;i<5;i++)rock(-.177+.038*cos(i*tau/5),.13+.048*sin(i*tau/5),.061,.041,.066,.038,scarf,6)
 }else if(indoor){cyl(0,.155,0,.216,.222,.054,scarf,13);if(!(id%2))cyl(0,.209,0,.201,.169,.099,'#fff4da')}
 else if(id%3===1){cyl(0,.133,0,.293,.289,.035,scarf);cyl(0,.156,0,.206,.177,.111,scarf)}
 else{cyl(0,.148,0,.218,.219,.088,scarf,14);cyl(0,.226,0,.215,.104,.135,mul(scarf,.87),14);rock(0,.337,0,.086,.125,.084,'#fff2d0')}
 },head);
 let umbrella=null;
 if(!town.kyo&&!indoor&&(id%3===1||job?.timetable)){
 umbrella=nodeAt(root);
 separate(()=>{beam([.278,.938,.239],[.278,1.971,.239],.016,ironBlue,5);
 for(let j=0;j<18;j++){
 let f=k=>[.178+.743*sin(k*tau/18),1.843,.183+.743*cos(k*tau/18)];
 tri(f(j),f(j+1),[.251,2.145,.211],j%2?coat:mul(coat,1.25));beam(f(j),[.251,2.145,.211],.009,ironBlue,3)
 }
 },umbrella)}
 let mask=nodeAt(head);separate(()=>{for(let k of [-1,1])box(k*.073,.044,.202,.039,.052,.014,skin)},mask);
 for(let d of [-1,1]){
 let arm=nodeAt(torso,d*.239,.35),leg=nodeAt(torso,d*.113,-.025);
 separate(()=>{
 cyl(d*.036,-.436,0,.096,.106,.451,coat);cyl(d*.036,-.495,.008,.084,.102,.1,scarf);
 rock(d*.036,-.581,.017,.084,.149,.091,indoor?skin:inkWood)
 },arm);
 separate(()=>{
 cyl(0,-.664,0,.068,.101,.71,ironBlue);
 cyl(0,-.71,0,.084,.087,.217,inkWood);box(0,-.703,.035,.167,.14,.263,'#49292b')
 },leg);limbs.push({d,arm,leg})
 }
 let [x,z]=path[0],u=1,yaw=angle,wait=0,spd=0,last=0,hello=0;
 let a=job?spot(x,z,job.name,job.act,2.96,1.45):indoor?null:spot(x,z,'交谈 · '+personal[id][0],()=>chat(id),2.87,1.45);
 if(a){town.walkers.push(a);a.human=true;a.id=id}
 updates.push((t,dt)=>{
 if(job?.timetable){
 let route=job.timetable(x,z);
 if(route){path=route.pts;u=0;wait=0;if(route.warp){x=route.pts[0][0];z=route.pts[0][1]}}
 }
 let dist=hypot(player.x-x,player.z-z);
 if(umbrella)umbrella.visible=town.snowfall>1.32&&!coveredWest(x,z)&&atShop(x,z)<0;root.visible=dist<(opt.low?30:48)&&!a?.away;
 if(!root.visible&&(!job||!job.timetable)&&indoor)return;
 let pause=!!job&&id<40||!indoor&&(dist<1.42||dist<2.94&&town.target===a||wait>0);
 if(hello<=0&&dist<2.14&&last>2.14){hello=2.48;if(!indoor)filteredNoise(.42,.036,570)}
 hello-=dt;last=dist;
 let target=angle;
 if(!indoor){
 let [tx,tz]=path[u],d=hypot(tx-x,tz-z);target=atan2(tx-x,tz-z);wait-=dt;
 let step=min(d,dt*(job?.timetable?1.62:.73+(id%4)*.101));
 if(d<.1){if(job?.timetable){if(u<path.length-1)u++;else{pause=true;target=dist<3?atan2(player.x-x,player.z-z):angle;}}else{u=(u+1)%path.length;if((u+id)%3===1)wait=1.1+(id%10)*.17}}
 else if(!pause){
 let nx=x+sin(target)*step,nz=z+cos(target)*step;
 if(job?.timetable||!town.walkers.some(b=>b.id<id&&hypot(nx-b.x,nz-b.z)<.61)){x=nx;z=nz;phase+=step*5.58}
 }
 if(pause&&dist<3)target=atan2(player.x-x,player.z-z);
 a.x=x;a.z=z;a.walking=!pause
 }
 spd=lerp(spd,(!pause&&!indoor)?1:0,expEase(10,dt));
 yaw+=wrap(target-yaw)*expEase(7,dt);root.rotation.y=-yaw;root.position.copy(v(x,(indoor?.035:.014)+(town.kyo?kHeight(x,z):westY(x)),z));torso.position.y=.808+.032*abs(sin(phase))*spd+.006*sin(t*2+id);
 head.rotation.y=lerp(head.rotation.y,dist<3.5?-clamp(wrap(atan2(player.x-x,player.z-z)-yaw),-.74,.74):.051*sin(t),expEase(7,dt));
 mask.visible=(t+id*.73)%3.61<.119;head.rotation.x=sin(t*2.4+id)*.062+(hello>1.49?.24*sin(PI*(hello-1.49)):0);
 for(let {arm,leg,d} of limbs){
 leg.rotation.x=d*.373*spd*cos(phase);arm.rotation.x=indoor?.62+.23*sin(t*1.84+d):-.34*d*spd*cos(phase);
 arm.rotation.z=d*.106+(d>0&&hello>0&&!indoor?sm(hello*3)*sm((2.48-hello)*3)*(2+.27*sin(t*9)):0)
 }
 })
}
function townCat(){
 let root=nodeAt(scene),tail=nodeAt(root,0,.24,-.23),head=nodeAt(root,0,.29,.24),fur='#ffebcd',rust='#d46a29';
 root.userData.dynamic=true;softDisc(root,.9,1.16,.69).position.y=.019;
 separate(()=>{
 rock(0,.124,0,.162,.326,.308,fur,10);rock(-.014,.198,-.087,.161,.234,.182,rust);
 for(let x of [-.091,.091])for(let z of [-.155,.155])cyl(x,0,z,.045,.055,.22,fur)
 },root);
 separate(()=>{
 cyl(0,0,0,.167,.143,.197,fur,10);
 for(let k of [-1,1]){cyl(k*.109,.168,0,.083,.004,.156,k<0?rust:ironBlue,5);box(k*.062,.097,.142,.023,.034,.021,ironBlue)}
 box(0,.059,.154,.023,.016,.016,'#da6b61')
 },head);
 separate(()=>{beam([0,0,0],[0,.24,-.186],.034,rust);beam([0,.24,-.186],[0,.42,-.114],.034,ironBlue)},tail);
 let a=spot(-1.56,1.68,'摸摸三花猫',petCat,2.42,.49),rot=PI,tick=0;
 a.cat=true;town.cat=a;
 updates.push((t,dt)=>{
 let d=hypot(player.x-a.x,player.z-a.z),yaw=atan2(player.x-a.x,player.z-a.z),move=false;
 if(d<4.8||town.follow)rot+=wrap(yaw-rot)*expEase(7.9,dt);
 if(town.follow&&d>1.21){
 let pt=town.trail[0]||[player.x,player.z],dist=hypot(pt[0]-a.x,pt[1]-a.z);
 if(dist<.28&&town.trail.length)town.trail.shift();
 let angle=atan2(pt[0]-a.x,pt[1]-a.z),ds=min(dist,dt*4.7);
 a.x+=ds*sin(angle);a.z+=ds*cos(angle);rot=angle;move=true;tick+=dt*14
 }
 root.position.copy(v(a.x,westY(a.x)+(atShop(a.x,a.z)>=0?.04:.014)+(move?.06*abs(sin(tick)):0),a.z));root.rotation.y=-rot;
 tail.rotation.z=sin(t*3.1)*.56;head.rotation.z=.144*sin(t*2);head.rotation.x=d<2?-.37:0;
 })
}



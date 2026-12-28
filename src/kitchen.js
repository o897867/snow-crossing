// Miniatures share the same geometry in the window, on the counter and in hand.
function miniature(id,x,y,z,k=1){
 if(id.startsWith('print')||id.startsWith('chime'))return kSouvenir(id,x,y,z,k)
 if(['tako','tai','grill'].includes(id))return streetFood(id,x,y,z,k)
 const c=(h,w,r,a,t,n=16)=>cyl(x,y+h*k,z,w*k,r*k,a*k,t,n),
 b=(u,h,w,l,a,d,t)=>box(x+u*k,y+h*k,z+w*k,l*k,a*k,d*k,t),
 r=(u,h,w,l,a,d,t)=>rock(x+u*k,y+h*k,z+w*k,l*k,a*k,d*k,t,10),
 stick=(u,h,w,v,g,f,l,t)=>beam([x+u*k,y+h*k,z+w*k],[x+v*k,y+g*k,z+f*k],l*k,t);
 let white='#fff4d7',gold='#ffc157',red='#df3223';
 if(id==='ramen'||id==='shoyu'){
 c(0,.092,.09,.03,inkWood);c(.03,.089,.187,.12,id==='ramen'?'#ce4334':'#465a7a',26);c(.145,.191,.191,.022,white,26);c(.166,.173,.173,.002,id==='ramen'?'#dc7823':'#884124',26);
 for(let j=0;j<9;j++){
 let v=-.11+j*.024;for(let t=0;t<5;t++)stick(v+.009*sin(t*3+j),.175,-.1+t*.04,v+.009*sin((t+1)*3+j),.175,-.06+t*.04,.006,'#f7c863')
 }
 for(let i of [-1,1]){r(.076,.18,i*.052,.047,.023,.043,white);r(.078,.2,i*.052,.028,.012,.023,'#ffaa19')}
 for(let j=0;j<3;j++){b(j*.041-.05,.22,.13,.055,.12,.005,'#243e33');r(-.119+j*.024,.18,-.051+j*.068,.044,.017,.043,'#e9986b')}
 for(let i=0;i<14;i++)b(sin(i)*.047-.052,.198,cos(i*3)*.075,.013,.012,.014,i%2&&id==='ramen'?gold:'#70a349');
 if(id==='ramen')b(0,.213,-.025,.052,.019,.047,'#ffe792')
 }else if(['sushi','tuna'].includes(id)){
 b(0,.017,0,.418,.035,.206,inkWood);
 for(let j=-1;j<=1;j++){b(j*.12,.061,0,.087,.057,.13,white);
 r(j*.12,.075,0,.053,.033,.087,id==='sushi'?'#fb733a':'#c3323c');
 for(let i=-1;i<=1;i++)stick(j*.12-.043,.099,i*.037-.012,j*.12+.043,.099,i*.037+.012,.0048,'#ffb392')}
 r(.18,.03,.055,.024,.038,.027,'#8caf4a')
 }else if(['tea','coffee','matcha','milk'].includes(id)){
 c(0,.103,.128,.018,'#ffecd1');c(.018,.043,.083,.12,id==='tea'?'#4a8d97':id==='matcha'?'#3b4e49':'#fff2d3');
 c(.138,.075,.075,.002,id==='tea'?'#bf964f':id==='milk'?'#ffeec9':id==='matcha'?'#91ba48':'#46211c');
 if(id==='coffee'||id==='milk'){b(.099,.087,0,.023,.065,.027,white);for(let i of [.054,.117])b(.086,i,0,.057,.017,.03,white)}
 }else if(['cake','berry','dango'].includes(id)){
 c(0,.148,.168,.017,white);c(.018,.15,.147,.005,'#ffe1ae');
 if(id==='cake'){b(0,.068,0,.15,.092,.13,'#ffd46c');b(0,.11,0,.16,.03,.14,white);r(.028,.125,0,.037,.066,.039,red);r(0,.126,0,.043,.049,.035,white)}
 if(id==='berry'){for(let j of [-1,1]){r(.062*j,.024,0,.072,.1,.075,'#ffe3e0');r(.062*j,.104,0,.033,.061,.029,red)}}
 if(id==='dango'){stick(-.163,.049,0,.186,.049,0,.006,inkWood);for(let i=-1;i<=1;i++){cyl(x+i*.087*k,y+.029*k,z,.038*k,.042*k,.036*k,['#8db456',white,'#ff99ad'][1+i]);r(i*.087,.065,0,.042,.032,.041,['#8db456',white,'#ff99ad'][1+i])}}
 }else if(['vase','glass','lamp'].includes(id)){
 let cl=id==='glass'?'#65fadd':id==='vase'?'#1687e0':gold;
 c(0,.067,.087,.034,cl);c(.034,.087,.111,.118,cl,9);c(.152,.111,.061,.062,cl,9);c(.214,.061,.088,.038,cl,9);c(.252,.088,.088,.012,'#fff2bc');
 if(id==='vase'){c(.23,.061,.036,.129,cl);c(.36,.036,.05,.023,'#4fcef6')}
 if(id==='lamp'){c(.252,.12,.016,.076,inkWood);c(0,.127,.08,.061,inkWood)}
 for(let j=0;j<9;j++)stick(.084*cos(j*tau/9),.039,.084*sin(j*tau/9),.111*cos(j*tau/9),.153,.111*sin(j*tau/9),.004,'#fffbdc')
 }else{
 c(0,.159,.154,.071,inkWood);c(.066,.161,.162,.012,gold);c(.079,.154,.148,.021,'#a84b39');
 if(id==='music'){for(let j=0;j<3;j++){c(.105+.063*j,.118-.022*j,.006,.143,'#238277');c(.141+.063*j,.094-.022*j,.005,.117,white)}}
 if(id==='train'){b(0,.154,0,.223,.085,.092,'#cb4530');b(.043,.23,0,.121,.081,.089,'#b63628');b(.043,.284,0,.142,.034,.115,inkWood);b(-.05,.224,0,.054,.081,.048,ironBlue);for(let u of [-1,0,1])for(let w of [-1,1])r(u*.07,.102,w*.05,.028,.041,.017,ironBlue)}
 if(id==='moon'){for(let j=0;j<11;j++){let a=1.02+j*.414;r(.092*cos(a),.208+.106*sin(a),0,.034,.046,.024,gold)}}
 }
}
function steamAt(x,y,z,scale=1){
 let plumes=Array.from({length:4},()=>glow(x,y,z,.13*scale,'#ffefdb',.13)),seed=rand();
 updates.push(t=>{plumes.forEach((p,j)=>{
 let a=(t*.63+j*.251+seed)%1;
 p.position.copy(v(x+scale*.058*sin(a*6+j),y+a*.38*scale,z+.025*cos(a*5+j)));
 p.scale.setScalar(scale*(.089+.31*a));p.material.opacity=.154*(1-a)
 })})
}
function shopHouse(q,i){
 const {x,z,s,col,jp,kind,menu}=q,X=u=>x-s*u,
 b=(u,y,d,w,h,l,c)=>box(X(u),y,z+d,w,h,l,c),
 wall=(u,y,d,w,h,l,c)=>{b(u,y,d,w,h,l,c);block(X(u),z+d,w,l)},
 signHere=(u,y,d,w,h,t,bg,fg)=>sign(X(u),y,z+d,w,h,t,bg,fg,s*PI/2,false),
 trim='#6a3926',paper='#ebaa66',gold='#ffcc7a',slate='#22354c',W=4,store=i===1||i===3;
 // Front and rear elevations, framed open windows and two sliding doors.
 b(3.5,.005,0,7,.034,8,inkWood);
 for(let j=0;j<23;j++)b(.159+j*.303,.022,0,.297,.016,7.93,pick(['#ae6841','#c57d49','#b17447','#aa5e39']));
 wall(6.91,1.6,0,.18,3.2,8,paper);
 b(3.51,3.13,0,7.15,.27,8.08,'#d08d57');
 for(let j=-4;j<=4;j++)b(3.48,2.95,j*.966,6.98,.176,.118,inkWood);
 for(let j of [-1,1]){
 wall(3.5,1.53,j*3.92,7,3.06,.163,paper);
 for(let g=.2;g<7;g+=1.47){b(g,1.46,j*3.82,.152,2.97,.162,trim);b(g,1.57,j*4.009,.15,3.16,.05,inkWood)}
 for(let a of [.27,.94,2.74])b(3.5,a,j*3.817,7,.14,.13,trim);
 for(let g of [2.24,4.58]){b(g,1.81,j*4.025,1.78,1.44,.076,'#ffac58');for(let m=-3;m<=3;m++)b(g+m*.283,1.81,j*4.076,.056,1.54,.07,trim);for(let h of [1.12,1.89,2.52])b(g,h,j*4.079,1.87,.067,.063,inkWood)}
 wall(0,.345,j*2.47,.26,.69,3.06,trim);
 b(0,2.666,j*2.47,.27,.64,3.06,inkWood);
 streetWindow(q,i,j);
 b(0,1.51,j*3.911,.33,3.03,.21,inkWood);
 for(let d of [1.14,3.56])b(-.147,1.51,j*d,.094,2.94,.16,trim);
 b(-.12,.718,j*2.45,.46,.087,2.92,paper);
 let door=separate(()=>{
 b(.055,1.29,j*.456,.081,2.5,.899,'#9f6b47');
 b(.006,1.6,j*.456,.054,1.28,.88,'#ffcd84');
 for(let k=0;k<=4;k++)b(-.025,1.42,j*(.043+k*.21),.076,1.91,.043,inkWood);
 for(let h of [.33,.935,1.84,2.26])b(-.008,h,j*.456,.12,.072,.904,inkWood);
 b(-.066,1.27,j*.158,.073,.39,.044,gold)
 });door.userData.dynamic=true;
 let open=0,latch=0;updates.push((t,dt)=>{
 let delta=(player.x-x)*s;
 let near=abs(delta)<(open>.04?1.44:town.self?.speed>2.82?1.42:.983)&&abs(player.z-z)<1.15;
 if(near&&!open&&dt){
  if(j>0)reachDoor(q,delta>0?1:-1);
  if(!latch&&town.self?.speed<2.7)latch=.145
 }
 if(latch>0){latch-=dt;if(latch>0)return;latch=-1}
 if(!near)latch=0;
 
 if(near&&open===0&&j>0&&dt){filteredNoise(.41,.065,830);note(87,0,.037,.92)}
 open=clamp(open+(near?1:-1)*dt*(near?(town.self?.speed>2.82?5.39:2.594):1.54));q._slide=sm(open);door.position.z=-j*.94*q._slide
 });
 // Posts, glowing rear windows and cast iron pendant lights
 b(6.78,1.74,2.8*j,.12,1.864,1.57,trim);b(6.69,1.74,2.8*j,.06,1.75,1.41,'#ffba67');
 for(let h of [.98,1.57,2.14,2.58])b(6.65,h,2.8*j,.062,.04,1.43,trim);
 for(let l=-2;l<=2;l++)b(6.61,1.74,2.8*j+l*.28,.064,1.74,.047,trim);
 for(let u of [1.31,4.24]){
 let d=(u>4?1.39:2.46)*j;
 cyl(X(u),2.535,z+d,.019,.019,.47,ironBlue);cyl(X(u),2.426,z+d,.297,.09,.171,trim,13);
 cyl(X(u),2.31,z+d,.116,.18,.117,'#fff6ac');glow(X(u),2.36,z+d,1.9,'#ff9b34',.61);glow(X(u),.053,z+d,4.18,'#ff963c',.32,true)}
 lantern(X(-.43),1.81,z+1.38*j,q.lantern,.86);
 b(-.73,2.23,j*1.38,.059,.89,.28,inkWood);b(-.556,2.702,j*1.38,.413,.045,.084,inkWood);
 sign(X(-.764),2.22,z+j*1.38,.25,.76,kind+'処',inkWood,gold,s*PI/2,true);
 }
 b(0,2.761,0,.37,.5,8.24,trim);b(-.411,2.971,0,1.25,.155,8.25,inkWood);
 b(-.415,3.094,0,1.28,.12,8.32,P[4]);b(-.46,2.525,0,.046,.072,2.18,inkWood);
 for(let j=-2;j<=2;j++){
 let cloth=separate(()=>{b(-.451,2.306,j*.399,.028,.45,.386,col);b(-.472,2.139,j*.399,.012,.024,.381,gold)});
 updates.push(t=>cloth.position.x=sin(t*2.9+j*.69)*.037)
 }
 signHere(-.52,2.336,0,1.78,.39,jp,col,'#fff1c6');
 b(-.472,2.38,-3.29,1.261,.092,.109,inkWood);b(-.946,1.541,-3.275,.483,1.559,.023,inkWood);
 sign(X(-.946),1.541,z-3.29,.483,1.559,jp,'#fdd18d','#502427');
 sign(X(-.946),1.541,z-3.26,.483,1.559,jp,'#fdd18d','#502427',PI);
 glow(X(-.52),.045,z,4.35,'#ff9035',.46,true);
 b(-.331,.028,0,.71,.024,1.81,col);
 // Upper storey and gabled roof.
 let H=[5.3,6.1,5.77,6.8,5.8,5.4][i],facade=store?'#8d5942':i===4?'#9e674b':'#784735';
 if(town.kyo)machiyaTop(q,i,H);else{
 b(3.5,(3.163+H)*.5,0,7,H-3.15,7.97,facade);
 for(let j=-4;j<=4;j++){b(-.032,(3.13+H)/2,j*.98,.12,H-3.13,.11,inkWood);b(7.01,2.44,j*.98,.16,4.87,.11,inkWood)}
 for(let j of [-1,1]){
 for(let u of [-.137,7.056]){
 b(u,(H+3.14)/2,j*1.91,.12,1.417,2.39,inkWood);
 let ww=u<0?u-.072:u+.072;b(ww,(H+3.14)/2,j*1.91,.036,1.29,2.29,'#ffb657');
 for(let k=-3;k<=3;k++)b(ww+(u<0?-.046:.046),(H+3.14)/2,j*1.91+k*.327,.05,1.39,.046,trim);
 b(ww+(u<0?-.047:.047),(H+3.33)/2,j*1.91,.06,.05,2.39,trim);
 b(ww,(H+1.64)/2,j*1.91,.39,.088,2.51,P[4])}
 b(7.02,1.531,j*2.06,.096,1.58,1.77,trim);b(7.1,1.531,j*2.06,.04,1.27,1.44,'#f2a352');
 for(let a=-2;a<=2;a++)b(7.13,1.531,j*2.06+a*.294,.065,1.35,.046,inkWood);
 }
 for(let u of [-.04,7.05])tri([X(u),H,z-4],[X(u),H,z+4],[X(u),H+1.41,z],facade);
 for(let j of [-1,1]){
 face([X(-.65),H-.132,z+j*4.11],[X(7.53),H-.132,z+j*4.11],[X(7.53),H+1.5,z],[X(-.65),H+1.5,z],P[4]);
 beam([X(-.65),H-.152,z+j*4.11],[X(-.65),H+1.5,z],.134,inkWood);beam([X(-.65),H-.046,z+j*4.11],[X(-.65),H+1.61,z],.118,P[4])
 }
 b(2,H+.76,2.68,.68,2.36,.66,inkWood);b(2,H+1.97,2.68,.79,.15,.77,P[4]);steamAt(X(2),H+2.08,z+2.68,5.6);
 signHere(-.24,H+.06,0,1.91,.521,jp,col,'#ffe1ae');}
 // Service bar and featured objects
 wall(4.73,.507,0,.9,1,5.81,trim);block(X(5.83),z,2,7.71);
 for(let k=-14;k<=14;k++)b(4.273,.504,k*.199,.056,.96,.154,inkWood);
 b(4.72,1.017,0,1.11,.11,5.94,'#cf8846');b(4.221,.92,0,.087,.027,5.87,gold);
 signHere(6.633,2.328,0,3.1,.713,jp,col,'#ffe8a8');
 for(let j=0;j<3;j++){
 let d=(j-1)*1.91;
 b(6.34,1.02,d,.61,.11,1.91,trim);b(6.51,.52,d,.42,1.01,1.87,inkWood);
 if(store){
 for(let k=-1;k<=1;k++){miniature(menu[(j+k+3)%3][2],X(6.37),1.084,z+d+k*.47,1.18)}
 }else for(let k=-2;k<3;k++){let t=d+k*.27;cyl(X(6.37),1.08,z+t,.084,.093,.26,pick([col,slate,trim,'#789595']));cyl(X(6.37),1.34,z+t,.093,.046,.064,gold)}
 let t=[-1.73,1.21,2.18][j];
 miniature(menu[j][2],X(4.55),1.077,z+t,1.47);
 if(!store&&j===0)steamAt(X(4.55),1.3,z+t,1.2);
 signHere(4.135,.828,t,.854,.23,menu[j][0],'#ffe2ae','#59281c')
 }
 for(let j=0;j<3;j++){
 let u=1.32+j*1.024;
 wall(u,.476,-3.4,.98,.93,.785,inkWood);b(u,.96,-3.4,1,.061,.86,'#de9a5e');
 miniature(menu[j][2],X(u),1,z-3.33,1.72);
 if(store){b(u,1.723,-3.536,1,.077,.51,trim);miniature(menu[(j+1)%3][2],X(u),1.77,z-3.53,1.41)}
 sign(X(u),.823,z-2.968,.94,.259,menu[j][0],'#ffe0a7',inkWood,PI,false);
 spot(X(u),z-3.24,'细看 · '+menu[j][0],()=>itemPage(i,j),2.04,1.17,i)
 }
 if(store){
 for(let j=0;j<3;j++){
 let u=1.32+j*1.05;wall(u,.474,3.15,.9,.928,.91,trim);b(u,.954,3.15,.957,.067,.966,paper);
 miniature(menu[2-j][2],X(u),1.001,z+3.13,1.91);
 spot(X(u),z+3.13,'欣赏 · '+menu[2-j][0],()=>itemPage(i,2-j),2.14,1.21,i)
 }
 }else{
 wall(1.33,.43,2.58,.16,.816,.17,inkWood);b(1.33,.873,2.58,1.39,.088,1.31,'#ac5e37');block(X(1.33),z+2.58,1.4,1.31);
 for(let u of [.5,2.39]){cyl(X(u),.02,z+2.58,.193,.121,.441,trim);cyl(X(u),.45,z+2.58,.327,.322,.097,col);block(X(u),z+2.58,.557,.56)}
 // The same glazed cup transfers between the saucer and the walking rig.
 let cupX=X(1.646),cupZ=z+2.471,cupY=1.024;
 cyl(cupX,.944,cupZ,.114,.121,.014,'#dfcaa2',20);
 cyl(cupX,.958,cupZ,.089,.103,.003,'#6b5041',22);
 let groundCup=separate(()=>{cyl(0,0,0,.035,.059,.102,blueCup(),20);cyl(0,.1,0,.061,.064,.009,'#dfcda4',20);cyl(0,.105,0,.057,.057,.004,town.kyo?'#566035':'#503026',19)});
 function blueCup(){return town.kyo?'#417a72':'#325984'}
 groundCup.position.copy(v(cupX,.961,cupZ));
 let loc={x:cupX,z:cupZ,y:cupY,mesh:groundCup,id:i};(town.tableware??=[]).push(loc);
 updates.push(()=>{groundCup.visible=!(town.room===i&&town.seat&&town.sit>.12&&!town.food)&&hypot(player.x-cupX,player.z-cupZ)<24});
 rand();
 spot(X(1.39),z+2.59,'靠窗坐一会儿',()=>sitHere(X(2.39),z+2.58,s),2.33,.96,i).stool=true
 }
 roomCraft(q,i,store);
 spot(X(4.61),z,store?'和'+q.host+'聊聊 · 挑选':'找'+q.host+'点餐',()=>shopPage(i),3.24,1.48,i);
 for(let d of [-1.96,1.96])spot(X(4.53),z+d,store?'看看店里的珍藏':'看看菜单',()=>shopPage(i),2.21,1.17,i);
}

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
 let indoor=id>=10&&!job,
 root=nodeAt(scene),torso=nodeAt(root,0,.808),head=nodeAt(torso,0,.58),limbs=[],phase=id*4.7,skirt=[2,4,5,11,14,15].includes(id);
 root.userData.dynamic=true;root.scale.setScalar(indoor?1.04:[1.01,1.065,.974,1.05,.965,1.02,1.089,.96,1.097,.987][id%10]);
 const contact=softDisc(root,1.24,.88,.74);contact.position.y=indoor?.046:.032;
 const rig=dressWalker(id,root,torso,head,coat,scarf,indoor,limbs);
 if(!indoor){
  const m=rig.shade=contact.clone();m.material=contact.material.clone();
  m.userData.keep=true;m.visible=false;scene.add(m)
 }
 let umbrella=null;
 if(!indoor&&(town.kyo?id%3!==2&&id<10||[75,77,79].includes(id):id%3===1||job?.timetable)){
 umbrella=nodeAt(root);
 tailoring(umbrella,({patch,cord,egg})=>{
  let X=.244,Z=.32,N=24;
  let at=(u,t)=>[X+sin(tau*u)*t*.748,2.091-.245*t**1.63-.017*t*(1.-cos(tau*u*N)),Z+cos(tau*u)*t*.748];
  let fabric=blend(coat,ironBlue,.26);
  patch(N*2,5,(u,t,j,i)=>[...at(u,t),mul(fabric,1.11-.07*(floor(i/2)%2))],fabric,0,true);
  for(let j=0;j<N;j++){
   let u=j/N;
   cord([at(u,0),at(u,.33),at(u,.67),at(u,1)],.006,inkWood,0,4);
   cord([at(u,1),at(u+.5/N,1),at(u+1/N,1)],.004,'#d09b64',0,4)
  }
  cord([[X,1.017,Z],[X,2.159,Z]],.012,ironBlue,3,8);
  egg(X,1.069,Z,.02,.126,.02,inkWood);egg(X,2.119,Z,.027,.043,.027,inkWood)
 })}
 (town.actors??=[]).push({id,root,head,torso,rig,indoor});
 let [x,z]=path[0],u=1,yaw=angle,wait=0,spd=0,last=0,hello=0;
 let a=job?spot(x,z,job.name,job.act,2.96,1.45):indoor?null:spot(x,z,'交谈 · '+personal[id][0],()=>chat(id),2.87,1.45);
 if(a){town.walkers.push(a);a.human=true;a.id=id}
 updates.push((t,dt)=>{
 if(job?.timetable){
 let route=job.timetable(x,z);
 if(route){path=route.pts;u=0;wait=0;if(route.warp){x=route.pts[0][0];z=route.pts[0][1]}}
 }
 let dist=hypot(player.x-x,player.z-z);
 if(umbrella)umbrella.visible=town.kyo?!!town.f.rain&&kInside(x,z)<0:town.snowfall>1.32&&!coveredWest(x,z)&&atShop(x,z)<0;root.visible=dist<(opt.low?30:48)&&!a?.away;
 if(!root.visible&&(!job||!job.timetable)&&indoor)return;
 let startX=x,startZ=z;let pause=!!job&&id<40||!indoor&&(dist<1.42||dist<2.94&&town.target===a||wait>0);
 if(hello<=0&&dist<2.14&&last>2.14){hello=2.48;if(!indoor)filteredNoise(.42,.036,570)}
 hello-=dt;last=dist;
 let target=angle;
 if(!indoor&&!job?.posed){
 let [tx,tz]=path[u],d=hypot(tx-x,tz-z);target=atan2(tx-x,tz-z);wait-=dt;
 let step=min(d,dt*(job?.timetable?1.62:.73+(id%4)*.101));
 if(d<.1){if(job?.timetable){if(u<path.length-1)u++;else{pause=true;target=dist<3?atan2(player.x-x,player.z-z):angle;}}else{u=(u+1)%path.length;if((u+id)%3===1)wait=1.1+(id%10)*.17}}
 else if(!pause){
 let nx=x+sin(target)*step,nz=z+cos(target)*step;
 if(job?.timetable||!town.walkers.some(b=>b.id<id&&hypot(nx-b.x,nz-b.z)<.61)){x=nx;z=nz;phase+=step*(rig.robe?7.81:5.61)}
 }
 // Moving passersby yield to a walking player. Preserve their route and avoid walls and oncoming people.
  let stepAside=false;
  if((!job||job.guest)&&!modal&&dist<1.97&&!town.mount){
   let sp=hypot(town.vx,town.vz),fx=town.vx/max(sp,.01),fz=town.vz/max(sp,.01);
   let dx=x-player.x,dz=z-player.z,along=fx*dx+fz*dz,side=dx*fz-dz*fx;
   if(sp>.22&&along>-.05&&along<1.83&&abs(side)<.841){
    let sign=abs(side)>.036?Math.sign(side):id%2?-1:1;
    function can(X,Z){
     return inStreet(X,Z)&&!town.blocks.some(([l,r,f,b])=>X>=l-.244&&X<=r+.244&&Z>=f-.244&&Z<=b+.244)
       &&!town.walkers.some(b=>b!==a&&!b.away&&hypot(b.x-X,b.z-Z)<.565)
    }
    for(let dir of [sign,-sign]){
     let space=.885-dir*side;
     if(!can(x+fz*space*dir,z-fx*space*dir))continue;
     let d=min(dt*1.549,space),X=x+d*fz*dir,Z=z-d*fx*dir;
     if(!can(X,Z))continue;
     x=X;z=Z;stepAside=true;pause=true;phase+=d*6.2;break
    }
   }
  }

if(stepAside)spd=lerp(spd,1,expEase(19,dt));
 if(pause&&dist<3&&town.target===a)target=atan2(player.x-x,player.z-z);
 a.x=x;a.z=z;a.walking=!pause
 }
 spd=lerp(spd,hypot(x-startX,z-startZ)>.0001?1:0,expEase(12,dt));
 // Shift the gaze towards the next street while the shoulders follow.
 let turning=wrap(target-yaw);
 yaw+=clamp(turning*expEase(7,dt),-dt*4.16,dt*4.16);root.rotation.y=-yaw;root.position.copy(v(x,(indoor?.035:.014)+(town.kyo?kHeight(x,z):westY(x)),z));torso.position.y=.808+.032*abs(sin(phase))*spd+.006*sin(t*2+id);
 // A glance passes after a moment. Bystanders have their own focus.
 let engagement=town.target===a&&!!a||modal==='townPage'&&dist<2.82;

 let away=.086*sin(t*1.73+id)+(.384-.225*spd)*sin(.624*t+id*8.17)*sm(sin(.515*t+id*3.1)*1.7);
 away-=clamp(turning,-.51,.51)*spd;
 away-=.241*(rig.attention?.side||0);
 let toGuest=wrap(atan2(player.x-x,player.z-z)-yaw);
 let glance=root.visible?glanceAt(rig,head,root,t,dt,dist,toGuest,engagement,hello,indoor):0;
 if(glance>.001)away=lerp(away,-clamp(toGuest*.78,-.593,.593),glance);
 head.rotation.y=lerp(head.rotation.y,away,expEase(6.7,dt));
 if(root.visible)performWalker(t,dt,id,rig,torso,head,limbs,phase,spd,hello,dist,indoor,umbrella)
 })
}
function townCat(){
 let root=nodeAt(scene),tail=nodeAt(root,0,.24,-.23),head=nodeAt(root,0,.29,.24),fur='#ffebcd',rust='#d46a29';
 root.userData.dynamic=true;softDisc(root,.9,1.16,.69).position.y=.019;
 let paws=[];
 tailoring(root,({egg,lathe})=>{
  egg(0,.256,0,.133,.14,.274,fur,0,18);
  egg(.044,.31,-.103,.101,.107,.151,rust,0,16);
  egg(-.066,.278,-.062,.08,.126,.112,ironBlue,0,14);
  egg(0,.295,.182,.119,.147,.109,fur,0,15)
 });
 for(let s of [-1,1])for(let j of [-1,1]){
  let leg=nodeAt(root,s*.072,.247,j*.172);paws.push([leg,s*j]);
  tailoring(leg,({lathe,egg})=>{
   lathe([[-.228,.027,.031,.018],[-.156,.032,.038,-.011],[-.072,.052,.06],[.041,.043,.046]],fur);
   egg(0,-.217,.035,.037,.029,.054,fur)
  })
 }
 tailoring(head,({egg,lathe,cord})=>{
  egg(0,.102,0,.134,.112,.128,fur,0,24);
  for(let k of [-1,1]){
   lathe([[.153,.055,.052,-.011,k*.082],[.201,.036,.037,-.023,k*.095],[.25,.003,.004,-.029,k*.119]],k<0?rust:ironBlue);
   egg(k*.063,.183,-.002,.064,.048,.091,k<0?rust:ironBlue);
   egg(k*.058,.114,.112,.022,.023,.012,'#8a7925',3,11);
   egg(k*.056,.114,.121,.012,.021,.007,ironBlue,3);
   egg(k*.056+.004,.122,.128,.004,.004,.002,'#fffcdd',6);
   egg(k*.029,.073,.114,.042,.029,.032,'#fff6dd');
   for(let l=-1;l<=1;l++)cord([[k*.037,.068,.139],[k*.142,.07+l*.019,.173],[k*.181,.063+l*.026,.182,.1]],.00095,fur)
  }
  egg(0,.087,.144,.012,.009,.007,'#b96f62')
 });
 tailoring(tail,({cord})=>{
  cord([[0,.015,0],[.011,.112,-.11],[.021,.199,-.135],[.036,.271,-.164]],.032,rust,0,11);
  cord([[.036,.27,-.164],[.06,.332,-.147],[.073,.361,-.104],[.071,.364,-.08,.5]],.031,ironBlue,0,11)
 });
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
 for(let [p,j] of paws)p.rotation.x=move?j*.491*cos(tick):0;tail.rotation.z=sin(t*2.16)*.51;head.rotation.z=.144*sin(t*2);head.rotation.x=d<2?-.37:0;
 })
}



function rollingStock(type,c){
 let bus=type===1,rail=type===2,w=rail?2.95:bus?2.5:1.64,L=rail?13.36:bus?9.61:4.07,r=w*.5,l=L*.5,metal='#303847';
 let m=separate(()=>{
  let base=rail?.29:.33,h=rail?3.55:bus?3.16:1.63;
  box(0,base+.429,0,w,.866,L,c);box(0,h-.096,0,w,.217,L*(bus||rail?1:.68),c);
  // Continuous metal under the cab windows, with a skirt and a raised roof.
  if(rail||bus){
   box(0,1.486,0,w-.034,.805,L-.024,c);
   box(0,.298,0,w-.429,.33,L-.463,metal)
  }
  if(rail){
   box(0,3.586,0,w-.54,.149,L-.12,'#a8b1b2');
   for(let i of [-1,1]){
    box(0,3.71,i*2.75,1.93,.241,2.76,'#969e9f');
    for(let n=-6;n<=6;n++)box(0,3.844,i*2.75+n*.178,1.759,.036,.061,'#444d54')
   }
  }
  box(0,base+.679,0,w+.035,.22,L+.029,bus?'#a62925':rail?'#209a84':c);
  box(0,h-.891,(rail||bus)?0:-.08,w-.083,rail?1.61:bus?1.56:.67,L*(bus||rail?1:.68),'#263845');
  for(let s of [-1,1]){
   let z=s*l;
   box(0,.427,z,w+.067,.139,.164,metal);
   if(rail){
    box(0,2.175,z+s*.053,w-.102,2.317,.086,'#283039');
    box(0,1.198,z+s*.122,w-.078,.337,.074,'#197d6f');
    box(0,1.407,z+s*.138,w-.061,.038,.074,'#b8d762');
    box(0,.42,z+s*.094,1.76,.635,.241,'#5c6773');
    box(0,.39,z+s*.264,.43,.238,.286,'#252734');
    for(let j of [-1,1]){
     box(j*.836,2.313,z+s*.128,1.041,1.512,.028,'#405464');
     beam([j*1.235,1.6,z+s*.166],[j*.791,2.616,z+s*.166],.016,metal);
     beam([j*.68,2.381,z+s*.165],[j*.899,2.892,z+s*.165],.022,metal);
     box(j*.927,1.762,z+s*.163,.57,.219,.073,'#1f2d33');
     for(let d of [-1,1])oval(j*.929+d*.131,1.76,z+s*.215,.099,.089,.036,s>0?'#fff6bf':'#b53b34');
     box(j*.287,1.946,z+s*.157,.062,2.76,.142,c);
     for(let k=0;k<6;k++)box(j*(r+.012),1.303+.062*k,0,.022,.025,L,'#9da8ae')
    }
    box(0,2.347,z+s*.124,.466,1.648,.037,'#43545e');
    box(0,1.541,z+s*.162,.577,.041,.056,c)
   }
   for(let j of [-1,1]){
    box(j*r*.7,.739,z+s*.032,.36,.193,.09,s>0?'#ffeeb8':'#c32a23');
    if(bus||rail){
     box(j*r*.958,h-1.02,z,.103,1.84,.098,c);
     box(j*r*.464,h-1.15,z+s*.038,r*.831,1.19,.056,'#42505b')
    }
   }
   if(bus||rail){
    box(0,h-.339,z+s*.03,1.21,.267,.082,metal);
    for(let i=0;i<6;i++)box(-.416+.166*i,h-.34,z+s*.085,.083,.133,.024,'#ffb449');
    for(let j=-4;j<=4;j++){
     let Z=j*L*.107;
     box(s*r,h-1.02,Z,.041,1.51,.083,c);
     box(s*r,h-.89,Z+L*.049,.03,1.17,L*.086,j%3?'#61757b':'#ae956c');
     box(s*(r+.04),h-.62,Z+L*.049,.02,.044,L*.094,metal)
    }
    box(s*r,1.22,0,.163,.191,L,c);
    for(let i of [-1,1])box(s*(r+.018),1.53,i*l*.672,.09,2.19,1.32,'#394552')
   }else for(let j of [-1,1])box(s*(r-.04),1.307,j*.685,.053,.38,1.19,'#384957');
   for(let i of [-1,1]){
    let Z=i*l*.667;
    for(let j=0;j<12;j++){
     let p=a=>[s*(r+.038),.414+.398*cos(a*PI/6),Z+.398*sin(a*PI/6)];
     tri([s*(r+.038),.414,Z],p(j),p(j+1),'#272831')
    }
    box(s*(r+.052),.405,Z,.03,.304,.302,'#9194a1')
   }
  }
 });m.userData.dynamic=true;return m
}
function cityMotion(){
 let a=town;
 a.roadVehicles=[];
 for(let j=0;j<5;j++){
  let bus=j===0,s=j%2?-1:1,m=rollingStock(+bus,['#f4dfc6','#9d4343','#d4dbde','#284566','#7a96a1'][j]),x=s>0?-75.06:-71.9,z=-31+33*j;
  if(s<0)m.rotation.y=PI;
  let o={m,x,z,L:bus?4.82:2.07,s};a.roadVehicles.push(o);
  let brake=0,waiting=0,passed=0;
  updates.push((t,dt)=>{
   let range=(player.z-z)*s,near=abs(player.x-x)<1.97&&range>0&&range<o.L+4.92,velocity=bus?5.57:7.76;
   if(bus&&z>=busStations[passed]?.[0]&&passed<3){waiting=3.66;passed++}
   waiting-=dt;
   let congested=a.roadVehicles.some(u=>u!==o&&u.s===s&&(u.z-z)*s>0&&(u.z-z)*s<o.L+u.L+4.23);
   brake=lerp(brake,+(near||congested||waiting>0),expEase(6,dt));
   if(!near||range>o.L+1.35)z+=s*velocity*dt*(1-brake);
   if(z>164||z< -33){z=s>0?-32:163;passed=0}
   o.z=z;m.position.copy(v(x,0,z));m.visible=!a.ride&&hypot(x-player.x,z-player.z)<86;
   if(enabled&&abs(z-player.z)<10&&abs(x-player.x)<14&&t>(o.rev||0)){
    let d=hypot(x-player.x,z-player.z);filteredNoise(.67,.145*clamp(1-d/19),255,clamp((x-player.x)*.135,-1,1));o.rev=t+.55
   }
  })
 }
 // A pair of commuter cars brakes, waits at the short platform, then departs.
 for(let j=0;j<2;j++){
  let m=rollingStock(2,'#d8dad8');
  updates.push(t=>{
   let s=(t+(town.trainShift||0))%61,z=s<20?lerp(-48,31,sm(s/20)):s<39?31:lerp(31,-48,sm((s-39)/22));
   m.position.copy(v(-95.28,.133,z-j*13.56));m.visible=hypot(player.x+94,player.z-z)<99;
   if(j===0&&s>=19&&s<20&&t>(town.lastHorn||0)&&hypot(player.x+94,player.z-24)<33){
    town.lastHorn=t+30;note(64,.1,.057,2.48);note(71,.4,.067,2.06);filteredNoise(1,.124,1081)
   }
  })
 }
 a.carriage=separate(()=>{
  box(0,-.061,0,2.94,.124,3.15,'#52443b');box(0,2.67,0,2.94,.169,3.15,'#de6642');
  for(let k of [-1,1]){
   for(let j of [-1,1])box(k*1.38,1.396,j*1.52,.088,2.61,.091,ironBlue);
   for(let y of [.381,.872,2.42]){
    box(0,y,1.51*k,2.879,y<.5?.813:.103,.091,'#bb4536');box(k*1.381,y,0,.095,y<.5?.813:.102,3.02,'#d3573b')
   }
   for(let z of [-1.19,1.19])box(k*.66,.409,z,.793,.226,.394,'#49706e')
  }
  box(0,3,0,.236,.649,.228,ironBlue)
 });a.carriage.userData.dynamic=true;
 updates.push(t=>{if(a.ride)return;let u=sm(.5+.61*sin(t*.128));a.carriage.position.copy(v(lerp(-151,-195,u),lerp(westY(-151),westY(-195),u)+1.233,23))});
}
const busStations=[[33,'小樽站前'],[77,'船见坂下'],[135,'手宫']];
function newStops(){
 spot(-85,17.76,'购买车票 · 问讯处',ticketOffice,2.59);
 for(let i=0;i<3;i++)spot(-77.86,busStations[i][0],'查看巴士时刻表',()=>busMenu(i),3.17);
 for(let k of [0,1])spot(k?-195:-151,21,'天狗山缆车 · 乘车',()=>ropeMenu(k),3.56,1.88);
 spot(-91.15,24,'站台 · 看列车',()=>talk('一站雪','小樽站　 /　 站台','车灯先落在雪地里，过了一会儿，才听到车轮碾过铁轨的声音。',[['看远行车票',ticketOffice],['再站一会儿',closeModal]]),2.84);
 for(let j=0;j<6;j++)for(let k of [-1,1])spot(-82.32+k*1.34,42.5+j*5.01,'三角市场 · 看看摊位',()=>marketBuy(j,k),2.25,1.23);
 spot(-198,101.29,'天狗山神社 · 结愿',()=>{addStamp('山顶雪愿');notifyUser('红绳在风里晃了两下，手心还留着麻绳的温度。');chime(0)},2.88)
}
function legacyBuy(j,k){
 let a=['炙烤扇贝','盐烤鲑鱼','海鲜寿司'][j%3],price=parseInt(jpPrice(j));
 talk('市场的早饭','三角市场　 /　 '+(k>0?'东排':'西排'),'天还没亮，案板上就摆好了今天第一批渔获。',[[a+'　'+jpPrice(j),()=>{if(save.harbor.coins<price)return notifyUser('零钱不够了');save.harbor.coins-=price;closeModal();serve(j%3===2?'sushi':'grill',a,'是刚到港的味道。');persist()}],['再走走',closeModal]])
}
function busMenu(i){talk(busStations[i][1],'小樽市内线　 /　 巴士','巴士沿着车站前的雪路往返。',busStations.flatMap(([z,n],j)=>j===i?[]:[[n+'　220 円',()=>startRide('bus',i,j,220)]]).concat([['步行',closeModal]]))}
function ropeMenu(k){talk('天狗山缆车','小樽　 /　 山线',k?'带着山上的风，回到街上。':'缆车从积雪的屋顶上方升起，一直开到可以看见海的地方。',[[k?'下山　免费':'上山　600 円',()=>startRide('rope',k,1-k,k?0:600)],['继续走',closeModal]])}
function startRide(kind,a,b,price){
 let t=town,h=save.harbor;
 $('#listening').hidden=true;document.body.classList.remove('silentHud');
 if(h.coins<price)return notifyUser('零钱不够了，仍然可以沿坡道步行。');
 h.coins-=price;let rope=kind==='rope';
 closeModal();t.vx=t.vz=0;t.target=null;t.aim=null;t.mount=false;
 t.ride={kind,a,b,duration:rope?18:3+abs(busStations[a][0]-busStations[b][0])/6,age:0};
 player.yaw=rope?PI/2:b>a?0:PI;player.pitch=rope?-.174:0;
 document.body.classList.add('doing');$('#quitAct').hidden=false;$('#activity').hidden=false;$('#trailStatus').hidden=true;$('#quitAct').onclick=finishRide;
 $('#quitAct').textContent='直达　Q';$('#reticle').hidden=true;hint('riding','');note(71,.023,.068);note(79,.264,.054);persist()
}
function cityCamera(dt){
 let t=town,r=t.ride;
 if(!r)return;
 r.age+=dt;let f=clamp(r.age/r.duration),u=lerp(r.a,r.b,sm(f)),x,y,z;
 if(r.kind==='rope'){
  x=lerp(-151,-195,u);y=lerp(westY(-151),westY(-195),u)+1.23;z=23
 }else{
  x=r.b>r.a?-75.04:-71.94;y=.637;z=lerp(busStations[r.a][0],busStations[r.b][0],sm(f))
 }
 t.carriage.position.copy(v(x,y,z));camera.position.copy(v(x,y+1.58+.021*sin(f*19),z));camera.rotation.set(player.pitch,-player.yaw,opt.steady?0:.01*sin(f*17),'YXZ');
 if(f>=1)finishRide()
}
function rideHUD(){
 let r=town.ride;
 $('#place').textContent=r.kind==='rope'?'天狗山缆车':'巴士车厢';$('#local').textContent='前往 '+(r.kind==='rope'?(r.b?'山顶':'山麓'):busStations[r.b][1]);$('#navPoint').hidden=true;
 $('#activity').textContent=(r.kind==='rope'?'天狗山缆车':busStations[r.b][1]+'方向')+'　 /　'+Math.ceil(r.duration-r.age)+' 秒　·　自由转头　P 拍照'
}
function finishRide(){
 let t=town,r=t?.ride;if(!r)return;
 let rope=r.kind==='rope';
 player.x=rope?(r.b?-194:-151):-78.12;player.z=rope?19.64:busStations[r.b][0]-1.68;player.yaw=PI/2;player.pitch=0;
 t.ride=null;$('#quitAct').hidden=$('#activity').hidden=true;$('#quitAct').onclick=finishEvent;$('#quitAct').textContent='结束　Q';$('#reticle').hidden=false;document.body.classList.remove('doing');hint('arrived','');note(77,0,.058);checkpoint();
 let a=chapterNow();
 if(a){let [x,z,name]=a.loc;t.aim={x,z,name,story:true};if(a.npc>=0)t.aim.citizen=a.npc}
 notifyUser('到达 · '+(rope?r.b?'天狗山展望台':'山麓站':busStations[r.b][1]))
}


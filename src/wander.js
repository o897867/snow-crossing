// States: walk, seated, sampling a dish, or talking with the cursor released.
function leaveTown(){
 fadeSurroundings();if(uniforms)uniforms.treadL.value.y=uniforms.treadR.value.y=1000;
 setStillness(false);
 if(uniforms)uniforms.drizzle.value=0;
 fadeScore();
 dropTape();document.body.classList.remove("silentHud");
 clearTrail();
 $('#journalTitle').textContent='雪灯祭';document.body.classList.remove('miyako');
 stopFestival();if(town?.hands)town.hands.traverse(m=>{if(m.geometry&&!m.isSprite)m.geometry.dispose();if(m.isSprite)m.material.dispose()});if(uniforms)uniforms.harbor.value=0;if(camera)camera.clearViewOffset();town=null;manualCursor=false;document.body.classList.remove('town','talking');$('#navPoint').hidden=true;$('#reticle').hidden=false;$('#reticle').classList.remove('hit');
 $('#book').onclick=book;$('#book').title='旅行手记 · M';$('#info').textContent='';$('#interaction').innerHTML=''
}
function launchTown(resume){
 destroy();locks=[];index=0;D={...days[0],name:'小樽漫游',puzzle:'free'};
 town={hands:new T.Scene(),blocks:[],spots:[],walkers:[],trail:[],target:null,room:-1,travel:0,zoom:0,sit:0,vx:0,vz:0,bob:0,page:'',aim:null,food:null,follow:false};
 let h=save.harbor={coins:16000,stamps:[],items:[],dishes:[],friends:[],seen:[],quest:0,...save.harbor};
 prepareFestival(h);initLife(h);player=resume&&h.pose?{...h.pose}:{x:1,z:-1.82,yaw:-.021,pitch:.035};
 flow={mode:'walk'};body=hero=effects=collect=experience=null;styleMode=save.style||0;
 elapsed=running=0;focusUntil=0;zone='';solved=true;steps=[];folds=[];crane=null;lookUntil=0;
 lens={state:0,cancel(){},look(dx,dy){let k=opt.sensitivity*(holdingFocus?.45:1);player.yaw=wrap(player.yaw+dx*k);player.pitch=clamp(player.pitch+dy*k,-1.529,1.529)}};
 scene=new T.Scene();P=skies[0];light=P[5];night=snow=true;waterY=-1.08;
 G=startBatch();objects={};texes=[];updates=[];seed=20270213;
 makeGlow();environment();uniforms.harbor.value=1;uniforms.cut.value=uniforms.roof.value=0;iris(0);
 mountains();canal();townEdges();shops.forEach((q,i)=>i===6?ryokan(q):shopHouse(q,i));bay();festivalStreet();cityGrain();splitTown();expandWorld();G=null;
 for(let [x,z] of locks)block(x,z,.245,.245);people();townWeather();skyFlock();bayCast();G=startBatch();setupLife();streetVisitors();splitTown();G=null;finishWorld();bake();eveningFX();
 document.body.classList.add('town');$('#meta').textContent='OTARU　 /　 02.13　 ·　18:42';
 $('#desktopHint').textContent='O 选景　Q 蹲低　E 互动';$('#book').onclick=townMap;$('#book').title='小樽地图 · M';
 musTime=clock+1.12;melody=0;
 uniforms.brush.value=styleMode===1?.93:styleMode===2?0:.16;startWindow();townFrame(0);
 note(69,0,.081);note(76,.32,.07);
 if(!peace&&resume&&h.pose)notifyUser('回到了上次停下的地方',1400)
}
function walkAxis(axis,amount){
 let p=player,axisX=axis==='x',old=p[axis],v=old+amount,other=axisX?p.z:p.x,r=.266;
 if(!amount)return;
 for(let b of town.blocks){
 let left=axisX?b[0]:b[2],right=axisX?b[1]:b[3],low=axisX?b[2]:b[0],high=axisX?b[3]:b[1];
 if(other<=low-r||other>=high+r||v<=left-r||v>=right+r)continue;
 let d=max(low-other,other-high,0),margin=sqrt(max(0,r*r-d*d));
 if(v>left-margin&&v<right+margin)v=amount>0?min(v,max(old,left-margin)):max(v,min(old,right+margin))
 }
 if(!town.kyo)for(let a of town.roadVehicles){
  let rx=a.L>3?1.54:1.11,rz=a.L+.31;
  if(abs(other-(axisX?a.z:a.x))>=(axisX?rz:rx))continue;
  let center=axisX?a.x:a.z,radius=axisX?rx:rz;
  if(abs(v-center)<radius&&abs(v-center)<abs(old-center))v=old
 }
 for(let a of town.walkers){if(a.away)continue;
 let d=(axisX?a.z:a.x)-other,center=axisX?a.x:a.z;
 if(abs(d)>.526)continue;let m=sqrt(.526**2-d*d);
 if(v>center-m&&v<center+m&&abs(v-center)<abs(old-center))v=amount>0?max(old,center-m):min(old,center+m)
 }
 p[axis]=axisX?clamp(v,town.bounds[0],town.bounds[1]):clamp(v,town.bounds[2],town.bounds[3])
}
function moveTown(dt){
 if(town.reel){
  if(abs(touch.x)+abs(touch.y)<.03)return advanceReel(dt);
  endReel()
 }
 let t=town,p=player;
 p.yaw=wrap(p.yaw+((keys.ArrowRight?1:0)-(keys.ArrowLeft?1:0))*dt*1.98);
 p.pitch=clamp(p.pitch+((keys.KeyR?1:0)-(keys.KeyX?1:0))*dt*1.46,-1.529,1.529);
 let f=(keys.KeyW||keys.ArrowUp?1:0)-(keys.KeyS||keys.ArrowDown?1:0)-touch.y,
 side=(keys.KeyD?1:0)-(keys.KeyA?1:0)+touch.x;
 if(t.promenade){
  if(abs(f)+abs(side)>.03)t.promenade=null;
  else{let auto=promenadeInput(t,p,dt);if(auto)[f,side]=auto}
 }
 if(t.seat&&(abs(f)+abs(side)>.05))stand();
 if(t.mount&&needWalk())switchRide(false);
 let speed=(keys.KeyQ?.89:holdingFocus?1.12:keys.ShiftLeft||keys.ShiftRight?4.74:peace?1.54:2.01)/max(1,hypot(f,side));
 if(t.mount){
 speed=(f<0?1.78:holdingFocus?2.1:t.kyo?7.6:8.1)/max(1,hypot(f,side));
 side*=.34;t.steer=lerp(t.steer,clamp(wrap(p.yaw-(t.facing??p.yaw))*5+side,-.51,.51),expEase(7,dt));t.facing=p.yaw
 }
 if(t.self?.touch>.21&&t.self.post){
   let door=t.self.post;
   if(abs(p.x-door.x)<1.16&&abs(p.z-door.z)<.99)speed*=.26+.74*sm((.54-t.self.touch)/.24)
  }
 if(t.seat||t.food||t.event)speed=0;
 let ease=expEase(t.mount?(f<0?9:f?4:6):f||side?9.5:12.8,dt);
 t.vx=lerp(t.vx,(sin(p.yaw)*f+cos(p.yaw)*side)*speed,ease);
 t.vz=lerp(t.vz,(cos(p.yaw)*f-sin(p.yaw)*side)*speed,ease);
 let x=p.x,z=p.z,steps=max(1,Math.ceil(dt*90));
 for(let i=0;i<steps;i++){walkAxis('x',t.vx*dt/steps);walkAxis('z',t.vz*dt/steps)}
 let dist=hypot(x-p.x,z-p.z);t.travel+=dist;t.bob=lerp(t.bob,clamp(dist/max(.0001,dt*2.67)),expEase(14,dt));
 if(t.follow){let v=t.trail.at(-1);if(!v||hypot(v[0]-p.x,v[1]-p.z)>.36)t.trail.push([p.x,p.z]);if(t.trail.length>300)t.trail.shift()}
}
function townFrame(dt,speaking=false){
 if(town.kyo)return kyotoFrame(dt,speaking);
 elapsed+=dt;let p=player,t=town,h=save.harbor;
 if(!speaking&&!t.ride)moveTown(dt);
 let room=atShop(p.x,p.z);
 if(room!==t.room){
 t.room=room;
 if(room>=0){
 note(86,0,.077,.99);note(90,.11,.064,1.61);
 if(!h.seen.includes(room)){h.seen.push(room);h.coins+=300;notifyUser('初访 · '+shops[room].name+'　＋300 円')}
 }
 }
 advanceSky(dt);tickLife(dt);for(let fn of updates)fn(elapsed,dt);
 
 t.zoom=lerp(t.zoom,+holdingFocus,expEase(14,dt));t.sit=lerp(t.sit,+!!t.seat,expEase(8,dt));
 let bob=opt.steady?0:.018*t.bob*sin(t.travel*7.28)*(1-t.zoom),eye=1.601+bob-.526*t.sit;
 camera.position.copy(v(p.x,westY(p.x)+eye,p.z));
 if(t.seat){camera.position.x=lerp(p.x,t.seat.x,t.sit);camera.position.z=-lerp(p.z,t.seat.z,t.sit)}
 camera.rotation.set(p.pitch,-p.yaw,0,'YXZ');
 camera.fov=max(innerWidth<innerHeight?75:27,t.frameWidth??opt.fov)-t.zoom*min(23,(t.frameWidth??opt.fov)-18);
 actionFrame(dt,speaking);cityCamera(dt);naturalView(dt,speaking);soundscape(t,dt);dialogFraming(dt,speaking);camera.updateProjectionMatrix();streetAir(t,dt);walkingFocus(t,dt,speaking);
 if(t.food)mealMotion();
 uniforms.brush.value=lerp(uniforms.brush.value,[t.room<0?.18:.035,.963,0][styleMode],expEase(4,dt));
 if(floor(elapsed/48)>floor((elapsed-dt)/48))breeze(4.3,.144,223);
 score(clock,false);townSound(dt);render3D(elapsed);if(!speaking&&!t.reel){if(t.ride)return rideHUD();townHUD();trailHUD();cityHUD();softHint()}
}
function townHUD(){
 let p=player,t=town,h=save.harbor,best=null,score=-1;
 let place=district()||(t.room>=0?shops[t.room].name:bayName()|| (p.x>3.2&&p.x<13.2?(p.z>30?'雪灯桥':p.z>10?'朱桥':'浅草桥'):p.x>13?'仓库街':p.z>=38?'钟楼广场':p.x<-10.62?p.z>27?'雪灯小径':'车站后街':p.z>18?'堺町通':'小樽运河'));
 if($('#place').textContent!==place)$('#place').textContent=place;
 let str=(t.room>=0?shops[t.room].jp+'　·　':'')+h.coins.toLocaleString('en-US')+' 円　 /　探店 '+h.seen.length+'⁄7';
 if($('#local').textContent!==str)$('#local').textContent=str;
 if(activityHud())return;
 if(t.seat&&!t.food){best={name:t.room>=0&&t.room!==6?'点餐或起身':'起身',act:t.room>=0&&t.room!==6?()=>tableMenu(t.room):stand}}
 else if(!t.food)for(let a of t.spots){
 if(a.away||a.room!==t.room&&!a.cat||a.available&&!a.available())continue;
 let dx=a.x-p.x,dz=a.z-p.z,d=hypot(dx,dz),yaw=abs(wrap(atan2(dx,dz)-p.yaw)),dy=abs(atan2(a.y-1.6,d)-p.pitch);
 if(d>a.range||yaw>(d<.93?1.23:.84)||dy>(a.cat?1.51:1.23))continue;
 let s=3-yaw*1.86-dy*(a.cat?.13:1.15)-d*.292;
 if(a.tale)s+=2.31;if(s>score){best=a;score=s}
 }
 t.target=best;
 let guide=shops.find(q=>abs(p.x-q.x)<3.52&&abs(p.z-q.z)<2.78&&t.room<0);
 let msg=best?'':t.food?'':guide?'靠近暖帘，走进'+guide.name:t.room===6?'看看矮桌上的茶，也可以在窗边休息':t.room>=0?'走近柜台或沿墙的陈列架':elapsed<13?(matchMedia('(pointer:coarse)').matches?'左侧摇杆行走 · 轻触雪灯祭查看活动':'2 热饮　·　3 喝一口　·　4 暖手　·　O 选景'):'';
 let label=best?.name||'';$('#reticle').hidden=!!t.food;$('#reticle').classList.toggle('hit',!!best);
 if(!targetPlate(best))hint('otaru'+label,msg,best?[[label+'　 E',interact]]:[]);
 let pin=$('#navPoint');pin.hidden=!t.aim;
 if(t.aim){
 let {x,z,name}=t.aim,d=hypot(x-p.x,z-p.z),[nx,nz,meters]=routeStep(t.aim),delta=wrap(atan2(nx-p.x,nz-p.z)-p.yaw);
 if(d<1.94){t.aim=null;pin.hidden=true;notifyUser('到了 · '+name)}
 else{let html='<b style="transform:rotate('+delta.toFixed(2)+'rad)">↑</b> '+name+'　'+Math.ceil(meters)+' m';if(pin.dataset.htm!==html){pin.innerHTML=html;pin.dataset.htm=html}}
 }
}
function interact(){if(firstInteraction())return;if(peace&&!town?.target)return;if(peace&&!town.target.stool&&!town.target.window)setStillness(false);document.body.classList.remove("silentHud");if(town?.ride)return;if(town?.mount){switchRide(false);if(!town.target)return}if(town?.shot&&!busy&&!modal)return capturePlate();if(!busy&&!modal&&!town.food){if(town.event){if(town.kyo)teaStroke();else eventTap()}else town.target?.act()}}
function sitHere(x,z,side){
 town.seat={x,z};if(town.self){town.self.parasol=false;town.self.wake=elapsed}player.yaw=side*PI/2;player.pitch=-.117;town.vx=town.vz=0;addStamp('临窗歇脚');note(71,0,.035)
}
function stand(){town.seat=null;town.target=null}
function townKey(e,k){
 if(town.ride&&!modal&&!['Escape','KeyF','KeyB','KeyL','KeyP'].includes(k)){if(k==='KeyQ')finishRide();return true}
 if(listenKey(e,k))return true;
 if(town.kyo?kyotoDayKey(e,k):lifeKey(e,k))return true;
 if(trailKey(e,k))return true;
 if(!modal&&town.event&&k==='KeyQ'){finishEvent();return true}
 if(k==='Escape'||k==='KeyB'||k==='KeyF')return false;
 if(modal){
 if(modal!=='townPage')return false;
 if(['KeyJ','KeyM','KeyI','Digit1','Digit2','Digit3','Digit4','Digit5','Digit6','KeyE','Enter','Space','ArrowUp','ArrowDown'].includes(k))e.preventDefault();else return true;
 if(e.repeat)return true;
 if(k==='KeyJ'||k==='KeyM'||k==='KeyI'){closeModal();return true}
 let list=$$('#answers button:not(:disabled)');
 if(k.startsWith('Digit'))list[+k.at(-1)-1]?.click();
 else if(k.startsWith('Arrow')){
 let m=list.indexOf(document.activeElement);list[(m+(k==='ArrowUp'?-1:1)+list.length)%list.length]?.focus()
 }else if(list.includes(document.activeElement))document.activeElement.click();else list[0]?.click();
 return true
 }
 if(['KeyA','KeyD','KeyW','KeyS','ShiftLeft','ShiftRight','ArrowUp','ArrowDown','ArrowLeft','ArrowRight','KeyR','KeyX'].includes(k)){e.preventDefault();if(town.seat&&['KeyW','KeyA','KeyS','KeyD','ArrowUp','ArrowDown'].includes(k))stand();keys[k]=true;return true}
 e.preventDefault();if(e.repeat)return true;
 if(town.event&&['KeyJ','KeyT','KeyI','KeyM','Tab','KeyG'].includes(k)){notifyUser('按 Q 结束活动后再打开',1200);return true}
 if(town.shot&&['KeyJ','KeyM','KeyT','KeyI','Tab'].includes(k))cancelPlate();if(k==='KeyJ')passbook();if(k==='KeyT')skyMenu();if(k==='KeyG'&&!town.kyo)carryLight();if(k==='KeyM')townMap();if(k==='KeyI'||k==='Tab')townBag();if(k==='KeyH')show('instructions');
 if(k==='KeyE'||k==='Enter'||k==='Space')interact();
 if(k==='KeyL')cameraMouse();if(k==='KeyP')takePhoto();if(k==='KeyV')$('#mode').click();
 return true
}
function panel(mode,title,tag,text,actions,extra=''){
 let t=town;hideSample();t.page=mode;t.vx=t.vz=0;
 let el=$('#townPage');
 el.className=mode;el.innerHTML='<small>'+tag+'</small><h2>'+title+'</h2>'+(text?'<p>'+text+'</p>':'')+extra+'<div id="answers"></div>';
 actions.forEach(([str,fn,style],i)=>{
 let b=document.createElement('button');b.className=style||'';
 b.innerHTML=(i<6?'<kbd>'+(i+1)+'</kbd>':'')+'<span>'+str+'</span>';b.onclick=()=>{b.blur();fn()};$('#answers').append(b)
 });
 show('townPage');document.activeElement?.blur()
}
function talk(title,tag,s,opts){panel('speech',title,tag,s,opts)}
function addStamp(a){let h=save.harbor;if(!h.stamps.includes(a)){h.stamps.push(a);persist()}}
function shopPage(i){
 if(town.kyo)return kStore(i);
 let q=shops[i],h=save.harbor;
 let opts=q.menu.map(([name,money,id],j)=>[name+'<em>'+(money?money+' 円':'招待')+'</em>',()=>itemPage(i,j)]);
 if(i===3&&h.quest===1)opts.unshift(['领取凛的信',()=>{h.quest=2;ting(2);talk('弦','寄往明天的信','是凛让你来的吧？这封信里夹着哥哥在海上写的曲谱。帮我把它投进钟楼前的红邮筒吧。',[['收好信，标记邮筒',()=>guideTo(-1.5,40.78,'钟楼邮筒')],['收到',closeModal]])},'strong']);
 if(i===1)opts.push(['亲手吹一盏玻璃灯',lampWorkshop,'strong']);if(i===3)opts.push(['试试音阶机关',musicGame,'strong']);
 opts.push(['跟'+q.host+'聊聊',()=>hostTalk(i)],['再逛逛',closeModal]);
 talk(q.name,q.host+'　 /　 '+h.coins+' 円',q.greet,opts);town.focus={x:q.x-5.63*q.s,z:q.z,y:1.502}
}
function hostTalk(i){
 let q=shops[i],h=save.harbor;
 let lines=['我从前在码头干活，半夜只有一家面馆开着。后来轮到我守着这口锅了。','冬天最适合吹玻璃。把它放在窗边，早上就能看见蓝色的雪。','我爸说，学做寿司的第一天，要先学会听米熟的声音。','凛常来这儿听海上的曲子。她是个戴黄帽子的邮差，就在运河西边。','想看对面的灯倒映在水里，就坐窗边。我们打烊很晚。','外面那只三花爱跟着人散步。蹲下看看它，它说不定就肯跟你走了。'];
 if(!h.friends.includes(q.host))h.friends.push(q.host);
 town.focus={x:q.x-5.63*q.s,z:q.z,y:1.495};talk(q.host,q.jp,lines[i],[['看看菜单和商品',()=>shopPage(i)],['谢谢你',closeModal]])
}
function itemPage(i,j){
 if(town.kyo)return kItem(i,j);
 let q=shops[i],[name,price,id,desc]=q.menu[j],h=save.harbor,keepsake=i===1||i===3,got=h.items.includes(id);
 let opts=[];
 if(i===3)opts.push(['拧动发条试听',()=>playBox(id)]);
 if(!got)opts.push([(keepsake?'带走它':isDrink(id)?'喝一口':'开动了')+(price?'　'+price+' 円':'　店主招待'),()=>{
 if(h.coins<price){talk(q.host,q.jp,'零钱不够了。到后街的雪灯前帮忙点灯，就能领到谢礼。',[['标记雪灯',()=>guideTo(-15,32,'雪灯')],['再看看',()=>shopPage(i)]]);return}
 h.coins-=price;
 if(keepsake)h.items.push(id);else if(!h.dishes.includes(id))h.dishes.push(id);
 persist();closeModal();if(keepsake){chime(i);notifyUser(name+' 已放进旅行袋　·　按 I 查看')}else serve(id,name,desc)
 },'strong']);
 opts.push(['看其他的',()=>shopPage(i)],['先不打扰了',closeModal]);
 talk(name,q.name+'　 /　 '+h.coins+' 円',keepsake?desc+(got?' 已经放进旅行袋了。':''):isDrink(id)?'杯子刚刚暖过，慢慢喝。':['现煮的面还冒着热气。','', '师傅准备好了一份三贯的寿司。','','今天的咖啡豆是刚烘好的。','今天做的点心还剩几份。'][i],opts);showSample(id)
}
function playBox(id){
 musTime=clock+5.4;let tune={music:[79,83,86,88,86,83,79,74,76,79,83,81,79],train:[74,78,81,74,78,81,83,86,81,78,74,73,69],moon:[81,85,88,92,90,88,83,86,90,88,85,81]}[id];tune.forEach((n,i)=>note(n,i*.292,.092,1.96))
}
function isDrink(id){return ['tea','coffee','matcha','milk'].includes(id)}
// Meal models live with the traveler's wrists in the street, behind the same depth buffer as the counter.
function serve(id,name,desc){
 let t=town,r=t.self||startFirstPerson(),g=attachTo(r.group);
 let cup=isDrink(id),noodle=['ramen','shoyu'].includes(id);
 let bowl=cup?hotCup(g,id==='matcha'||id==='tea'):null;
 if(!cup){
  let meal=separate(()=>miniature(id,0,0,0,.774),g);
  if(noodle)tailor(g,({lathe,loop})=>{
   lathe([[.067,.02],[.08,.028],[.115,.046],[.144,.086],[.148,.117]],id==='ramen'?'#a6432c':'#304f71',2);
   loop([0,.112,0],.146,.0038,'#f2d3a1',3);
   loop([0,.088,0],.142,.0024,'#f2d3a1',3)
  })
 }
 let tool=cup?null:attachTo(r.group);
 if(tool){
  tailor(tool,({pipe,orb})=>{
   for(let j of [-1,1]){
    pipe([[0,0,j*.002],[.103,.042,.03+j*.009],[.242,.095,.079+j*.015]],.0037,'#c68649',2,8);
    pipe([[.162,.065,.052+j*.012],[.255,.10,.085+j*.015]],.0044,'#552521',2,8)
   }
  })
 }
 let morsel=tool&&attachTo(tool);
 if(morsel)tailor(morsel,({pipe,orb})=>{
  if(noodle){
   for(let i=0;i<6;i++){
    let a=2.1*i;
    pipe(Array.from({length:10},(_,j)=>[i*.004+sin(j*1.77+a)*.006,.004-j*.019,.006*cos(j*.91+a)]),.0023,'#f5c57e')
   }
  }else{
   orb([0,-.015,0],[.037,.021,.024],['tuna','berry'].includes(id)?'#b94232':'#e88456',1);
   orb([0,-.036,0],[.033,.019,.021],'#fff0d7')
  }
 });
 t.food={g,id,bowl,tool,morsel,cup,noodle,start:elapsed,msg:name+'　·　'+(cup?'暖一暖手':'趁热尝一口'),desc,played:false};
 r.up=0;r.spread=0;t.vx=t.vz=0;handleSound('cup')
}
function tastePose(t,above){
 let a=t.food,age=elapsed-a.start,u=sm(age/.65)-sm((age-2.712)/.623),sip=sm((age-1.122)/.879)-sm((age-2.243)/.48);
 let main=xyz(-.066,above-.322-(1-u)*.521,-.581),left,right;
 let low=t.sit>.3?.118:0;
 main.y+=low;
 if(a.cup){
  main.x=-.052;main.y+=.073;main.lerp(xyz(-.012,above-.114,-.258),sip);
  a.g.rotation.x=.128+.443*sip;animateDrink(a.bowl,elapsed,sip);
  left=main.clone().add(xyz(-.092,-.026,.018));right=main.clone().add(xyz(.091,-.029,.021))
 }else{
  main.y-=a.noodle?.058:.013;
  main.z+=t.sit*.084;main.x=-.049;
  left=main.clone().add(xyz(a.noodle?-.146:-.137,.05,.063));
  let at=main.clone().add(xyz(.03,a.noodle?.136:.088,.003));
  at.lerp(xyz(-.021,above-.075,-.2),sip);
  a.tool.position.copy(at);a.tool.rotation.x=-sip*.219;a.tool.rotation.z=.104-.674*sip;
  right=at.clone().add(xyz(.166,.067,.051).applyQuaternion(a.tool.quaternion));
  a.morsel.visible=age<2.041;
  if(a.noodle)a.morsel.scale.y=.12+min(1,sip*2.34)*(1-sm((age-1.678)/.323));
 }
 a.g.position.copy(main);return {left,right,u}
}
function mealMotion(){
 const t=town,a=t.food,age=elapsed-a.start;
 if(age>=1.932&&!a.played){a.played=true;handleSound(a.cup||a.noodle?'sip':'coat')}
 if(age>3.38){
  for(let o of [a.g,a.tool])if(o){
   o.traverse(m=>{if(m.isSprite)m.material.dispose();else m.geometry?.dispose()});o.removeFromParent()
  }
  t.food=null;notifyUser(a.desc,3600)
 }
}

function guideTo(x,z,name){
 town.aim={x,z,name};closeModal();notifyUser('已标记 · '+name+'　跟着上方箭头走')
}
function chat(i){
 if(town.kyo)return kChat(i);
 let [name,role,,,,line,second]=locals[i],h=save.harbor,newFriend=!h.friends.includes(name);
 if(newFriend){h.friends.push(name);h.coins+=150;note(83,0,.041)}
 let opts=[['再聊两句',()=>talk(name,role,second,[['谢谢，回见',closeModal]])],['问路',townMap],['回头见',closeModal]];
 if(i===8&&town.f.photos[1]){
 line='你拍到那盏灯了！我父亲守了它三十年。这枚纪念章送你，从前是他保管的。';
 if(!town.f.flags.includes('守塔人'))opts.unshift(['收下灯塔纪念章',()=>{h.coins+=880;stamp('守塔人');closeModal();notifyUser('守塔人的谢礼　＋880 円');chime(2)},'strong']);
 }
 if(i===0){
 switch(h.quest){
 case 0:line='你会经过星钟八音盒堂吗？弦给明年的我写了一封信。我还得送完这一袋，能替我取信，再投到钟楼前的红邮筒里吗？';
 opts.unshift(['我来送信',()=>{h.quest=1;guideTo(-3.08,34,'星钟八音盒堂')},'strong']);break;
 case 1:line='沿着西岸往钟楼走，最后一家是星钟堂。进门跟弦说，是我托你来的。';break;
 case 2:line='太好了！邮筒在钟楼正面，那个红色的小家伙。';break;
 default:line='谢谢你。明年信送到的时候，我会记得这个下雪的傍晚。'
 }}

 talk(name,role+(newFriend?'　 /　初识 ＋150 円':'　 /　熟人'),line,opts)
}
function postStory(){
 let h=save.harbor;
 if(h.quest===2){
 talk('钟楼的红邮筒','寄往明天的信　 /　最后一步','信封上写着「给明年二月的凛」。',[['把信投进去',()=>{h.quest=3;h.coins+=1800;addStamp('寄往明天的信');closeModal();chime(2);town.flurry(-1.5,1.58,41.75);notifyUser('邮筒轻轻响了一声　·　送信完成 ＋1,800 円',3800)}],['等一等',closeModal]])
 }else talk('钟楼的红邮筒','小樽　 /　钟楼广场',h.quest===3?'那封信已经在路上了。':h.quest===1?'先到星钟八音盒堂找弦取信。':'邮筒侧面留着一张字条。「想写给明年的自己，就来运河西岸找我。——邮差凛」',[['合上投信口',closeModal]])
}
function wishHere(){
 talk('雪灯小径','小樽　 /　鸟居下','桌边留着一盒火柴。轮到你为今晚的路人点灯了。',[
 ['点灯，许一个愿望',()=>{save.harbor.coins+=1500;addStamp('雪灯之愿');closeModal();chime(1);town.flurry(-15,1.4,32.47);notifyUser('愿你想到的那个人也能看见这场雪　·　谢礼 ＋1,500 円',3600)}],['静静看一会儿',closeModal]])
}
function petCat(){
 let t=town;note(82,0,.037,.43);note(79,.093,.031,.66);
 talk('桥头的三花','小樽　 /　喵',t.follow?'小家伙歪了歪脑袋，贴着你的靴子蹭了两下。':'三花把爪子缩进肚皮底下，抬起头看你。',[
 ['摸摸它',()=>{addStamp('三花的朋友');closeModal();town.flurry(t.cat.x,.64,t.cat.z);notifyUser('呼噜噜……三花眯起眼睛。')}],
 [t.follow?'让它在这里歇一歇':'一起散步吧',()=>{t.follow=!t.follow;t.trail=[];closeModal();notifyUser(t.follow?'三花跟上了你':'三花在这里等你')}],['再见啦',closeModal]])
}
function ticketOffice(){
 talk('小樽站','车票　 /　十六日旅程','搭车能进入《风铃篇》的十六日旅程。你在小镇的位置和旅行袋会单独保存。',[
 ['十六日旅程',()=>enter(save.last,false,true)],['去京都漫游',()=>enter(-2,false,true)],['留在小樽',closeModal]])
}
function townBag(){
 if(town.kyo)return kyotoBook(true);
 let h=save.harbor,lines=['在西岸找到戴黄帽、穿红衣的邮差凛。','去星钟八音盒堂，找弦取信。','去钟楼前的红邮筒投信。','凛的信已寄出。'];
 let inventory=shops.flatMap(q=>q.menu).concat(market.map(m=>m.slice(2,5))),list=ids=>inventory.filter(a=>ids.includes(a[2])).map(a=>a[0]).filter((n,j,l)=>l.indexOf(n)===j).join('　·　')||'尚未收藏';
 let m=[['继续散步',closeModal],['雪灯祭札记',passbook],['打开地图',townMap]];
 if(h.letters?.song)m.push(['播放 · 自制纸带',()=>playStrip(h.letters.song)]);
 for(let id of h.items)if(['train','moon','music'].includes(id))m.push(['播放 · '+list([id]),()=>playBox(id)]);
 panel('bag','旅行袋','OTARU　 /　 '+h.coins.toLocaleString('en-US')+' 円','寄往明天的信　·　'+lines[h.quest],m,
 '<dl>'+[['伴手礼',list(h.items)],['尝过的味道',list(h.dishes)],['脚印',h.stamps.join('　·　')||'去雪人、鸟居和窗边看看'],['遇见的人',h.friends.join('　·　')||'跟路人聊聊吧']].map(([title,line])=>'<dt>'+title+'</dt><dd>'+line+'</dd>').join('')+'</dl>')
}
function tableMenu(i){
 let q=shops[i];
 talk('窗边的位子',q.name+'　 /　 '+save.harbor.coins+' 円','想在这里吃点什么？',q.menu.map(([name,money],j)=>[name+'<em>'+(money?money+' 円':'招待')+'</em>',()=>itemPage(i,j)]).concat([['起身离开',()=>{stand();closeModal()}],['再坐一会儿',closeModal]]));
}
function hideSample(){
 if(!town?.sample)return;
 let m=town.sample;town.hands.remove(m);m.traverse(n=>{if(n.geometry&&!n.isSprite)n.geometry.dispose();if(n.isSprite)n.material.dispose()});town.sample=null
}
function showSample(id){
 let g=nodeAt(town.hands);town.sample=g;town.sampleStart=elapsed;
 let p=nodeAt(g),size=['coffee','milk','matcha','tea'].includes(id)?1.25:['vase','moon','music'].includes(id)?.73:.894;
 separate(()=>{
 miniature(id,0,.019,0,size);
 cyl(0,-.02,0,.208,.208,.035,'#784a32',32);
 cyl(0,-.013,0,.209,.209,.009,'#ffc465',32);
 cyl(0,.014,0,.208,.206,.005,'#ffc465',32)
 },p);
 glow(0,.109,-.17,1.142,'#ffb85b',.145,false,g);
 g.userData.dynamic=true
}
function dialogFraming(dt,speaking){
 let t=town,a=t.focus||t.target,p=player;
 if(!speaking)return;
 let landscape=innerWidth>770&&innerWidth>innerHeight*.98;
 let sample=t.sample;
 t.focusT=opt.steady?1:lerp(t.focusT||0,1,expEase(9.8,dt));
 let f=t.focusT,dx=landscape?.235:0,dy=landscape?0:.276;
 let partner=talkPartner(t,a),portraitFov=48;
 if(partner){
  const face=eyeLine(partner,xyz()).sub(camera.position);
  const range=max(.17,hypot(face.x,face.z));
  let yaw=atan2(face.x,-face.z),pitch=atan2(face.y-.073,range);
  portraitFov=clamp(2*atan2(landscape?.496:.635,range)*180/PI,landscape?35:47,landscape?67:78);
  camera.rotation.set(lerp(p.pitch,pitch,f),-p.yaw-f*wrap(yaw-p.yaw),0,'YXZ')
 }else if(a&&!t.seat&&Number.isFinite(a.x)){
 let targetY=a.human?1.513:a.cat?.37:a.y||1.26;
 if(t.kyo)targetY+=kHeight(a.x,a.z)-kHeight(p.x,p.z);
 let yaw=atan2(a.x-p.x,a.z-p.z),pitch=atan2(targetY-1.601,hypot(a.x-p.x,a.z-p.z));
 camera.rotation.set(lerp(p.pitch,pitch,f),-p.yaw-f*wrap(yaw-p.yaw),0,'YXZ')
 }
 camera.setViewOffset(innerWidth,innerHeight,dx*f*innerWidth,dy*f*innerHeight,innerWidth,innerHeight);
 camera.fov=lerp(camera.fov,portraitFov,f);
 if(sample){
 let scale=landscape?clamp(innerWidth/innerHeight*.605,.59,1.038):clamp(innerWidth/innerHeight*.96,.41,.71);
 sample.scale.setScalar(scale);
 sample.position.copy(v(0,-.08*scale,.87).applyQuaternion(camera.quaternion)).add(camera.position);
 sample.quaternion.copy(camera.quaternion);
 let plate=sample.children[0];plate.rotation.order='XYZ';plate.rotation.x=.356;plate.rotation.y=(elapsed-town.sampleStart)*.49-.36;plate.position.y=.012*sin(elapsed*2)
 }
}
function townSound(dt){
 if(!enabled)return;
 let t=town,p=player;
 let nearWater=clamp(1-abs(8-p.x)*.086);
 let indoor=t.room>=0;
 if(indoor)wind.frequency.setTargetAtTime(183,audio.currentTime,.18);
 if(elapsed>=(t.nextWeather||0)){
 t.nextWeather=elapsed+1.4;
 if(!indoor&&nearWater>.12){
 let pan=cos(p.yaw)*(8-p.x)/6;
 filteredNoise(2.37,.094*nearWater,860,pan,0,'bandpass',.4);
 filteredNoise(.65,.063*nearWater,1640,pan,.37,'bandpass',.21)
 }
 if(indoor&&[0,2,4].includes(t.room)&&rand()<.55)filteredNoise(1.8,.031,2100,-.34,.11,'bandpass',.32);
 }
 if(elapsed>(t.nextChime??23)){
 t.nextChime=elapsed+51;
 let weight=clamp(1.13-hypot(p.x+1.5,p.z-44)*.019,.16,.99)*(indoor?.31:1);
 for(let j of [0,1]){note(54,j*1.3,.148*weight,5.1);note(73,j*1.3,.048*weight,4.14)}
 }
 for(let a of t.walkers){
 if(elapsed<(a.stepAt||0)||!a.walking||indoor)continue;
 a.stepAt=elapsed+.52;
 let x=a.x-p.x,z=a.z-p.z,d=hypot(x,z);
 if(d<5){let pan=(x*cos(p.yaw)-z*sin(p.yaw))/(d+.16);
 filteredNoise(.19,.073*(1-d/5),632,pan);filteredNoise(.24,.044*(1-d/5),1690,pan,.026,'bandpass',.2)}
 }
}

// Generate a walking route over the same rectangular obstacles used for collision.
// Only the guidance arrow uses it. Free walking and camera aim remain manual.
function lineOpen([x,z],[u,v]){
 for(let [a,b,c,d] of town.blocks){
 let r=.296,dx=u-x||1e-7,dz=v-z||1e-7,t1=(a-r-x)/dx,t2=(b+r-x)/dx,t3=(c-r-z)/dz,t4=(d+r-z)/dz;
 if(max(0,min(t1,t2),min(t3,t4))<=min(1,max(t1,t2),max(t3,t4)))return false
 }return true
}
function routeStep(a){
 let p=player;
 if(!a.path||hypot(p.x-a.px,p.z-a.pz)>.6){
 a.path=walkingRoute(a.x,a.z);a.px=p.x;a.pz=p.z;
 }
 while(a.path.length>1&&hypot(p.x-a.path[0][0],p.z-a.path[0][1])<.5)a.path.shift();
 let pt=a.path[0],total=0,from=[p.x,p.z];
 for(let next of a.path){total+=hypot(next[0]-from[0],next[1]-from[1]);from=next}
 return [pt[0],pt[1],total]
}
/* position recovery in scope.js */
function oldFallback(){
 player.x=1;player.z=-1.82
}


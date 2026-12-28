// A single activity owns the camera overlay and interaction key until finished.
// The walker remains on land throughout a cruise so a reload is always safe.
function makeProps(){
 let t=town;
 t.lights=lampChoices.map(([name,color])=>{
 let g=nodeAt(t.hands);g.visible=false;
 separate(()=>{
 cyl(0,-.112,0,.066,.068,.022,inkWood,16);cyl(0,-.09,0,.061,.083,.107,color,12);
 cyl(0,.017,0,.083,.056,.066,color,12);cyl(0,.083,0,.082,.034,.043,'#874534',13);
 for(let i=0;i<8;i++){
 let x=cos(i*PI/4),z=sin(i*PI/4);
 beam([.064*x,-.089,.064*z],[.084*x,.019,.084*z],.003,'#ffe3a6');
 beam([.084*x,.019,.084*z],[.056*x,.079,.056*z],.003,'#ffd7a6')
 }
 cyl(0,-.067,0,.067,.069,.009,'#ffe9b7',12);cyl(0,.049,0,.074,.071,.009,'#ffe9b7',12);
 ring(0,.126,0,.066,.007,inkWood,18);
 },g);
 glow(0,0,-.096,.395,color,.43,false,g);
 return g
 });
 t.rod=nodeAt(t.hands);t.rod.visible=false;
 separate(()=>{
 beam([.231,-.35,-.27],[.048,.027,.8],.009,'#533632',7);
 beam([.208,-.29,-.11],[.129,-.146,.29],.019,'#cc8833',8);rock(.201,-.246,.09,.052,.099,.075,'#bb4535');
 beam([.257,-.411,-.089],[.204,-.237,.082],.056,'#1e465a',9)
 },t.rod);
 t.bobber=separate(()=>{cyl(0,0,0,.054,.077,.17,'#fae9ab');cyl(0,.17,0,.077,.046,.146,'#ff3521');cyl(0,.31,0,.011,.009,.15,'#fff7a4')});
 t.bobber.visible=false;
 t.line=new T.Line(new T.BufferGeometry().setFromPoints([new T.Vector3(),new T.Vector3()]),new T.LineBasicMaterial({color:0xffe7ad,transparent:true,opacity:.73}));
 t.line.frustumCulled=false;t.line.visible=false;scene.add(t.line);
 let route=[[1,-27.5],[1,-34],[-3,-37],[-10,-38.6],[-14,-40],[-17,-45],[-13,-51],[-2,-56],[9,-57],[15.8,-52],[16,-44],[10,-39],[2,-35],[1,-27.5]];
 t.course=new T.CatmullRomCurve3(route.map(([x,z])=>v(x,0,z)),false,'centripetal')
}
function eventStart(kind,data={}){
 if(town.event)return;
 closeModal();stand();let t=town;
 t.event={kind,start:elapsed,age:0,...data};t.target=null;t.vx=t.vz=0;
 document.body.classList.add('doing');$('#activity').hidden=false;$('#quitAct').hidden=false;
 $('#navPoint').hidden=true;$('#reticle').hidden=true;$('#info').textContent='';$('#interaction').innerHTML='';
 zone='';t.aim=null
}
function finishEvent(){
 let t=town;if(!t?.event)return;
 if(t.kyo)return stopTea();
 let a=t.event;
 if(a.kind==='ride'){
 t.vessel.position.copy(v(1,waterY+.25,-27.5));t.vessel.rotation.y=PI;
 player.yaw=a.original;player.pitch=-.074;note(72,0,.061);
 if(a.age>=30){stamp('灯塔夜航');notifyUser('游船已靠岸，走过栈桥就是旅馆。')}
 }
 t.rod.visible=t.bobber.visible=t.line.visible=false;t.event=null;
 $('#activity').hidden=$('#quitAct').hidden=true;$('#reticle').hidden=false;
 document.body.classList.remove('doing','onboat');zone='';stopInputs();if(modal)closeModal()
}
function boatOffice(){
 talk('沿着灯塔绕一圈','南港栈桥　/　冬日游船','船会从海上鸟居下穿过，绕到灯塔的另一面。航程约 36 秒，途中可以自由转头、拍照。',[['登船出海',()=>{
 let original=player.yaw;
 eventStart('ride',{original,heading:PI});document.body.classList.add('onboat');
 player.yaw=PI;player.pitch=.019;
 breeze(1.62,.146,542);note(48,0,.104,1.72);note(55,.12,.076,1.53)
 },'strong'],['改天再来',closeModal]])
}
const catches=[['银鳞鲱鱼',19,36,430],['花斑鲽鱼',24,43,610],['青花鱼',28,45,720],['金眼岩鱼',24,39,990],['雪纹三文鱼',56,81,1250]];
function fishingDesk(){
 talk('南港海钓','栈桥尽头　/　免费借竿','看到浮标往下沉，按 E 或左键提竿。接着等指针进入金色区，收线两次。钓到的鱼可以带去夜市免费炭烤。',[['抛竿',castLine,'strong'],['查看渔获',fishPage],['先看看海',closeModal]])
}
function castLine(){
 eventStart('fish',{stage:'wait',bite:2.3+rand()*2.8,hits:0,half:.156,center:.48});
 player.yaw=PI;player.pitch=-.398;
 filteredNoise(.68,.138,1689,0,.09,'bandpass');filteredNoise(.41,.23,821,0,.65)
}
function lampWorkshop(){
 talk('在掌心留一盏光','北灯硝子店　/　吹玻璃体验','选一种颜色。等指针进到金色区域，按 E 或左键吹气。吹三次，瓶身就能定型。做好的灯可以提在手里，按 G 收起。',lampChoices.map(([name,col],i)=>['<i class="swatch" style="background:'+col+'"></i>'+name,()=>{eventStart('glass',{choice:i,hits:0,center:.55,half:.179,stage:'shape'});note(71,0,.066)}]).concat([['回到柜台',()=>shopPage(1)]]))
}
function carryLight(){
 if(town.event)return;
 let f=town.f;
 if(f.lantern==null)return notifyUser('先到北灯玻璃铺吹一盏自己的灯。');
 f.lit=!f.lit;persist();ting(0);notifyUser(f.lit?'提起了'+lampChoices[f.lantern][0]+'玻璃灯':'收起了玻璃灯',1100)
}
function eventTap(){
 let t=town,a=t.event;
 if(!a||a.age<.27||a.blocked>elapsed)return;
 if(a.kind==='ride'){finishEvent();return}
 if(a.stage==='wait'){notifyUser('先等浮标动起来……',850);return}
 if(a.stage==='bite'){a.stage='reel';a.center=.346;a.half=.18;a.blocked=elapsed+.18;note(76,0,.067);return}
 if(a.stage==='miss'){a.stage='wait';a.bite=a.age+2+rand()*2;a.hits=0;return}
 let glass=a.kind==='glass';
 if(abs(a.needle-a.center)>a.half){
 a.blocked=elapsed+.21;a.half=min(.234,a.half+.022);filteredNoise(.43,.14,640);
 a.feedback=elapsed+.66;return
 }
 a.hits++;a.blocked=elapsed+.24;a.feedback=-1;ting(a.hits-1);a.center=a.hits===1?.691:.339;a.half=glass?.147:.14;
 if(glass){
 breeze(.57,.14,843);
 if(a.hits===3){t.f.lantern=a.choice;t.f.lit=true;finishEvent();stamp('手吹玻璃灯');persist();notifyUser('做好了'+lampChoices[a.choice][0]+'玻璃灯　·　G 提起或收好',3600);chime(2)}
 }else{
 filteredNoise(.55,.23,920,0,0,'bandpass');
 if(a.hits===2){
 let f=t.f,r=rand(),idx=r<.26?0:r<.52?1:r<.745?2:r<.921?3:4;
 let [name,low,high,reward]=catches[idx],length=round(range(low,high));
 f.fish[idx]=max(length,f.fish[idx]||0);f.fishCount++;f.stock=(f.stock||0)+1;
 save.harbor.coins+=reward;finishEvent();stamp('南港海钓');persist();chime(1);
 notifyUser(name+'　'+length+' cm　·　渔获奖励 ＋'+reward+' 円　·　可带到夜市炭烤',5100)
 }}
}
function actionFrame(dt,pause){
 let t=town,a=t.event,f=t.f;
 for(let g of t.lights)g.visible=false;
 uniforms.lampTint.value.setScalar(0);
 if(a&&!pause){
 a.age+=dt;
 if(a.kind==='ride'){
 let u=clamp(a.age/36),pt=t.course.getPointAt(u),dir=t.course.getTangentAt(u);
 let yaw=atan2(dir.x,-dir.z),turn=wrap(yaw-a.heading);player.yaw=wrap(player.yaw+turn);a.heading=yaw;
 let b=t.vessel;
 b.position.x=pt.x;b.position.z=pt.z;b.rotation.y=-yaw;
 camera.position.copy(b.position);camera.position.y+=1.59-(opt.steady?b.position.y-waterY-.25:0);camera.rotation.set(player.pitch,-player.yaw,opt.steady?0:b.rotation.z,'YXZ');
 if(a.age>(a.sound||0)){a.sound=a.age+.93;filteredNoise(1.63,.081,530,sin(a.age),0,'bandpass',.33)}
 if(u>=1)finishEvent()
 }else{
 if(a.kind==='fish'){
 if(a.stage==='wait'&&a.age>a.bite){a.stage='bite';note(88,0,.118,.42);note(91,.107,.084,.42);filteredNoise(.65,.165,830)}
 if(a.stage==='bite'&&a.age>a.bite+2.28)a.stage='miss';
 let rod=t.rod;t.bobber.visible=t.line.visible=rod.visible=true;
 rod.position.copy(camera.position);rod.quaternion.copy(camera.quaternion);
 rod.rotateX(.36*(1-sm(a.age/.68))+.067*sin(elapsed*3)+.097*a.hits);
 let b=t.bobber,dist=lerp(1.62,5.47,sm(a.age/.63))-.86*a.hits;
 b.position.set(player.x+.14*sin(elapsed*1.74),waterY+.026+.052*sin(elapsed*4.1)-(a.stage==='bite'?.223+.088*sin(elapsed*24):0),-player.z+dist);
 let tip=v(.048,.027,.8).applyQuaternion(rod.quaternion).add(camera.position);
 let attr=t.line.geometry.attributes.position;attr.setXYZ(0,tip.x,tip.y,tip.z);attr.setXYZ(1,b.position.x,b.position.y+.23,b.position.z);attr.needsUpdate=true
 }
 a.needle=.5+.497*sin(a.age*(1.94+.252*a.hits));
 }}
 let shaping=a?.kind==='glass';
 if(shaping||!t.mount&&f.lit&&f.lantern!=null&&!a&&!t.food&&!modal&&!holdingFocus){
 let i=shaping?a.choice:f.lantern,g=t.lights[i],scale=shaping?1.29+a.hits*.436:1;
 g.visible=true;
 g.quaternion.copy(camera.quaternion);g.rotateY(elapsed*(shaping?1.3:.27));g.rotateZ(.064*cos(elapsed*1.35));
 g.scale.setScalar(scale);
 let fr=Math.tan(camera.fov*PI/360);
 g.position.copy(v(shaping?0:min(.41,.579*camera.aspect*fr),shaping?-.023:-.419*fr+.01*sin(t.travel*3.64),shaping?.86:.691).applyQuaternion(camera.quaternion)).add(camera.position);
 uniforms.lampPos.value.copy(g.position);uniforms.lampTint.value.set(...rgb(lampChoices[i][1]))
 }
}
function activityHud(){
 let t=town,a=t.event;if(!a)return false;
 let label='',html='',kind=a.kind;
 if(kind==='ride'){label='提前靠岸';html='<strong>灯塔巡游</strong>　'+Math.ceil(36-a.age)+' 秒　 ·　自由转头　P 拍照'}
 else if(a.stage==='miss'){html='鱼溜走了，再试一次吧。';label='重新抛竿'}
 else if(a.stage==='bite'){html='<strong>浮标动了！</strong>';label='现在提竿'}
 else if(a.stage==='wait'){html='留意海面的浮标　·　下沉时提竿'}
 else{
 let g=kind==='glass';
 label=g?'吹气':'收线';
 html='<strong>'+(g?'吹制玻璃　'+a.hits+' / 3':'收线　'+a.hits+' / 2')+'</strong>　'+(a.feedback>elapsed?'差一点，再试一次':'等指针进入金色区域')+'<div class="gauge"><i style="left:'+((a.center-a.half)*100)+'%;width:'+a.half*200+'%"></i><b style="left:'+a.needle*100+'%"></b></div>'
 }
 $('#activity').innerHTML=html;
 hint('active'+kind+label,'',label?[[label+'　 E',interact]]:[]);
 return true
}
function musicGame(){
 let seq=[0,2,1,2,0],progress=0;
 function listen(){musTime=clock+3.65;seq.forEach((x,i)=>note([74,78,81][x],i*.43,.094,1.63))}
 function page(msg){
 let keys=['雪　·　低','风　·　中','月　·　高'];
 let opts=keys.map((s,i)=>[s,()=>{
 note([74,78,81][i],0,.129,1.07);
 let right=seq[progress]===i;progress=right?progress+1:0;
 if(progress===5){
 let first=!town.f.flags.includes('星钟乐师');if(first)save.harbor.coins+=800;
 stamp('星钟乐师');closeModal();playBox('moon');notifyUser(first?'八音盒响了　·　乐师谢礼 ＋800 円':'又听见了月色圆舞曲');return
 }
 page(right?'对了，接着弹。':'刚才弹错了，从头再来。')
 }]);
 talk('五个音的冬天','星钟堂　/　手摇八音盒',msg+'<br>乐谱　'+seq.map((n,i)=>i<progress?'✓':keys[n][0]).join('　'),opts.concat([['再听一次',listen],['先不弹了',closeModal]]))
 }
 listen();page('按照乐谱敲响三个音片。')
}
$('#quitAct').onclick=finishEvent;


const kTimes=[
 ['夕照','16:54','#514276','#ffb171','#cc8e84','#655b72','#fff0a8',.03,[-.26,.31,-1]],
 ['朝雾','08:10','#628aa5','#ffe4b0','#c6bca4','#4b817f','#fffadd',0,[-.72,.39,-.68]],
 ['灯夜','19:20','#111439','#c46557','#514262','#262843','#ffeaba',1,[-.18,.562,-.72]]
];
function kyotoLight(){
 let f=town.f;
 panel('bag','京都的光','KYOTO　 /　 二月','挑一个时辰散步。竹林的早晨、东山的夕照和入夜后的河水，各有不同的颜色。',kTimes.map(([label,time],i)=>[label+'　'+time+(f.sun===i?'　✓':''),()=>{f.sun=i;closeModal();persist();note(83,0,.069)}]).concat([['继续散步',closeModal]]))
}
function kyotoFrame(dt,speaking){
 elapsed+=dt;let p=player,t=town,h=t.f;
 if(!speaking)moveTown(dt);
 let room=kInside(p.x,p.z);
 if(room!==t.room){t.room=room;if(room>=0){note(88,0,.068,1.41);note(85,.17,.061,1.71)}}
 for(let f of updates)f(elapsed,dt);
 let a=kTimes[h.sun],u=uniforms,k=elapsed<.001?1:expEase(1.23,dt);
 u.nightMix.value=lerp(u.nightMix.value,a[7],k);u.day.value=lerp(u.day.value,[.68,.87,.31][h.sun],k);
 for(let [i,c] of ['zen','hor','haze','ocean','sun'].entries()){
 let v=u[c].value,q=rgb(a[i+2]);v.x=lerp(v.x,q[0],k);v.y=lerp(v.y,q[1],k);v.z=lerp(v.z,q[2],k)
 }
 let d=u.dir.value;d.x=lerp(d.x,a[8][0],k);d.y=lerp(d.y,a[8][1],k);d.z=lerp(d.z,a[8][2],k);d.normalize();
 scene.fog.color.fromArray(u.haze.value.toArray());D.time=a[1];
 t.zoom=lerp(t.zoom,+holdingFocus,expEase(14,dt));t.sit=lerp(t.sit,+!!t.seat,expEase(8,dt));
 let lift=kHeight(p.x,p.z);
 t.feet=lerp(t.feet,lift,dt?expEase(33,dt):1);
 let eye=1.615+t.feet+(opt.steady?0:.018*t.bob*sin(t.travel*7.28))-.48*t.sit;
 camera.position.copy(v(p.x,eye,p.z));
 if(t.seat){camera.position.x=lerp(p.x,t.seat.x,t.sit);camera.position.z=-lerp(p.z,t.seat.z,t.sit)}
 camera.rotation.set(p.pitch,-p.yaw,0,'YXZ');
 camera.fov=max(innerWidth<innerHeight?75:49,opt.fov)-t.zoom*23;
 dialogFraming(dt,speaking);camera.updateProjectionMatrix();
 if(t.food)mealMotion();if(t.event)teaMove();
 uniforms.brush.value=lerp(uniforms.brush.value,[room>=0?.068:.247,.95,0][styleMode],expEase(4,dt));
 score(clock,false);
 if(elapsed>(t.env||0)){
 t.env=elapsed+2.1;
 if(p.x<-15){filteredNoise(2.7,.131,2600,.36,.08,'bandpass',.34);if(rand()<.29)note(87,0,.024,1.65)}
 else if(abs(p.x+9)<7)filteredNoise(2.67,.144,753,-.27,.13,'bandpass',.41)
 }
 render3D(elapsed);if(!speaking)kyotoHud()
}
function kyotoHud(){
 let t=town,p=player,h=t.f,f=kTimes[h.sun];
 let place=t.room>=0?kStores[t.room].name:p.x<-23.48?'朱门小径':p.x<-12.89?'岚山竹林':p.x<-5.04?(abs(p.z-20)<3?'渡月桥':'鸭川'):p.x<.6?'鸭川河畔':p.z>=30?(p.x<13?'东山五重塔':'八坂小社'):p.z>=18?'二年坂 · 三年坂':p.x>18?'锦市小巷':p.z>6?'祇园':'东山';
 $('#meta').textContent='KYOTO　 /　 '+f[0]+'　·　'+f[1];
 if($('#place').textContent!==place)$('#place').textContent=place;
 let s=h.coins.toLocaleString('en-US')+' 円　 /　朱印 '+h.marks.length+'⁄8';
 if($('#local').textContent!==s)$('#local').textContent=s;
 if(t.event)return;
 let best=null,bestScore=-1;
 if(t.seat&&!t.food){best={name:'点餐或起身',act:()=>kStore(t.room)}}
 else if(!t.food)for(let a of t.spots){
 if(a.room!==t.room)continue;
 let dx=a.x-p.x,dz=a.z-p.z,d=hypot(dx,dz),yaw=abs(wrap(atan2(dx,dz)-p.yaw)),dy=abs(atan2(a.y-1.6,d)-p.pitch);
 if(d>a.range||yaw>(d<.95?1.18:.826)||dy>1.25)continue;
 let v=3-yaw*1.86-dy*1.04-d*.291;if(v>bestScore){best=a;bestScore=v}
 }
 t.target=best;
 $('#reticle').hidden=!!t.food;$('#reticle').classList.toggle('hit',!!best);
 let q=kStores.find(q=>abs(q.x-p.x)<3.2&&abs(q.z-p.z)<2.88);
 let msg=best||t.food?'':t.room>=0?'走近柜台，或看看架上的小物':q?'走进'+q.name:elapsed<12?'石阶尽头是五重塔　·　按 J 看集印册，按 M 看地图':'';
 hint('kyoto'+(best?.name||''),msg,best?[[best.name+'　 E',interact]]:[]);
 let pin=$('#navPoint');pin.hidden=!t.aim;
 if(t.aim){
 let {x,z,name}=t.aim,[nx,nz,meters]=routeStep(t.aim),delta=wrap(atan2(nx-p.x,nz-p.z)-p.yaw);
 if(hypot(p.x-x,p.z-z)<1.56){t.aim=null;pin.hidden=true;notifyUser('到了 · '+name)}
 else{pin.innerHTML='<b style="transform:rotate('+delta.toFixed(2)+'rad)">↑</b> '+name+'　'+Math.ceil(meters)+' m'}
 }
}
const kMarks=[
 ['茶','亲手点一碗抹茶',0],['版','叠印一幅版画',1],['铃','挑一枚风铃',3],['水','写心愿，放河灯',6],
 ['塔','上东山，收一枚印',4],['愿','在小社摇铃',5],['竹','敲响三支竹管',8],['签','穿朱门，抽签',9]
];
function markK(id){
 let h=town.f;if(h.marks.includes(id))return false;
 h.marks.push(id);h.coins+=300;persist();ting(id%3);notifyUser('朱印「'+kMarks[id][0]+'」　＋300 円　 /　 '+h.marks.length+' 枚',2900);
 if(h.marks.length===8)chime(3);
 return true
}
function goK(i){
 let [x,z,n]=kDest[i];guideTo(x,z,n)
}
function kyotoBook(bag=false){
 let h=town.f;
 let opts=[[bag?'集印册':'随身小物',()=>kyotoBook(!bag)],['京都散步图',kyotoMap],['换个时辰',kyotoLight],['继续漫游',closeModal]];
 if(bag){
 for(let n of h.bells)opts.push(['听 · '+kStores[3].menu[n][0],()=>kRing(n)]);
 for(let i of h.prints)opts.push(['收藏 · '+kStores[1].menu[i][0],()=>pressPage(i,3)]);
 panel('bag','随身小物','京都　 /　 '+h.coins+' 円',h.fortune||'去朱门尽头抽一支签。',opts,'<dl><dt>尝过</dt><dd>'+(h.sweets.join('、')||'去茶寮坐一坐')+'</dd><dt>相识</dt><dd>'+(h.friends.join('、')||'路上总会相遇')+'</dd><dt>心愿</dt><dd>'+(h.wish||'写在河灯上')+'</dd></dl>');
 return
 }
 if(h.marks.length===8)opts.unshift(['领取八印纪念画',()=>pressPage(3,3)]);
 panel('passport','京都集印册','KYOTO　 /　 '+h.marks.length+' 枚朱印　·　全八枚可领取纪念画','点选一行，在街上跟着箭头走。',opts,
 '<div class="stampRows">'+kMarks.map(([m,desc,n],i)=>'<button class="'+(h.marks.includes(i)?'sealedF':'')+'"><i>'+m+'</i><span>'+kDest[n][2]+'<small>'+desc+'</small></span></button>').join('')+'</div>');
 $$('.stampRows button').forEach((b,i)=>b.onclick=()=>goK(kMarks[i][2]))
}
function kyotoMap(){
 let ux=x=>230+7.37*x,uy=z=>466-8.55*z;
 let svg='<svg viewBox="0 0 442 578" role="img" aria-label="京都散步图"><rect width="442" height="578" fill="#efe1c6"/><rect width="132" height="578" fill="#c1c6a2"/><rect x="135" width="57" height="578" fill="#71a4ae"/><path d="M21 29H430V191H210V70H23Z" fill="#c8cba8"/>';
 for(let z of kBridges)svg+='<rect x="130" y="'+(uy(z)-12)+'" width="68" height="24" fill="#ac6745"/>';
 for(let x of [39,96,288])svg+='<path d="M'+x+' 94v442" stroke="#fff8e5" stroke-width="22"/>';
 for(let [i,[x,z,name]] of kDest.entries()){
 let w=[8,9].includes(i)?65:81;
 let X=ux(x)+([0,2].includes(i)?-30:[1,3].includes(i)?32:i===6?19:0),Y=uy(z);
 svg+='<g data-point="'+i+'"><rect x="'+(X-w/2)+'" y="'+(Y-17)+'" width="'+w+'" height="34" rx="3" fill="'+(i>6&&i<10?'#415d4d':'#784434')+'"/><text x="'+X+'" y="'+(Y+5)+'" font-size="13" fill="#fff2c9">'+name+'</text></g>'
 }
 if(town.aim){
 let route=[[player.x,player.z],...walkingRoute(town.aim.x,town.aim.z)];
 svg+='<polyline points="'+route.map(([x,z])=>ux(x)+','+uy(z)).join(' ')+'" fill="none" stroke="#184e89" stroke-width="3" stroke-dasharray="4 3"/>'
 }
 svg+='<g transform="translate('+ux(player.x)+' '+uy(player.z)+') rotate('+player.yaw*180/PI+')"><circle r="13" fill="white"/><path d="M0 -12L8 8L0 4L-8 8Z" fill="#1b5882"/></g></svg>';
 panel('atlas','京都散步图','KYOTO　 /　 东山与岚山','蓝箭头是你。地图按游玩的距离缩绘，选择去处即可指路。',kDest.map(([x,z,name],i)=>[name,()=>goK(i)]).concat([[town.aim?'清除标记':'继续漫游',()=>{town.aim=null;closeModal()}],['集印册',()=>kyotoBook()]]),'<div class="atlasArt">'+svg+'</div>');
 $$('#townPage [data-point]').forEach((g,i)=>g.onclick=()=>goK(i))
}
function kChat(i){
 let [name,role,,,,line,where]=kyotoLocals[i],h=town.f;
 if(!h.friends.includes(name)){h.friends.push(name);persist()}
 talk(name,role,line,[['标记 · '+where,()=>goK(kDest.findIndex(d=>d[2]===where))],['问路',kyotoMap],['回头见',closeModal]])
}
function kStore(i){
 if(i<0)return stand();
 let q=kStores[i],h=town.f;
 let opts=q.menu.map(([name,cost,id],j)=>[name+'<em>'+(cost?cost+' 円':'体验')+'</em>',()=>kItem(i,j)]);
 if(i===0)opts.unshift(['拿起茶筅，自己点茶',startTea,'strong']);
 if(town.seat)opts.push(['起身',()=>{stand();closeModal()}]);
 opts.push(['慢慢看',closeModal]);
 talk(q.name,q.host+'　 /　 '+h.coins+' 円',['点茶最有意思的是最后几下。茶筅提起来，泡沫像一朵很轻的云。','一块版只印一种颜色。你选张画，我把纸铺开。','趁果子还软，尝一块吧。若想歇一会儿，靠窗的位子还空着。','挑一枚喜欢的风铃。放进随身小物里，走到哪里都能再听。'][i],opts);
 town.focus={x:q.x-5.63*q.s,z:q.z,y:1.486}
}
function kRing(i){let n=[66,83,78][i];for(let j=0;j<3;j++)note(n+[0,7,4][j],.139*j,.099,2.3+i*.6)}
function kItem(i,j){
 if(i===1)return pressPage(j,0);
 let h=town.f,q=kStores[i],[name,cost,id,desc]=q.menu[j];
 let opts=[];
 if(i===3)opts.push(['轻轻摇响',()=>kRing(j)]);
 if(i!==3||!h.bells.includes(j))opts.push([(i===3?'带走它':'尝一尝')+'　'+cost+' 円',()=>{
 if(h.coins<cost){notifyUser('零钱不够了。去东山盖印或找小社领茶钱。');return}
 h.coins-=cost;closeModal();
 if(i===3){h.bells.push(j);kRing(j);markK(2)}
 else{if(!h.sweets.includes(name))h.sweets.push(name);serve(id,name,desc)}
 persist()
 },'strong']);
 opts.push(['看看别的',()=>kStore(i)],['收起',closeModal]);
 talk(name,q.jp+'　/　'+h.coins+' 円',desc,opts);showSample(id)
}
function kSouvenir(id,x,y,z,k){
 let j=+id.at(-1);
 if(id.startsWith('print')){
 let c=['#b74529','#507b65','#bb5c79'][j];
 box(x,y+.114*k,z,.028*k,.237*k,.305*k,'#6e3d23');
 box(x,y+.119*k,z,.036*k,.207*k,.264*k,'#ffe4ae');
 box(x,y+.117*k,z,.043*k,.067*k,.208*k,c);
 for(let s of [-1,1])beam([x,y+.018*k,z+s*.168*k],[x,y+.234*k,z+s*.168*k],.016*k,inkWood)
 }else{
 let c=['#ac8c4c','#eb5575','#336d9a'][j];
 cyl(x,y,z,.116*k,.124*k,.028*k,inkWood);
 cyl(x,y+.128*k,z,.119*k,.064*k,.097*k,c,15);
 cyl(x,y+.225*k,z,.066*k,.023*k,.051*k,c,15);
 cyl(x,y+.119*k,z,.121*k,.121*k,.016*k,'#ffc769',15);
 box(x,y+.076*k,z,.048*k,.097*k,.035*k,'#eaa342');
 ring(x,y+.281*k,z,.034*k,.009*k,inkWood,13)
 }
}
function startTea(){
 eventStart('tea',{count:0,whisk:0});
 let a=town.event,g=a.g=nodeAt(town.hands);
 separate(()=>{
 cyl(0,0,0,.107,.161,.13,'#403331',21);cyl(0,.13,0,.161,.16,.016,'#d0bf9c',21);cyl(0,.147,0,.152,.152,.002,'#65882f',28)
 },g);
 a.whisk=nodeAt(g,0,.151,0);
 separate(()=>{
 cyl(0,.099,0,.022,.021,.183,'#d8a45c',12);cyl(0,.109,0,.023,.023,.023,inkWood);
 for(let n=0;n<16;n++)beam([.051*sin(n*.393),0,.051*cos(n*.393)],[.017*sin(n*.393),.116,.017*cos(n*.393)],.0032,'#ffdc89',5)
 },a.whisk);
 a.foam=Array.from({length:54},()=>{let n=rand()*tau,r=rand()*.135;return separate(()=>rock(r*cos(n),.151,r*sin(n),.014,.009,.011,'#d2df80'),g)});
 a.last=-1;teaMove()
}
function teaStroke(){
 let a=town.event;if(!a||a.kind!=='tea'||elapsed-a.last<.131)return;
 a.last=elapsed;a.count++;filteredNoise(.23,.1,1160,a.count%2?.23:-.23,0,'bandpass');
 if(a.count>=9){stopTea();if(!town.f.sweets.includes('手点抹茶'))town.f.sweets.push('手点抹茶');markK(0);serve('matcha','一碗抹茶','最后一口带着淡淡的栗香。')}
}
function teaMove(){
 let a=town.event;
 a.g.quaternion.copy(camera.quaternion);a.g.position.copy(v(0,-.197,.631).applyQuaternion(camera.quaternion)).add(camera.position);a.g.rotateX(.492);
 a.whisk.position.x=.071*(a.count%2?1:-1)*sm((elapsed-a.last)*6);
 a.whisk.rotation.z=-.186+.41*sin((elapsed-a.last)*20)*Math.exp(-5*(elapsed-a.last));
 a.foam.forEach((o,i)=>o.visible=i<a.count*6);
 $('#activity').innerHTML='<strong>点茶　'+a.count+' / 9</strong>　连续轻按 E 或左键打出细沫';
 hint('tea','',[['拂茶　 E',teaStroke]])
}
function stopTea(){
 let t=town,g=t.event.g;g.traverse(o=>o.geometry?.dispose());t.hands.remove(g);t.event=null;
 $('#activity').hidden=$('#quitAct').hidden=true;$('#reticle').hidden=false;document.body.classList.remove('doing');zone='';stopInputs()
}

function kyotoSnack(savory){
 let h=town.f,n=savory?'酱汁章鱼烧':'梅色大福',id=savory?'tako':'berry';
 talk('锦市小摊','热食与点心　 /　 350 円','现做的，尝一份再走吧。',[[n+'　350 円',()=>{if(h.coins<350)return notifyUser('零钱不足');h.coins-=350;if(!h.sweets.includes(n))h.sweets.push(n);persist();closeModal();serve(id,n,'热乎乎的，刚好暖手。')},'strong'],['再走走',closeModal]]);showSample(id)
}
function kyotoStation(){
 talk('京都站','南北之间','从这里可以回到小樽，也可以继续十六日旅程。两座城各自记住你上次停下的地方。',[
 ['去小樽',()=>enter(-1,false,true),'strong'],['十六日旅程',()=>enter(save.last,false,true)],['继续逛京都',closeModal]])
}
function riverWish(){
 let lines=['愿此刻过得慢一点。','愿有一天同你一起看这条河。','愿下一段路也有好天气。'];
 talk('一盏河灯','鸭川　/　水边','选一句心愿，让它沿河漂下去。',lines.map((s,i)=>[s,()=>{
 let t=town,o=t.river.shift();o.z=player.z+.882;o.x=-7.91;t.river.push(o);t.f.wish=s;closeModal();player.yaw=-1.186;player.pitch=-.331;
 markK(3);persist();note(81,.45,.088)
 }]).concat([['先不放',closeModal]]))
}
function towerMark(){
 talk('东山的朱印','五重塔　 /　石阶尽头','这里能看到刚走过的街道。等风吹过屋檐，塔上的铃就会响。',[
 ['在集印册里盖章',()=>{closeModal();markK(4);player.yaw=PI;player.pitch=-.154;chime(1)}],['继续看看',closeModal]])
}
function shrines(){
 talk('八坂小社','檐下的铃　/　东山','垂下来的麻绳握起来有一点扎手。',[
 ['拉响铃铛',()=>{closeModal();town.bellAt=elapsed;markK(5);[54,67,78,85].forEach((n,i)=>note(n,i*.081,.117,6.9))},'strong'],
 ['打扫石阶，领取茶钱',()=>{town.f.coins+=660;persist();closeModal();notifyUser('扫去石阶上的落花　＋660 円')}],['离开',closeModal]])
}
function fortuneSlip(){
 let h=town.f;
 let phrase=pick(['中吉　等待的信会来，留意西边的风。','大吉　今天绕远的路，正好通向花开处。','小吉　走得慢些，回头能看见好风景。','吉　有茶有点心，远方的人也平安。']);
 talk('朱门下的签筒','山道　 /　今朝的运势',h.fortune||'摇一摇，竹筒里的签发出很轻的碰撞声。',[
 ['摇签',()=>{h.fortune=phrase;markK(7);persist();filteredNoise(.56,.112,1618);talk('今日的签','京都　/　御神签',phrase,[['收进随身小物',closeModal]])}],['收起',closeModal]])
}
function windBamboo(){
 let k=0;
 function step(){
 let opts=['长竹　·　低','中竹　·　中','短竹　·　高'].map((n,i)=>[n,()=>{
 note([55,62,67][i],0,.121,.954);k=i===k?k+1:i===0?1:0;
 if(k===3){closeModal();markK(6);[79,74,67,74,78,79].forEach((n,i)=>note(n,.41+i*.222,.06,2.33));return}
 step()
 }]);
 talk('风过竹梢','岚山　 /　听见竹林','从低到高敲响竹管。<br>'+[0,1,2].map(i=>i<k?'◆':'◇').join('　'),opts.concat([['离开竹林',closeModal]]))
 }step()
}
// The three separations are drawn directly in the player's browser at print resolution.
function pressPage(i,level){
 let name=['东山暮色','竹间月','河畔春讯','京洛八景'][i],h=town.f;
 let next=()=>{if(level===2){if(!h.prints.includes(i))h.prints.push(i);markK(1);persist()}filteredNoise(.427,.092,817);pressPage(i,level+1)};
 panel('bag',name,'花见版画铺　 /　 '+level+' 道色版','',level<3?[[['刷上天色','套印山影','压下最后一版'][level],next],['放下纸张',closeModal]]:[['保存明信片',()=>{let a=document.createElement('a');a.href=$('#printArt').toDataURL();a.download='雪渡-京都-'+name+'.png';a.click()}],['收好',closeModal]],'<canvas id="printArt" width="1540" height="966"></canvas>');
 let c=$('#printArt').getContext('2d');c.fillStyle='#fcf1d8';c.fillRect(0,0,1540,966);
 let randSeed=71;let randP=()=>{randSeed=(randSeed*48271)%2147483647;return randSeed/2147483647};
 let ink='#25323b',plumc='#ad3e30';
 function poly(p,color){c.fillStyle=color;c.beginPath();p.forEach(([x,y])=>c.lineTo(x,y));c.closePath();c.fill()}
 function dot(x,y,r,color){c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,tau);c.fill()}
 c.save();c.beginPath();c.rect(59,52,1422,777);c.clip();
 if(level>0){
 let g=c.createLinearGradient(0,33,0,819);g.addColorStop(0,['#425276','#1a4851','#d17d72','#162f4b'][i]);g.addColorStop(1,['#ffb071','#9ba88a','#f8bf7d','#ee7338'][i]);c.fillStyle=g;c.fillRect(0,0,1540,888);dot(1006,293,138,'#ffe1a6');
 }
 if(level>1){
 for(let j=0;j<4;j++){
 let p=[[0,966]];for(let x=0;x<1596;x+=21)p.push([x,436+80*j+sin(x*.006+j*9)*81+cos(x*.019+j)*22+randP()*19]);
 poly([...p,[1540,966]],['#55545b77','#46435595','#343545bd','#272b39'][j])
 }}
 if(level===3){
 if(i===0||i===3){
 c.fillStyle=ink;c.fillRect(584,136,8,671);for(let j=0;j<6;j++)dot(588,185+j*12,11,ink);
 for(let j=0;j<5;j++){
 let y=259+j*85,w=130+j*27;c.fillStyle=ink;c.fillRect(514-j*5,y+50,145+j*10,90);
 poly([[588,y],[588+w*.68,y+63],[588+w,y+43],[588+w*.8,y+88],[588-w*.8,y+88],[588-w,y+43],[588-w*.68,y+63]],ink);
 for(let u=-2;u<=2;u++){c.fillStyle='#ffb45f';c.fillRect(582+u*29,y+88,10,8)}
 }}
 if(i===1||i===3)for(let j=0;j<10;j++){
 let x=(j%2?1281:26)+randP()*284,w=randP()*54+17;
 poly([[x,856],[x+w,856],[x+w+81,0],[x+81,0]],ink);
 for(let k=0;k<9;k++){let u=x+82-k*9,y=k*97;poly([[u-4,y],[u+w+6,y],[u+w+5,y+6],[u-5,y+6]],'#47503f');
 for(let m=0;m<5;m++){let t=(j%2?-1:1)*randP()*183;poly([[u,y],[u+t*.68,y-29],[u+t,y+53]],ink)}}
 }
 if(i===2||i===3){
 c.fillStyle='#526e71';c.fillRect(0,681,1540,168);
 for(let j=0;j<116;j++){c.fillStyle='#ffd79677';c.fillRect(759+randP()*403,684+randP()*171,randP()*73,2.5)}
 for(let j=0;j<21;j++){let x=75+j*66,y=688+(.018*(x-743))**2*.44;c.fillStyle=ink;c.fillRect(x,y-69,9,177);c.fillRect(x,y-51,70,9);c.fillRect(x,y+6,70,22)}
 }
 if(i!==1)for(let j=0;j<94;j++){
 let u=randP()*507,v=53+.39*u+randP()*106-46;
 dot(u,v,randP()*21+4,j%4?'#df775a':'#ffb390');dot(1550-u*.807,v+19,randP()*18+4,j%3?'#c95a54':'#f9a57a')
 }}
 for(let j=0;j<48091;j++){c.fillStyle=j%2?'#17163118':'#ffffda1c';c.fillRect(randP()*1540,randP()*860,1.77,1.52)}
 c.restore();c.fillStyle=ink;c.font='bold 44px SimSun';c.fillText(name.split('').join(' '),63,910);
 c.font='25px Georgia';c.fillText('K Y O T O      /      2 0 2 7 . 0 2',984,904);
 if(level===3){c.fillStyle=plumc;c.fillRect(1382,852,99,79);c.fillStyle='#fff4e1';c.font='bold 33px SimSun';c.fillText('雪渡',1398,902)}
}


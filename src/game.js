const icons={
mute:'M3 9h4l5-4v14l-5-4H3z M16 10l5 5m0-5-5 5',
volume:'M3 9h4l5-4v14l-5-4H3z M16 8q4 4 0 8 M19 5q7 7 0 14',
home:'M3 11l9-8 9 8M5 10v10h5v-6h4v6h5V10',
book:'M12 6q-4-3-10-2v15q6-1 10 2 4-3 10-2V4q-6-1-10 2v15',
walk:'M9 6l4-1 3 5 5 1 M13 5l-3 8 5 3 1 6M10 13l-3 6-4 1M9 6l-4 5 M15 1a1 1 0 1 1-.01 0',
pause:'M8 5v14M16 5v14',
full:'M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5',
close:'M5 5l14 14M19 5 5 19',
help:'M8 8a4 4 0 1 1 6 3.45Q12 13 12 15M12 18v1',
camera:'M3 7h4l2-3h6l2 3h4v13H3zM16.5 13a4.5 4.5 0 1 1-9 0 4.5 4.5 0 0 1 9 0',
paint:'M12 3A9 9 0 1 0 12 21c5 0-2-6 4-6 7 0 6-12-4-12z M7 11v.5M10 7v.5M15 8v.5M17 11v.5'};
function icon(el,key){el.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+icons[key]+'"/></svg>';if(el.title)el.setAttribute('aria-label',el.title)}
$$('[data-icon]').forEach(b=>icon(b,b.dataset.icon));
const storage='snowcrossing.2027.v2';
let save={last:0,visited:[],started:false},playing=false,modal='',busy=false,player={},autoWalk=false,keys={},solved=false,reveal=0,elapsed=0,clock=0,frameTime=0,styleMode=0,targetX,angles=[],turns=[],combo=[],progress=0,flashKey=-1,flashUntil=0,selected=0,fromEnd=false,moveTo=null,touch={x:0,y:0},pointer=null,joyID=null,initialMusic=true,msgHandle,zone='none',hintText='',toEnding=false,match=0,running=0,photoMode=false;
try{save={...save,...JSON.parse(localStorage.getItem(storage))}}catch{}
function persist(){try{localStorage.setItem(storage,JSON.stringify(save))}catch{}}
function coverText(){$('#start span').textContent=save.started?'继续旅程':'开始旅程'}
coverText();
function notifyUser(s,d=2100){let x=$('#toast');x.textContent=s;x.style.opacity=1;clearTimeout(msgHandle);msgHandle=setTimeout(()=>x.style.opacity=0,d)}
function openingSnow(){
 let C=$('#snow'),c=C.getContext('2d'),dots=Array.from({length:180},()=>[Math.random(),Math.random(),Math.random()]),start=performance.now();
 function draw(now){
 if(!playing&&!document.hidden&&!modal){
 if(C.width!==innerWidth||C.height!==innerHeight){C.width=innerWidth;C.height=innerHeight}
 let t=(now-start)*.001;c.clearRect(0,0,C.width,C.height);
 for(let [x,y,k] of dots){
 c.fillStyle='rgba(247,248,255,'+(.24+k*.54)+')';c.beginPath();
 c.arc(((x+.009*t+.012*sin(t*.69+y*72)+1)%1)*C.width,((y+(.016+k*.029)*t)%1)*C.height,.45+k**3*1.83,0,tau);c.fill()
 }}
 requestAnimationFrame(draw)
 }requestAnimationFrame(draw)
}
openingSnow();
function toggleAuto(b){
 autoWalk=b;moveTo=null;$('#auto').classList.toggle('on',b);$('#auto span:last-child').textContent=b?'暂停':'随行';icon($('#auto span:first-child'),b?'pause':'walk')
}
function stopInputs(){keys={};pointer=null;touch.x=touch.y=0;joyID=null;moveTo=null;$('#stick b').style.transform='none';toggleAuto(false)}
function show(name){
 stopInputs();$('#toast').style.opacity=0;modal=name;$('#dialog').hidden=!name;
 for(let el of ['album','instructions','card','ending'])$('#'+el).hidden=el!==name;
 $('#sheet').scrollTop=0;
 if(name)document.activeElement?.blur()
}
function book(){
 let total=save.visited.length;
 $('#count').textContent='已收集  '+total+' / 16';
 $('#entries').innerHTML=days.map((d,i)=>'<button data-day="'+i+'" class="'+(playing&&i===index?'here':'')+'"><span>'+d.date+'</span><div>'+d.name+'<i>'+d.title+'</i></div>'+(save.visited.includes(i)?'<b class="sealed">印</b>':'<b>前往</b>')+'</button>').join('');
 $$('#entries button').forEach((b,i)=>b.onclick=()=>{if(save.visited.includes(i))card(i,false);else enter(i)});show('album')
}
function memory(el,i){
 el.innerHTML='';let img=new Image();img.alt=days[i].name+' · 写实风格创作';img.src=pictures[floor(i/4)];
 img.style.left=i%2?'-100.6%':'-.34%';img.style.top=i%4>1?'-100.6%':'-.34%';el.appendChild(img)
}
function card(i,fresh){
 selected=i;fromEnd=fresh;let d=days[i];
 memory($('#card .memory'),i);
 $('#postdate').textContent='2027 . 02 . '+(13+i)+'　/　'+d.name;
 $('#chapter').textContent=d.title;$('#prose').textContent=d.note;$('#itinerary').textContent=d.route;
 $('#stamp').innerHTML=(d.north?'北海道':['京都','京都','京都','伊根','大阪','神户','大阪','难波','关西'][i-7])+'<i>27.'+d.date+'</i>';
 $('#next').textContent=fresh?(i===15?'旅途终章　→':'下一站 · '+days[i+1].name+'　→'):'再走一次　→';
 show('card')
}
function ending(){
 let c=$('#collage');c.innerHTML='';
 days.forEach((d,i)=>{let el=document.createElement('div');el.className='memory';if(save.visited.includes(i))memory(el,i);else{el.style.cssText='display:grid;place-items:center;background:#ddd6c9;color:#836a54';el.textContent=d.date}c.appendChild(el)});
 $('#finishline').textContent=save.visited.length===16?'十六天的风景都在这里了。愿真正出发那天，雪也下得这样轻。':'带回了 '+save.visited.length+' 张纪念照。还有一些日子，留在手记里等你。';
 show('ending');chime(3)
}
function closeModal(){if(modal==='card'&&!fromEnd)book();else{show('');if(playing&&player.z>=38.6)player.z=37.9}}
function cover(){
 show('');stopInputs();playing=false;$('#cover').hidden=false;$('#game').hidden=true;coverText();
 for(let el of ['home','book','mode','photo'])$('#'+el).hidden=true;
 destroy();scene=null;D=null
}
function enter(i){
 if(busy)return;
 busy=true;show('');stopInputs();$('#veil').classList.add('up');$('#toast').style.opacity=0;
 if(initialMusic){setMusic(true);initialMusic=false}
 setTimeout(()=>{
 try{
 if(!renderer)init3D();
 index=i;D=days[i];elapsed=0;running=0;reveal=-9;solved=D.puzzle==='free';zone='';player={x:0,z:-2,yaw:i===0?.32:0,pitch:i===0?.047:.015};
 targetX=[1.61,-1.55,1.2,-1.7,1.75][[0,6,8,12,15].indexOf(i)]||1.63;turns=[[1,0,-1],[-1,1,1],[1,-1,1],[1,1,-1]][[2,5,10,13].indexOf(i)]||[0,0,0];angles=turns.slice();
 combo=i===1?[0,2,1]:i===9?[1,0,2,1]:[2,0,1,2,1];progress=0;flashKey=-1;match=0;styleMode=0;
 makeScene();prepareMoment();$('#meta').textContent='DAY '+String(i+1).padStart(2,'0')+'　 /　 '+D.date+'　·　'+D.time;
 $('#place').textContent=D.name;$('#local').textContent=D.jp;
 $('#desktopHint').textContent=i===0?'WASD 行走　拖动环顾':'空格 随行　P 拍照';
 $('#cover').hidden=true;$('#game').hidden=false;
 for(let el of ['home','book','mode','photo'])$('#'+el).hidden=false;
 playing=true;save.last=i;save.started=true;persist();musTime=clock+2;melody=0;lookUntil=0;
 uniforms.brush.value=0;stepFrame(0);note(69,0,.073);note(76,.23,.061);
 }catch(e){console.error(e);cover();notifyUser('场景未能加载，请使用开启硬件加速的 Chrome 或 Edge 浏览器。',8800)}
 requestAnimationFrame(()=>{$('#veil').classList.remove('up');busy=false});
 },485)
}
function arrive(){
 if(modal||!playing)return;
 if(!save.visited.includes(index))save.visited.push(index);save.last=index===15?0:index+1;persist();
 chime();card(index,true)
}
function unlock(){
 if(solved)return;
 solved=true;reveal=elapsed;zone='';chime(index%4);player.z=min(player.z,15.35)
}
function turn(i){
 if(solved||D.puzzle!=='rotate')return;
 turns[i]=turns[i]===0?(i===1?-1:1):0;note([57,62,69][i]);zone='';
 if(turns.every(a=>a===0))unlock()
}
const notes=['宫','角','徵'];
function strike(i){
 if(solved||D.puzzle!=='music')return;
 note([62,66,69][i],0,.24);flashKey=i;flashUntil=elapsed+.33;
 if(combo[progress]===i){progress++;if(progress===combo.length)unlock()}
 else{progress=0;notifyUser('再试一次，从第一个音开始',1300)}
 zone=''
}
function hint(z,text,buttons=[]){
 if(zone===z&&hintText===text)return;
 hintText=text;zone=z;$('#info').textContent=text;
 let ui=$('#interaction');ui.innerHTML='';
 for(let [str,fn,cl] of buttons){let b=document.createElement('button');b.className=cl||'';b.textContent=str;b.onclick=()=>{b.blur();fn()};ui.appendChild(b)}
}
function updateUI(dt){
 let p=player,z=p.z,now=elapsed;
 if(!autoWalk&&experience&&z>.04&&z<11.4){
 let option=!experience.seen?moments[index][0]:index===4?'起身':index===13?'回到地面':null;
 if(option){hint('moment'+option,experience.seen?'':D.line,[[option+'　E',setMoment]]);return}
 if(now-actionTime<4){hint('watch','');return}
 }
 if(!solved&&z>=11.4){
 if(autoWalk){hint('guided','纸鹤正在为你接通前路');return}
 if(D.puzzle==='fold'){
 let off=targetX-p.x,correct=abs(off)<.24&&z>14.2;
 let onAngle=abs(wrap(p.yaw-atan2(D.offset-p.x,37-z)))<.53&&abs(p.pitch-.23)<.49;
 match=correct&&onAngle?match+dt:0;
 if(match>.48){unlock();return}
 let slide=()=>{moveTo={x:targetX,z:15};p.yaw=atan2(D.offset-targetX,22);p.pitch=.2};
 let b=z<14.2?'走到纸鹤身边，再左右移动':correct?onAngle?'光环合拢了，停留片刻……':'转身看向前方的光环':(off>0?'向右移动　→':'←　向左移动')+'　让两个光环重合';
 hint('align',b,[['帮我对齐',slide,'alt']]);
 }else if(D.puzzle==='rotate'){
 hint('rot','转动三段浮桥，让金线顺着前路延伸',turns.map((a,j)=>[(a?'↻  ':'✓  ')+['近桥','中桥','远桥'][j],()=>turn(j),a?'':'done']))
 }else{
 hint('song'+progress,'依次敲响风铃　'+combo.map((j,k)=>k<progress?'✓':notes[j]).join(' · '),notes.map((n,i)=>[(i+1)+'  '+n,()=>strike(i)]))
 }
 }else if(z>36){
 hint('gate','',[['收下今天的纪念照　↵',arrive]])
 }else if(solved&&now-reveal<2.55){hint('joined','路接上了。')}
 else if(autoWalk){hint('auto','随行中　·　可以拖动环顾四周')}
 else if(z<4&&elapsed<13){hint('line',D.line)}
 else if(z<11.4&&experience?.seen&&experience.look){hint('return','',[['望向前路　Q',facePath,'alt']])}
 else if(z<11.4&&!solved){hint('trace','跟着红纸鹤走到路的尽头')}
 else if(z>28||solved&&z>13){hint('walk','走进光门，收下今天的记忆')}
 else hint('empty','')
}
const wrap=a=>atan2(sin(a),cos(a));
let focusUntil=0;
function facePath(){
 lookUntil=0;
 if(experience)experience.look=null;
 focusUntil=clock+1.02
}
function stepFrame(dt){
 elapsed+=dt;
 let t=elapsed,p=player,s=p.z,dx=0,dz=0;
 if(t>flashUntil)flashKey=-1;
 if(clock<focusUntil&&!pointer){let d=min(40,s+6);p.yaw+=wrap(atan2(center(d)-p.x,max(.44,d-s))-p.yaw)*(1-Math.exp(-6*dt));p.pitch=lerp(p.pitch,.02,1-Math.exp(-dt*6))}
 let forward=(keys.KeyW||keys.ArrowUp?1:0)-(keys.KeyS||keys.ArrowDown?1:0)-touch.y;
 let side=(keys.KeyD?1:0)-(keys.KeyA?1:0)+touch.x;
 p.yaw+=((keys.ArrowRight?1:0)-(keys.ArrowLeft?1:0))*dt*1.65;
 p.pitch=clamp(p.pitch+((keys.KeyR?1:0)-(keys.KeyC?1:0))*dt*1.1,-1.18,1.2);
 let speed=keys.ShiftLeft||keys.ShiftRight?5.55:3.04;
 if(autoWalk){
 let tz=min(40,s+4),tx=center(tz);
 let aim=atan2(tx-p.x,max(.2,tz-s));
 if(!pointer&&clock>lookUntil){p.yaw+=wrap(aim-p.yaw)*(1-Math.exp(-dt*4.1));p.pitch=lerp(p.pitch,atan2(height(tz)-height(s),4)*.7+.006,1-Math.exp(-dt*1.6))}
 let xx=center(s);
 if(!solved&&s>11&&D.puzzle==='fold')xx=targetX*sm((s-11)/3);
 dx=clamp((xx-p.x)*4,-3.7,3.7);dz=2.53;
 if(!solved&&s>=14.66){
 dz=0;match+=dt;
 if(D.puzzle==='fold'&&match>1)unlock();
 if(D.puzzle==='rotate'&&match>.65){turn(turns.findIndex(x=>x!==0));match=0}
 if(D.puzzle==='music'&&match>.52){strike(combo[progress]);match=0}
 }
 }else if(moveTo){
 let x=moveTo.x-p.x,z=moveTo.z-s,dist=hypot(x,z);
 if(dist<.14)moveTo=null;else{dx=x/dist*speed;dz=z/dist*speed}
 }else{
 let m=speed/max(1,hypot(side,forward));dx=(sin(p.yaw)*forward+cos(p.yaw)*side)*m;dz=(cos(p.yaw)*forward-sin(p.yaw)*side)*m
 }
 if(index===3&&speedRun>0){
 if(autoWalk||forward<0||s>=35){speedRun=0;experience.group.visible=false;player.pitch=0;facePath()}
 else{speedRun=min(8.27,speedRun+dt*(s>=16?2.85:1.47));dx+=clamp((center(s)-p.x)*.78,-2.6,2.6);dz=speedRun}
 }
 if(index===13&&experience.seen&&(autoWalk||abs(dx)+abs(dz)>.01)){experience.seen=false;zone=''}
 let ceiling=solved&&t-reveal>2.13?42.9:15.43;
 p.z=clamp(s+dz*dt,-6.5,ceiling);
 let cx=center(p.z),w=widthAt(p.z);
 let ox=p.x;p.x=clamp(ox+dx*dt,cx-w,cx+w);
 let dist=hypot(p.z-s,p.x-ox);running+=dist;
 if(dist<.001&&moveTo&&dt>0)moveTo=null;
 for(let j=0;j<3;j++)angles[j]=lerp(angles[j],turns[j],1-Math.exp(-7*dt));
 if(p.z>=39&&abs(p.x-D.offset)<1.84){arrive();return}
 stepMoment(dt,dist>.004);score(clock,dist>.004&&!speedRun);
 updateBridge(t,dt);updateUI(dt);
 camera.position.copy(v(p.x,height(p.z)+1.62-cameraDip+.023*sin(running*3.35),p.z));camera.rotation.set(p.pitch,-p.yaw,0,'YXZ');
 wheelRide();let aim=styleMode===0?.22+.78*sm((p.z-10)/6)*(1-sm((p.z-34)/6)):styleMode===1?1:0;
 uniforms.brush.value=lerp(uniforms.brush.value,aim,1-Math.exp(-dt*3));
 render3D(t)
}
let lookUntil=0;
function tick(ms){
 let dt=min(.062,max(0,(ms-frameTime)*.001));frameTime=ms;
 if(!document.hidden){
 clock+=dt;
 if(playing&&!busy&&!modal)stepFrame(dt);else if(enabled)score(clock,false)
 }
 requestAnimationFrame(tick)
}
requestAnimationFrame(tick);
function switchStyle(){
 styleMode=(styleMode+1)%3;notifyUser(['随旅程切换','油画 · 笔触','清透 · 原景'][styleMode])
}
function takePhoto(){
 let c=document.createElement('canvas');c.width=viewW;c.height=viewH+round(viewW*.081);let ctx=c.getContext('2d');
 ctx.fillStyle='#fdf7e9';ctx.fillRect(0,0,c.width,c.height);ctx.drawImage($('#world'),0,0);
 ctx.fillStyle='#2b3850';ctx.font='500 '+round(viewW*.028)+'px "Noto Serif SC",serif';ctx.fillText('雪渡　 /　'+D.name,viewW*.029,viewH+viewW*.052);
 ctx.textAlign='right';ctx.font=round(viewW*.022)+'px Georgia,serif';ctx.fillText('2027.'+D.date+'　'+D.time,viewW*.965,viewH+viewW*.049);
 let a=document.createElement('a');a.download='雪渡-'+D.date+'-'+D.name+'.png';a.href=c.toDataURL('image/png');a.click();note(83,0,.11,.37);
 $('#flash').style.transition='none';$('#flash').style.opacity=.9;setTimeout(()=>{$('#flash').style.transition='opacity .45s';$('#flash').style.opacity=0},48);notifyUser('已拍下眼前的风景',1400)
}
function fullscreen(){if(document.fullscreenElement)document.exitFullscreen();else document.documentElement.requestFullscreen?.().catch(()=>notifyUser('可按 F11 进入全屏'))}
$('#start').onclick=()=>enter(save.last);$('#book').onclick=$('#openbook').onclick=book;
$('#how').onclick=$('#help').onclick=()=>show('instructions');$('#home').onclick=cover;
$('.close').onclick=$('#understood').onclick=closeModal;$('#dialog').onclick=e=>{if(e.target===$('#dialog'))closeModal()};
$('#sound').onclick=()=>{initialMusic=false;setMusic(!enabled)};$('#full').onclick=fullscreen;
$('#mode').onclick=switchStyle;$('#photo').onclick=takePhoto;
$('#backbook').onclick=$('#toalbum').onclick=book;$('#again').onclick=cover;
$('#next').onclick=()=>{if(!fromEnd)enter(selected);else if(selected===15)ending();else enter(selected+1)};
$('#auto').onclick=()=>toggleAuto(!autoWalk);
addEventListener('resize',size3D);
addEventListener('blur',stopInputs);document.addEventListener('visibilitychange',()=>{if(!audio)return;if(document.hidden)audio.suspend();else if(enabled)audio.resume()});
addEventListener('keydown',e=>{
 let k=e.code;if(busy||e.metaKey||e.ctrlKey||e.altKey)return;
 if(k==='Escape'){if(!e.repeat)modal?closeModal():playing&&show('instructions');return}
 if(k==='KeyB'&&!e.repeat)$('#sound').click();
 if(k==='KeyF'&&!e.repeat)fullscreen();
 if(modal){
 if(e.repeat)return;
 if(k==='Enter'&&modal==='card'){e.preventDefault();$('#next').click()}
 if(k==='KeyM'&&modal==='album')show('');
 return
 }
 if(!playing){if(k==='Enter'&&document.activeElement.tagName!=='BUTTON')enter(save.last);return}
 if(['Space','ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Enter'].includes(k))e.preventDefault();
 if(['KeyW','KeyA','KeyS','KeyD','ArrowUp','ArrowDown'].includes(k))toggleAuto(false);
 if(k==='ArrowLeft'||k==='ArrowRight')lookUntil=clock+2.4;
 keys[k]=true;if(e.repeat)return;
 if(k==='Space')toggleAuto(!autoWalk);
 if(k==='KeyQ')facePath();if(k==='KeyH')show('instructions');if(k==='KeyM')book();
 if(k==='KeyP')takePhoto();if(k==='KeyV')switchStyle();
 if(k==='KeyE'||k==='Enter'){if(zone.startsWith('moment'))setMoment();else if(player.z>36)arrive();else if(D.puzzle==='fold'&&zone==='align')$('#interaction button')?.click()}
 if(k.startsWith('Digit')&&!solved&&player.z>=11.4){let n=+k.slice(5)-1;if(n>=0&&n<3)D.puzzle==='rotate'?turn(n):strike(n)}
});
addEventListener('keyup',e=>delete keys[e.code]);
const world=$('#world');
world.onpointerdown=e=>{
 if(busy||modal||!playing||pointer)return;
 world.setPointerCapture(e.pointerId);pointer={x:e.clientX,y:e.clientY,id:e.pointerId,moved:0}
};
world.onpointermove=e=>{
 if(!pointer||pointer.id!==e.pointerId)return;
 let dx=e.clientX-pointer.x,dy=e.clientY-pointer.y;
 pointer.moved+=hypot(dx,dy);pointer.x=e.clientX;pointer.y=e.clientY;
 let scale=2.15/min(870,innerHeight);
 player.yaw-=dx*scale;player.pitch=clamp(player.pitch+dy*scale,-1.18,1.18);lookUntil=clock+3.7
};
world.onpointerup=e=>{
 if(!pointer||pointer.id!==e.pointerId)return;
 if(pointer.moved<7&&!autoWalk){
 let mouse=new T.Vector2(e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2),ray=new T.Raycaster();ray.setFromCamera(mouse,camera);
 let dir=ray.ray.direction,dist=clamp(1.62/max(.01,-dir.y),1.3,5.7),z=clamp(player.z-dir.z*dist,-6.4,41),w=widthAt(z);
 moveTo={x:clamp(player.x+dir.x*dist,center(z)-w,center(z)+w),z}
 }
 pointer=null
};
world.onpointercancel=()=>pointer=null;
let joystick=$('#stick');
function setStick(e){let r=joystick.getBoundingClientRect();let x=(e.clientX-r.left-r.width*.5)/36,y=(e.clientY-r.top-r.height*.5)/36,d=max(1,hypot(x,y));touch.x=x/d;touch.y=y/d;$('#stick b').style.transform='translate('+touch.x*29+'px,'+touch.y*29+'px)'}
joystick.onpointerdown=e=>{joyID=e.pointerId;joystick.setPointerCapture(joyID);toggleAuto(false);setStick(e)};
joystick.onpointermove=e=>{if(joyID===e.pointerId)setStick(e)};
joystick.onlostpointercapture=()=>{touch.x=touch.y=0;joyID=null;$('#stick b').style.transform='none'};

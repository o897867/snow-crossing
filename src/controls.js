function switchStyle(){
 styleMode=(styleMode+1)%3;notifyUser([town?'自然 · 日光':'随旅程切换','油画 · 笔触',town?'清透 · 柔光':'清透 · 原景'][styleMode])
}
function takePhoto(){
 if(town?.shot)return capturePlate();
 let c=document.createElement('canvas');c.width=viewW;c.height=viewH+round(viewW*.081);let ctx=c.getContext('2d');
 ctx.fillStyle='#fdf7e9';ctx.fillRect(0,0,c.width,c.height);ctx.drawImage($('#world'),0,0);
 ctx.fillStyle='#2b3850';ctx.font='500 '+round(viewW*.028)+'px "Noto Serif SC",serif';ctx.fillText('雪渡　 /　'+D.name,viewW*.029,viewH+viewW*.052);
 ctx.textAlign='right';ctx.font=round(viewW*.022)+'px Georgia,serif';ctx.fillText('2027.'+D.date+'　'+D.time,viewW*.965,viewH+viewW*.049);
 let a=document.createElement('a');a.download='雪渡-'+D.date+'-'+D.name+'.png';a.href=c.toDataURL('image/png');a.click();note(83,0,.11,.37);
 $('#flash').style.transition='none';$('#flash').style.opacity=.9;setTimeout(()=>{$('#flash').style.transition='opacity .45s';$('#flash').style.opacity=0},48);if(!town||town.kyo||!photoStamp(c))notifyUser('已拍下眼前的风景',1400)
}
function fullscreen(){if(document.fullscreenElement)document.exitFullscreen();else document.documentElement.requestFullscreen?.().catch(()=>notifyUser('可按 F11 进入全屏'))}
let lookUntil=0,lastSave=0,lockRequested=false;
function tick(ms){
 let dt=clamp((ms-frameTime)*.001,0,.09);frameTime=ms;
 if(!document.hidden&&!busy&&!lockBlocked){
 clock+=dt;
 if(playing&&modal&&town&&enabled)placeScore();
 if(playing&&!modal){
 if(town){if(!town.reel?.paused)townFrame(dt)}else if(flow.mode==='ride')frameRide(dt);else stepFrame(dt);
 if(clock-lastSave>1.4){lastSave=clock;checkpoint()}
 }else if(town&&playing&&modal==='townPage'&&town.page==='speech')townFrame(dt,true);else if(enabled&&!modal)score(clock,false)
 }
 requestAnimationFrame(tick)
}
function options(){
 refreshVault();
 if(town?.shot)cancelPlate();
 $('#scenicPause').hidden=!town||!!(town.ride||town.event||town.food);$('#pauseTitle').textContent=playing?'旅途暂停':'游戏设置';
 $('#restart').textContent=town?.kyo?'回到东山入口':town?'回到运河桥头':'从本站起点出发';$('#goBack').textContent=town?'继续漫游':playing?'继续旅程':'回到标题';
 for(let k of ['quit','restart'])$('#'+k).hidden=!playing;
 $('#camChoice').selectedIndex=opt.view;
 for(let key of ['volume','sensitivity','fov','music']){$('#'+key).value=opt[key];$('#'+key).oninput=()=>{
 opt[key]=+$('#'+key).value;
 if(key==='music'&&scoreOut)scoreOut.gain.setTargetAtTime(opt.music,audio.currentTime,.125);
 if(key==='volume'&&enabled)bus.gain.setTargetAtTime(opt.volume,audio.currentTime,.044);
 updateLabel();persist()
 }}
 for(let k of ['low','steady','autofocus']){$('#'+k).checked=opt[k];$('#'+k).onchange=()=>{opt[k]=$('#'+k).checked;persist();if(k==='low')size3D()}}
 updateLabel();show('options')
}
function updateLabel(){
 $('#songLevel').textContent=round(opt.music*100)+'%';$('#field').textContent=opt.fov+'°';$('#sens').textContent=opt.sensitivity.toFixed(1)+'×';$('#loud').textContent=round(opt.volume*100)+'%'
}
let manualCursor=false,lockPending=false,lockedBefore=false,lockWanted=false,lockAttempt=0,lockBlocked=false;
const mouseGate=$('#mouseGate'),hasMouse=()=>!matchMedia('(pointer:coarse)').matches||matchMedia('(any-pointer:fine)').matches;
const lockHelp=mouseGate.querySelector('p').textContent;
function lockFailed(id,reason){

 if(id!==lockAttempt||!lockWanted||document.pointerLockElement===world)return;
 mouseGate.querySelector('p').textContent=/too many|frequen/i.test(reason?.message||'')?'刚刚锁定鼠标的次数较多，浏览器暂时限制了重试。请稍等一会儿再点击锁定，或先用键盘继续。':lockHelp;
 lockPending=false;lockedBefore=false;lockBlocked=true;pointer=null;
 stopInputs();document.body.classList.remove('fps');mouseGate.hidden=false;
}
function captureFPS(){
 if(!hasMouse()||manualCursor||lockPending||document.pointerLockElement===world)return;
 let id=++lockAttempt;lockPending=lockWanted=true;lockBlocked=false;mouseGate.hidden=true;pointer=null;
 if(!world.requestPointerLock)return lockFailed(id);
 try{
  let answer=world.requestPointerLock();
  answer?.then(()=>{
   if(id===lockAttempt&&lockWanted&&document.pointerLockElement===world){
    lockedBefore=true;lockPending=lockBlocked=false;mouseGate.hidden=true;document.body.classList.add('fps')
   }
  },e=>lockFailed(id,e))
 }catch(e){lockFailed(id,e)}
 setTimeout(()=>{if(lockPending)lockFailed(id)},1250)
}
document.addEventListener('pointerlockerror',()=>{if(lockPending)lockFailed(lockAttempt)});
document.addEventListener('pointerlockchange',()=>{
 let locked=document.pointerLockElement===world,was=lockedBefore;
 if(locked&&(!lockWanted||modal||manualCursor)){document.exitPointerLock();return}
 pointer=null;lockedBefore=locked;document.body.classList.toggle('fps',locked);
 if(locked){mouseGate.hidden=true;lockBlocked=lockPending=false;return}
 if(!was&&lockWanted&&!manualCursor&&lockPending){
  // A browser can unlock again before the original pointerlockchange is dispatched.
  const id=lockAttempt;
  setTimeout(()=>{
   if(id===lockAttempt&&lockWanted&&!manualCursor&&!document.pointerLockElement&&!modal&&!lockBlocked){
    stopInputs();if(playing&&!busy&&!inFilm())options();else lockFailed(id)
   }
  },180)
 }
 if(was&&lockWanted&&!manualCursor){
  stopInputs();lockPending=false;
  if(playing&&!busy&&!modal&&!inFilm())options();else if(!modal)lockFailed(lockAttempt)
 }
});
function releaseMouse(){
 ++lockAttempt;lockPending=lockWanted=lockBlocked=lockedBefore=false;mouseGate.hidden=true;pointer=null;
 document.body.classList.remove('fps');
 if(document.pointerLockElement===world)document.exitPointerLock();
 holdingFocus=false;$('#visor').hidden=true
}
function cameraMouse(){
 manualCursor=document.pointerLockElement===world;
 if(manualCursor){releaseMouse();notifyUser('鼠标已释放　·　按 L 重新锁定')}else captureFPS()
}
$('#retryLock').onclick=()=>{manualCursor=false;captureFPS()};
$('#keyOnly').onclick=()=>{manualCursor=true;releaseMouse();notifyUser('方向键转向　R / X 抬头低头　L 重新锁定',3600)};
$('#gatePause').onclick=()=>{releaseMouse();options()};
function skipShot(){
 if(!inFilm()||busy)return;
 flow.skip()
}
function pauseForFocus(){
 if(playing&&!busy&&!modal&&flow?.mode==='walk'){checkpoint();options()}else stopInputs()
}
$('#camChoice').onchange=()=>{let n=$('#camChoice').selectedIndex;if(playing)lens.toggle(n);else {opt.view=n;persist()}};
$('#skip').onclick=skipShot;
$('#start').onclick=()=>enter(-1,false,true);$('#kyoto').onclick=()=>enter(-2,false,true);$('#journey').onclick=()=>enter(save.last,false,true);$('#book').onclick=$('#openbook').onclick=book;
$('#how').onclick=$('#help').onclick=()=>show('instructions');$('#home').onclick=cover;$('#pauseGame').onclick=$('#settings').onclick=options;
$('#quit').onclick=cover;$('#goBack').onclick=closeModal;$('#restart').onclick=()=>enter(town?.kyo?-2:town?-1:index);
$('#bells').onclick=()=>collect.focus();
$('#view').onclick=()=>lens.toggle();
$('.close').onclick=$('#understood').onclick=closeModal;
$('#dialog').onclick=e=>{if(e.target===$('#dialog'))closeModal()};
$('#sound').onclick=()=>{initialMusic=false;setMusic(!enabled)};$('#full').onclick=fullscreen;
$('#mode').onclick=()=>{switchStyle();save.style=styleMode;persist()};$('#photo').onclick=takePhoto;
$('#backbook').onclick=$('#toalbum').onclick=book;$('#again').onclick=cover;
$('#next').onclick=()=>{if(!fromEnd)enter(selected);else if(selected===15)ending();else enter(selected+1,true)};
$('#auto').onclick=()=>toggleAuto(!autoWalk);
addEventListener('resize',size3D);
addEventListener('blur',pauseForFocus);addEventListener('pagehide',checkpoint);
document.addEventListener('visibilitychange',()=>{if(document.hidden)pauseForFocus();if(!audio)return;if(document.hidden)audio.suspend();else if(enabled)audio.resume()});
addEventListener('keydown',e=>{
 let k=e.code;if(busy||e.metaKey||e.ctrlKey||e.altKey)return;
 if(lockBlocked){if(!e.repeat&&['KeyL','Enter'].includes(k))$('#retryLock').click();else if(k==='Escape')$('#gatePause').click();e.preventDefault();return}
 if(filmControls(e,k))return;
 if(town?.promenade&&!['KeyP','KeyB','KeyF','Digit1','Digit2','Digit3','Digit4','KeyR','KeyX','ArrowLeft','ArrowRight','Escape'].includes(k))town.promenade=null;
 if(pocketKeys(e,k)||photoKeys(e,k))return;
 if(town&&townKey(e,k))return;
 if(inFilm()){
 if(e.repeat)return;
 if(['Escape','Space','Enter','KeyW','KeyA','KeyS','KeyD','ArrowUp','ArrowDown','KeyC'].includes(k)){
 e.preventDefault();let mode=flow.mode;skipShot();if(mode!=='intro'||!['KeyC','KeyW','KeyA','KeyS','KeyD','ArrowUp','ArrowDown'].includes(k))return
 }else return
 }
 if(k==='Escape'){if(!e.repeat)modal?closeModal():playing&&options();return}
 if(k==='KeyB'&&!e.repeat)$('#sound').click();
 if(k==='KeyF'&&!e.repeat)fullscreen();
 if(modal){
 if(e.repeat)return;
 if(k==='Enter'&&modal==='card'){e.preventDefault();$('#next').click()}
 if(k==='KeyM'&&modal==='album')closeModal();
 return
 }
 if(!playing){if(k==='Enter'&&document.activeElement.tagName!=='BUTTON')$('#scenicStart').click();return}
 if(['Space','ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Enter'].includes(k))e.preventDefault();
 if(['KeyW','KeyA','KeyS','KeyD','ArrowUp','ArrowDown'].includes(k)){toggleAuto(false);lens.cancel()}
 if(k==='ArrowLeft'||k==='ArrowRight'){lookUntil=clock+2.4;lens.cancel()}
 keys[k]=true;if(e.repeat)return;
 if(k==='Space')toggleAuto(!autoWalk);
 if(k==='KeyQ')facePath();if(k==='KeyH')show('instructions');if(k==='KeyM')book();
 if(k==='KeyP')takePhoto();if(k==='KeyV')$('#mode').click();
 if(k==='KeyL')cameraMouse();if(k==='KeyC')lens.toggle();if(k==='KeyG')collect.focus();
 if(k==='KeyE'||k==='Enter'){
 if(zone.startsWith('moment'))setMoment();else if(player.z>36)arrive();else if(zone==='align'||zone==='pier')$('#interaction button')?.click()
 }
 if(k.startsWith('Digit')&&!solved&&player.z>=11.4){
 let n=+k.slice(5)-1;if(n>=0&&n<3)D.puzzle==='rotate'?turn(n):strike(n)
 }
});
addEventListener('keyup',e=>delete keys[e.code]);
const world=$('#world');
function tapWorld(e){
 if(town){interact();return}
 let locked=document.pointerLockElement===world;
 let mouse=locked?new T.Vector2():new T.Vector2(e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2),ray=new T.Raycaster();ray.setFromCamera(mouse,camera);
 if(!solved&&player.z>=11.4){
 let music=D.puzzle==='music';
 if(music||D.puzzle==='rotate'){
 let objects=music?folds:steps.map(s=>s.m),hit=ray.intersectObjects(objects,false)[0];
 if(hit){let i=objects.indexOf(hit.object);if(music)strike(i);else turn(floor(i/12));return}
 }}
 if(locked){if(zone.startsWith('moment'))setMoment();else if(zone==='align'||zone==='pier')$('#interaction button')?.click();else if(zone==='gate')arrive();return}
 let loc=new T.Vector3(),plane=new T.Plane(new T.Vector3(0,1,0),-height(player.z));
 if(!ray.ray.intersectPlane(plane,loc)){
 let d=ray.ray.direction;loc.copy(v(player.x+d.x*5,height(player.z),player.z-d.z*5))
 }
 let z=clamp(-loc.z,max(-6.4,player.z-6.7),min(41,player.z+8.4)),[left,right]=roadBounds(z);
 let x=clamp(loc.x,left,right);
 if(dockDays.includes(index)&&loc.x>3&&abs(-loc.z-dockZ)<1.53&&player.z<16){z=dockZ;x=clamp(loc.x,3.44,8.29)}
 moveTo={x,z}
}
world.oncontextmenu=e=>e.preventDefault();
world.onpointerdown=e=>{
 if(busy||modal||!playing||pointer||lockBlocked)return;
 if(town?.reel){showFilmTools();return}
 if(e.pointerType==='mouse'&&!document.pointerLockElement&&!manualCursor){captureFPS();return}
 if(inFilm()){skipShot();return}
 if(e.button===2){holdingFocus=true;$('#visor').hidden=false;return}
 if(!document.pointerLockElement)world.setPointerCapture(e.pointerId);
 pointer={x:e.clientX,y:e.clientY,id:e.pointerId,moved:0}
};
world.onpointermove=e=>{
 if(town?.reel){showFilmTools();return}
 if(!playing||busy||modal||inFilm())return;
 if((document.pointerLockElement===world)&&e.pointerType==='mouse'){lens.look(e.movementX*.0023,-e.movementY*.0023);return}
 if(!pointer||pointer.id!==e.pointerId)return;
 let dx=e.clientX-pointer.x,dy=e.clientY-pointer.y;pointer.moved+=hypot(dx,dy);pointer.x=e.clientX;pointer.y=e.clientY;
 if(e.pointerType==='mouse')return;
 let scale=2.15/min(870,innerHeight);
 lens.look(dx*scale,-dy*scale)
};
addEventListener('pointerup',e=>{if(e.button===2){holdingFocus=false;$('#visor').hidden=true}});
world.onpointerup=e=>{
 if(!pointer||pointer.id!==e.pointerId)return;
 if(pointer.moved<7&&!autoWalk&&!modal&&!inFilm())tapWorld(e);
 pointer=null
};
world.onpointercancel=()=>{pointer=null;holdingFocus=false;$('#visor').hidden=true};
world.onwheel=e=>{if(town?.reel)return;if(peace&&town&&!modal&&!busy){town.frameWidth=clamp((town.frameWidth??opt.fov)+Math.sign(e.deltaY)*3,27,86);e.preventDefault();return}if(playing&&!modal&&!busy&&!inFilm()&&lens.state!==0){lens.zoom=clamp(lens.zoom+e.deltaY*.0026,-1.74,1.72);e.preventDefault()}};
let joystick=$('#stick');
function setStick(e){
 let r=joystick.getBoundingClientRect();let x=(e.clientX-r.left-r.width*.5)/36,y=(e.clientY-r.top-r.height*.5)/36,d=max(1,hypot(x,y));touch.x=x/d;touch.y=y/d;
 $('#stick b').style.transform='translate('+touch.x*29+'px,'+touch.y*29+'px)'
}
joystick.onpointerdown=e=>{joyID=e.pointerId;joystick.setPointerCapture(joyID);toggleAuto(false);lens.cancel();setStick(e)};
joystick.onpointermove=e=>{if(joyID===e.pointerId)setStick(e)};
joystick.onlostpointercapture=()=>{touch.x=touch.y=0;joyID=null;$('#stick b').style.transform='none'};
requestAnimationFrame(tick)

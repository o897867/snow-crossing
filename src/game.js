const icons={view:'M2 12Q12 -2 22 12Q12 26 2 12ZM15 12a3 3 0 1 0-6 0 3 3 0 1 0 6 0',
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
const storage='snowcrossing.otaru.2027.1';
let save={last:0,visited:[],bells:{},started:false,options:{}},playing=false,modal='',busy=false,player={},autoWalk=false,keys={},solved=false,reveal=0,elapsed=0,clock=0,frameTime=0,styleMode=0,targetX,angles=[],turns=[],combo=[],progress=0,flashKey=-1,flashUntil=0,selected=0,fromEnd=false,moveTo=null,touch={x:0,y:0},pointer=null,joyID=null,initialMusic=true,msgHandle,zone='none',hintText='',toEnding=false,match=0,running=0,photoMode=false;
try{save={...save,...JSON.parse(localStorage.getItem(storage))}}catch{}
opt={music:.66,view:0,sensitivity:1,fov:62,volume:.53,steady:matchMedia('(prefers-reduced-motion: reduce)').matches,low:false,autofocus:true,...save.options};
function persist(){save.options=opt;saveLocal()}
function coverText(){$('#kyoto span').textContent=save.kyoto?.pose?'回到京都':'漫游京都';$('#journey span').textContent=save.started?'继续旅程':'十六日旅程';$('#start span').textContent=save.harbor?.pose?'回到小樽':'漫游小樽'}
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
 autoWalk=b;moveTo=null;if(b&&body){lens.cancel();lookUntil=0;match=0;}$('#auto').classList.toggle('on',b);$('#auto span:last-child').textContent=b?'暂停':'随行';icon($('#auto span:first-child'),b?'pause':'walk')
}
function stopInputs(){holdingFocus=false;$('#visor').hidden=true;keys={};pointer=null;touch.x=touch.y=0;joyID=null;moveTo=null;$('#stick b').style.transform='none';toggleAuto(false)}
function show(name){
 if(town&&name!=='townPage'){hideSample();camera.clearViewOffset();town.focus=null;town.focusT=0}
 if(town&&enabled)placeScore();if(name){document.body.classList.remove('silentHud');releaseMouse();body?.halt();checkpoint()}$('#sheet').classList.remove('received');stopInputs();$('#toast').style.opacity=0;modal=name;$('#dialog').hidden=!name;
 document.body.classList.toggle('talking',name==='townPage'&&town?.page==='speech');for(let el of ['townPage','album','instructions','card','ending','options','scenicDesk'])$('#'+el).hidden=el!==name;
 $('#sheet').scrollTop=0;
 if(name)document.activeElement?.blur()
}
function book(){
 let total=save.visited.length;
 $('#count').textContent='照片 '+total+' / 16　风铃 '+days.reduce((n,d,i)=>n+bits(getMask(i)),0)+' / 48';
 $('#entries').innerHTML=days.map((d,i)=>'<button data-day="'+i+'" class="'+(playing&&i===index?'here':'')+'"><span>'+d.date+'</span><div>'+d.name+'<i>'+d.title+'　'+[0,1,2].map(j=>getMask(i)&(1<<j)?'◆':'◇').join('')+'</i></div>'+(save.visited.includes(i)?'<b class="sealed">印</b>':'<b>前往</b>')+'</button>').join('');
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
 $('#haiku').textContent=getMask(i)===7?'✦　'+poems[i]:'风铃　'+bits(getMask(i))+' / 3　·　集齐三枚，读一封短笺';$('#haiku').classList.toggle('complete',getMask(i)===7);$('#chapter').textContent=d.title;$('#prose').textContent=d.note;$('#itinerary').textContent=d.route;
 $('#stamp').innerHTML=(d.north?'北海道':['京都','京都','京都','伊根','大阪','神户','大阪','难波','关西'][i-7])+'<i>27.'+d.date+'</i>';
 $('#next').textContent=fresh?(i===15?'旅途终章　→':'下一站 · '+days[i+1].name+'　→'):'再走一次　→';
 show('card')
}
function ending(){
 let c=$('#collage');c.innerHTML='';
 days.forEach((d,i)=>{let el=document.createElement('div');el.className='memory';if(save.visited.includes(i))memory(el,i);else{el.style.cssText='display:grid;place-items:center;background:#ddd6c9;color:#836a54';el.textContent=d.date}c.appendChild(el)});
 let complete=days.every(d=>getMask(d.i)===7);
 if(complete)$('#ending h2').textContent='四十八声风铃，写给你。';
 $('#finishline').textContent=complete?'小樽落下的第一片雪，跟着我们，一直飘到了海的另一边。':save.visited.length===16?'十六天的风景都在这里了。愿真正出发那天，雪也下得这样轻。':'带回了 '+save.visited.length+' 张纪念照。还有一些日子，留在手记里等你。';
 show('ending');chime(3);if(complete)[81,85,88,86,81,78,76,74].forEach((n,k)=>note(n,.91+k*.41,.08,3.2))
}
function closeModal(){if(modal==='card'&&!fromEnd)book();else{show('');if(!town&&playing&&player.z>=38.6)player.z=37.9;if(playing&&!town?.reel)captureFPS()}}
function cover(){
 checkpoint();show('');stopInputs();releaseMouse();letterbox(false);playing=false;leaveTown();$('#cover').hidden=false;$('#game').hidden=true;coverText();
 for(let el of ['home','book','mode','photo'])$('#'+el).hidden=true;
 destroy();scene=null;D=null;flow=hero=lens=effects=collect=experience=body=null
}
function enter(i,travel=false,resume=false){
 if(busy)return;
 checkpoint();busy=true;show('');stopInputs();leaveTown();if(landscapeChoice?.[2]?.[9]!=='reel')captureFPS();letterbox(false);$('#veil').classList.add('up');$('#toast').style.opacity=0;
 if(initialMusic){setMusic(true);initialMusic=false}
 setTimeout(()=>{
 try{
 if(!renderer)init3D();
 playing=true;$('#cover').hidden=true;$('#game').hidden=false;
 for(let el of ['home','book','mode','photo'])$('#'+el).hidden=false;
 if(i===-2)launchKyoto(resume);else if(i===-1)launchTown(resume);else if(travel&&!opt.steady&&[2,5,7,10,11,12,13,14,15].includes(i)){journey(i);frameRide(0)}
 else loadDestination(i,resume);
 }catch(e){console.error(e);cover();notifyUser('场景加载失败。请用开启硬件加速的 Chrome 或 Edge 打开游戏。',6400)}
 requestAnimationFrame(()=>{$('#veil').classList.remove('up');busy=false});
 },490)
}
function loadDestination(i,resume=false){
 index=i;D=days[i];elapsed=running=0;focusUntil=0;zone='';reveal=-9;solved=D.puzzle==='free';player={x:0,z:-2,yaw:i===0?.288:0,pitch:i===0?.033:.015};
 targetX=[1.61,-1.55,1.2,-1.7,1.75][[0,6,8,12,15].indexOf(i)]||1.63;
 turns=[[1,0,-1],[-1,1,1],[1,-1,1],[1,1,-1]][[2,5,10,13].indexOf(i)]||[0,0,0];angles=turns.slice();
 combo=i===1?[0,2,1]:i===9?[1,0,2,1]:[2,0,1,2,1];progress=0;flashKey=-1;match=0;styleMode=save.style||0;
 let check=resume&&save.check?.i===i?save.check:null;
 if(check){player={...check.player};solved=check.solved;turns=[...check.turns];angles=[...turns];progress=check.progress}
 makeScene();prepareMoment();
 body=new Motion();hero=new Hiker();hero.yaw=player.yaw;effects=new SparkField();collect=new Charms();lens=new CameraRig();
 flow=new Direction(!!check);
 $('#meta').textContent='DAY '+String(i+1).padStart(2,'0')+'　 /　 '+D.date+'　·　'+D.time;
 $('#place').textContent=D.name;$('#local').textContent=D.jp;
 $('#desktopHint').textContent=i===0?'WASD 行走　移动鼠标转头':'空格 随行　P 拍照';
 save.last=i;save.check=null;save.started=true;persist();musTime=clock+1.72;melody=0;lookUntil=0;
 uniforms.brush.value=.2;stepFrame(0);note(69,0,.078);note(76,.23,.066);
 if(check)notifyUser('回到了上次停下的地方',1600)
}
function arrive(){
 if(!modal&&playing&&flow?.mode==='walk')flow.leave()
}
function checkpoint(){
 if(town){if(playing&&!busy&&!town.reel){(town.kyo?save.kyoto:save.harbor).pose={...player};persist()}return}
 if(!playing||busy||flow?.mode!=='walk'||modal==='card'||modal==='ending'||!D||save.last!==index)return;
 save.check={i:index,player:{...player},solved,turns:[...turns],progress};persist()
}

function unlock(){
 if(solved)return;
 solved=true;reveal=elapsed;zone='';effects.burst(crane.position,'#ffcb59',42,1.4);hero.kick=1;breeze(1.89,.175,590);chime(index%4);player.z=min(player.z,15.35)
}
function turn(i){
 if(solved||D.puzzle!=='rotate')return;
 let set=[i];if(index!==2&&i!==1)set.push(1);
 for(let k of set)turns[k]=turns[k]===0?(k===1?-1:1):0;
 hero.kick=1;effects.burst(steps[6+i*12].m.position,'#ffd994',24,1.32);note([57,62,69][i]);breeze(.52,.116,340);zone='';
 if(turns.every(a=>a===0))unlock()
}
const notes=['宫','角','徵'];
function strike(i){
 if(solved||D.puzzle!=='music')return;
 hero.kick=1;effects.burst(folds[i].position,'#ffde80',17,.7);note([62,66,69][i],0,.24);flashKey=i;flashUntil=elapsed+.33;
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
 if(inDock(z,p.x)&&p.x>3.2&&!autoWalk){hint('pier',getMask()&2?'在水边多站一会儿吧。':'走到栈桥尽头，拾起风铃。',[['返回岸边',()=>{moveTo={x:0,z:dockZ};lens.focusPoint(-2,1.56,dockZ)}]]);return}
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
 let slide=()=>{moveTo={x:targetX,z:15};lens.focusPoint(D.offset,6.12,37)};
 let b=z<14.2?'走到纸鹤身边，再左右移动':correct?onAngle?'光环合拢了，停留片刻……':'转身看向前方的光环':(off>0?'向右移动　→':'←　向左移动')+'　让两个光环重合';
 hint('align',b,[['帮我对齐',slide,'alt']]);
 }else if(D.puzzle==='rotate'){
 hint('rot',index===2?'点选桥段转动，让金线顺着前路延伸':'近桥和远桥会带动中桥，试着让三段对齐',turns.map((a,j)=>[(a?'↻  ':'✓  ')+['近桥','中桥','远桥'][j],()=>turn(j),a?'':'done']))
 }else{
 hint('song'+progress,'依次敲响风铃　'+combo.map((j,k)=>k<progress?'✓':notes[j]).join(' · '),notes.map((n,i)=>[(i+1)+'  '+n,()=>strike(i)]))
 }
 }else if(z>36){
 hint('gate','',[['收下今天的纪念照　↵',arrive]])
 }else if(solved&&now-reveal<2.55){hint('joined','路接上了。')}
 else if(autoWalk){hint('auto','随行中　·　可以移动鼠标转头四周')}
 else if(index===0&&z<.04&&running<1.78){hint('line',matchMedia('(pointer:coarse)').matches?'左下摇杆行走　·　滑动转头　·　走近金色风铃':'WASD 行走　·　移动鼠标转头　·　走近金色风铃')}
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
 if(lens)lens.focus=null;
 focusUntil=clock+1.02
}

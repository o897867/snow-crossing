// A field recorder for the game world. Each location has a score and a directional noise layer.
const acoustics=[
 [-91.23,24,'进站前的钢轨',-95,25,[[51,0],[58,.17],[63,.69],[70,.98]],381,.42],
 [-52.6,-5.1,'街角的整点',-53,1,[[74,0],[78,.21],[81,.42],[86,.97]],1031,.83],
 [-147,84,'踩雪的下坡路',-110,84,[[57,.03],[64,.4],[62,.82],[69,1.1]],1693,.27],
 [-194.71,26,'架空索轮',-150,23,[[62,0],[62,.217],[69,.62],[72,.74]],523,.26],
 [-35.5,210,'海雾里的回声',-34,232,[[48,.12],[55,.26],[64,1.06]],760,1.36],
 [7,30,'东山的木屐',7,41,[[69,0],[62,.17],[72,.52],[64,.78]],482,.19],
 [-17,67,'柳树下的河水',-8,72,[[78,0],[81,.19],[83,.28],[86,.37],[81,1]],1662,1.51],
 [35,93.67,'三道山泉',36,97,[[71,.1],[74,.351],[78,.71],[71,.91]],1173,1.26],
 [-29.8,216,'风里的花瓣',-31,240,[[76,0],[81,.35],[85,.63],[83,.81],[76,1.26]],3280,1.62],
 [22,193,'山门长廊',22,227,[[50,.03],[57,.39],[64,.64],[71,1.036]],373,.92]
];
function soundTrace(i,vol=1,pan=0,delay=0){
 let [,,,,,seq,f,d]=acoustics[i];
 filteredNoise(d,.17*vol,f,pan,delay,'bandpass',.27);
 for(let [n,v] of seq){
  note(n,v+delay,.062*vol,i===5?.19:1.69);
  filteredNoise(i===5?.092:.279,.083*vol,f*1.13,pan,v+delay,'lowpass',.197)
 }
}
function playerTape(){
 let m=voyage().tape??=[],l=m.slice();
 if(!l.length)return;
 for(let j=0;j<l.length;j++)soundTrace(l[j],.84,.41*sin(j),j*1.38);
 $('#keepTune').textContent='正在播放　·　'+l.length+' 段地方旋律';$('#keepTune').disabled=true;
 let el=$('#keepTune');setTimeout(()=>{el.disabled=false;el.textContent='播放收藏'},l.length*1380)
}
function tapeMenu(){
 let c=cityId(),m=voyage().tape??=[],r=town.hearing;
 let opts=acoustics.slice(c*5,c*5+5).map(([x,z,n],j)=>{
  let i=c*5+j;
  return [(m.includes(i)?'回听　':'去找　')+n,()=>{
   if(m.includes(i)){soundTrace(i);$('#tapeTitle').textContent='▶　'+n;return}
   town.hearing={i,stable:0,at:-1};guideTo(x,z,n);town.aim.tape=true
  }]
 });
 if(r)opts.push(['停止采集',()=>{dropTape();closeModal()}]);
 opts.push(['回到手记',taleBook],['回到街上',closeModal]);
 panel('bag','随身听','声音地图　/　'+m.length+' · 10','到达后慢慢转头，听音色变化，看指针方向。当两条白线合在一起，稳住视线两秒，声音就会留下。',opts,'<div class="cassette"><span id="tapeTitle">'+(r?'正在寻找 '+acoustics[r.i][2]:'两座城的耳边风景')+'</span><div>◉ ━━━━━ ◉</div><button id="keepTune" '+(m.length?'':'disabled')+'>播放收藏</button></div>');
 $('#keepTune').onclick=playerTape
}
function dropTape(){
 if(town?.aim?.tape)town.aim=null;if(town)town.hearing=null;
 $('#listening').hidden=true
}
function hearField(dt){
 let t=town,r=t.hearing,el=$('#listening');
 if(!r||t.shot||t.event||t.seat||t.food||t.ride||modal){el.hidden=true;return}
 let [x,z,n,X,Z]=acoustics[r.i],d=hypot(x-player.x,z-player.z);
 if(d>4.48){el.hidden=true;r.stable=0;return}
 let a=wrap(atan2(X-x,Z-z)-player.yaw),q=abs(a)<.251;
 if(elapsed>r.at){r.at=elapsed+1.93;soundTrace(r.i,.21+.79*max(0,cos(a)),clamp(a,-1,1))}
 r.stable=q?r.stable+dt:max(0,r.stable-1.6*dt);
 el.hidden=false;el.firstChild.textContent=n+'　·　'+(q?'保持方向':a>0?'向右转 →':'← 向左转');
 el.style.setProperty('--spot',(50+47*clamp(a/PI,-1,1))+'%');el.style.setProperty('--rec',min(100,r.stable*50)+'%');
 if(r.stable>2){
  let m=voyage().tape??=[];if(!m.includes(r.i)){m.push(r.i);credits(m.length===10?1880:240)}
  dropTape();notifyUser(n+'　·　已收藏 '+m.length+'/10　Z 回听',3200)
 }
}
function listenKey(e,k){
 if(k==='KeyU'&&!modal&&!town.event&&!town.shot&&!town.food&&!matchMedia('(pointer:coarse)').matches){
  if(!e.repeat){let b=document.body.classList.toggle('silentHud');notifyUser(b?'U 恢复界面　·　P 拍照':'界面已恢复',1450)}return true
 }
 if(k!=='KeyZ'||town.food||town.event||town.ride||modal&&modal!=='townPage')return false;
 if(!e.repeat){if(town.shot)cancelPlate();if(modal)closeModal();else tapeMenu()}return true
}

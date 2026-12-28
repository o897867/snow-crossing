// Watching a film never asks the browser to capture the cursor.
const filmNames=['雪线以北','雨过花桥'];
const cutNames=[
 ['船见坂','小樽站','黄昏商店街','一碗热汤','运河船影','雪灯入夜'],
 ['岚山竹林','雨中祇园','白川浮花','柳下朱桥','风音工房','东山初花']
];
function reelButton(c){
 return '<button id="watchReel"><span>▶　风景短片　·　'+filmNames[c]+'</span><small>六幕　 /　 01′07″</small></button>'
}
function reelDisplay(r){
 const bar=$('#screening');
 bar.hidden=!r;
 if(!r){bar.classList.remove('lit');return}
 let k=r.index,c=cityId();
 if(r.shownCut!==k||r.shownPause!==r.paused){
  r.shownCut=k;r.shownPause=r.paused;
  bar.querySelector('b').textContent='0'+(k+1)+'　/　'+cutNames[c][k];
 $('#restFilm').textContent=r.paused?'继续':'暂停';
 $('#nextCut').textContent=k===r.list.length-1?'结束':'下一幕';
  $('#prevCut').disabled=k===0;
 }
 bar.classList.toggle('lit',!!r.paused||k===0&&r.time<4.4||r.time<2.2||r.showUntil>elapsed);
 bar.style.setProperty('--fraction',clamp(r.time/r.list[k][1]))
}
function changeShot(step){
 const r=town?.reel;
 if(!r||busy||modal)return;
 if(step===0){r.paused=!r.paused;reelDisplay(r);return}
 if(r.index+step<0)return;
 r.paused=false;
 mountShot(r.index+step);
 if(town.reel)reelDisplay(r)
}
function filmControls(e,k){
 if(!town?.reel||modal)return false;
 if((k==='Enter'||k==='Space')&&e.target?.closest?.('#screening button'))return true;
 if(['KeyF','KeyB','KeyP','KeyO','Escape'].includes(k))return false;
 if(['ArrowRight','ArrowLeft','Space'].includes(k)){
  e.preventDefault();if(!e.repeat)changeShot(k==='Space'?0:k==='ArrowRight'?1:-1);
  return true
 }
 if(['KeyW','KeyA','KeyS','KeyD','ArrowUp','ArrowDown','KeyR','KeyX','KeyU','KeyL','Enter'].includes(k)){
  endReel();if(k==='Enter'){e.preventDefault();return true}
  return false
 }
 return true
}
$('#prevCut').onclick=()=>changeShot(-1);
$('#nextCut').onclick=()=>changeShot(1);
$('#restFilm').onclick=()=>changeShot(0);
$('#walkHere').onclick=()=>{if(!busy&&!modal)endReel()};
$('#filmShelf').onclick=()=>{if(!busy&&!modal)scenicDesk()};
function showFilmTools(){
 let r=town?.reel;
 if(r){r.showUntil=elapsed+2.66;$('#screening').classList.add('lit')}
}

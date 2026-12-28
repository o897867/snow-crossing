// Save files travel with the player. Loading only from the title avoids writing an old scene into a restored save.
let storeError=false;
function saveLocal(){
 try{localStorage.setItem(storage,JSON.stringify(save));storeError=false}
 catch{if(!storeError)notifyUser('本机保存失败。请在设置里导出进度。',6500);storeError=true}
}
function exportProgress(){
 checkpoint();
 let data={game:'雪渡',format:1,date:new Date().toISOString(),progress:save};
 let u=URL.createObjectURL(new Blob([JSON.stringify(data)],{type:'application/json'}));
 saveBytes(u,'雪渡-旅行存档-'+data.date.slice(0,19).replace(/:/g,'-')+'.json');
 setTimeout(()=>URL.revokeObjectURL(u),6500)
}
function backups(){
 panel('bag','旅行备份','存档　 /　 '+(storeError?'请尽快导出':'自动记录'),'从设置里随时导出。换浏览器或电脑后，在标题画面的游戏设置里导入文件。',[
 ['导出存档',exportProgress],['回到车票',journeyDesk],['继续漫游',closeModal]])
}
function verifyTrip(source){
 if(source.length>5200000)throw Error();
 let obj=JSON.parse(source,(k,v)=>{
  if(['__proto__','constructor','prototype'].includes(k)||/[<>&"']/.test(k))throw Error();
  if(typeof v==='string'&&(/[<>&"']/.test(v)||v.length>440000||v.length>384&&!/^data:image\/(?:jpeg|png|webp);base64,[a-zA-Z0-9+/=]+$/.test(v)))throw Error();
  if(typeof v==='number'&&!Number.isFinite(v))throw Error();
  if(Array.isArray(v)&&v.length>3000)throw Error();return v
 });
 let h=obj.progress,g=h?.voyage;
 const valid=(n,m)=>Number.isInteger(n)&&n>=0&&n<m;
 if(obj.game!=='雪渡'||obj.format!==1||!Array.isArray(h?.visited)||!h.visited.every(i=>valid(i,16))||!valid(h.last,16)||!h.options||!h.bells)throw Error();
 if(g&&(!Array.isArray(g.step)||g.step.length!==6||g.step.some(i=>!valid(i,12))||g.fork?.length!==6||g.fork.some(i=>![-1,0,1].includes(i))||g.track?.length!==2||g.track.some((n,c)=>![-1,c*3,c*3+1,c*3+2,10+c,20+c*3,21+c*3,22+c*3].includes(n))||!g.photos||Object.keys(g.photos).some(k=>!/^([0-5])-([0-9]|10)$/.test(k))||!Array.isArray(g.encounters)||g.sunset?.length!==2))throw Error();
 for(let a of [h.harbor,h.kyoto])if(a){if(!Number.isFinite(a.coins)||a.pose&&['x','z','yaw','pitch'].some(k=>!Number.isFinite(a.pose[k])))throw Error()}
 if(g?.tape&&(!Array.isArray(g.tape)||g.tape.length>10||g.tape.some(n=>!valid(n,10))))throw Error();
 if(h.views!==undefined&&!validViews(h.views))throw Error();
 return h
}
function refreshVault(){
 $('#importTrip').hidden=playing;$('#loadConfirm').hidden=true;$('#backupMessage').textContent=storeError?'自动保存不可用，请导出进度。':playing?'进度自动保存在本浏览器。可在标题画面导入。':'切换浏览器时，可在这里导入已导出的存档。'
}
$('#exportTrip').onclick=exportProgress;
$('#importTrip').onclick=()=>{if(!playing)$('#tripFile').click()};
$('#tripFile').onchange=async e=>{
 let file=e.target.files?.[0];if(!file||playing)return;e.target.value='';
 let note=$('#backupMessage'),ok=$('#loadConfirm');ok.hidden=true;
 try{
  if(file.size>5200000)throw Error();
  let h=verifyTrip(await file.text());if(playing)return;
  note.textContent='此存档已完成 '+(h.voyage?.step.reduce((a,b)=>a+b,0)||0)+' 段故事。确认后会替换当前进度，建议先导出。';
  ok.hidden=false;ok.onclick=()=>{
   if(playing||modal!=='options')return;
   try{localStorage.setItem(storage,JSON.stringify(h));save=h;location.reload()}catch{note.textContent='当前浏览器没有足够的空间，未导入。'}
  }
 }catch{note.textContent='无法读取，请选用本游戏导出的 JSON 存档。'}
};

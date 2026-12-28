// The puzzle sheet temporarily releases the FPS pointer. No time pressure on the walking routes.
function openPuzzle(j){
 town.puzzle={j};
 if(j===1)return melodyTrial();
 if(town.kyo)return j===0?rakeTrial():pipeTrial(4);
 return j===0?pipeTrial(3):winchTrial()
}
function solvedTrial(detail){
 let h=journal(),j=town.puzzle.j,paid=!h.solved.includes(j);
 if(paid)h.solved.push(j);
 credits(paid?720:120);town.aim=null;
 panel('bag',folio().puzzles[j][2],'完成　 /　＋'+(paid?720:120)+' 円',detail,[[allDone()?'拆开街坊回信':'回到街上',allDone()?endLetter:closeModal],['再来一次',()=>openPuzzle(j)],['街坊手帖',trailBook]])
}
function puzzleKey(e,k){
 if(!town.puzzle||k==='Escape')return false;
 e.preventDefault();if(e.repeat)return true;
 if(k==='KeyQ'){closeModal();return true}
 let q=town.puzzle;
 if(q.key)q.key(k);return true
}
function puzzleSheet(text,markup,extra=[]){
 let title=folio().puzzles[town.puzzle.j][2];
 panel('challenge',title,folio().roman+'　 /　 巷弄小事',text,extra.concat([['稍后再来　Q',closeModal]]),markup+'<div id="trialLine"></div>')
}
function trialLine(s){let el=$('#trialLine');if(el)el.textContent=s}
function liveTrial(q){return town?.puzzle===q&&modal==='townPage'&&town.page==='challenge'&&q.el===$('#trialLine')}
function pipeTrial(n){
 let q=town.puzzle,water=town.kyo;
 let seq=n===3?[0,1,4,3,6,7,8]:[0,4,5,1,2,3,7,6,10,9,8,12,13,14,15];
 let dirs=[-n,1,n,-1],base=Array(n*n).fill(0),turn=m=>((m<<1)&15)|(m>>3);
 for(let i=0;i<seq.length;i++){
  let k=seq[i];base[k]=(1<<(i?dirs.indexOf(seq[i-1]-k):3))|(1<<(i===seq.length-1?1:dirs.indexOf(seq[i+1]-k)))
 }
 let cells=base.map(v=>{let a=v||pick([3,5]);for(let j=floor(range(1,4));j;j--)a=turn(a);return a});
 let cur=0,hints=0,moves=0;
 puzzleSheet('从左上角接到右下角。点击格子顺时针旋转，也可以用方向键选格、E 转动。'+(water?'青色的竹筒里有水。':'橙色表示已经通电。'),'<div class="tube" style="--n:'+n+';--on:'+(water?'#2c949a':'#d47335')+'">'+cells.map((_,i)=>'<button data-cell="'+i+'" aria-label="第 '+(i+1)+' 格"></button>').join('')+'</div>',[['给我一点提示',()=>{let k=seq.find(i=>cells[i]!==base[i]);if(k!=null){cur=k;cells[k]=base[k];hints++;paint()}}]]);
 q.el=$('#trialLine');
 function paint(){
  let active=new Set();if(cells[0]&8)active.add(0);
  for(let k of active)for(let i=0;i<4;i++){
   let j=k+dirs[i];if(j<0||j>=cells.length||i===1&&k%n===n-1||i===3&&k%n===0)continue;
   if(cells[k]&(1<<i)&&cells[j]&(1<<((i+2)%4)))active.add(j)
  }
  $$('[data-cell]').forEach((el,k)=>{
   el.className=(cur===k?'at ':'')+(active.has(k)?'live':'');
   el.innerHTML='<svg viewBox="0 0 80 80"><g stroke="currentColor" stroke-width="12" fill="none">'+['V0','H80','V80','H0'].map((s,i)=>cells[k]&(1<<i)?'<path d="M40 40'+s+'"/>':'').join('')+'</g><circle cx="40" cy="40" r="8" fill="currentColor"/></svg>'
  });
  trialLine('转动 '+moves+' 次　·　提示 '+hints+' 次');
  if(active.has(cells.length-1)&&(cells.at(-1)&2))solvedTrial(water?'山泉通了，竹筒里传来第一声轻响。瀑布檐下的一串灯亮了。':'雪地里的信号灯一盏接一盏地亮了。从色内站往南，旧铁轨有了光。')
 }
 function twist(i){cur=i;moves++;cells[i]=turn(cells[i]);note(55+i,.01,.059,.25);paint()}
 $$('[data-cell]').forEach((el,i)=>el.onclick=()=>twist(i));
 q.key=k=>{if(['KeyE','Space','Enter'].includes(k))return twist(cur);cur=clamp(cur+({ArrowUp:-n,ArrowDown:n,ArrowLeft:-1,ArrowRight:1}[k]||0),0,n*n-1);paint()};
 paint()
}
function melodyTrial(){
 let q=town.puzzle,round=0,i=0,locked=false,generation=0,notes=town.kyo?[62,65,69,72,76]:[67,69,71,74,79];
 let tunes=Array.from({length:3},(_,j)=>Array.from({length:j+3},()=>floor(rand()*5)));
 puzzleSheet('看亮起的顺序，等播放结束后，用鼠标或数字键 1 至 5 复奏。共三句，弹错了可以再听。','<div class="tune">'+notes.map((n,i)=>'<button data-tone="'+i+'" style="height:'+(150-i*16)+'px">'+(i+1)+'</button>').join('')+'</div>',[['重听这一句',()=>play()]]);
 q.el=$('#trialLine');
 function ping(n){
  let b=$$('[data-tone]')[n];if(!b)return;
  b.classList.add('hit');note(notes[n],.004,.112,1.27);note(notes[n]+12,.012,.034,.53);
  setTimeout(()=>b.classList.remove('hit'),288)
 }
 function play(){
  let g=++generation;locked=true;i=0;
  trialLine('第 '+(round+1)+' 句　·　仔细听');
  tunes[round].forEach((n,j)=>setTimeout(()=>{if(liveTrial(q)&&g===generation)ping(n)},j*547+820));
  setTimeout(()=>{if(liveTrial(q)&&g===generation){locked=false;progress()}},tunes[round].length*547+800)
 }
 function progress(){trialLine('轮到你　 '+tunes[round].map((_,j)=>j<i?'●':'○').join('　'))}
 function hit(n){
  if(locked)return;
  ping(n);
  if(n!==tunes[round][i]){i=0;trialLine('再试一遍　·　也可以重听');return}
  i++;progress();
  if(i===tunes[round].length){
   if(++round===3)return solvedTrial(town.kyo?'最后一枚铃也响起来了。院口到堂前的灯替你照亮了回程。':'汽笛又能报时了。经过这里时，偶尔停一停，听铜管把曲子吹完。');
   play()
  }
 }
 $$('[data-tone]').forEach((b,j)=>b.onclick=()=>hit(j));
 q.key=k=>{if(/^Digit[1-5]$/.test(k))hit(+k.at(-1)-1);if(k==='KeyR')play()};play()
}
function winchTrial(){
 let q=town.puzzle,i=0,base=performance.now(),x=220,fall=0,target=332;
 puzzleSheet('吊钩会来回移动。等木箱对准金色落点，按 E 或点击放下。卸下三箱，错过落点可以继续试。','<canvas class="winch" width="500" height="242"></canvas>',[['放下木箱　E',drop]]);
 q.el=$('#trialLine');let c=$('.winch'),g=c.getContext('2d');c.onclick=drop;
 function drop(){if(!fall){fall=performance.now();filteredNoise(.17,.12,431)}}
 q.key=k=>{if(['KeyE','Space','Enter'].includes(k))drop()};
 trialLine('北滨码头　·　0 / 3');
 function run(t){
  if(!liveTrial(q))return;
  let level=fall?clamp((t-fall)/483):0;
  if(!fall)x=250+191*sin((t-base)*(.00154+i*.00039));
  g.fillStyle='#20384b';g.fillRect(0,0,500,242);
  for(let j=0;j<16;j++){
   g.fillStyle='#304f60';g.fillRect(33*j,137-14*cos(j*12.31),31,76);
   g.fillStyle='#ba986b';g.fillRect(33*j+8,153,5,5)
  }
  g.fillStyle='#567281';g.fillRect(0,201,500,41);
  g.fillStyle='#ffce6b';g.fillRect(target-45,196,90,8);
  g.fillStyle='#ffd58e3e';g.fillRect(target-45,0,90,196);
  g.fillStyle='#abbfc2';g.fillRect(x-2,0,4,49+108*level**2);
  let y=48+108*level**2;g.fillStyle='#df8c45';g.fillRect(x-22,y,44,40);g.strokeStyle='#703b2a';g.lineWidth=3;g.strokeRect(x-19,y+2,38,35);
  g.beginPath();g.moveTo(x-18,y+3);g.lineTo(x+18,y+36);g.moveTo(x+18,y+3);g.lineTo(x-18,y+36);g.stroke();
  if(level===1){
   let ok=abs(target-x)<=26;fall=0;filteredNoise(.21,.163,211);
   if(ok){note(69+4*i,0,.093,.48);i++;target=[332,116,254][i];base=t}
   if(i===3)return solvedTrial('最后一只木箱稳稳落在岸上。吊机停工，码头的值夜灯亮了。');
   trialLine((ok?'卸货完成':'偏了一点，再来')+'　·　'+i+' / 3')
  }
  requestAnimationFrame(run)
 }
 requestAnimationFrame(run)
}
function rakeTrial(){
 let q=town.puzzle;
 puzzleSheet('按住鼠标或手指梳理砂面，绕开三块庭石。梳过 70% 的白砂即可交工，也可以留下来继续画。','<canvas class="sand" width="624" height="352"></canvas>',[['交给守园人',done],['重新铺砂',()=>rakeTrial()]]);
 q.el=$('#trialLine');
 let c=$('.sand'),g=c.getContext('2d'),last=null,swept=new Set(),stones=[[137,147,50],[375,240,47],[464,93,39]],N=0;
 function stone(x,y){return stones.some(([X,Y,r])=>hypot(X-x,Y-y)<r+8)}
 for(let x=6;x<624;x+=12)for(let y=6;y<352;y+=12)if(!stone(x,y))N++;
 g.fillStyle='#dbc9a4';g.fillRect(0,0,624,352);
 for(let i=0;i<27000;i++){g.fillStyle=pick(['#9f805644','#ffffff4e']);g.fillRect(rand()*624,rand()*352,1.69,1.49)}
 function rocks(){
  for(let [x,y,r] of stones){
   for(let k=0;k<3;k++){g.fillStyle=['#795a37','#4a5949','#78806a'][k];g.beginPath();g.ellipse(x-k*3,y+8-k*7,r-k*5,r*.854-k*4,.16,0,tau);g.fill()}
  }
 }
 function stroke(x,y){
  if(!last)last=[x,y];let [a,b]=last,d=hypot(x-a,y-b),m=Math.ceil(d/4)||1;last=[x,y];
  for(let k=0;k<=m;k++){
   let u=lerp(a,x,k/m),v=lerp(b,y,k/m);if(stone(u,v))continue;
   for(let j=0;j<5;j++){
    let r=4+j*4;g.beginPath();g.arc(u,v,r,0,tau);g.lineWidth=1.3;g.strokeStyle=j%2?'#b0996d':'#efdeb9';g.stroke()
   }
   for(let X=floor(u/12)-2;X<=floor(u/12)+2;X++)for(let Y=floor(v/12)-2;Y<=floor(v/12)+2;Y++){
    let xx=6+X*12,yy=6+Y*12;
    if(xx>=0&&xx<624&&yy>=0&&yy<352&&!stone(xx,yy)&&hypot(xx-u,yy-v)<22)swept.add(Y*52+X)
   }
  }
  rocks();info()
 }
 function pct(){return floor(swept.size/N*100)}
 function info(){trialLine('已梳理 '+pct()+'%　 /　70%'+(pct()>=70?'　·　可以交工了':''))}
 function draw(e){let b=c.getBoundingClientRect();stroke((e.clientX-b.left)*624/b.width,(e.clientY-b.top)*352/b.height)}
 c.onpointerdown=e=>{c.setPointerCapture(e.pointerId);last=null;draw(e);filteredNoise(.47,.083,931)};
 c.onpointermove=e=>{if(c.hasPointerCapture(e.pointerId))draw(e)};
 function done(){if(pct()<70)return trialLine('再梳几道，当前 '+pct()+'%');journal().garden=c.toDataURL('image/jpeg',.74);updateGarden();solvedTrial('深雪把砂耙收好。回到庭边，你亲手画出的纹路还在。')}
 rocks();info();q.key=k=>{if(k==='KeyE')done()}
}
function updateGarden(){
 let t=town;if(!t.kyo||!t.log.garden)return;
 let m=t.raked;
 if(!m){m=t.raked=new T.Mesh(new T.PlaneGeometry(14.68,13.72),new T.MeshBasicMaterial());scene.add(m);m.position.copy(v(-32,.322,98));m.rotation.x=-PI/2}
 let tex=new T.TextureLoader().load(t.log.garden);texes.push(tex);m.material.map?.dispose();m.material.map=tex;m.material.needsUpdate=true
}


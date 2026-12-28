function duty(test){
 let j=journal();
 if(test==='rail')return [life().tickets,'帮忙验票',railWork];
 if(test==='cook')return [life().orders,'值班做饭',()=>cookMenu(true)];
 if(test==='song')return [j.song,'打开纸带',musicBoard];
 if(test==='tea')return [town.f.sato.tea,'开始值班',teaOrders];
 if(test==='wish')return [town.f.sato.stamp,'许个愿',stoneWish];
 if(test==='dye')return [j.dye,'开始染布',dyeBoard];
 let i=Number(test.at(-1));
 return [j.solved.includes(i),'动手 · '+folio().puzzles[i][2],()=>openPuzzle(i)]
}
function fragments(a,done){
 let chunks=a.test.slice(1).split('|'),order=chunks.map((v,i)=>i),next=0;
 for(let n=order.length-1;n>0;n--){let j=floor(rand()*n);[order[j],order[n]]=[order[n],order[j]]}
 function press(i){
  if(i!==next){note(45,0,.053);$('#rebuild').textContent=chunks.slice(0,next).join('')+'　·　再想想前后顺序';return}
  next++;note(63+i*3,0,.072);
  if(next===chunks.length)return done();
  $('#rebuild').textContent=chunks.slice(0,next).join('')+'…';$$('#answers button')[order.indexOf(i)].disabled=true
 }
 panel('bag',a.title,a.tag,a.text+'<br>按顺序拼回纸条。',order.map(i=>[chunks[i],()=>press(i)]).concat([['稍后继续',closeModal]]),'<div class="railSign" id="rebuild">空白纸带</div>')
}
function fineTune(a,done){
 let goal=+a.test.slice(1),pos=goal>48?18:84,lock=0,values=[goal,goal>46?goal-27:goal+32];
 function draw(){
  let ok=abs(pos-values[lock])<=2,g=$('#needleTrack'),s=$('#alignMark');
  g.style.setProperty('--goal',values[lock]+'%');g.style.setProperty('--pos',pos+'%');
  g.classList.toggle('ok',ok);s.textContent=(lock?'第二层':'第一层')+'　'+(ok?'已对准，按下固定':pos>values[lock]?'向左调小':'向右调大');
  $('#adjust').value=pos
 }
 function turn(d){pos=clamp(pos+d,0,100);note(51+round(pos*.24),0,.043,.153);draw()}
 function fix(){
  if(abs(pos-values[lock])>2){note(44,0,.05);return}
  if(++lock===2)return done();
  note(79,0,.06);draw()
 }
 panel('bag',a.title,a.tag,a.text+'<br>拖动下方滑杆，或用按钮把白线与金线重合，依次固定两层。',
 [['− 10',()=>turn(-10)],['＋ 10',()=>turn(10)],['− 2',()=>turn(-2)],['＋ 2',()=>turn(2)],['固定',fix],['返回',closeModal]],
 '<div class="tuner"><p id="alignMark"></p><div id="needleTrack"></div><input type="range" min="0" max="100" aria-label="精调" id="adjust"></div>');
 $('#adjust').oninput=e=>{pos=+e.target.value;turn(0)};draw()
}
function musicKeys(a,done){
 let notes=a.test.slice(1),next=0,ys=[0,62,69,74],hit=n=>{note(ys[n],0,.104,.75);if(n!==+notes[next]){next=0;note(45,.062,.051)}else if(++next===notes.length)return done();showBar()};
 function showBar(){$('#beats').innerHTML=[...notes].map((v,i)=>'<b class="'+(i<next?'sent':i===next?'turn':'')+'">'+v+'</b>').join('')}
 function demo(){[...notes].forEach((n,i)=>note(ys[n],i*.316,.06,.72))}
 panel('work',a.title,a.tag,a.text+'<br>依次点亮纸谱。错音从头开始，可重复试听。',[[ '低音',()=>hit(1)],['中音',()=>hit(2)],['高音',()=>hit(3)],['试听',demo],['返回',closeModal]],'<div id="beats"></div>');showBar();demo()
}
function worldTokens(){
 let g=voyage(),c=cityId(),places=c?[[[-16.5,71.7],[37,50]],[[17.1,-3.4],[46,120]],[[7.1,35.5],[-32,146]]]:[[[-35,227],[-86,22]],[[-51,2],[-88,21]],[[-83,39.2],[8,143]]];
 places.forEach((pair,k)=>pair.forEach(([x,z],b)=>{
  let i=k+c*3,col=['#348cc4','#ffa73f','#f65943'][k];
  let m=separate(()=>{
    cyl(0,0,0,.055,.054,2.27,inkWood,7);box(0,2.12,0,1.18,.069,.082,brassK);
    for(let a of [-1,1]){
     cyl(.471*a,1.48,0,.156,.173,.59,col,9);for(let y of [1.47,1.75,2.04])cyl(.471*a,y,0,.18,.18,.038,'#ffe8af',10);
     box(.471*a,1.241,0,.14,.437,.023,col)
    }
  });m.userData.dynamic=true;m.position.copy(v(x,c?kHeight(x,z):westY(x),z));
  updates.push(time=>{let f=volumes()[i];m.visible=!!f&&g.fork[i]===b&&g.step[i]===f.scenes.length;m.rotation.y=.26*sin(time*1.82)})
 }));
 if(!c)updates.push(u=>{if(g.step[1]===11&&journal().song&&u>(town.birdTime||0)&&hypot(player.x-places[1][g.fork[1]][0],player.z-places[1][g.fork[1]][1])<4){town.birdTime=u+24;playStrip(journal().song)}});
 celebration(c)
}
const detours=[
 [[-82.5,47,'三角市场'],'风雪里的摊灯','风雪吹断了照明线，摊主借来一台旧发电机。','调81','一排摊灯在雪里慢慢亮起来。'],
 [[-89,23,'小樽站台'],'迷路的乘客','小孩把回程票剪成了一只小狗。拼好留在背面的地址。','文小樽|船见坂|坡顶|第三盏灯','他牵上奶奶的手，给你一张折纸的车票。'],
 [[-35.5,214,'海上木桥'],'漂流瓶','浪把装着乐谱的小瓶子冲上来。让海鸟听听这支曲子。','拍122313','瓶底有一张去南方的旧车票。'],
 [[-17,67,'柳下朱桥'],'柳下的落款','桥边摊主捡到一张晕开的画。用钤印的方向辨认题字。','文春来|先有风|吹过|桥下水','摊主把它夹进了账本，留着送给清早收菜的人。'],
 [[18.4,36,'八坂小社'],'晚风里的铃铛','一只纸鹤在铃绳上左右摇晃。试着让铃声和竹笛唱和。','拍313223','灯火点亮了折纸上的愿望。'],
 [[-32,147,'嵯峨野'],'竹管试音','林间风向变了，重新校准风笛。','调33','竹匠把第一支短笛别在你的车把上。']
];
const timeRules=['风雪','白天','夜晚','夕照','灯夜','朝雾'];
function availableEncounter(i){
 let f=town.f;return [f.weather>1,f.sky<3,f.sky>=3,f.sun===0,f.sun===2,f.sun===1][i]
}
function encounterMenu(){
 let c=cityId(),g=voyage();
 panel('bag','途中偶遇','风与时刻　 /　 '+folio().name,'这些事只在特定天气或时段发生。点选未遇见的事件可直接等到当时，或按 T 自由调整。',detours.slice(c*3,c*3+3).map(([l,s],j)=>{
  let i=c*3+j;return [(g.encounters.includes(i)?'✓ ':availableEncounter(i)?'此刻 · ':'')+s+' / '+timeRules[i],()=>{
   let t=town;if(g.encounters.includes(i))return panel('bag',s,l[2],detours[i][4],[['返回',encounterMenu]]);
   if(c)t.f.sun=[0,2,1][j];else if(!j)t.f.weather=1.86;else{t.f.sky=j===1?1:4;t.f.minutes=0;t.warp++}
   goScene(20+i)
  }]
 }).concat([['返回',taleBook]]))
}
function extraClue(i){
 let c=cityId();
 if(i>=20){let [loc,title,text,test]=detours[i-20];return {loc,title,text,test,tag:timeRules[i-20]+'　 /　 途中偶遇',i,j:0}}
 let loc=c?[24,106,'清水舞台']:[-199,24,'天狗山展望台'];
 return {loc,title:c?'灯照花影':'遥远的回声',text:'去'+loc[2]+'听听朋友们留给你的话。',i,j:0}
}
function extraScene(a){
 if(a.i<20)return sunsetPage();
 let k=a.i-20,g=voyage();
 if(!availableEncounter(k))return panel('bag',a.title,timeRules[k],'时辰已经变了。可以再等一阵。',[['选择时辰',encounterMenu],['先离开',closeModal]]);
 let fn={'文':fragments,'调':fineTune,'拍':musicKeys}[a.test[0]];
 fn(a,()=>{
  if(g.encounters.includes(k))return closeModal();
  g.encounters.push(k);g.track[cityId()]=-1;town.aim=null;credits(720);
  if(k===0){town.f.weather=1;persist()}
  panel('bag',a.title,'途中偶遇　＋720 円',detours[k][4],[['收下',closeModal],['再逛逛',encounterMenu]])
 })
}
function closingPage(){
 let c=cityId(),a=extraClue(10+c);
 panel('bag',a.title,folio().name+'　 /　 尾声',a.text,[[a.loc[2]+' · 出发',()=>goScene(a.i)],['双城车票',journeyDesk],['返回',taleBook]])
}
function sunsetPage(){
 let g=voyage(),c=cityId();
 let lines=c?['枫寄来两包新茶，纸上留了一圈淡淡的水痕。','雅人刻了一块小版，印上去才看见，画面里的人是你。']:['冬子在山脚那头把手电亮了三次。一短，两长。','陆敲响木盒，澄海把相机架在栏杆上。这一次，大家都在画面里。'];
 function choose(j){
  g.sunset[c]=j;g.track[c]=-1;town.aim=null;
  if(c)town.f.sun=2;else{town.f.sky=4;town.f.minutes=0;town.warp++}
  town.fireAt=elapsed;player.pitch=.08;player.yaw=c?PI:PI/2;persist();closeModal();
  [60,64,67,72,69,67,76,72,79].forEach((n,k)=>note(n,k*.32,.068,2.53));
  notifyUser(g.sunset.every(v=>v>=0)?'双城尾声已齐　·　Y 打开双城车票':'另一座城的旅程　·　Y 打开双城车票',5120)
 }
 panel('bag',c?'山上的暮色':'海湾在脚下',folio().name+'　 /　 尾声',lines.join('<br>')+'<br>三份纪念都收好了。今晚用什么颜色回应他们？',[['琥珀色',()=>choose(0)],['月白色',()=>choose(1)]],
 '<div class="souvenirs">'+volumes().slice(c*3,c*3+3).map((a,i)=>'<span>'+a.endings[g.fork[i+c*3]]+'</span>').join('')+'</div>')
}
function celebration(c){
 let g=voyage();
 for(let j=0;j<52;j++){
  let m=separate(()=>{cyl(0,0,0,.135,.194,.352,j%3?'#ffe197':'#ff674b',6);box(0,.04,0,.233,.113,.312,'#fff9d6')});
  m.userData.dynamic=true;
  updates.push(u=>{
   let t=u-(town.fireAt??-100),on=t<22&&t>0;
   m.visible=g.sunset[c]>=0&&(on||j<14&&uniforms.day.value<.55);
   if(!m.visible)return;
   let a=on?t*.091+j*.247:j*.247+u*.019,r=on?clamp(t*.68-j*.017):.94;
   let d=(on?5:13)+j%9*1.92,side=sin(j*4.83)*d*.78+1.48*sin(a*3);
   m.position.copy(v(c?24+side:-199+d,(c?14.4:33.98)-1.52+((a%1)*12.62),c?106-d:24+side));
   m.rotation.y=a*3;m.scale.setScalar(r);m.scale.x*=g.sunset[c]?1.64:1;
  });
  let prev=-1,col=m.geometry.attributes.tint,base=col.array.slice();
  updates.push(()=>{if(prev!==g.sunset[c]){prev=g.sunset[c];col.array.set(base);if(prev===1)for(let i=0;i<col.count;i++)col.setXYZ(i,.61,.88,1);col.needsUpdate=true}})
 }
}

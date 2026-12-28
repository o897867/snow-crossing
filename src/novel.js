// Each address may be a scheduled resident, a landmark, or a branch of the route.
const chapter=(name,who,color,endings,scenes)=>({name,who,color,endings,scenes});
const winters=[
chapter('迟到三十年的句号','冬子','#973a36',['灯塔的回电','站台的留言'],[
 [0,'取出纸袋','冬子用两根指头压住袋口。“最后一班车开走那晚，电报只剩一个字没打完。你愿意替我找找，收报的人后来去了哪里吗？”'],
 [[-85,25.6,'小樽站 · 站务室'],'翻找值班簿','站务员请你顶一班，再帮你开旧柜。完成一轮验票后，在这里重新按 E。','rail'],
 [[-91,20,'雪国站台'],'复原旧电文','潮湿的纸带黏在站台夹层，揭下来时成了四截。','文末班车开出前|把蓝围巾|系在靠海的|那根灯柱上'],
 [[-116,84,'船见坂'],'比对坡道','纸袋夹着一张没有路名的素描。顺着下坡望，轨道越过街口，一直通到蓝色的海。',[-74,2,84,'朝下坡取景']],
 [[-32,56,'色内站迹'],'接通老线路','听筒里有人在敲铁轨。把两个指针停在同一条金线上。','调37'],
 [[-32.5,75.4,'绢枝'],'辨认笔迹','“围巾啊。冬子她弟每次出海都要忘东西。这次他带齐了行李，忘记说回家是哪天。”'],
 [[-17.08,122,'吉野'],'查当年的船期','吉野从账册间抖落一枚扁平的贝壳。背面刻着一间番屋，屋脊上有一只海鸥。','文船在|大雪停后|靠了|祝津的岸'],
 [[-40,192,'祝津番屋'],'擦去窗上的盐','屋里的老人说，冬子的弟弟去年把船交给了女儿。“那条蓝围巾还在，你看。”窗前是一段褪了色的布。'],
 [[-35.5,209,'海上木桥'],'替冬子回信','侄女愿意带那张纸带回海上，也愿意把它留在站台。你把电文的最后一个字放在哪里？',['选','给海上的家人打灯','给候车的人留一盏灯']],
 [[[-34,227,'日和山灯塔'],[-88,22,'候车室']],'发出最后一拍',['光从桥面掠过去。你在灯罩背后碰到了那枚凉凉的铜键。','进站铃响时，你按下老电键。最后的一个字，原来是「好」。'],'拍13121'],
 [0,'递回纸袋',['冬子望着北方，忽然笑了。“她刚回了我一个好。我们家发电报真省钱。”以后，灯塔下会留着那抹蓝。','“那就留在站里。说不定明天就有人等到了。”冬子把围巾系上候车室的灯。']]
]),
chapter('留一拍给雪','陆','#276766',['街头的整点','掌心的发条'],[
 [1,'听一只空盒','“我爸的钟越走越慢。他要我换掉整条发条。”陆把盒子倒过来，一枚细小的黄铜齿落进手心。'],
 [[-52.8,0,'蒸汽钟'],'测量慢掉的一拍','钟声一直在第四拍迟疑。先敲铜、木、铜，再让最后一颗齿咬住。','拍1213'],
 [[-57.2,6.2,'修平'],'打开发条图','修平把图纸折成了小船。“迟一点难道不好？他小时候等不到整点就睡着，我只好一天比一天往前调。”'],
 [[-32,16,'旧手宫线'],'采一段铁轨的声音','把铁轨里的低音从鞋底摩擦的杂音里挑出来。','调68'],
 [[-5.48,75.51,'玻璃学徒怜'],'挑共鸣片','怜把玻璃片一一排在手背。薄的一片像雨，厚的像两只杯子轻轻碰在一起。','拍123321'],
 [[21,111,'北滨码头'],'录下起重机','生锈的钢缆拧在一起，恰好补上缺的一拍。','调24'],
 [[-48.5,121.66,'雪平的工作台'],'组装木盒','雪平刨下最后一条木屑。按内到外的顺序装回机芯。','文铜轴入槽|拧好发条|放入音梳|合上木盖'],
 [1,'决定演奏的地方','陆在桌上画了一只鸟和一座钟。“我只有一枚旧发条。你希望谁能听到它？”',['选','挂在街头，人人都听得到','做只木鸟，让父亲带走']],
 [[-56,12.68,'八音盒工房'],'写八拍纸带','点孔作曲，装入蒸汽钟试音，再回到这里按 E 取下纸带。','song'],
 [[[-52.8,-1,'蒸汽钟'],[-87,23,'候车室']],'上紧发条',['陆把试好的纸带绕进钟座，街上一串脚步跟着慢了半拍。','开往札幌的车还没来。木鸟先在修平的大衣口袋里叫了一声。'],'拍132213'],
 [1,'收下备用钥匙',['“以后每次有人抬头，我就知道，钟走得刚好。”陆在钟下装起琥珀色的鸟巢。','“爸说他还想学修玩具。我们约好，周三关店。”站里的木鸟会为每个旅人唱一小段。']]
]),
chapter('照片里的人','澄海','#77516a',['靠窗的座位','远行的底片'],[
 [2,'借一卷胶片','“明天我要去京都读摄影。这卷只剩三张了，帮我拍一拍我从来没拍过的东西吧。”澄海不肯说自己想不想走。'],
 [[-147,84,'船见坂高处'],'第一张 · 上学路','她总是从这里滑下去。她说最怀念的是摔倒时看到的天空。',[-90,3.1,84,'沿长坡看向海面']],
 [[-82.47,68.31,'三角市场北口'],'替父亲值个班','一平今天在教新学徒。帮他做一班饭，收工后在北口再按 E。','cook'],
 [3,'问起那张空椅子','一平把碗从左手换到右手。“她妈坐这里记账，后来她坐这里写作业。我一转身就看得见她。”'],
 [[-82.6,42,'市场南口'],'第二张 · 忙碌的早晨','把窄窄的过道放在画面中央。那头有一把椅子。',[-82.59,1.6,61,'朝市场深处看']],
 [[-14,104,'运河公园'],'显影第一张','在暗袋里把两层胶片对齐，让坡道显出来。','调73'],
 [[-40,192,'祝津番屋'],'找到旧相纸','一平年轻时就是在这里学的切鱼。背面的字被水冲散了。','文我第一次|离开家|走了不到|一碗汤的路'],
 [2,'挑最后的取景地','“要是拍下那把椅子，我大概就更舍不得了。”澄海犹豫了一下，还是把相机递给你。',['选','回市场，请父亲坐下','去栈桥，拍一张离岸的船']],
 [[[-82.6,61,'市场摊位'],[8,143,'港口栈桥']],'第三张 · 明天',['那双手终于歇了一阵。','水面上最后一道波纹也散开了。'],['镜',[-82.6,1.4,68,'取景食堂北口'],[20,4.8,121,'回头看港口的吊机']]],
 [[-7.52,-1.6,'久美'],'冲洗底片','久美关掉红灯。“在京都想家的时候，闻一闻纸袋。它会一直有海带汤的味道。”','调54'],
 [2,'把照片送给她',['她指着第三张。“我明年要坐在他旁边，再拍一张。”市场门外多了一盏纸灯。','“明天我会拍第一张到岸的照片。你等我寄回来吧。”栈桥尽头多了一盏送行灯。']]
])];
const voyage=()=>save.voyage;
function initStory(){
 let g=save.voyage={step:[0,0,0,0,0,0],fork:[-1,-1,-1,-1,-1,-1],track:[-1,-1],photos:{},encounters:[],sunset:[-1,-1],final:-1,minutes:0,...save.voyage};
 while(g.step.length<6){g.step.push(0);g.fork.push(-1)}
}
const volumes=()=>typeof springs==='undefined'?winters:winters.concat(springs);
const cityId=()=>+!!town.kyo;
const cityComplete=i=>volumes().slice(3*i,3*i+3).length===3&&volumes().slice(3*i,3*i+3).every((a,j)=>voyage().step[3*i+j]>=a.scenes.length);
const tracking=()=>voyage().track[cityId()];
function clueAt(i,j=voyage().step[i]){
 let a=volumes()[i],s=a.scenes[j];if(!s)return null;
 let [loc,title,text,test]=s,b=max(0,voyage().fork[i]);
 if(Array.isArray(loc?.[0]))loc=loc[b];
 let npc=typeof loc==='number'?loc:-1;
 if(npc>=0){let r=town.citizens[npc];loc=[r.x,r.z,residents[npc][0]]}
 if(Array.isArray(text))text=text[b];if(test?.[0]==='镜')test=test[1+b];
 return {loc,title,text,test,npc,i,j,color:a.color,tag:a.who+'　 /　 '+a.name}
}
function chapterNow(){
 let i=tracking();if(i===-1)return null;
 if(i>=10)return extraClue(i);
 return clueAt(i)
}
function storyOptions(n){
 let i=tracking();
 if(i>=0&&i<3&&clueAt(i)?.npc===n)return [['继续 · '+winters[i].name,openScene]];
 if(n<3&&voyage().step[n]===0)return [['故事 · '+winters[n].name,()=>{voyage().track[0]=n;openScene()}]];
 return []
}
function storyHUD(){
 if(!peace&&!town.aim&&!town.hearing&&!town.food&&!town.event&&!town.shot&&!town.seat&&tracking()===-1&&!modal&&elapsed>(town.nextEventCheck||0)){
  town.nextEventCheck=elapsed+2;
  for(let i=cityId()*3;i<cityId()*3+3;i++){
   let [x,z]=detours[i][0];if(availableEncounter(i)&&!voyage().encounters.includes(i)&&hypot(player.x-x,player.z-z)<6){
    voyage().track[cityId()]=20+i;notifyUser('偶遇 · '+detours[i][1]+'　　Y 查看');break
   }
  }
 }
 let a=chapterNow(),el=$('#taleTab'),text=(a?a.title+'　·　':(town.kyo?'花见手帐':'雪国日记')+'　')+'Y';
 if(el.textContent!==text)el.textContent=text;
 if(!town.kyo&&town.ride)return;
 let r=town.storySpot;if(!a||!r||town.food||town.event||town.shot||town.seat)return;
 let d=hypot(player.x-r.x,player.z-r.z);
 if(d<1.96&&town.target!==r&&(a.i<20||!town.target)){
  town.target=r;$('#reticle').classList.add('hit');hint('tale'+a.i+'-'+a.j,'',[[r.name+'　 E',interact]])
 }
}
function volumeKey(e,k){
 if(k!=='KeyY'||town.food||town.event||modal&&modal!=='townPage')return false;
 if(!e.repeat){if(town.shot)cancelPlate();if(modal)closeModal();else taleBook()}return true
}
function goScene(i){
 let g=voyage();g.track[cityId()]=i;let a=chapterNow();persist();
 if(!a)return taleBook();
 if(town.seat)stand();if(town.hearing)dropTape();
 guideTo(...a.loc);town.aim.story=true;if(a.npc>=0)town.aim.citizen=a.npc
}
function lifeExtras(){
 let t=town,g=voyage(),c=cityId();
 let r=t.storySpot=spot(0,0,'',openScene,2.87,1.38);r.tale=true;r.available=()=>!!chapterNow();
 let m=separate(()=>{
  box(0,0,0,.48,.344,.062,'#ffd588');
  for(let side of [-1,1]){box(.105,0,side*.036,.058,.344,.01,'#af3829');box(-.086,.045,side*.036,.193,.024,.018,inkWood);box(-.086,-.022,side*.036,.193,.024,.018,inkWood)}
 });m.userData.dynamic=true;
 updates.push((u,dt)=>{
  if(!modal)g.minutes+=(dt||0)/60;
  let a=chapterNow();if(!a){m.visible=false;return}
  let [x,z]=a.loc;
  Object.assign(r,{x,z,room:t.kyo?kInside(x,z):atShop(x,z),name:'手记 · '+a.title});
  m.visible=!peace&&!t.shot&&hypot(player.x-x,player.z-z)<24;
  if(m.visible){m.position.copy(v(x,(c?kHeight(x,z):westY(x))+2.69+.089*sin(u*2.85),z));m.rotation.y=-player.yaw}
 });
 worldTokens();cityAtmosphere();updates.push((u,dt)=>hearField(dt));if(chapterNow()){let {loc:[x,z,name],npc}=chapterNow();t.aim={x,z,name,story:true};if(npc>=0)t.aim.citizen=npc}
}
function taleBook(){
 let c=cityId(),g=voyage(),list=volumes().slice(3*c,3*c+3),i=tracking(),a=chapterNow();
 let actions=list.map((v,j)=>{
  let k=3*c+j,r=clueAt(k);
  return [v.who+' · '+v.name+'　'+(r?(i===k?'→ ':'')+g.step[k]+'/'+v.scenes.length:'完'),()=>chapterPage(k)]
 });
 if(a)actions.unshift(['继续　'+a.title+'　·　'+a.loc[2],()=>goScene(i)]);
 actions.push([cityComplete(c)?g.sunset[c]<0?'去看本城尾声':'重温尾声':'途中偶遇　·　'+g.encounters.filter(n=>floor(n/3)===c).length+'/3',()=>cityComplete(c)?closingPage():encounterMenu()]);
 if(cityComplete(c))actions.push(['途中偶遇',encounterMenu]);
 actions.push(['双城车票与纪念册',journeyDesk],['随身听　Z　'+(g.tape?.length||0)+'/10',tapeMenu]);
 if(i!==-1)actions.push(['暂时收起路标',()=>{g.track[c]=-1;town.aim=null;persist();closeModal()}]);
 actions.push(['继续散步',closeModal]);
 let dots=list.map((v,j)=>'<div style="--c:'+v.color+'"><b>'+v.who+'</b>'+v.scenes.map((s,m)=>'<i class="'+(m<g.step[3*c+j]?'lit':'')+'"></i>').join('')+'</div>').join('');
 panel('bag',c?'花见手帐':'雪国日记',(c?'KYOTO':'OTARU')+'　 /　 双城物语　 '+(c?'下':'上')+' 卷',a?a.text:'选一段故事，沿路标走到金色的手记旁按 E。随时换线，进度会留下。',actions,'<section class="threads">'+dots+'</section>')
}
$('#taleTab').onclick=()=>{if(town&&!town.ride)taleBook()};
function chapterPage(i){
 let a=volumes()[i],q=clueAt(i),g=voyage(),n=g.step[i],b=g.fork[i];
 let html=a.scenes.slice(0,n).map((s,j)=>{let t=clueAt(i,j),img=g.photos[i+'-'+j];return '<details><summary>'+t.title+'</summary>'+t.text+(img?'<img src="'+img+'">':'')+'</details>'}).join('');
 let choices=q?[[q.loc[2]+' · '+q.title,()=>goScene(i)]]:[['查看双城纪念',journeyDesk]];
 if(!q)choices.push(['换个选择重玩本篇',()=>panel('bag','回到分岔处',a.name,'将重置本篇最后的选择和对应尾声。已获得的报酬、朋友与其他篇章保留。',[['先不改',()=>chapterPage(i)],['回到选择',()=>{g.step[i]=a.scenes.findIndex(s=>s[3]?.[0]==='选');g.fork[i]=-1;for(let n=g.step[i];n<a.scenes.length;n++)delete g.photos[i+"-"+n];g.sunset[cityId()]=-1;g.final=-1;goScene(i)}]])]);
 panel('bag',a.name,a.who+'　 /　 '+n+' of '+a.scenes.length,q?q.text:'终章 · '+a.endings[b],choices.concat([['返回手记',taleBook]]),html?'<div class="reread">'+html+'</div>':'')
}
function openScene(){
 let a=chapterNow();if(!a)return;
 if(a.i>=10)return extraScene(a);
 let {i,j,title,tag,text,test}=a;
 let done=(b=-1)=>finishScene(a,b),actions=[['记下来',()=>done()]];
 if(test?.[0]==='选')actions=test.slice(1).map((s,k)=>[s,()=>done(k)]);
 else if(Array.isArray(test))actions=[['举起相机',()=>{closeModal();startPlate(0);town.shot.memory=a}]];
 else if(test?.[0]==='文')return fragments(a,done);
 else if(test?.[0]==='调')return fineTune(a,done);
 else if(test?.[0]==='拍')return musicKeys(a,done);
 else if(test){
  let [ok,s,fn]=duty(test);if(!ok)actions=[[s,fn]];else {text+='　✓ 已经完成。';actions=[['交给对方',()=>done()],[s,fn]]}
 }
 panel('bag',title,tag+'　 /　 '+(j+1),text,actions.concat([['等一等',closeModal]]))
}
function finishScene(a,b=-1){
 let {i,j}=a,g=voyage(),arc=volumes()[i];if(g.step[i]!==j)return;
 if(b>=0)g.fork[i]=b;g.step[i]++;
 let q=clueAt(i),last=!q;
 if(last){g.track[cityId()]=-1;if(i<3)life().bonds[i]=min(5,life().bonds[i]+2)}
 town.aim=null;
 let paid=g.paid??={},id=i+'-'+j,fee=paid[id]?0:last?1100:a.test?230:80;paid[id]=true;credits(fee);
 if(last&&i===1&&journal().song)playStrip(journal().song);
 panel('bag',last?arc.endings[g.fork[i]]:a.title,arc.name+'　·　'+g.step[i]+' / '+arc.scenes.length+(fee?'　＋'+fee+' 円':''),last?a.text:q.loc[2]+'　/　'+q.title+'<br>'+q.text,
  last?[[cityComplete(cityId())?'本城尾声':'打开手记',cityComplete(cityId())?closingPage:taleBook],['继续散步',closeModal]]:[['去找'+q.loc[2],()=>goScene(i)],['先自由逛逛',closeModal]],
  g.photos[id]?'<img class="pagePhoto" src="'+g.photos[id]+'">':'')
}

function afterwords(i){
 let g=voyage(),a=winters[i];if(!a||g.step[i]<a.scenes.length)return '';
 return [['昨天凌晨又收到一封电报。她说船上一切都好，句号还是敲得很重。','候车的时候，孩子们会往那条围巾底下塞纸条。现在我每天都有信读。'],['雪天经过钟下的人总要停一停。原来每个人心里，都有自己的整点。','爸把木鸟放在了修理台旁。我再也不用说第二遍“该吃饭啦”。'],['我已经给那把椅子留了相框里的位置。明年你还愿意来替我们拍照吗？','收到我寄来的照片了吗？离开码头再回头，就看得见整座城了。']][i][g.fork[i]]
}

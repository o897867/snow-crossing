// The clock belongs to the Otaru save. Changing light manually is a time skip, with no penalty.
const life=()=>save.harbor.living;
const residents=[
 ['冬子','旧站的电报员','#993845','#efe0c2',0,[[-86,24,'站内'],[-81.76,54,'市场'],[-31.78,52,'色内站'],[-14.22,114,'运河公园'],[-88.11,21.89,'检票口']],['你听见过敲在铁轨上的冰吗？离得很远，也能传过来。','以前我总把每一个句号都敲得很重。这样读信的人就知道，可以歇一口气。','谢谢你还来找我。我开始喜欢这座不会再发车的小站了。']],
 ['陆','钟表匠的儿子','#28686a','#ffd273',3,[[-46.04,5,'工房东侧'],[-55.9,8.02,'八音盒工房'],[-53.86,1.67,'蒸汽钟'],[-5.24,41,'钟楼'],[-58.8,5.9,'工房门前']],['同一支曲子，装在木盒里和玻璃盒里，听起来差很多。','我其实更想给玩具修发条。修好后，孩子们会把它们取走。','你听见了吗？第三拍松了一下，那是我故意留下的呼吸。']],
 ['澄海','准备远行的摄影师','#6f426a','#eb9c63',1,[[-147,82.3,'船见坂'],[-84,34.5,'站前'],[-2.2,56.6,'石仓对岸'],[15.91,93,'北运河桥'],[-70.3,23,'车站前街']],['照片里总有一件当时没看见的小事。','我拍了那么多清晨，竟然没有一张家里饭桌的照片。','下次我们交换相机吧。想知道我住的街道在你眼里是什么颜色。']],
 ['一平','渔市料理人','#31536e','#e5d0aa',2,[[-82.89,67,'三角市场北口'],[-82.6,45,'三角市场南口'],[-78.88,36,'站前路口'],[17.16,-18.7,'夜市'],[-9.27,-16,'旅馆前']],['把鱼切开前先想一想，吃这碗饭的人有没有冻着。','有时候汤太烫，大家反而愿意坐得久一点。','我给你留了个看得见街口的位置。']],
 ['南','山上的巡灯员','#635448','#f6a642',4,[[-194.7,31.6,'山顶站'],[-198,80,'参道'],[-197.93,99,'天狗山神社'],[-191,37.8,'观景台'],[-196,27.56,'山顶站']],['夜里最早亮起来的，通常是鱼铺。','有一盏灯会闪三下。那是我家在问我冷不冷。','要是你明天还来，我就把那只旧望远镜借给你。']]
];
const goods=['甜虾','鲑鱼','扇贝','昆布','米','黄油'],prices=[148,190,132,75,65,90];
const weatherNames=['晴空','细雪','风雪'];
function initLife(h){
 h.living={day:1,seen:{},bonds:[0,0,0,0,0],gifted:{},stock:[0,0,0,0,0,0],orders:0,tickets:0,meals:[],sales:0,lease:0,decor:[],gift:[],wages:0,known:[],autoWeather:true,...h.living};
 initStory();town.citizens=[];town.warp=0;town.snowWind=0
}
function newMorning(){
 let h=life();h.day++;h.seen={};h.gifted={};town.warp++;
 if(h.autoWeather)town.f.weather=[1,0,1,1.86,1][(h.day-1)%5];
 if(h.lease>0)h.lease--;persist()
}
function setupLife(){
 let t=town,h=life();
 for(let i=0;i<residents.length;i++){
  let [name,role,c,s,fav,slots]=residents[i],phase=-1,w=-1,start=slots[t.f.sky].slice(0,2);
  person(53+i,[start,start],c,s,PI,{name:'交谈 · '+name,act:()=>neighborMenu(i),timetable:(x,z)=>{
   if(phase===t.f.sky&&w===t.warp)return;
   let skip=w!==t.warp;phase=t.f.sky;w=t.warp;
   let [u,v]=slots[phase],pts=walkingRoute(u,v,{x,z});
   return {pts:skip?[pts.at(-1)]:pts,warp:skip}
  }});
  t.citizens.push(t.walkers.at(-1))
 }
 for(let i=0;i<5;i++){
  let z=44.64+i*4.67;
  person(61+i,[[-82.99,z],[-83.02,z+1.57]],['#784b44','#575168','#8e3634'][i%3],'#e1c192',i%2?1.52:-1.55,{name:'市场客人 · 随口聊聊',act:()=>talk('逛市场的人','稻穗 / 三角市场',['我每次来，都在最里面的桌子旁站一阵。','买菜前可以看看今天的行情，价格每天都不同。','摊位在两侧，朝案板看。','旅馆的千代让我捎两块黄油。','买齐三样食材，可以借旅馆的厨房。','站里刚好缺个验票的帮手。'][i],[['去站台',()=>guideTo(-90.44,24,'雪国站台')],['再会',closeModal]])})
 }
 spot(-85,26.21,'站务室 · 兼职验票',railWork,2.426,1.48);
 spot(-83.72,69.63,'食堂 · 料理值班',()=>cookMenu(true),2.45);
 box(-83.74,1.55,69.76,.093,2.83,.12,inkWood);sign(-83.72,2.47,69.67,1.72,.47,'まかない','#30473e','#fff4be',0,false);
 t.decor=[['music',-16.49,-15.85],['vase',-15.83,-15.123],['lamp',-15.48,-16.2]].map(([id,x,z],i)=>{
  let m=separate(()=>miniature(id,x,.534,z,1.18));m.userData.dynamic=true;updates.push(t=>{m.visible=!!h.decor[i]&&h.lease>0;m.position.y=.012*sin(t*1.8+i)});return m
 });
 lifeExtras()
}
function tickLife(dt){
 let t=town,h=life();
 if(t.aim?.citizen!=null){let a=t.citizens[t.aim.citizen];if(hypot(t.aim.x-a.x,t.aim.z-a.z)>.67){t.aim.x=a.x;t.aim.z=a.z;t.aim.path=null}}
 t.snowWind=lerp(t.snowWind,t.f.weather===1.86?1:0,expEase(1.56,dt));
 uniforms.fogD.value=.017+.012*t.snowWind;
 if(!modal&&t.snowWind>.31&&elapsed>(t.windTime||0)){t.windTime=elapsed+3.181;breeze(3.52,.197,278)}
 if(t.f.sky===4&&h.lease&&atShop(player.x,player.z)===6)uniforms.fogD.value=.014
}
function lifeKey(e,k){
 if(k==='KeyK'&&!town.event&&!town.food&&(!modal||modal==='townPage')){
  if(!e.repeat){if(town.shot)cancelPlate();if(modal)closeModal();else dayBook()}return true
 }
 if(town.ride)return false;
 if(modal==='townPage'&&town.page==='work'&&k!=='Escape'){
  if(e.repeat)return true;
  if(k==='KeyQ')closeModal();else if(k==='Space'||k==='Enter'||k==='KeyE')$('#answers button')?.click();else if(/^Digit[1-9]$/.test(k))$$('#answers button')[+k.at(-1)-1]?.click();
  e.preventDefault();return true
 }
 return volumeKey(e,k)
}
function dayBook(){
 let h=life();
 panel('letters','小樽日常','第 '+h.day+' 天　/　'+skiesFest[town.f.sky][0]+'　/　'+(town.f.weather>1?'风雪':town.f.weather?'细雪':'晴空'),'点选居民，可以一路跟到他们今天的落脚处。明天想见谁，去旅馆睡到清晨就好。',[
 ['市场与食材',basket],['今日工作',jobBoard],['旅馆与房间',roomDesk],['时段与天气',skyMenu],['打开山手地图',()=>wideMap(4)],['回到街上',closeModal]],
 '<section class="leaves residents">'+residents.map(([name,role,c,s,f,slots],i)=>'<button data-find="'+i+'"><b style="color:'+c+'">'+name[0]+'</b><span>'+name+' · '+role+'<small>'+slots[town.f.sky][2]+'　'+affinity(i)+'</small></span></button>').join('')+'</section><p>余额 '+save.harbor.coins+' 円　　打工收入 '+h.wages+' 円　　料理 '+h.meals.length+' / '+recipes.length+' 种</p>');
 $$('[data-find]').forEach((b,i)=>b.onclick=()=>findLocal(i))
}
function findLocal(i){let a=town.citizens[i];guideTo(a.x,a.z,residents[i][0]);town.aim.citizen=i}
function affinity(i){return ['初识','认识','熟人','朋友','挚友'][min(4,life().bonds[i])]}
function neighborMenu(i){
 let a=residents[i],h=life(),[n,r,,,f,slots,lines]=a;
 if(!h.seen[i]){h.seen[i]=true;h.bonds[i]=min(5,h.bonds[i]+1);persist()}
 let buttons=storyOptions(i);
 if(!h.gifted[i])buttons.push(['送一份'+goods[f]+'　×'+h.stock[f],()=>{
   if(!h.stock[f])return talk(n,r,'“我最喜欢市场的'+goods[f]+'。那里今天应该还有。”',[['先去市场',()=>guideTo(-82.4,42.51+f*5.01,'三角市场 · '+goods[f])],['知道了',closeModal]]);
   h.stock[f]--;h.bonds[i]=min(5,h.bonds[i]+1);h.gifted[i]=true;persist();neighborMenu(i)
 }]);
 if(h.bonds[i]>=3&&!h.gift.includes(i))buttons.push(['收下回礼',()=>{
   h.gift.push(i);h.stock[(f+2)%6]+=3;credits(340);closeModal();notifyUser(n+'送来三份'+goods[(f+2)%6]+'和一张车票补贴　＋340 円')
 }]);
 buttons.push(['问问明天的安排',()=>talk(n,'日程　 /　'+r,slots.map((s,i)=>skiesFest[i][0]+'　'+s[2]).join('<br>'),[['回到谈话',()=>neighborMenu(i)],['再见',closeModal]])],['告别',closeModal]);
 talk(n,r+'　/　'+affinity(i),(h.gifted[i]?'收到你送的'+goods[f]+'后，'+n+'把手套摘了下来。<br>':'')+(afterwords(i)||lines[min(2,floor(h.bonds[i]/2))]),buttons)
}
function basket(){
 let h=life();panel('bag','随身的菜篮','三角市场　/　每日行情','到市场两侧的摊位买食材，北口可接食堂的工作。旅馆里能用自己买的食材做饭。',[
 ['去市场南口',()=>guideTo(-82.35,41,'三角市场')],['食堂值班',()=>guideTo(-82.69,68.16,'食堂')],['看食谱',()=>cookMenu(false,true)],['回日常',dayBook]],
 '<dl>'+goods.map((n,i)=>'<dt>'+n+' × '+h.stock[i]+'</dt><dd>今日 '+costOf(i)+' 円　　'+(costOf(i)<prices[i]?'特价':'常规')+'</dd>').join('')+'</dl>')
}
function costOf(i){return round(prices[i]*(.72+((life().day*71+i*23)%9)*.071))}
function marketBuy(j,k){
 let h=life(),n=goods[j],price=costOf(j);
 function buy(num){
  if(save.harbor.coins<price*num)return notifyUser('零钱不足，可以先去站内帮忙验票。');
  h.stock[j]+=num;save.harbor.coins-=price*num;persist();note(82,0,.071);closeModal();notifyUser('装进菜篮 · '+n+' × '+num)
 }
 talk(n,'今日鲜货　 /　 三角市场','手里还有 '+h.stock[j]+' 份。'+(j<3?'今早从码头送来，冰屑还粘在箱底。':'食堂的厨师也在这儿挑这一样。'),[['买一份　'+price+' 円',()=>buy(1)],['买三份　'+price*3+' 円',()=>buy(3)],['吃一份现做的料理',()=>legacyBuy(j,k)],['看菜篮',basket],['看看别家',closeModal]])
}
function roomDesk(){
 let h=life(),here=town.room===6;
 if(!here)return panel('bag','月汐旅馆','小樽　 /　 南港',h.lease?'还可以住 '+h.lease+' 晚。随时回去借厨房，或在角落的茶桌前读一会儿信。':'可以免费小憩。长住旅人还能布置茶桌，使用民宿食材。',[['去月汐',()=>guideTo(-13.69,-15.65,'月汐旅馆')],['回到街上',closeModal]]);
 let actions=[];
 if(!h.lease)actions.push(['住三晚　1,400 円',()=>{
  if(save.harbor.coins<1400)return notifyUser('零钱不够，仍可免费小憩。');save.harbor.coins-=1400;h.lease=3;h.stock[3]+=3;h.stock[4]+=3;h.stock[5]+=3;persist();roomDesk()
 }]);
 else for(let i=0;i<3;i++)actions.push([(h.decor[i]?'收起 · ':'摆上 · ')+['小树八音盒','蓝花瓶','琥珀灯'][i],()=>{h.decor[i]=!h.decor[i];persist();roomDesk()}]);
 actions.push(['借用厨房',()=>cookMenu(false)],['铺被休息',restNight],['继续散步',closeModal]);
 talk('月汐的房间','住宿　 /　 还可住 '+h.lease+' 晚',h.lease?'窗前那张茶桌归你。厨房的米、黄油和昆布都装进了你的菜篮。':'入住后能给房间挑摆件，还会收到三份米、黄油和昆布。',actions)
}
function jobBoard(){
 let h=life();panel('bag','值班簿','兼职　 /　 总计 '+h.wages+' 円','食堂会提供值班用料。车站用过闸票练习检票，两种工作都能重复做。',[
 ['小樽站 · 验票　'+h.tickets+' 班',()=>guideTo(-85,25.02,'站务室')],['三角市场 · 做饭　'+h.orders+' 班',()=>guideTo(-82.47,68.31,'市场北口')],['北滨码头 · 吊运',()=>followTrail(5)],['返回',dayBook]])
}
function gainWages(yen){life().wages+=yen;credits(yen)}
function cityHUD(){
 let t=town;
 $('#snowNav').hidden=!!(t.event||t.shot||t.food);storyHUD()
}
$('#lifeTab').onclick=()=>{if(town&&!town.ride)town.kyo?kyotoDays():dayBook()};





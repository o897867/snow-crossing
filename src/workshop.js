const recipes=[
 ['甘虾昆布饭',[4,0,3],'sushi','米饭吸足了汤汁，甜虾还留着弹性。'],
 ['黄油烤鲑鱼',[1,5,3],'grill','油花刚刚冒出来，鱼皮焦脆。'],
 ['海港盖饭',[4,1,2],'tuna','鱼片下面埋着整只扇贝。'],
 ['黄油扇贝',[2,5,3],'grill','一点焦香混着昆布的咸鲜。'],
 ['渔师汤饭',[3,2,4],'ramen','热气涌上鼻尖，碗里像有一小片海。'],
 ['双鲜握寿司',[4,1,0],'sushi','掌心压出的米粒还温着。']
];
function cookMenu(shift=false,read=false){
 let h=life(),list=recipes.map(([n,items],i)=>[n+(h.meals.includes(i)?'　✓':''),()=>{
  if(read)return guideTo(-13.71,-15.65,'月汐厨房');
  let missing=items.find(j=>!h.stock[j]);
  if(missing!=null)return panel('bag','还差一点食材','旅馆　 /　 厨房','还需要 '+goods[missing]+'。摊子就在三角市场的灯笼底下。',[['去买食材',()=>guideTo(-82.32,42.51+missing*5.01,goods[missing])],['换一道菜',()=>cookMenu(false)]]);
  cookRound({shift:false,total:1,index:0,score:0,order:[i]})
 }]);
 if(shift)return talk('三角食堂','帮厨　 /　 三份午餐','先照单配菜，每份选三样，顺序不限。然后把火候停在橙色区间。值班食材由店里提供。',[['系上围裙',()=>cookRound({shift:true,total:3,index:0,score:0,order:Array.from({length:3},()=>floor(rand()*recipes.length))})],['改天来',closeModal]]);
 panel('bag','厨房食谱','月汐　 /　 '+h.meals.length+' 种味道',read?'料理需要借用月汐旅馆厨房。选择一道菜给旅馆指路。':'选用菜篮里的食材。成功出锅后才会扣除用料。',list.concat([['收起',closeModal]]),'<dl>'+recipes.map(([n,items])=>'<dt>'+n+'</dt><dd>'+items.map(j=>goods[j]+' × '+h.stock[j]).join('　')+'</dd>').join('')+'</dl>')
}
function cookRound(g){
 let idx=g.order[g.index],dish=recipes[idx],chosen=[],mistake=0;
 let actions=goods.map((n,j)=>[n,()=>{
  if(chosen.includes(j))return;
  if(!dish[1].includes(j)){mistake++;note(47,0,.079);$('#mixLine').textContent='这道菜不用'+goods[j]+'，再看看单子。';return}
  chosen.push(j);note(62+3*chosen.length,0,.068);
  $$('#answers button')[j].disabled=true;$('#mixLine').textContent=chosen.map(j=>goods[j]).join('　＋　');
  if(chosen.length===3){g.mistakes=mistake;heatRound(g)}
 }]);
 panel('work',dish[0],(g.shift?'食堂帮厨':'旅馆厨房')+' / '+(g.index+1)+' · '+g.total,'客人点了 '+dish[1].map(j=>goods[j]).join('、')+'。选三样放进锅里。',actions.concat([['收工　Q',closeModal]]),'<div class="panPlate"><div id="mixLine">准备食材</div></div>')
}
function heatRound(g){
 let start=performance.now(),idx=g.order[g.index],dish=recipes[idx],v=0,c=.23+.54*rand(),width=.149-.015*g.index,live=true;
 function stop(){
  if(!live)return;
  if(abs(v-c)>width){start=performance.now();g.mistakes++;$('#cookTip').textContent='火候还没对，再试一次。';note(42,0,.057);return}
  live=false;
  let h=life();if(!h.meals.includes(idx))h.meals.push(idx);g.index++;g.score+=max(1,4-g.mistakes);note(82,0,.116);
  if(!g.shift){
   for(let j of dish[1])h.stock[j]--;
   persist();closeModal();serve(dish[2],dish[0],dish[3]);return
  }
  if(g.index<g.total)return cookRound(g);
  let amount=400+g.score*60;h.orders++;gainWages(amount);
  panel('bag','三碗都上桌了','食堂　 /　 工钱 ＋'+amount+' 円','窗前的客人把最后一粒米也吃干净了。值班评分 '+g.score+' / 12。',[['吃一份员工餐',()=>{closeModal();serve(dish[2],dish[0],dish[3])}],['再做一班',()=>cookMenu(true)],['回街上',closeModal]])
 }
 panel('work',dish[0],'火 候　 /　 轻按 E','滑标进入橙色段时，点击起锅。',[['起锅　E',stop],['离开　Q',closeModal]],'<div class="stove"><i style="left:'+100*(c-width)+'%;width:'+200*width+'%"></i><b></b></div><p id="cookTip">听，黄油在锅里滋滋作响。</p>');
 let needle=$('.stove b');filteredNoise(2.4,.093,2002,0,.03,'bandpass',.45);
 function update(t){if(!live||!needle.isConnected||modal!=='townPage')return;v=.5-.49*cos((t-start)*(.00241+.00028*g.index));needle.style.left=v*100+'%';requestAnimationFrame(update)}
 requestAnimationFrame(update)
}
function railWork(){
 let ok=0,count=0,items=[],L=['札幌','余市','手宮','小樽'],event='';for(let j=0;j<10;j++){
  let dst=floor(rand()*3),good=rand()<.56,r=rand();
  items.push([dst,good||r<.5?dst:(dst+1)%3,good||r>=.5?life().day:life().day-1])
 }
 function showTicket(){
  let h=life();
  if(count===10){
   h.tickets++;let wage=110*ok+120;gainWages(wage);
   return panel('bag','列车出发','站务员　/　＋'+wage+' 円','最后一个人提着行李跑进车厢。十张车票里，你核对准确了 '+ok+' 张。',[['再上一班',railWork],['离开站台',closeModal]])
  }
  let [dest,actual,date]=items[count];
  function answer(yes){
   let valid=actual===dest&&date===h.day;
   if(valid===yes){ok++;note(78,0,.06);event='上一张核对正确'}else{note(42,0,.066);event=valid?'上一张可以放行':actual!==dest?'上一张终点不符':'上一张车票过期了'}
   count++;showTicket()
  }
  panel('work','站台检票 · '+(count+1)+' / 10','今日第 '+h.day+' 天　 /　 '+event,'只放行日期是今天、终点和站牌相同的车票。',[['放行　1',()=>answer(true)],['退回　2',()=>answer(false)],['结束值班　Q',closeModal]],'<div class="railSign">次の列車　　'+L[dest]+' 行</div><div class="paperTicket"><span>乗車券　　No. 0'+(111+count)+'</span><b>小 樽　 →　 '+L[actual]+'</b>第 '+date+' 天　 当日限り有効</div>')
 }
 showTicket()
}

// Named places start in the same, continuous world. Standing up leaves you beside the stool.
const stops=[
 [
  ['手心的热咖啡','运河散策路',.69,50.169,.928,-.029,3,1,62,'tea'],
  ['在灯下听水','石仓群',2.69,52.74,1.399,-.249,3,1,61,'rail'],
  ['一碗面的工夫','雪见拉面',-5.73,7.24,1.571,-.157,2,1,66,'seat'],
  ['商店街自动散步','运河通',.716,-1.34,-.43,.093,2,1,68,'stroll'],
  ['船见坂下坡','山手',-152.3,83.42,1.566,-.142,1,0,61,'hill'],
  ['沿运河看灯','小樽运河',.27,49.73,.536,.061,3,1,62,'promenade']
 ],[
  ['走进春雨','祇园',7.303,-3.63,.043,.04,2,1,64,'rain'],
  ['倚栏望远山','清水舞台',24.12,103.382,3.065,-.217,0,0,62,'rail'],
  ['檐下听雨','若竹茶寮',2.12,2.41,1.571,-.147,2,1,66,'seat'],
  ['东山自动散步','祇园',7.872,-3.783,-.061,.116,0,0,68,'stroll'],
  ['白川花径','祇园新桥',-16.297,49.73,-.056,.044,0,0,64,'hill'],
  ['雨中清水坂','清水坂',9.927,47.04,-.119,.081,2,1,62,'promenade']
 ]
];
function beginRest(r,kind){
 let t=town;
 r.holdRail=false;r.lean=0;r.reachAt=-10;r.sipped=true;
 if(kind==='tea'){r.drinking=true;r.up=.946}
 if(kind==='rail'){r.holdRail=true;r.lean=1}
 if(kind==='seat'){
  let q=(t.kyo?kStores:shops)[0];
  t.seat={x:q.x-q.s*2.39,z:q.z+2.58};t.sit=1;t.room=0;r.zone=1;r.up=1;r.drinking=true;
  let a=t.sashes.find(a=>a.room===0&&a.j<0);
  if(a?.open)slideSash(a)
 }
 if(kind==='rain'){r.parasol=true;r.spread=.98}
 if(kind){r.entered=elapsed;r.note='';r.started=kind}
}
function closestRail(){
 let t=town,p=player,r=t.self;
 if(t.room>=0||t.sit>.02||t.mount||t.ride||t.event||t.food||t.shot)return;
 let x=p.x,z=p.z;
 function test(d,face){
  if(d>=.243&&d<.635&&abs(wrap(p.yaw-face))<.923)return {d,face}
 }
 if(!t.kyo&&z>49.44&&z<85.55)return test(3.08-x,PI/2)||test(x-13.31,-PI/2);
 if(!t.kyo&&x>4.09&&x<12.2){
  for(let j of [93,143]){let a=test(2.17-(z-j),0)||test(2.17+z-j,PI);if(a)return a}
 }
 if(t.kyo&&x>14.36&&x<34.68&&z>103&&z<104)return test(z-103,PI);
 if(t.kyo&&z>48&&z<100.11&&t.blocks.some(([a,b,c,d])=>z>c&&z<d&&abs((a+b)/2-(x< -10?-12.95:-4.97))<.08))return test(-12.95-x,PI/2)||test(x+4.97,-PI/2);
}
function softHint(){
 const t=town,r=t.self,box=$('#travelNote'),a=t.target;
 let label='',key='E',rail=closestRail(),w=nearestWindow();
 if(peace&&!modal&&!t.ride&&!t.event&&!t.food&&!t.shot&&!t.mount){
  if(t.seat){label=t.room>=0?'点餐　　W 起身':'起身'}
  else if(rail){label=r.holdRail?'离开栏杆':'靠一会儿'}
  else if(w){label=w.open?'合上窗扇':'推开窗扇';key='5'}
  else if(a?.stool||a?.window){label=a.name}
  else if(t.room>=0&&a&&!a.tale&&a.name&&(a.name.includes('柜台')||a.name.includes('点餐')))label='看看菜单'
 }
 let copy=label?key+'　'+label:'';
 if(r.note!==copy){
  if(copy&&elapsed-(r.entered??-10)<4)return;
  r.note=copy;box.textContent=copy;
  box.getAnimations().forEach(a=>a.cancel());
  if(copy)box.animate([{opacity:0},{opacity:1,offset:.1},{opacity:1,offset:.73},{opacity:0}],{duration:4650})
 }
}
function firstInteraction(){
 let t=town,r=t?.self;if(!r||t.event||t.food||t.shot||t.ride||modal||busy||t.mount)return false;
 if(r.holdRail){r.holdRail=false;return true}
 if(closestRail()){r.holdRail=true;return true}
 let a=nearestWindow();
 if(a&&!t.seat&&abs(wrap(player.yaw-a.s*PI/2))<.93){slideSash(a);return true}
 if(peace&&!t.target&&r.drinking){
  pocketKeys({preventDefault(){}},'Digit3');return true
 }
 return false
}
function startSenses(){
 let t=town,r=t.self;if(!r)return;
 let label=$('#scenicTitle');
 label.querySelector('span').textContent=t.seat?'2 放杯　·　3 喝一口　·　W 起身　·　E 点餐':r.holdRail?'转头看景　·　W 离开栏杆　·　O 选景':r.drinking?'3 喝一口　·　2 收杯　·　O 选景　·　U 界面':'1 纸伞　·　2 热饮　·　Q 蹲低　·　O 选景　·　U 界面';
 r.entered=elapsed
}

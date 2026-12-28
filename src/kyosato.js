const springSites=[[25,164,'稻荷大鸟居'],[22,184,'千本鸟居 · 西道'],[28,184,'千本鸟居 · 东道'],[25,207,'狐之岔路'],[25,236,'奥社石灯笼'],[25,244,'奥社奉拜所'],[4,231,'山上远眺'],[-17,187,'川北朱桥'],[-31,218,'梅林小径'],[-29,238,'花见茶铺'],[-18,252,'梅香长堤']];
const stoneSeals=[[17.6,167,'大鸟居西'],[30.3,181,'东道第三座门边'],[19.2,201,'西道深处'],[31,224,'上坡最后一段'],[25,239,'拜所前'],[5,232,'山崖边']];
function inari(){
 let red='#d84521',black='#26303c',moss='#727843',y=14.4;
 soil(-53,-12.9,163.9,271,-.011,moss);soil(-5,.63,163.9,271,-.011,'#928459');
 for(let [a,b] of [[155,185.23],[188.77,236.22],[239.78,269]]){
  wall(-12.89,-5.03,a,b);
  for(let x of [-12.99,-4.89])fenceZ(x,a,b,0)
 }
 for(let z of [187,238]){
  soil(-13.36,-4.72,z-1.77,z+1.77,.016,'#945743',-.48);
  for(let k of [-1,1]){fenceX(-13.1,-4.86,z+k*1.734,0,red);lantern(-13,1.632,z+1.71*k,'#ff8646',.84)}
 }
 for(let z=163;z<265;z+=1){
  let Y=kHeight(24,z+.5);
  box(30,Y-.253,z+.5,58.8,.488,1.01,z<175?'#89805c':moss);
  box(30,Y*.5-1,z+.5,58.8,Y+1.1,1.01,'#7a6555');
  let w=z<175||z>229?10:9.2;
  box(25,Y-.029,z+.5,w,.066,.982,pick(['#b4a18d','#ac9a87','#c2b39c']));
  if(z>=175&&z<229)for(let j of [-1,1])box(25+4.62*j,Y+.058,z+.5,.22,.19,1.006,'#797369');
  if(!(z%3)){
   for(let i=0;i<6;i++){let x=range(2,56);if(x>15&&x<35)continue;cedar(x,Y,z+.24*i,range(7.6,17))}
   rock(1.44,Y-3.48,z,2.57,5.22,2.88,'#6d7061',7)
  }
  if(!(z%2)){box(1.1,Y+.49,z,.153,1.07,.148,inkWood);box(1.1,Y+.94,z,.12,.093,2.12,inkWood)}
 }
 wall(.4,1.2,154,270);wall(.72,3.42,158,227);
 function gate(x,z,w,m,i){
  let y=kHeight(x,z),h=w*1.14,c=i%5===0?'#b43621':i%3===0?'#ef591c':red;
  for(let s of [-1,1]){
   let X=x+s*w*.471;
   cyl(X,y-.11,z,w*.073,w*.057,h+.21,c,9);cyl(X,y-.16,z,w*.077,w*.074,h*.232,black,9);
   cyl(X,y+h*.21,z,w*.076,w*.078,.048,'#987347',8);block(X,z,w*.119,w*.119);
   if(i%3!==1)for(let n=0;n<6;n++)box(X,y+.95+n*.125,z+w*.067,.037+.008*(n%3),.086,.028,black)
  }
  box(x,y+h*.78,z,w*1.393,h*.066,w*.074,c);box(x,y+h,z,w*1.556,.104*w,.117*w,c);
  box(x,y+h*1.051,z,w*1.593,.057*w,.16*w,black);box(x,y+h*.882,z,.077*w,.212*h,.06*w,c);
  if(m){box(x,y+h*.88,z-.081*w,w*.157,h*.248,.12,'#c39742');sign(x,y+h*.881,z-.081*w-.07,w*.144,h*.202,'稲荷',black,'#ffdf89',0,false)}
 }
 gate(25,165,6.66,true,0);
 for(let i=0;i<42;i++)for(let s of [-1,1]){
  let z=175.3+i*1.286;if(i===23||i===24)continue;
  gate(25+s*2.93,z,2.876,i===0,i);
  if(!(i%7))lantern(25+s*4.82,kHeight(25,z)+1.946,z,'#ff7846',.817)
 }
 gate(25,232.2,5.24,true,1);shrineDetails();
 let h=kHeight(25,244);
 box(25,h+2.13,251.2,12,4.26,7.2,'#ffe0ab');block(25,251.2,12.4,7.68);
 for(let j=-4;j<=4;j++){
  box(25+j*1.47,h+2.22,247.28,.263,4.49,.33,red);
  box(25+j*1.47,h+4.15,246.84,.33,.36,2.94,red)
 }
 for(let j=-20;j<=20;j++)box(25+j*.243,h+1.61,247.39,.139,3.34,.17,inkWood);
 for(let j of [-1,1]){
  let Z=251.2+j*5.85;
  face([17,h+4.41,Z],[33,h+4.41,Z],[33,h+7.13,251.2],[17,h+7.13,251.2],black);
  box(25,h+4.286,Z,16,.218,.34,red);box(25,h+4.514,Z,16.07,.22,.42,black);
  lantern(25+j*3.41,h+2.65,245.27,'#ffc982',1.52)
 }
 box(25,h+7.2,251.2,16.15,.42,.427,black);sign(25,h+3.43,246.91,2.1,.654,'奥　社',black,'#ffd689',0,false);
 for(let s of [-1,1]){
  let x=25+s*2.17,c='#82776b';box(x,h+.46,238,.83,.92,.83,c);box(x,h+1.04,238,.88,.36,.91,'#ffe7a5');
  box(x,h+1.35,238,1.13,.27,1.12,c);rock(x,h+1.673,238,.29,.245,.29,c,9);block(x,238,1,1)
 }
 spot(25,237,'试试想石的重量',stoneWish,2.73);
 stoneSeals.forEach(([x,z,n],i)=>{
  let y=kHeight(x,z),c='#d6b794';
  block(x,z,.97,.916);box(x,y+.27,z,.893,.54,.788,'#655957');box(x,y+.582,z,1.01,.118,.964,'#b1a193');
  rock(x,y+1.19,z,.285,.624,.296,c,8);rock(x,y+1.912,z-.056,.343,.339,.313,c,8);
  for(let j of [-1,1]){
   cyl(x+j*.208,y+2.069,z,.142,.023,.41,c,4);box(x+j*.163,y+1.932,z-.332,.071,.044,.063,black);
   cyl(x+j*.139,y+.63,z-.21,.081,.063,.694,c,7)
  }
  rock(x,y+1.815,z-.299,.169,.139,.227,'#ffe4bc',7);rock(x,y+1.86,z-.51,.066,.059,.058,black,6);
  beam([x,y+.76,z+.117],[x+.411,y+1.52,z+.32],.149,c,7);
  cyl(x,y+1.61,z,.366,.336,.137,red,8);box(x,y+1.47,z-.306,.373,.353,.051,red);
  let medal=separate(()=>{box(0,0,0,.218,.218,.046,'#ffcd51')});medal.userData.dynamic=true;
  updates.push(u=>{medal.visible=town.f.sato?.fox.includes(i);medal.position.copy(v(x,y+2.81+.077*sin(u*2),z));medal.rotation.y=u*2});
  spot(x,z,'石狐 · '+n,()=>findFox(i),2.67)
 });
 splitTown();
 for(let z=156;z<266;z+=2){
  box(-30,.003,z,5.89,.034,1.987,pick(['#b6a180','#af9979','#b7a78e']));
  if(!(z%8)){willow(-13.91,z);streetLamp(-17.44,z);blossom(-24.38,0,z,range(4.2,6.5),pick(['#e47382','#fce5d5']))}
  if(z%6===0){blossom(-34.23,0,z,range(4.2,7));blossom(-39.29,0,z+.62,5.2,'#ffe9d5')}
 }
 for(let z of [184,216,252])for(let x of [-33.6,-26.4]){box(x,.338,z,.96,.676,3.542,'#b6312e');block(x,z,.967,3.6);cyl(x,0,z,.059,.068,2.9,inkWood);cyl(x,2.58,z,1.96,.14,.39,'#c93323',16)}
 for(let x of [-40]){
  let z=237.4;
  box(x,1.64,z,7.4,3.28,7.3,inkWood);block(x,z,7.6,7.42);box(x,3.56,z,9.43,.64,9.4,black);
  let X=x+(x===-40?3.81:-3.81);
  box(X,1.714,z,.28,1.417,5.51,'#ffdb8f');for(let j=-4;j<=4;j++){box(X,1.74,z+j*.716,.386,1.66,.113,inkWood);box(X,2.71,z+j*.716,.48,.839,.664,'#983928')}
  for(let Z of [z-3,z+3])lantern(X,1.97,Z,'#ff6944',1);
 }
 for(let s of [-1,1]){let x=-30+4.14*s;box(x,1.73,230,.13,3.44,.15,inkWood);block(x,230,.13,.15)}
 box(-30,3.26,230,8.46,.69,.16,inkWood);sign(-30,3.26,229.91,3.24,.593,'初 花 茶 屋','#58352c','#ffe8aa',0,false)
}
function setupKyotoDays(){
 let q={x:-23.8,z:237.4,s:-1,jp:'初花茶屋',name:'初花茶屋',kind:'茶',col:'#9a452e',lantern:'#ff7a48',host:'初音',menu:[['白梅大福',350,'berry','酸甜的梅子藏在糯米里。'],['热焙茶',270,'tea','焙过的香气留在杯沿。'],['花见团子',380,'dango','看着枝头的梅花，一口一颗。']]};
 kStores[4]=q;shopHouse(q,4);
 person(14,[[-18.17,237.4]],'#8d3825','#ffde92',-PI/2);
 let h=town.f;h.sato={fox:[],tea:0,teaTotal:0,stamp:0,wish:-1,auto:false,timer:0,...h.sato};
 for(let i=0;i<6;i++){
  let [x,z]=[[-28.28,236],[-31.6,238],[-18.82,192],[-32.05,211],[24.7,170],[26.38,242]][i];
  person(62+i,[[x,z],[x,z+(i<2?.24:3.5)]],['#83352a','#386764','#75556b'][i%3],'#ffd490',PI,{name:i<2?'茶铺 · 值班':'山间旅人 · 闲聊',act:i<2?teaOrders:()=>talk('山间旅人','梅与稻荷',['朱桥旁边那棵是白梅，闻起来有点像蜂蜜。','有一位茶人总在这里等第一朵梅花。','两条参道都能走上去，中间也能换到另一边。','有人把愿望夹在袖口。举起石头的时候，好像真的轻了许多。'][i-2],[['看看散步图',()=>wideMap(4)],['再见',closeModal]])})
 }
 spot(-29,238,'初花茶铺 · 泡茶',teaOrders,2.91);
 let leaves=Array.from({length:64},(_,i)=>{let m=separate(()=>{box(0,0,0,.072,.014,.044,i%3?'#ffdccc':'#f58891')});m.userData.dynamic=true;return m});
 updates.push((u,dt)=>{
  let a=h.sato;
  if(a.auto&&dt&&!modal&&!peace&&(a.timer+=dt)>144){a.timer=0;h.sun=[2,0,1][h.sun];notifyUser('京都　/　'+kTimes[h.sun][0]);persist()}
  leaves.forEach((m,i)=>{m.visible=player.x<0&&player.z>136;if(!m.visible)return;let f=u*.14+i*.8256;m.position.copy(v(-32+sin(f*3.8)*6.4,5*(1-f%1),160+(i*13.92+u*.36)%105));m.rotation.set(u*1.76+i,u*.67,sin(u+i))})
 })
}
function kyotoDayKey(e,k){
 if(k==='KeyK'&&!town.event&&!town.food&&(!modal||modal==='townPage')){
  if(!e.repeat){if(town.shot)cancelPlate();if(modal)closeModal();else kyotoDays()}return true
 }
 return volumeKey(e,k)
}
function kyotoDays(){
 let a=town.f.sato;
 panel('bag','山城日常','京都　 /　 '+kTimes[town.f.sun][0],'梅林有一间茶铺，山里藏着六尊系红围兜的石狐。走近按 E，收集它们各自守护的字。',[
 ['找石狐　'+a.fox.length+'/6',foxBook],['初花茶铺　'+a.tea+' 轮',()=>guideTo(-29,238,'初花茶铺')],['试想石　'+a.stamp+' 次',()=>guideTo(25,237,'奥社石灯笼')],['稻荷与梅庭',()=>wideMap(4)],['时辰轮换　'+(a.auto?'开':'关'),()=>{a.auto=!a.auto;a.timer=0;persist();kyotoDays()}],['手动调时',kyotoLight],['继续漫步',closeModal]])
}
const foxPoem='花落水自流远';
function foxBook(){
 let a=town.f.sato;
 panel('bag','石狐巡礼','山径　 /　 '+a.fox.length+' 枚',Array.from(foxPoem,(s,i)=>a.fox.includes(i)?s:'〇').join('　'),stoneSeals.map(([x,z,n],i)=>[(a.fox.includes(i)?foxPoem[i]+'　':'')+n,()=>guideTo(x,z,n)]).concat([['返回日常',kyotoDays]]))
}
function findFox(i){
 let a=town.f.sato,newOne=!a.fox.includes(i);
 if(newOne)a.fox.push(i);let n=newOne?a.fox.length===6?1880:160:0;credits(n);
 panel('bag','「'+foxPoem[i]+'」',stoneSeals[i][2]+(n?'　＋'+n+' 円':''),a.fox.length===6?'花落，水自流远。你在六尊石狐的脚下都找到了同一个人的笔迹。':'围兜后藏着一枚手写的印。',[['寻找下一尊',foxBook],['离开',closeModal]])
}
function stoneWish(){
 let a=town.f.sato;
 function lift(i){
  a.wish=i;a.stamp++;credits(a.stamp===1?300:0);[64,69,76].forEach((n,j)=>note(n,j*.43,.058,2));
  panel('bag','把石头放回原处','奥社　 /　 '+['相见','启程','平安'][i],['比想象中轻。想见的人，可能也正在出门。','手心没有预想的重。今天就买票吧。','两手稳稳地托住了石头。给家里报个平安吧。'][i],[['再走一段',closeModal]])
 }
 panel('bag','想石','奥社　 /　 石灯笼','先在心里放一个愿望，再试着举起灯笼上的圆石。',['相见','启程','平安'].map((s,i)=>[s,()=>lift(i)]).concat([['返回',closeModal]]))
}
function teaOrders(){
 let a=town.f.sato,r=0,total=0,menu=['玉露','煎茶','焙茶'],cakes=['栗羊羹','樱饼','柚子糕'],items=[['凉一点','叶色深','栗'],['温热','浅绿','花'],['滚热','烘焙香','柚子']];
 function serve(){
  let i=(a.tea+r)%3,j=(a.tea*2+r)%3,v=1,k=0;
  function brew(){
   let sum=(v===i?1:0)+(k===j?1:0);total+=sum;
   panel('bag',sum===2?'正合客人口味':'客人抿了一口','初花茶铺　 /　 '+(r+1)+' · 3',menu[i]+' 配 '+cakes[j]+'。这杯得了 '+sum+' 颗星。',[[r===2?'收工':'下一位',()=>{
    if(++r<3)return serve();a.tea++;let wage=270+100*total;a.teaTotal+=wage;credits(wage);panel('bag','最后一杯茶','值班结束　＋'+wage+' 円','茶铺收入合计 '+a.teaTotal+' 円。梅子味的香气还留在手里。',[['继续散步',closeModal],['再来一轮',teaOrders]])
   }]])
  }
  function redraw(){
   $('#teaCup').style.setProperty('--tea',['#797f35','#a9af50','#a95c2f'][v]);$('#teaOrder').textContent=menu[v]+' ＋ '+cakes[k]
  }
  panel('bag','今日的三位茶客','初花茶铺　 /　 '+(r+1)+' · 3','「我想喝'+items[i][0]+'、'+items[i][1]+'的茶，点心选带'+items[j][2]+'的。」<br>茶单　玉露偏凉，煎茶温热，焙茶滚热。',[['换茶叶',()=>{v=(v+1)%3;redraw();note(79,0,.043)}],['换茶点',()=>{k=(k+1)%3;redraw();note(83,0,.043)}],['端上去',brew],['离开',closeModal]],'<div class="teaTray"><i id="teaCup"></i><span id="teaOrder"></span></div>');redraw()
 }
 serve()
}

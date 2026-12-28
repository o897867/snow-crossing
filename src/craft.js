// Optional transport on the open streets. Dismount is automatic on stairs and indoors.
function artisanRoom(x,z){return town.kyo?x>34&&x<42&&z>43&&z<51:x> -65&&x< -47&&z>9&&z<19}
function needWalk(){
 let t=town,{x,z}=player;
 return t.event||t.shot||t.food||t.seat||t.room>=0||(!t.kyo&&coveredWest(x,z)&&x< -85&&z<35)||artisanRoom(x,z)||(t.kyo&&(x>.53&&(z>77&&z<155||z>22&&z<32)||x< -5&&x>-13&&abs(z-102)<1.24))
}
function switchRide(on){
 let t=town;if(on&&needWalk()){notifyUser('到街道上再出发吧');return}
 if(t.mount===on)return;
 t.mount=on;t.vx=t.vz=t.steer=0;t.facing=player.yaw;
 if(on){note(88,0,.071,.94);note(90,.148,.047,1.1)}
 notifyUser(on?(t.kyo?'骑上单车':'踏上雪橇')+'　·　W 前进　S 刹车　C 下车':'回到步行',1450)
}
function drawRide(){
 let t=town;
 if(!t.mount){if(t.bars)t.bars.visible=false;return}
 if(!t.bars){
  let steel=t.kyo?'#898587':'#aa6241',grip=t.kyo?'#503831':'#6f3e2c';
  t.bars=separate(()=>{
   for(let k of [-1,1]){
    let a=[0,.014,0],b=[k*.128,.033,-.023],c=[k*.21,.053,-.116],d=[k*.363,.047,-.18];
    beam(a,b,.014,steel,9);beam(b,c,.016,steel,9);beam(c,d,.023,grip,12);
    beam([k*.312,.059,-.153],[k*.385,-.18,-.382],.065,t.kyo?'#784534':'#234563',10);
    beam([k*.29,.074,-.135],[k*.34,-.017,-.236],.054,t.kyo?'#efb186':'#87433d',9);
    rock(k*.279,.041,-.137,.058,.081,.063,t.kyo?'#efb286':'#934742',8);
    if(t.kyo){beam([k*.198,.04,-.098],[k*.313,.03,-.075],.009,'#959595',6);beam([k*.196,.03,-.094],[k*.03,-.16,.023],.004,'#312527',5)}
    else beam(b,[k*.23,-.4,.35],.018,steel,7)
   }
   if(t.kyo){cyl(0,-.3,0,.023,.024,.336,steel,12);cyl(-.173,.038,-.065,.03,.031,.021,inkWood,13);rock(-.173,.059,-.065,.032,.031,.034,'#d19e48',11)}
   else box(0,-.031,.066,.26,.07,.08,'#7b442a')
  },t.hands)
 }
 let m=t.bars;m.visible=!modal&&!t.food&&!t.shot&&!holdingFocus;
 m.quaternion.copy(camera.quaternion);m.rotateY(t.steer*.28);
 let fr=Math.tan(camera.fov*PI/360);
 m.position.copy(v(0,-fr*.54+.004*sin(t.travel*2.4),.738).applyQuaternion(camera.quaternion)).add(camera.position);
 m.scale.setScalar(min(1,.98*camera.aspect));
 if(t.travel>(t.lastRoll||0)+4){filteredNoise(.644,.09,t.kyo?718:1092,0,0,'bandpass',.3);t.lastRoll=t.travel}
}
// Activities with permanent effects, independent of the mail routes.
function artisanHouse(){
 let k=town.kyo,x=k?38:-56,z=k?47:14,w=k?8:18,d=k?8:10,y=k?3.2:0;
 let bg=k?'#aa7458':'#854936',trim='#502f28';
 const b=(u,h,v,W,H,D,c)=>box(x+u,y+h,z+v,W,H,D,c);
 function blockB(u,v,W,D){block(x+u,z+v,W,D)}
 for(let s of [-1,1]){
  b((w*.25+.567)*s,1.82,-d/2,w*.5-1.134,3.64,.18,bg);
  blockB((w*.25+.567)*s,-d/2,w*.5-1.134,.2);
  b(s*w/2,1.821,0,.18,3.64,d,bg);blockB(s*w/2,0,.2,d);
  for(let j=-1;j<=1;j++){
   let v=j*2.47;
   b(w*.5*s,1.61,v,.28,2,1.65,trim);b(w*.5*s,1.73,v,.302,1.65,1.47,'#ffd78b');
   for(let i of [-1,0,1])b(w*.5*s,1.72,v+i*.418,.32,1.71,.067,trim)
  }
  b(1.12*s,1.73,-d/2,.135,3.48,.31,trim);
  b((w*.5-.61)*s,.533,.22,1.02,1.07,d-1.43,trim);blockB((w*.5-.61)*s,.22,1.04,d-1.43)
 }
 b(0,1.81,d/2,w,3.62,.21,bg);blockB(0,d/2,w,.21);
 b(0,3.29,-d/2,2.17,.68,.2,trim);
 b(0,3.62,0,w,.23,d,trim);
 for(let i=0;i<29;i++)b(0,.018,(i+.5)*d/29-d/2,w,.055,d/29-.012,pick(['#966347','#976042','#a56945']));
 for(let j=-2;j<=2;j++){
  b(w*j/5,3.434,0,.238,.232,d,trim);
  b(w*j/5,1.734,d/2-.12,.213,3.39,.169,trim)
 }
 for(let j of [-1,1]){
  for(let i=0;i<3;i++){
   let X=x+j*w*.29,Z=z+(i-1)*2.39;lantern(X,y+2.92,Z,k?'#ff5834':'#ffbc6b',.83);
   cyl(X,y+3.196,Z,.036,.036,.341,trim);
   let U=x+j*(w*.5-.68);
   miniature(k?'chime'+i:['music','train','moon'][i],U,y+1.08,Z,2.21);
   glow(U,y+1.316,Z,1.27,'#ffc352',.41);
   spot(U,Z,k?'试音 · 风铃':'试听 · 八音盒',()=>{if(k)kRing(i);else playBox(['music','train','moon'][i]);notifyUser(k?['竹节','白梅','夕月'][i]:['雪落运河','列车向北','月色圆舞曲'][i])},1.89,1.31)
  }
 }
 for(let s of [-1,1]){
  let a=k?2.37:3.45;
  b(s*a,1.46,d*.5-.39,k?2.1:3.28,2.89,.642,trim);
  for(let j=0;j<3;j++){
   b(s*a,1.45+j*.66,d*.5-.781,k?2.03:3.18,.093,.38,'#be8852');
   for(let i=-1;i<=1;i++){
    if(k){
     let col=pick(['#e6b355','#963833','#445577','#ccc5a2','#436759']);
     for(let r=0;r<3;r++)b(s*a+i*.567,1.56+j*.66+r*.11,d*.5-.836,.502,.083,.266,mul(col,1+.135*r));
    }else miniature(['train','music','moon'][(i+j+1)%3],x+s*a+i*.83,y+1.51+.66*j,z+d*.5-.78,1.29)
   }
  }
  blockB(s*a,d*.5-.44,k?2.1:3.28,.931);
  lantern(x+1.32*s,y+2.674,z+1.91,k?'#fa392f':'#ffb74a',.814);
 }
 b(0,1.41,d*.5-.37,2.18,2.51,.2,'#ffc16f');
 for(let i=-4;i<=4;i++)b(.234*i,1.39,d*.5-.52,.052,2.53,.12,trim);
 for(let i=0;i<6;i++)b(0,.31+.41*i,d*.5-.58,2.17,.051,.14,trim);
 if(k){
  for(let j=0;j<4;j++){
   let X=x-.764+j*.518;let c=['#385b73','#bc623f','#943336','#f9be65'][j];
   box(X,y+2.51,z+2.74,.507,1.46,.041,c);box(X,y+2.05,z+2.731,.486,.094,.06,'#ffd78f');
   cyl(x-1.5+j,4.23,z+.194,.11,.134,.167,inkWood);
   cyl(x-1.5+j,4.4,z+.194,.122,.124,.02,c)
  }
 }else{
  let organ=separate(()=>{
   cyl(0,0,0,.67,.674,.087,'#ab7144',21);cyl(0,.086,0,.46,.352,.18,'#94503b',18);
   for(let i=0;i<6;i++){
    let X=.449*cos(i*PI/3),Z=.449*sin(i*PI/3);
    cyl(X,.096,Z,.021,.022,.982,'#d7ad65',5);
    box(X,.379,Z,.241,.157,.124,i%2?'#d34433':'#548094');
    box(X+.087,.49,Z,.104,.139,.117,'#e6ba83')
   }
   for(let j=0;j<16;j++){let p=i=>[.743*cos(i*PI/8),1.076,.743*sin(i*PI/8)];tri(p(j),p(j+1),[0,1.537,0],j%2?'#cb4434':'#ffecb2')}
   cyl(0,1.508,0,.06,.03,.169,'#e6bb65')
  });
  organ.position.copy(v(x,1.03,z+2.59));organ.userData.dynamic=true;updates.push(t=>organ.rotation.y=t*.581);
  b(0,.54,2.59,1.34,1.08,1.33,trim);blockB(0,2.59,1.32,1.3)
 }
 b(0,.45,.84,3.31,.9,1.12,trim);b(0,.959,.84,3.53,.13,1.32,'#c28256');blockB(0,.84,3.52,1.34);
 for(let i=-4;i<=4;i++)b(i*.304,1.111,.8,.263,.197,.687,k?['#913536','#c47b3f','#3e5771'][(i+4)%3]:i%2?'#f7ce7e':'#84522f');
 sign(x,y+2.909,z+d/2-.71,3.67,.89,k?'京の染め物':'オルゴール工房',trim,'#ffe29f',0,false);
 sign(x,y+3.278,z-d/2-.167,2.03,.53,k?'染め物体験':'体 験 工 房','#953c27','#ffdf96',0,false);
 spot(x,z+.32,k?'调色 · 染一排暖帘':'打孔 · 编自己的旋律',k?dyeBoard:musicBoard,2.61,1.23);
 if(k){
  templeRoof(x,y+3.72,z,9.6,9.61,2.64);
  for(let j of [-1,1]){
   lantern(x+j*1.72,y+2.42,z-d*.5-.48,'#ff7b3c',.82);
   b(2.72*j,1.61,-4.12,2.05,2.02,.047,'#ffc36f');
   for(let ii=-4;ii<=4;ii++)b(j*2.72+ii*.23,1.61,-4.18,.077,2.01,.07,trim)
  }
  clothRow()
 }
}
function clothRow(){
 let t=town;
 t.fabric=separate(()=>{
  for(let [x,z,s] of [[38,42.66,0],[5.62,52.4,1],[5.62,61,1],[5.62,69.6,1],[14.8,52.4,1],[14.8,69.6,1]]){
   for(let i=-3;i<=3;i++){
    let X=x+(s?0:i*.42),Z=z+(s?i*.42:0);
    box(X,5.455,Z,s?.046:.407,.696,s?.405:.046,'#984636');
    box(X,5.226,Z,s?.061:.397,.043,s?.394:.061,'#fff0c2')
   }
  }
 });
 t.fabric.userData.dynamic=true;t.fabric.userData.base=t.fabric.geometry.attributes.tint.array.slice();
 setDye(t.log.dye||[3,1,1]);
 updates.push(time=>{t.fabric.position.y=.028*sin(time*2.221)})
}
function setDye(rgb3){
 let u=town.fabric,attr=u.geometry.attributes.tint,a=u.userData.base;
 for(let i=0;i<a.length;i+=3)if(a[i+1]<.5)for(let j=0;j<3;j++)attr.array[i+j]=a[i]*(.184+.292*rgb3[j]);
 attr.needsUpdate=true
}
function dyeBoard(){
 let c=[...(journal().dye||[3,1,1])];
 panel('bag','一街的暖帘','清水坂　 /　 染物工房','选择三种染料的浓度。晾干后，工房门口和清水坂两侧会挂上你配色的暖帘。',[['挂上这批暖帘',()=>{journal().dye=c;persist();setDye(c);closeModal();chime(2)}],['收起',closeModal]],'<div id="swatch"></div>'+['红花','栀子','蓝草'].map((n,j)=>'<label class="dye">'+n+'<input type="range" min="0" max="5" value="'+c[j]+'"></label>').join(''));
 let update=()=>{$('#swatch').style.backgroundColor='rgb('+c.map(x=>round(28+x*42)).join(',')+')'};
 $$('.dye input').forEach((e,i)=>e.oninput=()=>{c[i]=+e.value;update()});update()
}
function musicBoard(){
 let t=town,h=journal(),song=[...(h.song||[0,2,4,1,3,2,0,-1])],notes=[60,62,64,67,69,72];
 panel('bag','手摇纸带八音盒','童话十字路口　 /　 音乐工房','每一列是一拍。点一个孔换音，再点一次留空。做完的纸带会在钟下播放，也可以带回旅行袋重听。',[['摇动手柄',play],['装进蒸汽钟',()=>{h.song=song;persist();closeModal();playStrip(song);notifyUser('经过钟下时留意新旋律')}],['离开工房',closeModal]],'<div id="strip">'+Array.from({length:48},(_,i)=>'<button aria-label="音孔 '+i+'"></button>').join('')+'</div>');
 let list=$$('#strip button');
 function draw(){list.forEach((e,i)=>e.classList.toggle('hole',song[i%8]===5-floor(i/8)))}
 list.forEach((b,i)=>b.onclick=()=>{let p=5-floor(i/8);song[i%8]=song[i%8]===p?-1:p;draw();note(notes[p],0,.083,1.17)});
 function play(){let v=t.turn=(t.turn||0)+1;playStrip(song);for(let j=0;j<9;j++)setTimeout(()=>{if(v===t.turn)list.forEach((e,i)=>e.classList.toggle('playing',i%8===j))},j*309)}
 draw()
}
function playStrip(song){song.forEach((p,i)=>{if(p>=0)note([60,62,64,67,69,72][p],i*.309,.082,1.731)})}

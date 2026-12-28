// Saved viewpoints are walkable positions, not separate panoramas.
const viewpoints=[
 [
 ['灯影入水','石仓群',.27,49.73,.83,.079,3,1,60],
 ['船见坂的晴空','山手',-148,84,1.57,-.153,1,0,53],
 ['暮色桥头','浅草桥',1.06,-1.64,.056,.106,2,0,63],
 ['开往晨光的列车','小樽站',-91.24,31,-2.53,.033,0,1,63],
 ['星夜里的海湾','天狗山',-191.39,27.73,1.204,-.107,4,0,49],
 ['灯塔与月光','祝津',-35.54,209,.028,.172,4,0,57],
 ['北运河清晨','北滨码头',1.75,93,.842,.163,0,1,59],
 ['雪落煤气灯','运河散策路',.141,54.63,.41,.04,4,1,61]
 ],[
 ['花开石阶','东山',7.55,20.91,.003,.341,0,0,62],
 ['灯笼与细雨','祇园',7.07,-3.885,.07,.079,2,1,60],
 ['柳下朱桥','白川',-17.28,67.526,1.036,.067,1,0,58],
 ['悬空木殿','清水寺',23.67,83.15,.102,.516,0,0,64],
 ['层层朱门','稻荷山',22,178,.013,.196,1,0,55],
 ['春日早茶','梅林',-30.24,209.62,-.043,.113,1,0,60],
 ['远山的钟','清水舞台',24,106,3.001,.038,0,0,54],
 ['竹影浮动','岚山',-18.22,4.24,-.023,.186,1,0,57]
 ]
];
let landscapeChoice=null,peace=false;
function setStillness(on){
 if(!on&&town){town.promenade=null;endReel()}
 peace=!!on;document.body.classList.toggle('quietTour',peace);
 if(town&&!on)town.frameWidth=null
}
function applyWindow(i,custom,cut=false){
 if(!cut){
  if(town.reel)endReel();
  town.settling=null;
  if(custom?.[9]==='reel')return beginReel()
 }
 let c=cityId(),a=custom||viewpoints[c][i],t=town,[title,area,x,z,yaw,pitch,h,w,lens]=a;
 Object.assign(player,{x,z,yaw,pitch});t.vx=t.vz=0;t.target=null;t.seat=null;t.sit=0;t.mount=false;t.aim=null;t.isView=i;if(!c&&i===3)t.trainShift=13.61-elapsed;t.zoom=0;t.frameWidth=lens;t.bob=0;
 holdingFocus=false;t.feet=c?kHeight(x,z):0;
 if(c){t.f.sun=h;t.f.rain=!!w;t.f.sato.timer=0;t.wet=w;uniforms.drizzle.value=w}
 else{t.f.sky=h;t.f.weather=w;t.f.minutes=t.hourElapsed=0;t.warp++;t.snowfall=w}
 let aSky=(c?kTimes:skiesFest)[h],u=uniforms;
 for(let [j,k] of ['zen','hor','haze','ocean','sun'].entries())u[k].value.set(...rgb(aSky[j+2]));
 u.day.value=(c?[.68,.87,.31]:[.76,.96,.56,.48,.22])[h];u.nightMix.value=aSky[7];u.dir.value.set(...aSky[8]).normalize();
 if(!c)t.snowWind=0;
 t.room=c?kInside(x,z):atShop(x,z);t.pool=t.exposure=t.focal=null;
 if(t.self){resetStride(t.self);Object.assign(t.self,{manual:false,drinking:false,up:0,spread:0,drinkAt:-20,heatAt:-20})}
 beginRest(t.self||startFirstPerson(),custom?.[9]&&['seat','tea','rail','rain'].includes(custom[9])?custom[9]:null);
 setStillness(true);dropTape();
 document.body.classList.remove('silentHud');$('#toast').style.opacity=0;
 let label=$('#scenicTitle');
 label.innerHTML='<small>'+routeNames[c]+'　 /　'+area+'</small><b>'+title+'</b><span>O 选景　·　U 显示界面　·　P 拍照</span>';
 startSenses();t.promenade=null;if(['stroll','hill','promenade'].includes(custom?.[9]))beginPromenade(!!c,custom[9]);label.getAnimations().forEach(a=>a.cancel());
 if(!cut&&!opt.steady)label.animate([{opacity:0,transform:'translateY(8px)'},{opacity:1,offset:.21,transform:'translateY(0)'},{opacity:1,offset:.69},{opacity:0}],{duration:3990})
}
function startWindow(){
 if(!landscapeChoice)return;
 let [c,i,custom]=landscapeChoice;landscapeChoice=null;
 if(c===cityId())applyWindow(i,custom)
}
function chooseWindow(c,i,custom){
 if(busy)return;
 if(!town||c!==cityId()){landscapeChoice=[c,i,custom];enter(c?-2:-1,false,true);return}
 if(modal){if(custom?.[9]==='reel')show('');else closeModal()}
 stopInputs();let t=town;
 let arrive=()=>{if(town!==t)return;applyWindow(i,custom);checkpoint();$('#veil').classList.remove('up');busy=false};
 if(opt.steady)return arrive();
 busy=true;$('#veil').classList.add('up');setTimeout(arrive,441)
}
function validViews(a){
 if(!Array.isArray(a)||a.length>8)return false;
 return a.every(v=>{
  if(!Array.isArray(v)||v.length!==10)return false;
  let [c,n,x,z,yaw,pitch,h,w,l,pic]=v;
  return (c===0||c===1)&&typeof n==='string'&&n.length<42&&!/[<>&"']/.test(n)&&
   [x,z,yaw,pitch,h,w,l].every(Number.isFinite)&&x>=(c?-47:-210)&&x<=(c?56:38)&&z>=(c?-11.41:-30.63)&&z<=(c?264:245)&&
   abs(pitch)<1.6&&abs(yaw)<100&&l>=18&&l<103&&Number.isInteger(h)&&h>=0&&h<(c?3:5)&&(c?[0,1]:[0,1,1.86]).includes(w)&&
   typeof pic==='string'&&pic.length<73000&&/^data:image\/jpeg;base64,[a-zA-Z0-9+/=]+$/.test(pic)
 })
}
function keepThisView(){
 const t=town,c=cityId(),{x,z,yaw,pitch}=player,h=c?t.f.sun:t.f.sky,w=c?+!!t.f.rain:t.f.weather;
 let f=save.views||[];
 if(f.length>=8)return scenicDesk(2,'已收好八处风景。腾出一个位置后，可以再收下一张。');
 let snap=document.createElement('canvas');snap.width=332;snap.height=207;
 let W=world.width,H=world.height,r=max(332/W,207/H);
 snap.getContext('2d').drawImage(world,(332-W*r)*.5,(207-H*r)*.5,W*r,H*r);
 let n=district()||(c?'东山石板街':'运河散策路'),pic=snap.toDataURL('image/jpeg',.74);
 let list=[[c,n,x,z,yaw,pitch,h,w,clamp(camera.fov,27,86),pic],...f];
 if(!validViews(list))return scenicDesk(2,'这里暂时无法取景，换一个角度试试。');
 let old=save.views;save.views=list;persist();
 if(storeError){save.views=old;return scenicDesk(2,'浏览器没有足够的空间，这张风景未存入。')}
 scenicDesk(2,'已经收好。点照片就能回到这里，继续往前走。')
}
function scenicDesk(c=town?cityId():0,message=''){
 let sheet=$('#scenicDesk'),mine=c===2,views=save.views||[];
 let list=mine?views.map(([city,n,x,z,yaw,pitch,h,w,lens,pic])=>[n,routeNames[city],x,z,yaw,pitch,h,w,lens,pic,city]):viewpoints[c];
 let hint=mine?'保留站位、朝向、远近和天气。行人和落花每次都有些不同。':'先挑一个地方散步。按 O 换景或收藏，U 恢复界面。';
 let nav=[...routeNames,'收藏'].map((n,j)=>'<button class="'+(c===j?'on':'')+'" data-city="'+j+'">'+n+'</button>').join('');
 let tiles=list.map(([n,b,,,,,h,w,,pic,city=c],i)=>{
  let weather=city?w?'细雨':'':w===1?'小雪':w?'大雪':'';
  let time=(city?kTimes:skiesFest)[h][0];
  return '<div><button data-view="'+i+'"><img alt="" src="'+(mine?pic:vignettePics[c*8+i])+'"><div><b>'+n+'</b><span>'+b+'　·　'+time+(weather&&mine?'　'+weather:'')+'</span></div></button>'+(mine?'<button class="removeView" aria-label="移除'+n+'" data-remove="'+i+'">×</button>':'')+'</div>'
 }).join('');
 let empty='<div class="noViews">散步时按 O，点「收藏眼前风景」。<br>这里能收下八个你喜欢的角度。</div>';
 let pin=town&&!town.reel&&(mine||cityId()===c)&&!town.seat&&!town.mount&&!town.shot;
 let first=mine?'':'<div class="frontStops">'+stops[c].map(([title,,,,,,,,,kind],i)=>'<button data-pick="'+i+'"><em>'+String(i+1).padStart(2,'0')+'</em>'+title+'</button>').join('')+'</div>';
 sheet.innerHTML='<small>雪 渡　/　1.8</small><header><h2>风景漫游</h2><div>'+nav+'</div></header><p>'+(message||hint)+'</p>'+(mine?'':reelButton(c))+first+(tiles?'<div class="frameShelf">'+tiles+'</div>':empty)+'<footer><span>1 纸伞　2 热饮　3 小口喝　4 暖手　5 推窗　Q 蹲低　P 照片</span><div>'+(pin?'<button id="pinView">收藏眼前风景</button>':'')+(town?'<button id="keepPlace">'+(peace?'原地恢复界面':'原地静游')+'</button>':'')+'</div></footer>';
 if(!mine)$('#watchReel').onclick=()=>chooseWindow(c,null,reelStart(c));
 $$('[data-pick]').forEach((b,j)=>b.onclick=()=>chooseWindow(c,null,stops[c][j]));
 $$('[data-city]').forEach((b,j)=>b.onclick=()=>scenicDesk(j));
 $$('[data-view]').forEach((b,j)=>b.onclick=()=>mine?chooseWindow(views[j][0],null,list[j]):chooseWindow(c,j));
 $$('[data-remove]').forEach((b,j)=>b.onclick=()=>{
  if(!b.dataset.armed){b.dataset.armed='yes';b.textContent='确认移除';return}
  let old=save.views;save.views=old.filter((_,i)=>i!==j);persist();
  if(storeError)save.views=old;
  scenicDesk(2,storeError?'无法保存更改，原有风景仍在。':'')
 });
 if(pin)$('#pinView').onclick=keepThisView;
 if(town)$('#keepPlace').onclick=()=>{setStillness(!peace);closeModal()};
 show('scenicDesk')
}

function photoKeys(e,k){
 if(modal==='scenicDesk'){
  if(e.repeat)return true;
  if(k==='KeyO'||k==='Escape'){closeModal();return true}
  if(k==='ArrowLeft'||k==='ArrowRight')scenicDesk((Number($('.on[data-city]').dataset.city)+(k==='ArrowLeft'?2:1))%3);
  if(/^Digit[1-8]$/.test(k))$$('[data-view]')[Number(k.at(-1))-1]?.click();
  return true
 }
 if(!town||modal||town.ride||town.event||town.shot||town.food)return false;
 if(k==='KeyO'){if(!e.repeat)scenicDesk();return true}
 if(k==='KeyU'){if(!e.repeat){setStillness(!peace);if(peace)notifyUser('U 恢复界面　·　O 选景　·　P 拍照',1780)}return true}
 if(!peace)return false;
 if(k==='BracketRight'||k==='BracketLeft'){if(!e.repeat)chooseWindow(cityId(),((town.isView??(k==='BracketRight'?-1:0))+(k==='BracketRight'?1:7))%8);return true}
 if(['KeyY','KeyK','KeyZ','KeyJ','KeyM','KeyN','KeyC','KeyG','KeyI','Tab'].includes(k))setStillness(false);
 return false
}
$('#scenicStart').onclick=()=>scenicDesk(0);
$('#scenicPause').onclick=()=>scenicDesk();
$('#scenicTap').onclick=()=>scenicDesk();
const vignettePics=[/*WINDOWS*/];

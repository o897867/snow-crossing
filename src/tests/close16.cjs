// Simulate player intent in the engine, never with keyboard, mouse or OS input.
const {quiet}=require('./quiet.cjs'),assert=require('node:assert/strict'),fs=require('node:fs');
quiet(896,false,async p=>{
 for(let city of [0,1]){
  const data=await p.evaluate(city=>{
   if(town)leaveTown();
   opt.autofocus=true;opt.steady=opt.low=false;size3D();
   if(city)launchKyoto(false);else launchTown(false);
   const t=town,results=[],shots=[],errors=[],render=render3D;
   function check(pass,name){if(!pass)errors.push(name)}
   function start(x,z,yaw,pitch){
    applyWindow(null,['','',x,z,yaw,pitch,city?0:2,0,58]);
    setStillness(false);t.self.manual=true;
    check(!peace&&!t.reel&&!t.promenade&&!t.frameWidth,'not free walk')
   }
   function step(n=1,speak=false){
    for(let i=0;i<n;i++){
     townFrame(1/30,speak);
     check(Number.isFinite(camera.position.y+camera.rotation.y+camera.fov+uniforms.airLight.value.x),'invalid view')
    }
   }
   function photo(key){
    render(elapsed);
    shots.push([key,world.toDataURL('image/jpeg',.965).split(',')[1]]);
    check(!renderer.getContext().getError(),'WebGL');
    check(uniforms.lightsNear.value.every(l=>l.toArray().every(Number.isFinite)),'lamp data')
   }
   render3D=()=>{};
   try{
    const actor=t.actors.find(a=>a.id===1),pos=actor.root.position,yaw=-actor.root.rotation.y+.116;
    const X=pos.x+sin(yaw)*1.038,Z=-pos.z+cos(yaw)*1.038;
    const angle=atan2(actor.head.getWorldPosition(xyz()).y-1.62-pathLevel(X,Z),.9);
    start(X,Z,PI+yaw,angle);
    step(3);check(t.focal?.strength<.01,'waiting before focus');
    step(30);photo('face');let f=t.focal;
    check(f?.id===actor&&f.strength>.61&&f.distance>.54&&f.distance<1.2,'face lock');
    check(abs(wrap(player.yaw-PI-yaw))<.00001&&abs(player.pitch-angle)<.00001,'free aim');
    results.push(['face',f?.distance,f?.strength]);
    const a=actor.rig;let closed=0,opened=1,lip=-1,lipMin=1;
    t.target=t.walkers.find(a=>a.id===1);t.page='speech';modal='townPage';
    let prev=a.lids.position.array;
    for(let i=0;i<212;i++){
     step(1,true);
     let lid=0;
     for(let j=1;j<prev.length;j+=3)lid=max(lid,abs(a.lids.position.array[j]-a.lids.base[j]));
     closed=max(closed,lid);opened=min(opened,lid);
     lip=max(lip,a.mouth.scale.y);lipMin=min(lipMin,a.mouth.scale.y);
     if(i===36)photo('conversation')
    }
    results.push(['blink',closed-opened,'voice',lip-lipMin]);
    check(closed-opened>.002&&lip-lipMin>.5,'blink and speech');
    check(a.attention.speaking&&a.lids.position.array.every(Number.isFinite)&&a.lids.fibre.array.every(Number.isFinite),'facial data');
    check(t.focal?.strength>.8,'conversation focus');
    modal=null;t.page=null;t.target=null;t.focusT=0;camera.clearViewOffset();
    player.yaw+=1.25;step(8);check(t.focal.strength<.04,'release on turn');
    const q=(city?kStores:shops)[0];
    start(q.x+q.s*1.45,q.z+2.36,-q.s*PI/2,-.268);step(33);photo('sash');
    check(t.sashes.includes(t.focal.id)&&t.focal.strength>.5,'window lock');
    holdingFocus=true;step(15);render(elapsed);
    check(uniforms.optics.value.x===0&&uniforms.optics.value.y>.4,'manual priority');
    holdingFocus=false;step(35);
    for(let k of ['low','steady','autofocus']){
     opt[k]=!opt[k];step(2);render(elapsed);
     check(!uniforms.optics.value.y&&!t.focal,'disable '+k);
     if(k==='low')check(!t.motes.visible&&!uniforms.lanterns.value,'low cost');
     opt[k]=!opt[k]
    }
    start(q.x+q.s*2.38,q.z,-q.s*PI/2,-.025);step(31);photo('entry');
    check(t.shopSigns.includes(t.focal.id),'plaque lock');
    const sign=t.shopSigns[0];
    let arc=0,slide=0,gain=0,entered=false,motionBlur=0,peak=0,last=[];
    keys.KeyW=true;
    for(let i=0;i<89;i++){
     step();lightStreet();
     if(i===33||i===56)photo('door'+i);
     if(i>8)motionBlur=max(motionBlur,t.focal.strength);
     for(let v of uniforms.lightsNear.value){
      // Check light contributions by fixture position, independent of sort order.
      const old=last.find(p=>p.x===v.x&&p.y===v.y&&p.z===v.z);
      if(old)peak=max(peak,abs(old.w-v.w))
     }
     last=uniforms.lightsNear.value.map(l=>l.clone());
     arc=max(arc,abs(sign.rotation.x));slide=max(slide,q._slide);
     if(t.room===0)entered=true;
     gain=max(gain,t.exposure.gain)
    }
    keys.KeyW=false;step(43);photo('inside');
    check(arc>.01&&arc<.25&&slide>.98&&q._slide<.01&&entered,'door traversal');
    check(peak<.21&&motionBlur<.08&&gain>.04,'continuous light and focus');
    results.push(['door',arc,slide,q._slide,entered,gain,peak,motionBlur],['fixtures',t.lamps.length,t.shopSigns.length,t.actors.length]);
    check(t.actors.every(a=>!a.rig.shade?.visible||a.rig.shade.matrixWorld.elements.every(Number.isFinite)),'shadow');
   }finally{render3D=render;keys.KeyW=false}
   return {results,shots,errors}
  },city);
  for(let [key,b] of data.shots)fs.writeFileSync('close16_'+city+'_'+key+'.jpg',Buffer.from(b,'base64'));
  console.log(city,JSON.stringify(data.results),data.errors);
  if(data.errors.length)process.exitCode=1
 }
 const widths=[];
 for(let [width,height] of [[375,812],[1280,720],[846,390]]){
  await p.setViewportSize({width,height});
  const fit=await p.evaluate(()=>{
   options();
   let q=document.querySelector('#autofocus');
   const box=document.querySelector('#options');
   q.checked=false;q.onchange();
   let off=!opt.autofocus&&save.options.autofocus===false;
   q.checked=true;q.onchange();
   return [box.clientWidth,box.scrollWidth,off,opt.autofocus]
  });
  widths.push(fit);assert(fit[0]+1>=fit[1]&&fit[2]&&fit[3])
 }
 console.log('focus option',widths)
})

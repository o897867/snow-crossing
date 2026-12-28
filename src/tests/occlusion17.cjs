// A real, depth-writing slat is placed between the camera and a stationary
// pedestrian. Only this test reads back the final optics pixel, never the game.
const {quiet}=require('./quiet.cjs'),fs=require('node:fs'),assert=require('node:assert/strict');
const baseline=process.argv.includes('before');
quiet(736,baseline,async p=>{
 for(const city of [0,1]){
  let {cases,errors,shots}=await p.evaluate(({city,baseline})=>{
   if(town)leaveTown();opt.steady=opt.low=false;opt.autofocus=true;size3D();
   if(city)launchKyoto(false);else launchTown(false);
   const t=town,a=t.actors.find(o=>o.id===1),pos=a.root.position,yaw=-a.root.rotation.y+.15;
   const d=1.347,x=pos.x+d*sin(yaw),z=-pos.z+d*cos(yaw);
   const pitch=atan2(a.head.getWorldPosition(xyz()).y-1.595-pathLevel(x,z),d-.12);
   applyWindow(null,['','',x,z,PI+yaw,pitch,city?0:2,0,55]);setStillness(false);
   t.self.manual=true;const saved={...player},draw=render3D;
   const errors=[],cases={},shots=[];
   const must=(ok,name)=>{if(!ok)errors.push(name)};
   const slab=new T.Mesh(new T.BoxGeometry(1,1,.024),new T.MeshBasicMaterial({color:0x824932}));
   slab.userData.dynamic=true;slab.frustumCulled=false;scene.add(slab);
   const glass=slab.material.clone();glass.transparent=true;glass.depthWrite=false;glass.opacity=.18;
   const solid=slab.material;
   let steps=(n,active=true,speaking=false)=>{
    if(!active)render3D=()=>{};
    try{for(let i=0;i<n;i++)townFrame(1/30,speaking)}finally{render3D=draw}
   };
   function read(){
    if(baseline||!uniforms.probing.value)return [uniforms.optics.value.x,uniforms.optics.value.y,0];
    const px=new Uint8Array(4);renderer.readRenderTargetPixels(depthEye.current,0,0,1,1,px);
    return [(px[0]+px[1]/255)*6/255,px[2]/255,px[3]/255]
   }
   function sample(id,w,depth=.614,material=solid,off=0,n=7,speaking=false){
    slab.visible=w>0;slab.material=material;slab.scale.set(w||1,.445,1);
    slab.position.copy(xyz(off,0,-depth).applyQuaternion(camera.quaternion)).add(camera.position);
    slab.quaternion.copy(camera.quaternion);
    steps(n,true,speaking);
    let [z,s,m]=read();cases[id]=[z,s,m].map(v=>round(v*1000)/1000);
    if(['open','wall','bar','window','return'].includes(id))
     shots.push([id,world.toDataURL('image/jpeg',.96).split(',')[1]]);
    must(Number.isFinite(z+s)&&renderer.getContext().getError()===0,id+' render');
    return [z,s,m]
   }
   slab.visible=false;steps(34,false);
   let [front,clear]=sample('open',0);
   must(clear>.55&&front>.9&&front<1.4,'open face');
   if(!baseline){
    const [brief,dim]=sample('passing',.39,.614,solid,0,1);
    must(brief>.73&&dim<.08,'momentary interruption');
    const [clearZ,clearGain]=sample('visible',0,.614,solid,0,12);
    must(abs(clearZ-front)<.08&&clearGain>.5,'short crossing recovered')
   }
   let [wall,mass,hidden]=sample('wall',.395);
   must(hidden>.9&&(mass<.04||abs(wall-.602)<.059),'solid blocker');
   let [bar,gain]=sample('bar',.004);
   must(abs(bar-front)<.10&&gain>.43,'narrow slat');
   let [side,edge]=sample('edge',.16,.54,solid,.178);
   must(abs(side-front)<.10&&edge>.52,'off axis');
   let [pane,through]=sample('window',.438,.61,glass);
   must(abs(pane-front)<.1&&through>.54,'transparent pane');
   if(!baseline){
    const q=eyeLine(a,xyz()),offset=q.clone().sub(camera.position);
    const glassPoint=camera.position.clone().addScaledVector(offset,.48);
    const f={ray:xyz(),point:xyz()};
    let proxy={sashes:[{x:glassPoint.x,z:-glassPoint.z}],actors:[a]};
    const aim=camera.quaternion.clone(),eye=camera.position.clone();
    camera.position.x+=.834;camera.lookAt(q);
    proxy.sashes[0].x=lerp(camera.position.x,q.x,.5);
    const [seen]=nearSubject(proxy,f,null);
    must(seen===a,'glass should not hide a centred face');
    camera.position.copy(eye);camera.quaternion.copy(aim);camera.updateMatrixWorld()
   }
   let [near,weight]=sample('tooClose',.397,.173);
   must(weight<.05,'inside minimum focus');
   let [back,recovered]=sample('return',0,.61,solid,0,16);
   must(abs(back-front)<.12&&recovered>.57,'recovery');
   must(hypot(saved.x-player.x,saved.z-player.z)<.00001&&abs(wrap(saved.yaw-player.yaw))<.0001,'no steering');
   if(!baseline){
    t.target=t.walkers.find(s=>s.id===1);t.page='speech';modal='townPage';steps(35,false,true);
    const face=eyeLine(a,xyz()),dir=face.clone().sub(camera.position);
    slab.visible=true;slab.material=solid;slab.position.copy(camera.position).addScaledVector(dir,.54);slab.scale.set(.26,.29,1);slab.quaternion.copy(camera.quaternion);
    steps(10,true,true);let [dist,weight,hidden]=read();
    must(hidden>.9&&(weight<.04||dist<front*.75),'off-centre conversation');
    modal=null;t.target=null;t.page=null;t.focusT=0;camera.clearViewOffset()
   }
   slab.visible=false;holdingFocus=true;steps(18,false);sample('manual',0,.5,solid,0,1);
   must(!uniforms.probing?.value&&uniforms.optics.value.y>.4,'manual priority');
   holdingFocus=false;opt.low=true;steps(20,false);steps(1);must(!uniforms.probing?.value,'low');
   opt.low=false;opt.steady=true;steps(1);must(!uniforms.probing?.value,'steady');
   scene.remove(slab);slab.geometry.dispose();solid.dispose();glass.dispose();
   return {cases,errors,shots}
  },{city,baseline});
  for(let [k,s] of shots)fs.writeFileSync((baseline?'old':'new')+'17_'+city+'_'+k+'.jpg',Buffer.from(s,'base64'));
  console.log(city,JSON.stringify(cases),errors);
  if(baseline)assert(errors.includes('solid blocker'));else if(errors.length)process.exitCode=1
 }
})

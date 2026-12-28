// Exercise game state directly. quiet.cjs rejects real pointer capture and disables sound.
const {quiet}=require('./quiet.cjs'),assert=require('node:assert/strict');
quiet(960,false,async page=>{
 for(const c of [0,1]){
  let result=await page.evaluate(async c=>{
   const errors=[];
   function check(value,name){if(!value)errors.push(name)}
   const wait=ms=>new Promise(r=>setTimeout(r,ms));
   if(town)leaveTown();
   busy=false;playing=false;opt.steady=opt.low=false;size3D();
   scenicDesk(c);
   check(!$('#scenicDesk').hidden&&$('#watchReel').textContent.includes(filmNames[c]),'film button');
   // Simulate the next render tick of the loading veil without starting a frame loop.
   const hold=window.requestAnimationFrame;
   window.requestAnimationFrame=fn=>{if(fn!==tick)fn(0);return 0};
   try{
    $('#watchReel').onclick();
    await wait(630);
   }finally{window.requestAnimationFrame=hold}
   check(!busy&&playing&&town.reel&&cityId()===c,'launch');
   const t=town,r=t.reel;
   check(!$('#screening').hidden&&!document.pointerLockElement&&!lockBlocked&&!lockPending,'no capture');
   const menuRect=$('#screening').getBoundingClientRect();
   check(menuRect.width>0&&menuRect.right<=innerWidth+1,'controls');
   let a=r.time;
   changeShot(0);tick(frameTime+45);check(r.time===a&&r.paused,'pause');
   changeShot(0);tick(frameTime+45);check(r.time>a&&!r.paused,'resume');
   changeShot(1);townFrame(.06);check(r.index===1&&r.blend>0,'next');
   changeShot(-1);townFrame(.06);check(r.index===0,'back');
   scenicDesk(c);closeModal();check(!lockPending&&!lockBlocked,'return to film');
   const snapshot=JSON.stringify((c?save.kyoto:save.harbor).pose);
   checkpoint();check(JSON.stringify((c?save.kyoto:save.harbor).pose)===snapshot,'checkpoint');
   for(let j=0;j<6;j++){
    if(!town.reel)beginReel();
    if(j!==0)mountShot(j);
    t.reel.time=4.5;townFrame(.04);
    let pos=camera.position.clone(),pre={...player};
    filmControls({preventDefault(){}},'KeyW');
    check(!t.reel&&$('#screening').hidden,'end');
    townFrame(.033);
    check(camera.position.distanceTo(pos)<.11&&player.x===pre.x&&player.z===pre.z,'handoff '+j);
    check(!t.blocks.some(([a,b,c,d])=>pre.x>a-.266&&pre.x<b+.266&&pre.z>c-.266&&pre.z<d+.266),'walkable '+j)
   }
   for(let j of [3,4,5]){
    applyWindow(null,stops[c][j]);
    let yaw=player.yaw,pitch=player.pitch,render=render3D;
    try{
     render3D=()=>{};
     for(let i=0;i<170;i++)townFrame(.06);
     check(t.promenade?.gaze&&hypot(player.yaw-yaw,player.pitch-pitch)>.02,'directed '+j);
     lens.look(.372,.047);
     let target=player.yaw;
     for(let i=0;i<17;i++)townFrame(.051);
     check(t.promenade&&!t.promenade.gaze&&abs(target-player.yaw)<.0001,'gaze release');
     touch.y=-.44;townFrame(.05);touch.y=0;check(!t.promenade,'movement')
    }finally{render3D=render}
   }
   opt.steady=true;opt.low=true;size3D();beginReel();townFrame(.066);
   let still=camera.position.clone(),q=camera.quaternion.clone();
   t.reel.time=6;townFrame(.066);
   check(still.distanceTo(camera.position)<.001&&q.angleTo(camera.quaternion)<.0001,'steady');
   check(!uniforms.optics.value.y&&!uniforms.dissolve.value,'quality');
   endReel();opt.low=false;opt.steady=false;size3D();townFrame(.068);
   check(!renderer.getContext().getError(),'WebGL');
   return errors
  },c);
  console.log(c,'screening',result);
  assert.deepEqual(result,[])
 }
})

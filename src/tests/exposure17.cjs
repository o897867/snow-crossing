// A calibrated grey-card cut checks bounded adaptation in both directions.
// Only tests read pixels from the exposure target.
const {quiet}=require('./quiet.cjs'),assert=require('node:assert/strict');
quiet(560,false,async p=>{
 let data=await p.evaluate(()=>{
  size3D();launchKyoto(false);opt.low=false;
  applyWindow(null,['','',7.33,1.6,-1.52,.016,2,1,57]);
  setStillness(false);townFrame(.032);
  const u=uniforms;
  const open=u.tex.value,px=new Uint8Array(4);
  const target=new T.DataTexture(px,1,1);
  const get=()=>{
   const rgb=new Uint8Array(4);renderer.readRenderTargetPixels(emulsion.current,0,0,1,1,rgb);
   return (rgb[0]+rgb[1]/255)/255
  };
  function run(level,n){
   px.set([level,level,level,255]);target.needsUpdate=true;
   let values=[];
   for(let i=0;i<n;i++){
    elapsed+=1/30;exposeFrame(elapsed,1);values.push(get())
   }
   return values
  }
  u.tex.value=target;town.exposure={};
  let initial=run(30,1)[0],outdoor=run(211,33),inside=run(30,33);
  u.tex.value=open;target.dispose();renderer.setRenderTarget(null);leaveTown();
  const failures=[];
  for(let i=0;i<16;i++){
   loadDestination(i);stepFrame(.03);
   if(renderer.getContext().getError()||u.useFilm.value||u.probing.value||u.poolLight.value.w)failures.push(i)
  }
  return {initial,outdoor,inside,failures}
 });
 let {initial,outdoor,inside,failures}=data;
 console.log('dark-start, bright-first, bright-end, dark-first, dark-end',initial,outdoor[0],outdoor.at(-1),inside[0],inside.at(-1),'days',failures);
 assert.deepEqual(failures,[]);
 assert(initial>.72&&outdoor[0]<initial&&outdoor[0]>initial-.1&&outdoor.at(-1)<.25);
 assert(inside[0]>outdoor.at(-1)&&inside[0]<outdoor.at(-1)+.09&&inside.at(-1)>.65);
 assert(outdoor.every((v,i)=>!i||v<=outdoor[i-1]+.001)&&inside.every((v,i)=>!i||v>=inside[i-1]-.001))
})

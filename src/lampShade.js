// The closest practical light sees the actual animated figures from above.
// Render only the moving casters. Avoid putting the lantern in its own shadow.
let poolDepth,poolCamera;
function resetPool(){
 Object.assign(uniforms,{poolVP:{value:new T.Matrix4()},poolMap:{value:null},poolLight:{value:new T.Vector4()}})
}
function lampSilhouette(time){
 const u=uniforms,light=u.poolLight.value;light.w=0;
 if(!town||opt.low||!u.lanterns.value||!town.self)return;
 const near=u.lightsNear.value,eye=camera.position;
 const score=v=>abs(v.w)<.011?99:hypot(eye.x-v.x,eye.y-v.y,eye.z-v.z)+.43*(1.-abs(v.w));
 let path=town.pool??={src:xyz(0,1000),time:-1,gain:0};
 const dt=time-path.time,cut=dt<0||dt>.3||path.time<0;
 let best=near.reduce((a,b)=>score(a)<score(b)?a:b);
 const previous=near.find(v=>v.x===path.src.x&&v.y===path.src.y&&v.z===path.src.z);
 if(!cut&&previous&&score(previous)<score(best)+.63)best=previous;
 const switchLamp=best!==previous;
 const want=sm((5.85-score(best))/2.54)*clamp(abs(best.w))*(.46+.54*u.nightMix.value);
 if(cut)path.gain=want;
 else if(switchLamp&&previous&&path.gain>.01){best=previous;path.gain=max(0,path.gain-6*dt)}
 else path.gain=lerp(switchLamp?0:path.gain,want,expEase(8.42,dt));
 path.src.set(best.x,best.y,best.z);path.time=time;
 if(path.gain<.004||!best.w)return;
 if(!poolDepth){
  poolDepth=new T.WebGLRenderTarget(512,512);
  poolDepth.depthTexture=new T.DepthTexture(512,512);
  poolCamera=new T.PerspectiveCamera(139,1,.105,6.5);
  poolCamera.rotation.x=-PI/2
 }
 // The player's head is invisible to the first-person camera, but it must
 // cast a shadow between the scarf and hat. The proxy is never drawn in colour.
 const r=town.self;
 if(!r.shadowHead){
  const head=r.shadowHead=new T.Mesh(new T.SphereGeometry(.136,14,10),new T.MeshBasicMaterial());
  head.scale.set(1.,1.28,1.12);head.visible=false;r.group.add(head)
 }
 const head=r.shadowHead,actors=new Set();
 if(r.group.visible){
  actors.add(r.group);
  head.position.set(0,camera.position.y-r.group.position.y-.051,-.068);head.visible=true
 }
 for(const a of town.actors){
  if(a.root.visible&&a.root.position.distanceToSquared(path.src)<33)actors.add(a.root)
 }
 let off=[];
 for(let o of scene.children){
  if(!o.visible)continue;
  if(actors.has(o)){
   o.traverse(child=>{
    if(child.visible&&(child.isSprite||child.isPoints||child.material?.transparent)){
     child.visible=false;off.push(child)
    }
   })
  }else{o.visible=false;off.push(o)}
 }
 const cam=poolCamera;
 cam.position.copy(path.src);cam.updateMatrixWorld();
 u.poolVP.value.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse);
 const prior=scene.overrideMaterial;
 scene.overrideMaterial=depthMaterial;
 try{renderer.setRenderTarget(poolDepth);renderer.render(scene,cam)}
 finally{
  scene.overrideMaterial=prior;for(let o of off)o.visible=true;
  head.visible=false;renderer.setRenderTarget(null)
 }
 u.poolMap.value=poolDepth.depthTexture;
 light.set(best.x,best.y,best.z,path.gain)
}
const lampCast=`
 uniform sampler2D poolMap;
 uniform mat4 poolVP;
 uniform vec4 poolLight;
 float lampShade(vec3 p,vec3 N){
  if(poolLight.w<.002)return 0.;
  vec3 L=poolLight.xyz-p;
  if(L.y<.18||dot(N,L)<=0.)return 0.;
  vec4 clip=poolVP*vec4(p+.009*N,1.);
  vec3 q=clip.xyz/clip.w*.5+.5;
  float edge=max(abs(q.x-.5),abs(q.y-.5));
  if(edge>.493||q.z>1.)return 0.;
  float penumbra=.74+.78*smoothstep(.5,3.37,L.y);
  float occ=0.;
  for(int j=0;j<9;j++){
   float a=float(j)*2.4;
   vec2 dir=vec2(cos(a),sin(a));
   float d=texture2D(poolMap,q.xy+dir*sqrt(float(j))*(penumbra/690.)).r;
   occ+=smoothstep(.00038,.00121,q.z-d);
  }
  float near=1.-smoothstep(1.16,4.81,length(L.xz));
  return occ/9.*poolLight.w*near*(1.-smoothstep(.339,.493,edge));
 }`;

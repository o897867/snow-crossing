// Optical depth to the first visible surface, evaluated along each view ray.
// The lamps share their position and falloff with the opaque lighting pass.
const litMist=`
 uniform vec4 lightsNear[4],airLight;
 uniform mat3 eyeAxes;
 uniform vec2 lensShift;
 vec3 scatter(vec2 uv,float depth){
  vec3 ray=eyeAxes*vec3((uv*2.-1.+lensShift)*persp,-1.);
  float span=length(ray);
  ray/=span;
  float farEnd=depth*span;
  vec3 air=vec3(0.);
  for(int i=0;i<4;i++){
   vec4 lamp=lightsNear[i];
   vec3 diff=lamp.xyz-eye;
   float along=dot(ray,diff);
   if(along<-.55||along>farEnd+.65||abs(lamp.w)<.001)continue;
   float r2=max(0.,dot(diff,diff)-along*along);
   if(r2>4.)continue;
   float extent=smoothstep(-.52,.65,along)*smoothstep(-.59,.51,farEnd-along);
   float density=exp2(-r2*2.06)+1.48*exp2(-r2*12.);
   air+=density*extent*abs(lamp.w)*(lamp.w<0.?vec3(1.,.409,.148):vec3(1.,.687,.369));
  }
  return air*airLight.z;
 }
 vec3 printStreet(vec3 c,float v){
  // The two palettes have different shadow colours, with a neutral skin midtone.
  vec3 low=mix(vec3(-.019,.011,.013),vec3(-.006,.003,.026),step(.5,harbor));
  vec3 high=mix(vec3(.029,.008,-.021),vec3(.024,.011,-.012),step(.5,harbor));
  float room=airLight.y;
  float dark=1.-smoothstep(.12,.52,v),pale=smoothstep(.42,.93,v);
  vec3 tone=c*(1.+airLight.x)+low*dark*(1.-.87*room)+high*pale;
  tone+=vec3(.027,.005,-.018)*room*(1.-pale);
  tone+=vec3(.003,.006,.012)*dark*nightMix;
  tone+=(smoothstep(.03,.93,clamp(c,0.,1.))-c)*.109;
  return mix(c,tone,airLight.w);
 }`;
// A small periodic volume, fixed to the world. Fade before wrapping so a turn
// never drags a particle across the image. The rain and snow are separate.
function luminousDust(t){
 const g=new T.BufferGeometry(),a=new Float32Array(228*3);
 let n=t.kyo?107:809;
 for(let i=0;i<a.length;i++){
  n=(Math.imul(n,1664525)+1013904223)>>>0;
  a[i]=n/4294967296
 }
 g.setAttribute('position',new T.BufferAttribute(a,3));
 const m=shader(`
 uniform float tm,flip;
 uniform vec3 dir;
 uniform vec2 res;
 uniform vec4 lightsNear[4],airLight;
 varying vec4 tint;
 void main(){
  float k=position.x*78.+position.z;
  float phase=tm*(.36+.41*position.y)+k;
  vec3 d=position*vec3(11.,5.,11.)+vec3(.21*sin(phase)+.066*tm,.19*cos(phase)-.053*tm,.186*sin(phase*.57));
  vec3 box=vec3(11.,5.,11.);
  vec3 v=mod(d-cameraPosition+.5*box,box)-.5*box;
  vec3 pt=cameraPosition+v;
  vec4 eyePt=viewMatrix*vec4(pt,1.);
  float r=length(v);
  float fade=smoothstep(.44,1.31,r)*(1.-smoothstep(3.26,5.47,r))*(1.-smoothstep(1.55,2.46,abs(v.y)));
  float pool=0.;
  for(int i=0;i<4;i++){
   vec3 q=pt-lightsNear[i].xyz;
   pool+=abs(lightsNear[i].w)*max(0.,1.-.326*dot(q,q));
  }
  float flare=pow(max(0.,dot(normalize(v),dir)),7.);
  float bits=airLight.y*(.22+.51*flare)+pool*(.16+airLight.z*8.);
  tint=vec4(1.,.861,.626,fade*(.36+.33*sin(phase*1.64))*min(.74,bits)*(1.-flip));
  gl_Position=projectionMatrix*eyePt;
  gl_PointSize=clamp(res.y*.005*(.64+position.z)/max(.52,-eyePt.z),1.,6.);
 }`,`varying vec4 tint;void main(){
  vec2 p=gl_PointCoord-.5;
  gl_FragColor=vec4(tint.rgb,tint.a*(1.-smoothstep(.01,.24,dot(p,p))));
 }`,{transparent:true,blending:T.AdditiveBlending,depthWrite:false});
 const dust=t.motes=new T.Points(g,m);
 dust.frustumCulled=false;dust.userData.dynamic=true;dust.visible=false;
 scene.add(dust)
}
function streetAir(t,dt){
 const u=uniforms,a=u.airLight.value;
 t.motes.visible=!opt.low;
 const wet=t.kyo?u.drizzle.value:clamp(t.snowfall*.54);
 const night=u.nightMix.value,room=+(t.room>=0);
 const sky=sm((camera.getWorldDirection(t.skyScan??=xyz()).y+.17)/.76);
 const target=room*(.063+.044*night)-sky*(1.-night)*.061+wet*.018;
 let state=t.exposure??={gain:target,room};
 // The eye accommodates more slowly on entering a dark shop.
 let settled=t.reel;
 state.gain=lerp(state.gain,target,settled?1:expEase(target>state.gain?1.54:3.51,dt));
 state.room=lerp(state.room,room,settled?1:expEase(3.83,dt));
 a.set(state.gain,state.room,(.008+.043*night+.024*wet)*(1.-state.room*.48),opt.low?0:1);
 u.eyeAxes.value.setFromMatrix4((t.eyes??=new T.Matrix4()).makeRotationFromQuaternion(camera.quaternion));
 const e=camera.projectionMatrix.elements;
 u.lensShift.value.set(e[8],e[9])
}

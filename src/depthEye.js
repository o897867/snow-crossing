// Measure the nearest visible layer in a small cone around the subject.
// Only a 1 x 1 colour target is needed. No synchronous GPU reads in play.
let depthEye=null;
const depthCode=`
 float focalMetres(vec2 rg){return 6.*(rg.x+rg.y/255.);}
 vec2 storeMetres(float z){
  float a=clamp(z/6.,0.,1.)*255.;
  return vec2(floor(a)/255.,fract(a));
 }`;
function createDepthEye(){
 const target=()=>new T.WebGLRenderTarget(1,1,{depthBuffer:false,minFilter:T.NearestFilter,magFilter:T.NearestFilter});
 const meter=new T.Scene();
 const pass=shader(`void main(){gl_Position=vec4(position.xy,0.,1.);}`,`
 uniform sampler2D zBuffer;
 uniform vec2 optics,anchor;
 uniform float footprint;
 ${depthCode}
 float surfaceAt(vec2 uv){
  return .045/(1.-.999839286*texture2D(zBuffer,uv).r);
 }
 void main(){
  vec2 radius=footprint*vec2(res.y/res.x,1.);
  float plane=optics.x;
  float count=0.,sum=0.,mass=0.;
  // An isolated cable or railing must not hide the face on both sides of it.
  for(int i=-2;i<=2;i++)for(int j=-2;j<=2;j++){
   vec2 cell=vec2(float(i),float(j))*.5;
   vec2 uv=anchor+radius*cell;
   if(min(uv.x,uv.y)<.001||max(uv.x,uv.y)>.999)continue;
   float w=1./(1.+dot(cell,cell)*1.13);
   float z=surfaceAt(uv);
   float cover=1.-smoothstep(plane-max(.126,.09*plane),plane-max(.068,.052*plane),z);
   count+=w*cover;sum+=w*cover*z;mass+=w;
  }
  float blocked=count/max(.0001,mass);
  float front=sum/max(.0001,count);
  float gain=optics.y;
  if(blocked>.55){
   plane=front;
   gain*=.58*smoothstep(.296,.531,front)*smoothstep(.55,.83,blocked);
  }else gain*=1.-smoothstep(.25,.55,blocked);
  if(mass<1.)gain=0.;
  gl_FragColor=vec4(storeMetres(plane),gain,blocked);
 }`,{depthTest:false,depthWrite:false});
 const quad=new T.Mesh(new T.PlaneGeometry(2,2),pass);quad.frustumCulled=false;meter.add(quad);
 return {meter,current:target(),point:xyz()}
}
function measureFocus(subject,auto){
 const u=uniforms;
 u.probing.value=0;
 if(!subject?.id||!auto||!u.detailed.value||subject.strength<.001)return;
 const m=depthEye??=createDepthEye(),id=subject.id;
 const aim=u.anchor.value;
 aim.set(.5,.5);
 if(id.head){
  const q=eyeLine(id,m.point).project(camera);
  if(abs(q.x)>1.05||abs(q.y)>1.05||q.z>1||q.z< -1){u.optics.value.y=0;return}
  aim.set(.5+.5*q.x,.5+.5*q.y)
 }else if(id.isObject3D){
  const q=id.localToWorld(m.point.set(0,-.222,0)).project(camera);
  if(abs(q.x)<.21&&abs(q.y)<.31)aim.set(.5+.5*q.x,.5+.5*q.y)
 }
 u.footprint.value=clamp((id.head?.055:.049)/(.001+2*subject.distance*u.persp.value.y),.014,.097);
 renderer.setRenderTarget(m.current);renderer.render(m.meter,flatCam);
 u.focusRead.value=m.current.texture;
 u.probing.value=1
}

// Warm local keys come from real fixtures. Their radius is limited and the
// fourth light fades out towards the fifth, so the set can change while walking.
const streetBounce=`
 uniform vec4 lightsNear[4];
 uniform float lanterns;
 vec3 warmKey(vec3 pt,vec3 N,vec3 V,float luster){
  vec3 sum=vec3(0.);
  if(lanterns<.001)return sum;
  for(int j=0;j<4;j++){
   vec4 lamp=lightsNear[j];vec3 D=lamp.xyz-pt;
   float r2=dot(D,D);
   if(r2>24.||abs(lamp.w)<.0001)continue;
   vec3 L=D*inversesqrt(max(.002,r2));
   float reach=1.-smoothstep(6.,24.,r2);
   float wrap=max(.0,.27+.73*dot(N,L));
   float rim=pow(1.-clamp(dot(V,N),0.,1.),2.);
   float back=rim*max(0.,-dot(L,V));
   float spec=pow(max(0.,dot(normalize(V+L+.00001),N)),23.);
   float shape=.41*wrap+back*.32+luster*.44*spec;
   vec3 amber=lamp.w<0.?vec3(1.,.432,.132):vec3(1.,.667,.301);
   sum+=amber*(abs(lamp.w)*reach*shape/(1.+.79*r2));
  }
  return sum*lanterns;
 }`;
function registerLamp(x,y,z,power){
 if(!town)return;
 (town.lamps??=[]).push({p:xyz(x,y,-z),power,d:0})
}
function lightStreet(){
 const u=uniforms,bed=u.lightsNear.value;
 u.lanterns.value=0;
 if(!town?.lamps)return;
 if(!opt.low){
  let here=camera.position;
  let nearest=[];
  for(let a of town.lamps){
   let d=a.p.distanceToSquared(here);
   if(d>=10.8*10.8)continue;
   a.d=sqrt(d);
   let j=0;while(j<nearest.length&&nearest[j].d<a.d)j++;
   if(j<5){nearest.splice(j,0,a);if(nearest.length>5)nearest.pop()}
  }
  const edge=nearest[4]?.d??10.8;
  for(let i=0;i<4;i++){
   const m=nearest[i];
   if(!m){bed[i].set(0,0,0,0);continue}
   let f=sm((edge-m.d)/1.56);
   bed[i].set(m.p.x,m.p.y,m.p.z,m.power*f)
  }
  u.lanterns.value=.268+.791*u.nightMix.value+.204*u.drizzle.value+.273*(town.room>=0)
 }
 for(let {root,rig} of town.actors){
  let m=rig.shade;
  if(!m)continue;
  m.visible=root.visible&&!opt.low&&root.position.distanceToSquared(camera.position)<144;
  if(!m.visible)continue;
  const a=root.position,x=a.x,z=a.z,sun=u.dir.value;
  // Sun at the back, warm pools under the street lamps.
  let strength=.71*(1-u.nightMix.value)*(1.-.8*u.drizzle.value);
  let X=-sun.x*strength,Z=-sun.z*strength;
  for(let v of bed){
   let dx=x-v.x,dz=z-v.z,d=dx*dx+dz*dz;
   let amount=abs(v.w)*u.lanterns.value*sm((15-d)/11)/(1+d);
   X+=amount*dx;Z+=amount*dz
  }
  let len=min(1.35,hypot(X,Z)),d=atan2(X,Z);
  let tip=x+.52*sin(d)*len,b=-z-.52*cos(d)*len;
  let y=town.kyo?kHeight(tip,b):westY(tip);
  if(abs(y-a.y)>.124){m.visible=false;continue}
  m.position.set(tip,y+.048,-b);
  m.rotation.set(-PI/2,d,0,'YXZ');m.scale.y=.68+1.94*len;
  m.material.opacity=min(.392,.36*len)*sm((144-a.distanceToSquared(camera.position))/65)
 }
}

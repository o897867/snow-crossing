// Local particles have mass-dependent drag, ground contact and a finite lifetime.
// One dynamic draw, with a pool shared by weather and shoe impacts. Coordinates
// are in metres, positive z down the street until the vertex buffer is filled.
function impactSystem(){
 const capacity=1440,items=Array.from({length:capacity},()=>({life:0}));
 const positions=new T.BufferAttribute(new Float32Array(capacity*3),3).setUsage(T.DynamicDrawUsage);
 const data=new T.BufferAttribute(new Float32Array(capacity*4),4).setUsage(T.DynamicDrawUsage);
 const geo=new T.BufferGeometry();geo.setAttribute('position',positions);geo.setAttribute('drop',data);
 const m=shader(`
  attribute vec4 drop;uniform vec2 res;uniform float nightMix;uniform vec3 dir;
  varying vec4 cell;varying vec3 col;
  void main(){
   vec4 v=modelViewMatrix*vec4(position,1.);
   gl_Position=projectionMatrix*v;
   gl_PointSize=clamp(drop.x*res.y*projectionMatrix[1][1]/max(.18,-v.z),1.25,88.);
   cell=drop;cell.y*=smoothstep(.19,.54,-v.z)*(1.-smoothstep(5.8,10.,-v.z));
   float rim=pow(max(.0,dot(normalize(position-cameraPosition),dir)),5.);
   col=mix(vec3(.939,.959,1.),vec3(.54,.658,.824),nightMix)+vec3(.42,.224,.063)*rim;
  }`,`
  varying vec4 cell;varying vec3 col;
  void main(){
   vec2 uv=gl_PointCoord*2.-1.;
   float r=length(uv);
   float alpha=1.-smoothstep(.43,1.,r);
   vec3 c=col;
   if(cell.z==1.)alpha=exp(-3.*r*r)*(1.-smoothstep(.5,1.,r));
   if(cell.z==2.){
    float h=length(uv*vec2(1.54,1.));
    alpha=(1.-smoothstep(.72,1.,h))*(.53+.47*h);
    c=mix(c,vec3(1.,.724,.417),cell.w);
   }
   if(cell.z==3.){
    float a=cell.w;
    vec2 p=mat2(cos(a),sin(a),-sin(a),cos(a))*uv;
    alpha=1.-smoothstep(.63,1.,length(p*vec2(1.34,1.)));
    c*=vec3(1.,.727,.766);
   }
   gl_FragColor=vec4(c,alpha*cell.y);
  }`,{transparent:true,depthWrite:false});
 const cloud=new T.Points(geo,m);
 cloud.frustumCulled=false;cloud.visible=false;cloud.userData.dynamic=true;scene.add(cloud);
 let seed=781,random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
 const system=town.impacts={cloud,items,random,total:0,landings:0,active:0,burst:0};
 let cursor=0,wasX=player.x,wasZ=player.z;
 function add(type,x,y,z,vx,vy,vz,ground,size,life,alpha,spin=0){
  if(opt.low)return;
  let p=items[cursor++%capacity];
  Object.assign(p,{type,x,y,z,vx,vy,vz,ground,size,life,ttl:life,alpha,spin,bounced:false});
  system.total++
 }
 system.add=add;
 system.step=(x,z,yaw,speed,kind,side,other=false)=>{
  if(opt.low||town.room>=0||speed<.11||abs(x-player.x)>7||abs(z-player.z)>7)return;
  if(kind!=='wet'&&kind!=='snow')return;
  const wet=kind==='wet',ground=(wet?kHeight(x,z):westY(x))+.018;
  const force=clamp(speed*.42,.37,1.5);
  const count=round((other?13:29)*force);
  system.burst++;
  if(wet)town.waterFilm?.hit(x,z,.523*force,true);
  for(let j=0;j<count;j++){
   let a=yaw+PI+2.4*(random()-.5)+side*.441;
   let u=(.48+random()*1.46)*force,fog=!wet&&j%5===0;
   add(wet?2:fog?1:0,x+(random()-.5)*.122,ground+.019,z+(random()-.5)*.135,
    sin(a)*u,(.46+random()*1.52)*sqrt(force),cos(a)*u,ground,
    fog?.093:wet?.0027+.0043*random():.005+.009*random(),fog?.81:.379+random()*.27,fog?.39:.834,wet?.28:0)
  }
 };
 system.update=(time,dt)=>{
  if(opt.low||town.room>=0||touchedCut()){
   cloud.visible=false;
   if(system.active||system.flushed!==system.total){
    for(let p of items)p.life=0;system.flushed=system.total
   }
   system.active=0;wasX=player.x;wasZ=player.z;return
  }
  function touchedCut(){return abs(player.x-wasX)>4||abs(player.z-wasZ)>4}
  wasX=player.x;wasZ=player.z;
  let count=0,wind=streetGust(time,player.z);
  for(let p of items){
   if(p.life<=0)continue;
   p.life-=dt;if(p.life<=0)continue;
   let fog=p.type===1,leaf=p.type===3,water=p.type===2;
   let drag=fog?4.3:leaf?2.37:water?.72:1.91;
   for(let t=min(dt,.14);t>0;){
    let h=min(t,1/90);t-=h;
    let a=1.-Math.exp(-drag*h);
    let flutter=leaf?sin(12*p.life+p.spin):0;
    p.vx+=a*((water?.08:.83)*wind+.48*flutter-p.vx);
    p.vz+=a*(.39*flutter-p.vz);
    p.vy-=h*(fog?.85:leaf?2.38:9.81);p.vy*=1.-a;
    p.x+=h*p.vx;p.y+=h*p.vy;p.z+=h*p.vz;
    if(p.y<=p.ground){
     system.landings++;p.y=p.ground;
     if(water&&p.ttl>1.)rainContact(p.x,p.z,p.ground);
     if(p.bounced||water||fog){p.life=0;break}
     p.vy*=-.226;p.vx*=.51;p.vz*=.51;p.bounced=true;
     p.life=min(p.life,leaf?.38:.161)
    }
   }
   if(p.life<=0)continue;
   let age=1.-p.life/p.ttl;
   positions.setXYZ(count,p.x,p.y,-p.z);
   data.setXYZW(count++,p.size*(fog?.564+age*1.86:1.),p.alpha*sm(p.life/.156)*(fog?1.-age:1.),p.type,p.spin+(leaf?age*12:0))
  }
  system.active=count;cloud.visible=count>0;geo.setDrawRange(0,count);
  if(count){positions.needsUpdate=true;data.needsUpdate=true}
 }
}
function stepWeather(t,dt){
 t.powder?.update(elapsed,dt);t.impacts?.update(elapsed,dt);
 if(t.waterFilm&&!opt.low&&t.room<0&&t.wet>.01)t.waterFilm.update(dt)
}

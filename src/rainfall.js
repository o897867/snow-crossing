// A moving patch of shallow water. Height and velocity follow a damped
// 2-D wave equation, with a sponge at the boundary and stable fixed substeps.
function streetWater(){
 const n=192,scale=16,dt=1/60,ds=1/scale;
 const height=new Float32Array(n*n),velocity=new Float32Array(n*n);
 const slopes=new Uint8Array(2*n*n);
 const map=new T.DataTexture(slopes,n,n,T.RGFormat);
 map.magFilter=map.minFilter=T.LinearFilter;map.needsUpdate=true;texes.push(map);
 const f=town.waterFilm={map,height,velocity,x:Infinity,z:Infinity,debt:0,hits:0,shoe:0};
 function scroll(A,x,z){
  if(abs(x)>=n||abs(z)>=n){A.fill(0);return}
  const first=max(0,-x),end=n-max(0,x);
  for(let row=0;row<n;row++){
   const y=z>=0?row:n-row-1,at=y*n,src=(y+z)*n;
   if(src<0||src>=n*n)A.fill(0,at,at+n);
   else{
    A.copyWithin(at+first,src+first+x,src+end+x);
    A.fill(0,at,at+first);A.fill(0,at+end,at+n)
   }
  }
 }
 f.shift=()=>{
  if(abs(f.x+6-player.x)<1.147&&abs(f.z+6-player.z)<1.147)return;
  const x=round(player.x)-6,z=round(player.z)-6;
  for(let a of [height,velocity])scroll(a,(x-f.x)*scale,(z-f.z)*scale);
  f.x=x;f.z=z
 };
 f.hit=(x,z,power,shoe=false)=>{
  const u=floor((x-f.x)*scale),v=floor((z-f.z)*scale);
  if(u<3||u>n-4||v<3||v>n-4)return;
  const k=n*v+u;
  f.hits++;if(shoe)f.shoe++;
  velocity[k]-=power;
  if(shoe)for(let i of [-1,1]){velocity[k+i]-=.63*power;velocity[k+i*n]-=.82*power}
 };
 f.update=delta=>{
  f.debt+=min(delta,.117);
  if(f.debt<dt)return;
  while(f.debt>=dt){
   // Wave speed 1.49 m/s. (speed * dt / ds)^2 must remain below 1/2.
   const gain=(1.49*dt/ds)**2;
   for(let y=1;y<n-1;y++)for(let x=1,i=n*y+1;x<n-1;x++,i++){
    const lap=height[i-1]+height[i+1]+height[i-n]+height[i+n]-4*height[i];
    const friction=(x<7||y<7||x>n-8||y>n-8)?.758:.939;
    velocity[i]=friction*(velocity[i]+gain*lap)
   }
   for(let i=n;i<n*n-n;i++)height[i]=(height[i]+velocity[i])*.989;
   f.debt-=dt
  }
  slopes.fill(128);
  for(let y=1;y<n-1;y++)for(let x=1,i=n*y+1;x<n-1;x++,i++){
   slopes[2*i]=clamp(128+257*(height[i+1]-height[i-1]),1,255);
   slopes[2*i+1]=clamp(128+257*(height[i+n]-height[i-n]),1,255)
  }
  map.needsUpdate=true
 };
 f.shift();f.update(dt)
}
function rainShelter(x,z,y){
 if(y<4.&& (kInside(x,z)>=0||artisanRoom(x,z)))return true;
 if(y<3.11)for(let shop of kStores){
  if(abs(z-shop.z)>4.04)continue;
  const d=(x-shop.x)*shop.s;
  if(d>=0&&d<1.219)return true
 }
 return false
}
function rainContact(x,z,y,umbrella=false){
 const t=town,e=t.impacts,rand=e.random;
 if(!umbrella)t.waterFilm.hit(x,z,.087+.11*rand());
 if(rand()>.593&&!umbrella)return;
 const warm=sm((1.79-min(abs(x-4.83),abs(x-10.97)))/1.25);
 for(let j=0;j<3;j++){
  const a=rand()*tau,s=.185+rand()*.618;
  e.add(2,x,y+.021,z,s*sin(a),.492+rand()*.877,s*cos(a),y,.0032+.005*rand(),.196+rand()*.199,.732,warm)
 }
}
function fallingWater(){
 const t=town,n=1672,verts=new T.BufferAttribute(new Float32Array(6*n),3).setUsage(T.DynamicDrawUsage);
 const geo=new T.BufferGeometry();geo.setAttribute('position',verts);
 const mat=new T.LineBasicMaterial({color:0xd2e2f6,transparent:true,opacity:.13,depthWrite:false});
 const rain=new T.LineSegments(geo,mat);rain.frustumCulled=false;rain.visible=false;rain.userData.dynamic=true;scene.add(rain);
 const rand=t.impacts.random;
 const drops=Array.from({length:n},()=>({x:Infinity,z:Infinity,y:0,v:0}));
 let last=0,amount=0;
 streetWater();
 function recycle(p,spread){
  p.x=player.x+19*(rand()-.5);p.z=player.z+19*(rand()-.5);
  p.y=kHeight(p.x,p.z)+(spread?9.5*rand():7.94+1.61*rand());p.v=5.3+rand()*1.82;
  p.wind=.47+.41*rand()
 }
 updates.push((u,dt)=>{
  const wet=t.wet=lerp(t.wet??0,+!!t.f.rain,expEase(1.5,dt));
  uniforms.drizzle.value=wet;
  rain.visible=wet>.045&&!opt.low;
  if(wet<.01)return;
  if(last<u&&!modal){last=u+1.34;filteredNoise(3.35,t.room>=0?.035:.078,3493,.08,0,'bandpass',.324);filteredNoise(3.31,.061,693,-.11,.09,'lowpass',.39)}
  if(!rain.visible)return;
  const x=player.x,z=player.z,rise=kHeight(x,z)+2.146;
  const gust=streetGust(u,z);
  let count=0,active=floor(n*wet);
  t.waterFilm.shift();mat.opacity=.124*sqrt(wet);
  for(let i=0;i<active;i++){
   const p=drops[i];
   if(abs(p.x-x)>9.51||abs(p.z-z)>9.51)recycle(p,true);
   const wind=(.42+gust*1.958)*p.wind;
   p.x+=dt*wind;p.z+=dt*.194;p.y-=dt*p.v;
   const floorY=kHeight(p.x,p.z)+.022;
   if(rainShelter(p.x,p.z,p.y)){recycle(p,false);continue}
   let dx=p.x-x,dz=p.z-z,d2=dx*dx+dz*dz;
   const canopy=t.self?.spread>.62&&d2<.566&&p.y<rise-.38*d2&&p.y>rise-.87;
   if(p.y<floorY||canopy){
    if(d2<32&&t.room<0)rainContact(p.x,p.z,canopy?rise-.38*d2:floorY,canopy);
    recycle(p,false);continue
   }
   if(t.self?.spread>.62&&d2<.566&&p.y<rise)continue;
   verts.setXYZ(2*count,p.x,p.y,-p.z);
   verts.setXYZ(2*count+1,p.x-wind*.027,p.y+p.v*.027,-p.z+.005);
   count++
  }
  // Short drips leaving the edge of the tile, accelerated from rest.
  if(t.room<0){
   amount+=dt*wet*24;
   while(amount>=1){
    amount--;
    const q=kStores[floor(rand()*kStores.length)];
    const xx=q.x+q.s*1.24,zz=q.z+7.82*(rand()-.5);
    if((xx-x)**2+(zz-z)**2<40)t.impacts.add(2,xx,3.01,zz,.048,0,0,.028,.009,1.345,.87,.44)
   }
  }
  verts.needsUpdate=true;geo.setDrawRange(0,count*2)
 })
}
function leafFlight(){
 const t=town,r=t.impacts.random;
 let debt=0;
 updates.push((time,dt)=>{
  if(opt.low||town.room>=0||!t.boughs)return;
  const wind=streetGust(time,player.z);
  debt+=dt*(2.5+wind*13)*(1.-.783*(t.wet||0));
  if(debt<1)return;
  debt-=1;
  const offset=floor(r()*t.boughs.length);
  for(let i=0;i<t.boughs.length;i++){
   const [x,y,z]=t.boughs[(offset+i)%t.boughs.length];
   if((x-player.x)**2+(z-player.z)**2>48)continue;
   t.impacts.add(3,x,y,z,wind+.18,r()-.61,r()-.51,kHeight(x,z)+.013,.012+.014*r(),6.4,.97,r()*tau);
   break
  }
 })
}
const rippleNormal=`
   vec2 grid=(vec2(wp.x,-wp.z)-rainOrigin)/12.;
   vec2 waveSlope=vec2(.0);
   if(surveyOn>.5&&min(min(grid.x,grid.y),min(1.-grid.x,1.-grid.y))>.003){
    waveSlope=texture2D(rainField,grid).rg-.502;
    float range=1.-smoothstep(3.69,5.48,length((grid-.5)*12.));
    waveSlope*=range;
    m+=waveSlope*vec2(.107,.174);
   }
`;

// A rolling height field in map coordinates. Stamp the actual heel contact of
// each walker. The field modulates the snow normal and coverage, not the camera.
function snowField(){
 const n=768,span=12,px=n/span,bytes=new Uint8Array(n*n);
 const map=new T.DataTexture(bytes,n,n,T.RedFormat);
 map.magFilter=map.minFilter=T.LinearFilter;map.needsUpdate=true;
 const field=town.powder={map,prints:[],x:Infinity,z:Infinity,dirty:true,last:-1};
 function draw(mark,fade){
  let ax=(mark.x-field.x)*px,az=(mark.z-field.z)*px;
  let a=sin(mark.yaw),b=cos(mark.yaw);
  for(let j=max(0,floor(az)-13);j<min(n,floor(az)+14);j++){
   for(let i=max(0,floor(ax)-13);i<min(n,floor(ax)+14);i++){
    const x=i-ax,z=j-az;
    let h=x*a+z*b,w=x*b-z*a;
    w+=.43*sin(h*.423+1.9);
    const sole=hypot(w/3.97,(h-3.82)/5.67),heel=hypot(w/3.3,(h+5.72)/3.58);
    const arch=hypot((w-.51)/2.97,(h+1.48)/4.08);
    const r=min(sole,arch,heel);
    if(r>1.48)continue;
    let tread=sm((.737-abs(sin(1.04*h+.49*abs(w))))*2.3);
    let rim=sm((r-.82)/.32)*(1-sm((r-1.14)/.34));
    let pit=(1.-sm((r-.72)/.36))*(.61+.39*tread)*(.87+.13*sm((abs(h+1.83)-.83)/1.84));
    let m=j*n+i,k=round(fade*(44*rim-109*pit));
    bytes[m]=k>0&&bytes[m]>=128?max(bytes[m],128+k):min(bytes[m],128+k)
   }
  }
 }
 field.press=(x,z,yaw)=>{
  field.prints.push({x,z,yaw,age:0});if(field.prints.length>116)field.prints.shift();
  field.dirty=true
 };
 field.update=(t,dt)=>{
  if(opt.low)return;
  for(let m of field.prints)m.age+=dt*(1.+2.63*town.snowfall);
  if(abs(player.x-field.x-6)>1.8||abs(player.z-field.z-6)>1.8){
   field.x=floor(player.x)-6;field.z=floor(player.z)-6;field.dirty=true
  }
  if(!field.dirty&&t-field.last<.68)return;
  bytes.fill(128);
  field.prints=field.prints.filter(m=>m.age<80);
  for(let m of field.prints)draw(m,1.-sm((m.age-14)/66));
  field.dirty=false;field.last=t;map.needsUpdate=true
 };
 field.update(0,0);texes.push(map);
}
const printRelief=`
   vec2 at=(vec2(wp.x,-wp.z)-snowOrigin)/12.;
   if(wp.y<.19&&min(min(at.x,at.y),min(1.-at.x,1.-at.y))>.002){
    float h=texture2D(heelMap,at).r-.502;
    if(abs(h)>.003){
     vec2 offset=vec2(1./768.,0.);
     vec2 slope=vec2(texture2D(heelMap,at-offset).r-texture2D(heelMap,at+offset).r,
                     texture2D(heelMap,at-offset.yx).r-texture2D(heelMap,at+offset.yx).r);
     m.xy+=slope*.82;
     c*=clamp(1.+.81*h,.57,1.12);
     m.b*=.63;
    }
   }`;

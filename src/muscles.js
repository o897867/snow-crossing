// Bake a sparse set of facial weights once. Only the residents close enough
// to read an expression upload a changed vertex buffer.
function muscleWeights(r,face){
 const {position:p,fibre:c}=face.geometry.attributes,buf=[];
 for(let j=0;j<p.count;j++){
  if(c.getW(j)!==8)continue;
  let x=p.getX(j),y=p.getY(j),z=p.getZ(j);
  if(z>-.025||y>.009)continue;
  const cheek=Math.exp(-(((abs(x)-r.face.cheek)/.023)**2+((y+.031)/.019)**2));
  const jaw=sm((-.066-y)/.039)*sm((.083-abs(x))/.027);
  const corner=Math.exp(-(((abs(x)-r.face.mouth)/.012)**2+((y+.07)/.017)**2));
  if(cheek+jaw+corner>.016)buf.push(3*j,x,y,z,cheek,jaw,corner)
 }
 r.muscles={p,data:Float32Array.from(buf),active:false};
 p.setUsage(T.DynamicDrawUsage)
}
function breatheFace(r,dt,t,d){
 let s=r.attention,m=r.muscles;
 // Different timing per speaker. A closed beat separates each short phrase.
 let pulse=t*(1.62+.13*sin(r.id*7))+r.id;
 let beat=pulse%4.2;
 let phrase=sm(beat/.16)*(1-sm((beat-3.11)/.46));
 let vowel=sm(.53+.57*sin(pulse*10.49+.68*sin(pulse*4.64)));
 let rounded=.5+.5*cos(pulse*5.84);
 let target=s.speaking?phrase*vowel*(.86+.14*cos(beat*4)):0;
 s.jaw=lerp(s.jaw||0,target,expEase(26,dt));
 s.purse=lerp(s.purse||0,s.jaw*rounded,expEase(17,dt));
 const close=sm((4.4-d)/1.14);
 const grin=s.smile*close,jaw=s.jaw*close;
 const active=grin+jaw>.002;
 if(m&&(active||m.active)){
  let a=m.p.array,b=m.data;
  for(let i=0;i<b.length;i+=7){
   let k=b[i],x=b[i+1],y=b[i+2],z=b[i+3],lift=b[i+4]*grin;
   let open=b[i+5]*jaw,ends=b[i+6]*grin;
   a[k]=x+Math.sign(x)*(.0013*lift+.00116*ends);
   a[k+1]=y+.0034*lift+.0027*ends-.0061*open;
   a[k+2]=z-.00215*lift+.00127*open-.00084*ends
  }
  m.p.needsUpdate=true;m.active=active
 }
 return s.jaw
}
function streetGlance(r,root,t,dt,d,angle,indoor,engaged){
 const s=r.attention;
 const period=8.14+.41*(r.id%8),time=(t+r.id*2.385)%period;
 const window=sm(time/.65)*(1-sm((time-1.86)/.84));
 const free=!engaged&&!s.speaking&&!r.camera&&!r.cup;
 const sideOfRoad=root.position.x>(town.kyo?7.9:10)?1:-1;
 const toShop=sideOfRoad*(cos(root.rotation.y)>0?1:-1);
 const side=indoor?(r.id%2?1:-1):toShop*(r.id%3===1?-1:1);
 const goal=free?side*window*sm((9-d)/2.1)*(1.-s.look):0;
 s.side=lerp(s.side||0,goal,expEase(3.97,dt));
 s.flick=lerp(s.flick||0,goal,expEase(17,dt));
 const pause=s.speaking?sm((sin(t*1.96+r.id)-.684)/.27):0;
 s.listen=lerp(s.listen||0,pause,expEase(6,dt));
 s.glance=.126*s.flick-.079*s.side-.083*s.listen+.021*clamp(angle,-1,1)*s.look;
 s.nod=lerp(s.nod||0,s.speaking?-.061*s.listen-.024*(s.jaw||0):0,expEase(8,dt))
}

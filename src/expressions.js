// Keep the corners of each eye pinned. The upper lid travels further than
// the lower lid. The iris coordinates follow the gaze independently of the lids.
function prepareExpression(r,mesh,gap,slope){
 let {position,fibre}=mesh.geometry.attributes;
 r.lids={position,fibre,base:position.array.slice(),color:fibre.array.slice(),gap,slope,span:r.face.span};
 position.setUsage(T.DynamicDrawUsage);fibre.setUsage(T.DynamicDrawUsage)
}
function glanceAt(r,head,root,t,dt,dist,bearing,engaged,hello,indoor){
 const s=r.attention??={x:0,y:0,look:0,tilt:0,smile:0,speaking:false};
 let f=town.focus||town.target;
 const responding=modal==='townPage'&&town.page==='speech'&&
  (!!f&&(f.human?f.id===r.id:hypot(f.x-root.position.x,f.z+root.position.z)<.75));
 s.speaking=responding;
 const notice=sm(hello/.64)*sm((2.48-hello)/.31);
 const near=sm((3.37-dist)/1.09)*sm((1.69-abs(bearing))/.59);
 let greeting=responding?1:indoor?.66:notice;
 let consult=sm(.5+.7*sin(.84*t+2.28*r.id));
 if(engaged)greeting=max(greeting,.3+.41*consult);
 s.look=lerp(s.look,r.camera?0:near*greeting,expEase(7,dt));
 streetGlance(r,root,t,dt,dist,bearing,indoor,engaged);
 let targetHeight=pathLevel(player.x,player.z)+1.597-.44*(town.self?.squat||0)-.38*town.sit;
 let pitch=atan2(targetHeight-root.position.y-root.scale.y*(.835+head.position.y),max(.65,dist));
 let shift=sm((sin(t*2.03+r.id*2.341)-.792)*5);
 let horiz=clamp((bearing+head.rotation.y)*.528,-.184,.184)*s.look;
 s.x=lerp(s.x,horiz+s.glance+(.042*shift-.016)*cos(t*1.27+r.id),expEase(19,dt));
 s.tilt=lerp(s.tilt,clamp(pitch,-.221,.264)*s.look,expEase(6,dt));
 s.y=lerp(s.y,clamp((pitch-s.tilt)*.53,-.12,.122)*s.look-.05*shift-.062*s.listen,expEase(15,dt));
 s.smile=lerp(s.smile,responding?.63+.19*sin(t*2):near*max(notice*(r.old?.72:.54),engaged?.36:.11),expEase(4.5,dt));
 return s.look
}
function faceMotion(r,dt,t,dist,hello){
 const s=r.attention;
 if(!s||!r.portrait.visible)return;
 let time=(t+r.id*2.894)%(6.73+.418*(r.id%5));
 let blink=u=>sm(u/.067)*(1-sm((u-.093)/.118));
 let closed=max(blink(time),blink(time-3.36),r.id%3===2?blink(time-3.68):0);
 let {base,color,position,fibre,gap,slope}=r.lids;
 let closure=.98*closed+.081*s.smile*(1-closed);
 if(dist<5.6||r.lids.live){
  for(let i=0;i<position.count;i++){
   let j=3*i,k=i*4;
   let a=clamp((abs(base[j])-gap)/r.lids.span,-1,1);
   let edge=slope*a-.00155*(1-a*a);
   let lift=base[j+1]>.0087?.29:1;
   position.array[j+1]=lerp(base[j+1],edge,closure*lift);
   if(color[k+3]===7){
    fibre.array[k]=color[k]-s.x*color[k+2];
    fibre.array[k+1]=lerp(color[k+1],.31,closure)-s.y+.055*s.smile;
   }
  }
  position.needsUpdate=fibre.needsUpdate=true;
  r.lids.live=dist<5.6;
  r.eyes.scale.y=1
 }else r.eyes.scale.y=1-.953*closed;
 let syllable=breatheFace(r,dt,t,dist);
 r.mouth.scale.y=.068+syllable*.928;
 r.mouth.scale.x=.827+.178*s.smile-.189*s.purse;
 if(r.lips&&dist<5.6){
  const {pos,base,width,slopeZ}=r.lips;
  for(let i=0;i<pos.count;i++){
   let k=3*i,w=abs(base[k])/width,jaw=i<pos.count*.5?1:-.115;
   let lift=.0038*s.smile*w*w-.00487*syllable*jaw*max(0,1.-w*w);
   pos.array[k]=base[k]*(1.+.036*s.smile-.084*s.purse);
   pos.array[k+1]=base[k+1]+lift;
   pos.array[k+2]=base[k+2]+slopeZ[i]*lift-.00186*s.purse*(1.-w*w)-.00079*s.smile*w*w;
  }
  pos.needsUpdate=true
 }
}

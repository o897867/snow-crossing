// The path and the gaze are independent. Stop on collision instead of correcting position.
function beginPromenade(ky,kind='stroll'){
 let path=ky?[[7.844,.55],[7.883,5.12],[7.695,9.63],[7.658,13.52],[7.696,19.33],[7.877,23.17],[7.872,30.88],[7.822,34.221]]:
 [[.596,3.48],[.531,7.19],[.491,14.73],[.798,19.722],[-.477,24.133],[-.548,28.407],[.593,34.261],[.497,38.664]];
 if(kind==='hill')path=ky?
  [[-16.046,57.5],[-16.621,63.22],[-16.26,68.026],[-15.621,71.96],[-15.873,77.76],[-16.25,87.75],[-16.513,93.44]]:
  [[-146.41,83.21],[-138.27,82.88],[-129.25,82.761],[-121.36,82.935],[-108.28,82.56],[-98.54,82.85],[-91.12,82.94]];
 if(kind==='promenade')path=ky?
  [[9.782,51.48],[9.342,55.26],[9.432,61.914],[10.547,66.7],[10.301,73.61],[9.42,76.498]]:
  [[.722,53.392],[.672,58.833],[.752,64.21],[1.08,71.174],[.941,79.96],[.191,84.217]];
 let length=0,x=player.x,z=player.z;
 let lengths=path.map(([X,Z])=>{length+=hypot(X-x,Z-z);x=X;z=Z;return length});
 town.promenade={path,kind,index:0,blocked:0,last:player.z,x:player.x,lengths,length,
  gaze:!opt.steady,previousYaw:player.yaw,previousPitch:player.pitch,
  cues:[[0,player.yaw,player.pitch,town.frameWidth],...strollCues[+ky][kind]]};
 $('#scenicTitle span').textContent='移动鼠标看两侧　·　按 WASD 接手行走';
}
function promenadeInput(t,p,dt){
 let a=t.promenade;
 if(!a)return;
 if(t.seat||t.mount||t.event||t.ride||t.food||t.shot||!peace||t.room>=0){t.promenade=null;return}
 if(dt>0&&hypot(p.z-a.last,p.x-a.x)<dt*.078)a.blocked+=dt;else a.blocked=0;
 a.last=p.z;a.x=p.x;
 let [x,z]=a.path[a.index],d=hypot(x-p.x,z-p.z);
 if(d<.193){
  if(++a.index===a.path.length){t.promenade=null;return}
  ;[x,z]=a.path[a.index];d=hypot(x-p.x,z-p.z)
 }
 if(a.blocked>1.49){t.promenade=null;return}
 guidePromenade(a,p,d,dt);
 let shift=0,dx=(x-p.x)/max(.01,d),dz=(z-p.z)/max(.01,d);
 for(let human of t.walkers)if(!human.away){
  let u=human.x-p.x,v=human.z-p.z;
  let ahead=u*dx+v*dz,side=v*dx-u*dz;
  if(ahead>-.16&&ahead<1.76&&abs(side)<.91)shift+=(side<0?-1:1)*sm((1.77-ahead)/1.47)*sm((.913-abs(side))/.584)
 }
 let angle=atan2(dx,dz)+clamp(shift,-.698,.698);
 let pace=t.kyo&&p.z>22.8&&p.z<31?.54:a.kind==='stroll'?.735:a.kind==='hill'?.679:.61;
 return [pace*cos(angle-p.yaw),pace*sin(angle-p.yaw)]
}

// Progress comes from the distance along each street, never from a timer.
// Each cue is [fraction, bearing, elevation, vertical field of view].
const strollCues=[
 {
  stroll:[[.12,-.61,.147,63],[.23,.019,.06,66],[.36,.596,.142,61],[.54,.31,.048,62],[.77,-.37,.091,64],[1,.027,.222,55]],
  hill:[[.16,1.561,-.074,54],[.31,1.2,-.055,58],[.57,1.55,-.138,56],[.76,1.91,-.088,59],[.93,1.552,-.09,49],[1,1.552,-.075,49]],
  promenade:[[.18,.92,-.005,58],[.37,1.29,-.152,55],[.58,.47,.061,61],[.81,.946,.137,58],[1,1.466,-.043,52]]
 },{
  stroll:[[.14,-.496,.084,63],[.31,.067,.095,65],[.49,.537,.163,58],[.69,.065,.235,64],[.86,.027,.34,61],[1,-.098,.177,58]],
  hill:[[.17,.288,.051,60],[.32,.838,-.134,56],[.48,.421,.037,60],[.64,-.338,.097,62],[.83,.669,.113,57],[1,1.044,.052,55]],
  promenade:[[.19,-.374,.078,61],[.38,-.081,.14,63],[.6,.521,.057,56],[.79,.186,.092,61],[1,.081,.219,58]]
 }
];
function guidePromenade(a,p,d,dt){
 if(!a.gaze)return;
 // The first manual turn hands the gaze back until the next walk.
 if(opt.steady||holdingFocus||abs(wrap(p.yaw-a.previousYaw))+abs(p.pitch-a.previousPitch)>.00001){
  a.gaze=false;return
 }
 const u=clamp((a.lengths[a.index]-d)/a.length);
 let j=1;
 while(j<a.cues.length-1&&a.cues[j][0]<u)j++;
 const from=a.cues[j-1],to=a.cues[j];
 const f=sm((u-from[0])/(to[0]-from[0]));
 const move=(value,n,rate)=>value+clamp(lerp(from[n],to[n],f)-value,-rate*dt,rate*dt);
 p.yaw=a.previousYaw=move(p.yaw,1,.233);
 p.pitch=a.previousPitch=move(p.pitch,2,.096);
 town.frameWidth=move(town.frameWidth,3,2.8)
}

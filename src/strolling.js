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
 town.promenade={path,kind,index:0,blocked:0,last:player.z,x:player.x};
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

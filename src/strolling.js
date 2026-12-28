// Only the fourth scenic button starts walking. Mouse look stays completely free.
// Use normal movement and collisions. Do not snap the player forward on blockage.
function beginPromenade(ky){
 let path=ky?[[7.844,.55],[7.883,5.12],[7.695,9.63],[7.658,13.52],[7.696,19.33],[7.877,23.17],[7.872,30.88],[7.822,34.221]]:
 [[.596,3.48],[.531,7.19],[.491,14.73],[.798,19.722],[-.477,24.133],[-.548,28.407],[.593,34.261],[.497,38.664]];
 town.promenade={path,index:0,blocked:0,last:player.z,x:player.x};
 $('#scenicTitle span').textContent='移动鼠标看两侧　·　按 WASD 接手行走';
}
function promenadeInput(t,p,dt){
 let a=t.promenade;
 if(!a)return;
 if(t.seat||t.mount||t.event||t.ride||t.food||t.shot||!peace||t.room>=0){t.promenade=null;return}
 if(dt>0&&hypot(p.z-a.last,p.x-a.x)<dt*.078)a.blocked+=dt;else a.blocked=0;
 a.last=p.z;a.x=p.x;
 let [x,z]=a.path[a.index],d=hypot(x-p.x,z-p.z);
 if(d<.19||p.z>=z-.08){
  if(++a.index===a.path.length){t.promenade=null;return}
  ;[x,z]=a.path[a.index];d=hypot(x-p.x,z-p.z)
 }
 if(a.blocked>1.49){t.promenade=null;return}
 let shift=0;
 for(let human of t.walkers)if(!human.away&&human.z>=p.z-.26&&human.z<p.z+1.85){
  let dx=p.x-human.x,dz=human.z-p.z;
  if(abs(dx)<.85)shift+=(dx<0?-1:1)*sm((1.86-dz)/1.36)*sm((.88-abs(dx))/.57)
 }
 let angle=atan2((x-p.x)/max(d,1.)+clamp(shift,-.794,.794),(z-p.z)/max(.01,d));
 let pace=t.kyo&&p.z>22.8&&p.z<31?.54:.735;
 return [pace*cos(angle-p.yaw),pace*sin(angle-p.yaw)]
}

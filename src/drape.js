// Each strip hangs from the eave independently. The constrained chain is
// integrated at 90 Hz, with the upper endpoint fixed. Positions use map x/y.
function drapePanels(mesh,q,width,height,count,top){
 const position=mesh.geometry.attributes.position,hem=height/7,bar=q.x+q.s*.487;
 const sheets=Array.from({length:count},(_,k)=>({
  z:q.z+q.s*width*((k+.5)/count-.5),
  knots:Array.from({length:8},(_,j)=>({x:0,y:-j*hem,X:0,Y:-j*hem}))
 }));
 const state={sheets,hem,top,bar,remainder:0};
 (town.curtains??=[]).push(state);
 const dt=1/90;
 function step(sheet,t){
  const {z,knots}=sheet;
  const force=4.6*streetGust(t,z)+.76*sin(t*2.16+z)+.27*cos(3.6*t-z);
  const visitor=player.x-bar;
  const touch=sm((.364-abs(player.z-z)+width/count*.34)/.29)*sm((.432-abs(visitor))/.27);
  for(let j=1;j<8;j++){
   let p=knots[j],x=p.x,y=p.y,loose=j/7;
   let surface=clamp(visitor+.227*clamp(town.vx*1.3,-1,1),-.36,.36);
   let hit=touch*sm((loose-.357)/.58);
   p.x+=(x-p.X)*.969+dt*dt*(force*(.74+.38*loose)+161*hit*(surface-x));
   p.y+=(y-p.Y)*.969-dt*dt*9.81;
   p.X=x;p.Y=y
  }
  for(let i=0;i<6;i++)for(let j=1;j<8;j++){
   let a=knots[j-1],b=knots[j],x=b.x-a.x,y=b.y-a.y;
   let pull=1.-hem/max(.00001,hypot(x,y));
   if(j>1){pull*=.5;a.x+=pull*x;a.y+=pull*y}
   b.x-=pull*x;b.y-=pull*y
  }
 }
 position.setUsage(T.DynamicDrawUsage);
 mesh.geometry.computeBoundingSphere();mesh.geometry.boundingSphere.radius+=.7;
 updates.push((t,delta)=>{
  if(opt.low||abs(player.x-bar)>22||abs(player.z-q.z)>22)return;
  state.remainder+=min(delta,.1);
  if(state.remainder<dt)return;
  while(state.remainder>=dt){
   for(let sheet of sheets)step(sheet,t-state.remainder);
   state.remainder-=dt
  }
  for(let [k,sheet] of sheets.entries())for(let j=0;j<8;j++){
   const p=sheet.knots[7-j];
   for(let i=0;i<14;i++){
    let idx=(8*k+j)*14+i;
    position.setX(idx,bar+p.x);position.setY(idx,top+p.y)
   }
  }
  position.needsUpdate=true
 })
}
// A damped two-axis spring preserves angular velocity after changes of pace.
function followCloth(r,part,object,x,z,dt,stiffness){
 const s=r[part]??={x,z,vx:0,vz:0};
 let time=min(.12,dt);
 while(time>0){
  const h=min(1/120,time),damping=1.06*sqrt(stiffness);
  s.vx+=h*(stiffness*(x-s.x)-damping*s.vx);
  s.vz+=h*(stiffness*(z-s.z)-damping*s.vz);
  s.x+=h*s.vx;s.z+=h*s.vz;time-=h
 }
 object.rotation.x=s.x;object.rotation.z=s.z
}

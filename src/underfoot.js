// Cross section through the cleared promenade. The banks ramp down to the
// crossing height. Adjacent strips share vertices even at a chunk boundary.
function shoveledWalk(origin,sign){
 function pt(i,j){
  const z=-22.555+j*.276,x=origin+sign*(.146+i*.265);
  const rim=sm((1.42-i*.265)/1.33),end=sm((i-18)/4);
  const cross=sm((min(...bridges.map(b=>abs(b-z)))-1.73)/1.17);
  const edge=rim*cross*(.089+.057*cos(z*2.41)+.019*sin(z*6.75));
  const h=.0084+.0036*sin(x*3.59-z*1.5)+.0033*sin(x*9.9+z*6.)+edge+.013*end;
  return [x,h,z]
 }
 let last;
 for(let j=0;j<=247;j++){
  const row=Array.from({length:23},(_,i)=>pt(i,j));
  if(last)for(let i=0;i<22;i++){
   const band=sm((i-4)/4)*(1-sm((i-16)/4));
   const col=blend('#dce2ea','#bdc2cd',band*(.726+.218*sin(i*.864+j*.097)));
   face(last[i],row[i],row[i+1],last[i+1],col)
  }
  last=row
 }
}
// Small chips along the leading edges open up the joints at irregular
// intervals. Store the cut face independently of the dark substrate.
function streetSlab(x,z,col){
 const k=x*151.31+z*59.7, a=.455,b=.327;
 const rim=[[-a+.033,-b],[a-.023,-b],[a,-b+.017],[a,b-.017],
  [a-.011,b],[-a+.026,b],[-a,b-.019],[-a,-b+.023]];
 const point=(p,i,h,r)=>[x+p[0]*r+.003*sin(k*i),h,z+p[1]*r+.003*cos(i*25+k)];
 const top=rim.map((p,i)=>point(p,i,.008+.002*sin(k+i),.979+.005*sin(i*27.+k)));
 const bot=rim.map((p,i)=>point(p,i,-.006,1.));
 for(let j=0;j<8;j++){
  const i=(j+1)%8;
  face(bot[j],top[j],top[i],bot[i],mul(col,.79+.144*cos(k+j)));
  if(j>0&&j<7)tri(top[0],top[j],top[i],col)
 }
}

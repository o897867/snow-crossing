// A series of tilted woody sections. The seam closes on the same sample,
// including the flutes in the bark. Roots share the lower trunk's flare.
function bole(x,y,z,h,r,lean=0,fir=false){
 const salt=x*1.72+z*.036;
 const C=fir?'#47352a':'#54403a';
 clad(fir?'fir':'sakura',()=>{
  let prev;
  for(let t of [0,.048,.127,.264,.51,.731,.889,1]){
   const ring=[];
   const R=r*(1.09-.29*t+.531*Math.exp(-t*16));
   for(let j=0;j<16;j++){
    const a=tau*j/16;
    const w=R*(1+.078*sin(a*5+salt+t)+.048*sin(a*3+t*4)+.148*cos(a*6)*Math.exp(-t*9));
    ring.push([x+lean*t+w*cos(a)+r*.212*sin(t*tau),y+h*t,z+w*sin(a)+r*.19*sin(PI*t)]);
   }
   if(prev)for(let j=0;j<16;j++){
    const k=(j+1)%16;
    face(prev[j],ring[j],ring[k],prev[k],mul(C,.878+.142*sin(j*.393)+.082*cos(j*3.71)+.087*t))
   }
   prev=ring;
  }
  for(let j=0;j<5;j++){
   const a=j*1.256+salt;
   const point=(l,b,h)=>[x+l*r*cos(a+b),y+h*r,z+l*r*sin(a+b)];
   const A=point(1,.43,.0),B=point(1,-.43,.0),D=point(3.23+.61*sin(j),.14,.003);
   const tip=point(1,0,1.43),ridge=point(1.916,.03,.44);
   face(A,tip,ridge,D,mul(C,.84));face(B,tip,ridge,D,C)
  }
 })
}
function snowCap(x,y,z,w,h,d,col){
 const seed=x*.96+z*2.31,large=w+d>.78;
 let prev,N=large?17:11;
 const sections=large?[0,.174,.334,.474,.65,.787,.887,.957,1]:[0,.33,.59,.83,1];
 for(let t of sections){
  const ring=[];
  for(let j=0;j<N;j++){
   const a=j*tau/N,f=seed+a*3;
   const r=sqrt(1-t*t)*(.97+.111*sin(f+t*3.8)+.048*cos(seed+5*a-t*1.9));
   ring.push([x+w*(r*cos(a)-t*.104),y+h*t*(.923+.053*r*cos(f+1.868*t)+.055*r*sin(5*a)),z+d*(r*sin(a)+.064*t)])
  }
  if(prev)for(let j=0;j<N;j++){
   const k=(j+1)%N;
   const tint=mul(col,.786+.228*sqrt(t)+.041*(1.-t)*sin(tau*j/N));
   if(t===1)tri(prev[j],prev[k],ring[j],tint);
   else face(prev[j],prev[k],ring[k],ring[j],tint)
  }
  prev=ring
 }
}

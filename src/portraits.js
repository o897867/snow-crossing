// Sculpt elliptical sections in model space. Height, width radius, depth radius,
// forward offset. A little baked shading keeps the shape readable at low light.
function form(x,y,z,rows,col,N=12){
 let prev,dir=1;
 for(let j=0;j<rows.length;j++){
  let [Y,w,h,shift=0,off=0]=rows[j],cur=[];
  for(let n=0;n<=N;n++){
   let a=tau*n/N;
   cur.push([x+off+w*sin(a),y+Y,z+shift+h*cos(a)]);
   if(prev&&n){
    let f=.854+.095*cos(a-.7)+.092*sin(a*2+.8)+.065*(j/rows.length);
    if(j===1)f*=.81;
    let tone=mul(col,f);
    if(w*h===0)tri(prev[n-1],prev[n],cur[n],tone);
    else if(rows[j-1][1]===0)tri(cur[n-1],prev[n],cur[n],tone);
    else face(prev[n-1],prev[n],cur[n],cur[n-1],tone)
   }
  }
  prev=cur
 }
}
function oval(x,y,z,a,b,d,c,N=9){
 form(x,y,z,[[-b,0,0],[-.64*b,.77*a,.77*d],[0,a,d],[.64*b,.77*a,.77*d],[b,0,0]],c,N)
}

// The fringe shares a continuous scalp with the crown. Locks fan out to the
// temples, slipping under a hat or behind the ear instead of ending at a seam.
function combHair(r,tools){
 const {patch,cord,egg}=tools;
 const {female,robe,beret,cap,chef,old,id,hair}=r;
 const side=(id%2?1:-1),part=side*(.097+.379*(.5+.5*sin(id*3.68)));
 const brim=cap||beret||chef,short=!female||old||robe;
 const combed=robe||old||(!brim&&id%4===2);
 const swept=!brim&&(robe&&id%3!==2||!female&&id%3===1||id%7===0);
 let last=brim?.104:.166;
 for(let sign of [-1,1]){
  const full=sign!==side;
  for(let j=0;j<13;j++){
   let q=j/12,root=part+sign*.67*q;
   const bottom=brim?.043+.009*sin(5*q+id):combed?.073+.016*cos(6*q+id*.71):.049+.015*cos(4.7*q+id*.73);
   let low=bottom+.0021*cos(j*1.08+id)-.071*sm((q-.51)/.51);
   low+=.0061*sin(j*8.72+id)+.0033*cos(j*2.23);
   low+=swept?.025*(1.-q)-.018*sin(q*3.64):.006*sin(3.26*q+id*.48);
   if(brim)low-=.009*sm(sin(id+j*1.39));
   let count=full?1.943:1.684;
   let tip=part+sign*(.064+q*count)-side*(combed?.287:.432)*sin(2.23*q+.4);
   if(swept)tip+=sign*(.153+.192*sin(q*3.4))*(1-q);
   function strand(u,t,offset=0){
    const k=sm(t),g=sin(PI*t);
    let arc=lerp(root,tip,k)+sign*(full?.142:.058)*g-side*(swept?.317:.115)*sin(PI*t*.86);
    let width=(.162+.096*k)*(1.-.985*sm((t-.694)/.306));
    arc+=sign*(u-.5)*width;
    let y=lerp(last+.004*cos(j),low,t)+.013*g+.008*(u-.5)*t+.0043*cos(PI*u)*sm((t-.812)/.188);
    let rad=sqrt(max(.021,1-((y-.025)/.15)**2));
    let height=.0024*sin(PI*u)+.00137*cos(2.4*j)+(.0058+.0012*cos(j))*g;
    height-=sm((t-.889)/.111)*.0046;
    let x=(.113*rad+height+offset)*sin(arc);
    let z=-.009+(.136*rad+height+offset)*cos(arc);
    return [x,y,z]
   }
   const color=mul(hair,.82+.202*abs(sin(21*j+sign)));
   patch(6,20,(u,t)=>{
    let point=strand(u,t);
    return [...point,mul(color,.92+.23*sin(PI*u)+.111*cos(18.9*u+t))]
   },color,2);
   for(let n=0;n<4;n++){
    let line=[],offset=n===0?.12:n===1?.39:n===2?.67:.89;
    for(let a=0;a<=10;a++){
     let t=.035+.096*a;
     let p=strand(offset+.073*sin(6.*t+j),t,.00062);
     p[1]-=.0076*sm((t-.55)/.45)*(.66+.34*sin(j*4.14+3*n));
     line.push([...p,.037+.963*sin(PI*t)**.59])
    }
    cord(line,n===0?.00051:.00058,n===0?mul(hair,.618):blend(hair,'#e6b184',n===1?.134:.064),2,4)
   }
  }
  // Flyaways around the ears have their own, much finer silhouettes.
  for(let n=0;n<8;n++){
   let a=1.23+.061*n,h=short?.028:.117+.043*cos(n);
   let path=[];
   for(let i=0;i<=10;i++){
    let t=i/10;
    let x=sign*(.089+.014*sin(t*3.06)+.003*sin(4.11*t+n)+.006*t);
    let y=lerp(.094,-h+.026*sin(n*3.79),t);
    let z=.052+.107*cos(a)-.027*sm(t)+.015*sin(t*4.61+n*.216);
    path.push([x,y,z,.066+.88*(1-t*t)])
   }
   cord(path,.00103,mul(hair,.853+.243*sin(n)),2,5)
  }
 }
 if(robe){
  // Layered kanzashi anchored in the bun.
  for(let j=0;j<3;j++){
   const x=-.108+j*.012,y=.063+.02*sin(j*2.04),z=.005+.025*j;
   for(let i=0;i<5;i++){
    let a=.4*j+tau*i/5;
    egg(x+.012*cos(a),y+.012*sin(a),z,.01,.011,.007,j===2?'#f6baa4':i%2?'#ab3431':'#db5039',0,7)
   }
   egg(x,y,z+.008,.0058,.0058,.0062,'#f5c583',3,7)
  }
  for(let k=0;k<3;k++){
   let x=-.115-.0035*k,z=.027+.009*k;
   cord([[x,.066,z],[x-.009,.031,z],[x-.004,.012-.009*k,z]],.00125,'#a27a58',3);
   egg(x-.004,.011-.009*k,z,.0047,.0066,.005,'#f6e8bf',3,7)
  }
 }
}

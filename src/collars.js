// Layer the lining, folded edge and top cloth in front of the chest. Positive
// local depth faces the street. This geometry shares the torso's skinning.
function finishCollar(r,cut,w){
 const {cord,lathe,patch,egg}=cut,{jacket,trim,k,indoor,id,robe}=r;
 let shade=mul(jacket,.62),light=blend(jacket,'#e2cdaf',.24);
 if(robe||indoor){
  const silk='#fff0d9',lining=blend(trim,'#762e36',.51);
  lathe([[.394,.122,.101,.008],[.461,.09,.087,.002],[.51,.071,.064,-.011],[.515,.062,.058,-.011]],lining,4,25);
  for(let s of [-1,1]){
   // The wearer's left collar lies on top at the crossing.
   let length=s>0?.666:1;
   function edge(t,u,layer=0){
    let d=t*length,h=.517-.279*d;
    let x=s*(.061+.033*sin(PI*d)-.126*d)+s*(u*.053-.009);
    let y=h-.035*u*(1-d);
    let z=.037+.119*(1-(1-d)**4.71)-u*.016+(s<0?.008:0);
    return [x,y,z+layer-.007*cos(PI*2*u)]
   }
   patch(9,16,(u,t)=>{
    let c=u<.131?silk:u<.257?lining:jacket;
    return [...edge(t,u),mul(c,.952+.098*sin(u*6.17))]
   },jacket,0);
   for(let j of [.06,.23,.94]){
    let points=Array.from({length:14},(_,i)=>edge(i/13,j,.0018));
    cord(points,j<.07?.004:.0026,j<.07?silk:j<.3?lining:light,0,5)
   }
  }
  if(robe){
   // Small silk embroidery on the breast and sleeves.
   for(let j=0;j<3;j++){
    let x=-.127+.019*j,y=.356+.034*cos(2.68*j),z=.118+.012*j;
    for(let n=0;n<5;n++){
     let a=tau*n/5.0+.34;
     egg(x+.009*sin(a),y+.01*cos(a),z,.0044,.0059,.0023,j%2?'#eab699':'#f9dbb0',0,6)
    }
    egg(x,y,z,.003,.003,.003,'#b39251',3,6)
   }
  }
 }else if(!k||id%4===3){
  // Folded wool above the scarf. A fine barred selvedge follows the fold.
  const line=blend(trim,'#fce1ba',.53);
  lathe([[.456,.109,.11,.009],[.489,.131,.134,.013],[.509,.118,.119,.013],[.526,.087,.092,.007],[.528,.054,.058]],mul(trim,.94),5,32,.025);
  for(let m=0;m<4;m++){
   let pts=[];
   for(let i=0;i<=28;i++){
    let a=lerp(-PI*.64,PI*.64,i/28);
    pts.push([.144*sin(a),.439+.009*m+.022*sin(a-.27),.019+.146*cos(a)])
   }
   cord(pts,m===1?.0041:.00184,m===1?mul(trim,.611):line,5,4)
  }
  if(id%3===0){
   egg(.112,.417,.118,.023,.023,.012,'#634330',0);
   for(let a=0;a<5;a++)egg(.112+.011*sin(a*tau/5),.417+.011*cos(a*tau/5),.131,.006,.006,.004,'#d7aa61',3,6)
  }
 }
 if(!robe){
  for(let s of [-1,1]){
   // Shoulder caps and welt seams, running over the shoulder to the back.
   let x=s*(w-.011);
   const loop=[];
   for(let j=0;j<=12;j++){
    let a=j*PI/12;
    loop.push([x-.023*s*sin(a),.374+.069*sin(a),.089*cos(a)])
   }
   cord(loop,.0034,shade);
   for(let j=1;j<11;j+=2)cord([loop[j],loop[j+1]],.00137,light)
  }
 }
}
function settleWeight(r,torso,head,dt,t,spd,bow){
 const rest=(1-spd)*(1-bow),breath=sin(t*1.73+r.id*3.471);
 const change=rest*(sm(.5+.651*sin(t*.719+r.id*2.34))-.5);
 torso.position.x+=change*.037;
 torso.rotation.z-=change*.057;
 head.rotation.z+=change*.037;
 torso.scale.z=1+.0087*breath*rest;
 head.position.y+=(.002*breath*rest-(r.lastBreath||0));
 r.lastBreath=.002*breath*rest
}

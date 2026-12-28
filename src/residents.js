function dressWalker(id,root,torso,head,coat,scarf,indoor,limbs){
 let r=personStyle(id,coat,scarf,indoor);
 let {robe,skin,trim,jacket,pants,k,female:f}=r;
 let w=f?.175:.202,h=indoor?-.128:f?-.348:id%3===1?-.158:-.245;
 let bundled=!k||id%4===3;
 let seam=mul(jacket,.67),boot=robe?'#29232b':id%3?'#553c37':'#362b2b';
 let badge='#dbae70',silk='#fceace';
 torso.position.y=.858;sculptPortrait(r,head);
 tailoring(torso,({lathe,egg,patch,cord})=>{
  finishCollar(r,{lathe,egg,patch,cord},w);
  lathe([[.425,.087,.074,0,0,.79],[.464,.062,.054,0,0,.83],[.497,.052,.05,.003,0,.82],[.55,.05,.053,.008,0,.72],[.591,.06,.061,.009,0,.7]],skin,1,21);
  lathe([[.007,w+.004,.126],[.058,w,.114],[.159,w-.028,.099],[.245,w-.017,.112],[.308,w-.005,.131,.004],[.38,w,.111],[.417,w+.013,.093],[.439,w-.006,.077],[.452,w-.038,.081],[.471,.095,.07],[.488,.061,.063]],jacket,robe?4:0,26,.016);
  for(let s of [-1,1]){
   if(robe||indoor){
    let edge=[[s*.057,.498,.052],[s*.051,.439,.096],[s*.024,.363,.129],[-s*.024,.281,.138],[-s*.065,.185,.115]];
    if(s===1)edge=edge.slice(0,3).concat([[0,.32,.135]]);
    cord(edge,.008,silk);cord(edge.map(([x,y,z])=>[x+s*.021,y,z-.003]),.014,blend(jacket,trim,.29))
   }else{
    if(bundled)patch(6,10,(u,v)=>{
     let x=lerp(.098-.063*v,.143-.098*v,u)*s;
     return [x,.433-.208*v+.005*sin(PI*v)*u,.086+.047*sin(PI*.79*v)+.017*v-.019*u,mul(jacket,1.19-.31*u)]
    },jacket);
    cord([[s*.079,.094,.112],[s*.144,.048,.078],[s*.159,.036,.061]],.008,seam)
   }
  }
  if(robe){
   lathe([[.05,.163,.114],[.061,.18,.128],[.128,.174,.124],[.219,.165,.125],[.224,.149,.106]],trim,5,28);
   for(let y of [.071,.137,.206])lathe([[y,.178,.129],[y+.008,.178,.129]],y===.137?silk:badge,3,22);
   for(let s of [-1,1])egg(.073*s,.142,-.125,.088,.086,.074,trim);
   egg(.019,.136,.131,.022,.014,.008,badge,3)
  }else if(indoor){
   for(let s of [-1,1])cord([[s*.123,.457,.062],[s*.12,.351,.104],[s*.081,.178,.113]],.013,trim);
   patch(9,7,(u,t)=>[(u-.5)*(.344-.117*t),.052+.286*t,.125+.024*t-.05*(u*2-1)**2],trim);
   cord([[-.116,.336,.105],[0,.34,.15],[.116,.336,.105]],.0037,silk);
   lathe([[.021,.191,.133],[.072,.185,.134],[.085,.169,.124]],mul(trim,.82));
   egg(.057,.296,.136,.037,.016,.006,silk)
  }else{
   for(let j=0;j<3;j++)egg(.021,.283-j*.106,.142-.014*j,.011,.011,.007,badge,3);
   if(bundled){
   lathe([[.386,.111,.096,.031],[.413,.131,.139,.022],[.441,.142,.139,.017],[.46,.138,.138,.015],[.48,.137,.131,.008],[.498,.126,.127],[.516,.111,.113],[.509,.061,.068]],trim,5,27,.033);
   lathe([[.441,.144,.144,.014],[.447,.144,.143,.014]],blend(trim,silk,.56),5,28,.03);
   egg(-.068,.418,.117,.065,.059,.056,trim,5,14);
   }else{
    const yarn=blend(trim,'#997758',.22);
    lathe([[.385,.08,.081],[.47,.081,.081],[.492,.078,.077],[.506,.074,.073],[.513,.063,.062]],yarn,5,28);
    // Knit front continues under the lapels without a gap at the shoulder.
    patch(12,12,(u,t)=>{
     let x=(2*u-1)*(.013+.046*t);
     return [x,.324+.137*t+.017*abs(u-.5),.139-.058*t+.009*sin(PI*t)-4.27*x*x,mul(yarn,.907+.066*cos(11*t))]
    },yarn,5);
    for(let s of [-1,1]){
     const edge=(u,t)=>[s*(.057+.088*u-.043*t-.052*u*t),.48-.205*t-.048*u,.091+.067*t+.019*sin(t*PI)-.029*u+.009*sin(PI*u)];
     patch(7,10,(u,t)=>[...edge(u,t),mul(jacket,1.25+.077*sin(PI*u)-.168*u)],jacket);
     cord(Array.from({length:13},(_,i)=>edge(.935,i/12)),.00176,seam,0,4)
    }
    cord([[0,.327,.141],[0,.282,.139],[.023,.073,.124]],.004,seam)
   }
   if(id===0||id%3===2){
    cord([[.159,.444,.085],[.088,.342,.15],[-.027,.204,.153],[-.154,.082,.119],[-.203,.039,.061]],.016,'#593d31');
    cord([[.158,.448,.079],[.127,.422,-.087],[-.09,.149,-.123],[-.201,.034,-.043]],.015,'#5a3b2f');
    lathe([[-.145,.031,.099,.037,-.205],[-.119,.064,.136,.04,-.204],[.01,.064,.132,.04,-.2],[.049,.046,.119,.036,-.198],[.052,.015,.103,.032,-.186]],'#804935',0,19);
    egg(-.252,-.018,.051,.022,.065,.124,'#9a6043',0,13);egg(-.273,-.049,.048,.009,.019,.017,badge,3)
   }else if(id%3===0||id===7){
    lathe([[-.027,.104,.039,-.149],[.032,.161,.083,-.147],[.278,.159,.103,-.161],[.349,.108,.086,-.149],[.379,.014,.01,-.14]],'#604232',0,17);
    egg(0,.117,-.221,.127,.094,.056,'#85563b',0,13);
    for(let s of [-1,1])cord([[s*.137,.174,-.181],[s*.142,.423,-.073],[s*.142,.444,.063],[s*.144,.334,.114],[s*.155,.092,.068]],.019,'#634034')
   }
  }
 });
 if(!robe&&!indoor&&bundled){
  r.scarf=nodeAt(torso,-.071,.411,.155);
  tailoring(r.scarf,({patch,cord})=>{
   patch(9,11,(u,v)=>[(u-.5)*.099-.021*v+.006*sin(v*9),-.233*v+.007*sin(u*8),.008*cos(v*4)+.009*sin(u*8)],trim,5);
   for(let j=0;j<12;j++)cord([[j*.0085-.071,-.227,.001],[j*.0085-.072,-.26-.013*cos(j*4),0,.31]],.003,trim)
  })
 }
 r.skirt=nodeAt(torso);
 let bottom=robe?-.692:indoor?-.356:h;
 r.edgeMesh=tailoring(r.skirt,({lathe,cord,patch,egg})=>{
  let L=robe?.194:f?.216:.218,col=indoor&&!robe?trim:jacket;
  lathe([[bottom,L-.026,.128,0,0,.65],[bottom+.01,L,.149],[bottom+.057,L,.147],[(bottom+.04)*.57,L-.014,.138],[-.018,w+.018,.137],[.052,w+.004,.125],[.082,w-.006,.117]],col,robe?4:0,32,.038);
  if(robe||!indoor){
   let x=robe?-.061:.023;
   cord([[x,.04,.134],[x-.011,bottom*.53,.147],[x-.026,bottom+.018,.151]],.004,robe?badge:seam);
   if(!robe)egg(.013,-.038,.141,.011,.011,.005,badge,3);
  }else{
   patch(7,4,(u,v)=>[(u-.5)*.2,-.173+.124*v,.148-.015*(2*u-1)**2],mul(trim,.82));
   cord([[-.1,-.05,.136],[0,-.051,.15],[.1,-.05,.136]],.004,silk)
  }
 });
 r.hemHeight=bottom; r.stitch=r.edgeMesh.geometry.attributes.position.array.slice();
 if(!k&&!indoor){
  r.puff=new T.Sprite(new T.SpriteMaterial({map:unit,color:0xeef7ff,transparent:true,opacity:.17,depthWrite:false}));head.add(r.puff)
 }
 for(let d of [-1,1]){
  let arm=nodeAt(torso,d*(w-.012),.388),elbow=nodeAt(arm,0,-.284),leg=nodeAt(torso,d*.083,0),knee=nodeAt(leg,0,-.381),foot=nodeAt(knee,0,-.377);
  let glove=k||indoor?skin:blend(jacket,'#332935',.74),rad=f?.066:.074;
  tailoring(arm,({lathe})=>{
   lathe([[-.31,rad-.013,.06],[-.274,rad,.069],[-.234,rad+.005,.075],[-.212,rad-.002,.071],[-.159,rad+.007,.078],[-.072,rad+.011,.082],[0,rad,.072],[.029,.05,.063],[.052,.011,.016]],jacket,robe?4:0,25,.031)
  });
  tailoring(elbow,({lathe,egg,cord})=>{
   lathe([[-.244,.049,.046],[-.232,.058,.059],[-.224,rad-.003,.061],[-.196,rad,.064],[-.186,rad-.004,.061],[-.15,rad+.003,.07],[-.128,rad+.001,.071],[-.109,rad+.008,.075],[-.102,rad+.002,.069],[-.087,rad+.006,.071],[-.06,rad-.002,.068],[-.048,rad+.004,.076],[.012,rad,.071],[.046,.05,.052],[.052,.018,.018]],jacket,robe?4:0,24,.036);
   lathe([[-.257,.048,.046],[-.249,.062,.058],[-.224,.061,.063]],robe?trim:mul(jacket,.78),5,15);
   if(!robe){
    for(let n=0;n<2;n++)egg(d*(rad+.002),-.208+n*.023,.019,.005,.008,.008,'#9c754c',3,7);
    lathe([[-.226,rad+.002,.064],[-.22,rad+.002,.065]],mul(jacket,1.21),0,18)
   }
   if(robe)egg(d*.014,-.108,-.071,.072,.153,.089,jacket,4,12);
   egg(0,-.281,.001,.034,.052,.044,glove,k||indoor?1:0,11);
   for(let j=0;j<4;j++){
    let a=j*.017-.025,b=-.366+.018*abs(j-1.46);
    cord([[0,-.292,a],[-d*.006,-.324,a],[-d*.018,b,a,.82],[-d*.024,b+.002,a,.23]],.0108,glove,k||indoor?1:0,7)
   }
   cord([[-.008*d,-.267,.021],[-d*.027,-.295,.046],[-d*.041,-.316,.039,.63]],.014,glove,k||indoor?1:0)
  });
  if(!robe)tailoring(leg,({lathe})=>lathe([[-.401,.059,.056],[-.361,.064,.069],[-.267,.067,.071],[-.167,.073,.08],[-.041,.081,.091],[.004,.086,.083]],pants,0,13,.029));
  tailoring(knee,({lathe})=>{
   if(robe){lathe([[-.336,.046,.048],[-.274,.047,.048]],silk);return}
   lathe([[-.336,.049,.051],[-.31,.061,.063],[-.284,.054,.058],[-.243,.062,.061],[-.128,.069,.072,-.012],[-.091,.073,.071,-.01],[-.031,.059,.062],[.023,.065,.065]],pants,0,13,.028)
  });
  tailoring(foot,({lathe,cord})=>{
   if(robe){
    // Low zori, split-toe tabi and two fabric straps.
    lathe([[-.078,.054,.119,.045],[-.062,.056,.122,.045],[-.056,.056,.122,.045]],'#523633',0,17);
    lathe([[-.056,.055,.122,.045],[-.044,.055,.119,.045]],'#cc9964',0,18);
    lathe([[-.046,.048,.114,.044],[-.037,.049,.115,.044],[-.017,.045,.104,.033],[.005,.042,.081,.02],[.038,.042,.046],[.084,.041,.044]],'#ede0c7',0,18);
    for(let s of [-1,1])cord([[s*.05,-.047,.022],[s*.041,-.011,.058],[.008*d,.0001,.112],[.006*d,-.038,.133]],.008,blend('#8d2629',jacket,.37));
    return
   }
   lathe([[-.077,.056,.126,.05],[-.066,.061,.131,.051],[-.047,.061,.129,.05]],'#282027',0,16);
   lathe([[-.05,.059,.13,.051],[-.034,.059,.13,.051],[-.012,.058,.114,.036],[.012,.057,.079,.011],[.064,.058,.062],[.102,.059,.062]],boot,0,16);
   for(let j=0;j<3;j++)cord([[-.031,.011+j*.013,.086-j*.011],[.003,.019+j*.013,.094-j*.011],[.03,.008+j*.013,.084-j*.011]],.0037,'#aa8970',0,4)
  });
  limbs.push({arm,leg,d,elbow,knee,foot})
 }
 clothCuts(r,torso,w,limbs);streetLuggage(r,torso,limbs);return r
}
function performWalker(t,dt,id,r,torso,head,limbs,phase,spd,hello,dist,indoor,umbrella){
 let talking=r.attention?.speaking;
 r.portrait.visible=dist<(opt.low?6.7:12.4);r.distant.visible=!r.portrait.visible;
 faceMotion(r,dt,t,dist,hello);
 let bow=hello>1.36?sin(PI*clamp((2.48-hello)/1.12))*(r.camera?.22:r.old?.76:1):0;
 let gait=spd*(r.old?.85:1),s=sin(phase),c=cos(phase),idle=sin(t*1.42+id),step=.022*s*gait;
 torso.position.set(step+.008*idle*(1-gait),.835-(.009+(r.robe?.022:.052)*abs(c)**2.9)*spd+.0023*sin(t*2+id)-.009*bow,0);
 torso.rotation.set(-.039*gait-.097*bow-.026*idle*(1-gait),-.081*c*gait+.027*idle,.031*s*gait-.016*idle);
 head.rotation.x=.016*sin(t*1.78+id)+.013*gait*cos(phase*2+.72)-(r.old?.067:0)-.027*bow+(r.attention?.tilt||0)+(r.attention?.nod||0)+(talking?.016*cos(t*4.81):0);
 head.rotation.z=.018*cos(t*1.28+id)+.016*gait*s;
 head.rotation.y+=.009*sin(t*1.39+id)*min(1,dt*65);
 r.skirt.rotation.set(.047*gait*abs(c),.082*c*gait,.026*s*gait);
 // Shape the lower coat round the moving knees, leaving the waist fixed.
 let hem=r.edgeMesh.geometry.attributes.position,P=r.stitch;
 for(let i=0;i<P.length;i+=3){
  let x=P[i],y=P[i+1],z=P[i+2],v=clamp(-y/-r.hemHeight);
  let k=clamp(x*8,-1,1),p=-k*gait*c;
  hem.array[i+2]=z*(1.+v*(.229+.427*abs(c)*gait)) - v*(p*(r.robe?.151:.112)+.014*sin(t*2.47+11*x)+.017*abs(s)*gait);
  hem.array[i+1]=y+v*v*.012*(sin(x*21+t*2.39)+gait*c)
 }
 hem.needsUpdate=true;
 let breeze=indoor?0:streetGust(t-.15,-torso.parent.position.z);
 if(r.pony)followCloth(r,'ponySpring',r.pony,-.209-.13*gait*sin(phase*2-.47),.257*breeze+.11*sin(t*1.4)+.2*gait*s,dt,133);
 if(r.scarf)followCloth(r,'scarfSpring',r.scarf,.084+.081*gait*(1+.53*sin(phase*2-.5)),.318*breeze-.081+.161*gait*s+.043*idle,dt,62);
 if(r.puff){
  let a=(t*.325+id*.316)%1;r.puff.visible=dist<6&&!opt.low&&a<.63;
  if(r.puff.visible){r.puff.position.set(.059*a,-.061+.21*a,-.143-.594*a);r.puff.scale.setScalar(.082+.62*a);r.puff.material.opacity=.163*sin(a*4.98)}
 }
 if(umbrella?.visible)umbrella.rotation.set(.021+.023*c*gait,.025*idle,.023*s*gait-.091*breeze);
 for(let {arm,leg,d,knee,elbow,foot} of limbs){
  let swing=c*d,push=max(0,s*d),stride=r.robe?.69:1,bend=(.136+.61*push*push)*gait*stride;
  leg.rotation.x=(swing*.358*stride+.04)*gait+bend*.49-torso.rotation.x;
  knee.rotation.x=-bend-.028;foot.rotation.x=-leg.rotation.x-knee.rotation.x-torso.rotation.x+gait*push*(.195-.292*swing);
  foot.rotation.y=-d*.094;
  let greet=(id===0&&!r.k||id%4===2)&&!r.old&&d>0&&hello>0&&!indoor&&!umbrella?.visible?sm(hello*2.7)*sm((2.48-hello)*3):0;
  let busy=indoor?.27*sin(t*1.96+id+d):0;
  arm.rotation.x=(indoor?.196+busy:-.247*swing*gait)-.09+greet*.28;
  arm.rotation.z=d*(.163+.021*idle+greet*(.531+.082*sin(t*6)));
  elbow.rotation.x=.224+.166*gait+greet*1.49+(indoor?.89-.32*busy:talking&&d<0?.86+.28*cos(t*4.3):0);
  elbow.rotation.z=-d*(.111+greet*.25+busy*.35);
  if(umbrella?.visible&&d>0){arm.rotation.x=.11;arm.rotation.z=.153;elbow.rotation.x=1.73}
 }
 settleWeight(r,torso,head,dt,t,spd,bow);
 shoulderAction(r,t,spd,bow,limbs,head,torso);
 walkingPose(torso,limbs,r,phase,spd,umbrella,dist);clearKnees(r,limbs,dist);
 passingGesture(r,t,dt,head,torso,limbs,spd,hello,dist,indoor,umbrella,talking);
 if(r.cup)head.rotation.x+=cuppa(r,torso,limbs,t,hello);
 if(r.portrait.visible&&dist<6)r.edgeMesh.geometry.computeVertexNormals()
}

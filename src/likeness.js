// Curved sections of the skull and fine modelling of the midface share one
// skin surface. Lids, lips and brow hairs lie on the same sampled surface.
function sculptPortrait(r,head){
 const {id,female:f,hair,old,skin,trim,cap,beret,chef,robe,lens,tail}=r;
 let brow=blend(hair,'#603831',.25),lip=blend(skin,'#9e3941',f?.79:.49);
 // Shape parameters are stable per resident and independent of the town RNG.
 let key=id*1.931+(r.k?2.43:.16),width=.991+.051*cos(key),length=.99+.042*sin(2*key);
 const M=r.face=faceStudy(r);
 let eyeGap=M.gap;
 let cheek=blend(skin,'#c86c61',f?.363:.269);
 let jaw=M.mandible,nose=1.021+.1*cos(id*1.22)+(f?-.06:.098);
 const profile=[
 [-.124,.002,.002,.057],[-.121,.023,.023,.056],[-.112,.041*jaw,.056,.039],
 [-.099,.059*jaw,.077,.02],[-.079,.074*jaw,.092,.006],[-.056,.086*(.41+.59*jaw),.097,.004],
 [-.037,.0915*(.82+.18*jaw),.102,.002],[-.021,.094,.105,.001],[-.004,.095,.106,.001],
 [.016,.094+.002*M.temple,.109,.001],[.035,.097,.113,0],[.059,.098,.111,-.004],
 [.081,.094,.102,-.008],[.108,.081,.088,-.013],[.131,.052,.056,-.013],[.142,.004,.004,-.02]];
 const cheekY=-.023-.003*(id%3),chin=M.chin,lipY=-.071+.0024*cos(key);
 const mouthWidth=M.mouth;
 function section(y){
  let i=0;while(i<profile.length-2&&y>profile[i+1][0])i++;
  let a=profile[max(i-1,0)],b=profile[i],c=profile[i+1],d=profile[min(profile.length-1,i+2)];
  let t=clamp((y-b[0])/(c[0]-b[0]));
  function k(j){
   let m=(c[j]-a[j])*(c[0]-b[0])/(c[0]-a[0]),n=(d[j]-b[j])*(c[0]-b[0])/(d[0]-b[0]);
   return b[j]+t*(m+t*(3*(c[j]-b[j])-2*m-n+t*(2*(b[j]-c[j])+m+n)))
  }
  return [k(1),k(2),k(3)]
 }
 function relief(x,y,z,mask=1){
  let l=abs(x),G=(u,v,w,h)=>Math.exp(-(((l-u)/w)**2+((y-v)/h)**2))*mask;
  let eye=G(eyeGap,.001,.026,.017),orb=G(.041,.019,.037,.012);
  let chinPad=G(0,-.102,.031,.014),blush=G(M.cheek,cheekY,.028,.019);
  let bridge=G(0,-.018,.0108,.034),tip=G(0,M.tip,.0123,.0094),ala=G(M.flare,M.tip-.003,.0078,.0061);
  let muzzle=G(.003,-.068,.033,.016),fold=G(.023,-.056,.005,.014);
  z+=M.malar*blush-.0079*eye+.0064*orb+.0064*chinPad*chin+.0059*muzzle+.0015*G(.004,-.059,.0028,.01);
  z+=nose*(.0176*bridge+.0164*tip+.0121*ala)-.0018*G(0,-.088,.026,.007);
  let cheekPlane=G(.066,-.056,.022,.018),underside=G(.01,-.047,.018,.0037);
  z-=.00167*cheekPlane+.0023*underside+.00126*fold;
  z+=.0016*G(eyeGap,-.008,.018,.0037)+.00127*G(.032,.009,.015,.0046);
  const bag=G(eyeGap,-.013,.022,.005),crease=G(.023-.36*(y+.055),-.058,.0034,.014);
  z+=.0026*bag*M.age-.0016*crease*M.age+.0017*G(.064,-.075,.016,.023)*M.age;
  // Subtle asymmetry between the two sides of the face. Every attached
  // curve samples the same surface including the alar and nasolabial folds.
  const sign=x<0?-1:1;
  const jawTurn=G(.069,-.074,.019,.016);
  const buccal=G(.058,-.062,.019,.022);
  const tear=G(.024-.68*(y+.007),-.017,.013,.0039);
  const smileLine=G(.022-.492*(y+.053),-.061,.0046,.016);
  const philtrum=G(.001,-.06,.003,.0068);
  z+=.00184*M.asymmetry*sign*(blush+orb*.56+jawTurn*.39);
  z+=.0021*jawTurn-(.0026+.0017*M.age)*buccal-.00084*tear-.00143*philtrum;
  z-=(.00114+.00052*M.fold+.0013*M.age)*smileLine;
  z+=.00119*G(.023,-.066,.013,.012)-.0012*G(.014,-.047,.0044,.006);
  let col=blend(skin,cheek,.89*blush+.48*tip+.44*ala+.21*orb);
  col=blend(col,'#724237',.19*orb+.127*cheekPlane+.34*underside+.148*G(.031,.005,.019,.006));
  col=blend(col,'#ffe0b9',.125*G(.003,-.019,.005,.027)+.112*G(.063,-.019,.021,.012));
  col=blend(col,'#813d35',.221*eye+.231*G(0,-.051,.017,.004)+.141*G(0,-.084,.02,.004)+.112*G(.043,-.009,.023,.009)+(old?.146:.044)*fold);
  col=blend(col,'#753836',M.age*(.129*bag+.228*crease+.05*eye)+.161*G(.006,-.06,.005,.007));
  col=blend(col,'#673839',(.06+.106*M.age)*smileLine+.08*tear+.072*philtrum+.046*buccal);
  let beard=!f&&(id===1||id%5===3||old)?sm((-y-.056+.016*l)/.041)*mask:0;
  col=blend(col,'#645559',beard*(r.k&&id===1?.088:.224));
  if(beard>.02)col=blend(col,'#353034',beard*.106*(.5+.5*sin(x*2e3+y*731)));
  return [z,mul(col,(.774+.226*mask)*(1-.18*G(.098,.025,.027,.105)-.112*G(.01,.069,.089,.02)-.127*G(.025,-.117,.058,.01)))]
 }
 function surface(x,y){
  let [w,d,c]=section(y);
  return relief(x,y,c+d*sqrt(max(.001,1-(x/w)**2)))[0]
 }
 let slim=f?.844:.86;
 head.position.set(0,(f?.628:.634)+(old?-.01:0),-.018);
 head.scale.set(slim*width,(old?.833:.891)*length,.902);
 const faceObject=r.portrait=nodeAt(head);
 const visage=tailoring(faceObject,({patch,lathe,egg,cord})=>{
  patch(118,96,(u,h,j)=>{
   let y=h<.68?-.124+h*.216:lerp(.02288,.142,(h-.68)/.32);
   let [w,d,c]=section(y),a=tau*u-.72*sin(tau*u),x=w*sin(a);
   let [z,shade]=relief(x,y,c+d*cos(a),sm(cos(a)*3.3));
   return [x,y,z,shade]
  },skin,8,true);
  for(let s of [-1,1]){
   earAndBrow({cord,egg,patch},s,M,brow,skin,cheek,surface);
   let a=M.flare*.76*s;
   let ny=M.tip-.0061;
   egg(a,ny,surface(a,ny)+.00116,.00313,.00151,.00165,blend(skin,'#6a3228',.82),1);
   let wing=[];
   for(let j=0;j<10;j++){
    let t=j/9,x=s*(M.flare+.0053*sin(t*PI)+.0013),y=ny-.002+.01*t;
    wing.push([x,y,surface(x,y)+.00058,sin(t*PI)])
   }
   cord(wing,.00064,blend(skin,'#a36553',.65),1,5);
   if(f)egg(s*.1,-.046,.004,.0045,.005,.004,'#ffc776',3,8);
   if(old){
    for(let a of [-1,1]){
     let w=[];
     for(let i=0;i<6;i++){
      let x=(.039+.006*i)*s,y=-.014+.00027*i*i+.0018*a;
      w.push([x,y,surface(x,y)+.00087,sin(.628*i)])
     }
     cord(w,.00074,blend(skin,'#894633',.45),1,4)
    }
   }
   if(lens){
    let q=[];for(let i=0;i<=28;i++)q.push([s*(.044+.032*cos(tau*i/28)),.001+.025*sin(tau*i/28),.123-.009*cos(tau*i/28)]);
    cord(q,.00195,'#463738',3);cord([[s*.076,.006,.114],[s*.099,.007,.055],[s*.108,.004,-.018]],.0021,brow,3)
   }
  }
  if(lens)cord([[-.012,.004,.132],[0,.009,.134],[.012,.004,.132]],.00186,'#78533a',3);
  });
 muscleWeights(r,visage);
 let lips=tailoring(faceObject,({patch})=>{
  let smile=(old?.00046:f?.00189:.00113)+.00093*cos(key);
  for(let s of [-1,1]){
   patch(22,5,(u,t)=>{
    let k=2*u-1,x=k*mouthWidth,y=lipY+smile*k*k-.00048*cos(k*6.14)+.00059*k*sin(key);
    let r=(1-k*k)*t;
    y+=s*r*M.lip*(s<0?.00837:.00677-.00117*cos(8*k));
    let z=surface(x,y)+.00156+.00256*(1-k*k)*sin(PI*t);
    let color=blend('#682e2b',s<0?blend(lip,skin,.285):lip,.194+.791*sm(t*3));
    return [x,y,z,blend(color,skin,.877*t*t+.19*k*k*(1-t))]
   },lip,1)
  }
  });
 const pos=lips.geometry.attributes.position;
 // A moving lip also slides in depth along the curve of the muzzle.
 const slopeZ=new Float32Array(pos.count);
 for(let i=0;i<pos.count;i++){
  const x=pos.getX(i),y=pos.getY(i);
  slopeZ[i]=(surface(x,y-.002)-surface(x,y+.002))/.004
 }
 r.lips={pos,base:pos.array.slice(),slopeZ,width:mouthWidth};
 tailoring(faceObject,({patch,lathe,egg,cord})=>{

  // Hairline sweeps down from the parting into the nape. Locks lie on curved
  // ribbons so the fringe has tapered ends rather than a rigid helmet edge.
  patch(56,21,(u,v)=>{
   let a=u*tau,edge=-.096+.18*sm((cos(a)+.16)/1.006)+.0042*cos(8.42*a+key)+.0026*cos(a*24.);
   let lat=lerp(Math.asin(clamp((edge-.026)/.144,-.98,.98)),1.57,v),R=cos(lat);
   return [.1138*R*sin(a),.026+.144*sin(lat),-.013+.139*R*cos(a),mul(hair,.77+.22*v+.074*cos(a*13))]
  },hair,2,true);
  for(let s of [-1,1]){
   // From the crown to in front of the ear. Stagger the tips and part the fringe.
   for(let j=0;j<10;j++){
    let t=j/9,L=f&&!robe&&!chef&&!old?(tail?.087:.151+.056*t):.016+.027*cos(t*2.2);
    if(cap&&!f)L=.026;
    let root=[s*(.046+.018*t),.144,-.026+.046*t];
    let mid=[s*(.103+.012*sin(PI*t)),.049,.089-.108*t];
    let q=[s*(.092+.009*cos(t*2)),Math.min(.014,-L*.193),.063-.088*t];
    let tip=[s*(.085+.017*t+.007*cos(j*4.1)),-L-.015*sin(j*3.663),.039-.063*t];
    let col=mul(hair,.929+.17*cos(j*3.11));
    patch(6,15,(a,u)=>{
     let k=1-u,pt=root.map((v,i)=>v*k**3+3*k*k*u*mid[i]+3*k*u*u*q[i]+u**3*tip[i]);
     pt[0]+=s*(.0056*sin(a*PI)+.009*sqrt(sin(u*PI)));
     pt[2]+=(a-.5)*.042*(1.-u**2.7);
     return [...pt,mul(col,.92+.162*sin(a*PI))]
    },col,2)
   }
  }
  combHair(r,{patch,cord,egg});
  if(f&&!robe&&!old&&!chef&&!tail){
   lathe([[-.237,.092,.044,-.077],[-.198,.126,.071,-.068],[-.077,.122,.087,-.063],[.074,.105,.096,-.046],[.117,.071,.087,-.029]],hair,2,24,.034)
  }
  if(robe||old&&f){
   egg(.008,.08,-.139,.077,.071,.057,hair,2,16);
   cord([[-.139,.096,-.034],[.036,.031,-.175]],.0038,'#cf9e5d',3);
   if(robe)for(let i=0;i<7;i++){
    let a=i*tau/7;egg(-.11+.016*cos(a),.073+.017*sin(a),.001,.012,.014,.011,i%2?'#df4c54':'#ffb5ad',0,7)
   }
  }
  if(cap){
   lathe([[.064,.12,.138,-.008],[.108,.122,.136,-.009],[.149,.112,.129,-.017],[.193,.089,.1,-.03],[.218,.039,.049,-.043],[.222,0,0,-.044]],trim,5,23,.021);
   lathe([[.061,.123,.138,-.008],[.067,.13,.147,-.008],[.112,.13,.147,-.008],[.121,.122,.14,-.008]],mul(trim,.89),5,30);
   for(let i=0;i<64;i++){
    const a=tau*i/64;
    const meridian=Array.from({length:8},(_,j)=>{
     let u=j/7,t=a+.013*sin(u*5.),k=.129+.003*sin(PI*u);
     return [k*sin(t),.064+.054*u,-.008+(k+.017)*cos(t),.33+.66*sin(u*PI)]
    });
    cord(meridian,.00297,mul(trim,.96+.099*cos(i*13.89)),5,5)
   }
   for(let j of [-1,1]){
    lathe([[.093+j*.012,.134,.151,-.008],[.097+j*.012,.134,.151,-.008]],blend(trim,'#fff1ce',.36),5,44)
   }
   egg(0,.227,-.047,.034,.029,.034,'#ebdfd3')
  }else if(beret||chef){
   let col=chef?'#f9f0db':id===0?'#293348':trim;
   lathe([[.056,.119,.132],[.074,.129,.151],[.092,.138,.151,-.007,f?.01:0],[.117,.144,.158,-.009,f?.015:0],[.14,.137,.152,-.01,f?.022:0],[.169,.081,.103,-.014,f?.029:0],[.181,.004,.003,-.016,.026]],col,0,22,.019);
   lathe([[.054,.121,.134],[.062,.128,.142],[.072,.13,.152],[.078,.13,.152]],mul(col,.746),5,34,.008);
   if(!chef){egg(.021,.18,-.016,.009,.012,.01,col);egg(-.079,.103,.132,.013,.013,.007,'#d6a455',3)}
  }
 });
 let eyes=r.eyes=nodeAt(faceObject,0,0);
 const slope=M.slant;
 const lids=tailoring(eyes,({patch,egg,cord})=>{
  for(let s of [-1,1]){
   let w=M.span,h=M.aperture*(1+s*M.canted*22);
   function eye(u,v,off=0){
    let a=2*u-1,x=(eyeGap+a*w)*s,arc=1-a*a;
    let y=slope*a+arc*h*(1.965*v-.727+.058*a);
    let z=surface(x,y)+.00109+.00315*arc*(1.-.39*(2*v-1)**2);
    return [x,y,z+off]
   }
   orbitalFold({cord,patch},M,s,skin,eye,surface);
   patch(24,9,(u,v)=>[...eye(u,v),[u,v,s]],skin,7);
   let lash=[],lower=[],crease=[];
   for(let j=0;j<=18;j++){
    let t=j/18,x=eye(t,1)[0],y=eye(t,1)[1]+.00346;
    lash.push([...eye(t,1,.00071),.252+.769*sin(t*PI*.823)]);
    lower.push([...eye(t,0,.00041),.061+.928*sin(t*PI)]);
    crease.push([x,y,surface(x,y)+.00074,sin(t*PI)])
   }
   let xx=(eyeGap+.0201)*s;
   lash.push([xx,.0031,surface(xx,.0031)+.0008,.095]);
   cord(lash,f?.00107:.00074,'#372425',2,5);
   cord(lower,.00073,blend(skin,lip,.69),1,5);
   cord(crease,.00076,blend(skin,'#773428',.46),1,4);
   // Short lashes grow along the outer rim. A tiny tear line catches the sky.
   for(let j=0;j<9;j++){
    let u=.47+j*.058,[x,y,b]=eye(u,1,.0009),l=.00162+j*.0002;
    cord([[x,y,b],[x+s*l*.56,y+.00084,b+.0013],[x+s*l,y+l*.77,b+.002,.09]],f?.00056:.00037,brow,2,4)
   }
   cord(Array.from({length:11},(_,i)=>[...eye(.157+.065*i,0,.00112),sin(PI*i/10)]),.00031,'#dcab94',3,4)
  }
 });
 prepareExpression(r,lids,eyeGap,slope);
 r.mouth=nodeAt(faceObject,0,lipY-.0018,surface(0,lipY)+.00121);
 tailoring(r.mouth,({egg})=>egg(0,0,0,.015,.00321,.00121,'#622b26',1));
 // A light profile keeps far pedestrians inexpensive. It uses the same silhouette.
 r.distant=nodeAt(head);r.distant.visible=false;
 tailoring(r.distant,({lathe,egg,cord})=>{
  lathe(profile.map(([y,w,d,c])=>[y,w,d,c]),skin,1,14);
  egg(0,.056,-.043,.116,.12,.107,hair,2);
  for(let s of [-1,1]){
   egg(.04*s,0,.1,.014,.004,.002,brow,2,6);
   egg(.09*s,.038,.019,.016,.061,.05,hair,2,7)
  }
  if(robe||f&&old)egg(0,.079,-.124,.074,.065,.058,hair,2,8);
  if(cap||beret||chef)egg(0,cap?.141:.117,-.01,cap?.133:.146,cap?.09:.066,.153,chef?'#f5e6d8':id===0?'#293348':trim,5,12);
  if(f&&!tail&&!robe&&!chef&&!old)egg(0,-.076,-.069,.12,.156,.071,hair,2,9)
 });

 if(tail&&!chef){
  r.pony=nodeAt(head,0,.053,-.124);
  tailoring(r.pony,({lathe,egg})=>{
   lathe([[-.277,.004,.005,-.064,.038],[-.215,.039,.048,-.06,.014],[-.147,.053,.06,-.049],[-.093,.052,.052,-.041],[-.047,.046,.039,-.037],[0,.016,.014]],hair,2,15,.064);
   egg(0,-.017,-.009,.034,.025,.038,trim)
  })
 }
}


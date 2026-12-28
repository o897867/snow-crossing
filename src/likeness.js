// Curved sections of the skull and fine modelling of the midface share one
// skin surface. Lids, lips and brow hairs lie on the same sampled surface.
function sculptPortrait(r,head){
 const {id,female:f,hair,old,skin,trim,cap,beret,chef,robe,lens,tail}=r;
 let brow=blend(hair,'#603831',.25),lip=blend(skin,'#9e3941',f?.79:.49);
 // Shape parameters are stable per resident and independent of the town RNG.
 let key=id*1.931+(r.k?2.43:.16),width=.991+.051*cos(key),length=.99+.042*sin(2*key);
 let eyeGap=.0357+.0019*cos(key+.33),sweep=id%2?1:-1;
 let cheek=blend(skin,'#c86c61',f?.363:.269);
 let jaw=1.003+.043*sin(id*7.42)+(f?-.032:.021),nose=.899+.116*cos(id*1.22)+(f?-.062:.138);
 const profile=[
 [-.124,.002,.002,.057],[-.121,.024,.024,.049],[-.112,.043*jaw,.051,.037],
 [-.099,.06*jaw,.071,.022],[-.079,.076*jaw,.087,.009],[-.056,.086*(.41+.59*jaw),.097,.004],
 [-.037,.0915*(.82+.18*jaw),.102,.002],[-.021,.094,.105,.001],[-.004,.095,.106,.001],
 [.016,.096,.109,.001],[.035,.097,.113,0],[.059,.098,.111,-.004],
 [.081,.094,.102,-.008],[.108,.081,.088,-.013],[.131,.052,.056,-.013],[.142,.004,.004,-.02]];
 const cheekY=-.023-.003*(id%3),chin=.89+.19*cos(id*.761),lipY=-.069+.003*cos(key);
 const mouthWidth=.024+.0026*sin(id*5.44)+(f?0:.0023);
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
  let chinPad=G(0,-.102,.031,.014),blush=G(.055,cheekY,.029,.02);
  let bridge=G(0,-.018,.0108,.034),tip=G(0,-.04,.0129,.0093),ala=G(.012,-.045,.007,.006);
  let muzzle=G(.003,-.068,.033,.016),fold=G(.023,-.056,.005,.014);
  z+=.0038*blush-.0042*eye+.0036*orb+.005*chinPad*chin+.0059*muzzle+.0015*G(.004,-.059,.0028,.01);
  z+=nose*(.0163*bridge+.0144*tip+.0097*ala)-.0018*G(0,-.088,.026,.007);
  let cheekPlane=G(.066,-.056,.022,.018),underside=G(.01,-.047,.018,.0037);
  z-=.00167*cheekPlane+.0023*underside+.00126*fold;
  z+=.0016*G(eyeGap,-.008,.018,.0037)+.00127*G(.032,.009,.015,.0046);
  let col=blend(skin,cheek,.89*blush+.48*tip+.44*ala+.21*orb);
  col=blend(col,'#724237',.19*orb+.127*cheekPlane+.34*underside+.148*G(.031,.005,.019,.006));
  col=blend(col,'#ffe0b9',.125*G(.003,-.019,.005,.027)+.112*G(.063,-.019,.021,.012));
  col=blend(col,'#813d35',.221*eye+.231*G(0,-.051,.017,.004)+.141*G(0,-.084,.02,.004)+.112*G(.043,-.009,.023,.009)+(old?.146:.044)*fold);
  let beard=!f&&(id===1||id%5===3||old)?sm((-y-.056+.016*l)/.041)*mask:0;
  col=blend(col,'#645559',beard*(r.k&&id===1?.088:.224));
  return [z,mul(col,(.774+.226*mask)*(1-.18*G(.098,.025,.027,.105)-.112*G(.01,.069,.089,.02)-.127*G(.025,-.117,.058,.01)))]
 }
 function surface(x,y){
  let [w,d,c]=section(y);
  return relief(x,y,c+d*sqrt(max(.001,1-(x/w)**2)))[0]
 }
 let slim=f?.889:.897;
 head.position.set(0,(f?.628:.634)+(old?-.01:0),-.018);
 head.scale.set(slim*width,(old?.86:.91)*length,.934);
 const faceObject=r.portrait=nodeAt(head);
 tailoring(faceObject,({patch,lathe,egg,cord})=>{
  patch(84,65,(u,h,j)=>{
   let y=h<.68?-.124+h*.216:lerp(.02288,.142,(h-.68)/.32);
   let [w,d,c]=section(y),a=tau*u-.72*sin(tau*u),x=w*sin(a);
   let [z,shade]=relief(x,y,c+d*cos(a),sm(cos(a)*3.3));
   return [x,y,z,shade]
  },skin,8,true);
  for(let s of [-1,1]){
   egg(s*.095,-.02,-.003,.012,.026,.019,skin,1,13);
   egg(s*.104,-.019,.002,.005,.016,.009,blend(cheek,'#8d493c',.39),1,10);
   cord([[s*.103,-.037,.004,.43],[s*.108,-.016,.013],[s*.107,.002,.009],[s*.1,.005,-.006,.43]],.0026,skin,1);
   let a=.009*s;egg(a,-.0475,surface(a,-.0475)+.0009,.0031,.00137,.00188,'#814333',1);
   if(f)egg(s*.1,-.046,.004,.0045,.005,.004,'#ffc776',3,8);
   for(let line=0;line<4;line++){
    let pts=[];
    for(let j=0;j<=10;j++){
     let k=j/10,x=s*(.018+.052*k+.001*line);
     let y=.0176+(old?-.003:f?.004:.001)+.0049*sin(PI*k)+.0029*k*cos(id*2.43)+.00135*line*(1.-k*k);
     pts.push([x,y,surface(x,y)+.00169,.26+.812*sin(PI*k**.756)])
    }
    cord(pts,.00121,blend(brow,skin,line*.068),2,4)
   }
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
 let lips=tailoring(faceObject,({patch})=>{
  let smile=(old?.002:f?.0034:.0014)+.00086*cos(key);
  for(let s of [-1,1]){
   patch(22,5,(u,t)=>{
    let k=2*u-1,x=k*mouthWidth,y=lipY+smile*k*k-.00072*cos(k*6.14)+.00086*k*sin(key);
    let r=(1-k*k)*t;
    y+=s*r*(s<0?.00627:.00473-.00127*cos(8*k));
    let z=surface(x,y)+.00161+.00257*(1-k*k)*sin(PI*t);
    let color=blend('#682e2b',s<0?blend(lip,skin,.285):lip,.194+.791*sm(t*3));
    return [x,y,z,blend(color,skin,.82*t*t)]
   },lip,1)
  }
  });
 const pos=lips.geometry.attributes.position;
 r.lips={pos,base:pos.array.slice(),mid:lipY};
 tailoring(faceObject,({patch,lathe,egg,cord})=>{

  // Hairline sweeps down from the parting into the nape. Locks lie on curved
  // ribbons so the fringe has tapered ends rather than a rigid helmet edge.
  patch(34,12,(u,v)=>{
   let a=u*tau,edge=-.096+.18*sm((cos(a)+.16)/1.006);
   let lat=lerp(Math.asin(clamp((edge-.026)/.144,-.98,.98)),1.57,v),R=cos(lat);
   return [.1138*R*sin(a),.026+.144*sin(lat),-.013+.139*R*cos(a),mul(hair,.77+.22*v+.074*cos(a*13))]
  },hair,2,true);
  for(let s of [-1,1]){
   let edge=s===sweep;
   for(let j=0;j<8;j++){
    let offset=.45+j*.21,light=.86+.21*sin(j*59+s),end=edge?.045:.038;
    let low=end+.013*sin(j*4+id)-.056*sm((j-4)/3);
    if(!f)low+=.008;if(id%3===1)low+=.025;
    patch(4,7,(u,t)=>{
     let a=s*lerp(.067+.076*j,offset,sm(t))-.32*sweep*(1.-t)+.257*(u-.5)*s*(1.-.8*t**6);
     a-=s*(edge?.37:.54)*(1.-.34*t);a+=sweep*(id%3===1?.56:-.38)*(1.-t*.66);
     let y=lerp(.163-.02*j/8,low+.007*(u-.5),t),m=sqrt(max(.06,1-((y-.025)/.15)**2))+.018*sin(PI*u);
     let R=m*(1+.017*sin(PI*u)+.041*sin(t*PI));
     return [.117*R*sin(a),y,-.008+.139*R*cos(a),mul(hair,light*(.89+.14*sin(PI*u)))]
    },hair,2)
   }
   // From the crown to in front of the ear. Stagger the tips and part the fringe.
   for(let j=0;j<10;j++){
    let t=j/9,L=f&&!robe&&!chef&&!old?(tail?.087:.151+.056*t):.016+.027*cos(t*2.2);
    if(cap&&!f)L=.026;
    let root=[s*(.046+.018*t),.144,-.026+.046*t];
    let mid=[s*(.103+.012*sin(PI*t)),.049,.089-.108*t];
    let q=[s*(.092+.009*cos(t*2)),Math.min(.014,-L*.193),.063-.088*t];
    let tip=[s*(.085+.017*t+.007*cos(j*4.1)),-L-.015*sin(j*3.663),.039-.063*t];
    let col=mul(hair,.929+.17*cos(j*3.11));
    patch(4,10,(a,u)=>{
     let k=1-u,pt=root.map((v,i)=>v*k**3+3*k*k*u*mid[i]+3*k*u*u*q[i]+u**3*tip[i]);
     pt[0]+=s*(.0056*sin(a*PI)+.009*sqrt(sin(u*PI)));
     pt[2]+=(a-.5)*.039*(1.-u**4);
     return [...pt,mul(col,.92+.162*sin(a*PI))]
    },col,2)
   }
   for(let j=0;j<12;j++){
    let t=j/11,a=.21+t*1.173;
    let Y=(cap?.052:f?.036:.052)+.012*sin(5*t+id)-.035*t*t+(id%3===1?.016:0);
    let base=cap?.089:.137;
    let ends=[];
    for(let i=0;i<=9;i++){
     let u=i/9,y=lerp(base,Y,u),A=a*s-.326*sweep*(1.-u)+.069*sin(u*4.18+t);
     let R=sqrt(max(.01,1-((y-.026)/.151)**2));
     ends.push([.118*R*sin(A),y,-.006+.141*R*cos(A),.145+.893*(1-u**3)])
    }
    cord(ends,.00179,mul(hair,1.09+.281*cos(6.6*t)),2,4)
   }

  }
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
   for(let i=0;i<39;i++)cord([[.13*sin(i*tau/39),.069,-.008+.147*cos(i*tau/39)],[.13*sin(i*tau/39),.112,-.008+.147*cos(i*tau/39)]],.0023,trim,0,4);
   egg(0,.227,-.047,.034,.029,.034,'#ebdfd3')
  }else if(beret||chef){
   let col=chef?'#f9f0db':id===0?'#293348':trim;
   lathe([[.056,.119,.132],[.074,.129,.151],[.111,.149,.163,-.007,f?.013:0],[.14,.139,.153,-.01,f?.024:0],[.169,.081,.103,-.014,f?.029:0],[.181,.004,.003,-.016,.026]],col,0,22,.019);
   if(!chef){egg(.021,.18,-.016,.009,.012,.01,col);egg(-.079,.103,.132,.013,.013,.007,'#d6a455',3)}
  }
 });
 let eyes=r.eyes=nodeAt(faceObject,0,0);
 const slope=.00066+.00067*cos(id*2.371);
 const lids=tailoring(eyes,({patch,egg,cord})=>{
  for(let s of [-1,1]){
   let w=f?.0179:.0176,h=(f?.00664:.00591)*(old?.8:1.)*(1+.078*sin(key));
   function eye(u,v,off=0){
    let a=2*u-1,x=(eyeGap+a*w)*s,arc=1-a*a;
    let y=slope*a+arc*h*(1.922*v-.748);
    let z=surface(x,y)+.00136+.00394*arc*(1.-.39*(2*v-1)**2);
    return [x,y,z+off]
   }
   patch(20,8,(u,v)=>[...eye(u,v),[u,v,s]],skin,7);
   let lash=[],lower=[],crease=[];
   for(let j=0;j<=18;j++){
    let t=j/18,x=eye(t,1)[0],y=eye(t,1)[1]+.0039;
    lash.push([...eye(t,1,.00071),.252+.769*sin(t*PI*.823)]);
    lower.push([...eye(t,0,.00041),.061+.928*sin(t*PI)]);
    crease.push([x,y,surface(x,y)+.00074,sin(t*PI)])
   }
   let xx=(eyeGap+.0201)*s;
   lash.push([xx,.0031,surface(xx,.0031)+.0008,.095]);
   cord(lash,f?.00137:.00112,'#372425',2,5);
   cord(lower,.00087,blend(skin,lip,.69),1,5);
   cord(crease,.00076,blend(skin,'#773428',.46),1,4);
   // Short lashes grow along the outer rim. A tiny tear line catches the sky.
   for(let j=0;j<9;j++){
    let u=.47+j*.058,[x,y,b]=eye(u,1,.0009),l=.00162+j*.0002;
    cord([[x,y,b],[x+s*l*.56,y+.00084,b+.0013],[x+s*l,y+l*.77,b+.002,.09]],f?.00056:.00037,brow,2,4)
   }
   cord(Array.from({length:11},(_,i)=>[...eye(.157+.065*i,0,.00112),sin(PI*i/10)]),.00043,'#f4ceba',3,4)
  }
 });
 prepareExpression(r,lids,eyeGap,slope);
 r.mouth=nodeAt(faceObject,0,lipY,surface(0,lipY)+.0022);
 tailoring(r.mouth,({egg})=>egg(0,0,0,.015,.0054,.00183,'#622b26',1));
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


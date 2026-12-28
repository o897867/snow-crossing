// Hillside entries vary with lot width, height and orientation.
// Reserve the seeded map stream for building footprints.
function slopePorch(x,y,z,w,d,h,k,i){
 if(z!==72.1&&z!==96.3||z<84&&k<0||z>84&&k>0)return;
 const Z=z+k*(d/2+.061),v=(i+(k>0?2:0))%5;
 let p=(u,h,a)=>[x+u,y+h,Z+k*a],b=(u,h,a,W,H,D,c)=>box(...p(u,h,a),W,H,D,c);
 let metal=['#223744','#494641','#435455','#433635','#526059'][v],edge='#736d66',ice='#e1e8f1',ink='#322e32';
 // Snow hood with a lip of settled snow and hanging ice over its braces.
 function hood(L,R,H,F){
  for(let l of [0,.066]){
   let f=(u,a)=>p(u,H+l-.24*a,a);
   face(f(L,0),f(R,0),f(R,F),f(L,F),l?ice:metal);
   b((L+R)*.5,H+l-.24*F,F,R-L,.089,.086,l?ice:metal)
  }
  for(let a of [L+.14,R-.14])beam(p(a,H-.79,.09),p(a,H-.29,F),.048,metal);
  for(let j=0;j<17;j++){
   let u=lerp(L,R,(j+.5)/17),l=.06+.28*cos(i+u*19)**6;
   cyl(...p(u,H-.24*F-l-.035,F),.002,.022,l,'#bcd9e7',6)
  }
 }
 hood(v===3?-3.8:-1.22,v===1?3.88:1.22,3.153,1.24);
 if(v!==4){
  // Glazed wind lobby with a partly slid door.
  for(let a of [-1,1]){
   for(let f of [.224,1.125])b(a*.854,1.68,f,.078,2.31,.084,metal);
   for(let H of [.77,1.29,2.51,2.779])b(a*.854,H,.664,.062,.059,1.014,edge);
   for(let j=0;j<5;j++)b(a*.854,.911,.237+j*.199,.051,.59,.181,metal)
  }
  for(let H of [1.17,2.48,2.71])b(0,H,1.13,1.78,.07,.077,metal);
  for(let n=0;n<5;n++)b(-.769+n*.167,1.691,1.12,.032,2.234,.056,metal);
  b(-.439,.921,1.119,.809,.59,.054,metal);
  b(-.093,1.481,1.188,.029,.37,.044,'#be9b68')
 }
 for(let side of [-1,1]){
  let a=2.51*side;
  for(let H of [1.638,4.132]){
   let recess=H>3&&v%2===0?.551:.214;
   b(a,H-.806,recess/2,2.19,.142,recess+.23,metal);
   for(let j=0;j<11;j++){
    let color=blend('#66594c',ice,.64+.185*cos(j*3.25));
    b(a+(j-5)*.188,H-.7,recess,.191,.086+.034*sin(j),.212,color)
   }
   if(recess>.32||v===3){
    for(let j=-7;j<=7;j++)b(a+j*.139,H-.414,recess,.017,.626,.025,metal);
    for(let m of [-.687,-.115])b(a,H+m,recess,2.098,.042,.068,metal)
   }
  }
  if(v===2||v===4)hood(a-1.15,a+1.16,5.084,.638);
  // Curtain pleats and warm gaps left by roller blinds.
  for(let n=-7;n<=7;n++){
   if(abs(n)<2+v%3)continue;
   b(a+n*.104,4.2,.132,.108,1.171,.027,blend('#80756e','#cab79d',.56+.35*cos(n*2.64)))
  }
 }
 // Wall-mounted kerosene tank, supply pipe and level indicator.
 block(x,Z+k*1.196,1.981,2.49);
 let u=v===2?-3.48:3.53,Y=-1.57+.19*(i%2);
 if(v!==1){
  for(let e of [-1,1]){
   b(u+e*.457,Y+.484,.69,.053,1.22,.064,metal);
   b(u+e*.458,Y+.993,.71,.057,.084,.772,metal)
  }
  for(let j=0;j<16;j++){
   let point=(a,l)=>p(u+l,Y+1.461+.463*sin(a),.663+.333*cos(a));
   let a=tau*j/16,r=a+tau/16,c=mul('#cec6ad',.879+.17*sin(a));
   face(point(a,-.649),point(r,-.649),point(r,.649),point(a,.649),c);
   for(let k of [-.65,.65])tri(point(a,k),point(r,k),p(u+k,Y+1.46,.666),c)
  }
  b(u,Y+1.944,.66,1.301,.12,.491,ice);
  cyl(...p(u-.398,Y+1.99,.613),.092,.09,.132,'#764135',10);
  line([p(u,Y+1.01,.618),p(u,Y+.654,.618),p(u,Y+.653,.02)],.023,'#785a39')
 }
 let az=(v===4?-.61:.59),H=h+2.9;
 if(v!==2){
  beam(p(az,h+.64,-3.15),p(az,H+.82,-3.15),.027,ink);
  beam(p(az-.89,H,-3.15),p(az+.87,H,-3.15),.022,edge);
  for(let j=-3;j<=3;j++)beam(p(az+j*.253,H,-3.66),p(az+j*.253,H,-2.71),.017,ink)
 }
 // Handrails stepping down to the road.
 for(let m of [-1,1]){
  let start=p(m*.942,1.459,.905),end=p(m*.942,-.128,2.551);
  for(let j=0;j<7;j++){
   let y0=.503-j*.24;
   b(m*.92,y0+.449,1.077+j*.232,.036,.981,.048,metal);
   b(0,y0-.086,1.077+j*.232,1.86,.229,.25,'#84776c');
   b(0,y0+.03,1.077+j*.232,1.892,.063,.249,ice)
  }
  beam(start,end,.044,metal,8)
 }
}
function slopeSkyline(){
 const dark='#3b3a3e',iron='#555962',ceramic='#adac9b';
 for(let side of [-1,1]){
  let z=84+side*4.8;
  for(let j=0;j<6;j++){
   let x=-154+10.2*j,y=westY(x),P=(d,h,f)=>[x+d,y+h,z+side*f];
   for(let k of [-1,0,1]){
    for(let m=0;m<3;m++)cyl(...P(0,6.708+.063*m,k*.79),.118,.12,.027,ceramic,8);
    if(j>0&&k!==0)wire(P(0,4.197,k*.336),[x-10.2,westY(x-10.2)+4.197,z+side*k*.336],.372,.019,dark)
   }
   if(j<5)wire(P(0,5.838,0),P(3.91,5.227,3.56),.567,.017,dark);
   for(let k of [-1,1]){
    let pts=[];for(let n=0;n<=17;n++)pts.push(P(.13*k,4.29+.361*cos(n*tau/17),.353*sin(n*tau/17)));
    line(pts,.023,dark);
    beam(P(0,6.676,.89*k),P(0,6.046,0),.024,iron)
   }
   for(let f=0;f<7;f++)cyl(...P(0,.662+f*.129,0),.158,.156,.131,f%2?'#d48c2e':dark,10);
   if(j%2===0){
    line([P(0,5.91,0),P(.01,6.259,-.49),P(0,6.328,-1.93)],.041,iron);
    box(...P(0,6.258,-1.73),.276,.139,.77,'#454450');
    box(...P(0,6.182,-1.75),.249,.071,.613,'#ffe3a6');
   }
   if(j===2||j===4){
    let t=P(-.32,2.144,-.12);
    beam(t,[t[0]-.062,t[1],t[2]],.397,'#c66033',24);
    beam([t[0]-.066,t[1],t[2]],[t[0]-.088,t[1],t[2]],.338,'#8b9bac',24);
    box(...P(-.243,2.449,-.12),.39,.067,.583,'#af4824');
    beam(P(0,1.931,0),t,.057,iron)
   }
  }
  for(let j=0;j<5;j++){
   let x=-149.8+10.34*j,y=westY(x),mid=84+side*5.799;
   // Stepped retaining wall with snow coping. Leave the entry passage open.
   for(let k of [-1,1]){
    let X=x+k*2.903,foot=westY(X+1.839),rise=.579+(j%3)*.17;
    block(X,mid,3.57,.382);
    box(X,foot-.2+rise*.5,mid,3.52,rise+.576,.37,'#756e73');
    box(X,foot+rise+.107,mid,3.67,.16,.455,'#d3dce8');
    for(let n=-5;n<=5;n++)box(X+n*.301,foot+rise+.428,mid,.06,.662,.06,dark);
    box(X,foot+rise+.747,mid,3.23,.073,.091,iron)
   }
  }
 }
 // Guide the eye through the cross street instead of ending the hill on a plain.
 slopeQuad(-101,-77,80,88,.02,'#66717d');
 for(let k of [-1,1])slopeQuad(-101,-77,83.96+k*3.64,84.04+k*3.64,.027,'#e1dacc');
 for(let i=0;i<10;i++)box(-80,.041,80.86+i*.7,2.67,.016,.36,'#d6d6ce');
 for(let i of [-1,1]){
  let z=84+i*4.4;
  cyl(-79,0,z,.126,.089,5.196,iron,10);
  beam([-79,4.82,z],[-79,4.82,z-3.11*i],.074,iron);
  let lineZ=z-2.68*i;
  box(-79,4.32,lineZ,.29,.46,1.39,'#333d49');
  box(-79,4.603,lineZ,.628,.085,1.6,'#e0e3ee');
  for(let k of [-1,0,1])beam([-79.16,4.314,lineZ+k*.421],[-79.21,4.314,lineZ+k*.421],.159,k===i?'#d44927':'#192734',10)
 }

}


// Small working launches, with separate ribs and a caulked curved hull.
function motorLaunch(x,z,scale,underway=false){
 let pine='#905136',navy='#263540',paint=z%3?'#155054':'#883933',copper='#b28858',ivory='#dfd1ad';
 let m=separate(()=>{
  function hull(t,s,h){
   let w=(.733-.116*t*t-.60*max(t,0)**3-.199*max(-t,0)**6)*(.62+.38*h);
   return [s*w,-.21+.62*h+.23*max(t,0)**4+.073*t*t,(2.42+.26*h)*t]
  }
  for(let s of [-1,1]){
   for(let j=-10;j<10;j++){
    let a=j*.1,b=a+.1;
    for(let [l,r,c] of [[0,.52,navy],[.52,.78,paint],[.78,.92,ivory],[.92,1,paint]]){
     face(hull(a,s,l),hull(b,s,l),hull(b,s,r),hull(a,s,r),mul(c,.943+.065*cos(j*.268)))
    }
    for(let h of [1,.71])beam(hull(a,s,h),hull(b,s,h),h===1?.041:.019,h===1?pine:navy,6);
    face(hull(a,s,.608),hull(b,s,.608),hull(b,0,.608),hull(a,0,.608),pine);
    if(j%2===0)beam(hull(a,s,.608),hull(a,s,1),.034,pine)
   }
   let i=s<0?-1:1;
   for(let l of [0,1])face(hull(i,-1,l*.5),hull(i,1,l*.5),hull(i,1,.5+l*.5),hull(i,-1,.5+l*.5),l?paint:navy);
   for(let a of [-1.747,-.842,.932]){
    let Z=a+.174*sin(z);
    line([[s*.696,.394,Z],[s*.799,.314,Z],[s*.822,.169,Z]],.012,ivory);
    for(let n=0;n<15;n++){
     let at=q=>[s*.824,.111+.134*sin(q),Z+.134*cos(q)];
     beam(at(n*tau/15),at((n+1)*tau/15),.046,'#2e292b',6)
    }
   }
   for(let j=-3;j<=3;j++)box(s*.5,.341,j*.489,.139,.049,.445,pine);
   for(let r of [-1,1])beam([s*.536,.54,.43+r*.59],[s*.489,1.302,.377+r*.551],.044,ivory);
   box(s*.514,.889,.39,.02,.471,1.067,'#384452');
   for(let a of [-.12,.264,.537,.936])box(s*.542,.889,a,.027,.562,.026,copper);
   box(s*.548,.566,.39,.062,.132,1.174,paint);
   for(let n=0;n<8;n++){
    let top=i=>[s*.68*i,1.369-.09*i*i];
    let a=top(n/8),b=top((n+1)/8);
    face([...a,-.412],[...b,-.412],[...b,1.138],[...a,1.138],ivory)
   }
   for(let i=0;i<4;i++)beam(hull(.5+i*.112,s,1),hull(.5+i*.112,s,1.368),.014,copper);
   line([.5,.612,.724,.836,.948].map(t=>hull(t,s,1.368)),.018,ivory)
  }
  for(let Y of [.46,1.175])box(0,Y,.388,1.108,.123,1.148,ivory);
  for(let u of [-.162,.95]){
   box(0,.869,u,1.018,.51,.02,'#65564b');
   box(0,.891,u,.033,.528,.065,ivory)
  }
  for(let a of [-1.91,-1.32,-.711])box(0,.372,a,1.22,.069,.247,pine);
  for(let i=-1;i<=1;i++)box(i*.323,.287,-1.627,.213,.189,.296,'#9a5e3a');
  cyl(0,1.31,.39,.036,.019,1.259,navy);
  cyl(0,2.54,.39,.062,.052,.112,'#ffdf88');
  beam([0,2.49,.39],[0,.705,2.476],.009,navy);
  box(0,1.476,.068,.247,.11,.13,'#d4cbac')
 });
 m.scale.setScalar(scale*.907);m.userData.dynamic=true;
 if(underway)return m;
 updates.push(t=>{
  let swell=t*.932+x*1.38;
  m.visible=hypot(player.x-x,player.z-z)<64;
  m.position.set(x+.083*sin(swell*.461),waterY+.056*sin(swell)+.016*cos(swell*2.1),-z);
  m.rotation.set(.024*sin(swell*.727),.066*sin(swell*.263),.044*cos(swell*1.19))
 })
}
function frostGarland(){
 // Tufts of unmelted snow, sedge stems, and old iron mooring hoops.
 for(let j=0;j<42;j++){
  let x=12.91+.142*sin(j*7.8),z=49.26+j*.794+.334*sin(j*1.98);if(cos(j*1.324)<-.41)continue;
  for(let i=0;i<5;i++){
   let X=x+.373*cos(i*7),Z=z+.33*sin(i*4);
   let h=.067+.247*sin(j*.661)**4;
   oval(X,.035,Z,.292,h,.388,mul('#d3deee',.96+.076*cos(j+i)),7)
  }
  if(j%3===0)for(let n=0;n<11;n++){
   let p=[x,.042,z+.11*sin(n)],q=[x-.119,.389,z+.156*cos(n)],tip=[x+.33*sin(n*11),.606+.362*cos(n*5),z+.43*cos(n)];
   line([p,q,tip],.012,'#8a6a45');
   if(n%2===0)beam(tip,[tip[0]-.056,tip[1]+.125,tip[2]+.065],.022,'#ad8664')
  }
  if(j%6===2){
   for(let n=0;n<16;n++){
    let a=tau*n/16,l=t=>[12.979,-.428+.187*sin(t),z+.187*cos(t)];
    beam(l(a),l(a+tau/16),.035,'#463536')
   }
  }
 }
 for(let j=0;j<7;j++){
  let x=2.58,z=49.54+j*5.5;
  for(let i=0;i<12;i++){
   let a=tau*i/12,at=(d,h)=>[x+d*cos(a),h,z+d*sin(a)];
   line([at(.059,.823),at(.132,.56),at(.161,.42),at(.176,.18)],.016,'#181e26');
   if(i%2)line([at(.1,2.343),at(.206,2.606),at(.211,2.706),at(.15,2.697),at(.176,2.66)],.019,'#242733')
  }
  for(let y of [.37,.926,2.31,2.899,3.485]){
   let r=y>3?.342:y>2.8?.269:y<.5?.177:.099;
   cyl(x,y,z,r,r*.981,.034,'#956838',12)
  }
 }
}


// Street life heard and seen from the pavement. Coordinates are in metres.
function streetNote(x,z,freq,strength,decay,material){
 if(!enabled||!audio||town.room>=0||modal||busy)return;
 let dx=x-player.x,dz=z-player.z,d=hypot(dx,dz);
 if(d>11)return;
 let p=audio.createStereoPanner();p.pan.value=clamp((dx*cos(player.yaw)-dz*sin(player.yaw))/max(1,d),-.89,.89);
 p.connect(bus);let t=audio.currentTime;
 for(let [n,v] of (material==='bamboo'?[[1,1],[1.44,.327],[2.73,.074]]:[[1,1],[2.32,.175],[3.81,.041]])){
  let osc=audio.createOscillator(),g=audio.createGain();
  osc.frequency.value=freq*n;
  let peak=strength*v/(1+.187*d*d);
  g.gain.setValueAtTime(.00001,t);g.gain.linearRampToValueAtTime(peak,t+.008);
  g.gain.exponentialRampToValueAtTime(.00001,t+decay/n);
  osc.connect(g);g.connect(p);osc.start(t);osc.stop(t+decay+.02)
 }
}
function teaGarden(x,z){
 // Rounded basin, spout, hinged bamboo and a small stone under the tail.
 const bamboo='#a99051',grass='#516833',stone='#736961';
 block(x,z,.971,1.748);
 let y=.041;
 form(x,y,z,[[0,.294,.606],[.14,.474,.721],[.34,.501,.733],[.421,.442,.647],[.427,.348,.581],[.311,.321,.531]],stone,26);
 oval(x,.376,z,.363,.016,.581,'#456362',18);
 for(let k=0;k<14;k++){
  let a=k*2.399;
  oval(x-.491*cos(a),.096,z+.695*sin(a),.147,.137+.07*cos(21*a),.166,k%2?'#5c594a':'#58623e',7)
 }
 for(let s of [-1,1]){
  let X=x+.141*s;
  cyl(X,.407,z-.067,.044,.043,.571,bamboo,11);
  for(let h of [.537,.874,.913])cyl(X,h,z-.067,.048,.047,.014,grass,9);
  sprouts(x+.09,.19,z+s*.694,.317,.569,17,s*10)
 }
 beam([x-.21,.813,z-.067],[x+.21,.813,z-.067],.024,'#483828');
 cyl(x,.357,z+.559,.087,.059,1.071,grass,13);
 for(let i=0;i<5;i++)cyl(x,.501+i*.207,z+.559,.084,.082,.036,bamboo,10);
 beam([x,1.42,z+.567],[x,1.349,z+.222],.049,bamboo,12);
 let rocker=separate(()=>{
  let a=t=>[.081*sin(t),.081*cos(t),.559+.105*cos(t)];
  let b=t=>[.081*sin(t),.081*cos(t),-.559];
  for(let j=0;j<20;j++){
   let s=tau*j/20,t=s+tau/20;
   face(a(s),b(s),b(t),a(t),mul(bamboo,.953+.177*cos(s)));
   tri(a(s),a(t),[0,0,.457],'#403427');
   tri(b(s),b(t),[0,0,-.558],bamboo)
  }
  for(let z of [-.484,-.066,-.043,.274])beam([0,0,z],[0,0,z+.019],.088,grass,12)
 });
 rocker.position.copy(v(x,.813,z-.067));rocker.userData.dynamic=true;
 let stream=separate(()=>cyl(0,0,0,.007,.012,1,'#bfd9d4',5));
 let drips=new T.Group();scene.add(drips);
 for(let j=0;j<6;j++)separate(()=>oval(0,0,0,.014,.028,.014,'#99bfc6',6),drips);
 let last=-1;
 updates.push(t=>{
  let near=hypot(player.x-x,player.z-z)<23;
  rocker.visible=stream.visible=drips.visible=near;
  if(!near)return;
  let timer=t%8.41,rise=sm((timer-5.84)/.981),back=sm((timer-7.188)/.422);
  let angle=.547-.149*sm(timer/5.86)-.87*rise+1.019*back;
  if(timer>7.61)angle-=.093*Math.exp(-4*(timer-7.61))*abs(sin((timer-7.61)*18.));
  rocker.rotation.x=angle;
  let y=.89+Math.tan(angle)*.289;
  stream.position.copy(v(x,y,z+.222));stream.scale.y=1.362-y;
  drips.children.forEach((m,i)=>{
   let k=(timer*2.6+i*.153)%1;
   m.visible=angle<-.103&&timer<7.449;
   m.position.copy(v(x+sin(i)*.022,.817+.56*sin(angle)-.319*k*k,z-.067+.514*cos(angle)+.142*k))
  });
  if(timer>=7.61&&last<7.61&&last>7.13)streetNote(x,z,367,.173,.281,'bamboo');
  last=timer
 });
 // Stone lantern and lacy maple canopy.
 let X=x-.121,Z=z-.976;
 cyl(X,.024,Z,.262,.139,.156,stone,9);cyl(X,.173,Z,.11,.104,.431,stone,10);
 cyl(X,.586,Z,.179,.296,.139,stone,8);
 cyl(X,.723,Z,.17,.17,.292,'#ffcd7c',7);
 for(let j=0;j<6;j++)cyl(X+.154*cos(j*PI/3),.723,Z+.154*sin(j*PI/3),.033,.031,.308,stone,7);
 cyl(X,.993,Z,.385,.11,.172,stone,10);oval(X,1.192,Z,.094,.126,.092,stone);
 glow(X,.86,Z,1.818,'#ff923d',.321)
}
function streetMaple(x,z,flip){
 let wood='#503936';
 let root=[x,.09,z],fork=[x+.139*flip,1.24,z+.07];
 cyl(x,.016,z,.241,.28,.307,'#6d4231',13);
 beam(root,fork,.063,wood,8);
 block(x,z,.42,.418);
 let leaves=separate(()=>{
  for(let j=0;j<10;j++){
   let joint=[x+flip*(.294+.456*sin(j*3.67)),1.69+j*.124,z+.79*cos(j*5.963)];
   let span=1.196+.22*sin(j);
   let end=[joint[0]+flip*span,2.49+j*.091,joint[2]+.708*sin(2.5*j)];
   beam(fork,joint,.029,wood);beam(joint,end,.019,wood);
   for(let q=0;q<8;q++){
    let a=q*2.4+j*1.7;
    let p=joint.map((v,i)=>lerp(v,end[i],.157+q*.121)),l=[p[0]+.361*sin(a),p[1]+.086+.23*cos(a),p[2]+.573*cos(a)];
    beam(p,l,.009,wood,4);
    for(let n=0;n<9;n++){
     let b=n*2.399+j+.24*cos(z);
     let X=l[0]+.196*cos(b),Y=l[1]+.081*sin(3.631*n),Z=l[2]+.198*sin(b);
     let green=blend('#324628','#a2bd49',.413+.417*sin(b*13.4));
     let tip=[X,Y,Z];tri(l,tip,[X+.017,Y,Z+.009],'#674831');
     for(let h=-2;h<=2;h++){
      let t=b+h*.712,r=.097-.013*abs(h)+.04*sin(n*19);
      let u=X+r*cos(t),w=Z+r*sin(t),v=Y+.042*sin(h*2.46)-.038;
      face(tip,[lerp(X,u,.46)-.023*sin(t),Y+.004,lerp(Z,w,.46)+.023*cos(t)],[u,v,w],[lerp(X,u,.44)+.022*sin(t),Y+.013,lerp(Z,w,.44)-.022*cos(t)],mul(green,1.04+.141*sin(t*3.47)))
     }
    }
   }
  }
 });
 leaves.userData.dynamic=true;
 updates.push(t=>{
  leaves.visible=hypot(player.x-x,player.z-z)<34;
  let a=sin(t*1.387+z)+.33*cos(t*2.713);
  if(leaves.visible){leaves.position.set(.019*a,.011*sin(t*1.98+x),.024*a)}
 })
}
function bellBreeze(x,z,d){
 const copper='#be9353',paper=['#9b3938','#eddcb9','#2a6264'][d];
 let top=2.678;
 let m=separate(()=>{
  cyl(0,-.166,0,.004,.004,.176,copper);
  form(0,-.267,0,[[0,.087,.087],[.052,.098,.098],[.118,.073,.073],[.148,.024,.024]],paper,18);
  cyl(0,-.277,0,.09,.091,.014,copper,18);
  cyl(0,-.338,0,.003,.003,.136,inkWood);
  oval(0,-.289,0,.013,.018,.013,copper,8);
  for(let i=0;i<7;i++){
   let p=(j,k)=>[.022*j*j/49+.043*k,-.338-j*.044,.02*sin(j*.921)+.012*k];
   face(p(i,-1),p(i,1),p(i+1,1),p(i+1,-1),mul(paper,.94+.14*cos(i*1.19)));
   if(i>0)face(p(i,-.353),p(i,.353),p(i+1,.353),p(i+1,-.353),copper)
  }
 });
 m.userData.dynamic=true;m.position.copy(v(x,top,z));
 let previous=0;
 updates.push(t=>{
  let distance=hypot(player.x-x,player.z-z);
  m.visible=distance<25;
  if(!m.visible)return;
  let air=.133+.586*streetGust(t-.138,z);
  let a=air*sin(t*3.368+d*.49);
  m.rotation.set(a,sin(t*1.596+d)*.672,air*.224*sin(t*5.73+z));
  if(previous<.39&&a>=.39)streetNote(x,z,[1369,1643,2054][d],.035,1.376,'metal');
  previous=a
 })
}
function windowSteam(x,z){
 // Vary each translucent scroll of vapour, allowing air to drift under the eaves.
 let count=9;
 let steamMap=tex(128,128,c=>{
  for(let j=0;j<33;j++){
   let X=64+26*sin(j*3.944),Y=64+sin(j*1.127)*26,R=13+17*cos(j*7.2)**2;
   let g=c.createRadialGradient(X,Y,0,X,Y,R);
   g.addColorStop(0,'#fff6e752');g.addColorStop(1,'#f8faff00');c.fillStyle=g;c.fillRect(0,0,128,128)
  }
 });
 let wisps=Array.from({length:count},()=>{
  let m=new T.Sprite(new T.SpriteMaterial({map:steamMap,depthWrite:false,transparent:true,color:0xfff5df}));scene.add(m);m.userData.keep=true;return m
 });
 updates.push(t=>{
  let show=!opt.low&&hypot(player.x-x,player.z-z)<19;
  wisps.forEach((m,i)=>{
   m.visible=show;if(!show)return;
   let u=(t*.346+i/count)%1;
   m.position.copy(v(x+.05*sin(i*5+u*6)+(.34+.656*streetGust(t-u*.672,z))*u*u,.89+1.245*u,z+.183*sin(u*4+i)));
   m.material.rotation=sin(t*.693+i)+u*1.96;m.material.opacity=.194*sin(u*PI);
   m.scale.set(.192+u*.742,.238+u*.838,1)
  })
 })
}
function steamBasket(x,z){
 block(x,z,.551,.834);
 let cedar='#a06a3b',iron='#47444a',skin='#f9deb2';
 for(let j of [-1,1])for(let k of [-1,1])box(x+j*.213,.343,z+k*.336,.048,.647,.05,iron);
 for(let y of [.125,.594])box(x,y,z,.554,.091,.814,cedar);
 for(let d=0;d<2;d++){
  let Z=z+(d-.5)*.391;
  for(let i=0;i<3;i++){
   let h=.634+.087*i;
   cyl(x,h,Z,.181,.178,.091,cedar,19);
   for(let y of [.003,.069])cyl(x,h+y,Z,.185,.185,.014,'#e2b882',19);
   for(let j=0;j<8;j++)cyl(x+.184*sin(j*PI/4),h,Z+.184*cos(j*PI/4),.006,.007,.077,iron,5)
  }
  for(let j=0;j<7;j++){
   let X=x+.119*cos(tau*j/7),u=Z+.117*sin(tau*j/7);
   form(X,.886,u,[[0,.047,.047],[.031,.053,.053],[.062,.043,.043],[.078,.017,.017],[.088,0,0]],skin,12);
   for(let k=0;k<6;k++)beam([X+.045*cos(k*PI/3),.935,u+.044*sin(k*PI/3)],[X,.967,u],.004,'#e7bc82')
  }
 }
 windowSteam(x,z);
 sign(x+.286,.514,z,.758,.176,'蒸したて　豚まん','#653327','#fce5b7',PI/2,false)
}
function byTheDoor(){
 if(town.kyo){
  teaGarden(4.986,7.048);
  streetMaple(4.793,5.749,1);streetMaple(11.012,17.267,-1);
  for(let j=0;j<3;j++)bellBreeze(10.562,14.821+j*.433,j)
 }else{
  steamBasket(-2.921,3.974);
  for(let [x,z,side] of [[-3.6,6,1],[-3.6,14.4,1],[-3.6,25.6,1],[-3.6,34,1],[20,10,-1],[20,30,-1]]){
   for(let k of [-1,1])for(let j=0;j<18;j++){
    let H=.074+.093*sin(j*3.742+z)**2;
    oval(x+side*(.326+.067*sin(j)),.042,z+k*(1.244+.158*j),.214+.141*sin(j*4)**2,H,.249,'#ced8e6',7)
   }
  }
 }
}

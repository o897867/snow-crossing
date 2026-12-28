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
const skinPalette=['#f6c29d','#dc9d79','#f0b691','#d49670','#f5c4a9','#ebae89','#ebbd9d'];
function dressWalker(id,root,torso,head,coat,scarf,indoor,limbs){
 let k=town.kyo,old=[4,13,23,53,57].includes(id),feminine=k?[0,2,5,10,12,14,20,21,22,23,26,28,62,65].includes(id):[0,2,4,5,11,14,15,16,20,23,24,26,28,53,55,57,62,63].includes(id);
 if(k&&id===4)old=false;
 let skin=skinPalette[(id*3+(feminine?2:0))%skinPalette.length],hair=old?['#6e5e56','#8b8885','#bba99a'][id%3]:['#3c2c2a','#30252a','#5e3930','#423037','#302327','#593931'][id%6];
 let robe=k&&[0,2,5,10,12,14,20,23,26,28].includes(id),jacket=blend(coat,'#282433',.23),trim=blend(scarf,'#ce9f72',.16),trouser=['#3c414f','#34333e','#574942','#333a51'][id%4];
 let spectacles=[3,4,13,24,53,54,65].includes(id),beret=!indoor&&!robe&&!old&&(id===0||id%6===3);
 let cap=!indoor&&!robe&&!beret&&!k&&(id%3===1||id===2||id===56||id===57),long=feminine&&(!old||k),chef=indoor&&(k?[0,2,4]:[0,2,5]).includes(id-10);
 let bottom=robe?-.708:indoor?-.104:feminine?-.36:-.216;
 torso.position.y=.856;head.position.y=.658;
 separate(()=>{
  let w=robe?.188:feminine?.204:.226;
  form(0,0,0,[[bottom-.003,w+.037,.146],[bottom+.026,w+.04,.158],[-.04,w+.008,.147],[.134,w-.025,.122],[.32,w-.004,.138],[.434,w,.117],[.49,w-.055,.092],[.518,.074,.064]],jacket,16);
  cyl(0,.47,0,.072,.059,.135,mul(skin,.94),12);
  if(robe){
   form(0,0,0,[[.058,.224,.161],[.07,.225,.161],[.198,.208,.143]],trim,16);
   form(0,0,0,[[.113,.229,.166],[.131,.229,.166]],'#f5dd9c',16);
   for(let s of [-1,1]){
    beam([s*.089,.497,.086],[s*.026,.362,.15],.021,'#fff3d7',6);
    beam([s*.026,.362,.15],[-s*.059,.205,.163],.022,'#fff3d7',6);
    beam([s*.116,.491,.093],[s*.042,.362,.164],.011,trim,6);
    beam([s*.042,.362,.164],[-s*.038,.191,.167],.013,trim,6);
    oval(.086*s,.157,-.171,.109,.088,.092,trim)
   }
   for(let j=0;j<6;j++){
    let X=-.182+.051*j,Y=-.528-.09*sin(4*j),Z=.153*sqrt(1-X*X/.053)+.009;
    for(let b=0;b<5;b++)oval(X+.016*cos(b*1.257),Y+.016*sin(b*1.257),Z,.013,.012,.006,blend(trim,'#fff1c3',.35),5)
   }
  }else if(indoor){
   for(let s of [-1,1]){
    beam([s*.145,.478,.064],[s*.087,.17,.129],.028,trim,6);
    beam([s*.1,.488,.091],[s*.031,.399,.144],.024,'#f5ebd1')
   }
   form(0,0,0,[[-.303,.221,.145],[-.021,.222,.153],[.128,.206,.145]],trim,16);
   face([-.119,.119,.152],[.119,.119,.152],[.117,.339,.137],[-.117,.339,.137],trim);
   box(.046,.281,.15,.113,.046,.016,'#f7e4bb');box(.046,.28,.161,.064,.007,.003,inkWood);
   box(0,-.079,.16,.229,.132,.019,mul(trim,.87));box(0,-.014,.174,.229,.013,.013,'#eccda5')
  }else{
   for(let s of [-1,1]){
    face([s*.139,.47,.082],[s*.147,.378,.121],[s*.022,.21,.143],[s*.059,.462,.11],mul(jacket,1.31));
    beam([s*.093,.018,.132],[s*.176,.083,.094],.012,mul(jacket,.64))
   }
   for(let j=0;j<5;j++)oval(.03,.27-.101*j,j>2?.151:.14,.015,.015,.009,'#c59e67',6);
   form(0,0,0,[[.402,.147,.127,.027],[.43,.17,.164,.016],[.491,.182,.152],[.536,.14,.122],[.55,.084,.086]],trim,15);
   form(0,0,0,[[.438,.177,.166,.014],[.451,.177,.165,.013]],blend(scarf,'#fff0cc',.49),15);
   for(let j=0;j<4;j++)beam([-.108+j*.023,.436,.159],[-.119+j*.023,.181,.162],.018,trim,6);
   for(let j=0;j<7;j++)box(-.131+.015*j,.153,.161,.008,.071-.014*cos(j*3),.011,trim);
   if(id===0||id%3===2||id===55){
    beam([.15,.466,.151],[-.191,.025,.146],.021,'#53362b');
    box(-.201,.006,.056,.113,.214,.278,'#734731');box(-.237,.061,.057,.084,.124,.287,'#965937');box(-.283,.018,.06,.014,.045,.042,'#f0bc75')
   }else if(id%3===0){
    box(0,.174,-.154,.31,.371,.154,'#54382e');box(0,.254,-.225,.327,.15,.053,'#955839');
    for(let s of [-1,1])box(.09*s,.163,-.253,.024,.109,.014,'#e5aa65')
   }
  }
 },torso);
 separate(()=>{
  let jaw=old?.102:feminine?.074:.094;
  head.scale.set(.952+.103*(id%4)/3,old?.951:.941+.064*(id%3),1);
  form(0,0,0,[[-.124,0,0,.056],[-.128,.057,.07,.052],[-.094,jaw,.1,.029],[-.051,.115,.134,.006],[.004,.127,.147],[.054,.128,.141],[.107,.114,.129],[.146,.073,.082],[.164,0,0]],skin,18);
  // Hair follows the back of the skull, temples and forehead in distinct layers.
  oval(0,.059,-.046,.142,.156,.131,hair,15);
  oval(0,.143,-.002,.142,.076,.151,hair,14);
  for(let s of [-1,1]){
   oval(s*.128,-.022,-.002,.024,.042,.024,skin);
   oval(s*.119,.069,.035,.023,.07,.045,hair);
   if(feminine)oval(s*.131,-.067,.011,.011,.014,.012,'#f4cd89',6);
   for(let n=0;n<3;n++){
    let X=s*(.042+n*.032),q=.126-.012*n;
    form(X,0,0,[[.027+.027*sin(n*1.9+s+id),0,0,q-.018,-.019],[.084,.034,.029,q],[.141,.039,.033,q*.71,.011],[.195,0,0,q*.21]],n===0?mul(hair,1.17):hair,7)
   }
   if(long&&!robe&&!chef)form(s*.119,0,0,[[-.249,0,0,-.044,-s*.016],[-.157,.048,.076,-.04],[-.082,.043,.091,-.034],[.049,.031,.074,.009],[.111,.03,.058,.007]],hair,9);
   beam([s*.024,.031,.147],[s*.061,.035,.129],.0055,hair,5);
   beam([s*.061,.035,.129],[s*.085,.026,.11],.0046,hair,4);
   oval(s*.073,-.04,.115,.027,.011,.006,blend(skin,'#dd645c',.46),8);
   if(spectacles){
    ring(.054*s,.001,.151,.043,.004,'#403335',17);beam([s*.097,0,.152],[s*.142,.018,-.016],.0035,'#584231')
   }
  }
  if(spectacles)box(0,.007,.154,.024,.006,.005,'#463332');
  form(0,0,0,[[-.047,.012,.008,.14],[-.039,.017,.015,.15],[.014,.006,.005,.141]],mul(skin,.982),8);
  for(let s of [-1,1])beam([0,-.071,.14],[s*.029,-.063,.131],.0049,'#9e4c44',6);
  if(old||robe){
   oval(.011,.114,-.174,.097,.096,.086,hair,10);
   if(robe)for(let j=0;j<6;j++)oval(-.128+.024*sin(j*1.047),.109+.025*cos(j*1.047),.068,.021,.02,.019,j%2?'#ffd9c3':'#f17a75',7)
  }else if(cap){
   form(0,0,0,[[.087,.158,.171],[.158,.163,.174],[.225,.138,.151],[.275,.082,.087],[.288,0,0]],trim,18);
   form(0,0,0,[[.091,.168,.182],[.152,.171,.182]],mul(trim,.86),18);
   for(let j=0;j<26;j++)beam([.168*cos(j*tau/26),.094,.18*sin(j*tau/26)],[.17*cos(j*tau/26),.15,.182*sin(j*tau/26)],.0048,trim,4);
   oval(0,.299,0,.053,.052,.051,'#f6e6cc')
  }else if(beret||chef||id===0){
   let c=chef?'#fff6e2':id===0?'#263551':trim;
   form(0,0,0,[[.09,.151,.163],[.13,.165,.182],[.162,.181,.189],[.21,.127,.143],[.22,0,0]],c,15);
   if(!chef){oval(0,.116,.145,.149,.022,.105,c);oval(0,.17,.179,.023,.021,.01,'#d5af67')}
  }
 },head);
 let eyes=nodeAt(head,0,-.004);
 separate(()=>{
  for(let s of [-1,1]){
   oval(s*.051,0,.137,.022,.014,.006,'#fff0d8');
   oval(s*.051,0,.144,.012,.016,.007,'#43282a');
   oval(s*.051+.003,.005,.151,.0038,.004,.0029,'#ffffff',6);
   beam([s*.032,.009,.15],[s*.077,.012,.13],.0045,hair)
  }
 },eyes);
 let mouth=nodeAt(head,0,-.071,.136);
 separate(()=>oval(0,-.003,.004,.02,.011,.005,'#803936',8),mouth);

 let puff=null;
 if(!k&&!indoor){
  puff=new T.Sprite(new T.SpriteMaterial({map:unit,color:0xe5f3fc,transparent:true,opacity:.17,depthWrite:false}));head.add(puff)
 }
 for(let d of [-1,1]){
  let arm=nodeAt(torso,d*.205,.401),elbow=nodeAt(arm,0,-.294),leg=nodeAt(torso,d*.102,-.009),knee=nodeAt(leg,0,-.38);
  separate(()=>{
   form(0,0,0,[[-.327,.074,.083],[-.243,.081,.089],[-.06,.089,.091],[.021,.077,.074],[.066,.033,.052],[.071,0,0]],jacket,10)
  },arm);
  separate(()=>{
   form(0,0,0,[[-.244,.068,.071],[-.179,.074,.076],[-.055,.083,.082],[.038,.075,.076]],jacket,10);
   cyl(0,-.263,0,.071,.076,.052,robe?trim:mul(jacket,.72),10);
   oval(0,-.294,0,.049,.078,.048,indoor||k?skin:trouser);
   oval(-.034*d,-.293,.027,.027,.044,.026,indoor||k?skin:trouser,6)
  },elbow);
  separate(()=>{form(0,0,0,[[-.41,.071,.076],[-.33,.077,.08],[-.041,.089,.098],[0,.093,.099]],trouser,9)},leg);
  separate(()=>{
   form(0,0,0,[[-.389,.058,.061],[-.117,.078,.082],[.018,.074,.074]],trouser,9);
   form(0,0,0,[[-.456,.068,.13,.048],[-.426,.076,.138,.054],[-.384,.073,.129,.058],[-.344,.062,.075,.006],[-.265,.066,.073,.002]],'#4a302c',10);
   form(0,0,0,[[-.46,.073,.138,.049],[-.437,.079,.142,.051]],'#201e25',9)
  },knee);
  limbs.push({arm,leg,d,elbow,knee})
 }
 return {eyes,mouth,puff,robe}
}
function performWalker(t,dt,id,r,torso,head,limbs,phase,spd,hello,dist,indoor,umbrella){
 let conversing=modal==='townPage'&&town.page==='speech'&&dist<(indoor?4.25:2.61),u=(t+id*.719)%3.574;
 r.eyes.scale.y=1-.96*sm(u/.063)*sm((.146-u)/.076);
 r.mouth.scale.y=conversing?.12+.76*abs(sin(t*11.5)*sin(t*4.06)):.02;
 let bow=hello>1.36?sin(PI*(2.48-hello)/1.12):0;
 torso.position.y=.856+.022*abs(sin(phase))*spd+.004*sin(t*2+id);
 torso.rotation.set(-.036*spd-.113*bow,.058*sin(phase)*spd,-.017*spd*cos(phase));
 head.rotation.x=sin(t*1.78+id)*.024-.136*bow+(conversing?.04*cos(t*4.81):0);
 if(r.puff){
  let a=(t*.325+id*.316)%1;r.puff.visible=dist<6&&!opt.low&&a<.63;
  if(r.puff.visible){r.puff.position.set(.099*a,-.071+.21*a,-.199-.594*a);r.puff.scale.setScalar(.082+.72*a);r.puff.material.opacity=.244*sin(a*4.98)}
 }
 for(let {arm,leg,d,knee,elbow} of limbs){
  let swing=d*cos(phase),stride=r.robe?.57:1;
  leg.rotation.x=(swing*.383+.119)*stride*spd;knee.rotation.x=-.51*max(0,-d*sin(phase))*spd*stride-.051;
  let greet=d>0&&hello>0&&!indoor&&!umbrella?.visible?sm(hello*3)*sm((2.48-hello)*3):0;
  arm.rotation.x=(indoor?.196+.109*sin(t*1.5+d):-.226*swing*spd)-.065;
  arm.rotation.z=d*(.106+greet*(.511+.094*sin(t*6)));
  elbow.rotation.x=.206+.131*spd+greet*1.18+(indoor?.83+.15*cos(t*2+d):conversing&&d<0?.81+.28*cos(t*4.3):0);
  if(umbrella?.visible&&d>0){arm.rotation.x=.33;elbow.rotation.x=1.72}
 }
}

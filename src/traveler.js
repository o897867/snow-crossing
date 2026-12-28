// Rig units are metres. A model faces local -Z. Each leg is a two-link chain.
const expEase=(speed,dt)=>1-Math.exp(-speed*dt);
function nodeAt(parent,x=0,y=0,s=0){
 let g=new T.Group();g.position.set(x,y,-s);parent.add(g);return g
}
function softDisc(parent,w,d,opacity=.52){
 let texMap=tex(64,64,c=>{let f=c.createRadialGradient(32,32,0,32,32,32);f.addColorStop(0,'#101324');f.addColorStop(.58,'#1717328c');f.addColorStop(1,'#191d3600');c.fillStyle=f;c.fillRect(0,0,64,64)});
 let disc=new T.Mesh(new T.PlaneGeometry(w,d),new T.MeshBasicMaterial({map:texMap,depthWrite:false,transparent:true,opacity,polygonOffset:true,polygonOffsetFactor:-1}));
 disc.rotation.x=-PI/2;parent.add(disc);return disc
}
class Hiker{
 constructor(){
 const root=this.root=nodeAt(scene),hip=this.hip=nodeAt(root,0,.84),coat=this.coat=nodeAt(hip),head=this.head=nodeAt(coat,0,.552);
 let jade='#235967',trim='#122f42',ivory='#f9deb0',brown='#542e2c',hair='#33222c',scarlet='#e43527',boot='#70382b',hide='#af6235',navy='#23354a';
 if(!snow)jade='#306b70';
 this.limbs=[];this.yaw=0;this.scale=1;
 separate(()=>{
 // Quilted parka with shearling hood, toggles and brass studs
 cyl(0,-.125,0,.257,.195,.495,jade,14);
 cyl(0,.367,0,.201,.15,.105,jade,14);
 cyl(0,-.143,0,.265,.259,.048,trim,14);
 cyl(0,.066,0,.24,.238,.021,trim,14);
 box(0,.145,.223,.028,.36,.02,trim);
 for(let a=0;a<3;a++)box(0,.034+.108*a,.235,.085,.018,.015,ivory);
 for(let j of [-1,1]){
  box(.135*j,.003,.183,.098,.083,.039,mul(jade,1.2));
  beam([j*.13,.37,.126],[j*.166,.116,.152],.032,hide,6);
  beam([j*.13,.37,.13],[j*.151,.398,-.17],.034,hide,6);
  box(j*.162,.215,.176,.059,.048,.014,ivory)
 }
 rock(0,.297,-.106,.25,.20,.18,trim,12);
 cyl(0,.396,0,.25,.234,.138,scarlet,15);cyl(0,.475,0,.25,.241,.056,'#ff4932',15);
 // Tan leather backpack with flap, buckles, blanket roll and hanging enamel cup
 box(0,.085,-.235,.366,.409,.207,brown);
 box(0,.112,-.268,.353,.37,.196,hide);
 box(0,.191,-.359,.357,.171,.052,'#cc7c42');
 box(0,.021,-.376,.266,.13,.056,'#97512e');
 for(let j of [-1,1]){
   box(.106*j,.117,-.39,.039,.248,.022,brown);box(.106*j,.102,-.409,.061,.045,.018,'#eebe69')
 }
 beam([-.217,.289,-.278],[.217,.289,-.278],.068,ivory,12);
 for(let j of [-1,1])beam([j*.107,.289,-.278],[j*.138,.289,-.278],.072,brown,10);
 cyl(.208,.023,-.254,.048,.049,.171,'#e3c199',10);
 cyl(.208,.188,-.254,.041,.033,.029,trim,8)
 },coat);
 separate(()=>{
 cyl(0,-.04,.016,.126,.177,.203,'#ffbb8b',14);
 rock(0,.081,.018,.178,.159,.174,'#ffbd88',14);
 rock(0,.012,-.036,.203,.25,.19,hair,14);
 for(let j of [-1,1]){
  box(j*.069,.045,.158,.021,.037,.022,hair);
  box(j*.095,.013,.139,.046,.015,.018,'#db765e');
  rock(j*.154,-.064,0,.05,.206,.089,hair);
  rock(j*.189,.018,.016,.025,.08,.038,'#eb9a75');
  rock(j*.072,.109,.134,.084,.085,.044,hair)
 }
 cyl(0,.105,0,.218,.193,.105,'#a52924',16);
 cyl(0,.128,0,.228,.221,.069,scarlet,16);
 cyl(0,.182,0,.205,.153,.126,'#df3929',16);
 cyl(0,.303,0,.154,.049,.055,'#ea4738',16);
 for(let j=0;j<22;j++)beam([.223*cos(j*tau/22),.135,.223*sin(j*tau/22)],[.213*cos(j*tau/22),.194,.213*sin(j*tau/22)],.0065,'#ff5842');
 rock(0,.329,-.035,.071,.128,.072,ivory,11);box(.067,.16,-.211,.059,.052,.019,'#eeb378')
 },head);
 for(let j of [-1,1]){
 let thigh=nodeAt(hip,j*.111),leg=nodeAt(thigh,0,-.387),foot=nodeAt(leg,0,-.378);
 let arm=nodeAt(coat,j*.218,.345),elbow=nodeAt(arm,0,-.252);
 separate(()=>cyl(0,-.421,0,.079,.1,.441,navy,11),thigh);
 separate(()=>{
 cyl(0,-.305,0,.061,.082,.349,navy,10);
 cyl(0,-.331,0,.082,.078,.144,boot,10);
 cyl(0,-.226,0,.087,.09,.053,ivory,12)
 },leg);
 separate(()=>{
 box(0,-.016,.04,.146,.117,.24,boot);box(0,-.065,.055,.163,.043,.27,'#261e27');
 rock(0,-.038,.12,.078,.083,.071,boot,9);
 for(let k=0;k<3;k++)box(0,.048,.043+k*.028,.089,.012,.012,'#ecad79')
 },foot);
 separate(()=>{
 cyl(0,-.275,0,.073,.099,.304,jade,10);
 rock(0,0,0,.094,.081,.091,jade,10)
 },arm);
 separate(()=>{
 cyl(0,-.218,0,.078,.081,.241,jade,10);
 cyl(0,-.249,0,.076,.077,.063,'#163746',10);
 rock(0,-.368,.011,.072,.132,.077,brown,9);
 rock(-j*.047,-.31,.054,.027,.062,.035,brown,8)
 },elbow);
 this.limbs.push({j,thigh,leg,foot,arm,elbow})
 }
 this.scarf=[];
 for(let i=0;i<2;i++){
 let joints=[],p=nodeAt(coat,-.135,.487,-.15);
 for(let k=0;k<(i?6:9);k++){
 let g=nodeAt(p,0,0,k?-.108:0);
 separate(()=>{
 box(0,0,-.056,.102,.022,.122,k===(i?4:7)?'#ffe4a7':k%2?'#da3125':'#f33c2b');
 if(k===(i?5:8))for(let a=-2;a<=2;a++)box(a*.021,0,-.144,.011,.019,.077,scarlet)
 },g);joints.push(g);p=g
 }
 this.scarf.push(joints)
 }
 this.shadow=softDisc(scene,1.03,1.33);this.phase=0;this.speed=0;this.lastStep=0;this.kick=0;
 this.tracks=[];this.next=0;
 let trackMat=new T.MeshBasicMaterial({color:0x455576,transparent:true,opacity:.29,depthWrite:false,side:T.DoubleSide});
 let geo=new T.CircleGeometry(1,10);
 for(let n=0;n<26;n++){let m=new T.Mesh(geo,trackMat.clone());m.rotation.order='YXZ';m.visible=false;m.scale.set(.073,.137,1);scene.add(m);this.tracks.push({m,time:-99})}
 trackMat.dispose()
 }
 land(j){
 let p=player,cosine=cos(this.yaw),sine=sin(this.yaw),x=p.x+j*.111*cosine+.16*sine,z=p.z-j*.111*sine+.16*cosine;
 if(snow&&!speedRun&&z<15.65&&![2,4,5].includes(index)){
 let tr=this.tracks[this.next++%this.tracks.length];tr.time=elapsed;tr.m.visible=true;
 tr.m.position.copy(v(x,.009,z));tr.m.rotation.set(-PI/2,-this.yaw-.064*j,0,'YXZ')
 }
 if(!speedRun&&body.speed>.32)surfaceStep(j);
 }
 update(dt,distance){
 let p=player,s=p.z;
 let angle=body.speed>.15?atan2(body.vx,body.vz):this.yaw;
 if(speedRun)angle=p.yaw;
 this.yaw+=wrap(angle-this.yaw)*expEase(11,dt);
 this.speed=lerp(this.speed,body.speed,expEase(14,dt));
 let run=sm((this.speed-2.85)/2.44),move=sm(this.speed/1.27),still=1-move;
 let stride=lerp(.64,.96,run);
 if(!speedRun)this.phase+=distance*PI/stride;
 let phase=this.phase,beat=floor((phase+PI*.55)/PI);
 if(beat!==this.lastStep){this.land(beat%2?1:-1);this.lastStep=beat}
 this.kick*=Math.exp(-dt*5);
 this.root.position.copy(v(p.x,height(s),s));this.root.rotation.y=-this.yaw;
 let seated=index===4&&experience.seen;
 this.hip.position.y=.812+sin(elapsed*2.29)*.008*still-.022*move*cos(2*phase)-(speedRun?.165:0)-(seated?.285:0);
 this.coat.rotation.set(-move*(.055+.112*run)-(speedRun?.37:0),.092*sin(phase)*move,.039*cos(phase)*move);
 this.head.rotation.set(.04*sin(phase)*move+sin(elapsed*2.07)*.021,.5*clamp(wrap(this.yaw-p.yaw),-.93,.93)+.045*sin(elapsed*1.41),0);
 for(let {j,thigh,leg,foot,arm,elbow} of this.limbs){
  let a=phase+(j<0?PI:0),swing=sin(a),lift=max(0,cos(a));
  let march=swing*move;
  let reach=move*stride*.45*swing;
  let ground=height(s+cos(this.yaw)*reach)-height(s);
  let fall=this.hip.position.y-.089-lift*move*(.137+.13*run)-ground;
  if(speedRun||seated){reach=.1;fall=seated?.45:.53}
  let len=clamp(hypot(fall,reach),.15,.76499),bend=Math.acos(clamp((len*len-.387**2-.378**2)/(2*.387*.378),-1,1));
  thigh.rotation.x=atan2(reach,fall)+Math.asin(clamp(.378*sin(bend)/len,-1,1));
  leg.rotation.x=-bend;foot.rotation.x=-thigh.rotation.x+bend-.23*lift*move;
  arm.rotation.z=j*(.111+(speedRun?.47:0));arm.rotation.x=speedRun?-.52:-march*(.47+.32*run)-.11+(j===1?this.kick*1.13:0);
  elbow.rotation.x=speedRun?.8:.265+run*.68+.12*lift+(j===1?this.kick*.59:0)
 }
 for(let k=0;k<2;k++)this.scarf[k].forEach((g,i)=>{
  let t=elapsed*(3.9+move*3.5)-i*.71+k*.89;
  g.rotation.set(i===0?.085+.27*k-.22*move:.122* sin(t)+.03,i===0?-.61+.24*k:.105*cos(t*.81)+.041*sin(t),.067*sin(t+.91))
 });
 this.shadow.position.copy(v(p.x,height(s)+.031,s));
 this.shadow.rotation.x=-PI/2+atan2(height(s+.4)-height(s-.4),.8);
 this.shadow.visible=s<15.82||s>34.05||solved;
 for(let {m,time} of this.tracks){let a=elapsed-time;if(a>12)m.visible=false;else m.material.opacity=.32*(1-sm((a-5)/7))}
 }
}

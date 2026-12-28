// A metre-scale, jointed first person model. Coordinates within each joint are native Three axes.
const xyz=(x=0,y=0,z=0)=>new T.Vector3(x,y,z);
function attachTo(parent,x=0,y=0,z=0){
 const o=new T.Group();o.position.set(x,y,z);parent.add(o);return o
}
function travelFabric(){
 const a=shader(`attribute vec3 tint;attribute float finish;
 varying vec3 albedo,N,wp,loc;varying float kind;
 void main(){
 vec4 p=modelMatrix*vec4(position,1.);
 wp=p.xyz;loc=position;kind=finish;albedo=tint;
 N=normalize(vec3(vec4(normalMatrix*normal,0.)*viewMatrix));
 gl_Position=projectionMatrix*viewMatrix*p;
 }`,`
 varying vec3 albedo,N,wp,loc;varying float kind;
 uniform float warmth;
 ${streetBounce}
 void main(){
 vec3 n=normalize(N),V=normalize(cameraPosition-wp);
 if(dot(n,V)<0.)n=-n;
 float top=.5+.5*n.y;
 float k=dot(n,normalize(vec3(-.47,.83,.33)))*.42+.58;
 float nm=nightMix*(1.-warmth*.91);
 vec3 sunlit=mix(vec3(1.13,1.021,.91),vec3(.64,.76,1.042),nm);
 float side=pow(1.-max(0.,dot(n,V)),2.);
 vec3 c=albedo*sunlit*(.48+.38*k+.29*top);
 vec2 uv=(loc.xy+loc.z*vec2(.55,-.57))*609.;
 float w=noise(uv*1.13)-.5;
 float light=pow(max(0.,dot(n,normalize(V+vec3(-.17,.77,.64)))),26.);
 if(kind<1.5){
  float yarn=sin(uv.x*.98+3.4*sin(uv.y*.6));
  c*=.958+.142*w+.056*yarn+.06*noise(uv*.039);
  c+=vec3(.134,.125,.118)*(side*.59+light*.32);
 }else if(kind<2.5){
  c*=1.+w*.123;
  c+=light*.132+side*.106;
 }else{
  c+=light*.49+side*.19+.11*max(0.,reflect(-V,n).y);
 }
 c+=vec3(.161,.071,.021)*(.26+warmth)*(.16+top)*(.2+side);
 c+=warmKey(wp,n,V,.41)*(.39+.61*albedo);
 gl_FragColor=vec4(c,1.);
 }`,{side:T.DoubleSide});
 a.uniforms.warmth??={value:0};
 return a
}
// Bake each rigid bone to a single draw, preserving smooth normals and textile coordinates.
function tailor(parent,fn,material=town.travelerCloth){
 let p=[],n=[],c=[],k=[];
 function piece(geo,col,type=0,at=[0,0,0],size=[1,1,1],angles=[0,0,0]){
  geo.scale(...size);geo.rotateX(angles[0]);geo.rotateY(angles[1]);geo.rotateZ(angles[2]);geo.translate(...at);
  let {position:q,normal:u}=geo.attributes,C=rgb(col),j=geo.index;
  for(let i=0;i<(j?j.count:q.count);i++){
   let a=j?j.getX(i):i;p.push(q.getX(a),q.getY(a),q.getZ(a));n.push(u.getX(a),u.getY(a),u.getZ(a));c.push(...C);k.push(type)
  }
  geo.dispose()
 }
 function orb(at,size,col,type=0,rot){piece(new T.SphereGeometry(1,16,11),col,type,at,size,rot)}
 function pipe(points,r,col,type=0,sides=7){
  let curve=new T.CatmullRomCurve3(points.map(a=>xyz(...a)));
  piece(new T.TubeGeometry(curve,points.length*2,r,sides,false),col,type)
 }
 function lathe(profile,col,type=0,scale=[1,1,1],pos=[0,0,0],count=26){
  piece(new T.LatheGeometry(profile.map(([x,y])=>new T.Vector2(x,y)),count),col,type,pos,scale)
 }
 function loop(at,r,t,col,kind=0,sc=[1,1,1]){
  piece(new T.TorusGeometry(r,t,6,34),col,kind,at,[sc[0],sc[2],sc[1]],[PI/2,0,0])
 }
 function loft(rows,col,type=0,count=24){
  let a=[],idx=[];
  rows.forEach(([y,w,d,x=0,z=0],i)=>{
   for(let j=0;j<count;j++){
    let theta=tau*j/count;a.push(x+w*sin(theta),y,z+d*cos(theta));
    if(i){let m=(i-1)*count+j,l=(i-1)*count+(j+1)%count;idx.push(m,l,m+count,l,l+count,m+count)}
   }
  });
  let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(a,3));g.setIndex(idx);g.computeVertexNormals();piece(g,col,type)
 }
 fn({piece,orb,pipe,lathe,loop,loft});
 let g=new T.BufferGeometry();
 for(let [name,list,size] of [['position',p,3],['normal',n,3],['tint',c,3],['finish',k,1]])g.setAttribute(name,new T.Float32BufferAttribute(list,size));
 let o=new T.Mesh(g,material);parent.add(o);return o
}
const coatBlue='#254053',blueEdge='#426075',brassTone='#d49c52',cocoa='#573223',cotton='#ead4ad';
function walkingBoot(parent,s){
 return tailor(parent,({loft,orb,pipe,loop,piece})=>{
  let leather='#834631';
  for(let [y,ww,dd,co] of [[.01,.073,.148,'#26232a'],[.031,.075,.149,'#3c302a'],[.043,.072,.146,'#b58753']]){
   loft([[y-.01,ww-.004,dd-.006,0,-.054],[y-.006,ww,dd,0,-.054],[y+.007,ww,dd,0,-.054],[y+.009,ww-.003,dd-.002,0,-.054]],co,2)
  }
  loft([[.049,.07,.142,0,-.055],[.069,.071,.143,0,-.057],[.095,.069,.142,0,-.058],[.113,.067,.126,0,-.047],[.131,.061,.097,0,-.02],[.156,.061,.081,0,-.006],[.216,.061,.075],[.226,.058,.073]],leather,2);
  orb([0,.084,-.132],[.064,.032,.064],'#6c3929',2);
  pipe([[-.062,.105,-.137],[-.043,.116,-.142],[0,.119,-.145],[.043,.116,-.142],[.062,.105,-.137]],.0017,'#c19362',1);
  orb([0,.156,-.086],[.032,.072,.021],cocoa,2,[.531,0,0]);
  loop([0,.208,0],.058,.011,'#48322a',2,[1,1,1.21]);
  for(let i=0;i<5;i++){
   let y=.117+.016*i,z=-.132+.012*i;
   for(let d of [-1,1]){
    orb([d*.031,y,z+.009],[.006,.005,.006],brassTone,3);
    pipe([[d*.032,y,z+.009],[d*.011,y+.007,z-.003],[-d*.032,y+.016,z+.021]],.0027,'#e1b177')
   }
  }
  for(let d of [-1,1])pipe([[0,.179,-.091],[d*.041,.193,-.106],[d*.031,.181,-.117],[0,.18,-.09],[d*.042,.153,-.104]],.0026,cotton)
 })
}
function winterCoat(parent){
 return tailor(parent,({loft,pipe,orb})=>{
  loft([[-.213,.226,.152],[-.195,.233,.161],[-.176,.229,.161],[-.16,.227,.157],[-.073,.215,.15],[-.031,.218,.154],[.052,.197,.152],[.25,.203,.148],[.344,.215,.153],[.43,.227,.154],[.484,.202,.14],[.504,.126,.114],[.509,.002,.002]],coatBlue);
  for(let s of [-1,1]){
   let edge=s>0?blueEdge:'#182e3b';
   pipe([[s*.016,-.19,-.16],[s*.016,-.08,-.156],[s*.017,.19,-.149],[s*.017,.399,-.155],[s*.018,.48,-.138]],.006,edge);
   pipe([[s*.063,-.102,-.15],[s*.117,-.021,-.141],[s*.17,.035,-.098]],.012,blueEdge);
   pipe([[s*.067,-.103,-.152],[s*.119,-.021,-.15],[s*.171,.037,-.101]],.0024,'#8d9a99');
   pipe([[s*.151,.46,-.103],[s*.127,.323,-.128],[s*.119,.201,-.129]],.016,'#594233',2)
  }
  for(let i=0;i<6;i++)orb([-.004,i*.109-.126,-.157],[.012,.012,.006],brassTone,3);
  for(let i=0;i<4;i++)orb([0,.455+i*.022,-.026],[.161,.033,.131],i===2?'#8a3330':'#a04239');
  for(let j=0;j<2;j++){
   let x=.058+j*.043,z=-.153+j*.015;
   pipe([[x,.474,z],[x+.007,.379,z-.019],[x+.029,.28,z+.005],[x+.036,.244+.026*j,z+.014]],.027,'#96352d');
   for(let i=0;i<2;i++)pipe([[x+.006,.309+i*.013,z-.009],[x+.036,.309+i*.013,z-.022],[x+.059,.309+i*.013,z]],.0036,cotton)
  }
 })
}
function clothJoint(p,kind){
 let g=attachTo(p),arm=kind>=2,end=kind%2===1,w=arm?.078:.091;
 tailor(g,({loft,loop,orb,pipe})=>{
  let wool=arm?coatBlue:'#3a404c',edge=arm?blueEdge:'#4b5160';
  let a=end?.78:1;
  let r=[[0,w*a*.81,w*a*.81],[.08,w*a,w*a],[.24,w*.94,w*.97],[.32,w*.91,w*.934],[.38,w*.95,w*.96],[.46,w*.945,w*.948],[.78,w,w*1.082],[.93,w*.99,w*1.06],[.99,w*.94,w],[1,w*.821,w*.94]];
  loft(r,wool);orb([0,.97,0],[w*.984,.126,w*1.03],wool);
  for(let j of [0,1])pipe([[-w*.39,.2+j*.116,-w*.76],[0,.24+j*.12,-w*.97],[w*.51,.30+j*.112,-w*.83]],.004,edge);
  if(kind===3){
   loft([[-.039,.047,.049],[.016,.056,.056],[.264,.065,.065]],'#1b2d38');
   for(let i=0;i<30;i++){let x=.053*cos(i*tau/30),z=.053*sin(i*tau/30);pipe([[x*.88,-.057,z*.88],[x,.03,z],[x*1.04,.15,z*1.04]],.0021,blueEdge)}
   for(let i of [.097,.14])loop([0,i,0],.057,.004,brassTone);
   loop([0,.18,0],.067,.008,'#172b3c')
  }
 });
 return g
}
// A mitt is built around the grip point. Mirroring swaps the thumb as well as finger order.
function knittedHand(p,s,open=false){
 let root=attachTo(p);root.scale.x=s;
 tailor(root,({orb,pipe,loft,loop})=>{
  let main='#97452e',rib='#6d3127',trim='#edbf80';
  orb([.037,.001,.022],[.036,.054,.05],main);
  if(open){
   for(let i=0;i<4;i++){
    let h=.038-i*.022,d=.044+.027*sin(PI*(i+.5)/4);
    orb([.024,h,-d*.85],[.016,.014,.043],main,0,[0,.25,0]);
    orb([.013,h,-d-.022],[.014,.013,.024],rib)
   }
   orb([-.003,.024,.014],[.02,.021,.053],main,0,[0,.68,0])
  }else{
   for(let i=0;i<4;i++){
    let h=.035-i*.022,l=.018-.003*i;
    pipe([[.049,h,.003],[.033,h,-.023],[.003,h-.001,-.035],[-l,h,-.026],[-.028,h,-.008]],.013,main,0,9);
    orb([-.027,h,-.004],[.012,.013,.019],main)
   }
   orb([.003,.012,.049],[.035,.034,.024],main);
   pipe([[.021,.031,.053],[0,.036,.041],[-.024,.033,.026],[-.032,.022,.007]],.018,main,0,11);
   orb([-.031,.022,.01],[.018,.018,.02],main)
  }
  for(let j=0;j<4;j++){
   let y=.027-.016*j;
   pipe([[.066,y,.038],[.072,y,.017],[.068,y,-.003]],.0019,trim)
  }
  for(let s of [-1,1])pipe([[.067,-.019,.023],[.074,0,.023+s*.017],[.067,.019,.023]],.0027,cotton);
  orb([.044,-.022,.054],[.036,.039,.033],rib);
 });
 return root
}
function between(a,from,to){
 a.position.copy(from);let d=to.clone().sub(from);
 a.scale.y=d.length();a.quaternion.setFromUnitVectors(xyz(0,1,0),d.normalize())
}
function bendJoint(a,b,pole,l1,l2){
 let n=b.clone().sub(a),d=max(n.length(),.01);n.normalize();
 let t=clamp((l1*l1+d*d-l2*l2)/(2*d),0,l1);
 let v=pole.addScaledVector(n,-n.dot(pole)).normalize();
 return a.clone().addScaledVector(n,t).addScaledVector(v,sqrt(max(.0002,l1*l1-t*t)))
}

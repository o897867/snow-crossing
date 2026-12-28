// A layered fir spray is painted once per season. Each feather is projected
// along its own 3D branch, allowing multiple levels to part in the wind.
function pineNeedles(snow){
 return tex(384,512,(c,W,H)=>{
  let n=7152,random=()=>((n=Math.imul(n,1664525)+1013904223>>>0)/4294967296);
  c.lineCap='round';
  function stick(x,y,X,Y,r,color){
   c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.strokeStyle=color;c.lineWidth=r;c.stroke()
  }
  stick(190,505,193,37,7,'#735c4a');
  function sprig(x,y,X,Y,frost){
   let a=Math.atan2(Y-y,X-x);
   stick(x,y,X,Y,5,'#465947');
   for(let i=0;i<16;i++){
    let t=i/16,l=(18+24*random())*(1.-.63*t);
    let u=lerp(x,X,t),v=lerp(y,Y,t);
    for(let s of [-1,1]){
     let angle=a+s*(.54+random()*.631);
     let shade=random(),color=snow?shade>.72?'#58786e':shade>.32?'#2b514e':'#203b3f':shade>.62?'#74904e':shade>.32?'#476641':'#224b3b';
     let U=u+l*cos(angle),V=v+l*sin(angle);
     stick(u,v,U,V,5.6,color);
     for(let j=0;j<6;j++){
      let k=j/6;
      stick(lerp(u,U,k),lerp(v,V,k),lerp(u,U,k)+12*cos(angle+j),lerp(v,V,k)+12*sin(angle+j),1.7,color)
     }
    }
   }
   if(frost){
    for(let k=0;k<2;k++)for(let j=0;j<16;j++){
     let t=j*.059,g=(1-t*.68)*(22+10*random());
     c.fillStyle=k?'#e4e9ee':'#adbdcf';
     c.beginPath();c.ellipse(lerp(x,X,t)+random()*7,lerp(y,Y,t)+5-9*k,g,g*.74,a,0,tau);c.fill()
    }
   }
  }
  for(let i=0;i<=18;i++){
   let t=i/18,y=500-t*411;
   for(let j of [-1,1]){
    let x=191+8*sin(t*4),X=x+j*(135-98*t)*(random()*.33+.721),Y=y-57-71*(1-t)*random();
    let frost=snow&&random()<.586;
    sprig(x,y,X,Y,frost);
    sprig(lerp(x,X,.29),lerp(y,Y,.29),X-25*j,Y-18,frost&&random()<.479)
   }
  }
  sprig(191,124,191,17,snow)
 })
}
function firBranches(){
 let list=town.needles;if(!list?.length)return;
 let map=pineNeedles(!town.kyo);
 let geo=new T.PlaneGeometry(1,1,2,2);
 let mat=new T.ShaderMaterial({
  uniforms:{canopy:{value:map},night:uniforms.nightMix,mist:uniforms.haze,wind:uniforms.tm,light:uniforms.day,sunlight:uniforms.dir,quality:{value:0}},
  vertexShader:`
    uniform float wind,night,light,quality;uniform vec3 sunlight;
    varying vec2 coord;varying vec3 dye;varying float fog;
    void main(){
     vec2 a=uv;coord=a;
     vec3 P=vec3((a.x-.5)*(1.1-.18*a.y),a.y,-.099*sin(a.y*3.14)-.22*abs(a.x-.5));
     vec4 wp=instanceMatrix*vec4(P,1.);
     float d=length(cameraPosition-wp.xyz);
     if(d>mix(87.,43.,quality)){gl_Position=vec4(3.,3.,3.,1.);return;}
     float ripple=sin(wind*1.6+wp.x*.89+wp.z*.35)+.4*sin(wind*3.17+wp.y*1.41);
     wp.x+=.039*ripple*a.y;wp.y+=.041*ripple*a.y;
     float l=.72+.33*a.y+.19*dot(normalize(instanceMatrix[1].xyz),sunlight)+.066*sin(wp.y*9.);
     dye=instanceColor*l*mix(vec3(.95,.948,1.),vec3(.336,.401,.648),night);
     fog=1.-exp(-pow(d*.0165,1.769));
     gl_Position=projectionMatrix*viewMatrix*wp;
    }`,
  fragmentShader:`uniform sampler2D canopy;uniform vec3 mist;varying vec2 coord;varying vec3 dye;varying float fog;
   void main(){vec4 A=texture2D(canopy,coord);if(A.a<.405)discard;gl_FragColor=vec4(mix(A.rgb*dye,mist,fog),1.);}`,
  side:T.DoubleSide
 });
 let bins=new Map(),local=new T.Matrix4();
 for(let a of list){
  let key=floor(a[0]/26)*100+floor(a[2]/26);
  if(!bins.has(key))bins.set(key,[]); bins.get(key).push(a)
 }
 let groups=[];
 for(let list of bins.values()){
 let mesh=new T.InstancedMesh(geo,mat,list.length*8*10),n=0;
 for(let [x,y,z,h] of list){
  let salt=x*2.422-z*3.75;
  for(let j=0;j<8;j++)for(let k=0;k<10;k++){
   let a=salt+k*tau/10+j*2.178,s=sin(a),c=cos(a),height=y+h*(.316+.091*j+.028*sin(a*3.35));
   let radius=h*(.247-.026*j)*(.892+.211*cos(k*2.41+salt));
   let droop=h*(.144+.043*cos(a*3.151)-.016*j);
   let right=xyz(c,0,-s).multiplyScalar(radius*1.17);
   let forward=xyz(radius*s,-droop,radius*c);
   let normal=xyz().crossVectors(forward,right).normalize().multiplyScalar(radius);
   local.makeBasis(right,forward,normal);local.setPosition(x,height,-z);
   mesh.setMatrixAt(n,local);let l=1.+.158*sin(a*11.37)-.064*cos(j*3.815);
   mesh.setColorAt(n++,new T.Color(l,l,l*(.97+.05*cos(a))))
  }
 }
 mesh.computeBoundingSphere();mesh.boundingSphere.radius+=9;mesh.userData.noShade=mesh.userData.dynamic=true;
 scene.add(mesh);groups.push(mesh)
 }
 town.needles=null;
 updates.push(()=>{
  mat.uniforms.quality.value=+opt.low;
  for(let m of groups){
   let {center,radius}=m.boundingSphere;
   m.visible=hypot(player.x-center.x,player.z+center.z)<(opt.low?42:82)+radius
  }
 })
}
// Ground petals and powder have world-space anchors. Gusts move them locally,
// independently of camera rotation. A nearby foot deflects the loose particles.
function smallWeather(){
 let k=!!town.kyo,N=k?2448:1472;
 let pos=new Float32Array(N*3),phase=new Float32Array(N*3);
 let n=573,random=()=>((n=Math.imul(n,1664525)+1013904223>>>0)/4294967296);
 for(let i=0;i<N;i++){
  let x,z,y=0,floating=false,ground=i%4!==1;
  if(k){
   if(i%3===0){x=4.73+6.43*random();z=-6+36*random();y=kHeight(x,z)}
   else if(i%3===1){x=-20.574+7.18*random();z=47+103*random()}
   else{z=44+103*random();x=-12.64+7.37*random();y=waterY+.036;floating=true}
  }else if(i%2===0){x=-2.66+5.51*random();z=.31+81.18*random()}
  else{x=-152.9+49.61*random();z=80.327+7.336*random();y=westY(x)}
  pos.set([x,y+.037,-z],3*i);
  phase.set([random(),random(),floating?2:ground?0:1],3*i)
 }
 let g=new T.BufferGeometry();
 g.setAttribute('position',new T.BufferAttribute(pos,3));g.setAttribute('drift',new T.BufferAttribute(phase,3));
 let data={fowl:uniforms.fowl,clock:uniforms.tm,height:uniforms.res,night:uniforms.nightMix,foot:uniforms.treadL,wet:uniforms.drizzle,spring:{value:+k},snow:{value:0}};
 let m=new T.ShaderMaterial({uniforms:data,
 vertexShader:`
 attribute vec3 drift;varying float fade,tilt,spin,hue;uniform vec2 height;
 uniform vec4 fowl[2];uniform float clock,night,wet,spring,snow;uniform vec3 foot;
 void main(){
   vec3 p=position;
   float seed=drift.x,theta=drift.y*6.283;
   float front=.726*clock+.184*p.z;
   float gust=smoothstep(.41,1.027,sin(front)+.23*sin(2.47*front+.8)+seed*.099);
   float age=fract(seed+clock*(.138+.068*drift.y));
   float airborne=step(.5,drift.z)*(1.-step(1.5,drift.z));
   float afloat=step(1.5,drift.z);
   float rising=gust*sin(age*3.1416);
   float wave=sin(clock*1.35+theta);
   float activity=.432*airborne+.092*rising;
   if(airborne>.5){
    p.y+=(1.-age)*5.;
    p.x+=.961*wave+.375*sin(clock*3.8+theta);
    p.z+=.61*cos(theta+clock*1.84);
   }else if(afloat>.5){
    p.x+=.283*wave;p.y+=.021*sin(clock*1.87+p.x);
    p.z=-(44.+mod(-p.z-44.+clock*(.233+.124*seed),103.));
    p.z+=.206*sin(theta+.34*clock);
    for(int j=0;j<2;j++){
     vec2 away=p.xz-fowl[j].xy*vec2(1.,-1.);
     p.xz+=normalize(away+vec2(.001))*.38*(1.-smoothstep(.0,1.08,length(away)));
    }
   }else{
    vec2 d=p.xz-foot.xz;
    float impact=(1.-smoothstep(.02,.676,length(d)))*step(abs(foot.y-p.y),.16);
    p.xz+=.32*impact*normalize(d+vec2(.0001));
    p.y+=.112*impact;
    float lift=rising*(.244+.674*seed);
    p.y+=lift*(1.-.8*wet);
    p.z+=wave*lift*.447;
    p.x+=rising*.47;
    if(spring<.5&&p.x< -100.)p.y-=rising*.103;
   }
   float d=distance(cameraPosition,p);
   fade=(1.-smoothstep(12.,29.,d))*(.89-.289*night);
   if(airborne>.5)fade*=smoothstep(.0,.17,age)*(1.-smoothstep(.87,1.,age));
   if(spring<.5)fade*=clamp(snow*.717,0.,1.)*(.17+.646*rising+.47*airborne);
   spin=theta+clock*(activity*3.+afloat*.267)+1.33*rising;
   tilt=.22+.78*abs(sin(theta+clock*activity*6.));
   hue=seed;
   vec4 pos=modelViewMatrix*vec4(p,1.);
   gl_Position=projectionMatrix*pos;
   gl_PointSize=clamp(height.y*projectionMatrix[1][1]*(.012+seed*.019)/max(.57,-pos.z),1.,54.);
 }`,
 fragmentShader:`varying float fade,tilt,spin,hue;uniform float spring,night;
 void main(){
  if(fade<.021)discard;
  vec2 q=(gl_PointCoord-.5)*2.;
  q=mat2(cos(spin),sin(spin),-sin(spin),cos(spin))*q;
  q.x/=tilt;
  float r=length(q*vec2(1.6,1.06))+spring*(.18*max(0.,q.y)-.117*q.x*q.x+.36*exp(-abs(q.x)*9.)*max(0.,-q.y));
  if(r>1.)discard;
  vec3 a=mix(vec3(.756,.856,1.),mix(vec3(1.,.639,.644),vec3(1.,.971,.891),hue),spring);
  gl_FragColor=vec4(a*mix(vec3(1.),vec3(.73,.659,.815),night),(1.-smoothstep(.66,1.,r))*fade);
 }`,transparent:true,depthWrite:false});
 let particles=new T.Points(g,m);particles.frustumCulled=false;scene.add(particles);
 updates.push(()=>{particles.visible=!opt.low;data.snow.value=town.snowfall||0})
}
function winterTread(r,s,heel,yaw){
 if(!town.tracks||r.indoor||!s||s===r.lastStep)return;
 r.lastStep=s;
 let t=town,x=heel.x,z=-heel.z;
 if(streetSurface(x,z)!=='snow'||atShop(x,z)>=0||abs(z-84)<3.86&&x< -77)return;
 if(t.powder&&reliefAtlas&&!opt.low){
  t.powder.press(x,z,yaw+s*.074);
  t.impacts?.step(x,z,yaw,1.26,'snow',s,true);
  return
 }
 let print=t.tracks[t.trackCount++%t.tracks.length];print.at=elapsed;let m=print.mesh;
 m.visible=true;m.position.copy(v(x,westY(x)+.028,z));m.rotation.set(-PI/2,-yaw,.07*s,'YXZ');
 if(x< -101&&x> -155)m.quaternion.premultiply(new T.Quaternion().setFromAxisAngle(xyz(0,0,1),-.217))
}
function walkingTracks(map){
 let t=town;t.tracks=[];t.trackCount=0;
 let g=new T.PlaneGeometry(.126,.281);
 for(let i=0;i<70;i++){
  let m=new T.Mesh(g,new T.MeshBasicMaterial({map,transparent:true,depthWrite:false,opacity:.252,side:T.DoubleSide}));
  m.visible=false;m.userData.keep=true;scene.add(m);t.tracks.push({mesh:m,at:-19})
 }
 updates.push(u=>{
  for(let {mesh,at} of t.tracks){
   let age=u-at;
   mesh.visible=age>=0&&age<16&&!opt.low;
   if(mesh.visible)mesh.material.opacity=.238*(1.-sm((age-4)/12))
  }
 })
}

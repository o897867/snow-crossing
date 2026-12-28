// A single draw for clusters across the valley. Branches stay in world space,
// and small petal sprays flutter with a height-dependent gust.
function umeSpray(x,y,z,r,c){
 let b=town.florets??={points:[],tints:[],sizes:[]};
 for(let j=0;j<7;j++){
  let u=j*2.399+z*4.62;
  let a=x+.65*r*sin(u),d=z+.69*r*cos(u),h=y+r*.559*cos(j*4.2);
  b.points.push(a,h,-d);b.tints.push(...mul(c,.937+.083*cos(u*.68)));b.sizes.push(r*(.88+.347*cos(j+.24)+.25));
  if(j%3===0)beam([x,y-r*.76,z],[a,h,d],.018,'#594438',4)
 }
}
function cherryTexture(){
 return tex(256,256,c=>{
  let state=3131;const n=()=>((state=Math.imul(state,1664525)+1013904223>>>0)/4294967296);
  for(let k=0;k<225;k++){
   let a=n()*tau,d=111*sqrt(n()),x=128+cos(a)*d,y=128+sin(a)*d*.836,f=4+9*n();
   c.save();c.translate(x,y);c.rotate(n()*tau);
   let l=59+31*n()+k*.028;
   c.fillStyle='hsl(16 52% '+l+'%)';
   for(let j=0;j<5;j++){c.rotate(tau/5);c.beginPath();c.ellipse(0,-f*.58,f*.428,f*.631,.1,0,tau);c.fill()}
   c.beginPath();c.fillStyle='rgba(189,105,51,.76)';c.arc(0,0,f*.232,0,tau);c.fill();c.restore()
  }
 })
}
function makeBlooms(){
 let a=town.florets;if(!a)return;
 let g=new T.BufferGeometry();
 for(let [k,d,n] of [['position',a.points,3],['tint',a.tints,3],['width',a.sizes,1]])g.setAttribute(k,new T.Float32BufferAttribute(d,n));
 let m=new T.ShaderMaterial({
  uniforms:{mist:uniforms.haze,clock:uniforms.tm,night:uniforms.nightMix,screenTall:uniforms.res,petals:{value:cherryTexture()}},
  vertexShader:`attribute vec3 tint;attribute float width;varying vec3 shade;uniform float clock,night;uniform vec2 screenTall;uniform vec3 mist;
  void main(){
   vec3 pt=position;
   float sway=.76*sin(clock*1.42+pt.x*1.3+pt.z*.4)+.32*sin(clock*2.84+pt.z*1.7);
   pt.x+=.047*sway;pt.y+=.016*sway;
   vec4 v=modelViewMatrix*vec4(pt,1.);gl_Position=projectionMatrix*v;
   gl_PointSize=clamp(screenTall.y*.5*projectionMatrix[1][1]*width/max(1.,-v.z),1.,275.);
   shade=mix((tint*.81+vec3(.133,.193,.207))*vec3(1.068,1.103,1.136)*mix(vec3(1.),vec3(.51,.54,.74),night),mist,1.-exp(-pow(max(0.,-v.z)*.016,1.6)));
  }`,
  fragmentShader:`uniform sampler2D petals;varying vec3 shade;
   void main(){vec4 b=texture2D(petals,gl_PointCoord);if(b.a<.53)discard;gl_FragColor=vec4(b.rgb*shade,1.);}`
 });let blooms=new T.Points(g,m);scene.add(blooms);town.florets=null
}
function nightHarbor(){
 // Distant piers and strings of streetlights come into view as the cable car rises.
 let points=[],tone=[],size=[],phase=416;
 const n=()=>((phase=Math.imul(phase,1664525)+1013904223>>>0)/4294967296);
 function add(x,y,z,k,blue=false){
  points.push(x,y,-z);tone.push(...rgb(blue?'#bfdbf5':n()>.4?'#ffcd7f':'#ff8552'));size.push(k)
 }
 for(let j=0;j<56;j++){
  let x=-126+j*3.094;
  for(let i=0;i<96;i++){
   let z=-84+i*2.64+5.3*sin(j*.186);
   if(n()<.39||x>21&&z>91||x>5&&x<14&&z> -22&&z<156)continue;
   let Y=westY(x)+1.6+n()*5.57;
   add(x,Y,z,1.1+n()*.974,n()>.73)
  }
 }
 for(let d=0;d<7;d++)for(let i=0;i<139;i++){
  let x=-134+i*1.371,z=-61+d*33.94+6.39*cos(x*.088+d*1.77);
  if(x>38&&z>84)continue;
  add(x,westY(x)+3.62,z,2.04,d%3===0)
 }
 for(let j=0;j<5;j++){
  let z=-30+j*28.4,l=31+6*sin(j*4);
  for(let i=0;i<18;i++)add(38+i*l/18,1.92,z,1.66,j%2===0)
 }
 let g=new T.BufferGeometry();
 for(let [k,a,w] of [['position',points,3],['shade',tone,3],['diam',size,1]])g.setAttribute(k,new T.Float32BufferAttribute(a,w));
 let m=new T.Points(g,new T.ShaderMaterial({
  transparent:true,depthWrite:false,blending:T.AdditiveBlending,
  uniforms:{h:uniforms.res,t:uniforms.tm,night:uniforms.nightMix},
  vertexShader:`attribute float diam;attribute vec3 shade;uniform float t,night;uniform vec2 h;varying vec3 v;void main(){
    vec4 p=modelViewMatrix*vec4(position,1.);
    gl_Position=projectionMatrix*p;
    gl_PointSize=clamp(h.y*diam*.33/max(25.,-p.z),1.,9.);
    v=shade*night*smoothstep(14.,30.,cameraPosition.y)*(.83+.17*sin(position.x+t*1.4+position.z))*(1.-smoothstep(175.,280.,-p.z));
   }`,fragmentShader:`varying vec3 v;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(v,exp(-18.*d*d));}`
 }));m.frustumCulled=false;scene.add(m);
 updates.push(()=>m.visible=player.x< -141&&uniforms.nightMix.value>.07)
}
function drizzle(){
 let t=town,n=1700,g=new T.BufferGeometry(),p=new Float32Array(n*6);
 let map=new T.BufferAttribute(p,3);g.setAttribute('position',map);
 let lineMat=new T.LineBasicMaterial({color:0xcdd8ed,transparent:true,opacity:.16,depthWrite:false});
 let rain=new T.LineSegments(g,lineMat);rain.frustumCulled=false;rain.visible=false;scene.add(rain);
 let wet=0,last=0;
 updates.push((u,dt)=>{
  wet=lerp(t.wet??wet,+!!t.f.rain,expEase(1.5,dt));t.wet=wet;uniforms.drizzle.value=wet;
  rain.visible=wet>.05&&!opt.low;
  if(wet<.01)return;
  let x=player.x,z=player.z;lineMat.opacity=.192*wet;
  if(last<u&&!modal){last=u+1.34;filteredNoise(3.35,t.room>=0?.035:.078,3493,.08,0,'bandpass',.324);filteredNoise(3.31,.061,693,-.11,.09,'lowpass',.39)}
  if(!rain.visible)return;
  for(let i=0;i<n;i++){
   let k=i*6,X=x+((i*3.237+u*.78-x+2500)%21)-10.5,Z=z+((i*.751+u*.046-z+2500)%21)-10.5;
   let y=kHeight(X,Z)+((i*1.144-u*6.48)%10+10)%10;
   if(y<3.97&&(kInside(X,Z)>=0||artisanRoom(X,Z)))y=-42;
   if(t.self?.spread>.68&&y<kHeight(x,z)+2.13&&(x-X)**2+(z-Z)**2<.538)y=-42;
   p[k]=X;p[k+1]=y;p[k+2]=-Z;p[k+3]=X-.023;p[k+4]=y+.135+.077*(i%3);p[k+5]=-Z
  }
  map.needsUpdate=true
 })
}
function cityAtmosphere(){
 firBranches();smallWeather();
 uniforms.drizzle.value=0;
 if(town.kyo){liftCanopy();makeBlooms();drizzle()}
 else nightHarbor()
}
let streetMirror;
function renderStreetMirror(){
 const u=uniforms;
 u.wetMap.value=null;u.wetOn.value=0;
 if(!town?.kyo||town.wet<.012||opt.low||town.room>=0)return;
 let {x,z}=player;
 let upper=z>46.4&&z<78.4&&x>4.2&&x<15.6;
 if(!upper&&!(z<24.8&&x>=1&&x<=15||z>43&&z<156&&x> -24&&x< -11))return;
 if(!streetMirror)streetMirror=new T.WebGLRenderTarget(1,1);
 streetMirror.setSize(round(viewW*.469),round(viewH*.469));sea.visible=false;
 mirror.position.y=(upper?6.427:x<0?.046:.032)-camera.position.y;u.flip.value=upper?3:2;
 renderer.setRenderTarget(streetMirror);renderer.render(scene,mirror);
 u.wetMap.value=streetMirror.texture;u.wetOn.value=1
}

// Layered skirts on branches let the sun pass between the needles.
function firCrown(x,y,z,h){
 (town.needles??=[]).push([x,y,z,h]);
 let salt=x*8.13+z*.441;
 for(let j=0;j<8;j++){
  let radius=h*(.146-.015*j),height=y+h*(.193+j*.094),green=blend('#1d3c43','#355c4d',.38+.28*cos(j+salt));
  for(let b=0;b<6;b++){
   let av=tau*b/6+j*1.08+salt,d=radius*(1+.143*sin(salt+j+2.3*b)),dy=.046*h*cos(av*3.11);
   function q(a,r,H){return [x+sin(av+a)*r*d,height+h*H+dy*r,z+cos(av+a)*r*d]}
   let root=q(0,0,.143),l=q(-.4,.651,.011),r=q(.4,.71,.013),tip=q(0,1.16,-.051);
   let tone=mul(green,.94+.24*sin(av));
   face(root,l,tip,r,tone);tri(q(-.098,.33,.063),q(-.27,1.04,-.066),q(.25,.89,-.055),mul(tone,.86));
   if(!town.kyo&&j%2===1){
    let snow=blend('#adbed0','#fcf6e8',.53+.38*sin(av));
    face(q(0,0,.169),q(-.46,.618,.049),q(0,1.038,-.009),q(.428,.691,.044),snow);
    tri(q(-.46,.618,.049),q(0,1.038,-.009),q(0,1.034,-.033),mul(snow,.86));
    tri(q(.428,.691,.044),q(0,1.038,-.009),q(0,1.034,-.033),mul(snow,.71))
   }
  }
 }
}
function willowFringe(x,z){
 let root=nodeAt(scene,x,0,z);root.userData.dynamic=true;
 separate(()=>{
  for(let i=0;i<64;i++){
   let a=tau*i/64,u=.912+.96*(.5+.5*sin(i*1.73)),X=u*cos(a),Z=u*sin(a);
   let h=4.1+.673*sin(i*1.33)+.324*cos(i*.441);
   let r=[.24,2.536,0],tip=[X,h,Z],joint=[X*.636,h-.22,Z*.8];
   if(i%3===0)beam(r,joint,.024,'#513a35',4);
   beam(joint,tip,.014,'#62553e',4);
   let p=tip;
   for(let j=1;j<=9;j++){
    let t=j/9,xx=X+.221*sin(t*3.11+1.9*i),v=Z+.22*t;
    let q=[xx,h-t*(1.033+1.562*(.5+.5*sin(i*8))),v];
    let s=j%2===0?1:-1;
    tri(p,[q[0]+.021,q[1],v+.015],q,'#626840');
    let tone=['#859961','#95a35c','#54704a','#c0b768'][(j+i)%4];
    for(let m of [-1,1]){
     let leaf=[p[0]+.044*m,p[1]-.072,p[2]+.047*s];
     face(p,leaf,[p[0]+m*.121,p[1]-.226,p[2]+.131*s],[p[0]+.015*m,p[1]-.143,p[2]+.076*s],tone)
    }
    p=q
   }
  }
 },root);
 updates.push(t=>{root.visible=hypot(player.x-x,player.z-z)<48;root.rotation.z=.022*sin(t*.81+z);root.rotation.x=.016*cos(t*.72+x)})
}
function shrineDetails(){
 let wood='#432922',brass='#d4a75a';
 for(let [x,z,s] of [[22,182,-1],[28,190,1],[22,203,-1],[28,218,1],[22,225,-1]]){
  let X=x+s*1.243,Y=kHeight(x,z);cyl(X,Y,z,.065,.053,2.64,wood);
  box(X,Y+2.59,z,.285,.062,.271,brass);
  for(let a of [1.44,1.523,2.217,2.29])box(X,Y+a,z,.643,.058,.591,wood);
  box(X,Y+1.875,z,.431,.681,.411,mul('#ffa64a',1.19));
  for(let a of [-1,1])for(let b of [-1,1])box(X+.232*a,Y+1.88,z+.223*b,.042,.73,.042,wood);
  sign(X,Y+1.881,z-.22,.321,.613,'献灯','#e49546','#582d24',0,true);
  glow(X,Y+1.87,z-.28,2.83,'#ff8b36',.38)
 }
 for(let i=0;i<40;i++){
  let z=175.3+i*1.286;if(i===23||i===24)continue;
  for(let X of [22.07,27.93]){
   let y=kHeight(X,z);
   for(let k of [-1,1]){
    let x=X+k*1.354;
    cyl(x,y+.732,z,.214,.218,.034,'#463533',8);
    if(i%4===1)sign(x,y+1.43,z+.204,.138,.719,'奉納','#c74121','#30211c',PI,true);
    if(!(i%3))beam([x,y+2.98,z-.208],[x,y+3.174,z-.21],.043,'#382e29',6)
   }
  }
 }
}


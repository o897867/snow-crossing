// Cloth hangs from a fixed rod. The lower edge bends as a guest passes through it.
// The shop seal and lettering are painted onto the UVs, not on floating planes.
// A gust travels up the street. Heavy fixtures respond after the cloth has lifted.
function streetGust(t,z){
 const front=t*.726-z*.184;
 return sm((sin(front)+.23*sin(2.47*front+.8)-.41)*1.62)*(.76+.24*cos(t*2.54-z*.31))
}
function merchantCloth(q,i){
 let {x,z,s,jp,col}=q,ky=town.kyo;
 let names=ky?['若竹','花見堂','祇園','風音','初花']:['らーめん','北灯硝子','汐音','星の音','珈琲','六花'];
 let short=names[i]||jp;
 let cream=ky?i===2||i===1:i===2||i===5;
 let dye=cream?'#efdfbb':ky?['#284937','#814133','#b55142','#263c60','#9a4f32'][i]:['#8e2c26','#22454e','#313651','#692c2c','#58422a','#983345'][i];
 let text=cream?col:'#fff1cf',W=ky?2.079:2.198,H=ky?[.722,.576,.699,.788,.551][i]:[.574,.49,.63,.447,.625,.608][i],top=ky?2.561:2.544,n=short.length+1;
 let banner=tex(1024,320,(c,w,h)=>{
  c.fillStyle=dye;c.fillRect(0,0,w,h);c.strokeStyle=text;c.fillStyle=text;
  c.lineWidth=3;
  c.textAlign='center';c.textBaseline='middle';
  let cell=w/n;
  c.font='bold '+floor(min(.57*cell,.54*h))+'px "Yu Mincho","SimSun",serif';
  [...short].forEach((a,j)=>c.fillText(a,(j+1.5)*cell,161));
  c.save();c.translate(.5*cell,159);let r=cell*.264;
  for(let R of [r,r*.913]){c.beginPath();c.arc(0,0,R,0,tau);c.stroke()}
  for(let j=0;j<5+i%3;j++){
   c.rotate(tau/(5+i%3));c.beginPath();c.ellipse(0,-r*.48,r*.126,r*.31,0,0,tau);c.fill()
  }
  c.restore();c.globalAlpha=.62;c.fillRect(0,h-29,w,4);c.fillRect(0,h-21,w,2);
  c.globalAlpha=.091;for(let j=0;j<1024;j+=3)c.fillRect(j,0,1,h)
 });
 let material=shader(`
 varying vec2 uv0;varying vec3 wp;varying float gleam;
 uniform float tm,needlePush,gust;uniform vec3 needle;
 void main(){
  uv0=uv;vec3 p=position;
  float f=1.-uv.y;
  float a=uv.x*needle.z,k=floor(a);
  float phase=needle.y+k*.62;
  float ripple=sin(a*10.+f+phase*.277)*.018+.012*cos(a*21.-f*.7+tm);
  float wind=.062*sin(2.26*tm+phase+f)+.038*sin(3.31*tm-2.7*a+f);
  // Twist individual panels around the fixed rod. Shorten the projection
  // as they lift so the free ends do not stretch during the gust.
  float lift=f*f*gust*(.19+.076*sin(4.2*tm-3.6*a-3.3*f));
  p.x+=lift;
  p.y+=lift*lift*.94;
  p.z+=lift*.23*sin(tm*3.3+k);
  p.x+=needle.x*(ripple+.167*f*f*wind+f*(wind+needle.x*needlePush*max(0.,1.-abs(uv.x-.5)*1.83)));
  p.y+=f*(.017*cos(k*15.)+.029*sin(phase+2.22*tm)+.15*abs(needlePush));
  p.z+=f*(.013*cos(tm*1.102+phase));
  gleam=.89+.118*cos(a*10.+f+phase*.277)+.06*sin(a*21.-f*.7+tm)-.31*pow(uv.y,5.);
  wp=p;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
 }`,`
 uniform sampler2D cloth; varying vec2 uv0;varying vec3 wp;varying float gleam;
 void main(){
  vec3 c=texture2D(cloth,uv0).rgb*(gleam+.033*(hash(floor(uv0*650.))-.5));
  c*=mix(vec3(1.1,1.026,.943),vec3(.962,.808,.733),nightMix);
  gl_FragColor=vec4(mix(c,haze,smoothstep(6.,65.,length(wp-eye))),1.);
 }`,{side:T.DoubleSide});
 let gust={value:0},needlePush={value:0};material.uniforms={...uniforms,gust,needlePush,cloth:{value:banner},needle:{value:xyz(s,z,n)}};
 let p=[],uv=[],ind=[];
 for(let k=0;k<n;k++)for(let j=0;j<=7;j++)for(let g=0;g<=13;g++){
  let u=(k+.018+g/13*.964)/n,v=j/7,o=p.length/3;
  if(j<7&&g<13)ind.push(o,o+1,o+14,o+14,o+1,o+15);
  p.push(x+s*.487,top-(1-v)*H,-z-s*(u-.5)*W);uv.push(u,v)
 }
 let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(ind);
 let m=new T.Mesh(g,material);m.userData.dynamic=true;scene.add(m);
 updates.push((t,dt)=>{
  gust.value=streetGust(t,z);
  let d=x-player.x;needlePush.value=lerp(needlePush.value,clamp((d+.487*s)*-1.34,-.29,.29)*sm((.94-abs(d+.487*s))/.48)*sm((1.05-abs(z-player.z))/.45),expEase(11,dt))
 });
 beam([x+s*.487,top,z-W*.55],[x+s*.487,top,z+W*.55],.028,'#a37e54',9);
 for(let a of [-1,1])beam([x+s*.487,top,z+W*.492*a],[x+s*.487,2.925,z+W*.492*a],.011,'#65472b')
}
function paperLight(q,i,j){
 let {x,z,s}=q,ky=town.kyo;
 let base=x+s*(ky?.684:.618),a=z+j*(ky?1.449:1.521),Y=ky?1.963:2.044;
 let w=ky?.178:.215,H=i%2?.338:.404;
 registerLamp(base,Y,a,-.981);
 let clay=ky?(i===0?'#df5837':i===1?'#f4cf92':i===2?'#be382b':'#ffce87'):i===0?'#e33926':i===2?'#f0d197':'#ffc378';
 let ink=ky?['茶寮','版画','甘味','風鈴','初花'][i]:['拉麺','硝子','鮨','音楽','珈琲','菓子'][i];
 let root=nodeAt(scene,base,Y+.708,a);root.userData.dynamic=true;
 let map=tex(1024,512,(c,W,h)=>{
  let bg=c.createLinearGradient(0,0,0,h);
  for(let [d,C] of [[0,'#512929'],[.17,clay],[.52,blendPaint(clay,'#ffd68d',.37)],[.82,clay],[1,'#673024']])bg.addColorStop(d,C);
  function blendPaint(a,b,k){return 'rgb('+blend(a,b,k).map(x=>round(x*255))+')'}
  c.fillStyle=bg;c.fillRect(0,0,W,h);
  for(let f=0;f<h;f+=14){c.fillStyle='#3e100e65';c.fillRect(0,f,W,2);c.fillStyle='#ffe6ad5f';c.fillRect(0,f+2,W,2)}
  c.fillStyle='#382120';c.textAlign='center';c.textBaseline='middle';c.font='bold 108px "Yu Mincho","SimSun",serif';
  for(let k=0;k<3;k++)[...ink].forEach((m,l)=>c.fillText(m,(k+.5)*W/3,256+(l-(ink.length-1)/2)*114))
 });
 let pts=[];for(let n=0;n<=36;n++){let t=n/36;pts.push(new T.Vector2(w*(.54+.461*(sin(t*PI)**.54))*(1+.016*(n%2)),(t*2-1)*H-.708))}
 let shade=new T.Mesh(new T.LatheGeometry(pts,32),new T.MeshBasicMaterial({map,side:T.DoubleSide}));
 shade.rotation.y=PI/6+(s>0?0:PI);root.add(shade);
 separate(()=>{
  cyl(0,-.708-H-.024,0,w*.571,w*.57,.049,'#32282a',15);cyl(0,-.708+H-.015,0,w*.61,w*.58,.062,'#302628',15);
  beam([0,H-.681,0],[0,0,0],.009,'#6e5339');
  if(ky){beam([0,-.734-H,0],[0,-.819-H,0],.008,'#974329');cyl(0,-.907-H,0,.023,.011,.096,'#b6492f')}
 },root);
 beam([x+s*.139,Y+.716,a],[base+s*.131,Y+.716,a],.031,inkWood,8);
 let bloom=glow(0,-.699,0,1.72,clay,.291,false,root);
 let angle=0,velocity=0;
 updates.push((t,dt)=>{
  let force=streetGust(t,a);
  for(let time=dt;time>0;time-=1/90){
   let step=min(1/90,time);
   velocity+=step*(1.61*force-14.2*angle-1.84*velocity);
   angle+=velocity*step
  }
  root.visible=hypot(player.x-x,player.z-z)<43;
  root.rotation.x=.028*sin(t*2.11+z+j)+.018*cos(t*1.91+x);root.rotation.z=angle+.041*cos(t*1.63+a)+.019*sin(t*2.3+z);
  bloom.material.opacity=.163+uniforms.nightMix.value*.23+.008*sin(t*7+x);shade.material.color.setRGB(1.01,.899+.059*uniforms.day.value,.814)
 })
}


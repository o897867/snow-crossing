// One planar reflection for the visible row of display windows. The off-axis near
// plane removes the interior behind the glass. Reproject the last capture so
// looking around remains smooth even between reflection updates.
let glassView,glassTarget,glassUniforms;
function glazing(){
 return glassUniforms??={
  paneScene:{value:null},paneClip:{value:new T.Matrix4()},
  paneLocation:{value:new T.Vector2(0,0)}
 }
}
function reflectWindows(t){
 const u=glazing(),on=u.paneLocation.value;
 on.y=0;
 if(!town||!town.glassMeshes||opt.low||town.room>=0||town.ride||!town.sashes||camera.position.y>3.2)return;
 const pos=camera.position,ray=camera.getWorldDirection(xyz());
 let distance=7.3,q;
 for(let a of town.sashes){
  let dx=a.x-pos.x,dz=-a.z-pos.z,l=hypot(dx,dz);
  if(-dx*a.s<.203||l>=distance||(dx*ray.x+dz*ray.z)<l*.283-.72)continue;
  q=a;distance=l
 }
 if(!q)return;
 if(!glassTarget){glassTarget=new T.WebGLRenderTarget(1,1);glassView=camera.clone()}
 on.set(q.x,sm((7.3-distance)/2.55)*sm((-ray.x*q.s+.12)/.54));
 if(on.y<.005)return;
 let w=round(viewW*.375),h=round(viewH*.375);
 if(town.lastGlass?.x===q.x&&t>=town.lastGlass.time&&t-town.lastGlass.time<.071&&pos.distanceToSquared(town.lastGlass.eye)<.012&&ray.dot(town.lastGlass.ray)>.996&&w===glassTarget.width&&h===glassTarget.height)return;
 glassTarget.setSize(w,h);
 let c=glassView.copy(camera);
 c.position.x=2*q.x-pos.x;
 c.rotation.set(camera.rotation.x,-camera.rotation.y,-camera.rotation.z,'YXZ');
 c.updateMatrixWorld();
 let pl=new T.Plane(xyz(q.s,0,0),-q.x*q.s-.119).applyMatrix4(c.matrixWorldInverse);
 let n=pl.normal,clip=new T.Vector4(n.x,n.y,n.z,pl.constant);
 let P=c.projectionMatrix,e=P.elements;
 let corner=new T.Vector4((Math.sign(n.x)+e[8])/e[0],(Math.sign(n.y)+e[9])/e[5],-1,(1+e[10])/e[14]);
 let denom=clip.dot(corner);if(denom<.005){on.y=0;return}
 clip.multiplyScalar(2/denom);e[2]=clip.x;e[6]=clip.y;e[10]=clip.z+1;e[14]=clip.w;
 c.projectionMatrixInverse.copy(P).invert();
 u.paneClip.value.multiplyMatrices(P,c.matrixWorldInverse);
 // Explicit exclusions also keep the framebuffer out of its own sampler chain.
 let removed=[];
 for(let m of town.glassMeshes)if(m.visible){m.visible=false;removed.push(m)}
 if(town.self?.group.visible){removed.push(town.self.group);town.self.group.visible=false}
 uniforms.flip.value=-1;
 try{
  renderer.setRenderTarget(glassTarget);renderer.render(scene,c);
  u.paneScene.value=glassTarget.texture;
  town.lastGlass={x:q.x,eye:pos.clone(),time:t,ray}
 }finally{
  uniforms.flip.value=0;renderer.setRenderTarget(null);
  for(let m of removed)m.visible=true
 }
}
const glassSheen=`
 if(paneLocation.y>.002&&abs(point.x-paneLocation.x)<.093){
   vec4 v=paneClip*vec4(point,1.);
   vec2 uv=v.xy/max(v.w,.001)*.5+.5;
   vec2 l=min(uv,1.-uv);
   float fade=smoothstep(.0,.075,min(l.x,l.y));
   vec2 flow=vec2(rag-.5,g-.1)*vec2(.006,.009);
   vec3 mirror=texture2D(paneScene,uv+flow).rgb;
   float light=dot(mirror,vec3(.231,.67,.099));
   float f=fade*paneLocation.y;
   ref=mix(ref,mirror*vec3(.937,1.025,1.069),.94*f);
   sheen+=f*(.103+.258*light+.123*pow(1.-abs(view.x),2.));
 }`;
const winterLight=`
 if(harbor>.5&&eye.x< -102.&&ray.x>.25){
  float theta=atan(ray.z,ray.x);
  float line=.042+.0016*sin(theta*3.);
  float range=smoothstep(4.,12.,eye.y)*smoothstep(.31,.71,ray.x);
  float ridge=.044+.013*sin(theta*14.1)+.022*noise(vec2(theta*42.,2.6))+.011*noise(vec2(theta*147.,.4));
  vec3 mountain=mix(haze,zen,.516-.21*smoothstep(ridge-.016,ridge,ray.y+.012*noise(vec2(theta*187.,ray.y*156.))));
  c=mix(c,mountain,range*smoothstep(.039,.045,ray.y)*(1.-smoothstep(ridge-.003,ridge,ray.y)));
  float path=smoothstep(-.092,-.018,ray.y)*(1.-smoothstep(line-.004,line+.004,ray.y));
  float glint=noise(vec2(theta*221.,ray.y*1150.+tm*1.02));
  vec3 bay=mix(ocean,mix(zen,haze,.49),.26+.58*smoothstep(-.04,.04,ray.y));
  bay+=.079*(glint-.5);
  bay+=sun*(.033+.309*smoothstep(.54,.963,glint))*pow(max(0.,cos(theta-.113)),64.);
  c=mix(c,bay,path*range);
  for(int i=0;i<3;i++){
    float u=float(i),scale=1.+u*.4;
    vec2 s=vec2(theta+.139-.156*u+.026*sin(tm*.02+u*3.),ray.y+.011-u*.014+.008*sin(u*4.)+.00034*sin(tm*.53+u))*scale;
    float b=abs(s.x),y=s.y;
    float hull=step(b,.045+.73*y)*step(-.003,y)*step(y,.004+2.11*b*b);
    float deck=step(abs(s.x+.014),.016)*step(.0045,y)*step(y,.012)+step(abs(s.x+.018),.007)*step(.012,y)*step(y,.017);
    deck+=step(abs(s.x-.017),.018)*step(.004,y)*step(y,.008);
    deck*=1.-step(.009,y)*step(y,.0108)*step(.28,fract(s.x*373.));
    deck=clamp(deck,0.,1.);
    float mast=step(abs(s.x-.025),.00089)*step(y,.022)*step(0.,y);
    mast+=step(abs(s.x+.022),.001)*step(.015,y)*step(y,.024);
    mast+=step(abs(s.x-.018),.007)*step(abs(y-.018),.00078);
    mast+=step(abs(y+.69*s.x-.029),.00064)*step(.01,s.x)*step(s.x,.031);
    c=mix(c,mix(haze,vec3(.13,.173,.214),.71),min(1.,mast+hull)*range);
    c=mix(c,mix(haze,vec3(.93,.88,.79),.661-.52*nightMix),deck*range);
  }
 }
`;
const pavement=`
 if(harbor>.1&&dist<43.){
  vec3 N=normalize(cross(dFdx(wp),dFdy(wp)));
  vec2 pt=vec2(wp.x,-wp.z);
  float z=pt.y,x=pt.x,local=1.-smoothstep(19.,42.,dist);
  bool port=harbor>.5;
  if(abs(N.y)>.89){
   vec4 grain=texture2D(weave,pt*.563);
   float slopeHeight=11.88*clamp((-x-101.)/54.,0.,1.);
   if(port&&x< -77.&&x> -155.&&abs(z-84.)<3.986&&abs(wp.y-slopeHeight)<.053){
    float u=abs(84.-z+.127*sin(.217*x)+.035*cos(.74*x));
    float tread=abs(abs(u-1.841)-.792);
    float wheel=1.-smoothstep(.064,.423,tread+.16*(grain.r-.5));
    float plough=smoothstep(2.69,3.857,u+grain.b*.422);
    float frost=smoothstep(.322,.761,grain.r+.192*grain.b+.079*sin(x*.448)-.39*wheel);
    vec3 rime=mix(vec3(.438,.473,.552),vec3(.874,.913,.971),plough)*mix(vec3(1.),vec3(.364,.447,.611),nightMix);
    float bloom=pow(max(0.,dot(reflect(normalize(wp-eye),N),dir)),28.);
    c=mix(c,rime*(.803+.284*grain.b),local*(.26*frost+.679*plough));
    c+=sun*bloom*wheel*.31;
    c*=1.-local*wheel*(.157+.076*grain.b);
   }
   if(port&&wp.y<.05&&wp.y>-.012&&x> -3.56&&x<3.15&&z> -9.&&z<84.){
    float edge=smoothstep(1.28,3.13,abs(x+.137)+.58*(grain.b-.45));
    float carved=texture2D(weave,pt*vec2(.155,.108)).r;
    float ice=smoothstep(.27,.651,carved+.23*grain.b-.26*edge);
    float glint=pow(max(0.,dot(reflect(normalize(wp-eye),N),dir)),52.);
    c*=1.-local*(.142*ice+.089*(grain.b-.48));
    c+=local*(.078*glint+.012*grain.g)*ice*sun;
    c=mix(c,mix(vec3(.862,.898,.941),vec3(.172,.264,.455),nightMix),.263*edge*grain.r*local);
   }
   bool bank=x> -21.1&&x< -13.02&&z>46.&&z<156.&&wp.y<.06&&wp.y>-.05;
   bool lane=x>4.26&&x<11.61&&z> -11.&&z<23.&&wp.y<.06||x>5.84&&x<14.3&&z>46.9&&z<77.6&&abs(wp.y-3.2)<.043;
   if(!port&&(bank||lane)){
    float wet=smoothstep(.26,.693,grain.r+.33*grain.b);
    float w=drizzle*(.312+.681*wet);
    vec3 normal=normalize(N+vec3(grain.a-.5,0.,grain.b-.5)*.061);
    vec3 view=normalize(wp-eye);
    float spec=pow(max(0.,dot(reflect(view,normal),dir)),62.);
    c*=1.-.198*w;
    c+=.18*local*spec*(.27+w)*sun;
    if(bank){
     float glimmer=length(vec2(abs(x+19.88)*1.2,mod(z+1.58,10.)-5.));
     c+=vec3(.662,.278,.096)*(.12+nightMix)*exp(-1.34*glimmer);
     c*=1.-.13*exp(-.861*abs(x+20.33));
    }
   }
  }
  if(abs(N.y)<.41&&wp.y>.14&&wp.y<8.4){
   float side=abs(N.x)>.72?z:x;
   vec4 grain=texture2D(weave,vec2(side*.445,wp.y*.264));
   float pale=smoothstep(.692,1.248,shade.r);
   float warmth=smoothstep(.156,.374,shade.r-shade.b);
   vec3 R=reflect(normalize(wp-eye),N);
   float glint=pow(1.-abs(dot(N,normalize(wp-eye))),4.);
   // Vertical damp staining beneath the eaves and a cool grazing reflection.
   float base=exp(-wp.y*3.596)*(1.-smoothstep(.34,.674,grain.r));
   float water=smoothstep(.21,.43,grain.r)*smoothstep(.422,.697,grain.g);
   c*=1.-local*(.273*base+drizzle*.152*water)*(1.-pale);
   c+=mix(hor,zen,.73)*glint*local*(.042+.143*drizzle)*water;
   if(wp.y>1.12){
    float lamp=warmth*pale;
    float dim=.92+.063*cos(side*3.872)+.11*grain.b;
    vec3 sheen=mix(hor,zen,smoothstep(.0,.79,R.y));
    c=mix(c,c*dim+sheen*glint*.28,lamp*local);
   }
  }
 }
`;


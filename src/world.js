const T=THREE,PI=Math.PI,tau=PI*2,{abs,sin,cos,pow,min,max,sqrt,floor,round,atan2,hypot}=Math;
const clamp=(x,a=0,b=1)=>max(a,min(x,b)),lerp=(a,b,t)=>a+(b-a)*t,sm=t=>(t=clamp(t),t*t*(3-2*t)),v=(x,y,s)=>new T.Vector3(x,y,-s),rgb=c=>typeof c=='string'?colors[c]??=(c.slice(1).match(/../g).map(x=>parseInt(x,16)/255)):c,mul=(a,n)=>rgb(a).map(x=>x*n),blend=(a,b,n)=>rgb(a).map((x,i)=>lerp(x,rgb(b)[i],n)),colors={};
let seed=1;function rand(){seed=(seed*1664525+1013904223)>>>0;return seed/4294967296}
const range=(a,b)=>lerp(a,b,rand()),pick=a=>a[floor(rand()*a.length)];
let renderer,camera,scene,mirror,post,flatCam,out,rt,uniforms,sky,sea,paint,geo,mat,G,index=0,D,P,light,snow,night,waterY,glows,steam,steps,folds,objects,updates,texes,particles,bridgeGroup,crane,goal,unit,viewW,viewH;
T.ColorManagement.enabled=false;
let shadeMap,lightCam,depthMaterial;
function bake(){
 if(!shadeMap){
 shadeMap=new T.WebGLRenderTarget(2048,2048);
 shadeMap.depthTexture=new T.DepthTexture(2048,2048);
 lightCam=new T.OrthographicCamera(-42,42,42,-42,1,162);
 depthMaterial=new T.MeshBasicMaterial({side:T.DoubleSide});
 }
 let hidden=[];scene.traverse(o=>{if(o.visible&&(o.isSprite||o.isPoints||o===sky||o===sea||o.material?.transparent||o===crane||o.userData.dynamic||steps.some(s=>s.m===o)||folds.includes(o))){o.visible=false;hidden.push(o)}});
 Object.assign(lightCam,{left:town?-104:-42,right:town?104:42,top:town?104:42,bottom:town?-104:-42,far:town?360:162});lightCam.updateProjectionMatrix();
 if(town&&!town.kyo){Object.assign(lightCam,{left:-161,right:161,top:148,bottom:-148,far:464});lightCam.updateProjectionMatrix();lightCam.position.set(26,200,-144);lightCam.lookAt(-80,0,-64)}else if(town){lightCam.position.set(87,145,-120);lightCam.lookAt(-3,0,-62)}else{lightCam.position.set(38,53,-42);lightCam.lookAt(0,0,-17)}lightCam.updateMatrixWorld();
 uniforms.shadowVP.value=new T.Matrix4().multiplyMatrices(lightCam.projectionMatrix,lightCam.matrixWorldInverse);
 scene.overrideMaterial=depthMaterial;
 renderer.setRenderTarget(shadeMap);renderer.render(scene,lightCam);renderer.setRenderTarget(null);
 scene.overrideMaterial=null;for(let o of hidden)o.visible=true;
 uniforms.occlusion.value=shadeMap.depthTexture
}
function init3D(){
 renderer=new T.WebGLRenderer({canvas:$('#world'),antialias:false,alpha:false,powerPreference:'high-performance',preserveDrawingBuffer:true});
 renderer.outputColorSpace=T.LinearSRGBColorSpace;
 camera=new T.PerspectiveCamera(62,1,.045,280);mirror=camera.clone();
 rt=new T.WebGLRenderTarget(400,200);out=new T.WebGLRenderTarget(800,400,{samples:2});
 out.depthTexture=new T.DepthTexture(800,400);
 uniforms={rainField:{value:null},rainOrigin:{value:new T.Vector2()},heelMap:{value:null},snowOrigin:{value:new T.Vector2()},westLight:cloudPlates[0],highLight:cloudPlates[1],violetLight:cloudPlates[2],rainLight:cloudPlates[3],surveyOn:{value:0},surveyMap:{value:null},developed:{value:null},eyeStop:{value:null},useFilm:{value:0},focusRead:{value:null},probing:{value:0},anchor:{value:new T.Vector2()},footprint:{value:.04},airLight:{value:new T.Vector4()},eyeAxes:{value:new T.Matrix3()},lensShift:{value:new T.Vector2()},lightsNear:{value:Array.from({length:4},()=>new T.Vector4())},lanterns:{value:0},previousFrame:{value:null},dissolve:{value:0},optics:{value:new T.Vector2()},fowl:{value:[new T.Vector4(),new T.Vector4()]},wake:{value:new T.Vector4()},castMap:{value:null},castVP:{value:new T.Matrix4()},castStrength:{value:0},starScreen:{value:new T.Vector3()},weave:{value:fibres()},zBuffer:{value:out.depthTexture},persp:{value:new T.Vector2()},detailed:{value:1},treadL:{value:xyz(0,1000)},treadR:{value:xyz(0,1000)},drizzle:{value:0},wetMap:{value:null},wetOn:{value:0},nightMix:{value:0},lampPos:{value:new T.Vector3()},lampTint:{value:new T.Vector3()},held:{value:0},harbor:{value:0},roof:{value:0},playerEye:{value:new T.Vector3()},cut:{value:0},iris:{value:0},entering:{value:0},occlusion:{value:null},shadowVP:{value:null},tm:{value:0},res:{value:new T.Vector2()},eye:{value:new T.Vector3()},brush:{value:0},haze:{value:null},zen:{value:null},hor:{value:null},ocean:{value:null},sun:{value:null},dir:{value:null},day:{value:0},lake:{value:-1},flip:{value:0},fogD:{value:0},ref:{value:rt.texture},tex:{value:out.texture}};
 resetPool();
 post=new T.Scene();flatCam=new T.OrthographicCamera(-1,1,1,-1,0,1);
 paint=shader(`varying vec2 uv0;void main(){uv0=uv;gl_Position=vec4(position.xy,0.,1.);}`,`
 uniform sampler2D previousFrame;uniform float dissolve;
 varying vec2 uv0;uniform vec2 optics;uniform sampler2D zBuffer;uniform vec3 starScreen;uniform vec2 persp;uniform float detailed;
 ${contactPass}
 ${litMist}
 ${depthCode}
 ${filmLight}
 uniform sampler2D focusRead;uniform float probing;
 void main(){
 vec2 uv=uv0,px=1./res;
 float n=hash(gl_FragCoord.xy)-.5;
 vec3 col=texture2D(tex,uv).rgb;
 if(iris>0.001){
   vec2 delta=uv-.5;
   float spread=iris*(1.-iris)*.45;
   vec3 rays=vec3(0.);
   for(int i=0;i<7;i++)rays+=texture2D(tex,uv+delta*float(i)*spread*.16).rgb;
   col=mix(col,rays/7.,.76);
 }
 
 if(brush>.005){
   vec2 p=uv*res*.75;
   float a=noise(p*.014)*4.+.5;
   vec2 b=vec2(cos(a),sin(a)),t=vec2(-b.y,b.x);
   vec2 m=vec2(dot(p,b)*.21,dot(p,t)*.52);
   float ink=noise(m)-.5;
   vec2 u=uv+px*(b*(noise(m*.45)*3.-1.5)+t*ink*2.);
   vec3 c=texture2D(tex,u).rgb;
   vec3 avg=vec3(0.);float sum=0.;
   for(int i=-3;i<=3;i++){
     vec3 x=texture2D(tex,u+b*px*float(i)*1.35).rgb;
     float w=1./(1.+dot(x-c,x-c)*14.);
     avg+=x*w;sum+=w;
   }
   c=mix(c,avg/sum,.72);
   c+=.011*sin(c*65.)+ink*.066+(noise(p*vec2(.22,.6))-.5)*.029;
   col=mix(col,c,brush);
 }
 if(useFilm<.5){
 vec3 bloom=vec3(0.);
 for(int i=0;i<8;i++){
   vec2 d=vec2(cos(float(i)*.7854),sin(float(i)*.7854));
   bloom+=max(texture2D(tex,uv+px*d*5.).rgb-.74,0.)+max(texture2D(tex,uv+px*d*13.).rgb-.81,0.);
 }
 col+=bloom*.032;
 }
 if(harbor>.1){
  if(detailed>.5){
   float z=linearZ(uv);
   if(z<29.&&z>.079)col*=mix(1.,proximity(uv,z),.87*(1.-smoothstep(13.,29.,z)));
   // Reciprocal depth keeps an out-of-focus background soft during a rack.
   // Avoid pulling a near silhouette into a far sample at the edge of a frame.
   if(optics.y>.001){
    vec3 lensData=probing>.5?texture2D(focusRead,vec2(.5)).rgb:vec3(storeMetres(optics.x),optics.y);
    float plane=probing>.5?focalMetres(lensData.xy):optics.x;
    if(plane<=0.)plane=clamp(linearZ(vec2(.5)),.68,50.);
    float coc=abs(1./max(.36,z)-1./max(.12,plane));
    float spread=smoothstep(.023,.646,coc)*lensData.z;
    if(spread>.025){
     vec3 lensSum=col*1.35;
     float mass=1.35;
     for(int j=0;j<14;j++){
      float idx=float(j)+.5;
      float a=idx*2.39996;
      vec2 sampleAt=uv+px*res.y*.0098*spread*sqrt(idx/14.)*vec2(cos(a),sin(a));
      float d=linearZ(sampleAt);
      float w=smoothstep(.45,.92,d/z);
      // Preserve the near silhouette when blurring the background and avoid
      // drawing a bright background into dark railings or hair.
      if(probing>.5)w*=1.-smoothstep(1.11,1.68,d/z);
      vec3 c=texture2D(tex,sampleAt).rgb;
      w*=1.+smoothstep(.71,.93,max(c.r,max(c.g,c.b)))*1.55;
      mass+=w;lensSum+=c*w;
     }
     col=mix(col,lensSum/mass,smoothstep(.025,.34,spread));
    }
   }
   col+=scatter(uv,z);
   if(starScreen.z>.0){
     vec2 toStar=starScreen.xy-uv;
     float d=length(toStar*vec2(res.x/res.y,1.));
     if(d<.72){
      float shaft=0.,screen=.0;
      float slide=hash(floor(gl_FragCoord.xy))-.5;
      for(int k=0;k<12;k++){
       float t=(float(k)+.5+slide)/12.;
       vec2 at=uv+toStar*t*.956;
       float a=smoothstep(.9976,.99989,texture2D(zBuffer,at).x);
       shaft+=a*(.718-.438*t);
       screen+=a*t;
      }
      float flare=starScreen.z*pow(1.-d/.72,2.);
      col+=vec3(1.,.639,.308)*flare*(.0193*shaft+.0061*screen);
     }
   }
  }
  if(useFilm>.5)col=expose(col,uv);
  float value=dot(col,vec3(.25,.64,.11));
  vec3 dusk=vec3(.035,.027,.011)*value*day+vec3(-.013,.005,.032)*(1.-value)*nightMix;
  vec3 ambient=vec3(.017,.027,.043)*(1.-smoothstep(.063,.434,value))*(1.-.447*nightMix);
  float sunset=1.-smoothstep(.56,.91,day);
  vec3 highlight=vec3(.036,.012,-.012)*smoothstep(.48,.98,value)*sunset*(1.-nightMix);
  col=col*(.937+.083*smoothstep(.154,.79,value))+.74*dusk+ambient+highlight;
  col=mix(vec3(value),col,.922+.043*nightMix);
  if(detailed>.5)col=printStreet(col,value);
  vec3 white=max(col-.762,0.);
  col=min(col,vec3(.762))+white/(1.+white*2.97);
  col=mix(col,col*(1.043-.14*pow(length(uv-.5),2.)),.74);
 }
 
 col=mix(vec3(dot(col,vec3(.25,.63,.12))),col,1.042);
 col=col*(1.08-.30*pow(length(uv-.5),2.))-.017+n*(harbor>.1?.006:.013);
 ${daylightPrint}
 if(iris>0.){
  vec2 k=vec2(res.x/res.y,1.);
  float r=length((uv-.5)*k)/length(.5*k);
  float corr=.01*noise(uv*26.)+.02*n;
  float t=mix(r,1.-r,entering)+corr;
  float h=1.48*iris-.233;
  col+=vec3(.72,.39,.088)*exp(-abs(h-t)*13.)*min(iris*5.,1.);
  col=mix(col,vec3(1.,.959,.863)+.018*n,smoothstep(t-.21,t+.19,h));
 }
 if(dissolve>0.)col=mix(col,texture2D(previousFrame,uv0).rgb,dissolve);
 gl_FragColor=vec4(col,1.);
 }`);
 post.add(new T.Mesh(new T.PlaneGeometry(2,2),paint));size3D()
}
function size3D(){
 if(!renderer)return;
 let w=innerWidth,h=innerHeight,d=min(devicePixelRatio||1,1.5,(opt.low?2100:2560)/w,1440/h)*(opt.low?.68:1);
 viewW=round(w*d);viewH=round(h*d);
 camera.aspect=w/h;camera.fov=w/h<1?76:62;camera.updateProjectionMatrix();
 renderer.setSize(viewW,viewH,false);out.setSize(viewW,viewH);rt.setSize(round(viewW*.52),round(viewH*.52));uniforms.res.value.set(viewW,viewH);
}
function shader(vert,frag,opts={}){
 return new T.ShaderMaterial({uniforms,vertexShader:vert,fragmentShader:`
 uniform sampler2D weave;uniform vec3 treadL,treadR;uniform float drizzle,wetOn;uniform sampler2D wetMap;uniform vec3 lampPos,lampTint;uniform float nightMix,tm,day,harbor,held,brush,lake,flip,fogD,iris,entering,cut,roof;uniform vec3 playerEye;
 uniform vec2 res;uniform vec3 zen,hor,sun,haze,ocean,eye,dir;uniform sampler2D ref,tex;
 float hash(vec2 p){vec3 p3=fract(vec3(p.xyx)*.1031);p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);}
 float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+1.),f.x),f.y);}
 `+frag,...opts})
}
function environment(){
 const cv=c=>new T.Vector3(...rgb(c));
 let pos=index===0?[.39,.32,-1]:[.34*sin(index*1.7+.4),[.21,.37,.19,.55,.31,.32,.44,.21,.23,.48,.35,.19,.13,.55,.31,.4][index],-1];
 Object.entries({zen:cv(P[0]),hor:cv(P[1]),haze:cv(P[2]),ocean:cv(P[3]),sun:cv(P[6]),dir:new T.Vector3(...pos).normalize(),day:light,lake:waterY,fogD:index===9?.045:([2,4,8].includes(index)?.023:.014)}).forEach(([key,val])=>uniforms[key].value=val);
 scene.fog=new T.FogExp2(new T.Color(...rgb(P[2])),uniforms.fogD.value);
 const worldV=`varying vec3 wp;void main(){wp=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}`;
 sky=new T.Mesh(new T.SphereGeometry(201,42,22),shader(worldV,`
 ${celestial}
 varying vec3 wp;
 void main(){
  vec3 ray=normalize(wp-cameraPosition);
  float y=max(ray.y,0.),s=length(dir-ray);
  vec3 c=mix(hor,zen,pow(smoothstep(-.04,.63,y),.46));
  vec2 uv=ray.xz/(y+.12)*vec2(1.8,3.)+vec2(tm*.006,12.);
  float n=(.56*noise(uv)+.26*noise(uv*2.5)+.12*noise(uv*6.)+.06*noise(uv*15.));
  float clouds=smoothstep(.51,.69,n)*smoothstep(.0,.13,y);
  c=mix(c,mix(hor,vec3(.96,.95,1.),day*.61),clouds*.57);
  if(surveyOn>.5)c=weatherSky(ray,c,y,s);
  vec2 stars=ray.xz/(.6+y)*570.;
  c+=step(.997,hash(floor(stars)))*smoothstep(.48,.0,length(fract(stars)-.5))*.9*smoothstep(.10,.33,y)*(1.-day);
  float r=harbor>.1?.046:day<.65?.085:.061;
  if(harbor>.5){
   float az=atan(ray.x,ray.z),l=noise(vec2(az*2.4,tm*.044));
   float ribbon=.33+.077*sin(az*4.+tm*.15)+.135*l;
   float light=exp(-abs(y-ribbon)*(y<ribbon?34.:9.))*(.25+noise(vec2(az*132.+tm,y*2.3)));
   c+=nightMix*light*vec3(.009,.037,.041);
   c+=nightMix*pow(max(0.,1.-abs(y-ribbon-.058)*4.5),3.)*vec3(.014,.008,.024);
   r=mix(.043,.026,nightMix);
  }
  if(harbor>.1){
   float az=atan(ray.x,ray.z);
   float cloudBank=noise(vec2(az*5.4+tm*.012,y*32.-tm*.008))*.63+noise(vec2(az*14.,y*52.+tm*.02))*.37;
   vec3 peach=mix(vec3(1.,.716,.49),hor,.44);
   c=mix(c,mix(peach,zen,nightMix),.27*smoothstep(.48,.74,cloudBank)*(1.-smoothstep(.21,.61,y)));
   c+=sun*(.21*exp(-s*4.)+.39*exp(-s*20.));
  }else c+=sun*(.32*exp(-s*5.)+.31*exp(-s*16.));
  if(surveyOn>.5)r=mix(.009,.014,nightMix);
  c=mix(c,sun*(1.07-.085*noise(ray.xy*105.)),(1.-smoothstep(r-.002,r,s))*(1.-.89*drizzle));
  c=mix(haze,c,smoothstep(-.13,.04,ray.y));
  if(harbor>.1){
   float azimuth=atan(ray.x,ray.z);
   for(int i=0;i<3;i++){
    float t=float(i);
    float hi=.026+.031*t+.029*cos(azimuth*5.+t*6.2)+.033*noise(vec2(azimuth*18.+t*6.,1.))+.009*noise(vec2(azimuth*151.,t));
    vec3 ridge=mix(zen,haze,.44+.185*t);
    c=mix(c,ridge,(1.-smoothstep(hi-.002,hi,ray.y))*(1.-smoothstep(hi-.051,hi,ray.y)*.29)*.818);
   }
   c=mix(c,mix(haze,zen,.35+.192*n),drizzle*.446);
  }
  ${winterLight}
  gl_FragColor=vec4(c,1.);
 }`,{side:T.BackSide,depthWrite:false}));
 sky.renderOrder=-4;scene.add(sky);
 sea=new T.Mesh(new T.PlaneGeometry(540,540),shader(worldV,`
 uniform vec4 wake,fowl[2];
 varying vec3 wp;
 void main(){
 vec2 uv=gl_FragCoord.xy/res;
 vec2 p=wp.xz;
 float dist=length(wp-eye);
 vec2 u=p*2.;
 float ripple=noise(u+vec2(tm*.25,tm*.54))*.44+noise(p*5.-vec2(tm*.45,tm*.42))*.38+noise(p*13.+vec2(tm*.5,tm))*.18;
 float k=(ripple-.5);
 vec2 q=vec2(uv.x,1.-uv.y)+vec2(k*.013,k*.094)*min(1.,15./dist);
 vec3 rc=texture2D(ref,clamp(q,.002,.998)).rgb;
 vec3 water=mix(ocean,rc,.54+.32*smoothstep(2.,20.,dist));
 water+=k*.096+smoothstep(.76,.86,ripple)*vec3(.73,.80,.87)*.45;
 float star=pow(max(dot(normalize((wp-eye).xz),normalize(dir.xz)),0.),110.);
 water+=star*sun*(.06+smoothstep(.64,.79,ripple)*.44)*smoothstep(5.,28.,dist);
 if(harbor>.1){
  vec2 flow=p*vec2(1.21,2.83);
  float wave=.62*noise(flow+vec2(tm*.18,-tm*.47))+.38*noise(flow*vec2(1.9,2.17)+tm*.61);
  float k2=.35*k+.65*(wave-.5);
  float foam=0.;
  if(harbor>.5 && dist<40.){
   vec2 off=vec2(wp.x,-wp.z)-wake.xy;
   float back=-dot(off,wake.zw);
   float side=abs(dot(off,vec2(wake.w,-wake.z)));
   float crest=side-.52-.25*back;
   float wakeMask=smoothstep(-1.2,1.2,back)*(1.-smoothstep(2.,9.,back))*exp(-abs(crest)*2.4);
   float ridges=sin(crest*21.+1.6*wave-.9*tm);
   k2+=wakeMask*ridges*.28;
   foam=wakeMask*(.11+.16*ridges)*(.5+.64*wave);
  }
  if(harbor<.5 && dist<29. && wp.x< -5. && wp.x> -13. && wp.z< -51. && wp.z> -73.){
   for(int j=0;j<2;j++){
    vec4 duck=fowl[j];
    vec2 off=vec2(wp.x,-wp.z)-duck.xy;
    float trail=-dot(off,duck.zw);
    float side=abs(dot(off,vec2(duck.w,-duck.z)));
    float rings=length(off)*35.-tm*7.;
    float wake=sin((side-.36*trail)*32.+tm*2.)*smoothstep(-.1,.26,trail)*exp(-abs(side-.13-.36*trail)*6.-.83*abs(trail));
    float dip=sin(rings)*exp(-length(off)*2.4);
    k2+=.43*(wake+dip);
    foam+=.21*max(0.,wake+dip);
   }
  }
  vec2 ruv=vec2(uv.x,1.-uv.y)+vec2(.008*k,k2*.067)*min(1.,16./dist);
  vec3 base=texture2D(ref,clamp(ruv,.001,.999)).rgb;
  vec3 gleam=vec3(0.);
  for(int i=-2;i<=2;i++){
    vec3 tap=texture2D(ref,clamp(ruv+vec2(k*.003,float(i)*.018),.001,.999)).rgb;
    gleam+=max(vec3(0.),tap-.51)*.18;
  }
  float glint=smoothstep(.44,.72,wave);
  water=mix(ocean*.68,base,.59+.31*smoothstep(2.,16.,dist));
  water+=foam*vec3(.63,.77,.88);
  water+=gleam*vec3(1.,.89,.76)*(.24+glint)+.071*k;
  water+=star*sun*(.04+glint*.29)*smoothstep(5.,28.,dist);
  if(harbor>.5&&wp.x>3.&&wp.x<13.35&&-wp.z>46.&&-wp.z<83.){
   float gate=exp(-abs(mod(-wp.z-48.98+.28*k,8.28)-4.14)*1.38);
   water+=vec3(.54,.259,.051)*glint*gate*exp(-abs(wp.x-11.)*.27);
  }
 }
 gl_FragColor=vec4(mix(water,haze,smoothstep(17.,112.,dist)),1.);
 }`,{side:T.DoubleSide}));
 sea.rotation.x=-PI/2;sea.position.set(0,waterY,-16);scene.add(sea);
 mat=shader(`attribute vec3 tint;attribute float finishId; varying float surfaceId;varying vec3 shade,wp;void main(){surfaceId=finishId;shade=tint;wp=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}`,`
 varying vec3 shade,wp;varying float surfaceId;
 ${streetBounce}
 ${lampCast}
 uniform sampler2D occlusion;uniform mat4 shadowVP;
 ${foundShade}
 ${materialScan}
 void main(){
 if(held>.5){gl_FragColor=vec4(shade*vec3(1.067,1.016,.976),1.);return;}
 if(flip>.5&&wp.y<lake-.01)discard; if(flip>1.5&&wp.y<(flip>2.5?3.254:.053))discard;
 if(roof>.5&&abs(wp.x)<3.49&&wp.y>3.53&&wp.z<9.&&wp.z>-46.)discard;
 if(cut>.003&&flip<.5){
  vec3 ray=playerEye-cameraPosition;
  float k=dot(wp-cameraPosition,ray)/max(.0001,dot(ray,ray));
  if(k<.94&&wp.y>playerEye.y-1.18&&(length(wp.xz-playerEye.xz)>.74||wp.y>playerEye.y+.88)){
   float d=length(wp-cameraPosition-ray*k);
   float w=mix(.7,2.85,cut)*mix(1.,.45,k);
   if(d<w*(.84+hash(floor(gl_FragCoord.xy*.75))*.16))discard;
   if(cameraPosition.y>playerEye.y+4.&&wp.y>playerEye.y+1.36&&k<.66)discard;
  }
 }
 float dist=length(wp-cameraPosition);
 vec2 uv=(wp.xz+wp.y*vec2(.48,.89));
 float n=(noise(uv*4.)-.5)*.052+(noise(uv*32.)-.5)*.043;
 vec3 c=shade+n*min(1.,10./dist);
 vec3 shadow=(shadowVP*vec4(wp,1.)).xyz*.5+.5;
 float value=0.;
 if(shadow.x>.003&&shadow.x<.997&&shadow.y>.003&&shadow.y<.997){
  for(int i=-1;i<2;i++)for(int j=-1;j<2;j++){
    value+=step(texture2D(occlusion,shadow.xy+vec2(float(i),float(j))*.00071).r,shadow.z-.00086);
  }
 }
 float mask=1.-smoothstep(.78,1.06,shade.r-shade.b*.32);
 c*=mix(vec3(1.),vec3(.57,.68,.84),mask*value*(.102-.048*castStrength*(1.-smoothstep(12.,28.,dist))));
 if(harbor>.5){
   float z=-wp.z;
   bool west=wp.x<-3.52&&wp.x>-10.68;
   bool east=wp.x>19.92&&wp.x<27.08;
   float dz=west?min(min(abs(z-6.),abs(z-14.4)),min(abs(z-25.6),abs(z-34.))):min(abs(z-10.),abs(z-30.));
   if((west||east)&&dz<4.01&&wp.y<3.06){
     float x=west?(-wp.x-3.6):(wp.x-20.);
     float warm=exp(-length(vec3(x-4.25,wp.y-2.1,dz-1.38))*.75)+exp(-length(vec3(x-1.38,wp.y-2.1,dz-2.44))*.79);
     c*=vec3(1.16,1.045,.94)+warm*vec3(.66,.46,.29);
     c+=vec3(.1,.043,.009)*warm;
     if(wp.y<.051)c*=.76+.24*smoothstep(0.,.32,min(4.-dz,abs(x-4.18)));
   }else if(abs(wp.y)<.055){
     float tile=abs(mod(z+10.,20.)-10.);
     float d=length(vec2(min(abs(wp.x-2.63),abs(wp.x-13.77)),min(abs(tile-3.1),abs(tile-10.))));
     c+=vec3(.23,.105,.021)*exp(-d*.92);
     c*=1.-.06*noise(wp.xz*3.);
   }
 }else if(harbor>.1){
   float glow=smoothstep(.67,.96,shade.r-shade.b*.187);
   c*=mix(vec3(1.05,1.01,.95),vec3(.51,.54,.76),nightMix*(1.-glow));
   float w=abs(wp.x-7.);
   float bounce=exp(-length(vec3(w-3.26,wp.y-1.5,mod(-wp.z+2.,4.)-2.))*.82);
   c+=vec3(.258,.105,.023)*bounce;
   if(wp.y<.12&&wp.x<-12.)c*=.83+.32*noise(wp.xz*1.32);
   c+=(noise(vec2(wp.x*.67+wp.z*.88,wp.y*46.+wp.z*2.41))-.5)*vec3(.043,.03,.013);
  }else if(wp.z>-16.&&abs(wp.x)<3.18&&abs(wp.y)<.095){
   c*=1.-.27*pow(abs(wp.x)/3.18,2.);
   float distLamp=length(vec2(wp.x-2.64,mod(wp.z+4.,6.)-3.));
   c+=vec3(.74,.29,.022)*exp(-distLamp*.73)*max(0.,1.-day);
 }
 if(harbor>.5){
   bool indoor=(wp.y<3.04&&((wp.x<-3.61&&wp.x>-10.6&&min(min(abs(wp.z+6.),abs(wp.z+14.4)),min(abs(wp.z+25.6),abs(wp.z+34.)))<4.)||(wp.x>20.&&wp.x<27.&&min(abs(wp.z+10.),abs(wp.z+30.))<4.)||(wp.x<-12.42&&wp.x>-19.46&&abs(wp.z-15.65)<4.)));
   float lit=max(smoothstep(.73,1.0,shade.r-.42*shade.b),smoothstep(.87,1.28,shade.r));
   if(!indoor){
    float f=nightMix*(1.-lit);
    c*=mix(vec3(1.),vec3(.38,.51,.77),f);
    if(wp.y<3.62){
     float z=-wp.z;
     float dz=wp.x>7.?min(min(abs(z-10.),abs(z-30.)),min(abs(z+11.45),min(abs(z+16.05),abs(z+20.65)))):min(min(abs(z-6.),abs(z-14.4)),min(abs(z-25.6),abs(z-34.)));
     float dx=wp.x>7.?wp.x-(z<0.?18.2:20.):wp.x+3.6;
     float sh=exp(-length(vec3(dx,wp.y-1.25,dz*.62))*.86);
     c+=sh*vec3(.73,.32,.075)*(.13+f);
     if(abs(wp.y)<.2)c+=vec3(.056,.058,.063)*pow(noise(wp.xz*9.),3.);
    }
   }else{
    float grain=noise(vec2(wp.x*.99+wp.z*3.5,wp.y*39.+wp.z*.97));
    c+=vec3(.082,.052,.027)*(grain-.5);
    if(wp.x<-12.)c*=vec3(1.36,1.22,1.03);
   }
   c+=lampTint*max(0.,1.-length(wp-lampPos)/3.65)*.57;
  }
  if(harbor>.1 && dist<45.){
   vec3 normal=normalize(cross(dFdx(wp),dFdy(wp)));
   vec2 uvW=abs(normal.y)>.6?wp.xz:vec2(wp.x+wp.z,wp.y);
   float grit=noise(uvW*9.12)*.56+noise(uvW*32.)*.28+noise(uvW*2.14)*.16-.5;
   c+=grit*.103*(1.-smoothstep(16.,45.,dist));
   if(abs(normal.y)<.6 && wp.y>.25){
     float patina=noise(uvW*vec2(4.5,.47));
     c*=.924+.125*patina+.065*grit;
     if(shade.r>shade.b*1.24 && shade.r<.64)c+=vec3(.075,.05,.018)*(noise(uvW*vec2(11.,92.))-.5);
   }else if(abs(normal.y)>.88){
     float wet=smoothstep(.41,.91,noise(wp.xz*vec2(.69,1.1))+.3*grit);
     float reflection=pow(max(0.,dot(normalize(wp-eye)*vec3(1.,-1.,1.),dir)),20.);
     c+=wet*(.045*hor+.42*reflection*sun)*min(1.,8./dist);
   }
  }
  if(harbor>.5&&wp.x>12.4&&wp.x<14.16&&wp.z< -49.&&wp.z> -82.45){
  float h=wp.y,z=-wp.z;
  float center=abs(mod(z-49.19,8.28)-4.14);
  float ledge=exp(-max(0.,h-.44)*.32);
  c+=vec3(1.,.414,.125)*(.223+.286*nightMix)*ledge*(.41+.83*exp(-center*1.24));
  c*=.855+.26*noise(vec2(wp.y,z)*20.);
  c+=vec3(1.,.484,.17)*(.066+.58*nightMix)*exp(-abs(center-2.5)*2.)*exp(-abs(h-1.41)*1.);
 }
 if(harbor>.1&&dist<44.){
  float pz=-wp.z;
  if(harbor<.5&&wp.x>4.26&&wp.x<11.59&&pz<22.98&&pz> -9.&&wp.y<.08){
   vec2 point=wp.xz;
   vec2 tile=point/vec2(.91,.66);tile.x+=floor(tile.y)*.5;
   vec2 ed=abs(fract(tile)-.5);
   float wet=smoothstep(.34,.64,noise(point*1.33)+.21*noise(point*5.82)-.13);
   float shine=pow(max(0.,dot(normalize(wp-eye)*vec3(1.,-1.,1.),dir)),15.);
   float edge=exp(-min(abs(wp.x-4.38),abs(wp.x-11.44))*.83);
   float side=exp(-abs(mod(pz+1.9,4.6)-2.3)*1.37);
   c*=.96-.32*edge-.119*wet+.061*hash(floor(tile));
   c+=wet*(vec3(.242,.147,.065)*edge*(.56+side)+shine*.41*sun+.069*hor);
  }
  if(harbor<.5&&wp.y>3.&&wp.y<5.6&&pz<17.64&&wp.x>2.58&&wp.x<13.){
   c*=1.-.23*exp(-abs(wp.y-3.35)*2.77);
   c+=vec3(.05,.022,.0)*smoothstep(.64,.95,shade.r);
  }
  if(harbor>.5&&wp.x> -3.55&&wp.x<3.24&&pz> -4.&&pz<85.8&&wp.y<.077){
   float lamps=exp(-length(vec2((wp.x-2.58)*.85,mod(pz-46.79,5.5)-2.75))*.7);
   float crust=smoothstep(.18,.82,noise(wp.xz*1.58)+noise(wp.xz*5.)*.19);
   c=mix(c,c*vec3(.73,.77,.83)+vec3(.055,.067,.083),crust*.68);
   c+=vec3(1.,.459,.16)*lamps*(.14+nightMix*.46);
  }
 }
 if(wetOn>.5&&abs(flip)<.1&&((wp.x>5.84&&wp.x<14.3&&abs(wp.y-3.2)<.043&&-wp.z>46.9&&-wp.z<77.6)||(wp.y>-.02&&wp.y<.062&&((wp.x>4.26&&wp.x<11.61&&-wp.z<22.99)||(wp.x< -13.17&&wp.x> -21.1&&-wp.z>46.&&-wp.z<156.))))){
   vec2 tile=wp.xz;
   float waterlines=noise(tile*3.1)*.67+noise(tile*10.4)*.33;
   vec2 uvr=gl_FragCoord.xy/res;
   vec2 m=vec2(uvr.x,1.-uvr.y)+vec2(.008*(noise(tile*37.)-.5),.036*(waterlines-.5)+.016*(noise(tile*54.)-.5));
   ${rippleNormal}
   vec3 mir=texture2D(wetMap,clamp(m,.002,.998)).rgb;
   vec2 cell=tile*3.8;
   float seed=hash(floor(cell));
   vec2 jitter=vec2(hash(floor(cell)+87.),seed)-.5;
   float timer=fract(tm*(.49+.57*seed)+seed*19.);
   float wave=abs(length(fract(cell)-.5-jitter*.42)-timer*.31);
   float puddle=.23+.44*smoothstep(.33,.61,waterlines);
   c=mix(c*.85,mir*vec3(1.1,1.06,1.),drizzle*puddle);
   c+=length(waveSlope)*vec3(.43,.53,.61)*drizzle;
   c+=min(.046,.097*(1.-timer))*(1.-smoothstep(.004,.026,wave))*drizzle*smoothstep(.31,.73,seed);
  }
  if(harbor>.5&&wp.z< -225.&&wp.z> -237.){
    float ring=distance(wp.xz,vec2(-34.,-232.));
    if(ring<2.8){
     float glass=wp.y>11.345&&wp.y<13.15&&ring<1.302?1.:0.;
     float bulb=smoothstep(.49,.82,shade.r)*step(shade.b*1.54,shade.r);
     c+=nightMix*(.21*shade+vec3(1.22,.783,.263)*bulb*max(glass,step(2.1,ring)));
     c+=vec3(.26,.151,.097)*nightMix*shade*exp(-max(0.,wp.y-2.55)*.31);
    }
   }
   if(harbor>.5&&nightMix>.08&&wp.y>2.5&&wp.y<3.53&&wp.x>1.76&&wp.x<14.51&&shade.r>.48&&shade.r>shade.b*1.36){
    float mantle=smoothstep(.49,.72,shade.r);
    c=mix(c,max(c,vec3(1.61,1.13,.504)),nightMix*mantle);
   }
   if(harbor>.1&&harbor<.5&&wp.x< -12.6&&wp.x> -35.&&wp.z<1.5&&wp.z> -31.){
     float dapple=noise(wp.xz*1.31+vec2(tm*.09,.083*sin(tm)))+.3*noise(wp.xz*5.6);
     float ray=.31+.41*smoothstep(.45,.94,dapple);
     c*=mix(vec3(.66,.774,.71),vec3(1.19,1.23,1.012),ray);
     float mist=pow(.5+.49*sin((wp.z+wp.x+wp.y*.31)*2.+.39*sin(tm*.433)),2.);
     c+=vec3(.264,.228,.087)*mist*day*smoothstep(2.,16.,dist)*exp(-abs(wp.x+18.55)*.36);
    }
    ${fineDetail}
    ${streetRadiance}
    ${pavement}
    ${mineralFinish}
    ${timberFinish}
    ${surveyFinish}
    if(harbor>.1&&abs(wp.y-treadL.y)<.83&&dist<5.){
     float floorLight=max(0.,1.-min(abs(wp.y-treadL.y),abs(wp.y-treadR.y))*6.);
     float toe=min(distance(wp.xz,treadL.xz),distance(wp.xz,treadR.xz));
     vec2 at=wp.xz-(treadL.xz+treadR.xz)*.5;
     vec2 light=normalize(dir.xz+vec2(.0001));
     float shadow=length((at+light*clamp(dot(at,-light),0.,1.32))*vec2(.9,1.1));
     c*=1.-floorLight*(.44*exp(-toe*8.)+.23*exp(-length(at)*2.57)+.287*exp(-shadow*3.51)*day);
    }
    if(harbor>.1&&dist<13.&&lanterns>.001){
      vec3 n0=normalize(cross(dFdx(wp),dFdy(wp)));
      vec3 toEye=normalize(eye-wp);
      vec3 light=warmKey(wp,n0,toEye,.121+.72*drizzle*abs(n0.y));
      float human=lampShade(wp,n0)*(1.-smoothstep(.86,1.32,shade.r));
      c*=1.-human*vec3(.279,.236,.166);
      c+=light*(.36+.44*shade)*(1.-smoothstep(8.,13.,dist))*(1.-.871*human);
    }
    float depthFog=fogD+drizzle*.0066;
    if(harbor>.1&&harbor<.5&&eye.y>11.&&wp.y<13.){
     float h=smoothstep(11.,15.5,eye.y);
     depthFog=mix(depthFog,.0115,h);
     c+=vec3(.151,.093,.056)*h*smoothstep(12.,53.,dist)*day;
    }
  if(harbor>.5&&eye.x< -125.&&dist>36.){
   float lamps=step(.86,hash(floor(wp.xz*vec2(.9,2.1))))*step(.52,hash(floor(wp.yz*vec2(2.2,.6))));
   c+=nightMix*vec3(.99,.62,.19)*lamps*smoothstep(1.,3.,wp.y);
  }
  if(harbor>.5&&eye.x< -93.){
   depthFog=mix(depthFog,.0082,smoothstep(-10.,20.,eye.y));
   if(wp.x< -70. && dist<40.){
    float grain=noise(vec2(wp.x+wp.z,wp.y*27.));
    c*=.964+.076*grain;
    float core=exp(-abs(wp.x+82.7)*.31)*smoothstep(39.,42.,-wp.z)*(1.-smoothstep(68.,71.,-wp.z));
    c+=core*vec3(.27,.125,.044)*exp(-abs(wp.y-2.)*.47);
   }
  }
  float fog=1.-exp(-pow(max(0.,dist-3.)*depthFog,1.6));
 gl_FragColor=vec4(mix(c,haze,fog*.96),1.);
 }`,{side:T.DoubleSide});
}
function render3D(t){
 useSurvey(uniforms);
 if(town?.tiles){updateChunks();drawRide()}
 uniforms.tm.value=t;uniforms.eye.value.copy(camera.position);sky.position.copy(camera.position);lightStreet();lampSilhouette(t);updateSunPatch(t);reflectWindows(t);
 mirror.copy(camera);mirror.position.y=2*waterY-camera.position.y;mirror.rotation.set(-camera.rotation.x,camera.rotation.y,-camera.rotation.z,'YXZ');
 if(waterInFrame()){sea.visible=false;uniforms.flip.value=1;renderer.setRenderTarget(rt);renderer.render(scene,mirror);}
 renderStreetMirror();sea.visible=true;uniforms.flip.value=0;renderer.setRenderTarget(out);renderer.render(scene,camera);
 let overlay=!!town?.hands?.children.some(c=>c.visible);
 if(overlay){
 renderer.autoClear=false;renderer.clearDepth();uniforms.held.value=1;
 renderer.render(town.hands,camera);
 uniforms.held.value=0;renderer.autoClear=true
 }
 let star=uniforms.starScreen.value;
 star.copy(uniforms.dir.value).multiplyScalar(77).add(camera.position).project(camera);
 let sunward=camera.getWorldDirection(xyz()).dot(uniforms.dir.value);
 star.set(star.x*.5+.5,star.y*.5+.5,sm((sunward-.66)/.23)*(1.-uniforms.nightMix.value)*(1.-uniforms.drizzle.value*.89));
 let tan=Math.tan(camera.fov*PI/360);
 uniforms.persp.value.set(tan*camera.aspect,tan);uniforms.detailed.value=+(!opt.low&&!overlay);
 uniforms.previousFrame.value=town?.reelTexture??null;
 uniforms.dissolve.value=town?.reel?.blend??0;
 let focus=town?.reel?.focus;
 let manual=town&&!town.event&&!town.food&&!town.shot&&!town.ride&&!opt.steady?town.zoom:0;
 if(manual<.001){manual=0;focus??=town?.focal}
 uniforms.optics.value.set(focus?.distance??0,focus?.strength??(manual*.51));
 exposeFrame(t,uniforms.detailed.value);
 measureFocus(town?.focal,!!town&&!town.reel&&!manual);
 renderer.setRenderTarget(null);renderer.render(post,flatCam)
}
function startBatch(){return {p:[],c:[],tags:[],finish:0}}
function mesh(batch,parent=scene){
 if(!batch.p.length)return;
 let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(batch.p,3));g.setAttribute('tint',new T.Float32BufferAttribute(batch.c,3));
 const ids=new Uint8Array(batch.p.length/3);
 if(batch.tags)for(let j=0;j<batch.tags.length;j++)if(batch.tags[j])ids.fill(batch.tags[j],3*j,3*j+3);
 g.setAttribute('finishId',new T.BufferAttribute(ids,1));
 let m=new T.Mesh(g,mat);parent.add(m);return m
}
function separate(fn,parent){let old=G;G=startBatch();fn();let m=mesh(G,parent);G=old;return m}
function tri(a,b,c,col){
 let p=G.p,q=G.c,[r,g,l]=rgb(col);
 G.tags.push(G.finish);
 p.push(a[0],a[1],-a[2],b[0],b[1],-b[2],c[0],c[1],-c[2]);q.push(r,g,l,r,g,l,r,g,l)
}
function face(a,b,c,d,col){tri(a,b,c,col);tri(a,c,d,col)}
function box(x,y,z,w,h,d,c){
 const l=x-w/2,r=x+w/2,a=y-h/2,b=y+h/2,f=z-d/2,k=z+d/2;
 let A=[l,a,f],B=[r,a,f],C=[r,b,f],E=[l,b,f],F=[l,a,k],H=[r,a,k],I=[r,b,k],J=[l,b,k];
 face(A,B,C,E,mul(c,.90));face(F,H,I,J,mul(c,.81));face(A,F,J,E,mul(c,.71));face(B,H,I,C,mul(c,.98));face(E,C,I,J,mul(c,1.09));face(A,B,H,F,mul(c,.51))
}
function cyl(x,y,s,rb,rt,h,col,n=9){
 let a,b,c,d;
 for(let i=0;i<=n;i++){let u=i*tau/n,dx=cos(u),dz=sin(u);c=[x+dx*rb,y,s+dz*rb];d=[x+dx*rt,y+h,s+dz*rt];if(i){face(a,b,d,c,mul(col,.84+.19*cos(u-1.1)));if(rt)tri(b,d,[x,y+h,s],mul(col,1.08))}a=c;b=d}
}
function rock(x,y,s,w,h,d,c,n=7){
 let a,b;for(let i=0;i<=n;i++){let t=i*tau/n;let e=[x+cos(t)*w,y,s+sin(t)*d],f=[x+cos(t)*w*.76,y+h*(.64+sin(t*3)*.1),s+sin(t)*d*.76];
 if(i){face(a,e,f,b,mul(c,.8+.17*cos(t)));tri(b,f,[x,y+h,s],mul(c,1+.1*sin(t)))}a=e;b=f}
}
function beam(a,b,r,c,n=5){
 let p=new T.Vector3(...a),q=new T.Vector3(...b),dir=q.clone().sub(p).normalize(),u=dir.clone().cross(abs(dir.x)>.9?new T.Vector3(0,1,0):new T.Vector3(1,0,0)).normalize(),vv=dir.clone().cross(u);
 let e,f;for(let i=0;i<=n;i++){let ang=i*tau/n,dis=u.clone().multiplyScalar(r*cos(ang)).addScaledVector(vv,r*sin(ang)),l=p.clone().add(dis).toArray(),m=q.clone().add(dis).toArray();if(i)face(e,f,m,l,mul(c,.9+.11*cos(ang)));e=l;f=m}
}
function line(pts,r,c){for(let i=1;i<pts.length;i++)beam(pts[i-1],pts[i],r,c,4)}
function ring(x,y,s,r,thick,c,n=48){
 let a,b;
 for(let i=0;i<=n;i++){let t=i*tau/n,p=[x+r*cos(t),y+r*sin(t),s],q=[x+(r-thick)*cos(t),y+(r-thick)*sin(t),s];if(i)face(a,b,q,p,c);a=p;b=q}
}
function lit(c){return blend('#172344',c,light*.84+.09)}
function tex(w,h,draw){let c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);let a=new T.CanvasTexture(c);texes.push(a);return a}
function makeGlow(){
 let map=tex(128,128,(c)=>{let r=c.createRadialGradient(64,64,0,64,64,64);[1,.72,.29,.09,.0].forEach((a,i)=>r.addColorStop([0,.08,.25,.57,1][i],'rgba(255,255,255,'+a+')'));c.fillStyle=r;c.fillRect(0,0,128,128)});
 unit=map
}
function glow(x,y,z,size,c,opacity=.6,floor=false,parent=scene){
 let opt={map:unit,color:new T.Color(...rgb(c)),transparent:true,blending:T.AdditiveBlending,depthWrite:false,opacity,fog:true};
 if(!floor){opt.opacity*=1.45;opt.depthTest=true}let o=floor?new T.Mesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial(opt)):new T.Sprite(new T.SpriteMaterial(opt));
 if(floor)o.rotation.x=-PI/2;o.position.copy(v(x,y,z));o.scale.set(size,size,1);parent.add(o);return o
}
function sign(x,y,z,w,h,txt,bg,ink,rot=0,vert=true){
 let key=[txt,bg,ink,vert].join();let m=objects[key];
 if(!m){let map=tex(vert?192:768,vert?768:192,(c,W,H)=>{
 c.fillStyle=bg;c.fillRect(0,0,W,H);c.fillStyle=ink;c.strokeStyle=ink;c.lineWidth=3;c.strokeRect(9,9,W-18,H-18);
 c.font='bold '+(vert?min(134,655/txt.length):min(111,695/txt.length))+'px "Noto Serif JP","Yu Mincho","SimSun",serif';c.textBaseline='middle';c.textAlign='center';
 if(vert)[...txt].forEach((k,j)=>c.fillText(k,W/2,41+(j+.5)*(H-82)/txt.length));else c.fillText(txt,W/2,H*.51)
 });m=objects[key]=new T.MeshBasicMaterial({map,side:T.DoubleSide})}
 const panel=new T.Mesh(new T.PlaneGeometry(w,h),m);panel.position.copy(v(x,y,z));panel.rotation.y=rot;scene.add(panel);return panel
}
function destroy(){
 if(!scene)return;
 let mats=new Set(),geos=new Set();scene.traverse(o=>{if(o.isInstancedMesh)o.dispose();if(o.geometry&&!o.isSprite)geos.add(o.geometry);if(o.material)mats.add(o.material)});
 for(let g of geos)g.dispose();for(let m of mats)m.dispose();texes.forEach(m=>m.dispose());scene.clear()
}

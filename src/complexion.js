// All microstructure uses the moving head's local coordinates. Large warm
// highlights roll off earlier than the little reflections in the cornea.
const complexion=`
 vec3 skinLight(vec3 base,vec3 N,vec3 V,vec3 key,float occ,float d,float face){
  float NV=clamp(dot(N,V),0.,1.);
  float front=dot(N,dir);
  float wrap=smoothstep(-.69,.947,front);
  float overcast=1.-drizzle*.51;
  float lightGate=(1.-occ*.72)*(1.-nightMix*.925)*overcast;
  vec3 skyFill=mix(vec3(.567,.543,.569),vec3(.42,.438,.55),nightMix);
  skyFill+=vec3(.112,.127,.159)*N.y;
  vec3 source=mix(vec3(.93,.604,.386),vec3(1.,.906,.773),smoothstep(.43,.91,day));
  vec3 irradiance=skyFill+source*(.084+.347*wrap)*lightGate;
  float bounce=smoothstep(-.75,.69,dot(N,key));
  irradiance+=vec3(.129,.104,.082)*bounce;
  irradiance+=vec3(.067,.065,.069)*occ*(1.-nightMix);
  vec3 surface=base*irradiance*mix(.926,1.025,bounce);
  float sheen=pow(max(0.,dot(N,normalize(key+V))),23.);
  float nose=pow(max(0.,dot(N,normalize(dir+V))),51.);
  float scatter=(1.-NV)*(1.-NV);
  float transmission=smoothstep(.0,.96,-front)*lightGate;
  surface+=vec3(.105,.039,.024)*scatter*(.4+1.25*transmission);
  surface+=vec3(.043,.017,.011)*(1.-bounce);
  if(face>.5){
   vec2 uv=vec2(atan(local.x,-local.z)*.158,local.y*1.65);
   float facing=smoothstep(.023,.09,-local.z);
   vec2 cheek=(vec2(abs(local.x),local.y)-vec2(.049,-.028))*vec2(31.,42.);
   float warmth=exp(-dot(cheek,cheek))*facing;
   float chin=1.-smoothstep(-.126,-.092,local.y);
   float hairline=smoothstep(.021,.084,local.y)*facing;
   float under=1.-smoothstep(-.042,.018,local.y);
   vec4 pores=texture2D(weave,uv*1.9);
   vec4 variation=texture2D(weave,uv*4.+vec2(.36,.15));
   float detail=1.-smoothstep(.96,3.6,d);
   surface*=1.-.192*chin-.181*hairline+.058*(pores.r-.5);
   surface+=detail*((pores.b-.5)*vec3(.058,.046,.047)+(variation.b-.5)*.058);
   surface+=vec3(.029,-.008,-.002)*warmth;
   vec2 groove=vec2(abs(local.x)-.01,local.y+.05)*vec2(72.,126.);
   surface*=1.-.127*exp(-dot(groove,groove))*facing;
   surface+=vec3(.018,.018,.019)*smoothstep(.23,.88,wrap)*facing;
   surface+=vec3(.016,.008,.003)*scatter*under;
   // Anchored pore roughness, lid shadow, and the notch under the lower lip.
   vec2 side=vec2(abs(local.x),local.y);
   vec2 orbit=(side-vec2(.036,.004))*vec2(46.,76.);
   vec2 suborbital=(side-vec2(.037,-.012))*vec2(52.,172.);
   float fold=exp(-dot(orbit,orbit))+.54*exp(-dot(suborbital,suborbital));
   surface*=1.-.165*fold*facing;
   float pit=exp(-length(vec2(side.x*42.,(side.y+.084)*241.)));
   surface*=1.-.179*pit*facing;
   float capillary=smoothstep(.52,.807,pores.g)*smoothstep(.49,.71,variation.r);
   surface+=vec3(.025,-.023,-.017)*capillary*warmth;
   float oil=.61+.67*variation.b;
   sheen*=oil;
   nose*=oil;
   float tZone=1.-smoothstep(.006,.022,abs(local.x));
   float lipLine=exp(-abs(local.y+.071)*109.)*facing;
   surface+=vec3(1.,.87,.763)*(.057*sheen+lightGate*.132*nose)*(.52+.381*tZone+.42*warmth)*(1.-lipLine);
   surface*=1.-detail*warmth*.109*smoothstep(.737,.833,pores.b);
  }
  return surface;
 }
 vec3 wetEye(vec3 profile,vec3 skyLight,vec3 V,vec3 N){
  vec2 a=vec2((profile.x-.5)*2.,(profile.y-.443)*.68);
  a.y+=.31*(profile.y-.443)*a.x*a.x;
  vec2 q=a-vec2(-.012,.053);
  float r=length(q);
  float aa=clamp(fwidth(r),.013,.127);
  float sector=atan(q.y,q.x);
  float ray=.121*cos(44.*sector+r*26.)+.087*sin(29.*sector-.21);
  vec3 iris=mix(vec3(.178,.087,.044),vec3(.431,.235,.128),smoothstep(-.081,.327,-q.y));
  iris*=1.+ray*(1.-smoothstep(.04,.12,aa));
  float pupil=.128+.061*nightMix;
  iris=mix(vec3(.051,.032,.039),iris,smoothstep(pupil-aa*.5,pupil+aa*.5,r));
  iris=mix(iris,vec3(.073,.039,.042),smoothstep(.284,.371,r));
  vec3 sclera=mix(vec3(.774,.711,.655),vec3(.548,.318,.262),smoothstep(.52,1.,abs(a.x)));
  vec3 col=mix(iris,sclera,smoothstep(.356-aa*.56,.369+aa*.55,r));
  col*=skyLight*(1.-.331*smoothstep(.53,.94,profile.g)-.109*abs(a.x));
  vec3 R=reflect(-V,N);
  col+=mix(hor,zen,.63)*(.113*smoothstep(.04,.49,R.y));
  vec2 glint=vec2(-.048-.12*profile.b+.056*R.x,.111+.056*R.y);
  vec2 pt=(a-glint)*vec2(.876,1.13);
  col+=vec3(.938,.876,.765)*(1.-smoothstep(.019,.072+aa*.3,length(pt)))*(.93-.336*nightMix);
  col+=vec3(.266,.306,.364)*(1.-smoothstep(.008,.064,length(a-vec2(.114*profile.b,-.091))));
  return col;
 }`;

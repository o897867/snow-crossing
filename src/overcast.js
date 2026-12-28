// Upper hemispheres of four CC0 HDR panoramas, photographed without terrain.
// Solar azimuth follows the forenoon / evening key; the camera can rotate freely.
const cloudPlates=[/*CLOUDS*/].map(data=>{
 const tex=new THREE.TextureLoader().load('data:image/jpeg;base64,'+data);
 tex.wrapS=THREE.RepeatWrapping;
 return {value:tex}
});
const celestial=`
 uniform sampler2D westLight,highLight,violetLight,rainLight;
 uniform float surveyOn;
 vec3 weatherSky(vec3 ray,vec3 old,float y,float distanceToSun){
  float elevation=asin(clamp(y,0.,1.))*.63661977;
  float azimuth=atan(ray.x*dir.z-ray.z*dir.x,dot(ray.xz,dir.xz))*.15915494;
  float peak=asin(clamp(dir.y,.01,.97))*.63661977;
  float drift=.0012*sin(tm*.041)+.00066*sin(tm*.137+azimuth*6.283);
  vec2 st=vec2(.6+azimuth+drift,1.-elevation);
  // Keep the horizon fixed while aligning the recorded high sun to the key.
  float high=elevation<peak?.422*elevation/peak:.422+.578*(elevation-peak)/(1.-peak);
  vec3 noon=texture2D(highLight,vec2(st.x,1.-high)).rgb;
  vec3 late=texture2D(westLight,st+vec2(.012,.031)).rgb;
  vec3 dusk=texture2D(violetLight,st).rgb;
  vec3 rain=texture2D(rainLight,st+vec2(.00047*tm,.0)).rgb;
  float noonMix=smoothstep(.721,.944,day);
  float steel=mix(smoothstep(.02,.89,drizzle),.19*nightMix,step(.5,harbor));
  vec3 clear=mix(late,dusk,1.-smoothstep(.49,.64,day));
  float horizon=exp(-y*2.87);
  vec3 lateColor=mix(vec3(.66,.727,.919),vec3(1.23,1.087,.93),horizon);
  clear*=lateColor;
  clear=mix(clear,noon*vec3(.89,.998,1.09),noonMix);
  clear=mix(clear,rain*vec3(.775,.876,1.02),steel*.818);
  vec3 blue=mix(zen,hor,.67*horizon);
  clear=mix(clear,blue*(.47+dusk*.857),nightMix);
  float glare=exp(-distanceToSun*6.2);
  clear+=sun*glare*(.43-.261*steel)*(1.-nightMix*.64);
  vec3 warm=vec3(.193,.042,-.062)*horizon*(1.-nightMix)*(1.-noonMix);
  clear+=warm;
  return mix(old,clear,smoothstep(.006,.084,y)*(.817-.19*nightMix));
 }`;
const daylightPrint=`
 if(harbor>.1&&brush<.7){
  float grey=dot(col,vec3(.233,.676,.091));
  float low=1.-smoothstep(.05,.47,grey),high=smoothstep(.49,.95,grey);
  float film=1.-smoothstep(.009,.65,brush);
  // A soft daylight shoulder, restrained blue shadows, quieter sodium halos.
  vec3 neutral=mix(vec3(grey),col,.839+.044*nightMix);
  neutral*=1.+.093*smoothstep(.03,.61,grey)-.056*low;
  neutral+=vec3(.002,.004,.005)*low-vec3(.031,.024,.019)*high;
  neutral*=mix(vec3(1.017,1.018,.986),vec3(.996,1.009,.985),nightMix);
  col=mix(col,neutral,film);
 }
`;

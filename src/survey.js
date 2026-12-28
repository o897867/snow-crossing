// Linear data channels, never colour-managed. One repeatable, mipmapped layer per
// material keeps grazing-angle samples inside that material. See docs/materials.md.
const surveySheets=[/*SURVEY*/];
let reliefAtlas;
const surveyReady=Promise.all(surveySheets.map(src=>new Promise((resolve,reject)=>{
 const im=new Image();
 im.onload=()=>resolve(im);im.onerror=()=>reject(Error('material decode'));
 im.src='data:image/jpeg;base64,'+src;
}))).then(images=>{
 const n=768,count=n*n,layers=new Uint8Array(count*images.length*4);
 const canvas=document.createElement('canvas');
 canvas.width=n;canvas.height=n*1.25;
 const ctx=canvas.getContext('2d',{willReadFrequently:true});
 images.forEach((image,l)=>{
  if(image.width!==n||image.height!==canvas.height)throw Error('material size');
  ctx.drawImage(image,0,0);
  const src=ctx.getImageData(0,0,n,canvas.height).data;
  for(let y=0,i=0;y<n;y++)for(let x=0;x<n;x++,i+=4){
   const j=l*4*count+i;
   layers[j]=src[i];layers[j+1]=src[i+1];layers[j+2]=src[i+2];
   layers[j+3]=src[4*count+4*((y>>1)*n/2+(x>>1))];
  }
 });
 surveySheets.length=0;
 const a=reliefAtlas=new THREE.DataArrayTexture(layers,n,n,images.length);
 a.wrapS=a.wrapT=THREE.RepeatWrapping;
 a.minFilter=THREE.LinearMipmapLinearFilter;a.magFilter=THREE.LinearFilter;
 a.generateMipmaps=true;a.needsUpdate=true;
 return true
}).catch(error=>{console.warn('Using procedural materials',error);return false});
function useSurvey(u){
 const use=!!(town&&reliefAtlas&&!opt.low&&cloudPlates.every(p=>p.value.image?.complete));
 u.surveyOn.value=+use;
 u.surveyMap.value=use?reliefAtlas:null;
 u.rainField.value=use&&town.waterFilm?town.waterFilm.map:null;
 if(town?.waterFilm)u.rainOrigin.value.set(town.waterFilm.x,town.waterFilm.z);
 u.heelMap.value=use&&town.powder?town.powder.map:null;
 if(town?.powder)u.snowOrigin.value.set(town.powder.x,town.powder.z)
}
const materialScan=`
 uniform highp sampler2DArray surveyMap;
 uniform sampler2D rainField;uniform vec2 rainOrigin;
 uniform sampler2D heelMap;uniform vec2 snowOrigin;
 uniform float surveyOn;
 // The two derivatives are for the material's local tangent plane in metres.
 vec4 scan(float id,vec2 uv,vec2 dx,vec2 dy){
  vec4 data=textureGrad(surveyMap,vec3(uv,id),dx,dy);
  return vec4((data.rg-.502)*1.61,(data.b-.502)*1.26,data.a);
 }
 // Retain baked indirect shade. Apply the difference in direct illumination,
 // not the full diffuse term a second time. Normal variance softens the lobe.
 vec3 reliefLight(vec3 base,vec4 m,vec3 N,vec3 U,vec3 V,vec3 sight,vec3 L,vec3 key,
                  float relief,float pigment,float wet){
  vec2 t=m.xy*relief;
  vec3 M=normalize(N+U*t.x+V*t.y);
  float rough=clamp(m.a-.47*wet,.19,.99);
  float delta=dot(M-N,L);
  vec3 lit=base*clamp(1.+pigment*m.b,.48,1.53);
  lit*=clamp(1.+delta*key*1.48+.34*(M.y-N.y),.46,1.59);
  float nv=clamp(dot(M,sight),0.,1.);
  float fresnel=.035+.66*pow(1.-nv,5.);
  vec3 h=normalize(sight+L);
  float a=rough*rough;
  float nh=max(0.,dot(M,h));
  float den=1.+nh*nh*(a*a-1.);
  float D=a*a/max(.0012,den*den);
  lit+=key*min(.71,D*.074)*(.054+.24*wet+fresnel)*max(.0,dot(M,L));
  return lit;
 }
`;
const surveyFinish=`
 if(surveyOn>.5&&dist<38.&&flip==0.){
  vec3 N=normalize(cross(dFdx(wp),dFdy(wp))),V=normalize(eye-wp);
  vec3 key=sun*castStrength*(1.-.92*value/9.);
  vec3 old=c;
  float fade=1.-smoothstep(17.,38.,dist);
  vec2 ground=wp.xz;
  vec2 gx=dFdx(ground),gy=dFdy(ground);
  bool port=harbor>.5;
  if(port&&N.y>.72&&shade.b>.55&&shade.r>.51&&abs(shade.r-shade.b)<.24){
   float edge=wp.x<8.?abs(wp.x+.13):abs(wp.x-16.375);
   float lane=(1.-smoothstep(1.09,2.61,edge+.48*noise(ground*1.08)))*(1.-smoothstep(.023,.24,abs(wp.y)));
   vec2 pan=vec2(.091*sin(wp.z*.84),.129*sin(wp.x*1.381));
   vec4 tracks=scan(0.,(ground+pan)*.452,gx*.452,gy*.452);
   vec4 fresh=scan(1.,ground*.371,gx*.371,gy*.371);
   vec4 m=mix(fresh,tracks,.686*lane);
   ${printRelief}
   float worn=lane*smoothstep(.34,.8,noise(ground*1.27)-m.b*.55);
   vec3 ice=mix(vec3(.47,.512,.571),vec3(.255,.318,.433),nightMix);
   c=mix(c,ice*(.77+.35*c),worn*.42);
   c=reliefLight(c,m,N,vec3(1.,0.,0.),vec3(0.,0.,-1.),V,dir,.208+key,.714,1.11,.22+.71*worn);
   c+=sun*(.06+.08*worn)*pow(max(.0,dot(reflect(-V,normalize(N+vec3(m.x,.0,-m.y)*.41)),dir)),46.)*castStrength;
  }
  if(!port&&N.y>.9&&((wp.x>4.26&&wp.x<11.61&&abs(wp.y)<.04&&-wp.z<23.&&wp.z<11.94)
       ||(wp.x< -13.17&&wp.x> -21.1&&-wp.z>46.&&-wp.z<156.&&abs(wp.y)<.07)
       ||(wp.x>5.84&&wp.x<14.3&&abs(wp.y-3.2)<.045&&-wp.z>46.9&&-wp.z<77.6))){
   float salt=hash(floor(vec2((wp.x-4.24)/.919,(-wp.z+11.93)/.661)));
   vec4 m=scan(4.,ground*.632+salt,gx*.632,gy*.632);
   float film=drizzle*smoothstep(.36,.737,noise(ground*.92)-m.b*.42+.081);
   vec4 vein=scan(5.,ground*.362+salt,gx*.362,gy*.362);
   m=mix(m,vein,.43*salt);
   vec3 bounce=mix(vec3(.33,.369,.42),vec3(.73,.461,.25),nightMix);
   c=reliefLight(c,m,N,vec3(1.,0.,0.),vec3(0.,0.,-1.),V,dir,bounce+key,1.46-.88*film,1.34,film);
   c*=1.-.13*film;
  }
  if(port&&N.y>.81&&wp.x< -77.&&wp.x> -155.&&abs(wp.z+84.)<3.84&&abs(wp.y-11.88*clamp((-wp.x-101.)/54.,0.,1.))<.055){
   vec4 m=scan(11.,ground*.37,gx*.37,gy*.37);
   c=reliefLight(c,m,N,vec3(1.,0.,0.),vec3(0.,0.,-1.),V,dir,key+.19,1.23,1.21,.32);
  }
  if(surfaceId>.5&&surfaceId<2.5){
   vec3 U=abs(N.x)>.66?vec3(0.,0.,1.):vec3(1.,0.,0.);
   vec3 B=abs(N.y)>.68?vec3(0.,0.,-1.):vec3(0.,1.,0.);
   vec2 st=vec2(dot(U,wp),-dot(B,wp))*.55;
   vec4 m=scan(surfaceId<1.5?5.:4.,st,dFdx(st),dFdy(st));
   c=reliefLight(c,m,N,U,B,V,dir,.18+key,1.24,1.02,drizzle*.73);
  }
  if(surfaceId>=3.5&&surfaceId<=8.5&&abs(surfaceId-7.)>.1){
   bool post=surfaceId<4.5;
   bool wood=surfaceId<5.5;
   vec3 U=abs(N.x)>.66?vec3(0.,0.,1.):vec3(1.,0.,0.);
   vec3 B=abs(N.y)>.68?vec3(0.,0.,-1.):vec3(0.,1.,0.);
   if(!post&&wood){vec3 D=B;B=U;U=-D;}
   vec2 st=vec2(dot(U,wp),-dot(B,wp))*(wood?vec2(.68,.41):vec2(.714));
   float rain=drizzle*(.33+.52*smoothstep(.14,.72,noise(ground*.84)));
   float id=wood?2.:surfaceId<6.5?6.:4.;
   vec4 m=scan(id,st,dFdx(st),dFdy(st));
   if(wood){
    float age=smoothstep(.27,.777,noise(vec2(st.x*4.,st.y*.93))+.19*(1.-smoothstep(.0,.64,wp.y)));
    c=mix(c,vec3(dot(c,vec3(.28,.56,.16)))*vec3(.927,.975,1.051),age*.38);
    c*=1.-.15*age-.09*rain;
   }
   c=reliefLight(c,m,N,U,B,V,dir,.26+key,wood?2.12:1.54,wood?.873:1.051,rain);
  }
  if(surfaceId<.5&&abs(N.y)<.29&&shade.r>shade.b*1.24&&shade.r<.58&&shade.g<.44){
   vec3 U=abs(N.x)>.66?vec3(0.,0.,1.):vec3(1.,0.,0.);
   vec2 st=vec2(dot(U,wp),-wp.y)*vec2(.465,.6);
   vec4 m=scan(3.,st,dFdx(st),dFdy(st));
   c=reliefLight(c,m,N,U,vec3(0.,1.,0.),V,dir,.12+key,.626,.51,drizzle*.4);
  }
  if(surfaceId>8.5){
   vec3 U=abs(N.x)>.66?vec3(0.,0.,1.):vec3(1.,0.,0.);
   vec3 B=vec3(0.,1.,0.);
   float id=surfaceId-2.;
   vec2 st=vec2(dot(U,wp),-wp.y)*(id<8.5?vec2(.972,.61):vec2(.57));
   vec4 m=scan(id,st,dFdx(st),dFdy(st));
   float moss=smoothstep(.37,.72,noise(st*3.6)+.14*m.b)*(1.-smoothstep(.0,.61,wp.y));
   c=mix(c,c*vec3(.66,.891,.585),moss);
   c=reliefLight(c,m,N,U,B,V,dir,.35+key,1.57,1.46,drizzle*.64);
  }
  c=mix(old,c,fade);
 }
`;

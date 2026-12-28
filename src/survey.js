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
 const use=!!(town&&reliefAtlas&&!opt.low);
 u.surveyOn.value=+use;
 u.surveyMap.value=use?reliefAtlas:null
}
const materialScan=`
 uniform highp sampler2DArray surveyMap;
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
  // Street surfaces
  if(surfaceId>.5&&surfaceId<2.5){
   vec3 U=abs(N.x)>.66?vec3(0.,0.,1.):vec3(1.,0.,0.);
   vec3 B=abs(N.y)>.68?vec3(0.,0.,-1.):vec3(0.,1.,0.);
   vec2 st=vec2(dot(U,wp),-dot(B,wp))*.55;
   vec4 m=scan(surfaceId<1.5?5.:4.,st,dFdx(st),dFdy(st));
   c=reliefLight(c,m,N,U,B,V,dir,.18+key,1.24,1.02,drizzle*.73);
  }
  c=mix(old,c,fade);
 }
`;

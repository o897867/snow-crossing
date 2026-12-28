// The city-wide occlusion bake supplies indirect shade. A smaller travelling
// orthographic frustum gives direct sunlight its current direction and penumbra.
let closeDepth,nearSun,shadeCentre=xyz(),shadeDir=xyz(),shadeAge=-1;
function updateSunPatch(t){
 let u=uniforms;u.castStrength.value=0;
 if(!town||opt.low||u.nightMix.value>.88||u.drizzle.value>.79)return;
 if(!closeDepth){
  closeDepth=new T.WebGLRenderTarget(1536,1536);
  closeDepth.depthTexture=new T.DepthTexture(1536,1536);
  nearSun=new T.OrthographicCamera(-19,19,19,-19,1,113)
 }
 u.castStrength.value=(1-u.nightMix.value)*(1-.97*u.drizzle.value);
 u.castMap.value=closeDepth.depthTexture;
 let sun=u.dir.value,pos=camera.position;
 let mobile=town.actors.some(({root,indoor})=>!indoor&&root.visible&&root.position.distanceToSquared(pos)<142);
 let elapsed=t-shadeAge;
 if(town.shadeStarted&&elapsed>=0&&elapsed<(mobile?.083:1.4)&&shadeCentre.distanceToSquared(pos)<4&&shadeDir.dot(sun)>.99972)return;
 town.shadeStarted=true;shadeAge=t;shadeDir.copy(sun);shadeCentre.copy(pos);
 let source=shadeDir.clone();source.y=max(.389,source.y);source.normalize();
 nearSun.position.copy(pos).addScaledVector(source,59);
 nearSun.lookAt(pos);nearSun.updateMatrixWorld();
 u.castVP.value.multiplyMatrices(nearSun.projectionMatrix,nearSun.matrixWorldInverse);
 let off=[];
 for(let o of scene.children){
  if(!o.visible)continue;
  if(o.isSprite||o.isPoints||o===sky||o===sea||o.material?.transparent||o===town.self?.group||o.userData.noShade){
   o.visible=false;off.push(o)
  }
 }
 scene.overrideMaterial=depthMaterial;
 try{renderer.setRenderTarget(closeDepth);renderer.render(scene,nearSun)}
 finally{scene.overrideMaterial=null;for(let o of off)o.visible=true;renderer.setRenderTarget(null)}
}
const foundShade=`
 uniform sampler2D castMap;uniform mat4 castVP;uniform float castStrength;
 float covered(vec3 point,vec3 normal){
  if(castStrength<.003)return .0;
  vec3 q=(castVP*vec4(point+.021*normal,1.)).xyz*.5+.5;
  float margin=max(abs(q.x-.5),abs(q.y-.5));
  if(margin>.496)return 0.;
  float z=q.z-(.00023+.00044*(1.-abs(dot(normal,dir))));
  vec2 px=q.xy*1536.-.5,uv=(floor(px)+.5)/1536.;vec2 frac=fract(px);
  vec2 h=vec2(1./1536.,0.);
  vec4 m=step(vec4(texture2D(castMap,uv).r,texture2D(castMap,uv+h.xy).r,texture2D(castMap,uv+h.yx).r,texture2D(castMap,uv+h.xx).r),vec4(z));
  return mix(mix(m.x,m.y,frac.x),mix(m.z,m.w,frac.x),frac.y)*(1.-smoothstep(.36,.493,margin));
 }`;
const streetRadiance=`
 if(harbor>.1 && dist<48.){
  vec3 normal=normalize(cross(dFdx(wp),dFdy(wp)));
  float shadeCast=covered(wp,normal),local=1.-smoothstep(12.,28.,dist);
  float emissive=smoothstep(.74,1.21,shade.r)*smoothstep(.18,.43,shade.r-shade.b);
  float angle=max(0.,dot(normal,normalize(dir+vec3(.0,.18,0.))));
  float edge=1.-max(.0,dot(normal,normalize(eye-wp)));
  float wall=1.-abs(normal.y);
  float light=angle*(1.-shadeCast);
  vec3 lit=mix(vec3(1.),vec3(.787,.855,.953),shadeCast);
  lit+=light*mix(vec3(.187,.088,.023),vec3(.132,.113,.089),day);
  c*=mix(vec3(1.),lit,castStrength*local*(1.-emissive));
  if(wp.y>.17&&wp.y<8.2&&wall>.36){
   vec2 texel=vec2(abs(normal.x)>.61?-wp.z:wp.x,wp.y);
   vec4 maps=texture2D(weave,texel*.268);
   float coarse=maps.r-.51;
   c*=1.+(.14*coarse+.093*(maps.b-.52))*local;
   c+=pow(edge,3.2)*(.028+.043*(1.-shadeCast))*hor*local;
   if(harbor>.5&&wp.x>12.48&&wp.x<14.17&&wp.z< -48.&&wp.z> -82.79){
    float blot=smoothstep(.48,.69,maps.r+.118*maps.b+.04*noise(texel*16.));
    float drip=texture2D(weave,texel.yx*vec2(.31,.373)).g;
    float moss=smoothstep(.55,.88,drip+.084*maps.b+.17*coarse);
    c*=1.-(.123*blot+.38*moss+.14*exp(-abs(wp.y-.27)*2.1))*(1.-emissive);
    c+=vec3(.093,.08,.069)*maps.b*max(0.,coarse+.24);
   }
   if(wp.y<3.21){
    float y=wp.y,z=-wp.z;
    float X=harbor<.5?min(abs(wp.x-4.27),abs(wp.x-11.59)):min(abs(wp.x+3.6),abs(wp.x-20.));
    if(X<1.3&&z> -3.&&z<(harbor<.5?18.:38.)){
      float canopy=smoothstep(2.08,3.,y)*exp(-X*1.31);
      c*=1.-.51*canopy*(1.-emissive);
      c+=vec3(.119,.065,.028)*exp(-X*1.68)*emissive;
    }
   }
  }
  if(harbor<.5&&wp.x>4.27&&wp.x<11.59&&wp.z<6.&&wp.z> -23.){
   vec2 at=vec2(wp.x,-wp.z);bool west=wp.x<7.93;
   float a=west?abs(at.x-4.27):abs(11.59-at.x);
   float b=west?min(abs(at.y-1.2),abs(at.y-12.61)):min(abs(at.y-4.),abs(at.y-13.30));
   float lamp=length(vec3(a-.616,wp.y-1.95,b-1.44));
   float scatter=exp(-lamp*1.512);
   float pooled=exp(-length(vec2(1.45*a,b*.77))*.88)*exp(-wp.y*1.25);
   c+=vec3(.394,.153,.029)*(scatter+pooled)*(.49+1.17*nightMix);
   if(wp.y<.062){

    vec4 mat=texture2D(weave,wp.xz*.812);
    
    float side=exp(-abs(a-.96)*1.411);
    c*=1.-.153*side-.18*drizzle-.088*mat.r;
    c+=vec3(.157,.079,.033)*side*nightMix;
   }
  }
 }`;


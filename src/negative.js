// Downsample the actual frame once. RGB holds the bright sources that scatter
// in the lens, A is a logarithmic light reading for the next stop of exposure.
let emulsion=null;
function makeNegative(){
 const lights=new T.WebGLRenderTarget(4,4,{depthBuffer:false,generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter});
 lights.texture.generateMipmaps=true;
 const meter=()=>new T.WebGLRenderTarget(1,1,{depthBuffer:false,minFilter:T.NearestFilter,magFilter:T.NearestFilter});
 const geom=new T.PlaneGeometry(2,2);
 function screenPass(source,inputs){
  const s=new T.Scene();
  const tile=new T.Mesh(geom,new T.ShaderMaterial({uniforms:inputs,depthTest:false,depthWrite:false,
   vertexShader:`varying vec2 at;void main(){at=uv;gl_Position=vec4(position.xy,0.,1.);}`,
   fragmentShader:'varying vec2 at;\n'+source}));
  tile.frustumCulled=false;s.add(tile);return s
 }
 const main=screenPass(`
 uniform sampler2D sceneTex;
 uniform vec2 frame;
 vec4 weighted(vec2 uv){
  vec3 c=texture2D(sceneTex,uv).rgb;
  float v=dot(c,vec3(.257,.641,.102));
  float hot=smoothstep(.678,.976,max(v,max(c.r,c.b)*.89));
  return vec4(c*hot*.87,log2(1.+v*7.)/3.);
 }
 void main(){
  vec2 d=1.04/frame;
  gl_FragColor=.25*(weighted(at+d)+weighted(at-d)+weighted(at+vec2(d.x,-d.y))+weighted(at+vec2(-d.x,d.y)));
 }`,{sceneTex:uniforms.tex,frame:uniforms.res});
 const input={map:{value:lights.texture},lastMeter:{value:null},interval:{value:-1},night:uniforms.nightMix};
 const adapt=screenPass(`
 uniform sampler2D map,lastMeter;uniform float interval,night;
 void main(){
  float sum=0.,mass=0.;
  for(int j=0;j<5;j++)for(int i=0;i<7;i++){
   vec2 pos=(vec2(float(i),float(j))+.5)/vec2(7.,5.);
   vec2 uv=pos-vec2(.5,.475);
   float w=1./(.24+dot(uv,uv)*4.);
   sum+=texture2D(map,pos,4.).a*w;mass+=w;
  }
  // A dark alley stays dark. Metering is deliberately limited to a fraction
  // of a stop and has a longer recovery after a bright exterior.
  float v=sum/mass;
  float reference=mix(.638,.465,night);
  float wanted=clamp(.5+(reference-v)*2.14,.126,.869);
  vec2 old=texture2D(lastMeter,vec2(.5)).rg;
  float before=old.r+old.g/255.;
  float k=interval<0.?1.:1.-exp(-interval*(wanted>before?1.528:3.18));
  float result=255.*mix(before,wanted,k);
  gl_FragColor=vec4(floor(result)/255.,fract(result),v,1.);
 }`,input);
 return {lights,main,input,adapt,current:meter(),other:meter(),state:null,time:-1}
}
function exposeFrame(t,active){
 const u=uniforms;u.useFilm.value=0;
 if(!town||!active||!renderer.capabilities.isWebGL2){if(emulsion)emulsion.state=null;return}
 const m=emulsion??=makeNegative();
 const w=max(4,round(viewW/4)),h=max(4,round(viewH/4));
 const cut=m.state!==town.exposure||m.lights.width!==w||m.lights.height!==h||t<m.time||t-m.time>.35;
 m.lights.setSize(w,h);
 renderer.setRenderTarget(m.lights);renderer.render(m.main,flatCam);
 m.input.interval.value=cut?-1:t-m.time;
 m.input.lastMeter.value=m.current.texture;
 [m.current,m.other]=[m.other,m.current];
 renderer.setRenderTarget(m.current);renderer.render(m.adapt,flatCam);
 m.time=t;m.state=town.exposure;
 u.developed.value=m.lights.texture;u.eyeStop.value=m.current.texture;
 u.useFilm.value=1
}
const filmLight=`
 uniform sampler2D developed,eyeStop;
 uniform float useFilm;
 vec3 expose(vec3 col,vec2 uv){
  vec2 reading=texture2D(eyeStop,vec2(.5)).rg;
  float gain=(reading.x+reading.y/255.-.5)*.318;
  float v=dot(col,vec3(.257,.641,.102));
  vec3 bright=texture2D(developed,uv,2.95).rgb;
  vec3 soft=texture2D(developed,uv,4.18).rgb;
  vec3 veil=texture2D(developed,uv,5.71).rgb;
  // Hold the core of the lamp. Scatter into the darker area around it.
  float blank=1.-smoothstep(.39,.972,v);
  vec3 spill=.071*bright+.117*soft+.129*veil;
  vec3 red=vec3(.135,.029,.008)*max(0.,soft.r-.418*bright.r);
  col+=blank*(spill+red)*(.83+.58*nightMix);
  col*=1.+gain*(1.-.75*smoothstep(.591,.986,v));
  float sat=smoothstep(.647,.964,v);
  col=mix(col,vec3(dot(col,vec3(.3,.593,.107))),sat*.186);
  return col;
 }`;

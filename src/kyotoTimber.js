// Longitudinal grain runs along each piece, including horizontal rails between
// vertical posts. The footprint of the original street stays unchanged.
function cedarBox(x,y,z,w,h,d,col){
 clad(h>max(w,d)?'cedar':'beam',()=>box(x,y,z,w,h,d,col))
}
function roofAndSill(q,i,H){
 const {p,b,bar}=joinery(q),stone='#746d66';
 for(const s of [-1,1]){
  // The beam end is sectioned by collars, with a wooden peg set into its face.
  const t=3.674*s;
  clad('beam',()=>{
   for(let j=0;j<4;j++){
    let len=.12+.073*j;
    b(.34+len*.5,2.522+j*.072,t,len,.076,.186,mul('#69402e',.874+.11*j))
   }
   b(.247,2.239,t,.198,.122,.227,'#58362a')
  });
  clad('copper',()=>{
   for(let h of [.218,.371,2.208]){
    b(.323,h,t,.042,.086,.143,'#675647');
    bar([.343,h,t],[.366,h,t],.021,'#b48252',8)
   }
  });
  // Individual granite blocks, drainage channel and stepping stone.
  clad('slate',()=>{
   for(let j=0;j<6;j++){
    let span=1.201+j*.469;
    b(.41,.061,span*s,.387,.133,.461,mul(stone,.94+.115*cos(7.35*j+i)));
    b(.65,.025,span*s,.062,.058,.461,stone);
    b(.748,.013,span*s,.131,.021,.468,'#342e32');
    b(.866,.023,span*s,.087,.049,.461,'#635d5b')
   }
   b(.264,.03,s*.46,.573,.063,.904,'#948a7e');
   b(.698,.023,s*.457,.273,.044,.901,'#867f77');
  });
  // Circular ends of the lower eave tiles carry a fired-clay ring and rosette.
  clad('slate',()=>{
   for(let j=0;j<16;j++){
    const z=s*(j+.5)*.247;
    bar([1.191,3.069,z],[1.222,3.069,z],.064,'#373844',12);
    bar([1.218,3.069,z],[1.225,3.069,z],.049,'#5b5450',12);
    for(let k=0;k<3;k++){
     let a=tau*k/3;
     bar([1.22,3.069+.021*cos(a),z+.021*sin(a)],[1.231,3.069+.021*cos(a),z+.021*sin(a)],.014,'#36323a',6)
    }
   }
  })
 }
}
const timberFinish=`
 if(surfaceId>3.5&&surfaceId<8.5&&dist<26.){
  vec3 N=normalize(cross(dFdx(wp),dFdy(wp)));
  vec3 V=normalize(eye-wp);
  float fresnel=pow(1.-clamp(dot(N,V),0.,1.),2.);
  vec2 at=abs(N.y)>.68?wp.xz:vec2(abs(N.x)>.61?wp.z:wp.x,wp.y);
  float range=1.-smoothstep(9.,26.,dist);
  vec4 patchy=texture2D(weave,at*.41);
  float wet=drizzle*(.54+.42*patchy.r);
  float pool=(1.-smoothstep(.02,.633,wp.y+.13*(patchy.r-.53)));
  vec3 refLight=mix(hor,zen,.488+.412*reflect(-V,N).y);
  vec3 old=c;
  if(surfaceId<5.5){
   vec2 grain=surfaceId<4.5?at.yx:at;
   float knot=texture2D(weave,grain*vec2(.331,1.26)).r;
   float arc=grain.y+.024*knot+.01*patchy.b+.004*sin(grain.x*4.);
   vec4 strip=texture2D(weave,vec2(grain.x*.389,arc*.806));
   vec4 fibres=texture2D(weave,vec2(grain.x*.613,arc*2.2));
   float dark=(strip.g-.52)*.92+(strip.r-.54)*.331+(fibres.g-.5)*.528;
   float crack=(1.-smoothstep(.246,.364,strip.g))*smoothstep(.29,.62,knot);
   float wax=smoothstep(.25,.71,patchy.r+.23*strip.g);
   old*=1.+dark-.171*crack-.249*pool-.148*wet;
   old+=vec3(.071,.042,.024)*wax*max(.0,strip.g);
   old+=refLight*fresnel*(.041+.194*wet)*wax;
   old+=vec3(.115,.084,.063)*smoothstep(.649,.824,fibres.b)*pool;
  }else if(surfaceId<6.5){
   float trail=texture2D(weave,at*vec2(1.49,.096)).r;
   float fleck=texture2D(weave,at*1.51).b;
   old*=.927+.137*patchy.r+.259*(fleck-.51)-(.151+.119*drizzle)*smoothstep(.59,.836,trail);
   old+=vec3(.073,.067,.059)*smoothstep(.692,.871,fleck);
  }else if(surfaceId<7.5){
   float salt=smoothstep(.519,.692,patchy.r+.43*(patchy.b-.47)+pool*.115);
   old=mix(c,vec3(.204,.361,.331)*(.82+.18*day),salt*.91);
   old+=refLight*(.042+.26*fresnel)*(1.-.4*salt);
   old+=vec3(.143,.077,.038)*(1.-salt)*max(.0,N.y);
  }else{
   old*=.946+.357*(patchy.b-.5)-.227*wet;
   old+=refLight*(.032+.23*fresnel)*(.663+wet);
   old+=vec3(.94,.81,.67)*.221*wet*pow(max(.0,dot(reflect(-V,N),dir)),31.);
  }
  c=mix(c,old,range);
 }`;

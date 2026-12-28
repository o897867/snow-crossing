// One material index per triangle. The colour remains independent of the
// surface, including in the canal reflection and the coarse street batches.
const finishKind={tuff:1,brick:2,iron:3,cedar:4,beam:5,plaster:6,copper:7,slate:8,sakura:9,fir:10,quay:11};
function clad(name,work){
 const prev=G.finish;G.finish=finishKind[name];
 try{return work()}finally{G.finish=prev}
}
// A recessed bed and four sloped arrises. Shared mortar is supplied by the
// existing backing wall, so this needs fewer triangles than a solid cuboid.
function hewn(x,h,z,s,w,H,d,col,brick=false){
 const A=w*.5,B=H*.5,k=x*14.831+h*16.21+z*2.143;
 let lip=min(.019,A*.18,B*.143)*(brick?.62:1.);
 const ring=(depth,bevel)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,b],i)=>
  [x+s*depth,h+b*(B-bevel*(.86+.29*cos(k+i))),z+a*(A-bevel*(1.+.38*sin(k*7.+i)))]);
 const back=ring(0,0),top=ring(d,lip);
 face(...top,col);
 for(let j=0;j<4;j++){
  let i=(j+1)%4;
  face(back[j],top[j],top[i],back[i],mul(col,[.586,.889,1.194,.796][j]))
 }
}
function dockSill(q,i){
 const {b,p,bar}=joinery(q);
 // Salt-stained thresholds and iron anchors with recessed square nuts.
 clad('tuff',()=>{
  for(let j=-1;j<=1;j++){
   b(.348,.026,j*.64,.699,.052,.631,mul('#958d86',.91+.066*cos(j*5.+i)));
   b(.676,.057,j*.64,.028,.014,.629,'#afa99e')
  }
 });
 for(let side of [-1,1]){
  const t=3.614*side;
  clad('iron',()=>{
   for(let h of [1.051,1.623]){
    b(.281,h,t,.039,.132,.104,'#4d4140');
    bar([.282,h,t],[.329,h,t],.024,'#aa7d4f',6)
   }
   b(1.216,.013,t,.683,.018,.472,'#231f25');
   for(let s of [-1,1])b(1.216,.027,t+.223*s,.681,.017,.032,'#766b5e');
   for(let j=0;j<11;j++){
    let depth=.946+j*.054;
    b(depth,.026,t,.027,.016,.437,'#5d5653')
   }
  });
  for(let j=0;j<5;j++){
   let z=side*(3.117+j*.157),r=.158+.073*sin(j*6.12+i*7.8);
   oval(...p(.487,.065,z),.24,r,.134,'#dbe1ea',8)
  }
 }
}
const mineralFinish=`
 if(surfaceId>.5&&surfaceId<3.5&&dist<32.){
  vec3 N=normalize(cross(dFdx(wp),dFdy(wp)));
  vec3 V=normalize(eye-wp);
  vec2 at=abs(N.y)>.69?wp.xz:vec2(abs(N.x)>.65?wp.z:wp.x,wp.y);
  float closeUp=1.-smoothstep(11.,32.,dist);
  vec4 aggregate=texture2D(weave,at*vec2(.717,.922));
  vec4 coarse=texture2D(weave,at*vec2(.299,.373));
  float salt=(aggregate.b-.5)*.318+(coarse.r-.48)*.476;
  float run=texture2D(weave,at*vec2(.893,.093)).r;
  float wet=1.-smoothstep(.039,.713,wp.y+.21*(run-.59));
  if(surfaceId<2.5){
   float porous=1.-smoothstep(.24,.391,aggregate.b);
   float bedding=texture2D(weave,vec2(at.x*.18,at.y*.86+.017*coarse.r)).g;
   float flake=smoothstep(.679,.821,aggregate.a)*smoothstep(.483,.72,coarse.b);
   float weather=(run-.51)*.45+salt+.22*(bedding-.5)-.176*porous+.116*flake;
   vec3 mineral=surfaceId<1.5?vec3(.087,.073,.059):vec3(.116,.059,.032);
   vec3 old=c*(1.+weather-.234*wet)+mineral*(coarse.b-.47);
   old+=vec3(.126,.141,.161)*smoothstep(.56,.776,aggregate.r+.136*aggregate.b)*(.53+wet);
   float light=max(0.,dot(dir,N));
   old+=sun*.081*light*flake*(1.-nightMix);
   c=mix(c,old,closeUp);
  }else{
   float rust=smoothstep(.49,.69,coarse.r+.41*(aggregate.b-.47)+wet*.23);
   float shine=pow(1.-clamp(dot(N,V),0.,1.),2.);
   vec3 old=mix(c,vec3(.353,.184,.109)*(.76+.24*day),rust*.56);
   old+=mix(zen,hor,.62)*(.145*shine+.119*max(0.,N.y))*(1.-rust);
   c=mix(c,old*(1.+salt),closeUp);
  }
 }`;

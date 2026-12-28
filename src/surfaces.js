// Seamless octave tile. Channels carry coarse figure, directional grain, aggregate and grit.
// Mipmaps keep distant roof tiles calm when the player moves.
let grainTile;
function fibres(){
 if(grainTile)return grainTile;
 let size=512,bytes=new Uint8Array(size*size*4),fields=[],s=987;
 for(let i=0;i<8;i++){
  let w=4<<i,floats=new Float32Array(w*w);
  for(let j=0;j<w*w;j++){s=(s*1664525+1013904223)>>>0;floats[j]=s/4294967296}
  fields.push([w,floats])
 }
 function n(o,x,y){
  let [w,f]=fields[o];x*=w;y*=w;
  let i=floor(x),j=floor(y),u=sm(x-i),v=sm(y-j),m=w-1;
  let p=w*(j&m),q=w*((j+1)&m),l=i&m,r=(i+1)&m;
  return lerp(lerp(f[p+l],f[p+r],u),lerp(f[q+l],f[q+r],u),v)
 }
 for(let j=0;j<size;j++)for(let i=0;i<size;i++){
  let x=i/size,y=j/size,a=n(0,x,y),b=n(1,x,y),h=n(2,x,y),k=n(3,x,y),f=n(4,x,y),m=n(5,x,y),q=n(6,x,y),d=n(7,x,y);
  let broad=.44*a+.26*b+.15*h+.08*k+.07*f;
  let w=y+.022*n(0,x,y*3)+.0091*b+.0019*h;
  let u=n(1,x,w*32),v=n(2,x,w*16);
  let g=.23*v+.19*u+.12*h+.12*sin(tau*94*w+.6*v)+.21*n(0,x,w*30)+.12*d+.06;
  let to=(j*size+i)*4;
  bytes[to]=255*clamp(broad);bytes[to+1]=255*clamp(g);
  bytes[to+2]=255*clamp(.21*k+.24*f+.24*m+.18*q+.13*d);bytes[to+3]=255*d
 }
 let a=grainTile=new T.DataTexture(bytes,size,size);
 a.wrapS=a.wrapT=T.RepeatWrapping;a.minFilter=T.LinearMipmapLinearFilter;a.magFilter=T.LinearFilter;
 a.generateMipmaps=true;a.anisotropy=min(renderer.capabilities.getMaxAnisotropy(),4);a.needsUpdate=true;return a
}
const fineDetail=`
 if(harbor>.1&&dist<29.){
   vec3 norm=normalize(cross(dFdx(wp),dFdy(wp)));
   float across=abs(norm.y);
   vec2 tile=across>.68?wp.xz:vec2(abs(norm.x)>.66?wp.z:wp.x,wp.y);
   float local=1.-smoothstep(9.,29.,dist);
   vec4 grit=texture2D(weave,tile*.64);
   float mineral=grit.b-.5;
   float ground=wp.y;
   bool snowy=harbor>.5&&across>.81&&shade.b>.518&&shade.r>.45;
   if(snowy&&ground<.11&&ground>-.1){
    float edge=abs(wp.x+.55);
    vec4 boot=texture2D(weave,wp.xz*vec2(.297,.141));
    float slush=smoothstep(.52,.68,boot.r+min(.11,edge*.028)+.54*mineral);
    float drift=smoothstep(.43,.66,grit.r+.28*mineral+.065*sin(wp.z*2.1)+.13*slush);
    vec3 powder=mix(vec3(.84,.88,.95),vec3(.34,.461,.675),nightMix)*(.92+mineral*.34+(grit.a-.5)*.064);
    float gloss=pow(max(0.,dot(reflect(normalize(wp-eye),vec3(0.,1.,0.)),dir)),32.);
    float chips=smoothstep(.963,1.,grit.a)*smoothstep(.23,.63,boot.g);
    vec3 ice=powder*(.74+.093*grit.r)+vec3(1.,.62,.343)*gloss*.81+sun*chips*.48;
    vec3 walked=mix(ice,powder,.23+drift*.69);
    float cover=smoothstep(.23,.83,.48+drift*.36+.31*slush+mineral*.27);
    c=mix(c,walked*(.81+.39*c),local*cover*.478);
    c*=1.0+mineral*.36*local;
    c+=vec3(.5,.338,.19)*gloss*(.13+boot.r)*local;
   }else if(surfaceId<.5&&shade.r>shade.b*1.22&&shade.r<.899&&shade.b<.469&&shade.g<.62){
    vec2 axis=across>.64?tile:tile.yx;
    vec4 board=texture2D(weave,axis*vec2(.674,1.47));
    float grain=(board.g-.52)*.78+(grit.r-.5)*.54;
    vec2 panel=axis*vec2(1.11,6.5);float rim=abs(fract(panel.y)-.5);
    float joins=smoothstep(.481,.499,rim);float contrast=1.-smoothstep(2.,13.,dist);
    float nick=step(.836,grit.a)*smoothstep(.24,.51,board.b)*.062;
    c*=1.+local*(grain-.091+mineral*.25-joins*.19*contrast+nick);
    c+=vec3(.08,.06,.03)*board.b*pow(1.-abs(dot(norm,normalize(eye-wp))),3.)*local;
   }else if(across>.78&&harbor<.5&&shade.g<.83){
    float stain=grit.r-.51;
    float fissure=smoothstep(.21,.47,grit.b);
    c*=1.+local*(stain*.51+mineral*.446-.169*(1.-fissure)+.11*(grit.a-.5));
    if(wp.x>4.27&&wp.x<11.59&&wp.y<.12&&wp.z> -23.){
     vec2 cell=vec2(0.,(-wp.z+11.9305)/.661);
     cell.x=(wp.x-4.714+.4595-mix(-.09,.19,mod(floor(cell.y),2.)))/.919;
     vec2 edge=abs(fract(cell)-.5);
     float crack=smoothstep(.482,.497,max(edge.x,edge.y)+mineral*.034);
     c*=1.-crack*.247*local;
    }
   }else{
    c*=1.+local*(mineral*.213+(grit.r-.5)*.172+(grit.a-.5)*.058);
   }
   if(ground>-.02&&ground<3.06){
    float z=-wp.z;bool west=wp.x<7.;
    float inset=harbor>.5?(west?-wp.x-3.6:wp.x-20.):(west?4.27-wp.x:wp.x-11.59);
    float dz=harbor>.5?(west?min(min(abs(z-6.),abs(z-14.4)),min(abs(z-25.6),abs(z-34.))):min(abs(z-10.),abs(z-30.))):(west?min(abs(z-1.2),abs(z-12.61)):min(abs(z-4.),abs(z-13.3)));
    if(inset>0.&&inset<6.91&&dz<3.92){
     float beam=exp(-length(vec3(inset-1.37,wp.y-2.24,dz-2.50))*.94)+exp(-length(vec3(inset-4.36,wp.y-2.28,dz-1.38))*.827);
     float rim=min(min(6.95-inset,3.93-dz),abs(2.99-wp.y));
     float direct=exp(-abs(dz-2.44)*.864)*exp(-inset*.849);
     float light=max(.0,dot(norm,normalize(vec3((west?1.:-1.)*(inset-1.33),2.44-wp.y,0.))));
     c*=vec3(.76,.69,.648)*(.73+.27*smoothstep(0.,.57,rim))+.798*beam*vec3(1.38,1.14,.94);
     c+=beam*(.34+.66*light)*vec3(.165,.092,.039)+vec3(.11,.134,.159)*direct;
     if(ground<.12)c*=1.-.166*exp(-abs(inset-4.18)*2.);
    }
   }
 }
`;
// Screen-space contact shading reconstructs a local plane from neighbouring samples.
const contactPass=`
 float linearZ(vec2 uv){float d=texture2D(zBuffer,uv).x;return .045/(1.-d*.999839286);}
 vec3 camP(vec2 uv,float z){return vec3((2.*uv-1.)*persp*z,-z);}
 float proximity(vec2 uv,float z){
   vec2 px=1./res;
   vec3 P=camP(uv,z);
   vec2 dx=vec2(px.x,0.),dy=vec2(0.,px.y);
   vec3 rx=camP(uv+dx,linearZ(uv+dx))-P,lx=P-camP(uv-dx,linearZ(uv-dx));
   vec3 ry=camP(uv+dy,linearZ(uv+dy))-P,ly=P-camP(uv-dy,linearZ(uv-dy));
   vec3 n=normalize(cross(abs(rx.z)<abs(lx.z)?rx:lx,abs(ry.z)<abs(ly.z)?ry:ly));
   float R=clamp(z*.126,.069,.528);
   vec2 unit=vec2(1.,0.);float a=0.;
   for(int i=0;i<13;i++){
    unit=mat2(-.73737,.67549,-.67549,-.73737)*unit;
    float b=(float(i)+2.)/15.;
    vec2 tap=uv+unit*(R*b*b*.51/z)/persp;
    vec3 diff=camP(tap,linearZ(tap))-P;
    float len=length(diff);
    a+=max(0.,dot(n,diff)/max(.001,len)-.079)*(1.-smoothstep(R*.28,R,len));
   }
   return 1.-.119*min(4.3,a);
 }
`;

// Street characters use their own smooth normals and local coordinates. Nothing in
// this material is projected from the wall atlas. All model coordinates face +s.
function figureSurface(){
 if(town.dye)return town.dye;
 return town.dye=shader(`
 attribute vec4 fibre;varying vec4 ink;varying vec3 worldN,p,local;
 void main(){
  ink=fibre;local=position;
  p=(modelMatrix*vec4(position,1.)).xyz;
  worldN=normalize(vec3(vec4(normalMatrix*normal,0.)*viewMatrix));
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
 }`,`
 varying vec4 ink;varying vec3 worldN,p,local;
 uniform sampler2D occlusion;uniform mat4 shadowVP;
  ${foundShade}
  ${streetBounce}
  ${complexion}
  ${materialScan}
 void main(){
  if(flip>.5&&p.y<lake-.01)discard;
  if(flip>1.5&&p.y<(flip>2.5?3.254:.053))discard;
  vec3 look=normalize(cameraPosition-p);
  vec3 n=normalize(worldN);
  if(dot(look,n)<0.)n=-n;
  float vn=clamp(dot(n,look),0.,1.),d=distance(cameraPosition,p);
  float soft=max(0.,dot(n,dir)*.57+.43);
  vec3 coord=(shadowVP*vec4(p,1.)).xyz*.5+.5;
  float occ=0.;
  if(coord.x>.002&&coord.x<.998&&coord.y>.002&&coord.y<.998)
    occ=step(texture2D(occlusion,coord.xy).r,coord.z-.0006);
  occ=mix(occ,covered(p,n),castStrength*.81);
  float type=ink.w;
  vec3 tint=ink.rgb;
  float hair=step(1.5,type)*(1.-step(2.5,type));
  float face=step(7.5,type)*(1.-step(8.5,type));
  float skin=step(.5,type)*(1.-step(1.5,type))+face;
  float gloss=step(2.5,type)*(1.-step(3.5,type));
  float robe=step(3.5,type)*(1.-step(4.5,type));
  float rim=pow(1.-vn,3.1);
  vec3 key=normalize(vec3(.67,.68,-.34)+dir*.37);
  float sky=.51+.25*n.y+.19*dot(key,n);
  float wx=harbor>.5?min(abs(p.x+3.6),abs(p.x-20.)):min(abs(p.x-4.27),abs(p.x-11.59));
  float lit=exp(-wx*.43)*(.72+.28*sin(p.z*1.72));
  float bounce=lit+.34*nightMix+(.14+.08*nightMix)*max(0.,-n.y);
  vec3 f=mix(vec3(.83,.829,.87),vec3(.55,.61,.81),nightMix)+vec3(.35,.32,.289)*(sky-.37);
  f+=day*(1.-.63*occ)*soft*vec3(.27,.229,.142)+bounce*vec3(.34,.178,.075);
  vec3 c=tint*f;
  float mid=smoothstep(-.95,.73,dot(n,normalize(vec3(-.59,.52,.61))));
  c*=.827+.179*mid;
  c*=1.-.077*max(0.,-n.y);
  if(skin>.5)c=skinLight(tint,n,look,key,occ,d,face);

  float shine=pow(max(.0,dot(reflect(-key,n),look)),17.);
  c+=skin*(.009+.031*soft)*vec3(1.,.52,.37)+(.19*gloss+.01*skin)*shine;
  c+=rim*(.016+.104*soft+.04*day)*mix(hor,vec3(1.,.86,.66),.48);
  if(hair>.5){
    float band=pow(max(0.,1.-abs(n.y-.28)),8.);
    c+=vec3(.078,.067,.062)*(band*(.44+.56*soft)+shine*.396);
    vec2 uv=vec2(local.y*2.47,atan(local.x,-local.z)*.751+.37*local.y);
    c*=.924+.199*texture2D(weave,uv).g;
    if(d<4.){
     vec2 strand=vec2(atan(local.x,-local.z),local.y);
     float flow=strand.x+.41*sin(strand.y*8.+strand.x*.448);
     vec4 fibreMap=texture2D(weave,vec2(strand.y*1.61,flow*.31));
     float silk=pow(max(0.,1.-abs(n.y-.34)),9.);
     float brushLine=.76*fibreMap.g+.24*fibreMap.b;
     c*=.836+.347*brushLine;
     vec3 tangent=normalize(vec3(.001,1.,.002)-n.y*n);
     vec3 H=normalize(dir+look);
     float orient=dot(H,tangent);
     float tilt=orient-.076-.103*(fibreMap.b-.5);
     float scatter=exp(-tilt*tilt*33.)+.27*exp(-43.*(orient+.17)*(orient+.17));
     c+=vec3(.047,.041,.037)*silk*(.45+brushLine)*soft;
     c+=scatter*(.33+brushLine)*mix(vec3(.029,.025,.023),sun*.113,soft*(1.-occ)*(1.-nightMix));
    }
  }
  if(d<7.&&(type<.5||(type>3.5&&type<5.5))){
    vec2 xy=vec2(local.x+.47*local.z+local.y*.15,local.y);
    vec4 g=texture2D(weave,xy*vec2(4.,5.6));
    c*=1.+(g.b-.5)*.334+(g.a-.5)*.11+(g.r-.5)*.21;
    if(surveyOn>.5&&d<4.7){
     // Keep the herringbone weave in each piece's local frame as joints turn.
     vec2 grain=vec2(local.x+local.z*.793,local.y)*3.73;
     vec4 m=scan(10.,grain,dFdx(grain),dFdy(grain));
     vec3 H=normalize(key+look);
     float lift=m.r*H.x+m.g*H.y;
     float visibility=1.-smoothstep(1.6,4.7,d);
     float fuzz=pow(1.-vn,2.74)*(.013+.031*soft);
     c*=1.+visibility*(m.b*.937+lift*.331);
     c+=visibility*fuzz*(.53+tint);
    }
    if(type>4.5){
     float row=local.y*242.;
     float thread=local.x*430.+local.z*397.;
     float woven=sin(thread+2.*cos(row))*.047+cos(row)*.043;
     float bands=smoothstep(.72,.86,abs(sin(40.*local.y+local.z*1.97)));
     c*=.943+(.47*bands-.26)*.185+(.57+g.a*.69)*woven*(1.-smoothstep(1.3,3.1,d));
    }
    if(robe>.5){
      vec2 st=vec2(atan(local.x,-local.z)*1.48,local.y*9.);
      st.x+=.49*floor(st.y);float seed=hash(floor(st));
      vec2 a=fract(st)-.5;float rho=.15+.046*cos(atan(a.y,a.x)*5.+seed*7.);
      float petal=1.-smoothstep(.008,.038,abs(length(a)-rho));
      float wave=abs(fract(6.*length(vec2(a.x,a.y+.49)))-.5);
      c*=1.+.114*(1.-smoothstep(.041,.14,wave))*step(.24,seed);
      float bud=1.-smoothstep(.013,.079,length(a));
      c=mix(c,c*.87+vec3(.36,.27,.158)*f,(petal+bud)*.8*step(.49,seed));
    }
  }
  if(type>5.5&&type<6.5)c=max(c,tint*.94);
  bool cornea=type>6.5&&type<7.5;
  if(cornea)c=wetEye(tint,f*(.912-.207*occ),look,n);
  if(d<12.&&lanterns>.001){
   vec3 practical=warmKey(p,n,look,.124+gloss*.51+skin*.32+(cornea?.7:0.));
   vec3 coating=cornea?vec3(.246):(.56+.47*tint)*(1.-.29*skin);
   c+=practical*coating*(.86+rim*.43)*(1.-smoothstep(8.,12.,d));
  }
  if(skin>.5){
   vec3 hot=max(c-.566,0.);
   c=min(c,vec3(.566))+hot/(1.+2.28*hot);
   c*=vec3(.979,.976,.967);
  }
  c=mix(c,haze,1.-exp(-pow(d*(fogD+drizzle*.006),2.)));
  gl_FragColor=vec4(c,1.);
 }`,{side:T.DoubleSide})
}
// Sweep a sequence of elliptical cross sections, or a seam along a spatial curve.
// Share vertices within each patch so curved shoulders, cheeks and cuffs catch light.
function tailoring(parent,work){
 const p=[],c=[],I=[];
 function patch(m,n,fn,col,K=0,loop=false){
  let base=p.length/3,cols=loop?m:m+1;
  for(let j=0;j<=n;j++)for(let i=0;i<cols;i++){
   let [x,y,s,cl=col,k=K]=fn(i/m,j/n,j,i);
   p.push(x,y,-s);let cc=rgb(cl);c.push(cc[0],cc[1],cc[2],k);
   if(i<m&&j<n){let a=base+j*cols+i,b=base+j*cols+(i+1)%cols;I.push(a,b,a+cols,a+cols,b,b+cols)}
  }
 }
 function lathe(rows,col,K=0,N=14,wave=0){
  patch(N,rows.length-1,(u,v,j)=>{
   let [y,a,b,z=0,x=0,g=1]=rows[j],t=u*tau;
   let fold=1+wave*(cos(7*t+y*4)+.48*sin(4*t-y*6));
   if(K===0&&wave&&a>.038){
    const pressure=sm((.27-abs(y+.109))/.164);
    const crease=cos(79*y+1.83*sin(2*t)-.37*cos(5*t));
    fold+=pressure*wave*(.83*crease+.42*sin(13*t+y*15));
    g*=1.-pressure*(.037-.05*crease);
   }
   return [x+sin(t)*a*fold,y,z+cos(t)*b*fold,mul(col,g*(1+.047*cos(t+1.2)))]
  },col,K,true)
 }
 function egg(x,y,z,w,h,d,col,K=0,N=10){
  let n=max(4,round(N*.55));
  patch(N,n,(u,v)=>{let t=u*tau,b=PI*(v-.5);return [x+w*cos(b)*sin(t),y+h*sin(b),z+d*cos(t)*cos(b)]},col,K,true)
 }
 function cord(pts,w,col,K=0,N=5){
  let last,ax,bx;
  patch(N,pts.length-1,(u,v,j,i)=>{
   let at=pts[j];if(i===0){
    let a=pts[max(0,j-1)],b=pts[min(pts.length-1,j+1)],r=xyz(b[0]-a[0],b[1]-a[1],b[2]-a[2]).normalize();
    ax=last||xyz(0,0,1);if(abs(ax.dot(r))>.94)ax=xyz(0,1,0);
    bx=xyz().crossVectors(r,ax).normalize();ax=xyz().crossVectors(bx,r).normalize();last=ax
   }
   let l=(at[3]??1)*w,co=cos(u*tau)*l,si=sin(u*tau)*l;
   return [at[0]+co*ax.x+si*bx.x,at[1]+co*ax.y+si*bx.y,at[2]+co*ax.z+si*bx.z]
  },col,K,true)
 }
 work({lathe,egg,cord,patch});
 let g=new T.BufferGeometry();
 g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('fibre',new T.Float32BufferAttribute(c,4));g.setIndex(I);
 g.computeVertexNormals();
 let o=new T.Mesh(g,figureSurface());parent.add(o);return o
}
function personStyle(id,cloth,wrap,indoor){
 let k=town.kyo,old=[13,23,53,57].includes(id)||(!k&&id===4);
 let female=id===77||id===79||id===75||id===74&&k||(k?[0,2,5,10,12,14,20,21,22,23,26,28,62,65]:[0,2,4,5,11,14,15,16,20,23,24,26,28,53,55,57,62,63]).includes(id);
 let robe=k&&[0,2,5,10,12,14,20,23,26,28,63,77].includes(id);
 let hair=(old?['#62606a','#908783','#b2a49a']:['#342326','#28202a','#57342c','#33232a','#322428','#453028'])[id%(old?3:6)];
 let base=['#f1b495','#d9987b','#e9af90','#d99a77','#edb89b','#de9c7b','#dfab8d'][(id*3+(female?2:0))%7];
 let style={k,female,old,robe,hair,indoor,id,
  skin:blend(base,female?'#ffddc1':'#eeb99d',female?.44:.19),
  tail:female&&!robe&&!old&&id%3!==2,
  cap:!k&&!indoor&&!old&&[1,2,5,56,22,44,77].includes(id),
  beret:!indoor&&!robe&&!old&&(id===0||id%6===3&&id!==75),
  chef:indoor&&(k?[0,2,4]:[0,2,5]).includes(id-10),
  lens:[3,4,13,24,53,54,65,42].includes(id),
  jacket:blend(cloth,robe?'#732b3e':'#272431',indoor?.07:robe?.075:.21),
  trim:blend(wrap,'#d6b79e',.18),
  pants:['#403e4b','#354256','#534547','#383846'][id%4]};
 return style
}


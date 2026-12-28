// A street room has an inside, a moving glass sash and two distinct acoustic states.
function glassPane(node,x,y,z,w,h,warm=0){
 const geo=new T.PlaneGeometry(w,h);
 let m=shader(`varying vec2 st;varying vec3 point;
 void main(){st=uv;vec4 p=modelMatrix*vec4(position,1.);point=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}`,`
 varying vec2 st; varying vec3 point;
 uniform float paperLight;uniform sampler2D paneScene;uniform mat4 paneClip;uniform vec2 paneLocation;
 void main(){
  float d=length(cameraPosition-point);
  if(d>17.||flip>.1)discard;
  vec2 q=st*vec2(1.,1.18),e=min(st,1.-st);
  float rag=texture2D(weave,q*.584).r;
  float mist=1.-smoothstep(.01,.136,min(e.x,e.y)+.095*(rag-.51));
  float g=0.;
  for(int j=0;j<2;j++){
   float scale=j==0?1.:.43;
   vec2 cell=q*vec2(92.,81.)*scale;
   float a=hash(vec2(floor(cell.x),.43));
   cell.y+=tm*(.02+step(.64,a)*(.72+a*1.618))*(.83+.42*sin(tm+a*42.));
   float flag=hash(floor(cell));
   vec2 p=fract(cell)-.5+vec2(flag-.5,a-.5)*.41;
   p.y*=.62;
   float shape=length(p);
   g+=step(.847,flag)*(.7*smoothstep(.104,.048,shape)+.41*exp(-abs(shape-.14)*27.))*(.4+.6*clamp(.3+p.y*3.,0.,1.));
  }
  vec3 view=normalize(cameraPosition-point);
  float sheen=.023+.206*pow(1.-abs(view.x),2.);
  vec3 ref=mix(vec3(.78,.886,.94),vec3(1.,.696,.341),nightMix*(.31+.31*rag));
  float frozen=harbor>.5?1.:.33;
  float fleck=smoothstep(.741,.838,texture2D(weave,q*2.07).b);
  ${glassSheen}
  float fibre=texture2D(weave,vec2(st.x*1.1,st.y*.7)).b;
  float paper=paperLight*(.75+.25*rag+.23*fibre);
  vec3 backing=vec3(.99,.696,.349)*(.79+.29*fibre+.06*rag);
  float opacity=sheen+mist*(.14+frozen*.229)+.061*fleck+g*drizzle*.8;
  gl_FragColor=vec4(mix(ref+g*.19,backing,paper/(paper+opacity+.001)),min(.934,opacity+paper));
 }`,{transparent:true,depthWrite:false,side:T.DoubleSide});
 m.uniforms={...uniforms,...glazing(),paperLight:{value:warm}};
 let o=new T.Mesh(geo,m);(town.glassMeshes??=[]).push(o);o.rotation.y=PI/2;o.position.copy(v(x,y,z));node.add(o);
}
function streetWindow(q,i,j){
 let {x,z,s}=q,X=u=>x-u*s,mid=z+j*2.431;
 let wood='#573426',gold='#b38a4f';
 let sash=attachTo(scene);sash.userData.dynamic=true;
 let a={sash,x,z:mid,s,q,j,open:false,value:0,room:i};
 (town.sashes??=[]).push(a);
 const beamAt=(u,y,d,w,h,l,c)=>box(X(u),y,mid+j*d,w,h,l,c);
 glassPane(sash,X(.044),1.421,mid-j*.65,1.365,1.321);
 glassPane(scene,X(-.028),1.421,mid+j*.725,1.431,1.321);
 separate(()=>{
  for(let d of [-1.36,.048])beamAt(.047,1.416,d,.056,1.367,.059,wood);
  for(let y of [.768,2.073])beamAt(.044,y,-.654,.078,.061,1.44,wood);
  beamAt(.093,1.279,-1.356,.048,.237,.03,gold);
  beamAt(.119,1.28,-1.356,.033,.178,.029,'#543c25')
 },sash);
 for(let d of [-1.448,.082,1.437])beamAt(-.052,1.468,d,.123,1.618,.061,wood);
 for(let h of [.746,2.11,2.318])beamAt(.036,h,0,.279,.052,2.998,wood);
 for(let l=-6;l<=6;l++)beamAt(-.004,2.212,l*.203,.128,.201,.027,wood);
 for(let d of [-1.315,1.311]){
  for(let k=0;k<6;k++)beamAt(.164+.038*sin(k*2),1.68,d+.046*k*Math.sign(d)*-1,.079,1.298,.059,k%2?'#c9a879':'#e6cc9c');
  beamAt(.17,1.231,d-.12*Math.sign(d),.144,.081,.343,q.col)
 }
 for(let u of [-.087,.086])beamAt(u,.718,0,.01,.036,2.78,brassTone);
 updates.push((time,dt)=>{
  let target=a.open?1:0;
  if(a.value!==target){
   if(time>a.start+.151)a.value=clamp(a.value+(a.open?1:-1)*dt*1.671);
   sash.position.z=-j*sm(a.value)*1.317
  }
 });
 if(j<0){
  let action=spot(X(.13),mid+j*(-.811),'拉开窗扇',()=>slideSash(a),1.81,1.28,i);
  action.window=a;a.action=action
 }
}
function slideSash(a){
 let s=town.self;if(!a||!s||elapsed<(s.again??-1))return;
 s.again=elapsed+.59;s.window=a;s.reachAt=elapsed;a.open=!a.open;a.start=elapsed;
 if(a.action)a.action.name=a.open?'合上窗扇':'拉开窗扇';
 filteredNoise(.628,.088,553,-.33);filteredNoise(.477,.067,1361,.13,.064,'bandpass',.71);
 filteredNoise(.109,.152,273,.21,.589,'lowpass',.53);
 if(town.kyo)note(90,.219,.022,1.01)
}
function nearestWindow(){
 let t=town;
 if(t.room<0||!t.sashes)return;
 return t.sashes.find(a=>a.room===t.room&&a.j===-1&&hypot(player.x-a.x,player.z-a.z)<2.16)
}
function openAir(){
 let t=town;
 if(t.room<0)return 1;
 let a=t.sashes?.find(w=>w.room===t.room&&w.open);
 return a?.value||0
}
function roomCraft(q,i,store){
 let {x,z,s,col}=q,X=u=>x-u*s;
 const b=(u,y,d,w,h,l,c)=>box(X(u),y,z+d,w,h,l,c),
 C=(u,y,d,r,h,c,rt=r,n=10)=>cyl(X(u),y,z+d,r,rt,h,c,n),
 str=(u,y,d,w,h,t,bg,fg)=>sign(X(u),y,z+d,w,h,t,bg,fg,s*PI/2,false);
 let ky=town.kyo,tea=ky&&i===0,cafe=!ky&&i===4;
 let wood='#543021',oak='#915436',brass='#c58b4b',bone='#ecd8ab',blue='#486068',deep='#202b2a';
 let tone=[deep,'#475357','#785348','#6f5541','#41281e'][i%5];
 for(let k of [-1,1]){
  for(let j=0;j<13;j++)b(.337+j*.531,.537,3.774*k,.516,.757,.049,j%2?'#77442c':'#855236');
  for(let m of [1.062,2.589])b(3.47,m,k*3.722,6.51,.058,.083,wood);
  b(3.81,2.66,k*3.362,.084,.616,.129,wood);
  b(4.11,2.44,k*3.362,.721,.093,.129,wood);
  b(3.74,1.421,k*3.29,.158,2.917,.148,oak);
  b(3.74,.257,k*3.29,.209,.482,.198,wood);
  for(let h of [.41,2.113,2.173])b(3.74,h,k*3.29,.194,.027,.19,brass);
  for(let j=0;j<7;j++){
   let d=(1.105+j*.331)*k;
   C(6.044,1.082,d,.083,.272,[blue,'#3b5640','#93422a','#d8c582'][j%4],.071);
   C(6.044,1.354,d,.071,.058,deep,.035);C(6.044,1.41,d,.032,.072,brass);
   C(6.044,1.118,d,.083,.104,bone,.082)
  }
  b(6.02,1.601,k*1.979,.48,.064,2.37,wood);
  for(let j=0;j<13;j++){
   let d=(.973+j*.171)*k;
   let h=.117+sin(i+j*8)*.028;
   C(6.009,1.635,d,.051,h,j%3?col:brass,.072);C(6.009,1.638+h,d,.071,.014,brass)
  }
  // Small goods hang on a separate rail above the counter.
  for(let l=0;l<5;l++){
   let d=(1.294+l*.32)*k;
   b(4.774,2.326,d,.047,.552,.252,bone);
   b(4.737,2.589,d,.041,.079,.26,col);
   b(4.744,2.077,d,.031,.014,.217,brass);
   let name=store?(ky?['納札','桜','風鈴','絵葉書','栞']:['硝子','小樽','北の灯','雪','音色']):ky?['煎茶','桜餅','団子','甘酒','最中']:cafe?['珈琲','紅茶','牛乳','蜂蜜','珈琲豆']:['味噌','醤油','塩','大盛','麦茶'];
   sign(X(4.745),2.319,z+d,.187,.404,name[l],bone,wood,s*PI/2,true)
  }
  b(4.727,2.656,k*1.913,.133,.126,2.334,wood);
  for(let j=0;j<3;j++){
   let d=k*(.666+j*.233);
   for(let n=0;n<=j+1;n++)C(4.739,1.074+n*.046,d,.062,.059,j%2?deep:bone,.091);
  }
  for(let y of [.16,.86])b(4.219,y,k*1.474,.049,.043,2.921,oak);
  for(let h of [2.26,2.721])b(3.158,h,k*3.211,2.333,.067,.118,wood);
  let u=2.466,d=k*3.188;
  C(u,2.388,d,.013,.537,wood);
  C(u,2.289,d,.065,.13,brass,.04);
  C(u,2.197,d,.185,.096,tone,.073,16);
  C(u,2.168,d,.178,.043,brass,.181);
  C(u,2.088,d,.049,.086,'#ffdb84',.081);
  glow(X(u),2.109,z+d,1.87,'#ffac5b',.54)
 }
 if(!store){
  b(1.333,.927,2.58,.983,.012,.816,wood);
  b(1.336,.933,2.58,.956,.006,.773,'#965436');
  for(let k of [-1,1]){
   b(1.335,.949,2.58+.405*k,1.022,.052,.028,wood);
   b(1.335+.49*k,.95,2.58,.026,.053,.811,wood);
  }
  for(let j=0;j<2;j++)b(1.384,.981,2.294+j*.019,.409,.009,.01,'#ca9a5d');
  b(1.247,.955,2.303,.042,.052,.091,blue);
  C(1.39,.951,2.822,.064,.052,brass,.059);
  C(1.39,1.001,2.822,.059,.004,bone);
  // Tea caddy, wild flowers, soy sauce holder and a little scroll.
  let u=.82,d=3.036;
  C(u,.916,d,.067,.13,blue,.084);C(u,1.046,d,.084,.08,blue,.031);C(u,1.123,d,.031,.075,blue,.023);
  for(let j=-2;j<=2;j++){
   let Y=1.424+.094*sin(i+j*1.92),D=d+j*.075;
   beam([X(u),1.18,z+d],[X(u+.047*j),Y,z+D],.0033,'#43633b',4);
   for(let k=0;k<5;k++)rock(X(u+.047*j)+.027*sin(k*1.257),Y,z+D+.028*cos(k*1.257),.026,.031,.028,j%2?'#ecc5c1':'#f0e9d8',5)
  }
  C(1.571,.927,2.077,.049,.101,deep,.061);C(1.571,1.028,2.077,.06,.042,brass,.032);
  C(1.36,.927,2.077,.051,.141,wood,.058);
  for(let j=0;j<11;j++)beam([X(1.36+.021*sin(j)),.96,z+2.077+.016*cos(j)],[X(1.36+.087*sin(j)),1.224+.028*sin(j*4),z+2.077+.063*cos(j)],.0054,bone,5);
  // Boards over the blank back wall, small paper omamori and seasonal menu.
  b(2.304,1.814,3.682,1.84,1.348,.123,wood);
  b(2.304,1.814,3.606,1.671,1.194,.051,deep);
  for(let j=0;j<3;j++)sign(X(2.304),2.154-.331*j,z+3.575,1.393,.283,q.menu[j][0]+'   '+q.menu[j][1],deep,bone);
  for(let n=0;n<3;n++){
   C(4.448,1.071,-.561+n*.21,.062,.111,wood,.061);
   for(let j=0;j<6;j++)beam([X(4.448),1.12,z-.56+n*.21],[X(4.448+.062*sin(j)),1.332+.018*cos(j*2),z-.56+n*.21+.06*cos(j)],.0052,bone,5)
  }
 }
 for(let j of [-1,1]){
  for(let n=0;n<8;n++)b(-.192,.35,j*(1.78+.236*n),.097,.572,.215,n%3?'#674337':'#79503f');
  for(let y of [.168,.599])b(-.255,y,2.631*j,.076,.042,1.79,wood);
  b(-.434,.124,j*2.894,.246,.223,1.008,wood);
  for(let k=0;k<6;k++)b(-.567,.137,j*2.894-.393+.156*k,.037,.205,.133,oak);
  for(let n=-1;n<=1;n++)sprouts(X(-.433),.218,z+2.894*j+.314*n,.128,.271+.041*cos(n*4+j),8,n+j,!ky);
  for(let n=0;n<16;n++)b(-.172,2.647,j*(1.045+.179*n),.127,.371,.072,oak);
 }
 let tag=ky?['お茶','版画','甘味','風鈴','茶房']:['拉麺','硝子','鮨','音楽','珈琲','菓子'];
 if(!ky&&i===1)return;
 // Chalk board mounted beside the sill, clear of the doorway.
 b(-.372,.643,-2.914,.121,1.102,.684,wood);b(-.451,.641,-2.914,.057,.991,.616,deep);
 str(-.484,.911,-2.914,.51,.158,'本日のお品書き',deep,bone);
 for(let j=0;j<3;j++)str(-.484,.718-j*.154,-2.914,.486,.12,tag[i]+'   '+q.menu[j][1],deep,'#e1c99b')
}

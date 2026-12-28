const B=16,E=34,L=18,N=36;
const uroad=z=>clamp((z-B)/L);
function center(z){let u=uroad(z);return D.offset*sm(u)+(index===7?0:sin(u*PI)*([3,8,9,15].includes(index)?-2.25:1.2))}
function height(z){let u=uroad(z);return lerp(0,D.rise,u)+(index===2||index===10?.88*sin(u*PI):0)}
function widthAt(z){return z<B?2.52:z>E?3.56:index===3?2.3:1.34}
function path(){
 let plank=[2,4,10,12].includes(index),studio=[5,14].includes(index),stone=plank?lit('#ae7c5c'):studio?'#4e5269':snow?blend(P[4],lit('#6d6770'),.27):lit('#928481');
 function island(x,a,b,y,w){
 let d=b-a,mid=(a+b)/2;
 if(index===3){box(x,y-1.11,mid,24,2.22,d,mul(P[4],.905));return}
 box(x,y-1.51,mid,w,2.91,d,lit('#454458'));
 box(x,y-.16,mid,w+.1,.23,d,lit('#827675'));
 let delta=plank?.32:.76,n=round(d/delta);delta=d/n;
 for(let j=0;j<n;j++){
 let count=plank?1:6;
 for(let k=0;k<count;k++)box(x-w/2+w/count*(k+.5),y-.027, a+(j+.5)*delta,w/count-.013,.054,delta-.014,mul(stone,range(.89,1.06)))
 }
 for(let j of [-1,1]){
 if(snow&&index!==3||index===6)for(let z=a;z<b;z+=.47)drift(x+j*(w/2-.25),y,z,range(.25,.58),range(.14,.32),.6);
 if(!plank)box(x+j*(w/2-.14),y+.036,mid,.25,.098,d,lit('#aba596'))
 }
 }
 island(0,-8,B,0,6.36);island(D.offset,E,46,D.rise,8.6);
 
 if([0,1,2,5,6,8,9,10,11,13,14].includes(index)){
 let j=index===0?-1:1;
 for(let z of [-4,5,12])lamp(j*2.68,0,z,false)
 }
 if(index===12||index===6||index===13)for(let z of [-3,6,14])lamp(-2.7,0,z);
 if(index===0){box(-7,-1.51,16,8.1,2.98,50,lit('#434656'));box(-6.97,-.1,16,8.09,.24,50,P[4])}
 for(let j of [-1,1]){
 for(let z of [35.8,42.2])lamp(D.offset+j*3.34,D.rise,z,index===0||index===12);
 if([0,2,3,6,8,9].includes(index))pine(D.offset+j*3.66,D.rise,44,5.1)
 }
 steps=[];folds=[];
 let w=index===3?5:index===7?6.36:3.4;
 for(let i=0;i<N;i++){
 let z=B+(i+.5)*L/N,x=center(z),y=height(z),cc=index===2?'#bd5139':index===7?stone:index===3?mul(P[4],.829):plank?lit('#c38e69'):blend(mul(P[4],.85),'#f0d4a1',.14);
 let m=separate(()=>{
 box(0,-.139,0,w,.277,L/N-.011,mul(cc,range(.93,1.05)));
 for(let j of [-1,1]){
 box(j*(w/2-.13),.008,0,.085,.019,.46,index===7?'#f2b635':'#ecb564');
 if(index===2){box(j*1.65,.45,0,.09,.93,.1,'#b33e2d');box(j*1.65,.94,0,.18,.11,.55,'#dd5234')}
 if(i%6===2&&index!==7&&index!==3){let a=j*(w/2-.14);
 box(a,.2,0,.137,.41,.135,lit('#503733'));box(a,.43,0,.18,.17,.18,'#ffe79a');box(a,.55,0,.22,.067,.22,lit('#624235'))}
 }
 });
 steps.push({i,m,x,y,z,a:i/N*tau*1.085})
 }
 let X=D.offset,Y=D.rise,Z=40;
 for(let j of [-1,1]){
 box(X+j*1.53,Y+2.19,Z,.18,4.38,.27,lit('#542824'));box(X+j*1.53,Y+2.06,Z-.146,.045,4.12,.03,'#ffdc82');
 box(X+j*1.53,Y+.31,Z,.43,.62,.52,lit('#61505a'));lantern(X+j*1.95,Y+3.25,Z,'#ff7037')
 }
 box(X,Y+4.18,Z,4.84,.21,.38,lit('#642a2a'));box(X,Y+4.38,Z,5.06,.22,.57,lit('#393442'));
 sign(X,Y+3.92,Z-.24,1.46,.48,index===15?'おかえり':'旅の記憶','#39292e','#f7d497',0,false);
 ring(X,Y+1.85,Z,1.29,.049,'#ffe9aa',72);ring(X,Y+1.85,Z,1.17,.012,'#fff4c3',72);
 goal=glow(X,Y+1.85,Z,6,'#ffb352',.54);
 for(let i=0;i<42;i++){let x=X+range(-1.26,1.26),y=range(.1,3.7);tri([x-.018,Y+y,Z],[x+.018,Y+y,Z],[x,Y+y+.08,Z],'#fff4b6')}
 if(D.puzzle==='fold'){
 for(let j=0;j<2;j++){
 let d=j?12:5.5,z=15+d;
 let x=targetX+d*(D.offset-targetX)/22,y=1.6+d*(.162+D.rise/28);
 let m=separate(()=>{ring(0,0,.022,d*.141,d*.027,'#985333');ring(0,0,0,d*.132,d*.012,j?'#ffad27':'#fffde6');ring(0,0,0,d*.145,d*.003,'#ffe49a');
 for(let n=0;n<4;n++){let a=n*PI*.5;tri([d*.125*cos(a+.053),d*.125*sin(a+.053),0],[d*.125*cos(a-.053),d*.125*sin(a-.053),0],[d*.16*cos(a),d*.16*sin(a),0],'#ffbf53')}});
 m.position.copy(v(x,y,z));folds.push(m)
 }
 }
 if(D.puzzle==='music'){
 for(let j=0;j<3;j++){
 let m=separate(()=>{
 cyl(0,-.51,0,.32,.15,.91,['#f28955','#6fcabf','#ecaf45'][j],12);
 cyl(0,-.58,0,.35,.34,.09,'#ffe298',12);cyl(0,-.77,0,.037,.037,.21,'#ffe996');
 ring(0,.55,0,.17,.03,'#fff5bf');
 for(let k=0;k<=j;k++)box((k-j/2)*.099,-.14,-.245,.038,.24,.074,'#fff4c4')
 });
 m.position.copy(v((j-1)*1.78,2.14,17.8));folds.push(m)
 }
 }
 if(D.puzzle!=='free'){
 for(let j=0;j<48;j++){
 let a=tau*j/48,b=tau*(j+1)/48;
 beam([.83*cos(a),.021,14+.83*sin(a)],[.83*cos(b),.021,14+.83*sin(b)],.018,'#f9d889')
 }}
}
function origami(){
 crane=new T.Group();scene.add(crane);
 let A=[0,0,-.38],B=[0,.19,.03],C=[0,0,.31];
 let wings=[];
 separate(()=>{
 for(let j of [-1,1]){
 let H=[.135*j,-.04,0];
 tri(A,B,H,j===1?'#ec271e':'#ef5243');tri(C,H,B,'#b82025');
 tri(C,H,[.06*j,.37,.46],'#fe412b');
 tri([.06*j,.37,.46],C,[.018*j,.25,.63],'#ad1e1a');
 tri(A,H,[0,.25,-.67],'#fe7050')
 }
 },crane);
 for(let j of [-1,1]){
 let m=separate(()=>{let V=[j*.79,.39,-.18],U=[j*.27,.09,-.18];
 tri(A,V,U,'#c32824');tri(V,U,C,'#ff563b');tri(A,U,C,'#ff9773')},crane);
 wings.push([m,j])
 }
 glow(0,.04,0,1.67,'#ff6822',.34,false,crane);
 updates.push((t,dt)=>{
 for(let [m,j] of wings)m.rotation.z=j*(.31+.082*sin(.84*t))*sin(t*3.96+sin(t*1.37));
 let z=solved?min(39,max(D.puzzle==='free'?-1:16,player.z+5.8)):min(14.2,player.z+5.8),x=center(z)+.31*sin(t*.88);
 if(!solved&&D.puzzle==='fold'&&player.z>10){x=targetX;z=16.65}
 if(!solved&&player.z>10){z=17.8;if(D.puzzle==='music')x=2.45}
 let p=v(x,height(z)+(z>15&&!solved?.69:1.42)+.095*sin(t*2),z);
 crane.scale.setScalar(.68-(solved?0:sm((player.z-10)*.2)*.26));if(crane.position.z===0)crane.position.copy(p);crane.position.lerp(p,expEase(5.65,dt));crane.rotation.y=.43+.73*sin(t*.67);crane.rotation.z=.123*cos(t*1.2);crane.rotation.x=.12*sin(t*1.42);if(solved&&reveal>0&&t-reveal<2.37){let u=sm((t-reveal)/2.37);crane.position.y+=2.23*dt*cos(PI*u);crane.rotation.y+=tau*u}
 })
}
function driftFX(){
 let n=snow?2290:650,pts=new Float32Array(n*3);
 let g=new T.BufferGeometry();let attr=new T.BufferAttribute(pts,3);g.setAttribute('position',attr);
 for(let j=0;j<n;j++){pts[j*3]=range(-19,19);pts[j*3+1]=range(-4,17);pts[j*3+2]=range(-49,10)}
 let m=new T.PointsMaterial({size:snow?.099:.061,map:tex(32,32,(c)=>{let g=c.createRadialGradient(16,16,0,16,16,16);g.addColorStop(0,'white');g.addColorStop(.33,'#ffffffec');g.addColorStop(.65,'#ffffff48');g.addColorStop(1,'#ffffff00');c.fillStyle=g;c.fillRect(0,0,32,32)}),transparent:true,opacity:snow?.99:.82,color:snow?0xf8fbff:0xffd575,depthWrite:false,blending:T.AdditiveBlending});
 particles=new T.Points(g,m);particles.frustumCulled=false;scene.add(particles);
 updates.push((t,dt)=>{for(let j=0;j<n;j++){let p=j*3;pts[p]+=dt*(.21*sin(t*.4+j)+.112);if(pts[p]>19)pts[p]=-19;
 pts[p+1]-=dt*(snow?.75:-.12)*(1+(j%8)*.11);if(pts[p+1]<-5)pts[p+1]=16;if(pts[p+1]>17)pts[p+1]=-4}
 attr.needsUpdate=true})
}
function makeScene(){
 destroy();locks=[];scene=new T.Scene();P=skies[D.sky];light=P[5];night=light<=.65;snow=D.north;waterY=index===3?-6:index===4?-.31:-1.05;
 G=startBatch();objects={};texes=[];updates=[];seed=1729+index*392;
 makeGlow();environment();mountains();path();mapFeatures();sidePier();mesh(G);G=null;origami();driftFX();bake();skyFlock();for(let j of [-1,1])locks.push([D.offset+1.53*j,40,.49])
}
function updateBridge(t,dt){
 let f=solved?sm((t-reveal)/2.25):0;
 folds.forEach((m,j)=>{let k=1-f;if(D.puzzle==='music'){m.rotation.z=sin(t*1.7+j)*.072+(flashKey===j?.46*sin((flashUntil-t)*18)*sm((flashUntil-t)/.34):0);m.position.y=2.08+.11*sin(j+t*2)}m.scale.setScalar(max(.001,k));m.visible=k>.01});
 for(let {m,x,y,z,i,a,dx,dy} of steps){
 let snap=clamp((t-reveal-i*.031)/1.15),u=solved?1-sm(snap):1;
 if(D.puzzle==='free')u=0;
 let n=floor(i/12),dir=angles[n],theta=dir*PI/2;
 if(D.puzzle==='rotate'){
 let mid=B+3+6*n,d=z-mid,X=center(mid),r=x-X;
 m.rotation.y=-theta;m.position.copy(v(X+r*cos(theta)-d*sin(theta),y,mid+d*cos(theta)+r*sin(theta)))
 }else{
 let curved=D.puzzle==='music'?1:-1;
 let t0=i/(N-1),x0=curved*(3.25+3.4*sin(a+.56)+1.34*t0);
 let y0=.48+t0*(index===0?11.4:10.86)+.14*sin(t*1.76-i*.114);
 let z0=21+14*t0-2.4*cos(a+.46);
 m.rotation.y=-u*curved*.94*cos(a+.56);m.rotation.z=u*.032*sin(a+t);
 m.scale.x=1-.47*u;
 m.position.copy(v(lerp(x,x0,u),lerp(y,y0,u)+(solved?.54*sin(PI*snap):0),lerp(z,z0,u)))
 }
 }
 goal.material.opacity=.54+.105*sin(t*1.78);for(let fn of updates)fn(t,dt)
}

// Spatial batches keep the old waterfront and the upper streets in one scene.
function splitTown(){
 let bins=new Map(),{p,c}=G; town.tiles??=[];
 for(let i=0;i<p.length;i+=9){
  let x=(p[i]+p[i+3]+p[i+6])/3,z=(p[i+2]+p[i+5]+p[i+8])/3;
  let key=(abs(p[i]-x)+abs(p[i+2]-z)>10||abs(p[i+3]-x)+abs(p[i+5]-z)>10)?'large':floor(x/16)*1000+floor(z/16);
  let b=bins.get(key);if(!b){b=startBatch();bins.set(key,b)}
  b.tags.push(G.tags[i/9]);
  for(let j=i;j<i+9;j++){b.p.push(p[j]);b.c.push(c[j])}
 }
 G=startBatch();
 for(let [key,b] of bins){
  let m=mesh(b);(town.statics??=[]).push(m);m.geometry.computeBoundingSphere();if(key!=='large'){rankDetails(m.geometry);town.tiles.push(m)}
 }
}
function updateChunks(){
 let far=opt.low?67:!town.kyo&&camera.position.x<-107?162:105;
 for(let m of town.tiles){
  let {center:c,radius:r}=m.geometry.boundingSphere;
  let dist=c.distanceToSquared(camera.position);
  m.visible=dist<(far+r)**2;
  let lim=m.geometry.userData.limit;
  if(lim)m.geometry.setDrawRange(0,dist>((opt.low?14:27)+r)**2?lim:Infinity)
 }
 for(let [m,x,z,d] of town.cull)m.visible=(x-camera.position.x)**2+(z+camera.position.z)**2<d*d;
}
function nearRiver(){
 let x=camera.position.x,z=-camera.position.z;
 return town.kyo?abs(x+9)<34||abs(z-96)<32:abs(x-8)<33||z<4||abs(z-86)<25
}
function finishWorld(){
 const t=town;
 if(t.kyo)springCurrent();else canalTraffic();
 luminousDust(t);
 t.walkers.sort((a,b)=>a.id-b.id);t.cull=scene.children.filter(o=>o.material?.map&&!o.isPoints&&!o.parent?.userData.dynamic&&(o.isSprite||o.material.side===T.DoubleSide)&&!o.userData.keep&&o.position.length()>1&&o.position.y<19&&!t.smudges.some(s=>s.mesh===o)).map(o=>[o,o.position.x,-o.position.z,o.isSprite?37:52]);
 // Re-position a legacy save only when a new building occupies it.
 let {x,z}=player;
 let free=(x,z)=>inStreet(x,z)&&!t.blocks.some(([a,b,c,d])=>x>a-.265&&x<b+.265&&z>c-.265&&z<d+.265);
 if(!free(x,z)){
 let ok=false;
 for(let r=.1;r<7&&!ok;r+=.15)for(let j=0;j<32;j++){
 let X=x+r*cos(j*PI/16),Z=z+r*sin(j*PI/16);
 if(free(X,Z)){Object.assign(player,{x:X,z:Z});ok=true;break}
 }
 if(!ok)Object.assign(player,t.kyo?{x:7.11,z:-5.64}:{x:1,z:-1.82})
 }
 uniforms.fogD.value=t.kyo?.016:.017;scene.fog.density=.021;
}
function expandWorld(){
 const t=town;
 t.bounds=t.kyo?[-47,56,-11.41,264]:[-210,38,-30.63,245];
 const h=t.kyo?save.kyoto:save.harbor;
 t.log=h.letters={sent:[],plates:{},solved:[],record:{},orders:[],mail:null,elapsed:0,visits:[],...h.letters};
 if(t.kyo){upperKyoto();splitTown();inari();}else {northPort();inaho();splitTown();capeDistrict()}artisanHouse();
 splitTown();rim();castLetters();splitTown();
}
function inStreet(x,z){let [a,b,c,d]=town.bounds;return x>=a&&x<=b&&z>=c&&z<=d}
function wall(a,b,c,d){block((a+b)/2,(c+d)/2,b-a,d-c)}
function soil(a,b,c,d,y,col,base=-2){box((a+b)/2,(y+base)/2,(c+d)/2,b-a,y-base,d-c,col)}
function rim(){
 let [a,b,c,d]=town.bounds;if(!town.kyo)d=151;
 for(let i=0;i<2;i++)for(let z=c-6;z<d+12;z+=5.9){
  let x=i?b+4:a-4,y=town.kyo?kHeight(x,z):0;
  if(!town.kyo&&!i){cedar(x,westY(x)-2,z,range(7,17),false);continue}
  if(town.kyo&&(i||z>61)){
    for(let j=0;j<5;j++)cedar(x+(i?1:-1)*range(.2,17),y-1,z+range(-4,4),range(6,25),false);
    soil(x-4,x+4,z-3,z+3,y-.1,'#5f6439');continue
  }
  let h=range(5,13);box(x,h*.5+y-1,z,7,h+2,5.98,pick(['#685653','#706274','#8d7870','#69647b']));
  box(x,y+h,z,7.32,.21,6.14,P[4]);
  for(let k=1;k<h-.9;k+=1.64)for(let f of [-1.7,0,1.7])box(x+(i?-3.51:3.51),y+k,z+f,.07,.85,1.09,rand()<.4?'#ffc580':'#3a4053')
 }
 for(let x=a;x<b;x+=3.2){
  if(town.kyo||x< -68||x>18){
   let y=town.kyo?kHeight(x,d):westY(x);
   box(x,y+.7,d+.44,3.3,.16,.16,inkWood);box(x,y+.45,d+.44,.15,.97,.16,ironBlue);
   cedar(x,y,d+range(2,5),range(5,13),false)
  }
  if(town.kyo)cedar(x,0,-15,range(6,11),false);
 }
}
function cedar(x,y,z,h,solid=true){
 if(solid)block(x,z,.47,.47);
 if(town){
  cyl(x,y,z,h*.023,h*.01,h*.857,'#533b30',6);firCrown(x,y,z,h);
  for(let i=0;i<4;i++)rand();
  return
 }
 cyl(x,y,z,h*.034,h*.011,h*.81,'#524036',6);
 for(let j=0;j<4;j++){
  let u=y+h*(.2+.162*j),r=h*(.206-j*.029);
  cyl(x,u,z,r,.08,.357*h,pick(['#324f4d','#304947','#4b683e','#395950']),8);
  if(!town.kyo)cyl(x,u+.32,z,r*.93,.03,.34*h,'#d8e5f6',8)
 }
}
function fenceX(a,b,z,y,wood=inkWood){
 for(let h of [.33,.96])box((a+b)/2,y+h,z,b-a,.087,.1,wood);
 let n=Math.ceil((b-a)/1.64);
 for(let i=0;i<=n;i++){let x=lerp(a,b,i/n);box(x,y+.54,z,.125,1.08,.125,wood)}
 block((a+b)/2,z,b-a,.105)
}
function fenceZ(x,l,r,y,wood=inkWood){
 for(let h of [.31,.94])box(x,y+h,(l+r)/2,.1,.086,r-l,wood);
 let n=Math.ceil((r-l)/1.61);
 for(let i=0;i<=n;i++)box(x,y+.525,lerp(l,r,i/n),.126,1.05,.126,wood);
 block(x,(l+r)/2,.105,r-l)
}
function board(x,z,text,y=0,a=0){
 box(x,y+.92,z,.14,1.84,.14,inkWood);box(x,y+1.62,z,2.86,.68,.14,'#544138');block(x,z,2.86,.14);
 sign(x,y+1.63,z-.08,2.75,.57,text,'#234347','#ffedbb',0,false);
 sign(x,y+1.63,z+.08,2.75,.57,text,'#234347','#ffedbb',PI,false)
}
function streetLamp(x,z,y=0){
 registerLamp(x,y+3.19,z,1.49);
 let iron='#262631';
 cyl(x,y,z,.11,.06,3.05,iron,7);cyl(x,y,z,.2,.12,.6,iron,7);
 cyl(x,y+2.61,z,.11,.32,.29,iron,6);cyl(x,y+2.9,z,.21,.29,.61,'#ffdf9a',6);
 cyl(x,y+3.51,z,.42,.047,.241,iron,6);block(x,z,.217,.217);
 for(let i=0;i<6;i++)beam([x+.239*cos(i*PI/3),y+2.89,z+.239*sin(i*PI/3)],[x+.31*cos(i*PI/3),y+3.52,z+.31*sin(i*PI/3)],.02,iron,4);
 glow(x,y+3.19,z,4.52,'#ffae47',.72);glow(x,y+.043,z,4.1,'#ffb352',.26,true)
}
function district(){
 let {x,z}=player;
 if(!town.kyo&&z>151)return z>214?"日和山灯塔":z>189?"祝津 · 渔舍":"海岸步道";
 if(!town.kyo&&x<-68)return westName(x,z);
 if(artisanRoom(x,z))return town.kyo?"清水坂 · 染物工房":"八音盒工房";
 if(town.kyo&&z>155)return x<.61?z>228?"初花茶屋":z>195?"梅の庭":"北川の散歩道":z>235?"奥社 · 想石":z>170?"千本鸟居":"稻荷山麓";
 if(town.kyo)return z>=112&&x>.61?x<17?'清水寺 · 三重塔':x>40?'奥之院':'清水寺 · 本堂':z>=103&&x>=13&&x<=35?'清水舞台':z>=78&&x>.6?x>=14&&x<42?'音羽之泷':x>=42?'山腹回廊':'仁王门':z>47&&x>.6?'清水坂':x>24.4?'东山小路':z>47&&x> -14?'鸭川 · 飞石':x<-29||z>47?z>115?'嵯峨野':z>81?'石庭茶屋':z>45?'白川南通':'岚山小径':'';
 return z>85?x<-34?'手宫终点':x<-10?'运河公园':x>18?'北滨码头':'北运河':z>47?x<-30?'色内駅迹':x<-8?'北之华尔街':'运河石仓群':x<-20?x<-39?'童话十字路口':'旧手宫线':''
}
// Rasterize static barriers once. A* expands the busy part of town only.
function createGrid(){
 let t=town,[l,r,f,b]=t.bounds,s=.4,w=Math.ceil((r-l)/s)+5,h=Math.ceil((b-f)/s)+5,L=l-2*s,F=f-2*s,n=w*h;
 let x=i=>L+(i%w)*s,z=i=>F+floor(i/w)*s,idx=(a,b)=>round((b-F)/s)*w+round((a-L)/s);
 let grid=new Uint8Array(n);
 for(let i=0;i<n;i++)if(!inStreet(x(i),z(i)))grid[i]=1;
 for(let [a,b,c,d] of t.blocks){
  let A=max(0,Math.ceil((a-.319-L)/s)),B=min(w-1,floor((b+.319-L)/s));
  for(let j=max(0,Math.ceil((c-.319-F)/s));j<=min(h-1,floor((d+.319-F)/s));j++)if(A<=B)grid.fill(1,j*w+A,j*w+B+1)
 }
 let queue=new Int32Array(n),k=0,root=idx(t.kyo?7:1,-2);
 queue[k++]=root;grid[root]=2;
 for(let i=0;i<k;i++)for(let d of [1,-1,w,-w]){
  let p=queue[i]+d;if(!grid[p]){grid[p]=2;queue[k++]=p}
 }
 t.net={x,z,idx,w,n,grid,count:k,prev:new Int32Array(n),cost:new Float32Array(n),seen:new Int32Array(n),pass:0}
}
function walkingRoute(x,z,origin=player){
 if(!town.net)createGrid();
 let net=town.net,{x:X,z:Z,idx,w,n,grid,prev,cost,seen}=net,id=++net.pass;
 function closest(px,pz){
  let c=idx(px,pz),best=-1,m=Infinity;
  for(let r=0;r<32;r++){
   for(let j=-r;j<=r;j++)for(let k=-r;k<=r;k++){
    if(abs(k)!==r&&abs(j)!==r)continue;
    let i=c+j*w+k;if(grid[i]!==2)continue;
    let d=(px-X(i))**2+(pz-Z(i))**2;
    if(d<m){best=i;m=d}
   }
   if(m<(.4*r+.19)**2)break
  }return best
 }
 let start=closest(origin.x,origin.z),end=closest(x,z);
 if(start<0||end<0)return [[x,z]];
 let heap=[],eX=X(end),eZ=Z(end);
 function push(i,g,parent){
  let dx=abs(X(i)-eX),dz=abs(Z(i)-eZ),f=g+(max(dx,dz)+.414*min(dx,dz))*2.65;
  cost[i]=g;seen[i]=id;prev[i]=parent;
  let j=heap.length;
  while(j&&heap[(j-1)>>1][1]>f){heap[j]=heap[(j-1)>>1];j=(j-1)>>1}
  heap[j]=[i,f]
 }
 push(start,0,start);
 while(heap.length){
  let a=heap[0][0],v=heap.pop();
  if(heap.length){let j=0;for(;;){let k=2*j+1;if(k>=heap.length)break;if(k+1<heap.length&&heap[k+1][1]<heap[k][1])k++;if(v[1]<=heap[k][1])break;heap[j]=heap[k];j=k}heap[j]=v}
  if(a===end)break;if(seen[a]===-id)continue;seen[a]=-id;
  for(let d of [1,-1,w,-w,w+1,w-1,1-w,-1-w]){
   let b=a+d;if(grid[b]!==2||seen[b]===-id)continue;
   let diag=abs(d)>1&&abs(d)!==w,dy=Math.sign(d)*w;
   if(diag&&(grid[a+dy]!==2||grid[b-dy]!==2))continue;
   let g=cost[a]+(diag?1.414:1);if(seen[b]!==id||cost[b]>g)push(b,g,a)
  }
 }
 let pts=[],from=[origin.x,origin.z],route=[];
 for(let i=end;i!==start;i=prev[i])pts.push([X(i),Z(i)]);
 pts.reverse();
 for(let j=0;j<pts.length;){
  let k=j;
  for(let i=j+2;i<pts.length&&lineOpen(from,pts[i]);i+=3)k=i;
  while(k+1<pts.length&&lineOpen(from,pts[k+1]))k++;
  from=pts[k];route.push(from);j=k+1
 }
 return route.length?route:[[X(end),Z(end)]]
}



// Keep one position buffer per batch. The tail contains details smaller than
// a finger at arm's length. Dropping it does not remove roofs or wall panels.
function rankDetails(g){
 let xyz=g.attributes.position.array;
 if(xyz.length<5400)return;
 let indices=new (xyz.length/3<65535?Uint16Array:Uint32Array)(xyz.length/3);
 let left=0,right=indices.length;
 for(let j=0;j<xyz.length;j+=9){
  let r=0;
  for(let u=0;u<3;u++)r=max(r,abs(xyz[j+u]-xyz[j+u+3]),abs(xyz[j+u+6]-xyz[j+u+3]),abs(xyz[j+u+6]-xyz[j+u]));
  let i=r>.294?left:(right-=3);
  if(r>.294)left+=3;
  indices[i]=j/3;indices[i+1]=j/3+1;indices[i+2]=j/3+2
 }
 if(left>0&&left<.857*indices.length){
  g.setIndex(new T.BufferAttribute(indices,1));g.userData.limit=left
 }
}

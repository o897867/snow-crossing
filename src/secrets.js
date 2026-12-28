const poems=[
 '水里有两个月亮，一轮在天上，一轮被我们走碎了。',
 '把发条上满，够不够唱到下一场雪？',
 '从山口回来，帽檐上还停着一小团云。',
 '我往山下滑，松林和风都往山上跑。',
 '山里最慢的钟，是屋檐下滴水的冰柱。',
 '听见拉环响了一声，手心也跟着暖了。',
 '两行脚印在树下会合，又分开去追水鸟。',
 '车窗一格一格，把北国的白换成橘红。',
 '晚钟响过，长长的塔影刚好碰到鞋尖。',
 '竹子的影子在石路上拨了一下琴弦。',
 '水一动，整排房子的窗户就眨了一下眼。',
 '列车驶过头顶，拉面碗里的月亮颤了颤。',
 '我们数了两次烟花，有一次是低着头的。',
 '在最高处停几秒，把这片海记牢。',
 '说好了只过一座桥，回头已经是第三座。',
 '把这张小小的海岸线，夹进下次旅行的书里。'
];
const dockDays=[0,10,12,14], dockZ=9.62;
function sidePier(){
 if(!dockDays.includes(index))return;
 let c=lit('#9c7059'),wood=lit('#603b2a');
 for(let i=0;i<18;i++){
 let x=3.2+.34*i;
 box(x,-.134,dockZ,.326,.255,2.65,mul(c,range(.94,1.09)));
 for(let j of [-1,1]){
 box(x,-.341,dockZ+j*1.02,.36,.22,.18,wood);
 if(i%4===0){
 cyl(x,waterY-.16,dockZ+j*1.21,.089,.092,1.04-waterY,wood);
 cyl(x,.76,dockZ+j*1.21,.113,.113,.107,'#e8b867');
 if(i)wire([x-1.36,.704,dockZ+j*1.21],[x,.704,dockZ+j*1.21],.17,.021,'#dbb56e')
 }}}
 for(let j of [-1,1])lamp(8.83,0,dockZ+j*1.08,false);
 box(9.02,.39,dockZ,.13,.79,2.6,wood);box(9.02,.81,dockZ,.22,.071,2.66,c);
 for(let x of [4,5.8,7.6])for(let j of [-1,1])box(x,.004,dockZ+j*.96,.092,.011,.092,'#e1b362')
}
const bits=n=>(n&1)+(n>>1&1)+(n>>2&1);
function getMask(i=index){return save.bells[i]||0}
function refreshBells(){
 let b=getMask();
 $('#bells').innerHTML=[0,1,2].map(j=>'<i class="'+(b&(1<<j)?'lit':'')+'"></i>').join('')+'<span>'+ (b===7?'短笺已收好':'风铃　'+bits(b)+' / 3')+'</span>';
 $('#bells').title=b===7?poems[index]:'走近金色风铃，集齐三枚解锁当天的短笺'
}
class Charms{
 constructor(){
 this.items=[];this.hintAt=-10;
 let pos=[[index%2?1.54:-1.49,3.48],[dockDays.includes(index)?7.52:index%2?-1.85:1.86,dockZ],[D.offset+(index%2?2.31:-2.31),37.16]];
 pos.forEach(([x,z],j)=>{
 let root=nodeAt(scene,x,height(z)+1.2,z);
 let bell=nodeAt(root),paper=nodeAt(bell,0,-.077);
 separate(()=>{
 cyl(0,.019,0,.177,.155,.119,'#ffb132',16);
 cyl(0,.138,0,.155,.052,.084,'#ffe17f',16);
 cyl(0,.222,0,.052,.039,.049,'#a35319',12);
 cyl(0,.011,0,.187,.178,.031,'#fff0a4',16);
 cyl(0,-.089,0,.012,.012,.1,'#feecd1',6);
 rock(0,-.084,0,.034,.069,.034,'#da4022',9);
 ring(0,.302,0,.065,.017,'#ffdd69',24);
 ring(0,.017,0,.352,.012,'#ffda72',56);
 for(let i=0;i<8;i++){
 let k=tau*i/8;tri([.352*cos(k),.017+.352*sin(k),0],[.416*cos(k+.04),.017+.416*sin(k+.04),0],[.416*cos(k-.04),.017+.416*sin(k-.04),0],'#fff1b9')}
 },bell);
 separate(()=>{
 box(0,-.137,0,.087,.273,.012,'#be352a');
 for(let i=0;i<3;i++)box(0,-.073-i*.053,0,.034,.028,.017,'#fff1b9')
 },paper);
 let halo=glow(0,.112,0,1.82,'#ffbb38',.59,false,root);
 root.visible=!(getMask()&(1<<j));this.items.push({root,j,bell,paper,x,z,halo,time:-1})
 });refreshBells()
 }
 update(dt){
 let nearest=99;
 for(let h of this.items){
  if(!h.root.visible)continue;
  let {x,z,root,bell,paper,j}=h;
  let a=elapsed*1.72+j*2.713;
  root.position.y=height(z)+1.15+.095*sin(a);
  bell.rotation.y=.62*sin(a*.86)+atan2(player.x-x,z-player.z);
  bell.rotation.z=.13*sin(a);paper.rotation.x=.32*cos(2*a);paper.rotation.z=.34*cos(a*1.45);
  h.halo.material.opacity=.35+.24*(.5+.5*sin(a*2));
  let d=hypot(x-player.x,z-player.z);
  if(h.time<0&&d<.91&&flow.mode==='walk'){
   h.time=elapsed;save.bells[index]=getMask()|1<<j;
   persist();refreshBells();hero.kick=1;effects.burst(root.position,'#ffd052',26,1.47);ting(j);
   if(getMask()===7){chime(5);notifyUser(poems[index],4200)}
   else notifyUser('拾到风铃　'+bits(getMask())+' / 3',1300)
  }
  if(h.time>=0){
   let q=clamp((elapsed-h.time)/.66);root.scale.setScalar((1-sm(q))*(1+.46*sin(q*PI)));root.position.y+=q*.72;root.rotation.y=q*7;
   if(q===1)root.visible=false
  }else nearest=min(d,nearest)
 }
 $('#bells').classList.toggle('near',nearest<2.32)
 }
 focus(){
 if(getMask()===7){notifyUser(poems[index],4000);return}
 const dist=h=>hypot(h.x-player.x,h.z-player.z);
 let h=this.items.filter(x=>x.root.visible&&x.time<0).sort((a,b)=>dist(a)-dist(b))[0];
 if(!h)return;
 toggleAuto(false);
 if(h.z>34&&player.z<16&&!solved){facePath();notifyUser('最后一枚在桥对岸。先让前路接起来。');return}
 lens.focusPoint(h.x,height(h.z)+1.15,h.z);
 notifyUser((h.x>5&&h.z<16?'沿着右侧栈桥走。':'走近金色风铃，就能拾起它。')+'　还差 '+(3-bits(getMask()))+' 枚',2500)
 }
}
class SparkField{
 constructor(){
 this.n=380;this.pointer=0;this.points=[];this.xyz=new Float32Array(this.n*3);this.colors=new Float32Array(this.n*3);
 let g=new T.BufferGeometry();
 for(let [name,arr] of [['position',this.xyz],['color',this.colors]])g.setAttribute(name,new T.BufferAttribute(arr,3));
 this.obj=new T.Points(g,new T.PointsMaterial({size:.116,map:particles.material.map,vertexColors:true,transparent:true,blending:T.AdditiveBlending,depthWrite:false}));this.obj.frustumCulled=false;scene.add(this.obj);
 this.trail=0;this.gate=0;this.lastTile=-1;
 }
 dot(p,vel,color,life,gravity){
 this.points[this.pointer]={x:p.x,y:p.y,z:p.z,vel,life,gravity,age:0,c:rgb(color)};
 this.pointer=(this.pointer+1)%this.n
 }
 burst(p,color,n=20,force=1){
 for(let j=0;j<n;j++){let t=range(0,tau),r=range(.21,1.26)*force;this.dot(p,[r*cos(t),range(.15,1.52)*force,r*sin(t)],color,range(.44,1.21),1.62)}
 }
 update(dt){
 this.trail+=dt;this.gate+=dt;
 while(this.trail>.029){this.trail-=.029;this.dot(crane.position,[range(-.19,.19),range(-.08,.27),range(-.1,.31)],getMask()===7?'#ffeb7e':'#ff8554',.74,.49)}
 if(this.gate>.03){
 this.gate=0;let a=range(0,tau);
 this.dot(v(D.offset+1.22*cos(a),D.rise+1.85+1.22*sin(a),40),[.38*sin(a),.51,.16],'#ffe290',1.06,.22)
 }
 if(solved&&reveal>0&&elapsed-reveal<2.9){
 let k=min(35,floor((elapsed-reveal-1.08)/.031));
 for(let i=this.lastTile+1;i<=k;i++)if(i%2===0){
 let tile=steps[i];this.burst(v(tile.x+(i%4?1:-1)*1.25,tile.y+.05,tile.z),'#ffbd37',6,.66);
 if(i%8===0)note([62,66,69,74,78][i/8],0,.086,1.15)
 }this.lastTile=max(k,this.lastTile)
 }
 for(let i=0;i<this.points.length;i++){
 let h=this.points[i];if(!h)continue;
 h.age+=dt;let t=h.age,u=clamp(t/h.life);
 this.xyz[3*i]=h.x+h.vel[0]*t;this.xyz[3*i+1]=h.y+h.vel[1]*t-h.gravity*t*t*.5;this.xyz[3*i+2]=h.z+h.vel[2]*t;
 for(let j=0;j<3;j++)this.colors[3*i+j]=(1-u*u)*h.c[j]*1.3;
 if(u>=1)this.points[i]=null
 }
 let a=this.obj.geometry.attributes;a.position.needsUpdate=a.color.needsUpdate=true
 }
}
function skyFlock(){
 for(let j=0;j<9;j++){
 let g=nodeAt(scene),wings=[-1,1].map(k=>separate(()=>{
 tri([0,0,-.1],[k*.56,.04,.12],[0,0,.25],night?'#1b273d':'#f8f0dc');
 tri([k*.56,.04,.12],[k*.91,-.09,.02],[k*.31,.04,-.025],night?'#202942':'#e9e9df')
 },g));
 updates.push(t=>{
 g.position.copy(v(7+36*sin(t*.071+index*.11)+j*1.41,10+sin(j*7.2)*.61+2.32*sin(t*.21),34+abs(j-4)*1.67+3.74*cos(t*.18)));
 g.rotation.y=-PI*.5;g.scale.setScalar(.66);wings.forEach((m,k)=>m.rotation.z=(k?1:-1)*(.18+.51*cos(t*5+j*.86)))
 })
 }
}

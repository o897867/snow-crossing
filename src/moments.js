let experience=null,actionTime=-100,cameraDip=0,speedRun=0;
const moments={
 0:['点亮运河浮灯','一盏，接着一盏。'],
 1:['拧动八音盒','把这段旋律带去下一个地方。'],
 2:['放一盏河灯','从桥底出发，让它沿着溪流去吧。'],
 3:['穿上雪板滑下去','朝着缆车出发。左右移动可以调整滑行方向。'],
 4:['坐在廊下泡脚','雪落得越来越慢。再坐一会儿吧。'],
 5:['买一罐热咖啡','拉开拉环，热气在路灯下打了个转。'],
 6:['呼唤水鸟','听见了，它们从树影里游过来。'],
 7:['听发车铃','向南的列车，就要出发了。'],
 8:['听晚钟','钟声掠过屋脊，一直传到石板路上。'],
 9:['摇响竹铃','是风把远处的回声带了回来。'],
 10:['向渔船招手','海湾里传来一声短笛。'],
 11:['等电车经过','有一小段路，窗光落在了肩上。'],
 12:['在海边放烟花','海上的花，开了两遍。'],
 13:['坐上摩天轮看一圈','从这里可以看见整片大阪湾。'],
 14:['看一场花火','倒影也在开花。'],
 15:['看飞机起飞','从海上吹来的风，一路追着机翼。']
};
function prepareMoment(){
 experience=null;actionTime=-100;cameraDip=0;speedRun=0;
 if(!moments[index])return;
 let group=new T.Group();scene.add(group);group.visible=false;
 experience={group,update:()=>{},look:null,seen:false};
 if(index===0||index===2){
 let lamps=[];for(let i=0;i<19;i++){
 let m=new T.Group();group.add(m);
 separate(()=>{
 box(0,.07,0,.55,.084,.55,'#4b3131');
 box(0,.32,0,.39,.43,.39,i%3===0?'#ff9054':'#ffdf8a');
 for(let a of [-1,1])for(let b of [-1,1])box(a*.198,.326,b*.198,.017,.45,.017,'#90402c');
 box(0,.56,0,.44,.025,.44,'#cd6c38');
 },m);
 glow(0,.36,0,2.6,'#ffa237',.54,false,m);
 lamps.push([m,range(4.4,11.5),range(2,23),i*.17])
 }
 experience.look=index===0?[8,-.52,9]:[5,-1,22];
 experience.update=a=>{for(let [m,x,s,k] of lamps){
 m.position.copy(v(index===0?x+sin(a*.31+k)*.33:x*.53,waterY-.045+.04*sin(a*2+k*9),index===0?s+2.2*sin(a*.16+k):17+s*.61));
 m.rotation.y=k+a*.1;m.rotation.x=.054*sin(a*2+k);m.scale.setScalar(max(.001,sm((a-k)*1.8)))
 }}
 }else if(index===3){
 let skis=separate(()=>{
 for(let j of [-1,1]){
 box(j*.215,.01,0,.135,.035,1.97,'#202d4a');box(j*.215,.032,.49,.14,.012,.76,'#c33724');box(j*.215,.042,.64,.149,.014,.12,'#fff2de');
 beam([j*.215,.014,.97],[j*.215,.11,1.11],.071,'#b9432d')
 }},group);
 experience.update=a=>{skis.position.copy(v(player.x,height(player.z)+.055,player.z+.24));skis.rotation.y=-player.yaw;skis.rotation.x=atan2(height(player.z+.5)-height(player.z-.5),1);if(player.z>35)group.visible=false}
 }else if(index===4){
 experience.look=[10,.04,9]
 }else if(index===5){
 let machine=separate(()=>{
 box(-3.43,1.28,6,1.05,2.56,1.92,'#bb2634');
 box(-2.88,1.73,6,.08,1.27,1.75,'#fff2cd');
 for(let row=0;row<3;row++)for(let j=0;j<7;j++){
 let s=5.29+j*.235,y=1.24+row*.38;
 cyl(-2.82,y,s,.077,.077,.213,pick(['#b02728','#395476','#79983b','#ffc742']));cyl(-2.82,y+.208,s,.074,.074,.036,'#f1f0e7');
 box(-2.832,y-.055,s,.16,.055,.13,'#e57841')
 }
 box(-2.81,.46,6,.17,.32,1.27,'#24203a');box(-2.82,.93,6.55,.2,.19,.31,'#20334e')
 });
 glow(-2.71,1.63,6,2.23,'#ffb770',.38);
 let cup=separate(()=>{
 cyl(0,0,0,.105,.105,.33,'#cf5536',20);cyl(0,.33,0,.106,.106,.012,'#dbc49d',20);cyl(0,-.01,0,.108,.108,.017,'#dfdfcd',20);
 cyl(0,.18,0,.1055,.1055,.096,'#edcc9a',20);cyl(-.024,.343,.023,.038,.038,.003,'#49342a',12)
 },group);
 let steam=Array.from({length:6},()=>glow(0,0,0,.26,'#fff7e6',.2,false,group));
 experience.update=a=>{
 if(a>=6){group.visible=false;return}
 let x=player.x+.47*cos(player.yaw)+.81*sin(player.yaw),s=player.z+.81*cos(player.yaw)-.47*sin(player.yaw);
 let y=height(player.z)+1.03+player.pitch*.78-.68*(1-sm(a*1.55)*sm((6-a)*1.31));
 cup.position.copy(v(x,y,s));
 steam.forEach((m,j)=>{let f=(a*.64+j/6)%1;m.position.copy(v(x+sin(a+f*7)*.055,y+.34+f*.45,s));m.material.opacity=(1-f)*.21})
 }
 }else if(index===6){
 let birds=[];for(let j=0;j<6;j++){
 let bird=separate(()=>{
 rock(0,0,0,.24,.25,.38,'#785248');rock(0,.11,.21,.155,.29,.15,'#14443a');box(0,.238,.375,.16,.062,.205,'#f89737');
 rock(.12,.07,-.05,.14,.18,.22,'#d3c39b')
 },group);birds.push(bird)}
 experience.look=[7,-.75,11];experience.update=a=>birds.forEach((m,i)=>{let t=sm((a-i*.48)/6.9);m.position.copy(v(15-10*t+i,waterY+.06*sin(a*3.3+i),6+i*1.45+sin(i*12+a*.4)));m.rotation.y=1.52+.34*sin(a*.73+i)})
 }else if(index===12||index===14){
 experience.look=index===12?[-6,8,29]:[10,9,24];
 let sparks=[],p=new Float32Array(2400*3),color=new Float32Array(2400*3),geometry=new T.BufferGeometry();
 for(let j=0;j<10;j++){
 let x=index===12?range(-17,12):range(3,11),y=range(6.8,16),s=range(20,38),c=rgb(pick(['#f76761','#f9c152','#ffe4b7','#5ddde5','#ed9177']));
 for(let k=0;k<240;k++){
 let theta=k*.618034*tau,up=range(-1,1),r=range(3.2,7.3),l=r*sqrt(1-up**2);sparks.push([x,y,s,l*cos(theta),up*r,l*sin(theta),j*.91,c])}
 }
 geometry.setAttribute('position',new T.BufferAttribute(p,3));geometry.setAttribute('color',new T.BufferAttribute(color,3));
 let show=new T.Points(geometry,new T.PointsMaterial({vertexColors:true,transparent:true,size:.185,opacity:1,depthWrite:false,blending:T.AdditiveBlending,map:particles.material.map}));
 show.frustumCulled=false;group.add(show);
 experience.update=a=>{
 for(let i=0;i<sparks.length;i++){let [x,y,s,dx,dy,dz,offset,c]=sparks[i],t=a-offset,q=1-Math.exp(-1.85*max(t,0));
 p[i*3]=x+dx*q;p[i*3+1]=y+dy*q-1.62*t*t;p[i*3+2]=-s-dz*q;
 for(let j=0;j<3;j++)color[i*3+j]=t>=0?c[j]*max(0,1.82-t):0;
 }
 geometry.attributes.position.needsUpdate=geometry.attributes.color.needsUpdate=true;
 if(a>11)group.visible=false
 }
 }else if(index===7)experience.look=[-5,2,11];
 else if(index===8)experience.look=[6,13,36];
 else if(index===9)experience.look=[2,10,12];
 else if(index===10)experience.look=[14,1,11];
 else if(index===11)experience.look=[7,6,13];
 else if(index===13)experience.look=[-12,10,25];
 else if(index===15)experience.look=[14,7,29];
}
function setMoment(){
 if(!experience)return;
 if(index===4&&experience.seen){facePath();actionTime=-100;experience.seen=false;experience.group.visible=false;zone='';return}
 if(index===13&&experience.seen){endWheel();return}
 hero.kick=1;body.halt();toggleAuto(false);actionTime=elapsed;experience.group.visible=true;experience.seen=true;zone='';
 notifyUser(moments[index][1],3100);
 if(index===5){note(76,0,.146,.48);note(52,.16,.14,.31)}
 if(index===3){speedRun=1.1;player.yaw=0;player.pitch=-.465}
 if(index===1||index===7||index===9){
 let tune=index===1?[74,78,81,86,83,81,78,74,76,78,76,71,74]:index===7?[76,81,83,81,78,74,76,78]:[81,86,90,85,81,78,81,86];
 tune.forEach((n,i)=>note(n,i*(index===1?.39:.24),.15,2.2))
 }else if(index===8||index===10){
 for(let i=0;i<3;i++){note((index===10?45:38)+i*12,i*.05,.15,9.1);note((index===10?45:38)+i*12+.11,.24+i*.05,.085,7.6)}
 }else if(index!==3)chime(2)
}
function stepMoment(dt,walking){
 if(!experience)return;
 if(!experience.group.visible&&index!==4&&index!==3)return;
 let a=elapsed-actionTime;
 if(experience.group.visible)experience.update(a);
 if(index===3){
 cameraDip=lerp(cameraDip,speedRun?.43:0,expEase(10.3,dt));
 if(speedRun&&!pointer&&clock>lookUntil){
 player.yaw+=wrap(atan2(center(player.z+5)-player.x,5)-player.yaw)*expEase(6.92,dt);
 player.pitch=lerp(player.pitch,-.458+atan2(height(player.z+3)-height(player.z),3),expEase(7.87,dt));
 }}
 if(index===4){
 if(walking&&a>.28){actionTime=-100;experience.seen=false;experience.group.visible=false;zone=''}
 cameraDip=lerp(cameraDip,experience.seen?.69:0,1-Math.exp(-dt*3))
 }
 if(index!==13&&experience.look&&a>=0&&a<1.55&&!pointer&&!walking&&experience.seen){
 let [X,Y,Z]=experience.look,x=X-player.x,y=Y-1.62,z=Z-player.z,k=(1-Math.exp(-dt*4))*sm((1.55-a)*2);
 player.yaw+=wrap(atan2(x,z)-player.yaw)*k;player.pitch=lerp(player.pitch,atan2(y,hypot(x,z)),k)
 }
}
function wheelRide(){
 if(index!==13||!experience?.seen)return;
 if(experience.leaving){let u=sm((elapsed-experience.leaving.t)/1.46);camera.position.lerp(experience.leaving.eye,1-u);camera.quaternion.slerp(experience.leaving.q,1-u);if(u===1){experience.seen=false;experience.leaving=null;zone=''}return}
 let t=clamp((elapsed-actionTime)/19),a=sm(t)*tau;
 let x=-12+7.1*sin(a),y=10-7.1*cos(a),s=23.7,u=sm(t*7)*sm((1-t)*7);
 let p=v(x,y,s);
 camera.position.lerp(p,u);
 if(!pointer&&clock>lookUntil){
 camera.rotation.y=lerp(camera.rotation.y,-1.49,u);
 camera.rotation.x=lerp(camera.rotation.x,-.33*u,u)
 }
 if(t>=1){experience.seen=false;zone=''}
}

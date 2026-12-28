function iris(value,opening=false){
 uniforms.iris.value=clamp(value);uniforms.entering.value=+opening
}
function filmText(small,title,sub){
 $('#sceneTitle').textContent=title;$('#sceneDate').textContent=small;$('#sceneLine').textContent=sub;
}
function letterbox(on){
 document.body.classList.toggle('cinematic',on);$('#skip').hidden=!on;
 $('#film').style.opacity=on?1:0
}
function inFilm(){return playing&&flow&&flow.mode!=='walk'}
class Direction{
 constructor(resume=false){
 this.mode=resume||opt.steady?'walk':'intro';this.start=elapsed;this.finished=false;
 this.duration=3.88;iris(this.mode==='walk'?0:.47,true);
 letterbox(this.mode!=='walk');
 filmText('DAY '+String(index+1).padStart(2,'0')+'　　'+D.date+'　　'+D.time,D.name,D.title);
 if(this.mode==='intro'){breeze(2.14,.066,370);$('#caption').style.opacity=0}
 }
 opening(fov){
 let u=clamp((elapsed-this.start)/this.duration),vignette=sm(u*8)*(1-sm((u-.65)/.22)),ease=sm(u);
 $('#caption').style.opacity=vignette;$('#caption').style.translate='0 '+(1-sm(u*3.3))*17+'px';
 let close=[1,2,4,5,7,8,9,11,14,15].includes(index);
 let side=index%2===0?1:-1,eyeY=close?2.97:4.92;
 let x=index===0?2.02+.38*sin(u*PI):side*(close?1.51:2.09)*cos(u*1.94);
 let from=v(x,eyeY-.8*u,-7.25+u*1.05);
 let aim=v(index===0?.43:0,index===0?1.37:1.08,-1.47+5.47*sm(u));
 let end=camera.position.clone(),q=camera.quaternion.clone();
 camera.position.copy(from).lerp(end,ease);
 let rotation=new T.Quaternion().setFromRotationMatrix(new T.Matrix4().lookAt(from,aim,new T.Vector3(0,1,0)));
 camera.quaternion.copy(rotation).slerp(q,ease);
 iris(.62*(1-sm(u*4)),true);
 if(u===1)this.finished=true;
 return lerp(46.5,fov,ease)
 }
 walk(){
 this.mode='walk';this.finished=false;iris(0);
 letterbox(false);$('#caption').style.opacity=0;zone='';lookUntil=clock;
 }
 leave(){
 if(this.mode!=='walk')return;
 this.mode='outro';this.start=elapsed;this.finished=false;
 $('#toast').style.opacity=0;this.source=camera.position.clone();this.quat=camera.quaternion.clone();this.fov=camera.fov;
 this.duration=opt.steady?.5:2.34;
 stopInputs();releaseMouse();letterbox(true);
 $('#caption').style.opacity=0;
 this.startPoint=crane.position.clone();hero.kick=1;
 effects.burst(goal.position,'#ffd582',68,1.71);breeze(1.9,.132,740);
 note(50,0,.138,4.7);chime(index%4)
 }
 departure(fov){
 let u=clamp((elapsed-this.start)/this.duration),a=sm(u*1.47),b=sm((u-.29)/.71);
 let end=v(D.offset,D.rise+1.79,38.43+2.24*b),aim=v(D.offset,D.rise+1.86,43);
 camera.position.copy(this.source);
 camera.quaternion.copy(this.quat);
 if(!opt.steady){
 camera.position.lerp(end,a);
 camera.quaternion.slerp(new T.Quaternion().setFromRotationMatrix(new T.Matrix4().lookAt(end,aim,new T.Vector3(0,1,0))),a);
 }
 let m=crane.position;
 m.copy(this.startPoint).lerp(v(D.offset,D.rise+1.94,42.57),sm(u*1.3));m.y+=.46*sin(u*PI*1.5);m.x+=.4*sin(u*tau);crane.rotation.y=-u*PI*.81;
 goal.scale.setScalar(6+9*b);goal.material.opacity=.47+.86*b;
 iris(opt.steady?sm(u)*.74:sm((u-.53)/.47));
 if(u===1)this.finished=true;
 return lerp(this.fov,opt.steady?this.fov:73,a)
 }
 finishFrame(){
 if(!this.finished)return;
 this.skip()
 }
 skip(){
 if(this.mode==='ride'){loadDestination(index,false);return}
 if(this.mode==='intro'){this.walk();return}
 if(this.mode==='outro'){
 this.walk();
 if(!save.visited.includes(index))save.visited.push(index);
 save.last=index===15?0:index+1;save.check=null;persist();
 player.z=37.5;body.halt();
 card(index,true);$('#sheet').classList.remove('received');void $('#sheet').offsetWidth;$('#sheet').classList.add('received');
 note(81,0,.12,2.45)
 }
 }
}
// A separate three-dimensional shot links the longer legs of the itinerary.
function journey(i){
 let road=[2,5,10,11].includes(i),north=i<=6;destroy();D=days[i];index=i;P=skies[i===7?6:D.sky];light=P[5];night=light<.64;snow=north;
 let prior=({2:'小樽',5:'定山溪',7:'关西机场',10:'京都',11:'河原町',12:'大阪',13:'福岛站',14:'大阪',15:'大阪'})[i]||days[i-1].name;waterY=-2.6;G=startBatch();scene=new T.Scene();texes=[];seed=4193+i*39;updates=[];objects={};steps=[];folds=[];locks=[];
 makeGlow();environment();mountains();
 let panel=lit('#695659'),frost=north?P[4]:lit('#366052');
 for(let j=0;j<46;j++){
 let x=range(-68,68),z=range(20,37),h=range(3,9);rock(x,-3,z,range(6,12),h,8,frost);
 pine(x,h*.5-1.3,z,range(2,8));
 if(j%3===0)pine(x+3,h*.5-1.3,z+1,range(2,7))
 }
 for(let i=-9;i<10;i++){
 box(i*6,-1,7,1.11,4.46,3.88,panel);box(i*6,.91,7,2.16,.38,4.4,panel);
 for(let j of [-1,1])beam([i*6,0,7+1.6*j],[i*6+3,1.43,7+1.6*j],.12,lit('#553430'))
 }
 box(0,1.26,7,132,.43,4.56,panel);
 for(let j of [-1,1])box(0,1.529,7+j*(road?1.9:.78),132,.084,.116,road?'#f0d198':lit('#45404c'));
 for(let k=-70;k<72;k+=2.8){
 if(road)box(k,1.51,6.3,1.22,.049,.105,'#f1d87b');
 else for(let j=0;j<4;j++)box(k+.7*j,1.486,7,.22,.07,2.15,lit('#654b3b'));
 box(k,1.84,5,.071,.75,.071,panel)
 }
 box(0,2.19,5,140,.08,.12,lit('#c69661'));
 let vehicle=nodeAt(scene);vehicle.userData.dynamic=true;
 if(road){
 separate(()=>{
 let dark='#172338',red='#b62f22';
 box(0,.65,0,4.52,.78,1.98,red);box(-.29,1.24,0,3.21,.71,1.82,dark);box(-.29,1.64,0,3.22,.13,1.93,'#fcf1dc');
 for(let k of [-1.88,-.94,.29,1.25])box(k,1.21,0,.094,.83,1.854,red);
 for(let j of [-1,1]){
 box(2.268,.76,j*.736,.06,.21,.38,'#fff1b7');
 for(let x of [-1.42,1.44]){
 beam([x,.385,j*.76],[x,.385,j*1.04],.396,dark,16);
 for(let k=0;k<16;k++){
 let a=k*PI/8,b=a+PI/8;tri([x,.385,j*1.045],[x+.397*cos(a),.385+.397*sin(a),j*1.045],[x+.397*cos(b),.385+.397*sin(b),j*1.045],k%3?'#172338':'#40405a')
 }}
 }
 box(-.23,1.865,0,1.92,.33,1.36,'#cfb38e')
 },vehicle);
 }else{
 separate(()=>{
 for(let k=0;k<4;k++){
 let x=-11.39*k;
 box(x,1.72,0,11.16,2.51,2.62,'#eef0df');box(x,2.04,0,11.21,1.05,2.66,'#293551');
 box(x,1.13,0,11.22,.28,2.68,i===7?'#1c579c':'#008077');
 box(x,3.035,0,10.82,.22,2.54,'#a3adbb');box(x,3.24,0,4.27,.22,2.17,'#61607a');
 for(let j=-4;j<=4;j++){box(x+j*1.16,2.04,0,.95,.765,2.7,j%3?'#ffda9c':'#eba668');box(x+j*1.16,1.75,0,.26,.19,2.72,'#91605b')}
 for(let j of [-1,1])box(x+3.23*j,.367,0,2.23,.62,2.02,'#24273f')
 }
 box(5.644,1.65,0,.15,2.21,2.51,'#263449');
 for(let j of [-1,1])box(5.739,1.057,j*.87,.15,.18,.36,'#ffefc1')
 },vehicle)
 }
 for(let j of [-1,1])glow(road?2.3:5.79,road?.753:1.07,j*.78,1.57,'#ffbb55',.52,false,vehicle);
 for(let j=-5;j<7;j++){let x=j*8.5+3;rock(x,-3,-8,5,3,4,frost);if(j%3!==0)pine(x,-.37,-6,range(2.1,3.47))}
 mesh(G);G=null;driftFX();bake();uniforms.cut.value=0;uniforms.roof.value=0;uniforms.brush.value=.33;
 flow=Object.create(Direction.prototype);flow.mode='ride';flow.rideVehicle=vehicle;flow.road=road;
 elapsed=0;letterbox(true);filmText(road?'車　窓　　/　　'+D.date:'列　車　　/　　'+D.date,prior+'　→　'+D.name,i===7?'北海道的雪，留在了身后。':D.line);
 $('#caption').style.opacity=0;breeze(3.3,.15,road?290:439);
 if(!road){note(64,.2,.106,2.3);note(69,.56,.094,2.2)}
}
function frameRide(dt){
 elapsed+=dt;let u=clamp(elapsed/3.94),road=flow.road;
 let x=lerp(road?-14:-11,road?14:23,u);
 flow.rideVehicle.position.copy(v(x,1.51+.012*sin(elapsed*27),7));
 camera.position.copy(v(lerp(-8,10,u),5.4+u*2.35,-17.5+u*4.8));camera.lookAt(v(lerp(-7,11,u),2.54,8));
 camera.fov=innerWidth<innerHeight?69:45;camera.updateProjectionMatrix();
 $('#caption').style.opacity=sm(u*5)*(1-sm((u-.7)*4));$('#caption').style.translate='0 0';
 iris(max(1-sm(u*6.3),sm((u-.8)*5)),u<.5);for(let fn of updates)fn(elapsed,dt);render3D(elapsed);
 if(u>=1)flow.skip()
}
function endWheel(){
 if(index!==13||!experience?.seen||experience.leaving)return;
 experience.leaving={t:elapsed,eye:camera.position.clone(),q:camera.quaternion.clone()};zone=''
}

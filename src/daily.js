// The new walkers share the same collision, navigation and conversation system.
function streetVisitors(){
 backstreetResidents();
 let k=town.kyo;
 let days=k?[
  ['直美',[[8.82,16.96],[8.82,16.96]],.034,'#8d6850','#b08c67','要等风把花吹到镜头里。再等一小会儿。'],
  ['香织',[[9.93,5.4],[9.93,16.82],[9.73,20.03],[9.69,5.4],[9.91,-1.7]],0,'#58787f','#c29276','今天从东山下来，顺路给家里带一包茶。'],
  ['渡边',[[6.13,14.8],[6.13,14.8]],-PI/2,'#646270','#998879','这份樱饼，每天都卖得很快。']
 ]:[
  ['诚一',[[1.778,58.29],[1.778,58.29]],1.121,'#655247','#936346','等运河里的灯影平下来，刚好可以按快门。'],
  ['弥香',[[-1.56,14.1],[-1.56,29.15],[-1.581,35.48],[-1.58,14.1],[-1.56,7.72]],PI,'#445460','#dc9752','走路小心一点，前面石板上的冰还没化。'],
  ['佐伯',[[-1.997,10.93],[-1.997,10.93]],-PI/2,'#594447','#cd8663','我在等一件玻璃器皿冷下来。']
 ];
 days.forEach(([name,path,yaw,coat,scarf,reply],i)=>{
  person(74+i,path,coat,scarf,yaw,{posed:i!==1,guest:true,name:'交谈 · '+name,act:()=>talk(name,k?'东山散步':'运河雪景',reply,[['再会',closeModal]])})
 })
}
function streetLuggage(r,torso,limbs){
 let {id}=r;
 if(id===74){
  r.camera=nodeAt(torso,0,.159,.316);
  separate(()=>{
   box(0,0,0,.163,.092,.058,'#282428');
   for(let j of [-1,1])box(0,.037*j,0,.167,.009,.068,'#b5afa3');
   box(.014,.057,0,.059,.041,.056,'#2c2625');
   for(let [z,R,C] of [[.038,.045,ironBlue],[.054,.043,'#575453'],[.069,.043,'#2a2524'],[.083,.034,'#b1a997'],[.09,.032,'#19212a']]){
    for(let j=0;j<16;j++){
     let at=(a,u)=>[R*cos(a),R*sin(a),u];
     face(at(j*tau/16,z-.022),at(j*tau/16,z),at((j+1)*tau/16,z),at((j+1)*tau/16,z-.022),C);
     tri([0,0,z],at(j*tau/16,z),at((j+1)*tau/16,z),C)
    }
   }
  },r.camera)
 }
 if(id===75){
  r.purchase=nodeAt(limbs[0].elbow,-.031,-.32,0);
  separate(()=>{
   for(let j of [-1,1]){
    beam([0,0,0],[j*.053,-.114,.068],.006,'#4b372e');
    beam([0,0,0],[j*.053,-.114,-.068],.006,'#4b372e')
   }
   let color=town.kyo?'#bba577':'#bb8357';
   box(0,-.261,0,.155,.292,.271,color);
   box(0,-.128,0,.163,.024,.278,'#d0ad7d');
   for(let j of [-1,1])box(0,-.27,.093*j,.157,.281,.009,'#986943');
   box(-.081,-.259,0,.006,.081,.086,'#78382e')
  },r.purchase)
 }
}
function shoulderAction(r,t,spd,bow,limbs,head,torso){
 if(r.camera){
  let a=(t+1.13)%10.31,lift=sm((a-1.24)/1.423)*(1-sm((a-5.42)/1.66))*(1-bow)*(1-spd);
  let angle=lift*(town.kyo?.269:.046);
  head.rotation.x+=angle;head.rotation.y*=1.-lift;
  r.camera.position.set(-.019,.116+lift*.519,-(.34-lift*.154));
  r.camera.rotation.x=angle;

 }
 if(r.purchase){
  let {arm,elbow}=limbs[0];
  arm.rotation.z=-.304;arm.rotation.x=-.109+.107*spd*cos(t*4.6);elbow.rotation.x=.216;
  r.purchase.rotation.set(-arm.rotation.x-elbow.rotation.x+.127*sin(t*4.11),.044*sin(t*2),.192)
 }
 if(r.id===76)head.rotation.x-=.212+.075*sin(t*.816);
}
function clockDetails(x,z){
 let C='#bba07b',bronze='#56432e';
 for(let k of [-1,1])for(let j of [-1,1]){
  for(let n=0;n<19;n++)box(x+k*2.214,.245+n*.412,z+j*2.083,.371,.379,.356,n%2?C:'#c5ad8a');
  cyl(x+k*1.661,8.314,z+j*1.661,.157,.148,3.17,bronze,12);
  for(let h of [8.37,8.678,11.218,11.385])cyl(x+k*1.661,h,z+j*1.661,.214,.209,.12,C,10)
 }
 for(let h of [3.76,7.456,8.131,11.502])for(let j=-7;j<=7;j++){
  box(x+j*.302,h,z-2.231,.138,.206,.171,bronze);
  for(let k of [-1,1])box(x+k*2.264,h,z+j*.274,.201,.225,.123,bronze)
 }
 for(let [v,H] of [[1.66,1.793],[5.467,2.201]]){
  for(let k of [-1,1])for(let s of [-1,1]){
   let q={x:x+k*2.321,z:z+s*1.038,s:k};
   archedBay(q,0,v-.748,.439,H-.362,true,'#d0955e')
  }
 }
 for(let i=0;i<16;i++){
  let a=i*PI/16,b=a+PI/16,tip=(t,R)=>[x+R*cos(t),5.609+R*sin(t),z-2.248];
  face(tip(a,.716),tip(a,.908),tip(b,.908),tip(b,.716),i%2?C:'#dbc19b');
  tri(tip(a,.719),tip(b,.719),[x,5.609,z-2.222],'#bd8c5c');
  if(i%2===0)beam([x,5.609,z-2.269],tip(a,.729),.026,bronze)
 }
 box(x,4.987,z-2.187,1.479,1.281,.116,'#a68058');
 for(let i=-3;i<=3;i++)box(x+i*.214,4.986,z-2.276,.036,1.27,.063,bronze);
 box(x,5.591,z-2.301,1.521,.081,.062,bronze);
 box(x,4.318,z-2.201,1.79,.097,.427,C)
}

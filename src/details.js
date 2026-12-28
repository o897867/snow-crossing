function boat(x,z,scale=1){
 if(town&&!town.kyo)return motorLaunch(x,z,scale);
 let m=separate(()=>{
 let h=waterY+.12;
 for(let j of [-1,1]){
 face([0,h-.24,-2],[0,h-.24,2],[j*.72,h+.23,1.62],[j*.72,h+.23,-1.62],'#e0caac');
 for(let end of [-1,1])tri([0,h-.24,end*2],[j*.72,h+.23,end*1.62],[0,h+.47,end*2.21],'#fbf3dc');
 beam([j*.71,h+.24,-1.65],[j*.71,h+.24,1.65],.037,'#7a4732')
 }
 box(0,h+.18,0,1.43,.16,3.2,lit('#aa7561'));
 box(0,h+.5,.4,1,.6,1.12,'#486478');box(0,h+.86,.4,1.24,.12,1.37,'#e9e2cc');cyl(0,h+.9,.4,.03,.02,1.08,'#422727')
 });
 m.scale.set(scale,1,scale);m.position.set(x,0,-z);updates.push(t=>{m.position.y=.06*sin(t*1.21+x);m.rotation.z=.047*sin(t*1.44+x)})
}
function bamboo(){
 for(let j of [-1,1]){
 for(let i=0;i<138;i++){
 let z=range(-13,54),x=center(z)+j*range(3.5,16.5),y=height(z),h=range(9,19),lean=range(-2.5,2.5),r=range(.065,.19),c=pick(['#557745','#90a34a','#71934b','#375e42','#7f9f67']);
 let a=[x,y-3,z],b=[x+lean,y+h,z];
 beam(a,b,r,c,7);
 for(let yy=0;yy<h;yy+=1.03)beam([x+lean*(yy+3)/(h+3),y+yy,z],[x+lean*(yy+3)/(h+3),y+yy+.069,z],r*1.11,mul(c,.65),7);
 for(let k=0;k<6;k++){let p=[x+lean+range(-2,2),y+h*range(.49,1),z+range(-2,2)];rock(...p,1.55,.68,1.3,mul(c,range(.82,1.26)),5)}
 }
 for(let z=-7;z<16;z++){
 box(j*3,.55,z,.16,1.1,1.03,'#6f5833');box(j*3,1.13,z,.19,.12,1.04,'#bc995d');cyl(j*2.94,0,z,.072,.065,1.26,'#443621')
 }
 }
 for(let i=0;i<240;i++){let z=range(-6,16),x=range(-3,3);tri([x,.014,z],[x+range(.06,.19),.014,z+.1],[x+.17,.014,z+.22],pick(['#cfa45a','#90894a','#866535']))}
}
function tower(x,z){
 if(index===12){
 let c='#fc4827';for(let i=0;i<18;i++){
 let a=i*tau/18;
 for(let j of [-1,1])beam([x+3.2*cos(a),.1,z+3.2*sin(a)],[x+2.65*cos(a+j*2.42),16,z+2.65*sin(a+j*2.42)],.071,c);
 }
 for(let i=0;i<18;i++){let r=hypot((1-i/17)*3.2-2.0*i/17,1.69*i/17);cyl(x,16*i/17,z,r,r,.09,'#ff6b39',24)}
 cyl(x,15.9,z,2.65,2.65,2.3,'#654350',24);
 for(let i=0;i<4;i++)cyl(x,16+.68*i,z,2.76,2.8,.14,'#ffce7f',24);
 cyl(x,18.18,z,2.82,.7,.6,'#f3322c',20);cyl(x,18.7,z,.15,.04,2.35,'#ff7943');glow(x,21,z,1.8,'#ff7733')
 for(let i=0;i<20;i++)beam([x+7+i*.57,.1,z+11],[x+15,2+10*(1-i/20)**2,z+16+i*.6],.103,'#fedc95');
 }else{
 cyl(x,0,z,1.7,.57,14,'#ddd2cc',24);cyl(x,13,z,.72,2.03,1.15,'#ebd2ac',24);cyl(x,14,z,2,2,1.2,'#5c6b80',24);
 for(let i=0;i<4;i++)cyl(x,14+.4*i,z,2.14,2.14,.14,'#ff9362',24);cyl(x,15.37,z,.88,.15,5,'#ed5535');glow(x,20.4,z,2,'#ff3952')
 }
}
function train(x,y,z,across){
 let group=new T.Group();scene.add(group);
 let k=lit('#2a3853');
 for(let layer of [-1,1])box(across?0:x+layer*.74,y-.18,across?z+layer*.74:18,across?160:.14,.24,across?.14:155,k);
 box(across?0:x,y-.65,across?z:18,across?148:4.5,.84,across?4.5:155,lit('#6d6c70'));
 for(let j=-6;j<=6;j++)box(across?j*9:x,y*.5-1,across?z:j*9,1.2,y+2,1.2,lit('#79726b'));
 separate(()=>{for(let i=0;i<5;i++){
 let s=i*11.6;
 box(0,1.63,s,2.65,2.72,11.45,'#c8d3df');box(0,3.05,s,2.39,.21,11.27,'#9caeba');
 box(0,.9,s,2.68,.22,11.47,index===7?'#3358b4':'#f6a932');
 for(let j of [-1,1]){
 for(let a=-3;a<=3;a++)box(1.334*j,1.99,s+1.45*a,.05,.93,1.23,pick(['#ffda91','#ffe7ab','#fbbf67']));
 for(let t of [-1,1])box(j, .29,s+t*3.5,.54,.5,2.4,k)
 }
 }box(0,2.16,-5.74,2.59,1.22,.08,k);for(let j of [-1,1])box(j*.86,.84,-5.74,.45,.21,.14,'#fff6c4')
 },group);
 group.position.copy(v(x,y,z));if(across)group.rotation.y=-PI/2;
 updates.push(t=>{if(across)group.position.x=16-(t*10)%136;else group.position.z=-15+((index===11&&experience?.seen?t-actionTime:t)*6+(x>0&&index===7?32:0))%113})
}
function amusement(){
 let x=-12,z=25,y=10;
 let wheel=new T.Group();scene.add(wheel);wheel.position.copy(v(x,y,z));updates.push(t=>wheel.rotation.z=.068*t);
 separate(()=>{ring(0,0,0,8,.17,'#eb4f48',80);ring(0,0,0,7,.1,'#fffac9',80);for(let i=0;i<20;i++){let a=i*PI/10;beam([0,0,0],[8*cos(a),8*sin(a),0],.06,'#efe6cd');rock(8*cos(a),8*sin(a)-.56,0,.65,1.21,.75,pick(['#ffae25','#e35852','#42cbd9']))}},wheel);
 for(let j of [-1,1])beam([x+j*4,0,z-1],[x,y,z],.35,'#e06b4c');
 function point(u){return [14+8.5*sin(u),10-8.5*cos(u),18+1.67*u]}
 for(let i=0;i<92;i++){let t=tau*i/92;
 let a=point(t),b=point(t+tau/92);
 for(let j of [-1,1])beam([a[0],a[1],a[2]+j*.66],[b[0],b[1],b[2]+j*.66],.13,'#299da9');
 beam([a[0],a[1],a[2]-.72],[a[0],a[1],a[2]+.72],.08,'#ffb345');
 if(i%17===0)beam([a[0],-1,a[2]],a,.17,'#438c99')
 }
 for(let i=0;i<4;i++){let m=separate(()=>box(0,.46,0,1.37,.87,1.46,'#ff4b3b'));updates.push(t=>{let a=(t*1.7+i*.178)%tau;m.position.copy(v(...point(a)));m.rotation.z=a})}
}
function bath(){
 for(let z=0;z<16;z+=3){
 box(-3,2,z,.22,4,.22,lit('#804d33'));box(2.95,2,z,.2,4,.2,lit('#804d33'));
 box(0,4,z,6.8,.36,3.03,lit('#533427'));box(0,3.8,z,6.6,.23,.24,lit('#3f2628'));lantern(-2.7,2.7,z,'#ffd087')
 }
 for(let i=0;i<28;i++){let x=range(4,13),z=range(-3,19),y=range(.3,2.5),s=range(2,6);
 let p=glow(x,y,z,s,'#fffcf5',.14);updates.push(t=>{p.position.y=(y+t*.28)%3.25;p.position.x=x+sin(t*.4+z)*.62;p.material.opacity=.14*sin(p.position.y*PI/3.25)})}
}
function mapFeatures(){
 let i=index,x=D.offset,y=D.rise;
 if([0,1,5,6,7,11,12,13,14].includes(i))skyline();
 if([2,3,4,6,9,10].includes(i)){
 for(let j of [-1,1]){
 if(i===10&&j===1)continue;for(let a=0;a<48;a++){
 let z=range(-20,62),cx=center(z)+j*range(i===4?13:10,39),hh=range(3,11);
 rock(cx,waterY-1,z,5,hh*.56,5,snow?P[4]:lit('#4d714c'));pine(cx,waterY+hh*.36,z,hh)
 }
 }
 }
 if(i===10){for(let j=0;j<30;j++){let z=range(-15,60);rock(33,-2,z,6,8,6,lit('#3b5a49'));pine(32,4,z,range(5,12))}}
 if(i===0||i===10){
 for(let j=-2;j<=6;j++){
 let z=j*9;
 house(i===0?18:16,z,-1,8.86,range(4.5,6.4),i===0?'kura':'ine',-.33,i===0?['石造倉庫','小樽運河','北一硝子'][j+1]:'');
 box(i===0?21:19,-.99,z,7.5,1.47,9.01,lit('#76717b'));
 if(i===10||j===2)boat(i===0?13:12,z)
 }
 if(i===0){
 for(let z=-8;z<24;z+=5){pine(-5,0,z,range(4,8));tree(-4.15,0,z+1.6,range(3.6,5.7))}
 for(let j=-1;j<6;j++)house(-10,j*9,1,8.7,range(4.3,6),'kura');
 railing(2.94,0,-7,15.8);
 for(let z=-5;z<16;z+=6)lamp(2.66,0,z);
 for(let z=19;z<46;z+=5){pine(-5,0,z,range(4,9));drift(-5,-1,z,3,2,4)}
 }else{
 for(let j=-1;j<3;j++)house(-4,j*6.4,1,6.33,5,'ine');boat(6,6);boat(9,23,1.4);railing(2.86,0,-7,16);
 }
 }
 if([1,2,4,8,11].includes(i)){
 for(let j of [-1,1]){
 if(j===1&&[4,11].includes(i))continue;
 for(let k=-1;k<3;k++){let names={1:['硝子','音楽箱','甘味処','小樽'],2:['温泉','ふる川','湯の宿','茶房'],4:['温泉','湯','お休み処','茶'],8:['八ツ橋','茶寮','京菓子','清水焼'],11:['鮨','炭火焼','福島','おでん']};
 house(j*(i===4?4.5:3.94),k*6.3,-j,6.23,range(5,6.2),i===2?'inn':'shop',0,names[i][(k+1+(j<0?2:0))%4])}
 }
 if(i===4)bath();
 if(i===1){box(-9,-.4,32,9,2.78,11,lit('#524650'));house(-7,32,1,10,8,'kura',1,'オルゴール堂');for(let j=-1;j<=1;j++)cyl(-5+j*1.3,0,24,.47,.19,5,lit('#ce7849'))}
 if(i===2){for(let j of [-1,1]){
 box(j*2.6,2.25,16,.27,5,.27,'#b63728');box(x+j*2.6,2.25+y,34,.27,5,.27,'#b63728');
 wire([j*2.6,4.71,16],[x+j*2.6,4.71+y,34],2.33,.072,'#ed6746');box(x+j*8,y-1.55,40,7.6,3.1,11,lit('#564638'));house(x+j*5,40,-j,10,6,'inn',y,'ふる川')
 }}
 if(i===8){box(6,-.22,36,9,3.44,9,lit('#54424a'));pagoda(6,1.5,36);for(let n=0;n<4;n++){box(-13,-1.8+n*1.17,19+7*n,7,3.62,7.01,lit('#554659'));house(-10,19+7*n,1,6.88,5,'shop',n*1.17);tree(9,0,18+n*6,6.6)}}
 if(i===11)train(7,5,0,false)
 }
 if(i===3){
 for(let n=0;n<36;n++){
 let s=16.25+n*.5;
 box(center(s),height(s)-1.06,s,20,1.91,.56,mul(P[4],.91));
 if(n%6===1)for(let side of [-1,1]){
 let x=center(s)+side*2.63,y=height(s);
 cyl(x,y-.2,s,.038,.035,1.46,'#444b75');tri([x,y+1.24,s],[x+.65*side,y+1.1,s+.17],[x,y+.87,s],side<0?'#fd3936':'#164fb8')
 }
 }
 for(let j of [-1,1])for(let a=0;a<17;a++){let s=range(-8,48);pine(center(s)+j*range(4,11),height(s)-.55,s,range(3,7))}
 for(let j of [0,1]){
 let f=t=>[6-t*18,6-t*2,9+t*40+j*2];
 beam(f(-.45),f(1.25),.038,'#354555');
 for(let a=0;a<6;a++){let m=separate(()=>{box(0,-1.3,0,1.34,1.4,1.27,'#ca3b32');box(0,-1.17,0,1.39,.66,1.29,'#354969');cyl(0,-.65,0,.05,.05,.68,'#182034')});
 updates.push(t=>m.position.copy(v(...f(((t*.043+a*.26)%1.56)-.36))))}
 }
 }
 if(i===5||i===14){
 const signs=['焼肉','ラーメン','かに料理','寿司','居酒屋','珈琲','たこ焼','うどん','焼鳥','串かつ','お好み焼','大衆酒場'];
 for(let j of [-1,1])for(let a=-2;a<10;a++){
 let s=a*5.2,xx=j<0?min(-3.99,center(s)-4.25):i===14?17:max(4.2,center(s)+4.1);
 city(xx,s,-j,5.17,range(7,15),signs[(a+2+(j+1)*3)%12]);
 box(xx-j*.5,-1.19,s,7,2.28,5.22,lit('#514353'))
 }
 if(i===14){boat(10,10,1.6);railing(2.89,0,-6,16)}
 }
 if(i===6){for(let j of [-1,1])for(let z=-6;z<19;z+=5)tree(j*3.5,0,z,range(4,9));house(-9,27,1,10,6,'kura',.3,'豊平館');boat(14,20)}
 if(i===7||i===15){
 for(let j of [-1,1]){
 for(let k=-1;k<=(i===7?9:3);k++){
 let z=k*5;box(j*3,2.75,z,.18,5.5,.18,lit('#4c565e'));beam([j*3,4,z],[j*.51,5.46,z],.085,lit('#4c565e'));box(0,5.53,z,6.55,.17,.14,lit('#454956'));
 if(j===1)box(0,5.62,z,6.7,.13,5.01,lit('#696672'));
 box(j*2.55,.012,z,.21,.03,5,'#ffd148')
 }
 }
 sign(0,4.29,7,3.8,.91,i===7?'京 都   KYOTO':'関西国際空港','#1e3542','#ffecb2',0,false);
 if(i===7){tower(12,39);train(-5,-.42,0,false);train(5,-.42,0,false)}
 else{
 let plane=separate(()=>{
 let shell='#ecedf7';
 for(let n=0;n<14;n++){
 let angle=tau*n/14,k=tau*(n+1)/14;
 let u=(a,m,z)=>[sin(a)*m,.9+cos(a)*m,z];
 for(let [a,c,b,d] of [[-7,.18,-3,.78],[-3,.78,4.71,.78],[4.71,.78,5.89,.63],[5.89,.63,6.74,.22],[6.74,.22,6.98,0]]){
 face(u(angle,c,a),u(k,c,a),u(k,d,b),u(angle,d,b),mul(shell,.84+.18*cos(k)))
 }}
 tri([0,1.28,-3.2],[0,1,-6.7],[0,4.27,-7.21],'#c72e26');
 for(let j of [-1,1]){
 face([0,.76,-2],[0,.76,2.05],[j*8,1.58,-2.7],[j*8,1.5,-3.47],'#b5c4d9');
 face([0,1,-4.69],[0,1,-6.54],[j*2.71,1.18,-7],[j*2.71,1.2,-6.42],'#93a6be');
 box(j*.75,1.08,.44,.102,.078,8.38,'#cc3d2a');
 for(let k=0;k<17;k++)box(j*.753,1.21,-2.85+.45*k,.08,.129,.219,'#304663');
 box(j*.597,1.18,5.38,.28,.27,.66,'#304663');
 beam([j*2.88,.38,-.68],[j*2.88,.38,1.07],.55,'#9baab9',14);
 box(j*2.88,.38,1.079,.63,.57,.054,'#253542')
 }});
 plane.rotation.set(.12,-1.31,.144,'YXZ');updates.push(t=>{let n=experience?.seen?(t-actionTime+3)%19:t%19;plane.position.copy(v(n*3.65-6,n*.96+.15,24+n*1.08))})
 }
 }
 if(i===9)bamboo();
 if(i===12){tower(-12,33);boat(12,16,2);boat(17,26);railing(2.85,0,-7,16);railing(-2.85,0,-7,16)}
 if(i===13)amusement();
 if([1,5,8,11,14].includes(i)){
 for(let z of [-4,6,16]){cyl(-3.13,0,z,.085,.058,7.1,lit('#44373a'));for(let j=0;j<3;j++)wire([-3.11,6+j*.34,z],[6,6+j*.34,z+3],.84)}
 }
}

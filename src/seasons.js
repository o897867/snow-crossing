// The calendar advances only while walking. Revisit any light from the festival journal.
const skiesFest=[
 ['晨雪','07:10','#557ba9','#ffd6ae','#b6b4bc','#416388','#fff4ce',0,[-.76,.208,.94]],
 ['晴昼','13:05','#2465ab','#deeff6','#a6c6d6','#316f99','#fff6cf',0,[.69,.63,-.42]],
 ['夕照','17:18','#302c71','#ff9744','#b67882','#463e69','#ffe3ac',.18,[.37,.152,-1]],
 ['暮雪','18:42','#172b61','#ffaf95','#827ca3','#24446b','#fff3dc',.11,[.39,.32,-1]],
 ['星夜','20:35','#050e30','#385285','#2b375d','#0a274e','#fff5d5',1,[-.32,.44,.88]]
];
const lampChoices=[['琥珀','#ff9c28'],['海蓝','#3fe7fa'],['樱粉','#ff7098']];
function prepareFestival(h){
 h.festival={sky:3,weather:1,flags:[],fish:[],photos:{},lantern:null,lit:false,auto:true,minutes:0,fishCount:0,...h.festival};
 let f=h.festival;
 Object.assign(town,{f,skyMix:skiesFest[f.sky].slice(),snowfall:f.weather,stepLength:0,foot:0,smudges:[],nextBurst:0,fireTo:-1,hourElapsed:f.minutes||0});
}
function stopFestival(){
 $('#quitAct').onclick=finishEvent;$('#quitAct').textContent='结束　Q';document.body.classList.remove('doing');
 if(!town)return;
 for(let id of ['quitAct','activity','tide'])$('#'+id).hidden=true;
 if(uniforms){uniforms.nightMix.value=0;uniforms.lampTint.value.setScalar(0)}
 document.body.classList.remove('doing','onboat')
}
function stamp(label){
 let f=town.f;if(!f.flags.includes(label)){f.flags.push(label);addStamp(label);note(88,.08,.048,1.63)}
}
function festivalStreet(){
 // Eaves with snow, icicles, hanging shop banners, jars and warm cookstoves.
 for(let [i,q] of shops.entries()){
 let {x,z,s,col}=q;
 for(let j=0;j<32;j++){
 let h=.041+rand()**3*.281,t=z+range(-3.94,3.92);
 cyl(x+s*(i===6?1.36:1.024),(i===6?3.13:2.91)-h,t,.003,.019+rand()*.017,h,'#c7e6fb',5)
 }
 if(i===6)continue;
 let X=x+s*.621,Z=z+3.373;
 for(let j=0;j<2;j++){
 let v=Z-j*.41;let h=j?.42:.671;
 cyl(X,.02,v,.175,.211,h,'#915132',11);
 for(let k of [.13,.81])cyl(X,.017+h*k,v,.213,.215,.037,ironBlue,11);
 cyl(X,.02+h,v,.208,.154,.092,P[4],11);
 for(let k=0;k<5;k++){let a=k*1.256;beam([X,.05+h,v],[X+.23*cos(a),h+.59+.189*sin(k*2.4),v+.201*sin(a)],.033,'#225443');rock(X+.17*cos(a),h+.364,v+.156*sin(a),.125,.144,.13,P[4])}
 }
 block(X,Z-.211,.44,.838);
 if([1,3,5].includes(i)){
 let u=x+s*.76,v=z-2.19;
 box(u,.93,v,.053,1.86,.059,inkWood);block(u,v,.112,.18);
 let page=sign(u,1.22,v+.31,.51,1.38,['','硝子細工','','音楽の森','','冬限定'][i],col,'#fff7db',s*PI/2);
 updates.push(t=>{page.rotation.y=s*PI/2+.26*sin(t*2.1+i);page.position.x=u+.061*sin(t*2.1+i)})
 }
 // Hanging menu cards and crockery give each counter a different silhouette.
 for(let d of [-1,1]){
 for(let j=0;j<3;j++){
 let u=1.81+j*.67;
 sign(x-s*u,2.187,z+3.715*d,.369,1.016,q.menu[j][0],'#ffe4ad',inkWood,d===1?0:PI,true)
 }
 for(let k=0;k<4;k++)cyl(x-s*4.616,1.084+k*.034,z+2.647*d,.101,.133,.031,k%2?'#f5e4cc':col,13)
 }
 if(i===0||i===2||i===4){
 for(let j of [-1,1]){let a=x-5.81*s,b=z+j*2.34;
 cyl(a,.036,b,.229,.231,.78,ironBlue);cyl(a,.82,b,.245,.238,.23,'#80938e',15);steamAt(a,1.07,b,2)}
 }
 }
 for(let [x,z] of [[1.34,5.64],[1.46,15.59],[1.71,24.22],[1.44,35.79],[14.75,9.8],[15.39,32.17],[-16.49,19.17],[-2.5,38.72],[-8.03,-17.83]]){
 for(let j=0;j<3;j++){let a=x+.38*cos(2.1*j),b=z+.38*sin(2.1*j);snowLamp(a,b,.56+j*.23)}
 block(x,z,.859,.83)
 }
 for(let z of [3.21,16.85,23.06,36.94]){
 chainLight([2.63,3.42,z],[13.77,3.42,z],.857,22);
 for(let i=0;i<5;i++)lantern(3.72+i*2.21,2.958-.771*sin((i+.5)/5*PI),z,i%2?'#ffd061':'#ff582a',.539)
 }
 for(let j=0;j<29;j++){
 let z=range(-18.91,40),x=j%2?3.384:13.034;
 if(bridges.some(b=>abs(z-b)<2.8))continue;
 let k=separate(()=>{cyl(0,0,0,.121,.098,.133,'#ffba4a');cyl(0,.134,0,.055,.008,.09,'#fff7bc')});glow(0,.158,0,.943,'#ffa149',.7,false,k);
 updates.push(t=>k.position.copy(v(x,waterY+.065+.044*sin(2*t+j),z+.142*sin(t*.6+j))))
 }
 for(let [x,z] of [[-11.43,10.1],[-17.83,-3.6],[18.96,17.5]])vending(x,z,x>0?-1:1);
 // A hand-decorated tree in the little public square.
 let x=-7,z=-12.65;
 pine(x,0,z,6.57);block(x,z,1.42,1.49);
 for(let i=0;i<116;i++){
 let h=.84+i*.043,a=i*.61,r=.46+(6.1-h)*.199;
 let u=x+r*sin(a),w=z+r*cos(a),col=pick(['#ff592e','#ffd35b','#ffedd7','#66ebeb']);
 cyl(u,h,w,.058,.041,.102,col,6);if(i%3===0)glow(u,h,w,.72,col,.74)
 }
 for(let j=0;j<5;j++){
 let f=tau*j/5,g=tau*(j+2)/5;beam([x+.45*sin(f),6.9+.45*cos(f),z],[x+.45*sin(g),6.9+.45*cos(g),z],.04,'#ffed8a')
 }
 glow(x,6.86,z,3.21,'#ffe495',.98);
 for(let j=0;j<5;j++)snowLamp(x+1.5*cos(1.31*j),z+1.51*sin(1.31*j),.84);
 spot(x,z,'读树上的心愿签',wishTree,2.69,1.58);
 // Decorative red and white paper lanterns down the station alley
 for(let z of [1.61,18.83,22.15,38.5])for(let j=0;j<5;j++){
 lantern(-11.44-j*1.73,3.36-.86*sin(j*PI/4),z,j%2?'#fff1b6':'#ff5032',.618)
 }
}
function vending(x,z,s){
 box(x,.958,z,.764,1.916,1.354,'#b32f27');block(x,z,.82,1.38);
 box(x+s*.39,1.34,z,.025,.859,1.157,'#fee39e');
 for(let j=0;j<2;j++)for(let i=0;i<6;i++){
 let y=.974+j*.382,v=z-.456+i*.182;
 cyl(x+s*.439,y,v,.068,.065,.25,['#193450','#3e9258','#ee792c','#d7d5c1','#8a452b','#297ba5'][i]);
 cyl(x+s*.439,y+.25,v,.066,.062,.034,'#c1c6bf');
 box(x+s*.436,y-.039,v,.14,.048,.179,ironBlue);
 box(x+s*.509,y-.039,v,.013,.032,.117,j?'#4eeafa':'#ff7235')
 }
 box(x+s*.399,.388,z,.044,.222,.77,ironBlue);box(x,1.984,z,.858,.154,1.466,P[4]);glow(x+s*.58,1.41,z,1.52,'#ffe097',.21);
 sign(x+s*.391,.719,z,.92,.166,'あたたかい','#fdf1d2','#af2518',s*PI/2,false);
 spot(x,z,'投币 · 自动贩卖机',vendingMenu,2.14,1.26)
}
function advanceSky(dt){
 let {f}=town;
 if(f.auto&&!modal&&!town.event&&!peace){
 f.minutes+=dt;
 if(f.minutes>=146){if(f.sky===4)newMorning();f.minutes=0;f.sky=(f.sky+1)%5;notifyUser('光线渐渐变了　·　'+skiesFest[f.sky][0])}
 }
 let a=skiesFest[f.sky],u=uniforms,k=elapsed<.001?1:expEase(.84,dt);
 u.nightMix.value=lerp(u.nightMix.value,a[7],k);
 u.day.value=lerp(u.day.value,[.76,.96,.56,.48,.22][f.sky],k);
 for(let [i,c] of ['zen','hor','haze','ocean','sun'].entries()){
 let p=u[c].value,col=rgb(a[i+2]);p.x=lerp(p.x,col[0],k);p.y=lerp(p.y,col[1],k);p.z=lerp(p.z,col[2],k)
 }
 let d=u.dir.value;
 d.x=lerp(d.x,a[8][0],k);d.y=lerp(d.y,a[8][1],k);d.z=lerp(d.z,a[8][2],k);d.normalize();
 scene.fog.color.fromArray(u.haze.value.toArray());town.snowfall=lerp(town.snowfall,f.weather,k);
 D.time=a[1];let time='OTARU　 /　第 '+life().day+' 天　'+a[0]+'　·　'+a[1];if($('#meta').textContent!==time)$('#meta').textContent=time
}
function snowPrint(d){
 let t=town,p=player;
 if(t.room>=0||!t.smudges.length||p.z<-22.94||p.x>3&&p.x<13.26||t.event)return;
 t.stepLength+=d;if(t.stepLength<.536)return;
 t.stepLength=0;
 let k=t.foot%2?1:-1,print=t.smudges[t.foot++%t.smudges.length];
 print.mesh.visible=true;print.mesh.position.copy(v(p.x+.109*cos(p.yaw)*k,westY(p.x)+.036,p.z-.109*sin(p.yaw)*k));
 print.mesh.rotation.set(-PI/2,-p.yaw,0,'YXZ');print.start=elapsed
}
function eveningFX(){
 let map=tex(48,96,c=>{
 c.translate(24,48);
 c.fillStyle='#273244';c.beginPath();c.ellipse(0,-16,20,31,0,0,tau);c.fill();c.fillRect(-16,19,32,23);
 c.strokeStyle='#dbdfef';c.lineWidth=3;
 for(let j=-32;j<38;j+=9){c.beginPath();c.moveTo(-16,j);c.lineTo(0,j+5);c.lineTo(16,j);c.stroke()}
 });
 walkingTracks(map);
 for(let j=0;j<43;j++){
 let m=new T.Mesh(new T.PlaneGeometry(.14,.293),new T.MeshBasicMaterial({map,transparent:true,depthWrite:false,opacity:.32,side:T.DoubleSide}));
 m.visible=false;scene.add(m);town.smudges.push({mesh:m,start:-20})
 }
 updates.push(t=>{for(let o of town.smudges)if(o.mesh.visible){
 let age=t-o.start;o.mesh.material.opacity=.328*(1-sm((age-5.3)/9));if(age>14.3)o.mesh.visible=false
 }});
 let n=5040,g=new T.BufferGeometry(),p=new Float32Array(n*3),c=new Float32Array(n*3),motion=[];
 let pos=new T.BufferAttribute(p,3),col=new T.BufferAttribute(c,3);g.setAttribute('position',pos);g.setAttribute('color',col);
 let stars=new T.Points(g,new T.PointsMaterial({map:unit,size:.59,transparent:true,fog:false,vertexColors:true,blending:T.AdditiveBlending,depthWrite:false}));
 stars.frustumCulled=false;scene.add(stars);let seq=0;
 updates.push(t=>{
 let on=t<town.fireTo||town.f.sky===4&&t%62<9;
 if(on&&t>town.nextBurst){
 let x=range(-12,15),y=range(8,15.4),z=range(-57,-35),C=rgb(pick(['#ffcc4b','#fa6572','#7df3ff','#ffc4ef','#f7f5c6']));
 for(let j=0;j<210;j++){
 let a=range(0,tau),v=range(-1,1),s=range(2.5,7.5),r=s*sqrt(1-v*v);
 motion[seq++%(n/4)]={x,y,z,t,dx:r*cos(a),dy:s*v,dz:r*sin(a),color:j%7===0?[1,1,.83]:C,life:range(1.41,2.7)}
 }
 let vol=clamp(1-hypot(x-player.x,z-player.z)/103)*.64;
 filteredNoise(1.36,.25*vol,166,.19,.16);filteredNoise(.55,.12*vol,2093,-.174,.29,'bandpass');
 town.nextBurst=t+range(.44,1.16)
 }
 stars.visible=on||t<town.nextBurst+2.9;if(!stars.visible)return;
 for(let j=0;j<motion.length;j++){
 let b=motion[j],a=t-b.t,u=1.19*(1-Math.exp(-a*1.56)),k=max(0,1-a/b.life)*(1.54+.45*sin(j+t*14));
 for(let m=0;m<4;m++){
 let time=max(0,a-m*.0346),scale=1.19*(1-Math.exp(-time*1.56)),h=k*(1-.228*m);
 pos.setXYZ(j*4+m,b.x+b.dx*scale,b.y+b.dy*scale-1.64*time*time,-b.z-b.dz*scale);
 col.setXYZ(j*4+m,b.color[0]*h,b.color[1]*h,b.color[2]*h)
 }
 }
 g.setDrawRange(0,motion.length*4);pos.needsUpdate=col.needsUpdate=true
 });
 makeProps()
}


function kTemple(){
 let y=3.2,x=7.65,z=41.13;
 pagoda(x,y,z);block(x,z,7.27,7.32);
 for(let j of [-1,1]){
 box(x+j*3.53,y+1.18,z,.12,2.28,7.26,inkWood);
 for(let k=0;k<3;k++)lamp(x+j*3.44,y,31.84+k*2.04,false)
 }
 for(let j=0;j<7;j++)box(x,y+.02,31.72+j*.89,4.083,.069,.87,j%2?'#b79a81':'#ceb498');
 for(let [a,b] of [[2.39,34.91],[13.95,41.82],[21.68,33.13],[13.62,32.28],[2.43,44.63]])plum(a,y,b,5.2,'#f693af');
 for(let k of [-1,1]){let a=x+1.49*k;
 box(a,y+1.77,z-3.57,.257,3.53,.234,'#a12c1a');
 lantern(a,y+2.51,z-3.96,'#ff7036',.944);
 }
 box(x,y+1.131,z-3.581,2.81,2.24,.15,'#4f2c2b');sign(x,y+1.382,z-3.69,1.574,.516,'東 山',inkWood,'#ffe8af',0,false);
 spot(x,z-3.9,'盖下东山的朱印',towerMark,2.95,1.41);
 for(let k of [-1,1]){
 let X=18.4+k*2.16;
 cyl(X,y,35,.194,.153,4.237,'#ce3520');cyl(X,y,35,.203,.196,.77,ironBlue);
 block(X,35,.381,.381);
 lantern(X-.517*k,5.67,35,'#ff6f22',.925)
 }
 box(18.4,6.46,35,5.48,.187,.231,'#cd3726');box(18.4,7.22,35,6.82,.35,.39,'#c63216');box(18.4,7.51,35,7.04,.219,.58,ironBlue);
 box(18.4,5.37,41.85,6.97,4.34,5.96,inkWood);block(18.4,41.85,7.25,6.11);
 for(let j=-3;j<=3;j++){
 box(18.4+j*1.08,5.21,38.761,.139,3.974,.172,'#c0381f');
 box(18.4+j*1.08,5.332,38.83,.832,1.97,.061,'#ffb65a')
 }
 for(let j=0;j<2;j++){let r=7.26+j*1.339;box(18.4,r,41.4,8.21-j,.26,7.216-j,ironBlue);box(18.4,r+.592,41.4,6.73-j,1.11,6-j,'#813b28')}
 for(let k of [-1,1]){
 face([14.65,9.236,41.6+3.416*k],[22.15,9.236,41.6+3.416*k],[21.66,10.62,41.6],[15.14,10.62,41.6],ironBlue);
 for(let j=0;j<3;j++)lantern(18.41+k*(1.377+.597*j),6.21,38.29,'#ff4723',.8)
 }
 sign(18.41,6.81,38.541,1.921,.464,'八坂小社',inkWood,'#ffe7a2',0,false);
 let bell=nodeAt(scene,18.41,6.29,38.03);
 separate(()=>{
 cyl(0,-.41,0,.277,.183,.407,'#c88a3e',16);cyl(0,-.469,0,.31,.321,.087,'#fab754',16);
 for(let j=0;j<20;j++){let y=-.496-.074*j;beam([.053*sin(j),y,-.03],[.053*sin(j+1),y-.077,-.03],.063,j%2?'#d84c31':'#ffebb1')}
 cyl(0,-2.26,0,.141,.062,.33,'#dfa338',12)
 },bell);
 town.bellAt=-5;updates.push(t=>{let u=t-town.bellAt;bell.rotation.x=.48*sin(9*u)*Math.exp(-u*1.35)});
 spot(18.41,38.06,'摇铃 · 许愿',shrines,2.851,1.417);
 for(let k=0;k<5;k++)box(17.33+.511*k,3.71,38.16,.441,.946,.511,inkWood);block(18.4,38.16,2.42,.487)
}
function kGrove(){
 // Jointed culms carry small sprays of leaves. Alternating bamboo slats edge the footpath.
 let bambooMat=['#71883c','#759743','#8caf5c','#335638','#526943'];
 for(let [left,right] of [[-23.73,-20.53],[-15.74,-13.98],[-34,-28.07]]){
 block((left+right)/2,14.77,right-left,32.52);
 for(let j=0;j<68;j++){
 let x=range(left,right),z=range(-1.5,30.7),h=range(7.51,15.32),dx=range(-1.31,1.31),c=pick(bambooMat),r=range(.067,.113);
 let pt=u=>[x+dx*u,h*u,z];
 beam(pt(0),pt(1),r,c,7);
 for(let i=1;i<12;i++){
 let u=i/12;
 beam(pt(u),pt(u+.005),r*1.137,mul(c,.65),7);
 if(i<5||j%2&&i%2)continue;
 let o=pt(u),k=i%2?1:-1;
 let p=[o[0]+k*range(.45,1.29),o[1]+.51,o[2]+range(-.5,.5)];
 beam(o,p,.013,c,4);
 for(let m=0;m<7;m++){
 let a=m*.931;
 tri(p,[p[0]+.161*cos(a),p[1]+.116,p[2]+.184*sin(a)],[p[0]+.58*cos(a),p[1]-.271+.084*m,p[2]+.464*sin(a)],mul(c,range(.73,1.26)))}
 }
 if(j%2===0)rock(x,h-.73,z,1.93,.973,1.84,c,6)
 }}
 for(let j of [-1,1]){
 let x=-18.16+j*2.27;
 for(let k=0;k<80;k++){let z=-1.41+k*.407;
 cyl(x,0,z,.068,.073,k%4===0?1.19:.971,'#916739',7);
 if(k%4===0)cyl(x,.893,z,.088,.089,.094,inkWood)}
 for(let h of [.19,.872])box(x,h,14.65,.081,.113,32.477,'#b38e51');
 block(x,14.65,.17,32.61);
 for(let k=0;k<6;k++)lamp(x-j*.28,0,.427+5.65*k,false)
 }
 for(let i=0;i<118;i++){
 let x=range(-19.22,-17.39),z=range(-1.7,31.45);
 rock(x,-.079,z,range(.182,.644),.153,range(.163,.37),pick(['#947b64','#ba9c74','#a89571']),7)
 }
 for(let i=0;i<14;i++){
 let z=.362+i*1.83;
 for(let k of [-1,1]){
 let x=-25.9+1.414*k;cyl(x,0,z,.129,.113,3.33,'#ca3b1f');cyl(x,0,z,.149,.149,.59,ironBlue);block(x,z,.247,.247);
 if(i%4===0)lantern(x-.369*k,2.235,z,'#ffbd5f',.617)
 }
 box(-25.9,2.798,z,3.58,.128,.157,'#d04422');box(-25.9,3.259,z,4.076,.244,.319,'#a42319');box(-25.9,3.412,z,4.337,.131,.477,ironBlue)
 }
 let x=-25.89,z=29.87;box(x,.76,z,2.36,1.491,1.413,inkWood);block(x,z,2.43,1.41);
 for(let j=-3;j<=3;j++){
 box(x+j*.29,1.604,z,.24,.23,.323,'#a34b2f');
 cyl(x+j*.29,1.71,z,.051,.043,range(.31,.49),'#efb75c',7)
 }
 sign(x,1.02,z-.737,1.439,.37,'おみくじ','#ae3426','#ffedc7',0,false);
 spot(x,z-.6,'朱门下 · 抽一支签',fortuneSlip,2.921,1.62);
 for(let j=0;j<3;j++){
 let z=14.61+j*.482,x=-16.183;
 cyl(x,0,z,.127,.138,1.24+j*.33,'#bbbf53');cyl(x,1.241+j*.33,z,.112,.115,.021,'#303a28');cyl(x,1+j*.33,z,.147,.147,.081,'#69472e')
 }
 sign(-16.39,.841,15.09,1.44,.318,'竹の音','#42442d','#ffeabd',-PI/2,false);
 spot(-16.37,15.11,'轻敲竹管',windBamboo,2.573,1.39);
 for(let i=0;i<32;i++){
 let x=range(-26,-14),z=range(39.68,47.41);tree(x,0,z,range(3.67,6.381));block(x,z,.41,.47)
 }
}
function kFloat(){
 let data=new Float32Array(1200*3),g=new T.BufferGeometry(),attr=new T.BufferAttribute(data,3);
 for(let i=0;i<data.length;i+=3){data[i]=range(-28,22);data[i+1]=range(.1,12);data[i+2]=range(-47,12)}
 g.setAttribute('position',attr);let leaves=new T.Points(g,new T.PointsMaterial({color:0xffca9f,size:.09,map:unit,transparent:true,opacity:.89,depthWrite:false}));
 leaves.frustumCulled=false;scene.add(leaves);
 updates.push((t,dt)=>{for(let i=0;i<data.length;i+=3){
 data[i]+=dt*.24*sin(i+t*.51);data[i+1]-=dt*(.23+.08*cos(i+t));if(data[i+1]<kHeight(data[i],-data[i+2])||kInside(data[i],-data[i+2])>=0&&data[i+1]<3.4)data[i+1]=12
 }attr.needsUpdate=true});
 town.river=[];
 for(let j=0;j<21;j++){
 let a=separate(()=>{box(0,.022,0,.481,.086,.461,inkWood);box(0,.26,0,.316,.417,.303,j%2?'#ffb03f':'#ff8658');box(0,.482,0,.35,.029,.342,inkWood)});
 glow(0,.276,0,1.34,'#ff812a',.639,false,a);
 town.river.push({a,x:range(-11.88,-5.86),z:range(-12,43),j});
 }
 updates.push((t,dt)=>{for(let o of town.river){
 o.z+=.385*dt;if(o.z>49)o.z=-17;
 o.a.position.copy(v(o.x+.15*sin(t*.42+o.j),waterY+.077+.021*sin(t*1.44+o.j),o.z));o.a.rotation.y=.37*sin(o.j+t*.64);
 o.a.visible=kBridges.every(b=>abs(o.z-b)>2.29)
 }})
}

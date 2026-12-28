function mountains(){
 let snowcaps=snow||index===10;
 for(let j=0;j<3;j++){
 let radius=town?(!town.kyo?325-j*12:218-j*15):120-j*27,N=172-j*12;
 let c=blend(P[2],lit(snow?'#405477':'#37595a'),.21+j*.26);
 function pt(i){let t=i*tau/N,ht=(.105+.042*cos(t*8+.6*j)+.025*sin(t*20-1.7*j)+.014*sin(t*39+j)+.02*cos(3*t)+.09*(index===3||index===4||index===2))*(1-.19*j);
 return [radius*sin(t),radius*ht,town?59+radius*cos(t):18+radius*cos(t)]}
 for(let i=0;i<N;i++){let a=pt(i),b=pt(i+1),e=[a[0],-12,a[2]],f=[b[0],-12,b[2]];face(e,a,b,f,mul(c,range(.92,1.07)));
 if(snowcaps&&j<2){let color=blend(c,P[4],.32);tri(a,b,[a[0]*.968,min(a[1],b[1])-range(.3,4),18+(a[2]-18)*.968],color)}
 }
 }
}
function pine(x,y,z,h){
 if(town){
  cyl(x,y,z,h*.024,h*.009,h*.892,'#493931',8);firCrown(x,y,z,h);
  for(let i=0;i<(snow?9:5);i++)rand();
  return
 }
 let r=h*range(.15,.24);
 cyl(x,y,z,h*.036,h*.018,h*.75,lit('#604039'),6);
 for(let i=0;i<4;i++){
 let f=1-i*.17,Y=y+h*(.14+i*.175),H=h*(.4-i*.013);
 cyl(x,Y,z,r*f,0,H,lit(pick(['#164346','#2e5f56','#27575a'])),8);
 if(snow)cyl(x,Y+.15*H,z,r*f*.94,0,H*.93,mul(P[4],range(.81,1)),8)
 }
}
function tree(x,y,z,h){
 let wood=lit('#533832');
 function fork(p,a,b,len,r,k){let q=[p[0]+sin(a)*len,p[1]+cos(a)*len,p[2]+sin(b)*len];beam(p,q,r,wood,5);
 if(k>0){for(let i=-1;i<=1;i+=2)fork(q,a+range(.23,.78)*i,b+range(-.65,.65),len*range(.55,.85),r*.58,k-1)}
 else if(!snow||index===0){let col=pick(['#b9524b','#e4816f','#d46058']);if(index===0)col='#243b54';if(index===10||index===9)col='#487857';rock(q[0],q[1]-.4,q[2],len*1.7,len*1.22,len*1.42,lit(col));if(snow)rock(q[0],q[1]+.06,q[2],len*1.6,len*.58,len*1.37,P[4])}}
 fork([x,y,z],range(-.14,.14),0,h*.35,h*.04,4)
}
function drift(x,y,z,w,h,d){
 let col=mul(P[4],range(.8,1));
 if(!town){rock(x,y-.06,z,w,h,d,col);return}
 form(x,y-.08,z,[[0,w,d],[h*.39,w*.83,d*.85,0,w*.07],[h*.68,w*.61,d*.64,d*.039],[h*.859,w*.36,d*.38,d*.04,-w*.052],[h*.938,0,0]],col,13)
}
function lamp(x,y,z,gas=true){
 registerLamp(x,y+(gas?2.95:1.16),z,gas?1.46:-.915);
 locks.push([x,z,.493]);
 const iron=lit('#253037'),c='#ffdb88';
 if(gas){
 cyl(x,y,z,.2,.16,.21,iron);cyl(x,y+.18,z,.12,.063,.7,iron);cyl(x,y+.8,z,.062,.044,1.8,iron);
 for(let Y of [.21,.82,2.28,2.44])cyl(x,y+Y,z,.1,.091,.055,iron);
 cyl(x,y+2.5,z,.10,.24,.18,iron,6);cyl(x,y+2.68,z,.169,.26,.46,mul(c,1.43),6);
 for(let i=0;i<6;i++){let a=i*tau/6;beam([x+.17*cos(a),y+2.68,z+.17*sin(a)],[x+.26*cos(a),y+3.14,z+.26*sin(a)],.016,iron)}
 cyl(x,y+3.14,z,.32,.06,.19,iron,6);cyl(x,y+3.3,z,.063,.012,.19,iron,6);
 if(snow)cyl(x,y+3.19,z,.31,.05,.19,P[4],6);
 glow(x,y+2.95,z,5,'#ff9d33',.69);glow(x,y+2.95,z-.24,1.52,'#ffc944',.54);
 }else{
 box(x,y+.42,z,.22,.84,.22,iron);box(x,y+.89,z,.5,.08,.5,iron);box(x,y+1.16,z,.34,.54,.34,mul(c,1.24));box(x,y+1.46,z,.55,.08,.55,iron);
 for(let i of [-1,1])for(let j of [-1,1])box(x+i*.175,y+1.16,z+j*.175,.035,.56,.035,iron);
 cyl(x,y+1.5,z,.38,.05,.19,snow?P[4]:iron,4);glow(x,y+1.16,z,2.4,'#ff9328',.64)
 }
 glow(x,y+.022,z,4.8,'#ff9640',light>.8?.14:.42,true)
}
function lantern(x,y,z,color='#ff4830',size=1){
 let dk=lit('#251815');cyl(x,y-.43*size,z,.145*size,.145*size,.87*size,dk);
 for(let i=-4;i<4;i++){let r=k=>sqrt(1-pow(k/4.6,2))*.265*size;cyl(x,y+i*.092*size,z,r(i),r(i+1),.085*size,mul(color,1.13-abs(i)*.055),10)}
 glow(x,y,z,1.65*size,color,.53)
}
function wire(a,b,slack=.55,r=.015,c=lit('#282332')){
 let pts=[];for(let i=0;i<=12;i++){let t=i/12;pts.push(a.map((x,j)=>lerp(x,b[j],t)-(j===1?slack*4*t*(1-t):0)))}line(pts,r,c)
}
function railing(x,y,a,b,red=false){
 if(dockDays.includes(index)&&x>0&&a<dockZ-1.28&&b>dockZ+1.28){railing(x,y,a,dockZ-1.28);railing(x,y,dockZ+1.28,b);return}
 let c=red?'#a63420':lit('#293945'),n=Math.ceil((b-a)/2.4),d=(b-a)/n;
 for(let i=0;i<=n;i++){let z=a+i*d;
 box(x,y+.42,z,.18,.84,.18,c);box(x,y+.85,z,.25,.1,.25,c);if(snow)drift(x,y+.945,z,.16,.095,.16);
 if(i){if(red)box(x,y+.72,z-d/2,.15,.11,d,c);else wire([x,y+.72,z-d],[x,y+.72,z],.19,.027,c)}}
}
function house(x,z,side,w,h,kind='shop',base=0,label=''){
 const W=w*.5,wall=lit(pick(kind==='kura'?['#9a7661','#7d6c65','#a18671']:['#dfb896','#c39b76','#a66d4f','#a98973'])),wood=lit('#58362a'),dark=lit('#35252b'),roof=lit('#3b414c'),gl=pick(['#ffb563','#ffa354','#ffce77','#fe9852']);
 const b=(u,y,t,dx,dy,dz,c)=>box(x+side*u,base+y,z+t,dx,dy,dz,c);
 let X=(u,y,t)=>[x+side*u,base+y,z+t];
 let hut=kind==='kura'||kind==='ine';
 b(-3,h/2,0,6,h,w,wall);b(-3,.2,0,6.15,.4,w+.05,dark);
 for(let yy of [.48,h-.25,h*.51])b(.055,yy,0,.14,.14,w,wood);
 for(let t of [-W+.12,W-.12])b(.07,h*.5,t,.17,h,.19,wood);
 if(hut){
 for(let i=0;i<floor(h/.29);i++){let yy=i*.29;b(.009,yy,0,.025,.014,w,mul(wall,.65));for(let t=-W+(i%2?.25:.64);t<W;t+=.82)b(.01,yy+.14,t,.024,.28,.016,mul(wall,.68))}
 let peak=h+w*.23;
 tri(X(.01,h,-W),X(.01,h,W),X(.01,peak,0),wall);
 for(let t of [-1,1]){
 face(X(-6.5,h-.13,t*(W+.37)),X(.58,h-.13,t*(W+.37)),X(.58,peak,0),X(-6.5,peak,0),snow?P[4]:roof);
 beam(X(.57,h-.12,t*(W+.37)),X(.57,peak,0),.12,wood);
 if(snow)beam(X(.58,h,t*(W+.37)),X(.58,peak+.12,0),.12,P[4])
 }
 b(.1,h+.31,0,.12,.52,.56,dark);
 }else{
 for(let t=-W;t<W;t+=.42)b(.029,h*.5,t,.08,h,.048,wood);
 for(let level of [h*.49,h]){
 let L=level===h?3:1.15;
 let x1=X(1,level-.21,-W-.15),x2=X(1,level-.21,W+.15),x3=X(1-L,level+.41,W+.15),x4=X(1-L,level+.41,-W-.15);
 face(x1,x2,x3,x4,snow?P[4]:roof);b(.93,level-.265,0,.2,.16,w+.38,dark);
 for(let t=-W;t<W;t+=.19)beam(X(1,level-.2,t),X(1-L,level+.42,t),.042,snow?P[4]:mul(roof,1.17),5);
 if(level===h)b(-3,h-.13,0,6,.29,w+.18,roof)
 }}
 for(let floorNo of [0,1]){
 let Y=h*(.255+.49*floorNo),win=hut?w*.138:w*.32,H=hut?h*.235:h*.285;
 if(!floorNo&&kind==='ine'){b(.13,1,0,.21,2,w*.83,dark);continue}
 for(let j of [-1,1]){
 let t=j*W*.49,cc=rand()<.24?lit('#39405c'):gl;b(.09,Y,t,.14,H+.19,win+.2,wood);b(.17,Y,t,.04,H,win,cc);
 let n=hut?2:7;for(let a=1;a<n;a++)b(.206,Y,t+(a/n-.5)*win,.038,H,.038,dark);
 for(let a=1;a<3;a++)b(.21,Y+H*(a/3-.5),t,.04,.035,win,dark);
 b(.16,Y-H*.5-.07,t,.38,.1,win+.33,snow?P[4]:wood);
 if(cc===gl&&!floorNo)glow(x+side*.27,base+Y,z+t,2.75,'#ff842c',.27)
 }}
 if(!hut){
 let color=pick(['#89342a','#293855','#9c4e37','#2b615f']);
 b(.21,1.05,0,.18,2.1,w*.28,dark);
 for(let i=-2;i<=2;i++)b(.37,1.95,i*w*.064,.045,.7,w*.06,color);
 for(let i of [-1,1])lantern(x+side*.68,base+1.95,z+i*W*.74,kind==='inn'?'#ffcb74':'#f34d32',.93);
 if(label){b(.77,3.38,-W*.61,1.52,.084,.08,dark);sign(x+side*1.21,base+2.53,z-W*.61,.51,1.64,label,'#fee2ab','#301f25')}
 }else if(label)sign(x+side*.14,base+h*.5+.05,z,2.75,.64,label,'#392e30','#eed5aa',side*PI/2,false)
}
function city(x,z,side,w,h,label,base=0){
 let wall=lit(pick(['#887986','#746978','#48637a','#b9998a','#474a6a'])),dark=lit('#212033'),pal=pick([['#fe3758','#fff1c8'],['#ffbf48','#492329'],['#3965ee','#cffffd'],['#ffe0b7','#b51c21'],['#af3162','#ffe7d1']]);
 let b=(u,y,t,a,b,d,c)=>box(x+side*u,base+y,z+t,a,b,d,c);
 b(-3,h/2,0,6,h,w,wall);b(-2,h+.3,0,2,.6,2,dark);
 for(let y=3.9;y<h-.2;y+=1.77){
 b(.04,y,0,.11,1.06,w-.36,dark);
 for(let t=-w/2+.67;t<w/2-.21;t+=.92)if(rand()>.36)b(.12,y,t,.08,.89,.76,pick(['#ffd495','#a8c9ec','#82759e','#ffe072']));
 b(.1,y-.64,0,.35,.12,w,mul(wall,1.4))
 }
 b(.15,1.3,0,.33,2.44,w-.43,dark);
 for(let t=-w/2+.65;t<w/2-.13;t+=.75)b(.34,1.21,t,.09,1.76,.62,pick(['#ffb473','#ec875a','#f6d591']));
 b(.53,2.55,0,1.21,.46,w,pal[0]);b(1.13,2.3,0,.05,.07,w,pal[1]);
 if(!label)return;
 let ht=min(4.2,h-2.8);
 b(.66,3.1+ht*.5,-w*.39,1.1,ht+.1,.16,dark);
 sign(x+side*.69,base+3.1+ht*.5,z-w*.39-.094,1.05,ht,label,...pal);
 sign(x+side*1.15,base+2.56,z,2.4,.44,label,...pal,side*PI/2,false);
 glow(x+side*.75,base+3.5,z-w*.39-.2,4,pal[0],.37);
 for(let a of [-1,1])lantern(x+side*.92,base+1.8,z+a*w*.33,'#ff4128',.78)
}
function skyline(){
 for(let j=0;j<70;j++){
 let a=tau*j/70,d=range(43,66),x=d*sin(a),z=18+d*cos(a),h=range(3,index===0?10:19),w=range(4,8),cc=lit(pick(['#59667e','#777393','#694e56']));
 box(x,h*.5-2,z,w,h+4,6,cc);box(x,h+.36,z,w*.6,.77,4,cc);
 for(let y=.9;y<h-.25;y+=1.27)for(let i=-1;i<=1;i++)if(rand()<.53)box(x+i*w*.29,y,z-3.01,.76,.46,.05,pick(['#ffd098','#ffe9b7','#959dd6']))
 }
}
function pagoda(x,y,z){
 let red=lit('#9f4130'),wood=lit('#44262a'),roof=lit('#303344');
 box(x,y+1,z,7,2,7,lit('#97918b'));y+=2;
 for(let i=0;i<5;i++){
 let r=5.3-i*.56;
 box(x,y+1,z,1.35*r,2,1.35*r,red);
 for(let k of [-1,1])for(let j=-2;j<=2;j++){
 box(x+j*.3*r,y+1,z+k*.68*r,.23,2,.22,wood);box(x+k*.68*r,y+1,z+j*.3*r,.22,2,.23,wood);
 if(j!==2)box(x+(j+.5)*.3*r,y+1,z+k*.679*r,.16*r,.71,.2,'#f1b769')
 }
 for(let dir=0;dir<4;dir++){
 function pt(t,q){let a=dir*PI/2;return [x+r*q*(t*cos(a)+sin(a)),y+2+(1-q)*2.3+.78*t**4*q,z+r*q*(t*sin(a)-cos(a))]}
 for(let j=-6;j<6;j++){let t=j/6,k=(j+1)/6;face(pt(t,1),pt(k,1),pt(k,.37),pt(t,.37),roof);beam(pt(t,1),pt(k,1),.084,'#d78345');beam(pt(t,1),pt(t,.37),.061,mul(roof,1.36))}
 }
 y+=2.94
 }
 cyl(x,y,z,.23,.04,3.85,wood);for(let i=0;i<8;i++)cyl(x,y+.33*i,z,.62-.055*i,.49-.05*i,.14,'#d9a76a')
}

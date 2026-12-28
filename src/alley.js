// Small things at eye and ankle height. The cycle is assembled along the shopfront,
// with a step-through frame, hand brakes, wheel rims, mud guards and a wire basket.
function mamaChari(x,z,s,c){
 let {p,b,bar}=joinery({x,z,s}),tire='#22232a',chrome='#948e82',leather='#734833';
 for(let t of [-.529,.529]){
  let polar=(a,r,u=0)=>p(u,.326+r*sin(a),t+r*cos(a));
  for(let i=0;i<34;i++){
   let a=tau*i/34,d=a+tau/34;
   for(let [v,r,C] of [[.308,.019,tire],[.279,.0093,chrome]])beam(polar(a,v),polar(d,v),r,C,6);
   if(i%2)beam(polar(a,.281),polar(a-1.3,.018,.026),.0024,chrome,3);
   if(i<17&&(i>6||t<0))beam(polar(a,.342),polar(d,.342),.025,c)
  }
  bar([-.064,.326,t],[.064,.326,t],.022,chrome);
  for(let j of [-1,1])bar([j*.048,.326,t],[j*.025,t<0?.84:.771,t<0?-.153:.35],.013,c)
 }
 for(let [a,d] of [[[.313,-.529],[.305,-.007]],[[.306,0],[.876,-.172]],[[.313,0],[.762,.358]],[[.447,-.028],[.823,.351]],[[.761,.35],[1.019,.308]],[[1.019,.308],[1.062,.221]]])bar([0,...a],[0,...d],.023,c);
 for(let j of [-1,1]){
  bar([0,1.062,.224],[j*.219,1.055,.219],.014,chrome);bar([j*.221,1.055,.218],[j*.226,1.033,.089],.019,leather);
  bar([j*.117,1.056,.221],[j*.097,.617,.407],.004,tire,4);
  bar([j*.065,.288,0],[j*.065,.31+j*.142,0],.009,'#363235');b(j*.102,.31+j*.142,0,.091,.024,.048,tire)
 }
 oval(...p(0,.913,-.168),.096,.046,.143,leather,14);
 bar([0,.32,-.53],[.137,.014,-.737],.014,tire);
 for(let j=0;j<26;j++){
  let a=tau*j/26,d=a+tau/26,F=(u,v)=>p((.114+.055*v)*sin(u),.693+v*.218,.588+(.099+.026*v)*cos(u));
  beam(F(a,0),F(a,1),.004,tire,4);for(let v of [0,.5,1])beam(F(a,v),F(d,v),.006,tire,4)
 }
 b(0,.708,.577,.23,.031,.174,'#423d3b');oval(...p(0,.751,.587),.088,.072,.09,'#b69c6e',9);
 b(0,.728,-.514,.227,.034,.381,chrome);oval(...p(0,.668,-.818),.037,.034,.018,'#cb3b22',9);
 if(!town.kyo){oval(...p(0,.948,-.17),.098,.028,.143,'#e6edf8');oval(...p(0,.78,-.53),.127,.051,.214,'#d8e2f5')}
 block(x,z,.391,1.692)
}
function sprouts(X,Y,Z,R,height,num,phase,winter=false){
 let evergreen=winter?'#1f4839':'#364823';
 for(let n=0;n<num;n++){
  let a=phase+2.39996*n,r=R*(.29+.71*sqrt((n+1)/num)),h=Y+height*(.55+.163*cos(a*7)+.352*(1-r/R));
  let x=X+r*sin(a),z=Z+r*cos(a);
  beam([X,Y,Z],[x,h,z],.0057,evergreen,4);
  for(let l=0;l<5;l++){
   let b=a+l*2.74,k=.34+.147*l,u=lerp(X,x,k),v=lerp(Z,z,k),y=lerp(Y,h,k);
   let L=.084+.067*(.5+.5*sin(b+1)),F=(i,j)=>[u+sin(b)*L*i+cos(b)*L*j,y+.085*i+.031*sin(4*i)-.016*abs(j*4),v+cos(b)*L*i-sin(b)*L*j];
   let leaf=mul(winter?'#345444':'#537038',.8+.32*sin(n+b));
   for(let d of [-1,1]){
    let tone=d===1?winter&&l>2&&n%3?'#dfe6ed':leaf:mul(leaf,.82);
    tri(F(0,0),F(.41,d*.24),F(.51,0),tone);tri(F(.41,d*.24),F(1,0),F(.51,0),tone)
   }
  }
  if(n%3===0&&!winter){
   let c=n%2?phase%2?'#cb3753':'#f78f8a':'#ffe7d7';
   for(let l=0;l<6;l++){
    let b=l*tau/6;
    oval(x+.021*cos(b),h+.009*sin(2*b),z+.021*sin(b),.021,.017,.023,c,6)
   }
   oval(x,h+.016,z,.014,.012,.013,'#efad53',7)
  }
 }
}
function canalCover(x,z){
 let ky=town.kyo,C=ky?'#56504b':'#444550',brass=ky?'#928062':'#898680';
 let h=ky?.016:.024;
 cyl(x,h,z,.334,.337,.009,C,30);
 for(let j=0;j<40;j++){
  let a=tau*j/40,d=a+.1571,F=(u,r)=>[x+r*sin(u),h+.012,z+r*cos(u)];
  for(let R of [.231,.293,.319])beam(F(a,R),F(d,R),.0049,brass,4);
  if(j%2===0)beam(F(a,.25),F(d,.28),.008,brass,4)
 }
 for(let n=0;n<5;n++){
  let a=n*tau/5;
  for(let j=0;j<16;j++){
   let v=(a,k)=>[x+.115*sin(a)+.067*sin(a)*cos(k)+.052*cos(a)*sin(k),h+.014,z+.115*cos(a)+.067*cos(a)*cos(k)-.052*sin(a)*sin(k)];
   beam(v(a,tau*j/16),v(a,tau*(j+1)/16),.006,brass,4)
  }
 }
}
function cityGrain(){
 byTheDoor();
 if(town.kyo){
  mamaChari(10.785,6.972,-1,'#526b67');
  for(let z of [-2.33,5.407,14.019])canalCover(8.203,z);
  for(let x of [5.144,10.719]){
   for(let j=0;j<25;j++){
    let z=-3.61+j*1.031;
    box(x,.012,z,.138,.012,1.023,'#5f5952');
    for(let d of [-1,1])box(x+d*.074,.019,z,.023,.014,1.017,'#827566');
    if(j%4===0)for(let m=-9;m<=9;m++)box(x,.024,z+m*.053,.137,.011,.019,'#36322e')
   }
  }
  for(let side of [-1,1]){
   for(let j=0;j<19;j++){
    let z=23.201+j*.4,h=.16*(j+1),x=7.92+side*3.316;
    box(x,h+.044,z,.389,.076,.386,j%2?'#a49683':'#988a7c');
    if(!(j%3)){
     let X=x+side*.247;
     cyl(X,h-.041,z,.131,.18,.246,'#695240',12);cyl(X,h+.192,z,.192,.195,.042,'#805b3a',12);
     sprouts(X,h+.217,z,.204,.402+.12*sin(j),10,z)
    }
   }
   // Low walls follow the stepped slope in three setbacks.
   for(let j=0;j<3;j++){
    let x=7.97+side*4.961,z=24.29+2.54*j,y=j*1.01;
    for(let n=0;n<5;n++)for(let l=-1;l<=1;l++)box(x,y+.171+n*.304,z+l*.821,.322,.296,.814,mul('#786e5e',.91+.212*sin(j+n*117+l)));
    box(x,y+1.941,z,.297,.853,2.526,'#c2a889');
    box(x,y+2.449,z,.57,.149,2.582,'#413d36');
    for(let k=-6;k<=6;k++)beam([x-.306,y+2.492,z+k*.2],[x+.299,y+2.543,z+k*.2],.063,'#515156',7)
   }
  }
  for(let [X,Z] of [[4.93,4.87],[10.85,7.37],[4.9,15.92],[10.89,16.45]])sprouts(X,.765,Z,.246,.398,14,Z)
 }else{
  mamaChari(-2.984,16.89,1,'#28515e');
  for(let z of [1.81,12.97,27.831])canalCover(-.237,z);
  for(let [x,z] of [[-2.89,8.192],[-2.867,27.696],[19.365,12.569]]){
   for(let r=0;r<2;r++){
    let y=.04+r*.316;
    for(let k of [-1,1]){
     for(let i=0;i<3;i++)box(x+k*.245,y+.057+i*.093,z,.04,.076,.783,'#89522e');
     box(x,y+.157,z+k*.372,.491,.291,.04,'#834d31')
    }
    for(let j=-2;j<=2;j++)for(let l of [-1,1]){
     let X=x+.109*l,Z=z+.121*j;
     cyl(X,y+.028,Z,.051,.052,.296,j%3?'#2e4b39':'#55261b',8);
     cyl(X,y+.31,Z,.052,.024,.053,'#334637',8);cyl(X,y+.36,Z,.023,.024,.092,'#372e21',8);
     cyl(X,y+.447,Z,.027,.026,.022,'#e4a445',8)
    }
   }
   sign(x+(x<0?.272:-.272),.556,z,.473,.153,'小 樽　麦 酒','#784729','#f6db9e',x<0?PI/2:-PI/2,false);
   block(x,z,.506,.744)
  }
  for(let z of [1.96,18.209,29.86,38.22]){block(-3.02,z,.17,.17);
   let x=-3.02;
   cyl(x,0,z,.094,.071,7.603,'#54483b',10);
   for(let h of [3.19,4.25,5.74,6.84,7.161])cyl(x,h,z,.119,.119,.043,'#363334');
   box(x,6.859,z,1.471,.081,.083,ironBlue);
   for(let j of [-1,0,1]){
    let X=x+j*.564;cyl(X,6.878,z,.061,.069,.173,'#a9a59b');
    if(z<38)wire([X,7.021,z],[X-.014,7.021,z===1.96?18.209:z===18.209?29.86:38.22],.581,.011,'#342e33')
   }
  }

 }
}


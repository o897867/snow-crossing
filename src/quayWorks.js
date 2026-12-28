// Shopfront dimensions are relative to each sill, so corner shops face the
// opposite side of the canal without mirroring lettering.
function ironArcade(q,i,H){
 const {p,b,bar,board}=joinery(q),iron='#343137',gold='#b68951',brass='#d4ad72',ice='#e4e8ec';
 const masonry=[1,3,4,5].includes(i);
 const trim=['#733e29','#225055','#363c3e','#682e29','#53362d','#633b30'][i];
 const contour=(u,h,t,r,a)=>[u,h+r*sin(a),t+r*cos(a)];
 for(let side of [-1,1]){
  let z=side*3.796;
  // Rainwater head, swan neck, cast collars and a bent outlet.
  clad('iron',()=>{
  const stroke=[[.74,3.075,z],[.71,2.891,z],[.397,2.645,z],[.362,2.542,z],[.362,.42,z],[.398,.26,z],[.596,.17,z]];
  for(let j=1;j<stroke.length;j++)bar(stroke[j-1],stroke[j],.043,iron,9);
  for(let y of [.58,1.76,2.453]){
   cyl(...p(.362,y,z),.056,.056,.049,'#695040',10);
   b(.257,y+.023,z,.154,.03,.045,iron);
   b(.424,y+.023,z,.021,.024,.027,gold)
  }
  // Scrollwork underneath the overhang, with the iron joined by a brass rosette.
  const t=side*2.971;
  bar([.159,2.585,t],[1.014,2.968,t],.022,iron);
  bar([.228,2.961,t],[1.062,2.961,t],.031,iron);
  let last=[.791,2.855,t];
  for(let j=0;j<=17;j++){
   let u=j/17,a=u*7.6,r=.115*(1-.86*u);
   let point=[.679+r*cos(a),2.856+r*sin(a),t];
   if(j)bar(last,point,.011,iron,5);last=point
  }
  oval(...p(.68,2.86,t),.032,.034,.035,gold,7);
  });
  if(masonry){
   for(let n=0;n<7;n++){
    let t=side*(1.377+n*.322);
    // Diamond transom lights, turned brass studs, fine glazing bars.
    for(let j of [-1,1]){
     bar([.203,1.778,t],[.203,1.951,t+j*.147],.009,gold,5);
     bar([.203,1.951,t+j*.147],[.203,2.078,t],.009,gold,5)
    }
    oval(...p(.218,1.938,t),.014,.023,.023,brass,6)
   }
   for(let n=0;n<4;n++){
    let a=side*(1.535+.616*n);
    b(.244,.367,a,.051,.356,.456,iron);
    b(.277,.367,a,.023,.301,.408,mul(trim,1.21));
    for(let e of [-1,1])b(.297,.365+.154*e,a,.019,.017,.432,gold)
   }
   for(let y of [1.49,1.648])for(let n=0;n<6;n++)b(.393,y+.013*cos(n),side*3.689+n*.009,.021,.016,.036,gold);
  }else{
   for(let n=0;n<12;n++){
    let a=side*(1.182+.221*n);
    b(.166,.392,a,.054,.547,.214,mul(trim,.86+.17*cos(n*37)));
    b(.205,.394,a-.097,.023,.542,.014,'#322a2c')
   }
   b(.206,.196,side*2.464,.065,.078,2.776,iron);
   b(.21,.665,side*2.471,.091,.067,2.774,'#976744')
  }
 }
 if(masonry){
  // Curved canvas at the street edge. Stitch two narrow contrasting hems
  // following the cloth rather than painting a straight stripe over it.
  for(let j=-7;j<=7;j++){
   let center=j*.46;
   let a=(t,h)=>p(1.152+.012*sin(PI*t),2.285-h-.091*sin(PI*t),center+.46*(t-.5));
   for(let k=0;k<8;k++){
    let u=k/8,v=u+.125;
    face(p(1.144,2.361,center+.46*(u-.5)),p(1.144,2.361,center+.46*(v-.5)),a(v,0),a(u,0),mul(trim,j%2?.94:1.15));
    for(let d of [.0,.024])face(a(u,d),a(v,d),a(v,d+.012),a(u,d+.012),d?trim:brass)
   }
  }
  for(let j=-12;j<=12;j++){
   let z=j*.277;
   oval(...p(1.061,2.383,z),.104+.039*sin(j*2.331),.049+.038*cos(2.39*j+i)**2,.238,mul(ice,.97+.04*cos(i+j)),7);
   if(j%3===0)cyl(...p(1.116,2.212,z+.04),.002,.017,.147,ice,5)
  }
  // Rosette tracery on the round gable windows.
  for(let k=0;k<8;k++){
   let a=k*PI*.25;
   bar(contour(.184,H+.463,0,.054,a),contour(.184,H+.463,0,.283,a),.012,gold);
  }
  oval(...p(.192,H+.463,0),.031,.067,.067,gold,9)
 }else{
  for(let j=-8;j<=8;j++){
   let t=j*.431;
   b(.684,2.978,t,.958,.104,.076,iron);
   b(1.128,2.972,t,.081,.133,.089,'#986741');
   for(let k of [-1,1])bar([.937,2.96,t],[.539,2.78,t+.039*k],.018,gold)
  }
 }
 // Snow settles in a rounded lip and catches the last amber light.
 for(let k=-12;k<=12;k++){
  let t=k*.314;
  oval(...p(.948,3.201,t),.134,.062+.048*sin(k*1.732+i)**2,.291,ice,7)
 }
 if(i===0||i===2){
  let t=i===0?2.42:-2.42;
  b(.277,2.464,t,.113,.253,2.113,trim);
  board(.341,2.468,t,2.067,.218,i?'北 海 道　地 魚':'自 家 製　ちぢれ麺',i?'#263447':'#673127','#efce98')
 }
}

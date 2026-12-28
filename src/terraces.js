function eastFront(q,i,H){
 latticeFront(q,i,H);roofAndSill(q,i,H);
 let {p,bar,board}=joinery(q),{col,x,z,s}=q;
 let b=(u,h,t,w,v,d,c)=>cedarBox(...p(u,h,t),w,v,d,c);
 let wood=i===2?'#733e2c':i===1?'#513129':'#412e2a',dark='#342828',slate='#41404a',hemp='#ba9161',cream='#d9c8a5',copper='#5a6359';
 for(let j of [-1,1]){
  let middle=j*2.551;
  for(let t of [1.024,3.749]){
   b(.218,1.48,t*j,.155,2.893,.118,wood);
   b(.22,.139,t*j,.211,.244,.197,'#524949');
   for(let y of [.272,.668,2.622])b(.233,y,t*j,.179,.034,.146,'#33292a');
   bar([.181,2.496,t*j],[.918,2.975,t*j],.045,wood)
  }
  for(let n=0;n<28;n++){
   let t=n*.099+1.156;
   if(i===0||i===3||n%7<3){
    let y=n%4===3?.748:i===0?1.186:1.457;
    b(.152,y*.5+.716,j*t,.062,y,n%4===0?.038:.022,wood)
   }
  }
  for(let y of [.736,1.496,2.103])b(.192,y,j*2.499,.108,.046,2.79,wood);
  if(i===1||i===3){
   // A rolled reed shade under the eave, with cotton ties.
   let end=i===1?1.864:1.732;
   for(let r=0;r<round((2.607-end)/.021);r++)b(.31,2.6-r*.021,middle,.025,.018,2.256,mul(hemp,.857+.179*cos(r)));
   bar([.322,end,middle-1.138],[.322,end,middle+1.138],.031,hemp,8);
   for(let d of [-1,1])bar([.329,end-.017,middle+d*.86],[.329,2.698,middle+d*.86],.012,dark)
  }
  if(i===0||i===3){
    let A=H-.816;
    clad('plaster',()=>box(...p(.387,A,middle-.631*j),.081,1.161,3.53,'#c8b498'));
    for(let k=-6;k<=6;k++){
     let t=j*1.92+.227*k;
     b(.443,A,t,.078,.72,.117,'#262129');
     b(.483,A,t,.039,.672,.042,'#a79b83')
    }
    b(.45,A-.532,j*1.926,.134,.07,3.721,'#554136')
  }else if(i===1){
   for(let m=-6;m<=6;m++)b(.709,H-1.207,1.932*j+m*.211,.047,.642,.023,wood)
  }
  for(let n=0;n<16;n++){
   let a=j*(n+.5)*.247;
   for(let [u,h] of [[.774,H],[1.155,3.08]]){
    bar([u+.04,h-.011,a],[u-.127,h+.036,a],.063,'#464550',9);
    bar([u+.055,h-.011,a],[u+.062,h-.011,a],.032,'#66616a',7);
    b(u-.139,h-.119,a,.32,.104,.066,'#52352b')
   }
  }
 }
 for(let [u,h] of [[.775,H-.144],[1.196,2.983]]){
  clad('copper',()=>bar([u,h,-4.06],[u,h,4.06],.047,copper,10));
  for(let j=-3;j<=3;j++)b(u-.039,h-.041,j*1.155,.169,.029,.034,dark)
 }
 bar([1.186,2.99,-3.768],[.286,2.47,-3.767],.048,copper,9);
 for(let j=-17;j<=17;j++){
  let a=j*.225;
  b(.56,2.89,a,.971,.074,.068,wood);
  b(.949,2.841,a,.192,.058,.053,mul(wood,1.22))
 }
 for(let [u,h] of [[.35,2.828],[.91,2.871]])b(u,h,0,.171,.139,8.03,wood);
 b(.256,2.722,0,.113,.216,7.614,wood);
 if(i===0||i===2){
  for(let d of [-1,1]){
   let t=d*2.437;
   for(let j=-2;j<=2;j++){
    let a=t+j*.478;
    b(.256,2.459,a,.074,.221,.423,i===2?'#a47865':'#a5966e');
    for(let k=-3;k<=3;k++)b(.326,2.466,a+.055*k,.054,.227,.022,wood)
   }
  }
 }
 if(i===2)for(let j=-12;j<=12;j++){
   let t=j*.313;bar([1.131,3.081,t],[.062,3.34,t],.069,slate)
 }
 // Projecting wooden street name. Mounted on a forged arm instead of a lightbox.
 let arm=i===2?2.024:3.298,y=i===2?1.762:2.088;
 b(.657,y+.655,-arm,1.138,.065,.084,dark);
 for(let u of [.73,1.047])bar([u,y+.658,-arm],[u,y+.463,-arm],.012,copper);
 b(.896,y,-arm,.477,.946,.071,wood);
 for(let d of [-1,1])sign(x+.896*s,y,z-arm+.042*d,.411,.864,['若竹','花見堂','甘味','風音','初花'][i],i%2?cream:wood,i%2?wood:'#f0d6a7',d===-1?0:PI);
 if(i===0||i===3){

  for(let n=0;n<38;n++){
   let t=2.86+cos(n*4.96)*.133;
   let y=2.886-n*.073,a=n%2?.045:.006,l=n%2?.006:.05;
   for(let j=0;j<6;j++){
    let f=b=>p(1.197+a*sin(b),y+.051*cos(b),t*.025+3.661+l*sin(b));
    beam(f(tau*j/6),f(tau*(j+1)/6),.0045,'#766046',4)
   }
  }
  cyl(...p(1.19,.029,3.73),.191,.244,.231,'#5e6665',14);
  cyl(...p(1.19,.263,3.73),.206,.206,.006,'#7f9d9d',14)
 }
}
function shopEdge(q,i,H){
 let {p,b,bar,board}=joinery(q),ky=town.kyo,arched=!ky&&[1,3,4,5].includes(i);
 if(ky)eastFront(q,i,H);else northMerchant(q,i,H);
 backStreet(q,i,H);
 if(!arched){
  merchantCloth(q,i);
  if(ky){paperLight(q,i,i%2?1:-1);if(i===2)paperLight(q,i,1)}
  else{
   for(let j of [-1,1])paperLight(q,i,j);
   let bg=i===2?'#223044':'#a63826';
   b(.829,1.946,-3.276,.519,1.404,.151,'#342a26');
   for(let s of [-1,1])sign(...p(.829,1.946,-3.275+s*.085),.461,1.312,i===2?'鮨 汐音':'雪見拉麺',bg,'#ffe5b6',s===-1?0:PI);
   b(.608,2.667,-3.289,1.094,.087,.119,'#453431')
  }
 }else{
  let brass='#aa8151',c= i===1?'#174044':'#562e26';
  for(let j of [-1,1]){
   let t=j*1.146;
   bar([.13,2.152,t],[.413,2.122,t],.029,brass);
   cyl(...p(.431,1.82,t),.068,.091,.262,'#ffdf9b',8);
   cyl(...p(.431,2.088,t),.127,.027,.106,brass,8);cyl(...p(.431,1.782,t),.047,.087,.061,brass);
   glow(...p(.439,1.96,t),1.56,'#ffb951',.39)
  }
  // Enamel hanging medallion.
  let t=-3.186;
  bar([.062,3.7,t],[1.597,3.698,t],.033,inkWood);
  bar([.11,4.12,t],[1.144,3.706,t],.027,inkWood);
  for(let d of [-1,1])bar([1.177+d*.206,3.68,t],[1.177+d*.206,3.419,t],.014,brass);
  let a=p(1.18,3.048,t);
  beam([a[0],a[1],a[2]-.05],[a[0],a[1],a[2]+.05],.471,brass,26);
  for(let d of [-1,1]){
   let T=a[2]+.053*d;
   for(let j=0;j<30;j++){
    let K=u=>[a[0]+.443*cos(u),a[1]+.443*sin(u),T];tri([a[0],a[1],T],K(tau*j/30),K(tau*(j+1)/30),c)
   }
   sign(a[0],a[1],T+.014*d,.512,.409,['','硝子','','音','珈琲','六花'][i],c,'#efcf96',d===-1?0:PI,false)
  }
 }
}


// A single sliding leaf carries its panes and hardware. The rail stays in the wall.
function leafHardware(q,j,arched){
 const {p,b,bar}=joinery(q),tone=arched?'#233535':'#482822',brass='#c19a61';
 b(.032,.477,j*.456,.094,.866,.897,tone);
 b(.087,.507,j*.456,.028,.677,.776,arched?'#345048':'#885138');
 for(let n=0;n<7;n++){
  let t=j*(.125+n*.112);
  b(.106,.505,t,.023,.633,.097,mul(tone,1.21+.114*cos(n*4.12)))
 }
 b(.076,.134,j*.456,.104,.088,.879,tone);
 b(.082,.879,j*.456,.086,.066,.886,tone);
 b(.065,2.348,j*.456,.096,.201,.897,tone);
 for(let d of [.042,.866])b(.068,1.542,j*d,.078,1.627,.068,tone);
 // Recessed backing plates, pins and turned handles.
 let t=j*.167;
 b(.084,1.281,t,.028,.415,.101,'#48302a');
 b(.101,1.281,t,.014,.391,.08,'#261c19');
 for(let h of [1.119,1.441]){
  bar([.091,h,t],[.173,h,t],.017,brass);
  oval(...p(.116,h,t),.016,.032,.033,'#aa7b42',9)
 }
 cyl(...p(.171,1.099,t),.013,.013,.371,brass,10);
 for(let a=0;a<5;a++)cyl(...p(.171,1.123+a*.068,t),.016,.016,.008,'#75502b',10)
}
function glazedEntry(q,i,j,door){
 const {x,z,s}=q,ky=town.kyo;
 const warm=ky?(i===1?0.18:.51):i===1||i===3?.123:.33;
 glassPane(door,x-.029*s,1.579,z+j*.456,.832,1.314,warm);
 if(j!==1)return;
 let plaque=nodeAt(door,x+.137*s,1.818,z+.552);
 let ink=ky?'#583524':'#274242',paper=ky?'#f3d5a3':'#e9d4a8';
 separate(()=>{
  for(let d of [-1,1]){
   beam([0,0,0],[0,-.137,d*.164],.0039,'#ad8645');
   oval(0,-.142,d*.161,.013,.014,.014,'#bf965a',6)
  }
  oval(0,0,0,.014,.017,.017,'#b78d52',7);
  box(0,-.226,0,.027,.192,.406,ink)
 },plaque);
 const card=sign(0,0,0,.389,.172,ky?'営 業 中':i===1?'工房公開中':'営 業 中',ink,paper,s*PI/2,false);
 card.position.copy(v(s*.015,-.227,0));plaque.add(card);
 let angle=0,velocity=0,previous=0,rate=0;
 updates.push((t,dt)=>{
  if(!dt)return;
  let delta=((q._slide||0)-previous)/dt;
  velocity+=clamp((rate-delta)*.168,-.92,.92);
  previous=q._slide||0;rate=delta;
  for(let time=dt;time>0;time-=1/90){
   let step=min(time,1/90);
   velocity+=(-48*angle-3.15*velocity+.125*streetGust(t,z))*step;
   angle=clamp(angle+velocity*step,-.244,.244)
  }
  plaque.rotation.x=angle
 });
 (town.shopSigns??=[]).push(plaque)
}
function sillGoods(q,i){
 const {p,b,bar}=joinery(q),ky=town.kyo;
 const label=(ky?['新 茶','季 節 の 版 画','桜 餅','手 作 り 風 鈴','煎 茶']:['味 噌 仕 込','小 樽 切 子','旬 の 鮨','手 巻 き','自 家 焙 煎','焼 菓 子'])[i];
 const side=(ky&&i===1||!ky&&i===3)?-1:1;
 let t=side*2.55;
 b(-.276,.807,t,.293,.067,1.885,'#77482a');
 b(-.125,.817,t,.023,.028,1.891,'#ba8d53');
 for(let j=-2;j<=2;j++){
  let a=t+j*.314;
  let X=(y,r,R,h,c)=>cyl(...p(-.281,y,a),r,R,h,c,16);
  let colors=['#376855','#926538','#2b5065','#983f30','#b18844'];
  let color=colors[j+2];
  if(!ky&&i===1){
   X(.841,.081,.095,.052,'#193246');X(.893,.096,.09,.141,color);
   X(1.034,.09,.063,.066,color);X(1.1,.064,.04,.067,'#548995');
   X(1.167,.045,.045,.038,'#88bec1');
   for(let n=0;n<12;n++){
    let spot=(s,y)=>[-.281+.098*cos(s),y,a+.098*sin(s)];
    let u=n*tau/12;bar(spot(u,.895),spot(u+.523,1.027),.0047,'#bcdddc',4);
    bar(spot(u+.523,.895),spot(u,1.027),.0047,'#7bb1ca',4)
   }
  }else if(ky&&i===2||!ky&&i===5){
   X(.841,.081,.12,.047,'#dad9c5');
   oval(...p(-.268,.934,a),.091,.064,.076,j%2?'#f8af96':'#efdbbd',9);
   for(let d of [-1,1])face(p(-.188,.883,a),p(-.219,.945,a+d*.072),p(-.287,.979,a+d*.064),p(-.364,.884,a),d>0?'#767734':'#38573d')
  }else{
   let h=.203+.044*cos(i*2.74+j);
   X(.84,.087,.094,h,color);X(.849,.096,.096,.02,'#dca767');
   X(.837+h,.099,.101,.028,'#b69556');X(.865+h,.099,.079,.029,color);
   X(.898+h,.027,.028,.017,'#b8925c');
   b(-.182,.937,a,.008,.113,.068,'#f5ddb4');
   for(let n=-1;n<2;n++)b(-.176,.931+n*.023,a,.004,.009,.034,n===-1?'#a7482f':'#3a2626')
  }
 }
 b(.149,.939,t,.036,.184,.457,'#402924');
 sign(...p(.174,.942,t),.435,.16,label,'#e5c891','#372422',q.s*PI/2,false)
}

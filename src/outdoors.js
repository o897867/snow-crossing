// Details use local hashes. They must not change the map's seeded light, placement or player paths.
function winterHome(x,y,z,w,d,h,k,i){
 let Z=z+k*(d/2+.061),outer=X=>x+X;
 const rust='#784c3c',clay='#c5b29b',roof='#3a4347',wood='#422f2b',slate='#47505a';
 let p=(u,v,a)=>[x+u,y+v,Z+a*k],b=(u,v,a,X,Y,D,c)=>box(...p(u,v,a),X,Y,D,c);
 // Downspouts, projecting entry lights, sill flashings and the porch treads.
 for(let r of [-1,1]){
  let a=r*w*.461;
  beam(p(a,.456,.047),p(a,h+.313,.047),.054,slate,8);
  for(let y0 of [.92,2.16,4.2])b(a,y0,.04,.172,.056,.163,clay);
  beam(p(a,h+.313,.047),p(a,h+.48,.241),.059,slate,7);
  b(.685*r,1.486,.136,.074,2.49,.134,wood);
  b(r*2.51,4.94,.101,2.26,.087,.37,slate);
  for(let level of [1.64,4.12]){
   for(let member of [-.57,.511])b(r*w*.279,level+member,.137,1.77,.042,.047,clay);
   for(let member of [-.553,.572])b(r*w*.279+member,level,.136,.027,1.571,.041,slate)
  }
 }
 b(.37,1.268,.207,.064,.38,.06,brassTone);b(-.37,1.268,.207,.064,.38,.06,brassTone);
 b(-.96,1.47,.047,.331,.517,.21,k>0?'#95352e':'#395068');b(-.96,1.559,.151,.278,.039,.041,ironBlue);
 let dy=max(.0,y-westY(x));
 for(let j=0;j<5;j++){
  let r=.106+j*.224;
  b(0,.574-j*(dy+.61)/5,r,1.728,.219,.229,'#776e67');
  b(0,.676-j*(dy+.61)/5,r,1.739,.038,.228,'#d1dded')
 }
 for(let j=0;j<3;j++){
  let u=1.127+j*.291;
  b(u,1.241,.069,.252,.372,.161,clay);b(u,1.314,.151,.184,.108,.04,roof);
  beam(p(u,1.061,.075),p(u,.481,.075),.019,slate)
 }
 for(let r of [-1,1]){
  let u=3.584*r;
  b(u,2.374,.131,.672,.451,.269,'#b0a190');
  for(let j=0;j<6;j++)b(u,2.256+j*.052,.279,.518,.021,.017,slate)
 }
 b(0,2.595,.18,.368,.176,.195,'#ffe39e');b(0,2.728,.172,.491,.083,.269,wood);
 let side=x+k*(w*.5+.145);
 for(let j of [-1,1])for(let v of [1.66,4.13]){
  let z0=z+j*d*.267;
  box(side,y+v+.726,z0,.287,.117,2.06,roof);
  for(let m of [-.49,.603])box(side+k*.035,y+v+m,z0,.062,.058,1.774,slate);
  box(side+k*.085,y+v,z0,.064,1.407,.049,roof)
 }
 for(let a of [-1,1]){
  let topZ=z+a*(d/2+.249);
  for(let j=0;j<3;j++)beam([x-w*.5,y+h+.48+j*.156,topZ],[x+w*.5,y+h+.48+j*.156,topZ],.015,roof,5)
 }
}
// Low snow banks follow the incline without blocking the road.
function hillSnow(){
 for(let side of [-1,1]){
  let z=84+4.22*side,old;
  for(let i=0;i<=216;i++){
   let x=-155+i*.25,y=westY(x),noise=.073*sin(x*1.33)+.066*cos(2.38*x)+.074*sin(5.71*x);
   let h=.31+noise;
   let pts=[[-.52,.01],[-.37,h*.542],[-.189,h*.88],[.12,h],[.481,h*.78],[.667,.021]].map(([dz,v])=>[x,y+v,z+dz*side+.103*sin(x*.81)]);
   if(old)for(let j=0;j<5;j++)face(old[j],old[j+1],pts[j+1],pts[j],blend('#96a8c4','#eef3fe',.44+.26*sin(x*.61)+.24*(j===2)));
   old=pts
  }
  for(let i=0;i<6;i++){
   let x=-153+i*9.73,y=westY(x);
   cyl(x,y,z,.031,.029,1.793,ironBlue,7);
   for(let j=0;j<4;j++)cyl(x,y+.846+j*.273,z,.038,.038,.274,j%2?'#ae3c2c':'#e6dfd2',8)
  }
 }
 for(let x=-149;x< -101;x+=.491){
  for(let j of [-1,1]){
   let z=84+3.518*j;face([x,westY(x)+.028,z],[x+.477,westY(x+.477)+.028,z],[x+.477,westY(x+.477)+.028,z+.171*j],[x,westY(x)+.028,z+.171*j],'#3b475b')
  }
 }
}
function cedarGarden(){
 // The canopy of the ravine visible beneath the stage. Keep the central path clear.
 for(let k=0;k<27;k++){
  let j=k%2?1:-1,z=77.14+.89*k,x=j<0?17.51+2.731*sin(k*1.663):35.361+3.09*cos(k*.961);
  let rise=4.63+.93*sin(k*2.33)+.081*k;
  cyl(x,3.16,z,.243,.14,rise,'#5b4339',7);
  block(x,z,.371,.371);
  if(k%4===0)firCrown(x,3.18,z,rise+1.82);
  for(let n=0;n<9;n++){
   let a=n*2.397+k,X=x+1.828*cos(a),Z=z+1.826*sin(a);
   let y=3.2+rise+(n-3)*.263;
   if(n<5)beam([x,4.414,z],[X,y,Z],.107,'#564335',5);
   let C=blend('#415633','#88a25a',.437+.396*sin(n*3.21+k*.7));
   if(k%3===1||k%5===2)C=blend('#d78482','#ffd4b9',.504+.291*sin(n+k));
   umeSpray(X,y,Z,1.548,C)
  }
 }
 for(let z=75;z<104;z+=1.369)for(let k=0;k<7;k++){
  let x=22.63+k*.628;
  box(x,3.207,z+(k%2)*.667,.62,.031,1.323,blend('#766963','#b0a28e',.47+.193*sin(x+z)))
 }
 for(let z=78;z<102;z+=4.591)for(let s of [-1,1]){
  let x=24.465+s*2.49,y=3.201;
  block(x,z,.46,.46);cyl(x,y,z,.351,.265,.128,'#797365',8);
  cyl(x,y+.129,z,.143,.103,.668,'#6b6759',8);
  cyl(x,y+.797,z,.337,.244,.188,'#89847b',7);
  box(x,y+1.138,z,.367,.342,.348,'#846f59');
  for(let d of [-1,1])box(x,y+1.147,z+d*.181,.201,.262,.027,'#ffba62');
  cyl(x,y+1.306,z,.436,.093,.287,'#545646',8);cyl(x,y+1.585,z,.089,.073,.144,'#74736a',7)
 }
}
// A few stately rooftops layer the horizon from the high terrace.
function eavesBeyond(){
 for(let i=0;i<114;i++){
  let x=-49+(i%19)*6.76,z=-18-floor(i/19)*6.996;
  let h=4.113+2.886*sin(i*8.9)+.901*cos(i*.618);
  let c=blend('#77655b','#d0b9a1',.487+.32*cos(i*2.121)),roof=blend('#393243','#6c6166',.45+.34*sin(i*3.2));
  box(x,h*.5,z,6.122,h+.1,5.077,c);
  for(let d of [-1,1]){
   face([x-3.36,h,z+d*2.887],[x+3.36,h,z+d*2.887],[x+3.26,h+1.673,z],[x-3.26,h+1.673,z],d>0?roof:mul(roof,.71));
   box(x,h*.7,z+d*2.588,4.93,.77,.071,'#64514f')
  }
 }
}


// The crown is made of forked sprays instead of closed solids. Tips lean with the wind.
function sasaCrown(x,h,z,c,seed){
 let stems=town.canopy??=[];
 stems.push([x,h,z,c,seed])
}
function liftCanopy(){
 let stems=town.canopy;if(!stems)return;
 for(let j=0;j<7;j++){
  let m=separate(()=>{
   for(let l=j;l<stems.length;l+=7){
    let [x,h,z,c,seed]=stems[l];
    for(let n=0;n<11;n++){
     let a=seed*2.13+n*2.399,ca=cos(a),sa=sin(a),len=1.112+.67*(1+cos(n*3.44+z));
     let root=[x,h-1.67+.158*n,z];
     let p=(r,H,W)=>[x+ca*r-sa*W,root[1]+.52*r-.197*r*r+H,z+r*sa+W*ca];
     let tint=blend(c,'#b5bc61',.179+.206*sin(a*8.41));
     let middle=p(len*.55,0,0),tip=p(len,0,0);
     beam(root,middle,.015,'#5e6c37',4);beam(middle,tip,.009,'#597546',4);
     for(let k=0;k<12;k++){
      let r=len*(.22+.72*k/12),d=k%2?1:-1,size=.43+.26*sin(a+1.71*k);
      let base=p(r,0,0),edge=p(r+size*.28,.073,d*.214);
      let top=p(r+size*.53,.117,d*.196),far=p(r+size,-.134+.033*cos(k),d*.39);
      let light=mul(tint,.86+.25*cos(1.173*n+k));
      face(base,edge,far,top,light);
      tri(base,top,p(r+size*.41,.078,d*.113),mul(light,.76))
     }
    }
   }
  });
  if(m){m.userData.dynamic=true;
   updates.push(t=>{m.visible=player.x<6&&player.z<72;
    if(m.visible&&!opt.steady){m.position.x=.074*sin(t*1.72+j*1.86)+.058*sin(t*.72);m.position.y=.052*cos(t*1.24+j*1.39)}
   })
  }
 }
}


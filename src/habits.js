// Regulars on the less travelled routes. Never start a conversation automatically.
function backstreetResidents(){
 const ky=!!town.kyo;
 const people=ky?[
  ['美和',[[-18.35,55.11],[-18.07,70.2],[-18.14,88.29],[-18.6,70.5]],0,'#6a4d6e','#d1a26e','有时候，柳枝会垂到水面。坐在二楼，正好能看见。'],
  ['正夫',[[-14.124,68.71]],1.686,'#60524c','#72888a','桥上风大一点。你看，花都往桥洞里钻。'],
  ['凉子',[[12.26,59.2],[12.3,70.711],[11.713,56.04],[11.957,48.4]],0,'#516451','#c37053','清早的石板上还有水。要是赶上日出，整条街都会亮起来。']
 ]:[
  ['千鹤',[[-145.23,80.995],[-131.23,80.98],[-104.21,81.04],[-122.42,81.07]],PI/2,'#967452','#5a3243','下坡慢一点。今天连防波堤都看得清。'],
  ['修',[[-132.817,87.361]],1.903,'#395058','#b08554','我从这儿看船，一杯咖啡能喝上半个钟头。'],
  ['纱季',[[.23,76.22],[.16,59.104],[.21,48.76],[.417,63.31]],PI,'#5e586b','#ddd3af','听到了吗？水碰到船舷上，和海边的声音有点不一样。']
 ];
 people.forEach(([name,path,yaw,coat,trim,reply],i)=>{
  person(77+i,path,coat,trim,yaw,{posed:path.length===1,guest:true,name:'交谈 · '+name,act:()=>talk(name,ky?'花季':'暮雪',reply,[['再会',closeModal]])})
 })
}
function clothCuts(r,torso,w,limbs){
 let {k,id,jacket,trim,female,indoor,robe}=r;
 if(indoor)return;
 let shade=mul(jacket,.69),pale=blend(jacket,'#dabba0',.29),gold='#bd9361';
 if(robe){
  tailoring(torso,({cord,patch,egg})=>{
   // Broad folded obi backs and the narrow decorative cord at its centre.
   for(let d of [-1,1]){
    patch(12,9,(a,t)=>{
     let x=(a-.5)*.255;
     return [x,.051+t*.191,-.148+d*.032*sin(t*PI)-.029*sin(a*PI),mul(trim,.853+.19*sin(a*PI)+.074*cos(t*19))]
    },trim,5);
    cord([[d*.123,.218,-.156],[0,.231,-.19],[-d*.124,.218,-.156]],.0059,gold,3);
    cord([[0,.143,.136],[d*.032,.157,.138],[d*.052,.156,.132],[d*.034,.136,.135],[0,.14,.134]],.0042,shade);
    cord([[.007*d,.146,.14],[d*.04,.128,.136],[d*.094,.092,.117]],.004,shade)
   }
   egg(0,.144,.141,.012,.014,.009,'#b9804a',3)
  });return
 }
 if(!k&&(id===1||id===78||id===77||id===6||id%9===2)){
  r.quilt=true;
  tailoring(torso,({patch,cord,lathe})=>{
   for(let j=0;j<6;j++){
    let y0=.021+.063*j;
    patch(26,6,(u,v)=>{
     let a=u*tau,h=y0+.066*v,l=sin(v*PI),waist=.018*Math.sin(2.1*h*PI);
     let dx=(w+.01+.013*l-waist)*sin(a),dz=(.134+.013*l+.019*waist)*cos(a);
     return [dx,h+.0035*sin(a*6+v*1.45+j),dz,mul(jacket,.85+.23*l+.048*cos(4*a))]
    },jacket,0,true)
   }
   // Folded hood, offset zip and a pull tab.
   lathe([[.288,.116,.036,-.125],[.337,.161,.085,-.121],[.396,.186,.117,-.083],[.475,.146,.099,-.089],[.494,.118,.053,-.113]],mul(jacket,.92),0,24,.039);
   cord([[0,.022,.144],[0,.127,.152],[0,.319,.155],[.012,.412,.14]],.009,shade);
   for(let j=0;j<15;j++)cord([[-.003,.021+.021*j,.159],[.005,.021+.021*j,.159]],.0019,pale);
   cord([[.012,.328,.159],[.022,.298,.161]],.0042,gold,3);
   for(let d of [-1,1])cord([[d*.099,.028,.129],[d*.137,.129,.106],[d*.161,.172,.077]],.0093,shade)
  })
 }else if(id===0||id===3||id===75||id===79){
  tailoring(torso,({cord,egg,lathe})=>{
   lathe([[.088,w-.004,.127],[.091,w+.008,.138],[.118,w+.009,.14],[.125,w-.005,.125]],mul(jacket,.83),0,28,.014);
   cord([[-.029,.091,.144],[-.029,.122,.144],[.029,.122,.144],[.029,.091,.144],[-.029,.091,.144]],.0033,gold,3);
   for(let d of [-1,1]){
    for(let j=0;j<2;j++)egg(d*.064,.298-j*.103,.131-.01*j,.0095,.0095,.005,gold,3);
    cord([[d*.14,.407,-.072],[d*.122,.238,-.076],[d*.113,.123,-.091]],.0039,shade);
    cord([[d*.052,.446,-.075],[d*.119,.448,-.059],[d*.184,.435,-.041]],.017,pale)
   }
  })
 }
 if(id===78){
  // The hands and takeaway cup share the same moving target.
  r.cup=nodeAt(torso);
  tailoring(r.cup,({lathe})=>{
   lathe([[-.07,.031,.031],[.056,.043,.043]],'#dfd0ac',0,20);
   lathe([[-.048,.035,.035],[.016,.042,.042]],'#795234',0,20);
   lathe([[.052,.046,.046],[.068,.047,.047],[.073,.04,.04],[.079,.036,.036],[.079,0,0]],'#423537',0,20)
  });
  let mist=r.vapour=new T.Sprite(new T.SpriteMaterial({map:unit,color:0xffeacf,depthWrite:false,transparent:true,opacity:.29}));r.cup.add(mist)
 }
}
function cuppa(r,torso,limbs,t,hello){
 let p=(t+.7)%13.16;
 let lift=sm((p-2.18)/1.58)*(1-sm((p-5.37)/1.59))*sm((1.-hello)/.68);
 let pitch=.45*lift*sm((p-3.52)/1.01)*(1.-sm((p-5.03)/.68));
 r.cup.position.set(.022-.017*lift,.184+.313*lift+.029*pitch,-.335+.203*lift);
 r.cup.rotation.x=pitch;
 r.vapour.position.set(.018*cos(t*2),.16+.11*sin(t*1.725)**2,-.045+.038*sin(t*2.23));
 r.vapour.scale.set(.14,.283,1);r.vapour.material.opacity=.215*(1.-lift);
 for(let {arm,d,elbow} of limbs){
  let aim=xyz(.061*d,d*.017,0).applyQuaternion(r.cup.quaternion).add(r.cup.position);
  reachTwo(arm.position,aim,xyz(.574*d,-1,.16),arm,elbow,.284,.296)
 }
 return -.169*lift+.224*pitch
}

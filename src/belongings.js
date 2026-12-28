function hotCup(parent,isKyo){
 const bowl=attachTo(parent),glaze=isKyo?'#4b7875':'#345880',tea=isKyo?'#617632':'#50281b';
 tailor(bowl,({lathe,loop,orb,pipe})=>{
  lathe([[0,-.065],[.033,-.065],[.036,-.061],[.036,-.055],[.043,-.052],[.055,-.041],[.061,-.021],[.067,.043],[.066,.048],[.061,.048],[.056,-.015],[0,-.04]],glaze,3);
  lathe([[.062,.049],[.058,.05],[.052,-.008],[.036,-.04],[0,-.042]],'#f4e5c0',2);
  loop([0,.048,0],.064,.0029,'#b48a59',2);
  loop([0,.03,0],.066,.0014,'#e7d19b',3);
  loop([0,-.037,0],.057,.0016,cotton);
  for(let i=0;i<15;i++){
   let a=i*tau/15;
   pipe([0,.5,1].map(j=>[sin(a+.2*j)*(.061+.004*j),-.02+j*.042,cos(a+.2*j)*(.061+.004*j)]),.00125,'#d2e4dd');
   orb([sin(a)*.063,.004,cos(a)*.063],[.0028,.0028,.0028],cotton,2)
  }
 });
 let liquid=attachTo(bowl,0,.028);
 tailor(liquid,({lathe,pipe,loop,orb})=>{
  lathe([[0,-.008],[.059,-.008],[.059,0],[0,0]],tea,3);
  for(let j=0;j<2;j++)loop([0,.0003,0],.056-j*.0017,.00091,'#d5ba7f',1);
  let coords=[];for(let j=0;j<60;j++){let r=.047*(1-j/65),a=j*.23;coords.push([cos(a)*r,.0004,sin(a)*r])}
  pipe(coords,.0012,isKyo?'#9fbf67':'#d6a57c',2);
  for(let j=0;j<62;j++){
   let u=.053-.004*sin(j*2.3),a=j*2.399;
   orb([u*cos(a),.00074,u*sin(a)],[.0013,.0006,.0013],'#f7da9d',1)
  }
 });
 let vapors=[];
 for(let i=0;i<7;i++){
  let m=new T.Sprite(new T.SpriteMaterial({map:unit,transparent:true,opacity:.3,color:0xfdf7e9,depthWrite:false}));bowl.add(m);vapors.push(m)
 }
 return {bowl,liquid,vapors}
}
function paperCanopy(parent){
 let grip=attachTo(parent),crown=attachTo(grip,0,.956);
 tailor(grip,({lathe,loop,pipe})=>{
  lathe([[.006,-.124],[.006,.957],[.008,.967],[.006,1],[0,1.006]],'#895932',2);
  lathe([[0,-.129],[.014,-.129],[.017,-.114],[.016,.076],[.013,.09],[0,.09]],'#503628',2);
  for(let i=0;i<25;i++)loop([0,i*.0074-.106,0],.016,.00164,i%6===0?'#efb962':'#b18154');
  for(let y of [-.119,.088,.648,.696,.941])lathe([[.017,y],[.017,y+.012],[.012,y+.022]],brassTone,3);
  pipe([[0,-.12,0],[.03,-.233,.047],[.013,-.285,.038],[-.013,-.245,.012],[0,-.12,0]],.0033,'#822e25')
 });
 let span=.72;
 tailor(crown,({pipe,orb,piece,lathe})=>{
  let count=32,pairs=[[0,0],[.188,-.038],[.41,-.128],[.577,-.207],[.646,-.251],[span,-.308]];
  for(let i=0;i<count;i++){
   let rad=(i+1)*tau/count;
   function linePoint(k,d=0){
    let [r,h]=pairs[k],phi=rad+tau*d/count;
    return [r*cos(phi),h-.008*sin(d*PI),r*sin(phi)]
   }
   for(let j=1;j<6;j++){
    let arr=[];for(let a of [0,.5])arr.push(...linePoint(j-1,a),...linePoint(j,a),...linePoint(j,a+.5),...linePoint(j-1,a),...linePoint(j,a+.5),...linePoint(j-1,a+.5));
    let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(arr,3));g.computeVertexNormals();
    piece(g,j===4?'#df914f':i%2?'#a82d28':'#bb3d31')
   }
   let pt=k=>{let p=linePoint(k);p[1]-=.012;return p};
   pipe(pairs.map((u,k)=>pt(k)),.0047,'#67412a',2);
   pipe([[0,-.298,0],pt(2)],.0032,'#c19554',2);
   pipe([pt(5),linePoint(5,1)],.005,'#69332c');
   if(i%2===0)orb(pt(5),[.006,.009,.006],brassTone,3)
  }
  lathe([[0,-.038],[.028,-.031],[.045,-.009],[.05,.006],[.018,.019]],'#382526',2);
 });
 const drops=new T.Points(new T.BufferGeometry(),new T.PointsMaterial({color:0xdee5ee,size:.006,opacity:.65,transparent:true,depthWrite:false}));
 drops.geometry.setAttribute('position',new T.BufferAttribute(new Float32Array(72*3),3));drops.frustumCulled=false;crown.add(drops);
 return {grip,crown,drops}
}
function animateCanopy(g,t,w){
 let a=g.drops.geometry.attributes.position;
 g.drops.visible=w>.04&&g.grip.visible&&g.crown.scale.x>.7;
 if(!g.drops.visible)return;
 for(let i=0;i<72;i++){
  let q=i*2.399,h=(i*.638+t*(1.3+.36*sin(i)))%1,r=.716+h*.02;
  a.setXYZ(i,r*cos(q),-.317-.39*h*h,r*sin(q))
 }
 a.needsUpdate=true
}
function animateDrink(b,t,sip){
 b.liquid.rotation.x=.032*sin(3.6*t)-.118*sip;b.liquid.rotation.z=.021*cos(t*3.09);
 for(let [i,o] of b.vapors.entries()){
  let u=(t*.69+i/7)%1,d=.049+.106*u;
  o.position.set(.016*sin(t*2+i*3)+.027*u,.062+.217*u,.01*cos(i+t));
  o.material.opacity=(1.-sip)*.514*sin(u*PI);o.scale.set(d,d*1.23,1)
 }
}
function pocketKeys(e,k){
 let t=town;
 if(!t||modal||t.ride||t.shot||t.food||t.event||t.mount||!t.self)return false;
 let g=t.self;
 if(k==='KeyQ'){e.preventDefault();keys[k]=true;return true}
 if(!['Digit1','Digit2','Digit3','Digit4','Digit5'].includes(k))return false;
 e.preventDefault();if(e.repeat)return true;
 if(g.holdRail)g.holdRail=false;
 if(k==='Digit1'){g.parasol=!g.parasol;g.manual=true;handleSound('umbrella')}
 if(k==='Digit2'){g.drinking=!g.drinking;g.drinkAt=-10;handleSound('cup')}
 if(k==='Digit3'&&elapsed-g.drinkAt>2.49){g.drinking=true;g.drinkAt=elapsed+(g.up<.55?.55:0);g.sipped=false}
 if(k==='Digit5'){let a=nearestWindow();if(a)slideSash(a)}
 if(k==='Digit4'){g.heatAt=elapsed;handleSound('coat')}
 return true
}
function reachDoor(q,d){
 let r=town.self;if(!r||r.touch>0||town.ride||town.seat||town.mount)return;
 let p=player,ang=wrap(-q.s*d*PI/2-p.yaw);
 if(abs(ang)>1.12)return;
 r.touch=.79;r.post=q;r.side=d
}

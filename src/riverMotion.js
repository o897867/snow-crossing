// Mallards on the Shirakawa. World positions feed the water and petal passes.
function springCurrent(){
 town.ducks=[];
 for(let i=0;i<2;i++){
  const duck=nodeAt(scene),neck=nodeAt(duck,0,.072,.12);
  duck.userData.dynamic=true;
  const plume=i?'#886443':'#b8ad99',crown=i?'#987550':'#174135';
  separate(()=>{
   oval(0,.057,0,.139,.118,.288,plume,12);
   oval(0,.068,.116,.129,.123,.17,i?'#997352':'#783c2a',10);
   for(let s of [-1,1]){
    oval(.09*s,.105,-.059,.069,.071,.221,i?'#6b503a':'#67584d');
    for(let j=0;j<6;j++){
     let z=-.085-.019*j;
     beam([s*.146,.095,z],[s*.119,.129,z-.071],.011,j===1||j===5?'#ffe5be':'#283f68',5)
    }
    tri([0,.088,-.129],[.094*s,.105,-.202],[0,.169,-.36],'#443325')
   }
  },duck);
  separate(()=>{
   oval(0,.098,.043,.077,.134,.079,crown,10);
   if(!i)cyl(0,.07,.036,.081,.079,.018,'#f8e3bb');
   oval(0,.216,.084,.091,.092,.104,crown,12);
   oval(0,.198,.201,.054,.021,.091,i?'#b36e2c':'#dfaa36');
   for(let s of [-1,1]){
    oval(.078*s,.236,.114,.014,.014,.014,'#161b18',6);
    if(i)beam([s*.086,.224,.095],[s*.058,.224,.026],.012,'#44291d')
   }
  },neck);
  duck.scale.setScalar(i?.91:1);
  town.ducks.push(duck);
  const ripple=uniforms.fowl.value[i];
  updates.push(t=>{
   let u=(t+(town.riverOffset||0))*.104+i*.272-.431;
   let x=-9.575-1.953*cos(u)+i*.86,z=62.9+6.71*sin(u);
   let yaw=atan2(1.953*sin(u),6.71*cos(u));
   let cycle=(t+i*6.97)%14.6,drink=sm((cycle-3.7)/.52)*(1-sm((cycle-4.67)/.63));
   duck.visible=hypot(player.x-x,player.z-z)<34;
   duck.position.copy(v(x,waterY+.016*sin(4*t+i),z));
   duck.rotation.set(-drink*.197,-yaw,.046*sin(t*5.4+i),'YXZ');
   neck.rotation.set(.076*sin(t*4.21+i)-drink*1.873,.441*sin(t*1.45+i)*(1-drink),0);
   ripple.set(x,z,sin(yaw),cos(yaw))
  })
 }
}

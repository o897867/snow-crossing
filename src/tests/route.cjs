const {setup}=require('./play.cjs'),assert=require('node:assert/strict');
(async()=>{
const {browser:b,page:p}=await setup({width:1280,height:720});try{
await p.click('#start');await p.waitForFunction(()=>playing&&!busy);
await p.keyboard.press('m');await p.keyboard.press('5');await p.waitForTimeout(540);console.log('arrow',await p.evaluate(()=>[town.aim,document.querySelector('#navPoint').textContent]));
await p.keyboard.press('m');await p.waitForTimeout(500);await p.screenshot({path:'route.png'});await p.keyboard.press('m');
let res=await p.evaluate(()=>{
 let paths=[],targets=shops.map(q=>[q.x+.57*q.s,q.z]).concat([[-18.2,16.5],[-1.5,41.75],[-15,32]]);
 for(let q of shops){player.x=q.x-2.64*q.s;player.z=q.z;
 for(let [x,z] of targets){
 let pts=walkingRoute(x,z),last=[player.x,player.z];let broken=false;
 for(let next of pts){if(!lineOpen(last,next))broken=true;last=next}
 if(broken||hypot(last[0]-x,last[1]-z)>1.64)paths.push([player.x,player.z,x,z,pts])
 }}
 return paths
});
console.log('routes',res.length,JSON.stringify(res.slice(0,2)));
await p.evaluate(()=>{Object.assign(player,{x:-6,z:6,yaw:-1.57,pitch:-.12});townFrame(0)});await p.keyboard.press('e');await p.waitForTimeout(470);await p.screenshot({path:'finalserve.png'});await p.keyboard.press('1');await p.waitForTimeout(630);await p.screenshot({path:'finalmeal.png'});await p.keyboard.press('1');await p.waitForTimeout(1340);await p.screenshot({path:'finaleat.png'});
await p.waitForTimeout(2250);await p.evaluate(()=>{Object.assign(player,{x:-16.9,z:16.5,yaw:-1.57,pitch:-.05});townFrame(0)});await p.keyboard.press('e');await p.waitForTimeout(250);console.log(await p.evaluate(()=>[modal,document.querySelector('#townPage').innerText]));await p.keyboard.press('1');await p.waitForFunction(()=>playing&&!busy&&!town);
await p.keyboard.press('Space');await p.waitForTimeout(360);console.log('journey mouse',await p.evaluate(()=>[flow.mode,player,document.pointerLockElement?.id,uniforms.harbor.value]));
await p.keyboard.press('m');await p.waitForTimeout(180);await p.keyboard.press('m');await p.waitForTimeout(300);assert(await p.evaluate(()=>document.pointerLockElement===world));await p.keyboard.press('Space');await p.waitForTimeout(2000);console.log('journey',await p.evaluate(()=>[autoWalk,player.z,document.pointerLockElement?.id]))
}finally{await b.close()}})()

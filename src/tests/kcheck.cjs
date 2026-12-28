const {setup}=require('./play.cjs'),assert=require('node:assert/strict');
(async()=>{
let {page:p,browser:b}=await setup({width:1240,height:728}),errors=[];p.on('pageerror',e=>errors.push(e.message));
let wait=t=>p.waitForTimeout(t),key=async k=>{await p.keyboard.press(k);await wait(120)},ss=async n=>{await wait(370);await p.screenshot({path:n+'.png'})},test=async fn=>assert(await p.evaluate(fn),String(fn)),
go=async(x,z,yaw,pitch=0)=>{await p.evaluate(a=>{town.vx=town.vz=0;[player.x,player.z,player.yaw,player.pitch]=a;townFrame(0)},[x,z,yaw,pitch]);await wait(157);console.log('target',await p.evaluate(()=>[town.room,town.target?.name,modal]))};
try{
await ss('titleK');await p.click('#kyoto');await p.waitForFunction(()=>playing&&!busy);await ss('kFirst');
await key('m');await ss('kMap');await key('m');await key('j');await ss('kBook');await key('j');
await go(6.04,1.2,-Math.PI/2);await p.keyboard.down('w');await p.waitForFunction(()=>town.room===0&&town.target?.room===0);await p.keyboard.up('w');await ss('kShop');await key('e');await key('1');await test(()=>town.event?.kind==='tea');await ss('kTea');for(let j=0;j<9;j++){await key('e');await wait(70)}
await test(()=>town.f.marks.includes(0));await wait(3620);
await go(14.6,4,1.57);await key('e');await key('1');await key('1');await key('1');await key('1');await ss('kPrint');await test(()=>town.f.marks.includes(1));
let out=p.waitForEvent('download');await key('1');await(await out).saveAs('kArt.png');await key('2');
await go(14.6,13.3,1.57);await key('e');await key('1');await key('2');
await go(7.59,21.1,0,.396);await ss('kStair');await p.keyboard.down('w');await p.waitForFunction(()=>player.z>32.1);await p.keyboard.up('w');await ss('kTemple');await test(()=>camera.position.y>4.6);await go(7.7,35.38,0,.19);await key('e');await key('1');await ss('kView');
await go(18.39,36.16,0,.147);await ss('kBell');await key('e');await key('1');
await go(-3.5,8.61,-1.57,-.33);await key('e');await key('1');await ss('kLight');
await go(-9.61,20.11,.14,.043);await ss('kBridge');
await key('t');await key('2');await wait(1460);await go(-18.37,1.73,0,.247);await ss('kBamboo');
await go(-18.15,15.05,1.57,-.16);await key('e');await key('1');await key('2');await key('3');
await go(-25.74,-1.11,0,.108);await ss('kTorii');await go(-25.88,27.9,0,-.196);await key('e');await key('1');await key('1');
console.log('marks',await p.evaluate(()=>town.f.marks));await key('j');await ss('kDone');await key('Escape');
await go(4.51,-7.98,Math.PI);await key('e');await key('1');await p.waitForFunction(()=>playing&&!busy&&!town.kyo);await ss('old');
await p.keyboard.press('Escape');await p.waitForTimeout(250);await p.click('#quit');await p.waitForTimeout(470);await p.click('#kyoto');await p.waitForFunction(()=>playing&&!busy&&town.kyo);
await test(()=>town.f.marks.length===8&&save.harbor.pose&&town.f.bells.length===1&&town.f.prints.length===1);
console.log('ok',errors)
}catch(e){console.error(e);console.log(await p.evaluate(()=>[player,modal,town?.target?.name,document.querySelector('#townPage')?.innerText]));await ss('failed');process.exitCode=1}finally{await b.close()}})()

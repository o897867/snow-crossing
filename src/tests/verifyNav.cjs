const {setup}=require('./play.cjs'),assert=require('node:assert/strict');
(async()=>{const {page:p,browser:b}=await setup({width:980,height:570}),errors=[];p.on('pageerror',e=>errors.push(e.message));
try{
for(let kyo of [false,true]){
await p.click(kyo?'#kyoto':'#start');await p.waitForFunction(()=>playing&&!busy);
let results=await p.evaluate(kyo=>{
let a=kyo?kDest:shops.map(q=>[q.x+q.s*.57,q.z,q.name]).concat([[-18.1,16.5,'小樽站'],[-1.5,40.78,'钟楼邮筒'],[-15,31.32,'雪灯小径'],[16.91,-15.89,'渔火夜市'],[-4,-27,'南港栈桥'],[-10,-21.05,'海上烟花'],[-5.62,-12.63,'星树'],[-5.16,-29.83,'钓点'],[-2.84,-26.26,'游船'],[-9.15,-10.39,'足汤']]);
let broken=[],count=0;
for(let [px,pz,s] of [[player.x,player.z,'起点'],...a]){
player.x=px;player.z=pz;
for(let [x,z,n] of a){if(n===s)continue;
let route=walkingRoute(x,z),from=[px,pz];count++;for(let next of route){
if(!lineOpen(from,next))broken.push([s,n,from,next]);
from=next
}
if(hypot(x-from[0],z-from[1])>1.45)broken.push([n,from])
}}
return [count,broken.length,[...new Map(broken.map(d=>[d[0],d])).values()]]
},kyo);console.log(kyo,JSON.stringify(results));
await p.keyboard.press('Escape');await p.waitForTimeout(290);await p.click('#quit');await p.waitForTimeout(250)
}
await p.click('#journey');await p.waitForFunction(()=>playing&&!busy);for(let i=0;i<16;i++){await p.evaluate(i=>{loadDestination(i);flow.skip();stepFrame(.017)},i)}console.log('chapters checked',errors)
}finally{await b.close()}})()

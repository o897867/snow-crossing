const {setup}=require('./play.cjs'),assert=require('node:assert/strict'),fs=require('fs'),path=require('path'),{pathToFileURL}=require('url');
(async()=>{let {page:p,browser:b}=await setup({width:936,height:584});let err=[];p.on('pageerror',e=>err.push(e.message));
try{
let src=fs.existsSync('before.html')?'before.html':'../升级前备份/雪渡-小樽漫游.html',url=p.url();
await p.goto(pathToFileURL(path.resolve(src)).href);
for(let mode of ['#start','#kyoto']){
 await p.click(mode);await p.waitForFunction(()=>playing&&!busy&&town?.log);
 await p.evaluate(()=>{if(town.kyo)save.kyoto.coins=66321;else save.harbor.coins=39001;town.log.sent=[1];town.log.solved=[0,1];checkpoint();cover()})
}
let data=await p.evaluate(()=>({key:storage,value:localStorage.getItem(storage)}));
await p.goto(url);await p.evaluate(({key,value})=>localStorage.setItem(key,value),data);await p.reload();await p.waitForTimeout(690);
for(let mode of ['#start','#kyoto','#start']){
 await p.click(mode);await p.waitForFunction(()=>playing&&!busy&&town?.log);
 let value=await p.evaluate(()=>{let v=verifyTrip(JSON.stringify({game:'雪渡',format:1,progress:save}));return [save.harbor.coins,save.kyoto.coins,town.log.solved.length,town.log.sent.length,v.voyage.step.length]});
 assert.deepEqual(value,[39001,66321,2,1,6]);
 await p.evaluate(()=>cover())
}
console.log('Old save entered both towns and round-tripped',err);assert(!err.length)
}finally{await b.close()}})()

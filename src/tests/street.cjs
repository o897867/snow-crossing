const {setup}=require('./play.cjs'),assert=require('node:assert/strict'),fs=require('fs'),path=require('path'),{pathToFileURL}=require('url');
(async()=>{let {page:p,browser:b}=await setup({width:890,height:540}),url=p.url(),errors=[];p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(20000);
try{
let old=fs.existsSync('before.html')?'before.html':'../升级前备份/雪渡-小樽漫游.html';
for(let previous of [true,false]){
 await p.goto(previous?pathToFileURL(path.resolve(old)).href:url);
 for(let j of [0,1]){
  await p.click(j?'#kyoto':'#start');await p.waitForFunction(()=>playing&&!busy&&elapsed>.04);
  let r=await p.evaluate(previous=>{
   let t=town;
   if(previous&&!town.net&&typeof createGrid!=="function"){
    walkingRoute(0,0);let width=t.kyo?141:121,grid=t.grid,root=t.kyo?25*width+92:73*width+52,q=[root];grid[root]=2;
    for(let i=0;i<q.length;i++)for(let d of [1,-1,width,-width]){let k=q[i]+d;if(!grid[k]){grid[k]=2;q.push(k)}}
    return {area:q.length*.16}
   }
   createGrid();
   let goals=mapGroups().flat(),pts=goals.map(([x,z])=>walkingRoute(x,z).at(-1)),bad=[],count=0;
   for(let i=0;i<goals.length;i++){
    [player.x,player.z]=pts[i];
    for(let j=0;j<goals.length;j++){
     if(i===j)continue;let [x,z,n]=goals[j],from=pts[i];count++;
     for(let k of walkingRoute(x,z)){if(!lineOpen(from,k))bad.push([goals[i][2],n,'path',from,k]);from=k}
     if(hypot(x-from[0],z-from[1])>1.27)bad.push([goals[i][2],n,'end',from])
    }
   }
   return {area:t.net.count*.16,count,bad:bad.length,sample:bad.slice(0,4)}
  },previous);console.log({previous,j},JSON.stringify(r));await p.evaluate(()=>cover())
 }
}
console.log('errors',errors)
}finally{await b.close()}})()

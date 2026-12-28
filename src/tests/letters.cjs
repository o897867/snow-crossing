const {setup}=require('./play.cjs'),assert=require('node:assert/strict'),fs=require('fs');
(async()=>{let {page:p,browser:b}=await setup({width:1056,height:620});p.setDefaultTimeout(14000);let errs=[];p.on('pageerror',e=>errs.push(e.message));
const key=async n=>p.keyboard.press(n),answer=async(i=0)=>p.locator('#answers button').nth(i).click(),snap=async n=>{await p.waitForTimeout(450);await p.screenshot({path:n+'.jpg'})};
try{
for(let j of [0,1]){
 await p.click(j?'#kyoto':'#start');await p.waitForFunction(()=>playing&&!busy&&town?.log&&elapsed>.05);
 let land=async (n)=>{let info=await p.evaluate((n)=>{
 let a=folio(),t=town,ps=[...a.people,...a.puzzles,...a.shots],[x,z,name]=ps[n];t.aim=null;t.vx=t.vz=0;
 let u=0;if(n>=12)u=1.55;
 Object.assign(player,{x,z:z-1.55+u,yaw:0,pitch:-.07});townFrame(0);
 return [t.target?.name,name,t.room]
 },n);if(n<12)assert(info[0]?.includes(info[1]),JSON.stringify(info));else assert(info[0]==='取景',JSON.stringify(info));
 await key('e');await p.waitForFunction(n=>n>=12?town.shot:!!modal,n)};
 await key('n');await p.locator('[data-trip="0"]').click();
 for(let i=0;i<9;i++){await land(i);
 if(i===1&&j===0)await snap('npc');
 await answer(i%3===2?1:0);await p.waitForFunction(()=>!modal);}
 console.log('letters',j,await p.evaluate(()=>journal().sent));
 for(let i=12;i<16;i++){
 await land(i);
 await p.evaluate(i=>{let [x,z,n,tx,ty,tz]=folio().shots[i-12];Object.assign(player,{yaw:atan2(tx-x,tz-z),pitch:atan2(ty-camera.position.y,hypot(tx-x,tz-z))});townFrame(0)},i);
 await p.waitForFunction(()=>town.shot?.ready);
 if(i===14)await snap('focus'+j);
 await key('e');await p.waitForFunction(()=>!town.shot)
 }
 console.log('photos',j,await p.evaluate(()=>Object.keys(journal().plates)));
 for(let i of [9,10,11]){
 await land(i);await p.waitForFunction(()=>town.page==='challenge');await snap('try'+j+i);
 if((i===9&&!j)||(i===11&&j)){
 await p.evaluate(()=>{for(let i=0;i<20&&town.page==='challenge';i++)$('#answers button').click()});
 }else if(i===10){
 for(let round=0;round<3;round++){
 if(round)await p.waitForTimeout(310);let buttons=await p.evaluate(async()=>{let seen=[];while(!$('#trialLine').textContent.includes('轮到你')){let hit=$('.tune .hit');if(hit&&!hit.once){hit.once=1;seen.push(hit.dataset.tone)}for(let a of $$('.tune button:not(.hit)'))a.once=0;await new Promise(r=>setTimeout(r,42))}return seen});
 console.log('heard',buttons);assert(buttons.length===round+3);
 for(let id of buttons)await key(String(+id+1));
 }
 }else if(j&&i===9){
 await p.evaluate(()=>{let c=$('.sand'),b=c.getBoundingClientRect(),e=(x,y)=>c.onpointermove({clientX:b.x+x*b.width,clientY:b.y+y*b.height});c.hasPointerCapture=()=>true;for(let j=0;j<=11;j++){e(j%2,j/11);e(1-j%2,j/11)} });
 await answer()
 }else{
 for(let k=0;k<3;k++){
 await p.waitForFunction(()=>{let c=$('.winch');if(!c)return true;let d=c.getContext('2d',{willReadFrequently:true}).getImageData(0,0,500,242).data;let xx=[],tt=[];for(let i=0;i<500;i++){let u=(i+64*500)*4,v=(i+197*500)*4;if(d[u]===223&&d[u+1]===140)xx.push(i);if(d[v]===255&&d[v+1]===206)tt.push(i)}if(!xx.length||!tt.length)return false;let a=xx[0]+xx.at(-1),b=tt[0]+tt.at(-1);if(Math.abs(a-b)<40){c.click();return true}});
 await p.waitForTimeout(691)
 }
 }
 await p.waitForFunction(()=>town.page==='bag');await answer(i===11?2:0);if(i===11)await key("n");
 await p.waitForFunction(()=>!modal)
 }
 await key('n');await snap('finished'+j);
 let d=await p.evaluate(()=>[countDone(),journal().solved]);assert.equal(d[0],10);
 let download=p.waitForEvent('download');await p.getByText('保存四联明信片').click();let img=await download;await img.saveAs('post'+j+'.jpg');console.log('done',j,d);
 await p.evaluate(()=>cover()); await p.reload();await p.waitForTimeout(710);await p.click(j?'#kyoto':'#start');await p.waitForFunction(()=>playing&&!busy&&town?.log);assert.equal(await p.evaluate(()=>countDone()),10);await p.evaluate(()=>cover())
}
console.log('errors',errs);assert(!errs.length)
}catch(e){await snap('oops');console.log(await p.evaluate(()=>[town?.page,modal,$('#trialLine')?.innerText,player]));throw e}finally{await b.close()}})()




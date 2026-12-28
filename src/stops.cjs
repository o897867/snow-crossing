const {setup}=require('./tests/play.cjs'),fs=require('fs'),sharp=require('sharp');
(async()=>{let {page:p,browser:b}=await setup({width:1440,height:810});p.setDefaultTimeout(16900);let errs=[];p.on('pageerror',e=>errs.push(e.message));
try{for(let c of [0,1]){
 await p.click(c?'#kyoto':'#start');await p.waitForFunction(()=>town&&playing&&!busy&&elapsed>.15);
 for(let i=0;i<4;i++){
 let raw=await p.evaluate(i=>{
   applyWindow(null,stops[cityId()][i]);for(let a=0;a<7;a++)townFrame(.084);
   return world.toDataURL('image/jpeg',.969).split(',')[1]
 },i);let buf=Buffer.from(raw,'base64');fs.writeFileSync('fp'+(c*4+i)+'.jpg',buf)
 }
 await p.evaluate(()=>cover())
}
console.log(errs)
}finally{await b.close()}})()

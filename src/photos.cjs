const {setup}=require('./tests/play.cjs'),fs=require('fs'),sharp=require('sharp');
(async()=>{let {browser:b,page:p}=await setup({width:1440,height:810});p.setDefaultTimeout(16200);fs.mkdirSync('thumbs',{recursive:true});let errs=[];p.on('pageerror',e=>errs.push(e.message));
try{
for(let c of [0,1]){
 await p.click(c?'#kyoto':'#start');await p.waitForFunction(()=>town&&playing&&!busy&&elapsed>.1);
 for(let i=0;i<8;i++){
 let {d,n,raw}=await p.evaluate(i=>{
   applyWindow(i);let t=town,f=t.f;
   let r=walkingRoute(player.x,player.z).at(-1);let d=hypot(r[0]-player.x,r[1]-player.z);
   for(let a=0;a<4;a++)townFrame(.087);
   
   return {d,n:$('#scenicTitle b').innerText,raw:world.toDataURL('image/jpeg',.961).split(',')[1]}
 },i);console.log(i,n,d.toFixed(2));let buf=Buffer.from(raw,'base64');
 fs.writeFileSync('take'+(c*8+i)+'.jpg',buf);
 await sharp(buf).resize(486,305).jpeg({quality:89}).toFile('thumbs/land'+(c*8+i)+'.jpg')
 }
 await p.evaluate(()=>cover())
}
console.log(errs)
}finally{await b.close()}})()

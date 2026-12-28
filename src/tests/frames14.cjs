const {quiet}=require('./quiet.cjs'),fs=require('node:fs'),sharp=require('sharp');
quiet(1440,false,async p=>{
 for(let c of [0,1]){
 let samples=await p.evaluate(c=>{
  if(town)leaveTown();if(c)launchKyoto(false);else launchTown(false);
  let out=[];
  for(let j=0;j<14;j++){
   if(j<8)applyWindow(j);else applyWindow(null,stops[c][j-8]);
   for(let a=0;a<6;a++)townFrame(.079);
   out.push(world.toDataURL('image/jpeg',.964).split(',')[1])
  }
  return out
 },c);
 for(let i=0;i<samples.length;i++){
  let buf=Buffer.from(samples[i],'base64');
  let name=i<8?'take'+(c*8+i):'fp'+(c*6+i-8);
  fs.writeFileSync(name+'.jpg',buf);
  if(i<8)await sharp(buf).resize(486,305).jpeg({quality:89}).toFile('thumbs/land'+(c*8+i)+'.jpg')
 }
 console.log(c,samples.length)
}
})

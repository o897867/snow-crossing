const recordings=[/*ROOMSCORE*/],mixBeds=[];
let cue=null,loading=null,scoreOut=null;
function loadTownScore(){
 if(!audio||loading)return loading;loadSurroundings();
 scoreOut=audio.createGain();scoreOut.gain.value=opt.music;scoreOut.connect(bus);
 loading=Promise.all(recordings.map(async (s,i)=>{
  try{
   let a=atob(s),b=new Uint8Array(a.length);
   for(let j=0;j<a.length;j++)b[j]=a.charCodeAt(j);
   mixBeds[i]=await audio.decodeAudioData(b.buffer)
  }catch{mixBeds[i]=false}
 }));return loading
}
function fadeScore(){
 if(!cue)return;
 let now=audio.currentTime;cue.g.gain.setTargetAtTime(0,now,.37);
 cue.source.stop(now+1.73);cue=null
}
function placeScore(){
 if(!enabled||!town||!audio)return false;
 loadTownScore();
 const id=+!!town.kyo,a=mixBeds[id];
 if(!a)return false;
 if(cue&&cue.id!==id)fadeScore();
 let t=audio.currentTime;
 if(!cue){
  let source=audio.createBufferSource(),g=audio.createGain(),filter=audio.createBiquadFilter();
  source.buffer=a;source.loop=true;source.loopEnd=a.duration-.047;
  filter.type='lowpass';filter.frequency.value=11000;g.gain.value=.00001;
  source.connect(filter);filter.connect(g);g.connect(scoreOut);source.start(t);
  cue={id,g,filter,source}
 }
 let key=town.hearing||town.page==='challenge'&&modal||town.page==='work'&&modal?'near':modal?'speech':town.room>=0?'inside':town.ride?'moving':'open';
 if(cue.state!==key){
  let [gain,hz]={near:[.054,1300],speech:[.31,5000],inside:[.49,3400],moving:[.76,7500],open:[.89,12400]}[key];
  cue.filter.frequency.setTargetAtTime(hz,t,.49);
  cue.g.gain.setTargetAtTime(gain,t,key==='near'?.14:.43);cue.state=key
 }
 return true
}

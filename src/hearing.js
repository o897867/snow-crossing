// Ambience loops share the game's clock. The crossfade is calculated once, outside the render callback.
const airTakes=[/*ATMOS*/],fieldClips=[];
let audioPrep=null;
function loadSurroundings(){
 if(audioPrep||!audio)return audioPrep;
 audioPrep=Promise.all(airTakes.map(async (src,i)=>{
   try{
    let b=Uint8Array.from(atob(src),c=>c.charCodeAt(0)),s=await audio.decodeAudioData(b.buffer);
    if(i===0){fieldClips[0]=s;return}
    let k=floor(s.sampleRate*.811),u=audio.createBuffer(s.numberOfChannels,s.length-k,s.sampleRate);
    for(let c=0;c<s.numberOfChannels;c++){
     let a=s.getChannelData(c),o=u.getChannelData(c);o.set(a.subarray(k));
     for(let j=0;j<k;j++){let d=j/k*PI*.5;o[o.length-k+j]=cos(d)*o[o.length-k+j]+sin(d)*a[j]}
    }
    fieldClips[i]=u
   }catch{fieldClips[i]=null}
 }));
 return audioPrep
}
function soundscape(t,dt){
 if(!enabled||!audio)return;
 loadSurroundings();if(!fieldClips[1])return;
 let time=audio.currentTime;
 if(t.earAt&&time<t.earAt)return;
 t.earAt=time+.072;
 let {x,z,yaw}=player,ky=t.kyo;
 let lx=ky?clamp(x,-12,-5):z>199||x>24?clamp(x,-36,-23):clamp(x,3.15,13.11);
 let lz=ky?clamp(z,34,115):z>199?clamp(z,201,240):clamp(z,-19,103);
 if(!ky&&x>11&&z>85){lx=x;lz=clamp(z,97,179)}
 let range=hypot(x-lx,z-lz),where=(cos(yaw)*(lx-x)-sin(yaw)*(lz-z))/max(1,range);
 let cover=t.room>=0,shelter=t.self?.spread>.6,rain=ky?t.wet||0:0;
 let nearDoor=(ky?kStores:shops).reduce((l,q)=>min(l,hypot(q.x-x,q.z-z)),100);
 let roomLevel=cover?.407:.122*sm((4-nearDoor)/3.7);
 let open=openAir(),tone=cover?.204+.796*open:t.event?.4:1;
 let tide=(.172+.236*sm((6-range)/5))*sm((21-range)/19)*tone;
 let shower=rain*(cover?.185+open*.487:shelter?.513:.581);
 let goals=[[tide,where*.847,cover?635+5385*open:6020],[shower,0,cover?1050+6300*open:shelter?2850:9200],[roomLevel,cover?-.251:.29,cover?6532:1218]];
 t.beds??=[];
 for(let [j,[gain,pan,hz]] of goals.entries()){
  let b=fieldClips[j+1];if(!b)continue;
  let a=t.beds[j];
  if(!a){
   let source=audio.createBufferSource(),g=audio.createGain(),p=audio.createStereoPanner(),f=audio.createBiquadFilter();
   g.gain.value=.000001;source.buffer=b;source.loop=true;source.connect(f);f.connect(g);g.connect(p);p.connect(bus);
   source.start(time);a=t.beds[j]={source,g,p,f}
  }
  a.g.gain.setTargetAtTime(gain,time,.382);a.p.pan.setTargetAtTime(pan,time,.118);a.f.frequency.setTargetAtTime(hz,time,.319)
 }
}
function fadeSurroundings(){
 if(!town?.beds||!audio)return;
 for(let b of town.beds)if(b){
  b.g.gain.setTargetAtTime(0,audio.currentTime,.123);
  b.source.stop(audio.currentTime+.79)
 }
 town.beds=null
}
function impactAudio(kind,s,speed){
 if(!enabled||!audio)return;
 let i=++town.self.cycle,pan=s*.218,w=.58+.39*clamp(speed/2.01),now=audio.currentTime;
 function thump(freq,gain,len){
  let a=audio.createOscillator(),g=audio.createGain(),p=audio.createStereoPanner();
  a.frequency.value=freq;a.frequency.exponentialRampToValueAtTime(freq*.55,now+len);p.pan.value=pan;
  g.gain.value=.0001;g.gain.linearRampToValueAtTime(gain*w,now+.009);g.gain.exponentialRampToValueAtTime(.0001,now+len);
  a.connect(g);g.connect(p);p.connect(bus);a.start(now);a.stop(now+len+.005)
 }
 if(kind==='snow'&&fieldClips[0]){
  let j=(i*3)%7,offset=[.185,1.236,2.35,3.271,4.307,5.379,6.325][j];
  let src=audio.createBufferSource(),g=audio.createGain(),p=audio.createStereoPanner();
  src.buffer=fieldClips[0];src.playbackRate.value=.97+.096*sin(i*67)+.054*clamp(speed/5);
  g.gain.value=.43*w*[.58,.538,.73,.926,.959,.91,.86][j];g.gain.setTargetAtTime(0,now+.386,.056);
  p.pan.value=pan;src.connect(g);g.connect(p);p.connect(bus);src.start(now,offset,.636);
  thump(93,.058,.126);
 }else{
  let boards=kind==='boards',wet=kind==='wet',soft=kind==='snow'||kind==='earth';
  thump(boards?142:104,soft?.043:.097,boards?.214:.104);
  filteredNoise(.106,.107*w,boards?540:1011,pan,0,'lowpass',.78);
  filteredNoise(soft?.241:.133,(soft?.116:.071)*w,soft?1409:boards?850:1942,pan,.049,'bandpass',.34);
  if(wet)for(let j=0;j<5;j++)filteredNoise(.038,.042*w,2580+j*490,pan,.035+j*.021,'bandpass',1.018)
 }
 filteredNoise(.182,.019*w,1570,-pan,.157,'bandpass',.31)
}
function handleSound(k){
 if(!enabled||!audio)return;
 if(k==='sip'){
  filteredNoise(.48,.126,879,-.11,0,'bandpass',.71);filteredNoise(.271,.064,1392,.03,.223);filteredNoise(.18,.064,268,0,.54);
 }else if(k==='coat'){
  for(let i=0;i<6;i++)filteredNoise(.196,.072,1874+i*33,(i%2?.14:-.14),.41+i*.242,'bandpass',.33)
 }else if(k==='umbrella'){
  filteredNoise(.412,.093,1574,.21);filteredNoise(.097,.17,340,.15,.289);filteredNoise(.107,.052,2774,.21,.301)
 }else{
  filteredNoise(.16,.054,722,-.14);note(85,.05,.018,.48)
 }
}

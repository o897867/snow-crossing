let audio,bus,air,wind,echo,beating=0,enabled=false,musTime=0,lastFoot=0,melody=0;
function setupMusic(){
 if(audio)return;
 audio=new AudioContext();bus=audio.createGain();bus.gain.value=0;bus.connect(audio.destination);
 echo=audio.createDelay();echo.delayTime.value=.316;
 let e=audio.createGain();e.gain.value=.21;echo.connect(e);e.connect(echo);e.connect(bus);
 let buffer=audio.createBuffer(1,3*audio.sampleRate,audio.sampleRate),data=buffer.getChannelData(0);
 for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1;
 air=audio.createBufferSource();air.buffer=buffer;air.loop=true;wind=audio.createBiquadFilter();wind.type='lowpass';wind.frequency.value=510;let gain=audio.createGain();gain.gain.value=.13;air.connect(wind);wind.connect(gain);gain.connect(bus);air.start()
}
function setMusic(on){
 try{setupMusic();if(audio.state!=='running')audio.resume();enabled=on;bus.gain.setTargetAtTime(on?opt.volume:0,audio.currentTime,.12);icon($('#sound'),on?'volume':'mute');$('#sound').title=on?'关闭声音 · B':'开启声音 · B'}catch{notifyUser('此浏览器暂时无法播放声音')}
}
function note(midi,delay=0,volume=.13,duration=3){
 if(!enabled)return;let t=audio.currentTime+delay;
 for(let [n,amount] of [[1,1],[2.003,.25],[3.012,.075],[5.02,.036]]){
 let osc=audio.createOscillator(),g=audio.createGain();osc.frequency.value=440*2**((midi-69)/12)*n;
 let d=duration/sqrt(n);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(volume*amount,t+.019);g.gain.exponentialRampToValueAtTime(.0001,t+d);
 osc.connect(g);g.connect(bus);g.connect(echo);osc.start(t);osc.stop(t+d+.05)
 }}
function chime(q=0){[62,69,74,78,81].forEach((n,i)=>note(n+q,i*.152,.104,3.6))}
function score(t,walked){
 if(!enabled)return;
 if(air&&wind)wind.frequency.setTargetAtTime((index===3?1240:index===4?890:410)+115*sin(t*.45),audio.currentTime,.4);
 if(walked&&t-lastFoot>.415){
  lastFoot=t;let a=audio.createGain(),f=audio.createBiquadFilter();f.type='lowpass';f.frequency.value=snow?930:360;
  let src=audio.createBufferSource();src.buffer=air.buffer;let t0=audio.currentTime;a.gain.setValueAtTime(.001,t0);a.gain.linearRampToValueAtTime(.22,t0+.029);a.gain.exponentialRampToValueAtTime(.001,t0+.22);src.connect(f);f.connect(a);a.connect(bus);src.start(t0,Math.random(),.24)
 }
 if(town&&placeScore())return;
 if(t>musTime){
 let beat=melody%16,bass=[38,35,31,33][floor(melody/8)%4],phrase=[[74,78,76,null,69,71,null,null,66,69,74,null,76,null,69,null],[81,null,78,76,74,null,null,66,69,71,null,78,76,74,null,null],[69,74,null,76,78,81,null,83,78,null,74,71,69,null,null,null]][index%3];
 if(beat%8===0){note(bass,0,.075,8.5);note(bass+7,.33,.043,6.5);note(bass+19,.81,.052,6)}
 if(phrase[beat]&&D?.puzzle!=='music')note(phrase[beat],0,.065,3.78);
 if(index===9&&beat%4===0){note(91,0,.038,.29);note(95,.159,.025,.32)}
 musTime=t+(index===13?.58:.912);melody++
 }
}
function filteredNoise(seconds,volume,frequency,pan=0,delay=0,type='lowpass',tail=.08){
 if(!enabled||!audio||audio.state!=='running')return;
 let t=audio.currentTime+delay,g=audio.createGain(),src=audio.createBufferSource(),filter=audio.createBiquadFilter(),stereo=audio.createStereoPanner();
 src.buffer=air.buffer;src.loop=true;filter.frequency.value=frequency;filter.type=type;stereo.pan.value=clamp(pan,-1,1);
 g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(volume,t+seconds*tail);g.gain.exponentialRampToValueAtTime(.00011,t+seconds);
 src.connect(filter);filter.connect(g);g.connect(stereo);stereo.connect(bus);src.start(t,Math.random());src.stop(t+seconds)
}
function surfaceStep(j){
 if(!enabled||clock-lastFoot<.13)return;
 lastFoot=clock;
 let wood=[2,4,10,12].includes(index)||inDock(player.z,player.x),pan=.23*j,run=body.speed>3;
 filteredNoise(.146,wood?.23:.18,wood?286:350,pan);
 filteredNoise(snow?.31:.15,snow?.081:.042,snow?1540:970,pan,.017,'bandpass',.22);
 if(wood)note(run?41:39,0,.061,.174)
}
function breeze(s,v,f){filteredNoise(s,v,f,0,0,'lowpass',.39)}
function ting(i){note([81,85,88][i],0,.115,2.81);note([93,97,100][i],.09,.046,1.68)}

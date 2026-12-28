const routeNames=['小樽','京都'];
function journeyDesk(){
 let g=voyage(),c=cityId(),all=g.sunset.every(n=>n>=0),v=volumes();
 let choices=[[c?'坐车去小樽':'坐车去京都',crossCountry]];
 if(all)choices.push([g.final<0?'拆开写给自己的信':'重温最后一封信',lastLetter]);
 choices.push(['看看旅行底片　'+Object.keys(g.photos).length+'/9',bothPhotos],['保存与备份',backups],['回到手记',taleBook]);
 let html='<div class="transfer"><header>乗 車 券 <b>往復</b> <span>二 月</span></header><strong>'+routeNames[c]+'　→　'+routeNames[1-c]+'</strong><hr>'+routeNames.map((n,i)=>'<div>'+n+'　<span>'+g.step.slice(i*3,i*3+3).reduce((a,b)=>a+b,0)+' / 33</span><em>'+(g.sunset[i]>=0?'已看尾声':cityComplete(i)?'尾声待看':'旅途中')+'</em></div>').join('')+'</div>';
 panel('bag','双城车票','雪渡　 /　 手记与相册',all?'车票夹层里，有一封寄件人和收件人相同的信。':'自由往返，两地各自记住停留位置和钱包。每城完成三篇故事后去看尾声，集齐两地尾声就能拆信。',choices,html)
}
function crossCountry(){
 let c=cityId(),ride=()=>enter(c?-1:-2,false,true);
 if(opt.steady)return ride();
 panel('railview',routeNames[c]+'　→　'+routeNames[1-c],'雪 渡　　/　　车 窗',null,[['跳过车程　E',ride],['暂不出发',journeyDesk]],'<div class="windowPane"><canvas id="outside" width="1080" height="446"></canvas><p id="trainLine"></p></div>');
 let el=$('#outside'),s=$('#trainLine'),ctx=el.getContext('2d'),start=performance.now(),last=-1;
 let texts=c?['花落了，山还在。','隧道的另一边，窗沿有了一点雪。','欢迎回到小樽。']:['灯塔的光，渐渐看不见了。','雪化在玻璃上，远处露出第一枝梅。','下一站，京都。'];
 function draw(now){
  if(!el.isConnected||modal!=='townPage'||busy)return;
  let t=min(10,(now-start)*.001),p=c?1-sm((t-3)/4):sm((t-3)/4),a=t<3?0:t<7?1:2;
  if(a!==last){s.textContent=texts[a];last=a;note([62,69,74][a],0,.073,2.15);if(a===2)$('#answers button span').textContent='下车　E'}
  let grad=ctx.createLinearGradient(0,0,0,343);
  grad.addColorStop(0,p>.5?'#755886':'#274b7c');grad.addColorStop(1,p>.5?'#ffb66d':'#c7e3ef');
  ctx.fillStyle=grad;ctx.fillRect(0,0,1080,446);
  function disc(x,y,r,col){ctx.beginPath();ctx.arc(x,y,r,0,tau);ctx.fillStyle=col;ctx.fill()}
  function rect(x,y,w,h,col){ctx.fillStyle=col;ctx.fillRect(x,y,w,h)}
  disc(815-17*t,136+5*t,39,'#fff4bf');
  for(let n=0;n<3;n++){
   ctx.beginPath();ctx.moveTo(0,445);
   for(let x=0;x<=1088;x+=4){let q=x+t*(23+n*n*41)+(n*105);ctx.lineTo(x,189+n*61+35*sin(q*.009)+19*cos(q*.013)+6*sin(q*.057))}
   ctx.lineTo(1088,450);ctx.fillStyle=['#827a9b','#565574','#343852'][n];ctx.fill()
  }
  rect(0,341,1080,106,p>.5?'#654752':'#9aafcf');
  for(let i=0;i<21;i++){
   let x=(i*68+8000-t*396)%1430-135,y=248+cos(i*7)*38;
   rect(x,y,72,366-y,'#463b4b');rect(x-6,y-5,83,9,p>.5?'#322c42':'#d8dbe8');
   for(let k=0;k<3;k++){rect(x+9+k*19,y+13,12,14,i%4===k?'#e29154':'#293349');rect(x+9+k*19,y+42,12,13,k===1?'#ffdb84':'#2e3346')}
  }
  rect(0,385,1080,5,'#424153');
  for(let j=0;j<11;j++){
   let x=(j*146+7936-t*714)%1590-125;
   rect(x,260,8,174,'#292c3d');for(let i=0;i<8;i++)disc(x+sin(i*38)*29,256-44*sin(i*3)*cos(j),23+(i%3)*4,p>.5?['#b97683','#e3a299','#ffa99d'][i%3]:'#3d4d6b')
  }
  for(let j=0;j<4;j++){let x=(j*420+13000-t*1043)%1680-260;rect(x,0,13,446,'#202638');rect(x-35,54,96,7,'#292237')}
  let fade=sm((t-4.07)*1.8)*sm((5.97-t)*1.8);
  rect(0,0,1080,446,'rgba(8,12,23,'+fade+')');
  if(fade>.35)for(let j=0;j<4;j++)rect((j*400+13000-t*1400)%1600,72,116,12,'#ffcd74');
  ctx.save();ctx.globalAlpha=.117;for(let j=0;j<3;j++)rect(136+j*409,44,219,16,'#fff4cb');ctx.restore();
  if(t<10)requestAnimationFrame(draw)
 }
 requestAnimationFrame(draw);filteredNoise(4.2,.13,291)
}
function photoList(){
 let g=voyage();return Object.entries(g.photos).sort(([a],[b])=>a.localeCompare(b)).map(([key,src])=>{
 let [i,j]=key.split('-').map(Number);return {src,i,j,label:volumes()[i].scenes[j][1]}
 })
}
function bothPhotos(){
 let list=photoList();
 let html='<div class="reelPhotos">'+list.map((a,i)=>'<button data-frame="'+i+'"><img src="'+a.src+'"><span>'+a.label+'</span></button>').join('')+'</div>';
 panel('bag','旅行底片','小樽　 /　 京都',list.length?'每一张都是你看见的风景。点开可保存原片。':'在手记里进行取景，照片会自动留在这里。',list.length?[['导出双城纪念照',printTravel],['返回',journeyDesk]]:[['返回',journeyDesk]],html);
 $$('[data-frame]').forEach((e,i)=>e.onclick=()=>{
  let a=list[i];panel('bag',a.label,volumes()[a.i].name,'',[['保存这张',()=>saveBytes(a.src,'雪渡-'+a.label+'.jpg')],['返回',bothPhotos]],'<img class="wideShot" src="'+a.src+'">')
 })
}
function saveBytes(url,name){let a=document.createElement('a');a.href=url;a.download=name;a.click()}
async function printTravel(){
 let list=photoList();if(!list.length)return;
 let g=voyage(),cols=list.length>=3?3:list.length,w=544*cols+80,h=360*Math.ceil(list.length/cols)+368;
 let canvas=document.createElement('canvas');canvas.width=w;canvas.height=h;
 let ctx=canvas.getContext('2d');ctx.fillStyle='#f6edda';ctx.fillRect(0,0,w,h);
 ctx.fillStyle='#192f40';ctx.font='bold 53px "Noto Serif SC",serif';ctx.fillText('雪渡　 雪与初花',75,108);
 ctx.font='24px Georgia';ctx.fillText('OTARU     —     KYOTO     /     II . 2027',77,161);
 for(let [u,a] of list.entries()){
  let x=76+u%cols*544,y=213+floor(u/cols)*360,img=new Image();img.src=a.src;await img.decode();
  ctx.fillStyle='#fff';ctx.fillRect(x-10,y-10,500,308);ctx.drawImage(img,x,y,480,288);
  ctx.fillStyle='#623a30';ctx.font='23px "Noto Serif SC",serif';ctx.fillText(a.label,x,y+335)
 }
 ctx.fillStyle='#97382e';ctx.font='28px "Noto Serif SC",serif';ctx.fillText(g.final>=0?lastNames[g.final]:'两座城的旅人',76,h-58);
 saveBytes(canvas.toDataURL('image/jpeg',.94),'雪渡-双城旅行纪念照.jpg')
}
const lastNames=['一封寄回北方的信','带着花香的行李','留给明年的自己'];
function lastLetter(){
 let g=voyage(),letters=[['那条蓝围巾，又到海上去了。','你等的人还没有来，候车室的灯已经亮了。'],['街上的钟声，永远替你多留一拍。','有一只木鸟，正随人远行。'],['一平在桌边多摆了一把椅子。','澄海第一次拍到靠岸的船。'],['雨天记得去桥边喝茶。','染坊前的长凳，有时坐着一个等雨停的人。'],['锦市里每张画都有两个人的名字。','雅人的画里终于多了两把椅子。'],['有人在塔下学一首新曲。','林间有一盘还没下完的棋。']];
 let text='给抵达这一天的你。<br><br>'+letters.map((r,i)=>(i===3?'<br><br>':"")+r[g.fork[i]]).join('')+'<br><br>要是有一天你真的到了这里，抬起头来。你已经有一些老朋友了。';
 let actions=g.final<0?lastNames.map((n,i)=>[n,()=>{g.final=i;persist();creditRoll()}]):[[lastNames[g.final]+' · 放映',creditRoll],['保存最后的相片',printTravel]];
 panel('bag','二月二十八日','雪渡　/　双城终章',text,actions.concat([['收进车票',journeyDesk]]))
}
function creditRoll(){
 let g=voyage(),list=photoList(),poem=['把你最想念的一场雪，寄给还在车站等候的人。','把第一朵花夹进日记，去一个还没去过的地方。','写下今天的天气。等明年重逢，再看一次。'][g.final];
 if(!list.length)return journeyDesk();
 let leave=()=>{closeModal();notifyUser('终章已留在手记里　·　仍可自由游玩',3400)};
 panel('curtain',lastNames[g.final],'雪 渡　 /　 旅 人 来 信',poem,[['继续自由漫游',leave],['导出纪念照',printTravel],['回到车票',journeyDesk]],'<div id="montage"><img alt=""><span></span></div><div class="thanks">雪与初花　·　1.0　　感谢你走过这段路</div>');
 let e=$('#montage'),i=0;
 function project(){
  if(!e.isConnected||modal!=='townPage')return;
  let a=list[i];e.firstChild.src=a.src;e.lastChild.textContent=routeNames[+(a.i>=3)]+'　/　'+a.label;
  if(!opt.steady)e.animate([{opacity:.15},{opacity:1}],{duration:720});
  let n=[60,64,69,67,72,71,69,74,76][i%9];note(n,0,.069,2.8);note(n+7,.37,.042,2.73);note(n-12,.18,.074,2.7);
  if(++i<list.length)setTimeout(project,2410)
 }
 project()
}

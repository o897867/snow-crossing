const scenesToKeep=[
 ['钟楼的指针',-1.5,9.98,44.7,-1.36,32.42,'站在西岸向北看，抬头将钟面放在画面中间。'],
 ['灯塔剪影',6.9,12.38,-49,-4.25,-29.27,'到栈桥尽头，面朝大海，让灯塔顶端对准画面中央。'],
 ['海上鸟居',-14,4.5,-40,-6.25,-29.45,'在栈桥上往右看，或乘船靠近海上鸟居。'],
 ['冬日星树',-7,6.9,-12.65,-1.462,-9.927,'旅馆门前那棵树，顶端有一颗金色的星。']
];
function teaTray(){
 talk('月汐的茶席','旅馆招待','窗外传来汽笛声，桌上有刚沏好的茶。',[['坐下来喝茶',()=>{closeModal();sitHere(-15.88,-14,1);player.yaw=PI;player.pitch=-.303;serve('tea','煎茶','风吹着门帘，茶还很温。');stamp('月汐留宿')}],['尝一串团子',()=>{closeModal();serve('dango','三色团子','糯米团子的清甜，伴着木头的香气。')}],['走到窗边',closeModal]])
}
function innHost(){
 talk('千代','月汐旅馆　/　主人','我最喜欢清早的港口。关上眼，远处的汽笛就像是从梦里传来的。茶桌备好了，枕头也晒过了。',[['想在旅馆过夜',restNight],['请给我一杯茶',teaTray],['谢谢',closeModal]])
}
function restNight(){
 talk('雪夜的被褥','月汐旅馆　/　住宿','在这里休息一会儿。可以选择醒来时窗外的光线。',[
 ['睡到晨光照进来',()=>restAt(0),'strong'],['午睡到日落',()=>restAt(2)],['等到海上有星光',()=>restAt(4)],['暂时不睡',closeModal]])
}
function restAt(i){
 let t=town;setHour(i);stamp('月汐留宿');
 let veil=$('#veil');veil.classList.add('up');breeze(2.41,.084,363);
 setTimeout(()=>{veil.classList.remove('up');if(t===town)notifyUser('醒来时，已经是'+skiesFest[i][0]+'。')},1150)
}
function setHour(i){
 let f=town.f;f.sky=i;f.minutes=0;closeModal();persist();note(69,0,.076);note(76,.24,.04)
}
function skyMenu(){
 if(town.kyo)return kyotoLight();
 let f=town.f;
 let choices=skiesFest.map(([name,time],i)=>[name+'　'+time+(i===f.sky?'　✓':''),()=>setHour(i)]);
 panel('bag','港口的光','小樽　 /　 光线与天气','按 T 随时重访喜欢的时辰。自动切换开启时，每段光线持续约两分半。',choices.concat([
 [f.auto?'关闭时辰轮换':'开启时辰轮换',()=>{f.auto=!f.auto;persist();skyMenu()}],
 ['落雪　·　'+(f.weather===0?'晴':f.weather===1?'小雪':'大雪'),()=>{f.weather=f.weather===0?1:f.weather===1?1.86:0;persist();skyMenu()}],
 ['回到街上',closeModal]]))
}
function stallPage(i){
 let [name,jp,food,price,id,col,line,host]=market[i],f=town.f,h=save.harbor;
 let buy=(free=false)=>{
 if(!free&&h.coins<price){notifyUser('零钱不够，去栈桥钓鱼拿谢礼吧。');return}
 if(free){f.stock--;stamp('自己的晚餐')}else h.coins-=price;
 if(!h.dishes.includes(id))h.dishes.push(id);
 if(!h.friends.includes(host))h.friends.push(host);
 if(market.every(m=>h.dishes.includes(m[4])))stamp('夜市尝鲜');
 persist();closeModal();serve(id,food,line)
 };
 let opts=[[food+'　'+price+' 円',()=>buy(),'strong'],['聊两句',()=>talk(host,jp,[
 '我每天在这里站到最后一班船。你上船时往岸上瞧，亮着的红灯笼里有一盏是我的。','刚烤好的鱼尾是脆的。等它再凉一点，红豆馅就会软软地粘在一起。','从桥上过去，沿木栈桥走到底，就有借鱼竿的地方。带鱼回来，我免费帮你烤。'][i],[['吃点东西',()=>stallPage(i)],['谢谢',closeModal]])],['再转转',closeModal]];
 if(i===2&&f.stock>0)opts.unshift(['烤我钓的鱼　·　余 '+f.stock+' 条',()=>buy(true),'strong']);
 talk(name,jp+'　 /　 '+h.coins+' 円',[ '一份有六颗。刚出锅，记得先吹一吹。','今天的红豆馅熬了足足四个小时。','炭火正旺。带自己钓的鱼来，免收加工费。'][i],opts);showSample(id)
}
function vendingMenu(){
 talk('热饮贩卖机','小樽　/　每罐 120 円','玻璃上凝着一层雾。选一罐，暖暖手。',['咖啡','牛奶','绿茶'].map((n,i)=>['热'+n,()=>{
 if(save.harbor.coins<120)return notifyUser('零钱不足');
 save.harbor.coins-=120;persist();closeModal();filteredNoise(.227,.157,940);note(66,.194,.067,.166);serve(['coffee','milk','tea'][i],n,'手心终于热起来了。')
 }]).concat([['离开',closeModal]]))
}
function fireMenu(){
 talk('海上烟花','月汐旅馆前　 /　冬夜特别场','点燃引线，朝海面看。烟花会连续升空二十秒。',[['点燃引线',()=>{setHour(4);town.fireTo=elapsed+22;town.nextBurst=elapsed+2;player.yaw=PI;player.pitch=.39;stamp('海上烟花');breeze(1.19,.169,1670)},'strong'],['先不点',closeModal]])
}
function wishTree(){
 let m=['希望下一场雪，我们一起看。','我想再来一次，住得久一点。','愿海上的人都能平安回来。'];
 talk('树上的短笺','雪灯祭　 /　 星树',town.f.wish==null?'有人在枝头系了一根红绳。你也留一句话吧。':'上次留下的愿望还在。<br>「'+m[town.f.wish]+'」',m.map((s,i)=>[s,()=>{town.f.wish=i;stamp('星树心愿');persist();closeModal();town.flurry(-7,2.04,-12.65);notifyUser('心愿被系在了树枝上。')}]).concat([['等下再来',closeModal]]))
}
function fishPage(){
 let f=town.f;
 panel('bag','南港渔获','海钓　 /　 共 '+f.fishCount+' 条','背包里还有 '+(f.stock||0)+' 条鲜鱼。夜市的炭火小屋可以免费帮你烤鱼。',[
 ['前往钓点',()=>guideTo(-5.2,-29.65,'栈桥钓点')],['去炭火小屋',()=>guideTo(17.23,-20.65,'炭火小屋')],['返回札记',passbook],['收起',closeModal]],
 '<dl>'+catches.map(([name],i)=>'<dt>'+name+'</dt><dd>'+(f.fish[i]?'最长 '+f.fish[i]+' cm':'还没钓到')+'</dd>').join('')+'</dl>')
}
function photoStamp(source){
 let t=town,f=t.f;if(t.room>=0&&!t.event)return false;
 let target=null,score=.922;
 for(let [i,[name,x,y,z]] of scenesToKeep.entries()){
 let delta=v(x,y,z).sub(camera.position),d=delta.length(),c=delta.clone().normalize().dot(camera.getWorldDirection(new T.Vector3()));
 let cp=v(x,y,z).project(camera);
 if(c>score&&abs(cp.x)<.627&&abs(cp.y)<.714&&d<(i===0?37:i===3?19:44)&&cp.z<1){
 let area=new T.Raycaster(camera.position.clone(),delta.normalize(),.38,d-(i===0?3.3:i===3?1.62:2.4));
 let obstacle=area.intersectObject(t.staticTown,false).length;
 if(obstacle>0)continue;target=i;score=c
 }}
 if(target==null)return false;
 let canvas=document.createElement('canvas');canvas.width=490;canvas.height=round(490*source.height/source.width);
 canvas.getContext('2d').drawImage(source,0,0,canvas.width,canvas.height);
 let fresh=!f.photos[target];
 f.photos[target]=canvas.toDataURL('image/jpeg',.83);
 if(fresh){save.harbor.coins+=480;ting(1)}
 if(Object.keys(f.photos).length===4)stamp('冬日相册');
 persist();notifyUser('相册 · '+scenesToKeep[target][0]+(fresh?'　＋480 円':''),2760);return true
}
function photoPage(){
 let f=town.f;
 panel('bag','冬日相册','四个取景地　 /　 '+Object.keys(f.photos).length+' 枚','靠近取景地，瞄准目标按 P。原图保存到设备，相册里留下一枚缩印。再次拍摄会更新缩印。',[
 ['相册线索',()=>panel('bag','取景线索','冬日相册','', [['回相册',photoPage],['收起',closeModal]],'<dl>'+scenesToKeep.map(([name,,,,,,s])=>'<dt>'+name+'</dt><dd>'+s+'</dd>').join('')+'</dl>')],
 ['返回札记',passbook]],'<div id="prints">'+scenesToKeep.map(([name],i)=>'<button data-print="'+i+'">'+(f.photos[i]?'<img alt="'+name+'" src="'+f.photos[i]+'">':'<b>＋</b>')+'<span>'+name+(f.photos[i]?'　✓':'　指路')+'</span></button>').join('')+'</div>');
 $$('#prints button').forEach((b,i)=>b.onclick=()=>{
 let [name,,,,x,z,s]=scenesToKeep[i];
 if(!f.photos[i]){guideTo(x,z,name);notifyUser(s,3800)}
 else panel('bag',name,'冬日相册',null,[['重新取景',()=>guideTo(x,z,name)],['回到相册',photoPage]],'<img class="enlarge" src="'+f.photos[i]+'">')
 })
}
function passbook(){
 if(town.kyo)return kyotoBook();
 let t=town,f=t.f;
 let tasks=[
 ['南港海钓','栈桥尽头借竿，等浮标下沉。',-5.16,-29.83],
 ['自己的晚餐','把渔获带给夜市的岩叔。',17.21,-20.63],
 ['灯塔夜航','坐完一圈游船，留心海上鸟居。',-2.84,-26.26],
 ['足汤','在旅馆门外的木池边泡脚。',-9.15,-10.39],
 ['月汐留宿','进旅馆喝杯茶，或者小睡一会儿。',-11.98,-15.64],
 ['海上烟花','海堤上有一箱烟花，等你点燃。',-10,-21.05],
 ['手吹玻璃灯','去玻璃铺的柜台，选一色玻璃。',-3.04,14.4],
 ['星钟乐师','在八音盒堂试弹五个音。',-3.04,34],
 ['夜市尝鲜','尝遍三家屋台的招牌小吃。',17.06,-15.9],
 ['星树心愿','在旅馆外的雪松上留个心愿。',-5.62,-12.63]
 ];
 let done=tasks.filter(a=>f.flags.includes(a[0])).length;
 let opts=[['散步图',townMap],['冬日相册　'+Object.keys(f.photos).length+' / 4',photoPage],['渔获记录　'+f.fishCount,fishPage],['时辰与天气',skyMenu],['旅行袋',townBag],['继续逛逛',closeModal]];
 if(f.lantern!=null)opts.push([f.lit?'收好玻璃灯':'提起玻璃灯',()=>{closeModal();carryLight()}]);
 panel('passport','雪灯祭札记','OTARU　 /　 冬の散歩　　'+done+' / 10','点选一行，让路标带你去。顺序由你决定。',opts,
 '<div class="stampRows">'+tasks.map(([n,s],i)=>'<button class="'+(f.flags.includes(n)?'sealedF':'')+'"><i>'+(f.flags.includes(n)?'印':String(i+1).padStart(2,'0'))+'</i><span>'+n+'<small>'+s+'</small></span></button>').join('')+'</div>');
 $$('.stampRows button').forEach((b,i)=>b.onclick=()=>{let [n,s,x,z]=tasks[i];guideTo(x,z,n)})
}
$('#festivalBook').onclick=passbook;
function townMap(){
 if(town.kyo)return kyotoMap();
 let h=save.harbor,points=shops.map((q,i)=>[q.x+q.s*.57,q.z,q.name,h.seen.includes(i)]).concat([[-18.1,16.5,'小樽站'],[-1.5,40.78,'钟楼邮筒'],[-15,31.32,'雪灯小径'],[16.91,-15.89,'渔火夜市'],[-4,-27,'南港栈桥'],[-10,-21.05,'海上烟花'],[-5.62,-12.63,'星树']]);
 let ux=x=>219+x*8.47,uy=z=>371-z*7.28;
 let svg='<svg viewBox="0 0 470 630" role="img" aria-label="小樽散步图"><rect width="470" height="630" fill="#ecdfc4"/><path d="M246 0H331V540H470V630H0V540H246Z" fill="#78a8b3"/><path d="M161 538V597H210V538" fill="#ac835b"/>';
 for(let z of bridges)svg+='<rect x="241" y="'+(uy(z)-13)+'" width="95" height="26" fill="'+(z===20?'#b84e33':'#b58b56')+'"/><text x="288" y="'+(uy(z)+5)+'" fill="white">'+(z===20?'朱桥':z===0?'浅草桥':z<0?'灯笼桥':'雪灯桥')+'</text>';
 for(let [x,z,n,seen] of points){
 let X=ux(x)+(x>-4&&x<-2?-32:x>19?32:n==='月汐旅馆'?-32:n==='雪灯小径'?-22:n==='南港栈桥'?-64:n==='海上烟花'?-38:0),Y=uy(z);
 svg+='<g data-point="'+n+'"><rect x="'+(X-38)+'" y="'+(Y-20)+'" width="76" height="40" rx="3" fill="'+(seen?'#367064':'#804b32')+'"/><text x="'+X+'" y="'+(Y+5)+'" font-size="'+(n.length>5?11.5:14)+'" fill="#fff3d3">'+n+'</text></g>'
 }
 svg+='<text x="396" y="37" fill="#2a4054">↑ 北</text><text x="287" y="157" fill="#32576e">运 河</text><text x="318" y="592" fill="#e8f7f8">南　港</text>';
 if(town.aim){
 let route=[[player.x,player.z],...walkingRoute(town.aim.x,town.aim.z)];
 svg+='<polyline points="'+route.map(([x,z])=>ux(x)+','+uy(z)).join(' ')+'" fill="none" stroke="#184e89" stroke-width="3" stroke-dasharray="4 3"/>'
 }
 for(let a of [...town.walkers,town.cat])svg+='<circle cx="'+ux(a.x)+'" cy="'+uy(a.z)+'" r="'+(a.id===0||a.cat?5:3)+'" fill="'+(a.cat?'#ff9d1c':a.id===0?'#c03925':'#ac8060')+'"/>';
 svg+='<g transform="translate('+ux(player.x)+' '+uy(player.z)+') rotate('+player.yaw*180/PI+')"><circle r="13" fill="white" opacity=".9"/><path d="M0 -12L8 8L0 4L-8 8Z" fill="#2252bc"/></g></svg>';
 let buttons=points.map(([x,z,name,seen])=>[name+(seen?'　✓':''),()=>guideTo(x,z,name)]);
 buttons.push([town.aim?'清除标记':'继续漫游',()=>{town.aim=null;closeModal()}],['雪灯祭札记',passbook]);
 panel('atlas','小樽散步图','OTARU　 /　 从钟楼到南港','蓝箭头是你，红点是凛，橙点是三花。选择目的地开始指路。',buttons,'<div class="atlasArt">'+svg+'</div>');
 $$('#townPage [data-point]').forEach((g,i)=>g.onclick=()=>buttons[i][1]())
}
$('#atlas').onclick=townMap;
$('#bag').onclick=townBag;

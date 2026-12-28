const pw=require('playwright'),path=require('path'),{pathToFileURL}=require('url');
const url=pathToFileURL(path.resolve('../outputs/雪渡-小樽漫游.html')).href;
async function setup(size={width:1380,height:780}){
const browser=await pw.chromium.launch({channel:'chrome',headless:true,args:['--disable-features=CalculateNativeWinOcclusion']});
const page=await browser.newPage({viewport:size,acceptDownloads:true});page.setDefaultTimeout(16000);
await page.addInitScript(require('./virtualLock.cjs'));
page.on('console',m=>{if(m.type()!=='warning'||m.text().includes('GL'))console.log(m.type(),m.text().slice(0,1000))});
page.on('pageerror',e=>console.log('ERROR',e.message,e.stack.slice(0,300)));
await page.goto(url);await page.waitForTimeout(950);return {browser,page}}
module.exports={setup};
if(require.main===module)(async()=>{const {browser,page:p}=await setup();try{
await p.screenshot({path:'title.png'});await p.click('#start');await p.waitForTimeout(1650);
console.log(await p.evaluate(()=>[playing,document.querySelector('#info').innerText,renderer?.info.render.calls,window.innerWidth,elapsed]));await p.screenshot({path:'day0.png'});
await p.keyboard.press('Space');await p.waitForTimeout(3850);console.log(await p.evaluate(()=>[elapsed,player]));await p.screenshot({path:'testwalk.png'});
await p.waitForTimeout(2800);await p.screenshot({path:'puzzle0.png'});
}finally{await browser.close()}})()

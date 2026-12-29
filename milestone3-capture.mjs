import { chromium } from 'playwright';
import { preview } from 'vite';
import { mkdirSync,writeFileSync } from 'node:fs';
const server=await preview({preview:{port:4291}});
const browser=await chromium.launch({executablePath:process.env.BROWSER_PATH||undefined,args:['--no-sandbox','--disable-dev-shm-usage']});
const baseURL=server.resolvedUrls.local[0],out=process.env.CAPTURE_DIR||'/tmp/museum-captures';
mkdirSync(out+'/frames',{recursive:true});
try{
 const ctx=await browser.newContext({baseURL,viewport:{width:1440,height:900},deviceScaleFactor:1});
 const p=await ctx.newPage();
 await p.addInitScript(()=>{
  localStorage.setItem('museum-entrance-v1','visited');
  window.metrics={lcp:0,cls:0,events:[],shifts:[]};
  new PerformanceObserver(l=>{for(const e of l.getEntries())window.metrics.lcp=e.startTime;}).observe({type:'largest-contentful-paint',buffered:true});
  new PerformanceObserver(l=>{for(const e of l.getEntries())if(!e.hadRecentInput){window.metrics.cls+=e.value;window.metrics.shifts.push({value:e.value,t:e.startTime,nodes:e.sources.map(s=>s.node?.className||s.node?.nodeName)})};}).observe({type:'layout-shift',buffered:true});
  new PerformanceObserver(l=>{for(const e of l.getEntries())if(e.interactionId)window.metrics.events.push(e.duration);}).observe({type:'event',buffered:true,durationThreshold:16});
 });
 const cdp=await ctx.newCDPSession(p);
 await cdp.send('Network.enable');
 await cdp.send('Network.emulateNetworkConditions',{offline:false,latency:40,downloadThroughput:10*1024*1024/8,uploadThroughput:3*1024*1024/8});
 await p.goto('/');await p.waitForTimeout(2200);
 const seek=async(q)=>{await p.evaluate(q=>{const t=document.querySelector('.museum-tour'),s=t.querySelector('.museum-stage');scrollTo(0,scrollY+t.getBoundingClientRect().top+q*(t.offsetHeight-s.offsetHeight));},q);await p.waitForFunction(q=>Math.abs(+document.querySelector('.museum-tour').dataset.progress-q)<.003,q);};
 await seek(1/7);await seek(.5/7);if(await p.locator('.museum-tour').getAttribute('data-transition')!=='doorway')throw Error('Doorway transition not active');
 if(await p.locator('.museum-pier').isHidden())throw Error('Occlusion missing');
 await seek(0);await p.locator('[data-tour-stop]').nth(2).click();await p.waitForFunction(()=>document.querySelector('.museum-tour').dataset.scene==='2');await p.waitForTimeout(300);
 const metrics=await p.evaluate(()=>({...window.metrics,fcp:performance.getEntriesByName('first-contentful-paint')[0]?.startTime,transfer:performance.getEntriesByType('resource').reduce((sum,e)=>sum+e.transferSize,0)}));
 console.log('Lab metrics: 1440x900 Chromium; 10 Mbps down / 3 Mbps up / 40 ms artificial latency, no CPU throttle',metrics);
 writeFileSync(out+'/metrics.json',JSON.stringify(metrics,null,2));
 await cdp.send('Network.emulateNetworkConditions',{offline:false,latency:0,downloadThroughput:-1,uploadThroughput:-1});
 await seek(0);
 for(let i=0;i<=112&&!process.env.METRICS_ONLY;i++){await seek(i/112);await p.screenshot({path:out+'/frames/'+String(i).padStart(3,'0')+'.jpg',type:'jpeg',quality:85});}
 await ctx.close();
} finally{await browser.close();await server.close();}

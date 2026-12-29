import { chromium } from 'playwright';
import { preview } from 'vite';
import assert from 'node:assert/strict';
import { mkdirSync,statSync } from 'node:fs';
import AxeBuilder from '@axe-core/playwright';
const server=await preview({preview:{port:4290}});
const browser=await chromium.launch({channel:process.env.BROWSER_PATH||process.env.CI?undefined:'chrome',executablePath:process.env.BROWSER_PATH||undefined,args:process.env.BROWSER_PATH?['--no-sandbox','--disable-dev-shm-usage']:undefined});
const baseURL=server.resolvedUrls.local[0],out=process.env.CAPTURE_DIR||'/tmp/museum-captures';mkdirSync(out,{recursive:true});
const names=['entrance','corridor','repobrain','api-gateway','signal-check','razorrecon','distributed-crawler','atlas-os'];
const assets=names.map(n=>statSync(`public/museum/${n}${["signal-check","distributed-crawler","atlas-os"].includes(n)?"-refined":""}.webp`).size);
assert(assets.reduce((s,n)=>s+n,0)<2_500_000,'photo budget');console.log('Photo payload bytes',assets,assets.reduce((a,b)=>a+b,0));
try{
 for(const [width,height,motion] of [[1440,900,'no-preference'],[390,844,'no-preference'],[820,900,'reduce'],[320,700,'no-preference']]){
  const ctx=await browser.newContext({baseURL,viewport:{width,height},reducedMotion:motion});const p=await ctx.newPage();const errors=[];p.on('pageerror',e=>errors.push(e.message));
  await p.addInitScript(()=>localStorage.setItem('museum-entrance-v1','visited'));await p.goto('/');await p.evaluate(()=>document.fonts.ready);
  assert(await p.locator('.museum-direct a[href="/resume"]').isVisible());assert(await p.locator('.museum-direct a[href="/recruiter"]').isVisible());
  const axe=async()=>{const r=await new AxeBuilder({page:p}).include('.museum-tour').withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']).analyze();assert.deepEqual(r.violations.map(({id,nodes})=>({id,targets:nodes.map(n=>n.target)})),[]);};
  if(width===1440){
   await p.waitForFunction(()=>document.querySelector('.museum-tour')?.classList.contains('immersive'));
   await p.locator('.museum-plate[data-plate="0"] img').evaluate(x=>x.decode());
   const initial=await p.evaluate(()=>({photoBytes:performance.getEntriesByType('resource').filter(x=>x.name.includes('/museum/')&&x.name.endsWith('.webp')).reduce((s,x)=>s+x.transferSize,0),paint:performance.getEntriesByType('paint').map(x=>[x.name,Math.round(x.startTime)])}));console.log('initial',initial);
   const seek=async(i)=>{const progress=i/(names.length-1);await p.evaluate(q=>{const t=document.querySelector('.museum-tour'),s=t.querySelector('.museum-stage');scrollTo(0,scrollY+t.getBoundingClientRect().top+q*(t.offsetHeight-s.offsetHeight))},progress);await p.waitForFunction(([q,j])=>Math.abs(+document.querySelector('.museum-tour').dataset.progress-q)<.006&&+document.querySelector('.museum-tour').dataset.scene===j,[progress,i]);};
   for(let i=0;i<names.length;i++){
    await seek(i);const plate=p.locator(`[data-plate="${i}"]`);assert.equal(await plate.evaluate(x=>getComputedStyle(x).visibility),'visible');
    await plate.locator('img').first().evaluate(x=>x.decode());
    if(i>=2){const scope=p.locator(`[data-exhibit="${names[i]}"]`);assert(await scope.isVisible());assert.equal(await scope.locator('a').count(),5);assert(await scope.locator(`a[href="/projects/${names[i]}"]`).isVisible());assert.equal(await scope.locator('a').last().innerText(),'Inspect artwork');await plate.locator('.museum-shot').evaluate(x=>x.decode());}
    await p.screenshot({path:`${out}/${names[i]}.png`});
   }
   await axe();await seek(3);await seek(0);await axe();
   await p.locator('.museum-controls a[href="#museum-atlas-os"]').focus();await p.keyboard.press('Enter');await p.waitForFunction(()=>document.querySelector('.museum-tour').dataset.scene==='7');
   const info=await p.evaluate(()=>({photoBytes:performance.getEntriesByType('resource').filter(x=>x.name.includes('/museum/')&&x.name.endsWith('.webp')).reduce((s,x)=>s+x.transferSize,0),paint:performance.getEntriesByType('paint').map(x=>[x.name,Math.round(x.startTime)]),duration:Math.round(performance.getEntriesByType('navigation')[0].loadEventEnd)}));console.log('desktop',info);
   await p.emulateMedia({reducedMotion:'reduce'});await p.waitForFunction(()=>!document.querySelector('.museum-tour').classList.contains('immersive'));assert(await p.locator('.museum-fallback').isVisible());
  }else{
   assert.equal(await p.locator('.museum-tour.immersive').count(),0);assert(await p.locator('.museum-fallback').isVisible());assert.equal(await p.locator('.museum-fallback figure').count(),7);
   assert.equal(await p.locator('.museum-fallback a[href^="/projects/"]:not([href$="#artwork"])').count(),6);
   await p.screenshot({path:`${out}/fallback-${width}.png`});await p.locator('.museum-fallback figure').last().scrollIntoViewIfNeeded();await p.screenshot({path:`${out}/exhibit-${width}.png`});
  }
  assert.equal(await p.locator('h1').count(),1);assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));assert.deepEqual(errors,[]);await axe();await ctx.close();
 }
 const ctx=await browser.newContext({baseURL,javaScriptEnabled:false});const p=await ctx.newPage();await p.goto('/');assert(await p.locator('.museum-fallback').isVisible());assert.equal(await p.locator('.museum-fallback a[href^="/projects/"]:not([href$="#artwork"])').count(),6);await ctx.close();
 const save=await browser.newContext({baseURL,viewport:{width:1440,height:900}});const sp=await save.newPage();await sp.addInitScript(()=>{Object.defineProperty(navigator,'connection',{value:{saveData:true,addEventListener(){}}});localStorage.setItem('museum-entrance-v1','visited');});await sp.goto('/');assert.equal(await sp.locator('.museum-tour.immersive').count(),0);assert(await sp.locator('.museum-fallback').isVisible());await save.close();
 const catalogue=await browser.newContext({baseURL,viewport:{width:1440,height:900}});const cp=await catalogue.newPage();
 for(const slug of names.slice(2)){
  await cp.goto('/projects/'+slug); await cp.evaluate(()=>document.fonts.ready);
  await cp.screenshot({path:`${out}/case-${slug}.png`});
  await cp.locator('#artwork').scrollIntoViewIfNeeded();
  const button=cp.locator('[data-select-edge]').first();await button.focus();await cp.keyboard.press('Enter');
  assert.equal(await button.getAttribute('aria-pressed'),'true');assert.equal(await cp.locator('.selected-edge').count(),1);
  await cp.keyboard.press('Enter');assert.equal(await cp.locator('.selected-edge').count(),0);
  await cp.screenshot({path:`${out}/artwork-${slug}.png`});
  const audit=await new AxeBuilder({page:cp}).include('#artwork').withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']).analyze();
  assert.deepEqual(audit.violations.map(v=>v.id),[]);
  assert(await cp.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
 }
 await catalogue.close();
 console.log('All six gallery and catalogue accessibility checks passed');
}finally{await browser.close();await server.close();}

import { chromium } from 'playwright';
import { preview } from 'vite';
import assert from 'node:assert/strict';
import { mkdirSync, statSync } from 'node:fs';
import AxeBuilder from '@axe-core/playwright';
const server=await preview({preview:{port:4290}});
const browser=await chromium.launch({channel:process.env.BROWSER_PATH||process.env.CI?undefined:'chrome',executablePath:process.env.BROWSER_PATH||undefined,args:process.env.BROWSER_PATH?['--no-sandbox','--disable-dev-shm-usage']:undefined});
const baseURL=server.resolvedUrls.local[0];
const out=process.env.CAPTURE_DIR||'/tmp/museum-captures';mkdirSync(out,{recursive:true});
const assets=['entrance','corridor','repobrain'].map(n=>statSync(`public/museum/${n}.webp`).size);
assert(assets.reduce((s,n)=>s+n,0)<1_300_000,'photo budget');
console.log('Photo payload bytes',assets);
try{
 for(const [width,height,motion] of [[1440,900,'no-preference'],[390,844,'no-preference'],[820,900,'reduce'],[320,700,'no-preference']]){
  const ctx=await browser.newContext({baseURL,viewport:{width,height},reducedMotion:motion});const p=await ctx.newPage();const errors=[];p.on('pageerror',e=>errors.push(e.message));
  await p.addInitScript(()=>localStorage.setItem('museum-entrance-v1','visited'));await p.goto('/');await p.evaluate(()=>document.fonts.ready);
  await p.locator('.museum-plate[data-plate="0"] img').waitFor({state:'visible'});
  assert(await p.locator('.museum-direct a[href="/resume"]').isVisible());assert(await p.locator('.museum-direct a[href="/recruiter"]').isVisible());
  if(width===1440){
   await p.waitForFunction(()=>document.querySelector('.museum-tour')?.classList.contains('immersive'));
   const seek=async(progress)=>{await p.evaluate(q=>{const t=document.querySelector('.museum-tour');const s=t.querySelector('.museum-stage');scrollTo(0,scrollY+t.getBoundingClientRect().top+q*(t.offsetHeight-s.offsetHeight))},progress);await p.waitForFunction(q=>Math.abs(+document.querySelector('.museum-tour').dataset.progress-q)<.006,progress);return +await p.locator('.museum-tour').getAttribute('data-progress')};
   await p.evaluate(async()=>await Promise.all([...document.querySelectorAll('.museum-screen img')].map(x=>x.decode())));
   for(const [q,name] of [[0,'entrance'],[.5,'corridor'],[1,'repobrain']]){assert(Math.abs(await seek(q)-q)<.008);await p.screenshot({path:`${out}/${name}.png`});}
   assert(await p.locator('.museum-exhibit-links a[href="/projects/repobrain"]').isVisible());
   assert.equal(await p.locator('.museum-exhibit-links a[href="https://omikagupta.github.io/RepoBrain/"]').count(),1);
   assert(await seek(.25)<.26);assert.equal(await p.locator('.museum-tour').getAttribute('data-scene'),'0');
   await seek(.5);const a=await p.locator('[data-plate="1"]').evaluate(e=>getComputedStyle(e).opacity);assert(+a>.99);
   const info=await p.evaluate(()=>({photoBytes:performance.getEntriesByType('resource').filter(x=>x.name.includes('/museum/')&&x.name.endsWith('.webp')).reduce((s,x)=>s+x.transferSize,0),paint:performance.getEntriesByType('paint').map(x=>[x.name,Math.round(x.startTime)]),duration:Math.round(performance.getEntriesByType('navigation')[0].loadEventEnd)}));console.log('desktop',info);
   await p.emulateMedia({reducedMotion:'reduce'});await p.waitForFunction(()=>!document.querySelector('.museum-tour').classList.contains('immersive'));assert(await p.locator('.museum-fallback').isVisible());
  }else{
   assert.equal(await p.locator('.museum-tour.immersive').count(),0);assert(await p.locator('.museum-fallback').isVisible());await p.screenshot({path:`${out}/fallback-${width}.png`});await p.locator('.museum-fallback figure').last().scrollIntoViewIfNeeded();await p.screenshot({path:`${out}/exhibit-${width}.png`});
  }
  assert.equal(await p.locator('h1').count(),1);assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));assert.deepEqual(errors,[]);
  const axe=await new AxeBuilder({page:p}).include('.museum-tour').withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa']).analyze();
  assert.deepEqual(axe.violations.map(({id,nodes})=>({id,targets:nodes.map(n=>n.target)})),[]);
  await ctx.close();
 }
 const ctx=await browser.newContext({baseURL,javaScriptEnabled:false}); const p=await ctx.newPage();await p.goto('/');assert(await p.locator('.museum-fallback').isVisible());assert(await p.locator('.museum-fallback a[href="/projects/repobrain"]').isVisible());await ctx.close();console.log('Museum tour checks passed');
}finally{await browser.close();await server.close();}

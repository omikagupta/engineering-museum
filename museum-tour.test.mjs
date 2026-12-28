import { chromium } from 'playwright';
import { preview } from 'vite';
import assert from 'node:assert/strict';
import { mkdirSync } from 'node:fs';
const server=await preview({preview:{port:4290}});
const browser=await chromium.launch({channel:process.env.BROWSER_PATH||process.env.CI?undefined:'chrome',executablePath:process.env.BROWSER_PATH||undefined,args:process.env.BROWSER_PATH?['--no-sandbox','--disable-dev-shm-usage']:undefined});
const baseURL=server.resolvedUrls.local[0];
const out=process.env.CAPTURE_DIR||'/tmp/museum-captures';mkdirSync(out,{recursive:true});
try{
 for(const [width,height,motion] of [[1440,900,'no-preference'],[390,844,'no-preference'],[820,900,'reduce']]){
  const ctx=await browser.newContext({baseURL,viewport:{width,height},reducedMotion:motion});const p=await ctx.newPage();const errors=[];p.on('pageerror',e=>errors.push(e.message));
  await p.addInitScript(()=>localStorage.setItem('museum-entrance-v1','visited'));await p.goto('/');await p.evaluate(()=>document.fonts.ready);
  await p.locator('.museum-poster').waitFor({state:'visible'});
  assert(await p.locator('.museum-direct a[href="/resume"]').isVisible());assert(await p.locator('.museum-direct a[href="/recruiter"]').isVisible());
  if(width===1440){
   await p.waitForFunction(()=>document.querySelector('.museum-tour')?.classList.contains('film-ready'),{},{timeout:20000});
   const seek=async(progress)=>{await p.evaluate(q=>{const t=document.querySelector('.museum-tour');const s=t.querySelector('.museum-stage');scrollTo(0,scrollY+t.getBoundingClientRect().top+q*(t.offsetHeight-s.offsetHeight))},progress);await p.waitForTimeout(450);return +await p.locator('.museum-tour').getAttribute('data-progress')};
   for(const [q,name] of [[0,'entrance'],[.48,'corridor'],[1,'repobrain']]){assert(Math.abs(await seek(q)-q)<.03);await p.screenshot({path:`${out}/${name}.png`});}
   assert(await seek(.25)<.3);assert.equal(await p.locator('.museum-tour').getAttribute('data-scene'),'1');
   const info=await p.evaluate(()=>({videoBytes:performance.getEntriesByType('resource').filter(x=>x.name.includes('walkthrough.')).reduce((s,x)=>s+x.transferSize,0),duration:document.querySelector('.museum-film').duration,posterBytes:performance.getEntriesByType('resource').filter(x=>x.name.endsWith('entrance.webp')).reduce((s,x)=>s+x.transferSize,0)}));console.log('desktop',info);
  }else{
   assert.equal(await p.locator('.museum-tour.immersive').count(),0);assert(await p.locator('.museum-fallback').isVisible());assert.equal(await p.locator('.museum-film').getAttribute('src'),null);await p.screenshot({path:`${out}/fallback-${width}.png`});await p.locator('.museum-fallback figure').last().scrollIntoViewIfNeeded();await p.screenshot({path:`${out}/exhibit-${width}.png`});
  }
  assert.equal(await p.locator('h1').count(),1);assert.deepEqual(errors,[]);await ctx.close();
 }
 const ctx=await browser.newContext({baseURL,javaScriptEnabled:false}); const p=await ctx.newPage();await p.goto('/');assert(await p.locator('.museum-fallback').isVisible());assert(await p.locator('.museum-fallback a[href="/projects/repobrain"]').isVisible());await ctx.close();console.log('Museum tour checks passed');
}finally{await browser.close();await server.close();}

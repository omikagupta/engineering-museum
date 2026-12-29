import { chromium,firefox,webkit } from 'playwright';
import {preview} from 'vite';
import {mkdirSync,writeFileSync,readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import AxeBuilder from '@axe-core/playwright';
const config=JSON.parse(readFileSync('vercel.json','utf8'));
const headers=Object.fromEntries(config.headers[0].headers.map(h=>[h.key,h.value]));
const server=await preview({preview:{port:4295,headers}});
const baseURL=server.resolvedUrls.local[0];
const output=process.env.CAPTURE_DIR||'/tmp/museum-final';mkdirSync(output,{recursive:true});
const slugs=['repobrain','api-gateway','signal-check','razorrecon','distributed-crawler','atlas-os'];
const results=[];
for (const [name,engine] of [['Chromium',chromium],['Firefox',firefox],['WebKit',webkit]]){
 let browser;
 try{
  browser=await engine.launch(name==='Chromium'&&process.env.BROWSER_PATH?{executablePath:process.env.BROWSER_PATH,args:['--no-sandbox','--disable-dev-shm-usage']}:{});
 }catch(e){results.push({engine:name,status:'unavailable',reason:e.message.slice(0,1000)});continue;}
 try{
  const ctx=await browser.newContext({baseURL,viewport:{width:1440,height:900}});const p=await ctx.newPage(),errors=[];
  p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error'&&/Content Security Policy|Refused to/i.test(m.text()))errors.push(m.text())});
  const r=await p.goto('/');assert.equal(r.status(),200);assert.match(r.headers()['content-security-policy'],/frame-ancestors 'none'/);
  assert.equal(await p.locator('dialog[open]').count(),0);await p.waitForFunction(()=>document.querySelector('.museum-tour').classList.contains('immersive'));
  const seek=async(i)=>{await p.evaluate(i=>{const t=document.querySelector('.museum-tour'),s=t.querySelector('.museum-stage');scrollTo(0,scrollY+t.getBoundingClientRect().top+i/7*(t.offsetHeight-s.offsetHeight));},i);await p.waitForFunction(q=>Math.abs(+document.querySelector('.museum-tour').dataset.progress-q)<.006,i/7);};
  for(let i=0;i<=7;i++)await seek(i);
  for(let i=7;i>=0;i--)await seek(i);
  await p.goto('/#museum-atlas-os');await p.locator('.museum-fallback').waitFor({state:'visible'});assert(await p.locator('.museum-fallback').isVisible());assert(await p.locator('#museum-atlas-os').isVisible());
  await p.goto('/recruiter');for(const s of slugs)assert(await p.locator('main a[href="/projects/'+s+'"]').first().isVisible());
  assert.equal(await p.locator('main a[download][href="/omika-gupta.pdf"]').count(),1);
  assert.equal((await p.request.get('/omika-gupta.pdf')).status(),200);
  if(name==='Chromium'){await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:output+'/recruiter-desktop.png',fullPage:true});}
  for(const s of slugs){await p.goto('/projects/'+s+'#artwork');await p.locator('[data-select-edge]').first().focus();await p.keyboard.press('Enter');assert.equal(await p.locator('.selected-edge').count(),1);assert(await p.locator('link[rel=canonical]').getAttribute('href'));assert.equal(await p.locator('script[type="application/ld+json"]').count(),1);}
  assert.deepEqual(errors,[]);await ctx.close();
  for(const [width,height] of [[390,844],[412,915]]){
   const c=await browser.newContext({baseURL,viewport:{width,height},hasTouch:true,reducedMotion:'reduce'});const t=await c.newPage();await t.goto('/');assert(await t.locator('.museum-fallback').isVisible());assert(await t.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
   await t.goto('/recruiter');assert(await t.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));if(name==='Chromium'){await t.screenshot({path:output+'/recruiter-'+width+'.png',fullPage:true})}await c.close();
  }
  const nojs=await browser.newContext({baseURL,javaScriptEnabled:false});const np=await nojs.newPage();await np.goto('/');assert(await np.locator('.museum-fallback').isVisible());for(const s of slugs)assert(await np.locator('#museum-'+s+' a[href="/projects/'+s+'"]').isVisible());await nojs.close();
  results.push({engine:name,version:browser.version(),status:'pass',checks:'forward/reverse tour, deep link, resume PDF, six case study keyboard interactions, recruiter, 390/412 mobile, no JS'});
 }catch(e){results.push({engine:name,status:'fail',reason:e.message});}finally{await browser.close();}
}
writeFileSync(output+'/cross-browser.json',JSON.stringify(results,null,2));console.log(results);await server.close();
if(results.some(r=>r.status==='fail'))process.exitCode=1;

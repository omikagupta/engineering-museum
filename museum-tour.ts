// A scroll-sampled image-based camera. The opaque architectural pier masks
// the hand-off between photographs; no two unrelated rooms are alpha-blended.
const tour=document.querySelector<HTMLElement>('.museum-tour');
if(tour){
 const stage=tour.querySelector<HTMLElement>('.museum-stage')!;
 const plates=[...tour.querySelectorAll<HTMLElement>('.museum-screen .museum-plate')];
 const photos=plates.map(p=>p.querySelector<HTMLElement>('.museum-photo')!);
 const pier=tour.querySelector<HTMLElement>('.museum-pier')!;
 const panels=[...tour.querySelectorAll<HTMLElement>('[data-exhibit]')];
 const links=[...tour.querySelectorAll<HTMLAnchorElement>('[data-tour-stop]')];
 const label=tour.querySelector<HTMLElement>('[data-tour-label]')!;
 const line=tour.querySelector<HTMLElement>('.museum-position-line i')!;
 const toggle=tour.querySelector<HTMLButtonElement>('[data-static-toggle]')!;
 const motion=matchMedia('(prefers-reduced-motion: reduce)'),narrow=matchMedia('(max-width: 760px)');
 const connection=(navigator as Navigator & {connection?: EventTarget & {saveData?:boolean}}).connection;
 const clamp=(n:number)=>Math.min(1,Math.max(0,n));
 const smooth=(n:number)=>{const x=clamp(n);return x*x*(3-2*x)};
 const range=()=>Math.max(1,tour.offsetHeight-stage.offsetHeight);
 const ready=new Set<number>([0]),requested=new Set<number>([0]);
 let active=false,manualStatic=location.hash.startsWith("#museum-")&&location.hash!=="#museum-tour",raf=0,position=0,target=0,previous=0,scene=-1;
 function preload(i:number){if(i<0||i>=plates.length||requested.has(i))return;requested.add(i);
  const img=photos[i].querySelector<HTMLImageElement>('img:first-child')!;
  img.src=img.dataset.src!;img.decode().then(()=>{ready.add(i);request()}).catch(()=>{requested.delete(i);if(active){manualStatic=true;configure();}});
 }
 function disable(){active=false;tour!.classList.remove('immersive');cancelAnimationFrame(raf);raf=0;previous=0;scene=-1;
   plates.forEach((p,i)=>{p.setAttribute('aria-hidden',String(i!==0));p.style.removeProperty('opacity');p.style.removeProperty('visibility');p.style.removeProperty('clip-path');photos[i].style.removeProperty('transform');});
   pier.hidden=true;panels.forEach(p=>p.hidden=true);delete tour!.dataset.progress;delete tour!.dataset.scene;delete tour!.dataset.transition;label.textContent='Entrance';links.forEach(a=>a.removeAttribute('aria-current'));line.style.transform='';
 }
 function updateTarget(){if(!active)return;target=clamp(-tour!.getBoundingClientRect().top/range());const x=target*(plates.length-1);[Math.floor(x),Math.ceil(x),Math.ceil(x)+1].forEach(preload);request();}
 function request(){if(active&&!raf)raf=requestAnimationFrame(draw);}
 function draw(now:number){
  raf=0;if(!active)return;const dt=previous?Math.min(50,now-previous):16;previous=now;
  const p=position+(target-position)*(1-Math.exp(-dt/58));
  const desired=Math.abs(target-p)<.0005?target:p;
  const f=desired*(plates.length-1),lower=Math.min(plates.length-1,Math.floor(f)),upper=Math.min(plates.length-1,lower+1),local=f-lower;
  [lower,upper,upper+1].forEach(preload);
  const crossing=lower!==upper?smooth((local-.25)/.5):0;
  if(ready.has(lower)&&(crossing===0||ready.has(upper))){
   position=desired;
   // Camera advance, a foreground occluder travelling faster than the back wall,
   // then incoming camera settles into the new room. Reverse uses the same path.
   const edge=114-128*crossing;
   const moving=crossing>0&&crossing<1;
   const showIncoming=crossing>0&&upper!==lower;
   plates.forEach((plate,i)=>{
    const visible=(i===lower&&crossing<1)||(i===upper&&showIncoming);
    plate.setAttribute("aria-hidden",String(!visible));
    plate.style.visibility=visible?'visible':'hidden';
    if(!visible){plate.classList.remove('viewing');return;}
    plate.style.opacity='1';
    plate.style.clipPath=i===upper&&showIncoming&&crossing<1?`inset(0 0 0 ${Math.max(0,Math.min(100,edge))}%)`:'none';
    if(i===lower){const drift=smooth(local/.64),zoom=i===0?.20:.09;photos[i].style.transform=`translate(-50%,-50%) scale(${1+zoom*drift}) translate(${(i===0?-4:-2)*drift}%,${.35*drift}%)`;}
    if(i===upper&&showIncoming){const settle=1-smooth((local-.35)/.65);photos[i].style.transform=`translate(-50%,-50%) scale(${1+.08*settle}) translate(${2*settle}%,0)`;}
   });
   pier.hidden=!moving;
   if(moving)pier.style.transform=`translateX(${(edge-9)/.18}%)`;
   tour!.dataset.transition=moving?'doorway':'still';
   const next=crossing>=.5?upper:lower;
   if(scene!==next){scene=next;tour!.dataset.scene=String(scene);label.textContent=plates[scene].dataset.sceneTitle!;
    links.forEach((a,i)=>i===scene?a.setAttribute('aria-current','step'):a.removeAttribute('aria-current'));
    panels.forEach(panel=>panel.hidden=panel.dataset.exhibit!==plates[scene].dataset.sceneSlug);
   }
   plates.forEach((plate,i)=>plate.classList.toggle('viewing',i===next&&!moving));
   tour!.dataset.progress=position.toFixed(4);line.style.transform=`scaleX(${position})`;
  }
  if(position!==target)request();else previous=0;
 }
 function configure(){
  const eligible=!motion.matches&&!narrow.matches&&!connection?.saveData;
  toggle.hidden=!eligible;toggle.textContent=manualStatic?'Enable camera movement':'Browse without motion';toggle.setAttribute('aria-pressed',String(manualStatic));
  const should=eligible&&!manualStatic;if(should===active)return;
  if(!should){disable();return;}active=true;tour!.classList.add('immersive');position=target=0;scene=-1;preload(1);updateTarget();}
 toggle.addEventListener('click',()=>{manualStatic=!manualStatic;configure();if(manualStatic)tour!.scrollIntoView({behavior:'instant'});});
 links.forEach(a=>a.addEventListener('click',event=>{if(!active)return;event.preventDefault();scrollTo({top:scrollY+tour!.getBoundingClientRect().top+Number(a.dataset.tourStop)*range(),behavior:'smooth'});}));
 window.addEventListener('hashchange',()=>{if(location.hash.startsWith('#museum-')&&location.hash!=='#museum-tour'){manualStatic=true;configure();document.getElementById(location.hash.slice(1))?.scrollIntoView({behavior:'instant'});}});
 window.addEventListener('scroll',updateTarget,{passive:true});window.addEventListener('resize',updateTarget,{passive:true});
 motion.addEventListener('change',configure);narrow.addEventListener('change',configure);connection?.addEventListener('change',configure);configure();document.documentElement.classList.remove('museum-pending');
}

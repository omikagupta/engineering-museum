// Scroll controls a reversible photographic path. Only the current and adjacent
// plates are visible; images are decoded near the requested scene.
const tour=document.querySelector<HTMLElement>('.museum-tour');
if(tour){
 const stage=tour.querySelector<HTMLElement>('.museum-stage')!;
 const plates=[...tour.querySelectorAll<HTMLElement>('.museum-screen .museum-plate')];
 const panels=[...tour.querySelectorAll<HTMLElement>('[data-exhibit]')];
 const links=[...tour.querySelectorAll<HTMLAnchorElement>('[data-tour-stop]')];
 const label=tour.querySelector<HTMLElement>('[data-tour-label]')!;
 const line=tour.querySelector<HTMLElement>('.museum-position-line i')!;
 const motion=matchMedia('(prefers-reduced-motion: reduce)'),narrow=matchMedia('(max-width: 760px)');
 const connection=(navigator as Navigator & {connection?:EventTarget & {saveData?:boolean}}).connection;
 const clamp=(n:number)=>Math.min(1,Math.max(0,n));
 const smooth=(n:number)=>{const x=clamp(n);return x*x*(3-2*x)};
 const range=()=>Math.max(1,tour.offsetHeight-stage.offsetHeight);
 const ready=new Set<number>([0]), requested=new Set<number>([0]);
 let active=false, raf=0, position=0,target=0,previous=0,scene=-1;
 function preload(i:number){if(i<0||i>=plates.length||requested.has(i))return;requested.add(i);
  const img=plates[i].querySelector<HTMLImageElement>('.museum-photo>img:first-child')!;
  img.src=img.dataset.src!;img.decode().then(()=>{ready.add(i);request()}).catch(()=>{requested.delete(i);if(active){disable();}});
 }
 function disable(){active=false;tour!.classList.remove('immersive');cancelAnimationFrame(raf);raf=0;previous=0;scene=-1;
   plates.forEach(p=>{p.style.removeProperty('opacity');p.style.removeProperty('visibility');p.style.removeProperty('transform')});
   panels.forEach(p=>p.hidden=true);delete tour!.dataset.progress;delete tour!.dataset.scene;label.textContent='Entrance';links.forEach(a=>a.removeAttribute('aria-current'));line.style.transform='';
 }
 function updateTarget(){if(!active)return;target=clamp(-tour!.getBoundingClientRect().top/range());const x=target*(plates.length-1);[Math.floor(x)-1,Math.floor(x),Math.ceil(x),Math.ceil(x)+1].forEach(preload);request();}
 function request(){if(active&&!raf)raf=requestAnimationFrame(draw);}
 function draw(now:number){
  raf=0;if(!active)return;const dt=previous?Math.min(50,now-previous):16;previous=now;
  const p=position+(target-position)*(1-Math.exp(-dt/66));
  const desired=Math.abs(target-p)<.0008?target:p;
  const f=desired*(plates.length-1), lower=Math.min(plates.length-1,Math.floor(f)),upper=Math.min(plates.length-1,lower+1);
  [lower,upper,upper+1].forEach(preload);
  const mix=smooth((f-lower-.31)/.38);
  if(ready.has(lower)&&(mix===0||ready.has(upper))){
   position=desired;
   plates.forEach((plate,i)=>{
    const visible=i===lower||(i===upper&&mix>0);
    plate.style.visibility=visible?'visible':'hidden';
    if(visible){
     const progress=clamp(f-i);
     // Slow inward drift while approaching a neighboring room, then dissolve.
     const zoom=i===0?.35:.13;
     const dx=i===0?-6:-2;
     plate.style.transform=`scale(${1+zoom*progress}) translate(${dx*progress}%, ${.55*progress}%)`;
     plate.style.opacity=String(i===lower?1:mix);
    }
   });
   const next=mix>=.5?upper:lower;
   if(scene!==next){scene=next;tour!.dataset.scene=String(scene);label.textContent=plates[scene].dataset.sceneTitle!;
    links.forEach((a,i)=>i===scene?a.setAttribute('aria-current','step'):a.removeAttribute('aria-current'));
    panels.forEach(panel=>panel.hidden=panel.dataset.exhibit!==plates[scene].dataset.sceneSlug);
   }
   tour!.dataset.progress=position.toFixed(4);line.style.transform=`scaleX(${position})`;
  }
  if(position!==target)request();else previous=0;
 }
 function configure(){const should=!motion.matches&&!narrow.matches&&!connection?.saveData;if(should===active)return;
  if(!should){disable();return;}active=true;tour!.classList.add('immersive');position=target=0;scene=-1;preload(1);updateTarget();}
 links.forEach(a=>a.addEventListener('click',event=>{if(!active)return;event.preventDefault();scrollTo({top:scrollY+tour!.getBoundingClientRect().top+Number(a.dataset.tourStop)*range(),behavior:'smooth'});}));
 window.addEventListener('scroll',updateTarget,{passive:true});window.addEventListener('resize',updateTarget,{passive:true});
 motion.addEventListener('change',configure);narrow.addEventListener('change',configure);connection?.addEventListener('change',configure);configure();
}

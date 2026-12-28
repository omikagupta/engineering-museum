const tour = document.querySelector<HTMLElement>('.museum-tour');
if (tour) {
 const stage = tour.querySelector<HTMLElement>('.museum-stage')!;
 const film = tour.querySelector<HTMLVideoElement>('.museum-film')!;
 const label = tour.querySelector<HTMLElement>('[data-tour-label]')!;
 const line = tour.querySelector<HTMLElement>('.museum-position-line i')!;
 const motion = matchMedia('(prefers-reduced-motion: reduce)');
 const narrow = matchMedia('(max-width: 760px)');
 let raf = 0, active = false, ready = false, last = -1;
 const maxScroll = () => Math.max(1, tour.offsetHeight - stage.offsetHeight);
 const elements = [...tour.querySelectorAll<HTMLAnchorElement>('[data-tour-stop]')];
 function update() {
  raf = 0;
  if (!active) return;
  const p = Math.min(1, Math.max(0, -tour!.getBoundingClientRect().top / maxScroll()));
  const chapter = p < .24 ? 0 : p < .82 ? 1 : 2;
  tour!.dataset.scene = String(chapter); tour!.dataset.progress = p.toFixed(4);
  tour!.dataset.still = p < .006 ? 'entrance' : p > .994 ? 'repobrain' : Math.abs(p-29/59)<.008 ? 'corridor' : ''; 
  label.textContent = ['Entrance', 'Corridor', 'RepoBrain V2'][chapter];
  line.style.transform = `scaleX(${p})`;
  elements.forEach((a,i)=> i === chapter ? a.setAttribute('aria-current','step') : a.removeAttribute('aria-current'));
  if (ready && Number.isFinite(film.duration) && film.duration > 0) {
   const frame = Math.min(59, Math.round(p * 59));
   if (frame !== last) { last=frame; film.currentTime=Math.min(film.duration-.001,frame/24); }
  }
 }
 function schedule() {if (!raf) raf=requestAnimationFrame(update);}
 function disable() {active=false; ready=false; tour!.classList.remove('immersive','film-ready'); film.pause(); film.removeAttribute('src'); film.load();}
 function configure() {
  const dataSaver = (navigator as Navigator & {connection?:{saveData?:boolean}}).connection?.saveData;
  if(motion.matches || narrow.matches || dataSaver) {if(active)disable(); return;}
  if(active)return;
  active=true; last=-1; tour!.classList.add('immersive');
  film.src=film.canPlayType('video/webm; codecs=vp9')?'/museum/walkthrough.webm':'/museum/walkthrough.mp4';film.preload='auto';film.load();schedule();
 }
 film.addEventListener('loadeddata',()=>{if(!active)return;ready=true;tour!.classList.add('film-ready');last=-1;schedule();});
 film.addEventListener('error',()=>{if(active)disable();});
 elements.forEach(a=>a.addEventListener('click',event=>{if(!active)return;event.preventDefault();const y=scrollY+tour!.getBoundingClientRect().top+Number(a.dataset.tourStop)*maxScroll();scrollTo({top:y,behavior:'smooth'});}));
 window.addEventListener('scroll',schedule,{passive:true});window.addEventListener('resize',schedule,{passive:true});motion.addEventListener('change',configure);narrow.addEventListener('change',configure);
 configure();
}

// Scroll is the sole source of camera position. Damped interpolation means a
// wheel, trackpad, touchpad or keyboard can move the same path in both directions.
const tour = document.querySelector<HTMLElement>('.museum-tour');
if (tour) {
  const stage = tour.querySelector<HTMLElement>('.museum-stage')!;
  const plates = [...tour.querySelectorAll<HTMLElement>('.museum-screen .museum-plate')];
  const links = [...tour.querySelectorAll<HTMLAnchorElement>('[data-tour-stop]')];
  const label = tour.querySelector<HTMLElement>('[data-tour-label]')!;
  const line = tour.querySelector<HTMLElement>('.museum-position-line i')!;
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const narrow = matchMedia('(max-width: 760px)');
  const connection = (navigator as Navigator & {connection?: EventTarget & {saveData?:boolean}}).connection;
  const clamp = (n:number) => Math.min(1,Math.max(0,n));
  const smooth = (n:number) => {const x=clamp(n);return x*x*(3-2*x);};
  const range = () => Math.max(1,tour.offsetHeight-stage.offsetHeight);
  let active=false, raf=0, position=0, target=0, previous=0, scene=-1;
  function updateTarget() {target=clamp(-tour!.getBoundingClientRect().top/range());request();}
  function request(){if(active && !raf)raf=requestAnimationFrame(draw);}
  function draw(now:number){
    raf=0;
    if(!active)return;
    const dt=previous ? Math.min(50,now-previous):16;previous=now;
    position+=(target-position)*(1-Math.exp(-dt/66));
    if(Math.abs(target-position)<.0008)position=target;
    // Each shot advances toward an architectural vanishing point; tightly
    // overlapping dissolves interpolate between the three matching photographs.
    const p=position;
    const mid=smooth((p-.26)/.22), end=smooth((p-.67)/.22);
    const a=clamp(p/.48), b=clamp((p-.30)/.49), c=clamp((p-.70)/.30);
    plates[0].style.transform=`scale(${1+.42*a}) translate(${-8*a}%, ${1.2*a}%)`;
    plates[1].style.transform=`scale(${1+.27*b}) translate(${-3.2*b}%, ${.7*b}%)`;
    plates[2].style.transform=`scale(${1+.07*(1-c)}) translate(${1.5*(1-c)}%, 0)`;
    plates[1].style.opacity=String(mid);
    plates[2].style.opacity=String(end);
    const next=p<.37?0:p<.78?1:2;
    if(scene!==next){
      scene=next;tour!.dataset.scene=String(scene);
      label.textContent=['Entrance','Corridor','RepoBrain V2'][scene];
      links.forEach((a,i)=>i===scene?a.setAttribute('aria-current','step'):a.removeAttribute('aria-current'));
    }
    tour!.dataset.progress=p.toFixed(4);line.style.transform=`scaleX(${p})`;
    if(position!==target)request();else previous=0;
  }
  function configure(){
    const should=!motion.matches&&!narrow.matches&&!connection?.saveData;
    if(should===active)return;
    active=should;
    tour!.classList.toggle('immersive',active);
    if(active){position=target=clamp(-tour!.getBoundingClientRect().top/range());scene=-1;request();}
    else {
      cancelAnimationFrame(raf);raf=0;previous=0;scene=-1;
      plates.forEach(p=>{p.style.removeProperty('opacity');p.style.removeProperty('transform');});
      delete tour!.dataset.progress;delete tour!.dataset.scene;label.textContent='Entrance';
      links.forEach(a=>a.removeAttribute('aria-current'));line.style.transform='';
    }
  }
  links.forEach(a=>a.addEventListener('click',event=>{
    if(!active)return;event.preventDefault();
    scrollTo({top:scrollY+tour!.getBoundingClientRect().top+Number(a.dataset.tourStop)*range(),behavior:'smooth'});
  }));
  window.addEventListener('scroll',updateTarget,{passive:true});
  window.addEventListener('resize',updateTarget,{passive:true});
  motion.addEventListener('change',configure);narrow.addEventListener('change',configure);connection?.addEventListener('change',configure);
  configure();
}

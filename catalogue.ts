for(const exhibit of document.querySelectorAll<HTMLElement>('.catalogue-artwork')){
 const choices=[...exhibit.querySelectorAll<HTMLButtonElement>('[data-select-edge]')];
 const edges=[...exhibit.querySelectorAll<SVGPathElement>('[data-art-edge]')];
 const status=exhibit.querySelector<HTMLElement>('.catalogue-selection')!;
 choices.forEach(choice=>choice.addEventListener('click',()=>{
  const selected=choice.getAttribute('aria-pressed')!=='true';
  choices.forEach(c=>c.setAttribute('aria-pressed',String(selected&&c===choice)));
  edges.forEach(edge=>{edge.classList.toggle('selected-edge',selected&&edge.dataset.artEdge===choice.dataset.selectEdge);edge.classList.toggle('muted-edge',selected&&edge.dataset.artEdge!==choice.dataset.selectEdge);});
  status.textContent=selected?'Highlighted: '+choice.textContent:'All relationships shown.';
 }));
}

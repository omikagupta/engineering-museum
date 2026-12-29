import React from 'react';
import { museums, isExhibition, projectFor, projectLinks, type Exhibition, type MuseumScene } from './museum-collection';

function ProjectLinks({scene}:{scene:Exhibition}) {
  const links=projectLinks(scene);
  return <><a href={links.caseStudy}>Case study</a><a href={links.demo}>Live demo</a><a href={links.github}>GitHub</a><a href={links.source}>Source evidence</a><a href={links.caseStudy+'#artwork'}>Inspect artwork</a></>;
}
/** The approved concept photography is the visual plate. Verified artwork is
 * drawn separately so the actual file names/edges are never invented by a renderer. */
function RepoBrainArt({suffix = "", artOnly=false}: {suffix?: string,artOnly?:boolean}) { const arrow = "museum-arrow" + suffix;
  return <><div className="museum-art repobrain-art" aria-hidden="true">
    <svg viewBox="0 0 620 445" role="presentation">
      <defs><marker id={arrow} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#382d22"/></marker></defs>
      <rect x="1" y="1" width="618" height="443" fill="none" stroke="#947d58"/>
      <text x="310" y="58" className="art-title" textAnchor="middle">RepoBrain V2</text>
      <text x="310" y="94" className="art-subtitle" textAnchor="middle">The Architecture of Code</text>
      <g className="art-edges" stroke="#382d22" strokeWidth="2.3" fill="none" markerEnd={`url(#${arrow})`}>
        <path data-art-edge="0" d="M310 176V231"/><path data-art-edge="1" d="M274 280L147 343"/><path data-art-edge="2" d="M346 280L473 343"/><path data-art-edge="3" d="M205 368H415"/>
      </g>
      <g stroke="#382d22" strokeWidth="1.6" fill="#e9d9b8">
        <rect x="210" y="126" width="200" height="50" rx="8"/><rect x="202" y="231" width="216" height="50" rx="8" fill="#b6b48b"/>
        <rect x="43" y="343" width="162" height="50" rx="8"/><rect x="415" y="343" width="162" height="50" rx="8"/>
      </g>
      <g className="art-files" textAnchor="middle"><text x="310" y="158">__init__.py</text><text x="310" y="263">_parser.py</text><text x="124" y="375">_re.py</text><text x="496" y="375">_types.py</text></g>
      <text x="310" y="425" className="art-source" textAnchor="middle">Tomli · 43a86ade · File imports</text>
    </svg>
  </div>{!artOnly&&<img className="museum-shot" src="/graph.webp" srcSet="/graph-small.webp 640w, /graph.webp 1440w" sizes="(max-width: 760px) 25vw, 1440px" alt="" aria-hidden="true" loading="lazy" fetchPriority="low"/>}</>;
}

/** Diagrams are conceptual renderings of the pinned source records, not fabricated measurements. */
function TechnicalArt({scene,suffix,artOnly=false}:{scene:Exhibition,suffix:string,artOnly?:boolean}) {
 const marker='museum-edge-'+scene.slug+suffix;
 const rect=(x:number,y:number,w:number,h:number,lines:string[],accent=false)=><g key={lines.join('-')}>
   <rect x={x} y={y} width={w} height={h} rx="3" fill={accent?'#b7b69a':'#f0e3c9'} stroke="#69543a" strokeWidth="1.5"/>
   {lines.map((l,i)=><text key={i} x={x+w/2} y={y+h/2+(i-(lines.length-1)/2)*24+7} textAnchor="middle" fontSize="22">{l}</text>)}
 </g>;
 const edge=(d:string,i:number)=><path key={d} data-art-edge={i} d={d} stroke="#5c4932" strokeWidth="2" fill="none" markerEnd={`url(#${marker})`}/>;
 let diagram:React.ReactNode;
 switch(scene.slug){
 case 'api-gateway':diagram=<>{['M165 176H240','M380 176H455','M310 209V295','M525 209V260H354V295','M525 209V295'].map(edge)}{rect(25,143,140,66,['Request'])}{rect(240,143,140,66,['Quota +','route'])}{rect(455,143,140,66,['Access','policy'],true)}{rect(222,295,176,64,['Rejected','response'])}{rect(447,295,150,64,['Breaker','+ cache'])}<text x="310" y="391" textAnchor="middle" fontSize="19">Every outcome → ordered response trace</text></>;break;
 case 'signal-check':diagram=<>{['M159 181V242H236V269','M461 181V242H384V269','M310 329V356'].map(edge)}{rect(58,118,202,63,['Message','patterns'])}{rect(360,118,202,63,['Lexical URL','features'])}{rect(185,269,250,60,['Matched rule evidence'],true)}{rect(186,356,248,44,['Review guidance'])}</>;break;
 case 'razorrecon':diagram=<>{['M146 178V222H246V249','M474 178V222H374V249','M310 310V329H112V350','M310 310V350','M310 310V329H509V350'].map(edge)}{rect(45,120,202,58,['Payment records'])}{rect(373,120,202,58,['Settlement records'])}{rect(192,249,236,61,['Validated matching'],true)}{rect(30,350,164,52,['Matched'])}{rect(228,350,164,52,['Amount differs'])}{rect(427,350,164,52,['Missing'])}</>;break;
 case 'distributed-crawler':diagram=<>{['M160 151H253','M367 151H460','M525 182V250','M449 280H367','M253 280H160','M95 250V215H310V182'].map(edge)}{rect(30,121,130,61,['Seed'])}{rect(253,121,114,61,['FIFO'],true)}{rect(460,121,130,61,['Worker','slots'])}{rect(449,250,151,60,['Resolve'])}{rect(253,250,114,60,['Index','200 only'])}{rect(30,250,130,60,['Unseen','links'])}<text x="310" y="366" textAnchor="middle" fontSize="21">Seen set · depth and record bounds</text></>;break;
 case 'atlas-os':diagram=<>{['M155 179H238','M382 179H465','M155 318H227','M393 318H435'].map(edge)}{rect(25,140,130,71,['Query'])}{rect(238,140,144,71,['Rank','notes'])}{rect(465,140,130,71,['Cited','reply'],true)}{rect(25,285,130,66,['Goal choice'])}{rect(227,285,166,66,['Review plan'])}{rect(435,285,160,66,['Save tasks'])}<text x="310" y="390" textAnchor="middle" fontSize="19">Keyword retrieval · predefined plans · no inference</text></>;break;
 default: diagram=null;
 }
 const plaque:Record<string,string>={'api-gateway':'Request policies & traces','signal-check':'Evidence-based screening','razorrecon':'Payments & settlements','distributed-crawler':'Bounded crawl scheduling','atlas-os':'Local knowledge & task review'};
 return <>{!artOnly&&<div className="museum-wall-plaque" aria-hidden="true"><strong>{scene.title}</strong>{plaque[scene.slug]}</div>}<div className={'museum-art technical-art art-'+scene.slug} aria-hidden="true"><svg viewBox="0 0 620 445" role="presentation">
   <defs><marker id={marker} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#5c4932"/></marker></defs>
   <rect x="1" y="1" width="618" height="443" fill="none" stroke="#a89068"/>
   <text x="310" y="48" textAnchor="middle" fontSize="39" fontWeight="bold">{scene.title}</text>
   <text x="310" y="81" textAnchor="middle" fontSize="23" fontStyle="italic">{scene.subtitle}</text>
   <path d="M175 96H445" stroke="#b6a080"/>{diagram}
   <text x="310" y="426" textAnchor="middle" fontSize="18" fontStyle="italic">{scene.stamp}</text>
 </svg></div>{!artOnly&&<img className="museum-shot" src={scene.image} srcSet={scene.image.replace(".webp","-small.webp")+" 640w, "+scene.image+" 1440w"} sizes="(max-width: 760px) 25vw, 1440px" alt="" aria-hidden="true" loading="lazy" fetchPriority="low"/>}</>;
}
function GalleryArt({scene,suffix,artOnly=false}:{scene:Exhibition,suffix:string,artOnly?:boolean}){
 return scene.slug==='repobrain'?<RepoBrainArt suffix={suffix} artOnly={artOnly}/>:<TechnicalArt scene={scene} suffix={suffix} artOnly={artOnly}/>;
}
function Photograph({scene,index,staticView=false}:{scene:MuseumScene,index:number,staticView?:boolean}){
 const variants=['signal-check','distributed-crawler','atlas-os'];
 const src='/museum/'+scene.slug+(variants.includes(scene.slug)?'-refined':'')+'.webp';
 const mobile=src.replace(".webp","-960.webp");
 const responsive=(scene.slug==='entrance'?'/museum/entrance-768.webp 768w, ':'')+mobile+" 960w, "+src+" 1672w";
 const alt=scene.slug==='entrance'?'Ivory museum entrance with Omika Gupta lettering, oak parquet and natural daylight':scene.slug==='corridor'?'Classical gallery connecting the entrance and exhibitions':scene.title+' exhibition in a daylight-filled classical gallery';
 return <div className={staticView?'museum-static-art':'museum-photo'} data-gallery={scene.slug}>
 <img src={staticView||index===0?src:undefined} srcSet={staticView||index===0?responsive:undefined} sizes={staticView||index===0?"(max-width: 760px) 100vw, 1672px":undefined} decoding={index===0?undefined:"async"} data-src={!staticView&&index!==0?src:undefined} width="1672" height="941" alt={alt} loading={staticView?'lazy':undefined} fetchPriority={index===0?'high':staticView?'low':undefined}/>
 {isExhibition(scene)&&<GalleryArt scene={scene} suffix={staticView?'-static':'-film'}/>}
 </div>;
}
export function MuseumTour() {
 return <section className="museum-tour" id="museum-tour" aria-label="Museum walkthrough">
  <div className="museum-stage">
   <div className="museum-screen">{museums.map((scene,i)=><div key={scene.slug} className="museum-plate" data-plate={i} data-scene-title={scene.title} data-scene-slug={scene.slug} aria-hidden={i===0?undefined:true}><Photograph scene={scene} index={i}/></div>)}<div className="museum-pier" aria-hidden="true" hidden/></div>
   <div className="museum-caption">
    <div className="museum-identity"><h1>Omika Gupta</h1><p>Software engineering · Class of 2028 · Seeking an SDE internship</p></div>
    {museums.filter(isExhibition).map(scene=><div key={scene.slug} className="museum-exhibit-links" data-exhibit={scene.slug} hidden><div className="museum-plaque"><span>{scene.title}</span><p>{scene.scope}</p></div><p className="museum-visually-hidden">{scene.explanation}</p><div className="museum-link-row"><ProjectLinks scene={scene}/></div></div>)}
    <div className="museum-direct"><a href="/resume">Résumé</a><a href="/omika-gupta.pdf" download aria-label="Download résumé PDF">PDF ↓</a><a href="/recruiter">Recruiter view</a></div>
   </div>
   <div className="museum-controls">
    <div className="museum-position"><span data-tour-label>Entrance</span><span className="museum-position-line"><i /></span></div>
    <nav aria-label="Museum scene navigation">{museums.map((scene,i)=><a key={scene.slug} href={i===0?'#museum-tour':'#museum-'+scene.slug} data-tour-stop={i/(museums.length-1)}>{scene.short}</a>)}</nav>
    <div className="museum-options"><button type="button" data-static-toggle hidden>Browse without motion</button><a className="museum-skip" href="#repobrain">Skip to project details ↓</a></div>
   </div>
  </div>
  <div className="museum-fallback">
   {museums.slice(1).map((scene,i)=><figure key={scene.slug} id={'museum-'+scene.slug}><Photograph scene={scene} index={i+1} staticView/><figcaption>{scene.title}{isExhibition(scene)?' — '+scene.subtitle:''}</figcaption>{isExhibition(scene)&&<div className="museum-fallback-links"><p>{scene.scope}</p><p>{projectFor(scene).problem}</p><p>{scene.explanation}</p><ProjectLinks scene={scene}/></div>}</figure>)}
  </div>
 </section>;
}

const relationships:Record<string,string[]> = {
 'repobrain':['__init__.py imports _parser.py','_parser.py imports _re.py','_parser.py imports _types.py','_re.py imports _types.py'],
 'api-gateway':['Requests enter quota and route checks','Eligible routes undergo access policy checks','Quota or route rejection returns an ordered trace','Access policy rejection returns an ordered trace','Allowed requests reach breaker and cache checks'],
 'signal-check':['Text patterns supply matched evidence','Lexical URL features supply matched evidence','Matched rules support review guidance'],
 'razorrecon':['Payment records enter validated matching','Settlement records enter validated matching','Equal amounts are matched','Different amounts are flagged','Missing settlements are flagged'],
 'distributed-crawler':['Seed enters FIFO frontier','Frontier dispatches bounded worker slots','Workers resolve fictional fixtures','Successful pages enter index','Discovered links are checked for novelty','Unseen links rejoin the bounded frontier'],
 'atlas-os':['Query ranks local notes by keyword','Selected note supports a cited template reply','Goal selects a predefined plan for review','Reviewed tasks are saved locally']
};
export function CaseArtwork({slug}:{slug:string}){
 const scene=museums.find((s):s is Exhibition=>isExhibition(s)&&s.slug===slug);
 if(!scene)return null;
 return <section className="catalogue-artwork" id="artwork" aria-labelledby="artwork-heading">
  <div className="catalogue-art-intro"><p className="catalogue-kicker">Exhibition artwork</p><h2 id="artwork-heading">{scene.subtitle}</h2><p>{scene.explanation}</p><p className="catalogue-source"><a href={scene.source}>Inspect pinned source evidence ↗</a> · {scene.stamp}</p></div>
  <div className="catalogue-art-layout">
   <figure className={'catalogue-frame catalogue-'+slug}><GalleryArt scene={scene} suffix="-catalogue" artOnly/><figcaption>{scene.title} · source-backed schematic</figcaption></figure>
   <div className="catalogue-relationships"><h3>Read the relationships</h3><p>Choose a relationship to highlight its path in the artwork.</p><ol>{relationships[slug].map((label,i)=><li key={label}><button type="button" data-select-edge={i} aria-pressed="false">{label}</button></li>)}</ol><p className="catalogue-selection" aria-live="polite">All relationships shown.</p><a href={scene.source}>Original evidence ↗</a></div>
  </div>
 </section>;
}

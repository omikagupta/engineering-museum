import React from 'react';
import { github, projects } from './projects';

const repo = projects[0];
const exhibit = '/projects/repobrain';
function ProjectLinks() {
  return <><a href={exhibit}>Case study</a><a href={repo.demo}>Live demo</a><a href={github+'/'+repo.repo}>GitHub</a></>;
}
/** The approved concept photography is the visual plate. Verified artwork is
 * drawn separately so the actual file names/edges are never invented by a renderer. */
function ExhibitArt({suffix = ""}: {suffix?: string}) { const arrow = "museum-arrow" + suffix;
  return <><div className="museum-art" aria-hidden="true">
    <svg viewBox="0 0 620 445" role="presentation">
      <defs><marker id={arrow} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#382d22"/></marker></defs>
      <rect x="1" y="1" width="618" height="443" fill="none" stroke="#947d58"/>
      <text x="310" y="58" className="art-title" textAnchor="middle">RepoBrain V2</text>
      <text x="310" y="94" className="art-subtitle" textAnchor="middle">The Architecture of Code</text>
      <g className="art-edges" stroke="#382d22" strokeWidth="2.3" fill="none" markerEnd={`url(#${arrow})`}>
        <path d="M310 176V231"/><path d="M274 280L147 343"/><path d="M346 280L473 343"/><path d="M205 368H415"/>
      </g>
      <g stroke="#382d22" strokeWidth="1.6" fill="#e9d9b8">
        <rect x="210" y="126" width="200" height="50" rx="8"/><rect x="202" y="231" width="216" height="50" rx="8" fill="#b6b48b"/>
        <rect x="43" y="343" width="162" height="50" rx="8"/><rect x="415" y="343" width="162" height="50" rx="8"/>
      </g>
      <g className="art-files" textAnchor="middle"><text x="310" y="158">__init__.py</text><text x="310" y="263">_parser.py</text><text x="124" y="375">_re.py</text><text x="496" y="375">_types.py</text></g>
      <text x="310" y="425" className="art-source" textAnchor="middle">Tomli · 43a86ade · File imports</text>
    </svg>
  </div><img className="museum-shot" src="/graph.webp" alt="" aria-hidden="true" loading="lazy"/></>;
}

export function MuseumTour() {
  return <section className="museum-tour" id="museum-tour" aria-label="Museum walkthrough">
    <div className="museum-stage">
      <div className="museum-screen">
        <div className="museum-plate" data-plate="0"><div className="museum-photo"><img src="/museum/entrance.webp" width="1672" height="941" alt="Ivory museum entrance with Omika Gupta lettering, oak parquet and natural daylight" fetchPriority="high" /></div></div>
        <div className="museum-plate" data-plate="1" aria-hidden="true"><div className="museum-photo"><img src="/museum/corridor.webp" width="1672" height="941" alt="" loading="lazy"/></div></div>
        <div className="museum-plate" data-plate="2" aria-hidden="true"><div className="museum-photo"><img src="/museum/repobrain.webp" width="1672" height="941" alt="" loading="lazy"/><ExhibitArt/></div></div>
      </div>
      <div className="museum-caption">
        <div className="museum-identity"><h1>Omika Gupta</h1><p>Software engineering · Class of 2028 · Seeking an SDE internship</p></div>
        <div className="museum-exhibit-links"><span>RepoBrain V2</span><ProjectLinks/></div>
        <div className="museum-direct"><a href="/resume">Résumé</a><a href="/recruiter">Recruiter view</a></div>
      </div>
      <div className="museum-controls">
        <div className="museum-position"><span data-tour-label>Entrance</span><span className="museum-position-line"><i /></span></div>
        <nav aria-label="Museum scene navigation"><a href="#museum-tour" data-tour-stop="0">Entrance</a><a href="#museum-corridor" data-tour-stop="0.5">Corridor</a><a href="#museum-exhibit" data-tour-stop="1">RepoBrain</a></nav>
        <a className="museum-skip" href="#repobrain">Skip to project details ↓</a>
      </div>
    </div>
    <div className="museum-fallback">
      <figure id="museum-corridor"><img src="/museum/corridor.webp" loading="lazy" width="1672" height="941" alt="Classical gallery connecting the entrance and exhibition"/><figcaption>Walk through the gallery</figcaption></figure>
      <figure id="museum-exhibit"><div className="museum-static-art"><img src="/museum/repobrain.webp" loading="lazy" width="1672" height="941" alt="RepoBrain exhibition in a muted olive gallery"/><ExhibitArt suffix="-static"/></div><figcaption>RepoBrain V2 — the architecture of code</figcaption></figure>
      <div className="museum-fallback-links"><p>{repo.problem}</p><ProjectLinks/></div>
    </div>
  </section>;
}

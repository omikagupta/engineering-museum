import React from 'react';
import { github, projects } from './projects';

/** Original architectural film, separate from the existing source-linked exhibit. */
export function MuseumTour() {
  const repo = projects[0];
  return <section className="museum-tour" id="museum-tour" aria-label="Museum walkthrough">
    <div className="museum-stage">
      <div className="museum-screen">
        <img className="museum-poster" src="/museum/entrance.webp" width="960" height="540" alt="Ivory museum entrance with natural oak flooring and daylight through tall windows" fetchPriority="high" />
        <video className="museum-film" muted playsInline preload="none" aria-hidden="true" tabIndex={-1} poster="/museum/entrance.webp" />
        <div className="museum-still" aria-hidden="true" />
        <div className="museum-heading">
          <p>Engineering Museum</p>
          <h1>Omika Gupta</h1>
          <p>Software engineering · Selected works</p>
          <p className="museum-degree">Chandigarh University · Class of 2028<br/>Seeking an SDE internship</p>
        </div>
        <div className="museum-exhibit-note">
          <p>Developer tools</p><h2>RepoBrain V2</h2>
          <p>A browser-based map of source files and verified import relationships.</p>
          <a href="#repobrain">Inspect the exhibit ↓</a>
        </div>
      </div>
      <div className="museum-controls">
        <div className="museum-position"><span data-tour-label>Entrance</span><span className="museum-position-line"><i /></span></div>
        <nav aria-label="Museum scene navigation"><a href="#museum-tour" data-tour-stop="0">Entrance</a><a href="#museum-corridor" data-tour-stop="0.48">Corridor</a><a href="#museum-exhibit" data-tour-stop="1">RepoBrain</a></nav>
        <div className="museum-direct"><a href="/resume">Résumé</a><a href="/recruiter">Recruiter view ↗</a></div>
      </div>
      <p className="museum-instruction">Scroll to walk through the gallery. <a href="#repobrain">Skip to project details ↓</a></p>
    </div>
    <div className="museum-waypoint" id="museum-corridor" aria-hidden="true" />
    <div className="museum-waypoint" id="museum-exhibit" aria-hidden="true" />
    <div className="museum-fallback">
      <figure><img src="/museum/corridor.webp" loading="lazy" width="960" height="540" alt="A connected museum corridor with classical pilasters and natural daylight"/><figcaption>Walk through the gallery</figcaption></figure>
      <figure><img src="/museum/repobrain.webp" loading="lazy" width="960" height="540" alt="Framed source import graph in the RepoBrain gallery"/><figcaption>RepoBrain V2 — the architecture of code</figcaption></figure>
      <div className="museum-fallback-links"><p>{repo.problem}</p><a href="/projects/repobrain">Case study ↗</a> · <a href={repo.demo}>Live demo ↗</a> · <a href={`${github}/${repo.repo}`}>GitHub ↗</a></div>
    </div>
  </section>;
}

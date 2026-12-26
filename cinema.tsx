import React from "react";
import { projects, github, linkedin } from "./projects";
import { evidence } from "./evidence";

// Inline so the first frame precedes the page, even while modules load.
// No script or unavailable storage leaves the native dialog closed.
const start = `(()=>{
const reel=document.getElementById('reel'),motion=matchMedia('(prefers-reduced-motion: reduce)')
try{
const key='museum-entrance-v1'
if(localStorage.getItem(key))return
localStorage.setItem(key,'visited')
if(motion.matches||location.hash||performance.getEntriesByType('navigation')[0]?.type!=='navigate'||(document.referrer&&new URL(document.referrer).origin===location.origin))return
reel.showModal()
const end=()=>{if(reel.open)reel.close()}
const timer=setTimeout(end,2750)
reel.querySelector('button').onclick=end
motion.addEventListener('change',end)
window.addEventListener('pagehide',end)
reel.onclose=()=>{clearTimeout(timer);motion.removeEventListener('change',end);window.removeEventListener('pagehide',end)}
}catch{if(reel.open)reel.close()}
})()`;
export function Reel() {
  return (
    <>
      <dialog id="reel" aria-label="Museum introduction">
        <button type="button">Skip intro　→</button>
        <div>
          <strong>OMIKA GUPTA</strong>
          <p>
            Software engineering student building developer tools, backend
            systems and applied AI products.
          </p>
          <small>Chandigarh University · Class of 2028</small>
        </div>
      </dialog>
      <script dangerouslySetInnerHTML={{ __html: start }} />
    </>
  );
}

export function Lobby() {
  return (
    <section className="lobby">
      <div>
        <small>Engineering Museum</small>
        <h1>
          Omika
          <br />
          Gupta
        </h1>
        <strong className="seek">Seeking SDE internship</strong>
        <p>I build developer tools, backend systems and applied AI products.</p>
        <div className="degree">
          B.Tech CSE (AI &amp; ML) · Class of 2028
          <br />
          Chandigarh University
        </div>
        <div className="socials">
          <a href={github}>GitHub ↗</a>
          <a href={linkedin}>LinkedIn ↗</a>
        </div>
        <div className="doors">
          <a href="#repobrain">Explore exhibits ↓</a>
          <a href="/recruiter">Recruiter quick view ↗</a>
        </div>
      </div>
    </section>
  );
}

const modules = [
  [
    "__init__.py",
    "Package entry",
    "Three names come from _parser. The graph groups these imports into one arrow.",
  ],
  [
    "_parser.py",
    "parse_value · lines 703–776",
    "This module contains parse_value. It imports both _re and _types. A file import alone does not establish a function call.",
  ],
  [
    "_re.py",
    "Pattern matching",
    "The parser imports helpers from this module. Its own import points to _types.",
  ],
  [
    "_types.py",
    "Shared types",
    "Both _parser and _re import this module. It has no outgoing imports within this four-file view.",
  ],
];
export function Feature() {
  const repo = projects[0];
  return (
    <section className="feature" id="repobrain" aria-labelledby="featureTitle">
      <div className="caption">
        <small>01　/　Developer tools</small>
        <a href="/projects">All six projects ↗</a>
      </div>
      <div className="featureGrid">
        <div>
          <h2 id="featureTitle">RepoBrain V2</h2>
          <p className="statement">
            Understanding unfamiliar codebases shouldn’t require reading every
            file.
          </p>
          <p>
            I built a browser workflow that pins a repository to one commit and
            maps imports back to source lines. Tree-sitter parses files in a Web
            Worker so you can keep exploring. Size limits bound the work, and
            IndexedDB stores completed snapshots locally.
          </p>
          <div className="doors">
            <a href="/projects/repobrain">Case study ↗</a>
            <a href={repo.demo}>Live demo ↗</a>
            <a href={github + "/" + repo.repo}>GitHub ↗</a>
          </div>
        </div>
        <div className="instrument">
          <div className="caption">
            <small>Tomli　/　43a86ade</small>
            <a href={evidence[0].records[8].source}>Prepared snapshot ↗</a>
          </div>
          <div
            className="graph"
            role="group"
            aria-label="Tomli import graph. Choose a file to inspect its dependencies."
          >
            <svg
              viewBox="0 0 600 360"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              {[
                "M300 48V148",
                "M300 148V201Q300 222 279 222H132Q114 222 114 240V302",
                "M300 148V201Q300 222 321 222H468Q486 222 486 240V302",
                "M114 302H486",
              ].map((d, i) => (
                <path key={d} pathLength="1" d={d} />
              ))}
            </svg>
            {modules.map(([name, title, description], i) => (
              <button
                key={name}
                data-title={title}
                data-description={description}
                aria-controls="fileInfo"
                aria-pressed={i === 1}
              >
                {name}
              </button>
            ))}
          </div>
          <div className="graphKey">
            Select a file　 ·　 ↓ imports　 ·　 _re → _types
          </div>
          <div id="fileInfo" aria-live="polite">
            <strong>{modules[1][1]}</strong>
            <p>{modules[1][2]}</p>
          </div>
          <a href="https://github.com/hukkin/tomli/blob/43a86ade8b795c6ef9b4ec53372a607cd1ed426f/src/tomli/_parser.py#L703-L776">
            Inspect parse_value on GitHub ↗
          </a>
        </div>
      </div>
      <details className="still">
        <summary>View the original RepoBrain graph screenshot</summary>
        <a href="/graph.webp">
          <img
            src="/graph.webp"
            loading="lazy"
            alt="RepoBrain showing the full Tomli dependency graph"
          />
        </a>
      </details>
    </section>
  );
}

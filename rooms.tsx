import { adaptations, source } from "./adaptations";
import React from "react";
import { projects, github, linkedin, paper } from "./projects";
import { evidence } from "./evidence";

export const extra = ["journey", "command-center", "lab", "recruiter"];
export const titles = [
  "Journey",
  "OMIKA.OS",
  "Engineering lab",
  "Recruiter quick view",
];
export const descriptions2 = [
  "Academic, software and research milestones at Chandigarh University.",
  "Search Omika Gupta’s projects, release checks and engineering evidence by keyboard.",
  "Investigate software design trade-offs in three small experiments.",
  "Omika Gupta’s education, projects, published research and résumé for SDE internships.",
];
export const work = [
  "Built a browser workflow for tracing imports and definitions at a pinned commit.",
  "Connected message warnings to individual rules and evaluated offline classifiers.",
  "Implemented transaction checks and linked discrepancies to payment and settlement records.",
];
export const takeaway = [
  "Static analysis, worker cancellation and browser storage lifecycle",
  "Explainable screening, evaluation design and release criteria",
  "Exact arithmetic, transaction isolation and end-to-end validation",
];
export function Entrance() {
  return (
    <section className="arrival">
      <div>
        <small>Engineering Museum　 /　 Curated by Omika Gupta</small>
        <h1>Omika Gupta</h1>
        <strong>Software Engineering Student</strong>
        <p>
          Building developer tools, reliable backend systems, and applied AI
          products.
        </p>
        <div className="actions">
          <a href="/projects">Explore projects ↗</a>
          <a href="/resume">View résumé ↗</a>
          <a href="/recruiter">Recruiter quick view ↗</a>
        </div>
      </div>
      <a
        className="hall"
        href="/projects/repobrain#demo"
        aria-label="Explore the RepoBrain dependency graph"
      >
        <svg
          viewBox="0 0 650 560"
          role="img"
          aria-label="An illuminated gallery with a recessed RepoBrain display"
        >
          <defs>
            {[
              ["#151716", "#5b5d57"],
              ["#c2bbab", "#f3f0e8"],
              ["#928b7e", "#343734"],
              ["#303431", "#151716"],
            ].map(([a, b], i) => (
              <linearGradient
                key={i}
                id={"g" + i}
                x2={i === 2 ? "0" : "100%"}
                y2={i === 2 ? "100%" : "0"}
              >
                <stop stopColor={a} />
                <stop offset="1" stopColor={b} />
              </linearGradient>
            ))}
            <pattern
              id="oak"
              width="8"
              height="10"
              patternUnits="userSpaceOnUse"
            >
              <rect width="8" height="10" fill="#544635" />
              <path d="M0 0V10" stroke="#211e18" strokeWidth="3" />
            </pattern>
          </defs>
          <path fill="url(#g0)" d="M0 0H650V560H0Z" />
          <path fill="url(#g2)" d="M0 560V497L125 402H540L650 470V560Z" />
          <path fill="url(#g1)" d="M102 106H534V404H102Z" />
          <path fill="#fffdf2" d="M45 0H620L526 97H101Z" />
          <path fill="#d4cec2" d="M540 96L650 0V480L540 404Z" />
          <path fill="url(#oak)" d="M0 0H42L117 100V411L0 510Z" />
          <path fill="url(#g3)" d="M545 74L621 0H650V510L545 416Z" />
          <path stroke="#fffbed" strokeWidth="4" d="M546 78V414" />
          <path
            stroke="#151716"
            opacity=".22"
            d="M220 106V404L146 560M424 106V404L500 560M0 485H650M123 437H558"
          />
          <path
            stroke="#151716"
            strokeWidth="13"
            opacity=".22"
            d="M165 359H501V167"
            fill="none"
          />
          <rect x="151" y="148" width="348" height="209" fill="#151716" />
          <image
            href="/graph-small.webp"
            x="157"
            y="154"
            width="336"
            height="197"
            preserveAspectRatio="xMidYMid slice"
          />
          <path fill="#fff" opacity=".1" d="M159 407H498L603 560H0Z" />
        </svg>
        <span>01　 RepoBrain V2　 /　 Trace an import ↗</span>
      </a>
    </section>
  );
}

const tech: [string, string, number, number][] = [
  [
    "Java · DSA",
    "Practise data structures and algorithm design. Listed as coursework and skills.",
    -1,
    0,
  ],
  [
    "Python · Decimal",
    "Compare payment amounts without binary rounding.",
    2,
    6,
  ],
  ["FastAPI · REST", "Scope writes to the authenticated workspace.", 2, 2],
  [
    "PostgreSQL · Alembic",
    "Version the import schema and preserve relationships.",
    2,
    3,
  ],
  [
    "React · Cytoscape.js",
    "Render a navigable neighbourhood of related files.",
    0,
    7,
  ],
  [
    "TypeScript · Workers",
    "Keep parsing off the UI thread and enforce a deadline.",
    0,
    2,
  ],
  ["IndexedDB · Snapshots", "Reopen validated imports across visits.", 0, 6],
  [
    "Tree-sitter · AST",
    "Extract declarations and local imports from Python.",
    0,
    4,
  ],
  [
    "Docker · Deployment",
    "Package the protected application separately from the preview.",
    2,
    10,
  ],
  [
    "Playwright · CI",
    "Exercise browser flows and accessibility checks.",
    2,
    13,
  ],
  [
    "NLP · Calibration",
    "Compare email classifiers and test transfer across cohorts.",
    1,
    2,
  ],
];
export function Network() {
  return (
    <div className="network">
      <h2>Skills in practice</h2>
      {tech.map(([k, v, i, j]) => (
        <details key={k} name="skill">
          <summary>{k}</summary>
          <p>{v}</p>
          {i < 0 ? (
            <a href="/resume">Résumé ↗</a>
          ) : (
            <>
              <a href={"/projects/" + projects[i].slug}>{projects[i].title}</a>{" "}
              →{" "}
              <a href={evidence[i].records[j].source}>
                {evidence[i].records[j].claim} ↗
              </a>
            </>
          )}
        </details>
      ))}
      <h3>Full skills list</h3>
    </div>
  );
}
const timeline = [
  [
    "Aug 2024 – Jun 2028 expected",
    "Chandigarh University",
    "B.Tech CSE (AI & ML). Foundations in algorithms, object-oriented programming, databases, networks and operating systems.",
    "about",
  ],
  [
    "Jan – Mar 2026",
    "Elite Coders Winter of Code",
    "Open Source Contributor · I helped fix API routes and database queries, containerized services and optimized Docker layer caching.",
    "experience",
  ],
  ["Aug – Oct 2026", "RazorRecon AI", work[2], "projects/razorrecon"],
  [
    "8–11 Sep 2026",
    "ICICIS · Pune",
    "Co-authored a study of wearable signals during social media use.",
    "research",
  ],
  ["Sep – Nov 2026", "Signal Check", work[1], "projects/signal-check"],
  ["Oct – Dec 2026", "RepoBrain V2", work[0], "projects/repobrain"],
  ["Dec 2026", "API Gateway", adaptations[0].work, "projects/api-gateway"],
  [
    "Further study",
    "Engineering lab",
    "Explore when static graphs lose context, how to preserve currency precision and how to evaluate a warning.",
    "lab",
  ],
];
export function NewRoom({ i, degree }: { i: number; degree: string }) {
  return (
    <div className={"annex annex" + i}>
      <small>Engineering Museum　 /　 {titles[i]}</small>
      <h1>{i === 3 ? "Omika Gupta" : titles[i]}</h1>
      {i === 0 ? (
        timeline.map(([d, t, v, l]) => (
          <div className="lineup" key={d}>
            <small>{d}</small>
            <div>
              <h2>
                <a href={"/" + l}>{t} ↗</a>
              </h2>
              <p>{v}</p>
            </div>
          </div>
        ))
      ) : i === 1 ? (
        <>
          <form id="console">
            <label htmlFor="cmd">
              Portfolio navigation · Tab to complete, ↑ ↓ for history
            </label>
            <div>
              <input
                id="cmd"
                autoComplete="off"
                placeholder="help"
                list="choices"
              />
              <datalist id="choices" />
              <button>Run ↵</button>
            </div>
            <output id="response" aria-live="polite">
              Try projects, open repobrain or help.
            </output>
          </form>
          <div className="actions">
            {[
              "skills",
              "research",
              "experience",
              "journey",
              "lab",
              "resume",
              "contact",
            ].map((s) => (
              <a key={s} href={"/" + s}>
                {s} ↗
              </a>
            ))}
          </div>
          {projects.map((p, k) => (
            <div key={p.slug} className="lineup">
              <h2>
                <a href={"/projects/" + p.slug}>{p.title} ↗</a>
              </h2>
              <div>
                <p>{p.status}</p>
                <a href={p.demo}>Open deployment ↗</a> ·{" "}
                <a href={evidence[k].run}>Recorded CI ↗</a>
                <details>
                  <summary>Browse implementation and pull requests</summary>
                  {evidence[k].records.map((r) => (
                    <div className="sourceRow" key={r.claim}>
                      <a href={r.source}>{r.claim} ↗</a>
                      {r.pr && <a href={r.pr}>PR ↗</a>}
                    </div>
                  ))}
                </details>
              </div>
            </div>
          ))}
          {adaptations.map((p, k) => (
            <div key={p.slug} className="lineup">
              <h2>
                <a href={"/projects/" + p.slug}>{p.title} ↗</a>
              </h2>
              <div>
                <p>{p.scope}</p>
                <a href={p.demo}>Live demo ↗</a> ·{" "}
                <a href={source(k, p.engine)}>Implementation ↗</a> ·{" "}
                <a href={source(k, p.tests)}>Tests ↗</a>
              </div>
            </div>
          ))}
        </>
      ) : i === 2 ? (
        <>
          <p>
            Choose a question, predict the result, then check it against the
            implementation.
          </p>
          {[
            [
              "Can two imports point to one file?",
              "Yes. Tomli’s parser imports several names from _re. Grouping by destination keeps the graph readable but hides individual references. Inspect the source before removing a dependency.",
              0,
              8,
            ],
            [
              "Does a strong F1 justify shipping?",
              "The Spanish holdout was reused. Performance on another channel can differ. Signal Check failed its acceptance gates, so the public preview uses rules.",
              1,
              3,
            ],
            [
              "Should 8500.001 round to 8500.00?",
              "Reject the extra precision in this two-decimal example. Rounding silently would turn an invalid row into a match. Try a blank amount next to see why absence needs its own state.",
              2,
              6,
            ],
          ].map(([q, v, k, n]) => (
            <details key={q}>
              <summary>{q}</summary>
              <p>{v}</p>
              <a href={"/projects/" + projects[+k].slug + "#demo"}>
                Try the exhibit ↗
              </a>{" "}
              · <a href={evidence[+k].records[+n].source}>Inspect evidence ↗</a>
            </details>
          ))}
        </>
      ) : (
        <>
          <p>Software engineering student seeking an SDE internship</p>
          <div className="actions">
            <a href="/omika-gupta.pdf" download>
              Download résumé ↓
            </a>
            <a href={github}>GitHub ↗</a>
            <a href={linkedin}>LinkedIn ↗</a>
            <a href="/contact">Contact ↗</a>
          </div>
          <p>{degree}</p>
          <a href="/skills">
            Java · Python · FastAPI · PostgreSQL · React · TypeScript · Docker ·
            Playwright
          </a>
          {projects.map((p, k) => (
            <div key={p.slug} className="lineup">
              <h2>
                <a href={"/projects/" + p.slug}>{p.title} ↗</a>
              </h2>
              <div>
                {work[k]}{" "}
                <a href={"/projects/" + p.slug + "#evidence"}>
                  {
                    [
                      "59 Playwright passes",
                      "Rules preview, ML held back",
                      "215 Pytest passes on the security branch",
                    ][k]
                  }{" "}
                  ↗
                </a>
              </div>
            </div>
          ))}
          <h2 className="recruiter-subheading">Software adaptations</h2>
          {adaptations.map((p,k)=><div className="lineup" key={p.slug}>
            <h2><a href={"/projects/"+p.slug}>{p.title} ↗</a></h2>
            <div><p>{p.work}</p><p>{p.scope}</p><a href={"/projects/"+p.slug+"#evidence"}>Evidence and tests ↗</a> · <a href={source(k,p.engine)}>Implementation ↗</a></div>
          </div>)}
          <p>
            <a href="/research">
              Published in IEEE Xplore · ICICIS 2026 · Co-author ↗
            </a>
            <br />
            {paper}
          </p>
          <p>
            <a href="/experience">Elite Coders Winter of Code ↗</a> · Open
            Source Contributor · Jan–Mar 2026. I contributed API and query fixes
            and improved Docker build caching.
          </p>
        </>
      )}
    </div>
  );
}

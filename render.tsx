import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { writeFileSync } from "node:fs";
import {
  ArrowRight,
  ArrowLeft,
  ArrowUpRight,
  ArrowDown,
  Map,
  Download,
  X,
  Landmark,
  LayoutGrid,
  Monitor,
  Search,
} from "lucide-react";
import {
  projects,
  github,
  skills,
  linkedin,
  email,
  paper,
  ieee,
} from "./projects";
const brand = (
  <a className="brand" href="/">
    <Landmark size={32} strokeWidth={1.4} />
    The Engineering Museum
  </a>
);
function Links({ i }: { i: number }) {
  const p = projects[i];
  return (
    <div className="links">
      <a href={github + "/" + p.repo}>
        GitHub <ArrowUpRight />
      </a>
      <a href={p.demo}>
        {["Live demo", "Public interface", "Synthetic demo"][i]}{" "}
        <ArrowUpRight />
      </a>
    </div>
  );
}
function Room({ i }: { i: number }) {
  let p = projects[i],
    url = "/projects/" + p.slug;
  return (
    <article id={"room" + i}>
      <div>
        <a className="frame" href={url}>
          <img
            loading="lazy"
            srcSet={`/${i + 1}-small.webp 640w, /${i + 1}.webp 1440w`}
            sizes="(max-width:760px) 82vw, 46vw"
            src={"/" + (i + 1) + ".webp"}
            alt={p.alt}
          />
        </a>
        <div className="plaque">
          OG / 0{i + 1}　 ·　 {p.kind}
          <span>{p.flow.join(" → ")}</span>
        </div>
      </div>
      <div>
        <small>Exhibition　 /　 Room 0{i + 1}</small>
        <h2>{p.title}</h2>
        <p>{p.problem}</p>
        <div className="stack">{p.stack}</div>
        <a className="button" href={url}>
          View case study <ArrowRight />
        </a>
        <Links i={i} />
      </div>
    </article>
  );
}
import { leetcode } from "./projects";
import { mkdirSync } from "node:fs";
const origin = "https://omika-engineering-museum.vercel.app";
const wings = [
  "projects",
  "about",
  "research",
  "experience",
  "skills",
  "resume",
  "contact",
];
const names = [
  "Projects",
  "About",
  "Research",
  "Experience",
  "Skills",
  "Résumé",
  "Contact",
];
const descriptions = [
  "Explore three software projects through screenshots, diagrams and engineering case studies.",
  "Chandigarh University computer science student specialising in AI & ML, graduating in 2028.",
  "An IEEE publication on wearable signals and social media use at ICICIS 2026 in Pune.",
  "Open-source contributions to API routes, database queries and Docker builds during ECWoC 2026.",
  "Programming languages, frameworks, databases, testing tools and machine learning techniques.",
  "Read or download Omika Gupta’s software engineering résumé.",
  "Professional email and developer profiles for software engineering opportunities.",
];
const dates = ["Oct – Dec 2026", "Sep – Nov 2026", "Aug – Oct 2026"];
const certs =
  "Generative AI for Software Developers · Python for Data Science, AI & Development";
const download = (
  <a className="button" download href="/omika-gupta.pdf">
    Download PDF <Download size={18} />
  </a>
);
function Header({ path }: { path: string }) {
  return (
    <>
      <a href="#main" className="skip">
        Skip to content
      </a>
      <header>
        {brand}
        <nav>
          {wings.map((w, i) => (
            <a
              key={w}
              aria-current={path.split("/")[0] === w ? "page" : undefined}
              href={"/" + w}
            >
              {names[i]}
            </a>
          ))}
        </nav>
        <a href="#plan" className="map" aria-label="Floor plan">
          <Map size={20} /> Floor plan
        </a>
      </header>
      <section id="plan" aria-labelledby="guide">
        <a className="close" href="#main" aria-label="Close floor plan">
          <X />
        </a>
        <small>Visitor guide</small>
        <h2 id="guide">Floor plan</h2>
        <div className="rooms">
          {["", ...wings].map((w, i) => (
            <a
              key={w}
              aria-current={path === w ? "page" : undefined}
              href={"/" + w}
            >
              0{i}　{names[i - 1] || "Entrance"}
            </a>
          ))}
        </div>
        <small>Project rooms</small>
        {projects.map((p) => (
          <a key={p.slug} href={"/projects/" + p.slug}>
            {p.title} ↗
          </a>
        ))}
      </section>
    </>
  );
}
function Home() {
  return (
    <>
      <section id="Entrance">
        <div className="stone" />
        <div className="intro">
          <small>
            <i /> Portfolio　 /　 2026
          </small>
          <h1>
            OMIKA
            <br />
            GUPTA
          </h1>
          <div className="role">
            Software Engineer <b>·</b> AI &amp; ML
          </div>
          <p>
            I build tools for reading code, screening suspicious messages and
            reconciling payments. I’m seeking a software engineering internship.
          </p>
          <a className="button" href="/projects">
            Enter the Exhibition <ArrowRight />
          </a>
          <a className="secondary" href="/resume">
            Résumé ↗
          </a>
        </div>
      </section>
      <div className="sill">
        <small>
          <span /> Entrance Hall
        </small>
        <a href="/projects">
          Browse projects <ArrowRight size={16} />
        </a>
        <small>01 — 03　 /　 Selected works</small>
      </div>
    </>
  );
}
function Gallery() {
  return (
    <>
      <h1 className="sr-only">Project exhibition</h1>
      <section id="Exhibition" aria-label="Project exhibition">
        <div className="heading">
          <small>Selected works</small>
          <div className="modes">
            <button aria-pressed="true">
              <Monitor />
              Gallery
            </button>
            <button aria-pressed="false">
              <LayoutGrid />
              Index
            </button>
          </div>
        </div>
        <div className="filters">
          <label>
            <Search size={18} />
            <input
              type="search"
              aria-label="Search projects"
              placeholder="Find a project or technology"
            />
          </label>
          <div>
            {["All", "Developer tools", "Security", "Finance"].map((f, i) => (
              <button key={f} aria-pressed={i === 0}>
                {f}
              </button>
            ))}
          </div>
        </div>
        <div className="deck">
          <div className="rack">
            {projects.map((p, i) => (
              <button key={p.slug}>
                <small>Room 0{i + 1}</small>
                {p.title}
                <ArrowRight />
              </button>
            ))}
          </div>
          <div className="display">
            <p id="empty" role="status" hidden>
              No matching projects. Try a different term or select All.
            </p>
            <div className="track">
              {projects.map((p, i) => (
                <Room key={p.slug} i={i} />
              ))}
            </div>
            <div className="controls">
              <button aria-label="Previous room">
                <ArrowLeft />
              </button>
              {projects.map((p, i) => (
                <a key={p.slug} aria-label={p.title} href={"#room" + i}>
                  0{i + 1}
                </a>
              ))}
              <button aria-label="Next room">
                <ArrowRight />
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
function Diagram({ steps }: { steps: string[] }) {
  return (
    <ol className="diagram">
      {steps.map((f, i) => (
        <li key={f}>
          <small>0{i + 1}</small>
          {f}
        </li>
      ))}
    </ol>
  );
}
function Note({ i }: { i: number }) {
  const p = projects[i],
    next = projects[(i + 1) % 3];
  const architecture = [
    [
      "GitHub snapshot",
      "Tree-sitter in a Web Worker",
      "IndexedDB",
      "React + Cytoscape.js",
    ],
    [
      "React input",
      "FastAPI screening rules",
      "Evidence report",
      "Account history in PostgreSQL",
    ],
    [
      "CSV upload",
      "FastAPI validation",
      "PostgreSQL ledger",
      "React investigation view",
    ],
  ];
  return (
    <div className={"note n" + i}>
      <a className="back" href={"/projects#room" + i}>
        ← Project exhibition
      </a>
      <small>
        Curator’s note　/　0{i + 1}　/　{dates[i]}
      </small>
      <h1>{p.title}</h1>
      <p className="lead">{p.problem}</p>
      <Links i={i} />
      <figure>
        <img src={"/" + (i + 1) + ".webp"} alt={p.alt} />
        <figcaption>
          Fig. 0{i + 1}　 /　 {p.alt}
        </figcaption>
      </figure>
      <div className="stack">{p.stack}</div>
      <h2>System architecture</h2>
      <Diagram steps={architecture[i]} />
      <div className="essays">
        {[
          ["The solution", p.goal],
          ["User workflow", p.detail],
          ["Engineering decisions", p.design],
          ["Challenges & security", p.limit],
          ["Results", p.result],
          ["Public access", p.status],
          ["What I learned", p.lesson],
        ].map(([k, v]) => (
          <div key={k}>
            <h2>{k}</h2>
            <p>{v}</p>
          </div>
        ))}
      </div>
      <a className="button" href={"/projects/" + next.slug}>
        Next · {next.title}
        <ArrowRight />
      </a>
    </div>
  );
}
const profiles = (
  <>
    <a href={github}>GitHub</a> · <a href={linkedin}>LinkedIn</a> ·{" "}
    <a href={leetcode}>LeetCode</a>
  </>
);
const degree =
  "Chandigarh University, Punjab · B.Tech in Computer Science & Engineering (AI & ML) · Aug 2024 – Jun 2028 (expected) · CGPA 8.63/10";
const experience =
  "I fixed edge cases in API routes and database queries. I also containerized application services with Docker and optimized build layer caching.";
function CV() {
  return (
    <div className="cv">
      <div className="print">{download}</div>
      <h1>Omika Gupta</h1>
      <strong>Software Engineering Intern</strong> ·{" "}
      <a href={"mailto:" + email}>{email}</a> · {profiles}
      <h2>Education</h2>
      {degree}
      <h2>Technical skills</h2>
      {skills.map(([k, v]) => (
        <div key={k}>
          <strong>{k}</strong> · {v}
        </div>
      ))}
      <h2>Open source</h2>
      <strong>Elite Coders Winter of Code</strong> · Contributor · Jan – Mar
      2026<p>{experience}</p>
      <h2>Engineering projects</h2>
      {projects.map((p, i) => (
        <div key={p.slug}>
          <strong>
            <a href={github + "/" + p.repo}>{p.title}</a>
          </strong>{" "}
          · {dates[i]}
          <p>
            {
              [
                "Built commit-pinned static analysis, dependency graphs, source citations and guided code search with Web Workers and IndexedDB.",
                "Built explainable screening, session management, CSRF protection and encrypted recovery.",
                "Built CSV ingestion, anomaly investigation and evidence-linked reports with Argon2id, email verification and rate limiting.",
              ][i]
            }{" "}
            {p.result}
          </p>
        </div>
      ))}
      <h2>Research &amp; certifications</h2>
      <a href={ieee}>{paper}</a> · IEEE ICICIS, Pune, September 2026. Combined
      wearable and smartphone features with a stacking ensemble (89.6% accuracy,
      88.1% F1).
      <p>
        <strong>IBM</strong> · {certs}
      </p>
    </div>
  );
}
function Wing({ i }: { i: number }) {
  const title = [
    "",
    "The Architect’s Desk",
    "Research Wing",
    "Open source",
    "The Workshop",
    "",
    "Get in touch",
  ][i];
  return (
    <section className={"folio page" + i}>
      <div className="folioTitle">
        <small>
          0{i + 1}　 /　 {names[i]}
        </small>
        <h1>{title}</h1>
      </div>
      <div className="folioBody">
        {i === 1 ? (
          <>
            <h2>Omika Gupta</h2>
            <p>
              I’m a computer science student seeking a software engineering
              internship. My projects explore a common question. How can a
              reader check what a piece of software tells them?
            </p>
            <p>
              RepoBrain links a graph to lines of code. Signal Check explains a
              warning. RazorRecon connects a discrepancy to its ledger records.
            </p>
            <h3>Education</h3>
            <p>{degree}</p>
            <h3>IBM certifications</h3>
            <p>{certs}</p>
          </>
        ) : i === 2 ? (
          <>
            <h2>{paper}</h2>
            <p>
              IEEE · 2026 3rd International Conference on Integration of
              Computational Intelligent System (ICICIS) · Pune, India ·
              September 8–11
            </p>
            <h3>What can a wearable add?</h3>
            <p>
              Phone activity describes how someone uses social media. Wearables
              add a second perspective by measuring physiological responses. Our
              study investigated whether combining these signals could help
              classify stress.
            </p>
            <Diagram
              steps={[
                "Wearable physiology + smartphone behaviour",
                "Preprocess signals",
                "Fuse features",
                "Stack classifiers",
              ]}
            />
            <p>
              We combined the processed signals into one set of features. A
              stacking ensemble then learned how to combine predictions from
              multiple classifiers.
            </p>
            <div className="metrics">89.6% accuracy　 ·　 88.1% F1</div>
            <p>
              These figures describe the study evaluation. They do not establish
              clinical performance.
            </p>
            <a href={ieee} className="button">
              Read on IEEE Xplore <ArrowUpRight />
            </a>
          </>
        ) : i === 3 ? (
          <>
            <small>January — March 2026</small>
            <h2>Elite Coders Winter of Code</h2>
            <p className="lead">Open Source Contributor</p>
            <h3>API routes and queries</h3>
            <p>
              I contributed fixes to repository issues involving API route edge
              cases and database queries.
            </p>
            <h3>Repeatable builds</h3>
            <p>
              I packaged application services in Docker containers and optimized
              how the build reused cached layers.
            </p>
            <a className="button" href={github}>
              GitHub profile <ArrowUpRight />
            </a>
          </>
        ) : i === 4 ? (
          <>
            <dl>
              {skills.map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
            <p>
              See the tools in use in{" "}
              <a href="/projects/repobrain">RepoBrain</a>,{" "}
              <a href="/projects/signal-check">Signal Check</a> and{" "}
              <a href="/projects/razorrecon">RazorRecon AI</a>.
            </p>
          </>
        ) : (
          <>
            <h2>Software engineering internships</h2>
            <p>
              For opportunities or questions about my work, contact me by email.
            </p>
            <a className="lead" href={"mailto:" + email}>
              {email}
            </a>
            <div className="links">{profiles}</div>
            {download}
          </>
        )}
      </div>
    </section>
  );
}
const pages = ["", ...wings, ...projects.map((p) => "projects/" + p.slug)];
mkdirSync("projects", { recursive: true });
for (const path of pages) {
  const i = wings.indexOf(path),
    j = projects.findIndex((p) => "projects/" + p.slug === path);
  const title =
    (projects[j]?.title || names[i] || "The Engineering Museum") +
    " — Omika Gupta";
  const desc =
    projects[j]?.problem ||
    descriptions[i] ||
    "Omika Gupta, software engineering internship candidate. Explore developer tools, security, financial software and AI research.";
  const url = origin + "/" + path;
  writeFileSync(
    (path || "index") + ".html",
    "<!doctype html>" +
      renderToStaticMarkup(
        <html lang="en">
          <head>
            <meta charSet="utf-8" />
            <meta
              name="viewport"
              content="width=device-width, initial-scale=1"
            />
            <title>{title}</title>
            <meta name="description" content={desc} />
            <link rel="canonical" href={url} />
            <link rel="icon" href="/icon.svg" />
            <meta property="og:type" content="website" />
            <meta property="og:title" content={title} />
            <meta property="og:description" content={desc} />
            <meta property="og:url" content={url} />
            <meta
              property="og:image"
              content={
                origin + (j < 0 ? "/cover.jpg" : "/" + (j + 1) + ".webp")
              }
            />
            <link rel="stylesheet" href="/style.css" />
            {!path && (
              <>
                <link
                  rel="preload"
                  as="image"
                  href="/hall-small.webp"
                  media="(max-width:760px)"
                />
                <link
                  rel="preload"
                  as="image"
                  href="/hall.webp"
                  media="(min-width:761px)"
                />
              </>
            )}
          </head>
          <body>
            <Header path={path} />
            <main id="main">
              {!path ? (
                <Home />
              ) : j >= 0 ? (
                <Note i={j} />
              ) : i === 0 ? (
                <Gallery />
              ) : i === 5 ? (
                <CV />
              ) : (
                <Wing i={i} />
              )}
            </main>
            {path && (
              <footer>
                <a href="/">← Entrance</a>
                <a href="/projects">Projects</a>
                <a href="/resume">Résumé</a>
                <a href="/contact">Contact</a>
              </footer>
            )}
            <script type="module" src="/main.ts" />
          </body>
        </html>,
      ),
  );
}

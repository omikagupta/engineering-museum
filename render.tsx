import {
  Entrance,
  extra,
  titles,
  descriptions2,
  NewRoom,
  Network,
  work,
  takeaway,
} from "./rooms";
import { evidence } from "./evidence";
import { Investigation, Contents, Research, Demo } from "./studies";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { writeFileSync } from "node:fs";
import {
  ArrowRight,
  ArrowLeft,
  ArrowUpRight,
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
    Omika Gupta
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
        {["Live demo", "Public preview", "Synthetic-data demo"][i]}{" "}
        <ArrowUpRight />
      </a>
    </div>
  );
}

const summary = [
  "Find a definition, follow its file’s imports and check the exact source at one Git commit.",
  "Check a message or URL and see which details triggered a warning.",
  "Match payments to settlements and trace discrepancies to the original ledger entries.",
];
function Plate({
  i,
  dark = false,
  lazy = false,
}: {
  i: number;
  dark?: boolean;
  lazy?: boolean;
}) {
  const p = projects[i],
    src = dark ? "graph" : String(i + 1);
  return (
    <figure>
      <a
        href={"/" + src + ".webp"}
        aria-label={"Open full-size screenshot of " + p.title}
      >
        <img
          loading={lazy ? "lazy" : "eager"}
          src={"/" + src + ".webp"}
          srcSet={"/" + src + "-small.webp 640w, /" + src + ".webp 1440w"}
          sizes="(max-width:760px) 92vw, 60vw"
          alt={p.alt}
        />
      </a>
      <figcaption>
        {dark ? "RepoBrain V2 · Tomli dependency graph" : p.alt}
        <span>Full size ↗</span>
      </figcaption>
    </figure>
  );
}
function Room({ i }: { i: number }) {
  const p = projects[i];
  return (
    <article id={"room" + i}>
      <div className="frame">
        <Plate i={i} dark={i === 0} lazy={i > 0} />
      </div>
      <div>
        <small>
          0{i + 1} / {p.kind}
        </small>
        <h2>{p.title}</h2>
        <p>{summary[i]}</p>
        <p className="credit">{work[i]}</p>
        <div className="stack">{p.stack}</div>
        <a className="button" href={"/projects/" + p.slug}>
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
wings.push(...extra);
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
  "Résumé-reported experience with API routes, database queries and Docker builds during ECWoC 2026.",
  "Programming languages, frameworks, databases, testing tools and machine learning techniques.",
  "Read or download Omika Gupta’s software engineering résumé.",
  "Professional email and developer profiles for software engineering opportunities.",
];
names.push(...titles);
descriptions.push(...descriptions2);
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
          {wings.slice(0, 7).map((w, i) => (
            <a
              key={w}
              aria-current={path.split("/")[0] === w ? "page" : undefined}
              href={"/" + w}
            >
              {names[i]}
            </a>
          ))}
        </nav>
        <a href="#plan" className="map" aria-label="Floor plan menu">
          Floor plan
        </a>
      </header>
      <section id="plan" aria-labelledby="guide">
        <a className="close" href="#main" aria-label="Close menu">
          <X />
        </a>

        <h2 id="guide">Floor plan</h2>
        <div className="rooms">
          {["", ...wings].map((w, i) => (
            <a
              key={w}
              aria-current={path.split("/")[0] === w ? "page" : undefined}
              href={"/" + w}
            >
              {names[i - 1] || "Home"}
            </a>
          ))}
        </div>
        <small>Case studies</small>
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
      <Entrance />
      <div className="quick">
        <a href={github}>GitHub ↗</a>
        <a href="/skills">
          Java, Python · FastAPI, PostgreSQL · React, TypeScript
        </a>
        <a href="/research">IEEE research ↗</a>
        <a href="/experience">Open source ↗</a>
      </div>
      <div className="rule">
        <h2>Selected projects</h2>
        <a className="button" href="/projects">
          All projects <ArrowRight />
        </a>
      </div>
      <section className="spread" aria-label="Selected case studies">
        <Plate i={0} dark />
        <div className="index">
          {projects.map((p, i) => (
            <a key={p.slug} href={"/projects/" + p.slug}>
              <small>0{i + 1}</small>
              <div>
                <h3>{p.title}</h3>
                <p>{summary[i]}</p>
              </div>
              <ArrowUpRight />
            </a>
          ))}
        </div>
      </section>
      <div className="actions explore">
        {extra.map((e, i) => (
          <a key={e} href={"/" + e}>
            {titles[i]} ↗
          </a>
        ))}
      </div>
      <div className="reading">
        <small>Research　/　IEEE ICICIS 2026</small>
        <a href="/research">{paper} ↗</a>
      </div>
    </>
  );
}
function Gallery() {
  return (
    <>
      <h1 className="collectionTitle">Projects</h1>
      <section id="Exhibition" aria-label="Projects">
        <div className="heading">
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
              <button aria-label="Previous project">
                <ArrowLeft />
              </button>
              {projects.map((p, i) => (
                <a key={p.slug} aria-label={p.title} href={"#room" + i}>
                  0{i + 1}
                </a>
              ))}
              <button aria-label="Next project">
                <ArrowRight />
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

const annotations = [
  [
    [
      "A movable branch or tag resolves to one SHA before the file list is read.",
      "Each selected blob must match the pinned tree before analysis.",
      "A language-specific grammar parses retained text in a dedicated worker.",
      "Declarations and resolved imports become nodes and directed edges.",
    ],
    [
      "A completed snapshot includes source, analysis and a versioned identity.",
      "The local database writes the validated snapshot as a transaction.",
      "The graph view reads stored nodes and edges and draws a neighbourhood.",
    ],
  ],
  [
    [
      "The anonymous API accepts message text or a URL.",
      "The scanner checks normalized phrases and lexical URL features.",
      "Every matching rule produces a code, explanation and weight.",
      "The sum of the weights determines a low, review or high band.",
    ],
    [
      "SpaPhish examples are separated by year and deduplicated.",
      "Three TF-IDF classifiers are compared using a separate calibration and selection split.",
      "The frozen candidate is scored on reused Spanish email and external cohorts. No inference is enabled.",
    ],
  ],
  [
    [
      "The private API stages a batch in the authenticated workspace.",
      "Validate fields, amounts and references again when committing.",
      "Look up settlements by payment ID and check count before currency or value.",
      "Missing, duplicate, currency and amount discrepancies require separate review.",
    ],
    [
      "The recorded exception anchors the investigation.",
      "Use the underlying payment and settlement evidence for comparison.",
      "The resulting explanation must refer to supported records.",
    ],
  ],
];
const mappings = [
  [
    [0, 0, 3, 5],
    [6, 6, 7],
  ],
  [
    [0, 1, 0, 0],
    [2, 2, 4],
  ],
  [
    [1, 0, 5, 6],
    [8, 8, 8],
  ],
];
const why = [
  [
    [
      "Pinning prevents branch drift during a read.",
      "Validation keeps unrelated revisions out of the parser.",
      "The worker isolates CPU work from input handling.",
      "Static edges can be inspected without running the code.",
    ],
    [
      "A version key keeps revisions separate.",
      "Atomic writes avoid partially saved graphs.",
      "A local view reduces visual clutter.",
    ],
  ],
  [
    [
      "No account is needed for the preview.",
      "Lexical checks avoid contacting a destination.",
      "Weights let the reader inspect each contribution.",
      "Bands are review guidance, not probabilities.",
    ],
    [
      "This tests transfer across time.",
      "Separate calibration reduces selection leakage.",
      "A weak transfer result can block a release.",
    ],
  ],
  [
    [
      "Staging allows review before persistence.",
      "Rechecking protects the write boundary.",
      "A duplicate has no unique amount to compare.",
      "Keeping exceptions separate preserves the reason for review.",
    ],
    [
      "An ID gives the report a stable reference.",
      "Underlying rows let a reviewer verify the amount.",
      "Citation checks constrain generated explanations.",
    ],
  ],
];
function Diagram({ steps, i, j }: { steps: string[]; i: number; j: number }) {
  return (
    <div className="sequence">
      <ol className="diagram">
        {steps.map((f, k) => (
          <li key={f}>
            <button
              data-source={evidence[i].records[mappings[i][j][k]].source}
              data-note={annotations[i][j][k] + " " + why[i][j][k]}
              aria-pressed={k === 0}
              aria-controls={"stage" + j}
            >
              {f}
            </button>
          </li>
        ))}
      </ol>
      <p id={"stage" + j} aria-live="polite">
        {annotations[i][j][0] + " " + why[i][j][0]}
      </p>
      <a
        className="sourceJump"
        href={evidence[i].records[mappings[i][j][0]].source}
      >
        Inspect this step ↗
      </a>
    </div>
  );
}
function Architecture({ i }: { i: number }) {
  const chains = [
    [
      ["GitHub commit", "Source files", "Worker · Tree-sitter", "Static graph"],
      ["Snapshot", "IndexedDB", "React + Cytoscape.js"],
    ],
    [
      ["Text or URL", "Rule engine", "Evidence", "Risk report"],
      ["Labelled email data", "Offline classifiers", "Held-out evaluation"],
    ],
    [
      [
        "CSV records",
        "Validate rows",
        "Match transactions",
        "Flag discrepancies",
      ],
      ["Exception ID", "Source records", "Evidence-linked report"],
    ],
  ];
  const labels = [
    ["Static analysis in the browser", "Local storage and display"],
    ["Screening", "Separate research pipeline"],
    ["Reconciliation", "Investigation"],
  ];
  return (
    <section className="architecture" id="system">
      <h2>System architecture</h2>
      <p>Select a step to inspect the data flow.</p>
      {chains[i].map((steps, j) => (
        <div key={j}>
          <small>{labels[i][j]}</small>
          <Diagram steps={steps} i={i} j={j} />
        </div>
      ))}
      <p>{projects[i].design}</p>
    </section>
  );
}
function Note({ i }: { i: number }) {
  const p = projects[i],
    next = projects[(i + 1) % 3];
  const heading = (
    <div className="headline">
      <small>
        {p.kind}　 /　 {dates[i]}
      </small>
      <h1>{p.title}</h1>
      <p>{summary[i]}</p>
      <Links i={i} />
      <div className="credit">
        My work · {work[i]}
        <br />
        {p.stack}
      </div>
      <div className="scope">{p.status}</div>
    </div>
  );
  const workflow = (
    <section className="workflow">
      <h2>
        {
          [
            "Reading a repository",
            "Reading a warning",
            "Investigating a discrepancy",
          ][i]
        }
      </h2>
      <p>{p.detail}</p>
    </section>
  );
  const outcomes = (
    <section className="outcome">
      <h2>
        {["Analysis scope", "Offline evaluation", "Validation and testing"][i]}
      </h2>
      <p>{p.result}</p>
      <a className="sourceJump" href="#evidence">
        Check the evidence ↓
      </a>
    </section>
  );
  return (
    <div className={"note n" + i}>
      <Contents />
      <a className="back" href={"/projects#room" + i}>
        ← Projects
      </a>
      {i === 0 ? (
        <>
          <div className="opening">
            {heading}
            <Plate i={0} dark />
          </div>
          <div className="split">
            {workflow}
            <Plate i={0} lazy />
          </div>
          <Demo i={0} />
          <Architecture i={0} />
          {outcomes}
        </>
      ) : i === 1 ? (
        <>
          <div className="opening">
            {heading}
            <Plate i={1} />
            {workflow}
          </div>
          <Demo i={1} />
          <div className="split">
            <Architecture i={1} />
            {outcomes}
          </div>
        </>
      ) : (
        <>
          {heading}
          <Plate i={2} />
          <Demo i={2} />
          <div className="split">
            {workflow}
            {outcomes}
          </div>
          <Architecture i={2} />
        </>
      )}
      <Investigation i={i} />
      <dl className="spec">
        {[
          ["Recruiter takeaway", takeaway[i]],
          ["Lesson learned", p.lesson],
          [
            "Next investigation",
            [
              "Measure how rendering time changes with graph density at a fixed file count.",
              "Evaluate a frozen classifier once on fresh, independently collected data before reconsidering release.",
              "Compare per-payment lookups with a batched query while preserving duplicate detection.",
            ][i],
          ],

          ["Technology", p.stack],
        ].map(([k, v]) => (
          <div key={k}>
            <dt>{k}</dt>
            <dd>{v}</dd>
          </div>
        ))}
      </dl>
      <Links i={i} />
      <a className="button next" href={"/projects/" + next.slug}>
        Next project　 {next.title}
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
  "Work focused on API route edge cases, database queries and Docker layer caching.";
function CV() {
  return (
    <div className="cv">
      <div className="print">{download}</div>
      <h1>Omika Gupta</h1>
      <strong>Software Engineering Internship Candidate</strong> ·{" "}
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
                "Built rule-based screening and evaluated experimental text classifiers offline.",
                "Built CSV validation, payment reconciliation and evidence-linked reports.",
              ][i]
            }{" "}
            {p.result}
          </p>
        </div>
      ))}
      <h2>Research &amp; certifications</h2>
      <a href={ieee}>{paper}</a> · IEEE ICICIS, Pune, September 2026. Co-author.
      Table V reports 89.6% accuracy and 88.1% F1 for stacking.{" "}
      <p>
        <strong>IBM</strong> · {certs}
      </p>
    </div>
  );
}
const skillExamples: Record<string, string[]> = {
  "Primary languages": [
    "/projects/razorrecon#implementation",
    "Python decimal comparison",
  ],
  "Backend engineering": [
    "/projects/razorrecon#decisions",
    "Transaction design",
  ],
  "Frontend engineering": [
    "/projects/repobrain#system",
    "Browser architecture",
  ],
  "Engineering tools": [
    "/projects/razorrecon#checks",
    "CI and browser testing",
  ],
  "Additional exposure": [
    "/projects/signal-check#implementation",
    "NLP evaluation",
  ],
};
function Wing({ i }: { i: number }) {
  const title = [
    "",
    "About",
    "Research",
    "Open source",
    "Skills",
    "",
    "Get in touch",
  ][i];
  return (
    <section className={"folio page" + i}>
      <div className="folioTitle">
        <small>Omika Gupta　 /　 {names[i]}</small>
        <h1>{title}</h1>
      </div>
      <div className="folioBody">
        {i === 1 ? (
          <>
            <h2>Omika Gupta</h2>
            <p>
              I study computer science at Chandigarh University. I’m interested
              in how people verify the answers software gives them.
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
            <h3>Why measure physiology?</h3>
            <p>
              Time spent online gives little information about a person’s
              response to what they see. This study aligned wrist sensor
              readings with social media exposure and classified stress at three
              levels.
            </p>
            <Research />
          </>
        ) : i === 3 ? (
          <>
            <small>January — March 2026</small>
            <h2>Elite Coders Winter of Code</h2>
            <p className="lead">Open Source Contributor · Résumé-reported</p>
            <p>{experience}</p>
            <p>
              My later project work applies these skills to CSV imports,
              persistent storage and reproducible deployments.
            </p>
            <a className="button" href="/projects/razorrecon#implementation">
              RazorRecon implementation <ArrowUpRight />
            </a>
            <br />
            <a className="button" href={github}>
              GitHub profile <ArrowUpRight />
            </a>
          </>
        ) : i === 4 ? (
          <>
            <Network />
            <dl>
              {skills.map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>
                    {v}
                    {skillExamples[k] && (
                      <a className="example" href={skillExamples[k][0]}>
                        {skillExamples[k][1]} ↗
                      </a>
                    )}
                  </dd>
                </div>
              ))}
            </dl>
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
writeFileSync(
  "public/robots.txt",
  "User-agent: *\nAllow: /\nSitemap: " + origin + "/sitemap.xml\n",
);
writeFileSync(
  "public/sitemap.xml",
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
    pages
      .map((p) => "<url><loc>" + origin + "/" + p + "</loc></url>")
      .join("") +
    "</urlset>",
);
mkdirSync("projects", { recursive: true });
for (const path of pages) {
  const i = wings.indexOf(path),
    j = projects.findIndex((p) => "projects/" + p.slug === path);
  const title =
    (projects[j]?.title || names[i] || "Software engineering") +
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
            <link rel="stylesheet" href="/extension.css" />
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
              ) : i >= 7 ? (
                <NewRoom i={i - 7} degree={degree} />
              ) : i === 5 ? (
                <CV />
              ) : (
                <Wing i={i} />
              )}
            </main>

            <footer>
              <a href="/">Home</a>
              <a href="/projects">Projects</a>
              <a href="/resume">Résumé</a>
              <a href="/contact">Contact</a>
            </footer>
            <script type="module" src="/main.ts" />
          </body>
        </html>,
      ),
  );
}

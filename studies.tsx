import { Explorer, Pipeline } from "./exhibits";
import React from "react";
import { evidence } from "./evidence";
import { projects, github, ieee } from "./projects";

type Topic = [string, string, number];
const decisions: Topic[][] = [
  [
    [
      "Pin the version before reading files",
      "A branch can move between two requests. The importer resolves the ref once, obtains that commit’s tree and verifies file bytes against each Git blob. Search hits and graph citations now agree on a version. Seeing a later change requires a new import.",
      0,
    ],
    [
      "Parse the structure, then resolve names",
      "A text pattern can match an import inside a comment. Tree-sitter uses a language grammar to build a concrete syntax tree in WebAssembly. The analyser walks named nodes to extract an AST-like model of scopes, declarations and locations. This costs grammar downloads and traversal work. Syntax alone cannot decide which code runs.",
      4,
    ],
    [
      "Keep long work off the UI thread",
      "Fetching is asynchronous, but parsing can still block input. A dedicated worker processes source away from React. Messages copy data across the boundary and worker startup has a cost. A single-operation guard prevents overlapping imports. Abort signals and a 15-second analysis deadline terminate the worker before a partial result is saved.",
      2,
    ],
    [
      "Persist a complete snapshot",
      "IndexedDB can commit structured records asynchronously. A synchronous localStorage design would require serializing the graph on the UI thread. The save transaction checks capacity and validates the result. The browser can evict data, and clearing a snapshot also removes its reading progress.",
      6,
    ],
    [
      "Keep public analysis in the browser",
      "A hosted worker could support larger imports and shared caches. The public build instead distributes static assets and uses the reader’s CPU and storage. This avoids a hosted analysis service but makes performance device-dependent. GitHub still receives anonymous requests. The separate FastAPI and PostgreSQL edition has a different trust boundary.",
      9,
    ],
  ],
  [
    [
      "Keep screening explainable",
      "A visitor needs to know why a message was flagged. The public path normalizes the text, adds weights for visible indicators and returns explanations. A fixed rule can catch an urgent request in legitimate correspondence and miss unfamiliar phrasing. A model was evaluated separately before any serving decision.",
      0,
    ],
    [
      "Read the URL without visiting it",
      "The parser examines the scheme, host, port and authority. An IP address or unusual port adds evidence. No destination request is needed, so the service cannot see redirects, attachments or the final page. A quiet result leaves sender identity unresolved.",
      1,
    ],
    [
      "Evaluate transfer before deployment",
      "A high score on one corpus cannot justify automatic screening on a new channel. The experiment froze thresholds and measured performance on different sources. Abstention limits unsupported predictions at the expense of coverage. The documented acceptance gates kept the inference path disabled.",
      3,
    ],
    [
      "Preserve deletions through restore",
      "Restoring an old encrypted database could resurrect deleted history. The private design records deletions in a separate ledger with an independent witness. Recovery reconciles tombstones and expiration before access resumes. The extra stores and recovery approvals need separate operational checks.",
      7,
    ],
  ],
  [
    [
      "Stage before committing",
      "Malformed CSV must not leave partial financial records. The preview parses fields and stages a batch. Confirmation locks the workspace and validates again because another import could have changed the database. A second pass costs time but catches conflicts before writing.",
      1,
    ],
    [
      "Compare decimal amounts exactly",
      "Binary floating point can introduce rounding differences. The backend converts decimal strings to Decimal and compares them exactly. A one-cent variance remains visible. Fees and adjustments require their own explanation instead of disappearing inside a tolerance.",
      6,
    ],
    [
      "Make retries identifiable",
      "A retried run should not create a second investigation. The service derives a run identity from an idempotency key or serialized snapshot. An organization-scoped PostgreSQL advisory lock protects the lookup and persistence path. Competing requests for the same run can wait.",
      7,
    ],
    [
      "Separate accounting from explanation",
      "The matcher owns classification and amounts. Investigation code receives evidence tied to records. A structured response must cite supported references before a report can use it. That restricts what an explanation can say, while keeping the original calculation independently checkable.",
      8,
    ],
  ],
];
const detail: Topic[][] = [
  [
    [
      "What the graph can prove",
      "A definition creates a containment edge. A resolved local import connects two modules. A reference to an external dependency, an ambiguous path or a missing file does not justify an invented edge. The prepared Tomli snapshot also contains symbol imports. Browser-imported Python exposes only CONTAINS and IMPORTS.",
      5,
    ],
    [
      "Language boundaries",
      "Python uses package context. JavaScript and TypeScript resolve supported relative ES imports, excluding CommonJS, aliases and dynamic imports. Java requires a unique declared top-level type for an explicit import. C and C++ follow exact relative quoted includes. Build flags, runtime dispatch and linker resolution remain outside the graph.",
      3,
    ],
    [
      "Resource and failure budgets",
      "One import allows 10,000 tree entries, 40 source fetch attempts, 128 KiB per file and 2 MiB of retained source. The import deadline is 30 seconds, separate from analysis. Anonymous GitHub quotas can be shared. On a truncated tree, cancellation or hash mismatch, the previous snapshot remains available.",
      1,
    ],
    [
      "Storage and privacy",
      "The library holds five completed imports alongside Tomli. Restore checks record validity. Re-import can reopen a pinned version. Source stays in this browser unless removed or evicted. The importer checks supported licences, skips symlinks and treats downloaded code as data without executing it.",
      6,
    ],
  ],
  [
    [
      "Features and training",
      "SpaPhish v5 supplied Spanish emails. Normalized template fingerprints removed overlaps before chronological splitting. Through 2023, 565 messages trained three candidates. Word TF-IDF with logistic regression used one- and two-word features. Character TF-IDF used three- to five-character sequences with logistic regression or a linear SVM.",
      2,
    ],
    [
      "Selection and calibration",
      "The 2024 data was split into 141 messages for sigmoid calibration and 142 for candidate and threshold selection. The character SVM won selection with 0.991 average precision. Threshold tuning assigned a missed positive three times the cost of a false alarm. The threshold was frozen before evaluation.",
      3,
    ],
    [
      "What the errors mean",
      "On the reused 2025 Spanish holdout, 390 of 478 messages were positive. At the chosen threshold, 336 were correctly flagged, 5 legitimate messages were flagged and 54 positives were missed. Precision was 0.985 and recall 0.862. Their harmonic mean was 0.919 F1. Average precision summarizes ranking across thresholds and was 0.990 here.",
      4,
    ],
    [
      "Why inference was declined",
      "Word logistic regression reached 0.932 F1 on that same holdout. On original English email, SVM average precision fell to 0.286. Counting abstentions as misses left Spanish effective recall at 0.792 against a minimum of 0.80. Ten-bin calibration error was 0.115 against a maximum of 0.05. Representative independent holdouts were missing.",
      3,
    ],
    [
      "Account and API boundaries",
      "The anonymous preview excludes accounts. The private implementation uses scrypt, opaque server sessions, Secure HttpOnly SameSite cookies, origin and CSRF checks, and owner-scoped database access. Assessment history expires after 30 days. Submitted text is excluded from persisted history. The public API uses no-store responses.",
      5,
    ],
    [
      "Operational acceptance",
      "The full profile requires encrypted archives, separate keys and verified restore authorization. The 24-hour recovery point and four-hour recovery time are targets. The release audit withheld acceptance for public ingress and firewall evidence, private staging and production inference. A working preview closes none of those gates.",
      8,
    ],
  ],
  [
    [
      "Request to transaction",
      "FastAPI resolves the account dependency, checks the request origin and an operations role, then opens a session scoped to the organization and actor. Confirmation writes financial rows, import references and audit entries together. The route rolls back on a conflicting write and returns HTTP 409.",
      2,
    ],
    [
      "How records relate",
      "An organization scopes business identifiers. Merchants have orders, payments reference orders and settlements reference payments. Import records connect a batch to business IDs. Alembic versions introduce the import tables and tenant isolation. Migration tests upgrade, downgrade and re-upgrade a seeded PostgreSQL schema.",
      4,
    ],
    [
      "Where an exception comes from",
      "The engine visits payments in ID order and looks up settlements by payment ID. Zero rows means missing, more than one means duplicate. Only then does it compare currency and amount. This avoids silently picking a settlement. Per-payment lookups are a scaling concern to measure before larger imports.",
      5,
    ],
    [
      "Account and deployment boundaries",
      "The security branch uses argon2-cffi PasswordHasher with its Argon2id default, email challenges and rate-limited account attempts. Role checks and row-level isolation address different risks. The private Docker Compose profile has a separate HTTPS verification drill. Public SMTP, TLS renewal and off-host recovery still require target evidence.",
      9,
    ],
    [
      "What the evaluation tested",
      "On synthetic fixtures, 97 amount checks and 152 reference checks passed, and the validator rejected 108 adversarial responses. The report records zero provider calls. These figures test the validator, not live model quality or production throughput.",
      8,
    ],
  ],
];
const tests = [
  "The Pages workflow built the static app and passed 59 Playwright checks. The suite includes cancellation before publishing a snapshot. The release audit recorded a Chrome desktop cold load of 1,217 ms, immediate reload of 172 ms and 350 ms from file selection to visible graph canvas. These were single headless observations on Windows with uncontrolled network conditions. The 390 px check used a viewport, not a phone.",
  "The recorded CI run passed 72 backend tests, five component tests and seven browser checks. These cover software behavior. The offline evaluation is a separate record, and neither establishes production acceptance.",
  "CI on the security branch passed 215 Pytest tests with 11 warnings, covering both unit behavior and integration with PostgreSQL 16. Vitest passed 15 tests across four files. Playwright passed 18 checks and skipped six repeated desktop-only scenarios. The earlier release report lists 194 and 11 for the first two suites. The linked job logs record the later revision.",
];
function Part({ i, row }: { i: number; row: Topic }) {
  const [title, copy, key] = row;
  return (
    <details className="part">
      <summary>{title}</summary>
      <p>{copy}</p>
      <a href={evidence[i].records[key].source}>Inspect implementation ↗</a>
    </details>
  );
}
export function Investigation({ i }: { i: number }) {
  const e = evidence[i],
    p = projects[i];
  return (
    <div className="investigation">
      <section id="decisions">
        <h2>Engineering decisions</h2>
        <p>
          These trade-offs are my retrospective assessment. The linked code
          shows what was implemented.
        </p>
        {decisions[i].map((row) => (
          <Part key={row[0]} i={i} row={row} />
        ))}
      </section>
      <section id="implementation">
        <h2>Inside the implementation</h2>
        <figure className="code">
          <figcaption>
            <a href={e.excerptUrl}>{e.file} ↗</a>
          </figcaption>
          <pre>
            <code>{e.excerpt}</code>
          </pre>
        </figure>
        {detail[i].map((row) => (
          <Part key={row[0]} i={i} row={row} />
        ))}
      </section>
      <section id="checks">
        <h2>Testing and reliability</h2>
        <p>{tests[i]}</p>
        <div className="joblinks">
          {e.jobs.map((job) => (
            <a key={job.url} href={job.url}>
              {job.label} ↗
            </a>
          ))}
        </div>
      </section>
      <section id="evidence">
        <h2>Engineering evidence</h2>
        <p>{e.check}</p>
        <div className="joblinks">
          <a href={github + "/" + p.repo}>Repository ↗</a>
          <a href={e.run}>CI run ↗</a>
          <a href={p.demo}>Open demo ↗</a>
        </div>
        <details>
          <summary>Source, tests and records · {e.sha.slice(0, 8)}</summary>
          {e.records.map((r) => (
            <div className="record" key={r.claim}>
              <a href={r.source}>{r.claim} ↗</a>
              <a aria-label={"Test for " + r.claim} href={r.test}>
                Test
              </a>
              <a aria-label={"Record for " + r.claim} href={r.doc}>
                Record
              </a>
              {r.pr && <a href={r.pr}>PR #{r.pr.split("/").pop()}</a>}
            </div>
          ))}
        </details>
      </section>
    </div>
  );
}
export function Contents() {
  return (
    <nav className="contents" aria-label="Case study sections">
      {[
        ["demo", "Demo"],
        ["system", "Architecture"],
        ["decisions", "Decisions"],
        ["implementation", "Code"],
        ["checks", "Tests"],
        ["evidence", "Evidence"],
      ].map(([id, k]) => (
        <a href={"#" + id} key={id}>
          {k}
        </a>
      ))}
    </nav>
  );
}
const steps = [
  [
    "Ingest",
    "hukkin/tomli · 43a86ade",
    "The prepared snapshot records 14 analysed files at this commit. All four views read the same stored version.",
  ],
  [
    "Parse",
    "src/tomli/_parser.py · 703–776",
    "The snapshot identifies parse_value as a function in tomli._parser. The source range gives a reader an exact place to check.",
  ],
  [
    "Extract",
    "_parser.py · lines 13 and 30",
    "The import records on line 13 point to tomli._re. Line 30 points to tomli._types. Repeated targets are grouped here.",
  ],
  [
    "Graph",
    "94 nodes · 101 edges",
    "The complete graph also includes containment and symbol imports. This view shows two module targets. Arrows denote static imports, not function calls.",
  ],
];
export function Demo({ i }: { i: number }) {
  return (
    <>
      <div className="comparison">
        <div>
          <small>Before</small>
          {
            [
              "Search scattered files on a moving branch.",
              "Decide whether a warning is credible without knowing its cause.",
              "Scan two ledgers by eye for an unexplained shortfall.",
            ][i]
          }
        </div>
        <div>
          <small>After</small>
          {
            [
              "Follow a directed import to its pinned source.",
              "Inspect the phrases behind a review recommendation.",
              "Trace a variance back to its payment ID and exact amount.",
            ][i]
          }
        </div>
      </div>
      <section className="lab" id="demo">
        <small>
          {["Prepared sample", "Fictional message", "Synthetic records"][i]}
        </small>
        <h2>
          {
            [
              "Trace a Tomli import",
              "What triggered the warning?",
              "Reconcile a payment",
            ][i]
          }
        </h2>
        {i === 0 ? (
          <>
            <p>
              Choose the shipped Tomli snapshot or a second example from this
              portfolio. Both are guided excerpts. The browser is not fetching a
              repository or running a new parser here.
            </p>
            <Explorer />
            <div className="trace">
              {steps.map(([label, title, explanation], j) => (
                <details key={label} name="trace" open={j === 0}>
                  <summary>
                    0{j + 1}　{label}
                  </summary>
                  <div>
                    <strong>{title}</strong>
                    <p>{explanation}</p>
                    {j === 3 && (
                      <svg
                        viewBox="0 0 470 135"
                        role="img"
                        aria-label="tomli._parser imports tomli._re and tomli._types"
                      >
                        <g fill="none" stroke="currentColor" strokeWidth="1.5">
                          <path d="M157 67H217V29H298m-9 -6 9 6-9 6M217 67V105H298m-9 -6 9 6-9 6" />
                        </g>
                        <g fill="currentColor" fontSize="19">
                          <text x="4" y="73">
                            tomli._parser
                          </text>
                          <text x="310" y="35">
                            tomli._re
                          </text>
                          <text x="310" y="111">
                            tomli._types
                          </text>
                        </g>
                      </svg>
                    )}
                  </div>
                </details>
              ))}
            </div>
            <div className="joblinks">
              <a href={evidence[0].records[8].source}>Snapshot JSON ↗</a>
              <a href="https://github.com/hukkin/tomli/blob/43a86ade8b795c6ef9b4ec53372a607cd1ed426f/src/tomli/_parser.py#L703-L776">
                Read parse_value ↗
              </a>
            </div>
          </>
        ) : i === 1 ? (
          <>
            <p>
              The public scanner marked a harmless reading-group reminder for
              review. Toggle two phrases to inspect a local illustration of the
              message rules. No text is sent.
            </p>
            <label>
              Fictional notice{" "}
              <select id="preset">
                <option value="rush">Urgent reminder</option>
                <option value="prompt">Calendar invitation</option>
                <option value="plain">Plain reminder</option>
                <option value="custom" disabled>
                  Custom
                </option>
              </select>
            </label>
            <fieldset id="signals">
              <legend>Include in the fictional notice</legend>
              <label>
                <input type="checkbox" defaultChecked /> Urgent
              </label>
              <label>
                <input type="checkbox" /> Click here
              </label>
            </fieldset>
            <output id="signalResult" aria-live="polite">
              Urgent — the museum reading group meets tomorrow. Time pressure
              adds one point. Review recommended.
            </output>
            <p>
              One or two points trigger review. Three or more reach the high
              band. This two-rule example cannot establish whether a message is
              safe.
            </p>
          </>
        ) : (
          <>
            <p>
              The first three payment examples use synthetic preview data. Row
              1054 adds a deliberately invalid settlement. Select a payment
              below the report and edit its settlement to test exact matching,
              or leave it blank to model a missing record. The local example
              assumes a single currency and at most one settlement.
            </p>
            <div id="batch"></div>
            <div id="ledger">
              <label>
                Payment
                <select id="payment">
                  <option value="8500.00">PAY-1042 · 8,500.00</option>
                  <option value="12450.00">PAY-1048 · 12,450.00</option>
                  <option value="3200.00">PAY-1053 · 3,200.00</option>
                </select>
              </label>
              <label>
                Settlement (INR)
                <input
                  id="settled"
                  type="text"
                  inputMode="decimal"
                  maxLength={20}
                  defaultValue="8500.00"
                />
              </label>
            </div>
            <output aria-live="polite" id="matchResult">
              Matched · no variance
            </output>
            <p>
              Try 8500.001 for a rejected amount. Missing is different from
              zero. This example uses integer paise. The Python backend uses
              Decimal.
            </p>
          </>
        )}
        <noscript>
          Use the linked application for the interactive version.
        </noscript>
      </section>
    </>
  );
}
export function Research() {
  return (
    <>
      <h3>Protocol and labelling</h3>
      <p>
        Table II describes 200 undergraduate engineering students aged 18–25,
        monitored for 60 minutes each. A 10–12 minute resting baseline preceded
        exposure to different types of social media content. Sensor readings
        were aligned with exposure timestamps. Thresholds and baseline
        deviations assigned low, moderate and high stress labels.
      </p>
      <h3>From signal to prediction</h3>
      <p>
        Low-pass and band-pass filters, smoothing, motion filtering and removal
        of corrupt values preceded feature extraction. Table III lists heart
        rate summaries, heart-rate variability (SDNN and RMSSD), skin
        conductance peaks and means, temperature change and motion variance and
        energy.
      </p>
      <Pipeline />
      <p>
        Logistic regression, a support vector machine and a random forest
        supplied complementary predictions. Voting averaged weighted
        probabilities. Stacking combined predictions through a learned model.
        The paper describes a stratified 80/20 split but does not establish a
        participant-disjoint split or give a complete smartphone feature list.
        Exposure timing is documented. Screen time and application activity
        appear in future work.
      </p>
      <h3>Reported model comparison</h3>
      <figure className="chart">
        <figcaption>Table V · Percent, 0–100 scale</figcaption>
        <table>
          <thead>
            <tr>
              <th>Model</th>
              <th>Accuracy</th>
              <th>F1</th>
            </tr>
          </thead>
          <tbody>
            {[
              ["Logistic regression", 82.1, 79.9],
              ["SVM", 84.7, 82.3],
              ["Random forest", 87.6, 86.1],
              ["Voting", 87.3, 86.4],
              ["Stacking", 89.6, 88.1],
            ].map(([name, a, b]) => (
              <tr key={name}>
                <th scope="row">{name}</th>
                {[a, b].map((n, j) => (
                  <td key={j}>
                    {n}%<span style={{ width: n + "%" }} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </figure>
      <p>
        Table V reports 89.6% accuracy and 88.1% F1 for stacking. Table VI shows
        412 correct classifications out of 450, about 91.6%. The paper does not
        reconcile these numbers. The chart reproduces Table V as reported.
      </p>
      <h3>Where the evidence stops</h3>
      <p>
        The narrow cohort, controlled exposure, threshold-derived labels and
        potential overfitting limit generalization. This is a study of risk
        indicators, not a clinical assessment. Omika Gupta is listed as a
        co-author. The paper does not allocate individual implementation tasks.
      </p>
      <a className="button" href={ieee}>
        Read on IEEE Xplore ↗
      </a>
    </>
  );
}

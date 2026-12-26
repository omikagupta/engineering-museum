import React from "react";
import { collection, github, linkedin } from "./projects";
const scenarios = [
  [
    "First read",
    "GET /api/v1/products · member",
    "200 · Product service",
    "The cache is empty. The response is saved under the identity and path.",
    6,
  ],
  [
    "Repeat read",
    "GET /api/v1/products · same member",
    "200 · Cache hit",
    "A cached response avoids a second service call.",
    5,
  ],
  [
    "Wrong role",
    "GET /api/v1/users · member",
    "403 · Forbidden",
    "The users route requires an administrator. The request stops at the role check.",
    3,
  ],
  [
    "Quota used",
    "GET /api/v1/products · ninth request",
    "429 · Quota exceeded",
    "The session allows eight requests per identity, including rejected attempts.",
    2,
  ],
  [
    "Open circuit",
    "GET /api/v1/products · member",
    "503 · Circuit open",
    "Two upstream failures open the breaker for three subsequent ticks. This request skips the cache and service.",
    4,
  ],
] as const;
function Gateway() {
  return (
    <div className="apparatus gateway">
      <small>Browser simulation · Choose a request</small>
      <div className="switches">
        {scenarios.map(([label, route, result, reason, count], i) => (
          <button
            key={label}
            data-count={count}
            data-route={route}
            data-result={result}
            data-reason={reason}
            aria-pressed={i === 0}
          >
            {label}
          </button>
        ))}
      </div>
      <code id="endpoint">{scenarios[0][1]}</code>
      <ol>
        {["Find route", "Quota", "Role", "Breaker", "Cache", "Service"].map(
          (x, i) => (
            <li key={x} style={{ animationDelay: i * 160 + "ms" }}>
              {x}
            </li>
          ),
        )}
      </ol>
      <div aria-live="polite">
        <strong>{scenarios[0][2]}</strong>
        <p>{scenarios[0][3]}</p>
      </div>
      <details>
        <summary>Separate flow · Creating a user</summary>
        <p>
          A successful simulated POST queues user.created. A failed delivery
          retries once. A second failure moves the event to the dead-letter
          queue.
        </p>
      </details>
    </div>
  );
}
function Screening() {
  return (
    <div className="apparatus notice">
      <small>Fictional notice · Select a phrase</small>
      <blockquote>
        <button
          aria-pressed="true"
          data-reason="Urgency can push someone to act before checking the sender. A genuine reminder can also sound urgent."
        >
          Urgent
        </button>{" "}
        — the museum reading group meets tomorrow.{" "}
        <button
          aria-pressed="false"
          data-reason="The invitation asks you to follow a link without explaining its destination. This illustration contains no actual link."
        >
          Click here
        </button>{" "}
        for the calendar.
      </blockquote>
      <p aria-live="polite">
        Urgency can push someone to act before checking the sender. A genuine
        reminder can also sound urgent.
      </p>
      <div className="outcomeText">
        <small>Illustrative report</small>
        <strong>Review the invitation</strong>Time pressure and a link prompt
        warrant a closer look. Neither proves fraud.
      </div>
    </div>
  );
}
const rows = [
  [
    "1042",
    "8,500.00",
    "8,500.00",
    "Matched",
    "Both records have the same ID and amount.",
  ],
  [
    "1048",
    "12,450.00",
    "12,150.00",
    "Short",
    "The settlement is ₹300.00 below the payment. Check the source records before assigning a cause.",
  ],
  [
    "1053",
    "3,200.00",
    "—",
    "Missing",
    "No settlement appears for this payment. A missing record is different from a zero amount.",
  ],
  [
    "1054",
    "50.00",
    "50.001",
    "Invalid",
    "The settlement exceeds two decimal places. Reject it before comparing amounts.",
  ],
];
function Ledger() {
  return (
    <div className="apparatus balances">
      <small>Synthetic ledgers · INR · Select a row</small>
      <div className="columns">
        <span>ID</span>
        <span>Payment</span>
        <span>Settlement</span>
        <span>Finding</span>
      </div>
      {rows.map(([id, p, s, state, reason], i) => (
        <button
          className="columns"
          key={id}
          data-reason={reason}
          data-result={id + " · " + state}
          aria-pressed={i === 1}
        >
          <span>{id}</span>
          <span>{p}</span>
          <span>{s}</span>
          <span>{state}</span>
        </button>
      ))}
      <div className="outcomeText" aria-live="polite">
        <small>Example report · 1 match, 2 exceptions, 1 invalid row</small>
        <strong>1048 · Short</strong>
        <p>{rows[1][4]}</p>
      </div>
    </div>
  );
}
const copy = [
  [
    "Multiple services need a consistent way to receive, control and process requests.",
    "I adapted Pushpit’s Node.js gateway into a browser simulation. I added role fixtures, failure controls and exportable traces. The original microservices run separately.",
  ],
  [
    "Suspicious messages are easier to evaluate when the warning signs are explained.",
    "I built rule-based text and URL screening with explanations for each warning. The full service protects saved history with authenticated sessions. The public preview uses rules. The offline classifiers did not pass release checks.",
  ],
  [
    "Financial reconciliation becomes difficult when records disagree.",
    "I built a FastAPI workflow that validates CSV rows, compares exact amounts and links exceptions to PostgreSQL records. The authenticated service uses Alembic migrations. The public demo uses synthetic data.",
  ],
];
export function Exhibits() {
  return (
    <>
      {[3, 1, 2].map((i, j) => {
        const p = collection[i];
        return (
          <section className={"feature show show" + j} id={p.slug} key={p.slug}>
            <div className="caption">
              <small>
                0{j + 2}　/　{p.kind}
              </small>
              <a href={"/projects/" + p.slug}>Full case study ↗</a>
            </div>
            <div className="featureGrid">
              <div>
                <h2>{p.title}</h2>
                <p className="statement">{copy[j][0]}</p>
                <p>{copy[j][1]}</p>
                <div className="doors">
                  <a href={"/projects/" + p.slug}>Case study ↗</a>
                  <a href={p.demo}>
                    {["Simulation", "Public preview", "Synthetic demo"][j]} ↗
                  </a>
                  <a href={github + "/" + p.repo}>GitHub ↗</a>
                </div>
              </div>
              {j === 0 ? <Gateway /> : j === 1 ? <Screening /> : <Ledger />}
            </div>
            <details className="still">
              <summary>View {p.title} screenshot</summary>
              <a href={"/" + (i + 1) + ".webp"}>
                <img src={"/" + (i + 1) + ".webp"} loading="lazy" alt={p.alt} />
              </a>
            </details>
          </section>
        );
      })}
    </>
  );
}
export function Closing() {
  return (
    <section className="closing">
      <h2>
        LET’S WORK
        <br /> TOGETHER.
      </h2>
      <p>Available for software engineering internship opportunities.</p>
      <div className="doors">
        <a href="/resume">View résumé ↗</a>
        <a href={github}>GitHub ↗</a>
        <a href={linkedin}>LinkedIn ↗</a>
        <a href="/contact">Contact ↗</a>
      </div>
    </section>
  );
}

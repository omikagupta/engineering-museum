import { adaptations } from "./adaptations.ts";
export const github = "https://github.com/omikagupta";
export const projects = [
  {
    slug: "repobrain",
    title: "RepoBrain V2",
    kind: "Developer tools",
    repo: "RepoBrain",
    demo: "https://omikagupta.github.io/RepoBrain/",
    alt: "RepoBrain static dependency graph",
    problem:
      "Where do you start in an unfamiliar codebase? RepoBrain connects definitions and imports to the exact lines behind them.",
    stack:
      "React · TypeScript · Tree-sitter · Cytoscape.js · Web Workers · IndexedDB",
    flow: ["Pinned commit", "Worker + WASM", "Source graph"],
    goal: "Let a reader follow the same version of a project from a high-level roadmap down to one function, without setting up a backend.",
    design:
      "A public GitHub import resolves to a commit. A Web Worker parses selected files with Tree-sitter. React reads the saved snapshot from IndexedDB and Cytoscape.js draws the graph.",
    detail:
      "In the Tomli sample, search for parse_value in Analyse. Check the cited source, then switch to Learn to follow the project roadmap. Progress stays in this browser.",
    limit:
      "Imports cover Python, JavaScript, TypeScript, Java, C and C++. Resource limits, cancellation and concurrency controls keep the browser responsive during imports. Source is parsed without execution, so dynamic calls can be missing.",
    result:
      "The browser analyses Python, Java, JavaScript, TypeScript, C and C++. The public build requires no hosted analysis backend.",
    lesson:
      "A graph is most useful when every connection gives the reader a way back to the source.",
    status:
      "Try Tomli or import a bounded public repository. Private workspaces require the separate local backend.",
  },
  {
    slug: "signal-check",
    title: "Signal Check",
    kind: "Security engineering",
    repo: "ai-scam-phishing-detector",
    demo: "https://ai-scam-phishing-detector-lyart.vercel.app/scan",
    alt: "Signal Check screening result with evidence and guidance",
    problem:
      "A suspicious message demands a quick decision. Signal Check explains which words and URL features deserve a closer look.",
    stack:
      "Python · FastAPI · React · PostgreSQL · Docker · Scikit-learn · NLP · SVM",
    flow: ["Message or URL", "Rule matches", "Risk evidence"],
    goal: "Show the evidence behind a warning while keeping suspicious destinations unopened.",
    design:
      "In the full application, Nginx routes requests from React to FastAPI. The screening engine maps text patterns and lexical URL features to rules. PostgreSQL stores account history.",
    detail:
      "Paste a sample message or URL, review the matched clues, then use the explanation to decide what to verify separately. The scikit-learn experiments run separately from the screening path, so a research score cannot be mistaken for live detection accuracy.",
    limit:
      "Skipping redirects and destination requests protects privacy but leaves hidden content unexamined. The full service uses authentication, session management, owner-scoped queries, CSRF checks and secure session cookies. Retention policies and encrypted backups support recovery targets of 24 hours for data loss and four hours for service restoration.",
    result:
      "Character SVM on SpaPhish achieved 0.991 average precision on selection data and 0.919 F1 on the reused Spanish 2025 holdout. Inference was not approved.",
    lesson:
      "A rule can identify a reason for caution. An empty result cannot establish that a link is safe.",
    status:
      "Anonymous screening uses rules. Accounts and model inference are disabled. Firewall acceptance remains pending.",
  },
  {
    slug: "razorrecon",
    title: "RazorRecon AI",
    kind: "Financial systems",
    repo: "razorrecon-ai",
    demo: "https://razorrecon-ai.vercel.app/#synthetic-demo",
    alt: "Maritime Ledger public reconciliation workspace introduction",
    problem:
      "When payments and settlements disagree, finance teams need to trace each discrepancy back to its ledger entries.",
    stack: "Python · FastAPI · React · PostgreSQL · Alembic · Docker",
    flow: ["CSV validation", "Ledger matching", "Human review"],
    goal: "Give reviewers a reproducible account of missing settlements and amount differences across maritime payment records.",
    design:
      "React presents a queue of exceptions. FastAPI validates uploaded records and runs deterministic matching. PostgreSQL retains reconciliation data for investigation and reporting.",
    detail:
      "Upload a CSV and validate transaction records. Matching distinguishes matched amounts, amount mismatches and missing settlements. Investigators can filter exceptions by severity and follow transaction IDs back to evidence for a report.",
    limit:
      "AI can help explain an exception, but it never decides the financial result. Separating calculation from explanation adds validation work and keeps monetary decisions reproducible. Argon2id password hashing, email verification and rate limiting protect the full service.",
    result:
      "Security branch CI recorded 215 Pytest, 15 Vitest and 18 Playwright passes. The Pytest total includes unit and integration tests.",
    lesson:
      "Keeping the calculation independent lets a reviewer challenge a narrative without changing the ledger.",
    status:
      "Maritime Ledger exposes synthetic records. The protected workspace and its security controls are documented on a separate branch, not demonstrated by this public page.",
  },
];
export const skills = [
  ["Primary languages", "Java, Python"],
  [
    "Backend engineering",
    "FastAPI, REST APIs, PostgreSQL, database design, Alembic",
  ],
  [
    "Frontend engineering",
    "React, TypeScript, JavaScript, IndexedDB, Cytoscape.js",
  ],
  [
    "Engineering tools",
    "Git, Docker, Linux, CI/CD, Pytest, Vitest, Playwright",
  ],
  [
    "CS fundamentals",
    "Data structures and algorithms, OOP, operating systems, DBMS, computer networks",
  ],
  [
    "Additional exposure",
    "Machine learning, NLP, scikit-learn, SVM, ensemble learning, C++, SQL, MySQL, MongoDB, pgvector, Tree-sitter",
  ],
];
export const leetcode = "https://leetcode.com/u/Omika13/";
export const paper =
  "A Machine Learning Framework for Stress Detection During Social Media Usage Using Wearable Physiological Signals";
export const ieee = "https://ieeexplore.ieee.org/document/11780942";
export const linkedin = "https://www.linkedin.com/in/omika-gupta-7b3409321/";
export const email = "omika1321gupta@gmail.com";

export const collection = [...projects, ...adaptations];

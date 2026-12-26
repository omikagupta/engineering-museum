export const adaptations = [
  {
    slug: "api-gateway",
    title: "API Gateway",
    kind: "Backend systems",
    repo: "API-Gateway",
    demo: "https://api-gateway-omika.vercel.app/",
    sha: "1c448eacad5f9fad040b653de318bb51782c1f71",
    engine: "console/engine.mjs",
    ui: "console/app.mjs",
    tests: "console/engine.test.mjs",
    alt: "API Gateway introduction and request path",
    screen: "Request history, event queue and route catalogue",
    stack: "JavaScript · HTML · CSS · sessionStorage",
    problem:
      "Why does the same route return a cached result for one caller and a denial for another?",
    scope:
      "Browser simulation of a Node.js gateway. No credentials, live upstream traffic or broker.",
    work: "I adapted Pushpit’s Node.js gateway into a browser console with simulated roles, failure controls and exportable traces.",
    steps: [
      [
        "Route lookup",
        "The console matches method and path against five route definitions. Unknown identities become anonymous. The per-identity quota counts even rejected attempts. Request nine exceeds the eight-request allowance.",
      ],
      [
        "Access policy",
        "After the quota check, an unknown route yields 404. A missing identity can return 401. A member attempting an admin operation receives 403. Partner access uses a separate fixture.",
      ],
      [
        "Breaker & cache",
        "Two upstream failures open the service circuit for three subsequent ticks. A later request can probe recovery. Eligible product reads look up identity plus path only after the breaker check.",
      ],
      [
        "Response trace",
        "Each completion records a status, payload and ordered trace. Successful user creation queues a user.created event. A failed delivery is retried once, then dead-lettered on another failure.",
      ],
    ],
    exercise:
      "In Requests, send the product GET twice as a member. Compare the miss and hit. Then request the users route with the same role and inspect the rejection.",
    decision:
      "Checking role before cache lookup makes the rejection visible even after a successful read. Including the fixture identity in the cache key separates roles, but two real users could share a role. The imported backend disables authenticated response caching pending stronger isolation tests.",
    limit:
      "Logical ticks make failures repeatable. They cannot model elapsed-time recovery or broker durability. A useful next test would vary the caller and invalidate cached entries after a write.",
    proof:
      "Six engine tests cover roles, partner scope, cache separation, quota and routing, breaker recovery and event retries.",
    lesson:
      "Trace a rejection through policy order before diagnosing an upstream outage.",
  },
  {
    slug: "distributed-crawler",
    title: "Distributed Crawler",
    kind: "Distributed systems",
    repo: "distributed-crawler-",
    demo: "https://distributed-crawler-omika.vercel.app/",
    sha: "d00d5bb18e2175cfecec2d53dbc8cb68a277b4cb",
    engine: "lab/engine.mjs",
    ui: "lab/app.mjs",
    tests: "lab/engine.test.mjs",
    alt: "Distributed Crawler introduction with frontier and worker slots",
    screen: "Scheduler, page index, activity and comparison workspace",
    stack: "JavaScript · HTML · CSS · Set · sessionStorage",
    problem:
      "How do you avoid revisiting a page when several paths lead to it, while keeping a crawl within budget?",
    scope:
      "Deterministic browser simulation on fictional sites. The imported Go coordinator, Redis frontier and PostgreSQL index stay offline.",
    work: "I adapted the scheduling workflow from Pushpit’s Go crawler into a browser lab with a searchable index and worker comparisons.",
    steps: [
      [
        "Seed",
        "The root enters a FIFO frontier at depth zero and is marked seen. A task records its path, depth and attempt number.",
      ],
      [
        "Schedule",
        "Each tick takes up to six slots, bounded by the remaining record budget. A whole batch is selected before newly discovered links can run.",
      ],
      [
        "Resolve",
        "A blocked fixture yields ROBOTS. A transient 503 requeues the task once without consuming a completed record. Missing pages produce a final 404.",
      ],
      [
        "Index & expand",
        "Every final result is recorded. Only 200 responses count as indexed. Below the depth limit, each unseen link is marked before enqueueing. The seen set suppresses repeated paths and cycles.",
      ],
    ],
    exercise:
      "Choose Compare and set depth to three. Look at the indexed count alongside the tick count. Extra slots can sit idle while the root is still the only known page.",
    decision:
      "Deduplicating at discovery keeps repeated links out of the queue. Explicit retry tasks bypass that check so a temporary error can recover. The set consumes memory proportional to the number of distinct paths.",
    limit:
      "A tick groups sequential JavaScript operations. It measures scheduling rounds, not parallel network throughput. A next experiment could model variable page costs and compare idle slots.",
    proof:
      "Five engine tests cover unique discovery, blocked pages and retries, budget and depth bounds, slot limits and CSV output.",
    lesson:
      "Separate the work a scheduler discovers from the time needed to complete it.",
  },
  {
    slug: "atlas-os",
    title: "ATLAS-OS",
    kind: "AI workflows",
    repo: "ATLAS-OS",
    demo: "https://atlas-os-public-demo.vercel.app/",
    sha: "725641f898f9749d53f3c85d32fb64d00df1bf8c",
    engine: "assets/logic.js",
    ui: "assets/workspace.js",
    tests: "tests/demo.test.mjs",
    alt: "ATLAS-OS introduction with a workspace map",
    screen:
      "ATLAS workspace overview with knowledge, assistant and project tools",
    stack: "JavaScript · HTML · CSS · localStorage",
    problem:
      "How can a reader inspect the source of an assistant answer and review a plan before saving tasks?",
    scope:
      "Local-first browser demo. Keyword search and task editing work locally. Replies, agent plans and model selection use fixtures.",
    work: "I adapted Pushpit1’s workspace concept by recovering the static demo, refining keyboard access and adding regression tests and release notes.",
    steps: [
      [
        "Query",
        "The knowledge panel splits a lowercased query into words. Four built-in notes form the entire search corpus.",
      ],
      [
        "Rank notes",
        "Each term found in the title or body adds one point. Results are sorted by score. A substring match can overstate relevance.",
      ],
      [
        "Compose",
        "The assistant places the best matching note and its title into a response template. A miss returns a prompt to try a supported topic. No model is called.",
      ],
      [
        "Review",
        "Inspect the cited note before acting. Planning is a separate user choice. Selecting a goal reveals four predefined steps that can be saved as tasks.",
      ],
    ],
    exercise:
      "Search for privacy, then ask the assistant about privacy. Compare the response with the note. In Agent Studio, save a plan twice and inspect how Projects handles repeated names.",
    decision:
      "Fixed notes make each answer traceable and avoid sending user input to a provider. The cost is narrow coverage. The routing evaluator separately compares five synthetic scenarios against expected choices. Private cases take the local branch first, even under the speed policy.",
    limit:
      "The profile selector changes explanatory text. It cannot run inference, read device files or execute a plan. Tasks are limited to 100 and may disappear when site data is cleared. A next test could exercise storage failure during a plan save.",
    proof:
      "Six tests cover retrieval, response labelling, bounded plans and profiles, malformed task data, page links and browser module checks.",
    lesson:
      "Test retrieval, policy choice and persistence independently of model quality.",
  },
];
export const source = (i: number, path: string) =>
  "https://github.com/omikagupta/" +
  adaptations[i].repo +
  "/blob/" +
  adaptations[i].sha +
  "/" +
  path;

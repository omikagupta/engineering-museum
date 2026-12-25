const rooms = [...document.querySelectorAll("article")];
const select = (q: string) => document.querySelector<HTMLElement>(q)!;
const all = (q: string) => [...document.querySelectorAll<HTMLButtonElement>(q)];
const track = select(".track");
{
  document.documentElement.classList.add("js");
  const plan = select("#plan"),
    toggle = select(".map");
  function openPlan(show: boolean) {
    plan.classList.toggle("open", show);
    document
      .querySelectorAll<HTMLElement>("main,header,.skip,footer")
      .forEach((el) => (el.inert = show));
    if (show) plan.querySelector("a")?.focus();
    else toggle.focus({ preventScroll: true });
  }
  toggle.onclick = (e) => {
    e.preventDefault();
    openPlan(true);
  };
  plan.onclick = (e) => {
    const a = (e.target as Element).closest("a");
    if (a) {
      if (a.matches(".close")) e.preventDefault();
      openPlan(false);
    }
  };
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && plan.matches(".open")) openPlan(false);
  });
}
if (track) {
  const mobile = matchMedia(
    "(max-width:760px), (prefers-reduced-motion:reduce)",
  );
  const modes = all(".modes button"),
    filters = all(".filters button"),
    search = select("input") as HTMLInputElement;
  let active = 0,
    filter = 0,
    grid = false,
    visible = rooms.map((_, i) => i);
  function press(list: HTMLElement[], index: number) {
    list.forEach((b, i) => b.setAttribute("aria-pressed", String(i === index)));
  }
  function show(i: number) {
    active = i;

    all(".controls a").forEach((b, j) => {
      if (i === j) b.setAttribute("aria-current", "step");
      else b.removeAttribute("aria-current");
    });
    if (!grid && !mobile.matches)
      track.scrollTo({ left: visible.indexOf(i) * track.clientWidth });
  }
  function refresh() {
    visible = [];
    rooms.forEach((r, i) => {
      const match =
        (!filter || filters[filter].textContent === r.dataset.domain) &&
        r
          .textContent!.toLowerCase()
          .includes(search.value.trim().toLowerCase());
      r.hidden = all(".controls a")[i].hidden = !match;
      if (match) visible.push(i);
    });
    select("#empty").hidden = !!visible.length;
    select(".controls").hidden = visible.length < 2;
    show(visible.includes(active) ? active : (visible[0] ?? 0));
  }
  const move = (d: number) => {
    if (visible.length)
      show(
        visible[
          (visible.indexOf(active) + d + visible.length) % visible.length
        ],
      );
  };
  modes.forEach(
    (b, i) =>
      (b.onclick = () => {
        grid = !!i;
        select("#Exhibition").classList.toggle("tiles", grid);
        press(modes, i);
        show(active);
      }),
  );
  filters.forEach(
    (b, i) =>
      (b.onclick = () => {
        filter = i;
        press(filters, i);
        refresh();
      }),
  );
  search.oninput = refresh;
  all(".controls button").forEach(
    (b, i) => (b.onclick = () => move(i ? 1 : -1)),
  );
  all(".controls a").forEach(
    (b, i) =>
      (b.onclick = (e) => {
        e.preventDefault();
        show(i);
      }),
  );
  track.onscrollend = () => {
    if (!grid && !mobile.matches && visible.length)
      show(visible[Math.round(track.scrollLeft / track.clientWidth)] ?? 0);
  };
  document.onkeydown = (e) => {
    if (select("#plan").matches(".open")) return;
    const rect = track.getBoundingClientRect();
    if (
      e.target !== search &&
      !grid &&
      !mobile.matches &&
      rect.top < innerHeight * 0.65 &&
      rect.bottom > innerHeight * 0.35 &&
      ["ArrowRight", "ArrowLeft"].includes(e.key)
    ) {
      e.preventDefault();
      move(e.key === "ArrowRight" ? 1 : -1);
    }
  };
  window.addEventListener("resize", () => show(active));
  if (/^#room[0-9]+$/.test(location.hash))
    active = Number(location.hash.slice(5));
  refresh();
}
const signals = document.querySelector("#signals");
if (signals) {
  const updateSignals = () => {
    const [rush, link] = signals.querySelectorAll("input");
    const score = Number(rush.checked) + Number(link.checked);
    const msg = select("#signalResult");
    msg.textContent =
      (rush.checked ? "Urgent — " : "") +
      "The museum reading group meets tomorrow." +
      (link.checked ? " Click here for the calendar." : "") +
      "\n\n" +
      (rush.checked ? "Time pressure +1. " : "") +
      (link.checked ? "Link prompt +1. " : "") +
      (score
        ? "Review recommended · " + score + " point" + (score > 1 ? "s" : "")
        : "Low · no matching indicators in this example.");
    const parts = msg.textContent.split(/(Urgent|Click here)/);
    msg.replaceChildren(
      ...parts.map((x, i) =>
        i % 2
          ? Object.assign(document.createElement("mark"), { textContent: x })
          : x,
      ),
    );
  };
  const preset = document.querySelector<HTMLSelectElement>("#preset")!;
  preset.onchange = () => {
    const [a, b] = signals.querySelectorAll("input");
    a.checked = preset.value === "rush";
    b.checked = preset.value === "prompt";
    updateSignals();
  };
  signals.addEventListener("change", () => (preset.value = "custom"));
  signals.addEventListener("change", updateSignals);
  updateSignals();
}
const payment = document.querySelector<HTMLSelectElement>("#payment");
if (payment) {
  const input = document.querySelector<HTMLInputElement>("#settled")!;
  const paise = (s: string) => {
    const [whole, part = ""] = s.split(".");
    return BigInt(whole + part.padEnd(2, "0"));
  };
  const reconcile = () => {
    const value = input.value,
      out = select("#matchResult");
    if (value === "") {
      out.textContent = "Missing settlement · no amount to compare";
      return;
    }
    if (!/^[0-9]{1,16}(?:\.[0-9]{1,2})?$/.test(value)) {
      out.textContent =
        "Invalid amount · enter a non-negative value with up to two decimal places";
      return;
    }
    const d = paise(payment.value) - paise(value),
      a = d < 0n ? -d : d;
    out.textContent =
      d === 0n
        ? "Matched · no variance"
        : "Amount mismatch · INR " +
          a / 100n +
          "." +
          String(a % 100n).padStart(2, "0") +
          (d > 0n ? " short" : " over");
  };
  payment.onchange = () => {
    input.value = ["8500.00", "12150.00", ""][payment.selectedIndex];
    reconcile();
  };
  input.oninput = reconcile;
  reconcile();
}
document.querySelectorAll<HTMLElement>(".sequence").forEach((seq) => {
  const buttons = seq.querySelectorAll<HTMLButtonElement>("button");
  buttons.forEach(
    (b) =>
      (b.onclick = () => {
        buttons.forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
        const source = seq.querySelector("a");
        if (source && b.dataset.source) source.href = b.dataset.source;
        seq.querySelector("p")!.textContent = b.dataset.note!;
      }),
  );
});
if (select("#console")) void import("./console");
if (select("#batch")) void import("./batch");

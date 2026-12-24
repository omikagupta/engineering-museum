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
const stone = select(".stone");
if (stone)
  window.addEventListener(
    "scroll",
    () => {
      if (matchMedia("(prefers-reduced-motion:no-preference)").matches)
        stone.style.transform =
          "translateY(" + Math.min(scrollY * 0.06, 28) + "px)";
    },
    { passive: true },
  );
if (track) {
  const mobile = matchMedia(
    "(max-width:760px), (prefers-reduced-motion:reduce)",
  );
  const rack = all(".rack button"),
    modes = all(".modes button"),
    filters = all(".filters button"),
    search = select("input") as HTMLInputElement;
  let active = 0,
    filter = 0,
    grid = false,
    visible = [0, 1, 2];
  function press(list: HTMLElement[], index: number) {
    list.forEach((b, i) => b.setAttribute("aria-pressed", String(i === index)));
  }
  function show(i: number) {
    active = i;
    press(rack, i);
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
        (!filter || filter === i + 1) &&
        r
          .textContent!.toLowerCase()
          .includes(search.value.trim().toLowerCase());
      r.hidden = rack[i].hidden = all(".controls a")[i].hidden = !match;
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
  rack.forEach((b, i) => (b.onclick = () => show(i)));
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
  track.addEventListener(
    "scroll",
    () => {
      if (!mobile.matches && !grid)
        rooms.forEach((r) => {
          const dx = (r.offsetLeft - track.scrollLeft) * 0.04;
          r.querySelector<HTMLElement>(".frame")!.style.translate =
            Math.max(-24, Math.min(24, dx)) + "px 0";
        });
    },
    { passive: true },
  );
  window.addEventListener("resize", () => show(active));
  if (/^#room[012]$/.test(location.hash)) active = Number(location.hash.at(-1));
  refresh();
}

const graph = document.querySelector<HTMLElement>(".graph")!;
const buttons = graph.querySelectorAll("button");
const info = document.querySelector<HTMLElement>("#fileInfo")!;
for (const button of buttons)
  button.onclick = () => {
    graph.classList.add("inspected");
    for (const other of buttons)
      other.setAttribute("aria-pressed", String(button === other));
    info.querySelector("strong")!.textContent = button.dataset.title!;
    info.querySelector("p")!.textContent = button.dataset.description!;
  };
if (
  "IntersectionObserver" in window &&
  !matchMedia("(prefers-reduced-motion: reduce)").matches
) {
  const observer = new IntersectionObserver(
    (entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        graph.classList.add("tracing");
        observer.disconnect();
      }
    },
    { threshold: 0.4 },
  );
  observer.observe(graph);
}
export {};

for (const panel of document.querySelectorAll<HTMLElement>(".apparatus")) {
  const choices = panel.querySelectorAll("button");
  choices.forEach(
    (b) =>
      (b.onclick = () => {
        choices.forEach((other) =>
          other.setAttribute("aria-pressed", String(b === other)),
        );
        if (!b.dataset.route) panel.classList.add("inspected");
        panel.querySelector("p")!.textContent = b.dataset.reason!;
        if (b.dataset.result)
          panel.querySelector("strong")!.textContent = b.dataset.result;
        if (b.dataset.route) {
          panel.querySelector("code")!.textContent = b.dataset.route;
          panel
            .querySelectorAll("li")
            .forEach((li, j) => (li.hidden = j >= Number(b.dataset.count)));
          panel.classList.remove("play");
          void panel.offsetWidth;
          panel.classList.add("play");
        }
      }),
  );
}
if ("IntersectionObserver" in window) {
  const watch = new IntersectionObserver(
    (entries) =>
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("play");
          watch.unobserve(entry.target);
        }
      }),
    { threshold: 0.3 },
  );
  document
    .querySelectorAll(".apparatus")
    .forEach((panel) => watch.observe(panel));
}

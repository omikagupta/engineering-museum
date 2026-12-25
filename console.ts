const form = document.querySelector<HTMLFormElement>("#console")!;
const input = form.querySelector("input")!,
  out = form.querySelector("output")!;
const routes = new Map(
  [
    "projects",
    "skills",
    "research",
    "experience",
    "resume",
    "contact",
    "journey",
    "lab",
    "recruiter",
  ].map((k) => [k, "/" + k]),
);
for (const slug of [
  "repobrain",
  "razorrecon",
  "signal-check",
  "api-gateway",
  "distributed-crawler",
  "atlas-os",
])
  routes.set("open " + slug, "/projects/" + slug);
const commands = ["help", "clear", ...routes.keys()],
  past: string[] = [];
let pos = 0;
for (const c of commands)
  form.querySelector("datalist")!.append(new Option(c, c));
form.onsubmit = (e) => {
  e.preventDefault();
  const cmd = input.value.toLowerCase().trim().replace(/\s+/g, " ");
  if (cmd) past.push(cmd);
  pos = past.length;
  input.value = "";
  input.focus();
  const url = routes.get(cmd);
  if (url) {
    location.assign(url);
    return;
  }
  out.textContent =
    cmd === "clear"
      ? ""
      : cmd === "help"
        ? commands.join(" · ")
        : "Unknown command. Try help or open repobrain.";
};
input.onkeydown = (e) => {
  if (e.key === "ArrowUp" || e.key === "ArrowDown") {
    e.preventDefault();
    pos = Math.max(
      0,
      Math.min(past.length, pos + (e.key === "ArrowUp" ? -1 : 1)),
    );
    input.value = past[pos] || "";
  }
  if (e.key === "Tab" && !e.shiftKey && input.value) {
    const matches = commands.filter((c) =>
      c.startsWith(input.value.toLowerCase()),
    );
    if (matches.length === 1 && input.value !== matches[0]) {
      e.preventDefault();
      input.value = matches[0];
    } else if (matches.length > 1) out.textContent = matches.join(" · ");
  }
};
export {};

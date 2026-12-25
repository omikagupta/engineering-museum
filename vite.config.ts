import { defineConfig } from "vite";
import tailwind from "@tailwindcss/vite";
import { collection as projects } from "./projects.ts";
export default defineConfig({
  plugins: [tailwind()],
  build: {
    rollupOptions: {
      input: [
        "index",
        "journey",
        "command-center",
        "lab",
        "recruiter",
        "projects",
        "about",
        "research",
        "experience",
        "skills",
        "resume",
        "contact",
        ...projects.map((p) => "projects/" + p.slug),
      ].map((s) => s + ".html"),
    },
  },
});

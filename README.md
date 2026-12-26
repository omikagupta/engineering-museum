# Omika Gupta · Software engineering

[Visit the portfolio](https://omika-engineering-museum.vercel.app/) · [Projects](https://omika-engineering-museum.vercel.app/projects) · [Résumé](https://omika-engineering-museum.vercel.app/resume)

A static, eighteen-page React and TypeScript portfolio for Omika Gupta. Vite bundles Tailwind, self-hosted fonts, Lucide icons and progressive interactions. Pages work without client-side rendering. The gallery supports keyboard navigation, an index, search, filters and a vertical layout for narrow screens or reduced motion.

## Development

Use Node 24 or newer. Install with npm ci, then start with npm run dev. Run npm run build to typecheck, render the HTML and compile dist. Rerun the renderer after changing the TSX or portfolio data.

- render.tsx generates the homepage, project index, six independent project catalogues, about, research, experience, skills, résumé, contact and the four new routes in rooms.tsx.
- [EVIDENCE.md](EVIDENCE.md) maps claims to pinned implementations, tests, historical CI jobs, releases and related pull requests. evidence.ts provides the corresponding page links and source excerpts.
- studies.tsx contains the retrospective decisions, demonstrations and research comparison.
- projects.ts holds the portfolio data and professional links.
- main.ts adds the navigation menu, filtering and gallery interaction.
- style.css includes responsive layouts, print styles and reduced motion support.
- vercel.json enables extensionless URLs and redirects the old project links.

## Checks

Run npm test after building. Local runs use Chrome. CI installs Playwright Chromium. Set SITE to the full production URL to test an existing deployment. The suite checks direct requests, refreshes at all three widths, page metadata, layout, the menu, data flow diagrams, demonstrations and source links, project filters, navigation, history, the PDF and a JavaScript-disabled gallery. Automated axe checks cover desktop and phone layouts and supplement manual accessibility checks.

The public PDF is generated from the résumé page using print styles. When updating, run the smoke suite locally with CAPTURE=1 and PRINT_CV=1 and a writable sibling work directory, inspect the PDF and social image, then rebuild. Keep private source documents outside the repository.

## Museum 2.0

The floor plan links every wing. /journey records dated milestones, /lab collects investigations, /recruiter is a printable summary and /command-center accepts only predefined navigation commands. console.ts and batch.ts load on demand. The entrance uses an original rendered colonnade, a native dialog and a local first-visit flag. cinema.tsx renders the entrance and the prepared Tomli import graph. showcase.tsx contains the request, message and ledger illustrations. cinema.ts handles keyboard-accessible choices and viewport triggers. Run node prototype.mjs after building to test the opening, graph, repeat visits, reduced motion and script-free access. exhibits.tsx contains two small source walkthroughs and a research pipeline. The Tomli extract carries its MIT notice in public/tomli-license.txt.

## Publishing

The current static production deployment uses Vercel Hobby. Deploy the production build with vercel.json in its root. GitHub Actions checks pushes and pull requests. Publishing is separate from CI.

## Attribution

The homepage uses the official RepoBrain dark graph screenshot from docs/screenshots/graph-dark.png. Project imagery comes from RepoBrain’s dependency graph, Signal Check’s result screen and the public Maritime Ledger interface. Project results use pinned records and historical job logs. They are distinct from the tests for this website. The Tomli walkthrough replays a prepared snapshot, the ledger uses synthetic INR records and the screening illustration evaluates two fixed phrases locally. The research page links to IEEE Xplore. Design inspiration came from the [Profilix Architectural Museum](https://profilix.site/templates/portfolio/architectural-museum).


The gallery keeps RepoBrain first. adaptations.ts records the three browser demonstrations, their revisions and scope. Each has a deployment screenshot and a separate workspace view in public/. The résumé lists the four projects in the supplied updated document.

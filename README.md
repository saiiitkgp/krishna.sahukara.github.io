# Krishna Sai Sahukara

[Explore](https://saiiitkgp.github.io/krishna.sahukara.github.io/) · [Quick View](https://saiiitkgp.github.io/krishna.sahukara.github.io/?quick)

A static portfolio built with React, TypeScript, Vite and Tailwind CSS. The two views share the roles, case studies, education and contact details in `src/profile.ts`. Update the public PDF separately when these change.

## Local development

Use Node 24 and npm. Run `npm ci`, then `npm run dev`. Run `npm run build` for type checking and production output. Use `npm run preview` to serve the build.

After building, `npm test` launches installed Google Chrome through Playwright, checks layouts at four widths and runs axe checks in the desktop and phone layouts. Set `URL` to test an existing deployment. Tests use an isolated browser context.

## Interaction

- ScrollTrigger coordinates the hero, career timeline and gallery. Motion provides springs, swipe navigation and transitions.
- The hero uses original pre-rendered artwork plus real-time WebGL refraction for the droplets. The still image works without WebGL. Use the menu to reduce motion, or set the operating system preference.
- Select a project or a skill to open a case study. Each workflow diagram lets you inspect individual steps. The wire forms are illustrations. No customer data or model outputs are served.

## Deployment

Choose GitHub Actions under Settings → Pages. Pushes to main run the workflow in `.github/workflows/pages.yml`. It builds with the repository's Pages base path and deploys the static dist directory. The local base defaults to the domain root. Set `PAGES_BASE` to the same subpath during build and preview to test project hosting locally.

Fonts are bundled locally through Fontsource. No application server, analytics script or API credentials are required.

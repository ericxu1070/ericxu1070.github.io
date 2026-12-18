# AGENTS.md

Personal academic homepage (Astro 7, static) for ericxu1070.github.io, with a blog page. Public repo.

## Layout

- `src/pages/index.astro`: main page. `blog.astro`, `blog/aires.astro`: blog.
- `src/pages/llms.txt.js`: generates `/llms.txt`.
- `src/layouts/Base.astro`: shared head and site styles.
- `src/data/{projects,papers,coursework}.js`: lists rendered on the main page. A project entry takes `title`, `year`, `description`, and a required `links: [{ label, url }]` (may be empty).
- `public/`: static files served as-is (`resume.pdf`, `cv.pdf`, `me.jpg`, favicons, `og.png`, `robots.txt`).
- `astro.config.mjs`: site URL and integrations (sitemap).

## Commands

```bash
npm ci            # install from the lockfile
npm run dev       # dev server at http://localhost:4321
npm run build     # static build to dist/
npm run preview   # serve the built dist/
```

There are no tests or linters. `npm run build` is the check.

## Deploy

`.github/workflows/deploy.yml` builds with `withastro/action` (Node 24) and deploys to GitHub Pages on every push to `main` or `master`, and on manual dispatch. Merging to `main` publishes the site.

## Do not

- Do not edit `package-lock.json` by hand, and do not commit `dist/`, `.astro/`, or `node_modules/`.
- Do not add links to private repos: every link must open for a logged-out visitor.
- Do not put local filesystem paths or secrets in source, comments, or content; this repo is public.
- `projects.js` and `llms.txt.js` mirror the private resume data. Update them together with the resume.

# Eric Xu - Personal Page

Academic homepage (one main page plus a blog), live at [ericxu1070.github.io](https://ericxu1070.github.io). Built with [Astro 7](https://astro.build).

---

## Local dev

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # builds to dist/
```

---

## Project map

```
src/
  pages/index.astro       # the main page: content and markup
  pages/blog.astro        # blog index
  pages/blog/aires.astro  # blog post
  pages/llms.txt.js       # generates /llms.txt, a plain-text summary for LLM agents
  layouts/Base.astro      # shared <head> and the site styles
  data/projects.js        # project list rendered in the "Projects" section
  data/papers.js          # papers list
  data/coursework.js      # coursework list
public/
  favicon.svg
  resume.pdf              # served at /resume.pdf
  cv.pdf                  # served at /cv.pdf
  me.jpg                  # optional photo; shown in the header when present
```

### Editing content

- **Text sections** (bio, research, education, teaching, skills) are plain HTML in `src/pages/index.astro`; papers and coursework come from `src/data/papers.js` and `src/data/coursework.js`.
- **Projects**: add an entry to `src/data/projects.js` with `title`, `year`, `description`, and a `links` array of `{ label, url }` objects (required, may be empty).
- **Photo**: drop a square-ish image at `public/me.jpg`. The header picks it up at build time; without it, the header is text only.

---

## Deploying

The workflow in `.github/workflows/deploy.yml` builds and deploys to GitHub Pages on every push to `main` or `master`.

---

## License

The code is released under the [MIT License](LICENSE). It covers the code, not the written content (bio, papers, blog posts), which stays under its authors' copyright.

The Inter font files in `src/assets/fonts` are under the [SIL Open Font License](src/assets/fonts/OFL.txt), also published at `/fonts/OFL.txt`.

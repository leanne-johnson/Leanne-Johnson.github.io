# Leanne Johnson — artist website

A minimal CV and bio site, [leanne-johnson.github.io](https://leanne-johnson.github.io/).

The live site is **static HTML, CSS, and JavaScript** in the `docs/` folder. You can edit those files directly, preview locally, and deploy `docs/` to any static host (GitHub Pages, Netlify, S3, etc.).

## Folder layout

```
docs/                  ← the website (deploy this folder)
  index.html           bio page (2×2 grid: portrait, text, artwork, brain gif)
  cv.html              full CV with sidebar navigation
  css/style.css        layout, colours, typography
  js/app.js            bio “more/less” toggle; CV scroll highlighting
  images/              photos and artwork

src/
  resume.md            source copy for CV content (edit here, then sync to cv.html)
  plan.md              design notes and maintenance checklist

config/config.ts       optional Thalia config (see below)
```

## Editing the site

### Bio text and images (`docs/index.html`)

The home page uses a four-cell grid:

| Top left | Top right |
| Portrait | About text |
| Artwork  | Brain GIF  |

- **Words:** edit the `<p>` tags inside `.bio-text`.
- **Images:** replace files in `docs/images/` or change the `src` paths on the `<img>` tags.
- **Navigation:** edit the `<nav id="menu">` block. Add `class="current"` to the link for the active page.

### CV (`docs/cv.html`)

CV content is plain HTML lists inside `<section>` blocks. Each section has an `id` that matches the sidebar links (e.g. `#upcoming`, `#work-experience`).

When updating CV entries, it helps to edit `src/resume.md` first, then copy the changes into `docs/cv.html`. Keep section order consistent with the sidebar.

### Styles (`docs/css/style.css`)

Common tweaks:

- **Link hover colour:** `a:hover` (currently dark blue `#1a3a5c`)
- **Current nav item:** `#menu a.current`
- **Grid spacing:** `.bio-grid` `gap` and `grid-template-columns`
- **Font size:** `body` and `#content-body .lead`

### JavaScript (`docs/js/app.js`)

- Bio page: truncates long text with a “more / less” link (only runs on elements with class `more`).
- CV page: smooth scroll when clicking sidebar links; highlights the active section on scroll.

No build step is required — save the file and refresh the browser.

## Preview locally

### Option A — static file server (simplest)

From the `docs/` folder:

```bash
cd docs
python3 -m http.server 8080
```

Open http://localhost:8080/

Or use any other static server (`npx serve`, VS Code Live Server, etc.).

### Option B — Thalia dev server

If you have the [Thalia](https://github.com/david-ma/Thalia) framework checked out, Thalia serves the `docs/` folder automatically (after `public/` if present):

```bash
# from the Thalia repo root
bun dev leanne
```

Open the URL printed in the terminal (usually http://localhost:1338/).

## Deploying

Deploy the contents of `docs/` as a static site. Point your host’s document root at `docs/`, or copy `docs/` to the host’s `public_html` / `www` directory.

Paths like `/css/style.css` and `/images/...` assume the site is served from the domain root. If you deploy to a subpath (e.g. `example.com/leanne/`), you will need to adjust those paths.

## Future ideas

### 3D gallery (static)

A walk-through gallery like [david-ma.net/gallery](http://david-ma.net/gallery) can be added as another static page. The code lives in [ParallelHorizons](https://github.com/david-ma/ParallelHorizons) — it is a standalone WebGL/Three.js app and does **not** require Thalia. You could drop a customised copy under `docs/gallery/` and link it from the nav.

### Simple personal website inspiration

- [tuanmami.com](https://tuanmami.com/)
- [david-ma.net](https://david-ma.net/)
- [gracetang.me](https://gracetang.me/)

### Zines page

A commented-out nav item for `zines.html` is already in the HTML. Add `docs/zines.html` when ready.

### Thalia (for interactive features)

The current site does not need Thalia. Consider moving to (or extending with) Thalia if you want:

- **Contact form** with server-side handling and email
- **Authentication** or an admin area
- **Database-backed content** (e.g. editable exhibitions list)
- **Handlebars templates** or **Markdown pages** compiled on the fly

`config/config.ts` is already set up for this. From the Thalia repo:

```bash
bun dev leanne
```

Thalia’s request chain serves `docs/` static files today; you would add controllers, templates, or routes in `config/config.ts` as features grow. See the Thalia README and `websites/example-minimal` for starting points.

## Quick reference

| Task | Where to edit |
|------|----------------|
| Bio paragraphs | `docs/index.html` |
| CV entries | `src/resume.md` → sync to `docs/cv.html` |
| Colours / layout | `docs/css/style.css` |
| Swap an image | `docs/images/` + `docs/index.html` |
| Add a new page | new `.html` in `docs/` + nav link |
| Design notes | `src/plan.md` |

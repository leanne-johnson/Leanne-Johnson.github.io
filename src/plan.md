# Leanne Johnson CV site — plan

Reference: [tuanmami.com](http://tuanmami.com/) — minimal artist portfolio with bio home page and structured CV.

## Approach

Static HTML, CSS, and vanilla JavaScript in `public/` (Thalia `example-minimal` pattern). No database, no Handlebars — content is hand-authored from `resume.md`.

## Pages

| Page | File | Purpose |
|------|------|---------|
| Bio | `public/index.html` | Two-column layout: image left, justified bio text right |
| CV | `public/cv.html` | Fixed left sidebar nav + scrollable sections |

## Navigation

`leanne johnson | bio | cv` — pipe-separated, right-aligned; current page in accent magenta (`#c09`).

## Design tokens (from reference)

- Font: Arial / Helvetica, 12px body, 15px nav
- Max width: 1000px, centred
- Text: black, justified, line-height ~22px
- Links: black default, `#c09` on hover and active nav
- Footer: light top border, copyright line

## CV sections (from `resume.md`)

1. Leanne Johnson — location line
2. Upcoming
3. Work Experience
4. Residencies & Mentorships
5. Gallery Experience
6. Volunteer Experience
7. Zine Fairs
8. Written Works
9. Achievements
10. References

## JavaScript (`public/js/app.js`)

- Bio page: expand/collapse long text (“more” / “less”), matching reference behaviour
- CV page: smooth scroll to section anchors; highlight active sidebar link on scroll

## Thalia config

`config/config.ts` — empty `RawWebsiteConfig` so `bun dev leanne` serves `public/` static files.

## Out of scope (for now)

- Projects / gallery pages (nav stubs only if needed later)
- Contact email / social links (can add when provided)
- Artist portrait image (placeholder block until photo supplied)

## Dev

```bash
bun dev leanne
```

Open `/` for bio, `/cv.html` for CV.

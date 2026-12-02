# DanielChen1128.github.io

Personal academic website of **Kuan-Yu Chen (Daniel)** — Ph.D. student and AI
researcher in speech, audio, and machine learning at National Taiwan University
and the AI Research Center, Inventec Corporation.

Live site: <https://danielchen1128.github.io/>

## Tech

A dependency-free static site: plain **HTML, CSS, and JavaScript**. No build
step and no framework, so it deploys directly through GitHub Pages.

```
index.html      Page markup and content
styles.css      Academic editorial styling, light/dark themes, responsive layout
script.js       Nav toggle, theme switch, publication filtering, active-section nav
assets/         Static assets (icons, media)
.nojekyll       Serve files as-is (skip Jekyll processing)
```

## Features

- Mandalorian & Grogu-inspired styling using the owner's local theme palette and pixel art, with a dark default and a light/dark toggle.
- Conference travel map with eight owner-confirmed destinations.
- Official organization marks for affiliations and experience, plus academic peer-review service.
- Responsive navigation with a mobile menu.
- Publication list mirroring my [Google Scholar](https://scholar.google.com.tw/citations?user=jlBWeQEAAAAJ&hl=en) profile, filterable by four topics aligned with the research cards (Speech & Audio, Security & Watermarking, Fairness in Speech AI, Multimodal & Agents), plus a downloadable academic CV.
- Overall Google Scholar metrics (total citations, h-index, i10-index), with a last-updated date. The owner's GPU Hub weekly job refreshes the marked HTML block when Scholar is accessible; blocked or invalid responses preserve the last known values.
- Inline SVG icons on every link (GitHub, Scholar, LinkedIn, Email, arXiv, Code).
- Reduced-motion friendly and keyboard accessible.
- SEO metadata, Open Graph tags, and `Person` structured data.

> Publications are a manually maintained snapshot. When new papers appear on
> Google Scholar, update the list in `index.html`.

## Local preview

Visual asset sources and illustration notes: [`assets/README.md`](assets/README.md).

Open `index.html` directly, or serve the folder:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Deployment

Hosted with **GitHub Pages** from the `main` branch. Because the repository is
named `DanielChen1128.github.io`, the site is served at the user root URL.

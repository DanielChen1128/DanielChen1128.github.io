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

- Responsive navigation with a mobile menu.
- Light/dark theme toggle that respects the OS preference and persists choice.
- Publication filtering by topic (Speech, Security, Bias, Music).
- Reduced-motion friendly and keyboard accessible.
- SEO metadata, Open Graph tags, and `Person` structured data.

## Local preview

Open `index.html` directly, or serve the folder:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Deployment

Hosted with **GitHub Pages** from the `main` branch. Because the repository is
named `DanielChen1128.github.io`, the site is served at the user root URL.

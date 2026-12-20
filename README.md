# Grid World portfolio

A portfolio you can walk around in. Visitors move a small orange square across a grid
(arrow keys / WASD, click a cell, swipe, or the on-screen pad on phones). Each coloured
tile is a project, About, Skills or Contact; stepping onto it opens the details.
A **Plain view** button (also at `/#plain`) shows everything as a normal page.

## Edit the content
All text lives in **`content.js`**: name, role, intro, email, links and every tile.
Each tile has a grid position (`x`, `y`) and size (`w`, `h`). Add or remove tiles freely.

## Publish on GitHub Pages
1. Merge this work into `main`.
2. In the repo: **Settings → Pages → Source: GitHub Actions** (one-time).
3. Every push to `main` deploys to `https://pratiksingh-dev.github.io/portfolio/`.

## Run locally
Open `index.html` in a browser. No build step.

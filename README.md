# Grid World portfolio

A portfolio you can walk around in. Visitors move a small orange square across a grid
(arrow keys / WASD, click a cell, swipe, or the on-screen pad on phones). Each coloured
tile is a project, About, Skills or Contact; stepping onto it opens the details.
A **Plain view** button (also at `/#plain`) shows everything as a normal page.

## Edit the content
All text lives in **`content.js`**: name, role, intro, email, links and every tile.
Each tile has a grid position (`x`, `y`) and size (`w`, `h`). Add or remove tiles freely.

## Deploy on Vercel
1. On vercel.com: **Add New → Project**, import `pratiksingh-dev/portfolio`.
2. Framework preset: **Other**. Leave the build command and output directory empty.
3. Deploy. Every push to `main` then redeploys automatically, and every pull request gets a preview link.

## Run locally
Open `index.html` in a browser. No build step.

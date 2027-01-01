# FlockLedger platform v5.3 (M1: split files, offline, strict CSP)

Deploy: push this folder to a GitHub repo, Settings > Pages > deploy from branch, enable Enforce HTTPS.
Open `index.html`. The first visit caches the app, so it then works offline (service worker needs https or localhost).

Edit workflow: change `index.html` / `assets/app.js` / `assets/shared-ui.css`, then rebuild styles:
`npm install && npm run build:css`. Bump `VERSION` in `sw.js` on every release so phones pick up the update.

Data stays in the browser (localStorage). Export a JSON backup from the old file and import it here until cloud sync (M4) exists.

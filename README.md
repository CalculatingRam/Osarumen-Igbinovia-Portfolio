# Osarumen Igbinovia — Portfolio

A static portfolio site, styled as an engineering drawing set (title block, sheet
numbering, schematic hero diagram of the GC-TORA robotic arm's sensor-to-actuator
data path).

## Files
- `index.html` — all content
- `styles.css` — styling (blueprint/technical-drawing theme)
- `script.js` — tiny helper that flags unfilled placeholder links in the console

## Before you publish
Search `index.html` for `data-placeholder` — three links still need real URLs:
- `email` — your email address (`mailto:you@example.com`)
- `github-profile` — your GitHub profile URL
- `github` / `demo` on the GC-TORA project — link to the code repo and/or a demo video, once you have them public

## Local preview
Open `index.html` directly in a browser, or run a tiny local server from this folder:
```
python3 -m http.server 8000
```
then visit `http://localhost:8000`.

## Deploy
See the deployment steps provided alongside this project for publishing to
GitHub Pages.

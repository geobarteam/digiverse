# digiverse.be

The public website of Digiverse: plain HTML in `site/`, deployed to Azure Static Web Apps (Free) by the Azure-generated `.github/workflows/azure-static-web-apps-black-ground-099607110.yml` on a push to `main`. No generator, no framework, no database, no script on the page.

## Rules that never bend

- **Never push on your own initiative.** A push publishes. Only push after the owner says go.
- Every change passes `node tools/check.mjs` before it is committed.
- No tracking script, no cookie, no external font or stylesheet: the footer says so, and the Content-Security-Policy in `site/staticwebapp.config.json` enforces it.
- No client is named on the site, and no price is shown, unless the owner asks for it.
- Every figure on the page has a public source the page links to.

## Layout

```
site/                         web root, uploaded as is
  index.html                  the one page
  404.html  robots.txt  sitemap.xml  favicon.svg
  css/style.css               the one stylesheet
  staticwebapp.config.json    404 page, security headers, cache
tools/check.mjs               validates links, anchors and leftover [TO COMPLETE markers
swa-cli.config.json           the Static Web Apps emulator's settings
```

## Commands

```bash
npm ci                         # once: installs the Static Web Apps CLI for local preview
node tools/check.mjs           # validate the site (exit 1 on errors)
npm run serve                  # SWA emulator on http://localhost:4281 (same headers and 404 as Azure)
```

## Design rules

- Deep navy with one electric blue; a mint accent for "done" states only. Dark and white sections alternate.
- Small uppercase monospace labels above each section heading; headings make a claim, in sentence case.
- System fonts only. The page must read well with CSS disabled and at phone width without sideways scroll.
- Colours and sizes are tokens on `:root` in `css/style.css`; change them there, never inline.

## Voice

Direct and concrete, for people who run IT in a mid-size organisation. Say what the customer gets and how it is checked. No superlatives, no emoji.

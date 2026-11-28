# digiverse.be

The public website of Digiverse: plain static files, no build step, no framework, no cookies. `AGENTS.md` holds the conventions.

## Work on it

```bash
npm ci                  # once
npm run serve           # http://localhost:4281, through the Static Web Apps emulator
node tools/check.mjs    # must print "0 error(s)" before a push
```

## Publish it the first time

1. Create an Azure Static Web App (Free plan), deployment source "Other".
2. Copy its deployment token into the repository secret `AZURE_STATIC_WEB_APPS_API_TOKEN`.
3. Push to `main`, or run the Deploy workflow by hand; it checks the site and publishes `site/`.
4. In the Static Web App, add the custom domains `digiverse.be` and `www.digiverse.be`, and create the DNS
   records it asks for at the registrar. Mail records (MX, SPF, DKIM, DMARC) stay as they are.

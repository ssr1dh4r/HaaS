# Neighbourly (working name)

Front-end prototype for a platform where verified people (tradespeople, home cooks) offer everyday services locally.

**All providers, prices and reviews are demo data.** Nothing is stored or sent.

## Files
- `index.html` – page structure
- `style.css` – colours (CSS variables at the top) and layout
- `app.js` – demo data (`trades`, `cooks`, `soon`), required documents per provider type (`docsByType`), filters and forms

## Common edits
- Rename the site: search for "Neighbourly" in `index.html`.
- Add a cuisine or provider: add an entry to `cooks` or `trades` in `app.js`.
- Launch a "coming soon" service: remove it from `soon` and add a section.
- Change required documents: edit `docsByType`.

## Publish with GitHub Pages
1. Create a repository and upload these files.
2. Settings > Pages > deploy from the `main` branch, root folder.
3. Add a custom domain later in the same settings page.

## Not built yet (needs a backend)
Accounts, document uploads and verification, payments, live availability, order tracking.
Do not commit passwords, API keys or real customer data to a public repository.

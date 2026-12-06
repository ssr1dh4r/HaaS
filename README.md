# Neighbourly (working name)

Front-end prototype: search-first page where people find verified tradespeople and order home-cooked food locally.

**All people, shops, prices and ratings are demo data.** Nothing is stored or sent.

## Files
- `index.html` – page structure
- `style.css` – colours (variables at the top) and layout, with a dark mode
- `app.js` – demo list (`items`), filter chips (`cats`), documents per provider type (`docsByType`)

## Common edits
- Add or change a listing: edit `items` in `app.js` (`kind`: `book`, `add` or `soon`).
- Launch a "coming soon" service: change its `kind` and remove the "Coming soon" text.
- Rename the site: search for "Neighbourly".
- Change colours: edit the variables at the top of `style.css`.

## Publish with GitHub Pages
Settings > Pages > deploy from the `main` branch, root folder. Public repositories only on a free account.

## Not built yet (needs a backend)
Accounts, real search, document uploads and verification, payments, live availability, order tracking.
Do not commit passwords, API keys or real customer data to a public repository.

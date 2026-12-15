# Figma builder for the inner pages

Builds the seven inner pages (plus the incident drawer) as 1440px desktop frames with auto layout on the
"Inner pages · Desktop" page of the Data Kona Figma file, using the shared components already on that page
(Site top, Site footer, Ask Data Kona button).

Run it in the Figma desktop app:

1. Open the Data Kona file.
2. Menu › Plugins › Development › Import plugin from manifest…, and pick `figma/manifest.json`.
3. Menu › Plugins › Development › Data Kona · inner pages builder.

It takes a few seconds. Running it again replaces the frames it built before.

`code.js` is `src/head.js` + `src/pages.js` joined. Check it with `node figma/smoke.js` (runs it against a mock Figma API).

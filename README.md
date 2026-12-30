# Adv. Harapriya Samantaray & Associates

The React and Vite application includes a bilingual public profile, a legal article library and a simulated staff portal. The staff portal uses browser storage and must never contain real case records.

## Development

- Run `npm install` and `npm run dev`.
- Run `node --test tests/portal.test.js tests/experience.test.js` and `npm run build`.
- Use `/articles/`, `/or/articles/` and `/staff/`. Legacy article and staff query links remain available.

## Search

Run `npm run build` to generate complete bilingual HTML, sitemap.xml and robots.txt. A plain Vite build skips the HTML generation step. Run `node --test tests/seo.test.js` after building. Set the canonical origin in src/routes.js if the public domain changes. After publication, submit /sitemap.xml in the verified Google Search Console property and inspect both homepages and an article in each language. Track impressions and clicks by query, page and language. Keep private data and client messages out of analytics.

## Website media

Development and production both use the approved derivatives imported by src/media.js from src/assets/media. Commit each asset alongside its import with matching filename case. Vite emits fingerprinted files in dist/assets. Keep the legacy public directory excluded from the build. Never put originals, private files or audit records in the repository.

Only the standalone offline proof uses an external audit directory. Run node scripts/media-proof.mjs with that directory as its argument. Keep website-preview.html outside deployment.

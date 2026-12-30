# Adv. Harapriya Samantaray & Associates

The React and Vite application includes a bilingual public profile, a legal article library and a simulated staff portal. The staff portal uses browser storage and must never contain real case records.

## Development

- Run `npm install` and `npm run dev`.
- Run `node --test tests/portal.test.js tests/experience.test.js` and `npm run build`.
- Article URLs use `?article=all` or an article slug. The staff area uses `?staff` and module hashes. Legacy practice, team and credential anchors remain available.

## Website media

Development and production both use the approved derivatives imported by src/media.js from src/assets/media. Commit each asset alongside its import with matching filename case. Vite emits fingerprinted files in dist/assets. Keep the legacy public directory excluded from the build. Never put originals, private files or audit records in the repository.

Only the standalone offline proof uses an external audit directory. Run node scripts/media-proof.mjs with that directory as its argument. Keep website-preview.html outside deployment.

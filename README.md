# Adv. Harapriya Samantaray & Associates

The React and Vite application includes a bilingual public profile, a legal article library and a simulated staff portal. The staff portal uses browser storage and must never contain real case records.

## Development

- Run `npm install` and `npm run dev`.
- Run `node --test tests/portal.test.js tests/experience.test.js` and `npm run build`.
- Article URLs use `?article=all` or an article slug. The staff area uses `?staff` and module hashes. Legacy practice, team and credential anchors remain available.

## Private media workflow

Keep raw files, the audit and reviewed derivatives outside this repository. The default build uses a text-only profile and hero when photographs are unavailable. Vite builds referenced assets only. Do not place private material under public or src.

Set PRIVATE_MEDIA_DIR in the ignored .env.local file to the external folder containing media.json and the programme-11 and programme-16 MP4 and JPEG pairs. Run npm run dev and open the printed 127.0.0.1 URL. For an offline copy run node scripts/media-proof.mjs with that directory as its argument. The standalone website-preview.html contains private media and must stay outside deployment.

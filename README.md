# Adv. Harapriya Samantray & Associates — Quaricorn MVP

Private website preview. React + Vite, responsive CSS, Lucide icons. All professional details other than the client and firm name are placeholders. The hero uses illustrative legal imagery, not client photography. The Odia translation is a draft pending client review.

## Local development
```sh
npm install
npm run dev
npm run build
```

## Before external publication
- Replace all sample facts, email, location, enrolment and qualifications in src/content.js.
- Add the actual approved advocate photograph and verified contact links.
- Review English and Odia text and applicable professional conduct requirements with the advocate.
- Remove the preview status and noindex metadata only once approved.
- Do not enable enquiry forms, WhatsApp contact, or a precise map without verified details and client approval.

## Homepage photo carousel
The slider contains five photo slots: advocate portrait, legal team, court,
office, and professional events. Each displays a clear placeholder until the
client supplies an authentic image. Place approved images in `src/photos/`
using the names in `src/photos/README.md`. The build automatically detects
them. The portrait and team images are reused in their corresponding sections.
Slides change every five seconds, with pause/play, previous/next, slide dots,
hover/focus pausing, and reduced-motion support.

The site is a private demonstration; no real associate names, photos, or
professional credentials have been assumed.

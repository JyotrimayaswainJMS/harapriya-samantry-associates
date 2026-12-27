// Files added to src/photos are discovered at build time, with no remote requests.
const imported = import.meta.glob('./photos/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG,WEBP,AVIF}', { eager: true, query: '?url', import: 'default' });
const photos = Object.fromEntries(Object.entries(imported).map(([path, url]) => [path.split('/').pop().replace(/\.[^.]+$/, '').toLowerCase(),url]));
export const photoFor = (key) => photos[key] ?? null;

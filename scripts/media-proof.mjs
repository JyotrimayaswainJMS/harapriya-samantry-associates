// Build an offline proof from the private, curated WebP manifest only.
// Usage: node scripts/media-proof.mjs <external audit directory>
import {build} from 'vite';
import {writeFile,realpath} from 'node:fs/promises';
import {privateMedia} from './private-media.mjs';
import path from 'node:path';

const directory=await realpath(process.argv[2]);
const relative=path.relative(await realpath('.'),directory);
if (!path.isAbsolute(relative) && !relative.startsWith('..'+path.sep)) {
  throw Error('Keep the private review outside the source tree.');
}
const proof=await privateMedia(directory);
const {output}=await build({
  mode:'media-review',
  build:{write:false,cssCodeSplit:false,rollupOptions:{output:{inlineDynamicImports:true}}},
});
const css=output.find(item=>item.fileName.endsWith('.css')).source;
let js=output.find(item=>item.isEntry).code;
for(const asset of output.filter(item=>item.fileName.endsWith('.svg'))){
  js=js.replaceAll('/'+asset.fileName,'data:image/svg+xml;base64,'+Buffer.from(asset.source).toString('base64'));
}
const html=`<!doctype html><html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="description" content="Adv. Harapriya Samantaray &amp; Associates, Bhubaneswar, Odisha.">
<meta name="robots" content="noindex,nofollow"><link rel="icon" href="data:,"><title>Adv. Harapriya Samantaray &amp; Associates</title>
<style>${css}
</style></head><body><div id="root"></div>
<script>${proof}</script>
<script type="module">${js.replace(/<\/script/gi,'<\\/script')}</script></body></html>`;
await writeFile(path.join(directory,'website-preview.html'),html);

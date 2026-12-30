import {readFile} from 'node:fs/promises';
import path from 'node:path';

// Explicit allowlist. Never serve a directory or accept a filename from a request.
export async function privateMedia(directory) {
  const manifest=JSON.parse(await readFile(path.join(directory,'media.json'),'utf8'));
  const proof={};
  for (const id of [7,10,14,17,26,33,38]) {
    const img=manifest[id];
    if (!/^data:image\/webp;base64,[a-zA-Z0-9+/=]+$/.test(img.src)) throw Error('Expected embedded WebP');
    proof[id]={src:img.src,width:img.width,height:img.height,position:img.position};
  }
  const embed=async (name,type)=>'data:'+type+';base64,'+(await readFile(path.join(directory,name))).toString('base64');
  proof.videos=await Promise.all([11,16].map(async id=>({
    id, poster:await embed('programme-'+id+'.jpg','image/jpeg'),
    src:await embed('programme-'+id+'.mp4','video/mp4'),
  })));
  return 'window.__MEDIA_PROOF__='+JSON.stringify(proof).replaceAll('<','\\u003c');
}

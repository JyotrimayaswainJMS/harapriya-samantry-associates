import test from 'node:test';
import assert from 'node:assert/strict';
import {translations} from '../src/content.js';
import {articles} from '../src/articles.js';

test('both languages distinguish the 2007 initiative from the 2026 invitation',()=>{
  for(const [lang,t] of Object.entries(translations)){
    const [year,office,invitation]=lang==='en'
      ? ['2007','Vice President','invited guest']
      : ['୨୦୦୭','ଉପସଭାପତି','ନିମନ୍ତ୍ରିତ ଅତିଥି'];
    assert(t.timeline.find(([date])=>date===year)?.[1].includes(office));
    assert(t.hero.find(slide=>slide.photo===14).sub.includes(invitation));
    assert(t.clips[11].includes(year));
    assert.notEqual(t.clips[11],t.clips[16]);
    for(const id of [7,10,14,17,26,33,38]) assert(t.alt[id]?.length>0);
  }
});

test('public articles and profile have equivalent coverage without editorial labels',()=>{
  const {en,or}=translations;
  assert.deepEqual(Object.keys(en).sort(),Object.keys(or).sort());
  for(const key of ['timeline','groups','programmes','initiatives','hero','nav']){
    assert.equal(en[key].length,or[key].length);
  }
  for(const item of articles){
    for(const lang of ['en','or']){
      assert(item[lang].title && item[lang].summary && item[lang].paragraphs.length);
    }
  }
  assert.doesNotMatch(JSON.stringify([translations,articles]),/awaiting approval|pending verification|sample content|group performance at the forum|the photograph shows|ଯାଞ୍ଚ ବାକି|ଅନୁମୋଦନ ଅପେକ୍ଷାରେ/i);
});

import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {articles} from '../src/articles.js';
import {origin,pagePath,readRoute} from '../src/routes.js';

const read=file=>readFileSync('dist/'+file,'utf8');

test('the pre-rendered homepage retains Google Search Console verification',()=>{
  const head=read('index.html').match(/<head>([\s\S]*?)<\/head>/i)[1];
  assert.equal(head.match(/name="google-site-verification"/g)?.length,1);
  assert(head.includes('<meta name="google-site-verification" content="HT_Faqvlf8SHhvUfradpwYDHgqPJct0fOs7xNZ0yk2M" />'));
});

test('each public URL has readable HTML, alternate languages and a unique canonical',()=>{
  const sitemap=read('sitemap.xml');
  const urls=[...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>m[1]);
  const titles=new Set();
  assert.equal(urls.length,2*(articles.length+2));
  for(const lang of ['en','or']){
    const index=read(pagePath(lang,'all').slice(1)+'index.html');
    for(const slug of [null,'all',...articles.map(item=>item.slug)]){
      const path=pagePath(lang,slug);
      const html=read(path.slice(1)+'index.html');
      assert.deepEqual(readRoute(new URL(origin+path)),{lang,article:slug,staff:false});
      assert(urls.includes(origin+path));
      assert(html.includes('<html lang="'+lang+'">'));
      assert(!html.includes('noindex'));
      assert.equal(html.match(/<h1[ >]/g)?.length,1);
      assert(html.includes('rel="canonical" href="'+origin+path+'"'));
      for(const code of ['en','or','x-default']){
        assert(html.includes('hreflang="'+code+'" href="'+origin+pagePath(code,slug)+'"'));
      }
      const data=JSON.parse(html.match(/application\/ld\+json">(.+?)<\/script>/)[1]);
      assert.equal(data['@graph'][1].url,origin+path);
      if(slug && slug!=='all'){
        assert(index.includes('href="'+path+'"'));
        assert(html.includes('class="article-body"'));
        assert.equal(data['@graph'][1]['@type'],'Article');
      }
      titles.add(html.match(/<title>(.+?)<\/title>/)[1]);
    }
  }
  assert.equal(titles.size,urls.length);
  assert(read('robots.txt').includes('Sitemap: '+origin+'/sitemap.xml'));
  assert(!sitemap.includes('/staff'));
  assert(read('staff/index.html').includes('noindex,nofollow'));
});

test('old article and portal links resolve',()=>{
  assert.deepEqual(readRoute(new URL(origin+'/?article=equality&lang=or')),{article:'equality',lang:'or',staff:false});
  assert(readRoute(new URL(origin+'/?staff')).staff);
});

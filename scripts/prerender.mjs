import {build} from 'vite';
import {mkdir, readFile, writeFile, access} from 'node:fs/promises';
import {createElement} from 'react';
import {renderToString} from 'react-dom/server';
import {articles} from '../src/articles.js';
import {firm} from '../src/config/firm.js';
import {translations} from '../src/content.js';
import {origin, pagePath, libraryMeta} from '../src/routes.js';

// Compile the same components for Node. Only rendered HTML goes to dist.
await build({build:{
  ssr:'src/main.jsx',outDir:'node_modules/.site-render',emptyOutDir:true,
  rollupOptions:{output:{entryFileNames:'main.mjs'}}
}});
const {App}=await import('../node_modules/.site-render/main.mjs');
const shell=await readFile('dist/index.html','utf8');
const template=shell.replace(/<(title>.*?<\/title|meta name="(description|robots)"[^>]*)>/g,'');
const escape=s=>s.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const absolute=(lang,slug)=>origin+pagePath(lang,slug);
const urls=new Set();
const home=renderToString(createElement(App,{lang:'en'}));
const image=origin+home.match(/src="([^"]+stage-plaque-presentation[^"]+\.webp)"/)[1];
const logo=origin+shell.match(/rel="icon"[^>]*href="([^"]+)"/)[1];
const office={
  '@type':'LegalService','@id':origin+'/#office',name:firm.name,url:origin+'/',logo,
  telephone:firm.whatsapp.replace(/\s/g,''),
  address:{'@type':'PostalAddress',addressLocality:'Bhubaneswar',addressRegion:'Odisha',addressCountry:'IN'}
};

async function save(path,lang,head,body=''){
  for(const [,file] of body.matchAll(/(?:src|poster|href)="(\/assets\/[^"]+)"/g)) await access('dist'+file);
  const html=template.replace('<html lang="en">','<html lang="'+lang+'">')
    .replace('</head>',()=>head+'\n</head>')
    .replace('<div id="root"></div>',()=>'<div id="root">'+body+'</div>');
  await mkdir('dist'+path,{recursive:true});
  await writeFile('dist'+path+'index.html',html);
}

for(const lang of firm.languages){
  const t=translations[lang];
  const library=libraryMeta[lang].title;
  for(const slug of [null,'all',...articles.map(item=>item.slug)]){
    const entry=articles.find(item=>item.slug===slug);
    const story=entry?.[lang];
    const url=absolute(lang,slug);
    if(urls.has(url)||slug && !/^[a-z0-9-]+$/.test(slug)) throw Error('Invalid route '+url);
    urls.add(url);
    const title=slug?(story?.title || library)+' | '+t.copyright:t.copyright+' | '+t.base;
    const description=story?.summary || (!slug?t.description:libraryMeta[lang].description);
    const page={
      '@type':story?'Article':slug?'CollectionPage':'WebPage',
      '@id':url+'#page',url,name:title,description,inLanguage:lang+'-IN',
      publisher:{'@id':office['@id']},
      ...(story?{headline:story.title,articleSection:story.category,citation:entry.source}:
        slug?{mainEntity:{'@type':'ItemList',itemListElement:articles.map((item,i)=>({
          '@type':'ListItem',position:i+1,url:absolute(lang,item.slug),name:item[lang].title
        }))}}:{image,about:{'@type':'Person',name:firm.owner.name,jobTitle:'Advocate',worksFor:{'@id':office['@id']}}})
    };
    const graph=[office,page];
    if(slug){
      const crumbs=[[t.copyright,null],[library,'all']];
      if(story) crumbs.push([story.title,slug]);
      graph.push({'@type':'BreadcrumbList',itemListElement:crumbs.map(([name,id],i)=>({
        '@type':'ListItem',position:i+1,name,item:absolute(lang,id)
      }))});
    }
    const head=[
      '<title>'+escape(title)+'</title>',
      '<meta name="description" content="'+escape(description)+'">',
      '<meta name="robots" content="index,follow,max-image-preview:large">',
      '<link rel="canonical" href="'+url+'">',
      ...['en','or','x-default'].map(code=>'<link rel="alternate" hreflang="'+code+'" href="'+absolute(code,slug)+'">'),
      ...Object.entries({'og:title':title,'og:description':description,'og:url':url,'og:type':story?'article':'website',
        'og:locale':lang+'_IN','og:site_name':t.copyright,'og:image':image,'og:image:alt':t.alt[33],
        'twitter:card':'summary_large_image','twitter:title':title,'twitter:description':description,'twitter:image':image
      }).map(([key,value])=>'<meta '+(key.startsWith('og:')?'property':'name')+'="'+key+'" content="'+escape(value)+'">'),
      '<script type="application/ld+json">'+JSON.stringify({'@context':'https://schema.org','@graph':graph}).replaceAll('<','\\u003c')+'</script>'
    ].join('\n');
    await save(pagePath(lang,slug),lang,head,renderToString(createElement(App,{lang,article:slug})));
  }
}
await save('/staff/','en','<title>Staff login</title><meta name="robots" content="noindex,nofollow">');
await writeFile('dist/robots.txt','User-agent: *\nAllow: /\nSitemap: '+origin+'/sitemap.xml\n');
await writeFile('dist/sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+
  [...urls].map(url=>'<url><loc>'+url+'</loc></url>').join('\n')+'\n</urlset>\n');
console.log('Generated '+urls.size+' public pages, staff shell, robots.txt and sitemap.xml');

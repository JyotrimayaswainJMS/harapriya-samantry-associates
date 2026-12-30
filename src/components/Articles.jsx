import React, {useEffect} from 'react';
import {ArrowRight, ArrowLeft, Clock, Landmark, UsersRound, Scale, Files, Monitor, ShoppingBag} from 'lucide-react';
import {articles} from '../articles';
import {translations} from '../content';
import './Articles.css';
import CardPages from './CardPages';
import {origin,pagePath,libraryMeta} from '../routes';

const labels = {
  en: {
    title: 'Articles & Blogs', all: 'View All Articles', read: 'Read Article',
    time: '1 min read',
    intro: 'Everyday questions about rights, responsibilities and the law in India.',
    disclaimer: 'These guides provide general legal information. For advice about your circumstances, consult an advocate.',
    source:'Official source', share:'Share this article', copy:'Copy link', copied:'Link copied', more:'More apps',
  },
  or: {
    title: 'ପ୍ରବନ୍ଧ ଓ ବ୍ଲଗ୍', all: 'ସମସ୍ତ ପ୍ରବନ୍ଧ ଦେଖନ୍ତୁ', read: 'ପ୍ରବନ୍ଧ ପଢ଼ନ୍ତୁ',
    time: 'ପଢ଼ିବା ସମୟ ୧ ମିନିଟ୍',
    intro: 'ଦୈନନ୍ଦିନ ଜୀବନରେ ଆମ ଅଧିକାର, ଦାୟିତ୍ୱ ଓ ଆଇନକୁ ନେଇ କିଛି ପ୍ରଶ୍ନ।',
    disclaimer: 'ଏଠାରେ ଆଇନ ସମ୍ପର୍କରେ ସାଧାରଣ ତଥ୍ୟ ଦିଆଯାଇଛି। ନିଜ ସମସ୍ୟା ପାଇଁ ଅଧିବକ୍ତାଙ୍କ ପରାମର୍ଶ ନିଅନ୍ତୁ।',
    source:'ସରକାରୀ ତଥ୍ୟସୂତ୍ର', share:'ପ୍ରବନ୍ଧଟି ଅନ୍ୟମାନଙ୍କୁ ପଠାନ୍ତୁ', copy:'ଲିଙ୍କ୍ କପି କରନ୍ତୁ', copied:'ଲିଙ୍କ୍ କପି ହେଲା', more:'ଅନ୍ୟ ଆପ୍',
  },
};

const covers = {court:Landmark, family:UsersRound, scales:Scale, papers:Files, screen:Monitor, bag:ShoppingBag};

function Cover({name}) {
  const Icon = covers[name];
  return <svg viewBox="0 0 480 210" className="article-cover" aria-hidden="true">
    <rect width="480" height="210" fill="currentColor"/>
    <circle cx="240" cy="105" r="145" fill="#98bfe5" opacity=".1"/>
    <circle cx="240" cy="105" r="78" fill="#080840" fillOpacity=".32" stroke="#dbb86f"/>
    {[0,1,2,3,4,5,6,7].map(i=>
      <path key={i} d={`M-15 ${16+i*12} Q100 ${240+i*6} 240 187 T510 ${20+i*16}`}
        fill="none" stroke="#98bfe5" opacity=".36"/>)}
    <path d="M15 105H162M318 105H465" stroke="#dbb86f"/>
    <Icon x={190} y={55} size={100} strokeWidth={1.1} color="#fff1cf"/>
  </svg>;
}

function Share({title,url,t}){
  const [nativeShare,setNativeShare]=React.useState(false);
  useEffect(()=>setNativeShare(Boolean(navigator.share)),[]);
  const [status,setStatus]=React.useState('');
  async function send(native){
    try {
      if(native) await navigator.share({title,url});
      else {
        await navigator.clipboard.writeText(url);
        setStatus(t.copied);
      }
    } catch(error){
      if(error.name!=='AbortError') setStatus(url);
    }
  }
  return <div className="article-share">
    <strong>{t.share}</strong>
    <a target="_blank" rel="noopener noreferrer" href={'https://wa.me/?text='+encodeURIComponent(title+' '+url)}>WhatsApp</a>
    <a target="_blank" rel="noopener noreferrer" href={'https://www.linkedin.com/sharing/share-offsite/?url='+encodeURIComponent(url)}>LinkedIn</a>
    <button onClick={()=>send(false)}>{t.copy}</button>
    {nativeShare && <button onClick={()=>send(true)}>{t.more}</button>}
    <span role="status">{status}</span>
  </div>;
}

export default function Articles({lang, page}) {
  const t = labels[lang];
  const link = slug => import.meta.env.MODE==='media-review'
    ? (slug?'?article='+slug+(lang==='or'?'&lang=or':''):(lang==='or'?'?lang=or':'?')) : pagePath(lang,slug);
  const entry = articles.find(item => item.slug === page);
  const story = entry?.[lang];
  const next = articles[(articles.indexOf(entry)+1)%articles.length];
  const Heading = page ? 'h1' : 'h2';
  useEffect(()=>{
    if (!page) return;
    document.title = [story?.title ?? libraryMeta[lang].title, translations[lang].copyright].join(' | ');
    document.querySelector('meta[name="description"]').content=story?.summary ?? libraryMeta[lang].description;
  },[page,story,t,lang]);

  return <section id="articles" className="section articles">
    <div className={story ? 'wrap article-detail' : 'wrap'}>
      {story ? <>
        <a className="article-link" href={link('all')}><ArrowLeft size={18}/>{t.all}</a>
        <article>
          <p className="article-meta">{story.category} <span><Clock size={15}/>{t.time}</span></p>
          <h1>{story.title}</h1>

          <Cover name={entry.cover}/>
          {story.paragraphs.map(text=><p className="article-body" key={text}>{text}</p>)}
          <a className="article-link" href={entry.source} target="_blank" rel="noopener noreferrer">{t.source} · {new URL(entry.source).hostname} ↗</a>
          <Share key={lang} title={story.title} t={t} url={origin+pagePath(lang,entry.slug)}/>
        </article>
      </> : <>
        <div className="articles-heading">
          <div><Heading>{t.title}</Heading><p>{t.intro}</p></div>
          {!page && <a className="outline-button" href={link('all')}>{t.all} <ArrowRight size={18}/></a>}
        </div>
        <CardPages items={articles} lang={lang} label={t.title}>
          {item=>{
            const {category,title,summary}=item[lang];
            const CardTitle=page?'h2':'h3';
            return <article className="article-card" key={item.slug}>
              <Cover name={item.cover}/>
              <div className="article-copy">
                <p className="article-meta">{category}<span><Clock size={15}/>{t.time}</span></p>
                <CardTitle>{title}</CardTitle>
                <p>{summary}</p>
                <a href={link(item.slug)} className="article-link" aria-label={t.read+' — '+title}>{t.read}<ArrowRight size={17}/></a>
              </div>
            </article>;
          }}
        </CardPages>
      </>}
      <p className="article-disclaimer">{t.disclaimer}</p>
      {page && <div className="guide-links">
        {story ? <a className="article-link" href={link(next.slug)}>
          {lang==='or'?'ପରବର୍ତ୍ତୀ ପ୍ରବନ୍ଧ':'Next article'} · {next[lang].title}
        </a> : <details>
          <summary>{lang==='or'?'ବିଷୟ ଅନୁସାରେ ସମସ୍ତ ପ୍ରବନ୍ଧ':'All articles by topic'}</summary>
          <ul>{articles.map(item=><li key={item.slug}><a href={link(item.slug)}>{item[lang].category} · {item[lang].title}</a></li>)}</ul>
        </details>}
        <a className="article-link" href={link(null)+'#contact'}>{translations[lang].contact} · {translations[lang].base}</a>
      </div>}
    </div>
  </section>;
}

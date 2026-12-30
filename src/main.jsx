import React,{useState,useEffect,useRef} from 'react';
import {createRoot,hydrateRoot} from 'react-dom/client';
import {pagePath,readRoute} from './routes';
import {articles} from './articles';
import logo from './assets/hs.svg?no-inline';
import {Phone,Globe,Menu,X,ChevronLeft,ChevronRight,Pause,Play} from 'lucide-react';
import {translations} from './content';
import './styles.css';
import Articles from './components/Articles';
import Testimonials from './components/Testimonials';
import Copyright from './components/Copyright';
import ProfessionalProfile from './components/ProfessionalProfile';
import './career.css';
import {firm} from './config/firm';
import {media} from './media';

const offline = import.meta.env.MODE === 'media-review';
const review = offline ? window.__MEDIA_PROOF__ : media;
const navIds=['about','journey','leadership','activities','social','media','articles','contact'];

export function App({lang:initialLang,article}){
 const [lang,setLang]=useState(initialLang),[slide,setSlide]=useState(0),[menu,setMenu]=useState(false),[active,setActive]=useState(article?'articles':'home'),[modal,setModal]=useState(null);
 const homeLink=id=>(article?(offline?(lang==='or'?'?lang=or':'?'):pagePath(lang)):'')+'#'+id;
 function switchLanguage(){
   const next=lang==='or'?'en':'or';
   if(!offline) return location.assign(pagePath(next,article)+location.hash);
   setLang(next);
   setMenu(false);
 }
 const dialogRef=useRef(null);
 const [playing,setPlaying]=useState(false),[hovered,setHovered]=useState(false),[focused,setFocused]=useState(false);
 useEffect(()=>setPlaying(!window.matchMedia('(prefers-reduced-motion: reduce)').matches),[]);
 const t=translations[lang];
 useEffect(()=>{
   document.documentElement.lang=lang;
   if(!article){
     document.title=t.copyright+" | "+t.base;
     document.querySelector('meta[name="description"]').content=t.description;
   }
 },[lang,t]);
 useEffect(()=>{
   if(article)return;
   if(location.hash)document.getElementById(location.hash.slice(1))?.scrollIntoView();
   const onScroll=()=>{let current='home'; for(const section of document.querySelectorAll('main section[id]')){if(section.getBoundingClientRect().top<160)current=section.id;}setActive(current)};
   window.addEventListener('scroll',onScroll,{passive:true});onScroll();return()=>window.removeEventListener('scroll',onScroll);
 },[]);
 useEffect(()=>{if(modal&&!dialogRef.current.open)dialogRef.current.showModal();else if(!modal&&dialogRef.current.open)dialogRef.current.close()},[modal]);
 function go(e,id){if(article)return;e.preventDefault();setMenu(false);setActive(id);document.getElementById(id)?.scrollIntoView({behavior:'smooth'});history.replaceState(null,'','#'+id)}
 function move(i){setSlide(s=>(s+i+t.hero.length)%t.hero.length)}
 const s=t.hero[slide];
 const image=review?.[s.photo];
 useEffect(()=>{if(article||!playing||hovered||focused)return;const timer=setInterval(()=>setSlide(n=>(n+1)%t.hero.length),5000);return()=>clearInterval(timer)},[playing,hovered,focused,slide,t.hero.length]);
 return <div className="public-site">
  <header className="header">
   <div className="header-inner wrap">
    <a href={homeLink('home')} onClick={e=>go(e,'home')} className="brand" aria-label={t.brand+' '+t.associates}>
      <img src={logo} alt={firm.name}/>
      <div><strong>{t.brand}</strong><span>{t.associates}</span></div>
    </a>
    <nav className={menu?'nav open':'nav'} aria-label={t.navLabel}>
      {navIds.map((id,i)=><a key={id} className={active===id?'active':''} href={homeLink(id)} onClick={e=>go(e,id)}>{id==='media' && review?.videos ? t.mediaNav : t.nav[i]}</a>)}
    </nav>
    {firm.languages.length>1 && <button className="language" onClick={switchLanguage} aria-label={t.switchLanguage}><Globe size={17}/>{t.lang}</button>}
    <button className="menu-toggle" aria-label={menu?t.close:t.menu} aria-expanded={menu} onClick={()=>setMenu(v=>!v)}>{menu?<X/>:<Menu/>}</button>
   </div>
  </header>
  <main>
    {article ? <Articles lang={lang} page={article}/> : <>
    <section className={'hero photo-hero hero-'+slide} id="home" aria-roledescription="carousel" onMouseEnter={()=>setHovered(true)} onMouseLeave={()=>setHovered(false)} onFocusCapture={()=>setFocused(true)} onBlurCapture={e=>{if(!e.currentTarget.contains(e.relatedTarget))setFocused(false)}}>
     <div className="hero-overlay"></div>
     {image && <div className="hero-photo" key={s.photo}><img className="client-photo" fetchPriority="high" src={image.src} style={{objectPosition:image.position}} alt={t.alt[s.photo]}/></div>}
     <div className="hero-inner wrap">
       <div className="hero-copy" key={slide+'-'+lang}>
        <p className="eyebrow hero-eyebrow">{s.eyebrow}</p>
        <h1>{s.heading.split('\n').map((line,i)=><React.Fragment key={i}>{i>0&&<br/>}<span className={i>0?'highlight':''}>{line}</span></React.Fragment>)}</h1>
        <p className="hero-sub">{s.sub}</p>
        <a className="primary-button" href={s.link} onClick={e=>go(e,s.link.slice(1))}>{s.cta}</a>
       </div>
       <div className="slider-controls" aria-label={t.slides}>
        <button onClick={()=>setPlaying(p=>!p)} aria-label={playing?t.pause:t.play}>{playing?<Pause size={17}/>:<Play size={17}/>}</button>
        <button onClick={()=>move(-1)} aria-label={t.previous}><ChevronLeft size={20}/></button>
        <div className="dots">{t.hero.map((_,i)=><button key={i} className={i===slide?'selected':''} onClick={()=>setSlide(i)} aria-label={t.slide+' '+(i+1)} aria-pressed={i===slide}/>)}</div>
        <button onClick={()=>move(1)} aria-label={t.next}><ChevronRight size={20}/></button>
       </div>
     </div>
    </section>
    <ProfessionalProfile images={review} t={t} lang={lang}/>
    <Articles lang={lang}/>
    <Testimonials lang={lang}/>
    <section className="contact section" id="contact">
     <div className="wrap contact-grid">
      <div><p className="eyebrow">{t.contact}</p><h2>{t.contactTitle}</h2><p>{t.contactText}</p></div>
      <a className="office-phone" href={"tel:"+firm.whatsapp.replace(/\s/g,"")}><Phone size={22}/>{firm.whatsapp}</a>
     </div>
    </section>
    </>}
  </main>
  <footer className="footer">
   <div className="wrap footer-inner"><div><strong><Copyright name={t.copyright} lang={lang}/></strong><span>{t.developed}</span></div><div className="footer-links">{firm.features.portal && <a className="staff-entry" href={offline?"?staff&lang="+lang:"/staff/?lang="+lang}>{t.staff}</a>}<button onClick={()=>setModal('disclaimer')}>{t.disclaimer}</button><button onClick={()=>setModal('privacy')}>{t.privacy}</button></div></div>
  </footer>
  {firm.whatsapp && <a className="whatsapp-chat" href={'https://wa.me/'+firm.whatsapp.replace(/\D/g,'')+'?text='+encodeURIComponent(t.whatsappMessage)}
    target="_blank" rel="noopener noreferrer" title={'WhatsApp · '+firm.whatsapp}>
    <svg viewBox="0 0 32 32" width="29" height="29" aria-hidden="true" fill="currentColor">
      <path fill="none" stroke="currentColor" strokeWidth="2.2" d="M5.1 22.5a12.8 12.8 0 1 1 4.6 4.5L3 29z"/>
      <path d="M11 8.6c.7 0 1 .1 1.3.8l1.5 3.5c.2.5 0 .9-.3 1.3l-1 1.2c1 2.2 3 4 5.4 4.9l1.6-2c.3-.4.7-.5 1.2-.3l3.4 1.6c.5.2.6.6.5 1.2-.2 2.3-2 3.6-4.2 3.6-4.5 0-12.7-6.6-12.7-12 0-1.7 1.4-3.8 3.3-3.8Z"/>
    </svg>
    <span>{t.chat}<small>WhatsApp · {firm.whatsapp}</small></span>
  </a>}
  <dialog ref={dialogRef} onCancel={()=>setModal(null)} onClose={()=>setModal(null)} onClick={e=>{if(e.target===dialogRef.current)setModal(null)}}>
   <div className="dialog-content"><div className="dialog-head"><h2>{modal==='privacy'?t.privacy:t.disclaimer}</h2><button onClick={()=>setModal(null)} aria-label={t.close}><X/></button></div><p>{modal==='privacy'?t.privacyText:t.disclaimerText}</p><button className="primary-button" onClick={()=>setModal(null)}>{t.close}</button></div>
  </dialog>
 </div>;
}

if (!import.meta.env.SSR) {
  for (const [key,value] of Object.entries(firm.colors)) document.documentElement.style.setProperty('--'+key,value);
  const root=document.getElementById('root');
  const {lang,article,staff}=readRoute(location);
  const path=pagePath(lang,article);
  if (firm.features.portal && staff) {
    document.querySelector('meta[name="robots"]')?.setAttribute('content','noindex,nofollow');
    const Portal=React.lazy(()=>import('./portal/Portal'));
    createRoot(root).render(<React.Suspense fallback="Opening staff demo…"><Portal firm={firm} home={offline?'?':pagePath(lang)}/></React.Suspense>);
  } else if (!offline && article && article!=='all' && !articles.some(item=>item.slug===article)) {
    location.replace(pagePath(lang,'all'));
  } else if (!offline && location.pathname!==path && (article || lang==='or')) {
    location.replace(path+location.hash);
  } else {
    const app=<App lang={lang} article={article}/>;
    if(root.hasChildNodes()) hydrateRoot(root,app);
    else createRoot(root).render(app);
  }
}

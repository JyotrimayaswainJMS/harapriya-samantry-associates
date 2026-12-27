import React,{useState,useEffect,useRef} from 'react';
import {createRoot} from 'react-dom/client';
import {Scale,Gavel,UsersRound,House,ShieldCheck,Building2,BookOpen,GraduationCap,Landmark,Clock,MapPin,Phone,Mail,Globe,Menu,X,ChevronLeft,ChevronRight,FileText,Pause,Play,Camera} from 'lucide-react';
import {translations} from './content';
import './styles.css';
import {photoFor} from './photos';

import Testimonials from './components/Testimonials';
import Articles from './components/Articles';
import Copyright from './components/Copyright';
import {firm} from './config/firm';

for (const [key,value] of Object.entries(firm.colors)) document.documentElement.style.setProperty('--'+key,value);
document.querySelector('link[rel="icon"]').href=firm.logo;
const Portal=React.lazy(()=>import('./portal/Portal'));

const query = new URLSearchParams(location.search);
const article = query.get('article');
const navIds=['home','practice','about','team','credentials','articles','contact'];
const practiceIcons=[Scale,Gavel,UsersRound,House,ShieldCheck,Building2];
const credIcons=[GraduationCap,FileText,Clock,Landmark];
const contactIcons=[MapPin,Phone,Mail,Clock];
const logo=firm.logo;
const heroPhotos={portrait:'our-team-1.jpg',team:'08-1024x768.jpg',court:'images.jpg',office:'images (1).jpg'};
function PhotoSlot({name,label,Icon=Camera,className=''}){ const photo=photoFor(name) ?? (name==='team' ? import.meta.env.BASE_URL + 'images/slider/' + heroPhotos.team : null);return photo?<img className={'client-photo '+className} src={photo} alt={label.replace(/ pending$/,'')}/>:<div className={'photo-slot '+className}><Icon size={70} strokeWidth={1.15}/><span>{label}</span></div>; }

function App(){
 const [lang,setLang]=useState(firm.languages.find(l=>l===query.get('lang'))||firm.languages[0]),[slide,setSlide]=useState(0),[menu,setMenu]=useState(false),[active,setActive]=useState(article?'articles':'home'),[modal,setModal]=useState(null);
 const homeLink=id=>(article?(lang==='or'?'?lang=or':'./'):'')+'#'+id;
 const dialogRef=useRef(null);
 const [playing,setPlaying]=useState(()=>!window.matchMedia('(prefers-reduced-motion: reduce)').matches),[hovered,setHovered]=useState(false),[focused,setFocused]=useState(false);
 const t=translations[lang];
 useEffect(()=>{document.documentElement.lang=lang;},[lang]);
 useEffect(()=>{
   if(article)return;
   const onScroll=()=>{let current='home'; for(const section of document.querySelectorAll('main section[id]')){if(section.getBoundingClientRect().top<160)current=section.id;}setActive(current)};
   window.addEventListener('scroll',onScroll,{passive:true});onScroll();return()=>window.removeEventListener('scroll',onScroll);
 },[]);
 useEffect(()=>{if(modal&&!dialogRef.current.open)dialogRef.current.showModal();else if(!modal&&dialogRef.current.open)dialogRef.current.close()},[modal]);
 function go(e,id){if(article)return;e.preventDefault();setMenu(false);setActive(id);document.getElementById(id)?.scrollIntoView({behavior:'smooth'});history.replaceState(null,'','#'+id)}
 function move(i){setSlide(s=>(s+i+t.hero.length)%t.hero.length)}
 const s=t.hero[slide];
 useEffect(()=>{if(article||!playing||hovered||focused)return;const timer=setInterval(()=>setSlide(n=>(n+1)%t.hero.length),5000);return()=>clearInterval(timer)},[playing,hovered,focused,slide,t.hero.length]);
 return <>
  <div className="preview-banner">{t.demo}
    {firm.features.portal && <a className="staff-entry" href={'?staff&lang='+lang}>{lang==='or'?'କର୍ମଚାରୀ ଲଗଇନ୍':'Staff Login'}</a>}
  </div>
  <header className="header">
   <div className="header-inner wrap">
    <a href={homeLink('home')} onClick={e=>go(e,'home')} className="brand" aria-label={t.brand+' '+t.associates}>
      <img src={logo} alt={firm.name}/>
      <div><strong>{t.brand}</strong><span>{t.associates}</span></div>
    </a>
    <nav className={menu?'nav open':'nav'} aria-label="Main navigation">
      {navIds.map((id,i)=><a key={id} className={active===id?'active':''} href={homeLink(id)} onClick={e=>go(e,id)}>{t.nav[i]}</a>)}
    </nav>
    {firm.languages.length>1 && <button className="language" onClick={()=>{setLang(l=>firm.languages[(firm.languages.indexOf(l)+1)%firm.languages.length]);setMenu(false)}} aria-label={'Switch language to '+t.lang}><Globe size={17}/>{t.lang}</button>}
    <button className="menu-toggle" aria-label={menu?t.close:t.menu} aria-expanded={menu} onClick={()=>setMenu(v=>!v)}>{menu?<X/>:<Menu/>}</button>
   </div>
  </header>
  <main>
    {article ? <Articles lang={lang} page={article}/> : <>
    <section className={'hero photo-hero hero-'+slide} id="home" aria-roledescription="carousel" onMouseEnter={()=>setHovered(true)} onMouseLeave={()=>setHovered(false)} onFocusCapture={()=>setFocused(true)} onBlurCapture={e=>{if(!e.currentTarget.contains(e.relatedTarget))setFocused(false)}}>
     <div className="hero-overlay"></div>
     <div className="hero-photo" key={s.photo}><img className="client-photo" src={import.meta.env.BASE_URL + 'images/slider/' + encodeURIComponent(heroPhotos[s.photo])} alt=""/></div>
     <div className="hero-inner wrap">
       <div className="hero-copy" key={slide+'-'+lang}>
        <p className="eyebrow hero-eyebrow">{s.eyebrow}</p>
        <h1>{s.heading.split('\n').map((line,i)=><React.Fragment key={i}>{i>0&&<br/>}<span className={i>0?'highlight':''}>{line}</span></React.Fragment>)}</h1>
        <p className="hero-sub">{s.sub}</p>
        <a className="primary-button" href={s.link} onClick={e=>go(e,s.link.slice(1))}>{s.cta}</a>
       </div>
       <div className="slider-controls" aria-label="Hero slides">
        <button onClick={()=>setPlaying(p=>!p)} aria-label={playing?t.pause:t.play}>{playing?<Pause size={17}/>:<Play size={17}/>}</button>
        <button onClick={()=>move(-1)} aria-label={t.previous}><ChevronLeft size={20}/></button>
        <div className="dots">{t.hero.map((_,i)=><button key={i} className={i===slide?'selected':''} onClick={()=>setSlide(i)} aria-label={'Slide '+(i+1)} aria-pressed={i===slide}/>)}</div>
        <button onClick={()=>move(1)} aria-label={t.next}><ChevronRight size={20}/></button>
       </div>
     </div>
    </section>
    <section className="about section" id="about">
     <div className="wrap about-grid">
      <div className="profile-image">
       <img src={import.meta.env.BASE_URL + 'images/slider/' + heroPhotos.portrait} alt={t.aboutTitle} width="500" height="500" loading="lazy"/>
       <div className="profile-tag"><Scale size={26} strokeWidth={1.5}/><span>{t.brand}<small>{t.associates}</small></span></div>
      </div>
      <div className="profile-text"><p className="eyebrow">{t.aboutEyebrow}</p><h2>{t.aboutTitle}</h2><p className="profile-sub">{t.aboutSub}</p><div className="gold-rule"></div><p>{t.aboutText}</p><div className="profile-note"><BookOpen size={22} strokeWidth={1.5}/><p>{t.aboutNote}</p></div><a className="outline-button" href="#credentials" onClick={e=>go(e,'credentials')}>{t.credentialsTitle}</a></div>
     </div>
    </section>
    <section className="practice section" id="practice">
      <div className="wrap">
       <div className="practice-layout">
        <div className="section-intro">
         <p className="eyebrow">{t.practiceEyebrow}</p><h2>{t.practiceTitle}</h2><div className="gold-rule"></div><p>{t.practiceIntro}</p>
        </div>
        <div className="practice-grid">
         {t.practices.map(([name,desc],i)=>{const Icon=practiceIcons[i];return <article className="practice-card" key={i}><span className="practice-icon"><Icon size={28} strokeWidth={1.6}/></span><h3>{name}</h3><p>{desc}</p></article>})}
        </div>
       </div>
      </div>
    </section>
    <section className="team section" id="team">
     <div className="wrap team-grid">
      <div className="team-copy"><p className="eyebrow">{t.teamEyebrow}</p><h2>{t.teamTitle}</h2><div className="gold-rule"></div><p>{t.teamIntro}</p><div className="team-note"><UsersRound size={22} strokeWidth={1.5}/><span>{t.teamProfile}</span></div></div>
      <div className="team-photo"><PhotoSlot name="team" label={t.teamPhoto} Icon={UsersRound}/></div>
     </div>
    </section>
    <section className="credentials section" id="credentials">
      <div className="wrap">
       <div className="section-heading"><h2>{t.credentialsTitle}</h2><p>{t.credentialsIntro}</p></div>
       <div className="credentials-grid">{t.credentials.map(([label,val],i)=>{const Icon=credIcons[i]; return <article key={i}><Icon size={29} strokeWidth={1.5}/><h3>{label}</h3><p>{val}</p></article>})}</div>
      </div>
    </section>
    <Articles lang={lang}/>
    <Testimonials lang={lang}/>
    <section className="contact section" id="contact">
     <div className="wrap contact-grid">
      <div><p className="eyebrow">{t.contactEyebrow}</p><h2>{t.contactTitle}</h2><div className="gold-rule"></div><p>{t.contactText}</p><p className="contact-note">{t.contactNote}</p></div>
      <div className="contact-details">{t.contactItems.map(([label,value],i)=>{const Icon=contactIcons[i];return <div key={i}><Icon size={23} strokeWidth={1.7}/><span><strong>{label}</strong><p>{value}</p></span></div>})}</div>
     </div>
    </section>
    </>}
  </main>
  <footer className="footer">
   <div className="wrap footer-inner"><div><strong><Copyright name={t.copyright} lang={lang}/></strong><span>{t.developed}</span></div><div className="footer-links"><button onClick={()=>setModal('disclaimer')}>{t.disclaimer}</button><button onClick={()=>setModal('privacy')}>{t.privacy}</button></div></div>
  </footer>
  {firm.whatsapp && <a className="whatsapp-chat" href={'https://wa.me/'+firm.whatsapp.replace(/\D/g,'')+'?text='+encodeURIComponent(t.whatsappMessage)}
    target="_blank" rel="noopener noreferrer" title={'WhatsApp · '+firm.whatsapp}>
    <svg viewBox="0 0 32 32" width="29" height="29" aria-hidden="true" fill="currentColor">
      <path fill="none" stroke="currentColor" strokeWidth="2.2" d="M5.1 22.5a12.8 12.8 0 1 1 4.6 4.5L3 29z"/>
      <path d="M11 8.6c.7 0 1 .1 1.3.8l1.5 3.5c.2.5 0 .9-.3 1.3l-1 1.2c1 2.2 3 4 5.4 4.9l1.6-2c.3-.4.7-.5 1.2-.3l3.4 1.6c.5.2.6.6.5 1.2-.2 2.3-2 3.6-4.2 3.6-4.5 0-12.7-6.6-12.7-12 0-1.7 1.4-3.8 3.3-3.8Z"/>
    </svg>
    <span>{lang==='or'?'ଆମ ସହ ଚାଟ୍ କରନ୍ତୁ':'Chat with us'}<small>WhatsApp · {firm.whatsapp}</small></span>
  </a>}
  <dialog ref={dialogRef} onCancel={()=>setModal(null)} onClose={()=>setModal(null)} onClick={e=>{if(e.target===dialogRef.current)setModal(null)}}>
   <div className="dialog-content"><div className="dialog-head"><h2>{modal==='privacy'?t.privacy:t.disclaimer}</h2><button onClick={()=>setModal(null)} aria-label={t.close}><X/></button></div><p>{modal==='privacy'?t.privacyText:t.disclaimerText}</p><button className="primary-button" onClick={()=>setModal(null)}>{t.close}</button></div>
  </dialog>
 </>;
}

createRoot(document.getElementById('root')).render(
  firm.features.portal && query.has('staff')
    ? <React.Suspense fallback="Opening staff demo…"><Portal firm={firm} home={query.get('lang')==='or'?'?lang=or':'./'}/></React.Suspense>
    : <App/>
);

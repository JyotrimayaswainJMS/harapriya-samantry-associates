import React from 'react';
import {yearsInPractice} from '../experience';
import {Newspaper} from 'lucide-react';

function Photo({image,alt,caption}) {
  if(!image) return null;
  return <figure>
    <img src={image.src} alt={alt} width={image.width} height={image.height} loading="lazy"/>
    <figcaption>{caption}</figcaption>
  </figure>;
}

function Heading({label,title}) {
  return <><p className="eyebrow">{label}</p><h2>{title}</h2></>;
}

export default function ProfessionalProfile({t,lang,images}) {
  const years=String(yearsInPractice()).replace(/\d/g,d=>lang==='or'?'୦୧୨୩୪୫୬୭୮୯'[d]:d);
  return <div className="career">
    <div id="credentials" className="facts"><dl className="wrap">
      {[t.start,years+'+',t.base].map((value,i)=><div key={i}><dt>{t.facts[i]}</dt><dd>{value}</dd></div>)}
    </dl></div>
    <section id="about" className="wrap portrait-section">
      {images && <figure><img src={images[7].src} alt={t.alt[7]} width="304" height="449"/>
        <figcaption>{t.brand}</figcaption></figure>}
      <div id="practice"><Heading label={t.about} title={t.heading}/>
        {t.bio.map(text=><p key={text}>{text}</p>)}
      </div>
    </section>
    <section id="journey" className="paper"><div className="wrap">
      <Heading label={t.journeyTag} title={t.journey}/>
      <div className="chronicle">
        <ol>{t.timeline.map(([date,title,body])=><li key={date}><b>{date}</b><h3>{title}</h3><p>{body}</p></li>)}</ol>
        <Photo image={images?.[38]} alt={t.alt[38]} caption={t.archive}/>
      </div>
    </div></section>
    <section id="leadership" className="wrap leadership">
      <div id="team"><Heading label={t.leaderTag} title={t.leadership}/>
        {t.groups.map(([title,body])=><article key={title}><h3>{title}</h3><p>{body}</p></article>)}
      </div>
      <Photo image={images?.[26]} alt={t.alt[26]} caption={t.delhi}/>
    </section>
    <section id="activities" className="ink"><div className="wrap">
      <Heading label={t.activityTag} title={t.activities}/>
      <div className="programme-grid">{t.programmes.map(([title,body],i)=>{
        const id=[17,14,10][i];
        const image=images?.[id];
        return <article key={title}>
          {image && <img src={image.src} alt={t.alt[id]} loading="lazy" width={image.width} height={image.height}/>}
          <h3>{title}</h3><p>{body}</p>
        </article>;
      })}</div>
    </div></section>
    <section id="social" className="wrap initiatives">
      <div><Heading label={t.socialTag} title={t.social}/></div>
      <div>{t.initiatives.map(([title,body])=><article key={title}><h3>{title}</h3><p>{body}</p></article>)}</div>
    </section>
    <section id="media" className="paper">
      {images?.videos?.length>0 && <div className="wrap event-videos" id="videos">
        <Heading label={t.videoTag} title={t.videoTitle}/>
        <p>{t.videoIntro}</p>
        <div>{images.videos.map(({id,src,poster})=>{
          const title=t.clips[id];
          return <figure key={id}>
            <video aria-label={title} controls playsInline preload="metadata" src={src} poster={poster}/>
            <figcaption>{title}</figcaption>
          </figure>;
        })}</div>
      </div>}
      <div className="wrap press">
      <div><Newspaper size={34} strokeWidth={1.3}/><h2>{t.media}</h2></div>
      <article><p className="eyebrow">{t.press}</p><h3>{t.news}</h3><p>{t.report}</p></article>
    </div></section>
  </div>;
}

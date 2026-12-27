import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import './ImageSlider.css';

const photos = [
  { file: '08-1024x768.jpg', en: 'Eight advocates gathered around an office desk', or: 'କାର୍ଯ୍ୟାଳୟର ଟେବୁଲ ଚାରିପାଖରେ ଆଠ ଜଣ ଆଇନଜୀବୀ' },
  { file: 'images.jpg', en: 'Advocate in a black gown standing with hands clasped', or: 'କଳା ଗାଉନ୍ ପିନ୍ଧି ଦୁଇ ହାତ ଛନ୍ଦି ଠିଆ ହୋଇଥିବା ଆଇନଜୀବୀ' },
  { file: 'images (1).jpg', en: 'Reports on a conference table with three people meeting by the window', or: 'ସଭାକକ୍ଷର ଟେବୁଲ ଉପରେ ରିପୋର୍ଟ ଓ ଝରକା ପାଖରେ ଆଲୋଚନାରତ ତିନି ଜଣ ବ୍ୟକ୍ତି' },
  { file: 'our-team-1.jpg', en: 'Smiling advocate wearing a black gown and white bands', or: 'କଳା ଗାଉନ୍ ଓ ଧଳା ବ୍ୟାଣ୍ଡ ପିନ୍ଧିଥିବା ହସମୁଖ ଆଇନଜୀବୀ' },
];

const labels = {
  en: { title: 'Photo gallery', prev: 'Previous photo', next: 'Next photo', pause: 'Pause autoplay', play: 'Enable autoplay', show: 'Show photo' },
  or: { title: 'ଫଟୋ ଗ୍ୟାଲେରୀ', prev: 'ପୂର୍ବ ଫଟୋ', next: 'ପରବର୍ତ୍ତୀ ଫଟୋ', pause: 'ସ୍ୱୟଂଚାଳିତ ପ୍ରଦର୍ଶନ ବନ୍ଦ କରନ୍ତୁ', play: 'ସ୍ୱୟଂଚାଳିତ ପ୍ରଦର୍ଶନ ଚାଲୁ କରନ୍ତୁ', show: 'ଫଟୋ ଦେଖନ୍ତୁ' },
};

export default function ImageSlider({ lang = 'en', images = photos }) {
  const t = labels[lang];
  const count = images.length;
  const [index, setIndex] = useState(0);
  const [hover, setHover] = useState(false);
  const [focus, setFocus] = useState(false);
  const [playing, setPlaying] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const touch = useRef(null);
  const rotating = playing && !hover && !focus && count > 1;

  useEffect(() => {
    if (!rotating) return;
    const timer = setTimeout(() => setIndex(i => (i + 1) % count), 5000);
    return () => clearTimeout(timer);
  }, [rotating, index, count]);

  if (!count) return null;
  const current = index % count;
  const move = step => setIndex(i => (i + step + count) % count);

  function finishSwipe(event) {
    const start = touch.current;
    touch.current = null;
    if (!start) return;
    const end = event.changedTouches[0];
    const dx = end.clientX - start.clientX;
    if (Math.abs(dx) > Math.max(45, Math.abs(end.clientY - start.clientY))) {
      move(dx < 0 ? 1 : -1);
    }
  }

  return (
    <section className="bg-[#eef4fa] py-8 md:py-14" aria-label={t.title}
      onPointerEnter={e => setHover(e.pointerType === 'mouse')}
      onPointerLeave={() => setHover(false)}
      onFocus={() => setFocus(true)}
      onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setFocus(false); }}
      onKeyDown={e => {
        if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
          e.preventDefault();
          move(e.key === 'ArrowLeft' ? -1 : 1);
        }
      }}>
      <div className="wrap overflow-hidden bg-[var(--navy)] text-white [box-shadow:0_14px_32px_#08084020]">
        <div className="relative aspect-[4/3] max-h-[480px] w-full overflow-hidden [touch-action:pan-y_pinch-zoom]"
          onTouchStart={e => { touch.current = e.touches.length === 1 ? e.touches[0] : null; }}
          onTouchCancel={() => { touch.current = null; }}
          onTouchEnd={finishSwipe}>
          {images.map((photo, i) => {
            const src = import.meta.env.BASE_URL + 'images/slider/' + encodeURIComponent(photo.file);
            return (
              <div key={photo.file} aria-hidden={i !== current}
                className={`absolute inset-0 transition-opacity duration-700 ${i === current ? 'opacity-100' : 'opacity-0'}`}>
                <div className="absolute -inset-10 bg-cover bg-center opacity-40 [filter:blur(40px)]"
                  style={{ backgroundImage: `url("${src}")` }} />
                <img className="relative h-full w-full object-contain" src={src} alt={photo[lang]} draggable={false}/>
              </div>
            );
          })}
        </div>
        <div className="flex flex-col items-center justify-between gap-3 px-3 py-4 sm:flex-row sm:px-8">
          <h2 className="flex items-center gap-3 text-xl text-white md:text-2xl">
            <span className="h-0.5 w-9 bg-[var(--gold)]"/>{t.title}
          </h2>
          <span className="sr-only" aria-live={rotating ? 'off' : 'polite'}>{images[current][lang]}</span>
          {count > 1 && <div className="flex items-center gap-2">
            <button type="button" className="gallery-control" aria-label={playing ? t.pause : t.play}
              onClick={() => setPlaying(p => !p)}>{playing ? <Pause size={17}/> : <Play size={17}/>}</button>
            <button type="button" className="gallery-control" aria-label={t.prev} onClick={() => move(-1)}><ChevronLeft/></button>
            <div className="flex flex-wrap justify-center">
              {images.map((photo, i) => (
                <button key={photo.file} type="button" aria-label={`${t.show} ${i + 1} — ${photo[lang]}`}
                  aria-pressed={current === i} onClick={() => setIndex(i)}
                  className="grid h-11 w-7 place-items-center border-0 bg-transparent p-0">
                  <span className={`h-2 rounded-full transition-all ${current === i ? 'w-5 bg-[#dbb86f]' : 'w-2 bg-white/60'}`}/>
                </button>
              ))}
            </div>
            <button type="button" className="gallery-control" aria-label={t.next} onClick={() => move(1)}><ChevronRight/></button>
          </div>}
        </div>
      </div>
    </section>
  );
}

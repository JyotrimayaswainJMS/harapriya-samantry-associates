import React,{useEffect,useState} from 'react';
import {ArrowLeft,ArrowRight} from 'lucide-react';

function capacity(){
  return matchMedia('(max-width:640px)').matches ? 1 : matchMedia('(max-width:1024px)').matches ? 2 : 3;
}

export default function CardPages({items,lang,label,children}){
  const [size,setSize]=useState(capacity);
  const [anchor,setAnchor]=useState(0);
  useEffect(()=>{
    const resize=()=>setSize(capacity());
    window.addEventListener('resize',resize);
    return ()=>window.removeEventListener('resize',resize);
  },[]);
  const page=Math.floor(anchor/size);
  const count=Math.ceil(items.length/size);
  const number=new Intl.NumberFormat(lang==='or'?'or-IN-u-nu-orya':'en');
  const move=step=>setAnchor(((page+step+count)%count)*size);
  return <>
    <div className="article-grid">{items.slice(page*size,(page+1)*size).map(children)}</div>
    {count>1 && <div className="card-pages" role="group" aria-label={label}>
      <button aria-label={lang==='or'?'ପୂର୍ବ ପୃଷ୍ଠା':'Previous page'} onClick={()=>move(-1)}><ArrowLeft/></button>
      <span aria-live="polite" aria-atomic="true">{number.format(page+1)} / {number.format(count)}</span>
      <button aria-label={lang==='or'?'ପର ପୃଷ୍ଠା':'Next page'} onClick={()=>move(1)}><ArrowRight/></button>
    </div>}
  </>;
}

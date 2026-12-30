import React from 'react';
import {Quote, CircleUserRound} from 'lucide-react';
import CardPages from './CardPages';
import './Testimonials.css';

const testimonials = [
  {
    en: 'Harapriya Ma’am is very supportive and patient. She spent hours listening to me and understanding my concerns. I genuinely felt heard and supported.',
    or: 'ହରପ୍ରିୟା ମ୍ୟାଡାମ୍‌ଙ୍କର ବହୁତ ଧୈର୍ଯ୍ୟ। ସେ ସବୁବେଳେ ମୋତେ ସାହାରା ଦେଇଛନ୍ତି। ମୋ ମନରେ କ’ଣ ସବୁ ଚିନ୍ତା ଥିଲା, ସେସବୁ ବୁଝିବା ପାଇଁ ସେ ଘଣ୍ଟା ଘଣ୍ଟା ଧରି ମୋ କଥା ଶୁଣିଲେ। ମୋତେ ସତରେ ଲାଗିଲା ଯେ କେହି ଜଣେ ମୋ କଥା ମନ ଦେଇ ଶୁଣୁଛନ୍ତି ଆଉ ମୋ ପାଖରେ ଅଛନ୍ତି।',
  },
  {
    en: 'Her extensive legal experience and guidance helped me win my matrimonial case. I am grateful for her support throughout the process.',
    or: 'ଆଇନ କ୍ଷେତ୍ରରେ ତାଙ୍କର ଦୀର୍ଘ ଅନୁଭବ ଓ ପରାମର୍ଶ ମୋତେ ମୋର ବୈବାହିକ ବିବାଦ ସମ୍ପର୍କିତ ମାମଲା ଜିତିବାରେ ସାହାଯ୍ୟ କଲା। ଆରମ୍ଭରୁ ଶେଷ ପର୍ଯ୍ୟନ୍ତ ସେ ଯେଭଳି ମୋ ପାଖରେ ରହିଲେ, ସେଥିପାଇଁ ମୁଁ ତାଙ୍କ ପାଖରେ କୃତଜ୍ଞ।',
  },
  {
    en: 'She was always available whenever I needed her guidance. I particularly appreciated her openness to my suggestions and willingness to consider my perspective.',
    or: 'ଯେତେବେଳେ ବି ତାଙ୍କ ପରାମର୍ଶ ଦରକାର ପଡ଼ିଛି, ମୁଁ ତାଙ୍କ ସହ କଥା ହୋଇପାରିଛି। ସେ ଖୋଲା ମନରେ ମୋ ପ୍ରସ୍ତାବ ଶୁଣୁଥିଲେ ଆଉ ମୋ ଦୃଷ୍ଟିକୋଣରୁ ମଧ୍ୟ କଥାଟିକୁ ବିଚାର କରୁଥିଲେ। ତାଙ୍କର ଏହି ଗୁଣଟି ମୋତେ ବିଶେଷ ଭଲ ଲାଗିଲା।',
  },
  {
    en: 'One of my relatives recommended Harapriya Ma’am when I was dealing with a property dispute. She took over my case midway and helped bring the matter to a successful resolution.',
    or: 'ସମ୍ପତ୍ତି ନେଇ ବିବାଦ ଚାଲିଥିବା ବେଳେ ମୋର ଜଣେ ସମ୍ପର୍କୀୟ ହରପ୍ରିୟା ମ୍ୟାଡାମ୍‌ଙ୍କୁ ଭେଟିବାକୁ ପରାମର୍ଶ ଦେଲେ। ମାମଲା ଅଧାରୁ ସେ ଦାୟିତ୍ୱ ନେଲେ ଆଉ ବିବାଦର ସଫଳ ସମାଧାନ କରିବାରେ ସାହାଯ୍ୟ କଲେ।',
  },
  {
    en: 'Harapriya Ma’am has a good legal team working alongside her. I really appreciated the team’s support.',
    or: 'ହରପ୍ରିୟା ମ୍ୟାଡାମ୍‌ଙ୍କ ସହ ଖୁବ୍ ଭଲ ଆଇନଜୀବୀ ଦଳ କାମ କରନ୍ତି। ସେମାନଙ୍କଠାରୁ ଯେଉଁ ସହଯୋଗ ପାଇଲି, ସେଥିପାଇଁ ମୁଁ ସତରେ କୃତଜ୍ଞ।',
  },
  {
    en: 'Before meeting Harapriya Ma’am, I was worried and anxious about my court case. Her reassuring presence and guidance gave me the confidence to face the legal process without fear.',
    or: 'ହରପ୍ରିୟା ମ୍ୟାଡାମ୍‌ଙ୍କୁ ଭେଟିବା ଆଗରୁ କୋର୍ଟ ମାମଲାକୁ ନେଇ ମୋ ମନରେ ବହୁତ ଚିନ୍ତା ଆଉ ଭୟ ଥିଲା। ସେ ପାଖରେ ଅଛନ୍ତି ବୋଲି ମୋତେ ଭରସା ମିଳିଲା। ସେହି ଭରସା ଓ ତାଙ୍କ ପରାମର୍ଶ ଯୋଗୁଁ ବିନା ଭୟରେ ଅଦାଲତର ସବୁ ପ୍ରକ୍ରିୟାକୁ ସାମ୍ନା କରିବାର ଆତ୍ମବିଶ୍ୱାସ ଆସିଲା।',
  },
];

export default function Testimonials({lang}){
  const odia=lang==='or';
  const title=odia?'ମହକିଲଙ୍କ ମତାମତ':'Testimonials';
  return <section className="section testimonials" id="testimonials" aria-labelledby="testimonials-heading">
    <div className="wrap" data-nosnippet="">
      <h2 id="testimonials-heading">{title}</h2>
      <CardPages items={testimonials} lang={lang} label={title}>
        {review=><article key={review.en}>
          <Quote aria-hidden="true" size={32}/>
          <blockquote>{review[lang]}</blockquote>
          <small><CircleUserRound aria-hidden="true"/> {odia?'ଜଣେ ମହକିଲ':'Anonymous client'}</small>
        </article>}
      </CardPages>
    </div>
  </section>;
}

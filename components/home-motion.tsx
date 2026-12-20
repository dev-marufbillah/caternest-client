'use client';
import {useEffect} from 'react';

// Progressive enhancement: the server-rendered page is visible without this module.
export function HomeMotion(){
 useEffect(()=>{
  const root=document.querySelector<HTMLElement>('.home-page');
  const preference=window.matchMedia('(prefers-reduced-motion: reduce)');
  if(!root||preference.matches)return;
  let disposed=false;let stopSmooth:(()=>void)|undefined;let observer:IntersectionObserver|undefined;let mutations:MutationObserver|undefined;let fallback:ReturnType<typeof setTimeout>|undefined;
  const activeAnimations: {complete:()=>void}[]=[];
  const initialLoader=document.documentElement.classList.contains('site-loader-running');
  const mobile=window.matchMedia('(max-width: 767px)').matches;
  const easing=[.22,1,.36,1] as [number,number,number,number];
  const run=async()=>{
   const {animate}=await import('framer-motion/dom/mini');
   if(disposed||preference.matches)return;
   const seen=new WeakSet<Element>();
   const selector='.home-kicker, .home-section:not(.journey-section) h2, .home-hero-description, .home-intro, .home-aside, .home-actions > a, .home-scroll, .home-text-link, .home-step, .home-package:not(.home-skeleton), .home-time-card, .home-reason, .home-occasion-list a, .home-reviews blockquote, .home-partner h2, .home-partner p:not(.home-kicker), .home-partner > a, .journey-copy .home-kicker, .journey-word, .journey-copy > p:not(.home-kicker), .journey-photos figure, .journey-package, .journey-service, .journey-highlights li, .review-word, .review-star';
   const reveal=(element:HTMLElement,index:number)=>{
    if(seen.has(element))return;seen.add(element);if(initialLoader&&element.closest('.home-hero'))return;if(mobile&&element.classList.contains('home-hero-description'))return;
    const delay=Math.min(index%4,3)*(mobile?.045:.075);
    const isPhoto=element.matches('.journey-photos figure');const isWord=element.matches('.journey-word,.review-word,.review-star');const start=isPhoto?`translateX(${index%2?30:-30}px) scale(.97)`:`translateY(${isWord?10:mobile?20:32}px)`;const anim=animate(element,{opacity:[isWord?.65:.8,1],transform:[start,'translate(0px,0px) scale(1)']},{duration:isWord?.45:.65,delay,ease:easing});
    activeAnimations.push(anim);
    void anim.then(()=>{anim.cancel();element.style.removeProperty('transform');element.style.removeProperty('opacity')});
    if(element.matches('.home-step,.home-reason,.journey-highlights li'))element.querySelectorAll<SVGGeometryElement>('svg path, svg line, svg polyline, svg circle, svg rect').forEach(shape=>{try{const length=shape.getTotalLength();if(!length)return;const draw=shape.animate([{strokeDasharray:`${length} ${length}`,strokeDashoffset:length},{strokeDasharray:`${length} ${length}`,strokeDashoffset:0}],{duration:650,delay:delay*1000,easing:'cubic-bezier(.22,1,.36,1)'});draw.onfinish=()=>draw.cancel()}catch{}});
   };
   root.querySelectorAll<HTMLElement>('.hero-reveal-line').forEach((el,i)=>reveal(el,i));
   const scan=()=>root.querySelectorAll<HTMLElement>(selector).forEach(el=>{if(!seen.has(el))observer?.observe(el)});
   observer=new IntersectionObserver(entries=>{for(const entry of entries){if(!entry.isIntersecting)continue;observer?.unobserve(entry.target);const el=entry.target as HTMLElement;const peers=el.parentElement?Array.from(el.parentElement.children):[];reveal(el,Math.max(0,peers.indexOf(el)))}} ,{threshold:.12});
   scan();mutations=new MutationObserver(scan);mutations.observe(root,{childList:true,subtree:true});
  };
  const start=()=>{if(fallback)clearTimeout(fallback);window.removeEventListener('caternest-site-loader-end',start);void run()};
  if(document.documentElement.classList.contains('site-loader-running')){window.addEventListener('caternest-site-loader-end',start,{once:true});fallback=setTimeout(start,8500)}else start();
  if(!mobile){void import('lenis').then(({default:Lenis})=>{if(disposed||preference.matches)return;const lenis=new Lenis({autoRaf:true,smoothWheel:true,lerp:.13,prevent:node=>Boolean(node.closest('[data-lenis-prevent]'))});stopSmooth=()=>lenis.destroy()})}
  const fine=window.matchMedia('(hover: hover) and (pointer: fine)');
  const onMove=(event:PointerEvent)=>{if(!fine.matches||preference.matches||!root)return;const magnetic=(event.target as Element).closest<HTMLElement>('.journey-buttons .home-button');if(magnetic){const box=magnetic.getBoundingClientRect();magnetic.style.transform=`translate(${((event.clientX-box.left)/box.width-.5)*6}px,${((event.clientY-box.top)/box.height-.5)*6}px)`}const target=(event.target as Element).closest<HTMLElement>('.home-package,.home-step,.home-reason,.journey-package,.journey-service');if(!target)return;const rect=target.getBoundingClientRect(),x=(event.clientX-rect.left)/rect.width,y=(event.clientY-rect.top)/rect.height;target.style.setProperty('--tilt-x',`${(0.5-y)*12}deg`);target.style.setProperty('--tilt-y',`${(x-.5)*12}deg`);target.style.setProperty('--glow-x',`${x*100}%`);target.style.setProperty('--glow-y',`${y*100}%`);};
  const onOut=(event:PointerEvent)=>{const magnetic=(event.target as Element).closest<HTMLElement>('.journey-buttons .home-button');if(magnetic&&!magnetic.contains(event.relatedTarget as Node))magnetic.style.removeProperty('transform');const target=(event.target as Element).closest<HTMLElement>('.home-package,.home-step,.home-reason,.journey-package,.journey-service');if(target&&!target.contains(event.relatedTarget as Node)){target.style.removeProperty('--tilt-x');target.style.removeProperty('--tilt-y')}};
  let photoFrame=0;const updatePhotos=()=>{photoFrame=0;if(!fine.matches||preference.matches)return;root.querySelectorAll<HTMLElement>('.journey-section').forEach(section=>{const r=section.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;const amount=Math.max(-10,Math.min(10,(innerHeight/2-(r.top+r.height/2))*.025));section.querySelectorAll<HTMLElement>('.journey-photos img').forEach((img,i)=>img.style.setProperty('--parallax-y',`${i%2?-amount:amount}px`))})};const onPhotoScroll=()=>{if(!photoFrame)photoFrame=requestAnimationFrame(updatePhotos)};window.addEventListener('scroll',onPhotoScroll,{passive:true});
  root.addEventListener('pointermove',onMove);root.addEventListener('pointerout',onOut);
  const stop=()=>{window.removeEventListener('scroll',onPhotoScroll);cancelAnimationFrame(photoFrame);root.removeEventListener('pointermove',onMove);root.removeEventListener('pointerout',onOut);observer?.disconnect();mutations?.disconnect();activeAnimations.forEach(a=>a.complete());stopSmooth?.()};
  const onPreference=()=>{if(preference.matches)stop()};preference.addEventListener('change',onPreference);
  return()=>{disposed=true;if(fallback)clearTimeout(fallback);window.removeEventListener('caternest-site-loader-end',start);preference.removeEventListener('change',onPreference);stop()};
 },[]);
 return null;
}

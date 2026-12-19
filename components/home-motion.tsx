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
  const mobile=window.matchMedia('(max-width: 767px)').matches;
  const easing=[.22,1,.36,1] as [number,number,number,number];
  const run=async()=>{
   const {animate}=await import('framer-motion/dom/mini');
   if(disposed||preference.matches)return;
   const seen=new WeakSet<Element>();
   const selector='.home-kicker, .home-section h2, .home-hero-description, .home-intro, .home-aside, .home-actions > a, .home-scroll, .home-text-link, .home-step, .home-package:not(.home-skeleton), .home-time-card, .home-reason, .home-occasion-list a, .home-reviews blockquote, .home-partner h2, .home-partner p:not(.home-kicker), .home-partner > a';
   const reveal=(element:HTMLElement,index:number)=>{
    if(seen.has(element))return;seen.add(element);
    const delay=Math.min(index%4,3)*(mobile?.045:.075);
    const anim=animate(element,{opacity:[.8,1],transform:[`translateY(${mobile?20:32}px)`,'translateY(0px)']},{duration:.65,delay,ease:easing});
    activeAnimations.push(anim);
    void anim.then(()=>{anim.cancel();element.style.removeProperty('transform');element.style.removeProperty('opacity')});
    if(element.classList.contains('home-step'))element.querySelectorAll<SVGGeometryElement>('svg path, svg line, svg polyline, svg circle, svg rect').forEach(shape=>{try{const length=shape.getTotalLength();if(!length)return;const draw=shape.animate([{strokeDasharray:`${length} ${length}`,strokeDashoffset:length},{strokeDasharray:`${length} ${length}`,strokeDashoffset:0}],{duration:650,delay:delay*1000,easing:'cubic-bezier(.22,1,.36,1)'});draw.onfinish=()=>draw.cancel()}catch{}});
   };
   root.querySelectorAll<HTMLElement>('.hero-reveal-line').forEach((el,i)=>reveal(el,i));
   const scan=()=>root.querySelectorAll<HTMLElement>(selector).forEach(el=>{if(!seen.has(el))observer?.observe(el)});
   observer=new IntersectionObserver(entries=>{for(const entry of entries){if(!entry.isIntersecting)continue;observer?.unobserve(entry.target);const el=entry.target as HTMLElement;const peers=el.parentElement?Array.from(el.parentElement.children):[];reveal(el,Math.max(0,peers.indexOf(el)))}} ,{threshold:.12});
   scan();mutations=new MutationObserver(scan);mutations.observe(root,{childList:true,subtree:true});
  };
  const start=()=>{if(fallback)clearTimeout(fallback);window.removeEventListener('caternest:home-ready',start);void run()};
  if(document.documentElement.dataset.caternestLoading==='true'){window.addEventListener('caternest:home-ready',start,{once:true});fallback=setTimeout(start,1500)}else start();
  if(!mobile){void import('lenis').then(({default:Lenis})=>{if(disposed||preference.matches)return;const lenis=new Lenis({autoRaf:true,smoothWheel:true,lerp:.13,prevent:node=>Boolean(node.closest('[data-lenis-prevent]'))});stopSmooth=()=>lenis.destroy()})}
  const stop=()=>{observer?.disconnect();mutations?.disconnect();activeAnimations.forEach(a=>a.complete());stopSmooth?.()};
  const onPreference=()=>{if(preference.matches)stop()};preference.addEventListener('change',onPreference);
  return()=>{disposed=true;if(fallback)clearTimeout(fallback);window.removeEventListener('caternest:home-ready',start);preference.removeEventListener('change',onPreference);stop()};
 },[]);
 return null;
}

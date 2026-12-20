'use client';
import {useEffect} from 'react';

// Progressive enhancement: the server-rendered page is visible without this module.
export function HomeMotion(){
 useEffect(()=>{
  const root=document.querySelector<HTMLElement>('.home-page');
  const preference=window.matchMedia('(prefers-reduced-motion: reduce)');
  if(!root||preference.matches)return;
  let disposed=false;let stopSmooth:(()=>void)|undefined;
  const mobile=window.matchMedia('(max-width: 767px)').matches;
  if(!mobile){void import('lenis').then(({default:Lenis})=>{if(disposed||preference.matches)return;const lenis=new Lenis({autoRaf:true,smoothWheel:true,lerp:.13,prevent:node=>Boolean(node.closest('[data-lenis-prevent]'))});stopSmooth=()=>lenis.destroy()})}
  const fine=window.matchMedia('(hover: hover) and (pointer: fine)');
  const onMove=(event:PointerEvent)=>{if(!fine.matches||preference.matches||!root)return;const magnetic=(event.target as Element).closest<HTMLElement>('.journey-buttons .home-button');if(magnetic){const box=magnetic.getBoundingClientRect();magnetic.style.transform=`translate(${((event.clientX-box.left)/box.width-.5)*6}px,${((event.clientY-box.top)/box.height-.5)*6}px)`}const target=(event.target as Element).closest<HTMLElement>('.home-package,.home-step,.home-reason,.journey-package,.journey-service');if(!target)return;const rect=target.getBoundingClientRect(),x=(event.clientX-rect.left)/rect.width,y=(event.clientY-rect.top)/rect.height;target.style.setProperty('--tilt-x',`${(0.5-y)*12}deg`);target.style.setProperty('--tilt-y',`${(x-.5)*12}deg`);target.style.setProperty('--glow-x',`${x*100}%`);target.style.setProperty('--glow-y',`${y*100}%`);};
  const onOut=(event:PointerEvent)=>{const magnetic=(event.target as Element).closest<HTMLElement>('.journey-buttons .home-button');if(magnetic&&!magnetic.contains(event.relatedTarget as Node))magnetic.style.removeProperty('transform');const target=(event.target as Element).closest<HTMLElement>('.home-package,.home-step,.home-reason,.journey-package,.journey-service');if(target&&!target.contains(event.relatedTarget as Node)){target.style.removeProperty('--tilt-x');target.style.removeProperty('--tilt-y')}};
  let photoFrame=0;const updatePhotos=()=>{photoFrame=0;if(!fine.matches||preference.matches)return;root.querySelectorAll<HTMLElement>('.journey-section').forEach(section=>{const r=section.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;const amount=Math.max(-10,Math.min(10,(innerHeight/2-(r.top+r.height/2))*.025));section.querySelectorAll<HTMLElement>('.journey-photos img').forEach((img,i)=>img.style.setProperty('--parallax-y',`${i%2?-amount:amount}px`))})};const onPhotoScroll=()=>{if(!photoFrame)photoFrame=requestAnimationFrame(updatePhotos)};window.addEventListener('scroll',onPhotoScroll,{passive:true});
  root.addEventListener('pointermove',onMove);root.addEventListener('pointerout',onOut);
  const stop=()=>{window.removeEventListener('scroll',onPhotoScroll);cancelAnimationFrame(photoFrame);root.removeEventListener('pointermove',onMove);root.removeEventListener('pointerout',onOut);stopSmooth?.()};
  const onPreference=()=>{if(preference.matches)stop()};preference.addEventListener('change',onPreference);
  return()=>{disposed=true;preference.removeEventListener('change',onPreference);stop()};
 },[]);
 return null;
}

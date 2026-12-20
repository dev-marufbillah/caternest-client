'use client';
import {useEffect,type RefObject} from 'react';
/** One passive scroll controller for public and dashboard headers. */
export function useScrollHeader(ref:RefObject<HTMLElement|null>,locked:boolean){
 useEffect(()=>{const el=ref.current;if(!el)return;let timer:ReturnType<typeof setTimeout>|undefined;let frame=0;
 const show=()=>el.removeAttribute('data-scroll-hidden');
 const update=()=>{frame=0;const active=el.contains(document.activeElement);const menu=!!el.querySelector('details[open], [aria-expanded="true"]');if(window.scrollY<80||locked||active||menu)show();else el.setAttribute('data-scroll-hidden','true')};
 const onScroll=()=>{if(!frame)frame=requestAnimationFrame(update);clearTimeout(timer);timer=setTimeout(()=>{if(frame)cancelAnimationFrame(frame);frame=requestAnimationFrame(()=>{frame=0;show()})},280)};
 window.addEventListener('scroll',onScroll,{passive:true});el.addEventListener('focusin',show);el.addEventListener('toggle',show,true);if(locked)show();return()=>{clearTimeout(timer);if(frame)cancelAnimationFrame(frame);window.removeEventListener('scroll',onScroll);el.removeEventListener('focusin',show);el.removeEventListener('toggle',show,true);show()};
 },[ref,locked]);
}

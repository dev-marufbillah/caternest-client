'use client';
import {useEffect,type RefObject} from 'react';
/** Hide only while scrolling; never hide an active menu or keyboard focus. */
export function useScrollHeader(ref:RefObject<HTMLElement|null>,locked:boolean){
 useEffect(()=>{const el=ref.current;if(!el)return;let timer:ReturnType<typeof setTimeout>|undefined;
 const show=()=>el.removeAttribute('data-scroll-hidden');
 const onScroll=()=>{const active=el.contains(document.activeElement);const menu=!!el.querySelector('details[open], [aria-expanded="true"]');if(window.scrollY<20||locked||active||menu)show();else el.setAttribute('data-scroll-hidden','true');clearTimeout(timer);timer=setTimeout(show,280)};
 window.addEventListener('scroll',onScroll,{passive:true});el.addEventListener('focusin',show);el.addEventListener('toggle',show,true);if(locked)show();return()=>{clearTimeout(timer);window.removeEventListener('scroll',onScroll);el.removeEventListener('focusin',show);el.removeEventListener('toggle',show,true);show()};
 },[ref,locked]);
}

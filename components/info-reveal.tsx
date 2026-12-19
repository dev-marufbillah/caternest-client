'use client';
import {useEffect} from 'react';
/** Progressive enhancement: content is visible even without JavaScript. */
export function InfoReveal(){useEffect(()=>{if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;const observer=new IntersectionObserver(entries=>{for(const entry of entries)if(entry.isIntersecting){(entry.target as HTMLElement).animate([{opacity:.55,transform:'translateY(18px)'},{opacity:1,transform:'translateY(0)'}],{duration:700,easing:'cubic-bezier(.2,.7,.2,1)'});observer.unobserve(entry.target)}},{threshold:.08});document.querySelectorAll('.info-reveal').forEach(el=>observer.observe(el));return()=>observer.disconnect()},[]);return null}

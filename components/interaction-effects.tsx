'use client';
import {useEffect} from 'react';
export function InteractionEffects(){useEffect(()=>{
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 const click=(event:MouseEvent)=>{if(reduce.matches)return;const el=(event.target as Element).closest<HTMLElement>('button,summary,a.home-button,a.nav-cta,.dashboard-sidebar a');if(!el)return;
  const svg=el.querySelector<SVGElement>('svg');if(svg){svg.animate([{transform:'scale(.9)'},{transform:'scale(1.15)'},{transform:'scale(1)'}],{duration:450,easing:'cubic-bezier(.22,1,.36,1)'});if(el.classList.contains('icon-action'))svg.querySelectorAll<SVGGeometryElement>('path,line,polyline,circle,rect').forEach(shape=>{try{const n=shape.getTotalLength();if(!n)return;const a=shape.animate([{strokeDasharray:`${n} ${n}`,strokeDashoffset:n},{strokeDasharray:`${n} ${n}`,strokeDashoffset:0}],{duration:650,easing:'cubic-bezier(.22,1,.36,1)'});a.onfinish=()=>a.cancel()}catch{}})}
  if(el.tagName==='SUMMARY')return;const rect=el.getBoundingClientRect();const dot=document.createElement('span');dot.className='tap-ripple';el.classList.add('has-tap-ripple');dot.style.left=`${event.detail?event.clientX-rect.left:rect.width/2}px`;dot.style.top=`${event.detail?event.clientY-rect.top:rect.height/2}px`;el.appendChild(dot);const a=dot.animate([{transform:'translate(-50%,-50%) scale(0)',opacity:.35},{transform:'translate(-50%,-50%) scale(1)',opacity:0}],{duration:600,easing:'cubic-bezier(.22,1,.36,1)'});a.onfinish=()=>dot.remove();
 };document.addEventListener('click',click);return()=>document.removeEventListener('click',click)
 },[]);return null}
export function IconAction({label,children}:{label:string;children:React.ReactNode}){return <button type="button" className="icon-action" aria-label={`Replay ${label} icon animation`}>{children}</button>}

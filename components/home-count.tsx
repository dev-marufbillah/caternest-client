'use client';
import {useEffect,useRef} from 'react';
export function HomeCount({value,label}:{value:number;label:string}){
 const ref=useRef<HTMLSpanElement>(null);
 useEffect(()=>{const el=ref.current;if(!el||matchMedia('(prefers-reduced-motion: reduce)').matches)return;let frame=0;let played=false;const observer=new IntersectionObserver(entries=>{if(!entries[0].isIntersecting||played)return;played=true;observer.disconnect();const start=performance.now();const tick=(now:number)=>{const t=Math.min(1,(now-start)/700);el.textContent=String(Math.round(value*(1-Math.pow(1-t,3))));if(t<1)frame=requestAnimationFrame(tick)};frame=requestAnimationFrame(tick)},{threshold:.3});observer.observe(el);return()=>{observer.disconnect();cancelAnimationFrame(frame);el.textContent=String(value)}},[value]);
 return <span className="home-stat"><strong ref={ref}>{value}</strong><span>{label}</span></span>
}

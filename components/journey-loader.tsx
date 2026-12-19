'use client';
import {useEffect,useRef,useState} from 'react';
import type {ComponentType} from 'react';
import Link from 'next/link';
// Keep the below-the-fold experience out of the initial homepage JavaScript.
export function JourneyLoader(){const anchor=useRef<HTMLDivElement>(null);const [Journey,setJourney]=useState<ComponentType|null>(null);
 useEffect(()=>{const el=anchor.current;if(!el)return;let cancelled=false;const observer=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)){observer.disconnect();void import('./occasion-journey').then(m=>{if(!cancelled)setJourney(()=>m.OccasionJourney)})}},{rootMargin:'1200px'});observer.observe(el);return()=>{cancelled=true;observer.disconnect()}},[]);
 return <div ref={anchor}>{Journey?<Journey/>:<div className="home-wrap journey-loader"><p>Discover catering for every occasion.</p><Link href="/packages">Explore packages ↗</Link></div>}</div>;
}

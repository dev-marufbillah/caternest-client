'use client';
import Link from 'next/link';
import {useEffect,useRef} from 'react';
import {DhakaClock} from './dhaka-clock';
import {HeroCookingPot} from './hero-cooking-pot';
export function HomeHero(){
 const hero=useRef<HTMLElement>(null);
 useEffect(()=>{
  const preference=matchMedia('(prefers-reduced-motion: reduce)');let disposed=false,started=false;let stop=()=>{};
  const start=()=>{if(started||disposed||preference.matches||!hero.current)return;started=true;
   void import('framer-motion').then(({animate,stagger})=>{if(disposed||preference.matches||!hero.current)return;
    const words=hero.current.querySelectorAll<HTMLElement>('.hero-reveal-line');
    const copy=hero.current.querySelectorAll<HTMLElement>('.home-kicker,.home-hero-description,.home-actions,.home-scroll,.home-hero-bottom');
    const wordMotion=animate(words,{opacity:[0,1],y:[24,0]},{duration:.7,delay:stagger(.075,{startDelay:.08}),ease:[.22,1,.36,1]});
    const copyMotion=animate(copy,{opacity:[0,1],y:[14,0]},{duration:.65,delay:stagger(.09,{startDelay:.24}),ease:[.22,1,.36,1]});
    stop=()=>{wordMotion.stop();copyMotion.stop();[...words,...copy].forEach(el=>{el.style.removeProperty('opacity');el.style.removeProperty('transform')})};
   }).catch(()=>{});
  };
  const onPreference=()=>{if(preference.matches)stop()};preference.addEventListener('change',onPreference);
  if(document.documentElement.classList.contains('site-loader-running'))window.addEventListener('caternest-site-loader-end',start,{once:true});else start();
  return()=>{disposed=true;window.removeEventListener('caternest-site-loader-end',start);preference.removeEventListener('change',onPreference);stop()};
 },[]);
 return <section ref={hero} className="home-hero"><div className="home-wrap home-hero-grid"><div className="home-hero-copy"><p className="home-kicker">A LITTLE MORE TO CELEBRATE · EST. FOR TOGETHERNESS</p><h1><span className="hero-line"><span className="hero-reveal-line">Every</span> <span className="hero-reveal-line">Event</span></span><span className="hero-line"><span className="hero-reveal-line">Deserves</span> <span className="hero-reveal-line">a</span></span><span className="hero-line"><em><span className="hero-reveal-line">Perfect</span> <span className="hero-reveal-line">Feast.</span></em></span></h1><p className="home-hero-description">Good food has a way of bringing us closer. Let’s make your next gathering one to remember.</p><div className="home-actions"><Link href="/packages" className="home-button">Explore Catering Services <span>↗</span></Link><Link href="/register" className="home-button home-button-outline">Become a Catering Partner <span>↗</span></Link></div><a href="#featured" className="home-scroll">SCROLL TO EXPLORE <span>↓</span></a></div><div className="hero-pot-slot"><HeroCookingPot/></div></div><div className="home-hero-bottom home-wrap"><span>MADE FOR MEANINGFUL MOMENTS</span><DhakaClock/></div></section>}

'use client';
import {useEffect} from 'react';

// The drawing exists without JavaScript; GSAP only enhances its decorative parts.
export function CookMotion(){
 useEffect(()=>{
  const scene=document.querySelector<HTMLElement>('.cook-scene');
  const progress=document.querySelector<HTMLElement>('.cook-progress-line i');
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  if(!scene||reduced.matches)return;
  let disposed=false;let cleanup=()=>{};
  if(matchMedia('(max-width: 767px)').matches){
   let frame=0;const update=()=>{frame=0;const max=Math.max(1,document.documentElement.scrollHeight-innerHeight);if(progress)progress.style.transform=`scaleY(${Math.max(0,Math.min(1,scrollY/max))})`};
   const onScroll=()=>{if(!frame)frame=requestAnimationFrame(update)};window.addEventListener('scroll',onScroll,{passive:true});update();cleanup=()=>{window.removeEventListener('scroll',onScroll);cancelAnimationFrame(frame)};
  }else{
   void Promise.all([import('gsap'),import('gsap/ScrollTrigger')]).then(([g,s])=>{
    if(disposed||reduced.matches)return;
    const gsap=g.gsap,ScrollTrigger=s.ScrollTrigger;gsap.registerPlugin(ScrollTrigger);
    const ctx=gsap.context(()=>{
     gsap.set('.chef-stir-arm',{transformOrigin:'12% 12%'});gsap.set('.chef-head',{transformOrigin:'50% 90%'});gsap.set('.chef-pot',{transformOrigin:'50% 85%'});gsap.set('.chef-cover',{transformOrigin:'50% 50%'});
     const timeline=gsap.timeline({scrollTrigger:{trigger:document.documentElement,start:0,end:'max',scrub:.35,invalidateOnRefresh:true,onUpdate:self=>{if(progress)progress.style.transform=`scaleY(${self.progress})`}}});
     timeline.to('.chef-fire',{opacity:1,duration:.4},0).to('.chef-dropping',{y:120,x:75,opacity:0,duration:.8},.65).to('.chef-food',{opacity:.9,duration:.6},1).to('.chef-steam',{opacity:.85,duration:.6},1.5)
      .to('.chef-stir-arm',{rotation:-13,duration:.4,repeat:3,yoyo:true,ease:'sine.inOut'},1.6)
      .to('.chef-head',{rotation:-6,duration:.6},2.8).to('.chef-taste',{opacity:1,y:-18,duration:.6},2.8).to('.chef-stir-arm',{opacity:.35,duration:.5},2.8)
      .to('.chef-taste',{opacity:0,duration:.5},3.7).to('.chef-head',{rotation:0,duration:.6},3.7).to('.chef-pot',{rotation:13,x:28,y:-18,duration:.8},3.8).to('.chef-serving',{opacity:1,y:-10,duration:.6},4)
      .to('.chef-cover',{opacity:1,y:0,duration:.6},4.45).to('.chef-steam',{opacity:0,y:-25,duration:.7},4.7).to('.chef-fire',{opacity:.25,duration:.7},4.7).to('.chef-dropping',{opacity:0,duration:.3},4.7);
    },scene);
    cleanup=()=>ctx.revert();
   });
  }
  const onChange=()=>{if(reduced.matches)cleanup()};reduced.addEventListener('change',onChange);
  return()=>{disposed=true;cleanup();reduced.removeEventListener('change',onChange)};
 },[]);
 return null;
}

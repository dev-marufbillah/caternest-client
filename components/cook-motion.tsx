'use client';
import {useEffect} from 'react';

// SVG is already visible as a static drawing if JavaScript or motion is unavailable.
export function CookMotion(){
 useEffect(()=>{
  const scene=document.querySelector<HTMLElement>('.cook-scene');
  const preference=matchMedia('(prefers-reduced-motion: reduce)');
  if(!scene||preference.matches)return;
  let disposed=false;let stop:(()=>void)|undefined;
  const get=(s:string)=>scene.querySelector<SVGElement>(s);
  const ingredients=get('.cook-ingredients'),pot=get('.cook-pot'),steam=get('.cook-steam'),plate=get('.cook-plate'),serve=get('.cook-serve'),lid=get('.cook-cloche-lid'),knob=get('.cook-cloche-knob'),flame=get('.cook-flame');
  const lines=scene.querySelectorAll<SVGElement>('.cook-draw');const meter=document.querySelector<HTMLElement>('.cook-progress-line i');
  const mobile=matchMedia('(max-width: 767px)').matches;
  let ranges={feature:0,how:0,occasions:0,reviews:0,end:1};
  const locate=(selector:string)=>{const el=document.querySelector(selector);return el?el.getBoundingClientRect().top+scrollY:0};
  const measure=()=>{ranges={feature:locate('.home-featured'),how:locate('.home-how'),occasions:locate('.home-occasions'),reviews:locate('.home-reviews'),end:Math.max(1,document.documentElement.scrollHeight-innerHeight)}};
  const smooth=(a:number,b:number,x:number)=>{const t=Math.max(0,Math.min(1,(x-a)/Math.max(1,b-a)));return t*t*(3-2*t)};
  const opacity=(el:SVGElement|null,v:number)=>{if(el)el.style.opacity=String(Math.max(0,Math.min(1,v)))};
  const move=(el:SVGElement|null,x:number,y:number,r=0)=>{if(el)el.style.transform=`translate(${x.toFixed(1)}px,${y.toFixed(1)}px) rotate(${r.toFixed(1)}deg)`};
  const update=(progress:number)=>{const y=progress*ranges.end;const fold=smooth(ranges.feature-innerHeight*.7,ranges.how,y);const cooking=smooth(ranges.how-innerHeight*.7,ranges.how+innerHeight*.25,y);const plating=smooth(ranges.occasions-innerHeight*.55,ranges.occasions+innerHeight*.35,y);const serving=smooth(ranges.reviews-innerHeight*.65,ranges.reviews+innerHeight*.25,y);const finish=smooth(ranges.end-innerHeight*.5,ranges.end,y);opacity(ingredients,1-fold);move(ingredients,0,fold*(mobile?20:65));opacity(pot,(1-plating)*(.7+.3*fold));opacity(steam,cooking*(1-plating)*(1-finish));move(steam,0,-cooking*(mobile?6:20));move(flame,0,-cooking*4);opacity(plate,plating*(1-serving));opacity(serve,serving);move(lid,serving*(mobile?8:22),-serving*(mobile?12:35),serving*8);move(knob,serving*(mobile?8:22),-serving*(mobile?12:35),serving*8);if(!mobile)lines.forEach(line=>line.style.strokeDashoffset=String(100*(1-cooking)));if(meter)meter.style.transform=`scaleY(${progress})`};
  measure();const resize=new ResizeObserver(measure);resize.observe(document.querySelector('.home-page')!);window.addEventListener('resize',measure);
  void import('framer-motion/dom').then(({scroll})=>{if(disposed||preference.matches)return;stop=scroll(progress=>update(progress));update(Math.min(1,scrollY/ranges.end))});
  const onPreference=()=>{if(preference.matches)stop?.()};preference.addEventListener('change',onPreference);
  return()=>{disposed=true;stop?.();resize.disconnect();window.removeEventListener('resize',measure);preference.removeEventListener('change',onPreference)};
 },[]);
 return null;
}

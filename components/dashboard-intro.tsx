'use client';
import {useLayoutEffect,useRef} from 'react';
export function DashboardIntro(){const skip=useRef<()=>void>(()=>{});
 useLayoutEffect(()=>{const root=document.documentElement;let timer=0, startTimer=0,finished=false,started=false;
 const end=()=>{if(finished)return;finished=true;clearTimeout(timer);clearTimeout(startTimer);root.classList.remove('dashboard-intro-running');if(started)window.dispatchEvent(new Event('dashboard-intro-end'))};skip.current=end;
 const input=()=>end();
 const start=()=>{if(finished||started)return;try{if(sessionStorage.getItem('caternest-dashboard-reveal')||matchMedia('(prefers-reduced-motion: reduce)').matches)return;sessionStorage.setItem('caternest-dashboard-reveal','1')}catch{return}started=true;root.classList.add('dashboard-intro-running');(window as Window&{__dashboardIntroStart?:number}).__dashboardIntroStart=performance.now();timer=window.setTimeout(end,matchMedia('(max-width:767px)').matches?2400:5200);for(const e of ['pointerdown','wheel','touchstart','keydown'])window.addEventListener(e,input,{capture:true,passive:true})};
 const afterLoader=()=>{startTimer=window.setTimeout(start,0)};
 if(root.classList.contains('site-loader-running'))window.addEventListener('caternest-site-loader-end',afterLoader,{once:true});else start();
 return()=>{window.removeEventListener('caternest-site-loader-end',afterLoader);for(const e of ['pointerdown','wheel','touchstart','keydown'])window.removeEventListener(e,input,true);end()};
 },[]);
 return <button type="button" className="dashboard-intro-skip" onClick={()=>skip.current()}>Skip intro</button>
}

'use client';
import {useEffect,useState} from 'react';
import {Logo} from './logo';
export function HomeLoader(){
 const [count,setCount]=useState<number|null>(null);
 useEffect(()=>{
  if(window.matchMedia('(prefers-reduced-motion: reduce), (max-width: 767px)').matches)return;
  try{if(localStorage.getItem('caternest-home-seen'))return;localStorage.setItem('caternest-home-seen','1')}catch{return}
  document.documentElement.dataset.caternestLoading='true';
  const start=performance.now();let frame=0;let timer:ReturnType<typeof setTimeout>;
  const finish=()=>{delete document.documentElement.dataset.caternestLoading;setCount(null);window.dispatchEvent(new Event('caternest:home-ready'))};
  const tick=(now:number)=>{const value=Math.min(100,Math.floor((now-start)/12));setCount(value);if(value<100)frame=requestAnimationFrame(tick);else timer=setTimeout(finish,100)};
  frame=requestAnimationFrame(tick);
  return()=>{cancelAnimationFrame(frame);clearTimeout(timer);delete document.documentElement.dataset.caternestLoading};
 },[]);
 if(count===null)return null;
 return <div className="home-loader" aria-hidden="true"><Logo light/><span>{String(count).padStart(2,'0')}<small>%</small></span><div className="home-loader-line"><i style={{transform:`scaleX(${count/100})`}}/></div></div>
}

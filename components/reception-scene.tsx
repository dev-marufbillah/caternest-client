'use client';
import {useEffect,useRef,useState} from 'react';
/** A decorative stock photograph; motion is disabled for mobile, reduced motion and data saving. */
export function ReceptionScene({className=''}:{className?:string}){
 const [paused,setPaused]=useState(false);const scene=useRef<HTMLDivElement>(null);
 useEffect(()=>{const c=(navigator as Navigator&{connection?:{saveData?:boolean;effectiveType?:string;addEventListener?:(type:string,listener:()=>void)=>void;removeEventListener?:(type:string,listener:()=>void)=>void}}).connection;const media=matchMedia('(min-width: 768px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');let frame=0,x=0,y=0;
 const update=()=>{const stop=document.hidden||!!c?.saveData||/2g|3g/.test(c?.effectiveType||'');setPaused(stop);if(stop||!media.matches){scene.current?.style.setProperty('--scene-x','0px');scene.current?.style.setProperty('--scene-y','0px')}};
 const paint=()=>{frame=0;if(!scene.current||!media.matches||document.hidden||c?.saveData||/2g|3g/.test(c?.effectiveType||''))return;scene.current.style.setProperty('--scene-x',`${x.toFixed(1)}px`);scene.current.style.setProperty('--scene-y',`${(y+Math.min(window.scrollY,900)*.004).toFixed(1)}px`)};
 const move=(e:PointerEvent)=>{if(!media.matches)return;x=(e.clientX/window.innerWidth-.5)*8;y=(e.clientY/window.innerHeight-.5)*6;if(!frame)frame=requestAnimationFrame(paint)};const scroll=()=>{if(!frame)frame=requestAnimationFrame(paint)};
 update();document.addEventListener('visibilitychange',update);media.addEventListener('change',update);c?.addEventListener?.('change',update);window.addEventListener('pointermove',move,{passive:true});window.addEventListener('scroll',scroll,{passive:true});return()=>{cancelAnimationFrame(frame);document.removeEventListener('visibilitychange',update);media.removeEventListener('change',update);c?.removeEventListener?.('change',update);window.removeEventListener('pointermove',move);window.removeEventListener('scroll',scroll)}},[]);
 return <div ref={scene} className={`reception-scene ${paused?'is-paused':''} ${className}`} aria-hidden="true"><div className="reception-parallax"><div className="reception-photo"/></div><div className="reception-overlay"/></div>
}

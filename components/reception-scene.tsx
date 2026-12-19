'use client';
import {useEffect,useRef,useState} from 'react';
type Scene='admin'|'manager'|'customer'|'auth'|'packages'|'about'|'contact';
type NetworkInformation={saveData?:boolean;effectiveType?:string;addEventListener?:(type:string,listener:()=>void)=>void;removeEventListener?:(type:string,listener:()=>void)=>void};
/** Decorative motion is opt-in after capability checks; poster is the same clip's first frame. */
export function ReceptionScene({className='',variant='auth'}:{className?:string;variant?:Scene}){
 const clip=variant==='auth'?'auth-door':variant==='packages'?'packages-service':variant==='about'?'chef-about-contact':variant==='contact'?'support-about-contact':'workspace-woman';
 const [allowed,setAllowed]=useState(false);const [failed,setFailed]=useState(false);const video=useRef<HTMLVideoElement>(null);
 useEffect(()=>{const connection=(navigator as Navigator&{connection?:NetworkInformation}).connection;const motion=matchMedia('(min-width: 768px) and (prefers-reduced-motion: no-preference)');const update=()=>setAllowed(motion.matches&&!connection?.saveData&&!/slow-2g|2g|3g/.test(connection?.effectiveType||''));update();motion.addEventListener('change',update);connection?.addEventListener?.('change',update);return()=>{motion.removeEventListener('change',update);connection?.removeEventListener?.('change',update)}},[]);
 useEffect(()=>{const update=()=>{const el=video.current;if(!el)return;if(document.hidden||!allowed||failed)el.pause();else void el.play().catch((error:unknown)=>{if(error instanceof DOMException&&error.name==='NotAllowedError')setFailed(true)})};update();document.addEventListener('visibilitychange',update);return()=>document.removeEventListener('visibilitychange',update)},[allowed,failed,clip]);
 return <div className={`reception-scene ${className}`} aria-hidden="true"><div className="reception-parallax"><video key={`${clip}-${allowed&&!failed?'video':'poster'}`} ref={video} className="reception-video" poster={`/videos/${clip}-poster.webp`} autoPlay muted loop playsInline preload={allowed&&!failed?'auto':'none'}>{allowed&&!failed&&<>{variant!=='auth'&&variant!=='packages'&&variant!=='about'&&variant!=='contact'&&<source src={`/videos/${clip}.webm`} type="video/webm"/>}<source src={`/videos/${clip}.mp4`} type="video/mp4" onError={()=>setFailed(true)}/></>}</video></div><div className="reception-overlay"/></div>
}

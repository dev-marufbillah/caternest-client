'use client';
import {useEffect,useRef,useState} from 'react';
const clips=['chef','prep','cook','serve'] as const;
export function CookMotion(){
 const [active,setActive]=useState(0); const [enabled,setEnabled]=useState(false); const [loaded,setLoaded]=useState<number[]>([]); const videos=useRef<(HTMLVideoElement|null)[]>([]);
 useEffect(()=>{
  const motion=matchMedia('(prefers-reduced-motion: reduce)'), mobile=matchMedia('(max-width: 767px)');
  const connection=(navigator as Navigator & {connection?:{saveData?:boolean;effectiveType?:string}}).connection;
  const configure=()=>{const yes=!motion.matches&&!mobile.matches&&!connection?.saveData&&!/2g|3g/.test(connection?.effectiveType||'');setEnabled(yes);if(yes)setLoaded(x=>x.includes(0)?x:[...x,0]);};
  configure();motion.addEventListener('change',configure);mobile.addEventListener('change',configure);
  let frame=0;const update=()=>{frame=0;const max=Math.max(1,document.documentElement.scrollHeight-innerHeight),p=Math.min(1,scrollY/max);const progress=document.querySelector<HTMLElement>('.cook-progress-line i');if(progress)progress.style.transform=`scaleY(${p})`;const stage=p<.12?0:p<.38?1:p<.68?2:3;setActive(stage);setLoaded(x=>x.includes(stage)?x:[...x,stage]);};
  const scroll=()=>{if(!frame)frame=requestAnimationFrame(update)};addEventListener('scroll',scroll,{passive:true});update();
  return()=>{removeEventListener('scroll',scroll);cancelAnimationFrame(frame);motion.removeEventListener('change',configure);mobile.removeEventListener('change',configure)};
 },[]);
 useEffect(()=>{const timers:ReturnType<typeof setTimeout>[]=[];videos.current.forEach((v,i)=>{if(!v)return;if(enabled&&i===active){void v.play().catch(()=>{});}else{timers.push(setTimeout(()=>v.pause(),850))}});return()=>timers.forEach(clearTimeout)},[active,enabled,loaded]);
 return <><div className={`cooking-background ${active===0?'is-hero':''}`} aria-hidden="true">
  {clips.map((name,i)=><div key={name} className={`cooking-layer ${active===i?'is-active':''}`} style={{backgroundImage:`url(/media/cooking/${name}.jpg)`}}>{enabled&&loaded.includes(i)&&<video ref={el=>{videos.current[i]=el}} muted playsInline loop preload="metadata" poster={`/media/cooking/${name}.jpg`}><source src={`/media/cooking/${name}.mp4`} type="video/mp4"/><source src={`/media/cooking/${name}.webm`} type="video/webm"/></video>}</div>)}<div className="cooking-overlay"/>
 </div><div className="cook-progress" aria-hidden="true"><div className="cook-progress-line"><i/></div><div className="cook-progress-labels"><span>Prep</span><span>Cook</span><span>Taste</span><span>Serve</span></div></div></>;
}

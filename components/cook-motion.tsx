'use client';
import {useEffect,useRef,useState} from 'react';
const clips=['chef','prep','cook','serve'] as const;
const scenes=['office','wedding','birthday','outdoor','family'] as const;
export function CookMotion(){
 const [active,setActive]=useState(0); const [journey,setJourney]=useState(-1); const [seenScenes,setSeenScenes]=useState<number[]>([]); const [enabled,setEnabled]=useState(false); const [loaded,setLoaded]=useState<number[]>([]); const videos=useRef<(HTMLVideoElement|null)[]>([]);
 useEffect(()=>{
  const motion=matchMedia('(prefers-reduced-motion: reduce)'), mobile=matchMedia('(max-width: 767px)');
  const connection=(navigator as Navigator & {connection?:{saveData?:boolean;effectiveType?:string}}).connection;
  const configure=()=>{const yes=!motion.matches&&!mobile.matches&&!connection?.saveData&&!/2g|3g/.test(connection?.effectiveType||'');setEnabled(yes);if(yes)setLoaded(x=>x.includes(0)?x:[...x,0]);};
  configure();motion.addEventListener('change',configure);mobile.addEventListener('change',configure);
  let frame=0;const update=()=>{frame=0;const sections=Array.from(document.querySelectorAll<HTMLElement>('[data-journey]'));let j=-1;sections.forEach((el,i)=>{if(el.getBoundingClientRect().top<innerHeight*.54)j=i});setJourney(j);if(j>=0)setSeenScenes(x=>x.includes(j)?x:[...x,j]);const first=sections[0];const kitchenEnd=first?Math.max(innerHeight,first.getBoundingClientRect().top+scrollY):Math.max(1,document.documentElement.scrollHeight-innerHeight);const p=Math.max(0,Math.min(1,scrollY/kitchenEnd));const stage=p<.12?0:p<.38?1:p<.7?2:3;setActive(stage);setLoaded(x=>x.includes(stage)?x:[...x,stage]);const rail=document.querySelector<HTMLElement>('.cook-progress-line i');if(rail)rail.style.transform=`${mobile.matches?'scaleX':'scaleY'}(${j<0?p/6:(j+1)/5})`;};
  const scroll=()=>{if(!frame)frame=requestAnimationFrame(update)};addEventListener('scroll',scroll,{passive:true});update();
  return()=>{removeEventListener('scroll',scroll);cancelAnimationFrame(frame);motion.removeEventListener('change',configure);mobile.removeEventListener('change',configure)};
 },[]);
 useEffect(()=>{const timers:ReturnType<typeof setTimeout>[]=[];videos.current.forEach((v,i)=>{if(!v)return;if(enabled&&journey<0&&i===active){void v.play().catch(()=>{});}else{timers.push(setTimeout(()=>v.pause(),850))}});return()=>timers.forEach(clearTimeout)},[active,enabled,loaded,journey]);
 return <><div className={`cooking-background ${active===0&&journey<0?'is-hero':''}`} aria-hidden="true">
  {clips.map((name,i)=><div key={name} className={`cooking-layer ${active===i&&journey<0?'is-active':''}`} style={{backgroundImage:`url(/media/cooking/${name}.jpg)`}}>{enabled&&loaded.includes(i)&&<video ref={el=>{videos.current[i]=el}} muted playsInline loop preload="metadata" poster={`/media/cooking/${name}.jpg`}><source src={`/media/cooking/${name}.mp4`} type="video/mp4"/><source src={`/media/cooking/${name}.webm`} type="video/webm"/></video>}</div>)}{scenes.map((name,i)=><div key={name} className={`cooking-layer journey-background ${journey===i?'is-active':''}`} style={seenScenes.includes(i)?{backgroundImage:`url(/media/journey/${name}.jpg)`}:undefined}/>)}<div className="cooking-overlay"/>
 </div><div className="cook-progress" aria-hidden="true"><div className="cook-progress-line"><i/></div><div className="cook-progress-labels">{['Kitchen','Office','Wedding','Birthday','Outdoor','Family'].map((label,i)=><span className={i===journey+1?'is-current':''} key={label}>{label}</span>)}</div></div></>;
}

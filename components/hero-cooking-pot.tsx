'use client';
import {useEffect,useRef} from 'react';

/** Static SVG is the baseline; Motion is fetched only when the loader has finished. */
export function HeroCookingPot(){
 const root=useRef<SVGSVGElement>(null);
 useEffect(()=>{
  const svg=root.current;if(!svg)return;
  const preference=matchMedia('(prefers-reduced-motion: reduce)');let disposed=false,started=false,onscreen=true;let timer:ReturnType<typeof setTimeout>|undefined;
  const controls:{stop:()=>void;pause:()=>void;play:()=>void}[]=[];
  const stop=()=>{if(timer)clearTimeout(timer);controls.forEach(c=>c.stop());controls.length=0;svg.querySelectorAll<SVGElement>('[data-animate]').forEach(el=>{el.style.removeProperty('transform');el.style.removeProperty('opacity')})};
  const start=()=>{if(disposed||started||preference.matches)return;started=true;
   void import('motion/react').then(({animate,stagger})=>{
    if(disposed||preference.matches)return;
    const get=(name:string)=>svg.querySelectorAll<SVGElement>(`[data-animate="${name}"]`);
    const track=(c:{stop:()=>void;pause:()=>void;play:()=>void})=>{controls.push(c);return c};
    track(animate(get('pot'),{y:[90,0],opacity:[0,1]},{type:'spring',stiffness:100,damping:17,mass:1}));
    track(animate(get('fire'),{opacity:[0,.9,.7,.9],scaleY:[.65,1,.91,1],scaleX:[.9,1,.97,1]},{duration:1.8,delay:.7,repeat:Infinity,repeatType:'mirror',ease:'easeInOut'}));
    track(animate(get('ingredient'),{y:[-20,0,132,154],rotate:[-16,0,18,26],opacity:[0,1,1,0]},{duration:.95,delay:stagger(.15,{startDelay:1.25}),ease:'easeIn'}));
    timer=setTimeout(()=>{if(disposed||preference.matches)return;
     track(animate(get('spoon'),{rotate:[-5,5,-5]},{duration:4.6,repeat:Infinity,ease:'easeInOut'}));
     track(animate(get('steam'),{y:[0,-35,-65],x:[0,5,-2],opacity:[0,.64,0]},{duration:3.6,delay:stagger(.8),repeat:Infinity,ease:'easeOut'}));
     track(animate(get('bubble'),{y:[0,-18],opacity:[0,.8,0],scale:[.5,1,1.1]},{duration:2.6,delay:stagger(.7),repeat:Infinity,repeatDelay:1.8,ease:'easeOut'}));
     track(animate(get('sprinkle'),{y:[0,-19,-27],x:[0,6,10],opacity:[0,.9,0],rotate:[0,60,110]},{duration:2,delay:stagger(.5),repeat:Infinity,repeatDelay:3,ease:'easeOut'}));
     track(animate(get('float'),{y:[0,-4,0]},{duration:5.5,repeat:Infinity,ease:'easeInOut'}));
     if(document.hidden||!onscreen)controls.forEach(c=>c.pause());
    },3000);
    if(document.hidden||!onscreen)controls.forEach(c=>c.pause());
   }).catch(()=>{/* The complete static illustration remains visible. */});
  };
  const visibility=()=>controls.forEach(c=>document.hidden||!onscreen?c.pause():c.play());
  const observer=new IntersectionObserver(entries=>{onscreen=entries[0]?.isIntersecting??true;visibility()},{rootMargin:'100px'});observer.observe(svg);
  const change=()=>{if(preference.matches){stop();started=false}else start()};
  preference.addEventListener('change',change);document.addEventListener('visibilitychange',visibility);
  if(document.documentElement.classList.contains('site-loader-running'))window.addEventListener('caternest-site-loader-end',start,{once:true});else start();
  return()=>{disposed=true;window.removeEventListener('caternest-site-loader-end',start);preference.removeEventListener('change',change);document.removeEventListener('visibilitychange',visibility);observer.disconnect();stop()};
 },[]);
 return <svg ref={root} className="hero-pot-svg" viewBox="0 0 520 520" aria-hidden="true" focusable="false">
  <circle cx="260" cy="270" r="212" fill="#0e1a13" opacity=".48"/>
  <circle cx="260" cy="270" r="201" fill="none" stroke="#f0d69c" strokeWidth="1.5" opacity=".28"/>
  <g data-animate="float">
   <g data-animate="fire" opacity="0" style={{transformOrigin:'260px 475px'}}><g transform="translate(0 47)">
    <path d="M174 433c-5-25 19-31 17-56 17 11 17 25 15 32 19-17 33-32 31-58 25 21 28 43 22 58 18-12 26-25 26-42 21 17 25 32 22 45 11-5 18-14 22-24 11 24 13 39 7 45z" fill="#d74732"/>
    <path d="M201 434c-4-16 11-24 16-38 9 7 11 14 10 20 16-9 24-22 27-38 16 15 18 26 16 37 11-7 14-14 18-23 12 15 16 29 13 42z" fill="#efa936"/>
   </g></g>
   <g data-animate="pot">
    <g fill="none" stroke="#f6e7c4" strokeWidth="6" strokeLinecap="round" opacity="0" data-animate="steam"><path d="M204 215c-20-17 16-25-1-43"/></g>
    <g fill="none" stroke="#f6e7c4" strokeWidth="6" strokeLinecap="round" opacity="0" data-animate="steam"><path d="M256 210c-19-20 17-29 0-48"/></g>
    <g fill="none" stroke="#f6e7c4" strokeWidth="6" strokeLinecap="round" opacity="0" data-animate="steam"><path d="M305 214c-18-17 14-25-1-42"/></g>
    <g transform="rotate(23 391 294)"><ellipse cx="391" cy="294" rx="72" ry="18" fill="#193b28" stroke="#e4a644" strokeWidth="7"/><path d="M334 286c8-33 33-52 57-52s49 19 57 52z" fill="#31563a" stroke="#e4a644" strokeWidth="6"/><circle cx="391" cy="231" r="9" fill="#e4a644"/></g>
    <path d="M133 313h-20c-22 0-24 39 2 39h18M386 313h20c22 0 24 39-2 39h-18" fill="none" stroke="#e2a646" strokeWidth="12" strokeLinecap="round"/>
    <ellipse cx="260" cy="307" rx="134" ry="34" fill="#a56530" stroke="#f4ce83" strokeWidth="7"/>
    <ellipse cx="260" cy="307" rx="118" ry="24" fill="#253d27"/>
    <g data-animate="ingredient" opacity="0" style={{transformOrigin:'center'}}><circle cx="199" cy="159" r="17" fill="#f7e8c6" stroke="#c99b55" strokeWidth="4"/><path d="M191 149q14 8 4 20M201 145q14 12 4 25" fill="none" stroke="#d8ad75" strokeWidth="2"/></g>
    <g data-animate="ingredient" opacity="0" style={{transformOrigin:'center'}}><circle cx="230" cy="152" r="17" fill="#e8ae39"/><circle cx="230" cy="152" r="12" fill="#f6e4a1"/><path d="M230 140v24m-12-12h24" stroke="#e8ae39" strokeWidth="2"/></g>
    <g data-animate="ingredient" opacity="0" style={{transformOrigin:'center'}}><path d="M260 145c27-3 30 10 10 28-8 7-13 8-18 7 13-12 16-20 8-35z" fill="#c9412e"/><path d="M260 145q-3-8 4-11" fill="none" stroke="#75904c" strokeWidth="4"/></g>
    <g data-animate="ingredient" opacity="0" style={{transformOrigin:'center'}}><path d="M291 137q29 11 24 32-24 0-24-32z" fill="#829459"/><path d="M294 142l15 22" stroke="#dfd7a7" strokeWidth="2"/></g>
    <g data-animate="ingredient" opacity="0" style={{transformOrigin:'center'}} fill="#e4a03c"><circle cx="324" cy="157" r="5"/><circle cx="335" cy="149" r="4"/><circle cx="331" cy="165" r="4"/></g>
    <g data-animate="bubble" opacity="0" fill="none" stroke="#f6d994" strokeWidth="3"><circle cx="219" cy="293" r="7"/></g><g data-animate="bubble" opacity="0" fill="none" stroke="#f6d994" strokeWidth="3"><circle cx="289" cy="290" r="5"/></g>
    <g data-animate="sprinkle" opacity="0" fill="#efbd62"><circle cx="241" cy="283" r="3"/></g><g data-animate="sprinkle" opacity="0" fill="#e9784a"><circle cx="276" cy="285" r="3"/></g>
    <g data-animate="spoon" style={{transformOrigin:'326px 307px'}}><path d="M326 315l35-109" stroke="#e9ba6d" strokeWidth="9" strokeLinecap="round"/><ellipse cx="365" cy="200" rx="13" ry="21" transform="rotate(18 365 200)" fill="#e9ba6d"/></g>
    <path d="M126 309c5 72 20 115 46 128 24 12 152 12 176 0 26-13 41-56 46-128-32 17-76 23-134 23s-102-6-134-23z" fill="#31563a" stroke="#e4a644" strokeWidth="7"/>
    <path d="M148 344c10 48 20 67 35 75M370 344c-8 38-16 56-26 69" fill="none" stroke="#92a679" strokeWidth="5" strokeLinecap="round" opacity=".72"/>
    <path d="M226 365q34 17 68 0M239 380q21 9 42 0" fill="none" stroke="#e5bc72" strokeWidth="3" strokeLinecap="round" opacity=".9"/>
    <circle cx="260" cy="351" r="4" fill="#e9b95d"/>
   </g>
  </g>
 </svg>
}

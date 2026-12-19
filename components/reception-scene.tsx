'use client';
import {useEffect,useState} from 'react';
/** Decorative licensed photograph; CSS handles reduced motion and mobile. */
export function ReceptionScene({className=''}:{className?:string}){const [paused,setPaused]=useState(false);useEffect(()=>{const c=(navigator as Navigator&{connection?:{saveData?:boolean;effectiveType?:string}}).connection;const update=()=>setPaused(document.hidden||!!c?.saveData||/2g|3g/.test(c?.effectiveType||''));update();document.addEventListener('visibilitychange',update);return()=>document.removeEventListener('visibilitychange',update)},[]);return <div className={`reception-scene ${paused?'is-paused':''} ${className}`} aria-hidden="true"><div className="reception-photo"/><div className="reception-overlay"/></div>}

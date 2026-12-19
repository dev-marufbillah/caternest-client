'use client';
import {useEffect,useState} from 'react';
export function DhakaClock(){
 const [time,setTime]=useState('');
 useEffect(()=>{const format=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Dhaka',hour:'2-digit',minute:'2-digit',hour12:false});const update=()=>setTime(format.format(new Date()));update();const timer=window.setInterval(update,10000);return()=>window.clearInterval(timer)},[]);
 return <span className="home-clock">DHAKA {time&&<time>{time}</time>} <span aria-hidden="true">·</span> 01 — 07</span>
}

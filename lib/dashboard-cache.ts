'use client';
import {mutate} from 'swr';
import {authClient} from './auth';
import {API} from './api';
export type Stats={statuses:{_id:string;count:number}[];popular:{_id:string;name:string;count:number}[];monthly:{_id:string;revenue:number}[];sandboxMonthly?:{_id:string;revenue:number}[];awaiting:{count:number;amount:number};totalPackages:number;customers:number;managers:number;trends?:{bookings:{current:number;previous:number};packages:{current:number;previous:number}}};
type Identity={id:string;role?:string};
export const statsKey=(user:Identity)=>`dashboard-stats:${user.id}:${user.role||'customer'}`;
const prefix='caternest-cache:';let generation=0;const prefetchTimes=new Map<string,number>();
export function cachedStats(key:string):Stats|undefined{try{const raw=sessionStorage.getItem(prefix+key);if(!raw)return;const value=JSON.parse(raw) as {at:number;data:Stats};if(Date.now()-value.at<10*60_000&&value.data?.statuses&&value.data?.awaiting)return value.data;sessionStorage.removeItem(prefix+key)}catch{}return undefined}
export function clearDashboardCache(){generation++;prefetchTimes.clear();try{for(let i=sessionStorage.length-1;i>=0;i--){const key=sessionStorage.key(i);if(key?.startsWith(prefix))sessionStorage.removeItem(key)}}catch{}void mutate(k=>typeof k==='string'&&k.startsWith('dashboard-stats:'),undefined,{revalidate:false})}
export async function fetchDashboardStats(key:string):Promise<Stats>{const started=generation;const token=(await authClient.token()).data?.token;if(!token)throw new Error('Please sign in again.');const response=await fetch(`${API}/api/dashboard/stats`,{headers:{Authorization:`Bearer ${token}`}});if(!response.ok)throw new Error('Could not load statistics. Please retry.');const body=await response.json();const data=body.data as Stats;try{if(started===generation)sessionStorage.setItem(prefix+key,JSON.stringify({at:Date.now(),data}))}catch{}return data}
export function prefetchDashboard(user:Identity){const key=statsKey(user),now=Date.now();if(now-(prefetchTimes.get(key)||0)<15000)return;prefetchTimes.set(key,now);void mutate(key,fetchDashboardStats(key),{populateCache:true,revalidate:false}).catch(()=>{prefetchTimes.delete(key)})}

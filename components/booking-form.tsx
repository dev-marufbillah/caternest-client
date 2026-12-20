'use client';
import {useState} from 'react';
import Link from 'next/link';
import {useRouter} from 'next/navigation';
import {authClient} from '../lib/auth';
import {API,Package,money} from '../lib/api';

export function BookingForm({item}:{item:Package}){
 const {data:session,isPending}=authClient.useSession();const router=useRouter();
 const [open,setOpen]=useState(false),[busy,setBusy]=useState(false),[error,setError]=useState(''),[needsLogin,setNeedsLogin]=useState(false),[needsCustomer,setNeedsCustomer]=useState(false);
 const [guestCount,setGuests]=useState(item.minGuests),[date,setDate]=useState(''),[location,setLocation]=useState(''),[eventType,setEvent]=useState(''),[specialRequirements,setSpecial]=useState('');
 const loginUrl=`/login?next=${encodeURIComponent(`/packages/${item._id}`)}`;
 const role=(session?.user as {role?:string}|undefined)?.role;
 async function switchAccount(){setBusy(true);setError('');try{const result=await authClient.signOut();if(result.error)throw new Error('Could not sign out. Please try again.');router.push(loginUrl);router.refresh()}catch(e){setError(e instanceof Error?e.message:'Could not sign out. Please try again.');setBusy(false)}}
 async function submit(e:React.FormEvent){
  e.preventDefault();setBusy(true);setError('');setNeedsLogin(false);setNeedsCustomer(false);
  try{
   const token=await authClient.token();if(!token.data?.token){if(token.error?.status&&![401,403].includes(token.error.status))throw new Error('Unable to verify your session right now. Please try again.');setNeedsLogin(true);throw new Error('Your session has expired. Please sign in again to book.')}
   const response=await fetch(`${API}/api/bookings`,{method:'POST',headers:{'Content-Type':'application/json',Authorization:`Bearer ${token.data.token}`},body:JSON.stringify({packageId:item._id,eventType,eventDate:new Date(date).toISOString(),location,guestCount,specialRequirements})});
   const body=await response.json().catch(()=>null);
   if(response.status===401){setNeedsLogin(true);throw new Error('Your session has expired. Please sign in again to book.')}
   if(response.status===403){setNeedsCustomer(true);throw new Error('Only customers can book. Sign in with a customer account.')}
   if(!response.ok)throw new Error(body?.error?.message||'Unable to submit your booking. Please try again.');
   router.push('/dashboard/customer/bookings');
  }catch(err){setError(err instanceof Error?err.message:'Unable to submit your booking. Please try again.')}finally{setBusy(false)}
 }
 if(isPending)return <p className="mt-8 text-sm text-muted">Checking your session…</p>;
 if(!session)return <Link href={loginUrl} className="mt-8 inline-block rounded-full bg-olive px-7 py-4 text-sm font-bold text-white">Sign in to book</Link>;
 if(role==='admin'||role==='manager')return <div className="mt-8 rounded-card bg-white p-5 shadow-card"><p className="text-sm font-bold text-chili">Only customers can book. Your current account is {role==='admin'?'an admin':'a manager'} account.</p><button type="button" disabled={busy} onClick={switchAccount} className="mt-3 rounded-full bg-olive px-5 py-3 text-sm font-bold text-white disabled:opacity-50">{busy?'Signing out…':'Switch to a customer account'}</button>{error&&<p role="alert" className="mt-2 text-sm text-chili">{error}</p>}</div>;
 if(!open)return <button onClick={()=>setOpen(true)} className="mt-8 rounded-full bg-olive px-7 py-4 text-sm font-bold text-white">Book This Package</button>;
 const field='mt-2 w-full rounded-xl border border-olive/20 px-4 py-3';
 return <form onSubmit={submit} className="mt-8 space-y-4 rounded-card bg-white p-6 shadow-card"><h2 className="font-display text-2xl text-olive">Tell us about your event</h2><label className="block text-sm font-bold">Event type<input required maxLength={100} value={eventType} onChange={e=>setEvent(e.target.value)} className={field}/></label><label className="block text-sm font-bold">Event date and time<input required type="datetime-local" value={date} onChange={e=>setDate(e.target.value)} className={field}/></label><label className="block text-sm font-bold">Location<input required minLength={3} maxLength={300} value={location} onChange={e=>setLocation(e.target.value)} className={field}/></label><label className="block text-sm font-bold">Guests<input required type="number" min={item.minGuests} max={100000} value={guestCount} onChange={e=>setGuests(Number(e.target.value))} className={field}/></label><label className="block text-sm font-bold">Special requirements<textarea maxLength={2000} value={specialRequirements} onChange={e=>setSpecial(e.target.value)} className={field}/></label><p className="text-sm text-muted">Estimated total: <strong className="text-olive">{money(item.pricePerPerson*guestCount)}</strong>. The server confirms the final amount.</p>{error&&<p role="alert" className="text-sm text-chili">{error}{needsLogin&&<> <Link className="font-bold underline" href={loginUrl}>Sign in</Link></>}{needsCustomer&&<> <button type="button" disabled={busy} onClick={switchAccount} className="font-bold underline">Switch account</button></>}</p>}<button disabled={busy} className="rounded-full bg-olive px-6 py-3 text-sm font-bold text-white disabled:opacity-50">{busy?'Submitting…':'Submit request'}</button></form>
}

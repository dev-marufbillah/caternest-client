'use client';
import {useRouter} from 'next/navigation';
import {useState} from 'react';
import {authClient} from '../lib/auth';
import {API} from '../lib/api';
export function PayButton({bookingId,pending}:{bookingId:string;pending:boolean}){
 const router=useRouter();const [busy,setBusy]=useState(false),[error,setError]=useState('');
 async function pay(){setBusy(true);setError('');try{const token=(await authClient.token()).data?.token;if(!token)throw Error('Please sign in again.');const r=await fetch(`${API}/api/payments/checkout`,{method:'POST',headers:{'Content-Type':'application/json',Authorization:`Bearer ${token}`},body:JSON.stringify({bookingId})});const b=await r.json();if(!r.ok)throw Error(b.error?.message||'Unable to start payment.');if(b.data?.status==='Paid'){router.push('/dashboard/customer/payments');router.refresh();return}const url=new URL(b.data.url);if(url.origin!=='https://checkout.stripe.com'||url.username||url.password)throw Error('Invalid payment destination.');window.location.assign(url.toString())}catch(e){setError(e instanceof Error?e.message:'Unable to start payment.');setBusy(false)}}
 return <div className="mt-4"><p className="text-sm font-bold text-chili">Stripe test mode, no real money. Test rate: ৳120 = US$1, rounded to the nearest cent.</p><button onClick={pay} disabled={busy} className="mt-2 rounded-full bg-olive px-5 py-3 text-sm font-bold text-white disabled:opacity-50">{busy?'Opening Stripe…':pending?'Resume payment':'Pay Now'}</button>{error&&<p role="alert" className="mt-2 text-sm text-chili">{error}</p>}</div>
}

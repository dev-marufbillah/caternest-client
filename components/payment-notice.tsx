'use client';
import {useSearchParams} from 'next/navigation';
const messages:Record<string,string>={verified:'Sandbox callback received. Check the current booking status below.',fail:'The sandbox payment attempt failed. Check the current booking status below.',cancel:'The sandbox payment attempt was cancelled. Check the current booking status below.',pending:'The payment could not yet be verified. It remains pending; contact support before retrying.'};
export function PaymentNotice(){const status=useSearchParams().get('payment')||'';return messages[status]?<div role="status" className="mb-6 rounded-card bg-white p-4 text-sm font-bold text-olive">{messages[status]} This is a sandbox test; no real money is transferred.</div>:null}

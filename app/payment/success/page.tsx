import {Suspense} from 'react';import {PaymentResult} from '../../../components/payment-result';
export default function Page(){return <Suspense fallback={<div className="payments-page">Loading payment…</div>}><PaymentResult/></Suspense>}

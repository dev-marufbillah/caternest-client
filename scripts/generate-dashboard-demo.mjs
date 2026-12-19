/**
 * Isolated dashboard QA fixtures. Prints JSON only; never connects to a database.
 * All records are explicitly DEMO and must not be imported into production payments.
 * Example: node scripts/generate-dashboard-demo.mjs > /tmp/dashboard-demo.json
 */
const now=new Date();
const months=Array.from({length:12},(_,i)=>{const d=new Date(Date.UTC(now.getUTCFullYear(),now.getUTCMonth()-11+i,1));return {_id:d.toISOString().slice(0,7),revenue:12000+(i*3100)%27000};});
const bookingData=Array.from({length:24},(_,i)=>{const date=new Date(Date.UTC(now.getUTCFullYear(),now.getUTCMonth()-i%12,10));return {_id:`DEMO-BOOKING-${i+1}`,eventDate:date.toISOString(),status:i%3===0?'Completed':i%3===1?'Confirmed':'Pending',paymentStatus:i%3===0&&i<15?'Unpaid':i%3===0?'Paid':'Unpaid',total:12000+i*350,packageSnapshot:{name:`DEMO catering package ${i%4+1}`}}});
const payload={meta:{demo:true,warning:'Synthetic QA fixtures; not real bookings, transactions or revenue. Never import into production.'},stats:{statuses:[{_id:'Completed',count:8},{_id:'Confirmed',count:8},{_id:'Pending',count:8}],popular:[{_id:'demo-package',name:'DEMO catering package 1',count:6}],monthly:months,awaiting:{count:5,amount:70500},totalPackages:10,customers:0,managers:0,trends:{bookings:{current:2,previous:2},packages:{current:0,previous:0}}},bookings:bookingData,transactions:months.map((m,i)=>({_id:`DEMO-TX-${i+1}`,transactionId:`DEMO-TX-${i+1}`,bookingId:`DEMO-BOOKING-${i+1}`,amount:m.revenue,status:'Paid',currency:'BDT',createdAt:`${m._id}-10T00:00:00.000Z`,paidAt:`${m._id}-10T00:00:00.000Z`}))};
process.stdout.write(JSON.stringify(payload,null,2)+'\n');

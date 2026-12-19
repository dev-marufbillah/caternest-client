export const API = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';
export interface Package { _id:string; name:string; description:string; pricePerPerson:number; minGuests:number; images:string[]; menuItems:{name:string;description:string;category:string;image?:string}[]; category?:{name:string}; manager?:{name:string;businessName?:string;businessDescription?:string} }
export interface Category { _id:string; name:string }
export const money=(amount:number)=>`৳${amount.toLocaleString('en-BD')}`;

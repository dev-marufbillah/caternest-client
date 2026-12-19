export const API = process.env.NEXT_PUBLIC_API_URL ?? '';
export interface Package { imageIllustrative?:boolean; _id:string; name:string; description:string; pricePerPerson:number; minGuests:number; images:string[]; menuItems:{name:string;description:string;category:string;image?:string}[]; category?:{name:string}; manager?:{name:string;businessName?:string;businessDescription?:string} }
export interface Category { _id:string; name:string; description?:string; image?:string; shortNote?:string; details?:string; highlights?:string[]; faqs?:{question:string;answer:string}[] }
export const money=(amount:number)=>`৳${amount.toLocaleString('en-BD')}`;

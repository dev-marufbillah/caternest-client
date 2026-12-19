import {IconAction} from '../components/interaction-effects';
import {FlowConnector} from '../components/flow-connector';
import {JourneyLoader} from '../components/journey-loader';
import {Testimonials} from '../components/testimonials';
import {Featured} from '../components/featured';
import {HomeLoader} from '../components/home-loader';
import {HomeMotion} from '../components/home-motion';
import {CookMotion} from '../components/cook-motion';
import {HomeHero} from '../components/home-hero';
import Link from 'next/link';
import {UtensilsCrossed,ClipboardList,CalendarDays,Sparkles,BadgeCheck,HeartHandshake,WalletCards,MapPin,ShieldCheck} from 'lucide-react';
const steps=[{icon:UtensilsCrossed,title:'Explore packages',text:'Find a menu that feels right for your occasion.'},{icon:ClipboardList,title:'Share the details',text:'Tell us when, where, and how many are joining.'},{icon:CalendarDays,title:'Get confirmed',text:'Your catering partner reviews your request.'},{icon:Sparkles,title:'Enjoy your event',text:'Make memories. Pay in full after your event.'}];
const reasons=[{icon:BadgeCheck,title:'Verified Partners',text:'Thoughtful professionals who care about every detail.'},{icon:HeartHandshake,title:'Flexible Packages',text:'Menus for intimate tables and grand celebrations.'},{icon:WalletCards,title:'Transparent Pricing',text:'Clear per-person pricing, without negotiations.'},{icon:MapPin,title:'Easy Booking Management',text:'Keep every event detail in one convenient place.'},{icon:ShieldCheck,title:'Secure Online Payments',text:'Pay the full amount after your event is complete.'}];
export default function Home(){return <div className="home-page"><HomeLoader/><CookMotion/><HomeMotion/>
<HomeHero/>
<div className="home-ticker" role="region" aria-label="Occasions: Wedding, Corporate, Birthday, Outdoor, Family Feast"><div className="home-ticker-track">{[0,1].map(n=><div className="home-ticker-group" aria-hidden="true" key={n}>{['Wedding','Corporate','Birthday','Outdoor','Family Feast'].map(x=><span key={x}>{x}<b>✳</b></span>)}</div>)}</div></div>
<Featured/>
<section className="home-section home-how"><div className="home-wrap"><div className="home-section-top"><div><p className="home-kicker">02 · HOW IT WORKS</p><h2>Less planning.<br/><em>More celebrating.</em></h2></div><p className="home-aside">From the first idea to the last bite, we make gathering feel a little more effortless.</p></div><div className="home-steps">{steps.map(({icon:Icon,title,text},i)=><article className="home-step" key={title}><div className="home-step-top"><span>0{i+1}</span><IconAction label={title}><Icon size={25} strokeWidth={1.3}/></IconAction></div><div><h3>{title}</h3><p>{text}</p></div></article>)}</div><FlowConnector/></div></section>
<JourneyLoader/>
<section className="home-section home-reasons"><div className="home-wrap"><div className="home-section-top"><div><p className="home-kicker">05 · WHY CATERNEST</p><h2>Thoughtful details.<br/><em>Beautiful gatherings.</em></h2></div><p className="home-aside">A little less planning, a lot more celebrating. We bring everything together in one place.</p></div><div className="home-reason-grid">{reasons.map(({icon:Icon,title,text},i)=><article className="home-reason" key={title}><div className="home-reason-top"><span>0{i+1}</span><IconAction label={title}><Icon size={25} strokeWidth={1.4}/></IconAction></div><div><h3>{title}</h3><p>{text}</p></div></article>)}</div></div></section>
<div className="home-reviews"><p className="home-kicker home-wrap">06 · KIND WORDS</p><Testimonials/></div>
<section className="home-partner home-wrap"><div><p className="home-kicker">07 · FOR CATERING PARTNERS</p><h2>Let’s make something<br/><em>memorable.</em></h2><p>Bring your passion to more tables with CaterNest.</p></div><Link href="/register" className="home-button">Become a Catering Partner <span>↗</span></Link></section>
</div>}

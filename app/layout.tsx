import {InteractionEffects} from '../components/interaction-effects'; import type { Metadata } from 'next'; import './globals.css'; import { Header } from '../components/header'; import { Footer } from '../components/footer'; import { Assistant } from '../components/assistant'; import { Toaster } from 'sonner';
import {ScrollReveal} from '../components/scroll-reveal';
import {SiteLoader} from '../components/site-loader';
export const metadata: Metadata={title:{default:'CaterNest | A more memorable gathering',template:'%s | CaterNest'},description:'Discover thoughtful catering for every gathering with CaterNest.'};
export default function RootLayout({children}:{children:React.ReactNode}) {return <html lang="en"><body><SiteLoader/><Header/><main>{children}</main><Footer/><Assistant/><InteractionEffects/><ScrollReveal/><Toaster richColors position="top-right"/></body></html>}

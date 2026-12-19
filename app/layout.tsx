import type { Metadata } from 'next'; import './globals.css'; import { Header } from '../components/header'; import { Footer } from '../components/footer'; import { Assistant } from '../components/assistant';
export const metadata: Metadata={title:{default:'CaterNest | A more memorable gathering',template:'%s | CaterNest'},description:'Discover thoughtful catering for every gathering with CaterNest.'};
export default function RootLayout({children}:{children:React.ReactNode}) {return <html lang="en"><body><Header/><main>{children}</main><Footer/><Assistant/></body></html>}

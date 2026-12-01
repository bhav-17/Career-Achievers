import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import MotionEffects from '@/components/MotionEffects';
export const metadata: Metadata = { title: 'Career Achievers | Learn. Practice. Excel.', description: 'Explore courses, meet our faculty and take the next step in your learning journey with Career Achievers.' };
export default function RootLayout({children}:{children:ReactNode}){return <html lang="en"><body><MotionEffects/><Header/><main>{children}</main><Footer/></body></html>}

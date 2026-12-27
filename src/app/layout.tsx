import type { Metadata } from 'next';
import SmoothScroll from './smooth-scroll';
import './globals.css';

const title = 'Rahul Chaudhary | AI Security Engineer';
const description =
  'Portfolio of Rahul Chaudhary, a BSc (Hons) Computing with Artificial Intelligence graduate building practical AI applications, LLM tools, and Python workflows.';

export const metadata: Metadata = {
  title,
  description,
  openGraph: {
    title,
    description,
    type: 'website',
    locale: 'en_US',
    siteName: 'Rahul Chaudhary',
  },
  twitter: {
    card: 'summary',
    title,
    description,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="bg-white text-[#171A20] antialiased">
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}

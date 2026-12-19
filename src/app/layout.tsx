import type { Metadata, Viewport } from 'next';
import Link from 'next/link';
import './globals.css';
import Header from '@/components/Header';
import { ToastProvider } from '@/components/Toast';
import { WaIcon } from '@/components/Icons';
import { NAV, SHOP, WA_HOME } from '@/lib/data';

export const metadata: Metadata = {
  title: 'Aarna Jewellers — sample jewellery website by SparkBeta Tech',
  description: 'A sample ₹4,999 Starter catalogue website for jewellers, made by SparkBeta Tech. Aarna Jewellers is a demo brand.',
  robots: { index: false, follow: false },
  icons: { icon: '/favicon.svg' },
};

export const viewport: Viewport = { themeColor: '#FBF8F2', width: 'device-width', initialScale: 1 };

const TICKER = ['BIS hallmarked gold · HUID on every piece', 'Making charges from 8% on bridal sets', 'Free cleaning & polishing, for life', "Lifetime exchange at today's gold rate"];

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,600&family=Jost:wght@400;500;600&display=swap" rel="stylesheet" />
      </head>
      <body>
        <ToastProvider>
          <div className="demo">
            Sample website for jewellers · ₹4,999 Starter package by SparkBeta Tech. Aarna Jewellers is a demo brand.{' '}
            <a href="https://jewellery.sparkbetatech.com" target="_blank" rel="noopener">See packages</a>
          </div>
          <div className="ticker" aria-hidden="true">
            <div className="tick">{[...TICKER, ...TICKER].map((t, i) => <span key={i}>{t}</span>)}</div>
          </div>
          <Header />
          {children}
          <footer className="ftr">
            <div className="wrap ftr-in">
              <div>
                <div className="gt serif" style={{ fontSize: 30, fontWeight: 700, letterSpacing: '.06em' }}>AARNA</div>
                <p className="j" style={{ fontSize: 14, lineHeight: 1.7, margin: '8px 0 0' }}>BIS hallmarked gold and silver jewellery for every family occasion, since 1998.</p>
              </div>
              <div>
                <div className="eb">Explore</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {NAV.map((n) => <Link key={n.href} href={n.href}>{n.label}</Link>)}
                </div>
              </div>
              <div>
                <div className="eb">Visit</div>
                <div style={{ fontSize: 14, lineHeight: 1.7 }}>
                  12, Ratan Pol Road, Ahmedabad<br />Wed–Mon · 10:30 AM – 8:30 PM<br />
                  <a href={`tel:${SHOP.phoneTel}`}>{SHOP.phoneDisplay}</a>
                </div>
              </div>
            </div>
            <div className="wrap ftr-bot">
              <span>© 2026 Aarna Jewellers (demo brand)</span>
              <span>Website by <a href="https://jewellery.sparkbetatech.com" target="_blank" rel="noopener">SparkBeta Tech</a></span>
            </div>
          </footer>
          <a className="wa-float" href={WA_HOME} target="_blank" rel="noopener" aria-label="Chat on WhatsApp"><WaIcon size={30} color="#fff" /></a>
          <div className="mbar">
            <a className="btn" href={`tel:${SHOP.phoneTel}`} style={{ background: '#fff', color: '#3A1F1A' }}>Call now</a>
            <a className="btn" href={WA_HOME} target="_blank" rel="noopener" style={{ background: '#0F7A3A', color: '#fff' }}><WaIcon color="#fff" /> WhatsApp</a>
          </div>
        </ToastProvider>
      </body>
    </html>
  );
}

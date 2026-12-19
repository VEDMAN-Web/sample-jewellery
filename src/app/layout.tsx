import type { Metadata, Viewport } from 'next';
import Link from 'next/link';
import { Cormorant_Garamond, Jost } from 'next/font/google';
import './globals.css';
import Header from '@/components/Header';
import Motion from '@/components/Motion';
import { ToastProvider } from '@/components/Toast';
import { WaIcon } from '@/components/Icons';
import { CATEGORIES, CAT_LABEL, NAV, SHOP, WA_HOME } from '@/lib/data';

const serif = Cormorant_Garamond({ subsets: ['latin'], weight: ['600', '700'], variable: '--f-serif', display: 'swap' });
const sans = Jost({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--f-sans', display: 'swap' });

const SITE = 'https://samplejewellery.sparkbetatech.com';
export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: { default: 'Aarna Jewellers · Sample jewellery website by SparkBeta Tech', template: '%s · Aarna Jewellers (sample)' },
  description: 'A working sample of the ₹4,999 Starter catalogue website for jewellers: 50 designs in 5 categories, WhatsApp enquiries, store visit booking and BIS hallmark details. Aarna Jewellers is a demo brand.',
  robots: { index: false, follow: false },
  icons: { icon: '/favicon.svg' },
  openGraph: { title: 'Sample jewellery website · ₹4,999 Starter package', description: 'Tap through a real catalogue website for jewellers, made by SparkBeta Tech.', images: ['/og.jpg'], type: 'website' },
};

export const viewport: Viewport = { themeColor: '#FBF8F2', width: 'device-width', initialScale: 1 };

const TICKER = ['BIS hallmarked gold with HUID on every piece', 'Making charges from 7% on daily wear', 'Free cleaning and polishing for life', "Lifetime exchange at the day's gold rate"];

// Hides scroll-reveal items before first paint. If the page script never runs, they are shown after 3 s.
const BOOT = "document.documentElement.classList.add('js');setTimeout(function(){if(!window.__rv){document.querySelectorAll('[data-rv]').forEach(function(e){e.classList.add('rv-in')});document.querySelectorAll('.pimg img').forEach(function(e){e.classList.add('ok')})}},3000)";

// Items already on screen at load are shown at once (no waiting for the page script).
const SHOW_TOP = "document.querySelectorAll('[data-rv]').forEach(function(e){if(e.getBoundingClientRect().top<innerHeight)e.classList.add('rv-in','rv-now')})";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${serif.variable} ${sans.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: BOOT }} />
      </head>
      <body>
        <ToastProvider>
          <div className="demo">
            This is a sample website by SparkBeta Tech (₹4,999 Starter package). Aarna Jewellers is a demo brand.{' '}
            <a href="https://jewellery.sparkbetatech.com" target="_blank" rel="noopener">Get one for your shop</a>
          </div>
          <div className="ticker" aria-hidden="true">
            <div className="tick">{[...TICKER, ...TICKER].map((t, i) => <span key={i}>{t}</span>)}</div>
          </div>
          <Header />
          {children}
          <footer className="ftr">
            <div className="wrap ftr-in">
              <div>
                <div className="gt serif" style={{ fontSize: 32, fontWeight: 700, letterSpacing: '.06em', lineHeight: 1 }}>AARNA</div>
                <p className="j">Hallmarked gold and silver jewellery for weddings, festivals and every day. A family store on Ratan Pol Road since 1998.</p>
              </div>
              <div>
                <div className="eb">Explore</div>
                <div className="flinks">{NAV.map((n) => <Link key={n.href} href={n.href}>{n.label}</Link>)}</div>
              </div>
              <div>
                <div className="eb">Collections</div>
                <div className="flinks">{CATEGORIES.map((c) => <Link key={c} href={`/collection/?cat=${c}`}>{CAT_LABEL[c]}</Link>)}</div>
              </div>
              <div>
                <div className="eb">Visit or call</div>
                <div className="flinks">
                  <span>12, Ratan Pol Road, Ahmedabad</span>
                  <span>Wed to Mon · 10:30 AM to 8:30 PM</span>
                  <a href={`tel:${SHOP.phoneTel}`}>{SHOP.phoneDisplay}</a>
                  <a href={WA_HOME} target="_blank" rel="noopener">Chat on WhatsApp ↗</a>
                </div>
              </div>
            </div>
            <div className="wrap ftr-bot">
              <span>© 2026 Aarna Jewellers (demo brand)</span>
              <span>Website by <a href="https://jewellery.sparkbetatech.com" target="_blank" rel="noopener">SparkBeta Tech</a></span>
            </div>
          </footer>
          <a className="wa-float" href={WA_HOME} target="_blank" rel="noopener" aria-label="Chat on WhatsApp"><WaIcon size={30} color="#fff" /></a>
          <div className="mbar glass">
            <a className="btn btn-sm" href={`tel:${SHOP.phoneTel}`} style={{ background: '#fff', color: '#3A1F1A' }}>Call now</a>
            <a className="btn btn-sm btn-wa" href={WA_HOME} target="_blank" rel="noopener"><WaIcon color="#fff" /> WhatsApp</a>
          </div>
          <Motion />
          <script dangerouslySetInnerHTML={{ __html: SHOW_TOP }} />
        </ToastProvider>
      </body>
    </html>
  );
}

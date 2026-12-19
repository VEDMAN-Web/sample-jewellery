'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { HOURS, Product, metaLine } from '@/lib/data';
import { Pin } from './Icons';
import Pic from './Pic';

export function ProductCard({ p, small, i = 0 }: { p: Product; small?: boolean; i?: number }) {
  return (
    <Link href={`/product/${p.id}/`} className="card" data-rv="" style={{ ['--i' as string]: i % 4 }}>
      <span className="pimg">
        <Pic name={p.img} alt={p.name} />
        {p.tag && !small && <span className="ptag glass">{p.tag}</span>}
        {!small && <span className="pquick glass">View details</span>}
      </span>
      <span className="pbody">
        <span className="pmeta">{metaLine(p)}</span>
        <span className="ptitle">{p.name}</span>
        {!small && <span className="psub"><span>{p.grams.toFixed(1)} g</span><em>Ask price →</em></span>}
      </span>
    </Link>
  );
}

// Open-now status, computed in the browser after load (so it uses the visitor's clock).
export function useOpenStatus() {
  const [s, setS] = useState<{ open: boolean; text: string; todayIdx: number } | null>(null);
  useEffect(() => {
    const calc = () => {
      const now = new Date();
      const idx = (now.getDay() + 6) % 7;
      const h = HOURS[idx];
      const mins = now.getHours() * 60 + now.getMinutes();
      if (h.open == null) {
        setS({ open: false, text: `Closed today (${h.day}) · opens tomorrow at 10:30 AM`, todayIdx: idx });
      } else {
        const open = mins >= h.open && mins < (h.close ?? 0);
        const [o, c] = h.label.split(' – ');
        setS({ open, text: open ? `Open now · closes at ${c}` : mins < h.open ? `Opens today at ${o}` : `Closed for today · ${h.label}`, todayIdx: idx });
      }
    };
    calc();
    const t = setInterval(calc, 60000);
    return () => clearInterval(t);
  }, []);
  return s;
}

export function OpenBadge({ boxed }: { boxed?: boolean }) {
  const s = useOpenStatus();
  return (
    <div className={'open-badge' + (boxed ? ' info glass' : '')} style={boxed ? { padding: '14px 16px', display: 'flex' } : undefined}>
      <span className={'dot' + (s?.open ? ' live' : '')} style={{ background: s ? (s.open ? '#2E9E57' : '#C0503A') : '#CDBFA6' }} />
      {s ? s.text : 'See store timings'}
    </div>
  );
}

export function MapBox() {
  return (
    <div className="map" data-rv="zoom">
      <svg viewBox="0 0 560 350" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <rect width="560" height="350" fill="#EFE8DA" />
        <path d="M0 80H560M0 250H560M120 0V350M340 0V350M480 0V350" stroke="#fff" strokeWidth="16" />
        <path d="M0 170C150 140 280 200 560 150" stroke="#F8D9A0" strokeWidth="12" fill="none" />
        <rect x="150" y="100" width="160" height="120" rx="8" fill="#E3DACB" />
        <rect x="370" y="270" width="90" height="60" rx="8" fill="#DCE8D6" />
        <rect x="20" y="100" width="80" height="60" rx="8" fill="#DCE8D6" />
      </svg>
      <div className="pin float"><span>Aarna Jewellers</span><Pin /></div>
      <a className="open-maps glass" href="https://maps.google.com/?q=Gold+Market+Ahmedabad" target="_blank" rel="noopener">Open in Google Maps ↗</a>
    </div>
  );
}

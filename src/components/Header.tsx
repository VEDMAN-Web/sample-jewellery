'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { NAV, SHOP, WA_HOME } from '@/lib/data';
import { WaIcon } from './Icons';

const isOn = (path: string, href: string) =>
  href === '/' ? path === '/' : path.startsWith(href) || (href === '/collection/' && path.startsWith('/product'));

export default function Header() {
  const path = usePathname() || '/';
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  useEffect(() => {
    if (!open) return;
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', esc);
    return () => window.removeEventListener('keydown', esc);
  }, [open]);

  return (
    <header className={'hdr' + (scrolled ? ' scrolled' : '')}>
      <div className="wrap hdr-in">
        <Link href="/" className="logo" aria-label="Aarna Jewellers home">
          <b className="gt">AARNA</b>
          <span>JEWELLERS · SINCE 1998</span>
        </Link>
        <nav className="nav" aria-label="Main">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} className={'navl' + (isOn(path, n.href) ? ' on' : '')} aria-current={isOn(path, n.href) ? 'page' : undefined}>
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="hdr-cta">
          <a className="hm ghost btn btn-sm" href={`tel:${SHOP.phoneTel}`}>Call us</a>
          <a className="gold btn btn-sm" href={WA_HOME} target="_blank" rel="noopener">
            <WaIcon /> WhatsApp
          </a>
          <button className="burger" onClick={() => setOpen(!open)} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="mnav">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#3A1F1A" strokeWidth="2" aria-hidden="true">
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>
      {open && (
        <nav id="mnav" className="mnav glass" aria-label="Mobile">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} onClick={() => setOpen(false)} aria-current={isOn(path, n.href) ? 'page' : undefined}>
              {n.label}<span aria-hidden="true" style={{ color: '#B88A3A' }}>→</span>
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}

import { Suspense } from 'react';
import { SHOP, WA_HOME } from '@/lib/data';
import { MapBox, OpenBadge } from '@/components/Bits';
import { WaIcon } from '@/components/Icons';
import { CopyAddress, Forms, Hours } from './ContactParts';

export const metadata = { title: 'Contact · Aarna Jewellers (sample site)' };

export default function Contact() {
  return (
    <>
      <section className="page-top">
        <div className="wrap">
          <span className="eb st1">Contact</span>
          <h1 className="h1 serif st2">We&apos;d love to see you</h1>
          <p className="lead j st3" style={{ maxWidth: 640 }}>Send an enquiry, book a time to visit, or simply walk in. Parking is free for customers in the lane behind the store.</p>
        </div>
      </section>
      <section className="wrap split" style={{ paddingTop: 32, paddingBottom: 72, alignItems: 'flex-start' }}>
        <div className="stack">
          <OpenBadge boxed />
          <MapBox />
          <div className="info" style={{ padding: '18px 20px', display: 'flex', justifyContent: 'space-between', gap: 14, alignItems: 'center', flexWrap: 'wrap' }}>
            <div><div className="eb" style={{ fontSize: 11 }}>Address</div><div style={{ marginTop: 6, fontSize: 15, lineHeight: 1.6 }}>12, Ratan Pol Road, Near Gold Market,<br />Ahmedabad, Gujarat 380001</div></div>
            <CopyAddress />
          </div>
          <Hours />
          <div className="g2" style={{ gridTemplateColumns: 'repeat(2,minmax(0,1fr))' }}>
            <a className="btn ghost" href={`tel:${SHOP.phoneTel}`}>Call us</a>
            <a className="gold btn" href={WA_HOME} target="_blank" rel="noopener"><WaIcon /> WhatsApp</a>
          </div>
        </div>
        <Suspense fallback={<div className="form-panel" style={{ minHeight: 560 }} />}>
          <Forms />
        </Suspense>
      </section>
    </>
  );
}

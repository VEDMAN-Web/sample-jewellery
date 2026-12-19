import { Suspense } from 'react';
import { SHOP, WA_HOME } from '@/lib/data';
import { MapBox, OpenBadge } from '@/components/Bits';
import { WaIcon } from '@/components/Icons';
import { CopyAddress, Forms, Hours } from './ContactParts';

export const metadata = { title: 'Contact & visit' };

export default function Contact() {
  return (
    <>
      <section className="page-top">
        <div className="wrap">
          <span className="eb st1">Contact</span>
          <h1 className="h1 st2">Come in, or ask from home</h1>
          <p className="lead j st3 measure">Send an enquiry, book a time to visit, or simply walk in. Customers park free in the lane behind the store, and booked visits are seen first.</p>
        </div>
      </section>
      <div className="contact-bg">
        <section className="wrap split top" style={{ paddingTop: 32 }}>
          <div className="stack">
            <OpenBadge boxed />
            <MapBox />
            <div className="info glass" style={{ padding: '18px 20px', display: 'flex', justifyContent: 'space-between', gap: 14, alignItems: 'center', flexWrap: 'wrap' }} data-rv="">
              <div><div className="eb" style={{ fontSize: 11 }}>Address</div><div style={{ marginTop: 6, fontSize: 15, lineHeight: 1.6 }}>12, Ratan Pol Road, Near Gold Market,<br />Ahmedabad, Gujarat 380001</div></div>
              <CopyAddress />
            </div>
            <Hours />
            <div className="g2" style={{ gridTemplateColumns: 'repeat(2,minmax(0,1fr))' }} data-rv="">
              <a className="btn ghost" href={`tel:${SHOP.phoneTel}`}>Call {SHOP.phoneDisplay}</a>
              <a className="btn btn-wa" href={WA_HOME} target="_blank" rel="noopener"><WaIcon color="#fff" /> WhatsApp</a>
            </div>
          </div>
          <Suspense fallback={<div className="form-panel glass" style={{ minHeight: 600 }} />}>
            <Forms />
          </Suspense>
        </section>
      </div>
    </>
  );
}

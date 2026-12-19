import { Suspense } from 'react';
import Link from 'next/link';
import CollectionGrid from './CollectionGrid';

export const metadata = { title: 'Collection' };

export default function CollectionPage() {
  return (
    <>
      <section className="page-top">
        <div className="wrap">
          <nav className="crumb st1" aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><span>Collection</span></nav>
          <h1 className="h1 st2">Our collection</h1>
          <p className="lead j st3 measure">Fifty designs across five collections, in BIS hallmarked gold and 925 silver. Open any piece to see its weight, purity and HUID, then ask for the day&apos;s price on WhatsApp.</p>
        </div>
      </section>
      <section className="wrap" style={{ paddingTop: 28 }}>
        <Suspense fallback={<div style={{ minHeight: 800 }} />}>
          <CollectionGrid />
        </Suspense>
      </section>
    </>
  );
}

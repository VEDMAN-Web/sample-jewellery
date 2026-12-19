import { Suspense } from 'react';
import Link from 'next/link';
import CollectionGrid from './CollectionGrid';

export const metadata = { title: 'Collection · Aarna Jewellers (sample site)' };

export default function CollectionPage() {
  return (
    <>
      <section className="page-top">
        <div className="wrap">
          <nav className="crumb" aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><span>Collection</span></nav>
          <h1 className="h1 serif">Our collection</h1>
          <p className="lead j" style={{ maxWidth: 640 }}>50 handpicked designs across 5 categories, in BIS hallmarked gold and 925 silver. Tap any piece to see its weight, purity and HUID, then ask for today&apos;s price.</p>
        </div>
      </section>
      <section className="wrap" style={{ paddingTop: 28, paddingBottom: 72 }}>
        <Suspense fallback={<div style={{ minHeight: 600 }} />}>
          <CollectionGrid />
        </Suspense>
      </section>
    </>
  );
}

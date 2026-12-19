import Link from 'next/link';
import { notFound } from 'next/navigation';
import { CAT_LABEL, PRODUCTS, designCode, metaLine, waLink } from '@/lib/data';
import { ProductCard } from '@/components/Bits';
import CallBack from './CallBack';
import Zoom from './Zoom';

export const dynamicParams = false;
export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const p = PRODUCTS.find((x) => x.id === id);
  return p ? { title: p.name, description: p.desc, openGraph: { images: [`/i/${p.img}-960.webp`] } } : {};
}

const PERKS = [
  { t: 'Hallmark & HUID', d: 'M12 2l7 4v6c0 5-3 8-7 10-4-2-7-5-7-10V6z' },
  { t: 'Lifetime exchange', d: 'M4 12a8 8 0 0 1 14-5.3M20 12a8 8 0 0 1-14 5.3M18 3v4h-4M6 21v-4h4' },
  { t: 'Free cleaning', d: 'M12 3l1.8 4.2L18 9l-4.2 1.8L12 15l-1.8-4.2L6 9l4.2-1.8z' },
];

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const p = PRODUCTS.find((x) => x.id === id);
  if (!p) notFound();
  const code = designCode(p);
  const silver = p.cat === 'silver';
  const specs = [
    ['Purity', p.purity],
    ['Approx. weight', `${p.grams.toFixed(1)} g`],
    ['Making charge', p.making],
    [silver ? 'Hallmark' : 'HUID', p.huid],
    ['Design code', code],
  ];
  const related = [...PRODUCTS.filter((x) => x.id !== p.id && x.cat === p.cat), ...PRODUCTS.filter((x) => x.cat !== p.cat)].slice(0, 4);

  return (
    <div className="wrap" style={{ paddingTop: 28 }}>
      <nav className="crumb st1" aria-label="Breadcrumb" style={{ marginBottom: 24 }}>
        <Link href="/">Home</Link><span>/</span><Link href="/collection/">Collection</Link><span>/</span>
        <Link href={`/collection/?cat=${p.cat}`}>{CAT_LABEL[p.cat]}</Link><span>/</span><span>{p.name}</span>
      </nav>
      <div className="pd">
        <div className="stack st1" style={{ gap: 10 }}>
          <Zoom name={p.img} alt={p.name} tag={p.tag} />
          <span className="muted" style={{ fontSize: 13, textAlign: 'center' }}>Move your cursor over the photo to zoom in</span>
        </div>
        <div className="pd-info st2">
          <span className="eb">{metaLine(p)}</span>
          <h1 className="h2">{p.name}</h1>
          <p className="lead j">{p.desc}</p>
          <div className="specs">
            {specs.map(([k, v]) => <div key={k}><span>{k}</span><b>{v}</b></div>)}
          </div>
          <p className="muted j" style={{ margin: 0, fontSize: 13.5 }}>Price depends on the day&apos;s {silver ? 'silver' : 'gold'} rate and the exact weight. Send the design code on WhatsApp and we reply with the full price, including making charge and 3% GST.</p>
          <CallBack
            productName={p.name}
            waHref={waLink(`Hi Aarna Jewellers, please share today's price for the ${p.name} (code ${code}).`)}
            code={code}
          />
          <div className="perks">
            {PERKS.map((k) => (
              <span key={k.t} className="glass">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d={k.d} /></svg>
                {silver && k.t === 'Hallmark & HUID' ? 'Silver hallmark' : k.t}
              </span>
            ))}
          </div>
        </div>
      </div>
      <section className="sec">
        <div className="row-head" data-rv="" style={{ marginBottom: 22 }}>
          <div><span className="eb">More like this</span><h2 className="h3">You may also like</h2></div>
          <Link className="btn ghost btn-sm" href={`/collection/?cat=${p.cat}`}>All {CAT_LABEL[p.cat].toLowerCase()} <span className="arr">→</span></Link>
        </div>
        <div className="g4">{related.map((r, i) => <ProductCard key={r.id} p={r} i={i} small />)}</div>
      </section>
    </div>
  );
}

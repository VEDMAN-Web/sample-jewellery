import Link from 'next/link';
import { notFound } from 'next/navigation';
import { PRODUCTS, designCode, metaLine, waLink } from '@/lib/data';
import { ProductCard } from '@/components/Bits';
import CallBack from './CallBack';

export const dynamicParams = false;
export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const p = PRODUCTS.find((x) => x.id === id);
  return { title: p ? `${p.name} · Aarna Jewellers (sample site)` : 'Aarna Jewellers' };
}

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const p = PRODUCTS.find((x) => x.id === id);
  if (!p) notFound();
  const code = designCode(p);
  const specs = [
    ['Purity', p.purity],
    ['Approx. weight', `${p.grams.toFixed(1)} g`],
    ['Making charge', p.making],
    ['HUID', p.huid],
    ['Design code', code],
  ];
  const related = [...PRODUCTS.filter((x) => x.id !== p.id && x.cat === p.cat), ...PRODUCTS.filter((x) => x.cat !== p.cat)].slice(0, 4);

  return (
    <div className="wrap" style={{ paddingTop: 28, paddingBottom: 72 }}>
      <nav className="crumb" aria-label="Breadcrumb" style={{ marginBottom: 22 }}>
        <Link href="/">Home</Link><span>/</span><Link href="/collection/">Collection</Link><span>/</span><span>{p.name}</span>
      </nav>
      <div className="split" style={{ alignItems: 'flex-start' }}>
        <div className="stack st1" style={{ gap: 10 }}>
          <div className="zoom"><img src={p.img} alt={p.name} /></div>
          <span className="muted" style={{ fontSize: 13, textAlign: 'center' }}>Hover over the photo to zoom in</span>
        </div>
        <div className="stack st2">
          <span className="eb">{metaLine(p)}</span>
          <h1 className="h2 serif">{p.name}</h1>
          <p className="lead j" style={{ fontSize: 16 }}>{p.desc}</p>
          <div className="specs">
            {specs.map(([k, v]) => <div key={k}><span>{k}</span><b>{v}</b></div>)}
          </div>
          <CallBack
            productName={p.name}
            waHref={waLink(`Hi Aarna Jewellers, please share today's price for the ${p.name} (code ${code}).`)}
            code={code}
          />
          <div className="perks"><span>{p.cat === 'silver' ? '✓ Silver hallmark' : '✓ BIS hallmark & HUID'}</span><span>✓ Lifetime exchange</span><span>✓ Free cleaning</span></div>
        </div>
      </div>
      <section style={{ marginTop: 56 }} className="rv">
        <h2 className="h3 serif" style={{ marginBottom: 18 }}>You may also like</h2>
        <div className="g4">{related.map((r) => <ProductCard key={r.id} p={r} small />)}</div>
      </section>
    </div>
  );
}

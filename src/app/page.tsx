import Link from 'next/link';
import { CATEGORIES, CAT_IMG, CAT_LABEL, PRODUCTS, byOrder } from '@/lib/data';
import { MapBox, OpenBadge, ProductCard } from '@/components/Bits';
import { Check } from '@/components/Icons';

const PROMISES = [
  { t: 'Lifetime exchange', d: "Exchange any piece bought from us at today's gold rate, whenever you like.", icon: 'M4 12a8 8 0 0 1 14-5.3M20 12a8 8 0 0 1-14 5.3M18 3v4h-4M6 21v-4h4' },
  { t: 'Free cleaning', d: 'Bring your jewellery back any time. We clean and polish it free, while you wait.', icon: 'M12 3l1.8 4.2L18 9l-4.2 1.8L12 15l-1.8-4.2L6 9l4.2-1.8zM5 17l1 2 2 1-2 1-1 2-1-2-2-1 2-1z' },
  { t: 'Custom orders', d: 'Share a photo or sketch and we make it for you, usually in 15 to 20 days.', icon: 'M4 20h4L19 9l-4-4L4 16zM14 6l4 4' },
  { t: 'Clear billing', d: 'Gold rate, weight, making charge and GST shown separately on every bill.', icon: 'M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6' },
];

const HUID_STEPS = [
  { n: '1', t: 'Find the 6-character HUID', d: 'It is laser-marked next to the BIS logo.' },
  { n: '2', t: 'Open the BIS CARE app', d: 'Free on Android and iPhone.' },
  { n: '3', t: 'Tap "Verify HUID"', d: 'See the purity, type and jeweller.' },
];

export default function Home() {
  return (
    <>
      <section className="home-hero">
        <div className="wrap hero">
          <div className="hero-copy">
            <span className="eb st1">Family jewellers · Ahmedabad</span>
            <h1 className="h1 serif st2">Pure gold, made for <span className="gt" style={{ fontStyle: 'italic' }}>your</span> special day</h1>
            <p className="lead j st3" style={{ fontSize: 18, maxWidth: 500 }}>Bridal sets, daily wear and gifts in BIS hallmarked 22K gold. Browse our handpicked designs here, then visit the store or ask for a price on WhatsApp. We reply the same day.</p>
            <div className="st4" style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <Link className="gold btn" href="/collection/" style={{ padding: '16px 30px' }}>View collection</Link>
              <Link className="btn ghost" href="/contact/?tab=visit">Book a store visit</Link>
            </div>
            <div className="trust st4">
              {['BIS hallmark', 'HUID on every piece', 'Lifetime exchange'].map((t) => (
                <div key={t}><span className="gold tickdot"><Check /></span>{t}</div>
              ))}
            </div>
          </div>
          <div className="hero-img st3">
            <div className="frame"><img src="/img/hero.jpg" alt="Gold bridal necklace and jhumkas on ivory silk" fetchPriority="high" /></div>
            <Link className="badge-float float" href="/product/rani-bridal-set/">
              <small>NEW · BRIDAL 2026</small>
              <strong>Rani bridal set →</strong>
            </Link>
          </div>
        </div>
      </section>

      <section className="wrap sec rv">
        <div className="sec-head"><span className="eb">Shop by category</span><h2 className="h2 serif">Find your piece</h2></div>
        <div className="g5">
          {CATEGORIES.map((c) => (
            <Link key={c} href={`/collection/?cat=${c}`} className="card cat-card">
              <span className="circ"><img src={CAT_IMG[c]} alt="" loading="lazy" /></span>
              <span className="ptitle">{CAT_LABEL[c]}</span>
              <span className="psub" style={{ color: '#7A5618' }}>{PRODUCTS.filter((p) => p.cat === c).length} designs</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="wrap sec rv">
        <div className="row-head">
          <div><span className="eb">Bestsellers</span><h2 className="h2 serif">Loved by our families</h2></div>
          <Link className="btn ghost btn-sm" href="/collection/">See all {PRODUCTS.length} designs →</Link>
        </div>
        <div className="g4">
          {byOrder().slice(0, 8).map((p) => <ProductCard key={p.id} p={p} />)}
        </div>
      </section>

      <section className="wrap sec rv">
        <div className="split dark-band">
          <div>
            <span className="eb">Buy with trust</span>
            <h2 className="h2 serif">Every piece is BIS hallmarked with a HUID</h2>
            <p className="j">The HUID is a 6-character code laser-marked on your jewellery. Check it free on the government&apos;s BIS CARE app to confirm the purity and the jeweller who sold it.</p>
          </div>
          <div className="stack" style={{ gap: 12 }}>
            {HUID_STEPS.map((s) => (
              <div className="step" key={s.n}><span className="gold n">{s.n}</span><span><b>{s.t}</b><span>{s.d}</span></span></div>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap sec rv">
        <div className="sec-head"><span className="eb">Why Aarna</span><h2 className="h2 serif">Promises we keep</h2></div>
        <div className="g4 one-m">
          {PROMISES.map((w) => (
            <div className="promise" key={w.t}>
              <span className="gold ic"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#2A1408" strokeWidth="2" aria-hidden="true"><path d={w.icon} /></svg></span>
              <b>{w.t}</b>
              <p className="j">{w.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="wrap sec rv" style={{ paddingBottom: 72 }}>
        <div className="split soft-band">
          <div className="stack" style={{ gap: 14 }}>
            <span className="eb">Visit us</span>
            <h2 className="h2 serif">Come see it in person</h2>
            <p className="lead j" style={{ fontSize: 16 }}>Try on any design, check the HUID yourself and get the exact price for today&apos;s gold rate. Book a visit and we keep your chosen pieces ready.</p>
            <OpenBadge />
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <Link className="gold btn" href="/contact/?tab=visit">Book a store visit</Link>
              <Link className="btn ghost" href="/contact/">Get directions</Link>
            </div>
          </div>
          <MapBox />
        </div>
      </section>
    </>
  );
}

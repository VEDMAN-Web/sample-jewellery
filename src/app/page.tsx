import Link from 'next/link';
import { CATEGORIES, CAT_IMG, CAT_LABEL, PRODUCTS, byOrder } from '@/lib/data';
import { MapBox, OpenBadge, ProductCard } from '@/components/Bits';
import { Check } from '@/components/Icons';
import Pic from '@/components/Pic';

const v = (i: number) => ({ ['--i' as string]: i });

const STATS = [
  { b: '1998', s: 'Family store since' },
  { b: '50', s: 'Designs to browse online' },
  { b: '100%', s: 'BIS hallmarked gold' },
  { b: 'Same day', s: 'Replies on WhatsApp' },
];

const HOW = [
  { n: '01', t: 'Pick a design', d: 'Every piece on this website has its own design code, its weight and its purity, so you know exactly what you are asking about.' },
  { n: '02', t: 'Send it on WhatsApp', d: "Tap the WhatsApp button on any design. We reply with the day's price, more photos and a short video of the piece." },
  { n: '03', t: 'Try it or reserve it', d: 'Visit the store to try it on, or ask us to keep it aside. We hold any design for three days at no charge.' },
];

const PROMISES = [
  { t: 'Lifetime exchange', d: "Bring back any piece you bought from us and exchange it at the day's gold rate, whenever you like.", icon: 'M4 12a8 8 0 0 1 14-5.3M20 12a8 8 0 0 1-14 5.3M18 3v4h-4M6 21v-4h4' },
  { t: 'Free cleaning', d: 'Your jewellery is cleaned and polished free for life. Most pieces are ready while you wait.', icon: 'M12 3l1.8 4.2L18 9l-4.2 1.8L12 15l-1.8-4.2L6 9l4.2-1.8zM5 17l1 2 2 1-2 1-1 2-1-2-2-1 2-1z' },
  { t: 'Made to order', d: 'Share a photo or a sketch. Our karigars make it in 15 to 20 days, with a drawing for your approval first.', icon: 'M4 20h4L19 9l-4-4L4 16zM14 6l4 4' },
  { t: 'Clear bill', d: 'Gold rate, weight, making charge and GST are printed as separate lines on every bill you take home.', icon: 'M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6' },
];

const HUID_STEPS = [
  { n: '1', t: 'Find the 6-character HUID', d: 'It is laser-marked next to the BIS logo on the piece.' },
  { n: '2', t: 'Open the free BIS CARE app', d: 'Available on Android and iPhone.' },
  { n: '3', t: 'Tap "Verify HUID"', d: 'You see the purity, the item type and the jeweller who registered it.' },
];

export default function Home() {
  return (
    <>
      <section className="home-hero">
        <div className="wrap split">
          <div className="hero-copy">
            <span className="eb st1">Family jewellers · Ratan Pol, Ahmedabad</span>
            <h1 className="h1 st2">Hallmarked gold for the days <span className="shimmer">your family</span> remembers</h1>
            <p className="lead j st3 measure">Bridal sets, daily wear and silver gifts, every gold piece BIS hallmarked. Pick a design here, send its code on WhatsApp, and we reply the same day with the day&apos;s price.</p>
            <div className="row st4">
              <Link className="gold btn" href="/collection/">Browse 50 designs <span className="arr">→</span></Link>
              <Link className="btn ghost" href="/contact/?tab=visit">Book a store visit</Link>
            </div>
            <div className="trust st4">
              {['BIS hallmark', 'HUID on every piece', 'Lifetime exchange'].map((t) => (
                <div key={t}><span className="gold tickdot"><Check /></span>{t}</div>
              ))}
            </div>
          </div>
          <div className="hero-img st3">
            <div className="frame"><Pic name="hero" hero eager alt="Rani bridal set: gold temple necklace and jhumkas on ivory silk" sizes="(max-width: 760px) 100vw, 620px" w={1536} h={1024} /></div>
            <Link className="badge-float glass float" href="/product/rani-bridal-set/">
              <small>NEW · BRIDAL 2026</small>
              <strong>Rani bridal set →</strong>
            </Link>
            <div className="badge-top glass"><span className="gold tickdot" style={{ width: 24, height: 24 }}><Check size={12} /></span>22K · 916 hallmarked</div>
          </div>
        </div>
      </section>

      <div className="wrap">
        <div className="stats glass" data-rv="">
          {STATS.map((s) => <div key={s.s}><b className="gt">{s.b}</b><span>{s.s}</span></div>)}
        </div>
      </div>

      <section className="wrap sec">
        <div className="sec-head" data-rv="">
          <span className="eb">Shop by category</span>
          <h2 className="h2">Five collections, one family store</h2>
          <p className="lead">From a bride&apos;s full set to a baby&apos;s first bangles, every design is shown with its weight and purity.</p>
        </div>
        <div className="g5">
          {CATEGORIES.map((c, i) => (
            <Link key={c} href={`/collection/?cat=${c}`} className="card cat-card" data-rv="" style={v(i)}>
              <span className="circ"><Pic name={CAT_IMG[c]} alt="" sizes="120px" w={120} h={120} /></span>
              <span className="ptitle">{CAT_LABEL[c]}</span>
              <span className="psub" style={{ marginTop: 0 }}>{PRODUCTS.filter((p) => p.cat === c).length} designs →</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="wrap sec">
        <div className="row-head" data-rv="">
          <div><span className="eb">Bestsellers</span><h2 className="h2">What families ask for most</h2></div>
          <Link className="btn ghost btn-sm" href="/collection/">See all {PRODUCTS.length} designs <span className="arr">→</span></Link>
        </div>
        <div className="g4">
          {byOrder().slice(0, 8).map((p, i) => <ProductCard key={p.id} p={p} i={i} />)}
        </div>
      </section>

      <section className="wrap sec">
        <div className="sec-head" data-rv="">
          <span className="eb">How ordering works</span>
          <h2 className="h2">From this screen to your hands in three steps</h2>
        </div>
        <div className="g3 soft-band" style={{ padding: 'clamp(14px,2vw,22px)' }}>
          {HOW.map((s, i) => (
            <div className="stepcard glass" key={s.n} data-rv="" style={v(i)}>
              <span className="num gt">{s.n}</span>
              <b>{s.t}</b>
              <p className="j">{s.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="wrap sec">
        <div className="split dark-band" data-rv="zoom">
          <div>
            <span className="eb">Buy with trust</span>
            <h2 className="h2">Check the purity yourself, before you pay</h2>
            <p className="j">Every gold piece carries a BIS hallmark and a HUID, a 6-character code that is unique to that piece. You can check it in under a minute on the government&apos;s free BIS CARE app, right at our counter.</p>
          </div>
          <div className="stack" style={{ gap: 12 }}>
            {HUID_STEPS.map((s, i) => (
              <div className="step" key={s.n} data-rv="" style={v(i + 1)}><span className="gold n">{s.n}</span><span><b>{s.t}</b><span>{s.d}</span></span></div>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap sec">
        <div className="sec-head" data-rv="">
          <span className="eb">Why Aarna</span>
          <h2 className="h2">Four promises, in writing</h2>
        </div>
        <div className="g4 one-m">
          {PROMISES.map((w, i) => (
            <div className="promise" key={w.t} data-rv="" style={v(i)}>
              <span className="gold ic"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#2A1408" strokeWidth="2" aria-hidden="true"><path d={w.icon} /></svg></span>
              <b>{w.t}</b>
              <p className="j">{w.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="wrap sec">
        <div className="split soft-band">
          <div className="stack" style={{ gap: 14 }} data-rv="">
            <span className="eb">Visit us</span>
            <h2 className="h2">See it, hold it, then decide</h2>
            <p className="lead j">Try on any design, check its HUID at the counter and get the exact price for the day&apos;s gold rate. Book a visit and we will have your chosen pieces ready when you walk in.</p>
            <OpenBadge />
            <div className="row">
              <Link className="gold btn" href="/contact/?tab=visit">Book a store visit <span className="arr">→</span></Link>
              <Link className="btn ghost" href="/contact/">Get directions</Link>
            </div>
          </div>
          <MapBox />
        </div>
      </section>
    </>
  );
}

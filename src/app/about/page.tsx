import Link from 'next/link';

export const metadata = { title: 'About · Aarna Jewellers (sample site)' };

const TIMELINE = [
  { y: '1998', t: 'The first counter', d: 'Shri Mohanlal Soni opens a small counter near the old gold market, with one rule: honest purity, honest price.' },
  { y: '2008', t: 'Our own showroom', d: 'We move to Ratan Pol Road and open a karigar workshop upstairs, so every repair is done in-house.' },
  { y: '2017', t: 'Hallmarked only', d: 'Every gold piece we sell is BIS hallmarked, years before hallmarking became compulsory.' },
  { y: '2026', t: 'Now online', d: 'Families can now browse our designs on this website and ask for prices on WhatsApp.' },
];

export default function About() {
  return (
    <>
      <section style={{ background: 'linear-gradient(180deg,#F6EEDF 0%,#FBF8F2 100%)' }}>
        <div className="wrap hero" style={{ paddingTop: 56, paddingBottom: 56 }}>
          <div className="stack">
            <span className="eb st1">About us</span>
            <h1 className="h1 serif st2">Three generations of honest gold</h1>
            <p className="lead j st3" style={{ lineHeight: 1.8 }}>Aarna Jewellers began in 1998 as a small family counter near the old gold market. Our founder, the late Shri Mohanlal Soni, believed a family should never have to guess the purity or the price of the gold they buy.</p>
            <p className="lead j st4" style={{ lineHeight: 1.8 }}>Today his son and granddaughter run the store with the same rule: every piece hallmarked, every charge written on the bill, and every customer welcomed like family, whether you buy a nose pin or a full bridal set.</p>
          </div>
          <div className="g2 duo st3" style={{ gap: 14, gridTemplateColumns: 'repeat(2,minmax(0,1fr))' }}>
            <img src="/img/choker.jpg" alt="Lakshmi temple choker" />
            <img src="/img/kada.jpg" alt="Filigree kada pair" style={{ marginTop: 36 }} />
          </div>
        </div>
      </section>
      <section className="wrap sec rv">
        <div className="sec-head"><span className="eb">Our journey</span><h2 className="h2 serif">From one counter to your family</h2></div>
        <div className="g4 one-m">
          {TIMELINE.map((t) => (
            <div className="tl" key={t.y}>
              <span className="gt y">{t.y}</span>
              <b>{t.t}</b>
              <p className="j">{t.d}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="wrap sec rv" style={{ paddingBottom: 72 }}>
        <div className="split dark-band">
          <div><span className="eb">Our promise</span><h2 className="h2 serif" style={{ marginBottom: 0 }}>If it is not right, we make it right</h2></div>
          <div className="stack" style={{ gap: 14 }}>
            <p className="j">Every piece comes with a written bill showing gold rate, weight, making charge and GST. If you ever find a purity issue, we refund the difference, no questions asked.</p>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <Link className="gold btn" href="/collection/">See the collection</Link>
              <Link className="btn" href="/contact/" style={{ background: 'transparent', border: '1.5px solid #D9B56A', color: '#F3DFA2' }}>Talk to us</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

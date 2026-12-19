import Link from 'next/link';
import Pic from '@/components/Pic';

export const metadata = { title: 'About us' };
const v = (i: number) => ({ ['--i' as string]: i });

const TIMELINE = [
  { y: '1998', t: 'One counter, one rule', d: 'Shri Mohanlal Soni opens a small counter near the old gold market. His rule: the customer sees the weight on the scale before anything is said about price.' },
  { y: '2008', t: 'Our own showroom', d: 'We move to Ratan Pol Road and open a karigar workshop upstairs, so repairs, resizing and custom orders are done under our own roof.' },
  { y: '2017', t: 'Hallmarked only', d: 'We stop selling any gold piece without a BIS hallmark, years before hallmarking became compulsory across India.' },
  { y: '2026', t: 'Now online', d: 'Our designs go online so families in other cities can see them, ask for prices on WhatsApp and plan their visit.' },
];

const VALUES = [
  { t: 'Weight before price', d: 'Every piece is weighed in front of you on a stamped scale, and the weight is written on your bill before the rate is applied.' },
  { t: 'Charges in black and white', d: 'Gold rate, making charge and GST each get their own line. If a number is not on the bill, you do not pay it.' },
  { t: 'A family behind the counter', d: 'You will usually be served by the Soni family themselves, the same people who will clean, repair and exchange the piece years later.' },
];

export default function About() {
  return (
    <>
      <section className="page-top">
        <div className="wrap split">
          <div className="stack">
            <span className="eb st1">About us</span>
            <h1 className="h1 st2">Three generations of honest gold</h1>
            <p className="lead j st3">Aarna Jewellers began in 1998 as a small family counter near the old gold market in Ahmedabad. Our founder, the late Shri Mohanlal Soni, believed no family should have to guess the purity or the price of the gold they buy.</p>
            <p className="lead j st4">Today his son Rakesh and granddaughter Aarna run the store with the same rule. Every piece is hallmarked, every charge is printed on the bill, and every customer is welcomed like family, whether they buy a nose pin or a full bridal set.</p>
          </div>
          <div className="duo st3">
            <div className="ph"><Pic name="choker" alt="Lakshmi temple choker" sizes="(max-width: 760px) 50vw, 300px" /></div>
            <div className="ph"><Pic name="b-nakshi" alt="Nakshi Lakshmi kada" sizes="(max-width: 760px) 50vw, 300px" /></div>
          </div>
        </div>
      </section>

      <section className="wrap sec">
        <div className="sec-head" data-rv="">
          <span className="eb">How we work</span>
          <h2 className="h2">Three habits we never break</h2>
        </div>
        <div className="g3">
          {VALUES.map((x, i) => (
            <div className="promise" key={x.t} data-rv="" style={v(i)}>
              <span className="num gt serif" style={{ fontSize: 34, fontWeight: 700, lineHeight: 1 }}>0{i + 1}</span>
              <b>{x.t}</b>
              <p className="j">{x.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="wrap sec">
        <div className="sec-head" data-rv="">
          <span className="eb">Our journey</span>
          <h2 className="h2">From one counter to your family</h2>
        </div>
        <div className="g4 one-m">
          {TIMELINE.map((t, i) => (
            <div className="tl" key={t.y} data-rv="" style={v(i)}>
              <span className="gt y">{t.y}</span>
              <b>{t.t}</b>
              <p className="j">{t.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="wrap sec">
        <div className="split dark-band" data-rv="zoom">
          <div><span className="eb">Our promise</span><h2 className="h2" style={{ marginBottom: 0 }}>If it is not right, we make it right</h2></div>
          <div className="stack" style={{ gap: 18 }}>
            <p className="j">If a hallmark test ever shows lower purity than your bill, we refund the difference in full. If a piece breaks in normal use within a year, our workshop repairs it free.</p>
            <div className="row">
              <Link className="gold btn" href="/collection/">See the collection <span className="arr">→</span></Link>
              <Link className="btn" href="/contact/" style={{ background: 'transparent', boxShadow: 'inset 0 0 0 1.5px #D9B56A', color: '#F3DFA2' }}>Talk to us</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

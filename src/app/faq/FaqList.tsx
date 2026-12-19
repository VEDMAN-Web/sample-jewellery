'use client';
import { useState } from 'react';
import { FAQS, WA_HOME } from '@/lib/data';

const TOPICS = ['All', 'Gold & purity', 'Prices', 'Orders', 'Exchange'];

export default function FaqList() {
  const [topic, setTopic] = useState('All');
  const [q, setQ] = useState('');
  const [open, setOpen] = useState<number>(0);
  const words = q.trim().toLowerCase();
  const list = FAQS.map((f, i) => ({ ...f, i })).filter((f) => (topic === 'All' || f.topic === topic) && (!words || (f.q + ' ' + f.a).toLowerCase().includes(words)));

  return (
    <>
      <div className="filters glass" style={{ justifyContent: 'center' }}>
        <label style={{ width: '100%', maxWidth: 520 }}>
          <span className="sr">Search questions</span>
          <input className="in" type="search" placeholder="Search: HUID, exchange, price…" value={q} onChange={(e) => setQ(e.target.value)} />
        </label>
        <div className="chips" role="tablist" aria-label="Topics" style={{ justifyContent: 'center' }}>
          {TOPICS.map((t) => (
            <button key={t} role="tab" aria-selected={topic === t} className={'chip' + (topic === t ? ' on' : '')} onClick={() => { setTopic(t); setOpen(-1); }}>{t}</button>
          ))}
        </div>
      </div>
      <div className="stack" style={{ gap: 12 }}>
        {list.map((f, n) => (
          <div className={'faq-item' + (open === f.i ? ' open' : '')} key={f.i} data-rv="" style={{ ['--i' as string]: n % 6 }}>
            <button className="faq-q" aria-expanded={open === f.i} onClick={() => setOpen(open === f.i ? -1 : f.i)}>
              {f.q}<span className="pm" aria-hidden="true">+</span>
            </button>
            <div className={'acc' + (open === f.i ? ' open' : '')}><div><p className="faq-a j">{f.a}</p></div></div>
          </div>
        ))}
        {list.length === 0 && <div className="empty pg">No question matches &ldquo;{q}&rdquo;. Ask us directly on WhatsApp and we will answer the same day.</div>}
      </div>
      <div className="soft-band" data-rv="" style={{ marginTop: 40, display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 18, flexWrap: 'wrap' }}>
        <div><div className="h3">Still have a question?</div><div className="muted" style={{ marginTop: 6 }}>Send it on WhatsApp. We reply the same day during store hours.</div></div>
        <a className="gold btn" href={WA_HOME} target="_blank" rel="noopener">Ask on WhatsApp <span className="arr">→</span></a>
      </div>
    </>
  );
}

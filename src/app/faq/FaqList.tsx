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
      <div style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', gap: 12, alignItems: 'center', marginBottom: 28 }}>
        <span className="eb st1">Help</span>
        <h1 className="h1 serif st2">Questions we hear often</h1>
        <label className="st3" style={{ width: '100%', maxWidth: 520 }}>
          <span className="sr">Search questions</span>
          <input className="in" type="search" placeholder="Search, e.g. HUID, exchange, price" value={q} onChange={(e) => setQ(e.target.value)} />
        </label>
      </div>
      <div className="chips" role="tablist" aria-label="Topics" style={{ justifyContent: 'center', marginBottom: 22 }}>
        {TOPICS.map((t) => (
          <button key={t} role="tab" aria-selected={topic === t} className={'chip' + (topic === t ? ' on' : '')} onClick={() => { setTopic(t); setOpen(-1); }}>{t}</button>
        ))}
      </div>
      <div className="stack" style={{ gap: 12 }}>
        {list.map((f) => (
          <div className="faq-item pg" key={f.i}>
            <button className="faq-q" aria-expanded={open === f.i} onClick={() => setOpen(open === f.i ? -1 : f.i)}>
              {f.q}<span className="pm" aria-hidden="true">+</span>
            </button>
            <div className={'acc' + (open === f.i ? ' open' : '')}><div><p className="faq-a j">{f.a}</p></div></div>
          </div>
        ))}
        {list.length === 0 && <div className="muted" style={{ textAlign: 'center', padding: 30 }}>No question matches. Ask us directly on WhatsApp.</div>}
      </div>
      <div className="soft-band" style={{ marginTop: 36, padding: 28, borderRadius: 22, display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 18, flexWrap: 'wrap' }}>
        <div><div className="serif" style={{ fontSize: 26, fontWeight: 700 }}>Still have a question?</div><div className="muted" style={{ marginTop: 4 }}>We reply on WhatsApp the same day.</div></div>
        <a className="gold btn" href={WA_HOME} target="_blank" rel="noopener">Ask on WhatsApp</a>
      </div>
    </>
  );
}

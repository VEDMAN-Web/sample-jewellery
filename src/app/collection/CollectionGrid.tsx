'use client';
import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { CATEGORIES, CAT_LABEL, Category, PRODUCTS, WA_HOME, matchesSearch } from '@/lib/data';
import { ProductCard } from '@/components/Bits';

type Sort = 'featured' | 'new' | 'light' | 'heavy';
type Cat = Category | 'all';

export default function CollectionGrid() {
  const params = useSearchParams();
  const initial = params.get('cat') as Category | null;
  const [cat, setCat] = useState<Cat>(initial && CATEGORIES.includes(initial) ? initial : 'all');
  const [q, setQ] = useState('');
  const [sort, setSort] = useState<Sort>('featured');

  // Keep the address bar in step with the chosen category, so the link can be shared.
  useEffect(() => {
    window.history.replaceState(null, '', cat === 'all' ? '/collection/' : `/collection/?cat=${cat}`);
  }, [cat]);

  const pick = (c: Cat) => {
    setCat(c);
    window.scrollTo({ top: Math.min(window.scrollY, 320), behavior: 'smooth' });
  };

  const list = useMemo(() => {
    const l = PRODUCTS.filter((p) => (cat === 'all' || p.cat === cat) && matchesSearch(p, q));
    return l.sort((a, b) =>
      sort === 'light' ? a.grams - b.grams
      : sort === 'heavy' ? b.grams - a.grams
      : sort === 'new' ? Number(b.tag === 'NEW') - Number(a.tag === 'NEW') || a.order - b.order
      : a.order - b.order);
  }, [cat, q, sort]);

  // "All" with no search or sorting shows one section per category.
  const grouped = cat === 'all' && !q.trim() && sort === 'featured';

  return (
    <>
      <div className="filters">
        <div className="chips" role="group" aria-label="Filter by category">
          {(['all', ...CATEGORIES] as Cat[]).map((c) => (
            <button key={c} className={'chip' + (cat === c ? ' on' : '')} aria-pressed={cat === c} onClick={() => pick(c)}>
              {c === 'all' ? 'All' : CAT_LABEL[c]}
            </button>
          ))}
        </div>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <label style={{ flex: '1 1 200px' }}>
            <span className="sr">Search designs</span>
            <input className="in" type="search" placeholder="Search designs" value={q} onChange={(e) => setQ(e.target.value)} style={{ width: 230 }} />
          </label>
          <label style={{ flex: '1 1 160px' }}>
            <span className="sr">Sort designs</span>
            <select className="in" value={sort} onChange={(e) => setSort(e.target.value as Sort)} style={{ width: 200 }}>
              <option value="featured">Featured</option>
              <option value="new">Newest first</option>
              <option value="light">Weight: light to heavy</option>
              <option value="heavy">Weight: heavy to light</option>
            </select>
          </label>
        </div>
      </div>
      <div className="muted" style={{ fontSize: 14, marginBottom: 16 }} aria-live="polite">
        Showing {list.length} of {PRODUCTS.length} designs{cat !== 'all' ? ` in ${CAT_LABEL[cat]}` : ''}
      </div>

      {grouped ? (
        CATEGORIES.map((c) => {
          const items = PRODUCTS.filter((p) => p.cat === c).sort((a, b) => a.order - b.order);
          return (
            <section key={c} className="cat-sec" aria-labelledby={`h-${c}`}>
              <div className="cat-sec-head">
                <div><span className="eb" style={{ fontSize: 11 }}>{items.length} designs</span><h2 className="h3 serif" id={`h-${c}`}>{CAT_LABEL[c]}</h2></div>
                <button className="btn ghost btn-sm" onClick={() => pick(c)}>View only these →</button>
              </div>
              <div className="g4">{items.map((p) => <div className="rv" key={p.id} style={{ display: 'grid' }}><ProductCard p={p} /></div>)}</div>
            </section>
          );
        })
      ) : list.length > 0 ? (
        <div className="g4" key={cat + sort}>
          {list.map((p) => <div className="pg" key={p.id} style={{ display: 'grid' }}><ProductCard p={p} /></div>)}
        </div>
      ) : (
        <div className="empty pg">
          <div className="serif" style={{ fontSize: 28, fontWeight: 700 }}>No designs match &ldquo;{q}&rdquo;</div>
          <p className="muted" style={{ margin: '10px 0 18px' }}>Try another word, or send us a photo of what you want. We can make it for you.</p>
          <div style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap' }}>
            <button className="gold btn" onClick={() => { setQ(''); setCat('all'); }}>Show all designs</button>
            <a className="btn ghost" href={WA_HOME} target="_blank" rel="noopener">Send a photo on WhatsApp</a>
          </div>
        </div>
      )}
    </>
  );
}

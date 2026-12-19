'use client';
import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { CATEGORIES, CAT_DESC, CAT_LABEL, Category, PRODUCTS, WA_HOME, matchesSearch } from '@/lib/data';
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
    const top = document.querySelector('.page-top')?.getBoundingClientRect().bottom ?? 0;
    if (top < 0) window.scrollBy({ top: top - 10, behavior: 'smooth' });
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
      <div className="filters glass">
        <div className="chips" role="group" aria-label="Filter by category">
          {(['all', ...CATEGORIES] as Cat[]).map((c) => (
            <button key={c} className={'chip' + (cat === c ? ' on' : '')} aria-pressed={cat === c} onClick={() => pick(c)}>
              {c === 'all' ? 'All' : CAT_LABEL[c]}
            </button>
          ))}
        </div>
        <div className="fctl">
          <label style={{ flex: '1 1 200px' }}>
            <span className="sr">Search designs</span>
            <input className="in" type="search" placeholder="Search: jhumka, ruby, silver…" value={q} onChange={(e) => setQ(e.target.value)} />
          </label>
          <label style={{ flex: '0 1 190px' }}>
            <span className="sr">Sort designs</span>
            <select className="in" value={sort} onChange={(e) => setSort(e.target.value as Sort)}>
              <option value="featured">Featured</option>
              <option value="new">New arrivals first</option>
              <option value="light">Weight: light to heavy</option>
              <option value="heavy">Weight: heavy to light</option>
            </select>
          </label>
        </div>
      </div>
      <div className="muted" style={{ fontSize: 14, marginBottom: 18 }} aria-live="polite">
        Showing {list.length} of {PRODUCTS.length} designs{cat !== 'all' ? ` in ${CAT_LABEL[cat]}` : ''}{q.trim() ? ` for “${q.trim()}”` : ''}
      </div>

      {grouped ? (
        CATEGORIES.map((c) => {
          const items = PRODUCTS.filter((p) => p.cat === c).sort((a, b) => a.order - b.order);
          return (
            <section key={c} id={c} className="cat-sec" aria-labelledby={`h-${c}`}>
              <div className="cat-sec-head" data-rv="">
                <div>
                  <span className="eb" style={{ fontSize: 11 }}>{items.length} designs</span>
                  <h2 className="h3" id={`h-${c}`} style={{ marginTop: 4 }}>{CAT_LABEL[c]}</h2>
                  <p className="j">{CAT_DESC[c]}</p>
                </div>
                <button className="btn ghost btn-sm" onClick={() => pick(c)}>Only {CAT_LABEL[c].toLowerCase()} <span className="arr">→</span></button>
              </div>
              <div className="g4">{items.map((p, i) => <ProductCard key={p.id} p={p} i={i} />)}</div>
            </section>
          );
        })
      ) : list.length > 0 ? (
        <>
          {cat !== 'all' && !q.trim() && <p className="lead j measure pg" style={{ marginBottom: 20 }} key={cat}>{CAT_DESC[cat]}</p>}
          <div className="g4" key={cat + sort + q}>
            {list.map((p, i) => <ProductCard key={p.id} p={p} i={i} />)}
          </div>
        </>
      ) : (
        <div className="empty pg">
          <div className="serif" style={{ fontSize: 28, fontWeight: 700 }}>Nothing matches &ldquo;{q}&rdquo; yet</div>
          <p className="muted" style={{ margin: '10px auto 18px', maxWidth: '46ch' }}>Try another word, or send us a photo of the design you have in mind. We can make it to order.</p>
          <div className="row" style={{ justifyContent: 'center' }}>
            <button className="gold btn" onClick={() => { setQ(''); setCat('all'); }}>Show all designs</button>
            <a className="btn ghost" href={WA_HOME} target="_blank" rel="noopener">Send a photo on WhatsApp</a>
          </div>
        </div>
      )}
    </>
  );
}

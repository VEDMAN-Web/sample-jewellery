import FaqList from './FaqList';

export const metadata = { title: 'Questions & answers' };

export default function Faq() {
  return (
    <>
      <section className="page-top">
        <div className="wrap" style={{ alignItems: 'center', textAlign: 'center' }}>
          <span className="eb st1">Help</span>
          <h1 className="h1 st2">Questions families ask us</h1>
          <p className="lead st3" style={{ maxWidth: '52ch' }}>Purity, prices, orders and exchange, answered in plain words. Search below or pick a topic.</p>
        </div>
      </section>
      <div className="wrap" style={{ paddingTop: 32, maxWidth: 880 }}>
        <FaqList />
      </div>
    </>
  );
}

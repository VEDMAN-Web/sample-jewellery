import FaqList from './FaqList';

export const metadata = { title: 'FAQ · Aarna Jewellers (sample site)' };

export default function Faq() {
  return (
    <div className="wrap" style={{ paddingTop: 48, paddingBottom: 72, maxWidth: 920 }}>
      <FaqList />
    </div>
  );
}

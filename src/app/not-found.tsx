import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="wrap" style={{ padding: '96px 24px', textAlign: 'center' }}>
      <h1 className="h2 serif">This page is not here</h1>
      <p className="muted" style={{ margin: '12px 0 22px' }}>It may have moved. Our designs are one tap away.</p>
      <Link className="gold btn" href="/collection/">View collection</Link>
    </div>
  );
}

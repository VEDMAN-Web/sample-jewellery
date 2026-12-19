'use client';
import { useRef, useState } from 'react';
import Pic from '@/components/Pic';

// Product photo that zooms towards the cursor on hover (desktop). Tap does nothing on phones.
export default function Zoom({ name, alt, tag }: { name: string; alt: string; tag?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);
  const move = (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse' || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    ref.current.style.setProperty('--zx', `${((e.clientX - r.left) / r.width) * 100}%`);
    ref.current.style.setProperty('--zy', `${((e.clientY - r.top) / r.height) * 100}%`);
  };
  return (
    <div ref={ref} className={'zoom' + (on ? ' on' : '')} onPointerEnter={(e) => e.pointerType === 'mouse' && setOn(true)} onPointerLeave={() => setOn(false)} onPointerMove={move}>
      <Pic name={name} alt={alt} eager sizes="(max-width: 760px) 100vw, 600px" />
      {tag && <span className="ptag glass">{tag}</span>}
    </div>
  );
}

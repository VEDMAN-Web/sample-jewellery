'use client';
import { useState } from 'react';
import { okPhone, waLink } from '@/lib/data';
import { useToast } from '@/components/Toast';
import { WaIcon } from '@/components/Icons';

export default function CallBack({ productName, waHref, code }: { productName: string; waHref: string; code: string }) {
  const toast = useToast();
  const [open, setOpen] = useState(false);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [err, setErr] = useState<{ name?: string; phone?: string }>({});
  const [done, setDone] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const er: typeof err = {};
    if (!name.trim()) er.name = 'Please enter your name';
    if (!okPhone(phone)) er.phone = 'Please enter a 10-digit mobile number';
    setErr(er);
    if (er.name || er.phone) return;
    window.open(waLink(`Call-back request (sample website)\nName: ${name.trim()}\nMobile: ${phone.trim()}\nDesign: ${productName} (${code})`), '_blank', 'noopener');
    setDone(true);
    toast('Call-back requested');
  };

  return (
    <div>
      <div className="g2" style={{ gap: 10 }}>
        <a className="btn btn-wa" href={waHref} target="_blank" rel="noopener"><WaIcon color="#fff" /> Ask today&apos;s price</a>
        <button className="btn ghost" onClick={() => setOpen(!open)} aria-expanded={open}>{open ? 'Close' : 'Request a call-back'}</button>
      </div>
      <div className={'acc' + (open ? ' open' : '')}>
        <div>
          {done ? (
            <div className="ok-box pg">Thank you, {name.trim()}. Press send in WhatsApp, and we will call you on {phone.trim()} about the {productName} within store hours.</div>
          ) : (
            <form onSubmit={submit} noValidate className="form-card glass" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(170px,1fr))', gap: 12, alignItems: 'end' }}>
              <label className="field">Your name
                <input className={'in' + (err.name ? ' bad' : '')} value={name} onChange={(e) => { setName(e.target.value); setErr({ ...err, name: undefined }); }} placeholder="Full name" autoComplete="name" />
                <span className="err">{err.name}</span>
              </label>
              <label className="field">Mobile
                <input className={'in' + (err.phone ? ' bad' : '')} type="tel" inputMode="numeric" value={phone} onChange={(e) => { setPhone(e.target.value); setErr({ ...err, phone: undefined }); }} placeholder="10-digit mobile" autoComplete="tel" />
                <span className="err">{err.phone}</span>
              </label>
              <button type="submit" className="gold btn" style={{ marginBottom: 22 }}>Call me back</button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

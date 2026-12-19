'use client';
import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { HOURS, SHOP, okPhone, waLink } from '@/lib/data';
import { useToast } from '@/components/Toast';
import { useOpenStatus } from '@/components/Bits';
import { Check } from '@/components/Icons';

export function CopyAddress() {
  const toast = useToast();
  const copy = async () => {
    try { await navigator.clipboard.writeText(SHOP.address); toast('Address copied'); }
    catch { toast('Could not copy. Please select the address.'); }
  };
  return <button className="btn ghost btn-sm" onClick={copy}>Copy address</button>;
}

export function Hours() {
  const s = useOpenStatus();
  return (
    <div className="info hours glass" style={{ overflow: 'hidden' }} data-rv="">
      <div className="eb" style={{ fontSize: 11, paddingTop: 16, paddingBottom: 4 }}>Store timings</div>
      {HOURS.map((h, i) => (
        <div key={h.day} className={s?.todayIdx === i ? 'today' : ''}>
          <span>{h.day}{s?.todayIdx === i ? ' (today)' : ''}</span><span>{h.label}</span>
        </div>
      ))}
    </div>
  );
}

const INTERESTS = ['Bridal set', 'Necklace', 'Earrings', 'Bangles', 'Rings', 'Custom design', 'Old gold exchange'];
const SLOTS = ['11:00 AM', '12:30 PM', '2:00 PM', '4:00 PM', '5:30 PM', '7:00 PM'];
const WD = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

type Errs = { name?: string; phone?: string; slot?: string };

function Done({ title, text, again }: { title: string; text: string; again: () => void }) {
  return (
    <div className="done pg">
      <span className="gold ring"><Check size={30} /></span>
      <div className="serif" style={{ fontSize: 30, fontWeight: 700 }}>{title}</div>
      <p className="j muted" style={{ margin: 0, lineHeight: 1.7, maxWidth: 380 }}>{text}</p>
      <button className="btn ghost" onClick={again}>Send another</button>
    </div>
  );
}

function validate(name: string, phone: string): Errs {
  const e: Errs = {};
  if (!name.trim()) e.name = 'Please enter your name';
  if (!okPhone(phone)) e.phone = 'Please enter a 10-digit mobile number';
  return e;
}

function NamePhone({ name, phone, setName, setPhone, err, clear }: { name: string; phone: string; setName: (v: string) => void; setPhone: (v: string) => void; err: Errs; clear: (k: keyof Errs) => void }) {
  return (
    <div className="g2" style={{ gap: 12 }}>
      <label className="field">Your name
        <input className={'in' + (err.name ? ' bad' : '')} value={name} onChange={(e) => { setName(e.target.value); clear('name'); }} placeholder="Full name" autoComplete="name" />
        <span className="err">{err.name}</span>
      </label>
      <label className="field">Mobile number
        <input className={'in' + (err.phone ? ' bad' : '')} type="tel" inputMode="numeric" value={phone} onChange={(e) => { setPhone(e.target.value); clear('phone'); }} placeholder="10-digit mobile" autoComplete="tel" />
        <span className="err">{err.phone}</span>
      </label>
    </div>
  );
}

function Enquiry() {
  const toast = useToast();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [interest, setInterest] = useState(INTERESTS[0]);
  const [mode, setMode] = useState('WhatsApp');
  const [msg, setMsg] = useState('');
  const [err, setErr] = useState<Errs>({});
  const [ref, setRef] = useState('');
  const clear = (k: keyof Errs) => setErr((e) => ({ ...e, [k]: undefined }));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const er = validate(name, phone);
    setErr(er);
    if (er.name || er.phone) return;
    const r = '#AJ-' + (1000 + Math.floor(Math.random() * 9000));
    window.open(waLink(`Enquiry ${r} (sample website)\nName: ${name.trim()}\nMobile: ${phone.trim()}\nInterested in: ${interest}\nReply by: ${mode}${msg.trim() ? `\nMessage: ${msg.trim()}` : ''}`), '_blank', 'noopener');
    setRef(r);
    toast('Enquiry sent');
  };

  if (ref) return <Done title={`Thank you, ${name.trim()}!`} text={`Your enquiry ${ref} about ${interest.toLowerCase()} is ready in WhatsApp. Press send there and we will reply on ${phone.trim()} the same day.`} again={() => { setRef(''); setName(''); setPhone(''); setMsg(''); }} />;

  return (
    <form onSubmit={submit} noValidate className="stack pg" style={{ gap: 12 }}>
      <NamePhone {...{ name, phone, setName, setPhone, err, clear }} />
      <label className="field">Interested in
        <select className="in" value={interest} onChange={(e) => setInterest(e.target.value)}>{INTERESTS.map((o) => <option key={o}>{o}</option>)}</select>
      </label>
      <fieldset style={{ border: 0, padding: 0, margin: 0 }}>
        <legend className="field" style={{ marginBottom: 8 }}>How should we reach you?</legend>
        <div className="chips">
          {['WhatsApp', 'Phone call'].map((m) => (
            <button type="button" key={m} className={'chip' + (mode === m ? ' on' : '')} aria-pressed={mode === m} onClick={() => setMode(m)}>{m}</button>
          ))}
        </div>
      </fieldset>
      <label className="field">Message (optional)
        <textarea className="in" rows={3} value={msg} onChange={(e) => setMsg(e.target.value)} placeholder="For example: bridal set for a February wedding, budget around ₹3 lakh" style={{ resize: 'none' }} />
      </label>
      <button type="submit" className="gold btn" style={{ marginTop: 4 }}>Send enquiry on WhatsApp <span className="arr">→</span></button>
      <span className="muted" style={{ fontSize: 12.5, textAlign: 'center' }}>Sending opens WhatsApp with your details filled in. Your number is used only to reply to you.</span>
    </form>
  );
}

function Visit() {
  const toast = useToast();
  const [days, setDays] = useState<{ k: number; wd: string; dd: number; mon: string; closed: boolean }[]>([]);
  const [day, setDay] = useState(-1);
  const [slot, setSlot] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [err, setErr] = useState<Errs>({});
  const [done, setDone] = useState(false);
  const clear = (k: keyof Errs) => setErr((e) => ({ ...e, [k]: undefined }));

  useEffect(() => {
    const now = new Date();
    const out = [];
    for (let k = 1; k <= 5; k++) {
      const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + k);
      out.push({ k, wd: WD[d.getDay()], dd: d.getDate(), mon: MON[d.getMonth()], closed: d.getDay() === 2 });
    }
    setDays(out);
  }, []);

  const chosen = days.find((d) => d.k === day);
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const er = validate(name, phone);
    if (!chosen || !slot) er.slot = 'Please pick a day and a time';
    setErr(er);
    if (er.name || er.phone || er.slot || !chosen) return;
    window.open(waLink(`Store visit booking (sample website)\nName: ${name.trim()}\nMobile: ${phone.trim()}\nWhen: ${chosen.wd} ${chosen.dd} ${chosen.mon}, ${slot}`), '_blank', 'noopener');
    setDone(true);
    toast('Visit booked');
  };

  if (done && chosen) return <Done title="Visit booked!" text={`${name.trim()}, your slot is ${chosen.wd} ${chosen.dd} ${chosen.mon} at ${slot}. Press send in WhatsApp to confirm it, and we will have your chosen designs ready.`} again={() => setDone(false)} />;

  return (
    <form onSubmit={submit} noValidate className="stack pg" style={{ gap: 14 }}>
      <div className="field">Pick a day</div>
      <div className="days">
        {days.map((d) => (
          <button type="button" key={d.k} className={'day' + (day === d.k ? ' on' : '')} disabled={d.closed} aria-pressed={day === d.k} aria-label={`${d.wd} ${d.dd} ${d.mon}${d.closed ? ', closed' : ''}`} onClick={() => { setDay(d.k); clear('slot'); }}>
            <small>{d.wd}</small><b>{d.dd}</b>
          </button>
        ))}
      </div>
      <div className="field">Pick a time</div>
      <div className="slots">
        {SLOTS.map((s) => <button type="button" key={s} className={'chip' + (slot === s ? ' on' : '')} aria-pressed={slot === s} onClick={() => { setSlot(s); clear('slot'); }}>{s}</button>)}
      </div>
      <span className="err">{err.slot}</span>
      <NamePhone {...{ name, phone, setName, setPhone, err, clear }} />
      <button type="submit" className="gold btn">Confirm my visit <span className="arr">→</span></button>
    </form>
  );
}

export function Forms() {
  const params = useSearchParams();
  const [tab, setTab] = useState(params.get('tab') === 'visit' ? 'visit' : 'enq');
  return (
    <div className="form-panel glass st3">
      <div className="h3" style={{ marginBottom: 6 }}>{tab === 'enq' ? 'Ask us anything' : 'Book a store visit'}</div>
      <p className="muted j" style={{ margin: '0 0 18px', fontSize: 14.5 }}>{tab === 'enq' ? 'Tell us what you are looking for. We reply on WhatsApp or call you back, as you prefer.' : 'Pick a day and time. Your chosen designs will be ready at the counter when you arrive.'}</p>
      <div className="tabs" role="tablist" aria-label="Contact options">
        <span className={'pill' + (tab === 'visit' ? ' r' : '')} aria-hidden="true" />
        <button role="tab" aria-selected={tab === 'enq'} onClick={() => setTab('enq')}>Send enquiry</button>
        <button role="tab" aria-selected={tab === 'visit'} onClick={() => setTab('visit')}>Book a visit</button>
      </div>
      {tab === 'enq' ? <Enquiry /> : <Visit />}
    </div>
  );
}

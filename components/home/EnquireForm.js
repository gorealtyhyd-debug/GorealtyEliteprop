'use client';
/* Enquiry form: submits leads to /api/enquire, which forwards them server-side to the Privyr CRM webhook.
   Used both in the home page #enquire section and inside the global EnquireModal. */
import { useEffect, useState } from 'react';
import Reveal from './Reveal';
import { pill } from './ui';

const field = 'flex flex-col gap-1.5 border-b border-[rgba(251,248,242,.22)] pt-3.5 pb-2 focus-within:border-paper';
const lab = 'text-[10px] tracking-[.26em] uppercase text-[rgba(251,248,242,.6)]';
const inp = 'bg-transparent border-0 outline-none text-paper text-[16.5px] font-light py-1 placeholder:text-[rgba(251,248,242,.38)]';
const BASE_INTEREST = ['Any premium project', 'Prestige Clairemont', 'CINQ', 'The Art', 'Villas', 'Land parcels', 'Investing from abroad (NRI)'];
const LEAD_SOURCES = ['Meta Ad', 'Google Ad', 'Organic'];
const UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'];
const ATTR_STORAGE_KEY = 'gorealty_lead_attribution';

export function detectLeadAttribution() {
  if (typeof window === 'undefined') return { lead_source: 'Organic', utm: {} };
  const params = new URLSearchParams(window.location.search);
  const utm = {};
  for (const key of UTM_KEYS) {
    const val = (params.get(key) || '').trim().slice(0, 160);
    if (val) utm[key] = val;
  }

  const utmSource = (utm.utm_source || params.get('source') || '').toLowerCase();
  const utmMedium = (utm.utm_medium || '').toLowerCase();
  const isPaidMedium = /(cpc|ppc|paid|ad|ads|sem|sponsored|display|retargeting)/.test(utmMedium);
  const isOrganicMedium = utmMedium === 'organic';

  const hasMetaClick = params.has('fbclid');
  const hasMetaUtm = /^(meta|meta_ad|meta-ad|fb|facebook|ig|instagram)$/.test(utmSource) || utmSource.includes('facebook') || utmSource.includes('instagram') || utmSource.includes('meta');
  const hasGoogleClick = params.has('gclid') || params.has('gbraid') || params.has('wbraid');
  const hasGoogleUtm = /^(google|google_ad|google-ad|adwords|gads)$/.test(utmSource) || utmSource.includes('google');

  let detected = '';
  if (utmSource === 'organic' || (isOrganicMedium && !hasMetaClick && !hasGoogleClick)) {
    detected = 'Organic';
  } else if (hasMetaClick || (hasMetaUtm && !isOrganicMedium)) {
    detected = 'Meta Ad';
  } else if (hasGoogleClick || (hasGoogleUtm && !isOrganicMedium)) {
    detected = 'Google Ad';
  } else if (document.referrer && isPaidMedium) {
    try {
      const refHost = new URL(document.referrer).hostname.toLowerCase();
      if (refHost.includes('facebook.com') || refHost.includes('instagram.com') || refHost.includes('fb.com') || refHost.includes('meta.com')) {
        detected = 'Meta Ad';
      } else if (refHost.includes('google.')) {
        detected = 'Google Ad';
      }
    } catch {
      // Ignore malformed referrer URLs
    }
  }

  const hasLandingSignal = Boolean(detected) || Object.keys(utm).length > 0;
  try {
    if (hasLandingSignal) {
      const record = { lead_source: detected || 'Organic', utm };
      sessionStorage.setItem(ATTR_STORAGE_KEY, JSON.stringify(record));
      return record;
    }
    const savedRaw = sessionStorage.getItem(ATTR_STORAGE_KEY);
    if (savedRaw) {
      const saved = JSON.parse(savedRaw);
      if (saved && LEAD_SOURCES.includes(saved.lead_source)) {
        return { lead_source: saved.lead_source, utm: saved.utm && typeof saved.utm === 'object' ? saved.utm : {} };
      }
    }
  } catch {
    if (hasLandingSignal) return { lead_source: detected || 'Organic', utm };
  }
  return { lead_source: 'Organic', utm: {} };
}

export default function EnquireForm({ defaultInterest = '', id = 'enqForm', reveal = true, onSuccess }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [interest, setInterest] = useState(defaultInterest || BASE_INTEREST[0]);
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState('idle'); // 'idle' | 'submitting' | 'sent' | 'error'
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (defaultInterest) setInterest(defaultInterest);
  }, [defaultInterest]);

  const options = defaultInterest && !BASE_INTEREST.includes(defaultInterest)
    ? [defaultInterest, ...BASE_INTEREST]
    : BASE_INTEREST;

  const send = async e => {
    e.preventDefault();
    if (status === 'submitting') return;
    setStatus('submitting');
    setErrorMsg('');

    try {
      const attribution = detectLeadAttribution();
      const res = await fetch('/api/enquire', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          phone: phone.trim(),
          email: email.trim(),
          interest,
          lead_source: attribution.lead_source,
          ...attribution.utm,
          message: message.trim(),
          page: typeof window !== 'undefined' ? window.location.pathname : '',
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setStatus('error');
        setErrorMsg(data.error || 'Could not send your enquiry. Please try again.');
        return;
      }
      setStatus('sent');
      setName('');
      setPhone('');
      setEmail('');
      setMessage('');
      if (onSuccess) onSuccess();
    } catch {
      setStatus('error');
      setErrorMsg('Network error. Please check your connection and try again.');
    }
  };

  const content = status === 'sent' ? (
    <div role="status" className="py-8 px-6 rounded-[22px] border border-[rgba(201,168,119,.35)] bg-[rgba(251,248,242,.05)]">
      <span className="block text-[10px] tracking-[.28em] uppercase text-brass-lt">Enquiry received</span>
      <h3 className="font-display font-light text-[clamp(30px,3.2vw,42px)] leading-[1.08] text-paper mt-3">
        Thank you. An advisor will <em className="italic">reach out shortly.</em>
      </h3>
      <p className="text-[14.5px] leading-[1.7] text-[rgba(251,248,242,.74)] mt-3">
        Your details have been shared with the GoRealty advisory team. We respond within working hours, or call us directly at{' '}
        <a href="tel:+919989860099" className="text-paper underline underline-offset-4">+91 99898 60099</a>.
      </p>
      <button type="button" onClick={() => setStatus('idle')}
        className="mt-6 inline-flex items-center gap-2 text-[11px] tracking-[.22em] uppercase text-brass-lt border-b border-[rgba(201,168,119,.45)] pb-1 hover:text-paper hover:border-paper transition-colors duration-300">
        Send another enquiry
      </button>
    </div>
  ) : (
    <>
      <div className={field}>
        <label htmlFor={`${id}-name`} className={lab}>Your name</label>
        <input id={`${id}-name`} name="name" required autoComplete="name" value={name} onChange={e => setName(e.target.value)} className={inp} />
      </div>
      <div className={field}>
        <label htmlFor={`${id}-phone`} className={lab}>Phone / WhatsApp</label>
        <input id={`${id}-phone`} name="phone" type="tel" required autoComplete="tel" value={phone} onChange={e => setPhone(e.target.value)} className={inp} />
      </div>
      <div className={field}>
        <label htmlFor={`${id}-email`} className={lab}>Email (optional)</label>
        <input id={`${id}-email`} name="email" type="email" autoComplete="email" value={email} onChange={e => setEmail(e.target.value)} className={inp} />
      </div>
      <div className={field}>
        <label htmlFor={`${id}-int`} className={lab}>Interested in</label>
        <select id={`${id}-int`} name="interest" value={interest} onChange={e => setInterest(e.target.value)} className={inp}>
          {options.map(t => <option key={t} value={t} className="text-ink">{t}</option>)}
        </select>
      </div>
      <div className={field}>
        <label htmlFor={`${id}-msg`} className={lab}>Message (optional)</label>
        <textarea id={`${id}-msg`} name="msg" rows={2} value={message} onChange={e => setMessage(e.target.value)} className={`${inp} resize-y min-h-[56px]`} />
      </div>
      {status === 'error' && (
        <p role="alert" className="mt-3 text-[13px] leading-[1.5] text-[#F2B8B5] bg-[rgba(242,184,181,.1)] border border-[rgba(242,184,181,.28)] rounded-xl px-3.5 py-2.5">
          {errorMsg}
        </p>
      )}
      <button type="submit" disabled={status === 'submitting'}
        className={`${pill('paper')} mt-[24px] self-start disabled:opacity-60 disabled:cursor-wait`}>
        {status === 'submitting' ? 'Sending…' : 'Enquire now'}
      </button>
      <p className="text-[12px] text-[rgba(251,248,242,.6)] mt-2.5">
        Sent directly to our advisory team — we reply within working hours.
      </p>
    </>
  );

  if (!reveal) {
    return <form id={id} onSubmit={send} className="flex flex-col gap-1">{content}</form>;
  }
  return (
    <Reveal as="form" d={1} id={id} onSubmit={send} className="flex flex-col gap-1">
      {content}
    </Reveal>
  );
}

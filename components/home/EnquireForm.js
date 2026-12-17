'use client';
/* Enquiry form: opens WhatsApp with the visitor's details filled in. */
import Reveal from './Reveal';
import { pill } from './ui';

const field = 'flex flex-col gap-1.5 border-b border-[rgba(251,248,242,.22)] pt-4 pb-2.5 focus-within:border-paper';
const lab = 'text-[10px] tracking-[.26em] uppercase text-[rgba(251,248,242,.6)]';
const inp = 'bg-transparent border-0 outline-none text-paper text-[17px] font-light py-1';
const INTEREST = ['Any premium project', 'Prestige Clairemont', 'CINQ', 'The Art', 'Villas', 'Land parcels', 'Investing from abroad (NRI)'];

export default function EnquireForm() {
  const send = e => {
    e.preventDefault(); const f = e.currentTarget;
    const msg = `Hi GoRealty, I'm ${f.name.value.trim()} (${f.phone.value.trim()}). I'm interested in: ${f.interest.value}.${f.msg.value.trim() ? ' ' + f.msg.value.trim() : ''}`;
    window.open('https://wa.me/919989860099?text=' + encodeURIComponent(msg), '_blank', 'noopener');
  };
  return (
    <Reveal as="form" d={1} id="enqForm" onSubmit={send} className="flex flex-col gap-1.5">
      <div className={field}><label htmlFor="f-name" className={lab}>Your name</label><input id="f-name" name="name" required autoComplete="name" className={inp} /></div>
      <div className={field}><label htmlFor="f-phone" className={lab}>Phone / WhatsApp</label><input id="f-phone" name="phone" type="tel" required autoComplete="tel" className={inp} /></div>
      <div className={field}><label htmlFor="f-int" className={lab}>Interested in</label>
        <select id="f-int" name="interest" className={inp}>{INTEREST.map(t => <option key={t} className="text-ink">{t}</option>)}</select></div>
      <div className={field}><label htmlFor="f-msg" className={lab}>Message (optional)</label><textarea id="f-msg" name="msg" rows={2} className={`${inp} resize-y min-h-[60px]`} /></div>
      <button type="submit" className={`${pill('paper')} mt-[26px] self-start`}>Send on WhatsApp</button>
      <p className="text-[12px] text-[rgba(251,248,242,.6)] mt-2.5">Opens WhatsApp with your details filled in — we reply within working hours.</p>
    </Reveal>
  );
}

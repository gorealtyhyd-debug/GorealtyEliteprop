'use client';
/* Price by square feet: the table of homes and the price and EMI calculator (old project.js "price and calculator").
   The home size can be chosen here or, on CINQ, together with the floor band in the overview (unit, band and setUnit come from there). */
import { useState } from 'react';
import { I, W, H2, K, NOTE, SMP, BT, BT_LINE, BT_GOLD, BT_MD, SEG, SEG_B, SEG_MD } from './ui';
import { scrollToTarget } from '@/components/SmoothScroll';

const fmt = n => n.toLocaleString('en-IN', { maximumFractionDigits: 0 });
const money = n => n >= 1e7 ? `₹${(n / 1e7).toFixed(2)} Cr` : n >= 1e5 ? `₹${(n / 1e5).toFixed(2)} L` : `₹${fmt(n)}`;
const wa = t => `https://wa.me/919989860099?text=${encodeURIComponent(t)}`;
const val = s => Math.max(0, parseFloat(String(s).replace(/,/g, '')) || 0);
const DOT = ['bg-[#E9D3A8]', 'bg-[#B8935C]', 'bg-[#8FA5C8]', 'bg-[#5F7CAB]'];

/* a labelled number with its slider (.fld) */
function Field({ id, label, pre, post, small, v, set, min, max, step, aria }) {
  const n = val(v), pct = (Math.min(max, Math.max(min, n)) - min) / (max - min) * 100;
  return (
    <div className="mt-[26px]">
      <label htmlFor={id} className="flex justify-between items-center gap-3.5 text-[14px] text-ink-mid mb-[9px]">{label}
        <span className="inline-flex items-center gap-[5px] border-b border-brass text-ink text-[18px]">{pre}
          <input id={id} inputMode={small ? 'decimal' : 'numeric'} value={v} onChange={e => set(e.target.value)} className={`${small ? 'w-[3em]' : 'w-[5.2em]'} text-right py-1 text-[18px] outline-offset-4`} />{post}
        </span>
      </label>
      <input type="range" className="pj-range" min={min} max={max} step={step} value={n} aria-label={aria} style={{ '--v': pct + '%' }} onChange={e => set(e.target.value)} />
    </div>
  );
}

const Td = ({ l, children, first }) => (
    <td data-l={l} className={`py-[22px] pr-4 ${first ? 'pl-[18px]' : 'pl-0'} border-b border-line align-middle max-[701px]:flex max-[701px]:justify-between max-[701px]:items-center max-[701px]:py-2 max-[701px]:px-0 max-[701px]:border-0 max-[701px]:before:content-[attr(data-l)] max-[701px]:before:text-[13.5px] max-[701px]:before:text-ink-mid`}>{children}</td>
);

export default function Price({ p, name, section = false, unit: unitIn, setUnit: setUnitIn, band }) {
  const [own, setOwn] = useState(0);
  const unit = unitIn ?? own, setUnit = setUnitIn || setOwn;
  const [rate, setRate] = useState(String(p.rate)), [other, setOther] = useState('0'), [reg, setReg] = useState('7.5'), [gstOn, setGst] = useState(p.gst);
  const [down, setDown] = useState('20'), [int, setInt] = useState('8.5'), [yrs, setYrs] = useState('20');

  /* the sums */
  const r0 = val(rate), u = p.units[unit], b = band || { name: '', rise: 0 }, bhk = u.bhk || '4 BHK';
  const base = u.sft * r0, floor = u.sft * b.rise, oth = val(other) * 1e5, agree = base + floor + oth, gst = gstOn ? agree * 5 / 100 : 0, regV = agree * val(reg) / 100, tot = agree + gst + regV;
  const dn = val(down) / 100, loan = tot * (1 - Math.min(1, dn)), mr = val(int) / 1200, n = val(yrs) * 12, emi = n ? (mr ? loan * mr * Math.pow(1 + mr, n) / (Math.pow(1 + mr, n) - 1) : loan / n) : 0;
  const what = [bhk, fmt(u.sft) + ' sft', b.name.toLowerCase()].filter(Boolean);
  const tm = money(tot).match(/^(.*?)(?: (Cr|L))?$/);
  const parts = [base, floor + oth, gst, regV];

  const pick = (i, go) => { setUnit(i); if (go) scrollToTarget('#calc'); };
  const B = 'font-display font-normal text-[clamp(25px,2.4vw,34px)] leading-none [font-feature-settings:"lnum"_1] whitespace-nowrap';
  const TH = 'font-normal text-[11.5px] tracking-[.16em] uppercase text-ink-mid text-left pb-3.5 pr-4 border-b border-ink';

  const body = (
    <>
      <div className="flex justify-between items-end gap-[30px] flex-wrap mb-[clamp(22px,3vw,36px)]"><h2 className={H2}>Price by <em>square feet.</em></h2><span className={SMP}>{p.label}</span></div>
      <table className="w-full border-collapse max-[701px]:block">
        <thead className="max-[701px]:hidden"><tr><th className={`${TH} pl-[18px]`}>Home</th><th className={TH}>Size</th><th className={TH}>Rate per sft</th><th className={TH}>Base price</th><th className={TH}></th></tr></thead>
        <tbody className="max-[701px]:block">{p.units.map((x, i) => (
          <tr key={i} className={`max-[701px]:block max-[701px]:px-[18px] max-[701px]:py-5 max-[701px]:border max-[701px]:rounded-[20px] max-[701px]:mb-3 max-[701px]:bg-white ${i === unit
            ? 'bg-[rgba(201,168,119,.14)] [&>td:first-child]:shadow-[inset_3px_0_0_var(--color-brass)] max-[701px]:border-brass max-[701px]:shadow-[inset_3px_0_0_var(--color-brass)] max-[701px]:[&>td:first-child]:shadow-none'
            : 'max-[701px]:border-line'}`}>
            <Td l="Home" first>{x.home}</Td>
            <Td l="Size"><b className={B}>{fmt(x.sft)} sft</b></Td>
            <Td l="Rate per sft"><b className={B}>₹{fmt(r0)}</b></Td>
            <Td l="Base price"><b className={B}>{money(x.sft * r0)}</b></Td>
            <td className="py-[22px] pr-4 border-b border-line align-middle max-[701px]:flex max-[701px]:py-2 max-[701px]:px-0 max-[701px]:border-0">
              <button type="button" onClick={() => pick(i, true)} className={`${BT} ${BT_LINE} min-h-11 px-5 text-[11px] max-[701px]:w-full max-[701px]:mt-1.5`}><I k="calc" />Calculate</button>
            </td>
          </tr>))}
        </tbody>
      </table>

      <div id="calc" className="grid grid-cols-[1.1fr_.9fr] mt-[clamp(34px,4.4vw,60px)] rounded-[30px] overflow-hidden bg-white shadow-[0_50px_90px_-70px_rgba(12,22,40,.7)] max-[1081px]:grid-cols-1 max-[701px]:rounded-[24px] max-[701px]:-mx-1.5">
        <div className="p-[clamp(26px,3.6vw,56px)]">
          <h3 className="font-display font-light text-[clamp(34px,3.6vw,50px)] leading-none [&_em]:italic">Your price, <em>worked out.</em></h3>
          {p.units.length > 1 && <div className="mt-[26px]"><div className="flex justify-between items-center text-[14px] text-ink-mid mb-[9px]">Home size</div>
            <div className={`flex bg-white/50 ${SEG}`} role="group" aria-label="Home size">{p.units.map((x, i) => <button key={i} type="button" aria-pressed={i === unit} onClick={() => pick(i)} className={`${SEG_B} ${SEG_MD} flex-1 px-2`}>{fmt(x.sft)} sft</button>)}</div></div>}
          <Field id="cRate" label="Rate per sft" pre="₹" v={rate} set={setRate} min={p.min} max={25000} step={100} aria="Rate per sft" />
          <div className="grid grid-cols-2 gap-x-[34px] max-[701px]:grid-cols-1">
            <Field id="cOther" label="Parking and other charges" pre="₹" post=" L" small v={other} set={setOther} min={0} max={50} step={0.5} aria="Other charges in lakh" />
            <Field id="cReg" label="Stamp duty and registration" post="%" small v={reg} set={setReg} min={0} max={10} step={0.1} aria="Stamp duty and registration percent" />
          </div>
          <div className="mt-[26px]"><div className="flex justify-between items-center text-[14px] text-ink-mid mb-[9px]">GST, while under construction</div>
            <div className={`flex bg-white/50 ${SEG}`} role="group" aria-label="GST">
              <button type="button" aria-pressed={gstOn} onClick={() => setGst(true)} className={`${SEG_B} ${SEG_MD} flex-1 px-2`}>Add 5%</button>
              <button type="button" aria-pressed={!gstOn} onClick={() => setGst(false)} className={`${SEG_B} ${SEG_MD} flex-1 px-2`}>Not applicable</button>
            </div></div>
          <div className="grid grid-cols-2 gap-x-[34px] max-[701px]:grid-cols-1">
            <Field id="cDown" label="Down payment" post="%" small v={down} set={setDown} min={10} max={90} step={1} aria="Down payment percent" />
            <Field id="cInt" label="Loan interest" post="%" small v={int} set={setInt} min={6} max={14} step={0.05} aria="Loan interest percent" />
          </div>
          <Field id="cYrs" label="Loan period" post="years" small v={yrs} set={setYrs} min={5} max={30} step={1} aria="Loan period in years" />
        </div>

        <div data-dark aria-live="polite" className="relative bg-ink bg-[radial-gradient(90%_70%_at_80%_0,#2C4A7A,transparent)] text-paper p-[clamp(28px,3.6vw,56px)] flex flex-col">
          <span className={`${K} text-[rgba(251,248,242,.66)]`}>{what.join(' · ')}</span>
          <div className="font-display font-light text-[clamp(54px,6.2vw,92px)] leading-none mt-2.5 mb-1 [font-feature-settings:'lnum'_1] whitespace-nowrap">{tm[1]}{tm[2] && <small className="text-[.4em] ml-[.2em]">{tm[2]}</small>}</div>
          <span className={`${NOTE} text-[rgba(251,248,242,.62)]`}>{u.sft ? `₹${fmt(tot / u.sft)} per sft, all in` : ''}</span>
          <div className="flex h-3 rounded-full overflow-hidden mt-[26px] mb-2 gap-[3px]" aria-hidden="true">
            {parts.map((v, i) => <i key={i} className={`block rounded-[3px] transition-[flex-basis] duration-500 ease-lux ${DOT[i]} ${v > 0 ? '' : 'hidden'}`} style={{ flex: `0 1 ${tot ? v / tot * 100 : 0}%` }} />)}
          </div>
          <dl>{[['Base price', base], ['Parking and other charges', floor + oth], ['GST', gst], ['Stamp duty and registration', regV]].map((d, i) => (
            <div key={d[0]} className="flex justify-between gap-4 py-3 border-b border-[rgba(251,248,242,.16)] text-[15px]">
              <dt className="flex items-center gap-[11px] text-[rgba(251,248,242,.8)]"><i className={`size-[9px] rounded-full ${DOT[i]}`} />{d[0]}</dt>
              <dd className="[font-feature-settings:'lnum'_1,'tnum'_1]">{money(d[1])}</dd>
            </div>))}
          </dl>
          <div className="flex justify-between items-end gap-4 mt-[26px]">
            <div><span className={`${K} text-[rgba(251,248,242,.66)]`}>Monthly EMI</span><br /><b className="font-display font-light text-[clamp(36px,3.6vw,50px)] leading-none [font-feature-settings:'lnum'_1]">₹{fmt(emi)}</b></div>
            <span className={`${NOTE} text-[rgba(251,248,242,.62)]`}>Loan {money(loan)}</span>
          </div>
          <a className={`${BT} ${BT_GOLD} ${BT_MD} mt-7`} target="_blank" rel="noopener"
            href={wa(`Hello GoRealty, please send me the exact price for ${name}: ${what.join(', ')}. My estimate with ₹${fmt(r0)} per sft is ${money(tot)}.`)}><I k="wa" />Get the exact price</a>
          <p className={`${NOTE} text-[rgba(251,248,242,.62)] mt-[18px]`}>An estimate only. Rate, taxes, duties and loan terms change; our team confirms the final figures.</p>
        </div>
      </div>
    </>
  );
  /* listing and brochure pages: a section of its own (.gen .pr has no top padding) */
  if (section) return <section id="price" className="pt-0 pb-(--gap)"><div className={W}>{body}</div></section>;
  return <div id="price" className="pt-[clamp(30px,4vw,56px)] pb-(--gap)">{body}</div>;
}

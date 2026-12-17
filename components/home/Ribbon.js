/* Ribbon: what clients get, running along a navy band under the hero. */
const ITEMS = ['RERA-verified projects only', 'Zero brokerage on most projects', 'NRI desk in Dubai', 'Registry-backed market data', 'One relationship manager', 'Site visits & virtual tours', 'Home-loan assistance', 'After-sales leasing & resale'];

export default function Ribbon() {
  return (
    <div data-dark aria-hidden="true" className="bg-ink text-paper overflow-hidden whitespace-nowrap py-4">
      <div className="inline-flex gap-[46px] text-[11px] tracking-[.3em] uppercase animate-[marquee_48s_linear_infinite] motion-reduce:flex-wrap motion-reduce:w-auto">
        {[...ITEMS, ...ITEMS].map((t, i) => <span key={i} className="inline-flex items-center gap-[46px] after:content-['·'] after:opacity-60">{t}</span>)}
      </div>
    </div>
  );
}

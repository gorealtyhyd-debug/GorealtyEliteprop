'use client';
/* Interactive Real Estate FAQ explorer: instant keyword search, category index, and
   accessible accordions matching GoRealty's editorial paper, ink, and brass system. */
import { useMemo, useState } from 'react';
import { openEnquireModal } from '@/components/EnquireModal';

export default function FaqHub({ categories }) {
  const [query, setQuery] = useState('');
  const [activeCat, setActiveCat] = useState('all');
  const [openIds, setOpenIds] = useState(() => {
    /* Open the first question of the first category by default for immediate reading */
    const first = categories[0]?.id ? `${categories[0].id}-1` : '';
    return first ? new Set([first]) : new Set();
  });

  const q = query.trim().toLowerCase();

  const filtered = useMemo(() => {
    return categories
      .map((cat, idx) => {
        const items = cat.items
          .map((item, j) => ({ ...item, id: `${cat.id}-${j + 1}` }))
          .filter(item => {
            if (!q) return true;
            return (
              item.q.toLowerCase().includes(q) ||
              item.a.toLowerCase().includes(q) ||
              cat.title.toLowerCase().includes(q)
            );
          });
        return { ...cat, num: String(idx + 1).padStart(2, '0'), items };
      })
      .filter(cat => (activeCat === 'all' || cat.id === activeCat) && cat.items.length > 0);
  }, [categories, activeCat, q]);

  const totalShown = useMemo(
    () => filtered.reduce((sum, cat) => sum + cat.items.length, 0),
    [filtered]
  );

  const allShownIds = useMemo(
    () => filtered.flatMap(cat => cat.items.map(item => item.id)),
    [filtered]
  );

  const allExpanded = allShownIds.length > 0 && allShownIds.every(id => openIds.has(id));

  const toggleItem = id => {
    setOpenIds(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const toggleAll = () => {
    if (allExpanded) {
      setOpenIds(new Set());
    } else {
      setOpenIds(new Set(allShownIds));
    }
  };

  const selectCategory = id => {
    setActiveCat(id);
    if (id !== 'all') {
      const firstId = `${id}-1`;
      setOpenIds(prev => {
        const next = new Set(prev);
        next.add(firstId);
        return next;
      });
    }
  };

  const resetFilters = () => {
    setQuery('');
    setActiveCat('all');
  };

  return (
    <section aria-label="Real Estate Frequently Asked Questions" className="px-gx max-w-[1560px] mx-auto pb-[clamp(72px,8vw,120px)]">
      {/* Search & Controls Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-line">
        <div className="relative flex-1 min-w-[260px] max-w-[560px]">
          <label htmlFor="faq-search" className="sr-only">Search real estate FAQs</label>
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 size-[18px] text-ink-mid"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" strokeLinecap="round" />
          </svg>
          <input
            id="faq-search"
            type="search"
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Search RERA, carpet area, GST, stamp duty, home loans, NRI, Vastu…"
            className="w-full h-[50px] pl-11 pr-10 rounded-full bg-paper-2 border border-line text-[15px] text-ink placeholder:text-ink-mid/75 focus:outline-none focus:border-ink transition-colors duration-200"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 -translate-y-1/2 size-7 rounded-full grid place-items-center text-ink-mid hover:text-ink hover:bg-sand transition-colors"
            >
              ×
            </button>
          )}
        </div>

        <div className="flex items-center gap-5 text-[13px] text-ink-mid">
          <span className="tabular-nums">
            Showing <strong className="font-medium text-ink">{totalShown}</strong> {totalShown === 1 ? 'question' : 'questions'}
          </span>
          {totalShown > 0 && (
            <button
              type="button"
              onClick={toggleAll}
              className="text-[11px] tracking-[.2em] uppercase text-ink border-b border-ink/35 pb-0.5 hover:border-ink transition-colors whitespace-nowrap shrink-0"
            >
              {allExpanded ? 'Collapse all' : 'Expand all'}
            </button>
          )}
        </div>
      </div>

      {/* Mobile / Tablet Horizontal Topic Filter */}
      <div className="hidden max-[1024px]:flex gap-2 overflow-x-auto py-5 -mx-gx px-gx border-b border-line [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <button
          type="button"
          onClick={() => selectCategory('all')}
          className={`px-4 py-2 rounded-full text-[12px] tracking-[.12em] uppercase whitespace-nowrap shrink-0 transition-colors duration-200 ${
            activeCat === 'all'
              ? 'bg-ink text-paper'
              : 'bg-paper-2 text-ink-mid border border-line hover:text-ink'
          }`}
        >
          All topics
        </button>
        {categories.map(cat => (
          <button
            key={cat.id}
            type="button"
            onClick={() => selectCategory(cat.id)}
            className={`px-4 py-2 rounded-full text-[12px] tracking-[.12em] uppercase whitespace-nowrap shrink-0 transition-colors duration-200 ${
              activeCat === cat.id
                ? 'bg-ink text-paper'
                : 'bg-paper-2 text-ink-mid border border-line hover:text-ink'
            }`}
          >
            {cat.title}
          </button>
        ))}
      </div>

      {/* Desktop 2-Column Editorial Layout */}
      <div className="grid grid-cols-[290px_1fr] max-[1024px]:grid-cols-1 gap-[clamp(32px,4.5vw,76px)] items-start mt-10 max-[1024px]:mt-7">
        {/* Sticky Category Sidebar (Desktop) */}
        <aside className="sticky top-[104px] max-[1024px]:hidden">
          <p className="text-[10.5px] tracking-[.28em] uppercase text-ink-mid mb-3">Topics</p>
          <nav aria-label="FAQ categories" className="divide-y divide-line border-t border-b border-line">
            <button
              type="button"
              onClick={() => selectCategory('all')}
              aria-current={activeCat === 'all' ? 'true' : undefined}
              className={`w-full flex items-center justify-between gap-3 py-3 text-left transition-colors duration-200 ${
                activeCat === 'all' ? 'text-ink font-medium' : 'text-ink-mid hover:text-ink'
              }`}
            >
              <span className="text-[14.5px]">All Topics</span>
              <span className="text-[12px] tabular-nums text-brass">
                {categories.reduce((sum, c) => sum + c.items.length, 0)}
              </span>
            </button>
            {categories.map((cat, idx) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => selectCategory(cat.id)}
                aria-current={activeCat === cat.id ? 'true' : undefined}
                className={`w-full flex items-center justify-between gap-3 py-3 text-left transition-colors duration-200 ${
                  activeCat === cat.id ? 'text-ink font-medium' : 'text-ink-mid hover:text-ink'
                }`}
              >
                <span className="text-[14.5px] leading-[1.3]">
                  <span className="text-[11px] tabular-nums text-ink-mid/70 mr-2">{String(idx + 1).padStart(2, '0')}.</span>
                  {cat.title}
                </span>
                <span className="text-[12px] tabular-nums text-ink-mid shrink-0">{cat.items.length}</span>
              </button>
            ))}
          </nav>

          <div className="mt-7 p-6 rounded-[22px] bg-paper-2 border border-line">
            <p className="text-[10px] tracking-[.28em] uppercase text-brass">Personal Guidance</p>
            <p className="font-display font-normal text-[25px] leading-[1.15] text-ink mt-2">
              Have a project-specific question?
            </p>
            <p className="mt-2.5 text-[13.5px] leading-[1.65] text-ink-mid">
              Speak with a GoRealty advisor in Nanakramguda for RERA checks, cost sheets, or NRI assistance.
            </p>
            <button
              type="button"
              onClick={() => openEnquireModal('Real Estate FAQ Consultation')}
              className="mt-5 w-full h-[44px] rounded-full bg-ink text-paper text-[11px] tracking-[.2em] uppercase hover:bg-ink-deep transition-colors whitespace-nowrap"
            >
              Ask an advisor
            </button>
            <a
              href="tel:+919989860099"
              className="block text-center mt-3 text-[12.5px] tracking-[.14em] text-ink-mid hover:text-ink transition-colors"
            >
              +91 99898 60099
            </a>
          </div>
        </aside>

        {/* Main FAQ Accordion Content */}
        <div className="min-w-0">
          {filtered.length === 0 ? (
            <div className="py-16 px-8 rounded-[24px] bg-paper-2 border border-line text-center">
              <p className="font-display font-light text-[32px] leading-[1.1] text-ink">
                No matching questions found.
              </p>
              <p className="mt-3 text-[15px] text-ink-mid max-w-[46ch] mx-auto">
                Try another keyword such as RERA, stamp duty, home loan, NRI, or Vastu—or ask our Hyderabad advisory team directly.
              </p>
              <div className="mt-7 flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={resetFilters}
                  className="h-[46px] px-6 rounded-full border border-ink text-ink text-[11px] tracking-[.2em] uppercase hover:bg-ink hover:text-paper transition-colors whitespace-nowrap"
                >
                  Reset search
                </button>
                <button
                  type="button"
                  onClick={() => openEnquireModal(`FAQ Query: ${query}`)}
                  className="h-[46px] px-6 rounded-full bg-ink text-paper text-[11px] tracking-[.2em] uppercase hover:bg-ink-deep transition-colors whitespace-nowrap"
                >
                  Ask GoRealty directly
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-14">
              {filtered.map(cat => (
                <section key={cat.id} id={cat.id} aria-labelledby={`cat-${cat.id}`} className="scroll-mt-[104px]">
                  <div className="flex flex-wrap items-baseline justify-between gap-3 pb-4 border-b border-ink/20">
                    <div>
                      <h2
                        id={`cat-${cat.id}`}
                        className="font-display font-normal text-[clamp(30px,3.2vw,42px)] leading-[1.08] text-ink"
                      >
                        <span className="text-brass italic mr-2.5 tabular-nums">{cat.num}.</span>
                        {cat.title}
                      </h2>
                      <p className="mt-1.5 text-[14.5px] leading-[1.6] text-ink-mid">{cat.subtitle}</p>
                    </div>
                    <span className="text-[12px] tracking-[.14em] uppercase text-ink-mid tabular-nums">
                      {cat.items.length} {cat.items.length === 1 ? 'answer' : 'answers'}
                    </span>
                  </div>

                  <div className="divide-y divide-line">
                    {cat.items.map(item => {
                      const isOpen = openIds.has(item.id) || Boolean(q);
                      return (
                        <div key={item.id} className="py-5">
                          <button
                            type="button"
                            onClick={() => toggleItem(item.id)}
                            aria-expanded={isOpen}
                            aria-controls={`ans-${item.id}`}
                            className="w-full text-left flex items-start justify-between gap-5 group focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
                          >
                            <span className="font-display font-normal text-[clamp(21px,1.9vw,26px)] leading-[1.24] text-ink group-hover:text-ink-deep transition-colors">
                              {item.q}
                            </span>
                            <span
                              aria-hidden="true"
                              className={`flex-none size-8 rounded-full border border-line grid place-items-center text-brass text-[18px] leading-none transition-[transform,background-color,color,border-color] duration-200 ${
                                isOpen ? 'rotate-45 bg-ink text-paper border-ink' : 'group-hover:border-ink/40'
                              }`}
                            >
                              +
                            </span>
                          </button>
                          {isOpen && (
                            <div id={`ans-${item.id}`} className="pt-3.5 pr-10 max-[641px]:pr-0">
                              <p className="text-[15.5px] leading-[1.8] text-ink-mid max-w-[74ch]">
                                {item.a}
                              </p>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </section>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

/* Client reviews: Google summary (score, topics, link) and the drifting row of review cards. */
import Reveal from './Reveal';
import ReviewRow from './ReviewRow';
import { G, Stars } from './google';
import { h2, label, lede, pill, sec } from './ui';

const TOPICS = [['Professional team', 9], ['Honest advice', 4], ['Home buying experience', 3], ['Project details', 2]];

export default function Reviews() {
  return (
    <section id="reviews" className={`${sec} overflow-hidden`}>
      <div className="px-gx">
        <div className="grid grid-cols-2 gap-[clamp(28px,5vw,72px)] items-end max-[821px]:grid-cols-1">
          <div>
            <Reveal className={`${label()} mb-[26px]`}>Client reviews</Reveal>
            <Reveal as="h2" d={1} className={h2}>Rated <em>4.9</em> on Google.</Reveal>
          </div>
          <Reveal as="p" d={2} className={`${lede} max-w-[46ch]`}>Rated by the home buyers, investors and NRI families we have helped across Hyderabad — in their own words.</Reveal>
        </div>
        <Reveal className="grid grid-cols-[auto_auto_1fr_auto] gap-[clamp(18px,3vw,44px)] items-center bg-white border border-line rounded-[18px] py-[22px] px-[clamp(20px,2.6vw,34px)] mt-[clamp(40px,5vw,60px)] shadow-[0_30px_60px_-50px_rgba(12,22,40,.45)] max-[1101px]:grid-cols-[auto_1fr] max-[561px]:grid-cols-1">
          {/* (the old page's header .brand rule also sized this block: 48px tall, 22px padding pulled back by -22px) */}
          <div className="flex items-center gap-3 h-12 px-[22px] -ml-[22px] border border-transparent rounded-full font-medium text-[17px] leading-[1.25]">
            <G className="size-9 flex-none" />
            <div>Google Reviews<small className="block text-[10px] tracking-[.22em] uppercase text-ink-mid font-normal mt-[3px]">GoRealty Property Hub LLP</small></div>
          </div>
          <div className="flex items-center gap-4 pl-[clamp(18px,3vw,44px)] border-l border-line max-[561px]:border-l-0 max-[561px]:pl-0">
            <b className="font-display font-light text-[68px] leading-[.8] lining-nums tabular-nums">4.9</b>
            <div><Stars label="Rated 4.9 out of 5" /><small className="block text-[12px] text-ink-mid mt-1.5">Based on 13 reviews</small></div>
          </div>
          <div aria-label="What reviewers mention most" className="flex flex-wrap gap-2 items-center max-[1101px]:col-span-full">
            <i className="not-italic text-[10px] tracking-[.22em] uppercase text-ink-soft mr-1">Often mentioned</i>
            {TOPICS.map(([t, n]) => <span key={t} className="text-[12.5px] border border-line rounded-full px-3 py-1.5 whitespace-nowrap">{t}<em className="not-italic text-ink-soft ml-[7px]">{n}</em></span>)}
          </div>
          <a href="https://share.google/R4j8nfE5tbW2IFhWs" target="_blank" rel="noopener" className={`${pill('ink', 'px-6 py-3.5')} max-[1101px]:col-span-full max-[1101px]:justify-self-start`}>Read on Google</a>
        </Reveal>
      </div>
      <ReviewRow />
    </section>
  );
}

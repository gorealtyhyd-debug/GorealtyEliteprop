/* Enquire: contact details and the WhatsApp enquiry form, on a navy band. */
import Reveal from './Reveal';
import EnquireForm from './EnquireForm';
import { h2, label, sec } from './ui';

const ROW = 'grid grid-cols-[140px_1fr] gap-4 py-4 border-b border-[rgba(251,248,242,.22)] text-[15px] max-[901px]:grid-cols-[110px_1fr]';
const DT = 'text-[10px] tracking-[.26em] uppercase text-[rgba(251,248,242,.6)] pt-1';
const A = 'hover:underline hover:underline-offset-4';

export default function Enquire() {
  return (
    <section id="enquire" data-dark className={`${sec} px-gx bg-ink text-paper`}>
      <div className="grid grid-cols-[1.1fr_1fr] gap-[clamp(36px,6vw,96px)] max-[901px]:grid-cols-1">
        <div>
          <Reveal className={label('text-[rgba(251,248,242,.75)]')}>Enquire</Reveal>
          <Reveal as="h2" d={1} className={`${h2} text-paper mt-[26px]`}>Let’s find your<br /><em>perfect</em> property.</Reveal>
          <Reveal as="dl" d={2} className="mt-10 border-t border-[rgba(251,248,242,.22)]">
            <div className={ROW}><dt className={DT}>Head office</dt><dd><a className={A} href="tel:+919989860099">+91 99898 60099</a> · <a className={A} href="tel:+919440912347">+91 94409 12347</a></dd></div>
            <div className={ROW}><dt className={DT}>Email</dt><dd><a className={A} href="mailto:contact@gorealtyprophub.com">contact@gorealtyprophub.com</a></dd></div>
            <div className={ROW}><dt className={DT}>Visit</dt><dd>408, AVK Sri Harsha Icon, Nanakramguda, Hyderabad 500032</dd></div>
            <div className={ROW}><dt className={DT}>Hours</dt><dd>Mon – Sat, 10 am – 7 pm · Sunday by appointment</dd></div>
          </Reveal>
        </div>
        <EnquireForm />
      </div>
    </section>
  );
}

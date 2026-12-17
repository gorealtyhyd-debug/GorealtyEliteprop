/* Project walkthrough (old .wk): a picture of the home with the walkthrough controls on it.
   Everything inside .wk-s is run by the vanilla engine in public/assets/js/walk.js (styles in app/styles/project.css):
   nothing heavy (three.js, the home, the light map) is downloaded until the visitor presses a control. */
import { W, H2, K, NOTE } from './ui';
import WalkBoot from './WalkBoot';

/* icons inside the walkthrough are styled by project.css (the engine's own markup lives there too) */
const P = { play: 'M8 5l11 7-11 7z', plus: 'M12 5v14M5 12h14', minus: 'M5 12h14', full: 'M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5', up: 'M12 20V5M6 11l6-6 6 6', down: 'M12 4v15M6 13l6 6 6-6' };
const Ic = ({ k }) => <svg className="i" viewBox="0 0 24 24" aria-hidden="true"><path d={P[k]} /></svg>;

export default function Walk({ walk, project }) {
  const cfg = walk.cfg, start = (cfg.stops[cfg.start] || {}).name || '';
  const poster = walk.poster ? { backgroundImage: `url(${walk.poster.url})`, ...(walk.poster.contain ? { backgroundSize: 'contain', backgroundColor: '#e9e3d8' } : {}) } : undefined;
  return (
    <section id="walk" data-dark className="bg-ink-deep text-paper py-(--gap)">
      <div className={W}>
        <div className="flex justify-between items-end gap-x-[60px] gap-y-6 flex-wrap mb-[34px]">
          <div><span className={`${K} text-brass-lt`}>Project walkthrough</span><h2 className={`${H2} mt-3`}>Walk through <em>the home.</em></h2></div>
          <p className="max-w-[44ch] text-[rgba(251,248,242,.72)]">You do the walking. Hold to move forward, slide left or right to turn, and let go to stop.</p>
        </div>
        <div className="wk-s" aria-label={walk.aria}>
          <div className="wk-w" style={poster} />
          <div className="wk-nm"><b>{start}</b></div>
          <div className="wk-tl">
            <button type="button" className="wk-play" aria-pressed="false"><Ic k="play" /><span>Guided tour</span></button>
            <button type="button" className="zm" data-zoom=".88" aria-label="Zoom in"><Ic k="plus" /></button>
            <button type="button" className="zm" data-zoom="1.136" aria-label="Zoom out"><Ic k="minus" /></button>
            <button type="button" data-full aria-label="Full screen"><Ic k="full" /></button>
          </div>
          <div className="wk-map" aria-label="Floor plan" />
          <div className="wk-ch" role="group" aria-label="Rooms" />
          <div className="wk-go">
            <button type="button" data-walk="1" aria-label="Hold to walk forward"><Ic k="up" /><span>Hold to walk</span></button>
            <button type="button" data-walk="-1" aria-label="Hold to walk back"><Ic k="down" /></button>
          </div>
          <div className="wk-hint">Hold to walk, slide left or right to turn.<span> Or use the arrow keys.</span></div>
          <button type="button" className="wk-st"><span className="rd"><Ic k="play" /></span><b>Walk through the home</b><em aria-live="polite" /></button>
        </div>
        <p className={`${NOTE} text-[rgba(251,248,242,.6)] mt-[18px]`}>{walk.note}</p>
      </div>
      <WalkBoot project={{ ...project, walk: cfg }} scripts={walk.scripts} />
    </section>
  );
}

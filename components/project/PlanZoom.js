'use client';
/* The enlarged floor plan (old dialog.pz): a full-screen dialog that scrolls in both directions. open({ img } | { svg }) */
import { forwardRef, useImperativeHandle, useRef, useState } from 'react';

const PlanZoom = forwardRef(function PlanZoom(_, ref) {
  const dlg = useRef(null), box = useRef(null), [what, setWhat] = useState(null);
  useImperativeHandle(ref, () => ({
    open(w) {
      setWhat(w); const d = dlg.current; if (!d || !d.showModal) return;
      d.showModal();
      requestAnimationFrame(() => { const b = box.current; b.scrollLeft = (b.scrollWidth - b.clientWidth) / 2; b.scrollTop = (b.scrollHeight - b.clientHeight) / 2; });
    },
  }));
  return (
    <dialog ref={dlg} aria-label="Floor plan" className="pz border-0 p-0 m-0 w-screen h-dvh max-w-none max-h-none bg-white text-ink">
      <div ref={box} className="pz-in w-full h-full overflow-auto overscroll-contain flex" data-lenis-prevent>
        {what && (what.img ? <img src={what.img} alt={what.alt || ''} /> : <div dangerouslySetInnerHTML={{ __html: what.svg }} />)}
      </div>
      <button type="button" aria-label="Close" onClick={() => dlg.current.close()} className="fixed right-4 top-4 size-[52px] rounded-full bg-ink text-paper text-[28px] leading-none">×</button>
    </dialog>
  );
});
export default PlanZoom;

'use client';

import { useEffect, useRef, useState } from 'react';
import { STARTUPS_LIST, type Startup } from '@/data/recap';

function Card({ s, eager, onOpen }: { s: Startup; eager: boolean; onOpen: (s: Startup) => void }) {
  const cover = s.photos[0];
  const img = <img src={cover.src} alt={cover.alt} width={1200} height={800} loading={eager ? 'eager' : 'lazy'} />;
  return (
    <article>
      {s.photos.length > 1 ? (
        <button type="button" className="demo-photo" onClick={() => onOpen(s)} aria-label={`More photos of ${s.name}`}>
          {img}
          <span aria-hidden="true">{s.photos.length} photos</span>
        </button>
      ) : <div className="demo-photo">{img}</div>}
      <h2>{s.name}</h2>
      {s.founders && <p className="who">{s.founders}</p>}
      <p>
        {s.line}
        {s.link && <> <a href={s.link.url} target="_blank" rel="noopener noreferrer">{s.link.label}</a></>}
      </p>
    </article>
  );
}

/** One startup's photos, in a dialog. Left and right keys move, Escape closes. */
function Lightbox({ s, onClose }: { s: Startup | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [i, setI] = useState(0);
  useEffect(() => {
    const dlg = ref.current;
    if (!dlg) return;
    if (s && !dlg.open) { setI(0); dlg.showModal(); }
    if (!s && dlg.open) dlg.close();
  }, [s]);
  const count = s?.photos.length ?? 0;
  const go = (step: number) => setI((v) => (v + step + count) % count);
  const p = s?.photos[i];
  return (
    <dialog
      ref={ref}
      className="lightbox"
      aria-label={s ? `Photos of ${s.name}` : 'Photos'}
      onClose={onClose}
      onClick={(e) => { if (e.target === ref.current) onClose(); }}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') { e.preventDefault(); e.stopPropagation(); go(1); }
        if (e.key === 'ArrowLeft') { e.preventDefault(); e.stopPropagation(); go(-1); }
      }}
    >
      {s && p && (
        <div>
          <img src={p.src} alt={p.alt} width={1200} height={800} />
          <div className="lightbox-bar">
            <button type="button" onClick={() => go(-1)} aria-label="Previous photo">&larr;</button>
            <span aria-live="polite">{s.name} &middot; {i + 1} / {count}</span>
            <button type="button" onClick={() => go(1)} aria-label="Next photo">&rarr;</button>
            <button type="button" onClick={onClose}>Close</button>
          </div>
        </div>
      )}
    </dialog>
  );
}

/** The 12 startups, in the order set in the data file. */
export function DemoDay() {
  const [open, setOpen] = useState<Startup | null>(null);
  return (
    <>
      <div className="demos">
        {STARTUPS_LIST.map((s, i) => (<Card s={s} eager={i < 3} key={s.slug} onOpen={setOpen} />))}
      </div>
      <Lightbox s={open} onClose={() => setOpen(null)} />
    </>
  );
}

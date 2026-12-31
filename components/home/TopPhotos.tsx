'use client';

import { useEffect, useRef, useState } from 'react';
import s from './Home.module.css';

/** To swap a photo, replace name.webp (1600 wide) and name-sm.webp (900 wide), both 5:4, in public/opt/nov14/home. */
const DIR = '/opt/nov14/home/';
const PHOTOS = ['top-1', 'top-2', 'top-3'];
const HOLD = 6500;

/**
 * The slideshow at the top of the home page. One photo sinks into the page's brown, then the next
 * comes up out of it, so two faces never blur together. The fades are in Home.module.css.
 * Photos 2 and 3 load after the page does. Reduced motion or no script: photo 1, still.
 */
export function TopPhotos() {
  const box = useRef<HTMLDivElement>(null);
  const left = useRef(HOLD);
  const [turn, setTurn] = useState({ now: 0, last: -1 });
  const [ready, setReady] = useState(false);
  const [paused, setPaused] = useState(false);
  const [away, setAway] = useState(false);
  const still = paused || away;

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const start = () => setReady(true);
    const look = () => setAway(document.hidden);
    look();
    if (document.readyState === 'complete') start();
    else addEventListener('load', start);
    document.addEventListener('visibilitychange', look);
    return () => {
      removeEventListener('load', start);
      document.removeEventListener('visibilitychange', look);
    };
  }, []);

  // Counts down the photo that is up. A pause keeps the time it had left.
  useEffect(() => {
    if (!ready || still) return;
    const since = performance.now();
    let live = true;
    let moved = false;
    const timer = setTimeout(async () => {
      const next = (turn.now + 1) % PHOTOS.length;
      await box.current?.querySelectorAll('img')[next].decode().catch(() => {});
      if (!live) return;
      moved = true;
      left.current = HOLD;
      setTurn({ now: next, last: turn.now });
    }, left.current);
    return () => {
      live = false;
      clearTimeout(timer);
      if (!moved) left.current = Math.max(800, left.current - (performance.now() - since));
    };
  }, [ready, still, turn]);

  return (
    <div className={`${s.photos} ${still ? s.paused : ''}`} ref={box}>
      {PHOTOS.map((name, i) => (
        <img
          key={name}
          className={i === turn.now ? s.on : i === turn.last ? s.leaving : undefined}
          src={i === 0 || ready ? `${DIR}${name}.webp` : undefined}
          srcSet={i === 0 || ready ? `${DIR}${name}-sm.webp 900w, ${DIR}${name}.webp 1600w` : undefined}
          sizes="(min-width: 1000px) 72vw, 130vw"
          width={1600}
          height={1280}
          fetchPriority={i === 0 ? 'high' : 'low'}
          alt={i === 0 ? 'Two people laughing at a table' : ''}
        />
      ))}
      <button className={s.pause} type="button" onClick={() => setPaused(!paused)} aria-label={paused ? 'Play photos' : 'Pause photos'}>
        <svg viewBox="0 0 14 16" aria-hidden="true">
          <path d={paused ? 'M2 0v16l12-8z' : 'M1 0h4v16H1zM9 0h4v16H9z'} />
        </svg>
      </button>
    </div>
  );
}

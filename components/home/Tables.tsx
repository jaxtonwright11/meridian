'use client';

import { useEffect, useRef } from 'react';
import s from './Home.module.css';

const SEATS = 8;
const RING = 37;
const TABLES = [[70, 74], [236, 58], [400, 86], [104, 232], [268, 214], [430, 246]];
const seat = (t: number, i: number) => {
  const a = (i / SEATS) * Math.PI * 2 + t * 0.5;
  return [Math.round((TABLES[t][0] + Math.cos(a) * RING) * 10) / 10, Math.round((TABLES[t][1] + Math.sin(a) * RING) * 10) / 10];
};
// The first person starts at the first table; the second is at the last one, beside an empty seat.
const FROM = [0, 4];
const TO = [5, 4];
const OTHER = [5, 5];
const is = (a: number[], t: number, i: number) => a[0] === t && a[1] === i;

/** People at tables. Two of them start far apart and end up side by side, once. */
export function Tables() {
  const ref = useRef<SVGSVGElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { el.classList.add(s.go); io.disconnect(); }
    }, { threshold: 0.7 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const [x0, y0] = seat(FROM[0], FROM[1]);
  const [x1, y1] = seat(TO[0], TO[1]);
  const [x2, y2] = seat(OTHER[0], OTHER[1]);
  return (
    <svg ref={ref} className={s.tables} viewBox="20 8 460 290" aria-hidden="true">
      <g fill="#F5EFE3">
        {TABLES.map(([x, y]) => <circle key={x} cx={x} cy={y} r={26} />)}
      </g>
      <g fill="#2B1C0F">
        {TABLES.map((_, t) => Array.from({ length: SEATS }, (__, i) => {
          if (is(FROM, t, i) || is(TO, t, i) || is(OTHER, t, i)) return null;
          const [x, y] = seat(t, i);
          return <circle key={`${t}-${i}`} cx={x} cy={y} r={6} />;
        }))}
      </g>
      <g fill="#C7901E">
        <circle cx={x2} cy={y2} r={8} />
        <circle className={s.mover} cx={x1} cy={y1} r={8} style={{ '--dx': `${x0 - x1}px`, '--dy': `${y0 - y1}px` } as React.CSSProperties} />
      </g>
    </svg>
  );
}

'use client';

import { useState } from 'react';
import { TABLES } from '@/data/tables';
import s from './Home.module.css';

/**
 * Pick one of four sample requests and see who that person would sit with.
 * Wide screens: place cards on a round table. Phones: the same cards in a list.
 */
export function TableDemo() {
  const [i, setI] = useState(0);
  const t = TABLES[i];
  // Seats around the table, clockwise from the top left.
  const cards = [
    { ...t.you, kind: 'you' as const },
    { ...t.others[0], kind: 'other' as const },
    { ...t.others[1], kind: 'other' as const },
    { field: 'Executive', ask: t.guest, kind: 'guest' as const },
    { ...t.others[2], kind: 'other' as const },
    { ...t.others[3], kind: 'other' as const },
  ];

  return (
    <div className={s.demo}>
      <div className={s.pickerWrap}>
      <p className={s.pickerHead} id="pick-h">Four sample requests. Each one makes a different table.</p>
      <div className={s.picker} role="group" aria-labelledby="pick-h">
        {TABLES.map((x, n) => (
          <button key={x.id} type="button" className={s.pick} aria-pressed={n === i} onClick={() => setI(n)}>
            <span className={s.pickField}>{x.you.field}</span>
            <span className={s.pickAsk}>{x.you.ask}</span>
            <span className={s.pickGo} aria-hidden="true">{n === i ? 'Seated' : 'See the table'}</span>
          </button>
        ))}
      </div>
      </div>
      <div className={s.tableWrap} aria-live="polite">
        <div className={s.table}>
          <p className={s.why} key={`why-${t.id}`}>{t.why}</p>
          <ul className={s.seats}>
            {cards.map((c, n) => (
              <li key={`${t.id}-${n}`} className={`${s.seat} ${s[c.kind]}`} style={{ ['--n' as string]: n }}>
                <span className={s.seatField}>{c.field}</span>
                <span className={s.seatAsk}>{c.ask}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

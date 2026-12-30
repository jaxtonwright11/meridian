'use client';

import { useState } from 'react';
import { FIELDS, TABLES, type FieldLetter } from '@/data/tables';
import s from './Home.module.css';

function Letter({ l, executive = false }: { l: FieldLetter; executive?: boolean }) {
  return (
    <span className={executive ? `${s.letter} ${s.gold}` : s.letter} style={{ background: FIELDS[l].color }} aria-hidden="true">{l}</span>
  );
}

/** A seat at the table: the letter and the field it stands for. */
function SeatTile({ l, executive = false }: { l: FieldLetter; executive?: boolean }) {
  return (
    <span className={executive ? `${s.seat} ${s.gold}` : s.seat} style={{ background: FIELDS[l].color }}>
      <b>{l}</b>{FIELDS[l].name}
    </span>
  );
}

/** One request at a time, in the largest type on the page, and the table it would land at. */
export function RequestTable() {
  const [i, setI] = useState(0);
  const t = TABLES[i];
  return (
    <section className={s.request} id="how" aria-labelledby="how-h" style={{ background: FIELDS[t.you.letter].color }}>
      <div className={s.wrap}>
        <h2 className="sr-only" id="how-h">How a table gets made</h2>
        <div className={s.pick} role="group" aria-label="Sample requests">
          {TABLES.map((x, n) => (
            <button key={x.you.ask} type="button" aria-pressed={n === i} onClick={() => setI(n)} aria-label={`${FIELDS[x.you.letter].name}. ${x.you.who}: ${x.you.ask}`}>
              <b>{x.you.letter}</b><span>{FIELDS[x.you.letter].name}</span>
            </button>
          ))}
        </div>
        <div className={s.requestRow}>
          <div className={s.askBox} aria-live="polite">
            <p className={s.ask}>“{t.you.ask}”</p>
            <p className={s.askWho}>{t.you.who}</p>
          </div>
          <div className={s.tableBox}>
            <div className={s.tableHead}>
              <h3>At this table</h3>
              <div className={s.round} aria-hidden="true">
                <SeatTile l={t.executive.letter} executive />
                <SeatTile l={t.others[0].letter} />
                <SeatTile l={t.you.letter} />
                <SeatTile l={t.others[1].letter} />
              </div>
            </div>
            <ul>
              <li><Letter l={t.executive.letter} executive /><p><span className={s.seatKind}>Executive</span><span className={s.field}>{FIELDS[t.executive.letter].name}</span><strong>{t.executive.who}</strong></p></li>
              {t.others.map((o) => (
                <li key={o.ask}><Letter l={o.letter} /><p><span className={s.field}>{FIELDS[o.letter].name}</span><strong>{o.who}</strong>“{o.ask}”</p></li>
              ))}
            </ul>
          </div>
        </div>
        <p className={s.rule}>Every student brings one request. The request picks the table.</p>
        <p className={s.note}>The requests here are made up. The executives’ jobs are real, from November 14.</p>
      </div>
    </section>
  );
}

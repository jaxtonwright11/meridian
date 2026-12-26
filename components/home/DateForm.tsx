'use client';

import { useState, FormEvent } from 'react';
import { REGISTER_ENDPOINT } from '@/config';
import { EMAIL } from '@/data/recap';
import s from './Home.module.css';

/** Asks for a name, an email and, if they have one, their request. Goes to the same inbox as the contact form. */
export function DateForm() {
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState('sending');
    try {
      const res = await fetch(REGISTER_ENDPOINT, {
        method: 'POST', body: new FormData(e.currentTarget), headers: { Accept: 'application/json' },
      });
      setState(res.ok ? 'sent' : 'error');
    } catch {
      setState('error');
    }
  }

  if (state === 'sent') return <p className={s.sent} role="status">You’re on the list.</p>;

  return (
    <form className={s.form} onSubmit={onSubmit}>
      <input type="hidden" name="_subject" value="Next Meridian: put me on the list" />
      <input type="hidden" name="form" value="next-date" />
      <div className={s.field}>
        <label htmlFor="d-name">Name</label>
        <input id="d-name" name="name" required autoComplete="name" />
      </div>
      <div className={s.field}>
        <label htmlFor="d-email">Email</label>
        <input id="d-email" name="email" type="email" required autoComplete="email" />
      </div>
      <div className={`${s.field} ${s.fieldWide}`}>
        <label htmlFor="d-school">School and what you study (optional)</label>
        <input id="d-school" name="school" maxLength={120} />
      </div>
      <div className={`${s.field} ${s.fieldWide}`}>
        <label htmlFor="d-ask">One thing you would ask an executive (optional)</label>
        <input id="d-ask" name="request" maxLength={200} />
      </div>
      <label className={s.check}>
        <input type="checkbox" name="adult" value="yes" required />
        <span>I’m 18 or older</span>
      </label>
      <button className={s.btnLight} type="submit" disabled={state === 'sending'}>
        {state === 'sending' ? 'Sending' : 'Put me on the list'}
      </button>
      {state === 'error' && (
        <p role="alert" className={s.formError}>That did not send. <a href={`mailto:${EMAIL}`}>{EMAIL}</a> works too.</p>
      )}
    </form>
  );
}

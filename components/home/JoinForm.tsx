'use client';

import { useState, FormEvent } from 'react';
import { REGISTER_ENDPOINT } from '@/config';
import { EMAIL } from '@/data/recap';
import s from './Home.module.css';

/** Goes to the same inbox as the contact form. Never asks people to pick a category (Jax, Nov 22). */
export function JoinForm() {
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

  if (state === 'sent') return <p className={s.sent} role="status">You’re in.</p>;

  return (
    <form className={s.form} onSubmit={onSubmit}>
      <input type="hidden" name="_subject" value="Join Meridian" />
      <label htmlFor="j-name">Name</label>
      <input id="j-name" name="name" required autoComplete="name" />
      <label htmlFor="j-email">Email</label>
      <input id="j-email" name="email" type="email" required autoComplete="email" />
      <label htmlFor="j-org">School or company (optional)</label>
      <input id="j-org" name="organization" autoComplete="organization" maxLength={120} />
      <label htmlFor="j-ask">One thing you want help with (optional)</label>
      <textarea id="j-ask" name="request" rows={2} maxLength={300} />
      <label className={s.check}>
        <input type="checkbox" name="adult" value="yes" required />
        <span>I’m 18 or older</span>
      </label>
      {state === 'error' && (
        <p role="alert" className={s.formError}>That did not send. <a href={`mailto:${EMAIL}`}>{EMAIL}</a> works too.</p>
      )}
      <button className={s.btnLight} type="submit" disabled={state === 'sending'}>
        {state === 'sending' ? 'Sending' : 'Join Meridian'}
      </button>
    </form>
  );
}

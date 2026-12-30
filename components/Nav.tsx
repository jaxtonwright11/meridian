'use client';

import { usePathname } from 'next/navigation';
import { SITE_NAME } from '@/config';
import { JoinButton } from './JoinButton';

const items = [
  ['How it works', '/#how'],
  ['Our launch', '/conference/'],
  ['Team', '/team/'],
];

/** Header on every page. Phones: wordmark and button, then the three links under them. */
export function Nav() {
  const path = (usePathname() || '/').replace(/\/?$/, '/');
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header className="head dark">
        <div className="wrap head-in">
          <a className="logo" href="/" aria-label={`${SITE_NAME} home`}>{SITE_NAME}<span className="dot">.</span></a>
          <nav aria-label="Main">
            {items.map(([label, href]) => (
              <a key={href} href={href} aria-current={path === href ? 'page' : undefined}>{label}</a>
            ))}
          </nav>
          <JoinButton />
        </div>
      </header>
    </>
  );
}

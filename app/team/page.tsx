import type { Metadata } from 'next';
import { pageMeta } from '@/lib/meta';
import { Nav } from '@/components/Nav';
import { Footer } from '@/components/Footer';
import { TEAM_PHOTO } from '@/data/recap';
import { founder, team, detailLines } from '@/data/team';

export const metadata: Metadata = pageMeta(
  'Team',
  'The team behind Meridian.',
  '/team/',
);

export default function TeamPage() {
  return (
    <>
      <Nav />
      <main id="main">
        <section className="band top">
          <div className="wrap">
            <h1>The team behind Meridian.</h1>
            <img className="round group" src={TEAM_PHOTO.src} alt={TEAM_PHOTO.alt} width={1320} height={950} />
          </div>
        </section>
        <section className="band sand" aria-label="Team members">
          <ul className="wrap team">
            {[founder, ...team].map((m) => (
              <li key={m.slug}>
                <img className="round" src={m.photo} alt={m.name} width={640} height={640} loading="lazy" />
                <h2>
                  {m.linkedin ? <a href={m.linkedin} target="_blank" rel="noopener noreferrer" aria-label={`${m.name} on LinkedIn`}>{m.name}</a> : m.name}
                </h2>
                <p className="role">{m.role}</p>
                {detailLines(m).length > 0 && <p>{detailLines(m).join(' · ')}</p>}
              </li>
            ))}
          </ul>
        </section>
      </main>
      <Footer />
    </>
  );
}

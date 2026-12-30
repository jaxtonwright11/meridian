import type { Metadata } from 'next';
import { pageMeta } from '@/lib/meta';
import { Nav } from '@/components/Nav';
import { Footer } from '@/components/Footer';
import { DemoDay } from '@/components/site/DemoDay';
import { PhotoCredit } from '@/components/site/recap';
import { CONFERENCE_DATE, CONTACT, STARTUPS } from '@/data/recap';

export const metadata: Metadata = pageMeta(
  'Demo Day',
  `${STARTUPS} student startups pitched at Demo Day at the conference Meridian launched with, ${CONFERENCE_DATE}, at UCLA.`,
  '/demo-day/',
);

export default function DemoDayPage() {
  return (
    <>
      <Nav />
      <main id="main">
        <section className="band top">
          <div className="wrap">
            <h1>Demo Day.</h1>
            <p className="when">{CONFERENCE_DATE} · UCLA</p>
            <p className="lead">{STARTUPS} student startups pitched to a room of executives and students at the conference Meridian launched with.</p>
          </div>
        </section>
        <section className="band sand" aria-label="The startups">
          <div className="wrap">
            <DemoDay />
            <p className="lead after">Have a question for one of these startups? <a href={CONTACT}>Write to us.</a></p>
            <PhotoCredit />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

import type { Metadata } from 'next';
import { pageMeta } from '@/lib/meta';
import { Nav } from '@/components/Nav';
import { Footer } from '@/components/Footer';
import { Gallery } from '@/components/site/recap';
import { CONFERENCE_DATE, STUDENTS, EXECUTIVES, STARTUPS, ROOM_PHOTO } from '@/data/recap';

export const metadata: Metadata = pageMeta(
  'Our launch',
  `Meridian launched with a conference at UCLA, in collaboration with USC, on ${CONFERENCE_DATE}: ${STUDENTS} students and ${EXECUTIVES} executives.`,
  '/conference/',
);

export default function ConferencePage() {
  return (
    <>
      <Nav />
      <main id="main">
        <section className="band top">
          <div className="wrap">
            <h1>Our launch.</h1>
            <p className="when">{CONFERENCE_DATE}</p>
            <p className="lead">
              Meridian launched with a conference at UCLA, in collaboration with USC. {STUDENTS} students
              and {EXECUTIVES} executives took part. Executives got to know students, for who they are and not their resumes,
              and {STARTUPS} student startups pitched at Demo Day.
            </p>
            <p className="links">
              <a href="/#executives">See the executives</a>
              <a href="/demo-day/">See all {STARTUPS} startups</a>
            </p>
          </div>
        </section>
        <picture>
          <source media="(max-width: 700px)" srcSet={ROOM_PHOTO.small} />
          <img className="banner" src={ROOM_PHOTO.src} alt={ROOM_PHOTO.alt} width={1800} height={1200} />
        </picture>
        <section className="band sand" aria-labelledby="photos-h">
          <div className="wrap">
            <h2 id="photos-h">The day</h2>
            <p className="lead">Dr. Bob Dodge spoke to the full room. Then the executives got to know students.</p>
            <Gallery />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

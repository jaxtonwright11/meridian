import type { Metadata } from 'next';
import { pageMeta } from '@/lib/meta';
import { Nav } from '@/components/Nav';
import { Footer } from '@/components/Footer';
import { EMAIL, INSTAGRAM, LINKEDIN, FOUNDER_LINKEDIN } from '@/data/recap';

export const metadata: Metadata = pageMeta(
  'Contact',
  'How to reach Meridian.',
  '/contact/',
);

export default function ContactPage() {
  return (
    <>
      <Nav />
      <main id="main">
        <section className="band top">
          <div className="wrap">
            <h1>Contact us.</h1>
            <p className="lead">Hosting an event, writing a story, or just have a question? Write to us.</p>
            <p className="lead"><a href={`mailto:${EMAIL}`}><strong>{EMAIL}</strong></a></p>
            <p className="links">
              <a href={INSTAGRAM.url} target="_blank" rel="noopener noreferrer">Instagram {INSTAGRAM.handle}</a>
              <a href={LINKEDIN.url} target="_blank" rel="noopener noreferrer">{LINKEDIN.label}</a>
              <a href={FOUNDER_LINKEDIN.url} target="_blank" rel="noopener noreferrer">{FOUNDER_LINKEDIN.label}</a>
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

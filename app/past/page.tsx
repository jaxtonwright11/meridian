import type { Metadata } from 'next';
import { pageMeta } from '@/lib/meta';
import { Nav } from '@/components/Nav';
import { Footer } from '@/components/Footer';
import { principals } from '@/data/principals';

export const metadata: Metadata = pageMeta(
  'Before Meridian',
  'A December 2025 event Jaxton Wright organized before founding Meridian.',
  '/past/',
);

// Not linked from the site's menus. Never name the December 2025 event or the
// organizations tied to it (Jax, Nov 21). The numbers are the ones already on the site.
export default function BeforeMeridianPage() {
  return (
    <>
      <Nav />
      <main id="main">
        <section className="band top">
          <div className="wrap">
            <h1>Before Meridian.</h1>
            <p className="lead">
              A December 2025 event Jaxton organized before founding Meridian, where 150 students met
              executives from Netflix, OpenAI and Chase Bank.
            </p>
            <div className="pair">
              <img className="round" src="/opt/before-panel.webp" alt="A panel of five speakers with Jaxton Wright moderating, December 2025" width={1200} height={547} loading="lazy" />
              <img className="round" src="/opt/img_1728.webp" alt="A speaker with a microphone addressing the room, December 2025" width={1178} height={720} loading="lazy" />
            </div>
            <blockquote className="quote">
              <p>
                &ldquo;I had an amazing time speaking on my experience and being able to hear the experiences
                of so many other talented individuals.&rdquo;
              </p>
              <footer><strong>Adriel Miramontes</strong>, Journalist and Host, The Adriel Show</footer>
            </blockquote>
          </div>
        </section>

        <section className="band sand" aria-labelledby="principals-h">
          <div className="wrap">
            <h2 id="principals-h">Schools that shared it</h2>
            <ul className="names">
              {principals.map((p) => (
                <li key={p.name}><strong>{p.name}</strong><span>{p.title}{p.org ? `, ${p.org}` : ''}</span></li>
              ))}
            </ul>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

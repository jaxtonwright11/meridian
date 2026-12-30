import { Nav } from '@/components/Nav';
import { Footer } from '@/components/Footer';

export const metadata = { title: 'Page Not Found', robots: { index: false } };

export default function NotFound() {
  const links = [['About Meridian', '/'], ['Our launch', '/conference/'], ['Demo Day', '/demo-day/'], ['Team', '/team/'], ['Contact', '/contact/']];
  return (
    <>
      <Nav />
      <main id="main">
        <section className="band top">
          <div className="wrap">
            <h1>That page is not here.</h1>
            <p className="lead">It may have moved. Start from one of these.</p>
            <p className="links">{links.map(([l, h]) => (<a key={h} href={h}>{l}</a>))}</p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

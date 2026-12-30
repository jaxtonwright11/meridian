import { SITE_NAME } from '@/config';
import { COMPANY_LINE, EMAIL, INSTAGRAM, LINKEDIN } from '@/data/recap';
import { JoinButton } from './JoinButton';

const groups = [
  [['Our launch', '/conference/'], ['Demo Day', '/demo-day/'], ['Team', '/team/'], ['Contact', '/contact/']],
  [['Terms', '/terms/'], ['Privacy', '/privacy/'], ['Accessibility', '/accessibility/']],
];

/** The last band and the footer. Home has the form in place of the band, so it passes band={false}. */
export function Footer({ band = true }: { band?: boolean }) {
  return (
    <>
      {band && (
        <section className="band dark" aria-labelledby="meet-h">
          <div className="wrap meet-band">
            <h2 id="meet-h">Meet at Meridian.</h2>
            <JoinButton />
          </div>
        </section>
      )}
      <footer className="foot">
        <div className="wrap">
          <div className="foot-top">
            <div>
              <a className="logo" href="/">{SITE_NAME}<span className="dot">.</span></a>
              <p>{COMPANY_LINE}</p>
            </div>
            <nav className="foot-links" aria-label="Footer">
              {groups.map((g) => (
                <div key={g[0][1]}>{g.map(([l, h]) => (<a key={h} href={h}>{l}</a>))}</div>
              ))}
            </nav>
          </div>
          <div className="foot-end">
            <div>
              <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
              <a href={INSTAGRAM.url} target="_blank" rel="noopener noreferrer">Instagram</a>
              <a href={LINKEDIN.url} target="_blank" rel="noopener noreferrer">{LINKEDIN.label}</a>
            </div>
            <span>&copy; {new Date().getFullYear()} {SITE_NAME}</span>
          </div>
        </div>
      </footer>
    </>
  );
}

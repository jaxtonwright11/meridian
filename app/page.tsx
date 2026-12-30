import type { Metadata } from 'next';
import { Nav } from '@/components/Nav';
import { Footer } from '@/components/Footer';
import { MovedAnchors } from '@/components/MovedAnchors';
import { PhotoCredit, initials } from '@/components/site/recap';
import { RequestTable } from '@/components/home/RequestTable';
import { JoinForm } from '@/components/home/JoinForm';
import {
  COMPANY_LINE, HEADLINE, EXECS_IN_ROOM, EXECUTIVES, STUDENTS, STARTUPS,
  FOUNDER_BIO, FOUNDER_INSTAGRAM, FOUNDER_LINKEDIN,
} from '@/data/recap';
import s from '@/components/home/Home.module.css';

export const metadata: Metadata = { alternates: { canonical: '/' } };

// The problem, what Meridian is, then the proof. The conference has its own page.
// Say only what is true today: no feature is described here before it works (Jax, Dec 30).
export default function Home() {
  return (
    <div className="m-page v-page">
      <MovedAnchors />
      <Nav />
      <main id="main">
        <section className={s.open} aria-labelledby="hero-h">
          <div className={s.openText}>
            <h1 id="hero-h">{HEADLINE}</h1>
            <p className={s.what}>{COMPANY_LINE}</p>
            <p className={s.first}>Our first events are for executives, founders, and college and graduate students.</p>
            <a className={s.btnLight} href="#join">Join Meridian</a>
          </div>
          <figure className={s.openPhoto}>
            <picture>
              <source media="(max-width: 859px)" srcSet="/opt/nov14/home/room-phone.webp" />
              <img src="/opt/nov14/home/room-wide.webp" width={2200} height={934} fetchPriority="high"
                alt="A full room of students and executives at round tables, with Jaxton Wright speaking on stage" />
            </picture>
            <figcaption>November 14, 2026 at UCLA, in collaboration with USC.</figcaption>
          </figure>
        </section>

        <section className={s.problem} id="about" aria-labelledby="problem-h">
          <div className={s.wrap}>
            <h2 id="problem-h" className={s.h2}>Nobody makes the introduction.</h2>
            <div className={s.problemText}>
              <p>A career fair is a line and a table. A job site shows you openings. Every resume reads well now, so it’s hard to tell who anyone is.</p>
              <p>The people who could help each other leave without meeting. The ones who do meet lose touch.</p>
            </div>
          </div>
        </section>

        <RequestTable />

        <section className={s.keep} aria-labelledby="keep-h">
          <img src="/opt/nov14/gallery/mendoza.webp" width={1200} height={800} loading="lazy"
            alt="Anthony Mendoza talking with a circle of students who have their phones out" />
          <div className={s.keepText}>
            <h2 id="keep-h" className={s.h2}>Keep the people you met.</h2>
            <p>Meridian runs events and makes the software that goes with them. The software is there so you don’t lose the people you met.</p>
          </div>
        </section>

        <section className={s.why} aria-labelledby="why-h">
          <div className={s.wrap}>
            <h2 id="why-h" className={s.h2}>Why people come</h2>
            <dl>
              <div>
                <dt>Students</dt>
                <dd>You sit with someone who can help with the one thing you came for. Our events are free for students.</dd>
              </div>
              <div>
                <dt>Executives and founders</dt>
                <dd>You meet students for who they are, not their resumes, and other executives you’d want to know. You choose how many people can ask you for something. Each one asks for one thing, and nobody gets your email.</dd>
              </div>
            </dl>
          </div>
        </section>

        <section className={s.proof} id="executives" aria-labelledby="proof-h">
          <div className={s.wrap}>
            <h2 id="proof-h" className={s.h2}>Within a week, a USC graduate student had a research position at Cedars-Sinai.</h2>
            <div className={s.proofText}>
              <p>
                Dr. Bob Dodge helped make it happen. He was one of the {EXECUTIVES} executives who took part on
                November 14, when Meridian launched with a conference at UCLA, in collaboration with USC.
              </p>
              <p>
                {STUDENTS} students took part, and {STARTUPS} student startups pitched. More than 40 people, most of
                them students, asked for help reaching an executive.
              </p>
            </div>
            <ul className={s.people} aria-label="Executives who took part on November 14">
              {EXECS_IN_ROOM.map((e) => (
                <li key={e.name}>
                  {e.photo
                    ? <img src={e.photo} alt={e.alt ?? e.name} width={640} height={640} loading="lazy" />
                    : <div className={s.blank} aria-hidden="true">{initials(e.name)}</div>}
                  <div>
                    <h3>{e.name}</h3>
                    <p>{e.title}</p>
                  </div>
                </li>
              ))}
            </ul>
            <p className={s.links}>
              <a href="/conference/">See November 14</a>
              <a href="/demo-day/">See the {STARTUPS} startups</a>
            </p>
            <PhotoCredit />
          </div>
        </section>

        <section className={s.founder} id="founder" aria-labelledby="founder-h">
          <div className={`${s.wrap} ${s.founderRow}`}>
            <img src="/opt/unnamed__3_.webp" alt="Jaxton Wright, founder of Meridian" width={520} height={520} loading="lazy" />
            <div>
              <h2 id="founder-h" className={s.h2}>The founder</h2>
              <p>{FOUNDER_BIO}</p>
              <p className={s.links}>
                <a href={FOUNDER_LINKEDIN.url} target="_blank" rel="noopener noreferrer">LinkedIn</a>
                <a href={FOUNDER_INSTAGRAM.url} target="_blank" rel="noopener noreferrer">Instagram</a>
                <a href="/team/">The team</a>
              </p>
            </div>
          </div>
        </section>

        <section className={s.join} id="join" aria-labelledby="join-h">
          <div className={`${s.wrap} ${s.joinRow}`}>
            <div>
              <h2 id="join-h" className={s.h2}>Who do you want to meet?</h2>
              <p className={s.small}>
                We use this to introduce people who should know each other. We can’t promise an introduction.{' '}
                <a href="/privacy/">Privacy</a>
              </p>
            </div>
            <JoinForm />
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

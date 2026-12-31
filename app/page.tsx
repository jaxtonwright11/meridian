import type { Metadata } from 'next';
import { Nav } from '@/components/Nav';
import { Footer } from '@/components/Footer';
import { JoinButton } from '@/components/JoinButton';
import { MovedAnchors } from '@/components/MovedAnchors';
import { PhotoCredit, initials } from '@/components/site/recap';
import { Tables } from '@/components/home/Tables';
import { JoinForm } from '@/components/home/JoinForm';
import {
  COMPANY_LINE, CONTACT, HEADLINE, EXECS_IN_ROOM, EXECUTIVES, STUDENTS, STARTUPS,
  FOUNDER_BIO, FOUNDER_INSTAGRAM, FOUNDER_LINKEDIN,
} from '@/data/recap';
import s from '@/components/home/Home.module.css';

export const metadata: Metadata = { alternates: { canonical: '/' } };

// The headline in three lines, so no word is ever left alone. A new HEADLINE needs new breaks here.
const WORDS = HEADLINE.slice(0, -1).split(' ');
const LINES = [WORDS.slice(0, 3), WORDS.slice(3, 7), WORDS.slice(7)].map((words) => words.join(' '));

// The software lines never mention matching, and there is no picture of the app until it is real.
export default function Home() {
  return (
    <>
      <MovedAnchors />
      <Nav />
      <main id="main">
        <section className={`dark ${s.top}`} aria-labelledby="hero-h">
          <div className={`wrap ${s.words}`}>
            <h1 id="hero-h">
              {LINES.map((line, i) => (
                <span className={s.line} key={line}>{line}{i < LINES.length - 1 ? ' ' : <span className="dot">.</span>}</span>
              ))}
            </h1>
            <div>
              <p>{COMPANY_LINE}</p>
              <JoinButton />
            </div>
          </div>
          {/* The main photo always shows a full room of people talking (Jax, Dec 31). Tall screens get a closer crop. */}
          <picture className={s.room}>
            <source media="(max-aspect-ratio: 1/1)" srcSet="/opt/nov14/home/room-tall.webp" />
            <img
              src="/opt/nov14/home/room.webp"
              srcSet="/opt/nov14/home/room-sm.webp 1440w, /opt/nov14/home/room.webp 2400w"
              sizes="100vw"
              width={2400}
              height={1041}
              fetchPriority="high"
              alt="A full room of people at round tables, with an executive talking to the students at the nearest one"
            />
          </picture>
        </section>

        <section className="band sand" id="about" aria-labelledby="problem-h">
          <div className={`wrap ${s.two}`}>
            <div>
              <h2 id="problem-h">Nobody makes the introduction.</h2>
              <div className={s.text}>
                <p>A career fair is a line and a table. A job site shows you openings. Every resume reads well now, so it’s hard to tell who anyone is.</p>
                <p>The people who could help each other leave without meeting. The ones who do meet lose touch.</p>
              </div>
            </div>
            <Tables />
          </div>
        </section>

        <section className="band" aria-labelledby="both-h">
          <div className="wrap">
            <h2 id="both-h">Both people should be glad they met.</h2>
            <p className="lead">Our first events are for executives, founders, and college and graduate students.</p>
            <div className={s.cards}>
              <article className={s.card}>
                <img src="/opt/nov14/home/students.webp" width={900} height={600} loading="lazy" alt="Dr. Bob Dodge talking with two students by the windows" />
                <div>
                  <h3>Students</h3>
                  <p>You meet someone who cares about what you care about, and you stay in touch because you both want to. Our events are free for students.</p>
                </div>
              </article>
              <article className={s.card}>
                <img src="/opt/nov14/home/executives.webp" width={900} height={600} loading="lazy" alt="Two people laughing as they talk" />
                <div>
                  <h3>Executives and founders</h3>
                  <p>A resume shows where someone went to school and where they’ve worked. It can’t show what they value or how hard they’ll work. The person you’d most want on your team might have the shortest resume in the room, and here you get to sit down with them. You also meet other executives and founders worth knowing.</p>
                </div>
              </article>
              <article className={s.card}>
                <img src="/opt/nov14/home/hosts.webp" width={900} height={600} loading="lazy" alt="A full room at round tables, facing the stage" />
                <div>
                  <h3>Hosts</h3>
                  <p>Universities, companies and anyone who runs events will be able to host on Meridian and keep their guests connected after.</p>
                  <a className="tap" href={CONTACT}>Write to us</a>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="band dark" aria-labelledby="proof-h">
          <div className={`wrap ${s.two} ${s.story}`}>
            <img className="round" src="/opt/nov14/day/dodge-story.webp" width={960} height={1200} loading="lazy" alt="Dr. Bob Dodge telling a story to a student" />
            <div>
              <h2 id="proof-h">Within a week, a USC graduate student had a research position at Cedars-Sinai.</h2>
              <div className={s.text}>
                <p>
                  Dr. Bob Dodge helped make it happen. He was one of the {EXECUTIVES} executives who took part on
                  November 14, when Meridian launched with a conference at UCLA, in collaboration with USC.
                </p>
                <p>{STUDENTS} students took part, and {STARTUPS} student startups pitched.</p>
              </div>
              <p className="links">
                <a href="/conference/">See our launch</a>
                <a href="/demo-day/">See the {STARTUPS} startups</a>
              </p>
            </div>
          </div>
        </section>

        <section className="band sand" id="how" aria-labelledby="how-h">
          <div className={`wrap ${s.two}`}>
            <div>
              <h2 id="how-h">The room is half of it. The software is the other half.</h2>
              <p className={s.soon}><strong>Opening in 2027.</strong></p>
              <dl className={s.steps}>
                <div>
                  <dt>Before</dt>
                  <dd>Your profile says what you care about and what you’re working on, and you can see who else is coming.</dd>
                </div>
                <div>
                  <dt>At the event</dt>
                  <dd>You sit with people you have a reason to know.</dd>
                </div>
                <div>
                  <dt>After</dt>
                  <dd>You keep the people you met and pick up where you left off.</dd>
                </div>
              </dl>
            </div>
            <div className={s.shot}>
              <img className="round" src="/opt/nov14/home/talking.webp" width={1200} height={1200} loading="lazy" alt="An executive talking with a student beside the podium" />
            </div>
          </div>
        </section>

        <section className="band" id="executives" aria-labelledby="execs-h">
          <div className="wrap">
            <h2 id="execs-h">Executives who took part on November 14</h2>
            <ul className={s.people}>
              {EXECS_IN_ROOM.map((e) => (
                <li key={e.name}>
                  {e.photo
                    ? <img src={e.photo} alt="" width={640} height={640} loading="lazy" />
                    : <span className={s.blank} aria-hidden="true">{initials(e.name)}</span>}
                  <div>
                    <h3>{e.name}</h3>
                    <p>{e.role}</p>
                  </div>
                </li>
              ))}
            </ul>
            <PhotoCredit />
          </div>
        </section>

        <section className="band tan" id="founder" aria-labelledby="founder-h">
          <div className={`wrap ${s.two} ${s.founder}`}>
            <img className="round" src="/opt/nov14/home/founder.webp" alt="Jaxton Wright speaking at the podium" width={1000} height={1000} loading="lazy" />
            <div>
              <h2 id="founder-h">The founder</h2>
              <p className="lead">{FOUNDER_BIO}</p>
              <p className="links">
                <a href={FOUNDER_LINKEDIN.url} target="_blank" rel="noopener noreferrer">LinkedIn</a>
                <a href={FOUNDER_INSTAGRAM.url} target="_blank" rel="noopener noreferrer">Instagram</a>
                <a href="/team/">The team</a>
              </p>
            </div>
          </div>
        </section>

        <section className="band dark" id="join" aria-labelledby="join-h">
          <div className={`wrap ${s.two} ${s.form2}`}>
            <div>
              <h2 id="join-h">Meet at Meridian.</h2>
              <p className={s.soon}>
                You’ll be the first to hear when it opens. We only use this to write to you about Meridian.{' '}
                <a href="/privacy/">Privacy</a>
              </p>
            </div>
            <JoinForm />
          </div>
        </section>
      </main>
      <Footer band={false} />
    </>
  );
}

import type { Metadata } from 'next';
import { Nav } from '@/components/Nav';
import { Footer } from '@/components/Footer';
import { MovedAnchors } from '@/components/MovedAnchors';
import { PhotoCredit, initials } from '@/components/site/recap';
import { TableDemo } from '@/components/home/TableDemo';
import { DateForm } from '@/components/home/DateForm';
import {
  COMPANY_LINE, EXECS_IN_ROOM, EXECUTIVES, STUDENTS, STARTUPS, STARTUPS_LIST,
  FOUNDER_BIO, FOUNDER_INSTAGRAM, FOUNDER_LINKEDIN,
} from '@/data/recap';
import s from '@/components/home/Home.module.css';

export const metadata: Metadata = { alternates: { canonical: '/' } };

const DAY = '/opt/nov14/day/';
const SHOWN = ['cardiostat', 'squaloo', 'turtle', 'cat-counselor'];

export default function Home() {
  return (
    <div className="m-page v-page">
      <MovedAnchors />
      <Nav />
      <main id="main">
        <section className={s.open} aria-labelledby="hero-h">
          <div className={s.wrap}>
            <h1 id="hero-h" className={s.h1}>
              <span>Every resume reads well now.</span> <span>So we put people in a room.</span>
            </h1>
            <div className={s.openRow}>
              <p className={s.p}>{COMPANY_LINE}</p>
              <div className={s.actions}>
                <a className={s.btn} href="#next">Get the date</a>
                <a href="/conference/">See November 14</a>
              </div>
            </div>
          </div>
          <figure className={s.photo}>
            <picture>
              <source media="(max-width: 700px)" srcSet="/opt/nov14/home/room-phone.webp" />
              <img src="/opt/nov14/home/room-wide.webp" width={2200} height={923} fetchPriority="high"
                alt="Jaxton Wright on stage at UCLA, speaking to a full room of students and executives at round tables" />
            </picture>
            <figcaption className={s.wrap}>
              <span className={s.cap}>
                November 14, 2026 at UCLA, in collaboration with USC. {EXECUTIVES} executives, {STUDENTS} students and {STARTUPS} student startups.
              </span>
            </figcaption>
          </figure>
        </section>

        <section className={s.dark} id="about" aria-labelledby="table-h">
          <div className={s.wrap}>
            <div className={s.darkHead}>
              <h2 id="table-h" className={s.h2}>We seat people by what they ask.</h2>
              <p className={s.p}>
                After the conference, 45 students asked us to help them reach an executive. They already knew who.
                At the next Meridian, every student sends one request first, and we make the tables from those.
              </p>
            </div>
            <TableDemo />
            <p className={s.note}>These requests are samples. The jobs on the gold cards are real, from the November 14 list.</p>
          </div>
        </section>

        <section className={s.execs} id="executives" aria-labelledby="execs-h">
          <div className={s.wrap}>
            <div className={s.execHead}>
              <h2 id="execs-h" className={s.h2}>The VP of Candles came. So did a deputy police chief.</h2>
              <p className={s.p}>{EXECUTIVES} executives took part on November 14. They met students, and they met each other.</p>
            </div>
            <ul className={s.people} tabIndex={0} aria-label="Executives who took part">
              {EXECS_IN_ROOM.map((e) => (
                <li className={s.person} key={e.name}>
                  {e.photo
                    ? <img src={e.photo} alt={e.alt ?? e.name} width={640} height={640} loading="lazy" />
                    : <div className={s.blank} aria-hidden="true">{initials(e.name)}</div>}
                  <h3>{e.name}</h3>
                  <p>{e.title}</p>
                </li>
              ))}
            </ul>
            <div className={s.shots}>
              <img src={`${DAY}dodge-story.webp`} alt="Dr. Bob Dodge telling a story to a student" width={960} height={1200} loading="lazy" />
              <img src={`${DAY}kang-student.webp`} alt="Michael Kang in conversation with a student" width={960} height={1200} loading="lazy" />
              <img src={`${DAY}tony-crowd.webp`} alt="Tony Hsieh talking with students by the windows" width={960} height={1200} loading="lazy" />
            </div>
            <PhotoCredit />
          </div>
        </section>

        <section className={s.app} aria-labelledby="app-h">
          <div className={`${s.wrap} ${s.appRow}`}>
            <div className={s.appText}>
              <h2 id="app-h" className={s.h2}>One account for the whole evening.</h2>
              <p className={s.p}>
                At the next Meridian, people apply with their profile, check in at the door, see who is in the room
                and keep in touch with the people they met.
              </p>
              <p className={s.credit}>A first look. The people in it are made up.</p>
            </div>
            <div className={s.phones}>
              <img src="/opt/app/profile.webp" alt="Phone screen: a student’s profile, with what they are working toward and the one thing they want help with" width={780} height={1688} loading="lazy" />
              <img src="/opt/app/three-people.webp" alt="Phone screen: three people to find at the event, with one line on why each" width={780} height={1688} loading="lazy" />
              <img src="/opt/app/morning-after.webp" alt="Phone screen: the four people you met, with a button to keep in touch" width={780} height={1688} loading="lazy" />
            </div>
          </div>
        </section>

        <section className={s.demoDay} aria-labelledby="dd-h">
          <div className={s.wrap}>
            <div className={s.ddHead}>
              <h2 id="dd-h" className={s.h2}>{STARTUPS} student startups pitched.</h2>
              <a href="/demo-day/">See all {STARTUPS}</a>
            </div>
            <ul className={s.startups} tabIndex={0} aria-label="Four of the student startups">
              {STARTUPS_LIST.filter((x) => SHOWN.includes(x.slug)).map((x) => (
                <li key={x.slug}>
                  <img src={x.photos[0].src} alt={x.photos[0].alt} width={1200} height={800} loading="lazy" />
                  <h3>{x.name}</h3>
                  <p>{x.line}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className={s.founder} id="founder" aria-labelledby="founder-h">
          <div className={`${s.wrap} ${s.founderRow}`}>
            <img src={`${DAY}founder-podium.webp`} alt="Jaxton Wright leaning on the podium before the conference" width={960} height={1200} loading="lazy" />
            <div>
              <h2 id="founder-h" className={s.h2}>The founder</h2>
              <p className={s.bio}>{FOUNDER_BIO}</p>
              <p className={s.links}>
                <a href={FOUNDER_LINKEDIN.url} target="_blank" rel="noopener noreferrer">LinkedIn</a>
                <a href={FOUNDER_INSTAGRAM.url} target="_blank" rel="noopener noreferrer">Instagram</a>
                <a href="/team/">The team</a>
              </p>
            </div>
          </div>
        </section>

        <section className={s.next} id="next" aria-labelledby="next-h">
          <div className={`${s.wrap} ${s.nextRow}`}>
            <div className={s.nextText}>
              <h2 id="next-h" className={s.h2}>Next: Los&nbsp;Angeles, 2027.</h2>
              <p className={s.p}>A smaller evening, so everyone gets a seat at a table. Free for college and graduate students.</p>
              <p className={s.small}>We use what you send to tell you the date and to plan the tables. <a href="/privacy/">Privacy</a></p>
              <p className={s.small}>Executives and companies: <a href="/contact/">Contact us</a></p>
            </div>
            <DateForm />
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

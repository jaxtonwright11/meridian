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

const DAY = '/opt/nov14/gallery/';
const SHOWN = ['cardiostat', 'squaloo', 'project-play', 'turtle'];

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
              <p className={s.p}>
                {COMPANY_LINE} Students come for a job, a mentor or a way into a field. It’s free for them.
              </p>
              <div className={s.actions}>
                <a className={s.btn} href="#next">Hear about the next one</a>
                <a href="/conference/">See November 14</a>
              </div>
            </div>
          </div>
          <picture className={s.photo}>
            <source media="(max-width: 700px)" srcSet="/opt/nov14/home/room-phone.webp" />
            <img src="/opt/nov14/home/room-wide.webp" width={2200} height={934} fetchPriority="high"
              alt="Jaxton Wright on stage at UCLA, speaking to a full room of students and executives at round tables" />
          </picture>
          <div className={`${s.wrap} ${s.facts}`}>
            <dl className={s.stats}>
              <div><dt>executives</dt><dd>{EXECUTIVES}</dd></div>
              <div><dt>students</dt><dd>{STUDENTS}</dd></div>
              <div><dt>student startups</dt><dd>{STARTUPS}</dd></div>
            </dl>
            <p className={s.cap}>November 14, 2026 at UCLA, in collaboration with USC.</p>
          </div>
        </section>

        <section className={s.dark} id="about" aria-labelledby="table-h">
          <div className={s.wrap}>
            <div className={s.darkHead}>
              <h2 id="table-h" className={s.h2}>Next time, the question picks the table.</h2>
              <p className={s.p}>
                After the conference, 45 students told us who they wanted to talk to. So at the next Meridian,
                every student sends one request first, and we make the tables from those.
              </p>
            </div>
            <TableDemo />
            <p className={s.note}>The executive’s job on each table is real, from the November 14 list.</p>
          </div>
        </section>

        <section className={s.execs} id="executives" aria-labelledby="execs-h">
          <div className={s.wrap}>
            <div className={s.execHead}>
              <h2 id="execs-h" className={s.h2}>The VP of Candles came. So did a deputy police chief.</h2>
              <p className={s.p}>{EXECUTIVES} executives took part. They met students, and they met each other.</p>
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
              <img src={`${DAY}mendoza.webp`} alt="Anthony Mendoza, VP of Candles at Bath &amp; Body Works, talking with a circle of students" width={1200} height={800} loading="lazy" />
              <img src={`${DAY}dodge.webp`} alt="Dr. Bob Dodge telling a story to a student" width={1200} height={800} loading="lazy" />
              <img src={`${DAY}kang.webp`} alt="Michael Kang in conversation with a student" width={1200} height={800} loading="lazy" />
            </div>
            <PhotoCredit />
          </div>
        </section>

        <section className={s.app} aria-labelledby="app-h">
          <div className={s.wrap}>
            <div className={s.appHead}>
              <h2 id="app-h" className={s.h2}>Know who’s in the room.</h2>
              <p className={s.p}>
                At the next Meridian, everyone has one account. People apply with a profile, check in at the door,
                see who’s there and keep in touch with the people they met.
              </p>
            </div>
            <div className={s.phones} tabIndex={0} role="group" aria-label="Three screens from the Meridian account">
              <img src="/opt/app/profile.webp" alt="Phone screen: a student’s profile, with what they are working toward and the one thing they want help with" width={780} height={1688} loading="lazy" />
              <img src="/opt/app/three-people.webp" alt="Phone screen: three people to find at the event, with one line on why each" width={780} height={1688} loading="lazy" />
              <img src="/opt/app/morning-after.webp" alt="Phone screen: the four people you met, with a button to keep in touch" width={780} height={1688} loading="lazy" />
            </div>
            <p className={s.cap}>A first look. The people in it are made up.</p>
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
            <img src="/opt/people/jaxton-wright.webp" alt="Jaxton Wright, founder of Meridian" width={800} height={800} loading="lazy" />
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
              <p className={s.p}>A smaller evening, with assigned tables.</p>
              <dl className={s.who}>
                <div>
                  <dt>Students</dt>
                  <dd>College and graduate, 18 and over. Free.</dd>
                </div>
                <div>
                  <dt>Executives and founders</dt>
                  <dd>One evening. Each student at the table brings one request. <a href="/contact/">Contact us</a></dd>
                </div>
              </dl>
            </div>
            <div>
              <DateForm />
              <p className={s.small}>We use this to tell you the date and to plan the tables. <a href="/privacy/">Privacy</a></p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

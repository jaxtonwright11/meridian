import {
  EXECS_IN_ROOM, PHOTOS, PHOTOGRAPHERS, STUDENTS, EXECUTIVES, STARTUPS,
  CONFERENCE_DATE,
  type ExecInRoom,
} from '@/data/recap';

/** What happened on November 14, in a few short lines. */
export const RECAP_LINES = [
  `On ${CONFERENCE_DATE}, ${STUDENTS} students and ${EXECUTIVES} executives met at UCLA, in collaboration with USC.`,
  'Executives got to know students, for who they are and not their resumes.',
  `${STARTUPS} student startups pitched at Demo Day.`,
];

export const initials = (name: string) =>
  name.replace(/^Dr\. /, '').split(',')[0].split(' ').filter((w) => /^[A-Z]/.test(w) && w.length > 2).map((w) => w[0]).slice(0, 2).join('');

function ExecCard({ e }: { e: ExecInRoom }) {
  return (
    <li className="v-card">
      {e.photo
        ? <img className="v-card-img" src={e.photo} alt={e.alt ?? e.name} width={640} height={640} loading="lazy" />
        : <div className="v-card-img v-card-blank" aria-hidden="true"><span>{initials(e.name)}</span></div>}
      <h3 className="v-card-name">{e.name}</h3>
      <p className="v-card-title">{e.title}</p>
    </li>
  );
}

/** The executives: one card each, in the order set in the data file. A short last row is centred. */
export function ExecGrid() {
  return (
    <ul className="v-grid v-grid-center">
      {EXECS_IN_ROOM.map((e) => (<ExecCard e={e} key={e.name} />))}
    </ul>
  );
}

/** "Photos by" with each photographer's name linked. */
export function PhotoCredit() {
  return (
    <p className="v-credit">
      Photos by{' '}
      {PHOTOGRAPHERS.map((p, i) => (
        <span key={p.name}>
          {i > 0 && (i === PHOTOGRAPHERS.length - 1 ? ' and ' : ', ')}
          <a href={p.url} target="_blank" rel="noopener noreferrer">{p.name}</a>
        </span>
      ))}
      .
    </p>
  );
}

/** Photo grid with the photographer credit. */
export function Gallery({ limit, credit = true }: { limit?: number; credit?: boolean }) {
  const photos = limit ? PHOTOS.slice(0, limit) : PHOTOS;
  return (
    <div className="v-gallery-wrap">
      <div className="v-gallery">
        {photos.map((p) => (<img key={p.src} src={p.src} alt={p.alt} width={960} height={1200} loading="lazy" />))}
      </div>
      {credit && <PhotoCredit />}
    </div>
  );
}

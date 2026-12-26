import { PHOTOS, PHOTOGRAPHERS, JOIN_TEAM_MAILTO, JOIN_TEAM_LINE, TEAM_PHOTO } from '@/data/recap';

/** Initials for a person with no photo yet. */
export const initials = (name: string) =>
  name.replace(/^Dr\. /, '').split(',')[0].split(' ').filter((w) => /^[A-Z]/.test(w) && w.length > 2).map((w) => w[0]).slice(0, 2).join('');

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

/** People who want to join the team. */
export function JoinTeam({ photo = true }: { photo?: boolean }) {
  return (
    <div className={photo ? 'v-join' : 'v-join v-join-plain'}>
      <div>
        <h2 className="v-h2" id="join-h">Join the team</h2>
        <p className="v-lead">{JOIN_TEAM_LINE}</p>
        <p><a className="v-btn" href={JOIN_TEAM_MAILTO}>Join the team</a></p>
      </div>
      {photo && <img src={TEAM_PHOTO.src} alt={TEAM_PHOTO.alt} width={1320} height={950} loading="lazy" />}
    </div>
  );
}


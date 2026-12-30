import { PHOTOS, PHOTOGRAPHERS } from '@/data/recap';

export const initials = (name: string) =>
  name.replace(/^Dr\. /, '').split(',')[0].split(' ').filter((w) => /^[A-Z]/.test(w) && w.length > 2).map((w) => w[0]).slice(0, 2).join('');

/** "Photos by" with each photographer's name linked. */
export function PhotoCredit() {
  return (
    <p className="credit">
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

/** Six photos from the day, with the photographer credit. */
export function Gallery() {
  return (
    <>
      <div className="photos">
        {PHOTOS.map((p) => (<img className="round" key={p.src} src={p.src} alt={p.alt} width={960} height={1200} loading="lazy" />))}
      </div>
      <PhotoCredit />
    </>
  );
}

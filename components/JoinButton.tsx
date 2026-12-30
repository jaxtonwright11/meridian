import { JOIN_URL } from '@/data/recap';

/** The site's one button. Change JOIN_URL to point every copy somewhere else. */
export function JoinButton() {
  return <a className="btn" href={JOIN_URL}>Join Meridian</a>;
}

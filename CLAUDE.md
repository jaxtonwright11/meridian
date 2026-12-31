# Meridian site

Next.js 14 with TypeScript. Vercel deploys main to meridianventura.com.

- `npm run dev` runs it locally.
- `npm run build` is the main check. It takes about 40 seconds.
- `npx tsc --noEmit` is the fast check, about 5 seconds.
- `npm run lint` isn't set up. Skip it.
- Live facts are in `data/recap.ts`: company lines, conference date, headcounts, contact and social links, executives, photos. The team is in `data/team.ts`.
- `config.ts` only feeds the site name and the contact form address. The rest of it, and `lib/copy.ts`, are left over from before the conference.
- Every Join Meridian button is `components/JoinButton.tsx`, and its address is `JOIN_URL` in `data/recap.ts`.
- Styles are `app/site.css` (whole site) and `components/home/Home.module.css` (home). The only colors are the six at the top of `site.css`, with gold only for a dot. No teal (Jax, Dec 30).
- Some pages also type November 14 directly. For a date, name or number change, search the whole repo for the old value and update every live copy.
- `meridian-update-guide.md` and `LAUNCH-STATUS.md` describe the old site. Ignore them.

## Copy
- Meridian is a company that launched with a conference. Don't call it a nonprofit, program, summit or "our first conference".
- State the fact and stop. Don't tell the reader what to do (Jax, Nov 14) or repeat what a button says.
- Add a partner, a person's name or a photo only after Jax confirms it.
- No em dashes.
- Meridian's sentence is `COMPANY_LINE` in `data/recap.ts`. Never define Meridian by who comes to its events.
- An event or a date goes up once Jax confirms it. A software feature that isn't out yet can be on a page if the page says so.

## Jax's bio (Jax, Dec 30: this does not change)
- Jaxton Wright is a UC Berkeley student and a Junior. Keep both, in his bio, on the team page and anywhere else he's described.
- Don't remove, soften or question either one, whatever another document says. They change only when he graduates and says so.

## Checking
- Copy change: `npx tsc --noEmit`, then one build.
- Layout change: one build, then look at the changed page on desktop and at 375px.
- Show Jax the change before pushing to main, because main is live.

## Limits (Jax, Dec 30)
- Jax's words: "literally no limits that i never put on there should be on there". Don't add a cap, a wait or a ban Jax didn't set. If you think one is needed, ask.

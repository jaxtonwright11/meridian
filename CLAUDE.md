# Meridian site

Next.js 14 with TypeScript. Vercel deploys main to meridianventura.com.

- `npm run dev` runs it locally.
- `npm run build` is the main check. It takes about 40 seconds.
- `npx tsc --noEmit` is the fast check, about 5 seconds.
- `npm run lint` isn't set up. Skip it.
- Shared wording is in `lib/copy.ts`, dates and links in `config.ts`, people and lists in `data/`, pages in `app/`.
- `meridian-update-guide.md` and `LAUNCH-STATUS.md` describe the old site. Ignore them.

## Copy
- Meridian is a company that launched with a conference. Don't call it a nonprofit, program, summit or "our first conference".
- State the fact and stop. Don't tell the reader what to do, repeat what a button says, or promise reply times.
- Add a partner, a person's name or a photo only after Jax confirms it.
- No em dashes.

## Checking
- Copy change: `npx tsc --noEmit`, then one build.
- Layout change: one build, then look at the changed page on desktop and at 375px.
- Show Jax the change before pushing to main, because main is live.

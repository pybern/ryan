# 🍴 Forklore

A modern, fully-featured food review app — built as a **DB-less demo**. All
data lives in server memory, identities live in a session cookie, and the
whole thing resets on restart. Perfect for demos, prototyping, and kicking
the tires on Next.js App Router patterns.

## Features

- **Browse & discover** — searchable, filterable restaurant directory with
  cuisine chips and sorting (top rated, most reviewed, recently reviewed, A–Z)
- **Rich restaurant pages** — rating breakdown bars, specialties, tags, and a
  full review feed
- **Write reviews** — star rating input, headline, standout dish, and full
  write-up with server-side validation
- **Comment threads** — discuss any review inline
- **Helpful votes** — toggleable 👍 on every review
- **Demo identity** — one click mints a playful session-scoped persona
  (e.g. “Midnight Capybara 🥟”); rename it and pick an emoji avatar on the
  profile page, and your past posts update too
- **Profile page** — all of your reviews and comments in one place
- **Mock content** — 12 restaurants, 25+ reviews, and threaded comments from
  a cast of opinionated regulars, seeded with realistic relative timestamps

## How the DB-less store works

| Concern   | Where it lives                                              |
| --------- | ----------------------------------------------------------- |
| Content   | `lib/store.ts` — in-memory singleton on `globalThis` (survives HMR) |
| Seed data | `lib/data.ts` — mock restaurants, users, reviews, comments  |
| Identity  | `lib/session.ts` — httpOnly cookie holding a random session id, mapped to an in-memory user |
| Mutations | `app/actions.ts` — server actions (`addReview`, `addComment`, `toggleHelpful`, `updateProfile`) + `revalidatePath` |

No database, no ORM, no migrations. Restart the server and the slate wipes
clean — by design.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Stack

- [Next.js 16](https://nextjs.org) (App Router, Server Actions, Turbopack)
- [React 19](https://react.dev)
- [Tailwind CSS v4](https://tailwindcss.com)
- TypeScript
- Fonts: [Fraunces](https://fonts.google.com/specimen/Fraunces) (display) +
  [Inter](https://fonts.google.com/specimen/Inter) (body)

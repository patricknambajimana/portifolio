# Patrick Nambajimana's portfolio

A full-stack portfolio built with Next.js, TypeScript, Tailwind CSS and PostgreSQL.

- **Public site** (`/`): projects from the database, skills, certificates and a contact form.
- **Contact API** (`POST /api/contact`): validates, limits repeat senders, and stores each message. It can also email it.
- **Dashboard** (`/admin`, opened by clicking the © line in the footer): publish posts, manage projects, read messages, see visitors and upload a new CV. Until then `/cv` sends `db/default-cv.pdf`. IP addresses are never stored. Visitors choose: accepting sets a cookie that recognises them when they return, and declining erases their visit. A post is something built, or a request that visitors can respond to.

## Run it locally

You need Node.js 22.

```bash
npm install
cp .env.example .env.local   # set ADMIN_PASSWORD and SESSION_SECRET
npm run dev
```

Open http://localhost:3000, or http://localhost:3000/admin to sign in.

After pulling a change to `db/schema.sql`, restart `npm run dev`, or run `npm run db:setup` again for a hosted database.

With no `DATABASE_URL`, development uses a small database inside the app, saved in `.data/`. It is only on your computer: a deployed site needs a real PostgreSQL database.

## Live messages

With Neon Realtime set up, new contact messages appear on the dashboard's Messages page without a refresh. Without it, the page works as before and shows them on the next load.

1. Link your Neon project with `neon link`, then run `neon deploy` to turn on what `neon.ts` declares.
2. Run `neon env pull --service postgres --service realtime` to fill `.env.local`.

On your host, set `NEON_REALTIME_URL` and `NEON_REALTIME_SECRET` as well.

## Visitor accounts

Visitors can create an account at `/sign-up` with an email and password. Neon Auth keeps the accounts, in the `neon_auth` schema of the same database. An account never opens the dashboard, which has its own password.

`neon deploy` turns it on and fills in `NEON_AUTH_BASE_URL`. Add `NEON_AUTH_COOKIE_SECRET` yourself, and set both on your host.

## Where things live

| Path | What it holds |
| --- | --- |
| `src/lib/profile.ts` | Name, intro, skills and contact links |
| `db/schema.sql`, `db/projects.json`, `db/certificates.json` | Tables, starter projects and certificates |
| `src/lib/db.ts` | Hosted database, or the built-in one in development |
| `src/lib/live-messages.ts` | The live query behind the Messages page |
| `src/lib/accounts.ts`, `app/account/` | Visitor accounts |
| `src/lib/` | Database, sign-in, validation and rate limiting |
| `app/admin/` | Admin pages and server actions |

## Deploy

Use a host that runs Next.js on a server, such as Netlify or Vercel. GitHub Pages cannot run the API or admin.

1. Create a PostgreSQL database, for example on Neon or Supabase.
2. Set the variables from `.env.example` on the host.
3. Run `npm run db:setup` once with the production `DATABASE_URL`.
4. Deploy with `portifolio` as the base directory.

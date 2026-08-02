# Crimson Concepts — Client Portal

Client onboarding & project-tracking app for Crimson Concepts (crimsonmoments.com).
Next.js 14 (App Router) + Prisma + Neon Postgres + NextAuth.

Clients log in to see their project timeline, payments (paid / remaining),
gallery (with locked state for anything still in editing), and can leave feedback.

---

## 1. Local setup

```bash
npm install
cp .env.example .env
```

Fill in `.env`:
- `DATABASE_URL` / `DIRECT_URL` — from Neon (step 2 below)
- `NEXTAUTH_SECRET` — run `openssl rand -base64 32`
- `NEXTAUTH_URL` — `http://localhost:3000` for local dev

Push the schema and seed a demo client:

```bash
npm run db:push
npm run db:seed
```

Run it:

```bash
npm run dev
```

Demo login: `amara.boateng@email.com` / `password123`

---

## 2. Set up Neon

1. Create a project at [console.neon.tech](https://console.neon.tech).
2. On the project dashboard, open **Connection Details**.
3. Copy the **pooled** connection string → `DATABASE_URL`.
4. Toggle "pooled" off and copy the **direct** connection string → `DIRECT_URL`
   (Prisma needs the direct one for `db push` / migrations; the app uses the
   pooled one at runtime since Vercel functions are serverless).

---

## 3. Push to GitHub

```bash
git init
git add .
git commit -m "Crimson Concepts client portal"
gh repo create crimson-concepts-app --private --source=. --push
```

(or create the repo on github.com and `git remote add origin <url> && git push -u origin main`)

---

## 4. Deploy on Vercel

1. [vercel.com/new](https://vercel.com/new) → import the GitHub repo.
2. Framework preset: Next.js (auto-detected).
3. Add the same environment variables from `.env` in **Project Settings → Environment Variables**:
   - `DATABASE_URL`, `DIRECT_URL`, `NEXTAUTH_SECRET`
   - `NEXTAUTH_URL` → set this to your production URL, e.g. `https://app.crimsonmoments.com`
4. Deploy.
5. After the first deploy, run the schema push against production once
   (from your machine, with the production `.env` values loaded):
   ```bash
   npm run db:push
   npm run db:seed   # optional — only if you want the demo client in prod
   ```
6. Point your domain (`app.crimsonmoments.com` or similar) at the Vercel
   project under **Project Settings → Domains**.

---

## What's here

- `prisma/schema.prisma` — Client, Project, Milestone, Payment, GalleryItem, Feedback
- `src/app/login` — client sign-in
- `src/app/(app)/...` — authenticated client screens: dashboard, timeline,
  gallery, payments, feedback, profile (all behind session check in `(app)/layout.tsx`)
- `src/app/admin/...` — **the studio side**, for your team (see below)
- `src/app/api/feedback`, `src/app/api/payments` — API routes
- `src/lib/auth.ts` — NextAuth credentials provider for clients (bcrypt-hashed passwords)

## The studio side (for your team)

Visit `/admin` on your deployed app. It's gated by one shared password —
set `ADMIN_PASSWORD` in your environment variables (both locally in `.env`
and in Vercel's Project Settings). Nothing fancy: just a form, one password,
one cookie. Good enough for a small team; see "Not yet wired up" below for
what to add once more than one person needs their own login.

From `/admin/clients` your team can:
- Add a new client (this is how a client's login is created — pick a
  starting password and share it with them directly)
- Add a project to a client (wedding, photoshoot, event, branding…)
- Add/update timeline milestones and mark them Upcoming / Current / Done
- Add payment lines and mark them paid (this automatically updates the
  client's "amount paid" total, which is what drives their progress ring)
- Add gallery categories and toggle them Locked/Visible to the client —
  this is literally the same "still editing" state clients see, just
  flippable with one click once a gallery's ready

Everything here uses Next.js Server Actions (`src/app/admin/actions.ts`) —
plain HTML forms that update the database directly, no separate API layer
to maintain.

## Not yet wired up (next steps)

- **Real payments** — `src/app/api/payments/route.ts` has a stub. For Ghana,
  [Paystack](https://paystack.com/docs/payments/accept-payments/) supports
  Mobile Money + cards and is the natural fit; add `PAYSTACK_SECRET_KEY` and
  implement the `transaction/initialize` call there.
- **Full galleries live elsewhere** — the Gallery page now shows one cover
  card per category that links out to `externalUrl` (Pixieset, your
  portfolio site, etc.) rather than hosting photos itself. Set that link
  from `/admin` when a gallery's ready.
- **Public reviews** — the Feedback page shows Google / Apple / Bing review
  buttons driven by `GOOGLE_REVIEW_URL`, `APPLE_REVIEW_URL`,
  `BING_REVIEW_URL`. Unset ones show as greyed-out "Not set up" — add the
  real links from your business profiles when you have them.
- **Client self sign-up** — new clients can create their own account at
  `/signup` (email/password, or "Continue with Google" once you've set up
  `GOOGLE_CLIENT_ID`/`GOOGLE_CLIENT_SECRET` — see `.env.example` for the
  Google Cloud Console steps). New accounts start inactive; they show up
  under **Needs Attention** at the top of `/admin/clients` for your team to
  approve with one click before the client can sign in.
- **Referral tracking** — the Refer a Friend link is generated and
  copyable, but nothing currently records who was referred by whom.
- **Per-person studio logins** — `/admin` currently uses one shared
  password for your whole team (fine to start, but no per-person audit
  trail). Worth upgrading to individual admin accounts once your team grows.

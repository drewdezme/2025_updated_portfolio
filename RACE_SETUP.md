# Race registration setup (Cloudflare Pages + D1)

Hidden routes (no nav links):

- **Register:** `/race/register`
- **Organizer:** `/race/admin` (organizer code)
- **QR poster:** `/race/qr` (same code)

## 1. Create D1 database

```bash
npx wrangler d1 create race-registrations
```

Copy the `database_id` into [`wrangler.toml`](wrangler.toml) (`REPLACE_WITH_D1_DATABASE_ID`).

## 2. Bind D1 to Pages

In **Cloudflare Dashboard → Workers & Pages → your portfolio project → Settings → Functions**:

- Add **D1 binding**: variable name `DB`, database `race-registrations`

(Or ensure `wrangler.toml` is picked up by your Pages project.)

## 3. Run migration (remote)

```bash
npx wrangler d1 execute race-registrations --remote --file=./migrations/0001_init.sql
```

## 4. Set organizer secret

**Pages → Settings → Environment variables** (Production):

- `MODERATOR_SECRET` = long random string (share only with organizers)

Redeploy after adding variables.

## 5. Optional: QR URL in local dev

Create `.env.local`:

```env
VITE_RACE_REGISTER_URL=https://drewdez.me/race/register
```

## 6. Deploy

Push to `main`. Verify:

1. `GET https://drewdez.me/api/race/config` returns JSON
2. Submit a test registration
3. Unlock `/race/admin` with the secret, export CSV, scan QR from `/race/qr`

## Local testing (full stack)

Local-only files (not committed):

| File | Purpose |
|------|---------|
| [`.dev.vars`](.dev.vars) | `MODERATOR_SECRET` for Wrangler — copy from [`.dev.vars.example`](.dev.vars.example) |
| [`.env.local`](.env.local) | Optional `VITE_RACE_REGISTER_URL`; leave commented so QR matches `localhost` or `127.0.0.1` |

**First time:**

```bash
npm install
npm run db:local
```

**Every test session:**

```bash
npm run dev:race
```

Open the URL Wrangler prints (usually `http://localhost:8788`):

- Register: `/race/register`
- Organizer: `/race/admin` — code **`local-test-organizer-code`** (default in `.dev.vars.example`)
- QR: `/race/qr`

Re-run `npm run db:local` if you wipe `.wrangler/` and need a fresh DB.

**Upgrade an older local DB:** `npm run db:local:upgrade` (backfills titles only). If you get `duplicate column name: event_name`, you’re already migrated — ignore it. If registration errors mention missing `event_name`, run once: `npx wrangler d1 execute race-registrations --local --file=./migrations/0002_add_event_name_column.sql` then `npm run db:local:upgrade`.

`npm run dev` (Vite only) does **not** run the API — use `dev:race` for registration tests.

**Organizer workflow:** set **registration title** → **Open registration** → **Download CSV** (`FirstName`, `LastName`, `ClassName` for LiveRC/LiveTime; title is in the filename) → **Close registration** → **Clear registrations** when starting fresh.

**Race classes:** edit [`shared/raceClasses.ts`](shared/raceClasses.ts), then restart `npm run dev:race` (or redeploy). The register form reads this file at runtime—not `src/config/raceClasses.ts` alone and not the old D1 `classes_json` cache.

## Resume PDF

Add `public/andrew_hernandez_swe_resume.pdf` for the resume page to work.

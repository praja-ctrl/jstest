# Editable Next.js site

A Next.js (App Router) website whose content is edited from a built-in admin panel.

## Run
```bash
npm install
cp .env.example .env.local   # then set ADMIN_PASSWORD and SESSION_SECRET
npm run dev                  # http://localhost:3000
```
- Website: `/`  and `/blog`
- Admin: `/admin` (log in with ADMIN_PASSWORD, edit, click **Save changes**)

## How it works
- All content lives in `data/content.json`.
- `/api/content` (admin-only) reads and saves it, then revalidates the site, so edits appear immediately.
- Pages read the same file on the server (`lib/store.ts`).

## Production
```bash
npm run build && npm start
```
Needs a host with a writable disk (VPS, Docker with a volume, Railway/Render with a disk).
On Vercel/Netlify the filesystem is read-only: swap `lib/store.ts` for a database
(Supabase, Postgres, Vercel KV, etc.). Only `readContent` and `writeContent` need to change.
Set `ADMIN_PASSWORD` and `SESSION_SECRET` in the environment. Defaults are for local dev only.

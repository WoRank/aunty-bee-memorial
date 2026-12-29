# Deployment Guide — Aunty Bee Memorial

## Backend (FastAPI + Postgres)

1. Create a Postgres DB on Neon (free tier) or Supabase Postgres.
2. Copy the connection string into a new `DATABASE_URL` env var.
3. Push `backend/` to GitHub.
4. On Render: New → Web Service → connect repo → set root directory to `backend` → build command `pip install -r requirements.txt` → start command `alembic upgrade head && uvicorn app.main:app --host 0.0.0.0 --port $PORT`.
5. Add env vars: `DATABASE_URL`, `JWT_SECRET` (random 64-char string), `CORS_ORIGINS` (your frontend URL), `ADMIN_BOOTSTRAP_CODE`.
6. Deploy. Note the service URL: `https://aunty-bee-api.onrender.com`.

## Frontend (React + Vite PWA)

1. On Cloudflare Pages: New project → connect repo → set root directory to `frontend` → build command `npm run build` → output directory `dist`.
2. Add env var `VITE_API_URL` = your Render URL.
3. Deploy. Note the URL: `https://aunty-bee.pages.dev`.

## After deploy

1. Log in on the live site with `AUNTY-BEE-ADMIN-2027`.
2. Open Admin → generate fresh guest/family/church codes.
3. Print the `GUEST-2027` code (or whatever you set) on the poster QR.
4. Test the QR on a phone before printing.

## Security checklist

- [ ] Changed `AUNTY-BEE-ADMIN-2027` to a private code.
- [ ] Changed `FAMILY-2027`, `CHURCH-2027`, `GUEST-2027` to fresh codes.
- [ ] Set `JWT_SECRET` to a random 64-char string (not the default).
- [ ] `CORS_ORIGINS` restricted to your deployed frontend URL only.
- [ ] Backend `/docs` disabled in production (optional: set `docs_url=None` in FastAPI app).

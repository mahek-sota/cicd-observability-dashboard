# Deployment — Vercel (frontend) + Railway (backend)

This hosts the app split in two:

- **Frontend** (static React build) → **Vercel** (free)
- **Backend** (Spring Boot in Docker) → **Railway**

The Prometheus / Grafana / cAdvisor / node-exporter / Alertmanager monitoring
stack is **not** included — those need a privileged Docker host (a VM), not a
PaaS. The dashboard still works fully, because all pipeline/container/alert data
is seeded in the backend.

> **Cost note:** Railway has **no perpetual free tier** — you start with a
> one-time **$5 trial credit**, then need the **Hobby plan (~$5/mo, includes $5
> of usage)**. This small backend fits inside that. Upside vs Render's free tier:
> Railway **does not sleep**, so the `@Scheduled` data simulation keeps running
> and there are no cold starts. Vercel's frontend hosting is genuinely free.

---

## What was already prepped in the code

- `backend` `server.port=${PORT:8080}` — honors Railway's injected `PORT`.
- `backend` CORS is env-driven via **`APP_CORS_ALLOWED_ORIGINS`**
  (comma-separated; wildcards like `https://*.vercel.app` allowed).
- `backend/railway.json` — tells Railway to build the Dockerfile + health-check `/actuator/health`.
- `frontend` reads **`VITE_API_URL`** at build time (in `client.ts`).
- `frontend/vercel.json` — Vercel build config.

All of the above was verified locally (boots in ~3s; CORS allows configured
origins + `*.vercel.app`, rejects others with 403).

---

## Step 0 — Push to GitHub

All three platforms deploy from a repo:

```bash
cd /Users/maheksota/Desktop/cicd-observability-dashboard
git init && git add -A && git commit -m "Initial commit"
gh repo create cicd-observability-dashboard --private --source=. --push
```

---

## Step 1 — Deploy the backend (Railway)

1. Railway → **New Project** → **Deploy from GitHub repo** → pick the repo.
2. Open the service → **Settings**:
   - **Root Directory:** `backend`  (so `railway.json` + `Dockerfile` resolve)
   - Railway auto-detects the Dockerfile builder.
3. **Settings → Networking → Generate Domain** → gives a public URL like
   `https://cicd-backend-production.up.railway.app`.
   (Railway maps the public domain to the `PORT` it injects; the app honors it.)
4. Leave `APP_CORS_ALLOWED_ORIGINS` for Step 3.

**Verify:**
```bash
curl https://<your-backend>.up.railway.app/actuator/health        # {"status":"UP"}
curl https://<your-backend>.up.railway.app/api/pipelines/summary  # seeded JSON
```

---

## Step 2 — Deploy the frontend (Vercel)

1. Vercel → **Add New Project** → import the repo.
2. **Root Directory: `frontend`** (Vercel auto-detects Vite via `vercel.json`).
3. **Environment Variables** → add
   `VITE_API_URL = https://<your-backend>.up.railway.app`  (no trailing slash).
4. Deploy → you get a URL like `https://cicd-dashboard.vercel.app`.

---

## Step 3 — Close the CORS loop

The backend must allow the frontend's real origin, or the browser blocks the API calls.

1. Railway → backend service → **Variables** → add:
   ```
   APP_CORS_ALLOWED_ORIGINS = https://cicd-dashboard.vercel.app
   ```
   To also allow Vercel preview deploys (unique URL per PR):
   `https://cicd-dashboard.vercel.app,https://*.vercel.app`
2. Railway redeploys on the variable change.
3. Open the frontend URL. The dashboard should populate; confirm in DevTools →
   Network that `/api/*` calls return `200` (not CORS errors).

---

## Updating later

Push to the default branch — Vercel and Railway both auto-redeploy on push.
If you change `VITE_API_URL`, Vercel must **rebuild** (Vite bakes it in at build time).

## Local dev is unaffected

`VITE_API_URL` unset → falls back to `http://localhost:8080`, and the default
`app.cors.allowed-origins` still allows `localhost:5173`. Run as before:
`mvn spring-boot:run` (backend) + `npm run dev` (frontend).

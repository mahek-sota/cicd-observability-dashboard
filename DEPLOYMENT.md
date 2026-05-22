# Deployment — Vercel (frontend) + Render (backend) — 100% free

This hosts the app split in two, both on genuinely free tiers:

- **Frontend** (static React build) → **Vercel** (free, no card)
- **Backend** (Spring Boot in Docker) → **Render** free web service (free, no card)

The Prometheus / Grafana / cAdvisor / node-exporter / Alertmanager monitoring
stack is **not** included — those need a privileged Docker host (a VM), not a
PaaS. The dashboard still works fully, because all pipeline/container/alert data
is seeded in the backend.

> **Free-tier behavior (Render):** the backend **spins down after ~15 min idle**,
> so the first request after a pause cold-starts in ~30–60s, and the `@Scheduled`
> data simulation pauses while asleep (in-memory data re-seeds fresh on wake).
> Harmless for a demo/portfolio link. Render free gives 750 instance-hours/month.

---

## What was already prepped in the code

- `backend` `server.port=${PORT:8080}` — honors Render's injected `PORT`.
- `backend` CORS is env-driven via **`APP_CORS_ALLOWED_ORIGINS`**
  (comma-separated; wildcards like `https://*.vercel.app` allowed).
- `render.yaml` (repo root) — Blueprint that builds `backend/Dockerfile` + health-checks `/actuator/health`.
- `frontend` reads **`VITE_API_URL`** at build time (in `client.ts`).
- `frontend/vercel.json` — Vercel build config.

All of the above was verified locally (boots in ~3s; CORS allows configured
origins + `*.vercel.app`, rejects others with 403).

---

## Step 0 — Push to GitHub

Both platforms deploy from a repo:

```bash
cd /Users/maheksota/Desktop/cicd-observability-dashboard
git init && git add -A && git commit -m "Initial commit"
gh repo create cicd-observability-dashboard --private --source=. --push
```

---

## Step 1 — Deploy the backend (Render, free)

**Option A — Blueprint (uses `render.yaml`):**
1. Render → **New** → **Blueprint** → pick the repo. It reads `render.yaml`.
2. Leave `APP_CORS_ALLOWED_ORIGINS` blank for now (set it in Step 3).
3. Create. Render builds `backend/Dockerfile` and gives a URL like
   `https://cicd-backend.onrender.com`.

**Option B — Manual web service:**
1. Render → **New** → **Web Service** → pick the repo.
2. Root Directory: `backend` · Runtime: **Docker** · Health Check Path: `/actuator/health` · **Instance Type: Free**.
3. Create → note the URL.

**Verify:**
```bash
curl https://<your-backend>.onrender.com/actuator/health        # {"status":"UP"}
curl https://<your-backend>.onrender.com/api/pipelines/summary  # seeded JSON
```
(First call may take ~30–60s if the service is cold.)

---

## Step 2 — Deploy the frontend (Vercel, free)

1. Vercel → **Add New Project** → import the repo.
2. **Root Directory: `frontend`** (Vercel auto-detects Vite via `vercel.json`).
3. **Environment Variables** → add
   `VITE_API_URL = https://<your-backend>.onrender.com`  (no trailing slash).
4. Deploy → you get a URL like `https://cicd-dashboard.vercel.app`.

---

## Step 3 — Close the CORS loop

The backend must allow the frontend's real origin, or the browser blocks the API calls.

1. Render → backend service → **Environment** → set:
   ```
   APP_CORS_ALLOWED_ORIGINS = https://cicd-dashboard.vercel.app
   ```
   To also allow Vercel preview deploys (unique URL per PR):
   `https://cicd-dashboard.vercel.app,https://*.vercel.app`
2. Save → Render redeploys.
3. Open the frontend URL. The dashboard should populate; confirm in DevTools →
   Network that `/api/*` calls return `200` (not CORS errors).

---

## Updating later

Push to the default branch — Vercel and Render both auto-redeploy on push.
If you change `VITE_API_URL`, Vercel must **rebuild** (Vite bakes it in at build time).

## Local dev is unaffected

`VITE_API_URL` unset → falls back to `http://localhost:8080`, and the default
`app.cors.allowed-origins` still allows `localhost:5173`. Run as before:
`mvn spring-boot:run` (backend) + `npm run dev` (frontend).

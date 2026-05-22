# CI/CD Observability Dashboard

Got tired of the "did it deploy?" Slack messages, so I built a real-time dashboard that tracks pipeline status, container health, and resource usage in one place. Backed by Prometheus + Grafana with alerting wired in, so the team can see what's actually happening instead of guessing.

## Stack

- **React + Vite + TypeScript** — dashboard UI with live polling and recharts
- **Spring Boot 3 (Java 17)** — REST API exposing pipelines, containers, alerts, and aggregate metrics
- **Micrometer → Prometheus** — JVM, HTTP, and custom metrics scraped from `/actuator/prometheus`
- **Prometheus** — scrape config for the backend, cAdvisor, and node-exporter, with rule-based alerting
- **Alertmanager** — routes critical/warning alerts (Slack-ready, webhook commented out)
- **Grafana** — provisioned datasource + a CI/CD overview dashboard
- **Docker Compose** — one-command local stack

## Architecture

```
React (5173) ──► Spring Boot (8080) ──► /actuator/prometheus
                                              │
                                              ▼
                          Prometheus (9090) ◄── cAdvisor (8081)
                                              ◄── node-exporter (9100)
                                              │
                                ┌─────────────┴─────────────┐
                                ▼                           ▼
                        Grafana (3000)              Alertmanager (9093)
```

## Quick start

```bash
docker compose up --build
```

Then open:

| Service        | URL                      |
| -------------- | ------------------------ |
| Dashboard      | http://localhost:5173    |
| Spring API     | http://localhost:8080    |
| Prometheus     | http://localhost:9090    |
| Alertmanager   | http://localhost:9093    |
| Grafana        | http://localhost:3000 (admin / admin) |
| cAdvisor       | http://localhost:8081    |

## Local dev (without Docker)

Backend:
```bash
cd backend
./mvnw spring-boot:run
```

Frontend:
```bash
cd frontend
npm install
npm run dev
```

## API surface

| Endpoint                          | Description                              |
| --------------------------------- | ---------------------------------------- |
| `GET /api/pipelines`              | All pipeline runs (with stage timeline)  |
| `GET /api/pipelines/summary`      | Aggregate counts + success rate          |
| `GET /api/containers`             | Container inventory + live metrics       |
| `GET /api/containers/summary`     | Healthy/unhealthy/avg-CPU rollup         |
| `GET /api/alerts`                 | Firing + resolved alerts                 |
| `GET /api/alerts/firing`          | Only currently firing alerts             |
| `GET /api/alerts/summary`         | Critical / warning / info counts         |
| `GET /api/metrics/history`        | 30 minute rolling cluster metrics        |
| `GET /api/metrics/current`        | Latest CPU / mem / network / pipelines   |
| `GET /actuator/prometheus`        | Prometheus scrape endpoint               |

## Alert rules

Defined in `monitoring/prometheus/alerts.yml`:

- `ContainerHighCpu` — sustained > 85% CPU
- `ContainerHighMemory` — > 90% of memory limit
- `ContainerRestartLoop` — > 3 restarts in 10 minutes
- `BackendDown` — Prometheus can't scrape the backend
- `HighRequestErrorRate` — > 5% 5xx for 5 minutes
- `HostHighDiskUsage` — > 85% disk on root volume

To deliver to Slack, drop a webhook URL into `monitoring/alertmanager/alertmanager.yml`.

## Layout

```
backend/                       Spring Boot API + Dockerfile
frontend/                      React dashboard + Dockerfile + nginx.conf
monitoring/
  prometheus/                  prometheus.yml + alerts.yml
  alertmanager/                alertmanager.yml
  grafana/
    provisioning/              datasource + dashboard provisioner
    dashboards/                CI/CD overview JSON dashboard
docker-compose.yml             Full stack
```

## Notes

The backend ships with seeded pipeline / container / alert data and a few `@Scheduled` jobs that nudge values around so the dashboard always shows live motion in the demo. Replace the seed code in `service/*.java` with real GitHub Actions / Docker API calls when wiring it to production data.

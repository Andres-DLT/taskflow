# TaskFlow

[Open the live site](https://taskflow-web-e5dk.onrender.com) · [Documentación en español](README.md) · [Portfolio](https://andres-dlt.github.io/?lang=en)

Follow a task from a browser click to durable storage, then examine how the application is deployed.

## Try it

Wait for the hosted service to start. Create a uniquely named sample task, mark it complete and reload. Remove only the task you created. Use fictional content on the shared instance.

## How it works

React sends updates to an Express API that stores state in PostgreSQL. Reloading asks the server for a fresh view. The deployment code separately describes blue/green releases and rollback. The public task list alone cannot demonstrate how a release behaves during a failure.

## Automatic deployment on Render

Each push to `main` deploys both the web app and the API, even when only documentation changes. The [deployment check](.github/workflows/verify-render.yml) matches the HTML revision and both API routes to the commit and checks database readiness. The two services can finish rolling out at different times.

## Verify locally

With Docker Compose and the local settings described in the Spanish README, run `docker compose up -d --build proxy`. Check `docker compose ps` and repeat the reload test locally. Follow the runbook for operational checks.

## Read the source

- [`frontend/`](frontend/)
- [`backend/src/`](backend/src/)
- [`backend/migrations/`](backend/migrations/)
- [`docs/RUNBOOK.md`](docs/RUNBOOK.md)
- [`infra/`](infra/)
- [`.github/workflows/cd.yml`](.github/workflows/cd.yml)

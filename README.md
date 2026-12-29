# Outdoor Classroom website

React + Vite. All page text, programs, events and photo albums come from the Go backend
(`chess-dashboard-backend`, everything under `/api/v1/outdoor`). The website does not work without it.

## Run it on a laptop

1. In the `chess-dashboard-backend` folder (needs Docker Desktop running):

       docker compose -f outdoor-compose.yml up -d --build api
       docker compose -f outdoor-compose.yml run --rm setup seed
       docker compose -f outdoor-compose.yml run --rm setup admin you@example.com

2. In this folder:

       npm install
       npm run dev

3. Website: http://localhost:5173 — staff area: http://localhost:5173/admin

Tests: `npm test`. Stop the backend with `docker compose -f outdoor-compose.yml down`.

## Before deploying (not done yet)

The live site must forward `/api` to the backend. Add this as the **first** rewrite in `vercel.json`,
with the real backend address (it must be https):

    { "source": "/api/:path*", "destination": "https://BACKEND-ADDRESS/api/:path*" }

Deploying without it shows "this page couldn't load" on every page.

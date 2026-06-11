# Task Management App

Full-stack task management application assessment.

## Planned Stack

- Frontend: Next.js, TypeScript, Tailwind CSS
- Primary backend: Node.js, Express, TypeScript
- Secondary backend: Go
- Database: PostgreSQL
- API base URL for the frontend: `http://localhost:4000/api`

## Repository Structure

```text
task-management-app/
  frontend/
  backend-node/
  backend-go/
  docker-compose.yml
  README.md
  .env.example
```

## Milestones

This project is being built incrementally. Milestone 1 only initializes the repository structure and shared project files.

## Development Notes

- Only one backend should run at a time.
- Both backend implementations will use port `4000`.
- The frontend will read the API URL from `NEXT_PUBLIC_API_URL`.

## Frontend

```bash
cd frontend
npm install
npm run dev
```

The frontend runs at `http://localhost:3000` and expects:

```bash
NEXT_PUBLIC_API_URL=http://localhost:4000/api
```

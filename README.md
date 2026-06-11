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

## Node Backend

```bash
cd backend-node
npm install
npm run dev
```

The Node backend runs at `http://localhost:4000`.

Health check:

```bash
curl http://localhost:4000/api/health
```

Prisma setup:

```bash
cd backend-node
npm install
npm run prisma:generate
npm run prisma:migrate
```

If your shell picks an older Node version, switch to Node 22 first:

```bash
nvm use 22
```

## Database

Start PostgreSQL:

```bash
docker-compose up -d postgres
```

Stop PostgreSQL:

```bash
docker-compose down
```

## Run Frontend And Backend

Use two terminal windows.

Terminal 1:

```bash
cd backend-node
npm install
npm run dev
```

Terminal 2:

```bash
cd frontend
npm install
npm run dev
```

Then open `http://localhost:3000`.

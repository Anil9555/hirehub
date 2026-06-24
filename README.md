# HireHub AI

Production-grade AI-powered Job Portal — monorepo with React frontend and Express API.

## Structure

```
hirehub-ai/
├── apps/
│   ├── api/                 # Express + Prisma REST API
│   └── web/                 # React + Vite SPA
├── packages/
│   └── types/               # Shared TypeScript types
├── ARCHITECTURE.md          # Architecture decisions
└── package.json
```

See [ARCHITECTURE.md](./ARCHITECTURE.md) for design rationale.

## Prerequisites

- Node.js ≥ 22
- PostgreSQL ≥ 14
- npm ≥ 10

## Setup

```bash
# Install dependencies
npm install

# API environment
cp apps/api/.env.example apps/api/.env
# Edit DATABASE_URL and JWT secrets (min 32 chars)

# Web environment
cp apps/web/.env.example apps/web/.env

# Database
npm run db:generate
npm run db:migrate

# Run both apps
npm run dev
```

- **Web:** http://localhost:5173
- **API:** http://localhost:4000/api/v1

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start API + Web concurrently |
| `npm run dev:web` | Frontend only |
| `npm run dev:api` | Backend only |
| `npm run build` | Build all workspaces |
| `npm run db:migrate` | Run Prisma migrations |
| `npm run db:studio` | Open Prisma Studio |

## User Roles

- **Candidate** — profile, apply, AI resume & interview tools
- **Recruiter** — post jobs, review applications, schedule interviews
- **Admin** — platform administration

## API Endpoints (v1)

| Method | Path | Description |
|--------|------|-------------|
| GET | `/health` | Health check |
| POST | `/auth/register` | Register |
| POST | `/auth/login` | Login |
| POST | `/auth/refresh` | Refresh access token |
| POST | `/auth/logout` | Logout |
| GET | `/auth/me` | Current user |

Additional modules (jobs, applications, companies, interviews, AI) are scaffolded and ready for implementation.

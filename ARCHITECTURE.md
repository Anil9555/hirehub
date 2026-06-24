# HireHub AI — Architecture

Production-grade AI-powered Job Portal monorepo.

## Monorepo Layout

```
hirehub-ai/
├── apps/
│   ├── api/          # Express REST API (Clean Architecture)
│   └── web/          # React SPA (Feature-Based)
├── packages/
│   └── types/        # Shared TypeScript types & enums
├── package.json      # npm workspaces root
└── ARCHITECTURE.md
```

## Architecture Decisions

### 1. Monorepo (npm workspaces)

**Why:** Single repo for API, web, and shared types keeps contracts in sync, simplifies CI/CD, and enables atomic cross-app changes.

**Trade-off:** Slightly more setup than two repos; acceptable for a product team shipping frontend + backend together.

### 2. Backend — Clean Architecture + Feature Modules

Each domain module follows **Controller → Service → Repository**:

| Layer        | Responsibility                                      |
|-------------|------------------------------------------------------|
| Controller  | HTTP: parse request, call service, send response     |
| Service     | Business logic, orchestration, authorization rules   |
| Repository  | Data access only (Prisma queries)                    |
| DTO         | Input/output validation & type-safe contracts        |

**Why:** SOLID-friendly separation. Services are testable without HTTP; repositories can be swapped (e.g. for caching).

**Flow:**
```
Request → Middleware → Controller → Service → Repository → PostgreSQL
                              ↓
                         DTO validation (Zod)
```

### 3. Frontend — Feature-Based Structure

```
features/{auth,jobs,...}/
  components/   # Feature-specific UI
  hooks/        # Feature-specific hooks
  api/          # TanStack Query keys + API calls
  schemas/      # Zod schemas
  types/        # Feature types
shared/         # Reusable across features
app/            # Router, providers, global store
```

**Why:** Colocation by domain scales better than type-based folders (`components/`, `hooks/` at root). New features are self-contained.

### 4. State Management Split

| Concern              | Tool              |
|---------------------|-------------------|
| Server/async state  | TanStack Query    |
| Client UI state     | Zustand           |
| Forms               | React Hook Form + Zod |

**Why:** TanStack Query owns caching, refetch, and loading for API data. Zustand stays minimal (auth session, UI prefs). Avoids Redux boilerplate for mostly server-driven data.

### 5. Authentication — JWT (access + refresh)

- **Access token:** Short-lived (15m), sent in `Authorization: Bearer`
- **Refresh token:** HttpOnly cookie, rotated on use
- **Password:** bcrypt (12 rounds)

**Why:** Stateless API scales horizontally; refresh cookie reduces XSS exposure vs storing refresh tokens in localStorage.

### 6. Database — PostgreSQL + Prisma

- Relational data (users, jobs, applications, interviews) fits PostgreSQL
- Prisma: type-safe queries, migrations, schema as source of truth
- Enums for `Role`, `ApplicationStatus`, `JobStatus`, `InterviewStatus`

### 7. File Storage — Cloudinary (primary) / S3 (alternative)

Abstraction via `IStorageService` in `shared/services/storage/` so provider can be swapped via env.

### 8. AI Services — Adapter Pattern

```
IAiService
  ├── analyzeResume()
  ├── generateInterviewPrep()
  └── recommendJobs()
```

Implementations call OpenAI/Anthropic/etc. behind env-configured adapter. Keeps AI vendor swappable.

### 9. Security Checklist

- Helmet, CORS whitelist, rate limiting
- Zod validation on all inputs (DTOs)
- Role-based middleware (`authorize('RECRUITER')`)
- Prisma parameterized queries (no raw SQL injection)
- Secrets in `.env` only (never committed)

### 10. Code Splitting (Frontend)

- Route-level `React.lazy()` + `Suspense`
- Vendor chunks via Vite manualChunks (future optimization)

## User Roles & Access

| Role       | Capabilities                                      |
|-----------|---------------------------------------------------|
| CANDIDATE | Profile, apply, track applications, AI tools      |
| RECRUITER | Post jobs, review applications, schedule interviews |
| ADMIN     | Manage users, companies, platform settings        |

## API Versioning

All routes prefixed: `/api/v1/`

## Environment Variables

See `apps/api/.env.example` and `apps/web/.env.example`.

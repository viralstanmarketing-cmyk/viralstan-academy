# Viralstan Academy Website (`viralstanacademy.com`)

Split full-stack application for **Viralstan Academy**:
- **`frontend/`**: Next.js 16 (App Router, TypeScript, Tailwind CSS v4, `lucide-react`, `motion`, `gsap`)
- **`backend/`**: Node.js + Express 5 + TypeScript + Prisma 7 + PostgreSQL REST API (handles all database access, Zod validation, rate limiting, and JWT/cookie admin authentication)

---

## Project Structure

```text
.
├── backend/                  # Express + TypeScript + Prisma REST API (port 4000)
│   ├── prisma/
│   │   ├── schema.prisma     # PostgreSQL schema (Category, Course, Enquiry, Post, AdminUser)
│   │   └── seed.ts           # Seeds 5 categories, 33 courses, 3 blog posts, and AdminUser
│   ├── src/
│   │   ├── config/env.ts
│   │   ├── lib/              # Prisma client, repository, Zod validation, rate limiter, JWT
│   │   ├── middleware/       # Auth guard & error handler
│   │   ├── routes/           # /api/* public, /api/auth/*, /api/admin/*
│   │   ├── app.ts            # Express app + CORS + Helmet + cookie-parser
│   │   └── index.ts
│   ├── .env.example
│   └── package.json
│
└── frontend/                 # Next.js 16 App Router UI (port 3000)
    ├── src/
    │   ├── app/              # Home, Courses, Course Detail, About, Blog, Contact, Legal, Admin
    │   ├── components/       # GSAP Hero & Marquee, Framer Motion Slider & Catalog, Forms, Admin UI
    │   ├── lib/              # REST API client & academy config
    │   └── proxy.ts          # Route guard calling backend /api/auth/me
    ├── .env.example
    └── package.json
```

---

## Prerequisites

- **Node.js** `20.9+` (tested on `v22.23.2`)
- **PostgreSQL** database (e.g. Neon) — optional in local development (if `DATABASE_URL` is blank, the backend automatically uses a local JSON fallback store in `backend/.data/dev-store.json` initialized from seed data).

---

## Running Locally (Two Terminals)

### 1. Start the Backend (`backend/`)

```bash
cd backend
npm install
cp .env.example .env
```

Edit `backend/.env`:
- Set `DATABASE_URL` to your PostgreSQL/Neon connection string (or leave blank in local dev to use the automatic JSON fallback store).
- Set a strong `JWT_SECRET` (32+ characters).
- Verify `CORS_ORIGINS="http://localhost:3000,http://127.0.0.1:3000"`.

If using PostgreSQL, push the schema and seed initial data:

```bash
npm run prisma:generate
npm run prisma:push
npm run prisma:seed
```

Start the backend dev server (defaults to `http://localhost:4000`):

```bash
npm run dev
```

### 2. Start the Frontend (`frontend/`)

In a second terminal:

```bash
cd frontend
npm install
cp .env.example .env.local
```

Verify `frontend/.env.local` points to your running backend:
- `BACKEND_URL="http://localhost:4000"`
- `NEXT_PUBLIC_API_URL="http://localhost:4000"`

Start the Next.js dev server (defaults to `http://localhost:3000`):

```bash
npm run dev
```

Open `http://localhost:3000` for the public website and `http://localhost:3000/admin/login` for the staff portal.

---

## Production Build & Start

### Backend

```bash
cd backend
npm run prisma:generate
npm run build
npm start
```

### Frontend

```bash
cd frontend
npm run build
npm start
```

> **Cross-domain production note**: If `frontend` and `backend` are hosted on different domains (e.g. `viralstanacademy.com` and `api.viralstanacademy.com`), set `CORS_ORIGINS="https://viralstanacademy.com"` and `COOKIE_CROSS_SITE="true"` in `backend/.env` (over HTTPS).

---

## Backend REST API Endpoints

- `GET /api/health` — Service & database connectivity status
- `GET /api/categories` — Published course categories
- `GET /api/courses` — Published courses (supports `?category=`, `?q=`, `?featured=true`)
- `GET /api/courses/:slug` — Single published course detail
- `GET /api/posts` — Published blog posts
- `GET /api/posts/:slug` — Single published blog article
- `POST /api/enquiries` — Validated, honeypot- and rate-limit-protected enquiry submission
- `POST /api/auth/login` — Staff credentials login (issues HttpOnly JWT cookie)
- `POST /api/auth/logout` — Clears admin session cookie
- `GET /api/auth/me` — Returns authenticated admin user
- `GET /api/admin/overview` — Protected admin dashboard payload
- `POST /api/admin/courses` & `PATCH /api/admin/courses/:id` — Create, edit, or hide/publish courses
- `PATCH /api/admin/enquiries/:id` — Update enquiry status (`NEW`, `CONTACTED`, `ENROLLED`) & notes
- `POST /api/admin/posts` & `PATCH /api/admin/posts/:id` — Create or edit blog posts

---

## Pre-Launch Configuration Checklist

- **Brand Tokens & Logo**: Replace CSS variables in `frontend/src/app/globals.css` and the SVG mark in `frontend/src/components/BrandLogo.tsx` with the exact `viralstan.com` assets.
- **Contact, Campus & Trainers**: Update `frontend/.env.local` and `frontend/src/lib/site-config.ts`.
- **Courses & Fees**: Confirm launch courses and pricing via `/admin` (or update `backend/src/lib/seed-data.ts` before seeding).
- **Admin Credentials**: Change `ADMIN_SEED_PASSWORD` in `backend/.env` before running `npm run prisma:seed` in production.

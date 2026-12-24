# Viralstan Academy Website (`viralstanacademy.com`)

Split full-stack application for **Viralstan Academy**:
- **`frontend/`**: Next.js 16 (App Router, TypeScript, Tailwind CSS v4 via `@tailwindcss/postcss` + Webpack, `lucide-react`, `motion`, `gsap`)
- **`backend/`**: Node.js + Express 5 + TypeScript + `mysql2` (MySQL on Hostinger) REST API handling all database access via parameterized queries, Zod validation, rate limiting, and JWT/cookie admin authentication
- **`database/`**: SQL schema (`database/schema.sql`) and non-destructive course/category/blog seed data (`database/seed.sql`)

---

## Project Structure

```text
.
├── backend/                  # Express + TypeScript + mysql2 REST API (port 4000)
│   ├── src/
│   │   ├── config/env.ts
│   │   ├── lib/
│   │   │   ├── db.ts         # Single shared mysql2 connection pool reading DATABASE_URL
│   │   │   ├── repository.ts # Parameterized SQL queries (and dev JSON fallback if DATABASE_URL unset)
│   │   │   ├── auth-jwt.ts   # Signed JWT session + HttpOnly cookie helpers
│   │   │   ├── rate-limit.ts # Sliding-window IP rate limiter
│   │   │   └── validation.ts # Zod input schemas
│   │   ├── middleware/       # Auth guard & error handler
│   │   ├── routes/           # /api/* public, /api/auth/*, /api/admin/*
│   │   ├── scripts/
│   │   │   └── seed-admin.ts # Seeds/updates the hashed AdminUser in MySQL
│   │   ├── app.ts            # Express app + CORS + Helmet + cookie-parser
│   │   └── index.ts
│   ├── .env.example
│   └── package.json
│
├── database/
│   ├── schema.sql            # Non-destructive CREATE TABLE IF NOT EXISTS for MySQL
│   ├── seed.sql              # Non-destructive INSERT ... ON DUPLICATE KEY UPDATE for categories, courses & posts
│   └── migrations/
│       └── 001_add_course_image_url.sql # Non-destructive migration adding courses.image_url
│
└── frontend/                 # Next.js 16 App Router UI (port 3000)
    ├── src/
    │   ├── app/              # Home, Courses, Course Detail, About, Blog, Contact, Legal, Admin
    │   ├── components/       # GSAP Hero & Marquee, Framer Motion Slider & Catalog, Forms, Admin UI
    │   ├── lib/              # REST API client & academy config
    │   └── proxy.ts          # Route guard calling backend /api/auth/me
    ├── .env.example
    ├── postcss.config.mjs
    └── package.json
```

---

## Prerequisites

- **Node.js** `20.9+` (tested on `v22.23.2`)
- **MySQL** database (e.g. Hostinger MySQL / MariaDB) — optional in local development (if `DATABASE_URL` is blank, the backend uses a local JSON fallback store in `backend/.data/dev-store.json` initialized from seed data).

---

## Database Setup (Hostinger MySQL)

1. In Hostinger hPanel → **Databases → Management**, create a MySQL database and user, and copy your credentials into `backend/.env`:
   ```env
   DATABASE_URL="mysql://DB_USER:DB_PASSWORD@DB_HOST:3306/DB_NAME"
   ```
2. Open **phpMyAdmin** (or `mysql` CLI) and import/run:
   1. `database/schema.sql` (creates `categories`, `courses`, `enquiries`, `posts`, and `admin_users` safely with `IF NOT EXISTS`)
   2. `database/migrations/001_add_course_image_url.sql` (only needed when upgrading an existing database created before course thumbnails)
   3. `database/seed.sql` (upserts the 5 categories, 33 courses, and 3 blog posts without deleting existing rows)
3. Seed your staff admin login account (hashed with `bcryptjs`) from `backend/`:
   ```bash
   cd backend
   npm run db:seed-admin
   ```

---

## Running Locally (Two Terminals)

### 1. Start the Backend (`backend/`)

```bash
cd backend
npm install
cp .env.example .env
```

Edit `backend/.env`:
- Set `DATABASE_URL` to your MySQL connection string (or leave blank in local dev to use the automatic JSON fallback store).
- Set a strong `JWT_SECRET` (32+ characters).
- Verify `CORS_ORIGINS="http://localhost:3000,http://127.0.0.1:3000"`.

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

## Production Build & Deployment (Hostinger)

### Backend

```bash
cd backend
npm install
npm run build
npm start
```

### Frontend

`frontend/package.json` uses `next build --webpack` with `@tailwindcss/postcss` so it builds cleanly on Hostinger's Node.js hosting environment without requiring native Turbopack bindings.

```bash
cd frontend
npm install
npm run build
npm start
```

> **Hostinger Git Deployment Note**: Set the **Root directory** of the frontend web app to `frontend`, keep Node.js at `22.x`, and set `BACKEND_URL` and `NEXT_PUBLIC_API_URL` in Hostinger Environment Variables. If `frontend` and `backend` are hosted on different domains, set `CORS_ORIGINS` and `COOKIE_CROSS_SITE="true"` in `backend/.env` (over HTTPS). For persistent uploaded course thumbnails that survive Git redeployments, set `UPLOAD_DIR` in `backend/.env` to a directory outside the Git deployment folder (e.g. `/home/USERNAME/viralstan-uploads`) and `PUBLIC_BASE_URL` to your backend domain (e.g. `https://api.viralstanacademy.com`).

---

## Backend REST API Endpoints

- `GET /api/health` — Service & MySQL connectivity status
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
- `POST /api/admin/uploads/course-thumbnail` — Upload JPG, PNG, or WebP course thumbnail (max 5 MB)
- `POST /api/admin/courses`, `PATCH /api/admin/courses/:id`, & `DELETE /api/admin/courses/:id` — Create, edit, hide/publish, or delete courses
- `GET /api/admin/enquiries`, `PATCH /api/admin/enquiries/:id`, & `DELETE /api/admin/enquiries/:id` — List, update status/notes (`NEW`, `CONTACTED`, `ENROLLED`), or delete enquiries
- `POST /api/admin/posts`, `PATCH /api/admin/posts/:id`, & `DELETE /api/admin/posts/:id` — Create, edit, or delete blog posts

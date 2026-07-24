# CMS Project

A full-stack Content Management System with a public site and an authenticated admin panel for managing page content, built with Next.js, Express, Prisma, and PostgreSQL (Supabase).

## Tech Stack

- **Frontend**: Next.js 14 (App Router) + TypeScript + Redux Toolkit (RTK Query for API state) + Tailwind CSS
- **Backend**: Express.js + Prisma ORM
- **Database**: PostgreSQL (hosted on Supabase, using connection pooling)
- **Auth**: JWT stored in httpOnly cookies (access token)
- **Rich content**: block-based JSON schema (heading, paragraph, list, table, equation, callout, divider) rendered via KaTeX for math and a custom block renderer for everything else

## Architecture Overview

- **Pages** and **Sections** are separate models: a Page is a routable entity (e.g. `/about`); each Page has one or more Sections; each Section holds an ordered array of typed content **blocks** stored as JSON.
- This block-based design lets the CMS support rich content (nested lists, tables, equations, mixed content) without rigid, single-purpose database columns.
- The **public site** fetches only published pages via unauthenticated `/api/public/*` routes.
- The **admin panel** (`/admin/*`) is protected by JWT-based auth middleware and manages pages/sections/blocks via `/api/pages/*` routes.
- Redux Toolkit + RTK Query manage all server-state caching (pages, sections, auth session) with automatic cache invalidation on writes.

## Setup Instructions

### Prerequisites
- Node.js 18+
- A PostgreSQL database (Supabase recommended — free tier works)

### Backend
```bash
cd backend
npm install
cp .env.example .env   # then fill in your real DATABASE_URL, DIRECT_URL, JWT_SECRET
npx prisma generate
npx prisma migrate deploy
node prisma/seed.js
npm run dev
```
Backend runs on `http://localhost:5000`.

### Frontend
```bash
cd frontend
npm install
cp .env.example .env.local   # NEXT_PUBLIC_API_URL should point to your backend
npm run dev
```
Frontend runs on `http://localhost:3000`.

## Seed / Demo Credentials
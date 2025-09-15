
# Buyer Lead Intake App (Scaffold)

Tech stack:
- Next.js (App Router) + TypeScript
- Prisma + PostgreSQL (migrations)
- Zod for validation
- Demo auth (simple)
- CSV import/export (papaparse)
- Jest test example

## Setup

1. Copy `.env.example` to `.env` and set `DATABASE_URL`.
2. Install:
```bash
npm install
```
3. Run migrations:
```bash
npx prisma migrate dev --name init
```
4. Seed (optional):
```bash
npm run seed
```
5. Run dev:
```bash
npm run dev
```

## What’s included
- Prisma schema with enums and relations.
- Next.js App Router pages: `/buyers`, `/buyers/new`, `/buyers/[id]`.
- Zod validation on client/server.
- CSV import/export utilities.
- Demo auth stub in `src/lib/auth.ts`.
- One Jest unit test for the validator.
- Edit Buyer detail is not done.
- Pagination is not entirely done.

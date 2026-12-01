# University Service Evaluation System

QR-based university service evaluation platform.

## Core rule

Every office can have an **office QR code** and every worker can have an **individual worker QR code**.

- Office QR -> identifies the office; student selects the worker who served them.
- Worker QR -> identifies both the office and the specific worker.

Students do not need accounts.

## Stack

- Next.js + TypeScript
- React
- PostgreSQL
- Prisma ORM
- QRCode package
- Zod for validation
- Deployable to Vercel/Node hosting with PostgreSQL

## Start

```bash
npm install
cp .env.example .env
npx prisma generate
npx prisma migrate dev --name init
npm run dev
```

Open http://localhost:3000.

## Administrator login

The admin area uses email and password credentials from the Prisma `User` table. After configuring `DATABASE_URL` in `.env` and applying the Prisma migration, run this from an interactive terminal:

```bash
npm run create-admin
```

The script loads `.env`, prompts for the administrator email and a password (input is hidden), then creates the account. The default name is “University Administrator.” Alternatively, set `ADMIN_EMAIL`, `ADMIN_NAME`, and `ADMIN_PASSWORD` in the process environment before running the command.

Set `AUTH_SECRET` in `.env` to a long, random value before deployment. Admin pages and admin API routes require a valid session. Public student evaluations remain available without login. There is no public account registration.

Persistent office/worker CRUD screens, Prisma-backed evaluation submission, rate limiting, PDF/CSV export, and production QR rendering are still prototype work and should be completed before production deployment.

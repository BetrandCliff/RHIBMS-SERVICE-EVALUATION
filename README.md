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
Open https://rhibms-evaluation-system.betrandcliff.workers.dev

## Administrator login

The admin area uses email and password credentials from the Prisma `User` table. After configuring `DATABASE_URL` in `.env` and applying the Prisma migration, run this from an interactive terminal:

```bash
npm run create-admin
```

The script loads `.env`, prompts for the administrator email and a password (input is hidden), then creates the account. The password must be at least 8 characters and include a special character. The default name is “University Administrator.” Alternatively, set `ADMIN_EMAIL`, `ADMIN_NAME`, and `ADMIN_PASSWORD` in the process environment before running the command.

Set `AUTH_SECRET` in `.env` to a long, random value before deployment. Admin pages and admin API routes require a valid session. Public student evaluations remain available without login. There is no public account registration.

## Deploy to Cloudflare Workers

This server-rendered Next.js app deploys to Cloudflare Workers using the OpenNext adapter and keeps PostgreSQL as its database. Prisma uses Neon's serverless HTTP adapter so database queries run in the Workers runtime.

1. Make sure `.env` contains your rotated PostgreSQL `DATABASE_URL` and a strong `AUTH_SECRET`. Do not commit `.env`.
2. Apply the database migration to your configured database with `npx prisma migrate dev --name init`.
3. Authenticate Wrangler with `npx wrangler login`.
4. Add the production secrets. Each command prompts securely; enter the values from your local `.env` without pasting them into source control:

   ```bash
   npx wrangler secret put DATABASE_URL
   npx wrangler secret put AUTH_SECRET
   ```

5. Deploy with `npm run deploy`. The app will be available at the `workers.dev` URL Wrangler prints.

For a local Workers-runtime preview, put development-only values in the ignored `.dev.vars` file, then run `npm run preview`. Do not use production secrets for local preview.

Persistent office/worker CRUD screens, Prisma-backed evaluation submission, rate limiting, PDF/CSV export, and production QR rendering are still prototype work and should be completed before production deployment.

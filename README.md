# TokenTrim

TokenTrim is a free LLM API cost optimizer concept for developers and teams. It estimates current spend and identifies potential savings from model selection, routing, prompt caching, batch pricing, and Meterline's assumed committed-capacity discount.

## Status

Day 1 scaffold. Features are intentionally staged across the six-day assignment window; do not represent placeholder endpoints as complete.

## Quick start

Requirements: Node.js 22+ and npm.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000. The health endpoint is http://localhost:3000/api/health.

## Environment variables

See `.env.example`. All provider keys and privileged Supabase credentials must remain server-side and must never use the `NEXT_PUBLIC_` prefix.

## Planned architecture

- `src/app`: Next.js App Router pages and route handlers.
- `src/components`: reusable UI components grouped by feature.
- `src/lib/cost-engine`: pure deterministic calculations.
- `src/lib/pricing`: dated provider pricing catalogue.
- `src/lib/ai`: server-side natural-language workload extraction.
- `src/lib/validation`: Zod schemas for all untrusted inputs.
- `src/lib/db`: Supabase access.
- `tests`: unit and validation tests.

## Decisions (initial)

1. Next.js App Router keeps the UI, server routes, and Open Graph image endpoint in one deployable application.
2. TypeScript is used to make workload and pricing contracts explicit.
3. Cost calculations are isolated as pure deterministic functions; an LLM is only used for natural-language intake.
4. The user sees results before email capture; no account is required.
5. Pricing is stored as dated, sourced snapshots so estimates can be audited and reproduced.

## Deployment

Deploy the repository to Vercel after configuring the server-side environment variables. Deployment instructions will be completed after the MVP is implemented.


# TokenTrim

TokenTrim is an LLM API cost optimization tool that helps developers understand their AI workload spending and explore potential savings. It supports workload analysis, AI-powered intake, deterministic cost calculations, model recommendations, and shareable reports.

## Live Demo

https://token-trim-qq24.vercel.app/

## Screenshots

### Homepage
![TokenTrim Homepage](screenshots/homepage.png)

### Workload Audit
![Workload Audit](screenshots/audit.png)

### Cost Optimization Results
![Optimization Results](screenshots/results.png)

## Tech Stack

- Next.js and TypeScript
- React and Tailwind CSS
- Supabase
- Google Gemini API
- Zod
- Vitest
- GitHub Actions

## Run Locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Testing

```bash
npm run lint
npm run typecheck
npm test
npm run build
```

## Environment Variables

Configure the required environment variables in `.env.local`.
See the environment variable setup in the project configuration. Never commit secret values.

## Engineering Decisions

1. Used Next.js App Router for frontend and server-side API routes.
2. Used TypeScript and Zod for structured data and validation.
3. Kept financial calculations deterministic rather than using an LLM.
4. Used Supabase for report and lead storage.
5. Added automated tests and GitHub Actions CI to improve reliability.

## Demo Video

[Add your actual demo video link here]

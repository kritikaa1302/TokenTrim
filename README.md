# TokenTrim

**Trim your tokens. Slash your AI costs.**

TokenTrim is a developer-focused LLM API cost optimization platform that helps teams understand their AI workload spending and explore potential savings. It combines structured workload analysis, AI-powered intake, deterministic cost calculations, model recommendations, and shareable audit reports.

## Live Application

**Live demo:** https://token-trim-qq24.vercel.app/

**GitHub repository:** https://github.com/kritikaa1302/TokenTrim

**Demo video:** https://drive.google.com/file/d/19zLrn69MDviNSjuaf1BUL1hwgE0FCMyX/view?usp=sharing

## Screenshots

### Homepage

![TokenTrim Homepage](screenshots/homepage1.png)

### Workload Audit

![TokenTrim Workload Audit](screenshots/audit1.png)

### Cost Optimization Results

![TokenTrim Cost Optimization Results](screenshots/results.png)

## Features

- **Workload analysis:** Add multiple AI workloads with provider, model, task type, request volume and token usage.
- **Six provider options:** OpenAI, Anthropic, Google Gemini, Mistral, DeepSeek and Groq.
- **AI-powered intake:** Describe an AI workload in plain English and convert it into structured workload data.
- **Editable AI output:** Review and edit inferred fields before calculating costs.
- **Deterministic cost engine:** Calculate baseline spending and estimate potential savings.
- **Optimization analysis:** Explore model alternatives, prompt caching and batch processing where supported.
- **Model recommendations:** Compare candidate models against workload requirements and quality assumptions.
- **Meterline scenario:** Explore a separate committed-capacity pricing scenario using an assumed 20% discount.
- **Shareable reports:** Save and share audit results using a public report URL.
- **Lead capture:** Collect interest through a lead form.

## How it works

1. Add your existing LLM workloads or describe them using the AI intake.
2. Review the extracted workload information and correct any inferred values.
3. Calculate current estimated monthly API spending.
4. Explore model recommendations and supported optimization opportunities.
5. Compare estimated current and optimized spending.
6. Save and share the report.

## Technology Stack

| Area | Technology |
|---|---|
| Framework | Next.js App Router |
| Language | TypeScript |
| UI | React, Tailwind CSS |
| Validation | Zod |
| AI intake | Google Gemini API |
| Database | Supabase |
| Email notifications | Resend |
| Testing | Vitest |
| CI/CD | GitHub Actions |
| Deployment | Vercel |

## Run Locally

### Prerequisites

- Node.js and npm
- A Supabase project for database-backed functionality
- A Gemini API key for AI-powered intake
- A Resend API key if email notifications are enabled

### Installation

```bash
git clone https://github.com/kritikaa1302/TokenTrim.git
cd TokenTrim
npm install
```

Create a `.env.local` file in the project root and configure the required environment variables.

### Environment Variables

Use `.env.example` as the reference for the exact configuration.

The application uses the following configuration names:

```env
NEXT_PUBLIC_APP_URL=
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SECRET_KEY=
RESEND_API_KEY=
LEAD_NOTIFICATION_EMAIL=
RATE_LIMIT_SECRET=
```

Use the exact names required by your current `.env.example` and application code. Do not commit actual secret values.

### Start the development server

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

## Testing

Run the project checks:

```bash
npm run lint
npm run typecheck
npm test
npm run build
```

See [TESTS.md](TESTS.md) for test coverage and known testing limitations.

## Engineering Decisions and Trade-offs

### 1. Deterministic cost calculations

The financial calculation engine uses application logic rather than asking an LLM to calculate prices.

**Trade-off:** Results are reproducible and testable, but the pricing catalogue needs manual maintenance when providers change their rates.

### 2. AI for intake, not financial decisions

Gemini converts natural-language descriptions into structured workload information. The application validates the generated output before using it.

**Trade-off:** Users get a faster way to enter workloads, but AI extraction can still make mistakes and requires review and fallback handling.

### 3. Centralized model and pricing catalogue

Provider and model information is maintained in a centralized application catalogue.

**Trade-off:** This makes recommendations consistent, but newly released models and pricing changes are not automatically reflected without catalogue updates.

### 4. Supabase for persistence

Supabase stores shareable reports and lead information.

**Trade-off:** This reduces the amount of custom backend infrastructure, but production reliability depends on database configuration, access policies and service availability.

### 5. Server-side AI integration

The Gemini API is called through a server-side route rather than exposing the provider key in browser code.

**Trade-off:** This protects provider credentials from direct client exposure, but introduces server-side latency and requires careful request limits and budget controls.

## Project Documentation

| Document | Description |
|---|---|
| [ARCHITECTURE.md](ARCHITECTURE.md) | System design and architecture |
| [BUILD_LOG.md](BUILD_LOG.md) | Six-day development log |
| [CUSTOMER_CONVERSATIONS.md](CUSTOMER_CONVERSATIONS.md) | Preliminary customer research and interview validation |
| [TESTS.md](TESTS.md) | Automated test coverage |
| [PRICING_SOURCES.md](PRICING_SOURCES.md) | Provider pricing references and assumptions |
| [MODEL_TIERS.md](MODEL_TIERS.md) | Model quality tiers and recommendation assumptions |
| [PROMPTS.md](PROMPTS.md) | AI intake prompts and output structure |
| [RETRO.md](RETRO.md) | Project retrospective |
| [GTM.md](GTM.md) | Go-to-market strategy |
| [UNIT_ECONOMICS.md](UNIT_ECONOMICS.md) | Illustrative unit economics |
| [LANDING_COPY.md](LANDING_COPY.md) | Landing page messaging |
| [METRICS.md](METRICS.md) | Product metrics |
| [AGENTS.md](AGENTS.md) | Repository-level development guidance |

## Limitations

- Cost estimates depend on the accuracy and freshness of the configured provider pricing catalogue.
- Model quality tiers are application-level heuristics, not guarantees of equivalent model performance.
- Actual savings depend on workload characteristics, provider capabilities and real-world usage.
- AI-generated workload fields should be reviewed before relying on the resulting estimates.
- The Meterline scenario is an illustrative pricing assumption, not a confirmed commercial offer.

## License

This project was developed as part of a software product-building assignment.

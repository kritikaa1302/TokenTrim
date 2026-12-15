# TokenTrim

<<<<<<< HEAD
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
=======
### Trim your tokens. Slash your AI costs.

**TokenTrim is a developer-focused LLM API cost optimization platform designed to help engineering teams understand their AI spending, discover more cost-effective model alternatives, and identify opportunities to reduce API expenses.**

> Built as part of the Web Development Intern — Round 1 assignment for Credex. The product is designed around Meterline, a fictional company offering committed-use LLM API capacity and intelligent model routing.

---

## Project Overview

Most development teams continue using the same LLM model even when cheaper alternatives could handle certain workloads effectively.

TokenTrim aims to solve this problem by providing a simple way to analyze LLM usage and estimate potential cost savings.

Users will be able to:

- Describe their LLM workloads using plain English or a structured form.
- Calculate their current monthly API expenditure.
- Compare models across multiple LLM providers.
- Identify optimization opportunities through model downgrading, intelligent routing, prompt caching, and batch processing.
- Estimate potential monthly and annual savings.
- Generate and share optimization reports.

The application will use AI for structured workload extraction, while all cost calculations and savings recommendations will be handled by deterministic, testable code.

## 🎯 Problem Statement

LLM API costs can increase significantly as applications scale. Teams often:

- Use expensive models for simple classification and extraction tasks.
- Overlook cheaper models that may satisfy their quality requirements.
- Miss opportunities to benefit from prompt caching.
- Avoid batch processing even when workloads do not require immediate responses.
- Lack visibility into the financial impact of different model choices.

TokenTrim aims to make these optimization opportunities easier to identify and evaluate.

## 🛠️ Technology Stack

| Category | Technology |
|---|---|
| Frontend | Next.js, React, TypeScript |
| Styling | Tailwind CSS |
| Backend | Next.js App Router / Route Handlers |
| Database | Supabase PostgreSQL |
| AI Integration | Google Gemini API |
| Validation | Zod |
| Form Management | React Hook Form |
| Charts | Recharts |
| Email | Resend |
| Testing | Vitest |
| Deployment | Vercel |
| Version Control | Git and GitHub |
| CI/CD | GitHub Actions |

## 🏗️ Project Architecture

The application follows a modular architecture using the Next.js App Router.

```text
TokenTrim
│
├── Frontend
│   ├── Landing Page
│   ├── Workload Input
│   ├── Results Dashboard
│   └── Public Reports
│
├── Backend
│   ├── API Route Handlers
│   ├── AI Workload Extraction
│   ├── Input Validation
│   └── Report Management
│
├── Business Logic
│   ├── Cost Calculation Engine
│   ├── Model Recommendations
│   ├── Pricing Catalogue
│   └── Savings Optimization
│
└── Integrations
    ├── Gemini API
    ├── Supabase
    ├── Resend
    └── Vercel OG
```

### Core Optimization Strategy

The planned cost optimization engine applies the following sequence:

1. Model downgrade — identify cheaper models that satisfy the required quality tier.
2. Intelligent routing — route suitable requests to smaller models.
3. Prompt caching — reduce costs associated with repeated input tokens.
4. Batch processing — apply eligible batch pricing to requests that can wait.
5. Committed capacity — apply Meterline's assumed additional 20% discount.

Each optimization stage will calculate incremental savings to avoid double-counting.

## 📁 Project Structure

```text
src/
├── app/
│   ├── api/
│   │   ├── health/
│   │   ├── intake/
│   │   └── reports/
│   ├── report/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
│
├── components/
│   ├── layout/
│   ├── workload/
│   ├── results/
│   └── ui/
│
├── lib/
│   ├── ai/
│   ├── cost-engine/
│   ├── db/
│   ├── email/
│   ├── pricing/
│   └── validation/
│
└── types/
```

Additional directories:

- `tests/` — automated tests.
- `docs/` — supporting project documentation.
- `.github/workflows/` — CI/CD configuration.

## ✅ Development Progress

**Day 1 — 15 December 2026**

Initial project setup and application foundation.

| Task | Status |
|---|---|
| Project initialization | Completed |
| Next.js and TypeScript setup | Completed |
| Dependency installation | Completed |
| Initial landing page | Completed |
| API health endpoint | Completed |
| Local development server | Verified |
| Project architecture | Defined |
| GitHub repository | Pending |
| Cost optimization engine | Planned |
| AI workload extraction | Planned |
| Database integration | Planned |
| Results dashboard | Planned |
| Email integration | Planned |
| Shareable reports | Planned |

### Day 1 Implementation Details

- Initialized the TokenTrim project using Next.js and TypeScript.
- Configured the development environment.
- Created the initial landing page with the TokenTrim brand identity.
- Implemented a basic API health endpoint.
- Verified the local application at `http://localhost:3000`.
- Verified the health endpoint at `http://localhost:3000/api/health`.
- Organized the initial project structure for future feature development.

The application currently runs locally. Further features are being developed incrementally.

## ⚙️ Getting Started

### Prerequisites

- Node.js 22 or later.
- npm.
- Git.
- A code editor such as Visual Studio Code.

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Navigate to the project

```bash
cd tokentrim
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env.local` file in the project root.

Refer to `.env.example` for the required variable names.

```env
GEMINI_API_KEY=
SUPABASE_URL=
SUPABASE_SERVICE_ROLE_KEY=
RESEND_API_KEY=
RESEND_FROM_EMAIL=
APP_URL=http://localhost:3000
```

Keep all API keys and privileged credentials server-side. Never commit `.env.local` or expose secret credentials through client-side code.

### 5. Start the development server

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

### 6. Verify the API

```text
http://localhost:3000/api/health
```

Expected response:

```json
{
  "status": "ok",
  "service": "tokentrim"
}
```

## 🧪 Testing and Code Quality

The project is configured for:

```bash
npm run lint
```

```bash
npm run typecheck
```

```bash
npm run test
```

```bash
npm run build
```

Automated tests for cost calculations, optimization interactions, and AI output validation will be added as the corresponding features are implemented.

## 🔐 Security Considerations

The planned implementation includes:

- Server-side API key management.
- Zod validation for untrusted inputs.
- Request length limits.
- IP-based rate limiting.
- A hard daily LLM API spending cap.
- Privacy-safe public reports.
- Protection against exposing personal information in shared URLs.

## 📚 Project Documentation

The repository includes dedicated documentation for:

- `ARCHITECTURE.md` — system design and technical decisions.
- `BUILD_LOG.md` — daily development progress.
- `PRICING_SOURCES.md` — official provider pricing references.
- `MODEL_TIERS.md` — model quality tiers and supporting evidence.
- `PROMPTS.md` — AI prompts and structured output schemas.
- `TESTS.md` — automated test coverage.
- `RETRO.md` — development reflection.
- `GTM.md` — go-to-market strategy.
- `UNIT_ECONOMICS.md` — business and financial assumptions.
- `CUSTOMER_CONVERSATIONS.md` — genuine user research.
- `LANDING_COPY.md` — product messaging.
- `METRICS.md` — product success metrics.

## ⚖️ Engineering Decisions

1. **Next.js App Router:** Chosen to keep the frontend, backend route handlers, and social-sharing image generation within one deployable application.

2. **TypeScript:** Used to establish explicit contracts for workloads, pricing data, and optimization results.

3. **Deterministic cost engine:** Financial calculations will use predictable, testable code rather than LLM-generated numbers.

4. **AI-assisted intake:** An LLM will convert natural-language descriptions into structured workload information. Extracted information will be validated and reviewed by the user.

5. **Privacy-first reporting:** Users will be able to view results before providing their email. Public reports will exclude private contact information.

## 🚀 Deployment

The planned production deployment platform is Vercel.

Deployment instructions and the live application URL will be added after production deployment and verification.

## 📸 Screenshots and Demo

Application screenshots and a demonstration video will be added as development progresses.

Planned screenshots:

- Landing page
- Workload input interface
- Cost optimization results
- Shareable report

## 👩‍💻 Author

**Kritika Grover**

B.Tech — Computer Science and Engineering

Project: TokenTrim — LLM Cost Optimizer

---

*Built with a focus on practical engineering, transparent cost calculations, and responsible AI integration.*
>>>>>>> 6eaac9cedc8a54a39de8402c24721e56fd4d4eb7

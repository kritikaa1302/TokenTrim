# Architecture

## System overview

```mermaid
flowchart TD
  U[Visitor] --> W[Next.js workload UI]
  W -->|plain-English text| A[Server intake route]
  A --> L[LLM structur# TokenTrim — System Architecture

## 1. System Overview

TokenTrim is built using Next.js and TypeScript. It accepts AI workload information through manual forms or natural-language descriptions, validates the workload data, and processes it through a deterministic pricing and optimization engine.

The LLM is used for structured workload extraction only. It does not calculate financial estimates or independently determine cost savings. Pricing, comparisons, and optimization calculations are handled by application logic.

### Architecture Diagram

```mermaid
flowchart TD
    U[User] --> UI[Next.js Frontend]

    UI -->|Manual workload| V[Zod Validation]
    UI -->|Natural language| API[AI Intake API Route]

    API --> GEM[Google Gemini API]
    GEM --> API
    API --> V

    V --> REVIEW[Workload Review]
    REVIEW --> ENGINE[Deterministic Pricing Engine]

    CAT[Provider and Pricing Catalogue] --> ENGINE

    ENGINE --> OPT[Optimization Engine]
    OPT --> RESULTS[Cost Comparison and Recommendations]

    RESULTS --> DB[Supabase]
    RESULTS --> SHARE[Shareable Report]
    RESULTS --> LEAD[Lead Capture API]

    LEAD --> DB
    LEAD --> EMAIL[Resend Email Service]
```

## 2. End-to-End Data Flow

### Step 1: Workload Input

Users can create workloads manually by selecting an AI provider, model, task type, and usage requirements.

Alternatively, users can describe their application and expected AI usage in plain English through the AI-powered intake feature.

### Step 2: AI-Powered Extraction

The server-side intake route sends the user's description to Google Gemini.

Gemini extracts structured workload information, which is validated against the application's Zod schema. Extracted and inferred information is presented for user review before calculations take place.

If AI extraction fails or returns invalid data, users can continue through the manual workload form.

### Step 3: Deterministic Cost Calculation

The pricing engine uses the selected provider, model, workload volume, input tokens, output tokens, and applicable pricing rules.

The engine calculates estimated current costs using the application's pricing catalogue.

Financial calculations are performed using TypeScript logic rather than asking an LLM to estimate prices.

### Step 4: Optimization

The optimization engine evaluates available cost-saving opportunities:

1. **Model downgrade:** Evaluate lower-cost models that meet the relevant workload requirements.
2. **Model routing:** Consider alternative model selection for eligible workloads.
3. **Prompt caching:** Apply eligible cached-input pricing.
4. **Batch processing:** Apply batch pricing where supported and applicable.
5. **Meterline scenario:** Calculate the impact of the assumed 20% committed-capacity discount.

The optimization process tracks incremental savings and eligibility to avoid double-counting overlapping optimization benefits.

### Step 5: Results and Reporting

The results dashboard presents:

- Estimated current cost.
- Optimized cost.
- Potential savings.
- Recommended model alternatives.
- Explanations for recommendations.
- Optimization breakdown.
- Meterline comparison.

Users can save and share reports through the report functionality.

### Step 6: Lead Capture

The application supports lead capture and stores submitted information in Supabase. Resend is used for email notifications.

## 3. Technology Stack and Rationale

| Technology | Purpose | Reason |
|---|---|---|
| Next.js | Frontend and server-side API routes | Provides an integrated application architecture |
| React | User interface | Component-based interface development |
| TypeScript | Application logic | Explicit types and safer data handling |
| Tailwind CSS | Styling | Consistent and responsive UI development |
| Google Gemini API | Natural-language workload extraction | Converts user descriptions into structured data |
| Zod | Schema validation | Validates external and user-provided data |
| Supabase | Database and persistence | Stores reports and lead information |
| Resend | Email delivery | Handles transactional notifications |
| Vitest | Automated testing | Tests pricing and validation logic |
| GitHub Actions | Continuous integration | Runs project checks on repository updates |
| Vercel | Deployment | Hosts the Next.js application |

## 4. Cost, Security and Reliability Controls

TokenTrim separates AI-based extraction from deterministic financial calculations to keep cost estimates predictable and testable.

The implementation includes:

- Server-side Gemini API integration to avoid exposing provider credentials in the browser.
- Input constraints and structured response validation.
- Manual workload entry as a fallback when AI intake is unavailable.
- Model and token limits for AI intake requests.
- Application-level API usage budgeting using Supabase reservation and reconciliation records.
- Server-side handling of API credentials.
- Automated tests for invalid workloads, malformed AI responses, pricing calculations, and optimization logic.

The application includes a daily AI budget-control mechanism designed around a $5 spending limit. Reservations are recorded before provider requests and reconciled against reported usage afterward. This is an application-level control, not a guarantee against every possible provider-side billing discrepancy or unreported usage.

The pricing catalogue uses documented provider pricing assumptions. Prices and model capabilities must be reviewed periodically because providers can change their rates and offerings.

## 5. Scaling to 10,000 Reports per Day

The current application is designed as an MVP. Supporting 10,000 reports per day would require additional infrastructure and performance validation.

The following improvements would be considered:

### Asynchronous Processing

Move expensive report-generation and email tasks into background jobs to avoid keeping user requests waiting for long-running operations.

### Database Optimization

Introduce appropriate indexes for report lookups, optimize database queries, and review connection pooling for higher concurrency.

### Pricing Catalogue Caching

Cache versioned pricing snapshots to avoid repeatedly loading unchanged pricing information.

### Queue-Based Email Delivery

Use a background queue for email notifications to separate report generation from email delivery.

### Observability

Introduce structured logging, error monitoring, latency tracking, and usage metrics to identify bottlenecks and API failures.

### Load Testing

Conduct load tests covering concurrent workload submissions, report generation, database operations, and AI intake before claiming support for 10,000 daily reports.

These are proposed scaling improvements, not claims of currently demonstrated production capacity.

## 6. Key Architectural Principle

The central design principle of TokenTrim is to use AI where natural-language understanding is valuable and deterministic application logic where financial accuracy and reproducibility matter.

This separation makes the system easier to test, explain, maintain, and improve.ed extraction]
  L --> Z[Zod validation]
  Z --> W
  W --> C[Deterministic cost engine]
  P[Dated pricing catalogue] --> C
  C --> R[Results and savings breakdown]
  R --> S[Supabase report storage]
  R --> E[Email capture]
  E --> M[Resend]
  S --> O[Public report and OG image]
```

## Core principle

The LLM is used only to convert plain-English workload descriptions into structured workload fields. It does not select recommendations or calculate costs. All pricing and savings calculations are deterministic TypeScript.

## Optimization sequence

1. Model downgrade.
2. Routing.
3. Prompt caching on the model remaining after downgrade/routing.
4. Batch pricing on eligible traffic.
5. Meterline committed-capacity discount (flat 20% assumption).

Each stage records its input cost, output cost, and incremental savings. Eligibility and provider-specific pricing rules must be explicit to prevent double-counting.

## Stack rationale

Next.js App Router consolidates UI, server-side API routes, and Open Graph image generation. TypeScript makes workload and price contracts explicit. Supabase stores leads and reports. Resend delivers transactional email. Vitest tests pure cost calculations and intake validation.

## Cost and latency controls

Planned controls: request length limits, IP rate limiting, strict structured output schema, model/token limits, timeout handling, manual fallback, and a hard daily provider spend cap. Implement and document exact limits before launch.

## Scaling to 10,000 reports/day

Revisit asynchronous report generation, database indexing and connection pooling, caching of immutable pricing snapshots, queue-backed email delivery, and observability. Validate with load tests before claiming capacity.

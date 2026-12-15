# Architecture

## System overview

```mermaid
flowchart TD
  U[Visitor] --> W[Next.js workload UI]
  W -->|plain-English text| A[Server intake route]
  A --> L[LLM structured extraction]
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

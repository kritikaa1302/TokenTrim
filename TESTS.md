# TokenTrim — Automated Tests

## Overview

TokenTrim uses Vitest for automated testing. The test suite currently contains 10 test files and 57 passing tests.

The tests cover pricing calculations, optimization logic, model recommendations, workload validation, AI intake behaviour, and API health checks.

## Test files and coverage

| Test file | Tests | Coverage |
|---|---:|---|
| `tests/health.test.ts` | 3 | Health endpoint behaviour |
| `tests/intake/intake.test.ts` | 6 | AI intake behaviour and response handling |
| `tests/intake/workload-validation.test.ts` | 3 | Workload schema validation |
| `tests/pricing/calculate.test.ts` | 9 | Baseline, caching and batch cost calculations |
| `tests/pricing/catalog.test.ts` | 7 | Model pricing catalogue |
| `tests/pricing/recommend.test.ts` | 4 | Model recommendation logic |
| `tests/pricing/optimize.test.ts` | 12 | Combined optimization and savings calculations |
| `tests/pricing/compare.test.ts` | 4 | Cost comparison calculations |
| `tests/pricing/meterline.test.ts` | 5 | Meterline committed-capacity discount calculations |
| `tests/pricing/summary.test.ts` | 4 | Aggregated cost and savings summaries |

## Important test scenarios

### 1. Cost engine

The pricing tests cover:

- Baseline monthly cost calculations.
- Prompt caching calculations.
- Batch processing discounts.
- Model recommendation and cost comparisons.
- Meterline's separate 20% committed-capacity discount assumption.
- Unsupported optimization capabilities.
- Invalid percentages and negative workload quantities.
- Prevention of double-counting caching and batch savings.

### 2. AI intake and validation

The intake tests cover:

- AI intake behaviour.
- Handling of intake responses.
- Workload schema validation.
- Validation of structured workload information before it is used.

### 3. API health

The health tests verify the health endpoint's expected behaviour.

## Running the tests

Run all automated tests:

```bash
npm test
```

Run the test suite in watch mode if supported by the project configuration:

```bash
npx vitest
```

## Latest test result

**Date:** 20 December 2026

```text
Test Files: 10 passed (10)
Tests:      57 passed (57)
Duration:   3.09 seconds
```

All 57 tests passed in the latest reported test run.

## Continuous Integration

The project uses GitHub Actions to run linting, TypeScript type checking, and automated tests on pushes to the main branch.
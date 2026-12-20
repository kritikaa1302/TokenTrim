# TokenTrim — Automated Testing

## 1. Testing strategy

TokenTrim uses Vitest for automated testing.

The testing strategy focuses on:

- Deterministic pricing calculations.
- Workload validation.
- Model recommendation eligibility.
- Optimization capability checks.
- AI intake request and response handling.
- API health behaviour.

Financial calculations are tested independently of the LLM so that the cost engine remains deterministic.

## 2. Existing automated test suite

The latest recorded test run completed with:

- **Test files:** 11 passed
- **Tests:** 60 passed
- **Duration:** 1.79 seconds
- **Reported run date:** 20 December 2026

| Test file | Tests | Coverage |
|---|---:|---|
| `tests/health.test.ts` | 3 | Health endpoint behaviour |
| `tests/intake/intake.test.ts` | 6 | AI intake behaviour and response handling |
| `tests/intake/workload-validation.test.ts` | 3 | Workload schema validation |
| `tests/intake/ai-intake-validation.test.ts` | 3 | Malformed JSON, invalid generated workload data and valid AI output |
| `tests/pricing/calculate.test.ts` | 9 | Baseline, caching and batch cost calculations |
| `tests/pricing/catalog.test.ts` | 7 | Model pricing catalogue |
| `tests/pricing/recommend.test.ts` | 4 | Model recommendation logic |
| `tests/pricing/optimize.test.ts` | 12 | Combined optimization and savings calculations |
| `tests/pricing/compare.test.ts` | 4 | Cost comparison calculations |
| `tests/pricing/meterline.test.ts` | 5 | Meterline discount calculations |
| `tests/pricing/summary.test.ts` | 4 | Aggregated cost and savings summaries |
| **Total** | **60** | |

## 3. Cost engine test coverage

The existing pricing tests cover the following scenarios:

1. Baseline monthly cost calculations.
2. Prompt caching calculations.
3. Batch processing discounts.
4. Model recommendation and cost comparisons.
5. Meterline's separate 20% committed-capacity discount assumption.
6. Unsupported optimization capabilities.
7. Invalid optimization percentages.
8. Negative workload quantities.
9. Zero-token workloads.
10. Prevention of double-counting caching and batch savings.

The purpose of these tests is to ensure that optimization calculations remain predictable and do not apply discounts to unsupported or overlapping traffic.

## 4. AI intake and validation

The intake and validation tests cover:

- AI intake request handling.
- Missing API key and invalid request handling.
- Input limits.
- Workload schema validation.
- Validation of structured workload information before it is used.
- Rejection of malformed JSON returned by the model.
- Rejection of valid JSON containing invalid or unsupported workload fields.
- Acceptance of valid structured AI-generated workload data.

### Additional AI output validation tests

File: `tests/intake/ai-intake-validation.test.ts`

| Test | Expected result | Status |
|---|---|---|
| Malformed JSON returned by the model | Intake rejects the response with a controlled `invalid_json` error | Passed |
| Valid JSON with invalid workload fields | Schema validation rejects the response with `invalid_workloads` | Passed |
| Valid structured workload response | Validation accepts the generated workload data | Passed |

These tests exercise the AI output parsing and validation boundary before generated data can be used by the application.

## 5. API health tests

The health endpoint tests verify that:

- The endpoint returns the expected HTTP response.
- The response contains the expected service status.
- The response can be parsed as JSON.

## 6. Running the tests

Install dependencies:

```bash
npm install
```

Run the full test suite:

```bash
npm test
```

Run Vitest directly:

```bash
npx vitest
```

Run linting:

```bash
npm run lint
```

Run TypeScript checks:

```bash
npm run typecheck
```

Run the production build:

```bash
npm run build
```

## 7. Continuous integration

GitHub Actions runs the project's lint, type-checking and automated test commands when changes are pushed to the repository.

The latest repository CI run was reported as successful.

## 8. Known testing limitations

- Unit tests do not replace live provider integration testing.
- Mocked or controlled AI responses do not prove that an external model will always return valid structured data.
- Pricing tests verify application calculations, not the accuracy of every provider's published price.
- Model recommendations use application-level quality and capability assumptions that require ongoing review.
- A successful test run does not independently prove production security, provider billing accuracy or a strict daily API spending cap.
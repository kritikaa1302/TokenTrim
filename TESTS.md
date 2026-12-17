# TESTS

# TokenTrim — Test Documentation

## 1. Testing Setup

- **Framework:** Vitest
- **Validation:** Zod
- **Test environment:** Node.js
- **Test command:** `npm test`

## 2. Current Test Coverage

### Health API
- Verifies that the health endpoint returns a successful response.
- Checks the response structure.
- Verifies the expected health status.

### AI Intake API
- Rejects requests when the Gemini API key is missing.
- Rejects invalid JSON.
- Rejects requests with a missing description.
- Rejects descriptions shorter than the minimum length.
- Rejects descriptions exceeding 4,000 characters.
- Rejects oversized request bodies.

### Workload Validation
- Accepts valid provider and model combinations.
- Rejects models associated with a different provider.
- Rejects percentage values greater than 100.

## 3. Test Results

Current automated test suite: **12 passing tests**

Run the suite using:

```bash
npm test
```

## 4. Additional Tests Planned

The following tests will be added as the cost optimization engine is implemented:

- Verify baseline monthly cost calculations.
- Verify batch pricing calculations.
- Verify prompt caching savings.
- Verify committed-capacity discount calculations.
- Verify that optimization techniques do not double-count savings.
- Verify model recommendations respect quality requirements.
- Test malformed and invalid AI-generated workload responses.

## 5. Testing Philosophy

TokenTrim uses deterministic validation and cost calculations wherever possible. AI-generated workload data is treated as untrusted input and must pass schema validation before it can be used by the application.
# BUILD LOG — TokenTrim

## Day 1 — 2026-12-15

**Hours worked:** 3

**Shipped today:**
- Initialized the TokenTrim project using Next.js and TypeScript.
- Set up the initial project structure, dependencies, and GitHub repository.
- Created the initial README.md and documented the project setup and development progress in BUILD_LOG.md.
- Implemented a health-check API endpoint at /api/health that returns the service status as JSON.
- Configured GitHub Actions to run linting, TypeScript type-checking, and automated tests.
- Investigated an initial CI failure caused by Vitest not finding any test files.
- Added tests/health.test.ts with three tests covering the health endpoint's HTTP status and JSON response.
- Ran the tests and pushed the fix. The latest GitHub Actions workflow run completed successfully.

**Learned:**
- How GitHub Actions executes CI checks when code is pushed to the repository.
- How Vitest discovers test files using its configuration.
- How to test a Next.js Route Handler directly by importing its GET function and checking the returned response.
- Why automated tests should verify actual application behaviour rather than being created just to make CI pass.

**Stuck on:**
- Encountered Windows `EPERM` permission errors and an interrupted npm installation while the project was inside OneDrive.
- Moved the project to `C:\Project` to avoid potential file-locking issues.
- Encountered a Git push rejection because the remote repository contained an independent commit history.
- Resolved the Git history issue by merging the remote and local histories, then synchronized the repository successfully.
- The initial GitHub Actions workflow failed because no test files existed in the configured tests/**/*.test.ts path.
- Investigated the Vitest logs, checked the configuration, created a real health API test file, and verified that the latest CI run passed.
**Tomorrow:**
- Improve the landing page and navigation.
- Start developing the workload input interface.
- Implement multiple workload entries and form validation.
- Begin researching official pricing information for supported LLM providers.

## Day 2 — 2026-12-16

**Hours worked:** 4(with breaks in between)

**Shipped today:**
- Built the interactive workload audit page using Next.js and TypeScript.
- Implemented multiple workload entries with add and remove functionality.
- Added provider-specific model dropdowns for six LLM providers.
- Implemented automatic model selection when changing providers.
- Added localStorage persistence for workload data.
- Created reusable Zod validation schemas.
- Validated workload fields and provider-model combinations.
- Tested multiple workload submissions and invalid input scenarios.
- Ran ESLint, TypeScript type-checking and Vitest successfully.

**Learned:**
- How to create reusable Zod schemas.
- How to manage dynamic forms in React.
- How to connect a centralized model catalogue to dropdowns.
- How to validate relationships between provider and model selections.

**Stuck on:**
- Resolved a model catalogue import-path and filename mismatch.
- Identified the need to verify exact API model IDs before using them in cost calculations.

**Tomorrow:**
- Build plain-English workload intake.
- Integrate an LLM for structured workload extraction.
- Validate AI-generated output using Zod.
- Implement manual fallback when AI extraction fails.


## Day 3 — 2026-12-17

**Hours worked:** 5

**Shipped today:**
- Integrated Gemini API for natural-language workload intake.
- Implemented structured workload extraction and validation.
- Added support for generating multiple workload entries from one description.
- Added inferred-field tracking so users can identify and edit AI-generated values.
- Tested AI intake with single and multiple workload descriptions.

**Learned:**
- How to integrate the Gemini API using the Google GenAI SDK.
- How to validate AI-generated structured data using Zod.
- How to handle temporary model availability and high-demand errors.

**Stuck on:**
- Initial Gemini model availability errors.
- Temporary high-demand responses during AI intake testing.

**Tomorrow:**
- Complete fallback and error-handling tests.
- Verify the model catalogue and pricing data.
- Start implementing the deterministic LLM cost calculation engine.

## Day 4 — 2026-12-18

**Hours worked:** 7

**Shipped today:**
- Built the cost optimization dashboard with current and optimized spending comparisons.
- Added model recommendations with estimated savings and optimization explanations.
- Implemented the Meterline committed-capacity pricing scenario with a separate 20% discount calculation.
- Added savings visualization and model comparison results.
- Integrated Supabase for storing leads and shareable audit reports.
- Implemented public report sharing through unique report URLs.
- Added lead capture form with Supabase storage.
- Integrated Resend for lead notification emails.
- Implemented API rate limiting for report and lead endpoints.
- Added Open Graph image generation for report sharing.
- Added a daily AI budget reservation guard with a $5 application-level limit using Supabase.

**Learned:**
- Integrating Supabase with Next.js API routes.
- Implementing server-side database operations and API rate limiting.
- Handling lead notifications using Resend.
- Generating shareable reports and social preview metadata.
- Managing AI usage reservations through database functions.

**Stuck on:**
- Improving actual AI token usage and cost reconciliation.
- Final verification of model pricing and optimization assumptions.

**Tomorrow:**
- Complete security and integration testing.
- Verify pricing data and model capabilities.
- Review documentation and prepare production deployment.


## Day 5 — 2026-12-19

**Hours worked:** 8

**Shipped today:**
- Improved pricing calculation validation for workload quantities and optimization percentages.
- Added provider capability checks for prompt caching and batch processing.
- Prevented caching and batch discounts from being applied to the same input tokens.
- Expanded pricing optimization tests to cover unsupported features, invalid inputs and zero-token workloads.
- Reviewed provider pricing sources and documented pricing assumptions and limitations.
- Reviewed model quality-tier classifications and recommendation eligibility.
- Updated model candidate configuration to make provisional task assumptions explicit.
- Removed the deprecated Edge Runtime configuration from the Open Graph route.

**Learned:**
- Handling provider-specific pricing capabilities.
- Designing safer cost optimization calculations.
- Testing pricing edge cases and discount interactions.
- Distinguishing heuristic model recommendations from benchmark-verified results.

**Stuck on:**
- Some model pricing and capability assumptions still require further official-source verification.
- Model quality tiers are heuristic rather than independently benchmarked.

**Tomorrow:**
- Complete end-to-end testing and security review.
- Verify remaining pricing and model capability assumptions.
- Prepare production deployment.
- Finalize project documentation and submission materials.

## Day 6 — 2026-12-20

**Hours worked:** 3

### Shipped today
- Completed and reviewed the project documentation.
- Added project screenshots and updated the README structure.
- Reviewed the public GitHub repository against the assignment deliverables.
- Reviewed automated test coverage and identified additional LLM output validation tests.
- Reviewed the live deployment and prepared the final production testing checklist.
- Documented preliminary customer research and identified gaps requiring further interviews.
- Prepared the project for final demonstration and submission.

### Learned
- The importance of distinguishing implemented features from independently verified functionality.
- How to document technical trade-offs and known limitations.
- Why customer discovery must distinguish subscription spending from separately billed API usage.
- Why passing automated tests does not automatically establish complete production readiness.

### Stuck on
- The demo video still needs to be recorded and linked in the README.
- Three qualifying interviews with people paying for LLM APIs are still required.
- Additional verification is needed for the daily AI spending limit and provider pricing assumptions.
- Additional tests are needed for malformed and schema-invalid LLM-generated output.

### Next
- Record and upload the product demonstration.
- Add the actual demo video URL to the README.
- Complete qualifying customer interviews and update the research document.
- Verify AI budget enforcement and remaining pricing assumptions.
- Run final production smoke tests and submit the assignment.
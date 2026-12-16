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
## Day 2 — 2026-12-16

**Hours worked:** 4(with breaks in between)

**Shipped today:**
- Built the `/audit` workload input page using Next.js and TypeScript.
- Added provider and model selection, request volume, input/output token counts, task type, quality requirements, repeated-prefix share and batch-eligible share.
- Implemented adding and removing multiple workload entries.
- Added browser localStorage persistence so workload data survives page refreshes.
- Created a reusable Zod validation schema for workload inputs.
- Integrated schema validation into the form submission process.
- Tested valid submissions, negative values, percentages above 100%, and multiple workload submissions.
- Ran ESLint, TypeScript type-checking and Vitest successfully.

**Learned:**
- How to define reusable validation schemas with Zod.
- How `safeParse()` validates data and returns structured errors.
- How to manage multiple dynamic form entries with React state.
- How localStorage can preserve frontend form data across page refreshes.

**Stuck on:**
- Resolved lint issues related to JSX text and React state updates during localStorage restoration.
- Initial CI test failure was resolved by adding automated health API tests.

**Tomorrow:**
- Verify the model catalogue against official provider documentation.
- Finalize the supported model IDs and quality tiers.
- Begin plain-English workload intake and structured AI output validation.


## Day 3 — 2026-12-17
[Complete after the day's work using the exact required format.]

## Day 4 — 2026-12-18
[Complete after the day's work using the exact required format.]

## Day 5 — 2026-12-19
[Complete after the day's work using the exact required format.]

## Day 6 — 2026-12-20
[Complete after the day's work using the exact required format.]

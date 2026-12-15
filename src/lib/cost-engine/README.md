# Cost engine boundary

Pure TypeScript only: no database calls, network calls, or LLM calls in this folder.

Planned pipeline (assignment order):
1. Model downgrade
2. Routing
3. Prompt caching on the selected/recommended model
4. Batch pricing on eligible traffic
5. Meterline committed-capacity discount (assumed 20%)

Each stage must return before/after costs and incremental savings. Add tests for arithmetic, eligibility, edge cases, and non-double-counting.

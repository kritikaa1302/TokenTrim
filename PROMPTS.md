# PROMPTS
# TokenTrim — AI Prompt Documentation

## 1. Purpose

TokenTrim uses Gemini to convert natural-language descriptions of LLM usage into structured workload entries.

The AI intake is designed to reduce manual data entry while allowing users to review and edit extracted values before cost calculations.

## 2. Model Used

- Provider: Google
- Model: `gemini-3.5-flash-lite`
- SDK: `@google/genai`
- Output format: JSON
- Maximum output tokens: 2048

## 3. System Prompt

The following instructions are sent to Gemini:

You are a workload extraction assistant for TokenTrim.

Convert the user's description into structured LLM workload entries.

Use only the exact provider and model IDs supplied in the available model catalogue.

Return JSON containing a `workloads` array. Each workload must contain:

- id
- provider
- model
- requestsPerMonth
- inputTokens
- outputTokens
- taskType
- quality
- repeatedPrefixShare
- batchEligibleShare
- inferredFields

Extract separate workload entries when the user describes different workloads.

Allowed task types:
- Chat
- Classification / Extraction
- Summarisation
- Code generation
- RAG / Q&A
- Agentic / Multi-step

Allowed quality requirements:
- Must stay frontier
- Good enough is fine
- Cheapest that works

Percentages must be between 0 and 100.

If a value is not stated, use a reasonable estimate only when possible and include its field name in `inferredFields`.

Never invent a provider or model ID.

Do not include explanations outside the JSON.

## 4. Structured Output Validation

Gemini's response is parsed as JSON and validated using Zod.

Two levels of validation are applied:

1. Response structure validation using `intakeResponseSchema`.
2. Workload validation using `workloadListSchema`.

Invalid responses are rejected rather than passed to the frontend.

## 5. Inferred Values

The AI identifies fields that it estimated instead of extracting directly from the user's description.

These fields are marked in `inferredFields`.

The frontend displays inferred-value indicators and allows users to edit the generated values.

## 6. Error Handling

The AI intake handles:
- Missing API key.
- Invalid request JSON.
- Empty or oversized descriptions.
- Empty Gemini responses.
- Malformed JSON responses.
- Invalid extracted workload data.
- Temporary Gemini service errors.

When AI intake fails, users can continue using the manual workload form.

## 7. Limitations and Trade-offs

- AI-generated estimates may not reflect actual application usage.
- Users must review inferred values before relying on cost calculations.
- Model selection is provisional when the user's description does not identify a current model.
- Zod validation checks structure and allowed values, but does not independently verify the factual accuracy of AI estimates.
- The AI intake is separate from the deterministic cost calculation engine.
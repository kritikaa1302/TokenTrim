# TokenTrim — Project Retrospective

## 1. What was the hardest bug you hit, and how did you find it?

One of the hardest challenges during TokenTrim development was making the AI-powered workload intake reliable while keeping the cost optimization calculations accurate.

During AI intake development, I encountered Gemini model availability issues and responses that did not always match the structure expected by the application. This was important because the extracted information was passed into the workload and pricing workflow. An incomplete or incorrectly structured response could affect the next steps of the application.

I investigated the issue by checking the API responses, reviewing the expected workload schema, and testing different input descriptions. I improved the integration with response validation using Zod, error handling, bounded inputs and outputs, and a manual workload-entry fallback. This allowed users to continue creating audits even when AI extraction was unsuccessful.

Another difficult problem involved overlapping optimization techniques. Prompt caching and batch processing can affect some of the same traffic. Applying both independently to the original workload could overstate savings.

I addressed this by improving the calculation sequence so that eligible batch traffic is accounted for before caching is applied to the remaining eligible input traffic. I also expanded the automated tests to cover unsupported capabilities, invalid inputs, and optimization calculations.

These challenges taught me that an application must handle unsuccessful external API calls and edge cases, not just the ideal user journey. It also reinforced the importance of testing financial calculations independently of AI responses.

## 2. What was one decision you reversed during the week, and what changed your mind?

One technical decision I revisited was the runtime configuration for TokenTrim's dynamically generated Open Graph image.

Initially, the route used the Edge Runtime. During the production build, Next.js displayed a deprecation warning related to that configuration. Rather than ignoring the warning, I reviewed the requirements of the route and changed its runtime configuration to Node.js. I then ran the production build again to verify the updated configuration.

Another important architectural decision was keeping the pricing engine deterministic instead of using an LLM to calculate costs and savings.

Initially, AI appeared useful for several parts of the optimization workflow. However, I realized that financial calculations need to be predictable, repeatable, and explainable. An LLM can interpret natural-language descriptions, but it should not independently determine financial estimates.

I therefore separated the responsibilities: Gemini extracts structured workload information, while TypeScript application logic handles pricing, model comparisons, optimization calculations, and savings.

This approach made the architecture easier to test and helped prevent AI-generated assumptions from directly influencing financial results.

The experience taught me that changing an implementation is not necessarily a setback. Reviewing warnings, understanding actual requirements, and choosing a simpler technical approach can produce a more maintainable application.

## 3. How did your intake prompt evolve? Show one input that broke an early version and how you fixed it.

The original idea behind TokenTrim's AI intake was to allow users to describe their AI workloads in plain English instead of manually entering every workload parameter.

However, natural-language descriptions often leave out information required for accurate cost calculations.

For example, consider this input:

> "I use Gemini for a customer support chatbot and process around 10,000 requests every month."

This description provides a provider, a task type, and approximate monthly request volume. However, it does not specify the average input tokens, output tokens, quality requirement, repeated prompt share, or batch-eligible share.

An early extraction approach could not safely assume that all these values were explicitly provided. Missing fields could make the resulting workload incomplete or misleading.

I improved the intake process by defining a structured workload schema and validating extracted information using Zod. I also introduced inferred-field tracking so users can identify values estimated by AI and review or edit them before proceeding.

The route was further improved with bounded input and output handling, error handling, and fallback messaging. If AI extraction fails or produces invalid structured data, users can continue using the manual workload form.

This changed my understanding of prompt engineering. A good prompt alone is not enough for a reliable application. The output schema, validation layer, user review, and fallback experience are equally important.

The main lesson was to treat AI-generated information as input that must be checked, rather than automatically trusting it in downstream calculations.

## 4. How did you use AI coding tools? What did you not trust them with, and when were they wrong?

I used ChatGPT, GitHub Copilot, Copilot Agent, and Claude Code during the development of TokenTrim.

I primarily used these tools to understand unfamiliar implementation details, troubleshoot errors, explore implementation approaches, review code, and improve documentation. They were particularly useful while working with Next.js App Router, TypeScript, Zod validation, Supabase integration, Gemini API handling, and automated testing.

However, I did not treat AI-generated code or explanations as automatically correct. I reviewed suggested changes against the existing project structure and checked whether the proposed implementation actually matched the APIs and libraries being used.

One important area where I was especially careful was model pricing and capability information. An AI-generated recommendation is not sufficient evidence that a model supports a particular feature or that a quoted price is correct. I needed to distinguish between official provider pricing, cached-input pricing, batch discounts, and model-specific capabilities.

I also learned that generated implementation suggestions can use outdated framework or API behaviour. Therefore, I relied on project linting, TypeScript checks, automated tests, production builds, and official documentation to validate important changes.

For TokenTrim, I was particularly careful not to delegate financial calculations to an LLM. Cost calculations and optimization logic needed to remain deterministic and independently testable.

AI tools accelerated development, but they did not replace engineering judgment. I remained responsible for understanding the code, reviewing the changes, testing the results, and deciding what belonged in the final application.

## 5. Self-Rating

The following ratings represent my assessment of my work during this assignment.

| Area | Rating | Reasoning |
|---|---:|---|
| Discipline | 8/10 | I worked through the development tasks across the assignment period and maintained a dated build log and Git history. |
| Code Quality | 8/10 | I used TypeScript, schema validation, reusable modules, automated tests, and CI to improve reliability. |
| Design Sense | 8/10 | I focused on a clean interface with a clear workload-entry and results experience. |
| Problem-Solving | 9/10 | I worked through API integration issues, runtime warnings, validation problems, and complex pricing logic. |
| Product Thinking | 8/10 | I considered cost transparency, user experience, privacy, affordability, and the business value of the product. |

### Final Reflection

Building TokenTrim helped me understand the difference between creating a working prototype and developing a product that can be evaluated and trusted.

The most important learning was that cost optimization requires more than displaying cheaper models. Pricing must be traceable, recommendations must be defensible, and optimization techniques must be applied without double-counting savings.

I also learned the importance of documenting technical decisions, validating assumptions, testing failure scenarios, and keeping AI outside deterministic financial calculations.

If I continued developing TokenTrim, I would focus on improving model recommendation accuracy through stronger benchmark evidence, validating real-world API usage patterns, and gathering feedback from developers who manage paid LLM API spending.
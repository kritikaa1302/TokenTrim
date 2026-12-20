# TokenTrim — Project Retrospective

## 1. What was the hardest bug you hit, and how did you find it?

One of the challenging parts of building TokenTrim was getting the AI intake and cost optimization workflow to behave reliably.

During AI intake development, I encountered issues with Gemini model availability and high-demand responses. The application needed to handle cases where the AI provider was temporarily unavailable without preventing users from continuing with their workload audit.

I worked on adding error handling, retry attempts, response validation using Zod, and a manual workload entry fallback. This ensured that the application could still be used even when AI intake failed or returned invalid data.

Another challenge was making sure that different cost optimization techniques did not count the same traffic twice. Prompt caching and batch processing can interact, so I improved the calculation logic to allocate batch-eligible traffic first and apply caching only to the remaining eligible input traffic. I also expanded the automated tests to cover unsupported capabilities and invalid inputs.

These problems taught me that a successful application is not only about making the main flow work. It must also handle failures, validate external data, and produce predictable results in different situations.

## 2. What was one decision you reversed during the week, and what changed your mind?

One technical decision I revisited was the runtime configuration for the dynamically generated Open Graph image.

Initially, the Open Graph image route used the Edge Runtime. During the production build, Next.js displayed a deprecation warning related to this configuration.

Instead of ignoring the warning, I reviewed the route's requirements and changed its runtime configuration to Node.js. I then ran the production build again and confirmed that the warning was no longer present.

Another important design decision was keeping the cost calculation engine deterministic rather than using an LLM to calculate savings or recommend prices. The AI intake feature is useful for converting natural-language descriptions into structured workloads, but financial calculations need to be predictable and traceable.

I kept the AI responsible for extracting information and used TypeScript calculation functions for pricing, savings, caching, batch processing, and recommendations.

These decisions reinforced the importance of choosing simpler and more reliable technical approaches instead of adding complexity without a clear benefit.

## 3. How did your intake prompt evolve? Show one input that broke an early version and how you fixed it.

The original idea for TokenTrim's AI intake was to let users describe their LLM workloads in plain English instead of manually estimating every token count and workload parameter.

However, natural-language descriptions do not always contain every required field. For example, a user might write:

"I use Gemini for a customer support chatbot and process around 10,000 requests every month."

This description provides a provider, a task type, and an approximate request volume, but it does not necessarily specify the average input tokens, output tokens, quality requirement, repeated prompt share, or batch-eligible share.

To make the intake more reliable, I structured the expected output around the workload schema and added validation using Zod. The extracted values are converted into the application's workload format and validated before being displayed to the user.

I also added inferred-field tracking so users can identify information estimated by the AI and review or edit it before calculations take place.

The intake route includes bounded input and output handling, error handling, and fallback messaging. If the AI request fails or returns invalid data, users can continue using the manual workload form.

This helped me understand that AI-generated structured data should never be trusted without validation and user review.

## 4. How did you use AI coding tools? What did you not trust them with, and when were they wrong?

I used ChatGPT, GitHub Copilot, Copilot Agent, and Claude Code during the development of TokenTrim.

I mainly used these tools to understand unfamiliar implementation details, troubleshoot errors, review code, generate initial implementation ideas, and improve documentation. They were particularly helpful while working with Next.js App Router, TypeScript, Zod validation, Supabase integration, and the Gemini API.

However, I did not treat AI-generated code or explanations as automatically correct. I reviewed the generated code, checked its compatibility with the existing project structure, and ran linting, type-checking, automated tests, and production builds.

One important lesson came from reviewing pricing suggestions. AI-generated pricing recommendations and model capability assumptions are not sufficient evidence for a cost optimization product. I needed to distinguish between official provider pricing, cache-read pricing, batch discounts, and model-specific support instead of accepting suggested values without verification.

I also learned that AI tools can suggest implementation details that appear reasonable but may not match the actual API or framework behaviour. I therefore used official documentation and test results to validate important decisions.

AI tools accelerated development, but I remained responsible for understanding the implementation, checking its correctness, and deciding what should actually be included in the product.

## 5. Self-rating

The following ratings are my current assessment of my work during this project.

| Area | Rating | Reasoning |
|---|---:|---|
| Discipline | 8/10 | I worked through the development tasks across the assignment period and maintained a dated build log and Git history. |
| Code quality | 8/10 | I used TypeScript, schema validation, reusable modules, automated tests, and CI to improve reliability. |
| Design sense | 8/10 | I focused on a clean interface with a clear workload entry and results flow. |
| Problem-solving | 9/10 | I worked through integration issues, runtime warnings, validation problems, and pricing logic challenges. |
| Product thinking | 8/10 | I considered cost transparency, user experience, privacy, affordability, and the business value of the product. |

### Final reflection

Building TokenTrim helped me understand the difference between creating a working prototype and developing a product that can be evaluated and trusted.

The most important learning was that cost optimization requires more than displaying cheaper models. Pricing must be traceable, recommendations must be defensible, and optimization techniques must be applied without double-counting savings.

I also learned the importance of documenting technical decisions, validating assumptions, testing failure scenarios, and keeping AI outside deterministic financial calculations.

If I continued developing TokenTrim, I would focus on improving the accuracy of model recommendations through stronger benchmark evidence, validating real-world API usage patterns, and gathering feedback from developers who manage paid LLM API spending.
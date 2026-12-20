# TokenTrim — Product Metrics

## North Star Metric

**Completed workload audits that generate a shareable optimization report.**

This metric reflects whether users are successfully reaching the main value of TokenTrim: understanding their LLM workload spending and receiving an optimization analysis.

Daily active users would not be a suitable North Star metric because workload audits are not necessarily performed every day. Many users may only need the tool when their spending changes or they review their AI infrastructure.

## Three input metrics

### 1. Audit completion rate

The percentage of users who start a workload audit and successfully reach the results.

This helps identify friction in workload entry, validation, and the AI intake experience.

### 2. Report generation rate

The percentage of completed audits that result in a successfully generated shareable report.

This indicates whether users find enough value in the results to save or share them.

### 3. Qualified lead conversion rate

The percentage of completed audits that lead to a valid lead submission.

This helps evaluate whether the product attracts users who may benefit from further discussions about LLM cost optimization.

## What I would instrument first

I would initially track:

- Homepage visits.
- Audit starts.
- Manual workload submissions.
- AI intake success and failure.
- Validation failures.
- Completed cost analyses.
- Shareable report generation.
- Lead form submissions.

Events should be tracked without collecting sensitive prompts, API keys, or unnecessary personal information.

## What would make me change direction?

If users regularly complete audits but rarely generate reports or submit leads, I would investigate whether the results are understandable and commercially useful.

If users frequently abandon the workload form, I would simplify data entry and improve explanations around token counts and optimization percentages.

If developers report that recommendations are not trustworthy, I would prioritize pricing verification and stronger benchmark evidence over adding more features.

## Measurement approach

The first stage would use simple event tracking and server-side operational logs. Metrics would be reviewed weekly rather than focusing on daily active users.

The initial targets are hypotheses and should be revised once actual usage data becomes available.

The priority is to measure whether TokenTrim helps users understand their spending and take a meaningful next step.
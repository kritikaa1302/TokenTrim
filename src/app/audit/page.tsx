
"use client";
import { modelPricing } from "@/lib/pricing/catalog";
import { modelCandidates } from "@/lib/pricing/candidates";
import { compareModels } from "@/lib/pricing/compare";
import { summarizeWorkloads } from "@/lib/pricing/summary";
import { calculateCombinedCost } from "@/lib/pricing/optimize";
import Link from "next/link";
import { useEffect, useState } from "react";
import LeadCaptureForm from "@/components/LeadCaptureForm";
import {
  providers,
  getModelsByProvider,
  type Provider,
} from "@/lib/data/models";

import {
  workloadListSchema,
  type ValidatedWorkload,
} from "@/lib/schemas/workload";

// Workload structure used by the manual form.
type Workload = {
  id: string;
  provider: Provider;
  model: string;
  requestsPerMonth: string;
  inputTokens: string;
  outputTokens: string;
  taskType: string;
  quality: string;
  repeatedPrefixShare: string;
  batchEligibleShare: string;
};

// Structure returned by the AI intake API.
type AIWorkload = {
  provider: Provider;
  model: string;
  requestsPerMonth: number;
  inputTokens: number;
  outputTokens: number;
  taskType: string;
  quality: string;
  repeatedPrefixShare: number;
  batchEligibleShare: number;
  inferredFields: string[];
};

// Create a blank workload.
const createWorkload = (): Workload => ({
  id: crypto.randomUUID(),
  provider: "OpenAI",
  model: getModelsByProvider("OpenAI")[0].id,
  requestsPerMonth: "",
  inputTokens: "",
  outputTokens: "",
  taskType: "Chat",
  quality: "Good enough is fine",
  repeatedPrefixShare: "0",
  batchEligibleShare: "0",
});

const inputClass =
  "mt-2 w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

export default function AuditPage() {
  // Manual workload form state.
  const [workloads, setWorkloads] = useState<Workload[]>([
    createWorkload(),
  ]);

  // Local storage restoration state.
  const [restored, setRestored] = useState(false);

  // AI intake state.
  const [description, setDescription] = useState("");
  const [isAnalysing, setIsAnalysing] = useState(false);
  const [aiError, setAiError] = useState("");
  const [aiSuccess, setAiSuccess] = useState("");

  // Stores inferred field names separately from workload data.
  const [inferredFieldsById, setInferredFieldsById] =
    useState<Record<string, string[]>>({});
const [submittedWorkloads, setSubmittedWorkloads] =
  useState<ValidatedWorkload[] | null>(null);
  const [shareLoading, setShareLoading] = useState(false);
  const [shareUrl, setShareUrl] = useState("");
  const [shareError, setShareError] = useState("");
  // Restore previously saved workloads from localStorage.
  useEffect(() => {
    let cancelled = false;

    const restoreWorkloads = async () => {
      try {
        const saved = localStorage.getItem("tokentrim-workloads");

        if (saved) {
          const parsed = JSON.parse(saved);
          const result = workloadListSchema.safeParse(parsed);

          if (result.success) {
            const restoredWorkloads: Workload[] =
              result.data.map((item: ValidatedWorkload) => ({
                ...item,
                provider: item.provider,
                requestsPerMonth: String(item.requestsPerMonth),
                inputTokens: String(item.inputTokens),
                outputTokens: String(item.outputTokens),
                repeatedPrefixShare: String(
                  item.repeatedPrefixShare
                ),
                batchEligibleShare: String(
                  item.batchEligibleShare
                ),
              }));

            if (!cancelled) {
              setWorkloads(restoredWorkloads);
            }
          }
        }
      } catch {
        console.error("Could not restore saved workloads.");
      }

      if (!cancelled) {
        setRestored(true);
      }
    };

    restoreWorkloads();

    return () => {
      cancelled = true;
    };
  }, []);
  async function handleShareReport(reportData: Record<string, unknown>) {
    setShareLoading(true);
    setShareError("");
    setShareUrl("");

    try {
      const response = await fetch("/api/reports", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ reportData }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Unable to create report.");
      }

      const url = `${window.location.origin}/report/${data.shareId}`;
      setShareUrl(url);
    } catch (error) {
      setShareError(
        error instanceof Error ? error.message : "Something went wrong."
      );
    } finally {
      setShareLoading(false);
    }
  }

  // Save workloads whenever the form changes.
  useEffect(() => {
    if (restored) {
      localStorage.setItem(
        "tokentrim-workloads",
        JSON.stringify(workloads)
      );
    }
  }, [workloads, restored]);

  // Update an individual workload field.
  function updateWorkload(
    id: string,
    field: keyof Workload,
    value: string
  ) {
    setWorkloads((current) =>
      current.map((workload) => {
        if (workload.id !== id) {
          return workload;
        }

        // When provider changes, reset the selected model.
        if (field === "provider") {
          const nextProvider = value as Provider;
          const availableModels =
            getModelsByProvider(nextProvider);

          return {
            ...workload,
            provider: nextProvider,
            model: availableModels[0].id,
          };
        }

        return {
          ...workload,
          [field]: value,
        };
      })
    );

    // Remove the inferred label when the user edits that field.
    setInferredFieldsById((current) => {
      const inferred = current[id] || [];

      if (!inferred.includes(field)) {
        return current;
      }

      return {
        ...current,
        [id]: inferred.filter((item) => item !== field),
      };
    });

    setAiSuccess("");
  }

  // Add another workload.
  function addWorkload() {
    setWorkloads((current) => [
      ...current,
      createWorkload(),
    ]);
  }

  // Remove a workload.
  function removeWorkload(id: string) {
    setWorkloads((current) =>
      current.length > 1
        ? current.filter((workload) => workload.id !== id)
        : current
    );

    setInferredFieldsById((current) => {
      const updated = { ...current };
      delete updated[id];
      return updated;
    });
  }

  // Send the plain-English description to the AI API.
  async function handleAIIntake() {
    setAiError("");
    setAiSuccess("");

    if (description.trim().length < 10) {
      setAiError(
        "Please describe your workload in at least 10 characters."
      );
      return;
    }

    if (description.length > 4000) {
      setAiError(
        "Your description must not exceed 4000 characters."
      );
      return;
    }

    setIsAnalysing(true);

    try {
      const response = await fetch("/api/intake", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          description: description.trim(),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error || "Could not analyse your workload."
        );
      }

      if (
        !Array.isArray(data.workloads) ||
        data.workloads.length === 0
      ) {
        throw new Error(
          "No workloads were extracted. Please use the manual form."
        );
      }

      const extracted = data.workloads as AIWorkload[];

      // Convert the AI response into the form's string-based structure.
      const newInferredFields: Record<string, string[]> = {};

      const convertedWorkloads: Workload[] =
        extracted.map((item) => {
          const id = crypto.randomUUID();

          newInferredFields[id] = Array.isArray(
            item.inferredFields
          )
            ? item.inferredFields
            : [];

          return {
            id,
            provider: item.provider,
            model: item.model,
            requestsPerMonth: String(
              item.requestsPerMonth
            ),
            inputTokens: String(item.inputTokens),
            outputTokens: String(item.outputTokens),
            taskType: item.taskType,
            quality: item.quality,
            repeatedPrefixShare: String(
              item.repeatedPrefixShare
            ),
            batchEligibleShare: String(
              item.batchEligibleShare
            ),
          };
        });

      // Validate the extracted values before displaying them.
      const validation = workloadListSchema.safeParse(
        convertedWorkloads
      );

      if (!validation.success) {
        throw new Error(
          "AI returned invalid workload values. Please use the manual form."
        );
      }

      // Replace the current form with the extracted workloads.
      setWorkloads(convertedWorkloads);
      setInferredFieldsById(newInferredFields);

      setAiSuccess(
        "Workloads extracted successfully! Please review the values below."
      );
    } catch (error) {
      setAiError(
        error instanceof Error
          ? error.message
          : "AI intake failed. You can continue with the manual form."
      );
    } finally {
      setIsAnalysing(false);
    }
  }

  // Validate and save all workloads.
  function handleSubmit(
    event: React.FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    const result = workloadListSchema.safeParse(workloads);

    if (!result.success) {
      alert(result.error.issues[0].message);
      return;
    }

    localStorage.setItem(
      "tokentrim-workloads",
      JSON.stringify(result.data)
    );

setSubmittedWorkloads(result.data);
  }

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8 sm:px-6">
      <div className="mx-auto max-w-4xl">

        {/* Header */}
        <header className="mb-10 flex items-center justify-between">
          <Link
            href="/"
            className="text-xl font-bold tracking-tight"
          >
            TokenTrim<span className="text-blue-600">.</span>
          </Link>

          <span className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs text-slate-600">
            Workload audit
          </span>
        </header>

        {/* Introduction */}
        <section className="mb-8">
          <p className="mb-3 text-sm font-semibold text-blue-600">
            STEP 1 · YOUR CURRENT AI USAGE
          </p>

          <h1 className="text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
            Let&apos;s understand your LLM workloads.
          </h1>

          <p className="mt-3 max-w-2xl leading-7 text-slate-600">
            Tell us which models you use, how often you use them,
            and what kind of work they perform. We&apos;ll use this
            information to estimate your current API spending.
          </p>
        </section>

        {/* AI workload intake */}
        <section className="mb-8 rounded-2xl border border-blue-200 bg-blue-50/60 p-5 sm:p-7">
          <div className="mb-4">
            <span className="text-xs font-semibold uppercase tracking-wide text-blue-700">
              AI-powered intake
            </span>

            <h2 className="mt-2 text-xl font-semibold text-slate-950">
              Describe your AI usage in plain English.
            </h2>

            <p className="mt-2 text-sm leading-6 text-slate-600">
              Tell us what models you use, how many requests you
              handle, and what tasks they perform. We&apos;ll extract
              the workload details for you.
            </p>
          </div>

          <textarea
            value={description}
            onChange={(event) => {
              setDescription(event.target.value);
              setAiError("");
              setAiSuccess("");
            }}
            maxLength={4000}
            rows={5}
            placeholder="Example: We run a customer support chatbot using OpenAI, handling around 40,000 requests per month. Each request has about 2,000 input tokens and 500 output tokens..."
            className="w-full rounded-xl border border-blue-200 bg-white p-4 text-sm text-slate-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />

          <div className="mt-2 text-right text-xs text-slate-500">
            {description.length}/4000 characters
          </div>

          {aiError && (
            <p
              role="alert"
              className="mt-3 rounded-lg bg-red-50 p-3 text-sm text-red-700"
            >
              {aiError} You can still fill in the manual form below.
            </p>
          )}

          {aiSuccess && (
            <p
              role="status"
              className="mt-3 rounded-lg bg-green-50 p-3 text-sm text-green-700"
            >
              {aiSuccess}
            </p>
          )}

          <button
            type="button"
            onClick={handleAIIntake}
            disabled={isAnalysing}
            className="mt-4 w-full rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
          >
            {isAnalysing
              ? "Analysing your workload..."
              : "Analyse with AI →"}
          </button>

          <p className="mt-3 text-xs text-slate-500">
            AI-generated values may be estimates. Review and edit
            them before continuing.
          </p>
        </section>

        {/* Workload form */}
        <form onSubmit={handleSubmit} className="space-y-6">

          {workloads.map((workload, index) => {
            const availableModels = getModelsByProvider(
              workload.provider
            );

            const inferredFields =
              inferredFieldsById[workload.id] || [];

            return (
              <section
                key={workload.id}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7"
              >
                <div className="mb-6 flex items-center justify-between">
                  <div>
                    <h2 className="font-semibold text-slate-900">
                      Workload {index + 1}
                    </h2>

                    <p className="mt-1 text-sm text-slate-500">
                      Describe one type of LLM usage.
                    </p>

                    {/* Inferred values indicator */}
                    {inferredFields.length > 0 && (
                      <div className="mt-3 rounded-lg bg-amber-50 p-3">
                        <p className="text-xs font-semibold text-amber-800">
                          AI-inferred values — please review
                        </p>

                        <p className="mt-1 text-xs text-amber-700">
                          {inferredFields.join(", ")}
                        </p>
                      </div>
                    )}
                  </div>

                  {workloads.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeWorkload(workload.id)}
                      className="text-sm font-medium text-red-600 hover:text-red-700"
                    >
                      Remove
                    </button>
                  )}
                </div>

                <div className="grid gap-5 sm:grid-cols-2">

                  {/* Provider */}
                  <label className="text-sm font-medium text-slate-700">
                    Provider

                    <select
                      className={inputClass}
                      value={workload.provider}
                      onChange={(event) =>
                        updateWorkload(
                          workload.id,
                          "provider",
                          event.target.value
                        )
                      }
                    >
                      {providers.map((provider) => (
                        <option key={provider} value={provider}>
                          {provider === "Google"
                            ? "Google Gemini"
                            : provider === "Groq"
                              ? "Groq (hosted open-weight models)"
                              : provider}
                        </option>
                      ))}
                    </select>
                  </label>

                  {/* Model */}
                  <label className="text-sm font-medium text-slate-700">
                    Model

                    <select
                      className={inputClass}
                      value={workload.model}
                      onChange={(event) =>
                        updateWorkload(
                          workload.id,
                          "model",
                          event.target.value
                        )
                      }
                    >
                      {availableModels.map((model) => (
                        <option key={model.id} value={model.id}>
                          {model.name}
                        </option>
                      ))}
                    </select>
                  </label>

                  {/* Requests */}
                  <label className="text-sm font-medium text-slate-700">
                    Requests per month

                    <input
                      required
                      min="0"
                      type="number"
                      placeholder="e.g. 100000"
                      className={inputClass}
                      value={workload.requestsPerMonth}
                      onChange={(event) =>
                        updateWorkload(
                          workload.id,
                          "requestsPerMonth",
                          event.target.value
                        )
                      }
                    />
                  </label>

                  {/* Input tokens */}
                  <label className="text-sm font-medium text-slate-700">
                    Average input tokens per request

                    <input
                      required
                      min="0"
                      type="number"
                      placeholder="e.g. 1500"
                      className={inputClass}
                      value={workload.inputTokens}
                      onChange={(event) =>
                        updateWorkload(
                          workload.id,
                          "inputTokens",
                          event.target.value
                        )
                      }
                    />
                  </label>

                  {/* Output tokens */}
                  <label className="text-sm font-medium text-slate-700">
                    Average output tokens per request

                    <input
                      required
                      min="0"
                      type="number"
                      placeholder="e.g. 500"
                      className={inputClass}
                      value={workload.outputTokens}
                      onChange={(event) =>
                        updateWorkload(
                          workload.id,
                          "outputTokens",
                          event.target.value
                        )
                      }
                    />
                  </label>

                  {/* Task type */}
                  <label className="text-sm font-medium text-slate-700">
                    Task type

                    <select
                      className={inputClass}
                      value={workload.taskType}
                      onChange={(event) =>
                        updateWorkload(
                          workload.id,
                          "taskType",
                          event.target.value
                        )
                      }
                    >
                      <option>Chat</option>
                      <option>Classification / Extraction</option>
                      <option>Summarisation</option>
                      <option>Code generation</option>
                      <option>RAG / Q&amp;A</option>
                      <option>Agentic / Multi-step</option>
                    </select>
                  </label>

                  {/* Quality */}
                  <label className="text-sm font-medium text-slate-700 sm:col-span-2">
                    Quality requirement

                    <select
                      className={inputClass}
                      value={workload.quality}
                      onChange={(event) =>
                        updateWorkload(
                          workload.id,
                          "quality",
                          event.target.value
                        )
                      }
                    >
                      <option>Must stay frontier</option>
                      <option>Good enough is fine</option>
                      <option>Cheapest that works</option>
                    </select>
                  </label>

                  {/* Repeated prefix */}
                  <label className="text-sm font-medium text-slate-700">
                    Repeated input prefix share (%)

                    <input
                      type="number"
                      min="0"
                      max="100"
                      className={inputClass}
                      value={workload.repeatedPrefixShare}
                      onChange={(event) =>
                        updateWorkload(
                          workload.id,
                          "repeatedPrefixShare",
                          event.target.value
                        )
                      }
                    />

                    <span className="mt-1 block text-xs font-normal text-slate-500">
                      How much of your input repeats across requests?
                    </span>
                  </label>

                  {/* Batch eligibility */}
                  <label className="text-sm font-medium text-slate-700">
                    Requests that can wait up to 24 hours (%)

                    <input
                      type="number"
                      min="0"
                      max="100"
                      className={inputClass}
                      value={workload.batchEligibleShare}
                      onChange={(event) =>
                        updateWorkload(
                          workload.id,
                          "batchEligibleShare",
                          event.target.value
                        )
                      }
                    />

                    <span className="mt-1 block text-xs font-normal text-slate-500">
                      These requests may qualify for batch pricing.
                    </span>
                  </label>

                </div>
              </section>
            );
          })}

          {/* Add workload */}
          <button
            type="button"
            onClick={addWorkload}
            className="w-full rounded-xl border border-dashed border-blue-300 bg-blue-50/50 px-5 py-4 text-sm font-semibold text-blue-700 transition hover:bg-blue-50"
          >
            + Add another workload
          </button>

          {/* Submit */}
          <div className="flex flex-col items-center gap-3 pb-10">
            <button
              type="submit"
              className="w-full rounded-xl bg-blue-600 px-6 py-4 font-semibold text-white shadow-sm transition hover:bg-blue-700 sm:w-auto sm:min-w-72"
            >
              Save workloads and continue →
            </button>

            <p className="text-center text-xs text-slate-500">
              Your entries are saved in this browser. No API keys required.
            </p>
          </div>

        </form>

        {/* Pricing results */}
        {submittedWorkloads && (() => {
          const comparisons = submittedWorkloads.flatMap((workload) => {
            const currentPricing = modelPricing.find(
              (item) => item.modelId === workload.model
            );

            if (!currentPricing) return [];

            const numericWorkload = {
              ...workload,
              requestsPerMonth: Number(workload.requestsPerMonth),
              inputTokens: Number(workload.inputTokens),
              outputTokens: Number(workload.outputTokens),
              repeatedPrefixShare: Number(workload.repeatedPrefixShare),
              batchEligibleShare: Number(workload.batchEligibleShare),
            };

            const candidates = modelCandidates.filter(
              (candidate) =>
                candidate.pricing.modelId !== workload.model
            );

            return [
              {
                comparison: compareModels(
                  numericWorkload,
                  currentPricing,
                  candidates
                ),
                currentOptimizedCost: calculateCombinedCost(
                  numericWorkload,
                  currentPricing
                ).optimizedCost,
                workloadId: workload.id,
              },
            ];
          });

          const summary = summarizeWorkloads(
            comparisons.map((item) => item.comparison)
          );

          const reportData = {
            generatedAt: new Date().toISOString(),
            summary,
            comparisons: comparisons.map((item) => ({
              comparison: item.comparison,
              currentOptimizedCost: item.currentOptimizedCost,
              workloadId: item.workloadId,
            })),
          };

          const unpricedCount =
            submittedWorkloads.length - comparisons.length;

          return (
            <section className="mb-10 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
              <p className="text-xs font-semibold uppercase tracking-wide text-blue-600">
                Workload analysis
              </p>

              <h2 className="mt-2 text-2xl font-semibold text-slate-950">
                Your optimization report
              </h2>

              {comparisons.length > 0 ? (
                <>
                  {/* Overall spending */}
                  <div className="mt-6 grid gap-4 sm:grid-cols-3">
                    <div className="rounded-xl bg-slate-50 p-5">
                      <p className="text-sm text-slate-500">
                        Current baseline
                      </p>
                      <p className="mt-2 text-2xl font-bold text-slate-950">
                        ${summary.totalCurrentMonthlyCost.toFixed(2)}
                      </p>
                      <p className="text-xs text-slate-500">Per month</p>
                    </div>

                    <div className="rounded-xl bg-slate-50 p-5">
                      <p className="text-sm text-slate-500">
                        Optimized spend
                      </p>
                      <p className="mt-2 text-2xl font-bold text-slate-950">
                        ${summary.totalOptimizedMonthlyCost.toFixed(2)}
                      </p>
                      <p className="text-xs text-slate-500">Per month</p>
                    </div>

                    <div className="rounded-xl bg-blue-50 p-5">
                      <p className="text-sm text-blue-700">
                        Total estimated savings
                      </p>
                      <p className="mt-2 text-2xl font-bold text-blue-800">
                        ${summary.totalMonthlySavings.toFixed(2)}
                      </p>
                      <p className="text-xs text-blue-700">
                        {summary.totalSavingsPercentage.toFixed(2)}% ·
                        ${summary.totalAnnualSavings.toFixed(2)} annually
                      </p>
                    </div>
                  </div>

                  {/* Savings breakdown */}
                  <div className="mt-5 rounded-xl border border-slate-200 p-5">
                    <h3 className="font-semibold text-slate-900">
                      Where your savings come from
                    </h3>

                    <div className="mt-3 flex justify-between text-sm">
                      <span className="text-slate-600">
                        Caching and batch optimization
                      </span>
                      <span className="font-medium">
                        ${summary.totalOptimizationSavings.toFixed(2)}
                      </span>
                    </div>

                    <div className="mt-2 flex justify-between text-sm">
                      <span className="text-slate-600">
                        Switching models
                      </span>
                      <span className="font-medium">
                        ${summary.totalModelSwitchingSavings.toFixed(2)}
                      </span>
                    </div>
                  </div>

{/* Meterline pricing scenario */}
<div className="mt-5 rounded-xl border border-blue-200 bg-blue-50/50 p-5">
  <p className="text-xs font-semibold uppercase tracking-wide text-blue-700">
    Meterline committed-capacity scenario
  </p>

  <h3 className="mt-2 text-lg font-semibold text-slate-950">
    Estimated savings with Meterline
  </h3>

  <div className="mt-4 grid gap-4 sm:grid-cols-2">
    <div>
      <p className="text-sm text-slate-600">
        Estimated monthly cost
      </p>
      <p className="mt-1 text-2xl font-bold text-slate-950">
        ${summary.totalMeterlineMonthlyCost.toFixed(2)}
      </p>
    </div>

    <div>
      <p className="text-sm text-slate-600">
        Estimated monthly savings
      </p>
      <p className="mt-1 text-2xl font-bold text-blue-700">
        ${summary.totalMeterlineMonthlySavings.toFixed(2)}
      </p>
    </div>
  </div>

  <p className="mt-3 text-sm text-slate-600">
    Estimated annual savings:
    {" "}
    <strong>
      ${(summary.totalMeterlineAnnualSavings).toFixed(2)}
    </strong>
  </p>

  <p className="mt-3 text-xs text-slate-500">
    Illustrative 20% committed-capacity discount applied to baseline
    spend. Actual eligibility and pricing require confirmation.
  </p>

  {summary.totalMeterlineMonthlySavings > 1000 && (
    <div className="mt-5 rounded-xl bg-blue-100 p-4">
      <p className="font-semibold text-blue-900">
        Your estimated savings exceed $1,000/month.
      </p>
      <p className="mt-1 text-sm text-blue-800">
        Your workload may be worth reviewing for committed-capacity pricing.
      </p>
    </div>
  )}
</div>

{/* Savings contribution chart */}
<div className="mt-5 rounded-xl border border-gray-200 bg-white p-5">
  <h3 className="text-lg font-semibold text-gray-900">
    Where your savings come from
  </h3>
  <p className="mt-1 text-sm text-gray-500">
    Breakdown of savings from model optimization and model switching.
    Meterline is shown separately above.
  </p>

  {(() => {
    const optimizationSavings = Math.max(
      0,
      summary.totalOptimizationSavings
    );
    const modelSwitchingSavings = Math.max(
      0,
      summary.totalModelSwitchingSavings
    );
    const total =
      optimizationSavings + modelSwitchingSavings;

    const items = [
      {
        label: "Caching and batch optimization",
        value: optimizationSavings,
      },
      {
        label: "Switching to recommended models",
        value: modelSwitchingSavings,
      },
    ];

    return (
      <div className="mt-5 space-y-5">
        {items.map((item) => {
          const percentage =
            total > 0 ? (item.value / total) * 100 : 0;

          return (
            <div key={item.label}>
              <div className="mb-2 flex justify-between gap-3 text-sm">
                <span className="text-gray-700">{item.label}</span>
                <span className="font-semibold text-gray-900">
                  ${item.value.toFixed(2)}
                </span>
              </div>

              <div className="h-3 overflow-hidden rounded-full bg-gray-100">
                <div
                  className="h-full rounded-full bg-blue-600 transition-all"
                  style={{ width: `${percentage}%` }}
                />
              </div>

              <p className="mt-1 text-xs text-gray-500">
                {percentage.toFixed(1)}% of total optimizer savings
              </p>
            </div>
          );
        })}

        {total === 0 && (
          <p className="text-sm text-gray-500">
            No optimization savings found for the current workload.
          </p>
        )}

        <div className="border-t border-gray-100 pt-3">
          <div className="flex justify-between text-sm font-semibold">
            <span>Total optimizer savings</span>
            <span>${total.toFixed(2)}/month</span>
          </div>
        </div>
      </div>
    );
  })()}
</div>

                  {/* Shareable report */}
                  <div className="mt-6 rounded-xl border border-slate-200 p-5">
                    <h3 className="font-semibold text-slate-900">
                      Share your optimization report
                    </h3>
                    <p className="mt-1 text-sm text-slate-500">
                      Generate a link to view these audit results.
                    </p>

                    <button
                      type="button"
                      onClick={() => handleShareReport(reportData)}
                      disabled={shareLoading}
                      className="mt-4 rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
                    >
                      {shareLoading ? "Creating report..." : "Share Report"}
                    </button>

                    {shareUrl && (
                      <div className="mt-4 rounded-lg bg-green-50 p-4">
                        <p className="text-sm font-semibold text-green-800">
                          Report created successfully!
                        </p>
                        <div className="mt-2 flex flex-wrap gap-2">
                          <input
                            readOnly
                            value={shareUrl}
                            className="min-w-0 flex-1 rounded-lg border p-2 text-sm"
                          />
                          <button
                            type="button"
                            onClick={() => {
                              void navigator.clipboard.writeText(shareUrl);
                            }}
                            className="rounded-lg bg-slate-900 px-4 py-2 text-sm text-white"
                          >
                            Copy link
                          </button>
                        </div>
                      </div>
                    )}

                    {shareError && (
                      <p role="alert" className="mt-3 text-sm text-red-600">
                        {shareError}
                      </p>
                    )}
                  </div>

                  {/* Individual workloads */}
                  <div className="mt-8 space-y-6">
                    {comparisons.map((item, index) => {
                      const comparison = item.comparison;
                      const recommendations =
                        comparison.recommendations.slice(0, 3);

                      return (
                        <div
                          key={item.workloadId}
                          className="rounded-xl border border-slate-200 p-5"
                        >
                          <h3 className="font-semibold text-slate-900">
                            Workload {index + 1}
                          </h3>

                          <div className="mt-3 space-y-2 text-sm">
                            <div className="flex justify-between gap-3">
                              <span className="text-slate-500">
                                Current model
                              </span>
                              <span className="font-medium">
                                {comparison.currentModel}
                              </span>
                            </div>

                            <div className="flex justify-between gap-3">
                              <span className="text-slate-500">
                                Current baseline
                              </span>
                              <span>
                                ${comparison.currentMonthlyCost.toFixed(2)}
                              </span>
                            </div>

                            <div className="flex justify-between gap-3">
                              <span className="text-slate-500">
                                Current optimized cost
                              </span>
                              <span>
                                ${comparison.currentOptimizedCost.toFixed(2)}
                              </span>
                            </div>
                          </div>

                          <h4 className="mt-6 font-semibold text-slate-900">
                            Top 3 alternative models
                          </h4>

                          {recommendations.length > 0 ? (
                            <div className="mt-3 space-y-3">
                              {recommendations.map((recommendation, rank) => (
                                <div
                                  key={recommendation.modelId}
                                  className="rounded-lg bg-slate-50 p-4"
                                >
                                  <div className="flex flex-wrap items-center justify-between gap-2">
                                    <div>
                                      <p className="text-xs text-slate-500">
                                        Option {rank + 1} ·{" "}
                                        {recommendation.qualityTier}
                                      </p>
                                      <p className="font-semibold text-slate-900">
                                        {recommendation.modelName}
                                      </p>
                                      <p className="text-xs text-slate-500">
                                        {recommendation.provider}
                                      </p>
                                      <ul className="mt-2 space-y-1">
  {recommendation.reason.map((item, index) => (
    <li
      key={index}
      className="text-xs text-slate-600"
    >
      • {item}
    </li>
  ))}
</ul>
                                    </div>

                                    <div className="text-right">
                                      <p className="font-semibold text-slate-900">
                                        ${recommendation.monthlyCost.toFixed(2)}
                                      </p>
                                      <p className={`text-xs ${
                                        recommendation.monthlySavings >= 0
                                          ? "text-green-700"
                                          : "text-red-600"
                                      }`}>
                                        {recommendation.monthlySavings >= 0
                                          ? "Saves"
                                          : "Costs more"}{" "}
                                        ${Math.abs(
                                          recommendation.monthlySavings
                                        ).toFixed(2)}
                                        /month
                                      </p>
                                    </div>
                                  </div>
                                </div>
                              ))}
                            </div>
                          ) : (
                            <p className="mt-3 text-sm text-slate-500">
                              No eligible alternative models were found for
                              this workload and quality requirement.
                            </p>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </>
              ) : (
                <p className="mt-5 text-sm text-amber-700">
                  No workloads could be priced using the current catalogue.
                </p>
              )}

              {unpricedCount > 0 && (
                <p className="mt-4 text-sm text-amber-700">
                  {unpricedCount} workload(s) could not be priced because
                  their model pricing is missing.
                </p>
              )}

              <p className="mt-5 text-xs text-slate-500">
                Estimates use the pricing catalogue and configured
                optimization assumptions. Actual provider costs may vary.
                Meterline committed-capacity pricing is not included here.
              </p>
            </section>
          );
        })()}
      
      </div>
        <LeadCaptureForm />
    </main>
  );
}

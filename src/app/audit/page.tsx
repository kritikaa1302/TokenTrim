
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import {
  providers,
  getModelsByProvider,
  type Provider,
} from "@/lib/data/models";

import {
  workloadListSchema,
  type ValidatedWorkload,
} from "@/lib/schemas/workload";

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
  const [workloads, setWorkloads] = useState<Workload[]>([
    createWorkload(),
  ]);

  const [restored, setRestored] = useState(false);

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
                repeatedPrefixShare: String(item.repeatedPrefixShare),
                batchEligibleShare: String(item.batchEligibleShare),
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

  // Save workloads whenever the form changes.
  useEffect(() => {
    if (restored) {
      localStorage.setItem(
        "tokentrim-workloads",
        JSON.stringify(workloads)
      );
    }
  }, [workloads, restored]);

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

        if (field === "provider") {
          const nextProvider = value as Provider;
          const availableModels = getModelsByProvider(nextProvider);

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
  }

  function addWorkload() {
    setWorkloads((current) => [
      ...current,
      createWorkload(),
    ]);
  }

  function removeWorkload(id: string) {
    setWorkloads((current) =>
      current.length > 1
        ? current.filter((workload) => workload.id !== id)
        : current
    );
  }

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

    alert("All workloads passed validation!");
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

        {/* Workload form */}
        <form onSubmit={handleSubmit} className="space-y-6">

          {workloads.map((workload, index) => {
            const availableModels = getModelsByProvider(
              workload.provider
            );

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
      </div>
    </main>
  );
}

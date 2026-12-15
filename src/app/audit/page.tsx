
"use client";
import Link from "next/link";
import { useEffect, useState } from "react";

type Workload = {
  id: string;
  provider: string;
  model: string;
  requestsPerMonth: string;
  inputTokens: string;
  outputTokens: string;
  taskType: string;
  quality: string;
  repeatedPrefixShare: string;
  batchEligibleShare: string;
};

const modelCatalog: Record<string, string[]> = {
  OpenAI: ["GPT-6.3 Astra", "GPT-6.2 Sol", "GPT-6 Luna"],
  Anthropic: ["Claude Opus 5", "Claude Sonnet 5", "Claude Haiku 4.5"],
  Google: ["Gemini 3.1 Pro", "Gemini 3.8 Flash", "Gemini 3.5 Flash-Lite"],
  Mistral: ["Mistral Large 4", "Mistral Medium 3.5", "Mistral Small 4"],
  DeepSeek: ["DeepSeek V4 Pro", "DeepSeek V4.1 Flash"],
  Groq: ["GPT-OSS 120B", "Llama 3.3 70B", "Llama 3.1 8B"],
};

const providers = Object.keys(modelCatalog);

const createWorkload = (): Workload => ({
  id: crypto.randomUUID(),
  provider: "OpenAI",
  model: modelCatalog.OpenAI[0],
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

  // Restore saved workloads after the page loads.
useEffect(() => {
  let cancelled = false;

  const restoreWorkloads = async () => {
    try {
      const saved = localStorage.getItem("tokentrim-workloads");

      if (saved) {
        const parsed = JSON.parse(saved);

        if (Array.isArray(parsed) && parsed.length > 0) {
          setWorkloads(parsed);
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

  // Save whenever the workloads change.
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
        if (workload.id !== id) return workload;

        if (field === "provider") {
          return {
            ...workload,
            provider: value,
            model: modelCatalog[value][0],
          };
        }

        return { ...workload, [field]: value };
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

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const invalid = workloads.some((workload) =>
      [
        workload.requestsPerMonth,
        workload.inputTokens,
        workload.outputTokens,
      ].some((value) => value.trim() === "" || Number(value) < 0)
    );

    if (invalid) {
      alert("Please enter valid request and token volumes.");
      return;
    }

    // For now, keep the validated workload data saved.
    // Cost analysis will be implemented in a later step.
    localStorage.setItem(
      "tokentrim-workloads",
      JSON.stringify(workloads)
    );

    alert("Workloads saved! Cost analysis is coming next.");
  }

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8 sm:px-6">
      <div className="mx-auto max-w-4xl">
        <header className="mb-10 flex items-center justify-between">
          <Link href="/" className="text-xl font-bold tracking-tight">
  TokenTrim<span className="text-blue-600">.</span>
</Link>

          <span className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs text-slate-600">
            Workload audit
          </span>
        </header>

        <section className="mb-8">
          <p className="mb-3 text-sm font-semibold text-blue-600">
            STEP 1 · YOUR CURRENT AI USAGE
          </p>

          <h1 className="text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
            Let&apos;s understand your LLM workloads.
          </h1>

          <p className="mt-3 max-w-2xl leading-7 text-slate-600">
            Tell us which models you use, how often you use them,
            and what kind of work they perform. We&apos;ll use this information to estimate your current API spending.
          </p>
        </section>

        <form onSubmit={handleSubmit} className="space-y-6">
          {workloads.map((workload, index) => (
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
                <label className="text-sm font-medium text-slate-700">
                  Provider
                  <select
                    className={inputClass}
                    value={workload.provider}
                    onChange={(e) =>
                      updateWorkload(
                        workload.id,
                        "provider",
                        e.target.value
                      )
                    }
                  >
                    {providers.map((provider) => (
                      <option key={provider} value={provider}>
                        {provider === "Groq"
                          ? "Groq (hosted open-weight models)"
                          : provider}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="text-sm font-medium text-slate-700">
                  Model
                  <select
                    className={inputClass}
                    value={workload.model}
                    onChange={(e) =>
                      updateWorkload(
                        workload.id,
                        "model",
                        e.target.value
                      )
                    }
                  >
                    {modelCatalog[workload.provider].map((model) => (
                      <option key={model} value={model}>
                        {model}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="text-sm font-medium text-slate-700">
                  Requests per month
                  <input
                    required
                    min="0"
                    type="number"
                    placeholder="e.g. 100000"
                    className={inputClass}
                    value={workload.requestsPerMonth}
                    onChange={(e) =>
                      updateWorkload(
                        workload.id,
                        "requestsPerMonth",
                        e.target.value
                      )
                    }
                  />
                </label>

                <label className="text-sm font-medium text-slate-700">
                  Average input tokens per request
                  <input
                    required
                    min="0"
                    type="number"
                    placeholder="e.g. 1500"
                    className={inputClass}
                    value={workload.inputTokens}
                    onChange={(e) =>
                      updateWorkload(
                        workload.id,
                        "inputTokens",
                        e.target.value
                      )
                    }
                  />
                </label>

                <label className="text-sm font-medium text-slate-700">
                  Average output tokens per request
                  <input
                    required
                    min="0"
                    type="number"
                    placeholder="e.g. 500"
                    className={inputClass}
                    value={workload.outputTokens}
                    onChange={(e) =>
                      updateWorkload(
                        workload.id,
                        "outputTokens",
                        e.target.value
                      )
                    }
                  />
                </label>

                <label className="text-sm font-medium text-slate-700">
                  Task type
                  <select
                    className={inputClass}
                    value={workload.taskType}
                    onChange={(e) =>
                      updateWorkload(
                        workload.id,
                        "taskType",
                        e.target.value
                      )
                    }
                  >
                    <option>Chat</option>
                    <option>Classification / Extraction</option>
                    <option>Summarisation</option>
                    <option>Code generation</option>
                    <option>RAG / Q&A</option>
                    <option>Agentic / Multi-step</option>
                  </select>
                </label>

                <label className="text-sm font-medium text-slate-700 sm:col-span-2">
                  Quality requirement
                  <select
                    className={inputClass}
                    value={workload.quality}
                    onChange={(e) =>
                      updateWorkload(
                        workload.id,
                        "quality",
                        e.target.value
                      )
                    }
                  >
                    <option>Must stay frontier</option>
                    <option>Good enough is fine</option>
                    <option>Cheapest that works</option>
                  </select>
                </label>

                <label className="text-sm font-medium text-slate-700">
                  Repeated input prefix share (%)
                  <input
                    type="number"
                    min="0"
                    max="100"
                    className={inputClass}
                    value={workload.repeatedPrefixShare}
                    onChange={(e) =>
                      updateWorkload(
                        workload.id,
                        "repeatedPrefixShare",
                        e.target.value
                      )
                    }
                  />
                  <span className="mt-1 block text-xs font-normal text-slate-500">
                    How much of your input repeats across requests?
                  </span>
                </label>

                <label className="text-sm font-medium text-slate-700">
                  Requests that can wait up to 24 hours (%)
                  <input
                    type="number"
                    min="0"
                    max="100"
                    className={inputClass}
                    value={workload.batchEligibleShare}
                    onChange={(e) =>
                      updateWorkload(
                        workload.id,
                        "batchEligibleShare",
                        e.target.value
                      )
                    }
                  />
                  <span className="mt-1 block text-xs font-normal text-slate-500">
                    These requests may qualify for batch pricing.
                  </span>
                </label>
              </div>
            </section>
          ))}

          <button
            type="button"
            onClick={addWorkload}
            className="w-full rounded-xl border border-dashed border-blue-300 bg-blue-50/50 px-5 py-4 text-sm font-semibold text-blue-700 transition hover:bg-blue-50"
          >
            + Add another workload
          </button>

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

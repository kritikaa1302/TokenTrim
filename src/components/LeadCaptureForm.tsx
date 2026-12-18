
"use client";

import { useState } from "react";

export default function LeadCaptureForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    monthlyAiSpend: "",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement>
  ) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setMessage("");
    setError("");

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          company: form.company,
          monthlyAiSpend: Number(form.monthlyAiSpend),
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Unable to submit your details.");
      }

      setMessage("Thanks! Your details have been submitted.");
      setForm({
        name: "",
        email: "",
        company: "",
        monthlyAiSpend: "",
      });
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="mx-auto my-12 max-w-2xl rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
      <h2 className="text-2xl font-bold text-gray-900">
        Want to reduce your AI spending?
      </h2>
      <p className="mt-2 text-sm text-gray-600">
        Share your details and our team can help you explore
        potential savings.
      </p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Full name"
          required
          minLength={2}
          maxLength={100}
          className="w-full rounded-lg border p-3"
        />

        <input
          name="email"
          type="email"
          value={form.email}
          onChange={handleChange}
          placeholder="Work email"
          required
          maxLength={254}
          className="w-full rounded-lg border p-3"
        />

        <input
          name="company"
          value={form.company}
          onChange={handleChange}
          placeholder="Company name (optional)"
          maxLength={150}
          className="w-full rounded-lg border p-3"
        />

        <input
          name="monthlyAiSpend"
          type="number"
          min="0"
          max="100000000"
          step="0.01"
          value={form.monthlyAiSpend}
          onChange={handleChange}
          placeholder="Monthly AI spend (USD)"
          required
          className="w-full rounded-lg border p-3"
        />

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-lg bg-black px-5 py-3 font-medium text-white disabled:opacity-50"
        >
          {loading ? "Submitting..." : "Get in touch"}
        </button>

        {message && <p className="text-sm text-green-600">{message}</p>}
        {error && <p className="text-sm text-red-600">{error}</p>}
      </form>
    </section>
  );
}


import Link from "next/link";

export default function ReportsLandingPage() {
  return (
    <main className="min-h-screen bg-slate-50 px-5 py-20">
      <div className="mx-auto max-w-2xl rounded-2xl border bg-white p-10 text-center">
        <p className="font-bold tracking-wider text-blue-600">
          TOKENTRIM
        </p>

        <h1 className="mt-4 text-3xl font-bold text-slate-900">
          Your AI cost reports
        </h1>

        <p className="mt-4 text-slate-500">
          Shared optimization reports can be accessed using
          their unique report links.
        </p>

        <Link
          href="/audit"
          className="mt-8 inline-block rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700"
        >
          Create a new audit
        </Link>
      </div>
    </main>
  );
}

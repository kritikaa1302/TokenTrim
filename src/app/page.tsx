import Link from "next/link";

export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-6xl flex-col px-6 py-8">
      <header className="flex items-center justify-between">
        <Link href="/" className="text-xl font-bold tracking-tight">TokenTrim<span className="text-blue-600">.</span></Link>
        <span className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs text-slate-600">LLM cost optimizer</span>
      </header>
      <section className="flex flex-1 flex-col items-center justify-center py-24 text-center">
        <p className="mb-5 rounded-full bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700">Make every token count</p>
        <h1 className="max-w-3xl text-5xl font-semibold tracking-tight text-slate-950 sm:text-6xl">Trim your tokens.<br /><span className="text-blue-600">Slash your AI costs.</span></h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">Find where your LLM spend is going, compare smarter model choices, and uncover practical ways to reduce your API bill.</p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
        <Link
          href="/audit"
          className="rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700" >
          Start free audit →
        </Link>
          <span className="rounded-xl border border-slate-300 bg-white px-6 py-3 font-semibold text-slate-700">No login required</span>
        </div>
        <p className="mt-12 text-sm text-slate-500">A Meterline product concept · Built for teams using LLM APIs</p>
      </section>
    </main>
  );
}

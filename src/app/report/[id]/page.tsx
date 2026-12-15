type ReportPageProps = { params: Promise<{ id: string }> };

export default async function ReportPage({ params }: ReportPageProps) {
  const { id } = await params;
  return (
    <main className="mx-auto max-w-3xl px-6 py-20">
      <p className="text-sm font-semibold text-blue-600">TOKENTRIM REPORT</p>
      <h1 className="mt-3 text-3xl font-bold">Shared optimization report</h1>
      <p className="mt-3 text-slate-600">Report reference: {id}</p>
      <p className="mt-6 text-sm text-slate-500">Report rendering and public-data sanitization will be implemented on Day 5.</p>
    </main>
  );
}

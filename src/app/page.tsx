export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <h1 className="text-4xl font-bold text-brand">Ganakara</h1>
      <p className="mt-2 text-ink-muted">AI Personal Finance</p>
      <div className="mt-8 rounded-xl bg-white p-6 shadow-sm border border-surface-border">
        <p className="text-semantic-income font-semibold tabular-nums">+ Rp 5.000.000</p>
        <p className="text-semantic-expense font-semibold tabular-nums">- Rp 1.200.000</p>
      </div>
    </main>
  )
}

export function Education() {
  const schools = [
    { program: 'MSc Petroleum & Environmental Technology – Novena University Ogume', year: '2024' },
    { program: 'BSc Geology – FUPRE', year: '2018' },
  ]

  return (
    <div className="grid gap-6">
      <h2 className="text-2xl font-semibold bg-gradient-to-r from-brand to-brand-dark bg-clip-text text-transparent">Education</h2>
      <ul className="grid gap-3">
        {schools.map((s) => (
          <li key={s.program} className="card p-4 flex items-center justify-between">
            <span>{s.program}</span>
            <span className="text-sm text-slate-600 dark:text-slate-300">{s.year}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
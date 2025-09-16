export function Experience() {
  const roles = [
    { role: 'Co-Founder, Odysia', period: '2024–present' },
    { role: 'Freelance Web Developer', period: '2023–present' },
    { role: 'Field Logistics Coordinator, Bond Excellence Logistics', period: '2021–2023' },
    { role: 'HSE Personnel, Maylaju Global Resources', period: '2019–2021' },
    { role: 'Intern, Earth Probe Nigeria Limited', period: '2016' },
  ]

  return (
    <div className="grid gap-6">
      <h2 className="text-2xl font-semibold bg-gradient-to-r from-brand to-brand-dark bg-clip-text text-transparent">Experience</h2>
      <ol className="relative border-s border-slate-200 dark:border-slate-800 ml-4">
        {roles.map((r) => (
          <li key={r.role} className="mb-6 ml-4">
            <div className="absolute w-3 h-3 bg-brand rounded-full -left-1.5 mt-2" />
            <h3 className="font-medium">{r.role}</h3>
            <p className="text-sm text-slate-600 dark:text-slate-300">{r.period}</p>
          </li>
        ))}
      </ol>
    </div>
  )
}
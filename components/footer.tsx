export function Footer() {
  return (
    <footer className="border-t border-slate-200 dark:border-slate-800 mt-12">
      <div className="container-default py-6 text-sm flex items-center justify-between">
        <p>© {new Date().getFullYear()} Akwerigbe O. Okeoghene</p>
        <p className="text-slate-500">Built with Next.js, Tailwind, and Framer Motion</p>
      </div>
    </footer>
  )
}
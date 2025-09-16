"use client"

import { projects } from '@/lib/projects'
import { motion } from 'framer-motion'
import { Github, ExternalLink } from 'lucide-react'

export function Projects() {
  return (
    <div className="grid gap-6">
      <h2 className="text-2xl font-semibold bg-gradient-to-r from-brand to-brand-dark bg-clip-text text-transparent">Projects</h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((p) => (
          <motion.div
            key={p.title}
            className="group relative card p-5 flex flex-col justify-between transition-transform"
            whileHover={{ y: -6 }}
            transition={{ type: 'spring', stiffness: 300, damping: 22 }}
          >
            {/* gradient top border accent */}
            <div aria-hidden className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-brand to-brand-dark rounded-t" />

            <div>
              <h3 className="font-semibold text-lg mb-2">{p.title}</h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 mb-4">{p.description}</p>
              <div className="flex flex-wrap gap-2 mb-4">
                {p.tech.map((t) => (
                  <span key={t} className="text-xs px-2 py-1 rounded border border-slate-200 dark:border-slate-800 bg-white/60 dark:bg-slate-900/40">
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-3 mt-2">
              {p.github && (
                <a href={p.github} target="_blank" className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors" aria-label="GitHub">
                  <Github size={16} />
                  <span className="text-sm">Code</span>
                </a>
              )}
              {p.demo && (
                <a href={p.demo} target="_blank" className="btn !py-1.5 !px-3 inline-flex items-center gap-2" aria-label="Live Demo">
                  <ExternalLink size={16} />
                  <span className="text-sm">Live</span>
                </a>
              )}
            </div>

            {/* hover ring */}
            <div aria-hidden className="pointer-events-none absolute inset-0 rounded-lg ring-0 ring-brand/0 group-hover:ring-8 group-hover:ring-brand/5 transition-all" />
          </motion.div>
        ))}
      </div>
    </div>
  )
}
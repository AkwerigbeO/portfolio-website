"use client"

import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

export function Hero() {
  return (
    <div className="relative grid gap-8 text-center py-16 md:py-24">
      {/* background subtle gradient blob */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="mx-auto h-64 w-64 md:h-96 md:w-96 rounded-full blur-3xl opacity-25 bg-gradient-to-tr from-brand/50 to-brand-dark/40 translate-y-4" />
      </div>

      <motion.h1
        className="text-4xl md:text-6xl font-extrabold tracking-tight"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        Akwerigbe O. Okeoghene
      </motion.h1>

      <motion.p
        className="text-lg md:text-2xl text-slate-600 dark:text-slate-300"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
      >
        Cloud Engineer • Frontend Developer • AI Integrator
      </motion.p>

      <motion.p
        className="max-w-2xl mx-auto text-slate-600 dark:text-slate-300"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        I build scalable cloud solutions, intuitive web applications, and integrate AI into products. Passionate about bridging technology with real-world impact.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="flex items-center justify-center gap-3"
      >
        <a href="#projects" className="btn">
          View Projects <ArrowRight size={16} />
        </a>
        <a href="#contact" className="inline-flex items-center gap-2 rounded-md border border-slate-200 dark:border-slate-800 px-4 py-2 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
          Contact Me
        </a>
      </motion.div>
    </div>
  )
}
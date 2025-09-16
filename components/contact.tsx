"use client"

import { Github, Linkedin, Mail } from 'lucide-react'
import { motion } from 'framer-motion'

export function Contact() {
  const links = [
    { href: 'https://github.com/AkwerigbeO', label: 'GitHub', icon: <Github size={18} /> },
    { href: '#', label: 'LinkedIn', icon: <Linkedin size={18} /> },
    { href: 'mailto:akwerigbeoke@gmail.com', label: 'Email', icon: <Mail size={18} /> },
  ]

  return (
    <div className="grid gap-6">
      <h2 className="text-2xl font-semibold bg-gradient-to-r from-brand to-brand-dark bg-clip-text text-transparent">Contact</h2>
      <div className="flex flex-wrap gap-3">
        {links.map((l) => (
          <motion.a
            key={l.label}
            href={l.href}
            target={l.href.startsWith('http') ? '_blank' : undefined}
            className="card px-4 py-2 inline-flex items-center gap-2 hover:-translate-y-0.5 transition-transform"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            {l.icon}
            <span>{l.label}</span>
          </motion.a>
        ))}
      </div>
    </div>
  )
}
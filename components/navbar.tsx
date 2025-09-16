"use client"

import Link from 'next/link'
import { useTheme } from 'next-themes'
import { useEffect, useState } from 'react'
import { Menu, Moon, Sun } from 'lucide-react'
import { motion } from 'framer-motion'

const navItems = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#projects', label: 'Projects' },
  { href: '#experience', label: 'Experience' },
  { href: '#education', label: 'Education' },
  { href: '#contact', label: 'Contact' },
]

export function Navbar() {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => setMounted(true), [])

  return (
    <header className="sticky top-0 z-50 backdrop-blur bg-white/60 dark:bg-slate-950/60 border-b border-slate-200/60 dark:border-slate-800/60">
      <nav className="container-default flex items-center justify-between py-3">
        <Link href="#home" className="font-semibold">
          <span className="bg-gradient-to-r from-brand to-brand-dark bg-clip-text text-transparent">AO. Okeoghene</span>
        </Link>

        <div className="hidden md:flex gap-6">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="text-sm hover:text-brand transition-colors">
              {item.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          {mounted && (
            <button
              aria-label="Toggle theme"
              className="p-2 rounded-md border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800"
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            >
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </button>
          )}

          <button className="md:hidden p-2" onClick={() => setOpen((o) => !o)} aria-label="Toggle menu">
            <Menu />
          </button>
        </div>
      </nav>

      <motion.div
        initial={false}
        animate={{ height: open ? 'auto' : 0 }}
        className="md:hidden overflow-hidden border-t border-slate-200 dark:border-slate-800"
      >
        <div className="container-default py-2 flex flex-col gap-2">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="py-2" onClick={() => setOpen(false)}>
              {item.label}
            </a>
          ))}
        </div>
      </motion.div>
    </header>
  )
}
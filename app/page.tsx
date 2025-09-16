"use client"

import { motion } from 'framer-motion'
import { Hero } from '@/components/hero'
import { About } from '@/components/about'
import { Projects } from '@/components/projects'
import { Experience } from '@/components/experience'
import { Education } from '@/components/education'
import { Contact } from '@/components/contact'
import { Loader } from '@/components/loader'
import { useEffect, useState } from 'react'

export default function HomePage() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1200) // simple page loader
    return () => clearTimeout(t)
  }, [])

  if (loading) return <Loader />

  return (
    <main className="container-default">
      <section id="home" className="section">
        <Hero />
      </section>

      <motion.section id="about" className="section" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
        <About />
      </motion.section>

      <motion.section id="projects" className="section" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.05 }}>
        <Projects />
      </motion.section>

      <motion.section id="experience" className="section" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.1 }}>
        <Experience />
      </motion.section>

      <motion.section id="education" className="section" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.15 }}>
        <Education />
      </motion.section>

      <motion.section id="contact" className="section" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.2 }}>
        <Contact />
      </motion.section>
    </main>
  )
}
"use client"

import { motion } from 'framer-motion'

export function Loader() {
  return (
    <div className="min-h-[60vh] grid place-items-center">
      <motion.div
        className="w-16 h-16 rounded-full border-4 border-brand/30 border-t-brand"
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
      />
    </div>
  )
}
'use client'

import { motion } from 'framer-motion'
import { usePathname } from 'next/navigation'

export default function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()

  return (
    <motion.div
      key={pathname}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Curtain reveal */}
      <motion.div
        className="fixed inset-0 z-[9999] pointer-events-none"
        initial={{ scaleY: 1, transformOrigin: 'top' }}
        animate={{ scaleY: 0, transformOrigin: 'bottom' }}
        transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
        style={{ background: '#000' }}
      />
      {children}
    </motion.div>
  )
}

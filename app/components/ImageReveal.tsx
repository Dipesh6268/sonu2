'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

interface Props {
  src: string
  alt: string
  className?: string
  parallax?: boolean
  aspectRatio?: string
}

export default function ImageReveal({
  src,
  alt,
  className = '',
  parallax = false,
  aspectRatio = '4/5',
}: Props) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })

  const y = useTransform(scrollYProgress, [0, 1], parallax ? ['-12%', '12%'] : ['0%', '0%'])
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.1, 1, 1.05])

  return (
    <div
      ref={ref}
      className={`relative overflow-hidden ${className}`}
      style={{ aspectRatio }}
    >
      <motion.div
        className="absolute inset-0"
        initial={{ scale: 1.15, clipPath: 'inset(20% 0 0 0)' }}
        whileInView={{ scale: 1, clipPath: 'inset(0 0 0 0)' }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
      >
        <motion.img
          src={src}
          alt={alt}
          loading="eager"
          style={{ y, scale: parallax ? scale : 1 }}
          className="absolute inset-0 w-full h-[110%] object-cover"
        />
      </motion.div>
    </div>
  )
}

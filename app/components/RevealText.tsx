'use client'

import { motion, type Variants } from 'framer-motion'

interface RevealTextProps {
  text: string
  className?: string
  delay?: number
  staggerType?: 'word' | 'char'
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span'
}

export default function RevealText({
  text,
  className = '',
  delay = 0,
  staggerType = 'word',
  as = 'h2',
}: RevealTextProps) {
  const items = staggerType === 'word' ? text.split(' ') : text.split('')

  const container: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: staggerType === 'word' ? 0.08 : 0.025,
        delayChildren: delay,
      },
    },
  }

  const item: Variants = {
    hidden: {
      y: '110%',
      opacity: 0,
    },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
      },
    },
  }

  const Tag: any = as // polymorphic tag (h1/h2/etc)

  return (
    <Tag className={className}>
      <motion.span
        className="inline-block"
        variants={container}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-50px' }}
      >
        {items.map((piece, i) => (
          <span key={i} className="inline-block" style={{ clipPath: 'inset(0 -4px -0.4em -4px)' }}>
            <motion.span variants={item} className="inline-block">
              {piece}
            </motion.span>
            {staggerType === 'word' && i < items.length - 1 && ' '}
          </span>
        ))}
      </motion.span>
    </Tag>
  )
}

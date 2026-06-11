'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence, useMotionValue, useSpring } from 'framer-motion'

export default function CustomCursor() {
  const mouseX = useMotionValue(-100)
  const mouseY = useMotionValue(-100)
  
  // Only use spring for the trailing ring to create a cool effect, keep main dot at 0 latency
  const ringSpringConfig = { stiffness: 200, damping: 28, mass: 0.6 }
  const ringX = useSpring(mouseX, ringSpringConfig)
  const ringY = useSpring(mouseY, ringSpringConfig)

  const [state, setState] = useState<'default' | 'hover' | 'video' | 'link'>('default')
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mouseX.set(e.clientX)
      mouseY.set(e.clientY)
      if (!isVisible) setIsVisible(true)
      
      const target = e.target as HTMLElement
      const isVideo = target.closest('[data-cursor="video"]') !== null
      const isHover = target.closest('[data-cursor="hover"]') !== null
      const isLink = target.closest('a, button') !== null
      
      if (isVideo) setState('video')
      else if (isHover) setState('hover')
      else if (isLink) setState('link')
      else setState('default')
    }

    window.addEventListener('mousemove', onMove)
    document.addEventListener('mouseenter', () => setIsVisible(true))
    document.addEventListener('mouseleave', () => setIsVisible(false))
    
    return () => {
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseenter', () => setIsVisible(true))
      document.removeEventListener('mouseleave', () => setIsVisible(false))
    }
  }, [isVisible, mouseX, mouseY])

  const ringSize = state === 'video' ? 80 : state === 'hover' ? 56 : state === 'link' ? 40 : 40

  return (
    <>
      {/* Main dot */}
      <motion.div
        className="hidden md:block fixed top-0 left-0 z-[99999] pointer-events-none -ml-[6px] -mt-[6px]"
        style={{ x: mouseX, y: mouseY, willChange: 'transform' }}
        animate={{
          scale: state !== 'default' ? 0 : 1,
          opacity: isVisible ? 1 : 0,
        }}
        transition={{ duration: 0.15 }}
      >
        <div className="w-3 h-3 rounded-full bg-red-500"
          style={{ boxShadow: '0 0 8px rgba(255,30,30,0.8), 0 0 20px rgba(255,30,30,0.4)' }} />
      </motion.div>

      {/* Trailing ring / label */}
      <motion.div
        className="hidden md:flex fixed top-0 left-0 z-[99998] pointer-events-none items-center justify-center -ml-10 -mt-10"
        style={{ x: ringX, y: ringY, width: 80, height: 80 }}
      >
        <motion.div
          className="flex items-center justify-center"
          animate={{
            width: ringSize,
            height: ringSize,
            opacity: isVisible ? 1 : 0,
          }}
          transition={{ type: 'spring', stiffness: 200, damping: 28, mass: 0.6 }}
          style={{ borderRadius: '50%' }}
        >
        <div
          className="w-full h-full rounded-full flex items-center justify-center relative"
          style={{
            border: state === 'default' ? '1px solid rgba(255,80,80,0.5)' : '1.5px solid rgba(255,30,30,0.8)',
            background: state === 'video' ? 'rgba(255,30,30,0.15)' : state === 'hover' ? 'rgba(255,30,30,0.08)' : 'transparent',
            boxShadow: state !== 'default' ? '0 0 20px rgba(255,30,30,0.2)' : 'none',
          }}
        >
          <AnimatePresence mode="wait">
            {state === 'video' && (
              <motion.span key="play"
                className="text-white text-[9px] font-bold tracking-[0.2em] uppercase"
                initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.15 }}>
                PLAY
              </motion.span>
            )}
            {state === 'hover' && (
              <motion.span key="view"
                className="text-white text-[9px] font-bold tracking-[0.2em] uppercase"
                initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.15 }}>
                VIEW
              </motion.span>
            )}
          </AnimatePresence>
        </div>
        </motion.div>
      </motion.div>
    </>
  )
}

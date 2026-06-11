'use client'

import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import Lenis from 'lenis'

export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const [lenisInst, setLenisInst] = useState<Lenis | null>(null)

  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.085,
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
      syncTouch: true,
    })

    setLenisInst(lenis)

    let rafId: number

    function raf(time: number) {
      lenis.raf(time)
      rafId = requestAnimationFrame(raf)
    }

    rafId = requestAnimationFrame(raf)

    return () => {
      cancelAnimationFrame(rafId)
      lenis.destroy()
    }
  }, [])

  useEffect(() => {
    if (lenisInst) {
      lenisInst.scrollTo(0, { immediate: true })
    }
  }, [pathname, lenisInst])

  return <div style={{ position: 'relative' }}>{children}</div>
}

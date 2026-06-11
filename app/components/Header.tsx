'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { BRAND, NAV } from '../utils/constants'

type NavItem = {
  label: string
  href: string
  dropdown?: { label: string; href: string }[]
}

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [openDropdown, setOpenDropdown] = useState<string | null>(null)
  const pathname = usePathname()
  const dropdownRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setIsOpen(false)
    setOpenDropdown(null)
  }, [pathname])

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [isOpen])

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setOpenDropdown(null)
      }
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [])

  const isActive = (item: NavItem) => {
    if (item.dropdown) {
      return pathname === item.href || item.dropdown.some(d => pathname === d.href)
    }
    return pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href))
  }

  return (
    <motion.header
      className="fixed top-0 left-0 right-0 z-[1000]"
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
    >
      <div
        className="transition-all duration-500"
        style={{
          background: scrolled ? 'rgba(0,0,0,0.92)' : 'transparent',
          backdropFilter: scrolled ? 'blur(20px)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(255,255,255,0.06)' : 'none',
        }}
      >
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 py-4 sm:py-5 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="group flex-shrink-0" onClick={() => window.scrollTo(0, 0)}>
            <img
              src="/images/logo.png"
              alt={BRAND.name}
              className="h-10 sm:h-12 w-auto"
              style={{ mixBlendMode: 'screen' }}
            />
          </Link>

          {/* Desktop Nav */}
          <div ref={dropdownRef} className="hidden md:flex items-center gap-6 lg:gap-8">
            {(NAV as NavItem[]).map((link) => {
              const active = isActive(link)

              if (link.dropdown) {
                return (
                  <div key={link.label} className="relative">
                    <button
                      className={`relative text-xs tracking-[0.3em] uppercase font-medium flex items-center gap-1.5 group ${
                        active ? 'text-white' : 'text-gray-500 hover:text-white'
                      } transition-colors`}
                      onClick={() => setOpenDropdown(openDropdown === link.label ? null : link.label)}
                      onMouseEnter={() => setOpenDropdown(link.label)}
                    >
                      {link.label}
                      <motion.svg
                        className="w-3 h-3"
                        fill="none" stroke="currentColor" viewBox="0 0 24 24"
                        animate={{ rotate: openDropdown === link.label ? 180 : 0 }}
                        transition={{ duration: 0.2 }}
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </motion.svg>
                      <span className={`absolute -bottom-1 left-0 h-px bg-red-500 transition-all duration-300 ${active ? 'w-full' : 'w-0 group-hover:w-full'}`} />
                    </button>

                    <AnimatePresence>
                      {openDropdown === link.label && (
                        <motion.div
                          className="absolute top-full left-1/2 -translate-x-1/2 mt-3 w-52 py-1 z-50"
                          initial={{ opacity: 0, y: -8, scale: 0.95 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: -8, scale: 0.95 }}
                          transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                          onMouseLeave={() => setOpenDropdown(null)}
                          style={{ background: 'rgba(5,5,5,0.97)', border: '1px solid rgba(255,255,255,0.07)', backdropFilter: 'blur(20px)' }}
                        >
                          {/* Red top accent */}
                          <div className="h-px w-full bg-red-500 mb-1" />
                          {link.dropdown.map((sub, i) => (
                            <motion.div
                              key={sub.label}
                              initial={{ opacity: 0, x: -8 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: i * 0.05, duration: 0.2 }}
                            >
                              <Link
                                href={sub.href}
                                className={`block px-5 py-3 text-xs tracking-[0.25em] uppercase font-medium transition-all duration-200 hover:text-white hover:pl-7 hover:bg-white/5 ${
                                  pathname === sub.href ? 'text-red-400' : 'text-gray-400'
                                }`}
                              >
                                {sub.label}
                              </Link>
                            </motion.div>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                )
              }

              return (
                <Link
                  key={link.label}
                  href={link.href}
                  className={`relative text-xs tracking-[0.3em] uppercase font-medium group ${
                    active ? 'text-white' : 'text-gray-500 hover:text-white'
                  } transition-colors`}
                >
                  {link.label}
                  <span className={`absolute -bottom-1 left-0 h-px bg-red-500 transition-all duration-300 ${active ? 'w-full' : 'w-0 group-hover:w-full'}`} />
                </Link>
              )
            })}
            <Link
              href="/contact"
              className="ml-2 px-4 lg:px-5 py-2 border border-red-500 text-red-400 text-xs tracking-[0.3em] uppercase font-medium hover:bg-red-500 hover:text-black transition-all duration-300"
            >
              Enquire
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            className="md:hidden relative w-10 h-10 flex flex-col items-center justify-center gap-1.5"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
          >
            <motion.span className="w-6 h-px bg-white block origin-center"
              animate={isOpen ? { rotate: 45, y: 4 } : { rotate: 0, y: 0 }} transition={{ duration: 0.3 }} />
            <motion.span className="w-4 h-px bg-red-500 block self-start ml-2"
              animate={isOpen ? { opacity: 0, x: -8 } : { opacity: 1, x: 0 }} transition={{ duration: 0.2 }} />
            <motion.span className="w-6 h-px bg-white block origin-center"
              animate={isOpen ? { rotate: -45, y: -4 } : { rotate: 0, y: 0 }} transition={{ duration: 0.3 }} />
          </button>
        </nav>
      </div>

      {/* Mobile fullscreen menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="md:hidden fixed inset-0 bg-black flex flex-col items-center justify-center z-[999] px-6"
            initial={{ clipPath: 'circle(0% at 95% 4%)' }}
            animate={{ clipPath: 'circle(150% at 95% 4%)' }}
            exit={{ clipPath: 'circle(0% at 95% 4%)' }}
            transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className="absolute top-4 right-4">
              <button onClick={() => setIsOpen(false)} className="w-10 h-10 flex items-center justify-center text-gray-400" aria-label="Close menu">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <nav className="flex flex-col items-center gap-1 w-full">
              {(NAV as NavItem[]).map((link, i) => (
                <motion.div
                  key={link.label}
                  className="w-full text-center"
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.25 + i * 0.07, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                >
                  {link.dropdown ? (
                    <div>
                      <p className={`text-3xl sm:text-4xl font-black uppercase tracking-wider py-2 block ${pathname.startsWith(link.href) ? 'text-red-500' : 'text-white/40'}`}
                        style={{ fontFamily: 'Montserrat, sans-serif' }}>
                        {link.label}
                      </p>
                      <div className="flex flex-col gap-1 pb-3">
                        {link.dropdown.map(sub => (
                          <Link
                            key={sub.label}
                            href={sub.href}
                            className={`text-sm tracking-[0.3em] uppercase py-1.5 block transition-colors ${pathname === sub.href ? 'text-red-400' : 'text-gray-500 hover:text-white'}`}
                          >
                            {sub.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <Link
                      href={link.href}
                      className={`text-3xl sm:text-4xl font-black uppercase tracking-wider py-3 block transition-colors ${
                        pathname === link.href ? 'text-red-500' : 'text-white hover:text-red-400'
                      }`}
                      style={{ fontFamily: 'Montserrat, sans-serif' }}
                    >
                      {link.label}
                    </Link>
                  )}
                </motion.div>
              ))}

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.65, duration: 0.5 }}
                className="mt-6"
              >
                <Link href="/contact" className="px-10 py-3 bg-red-500 text-black font-bold text-xs tracking-[0.3em] uppercase block text-center">
                  Enquire Now
                </Link>
              </motion.div>
            </nav>

            <motion.p
              className="absolute bottom-8 text-gray-700 text-xs tracking-widest uppercase"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
            >
              {BRAND.tagline}
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}

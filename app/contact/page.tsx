'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useForm } from 'react-hook-form'
import RevealText from '../components/RevealText'
import Marquee from '../components/Marquee'
import Footer from '../components/Footer'
import { BRAND } from '../utils/constants'

type FormData = {
  name: string
  email: string
  phone: string
  weddingDate: string
  location: string
  budget: string
  message: string
}

const BUDGETS = [
  'Under ₹1L',
  '₹1L – ₹2L',
  '₹2L – ₹3.5L',
  '₹3.5L+',
  "Let's talk",
]

const INFO_ITEMS = [
  {
    label: 'Email',
    value: BRAND.email,
    href: `mailto:${BRAND.email}`,
    icon: (
      <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    label: 'Phone / WhatsApp',
    value: BRAND.phone,
    href: `tel:${BRAND.phone}`,
    icon: (
      <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
      </svg>
    ),
  },
  {
    label: 'Instagram',
    value: BRAND.instagram,
    href: BRAND.instagramLink,
    icon: (
      <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
      </svg>
    ),
  },
]

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false)
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<FormData>()

  const onSubmit = async (data: FormData) => {
    await new Promise((r) => setTimeout(r, 1200))
    console.log(data)
    setSubmitted(true)
  }

  return (
    <main className="bg-black text-white min-h-screen overflow-x-hidden">
      {/* Hero */}
      <section className="relative pt-28 sm:pt-36 md:pt-40 pb-10 sm:pb-14 md:pb-20 px-4 sm:px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="flex items-center gap-3 mb-6 sm:mb-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            <div className="h-px w-8 sm:w-12 bg-red-500" />
            <span className="text-red-400 text-[10px] sm:text-xs tracking-[0.3em] sm:tracking-[0.4em] uppercase">Let's create together</span>
          </motion.div>

          <RevealText
            text="Let's talk"
            className="text-4xl sm:text-5xl md:text-6xl lg:text-[5rem] xl:text-[8rem] 2xl:text-[12rem] font-black text-white leading-[0.85] tracking-tight"
            as="h1"
            delay={0.7}
          />
          <div style={{ clipPath: 'inset(0 -10px -0.6em -10px)' }}>
            <motion.div
              className="text-4xl sm:text-5xl md:text-6xl lg:text-[5rem] xl:text-[7rem] 2xl:text-[9rem] font-black leading-[1.25] tracking-tight italic"
              style={{
                fontFamily: 'Playfair Display, serif',
                background: 'linear-gradient(90deg, #FF1E1E, #ff6b6b, #FF1E1E)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
              initial={{ y: '110%' }}
              animate={{ y: 0 }}
              transition={{ duration: 1.2, delay: 0.9, ease: [0.22, 1, 0.36, 1] }}
            >
              about your day.
            </motion.div>
          </div>

          <motion.p
            className="text-gray-400 text-base sm:text-lg max-w-xl mt-8 sm:mt-12 leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.4 }}
          >
            Dates fill fast. Tell us about your wedding and we'll get back to you within 24 hours.
          </motion.p>
        </div>
      </section>

      {/* Marquee */}
      <div className="py-6 sm:py-8 border-y border-white/5">
        <Marquee text="Enquire now · Limited dates available" speed={40} />
      </div>

      {/* Main content */}
      <section className="py-14 sm:py-20 md:py-32 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 sm:gap-14 lg:gap-24">

          {/* Left: Info */}
          <div>
            <motion.div
              className="flex items-center gap-3 mb-6 sm:mb-8"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
            >
              <div className="h-px w-8 bg-red-500" />
              <span className="text-red-400 text-xs tracking-[0.4em] uppercase">Contact</span>
            </motion.div>

            <RevealText
              text="We'd love to hear"
              className="text-2xl sm:text-3xl md:text-4xl font-black text-white leading-tight mb-1"
              as="h2"
            />
            <RevealText
              text="from you."
              className="text-2xl sm:text-3xl md:text-4xl font-black text-white leading-tight italic mb-6 sm:mb-8"
              as="h2"
              delay={0.1}
            />

            <motion.p
              className="text-gray-400 leading-relaxed mb-8 sm:mb-12 text-sm sm:text-base"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              Whether you're planning a grand destination wedding or an intimate ceremony at home — we want to be there to capture every moment.
            </motion.p>

            {/* Contact info */}
            <div className="space-y-5 sm:space-y-8 mb-10 sm:mb-14 md:mb-16">
              {INFO_ITEMS.map((item, i) => (
                <motion.a
                  key={item.label}
                  href={item.href}
                  target={item.href.startsWith('http') ? '_blank' : undefined}
                  rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="flex items-start gap-3 sm:gap-4 group"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                >
                  <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-white/10 group-hover:border-red-500/50 flex items-center justify-center text-red-400 flex-shrink-0 mt-0.5 transition-colors duration-300">
                    {item.icon}
                  </div>
                  <div>
                    <div className="text-[10px] text-gray-600 tracking-[0.3em] uppercase mb-1">{item.label}</div>
                    <div className="text-white font-medium text-sm sm:text-base group-hover:text-red-400 transition-colors duration-300">{item.value}</div>
                  </div>
                </motion.a>
              ))}
            </div>

            {/* Image */}
            <motion.div
              className="relative overflow-hidden"
              style={{ aspectRatio: '16/9' }}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: 0.4 }}
            >
              <img
                src="https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=900&q=80&auto=format&fit=crop"
                alt="Wedding reception"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute top-3 left-3 w-8 h-8 sm:w-10 sm:h-10 border-l-2 border-t-2 border-red-500" />
              <div className="absolute bottom-3 right-3 w-8 h-8 sm:w-10 sm:h-10 border-r-2 border-b-2 border-red-500" />
              <div className="absolute bottom-4 left-4">
                <p className="text-white text-[10px] sm:text-xs tracking-[0.3em] uppercase">Bookings open · 2025 dates</p>
              </div>
            </motion.div>
          </div>

          {/* Right: Form */}
          <div>
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="success"
                  className="h-full flex flex-col items-center justify-center text-center py-16 sm:py-20"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6 }}
                >
                  <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-red-500/10 border border-red-500/30 flex items-center justify-center mb-6 sm:mb-8">
                    <svg className="w-6 h-6 sm:w-8 sm:h-8 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h3 className="text-white text-2xl sm:text-3xl font-black mb-4" style={{ fontFamily: 'Playfair Display, serif', fontStyle: 'italic' }}>
                    Message received!
                  </h3>
                  <p className="text-gray-400 leading-relaxed max-w-sm text-sm sm:text-base">
                    Thank you for reaching out. We'll get back to you within 24 hours to discuss your special day.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-8 sm:mt-10 text-red-400 text-xs tracking-[0.3em] uppercase hover:text-white transition-colors"
                  >
                    Send another enquiry
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit(onSubmit)}
                  className="space-y-5 sm:space-y-6"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
                    <div>
                      <label className="block text-[10px] text-gray-500 tracking-[0.3em] uppercase mb-2">Full Name *</label>
                      <input
                        {...register('name', { required: 'Name is required' })}
                        placeholder="Your name"
                        className="w-full bg-transparent border-b border-white/10 focus:border-red-500 outline-none py-3 text-white placeholder-gray-700 text-sm transition-colors duration-300"
                      />
                      {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name.message}</p>}
                    </div>
                    <div>
                      <label className="block text-[10px] text-gray-500 tracking-[0.3em] uppercase mb-2">Email *</label>
                      <input
                        {...register('email', {
                          required: 'Email is required',
                          pattern: { value: /\S+@\S+\.\S+/, message: 'Invalid email' },
                        })}
                        type="email"
                        placeholder="your@email.com"
                        className="w-full bg-transparent border-b border-white/10 focus:border-red-500 outline-none py-3 text-white placeholder-gray-700 text-sm transition-colors duration-300"
                      />
                      {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email.message}</p>}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
                    <div>
                      <label className="block text-[10px] text-gray-500 tracking-[0.3em] uppercase mb-2">Phone / WhatsApp *</label>
                      <input
                        {...register('phone', { required: 'Phone is required' })}
                        placeholder="+91 98765 43210"
                        inputMode="tel"
                        className="w-full bg-transparent border-b border-white/10 focus:border-red-500 outline-none py-3 text-white placeholder-gray-700 text-sm transition-colors duration-300"
                      />
                      {errors.phone && <p className="text-red-400 text-xs mt-1">{errors.phone.message}</p>}
                    </div>
                    <div>
                      <label className="block text-[10px] text-gray-500 tracking-[0.3em] uppercase mb-2">Wedding Date</label>
                      <input
                        {...register('weddingDate')}
                        type="date"
                        className="w-full bg-transparent border-b border-white/10 focus:border-red-500 outline-none py-3 text-white text-sm transition-colors duration-300 [color-scheme:dark]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] text-gray-500 tracking-[0.3em] uppercase mb-2">Wedding Location</label>
                    <input
                      {...register('location')}
                      placeholder="City, Venue"
                      className="w-full bg-transparent border-b border-white/10 focus:border-red-500 outline-none py-3 text-white placeholder-gray-700 text-sm transition-colors duration-300"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] text-gray-500 tracking-[0.3em] uppercase mb-3">Budget Range</label>
                    <div className="flex flex-wrap gap-2">
                      {BUDGETS.map((b) => (
                        <label key={b} className="cursor-pointer touch-manipulation">
                          <input {...register('budget')} type="radio" value={b} className="sr-only peer" />
                          <span className="block px-3 sm:px-4 py-2 text-xs tracking-wider border border-white/10 text-gray-400 peer-checked:border-red-500 peer-checked:text-red-400 hover:border-white/30 hover:text-white transition-all duration-200">
                            {b}
                          </span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] text-gray-500 tracking-[0.3em] uppercase mb-2">Your Story</label>
                    <textarea
                      {...register('message')}
                      rows={4}
                      placeholder="Tell us about your wedding, your vision, what matters most to you..."
                      className="w-full bg-transparent border-b border-white/10 focus:border-red-500 outline-none py-3 text-white placeholder-gray-700 text-sm transition-colors duration-300 resize-none"
                    />
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-4 sm:py-5 bg-red-500 text-white text-xs tracking-[0.3em] uppercase font-bold disabled:opacity-60 transition-all duration-300 hover:bg-white hover:text-black touch-manipulation"
                    >
                      {isSubmitting ? 'Sending...' : "Let's create your story"}
                    </button>
                    <p className="text-gray-600 text-xs text-center mt-3 sm:mt-4">
                      We reply within 24 hours. No spam, ever.
                    </p>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}

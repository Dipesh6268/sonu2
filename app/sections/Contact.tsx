'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { motion, AnimatePresence } from 'framer-motion'
import { BRAND } from '../utils/constants'

interface FormValues {
  name: string
  email: string
  weddingDate: string
  location: string
  budget: string
  message: string
}

export default function Contact() {
  const { register, handleSubmit, formState: { errors }, reset } = useForm<FormValues>()
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const onSubmit = async (data: FormValues) => {
    setLoading(true)
    await new Promise(r => setTimeout(r, 1200))
    console.log(data)
    setSubmitted(true)
    setLoading(false)
    reset()
    setTimeout(() => setSubmitted(false), 6000)
  }

  const inputClass = `w-full bg-transparent border-b border-white/10 py-4 text-white text-sm placeholder-gray-600
    focus:outline-none focus:border-red-500 transition-colors duration-300
    hover:border-white/20`

  const labelClass = 'block text-xs text-gray-500 uppercase tracking-widest mb-2'

  return (
    <section id="contact" className="py-16 sm:py-24 md:py-32 xl:py-40 px-4 sm:px-6 xl:px-10" style={{ background: '#0a0a0a' }}>
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 sm:gap-16 lg:gap-32">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex items-center gap-3 mb-8">
              <div className="h-px w-8 bg-red-500" />
              <span className="text-red-400 text-xs tracking-[0.4em] uppercase">Contact</span>
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-white mb-6 sm:mb-8 leading-tight"
              style={{ fontFamily: 'Montserrat, sans-serif' }}>
              Let's Create<br />
              <span style={{ color: '#FF1E1E' }}>Your Story</span>
            </h2>

            <p className="text-gray-400 leading-relaxed mb-12 max-w-sm">
              Ready to have your love story told in the most cinematic way possible?
              We'd love to hear from you.
            </p>

            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 border border-white/10 flex items-center justify-center flex-shrink-0">
                  <svg className="w-4 h-4 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <div className="text-xs text-gray-600 uppercase tracking-widest mb-1">Email</div>
                  <a href={`mailto:${BRAND.email}`} className="text-gray-300 text-sm hover:text-white transition-colors">
                    {BRAND.email}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-10 h-10 border border-white/10 flex items-center justify-center flex-shrink-0">
                  <svg className="w-4 h-4 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div>
                  <div className="text-xs text-gray-600 uppercase tracking-widest mb-1">Phone / WhatsApp</div>
                  <a href={`tel:${BRAND.phone}`} className="text-gray-300 text-sm hover:text-white transition-colors">
                    {BRAND.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-10 h-10 border border-white/10 flex items-center justify-center flex-shrink-0">
                  <svg className="w-4 h-4 text-red-400" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069z" />
                  </svg>
                </div>
                <div>
                  <div className="text-xs text-gray-600 uppercase tracking-widest mb-1">Instagram</div>
                  <a href={BRAND.instagramLink} target="_blank" rel="noopener noreferrer"
                    className="text-gray-300 text-sm hover:text-white transition-colors"
                  >
                    {BRAND.instagram}
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="success"
                  className="h-full flex flex-col items-center justify-center text-center py-20"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.5 }}
                >
                  <motion.div
                    className="w-16 h-16 rounded-full bg-red-500/10 border border-red-500/30 flex items-center justify-center mb-6"
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 0.5 }}
                  >
                    <svg className="w-8 h-8 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </motion.div>
                  <h3 className="text-white text-2xl font-bold mb-3" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                    We'll be in touch!
                  </h3>
                  <p className="text-gray-500 text-sm">Thank you for reaching out. We'll respond within 24 hours.</p>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit(onSubmit)}
                  className="space-y-8"
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                      <label className={labelClass}>Your Name</label>
                      <input
                        {...register('name', { required: true })}
                        placeholder="John & Jane"
                        className={`${inputClass} ${errors.name ? 'border-red-500' : ''}`}
                      />
                    </div>
                    <div>
                      <label className={labelClass}>Email</label>
                      <input
                        type="email"
                        {...register('email', { required: true })}
                        placeholder="hello@couple.com"
                        className={`${inputClass} ${errors.email ? 'border-red-500' : ''}`}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                      <label className={labelClass}>Wedding Date</label>
                      <input
                        type="date"
                        {...register('weddingDate', { required: true })}
                        className={`${inputClass} ${errors.weddingDate ? 'border-red-500' : ''}`}
                      />
                    </div>
                    <div>
                      <label className={labelClass}>Location</label>
                      <input
                        {...register('location', { required: true })}
                        placeholder="City, State"
                        className={`${inputClass} ${errors.location ? 'border-red-500' : ''}`}
                      />
                    </div>
                  </div>

                  <div>
                    <label className={labelClass}>Budget</label>
                    <select
                      {...register('budget', { required: true })}
                      className={`${inputClass} ${errors.budget ? 'border-red-500' : ''} bg-black`}
                    >
                      <option value="" className="bg-black">Select budget range</option>
                      <option value="50k-1L" className="bg-black">₹50,000 – ₹1,00,000</option>
                      <option value="1L-2L" className="bg-black">₹1,00,000 – ₹2,00,000</option>
                      <option value="2L-5L" className="bg-black">₹2,00,000 – ₹5,00,000</option>
                      <option value="5L+" className="bg-black">₹5,00,000+</option>
                    </select>
                  </div>

                  <div>
                    <label className={labelClass}>Your Vision</label>
                    <textarea
                      {...register('message', { required: true })}
                      rows={4}
                      placeholder="Tell us about your dream wedding film..."
                      className={`${inputClass} resize-none ${errors.message ? 'border-red-500' : ''}`}
                    />
                  </div>

                  <motion.button
                    type="submit"
                    disabled={loading}
                    className="w-full py-4 bg-red-500 text-black font-bold text-sm tracking-widest uppercase relative overflow-hidden disabled:opacity-70"
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.99 }}
                  >
                    <AnimatePresence mode="wait">
                      {loading ? (
                        <motion.div
                          key="loading"
                          className="flex items-center justify-center gap-2"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                        >
                          <div className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                          Sending...
                        </motion.div>
                      ) : (
                        <motion.span
                          key="text"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                        >
                          Let's Create Your Story →
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </motion.button>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

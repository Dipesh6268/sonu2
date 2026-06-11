'use client'

import { motion } from 'framer-motion'
import RevealText from '../components/RevealText'
import ImageReveal from '../components/ImageReveal'
import Marquee from '../components/Marquee'
import Footer from '../components/Footer'
import { STATS, SERVICES } from '../utils/constants'
import Link from 'next/link'

const TIMELINE = [
  { year: '2017', title: 'The Beginning', body: 'Two film students, one camera, and a burning desire to tell stories differently. Our first wedding film changed everything.' },
  { year: '2018', title: 'Going Cinematic', body: 'We invested in cinema-grade equipment and adopted a documentary storytelling approach. Word spread fast.' },
  { year: '2019', title: 'Destination Weddings', body: 'Our first destination wedding took us to Udaipur. We never looked back. The world became our studio.' },
  { year: '2021', title: 'Award Recognition', body: 'Recognized by the Indian Wedding Industry as one of the top 10 cinematography studios.' },
  { year: '2022', title: 'International', body: 'Shot weddings in Dubai, Singapore, and the UK. Our storytelling crossed borders and languages.' },
  { year: '2024', title: 'Today', body: '200+ weddings, 12 countries, and a team of 8 passionate storytellers. Still obsessed with the perfect shot.' },
]

const TEAM = [
  {
    name: 'Aryan Mehta',
    role: 'Lead Cinematographer',
    bio: 'Film school graduate with a love for natural light and human emotion.',
    img: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=600&q=80&auto=format&fit=crop',
  },
  {
    name: 'Rhea Sharma',
    role: 'Creative Director',
    bio: 'Former fashion photographer who fell in love with wedding storytelling.',
    img: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=600&q=80&auto=format&fit=crop',
  },
  {
    name: 'Kabir Singh',
    role: 'Post Production Lead',
    bio: 'Color artist and sound designer who transforms raw footage into emotional cinema.',
    img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600&q=80&auto=format&fit=crop',
  },
]

export default function AboutPage() {
  return (
    <main className="bg-black text-white min-h-screen overflow-x-hidden">
      {/* Hero */}
      <section className="relative pt-28 sm:pt-36 md:pt-40 pb-12 sm:pb-16 md:pb-20 px-4 sm:px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="flex items-center gap-3 mb-6 sm:mb-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            <div className="h-px w-8 sm:w-12 bg-red-500" />
            <span className="text-red-400 text-[10px] sm:text-xs tracking-[0.3em] sm:tracking-[0.4em] uppercase">Our story · Est. 2017</span>
          </motion.div>

          <RevealText
            text="We are"
            className="text-4xl sm:text-5xl md:text-6xl lg:text-[5rem] xl:text-[8rem] 2xl:text-[12rem] font-black text-white leading-[0.85] tracking-tight"
            as="h1"
            delay={0.7}
          />
          <div style={{ clipPath: 'inset(0 -10px -0.6em -10px)' }}>
            <motion.div
              className="text-4xl sm:text-5xl md:text-6xl lg:text-[5rem] xl:text-[8rem] 2xl:text-[12rem] font-black leading-[1.25] tracking-tight italic"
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
              storytellers.
            </motion.div>
          </div>

          <motion.p
            className="text-gray-400 text-base sm:text-lg max-w-xl mt-8 sm:mt-12 leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.4 }}
          >
            Not just videographers. Not just photographers. We are emotional architects who build lasting memories one frame at a time.
          </motion.p>
        </div>
      </section>

      {/* Marquee */}
      <div className="py-6 sm:py-8 border-y border-white/5">
        <Marquee text="Passion · Cinema · Love" speed={35} />
      </div>

      {/* Stats */}
      <section className="py-12 sm:py-16 md:py-24 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {STATS.map((s, i) => (
            <motion.div
              key={s.label}
              className="text-center"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
            >
              <div
                className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black mb-2 leading-none"
                style={{
                  fontFamily: 'Montserrat, sans-serif',
                  background: 'linear-gradient(180deg, #fff 60%, #555)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                {s.number}
              </div>
              <div className="text-gray-500 text-[10px] sm:text-xs tracking-[0.2em] sm:tracking-[0.3em] uppercase">{s.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Full-width image */}
      <section className="px-4 sm:px-6 pb-16 sm:pb-24">
        <div className="max-w-7xl mx-auto">
          <ImageReveal
            src="https://images.unsplash.com/photo-1469371670807-013ccf25f16a?w=1600&q=80&auto=format&fit=crop"
            alt="Our team at work"
            aspectRatio="16/7"
            parallax
          />
        </div>
      </section>

      {/* Origin story */}
      <section className="py-16 sm:py-20 md:py-24 px-4 sm:px-6" style={{ background: '#0a0a0a' }}>
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 sm:gap-14 lg:gap-16 items-center">
          <div>
            <motion.div
              className="flex items-center gap-3 mb-6 sm:mb-8"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
            >
              <div className="h-px w-8 bg-red-500" />
              <span className="text-red-400 text-xs tracking-[0.4em] uppercase">Origin</span>
            </motion.div>

            <RevealText
              text="Born from a love"
              className="text-3xl sm:text-4xl md:text-5xl font-black text-white leading-[1.1] tracking-tight mb-2"
              as="h2"
            />
            <RevealText
              text="of cinema."
              className="text-3xl sm:text-4xl md:text-5xl font-black leading-[1.1] tracking-tight italic mb-8 sm:mb-10"
              as="h2"
              delay={0.15}
            />

            <motion.div
              className="space-y-4 sm:space-y-5 text-gray-400 leading-relaxed text-sm sm:text-base"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <p>Photoholic Studio was born in 2017 when two film-obsessed friends, armed with cinema cameras and a stubborn belief that wedding videos could be more than slideshows, shot their first wedding for free just to prove a point.</p>
              <p>That film changed everything. The couple cried. Their families cried. We knew we had found our calling.</p>
              <p>Seven years later, we've shot over 200 weddings across 12 countries. But the mission hasn't changed: every couple deserves a film they'll watch with the same emotion on their 25th anniversary as they do on day one.</p>
            </motion.div>

            <motion.blockquote
              className="border-l-2 border-red-500 pl-5 sm:pl-6 mt-8 sm:mt-10"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <p className="text-white italic text-lg sm:text-xl leading-relaxed" style={{ fontFamily: 'Playfair Display, serif' }}>
                "The best wedding film is the one that makes you feel everything again."
              </p>
              <footer className="text-gray-500 text-sm mt-3 tracking-wider">— Aryan Mehta, Founder</footer>
            </motion.blockquote>
          </div>

          <div className="relative">
            <ImageReveal
              src="https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=1600&q=80&auto=format&fit=crop"
              alt="Behind the scenes"
              aspectRatio="3/4"
              parallax
            />
            <div className="absolute top-4 left-4 w-12 h-12 sm:w-16 sm:h-16 border-l-2 border-t-2 border-red-500" />
            <div className="absolute bottom-4 right-4 w-12 h-12 sm:w-16 sm:h-16 border-r-2 border-b-2 border-red-500" />
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-16 sm:py-24 md:py-32 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto">
          <motion.div
            className="flex items-center gap-3 mb-4 sm:mb-6"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <div className="h-px w-8 bg-red-500" />
            <span className="text-red-400 text-xs tracking-[0.4em] uppercase">Journey</span>
          </motion.div>

          <RevealText
            text="Seven years of stories."
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-white leading-tight mb-12 sm:mb-16 md:mb-20"
            as="h2"
          />

          <div className="relative pl-12 sm:pl-16">
            {/* Vertical line */}
            <motion.div
              className="absolute left-4 sm:left-5 top-2 bottom-2 w-px bg-white/10"
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, ease: 'easeInOut' }}
              style={{ transformOrigin: 'top' }}
            />

            <div className="space-y-10 sm:space-y-14">
              {TIMELINE.map((item, i) => (
                <motion.div
                  key={item.year}
                  className="relative"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.6, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
                >
                  {/* Dot */}
                  <div className="absolute -left-12 sm:-left-16 top-1 flex flex-col items-center">
                    <div className="text-gray-600 text-[10px] tracking-widest uppercase mb-1.5 w-8 text-right">{item.year}</div>
                    <div className="w-2.5 h-2.5 rounded-full bg-red-500 ring-4 ring-red-500/20 ml-auto" />
                  </div>

                  <h3 className="text-white text-lg sm:text-xl font-bold mb-2" style={{ fontFamily: 'Playfair Display, serif' }}>
                    {item.title}
                  </h3>
                  <p className="text-gray-400 leading-relaxed text-sm">{item.body}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-16 sm:py-24 md:py-32 px-4 sm:px-6" style={{ background: '#0a0a0a' }}>
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="flex items-center gap-3 mb-4 sm:mb-6"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <div className="h-px w-8 bg-red-500" />
            <span className="text-red-400 text-xs tracking-[0.4em] uppercase">The Team</span>
          </motion.div>

          <RevealText
            text="The people behind the lens."
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-white leading-tight mb-10 sm:mb-14 md:mb-16"
            as="h2"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
            {TEAM.map((member, i) => (
              <motion.div
                key={member.name}
                className="group"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="relative overflow-hidden mb-4 sm:mb-6" style={{ aspectRatio: '3/4' }}>
                  <img
                    src={member.img}
                    alt={member.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="absolute inset-0 border border-transparent group-hover:border-red-500/30 transition-colors duration-500" />
                </div>
                <h3 className="text-white text-lg sm:text-xl font-bold" style={{ fontFamily: 'Playfair Display, serif' }}>
                  {member.name}
                </h3>
                <p className="text-red-400 text-xs tracking-[0.3em] uppercase mt-1 mb-2 sm:mb-3">{member.role}</p>
                <p className="text-gray-500 text-sm leading-relaxed">{member.bio}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-16 sm:py-24 md:py-32 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="flex items-center gap-3 mb-4 sm:mb-6"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <div className="h-px w-8 bg-red-500" />
            <span className="text-red-400 text-xs tracking-[0.4em] uppercase">What we offer</span>
          </motion.div>

          <RevealText
            text="Our services."
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-white leading-tight mb-10 sm:mb-14 md:mb-16"
            as="h2"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-px bg-white/5">
            {SERVICES.map((service, i) => (
              <motion.div
                key={service.title}
                className="bg-black p-6 sm:p-8 md:p-10 group hover:bg-zinc-950 transition-colors duration-300"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: i * 0.1 }}
              >
                <div className="text-[10px] text-gray-600 tracking-[0.3em] uppercase mb-4 sm:mb-6">{String(i + 1).padStart(2, '0')}</div>
                <h3 className="text-white text-xl sm:text-2xl font-bold mb-1 sm:mb-2" style={{ fontFamily: 'Playfair Display, serif' }}>
                  {service.title}
                </h3>
                <p className="text-gray-600 text-xs tracking-widest uppercase mb-4 sm:mb-6">{service.duration}</p>
                <ul className="space-y-2 mb-6 sm:mb-8">
                  {service.items.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-gray-400 text-sm">
                      <div className="w-1 h-1 rounded-full bg-red-500 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="border-t border-white/5 pt-4 sm:pt-6">
                  <div className="text-[10px] text-gray-600 tracking-[0.3em] uppercase mb-1">Starting from</div>
                  <div className="text-white text-lg sm:text-xl font-bold">{service.starting}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 sm:py-20 md:py-24 px-4 sm:px-6 border-t border-white/5">
        <div className="max-w-4xl mx-auto text-center">
          <RevealText
            text="Ready to tell your story?"
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-white mb-6 sm:mb-8 leading-tight"
            as="h2"
          />
          <motion.p
            className="text-gray-400 text-base sm:text-lg mb-8 sm:mb-12 leading-relaxed max-w-md mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            Dates fill fast. Reach out and let's talk about your wedding.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            <Link
              href="/contact"
              className="inline-flex items-center gap-3 px-10 sm:px-12 py-4 sm:py-5 bg-red-500 text-white text-xs tracking-[0.3em] uppercase font-bold hover:bg-white hover:text-black transition-all duration-300"
            >
              Get in touch
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  )
}

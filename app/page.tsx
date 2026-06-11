import Hero from './sections/Hero'
import Marquee from './components/Marquee'
import FeaturedFilms from './sections/FeaturedFilms'
import Story from './sections/Story'
import Stats from './sections/Stats'
import WhyUs from './sections/WhyUs'
import Testimonials from './sections/Testimonials'
import Process from './sections/Process'
import Instagram from './sections/Instagram'
import Footer from './components/Footer'

export default function Home() {
  return (
    <main className="bg-black text-white overflow-x-hidden">
      <Hero />
      <div className="py-8 sm:py-12 md:py-16 border-y border-white/5">
        <Marquee text="Cinematic Wedding Films · Award Winning · 200+ Couples" speed={50} />
      </div>
      <FeaturedFilms />
      <Instagram />
      <Story />
      <Stats />
      <WhyUs />
      <Testimonials />
      <Process />
      <Footer />
    </main>
  )
}

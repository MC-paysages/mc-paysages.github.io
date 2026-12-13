import { MotionConfig } from 'framer-motion'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import Services from './components/Services'
import BeforeAfter from './components/BeforeAfter'
import Gallery from './components/Gallery'
import Process from './components/Process'
import Contact from './components/Contact'
import Footer from './components/Footer'
import MobileBar from './components/MobileBar'

export default function App() {
  return (
    // reducedMotion="user" : les animations Framer respectent prefers-reduced-motion
    <MotionConfig reducedMotion="user">
      <a href="#contact" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-full focus:bg-foret focus:px-4 focus:py-2 focus:text-white">
        Aller au formulaire de devis
      </a>
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <Services />
        <BeforeAfter />
        <Gallery />
        <Process />
        <Contact />
      </main>
      <Footer />
      <MobileBar />
    </MotionConfig>
  )
}

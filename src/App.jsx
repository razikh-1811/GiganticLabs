import { useState } from 'react'
import Navbar from './components/Navbar'
import OpeningIntro from './components/OpeningIntro'
import Hero from './components/Hero'
import About from './components/About'
import Services from './components/Services'
import Process from './components/Process'
import Portfolio from './components/Portfolio'
import WhyChooseUs from './components/WhyChooseUs'
import Statistics from './components/Statistics'
import Testimonials from './components/Testimonials'
import FAQ from './components/FAQ'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  // The hero remounts when the intro reveals the page, so its entrance animation plays into view.
  // The navbar stays put: the intro hands "Gigantic" over to its logo.
  const [revealed, setRevealed] = useState(false)
  return (
    <>
      <OpeningIntro onReveal={() => setRevealed(true)} />
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-white">
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Hero key={revealed ? 'hero' : 'hero-intro'} />
        <About />
        <Services />
        <Process />
        <Portfolio />
        <WhyChooseUs />
        <Statistics />
        <Testimonials />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

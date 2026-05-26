'use client'

import { useEffect } from 'react'
import Navbar from '@/components/ui/navbar'
import Footer from '@/components/ui/footer'
import CursorGlow from '@/components/ui/cursor-glow'
import ScrollProgress from '@/components/ui/scroll-progress'
import HeroEnhanced from '@/components/sections/hero-enhanced'
import Trust from '@/components/sections/trust'
import DigitalPresence from '@/components/sections/digital-presence'
import Services from '@/components/sections/services'
import Industries from '@/components/sections/industries'
import DemoExperience from '@/components/sections/demo-experience'
import WhyUrbixel from '@/components/sections/why-urbixel'
import Process from '@/components/sections/process'
import Testimonials from '@/components/sections/testimonials'
import FAQ from '@/components/sections/faq'
import Contact from '@/components/sections/contact'
import CTA from '@/components/sections/cta'

export default function App() {
  useEffect(() => {
    // Smooth scroll behavior
    document.documentElement.style.scrollBehavior = 'smooth'
  }, [])

  return (
    <div className="min-h-screen bg-[#050505] text-white overflow-x-hidden">
      {/* Custom cursor and scroll progress */}
      <CursorGlow />
      <ScrollProgress />
      
      <Navbar />
      <main>
        <HeroEnhanced />
        <Trust />
        <DigitalPresence />
        <Services />
        <Industries />
        <DemoExperience />
        <WhyUrbixel />
        <Process />
        <Testimonials />
        <FAQ />
        <Contact />
        <CTA />
      </main>
      <Footer />
    </div>
  )
}

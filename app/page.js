'use client'

import { useEffect } from 'react'
import Navbar from '@/components/ui/navbar'
import Footer from '@/components/ui/footer'
import Hero from '@/components/sections/hero'
import DigitalPresence from '@/components/sections/digital-presence'
import Services from '@/components/sections/services'
import DemoExperience from '@/components/sections/demo-experience'
import WhyUrbixel from '@/components/sections/why-urbixel'
import Process from '@/components/sections/process'
import Testimonials from '@/components/sections/testimonials'
import CTA from '@/components/sections/cta'

export default function App() {
  useEffect(() => {
    // Smooth scroll behavior
    document.documentElement.style.scrollBehavior = 'smooth'
  }, [])

  return (
    <div className="min-h-screen bg-[#050505] text-white overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <DigitalPresence />
        <Services />
        <DemoExperience />
        <WhyUrbixel />
        <Process />
        <Testimonials />
        <CTA />
      </main>
      <Footer />
    </div>
  )
}

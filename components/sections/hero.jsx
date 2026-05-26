'use client'

import { motion } from 'framer-motion'
import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ArrowRight, Sparkles } from 'lucide-react'
import AnimatedButton from '../ui/animated-button'

export default function Hero() {
  const heroRef = useRef(null)
  const blobRef = useRef(null)

  useEffect(() => {
    // GSAP animations for floating blobs
    if (blobRef.current) {
      gsap.to(blobRef.current, {
        x: 100,
        y: -50,
        scale: 1.2,
        duration: 8,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut'
      })
    }
  }, [])

  return (
    <section ref={heroRef} className="relative min-h-screen flex items-center justify-center overflow-hidden animated-gradient">
      {/* Grid overlay */}
      <div className="absolute inset-0 grid-overlay opacity-30"></div>

      {/* Animated blobs */}
      <div className="absolute inset-0 pointer-events-none">
        <div ref={blobRef} className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/30 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-violet-500/30 rounded-full blur-3xl float-animation"></div>
        <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl" style={{ animationDelay: '2s' }}></div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-6 relative z-10 pt-20">
        <div className="max-w-5xl mx-auto text-center space-y-8">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center space-x-2 px-4 py-2 glass-effect rounded-full border border-purple-500/30"
          >
            <Sparkles className="w-4 h-4 text-purple-400" />
            <span className="text-sm text-gray-300">Building the future of local commerce</span>
          </motion.div>

          {/* Main Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-6xl md:text-7xl lg:text-8xl font-black leading-tight"
          >
            <span className="text-white">Building Digital</span>
            <br />
            <span className="text-gradient">Presence</span>
            <br />
            <span className="text-white">for Modern Businesses</span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-xl md:text-2xl text-gray-400 max-w-3xl mx-auto leading-relaxed"
          >
            We help local businesses grow through websites, ordering systems, delivery infrastructure, and digital commerce solutions.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
          >
            <AnimatedButton variant="primary">
              Start Building
              <ArrowRight className="inline ml-2" size={20} />
            </AnimatedButton>
            <AnimatedButton variant="secondary">
              Book Demo
            </AnimatedButton>
          </motion.div>

          {/* Floating Cards */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="pt-16 relative"
          >
            <div className="relative max-w-4xl mx-auto">
              {/* Main Dashboard Card */}
              <div className="glass-effect rounded-2xl p-1 glow-purple">
                <img 
                  src="https://images.unsplash.com/photo-1720962158937-7ea890052166?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjY2NzF8MHwxfHNlYXJjaHwxfHxmdXR1cmlzdGljJTIwZGFzaGJvYXJkJTIwaW50ZXJmYWNlfGVufDB8fHxibGFja3wxNzc5Nzg1NTk2fDA&ixlib=rb-4.1.0&q=85"
                  alt="Dashboard"
                  className="w-full h-auto rounded-2xl"
                />
              </div>

              {/* Floating mini cards */}
              <motion.div
                animate={{ y: [-10, 10, -10] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute -top-8 -left-8 w-32 h-32 glass-effect rounded-xl p-4 hidden lg:block"
              >
                <div className="text-3xl mb-2">📊</div>
                <div className="text-xs text-gray-400">Analytics</div>
              </motion.div>

              <motion.div
                animate={{ y: [10, -10, 10] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute -top-8 -right-8 w-32 h-32 glass-effect rounded-xl p-4 hidden lg:block"
              >
                <div className="text-3xl mb-2">🚀</div>
                <div className="text-xs text-gray-400">Fast Deploy</div>
              </motion.div>
            </div>
          </motion.div>

          {/* Trust indicators */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1 }}
            className="pt-16 flex flex-wrap items-center justify-center gap-8 text-sm text-gray-500"
          >
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-500 rounded-full pulse-glow"></div>
              <span>Production Ready</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-purple-500 rounded-full pulse-glow"></div>
              <span>Scalable Infrastructure</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-cyan-500 rounded-full pulse-glow"></div>
              <span>Modern Stack</span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <div className="w-6 h-10 border-2 border-white/20 rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-2 bg-white rounded-full"></div>
        </div>
      </motion.div>
    </section>
  )
}
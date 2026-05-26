'use client'

import { motion } from 'framer-motion'
import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ArrowRight, Sparkles, Zap, Rocket, TrendingUp } from 'lucide-react'
import AnimatedButton from '../ui/animated-button'

export default function HeroEnhanced() {
  const heroRef = useRef(null)
  const blob1Ref = useRef(null)
  const blob2Ref = useRef(null)
  const blob3Ref = useRef(null)

  useEffect(() => {
    // GSAP animations for floating blobs
    if (blob1Ref.current) {
      gsap.to(blob1Ref.current, {
        x: 150,
        y: -80,
        scale: 1.3,
        duration: 12,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut'
      })
    }
    
    if (blob2Ref.current) {
      gsap.to(blob2Ref.current, {
        x: -100,
        y: 100,
        scale: 1.2,
        duration: 10,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut'
      })
    }
    
    if (blob3Ref.current) {
      gsap.to(blob3Ref.current, {
        x: 80,
        y: -60,
        rotation: 180,
        duration: 15,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut'
      })
    }
  }, [])

  // Floating card data
  const floatingCards = [
    { icon: Zap, label: 'Fast Deploy', delay: 0, x: -12, y: -12 },
    { icon: Rocket, label: 'Scalable', delay: 0.5, x: 12, y: -12 },
    { icon: TrendingUp, label: 'Growth+', delay: 1, x: -12, y: 12 }
  ]

  return (
    <section ref={heroRef} className="relative min-h-screen flex items-center justify-center overflow-hidden animated-gradient">
      {/* Grid overlay */}
      <div className="absolute inset-0 grid-overlay opacity-30"></div>
      <div className="absolute inset-0 noise-texture opacity-40"></div>

      {/* Animated blobs - more dramatic */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div ref={blob1Ref} className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-purple-500/30 rounded-full blur-3xl"></div>
        <div ref={blob2Ref} className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-violet-500/30 rounded-full blur-3xl"></div>
        <div ref={blob3Ref} className="absolute top-1/2 left-1/2 w-[500px] h-[500px] bg-cyan-500/20 rounded-full blur-3xl"></div>
      </div>

      {/* Particles */}
      {[...Array(30)].map((_, i) => (
        <div
          key={i}
          className="particle"
          style={{
            left: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 15}s`,
            animationDuration: `${15 + Math.random() * 10}s`
          }}
        />
      ))}

      {/* Content */}
      <div className="container mx-auto px-6 relative z-10 pt-20">
        <div className="max-w-6xl mx-auto text-center space-y-10">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center space-x-2 px-6 py-3 glass-effect-strong rounded-full border border-purple-500/30"
          >
            <Sparkles className="w-5 h-5 text-purple-400 animate-pulse" />
            <span className="text-base text-gray-300 font-medium">Building the future of local commerce</span>
          </motion.div>

          {/* Main Heading - Larger and bolder */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-6xl md:text-8xl lg:text-9xl font-black leading-tight tracking-tight"
          >
            <span className="text-white">Building Digital</span>
            <br />
            <span className="text-gradient glow-text">Presence</span>
            <br />
            <span className="text-white">for Modern Businesses</span>
          </motion.h1>

          {/* Subtitle - Larger */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-2xl md:text-3xl text-gray-400 max-w-4xl mx-auto leading-relaxed font-light"
          >
            We help local businesses grow through websites, ordering systems, delivery infrastructure, and digital commerce solutions.
          </motion.p>

          {/* CTA Buttons - More prominent */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-6"
          >
            <button className="px-10 py-5 bg-gradient-to-r from-purple-500 to-violet-600 rounded-2xl text-white font-bold text-xl hover:shadow-2xl hover:shadow-purple-500/50 transition-all hover:scale-105 flex items-center space-x-3 group">
              <span>Start Building</span>
              <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="px-10 py-5 glass-effect-strong rounded-2xl text-white font-bold text-xl border border-white/20 hover:border-purple-500/50 hover:bg-white/10 transition-all hover:scale-105">
              Book Demo
            </button>
          </motion.div>

          {/* Floating Dashboard Cards - More immersive */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="pt-20 relative"
          >
            <div className="relative max-w-5xl mx-auto">
              {/* Main Dashboard Card */}
              <div className="glass-effect-strong rounded-3xl p-2 glow-purple-intense">
                <img 
                  src="https://images.unsplash.com/photo-1720962158937-7ea890052166?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjY2NzF8MHwxfHNlYXJjaHwxfHxmdXR1cmlzdGljJTIwZGFzaGJvYXJkJTIwaW50ZXJmYWNlfGVufDB8fHxibGFja3wxNzc5Nzg1NTk2fDA&ixlib=rb-4.1.0&q=85"
                  alt="Dashboard"
                  className="w-full h-auto rounded-2xl"
                />
              </div>

              {/* Floating mini cards - More of them */}
              {floatingCards.map((card, index) => {
                const Icon = card.icon
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ 
                      opacity: 1, 
                      scale: 1,
                      y: [0, -15, 0]
                    }}
                    transition={{ 
                      opacity: { duration: 0.6, delay: 1 + card.delay },
                      scale: { duration: 0.6, delay: 1 + card.delay },
                      y: { duration: 4, repeat: Infinity, delay: card.delay }
                    }}
                    className={`absolute top-${card.y > 0 ? 'auto bottom' : '0'}-12 ${card.x < 0 ? 'left' : 'right'}-12 w-36 h-36 glass-effect-strong rounded-2xl p-6 hidden lg:flex flex-col items-center justify-center hover:scale-110 transition-transform cursor-pointer group`}
                  >
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-violet-600 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <div className="text-sm font-semibold text-gray-300">{card.label}</div>
                  </motion.div>
                )
              })}
            </div>
          </motion.div>

          {/* Trust indicators - Enhanced */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.2 }}
            className="pt-20 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto"
          >
            {[
              { label: 'Production Ready', color: 'green' },
              { label: 'Scalable Infrastructure', color: 'purple' },
              { label: 'Modern Stack', color: 'cyan' },
              { label: '24/7 Support', color: 'violet' }
            ].map((item, i) => (
              <div key={i} className="flex flex-col items-center space-y-2 group">
                <div className={`w-3 h-3 bg-${item.color}-500 rounded-full pulse-glow`}></div>
                <span className="text-sm text-gray-500 group-hover:text-gray-300 transition-colors">{item.label}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator - Enhanced */}
      <motion.div
        animate={{ y: [0, 15, 0] }}
        transition={{ duration: 2.5, repeat: Infinity }}
        className="absolute bottom-12 left-1/2 transform -translate-x-1/2"
      >
        <div className="w-8 h-12 border-2 border-white/30 rounded-full flex items-start justify-center p-2 glass-effect">
          <div className="w-1.5 h-3 bg-purple-400 rounded-full pulse-glow"></div>
        </div>
      </motion.div>
    </section>
  )
}

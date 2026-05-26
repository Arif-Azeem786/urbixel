'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Zap, Shield, Rocket, Target, Users, TrendingUp } from 'lucide-react'

export default function WhyUrbixel() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const reasons = [
    {
      icon: Zap,
      title: 'Modern Systems',
      description: 'Built with cutting-edge technology stack for lightning-fast performance'
    },
    {
      icon: Target,
      title: 'Local Business Focused',
      description: 'Solutions designed specifically for local commerce and neighborhood markets'
    },
    {
      icon: Rocket,
      title: 'Scalable Technology',
      description: 'Infrastructure that grows with your business from day one to enterprise'
    },
    {
      icon: Shield,
      title: 'Startup-Grade UI',
      description: 'Premium interfaces that make your business look like a funded startup'
    },
    {
      icon: Users,
      title: 'Fast Deployment',
      description: 'Go live in days, not months with our streamlined onboarding process'
    },
    {
      icon: TrendingUp,
      title: 'Growth-First Approach',
      description: 'Every feature is designed to help you acquire and retain more customers'
    }
  ]

  return (
    <section id="why-urbixel" ref={ref} className="relative py-32 overflow-hidden bg-[#050505]">
      {/* Grid background */}
      <div className="absolute inset-0 grid-overlay opacity-20"></div>

      {/* Glowing orbs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-violet-500/20 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <h2 className="text-5xl md:text-6xl font-black mb-6">
            <span className="text-white">Why Choose </span>
            <span className="text-gradient">Urbixel</span>
          </h2>
          <p className="text-xl text-gray-400 leading-relaxed">
            We combine Silicon Valley innovation with deep understanding of local business needs
          </p>
        </motion.div>

        {/* Reasons Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((reason, index) => {
            const Icon = reason.icon
            return (
              <motion.div
                key={reason.title}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="glass-effect rounded-2xl p-8 group hover:bg-white/10 transition-all duration-300"
              >
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-purple-500/20 to-violet-600/20 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:glow-purple transition-all">
                  <Icon className="w-7 h-7 text-purple-400" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{reason.title}</h3>
                <p className="text-gray-400 leading-relaxed">{reason.description}</p>
              </motion.div>
            )
          })}
        </div>

        {/* Feature Image */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-20 max-w-4xl mx-auto"
        >
          <div className="relative glass-effect rounded-2xl p-4 glow-purple">
            <img 
              src="https://images.unsplash.com/photo-1649061658110-b239d2cd1a51?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDJ8MHwxfHNlYXJjaHwyfHxkaWdpdGFsJTIwdGVjaCUyMGFic3RyYWN0fGVufDB8fHxibGFja3wxNzc5Nzg1NTk2fDA&ixlib=rb-4.1.0&q=85"
              alt="Digital Infrastructure"
              className="w-full h-auto rounded-xl"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent rounded-xl flex items-end p-8">
              <div>
                <h3 className="text-2xl font-bold text-white mb-2">Enterprise-Grade Infrastructure</h3>
                <p className="text-gray-300">Built for scale, reliability, and performance</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
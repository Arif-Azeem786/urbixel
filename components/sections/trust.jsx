'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Zap, Shield, Layers, TrendingUp } from 'lucide-react'

export default function Trust() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const features = [
    {
      icon: Zap,
      title: 'Fast Deployment',
      description: 'Launch your digital presence in days, not months',
      metric: '7 Days',
      color: 'from-yellow-500 to-orange-600'
    },
    {
      icon: Layers,
      title: 'Modern Systems',
      description: 'Built with cutting-edge technology stack',
      metric: '99.9% Uptime',
      color: 'from-purple-500 to-violet-600'
    },
    {
      icon: Shield,
      title: 'Scalable Infrastructure',
      description: 'Grows seamlessly with your business',
      metric: 'Unlimited Scale',
      color: 'from-cyan-500 to-blue-600'
    },
    {
      icon: TrendingUp,
      title: 'Growth-Focused Solutions',
      description: 'Every feature designed to increase revenue',
      metric: '300% Growth',
      color: 'from-green-500 to-emerald-600'
    }
  ]

  return (
    <section ref={ref} className="relative py-32 overflow-hidden bg-black">
      {/* Background effects */}
      <div className="absolute inset-0 noise-texture opacity-30"></div>
      <div className="absolute inset-0 grid-overlay opacity-20"></div>
      
      {/* Animated blobs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-purple-500/20 rounded-full blur-3xl float-animation"></div>
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-cyan-500/20 rounded-full blur-3xl float-slow"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <h2 className="text-6xl md:text-7xl font-black mb-6 glow-text">
            <span className="text-white">Built for </span>
            <span className="text-gradient">Trust</span>
          </h2>
          <p className="text-xl text-gray-400 leading-relaxed">
            Enterprise-grade infrastructure trusted by modern local businesses
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                whileHover={{ scale: 1.05, y: -10 }}
                className="relative group"
              >
                {/* Card */}
                <div className="glass-effect-strong rounded-3xl p-8 h-full transition-all duration-500 group-hover:bg-white/15 group-hover:border-purple-500/50">
                  {/* Icon with gradient */}
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform glow-purple-intense`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>

                  {/* Metric */}
                  <div className="text-4xl font-black text-gradient mb-3">
                    {feature.metric}
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                  <p className="text-gray-400 leading-relaxed text-sm">{feature.description}</p>

                  {/* Hover glow effect */}
                  <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                    <div className={`absolute inset-0 rounded-3xl bg-gradient-to-br ${feature.color} opacity-10 blur-xl`}></div>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
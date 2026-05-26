'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Store, Smartphone, TrendingUp, Globe, ShoppingBag, Zap } from 'lucide-react'

export default function DigitalPresence() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const benefits = [
    {
      icon: Globe,
      title: 'Become Discoverable',
      description: 'Get found by customers searching online for your services and products'
    },
    {
      icon: Smartphone,
      title: 'Receive Orders Digitally',
      description: 'Accept orders through website, WhatsApp, and mobile apps seamlessly'
    },
    {
      icon: Store,
      title: 'Manage Local Commerce',
      description: 'Control inventory, orders, and deliveries from one unified dashboard'
    },
    {
      icon: TrendingUp,
      title: 'Improve Visibility',
      description: 'Stand out in your neighborhood with professional digital presence'
    },
    {
      icon: ShoppingBag,
      title: 'Modernize Operations',
      description: 'Automate workflows and reduce manual work with smart systems'
    },
    {
      icon: Zap,
      title: 'Scale Faster',
      description: 'Grow your business with infrastructure that scales with you'
    }
  ]

  return (
    <section ref={ref} className="relative py-32 overflow-hidden bg-black">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-500/30 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-violet-500/30 rounded-full blur-3xl"></div>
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
            <span className="text-white">Transform Your </span>
            <span className="text-gradient">Digital Presence</span>
          </h2>
          <p className="text-xl text-gray-400 leading-relaxed">
            Urbixel empowers local businesses to thrive in the digital age with modern infrastructure and tools
          </p>
        </motion.div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon
            return (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -5, scale: 1.02 }}
                className="glass-effect rounded-2xl p-8 group hover:border-purple-500/50 transition-all duration-300"
              >
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-purple-500/20 to-violet-600/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Icon className="w-7 h-7 text-purple-400" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{benefit.title}</h3>
                <p className="text-gray-400 leading-relaxed">{benefit.description}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Globe, ShoppingCart, Truck, Database, Sparkles, BarChart } from 'lucide-react'

export default function Services() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const services = [
    {
      icon: Globe,
      title: 'Website Development',
      description: 'Lightning-fast, mobile-first websites that convert visitors into customers',
      gradient: 'from-purple-500 to-violet-600',
      metric: '<100ms'
    },
    {
      icon: ShoppingCart,
      title: 'Online Ordering Systems',
      description: 'Seamless ordering experience across web, mobile, and WhatsApp platforms',
      gradient: 'from-violet-500 to-purple-600',
      metric: '24/7'
    },
    {
      icon: Truck,
      title: 'Delivery Solutions',
      description: 'Hyperlocal delivery infrastructure with real-time tracking and management',
      gradient: 'from-purple-600 to-pink-600',
      metric: 'Real-time'
    },
    {
      icon: Database,
      title: 'Commerce Infrastructure',
      description: 'Scalable backend systems for inventory, payments, and order management',
      gradient: 'from-pink-500 to-purple-600',
      metric: '99.9%'
    },
    {
      icon: Sparkles,
      title: 'Business Branding',
      description: 'Modern brand identity and digital assets that make you stand out',
      gradient: 'from-cyan-500 to-purple-600',
      metric: 'Premium'
    },
    {
      icon: BarChart,
      title: 'Digital Growth',
      description: 'Data-driven strategies and tools to accelerate your business growth',
      gradient: 'from-purple-500 to-cyan-500',
      metric: '3x Growth'
    }
  ]

  return (
    <section id="services" ref={ref} className="relative py-32 overflow-hidden bg-[#050505]">
      {/* Grid overlay */}
      <div className="absolute inset-0 grid-overlay opacity-20"></div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <h2 className="text-5xl md:text-6xl font-black mb-6">
            <span className="text-white">Our </span>
            <span className="text-gradient">Services</span>
          </h2>
          <p className="text-xl text-gray-400 leading-relaxed">
            End-to-end digital solutions designed for modern local businesses
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="relative group"
              >
                {/* Card */}
                <div className="glass-effect-strong rounded-3xl p-8 h-full transition-all duration-500 group-hover:bg-white/15 group-hover:border-purple-500/50">
                  {/* Gradient border effect */}
                  <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" 
                       style={{
                         background: `linear-gradient(135deg, transparent, rgba(168, 85, 247, 0.15))`,
                         padding: '1px'
                       }}>
                  </div>

                  {/* Icon */}
                  <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${service.gradient} flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 glow-purple-intense`}>
                    <Icon className="w-10 h-10 text-white" />
                  </div>

                  {/* Metric badge */}
                  <div className="mb-4">
                    <span className="inline-block px-3 py-1 bg-white/5 rounded-full text-xs font-bold text-purple-400 border border-purple-500/30">
                      {service.metric}
                    </span>
                  </div>

                  {/* Content */}
                  <h3 className="text-2xl font-black text-white mb-4">{service.title}</h3>
                  <p className="text-gray-400 leading-relaxed">{service.description}</p>
                  
                  {/* Shimmer on hover */}
                  <div className="absolute inset-0 shimmer opacity-0 group-hover:opacity-100 rounded-3xl"></div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
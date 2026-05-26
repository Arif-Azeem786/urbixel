'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { ShoppingBag, Heart, Building2, UtensilsCrossed, Store } from 'lucide-react'

export default function Industries() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const industries = [
    {
      icon: ShoppingBag,
      title: 'Supermarkets',
      description: 'Online ordering, inventory management, and delivery systems for modern grocery stores',
      features: ['Online Ordering', 'Real-time Inventory', 'Delivery Tracking'],
      gradient: 'from-purple-500 to-violet-600'
    },
    {
      icon: Heart,
      title: 'Pharmacies',
      description: 'Prescription management, online ordering, and patient care digital solutions',
      features: ['Prescription Orders', 'Patient Portal', 'Delivery System'],
      gradient: 'from-pink-500 to-rose-600'
    },
    {
      icon: Building2,
      title: 'Hospitals & Clinics',
      description: 'Appointment booking, patient management, and digital healthcare infrastructure',
      features: ['Booking System', 'Patient Records', 'Telemedicine'],
      gradient: 'from-blue-500 to-cyan-600'
    },
    {
      icon: UtensilsCrossed,
      title: 'Restaurants',
      description: 'Online ordering, table reservations, and complete restaurant management',
      features: ['Menu Management', 'Online Orders', 'Table Booking'],
      gradient: 'from-orange-500 to-amber-600'
    },
    {
      icon: Store,
      title: 'Local Retail',
      description: 'E-commerce, inventory management, and omnichannel retail solutions',
      features: ['E-commerce', 'POS Integration', 'Multi-channel'],
      gradient: 'from-emerald-500 to-green-600'
    }
  ]

  return (
    <section ref={ref} className="relative py-32 overflow-hidden bg-[#050505]">
      {/* Background */}
      <div className="absolute inset-0 grid-overlay opacity-20"></div>
      <div className="absolute inset-0 noise-texture opacity-30"></div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <h2 className="text-6xl md:text-7xl font-black mb-6">
            <span className="text-white">Industries We </span>
            <span className="text-gradient-cyan">Transform</span>
          </h2>
          <p className="text-xl text-gray-400 leading-relaxed">
            Tailored digital solutions for every type of local business
          </p>
        </motion.div>

        {/* Industries Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {industries.map((industry, index) => {
            const Icon = industry.icon
            return (
              <motion.div
                key={industry.title}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -15, scale: 1.02 }}
                className="relative group"
              >
                {/* Card with premium styling */}
                <div className="glass-effect-strong rounded-3xl p-8 h-full transition-all duration-500 group-hover:bg-white/15 group-hover:border-purple-500/50 overflow-hidden">
                  {/* Background gradient on hover */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${industry.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}></div>
                  
                  {/* Icon */}
                  <div className={`relative w-20 h-20 rounded-2xl bg-gradient-to-br ${industry.gradient} flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500`}>
                    <Icon className="w-10 h-10 text-white" />
                  </div>

                  {/* Content */}
                  <h3 className="relative text-2xl font-black text-white mb-4">{industry.title}</h3>
                  <p className="relative text-gray-400 leading-relaxed mb-6">{industry.description}</p>

                  {/* Features list */}
                  <div className="relative space-y-2">
                    {industry.features.map((feature, i) => (
                      <div key={i} className="flex items-center space-x-2">
                        <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${industry.gradient}`}></div>
                        <span className="text-sm text-gray-500">{feature}</span>
                      </div>
                    ))}
                  </div>

                  {/* Shimmer effect */}
                  <div className="absolute inset-0 shimmer opacity-0 group-hover:opacity-100"></div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
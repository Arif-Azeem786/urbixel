'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Star, Quote } from 'lucide-react'

export default function Testimonials() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const testimonials = [
    {
      name: 'Rajesh Kumar',
      business: 'Kumar Supermarket',
      location: 'Mumbai',
      image: '🏪',
      rating: 5,
      text: 'Urbixel transformed our local supermarket into a digital powerhouse. Online orders increased by 300% in just 2 months!'
    },
    {
      name: 'Priya Sharma',
      business: 'HealthPlus Pharmacy',
      location: 'Bangalore',
      image: '💊',
      rating: 5,
      text: 'The ordering system is incredibly smooth. Our customers love the WhatsApp integration and real-time delivery tracking.'
    },
    {
      name: 'Amit Patel',
      business: 'Spice Garden Restaurant',
      location: 'Delhi',
      image: '🍽️',
      rating: 5,
      text: 'Professional website and seamless online ordering. Urbixel made us look like a premium brand. Revenue up by 250%!'
    }
  ]

  return (
    <section ref={ref} className="relative py-32 overflow-hidden bg-[#050505]">
      {/* Grid overlay */}
      <div className="absolute inset-0 grid-overlay opacity-20"></div>

      {/* Glowing background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl"></div>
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
            <span className="text-white">Loved by </span>
            <span className="text-gradient">Local Businesses</span>
          </h2>
          <p className="text-xl text-gray-400 leading-relaxed">
            Real stories from businesses that transformed with Urbixel
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              whileHover={{ y: -10 }}
              className="glass-effect rounded-2xl p-8 group hover:bg-white/10 transition-all duration-300"
            >
              {/* Quote icon */}
              <Quote className="w-10 h-10 text-purple-400 mb-6 opacity-50" />

              {/* Rating */}
              <div className="flex space-x-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                ))}
              </div>

              {/* Testimonial text */}
              <p className="text-gray-300 leading-relaxed mb-6 italic">
                "{testimonial.text}"
              </p>

              {/* Author */}
              <div className="flex items-center space-x-4">
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-purple-500 to-violet-600 flex items-center justify-center text-3xl">
                  {testimonial.image}
                </div>
                <div>
                  <div className="font-bold text-white">{testimonial.name}</div>
                  <div className="text-sm text-gray-400">{testimonial.business}</div>
                  <div className="text-xs text-gray-500">{testimonial.location}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-20 max-w-4xl mx-auto"
        >
          {[
            { value: '500+', label: 'Businesses Served' },
            { value: '98%', label: 'Satisfaction Rate' },
            { value: '5M+', label: 'Orders Processed' },
            { value: '24/7', label: 'Support Available' }
          ].map((stat, index) => (
            <div key={stat.label} className="text-center">
              <div className="text-4xl font-black text-gradient mb-2">{stat.value}</div>
              <div className="text-sm text-gray-500">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
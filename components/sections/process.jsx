'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Search, Palette, Code, Rocket, TrendingUp } from 'lucide-react'

export default function Process() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const steps = [
    {
      icon: Search,
      title: 'Discover',
      description: 'We understand your business, goals, and target audience deeply',
      color: 'from-purple-500 to-violet-600'
    },
    {
      icon: Palette,
      title: 'Design',
      description: 'Create stunning, user-friendly interfaces that convert visitors',
      color: 'from-violet-500 to-purple-600'
    },
    {
      icon: Code,
      title: 'Build',
      description: 'Develop robust, scalable systems with modern technology',
      color: 'from-purple-600 to-pink-600'
    },
    {
      icon: Rocket,
      title: 'Launch',
      description: 'Deploy your digital presence and go live with confidence',
      color: 'from-pink-500 to-purple-600'
    },
    {
      icon: TrendingUp,
      title: 'Grow',
      description: 'Continuously optimize and scale based on data and feedback',
      color: 'from-cyan-500 to-purple-600'
    }
  ]

  return (
    <section id="process" ref={ref} className="relative py-32 overflow-hidden bg-black">
      {/* Background */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-0 left-1/3 w-96 h-96 bg-purple-500/30 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/3 w-96 h-96 bg-cyan-500/30 rounded-full blur-3xl"></div>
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
            <span className="text-white">Our </span>
            <span className="text-gradient">Process</span>
          </h2>
          <p className="text-xl text-gray-400 leading-relaxed">
            A streamlined approach to transforming your business digitally
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="max-w-5xl mx-auto">
          {steps.map((step, index) => {
            const Icon = step.icon
            const isEven = index % 2 === 0
            
            return (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="relative mb-12 last:mb-0"
              >
                <div className="flex flex-col md:flex-row items-center gap-8">
                  {/* Left side for even, right side for odd */}
                  <div className={`flex-1 ${isEven ? 'md:text-right' : 'md:order-2'}`}>
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      className="glass-effect rounded-2xl p-8 inline-block w-full"
                    >
                      <h3 className="text-2xl font-bold text-white mb-3">{step.title}</h3>
                      <p className="text-gray-400 leading-relaxed">{step.description}</p>
                    </motion.div>
                  </div>

                  {/* Center icon */}
                  <div className="relative">
                    <motion.div
                      whileHover={{ scale: 1.2, rotate: 360 }}
                      transition={{ duration: 0.5 }}
                      className={`w-20 h-20 rounded-full bg-gradient-to-br ${step.color} flex items-center justify-center glow-purple z-10 relative`}
                    >
                      <Icon className="w-10 h-10 text-white" />
                    </motion.div>
                    
                    {/* Connecting line */}
                    {index < steps.length - 1 && (
                      <div className="absolute top-20 left-1/2 transform -translate-x-1/2 w-0.5 h-12 bg-gradient-to-b from-purple-500/50 to-transparent"></div>
                    )}
                  </div>

                  {/* Placeholder for layout */}
                  <div className="flex-1 hidden md:block"></div>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 1 }}
          className="text-center mt-20"
        >
          <a
            href="#contact"
            className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-purple-500 to-violet-600 rounded-xl text-white font-semibold text-lg hover:shadow-2xl hover:shadow-purple-500/50 transition-all hover:scale-105"
          >
            Start Your Journey
          </a>
        </motion.div>
      </div>
    </section>
  )
}
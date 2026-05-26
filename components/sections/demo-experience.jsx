'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Smartphone, Monitor, MessageSquare } from 'lucide-react'

export default function DemoExperience() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section ref={ref} className="relative py-32 overflow-hidden bg-black">
      {/* Background */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-cyan-500/30 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-purple-500/30 rounded-full blur-3xl"></div>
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
            <span className="text-white">Experience </span>
            <span className="text-gradient">Next-Gen Commerce</span>
          </h2>
          <p className="text-xl text-gray-400 leading-relaxed">
            See how Urbixel transforms traditional businesses into digital-first operations
          </p>
        </motion.div>

        {/* Demo Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          {/* Left - Main Dashboard */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="glass-effect rounded-2xl p-4 glow-purple">
              <img 
                src="https://images.unsplash.com/photo-1720962158937-7ea890052166?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjY2NzF8MHwxfHNlYXJjaHwxfHxmdXR1cmlzdGljJTIwZGFzaGJvYXJkJTIwaW50ZXJmYWNlfGVufDB8fHxibGFja3wxNzc5Nzg1NTk2fDA&ixlib=rb-4.1.0&q=85"
                alt="Dashboard Analytics"
                className="w-full h-auto rounded-xl"
              />
              <div className="absolute -bottom-4 -right-4 glass-effect rounded-xl px-4 py-2">
                <div className="flex items-center space-x-2">
                  <Monitor className="w-4 h-4 text-purple-400" />
                  <span className="text-sm text-white font-medium">Dashboard Analytics</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right - Mobile & Features */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-6"
          >
            {/* Mobile Interface */}
            <div className="glass-effect rounded-2xl p-4">
              <img 
                src="https://images.unsplash.com/photo-1658953229625-aad99d7603b4?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1Mjh8MHwxfHNlYXJjaHw0fHxtb2JpbGUlMjBpbnRlcmZhY2UlMjBkYXJrfGVufDB8fHxibGFja3wxNzc5Nzg1NjA0fDA&ixlib=rb-4.1.0&q=85"
                alt="Mobile Commerce"
                className="w-full h-auto rounded-xl"
              />
              <div className="absolute -bottom-4 -left-4 glass-effect rounded-xl px-4 py-2">
                <div className="flex items-center space-x-2">
                  <Smartphone className="w-4 h-4 text-cyan-400" />
                  <span className="text-sm text-white font-medium">Mobile Orders</span>
                </div>
              </div>
            </div>

            {/* Feature Cards */}
            <div className="grid grid-cols-2 gap-4">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="glass-effect rounded-xl p-6 text-center"
              >
                <div className="text-3xl mb-2">💳</div>
                <div className="text-sm text-gray-400">Payment Gateway</div>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="glass-effect rounded-xl p-6 text-center"
              >
                <div className="text-3xl mb-2">📦</div>
                <div className="text-sm text-gray-400">Order Tracking</div>
              </motion.div>
            </div>

            {/* WhatsApp Flow */}
            <div className="glass-effect rounded-2xl p-6">
              <div className="flex items-center space-x-3 mb-4">
                <MessageSquare className="w-6 h-6 text-green-400" />
                <h3 className="text-lg font-bold text-white">WhatsApp Integration</h3>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">
                Accept orders directly from WhatsApp with automated confirmations and real-time updates
              </p>
            </div>
          </motion.div>
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-20"
        >
          {[
            { label: 'Response Time', value: '<100ms' },
            { label: 'Uptime', value: '99.9%' },
            { label: 'Mobile First', value: '100%' },
            { label: 'Real-time', value: 'Sync' }
          ].map((stat, index) => (
            <div key={stat.label} className="text-center">
              <div className="text-3xl md:text-4xl font-black text-gradient mb-2">{stat.value}</div>
              <div className="text-sm text-gray-500">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
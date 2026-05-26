'use client'

import { motion } from 'framer-motion'

export default function AnimatedButton({ children, variant = 'primary', className = '', ...props }) {
  const baseClasses = "px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300 transform hover:scale-105"
  
  const variants = {
    primary: "bg-gradient-to-r from-purple-500 to-violet-600 text-white hover:shadow-2xl hover:shadow-purple-500/50",
    secondary: "glass-effect text-white border border-white/20 hover:border-purple-500/50 hover:bg-white/10"
  }

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={`${baseClasses} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  )
}
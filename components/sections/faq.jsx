'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { ChevronDown } from 'lucide-react'

export default function FAQ() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [openIndex, setOpenIndex] = useState(0)

  const faqs = [
    {
      question: 'How quickly can we launch our digital presence?',
      answer: 'Most businesses go live within 7-10 days. We have a streamlined process that includes discovery, design, development, and launch - all optimized for speed without compromising quality.'
    },
    {
      question: 'What technology stack do you use?',
      answer: 'We use modern, battle-tested technologies including Next.js for frontend, Node.js for backend, MongoDB for databases, and cloud infrastructure for scalability. Everything is production-grade and enterprise-ready.'
    },
    {
      question: 'Can the system scale as our business grows?',
      answer: 'Absolutely! Our infrastructure is built to scale from day one. Whether you process 10 orders or 10,000 orders per day, the system handles it seamlessly with auto-scaling capabilities.'
    },
    {
      question: 'Do you provide ongoing support and maintenance?',
      answer: 'Yes! We provide 24/7 technical support, regular updates, security patches, and continuous optimization. Your success is our priority, and we are with you every step of the way.'
    },
    {
      question: 'What makes Urbixel different from other solutions?',
      answer: 'We combine Silicon Valley-grade technology with deep understanding of local business needs. Our solutions are not templates - they are custom-built, modern, and designed specifically for Indian local commerce.'
    },
    {
      question: 'Can we integrate with existing systems?',
      answer: 'Yes! We can integrate with your existing POS systems, inventory management, accounting software, and payment gateways. We build bridges, not silos.'
    }
  ]

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? -1 : index)
  }

  return (
    <section ref={ref} className="relative py-32 overflow-hidden bg-black">
      {/* Background */}
      <div className="absolute inset-0 grid-overlay opacity-20"></div>
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purple-500/20 rounded-full blur-3xl"></div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <h2 className="text-6xl md:text-7xl font-black mb-6">
            <span className="text-white">Frequently Asked </span>
            <span className="text-gradient">Questions</span>
          </h2>
          <p className="text-xl text-gray-400 leading-relaxed">
            Everything you need to know about transforming your business
          </p>
        </motion.div>

        {/* FAQ List */}
        <div className="max-w-4xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass-effect-strong rounded-2xl overflow-hidden transition-all duration-500 hover:border-purple-500/50"
            >
              {/* Question */}
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full text-left p-8 flex items-center justify-between group"
              >
                <span className="text-xl font-bold text-white pr-8 group-hover:text-purple-400 transition-colors">
                  {faq.question}
                </span>
                <ChevronDown
                  className={`w-6 h-6 text-purple-400 transition-transform duration-300 flex-shrink-0 ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {/* Answer */}
              <motion.div
                initial={false}
                animate={{
                  height: openIndex === index ? 'auto' : 0,
                  opacity: openIndex === index ? 1 : 0
                }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <div className="px-8 pb-8 pt-0">
                  <p className="text-gray-400 leading-relaxed">{faq.answer}</p>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
'use client'

import { Instagram, Mail, Globe } from 'lucide-react'
import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="relative bg-black border-t border-white/5 py-16">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Logo & Description */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-violet-600 flex items-center justify-center glow-purple">
                <span className="text-white font-black text-xl">U</span>
              </div>
              <span className="text-2xl font-bold text-white">Urbixel</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Building digital presence for modern local businesses through cutting-edge technology.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <div className="space-y-2">
              <a href="#services" className="block text-gray-400 hover:text-purple-400 transition-colors text-sm">Services</a>
              <a href="#process" className="block text-gray-400 hover:text-purple-400 transition-colors text-sm">Process</a>
              <a href="#why-urbixel" className="block text-gray-400 hover:text-purple-400 transition-colors text-sm">Why Us</a>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-4">Contact</h4>
            <div className="space-y-3">
              <a href="mailto:hello@urbixel.in" className="flex items-center space-x-2 text-gray-400 hover:text-purple-400 transition-colors text-sm">
                <Mail size={16} />
                <span>hello@urbixel.in</span>
              </a>
              <a href="https://urbixel.in" target="_blank" rel="noopener noreferrer" className="flex items-center space-x-2 text-gray-400 hover:text-purple-400 transition-colors text-sm">
                <Globe size={16} />
                <span>urbixel.in</span>
              </a>
              <a href="#" className="flex items-center space-x-2 text-gray-400 hover:text-purple-400 transition-colors text-sm">
                <Instagram size={16} />
                <span>@urbixel</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/5">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-500 text-sm">
              © 2025 Urbixel. All rights reserved.
            </p>
            <div className="flex space-x-6">
              <a href="#" className="text-gray-500 hover:text-purple-400 transition-colors text-sm">Privacy</a>
              <a href="#" className="text-gray-500 hover:text-purple-400 transition-colors text-sm">Terms</a>
            </div>
          </div>
        </div>
      </div>

      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-violet-500/20 rounded-full blur-3xl"></div>
      </div>
    </footer>
  )
}
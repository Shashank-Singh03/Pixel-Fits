'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Menu, Sparkles, Shield, X } from 'lucide-react'
import Link from 'next/link'

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      const heroElement = document.querySelector('section[class*="h-screen"]') ||
        document.querySelector('.hero') ||
        document.querySelector('main > section:first-child')
      const heroHeight = heroElement ? (heroElement as HTMLElement).offsetHeight : window.innerHeight
      setIsScrolled(window.scrollY > heroHeight - 80)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { href: '/style', label: 'Get Styled', icon: Sparkles },
    { href: '/feed', label: 'Shop', icon: null },
    { href: '/admin', label: 'Admin', icon: Shield },
  ]

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-white ${isScrolled
        ? 'shadow-md'
        : ''
        }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link
            href="/"
            className="text-2xl font-bold transition-colors text-gray-900"
          >
            Pixel Fits
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="flex items-center gap-1 font-medium transition-colors text-gray-700 hover:text-indigo-600"
              >
                {link.icon && <link.icon className="h-4 w-4" />}
                {link.label}
              </Link>
            ))}
            <Link
              href="/style"
              className="bg-indigo-600 text-white px-5 py-2 rounded-full text-sm font-semibold hover:bg-indigo-700 transition-colors"
            >
              Start Now →
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 rounded-md text-gray-700"
          >
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-t shadow-lg">
          <div className="px-4 py-4 space-y-3">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex items-center gap-2 text-gray-700 hover:text-indigo-600 py-2 font-medium"
              >
                {link.icon && <link.icon className="h-4 w-4" />}
                {link.label}
              </Link>
            ))}
            <Link
              href="/style"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block bg-indigo-600 text-white text-center py-3 rounded-lg font-semibold"
            >
              Start Now →
            </Link>
          </div>
        </div>
      )}
    </motion.nav>
  )
}

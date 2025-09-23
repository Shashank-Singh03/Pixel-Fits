'use client'

import { motion } from 'framer-motion'
import { Facebook, Twitter, Instagram, Mail, Phone } from 'lucide-react'
import { useEffect, useState } from 'react'

export default function Footer() {
  const [currentYear, setCurrentYear] = useState(2025)
  
  useEffect(() => {
    setCurrentYear(new Date().getFullYear())
  }, [])

  return (
    <motion.footer
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="bg-green-800 text-white mt-auto"
    >
      <div className="w-full px-0 py-2">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
          {/* Brand */}
          <div className="col-span-1">
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.1 }}
                      className="mb-1"
            >
              <h3 className="text-xl font-bold text-amber-600">Pixel Fits</h3>
              <p className="text-amber-200 mt-1 text-sm">Your Style. Perfectly Fitted.</p>
            </motion.div>
            <motion.p
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-amber-100 text-sm max-w-md"
            >
              India's first AI-powered fashion app for personalized styling for brown skin tones.
            </motion.p>
          </div>


          {/* Contact */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
                    <h4 className="text-sm font-semibold mb-1 text-amber-600">Contact</h4>
                    <div className="space-y-0.5">
              <div className="flex items-center space-x-2">
                <Mail className="h-4 w-4 text-amber-500" />
                <span className="text-amber-100 text-sm">support@pixelfits.com</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="h-4 w-4 text-amber-500" />
                <span className="text-amber-100 text-sm">+91 98765 43210</span>
              </div>
            </div>

                    {/* Social Links */}
                    <div className="mt-1">
                      <h5 className="text-xs font-semibold mb-0.5 text-amber-600">Follow Us</h5>
                      <div className="flex space-x-2">
                <motion.a
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  href="#"
                  className="text-amber-200 hover:text-amber-100 transition-colors"
                  aria-label="Facebook"
                >
                  <Facebook className="h-4 w-4" />
                </motion.a>
                <motion.a
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  href="#"
                  className="text-amber-200 hover:text-amber-100 transition-colors"
                  aria-label="Twitter"
                >
                  <Twitter className="h-4 w-4" />
                </motion.a>
                <motion.a
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  href="#"
                  className="text-amber-200 hover:text-amber-100 transition-colors"
                  aria-label="Instagram"
                >
                  <Instagram className="h-4 w-4" />
                </motion.a>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
                  className="border-t border-amber-700 mt-1 pt-1 text-center"
        >
          <p className="text-amber-200 text-sm" suppressHydrationWarning>
            © {currentYear} Pixel Fits. All rights reserved.
          </p>
        </motion.div>
      </div>
    </motion.footer>
  )
}

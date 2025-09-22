'use client'

import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import { X, Users, Baby, Star } from 'lucide-react'

interface SidebarProps {
  isOpen: boolean
  onClose: () => void
}

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
  const categories = [
    { name: 'Men', icon: Users, color: 'text-blue-600', href: '/men' },
    { name: 'Women', icon: Users, color: 'text-pink-600', href: '/women' },
    { name: 'Kids', icon: Baby, color: 'text-green-600', href: '/kids' },
    { name: 'Evergreen', icon: Star, color: 'text-yellow-600', href: '/evergreen' },
  ]

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black bg-opacity-50 z-40"
          />

          {/* Sidebar */}
          <motion.div
            initial={{ x: -300 }}
            animate={{ x: 0 }}
            exit={{ x: -300 }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed left-0 top-0 h-full w-80 bg-white shadow-xl z-50"
          >
            <div className="flex flex-col h-full">
              {/* Header */}
              <div className="flex items-center justify-between p-6 border-b">
                <h2 className="text-xl font-semibold text-gray-900">Categories</h2>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={onClose}
                  className="p-2 rounded-md text-gray-400 hover:text-gray-600 hover:bg-gray-100"
                  aria-label="Close menu"
                >
                  <X className="h-6 w-6" />
                </motion.button>
              </div>

              {/* Navigation */}
              <nav className="flex-1 px-6 py-4">
                <ul className="space-y-2">
                  {categories.map((category) => {
                    const Icon = category.icon
                    return (
                      <li key={category.name}>
                        <Link href={category.href}>
                          <motion.div
                            whileHover={{ x: 5 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={onClose}
                            className="w-full flex items-center space-x-3 px-4 py-3 text-left rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
                          >
                            <Icon className={`h-5 w-5 ${category.color}`} />
                            <span className="text-gray-700 font-medium">
                              {category.name}
                            </span>
                          </motion.div>
                        </Link>
                      </li>
                    )
                  })}
                </ul>
              </nav>

              {/* Footer */}
              <div className="p-6 border-t">
                <div className="text-sm text-gray-500">
                  <p>Pixel Fits</p>
                  <p>Your Style. Perfectly Fitted.</p>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}

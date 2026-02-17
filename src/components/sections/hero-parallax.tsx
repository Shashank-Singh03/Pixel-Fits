'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ParallaxFloating, FloatingImageItem } from '@/components/ui/parallax-floating'

const floatingImages: FloatingImageItem[] = [
    // Top-left area
    {
        url: 'https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=400&q=80',
        width: 220,
        height: 280,
        top: '5%',
        left: '3%',
        depth: 2,
        rotation: -6,
    },
    // Top-right area
    {
        url: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=400&q=80',
        width: 200,
        height: 260,
        top: '3%',
        left: '78%',
        depth: 3,
        rotation: 5,
    },
    // Left-center
    {
        url: 'https://images.unsplash.com/photo-1590330297626-d7aff25a0431?w=400&q=80',
        width: 180,
        height: 240,
        top: '35%',
        left: '1%',
        depth: 1.5,
        rotation: -3,
        mobileHidden: true,
    },
    // Right-center
    {
        url: 'https://images.unsplash.com/photo-1487222477894-8943e31ef7b2?w=400&q=80',
        width: 200,
        height: 270,
        top: '30%',
        left: '82%',
        depth: 2.5,
        rotation: 4,
        mobileHidden: true,
    },
    // Bottom-left
    {
        url: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&q=80',
        width: 190,
        height: 250,
        top: '65%',
        left: '5%',
        depth: 2,
        rotation: -4,
    },
    // Bottom-right
    {
        url: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=400&q=80',
        width: 210,
        height: 260,
        top: '62%',
        left: '76%',
        depth: 3,
        rotation: 6,
    },
    // Top-center-left
    {
        url: 'https://images.unsplash.com/photo-1544957992-20514f595d6f?w=400&q=80',
        width: 160,
        height: 200,
        top: '8%',
        left: '28%',
        depth: 1,
        rotation: -2,
        mobileHidden: true,
    },
    // Top-center-right
    {
        url: 'https://images.unsplash.com/photo-1581044777550-4cfa60707998?w=400&q=80',
        width: 160,
        height: 210,
        top: '10%',
        left: '62%',
        depth: 1.5,
        rotation: 3,
        mobileHidden: true,
    },
    // Bottom-center-left
    {
        url: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=400&q=80',
        width: 170,
        height: 220,
        top: '70%',
        left: '25%',
        depth: 2,
        rotation: -5,
        mobileHidden: true,
    },
    // Bottom-center-right
    {
        url: 'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?w=400&q=80',
        width: 170,
        height: 220,
        top: '68%',
        left: '60%',
        depth: 1.8,
        rotation: 4,
        mobileHidden: true,
    },
]

export default function HeroParallax() {
    return (
        <section className="relative w-full min-h-screen bg-white overflow-hidden">
            <ParallaxFloating items={floatingImages} className="min-h-screen">
                {/* Centered Hero Content */}
                <div className="flex flex-col items-center justify-center min-h-screen px-4 sm:px-6 lg:px-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1.2, ease: 'easeOut' }}
                        className="flex flex-col items-center text-center"
                    >
                        <motion.h1
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3, duration: 1, ease: 'easeOut' }}
                            className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-serif text-gray-900 tracking-wider leading-none mb-4"
                            style={{
                                fontFamily: 'var(--font-playfair), Georgia, serif',
                                letterSpacing: '0.05em',
                            }}
                        >
                            Pixel Fits × India
                        </motion.h1>

                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.6, duration: 0.8, ease: 'easeOut' }}
                            className="text-lg sm:text-xl md:text-2xl text-gray-600 font-light tracking-wide mb-10"
                            style={{
                                fontFamily: 'Georgia, serif',
                                letterSpacing: '0.02em',
                            }}
                        >
                            AI-powered fashion, specially made for you
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.9, duration: 0.8 }}
                        >
                            <Link
                                href="/style"
                                className="relative z-40 inline-block bg-indigo-600 text-white px-10 py-4 rounded-full text-lg font-semibold hover:bg-indigo-700 transition-colors shadow-lg hover:shadow-xl pointer-events-auto"
                            >
                                Get Your Style →
                            </Link>
                        </motion.div>
                    </motion.div>
                </div>
            </ParallaxFloating>
        </section>
    )
}

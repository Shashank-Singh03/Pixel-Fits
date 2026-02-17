'use client'

import { useState } from 'react'
import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from 'framer-motion'
import { IconArrowNarrowLeft, IconArrowNarrowRight } from '@tabler/icons-react'

interface SlideData {
    title: string
    button: string
    src: string
}

const slides: SlideData[] = [
    {
        title: 'Festive Collection',
        button: 'Explore',
        src: 'https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=1200&q=80',
    },
    {
        title: 'Classy Essentials',
        button: 'Explore',
        src: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1200&q=80',
    },
    {
        title: 'Winter Collection',
        button: 'Explore',
        src: 'https://images.unsplash.com/photo-1539533113208-f6df8cc8b543?w=1200&q=80',
    },
    {
        title: 'Summer Styles',
        button: 'Explore',
        src: 'https://images.unsplash.com/photo-1523359346063-d879354c0ea5?w=1200&q=80',
    },
    {
        title: 'Casual Everyday',
        button: 'Explore',
        src: 'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?w=1200&q=80',
    },
    {
        title: 'Ethnic Wear',
        button: 'Explore',
        src: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=1200&q=80',
    },
]

function Slide({ slide }: { slide: SlideData }) {
    const mouseX = useMotionValue(0)
    const mouseY = useMotionValue(0)

    const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [6, -6]), {
        stiffness: 150,
        damping: 20,
    })
    const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-6, 6]), {
        stiffness: 150,
        damping: 20,
    })

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        const rect = e.currentTarget.getBoundingClientRect()
        const x = (e.clientX - rect.left) / rect.width - 0.5
        const y = (e.clientY - rect.top) / rect.height - 0.5
        mouseX.set(x)
        mouseY.set(y)
    }

    const handleMouseLeave = () => {
        mouseX.set(0)
        mouseY.set(0)
    }

    return (
        <motion.div
            className="relative w-full h-[420px] sm:h-[480px] md:h-[540px] rounded-2xl overflow-hidden cursor-pointer"
            style={{
                perspective: 1000,
                rotateX,
                rotateY,
            }}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
        >
            <div
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: `url(${slide.src})` }}
            />
            {/* Gradient overlay for text legibility */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

            {/* Slide content */}
            <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8 md:p-10 flex flex-col items-start gap-3">
                <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white tracking-wide">
                    {slide.title}
                </h3>
                <button className="px-6 py-2.5 bg-white text-gray-900 rounded-full text-sm font-semibold hover:bg-gray-100 transition-colors">
                    {slide.button}
                </button>
            </div>
        </motion.div>
    )
}

export default function Carousel() {
    const [current, setCurrent] = useState(0)

    const handlePrev = () => {
        setCurrent((prev) => (prev === 0 ? slides.length - 1 : prev - 1))
    }

    const handleNext = () => {
        setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1))
    }

    return (
        <div className="relative w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Slide area */}
            <div className="relative overflow-hidden rounded-2xl">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={current}
                        initial={{ opacity: 0, x: 60 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -60 }}
                        transition={{ duration: 0.5, ease: 'easeInOut' }}
                    >
                        <Slide slide={slides[current]} />
                    </motion.div>
                </AnimatePresence>
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-between mt-6">
                {/* Dots */}
                <div className="flex gap-2">
                    {slides.map((_, idx) => (
                        <button
                            key={idx}
                            onClick={() => setCurrent(idx)}
                            className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${idx === current
                                    ? 'bg-indigo-600 scale-125'
                                    : 'bg-gray-300 hover:bg-gray-400'
                                }`}
                            aria-label={`Go to slide ${idx + 1}`}
                        />
                    ))}
                </div>

                {/* Arrows */}
                <div className="flex gap-3">
                    <button
                        onClick={handlePrev}
                        className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100 transition-colors"
                        aria-label="Previous slide"
                    >
                        <IconArrowNarrowLeft className="w-5 h-5 text-gray-700" />
                    </button>
                    <button
                        onClick={handleNext}
                        className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100 transition-colors"
                        aria-label="Next slide"
                    >
                        <IconArrowNarrowRight className="w-5 h-5 text-gray-700" />
                    </button>
                </div>
            </div>
        </div>
    )
}

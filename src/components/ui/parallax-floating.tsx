'use client'

import { useEffect, useRef, useState, ReactNode } from 'react'
import { motion, useSpring, useTransform, useMotionValue, type MotionValue } from 'motion/react'
import { useMousePositionRef } from '@/hooks/use-mouse-position-ref'

export interface FloatingImageItem {
    url: string
    width: number
    height: number
    top: string
    left: string
    depth: number
    rotation?: number
    className?: string
    mobileHidden?: boolean
}

interface FloatingElementProps {
    item: FloatingImageItem
    mouseX: MotionValue<number>
    mouseY: MotionValue<number>
    index: number
}

function FloatingElement({ item, mouseX, mouseY, index }: FloatingElementProps) {
    const depthFactor = item.depth * 0.02

    const x = useTransform(mouseX, (val: number) => (val - window.innerWidth / 2) * depthFactor)
    const y = useTransform(mouseY, (val: number) => (val - window.innerHeight / 2) * depthFactor)

    const springX = useSpring(x, { stiffness: 80, damping: 30, mass: 0.5 })
    const springY = useSpring(y, { stiffness: 80, damping: 30, mass: 0.5 })

    return (
        <motion.div
            className={`absolute pointer-events-none ${item.mobileHidden ? 'hidden md:block' : ''} ${item.className || ''}`}
            style={{
                top: item.top,
                left: item.left,
                width: item.width,
                height: item.height,
                x: springX,
                y: springY,
                rotate: item.rotation || 0,
                zIndex: Math.round(item.depth),
            }}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: index * 0.05, ease: 'easeOut' }}
        >
            <img
                src={item.url}
                alt=""
                loading="lazy"
                className="w-full h-full object-cover rounded-xl shadow-lg"
                style={{ pointerEvents: 'none' }}
            />
        </motion.div>
    )
}

interface ParallaxFloatingProps {
    items: FloatingImageItem[]
    children?: ReactNode
    className?: string
}

export function ParallaxFloating({ items, children, className = '' }: ParallaxFloatingProps) {
    const containerRef = useRef<HTMLDivElement>(null)
    const mousePositionRef = useMousePositionRef()
    const [mounted, setMounted] = useState(false)

    const mouseX = useMotionValue(0)
    const mouseY = useMotionValue(0)

    useEffect(() => {
        setMounted(true)
    }, [])

    useEffect(() => {
        if (!mounted) return

        let rafId: number

        const updateMotionValues = () => {
            mouseX.set(mousePositionRef.current.x)
            mouseY.set(mousePositionRef.current.y)
            rafId = requestAnimationFrame(updateMotionValues)
        }

        rafId = requestAnimationFrame(updateMotionValues)
        return () => cancelAnimationFrame(rafId)
    }, [mounted, mouseX, mouseY, mousePositionRef])

    return (
        <div ref={containerRef} className={`relative w-full overflow-hidden ${className}`}>
            {/* Floating images layer — only rendered on client to avoid hydration mismatch */}
            <div className="absolute inset-0 z-10">
                {mounted && items.map((item, index) => (
                    <FloatingElement
                        key={index}
                        item={item}
                        index={index}
                        mouseX={mouseX}
                        mouseY={mouseY}
                    />
                ))}
            </div>

            {/* Content layer (above floating images) */}
            <div className="relative z-30">
                {children}
            </div>
        </div>
    )
}

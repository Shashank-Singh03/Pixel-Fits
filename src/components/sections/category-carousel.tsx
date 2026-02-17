'use client'

import Carousel from '@/components/ui/carousel'

export default function CategoryCarousel() {
    return (
        <section className="w-full py-20 bg-white">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mb-10">
                <h2 className="text-3xl font-bold text-center text-gray-900">
                    Shop by Category
                </h2>
                <p className="text-center text-gray-500 mt-2 text-lg">
                    Discover curated collections tailored for you
                </p>
            </div>
            <Carousel />
        </section>
    )
}

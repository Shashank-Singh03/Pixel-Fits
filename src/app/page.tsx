'use client'

import Link from 'next/link'
import HeroParallax from '@/components/sections/hero-parallax'
import CategoryCarousel from '@/components/sections/category-carousel'

export default function Home() {
  return (
    <>
      {/* Hero */}
      <HeroParallax />

      {/* Category Carousel */}
      <CategoryCarousel />

      {/* How It Works */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            How It Works
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { step: '1', title: 'Tell Us Your Style', desc: 'Answer a few questions or upload your photo for AI analysis' },
              { step: '2', title: 'Get Recommendations', desc: 'See products personalized to your skin tone, body type & city' },
              { step: '3', title: 'Request & Receive', desc: 'Submit your order — we source it locally and deliver to your door' },
            ].map((item) => (
              <div key={item.step} className="text-center">
                <div className="w-14 h-14 bg-indigo-600 text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                  {item.step}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link
              href="/style"
              className="inline-block bg-indigo-600 text-white px-8 py-3 rounded-lg text-lg font-medium hover:bg-indigo-700 transition-colors"
            >
              Start Now
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
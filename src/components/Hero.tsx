import { Phone, Star, Shield, Clock } from 'lucide-react'

export default function Hero() {
  return (
    <section className="relative pt-24 sm:pt-32 pb-16 sm:pb-24 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-gray-900 via-gray-900 to-gray-800" />
      <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-orange-500/10 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Rating Badge */}
        <div className="animate-fade-in-up inline-flex items-center gap-2 bg-gray-800 border border-gray-700 rounded-full px-4 py-2 mb-6 sm:mb-8">
          <div className="flex items-center gap-0.5">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-4 h-4 ${i < 5 ? 'text-orange-500 fill-orange-500' : 'text-gray-600'}`}
              />
            ))}
          </div>
          <span className="text-sm font-semibold text-gray-100">4.8</span>
          <span className="text-sm text-gray-400">(129 reviews)</span>
        </div>

        {/* Heading */}
        <h1 className="animate-fade-in-up animation-delay-100 font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-gray-100 leading-[1.1] mb-6">
          San Antonio's Trusted{' '}
          <span className="text-orange-500">Remodeling</span> &{' '}
          <span className="text-orange-500">Handyman</span> Experts
        </h1>

        {/* Subtitle */}
        <p className="animate-fade-in-up animation-delay-200 text-lg sm:text-xl text-gray-400 max-w-2xl mx-auto mb-8 sm:mb-10">
          From kitchen remodels to quick fixes, we deliver quality craftsmanship
          backed by 129+ five-star reviews. Serving San Antonio and surrounding areas.
        </p>

        {/* CTA Buttons */}
        <div className="animate-fade-in-up animation-delay-300 flex flex-col sm:flex-row items-center justify-center gap-4 mb-12 sm:mb-16">
          <a
            href="tel:+12104366822"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-bold px-8 py-4 rounded-xl transition-colors text-lg shadow-lg shadow-orange-500/25"
          >
            <Phone className="w-5 h-5" />
            Call (210) 436-6822
          </a>
          <a
            href="#services"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-gray-800 hover:bg-gray-700 text-gray-100 font-semibold px-8 py-4 rounded-xl transition-colors text-lg border border-gray-700"
          >
            View Our Services
          </a>
        </div>

        {/* Trust Badges */}
        <div className="animate-fade-in-up animation-delay-400 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl mx-auto">
          <div className="flex items-center justify-center gap-2 text-gray-400">
            <Shield className="w-5 h-5 text-orange-500" />
            <span className="text-sm font-medium">Licensed & Insured</span>
          </div>
          <div className="flex items-center justify-center gap-2 text-gray-400">
            <Clock className="w-5 h-5 text-orange-500" />
            <span className="text-sm font-medium">Same-Day Availability</span>
          </div>
          <div className="flex items-center justify-center gap-2 text-gray-400">
            <Star className="w-5 h-5 text-orange-500 fill-orange-500" />
            <span className="text-sm font-medium">Free Estimates</span>
          </div>
        </div>
      </div>
    </section>
  )
}

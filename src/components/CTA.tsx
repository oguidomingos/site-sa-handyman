import { Phone, ArrowRight } from 'lucide-react'

export default function CTA() {
  return (
    <section className="py-16 sm:py-24 bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative bg-gradient-to-br from-orange-500 to-orange-600 rounded-3xl p-8 sm:p-12 lg:p-16 text-center overflow-hidden">
          {/* Background decoration */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full translate-y-1/2 -translate-x-1/2" />

          <div className="relative">
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl text-white mb-4">
              Ready to Transform Your Home?
            </h2>
            <p className="text-white/90 text-lg max-w-2xl mx-auto mb-8">
              Get your free estimate today. Call us now or send a message —
              we typically respond within the hour.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="tel:+12104366822"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white text-orange-600 font-bold px-8 py-4 rounded-xl hover:bg-gray-100 transition-colors text-lg shadow-lg"
              >
                <Phone className="w-5 h-5" />
                (210) 436-6822
              </a>
              <a
                href="#services"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-orange-700 hover:bg-orange-800 text-white font-semibold px-8 py-4 rounded-xl transition-colors text-lg border border-orange-400/30"
              >
                Explore Services
                <ArrowRight className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

import { Award, Users, Calendar, ThumbsUp } from 'lucide-react'

const stats = [
  { icon: ThumbsUp, value: '129+', label: 'Five-Star Reviews' },
  { icon: Calendar, value: '10+', label: 'Years Experience' },
  { icon: Users, value: '500+', label: 'Happy Clients' },
  { icon: Award, value: '4.8', label: 'Average Rating' },
]

export default function About() {
  return (
    <section id="about" className="py-16 sm:py-24 bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Content */}
          <div>
            <span className="inline-block text-orange-500 font-semibold text-sm uppercase tracking-wider mb-3">
              About Us
            </span>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl text-gray-100 mb-6">
              Quality Craftsmanship You Can{' '}
              <span className="text-orange-500">Count On</span>
            </h2>
            <div className="space-y-4 text-gray-400 leading-relaxed">
              <p>
                San Antonio Remodeling & Handyman Services has been transforming homes
                across San Antonio for over a decade. What started as a passion for
                quality craftsmanship has grown into one of the most trusted remodeling
                and repair services in the area.
              </p>
              <p>
                We believe every home deserves expert care, whether it's a full kitchen
                remodel or a simple repair. Our team brings the same level of
                professionalism, attention to detail, and commitment to customer
                satisfaction to every project we take on.
              </p>
              <p>
                Licensed, insured, and backed by hundreds of five-star reviews, we
                stand behind our work with a satisfaction guarantee. When you call SA
                Handyman, you're getting a team that treats your home like their own.
              </p>
            </div>
          </div>

          {/* Right: Stats Grid */}
          <div className="grid grid-cols-2 gap-4 sm:gap-6">
            {stats.map((stat, index) => {
              const Icon = stat.icon
              return (
                <div
                  key={stat.label}
                  className="bg-gray-800 border border-gray-700 rounded-2xl p-6 sm:p-8 text-center"
                  style={{ animationDelay: `${index * 150}ms` }}
                >
                  <div className="w-12 h-12 bg-orange-500/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-6 h-6 text-orange-500" />
                  </div>
                  <div className="text-3xl sm:text-4xl font-bold text-gray-100 mb-1 font-display">
                    {stat.value}
                  </div>
                  <div className="text-sm text-gray-400 font-medium">{stat.label}</div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

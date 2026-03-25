import { Star, Quote } from 'lucide-react'

const reviews = [
  {
    name: 'Maria G.',
    rating: 5,
    text: 'They completely transformed our kitchen! New cabinets, countertops, and backsplash. The team was professional, clean, and finished ahead of schedule. Highly recommend!',
    service: 'Kitchen Remodeling',
  },
  {
    name: 'James R.',
    rating: 5,
    text: 'Called them for a bathroom renovation and they exceeded every expectation. Beautiful tile work, new vanity, and the shower looks amazing. Worth every penny.',
    service: 'Bathroom Renovation',
  },
  {
    name: 'Linda T.',
    rating: 5,
    text: 'Needed several repairs done around the house — drywall patching, door replacement, and fixture updates. They handled everything in one visit. Super efficient!',
    service: 'General Repairs',
  },
  {
    name: 'Robert M.',
    rating: 5,
    text: 'Had them build custom shelving and install crown molding throughout the house. The attention to detail is incredible. Our home looks completely elevated.',
    service: 'Carpentry',
  },
  {
    name: 'Sarah K.',
    rating: 5,
    text: 'They painted our entire exterior and refinished the kitchen cabinets. The prep work was thorough and the finish is flawless. Neighbors keep asking who did it!',
    service: 'Painting',
  },
  {
    name: 'David L.',
    rating: 4,
    text: 'Great vinyl plank flooring installation throughout our first floor. The crew was courteous and efficient. Minor scheduling delay but the quality made up for it.',
    service: 'Flooring',
  },
]

export default function Reviews() {
  return (
    <section id="reviews" className="py-16 sm:py-24 bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 sm:mb-16">
          <span className="inline-block text-orange-500 font-semibold text-sm uppercase tracking-wider mb-3">
            Testimonials
          </span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl text-gray-100 mb-4">
            What Our Clients Say
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Don't just take our word for it. Here's what San Antonio homeowners
            have to say about working with us.
          </p>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((review, index) => (
            <div
              key={index}
              className="bg-gray-900 border border-gray-700 rounded-2xl p-6 sm:p-8 flex flex-col"
            >
              {/* Quote Icon */}
              <Quote className="w-8 h-8 text-orange-500/30 mb-4" />

              {/* Rating */}
              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${
                      i < review.rating
                        ? 'text-orange-500 fill-orange-500'
                        : 'text-gray-600'
                    }`}
                  />
                ))}
              </div>

              {/* Review Text */}
              <p className="text-gray-300 text-sm leading-relaxed flex-1 mb-6">
                "{review.text}"
              </p>

              {/* Author */}
              <div className="flex items-center justify-between pt-4 border-t border-gray-700">
                <div>
                  <div className="font-semibold text-gray-100 text-sm">{review.name}</div>
                  <div className="text-xs text-gray-500">{review.service}</div>
                </div>
                <div className="w-10 h-10 bg-orange-500/10 rounded-full flex items-center justify-center">
                  <span className="text-orange-500 font-bold text-sm">
                    {review.name.charAt(0)}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

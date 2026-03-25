import { ChefHat, Bath, Wrench, Hammer, Paintbrush, SquareStack } from 'lucide-react'

const services = [
  {
    icon: ChefHat,
    title: 'Kitchen Remodeling',
    description: 'Complete kitchen transformations including custom cabinets, countertops, backsplash installation, and layout redesign.',
    features: ['Custom Cabinets', 'Countertops', 'Backsplash'],
  },
  {
    icon: Bath,
    title: 'Bathroom Renovation',
    description: 'Full bathroom remodels from tile work and vanity installation to shower and tub upgrades that elevate your space.',
    features: ['Tile Work', 'Vanities', 'Shower & Tub'],
  },
  {
    icon: Wrench,
    title: 'General Repairs',
    description: 'Fast and reliable fixes for everyday issues — drywall repair, fixture replacement, doors, windows, and more.',
    features: ['Drywall', 'Fixtures', 'Doors & Windows'],
  },
  {
    icon: Hammer,
    title: 'Carpentry',
    description: 'Precision woodwork from trim and crown molding to custom shelving, built-ins, and deck construction.',
    features: ['Trim & Molding', 'Custom Shelving', 'Decks'],
  },
  {
    icon: Paintbrush,
    title: 'Painting',
    description: 'Professional interior and exterior painting with meticulous prep work and premium finishes, including cabinet refinishing.',
    features: ['Interior', 'Exterior', 'Cabinet Refinishing'],
  },
  {
    icon: SquareStack,
    title: 'Flooring',
    description: 'Expert flooring installation for hardwood, tile, laminate, and vinyl plank — transforming rooms from the ground up.',
    features: ['Hardwood', 'Tile', 'Vinyl Plank'],
  },
]

export default function Services() {
  return (
    <section id="services" className="py-16 sm:py-24 bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 sm:mb-16">
          <span className="inline-block text-orange-500 font-semibold text-sm uppercase tracking-wider mb-3">
            What We Do
          </span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl text-gray-100 mb-4">
            Our Services
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            From major remodels to quick repairs, we handle it all with the same
            attention to detail and craftsmanship.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <div
                key={service.title}
                className="group bg-gray-900 border border-gray-700 rounded-2xl p-6 sm:p-8 hover:border-orange-500/50 transition-all duration-300 hover:-translate-y-1"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="w-12 h-12 bg-orange-500/10 rounded-xl flex items-center justify-center mb-5 group-hover:bg-orange-500/20 transition-colors">
                  <Icon className="w-6 h-6 text-orange-500" />
                </div>
                <h3 className="text-xl font-bold text-gray-100 mb-3">{service.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-4">
                  {service.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {service.features.map((feature) => (
                    <span
                      key={feature}
                      className="text-xs font-medium bg-gray-800 text-gray-300 px-3 py-1 rounded-full border border-gray-700"
                    >
                      {feature}
                    </span>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

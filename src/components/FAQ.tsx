import { useState } from 'react'
import { ChevronDown } from 'lucide-react'

const faqs = [
  {
    question: 'What areas do you serve?',
    answer:
      'We serve San Antonio and the surrounding areas including Alamo Heights, Terrell Hills, Stone Oak, Helotes, Boerne, and New Braunfels. Contact us to confirm we service your specific location.',
  },
  {
    question: 'Do you offer free estimates?',
    answer:
      'Yes! We provide free, no-obligation estimates for all our services. Just give us a call at (210) 436-6822 or describe your project, and we\'ll schedule a convenient time to assess the work and provide a detailed quote.',
  },
  {
    question: 'Are you licensed and insured?',
    answer:
      'Absolutely. We are fully licensed and insured for all the services we provide. This protects both our team and your property. We\'re happy to provide proof of insurance upon request.',
  },
  {
    question: 'How long does a kitchen remodel typically take?',
    answer:
      'A typical kitchen remodel takes 2-6 weeks depending on the scope. Minor updates like backsplash and countertops may take 1-2 weeks, while full renovations with cabinet replacement and layout changes can take 4-6 weeks.',
  },
  {
    question: 'Do you handle small repairs or only large projects?',
    answer:
      'We handle projects of all sizes! From hanging a shelf or fixing a leaky faucet to complete kitchen and bathroom renovations. No job is too small or too large for our team.',
  },
  {
    question: 'What is your payment process?',
    answer:
      'For smaller jobs, payment is due upon completion. For larger remodeling projects, we typically require a deposit to secure materials, with the balance due upon completion. We accept all major payment methods.',
  },
]

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section id="faq" className="py-16 sm:py-24 bg-gray-900">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 sm:mb-16">
          <span className="inline-block text-orange-500 font-semibold text-sm uppercase tracking-wider mb-3">
            FAQ
          </span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl text-gray-100 mb-4">
            Common Questions
          </h2>
          <p className="text-gray-400 text-lg">
            Everything you need to know before getting started.
          </p>
        </div>

        {/* Accordion */}
        <div className="space-y-3">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index
            return (
              <div
                key={index}
                className="bg-gray-800 border border-gray-700 rounded-xl overflow-hidden"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="w-full flex items-center justify-between px-6 py-5 text-left transition-colors hover:bg-gray-750"
                >
                  <span className="font-semibold text-gray-100 text-sm sm:text-base pr-4">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-orange-500 shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                <div
                  className={`transition-all duration-300 ease-in-out ${
                    isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                  } overflow-hidden`}
                >
                  <p className="px-6 pb-5 text-gray-400 text-sm leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

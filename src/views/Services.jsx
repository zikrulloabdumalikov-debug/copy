import React, { useState } from 'react'
import Button from '../components/Button'

const Services = ({ setCurrentView, showToast }) => {
  const [selectedService, setSelectedService] = useState(null)

  const services = [
    {
      id: 1,
      title: 'Basic Warranty',
      price: '$499',
      period: 'per year',
      features: [
        'Engine protection',
        'Transmission coverage',
        'Electrical system',
        'Basic repairs',
        'Customer support',
      ],
      highlighted: false,
    },
    {
      id: 2,
      title: 'Premium Warranty',
      price: '$899',
      period: 'per year',
      features: [
        'Everything in Basic',
        'Suspension components',
        'Air conditioning',
        'Navigation system',
        '24/7 roadside assistance',
        'Free maintenance',
      ],
      highlighted: true,
    },
    {
      id: 3,
      title: 'Elite Protection',
      price: '$1,299',
      period: 'per year',
      features: [
        'Everything in Premium',
        'Exterior paint protection',
        'Interior detailing',
        'Accident coverage',
        'Replacement vehicle',
        'Priority service',
      ],
      highlighted: false,
    },
  ]

  const handleSelectService = (service) => {
    setSelectedService(service)
    showToast(`${service.title} selected!`, 'success')
  }

  return (
    <div className="min-h-screen bg-background pt-32 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-text mb-4">Our Services</h1>
          <p className="text-xl text-text-muted">Choose the perfect warranty plan for your vehicle</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {services.map(service => (
            <div
              key={service.id}
              className={`border rounded-2xl overflow-hidden transition-all ${
                service.highlighted
                  ? 'border-accent bg-primary shadow-2xl md:scale-105'
                  : 'border-color-border bg-primary'
              }`}
            >
              {service.highlighted && (
                <div className="bg-accent text-primary py-2 px-4 text-center font-semibold text-sm">
                  Most Popular
                </div>
              )}
              
              <div className="p-8">
                <h3 className="text-2xl font-bold text-text mb-2">{service.title}</h3>
                <div className="mb-6">
                  <span className="text-4xl font-bold text-accent">{service.price}</span>
                  <span className="text-text-muted ml-2">{service.period}</span>
                </div>

                <ul className="space-y-4 mb-8">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start space-x-3">
                      <span className="text-accent flex-shrink-0 mt-1">✓</span>
                      <span className="text-text-muted">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button
                  variant={service.highlighted ? 'primary' : 'secondary'}
                  size="lg"
                  className="w-full"
                  onClick={() => handleSelectService(service)}
                >
                  Choose Plan
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Services */}
        <div className="mt-20">
          <h2 className="text-3xl font-bold text-text mb-12 text-center">Additional Services</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: 'Maintenance Plans', description: 'Regular service and maintenance packages' },
              { title: 'Roadside Assistance', description: '24/7 emergency support and towing' },
              { title: 'Paint Protection', description: 'Professional coating and protection' },
              { title: 'Interior Detailing', description: 'Deep cleaning and maintenance' },
              { title: 'Glass Protection', description: 'Windshield and window coverage' },
              { title: 'Extended Coverage', description: 'Add-on protection plans' },
            ].map((addon, idx) => (
              <div key={idx} className="bg-primary border border-color-border rounded-xl p-6 hover:border-accent transition-colors">
                <h4 className="text-lg font-bold text-text mb-2">{addon.title}</h4>
                <p className="text-text-muted mb-4">{addon.description}</p>
                <Button variant="ghost" size="sm" onClick={() => showToast('Contact us for more info', 'info')}>
                  Learn More →
                </Button>
              </div>
            ))}
          </div>
        </div>

        {/* FAQ */}
        <div className="mt-20">
          <h2 className="text-3xl font-bold text-text mb-12 text-center">Frequently Asked Questions</h2>
          <div className="max-w-2xl mx-auto space-y-4">
            {[
              {
                q: 'What is covered under the warranty?',
                a: 'Our comprehensive warranty covers engine, transmission, electrical systems, suspension, and more. Specific coverage depends on the plan you choose.'
              },
              {
                q: 'How do I file a claim?',
                a: 'You can file a claim through our mobile app, website, or by calling our customer service team 24/7.'
              },
              {
                q: 'Can I transfer my warranty?',
                a: 'Yes! Our warranties are transferable to the next vehicle owner, which increases your vehicle\'s resale value.'
              },
              {
                q: 'Are there any exclusions?',
                a: 'Normal wear and tear, accidents, and modifications are typically excluded. Review your plan details for complete information.'
              },
            ].map((faq, idx) => (
              <details key={idx} className="bg-primary border border-color-border rounded-lg p-6 group cursor-pointer">
                <summary className="font-bold text-text flex items-center justify-between">
                  {faq.q}
                  <span className="group-open:rotate-180 transition-transform">▼</span>
                </summary>
                <p className="text-text-muted mt-4">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-20 text-center">
          <h2 className="text-3xl font-bold text-text mb-4">Ready to Get Protected?</h2>
          <p className="text-lg text-text-muted mb-8">Join thousands of satisfied customers</p>
          <Button
            variant="primary"
            size="lg"
            onClick={() => setCurrentView('signup')}
          >
            Sign Up Now
          </Button>
        </div>
      </div>
    </div>
  )
}

export { Services }
export default Services

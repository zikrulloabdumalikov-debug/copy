import React, { useState } from 'react'
import Button from '../components/Button'
import Input from '../components/Input'

const Home = ({ setCurrentView, showToast }) => {
  const [warrantyVin, setWarrantyVin] = useState('')

  const handleWarrantyCheck = (e) => {
    e.preventDefault()
    if (!warrantyVin.trim()) {
      showToast('Please enter a VIN number', 'warning')
      return
    }
    // Navigate to warranty check with VIN
    setCurrentView('warranty')
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="text-balance">
              <h1 className="text-5xl md:text-6xl font-bold text-text mb-6 leading-tight">
                Premium Car Warranty & Maintenance
              </h1>
              <p className="text-xl text-text-muted mb-8 leading-relaxed">
                Professional auto care services across Central Asia. Protect your vehicle with comprehensive coverage and expert maintenance.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  variant="primary"
                  size="lg"
                  onClick={() => setCurrentView('services')}
                >
                  Explore Services
                </Button>
                <Button
                  variant="secondary"
                  size="lg"
                  onClick={() => setCurrentView('warranty')}
                >
                  Check Warranty
                </Button>
              </div>
            </div>

            {/* Hero Image Placeholder */}
            <div className="hidden md:flex items-center justify-center">
              <div className="w-full h-96 bg-primary border border-color-border rounded-2xl flex items-center justify-center">
                <div className="text-center">
                  <div className="text-accent text-6xl mb-4">🚗</div>
                  <p className="text-text-muted">Premium Auto Care</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Warranty Check */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-primary">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-text mb-4">Check Your Warranty</h2>
            <p className="text-lg text-text-muted">Enter your VIN number to instantly check your vehicle's warranty status</p>
          </div>

          <form onSubmit={handleWarrantyCheck} className="space-y-4">
            <Input
              type="text"
              placeholder="Enter VIN number (e.g., WVWZZZ3CZ9E123456)"
              value={warrantyVin}
              onChange={(e) => setWarrantyVin(e.target.value)}
              label="Vehicle Identification Number"
            />
            <Button
              type="submit"
              variant="primary"
              size="lg"
              className="w-full"
            >
              Check Warranty Status
            </Button>
          </form>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-text mb-16 text-center">Why Choose Million KM?</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: '✓',
                title: 'Expert Service',
                description: 'Professional technicians with years of automotive experience'
              },
              {
                icon: '⚡',
                title: 'Quick Response',
                description: 'Fast diagnosis and repair services for your convenience'
              },
              {
                icon: '💎',
                title: 'Premium Coverage',
                description: 'Comprehensive warranty plans tailored to your needs'
              },
              {
                icon: '🔧',
                title: 'Modern Technology',
                description: 'State-of-the-art diagnostic tools and equipment'
              },
              {
                icon: '🌍',
                title: 'Multi-Location',
                description: 'Service centers across Central Asia for your convenience'
              },
              {
                icon: '24/7',
                title: '24/7 Support',
                description: 'Round-the-clock customer support and emergency services'
              },
            ].map((feature, index) => (
              <div key={index} className="bg-primary border border-color-border rounded-2xl p-8 hover:border-accent transition-colors group">
                <div className="text-5xl mb-4 group-hover:text-accent transition-colors">{feature.icon}</div>
                <h3 className="text-xl font-bold text-text mb-3">{feature.title}</h3>
                <p className="text-text-muted">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-primary">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-text mb-6">Ready to Protect Your Vehicle?</h2>
          <p className="text-xl text-text-muted mb-8">Get professional auto care services today with our premium warranty plans</p>
          <Button
            variant="primary"
            size="lg"
            onClick={() => setCurrentView('services')}
          >
            Get Started Now
          </Button>
        </div>
      </section>
    </div>
  )
}

export { Home }
export default Home

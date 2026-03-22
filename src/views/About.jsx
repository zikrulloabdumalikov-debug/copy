import React, { useState } from 'react'
import Input, { Textarea } from '../components/Input'
import Button from '../components/Button'
import { notifyNewLead } from '../utils/telegram'

const About = ({ setCurrentView, showToast }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  })
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)

    try {
      // Send email notification via Telegram
      await notifyNewLead({
        ...formData,
        need: 'General Inquiry',
        brand: 'N/A',
        model: 'N/A',
        year: 'N/A',
      })

      showToast('Message sent successfully! We will contact you shortly.', 'success')
      setFormData({ name: '', email: '', phone: '', message: '' })
    } catch (err) {
      showToast('Failed to send message', 'error')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-background pt-32 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* About Section */}
        <section className="mb-20">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl font-bold text-text mb-6">About Million KM</h1>
              <p className="text-lg text-text-muted mb-4 leading-relaxed">
                Million KM is Central Asia's leading provider of premium auto warranty and maintenance services. Since our establishment, we've been committed to protecting your vehicle with comprehensive coverage and expert care.
              </p>
              <p className="text-lg text-text-muted mb-8 leading-relaxed">
                With service centers across multiple cities and a team of certified technicians, we ensure your vehicle receives the best possible care at competitive prices.
              </p>
              <div className="space-y-4">
                {[
                  '✓ 10+ years of industry experience',
                  '✓ 50,000+ satisfied customers',
                  '✓ Multiple service centers across Central Asia',
                  '✓ 24/7 customer support',
                ].map((item, idx) => (
                  <p key={idx} className="text-text flex items-center space-x-3">
                    <span className="text-accent font-bold">✓</span>
                    <span>{item.replace('✓ ', '')}</span>
                  </p>
                ))}
              </div>
            </div>
            <div className="bg-primary border border-color-border rounded-2xl p-8 h-96 flex items-center justify-center">
              <div className="text-center">
                <div className="text-6xl mb-4">🏢</div>
                <p className="text-text-muted">Our Service Centers</p>
              </div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="mb-20">
          <h2 className="text-4xl font-bold text-text mb-12 text-center">Our Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: '💎',
                title: 'Quality',
                description: 'We maintain the highest standards in every service we provide'
              },
              {
                icon: '🤝',
                title: 'Trust',
                description: 'Your satisfaction and trust are our top priorities'
              },
              {
                icon: '⚡',
                title: 'Innovation',
                description: 'We use latest technology and methods in car care'
              },
            ].map((value, idx) => (
              <div key={idx} className="bg-primary border border-color-border rounded-2xl p-8 text-center">
                <div className="text-5xl mb-4">{value.icon}</div>
                <h3 className="text-xl font-bold text-text mb-3">{value.title}</h3>
                <p className="text-text-muted">{value.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Contact Section */}
        <section>
          <h2 className="text-4xl font-bold text-text mb-12 text-center">Get In Touch</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div className="space-y-6">
              <div className="bg-primary border border-color-border rounded-xl p-6">
                <h3 className="text-lg font-bold text-text mb-2">📍 Tashkent Headquarters</h3>
                <p className="text-text-muted">Tashkent, Uzbekistan</p>
              </div>
              <div className="bg-primary border border-color-border rounded-xl p-6">
                <h3 className="text-lg font-bold text-text mb-2">📞 Phone</h3>
                <p className="text-text-muted">+998 (71) 200-00-00</p>
              </div>
              <div className="bg-primary border border-color-border rounded-xl p-6">
                <h3 className="text-lg font-bold text-text mb-2">✉️ Email</h3>
                <p className="text-text-muted">info@millionkm.uz</p>
              </div>
              <div className="bg-primary border border-color-border rounded-xl p-6">
                <h3 className="text-lg font-bold text-text mb-2">🕐 Hours</h3>
                <p className="text-text-muted">Mon-Sun: 24/7 Support</p>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-primary border border-color-border rounded-xl p-8">
              <h3 className="text-xl font-bold text-text mb-6">Send us a message</h3>
              <form onSubmit={handleSubmit} className="space-y-4">
                <Input
                  label="Name"
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  required
                />
                <Input
                  label="Email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="your@email.com"
                  required
                />
                <Input
                  label="Phone"
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+998 (XX) XXX-XX-XX"
                  required
                />
                <Textarea
                  label="Message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Your message..."
                  rows={4}
                  required
                />
                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  className="w-full"
                  loading={loading}
                >
                  Send Message
                </Button>
              </form>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}

export { About }
export default About

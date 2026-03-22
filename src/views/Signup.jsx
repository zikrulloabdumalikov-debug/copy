import React, { useState } from 'react'
import useAuth from '../hooks/useAuth'
import Input from '../components/Input'
import Button from '../components/Button'

const Signup = ({ setCurrentView, showToast }) => {
  const { register, loading, error } = useAuth()
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    fullName: '',
    phone: '',
  })
  const [formError, setFormError] = useState({})

  const validateForm = () => {
    const errors = {}
    if (!formData.email) errors.email = 'Email is required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) errors.email = 'Invalid email format'
    if (!formData.password) errors.password = 'Password is required'
    else if (formData.password.length < 6) errors.password = 'Password must be at least 6 characters'
    if (!formData.confirmPassword) errors.confirmPassword = 'Please confirm password'
    else if (formData.password !== formData.confirmPassword) errors.confirmPassword = 'Passwords do not match'
    if (!formData.fullName) errors.fullName = 'Full name is required'
    if (!formData.phone) errors.phone = 'Phone number is required'
    return errors
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    if (formError[name]) setFormError(prev => ({ ...prev, [name]: '' }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const errors = validateForm()

    if (Object.keys(errors).length > 0) {
      setFormError(errors)
      return
    }

    const user = await register(formData.email, formData.password)
    if (user) {
      showToast('Account created successfully!', 'success')
      setCurrentView('home')
    } else {
      showToast(error || 'Signup failed', 'error')
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-primary pt-32 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md mx-auto">
        <div className="bg-surface border border-color-border rounded-xl p-8 shadow-2xl">
          <h1 className="text-3xl font-bold text-text mb-2">Create Account</h1>
          <p className="text-text-muted mb-8">Join Million KM for premium car care</p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="Full Name"
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              error={formError.fullName}
              placeholder="John Doe"
              required
            />

            <Input
              label="Email Address"
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              error={formError.email}
              placeholder="you@example.com"
              required
            />

            <Input
              label="Phone Number"
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              error={formError.phone}
              placeholder="+998 (XX) XXX-XX-XX"
              required
            />

            <Input
              label="Password"
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              error={formError.password}
              placeholder="••••••••"
              required
            />

            <Input
              label="Confirm Password"
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              error={formError.confirmPassword}
              placeholder="••••••••"
              required
            />

            <Button
              type="submit"
              variant="primary"
              size="lg"
              className="w-full mt-6"
              loading={loading}
            >
              Create Account
            </Button>
          </form>

          <p className="text-center text-text-muted text-sm mt-6">
            Already have an account?{' '}
            <button
              onClick={() => setCurrentView('login')}
              className="text-accent hover:underline font-semibold"
            >
              Sign in
            </button>
          </p>
        </div>
      </div>
    </div>
  )
}

export { Signup }
export default Signup

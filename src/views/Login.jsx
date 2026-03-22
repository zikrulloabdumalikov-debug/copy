import React, { useState } from 'react'
import useAuth from '../hooks/useAuth'
import Input from '../components/Input'
import Button from '../components/Button'

const Login = ({ setCurrentView, showToast }) => {
  const { login, loading, error } = useAuth()
  const [formData, setFormData] = useState({ email: '', password: '' })
  const [formError, setFormError] = useState({})

  const validateForm = () => {
    const errors = {}
    if (!formData.email) errors.email = 'Email is required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) errors.email = 'Invalid email format'
    if (!formData.password) errors.password = 'Password is required'
    else if (formData.password.length < 6) errors.password = 'Password must be at least 6 characters'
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

    const user = await login(formData.email, formData.password)
    if (user) {
      showToast('Login successful!', 'success')
      setCurrentView('home')
    } else {
      showToast(error || 'Login failed', 'error')
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-primary pt-32 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md mx-auto">
        <div className="bg-surface border border-color-border rounded-xl p-8 shadow-2xl">
          <h1 className="text-3xl font-bold text-text mb-2">Welcome Back</h1>
          <p className="text-text-muted mb-8">Sign in to your Million KM account</p>

          <form onSubmit={handleSubmit} className="space-y-6">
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
              label="Password"
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              error={formError.password}
              placeholder="••••••••"
              required
            />

            <Button
              type="submit"
              variant="primary"
              size="lg"
              className="w-full"
              loading={loading}
            >
              Sign In
            </Button>
          </form>

          <p className="text-center text-text-muted text-sm mt-6">
            Don't have an account?{' '}
            <button
              onClick={() => setCurrentView('signup')}
              className="text-accent hover:underline font-semibold"
            >
              Sign up
            </button>
          </p>
        </div>
      </div>
    </div>
  )
}

export { Login }
export default Login

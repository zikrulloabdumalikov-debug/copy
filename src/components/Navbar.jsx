import React, { useState } from 'react'
import useAuth from '../hooks/useAuth'

const Navbar = ({ currentView, setCurrentView }) => {
  const { user, logout, isAuthenticated } = useAuth()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'warranty', label: 'Check Warranty' },
    { id: 'services', label: 'Services' },
    { id: 'about', label: 'About & Contact' },
  ]

  const handleLogout = async () => {
    await logout()
    setCurrentView('home')
  }

  return (
    <nav className="fixed top-0 left-0 right-0 bg-surface border-b border-color-border z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <button
            onClick={() => setCurrentView('home')}
            className="flex items-center space-x-2 hover:opacity-80 transition-opacity"
          >
            <div className="w-8 h-8 bg-accent rounded flex items-center justify-center">
              <span className="text-primary font-bold text-lg">MK</span>
            </div>
            <span className="text-text font-bold text-xl">Million KM</span>
          </button>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map(item => (
              <button
                key={item.id}
                onClick={() => setCurrentView(item.id)}
                className={`text-sm transition-colors ${
                  currentView === item.id
                    ? 'text-accent font-semibold'
                    : 'text-text-muted hover:text-text'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Right Section */}
          <div className="flex items-center space-x-4">
            {isAuthenticated ? (
              <>
                <button
                  onClick={() => setCurrentView('cabinet')}
                  className="hidden sm:inline px-4 py-2 text-sm text-text hover:text-accent transition-colors"
                >
                  My Cabinet
                </button>
                <button
                  onClick={handleLogout}
                  className="px-4 py-2 bg-accent text-primary text-sm font-semibold rounded-lg hover:opacity-90 transition-opacity"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={() => setCurrentView('login')}
                  className="hidden sm:inline px-4 py-2 text-sm text-text hover:text-accent transition-colors"
                >
                  Login
                </button>
                <button
                  onClick={() => setCurrentView('signup')}
                  className="px-4 py-2 bg-accent text-primary text-sm font-semibold rounded-lg hover:opacity-90 transition-opacity"
                >
                  Sign Up
                </button>
              </>
            )}

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden text-text p-2"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-color-border py-2">
            {navItems.map(item => (
              <button
                key={item.id}
                onClick={() => {
                  setCurrentView(item.id)
                  setMobileMenuOpen(false)
                }}
                className={`block w-full text-left px-4 py-2 text-sm transition-colors ${
                  currentView === item.id
                    ? 'text-accent font-semibold bg-primary'
                    : 'text-text-muted hover:text-text'
                }`}
              >
                {item.label}
              </button>
            ))}
            {isAuthenticated && (
              <button
                onClick={() => {
                  setCurrentView('cabinet')
                  setMobileMenuOpen(false)
                }}
                className="block w-full text-left px-4 py-2 text-sm text-text-muted hover:text-text"
              >
                My Cabinet
              </button>
            )}
          </div>
        )}
      </div>
    </nav>
  )
}

export { Navbar }
export default Navbar

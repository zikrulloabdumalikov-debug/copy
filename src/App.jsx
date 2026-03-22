import React, { useState, useCallback } from 'react'
import Layout from './components/Layout'
import Chatbot from './components/Chatbot'
import Login from './views/Login'
import Signup from './views/Signup'
import Home from './views/Home'
import Warranty from './views/Warranty'
import Services from './views/Services'
import About from './views/About'
import Cabinet from './views/Cabinet'
import useAuth from './hooks/useAuth'

export const App = () => {
  const [currentView, setCurrentView] = useState('home')
  const [toasts, setToasts] = useState([])
  const [chatbotOpen, setChatbotOpen] = useState(false)
  const { user, loading } = useAuth()

  const showToast = useCallback((message, type = 'info', duration = 3000) => {
    const id = Date.now()
    setToasts(prev => [...prev, { id, message, type, duration }])
  }, [])

  const removeToast = useCallback((id) => {
    setToasts(prev => prev.filter(toast => toast.id !== id))
  }, [])

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin">
            <div className="w-12 h-12 border-4 border-color-border border-t-accent rounded-full" />
          </div>
          <p className="text-text-muted mt-4">Loading...</p>
        </div>
      </div>
    )
  }

  // Public routes
  if (currentView === 'login') {
    return <Login setCurrentView={setCurrentView} showToast={showToast} />
  }

  if (currentView === 'signup') {
    return <Signup setCurrentView={setCurrentView} showToast={showToast} />
  }

  // Protected routes
  if (!user && (currentView === 'cabinet' || currentView === 'admin')) {
    return <Login setCurrentView={setCurrentView} showToast={showToast} />
  }

  // Main app with layout
  const renderView = () => {
    switch (currentView) {
      case 'home':
        return <Home setCurrentView={setCurrentView} showToast={showToast} />
      case 'warranty':
        return <Warranty setCurrentView={setCurrentView} showToast={showToast} />
      case 'services':
        return <Services setCurrentView={setCurrentView} showToast={showToast} />
      case 'about':
        return <About setCurrentView={setCurrentView} showToast={showToast} />
      case 'cabinet':
        return user ? <Cabinet setCurrentView={setCurrentView} showToast={showToast} /> : <Home setCurrentView={setCurrentView} showToast={showToast} />
      default:
        return <Home setCurrentView={setCurrentView} showToast={showToast} />
    }
  }

  return (
    <>
      <Layout
        currentView={currentView}
        setCurrentView={setCurrentView}
        toasts={toasts}
        removeToast={removeToast}
      >
        {renderView()}
      </Layout>
      <Chatbot isOpen={chatbotOpen} onClose={() => setChatbotOpen(false)} />
      <button
        onClick={() => setChatbotOpen(!chatbotOpen)}
        className="fixed bottom-6 right-6 z-40 w-14 h-14 bg-accent text-primary rounded-full flex items-center justify-center shadow-lg hover:opacity-90 transition-opacity text-2xl"
        title="Open chat"
      >
        💬
      </button>
    </>
  )
}

export default App

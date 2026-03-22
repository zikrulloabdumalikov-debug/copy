import React from 'react'
import Navbar from './Navbar'
import { ToastContainer } from './Toast'

const Layout = ({ children, currentView, setCurrentView, toasts, removeToast }) => {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar currentView={currentView} setCurrentView={setCurrentView} />
      <main className="flex-1 pt-16">
        {children}
      </main>
      <footer className="bg-primary border-t border-color-border py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="text-text font-bold mb-4">Million KM</h3>
              <p className="text-text-muted text-sm">Professional car warranty and maintenance services across Central Asia.</p>
            </div>
            <div>
              <h4 className="text-text font-semibold mb-4">Services</h4>
              <ul className="space-y-2 text-text-muted text-sm">
                <li><button className="hover:text-accent transition-colors">Warranty Check</button></li>
                <li><button className="hover:text-accent transition-colors">Maintenance</button></li>
                <li><button className="hover:text-accent transition-colors">Repairs</button></li>
              </ul>
            </div>
            <div>
              <h4 className="text-text font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-text-muted text-sm">
                <li><button className="hover:text-accent transition-colors">About Us</button></li>
                <li><button className="hover:text-accent transition-colors">Contact</button></li>
                <li><button className="hover:text-accent transition-colors">Locations</button></li>
              </ul>
            </div>
            <div>
              <h4 className="text-text font-semibold mb-4">Contact</h4>
              <ul className="space-y-2 text-text-muted text-sm">
                <li>Phone: +998 (71) 200-00-00</li>
                <li>Email: info@millionkm.uz</li>
                <li>Address: Tashkent, Uzbekistan</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-color-border pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-text-muted text-sm">© 2024 Million KM. All rights reserved.</p>
            <div className="flex space-x-4 mt-4 md:mt-0">
              <a href="#" className="text-text-muted hover:text-accent transition-colors text-sm">Privacy Policy</a>
              <a href="#" className="text-text-muted hover:text-accent transition-colors text-sm">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
      <ToastContainer toasts={toasts} removeToast={removeToast} />
    </div>
  )
}

export { Layout }
export default Layout

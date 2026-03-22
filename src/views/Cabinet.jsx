import React, { useState, useEffect } from 'react'
import useAuth from '../hooks/useAuth'
import useFirestore from '../hooks/useFirestore'
import Button from '../components/Button'
import Input from '../components/Input'

const Cabinet = ({ setCurrentView, showToast }) => {
  const { user, logout } = useAuth()
  const { documents: cars, subscribe, addDocument, deleteDocument } = useFirestore('cars')
  const [activeTab, setActiveTab] = useState('overview')
  const [newCar, setNewCar] = useState({ brand: '', model: '', year: '', vin: '' })
  const [showAddCar, setShowAddCar] = useState(false)

  useEffect(() => {
    if (user) {
      const unsubscribe = subscribe(
        (docs) => {},
        'userId',
        '==',
        user.uid
      )
      return () => unsubscribe()
    }
  }, [user])

  const handleAddCar = async (e) => {
    e.preventDefault()
    if (!newCar.brand || !newCar.model || !newCar.year || !newCar.vin) {
      showToast('Please fill in all fields', 'warning')
      return
    }

    const result = await addDocument({
      ...newCar,
      userId: user.uid,
    })

    if (result) {
      showToast('Vehicle added successfully!', 'success')
      setNewCar({ brand: '', model: '', year: '', vin: '' })
      setShowAddCar(false)
    } else {
      showToast('Failed to add vehicle', 'error')
    }
  }

  const handleRemoveCar = async (carId) => {
    if (await deleteDocument(carId)) {
      showToast('Vehicle removed', 'success')
    } else {
      showToast('Failed to remove vehicle', 'error')
    }
  }

  const handleLogout = async () => {
    await logout()
    setCurrentView('home')
    showToast('Logged out successfully', 'success')
  }

  return (
    <div className="min-h-screen bg-background pt-32 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-12">
          <div>
            <h1 className="text-4xl font-bold text-text mb-2">My Cabinet</h1>
            <p className="text-text-muted">Welcome back, {user?.email}</p>
          </div>
          <Button variant="danger" onClick={handleLogout}>
            Logout
          </Button>
        </div>

        {/* Tabs */}
        <div className="flex gap-4 mb-8 border-b border-color-border">
          {[
            { id: 'overview', label: 'Overview' },
            { id: 'vehicles', label: 'My Vehicles' },
            { id: 'orders', label: 'Orders' },
            { id: 'settings', label: 'Settings' },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-3 font-semibold transition-colors ${
                activeTab === tab.id
                  ? 'text-accent border-b-2 border-accent'
                  : 'text-text-muted hover:text-text'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="space-y-8">
          {activeTab === 'overview' && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { label: 'Active Warranties', value: '2', icon: '✓' },
                { label: 'Registered Vehicles', value: cars?.length || '0', icon: '🚗' },
                { label: 'Service Orders', value: '1', icon: '⚙️' },
              ].map((stat, idx) => (
                <div key={idx} className="bg-primary border border-color-border rounded-xl p-6">
                  <div className="text-4xl mb-2">{stat.icon}</div>
                  <p className="text-text-muted text-sm mb-1">{stat.label}</p>
                  <p className="text-3xl font-bold text-accent">{stat.value}</p>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'vehicles' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold text-text">Registered Vehicles</h2>
                <Button
                  variant="primary"
                  onClick={() => setShowAddCar(!showAddCar)}
                >
                  {showAddCar ? 'Cancel' : '+ Add Vehicle'}
                </Button>
              </div>

              {showAddCar && (
                <div className="bg-primary border border-color-border rounded-xl p-6">
                  <form onSubmit={handleAddCar} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <Input
                        label="Brand"
                        type="text"
                        value={newCar.brand}
                        onChange={(e) => setNewCar(prev => ({ ...prev, brand: e.target.value }))}
                        placeholder="Toyota"
                      />
                      <Input
                        label="Model"
                        type="text"
                        value={newCar.model}
                        onChange={(e) => setNewCar(prev => ({ ...prev, model: e.target.value }))}
                        placeholder="Camry"
                      />
                      <Input
                        label="Year"
                        type="number"
                        value={newCar.year}
                        onChange={(e) => setNewCar(prev => ({ ...prev, year: e.target.value }))}
                        placeholder="2020"
                      />
                      <Input
                        label="VIN Number"
                        type="text"
                        value={newCar.vin}
                        onChange={(e) => setNewCar(prev => ({ ...prev, vin: e.target.value }))}
                        placeholder="WVWZZZ3CZ9E123456"
                      />
                    </div>
                    <Button type="submit" variant="primary" className="w-full">
                      Add Vehicle
                    </Button>
                  </form>
                </div>
              )}

              <div className="space-y-4">
                {cars && cars.length > 0 ? (
                  cars.map(car => (
                    <div key={car.id} className="bg-primary border border-color-border rounded-xl p-6 flex justify-between items-center">
                      <div>
                        <h3 className="text-lg font-bold text-text mb-1">{car.year} {car.brand} {car.model}</h3>
                        <p className="text-text-muted text-sm">VIN: {car.vin}</p>
                      </div>
                      <Button
                        variant="danger"
                        size="sm"
                        onClick={() => handleRemoveCar(car.id)}
                      >
                        Remove
                      </Button>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-12">
                    <p className="text-text-muted mb-4">No vehicles registered yet</p>
                    <Button
                      variant="secondary"
                      onClick={() => setShowAddCar(true)}
                    >
                      Add Your First Vehicle
                    </Button>
                  </div>
                )}
              </div>
            </div>
          )}

          {activeTab === 'orders' && (
            <div className="bg-primary border border-color-border rounded-xl p-6">
              <h2 className="text-2xl font-bold text-text mb-6">Service Orders</h2>
              <div className="space-y-4">
                <div className="border border-color-border rounded-lg p-4">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="font-bold text-text">Premium Warranty - Toyota Camry</h3>
                      <p className="text-text-muted text-sm">Order ID: #001</p>
                    </div>
                    <span className="px-3 py-1 bg-success text-white rounded-full text-sm font-semibold">Active</span>
                  </div>
                  <p className="text-text-muted text-sm">Purchase Date: Jan 15, 2024 • Expiry: Jan 15, 2025</p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'settings' && (
            <div className="space-y-6 max-w-2xl">
              <div className="bg-primary border border-color-border rounded-xl p-6">
                <h2 className="text-xl font-bold text-text mb-4">Account Information</h2>
                <div className="space-y-4">
                  <div>
                    <label className="text-sm text-text-muted">Email</label>
                    <p className="text-text font-semibold">{user?.email}</p>
                  </div>
                  <div>
                    <label className="text-sm text-text-muted">Account Status</label>
                    <p className="text-text font-semibold">Active</p>
                  </div>
                </div>
              </div>

              <div className="bg-primary border border-color-border rounded-xl p-6">
                <h2 className="text-xl font-bold text-text mb-4">Preferences</h2>
                <div className="space-y-4">
                  <label className="flex items-center space-x-3 cursor-pointer">
                    <input type="checkbox" className="w-4 h-4" defaultChecked />
                    <span className="text-text">Email notifications for service reminders</span>
                  </label>
                  <label className="flex items-center space-x-3 cursor-pointer">
                    <input type="checkbox" className="w-4 h-4" defaultChecked />
                    <span className="text-text">SMS alerts for urgent issues</span>
                  </label>
                </div>
              </div>

              <div className="bg-primary border border-color-border rounded-xl p-6">
                <h2 className="text-xl font-bold text-text mb-4">Danger Zone</h2>
                <Button
                  variant="danger"
                  onClick={() => {
                    if (confirm('Are you sure you want to delete your account?')) {
                      showToast('Account deletion requested', 'info')
                    }
                  }}
                >
                  Delete Account
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export { Cabinet }
export default Cabinet

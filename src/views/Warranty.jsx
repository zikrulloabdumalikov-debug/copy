import React, { useState } from 'react'
import { Select, Input } from '../components/Input'
import Button from '../components/Button'
import useFirestore from '../hooks/useFirestore'

const Warranty = ({ setCurrentView, showToast }) => {
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    vin: '',
    brand: '',
    model: '',
    year: '',
    mileage: '',
  })
  const [warrantyInfo, setWarrantyInfo] = useState(null)
  const [loading, setLoading] = useState(false)
  const { addDocument } = useFirestore('warranty_checks')

  const carBrands = [
    { value: 'toyota', label: 'Toyota' },
    { value: 'bmw', label: 'BMW' },
    { value: 'audi', label: 'Audi' },
    { value: 'volkswagen', label: 'Volkswagen' },
    { value: 'mercedes', label: 'Mercedes-Benz' },
    { value: 'honda', label: 'Honda' },
    { value: 'ford', label: 'Ford' },
    { value: 'hyundai', label: 'Hyundai' },
    { value: 'kia', label: 'Kia' },
    { value: 'chevrolet', label: 'Chevrolet' },
  ]

  const getModelsByBrand = (brand) => {
    const models = {
      toyota: [
        { value: 'camry', label: 'Camry' },
        { value: 'corolla', label: 'Corolla' },
        { value: 'rav4', label: 'RAV4' },
        { value: 'highlander', label: 'Highlander' },
      ],
      bmw: [
        { value: '3series', label: '3 Series' },
        { value: '5series', label: '5 Series' },
        { value: 'x5', label: 'X5' },
        { value: 'x3', label: 'X3' },
      ],
      audi: [
        { value: 'a4', label: 'A4' },
        { value: 'a6', label: 'A6' },
        { value: 'q5', label: 'Q5' },
        { value: 'q7', label: 'Q7' },
      ],
    }
    return models[brand] || []
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleCheckWarranty = async (e) => {
    e.preventDefault()
    setLoading(true)

    try {
      // Simulate warranty check
      const mockWarrantyData = {
        vin: formData.vin,
        brand: formData.brand,
        model: formData.model,
        year: formData.year,
        status: 'Active',
        expiryDate: new Date(new Date().setFullYear(new Date().getFullYear() + 2)).toLocaleDateString(),
        coverage: 'Comprehensive',
        mileageLimit: 100000,
        currentMileage: formData.mileage,
      }

      await addDocument({
        ...formData,
        checked_at: new Date(),
      })

      setWarrantyInfo(mockWarrantyData)
      setStep(2)
      showToast('Warranty check completed!', 'success')
    } catch (err) {
      showToast('Error checking warranty: ' + err.message, 'error')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-background pt-32 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-text mb-2">Warranty Check</h1>
        <p className="text-lg text-text-muted mb-12">Check your vehicle's warranty status and coverage details</p>

        {step === 1 ? (
          // Warranty Check Form
          <div className="bg-primary border border-color-border rounded-2xl p-8">
            <form onSubmit={handleCheckWarranty} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Input
                  label="VIN Number"
                  type="text"
                  name="vin"
                  value={formData.vin}
                  onChange={handleChange}
                  placeholder="WVWZZZ3CZ9E123456"
                  required
                />

                <Select
                  label="Vehicle Brand"
                  name="brand"
                  value={formData.brand}
                  onChange={handleChange}
                  options={carBrands}
                  required
                />

                <Select
                  label="Model"
                  name="model"
                  value={formData.model}
                  onChange={handleChange}
                  options={getModelsByBrand(formData.brand)}
                  required
                />

                <Input
                  label="Year"
                  type="number"
                  name="year"
                  value={formData.year}
                  onChange={handleChange}
                  placeholder="2020"
                  min={1990}
                  max={new Date().getFullYear() + 1}
                  required
                />

                <Input
                  label="Current Mileage"
                  type="number"
                  name="mileage"
                  value={formData.mileage}
                  onChange={handleChange}
                  placeholder="50000"
                  min={0}
                  required
                />
              </div>

              <Button
                type="submit"
                variant="primary"
                size="lg"
                className="w-full"
                loading={loading}
              >
                Check Warranty Status
              </Button>
            </form>
          </div>
        ) : (
          // Warranty Results
          <div className="space-y-6">
            <div className="bg-primary border border-color-border rounded-2xl p-8">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-text">Warranty Information</h2>
                <span className={`px-4 py-2 rounded-lg font-semibold ${
                  warrantyInfo?.status === 'Active'
                    ? 'bg-success text-white'
                    : 'bg-error text-white'
                }`}>
                  {warrantyInfo?.status}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div>
                  <p className="text-text-muted text-sm mb-1">Vehicle</p>
                  <p className="text-text font-semibold">{warrantyInfo?.year} {warrantyInfo?.brand} {warrantyInfo?.model}</p>
                </div>
                <div>
                  <p className="text-text-muted text-sm mb-1">VIN</p>
                  <p className="text-text font-semibold font-mono">{warrantyInfo?.vin}</p>
                </div>
                <div>
                  <p className="text-text-muted text-sm mb-1">Coverage Type</p>
                  <p className="text-text font-semibold">{warrantyInfo?.coverage}</p>
                </div>
                <div>
                  <p className="text-text-muted text-sm mb-1">Expiry Date</p>
                  <p className="text-text font-semibold">{warrantyInfo?.expiryDate}</p>
                </div>
                <div>
                  <p className="text-text-muted text-sm mb-1">Current Mileage</p>
                  <p className="text-text font-semibold">{warrantyInfo?.currentMileage} km</p>
                </div>
                <div>
                  <p className="text-text-muted text-sm mb-1">Mileage Limit</p>
                  <p className="text-text font-semibold">{warrantyInfo?.mileageLimit} km</p>
                </div>
              </div>

              <div className="border-t border-color-border pt-6">
                <h3 className="text-lg font-bold text-text mb-4">Coverage Details</h3>
                <ul className="space-y-3">
                  <li className="flex items-start space-x-3">
                    <span className="text-accent text-xl flex-shrink-0">✓</span>
                    <span className="text-text">Engine and transmission covered</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <span className="text-accent text-xl flex-shrink-0">✓</span>
                    <span className="text-text">Electrical system protection</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <span className="text-accent text-xl flex-shrink-0">✓</span>
                    <span className="text-text">Suspension and steering components</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <span className="text-accent text-xl flex-shrink-0">✓</span>
                    <span className="text-text">24/7 roadside assistance</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="flex gap-4">
              <Button
                variant="secondary"
                size="lg"
                className="flex-1"
                onClick={() => {
                  setStep(1)
                  setWarrantyInfo(null)
                  setFormData({ vin: '', brand: '', model: '', year: '', mileage: '' })
                }}
              >
                Check Another Vehicle
              </Button>
              <Button
                variant="primary"
                size="lg"
                className="flex-1"
                onClick={() => setCurrentView('services')}
              >
                View Services
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export { Warranty }
export default Warranty

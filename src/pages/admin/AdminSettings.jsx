import { useState } from 'react'
import { FiSave, FiMail, FiPhone, FiMapPin, FiGlobe, FiLock, FiBell } from 'react-icons/fi'

export default function AdminSettings() {
  const [settings, setSettings] = useState({
    companyName: 'Sepjed Lifescience',
    email: 'info@sepjedlifescience.com',
    phone: '+91 1234567890',
    address: '123 Healthcare Street, Medical District, City - 123456',
    website: 'www.sepjedlifescience.com',
    taxId: 'GST123456789',
    currency: 'INR',
    lowStockThreshold: 50,
    emailNotifications: true,
    smsNotifications: false,
    orderNotifications: true,
    stockAlerts: true
  })

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setSettings({
      ...settings,
      [name]: type === 'checkbox' ? checked : value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Save settings to localStorage
    localStorage.setItem('adminSettings', JSON.stringify(settings))
    alert('Settings saved successfully!')
  }

  return (
    <div className="w-full p-4" style={{ width: '100%', maxWidth: '100%', margin: 0, boxSizing: 'border-box' }}>
      <h1 className="font-poppins text-4xl font-bold text-gray-900 dark:text-white mb-6">
        Settings
      </h1>

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Company Information */}
        <div className="card">
          <h2 className="font-poppins text-2xl font-bold text-gray-900 dark:text-white mb-6">
            Company Information
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                Company Name
              </label>
              <input
                type="text"
                name="companyName"
                value={settings.companyName}
                onChange={handleChange}
                className="input-field"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                <FiMail className="inline mr-2" />
                Email Address
              </label>
              <input
                type="email"
                name="email"
                value={settings.email}
                onChange={handleChange}
                className="input-field"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                <FiPhone className="inline mr-2" />
                Phone Number
              </label>
              <input
                type="tel"
                name="phone"
                value={settings.phone}
                onChange={handleChange}
                className="input-field"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                <FiGlobe className="inline mr-2" />
                Website
              </label>
              <input
                type="text"
                name="website"
                value={settings.website}
                onChange={handleChange}
                className="input-field"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                <FiMapPin className="inline mr-2" />
                Address
              </label>
              <textarea
                name="address"
                value={settings.address}
                onChange={handleChange}
                rows="3"
                className="input-field resize-none"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                Tax ID / GST Number
              </label>
              <input
                type="text"
                name="taxId"
                value={settings.taxId}
                onChange={handleChange}
                className="input-field"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                Currency
              </label>
              <select
                name="currency"
                value={settings.currency}
                onChange={handleChange}
                className="input-field"
              >
                <option value="INR">INR (₹)</option>
                <option value="USD">USD ($)</option>
                <option value="EUR">EUR (€)</option>
              </select>
            </div>
          </div>
        </div>

        {/* Inventory Settings */}
        <div className="card">
          <h2 className="font-poppins text-2xl font-bold text-gray-900 dark:text-white mb-6">
            Inventory Settings
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                Low Stock Threshold
              </label>
              <input
                type="number"
                name="lowStockThreshold"
                value={settings.lowStockThreshold}
                onChange={handleChange}
                min="1"
                className="input-field"
              />
              <p className="text-gray-500 dark:text-gray-400 text-xs mt-1">
                Alert when stock falls below this number
              </p>
            </div>
          </div>
        </div>

        {/* Notification Settings */}
        <div className="card">
          <h2 className="font-poppins text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
            <FiBell />
            Notification Preferences
          </h2>
          <div className="space-y-4">
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                name="emailNotifications"
                checked={settings.emailNotifications}
                onChange={handleChange}
                className="w-5 h-5 rounded border-gray-300 text-luxury-blue focus:ring-luxury-blue"
              />
              <span className="text-gray-700 dark:text-gray-300 font-semibold">Email Notifications</span>
            </label>
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                name="smsNotifications"
                checked={settings.smsNotifications}
                onChange={handleChange}
                className="w-5 h-5 rounded border-gray-300 text-luxury-blue focus:ring-luxury-blue"
              />
              <span className="text-gray-700 dark:text-gray-300 font-semibold">SMS Notifications</span>
            </label>
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                name="orderNotifications"
                checked={settings.orderNotifications}
                onChange={handleChange}
                className="w-5 h-5 rounded border-gray-300 text-luxury-blue focus:ring-luxury-blue"
              />
              <span className="text-gray-700 dark:text-gray-300 font-semibold">New Order Alerts</span>
            </label>
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                name="stockAlerts"
                checked={settings.stockAlerts}
                onChange={handleChange}
                className="w-5 h-5 rounded border-gray-300 text-luxury-blue focus:ring-luxury-blue"
              />
              <span className="text-gray-700 dark:text-gray-300 font-semibold">Low Stock Alerts</span>
            </label>
          </div>
        </div>

        {/* Security Settings */}
        <div className="card">
          <h2 className="font-poppins text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
            <FiLock />
            Security
          </h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                Change Admin Password
              </label>
              <input
                type="password"
                placeholder="Enter new password"
                className="input-field"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                Confirm Password
              </label>
              <input
                type="password"
                placeholder="Confirm new password"
                className="input-field"
              />
            </div>
          </div>
        </div>

        {/* Save Button */}
        <div className="flex justify-end">
          <button type="submit" className="btn-primary flex items-center gap-2 px-8 py-3">
            <FiSave />
            Save Settings
          </button>
        </div>
      </form>
    </div>
  )
}


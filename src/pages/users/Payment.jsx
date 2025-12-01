import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCart } from '../../context/CartContext'
import { FiLock } from 'react-icons/fi'

export default function Payment() {
  const { getCartTotal } = useCart()
  const navigate = useNavigate()
  const totals = getCartTotal()
  const [formData, setFormData] = useState({
    cardNumber: '',
    cardName: '',
    expiry: '',
    cvv: ''
  })

  const handleChange = (e) => {
    let value = e.target.value
    if (e.target.name === 'cardNumber') {
      value = value.replace(/\s/g, '').replace(/(.{4})/g, '$1 ').trim()
      if (value.length <= 19) {
        setFormData({ ...formData, cardNumber: value })
      }
    } else if (e.target.name === 'expiry') {
      value = value.replace(/\D/g, '').replace(/(\d{2})(\d)/, '$1/$2').substring(0, 5)
      setFormData({ ...formData, expiry: value })
    } else if (e.target.name === 'cvv') {
      value = value.replace(/\D/g, '').substring(0, 3)
      setFormData({ ...formData, cvv: value })
    } else {
      setFormData({ ...formData, [e.target.name]: value })
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    alert('Payment processed successfully! (This is a simulation)')
    navigate('/invoice')
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-2xl mx-auto">
        <div className="card">
          <div className="text-center mb-8">
            <h2 className="font-poppins text-3xl font-bold text-gray-900 dark:text-white mb-4">
              Secure Payment
            </h2>
            <div className="inline-flex items-center gap-2 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 px-4 py-2 rounded-lg text-sm font-semibold">
              <FiLock />
              Secure Payment Gateway
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                Card Number
              </label>
              <input
                type="text"
                name="cardNumber"
                value={formData.cardNumber}
                onChange={handleChange}
                placeholder="1234 5678 9012 3456"
                maxLength="19"
                required
                className="input-field"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="md:col-span-2">
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                  Cardholder Name
                </label>
                <input
                  type="text"
                  name="cardName"
                  value={formData.cardName}
                  onChange={handleChange}
                  placeholder="John Doe"
                  required
                  className="input-field"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                  Expiry
                </label>
                <input
                  type="text"
                  name="expiry"
                  value={formData.expiry}
                  onChange={handleChange}
                  placeholder="MM/YY"
                  maxLength="5"
                  required
                  className="input-field"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                  CVV
                </label>
                <input
                  type="text"
                  name="cvv"
                  value={formData.cvv}
                  onChange={handleChange}
                  placeholder="123"
                  maxLength="3"
                  required
                  className="input-field"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                Amount to Pay
              </label>
              <input
                type="text"
                value={`₹${totals.grandTotal.toFixed(2)}`}
                readOnly
                className="w-full px-4 py-3 bg-gray-100 dark:bg-gray-700 border-2 border-gray-300 dark:border-gray-600 rounded-lg font-bold text-xl text-gray-900 dark:text-gray-100 text-center"
              />
            </div>

            <button
              type="submit"
              className="w-full btn-primary py-3 rounded-lg font-bold text-lg"
            >
              Pay Now
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}


import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCart } from '../../context/CartContext'
import { FiMinus, FiPlus, FiTrash2 } from 'react-icons/fi'

const discountCodes = {
  'SAVE10': 10,
  'SAVE20': 20,
  'WELCOME': 15
}

export default function Cart() {
  const { cart, removeFromCart, updateQuantity, getCartTotal, setAppliedDiscount, appliedDiscount } = useCart()
  const [discountCode, setDiscountCode] = useState('')
  const navigate = useNavigate()
  const totals = getCartTotal()

  const handleApplyDiscount = () => {
    const code = discountCode.toUpperCase()
    if (discountCodes[code]) {
      setAppliedDiscount(discountCodes[code])
      alert(`Discount code "${code}" applied! ${discountCodes[code]}% off`)
      setDiscountCode('')
    } else {
      alert('Invalid discount code')
    }
  }

  const handleCheckout = () => {
    if (cart.length === 0) {
      alert('Your cart is empty')
      return
    }
    navigate('/payment')
  }

  if (cart.length === 0) {
    return (
      <div className="container mx-auto px-4 py-12">
        <h1 className="font-poppins text-4xl font-bold text-gray-900 dark:text-white mb-8 text-center">
          Shopping Cart
        </h1>
        <div className="card text-center">
          <p className="text-xl text-gray-600 dark:text-gray-400">Your cart is empty</p>
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="font-poppins text-4xl font-bold text-gray-900 dark:text-white mb-8 text-center">
        Shopping Cart
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-4">
          {cart.map((item) => (
            <div
              key={item.id}
              className="card flex gap-6 items-center"
            >
              <img
                src={item.image}
                alt={item.name}
                className="w-24 h-24 object-cover rounded-lg border border-gray-200 dark:border-slate-600"
              />
              <div className="flex-1">
                <h3 className="font-poppins text-lg font-semibold text-gray-900 dark:text-white mb-2">
                  {item.name}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-3">
                  ₹{item.price} × {item.quantity} = ₹{(item.price * item.quantity).toFixed(2)}
                </p>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-3 bg-gray-100 dark:bg-slate-700 rounded-lg p-2">
                    <button
                      onClick={() => updateQuantity(item.id, -1)}
                      className="w-9 h-9 flex items-center justify-center rounded-lg bg-white dark:bg-slate-600 hover:bg-gray-200 dark:hover:bg-slate-500 text-gray-700 dark:text-gray-300 transition-all font-bold border border-gray-300 dark:border-slate-500"
                    >
                      <FiMinus />
                    </button>
                    <span className="font-semibold w-8 text-center text-gray-900 dark:text-white">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, 1)}
                      className="w-9 h-9 flex items-center justify-center rounded-lg bg-white dark:bg-slate-600 hover:bg-gray-200 dark:hover:bg-slate-500 text-gray-700 dark:text-gray-300 transition-all font-bold border border-gray-300 dark:border-slate-500"
                    >
                      <FiPlus />
                    </button>
                  </div>
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition-all flex items-center gap-2 font-semibold shadow-md"
                  >
                    <FiTrash2 />
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="summary-box sticky top-24">
            <h2 className="font-poppins text-2xl font-bold mb-6">Order Summary</h2>
            
            <div className="space-y-4 mb-6">
              <div className="flex justify-between pb-4 border-b border-white/20">
                <span>Subtotal</span>
                <span>₹{totals.subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between pb-4 border-b border-white/20">
                <span>GST (5%)</span>
                <span>₹{totals.gst.toFixed(2)}</span>
              </div>
              <div className="flex justify-between pb-4 border-b border-white/20">
                <span>Delivery</span>
                <span>₹{totals.delivery.toFixed(2)}</span>
              </div>
              <div className="flex justify-between pb-4 border-b border-white/20">
                <span>Discount</span>
                <span>-₹{totals.discount.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-2xl font-bold pt-4">
                <span>Grand Total</span>
                <span>₹{totals.grandTotal.toFixed(2)}</span>
              </div>
            </div>

            <div className="mb-6">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={discountCode}
                  onChange={(e) => setDiscountCode(e.target.value)}
                  placeholder="Enter discount code"
                  className="input-field flex-1 bg-white/20 dark:bg-white/10 border-white/40 dark:border-white/30 text-white dark:text-gray-100 placeholder-white/80 dark:placeholder-white/60"
                />
                <button
                  onClick={handleApplyDiscount}
                  className="bg-white/20 hover:bg-white/30 text-white px-4 py-3 rounded-lg font-semibold transition-all border border-white/30"
                >
                  Apply
                </button>
              </div>
            </div>

            <button
              onClick={handleCheckout}
              className="w-full bg-white text-luxury-blue py-3 rounded-lg font-bold text-lg hover:bg-gray-100 transition-all shadow-md"
            >
              Proceed to Payment
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}


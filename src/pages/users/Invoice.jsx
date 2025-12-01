import { useCart } from '../../context/CartContext'
import { FiPrinter, FiDownload } from 'react-icons/fi'

export default function Invoice() {
  const { cart, getCartTotal } = useCart()
  const totals = getCartTotal()
  const invoiceDate = new Date().toLocaleDateString('en-IN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })

  const handlePrint = () => {
    window.print()
  }

  const handleDownloadPDF = () => {
    window.print()
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto card" id="invoice-content">
        {/* Invoice Header */}
        <div className="flex justify-between items-start mb-10 pb-8 border-b-2 border-gray-200 dark:border-gray-700">
          <div>
            <h2 className="font-poppins text-3xl font-bold text-gray-900 dark:text-gray-100 mb-2">
              Sepjed Lifescience
            </h2>
            <p className="text-gray-600 dark:text-gray-400">Invoice #INV-2024-001</p>
            <p className="text-gray-600 dark:text-gray-400">Date: {invoiceDate}</p>
          </div>
          <div className="text-right">
            <h3 className="font-semibold text-lg mb-2 text-gray-900 dark:text-gray-100">Bill To:</h3>
            <p className="text-gray-600 dark:text-gray-400">Customer Name</p>
            <p className="text-gray-600 dark:text-gray-400">Address</p>
          </div>
        </div>

        {/* Invoice Table */}
        <table className="w-full mb-8">
          <thead>
            <tr className="bg-luxury-blue text-white">
              <th className="px-6 py-4 text-left rounded-tl-xl font-semibold">Item</th>
              <th className="px-6 py-4 text-center font-semibold">Quantity</th>
              <th className="px-6 py-4 text-right font-semibold">Unit Price</th>
              <th className="px-6 py-4 text-right rounded-tr-xl font-semibold">Total</th>
            </tr>
          </thead>
          <tbody>
            {cart.map((item, index) => (
              <tr
                key={item.id}
                className={`border-b border-gray-200 dark:border-gray-700/50 ${
                  index % 2 === 0 ? 'bg-gray-50 dark:bg-gray-800/30' : ''
                }`}
              >
                <td className="px-6 py-4 font-medium text-gray-900 dark:text-gray-100">{item.name}</td>
                <td className="px-6 py-4 text-center text-gray-700 dark:text-gray-300">{item.quantity}</td>
                <td className="px-6 py-4 text-right text-gray-700 dark:text-gray-300">₹{item.price.toFixed(2)}</td>
                <td className="px-6 py-4 text-right text-gray-900 dark:text-gray-100 font-semibold">₹{(item.price * item.quantity).toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Invoice Totals */}
        <div className="text-right space-y-3 mb-8">
          <div className="flex justify-end gap-20">
            <span className="text-lg text-gray-700 dark:text-gray-300">Subtotal:</span>
            <span className="text-lg font-semibold text-gray-900 dark:text-white">₹{totals.subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-end gap-20">
            <span className="text-lg text-gray-700 dark:text-gray-300">GST (5%):</span>
            <span className="text-lg font-semibold text-gray-900 dark:text-white">₹{totals.gst.toFixed(2)}</span>
          </div>
          <div className="flex justify-end gap-20">
            <span className="text-lg text-gray-700 dark:text-gray-300">Delivery:</span>
            <span className="text-lg font-semibold text-gray-900 dark:text-white">₹{totals.delivery.toFixed(2)}</span>
          </div>
          <div className="flex justify-end gap-20">
            <span className="text-lg text-gray-700 dark:text-gray-300">Discount:</span>
            <span className="text-lg font-semibold text-gray-900 dark:text-white">-₹{totals.discount.toFixed(2)}</span>
          </div>
          <div className="flex justify-end gap-20 pt-6 border-t-2 border-gray-200 dark:border-gray-700">
            <span className="text-2xl font-bold text-luxury-blue dark:text-blue-400">Grand Total:</span>
            <span className="text-2xl font-bold text-luxury-blue dark:text-blue-400">
              ₹{totals.grandTotal.toFixed(2)}
            </span>
          </div>
        </div>

        {/* Invoice Actions */}
        <div className="flex gap-4 print:hidden">
          <button
            onClick={handlePrint}
            className="flex-1 bg-gradient-2 text-white px-6 py-3 rounded-xl font-semibold hover:scale-105 transition-all shadow-medium flex items-center justify-center gap-2"
          >
            <FiPrinter />
            Print Invoice
          </button>
          <button
            onClick={handleDownloadPDF}
            className="flex-1 bg-gradient-2 text-white px-6 py-3 rounded-xl font-semibold hover:scale-105 transition-all shadow-medium flex items-center justify-center gap-2"
          >
            <FiDownload />
            Download PDF
          </button>
        </div>
      </div>

      <style>{`
        @media print {
          nav, footer, .print\\:hidden {
            display: none !important;
          }
          body {
            background: white !important;
          }
          #invoice-content {
            box-shadow: none !important;
            margin: 0 !important;
            padding: 20px !important;
          }
        }
      `}</style>
    </div>
  )
}


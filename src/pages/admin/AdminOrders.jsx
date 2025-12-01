import { useState } from 'react'
import { FiSearch, FiFilter, FiEye, FiDownload } from 'react-icons/fi'

const orders = [
  { id: 'ORD-001', customer: 'John Doe', email: 'john@example.com', phone: '+91 9876543210', products: 3, amount: 1249, status: 'completed', date: '2024-01-15', payment: 'Paid' },
  { id: 'ORD-002', customer: 'Jane Smith', email: 'jane@example.com', phone: '+91 9876543211', products: 2, amount: 848, status: 'pending', date: '2024-01-16', payment: 'Pending' },
  { id: 'ORD-003', customer: 'Bob Johnson', email: 'bob@example.com', phone: '+91 9876543212', products: 5, amount: 2147, status: 'completed', date: '2024-01-17', payment: 'Paid' },
  { id: 'ORD-004', customer: 'Alice Brown', email: 'alice@example.com', phone: '+91 9876543213', products: 1, amount: 299, status: 'cancelled', date: '2024-01-18', payment: 'Refunded' },
  { id: 'ORD-005', customer: 'Charlie Wilson', email: 'charlie@example.com', phone: '+91 9876543214', products: 4, amount: 1846, status: 'pending', date: '2024-01-19', payment: 'Pending' },
  { id: 'ORD-006', customer: 'David Lee', email: 'david@example.com', phone: '+91 9876543215', products: 2, amount: 698, status: 'completed', date: '2024-01-20', payment: 'Paid' },
  { id: 'ORD-007', customer: 'Emma Davis', email: 'emma@example.com', phone: '+91 9876543216', products: 3, amount: 1047, status: 'pending', date: '2024-01-21', payment: 'Pending' },
  { id: 'ORD-008', customer: 'Frank Miller', email: 'frank@example.com', phone: '+91 9876543217', products: 1, amount: 599, status: 'completed', date: '2024-01-22', payment: 'Paid' }
]

export default function AdminOrders() {
  const [filter, setFilter] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')

  const filteredOrders = orders.filter(order => {
    const matchesFilter = filter === 'all' || order.status === filter
    const matchesSearch = order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         order.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         order.email.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesFilter && matchesSearch
  })

  const getStatusBadgeClass = (status) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 dark:bg-green-900/40 text-green-700 dark:text-green-300 border-green-300 dark:border-green-700/50'
      case 'pending':
        return 'bg-yellow-100 dark:bg-yellow-900/40 text-yellow-700 dark:text-yellow-300 border-yellow-300 dark:border-yellow-700/50'
      case 'cancelled':
        return 'bg-red-100 dark:bg-red-900/40 text-red-700 dark:text-red-300 border-red-300 dark:border-red-700/50'
      default:
        return 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 border-gray-300 dark:border-gray-600'
    }
  }

  const totalRevenue = orders.filter(o => o.status === 'completed').reduce((sum, o) => sum + o.amount, 0)
  const pendingOrders = orders.filter(o => o.status === 'pending').length

  return (
    <div className="w-full p-4" style={{ width: '100%', maxWidth: '100%', margin: 0, boxSizing: 'border-box' }}>
      <div className="flex justify-between items-center mb-6">
        <h1 className="font-poppins text-4xl font-bold text-gray-900 dark:text-white">
          Orders Management
        </h1>
        <button className="btn-primary flex items-center gap-2">
          <FiDownload />
          Export Orders
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="card-primary">
          <h3 className="font-poppins text-base font-semibold opacity-90 mb-2">Total Orders</h3>
          <div className="text-3xl font-bold mb-1">{orders.length}</div>
          <div className="text-xs opacity-80">All time</div>
        </div>
        <div className="card-primary">
          <h3 className="font-poppins text-base font-semibold opacity-90 mb-2">Total Revenue</h3>
          <div className="text-3xl font-bold mb-1">₹{totalRevenue.toLocaleString()}</div>
          <div className="text-xs opacity-80">From completed orders</div>
        </div>
        <div className="card-primary">
          <h3 className="font-poppins text-base font-semibold opacity-90 mb-2">Pending Orders</h3>
          <div className="text-3xl font-bold mb-1">{pendingOrders}</div>
          <div className="text-xs opacity-80">Requires attention</div>
        </div>
        <div className="card-primary">
          <h3 className="font-poppins text-base font-semibold opacity-90 mb-2">Avg Order Value</h3>
          <div className="text-3xl font-bold mb-1">₹{Math.round(totalRevenue / orders.filter(o => o.status === 'completed').length)}</div>
          <div className="text-xs opacity-80">Per order</div>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="card mb-4">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 text-lg" />
            <input
              type="text"
              placeholder="Search by Order ID, Customer, or Email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input-field pl-10"
            />
          </div>
          <div className="flex gap-2 flex-wrap">
            <button
              onClick={() => setFilter('all')}
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                filter === 'all'
                  ? 'bg-luxury-blue text-white shadow-md dark:bg-blue-600'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
              }`}
            >
              All
            </button>
            <button
              onClick={() => setFilter('pending')}
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                filter === 'pending'
                  ? 'bg-luxury-blue text-white shadow-md dark:bg-blue-600'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
              }`}
            >
              Pending
            </button>
            <button
              onClick={() => setFilter('completed')}
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                filter === 'completed'
                  ? 'bg-luxury-blue text-white shadow-md dark:bg-blue-600'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
              }`}
            >
              Completed
            </button>
            <button
              onClick={() => setFilter('cancelled')}
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                filter === 'cancelled'
                  ? 'bg-luxury-blue text-white shadow-md dark:bg-blue-600'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
              }`}
            >
              Cancelled
            </button>
          </div>
        </div>
      </div>

      {/* Orders Table */}
      <div className="table-container">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-luxury-blue text-white dark:bg-blue-700">
                <th className="px-6 py-3 text-left rounded-tl-lg font-semibold">Order ID</th>
                <th className="px-6 py-3 text-left font-semibold">Customer</th>
                <th className="px-6 py-3 text-left font-semibold">Contact</th>
                <th className="px-6 py-3 text-center font-semibold">Products</th>
                <th className="px-6 py-3 text-right font-semibold">Amount</th>
                <th className="px-6 py-3 text-center font-semibold">Payment</th>
                <th className="px-6 py-3 text-center font-semibold">Status</th>
                <th className="px-6 py-3 text-right font-semibold">Date</th>
                <th className="px-6 py-3 text-center rounded-tr-lg font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredOrders.map((order, index) => (
                <tr
                  key={order.id}
                  className={`border-b border-gray-200 dark:border-gray-700/50 ${
                    index % 2 === 0 ? 'bg-gray-50 dark:bg-gray-800/30' : ''
                  }`}
                >
                  <td className="px-6 py-4 font-medium text-gray-900 dark:text-gray-100">{order.id}</td>
                  <td className="px-6 py-4">
                    <div className="text-gray-900 dark:text-gray-100 font-semibold">{order.customer}</div>
                    <div className="text-gray-500 dark:text-gray-400 text-sm">{order.email}</div>
                  </td>
                  <td className="px-6 py-4 text-gray-700 dark:text-gray-300">{order.phone}</td>
                  <td className="px-6 py-4 text-center text-gray-700 dark:text-gray-300">{order.products}</td>
                  <td className="px-6 py-4 text-right text-gray-900 dark:text-gray-100 font-semibold">₹{order.amount}</td>
                  <td className="px-6 py-4 text-center">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      order.payment === 'Paid' 
                        ? 'bg-green-100 dark:bg-green-900/40 text-green-700 dark:text-green-300'
                        : order.payment === 'Refunded'
                        ? 'bg-red-100 dark:bg-red-900/40 text-red-700 dark:text-red-300'
                        : 'bg-yellow-100 dark:bg-yellow-900/40 text-yellow-700 dark:text-yellow-300'
                    }`}>
                      {order.payment}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${getStatusBadgeClass(order.status)}`}>
                      {order.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right text-gray-700 dark:text-gray-400">{order.date}</td>
                  <td className="px-6 py-4 text-center">
                    <button className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded-lg text-xs font-semibold transition-all flex items-center gap-1 mx-auto">
                      <FiEye />
                      View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}


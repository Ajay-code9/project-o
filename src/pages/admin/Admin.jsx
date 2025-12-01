import { useState, useEffect } from 'react'

const orders = [
  { id: 'ORD-001', customer: 'John Doe', products: 3, amount: 1249, status: 'completed', date: '2024-01-15' },
  { id: 'ORD-002', customer: 'Jane Smith', products: 2, amount: 848, status: 'pending', date: '2024-01-16' },
  { id: 'ORD-003', customer: 'Bob Johnson', products: 5, amount: 2147, status: 'completed', date: '2024-01-17' },
  { id: 'ORD-004', customer: 'Alice Brown', products: 1, amount: 299, status: 'cancelled', date: '2024-01-18' },
  { id: 'ORD-005', customer: 'Charlie Wilson', products: 4, amount: 1846, status: 'pending', date: '2024-01-19' },
  { id: 'ORD-006', customer: 'David Lee', products: 2, amount: 698, status: 'completed', date: '2024-01-20' },
  { id: 'ORD-007', customer: 'Emma Davis', products: 3, amount: 1047, status: 'pending', date: '2024-01-21' },
  { id: 'ORD-008', customer: 'Frank Miller', products: 1, amount: 599, status: 'completed', date: '2024-01-22' }
]

const salesData = [
  { month: 'Jan', value: 45000 },
  { month: 'Feb', value: 52000 },
  { month: 'Mar', value: 48000 },
  { month: 'Apr', value: 61000 },
  { month: 'May', value: 55000 },
  { month: 'Jun', value: 67000 }
]

export default function Admin() {
  const [filter, setFilter] = useState('all')
  const [activeTab, setActiveTab] = useState('dashboard')
  const [users, setUsers] = useState([])

  useEffect(() => {
    // Load users from localStorage
    const savedUsers = JSON.parse(localStorage.getItem('users') || '[]')
    setUsers(savedUsers)
  }, [])

  const filteredOrders = filter === 'all' 
    ? orders 
    : orders.filter(order => order.status === filter)

  const maxValue = Math.max(...salesData.map(d => d.value))

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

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

  return (
    <div className="w-full p-4" style={{ width: '100%', maxWidth: '100%', margin: 0, boxSizing: 'border-box' }}>
      <h1 className="font-poppins text-4xl font-bold text-gray-900 dark:text-white mb-6">
        Admin Dashboard
      </h1>

        {/* Tabs */}
        <div className="flex gap-3 mb-6 justify-center">
          <button
            onClick={() => setActiveTab('dashboard')}
            className={`px-6 py-2.5 rounded-lg font-semibold transition-all ${
              activeTab === 'dashboard'
                ? 'bg-luxury-blue text-white shadow-md dark:bg-blue-600 dark:shadow-lg dark:shadow-blue-900/40'
                : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 dark:border dark:border-gray-600'
            }`}
          >
            Dashboard
          </button>
          <button
            onClick={() => setActiveTab('users')}
            className={`px-6 py-2.5 rounded-lg font-semibold transition-all ${
              activeTab === 'users'
                ? 'bg-luxury-blue text-white shadow-md dark:bg-blue-600 dark:shadow-lg dark:shadow-blue-900/40'
                : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 dark:border dark:border-gray-600'
            }`}
          >
            Users ({users.length})
          </button>
          <button
            onClick={() => setActiveTab('orders')}
            className={`px-6 py-2.5 rounded-lg font-semibold transition-all ${
              activeTab === 'orders'
                ? 'bg-luxury-blue text-white shadow-md dark:bg-blue-600 dark:shadow-lg dark:shadow-blue-900/40'
                : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 dark:border dark:border-gray-600'
            }`}
          >
            Orders
          </button>
        </div>

        {/* Dashboard Tab */}
        {activeTab === 'dashboard' && (
          <>
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
              <div className="card-primary">
                <h3 className="font-poppins text-base font-semibold opacity-90 mb-2">Total Orders</h3>
                <div className="text-3xl font-bold mb-1">1,234</div>
                <div className="text-xs opacity-80">↑ 12% from last month</div>
              </div>
              <div className="card-primary">
                <h3 className="font-poppins text-base font-semibold opacity-90 mb-2">Revenue</h3>
                <div className="text-3xl font-bold mb-1">₹2,45,678</div>
                <div className="text-xs opacity-80">↑ 8% from last month</div>
              </div>
              <div className="card-primary">
                <h3 className="font-poppins text-base font-semibold opacity-90 mb-2">Products</h3>
                <div className="text-3xl font-bold mb-1">156</div>
                <div className="text-xs opacity-80">↑ 5 new this month</div>
              </div>
              <div className="card-primary">
                <h3 className="font-poppins text-base font-semibold opacity-90 mb-2">Registered Users</h3>
                <div className="text-3xl font-bold mb-1">{users.length}</div>
                <div className="text-xs opacity-80">Total registered users</div>
              </div>
            </div>

            {/* Sales Chart */}
            <div className="card mb-6">
              <h2 className="font-poppins text-2xl font-bold text-gray-900 dark:text-white mb-6">
                Sales Overview
              </h2>
              <div className="flex items-end gap-4 h-64 mt-6">
                {salesData.map((data, index) => {
                  const height = (data.value / maxValue) * 100
                  return (
                    <div key={index} className="flex-1 flex flex-col items-center group">
                      <div
                        className="w-full bg-gradient-2 rounded-t-lg transition-all duration-300 hover:opacity-80 cursor-pointer group-hover:scale-y-105"
                        style={{ height: `${height}%` }}
                        title={`₹${data.value.toLocaleString()}`}
                      ></div>
                      <div className="mt-2 text-xs font-semibold text-gray-700 dark:text-gray-300">
                        {data.month}
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </>
        )}

        {/* Users Tab */}
        {activeTab === 'users' && (
          <div className="table-container p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="font-poppins text-2xl font-bold text-gray-900 dark:text-white">
                Registered Users
              </h2>
              <div className="bg-luxury-blue text-white px-4 py-2 rounded-lg font-semibold">
                Total: {users.length} Users
              </div>
            </div>

            {users.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-gray-500 dark:text-gray-400 text-lg">No users registered yet</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-luxury-blue text-white">
                      <th className="px-6 py-3 text-left rounded-tl-lg font-semibold">ID</th>
                      <th className="px-6 py-3 text-left font-semibold">Name</th>
                      <th className="px-6 py-3 text-left font-semibold">Email</th>
                      <th className="px-6 py-3 text-left font-semibold">Phone</th>
                      <th className="px-6 py-3 text-left font-semibold">Signup Date</th>
                      <th className="px-6 py-3 text-center font-semibold">Status</th>
                      <th className="px-6 py-3 text-center rounded-tr-lg font-semibold">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map((user, index) => (
                      <tr
                        key={user.id || index}
                        className={`border-b border-gray-200 dark:border-gray-700/50 ${
                          index % 2 === 0 ? 'bg-gray-50 dark:bg-gray-800/30' : ''
                        }`}
                      >
                        <td className="px-6 py-4 font-medium text-gray-900 dark:text-gray-100">#{user.id?.substring(0, 8) || index + 1}</td>
                        <td className="px-6 py-4 text-gray-900 dark:text-gray-100 font-semibold">{user.name}</td>
                        <td className="px-6 py-4 text-gray-700 dark:text-gray-300">{user.email}</td>
                        <td className="px-6 py-4 text-gray-700 dark:text-gray-300">{user.phone || 'N/A'}</td>
                        <td className="px-6 py-4 text-gray-700 dark:text-gray-400">{formatDate(user.signupDate || new Date().toISOString())}</td>
                        <td className="px-6 py-4 text-center">
                          <span className="px-3 py-1 rounded-full text-xs font-semibold bg-green-100 dark:bg-green-900/40 text-green-700 dark:text-green-300 border border-green-300 dark:border-green-700/50">
                            {user.status || 'active'}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-center">
                          <button
                            className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-lg text-xs font-semibold transition-all shadow-sm"
                            onClick={() => {
                              const updatedUsers = users.filter(u => u.id !== user.id)
                              setUsers(updatedUsers)
                              localStorage.setItem('users', JSON.stringify(updatedUsers))
                            }}
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* Orders Tab */}
        {activeTab === 'orders' && (
          <div className="table-container p-6">
            <h2 className="font-poppins text-2xl font-bold text-gray-900 dark:text-white mb-6">
              Recent Orders
            </h2>

            {/* Filters */}
            <div className="flex gap-2 mb-6 flex-wrap">
              <button
                onClick={() => setFilter('all')}
                className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                  filter === 'all'
                    ? 'bg-luxury-blue text-white shadow-md dark:bg-blue-600 dark:shadow-lg dark:shadow-blue-900/40'
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 dark:border dark:border-gray-600'
                }`}
              >
                All
              </button>
              <button
                onClick={() => setFilter('pending')}
                className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                  filter === 'pending'
                    ? 'bg-luxury-blue text-white shadow-md dark:bg-blue-600 dark:shadow-lg dark:shadow-blue-900/40'
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 dark:border dark:border-gray-600'
                }`}
              >
                Pending
              </button>
              <button
                onClick={() => setFilter('completed')}
                className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                  filter === 'completed'
                    ? 'bg-luxury-blue text-white shadow-md dark:bg-blue-600 dark:shadow-lg dark:shadow-blue-900/40'
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 dark:border dark:border-gray-600'
                }`}
              >
                Completed
              </button>
              <button
                onClick={() => setFilter('cancelled')}
                className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                  filter === 'cancelled'
                    ? 'bg-luxury-blue text-white shadow-md dark:bg-blue-600 dark:shadow-lg dark:shadow-blue-900/40'
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 dark:border dark:border-gray-600'
                }`}
              >
                Cancelled
              </button>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-luxury-blue text-white">
                    <th className="px-6 py-3 text-left rounded-tl-lg font-semibold">Order ID</th>
                    <th className="px-6 py-3 text-left font-semibold">Customer</th>
                    <th className="px-6 py-3 text-center font-semibold">Products</th>
                    <th className="px-6 py-3 text-right font-semibold">Amount</th>
                    <th className="px-6 py-3 text-center font-semibold">Status</th>
                    <th className="px-6 py-3 text-right rounded-tr-lg font-semibold">Date</th>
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
                      <td className="px-6 py-4 text-gray-700 dark:text-gray-300">{order.customer}</td>
                      <td className="px-6 py-4 text-center text-gray-700 dark:text-gray-300">{order.products}</td>
                      <td className="px-6 py-4 text-right text-gray-900 dark:text-gray-100 font-semibold">₹{order.amount}</td>
                      <td className="px-6 py-4 text-center">
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${getStatusBadgeClass(order.status)}`}>
                          {order.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right text-gray-700 dark:text-gray-400">{order.date}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
    </div>
  )
}


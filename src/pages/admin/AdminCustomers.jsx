import { useState, useEffect } from 'react'
import { FiSearch, FiMail, FiPhone, FiUser, FiTrash2, FiEdit } from 'react-icons/fi'

export default function AdminCustomers() {
  const [users, setUsers] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    const savedUsers = JSON.parse(localStorage.getItem('users') || '[]')
    setUsers(savedUsers)
  }, [])

  const filteredUsers = users.filter(user => {
    const matchesSearch = user.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.phone?.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesFilter = filter === 'all' || user.status === filter
    return matchesSearch && matchesFilter
  })

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    })
  }

  const handleDelete = (userId) => {
    if (window.confirm('Are you sure you want to delete this customer?')) {
      const updatedUsers = users.filter(u => u.id !== userId)
      setUsers(updatedUsers)
      localStorage.setItem('users', JSON.stringify(updatedUsers))
    }
  }

  const totalCustomers = users.length
  const activeCustomers = users.filter(u => u.status === 'active').length

  return (
    <div className="w-full p-4" style={{ width: '100%', maxWidth: '100%', margin: 0, boxSizing: 'border-box' }}>
      <div className="flex justify-between items-center mb-6">
        <h1 className="font-poppins text-4xl font-bold text-gray-900 dark:text-white">
          Customers Management
        </h1>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="card-primary">
          <h3 className="font-poppins text-base font-semibold opacity-90 mb-2">Total Customers</h3>
          <div className="text-3xl font-bold mb-1">{totalCustomers}</div>
          <div className="text-xs opacity-80">Registered users</div>
        </div>
        <div className="card-primary">
          <h3 className="font-poppins text-base font-semibold opacity-90 mb-2">Active Customers</h3>
          <div className="text-3xl font-bold mb-1">{activeCustomers}</div>
          <div className="text-xs opacity-80">Currently active</div>
        </div>
        <div className="card-primary">
          <h3 className="font-poppins text-base font-semibold opacity-90 mb-2">New This Month</h3>
          <div className="text-3xl font-bold mb-1">
            {users.filter(u => {
              const signupDate = new Date(u.signupDate || new Date())
              const now = new Date()
              return signupDate.getMonth() === now.getMonth() && signupDate.getFullYear() === now.getFullYear()
            }).length}
          </div>
          <div className="text-xs opacity-80">New registrations</div>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="card mb-4">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 text-lg" />
            <input
              type="text"
              placeholder="Search by name, email, or phone..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input-field pl-10"
            />
          </div>
          <div className="flex gap-2">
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
              onClick={() => setFilter('active')}
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                filter === 'active'
                  ? 'bg-luxury-blue text-white shadow-md dark:bg-blue-600'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
              }`}
            >
              Active
            </button>
          </div>
        </div>
      </div>

      {/* Customers Table */}
      <div className="table-container">
        {filteredUsers.length === 0 ? (
          <div className="text-center py-12">
            <FiUser className="text-6xl mx-auto mb-4 text-gray-400 dark:text-gray-500" />
            <p className="text-gray-500 dark:text-gray-400 text-lg">No customers found</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-luxury-blue text-white dark:bg-blue-700">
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
                {filteredUsers.map((user, index) => (
                  <tr
                    key={user.id || index}
                    className={`border-b border-gray-200 dark:border-gray-700/50 ${
                      index % 2 === 0 ? 'bg-gray-50 dark:bg-gray-800/30' : ''
                    }`}
                  >
                    <td className="px-6 py-4 font-medium text-gray-900 dark:text-gray-100">
                      #{user.id?.substring(0, 8) || index + 1}
                    </td>
                    <td className="px-6 py-4 text-gray-900 dark:text-gray-100 font-semibold">{user.name}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2 text-gray-700 dark:text-gray-300">
                        <FiMail className="text-sm" />
                        {user.email}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2 text-gray-700 dark:text-gray-300">
                        <FiPhone className="text-sm" />
                        {user.phone || 'N/A'}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-gray-700 dark:text-gray-400">
                      {formatDate(user.signupDate || new Date().toISOString())}
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className="px-3 py-1 rounded-full text-xs font-semibold bg-green-100 dark:bg-green-900/40 text-green-700 dark:text-green-300 border border-green-300 dark:border-green-700/50">
                        {user.status || 'active'}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <div className="flex items-center justify-center gap-2">
                        <button className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded-lg text-xs font-semibold transition-all">
                          <FiEdit />
                        </button>
                        <button
                          onClick={() => handleDelete(user.id)}
                          className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-lg text-xs font-semibold transition-all"
                        >
                          <FiTrash2 />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}


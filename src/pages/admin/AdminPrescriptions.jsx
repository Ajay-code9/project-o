import { useState } from 'react'
import { FiSearch, FiFileText, FiDownload, FiEye, FiCheck, FiX } from 'react-icons/fi'

const prescriptions = [
  { id: 'PRES-001', customer: 'John Doe', email: 'john@example.com', phone: '+91 9876543210', status: 'pending', uploadedDate: '2024-01-15', notes: 'Prescription for diabetes medication' },
  { id: 'PRES-002', customer: 'Jane Smith', email: 'jane@example.com', phone: '+91 9876543211', status: 'approved', uploadedDate: '2024-01-14', notes: 'Blood pressure medication' },
  { id: 'PRES-003', customer: 'Bob Johnson', email: 'bob@example.com', phone: '+91 9876543212', status: 'rejected', uploadedDate: '2024-01-13', notes: 'Invalid prescription format' },
  { id: 'PRES-004', customer: 'Alice Brown', email: 'alice@example.com', phone: '+91 9876543213', status: 'pending', uploadedDate: '2024-01-16', notes: 'Cardiac medication' },
  { id: 'PRES-005', customer: 'Charlie Wilson', email: 'charlie@example.com', phone: '+91 9876543214', status: 'approved', uploadedDate: '2024-01-12', notes: 'Vitamin supplements' }
]

export default function AdminPrescriptions() {
  const [searchTerm, setSearchTerm] = useState('')
  const [filter, setFilter] = useState('all')

  const filteredPrescriptions = prescriptions.filter(pres => {
    const matchesSearch = pres.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         pres.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         pres.email.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesFilter = filter === 'all' || pres.status === filter
    return matchesSearch && matchesFilter
  })

  const getStatusBadgeClass = (status) => {
    switch (status) {
      case 'approved':
        return 'bg-green-100 dark:bg-green-900/40 text-green-700 dark:text-green-300 border-green-300 dark:border-green-700/50'
      case 'pending':
        return 'bg-yellow-100 dark:bg-yellow-900/40 text-yellow-700 dark:text-yellow-300 border-yellow-300 dark:border-yellow-700/50'
      case 'rejected':
        return 'bg-red-100 dark:bg-red-900/40 text-red-700 dark:text-red-300 border-red-300 dark:border-red-700/50'
      default:
        return 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 border-gray-300 dark:border-gray-600'
    }
  }

  const pendingCount = prescriptions.filter(p => p.status === 'pending').length
  const approvedCount = prescriptions.filter(p => p.status === 'approved').length

  return (
    <div className="w-full p-4" style={{ width: '100%', maxWidth: '100%', margin: 0, boxSizing: 'border-box' }}>
      <div className="flex justify-between items-center mb-6">
        <h1 className="font-poppins text-4xl font-bold text-gray-900 dark:text-white">
          Prescriptions Management
        </h1>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="card-primary">
          <h3 className="font-poppins text-base font-semibold opacity-90 mb-2">Total Prescriptions</h3>
          <div className="text-3xl font-bold mb-1">{prescriptions.length}</div>
          <div className="text-xs opacity-80">All time</div>
        </div>
        <div className="card-primary">
          <h3 className="font-poppins text-base font-semibold opacity-90 mb-2">Pending Review</h3>
          <div className="text-3xl font-bold mb-1 text-yellow-300">{pendingCount}</div>
          <div className="text-xs opacity-80">Requires attention</div>
        </div>
        <div className="card-primary">
          <h3 className="font-poppins text-base font-semibold opacity-90 mb-2">Approved</h3>
          <div className="text-3xl font-bold mb-1 text-green-300">{approvedCount}</div>
          <div className="text-xs opacity-80">Verified prescriptions</div>
        </div>
        <div className="card-primary">
          <h3 className="font-poppins text-base font-semibold opacity-90 mb-2">Rejection Rate</h3>
          <div className="text-3xl font-bold mb-1">
            {Math.round((prescriptions.filter(p => p.status === 'rejected').length / prescriptions.length) * 100) || 0}%
          </div>
          <div className="text-xs opacity-80">Of total</div>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="card mb-4">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 text-lg" />
            <input
              type="text"
              placeholder="Search by ID, customer, or email..."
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
              onClick={() => setFilter('approved')}
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                filter === 'approved'
                  ? 'bg-luxury-blue text-white shadow-md dark:bg-blue-600'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
              }`}
            >
              Approved
            </button>
            <button
              onClick={() => setFilter('rejected')}
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                filter === 'rejected'
                  ? 'bg-luxury-blue text-white shadow-md dark:bg-blue-600'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
              }`}
            >
              Rejected
            </button>
          </div>
        </div>
      </div>

      {/* Prescriptions Table */}
      <div className="table-container">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-luxury-blue text-white dark:bg-blue-700">
                <th className="px-6 py-3 text-left rounded-tl-lg font-semibold">Prescription ID</th>
                <th className="px-6 py-3 text-left font-semibold">Customer</th>
                <th className="px-6 py-3 text-left font-semibold">Contact</th>
                <th className="px-6 py-3 text-left font-semibold">Notes</th>
                <th className="px-6 py-3 text-center font-semibold">Status</th>
                <th className="px-6 py-3 text-right font-semibold">Uploaded Date</th>
                <th className="px-6 py-3 text-center rounded-tr-lg font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredPrescriptions.map((pres, index) => (
                <tr
                  key={pres.id}
                  className={`border-b border-gray-200 dark:border-gray-700/50 ${
                    index % 2 === 0 ? 'bg-gray-50 dark:bg-gray-800/30' : ''
                  }`}
                >
                  <td className="px-6 py-4 font-medium text-gray-900 dark:text-gray-100">{pres.id}</td>
                  <td className="px-6 py-4">
                    <div className="text-gray-900 dark:text-gray-100 font-semibold">{pres.customer}</div>
                    <div className="text-gray-500 dark:text-gray-400 text-sm">{pres.email}</div>
                  </td>
                  <td className="px-6 py-4 text-gray-700 dark:text-gray-300">{pres.phone}</td>
                  <td className="px-6 py-4 text-gray-700 dark:text-gray-300">{pres.notes}</td>
                  <td className="px-6 py-4 text-center">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${getStatusBadgeClass(pres.status)}`}>
                      {pres.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right text-gray-700 dark:text-gray-400">{pres.uploadedDate}</td>
                  <td className="px-6 py-4 text-center">
                    <div className="flex items-center justify-center gap-2">
                      <button className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded-lg text-xs font-semibold transition-all flex items-center gap-1">
                        <FiEye />
                        View
                      </button>
                      {pres.status === 'pending' && (
                        <>
                          <button className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded-lg text-xs font-semibold transition-all">
                            <FiCheck />
                          </button>
                          <button className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-lg text-xs font-semibold transition-all">
                            <FiX />
                          </button>
                        </>
                      )}
                    </div>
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


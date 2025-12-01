import { useState, useEffect } from 'react'
import { FiSearch, FiMail, FiTrash2, FiEye, FiCheckCircle, FiClock, FiMessageSquare, FiX } from 'react-icons/fi'
import { enquiriesAPI } from '../../services/api'

export default function AdminEnquiries() {
  const [enquiries, setEnquiries] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [filter, setFilter] = useState('all')
  const [selectedEnquiry, setSelectedEnquiry] = useState(null)
  const [emailSubject, setEmailSubject] = useState('')
  const [emailBody, setEmailBody] = useState('')

  useEffect(() => {
    // Check URL params for initial filter
    const urlParams = new URLSearchParams(window.location.search)
    const urlFilter = urlParams.get('filter')
    if (urlFilter && urlFilter !== filter) {
      setFilter(urlFilter)
    }
    loadEnquiries()
  }, [filter, searchTerm])

  const loadEnquiries = async () => {
    try {
      setLoading(true)
      const params = {}
      if (filter !== 'all') params.status = filter
      if (searchTerm) params.search = searchTerm
      
      const data = await enquiriesAPI.getAll(params)
      setEnquiries(data)
    } catch (error) {
      console.error('Error loading enquiries:', error)
      alert('Failed to load enquiries: ' + error.message)
    } finally {
      setLoading(false)
    }
  }

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A'
    const date = new Date(dateString)
    return date.toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  const getStatusBadge = (status) => {
    const badges = {
      new: 'bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 border-blue-300 dark:border-blue-700',
      read: 'bg-yellow-100 dark:bg-yellow-900/40 text-yellow-700 dark:text-yellow-300 border-yellow-300 dark:border-yellow-700',
      replied: 'bg-green-100 dark:bg-green-900/40 text-green-700 dark:text-green-300 border-green-300 dark:border-green-700',
      resolved: 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 border-gray-300 dark:border-gray-600'
    }
    return badges[status] || badges.new
  }

  const handleStatusUpdate = async (id, newStatus) => {
    try {
      await enquiriesAPI.updateStatus(id, newStatus)
      loadEnquiries()
      alert('✅ Status updated successfully!')
    } catch (error) {
      console.error('Error updating status:', error)
      alert('Failed to update status: ' + error.message)
    }
  }

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this enquiry?')) {
      try {
        await enquiriesAPI.delete(id)
        loadEnquiries()
        alert('✅ Enquiry deleted successfully!')
      } catch (error) {
        console.error('Error deleting enquiry:', error)
        alert('Failed to delete enquiry: ' + error.message)
      }
    }
  }

  const handleSendEmail = (enquiry) => {
    setSelectedEnquiry(enquiry)
    setEmailSubject(`Re: ${enquiry.subject}`)
    setEmailBody(`Dear ${enquiry.name},\n\nThank you for contacting us regarding: ${enquiry.subject}\n\n`)
  }

  const openEmailClient = () => {
    if (!selectedEnquiry) return
    
    const subject = encodeURIComponent(emailSubject)
    const body = encodeURIComponent(emailBody)
    const mailtoLink = `mailto:${selectedEnquiry.email}?subject=${subject}&body=${body}`
    
    window.location.href = mailtoLink
    
    // Mark as replied after opening email
    if (selectedEnquiry.status !== 'replied') {
      handleStatusUpdate(selectedEnquiry._id || selectedEnquiry.id, 'replied')
    }
    
    // Close modal
    setSelectedEnquiry(null)
  }

  const newEnquiries = enquiries.filter(e => e.status === 'new').length
  const totalEnquiries = enquiries.length

  return (
    <div className="w-full p-4" style={{ width: '100%', maxWidth: '100%', margin: 0, boxSizing: 'border-box' }}>
      <h1 className="font-poppins text-4xl font-bold text-gray-900 dark:text-white mb-6">
        Enquiries Management
      </h1>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="card-primary">
          <h3 className="font-poppins text-base font-semibold opacity-90 mb-2">Total Enquiries</h3>
          <div className="text-3xl font-bold mb-1">{totalEnquiries}</div>
          <div className="text-xs opacity-80">All time</div>
        </div>
        <div className="card-primary">
          <h3 className="font-poppins text-base font-semibold opacity-90 mb-2">New Enquiries</h3>
          <div className="text-3xl font-bold mb-1 text-yellow-300">{newEnquiries}</div>
          <div className="text-xs opacity-80">Requires attention</div>
        </div>
        <div className="card-primary">
          <h3 className="font-poppins text-base font-semibold opacity-90 mb-2">Replied</h3>
          <div className="text-3xl font-bold mb-1">
            {enquiries.filter(e => e.status === 'replied').length}
          </div>
          <div className="text-xs opacity-80">Responded</div>
        </div>
        <div className="card-primary">
          <h3 className="font-poppins text-base font-semibold opacity-90 mb-2">Resolved</h3>
          <div className="text-3xl font-bold mb-1">
            {enquiries.filter(e => e.status === 'resolved').length}
          </div>
          <div className="text-xs opacity-80">Completed</div>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="card mb-4">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 text-lg" />
            <input
              type="text"
              placeholder="Search by name, email, phone, or subject..."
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
              onClick={() => setFilter('new')}
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                filter === 'new'
                  ? 'bg-luxury-blue text-white shadow-md dark:bg-blue-600'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
              }`}
            >
              New
            </button>
            <button
              onClick={() => setFilter('read')}
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                filter === 'read'
                  ? 'bg-luxury-blue text-white shadow-md dark:bg-blue-600'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
              }`}
            >
              Read
            </button>
            <button
              onClick={() => setFilter('replied')}
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                filter === 'replied'
                  ? 'bg-luxury-blue text-white shadow-md dark:bg-blue-600'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
              }`}
            >
              Replied
            </button>
            <button
              onClick={() => setFilter('resolved')}
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                filter === 'resolved'
                  ? 'bg-luxury-blue text-white shadow-md dark:bg-blue-600'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
              }`}
            >
              Resolved
            </button>
          </div>
        </div>
      </div>

      {/* Enquiries Table */}
      <div className="table-container">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-luxury-blue text-white dark:bg-blue-700">
                <th className="px-6 py-3 text-left rounded-tl-lg font-semibold">Name</th>
                <th className="px-6 py-3 text-left font-semibold">Email</th>
                <th className="px-6 py-3 text-left font-semibold">Phone</th>
                <th className="px-6 py-3 text-left font-semibold">Subject</th>
                <th className="px-6 py-3 text-left font-semibold">Date</th>
                <th className="px-6 py-3 text-center font-semibold">Status</th>
                <th className="px-6 py-3 text-center rounded-tr-lg font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="7" className="px-6 py-12 text-center text-gray-500 dark:text-gray-400">
                    Loading enquiries...
                  </td>
                </tr>
              ) : enquiries.length === 0 ? (
                <tr>
                  <td colSpan="7" className="px-6 py-12 text-center text-gray-500 dark:text-gray-400">
                    No enquiries found
                  </td>
                </tr>
              ) : (
                enquiries.map((enquiry, index) => {
                  const enquiryId = enquiry._id || enquiry.id
                  return (
                    <tr
                      key={enquiryId}
                      className={`border-b border-gray-200 dark:border-gray-700/50 ${
                        index % 2 === 0 ? 'bg-gray-50 dark:bg-gray-800/30' : ''
                      } ${enquiry.status === 'new' ? 'bg-blue-50 dark:bg-blue-900/20' : ''}`}
                    >
                      <td className="px-6 py-4 font-semibold text-gray-900 dark:text-gray-100">
                        {enquiry.name}
                      </td>
                      <td className="px-6 py-4 text-gray-700 dark:text-gray-300">
                        <a href={`mailto:${enquiry.email}`} className="hover:text-luxury-blue dark:hover:text-blue-400">
                          {enquiry.email}
                        </a>
                      </td>
                      <td className="px-6 py-4 text-gray-700 dark:text-gray-300">
                        <a href={`tel:${enquiry.phone}`} className="hover:text-luxury-blue dark:hover:text-blue-400">
                          {enquiry.phone}
                        </a>
                      </td>
                      <td className="px-6 py-4 text-gray-700 dark:text-gray-300">
                        <div className="max-w-xs truncate" title={enquiry.subject}>
                          {enquiry.subject}
                        </div>
                      </td>
                      <td className="px-6 py-4 text-gray-700 dark:text-gray-300 text-sm">
                        {formatDate(enquiry.createdAt)}
                      </td>
                      <td className="px-6 py-4 text-center">
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${getStatusBadge(enquiry.status)}`}>
                          {enquiry.status.charAt(0).toUpperCase() + enquiry.status.slice(1)}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <div className="flex items-center justify-center gap-2">
                          <button
                            onClick={() => {
                              const message = `Name: ${enquiry.name}\nEmail: ${enquiry.email}\nPhone: ${enquiry.phone}\nSubject: ${enquiry.subject}\n\nMessage:\n${enquiry.message}`
                              alert(message)
                              if (enquiry.status === 'new') {
                                handleStatusUpdate(enquiryId, 'read')
                              }
                            }}
                            className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded-lg text-xs font-semibold transition-all flex items-center gap-1"
                            title="View Details"
                          >
                            <FiEye />
                            View
                          </button>
                          <button
                            onClick={() => handleSendEmail(enquiry)}
                            className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded-lg text-xs font-semibold transition-all flex items-center gap-1"
                            title="Send Email"
                          >
                            <FiMail />
                            Email
                          </button>
                          <button
                            onClick={() => handleStatusUpdate(enquiryId, 'resolved')}
                            className="bg-purple-500 hover:bg-purple-600 text-white px-3 py-1 rounded-lg text-xs font-semibold transition-all flex items-center gap-1"
                            title="Mark as Resolved"
                          >
                            <FiCheckCircle />
                          </button>
                          <button
                            onClick={() => handleDelete(enquiryId)}
                            className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-lg text-xs font-semibold transition-all flex items-center gap-1"
                            title="Delete"
                          >
                            <FiTrash2 />
                          </button>
                        </div>
                      </td>
                    </tr>
                  )
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Email Modal */}
      {selectedEnquiry && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200 dark:border-gray-700">
              <div className="flex justify-between items-center">
                <h2 className="font-poppins text-2xl font-bold text-gray-900 dark:text-white">
                  Send Email to {selectedEnquiry.name}
                </h2>
                <button
                  onClick={() => setSelectedEnquiry(null)}
                  className="text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200"
                >
                  <FiX className="text-xl" />
                </button>
              </div>
            </div>
            
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-semibold mb-2 text-gray-700 dark:text-gray-300">
                  To:
                </label>
                <input
                  type="email"
                  value={selectedEnquiry.email}
                  disabled
                  className="input-field bg-gray-100 dark:bg-gray-700"
                />
              </div>
              
              <div>
                <label className="block text-sm font-semibold mb-2 text-gray-700 dark:text-gray-300">
                  Subject:
                </label>
                <input
                  type="text"
                  value={emailSubject}
                  onChange={(e) => setEmailSubject(e.target.value)}
                  className="input-field"
                  placeholder="Email subject"
                />
              </div>
              
              <div>
                <label className="block text-sm font-semibold mb-2 text-gray-700 dark:text-gray-300">
                  Message:
                </label>
                <textarea
                  value={emailBody}
                  onChange={(e) => setEmailBody(e.target.value)}
                  rows="8"
                  className="input-field resize-none"
                  placeholder="Your message here..."
                />
              </div>
              
              <div className="bg-gray-50 dark:bg-gray-700/50 p-4 rounded-lg">
                <p className="text-xs text-gray-600 dark:text-gray-400 mb-2 font-semibold">Original Enquiry:</p>
                <p className="text-sm text-gray-700 dark:text-gray-300 whitespace-pre-wrap">
                  {selectedEnquiry.message}
                </p>
              </div>
            </div>
            
            <div className="p-6 border-t border-gray-200 dark:border-gray-700 flex gap-3">
              <button
                onClick={openEmailClient}
                className="flex-1 btn-primary py-3 rounded-lg font-semibold flex items-center justify-center gap-2"
              >
                <FiMail />
                Open Email Client
              </button>
              <button
                onClick={() => setSelectedEnquiry(null)}
                className="btn-secondary py-3 px-6 rounded-lg font-semibold"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}


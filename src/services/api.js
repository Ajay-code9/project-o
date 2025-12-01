// API Service Layer - Replace localStorage with API calls

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

// Helper function for API calls
async function apiCall(endpoint, options = {}) {
  const token = localStorage.getItem('token')
  
  const config = {
    headers: {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` })
    },
    ...options
  }

  if (options.body && typeof options.body === 'object') {
    config.body = JSON.stringify(options.body)
  }

  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, config)
    const data = await response.json()
    
    if (!response.ok) {
      throw new Error(data.error || 'API request failed')
    }
    
    return data
  } catch (error) {
    console.error('API Error:', error)
    throw error
  }
}

// Products API
export const productsAPI = {
  getAll: () => apiCall('/products'),
  getById: (id) => apiCall(`/products/${id}`),
  create: (product) => apiCall('/products', { method: 'POST', body: product }),
  update: (id, product) => apiCall(`/products/${id}`, { method: 'PUT', body: product }),
  delete: (id) => apiCall(`/products/${id}`, { method: 'DELETE' })
}

// Users API
export const usersAPI = {
  register: (userData) => apiCall('/users/register', { method: 'POST', body: userData }),
  login: (credentials) => apiCall('/users/login', { method: 'POST', body: credentials }),
  getAll: () => apiCall('/users'),
  getById: (id) => apiCall(`/users/${id}`)
}

// Orders API
export const ordersAPI = {
  getAll: (params) => {
    const query = new URLSearchParams(params).toString()
    return apiCall(`/orders${query ? `?${query}` : ''}`)
  },
  getById: (id) => apiCall(`/orders/${id}`),
  create: (order) => apiCall('/orders', { method: 'POST', body: order }),
  updateStatus: (id, status) => apiCall(`/orders/${id}/status`, { method: 'PUT', body: { status } }),
  delete: (id) => apiCall(`/orders/${id}`, { method: 'DELETE' })
}

// Categories API
export const categoriesAPI = {
  getAll: () => apiCall('/categories'),
  getById: (id) => apiCall(`/categories/${id}`),
  create: (category) => apiCall('/categories', { method: 'POST', body: category }),
  update: (id, category) => apiCall(`/categories/${id}`, { method: 'PUT', body: category }),
  delete: (id) => apiCall(`/categories/${id}`, { method: 'DELETE' })
}

// Prescriptions API
export const prescriptionsAPI = {
  getAll: (params) => {
    const query = new URLSearchParams(params).toString()
    return apiCall(`/prescriptions${query ? `?${query}` : ''}`)
  },
  getById: (id) => apiCall(`/prescriptions/${id}`),
  upload: (prescription) => apiCall('/prescriptions', { method: 'POST', body: prescription }),
  updateStatus: (id, status, notes, reviewedBy) => apiCall(`/prescriptions/${id}/status`, { 
    method: 'PUT', 
    body: { status, notes, reviewedBy } 
  }),
  delete: (id) => apiCall(`/prescriptions/${id}`, { method: 'DELETE' })
}

// Inventory API
export const inventoryAPI = {
  getStatus: (lowStock) => apiCall(`/inventory${lowStock ? '?lowStock=true' : ''}`),
  updateStock: (id, stock, minStock) => apiCall(`/inventory/${id}/stock`, { 
    method: 'PUT', 
    body: { stock, minStock } 
  })
}

// Admin API
export const adminAPI = {
  getDashboard: () => apiCall('/admin/dashboard'),
  getSalesReport: (startDate, endDate) => {
    const params = new URLSearchParams()
    if (startDate) params.append('startDate', startDate)
    if (endDate) params.append('endDate', endDate)
    return apiCall(`/admin/reports/sales?${params.toString()}`)
  }
}

// Enquiries API
export const enquiriesAPI = {
  getAll: (params) => {
    const query = new URLSearchParams(params).toString()
    return apiCall(`/enquiries${query ? `?${query}` : ''}`)
  },
  getById: (id) => apiCall(`/enquiries/${id}`),
  create: (enquiry) => apiCall('/enquiries', { method: 'POST', body: enquiry }),
  updateStatus: (id, status, notes) => apiCall(`/enquiries/${id}/status`, { 
    method: 'PUT', 
    body: { status, notes } 
  }),
  delete: (id) => apiCall(`/enquiries/${id}`, { method: 'DELETE' })
}


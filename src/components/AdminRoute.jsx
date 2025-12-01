import { Navigate } from 'react-router-dom'
import { useEffect } from 'react'

export default function AdminRoute({ children }) {
  useEffect(() => {
    const isAuthenticated = localStorage.getItem('adminAuthenticated') === 'true'
    if (!isAuthenticated) {
      console.log('❌ Not authenticated, redirecting to login')
    } else {
      console.log('✅ Admin authenticated')
    }
  }, [])
  
  const isAuthenticated = localStorage.getItem('adminAuthenticated') === 'true'
  
  if (!isAuthenticated) {
    return <Navigate to="/admin/login" replace />
  }
  
  return children
}


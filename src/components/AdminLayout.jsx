import { Outlet } from 'react-router-dom'
import AdminSidebar from './AdminSidebar'

export default function AdminLayout() {
  return (
    <div 
      className="min-h-screen bg-gray-50 dark:bg-gray-900" 
      style={{ 
        width: '100%', 
        margin: 0, 
        padding: 0,
        display: 'flex'
      }}
    >
      <AdminSidebar />
      <main 
        className="overflow-x-hidden flex-1" 
        style={{ 
          width: '100%', 
          margin: 0, 
          padding: 0,
          marginLeft: 0
        }}
      >
        <div className="w-full h-full" style={{ width: '100%', margin: 0 }}>
          <Outlet />
        </div>
      </main>
    </div>
  )
}


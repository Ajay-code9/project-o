import { useNavigate, useLocation } from 'react-router-dom'
import { 
  FiHome, 
  FiPackage, 
  FiShoppingCart, 
  FiUsers, 
  FiBox, 
  FiFileText, 
  FiGrid, 
  FiBarChart2, 
  FiSettings, 
  FiBell,
  FiLogOut,
  FiMenu,
  FiX,
  FiSun,
  FiMoon,
  FiMessageSquare,
  FiMail
} from 'react-icons/fi'
import { useTheme } from '../context/ThemeContext'
import { useState, useEffect } from 'react'
import { enquiriesAPI } from '../services/api'

export default function AdminSidebar() {
  const navigate = useNavigate()
  const location = useLocation()
  const { darkMode, toggleTheme } = useTheme()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [enquiries, setEnquiries] = useState([])

  const handleLogout = () => {
    localStorage.removeItem('adminAuthenticated')
    navigate('/admin/login')
  }

  const isActive = (path) => {
    const pathWithoutQuery = path.split('?')[0]
    return location.pathname === pathWithoutQuery
  }

  // Load enquiries
  useEffect(() => {
    loadEnquiries()
    // Refresh every 30 seconds
    const interval = setInterval(loadEnquiries, 30000)
    return () => clearInterval(interval)
  }, [])

  const loadEnquiries = async () => {
    try {
      const data = await enquiriesAPI.getAll({ status: 'new' })
      setEnquiries(data)
    } catch (error) {
      console.error('Error loading enquiries:', error)
    }
  }

  const menuItems = [
    { 
      icon: FiHome, 
      label: 'Dashboard', 
      path: '/admin',
      badge: null
    },
    { 
      icon: FiPackage, 
      label: 'Products', 
      path: '/admin/products',
      badge: null
    },
    { 
      icon: FiShoppingCart, 
      label: 'Orders', 
      path: '/admin/orders',
      badge: null
    },
    { 
      icon: FiUsers, 
      label: 'Customers', 
      path: '/admin/customers',
      badge: null
    },
    { 
      icon: FiMessageSquare, 
      label: 'Enquiries', 
      path: '/admin/enquiries',
      badge: enquiries.length > 0 ? enquiries.length : null
    },
    { 
      icon: FiBox, 
      label: 'Inventory', 
      path: '/admin/inventory',
      badge: null
    },
    { 
      icon: FiFileText, 
      label: 'Prescriptions', 
      path: '/admin/prescriptions',
      badge: null
    },
    { 
      icon: FiGrid, 
      label: 'Categories', 
      path: '/admin/categories',
      badge: null
    },
    { 
      icon: FiBarChart2, 
      label: 'Reports', 
      path: '/admin/reports',
      badge: null
    },
    { 
      icon: FiBell, 
      label: 'Notifications', 
      path: '/admin/notifications',
      badge: null
    },
    { 
      icon: FiSettings, 
      label: 'Settings', 
      path: '/admin/settings',
      badge: null
    }
  ]

  const SidebarContent = () => (
    <div className="h-full flex flex-col">
      {/* Logo/Brand */}
      <div className="p-6 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between">
          <div 
            onClick={() => navigate('/')}
            className="flex items-center gap-2 cursor-pointer group"
          >
            <div className="w-10 h-10 bg-luxury-blue dark:bg-blue-600 rounded-lg flex items-center justify-center">
              <FiHome className="text-white text-lg" />
            </div>
            <div>
              <h1 className="font-poppins text-lg font-bold text-gray-900 dark:text-white group-hover:text-luxury-blue dark:group-hover:text-blue-400 transition-colors">
                Sepjed Lifescience
              </h1>
              <p className="text-xs text-gray-500 dark:text-gray-400">Admin Panel</p>
            </div>
          </div>
          <button
            onClick={() => setIsMobileMenuOpen(false)}
            className="lg:hidden text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200"
          >
            <FiX className="text-xl" />
          </button>
        </div>
      </div>

      {/* Menu Items */}
      <nav className="flex-1 overflow-y-auto p-4 space-y-1">
        {menuItems.map((item) => {
          const Icon = item.icon
          const active = isActive(item.path)
          
          return (
            <button
              key={item.path}
              onClick={() => {
                navigate(item.path)
                setIsMobileMenuOpen(false)
              }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all group ${
                active
                  ? 'bg-luxury-blue dark:bg-blue-600 text-white shadow-md'
                  : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
              }`}
            >
              <Icon className={`text-lg ${active ? 'text-white' : 'text-gray-500 dark:text-gray-400 group-hover:text-luxury-blue dark:group-hover:text-blue-400'}`} />
              <span className="font-semibold flex-1 text-left">{item.label}</span>
              {item.badge && (
                <span className="bg-red-500 text-white text-xs px-2 py-1 rounded-full">
                  {item.badge}
                </span>
              )}
            </button>
          )
        })}
      </nav>

      {/* Bottom Actions */}
      <div className="p-4 border-t border-gray-200 dark:border-gray-700 space-y-2">
        <button
          onClick={toggleTheme}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-all"
        >
          {darkMode ? <FiSun className="text-lg" /> : <FiMoon className="text-lg" />}
          <span className="font-semibold">{darkMode ? 'Light Mode' : 'Dark Mode'}</span>
        </button>
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-lg bg-red-500 hover:bg-red-600 text-white transition-all"
        >
          <FiLogOut className="text-lg" />
          <span className="font-semibold">Logout</span>
        </button>
      </div>
    </div>
  )

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsMobileMenuOpen(true)}
        className="lg:hidden fixed top-4 left-4 z-50 bg-white dark:bg-gray-800 p-3 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700"
      >
        <FiMenu className="text-xl text-gray-700 dark:text-gray-300" />
      </button>

      {/* Mobile Overlay */}
      {isMobileMenuOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-40"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed lg:sticky top-0 left-0 h-screen w-64 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 z-40 flex-shrink-0
          transform transition-transform duration-300 ease-in-out
          ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}
        style={{ marginRight: 0 }}
      >
        <SidebarContent />
      </aside>
    </>
  )
}


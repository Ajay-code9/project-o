import { useNavigate, useLocation } from 'react-router-dom'
import { FiLogOut, FiHome, FiSun, FiMoon, FiPackage } from 'react-icons/fi'
import { useTheme } from '../context/ThemeContext'

export default function AdminNavbar() {
  const navigate = useNavigate()
  const location = useLocation()
  const { darkMode, toggleTheme } = useTheme()

  const handleLogout = () => {
    localStorage.removeItem('adminAuthenticated')
    navigate('/admin/login')
  }

  const isActive = (path) => {
    return location.pathname === path
  }

  return (
    <nav className="nav-bar sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate('/')}
              className="font-poppins text-xl font-bold text-luxury-blue dark:text-blue-400 hover:opacity-80 transition-opacity flex items-center gap-2"
            >
              <FiHome />
              Sepjed Lifescience
            </button>
            <span className="text-gray-400 text-sm">|</span>
            <span className="text-gray-700 dark:text-gray-300 font-semibold">Admin Panel</span>
            <span className="text-gray-400 text-sm">|</span>
            <button
              onClick={() => navigate('/admin')}
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                isActive('/admin')
                  ? 'bg-luxury-blue dark:bg-blue-600 text-white shadow-md'
                  : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
              }`}
            >
              Dashboard
            </button>
            <button
              onClick={() => navigate('/admin/products')}
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all flex items-center gap-2 ${
                isActive('/admin/products')
                  ? 'bg-luxury-blue dark:bg-blue-600 text-white shadow-md'
                  : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
              }`}
            >
              <FiPackage />
              Products
            </button>
          </div>
          
          <div className="flex items-center gap-3">
            <button
              onClick={toggleTheme}
              className="btn-secondary text-sm px-3 py-2"
            >
              {darkMode ? <FiSun className="inline mr-1" /> : <FiMoon className="inline mr-1" />}
            </button>
            <button
              onClick={handleLogout}
              className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-all flex items-center gap-2 shadow-md"
            >
              <FiLogOut />
              Logout
            </button>
          </div>
        </div>
      </div>
    </nav>
  )
}


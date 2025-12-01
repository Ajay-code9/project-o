import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { useTheme } from '../context/ThemeContext'
import { useUser } from '../context/UserContext'
import { FiShoppingCart, FiSun, FiMoon, FiUser, FiLogOut } from 'react-icons/fi'

export default function Navbar() {
  const { getCartCount } = useCart()
  const { darkMode, toggleTheme } = useTheme()
  const { user, logout } = useUser()
  const cartCount = getCartCount()

  return (
    <nav className="nav-bar sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <Link to="/" className="font-poppins text-2xl font-bold text-luxury-blue dark:text-blue-400 hover:opacity-80 transition-opacity">
            Sepjed Lifescience
          </Link>
          
          <div className="flex items-center gap-3 flex-wrap">
            <Link to="/" className="text-gray-700 dark:text-gray-300 font-medium hover:text-luxury-blue dark:hover:text-blue-400 transition-colors px-3 py-2 rounded-lg">
              Home
            </Link>
            <Link to="/products" className="text-gray-700 dark:text-gray-300 font-medium hover:text-luxury-blue dark:hover:text-blue-400 transition-colors px-3 py-2 rounded-lg">
              Products
            </Link>
            <Link to="/categories" className="text-gray-700 dark:text-gray-300 font-medium hover:text-luxury-blue dark:hover:text-blue-400 transition-colors px-3 py-2 rounded-lg">
              Categories
            </Link>
            <Link to="/prescription" className="text-gray-700 dark:text-gray-300 font-medium hover:text-luxury-blue dark:hover:text-blue-400 transition-colors px-3 py-2 rounded-lg">
              Prescription
            </Link>
            <Link to="/health-info" className="text-gray-700 dark:text-gray-300 font-medium hover:text-luxury-blue dark:hover:text-blue-400 transition-colors px-3 py-2 rounded-lg">
              Health Info
            </Link>
            <Link to="/about" className="text-gray-700 dark:text-gray-300 font-medium hover:text-luxury-blue dark:hover:text-blue-400 transition-colors px-3 py-2 rounded-lg">
              About
            </Link>
            <Link to="/contact" className="text-gray-700 dark:text-gray-300 font-medium hover:text-luxury-blue dark:hover:text-blue-400 transition-colors px-3 py-2 rounded-lg">
              Contact
            </Link>
            <Link to="/cart" className="text-gray-700 dark:text-gray-300 font-medium hover:text-luxury-blue dark:hover:text-blue-400 transition-colors px-3 py-2 rounded-lg flex items-center gap-2">
              <FiShoppingCart className="text-xl" />
              Cart {cartCount > 0 && <span className="bg-luxury-blue dark:bg-blue-600 text-white px-2 py-1 rounded-full text-xs font-bold">({cartCount})</span>}
            </Link>
            
            {/* User Section */}
            {user ? (
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-2 bg-gray-100 dark:bg-gray-700 px-3 py-2 rounded-lg border dark:border-gray-600">
                  <FiUser className="text-lg text-luxury-blue dark:text-blue-400" />
                  <span className="text-gray-900 dark:text-gray-100 font-semibold text-sm">Hi {user.name}</span>
                </div>
                <button
                  onClick={logout}
                  className="btn-secondary text-sm flex items-center gap-2 px-3 py-2"
                  title="Logout"
                >
                  <FiLogOut />
                  Logout
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <span className="text-gray-600 dark:text-gray-400 text-sm">Hello Guest</span>
                <Link
                  to="/login"
                  className="btn-primary text-sm flex items-center gap-2 px-4 py-2"
                >
                  <FiUser />
                  Login
                </Link>
              </div>
            )}
            
            <button
              onClick={toggleTheme}
              className="btn-secondary text-sm px-3 py-2"
            >
              {darkMode ? <FiSun className="inline mr-1" /> : <FiMoon className="inline mr-1" />}
            </button>
          </div>
        </div>
      </div>
    </nav>
  )
}


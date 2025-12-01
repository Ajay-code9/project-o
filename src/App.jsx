import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { CartProvider } from './context/CartContext'
import { ThemeProvider } from './context/ThemeContext'
import { UserProvider } from './context/UserContext'
import UserLayout from './components/UserLayout'
import AdminLayout from './components/AdminLayout'
import AdminRoute from './components/AdminRoute'
import Home from './pages/users/Home'
import Products from './pages/users/Products'
import Categories from './pages/users/Categories'
import Prescription from './pages/users/Prescription'
import HealthInfo from './pages/users/HealthInfo'
import About from './pages/users/About'
import Contact from './pages/users/Contact'
import Cart from './pages/users/Cart'
import Payment from './pages/users/Payment'
import Invoice from './pages/users/Invoice'
import UserLogin from './pages/users/UserLogin'
import Admin from './pages/admin/Admin'
import AdminLogin from './pages/admin/AdminLogin'
import AdminProducts from './pages/admin/AdminProducts'
import AdminOrders from './pages/admin/AdminOrders'
import AdminCustomers from './pages/admin/AdminCustomers'
import AdminInventory from './pages/admin/AdminInventory'
import AdminPrescriptions from './pages/admin/AdminPrescriptions'
import AdminCategories from './pages/admin/AdminCategories'
import AdminReports from './pages/admin/AdminReports'
import AdminNotifications from './pages/admin/AdminNotifications'
import AdminSettings from './pages/admin/AdminSettings'
import AdminEnquiries from './pages/admin/AdminEnquiries'

function App() {
  return (
    <ThemeProvider>
      <UserProvider>
        <CartProvider>
          <Router>
          <Routes>
            {/* Admin Routes - Completely Separate (No User Navbar/Footer) */}
            <Route path="/admin/login" element={<AdminLogin />} />
            <Route path="/admin" element={
              <AdminRoute>
                <AdminLayout />
              </AdminRoute>
            }>
              <Route index element={<Admin />} />
              <Route path="products" element={<AdminProducts />} />
              <Route path="orders" element={<AdminOrders />} />
              <Route path="customers" element={<AdminCustomers />} />
              <Route path="inventory" element={<AdminInventory />} />
              <Route path="prescriptions" element={<AdminPrescriptions />} />
              <Route path="categories" element={<AdminCategories />} />
              <Route path="reports" element={<AdminReports />} />
              <Route path="notifications" element={<AdminNotifications />} />
              <Route path="enquiries" element={<AdminEnquiries />} />
              <Route path="settings" element={<AdminSettings />} />
            </Route>
            
            {/* User Login */}
            <Route path="/login" element={<UserLogin />} />
            
            {/* User Routes - With Navbar and Footer */}
            <Route path="/" element={<UserLayout />}>
              <Route index element={<Home />} />
              <Route path="products" element={<Products />} />
              <Route path="categories" element={<Categories />} />
              <Route path="prescription" element={<Prescription />} />
              <Route path="health-info" element={<HealthInfo />} />
              <Route path="about" element={<About />} />
              <Route path="contact" element={<Contact />} />
              <Route path="cart" element={<Cart />} />
              <Route path="payment" element={<Payment />} />
              <Route path="invoice" element={<Invoice />} />
            </Route>
          </Routes>
        </Router>
        </CartProvider>
      </UserProvider>
    </ThemeProvider>
  )
}

export default App


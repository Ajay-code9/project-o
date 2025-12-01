import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useUser } from '../../context/UserContext'
import { FiUser, FiLock, FiMail, FiPhone } from 'react-icons/fi'

export default function UserLogin() {
  const [isLogin, setIsLogin] = useState(true)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: ''
  })
  const [error, setError] = useState('')
  const { login, signup } = useUser()
  const navigate = useNavigate()

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
    setError('')
  }

  const handleLogin = (e) => {
    e.preventDefault()
    const savedUsers = JSON.parse(localStorage.getItem('users') || '[]')
    const user = savedUsers.find(u => u.email === formData.email && u.password === formData.password)
    
    if (user) {
      login({ name: user.name, email: user.email, phone: user.phone })
      navigate('/')
    } else {
      setError('Invalid email or password')
    }
  }

  const handleSignup = (e) => {
    e.preventDefault()
    
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match')
      return
    }

    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters')
      return
    }

    const savedUsers = JSON.parse(localStorage.getItem('users') || '[]')
    
    if (savedUsers.find(u => u.email === formData.email)) {
      setError('Email already registered')
      return
    }

    const newUser = {
      id: Date.now().toString(),
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      password: formData.password,
      signupDate: new Date().toISOString(),
      status: 'active'
    }

    savedUsers.push(newUser)
    localStorage.setItem('users', JSON.stringify(savedUsers))
    
    signup({ name: newUser.name, email: newUser.email, phone: newUser.phone })
    navigate('/')
  }

  const handleSkip = () => {
    navigate('/')
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12">
      <div className="card w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-luxury-blue rounded-full mb-4">
            <FiUser className="text-3xl text-white" />
          </div>
          <h1 className="font-poppins text-3xl font-bold text-gray-900 dark:text-white mb-2">
            {isLogin ? 'Welcome Back' : 'Create Account'}
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            {isLogin ? 'Login to continue shopping' : 'Sign up to get started'}
          </p>
        </div>

        {/* Toggle Login/Signup */}
        <div className="flex gap-2 mb-6 bg-gray-100 dark:bg-gray-700 rounded-lg p-1 border dark:border-gray-600">
          <button
            onClick={() => {
              setIsLogin(true)
              setError('')
              setFormData({ name: '', email: '', phone: '', password: '', confirmPassword: '' })
            }}
            className={`flex-1 py-2 rounded-md font-semibold transition-all ${
              isLogin
                ? 'bg-white dark:bg-gray-600 text-gray-900 dark:text-gray-100 shadow-sm'
                : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100'
            }`}
          >
            Login
          </button>
          <button
            onClick={() => {
              setIsLogin(false)
              setError('')
              setFormData({ name: '', email: '', phone: '', password: '', confirmPassword: '' })
            }}
            className={`flex-1 py-2 rounded-md font-semibold transition-all ${
              !isLogin
                ? 'bg-white dark:bg-gray-600 text-gray-900 dark:text-gray-100 shadow-sm'
                : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100'
            }`}
          >
            Sign Up
          </button>
        </div>

        {error && (
          <div className="bg-red-100 dark:bg-red-900/30 border border-red-300 dark:border-red-700 text-red-700 dark:text-red-400 px-4 py-3 rounded-lg mb-6 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={isLogin ? handleLogin : handleSignup} className="space-y-4">
          {!isLogin && (
            <div>
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                Full Name
              </label>
              <div className="relative">
                <FiUser className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 text-lg" />
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  required
                  className="input-field pl-10"
                />
              </div>
            </div>
          )}

          <div>
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
              Email Address
            </label>
            <div className="relative">
              <FiMail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 text-lg" />
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="your.email@example.com"
                required
                className="input-field pl-10"
              />
            </div>
          </div>

          {!isLogin && (
            <div>
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                Phone Number
              </label>
              <div className="relative">
                <FiPhone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 text-lg" />
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+91 1234567890"
                  required
                  className="input-field pl-10"
                />
              </div>
            </div>
          )}

          <div>
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
              Password
            </label>
            <div className="relative">
              <FiLock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 text-lg" />
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter password"
                required
                minLength={6}
                className="input-field pl-10"
              />
            </div>
          </div>

          {!isLogin && (
            <div>
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                Confirm Password
              </label>
              <div className="relative">
                <FiLock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 text-lg" />
                <input
                  type="password"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="Confirm password"
                  required
                  className="input-field pl-10"
                />
              </div>
            </div>
          )}

          <button
            type="submit"
            className="w-full btn-primary py-3 rounded-lg font-semibold"
          >
            {isLogin ? 'Login' : 'Sign Up'}
          </button>
        </form>

        <div className="mt-6 text-center">
          <button
            onClick={handleSkip}
            className="text-gray-600 dark:text-gray-400 hover:text-luxury-blue dark:hover:text-blue-400 underline text-sm transition-colors"
          >
            Continue as Guest
          </button>
        </div>
      </div>
    </div>
  )
}


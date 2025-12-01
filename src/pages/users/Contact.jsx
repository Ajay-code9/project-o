import { useState } from 'react'
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaClock } from 'react-icons/fa'
import { enquiriesAPI } from '../../services/api'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  })
  const [submitting, setSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState(null)

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitting(true)
    setSubmitStatus(null)

    try {
      await enquiriesAPI.create(formData)
      setSubmitStatus({ type: 'success', message: 'Thank you for contacting us! We will get back to you soon.' })
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' })
    } catch (error) {
      console.error('Error submitting enquiry:', error)
      setSubmitStatus({ type: 'error', message: 'Failed to send message. Please try again.' })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="hero-section mb-12">
        <h1 className="font-poppins text-4xl md:text-5xl font-bold mb-4">
          Contact Us
        </h1>
        <p className="text-xl md:text-2xl text-white/95">
          We're here to help. Get in touch with us!
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Contact Information */}
        <div className="space-y-6">
          <div className="card">
            <div className="flex items-start gap-4">
              <div className="bg-luxury-blue/10 dark:bg-blue-900/30 p-4 rounded-lg">
                <FaPhone className="text-2xl text-luxury-blue dark:text-blue-400" />
              </div>
              <div>
                <h3 className="font-poppins text-lg font-bold mb-2 text-gray-900 dark:text-gray-100">Phone</h3>
                <p className="text-gray-700 dark:text-gray-300">+91 1234567890</p>
                <p className="text-gray-700 dark:text-gray-300">+91 9876543210</p>
                <p className="text-gray-500 dark:text-gray-400 text-sm mt-2">Mon-Sat: 9 AM - 8 PM</p>
              </div>
            </div>
          </div>

          <div className="card">
            <div className="flex items-start gap-4">
              <div className="bg-luxury-blue/10 dark:bg-blue-900/30 p-4 rounded-lg">
                <FaEnvelope className="text-2xl text-luxury-blue dark:text-blue-400" />
              </div>
              <div>
                <h3 className="font-poppins text-lg font-bold mb-2 text-gray-900 dark:text-gray-100">Email</h3>
                <p className="text-gray-700 dark:text-gray-300">info@sepjedlifescience.com</p>
                <p className="text-gray-700 dark:text-gray-300">support@sepjedlifescience.com</p>
                <p className="text-gray-500 dark:text-gray-400 text-sm mt-2">We respond within 24 hours</p>
              </div>
            </div>
          </div>

          <div className="card">
            <div className="flex items-start gap-4">
              <div className="bg-luxury-blue/10 dark:bg-blue-900/30 p-4 rounded-lg">
                <FaMapMarkerAlt className="text-2xl text-luxury-blue dark:text-blue-400" />
              </div>
              <div>
                <h3 className="font-poppins text-lg font-bold mb-2 text-gray-900 dark:text-gray-100">Address</h3>
                <p className="text-gray-700 dark:text-gray-300">
                  123 Healthcare Street<br />
                  Medical District<br />
                  City - 123456<br />
                  India
                </p>
              </div>
            </div>
          </div>

          <div className="card">
            <div className="flex items-start gap-4">
              <div className="bg-luxury-blue/10 dark:bg-blue-900/30 p-4 rounded-lg">
                <FaClock className="text-2xl text-luxury-blue dark:text-blue-400" />
              </div>
              <div>
                <h3 className="font-poppins text-lg font-bold mb-2 text-gray-900 dark:text-gray-100">Business Hours</h3>
                <p className="text-gray-700 dark:text-gray-300">Monday - Friday: 9:00 AM - 8:00 PM</p>
                <p className="text-gray-700 dark:text-gray-300">Saturday: 10:00 AM - 6:00 PM</p>
                <p className="text-gray-700 dark:text-gray-300">Sunday: Closed</p>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="card">
          <h2 className="font-poppins text-2xl font-bold mb-6 text-gray-900 dark:text-gray-100">Send us a Message</h2>
          
          {submitStatus && (
            <div className={`mb-4 p-3 rounded-lg ${
              submitStatus.type === 'success' 
                ? 'bg-green-100 dark:bg-green-900/20 border border-green-400 dark:border-green-700 text-green-800 dark:text-green-200'
                : 'bg-red-100 dark:bg-red-900/20 border border-red-400 dark:border-red-700 text-red-800 dark:text-red-200'
            }`}>
              {submitStatus.message}
            </div>
          )}
          
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-semibold mb-2 text-gray-700 dark:text-gray-300">Your Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="input-field"
                placeholder="Enter your name"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2 text-gray-700 dark:text-gray-300">Email Address</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="input-field"
                placeholder="your.email@example.com"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2 text-gray-700 dark:text-gray-300">Phone Number</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
                className="input-field"
                placeholder="+91 1234567890"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2 text-gray-700 dark:text-gray-300">Subject</label>
              <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                required
                className="input-field"
                placeholder="What is this regarding?"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2 text-gray-700 dark:text-gray-300">Message</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows="4"
                className="input-field resize-none"
                placeholder="Tell us how we can help..."
              ></textarea>
            </div>
            <button
              type="submit"
              disabled={submitting}
              className="w-full btn-primary py-3 rounded-lg font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {submitting ? 'Sending...' : 'Send Message'}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

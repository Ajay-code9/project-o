import { useState } from 'react'
import { FaFacebook, FaLinkedin, FaYoutube, FaWhatsapp } from 'react-icons/fa'

export default function Footer() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    alert('Thank you for your inquiry! We will get back to you soon.')
    setFormData({ name: '', email: '', phone: '', message: '' })
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  return (
    <footer className="nav-bar text-gray-700 dark:text-gray-300 mt-20 border-t border-gray-200 dark:border-gray-800">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-10">
          {/* Company Info */}
          <div>
            <h3 className="font-poppins text-xl font-semibold mb-5 text-gray-900 dark:text-white">Sepjed Lifescience</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-5">
              Premium healthcare solutions for a better tomorrow. Quality products, trusted service.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center hover:bg-gray-200 dark:hover:bg-gray-600 transition-all hover:-translate-y-1 text-gray-700 dark:text-gray-300" title="Facebook">
                <FaFacebook />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center hover:bg-gray-200 dark:hover:bg-gray-600 transition-all hover:-translate-y-1 text-gray-700 dark:text-gray-300" title="LinkedIn">
                <FaLinkedin />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center hover:bg-gray-200 dark:hover:bg-gray-600 transition-all hover:-translate-y-1 text-gray-700 dark:text-gray-300" title="YouTube">
                <FaYoutube />
              </a>
              <a href="https://wa.me/1234567890" className="w-10 h-10 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center hover:bg-gray-200 dark:hover:bg-gray-600 transition-all hover:-translate-y-1 text-gray-700 dark:text-gray-300" title="WhatsApp">
                <FaWhatsapp />
              </a>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-poppins text-xl font-semibold mb-5 text-gray-900 dark:text-white">Contact Us</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-2">📧 info@sepjedlifescience.com</p>
            <p className="text-gray-600 dark:text-gray-400 mb-5">📞 +91 1234567890</p>
            <a
              href="https://wa.me/1234567890"
              className="inline-flex items-center gap-2 bg-[#25d366] text-white px-6 py-3 rounded-lg font-semibold hover:bg-[#20ba5a] transition-all shadow-md"
            >
              <FaWhatsapp className="text-xl" />
              Chat on WhatsApp
            </a>
          </div>

          {/* Location */}
          <div>
            <h3 className="font-poppins text-xl font-semibold mb-5 text-gray-900 dark:text-white">Our Location</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-5">
              123 Healthcare Street, Medical District, City - 123456
            </p>
            <div className="rounded-2xl overflow-hidden shadow-soft">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3769.1234567890123!2d72.12345678901234!3d19.12345678901234!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTnCsDA3JzI0LjQiTiA3MsKwMDcnMjQuNCJF!5e0!3m2!1sen!2sin!4v1234567890123!5m2!1sen!2sin"
                width="100%"
                height="200"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full"
              ></iframe>
            </div>
          </div>

          {/* Inquiry Form */}
          <div>
            <h3 className="font-poppins text-xl font-semibold mb-5 text-gray-900 dark:text-white">Send Inquiry</h3>
            <form onSubmit={handleSubmit} className="space-y-3">
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
                required
                className="input-field"
              />
              <input
                type="email"
                name="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={handleChange}
                required
                className="input-field"
              />
              <input
                type="tel"
                name="phone"
                placeholder="Phone Number"
                value={formData.phone}
                onChange={handleChange}
                required
                className="input-field"
              />
              <textarea
                name="message"
                placeholder="Your Message"
                value={formData.message}
                onChange={handleChange}
                required
                rows="3"
                className="input-field resize-none"
              ></textarea>
              <button
                type="submit"
                className="w-full btn-primary py-3 rounded-lg font-semibold"
              >
                Send Inquiry
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-gray-200 dark:border-gray-800 pt-8 text-center text-gray-600 dark:text-gray-400">
          <p>&copy; 2024 Sepjed Lifescience. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}


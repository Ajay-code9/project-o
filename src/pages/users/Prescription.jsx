import { useState } from 'react'
import { FiUpload, FiFile, FiX } from 'react-icons/fi'

export default function Prescription() {
  const [uploadedFiles, setUploadedFiles] = useState([])
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    address: ''
  })

  const handleFileUpload = (e) => {
    const files = Array.from(e.target.files)
    setUploadedFiles([...uploadedFiles, ...files])
  }

  const removeFile = (index) => {
    setUploadedFiles(uploadedFiles.filter((_, i) => i !== index))
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (uploadedFiles.length === 0) {
      alert('Please upload your prescription')
      return
    }
    alert('Prescription uploaded successfully! We will process your order shortly.')
    setUploadedFiles([])
    setFormData({ name: '', phone: '', email: '', address: '' })
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="hero-section mb-12">
        <h1 className="font-poppins text-4xl md:text-5xl font-bold mb-4">
          Upload Prescription
        </h1>
        <p className="text-xl md:text-2xl text-white/95">
          Upload your doctor's prescription and we'll deliver your medicines
        </p>
      </div>

      <div className="max-w-3xl mx-auto">
        <div className="card">
          <div className="mb-8">
            <h2 className="font-poppins text-xl font-bold mb-4 text-gray-900 dark:text-white">How it Works</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="text-center">
                <div className="bg-luxury-blue text-white w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-3 text-xl font-bold">
                  1
                </div>
                <h3 className="font-semibold mb-2 text-gray-900 dark:text-white">Upload Prescription</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm">Take a clear photo or scan your prescription</p>
              </div>
              <div className="text-center">
                <div className="bg-luxury-blue text-white w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-3 text-xl font-bold">
                  2
                </div>
                <h3 className="font-semibold mb-2 text-gray-900 dark:text-white">We Verify</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm">Our pharmacists verify your prescription</p>
              </div>
              <div className="text-center">
                <div className="bg-luxury-blue text-white w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-3 text-xl font-bold">
                  3
                </div>
                <h3 className="font-semibold mb-2 text-gray-900 dark:text-white">Fast Delivery</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm">Get your medicines delivered to your door</p>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* File Upload */}
            <div>
              <label className="block text-sm font-semibold mb-2 text-gray-700 dark:text-gray-300">Upload Prescription</label>
              <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-8 text-center hover:border-luxury-blue dark:hover:border-blue-500 transition-all cursor-pointer bg-gray-50 dark:bg-gray-800/50">
                <input
                  type="file"
                  accept="image/*,.pdf"
                  multiple
                  onChange={handleFileUpload}
                  className="hidden"
                  id="prescription-upload"
                />
                <label htmlFor="prescription-upload" className="cursor-pointer">
                  <FiUpload className="text-4xl mx-auto mb-3 text-gray-400 dark:text-gray-500" />
                  <p className="text-gray-700 dark:text-gray-300 mb-2">Click to upload or drag and drop</p>
                  <p className="text-gray-500 dark:text-gray-400 text-sm">PNG, JPG, PDF up to 10MB</p>
                </label>
              </div>
              
              {uploadedFiles.length > 0 && (
                <div className="mt-4 space-y-2">
                  {uploadedFiles.map((file, index) => (
                    <div key={index} className="bg-gray-100 dark:bg-gray-700 rounded-lg p-3 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <FiFile className="text-xl text-gray-600 dark:text-gray-400" />
                        <span className="text-gray-900 dark:text-white">{file.name}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeFile(index)}
                        className="text-red-500 hover:text-red-600"
                      >
                        <FiX className="text-xl" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Contact Information */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
              <label className="block text-sm font-semibold mb-2 text-gray-700 dark:text-gray-300">Delivery Address</label>
              <textarea
                name="address"
                value={formData.address}
                onChange={handleChange}
                required
                rows="3"
                className="input-field resize-none"
                placeholder="Enter your complete delivery address"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full btn-primary py-3 rounded-lg font-semibold"
            >
              Submit Prescription
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}


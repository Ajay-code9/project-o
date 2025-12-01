import { useState, useEffect } from 'react'
import { FiUpload, FiX, FiImage, FiPackage } from 'react-icons/fi'
import { productsAPI } from '../../services/api'

export default function AdminProducts() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    description: '',
    unit: '',
    box: '',
    image: null,
    imagePreview: null
  })
  const [editingProduct, setEditingProduct] = useState(null)

  useEffect(() => {
    // Load products from API
    const loadProducts = async () => {
      try {
        setLoading(true)
        const apiProducts = await productsAPI.getAll()
        setProducts(apiProducts)
        console.log('📦 Loaded products from API:', apiProducts.length)
      } catch (error) {
        console.error('❌ Error loading products:', error)
        alert('Failed to load products: ' + error.message)
        setProducts([])
      } finally {
        setLoading(false)
      }
    }
    
    loadProducts()
  }, [])

  const compressImage = (file, maxWidth = 500, maxHeight = 500, maxSizeKB = 100) => {
    return new Promise((resolve, reject) => {
      // Check file size first (max 5MB before compression)
      if (file.size > 5 * 1024 * 1024) {
        reject(new Error('Image size should be less than 5MB. Please use a smaller image.'))
        return
      }

      const reader = new FileReader()
      reader.onload = (e) => {
        const img = new Image()
        img.onload = () => {
          try {
            const canvas = document.createElement('canvas')
            let width = img.width
            let height = img.height

            // Calculate new dimensions to fit within maxWidth and maxHeight
            const ratio = Math.min(maxWidth / width, maxHeight / height, 1)
            width = Math.round(width * ratio)
            height = Math.round(height * ratio)

            canvas.width = width
            canvas.height = height

            const ctx = canvas.getContext('2d')
            // Improve image quality during resize
            ctx.imageSmoothingEnabled = true
            ctx.imageSmoothingQuality = 'high'
            ctx.drawImage(img, 0, 0, width, height)

            // Progressive compression - start with lower quality and increase if needed
            let quality = 0.7
            let compressedBase64 = canvas.toDataURL('image/jpeg', quality)
            let sizeInKB = (compressedBase64.length * 3) / 4 / 1024
            
            // If still too large, reduce quality progressively
            while (sizeInKB > maxSizeKB && quality > 0.3) {
              quality -= 0.1
              compressedBase64 = canvas.toDataURL('image/jpeg', quality)
              sizeInKB = (compressedBase64.length * 3) / 4 / 1024
            }

            // If still too large after compression, reduce dimensions
            if (sizeInKB > maxSizeKB) {
              const newMaxWidth = Math.round(maxWidth * 0.8)
              const newMaxHeight = Math.round(maxHeight * 0.8)
              const newRatio = Math.min(newMaxWidth / img.width, newMaxHeight / img.height, 1)
              const newWidth = Math.round(img.width * newRatio)
              const newHeight = Math.round(img.height * newRatio)
              
              canvas.width = newWidth
              canvas.height = newHeight
              ctx.drawImage(img, 0, 0, newWidth, newHeight)
              compressedBase64 = canvas.toDataURL('image/jpeg', 0.5)
              sizeInKB = (compressedBase64.length * 3) / 4 / 1024
            }

            console.log('📸 Compressed image:', {
              original: `${img.width}x${img.height}`,
              compressed: `${width}x${height}`,
              size: `${sizeInKB.toFixed(2)} KB`,
              quality: quality.toFixed(2)
            })

            if (sizeInKB > maxSizeKB * 1.5) {
              reject(new Error(`Image is too large (${sizeInKB.toFixed(2)}KB). Please use a smaller image.`))
              return
            }

            resolve(compressedBase64)
          } catch (error) {
            reject(new Error('Failed to compress image: ' + error.message))
          }
        }
        img.onerror = () => reject(new Error('Failed to load image. Please try a different image file.'))
        img.src = e.target.result
      }
      reader.onerror = () => reject(new Error('Failed to read file. Please try again.'))
      reader.readAsDataURL(file)
    })
  }

  const handleImageChange = async (e) => {
    const file = e.target.files[0]
    if (!file) return

    // Check file size (max 5MB before compression)
    if (file.size > 5 * 1024 * 1024) {
      alert('⚠️ Image size should be less than 5MB. Please use a smaller image.')
      e.target.value = '' // Reset input
      return
    }

    // Check if it's an image file
    if (!file.type.startsWith('image/')) {
      alert('⚠️ Please select an image file (JPG, PNG, etc.)')
      e.target.value = ''
      return
    }

    try {
      // Compress image before storing (max 100KB after compression)
      const compressedImage = await compressImage(file, 500, 500, 100)
      
      setFormData({
        ...formData,
        image: file,
        imagePreview: compressedImage
      })
      
      console.log('✅ Image compressed successfully')
    } catch (error) {
      console.error('❌ Error processing image:', error)
      alert('❌ ' + error.message + '\n\nPlease try with a smaller or different image.')
      e.target.value = '' // Reset input on error
      setFormData({
        ...formData,
        image: null,
        imagePreview: null
      })
    }
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    // Validation
    if (!formData.name || !formData.name.trim()) {
      alert('Please enter a product name')
      return
    }
    
    if (!formData.price || parseFloat(formData.price) <= 0) {
      alert('Please enter a valid price (greater than 0)')
      return
    }
    
    if (!formData.imagePreview) {
      alert('Please upload a product image')
      return
    }

    // Validate image size before sending (prevent memory issues)
    if (formData.imagePreview) {
      const imageSizeKB = (formData.imagePreview.length * 3) / 4 / 1024
      if (imageSizeKB > 150) {
        alert(`⚠️ Image is too large (${imageSizeKB.toFixed(2)}KB). Please upload a smaller image.`)
        return
      }
    }

    const productData = {
      name: formData.name.trim(),
      price: parseFloat(formData.price),
      description: formData.description || '',
      unit: formData.unit || 'Unit',
      box: formData.box || 'Box',
      image: formData.imagePreview, // Store as base64 (compressed)
      status: 'active'
    }

    try {
      let savedProduct
      if (editingProduct) {
        // Update existing product
        const productId = editingProduct._id || editingProduct.id
        savedProduct = await productsAPI.update(productId, productData)
        setProducts(products.map(p => (p._id || p.id) === productId ? savedProduct : p))
        alert('✅ Product updated successfully!')
      } else {
        // Create new product
        savedProduct = await productsAPI.create(productData)
        setProducts([...products, savedProduct])
        alert('✅ Product added successfully!')
      }
      
      console.log('✅ Product saved to API:', savedProduct)
      
      // Reset form
      setEditingProduct(null)
      setFormData({
        name: '',
        price: '',
        description: '',
        unit: '',
        box: '',
        image: null,
        imagePreview: null
      })
      
      // Reset file input
      const fileInput = document.getElementById('product-image-upload')
      if (fileInput) {
        fileInput.value = ''
      }
    } catch (error) {
      console.error('❌ Error saving product:', error)
      alert('❌ Error saving product: ' + (error.message || 'Please try again'))
    }
  }

  const handleEdit = (product) => {
    setEditingProduct(product)
    setFormData({
      name: product.name,
      price: product.price.toString(),
      description: product.description || '',
      unit: product.unit || '',
      box: product.box || '',
      image: null,
      imagePreview: product.image
    })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleDelete = async (productId) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        const id = typeof productId === 'object' ? (productId._id || productId.id) : productId
        await productsAPI.delete(id)
        setProducts(products.filter(p => (p._id || p.id) !== id))
        alert('✅ Product deleted successfully!')
      } catch (error) {
        console.error('Error deleting product:', error)
        alert('Error deleting product: ' + (error.message || 'Please try again'))
      }
    }
  }

  const handleClearAll = async () => {
    if (window.confirm('⚠️ Are you sure you want to delete ALL products? This action cannot be undone!')) {
      try {
        // Delete all products one by one
        for (const product of products) {
          const id = product._id || product.id
          await productsAPI.delete(id)
        }
        setProducts([])
        alert('✅ All products deleted successfully!')
      } catch (error) {
        console.error('Error clearing products:', error)
        alert('Error clearing products: ' + (error.message || 'Please try again'))
      }
    }
  }

  const cancelEdit = () => {
    setEditingProduct(null)
    setFormData({
      name: '',
      price: '',
      description: '',
      unit: '',
      box: '',
      image: null,
      imagePreview: null
    })
  }

  return (
    <div className="w-full p-4" style={{ width: '100%', maxWidth: '100%', margin: 0, boxSizing: 'border-box' }}>
      <h1 className="font-poppins text-4xl font-bold text-gray-900 dark:text-white mb-6">
        Product Management
      </h1>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Add/Edit Product Form */}
          <div className="card">
            <h2 className="font-poppins text-2xl font-bold text-gray-900 dark:text-white mb-6">
              {editingProduct ? 'Edit Product' : 'Add New Product'}
            </h2>

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Product Name */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                  Product Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="input-field"
                  placeholder="Enter product name"
                />
              </div>

              {/* Price */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                  Price (₹) <span className="text-red-500">*</span>
                </label>
                <input
                  type="number"
                  name="price"
                  value={formData.price}
                  onChange={handleChange}
                  required
                  min="0"
                  step="0.01"
                  className="input-field"
                  placeholder="Enter price"
                />
              </div>

              {/* Description */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                  Description
                </label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  rows="4"
                  className="input-field resize-none"
                  placeholder="Enter product description"
                />
              </div>

              {/* Unit and Box */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                    Unit
                  </label>
                  <input
                    type="text"
                    name="unit"
                    value={formData.unit}
                    onChange={handleChange}
                    className="input-field"
                    placeholder="e.g., Unit"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                    Box
                  </label>
                  <input
                    type="text"
                    name="box"
                    value={formData.box}
                    onChange={handleChange}
                    className="input-field"
                    placeholder="e.g., Box of 4"
                  />
                </div>
              </div>

              {/* Image Upload */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                  Product Image <span className="text-red-500">*</span>
                  {!formData.imagePreview && (
                    <span className="text-red-500 text-xs ml-2">(Required)</span>
                  )}
                </label>
                <div className={`border-2 border-dashed rounded-lg p-6 text-center transition-all cursor-pointer ${
                  formData.imagePreview 
                    ? 'border-green-400 dark:border-green-600 bg-green-50 dark:bg-green-900/20' 
                    : 'border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-800/50 hover:border-luxury-blue dark:hover:border-blue-500'
                }`}>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    className="hidden"
                    id="product-image-upload"
                    required={!editingProduct}
                  />
                  <label htmlFor="product-image-upload" className="cursor-pointer block">
                    {formData.imagePreview ? (
                      <div className="space-y-3">
                        <img
                          src={formData.imagePreview}
                          alt="Preview"
                          className="w-full h-48 object-cover rounded-lg mx-auto border-2 border-green-400"
                        />
                        <p className="text-sm text-green-600 dark:text-green-400 font-semibold">
                          ✓ Image uploaded! Click to change
                        </p>
                      </div>
                    ) : (
                      <>
                        <FiUpload className="text-4xl mx-auto mb-3 text-gray-400 dark:text-gray-500" />
                        <p className="text-gray-700 dark:text-gray-300 mb-2 font-medium">
                          Click to upload or drag and drop
                        </p>
                        <p className="text-gray-500 dark:text-gray-400 text-sm">
                          PNG, JPG up to 5MB
                        </p>
                      </>
                    )}
                  </label>
                </div>
              </div>

              {/* Form Actions */}
              <div className="flex gap-3">
                <button
                  type="submit"
                  className="flex-1 btn-primary py-3 rounded-lg font-semibold"
                >
                  {editingProduct ? 'Update Product' : 'Add Product'}
                </button>
                {editingProduct && (
                  <button
                    type="button"
                    onClick={cancelEdit}
                    className="btn-secondary py-3 px-6 rounded-lg font-semibold"
                  >
                    Cancel
                  </button>
                )}
              </div>
            </form>
          </div>

          {/* Products List */}
          <div className="card">
            <div className="flex justify-between items-center mb-6">
              <h2 className="font-poppins text-2xl font-bold text-gray-900 dark:text-white">
                All Products ({products.length})
              </h2>
              {products.length > 0 && (
                <button
                  onClick={handleClearAll}
                  className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-all"
                  title="Clear all products"
                >
                  Clear All
                </button>
              )}
            </div>

            {loading ? (
              <div className="text-center py-12">
                <p className="text-gray-500 dark:text-gray-400 text-lg">Loading products...</p>
              </div>
            ) : products.length === 0 ? (
              <div className="text-center py-12">
                <FiPackage className="text-6xl mx-auto mb-4 text-gray-400 dark:text-gray-500" />
                <p className="text-gray-500 dark:text-gray-400 text-lg">
                  No products added yet
                </p>
                <p className="text-gray-400 dark:text-gray-500 text-sm mt-2">
                  Add your first product using the form on the left
                </p>
              </div>
            ) : (
              <div className="space-y-4 max-h-[600px] overflow-y-auto">
                {products.map((product) => {
                  const productId = product._id || product.id
                  return (
                    <div
                      key={productId}
                      className="bg-gray-50 dark:bg-gray-800/50 rounded-lg p-4 border border-gray-200 dark:border-gray-700"
                    >
                      <div className="flex gap-4">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-20 h-20 object-cover rounded-lg border border-gray-200 dark:border-gray-700"
                          loading="lazy"
                          decoding="async"
                          onError={(e) => {
                            e.target.src = 'https://via.placeholder.com/80x80?text=Image'
                          }}
                        />
                        <div className="flex-1">
                          <h3 className="font-poppins text-lg font-semibold text-gray-900 dark:text-white mb-1">
                            {product.name}
                          </h3>
                          <p className="text-luxury-blue dark:text-blue-400 font-bold text-lg mb-1">
                            ₹{product.price}
                          </p>
                          {product.description && (
                            <p className="text-gray-600 dark:text-gray-400 text-sm mb-2 line-clamp-2">
                              {product.description}
                            </p>
                          )}
                          <div className="flex gap-2 mb-3">
                            <span className="bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 px-2 py-1 rounded text-xs">
                              {product.unit}
                            </span>
                            <span className="bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 px-2 py-1 rounded text-xs">
                              {product.box}
                            </span>
                          </div>
                          <div className="flex gap-2">
                            <button
                              onClick={() => handleEdit(product)}
                              className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-all"
                            >
                              Edit
                            </button>
                            <button
                              onClick={() => handleDelete(productId)}
                              className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-all"
                            >
                              Delete
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            )}
          </div>
        </div>
    </div>
  )
}


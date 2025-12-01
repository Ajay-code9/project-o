import { useState, useEffect, useRef, useMemo } from 'react'
import { useCart } from '../../context/CartContext'
import { productsAPI } from '../../services/api'
import { FiSearch, FiX } from 'react-icons/fi'

const defaultProducts = [
  { id: 1, name: 'Vitamin D3 60000 IU', price: 299, unit: 'Unit', box: 'Box of 4', image: 'https://via.placeholder.com/300x250?text=Vitamin+D3' },
  { id: 2, name: 'Multivitamin Capsules', price: 499, unit: 'Unit', box: 'Box of 10', image: 'https://via.placeholder.com/300x250?text=Multivitamin' },
  { id: 3, name: 'Calcium Tablets', price: 349, unit: 'Unit', box: 'Box of 6', image: 'https://via.placeholder.com/300x250?text=Calcium' },
  { id: 4, name: 'Omega-3 Fish Oil', price: 599, unit: 'Unit', box: 'Box of 2', image: 'https://via.placeholder.com/300x250?text=Omega+3' },
  { id: 5, name: 'Protein Powder', price: 1299, unit: 'Unit', box: 'Box of 1', image: 'https://via.placeholder.com/300x250?text=Protein' },
  { id: 6, name: 'Iron Supplements', price: 249, unit: 'Unit', box: 'Box of 8', image: 'https://via.placeholder.com/300x250?text=Iron' },
  { id: 7, name: 'B-Complex Tablets', price: 199, unit: 'Unit', box: 'Box of 12', image: 'https://via.placeholder.com/300x250?text=B+Complex' },
  { id: 8, name: 'Zinc Supplements', price: 179, unit: 'Unit', box: 'Box of 15', image: 'https://via.placeholder.com/300x250?text=Zinc' }
]

export default function Products() {
  const { addToCart } = useCart()
  const [products, setProducts] = useState(defaultProducts)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  const hasLoadedRef = useRef(false)

  useEffect(() => {
    // Prevent duplicate loads - only run once
    if (hasLoadedRef.current) return

    const loadProducts = async () => {
      try {
        setLoading(true)
        setError(null)
        
        // Fetch products from API
        const apiProducts = await productsAPI.getAll()
        
        // Normalize API products
        const normalizedApiProducts = apiProducts.map(p => ({
          ...p,
          id: String(p._id || p.id), // Ensure stable string IDs
          price: typeof p.price === 'number' ? p.price : parseFloat(p.price) || 0,
          image: p.image || 'https://via.placeholder.com/300x250?text=Product',
          unit: p.unit || 'Unit',
          box: p.box || 'Box'
        }))
        
        // Combine default products with API products
        const combinedProducts = [
          ...defaultProducts,
          ...normalizedApiProducts
        ]
        
        // Update state only once to prevent multiple re-renders
        setProducts(combinedProducts)
        console.log('✅ Products loaded from API:', apiProducts.length)
        
        // ✅ FIX: Only set hasLoadedRef to true on SUCCESS
        hasLoadedRef.current = true
        
      } catch (error) {
        console.error('❌ Error loading products from API:', error)
        setError('Failed to load products. Using default products.')
        // Keep default products - don't change state
        // ❌ FIX: Do NOT set hasLoadedRef.current = true here
      } finally {
        setLoading(false)
      }
    }

    // Load products once on mount
    loadProducts()
  }, [])

  // Filter products based on search term
  const filteredProducts = useMemo(() => {
    if (!searchTerm.trim()) {
      return products
    }

    const searchLower = searchTerm.toLowerCase().trim()
    
    return products.filter(product => {
      // Search in product name
      const nameMatch = product.name?.toLowerCase().includes(searchLower)
      
      // Search in description (medicine type/genre)
      const descriptionMatch = product.description?.toLowerCase().includes(searchLower)
      
      // Search in unit (medicine type)
      const unitMatch = product.unit?.toLowerCase().includes(searchLower)
      
      // Search in box (medicine type)
      const boxMatch = product.box?.toLowerCase().includes(searchLower)
      
      // Search in price (if user types number)
      const priceMatch = product.price?.toString().includes(searchLower)
      
      return nameMatch || descriptionMatch || unitMatch || boxMatch || priceMatch
    })
  }, [products, searchTerm])

  const clearSearch = () => {
    setSearchTerm('')
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header with Search Bar on Top Right */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
        <div className="flex-1">
          <h1 className="font-poppins text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Our Products
          </h1>
          <div className="text-xs text-gray-600 dark:text-gray-400">
            {searchTerm ? (
              <>
                Showing {filteredProducts.length} of {products.length} products
              </>
            ) : (
              <>
                Total: {products.length} products
              </>
            )}
            {loading && <span className="ml-2 text-blue-500">Loading...</span>}
          </div>
        </div>
        
        {/* Search Bar - Top Right */}
        <div className="w-full md:w-auto md:min-w-[300px]">
          <div className="relative">
            <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 dark:text-gray-500 text-sm" />
            <input
              type="text"
              placeholder="Search medicines..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input-field pl-9 pr-9 py-2 text-sm w-full"
            />
            {searchTerm && (
              <button
                onClick={clearSearch}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
                aria-label="Clear search"
              >
                <FiX className="text-sm" />
              </button>
            )}
          </div>
          {searchTerm && (
            <div className="mt-1 text-xs text-gray-600 dark:text-gray-400">
              Found <span className="font-semibold text-luxury-blue dark:text-blue-400">{filteredProducts.length}</span> matching "{searchTerm}"
            </div>
          )}
        </div>
      </div>

      {error && (
        <div className="bg-yellow-100 dark:bg-yellow-900/20 border border-yellow-400 dark:border-yellow-700 text-yellow-800 dark:text-yellow-200 px-4 py-2 rounded mb-4 text-sm">
          {error}
        </div>
      )}

      {/* Fixed height container to prevent layout shifts */}
      <div className="min-h-[400px]">
        {loading ? (
          <div className="text-center py-12">
            <p className="text-gray-500 dark:text-gray-400 text-lg">Loading products...</p>
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="text-center py-12">
            {searchTerm ? (
              <>
                <p className="text-gray-500 dark:text-gray-400 text-lg mb-2">
                  No products found matching "{searchTerm}"
                </p>
                <button
                  onClick={clearSearch}
                  className="text-luxury-blue dark:text-blue-400 hover:underline font-semibold"
                >
                  Clear search
                </button>
              </>
            ) : (
              <p className="text-gray-500 dark:text-gray-400 text-lg">No products available</p>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                className="product-card cursor-pointer group"
                style={{ minHeight: '280px' }} // Reduced min-height
              >
                {/* Image container with fixed aspect ratio */}
                <div className="relative overflow-hidden" style={{ height: '150px', width: '100%' }}>
                  <span className="absolute top-2 right-2 bg-luxury-blue text-white px-2 py-0.5 rounded text-[10px] font-semibold shadow-md z-10">
                    {product.unit || 'Unit'}
                  </span>
                  <img
                    src={product.image || 'https://via.placeholder.com/300x250?text=Product'}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    loading="lazy"
                    decoding="async"
                    style={{ 
                      display: 'block',
                      aspectRatio: '4/3',
                      objectFit: 'cover'
                    }}
                    onError={(e) => {
                      e.target.src = 'https://via.placeholder.com/300x250?text=Product'
                    }}
                  />
                </div>
                {/* Content container with fixed padding */}
                <div className="p-3" style={{ minHeight: '130px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                  <div>
                    <h3 className="font-poppins text-sm font-semibold text-gray-900 dark:text-white mb-1 line-clamp-2" style={{ minHeight: '40px' }}>
                      {product.name}
                    </h3>
                    <div className="text-lg font-bold text-luxury-blue dark:text-blue-400 mb-2" style={{ minHeight: '24px' }}>
                      ₹{typeof product.price === 'number' ? product.price : parseFloat(product.price) || 0}
                    </div>
                    <div className="flex gap-1.5 mb-2" style={{ minHeight: '20px' }}>
                      <span className="bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 px-2 py-0.5 rounded-full text-[10px] font-medium border dark:border-gray-600">
                        {product.unit || 'Unit'}
                      </span>
                      <span className="bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 px-2 py-0.5 rounded-full text-[10px] font-medium border dark:border-gray-600">
                        {product.box || 'Box'}
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={() => addToCart(product)}
                    className="w-full btn-primary py-1.5 rounded-lg text-sm font-semibold"
                    style={{ minHeight: '36px' }}
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

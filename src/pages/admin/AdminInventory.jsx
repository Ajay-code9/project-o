import { useState, useEffect } from 'react'
import { FiSearch, FiAlertTriangle, FiPackage, FiPlus, FiEdit } from 'react-icons/fi'

export default function AdminInventory() {
  const [products, setProducts] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [lowStockFilter, setLowStockFilter] = useState(false)

  useEffect(() => {
    const adminProducts = JSON.parse(localStorage.getItem('adminProducts') || '[]')
    const defaultProducts = [
      { id: 1, name: 'Vitamin D3 60000 IU', stock: 150, minStock: 50, unit: 'Unit' },
      { id: 2, name: 'Multivitamin Capsules', stock: 200, minStock: 50, unit: 'Unit' },
      { id: 3, name: 'Calcium Tablets', stock: 30, minStock: 50, unit: 'Unit' },
      { id: 4, name: 'Omega-3 Fish Oil', stock: 180, minStock: 50, unit: 'Unit' },
      { id: 5, name: 'Protein Powder', stock: 45, minStock: 50, unit: 'Unit' },
      { id: 6, name: 'Iron Supplements', stock: 220, minStock: 50, unit: 'Unit' },
      { id: 7, name: 'B-Complex Tablets', stock: 25, minStock: 50, unit: 'Unit' },
      { id: 8, name: 'Zinc Supplements', stock: 190, minStock: 50, unit: 'Unit' }
    ]
    
    const allProducts = [
      ...defaultProducts.map(p => ({ ...p, source: 'default' })),
      ...adminProducts.map(p => ({ ...p, stock: p.stock || 100, minStock: p.minStock || 50, source: 'admin' }))
    ]
    setProducts(allProducts)
  }, [])

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name?.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStock = !lowStockFilter || product.stock < product.minStock
    return matchesSearch && matchesStock
  })

  const lowStockProducts = products.filter(p => p.stock < p.minStock).length
  const totalProducts = products.length
  const totalStockValue = products.reduce((sum, p) => sum + (p.stock * (p.price || 0)), 0)

  return (
    <div className="w-full p-4" style={{ width: '100%', maxWidth: '100%', margin: 0, boxSizing: 'border-box' }}>
      <div className="flex justify-between items-center mb-6">
        <h1 className="font-poppins text-4xl font-bold text-gray-900 dark:text-white">
          Inventory Management
        </h1>
        <button className="btn-primary flex items-center gap-2">
          <FiPlus />
          Add Stock
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="card-primary">
          <h3 className="font-poppins text-base font-semibold opacity-90 mb-2">Total Products</h3>
          <div className="text-3xl font-bold mb-1">{totalProducts}</div>
          <div className="text-xs opacity-80">In inventory</div>
        </div>
        <div className="card-primary">
          <h3 className="font-poppins text-base font-semibold opacity-90 mb-2">Low Stock Alert</h3>
          <div className="text-3xl font-bold mb-1 text-yellow-300">{lowStockProducts}</div>
          <div className="text-xs opacity-80">Needs restocking</div>
        </div>
        <div className="card-primary">
          <h3 className="font-poppins text-base font-semibold opacity-90 mb-2">Total Stock Value</h3>
          <div className="text-3xl font-bold mb-1">₹{totalStockValue.toLocaleString()}</div>
          <div className="text-xs opacity-80">Current inventory</div>
        </div>
        <div className="card-primary">
          <h3 className="font-poppins text-base font-semibold opacity-90 mb-2">Avg Stock Level</h3>
          <div className="text-3xl font-bold mb-1">
            {Math.round(products.reduce((sum, p) => sum + p.stock, 0) / products.length) || 0}
          </div>
          <div className="text-xs opacity-80">Per product</div>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="card mb-4">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 text-lg" />
            <input
              type="text"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input-field pl-10"
            />
          </div>
          <button
            onClick={() => setLowStockFilter(!lowStockFilter)}
            className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all flex items-center gap-2 ${
              lowStockFilter
                ? 'bg-yellow-500 text-white shadow-md'
                : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
            }`}
          >
            <FiAlertTriangle />
            Low Stock Only
          </button>
        </div>
      </div>

      {/* Inventory Table */}
      <div className="table-container">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-luxury-blue text-white dark:bg-blue-700">
                <th className="px-6 py-3 text-left rounded-tl-lg font-semibold">Product Name</th>
                <th className="px-6 py-3 text-center font-semibold">Current Stock</th>
                <th className="px-6 py-3 text-center font-semibold">Min Stock</th>
                <th className="px-6 py-3 text-center font-semibold">Status</th>
                <th className="px-6 py-3 text-center font-semibold">Unit</th>
                <th className="px-6 py-3 text-center rounded-tr-lg font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredProducts.map((product, index) => {
                const isLowStock = product.stock < product.minStock
                return (
                  <tr
                    key={product.id}
                    className={`border-b border-gray-200 dark:border-gray-700/50 ${
                      index % 2 === 0 ? 'bg-gray-50 dark:bg-gray-800/30' : ''
                    } ${isLowStock ? 'bg-yellow-50 dark:bg-yellow-900/20' : ''}`}
                  >
                    <td className="px-6 py-4 font-semibold text-gray-900 dark:text-gray-100">{product.name}</td>
                    <td className="px-6 py-4 text-center">
                      <span className={`text-lg font-bold ${isLowStock ? 'text-red-600 dark:text-red-400' : 'text-gray-900 dark:text-gray-100'}`}>
                        {product.stock}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-center text-gray-700 dark:text-gray-300">{product.minStock}</td>
                    <td className="px-6 py-4 text-center">
                      {isLowStock ? (
                        <span className="px-3 py-1 rounded-full text-xs font-semibold bg-red-100 dark:bg-red-900/40 text-red-700 dark:text-red-300 border border-red-300 dark:border-red-700/50 flex items-center gap-1 justify-center">
                          <FiAlertTriangle />
                          Low Stock
                        </span>
                      ) : (
                        <span className="px-3 py-1 rounded-full text-xs font-semibold bg-green-100 dark:bg-green-900/40 text-green-700 dark:text-green-300 border border-green-300 dark:border-green-700/50">
                          In Stock
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-4 text-center text-gray-700 dark:text-gray-300">{product.unit || 'Unit'}</td>
                    <td className="px-6 py-4 text-center">
                      <button className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded-lg text-xs font-semibold transition-all flex items-center gap-1 mx-auto">
                        <FiEdit />
                        Update
                      </button>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}


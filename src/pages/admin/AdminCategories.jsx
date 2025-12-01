import { useState } from 'react'
import { FiSearch, FiPlus, FiEdit, FiTrash2, FiGrid } from 'react-icons/fi'

const categories = [
  { id: 1, name: 'Vitamins & Supplements', description: 'Essential vitamins and dietary supplements', productCount: 45, icon: '💊' },
  { id: 2, name: 'Cardiac Care', description: 'Heart health medications and supplements', productCount: 32, icon: '❤️' },
  { id: 3, name: 'Diabetes Care', description: 'Diabetes management products', productCount: 28, icon: '🩺' },
  { id: 4, name: 'Pain Relief', description: 'Pain management medications', productCount: 35, icon: '🔴' },
  { id: 5, name: "Women's Health", description: 'Specialized healthcare for women', productCount: 22, icon: '👩' },
  { id: 6, name: "Men's Health", description: "Men's wellness products", productCount: 18, icon: '👨' },
  { id: 7, name: 'Digestive Health', description: 'Digestive system care products', productCount: 25, icon: '🌿' },
  { id: 8, name: 'Skin Care', description: 'Dermatological products', productCount: 30, icon: '✨' },
  { id: 9, name: 'Respiratory Care', description: 'Respiratory health medications', productCount: 20, icon: '🫁' },
  { id: 10, name: 'Bone & Joint', description: 'Bone and joint health supplements', productCount: 15, icon: '🦴' }
]

export default function AdminCategories() {
  const [searchTerm, setSearchTerm] = useState('')
  const [categoriesList, setCategoriesList] = useState(categories)

  const filteredCategories = categoriesList.filter(cat =>
    cat.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    cat.description.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const totalCategories = categoriesList.length
  const totalProducts = categoriesList.reduce((sum, cat) => sum + cat.productCount, 0)

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this category?')) {
      setCategoriesList(categoriesList.filter(cat => cat.id !== id))
    }
  }

  return (
    <div className="w-full p-4" style={{ width: '100%', maxWidth: '100%', margin: 0, boxSizing: 'border-box' }}>
      <div className="flex justify-between items-center mb-6">
        <h1 className="font-poppins text-4xl font-bold text-gray-900 dark:text-white">
          Categories Management
        </h1>
        <button className="btn-primary flex items-center gap-2">
          <FiPlus />
          Add Category
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="card-primary">
          <h3 className="font-poppins text-base font-semibold opacity-90 mb-2">Total Categories</h3>
          <div className="text-3xl font-bold mb-1">{totalCategories}</div>
          <div className="text-xs opacity-80">Active categories</div>
        </div>
        <div className="card-primary">
          <h3 className="font-poppins text-base font-semibold opacity-90 mb-2">Total Products</h3>
          <div className="text-3xl font-bold mb-1">{totalProducts}</div>
          <div className="text-xs opacity-80">Across all categories</div>
        </div>
        <div className="card-primary">
          <h3 className="font-poppins text-base font-semibold opacity-90 mb-2">Avg Products/Category</h3>
          <div className="text-3xl font-bold mb-1">{Math.round(totalProducts / totalCategories)}</div>
          <div className="text-xs opacity-80">Per category</div>
        </div>
      </div>

      {/* Search */}
      <div className="card mb-4">
        <div className="relative">
          <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 text-lg" />
          <input
            type="text"
            placeholder="Search categories..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="input-field pl-10"
          />
        </div>
      </div>

      {/* Categories Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCategories.map((category) => (
          <div key={category.id} className="card hover:shadow-xl transition-all">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="text-4xl">{category.icon}</div>
                <div>
                  <h3 className="font-poppins text-lg font-bold text-gray-900 dark:text-white">
                    {category.name}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">{category.description}</p>
                </div>
              </div>
            </div>
            <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-gray-700">
              <div className="flex items-center gap-2 text-gray-700 dark:text-gray-300">
                <FiGrid />
                <span className="font-semibold">{category.productCount} Products</span>
              </div>
              <div className="flex gap-2">
                <button className="bg-blue-500 hover:bg-blue-600 text-white p-2 rounded-lg transition-all">
                  <FiEdit />
                </button>
                <button
                  onClick={() => handleDelete(category.id)}
                  className="bg-red-500 hover:bg-red-600 text-white p-2 rounded-lg transition-all"
                >
                  <FiTrash2 />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}


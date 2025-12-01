import { Link } from 'react-router-dom'

const categories = [
  {
    id: 1,
    name: 'Vitamins & Supplements',
    icon: '💊',
    description: 'Essential vitamins and dietary supplements',
    count: 45
  },
  {
    id: 2,
    name: 'Cardiac Care',
    icon: '❤️',
    description: 'Heart health medications and supplements',
    count: 32
  },
  {
    id: 3,
    name: 'Diabetes Care',
    icon: '🩺',
    description: 'Diabetes management products',
    count: 28
  },
  {
    id: 4,
    name: 'Pain Relief',
    icon: '🔴',
    description: 'Pain management medications',
    count: 35
  },
  {
    id: 5,
    name: 'Women\'s Health',
    icon: '👩',
    description: 'Specialized healthcare for women',
    count: 22
  },
  {
    id: 6,
    name: 'Men\'s Health',
    icon: '👨',
    description: 'Men\'s wellness products',
    count: 18
  },
  {
    id: 7,
    name: 'Digestive Health',
    icon: '🌿',
    description: 'Digestive system care products',
    count: 25
  },
  {
    id: 8,
    name: 'Skin Care',
    icon: '✨',
    description: 'Dermatological products',
    count: 30
  },
  {
    id: 9,
    name: 'Respiratory Care',
    icon: '🫁',
    description: 'Respiratory health medications',
    count: 20
  },
  {
    id: 10,
    name: 'Bone & Joint',
    icon: '🦴',
    description: 'Bone and joint health supplements',
    count: 15
  }
]

export default function Categories() {
  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="font-poppins text-4xl font-bold text-gray-900 dark:text-white mb-4 text-center">
        Product Categories
      </h1>
      <p className="text-gray-600 dark:text-gray-400 text-center text-lg mb-8">
        Browse our wide range of healthcare products by category
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {categories.map((category) => (
          <Link
            key={category.id}
            to="/products"
            className="feature-card group cursor-pointer"
          >
            <div className="text-5xl mb-4 group-hover:scale-110 transition-transform">
              {category.icon}
            </div>
            <h3 className="font-poppins text-lg font-bold mb-2 text-luxury-blue dark:text-blue-400">
              {category.name}
            </h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">
              {category.description}
            </p>
            <div className="bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 px-3 py-1 rounded-full text-xs font-semibold inline-block border dark:border-gray-600">
              {category.count} Products
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}


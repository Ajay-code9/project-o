export default function Home() {
  const features = [
    {
      icon: '🏥',
      title: 'Quality Products',
      description: 'Wide range of premium healthcare and pharmaceutical products'
    },
    {
      icon: '🚚',
      title: 'Fast Delivery',
      description: 'Quick and reliable delivery service across all regions'
    },
    {
      icon: '💊',
      title: 'Trusted Brand',
      description: 'Years of experience in the lifescience industry'
    },
    {
      icon: '📞',
      title: '24/7 Support',
      description: 'Round-the-clock customer support and assistance'
    }
  ]

  return (
    <div className="container mx-auto px-4 py-12">
      {/* Hero Section */}
      <div className="hero-section mb-12">
        <h1 className="font-poppins text-4xl md:text-5xl font-bold mb-4">
          Welcome to Sepjed Lifescience
        </h1>
        <p className="text-xl md:text-2xl text-white/95">
          Premium Healthcare Solutions for a Better Tomorrow
        </p>
      </div>

      {/* Features Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {features.map((feature, index) => (
          <div
            key={index}
            className="feature-card"
          >
            <div className="text-5xl mb-4">
              {feature.icon}
            </div>
            <h3 className="font-poppins text-xl font-bold mb-3 text-luxury-blue dark:text-luxury-blue-light">
              {feature.title}
            </h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
              {feature.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}


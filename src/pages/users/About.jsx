export default function About() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="hero-section mb-12">
        <h1 className="font-poppins text-4xl md:text-5xl font-bold mb-4">
          About Sepjed Lifescience
        </h1>
        <p className="text-xl md:text-2xl text-white/95">
          Your Trusted Partner in Healthcare
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-12">
        <div className="card">
          <h2 className="font-poppins text-2xl font-bold mb-4 text-luxury-blue dark:text-blue-400">Our Mission</h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            To provide high-quality pharmaceutical products and healthcare solutions that improve 
            the quality of life for people worldwide. We are committed to excellence, innovation, 
            and maintaining the highest standards in everything we do.
          </p>
        </div>

        <div className="card">
          <h2 className="font-poppins text-2xl font-bold mb-4 text-luxury-blue dark:text-blue-400">Our Vision</h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            To become a leading global lifescience company recognized for our commitment to 
            quality, innovation, and patient care. We strive to make healthcare accessible 
            and affordable for everyone.
          </p>
        </div>
      </div>

      <div className="card">
        <h2 className="font-poppins text-2xl font-bold mb-6 text-luxury-blue dark:text-blue-400 text-center">Why Choose Us</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="text-4xl mb-3">✅</div>
            <h3 className="font-poppins text-lg font-bold mb-2 text-gray-900 dark:text-white">Quality Assured</h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm">All products meet international quality standards</p>
          </div>
          <div className="text-center">
            <div className="text-4xl mb-3">🔬</div>
            <h3 className="font-poppins text-lg font-bold mb-2 text-gray-900 dark:text-white">Research Driven</h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm">Continuous research and development</p>
          </div>
          <div className="text-center">
            <div className="text-4xl mb-3">🌍</div>
            <h3 className="font-poppins text-lg font-bold mb-2 text-gray-900 dark:text-white">Global Reach</h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm">Serving customers worldwide</p>
          </div>
        </div>
      </div>
    </div>
  )
}


const healthArticles = [
  {
    id: 1,
    title: 'Importance of Vitamin D in Daily Life',
    excerpt: 'Learn how Vitamin D plays a crucial role in maintaining bone health and immune system...',
    category: 'Nutrition',
    date: '2024-01-15',
    readTime: '5 min read'
  },
  {
    id: 2,
    title: 'Managing Diabetes: A Complete Guide',
    excerpt: 'Comprehensive guide on diabetes management, diet tips, and medication adherence...',
    category: 'Disease Management',
    date: '2024-01-12',
    readTime: '8 min read'
  },
  {
    id: 3,
    title: 'Heart Health: Prevention is Better Than Cure',
    excerpt: 'Essential tips for maintaining a healthy heart and preventing cardiovascular diseases...',
    category: 'Cardiac Care',
    date: '2024-01-10',
    readTime: '6 min read'
  },
  {
    id: 4,
    title: 'Understanding Your Prescription Medications',
    excerpt: 'A guide to understanding prescription labels, dosage instructions, and side effects...',
    category: 'Medication Guide',
    date: '2024-01-08',
    readTime: '7 min read'
  },
  {
    id: 5,
    title: 'Winter Wellness: Boosting Your Immunity',
    excerpt: 'Natural ways to strengthen your immune system during the winter season...',
    category: 'Wellness',
    date: '2024-01-05',
    readTime: '5 min read'
  },
  {
    id: 6,
    title: 'Mental Health and Medication Adherence',
    excerpt: 'The connection between mental health and following medication schedules...',
    category: 'Mental Health',
    date: '2024-01-03',
    readTime: '6 min read'
  }
]

export default function HealthInfo() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="hero-section mb-12">
        <h1 className="font-poppins text-4xl md:text-5xl font-bold mb-4">
          Health Information & Articles
        </h1>
        <p className="text-xl md:text-2xl text-white/95">
          Stay informed with expert health advice and medical insights
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {healthArticles.map((article) => (
          <div
            key={article.id}
            className="card cursor-pointer hover:shadow-xl transition-all"
          >
            <div className="flex items-center gap-2 mb-4">
              <span className="bg-luxury-blue/10 text-luxury-blue dark:bg-blue-900/40 dark:text-blue-300 px-3 py-1 rounded-full text-xs font-semibold border dark:border-blue-700/50">
                {article.category}
              </span>
              <span className="text-gray-500 dark:text-gray-400 text-xs">{article.readTime}</span>
            </div>
            <h3 className="font-poppins text-lg font-bold mb-3 text-gray-900 dark:text-gray-100">
              {article.title}
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4 text-sm leading-relaxed">
              {article.excerpt}
            </p>
            <div className="flex items-center justify-between">
              <span className="text-gray-500 dark:text-gray-400 text-xs">{article.date}</span>
              <button className="text-luxury-blue dark:text-blue-400 font-semibold hover:underline text-sm">
                Read More →
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}


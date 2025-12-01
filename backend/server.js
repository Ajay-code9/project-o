import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import mongoose from 'mongoose'
import productRoutes from './routes/products.js'
import userRoutes from './routes/users.js'
import orderRoutes from './routes/orders.js'
import categoryRoutes from './routes/categories.js'
import prescriptionRoutes from './routes/prescriptions.js'
import inventoryRoutes from './routes/inventory.js'
import adminRoutes from './routes/admin.js'
import enquiryRoutes from './routes/enquiries.js'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 5000

// Middleware
app.use(cors())
app.use(express.json({ limit: '50mb' }))
app.use(express.urlencoded({ extended: true, limit: '50mb' }))

// Database Connection
const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/sepjed_lifescience', {
      serverSelectionTimeoutMS: 30000, // 30 seconds
      socketTimeoutMS: 45000, // 45 seconds
      connectTimeoutMS: 30000 // 30 seconds
    })
    console.log('✅ Connected to MongoDB')
    console.log('📊 Database:', conn.connection.db.databaseName)
    console.log('🌐 Host:', conn.connection.host)
    return conn
  } catch (err) {
    console.error('❌ MongoDB connection error:', err.message)
    console.error('💡 Troubleshooting:')
    console.error('   1. Check MONGODB_URI in .env file')
    console.error('   2. Verify Network Access (IP whitelist) in MongoDB Atlas')
    console.error('      → Add 0.0.0.0/0 (Allow Access from Anywhere)')
    console.error('   3. Verify username and password are correct')
    console.error('   4. Check if MongoDB Atlas cluster is running')
    process.exit(1)
  }
}

connectDB()

// Routes
app.use('/api/products', productRoutes)
app.use('/api/users', userRoutes)
app.use('/api/orders', orderRoutes)
app.use('/api/categories', categoryRoutes)
app.use('/api/prescriptions', prescriptionRoutes)
app.use('/api/inventory', inventoryRoutes)
app.use('/api/admin', adminRoutes)
app.use('/api/enquiries', enquiryRoutes)

// Health Check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Server is running' })
})

// Error Handling
app.use((err, req, res, next) => {
  console.error(err.stack)
  res.status(500).json({ error: 'Something went wrong!' })
})

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`)
})


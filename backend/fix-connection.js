// Quick script to test MongoDB connection
import mongoose from 'mongoose'
import dotenv from 'dotenv'

dotenv.config()

const testConnection = async () => {
  console.log('🔍 Testing MongoDB Connection...')
  console.log('📋 Connection String (masked):', process.env.MONGODB_URI?.replace(/:[^:@]+@/, ':****@'))
  
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI, {
      serverSelectionTimeoutMS: 10000
    })
    console.log('✅ Connection SUCCESS!')
    console.log('📊 Database:', conn.connection.db.databaseName)
    console.log('🌐 Host:', conn.connection.host)
    process.exit(0)
  } catch (error) {
    console.error('❌ Connection FAILED!')
    console.error('Error:', error.message)
    
    if (error.message.includes('authentication failed')) {
      console.error('\n💡 Authentication Error - Check:')
      console.error('   1. Username is correct: sepjed_admin')
      console.error('   2. Password matches the one in MongoDB Atlas')
      console.error('   3. Password in .env is NOT URL-encoded manually')
      console.error('   4. Get fresh connection string from Atlas and replace <password>')
    }
    
    process.exit(1)
  }
}

testConnection()



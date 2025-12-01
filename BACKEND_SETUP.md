# Backend Setup Guide for Sepjed Lifescience

## Overview
This guide will help you set up a complete backend for your pharmacy website using Node.js, Express, and MongoDB.

## Prerequisites
- Node.js (v18 or higher)
- MongoDB (local or Atlas cloud)
- npm or yarn

## Step-by-Step Setup

### 1. Install MongoDB

**Option A: Local MongoDB**
```bash
# Windows (using Chocolatey)
choco install mongodb

# Or download from: https://www.mongodb.com/try/download/community
# Start MongoDB service
```

**Option B: MongoDB Atlas (Recommended for beginners)**
1. Go to https://www.mongodb.com/cloud/atlas
2. Create free account
3. Create a free cluster
4. Get connection string (looks like: `mongodb+srv://username:password@cluster.mongodb.net/sepjed_lifescience`)

### 2. Setup Backend

```bash
# Navigate to backend folder
cd backend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Edit .env file and add:
# MONGODB_URI=your_mongodb_connection_string
# JWT_SECRET=your-secret-key-here
# PORT=5000
```

### 3. Start Backend Server

```bash
# Development mode (auto-reload on changes)
npm run dev

# Production mode
npm start
```

Server will run on `http://localhost:5000`

### 4. Connect Frontend to Backend

1. Create `.env` file in root directory:
```
VITE_API_URL=http://localhost:5000/api
```

2. Update frontend code to use API service instead of localStorage

## API Endpoints Summary

### Products
- `GET /api/products` - Get all products
- `POST /api/products` - Create product
- `PUT /api/products/:id` - Update product
- `DELETE /api/products/:id` - Delete product

### Users
- `POST /api/users/register` - Register
- `POST /api/users/login` - Login
- `GET /api/users` - Get all users

### Orders
- `GET /api/orders` - Get all orders
- `POST /api/orders` - Create order
- `PUT /api/orders/:id/status` - Update status

### And more...

## Testing the API

Use Postman or curl to test:

```bash
# Health check
curl http://localhost:5000/api/health

# Get products
curl http://localhost:5000/api/products

# Register user
curl -X POST http://localhost:5000/api/users/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@example.com","phone":"1234567890","password":"password123"}'
```

## Next Steps

1. ✅ Backend server setup
2. ⏳ Connect frontend to API
3. ⏳ Add authentication middleware
4. ⏳ Add image upload functionality
5. ⏳ Add email notifications

## Troubleshooting

**MongoDB Connection Error:**
- Check if MongoDB is running
- Verify connection string in .env
- Check firewall settings

**Port Already in Use:**
- Change PORT in .env file
- Or kill process using port 5000

**Module Not Found:**
- Run `npm install` again
- Check node_modules folder exists



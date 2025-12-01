# Quick Start Guide - Backend Setup

## 🚀 Fast Setup (5 minutes)

### Step 1: Install MongoDB

**Easiest Option - MongoDB Atlas (Cloud, Free):**
1. Go to https://www.mongodb.com/cloud/atlas/register
2. Create free account
3. Create a free cluster (takes 3-5 minutes)
4. Click "Connect" → "Connect your application"
5. Copy the connection string (looks like: `mongodb+srv://username:password@cluster.mongodb.net/`)

**Or Install Local MongoDB:**
- Windows: Download from https://www.mongodb.com/try/download/community
- Or use: `choco install mongodb`

### Step 2: Setup Backend

```bash
# Navigate to backend folder
cd backend

# Install dependencies
npm install

# Create .env file
# Copy the content below and paste in backend/.env
```

**Create `backend/.env` file:**
```env
PORT=5000
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/sepjed_lifescience?retryWrites=true&w=majority
JWT_SECRET=your-super-secret-key-change-this-in-production-12345
NODE_ENV=development
```

**Replace `MONGODB_URI` with your actual MongoDB connection string!**

### Step 3: Start Backend

```bash
# In backend folder
npm run dev
```

You should see:
```
✅ Connected to MongoDB
🚀 Server running on http://localhost:5000
```

### Step 4: Test API

Open browser: `http://localhost:5000/api/health`

Should show: `{"status":"OK","message":"Server is running"}`

### Step 5: Connect Frontend (Optional)

Create `.env` in root folder:
```env
VITE_API_URL=http://localhost:5000/api
```

Then update frontend code to use `src/services/api.js` instead of localStorage.

## ✅ Done!

Your backend is now running! 

**Next Steps:**
- Test API endpoints using Postman
- Update frontend to use API
- Add authentication
- Deploy to production

## 🆘 Troubleshooting

**"Cannot find module" error:**
```bash
cd backend
npm install
```

**"MongoDB connection error":**
- Check your connection string in `.env`
- Make sure MongoDB Atlas cluster is running
- Check if IP address is whitelisted in Atlas

**"Port 5000 already in use":**
- Change `PORT=5001` in `.env`
- Or kill process: `netstat -ano | findstr :5000` then `taskkill /PID <pid> /F`

## 📚 More Info

See `BACKEND_SETUP.md` for detailed documentation.



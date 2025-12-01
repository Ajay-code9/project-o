# MongoDB Connection Fix Guide

## Error: "bad auth : authentication failed"

This means the username or password in your connection string is incorrect.

## Solution Steps:

### Step 1: Get Fresh Connection String from MongoDB Atlas

1. Go to MongoDB Atlas Dashboard
2. Click "Database" → "Connect" on your cluster
3. Select "Connect your application"
4. Copy the connection string (it will have `<password>` placeholder)

### Step 2: Replace Password Correctly

**IMPORTANT:** 
- Do NOT manually URL-encode the password
- MongoDB Atlas connection string already handles encoding
- Just replace `<password>` with your actual password

**Example:**
```
Original from Atlas:
mongodb+srv://sepjed_admin:<password>@cluster0.1ansx.mongodb.net/?retryWrites=true&w=majority

If your password is: MyPass@123#
Replace <password> with: MyPass@123#

Result:
mongodb+srv://sepjed_admin:MyPass@123#@cluster0.1ansx.mongodb.net/sepjed_lifescience?retryWrites=true&w=majority
```

### Step 3: Special Characters in Password

If your password has special characters, MongoDB Atlas will automatically encode them in the connection string. 

**DO NOT manually encode!** Just use the connection string as Atlas provides it after replacing `<password>`.

### Step 4: Update .env File

Update `backend/.env`:
```env
MONGODB_URI=mongodb+srv://sepjed_admin:YOUR_ACTUAL_PASSWORD@cluster0.1ansx.mongodb.net/sepjed_lifescience?retryWrites=true&w=majority
```

Replace `YOUR_ACTUAL_PASSWORD` with your actual database user password (the one you set when creating the user).

### Step 5: Verify Database User

1. Go to MongoDB Atlas → "Database Access"
2. Check if user `sepjed_admin` exists
3. Verify the password is correct
4. If unsure, reset the password:
   - Click "Edit" on the user
   - Click "Edit Password"
   - Set a new password
   - Update `.env` file with new password

### Step 6: Restart Server

```bash
cd backend
npm run dev
```

You should see:
```
✅ Connected to MongoDB
📊 Database: sepjed_lifescience
🌐 Host: cluster0.1ansx.mongodb.net
```

## Common Issues:

1. **Wrong Password**: Make sure you're using the exact password you set for the database user
2. **Manual Encoding**: Don't manually URL-encode - use the password as-is
3. **Username Mismatch**: Verify the username matches exactly (case-sensitive)
4. **Database Name**: Make sure `/sepjed_lifescience` is in the connection string



# Sepjed Lifescience Backend API

Backend server for Sepjed Lifescience pharmacy management system.

## Setup Instructions

### 1. Install Dependencies
```bash
cd backend
npm install
```

### 2. Setup MongoDB

**Option A: Local MongoDB**
- Install MongoDB from https://www.mongodb.com/try/download/community
- Start MongoDB service
- Default connection: `mongodb://localhost:27017/sepjed_lifescience`

**Option B: MongoDB Atlas (Cloud)**
- Create free account at https://www.mongodb.com/cloud/atlas
- Get connection string
- Update `.env` file with your connection string

### 3. Configure Environment
```bash
cp .env.example .env
# Edit .env and add your MongoDB URI and JWT secret
```

### 4. Run Server
```bash
# Development mode (with auto-reload)
npm run dev

# Production mode
npm start
```

Server will run on `http://localhost:5000`

## API Endpoints

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get single product
- `POST /api/products` - Create product (Admin)
- `PUT /api/products/:id` - Update product (Admin)
- `DELETE /api/products/:id` - Delete product (Admin)

### Users
- `POST /api/users/register` - Register new user
- `POST /api/users/login` - Login user
- `GET /api/users` - Get all users (Admin)
- `GET /api/users/:id` - Get single user

### Orders
- `GET /api/orders` - Get all orders
- `GET /api/orders/:id` - Get single order
- `POST /api/orders` - Create new order
- `PUT /api/orders/:id/status` - Update order status
- `DELETE /api/orders/:id` - Delete order

### Categories
- `GET /api/categories` - Get all categories
- `GET /api/categories/:id` - Get single category
- `POST /api/categories` - Create category
- `PUT /api/categories/:id` - Update category
- `DELETE /api/categories/:id` - Delete category

### Prescriptions
- `GET /api/prescriptions` - Get all prescriptions
- `GET /api/prescriptions/:id` - Get single prescription
- `POST /api/prescriptions` - Upload prescription
- `PUT /api/prescriptions/:id/status` - Approve/Reject prescription
- `DELETE /api/prescriptions/:id` - Delete prescription

### Inventory
- `GET /api/inventory` - Get inventory status
- `PUT /api/inventory/:id/stock` - Update product stock

### Admin
- `GET /api/admin/dashboard` - Get dashboard stats
- `GET /api/admin/reports/sales` - Get sales report

## Database Models

- **User**: Customer and admin accounts
- **Product**: Medicine/products catalog
- **Order**: Customer orders
- **Category**: Product categories
- **Prescription**: Uploaded prescriptions

## Next Steps

1. Connect frontend to backend API
2. Replace localStorage with API calls
3. Add authentication middleware
4. Add file upload for images
5. Add email notifications



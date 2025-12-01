# Sepjed Lifescience - Premium Frontend

A premium React + Tailwind CSS application for Sepjed Lifescience featuring a modern, luxurious UI with glassmorphism effects, gradients, and smooth animations.

## Features

### 🎨 Premium UI Design
- **Luxury Blue Theme** with gradient backgrounds
- **Glassmorphism Cards** with backdrop blur effects
- **Soft Shadows** and smooth animations
- **Responsive Design** for all screen sizes
- **Light/Dark Mode** toggle functionality

### 📦 Products Page
- Product grid with hover zoom effects
- Animated card rise on hover
- Unit/Box badges for each product
- Smooth transitions and animations

### 🛒 Shopping Cart
- Real-time cart calculations
- **Auto GST (5%)** calculation
- **Discount code** system (SAVE10, SAVE20, WELCOME)
- **Delivery logic** (Free delivery above ₹1000, else ₹50)
- Animated summary box
- Quantity controls with increment/decrement
- Persistent cart (localStorage)

### 💳 Payment Page
- Razorpay-style payment UI
- Secure payment badge
- Card input form with validation
- Light/Dark mode support
- Frontend-only simulation

### 📄 Invoice Generator
- Professional invoice layout
- Print functionality
- PDF download (via window.print)
- Complete order details
- GST breakdown

### 👨‍💼 Admin Dashboard
- **Statistics Cards** with key metrics
- **Sales Chart** (CSS-based bar chart)
- **Orders Table** with filters
- Status badges (Pending, Completed, Cancelled)
- Product management ready

### 🔗 Footer Features
- Social media links (Facebook, LinkedIn, YouTube, WhatsApp)
- **WhatsApp** direct chat button
- **Google Maps** embed
- **Inquiry Form** for customer queries
- Company information and contact details

## Technologies Used

- **React 18** - UI library
- **Tailwind CSS 3** - Utility-first CSS framework
- **React Router** - Client-side routing
- **Vite** - Build tool and dev server
- **React Icons** - Icon library
- **Google Fonts** - Poppins & Inter fonts
- **LocalStorage** - Cart persistence

## Installation & Setup

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Start development server**:
   ```bash
   npm run dev
   ```

3. **Build for production**:
   ```bash
   npm run build
   ```

4. **Preview production build**:
   ```bash
   npm run preview
   ```

## How to Use

1. **Navigate**: Use the navigation menu to switch between pages
2. **Add Products**: Browse products and click "Add to Cart"
3. **Manage Cart**: Adjust quantities, apply discount codes, proceed to checkout
4. **Payment**: Fill in payment details (simulation only)
5. **Invoice**: View and print/download invoice after payment
6. **Admin**: Access admin dashboard for statistics and order management

## Discount Codes

- `SAVE10` - 10% discount
- `SAVE20` - 20% discount
- `WELCOME` - 15% discount

## Browser Compatibility

Works on all modern browsers:
- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Opera (latest)

## Backend Setup

A complete backend API is now available! See `BACKEND_SETUP.md` for detailed instructions.

**Quick Start:**
```bash
cd backend
npm install
# Setup MongoDB (local or Atlas)
# Create .env file with MONGODB_URI
npm run dev
```

Backend runs on `http://localhost:5000`

**API Features:**
- ✅ Products CRUD
- ✅ User Authentication (Register/Login)
- ✅ Orders Management
- ✅ Categories
- ✅ Prescriptions Upload
- ✅ Inventory Management
- ✅ Admin Dashboard & Reports

## Notes

- Backend is now available - see `backend/` folder
- Frontend can use API service (`src/services/api.js`) instead of localStorage
- Payment processing is **simulated** (no actual payment gateway)
- Product images use placeholder URLs (replace with actual images)
- Google Maps embed URL should be updated with actual location coordinates

## Project Structure

```
src/
├── components/       # Reusable components (Navbar, Footer)
├── context/          # React Context (Cart, Theme)
├── pages/            # Page components (Home, Products, Cart, etc.)
├── App.jsx           # Main app component with routing
├── main.jsx          # Entry point
└── index.css         # Global styles and Tailwind imports
```

## Customization

- Update product data in `src/pages/Products.jsx`
- Modify discount codes in `src/pages/Cart.jsx`
- Change colors in `tailwind.config.js` (luxury-blue theme)
- Update company information in `src/components/Footer.jsx`
- Replace placeholder images with actual product images

## License

This project is created for Sepjed Lifescience.


# Project Setup Guide

## ✅ Project Structure Verified

All files are in place:
- ✅ `package.json` - Dependencies configured
- ✅ `vite.config.js` - Vite configuration
- ✅ `tailwind.config.js` - Tailwind CSS configuration
- ✅ `postcss.config.cjs` - PostCSS configuration
- ✅ `index.html` - Entry HTML file
- ✅ `src/` - All React components and pages

## 🚀 How to Open and Run the Project

### Option 1: Using VS Code (Recommended)

1. **Open VS Code**
2. **File → Open Folder**
3. Navigate to: `C:\Users\Ajay\OneDrive\Desktop\Lifescience`
4. Click "Select Folder"
5. Open terminal in VS Code: `Ctrl + ~` (or Terminal → New Terminal)
6. Run: `npm install` (if not already done)
7. Run: `npm run dev`
8. Open browser: `http://localhost:5173`

### Option 2: Using Terminal/Command Prompt

1. Open PowerShell or Command Prompt
2. Navigate to project:
   ```powershell
   cd "C:\Users\Ajay\OneDrive\Desktop\Lifescience"
   ```
3. Install dependencies (if needed):
   ```powershell
   npm install
   ```
4. Start development server:
   ```powershell
   npm run dev
   ```
5. Open browser: `http://localhost:5173`

### Option 3: Using Other IDEs

- **WebStorm**: File → Open → Select folder
- **Atom**: File → Add Project Folder
- **Sublime Text**: File → Open Folder

## 📋 Quick Start Commands

```bash
# Install dependencies (first time only)
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 🌐 Access the Website

Once `npm run dev` is running, open:
- **Local**: http://localhost:5173
- **Network**: Check terminal for network URL

## 🔧 Troubleshooting

### If port 5173 is already in use:
- The terminal will show a different port (e.g., 5174)
- Use that port number instead

### If you see errors:
1. Delete `node_modules` folder
2. Delete `package-lock.json`
3. Run `npm install` again
4. Run `npm run dev`

### If page is blank:
1. Open browser console (F12)
2. Check for errors
3. Hard refresh: `Ctrl + Shift + R`

## 📁 Project Files

```
Lifescience/
├── src/
│   ├── components/     # Navbar, Footer
│   ├── context/        # Cart, Theme contexts
│   ├── pages/          # Home, Products, Cart, etc.
│   ├── App.jsx         # Main app component
│   ├── main.jsx        # Entry point
│   └── index.css       # Global styles
├── index.html          # HTML template
├── package.json        # Dependencies
├── vite.config.js      # Vite config
├── tailwind.config.js  # Tailwind config
└── postcss.config.cjs  # PostCSS config
```

## ✅ Verification Checklist

- [x] All source files present
- [x] Dependencies installed (node_modules exists)
- [x] Config files properly formatted
- [x] Server can start without errors

## 🎯 Next Steps

1. Open the project in your IDE
2. Run `npm run dev`
3. Open http://localhost:5173 in browser
4. Start developing!



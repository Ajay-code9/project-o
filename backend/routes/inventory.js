import express from 'express'
import Product from '../models/Product.js'

const router = express.Router()

// Get inventory status
router.get('/', async (req, res) => {
  try {
    const { lowStock } = req.query
    const query = {}
    
    if (lowStock === 'true') {
      const products = await Product.find()
      const lowStockProducts = products.filter(p => p.stock < p.minStock)
      return res.json(lowStockProducts)
    }
    
    const products = await Product.find(query).populate('category')
    
    const inventory = {
      totalProducts: products.length,
      totalStockValue: products.reduce((sum, p) => sum + (p.stock * p.price), 0),
      lowStockCount: products.filter(p => p.stock < p.minStock).length,
      products: products.map(p => ({
        id: p._id,
        name: p.name,
        stock: p.stock,
        minStock: p.minStock,
        price: p.price,
        unit: p.unit,
        status: p.stock < p.minStock ? 'low' : 'ok'
      }))
    }
    
    res.json(inventory)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Update product stock
router.put('/:id/stock', async (req, res) => {
  try {
    const { stock, minStock } = req.body
    const product = await Product.findByIdAndUpdate(
      req.params.id,
      { 
        stock: stock !== undefined ? stock : undefined,
        minStock: minStock !== undefined ? minStock : undefined,
        updatedAt: Date.now()
      },
      { new: true, runValidators: true }
    )
    
    if (!product) {
      return res.status(404).json({ error: 'Product not found' })
    }
    res.json(product)
  } catch (error) {
    res.status(400).json({ error: error.message })
  }
})

export default router



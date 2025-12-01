import express from 'express'
import Category from '../models/Category.js'
import Product from '../models/Product.js'

const router = express.Router()

// Get all categories
router.get('/', async (req, res) => {
  try {
    const categories = await Category.find({ status: 'active' }).sort({ name: 1 })
    res.json(categories)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Get single category
router.get('/:id', async (req, res) => {
  try {
    const category = await Category.findById(req.params.id)
    if (!category) {
      return res.status(404).json({ error: 'Category not found' })
    }
    res.json(category)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Create category
router.post('/', async (req, res) => {
  try {
    const category = new Category(req.body)
    await category.save()
    res.status(201).json(category)
  } catch (error) {
    res.status(400).json({ error: error.message })
  }
})

// Update category
router.put('/:id', async (req, res) => {
  try {
    const category = await Category.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    )
    if (!category) {
      return res.status(404).json({ error: 'Category not found' })
    }
    res.json(category)
  } catch (error) {
    res.status(400).json({ error: error.message })
  }
})

// Delete category
router.delete('/:id', async (req, res) => {
  try {
    // Update products to remove this category
    await Product.updateMany({ category: req.params.id }, { $unset: { category: 1 } })
    
    const category = await Category.findByIdAndDelete(req.params.id)
    if (!category) {
      return res.status(404).json({ error: 'Category not found' })
    }
    res.json({ message: 'Category deleted successfully' })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

export default router



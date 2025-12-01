import express from 'express'
import Order from '../models/Order.js'

const router = express.Router()

// Get all orders
router.get('/', async (req, res) => {
  try {
    const { status, userId } = req.query
    const query = {}
    
    if (status) query.status = status
    if (userId) query.user = userId
    
    const orders = await Order.find(query)
      .populate('user', 'name email phone')
      .populate('items.product', 'name image price')
      .sort({ createdAt: -1 })
    
    res.json(orders)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Get single order
router.get('/:id', async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate('user', 'name email phone')
      .populate('items.product')
    
    if (!order) {
      return res.status(404).json({ error: 'Order not found' })
    }
    res.json(order)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Create new order
router.post('/', async (req, res) => {
  try {
    const orderId = `ORD-${Date.now()}`
    const order = new Order({ ...req.body, orderId })
    await order.save()
    
    const populatedOrder = await Order.findById(order._id)
      .populate('user', 'name email phone')
      .populate('items.product')
    
    res.status(201).json(populatedOrder)
  } catch (error) {
    res.status(400).json({ error: error.message })
  }
})

// Update order status
router.put('/:id/status', async (req, res) => {
  try {
    const { status } = req.body
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status, updatedAt: Date.now() },
      { new: true }
    ).populate('user', 'name email phone').populate('items.product')
    
    if (!order) {
      return res.status(404).json({ error: 'Order not found' })
    }
    res.json(order)
  } catch (error) {
    res.status(400).json({ error: error.message })
  }
})

// Delete order
router.delete('/:id', async (req, res) => {
  try {
    const order = await Order.findByIdAndDelete(req.params.id)
    if (!order) {
      return res.status(404).json({ error: 'Order not found' })
    }
    res.json({ message: 'Order deleted successfully' })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

export default router



import express from 'express'
import Order from '../models/Order.js'
import User from '../models/User.js'
import Product from '../models/Product.js'
import Prescription from '../models/Prescription.js'

const router = express.Router()

// Dashboard stats
router.get('/dashboard', async (req, res) => {
  try {
    const totalOrders = await Order.countDocuments()
    const totalRevenue = await Order.aggregate([
      { $match: { status: 'completed' } },
      { $group: { _id: null, total: { $sum: '$grandTotal' } } }
    ])
    const totalProducts = await Product.countDocuments()
    const totalUsers = await User.countDocuments({ role: 'user' })
    const pendingOrders = await Order.countDocuments({ status: 'pending' })
    const pendingPrescriptions = await Prescription.countDocuments({ status: 'pending' })
    
    res.json({
      totalOrders,
      totalRevenue: totalRevenue[0]?.total || 0,
      totalProducts,
      totalUsers,
      pendingOrders,
      pendingPrescriptions
    })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Sales report
router.get('/reports/sales', async (req, res) => {
  try {
    const { startDate, endDate } = req.query
    
    const matchQuery = {}
    if (startDate || endDate) {
      matchQuery.createdAt = {}
      if (startDate) matchQuery.createdAt.$gte = new Date(startDate)
      if (endDate) matchQuery.createdAt.$lte = new Date(endDate)
    }
    
    const salesData = await Order.aggregate([
      { $match: { ...matchQuery, status: 'completed' } },
      {
        $group: {
          _id: { $month: '$createdAt' },
          revenue: { $sum: '$grandTotal' },
          orders: { $sum: 1 }
        }
      },
      { $sort: { _id: 1 } }
    ])
    
    res.json(salesData)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

export default router



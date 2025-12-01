import express from 'express'
import Enquiry from '../models/Enquiry.js'

const router = express.Router()

// Get all enquiries
router.get('/', async (req, res) => {
  try {
    const { status, search } = req.query
    let query = {}
    
    if (status && status !== 'all') {
      query.status = status
    }
    
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
        { phone: { $regex: search, $options: 'i' } },
        { subject: { $regex: search, $options: 'i' } },
        { message: { $regex: search, $options: 'i' } }
      ]
    }
    
    const enquiries = await Enquiry.find(query).sort({ createdAt: -1 })
    res.json(enquiries)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Get single enquiry
router.get('/:id', async (req, res) => {
  try {
    const enquiry = await Enquiry.findById(req.params.id)
    if (!enquiry) {
      return res.status(404).json({ error: 'Enquiry not found' })
    }
    res.json(enquiry)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Create new enquiry
router.post('/', async (req, res) => {
  try {
    const { name, email, phone, subject, message } = req.body
    
    if (!name || !email || !phone || !subject || !message) {
      return res.status(400).json({ error: 'All fields are required' })
    }
    
    const enquiry = new Enquiry({
      name,
      email,
      phone,
      subject,
      message,
      status: 'new'
    })
    
    await enquiry.save()
    res.status(201).json(enquiry)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Update enquiry status
router.put('/:id/status', async (req, res) => {
  try {
    const { status, notes } = req.body
    const updateData = {}
    
    if (status) {
      updateData.status = status
      if (status === 'replied') {
        updateData.repliedAt = new Date()
      }
    }
    
    if (notes !== undefined) {
      updateData.notes = notes
    }
    
    const enquiry = await Enquiry.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true }
    )
    
    if (!enquiry) {
      return res.status(404).json({ error: 'Enquiry not found' })
    }
    
    res.json(enquiry)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Delete enquiry
router.delete('/:id', async (req, res) => {
  try {
    const enquiry = await Enquiry.findByIdAndDelete(req.params.id)
    if (!enquiry) {
      return res.status(404).json({ error: 'Enquiry not found' })
    }
    res.json({ message: 'Enquiry deleted successfully' })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

export default router



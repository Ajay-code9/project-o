import express from 'express'
import Prescription from '../models/Prescription.js'

const router = express.Router()

// Get all prescriptions
router.get('/', async (req, res) => {
  try {
    const { status, userId } = req.query
    const query = {}
    
    if (status) query.status = status
    if (userId) query.user = userId
    
    const prescriptions = await Prescription.find(query)
      .populate('user', 'name email phone')
      .populate('reviewedBy', 'name')
      .sort({ uploadedDate: -1 })
    
    res.json(prescriptions)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Get single prescription
router.get('/:id', async (req, res) => {
  try {
    const prescription = await Prescription.findById(req.params.id)
      .populate('user', 'name email phone')
      .populate('reviewedBy', 'name')
    
    if (!prescription) {
      return res.status(404).json({ error: 'Prescription not found' })
    }
    res.json(prescription)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Upload prescription
router.post('/', async (req, res) => {
  try {
    const prescriptionId = `PRES-${Date.now()}`
    const prescription = new Prescription({ ...req.body, prescriptionId })
    await prescription.save()
    
    const populatedPrescription = await Prescription.findById(prescription._id)
      .populate('user', 'name email phone')
    
    res.status(201).json(populatedPrescription)
  } catch (error) {
    res.status(400).json({ error: error.message })
  }
})

// Update prescription status (Approve/Reject)
router.put('/:id/status', async (req, res) => {
  try {
    const { status, notes, reviewedBy } = req.body
    const prescription = await Prescription.findByIdAndUpdate(
      req.params.id,
      { 
        status, 
        notes, 
        reviewedBy,
        reviewedDate: Date.now(),
        updatedAt: Date.now()
      },
      { new: true }
    ).populate('user', 'name email phone').populate('reviewedBy', 'name')
    
    if (!prescription) {
      return res.status(404).json({ error: 'Prescription not found' })
    }
    res.json(prescription)
  } catch (error) {
    res.status(400).json({ error: error.message })
  }
})

// Delete prescription
router.delete('/:id', async (req, res) => {
  try {
    const prescription = await Prescription.findByIdAndDelete(req.params.id)
    if (!prescription) {
      return res.status(404).json({ error: 'Prescription not found' })
    }
    res.json({ message: 'Prescription deleted successfully' })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

export default router



const express = require('express');
const FinancialRecord = require('../models/FinancialRecord');
const auth = require('../middleware/auth');
const roleCheck = require('../middleware/roleCheck');

const router = express.Router();

// Create record
router.post('/', auth, roleCheck(['write']), async (req, res) => {
  try {
    const { amount, type, category, date, notes } = req.body;
    if (!amount || !type || !category) return res.status(400).json({ message: 'Required fields missing' });
    if (!['income', 'expense'].includes(type)) return res.status(400).json({ message: 'Invalid type' });
    const record = new FinancialRecord({ amount, type, category, date, notes, user: req.user._id });
    await record.save();
    res.status(201).json(record);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Get records with filtering
router.get('/', auth, roleCheck(['read']), async (req, res) => {
  try {
    const { type, category, startDate, endDate } = req.query;
    let filter = { user: req.user._id };
    if (type) filter.type = type;
    if (category) filter.category = category;
    if (startDate && endDate) filter.date = { $gte: new Date(startDate), $lte: new Date(endDate) };
    const records = await FinancialRecord.find(filter).sort({ date: -1 });
    res.json(records);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Update record
router.put('/:id', auth, roleCheck(['write']), async (req, res) => {
  try {
    const record = await FinancialRecord.findOneAndUpdate(
      { _id: req.params.id, user: req.user._id },
      req.body,
      { new: true, runValidators: true }
    );
    if (!record) return res.status(404).json({ message: 'Record not found' });
    res.json(record);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Delete record
router.delete('/:id', auth, roleCheck(['delete']), async (req, res) => {
  try {
    const record = await FinancialRecord.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    if (!record) return res.status(404).json({ message: 'Record not found' });
    res.json({ message: 'Record deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
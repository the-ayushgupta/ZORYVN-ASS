const express = require('express');
const FinancialRecord = require('../models/FinancialRecord');
const auth = require('../middleware/auth');
const roleCheck = require('../middleware/roleCheck');

const router = express.Router();

// Summary
router.get('/summary', auth, roleCheck(['read']), async (req, res) => {
  try {
    const records = await FinancialRecord.find({ user: req.user._id });
    const totalIncome = records.filter(r => r.type === 'income').reduce((sum, r) => sum + r.amount, 0);
    const totalExpense = records.filter(r => r.type === 'expense').reduce((sum, r) => sum + r.amount, 0);
    const netBalance = totalIncome - totalExpense;
    const categoryTotals = records.reduce((acc, r) => {
      acc[r.category] = (acc[r.category] || 0) + r.amount;
      return acc;
    }, {});
    res.json({ totalIncome, totalExpense, netBalance, categoryTotals });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Recent activity
router.get('/recent', auth, roleCheck(['read']), async (req, res) => {
  try {
    const records = await FinancialRecord.find({ user: req.user._id }).sort({ date: -1 }).limit(10);
    res.json(records);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
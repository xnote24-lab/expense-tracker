const express = require('express');
const { body, query } = require('express-validator');
const router = express.Router();
const ctrl = require('../controllers/transactionsController');

// Create
router.post('/', [
  body('type').isIn(['income', 'expense']).withMessage('type must be income or expense'),
  body('amount').isFloat({ gt: 0 }).withMessage('amount must be a positive number'),
  body('date').isISO8601().toDate().withMessage('date must be a valid ISO date')
], ctrl.createTransaction);

// Read list with filters
router.get('/', [
  query('startDate').optional().isISO8601(),
  query('endDate').optional().isISO8601(),
  query('type').optional().isIn(['income', 'expense'])
], ctrl.getTransactions);

// Single
router.get('/:id', ctrl.getTransaction);
router.put('/:id', ctrl.updateTransaction);
router.delete('/:id', ctrl.deleteTransaction);

module.exports = router;

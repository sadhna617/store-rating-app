const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const { authenticate, authorize } = require('../middleware/auth');
const validate = require('../middleware/validate');
const { getStores, rateStore } = require('../controllers/storeController');

// GET /api/stores - accessible to authenticated normal users
router.get('/', authenticate, authorize('user', 'admin'), getStores);

// POST /api/stores/:storeId/rate - only normal users can rate
router.post(
  '/:storeId/rate',
  authenticate,
  authorize('user'),
  [body('rating').isInt({ min: 1, max: 5 }).withMessage('Rating must be between 1 and 5')],
  validate,
  rateStore
);

module.exports = router;

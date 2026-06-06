const express = require('express');
const router = express.Router();
const { authenticate, authorize } = require('../middleware/auth');
const { getDashboard } = require('../controllers/ownerController');

// GET /api/owner/dashboard - only store owners
router.get('/dashboard', authenticate, authorize('store_owner'), getDashboard);

module.exports = router;

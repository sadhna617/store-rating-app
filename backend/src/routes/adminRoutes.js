const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const { authenticate, authorize } = require('../middleware/auth');
const validate = require('../middleware/validate');
const {
  getDashboard,
  getUsers,
  getUserById,
  createUser,
  getStores,
  createStore,
  getRatings,
} = require('../controllers/adminController');

// All admin routes require authentication and admin role
router.use(authenticate, authorize('admin'));

// Dashboard
router.get('/dashboard', getDashboard);

// Users
router.get('/users', getUsers);
router.get('/users/:id', getUserById);
router.post(
  '/users',
  [
    body('name').trim().isLength({ min: 20, max: 60 }).withMessage('Name must be 20–60 characters'),
    body('email').isEmail().normalizeEmail().withMessage('Invalid email format'),
    body('password')
      .isLength({ min: 8, max: 16 })
      .withMessage('Password must be 8–16 characters')
      .matches(/[A-Z]/)
      .withMessage('Password must contain at least one uppercase letter')
      .matches(/[!@#$%^&*(),.?":{}|<>]/)
      .withMessage('Password must contain at least one special character'),
    body('address').optional().isLength({ max: 400 }).withMessage('Address max 400 characters'),
    body('role')
      .isIn(['user', 'store_owner', 'admin'])
      .withMessage('Role must be user, store_owner, or admin'),
  ],
  validate,
  createUser
);

// Stores
router.get('/stores', getStores);
router.post(
  '/stores',
  [
    body('name').trim().isLength({ min: 20, max: 60 }).withMessage('Name must be 20–60 characters'),
    body('email').isEmail().normalizeEmail().withMessage('Invalid email format'),
    body('address').optional().isLength({ max: 400 }).withMessage('Address max 400 characters'),
    body('owner_id').optional().isInt().withMessage('Owner ID must be an integer'),
  ],
  validate,
  createStore
);

// Ratings
router.get('/ratings', getRatings);

module.exports = router;

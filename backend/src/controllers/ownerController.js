const { pool } = require('../config/db');

// GET /api/owner/dashboard - store owner sees their store's raters and average
const getDashboard = async (req, res) => {
  try {
    const ownerId = req.user.id;

    // Get owner's store
    const [stores] = await pool.query(
      'SELECT * FROM stores WHERE owner_id = ?',
      [ownerId]
    );

    if (stores.length === 0) {
      return res.status(404).json({ message: 'No store found for this owner.' });
    }

    const store = stores[0];

    // Get average rating
    const [[{ avg_rating, total_ratings }]] = await pool.query(
      'SELECT COALESCE(AVG(rating), 0) as avg_rating, COUNT(*) as total_ratings FROM ratings WHERE store_id = ?',
      [store.id]
    );

    // Get all users who rated the store
    const [raters] = await pool.query(
      `SELECT u.id, u.name, u.email, r.rating, r.updated_at as rated_at
       FROM ratings r
       JOIN users u ON r.user_id = u.id
       WHERE r.store_id = ?
       ORDER BY r.updated_at DESC`,
      [store.id]
    );

    res.json({
      store: {
        ...store,
        avg_rating: parseFloat(avg_rating).toFixed(1),
        total_ratings,
      },
      raters,
    });
  } catch (err) {
    console.error('Owner dashboard error:', err);
    res.status(500).json({ message: 'Server error.' });
  }
};

module.exports = { getDashboard };

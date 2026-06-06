const { pool } = require('../config/db');

// GET /api/stores - all stores with user's rating (for normal users)
const getStores = async (req, res) => {
  try {
    const { name, address, sort = 'name', order = 'asc' } = req.query;
    const userId = req.user?.id;

    const allowedSort = ['name', 'address', 'avg_rating'];
    const allowedOrder = ['asc', 'desc'];
    const sortCol = allowedSort.includes(sort) ? sort : 'name';
    const sortOrder = allowedOrder.includes(order.toLowerCase()) ? order.toUpperCase() : 'ASC';

    // Use subqueries to avoid cross-join between all-ratings and user-rating
    let query = `
      SELECT
        s.id,
        s.name,
        s.address,
        s.email,
        COALESCE(
          (SELECT AVG(r.rating) FROM ratings r WHERE r.store_id = s.id), 0
        ) AS avg_rating,
        (SELECT COUNT(*) FROM ratings r WHERE r.store_id = s.id) AS total_ratings,
        (SELECT r.rating FROM ratings r WHERE r.store_id = s.id AND r.user_id = ?) AS user_rating
      FROM stores s
      WHERE 1=1
    `;
    const params = [userId || 0];

    if (name)    { query += ' AND s.name LIKE ?';    params.push(`%${name}%`); }
    if (address) { query += ' AND s.address LIKE ?'; params.push(`%${address}%`); }

    query += ` ORDER BY ${sortCol === 'avg_rating' ? 'avg_rating' : `s.${sortCol}`} ${sortOrder}`;

    const [stores] = await pool.query(query, params);
    res.json(stores);
  } catch (err) {
    console.error('Get stores error:', err);
    res.status(500).json({ message: 'Server error.' });
  }
};

// POST /api/stores/:storeId/rate - submit or update rating
const rateStore = async (req, res) => {
  try {
    const { storeId } = req.params;
    const { rating } = req.body;
    const userId = req.user.id;

    if (!rating || rating < 1 || rating > 5) {
      return res.status(400).json({ message: 'Rating must be between 1 and 5.' });
    }

    // Check store exists
    const [stores] = await pool.query('SELECT id FROM stores WHERE id = ?', [storeId]);
    if (stores.length === 0) {
      return res.status(404).json({ message: 'Store not found.' });
    }

    // Upsert rating
    await pool.query(
      `INSERT INTO ratings (store_id, user_id, rating)
       VALUES (?, ?, ?)
       ON DUPLICATE KEY UPDATE rating = VALUES(rating), updated_at = NOW()`,
      [storeId, userId, rating]
    );

    res.json({ message: 'Rating submitted successfully.' });
  } catch (err) {
    console.error('Rate store error:', err);
    res.status(500).json({ message: 'Server error.' });
  }
};

module.exports = { getStores, rateStore };

const bcrypt = require('bcryptjs');
const { pool } = require('../config/db');

// GET /api/admin/dashboard
const getDashboard = async (req, res) => {
  try {
    const [[{ totalUsers }]] = await pool.query(
      "SELECT COUNT(*) as totalUsers FROM users WHERE role != 'admin'"
    );
    const [[{ totalStores }]] = await pool.query('SELECT COUNT(*) as totalStores FROM stores');
    const [[{ totalRatings }]] = await pool.query('SELECT COUNT(*) as totalRatings FROM ratings');

    res.json({ totalUsers, totalStores, totalRatings });
  } catch (err) {
    console.error('Dashboard error:', err);
    res.status(500).json({ message: 'Server error.' });
  }
};

// GET /api/admin/users
const getUsers = async (req, res) => {
  try {
    const { name, email, address, role, sort = 'name', order = 'asc' } = req.query;

    const allowedSort = ['name', 'email', 'address', 'role'];
    const allowedOrder = ['asc', 'desc'];
    const sortCol = allowedSort.includes(sort) ? sort : 'name';
    const sortOrder = allowedOrder.includes(order.toLowerCase()) ? order.toUpperCase() : 'ASC';

    let query = `
      SELECT
        u.id,
        u.name,
        u.email,
        u.address,
        u.role,
        u.created_at,
        MAX(s.id) as store_id,
        MAX(s.name) as store_name,
        COALESCE(AVG(r.rating), 0) as store_avg_rating
      FROM users u
      LEFT JOIN stores s ON s.owner_id = u.id
      LEFT JOIN ratings r ON r.store_id = s.id
      WHERE u.role != 'admin'
    `;
    const params = [];

    if (name)    { query += ' AND u.name LIKE ?';    params.push(`%${name}%`); }
    if (email)   { query += ' AND u.email LIKE ?';   params.push(`%${email}%`); }
    if (address) { query += ' AND u.address LIKE ?'; params.push(`%${address}%`); }
    if (role)    { query += ' AND u.role = ?';       params.push(role); }

    query += ` GROUP BY u.id, u.name, u.email, u.address, u.role, u.created_at
               ORDER BY u.${sortCol} ${sortOrder}`;

    const [users] = await pool.query(query, params);
    res.json(users);
  } catch (err) {
    console.error('Get users error:', err);
    res.status(500).json({ message: 'Server error.' });
  }
};

// GET /api/admin/users/:id
const getUserById = async (req, res) => {
  try {
    const { id } = req.params;
    const [users] = await pool.query(
      `SELECT
        u.id, u.name, u.email, u.address, u.role, u.created_at,
        MAX(s.id) as store_id,
        MAX(s.name) as store_name,
        MAX(s.address) as store_address,
        COALESCE(AVG(r.rating), 0) as store_avg_rating,
        COUNT(r.id) as total_ratings
       FROM users u
       LEFT JOIN stores s ON s.owner_id = u.id
       LEFT JOIN ratings r ON r.store_id = s.id
       WHERE u.id = ?
       GROUP BY u.id, u.name, u.email, u.address, u.role, u.created_at`,
      [id]
    );
    if (users.length === 0) return res.status(404).json({ message: 'User not found.' });
    res.json(users[0]);
  } catch (err) {
    console.error('Get user by id error:', err);
    res.status(500).json({ message: 'Server error.' });
  }
};

// POST /api/admin/users
const createUser = async (req, res) => {
  try {
    const { name, email, password, address, role } = req.body;

    const [existing] = await pool.query('SELECT id FROM users WHERE email = ?', [email]);
    if (existing.length > 0) {
      return res.status(409).json({ message: 'Email is already registered.' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const [result] = await pool.query(
      'INSERT INTO users (name, email, password, address, role) VALUES (?, ?, ?, ?, ?)',
      [name, email.toLowerCase(), hashedPassword, address, role || 'user']
    );

    res.status(201).json({ message: 'User created successfully.', userId: result.insertId });
  } catch (err) {
    console.error('Create user error:', err);
    res.status(500).json({ message: 'Server error.' });
  }
};

// GET /api/admin/stores
const getStores = async (req, res) => {
  try {
    const { name, email, address, sort = 'name', order = 'asc' } = req.query;

    const allowedSort = ['name', 'email', 'address', 'avg_rating'];
    const allowedOrder = ['asc', 'desc'];
    const sortCol = allowedSort.includes(sort) ? sort : 'name';
    const sortOrder = allowedOrder.includes(order.toLowerCase()) ? order.toUpperCase() : 'ASC';

    let query = `
      SELECT
        s.id, s.name, s.email, s.address, s.owner_id, s.created_at,
        MAX(u.name) as owner_name,
        COALESCE(AVG(r.rating), 0) as avg_rating,
        COUNT(r.id) as total_ratings
      FROM stores s
      LEFT JOIN users u ON s.owner_id = u.id
      LEFT JOIN ratings r ON r.store_id = s.id
      WHERE 1=1
    `;
    const params = [];

    if (name)    { query += ' AND s.name LIKE ?';    params.push(`%${name}%`); }
    if (email)   { query += ' AND s.email LIKE ?';   params.push(`%${email}%`); }
    if (address) { query += ' AND s.address LIKE ?'; params.push(`%${address}%`); }

    query += ` GROUP BY s.id, s.name, s.email, s.address, s.owner_id, s.created_at
               ORDER BY ${sortCol === 'avg_rating' ? 'avg_rating' : `s.${sortCol}`} ${sortOrder}`;

    const [stores] = await pool.query(query, params);
    res.json(stores);
  } catch (err) {
    console.error('Get stores error:', err);
    res.status(500).json({ message: 'Server error.' });
  }
};

// POST /api/admin/stores
const createStore = async (req, res) => {
  try {
    const { name, email, address, owner_id } = req.body;

    const [existing] = await pool.query('SELECT id FROM stores WHERE email = ?', [email]);
    if (existing.length > 0) {
      return res.status(409).json({ message: 'Store email already exists.' });
    }

    // Validate owner if provided
    if (owner_id) {
      const [owners] = await pool.query(
        "SELECT id FROM users WHERE id = ? AND role = 'store_owner'",
        [owner_id]
      );
      if (owners.length === 0) {
        return res.status(400).json({ message: 'Invalid owner. Must be a store_owner role user.' });
      }
    }

    const [result] = await pool.query(
      'INSERT INTO stores (name, email, address, owner_id) VALUES (?, ?, ?, ?)',
      [name, email.toLowerCase(), address, owner_id || null]
    );

    res.status(201).json({ message: 'Store created successfully.', storeId: result.insertId });
  } catch (err) {
    console.error('Create store error:', err);
    res.status(500).json({ message: 'Server error.' });
  }
};

// GET /api/admin/ratings
const getRatings = async (req, res) => {
  try {
    const { sort = 'rated_at', order = 'desc' } = req.query;

    const allowedSort = ['store_name', 'user_name', 'rating', 'rated_at'];
    const allowedOrder = ['asc', 'desc'];
    const sortCol = allowedSort.includes(sort) ? sort : 'rated_at';
    const sortOrder = allowedOrder.includes(order.toLowerCase()) ? order.toUpperCase() : 'DESC';

    const sortMap = {
      store_name: 's.name',
      user_name: 'u.name',
      rating: 'r.rating',
      rated_at: 'r.updated_at',
    };

    const query = `
      SELECT
        r.id,
        r.rating,
        r.updated_at as rated_at,
        u.id as user_id,
        u.name as user_name,
        u.email as user_email,
        s.id as store_id,
        s.name as store_name,
        s.address as store_address
      FROM ratings r
      JOIN users u ON r.user_id = u.id
      JOIN stores s ON r.store_id = s.id
      ORDER BY ${sortMap[sortCol]} ${sortOrder}
    `;

    const [ratings] = await pool.query(query);
    res.json(ratings);
  } catch (err) {
    console.error('Get ratings error:', err);
    res.status(500).json({ message: 'Server error.' });
  }
};

module.exports = { getDashboard, getUsers, getUserById, createUser, getStores, createStore, getRatings };

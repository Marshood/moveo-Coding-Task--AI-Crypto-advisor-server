const express = require('express')
const pool = require('../db')
const authenticate = require('../middleware/auth')

const router = express.Router()

 router.get('/me', authenticate, async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT id, name, email, created_at FROM users WHERE id = $1',
      [req.user.sub]
    )

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'User not found' })
    }

    res.json({ user: result.rows[0] })
  } catch (err) {
    console.error('Get user error:', err)
    res.status(500).json({ error: 'Server error' })
  }
})

module.exports = router

const express = require('express')
const { pool } = require('../db/init')
const router = express.Router()

router.post('/', async (req, res) => {
    const { user_id, mood_score, journal_entry } = req.body
    if (!user_id || !mood_score || mood_score < 1 || mood_score > 5) {
        return res.status(400).json({ error: 'Invalid mood data' })
    }
    try {
        const result = await pool.query(
            'INSERT INTO moods (user_id, mood_score, journal_entry) VALUES ($1, $2, $3) RETURNING *',
            [user_id, mood_score, journal_entry || null]
        )
        res.status(201).json(result.rows[0])
    } catch (e) {
        res.status(500).json({ error: 'Failed to save mood' })
    }
})

router.get('/:userId', async (req, res) => {
    const limit = parseInt(req.query.limit) || 100
    try {
        const result = await pool.query(
            'SELECT * FROM moods WHERE user_id = $1 ORDER BY created_at DESC LIMIT $2',
            [req.params.userId, limit]
        )
        res.json(result.rows)
    } catch (e) {
        res.status(500).json({ error: 'Failed to fetch moods' })
    }
})

module.exports = router

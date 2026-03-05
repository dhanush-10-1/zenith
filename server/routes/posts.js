const express = require('express')
const { pool } = require('../db/init')
const router = express.Router()

router.get('/', async (req, res) => {
    const { category } = req.query
    try {
        let result
        if (category && category !== 'All') {
            result = await pool.query(
                'SELECT * FROM posts WHERE category = $1 ORDER BY created_at DESC LIMIT 50',
                [category]
            )
        } else {
            result = await pool.query(
                'SELECT * FROM posts ORDER BY created_at DESC LIMIT 50'
            )
        }

        const posts = result.rows

        for (const post of posts) {
            const reactions = await pool.query(
                'SELECT emoji, COUNT(*) as count FROM reactions WHERE post_id = $1 GROUP BY emoji',
                [post.id]
            )
            post.reactions = {}
            reactions.rows.forEach(r => {
                post.reactions[r.emoji] = parseInt(r.count)
            })
        }

        res.json(posts)
    } catch (e) {
        res.status(500).json({ error: 'Failed to fetch posts' })
    }
})

router.post('/', async (req, res) => {
    const { user_id, content, category } = req.body
    if (!user_id || !content || !content.trim()) {
        return res.status(400).json({ error: 'Invalid post data' })
    }
    try {
        const result = await pool.query(
            'INSERT INTO posts (user_id, content, category) VALUES ($1, $2, $3) RETURNING *',
            [user_id, content.trim(), category || 'Venting']
        )
        res.status(201).json(result.rows[0])
    } catch (e) {
        res.status(500).json({ error: 'Failed to create post' })
    }
})

router.post('/:id/react', async (req, res) => {
    const { user_id, emoji } = req.body
    const postId = req.params.id
    if (!user_id || !emoji) {
        return res.status(400).json({ error: 'Invalid reaction data' })
    }
    try {
        await pool.query(
            'INSERT INTO reactions (post_id, user_id, emoji) VALUES ($1, $2, $3) ON CONFLICT (post_id, user_id, emoji) DO NOTHING',
            [postId, user_id, emoji]
        )
        res.status(201).json({ success: true })
    } catch (e) {
        res.status(500).json({ error: 'Failed to add reaction' })
    }
})

module.exports = router

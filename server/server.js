const express = require('express')
const cors = require('cors')
const { initDB } = require('./db/init')
const moodsRouter = require('./routes/moods')
const postsRouter = require('./routes/posts')

const app = express()
const PORT = process.env.PORT || 3001

app.use(cors())
app.use(express.json())

app.use('/api/moods', moodsRouter)
app.use('/api/posts', postsRouter)

app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() })
})

initDB()
    .then(() => {
        app.listen(PORT, () => {
            console.log(`Zenith server running on http://localhost:${PORT}`)
        })
    })
    .catch(err => {
        console.error('Failed to initialize database:', err.message)
        console.log('Starting server without database...')
        app.listen(PORT, () => {
            console.log(`Zenith server running on http://localhost:${PORT} (no database)`)
        })
    })

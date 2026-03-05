import { useState, useEffect } from 'react'
import { Users, Send, Heart, Smile, Sparkles, Star, Filter } from 'lucide-react'
import './PeerSupport.css'

const API = 'http://localhost:3001/api'

const categories = ['All', 'Stress', 'Anxiety', 'Motivation', 'Gratitude', 'Venting', 'Advice']
const reactionEmojis = [
    { emoji: '❤️', label: 'love' },
    { emoji: '🤗', label: 'hug' },
    { emoji: '💪', label: 'strength' },
    { emoji: '🌟', label: 'star' },
]

function PeerSupport({ user }) {
    const [posts, setPosts] = useState([])
    const [newPost, setNewPost] = useState('')
    const [category, setCategory] = useState('Venting')
    const [filterCat, setFilterCat] = useState('All')
    const [submitting, setSubmitting] = useState(false)

    const fetchPosts = () => {
        const url = filterCat === 'All' ? `${API}/posts` : `${API}/posts?category=${filterCat}`
        fetch(url)
            .then(r => r.ok ? r.json() : [])
            .then(setPosts)
            .catch(() => { })
    }

    useEffect(() => { fetchPosts() }, [filterCat])

    const handleSubmit = async () => {
        if (!newPost.trim()) return
        setSubmitting(true)
        try {
            await fetch(`${API}/posts`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    user_id: user.id,
                    content: newPost.trim(),
                    category
                })
            })
            setNewPost('')
            fetchPosts()
        } catch (e) { }
        setSubmitting(false)
    }

    const handleReaction = async (postId, emoji) => {
        try {
            await fetch(`${API}/posts/${postId}/react`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ user_id: user.id, emoji })
            })
            fetchPosts()
        } catch (e) { }
    }

    const timeAgo = (date) => {
        const seconds = Math.floor((new Date() - new Date(date)) / 1000)
        if (seconds < 60) return 'just now'
        if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`
        if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`
        return `${Math.floor(seconds / 86400)}d ago`
    }

    return (
        <div className="page-container">
            <div className="page-header">
                <h1>Peer Support Wall</h1>
                <p>Share your feelings anonymously. You're not alone.</p>
            </div>

            <div className="peer-compose card">
                <textarea
                    value={newPost}
                    onChange={e => setNewPost(e.target.value)}
                    placeholder="Share what's on your mind... everything here is anonymous 💜"
                    rows={3}
                    maxLength={500}
                />
                <div className="peer-compose-footer">
                    <div className="peer-compose-category">
                        {categories.filter(c => c !== 'All').map(c => (
                            <button
                                key={c}
                                className={`peer-cat-btn ${category === c ? 'peer-cat-btn--active' : ''}`}
                                onClick={() => setCategory(c)}
                            >
                                {c}
                            </button>
                        ))}
                    </div>
                    <div className="peer-compose-actions">
                        <span className="peer-char-count">{newPost.length}/500</span>
                        <button
                            className="btn btn-primary"
                            onClick={handleSubmit}
                            disabled={!newPost.trim() || submitting}
                        >
                            <Send size={16} />
                            {submitting ? 'Posting...' : 'Share'}
                        </button>
                    </div>
                </div>
            </div>

            <div className="peer-filters">
                <Filter size={16} />
                {categories.map(c => (
                    <button
                        key={c}
                        className={`peer-filter ${filterCat === c ? 'peer-filter--active' : ''}`}
                        onClick={() => setFilterCat(c)}
                    >
                        {c}
                    </button>
                ))}
            </div>

            <div className="peer-posts">
                {posts.length === 0 ? (
                    <div className="peer-empty card">
                        <Users size={40} />
                        <h3>No posts yet</h3>
                        <p>Be the first to share. Your words might help someone.</p>
                    </div>
                ) : (
                    posts.map((post, i) => (
                        <div key={post.id} className="peer-post card" style={{ animationDelay: `${i * 0.05}s` }}>
                            <div className="peer-post-header">
                                <div className="peer-post-avatar">
                                    <Smile size={16} />
                                </div>
                                <span className="peer-post-author">Anonymous Student</span>
                                <span className="peer-post-badge">{post.category}</span>
                                <span className="peer-post-time">{timeAgo(post.created_at)}</span>
                            </div>
                            <p className="peer-post-content">{post.content}</p>
                            <div className="peer-post-reactions">
                                {reactionEmojis.map(r => {
                                    const count = post.reactions?.[r.emoji] || 0
                                    return (
                                        <button
                                            key={r.emoji}
                                            className={`peer-reaction ${count > 0 ? 'peer-reaction--active' : ''}`}
                                            onClick={() => handleReaction(post.id, r.emoji)}
                                            title={r.label}
                                        >
                                            {r.emoji} {count > 0 && <span>{count}</span>}
                                        </button>
                                    )
                                })}
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    )
}

export default PeerSupport

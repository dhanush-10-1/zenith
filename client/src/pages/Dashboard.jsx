import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import {
    SmilePlus,
    Wind,
    MessageCircleHeart,
    Users,
    BookHeart,
    TrendingUp,
    Sunrise,
    Sun,
    Moon,
    Sparkles
} from 'lucide-react'
import './Dashboard.css'

const API = 'http://localhost:3001/api'

const quickActions = [
    { path: '/mood', icon: SmilePlus, label: 'Log Mood', color: '#8b5cf6', desc: 'Track how you feel' },
    { path: '/relief', icon: Wind, label: 'Stress Relief', color: '#2dd4bf', desc: 'Breathing & exercises' },
    { path: '/chat', icon: MessageCircleHeart, label: 'Chat Support', color: '#f472b6', desc: 'Talk it out' },
    { path: '/peers', icon: Users, label: 'Peer Support', color: '#60a5fa', desc: 'Connect anonymously' },
    { path: '/resources', icon: BookHeart, label: 'Resources', color: '#34d399', desc: 'Help & guidance' },
]

const affirmations = [
    "You are doing better than you think.",
    "It's okay to take things one step at a time.",
    "Your feelings are valid, and so are you.",
    "Small progress is still progress.",
    "You don't have to have it all figured out.",
    "Be gentle with yourself today.",
    "You are enough, exactly as you are.",
    "This moment will pass. You are resilient.",
    "Taking a break is not giving up.",
    "You deserve kindness — especially from yourself."
]

const moodEmojis = { 1: '😢', 2: '😟', 3: '😐', 4: '😊', 5: '😄' }

function getGreeting() {
    const hour = new Date().getHours()
    if (hour < 12) return { text: 'Good Morning', icon: Sunrise }
    if (hour < 18) return { text: 'Good Afternoon', icon: Sun }
    return { text: 'Good Evening', icon: Moon }
}

function Dashboard({ user }) {
    const navigate = useNavigate()
    const greeting = getGreeting()
    const GreetingIcon = greeting.icon
    const [affirmation] = useState(() => affirmations[Math.floor(Math.random() * affirmations.length)])
    const [recentMoods, setRecentMoods] = useState([])
    const [streak, setStreak] = useState(0)

    useEffect(() => {
        fetch(`${API}/moods/${user.id}?limit=7`)
            .then(r => r.ok ? r.json() : [])
            .then(data => {
                setRecentMoods(data)
                let s = 0
                const today = new Date()
                for (let i = 0; i < data.length; i++) {
                    const d = new Date(data[i].created_at)
                    const diff = Math.floor((today - d) / (1000 * 60 * 60 * 24))
                    if (diff <= i + 1) s++
                    else break
                }
                setStreak(s)
            })
            .catch(() => { })
    }, [user.id])

    const avgMood = recentMoods.length > 0
        ? (recentMoods.reduce((sum, m) => sum + m.mood_score, 0) / recentMoods.length).toFixed(1)
        : null

    return (
        <div className="page-container">
            <div className="dashboard-greeting">
                <div className="dashboard-greeting-text">
                    <div className="dashboard-greeting-label">
                        <GreetingIcon size={20} />
                        <span>{greeting.text}</span>
                    </div>
                    <h1>{user.nickname || 'Anonymous'}</h1>
                </div>
                <div className="dashboard-streak" title="Check-in streak">
                    <Sparkles size={18} />
                    <span>{streak} day streak</span>
                </div>
            </div>

            <div className="dashboard-affirmation card">
                <p>"{affirmation}"</p>
            </div>

            {recentMoods.length > 0 && (
                <div className="dashboard-mood-summary card">
                    <div className="dashboard-mood-summary-header">
                        <TrendingUp size={20} />
                        <h3>Your Recent Mood</h3>
                    </div>
                    <div className="dashboard-mood-dots">
                        {recentMoods.slice(0, 7).reverse().map((m, i) => (
                            <div key={i} className="dashboard-mood-dot" title={`Score: ${m.mood_score}`}>
                                <span className="dashboard-mood-emoji">{moodEmojis[m.mood_score] || '😐'}</span>
                                <span className="dashboard-mood-day">
                                    {new Date(m.created_at).toLocaleDateString('en', { weekday: 'short' })}
                                </span>
                            </div>
                        ))}
                    </div>
                    {avgMood && (
                        <p className="dashboard-mood-avg">
                            Average mood: <strong>{avgMood}/5</strong> {moodEmojis[Math.round(avgMood)]}
                        </p>
                    )}
                </div>
            )}

            <h2 className="dashboard-section-title">Quick Actions</h2>
            <div className="dashboard-actions">
                {quickActions.map(action => (
                    <button
                        key={action.path}
                        className="dashboard-action card"
                        onClick={() => navigate(action.path)}
                    >
                        <div className="dashboard-action-icon" style={{ background: `${action.color}20`, color: action.color }}>
                            <action.icon size={24} />
                        </div>
                        <div className="dashboard-action-text">
                            <h3>{action.label}</h3>
                            <p>{action.desc}</p>
                        </div>
                    </button>
                ))}
            </div>
        </div>
    )
}

export default Dashboard

import { useState, useEffect } from 'react'
import { Line } from 'react-chartjs-2'
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Filler,
    Tooltip
} from 'chart.js'
import { CalendarDays, Send } from 'lucide-react'
import './MoodTracker.css'

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Filler, Tooltip)

const API = 'http://localhost:3001/api'

const moods = [
    { score: 1, emoji: '😢', label: 'Awful', color: '#f87171' },
    { score: 2, emoji: '😟', label: 'Bad', color: '#fb923c' },
    { score: 3, emoji: '😐', label: 'Okay', color: '#fbbf24' },
    { score: 4, emoji: '😊', label: 'Good', color: '#34d399' },
    { score: 5, emoji: '😄', label: 'Great', color: '#8b5cf6' },
]

function MoodTracker({ user }) {
    const [selectedMood, setSelectedMood] = useState(null)
    const [journal, setJournal] = useState('')
    const [moodHistory, setMoodHistory] = useState([])
    const [submitting, setSubmitting] = useState(false)
    const [submitted, setSubmitted] = useState(false)

    const fetchMoods = () => {
        fetch(`${API}/moods/${user.id}`)
            .then(r => r.ok ? r.json() : [])
            .then(setMoodHistory)
            .catch(() => { })
    }

    useEffect(() => { fetchMoods() }, [user.id])

    const handleSubmit = async () => {
        if (!selectedMood) return
        setSubmitting(true)
        try {
            await fetch(`${API}/moods`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    user_id: user.id,
                    mood_score: selectedMood,
                    journal_entry: journal.trim() || null
                })
            })
            setSubmitted(true)
            setSelectedMood(null)
            setJournal('')
            fetchMoods()
            setTimeout(() => setSubmitted(false), 3000)
        } catch (e) { }
        setSubmitting(false)
    }

    const chartData = {
        labels: moodHistory.slice(0, 30).reverse().map(m =>
            new Date(m.created_at).toLocaleDateString('en', { month: 'short', day: 'numeric' })
        ),
        datasets: [{
            data: moodHistory.slice(0, 30).reverse().map(m => m.mood_score),
            borderColor: '#8b5cf6',
            backgroundColor: 'rgba(139, 92, 246, 0.1)',
            fill: true,
            tension: 0.4,
            pointBackgroundColor: '#8b5cf6',
            pointBorderColor: '#0f0e17',
            pointBorderWidth: 2,
            pointRadius: 5,
            pointHoverRadius: 8,
        }]
    }

    const chartOptions = {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
            y: {
                min: 0.5,
                max: 5.5,
                ticks: {
                    stepSize: 1,
                    color: '#6b6980',
                    callback: v => moods.find(m => m.score === v)?.emoji || '',
                    font: { size: 16 }
                },
                grid: { color: 'rgba(255,255,255,0.04)' }
            },
            x: {
                ticks: { color: '#6b6980', font: { size: 11 } },
                grid: { display: false }
            }
        },
        plugins: {
            tooltip: {
                backgroundColor: '#1a1a2e',
                titleColor: '#e8e6f0',
                bodyColor: '#a7a5b5',
                borderColor: 'rgba(255,255,255,0.1)',
                borderWidth: 1,
                cornerRadius: 8,
                padding: 12,
                callbacks: {
                    label: ctx => {
                        const m = moods.find(m => m.score === ctx.raw)
                        return m ? `${m.emoji} ${m.label}` : ctx.raw
                    }
                }
            },
            legend: { display: false }
        }
    }

    return (
        <div className="page-container">
            <div className="page-header">
                <h1>Mood Tracker</h1>
                <p>How are you feeling right now? Check in with yourself.</p>
            </div>

            <div className="mood-checkin card">
                <h3>How are you feeling?</h3>
                <div className="mood-options">
                    {moods.map(m => (
                        <button
                            key={m.score}
                            className={`mood-option ${selectedMood === m.score ? 'mood-option--selected' : ''}`}
                            onClick={() => setSelectedMood(m.score)}
                            style={selectedMood === m.score ? { borderColor: m.color, boxShadow: `0 0 20px ${m.color}30` } : {}}
                        >
                            <span className="mood-option-emoji">{m.emoji}</span>
                            <span className="mood-option-label">{m.label}</span>
                        </button>
                    ))}
                </div>

                <textarea
                    className="mood-journal"
                    placeholder="Want to write about it? (optional)"
                    value={journal}
                    onChange={(e) => setJournal(e.target.value)}
                    rows={3}
                />

                <button
                    className="btn btn-primary mood-submit"
                    onClick={handleSubmit}
                    disabled={!selectedMood || submitting}
                >
                    <Send size={18} />
                    {submitting ? 'Saving...' : submitted ? 'Saved!' : 'Log Mood'}
                </button>

                {submitted && (
                    <p className="mood-success">Your mood has been recorded. Take care of yourself! 💜</p>
                )}
            </div>

            {moodHistory.length > 0 && (
                <div className="mood-chart card">
                    <div className="mood-chart-header">
                        <CalendarDays size={20} />
                        <h3>Mood History</h3>
                        <span className="badge">{moodHistory.length} entries</span>
                    </div>
                    <div className="mood-chart-container">
                        <Line data={chartData} options={chartOptions} />
                    </div>
                </div>
            )}

            {moodHistory.length > 0 && (
                <div className="mood-entries">
                    <h3>Recent Entries</h3>
                    {moodHistory.slice(0, 10).map((entry, i) => (
                        <div key={i} className="mood-entry card" style={{ animationDelay: `${i * 0.05}s` }}>
                            <div className="mood-entry-left">
                                <span className="mood-entry-emoji">
                                    {moods.find(m => m.score === entry.mood_score)?.emoji}
                                </span>
                                <div>
                                    <span className="mood-entry-label">
                                        {moods.find(m => m.score === entry.mood_score)?.label}
                                    </span>
                                    <span className="mood-entry-date">
                                        {new Date(entry.created_at).toLocaleDateString('en', {
                                            weekday: 'short', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit'
                                        })}
                                    </span>
                                </div>
                            </div>
                            {entry.journal_entry && (
                                <p className="mood-entry-journal">{entry.journal_entry}</p>
                            )}
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}

export default MoodTracker

import { useState, useEffect, useRef } from 'react'
import { Wind, Eye, Timer, PenLine, Play, Pause, RotateCcw } from 'lucide-react'
import './StressRelief.css'

const groundingSteps = [
    { count: 5, sense: 'SEE', prompt: 'Name 5 things you can see right now', color: '#8b5cf6' },
    { count: 4, sense: 'TOUCH', prompt: 'Name 4 things you can touch', color: '#60a5fa' },
    { count: 3, sense: 'HEAR', prompt: 'Name 3 things you can hear', color: '#2dd4bf' },
    { count: 2, sense: 'SMELL', prompt: 'Name 2 things you can smell', color: '#f472b6' },
    { count: 1, sense: 'TASTE', prompt: 'Name 1 thing you can taste', color: '#fbbf24' },
]

function BreathingExercise() {
    const [active, setActive] = useState(false)
    const [phase, setPhase] = useState('inhale')
    const [count, setCount] = useState(4)
    const intervalRef = useRef(null)
    const phaseRef = useRef('inhale')
    const countRef = useRef(4)

    const phases = { inhale: { duration: 4, next: 'hold', label: 'Breathe In' }, hold: { duration: 7, next: 'exhale', label: 'Hold' }, exhale: { duration: 8, next: 'inhale', label: 'Breathe Out' } }

    const start = () => {
        setActive(true)
        phaseRef.current = 'inhale'
        countRef.current = 4
        setPhase('inhale')
        setCount(4)
        intervalRef.current = setInterval(() => {
            countRef.current--
            if (countRef.current <= 0) {
                const next = phases[phaseRef.current].next
                phaseRef.current = next
                countRef.current = phases[next].duration
                setPhase(next)
            }
            setCount(countRef.current)
        }, 1000)
    }

    const stop = () => {
        setActive(false)
        clearInterval(intervalRef.current)
        setPhase('inhale')
        setCount(4)
    }

    useEffect(() => () => clearInterval(intervalRef.current), [])

    return (
        <div className="breathing card">
            <div className="breathing-header">
                <Wind size={22} />
                <h3>4-7-8 Breathing</h3>
            </div>
            <p className="breathing-desc">A calming technique: inhale 4s, hold 7s, exhale 8s</p>
            <div className="breathing-visual">
                <div className={`breathing-circle ${active ? `breathing-circle--${phase}` : ''}`}>
                    <span className="breathing-count">{active ? count : ''}</span>
                    <span className="breathing-label">{active ? phases[phase].label : 'Ready'}</span>
                </div>
            </div>
            <button className="btn btn-primary" onClick={active ? stop : start}>
                {active ? <><Pause size={18} /> Stop</> : <><Play size={18} /> Start</>}
            </button>
        </div>
    )
}

function GroundingExercise() {
    const [currentStep, setCurrentStep] = useState(0)
    const [started, setStarted] = useState(false)
    const [items, setItems] = useState([])
    const [input, setInput] = useState('')

    const step = groundingSteps[currentStep]

    const addItem = () => {
        if (!input.trim()) return
        const newItems = [...items, input.trim()]
        setItems(newItems)
        setInput('')
        if (newItems.length >= step.count) {
            setTimeout(() => {
                if (currentStep < groundingSteps.length - 1) {
                    setCurrentStep(prev => prev + 1)
                    setItems([])
                } else {
                    setStarted(false)
                    setCurrentStep(0)
                    setItems([])
                }
            }, 800)
        }
    }

    const reset = () => {
        setStarted(false)
        setCurrentStep(0)
        setItems([])
        setInput('')
    }

    return (
        <div className="grounding card">
            <div className="grounding-header">
                <Eye size={22} />
                <h3>5-4-3-2-1 Grounding</h3>
            </div>
            <p className="grounding-desc">Use your senses to bring yourself to the present moment</p>

            {!started ? (
                <button className="btn btn-primary" onClick={() => setStarted(true)}>
                    <Play size={18} /> Begin Exercise
                </button>
            ) : (
                <div className="grounding-active">
                    <div className="grounding-step" style={{ borderColor: step.color }}>
                        <div className="grounding-step-badge" style={{ background: step.color }}>
                            {step.count - items.length} left
                        </div>
                        <h4 style={{ color: step.color }}>{step.sense}</h4>
                        <p>{step.prompt}</p>

                        <div className="grounding-items">
                            {items.map((item, i) => (
                                <span key={i} className="grounding-item" style={{ background: `${step.color}20`, color: step.color }}>
                                    {item}
                                </span>
                            ))}
                        </div>

                        {items.length < step.count && (
                            <div className="grounding-input">
                                <input
                                    type="text"
                                    value={input}
                                    onChange={e => setInput(e.target.value)}
                                    onKeyDown={e => e.key === 'Enter' && addItem()}
                                    placeholder={`Type something you can ${step.sense.toLowerCase()}...`}
                                    autoFocus
                                />
                            </div>
                        )}
                    </div>

                    <div className="grounding-progress">
                        {groundingSteps.map((s, i) => (
                            <div
                                key={i}
                                className={`grounding-dot ${i < currentStep ? 'grounding-dot--done' : i === currentStep ? 'grounding-dot--active' : ''}`}
                                style={{ background: i <= currentStep ? s.color : undefined }}
                            />
                        ))}
                    </div>

                    <button className="btn btn-ghost" onClick={reset}>
                        <RotateCcw size={16} /> Reset
                    </button>
                </div>
            )}
        </div>
    )
}

function MeditationTimer() {
    const [duration, setDuration] = useState(5)
    const [timeLeft, setTimeLeft] = useState(null)
    const [running, setRunning] = useState(false)
    const intervalRef = useRef(null)

    const start = () => {
        setTimeLeft(duration * 60)
        setRunning(true)
        intervalRef.current = setInterval(() => {
            setTimeLeft(prev => {
                if (prev <= 1) {
                    clearInterval(intervalRef.current)
                    setRunning(false)
                    return 0
                }
                return prev - 1
            })
        }, 1000)
    }

    const stop = () => {
        clearInterval(intervalRef.current)
        setRunning(false)
        setTimeLeft(null)
    }

    useEffect(() => () => clearInterval(intervalRef.current), [])

    const formatTime = (s) => {
        const m = Math.floor(s / 60)
        const sec = s % 60
        return `${m}:${sec.toString().padStart(2, '0')}`
    }

    return (
        <div className="meditation card">
            <div className="meditation-header">
                <Timer size={22} />
                <h3>Meditation Timer</h3>
            </div>
            <p className="meditation-desc">Take a moment to sit quietly and breathe</p>

            {!running && timeLeft === null && (
                <div className="meditation-setup">
                    <div className="meditation-durations">
                        {[1, 3, 5, 10].map(d => (
                            <button
                                key={d}
                                className={`meditation-dur ${duration === d ? 'meditation-dur--active' : ''}`}
                                onClick={() => setDuration(d)}
                            >
                                {d} min
                            </button>
                        ))}
                    </div>
                    <button className="btn btn-primary" onClick={start}>
                        <Play size={18} /> Start
                    </button>
                </div>
            )}

            {(running || timeLeft !== null) && (
                <div className="meditation-active">
                    <div className="meditation-timer-display">
                        <svg className="meditation-ring" viewBox="0 0 120 120">
                            <circle cx="60" cy="60" r="54" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="4" />
                            <circle
                                cx="60" cy="60" r="54" fill="none" stroke="#8b5cf6" strokeWidth="4"
                                strokeDasharray={339.292}
                                strokeDashoffset={339.292 * (1 - (timeLeft || 0) / (duration * 60))}
                                strokeLinecap="round"
                                style={{ transition: 'stroke-dashoffset 1s linear' }}
                            />
                        </svg>
                        <span className="meditation-time">{formatTime(timeLeft || 0)}</span>
                    </div>
                    {timeLeft === 0 ? (
                        <div className="meditation-done">
                            <p>Session complete. Well done! 🧘</p>
                            <button className="btn btn-secondary" onClick={() => setTimeLeft(null)}>Done</button>
                        </div>
                    ) : (
                        <button className="btn btn-secondary" onClick={stop}>
                            <Pause size={18} /> Stop
                        </button>
                    )}
                </div>
            )}
        </div>
    )
}

function Journaling() {
    const [text, setText] = useState(() => localStorage.getItem('zenith_journal') || '')

    useEffect(() => {
        const timer = setTimeout(() => localStorage.setItem('zenith_journal', text), 500)
        return () => clearTimeout(timer)
    }, [text])

    return (
        <div className="journaling card">
            <div className="journaling-header">
                <PenLine size={22} />
                <h3>Free Write</h3>
            </div>
            <p className="journaling-desc">Write your thoughts freely. Auto-saved locally.</p>
            <textarea
                className="journaling-textarea"
                value={text}
                onChange={e => setText(e.target.value)}
                placeholder="Start writing... your thoughts are safe here."
                rows={8}
            />
            <div className="journaling-footer">
                <span>{text.length} characters</span>
                <button className="btn btn-ghost" onClick={() => { setText(''); localStorage.removeItem('zenith_journal') }}>
                    Clear
                </button>
            </div>
        </div>
    )
}

function StressRelief() {
    return (
        <div className="page-container">
            <div className="page-header">
                <h1>Stress Relief Toolkit</h1>
                <p>Quick exercises to help you feel grounded and calm</p>
            </div>
            <div className="relief-grid">
                <BreathingExercise />
                <GroundingExercise />
                <MeditationTimer />
                <Journaling />
            </div>
        </div>
    )
}

export default StressRelief

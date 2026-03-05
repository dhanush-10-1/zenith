import { useState } from 'react'
import { Sparkles, Shield, Heart, ArrowRight } from 'lucide-react'
import './Welcome.css'

function Welcome({ onLogin }) {
    const [nickname, setNickname] = useState('')
    const [step, setStep] = useState('landing')

    const handleEnter = () => {
        const userId = 'anon_' + Date.now() + '_' + Math.random().toString(36).substring(2, 8)
        onLogin({
            id: userId,
            nickname: nickname.trim() || 'Anonymous',
            createdAt: new Date().toISOString()
        })
    }

    return (
        <div className="welcome">
            <div className="welcome-bg">
                <div className="welcome-orb welcome-orb--1" />
                <div className="welcome-orb welcome-orb--2" />
                <div className="welcome-orb welcome-orb--3" />
            </div>

            <div className="welcome-content">
                {step === 'landing' ? (
                    <div className="welcome-hero">
                        <div className="welcome-icon">
                            <Sparkles size={40} />
                        </div>
                        <h1>Zenith</h1>
                        <p className="welcome-tagline">Your safe space for mental wellness</p>
                        <p className="welcome-desc">
                            A micro support platform designed for students. Track your mood,
                            find instant stress relief, chat with a supportive companion,
                            and connect with peers — all anonymously.
                        </p>

                        <div className="welcome-features">
                            <div className="welcome-feature">
                                <Shield size={20} />
                                <span>100% Anonymous</span>
                            </div>
                            <div className="welcome-feature">
                                <Heart size={20} />
                                <span>Judgment-Free Zone</span>
                            </div>
                            <div className="welcome-feature">
                                <Sparkles size={20} />
                                <span>Instant Support</span>
                            </div>
                        </div>

                        <button className="btn btn-primary welcome-cta" onClick={() => setStep('enter')}>
                            Get Started <ArrowRight size={18} />
                        </button>
                    </div>
                ) : (
                    <div className="welcome-enter">
                        <div className="welcome-icon welcome-icon--small">
                            <Heart size={28} />
                        </div>
                        <h2>Welcome aboard</h2>
                        <p>Choose a nickname or stay anonymous. No accounts, no tracking.</p>

                        <div className="welcome-form">
                            <input
                                type="text"
                                placeholder="Enter a nickname (optional)"
                                value={nickname}
                                onChange={(e) => setNickname(e.target.value)}
                                maxLength={20}
                                onKeyDown={(e) => e.key === 'Enter' && handleEnter()}
                            />
                            <button className="btn btn-primary" onClick={handleEnter}>
                                Enter Zenith <ArrowRight size={18} />
                            </button>
                            <button className="btn btn-ghost" onClick={() => setStep('landing')}>
                                Go Back
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    )
}

export default Welcome

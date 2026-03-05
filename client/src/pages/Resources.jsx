import { Phone, Globe, Heart, AlertTriangle, ExternalLink, Shield, BookOpen } from 'lucide-react'
import './Resources.css'

const helplines = [
    { name: 'iCall', number: '9152987821', desc: 'Mon-Sat, 8am-10pm', region: 'India' },
    { name: 'Vandrevala Foundation', number: '1860-2662-345', desc: '24/7', region: 'India' },
    { name: 'AASRA', number: '9820466726', desc: '24/7 Crisis Support', region: 'India' },
    { name: 'Snehi', number: '044-24640050', desc: '24/7', region: 'India' },
    { name: 'Crisis Text Line', number: 'Text HOME to 741741', desc: '24/7 Text Support', region: 'International' },
    { name: 'International Helpline', number: '+1-800-273-8255', desc: '24/7', region: 'International' },
]

const selfCareTips = [
    { title: 'Practice the 5-5-5 rule', desc: 'When overwhelmed, name 5 things you see, 5 you hear, and take 5 deep breaths.' },
    { title: 'Set boundaries', desc: "It's okay to say no. Protecting your energy is not selfish." },
    { title: 'Move your body', desc: 'Even a 10-minute walk can significantly improve your mood.' },
    { title: 'Limit screen time before bed', desc: 'Try reading or meditation for better sleep quality.' },
    { title: 'Stay hydrated', desc: 'Dehydration can worsen anxiety and fatigue. Aim for 8 glasses a day.' },
    { title: 'Connect with someone', desc: 'Reach out to a friend, family member, or use our Peer Support wall.' },
    { title: 'Journal regularly', desc: 'Writing helps process emotions. Even 5 minutes makes a difference.' },
    { title: 'Celebrate small wins', desc: 'Got out of bed? Attended class? That counts. Be proud of yourself.' },
]

const warningSigns = [
    'Persistent feelings of sadness or hopelessness lasting more than 2 weeks',
    'Significant changes in sleep or appetite',
    'Withdrawing from friends, family, and activities',
    'Difficulty concentrating or making decisions',
    'Feeling worthless or excessively guilty',
    'Loss of interest in things you used to enjoy',
    'Thoughts of death or self-harm',
    'Increased use of alcohol or substances',
]

function Resources() {
    return (
        <div className="page-container">
            <div className="page-header">
                <h1>Resources & Support</h1>
                <p>Professional help and self-care guidance when you need it</p>
            </div>

            <div className="resources-section">
                <div className="resources-section-header">
                    <Phone size={22} />
                    <h2>Crisis Helplines</h2>
                </div>
                <p className="resources-section-desc">
                    If you or someone you know is in immediate danger, please contact emergency services (112) or reach out to these helplines.
                </p>
                <div className="resources-helplines">
                    {helplines.map((h, i) => (
                        <div key={i} className="helpline-card card">
                            <div className="helpline-info">
                                <h3>{h.name}</h3>
                                <span className="helpline-region">{h.region}</span>
                            </div>
                            <p className="helpline-number">{h.number}</p>
                            <p className="helpline-hours">{h.desc}</p>
                        </div>
                    ))}
                </div>
            </div>

            <div className="resources-section">
                <div className="resources-section-header">
                    <Heart size={22} />
                    <h2>Self-Care Tips</h2>
                </div>
                <div className="resources-tips">
                    {selfCareTips.map((tip, i) => (
                        <div key={i} className="tip-card card" style={{ animationDelay: `${i * 0.05}s` }}>
                            <h3>{tip.title}</h3>
                            <p>{tip.desc}</p>
                        </div>
                    ))}
                </div>
            </div>

            <div className="resources-section">
                <div className="resources-section-header">
                    <AlertTriangle size={22} />
                    <h2>When to Seek Professional Help</h2>
                </div>
                <p className="resources-section-desc">
                    It's important to recognize when you might benefit from professional support. Look out for these signs:
                </p>
                <div className="warning-signs card">
                    {warningSigns.map((sign, i) => (
                        <div key={i} className="warning-sign">
                            <div className="warning-dot" />
                            <p>{sign}</p>
                        </div>
                    ))}
                </div>
                <div className="resources-reminder card">
                    <Shield size={20} />
                    <p>
                        Seeking help is a sign of strength, not weakness. If you're experiencing any of these signs,
                        please reach out to a counselor, trusted adult, or one of the helplines above.
                    </p>
                </div>
            </div>
        </div>
    )
}

export default Resources

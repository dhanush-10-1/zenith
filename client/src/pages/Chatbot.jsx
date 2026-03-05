import { useState, useRef, useEffect } from 'react'
import { Send, Sparkles, User } from 'lucide-react'
import { getResponse } from '../utils/chatEngine'
import './Chatbot.css'

function Chatbot({ user }) {
    const [messages, setMessages] = useState([
        { type: 'bot', text: "Hey there! I'm your Zenith companion. I'm here to listen and support you. How are you feeling today?", suggestions: ['I feel stressed', 'I feel anxious', 'I feel sad', 'I feel great'] }
    ])
    const [input, setInput] = useState('')
    const [typing, setTyping] = useState(false)
    const chatEndRef = useRef(null)
    const inputRef = useRef(null)

    useEffect(() => {
        chatEndRef.current?.scrollIntoView({ behavior: 'smooth' })
    }, [messages, typing])

    const sendMessage = (text) => {
        if (!text.trim()) return
        const userMsg = { type: 'user', text: text.trim() }
        setMessages(prev => [...prev, userMsg])
        setInput('')
        setTyping(true)

        setTimeout(() => {
            const response = getResponse(text)
            setMessages(prev => [...prev, { type: 'bot', text: response.text, suggestions: response.suggestions }])
            setTyping(false)
        }, 800 + Math.random() * 700)
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        sendMessage(input)
    }

    return (
        <div className="page-container chatbot-page">
            <div className="page-header">
                <h1>Chat Support</h1>
                <p>A safe, judgment-free space to talk about how you feel</p>
            </div>

            <div className="chat-container card">
                <div className="chat-messages">
                    {messages.map((msg, i) => (
                        <div key={i} className={`chat-msg chat-msg--${msg.type}`} style={{ animationDelay: `${i * 0.05}s` }}>
                            <div className="chat-msg-avatar">
                                {msg.type === 'bot' ? <Sparkles size={16} /> : <User size={16} />}
                            </div>
                            <div className="chat-msg-content">
                                <div className="chat-msg-bubble">
                                    {msg.text.split('\n').map((line, j) => (
                                        <p key={j}>{line}</p>
                                    ))}
                                </div>
                                {msg.suggestions && msg.type === 'bot' && i === messages.length - 1 && (
                                    <div className="chat-suggestions">
                                        {msg.suggestions.map((s, j) => (
                                            <button key={j} className="chat-suggestion" onClick={() => sendMessage(s)}>
                                                {s}
                                            </button>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}

                    {typing && (
                        <div className="chat-msg chat-msg--bot">
                            <div className="chat-msg-avatar"><Sparkles size={16} /></div>
                            <div className="chat-msg-content">
                                <div className="chat-msg-bubble chat-typing">
                                    <span /><span /><span />
                                </div>
                            </div>
                        </div>
                    )}
                    <div ref={chatEndRef} />
                </div>

                <form className="chat-input-bar" onSubmit={handleSubmit}>
                    <input
                        ref={inputRef}
                        type="text"
                        value={input}
                        onChange={e => setInput(e.target.value)}
                        placeholder="Type how you're feeling..."
                    />
                    <button type="submit" className="chat-send-btn" disabled={!input.trim()}>
                        <Send size={20} />
                    </button>
                </form>
            </div>
        </div>
    )
}

export default Chatbot

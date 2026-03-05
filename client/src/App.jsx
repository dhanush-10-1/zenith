import { useState } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Sidebar from './components/Sidebar'
import Welcome from './pages/Welcome'
import Dashboard from './pages/Dashboard'
import MoodTracker from './pages/MoodTracker'
import StressRelief from './pages/StressRelief'
import Chatbot from './pages/Chatbot'
import PeerSupport from './pages/PeerSupport'
import Resources from './pages/Resources'
import './App.css'

function AppLayout({ user, onLogout }) {
  return (
    <div className="app-layout">
      <Sidebar user={user} onLogout={onLogout} />
      <div className="main-content">
        <Routes>
          <Route path="/" element={<Dashboard user={user} />} />
          <Route path="/mood" element={<MoodTracker user={user} />} />
          <Route path="/relief" element={<StressRelief />} />
          <Route path="/chat" element={<Chatbot user={user} />} />
          <Route path="/peers" element={<PeerSupport user={user} />} />
          <Route path="/resources" element={<Resources />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </div>
  )
}

function App() {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('zenith_user')
    return saved ? JSON.parse(saved) : null
  })

  const handleLogin = (userData) => {
    localStorage.setItem('zenith_user', JSON.stringify(userData))
    setUser(userData)
  }

  const handleLogout = () => {
    localStorage.removeItem('zenith_user')
    setUser(null)
  }

  return (
    <BrowserRouter>
      {user ? (
        <AppLayout user={user} onLogout={handleLogout} />
      ) : (
        <Routes>
          <Route path="*" element={<Welcome onLogin={handleLogin} />} />
        </Routes>
      )}
    </BrowserRouter>
  )
}

export default App

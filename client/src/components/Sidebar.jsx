import { NavLink, useLocation } from 'react-router-dom'
import {
    LayoutDashboard,
    SmilePlus,
    Wind,
    MessageCircleHeart,
    Users,
    BookHeart,
    LogOut,
    Sparkles,
    Menu,
    X
} from 'lucide-react'
import { useState } from 'react'
import './Sidebar.css'

const navItems = [
    { path: '/', icon: LayoutDashboard, label: 'Dashboard' },
    { path: '/mood', icon: SmilePlus, label: 'Mood Tracker' },
    { path: '/relief', icon: Wind, label: 'Stress Relief' },
    { path: '/chat', icon: MessageCircleHeart, label: 'Chat Support' },
    { path: '/peers', icon: Users, label: 'Peer Support' },
    { path: '/resources', icon: BookHeart, label: 'Resources' },
]

function Sidebar({ user, onLogout }) {
    const [mobileOpen, setMobileOpen] = useState(false)
    const location = useLocation()

    return (
        <>
            <button className="mobile-menu-btn" onClick={() => setMobileOpen(!mobileOpen)}>
                {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>

            <aside className={`sidebar ${mobileOpen ? 'sidebar--open' : ''}`}>
                <div className="sidebar-brand">
                    <div className="sidebar-logo">
                        <Sparkles size={24} />
                    </div>
                    <div className="sidebar-brand-text">
                        <h2>Zenith</h2>
                        <span>micro support</span>
                    </div>
                </div>

                <nav className="sidebar-nav">
                    {navItems.map(item => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            end={item.path === '/'}
                            className={({ isActive }) => `sidebar-link ${isActive ? 'sidebar-link--active' : ''}`}
                            onClick={() => setMobileOpen(false)}
                        >
                            <item.icon size={20} />
                            <span>{item.label}</span>
                            {location.pathname === item.path && <div className="sidebar-link-indicator" />}
                        </NavLink>
                    ))}
                </nav>

                <div className="sidebar-footer">
                    <div className="sidebar-user">
                        <div className="sidebar-avatar">
                            {(user?.nickname || 'A')[0].toUpperCase()}
                        </div>
                        <div className="sidebar-user-info">
                            <span className="sidebar-username">{user?.nickname || 'Anonymous'}</span>
                            <span className="sidebar-user-tag">Student</span>
                        </div>
                    </div>
                    <button className="sidebar-logout" onClick={onLogout}>
                        <LogOut size={18} />
                    </button>
                </div>
            </aside>

            {mobileOpen && <div className="sidebar-overlay" onClick={() => setMobileOpen(false)} />}
        </>
    )
}

export default Sidebar
